import { describe, expect, it } from 'vitest'
import type { ContentMeta } from '../src/shared/content'
import {
  APPLIKATION_LANG, ENDUNGS_BEISPIELE, GRUPPE, GRUPPEN, QUIZ, QUIZ_META, WIRKSTOFF, WIRKSTOFFE, sucheWirkstoffe
} from '../src/renderer/src/content/pharmakologie'
import {
  RECHNEN_META, TYPEN, bewerte, masse, mgProMlZuProzent, neueRechenaufgabe, neueUmrechnung, parseZahl, prozentZuMgProMl, runde, volumen, zahl
} from '../src/renderer/src/content/pharmakologie/rechnen'
import { KATEGORIE_LABEL, SECHS_R, SICHERHEIT_META, SZENARIEN, VARIANTEN } from '../src/renderer/src/content/pharmakologie/sicherheit'

function pruefeMeta(m: ContentMeta, wo: string): void {
  expect(m.sources.length, `${wo}: Quellen`).toBeGreaterThan(0)
  m.sources.forEach((s) => {
    expect(s.title.trim().length, `${wo}: Quellentitel`).toBeGreaterThan(20)
    if (s.url) expect(s.url, `${wo}: URL`).toMatch(/^https:\/\//)
  })
  expect(m.stand, `${wo}: Stand`).toBe('2026-12')
  expect(m.status, `${wo}: Status`).toBe('entwurf')
}

const eindeutig = (a: string[]): boolean => new Set(a).size === a.length

/** Muster, die auf Dosierungsangaben hindeuten */
const DOSIS = [
  /\d\s*(mg|µg|mcg|ug|g|ng|mmol|IE|I\.E\.|E|U|ml)\b/i,
  /\/\s*kg/i, /pro\s+kg/i, /kg\s*KG/i,
  /\d+\s*(x|×|mal)\s*(tägl|pro\s+tag|am\s+tag)/i,
  /(ein|zwei|drei|vier)mal\s+(tägl|pro\s+tag)/i,
  /\d\s*[-–]\s*\d\s*(x|mal)\b/i,
  /maximal(e)?\s+(tages)?dosis\s+\d/i
]

describe('Pharmakologie – Wirkstoffbibliothek', () => {
  it('umfasst 40–65 Wirkstoffe mit eindeutigen IDs', () => {
    expect(WIRKSTOFFE.length).toBeGreaterThanOrEqual(40)
    expect(WIRKSTOFFE.length).toBeLessThanOrEqual(65)
    expect(eindeutig(WIRKSTOFFE.map((w) => w.id))).toBe(true)
    expect(eindeutig(WIRKSTOFFE.map((w) => w.name))).toBe(true)
  })

  it('jede Gruppe hat Meta und mindestens einen Wirkstoff', () => {
    for (const g of GRUPPEN) {
      pruefeMeta(g.meta, g.id)
      expect(WIRKSTOFFE.some((w) => w.gruppe === g.id), g.id).toBe(true)
    }
  })

  it('jeder Wirkstoff hat alle Pflichtfelder und Meta', () => {
    for (const w of WIRKSTOFFE) {
      expect(GRUPPE[w.gruppe], `${w.id}: Gruppe`).toBeDefined()
      for (const f of ['name', 'untergruppe', 'mechanismus'] as const) expect(w[f].trim().length, `${w.id}.${f}`).toBeGreaterThan(3)
      for (const f of ['indikationen', 'kontraindikationen', 'nebenwirkungen', 'wechselwirkungen', 'beobachtung', 'verabreichung'] as const) {
        expect(w[f].length, `${w.id}.${f}`).toBeGreaterThan(0)
        w[f].forEach((t) => expect(t.trim().length, `${w.id}.${f}`).toBeGreaterThan(3))
      }
      expect(w.applikation.length, `${w.id}.applikation`).toBeGreaterThan(0)
      w.applikation.forEach((a) => expect(APPLIKATION_LANG[a], `${w.id}: ${a}`).toBeDefined())
      pruefeMeta(w.meta, w.id)
    }
  })

  it('enthält keine Dosierungsangaben', () => {
    for (const w of WIRKSTOFFE) {
      const texte = [w.mechanismus, w.untergruppe, w.merke ?? '', ...w.indikationen, ...w.kontraindikationen, ...w.nebenwirkungen, ...w.wechselwirkungen, ...w.beobachtung, ...w.verabreichung]
      for (const t of texte) for (const re of DOSIS) expect(re.test(t), `${w.id}: „${t}“ passt auf ${re}`).toBe(false)
    }
  })

  it('Suche findet über Name, Gruppe und Indikation', () => {
    expect(sucheWirkstoffe('ramip')[0].id).toBe('ramipril')
    expect(sucheWirkstoffe('Betablocker').map((w) => w.id)).toEqual(expect.arrayContaining(['metoprolol', 'bisoprolol']))
    expect(sucheWirkstoffe('vorhofflimmern').map((w) => w.id)).toEqual(expect.arrayContaining(['apixaban', 'phenprocoumon']))
    expect(sucheWirkstoffe('  ').length).toBe(WIRKSTOFFE.length)
    expect(sucheWirkstoffe('xyzunbekannt').length).toBe(0)
  })

  it('Endungen der Lernhilfe passen zu den Gruppen', () => {
    const endung: Partial<Record<string, RegExp>> = { 'ace-hemmer': /pril$/, sartane: /sartan$/, betablocker: /olol$/, ppi: /prazol$/ }
    for (const w of [...WIRKSTOFFE.map((x) => ({ name: x.name, gruppe: x.gruppe })), ...ENDUNGS_BEISPIELE]) {
      const re = endung[w.gruppe]
      if (re) expect(re.test(w.name.toLowerCase()), w.name).toBe(true)
    }
    expect(eindeutig(ENDUNGS_BEISPIELE.map((e) => e.name).concat(WIRKSTOFFE.map((w) => w.name)))).toBe(true)
  })
})

describe('Pharmakologie – Quiz', () => {
  it('jede Frage hat genau eine richtige Antwort und eindeutige Optionen', () => {
    expect(QUIZ.length).toBeGreaterThanOrEqual(30)
    expect(eindeutig(QUIZ.map((q) => q.id))).toBe(true)
    for (const q of QUIZ) {
      expect(q.optionen.length, q.id).toBeGreaterThanOrEqual(3)
      expect(Number.isInteger(q.richtig) && q.richtig >= 0 && q.richtig < q.optionen.length, q.id).toBe(true)
      expect(eindeutig(q.optionen), q.id).toBe(true)
      if (q.wirkstoff) expect(WIRKSTOFF[q.wirkstoff], q.id).toBeDefined()
      expect(q.erklaerung.length, q.id).toBeGreaterThan(20)
    }
    pruefeMeta(QUIZ_META, 'quiz')
  })

  it('Fehlerszenarien: genau eine richtige Kategorie unter eindeutigen Optionen', () => {
    expect(SZENARIEN.length).toBeGreaterThanOrEqual(8)
    for (const s of SZENARIEN) {
      expect(eindeutig(s.optionen), s.id).toBe(true)
      expect(s.optionen.filter((o) => o === s.richtig).length, s.id).toBe(1)
      s.optionen.forEach((o) => expect(KATEGORIE_LABEL[o]).toBeDefined())
      expect(s.vorbeugung.length).toBeGreaterThan(0)
    }
    expect(SECHS_R.map((r) => r.id)).toEqual(['patient', 'arzneimittel', 'dosis', 'applikation', 'zeitpunkt', 'dokumentation'])
    expect(VARIANTEN.find((v) => v.name === '6-R-Regel')?.inhalt.length).toBe(6)
    expect(VARIANTEN.find((v) => v.name === '10-R-Regel')?.inhalt.length).toBe(10)
    pruefeMeta(SICHERHEIT_META, 'sicherheit')
  })
})

describe('Pharmakologie – Einheiten', () => {
  it('rechnet Masse, Volumen und Prozent korrekt um', () => {
    expect(masse(1, 'g', 'mg')).toBe(1000)
    expect(masse(0.25, 'g', 'mg')).toBe(250)
    expect(masse(500, 'µg', 'mg')).toBe(0.5)
    expect(masse(0.1, 'mg', 'µg')).toBe(100)
    expect(masse(2, 'kg', 'g')).toBe(2000)
    expect(masse(1, 'g', 'µg')).toBe(1_000_000)
    expect(volumen(1.5, 'l', 'ml')).toBe(1500)
    expect(volumen(250, 'ml', 'l')).toBe(0.25)
    expect(prozentZuMgProMl(1)).toBe(10)
    expect(prozentZuMgProMl(0.9)).toBe(9)
    expect(prozentZuMgProMl(40)).toBe(400)
    expect(mgProMlZuProzent(50)).toBe(5)
  })

  it('rundet mathematisch und liest deutsche Zahlen', () => {
    expect(runde(2.45, 1)).toBe(2.5)
    expect(runde(1.005, 2)).toBe(1.01)
    expect(runde(27.5, 0)).toBe(28)
    expect(runde(41.666, 0)).toBe(42)
    expect(parseZahl('1.5')).toBe(1.5)
    expect(parseZahl('2.500')).toBe(2500)
    expect(parseZahl('1.5')).toBe(1.5)
    expect(parseZahl('2.500')).toBe(2500)
    expect(parseZahl(' 12 ')).toBe(12)
    expect(parseZahl('1.000,5')).toBe(1000.5)
    expect(parseZahl('abc')).toBeNull()
    expect(parseZahl('')).toBeNull()
    expect(zahl(0.1 + 0.2)).toBe('0,3')
  })

  it('Umrechnungsübungen sind konsistent', () => {
    for (let s = 1; s < 400; s++) {
      const a = neueUmrechnung(s)
      expect(Number.isFinite(a.loesung)).toBe(true)
      expect(a.loesung).toBeGreaterThan(0)
    }
  })
})

describe('Pharmakologie – Rechentrainer', () => {
  it('Stichproben: Ergebnisse stimmen mit unabhängiger Rechnung überein', () => {
    const zahlen = (t: string): number[] => (t.match(/\d+(?:\.\d{3})*(?:,\d+)?/g) ?? []).map((x) => Number(x.replace(/\./g, '').replace(',', '.')))
    for (let seed = 1; seed <= 300; seed++) {
      for (const { id } of TYPEN) {
        const a = neueRechenaufgabe(id, seed)
        const n = zahlen(a.text)
        let soll: number | null = null
        if (a.typ === 'aufziehen') soll = a.text.includes('µg') ? (n[2] / 1000) / (n[0] / n[1]) : n[2] / (n[0] / n[1])
        if (a.typ === 'menge') soll = (n[0] / n[1]) * n[2]
        if (a.typ === 'einheiten') soll = n[1] / n[0]
        if (a.typ === 'tropfen') soll = (n[0] * 20) / (a.text.includes('Minuten') ? n[1] : n[1] * 60)
        if (a.typ === 'laufzeit') soll = a.text.includes('Tropfen') ? (n[0] * 20) / n[1] : (n[0] / n[1]) * 60
        if (a.typ === 'perfusor') soll = a.text.includes('Spritze') ? n[3] / (n[1] / n[2]) : n[0] / n[1]
        if (a.typ === 'prozent') soll = a.einheit === 'g' ? (n[0] * n[1]) / 100 : n[0] * 10 * n[1]
        expect(soll, `${a.typ} ${seed}: ${a.text}`).not.toBeNull()
        expect(Math.abs(a.exakt - soll!), `${a.typ} ${seed}: ${a.text}`).toBeLessThan(1e-6)
      }
    }
  })

  it('Eigenschaften: plausible, positive Werte; Lösung = gerundetes Ergebnis; Bewertung', () => {
    for (let seed = 1; seed <= 500; seed++) {
      for (const { id } of TYPEN) {
        const a = neueRechenaufgabe(id, seed)
        expect(a.exakt).toBeGreaterThan(0)
        expect(a.loesung).toBe(runde(a.exakt, a.stellen))
        expect(a.schritte.length).toBeGreaterThanOrEqual(2)
        if (a.einheit === 'ml' && a.typ !== 'perfusor') expect(a.loesung).toBeLessThanOrEqual(20)
        if (a.einheit === 'Tropfen/min') expect(a.loesung).toBeLessThanOrEqual(400)
        // Bewertung: Lösung (mit Komma) ist richtig, deutlich falscher Wert ist falsch
        expect(bewerte(a, zahl(a.loesung)).ok).toBe(true)
        expect(bewerte(a, String(a.loesung * 10 + 7)).ok).toBe(false)
        expect(bewerte(a, 'abc')).toEqual({ ok: false, grund: 'ungueltig' })
      }
    }
  })

  it('bekannte Beispiele', () => {
    // 1000 ml in 8 h → 2500 Tropfen/h ÷ 60 = 41,67 → 42 Tropfen/min
    const t = { typ: 'tropfen', exakt: (1000 * 20) / 480, stellen: 0, loesung: 42 } as Parameters<typeof bewerte>[0]
    expect(bewerte(t, '42').ok).toBe(true)
    expect(bewerte(t, '41')).toEqual({ ok: false, grund: 'rundung' })
    expect(bewerte(t, '83')).toEqual({ ok: false, grund: 'falsch' })
    pruefeMeta(RECHNEN_META, 'rechnen')
  })
})
