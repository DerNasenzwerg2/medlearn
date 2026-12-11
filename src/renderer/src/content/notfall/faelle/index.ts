// Schockraum-Fallbeispiele (Modul Notfallmedizin). Alle Fälle fiktiv, Status „Entwurf“.
import type { Fall } from './typen'
import { STEMI } from './stemi'
import { SEPSIS } from './sepsis'
import { AVB3 } from './avb3'
import { VHF } from './vhf'
import { KAMMERFLIMMERN } from './kammerflimmern'
import { POLYTRAUMA } from './polytrauma'

export * from './typen'
export { Q, FIKTIV_HINWEIS, ROLLEN_HINWEIS, STAND } from './quellen'

export const FAELLE: Fall[] = [STEMI, SEPSIS, AVB3, VHF, KAMMERFLIMMERN, POLYTRAUMA]
export const fallById = (id: string | undefined): Fall | undefined => FAELLE.find((f) => f.id === id)
export * from './ablauf'
