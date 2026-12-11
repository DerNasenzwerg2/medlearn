// Typen des Moduls „Physiologie“: Lerneinheiten mit animierten Phasen, Lernkarte und Verständnisfragen.
import type { ContentMeta } from '../../../../shared/content'

export type EinheitId =
  | 'herzzyklus' | 'erregungsleitung' | 'kreislauf' | 'atemmechanik' | 'gasaustausch'
  | 'aktionspotenzial' | 'synapse' | 'niere' | 'hormone' | 'gerinnung'
  | 'saeure-basen' | 'wasser-elektrolyte' | 'verdauung' | 'immunabwehr'

/** „voll“ = ausführlich mit Interaktion; „kompakt“ = bewusst kleiner gehaltene Einheit */
export type Tiefe = 'voll' | 'kompakt'

export type Gruppe = 'Herz und Kreislauf' | 'Atmung' | 'Nerv und Muskel' | 'Niere und Milieu' | 'Regulation und Abwehr'

/** Eine Phase einer Animation (Text knapp, eigene Formulierung). */
export interface Phase {
  id: string
  titel: string
  text: string
  /** Dauer in Sekunden bei 1× (didaktisch gedehnt, außer beim Herzzyklus und der Atemmechanik) */
  dauer: number
}

export interface Kennwert {
  label: string
  wert: string
  einheit?: string
  hinweis?: string
}

export interface Lernkarte {
  /** 3–5 Kernaussagen, je ein Satz */
  kern: string[]
  /** Kennwerte in Lehrbuch-Größenordnung (nur gesicherte Werte) */
  werte?: Kennwert[]
  /** Brücke zur Pflegepraxis (ein bis zwei Sätze) */
  praxis?: string
}

interface FrageBasis { id: string; frage: string; erklaerung: string }
export interface McFrage extends FrageBasis { typ: 'mc'; optionen: string[]; /** Index der einzigen richtigen Option */ richtig: number }
export interface ZuordnungsFrage extends FrageBasis { typ: 'zuordnung'; paare: { links: string; rechts: string }[] }
export interface ReihenfolgeFrage extends FrageBasis { typ: 'reihenfolge'; /** in richtiger Reihenfolge */ schritte: string[] }
export type Frage = McFrage | ZuordnungsFrage | ReihenfolgeFrage

export interface Einheit {
  id: EinheitId
  nr: string
  titel: string
  kurz: string
  gruppe: Gruppe
  tiefe: Tiefe
  /** Phasen der Animation (beim Herzzyklus: Texte; die Zeiten liefert das Modell) */
  phasen: Phase[]
  karte: Lernkarte
  fragen: Frage[]
  meta: ContentMeta
}
