import { describe, expect, it } from 'vitest'
import type { ContentMeta } from '../src/shared/content'
import { DEFAULT_HR, LEAD_ORDER, createEcg, detectR, stripFacts, ventricularRate } from '../src/renderer/src/modules/notfall/ecg/engine'
import type { RhythmId } from '../src/renderer/src/modules/notfall/ecg/types'
import { RHYTHMS } from '../src/renderer/src/modules/notfall/ecg/rhythms'
import {
  BLS_META, GCS_META, NEWS2_FAELLE, NEWS2_META, OPQRST, SAMPLER, XABCDE, gcs, news2, news2Spo2, news2Temp, type News2Eingabe
} from '../src/renderer/src/content/notfall'
import { aufgabeFuer, frequenzRichtig, pruefungsSerie, sollwerte } from '../src/renderer/src/modules/notfall/trainer/aufgaben'

const FS = 500
const IDS = Object.keys(DEFAULT_HR) as RhythmId[]
const mitKammer = IDS.filter((id) => id !== 'kammerflimmern' && id !== 'asystolie')

/** gemessene Kammerfrequenz aus R-Zacken-Erkennung auf dem erzeugten Signal */
function gemesseneFrequenz(id: RhythmId, extra: object = {}, seed = 5): number {
  const m = createEcg({ id, seed, ...extra })
  const r = detectR(m.render(0, 60, FS), FS)
  const rr = r.slice(1).map((t, i) => t - r[i])
  return 60 / (rr.reduce((a, b) => a + b, 0) / rr.length)
}

describe('EKG-Engine – Frequenzen', () => {
  it.each(mitKammer)('%s: R-Zacken-Erkennung trifft die Kammerfrequenz (±8 %)', (id) => {
    const soll = ventricularRate({ id })
    const ist = gemesseneFrequenz(id)
    expect(Math.abs(ist - soll) / soll).toBeLessThan(0.08)
  })
  it('Frequenzvorgaben werden umgesetzt', () => {
    expect(gemesseneFrequenz('sinus', { hr: 88 })).toBeCloseTo(88, -1)
    expect(gemesseneFrequenz('vt', { hr: 220 })).toBeCloseTo(220, -1)
    expect(Math.abs(gemesseneFrequenz('avb3', { hr: 32 }) - 32)).toBeLessThan(2)
  })
  it('Kammerflimmern und Asystolie haben keine Kammerkomplexe', () => {
    for (const id of ['kammerflimmern', 'asystolie'] as RhythmId[]) {
      expect(createEcg({ id }).beats(0, 30)).toHaveLength(0)
      expect(ventricularRate({ id })).toBe(0)
    }
  })
  it('Asystolie: (nahezu) Nulllinie', () => {
    const s = createEcg({ id: 'asystolie', seed: 2 }).render(0, 20, FS)
    expect(Math.max(...Array.from(s, Math.abs))).toBeLessThan(0.1)
  })
  it('Kammerflimmern: unregelmäßige Wellen mit deutlicher Amplitude', () => {
    const s = createEcg({ id: 'kammerflimmern', seed: 2 }).render(0, 10, FS)
    const max = Math.max(...s), min = Math.min(...s)
    expect(max - min).toBeGreaterThan(0.5)
  })
  it('Vorhofflattern: Vorhof ~300/min, Überleitung 2:1, 3:1, 4:1', () => {
    for (const n of [2, 3, 4]) {
      const m = createEcg({ id: 'vorhofflattern', conduction: n, seed: 1 })
      const f = m.atrial(0, 30)
      expect(f.length / 30 * 60).toBeCloseTo(300, -1)
      expect(Math.abs(gemesseneFrequenz('vorhofflattern', { conduction: n }) - 300 / n)).toBeLessThan(6)
    }
  })
  it('Vorhofflimmern: absolute Arrhythmie, keine P-Wellen', () => {
    const m = createEcg({ id: 'vorhofflimmern', seed: 3 })
    const f = stripFacts(m, 0, 60)
    expect(f.atrial).toHaveLength(0)
    expect(f.rrCv!).toBeGreaterThan(0.15)
    expect(stripFacts(createEcg({ id: 'sinus', seed: 3 }), 0, 60).rrCv!).toBeLessThan(0.06)
  })
})

