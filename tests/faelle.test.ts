import { describe, expect, it } from 'vitest'
import type { ContentMeta } from '../src/shared/content'
import {
  DIMENSIONEN, EINSATZORTE, FAELLE, antworte, ergebnis, mische, musterAntwort, musterErhebung, news2, reihenfolgeQualitaet, starte,
  type Fall, type Knoten, type Lauf, type Werte
} from '../src/renderer/src/content/faelle'

const eindeutig = (ids: string[]): boolean => new Set(ids).size === ids.length

function pruefeMeta(m: ContentMeta, wo: string): void {
  expect(m.sources.length, `${wo}: Quellen`).toBeGreaterThan(1)
  m.sources.forEach((s) => {
    expect(s.title.trim().length, `${wo}: Quellentitel`).toBeGreaterThan(20)
    if (s.url) expect(s.url, `${wo}: URL`).toMatch(/^https:\/\//)
  })
  expect(m.stand, `${wo}: Stand`).toBe('2026-12')
  expect(m.status, `${wo}: Status`).toBe('entwurf')
}

function nachfolger(n: Knoten): string[] {
  switch (n.typ) {
    case 'entscheidung': return n.optionen.map((o) => o.next)
    case 'ekg': return [n.ekg.weiter.richtig, n.ekg.weiter.falsch]
    case 'ende': return []
    default: return [n.weiter.gut, n.weiter.schlecht]
  }
}

function erreichbar(f: Fall): Set<string> {
  const seen = new Set<string>()
  const stack = [f.start]
  while (stack.length) {
    const id = stack.pop()!
    if (seen.has(id)) continue
    seen.add(id)
    const n = f.knoten[id]
    if (n) nachfolger(n).forEach((x) => stack.push(x))
  }
  return seen
}

function pruefeWerte(w: Werte, wo: string, kind: boolean): void {
  if (w.af !== null) { expect(w.af, `${wo}: AF`).toBeGreaterThanOrEqual(6); expect(w.af, `${wo}: AF`).toBeLessThanOrEqual(kind ? 60 : 40) }
  if (w.spo2 !== null) { expect(w.spo2, `${wo}: SpO₂`).toBeGreaterThanOrEqual(75); expect(w.spo2).toBeLessThanOrEqual(100) }
  if (w.hf !== null) { expect(w.hf, `${wo}: HF`).toBeGreaterThanOrEqual(35); expect(w.hf, `${wo}: HF`).toBeLessThanOrEqual(kind ? 200 : 160) }
  if (w.sys !== null) { expect(w.sys, `${wo}: sys`).toBeGreaterThanOrEqual(kind ? 60 : 75); expect(w.sys).toBeLessThanOrEqual(220) }
  if (w.sys !== null && w.dia !== null) expect(w.sys - w.dia, `${wo}: Blutdruckamplitude`).toBeGreaterThanOrEqual(20)
  if (w.temp !== null) { expect(w.temp, `${wo}: Temp`).toBeGreaterThanOrEqual(35); expect(w.temp).toBeLessThanOrEqual(41) }
  if (w.bz != null) { expect(w.bz, `${wo}: BZ`).toBeGreaterThanOrEqual(50); expect(w.bz).toBeLessThanOrEqual(500) }
  if (w.schmerz != null) { expect(w.schmerz).toBeGreaterThanOrEqual(0); expect(w.schmerz).toBeLessThanOrEqual(10) }
  if (w.rekap != null) { expect(w.rekap).toBeGreaterThanOrEqual(1); expect(w.rekap).toBeLessThanOrEqual(6) }
  if (w.etco2 != null) { expect(w.etco2).toBeGreaterThanOrEqual(20); expect(w.etco2).toBeLessThanOrEqual(60) }
}

/** Spielt alle Pfade über die echte Engine: jede Entscheidungsoption, strukturierte Aufgaben jeweils gut und schlecht. */
function allePfade(f: Fall): Lauf[] {
  const fertig: Lauf[] = []
  const kind = f.patient.alter < 16
  const schritt = (lauf: Lauf, weg: string[]): void => {
    if (weg.includes(lauf.knotenId)) throw new Error(`${f.id}: Zyklus über ${lauf.knotenId}`)
    if (fertig.length > 20000) throw new Error(`${f.id}: Pfadexplosion`)
    const n = f.knoten[lauf.knotenId]
    if (!n) throw new Error(`${f.id}: Knoten ${lauf.knotenId} fehlt`)
    pruefeWerte(lauf.werte, `${f.id}.${n.id}`, kind)
    lauf.messungen.forEach((m) => pruefeWerte(m.werte, `${f.id}.${n.id} (Messung)`, kind))
    const w = [...weg, n.id]
    if (n.typ === 'ende') { fertig.push(lauf); return }
    if (n.typ === 'entscheidung') {
      expect(n.optionen.length, `${f.id}.${n.id}: Sackgasse`).toBeGreaterThan(1)
      n.optionen.forEach((o) => schritt(antworte(f, lauf, { typ: 'entscheidung', option: o.id }), w))
      return
    }
    for (const gut of [true, false]) {
      const l = n.typ === 'erhebung' ? musterErhebung(f, lauf, gut) : lauf
      schritt(antworte(f, l, musterAntwort(f, l, gut)), w)
    }
  }
  schritt(starte(f), [])
  return fertig
}

const alleTexte = (x: unknown): string[] =>
  typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(alleTexte) : x && typeof x === 'object' ? Object.values(x).flatMap(alleTexte) : []

describe('Klinische Fallbeispiele – Katalog', () => {
  it('mindestens 6 Fälle an verschiedenen Einsatzorten (Notaufnahme über den Schockraum-Link)', () => {
    expect(FAELLE.length).toBeGreaterThanOrEqual(6)
    expect(eindeutig(FAELLE.map((f) => f.id))).toBe(true)
    expect(eindeutig(FAELLE.map((f) => f.einsatzort))).toBe(true)
    expect(FAELLE.some((f) => f.einsatzort === 'notaufnahme')).toBe(false)
    expect(EINSATZORTE.length).toBe(8)
    FAELLE.forEach((f) => expect(EINSATZORTE.map((e) => e.id)).toContain(f.einsatzort))
  })
})

describe('NEWS2-Berechnung', () => {
  const basis: Werte = { af: 16, spo2: 97, o2: false, sys: 125, dia: 75, hf: 70, temp: 37.0, bewusstsein: 'A' }
  it('Normalwerte ergeben 0', () => { expect(news2(basis).gesamt).toBe(0); expect(news2(basis).reaktion).toBe('routine') })
  it('Beispiel Sepsis (Schockraum-Fall): 16', () => {
    const r = news2({ af: 26, spo2: 91, o2: false, sys: 86, dia: 50, hf: 124, temp: 39.2, bewusstsein: 'C' })
    expect(r.gesamt).toBe(16); expect(r.reaktion).toBe('notfall')
  })
  it('Bandgrenzen', () => {
    const p = (w: Partial<Werte>): number => news2({ ...basis, ...w }).gesamt
    expect([p({ af: 8 }), p({ af: 9 }), p({ af: 11 }), p({ af: 12 }), p({ af: 20 }), p({ af: 21 }), p({ af: 24 }), p({ af: 25 })]).toEqual([3, 1, 1, 0, 0, 2, 2, 3])
    expect([p({ spo2: 91 }), p({ spo2: 92 }), p({ spo2: 94 }), p({ spo2: 96 })]).toEqual([3, 2, 1, 0])
    expect([p({ sys: 90 }), p({ sys: 91 }), p({ sys: 101 }), p({ sys: 111 }), p({ sys: 219 }), p({ sys: 220 })]).toEqual([3, 2, 1, 0, 0, 3])
    expect([p({ hf: 40 }), p({ hf: 41 }), p({ hf: 51 }), p({ hf: 91 }), p({ hf: 111 }), p({ hf: 131 })]).toEqual([3, 1, 0, 1, 2, 3])
    expect([p({ temp: 35.0 }), p({ temp: 35.1 }), p({ temp: 36.1 }), p({ temp: 38.1 }), p({ temp: 39.1 })]).toEqual([3, 1, 0, 1, 2])
    expect(p({ o2: true })).toBe(2)
    expect(p({ bewusstsein: 'C' })).toBe(3)
  })
  it('Einzelwert 3 löst dringliche Reaktion aus', () => {
    const r = news2({ ...basis, bewusstsein: 'C' })
    expect(r.gesamt).toBe(3); expect(r.reaktion).toBe('dringlich')
  })
})

describe('Engine-Hilfen', () => {
  it('Reihenfolge: exakt = 1, umgekehrt = 0', () => {
    expect(reihenfolgeQualitaet(['a', 'b', 'c', 'd'], ['a', 'b', 'c', 'd'])).toBe(1)
    expect(reihenfolgeQualitaet(['a', 'b', 'c', 'd'], ['d', 'c', 'b', 'a'])).toBe(0)
  })
  it('Mischen ist deterministisch und nie die Musterreihenfolge', () => {
    const a = ['a', 'b', 'c', 'd', 'e']
    expect(mische(a, 'x')).toEqual(mische(a, 'x'))
    for (const s of ['x', 'y', 'z', 'q', 'abc', 'fall.knoten']) expect(mische(a, s)).not.toEqual(a)
  })
})

describe.each(FAELLE.map((f) => [f.id, f] as const))('Fall %s', (_id, f) => {
  const knoten = Object.values(f.knoten)

  it('Metadaten, Kennzeichnung, Grunddaten', () => {
    pruefeMeta(f.meta, f.id)
    expect(f.titel.length).toBeGreaterThan(5)
    expect(f.uhrzeit).toMatch(/^\d{2}:\d{2}$/)
    expect(f.lernhinweise.length).toBeGreaterThanOrEqual(3)
    expect(f.knoten[f.start], 'Start').toBeDefined()
    knoten.forEach((n) => expect(f.knoten[n.id], n.id).toBe(n))
    if (f.patient.alter < 16) expect(f.news2, 'kein NEWS2 bei Kindern').toBe(false)
    if (!f.news2) expect(knoten.some((n) => n.typ === 'news2'), 'NEWS2-Knoten ohne Freigabe').toBe(false)
  })

  it('Pflichtaufgaben: Informationserhebung, Priorisierung, ISBAR, Dokumentation', () => {
    expect(knoten.some((n) => n.typ === 'erhebung')).toBe(true)
    expect(knoten.some((n) => n.typ === 'reihenfolge')).toBe(true)
    expect(knoten.some((n) => n.typ === 'baukasten' && n.schema === 'ISBAR')).toBe(true)
    expect(knoten.some((n) => n.typ === 'dokumentation')).toBe(true)
    expect(knoten.some((n) => n.typ === 'ende' && n.ende.ton === 'gut')).toBe(true)
  })

  it('alle Knoten erreichbar, alle Ziele vorhanden', () => {
    const r = erreichbar(f)
    knoten.forEach((n) => expect(r.has(n.id), `${f.id}: ${n.id} unerreichbar`).toBe(true))
    knoten.flatMap(nachfolger).forEach((id) => expect(f.knoten[id], `${f.id}: Ziel ${id} fehlt`).toBeDefined())
  })

  it('jeder Pfad endet ohne Zyklus, Vitalwerte plausibel', () => {
    const enden = allePfade(f)
    expect(enden.length).toBeGreaterThan(1)
    enden.forEach((l) => {
      expect(f.knoten[l.knotenId].typ).toBe('ende')
      const e = ergebnis(l)
      expect(e.gesamt).toBeGreaterThanOrEqual(0); expect(e.gesamt).toBeLessThanOrEqual(1)
      e.dimensionen.forEach((d) => { expect(d).toBeGreaterThanOrEqual(0); expect(d).toBeLessThanOrEqual(1) })
    })
    pruefeWerte(f.startWerte, `${f.id}.start`, f.patient.alter < 16)
    f.akte.vorwerte.forEach((v) => pruefeWerte(v.werte, `${f.id}.vorwerte`, f.patient.alter < 16))
  })

  it('Musterlösung führt zum guten Ende mit hoher Bewertung', () => {
    let l = starte(f)
    for (let i = 0; i < 50 && f.knoten[l.knotenId].typ !== 'ende'; i++) {
      if (f.knoten[l.knotenId].typ === 'erhebung') l = musterErhebung(f, l, true)
      l = antworte(f, l, musterAntwort(f, l, true))
    }
    const ende = f.knoten[l.knotenId]
    expect(ende.typ === 'ende' && ende.ende.ton).toBe('gut')
    expect(ergebnis(l).gesamt).toBeGreaterThan(0.9)
    DIMENSIONEN.forEach((_, i) => expect(ergebnis(l).dimensionen[i], DIMENSIONEN[i].label).toBeGreaterThan(0.8))
  })

  it('Bewertungen vollständig und konsistent', () => {
    for (const n of knoten) {
      const wo = `${f.id}.${n.id}`
      expect(n.situation.length, wo).toBeGreaterThan(0)
      if (n.typ !== 'ende') expect(n.frage?.length ?? 0, `${wo}: Frage`).toBeGreaterThan(5)
      switch (n.typ) {
        case 'entscheidung':
          expect(eindeutig(n.optionen.map((o) => o.id)), wo).toBe(true)
          expect(n.optionen.some((o) => o.einstufung === 'geeignet'), `${wo}: keine geeignete Option`).toBe(true)
          n.optionen.forEach((o) => {
            expect(o.s.length).toBe(5)
            o.s.forEach((x) => { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(3) })
            expect(o.erklaerung.length, `${wo}.${o.id}`).toBeGreaterThan(20)
            if (o.einstufung === 'geeignet') expect(o.s.reduce((a, b) => a + b, 0), `${wo}.${o.id}`).toBeGreaterThanOrEqual(12)
            if (o.einstufung === 'ungeeignet') expect(o.s.reduce((a, b) => a + b, 0), `${wo}.${o.id}`).toBeLessThanOrEqual(7)
          })
          break
        case 'erhebung':
          expect(n.optionen.filter((o) => o.relevant).length, wo).toBeGreaterThanOrEqual(3)
          expect(n.optionen.filter((o) => !o.relevant).length, wo).toBeGreaterThanOrEqual(1)
          n.optionen.forEach((o) => { expect(o.erklaerung.length).toBeGreaterThan(5); expect(o.minuten).toBeGreaterThan(0) })
          break
        case 'auswahl':
          expect(n.optionen.some((o) => o.richtig) && n.optionen.some((o) => !o.richtig), wo).toBe(true)
          break
        case 'pflegeproblem':
          expect(n.probleme.some((p) => p.zutreffend) && n.probleme.some((p) => !p.zutreffend), wo).toBe(true)
          n.probleme.forEach((p) => { expect(p.begruendungen.length).toBeGreaterThanOrEqual(2); expect(p.begruendungen[p.richtig], `${wo}.${p.id}`).toBeDefined() })
          break
        case 'reihenfolge':
          expect(n.schritte.length, wo).toBeGreaterThanOrEqual(4)
          expect(eindeutig(n.schritte.map((s) => s.id)), wo).toBe(true)
          break
        case 'einschaetzung':
          expect(n.parameter.length, wo).toBeGreaterThanOrEqual(3)
          break
        case 'baukasten':
          expect(n.abschnitte.length, wo).toBeGreaterThanOrEqual(3)
          if (n.schema === 'ISBAR') expect(n.abschnitte.map((a) => a.label).join('')).toBe('ISBAR')
          n.abschnitte.forEach((a) => {
            expect(a.bausteine.filter((b) => b.guete === 'gut').length, `${wo}.${a.label}: genau ein bester Baustein`).toBe(1)
            expect(a.bausteine.some((b) => b.guete === 'falsch'), `${wo}.${a.label}: ungeeigneter Baustein`).toBe(true)
          })
          break
        case 'dokumentation':
          expect(n.eintraege.some((e) => e.sachlich) && n.eintraege.some((e) => !e.sachlich), wo).toBe(true)
          if (n.formulierung) expect(n.formulierung.optionen.filter((o) => o.richtig).length, wo).toBe(1)
          break
        case 'ekg':
          expect(n.ekg.optionen, wo).toContain(n.ekg.diagnose)
          break
      }
      if ('dims' in n) expect(n.dims.length, `${wo}: dims`).toBeGreaterThan(0)
    }
  })

  it('Akte: freizuschaltende Einträge verweisen auf existierende Erhebungen, Ids eindeutig', () => {
    const erheb = knoten.flatMap((n) => (n.typ === 'erhebung' ? n.optionen.map((o) => o.id) : []))
    expect(eindeutig(erheb), 'Erhebungs-Ids eindeutig').toBe(true)
    const a = f.akte
    const quellen = [...a.beschwerden, ...a.anamnese, ...a.vorerkrankungen, ...a.medikation, ...a.labor, ...a.pflegeanamnese, ...(a.berichte ?? [])]
      .flatMap((x) => (x.quelle ? [x.quelle] : []))
    quellen.forEach((q) => expect(erheb, `${f.id}: Quelle ${q}`).toContain(q))
  })

  it('Medikamentenplan nur mit Wirkstoffnamen, keine Dosierungsmuster in Texten', () => {
    f.akte.medikation.forEach((m) => {
      expect(m.wirkstoff.length).toBeGreaterThan(2)
      expect(`${m.wirkstoff} ${m.gruppe} ${m.hinweis ?? ''}`, m.wirkstoff).not.toMatch(/\d\s*(mg|µg|mcg|g|ml|IE|I\.E\.|Hub|Tbl)\b/)
    })
    const { labor: _labor, ...ohneLabor } = f.akte
    const texte = [...alleTexte(ohneLabor), ...alleTexte(f.knoten), ...f.lernhinweise]
    const dosis = /\d\s*(mg|µg|mcg|IE|I\.E\.)(?!\/(dl|l)\b)\b|mg\/kg|ml\/kg|\d\s*x\s*tägl|\d-\d-\d/
    texte.forEach((t) => expect(t, t).not.toMatch(dosis))
  })
})
