// Einheitenumrechnung und Rechentrainer (Medikamenten- und Infusionsberechnung).
// Alle Aufgaben sind FIKTIV: Präparate heißen „Präparat A/B/…“, Zahlen sind plausibel gewählt,
// aber ausdrücklich keine Dosierungsempfehlung.
import { Q, meta } from './quellen'

export const FIKTIV_HINWEIS = 'Fiktive Lernaufgabe – keine Dosierungsempfehlung'
export const TROPFEN_PRO_ML = 20

export const RECHNEN_META = meta(Q.icare, Q.isoTropfen, Q.apsAmts)

/* ---------------- Zahlen ---------------- */

/** Rundet auf n Nachkommastellen (mathematisch, ab 5 aufrunden) ohne Gleitkomma-Artefakte. */
export function runde(x: number, stellen = 0): number {
  const f = 10 ** stellen
  return sauber(Math.round(sauber(x * f)) / f)
}

/** Beseitigt Gleitkomma-Reste wie 0,30000000000000004 */
export const sauber = (x: number): number => Number(x.toPrecision(12))

/** Deutsche Zahlendarstellung */
export function zahl(x: number, maxStellen = 4): string {
  return sauber(x).toLocaleString('de-DE', { maximumFractionDigits: maxStellen, useGrouping: true })
}

/** Liest „1,5“, „1.5“, „ 1 000 “ – gibt null bei ungültiger Eingabe zurück. */
export function parseZahl(s: string): number | null {
  let t = s.trim().replace(/\s/g, '')
  if (!t) return null
  // Komma = Dezimaltrennzeichen; Punkte in Dreiergruppen (1.000) = Tausendertrennzeichen
  if (t.includes(',') || /^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '').replace(',', '.')
  if (!/^-?\d*\.?\d+$/.test(t) && !/^-?\d+\.?$/.test(t)) return null
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}

/* ---------------- Einheiten ---------------- */

export type Masse = 'kg' | 'g' | 'mg' | 'µg'
export type Volumen = 'l' | 'ml'
const MASSE_EXP: Record<Masse, number> = { kg: 3, g: 0, mg: -3, 'µg': -6 }
const VOL_EXP: Record<Volumen, number> = { l: 0, ml: -3 }

export function masse(wert: number, von: Masse, nach: Masse): number {
  return sauber(wert * 10 ** (MASSE_EXP[von] - MASSE_EXP[nach]))
}
export function volumen(wert: number, von: Volumen, nach: Volumen): number {
  return sauber(wert * 10 ** (VOL_EXP[von] - VOL_EXP[nach]))
}
/** Prozentangabe einer Lösung (m/V): 1 % = 1 g/100 ml = 10 mg/ml */
export const prozentZuMgProMl = (p: number): number => sauber(p * 10)
export const mgProMlZuProzent = (c: number): number => sauber(c / 10)

/* ---------------- Zufall ---------------- */

/** deterministischer Zufallsgenerator (mulberry32) */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const wahl = <T,>(r: () => number, a: readonly T[]): T => a[Math.floor(r() * a.length)]
const ganz = (r: () => number, min: number, max: number): number => min + Math.floor(r() * (max - min + 1))
const PRAEPARATE = ['Präparat A', 'Präparat B', 'Präparat C', 'Präparat D', 'Präparat K', 'Präparat M', 'Präparat R', 'Präparat T']

/* ---------------- Rechentrainer ---------------- */

export type AufgabenTyp = 'aufziehen' | 'menge' | 'prozent' | 'einheiten' | 'tropfen' | 'perfusor' | 'laufzeit'
export type Bereich = 'medikamente' | 'infusion'

export const TYPEN: { id: AufgabenTyp; bereich: Bereich; titel: string; kurz: string }[] = [
  { id: 'aufziehen', bereich: 'medikamente', titel: 'Aufzuziehende Menge', kurz: 'Wie viel ml enthalten die angeordnete Wirkstoffmenge?' },
  { id: 'menge', bereich: 'medikamente', titel: 'Wirkstoffmenge', kurz: 'Wie viel Wirkstoff steckt in einem Volumen?' },
  { id: 'prozent', bereich: 'medikamente', titel: 'Prozentlösungen', kurz: '%-Angaben in mg/ml bzw. g umrechnen' },
  { id: 'einheiten', bereich: 'medikamente', titel: 'Internationale Einheiten', kurz: 'IE-Angaben in ml umrechnen' },
  { id: 'tropfen', bereich: 'infusion', titel: 'Tropfgeschwindigkeit', kurz: 'Tropfen pro Minute bei Schwerkraftinfusion' },
  { id: 'perfusor', bereich: 'infusion', titel: 'Laufrate ml/h', kurz: 'Spritzenpumpe oder Infusionspumpe einstellen' },
  { id: 'laufzeit', bereich: 'infusion', titel: 'Laufzeit', kurz: 'Wie lange läuft die Infusion?' }
]

