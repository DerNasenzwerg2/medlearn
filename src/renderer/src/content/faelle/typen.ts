// Klinische Fallbeispiele (Stationsalltag): Datenmodell einer verallgemeinerten Fall-Engine.
// Rollentrennung: Pflege erhebt, beobachtet, schätzt ein, priorisiert, handelt im eigenen Kompetenzrahmen,
// informiert und dokumentiert. Diagnosestellung und Medikamentenanordnung liegen beim ärztlichen Dienst –
// sie erscheinen nur als Teamhandlung und ohne Dosierungen.
import type { ContentMeta } from '../../../../shared/content'
import type { EkgAntwort, EkgAufgabe } from '../notfall/faelle/typen'

export type { EkgAntwort, EkgAufgabe }

/* ---------------- Einsatzorte ---------------- */

export type Einsatzort =
  | 'normalstation' | 'notaufnahme' | 'intensiv' | 'psychiatrie'
  | 'paediatrie' | 'ambulant' | 'altenpflege' | 'chirurgie'

export const EINSATZORTE: { id: Einsatzort; label: string; kurz: string }[] = [
  { id: 'normalstation', label: 'Normalstation', kurz: 'Innere Medizin' },
  { id: 'chirurgie', label: 'Chirurgische Station', kurz: 'Allgemein- und Viszeralchirurgie' },
  { id: 'notaufnahme', label: 'Notaufnahme', kurz: 'Schockraum' },
  { id: 'intensiv', label: 'Intensivstation', kurz: 'Interdisziplinäre Intensivpflege' },
  { id: 'psychiatrie', label: 'Psychiatrie', kurz: 'Akutpsychiatrische Station' },
  { id: 'paediatrie', label: 'Pädiatrie', kurz: 'Kinderstation' },
  { id: 'ambulant', label: 'Ambulante Pflege', kurz: 'Pflegedienst, Hausbesuch' },
  { id: 'altenpflege', label: 'Altenpflege', kurz: 'Stationäre Langzeitpflege' }
]
export const einsatzortLabel = (e: Einsatzort): string => EINSATZORTE.find((x) => x.id === e)?.label ?? e

/* ---------------- Bewertung ---------------- */

export const DIMENSIONEN = [
  { id: 'sicherheit', label: 'Patientensicherheit', kurz: 'Gefahren erkennen, nichts übersehen' },
  { id: 'fachwissen', label: 'Pflegerisches Fachwissen', kurz: 'Maßnahmen fachlich korrekt, im Kompetenzrahmen' },
  { id: 'kommunikation', label: 'Kommunikation', kurz: 'ISBAR, Übergabe, Gespräch, Dokumentation' },
  { id: 'priorisierung', label: 'Priorisierung', kurz: 'Das Dringlichste zuerst' },
  { id: 'denken', label: 'Klinisches Denken', kurz: 'Befunde verknüpfen, Verlauf vorausdenken' }
] as const
export type DimId = (typeof DIMENSIONEN)[number]['id']

/** Punkte in der Reihenfolge von DIMENSIONEN, je 0–3 */
export type Scores = [number, number, number, number, number]

export type Einstufung = 'geeignet' | 'vertretbar' | 'ungeeignet'
export const EINSTUFUNG_LABEL: Record<Einstufung, string> = { geeignet: 'geeignet', vertretbar: 'teilweise geeignet', ungeeignet: 'weniger geeignet' }
export const einstufungAus = (q: number): Einstufung => (q >= 0.8 ? 'geeignet' : q >= 0.5 ? 'vertretbar' : 'ungeeignet')

/* ---------------- Vitalwerte ---------------- */

/** ACVPU: A wach, C neu verwirrt, V reagiert auf Ansprache, P auf Schmerz, U keine Reaktion */
export type Bewusstsein = 'A' | 'C' | 'V' | 'P' | 'U'
export const BEWUSSTSEIN_LABEL: Record<Bewusstsein, string> = {
  A: 'wach (A)', C: 'neu verwirrt (C)', V: 'reagiert auf Ansprache (V)', P: 'reagiert auf Schmerzreiz (P)', U: 'keine Reaktion (U)'
}

