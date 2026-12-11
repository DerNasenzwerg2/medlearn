import type { ContentMeta } from '@shared/content'

export type FachbereichId =
  | 'kardiologie' | 'pneumologie' | 'neurologie' | 'gastroenterologie' | 'nephrologie' | 'endokrinologie' | 'chirurgie'
  | 'orthopaedie' | 'psychiatrie' | 'paediatrie' | 'geriatrie' | 'onkologie' | 'infektiologie' | 'intensivmedizin'

export interface Fachbereich {
  id: FachbereichId
  name: string
  /** ein Satz: worum es in diesem Fachbereich geht */
  text: string
}

/** Betroffene Struktur im 3D-Atlas (FMA-ID aus content/anatomie) mit kurzer Rolle im Krankheitsbild */
export interface AtlasBezug {
  id: string
  rolle: string
}

/** Eine Prüfungsfrage (Multiple Choice, genau eine richtige Antwort) – ohne ID und Meta, diese ergänzt der Index */
export interface FrageDef {
  frage: string
  optionen: string[]
  /** Index der richtigen Option */
  richtig: number
  erklaerung: string
}

/** Exportierte Prüfungsfrage, z. B. für die Prüfungssimulation */
export interface KrankheitFrage {
  /** `<krankheitId>.f<n>` */
  id: string
  krankheitId: string
  fachbereich: FachbereichId
  frage: string
  optionen: string[]
  richtig: number
  erklaerung: string
  meta: ContentMeta
}

/**
 * Ein Krankheitsbild in einheitlicher Struktur (13 Punkte).
 * Punkt 13 („Quellen und fachlicher Aktualitätsstand“) = `aktualitaet` + `meta`.
 * Keine Dosierungen, keine patientenbezogenen Therapieempfehlungen.
 */
export interface Krankheit {
  id: string
  name: string
  /** weitere Bezeichnungen (Suche) */
  synonyme: string[]
  fachbereich: FachbereichId
  /** ICD-10-GM-Kode(s) zur Orientierung */
  icd?: string
  /** ein Satz für Liste und Kopf */
  kurz: string
  definition: string[]
  aetiologie: string[]
  pathophysiologie: string[]
  risikofaktoren: string[]
  symptome: string[]
  diagnostik: string[]
  differenzialdiagnosen: string[]
  /** nur Prinzipien, keine Dosierungen */
  therapie: string[]
  pflege: string[]
  komplikationen: string[]
  warnzeichen: string[]
  pruefung: string[]
  /** fachlicher Aktualitätsstand: welche Leitlinienfassung zugrunde liegt, was zu prüfen ist */
  aktualitaet: string
  /** betroffene Strukturen im 3D-Atlas (leer, wenn das Organ im Atlas nicht enthalten ist) */
  atlas: AtlasBezug[]
  /** Hinweis, wenn das Hauptorgan im 3D-Atlas fehlt */
  atlasHinweis?: string
  /** besonderes Schema in der Detailansicht */
  schema?: 'koronar'
  fragen: FrageDef[]
  meta: ContentMeta
}

/** Die 13 Punkte in fester Reihenfolge (Sprungnavigation) */
export const PUNKTE = [
  { key: 'definition', nr: 1, titel: 'Definition' },
  { key: 'aetiologie', nr: 2, titel: 'Ätiologie' },
  { key: 'pathophysiologie', nr: 3, titel: 'Pathophysiologie' },
  { key: 'risikofaktoren', nr: 4, titel: 'Risikofaktoren' },
  { key: 'symptome', nr: 5, titel: 'Symptome' },
  { key: 'diagnostik', nr: 6, titel: 'Diagnostik' },
  { key: 'differenzialdiagnosen', nr: 7, titel: 'Differenzialdiagnosen' },
  { key: 'therapie', nr: 8, titel: 'Therapie (Prinzipien)' },
  { key: 'pflege', nr: 9, titel: 'Pflegerische Maßnahmen' },
  { key: 'komplikationen', nr: 10, titel: 'Komplikationen' },
  { key: 'warnzeichen', nr: 11, titel: 'Warnzeichen' },
  { key: 'pruefung', nr: 12, titel: 'Prüfungsrelevant' },
  { key: 'quellen', nr: 13, titel: 'Quellen & Stand' }
] as const

export type PunktKey = (typeof PUNKTE)[number]['key']
export type TextPunkt = Exclude<PunktKey, 'quellen'>
