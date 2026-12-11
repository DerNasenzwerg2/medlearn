import type { Krankheit } from './types'
import { meta } from './quellen'
import { PU } from '../anatomie/pulse'
import { OR } from '../anatomie/organs'

const KEIN_GEHIRN = 'Das Gehirn ist im 3D-Atlas (BodyParts3D-Auswahl dieser App) nicht enthalten.'

export const NEUROLOGIE: Krankheit[] = [
  {
    id: 'schlaganfall',
    name: 'Schlaganfall',
    synonyme: ['Apoplex', 'Hirninfarkt', 'ischämischer Schlaganfall', 'Hirnblutung', 'TIA', 'transitorische ischämische Attacke', 'Insult'],
    fachbereich: 'neurologie',
    icd: 'I61, I63, I64, G45',
    kurz: 'Plötzliche Durchblutungsstörung oder Blutung im Gehirn mit neurologischen Ausfällen – „Time is brain“.',
    definition: [
      'Akut auftretende neurologische Ausfälle durch eine Durchblutungsstörung des Gehirns. Etwa 80–85 % sind ischämisch (Hirninfarkt durch Gefäßverschluss), etwa 15–20 % hämorrhagisch (Hirnblutung, Subarachnoidalblutung).',
      'Transitorische ischämische Attacke (TIA): vorübergehende Ausfälle ohne nachweisbaren Infarkt – ein ernstes Warnsignal für einen drohenden Schlaganfall.'
    ],
    aetiologie: [
      'Ischämisch: Embolie aus dem Herzen (v. a. bei Vorhofflimmern), Arteriosklerose der großen hirnversorgenden Arterien (z. B. Stenose der A. carotis interna), Verschluss kleiner Hirngefäße (Mikroangiopathie)',
      'Hämorrhagisch: Ruptur kleiner Gefäße bei Hypertonie, Gefäßfehlbildungen, Aneurysmen (Subarachnoidalblutung), Gerinnungshemmung'
    ],
    pathophysiologie: [
      'Nervenzellen haben kaum Energiereserven. Fällt die Durchblutung aus, sterben im Zentrum des Versorgungsgebietes rasch Zellen ab (Infarktkern). Um den Kern liegt die „Penumbra“: minderdurchblutetes, noch rettbares Gewebe.',
      'Ziel der Akuttherapie ist es, die Penumbra durch schnelle Wiedereröffnung des Gefäßes zu retten. Ausfälle entsprechen dem betroffenen Gebiet, z. B. Halbseitenlähmung der Gegenseite und Sprachstörung bei Infarkt der linken mittleren Hirnarterie.'
    ],
    risikofaktoren: [
      'Arterielle Hypertonie (wichtigster beeinflussbarer Faktor)',
      'Vorhofflimmern, Diabetes mellitus, Fettstoffwechselstörung, Rauchen',
      'Bewegungsmangel, Übergewicht, Alkohol',
      'Höheres Alter, frühere TIA oder Schlaganfall'
    ],
    symptome: [
      'Plötzliche Lähmung oder Gefühlsstörung einer Körperseite (Gesicht, Arm, Bein)',
      'Sprachstörung (Aphasie) oder verwaschene Sprache (Dysarthrie)',
      'Sehstörungen (Gesichtsfeldausfall, Doppelbilder), Schwindel, Gangunsicherheit',
      'Schluckstörung (Dysphagie), Bewusstseinsstörung',
      'Sehr heftiger, plötzlicher Kopfschmerz („Vernichtungskopfschmerz“) bei Subarachnoidalblutung'
    ],
    diagnostik: [
      'Erkennen mit dem FAST-Test: Face (Gesicht), Arms (Arme), Speech (Sprache), Time (Zeit – sofort 112)',
      'Zeitpunkt des Symptombeginns bzw. „zuletzt gesund gesehen“ dokumentieren',
      'Notfall-Bildgebung (CT oder MRT, mit Gefäßdarstellung) zur Unterscheidung Blutung/Infarkt',
      'Blutzucker (Hypoglykämie kann einen Schlaganfall vortäuschen), Gerinnung',
      'Ursachenabklärung: EKG/Langzeit-EKG, Ultraschall der Halsgefäße, Echokardiografie',
      'Schweregrad mit der NIH Stroke Scale (NIHSS)'
    ],
    differenzialdiagnosen: [
      'Hypoglykämie',
      'Epileptischer Anfall mit postiktaler Lähmung (Todd-Parese)',
      'Migräne mit Aura',
      'Hirntumor, Enzephalitis, Intoxikation'
    ],
    therapie: [
      'Behandlung auf einer Stroke Unit',
      'Ischämischer Schlaganfall: systemische Thrombolyse innerhalb des Zeitfensters (in der Regel bis 4,5 Stunden nach Beginn) und/oder mechanische Thrombektomie bei Verschluss großer Gefäße (je nach Bildgebung auch später)',
      'Hirnblutung: Blutdruck kontrolliert senken, Gerinnungshemmung aufheben, ggf. Operation',
      'Überwachung und Normalisierung von Blutdruck, Blutzucker, Temperatur und Sauerstoff',
      'Sekundärprävention: Thrombozytenaggregationshemmer bzw. Antikoagulation bei Vorhofflimmern, Blutdruck- und Lipidtherapie – ärztlich festgelegt',
      'Frühe Rehabilitation: Physio-, Ergotherapie, Logopädie'
    ],
    pflege: [
      'Neurologische Überwachung: Bewusstsein, Pupillen, Motorik, Sprache; Vitalzeichen, Blutzucker, Temperatur',
      'Schluckscreening vor der ersten oralen Gabe von Nahrung, Flüssigkeit oder Medikamenten – bis dahin nüchtern',
      'Positionierung und Mobilisation nach therapeutischem Konzept (z. B. Bobath), betroffene Seite schützen (Schulter!)',
      'Prophylaxen: Aspiration, Pneumonie, Dekubitus, Thrombose, Kontraktur, Sturz',
      'Kommunikation bei Aphasie: einfache Sätze, Ja/Nein-Fragen, Zeit lassen, Hilfsmittel',
      'Neglect berücksichtigen: Ansprache und Angebote (auch) von der betroffenen Seite nach Konzept',
      'Angehörige einbeziehen, Hilfsmittel- und Entlassungsplanung'
    ],
    komplikationen: [
      'Hirnödem mit Hirndrucksteigerung',
      'Einblutung in den Infarkt, erneuter Schlaganfall',
      'Aspirationspneumonie',
      'Dekubitus, Thrombose, Kontrakturen, schmerzhafte Schulter',
      'Depression nach Schlaganfall, epileptische Anfälle'
    ],
    warnzeichen: [
      'Jede plötzliche neurologische Ausfallerscheinung – sofort Notruf, Uhrzeit notieren',
      'Zunehmende Bewusstseinsstörung, Pupillendifferenz, Erbrechen, Kopfschmerz: Hirndruck – sofort Arzt',
      'Husten beim Essen oder Trinken, „gurgelnde“ Stimme: Aspiration',
      'Auch vollständig rückläufige Symptome (TIA) erfordern sofortige Abklärung'
    ],
    pruefung: [
      'FAST-Test und „Time is brain“',
      'Ischämisch (ca. 80–85 %) vs. hämorrhagisch – nur per Bildgebung unterscheidbar',
      'Lysefenster in der Regel 4,5 Stunden; Thrombektomie bei großen Gefäßverschlüssen',
      'Schluckscreening vor oraler Aufnahme',
      'Halbseitensymptomatik auf der Gegenseite der Hirnläsion'
    ],
    aktualitaet: 'Grundlage: S2e-Leitlinie Akuttherapie des ischämischen Schlaganfalls (DGN, AWMF 030-046, 2022, Gültigkeit verlängert). Zeitfenster und Auswahlkriterien entwickeln sich weiter – aktuelle Fassung prüfen. Stand Dezember 2026.',
    atlas: [
      { id: PU.carotisR, rolle: 'Gemeinsame Halsschlagader – Arteriosklerose an der Karotisgabel ist eine häufige Emboliequelle' },
      { id: OR.herz, rolle: 'Herz – Ursprung kardialer Embolien (z. B. bei Vorhofflimmern)' }
    ],
    atlasHinweis: KEIN_GEHIRN,
    fragen: [
      {
        frage: 'Wofür steht das „T“ im FAST-Test?',
        optionen: ['Temperatur', 'Time – sofort Notruf, Zeitpunkt notieren', 'Tonus', 'Thrombose'],
        richtig: 1,
        erklaerung: 'Jede Minute zählt. Der Zeitpunkt des Symptombeginns entscheidet über die Therapieoptionen.'
      },
      {
        frage: 'Warum wird bei Schlaganfallverdacht früh der Blutzucker gemessen?',
        optionen: ['Wegen der Lysetherapie-Dosis', 'Eine Hypoglykämie kann Schlaganfallsymptome vortäuschen', 'Weil jeder Schlaganfall Diabetes verursacht', 'Zur Bestimmung des Infarktalters'],
        richtig: 1,
        erklaerung: 'Unterzuckerung verursacht teils Lähmungen und Sprachstörungen. Sie ist schnell erkennbar und behandelbar.'
      },
      {
        frage: 'Was muss vor der ersten oralen Nahrungs- oder Medikamentengabe nach einem Schlaganfall erfolgen?',
        optionen: ['Röntgen-Thorax', 'Schluckscreening', 'Blutkultur', 'Langzeit-EKG'],
        richtig: 1,
        erklaerung: 'Schluckstörungen sind häufig. Ohne Screening droht Aspiration mit Pneumonie.'
      },
      {
        frage: 'Ein Patient hatte für 20 Minuten eine Sprachstörung, jetzt ist alles wieder normal. Wie ist zu handeln?',
        optionen: ['Abwarten, da Symptome verschwunden sind', 'Sofortige ärztliche Abklärung, da TIA ein Warnsignal ist', 'Nur am nächsten Tag den Hausarzt informieren', 'Schmerzmittel geben'],
        richtig: 1,
        erklaerung: 'Nach einer TIA ist das Schlaganfallrisiko in den folgenden Tagen deutlich erhöht – sie ist ein Notfall.'
      },
      {
        frage: 'Ein Infarkt in der linken Hirnhälfte führt typischerweise zu …',
        optionen: ['Lähmung der linken Körperseite', 'Lähmung der rechten Körperseite, oft mit Sprachstörung', 'Beidseitiger Beinlähmung', 'Ausschließlich Kopfschmerzen'],
        richtig: 1,
        erklaerung: 'Die Pyramidenbahn kreuzt zur Gegenseite. Bei den meisten Menschen liegt das Sprachzentrum links.'
      }
    ],
    meta: meta('s2eStroke', 'thiemesPflege')
  },
  {
    id: 'parkinson',
    name: 'Parkinson-Krankheit',
    synonyme: ['Morbus Parkinson', 'idiopathisches Parkinson-Syndrom', 'Schüttellähmung', 'Parkinson-Syndrom'],
    fachbereich: 'neurologie',
    icd: 'G20',
    kurz: 'Fortschreitende Erkrankung durch Untergang dopaminerger Nervenzellen: Bewegungsarmut, Steifigkeit, Zittern.',
    definition: [
      'Langsam fortschreitende neurodegenerative Erkrankung, bei der vor allem dopaminproduzierende Nervenzellen in der Substantia nigra des Mittelhirns zugrunde gehen.',
      'Kernmerkmal ist die Bewegungsverlangsamung (Bradykinese) zusammen mit Rigor und/oder Ruhetremor.'
    ],
    aetiologie: [
      'Ursache weitgehend unbekannt (idiopathisch); Ablagerungen des Eiweißes Alpha-Synuclein (Lewy-Körperchen)',
      'Selten genetisch bedingt',
      'Abzugrenzen: sekundäre Parkinson-Syndrome z. B. durch Neuroleptika oder Durchblutungsstörungen, atypische Parkinson-Syndrome'
    ],
    pathophysiologie: [
      'Dopaminmangel im Striatum stört die Regelkreise der Basalganglien, die Bewegungen anstoßen und fein abstimmen. Es überwiegen hemmende Signale – Bewegungen werden kleiner und langsamer.',
      'Beschwerden treten meist erst auf, wenn ein großer Teil der dopaminergen Zellen verloren ist. Nicht-motorische Symptome (z. B. Riechstörung, Schlafstörungen) können Jahre vorausgehen.'
    ],
    risikofaktoren: [
      'Höheres Lebensalter',
      'Männliches Geschlecht (etwas häufiger)',
      'Familiäre Belastung',
      'Diskutiert: Exposition gegenüber bestimmten Pestiziden'
    ],
    symptome: [
      'Bradykinese/Akinese: verlangsamte, kleine Bewegungen, kleinschrittiger Gang, Starthemmung, „Freezing“',
      'Rigor: Muskelsteifigkeit, Zahnradphänomen',
      'Ruhetremor (oft einseitig beginnend, „Pillendrehen“)',
      'Posturale Instabilität: Gleichgewichtsstörung, Sturzneigung (später im Verlauf)',
      'Maskengesicht (Hypomimie), leise monotone Sprache, kleine Schrift (Mikrografie)',
      'Nicht-motorisch: Riechstörung, Obstipation, Blasenstörung, Schlafstörung, Depression, Demenz im Verlauf'
    ],
    diagnostik: [
      'Klinische Diagnose durch neurologische Untersuchung',
      'Ansprechen auf dopaminerge Medikamente unterstützt die Diagnose',
      'Bildgebung zum Ausschluss anderer Ursachen; nuklearmedizinische Verfahren (z. B. DaT-Scan) in unklaren Fällen'
    ],
    differenzialdiagnosen: [
      'Essenzieller Tremor (Haltetremor, kein Ruhetremor)',
      'Medikamentös induziertes Parkinson-Syndrom (z. B. Neuroleptika, Metoclopramid)',
      'Atypische Parkinson-Syndrome, vaskuläres Parkinson-Syndrom',
      'Normaldruckhydrozephalus'
    ],
    therapie: [
      'Medikamentös: Ersatz bzw. Verstärkung der Dopaminwirkung (z. B. Levodopa, Dopaminagonisten, MAO-B-Hemmer) – Auswahl und Zeiten legt der Arzt fest',
      'Aktivierende Therapien: Physiotherapie, Ergotherapie, Logopädie',
      'Fortgeschritten: Pumpentherapien, tiefe Hirnstimulation',
      'Behandlung nicht-motorischer Symptome (Obstipation, Depression, Schlaf)'
    ],
    pflege: [
      'Medikamente pünktlich zu den festgelegten Zeiten geben – Verspätung verschlechtert die Beweglichkeit deutlich; Abstand zu eiweißreichen Mahlzeiten nach Anordnung beachten',
      'Sturzprophylaxe: Hilfsmittel, sichere Umgebung, rhythmische Hilfen bei Freezing (Zählen, Musik, Linien am Boden)',
      'Zeit lassen, Selbstständigkeit fördern, nicht drängen (Stress verstärkt Symptome)',
      'Schluckstörungen beachten (Aspirationsgefahr), Ernährung und Gewicht kontrollieren',
      'Obstipationsprophylaxe, Kontinenzförderung',
      'Bei Operation/Nüchternheit: Parkinsonmedikation nicht einfach pausieren – ärztlich klären'
    ],
    komplikationen: [
      'Stürze mit Frakturen',
      'Aspirationspneumonie',
      'Wirkungsschwankungen und Überbewegungen (Dyskinesien) unter Langzeittherapie',
      'Psychose, Halluzinationen, Demenz, Depression',
      'Akinetische Krise (lebensbedrohliche Bewegungsunfähigkeit, z. B. bei abruptem Absetzen der Medikamente)'
    ],
    warnzeichen: [
      'Plötzlich fast völlige Bewegungsunfähigkeit, Schluckunfähigkeit, Fieber: akinetische Krise – Notfall',
      'Verwirrtheit oder Halluzinationen (Medikamentennebenwirkung, Infekt)',
      'Husten beim Essen, Gewichtsverlust'
    ],
    pruefung: [
      'Kardinalsymptome: Bradykinese/Akinese, Rigor, Ruhetremor, posturale Instabilität',
      'Ursache: Dopaminmangel durch Untergang von Zellen der Substantia nigra',
      'Pünktliche Medikamentengabe',
      'Sturz- und Aspirationsprophylaxe',
      'Akinetische Krise als Notfall'
    ],
    aktualitaet: 'Grundlage: S2k-Leitlinie Parkinson-Krankheit (DGN, AWMF 030-010, 2023). Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: KEIN_GEHIRN,
    fragen: [
      {
        frage: 'Welche Symptomkombination ist typisch für die Parkinson-Krankheit?',
        optionen: ['Fieber, Nackensteife, Lichtscheu', 'Bradykinese, Rigor, Ruhetremor', 'Lähmung einer Körperseite, Sprachstörung', 'Haltetremor, der sich durch Alkohol bessert'],
        richtig: 1,
        erklaerung: 'Bewegungsverlangsamung mit Rigor und/oder Ruhetremor kennzeichnet das Parkinson-Syndrom. Ein Haltetremor, der sich unter Alkohol bessert, spricht für einen essenziellen Tremor.'
      },
      {
        frage: 'Warum ist die pünktliche Medikamentengabe bei Parkinson besonders wichtig?',
        optionen: ['Wegen Abhängigkeitsgefahr', 'Weil Verzögerungen schnell zu Unbeweglichkeit führen', 'Weil die Medikamente sonst ablaufen', 'Weil sonst Fieber entsteht'],
        richtig: 1,
        erklaerung: 'Der Dopaminspiegel schwankt stark. Schon kurze Verspätungen können Beweglichkeit und Schlucken deutlich verschlechtern.'
      },
      {
        frage: 'Was hilft Menschen mit Parkinson bei „Freezing“ (Einfrieren beim Gehen)?',
        optionen: ['Am Arm ziehen und drängen', 'Rhythmische oder visuelle Hinweisreize wie Zählen oder Linien am Boden', 'Sofort hinsetzen und Bettruhe', 'Kalte Getränke'],
        richtig: 1,
        erklaerung: 'Äußere Taktgeber helfen, Bewegungen neu zu starten. Drängen erhöht Stress und Sturzgefahr.'
      }
    ],
    meta: meta('s2kParkinson', 'thiemesPflege')
  },
  {
    id: 'epilepsie',
    name: 'Epilepsie',
    synonyme: ['epileptischer Anfall', 'Krampfanfall', 'Status epilepticus', 'Grand Mal', 'tonisch-klonischer Anfall', 'fokaler Anfall'],
    fachbereich: 'neurologie',
    icd: 'G40, G41',
    kurz: 'Neigung zu wiederkehrenden, nicht provozierten epileptischen Anfällen durch übermäßige Entladung von Nervenzellen.',
    definition: [
      'Ein epileptischer Anfall ist ein vorübergehendes Auftreten von Symptomen durch übermäßige, synchrone Aktivität von Nervenzellen im Gehirn.',
      'Epilepsie liegt vor bei mindestens zwei nicht provozierten Anfällen im Abstand von mehr als 24 Stunden – oder bei einem Anfall und hohem Wiederholungsrisiko bzw. einem Epilepsiesyndrom (ILAE).',
      'Status epilepticus: Anfall, der zu lange dauert (beim tonisch-klonischen Anfall ab 5 Minuten) oder Anfallsserie ohne zwischenzeitliche Erholung.'
    ],
    aetiologie: [
      'Strukturell: Narben nach Schlaganfall, Hirnverletzung, Tumor, Fehlbildungen',
      'Genetisch, infektiös (Enzephalitis), metabolisch, immunologisch, unbekannt',
      'Provozierte (akut symptomatische) Anfälle: Hypoglykämie, Elektrolytstörungen, Alkoholentzug, Fieber bei Kleinkindern, Schlafentzug, bestimmte Medikamente'
    ],
    pathophysiologie: [
      'Normalerweise sind erregende und hemmende Signale im Gehirn im Gleichgewicht. Im Anfall überwiegt die Erregung – Nervenzellverbände entladen sich gleichzeitig.',
      'Fokaler Anfall: Beginn in einem umschriebenen Netzwerk einer Hirnhälfte, Bewusstsein erhalten oder gestört. Generalisierter Anfall: von Beginn an beide Hirnhälften betroffen. Ein fokaler Anfall kann sich zu einem bilateral tonisch-klonischen ausbreiten.'
    ],
    risikofaktoren: [
      'Hirnschädigung (Schlaganfall, Trauma, Tumor, Infektion)',
      'Familiäre Belastung',
      'Auslöser bei bekannter Epilepsie: Schlafmangel, Alkohol, unregelmäßige Medikamenteneinnahme, Flackerlicht (bei manchen Formen)'
    ],
    symptome: [
      'Tonisch-klonischer Anfall: Bewusstseinsverlust, Sturz, Verkrampfung (tonisch), dann rhythmische Zuckungen (klonisch), evtl. Zungenbiss (seitlich), Einnässen; danach Nachschlaf und Verwirrtheit',
      'Fokale Anfälle: z. B. Zuckungen einer Hand, Missempfindungen, Aura (Geruch, Übelkeit), Nesteln, Schmatzen, starrer Blick',
      'Absencen: kurze Bewusstseinspausen ohne Sturz (v. a. bei Kindern)'
    ],
    diagnostik: [
      'Genaue Anfallsbeschreibung durch Augenzeugen (Dauer, Ablauf, Augen offen/geschlossen, Seitenbetonung) – oft entscheidend',
      'EEG (Elektroenzephalografie)',
      'MRT des Kopfes',
      'Labor: Blutzucker, Elektrolyte, ggf. Medikamentenspiegel, Ausschluss provozierender Ursachen'
    ],
    differenzialdiagnosen: [
      'Synkope (kurze Ohnmacht, oft mit wenigen Zuckungen – „konvulsive Synkope“)',
      'Psychogene nicht-epileptische Anfälle (dissoziative Anfälle)',
      'Hypoglykämie, TIA, Migräne',
      'Herzrhythmusstörungen'
    ],
    therapie: [
      'Anfallssuppressive Medikamente, Auswahl nach Anfallsform und Lebenssituation – ärztliche Entscheidung',
      'Vermeidung von Auslösern, regelmäßiger Schlaf',
      'Pharmakoresistente Epilepsie: Abklärung in Epilepsiezentren (z. B. Epilepsiechirurgie, Stimulationsverfahren)',
      'Status epilepticus: Notfall – rasche Anfallsunterbrechung mit Benzodiazepinen nach Notfallplan/Anordnung, danach weitere Stufen'
    ],
    pflege: [
      'Im Anfall: Ruhe bewahren, Uhrzeit notieren, Verletzungen verhindern (Gegenstände entfernen, Kopf polstern), nicht festhalten, nichts in den Mund schieben',
      'Nach dem Anfall: stabile Seitenlage, Atemwege frei, Vitalzeichen und Bewusstsein kontrollieren, bei Patienten bleiben',
      'Bei Anfall über 5 Minuten oder Serie: Notruf bzw. Arzt, Notfallmedikation nach Anordnung vorbereiten',
      'Genaue Anfallsdokumentation (Dauer, Ablauf, Auffälligkeiten danach)',
      'Beratung: regelmäßige Medikamenteneinnahme, Schlaf, Alkohol, Fahrtauglichkeit, Baden und Schwimmen nur unter Aufsicht'
    ],
    komplikationen: [
      'Status epilepticus',
      'Verletzungen, Zungenbiss, Aspiration',
      'Plötzlicher unerwarteter Tod bei Epilepsie (SUDEP), selten',
      'Psychosoziale Folgen (Stigma, Fahrverbot, Arbeit)'
    ],
    warnzeichen: [
      'Anfall länger als 5 Minuten oder mehrere Anfälle ohne Wiedererlangen des Bewusstseins: Status epilepticus',
      'Ausbleibendes Aufwachen, Atemstörung, Zyanose nach dem Anfall',
      'Erster Anfall im Leben, Anfall mit Fieber und Nackensteife, nach Kopfverletzung'
    ],
    pruefung: [
      'Definition Epilepsie (zwei unprovozierte Anfälle im Abstand von mehr als 24 Stunden)',
      'Status epilepticus ab 5 Minuten (tonisch-klonisch)',
      'Erste Hilfe: schützen, nicht festhalten, nichts in den Mund, Zeit messen, danach Seitenlage',
      'Fokal vs. generalisiert',
      'Abgrenzung zur Synkope'
    ],
    aktualitaet: 'Grundlage: S2k-Leitlinie Erster epileptischer Anfall und Epilepsien im Erwachsenenalter (DGN, AWMF 030-041, 2023), ILAE-Definitionen. Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: KEIN_GEHIRN,
    fragen: [
      {
        frage: 'Ab welcher Dauer eines tonisch-klonischen Anfalls spricht man von einem Status epilepticus?',
        optionen: ['Ab 30 Sekunden', 'Ab 5 Minuten', 'Ab 30 Minuten', 'Ab einer Stunde'],
        richtig: 1,
        erklaerung: 'Nach 5 Minuten ist ein spontanes Ende unwahrscheinlich – die Behandlung muss beginnen.'
      },
      {
        frage: 'Was ist während eines Grand-Mal-Anfalls richtig?',
        optionen: ['Einen Beißkeil zwischen die Zähne schieben', 'Den Patienten festhalten', 'Verletzungen verhindern, Zeit messen, nicht festhalten', 'Kaltes Wasser ins Gesicht schütten'],
        richtig: 2,
        erklaerung: 'Gegenstände im Mund und Festhalten führen zu Verletzungen. Wichtig sind Schutz, Beobachtung und Zeitmessung.'
      },
      {
        frage: 'Welche Position ist nach dem Anfall bei ausreichender Atmung, aber getrübtem Bewusstsein angezeigt?',
        optionen: ['Rückenlage mit erhöhten Beinen', 'Stabile Seitenlage', 'Sitzende Position', 'Bauchlage'],
        richtig: 1,
        erklaerung: 'Die Seitenlage hält die Atemwege frei und schützt vor Aspiration.'
      }
    ],
    meta: meta('s2kEpilepsie', 'thiemesPflege')
  }
]