export interface Werte {
  /** Atemfrequenz /min */
  af: number | null
  spo2: number | null
  /** Sauerstoffgabe (bzw. erhöhte FiO₂ bei Beatmung) */
  o2: boolean
  sys: number | null
  dia: number | null
  /** Herz- bzw. Pulsfrequenz /min */
  hf: number | null
  /** °C */
  temp: number | null
  bewusstsein: Bewusstsein
  /** Schmerz, numerische Rating-Skala 0–10 (Selbsteinschätzung) */
  schmerz?: number | null
  /** Blutzucker mg/dl */
  bz?: number | null
  /** Körpergewicht kg */
  gewicht?: number | null
  /** Rekapillarisierungszeit in s */
  rekap?: number | null
  /** endtidales CO₂ mmHg (nur bei Beatmung) */
  etco2?: number | null
}
export type WertePatch = Partial<Werte>

export const patchWerte = (w: Werte, p?: WertePatch): Werte => (p ? { ...w, ...p } : w)

/* ---------------- Patientenakte ---------------- */

/** `quelle`: Id einer Erhebungsoption – der Eintrag erscheint erst, wenn die Information erhoben wurde. */
export interface AkteEintrag { text: string; quelle?: string }

export interface LaborWert {
  parameter: string
  wert: string
  einheit: string
  /** nur gesicherte, allgemein übliche Referenzbereiche; sonst weglassen */
  referenz?: string
  bewertung?: 'hoch' | 'niedrig' | 'normal'
  quelle?: string
}

export interface Akte {
  aufnahme: string
  beschwerden: AkteEintrag[]
  anamnese: AkteEintrag[]
  vorerkrankungen: AkteEintrag[]
  /** nur Wirkstoffname und Gruppe – keine Dosierungen */
  medikation: { wirkstoff: string; gruppe: string; hinweis?: string; quelle?: string }[]
  allergien: string[]
  labor: LaborWert[]
  /** Zeitpunkt der Laborabnahme, z. B. „heute 06:30“ */
  laborZeit?: string
  pflegeanamnese: { bereich: string; text: string; quelle?: string }[]
  /** frühere Messungen vor Fallbeginn */
  vorwerte: { zeit: string; werte: Werte; notiz?: string }[]
  /** frühere Pflegeberichte */
  berichte?: { zeit: string; text: string; quelle?: string }[]
}

/* ---------------- Knoten ---------------- */

export interface Weiter {
  gut: string
  schlecht: string
  /** ab dieser Qualität (0–1) geht es „gut“ weiter, Standard 0,6 */
  schwelle?: number
  /** Dauer des Arbeitsschritts in Minuten */
  minuten: number
  werteGut?: WertePatch
  werteSchlecht?: WertePatch
  folgeGut?: string
  folgeSchlecht?: string
}

interface Basis {
  id: string
  /** Phase im Schichtverlauf, z. B. „Übernahme“, „Zwei Stunden später“ */
  phase: string
  situation: string[]
  /** Aufgabe an die Lernenden */
  frage?: string
  /** Zustand beim Betreten (Änderung des Patientenzustands) */
  werte?: WertePatch
  /** beim Betreten werden die aktuellen Werte gemessen und in die Kurve übernommen */
  misst?: boolean
  /** sichtbarer Zeitsprung, z. B. „2 Stunden später“ */
  zeitsprung?: string
  /** Minuten, die beim Betreten vergehen (zum Zeitsprung) */
  sprung?: number
  /** ärztliche bzw. Teamhandlung beim Betreten */
  team?: string
}

/** Gegenstand einer Entscheidung oder Auswahl mit Begründung fürs Debriefing */
export interface EntscheidOption {
  id: string
  text: string
  next: string
  minuten: number
  einstufung: Einstufung
  s: Scores
  erklaerung: string
  folge?: string
  werte?: WertePatch
}

export interface ErhebOption {
  /** im Fall eindeutig – Akteneinträge verweisen per `quelle` darauf */
  id: string
  text: string
  /** Was die Erhebung ergibt */
  befund: string
  relevant: boolean
  minuten: number
  erklaerung: string
  /** misst die aktuellen Vitalwerte (neue Zeile in der Kurve) */
  misst?: boolean
}

export type Lage = 'niedrig' | 'normal' | 'hoch'
export const LAGE_LABEL: Record<Lage, string> = { niedrig: 'erniedrigt', normal: 'im Normbereich', hoch: 'erhöht' }

