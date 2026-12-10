// Vorgefertigte Kartensätze. Alle Inhalte sind Entwürfe (status 'entwurf'), bis eine Fachperson sie geprüft hat.
import type { BuiltinDeck } from './types'
import { kommunikationsmodelle } from './kommunikation'
import { pflegeprozess } from './pflegeprozess'
import { vitalzeichen } from './vitalzeichen'
import { skelettGrundbegriffe } from './skelett'

export type { BuiltinDeck, BuiltinCard } from './types'

export const BUILTIN_DECKS: BuiltinDeck[] = [kommunikationsmodelle, pflegeprozess, vitalzeichen, skelettGrundbegriffe]

export const builtinDeckById = (id: string): BuiltinDeck | undefined => BUILTIN_DECKS.find((d) => d.id === id)
