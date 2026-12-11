// Kompetenzbereiche I–V nach PflAPrV Anlage 2, Prüfungsteile nach §§ 14–16 und Notenstufen nach § 17.
// Überschriften der Kompetenzbereiche wörtlich nach Anlage 2 (abgerufen am RECHTSSTAND), Unterpunkte gekürzt.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export type Kb = 1 | 2 | 3 | 4 | 5
export const KBS: Kb[] = [1, 2, 3, 4, 5]
export const ROEMISCH: Record<Kb, string> = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' }

export interface Kompetenzbereich {
  nr: Kb
  /** Überschrift nach Anlage 2 PflAPrV */
  titel: string
  /** Kurzlabel für die Oberfläche (eigene Kürzung) */
  kurz: string
  /** Unterpunkte (gekürzt) */
  unterpunkte: string[]
  /** wo man in MedLearn gezielt üben kann */
  ueben: { modul: 'pflegewissenschaft' | 'kommunikation' | 'massnahmen' | 'notfall' | 'pharmakologie' | 'anatomie' | 'physiologie' | 'krankheitslehre'; label: string }[]
}

export const KOMPETENZBEREICHE: Record<Kb, Kompetenzbereich> = {
  1: {
    nr: 1, kurz: 'Pflegeprozess & Pflegediagnostik',
    titel: 'Pflegeprozesse und Pflegediagnostik in akuten und dauerhaften Pflegesituationen verantwortlich planen, organisieren, gestalten, durchführen, steuern und evaluieren.',
    unterpunkte: [
      'Pflege von Menschen aller Altersstufen verantwortlich planen, organisieren, gestalten, durchführen, steuern und evaluieren',
      'Pflegeprozesse bei gesundheitlichen Problemlagen unter dem Fokus Gesundheitsförderung und Prävention',
      'Pflegeprozesse in hoch belasteten und kritischen Lebenssituationen',
      'In lebensbedrohlichen sowie in Krisen- oder Katastrophensituationen zielgerichtet handeln',
      'Menschen aller Altersstufen bei der Lebensgestaltung unterstützen, begleiten und beraten',
      'Entwicklung und Autonomie in der Lebensspanne fördern'
    ],
    ueben: [{ modul: 'pflegewissenschaft', label: 'Pflegeplanungs-Trainer' }, { modul: 'massnahmen', label: 'Pflegerische Maßnahmen' }, { modul: 'notfall', label: 'Notfallmedizin' }]
  },
  2: {
    nr: 2, kurz: 'Kommunikation & Beratung',
    titel: 'Kommunikation und Beratung personen- und situationsorientiert gestalten.',
    unterpunkte: [
      'Kommunikation und Interaktion mit Menschen aller Altersstufen und ihren Bezugspersonen personen- und situationsbezogen gestalten',
      'Information, Schulung und Beratung verantwortlich organisieren, gestalten, steuern und evaluieren',
      'Ethisch reflektiert handeln'
    ],
    ueben: [{ modul: 'kommunikation', label: 'Gesprächssimulator, ISBAR, Vier-Seiten-Modell' }]
  },
  3: {
    nr: 3, kurz: 'Intra- & interprofessionelles Handeln',
    titel: 'Intra- und interprofessionelles Handeln in unterschiedlichen systemischen Kontexten verantwortlich gestalten und mitgestalten.',
    unterpunkte: [
      'Verantwortung in der Organisation des qualifikationsheterogenen Pflegeteams übernehmen',
      'Ärztliche Anordnungen im Pflegekontext eigenständig durchführen',
      'In interdisziplinären Teams an der Versorgung und Behandlung mitwirken und Kontinuität an Schnittstellen sichern'
    ],
    ueben: [{ modul: 'kommunikation', label: 'ISBAR-Übergabe' }, { modul: 'pharmakologie', label: 'Arzneimittel und Rechnen' }]
  },
  4: {
    nr: 4, kurz: 'Gesetze, Verordnungen, Ethik',
    titel: 'Das eigene Handeln auf der Grundlage von Gesetzen, Verordnungen und ethischen Leitlinien reflektieren und begründen.',
    unterpunkte: [
      'Qualität der pflegerischen Leistungen und der Versorgung sicherstellen',
      'Versorgungskontexte und Systemzusammenhänge im Pflegehandeln berücksichtigen, ökonomische und ökologische Prinzipien beachten'
    ],
    ueben: [{ modul: 'pflegewissenschaft', label: 'Recht & Berufskunde' }]
  },
  5: {
    nr: 5, kurz: 'Wissenschaft & Berufsethik',
    titel: 'Das eigene Handeln auf der Grundlage von wissenschaftlichen Erkenntnissen und berufsethischen Werthaltungen und Einstellungen reflektieren und begründen.',
    unterpunkte: [
      'Pflegehandeln an aktuellen wissenschaftlichen Erkenntnissen, insbesondere an pflegewissenschaftlichen Forschungsergebnissen, Theorien und Modellen ausrichten',
      'Verantwortung für die Entwicklung (lebenslanges Lernen) der eigenen Persönlichkeit sowie das berufliche Selbstverständnis übernehmen'
    ],
    ueben: [{ modul: 'pflegewissenschaft', label: 'Modelle, Theorien, Expertenstandards' }]
  }
}

