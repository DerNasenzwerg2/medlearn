import { describe, expect, it } from 'vitest'
import type { ContentMeta } from '../src/shared/content'
import {
  DIMENSIONEN, FAELLE, RHYTHM_IDS, befunde, ergebnis, pruefeEkg, starte, waehle,
  type EkgAufgabe, type EkgKnoten, type Fall, type Knoten, type Lauf, type Vitals
} from '../src/renderer/src/content/notfall/faelle'
import { createEcg, stripFacts } from '../src/renderer/src/modules/notfall/ecg/engine'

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

const nachfolger = (n: Knoten): string[] =>
  n.typ === 'entscheidung' ? n.optionen.map((o) => o.next) : n.typ === 'ekg' ? [n.ekg.weiter.richtig, n.ekg.weiter.falsch] : []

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

/** Spielt alle Pfade durch (über die echte Ablauflogik) und liefert die Endzustände. */
function allePfade(f: Fall): Lauf[] {
  const fertig: Lauf[] = []
  const schritt = (lauf: Lauf, weg: string[]): void => {
    if (weg.includes(lauf.knotenId)) throw new Error(`${f.id}: Zyklus über ${lauf.knotenId}`)
    const n = f.knoten[lauf.knotenId]
    if (!n) throw new Error(`${f.id}: Knoten ${lauf.knotenId} fehlt`)
    pruefeVitals(lauf.vitals, `${f.id}.${n.id}`)
    const w = [...weg, n.id]
    if (n.typ === 'ende') { fertig.push(lauf); return }
    if (n.typ === 'entscheidung') {
      expect(n.optionen.length, `${f.id}.${n.id}: Sackgasse`).toBeGreaterThan(0)
      n.optionen.forEach((o) => schritt(waehle(f, lauf, o), w))
    } else {
      const a = n.ekg
      const richtig = { frequenz: a.frequenz?.wert ?? null, regelmaessig: a.regelmaessig, pWellen: a.pWellen, qrs: a.qrs, diagnose: a.diagnose, zusatz: a.zusatz?.richtig }
      const falsch = { ...richtig, diagnose: a.optionen.find((x) => x !== a.diagnose)! }
      schritt(befunde(f, lauf, richtig), w)
      schritt(befunde(f, lauf, falsch), w)
    }
  }
  schritt(starte(f), [])
  return fertig
}

function pruefeVitals(v: Vitals, wo: string): void {
  expect(RHYTHM_IDS, `${wo}: RhythmId`).toContain(v.rhythm.id)
  const stillstand = ['kammerflimmern', 'asystolie', 'pea'].includes(v.rhythm.id) || !v.pulse
  if (v.hr !== null) {
    expect(v.hr, `${wo}: HF`).toBeGreaterThanOrEqual(20)
    expect(v.hr, `${wo}: HF`).toBeLessThanOrEqual(220)
    if (v.rhythm.hr !== undefined) expect(Math.abs(v.hr - v.rhythm.hr), `${wo}: HF passt zum Rhythmus`).toBeLessThanOrEqual(5)
  }
  if (v.rhythm.id === 'kammerflimmern' || v.rhythm.id === 'asystolie') {
    expect(v.hr, `${wo}: keine HF bei ${v.rhythm.id}`).toBeNull()
    expect(v.pulse, `${wo}: kein Puls`).toBe(false)
    expect(v.nibp, `${wo}: kein NIBP`).toBeNull()
  }
  if (stillstand) expect(v.spo2, `${wo}: SpO₂ ohne Puls`).toBeNull()
  if (v.spo2 !== null) { expect(v.spo2).toBeGreaterThanOrEqual(70); expect(v.spo2).toBeLessThanOrEqual(100) }
  if (v.rr !== null) { expect(v.rr).toBeGreaterThanOrEqual(0); expect(v.rr).toBeLessThanOrEqual(45) }
  if (v.nibp) {
    expect(v.nibp.sys, `${wo}: sys`).toBeGreaterThanOrEqual(60)
    expect(v.nibp.sys, `${wo}: sys`).toBeLessThanOrEqual(220)
    expect(v.nibp.dia, `${wo}: dia`).toBeGreaterThanOrEqual(30)
    expect(v.nibp.sys - v.nibp.dia, `${wo}: Blutdruckamplitude`).toBeGreaterThanOrEqual(20)
  }
  if (v.temp !== null) { expect(v.temp).toBeGreaterThanOrEqual(34); expect(v.temp).toBeLessThanOrEqual(41.5) }
  if (v.etco2 !== null) { expect(v.etco2).toBeGreaterThanOrEqual(5); expect(v.etco2).toBeLessThanOrEqual(60) }
}

