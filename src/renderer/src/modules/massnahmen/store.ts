import { logAnswer } from '../../lib/activity'
import { erzeugeFortschritt } from '../pflegewissenschaft/shared/fortschritt'

/** Bereiche – zugleich Suffix des Statistik-Topics `massnahmen.<bereich>` */
export type Bereich = 'ablaeufe' | 'themen' | 'hygiene' | 'braden'

export const useFortschritt = erzeugeFortschritt('medlearn.massnahmen.v1')

export function antworte(bereich: Bereich, itemId: string, correct: boolean): void {
  logAnswer('massnahmen', `${bereich}.${itemId}`, correct, `massnahmen.${bereich}`)
  useFortschritt.getState().markiere(bereich, itemId)
}
