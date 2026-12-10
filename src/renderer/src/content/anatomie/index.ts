import type { SetId, Structure } from './types'
import { SKULL } from './skull'
import { AXIAL } from './axial'
import { ORGANS } from './organs'
import { SET_ORDER, SYSTEMS } from './sets'

export * from './types'
export * from './sets'
export { SRC } from './sources'

/** Gesamter Katalog (Reihenfolge: Schädel, Rumpfskelett, Organe/Extremitäten) */
export const CATALOG: Structure[] = [...SKULL, ...AXIAL, ...ORGANS]

const BY_ID = new Map(CATALOG.map((s) => [s.id, s]))
export const structureById = (id: string): Structure | undefined => BY_ID.get(id)

export const structuresInSet = (set: SetId): Structure[] => CATALOG.filter((s) => s.sets.includes(set))

export type Lang = 'de' | 'la'

/** Anzeigename inkl. Seitenangabe, z. B. „Scheitelbein (rechts)“ */
export function displayName(s: Structure, lang: Lang = 'de'): string {
  const n = lang === 'de' ? s.de : s.la
  return s.side ? `${n} (${s.side})` : n
}

/** Akzeptierte Eingaben für eine Sprache (Lernbegriff + Synonyme der Sprache). */
export function acceptedTerms(s: Structure, lang: Lang): string[] {
  return lang === 'de' ? [s.de, ...s.synonyms.de] : [s.la, ...s.synonyms.la]
}

/** Topic für logAnswer: anatomie.<system> */
export const topicFor = (s: Structure): string => SYSTEMS[s.system].topic

/** Sets, in denen ein System vorkommt (für die Übersicht) */
export function setsForSystem(system: Structure['system']): SetId[] {
  return SET_ORDER.filter((set) => CATALOG.some((s) => s.system === system && s.sets.includes(set)))
}