describe('Schockraum-Fälle – Umfang', () => {
  it('mindestens sechs Fälle mit eindeutigen IDs und unterschiedlichen Pflicht-Rhythmen', () => {
    expect(FAELLE.length).toBeGreaterThanOrEqual(6)
    expect(eindeutig(FAELLE.map((f) => f.id))).toBe(true)
    expect(new Set(FAELLE.map((f) => f.rhythmus)).size).toBeGreaterThanOrEqual(5)
    for (const r of ['stemi-inferior', 'sinustachykardie', 'avb3', 'vorhofflimmern', 'kammerflimmern'] as const)
      expect(FAELLE.some((f) => f.rhythmus === r), r).toBe(true)
    expect(FAELLE.some((f) => Object.values(f.knoten).some((n) => n.typ === 'ekg' && n.ekg.darstellung === '12kanal'))).toBe(true)
  })
  it('es gibt mehrere fachlich vertretbare Antworten', () => {
    const knoten = FAELLE.flatMap((f) => Object.values(f.knoten))
    const zwei = knoten.filter((n) => n.typ === 'entscheidung' && n.optionen.filter((o) => o.einstufung !== 'ungeeignet').length >= 2)
    expect(zwei.length).toBeGreaterThanOrEqual(10)
    const zweiGeeignet = knoten.filter((n) => n.typ === 'entscheidung' && n.optionen.filter((o) => o.einstufung === 'geeignet').length >= 2)
    expect(zweiGeeignet.length).toBeGreaterThanOrEqual(3)
  })
})

