// Aufgabenmodell der Prüfungssimulation.
import type { ContentMeta } from '../../../../shared/content'
import type { Kb } from './kompetenz'
import type { OperatorId } from './operatoren'

export type Schwierigkeit = 1 | 2 | 3
export const SCHWIERIGKEIT_LABEL: Record<Schwierigkeit, string> = { 1: 'Grundlagen', 2: 'Anwenden', 3: 'Komplex' }

/** Herkunft einer Aufgabe – eigene Aufgaben oder lesend übernommene Fragen anderer Module */
export type Herkunft = 'pruefung' | 'anatomie' | 'physiologie' | 'pflegewissenschaft' | 'massnahmen' | 'kommunikation' | 'notfall' | 'pharmakologie' | 'krankheitslehre'

export const HERKUNFT_LABEL: Record<Herkunft, string> = {
  pruefung: 'Prüfungsaufgabe', anatomie: 'Anatomie', physiologie: 'Physiologie', pflegewissenschaft: 'Pflegewissenschaft', massnahmen: 'Pflegerische Maßnahmen',
  kommunikation: 'Kommunikation', notfall: 'Notfallmedizin', pharmakologie: 'Pharmakologie', krankheitslehre: 'Krankheitslehre'
}

/** Ein Kernaspekt des Erwartungshorizonts: Treffer, wenn einer der Begriffe (Synonyme, Wortstämme) vorkommt. */
export interface Kernaspekt {
  id: string
  /** was erwartet wird, in einem kurzen Satz */
  label: string
  /** Schlüsselbegriffe/Synonyme; ein Begriff, der mit * endet, ist ein Wortstamm (z. B. „dekubit*“) */
  begriffe: string[]
  punkte: number
  /** Verbesserungsvorschlag, falls der Aspekt fehlt */
  tipp?: string
}

interface Basis {
  id: string
  /** mindestens ein Kompetenzbereich; der erste ist der Schwerpunkt (für Statistik) */
  kb: Kb[]
  operator: OperatorId
  schwierigkeit: Schwierigkeit
  herkunft: Herkunft
  /** Kurztitel für Listen und Auswertung */
  titel: string
  /** Fallsituation (bei fallbezogenen Aufgaben) */
  fall?: string
  /** Aufgabenstellung (beginnt idealerweise mit dem Operator) */
  frage: string
  meta: ContentMeta
}

export interface McAufgabe extends Basis { typ: 'mc'; optionen: string[]; richtig: number; erklaerung: string }
export interface FreitextAufgabe extends Basis {
  typ: 'freitext'
  kernaspekte: Kernaspekt[]
  /** Musterlösung in ganzen Sätzen */
  muster: string
  /** empfohlene Bearbeitungszeit in Minuten */
  minuten: number
  /** Höchstpunktzahl, wenn mehr Kernaspekte möglich als gefordert sind (z. B. „Nennen Sie vier …“) */
  deckel?: number
}
export interface BegriffAufgabe extends Basis { typ: 'begriff'; akzeptiert: string[]; loesung: string; erklaerung: string }
export interface ZuordnungAufgabe extends Basis { typ: 'zuordnung'; paare: { links: string; rechts: string }[]; erklaerung: string }
export interface ReihenfolgeAufgabe extends Basis { typ: 'reihenfolge'; schritte: string[]; erklaerung: string }

export type Aufgabe = McAufgabe | FreitextAufgabe | BegriffAufgabe | ZuordnungAufgabe | ReihenfolgeAufgabe
export type AufgabenTyp = Aufgabe['typ']

export const TYP_LABEL: Record<AufgabenTyp, string> = {
  mc: 'Multiple Choice', freitext: 'Freitext', begriff: 'Fachbegriff schreiben', zuordnung: 'Zuordnung', reihenfolge: 'Reihenfolge'
}

/** Antwortformate je Aufgabentyp */
export type Antwort =
  | { typ: 'mc'; wahl: number | null }
  | { typ: 'freitext'; text: string }
  | { typ: 'begriff'; text: string }
  | { typ: 'zuordnung'; /** Index der rechten Seite je linker Zeile (Originalindex) */ zuordnung: (number | null)[] }
  | { typ: 'reihenfolge'; /** Originalindizes in der gewählten Reihenfolge */ ordnung: number[] }

/* ---------- Mündliche Prüfung und praktische Simulation ---------- */

export interface Leitfrage {
  id: string
  operator: OperatorId
  kb: Kb[]
  frage: string
  /** Erwartungshorizont zur Selbstbewertung */
  erwartung: Kernaspekt[]
  muster: string
}

export interface MuendlicherFall {
  id: string
  titel: string
  setting: string
  /** Fallvorstellung, wie sie die Prüflinge erhalten */
  fall: string[]
  leitfragen: Leitfrage[]
  /** empfohlene Vorbereitungszeit und Prüfungsdauer in Minuten */
  vorbereitung: number
  dauer: number
  meta: ContentMeta
}

export type Phase = 'planung' | 'durchfuehrung' | 'reflexion'
export const PHASE_LABEL: Record<Phase, string> = { planung: 'Planung', durchfuehrung: 'Durchführung', reflexion: 'Reflexion' }

export interface PraktischeSimulation {
  id: string
  titel: string
  setting: string
  /** Mindestens zwei zu pflegende Menschen, einer mit erhöhtem Pflegebedarf (§ 16 PflAPrV) */
  personen: { name: string; alter: number; kurz: string; erhoeht: boolean; details: string[] }[]
  /** Zwischenereignis während der Durchführung */
  ereignis: string
  phasen: Record<Phase, FreitextAufgabe[]>
  meta: ContentMeta
}