export interface Rechenaufgabe {
  typ: AufgabenTyp
  /** Fragetext (fiktive Situation) */
  text: string
  /** gegebene Größen zur übersichtlichen Anzeige */
  gegeben: { label: string; wert: string }[]
  frage: string
  /** Einheit der Antwort */
  einheit: string
  /** exaktes Ergebnis */
  exakt: number
  /** Nachkommastellen der erwarteten Antwort */
  stellen: number
  /** erwartete (gerundete) Antwort */
  loesung: number
  rundung: string
  /** Lösungsweg (Dreisatz) */
  schritte: string[]
  /** zusätzlicher Hinweis zur Lösung, z. B. Umrechnung in h und min */
  zusatz?: string
}

export const RUNDUNG = {
  ml: 'Aufzuziehende Volumina auf eine Nachkommastelle (0,1 ml) runden – das entspricht der Skalierung üblicher Spritzen. Bei sehr kleinen Mengen werden spezielle Spritzen (z. B. 1-ml-Spritze mit 0,01-ml-Teilung) verwendet.',
  menge: 'Wirkstoffmengen auf höchstens zwei Nachkommastellen angeben.',
  tropfen: 'Tropfen lassen sich nur ganz zählen: auf ganze Tropfen pro Minute runden (ab ,5 aufrunden).',
  rate: 'Laufraten von Spritzen- und Infusionspumpen auf eine Nachkommastelle (0,1 ml/h) runden.',
  minuten: 'Laufzeiten auf ganze Minuten runden.'
} as const

function baue(a: Omit<Rechenaufgabe, 'loesung'>): Rechenaufgabe {
  return { ...a, exakt: sauber(a.exakt), loesung: runde(a.exakt, a.stellen) }
}

const hMin = (min: number): string => {
  const m = Math.round(min)
  const h = Math.floor(m / 60)
  const r = m % 60
  return h ? `${h} h${r ? ` ${r} min` : ''}` : `${r} min`
}

type Generator = (r: () => number) => Rechenaufgabe

