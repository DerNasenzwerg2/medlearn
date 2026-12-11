// Schockraum-Fallbeispiele: Datenmodell.
// Rollentrennung: Pflege beobachtet, befundet zur Einschätzung, priorisiert, handelt im Rahmen ihrer Kompetenz
// und informiert. Diagnosestellung, Medikamentenanordnung und Defibrillationsentscheidung liegen beim
// ärztlichen Team-Leader – sie erscheinen nur als Teamhandlung, ohne Dosierungen.
import type { ContentMeta } from '../../../../../shared/content'
import type { LeadId, RhythmId, RhythmSpec, Vitals } from '../../../modules/notfall/ecg/types'

export type { LeadId, RhythmId, RhythmSpec, Vitals }

export const DIMENSIONEN = [
  { id: 'sicherheit', label: 'Patientensicherheit', kurz: 'Gefahren erkennen, nichts übersehen' },
  { id: 'fachwissen', label: 'Pflegerisches Fachwissen', kurz: 'Maßnahmen korrekt und im Kompetenzrahmen' },
  { id: 'kommunikation', label: 'Kommunikation', kurz: 'ISBAR, Closed Loop, klare Übergabe' },
  { id: 'priorisierung', label: 'Priorisierung', kurz: 'xABCDE – das Dringlichste zuerst' },
  { id: 'denken', label: 'Klinisches Denken', kurz: 'Befunde verknüpfen, Verlauf vorausdenken' }
] as const

/** Punkte in der Reihenfolge von DIMENSIONEN, je 0–3 */
export type Scores = [number, number, number, number, number]

export type Einstufung = 'geeignet' | 'vertretbar' | 'ungeeignet'
export const EINSTUFUNG_LABEL: Record<Einstufung, string> = { geeignet: 'geeignet', vertretbar: 'vertretbar', ungeeignet: 'weniger geeignet' }

/** Teiländerung der Vitalwerte; `rhythm` ersetzt den Rhythmus vollständig. */
export type VitalsPatch = Partial<Vitals>

export interface Option {
  id: string
  /** Was die Pflegeperson tut oder sagt */
  text: string
  next: string
  /** verstrichene Zeit in Minuten */
  minuten: number
  einstufung: Einstufung
  s: Scores
  /** fachliche Begründung (Debriefing) */
  erklaerung: string
  /** Was daraufhin im Schockraum passiert (wird sofort gezeigt) */
  folge?: string
  /** Wirkung auf die Vitalwerte */
  vitals?: VitalsPatch
}

export type Regelmaessigkeit = 'regelmaessig' | 'unregelmaessig' | 'nicht-beurteilbar'
export type PWelle = 'normal' | 'ohne-bezug' | 'flimmerwellen' | 'saegezahn' | 'keine'
export type Qrs = 'schmal' | 'breit' | 'keine'

export const REGEL_LABEL: Record<Regelmaessigkeit, string> = {
  regelmaessig: 'regelmäßig', unregelmaessig: 'unregelmäßig', 'nicht-beurteilbar': 'nicht beurteilbar'
}
export const PWELLE_LABEL: Record<PWelle, string> = {
  normal: 'vorhanden, jeder P-Welle folgt ein QRS-Komplex',
  'ohne-bezug': 'vorhanden, aber ohne festen Bezug zum QRS-Komplex',
  flimmerwellen: 'keine P-Wellen, unruhige Grundlinie (Flimmerwellen)',
  saegezahn: 'Sägezahnartige Flatterwellen',
  keine: 'keine erkennbar'
}
export const QRS_LABEL: Record<Qrs, string> = { schmal: 'schmal (< 120 ms)', breit: 'breit (≥ 120 ms)', keine: 'keine abgrenzbaren QRS-Komplexe' }

/** Anzeigenamen aller Rhythmen des Vertrags (Record erzwingt Vollständigkeit). */
export const RHYTHMUS_LABEL: Record<RhythmId, string> = {
  sinus: 'Sinusrhythmus',
  sinustachykardie: 'Sinustachykardie',
  sinusbradykardie: 'Sinusbradykardie',
  vorhofflimmern: 'Vorhofflimmern',
  vorhofflattern: 'Vorhofflattern',
  avb1: 'AV-Block I°',
  'avb2-wenckebach': 'AV-Block II° Typ Wenckebach',
  'avb2-mobitz': 'AV-Block II° Typ Mobitz',
  avb3: 'AV-Block III° (totaler AV-Block)',
  vt: 'Ventrikuläre Tachykardie',
  kammerflimmern: 'Kammerflimmern',
  asystolie: 'Asystolie',
  'stemi-inferior': 'Sinusrhythmus mit ST-Hebungen inferior',
  'stemi-anterior': 'Sinusrhythmus mit ST-Hebungen anterior',
  pea: 'Pulslose elektrische Aktivität'
}
export const RHYTHM_IDS = Object.keys(RHYTHMUS_LABEL) as RhythmId[]

