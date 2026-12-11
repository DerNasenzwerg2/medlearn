import { logAnswer } from '../../lib/activity'
import { erzeugeFortschritt } from './shared/fortschritt'

/** Bereiche – zugleich Suffix des Statistik-Topics `pflegewissenschaft.<bereich>` */
export type Bereich = 'prozess' | 'wissen' | 'zuordnen' | 'planung' | 'recht'

export const useFortschritt = erzeugeFortschritt('medlearn.pflegewissenschaft.v1')

export function antworte(bereich: Bereich, itemId: string, correct: boolean): void {
  logAnswer('pflegewissenschaft', `${bereich}.${itemId}`, correct, `pflegewissenschaft.${bereich}`)
  useFortschritt.getState().markiere(bereich, itemId)
}