const GEN: Record<AufgabenTyp, Generator> = {
  aufziehen(r) {
    const p = wahl(r, PRAEPARATE)
    const mitUmrechnung = r() < 0.3
    if (mitUmrechnung) {
      // Ampulle in mg, Anordnung in µg
      const [mgAmp, vol] = wahl(r, [[0.5, 1], [1, 1], [0.1, 1], [0.5, 2], [1, 10], [2, 2]] as const)
      const cUg = (mgAmp * 1000) / vol // µg/ml
      const ml = runde(ganz(r, 2, vol * 10 - 1) / 10, 1)
      const ug = sauber(cUg * ml)
      return baue({
        typ: 'aufziehen', text: `Eine Ampulle ${p} enthält ${zahl(mgAmp)} mg Wirkstoff in ${zahl(vol)} ml. Angeordnet sind ${zahl(ug)} µg.`,
        gegeben: [{ label: 'Ampulle', wert: `${zahl(mgAmp)} mg / ${zahl(vol)} ml` }, { label: 'Angeordnet', wert: `${zahl(ug)} µg` }],
        frage: 'Wie viel ml ziehst du auf?', einheit: 'ml', exakt: ml, stellen: 1, rundung: RUNDUNG.ml,
        schritte: [
          `Einheiten angleichen: ${zahl(mgAmp)} mg = ${zahl(mgAmp * 1000)} µg (1 mg = 1000 µg)`,
          `${zahl(mgAmp * 1000)} µg sind in ${zahl(vol)} ml`,
          `1 µg ist in ${zahl(vol)} ÷ ${zahl(mgAmp * 1000)} ml`,
          `${zahl(ug)} µg sind in ${zahl(vol)} ÷ ${zahl(mgAmp * 1000)} × ${zahl(ug)} = ${zahl(ml)} ml`
        ]
      })
    }
    const [mg, vol] = wahl(r, [[10, 1], [20, 2], [50, 5], [100, 10], [40, 2], [500, 5], [5, 1], [250, 5], [200, 10], [80, 4], [1000, 10]] as const)
    const c = mg / vol
    const ml = runde(ganz(r, 2, vol * 10) / 10, 1)
    const dose = sauber(c * ml)
    return baue({
      typ: 'aufziehen', text: `Eine Ampulle ${p} enthält ${zahl(mg)} mg Wirkstoff in ${zahl(vol)} ml Lösung. Angeordnet sind ${zahl(dose)} mg.`,
      gegeben: [{ label: 'Ampulle', wert: `${zahl(mg)} mg / ${zahl(vol)} ml` }, { label: 'Angeordnet', wert: `${zahl(dose)} mg` }],
      frage: 'Wie viel ml ziehst du auf?', einheit: 'ml', exakt: ml, stellen: 1, rundung: RUNDUNG.ml,
      schritte: [
        `${zahl(mg)} mg sind in ${zahl(vol)} ml`,
        `1 mg ist in ${zahl(vol)} ÷ ${zahl(mg)} = ${zahl(vol / mg)} ml`,
        `${zahl(dose)} mg sind in ${zahl(vol / mg)} × ${zahl(dose)} = ${zahl(ml)} ml`,
        `Kurz: Volumen = angeordnete Menge ÷ Konzentration = ${zahl(dose)} mg ÷ ${zahl(c)} mg/ml`
      ]
    })
  },

  menge(r) {
    const p = wahl(r, PRAEPARATE)
    const [mg, vol] = wahl(r, [[100, 5], [50, 10], [40, 4], [250, 50], [1000, 20], [20, 2], [500, 100], [10, 2]] as const)
    const c = mg / vol
    const ml = ganz(r, 1, Math.min(vol * 2, 40)) / 2
    const res = sauber(c * ml)
    return baue({
      typ: 'menge', text: `${p}: ${zahl(mg)} mg Wirkstoff sind in ${zahl(vol)} ml Lösung gelöst. Es wurden ${zahl(ml)} ml verabreicht.`,
      gegeben: [{ label: 'Lösung', wert: `${zahl(mg)} mg / ${zahl(vol)} ml` }, { label: 'Verabreicht', wert: `${zahl(ml)} ml` }],
      frage: 'Wie viel mg Wirkstoff wurden verabreicht?', einheit: 'mg', exakt: res, stellen: 2, rundung: RUNDUNG.menge,
      schritte: [
        `${zahl(vol)} ml enthalten ${zahl(mg)} mg`,
        `1 ml enthält ${zahl(mg)} ÷ ${zahl(vol)} = ${zahl(c)} mg`,
        `${zahl(ml)} ml enthalten ${zahl(c)} × ${zahl(ml)} = ${zahl(res)} mg`
      ]
    })
  },

  prozent(r) {
    const proz = wahl(r, [0.5, 1, 2, 5, 10, 20, 40] as const)
    const vol = wahl(r, [2, 5, 10, 20, 50, 100, 250, 500] as const)
    const inGramm = vol >= 50
    const mgProMl = prozentZuMgProMl(proz)
    const res = inGramm ? sauber((proz * vol) / 100) : sauber(mgProMl * vol)
    return baue({
      typ: 'prozent', text: `Eine ${zahl(proz)}%ige Lösung (fiktives ${wahl(r, PRAEPARATE)}, Angabe als Masse pro Volumen). Es liegen ${zahl(vol)} ml vor.`,
      gegeben: [{ label: 'Konzentration', wert: `${zahl(proz)} %` }, { label: 'Volumen', wert: `${zahl(vol)} ml` }],
      frage: `Wie viel ${inGramm ? 'g' : 'mg'} Wirkstoff sind enthalten?`, einheit: inGramm ? 'g' : 'mg', exakt: res, stellen: 2, rundung: RUNDUNG.menge,
      schritte: inGramm
        ? [`${zahl(proz)} % bedeutet ${zahl(proz)} g in 100 ml`, `1 ml enthält ${zahl(proz)} ÷ 100 = ${zahl(proz / 100)} g`, `${zahl(vol)} ml enthalten ${zahl(proz / 100)} × ${zahl(vol)} = ${zahl(res)} g`]
        : [`${zahl(proz)} % bedeutet ${zahl(proz)} g = ${zahl(proz * 1000)} mg in 100 ml`, `1 ml enthält ${zahl(proz * 1000)} ÷ 100 = ${zahl(mgProMl)} mg (Merke: % × 10 = mg/ml)`, `${zahl(vol)} ml enthalten ${zahl(mgProMl)} × ${zahl(vol)} = ${zahl(res)} mg`]
    })
  },

  einheiten(r) {
    const p = wahl(r, PRAEPARATE)
    const c = wahl(r, [100, 1000, 2500, 5000, 10000] as const)
    const ml = runde(ganz(r, 1, 20) / 10, 1)
    const ie = sauber(c * ml)
    return baue({
      typ: 'einheiten', text: `${p} liegt in einer Konzentration von ${zahl(c)} IE pro ml vor. Angeordnet sind ${zahl(ie)} IE.`,
      gegeben: [{ label: 'Konzentration', wert: `${zahl(c)} IE/ml` }, { label: 'Angeordnet', wert: `${zahl(ie)} IE` }],
      frage: 'Wie viel ml werden benötigt?', einheit: 'ml', exakt: ml, stellen: 1, rundung: RUNDUNG.ml,
      schritte: [`${zahl(c)} IE sind in 1 ml`, `1 IE ist in 1 ÷ ${zahl(c)} ml`, `${zahl(ie)} IE sind in ${zahl(ie)} ÷ ${zahl(c)} = ${zahl(ml)} ml`]
    })
  },

  tropfen(r) {
    // plausible Kombinationen (Schwerkraftinfusion, keine extremen Tropfraten)
    const [vol, zeiten] = wahl(r, [[100, [0.5, 1]], [250, [1, 2, 3]], [500, [2, 3, 4, 5, 6, 8]], [500, [3, 4, 6]], [1000, [4, 5, 6, 8, 10, 12, 24]], [1000, [6, 8, 12]]] as const)
    const std: number = wahl(r, zeiten)
    const min = std * 60
    const tropfen = vol * TROPFEN_PRO_ML
    const exakt = tropfen / min
    return baue({
      typ: 'tropfen', text: `${zahl(vol)} ml einer fiktiven Infusionslösung sollen über ${std < 1 ? `${zahl(min)} Minuten` : `${zahl(std)} ${std === 1 ? 'Stunde' : 'Stunden'}`} per Schwerkraft mit einem Standard-Infusionsbesteck laufen.`,
      gegeben: [{ label: 'Volumen', wert: `${zahl(vol)} ml` }, { label: 'Zeit', wert: std < 1 ? `${zahl(min)} min` : `${zahl(std)} h` }, { label: 'Besteck', wert: '1 ml = 20 Tropfen' }],
      frage: 'Wie viele Tropfen pro Minute stellst du ein?', einheit: 'Tropfen/min', exakt, stellen: 0, rundung: RUNDUNG.tropfen,
      schritte: [
        `Volumen in Tropfen: ${zahl(vol)} ml × 20 = ${zahl(tropfen)} Tropfen`,
        `Zeit in Minuten: ${std < 1 ? `${zahl(min)} min` : `${zahl(std)} h × 60 = ${zahl(min)} min`}`,
        `Tropfen pro Minute: ${zahl(tropfen)} ÷ ${zahl(min)} = ${zahl(exakt, 2)} ≈ ${zahl(runde(exakt, 0))}`,
        'Faustregel: ml pro Stunde ÷ 3 = Tropfen pro Minute'
      ]
    })
  },

  perfusor(r) {
    const p = wahl(r, PRAEPARATE)
    if (r() < 0.4) {
      const vol = wahl(r, [50, 100, 250, 500, 1000] as const)
      const std = wahl(r, [0.5, 1, 2, 3, 4, 6, 8, 12, 24] as const)
      const exakt = vol / std
      return baue({
        typ: 'perfusor', text: `${zahl(vol)} ml einer fiktiven Infusionslösung sollen über ${zahl(std)} ${std === 1 ? 'Stunde' : 'Stunden'} mit einer Infusionspumpe laufen.`,
        gegeben: [{ label: 'Volumen', wert: `${zahl(vol)} ml` }, { label: 'Zeit', wert: `${zahl(std)} h` }],
        frage: 'Welche Laufrate stellst du ein?', einheit: 'ml/h', exakt, stellen: 1, rundung: RUNDUNG.rate,
        schritte: [`In ${zahl(std)} h sollen ${zahl(vol)} ml laufen`, `In 1 h laufen ${zahl(vol)} ÷ ${zahl(std)} = ${zahl(exakt, 2)} ml`, `Laufrate ≈ ${zahl(runde(exakt, 1))} ml/h`]
      })
    }
    const [mg, vol] = wahl(r, [[50, 50], [100, 50], [250, 50], [10, 50], [500, 50], [20, 20], [5, 50]] as const)
    const c = mg / vol
    const rate = ganz(r, 2, 24) / 2
    const mgh = sauber(c * rate)
    return baue({
      typ: 'perfusor', text: `In einer 50-ml-Spritze (fiktiv) sind ${zahl(mg)} mg ${p} auf ${zahl(vol)} ml verdünnt. Angeordnet sind ${zahl(mgh)} mg pro Stunde.`,
      gegeben: [{ label: 'Spritze', wert: `${zahl(mg)} mg / ${zahl(vol)} ml` }, { label: 'Angeordnet', wert: `${zahl(mgh)} mg/h` }],
      frage: 'Welche Laufrate stellst du an der Spritzenpumpe ein?', einheit: 'ml/h', exakt: rate, stellen: 1, rundung: RUNDUNG.rate,
      schritte: [`Konzentration: ${zahl(mg)} mg ÷ ${zahl(vol)} ml = ${zahl(c)} mg/ml`, `${zahl(c)} mg sind in 1 ml`, `${zahl(mgh)} mg sind in ${zahl(mgh)} ÷ ${zahl(c)} = ${zahl(rate)} ml`, `Laufrate: ${zahl(rate)} ml/h`]
    })
  },

  laufzeit(r) {
    if (r() < 0.5) {
      const vol = wahl(r, [100, 250, 500, 1000] as const)
      const rate = wahl(r, [20, 25, 40, 50, 60, 75, 80, 100, 120, 125, 150, 200] as const)
      const exakt = (vol / rate) * 60
      return baue({
        typ: 'laufzeit', text: `${zahl(vol)} ml einer fiktiven Infusionslösung laufen mit ${zahl(rate)} ml/h über eine Infusionspumpe.`,
        gegeben: [{ label: 'Volumen', wert: `${zahl(vol)} ml` }, { label: 'Laufrate', wert: `${zahl(rate)} ml/h` }],
        frage: 'Wie lange läuft die Infusion (in Minuten)?', einheit: 'min', exakt, stellen: 0, rundung: RUNDUNG.minuten,
        schritte: [`${zahl(rate)} ml laufen in 1 h`, `${zahl(vol)} ml laufen in ${zahl(vol)} ÷ ${zahl(rate)} = ${zahl(vol / rate, 3)} h`, `In Minuten: ${zahl(vol / rate, 3)} × 60 = ${zahl(exakt, 2)} ≈ ${zahl(runde(exakt, 0))} min`],
        zusatz: `${zahl(runde(exakt, 0))} min = ${hMin(exakt)}`
      })
    }
    const vol = wahl(r, [100, 250, 500, 1000] as const)
    const tpm = wahl(r, [10, 14, 20, 25, 28, 30, 40, 42, 50, 60] as const)
    const tropfen = vol * TROPFEN_PRO_ML
    const exakt = tropfen / tpm
    return baue({
      typ: 'laufzeit', text: `${zahl(vol)} ml einer fiktiven Infusionslösung laufen per Schwerkraft mit ${zahl(tpm)} Tropfen pro Minute (Standardbesteck).`,
      gegeben: [{ label: 'Volumen', wert: `${zahl(vol)} ml` }, { label: 'Tropfgeschwindigkeit', wert: `${zahl(tpm)} Tropfen/min` }, { label: 'Besteck', wert: '1 ml = 20 Tropfen' }],
      frage: 'Wie lange läuft die Infusion (in Minuten)?', einheit: 'min', exakt, stellen: 0, rundung: RUNDUNG.minuten,
      schritte: [`Volumen in Tropfen: ${zahl(vol)} × 20 = ${zahl(tropfen)} Tropfen`, `${zahl(tpm)} Tropfen laufen in 1 min`, `${zahl(tropfen)} Tropfen laufen in ${zahl(tropfen)} ÷ ${zahl(tpm)} = ${zahl(exakt, 2)} ≈ ${zahl(runde(exakt, 0))} min`],
      zusatz: `${zahl(runde(exakt, 0))} min = ${hMin(exakt)}`
    })
  }
}