describe('EKG-Engine – Zeiten', () => {
  const pqs = (id: RhythmId): number[] => createEcg({ id, seed: 4 }).beats(0, 30).filter((b) => b.pq !== undefined).map((b) => b.pq!)
  it('Sinusrhythmus: PQ 120–200 ms, QRS < 120 ms', () => {
    const b = createEcg({ id: 'sinus' }).beats(0, 20)
    b.forEach((x) => { expect(x.pq!).toBeGreaterThanOrEqual(0.12); expect(x.pq!).toBeLessThanOrEqual(0.2); expect(x.dur).toBeLessThan(0.12) })
  })
  it('AV-Block I: PQ > 200 ms, konstant, 1:1', () => {
    const p = pqs('avb1')
    p.forEach((x) => expect(x).toBeGreaterThan(0.2))
    expect(Math.max(...p) - Math.min(...p)).toBeLessThan(0.001)
    const m = createEcg({ id: 'avb1', seed: 4 })
    expect(m.atrial(0, 30).every((a) => a.conducted)).toBe(true)
  })
  it('Wenckebach: PQ nimmt zu bis zum Ausfall', () => {
    const m = createEcg({ id: 'avb2-wenckebach', seed: 4 })
    const a = m.atrial(0, 30)
    const beats = m.beats(0, 31)
    let gruppen = 0
    for (let i = 0; i < a.length; i++) {
      if (a[i].conducted) continue
      // die drei Schläge vor dem Ausfall: streng zunehmende PQ
      const vor = a.slice(Math.max(0, i - 3), i).map((p) => beats.find((b) => b.pOn === p.t)?.pq)
      if (vor.length === 3 && vor.every((x) => x !== undefined)) {
        expect(vor[1]!).toBeGreaterThan(vor[0]!)
        expect(vor[2]!).toBeGreaterThan(vor[1]!)
        gruppen++
      }
    }
    expect(gruppen).toBeGreaterThan(3)
    expect(a.filter((x) => !x.conducted).length).toBeGreaterThan(0)
  })
  it('Mobitz II: konstante PQ, dennoch nicht übergeleitete P-Wellen', () => {
    const p = pqs('avb2-mobitz')
    expect(Math.max(...p) - Math.min(...p)).toBeLessThan(0.001)
    const a = createEcg({ id: 'avb2-mobitz', seed: 4 }).atrial(0, 30)
    expect(a.some((x) => !x.conducted)).toBe(true)
  })
  it('AV-Block III: P und QRS unabhängig, Vorhof schneller als Kammer, breiter Ersatzrhythmus', () => {
    const m = createEcg({ id: 'avb3', seed: 4 })
    const a = m.atrial(0, 60), b = m.beats(0, 60)
    expect(a.length).toBeGreaterThan(b.length * 1.8)
    expect(b.every((x) => x.pOn === undefined)).toBe(true)
    b.forEach((x) => expect(x.dur).toBeGreaterThanOrEqual(0.12))
    // scheinbare PQ (Abstand zur vorausgehenden P-Welle) streut stark
    const schein = b.map((x) => { const p = a.filter((y) => y.t < x.on).pop(); return p ? x.on - p.t : 0 })
    expect(Math.max(...schein) - Math.min(...schein)).toBeGreaterThan(0.2)
  })
  it('VT: breite Komplexe ≥ 120 ms, 150–250/min', () => {
    const b = createEcg({ id: 'vt', seed: 1 }).beats(0, 20)
    b.forEach((x) => expect(x.dur).toBeGreaterThanOrEqual(0.12))
    const f = gemesseneFrequenz('vt')
    expect(f).toBeGreaterThanOrEqual(150); expect(f).toBeLessThanOrEqual(250)
  })
  it('VT: auch im Signal breit (Energie des QRS über ≥ 120 ms verteilt)', () => {
    const breite = (id: RhythmId): number => {
      const m = createEcg({ id, seed: 1 })
      const b = m.beats(2, 4)[0]
      // Bereich um die R-Zacke, in dem |Signal| > 30 % des Maximums
      const s = m.render(b.on - 0.05, 0.3, 2000)
      const max = Math.max(...Array.from(s, Math.abs))
      const idx = Array.from(s, (v, i) => (Math.abs(v) > 0.3 * max ? i : -1)).filter((i) => i >= 0 && i < 0.25 * 2000)
      return (idx[idx.length - 1] - idx[0]) / 2000
    }
    expect(breite('vt')).toBeGreaterThan(breite('sinus') * 1.8)
  })
})

