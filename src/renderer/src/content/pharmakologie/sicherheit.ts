// Medikationssicherheit: 6-R-Regel, erweiterte Sicherheitsregeln und Fehlerszenarien.
// Szenarien sind frei erfunden (Lernfälle), Namen und Situationen fiktiv.
import { Q, meta } from './quellen'

export const SICHERHEIT_META = meta(Q.doccheck10R, Q.apsAmts, Q.tallMan, Q.icare, Q.btmvv)

export type RId = 'patient' | 'arzneimittel' | 'dosis' | 'applikation' | 'zeitpunkt' | 'dokumentation'

export interface RRegel { id: RId; titel: string; frage: string; pruefen: string[] }

export const SECHS_R: RRegel[] = [
  { id: 'patient', titel: 'Richtiger Patient', frage: 'Ist das wirklich die Person, für die das Arzneimittel angeordnet ist?',
    pruefen: ['Aktiv nach Namen und Geburtsdatum fragen („Wie heißen Sie?“ statt „Sind Sie Frau …?“)', 'Mit Patientenarmband und Medikationsplan abgleichen', 'Besondere Vorsicht bei Namensgleichheit, Verlegungen und nicht auskunftsfähigen Menschen'] },
  { id: 'arzneimittel', titel: 'Richtiges Arzneimittel', frage: 'Stimmt das Präparat mit der Anordnung überein?',
    pruefen: ['Wirkstoff, Handelsname und Wirkstärke mit der Anordnung vergleichen – beim Richten, vor der Gabe und beim Entsorgen der Verpackung', 'Auf Look-alike/Sound-alike achten', 'Aut-idem-Austausch: anderer Handelsname, gleicher Wirkstoff? Bei Unklarheit nachfragen', 'Verfallsdatum, Anbruchdatum und Aussehen prüfen'] },
  { id: 'dosis', titel: 'Richtige Dosierung/Dosis', frage: 'Stimmt die Menge – Wirkstärke, Stückzahl, Volumen, Einheit?',
    pruefen: ['Einheit genau lesen (mg, µg, IE, ml)', 'Bei Berechnungen den Rechenweg aufschreiben und gegenprüfen lassen', 'Unplausible Mengen immer hinterfragen (z. B. „10 Tabletten“)', 'Hochrisikoarzneimittel im Vier-Augen-Prinzip'] },
  { id: 'applikation', titel: 'Richtige Applikationsart', frage: 'Wird das Arzneimittel auf dem richtigen Weg und in der richtigen Form gegeben?',
    pruefen: ['Applikationsweg mit Anordnung abgleichen (p.o., s.c., i.v. …)', 'Darf die Tablette geteilt oder gemörsert werden? (Retard, magensaftresistent)', 'Orale Flüssigkeiten nur mit Oralspritzen, die nicht auf i.v.-Zugänge passen', 'Infusionsgeschwindigkeit und Verträglichkeit mit anderen Infusionen'] },
  { id: 'zeitpunkt', titel: 'Richtiger Zeitpunkt', frage: 'Wird zur richtigen Uhrzeit und im richtigen Bezug zu Mahlzeiten gegeben?',
    pruefen: ['Uhrzeit und Abstände einhalten (z. B. Antibiotika)', 'Vor, zu oder nach dem Essen?', 'Nüchternheit vor Eingriffen, pausierte Arzneimittel', 'Bedarfsmedikation: Mindestabstand und Höchstmenge laut Anordnung'] },
  { id: 'dokumentation', titel: 'Richtige Dokumentation', frage: 'Ist die Gabe vollständig, zeitnah und nachvollziehbar dokumentiert?',
    pruefen: ['Erst nach der Gabe dokumentieren – nie im Voraus', 'Wer, was, wie viel, wann, wie – und bei Bedarfsmedikation: warum und mit welcher Wirkung', 'Nicht gegebene oder abgelehnte Arzneimittel ebenfalls dokumentieren', 'Betäubungsmittel zusätzlich nach BtM-Recht dokumentieren'] }
]

export interface Variante { name: string; inhalt: string[]; hinweis: string }