export interface EkgAufgabe {
  darstellung: 'streifen' | '12kanal'
  rhythm: RhythmSpec
  /** Länge des Streifens in Sekunden (nur Streifen) */
  sekunden?: number
  /** Kammerfrequenz; null = nicht bestimmbar (z. B. Kammerflimmern) */
  frequenz: { wert: number; toleranz: number } | null
  regelmaessig: Regelmaessigkeit
  pWellen: PWelle
  qrs: Qrs
  diagnose: RhythmId
  /** Auswahl für die Rhythmusdiagnose (enthält die richtige) */
  optionen: RhythmId[]
  /** optionale Zusatzfrage, z. B. Lokalisation der ST-Hebung */
  zusatz?: { frage: string; optionen: string[]; richtig: number }
  /** bei der Auflösung hervorgehobene Ableitungen (12-Kanal) */
  highlight?: LeadId[]
  /** Musterbefund mit Begründung */
  befund: string
  /** Was eine Fehlbefundung im Verlauf bedeutet */
  folgeFalsch: string
  weiter: { richtig: string; falsch: string }
}

interface Basis {
  id: string
  /** Phase im Ablauf, z. B. „Übernahme“, „Primary Survey“ */
  phase: string
  /** Was gerade passiert (Absätze) */
  situation: string[]
  /** Frage an die Lernenden */
  frage?: string
  /** Zustand beim Betreten des Knotens (überschreibt einzelne Werte) */
  vitals?: VitalsPatch
  /** ärztliche Teamhandlung, die beim Betreten des Knotens passiert */
  team?: string
}

export interface EntscheidungsKnoten extends Basis { typ: 'entscheidung'; optionen: Option[] }
export interface EkgKnoten extends Basis { typ: 'ekg'; ekg: EkgAufgabe }
export interface EndeKnoten extends Basis { typ: 'ende'; ende: { titel: string; text: string; ton: 'gut' | 'neutral' | 'kritisch' } }
export type Knoten = EntscheidungsKnoten | EkgKnoten | EndeKnoten

export interface Patient {
  name: string
  alter: number
  geschlecht: 'w' | 'm'
  gewichtKg?: number
  vorerkrankungen: string[]
  /** Medikamentenplan nur als Information (ohne Dosierungen) */
  medikation: string[]
  allergien: string[]
}

export interface Fall {
  id: string
  titel: string
  kurz: string
  /** Leitsymptom / Einweisungsgrund */
  leitsymptom: string
  /** Rhythmus der Pflicht-Befundung (für die Übersicht) */
  rhythmus: RhythmId
  /** Uhrzeit bei Eintreffen, „HH:MM“ */
  uhrzeit: string
  patient: Patient
  uebergabe: { schema: 'MIST' | 'ISBAR'; von: string; teile: { label: string; text: string }[] }
  startVitals: Vitals
  start: string
  knoten: Record<string, Knoten>
  lernhinweise: string[]
  meta: ContentMeta
}

export const k = (list: Knoten[]): Record<string, Knoten> => Object.fromEntries(list.map((n) => [n.id, n]))

/** Vitalwerte zusammenführen (Patch überschreibt Felder). */
export function patchVitals(v: Vitals, p?: VitalsPatch): Vitals {
  return p ? { ...v, ...p } : v
}

/* ---------------- Bewertung ---------------- */

export interface EkgAntwort {
  frequenz: number | null
  regelmaessig: Regelmaessigkeit | null
  pWellen: PWelle | null
  qrs: Qrs | null
  diagnose: RhythmId | null
  zusatz?: number | null
}

export interface EkgPruefung {
  frequenz: boolean
  regelmaessig: boolean
  pWellen: boolean
  qrs: boolean
  diagnose: boolean
  zusatz?: boolean
  /** Anteil richtiger Teilbefunde 0–1 */
  anteil: number
  /** maßgeblich für den Verlauf: Rhythmusdiagnose richtig */
  korrekt: boolean
}

export function pruefeEkg(a: EkgAufgabe, x: EkgAntwort): EkgPruefung {
  const frequenz = a.frequenz === null ? x.frequenz === null : x.frequenz !== null && Math.abs(x.frequenz - a.frequenz.wert) <= a.frequenz.toleranz
  const r: EkgPruefung = {
    frequenz,
    regelmaessig: x.regelmaessig === a.regelmaessig,
    pWellen: x.pWellen === a.pWellen,
    qrs: x.qrs === a.qrs,
    diagnose: x.diagnose === a.diagnose,
    anteil: 0,
    korrekt: false
  }
  if (a.zusatz) r.zusatz = x.zusatz === a.zusatz.richtig
  const teile = [r.frequenz, r.regelmaessig, r.pWellen, r.qrs, r.diagnose, ...(a.zusatz ? [!!r.zusatz] : [])]
  r.anteil = teile.filter(Boolean).length / teile.length
  r.korrekt = r.diagnose
  return r
}

/** Mittelwert je Dimension (0–1). */
export function auswerten(optionen: Pick<Option, 's'>[]): number[] {
  if (!optionen.length) return DIMENSIONEN.map(() => 0)
  return DIMENSIONEN.map((_, i) => optionen.reduce((sum, o) => sum + o.s[i], 0) / (3 * optionen.length))
}
