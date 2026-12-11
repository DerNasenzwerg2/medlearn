// DNQP-Expertenstandards: Themenzuordnung und eigene, knappe Lernzusammenfassung.
// Aktualisierungsstand recherchiert am RECHERCHE-Datum (dnqp.de, Auszüge der Standards, vdek-Übersicht).
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export interface Expertenstandard {
  id: string
  titel: string
  /** aktueller Stand, z. B. „2. Aktualisierung 2017“ */
  fassung: string
  jahr: number
  /** Kurzer Hinweis zur Verifikation bzw. Besonderheit */
  hinweis?: string
  /** eigene Lernzusammenfassung, kein Zitat */
  kern: string
  schwerpunkte: string[]
  /** zugeordnete Themen-IDs im Modul */
  themen: string[]
  meta: ContentMeta
}

export const EXPERTENSTANDARDS: Expertenstandard[] = [
  {
    id: 'dekubitus', titel: 'Dekubitusprophylaxe in der Pflege', fassung: '2. Aktualisierung', jahr: 2017, meta: meta(Q.dnqpDekubitus),
    kern: 'Jede pflegebedürftige Person wird zu Beginn systematisch eingeschätzt; bei nicht ausgeschlossenem Risiko folgen eine differenzierte Einschätzung und ein individueller Bewegungsplan.',
    schwerpunkte: ['Initiales Screening, dann differenzierte Einschätzung', 'Bewegungsförderung und Druckentlastung, Intervalle individuell', 'Geeignete druckverteilende Hilfsmittel', 'Information und Anleitung der Person und Angehörigen', 'Regelmäßige Hautinspektion und Evaluation'],
    hinweis: 'Der Standard legt keine bestimmte Risikoskala fest; Skalen können die fachliche Einschätzung unterstützen, aber nicht ersetzen.',
    themen: ['dekubitus', 'lagerung', 'mobilisation']
  },
  {
    id: 'sturz', titel: 'Sturzprophylaxe in der Pflege', fassung: '2. Aktualisierung', jahr: 2022, meta: meta(Q.dnqpSturz),
    kern: 'Zweistufige Einschätzung: kurzes Screening bei Pflegebeginn, vertiefte Einschätzung bei nicht ausgeschlossenem Risiko; daraus individuelle Maßnahmen mit der Person.',
    schwerpunkte: ['Personen-, medikamenten- und umgebungsbezogene Risikofaktoren', 'Individuelle Maßnahmenplanung', 'Information und Beratung', 'Erfassung und Analyse von Stürzen', 'Reassessment bei Veränderungen und nach einem Sturz'],
    hinweis: 'Beinahestürze zählen nicht als Sturz, werden aber für die Einschätzung berücksichtigt.',
    themen: ['sturz', 'mobilisation']
  },
  {
    id: 'schmerz', titel: 'Schmerzmanagement in der Pflege', fassung: 'Aktualisierung (Zusammenführung akut und chronisch)', jahr: 2020, meta: meta(Q.dnqpSchmerz),
    kern: 'Die früheren Standards zu akuten und chronischen Schmerzen wurden 2020 zu einem Standard zusammengeführt. Schmerz wird systematisch erfasst, die Schmerzsituation als stabil oder instabil eingeschätzt und interprofessionell behandelt.',
    schwerpunkte: ['Initiales Screening und differenziertes Assessment', 'Selbstauskunft vor Fremdeinschätzung', 'Medikamentöse und nicht medikamentöse Maßnahmen', 'Schulung und Beratung', 'Verlaufskontrolle und Evaluation'],
    themen: ['schmerz', 'palliativ']
  },
  {
    id: 'entlassung', titel: 'Entlassungsmanagement in der Pflege', fassung: '2. Aktualisierung', jahr: 2019, meta: meta(Q.dnqpEntlassung),
    kern: 'Versorgungsbrüche vermeiden: Risiko früh einschätzen, gemeinsam einen Entlassungsplan erstellen, beraten und schulen, rechtzeitig abstimmen – und nach der Entlassung nachfragen.',
    schwerpunkte: ['Erste Einschätzung innerhalb von 24 Stunden nach Aufnahme', 'Individueller Entlassungsplan', 'Information, Beratung, Schulung', 'Überprüfung spätestens 24 Stunden vor Entlassung', 'Kontakt 48–72 Stunden nach Entlassung'],
    themen: ['entlassung']
  },
  {
    id: 'kontinenz', titel: 'Kontinenzförderung in der Pflege', fassung: 'Aktualisierung (früher „Förderung der Harnkontinenz“, Stuhlkontinenz ergänzt)', jahr: 2024, meta: meta(Q.dnqpKontinenz),
    kern: 'Inkontinenz ist kein unvermeidliches Altersschicksal. Pflege erkennt Risiken und Hinweise, erfasst die Kontinenzsituation und plant Maßnahmen zur Förderung oder Kompensation.',
    schwerpunkte: ['Screening auf Risiken und Anzeichen', 'Differenzierte Einschätzung (z. B. Miktions- bzw. Ausscheidungsprotokoll)', 'Individuelle Maßnahmen, Hilfsmittel', 'Beratung', 'Evaluation'],
    hinweis: 'Ältere Lehrbücher nennen noch den Harnkontinenz-Standard (Aktualisierung 2014).',
    themen: ['kontinenz']
  },
  {
    id: 'ernaehrung', titel: 'Ernährungsmanagement zur Sicherung und Förderung der oralen Ernährung', fassung: '1. Aktualisierung', jahr: 2017, meta: meta(Q.dnqpErnaehrung),
    kern: 'Mangelernährung früh erkennen: Screening bei allen, vertieftes Assessment bei Hinweisen, individuelle Unterstützung beim Essen und Trinken, interprofessionelle Zusammenarbeit.',
    schwerpunkte: ['Screening und Assessment', 'Interprofessionelle Verfahrensregelung', 'Mahlzeitengestaltung, Unterstützung, Umgebung', 'Information und Beratung', 'Evaluation von Wirkung und Akzeptanz'],
    themen: ['ernaehrung']
  },
  {
    id: 'wunden', titel: 'Pflege von Menschen mit chronischen Wunden', fassung: '2. Aktualisierung', jahr: 2025, meta: meta(Q.dnqpWunden),
    kern: 'Im Mittelpunkt stehen die Lebensqualität und das Selbstmanagement der Betroffenen: wund- und therapiebedingte Einschränkungen erfassen, fachgerecht versorgen, schulen.',
    schwerpunkte: ['Assessment der wundbedingten Einschränkungen', 'Fachgerechte Wundversorgung', 'Förderung des Selbstmanagements', 'Interprofessionelle Zusammenarbeit', 'Evaluation'],
    themen: ['wunde']
  },
  {
    id: 'mund', titel: 'Förderung der Mundgesundheit in der Pflege', fassung: 'Erstveröffentlichung', jahr: 2023, meta: meta(Q.dnqpMund),
    hinweis: 'Fassung mit Stand August 2021 (Sonderdruck), abschließend 2023 veröffentlicht.',
    kern: 'Mundgesundheit beeinflusst Ernährung, Kommunikation, Wohlbefinden und das Pneumonierisiko. Pflege schätzt Mundgesundheit ein, unterstützt die Mundpflege und koordiniert zahnärztliche Versorgung.',
    schwerpunkte: ['Einschätzung von Mundgesundheit und Selbstpflegefähigkeit', 'Individuelle Mundpflege und Hilfsmittel', 'Anleitung und Beratung', 'Zusammenarbeit mit Zahnmedizin', 'Evaluation'],
    themen: ['mundpflege', 'pneumonie']
  },
  {
    id: 'haut', titel: 'Erhaltung und Förderung der Hautintegrität in der Pflege', fassung: 'Erstveröffentlichung', jahr: 2024, meta: meta(Q.dnqpHaut),
    hinweis: 'Standard mit Stand Mai 2023, Veröffentlichung Juni 2024.',
    kern: 'Hautschäden wie Hauteinrisse, Inkontinenz-assoziierte Dermatitis oder Trockenheit vorbeugen: Haut einschätzen, schonend reinigen, schützen und pflegen.',
    schwerpunkte: ['Einschätzung der Haut und Risikofaktoren', 'Hautreinigung und -pflege', 'Schutz vor Feuchtigkeit und mechanischer Belastung', 'Information und Anleitung', 'Evaluation'],
    themen: ['koerperpflege', 'kontinenz']
  },
  {
    id: 'mobilitaet', titel: 'Erhaltung und Förderung der Mobilität in der Pflege', fassung: 'Expertenstandard nach § 113a SGB XI, aktualisierte Fassung', jahr: 2020, meta: meta(Q.esMobilitaet),
    hinweis: 'Kein Standard der regulären DNQP-Reihe, sondern im Auftrag der Vertragsparteien der Pflegeselbstverwaltung entwickelt; Bezug über den Qualitätsausschuss Pflege.',
    kern: 'Mobilität ist Grundlage für Selbstständigkeit und Teilhabe. Pflege schätzt Mobilität ein, bietet regelmäßig mobilitätsfördernde Maßnahmen an und gestaltet die Umgebung bewegungsfreundlich.',
    schwerpunkte: ['Einschätzung der Mobilität', 'Individuelle Maßnahmenplanung', 'Bewegungsfördernde Umgebung', 'Information, Beratung, Anleitung', 'Evaluation'],
    themen: ['mobilisation', 'kontrakturen']
  }
]