export interface BausteinAbschnitt {
  label: string
  titel: string
  bausteine: { text: string; guete: 'gut' | 'teil' | 'falsch'; erklaerung: string }[]
}

/** Bewertete Dimensionen eines strukturierten Aufgabenknotens */
type Dims = { dims: DimId[] }

export interface EntscheidungsKnoten extends Basis { typ: 'entscheidung'; optionen: EntscheidOption[] }
export interface ErhebungsKnoten extends Basis, Dims { typ: 'erhebung'; optionen: ErhebOption[]; weiter: Weiter }
export interface AuswahlKnoten extends Basis, Dims { typ: 'auswahl'; optionen: { id: string; text: string; richtig: boolean; erklaerung: string }[]; weiter: Weiter }
export interface PflegeproblemKnoten extends Basis, Dims {
  typ: 'pflegeproblem'
  probleme: { id: string; text: string; zutreffend: boolean; begruendungen: string[]; richtig: number; erklaerung: string }[]
  weiter: Weiter
}
/** `schritte` stehen in der richtigen Reihenfolge; die Oberfläche mischt sie. */
export interface ReihenfolgeKnoten extends Basis, Dims { typ: 'reihenfolge'; schritte: { id: string; text: string; erklaerung: string }[]; weiter: Weiter }
export interface News2Knoten extends Basis, Dims { typ: 'news2'; weiter: Weiter }
export interface EinschaetzungsKnoten extends Basis, Dims {
  typ: 'einschaetzung'
  parameter: { id: string; label: string; wert: string; richtig: Lage; norm: string; erklaerung: string }[]
  weiter: Weiter
}
export interface BaukastenKnoten extends Basis, Dims {
  typ: 'baukasten'
  schema: 'ISBAR' | 'Übergabe'
  /** an wen, z. B. „Stationsärztin Dr. Aydın (Telefon)“ */
  empfaenger: string
  abschnitte: BausteinAbschnitt[]
  weiter: Weiter
}
export interface DokuKnoten extends Basis, Dims {
  typ: 'dokumentation'
  eintraege: { text: string; sachlich: boolean; erklaerung: string }[]
  formulierung?: { frage: string; optionen: { text: string; richtig: boolean; erklaerung: string }[] }
  weiter: Weiter
}
export interface EkgKnoten extends Basis, Dims { typ: 'ekg'; ekg: EkgAufgabe; minuten: number }
export interface EndeKnoten extends Basis { typ: 'ende'; ende: { titel: string; text: string; ton: 'gut' | 'neutral' | 'kritisch' } }

export type Knoten =
  | EntscheidungsKnoten | ErhebungsKnoten | AuswahlKnoten | PflegeproblemKnoten | ReihenfolgeKnoten
  | News2Knoten | EinschaetzungsKnoten | BaukastenKnoten | DokuKnoten | EkgKnoten | EndeKnoten
export type KnotenTyp = Knoten['typ']

export const AUFGABE_LABEL: Record<KnotenTyp, string> = {
  entscheidung: 'Entscheidung',
  erhebung: 'Informationen erheben',
  auswahl: 'Risiken erkennen',
  pflegeproblem: 'Pflegeprobleme formulieren',
  reihenfolge: 'Maßnahmen priorisieren',
  news2: 'NEWS2 berechnen',
  einschaetzung: 'Werte interpretieren',
  baukasten: 'Kommunikation',
  dokumentation: 'Dokumentieren',
  ekg: 'Rhythmus befunden',
  ende: 'Abschluss'
}

/* ---------------- Fall ---------------- */

export interface Fall {
  id: string
  einsatzort: Einsatzort
  titel: string
  kurz: string
  leitsymptom: string
  /** Ort und Rolle der Lernenden */
  ort: string
  rolle: string
  /** Uhrzeit bei Fallbeginn „HH:MM“ */
  uhrzeit: string
  patient: { name: string; alter: number; alterText?: string; geschlecht: 'w' | 'm' | 'd'; gewichtKg?: number; groesseCm?: number }
  akte: Akte
  startWerte: Werte
  /** NEWS2 anwenden (nur Erwachsene, nicht schwanger) */
  news2: boolean
  /** Monitor der Intensivstation zeigen */
  monitor?: boolean
  /** altersgerechte Normbereiche für die Kurve (Kinder) */
  normen?: { af: string; hf: string; quelle: string }
  start: string
  knoten: Record<string, Knoten>
  lernhinweise: string[]
  meta: ContentMeta
}