describe('EKG-Engine – Determinismus und 12 Kanäle', () => {
  it('gleiche Saat → identisches Signal, andere Saat → anderes', () => {
    const a = createEcg({ id: 'vorhofflimmern', seed: 42 }).render(0, 10, 250)
    const b = createEcg({ id: 'vorhofflimmern', seed: 42 }).render(0, 10, 250)
    const c = createEcg({ id: 'vorhofflimmern', seed: 43 }).render(0, 10, 250)
    expect(Array.from(a)).toEqual(Array.from(b))
    expect(Array.from(a)).not.toEqual(Array.from(c))
  })
  it('Abfragereihenfolge ändert das Signal nicht', () => {
    const m1 = createEcg({ id: 'sinus', seed: 9 })
    const m2 = createEcg({ id: 'sinus', seed: 9 })
    m2.valueAt(25)
    expect(m1.valueAt(3.21)).toBe(m2.valueAt(3.21))
  })
  it('STEMI inferior: ST-Hebung II/III/aVF, Senkung I/aVL; anterior: Hebung V1–V4', () => {
    const st = (id: RhythmId, lead: (typeof LEAD_ORDER)[number]): number => {
      const m = createEcg({ id, seed: 1 })
      const b = m.beats(2, 4)[0]
      return m.valueAt(b.on + b.dur + 0.03, lead) - m.valueAt(b.pOn! - 0.02, lead)
    }
    for (const l of ['II', 'III', 'aVF'] as const) expect(st('stemi-inferior', l)).toBeGreaterThan(0.1)
    for (const l of ['I', 'aVL'] as const) expect(st('stemi-inferior', l)).toBeLessThan(-0.04)
    for (const l of ['V1', 'V2', 'V3', 'V4'] as const) expect(st('stemi-anterior', l)).toBeGreaterThan(0.1)
    for (const l of LEAD_ORDER) expect(Math.abs(st('sinus', l))).toBeLessThan(0.08)
  })
})

describe('EKG-Trainer', () => {
  it('Sollfrequenz und Toleranz passen zum Streifen', () => {
    for (const id of Object.keys(RHYTHMS) as RhythmId[]) {
      if (!RHYTHMS[id].trainer) continue
      const s = sollwerte(aufgabeFuer(id, 11))
      if (s.frequenz === null) { expect(frequenzRichtig('keine', s)).toBe(true); continue }
      expect(frequenzRichtig(s.frequenz, s)).toBe(true)
      expect(frequenzRichtig(s.frequenz * 2, s)).toBe(false)
    }
  })
  it('Prüfungsserie: 10 verschiedene Rhythmen, deterministisch', () => {
    const a = pruefungsSerie(7), b = pruefungsSerie(7)
    expect(a.map((x) => x.id)).toEqual(b.map((x) => x.id))
    expect(new Set(a.map((x) => x.id)).size).toBe(10)
  })
})

