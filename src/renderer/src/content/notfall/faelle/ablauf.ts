// Ablauf eines Schockraum-Falls als reine Funktionen (UI-unabhängig, testbar).
import {
  auswerten, patchVitals, pruefeEkg,
  type EkgAntwort, type EkgPruefung, type Fall, type Knoten, type Option, type Vitals
} from './typen'

export interface Eintrag {
  knotenId: string
  phase: string
  /** Minute seit Eintreffen, zu der die Entscheidung fiel */
  minute: number
  art: 'entscheidung' | 'ekg'
  option?: Option
  ekg?: { antwort: EkgAntwort; pruefung: EkgPruefung }
  /** Zustand nach der Entscheidung */
  vitals: Vitals
}

export interface Lauf {
  knotenId: string
  minute: number
  vitals: Vitals
  verlauf: Eintrag[]
}

/** Knoten betreten: Zustand des Knotens übernehmen. */
function betrete(fall: Fall, id: string, vitals: Vitals): Vitals {
  const n = fall.knoten[id]
  if (!n) throw new Error(`${fall.id}: Knoten ${id} fehlt`)
  return patchVitals(vitals, n.vitals)
}

export function starte(fall: Fall): Lauf {
  return { knotenId: fall.start, minute: 0, vitals: betrete(fall, fall.start, fall.startVitals), verlauf: [] }
}

export function aktuellerKnoten(fall: Fall, lauf: Lauf): Knoten {
  return fall.knoten[lauf.knotenId]
}

export function waehle(fall: Fall, lauf: Lauf, option: Option): Lauf {
  const n = aktuellerKnoten(fall, lauf)
  if (n.typ !== 'entscheidung' || !n.optionen.includes(option)) throw new Error(`${fall.id}: Option ${option.id} passt nicht zu ${n.id}`)
  const nach = patchVitals(lauf.vitals, option.vitals)
  const eintrag: Eintrag = { knotenId: n.id, phase: n.phase, minute: lauf.minute, art: 'entscheidung', option, vitals: nach }
  return { knotenId: option.next, minute: lauf.minute + option.minuten, vitals: betrete(fall, option.next, nach), verlauf: [...lauf.verlauf, eintrag] }
}

/** Dauer einer EKG-Befundung im Verlauf (Minuten) – richtig befundet geht es schneller weiter. */
export const EKG_MINUTEN = { richtig: 1, falsch: 3 } as const

export function befunde(fall: Fall, lauf: Lauf, antwort: EkgAntwort): Lauf {
  const n = aktuellerKnoten(fall, lauf)
  if (n.typ !== 'ekg') throw new Error(`${fall.id}: ${n.id} ist keine EKG-Aufgabe`)
  const pruefung = pruefeEkg(n.ekg, antwort)
  const next = pruefung.korrekt ? n.ekg.weiter.richtig : n.ekg.weiter.falsch
  const eintrag: Eintrag = { knotenId: n.id, phase: n.phase, minute: lauf.minute, art: 'ekg', ekg: { antwort, pruefung }, vitals: lauf.vitals }
  const dauer = pruefung.korrekt ? EKG_MINUTEN.richtig : EKG_MINUTEN.falsch
  return { knotenId: next, minute: lauf.minute + dauer, vitals: betrete(fall, next, lauf.vitals), verlauf: [...lauf.verlauf, eintrag] }
}

export interface Ergebnis {
  /** 0–1 je Dimension (Reihenfolge DIMENSIONEN) */
  dimensionen: number[]
  /** 0–1, Mittel der Teilbefunde aller EKG-Aufgaben */
  ekg: number
  /** Gesamt 0–1: Dimensionen und EKG gleich gewichtet */
  gesamt: number
  entscheidungen: number
  geeignet: number
}

export function ergebnis(lauf: Lauf): Ergebnis {
  const opts = lauf.verlauf.flatMap((e) => (e.option ? [e.option] : []))
  const ekgs = lauf.verlauf.flatMap((e) => (e.ekg ? [e.ekg.pruefung.anteil] : []))
  const dimensionen = auswerten(opts)
  const ekg = ekgs.length ? ekgs.reduce((a, b) => a + b, 0) / ekgs.length : 0
  const werte = [...dimensionen, ekg]
  return {
    dimensionen, ekg,
    gesamt: werte.reduce((a, b) => a + b, 0) / werte.length,
    entscheidungen: lauf.verlauf.length,
    geeignet: opts.filter((o) => o.einstufung === 'geeignet').length + lauf.verlauf.filter((e) => e.ekg?.pruefung.korrekt).length
  }
}

/** „06:42“ + Minuten → „06:49“ */
export function uhrzeitPlus(hhmm: string, minuten: number): string {
  const [h, m] = hhmm.split(':').map(Number)
  const t = (h * 60 + m + Math.floor(minuten)) % (24 * 60)
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

/** Minuten seit Eintreffen als „T+mm:ss“ */
export function tPlus(minuten: number): string {
  const s = Math.round(minuten * 60)
  return `T+${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}
