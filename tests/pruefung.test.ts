import { describe, expect, it } from 'vitest'
import type { ContentMeta } from '../src/shared/content'
import {
  FREITEXT_AUFGABEN, MUENDLICHE_FAELLE, PRAKTISCHE_SIMULATIONEN, EIGENE_AUFGABEN, KBS, OPERATOREN, OPERATOR, KOMPETENZBEREICHE,
  basisPool, bewerte, bewerteFreitext, erzeugePruefung, kandidaten, verteilung, noteAusProzent, maxPunkte, leereAntwort,
  verbesserungsvorschlaege, ladeKrankheitslehre, leseHistorie, mitEintrag, HISTORIE_MAX, STANDARD_KONFIG,
  type Aufgabe, type Kb, type Kernaspekt
} from '../src/renderer/src/content/pruefung'

function pruefeMeta(m: ContentMeta, wo: string): void {
  expect(m, `${wo}: meta`).toBeTruthy()
  expect(m.sources.length, `${wo}: Quellen`).toBeGreaterThan(0)
  m.sources.forEach((s) => { if (s.url) expect(s.url, `${wo}: URL`).toMatch(/^https?:\/\//) })
  expect(m.stand, `${wo}: Stand`).toMatch(/^\d{4}-\d{2}$/)
  expect(['entwurf', 'geprueft']).toContain(m.status)
}

function pruefeAspekte(ks: Kernaspekt[], wo: string): void {
  expect(ks.length, `${wo}: Kernaspekte`).toBeGreaterThanOrEqual(3)
  expect(new Set(ks.map((x) => x.id)).size, `${wo}: Aspekt-IDs eindeutig`).toBe(ks.length)
  ks.forEach((x) => { expect(x.begriffe.length, `${wo}/${x.id}`).toBeGreaterThan(0); expect(x.punkte).toBeGreaterThan(0) })
}

function pruefeAufgabe(a: Aufgabe): void {
  const wo = a.id
  expect(a.kb.length, `${wo}: Kompetenzbereich`).toBeGreaterThan(0)
  a.kb.forEach((k) => expect(KBS).toContain(k))
  expect(OPERATOR[a.operator], `${wo}: Operator`).toBeTruthy()
  expect(a.frage.trim().length, `${wo}: Frage`).toBeGreaterThan(5)
  pruefeMeta(a.meta, wo)
  switch (a.typ) {
    case 'mc':
      expect(a.optionen.length).toBeGreaterThanOrEqual(2)
      expect(a.richtig).toBeGreaterThanOrEqual(0); expect(a.richtig).toBeLessThan(a.optionen.length)
      expect(a.erklaerung.length, `${wo}: Lösung`).toBeGreaterThan(5)
      break
    case 'freitext':
      pruefeAspekte(a.kernaspekte, wo)
      expect(a.muster.length, `${wo}: Musterlösung`).toBeGreaterThan(80)
      if (a.deckel) expect(a.deckel).toBeLessThanOrEqual(a.kernaspekte.reduce((s, k) => s + k.punkte, 0))
      break
    case 'begriff': expect(a.akzeptiert.length).toBeGreaterThan(0); expect(a.loesung.length).toBeGreaterThan(1); break
    case 'zuordnung': expect(a.paare.length).toBeGreaterThanOrEqual(2); break
    case 'reihenfolge': expect(a.schritte.length).toBeGreaterThanOrEqual(3); break
  }
}

describe('Prüfung – Inhalte', () => {
  it('jede Aufgabe im Pool hat Kompetenzbereich, Operator, Lösung/Erwartungshorizont und Meta', () => {
    const pool = basisPool()
    expect(pool.length).toBeGreaterThan(100)
    expect(new Set(pool.map((a) => a.id)).size, 'IDs eindeutig').toBe(pool.length)
    pool.forEach(pruefeAufgabe)
  })

  it('mindestens 20 eigene Freitext-/Fallaufgaben über alle Kompetenzbereiche und Operatoren', () => {
    expect(FREITEXT_AUFGABEN.length).toBeGreaterThanOrEqual(20)
    FREITEXT_AUFGABEN.forEach((a) => { expect(a.meta.status).toBe('entwurf'); expect(a.meta.stand).toBe('2026-12') })
    KBS.forEach((k) => expect(FREITEXT_AUFGABEN.filter((a) => a.kb.includes(k)).length, `KB ${k}`).toBeGreaterThanOrEqual(3))
    OPERATOREN.forEach((o) => expect(EIGENE_AUFGABEN.filter((a) => a.operator === o.id).length, o.id).toBeGreaterThanOrEqual(1))
    expect(FREITEXT_AUFGABEN.filter((a) => a.fall).length).toBeGreaterThanOrEqual(10)
  })

  it('3 mündliche Fallvorstellungen (KB III–V) und 2 praktische Simulationen', () => {
    expect(MUENDLICHE_FAELLE.length).toBeGreaterThanOrEqual(3)
    MUENDLICHE_FAELLE.forEach((f) => {
      pruefeMeta(f.meta, f.id)
      expect(f.leitfragen.length).toBeGreaterThanOrEqual(3)
      f.leitfragen.forEach((l) => { pruefeAspekte(l.erwartung, l.id); expect(l.kb.some((k) => k >= 3)).toBe(true); expect(OPERATOR[l.operator]).toBeTruthy() })
    })
    expect(PRAKTISCHE_SIMULATIONEN.length).toBeGreaterThanOrEqual(2)
    PRAKTISCHE_SIMULATIONEN.forEach((p) => {
      expect(p.personen.length).toBeGreaterThanOrEqual(2)
      expect(p.personen.some((x) => x.erhoeht)).toBe(true)
      ;(['planung', 'durchfuehrung', 'reflexion'] as const).forEach((ph) => { expect(p.phasen[ph].length, `${p.id}/${ph}`).toBeGreaterThan(0); p.phasen[ph].forEach(pruefeAufgabe) })
    })
  })

  it('Kompetenzbereiche I–V vollständig', () => {
    KBS.forEach((k) => { expect(KOMPETENZBEREICHE[k].titel.length).toBeGreaterThan(30); expect(KOMPETENZBEREICHE[k].ueben.length).toBeGreaterThan(0) })
  })
})

describe('Prüfung – Freitextbewertung', () => {
  const aspekte: Kernaspekt[] = [
    { id: 'mob', label: 'Mobilität', begriffe: ['immobil*', 'bettlägerig*', 'bewegungseinschränk*'], punkte: 1 },
    { id: 'feucht', label: 'Feuchtigkeit', begriffe: ['inkontinen*', 'feucht*'], punkte: 1 },
    { id: 'scher', label: 'Scherkräfte', begriffe: ['scherkräfte', 'reibung'], punkte: 2 }
  ]
  it('erkennt Synonyme, Wortstämme und Flexion', () => {
    const r = bewerteFreitext('Die Patientin ist bettlägerig und harninkontinent.', aspekte)
    expect(r.aspekte.find((a) => a.id === 'mob')!.treffer).toBe(true)
    expect(r.aspekte.find((a) => a.id === 'feucht')!.treffer).toBe(true) // Kompositum „harninkontinent“
    expect(r.punkte).toBe(2)
  })
  it('vergibt Teilpunkte und toleriert Tippfehler', () => {
    const r = bewerteFreitext('Scherkräffte beim Hochrutschen', aspekte, 1)
    expect(r.punkte).toBe(2); expect(r.max).toBe(4)
    expect(bewerteFreitext('Scherkräffte', aspekte, 0).punkte).toBe(0)
  })
  it('Umlaute, Groß-/Kleinschreibung und Satzzeichen sind egal; Deckel begrenzt', () => {
    const r = bewerteFreitext('IMMOBILITÄT; Feuchtigkeit! Reibung.', aspekte, 1, 3)
    expect(r.punkte).toBe(3); expect(r.max).toBe(3)
  })
  it('Wortgruppen werden innerhalb eines Fensters erkannt', () => {
    const asp: Kernaspekt[] = [{ id: 'v', label: 'vor Patientenkontakt', begriffe: ['vor dem patientenkontakt*'], punkte: 1 }]
    expect(bewerteFreitext('Hände desinfizieren vor dem direkten Patientenkontakt', asp).punkte).toBe(1)
  })
  it('Musterlösungen der eigenen Aufgaben erreichen mindestens 60 % (Plausibilität des Erwartungshorizonts)', () => {
    FREITEXT_AUFGABEN.forEach((a) => {
      const r = bewerteFreitext(a.muster, a.kernaspekte, 1, a.deckel)
      expect(r.punkte / r.max, a.id).toBeGreaterThanOrEqual(0.6)
    })
  })
  it('leere oder fachfremde Antworten erhalten keine Punkte', () => {
    FREITEXT_AUFGABEN.forEach((a) => expect(bewerteFreitext('Ich weiß es nicht.', a.kernaspekte, 1, a.deckel).punkte, a.id).toBe(0))
  })
  it('geschlossene Formate', () => {
    const pool = basisPool()
    const z = pool.find((a) => a.typ === 'zuordnung')!
    if (z.typ === 'zuordnung') {
      expect(bewerte(z, { typ: 'zuordnung', zuordnung: z.paare.map((_, i) => i) }).punkte).toBe(maxPunkte(z))
      expect(bewerte(z, leereAntwort(z)).punkte).toBe(0)
    }
    const rf = pool.find((a) => a.typ === 'reihenfolge')!
    if (rf.typ === 'reihenfolge') {
      const n = rf.schritte.length
      expect(bewerte(rf, { typ: 'reihenfolge', ordnung: [...Array(n).keys()] }).punkte).toBe(2)
      const fast = [...Array(n).keys()]; [fast[0], fast[1]] = [fast[1], fast[0]]
      const teil = bewerte(rf, { typ: 'reihenfolge', ordnung: fast }).punkte
      expect(teil).toBeGreaterThan(0); expect(teil).toBeLessThan(2)
    }
    const b = pool.find((a) => a.typ === 'begriff')!
    if (b.typ === 'begriff') expect(bewerte(b, { typ: 'begriff', text: b.akzeptiert[0] }).punkte).toBe(1)
  })
})

describe('Prüfung – Generator und Auswertung', () => {
  const pool = basisPool()
  it('liefert die gewünschte Anzahl, gleichmäßig über die Kompetenzbereiche', () => {
    const p = erzeugePruefung(pool, { ...STANDARD_KONFIG, anzahl: 15, seed: 7 })
    expect(p.length).toBe(15)
    expect(new Set(p.map((a) => a.id)).size).toBe(15)
    const v = verteilung(p)
    KBS.forEach((k) => expect(v[k], `KB ${k}`).toBe(3))
    expect(p.filter((a) => a.typ === 'freitext').length).toBeGreaterThanOrEqual(6)
  })
  it('respektiert Form, Kompetenzbereiche und Schwierigkeit', () => {
    const kbs: Kb[] = [2, 4]
    const p = erzeugePruefung(pool, { form: 'freitext', kbs, anzahl: 6, zeitMin: null, schwierigkeit: 0, seed: 3 })
    expect(p.length).toBe(6)
    p.forEach((a) => { expect(a.typ).toBe('freitext'); expect(a.kb.some((k) => kbs.includes(k))).toBe(true) })
    const v = verteilung(p); expect(v[2] + v[4]).toBe(6)
    const mc = erzeugePruefung(pool, { form: 'mc', kbs: [...KBS], anzahl: 10, zeitMin: 10, schwierigkeit: 1, seed: 1 })
    expect(mc.length).toBe(10); mc.forEach((a) => { expect(a.typ).toBe('mc'); expect(a.schwierigkeit).toBe(1) })
    const an = erzeugePruefung(pool, { form: 'anatomie', kbs: [1], anzahl: 8, zeitMin: null, schwierigkeit: 0, seed: 2 })
    expect(an.length).toBe(8); an.forEach((a) => expect(a.herkunft).toBe('anatomie'))
  })
  it('liefert höchstens so viele Aufgaben, wie der Pool hergibt', () => {
    const k = { form: 'reihenfolge' as const, kbs: [4] as Kb[], schwierigkeit: 0 as const }
    expect(erzeugePruefung(pool, { ...k, anzahl: 500, zeitMin: null, seed: 1 }).length).toBe(kandidaten(pool, k).length)
  })
  it('ist mit gleicher Saat reproduzierbar', () => {
    const a = erzeugePruefung(pool, { ...STANDARD_KONFIG, seed: 42 }).map((x) => x.id)
    expect(erzeugePruefung(pool, { ...STANDARD_KONFIG, seed: 42 }).map((x) => x.id)).toEqual(a)
  })
  it('Note nur als Orientierung nach 100-Punkte-Schlüssel', () => {
    expect(noteAusProzent(100).note).toBe(1); expect(noteAusProzent(92).note).toBe(1); expect(noteAusProzent(91).note).toBe(2)
    expect(noteAusProzent(67).note).toBe(3); expect(noteAusProzent(50).note).toBe(4); expect(noteAusProzent(49).note).toBe(5); expect(noteAusProzent(10).note).toBe(6)
  })
  it('Verbesserungsvorschläge aus schwachen Kompetenzbereichen und verpassten Kernaspekten', () => {
    const p = erzeugePruefung(pool, { ...STANDARD_KONFIG, form: 'freitext', anzahl: 5, seed: 5 })
    const erg = p.map((a) => bewerte(a, leereAntwort(a)))
    const v = verbesserungsvorschlaege(p, erg.map((e) => e.punkte), erg.map((e) => e.freitext))
    expect(v.some((x) => x.art === 'kb')).toBe(true)
    expect(v.some((x) => x.art === 'aspekt')).toBe(true)
  })
  it('Historie: robust lesen, ersetzen, begrenzen', () => {
    expect(leseHistorie('kaputt')).toEqual([])
    let h = leseHistorie([{ id: 'a', punkte: 1, max: 2 }, { foo: 1 }])
    expect(h.length).toBe(1)
    for (let i = 0; i < 60; i++) h = mitEintrag(h, { id: `x${i}`, datum: '', art: 'training', titel: '', anzahl: 1, punkte: 0, max: 1, dauer: 0, kb: {} })
    expect(h.length).toBe(HISTORIE_MAX); expect(h[0].id).toBe('x59')
  })
  it('Krankheitslehre wird optional geladen (leer, wenn das Modul fehlt)', async () => {
    const k = await ladeKrankheitslehre()
    expect(Array.isArray(k)).toBe(true)
    k.forEach(pruefeAufgabe)
  })
})
