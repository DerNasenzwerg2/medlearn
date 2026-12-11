// Klinische Fallbeispiele (Stationsalltag). Alle Fälle fiktiv, Status „Entwurf“.
// Die Notaufnahme verweist auf die Schockraum-Fälle im Modul Notfallmedizin.
import type { Einsatzort, Fall } from './typen'
import { HERZINSUFFIZIENZ } from './herzinsuffizienz'
import { LAPAROTOMIE } from './laparotomie'
import { BEATMUNG } from './beatmung'
import { SUIZIDALITAET } from './suizidalitaet'
import { EXSIKKOSE } from './exsikkose'
import { DIABETISCHER_FUSS } from './diabetischer-fuss'
import { STURZ } from './sturz'

export * from './typen'
export * from './engine'
export { Q, FIKTIV_HINWEIS, ROLLEN_HINWEIS, STAND } from './quellen'

export const FAELLE: Fall[] = [HERZINSUFFIZIENZ, LAPAROTOMIE, BEATMUNG, SUIZIDALITAET, EXSIKKOSE, DIABETISCHER_FUSS, STURZ]
export const fallById = (id: string | undefined): Fall | undefined => FAELLE.find((f) => f.id === id)
export const faelleAm = (ort: Einsatzort): Fall[] => FAELLE.filter((f) => f.einsatzort === ort)