export const VARIANTEN: Variante[] = [
  { name: '5-R-Regel', inhalt: ['Patient', 'Arzneimittel', 'Dosierung', 'Applikationsart', 'Zeitpunkt'], hinweis: 'Die ursprüngliche Kurzform.' },
  { name: '6-R-Regel', inhalt: ['Patient', 'Arzneimittel', 'Dosierung', 'Applikationsart', 'Zeitpunkt', 'Dokumentation'], hinweis: 'Häufigste Fassung in der Pflegeausbildung: Die Dokumentation wird als sechstes R ergänzt.' },
  { name: '10-R-Regel', inhalt: ['Person', 'Arzneimittel', 'Dosierung', 'Applikationsart/Applikationsort', 'Zeitpunkt', 'Anwendungsdauer', 'Aufbewahrung', 'Risikomanagement', 'Dokumentation', 'Entsorgung'], hinweis: 'Erweiterte Fassung, u. a. im DocCheck Flexikon beschrieben; teils um das Verfallsdatum ergänzt.' }
]

export const VARIANTEN_TEXT = 'Es gibt keine bundesweit einheitliche Fassung: Lehrbücher, Pflegeschulen und Einrichtungen nutzen 5-, 6-, 7-, 8- oder 10-R-Regeln mit teils unterschiedlichen Ergänzungen (z. B. richtige Aufbewahrung, Anwendungsdauer, Wirkungskontrolle, Information des Patienten, Entsorgung). Maßgeblich ist die Fassung deiner Schule bzw. deines Hauses – der Kern ist überall gleich.'

export interface Sicherheitsregel { titel: string; text: string }

export const SICHERHEITSREGELN: Sicherheitsregel[] = [
  { titel: 'Richtige Aufbewahrung und Lagerung', text: 'Temperaturvorgaben einhalten (z. B. Kühlschrank für Insuline und viele Impfstoffe, Temperatur kontrollieren und dokumentieren), lichtempfindliche Arzneimittel im Umkarton lassen, Arzneimittel für Unbefugte unzugänglich lagern. Betäubungsmittel gesondert verschlossen.' },
  { titel: 'Verfall und Anbruch', text: 'Verfallsdatum vor jeder Gabe prüfen. Angebrochene Mehrdosisbehältnisse (Tropfen, Säfte, Salben, Insulinpens) mit Anbruchdatum beschriften; die Verwendbarkeit nach Anbruch steht in der Fachinformation bzw. Packungsbeilage.' },
  { titel: 'Vier-Augen-Prinzip bei Hochrisikoarzneimitteln', text: 'Bei Arzneimitteln mit hohem Schadenspotenzial (z. B. Insuline, Heparine und andere Antikoagulanzien, Opioide, Katecholamine, konzentrierte Elektrolytlösungen wie Kaliumchlorid, Zytostatika) prüft eine zweite Fachperson Anordnung, Berechnung und Zubereitung unabhängig nach.' },
  { titel: 'Look-alike / Sound-alike (LASA)', text: 'Ähnlich aussehende Verpackungen oder ähnlich klingende Namen (z. B. ähnliche Ampullen verschiedener Wirkstärken) führen zu Verwechslungen. Gegenmaßnahmen: getrennte Lagerung, Warnhinweise im Regal, Wirkstoff und Stärke laut vorlesen, mündliche Anordnungen zurücklesen.' },
  { titel: 'Tall-Man-Lettering', text: 'Unterschiedliche Silben verwechslungsanfälliger Namen werden in GROSSBUCHSTABEN hervorgehoben (z. B. „hydrOXYzin“ und „hydrALAZIN“), damit der Unterschied ins Auge fällt. Für den deutschsprachigen Raum wurde 2021 eine eigene Tall-Man-Liste vorgeschlagen; die Umsetzung ist je nach Einrichtung und Software unterschiedlich.' },
  { titel: 'Beschriftung aufgezogener Spritzen', text: 'Jede aufgezogene Spritze sofort beschriften (Wirkstoff, Konzentration/Menge, Datum/Uhrzeit, Kürzel). Unbeschriftete Spritzen werden verworfen.' },
  { titel: 'Unterbrechungen vermeiden', text: 'Beim Richten und Vorbereiten möglichst ungestört arbeiten; Unterbrechungen sind eine häufige Fehlerquelle.' },
  { titel: 'Nachfragen ist Pflicht', text: 'Unklare, unleserliche oder unplausible Anordnungen nicht interpretieren, sondern ärztlich klären. Mündliche Anordnungen nur im Notfall, dann zurücklesen und zeitnah schriftlich bestätigen lassen.' }
]

export type FehlerKategorie = RId | 'lagerung' | 'vier-augen' | 'lasa'