export function neueRechenaufgabe(typ: AufgabenTyp, seed: number): Rechenaufgabe {
  return GEN[typ](rng(seed))
}

export type Bewertung = { ok: true; exaktGleich: boolean } | { ok: false; grund: 'ungueltig' | 'falsch' | 'rundung' }

/**
 * Bewertet eine Eingabe. Richtig ist jede Zahl, die auf die geforderten Nachkommastellen gerundet
 * die Lösung ergibt. Zu grob gerundete Werte (z. B. 2 statt 2,4 ml) gelten als Rundungsfehler.
 */
export function bewerte(a: Rechenaufgabe, eingabe: string): Bewertung {
  const x = parseZahl(eingabe)
  if (x === null) return { ok: false, grund: 'ungueltig' }
  if (runde(x, a.stellen) === a.loesung) return { ok: true, exaktGleich: Math.abs(x - a.loesung) < 1e-9 }
  // auf weniger Stellen gerundet, aber in der Nähe → Rundungsfehler erklären
  if (Math.abs(x - a.exakt) < 10 ** -a.stellen) return { ok: false, grund: 'rundung' }
  return { ok: false, grund: 'falsch' }
}

/* ---------------- Einheiten-Übung ---------------- */

export interface Umrechnungsaufgabe { frage: string; einheit: string; loesung: number; erklaerung: string }

