// Datentypen des Moduls „Pharmakologie“.
import type { ContentMeta } from '../../../../shared/content'

export type Applikation =
  | 'p.o.' | 'sublingual' | 'bukkal' | 'i.v.' | 's.c.' | 'i.m.' | 'i.o.' | 'rektal'
  | 'transdermal' | 'inhalativ' | 'nasal' | 'topisch' | 'epidural/intrathekal'

export const APPLIKATION_LANG: Record<Applikation, string> = {
  'p.o.': 'peroral', sublingual: 'sublingual', bukkal: 'bukkal (Wangenschleimhaut)', 'i.v.': 'intravenös', 's.c.': 'subkutan',
  'i.m.': 'intramuskulär', 'i.o.': 'intraossär', rektal: 'rektal', transdermal: 'transdermal (Pflaster)', inhalativ: 'inhalativ',
  nasal: 'nasal', topisch: 'topisch (auf der Haut)', 'epidural/intrathekal': 'rückenmarksnah (epidural/intrathekal)'
}

export type GruppeId =
  | 'nichtopioide' | 'opioide' | 'antibiotika'
  | 'ace-hemmer' | 'sartane' | 'betablocker' | 'calciumantagonisten'
  | 'heparine' | 'doak' | 'vka'
  | 'diuretika' | 'antidepressiva' | 'antipsychotika'
  | 'antidiabetika' | 'insuline' | 'ppi'
  | 'notfall' | 'benzodiazepine' | 'bronchodilatatoren'

export interface Gruppe {
  id: GruppeId
  name: string
  /** übergeordnete Klasse, z. B. „Analgetika“ oder „Antihypertensiva“ */
  klasse: string
  /** Kurzbeschreibung in einem Satz */
  kurz: string
  /** typische Namensendung als Lernhilfe (nicht jede Gruppe hat eine) */
  endung?: { muster: string; hinweis: string }
  meta: ContentMeta
}

export interface Wirkstoff {
  /** stabile ID (Lernfortschritt hängt daran) */
  id: string
  name: string
  gruppe: GruppeId
  /** genauere Einordnung, z. B. „Schleifendiuretikum“ */
  untergruppe: string
  mechanismus: string
  indikationen: string[]
  kontraindikationen: string[]
  nebenwirkungen: string[]
  /** die wichtigsten Wechselwirkungen */
  wechselwirkungen: string[]
  applikation: Applikation[]
  /** pflegerische Beobachtung */
  beobachtung: string[]
  /** Besonderheiten bei der Verabreichung */
  verabreichung: string[]
  /** optionaler Merksatz */
  merke?: string
  /** Hochrisikoarzneimittel (High-Alert) – Vier-Augen-Prinzip, besondere Sorgfalt */
  hochrisiko?: boolean
  /** unterliegt dem Betäubungsmittelrecht (BtMG/BtMVV) */
  btm?: boolean
  meta: ContentMeta
}

export interface QuizFrage {
  id: string
  wirkstoff?: string
  thema: 'mechanismus' | 'nebenwirkung' | 'beobachtung' | 'verabreichung'
  frage: string
  optionen: string[]
  richtig: number
  erklaerung: string
}
