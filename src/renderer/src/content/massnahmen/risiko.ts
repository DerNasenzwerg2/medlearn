// Braden-Skala (Bergstrom, Braden et al. 1987) – Struktur und Punktbereiche; Stufenbezeichnungen in eigener Kurzform.
// Die 5 Momente der Händehygiene (WHO 2009) als Situationsquiz.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export interface BradenKategorie { id: string; titel: string; frage: string; stufen: { punkte: number; label: string }[] }

export const BRADEN: BradenKategorie[] = [
  { id: 'sensorik', titel: 'Sensorisches Empfindungsvermögen', frage: 'Kann die Person druckbedingte Beschwerden wahrnehmen und mitteilen?', stufen: [
    { punkte: 1, label: 'vollständig ausgefallen' }, { punkte: 2, label: 'stark eingeschränkt' }, { punkte: 3, label: 'leicht eingeschränkt' }, { punkte: 4, label: 'nicht eingeschränkt' }] },
  { id: 'feuchtigkeit', titel: 'Feuchtigkeit', frage: 'Wie stark ist die Haut Feuchtigkeit ausgesetzt?', stufen: [
    { punkte: 1, label: 'ständig feucht' }, { punkte: 2, label: 'oft feucht' }, { punkte: 3, label: 'gelegentlich feucht' }, { punkte: 4, label: 'selten feucht' }] },
  { id: 'aktivitaet', titel: 'Aktivität', frage: 'Wie körperlich aktiv ist die Person?', stufen: [
    { punkte: 1, label: 'bettlägerig' }, { punkte: 2, label: 'an den Stuhl gebunden' }, { punkte: 3, label: 'geht gelegentlich' }, { punkte: 4, label: 'geht regelmäßig' }] },
  { id: 'mobilitaet', titel: 'Mobilität', frage: 'Kann die Person ihre Position selbst verändern?', stufen: [
    { punkte: 1, label: 'vollständig immobil' }, { punkte: 2, label: 'stark eingeschränkt' }, { punkte: 3, label: 'leicht eingeschränkt' }, { punkte: 4, label: 'nicht eingeschränkt' }] },
  { id: 'ernaehrung', titel: 'Ernährung', frage: 'Wie ist das übliche Essverhalten?', stufen: [
    { punkte: 1, label: 'sehr schlecht' }, { punkte: 2, label: 'wahrscheinlich unzureichend' }, { punkte: 3, label: 'ausreichend' }, { punkte: 4, label: 'gut' }] },
  { id: 'reibung', titel: 'Reibung und Scherkräfte', frage: 'Rutscht die Person im Bett oder Stuhl, braucht sie Hilfe beim Bewegen?', stufen: [
    { punkte: 1, label: 'Problem' }, { punkte: 2, label: 'potenzielles Problem' }, { punkte: 3, label: 'kein feststellbares Problem' }] }
]

export const BRADEN_MIN = BRADEN.length
export const BRADEN_MAX = BRADEN.reduce((a, k) => a + Math.max(...k.stufen.map((s) => s.punkte)), 0)

export const BRADEN_META: ContentMeta = meta(Q.braden, Q.sralabBraden, Q.dnqpDekubitus)

export const BRADEN_HINWEIS = 'Niedrige Werte bedeuten ein höheres Risiko. Schwellenwerte unterscheiden sich je nach Studie und Versorgungsbereich – deshalb zeigt dieser Rechner bewusst keine Risikostufe an. Der DNQP-Expertenstandard Dekubitusprophylaxe schreibt keine bestimmte Skala vor: Skalen unterstützen, ersetzen aber nicht die fachliche Einschätzung. Die Stufenbezeichnungen sind verkürzt; maßgeblich sind die ausführlichen Beschreibungen des Originalinstruments.'

export interface Moment { nr: 1 | 2 | 3 | 4 | 5; kurz: string }
export const MOMENTE: Moment[] = [
  { nr: 1, kurz: 'Vor Patientenkontakt' },
  { nr: 2, kurz: 'Vor aseptischer Tätigkeit' },
  { nr: 3, kurz: 'Nach Kontakt mit potenziell infektiösem Material' },
  { nr: 4, kurz: 'Nach Patientenkontakt' },
  { nr: 5, kurz: 'Nach Kontakt mit der Patientenumgebung' }
]

export const MOMENT_SITUATIONEN: { id: string; text: string; nr: Moment['nr']; warum: string }[] = [
  { id: 'm1', text: 'Sie betreten das Zimmer und möchten Herrn B. die Hand geben und den Puls messen.', nr: 1, warum: 'Unmittelbar vor dem Kontakt mit der Person.' },
  { id: 'm2', text: 'Sie haben die Handschuhe nach dem Leeren eines Urinbeutels ausgezogen.', nr: 3, warum: 'Nach möglichem Kontakt mit Körperflüssigkeiten – auch wenn Handschuhe getragen wurden.' },
  { id: 'm3', text: 'Sie wollen gleich einen Venenverweilkatheter-Zugang mit einer Spritze anspülen.', nr: 2, warum: 'Vor einer aseptischen Tätigkeit an einem Zugang.' },
  { id: 'm4', text: 'Sie haben Frau K. beim Aufsetzen geholfen und verlassen den Patientenbereich.', nr: 4, warum: 'Nach dem direkten Körperkontakt.' },
  { id: 'm5', text: 'Sie haben nur den Nachttisch eines Patienten abgeräumt, ihn selbst aber nicht berührt.', nr: 5, warum: 'Die unmittelbare Umgebung ist mit Keimen der Person besiedelt.' },
  { id: 'm6', text: 'Sie haben einen benutzten Wundverband entsorgt.', nr: 3, warum: 'Kontakt mit potenziell infektiösem Material.' },
  { id: 'm7', text: 'Sie wollen bei Herrn S. die Wunde neu verbinden.', nr: 2, warum: 'Vor einer aseptischen Tätigkeit.' },
  { id: 'm8', text: 'Sie haben die Infusionspumpe am Bett von Frau L. neu eingestellt und gehen zum nächsten Zimmer.', nr: 5, warum: 'Kontakt mit Geräten in der Patientenumgebung.' }
]

export const MOMENTE_META: ContentMeta = meta(Q.who2009, Q.krinkoHaende)
