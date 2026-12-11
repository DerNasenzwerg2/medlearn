// Quellen des Moduls „Prüfungssimulation“. Rechtsgrundlagen geprüft auf gesetze-im-internet.de am RECHTSSTAND.
import type { ContentMeta, SourceRef } from '../../../../shared/content'
import { Q as PW } from '../pflegewissenschaft/quellen'
import { Q as MN } from '../massnahmen/quellen'
import { Q as KO } from '../kommunikation/quellen'
import { Q as NF } from '../notfall/quellen'
import { Q as PH } from '../pharmakologie/quellen'

/** Fachquellen der anderen Module (nur lesend genutzt) */
export { PW, MN, KO, NF, PH }

export const STAND = '2026-12'
/** Datum, an dem die Normtexte der PflAPrV zuletzt abgerufen wurden */
export const RECHTSSTAND = '2026-12-11'
/** Fassungshinweis laut gesetze-im-internet.de beim Abruf */
export const FASSUNG = 'PflAPrV vom 02.10.2018, zuletzt geändert durch Art. 9 des Gesetzes vom 22.12.2025 (BGBl. 2025 I Nr. 371)'

const gii = (p: string): string => `https://www.gesetze-im-internet.de/pflaprv/${p}`

export const Q = {
  pflaprv: { title: 'Pflegeberufe-Ausbildungs- und -Prüfungsverordnung (PflAPrV), Gesamttext', url: gii('BJNR157200018.html') },
  anlage2: { title: 'PflAPrV Anlage 2: Kompetenzen für die staatliche Prüfung zur Pflegefachfrau oder zum Pflegefachmann', url: gii('anlage_2.html') },
  p14: { title: 'PflAPrV § 14 – Schriftlicher Teil der Prüfung (drei Aufsichtsarbeiten à 120 Minuten)', url: gii('__14.html') },
  p15: { title: 'PflAPrV § 15 – Mündlicher Teil der Prüfung (Kompetenzbereiche III–V, Fallsituation)', url: gii('BJNR157200018.html') },
  p16: { title: 'PflAPrV § 16 – Praktischer Teil der Prüfung (Pflegeplan, Fallvorstellung, Durchführung, Reflexion)', url: gii('__16.html') },
  p17: { title: 'PflAPrV § 17 – Benotung (Notenstufen sehr gut bis ungenügend)', url: gii('BJNR157200018.html') },
  ihk: { title: 'IHK-Notenschlüssel (100-Punkte-Schlüssel), z. B. IHK Düsseldorf – nur als Orientierung, nicht Teil der PflAPrV', url: 'https://www.ihk.de/duesseldorf/ausbildung/ausbildungspruefungen/pruefung-von-a-z/notenschluessel-2596894' },
  pflbg: { title: 'Pflegeberufegesetz (PflBG), insb. § 4 vorbehaltene Aufgaben', url: 'https://www.gesetze-im-internet.de/pflbg/' },
  operatoren: { title: 'Eigene Erläuterung der Operatoren in Anlehnung an übliche Operatorenlisten der Länder für Abschlussprüfungen (drei Anforderungsbereiche); Pflegeschulen können abweichende Listen verwenden' }
} satisfies Record<string, SourceRef>

export const meta = (...sources: SourceRef[]): ContentMeta => ({ sources, stand: STAND, status: 'entwurf' })

export const FIKTIV_HINWEIS = 'Alle Personen, Namen und Situationen sind frei erfunden. Ähnlichkeiten mit realen Personen sind nicht beabsichtigt.'
export const BEWERTUNG_HINWEIS = 'Die automatische Bewertung von Freitexten ist eine Orientierung: Sie sucht nach Kernaspekten (mit Synonymen und kleiner Rechtschreibtoleranz). Eine gute Antwort kann anders formuliert sein – vergleiche deshalb selbst mit der Musterlösung und passe die Punkte bei Bedarf an.'
export const NOTE_HINWEIS = 'Die Note ist eine Orientierung: Die PflAPrV legt Notenstufen fest (§ 17), aber keinen Prozentschlüssel. Hier wird der verbreitete 100-Punkte-Schlüssel der IHK verwendet; Pflegeschulen können anders bewerten.'