describe('NEWS2 (RCP 2017)', () => {
  const basis: News2Eingabe = { af: 16, spo2: 97, skala: 1, sauerstoff: false, sys: 124, puls: 78, bewusstsein: 'A', temp: 36.8 }
  it('Normalwerte = 0', () => { expect(news2(basis).summe).toBe(0); expect(news2(basis).risiko).toBe('niedrig') })
  it('Grenzwerte der Einzelparameter', () => {
    const p = (x: Partial<News2Eingabe>) => news2({ ...basis, ...x }).punkte
    expect([8, 9, 11, 12, 20, 21, 24, 25].map((af) => p({ af }).af)).toEqual([3, 1, 1, 0, 0, 2, 2, 3])
    expect([91, 92, 93, 94, 95, 96].map((spo2) => p({ spo2 }).spo2)).toEqual([3, 2, 2, 1, 1, 0])
    expect([90, 91, 100, 101, 110, 111, 219, 220].map((sys) => p({ sys }).sys)).toEqual([3, 2, 2, 1, 1, 0, 0, 3])
    expect([40, 41, 50, 51, 90, 91, 110, 111, 130, 131].map((puls) => p({ puls }).puls)).toEqual([3, 1, 1, 0, 0, 1, 1, 2, 2, 3])
    expect([35.0, 35.1, 36.0, 36.1, 38.0, 38.1, 39.0, 39.1].map(news2Temp)).toEqual([3, 1, 1, 0, 0, 1, 1, 2])
    expect(p({ sauerstoff: true }).sauerstoff).toBe(2)
    expect((['A', 'C', 'V', 'P', 'U'] as const).map((bewusstsein) => p({ bewusstsein }).bewusstsein)).toEqual([0, 3, 3, 3, 3])
  })
  it('SpO₂-Skala 2', () => {
    expect([83, 84, 85, 86, 87, 88, 92].map((s) => news2Spo2(s, 2, false))).toEqual([3, 2, 2, 1, 1, 0, 0])
    expect(news2Spo2(95, 2, false)).toBe(0)
    expect([93, 94, 95, 96, 97].map((s) => news2Spo2(s, 2, true))).toEqual([1, 1, 2, 2, 3])
  })
  it('Risikostufen inkl. Einzelparameter-3-Regel', () => {
    expect(news2({ ...basis, bewusstsein: 'C' })).toMatchObject({ summe: 3, risiko: 'niedrig-mittel', einzel3: true })
    expect(news2({ ...basis, af: 22, puls: 112 })).toMatchObject({ summe: 4, risiko: 'niedrig' })
    expect(news2({ ...basis, af: 22, puls: 112, sys: 105 }).risiko).toBe('mittel')
    expect(news2({ ...basis, sauerstoff: true, spo2: 93, af: 22, puls: 105 }).summe).toBe(7)
    expect(news2({ ...basis, sauerstoff: true, spo2: 93, af: 22, puls: 105 }).risiko).toBe('hoch')
    // O₂-Gabe allein (2 Punkte) ist kein „red score“
    expect(news2({ ...basis, sauerstoff: true }).einzel3).toBe(false)
  })
  it('Übungsfälle ergeben erwartete Summen', () => {
    expect(NEWS2_FAELLE.map((f) => news2(f.e).summe)).toEqual([0, 9, 3, 19, 5])
  })
})

describe('Glasgow Coma Scale', () => {
  it('Summen und Einordnung', () => {
    expect(gcs(4, 5, 6)).toMatchObject({ summe: 15, stufe: 'leicht' })
    expect(gcs(1, 1, 1)).toMatchObject({ summe: 3, stufe: 'schwer' })
    expect(gcs(3, 3, 5)).toMatchObject({ summe: 11, stufe: 'mittel' })
    expect(gcs(2, 2, 4).summe).toBe(8)
    expect(gcs(2, 2, 4).stufe).toBe('schwer')
    expect(gcs(3, 4, 6).stufe).toBe('leicht') // 13
    expect(gcs(2, 3, 4).stufe).toBe('mittel') // 9
  })
})

describe('Inhalte – Metadaten', () => {
  const pruefe = (m: ContentMeta, wo: string): void => {
    expect(m.sources.length, wo).toBeGreaterThan(0)
    m.sources.forEach((s) => { expect(s.title.length, wo).toBeGreaterThan(10); if (s.url) expect(s.url).toMatch(/^https:\/\//) })
    expect(m.stand).toBe('2026-12')
    expect(m.status).toBe('entwurf')
  }
  it('jeder Rhythmus hat Meta, Kriterien, Maßnahmen und genau eine richtige Erstmaßnahme', () => {
    for (const id of Object.keys(DEFAULT_HR) as RhythmId[]) {
      const r = RHYTHMS[id]
      expect(r, id).toBeDefined()
      pruefe(r.meta, id)
      expect(r.kriterien.length).toBeGreaterThan(1)
      expect(r.massnahmen.length).toBeGreaterThan(1)
      expect(r.erstfrage.optionen.filter((o) => o.richtig)).toHaveLength(1)
      // keine Dosierungen in pflegerischen Maßnahmen
      r.massnahmen.forEach((m) => expect(m).not.toMatch(/\b\d+\s?(mg|µg|mcg|ml|IE|J)\b/))
    }
  })
  it('Schemata haben Meta', () => {
    ;[XABCDE.meta, SAMPLER.meta, OPQRST.meta, GCS_META, NEWS2_META, BLS_META].forEach((m, i) => pruefe(m, `Schema ${i}`))
  })
})