for (const f of FAELLE) {
  describe(`Fall ${f.id}`, () => {
    it('Meta, Akte und Übergabe vollständig', () => {
      pruefeMeta(f.meta, f.id)
      expect(f.titel.length).toBeGreaterThan(3)
      expect(f.uhrzeit).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/)
      expect(f.patient.name.length).toBeGreaterThan(3)
      expect(f.patient.alter).toBeGreaterThanOrEqual(18)
      expect(f.patient.vorerkrankungen.length).toBeGreaterThan(0)
      expect(f.patient.medikation.length).toBeGreaterThan(0)
      expect(f.patient.allergien.length).toBeGreaterThan(0)
      // Medikamentenplan nur als Information: keine Dosierungen
      f.patient.medikation.forEach((m) => expect(m, m).not.toMatch(/\d\s*(mg|µg|mcg|g|ml|IE|I\.E\.)\b/))
      const erwartet = f.uebergabe.schema === 'ISBAR' ? ['I', 'S', 'B', 'A', 'R'] : ['M', 'I', 'S', 'T']
      expect(f.uebergabe.teile.map((t) => t.label)).toEqual(erwartet)
      f.uebergabe.teile.forEach((t) => expect(t.text.length).toBeGreaterThan(10))
      expect(f.lernhinweise.length).toBeGreaterThanOrEqual(3)
      pruefeVitals(f.startVitals, `${f.id}.start`)
    })

    it('Knoten-IDs stimmen, jeder Knoten ist erreichbar', () => {
      expect(f.knoten[f.start]).toBeDefined()
      Object.entries(f.knoten).forEach(([id, n]) => expect(n.id).toBe(id))
      const r = erreichbar(f)
      Object.keys(f.knoten).forEach((id) => expect(r.has(id), `${f.id}: ${id} unerreichbar`).toBe(true))
      Object.values(f.knoten).forEach((n) => nachfolger(n).forEach((x) => expect(f.knoten[x], `${f.id}.${n.id} → ${x}`).toBeDefined()))
    })

    it('jeder Pfad endet (keine Zyklen), jedes Ende wird erreicht, Vitalwerte bleiben plausibel', () => {
      const enden = allePfade(f)
      expect(enden.length).toBeGreaterThan(2)
      const endIds = Object.values(f.knoten).filter((n) => n.typ === 'ende').map((n) => n.id)
      expect(endIds.length).toBeGreaterThanOrEqual(2)
      endIds.forEach((e) => expect(enden.some((l) => l.knotenId === e), `${f.id}: Ende ${e}`).toBe(true))
      expect(Object.values(f.knoten).some((n) => n.typ === 'ende' && n.ende.ton === 'gut')).toBe(true)
      enden.forEach((l) => {
        expect(l.verlauf.length).toBeLessThanOrEqual(14)
        expect(l.minute).toBeLessThanOrEqual(120)
        const e = ergebnis(l)
        ;[...e.dimensionen, e.ekg, e.gesamt].forEach((x) => { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(1) })
      })
    })

    it('enthält eine Pflicht-EKG-Befundung, die auf jedem Pfad vorkommt', () => {
      const ekg = Object.values(f.knoten).filter((n): n is EkgKnoten => n.typ === 'ekg')
      expect(ekg.length).toBeGreaterThan(0)
      expect(ekg.some((n) => n.ekg.diagnose === f.rhythmus)).toBe(true)
      allePfade(f).forEach((l) => expect(l.verlauf.some((e) => e.art === 'ekg'), `${f.id}: Pfad ohne EKG`).toBe(true))
      // Fehlbefundung führt auf einen anderen Weg (Konsequenz)
      ekg.forEach((n) => expect(n.ekg.weiter.falsch, n.id).not.toBe(n.ekg.weiter.richtig))
    })

    it('Entscheidungen vollständig bewertet', () => {
      Object.values(f.knoten).forEach((n) => {
        expect(n.phase.length, `${f.id}.${n.id}: Phase`).toBeGreaterThan(2)
        expect(n.situation.length + (n.team ? 1 : 0), `${f.id}.${n.id}: Inhalt`).toBeGreaterThan(0)
        if (n.typ === 'ende') { expect(n.ende.text.length).toBeGreaterThan(30); return }
        if (n.typ !== 'entscheidung') return
        expect(n.frage, `${f.id}.${n.id}: Frage`).toBeTruthy()
        expect(eindeutig(n.optionen.map((o) => o.id))).toBe(true)
        expect(n.optionen.length, `${f.id}.${n.id}`).toBeGreaterThanOrEqual(2)
        expect(n.optionen.some((o) => o.einstufung === 'geeignet'), `${f.id}.${n.id}: keine geeignete Option`).toBe(true)
        n.optionen.forEach((o) => {
          const wo = `${f.id}.${n.id}.${o.id}`
          expect(o.s.length, wo).toBe(DIMENSIONEN.length)
          o.s.forEach((v) => { expect(Number.isInteger(v), wo).toBe(true); expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(3) })
          expect(o.erklaerung.length, wo).toBeGreaterThan(40)
          expect(o.minuten, wo).toBeGreaterThan(0)
          expect(o.minuten, wo).toBeLessThanOrEqual(20)
          if (o.einstufung === 'geeignet') expect(o.s.reduce((a, b) => a + b, 0), wo).toBeGreaterThanOrEqual(11)
          if (o.einstufung === 'ungeeignet') expect(o.s.reduce((a, b) => a + b, 0), wo).toBeLessThanOrEqual(9)
        })
      })
    })

    it('keine Dosierungen in Entscheidungen und Teamhandlungen', () => {
      const texte = Object.values(f.knoten).flatMap((n) => [
        ...n.situation, n.team ?? '',
        ...(n.typ === 'entscheidung' ? n.optionen.flatMap((o) => [o.text, o.erklaerung, o.folge ?? '']) : [])
      ])
      texte.forEach((t) => expect(t, t).not.toMatch(/\d\s*(mg|µg|mcg|IE|I\.E\.|mg\/kg|ml\/kg)\b/))
    })
  })
}