export const k = (list: Knoten[]): Record<string, Knoten> => Object.fromEntries(list.map((n) => [n.id, n]))

/* ---------------- NEWS2 (Royal College of Physicians 2017, SpO₂-Skala 1) ---------------- */

export type Reaktion = 'routine' | 'niedrig' | 'dringlich' | 'notfall'
export const REAKTIONEN: { id: Reaktion; titel: string; text: string }[] = [
  { id: 'routine', titel: 'Score 0', text: 'Weiter beobachten, Messung mindestens alle 12 Stunden.' },
  { id: 'niedrig', titel: 'Score 1–4', text: 'Einschätzung durch eine Pflegefachperson; Messung alle 4–6 Stunden, über Häufigkeit und Eskalation entscheiden.' },
  { id: 'dringlich', titel: 'Score 5–6 oder ein Einzelwert 3', text: 'Dringliche ärztliche Einschätzung anfordern (Stationsarzt/-ärztin), Messung mindestens stündlich.' },
  { id: 'notfall', titel: 'Score ≥ 7', text: 'Notfallbewertung durch ein Team mit intensivmedizinischer Kompetenz (z. B. Notfallteam), kontinuierliches Monitoring, Verlegung erwägen.' }
]

export interface News2Teil { param: string; wert: string; punkte: number }
export interface News2 { gesamt: number; teile: News2Teil[]; einzelwert3: boolean; reaktion: Reaktion; vollstaendig: boolean }

const band = (v: number, grenzen: [number, number][]): number => {
  for (const [max, p] of grenzen) if (v <= max) return p
  return 0
}

export function news2(w: Werte): News2 {
  const teile: News2Teil[] = []
  let vollstaendig = true
  const add = (param: string, wert: number | null | undefined, fn: (v: number) => number, fmt: (v: number) => string): void => {
    if (wert === null || wert === undefined) { vollstaendig = false; teile.push({ param, wert: '–', punkte: 0 }); return }
    teile.push({ param, wert: fmt(wert), punkte: fn(wert) })
  }
  add('Atemfrequenz', w.af, (v) => band(v, [[8, 3], [11, 1], [20, 0], [24, 2], [Infinity, 3]]), (v) => `${v}/min`)
  add('SpO₂ (Skala 1)', w.spo2, (v) => band(v, [[91, 3], [93, 2], [95, 1], [Infinity, 0]]), (v) => `${v} %`)
  teile.push({ param: 'Raumluft oder Sauerstoff', wert: w.o2 ? 'Sauerstoff' : 'Raumluft', punkte: w.o2 ? 2 : 0 })
  add('Blutdruck systolisch', w.sys, (v) => band(v, [[90, 3], [100, 2], [110, 1], [219, 0], [Infinity, 3]]), (v) => `${v} mmHg`)
  add('Puls', w.hf, (v) => band(v, [[40, 3], [50, 1], [90, 0], [110, 1], [130, 2], [Infinity, 3]]), (v) => `${v}/min`)
  teile.push({ param: 'Bewusstsein (ACVPU)', wert: BEWUSSTSEIN_LABEL[w.bewusstsein], punkte: w.bewusstsein === 'A' ? 0 : 3 })
  add('Temperatur', w.temp, (v) => band(Math.round(v * 10) / 10, [[35.0, 3], [36.0, 1], [38.0, 0], [39.0, 1], [Infinity, 2]]), (v) => `${v.toFixed(1).replace('.', ',')} °C`)
  const gesamt = teile.reduce((s, t) => s + t.punkte, 0)
  const einzelwert3 = teile.some((t) => t.punkte === 3)
  const reaktion: Reaktion = gesamt >= 7 ? 'notfall' : gesamt >= 5 || einzelwert3 ? 'dringlich' : gesamt >= 1 ? 'niedrig' : 'routine'
  return { gesamt, teile, einzelwert3, reaktion, vollstaendig }
}
