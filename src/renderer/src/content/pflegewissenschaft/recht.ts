// Recht & Berufskunde. Eigene Zusammenfassungen, keine Rechtsberatung.
// Normen geprüft auf gesetze-im-internet.de bzw. EUR-Lex am RECHTSSTAND.
import type { ContentMeta } from '../../../../shared/content'
import type { Check } from './einheiten'
import { Q, RECHTSSTAND, meta } from './quellen'

export interface Norm { bez: string; titel: string; url: string }

export interface RechtsThema {
  id: string
  titel: string
  /** ein Satz – worum es geht */
  kern: string
  normen: Norm[]
  punkte: string[]
  praxis: string
  merke?: string
  check: Check
  /** Datum der Prüfung des Normtextes (JJJJ-MM-TT) */
  rechtsstand: string
  meta: ContentMeta
}

const gii = (pfad: string): string => `https://www.gesetze-im-internet.de/${pfad}`

export const RECHT: RechtsThema[] = [
  {
    id: 'pflbg', titel: 'Pflegeberufegesetz', rechtsstand: RECHTSSTAND, meta: meta(Q.pflbg, Q.pflbg4, Q.pflbg4a),
    kern: 'Das PflBG regelt seit 2020 die generalistische Ausbildung zur Pflegefachfrau bzw. zum Pflegefachmann, die geschützte Berufsbezeichnung und die vorbehaltenen Aufgaben.',
    normen: [
      { bez: '§ 1 PflBG', titel: 'Führen der Berufsbezeichnung', url: gii('pflbg/__1.html') },
      { bez: '§ 5 PflBG', titel: 'Ausbildungsziel', url: gii('pflbg/__5.html') },
      { bez: '§ 4a PflBG', titel: 'Eigenverantwortliche Heilkundeausübung (seit 01.01.2026)', url: gii('pflbg/__4a.html') }
    ],
    punkte: [
      'Die Berufsbezeichnung „Pflegefachfrau“ bzw. „Pflegefachmann“ darf nur mit Erlaubnis geführt werden (§ 1).',
      'Die Ausbildung ist generalistisch: Pflege von Menschen aller Altersstufen in allen Versorgungsbereichen.',
      'Das Gesetz zur Befugniserweiterung und Entbürokratisierung in der Pflege (22.12.2025) hat § 4a eingefügt: Personen mit Erlaubnis nach § 1 dürfen im Rahmen ihrer erworbenen staatlich geprüften, anerkannten oder festgestellten Kompetenzen eigenverantwortlich Heilkunde ausüben.'
    ],
    praxis: 'Für Auszubildende heißt das: Die Ausbildung bereitet auf eine eigenständige, verantwortliche Rolle vor. Welche heilkundlichen Aufgaben konkret übernommen werden dürfen, ergibt sich aus den erworbenen und nachgewiesenen Kompetenzen – nicht aus dem Berufsabschluss allein.',
    check: { frage: 'Seit wann ist die eigenverantwortliche Heilkundeausübung im PflBG (§ 4a) geregelt?', optionen: ['Seit 2017', 'Seit 01.01.2020', 'Seit 01.01.2026', 'Sie ist nicht geregelt'], richtig: 2,
      erklaerung: '§ 4a wurde durch das Gesetz zur Befugniserweiterung und Entbürokratisierung in der Pflege eingefügt und gilt seit 01.01.2026.' }
  },
  {
    id: 'vorbehalt', titel: 'Vorbehaltsaufgaben', rechtsstand: RECHTSSTAND, meta: meta(Q.pflbg4),
    kern: 'Bestimmte Aufgaben dürfen beruflich nur Personen mit Erlaubnis nach § 1 PflBG ausführen – also Pflegefachpersonen.',
    normen: [{ bez: '§ 4 PflBG', titel: 'Vorbehaltene Aufgaben, Pflegeprozessverantwortung', url: gii('pflbg/__4.html') }],
    punkte: [
      'Erhebung und Feststellung des individuellen Pflegebedarfs und Planung der Pflege.',
      'Organisation, Gestaltung und Steuerung des Pflegeprozesses.',
      'Analyse, Evaluation, Sicherung und Entwicklung der Qualität der Pflege.',
      'Arbeitgeber dürfen diese Aufgaben Personen ohne Erlaubnis weder übertragen noch deren Ausführung dulden.'
    ],
    praxis: 'Auszubildende üben diese Aufgaben unter Anleitung und Verantwortung einer Pflegefachperson. Pflegehilfskräfte können Maßnahmen durchführen, aber den Pflegeprozess nicht verantworten.',
    merke: 'Vorbehaltsaufgabe = Pflegeprozessverantwortung, nicht einzelne Handgriffe.',
    check: { frage: 'Welche Tätigkeit ist nach § 4 PflBG vorbehalten?', optionen: ['Essen anreichen', 'Den individuellen Pflegebedarf erheben und feststellen', 'Betten beziehen', 'Vitalzeichen messen'], richtig: 1,
      erklaerung: 'Vorbehalten sind die Steuerungsaufgaben im Pflegeprozess. Einzelne Tätigkeiten wie Vitalzeichen messen können delegiert werden.' }
  },
  {
    id: 'schweigepflicht', titel: 'Schweigepflicht', rechtsstand: RECHTSSTAND, meta: meta(Q.stgb203),
    kern: 'Wer als Angehöriger eines Heilberufs mit staatlich geregelter Ausbildung ein anvertrautes Geheimnis unbefugt offenbart, macht sich strafbar.',
    normen: [{ bez: '§ 203 StGB', titel: 'Verletzung von Privatgeheimnissen', url: gii('stgb/__203.html') }],
    punkte: [
      'Geschützt ist alles, was im Rahmen der Berufsausübung anvertraut oder bekannt wird – auch die Tatsache, dass jemand Patientin oder Patient ist.',
      'Strafrahmen nach Abs. 1: Freiheitsstrafe bis zu einem Jahr oder Geldstrafe.',
      'Offenbaren ist befugt z. B. mit Einwilligung der Person, bei gesetzlicher Pflicht oder Befugnis oder im rechtfertigenden Notstand (§ 34 StGB).',
      'Kein Offenbaren ist es, wenn Informationen berufsmäßig tätigen Gehilfen oder Auszubildenden zugänglich gemacht werden (§ 203 Abs. 3). Für mitwirkende Personen enthält Abs. 4 eine eigene Strafvorschrift – auch Auszubildende sind zur Verschwiegenheit verpflichtet.',
      'Die Pflicht gilt über das Ende der Behandlung und über den Tod hinaus.'
    ],
    praxis: 'Keine Auskünfte am Telefon ohne Identitätsprüfung und Einverständnis; keine Gespräche über Patientinnen und Patienten in Aufzug, Kantine oder sozialen Netzwerken; Angehörige nur informieren, wenn die Person zugestimmt hat oder eine Berechtigung besteht.',
    check: { frage: 'Ein Anrufer gibt sich als Sohn einer Patientin aus und fragt nach ihrem Befinden. Was ist richtig?', optionen: ['Auskunft geben, Angehörige haben immer ein Recht darauf', 'Keine Auskunft ohne Einverständnis der Patientin bzw. Berechtigung und Identitätsprüfung', 'Nur die Diagnose nennen', 'Auflegen und nicht dokumentieren'], richtig: 1,
      erklaerung: 'Auch nahe Angehörige sind Dritte im Sinne der Schweigepflicht. Maßgeblich sind Einwilligung oder eine rechtliche Vertretungsbefugnis.' }
  },
  {
    id: 'datenschutz', titel: 'Datenschutz (DSGVO)', rechtsstand: RECHTSSTAND, meta: meta(Q.dsgvo, Q.bdsg22),
    kern: 'Gesundheitsdaten gehören zu den besonderen Kategorien personenbezogener Daten und dürfen nur unter engen Voraussetzungen verarbeitet werden.',
    normen: [
      { bez: 'Art. 9 DSGVO', titel: 'Verarbeitung besonderer Kategorien personenbezogener Daten', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      { bez: '§ 22 BDSG', titel: 'Verarbeitung besonderer Kategorien personenbezogener Daten', url: gii('bdsg_2018/__22.html') }
    ],
    punkte: [
      'Grundsätze: Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität und Vertraulichkeit.',
      'Zulässig ist die Verarbeitung u. a. für Zwecke der Gesundheitsversorgung durch Fachpersonal, das einer Geheimhaltungspflicht unterliegt.',
      'Betroffene haben Rechte, z. B. auf Auskunft und Berichtigung.'
    ],
    praxis: 'Bildschirm sperren, Akten nicht offen liegen lassen, nur auf Daten zugreifen, die für die eigene Aufgabe nötig sind. Keine Patientenfotos auf privaten Handys – auch nicht „nur für die Wunddoku“.',
    check: { frage: 'Eine Kollegin fotografiert eine Wunde mit ihrem privaten Handy, um sie der Ärztin per Messenger zu schicken. Wie ist das zu bewerten?', optionen: ['Unproblematisch, wenn das Gesicht nicht zu sehen ist', 'Datenschutzrechtlich problematisch – nur freigegebene, dienstliche Systeme nutzen', 'Erlaubt, wenn die Patientin schläft', 'Pflicht, um schneller zu sein'], richtig: 1,
      erklaerung: 'Gesundheitsdaten auf privaten Geräten und in Messengern sind ein Datenschutzrisiko. Einrichtungen regeln, welche Systeme zulässig sind.' }
  },
  {
    id: 'dokumentationspflicht', titel: 'Dokumentationspflicht', rechtsstand: RECHTSSTAND, meta: meta(Q.bgb630f),
    kern: 'Die Behandlung ist in zeitlichem Zusammenhang in einer Patientenakte zu dokumentieren; Änderungen müssen erkennbar bleiben.',
    normen: [{ bez: '§ 630f BGB', titel: 'Dokumentation der Behandlung', url: gii('bgb/__630f.html') }],
    punkte: [
      'Zeitnah dokumentieren – in Papierform oder elektronisch.',
      'Berichtigungen und Änderungen nur so, dass der ursprüngliche Inhalt und der Zeitpunkt der Änderung erkennbar bleiben.',
      'Aufzuzeichnen sind alle fachlich wesentlichen Maßnahmen und Ergebnisse.',
      'Aufbewahrung: zehn Jahre nach Abschluss der Behandlung, soweit andere Vorschriften nichts anderes bestimmen.'
    ],
    praxis: 'Fehlende Dokumentation kann im Haftungsfall zu Beweisnachteilen führen (vgl. § 630h BGB). Pflegedokumentation ist Teil der Behandlungsdokumentation.',
    check: { frage: 'Wie wird ein Fehler in der Papierdokumentation korrekt berichtigt?', optionen: ['Mit Tipp-Ex überdecken', 'Einmal durchstreichen, sodass er lesbar bleibt, mit Datum und Handzeichen korrigieren', 'Seite austauschen', 'Mit Bleistift überschreiben'], richtig: 1,
      erklaerung: 'Der ursprüngliche Inhalt muss erkennbar bleiben, ebenso wann geändert wurde.' }
  },
  {
    id: 'patientenrechte', titel: 'Patientenrechte', rechtsstand: RECHTSSTAND, meta: meta(Q.bgb630a, Q.bgb630e, Q.bgb630g),
    kern: 'Das Patientenrechtegesetz hat den Behandlungsvertrag im BGB verankert (§§ 630a–630h): Information, Aufklärung, Einwilligung, Dokumentation, Einsicht und Beweislast.',
    normen: [
      { bez: '§ 630a BGB', titel: 'Vertragstypische Pflichten beim Behandlungsvertrag', url: gii('bgb/__630a.html') },
      { bez: '§ 630e BGB', titel: 'Aufklärungspflichten', url: gii('bgb/__630e.html') },
      { bez: '§ 630g BGB', titel: 'Einsichtnahme in die Patientenakte', url: gii('bgb/__630g.html') },
      { bez: '§ 630h BGB', titel: 'Beweislast bei Haftung für Behandlungs- und Aufklärungsfehler', url: gii('bgb/__630h.html') }
    ],
    punkte: [
      'Die Behandlung hat nach allgemein anerkannten fachlichen Standards zu erfolgen (§ 630a Abs. 2).',
      'Aufklärung mündlich, rechtzeitig und verständlich durch die behandelnde Person oder eine dafür befähigte Person (§ 630e).',
      'Patientinnen und Patienten können ihre Akte einsehen und Abschriften verlangen (§ 630g).'
    ],
    praxis: 'Pflegende klären über ärztliche Eingriffe nicht auf, informieren aber über pflegerische Maßnahmen und geben Fragen zur ärztlichen Aufklärung weiter.',
    check: { frage: 'Ein Patient möchte seine Pflegedokumentation sehen. Was gilt grundsätzlich?', optionen: ['Das ist nicht erlaubt', 'Er hat ein Recht auf Einsicht in seine Patientenakte', 'Nur mit Zustimmung der Pflegedienstleitung', 'Nur nach Entlassung'], richtig: 1,
      erklaerung: '§ 630g BGB gibt ein Einsichtsrecht; Einschränkungen gibt es nur aus erheblichen therapeutischen Gründen oder Rechten Dritter.' }
  },
  {
    id: 'einwilligung', titel: 'Einwilligung', rechtsstand: RECHTSSTAND, meta: meta(Q.bgb630d, Q.bgb1827),
    kern: 'Vor jeder medizinischen Maßnahme – insbesondere einem Eingriff in Körper oder Gesundheit – ist die Einwilligung der Person einzuholen; sie setzt Aufklärung voraus und ist jederzeit widerrufbar.',
    normen: [
      { bez: '§ 630d BGB', titel: 'Einwilligung', url: gii('bgb/__630d.html') },
      { bez: '§ 1827 BGB', titel: 'Patientenverfügung', url: gii('bgb/__1827.html') }
    ],
    punkte: [
      'Bei Einwilligungsunfähigkeit entscheidet eine berechtigte Person (Betreuung, Vorsorgebevollmächtigte) – soweit nicht eine Patientenverfügung die Maßnahme bereits gestattet oder untersagt.',
      'Unaufschiebbare Maßnahmen dürfen ohne Einwilligung erfolgen, wenn sie dem mutmaßlichen Willen entsprechen.',
      'Der Widerruf ist jederzeit und ohne Angabe von Gründen formlos möglich.',
      'Ein Eingriff ohne wirksame Einwilligung kann strafrechtlich als Körperverletzung gewertet werden.'
    ],
    praxis: 'Auch pflegerische Maßnahmen (z. B. Körperpflege, Injektion) brauchen Zustimmung – meist im Gespräch, oft auch durch schlüssiges Verhalten. Ein „Nein“ einer einwilligungsfähigen Person ist zu respektieren und zu dokumentieren.',
    check: { frage: 'Eine einwilligungsfähige Patientin widerruft kurz vor einer geplanten Maßnahme ihre Einwilligung. Was gilt?', optionen: ['Der Widerruf ist nur schriftlich gültig', 'Sie muss Gründe nennen', 'Der Widerruf ist jederzeit formlos möglich', 'Die Maßnahme wird trotzdem durchgeführt'], richtig: 2,
      erklaerung: '§ 630d Abs. 3 BGB: Widerruf jederzeit, ohne Gründe, formlos.' }
  },
  {
    id: 'fem', titel: 'Freiheitsentziehende Maßnahmen', rechtsstand: RECHTSSTAND, meta: meta(Q.bgb1831, Q.stgb239),
    kern: 'Bettgitter, Fixiergurte, Stecktische, abgeschlossene Türen oder ruhigstellende Medikamente können die Freiheit entziehen. Seit dem 01.01.2023 regelt § 1831 BGB die Genehmigung (zuvor § 1906 BGB).',
    normen: [
      { bez: '§ 1831 BGB', titel: 'Freiheitsentziehende Unterbringung und freiheitsentziehende Maßnahmen', url: gii('bgb/__1831.html') },
      { bez: '§ 239 StGB', titel: 'Freiheitsberaubung', url: gii('stgb/__239.html') }
    ],
    punkte: [
      'Einwilligungsfähige Personen entscheiden selbst – mit ihrer wirksamen Einwilligung liegt kein Freiheitsentzug vor.',
      'Bei Einwilligungsunfähigkeit braucht eine Betreuerin bzw. ein Betreuer oder eine bevollmächtigte Person die Genehmigung des Betreuungsgerichts, wenn in Krankenhaus, Heim oder ähnlicher Einrichtung über längere Zeit oder regelmäßig die Freiheit entzogen werden soll (§ 1831 Abs. 4 und 5).',
      'Ohne Genehmigung nur bei Gefahr im Verzug – die Genehmigung ist dann unverzüglich nachzuholen.',
      'Die Maßnahme ist zu beenden, sobald die Voraussetzungen entfallen.',
      'Rechtswidrige freiheitsentziehende Maßnahmen können als Freiheitsberaubung (§ 239 StGB) strafbar sein.'
    ],
    praxis: 'Alternativen zuerst prüfen (z. B. Niederflurbett, Sensormatte, Hüftschutz, Begleitung) – Ansätze wie der „Werdenfelser Weg“ zielen darauf, FEM zu vermeiden. Jede FEM genau dokumentieren: Art, Grund, Dauer, Genehmigung, Überwachung.',
    merke: 'Alte Lehrbücher nennen noch § 1906 BGB – seit der Betreuungsrechtsreform (in Kraft 01.01.2023) ist es § 1831 BGB.',
    check: { frage: 'Ein demenziell erkrankter, nicht einwilligungsfähiger Bewohner soll jede Nacht ein Bettgitter erhalten. Was ist nötig?', optionen: ['Die Unterschrift der Angehörigen genügt', 'Die Zustimmung der Betreuerin bzw. des Bevollmächtigten und die Genehmigung des Betreuungsgerichts', 'Eine Anordnung der Pflegedienstleitung', 'Nichts – Bettgitter sind Schutzmaßnahmen'], richtig: 1,
      erklaerung: 'Regelmäßige Freiheitsentziehung bei Einwilligungsunfähigkeit erfordert nach § 1831 Abs. 4 BGB eine betreuungsgerichtliche Genehmigung; Angehörige ohne Vollmacht oder Betreuung sind nicht entscheidungsbefugt.' }
  },
  {
    id: 'delegation', titel: 'Delegation, Anordnungs- und Durchführungsverantwortung', rechtsstand: RECHTSSTAND, meta: meta(Q.bgb823, Q.icare),
    kern: 'Ärztliche Tätigkeiten können an Pflegende delegiert werden. Dann tragen beide Seiten eine eigene Verantwortung.',
    normen: [
      { bez: '§ 630a BGB', titel: 'Behandlung nach anerkanntem fachlichem Standard', url: gii('bgb/__630a.html') },
      { bez: '§ 823 BGB', titel: 'Schadensersatzpflicht', url: gii('bgb/__823.html') }
    ],
    punkte: [
      'Anordnungsverantwortung (anordnende Person): Indikation, eindeutige und dokumentierte Anordnung, Auswahl einer qualifizierten Person.',
      'Durchführungsverantwortung (ausführende Person): fachgerechte Ausführung, Beobachtung, Rückmeldung bei Problemen.',
      'Übernahmeverantwortung: Wer eine Aufgabe übernimmt, obwohl er sie nicht beherrscht, handelt pflichtwidrig (Übernahmeverschulden). Fühlt man sich nicht befähigt, muss man das sagen und darf ablehnen.',
      'Die Grundsätze der Delegation sind überwiegend durch Rechtsprechung und Berufsrecht geprägt, nicht in einem einzelnen Paragraphen geregelt.'
    ],
    praxis: 'Mündliche Anordnungen nur im Ausnahmefall, dann wiederholen („read back“) und zeitnah schriftlich bestätigen lassen. Auszubildende führen delegierte Tätigkeiten nur unter Anleitung und Aufsicht aus.',
    check: { frage: 'Eine Auszubildende soll eine Tätigkeit ausführen, die sie noch nie geübt hat. Was ist richtig?', optionen: ['Ausführen – die Verantwortung liegt bei der Ärztin', 'Darauf hinweisen und die Tätigkeit ablehnen bzw. nur unter Anleitung ausführen', 'Heimlich im Internet nachlesen und dann ausführen', 'Eine Mitschülerin bitten'], richtig: 1,
      erklaerung: 'Wer übernimmt, ohne befähigt zu sein, trägt Übernahmeverantwortung. Ablehnen bzw. Anleitung einfordern schützt Patientin und Auszubildende.' }
  },
  {
    id: 'aufsicht', titel: 'Aufsichtspflicht', rechtsstand: RECHTSSTAND, meta: meta(Q.bgb832, Q.icare),
    kern: 'Wer kraft Gesetzes oder Vertrags die Aufsicht über eine Person führt, die wegen ihres Zustands der Beaufsichtigung bedarf, haftet für Schäden, die diese Person Dritten zufügt – es sei denn, die Aufsicht wurde ausreichend geführt.',
    normen: [{ bez: '§ 832 BGB', titel: 'Haftung des Aufsichtspflichtigen', url: gii('bgb/__832.html') }],
    punkte: [
      'Aufsichtspflicht kann sich z. B. aus dem Behandlungs- oder Heimvertrag ergeben (Kinder, Menschen mit Demenz, Menschen in akuten Krisen).',
      'Umfang richtet sich nach Alter, Zustand und Vorhersehbarkeit von Gefahren – keine lückenlose Überwachung, sondern angemessene.',
      'Aufsicht muss mit Selbstbestimmung und Freiheitsrechten abgewogen werden.'
    ],
    praxis: 'Risiken einschätzen, Maßnahmen planen und dokumentieren. Was zumutbar und angemessen war, wird im Schadensfall anhand der Dokumentation beurteilt.',
    check: { frage: 'Was bedeutet Aufsichtspflicht in einer Pflegeeinrichtung?', optionen: ['Lückenlose Überwachung rund um die Uhr', 'Angemessene, an Zustand und Risiko orientierte Aufsicht unter Wahrung der Selbstbestimmung', 'Freiheitsentziehende Maßnahmen bei jedem Risiko', 'Sie gilt nur für Kinder'], richtig: 1,
      erklaerung: 'Gefordert ist das Zumutbare und Angemessene; Freiheitsrechte setzen der Aufsicht Grenzen.' }
  },
  {
    id: 'haftung', titel: 'Haftung', rechtsstand: RECHTSSTAND, meta: meta(Q.bgb823, Q.bgb831, Q.stgb229),
    kern: 'Bei Fehlern kann eine Pflegeperson zivilrechtlich, strafrechtlich und arbeitsrechtlich zur Verantwortung gezogen werden.',
    normen: [
      { bez: '§ 823 BGB', titel: 'Schadensersatzpflicht', url: gii('bgb/__823.html') },
      { bez: '§ 831 BGB', titel: 'Haftung für den Verrichtungsgehilfen', url: gii('bgb/__831.html') },
      { bez: '§ 229 StGB', titel: 'Fahrlässige Körperverletzung', url: gii('stgb/__229.html') },
      { bez: '§ 323c StGB', titel: 'Unterlassene Hilfeleistung', url: gii('stgb/__323c.html') }
    ],
    punkte: [
      'Zivilrecht: Schadensersatz und Schmerzensgeld – gegenüber dem Träger (Vertrag) und ggf. persönlich (unerlaubte Handlung, § 823 BGB).',
      'Strafrecht: z. B. fahrlässige Körperverletzung (§ 229 StGB) – persönliche Verantwortung, keine Versicherung möglich.',
      'Arbeitsrecht: Abmahnung oder Kündigung; bei der Haftung gegenüber dem Arbeitgeber gelten nach der Rechtsprechung Erleichterungen je nach Grad des Verschuldens.',
      'Arbeitgeber haften für Verrichtungsgehilfen, wenn sie diese nicht sorgfältig ausgewählt oder überwacht haben (§ 831 BGB).'
    ],
    praxis: 'Schutz bieten: fachgerechtes Arbeiten, Kenntnis der Standards, Grenzen der eigenen Kompetenz, saubere Dokumentation – und Fehler offen melden (z. B. CIRS), statt sie zu verschweigen.',
    check: { frage: 'Welche Form der Haftung kann nicht durch eine Versicherung übernommen werden?', optionen: ['Zivilrechtliche Haftung', 'Strafrechtliche Verantwortung', 'Haftung des Trägers', 'Schmerzensgeld'], richtig: 1,
      erklaerung: 'Strafen treffen die Person selbst. Zivilrechtliche Ansprüche können über Betriebs- oder Berufshaftpflicht abgesichert sein.' }
  },
  {
    id: 'ethisch-entscheiden', titel: 'Ethische Entscheidungsfindung', rechtsstand: RECHTSSTAND, meta: meta(Q.steinkamp, Q.beauchamp, Q.bgb1827),
    kern: 'Wenn rechtlich mehrere Wege offen sind oder Werte kollidieren, helfen strukturierte ethische Fallbesprechungen – sie ersetzen aber keine rechtlich vorgeschriebenen Entscheidungen.',
    normen: [{ bez: '§ 1827 BGB', titel: 'Patientenverfügung', url: gii('bgb/__1827.html') }],
    punkte: [
      'Problem benennen: Wer hat welchen Konflikt?',
      'Fakten sammeln: medizinisch, pflegerisch, Wille der Person (Patientenverfügung, mutmaßlicher Wille), sozial.',
      'Bewerten: Prinzipien (Autonomie, Nichtschaden, Fürsorge, Gerechtigkeit) und Werte abwägen.',
      'Beschluss: Entscheidung, Verantwortlichkeiten und Überprüfung festlegen; dokumentieren.'
    ],
    praxis: 'Viele Kliniken und Einrichtungen haben Ethikkomitees oder Moderierende für ethische Fallbesprechungen (z. B. nach der Nimwegener Methode). Auch Auszubildende dürfen eine Fallbesprechung anregen.',
    check: { frage: 'Was steht bei einer ethischen Fallbesprechung am Anfang?', optionen: ['Der Beschluss', 'Die genaue Benennung des ethischen Problems', 'Die Abstimmung', 'Die Dokumentation'], richtig: 1,
      erklaerung: 'Erst wenn klar ist, welcher Konflikt besteht, lassen sich Fakten und Werte sinnvoll ordnen.' }
  },
  {
    id: 'arbeitsschutz', titel: 'Arbeitsschutz', rechtsstand: RECHTSSTAND, meta: meta(Q.arbschg, Q.biostoffv, Q.arbzg, Q.jarbschg, Q.muschg),
    kern: 'Arbeitgeber müssen Gefährdungen beurteilen und Schutzmaßnahmen treffen; Beschäftigte müssen die Maßnahmen befolgen und für ihre eigene Sicherheit sorgen.',
    normen: [
      { bez: '§ 5 ArbSchG', titel: 'Beurteilung der Arbeitsbedingungen', url: gii('arbschg/__5.html') },
      { bez: '§ 15 ArbSchG', titel: 'Pflichten der Beschäftigten', url: gii('arbschg/__15.html') },
      { bez: 'BioStoffV', titel: 'Biostoffverordnung (Infektionsgefährdung)', url: gii('biostoffv_2013/') },
      { bez: 'ArbZG', titel: 'Arbeitszeitgesetz', url: gii('arbzg/') }
    ],
    punkte: [
      'Gefährdungsbeurteilung: körperliche Belastung (Heben, Tragen), Infektionen, Gefahrstoffe, psychische Belastung, Schichtarbeit.',
      'Biologische Arbeitsstoffe: u. a. sichere Instrumente gegen Nadelstichverletzungen, persönliche Schutzausrüstung, Impfangebote.',
      'Besondere Schutzgesetze: Jugendarbeitsschutzgesetz (Auszubildende unter 18), Mutterschutzgesetz.',
      'Nadelstichverletzung: sofort Sofortmaßnahmen nach Hausstandard, melden (Durchgangsarzt bzw. Betriebsarzt), dokumentieren – sie ist ein Arbeitsunfall.'
    ],
    praxis: 'Rückengerechtes Arbeiten mit Hilfsmitteln (z. B. Lifter, Rutschbrett) ist auch Arbeitsschutz. Recapping (Kappe zurück auf die Kanüle) vermeiden.',
    check: { frage: 'Nach einer Nadelstichverletzung – was ist richtig?', optionen: ['Nichts melden, wenn keine Blutung', 'Sofortmaßnahmen nach Hausstandard, Meldung und Dokumentation als Arbeitsunfall', 'Nur ein Pflaster', 'Erst am Ende der Schicht entscheiden'], richtig: 1,
      erklaerung: 'Schnelles Handeln und Meldung sichern Gesundheit und Versicherungsschutz.' }
  }
]