/* ---------------- EKG-Aufgaben gegen die Engine prüfen ---------------- */

const ekgAufgaben: [string, EkgAufgabe][] = FAELLE.flatMap((f) =>
  Object.values(f.knoten).flatMap((n) => (n.typ === 'ekg' ? [[`${f.id}.${n.id}`, n.ekg] as [string, EkgAufgabe]] : [])))

describe('EKG-Aufgaben', () => {
  for (const [wo, a] of ekgAufgaben) {
    it(`${wo}: Aufgabe konsistent`, () => {
      expect(RHYTHM_IDS).toContain(a.rhythm.id)
      expect(RHYTHM_IDS).toContain(a.diagnose)
      a.optionen.forEach((o) => expect(RHYTHM_IDS).toContain(o))
      expect(a.optionen).toContain(a.diagnose)
      expect(a.optionen.length).toBeGreaterThanOrEqual(4)
      expect(eindeutig(a.optionen)).toBe(true)
      expect(a.rhythm.id).toBe(a.diagnose)
      expect(a.befund.length).toBeGreaterThan(60)
      expect(a.folgeFalsch.length).toBeGreaterThan(40)
      if (a.darstellung === 'streifen') expect(a.sekunden, wo).toBeGreaterThanOrEqual(6)
      if (a.zusatz) { expect(a.zusatz.richtig).toBeLessThan(a.zusatz.optionen.length); expect(eindeutig(a.zusatz.optionen)).toBe(true) }
    })

    it(`${wo}: Sollwerte passen zur gezeichneten Kurve`, () => {
      const sek = a.darstellung === '12kanal' ? 10 : a.sekunden!
      const facts = stripFacts(createEcg(a.rhythm), 0, sek)
      if (a.frequenz === null) { expect(facts.beats.length).toBe(0); return }
      // Zählmethode (Komplexe × 60/s) und RR-Methode müssen beide in der Toleranz liegen
      expect(Math.abs(facts.rateRR! - a.frequenz.wert), `${wo}: RR-Frequenz ${facts.rateRR}`).toBeLessThanOrEqual(a.frequenz.toleranz)
      expect(Math.abs(facts.rateCount - a.frequenz.wert), `${wo}: Zählfrequenz ${facts.rateCount}`).toBeLessThanOrEqual(a.frequenz.toleranz)
      if (a.regelmaessig === 'regelmaessig') expect(facts.rrCv!, wo).toBeLessThan(0.06)
      if (a.regelmaessig === 'unregelmaessig') expect(facts.rrCv!, wo).toBeGreaterThan(0.08)
      const breit = facts.beats.every((b) => b.dur >= 0.12)
      const schmal = facts.beats.every((b) => b.dur < 0.12)
      if (a.qrs === 'breit') expect(breit, wo).toBe(true)
      if (a.qrs === 'schmal') expect(schmal, wo).toBe(true)
    })

    it(`${wo}: Bewertung mit Toleranz`, () => {
      const ok = { frequenz: a.frequenz?.wert ?? null, regelmaessig: a.regelmaessig, pWellen: a.pWellen, qrs: a.qrs, diagnose: a.diagnose, zusatz: a.zusatz?.richtig }
      expect(pruefeEkg(a, ok)).toMatchObject({ korrekt: true, anteil: 1 })
      if (a.frequenz) {
        expect(pruefeEkg(a, { ...ok, frequenz: a.frequenz.wert + a.frequenz.toleranz }).frequenz).toBe(true)
        expect(pruefeEkg(a, { ...ok, frequenz: a.frequenz.wert + a.frequenz.toleranz + 1 }).frequenz).toBe(false)
        expect(pruefeEkg(a, { ...ok, frequenz: null }).frequenz).toBe(false)
      } else {
        expect(pruefeEkg(a, { ...ok, frequenz: 150 }).frequenz).toBe(false)
      }
      const falsch = pruefeEkg(a, { ...ok, diagnose: a.optionen.find((x) => x !== a.diagnose)! })
      expect(falsch.korrekt).toBe(false)
      expect(falsch.anteil).toBeLessThan(1)
    })
  }
})
