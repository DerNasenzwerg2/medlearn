import type { SetId, Structure } from './types'
import { SKULL } from './skull'
import { AXIAL } from './axial'
import { ORGANS } from './organs'
import { PULSE } from './pulse'
import { SET_ORDER, SYSTEMS, isContextLayer } from './sets'

export * from './types'
export * from './sets'
export { SRC } from './sources'

/** Gesamter Katalog (Reihenfolge: Schädel, Rumpfskelett, Organe/Extremitäten, Pulstaststellen) */
export const CATALOG: Structure[] = [...SKULL, ...AXIAL, ...ORGANS, ...PULSE]

const BY_ID = new Map(CATALOG.map((s) => [s.id, s]))
export const structureById = (id: string): Structure | undefined => BY_ID.get(id)

export const structuresInSet = (set: SetId): Structure[] => CATALOG.filter((s) => s.sets.includes(set))

/** Lernziele eines Sets: alle Strukturen außer den Orientierungsebenen (z. B. Knochen bei den Pulstaststellen) */
export const targetsInSet = (set: SetId): Structure[] => structuresInSet(set).filter((s) => !isContextLayer(set, s.layer))

/** Ist die Struktur in diesem Set nur Orientierung? */
export const isContext = (set: SetId, id: string): boolean => { const s = BY_ID.get(id); return !s || isContextLayer(set, s.layer) }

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
