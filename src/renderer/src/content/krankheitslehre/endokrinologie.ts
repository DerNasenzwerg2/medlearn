import type { Krankheit } from './types'
import { meta } from './quellen'
import { OR } from '../anatomie/organs'
import { PU } from '../anatomie/pulse'

const KEIN_PANKREAS = 'Die Bauchspeicheldrüse ist im 3D-Atlas nicht enthalten. Gezeigt werden Folgeorgane.'
const KEINE_SD = 'Die Schilddrüse ist im 3D-Atlas nicht enthalten.'

export const ENDOKRINOLOGIE: Krankheit[] = [
  {
    id: 'diabetes-typ-1',
    name: 'Diabetes mellitus Typ 1',
    synonyme: ['Typ-1-Diabetes', 'insulinabhängiger Diabetes', 'Ketoazidose', 'DKA', 'Hypoglykämie'],
    fachbereich: 'endokrinologie',
    icd: 'E10',
    kurz: 'Autoimmune Zerstörung der insulinbildenden Betazellen – absoluter Insulinmangel, lebenslange Insulintherapie.',
    definition: [
      'Chronische Stoffwechselerkrankung, bei der das Immunsystem die insulinproduzierenden Betazellen der Bauchspeicheldrüse zerstört. Es entsteht ein absoluter Insulinmangel.',
      'Manifestation meist im Kindes-, Jugend- oder jungen Erwachsenenalter, aber in jedem Alter möglich (z. B. LADA bei Erwachsenen).'
    ],
    aetiologie: [
      'Autoimmunprozess bei genetischer Veranlagung, nachweisbar durch Autoantikörper (z. B. gegen GAD, IA-2, Insulin)',
      'Auslösende Umweltfaktoren werden diskutiert (z. B. Virusinfektionen)'
    ],
    pathophysiologie: [
      'Ohne Insulin kann Glukose kaum in Muskel- und Fettzellen aufgenommen werden; die Leber setzt zusätzlich Glukose frei – der Blutzucker steigt. Über die Niere geht Glukose mit viel Wasser verloren (osmotische Diurese).',
      'Der Körper baut stattdessen Fett ab. In der Leber entstehen Ketonkörper, die das Blut übersäuern: diabetische Ketoazidose.'
    ],
    risikofaktoren: [
      'Familiäre Belastung',
      'Andere Autoimmunerkrankungen (z. B. Hashimoto-Thyreoiditis, Zöliakie)'
    ],
    symptome: [
      'Starker Durst (Polydipsie), häufiges Wasserlassen (Polyurie), auch nächtliches Einnässen bei Kindern',
      'Gewichtsverlust trotz Appetit, Müdigkeit, Leistungsschwäche',
      'Ketoazidose: Übelkeit, Erbrechen, Bauchschmerzen, Azetongeruch der Atemluft, tiefe Atmung (Kussmaul-Atmung), Bewusstseinsstörung'
    ],
    diagnostik: [
      'Blutzucker, HbA1c (Langzeitwert), ggf. oraler Glukosetoleranztest',
      'Autoantikörper zur Abgrenzung vom Typ-2-Diabetes; C-Peptid (Eigeninsulinproduktion)',
      'Bei Verdacht auf Ketoazidose: Ketone in Blut oder Urin, Blutgasanalyse, Elektrolyte'
    ],
    differenzialdiagnosen: [
      'Typ-2-Diabetes',
      'Andere Diabetesformen (z. B. MODY, Pankreaserkrankung)',
      'Gastroenteritis (bei Ketoazidose mit Bauchschmerzen und Erbrechen)'
    ],
    therapie: [
      'Lebenslange Insulintherapie – heute meist als intensivierte Insulintherapie (Basis-Bolus) oder mit Insulinpumpe, zunehmend mit automatisierter Insulinabgabe (AID-Systeme)',
      'Kontinuierliche Glukosemessung (CGM) oder Blutzuckerselbstmessung',
      'Strukturierte Schulung: Kohlenhydrate einschätzen, Insulin anpassen, Sport, Krankheitstage',
      'Ketoazidose: Intensivbehandlung mit Flüssigkeit, Insulin und Kaliumausgleich unter engmaschiger Kontrolle'
    ],
    pflege: [
      'Blutzuckermessung korrekt durchführen und dokumentieren, CGM-Werte beurteilen',
      'Insulin nach Anordnung und Schema, Spritzstellen wechseln (Lipohypertrophie vermeiden), Spritz-Ess-Abstand beachten',
      'Hypoglykämie erkennen und nach Standard sofort behandeln (schnell wirksame Kohlenhydrate bzw. ärztliche Notfallmaßnahme bei Bewusstlosigkeit)',
      'Bei Nüchternheit, Erbrechen, Infekt: Insulin niemals einfach weglassen – ärztliche Rücksprache, häufiger messen, Ketone prüfen',
      'Fußinspektion und -pflege, Hautpflege',
      'Schulung und Stärkung des Selbstmanagements, auch der Eltern bei Kindern'
    ],
    komplikationen: [
      'Akut: Hypoglykämie, diabetische Ketoazidose',
      'Mikrovaskulär: Retinopathie, Nephropathie, Neuropathie',
      'Makrovaskulär: KHK, Schlaganfall, pAVK',
      'Diabetisches Fußsyndrom'
    ],
    warnzeichen: [
      'Zittern, Schwitzen, Heißhunger, Unruhe, Verwirrtheit, Bewusstlosigkeit: Hypoglykämie – sofort handeln',
      'Erbrechen, Bauchschmerzen, Azetongeruch, tiefe Atmung, Schläfrigkeit: Ketoazidose – Notfall',
      'Unbemerkte Hypoglykämien (Wahrnehmungsstörung) melden'
    ],
    pruefung: [
      'Typ 1: absoluter Insulinmangel durch Autoimmunprozess',
      'Ketoazidose mit Kussmaul-Atmung und Azetongeruch',
      'Hypoglykämiezeichen und Erstmaßnahmen',
      'Insulin bei Krankheit nicht weglassen',
      'Spritzstellenwechsel'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie Therapie des Typ-1-Diabetes (DDG, AWMF 057-013). Technik (AID, CGM) entwickelt sich rasch. Stand Dezember 2026.',
    atlas: [
      { id: OR.niereR, rolle: 'Niere – Folgeorgan (diabetische Nephropathie)' },
      { id: OR.niereL, rolle: 'Niere – Folgeorgan (diabetische Nephropathie)' },
      { id: PU.dorsPedisR, rolle: 'Fußrückenarterie – Pulstastung bei Kontrolle des diabetischen Fußes' }
    ],
    atlasHinweis: KEIN_PANKREAS,
    fragen: [
      {
        frage: 'Welche Ursache liegt dem Typ-1-Diabetes zugrunde?',
        optionen: ['Insulinresistenz durch Übergewicht', 'Autoimmune Zerstörung der Betazellen', 'Zu hohe Zuckerzufuhr in der Kindheit', 'Schilddrüsenüberfunktion'],
        richtig: 1,
        erklaerung: 'Autoantikörper und Immunzellen zerstören die Betazellen – es entsteht ein absoluter Insulinmangel.'
      },
      {
        frage: 'Welches Zeichen passt zu einer diabetischen Ketoazidose?',
        optionen: ['Flache, langsame Atmung', 'Tiefe Kussmaul-Atmung und Azetongeruch', 'Kaltschweißigkeit und Heißhunger', 'Bradykardie und Hypertonie'],
        richtig: 1,
        erklaerung: 'Der Körper versucht, die Säure über vertiefte Atmung als CO₂ abzuatmen. Ketonkörper riechen nach Azeton bzw. Obst.'
      },
      {
        frage: 'Ein Jugendlicher mit Typ-1-Diabetes hat Fieber und isst kaum. Was ist richtig?',
        optionen: ['Insulin komplett weglassen', 'Insulin nicht einfach weglassen, häufiger messen, Ketone prüfen, ärztliche Rücksprache', 'Nur Wasser trinken lassen und abwarten', 'Doppelte Insulinmenge spritzen'],
        richtig: 1,
        erklaerung: 'Bei Infekten steigt der Insulinbedarf oft sogar. Ohne Insulin droht eine Ketoazidose.'
      },
      {
        frage: 'Welche Symptome sprechen für eine Hypoglykämie?',
        optionen: ['Durst und Polyurie', 'Zittern, Schwitzen, Heißhunger, Verwirrtheit', 'Trockene, warme Haut', 'Langsame, tiefe Atmung'],
        richtig: 1,
        erklaerung: 'Die Gegenregulation (Adrenalin) verursacht Zittern, Schwitzen und Herzklopfen; Zuckermangel im Gehirn führt zu Verwirrtheit bis Bewusstlosigkeit.'
      }
    ],
    meta: meta('s3Dm1', 'thiemesPflege')
  },
  {
    id: 'diabetes-typ-2',
    name: 'Diabetes mellitus Typ 2',
    synonyme: ['Typ-2-Diabetes', 'Altersdiabetes', 'Zuckerkrankheit', 'diabetisches Fußsyndrom', 'hyperosmolares Koma'],
    fachbereich: 'endokrinologie',
    icd: 'E11',
    kurz: 'Häufigste Diabetesform: Insulinresistenz mit nachlassender Insulinsekretion, eng verbunden mit Übergewicht und Bewegungsmangel.',
    definition: [
      'Chronische Stoffwechselerkrankung mit erhöhtem Blutzucker aufgrund einer verminderten Insulinwirkung (Insulinresistenz) und einer zunehmend gestörten Insulinsekretion.',
      'Diagnosekriterien u. a.: HbA1c ab 6,5 %, Nüchternglukose ab 126 mg/dl (7,0 mmol/l) oder Gelegenheitsglukose ab 200 mg/dl mit Symptomen (siehe NVL).'
    ],
    aetiologie: [
      'Genetische Veranlagung in Kombination mit Lebensstil: Übergewicht (v. a. Bauchfett), Bewegungsmangel, energiereiche Ernährung',
      'Teil des metabolischen Syndroms (mit Hypertonie, Fettstoffwechselstörung, Bauchfett)'
    ],
    pathophysiologie: [
      'Muskel-, Fett- und Leberzellen sprechen schlechter auf Insulin an. Die Betazellen bilden zunächst mehr Insulin, erschöpfen sich aber mit der Zeit.',
      'Dauerhaft erhöhter Blutzucker schädigt kleine und große Gefäße sowie Nerven.'
    ],
    risikofaktoren: [
      'Übergewicht, Bewegungsmangel',
      'Familiäre Belastung, höheres Alter',
      'Schwangerschaftsdiabetes in der Vorgeschichte',
      'Rauchen, bestimmte Medikamente (z. B. Kortikosteroide)'
    ],
    symptome: [
      'Oft lange symptomarm – Diagnose häufig als Zufallsbefund oder erst bei Folgeschäden',
      'Durst, vermehrtes Wasserlassen, Müdigkeit',
      'Infektanfälligkeit (Haut, Harnwege), schlechte Wundheilung, Juckreiz',
      'Missempfindungen in den Füßen (Neuropathie), Sehstörungen'
    ],
    diagnostik: [
      'HbA1c, Nüchternglukose, ggf. oraler Glukosetoleranztest',
      'Untersuchung auf Folgeerkrankungen: Augenhintergrund, Urin-Albumin, Nierenfunktion, Fußuntersuchung (Neuropathie, Pulse), Blutdruck, Blutfette'
    ],
    differenzialdiagnosen: [
      'Typ-1-Diabetes (auch im Erwachsenenalter, z. B. LADA)',
      'Sekundäre Diabetesformen (Pankreaserkrankungen, Kortikosteroide, Cushing-Syndrom)'
    ],
    therapie: [
      'Basis: Lebensstil – Ernährung, Bewegung, Gewichtsreduktion, Rauchstopp, Schulung',
      'Medikamente nach individuellen Zielen und Begleiterkrankungen (z. B. Metformin, SGLT2-Hemmer, GLP-1-Rezeptoragonisten, später ggf. Insulin) – ärztliche Entscheidung',
      'Individuelle HbA1c-Zielkorridore, die gemeinsam mit den Betroffenen vereinbart werden',
      'Behandlung von Blutdruck und Blutfetten, Vorsorgeuntersuchungen'
    ],
    pflege: [
      'Blutzucker messen und dokumentieren, Hypo- und Hyperglykämiezeichen kennen',
      'Fußpflege und tägliche Fußinspektion (Druckstellen, Verletzungen, Nagelpflege mit Feile statt Schere), passendes Schuhwerk',
      'Beratung zu Ernährung und Bewegung, Unterstützung der Selbstmanagementkompetenz',
      'Haut- und Wundbeobachtung, Infektionsprophylaxe',
      'Medikamente: z. B. bei Kontrastmittelgabe, Operation oder akuter Erkrankung Rücksprache zur Anpassung (ärztliche Aufgabe)'
    ],
    komplikationen: [
      'Hypoglykämie (unter Insulin und Sulfonylharnstoffen)',
      'Hyperosmolares hyperglykämisches Syndrom (Exsikkose, Bewusstseinsstörung, besonders bei älteren Menschen)',
      'Makroangiopathie: Herzinfarkt, Schlaganfall, pAVK',
      'Mikroangiopathie: Retinopathie, Nephropathie; Neuropathie',
      'Diabetisches Fußsyndrom bis zur Amputation'
    ],
    warnzeichen: [
      'Hypoglykämiezeichen – sofort handeln',
      'Starke Exsikkose, Verwirrtheit, sehr hohe Blutzuckerwerte: hyperosmolare Entgleisung',
      'Neue Wunde, Rötung oder Schwellung am Fuß – auch schmerzlos – sofort ärztlich vorstellen',
      'Brustschmerz kann bei Neuropathie fehlen (stummer Infarkt)'
    ],
    pruefung: [
      'Typ 2: Insulinresistenz + nachlassende Sekretion; Lebensstil als Basistherapie',
      'Diagnosekriterien (HbA1c ab 6,5 %)',
      'Mikro- und makrovaskuläre Folgeschäden',
      'Diabetisches Fußsyndrom: Inspektion, Schuhe, keine scharfen Instrumente',
      'Stummer Herzinfarkt bei Neuropathie'
    ],
    aktualitaet: 'Grundlage: NVL Typ-2-Diabetes, 3. Auflage 2023. Medikamentöse Empfehlungen werden fortlaufend angepasst. Stand Dezember 2026.',
    atlas: [
      { id: OR.niereR, rolle: 'Niere – Folgeorgan (diabetische Nephropathie)' },
      { id: OR.niereL, rolle: 'Niere – Folgeorgan (diabetische Nephropathie)' },
      { id: OR.herz, rolle: 'Herz – Folgeorgan (KHK, Herzinfarkt)' },
      { id: PU.dorsPedisR, rolle: 'Fußrückenarterie – Pulse prüfen beim diabetischen Fuß (pAVK)' },
      { id: PU.tibPostR, rolle: 'Hintere Schienbeinarterie – Pulse prüfen beim diabetischen Fuß' }
    ],
    atlasHinweis: KEIN_PANKREAS,
    fragen: [
      {
        frage: 'Welche Maßnahme ist die Basis jeder Therapie des Typ-2-Diabetes?',
        optionen: ['Sofortige Insulintherapie', 'Lebensstiländerung mit Ernährung, Bewegung und Schulung', 'Operation', 'Strikte Bettruhe'],
        richtig: 1,
        erklaerung: 'Bewegung, Ernährung und Gewichtsreduktion verbessern die Insulinempfindlichkeit und bilden die Grundlage.'
      },
      {
        frage: 'Warum ist die tägliche Fußinspektion bei Diabetes so wichtig?',
        optionen: ['Wegen Fußpilz', 'Weil Verletzungen durch die Neuropathie oft nicht bemerkt werden', 'Weil Diabetes Plattfüße verursacht', 'Wegen der Insulininjektion'],
        richtig: 1,
        erklaerung: 'Bei gestörter Schmerzwahrnehmung und Durchblutung entstehen unbemerkt Wunden, die schlecht heilen.'
      },
      {
        frage: 'Ab welchem HbA1c-Wert kann laut NVL ein Diabetes diagnostiziert werden?',
        optionen: ['Ab 5,0 %', 'Ab 5,7 %', 'Ab 6,5 %', 'Ab 9,0 %'],
        richtig: 2,
        erklaerung: 'Ein HbA1c ab 6,5 % gilt als diagnostisch; Werte darunter schließen einen Diabetes aber nicht sicher aus.'
      }
    ],
    meta: meta('nvlDm2', 'thiemesPflege')
  },
  {
    id: 'hyperthyreose',
    name: 'Hyperthyreose',
    synonyme: ['Schilddrüsenüberfunktion', 'Morbus Basedow', 'Graves', 'Schilddrüsenautonomie', 'thyreotoxische Krise'],
    fachbereich: 'endokrinologie',
    icd: 'E05',
    kurz: 'Überfunktion der Schilddrüse mit zu viel Schilddrüsenhormon – der Stoffwechsel läuft „auf Hochtouren“.',
    definition: [
      'Erhöhte Bildung und Freisetzung von Schilddrüsenhormonen (T3, T4) mit beschleunigtem Stoffwechsel.',
      'Laborchemisch: TSH erniedrigt, freie Schilddrüsenhormone erhöht (manifeste Hyperthyreose) oder noch normal (latente Hyperthyreose).'
    ],
    aetiologie: [
      'Morbus Basedow: Autoimmunerkrankung, Antikörper (TRAK) stimulieren den TSH-Rezeptor',
      'Schilddrüsenautonomie: Knoten, die unabhängig von TSH Hormone bilden (häufig in Jodmangelgebieten, bei älteren Menschen)',
      'Seltener: Schilddrüsenentzündung, übermäßige Hormoneinnahme',
      'Auslöser einer Entgleisung: Jodzufuhr (z. B. jodhaltiges Kontrastmittel, Amiodaron) bei vorbestehender Autonomie'
    ],
    pathophysiologie: [
      'Schilddrüsenhormone steigern den Grundumsatz und verstärken die Wirkung des Sympathikus. Herzfrequenz, Wärmeproduktion und Energieverbrauch nehmen zu.',
      'Beim Morbus Basedow können Antikörper zusätzlich das Gewebe hinter den Augen verändern (endokrine Orbitopathie).'
    ],
    risikofaktoren: [
      'Weibliches Geschlecht (Morbus Basedow)',
      'Familiäre Belastung, andere Autoimmunerkrankungen',
      'Rauchen (Risiko für Orbitopathie)',
      'Knotige Schilddrüse und Jodexposition (Autonomie)'
    ],
    symptome: [
      'Unruhe, Nervosität, Schlafstörungen, Zittern',
      'Herzrasen, Herzrhythmusstörungen (z. B. Vorhofflimmern), erhöhter Blutdruck',
      'Gewichtsverlust trotz Appetit, häufiger Stuhlgang',
      'Wärmeintoleranz, Schwitzen, warme feuchte Haut',
      'Struma (Kropf)',
      'Morbus Basedow: Merseburger Trias aus Struma, Tachykardie und hervortretenden Augen (Exophthalmus)',
      'Ältere Menschen: oft symptomarm, nur Herzrhythmusstörung oder Gewichtsverlust'
    ],
    diagnostik: [
      'TSH (Suchtest), freies T3 und T4',
      'Antikörper: TRAK (Morbus Basedow), TPO-Antikörper',
      'Ultraschall der Schilddrüse, Szintigrafie (Autonomie)',
      'EKG (Tachykardie, Vorhofflimmern)'
    ],
    differenzialdiagnosen: [
      'Angststörung, Panikattacken',
      'Phäochromozytom',
      'Gewichtsverlust anderer Ursache (Tumor, Diabetes)'
    ],
    therapie: [
      'Thyreostatika (hemmen die Hormonbildung), Betablocker gegen Herzrasen – nach ärztlicher Anordnung',
      'Definitive Therapie: Radiojodtherapie oder Operation (Thyreoidektomie), je nach Ursache',
      'Thyreotoxische Krise: Intensivbehandlung',
      'Bei Orbitopathie: Rauchstopp, augenärztliche Mitbehandlung'
    ],
    pflege: [
      'Puls, Herzrhythmus, Blutdruck und Temperatur kontrollieren',
      'Ruhige Umgebung, kühles Zimmer, leichte Kleidung, ausreichend trinken',
      'Gewicht kontrollieren, energiereiche Kost anbieten',
      'Unter Thyreostatika: Halsschmerzen und Fieber sofort melden (seltene Agranulozytose)',
      'Nach Schilddrüsenoperation: Nachblutung (Halsumfang, Atemnot), Stimme (Recurrensparese), Kribbeln um den Mund (Hypokalzämie) beobachten',
      'Bei Exophthalmus: Augen befeuchten und schützen'
    ],
    komplikationen: [
      'Thyreotoxische Krise (lebensbedrohlich)',
      'Vorhofflimmern, Herzinsuffizienz',
      'Osteoporose',
      'Endokrine Orbitopathie (bis Sehverlust)'
    ],
    warnzeichen: [
      'Hohes Fieber, starke Tachykardie, Unruhe bis Verwirrtheit, Erbrechen, Durchfall: thyreotoxische Krise – Notfall',
      'Fieber und Halsschmerzen unter Thyreostatika: Blutbildkontrolle',
      'Atemnot oder zunehmende Halsschwellung nach Schilddrüsenoperation'
    ],
    pruefung: [
      'Labor: TSH erniedrigt, fT3/fT4 erhöht',
      'Merseburger Trias bei Morbus Basedow',
      'Jodhaltiges Kontrastmittel kann eine Krise auslösen',
      'Postoperative Beobachtung: Nachblutung, Heiserkeit, Hypokalzämie',
      'Agranulozytose unter Thyreostatika'
    ],
    aktualitaet: 'Grundlage: European Thyroid Association Guideline Graves’ Hyperthyroidism 2018 und Lehrbuchwissen (Herold). Stand Dezember 2026.',
    atlas: [
      { id: OR.herz, rolle: 'Herz – Tachykardie, Vorhofflimmern, Herzinsuffizienz als Folge' },
      { id: OR.trachea, rolle: 'Luftröhre – kann durch eine große Struma eingeengt werden' }
    ],
    atlasHinweis: KEINE_SD,
    fragen: [
      {
        frage: 'Welche Laborkonstellation passt zu einer manifesten Hyperthyreose?',
        optionen: ['TSH erhöht, fT4 erniedrigt', 'TSH erniedrigt, fT4 erhöht', 'TSH normal, fT4 normal', 'TSH erhöht, fT4 erhöht immer'],
        richtig: 1,
        erklaerung: 'Bei Überfunktion der Schilddrüse selbst unterdrücken die hohen Hormonspiegel die TSH-Bildung in der Hypophyse.'
      },
      {
        frage: 'Was gehört zur Merseburger Trias des Morbus Basedow?',
        optionen: ['Struma, Tachykardie, Exophthalmus', 'Fieber, Ikterus, Schmerz', 'Bradykardie, Ödeme, Kälteintoleranz', 'Polyurie, Polydipsie, Gewichtsverlust'],
        richtig: 0,
        erklaerung: 'Kropf, Herzrasen und hervortretende Augen sind die klassischen Zeichen.'
      },
      {
        frage: 'Welches Symptom unter einer Thyreostatikatherapie muss sofort gemeldet werden?',
        optionen: ['Leichte Müdigkeit', 'Fieber mit Halsschmerzen', 'Gewichtszunahme', 'Kälteempfindlichkeit'],
        richtig: 1,
        erklaerung: 'Es kann eine seltene, aber gefährliche Agranulozytose (starker Abfall der Granulozyten) vorliegen.'
      }
    ],
    meta: meta('etaGraves', 'thiemesPflege')
  },
  {
    id: 'hypothyreose',
    name: 'Hypothyreose',
    synonyme: ['Schilddrüsenunterfunktion', 'Hashimoto-Thyreoiditis', 'Myxödem', 'Myxödemkoma'],
    fachbereich: 'endokrinologie',
    icd: 'E03',
    kurz: 'Unterfunktion der Schilddrüse – der Stoffwechsel verlangsamt sich, Beschwerden entwickeln sich schleichend.',
    definition: [
      'Mangel an Schilddrüsenhormonen mit verlangsamtem Stoffwechsel.',
      'Primäre Hypothyreose (Ursache in der Schilddrüse): TSH erhöht, fT4 erniedrigt (manifest) oder normal (latent). Sekundäre Formen durch Erkrankungen der Hypophyse sind selten.'
    ],
    aetiologie: [
      'Chronische Autoimmunthyreoiditis (Hashimoto) – häufigste Ursache',
      'Nach Schilddrüsenoperation oder Radiojodtherapie',
      'Medikamente (z. B. Amiodaron, Lithium, Thyreostatika)',
      'Angeborene Hypothyreose (Neugeborenen-Screening!)',
      'Schwerer Jodmangel (weltweit bedeutsam)'
    ],
    pathophysiologie: [
      'Weniger Schilddrüsenhormon senkt Grundumsatz, Wärmebildung und die Aktivität vieler Organe. Im Gewebe lagern sich Wasser bindende Stoffe ein (Myxödem).',
      'Beim Neugeborenen ist Schilddrüsenhormon für die Gehirnentwicklung unverzichtbar – daher das Screening.'
    ],
    risikofaktoren: [
      'Weibliches Geschlecht, höheres Alter',
      'Andere Autoimmunerkrankungen (z. B. Typ-1-Diabetes)',
      'Vorangegangene Schilddrüsenbehandlung'
    ],
    symptome: [
      'Müdigkeit, Antriebsarmut, Verlangsamung, depressive Verstimmung, Konzentrationsstörung',
      'Kälteempfindlichkeit, trockene, kühle, teigige Haut, brüchige Haare',
      'Gewichtszunahme trotz wenig Appetit, Verstopfung',
      'Langsamer Puls, heisere Stimme, Zyklusstörungen',
      'Ältere Menschen: oft unspezifisch, Verwechslung mit Demenz oder Depression möglich'
    ],
    diagnostik: [
      'TSH (Suchtest), freies T4',
      'TPO-Antikörper (Hashimoto)',
      'Ultraschall der Schilddrüse',
      'Blutfette, Blutbild (Anämie), EKG'
    ],
    differenzialdiagnosen: [
      'Depression, Demenz',
      'Chronisches Erschöpfungssyndrom, Anämie',
      'Herzinsuffizienz (Ödeme)'
    ],
    therapie: [
      'Lebenslanger Ersatz mit Schilddrüsenhormon (Levothyroxin), einschleichend und nach TSH-Kontrollen angepasst – ärztliche Aufgabe',
      'Myxödemkoma: Intensivbehandlung'
    ],
    pflege: [
      'Hormon morgens nüchtern mit Wasser einnehmen, Abstand zum Frühstück nach ärztlicher bzw. Herstellerangabe (Wechselwirkungen z. B. mit Kalzium, Eisen)',
      'Bei Behandlungsbeginn auf Herzrasen, Brustschmerz, Unruhe achten (besonders bei Herzkranken)',
      'Wärme, Hautpflege, Obstipationsprophylaxe',
      'Gewicht, Puls, Befinden beobachten; Geduld bei Verlangsamung'
    ],
    komplikationen: [
      'Myxödemkoma (selten, lebensbedrohlich): Unterkühlung, Bradykardie, Hypoventilation, Bewusstseinsstörung',
      'Erhöhte Blutfette, Arteriosklerose',
      'Beim Neugeborenen unbehandelt: bleibende Entwicklungsstörung'
    ],
    warnzeichen: [
      'Zunehmende Schläfrigkeit, Unterkühlung, sehr langsamer Puls, flache Atmung: Myxödemkoma',
      'Brustschmerz oder Herzrasen nach Beginn oder Erhöhung der Hormontherapie'
    ],
    pruefung: [
      'Labor: TSH erhöht, fT4 erniedrigt (primäre Hypothyreose)',
      'Häufigste Ursache: Hashimoto-Thyreoiditis',
      'Einnahme des Hormons nüchtern morgens',
      'Symptome als „Verlangsamung“ (Kälte, Müdigkeit, Bradykardie, Obstipation)',
      'Neugeborenen-Screening'
    ],
    aktualitaet: 'Grundlage: Guidelines for the Treatment of Hypothyroidism (American Thyroid Association, 2014) und Lehrbuchwissen (Herold). Stand Dezember 2026.',
    atlas: [
      { id: OR.herz, rolle: 'Herz – Bradykardie, ggf. Perikarderguss bei ausgeprägter Unterfunktion' }
    ],
    atlasHinweis: KEINE_SD,
    fragen: [
      {
        frage: 'Was ist die häufigste Ursache der Hypothyreose in Deutschland?',
        optionen: ['Morbus Basedow', 'Hashimoto-Thyreoiditis', 'Schilddrüsenkrebs', 'Jodüberschuss'],
        richtig: 1,
        erklaerung: 'Die chronische Autoimmunthyreoiditis zerstört nach und nach das hormonbildende Gewebe.'
      },
      {
        frage: 'Wie wird Levothyroxin in der Regel eingenommen?',
        optionen: ['Abends zum Essen', 'Morgens nüchtern mit Wasser, mit Abstand zum Frühstück', 'Nur bei Beschwerden', 'Zusammen mit Kalziumtabletten'],
        richtig: 1,
        erklaerung: 'Nahrung und manche Mineralstoffe verringern die Aufnahme. Gleichmäßige Einnahme hält den Spiegel stabil.'
      },
      {
        frage: 'Welches Symptom passt zur Hypothyreose?',
        optionen: ['Wärmeintoleranz und Durchfall', 'Kälteempfindlichkeit und Obstipation', 'Herzrasen und Gewichtsverlust', 'Exophthalmus'],
        richtig: 1,
        erklaerung: 'Bei Hormonmangel ist der Stoffwechsel verlangsamt: Kälteempfindlichkeit, Verstopfung, Müdigkeit, Bradykardie.'
      }
    ],
    meta: meta('ataHypo', 'thiemesPflege')
  }
]
