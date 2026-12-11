// Re-Export des Rhythmus-Katalogs (Vertrag: RHYTHMS aus '../ecg/rhythms').
import { RHYTHMEN, type RhythmInfo } from '../../../content/notfall/rhythmen'
import type { RhythmId } from './types'

export const RHYTHMS: Record<RhythmId, RhythmInfo> = RHYTHMEN
export type { RhythmInfo }
export { TRAINER_RHYTHMEN } from '../../../content/notfall/rhythmen'