export function neueUmrechnung(seed: number): Umrechnungsaufgabe {
  const r = rng(seed)
  const art = ganz(r, 0, 4)
  if (art === 0) {
    const [von, nach] = wahl(r, [['g', 'mg'], ['mg', 'g'], ['mg', 'µg'], ['µg', 'mg'], ['kg', 'g'], ['g', 'kg']] as const)
    const basis = wahl(r, [0.05, 0.1, 0.25, 0.5, 1.5, 2, 5, 40, 125, 250, 500, 750, 2500] as const)
    const loesung = masse(basis, von, nach)
    const groesser = MASSE_EXP[von] > MASSE_EXP[nach]
    return { frage: `${zahl(basis)} ${von} = ? ${nach}`, einheit: nach, loesung, erklaerung: `Zwischen ${von} und ${nach} liegt der Faktor 1000. Von der größeren zur kleineren Einheit wird multipliziert, umgekehrt geteilt: ${zahl(basis)} ${groesser ? '×' : '÷'} 1000 = ${zahl(loesung, 6)} ${nach}.` }
  }
  if (art === 1) {
    const [von, nach] = wahl(r, [['l', 'ml'], ['ml', 'l']] as const)
    const basis = von === 'l' ? wahl(r, [0.1, 0.25, 0.5, 1, 1.5, 2, 3] as const) : wahl(r, [50, 100, 250, 500, 750, 1500] as const)
    const loesung = volumen(basis, von, nach)
    return { frage: `${zahl(basis)} ${von} = ? ${nach}`, einheit: nach, loesung, erklaerung: `1 l = 1000 ml. ${zahl(basis)} ${von === 'l' ? '× 1000' : '÷ 1000'} = ${zahl(loesung)} ${nach}.` }
  }
  if (art === 2) {
    const p = wahl(r, [0.1, 0.5, 0.9, 1, 2, 5, 10, 20, 40] as const)
    return { frage: `Eine ${zahl(p)}%ige Lösung enthält wie viel mg pro ml?`, einheit: 'mg/ml', loesung: prozentZuMgProMl(p), erklaerung: `${zahl(p)} % = ${zahl(p)} g in 100 ml = ${zahl(p * 1000)} mg in 100 ml = ${zahl(p * 10)} mg in 1 ml. Merke: Prozent × 10 = mg/ml.` }
  }
  if (art === 3) {
    const c = wahl(r, [1, 2, 5, 10, 20, 50, 100, 400] as const)
    return { frage: `Eine Lösung enthält ${zahl(c)} mg/ml. Wie viel Prozent sind das?`, einheit: '%', loesung: mgProMlZuProzent(c), erklaerung: `${zahl(c)} mg/ml = ${zahl(c * 100)} mg in 100 ml = ${zahl(c / 10)} g in 100 ml = ${zahl(c / 10)} %. Merke: mg/ml ÷ 10 = Prozent.` }
  }
  const ml = wahl(r, [0.2, 0.4, 0.5, 1, 2, 5] as const)
  const c = wahl(r, [100, 1000, 5000] as const)
  return { frage: `Eine Lösung enthält ${zahl(c)} IE/ml. Wie viele IE sind in ${zahl(ml)} ml?`, einheit: 'IE', loesung: sauber(c * ml), erklaerung: `${zahl(c)} IE pro ml × ${zahl(ml)} ml = ${zahl(c * ml)} IE. IE lassen sich nur innerhalb desselben Präparats über die Konzentration in ml umrechnen – nicht allgemein in mg.` }
}
