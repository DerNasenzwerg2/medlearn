// Inhalte des Moduls „Physiologie“.
export * from './typen'
export * from './quellen'
export * from './herz'
export * from './atmung'
export * from './nerv'
export * from './niere'
export * from './regulation'
export * from './weitere'
export * from './saeureBase'

import type { Einheit, EinheitId } from './typen'
import { ERREGUNGSLEITUNG, HERZZYKLUS, KREISLAUF } from './herz'
import { ATEMMECHANIK, GASAUSTAUSCH } from './atmung'
import { AKTIONSPOTENZIAL, SYNAPSE } from './nerv'
import { NIERE, WASSER_ELEKTROLYTE } from './niere'
import { HORMONE, SAEURE_BASEN } from './regulation'
import { GERINNUNG, IMMUNABWEHR, VERDAUUNG } from './weitere'

/** Alle Einheiten in Lernreihenfolge (nach Nummer). */
export const EINHEITEN: Einheit[] = [
  HERZZYKLUS, ERREGUNGSLEITUNG, KREISLAUF, ATEMMECHANIK, GASAUSTAUSCH, AKTIONSPOTENZIAL, SYNAPSE,
  NIERE, HORMONE, GERINNUNG, SAEURE_BASEN, WASSER_ELEKTROLYTE, VERDAUUNG, IMMUNABWEHR
]

export const EINHEIT: Record<EinheitId, Einheit> = Object.fromEntries(EINHEITEN.map((e) => [e.id, e])) as Record<EinheitId, Einheit>