export const KB_META: ContentMeta = meta(Q.anlage2, Q.pflaprv)

/* ---------- Ablauf der staatlichen Prüfung ---------- */

export interface Pruefungsteil { id: 'schriftlich' | 'muendlich' | 'praktisch'; titel: string; norm: string; kbs: Kb[]; punkte: string[] }

export const PRUEFUNGSTEILE: Pruefungsteil[] = [
  {
    id: 'schriftlich', titel: 'Schriftlicher Teil', norm: '§ 14 PflAPrV', kbs: [1, 2, 3, 4, 5],
    punkte: [
      'Drei Aufsichtsarbeiten mit fallbezogenen Aufgaben, je 120 Minuten, in der Regel an drei aufeinanderfolgenden Werktagen',
      'Bereiche: Pflegeprozessgestaltung in akuten und dauerhaften Situationen · mit Schwerpunkt Gesundheitsförderung, Prävention und Beratung · Pflegeprozesssteuerung in kritischen und krisenhaften Situationen (einschließlich ärztlicher Anordnungen und ethischer Entscheidungen)',
      'Die Fälle unterscheiden sich in Altersstufe, sozialem und kulturellem Umfeld sowie Versorgungsbereich',
      'Jede Arbeit wird von zwei Fachprüfenden benotet; bestanden, wenn jede Arbeit mindestens „ausreichend“ ist'
    ]
  },
  {
    id: 'muendlich', titel: 'Mündlicher Teil', norm: '§ 15 PflAPrV', kbs: [3, 4, 5],
    punkte: [
      'Kompetenzbereiche III, IV und V; komplexe Aufgabe anhand einer Fallsituation',
      'Fall aus einem anderen Versorgungskontext und einer anderen Altersstufe als im praktischen Teil',
      'Einzeln oder zu zweit, je Prüfling 30 bis 45 Minuten, mit angemessener Vorbereitungszeit unter Aufsicht'
    ]
  },
  {
    id: 'praktisch', titel: 'Praktischer Teil', norm: '§ 16 PflAPrV', kbs: [1, 2, 3, 4, 5],
    punkte: [
      'Kompetenzbereiche I bis V; reale, komplexe Pflegesituation mit mindestens zwei zu pflegenden Menschen, davon einer mit erhöhtem Pflegebedarf',
      'Vorbereitung: schriftlicher oder elektronischer Pflegeplan; Fallvorstellung höchstens 20 Minuten',
      'Durchführung der geplanten und situativ erforderlichen Maßnahmen; vorbehaltene Tätigkeiten nach § 4 PflBG sind wesentliches Element',
      'Reflexionsgespräch höchstens 20 Minuten; ohne Vorbereitungsteil insgesamt höchstens 240 Minuten'
    ]
  }
]

export const ABLAUF_META: ContentMeta = meta(Q.p14, Q.p15, Q.p16, Q.pflaprv)

/* ---------- Noten ---------- */

export interface Notenstufe { note: 1 | 2 | 3 | 4 | 5 | 6; label: string; bereich: string; text: string }

/** Notenstufen nach § 17 PflAPrV (Zahlenwerte der Prüfungsnoten, sinngemäß) */
export const NOTENSTUFEN: Notenstufe[] = [
  { note: 1, label: 'sehr gut', bereich: 'unter 1,50', text: 'entspricht den Anforderungen in besonderem Maß' },
  { note: 2, label: 'gut', bereich: '1,50 bis unter 2,50', text: 'entspricht den Anforderungen voll' },
  { note: 3, label: 'befriedigend', bereich: '2,50 bis unter 3,50', text: 'entspricht den Anforderungen im Allgemeinen' },
  { note: 4, label: 'ausreichend', bereich: '3,50 bis unter 4,50', text: 'weist zwar Mängel auf, entspricht im Ganzen aber noch den Anforderungen' },
  { note: 5, label: 'mangelhaft', bereich: '4,50 bis unter 5,50', text: 'entspricht nicht den Anforderungen; Grundkenntnisse sind vorhanden, Mängel in absehbarer Zeit behebbar' },
  { note: 6, label: 'ungenügend', bereich: 'ab 5,50', text: 'entspricht nicht den Anforderungen; Grundkenntnisse so lückenhaft, dass Mängel nicht in absehbarer Zeit behebbar' }
]

/** Orientierungs-Schlüssel (IHK-100-Punkte-Schlüssel): Mindestprozent je Note */
export const SCHLUESSEL: { note: Notenstufe['note']; ab: number }[] = [
  { note: 1, ab: 92 }, { note: 2, ab: 81 }, { note: 3, ab: 67 }, { note: 4, ab: 50 }, { note: 5, ab: 30 }, { note: 6, ab: 0 }
]

export const NOTEN_META: ContentMeta = meta(Q.p17, Q.ihk)

/** Note zur Orientierung aus einem Prozentwert (0–100). */
export function noteAusProzent(prozent: number): Notenstufe {
  const p = Math.round(prozent)
  const n = SCHLUESSEL.find((s) => p >= s.ab)!.note
  return NOTENSTUFEN[n - 1]
}