export const KATEGORIE_LABEL: Record<FehlerKategorie, string> = {
  patient: 'Richtiger Patient', arzneimittel: 'Richtiges Arzneimittel', dosis: 'Richtige Dosierung', applikation: 'Richtige Applikationsart',
  zeitpunkt: 'Richtiger Zeitpunkt', dokumentation: 'Richtige Dokumentation', lagerung: 'Aufbewahrung / Verfall', 'vier-augen': 'Vier-Augen-Prinzip', lasa: 'Look-alike / Sound-alike'
}

export interface Fehlerszenario {
  id: string
  titel: string
  situation: string
  /** Welche Regel wurde vor allem verletzt? */
  optionen: FehlerKategorie[]
  richtig: FehlerKategorie
  erklaerung: string
  vorbeugung: string[]
}

export const SZENARIEN: Fehlerszenario[] = [
  { id: 'zimmer-namensgleich', titel: 'Zwei Mal Frau Berger', situation: 'Im Zimmer 12 liegen Frau Berger und Frau Bergner. Die Pflegefachperson ruft „Frau Berger?“, Frau Bergner nickt und erhält die Abendtabletten von Frau Berger.',
    optionen: ['patient', 'arzneimittel', 'zeitpunkt', 'dokumentation'], richtig: 'patient',
    erklaerung: 'Die Identität wurde nur mit einer geschlossenen Frage geprüft. Menschen nicken oft aus Höflichkeit, Schwerhörigkeit oder Verwirrtheit.',
    vorbeugung: ['Offen fragen: „Wie heißen Sie und wann sind Sie geboren?“', 'Mit Patientenarmband abgleichen', 'Namensähnlichkeit im Team kennzeichnen'] },
  { id: 'retard-gemoerst', titel: 'Gemörserte Retardtablette', situation: 'Herr Kaya hat Schluckbeschwerden. Seine Morphin-Retardtablette wird gemörsert und in Joghurt gegeben. Eine Stunde später ist er kaum erweckbar und atmet langsam.',
    optionen: ['applikation', 'zeitpunkt', 'patient', 'lagerung'], richtig: 'applikation',
    erklaerung: 'Durch das Zerkleinern wurde die gesamte Wirkstoffmenge auf einmal freigesetzt (Dose-Dumping). Die Darreichungsform war für diese Art der Gabe nicht geeignet.',
    vorbeugung: ['Vor dem Teilen oder Mörsern Fachinformation bzw. Apotheke fragen', 'Schluckstörung ärztlich melden – ggf. andere Darreichungsform anordnen lassen'] },
  { id: 'insulin-e', titel: 'Aus „4 E“ wird „40“', situation: 'Auf einem handschriftlichen Zettel steht für Frau Lenz „Insulin 4 E“. Die Kollegin liest „40“ und spritzt die zehnfache Menge. Frau Lenz wird später schweißig und verwirrt aufgefunden.',
    optionen: ['dosis', 'arzneimittel', 'applikation', 'dokumentation'], richtig: 'dosis',
    erklaerung: 'Die abgekürzte Einheit wurde als Ziffer gelesen. Bei Insulin führt das schnell zu schweren Hypoglykämien.',
    vorbeugung: ['„Einheiten“ bzw. „IE“ eindeutig schreiben, keine missverständlichen Abkürzungen', 'Unplausible Mengen hinterfragen', 'Insulin im Vier-Augen-Prinzip prüfen'] },
  { id: 'antibiose-verschoben', titel: 'Antibiotikum „irgendwann am Vormittag“', situation: 'Ein i.v.-Antibiotikum ist für 06:00, 14:00 und 22:00 Uhr angeordnet. Wegen Hektik wird die Morgengabe erst um 11:30 Uhr gegeben, die nächste dann wieder um 14:00 Uhr.',
    optionen: ['zeitpunkt', 'dosis', 'applikation', 'patient'], richtig: 'zeitpunkt',
    erklaerung: 'Die Abstände wurden nicht eingehalten: Erst fällt der Wirkspiegel lange ab, dann folgen zwei Gaben dicht hintereinander.',
    vorbeugung: ['Zeitkritische Arzneimittel priorisieren', 'Verspätung melden und das weitere Vorgehen ärztlich klären'] },
  { id: 'vorab-abgezeichnet', titel: 'Schon abgehakt', situation: 'Zu Schichtbeginn zeichnet eine Pflegefachperson alle Morgenmedikamente bereits als „gegeben“ ab, um Zeit zu sparen. Herr Weiß lehnt seine Tabletten später ab – das wird nicht nachgetragen.',
    optionen: ['dokumentation', 'zeitpunkt', 'patient', 'arzneimittel'], richtig: 'dokumentation',
    erklaerung: 'Dokumentiert wurde vor der Gabe – die Akte zeigt jetzt eine Gabe, die nie stattgefunden hat. Folgeentscheidungen beruhen auf falschen Informationen.',
    vorbeugung: ['Erst nach der Gabe dokumentieren', 'Ablehnung oder Nichtgabe mit Grund dokumentieren und weitergeben'] },
  { id: 'lasa-ampulle', titel: 'Die gleiche Farbe', situation: 'Im Notfallwagen liegen zwei Ampullen gleicher Größe und Etikettenfarbe nebeneinander – verschiedene Wirkstoffe. Unter Zeitdruck wird die falsche aufgezogen.',
    optionen: ['lasa', 'lagerung', 'applikation', 'dokumentation'], richtig: 'lasa',
    erklaerung: 'Ein typischer Look-alike-Fehler: Ähnliche Verpackungen führen zum „Griff daneben“, besonders unter Stress.',
    vorbeugung: ['Verwechslungsgefährdete Arzneimittel räumlich trennen und kennzeichnen', 'Etikett vor dem Aufziehen laut vorlesen', 'Spritzen sofort beschriften'] },
  { id: 'kalium-allein', titel: 'Konzentrat allein vorbereitet', situation: 'Eine Kaliumchlorid-Konzentratlösung soll einer Infusion zugesetzt werden. Die Pflegefachperson rechnet allein, verwechselt ml und mmol und gibt die doppelte Menge in die Flasche. Niemand prüft nach.',
    optionen: ['vier-augen', 'zeitpunkt', 'patient', 'lasa'], richtig: 'vier-augen',
    erklaerung: 'Konzentrierte Elektrolytlösungen sind Hochrisikoarzneimittel. Die unabhängige Zweitkontrolle hätte den Rechenfehler sehr wahrscheinlich aufgedeckt.',
    vorbeugung: ['Vier-Augen-Prinzip für Hochrisikoarzneimittel', 'Berechnung schriftlich festhalten', 'Möglichst Fertiglösungen verwenden (hausinterne Regelung)'] },
  { id: 'insulin-heizung', titel: 'Insulin auf der Fensterbank', situation: 'Ein Insulinvorrat wird über das Wochenende auf der Fensterbank über der Heizung gelagert. Am Montag sind die Blutzuckerwerte trotz korrekter Gabe deutlich zu hoch.',
    optionen: ['lagerung', 'dosis', 'zeitpunkt', 'arzneimittel'], richtig: 'lagerung',
    erklaerung: 'Wärme kann Insulin unwirksam machen. Der Fehler liegt in der Aufbewahrung, nicht in der Gabe.',
    vorbeugung: ['Vorrat im Kühlschrank, angebrochene Pens bei Raumtemperatur geschützt', 'Anbruchdatum notieren', 'Kühlschranktemperatur kontrollieren'] },
  { id: 'oral-iv', titel: 'Saft in den Zugang', situation: 'Ein Antibiotika-Saft wird in einer normalen Luer-Spritze aufgezogen und neben der Infusion abgelegt. Eine Kollegin hält ihn für ein i.v.-Medikament und injiziert ihn in den Venenzugang.',
    optionen: ['applikation', 'arzneimittel', 'dosis', 'dokumentation'], richtig: 'applikation',
    erklaerung: 'Orale Flüssigkeiten in i.v.-tauglichen Spritzen ermöglichen eine lebensgefährliche falsche Applikation.',
    vorbeugung: ['Orale Flüssigkeiten nur in Oral-/Enteralspritzen mit nicht kompatiblem Anschluss', 'Spritzen beschriften', 'Vor jeder Gabe Applikationsweg prüfen'] },
  { id: 'aut-idem', titel: 'Doppelt hält nicht besser', situation: 'Frau Yilmaz bringt ihr Blutdruckmittel von zu Hause mit. Auf Station erhält sie zusätzlich dasselbe Arzneimittel unter einem anderen Handelsnamen aus dem Stationsbestand – sie nimmt beides.',
    optionen: ['arzneimittel', 'patient', 'zeitpunkt', 'lagerung'], richtig: 'arzneimittel',
    erklaerung: 'Gleicher Wirkstoff, anderer Handelsname: Die Doppelgabe wurde nicht erkannt. Beim Abgleich zählt der Wirkstoff, nicht der Name auf der Packung.',
    vorbeugung: ['Eigenmedikation erfassen und mit dem Medikationsplan abgleichen', 'Wirkstoff statt Handelsname prüfen', 'Patientinnen und Patienten informieren'] }
]
