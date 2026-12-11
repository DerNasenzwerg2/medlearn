import type { Krankheit } from './types'
import { meta } from './quellen'
import { OR } from '../anatomie/organs'
import { AX, LUMBAR, THORACIC } from '../anatomie/axial'

const KEIN_DARM = 'Dünn- und Dickdarm sowie der Wurmfortsatz sind im 3D-Atlas nicht enthalten.'

export const CHIRURGIE: Krankheit[] = [
  {
    id: 'appendizitis',
    name: 'Akute Appendizitis',
    synonyme: ['Blinddarmentzündung', 'Wurmfortsatzentzündung', 'Appendektomie'],
    fachbereich: 'chirurgie',
    icd: 'K35',
    kurz: 'Akute Entzündung des Wurmfortsatzes – häufigster Grund für eine Notfalloperation am Bauch.',
    definition: [
      'Akute Entzündung des Wurmfortsatzes (Appendix vermiformis) am Blinddarm (Zäkum).',
      'Unterschieden werden unkomplizierte und komplizierte Formen (Gangrän, Perforation, Abszess, Peritonitis).'
    ],
    aetiologie: [
      'Verlegung der Lichtung, z. B. durch Kotsteine, geschwollenes Lymphgewebe, selten Fremdkörper oder Tumoren',
      'Bakterielle Besiedlung der gestauten Appendix'
    ],
    pathophysiologie: [
      'Durch die Verlegung steigt der Druck im Wurmfortsatz, die Durchblutung der Wand nimmt ab, Bakterien wandern ein. Es folgt eine Entzündung bis zur Nekrose und Perforation.',
      'Der Schmerz beginnt oft diffus um den Nabel (Reizung der Eingeweidenerven) und wandert in den rechten Unterbauch, wenn das Bauchfell dort mitbetroffen ist.'
    ],
    risikofaktoren: [
      'Häufigkeitsgipfel im Kindes- und jungen Erwachsenenalter',
      'Kein sicher beeinflussbarer Risikofaktor'
    ],
    symptome: [
      'Bauchschmerz, der vom Oberbauch oder Nabel in den rechten Unterbauch wandert',
      'Appetitlosigkeit, Übelkeit, Erbrechen',
      'Leichtes Fieber; Temperaturdifferenz rektal–axillär wird klassisch beschrieben, ist aber wenig aussagekräftig',
      'Druckschmerz am McBurney- und Lanz-Punkt, kontralateraler Loslassschmerz (Blumberg), Schmerz beim Ausstreichen des Kolons (Rovsing), Psoasschmerz',
      'Bei Kindern, Schwangeren und älteren Menschen oft untypisch'
    ],
    diagnostik: [
      'Anamnese und körperliche Untersuchung',
      'Labor: Entzündungswerte (Leukozyten, CRP); Schwangerschaftstest bei Frauen im gebärfähigen Alter',
      'Ultraschall (bei Kindern und Schwangeren bevorzugt), ggf. CT oder MRT',
      'Klinische Scores (z. B. Alvarado, AIR) zur Risikoeinschätzung'
    ],
    differenzialdiagnosen: [
      'Gynäkologisch: Eileiterschwangerschaft, Adnexitis, stielgedrehte Ovarialzyste',
      'Harnleiterstein, Harnwegsinfekt',
      'Morbus Crohn, Gastroenteritis, Lymphadenitis mesenterialis (Kinder)',
      'Divertikulitis (bei Älteren, meist links)'
    ],
    therapie: [
      'Standard: Appendektomie, meist laparoskopisch',
      'Bei ausgewählten unkomplizierten Fällen kann eine alleinige Antibiotikatherapie erwogen werden (ärztliche Entscheidung, höheres Rückfallrisiko)',
      'Komplizierte Appendizitis: Operation, Antibiotika, ggf. Abszessdrainage'
    ],
    pflege: [
      'Präoperativ: Nüchternheit, Schmerzeinschätzung, Vitalzeichen, Temperatur; keine Wärmeanwendung auf dem Bauch und keine Abführmittel (Perforationsgefahr)',
      'Postoperativ: Vitalzeichen, Schmerz, Wundkontrolle, Drainagen, Darmtätigkeit, Frühmobilisation',
      'Kostaufbau nach ärztlicher Anordnung',
      'Bei Kindern Eltern einbeziehen, altersgerecht erklären'
    ],
    komplikationen: [
      'Perforation mit lokaler oder diffuser Peritonitis',
      'Perityphlitischer Abszess',
      'Sepsis',
      'Postoperativ: Wundinfektion, intraabdomineller Abszess, Ileus'
    ],
    warnzeichen: [
      'Plötzliches Nachlassen des Schmerzes mit anschließend diffusem Bauchschmerz und harter Bauchdecke: Perforation',
      'Hohes Fieber, Tachykardie, Blutdruckabfall: Sepsis',
      'Postoperativ: zunehmender Bauchschmerz, Fieber, fehlende Darmtätigkeit'
    ],
    pruefung: [
      'Schmerzwanderung vom Nabel in den rechten Unterbauch',
      'Druckpunkte McBurney und Lanz, Zeichen nach Blumberg und Rovsing',
      'Präoperativ keine Wärme und keine Abführmittel',
      'Atypische Verläufe bei Kindern, Schwangeren, Älteren',
      'Differenzialdiagnose Eileiterschwangerschaft – Schwangerschaftstest'
    ],
    aktualitaet: 'Grundlage: WSES Jerusalem Guidelines 2020 (Update) und chirurgisches Lehrbuchwissen. Eine deutsche S3-Leitlinie zur Appendizitis lag bei Erstellung nicht vor. Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: KEIN_DARM,
    fragen: [
      {
        frage: 'Wie verläuft der Schmerz bei der Appendizitis typischerweise?',
        optionen: ['Beginn im linken Unterbauch', 'Beginn um den Nabel, Wanderung in den rechten Unterbauch', 'Ausstrahlung in die linke Schulter', 'Beginn im Rücken, Wanderung in die Leiste'],
        richtig: 1,
        erklaerung: 'Zuerst reizt die Entzündung die Eingeweidenerven (diffus), später das Bauchfell an der Appendix (lokalisiert rechts unten).'
      },
      {
        frage: 'Welche Maßnahme ist bei Verdacht auf Appendizitis vor der Operation zu unterlassen?',
        optionen: ['Vitalzeichen messen', 'Wärmflasche auf den Bauch und Abführmittel', 'Nüchternheit einhalten', 'Schmerzen einschätzen'],
        richtig: 1,
        erklaerung: 'Wärme und Abführmittel können die Entzündung fördern bzw. eine Perforation begünstigen.'
      },
      {
        frage: 'Welche Untersuchung ist bei einer jungen Frau mit rechtsseitigen Unterbauchschmerzen immer angezeigt?',
        optionen: ['Schwangerschaftstest', 'Lungenfunktion', 'EEG', 'Knochendichtemessung'],
        richtig: 0,
        erklaerung: 'Eine Eileiterschwangerschaft ist eine lebensbedrohliche Differenzialdiagnose.'
      }
    ],
    meta: meta('wses', 'chirurgie', 'thiemesPflege')
  },
  {
    id: 'ileus',
    name: 'Ileus',
    synonyme: ['Darmverschluss', 'mechanischer Ileus', 'paralytischer Ileus', 'Subileus', 'Miserere'],
    fachbereich: 'chirurgie',
    icd: 'K56',
    kurz: 'Unterbrechung der Darmpassage durch ein Hindernis oder durch eine Lähmung der Darmbewegung – akuter Notfall.',
    definition: [
      'Lebensbedrohliche Störung der Darmpassage.',
      'Mechanischer Ileus: Verschluss durch ein Hindernis. Paralytischer (funktioneller) Ileus: Lähmung der Darmmuskulatur ohne Hindernis. Subileus: unvollständiger Verschluss.'
    ],
    aetiologie: [
      'Mechanisch, Dünndarm: Verwachsungen (Briden) nach Bauchoperationen, eingeklemmte Hernien',
      'Mechanisch, Dickdarm: Kolonkarzinom, Divertikulitis, Volvulus, Kotsteine',
      'Strangulation: Abschnürung von Darm samt Blutgefäßen (z. B. eingeklemmte Hernie, Volvulus) – besonders gefährlich',
      'Paralytisch: nach Operationen, Peritonitis, Pankreatitis, Elektrolytstörungen (v. a. Hypokaliämie), Opioide, Mesenterialinfarkt'
    ],
    pathophysiologie: [
      'Vor dem Hindernis stauen sich Darminhalt, Flüssigkeit und Gas. Der Darm dehnt sich, die Wand wird schlechter durchblutet, Flüssigkeit tritt in die Darmlichtung über.',
      'Folgen: Flüssigkeits- und Elektrolytverlust bis zum Volumenmangelschock, Übertritt von Bakterien durch die geschädigte Wand (Durchwanderungsperitonitis), Sepsis.'
    ],
    risikofaktoren: [
      'Frühere Bauchoperationen',
      'Hernien, Tumoren des Darms',
      'Immobilität, Opioide, Elektrolytstörungen',
      'Höheres Alter'
    ],
    symptome: [
      'Bauchschmerzen: beim mechanischen Ileus kolikartig, beim paralytischen eher dumpf',
      'Übelkeit und Erbrechen, im Spätstadium Koterbrechen (Miserere)',
      'Stuhl- und Windverhalt',
      'Aufgetriebener Bauch (Meteorismus)',
      'Darmgeräusche: mechanisch anfangs hochgestellt, „klingend“; paralytisch fehlend („Totenstille“)',
      'Zeichen des Volumenmangels: Tachykardie, Blutdruckabfall, trockene Schleimhäute'
    ],
    diagnostik: [
      'Untersuchung (Bruchpforten!), Auskultation',
      'Röntgen-Abdomen (Spiegelbildung) bzw. CT zur Ursachen- und Ortsbestimmung',
      'Ultraschall',
      'Labor: Elektrolyte, Nierenwerte, Entzündungswerte, Laktat (Hinweis auf Durchblutungsstörung)'
    ],
    differenzialdiagnosen: [
      'Obstipation, Koprostase',
      'Gastroenteritis',
      'Mesenterialischämie',
      'Pseudoobstruktion des Kolons (Ogilvie-Syndrom)'
    ],
    therapie: [
      'Nahrungskarenz, Magensonde zur Entlastung, Ausgleich von Flüssigkeit und Elektrolyten',
      'Mechanischer Ileus: meist Operation; bei Strangulation sofort',
      'Ein Teil der Bridenileus-Fälle löst sich unter konservativer Therapie',
      'Paralytischer Ileus: Ursache behandeln, Darmtätigkeit anregen (Medikamente nach Anordnung), Opioide überprüfen'
    ],
    pflege: [
      'Vitalzeichen, Bewusstsein, Schmerzen, Bauchumfang beobachten',
      'Magensonde legen bzw. betreuen, Ablaufmenge und -beschaffenheit dokumentieren',
      'Exakte Ein- und Ausfuhrbilanz',
      'Mundpflege bei Nahrungskarenz und Magensonde',
      'Postoperativ: Frühmobilisation, Abgang von Winden und Stuhl dokumentieren, ggf. Stomaversorgung',
      'Keine Abführmaßnahmen bei mechanischem Ileus ohne ärztliche Anordnung'
    ],
    komplikationen: [
      'Volumenmangelschock',
      'Darmnekrose und Perforation',
      'Peritonitis, Sepsis',
      'Aspiration von Erbrochenem'
    ],
    warnzeichen: [
      'Koterbrechen (Miserere)',
      'Dauerschmerz statt Kolik, harter Bauch, Fieber: Hinweis auf Strangulation oder Peritonitis',
      'Tachykardie, Blutdruckabfall, verminderte Urinausscheidung: Volumenmangel'
    ],
    pruefung: [
      'Mechanisch vs. paralytisch – Darmgeräusche „klingend“ vs. „Totenstille“',
      'Häufigste Ursache des Dünndarmileus: Verwachsungen (Briden)',
      'Häufige Ursache des Dickdarmileus beim älteren Menschen: Kolonkarzinom',
      'Magensonde, Nahrungskarenz, Bilanz',
      'Miserere'
    ],
    aktualitaet: 'Grundlage: chirurgisches und internistisches Lehrbuchwissen (Duale Reihe Chirurgie, Herold). Stand Dezember 2026.',
    atlas: [
      { id: OR.magen, rolle: 'Magen – wird über die Magensonde entlastet (Darm im Modell nicht enthalten)' }
    ],
    atlasHinweis: KEIN_DARM,
    fragen: [
      {
        frage: 'Welche Darmgeräusche sind typisch für den paralytischen Ileus?',
        optionen: ['Hochgestellt und klingend', 'Fehlend („Totenstille“)', 'Normal', 'Plätschernd und verstärkt'],
        richtig: 1,
        erklaerung: 'Beim paralytischen Ileus ruht die Darmmuskulatur – es sind keine Darmgeräusche zu hören.'
      },
      {
        frage: 'Was ist die häufigste Ursache eines mechanischen Dünndarmileus?',
        optionen: ['Verwachsungen nach Bauchoperationen', 'Kolonkarzinom', 'Opioide', 'Hypokaliämie'],
        richtig: 0,
        erklaerung: 'Bindegewebige Stränge (Briden) können Darmschlingen abknicken oder einschnüren.'
      },
      {
        frage: 'Wozu dient die Magensonde beim Ileus?',
        optionen: ['Zur Ernährung', 'Zur Entlastung des Magen-Darm-Trakts und als Aspirationsschutz', 'Zur Messung des Blutzuckers', 'Zur Gabe von Abführmitteln'],
        richtig: 1,
        erklaerung: 'Gestaute Flüssigkeit und Luft werden abgeleitet, das senkt Erbrechen und Aspirationsrisiko.'
      }
    ],
    meta: meta('chirurgie', 'thiemesPflege')
  }
]

export const ORTHOPAEDIE: Krankheit[] = [
  {
    id: 'hueftgelenknahe-femurfraktur',
    name: 'Hüftgelenknahe Femurfraktur',
    synonyme: ['Schenkelhalsfraktur', 'Oberschenkelhalsbruch', 'pertrochantäre Femurfraktur', 'proximale Femurfraktur', 'Hüftfraktur'],
    fachbereich: 'orthopaedie',
    icd: 'S72.0–S72.2',
    kurz: 'Bruch des Oberschenkelknochens nahe dem Hüftgelenk – typische Verletzung älterer Menschen nach einem Sturz.',
    definition: [
      'Fraktur des körpernahen (proximalen) Femurs: Schenkelhalsfraktur (innerhalb der Gelenkkapsel) oder pertrochantäre Fraktur (im Bereich der Rollhügel, außerhalb der Gelenkkapsel).',
      'Einteilung der Schenkelhalsfraktur z. B. nach Garden (Grad der Verschiebung) oder Pauwels (Bruchwinkel).'
    ],
    aetiologie: [
      'Meist Sturz aus dem Stand auf die Hüfte bei älteren Menschen mit Osteoporose',
      'Bei jüngeren Menschen Hochrasanztrauma'
    ],
    pathophysiologie: [
      'Osteoporotischer Knochen bricht schon bei geringer Krafteinwirkung.',
      'Bei der Schenkelhalsfraktur können die Gefäße zum Hüftkopf verletzt werden – Gefahr einer Hüftkopfnekrose. Pertrochantäre Frakturen bluten stärker, heilen aber besser.'
    ],
    risikofaktoren: [
      'Osteoporose',
      'Sturzrisiko: Gangunsicherheit, Sehstörung, Schwindel, Demenz, sturzfördernde Medikamente (z. B. Sedativa)',
      'Hohes Alter, weibliches Geschlecht, Untergewicht'
    ],
    symptome: [
      'Schmerzen in der Hüfte oder Leiste, Unfähigkeit zu stehen oder zu gehen',
      'Bei verschobener Fraktur: Bein verkürzt und nach außen gedreht',
      'Eingestauchte Frakturen können noch belastbar sein – Sturz mit Hüftschmerz immer abklären'
    ],
    diagnostik: [
      'Röntgen von Becken und Hüfte in zwei Ebenen; ggf. CT oder MRT bei unklarem Befund',
      'Vor der Operation: Labor, EKG, Medikamente (v. a. Gerinnungshemmer) erfassen',
      'Sturzursache abklären (Synkope, Rhythmusstörung, Infekt, Medikamente)'
    ],
    differenzialdiagnosen: [
      'Beckenfraktur, Schambeinastfraktur',
      'Prellung',
      'Aktivierte Arthrose'
    ],
    therapie: [
      'Operation möglichst rasch, in Deutschland nach G-BA-Richtlinie in der Regel innerhalb von 24 Stunden nach Aufnahme',
      'Schenkelhalsfraktur: je nach Alter und Verschiebung kopferhaltend (Schrauben, Nagel) oder Gelenkersatz (Hemi- oder Totalendoprothese)',
      'Pertrochantäre Fraktur: meist Marknagel',
      'Ziel: sofortige Vollbelastung und frühe Mobilisation',
      'Orthogeriatrische Mitbehandlung, Osteoporosetherapie, Sturzprävention'
    ],
    pflege: [
      'Präoperativ: Schmerztherapie nach Anordnung, schonende Lagerung, Hautinspektion, Nüchternheitsregeln',
      'Postoperativ: Vitalzeichen, Wunde, Drainage, Durchblutung, Motorik und Sensibilität des Beins kontrollieren',
      'Frühmobilisation ab dem ersten postoperativen Tag nach ärztlicher Freigabe',
      'Prophylaxen: Delir, Dekubitus, Thrombose, Pneumonie, Obstipation, Harnwegsinfekt',
      'Nach Endoprothese: Bewegungsempfehlungen des Operateurs beachten (Luxationsgefahr)',
      'Ernährung, Flüssigkeit, Sturzprophylaxe, Hilfsmittel, Entlassungsplanung'
    ],
    komplikationen: [
      'Delir (häufig)',
      'Pneumonie, Thrombose/Lungenembolie, Dekubitus, Harnwegsinfekt',
      'Blutverlust, Anämie',
      'Hüftkopfnekrose, Pseudarthrose, Implantatlockerung, Luxation der Prothese, Wundinfektion',
      'Verlust der Selbstständigkeit, erhöhte Sterblichkeit im ersten Jahr'
    ],
    warnzeichen: [
      'Neu auftretende Verwirrtheit oder Unruhe: Delir',
      'Atemnot, Brustschmerz, Tachykardie: Lungenembolie',
      'Plötzlicher Schmerz und Fehlstellung des Beins nach Prothese: Luxation',
      'Fieber, Rötung, Sekretion der Wunde'
    ],
    pruefung: [
      'Klinik: verkürztes, außenrotiertes Bein',
      'Schenkelhalsfraktur: Gefahr der Hüftkopfnekrose',
      'Operation in der Regel innerhalb von 24 Stunden, frühe Vollbelastung',
      'Prophylaxen, besonders Delir',
      'Sturzursache und Osteoporose mitbehandeln'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie Therapie hüftgelenknaher pertrochantärer Oberschenkelfrakturen (EvidenT-HiP, AWMF 187-009, 2026), G-BA-Richtlinie QSFFx, unfallchirurgisches Lehrbuchwissen. Für die Schenkelhalsfraktur aktuelle DGU-Leitlinienlage prüfen. Stand Dezember 2026.',
    atlas: [
      { id: OR.femurR, rolle: 'Oberschenkelknochen – Bruch am Schenkelhals bzw. im Rollhügelbereich' },
      { id: AX.coxaeR, rolle: 'Hüftbein – bildet mit der Hüftpfanne das Hüftgelenk' }
    ],
    fragen: [
      {
        frage: 'Welche Beinstellung ist typisch für eine verschobene Schenkelhalsfraktur?',
        optionen: ['Verlängert und innenrotiert', 'Verkürzt und außenrotiert', 'Gebeugt und abgespreizt', 'Unverändert'],
        richtig: 1,
        erklaerung: 'Muskelzug verschiebt die Fragmente: Das Bein ist verkürzt und nach außen gedreht.'
      },
      {
        frage: 'Welche Komplikation droht besonders bei der Schenkelhalsfraktur?',
        optionen: ['Hüftkopfnekrose', 'Kompartmentsyndrom des Unterarms', 'Karpaltunnelsyndrom', 'Meniskusriss'],
        richtig: 0,
        erklaerung: 'Die Blutgefäße zum Hüftkopf verlaufen am Schenkelhals und können reißen.'
      },
      {
        frage: 'Welche Komplikation ist nach hüftgelenknaher Fraktur bei älteren Menschen besonders häufig?',
        optionen: ['Delir', 'Hyperthyreose', 'Appendizitis', 'Asthmaanfall'],
        richtig: 0,
        erklaerung: 'Schmerz, Operation, Narkose, fremde Umgebung und Medikamente begünstigen ein Delir – Prävention ist Pflegeaufgabe.'
      },
      {
        frage: 'Was ist ein Ziel der operativen Versorgung?',
        optionen: ['Sechs Wochen Bettruhe', 'Möglichst frühe Mobilisation mit Belastung', 'Dauerhafte Ruhigstellung im Gips', 'Mobilisation erst nach Entlassung'],
        richtig: 1,
        erklaerung: 'Frühe Mobilisation senkt das Risiko für Pneumonie, Thrombose, Dekubitus und Verlust der Selbstständigkeit.'
      }
    ],
    meta: meta('s3Huefte', 'qsffx', 'chirurgie', 'thiemesPflege')
  },
  {
    id: 'arthrose',
    name: 'Arthrose',
    synonyme: ['Gelenkverschleiß', 'Gonarthrose', 'Koxarthrose', 'Osteoarthrose', 'degenerative Gelenkerkrankung'],
    fachbereich: 'orthopaedie',
    icd: 'M15–M19',
    kurz: 'Fortschreitender Verschleiß des Gelenkknorpels mit Schmerzen und Bewegungseinschränkung – häufigste Gelenkerkrankung.',
    definition: [
      'Degenerative Gelenkerkrankung, bei der der Gelenkknorpel abgebaut wird und sich der angrenzende Knochen umbaut. Häufig betroffen: Knie (Gonarthrose), Hüfte (Koxarthrose), Fingergelenke, Wirbelsäule.',
      'Primäre Arthrose ohne erkennbare Ursache; sekundäre Arthrose nach Verletzung, Fehlstellung, Entzündung oder Stoffwechselerkrankung.'
    ],
    aetiologie: [
      'Missverhältnis zwischen Belastung und Belastbarkeit des Knorpels',
      'Übergewicht, Fehlstellungen (X- oder O-Bein), frühere Verletzungen (z. B. Meniskus-, Kreuzbandriss), Gelenkentzündungen'
    ],
    pathophysiologie: [
      'Der Knorpel verliert Wasser und Elastizität, es entstehen Risse und Defekte. Der Knochen unter dem Knorpel verdichtet sich (subchondrale Sklerose), an den Rändern bilden sich Knochenanbauten (Osteophyten) und Zysten.',
      'Abriebpartikel können eine Entzündung der Gelenkinnenhaut auslösen („aktivierte Arthrose“) mit Schwellung und Erguss.'
    ],
    risikofaktoren: [
      'Höheres Alter, weibliches Geschlecht',
      'Übergewicht (besonders Kniegelenk)',
      'Gelenkverletzungen, Fehlstellungen, Überlastung',
      'Familiäre Veranlagung'
    ],
    symptome: [
      'Anlaufschmerz nach Ruhephasen, Belastungsschmerz, später Ruhe- und Nachtschmerz',
      'Kurze Morgensteifigkeit (meist unter 30 Minuten – länger spricht eher für Entzündung)',
      'Bewegungseinschränkung, Knirschen, Gelenkdeformität',
      'Aktivierte Arthrose: Schwellung, Erguss, Überwärmung'
    ],
    diagnostik: [
      'Anamnese und klinische Untersuchung (Beweglichkeit, Achsen, Erguss)',
      'Röntgen: Gelenkspaltverschmälerung, Osteophyten, subchondrale Sklerose, Zysten',
      'Labor zum Ausschluss entzündlicher Ursachen'
    ],
    differenzialdiagnosen: [
      'Rheumatoide Arthritis (lange Morgensteifigkeit, symmetrisch, kleine Gelenke)',
      'Gicht, Pseudogicht',
      'Septische Arthritis',
      'Bei Hüftschmerz: Schenkelhalsfraktur, Hüftkopfnekrose, Rückenleiden'
    ],
    therapie: [
      'Grundlage: Bewegungstherapie und Kräftigung, Gewichtsreduktion, Schulung',
      'Physiotherapie, physikalische Maßnahmen, Hilfsmittel (Gehstock, Einlagen)',
      'Schmerzmedikamente nach ärztlicher Anordnung unter Beachtung der Nebenwirkungen (z. B. NSAR bei älteren Menschen)',
      'Gelenkersatz (Endoprothese) bei ausgeprägten Beschwerden trotz konservativer Therapie'
    ],
    pflege: [
      'Schmerzen erfassen (Skala, Belastungsabhängigkeit), Schmerzmanagement',
      'Bewegung fördern, Gelenke schonen, aber nicht ruhigstellen',
      'Beratung zu Gewicht, Schuhwerk, Hilfsmitteln, Sturzprophylaxe',
      'Nach Endoprothese: Mobilisation nach Schema, Wundkontrolle, Thromboseprophylaxe, Bewegungsvorgaben beachten'
    ],
    komplikationen: [
      'Zunehmende Immobilität, Verlust der Selbstständigkeit',
      'Stürze',
      'Nebenwirkungen der Schmerztherapie (z. B. Magenblutung, Nierenschädigung durch NSAR)',
      'Nach Endoprothese: Infektion, Lockerung, Luxation, Thrombose'
    ],
    warnzeichen: [
      'Akut heißes, gerötetes, stark schmerzhaftes Gelenk mit Fieber: septische Arthritis',
      'Nach Endoprothese: Fieber, Wundrötung, zunehmender Schmerz, Wadenschmerz'
    ],
    pruefung: [
      'Leitsymptome: Anlauf-, Belastungs-, später Ruheschmerz',
      'Vier Röntgenzeichen: Gelenkspaltverschmälerung, Osteophyten, Sklerose, Zysten',
      'Abgrenzung zur rheumatoiden Arthritis',
      'Bewegung und Gewichtsreduktion als Basistherapie'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie Gonarthrose (DGOU, AWMF 187-050, 2025) und orthopädisches Lehrbuchwissen. Stand Dezember 2026.',
    atlas: [
      { id: OR.femurR, rolle: 'Oberschenkelknochen – Gelenkpartner von Hüft- und Kniegelenk' },
      { id: OR.tibiaR, rolle: 'Schienbein – Gelenkpartner im Kniegelenk (Gonarthrose)' },
      { id: AX.coxaeR, rolle: 'Hüftbein mit Hüftpfanne – Koxarthrose' }
    ],
    fragen: [
      {
        frage: 'Welcher Schmerz ist typisch für eine beginnende Arthrose?',
        optionen: ['Dauerhafter Nachtschmerz von Anfang an', 'Anlaufschmerz nach Ruhephasen', 'Schmerz nur bei Fieber', 'Schmerz nur in Ruhe, nie bei Belastung'],
        richtig: 1,
        erklaerung: 'Nach dem Ruhen schmerzt das Gelenk beim Losgehen, bessert sich nach einigen Schritten – später kommen Belastungs- und Ruheschmerz hinzu.'
      },
      {
        frage: 'Was spricht eher für eine rheumatoide Arthritis als für eine Arthrose?',
        optionen: ['Morgensteifigkeit über 30 Minuten, symmetrischer Befall kleiner Gelenke', 'Anlaufschmerz im Knie', 'Osteophyten im Röntgen', 'Belastungsschmerz der Hüfte'],
        richtig: 0,
        erklaerung: 'Lange Morgensteifigkeit und symmetrische Entzündung kleiner Gelenke sind typisch für entzündliches Rheuma.'
      },
      {
        frage: 'Welche Maßnahme gehört zur Basistherapie der Arthrose?',
        optionen: ['Strikte Ruhigstellung', 'Bewegungstherapie und Gewichtsreduktion', 'Sofortige Operation', 'Dauerhafte Kortisoninjektionen'],
        richtig: 1,
        erklaerung: 'Knorpel wird durch Bewegung ernährt; Kräftigung und weniger Gewicht entlasten das Gelenk.'
      }
    ],
    meta: meta('s3Gonarthrose', 'thiemesPflege')
  },
  {
    id: 'osteoporose',
    name: 'Osteoporose',
    synonyme: ['Knochenschwund', 'Wirbelkörperfraktur', 'Fragilitätsfraktur'],
    fachbereich: 'orthopaedie',
    icd: 'M80, M81',
    kurz: 'Systemische Skeletterkrankung mit verminderter Knochenmasse und erhöhtem Bruchrisiko.',
    definition: [
      'Skeletterkrankung mit niedriger Knochenmasse und gestörter Mikroarchitektur des Knochens, wodurch das Frakturrisiko steigt.',
      'Densitometrisch (DXA): T-Score von −2,5 oder niedriger. Eine manifeste Osteoporose liegt vor, wenn bereits Fragilitätsfrakturen aufgetreten sind.'
    ],
    aetiologie: [
      'Primär: postmenopausal (Östrogenmangel) und altersbedingt',
      'Sekundär: Langzeittherapie mit Glukokortikoiden, Hyperthyreose, Hyperparathyreoidismus, Hypogonadismus, Malabsorption, rheumatoide Arthritis, Immobilität, bestimmte Medikamente'
    ],
    pathophysiologie: [
      'Knochen wird ständig auf- und abgebaut. Überwiegt der Abbau, wird der Knochen dünner und die Bälkchenstruktur lückenhaft.',
      'Typische Bruchstellen: Wirbelkörper (oft Sinterungsfrakturen ohne Unfall), körpernaher Oberschenkel, Handgelenk (distaler Radius), Oberarmkopf.'
    ],
    risikofaktoren: [
      'Höheres Alter, weibliches Geschlecht, frühe Menopause',
      'Frühere Frakturen, Hüftfraktur bei den Eltern',
      'Glukokortikoide, Rauchen, Alkohol, Untergewicht, Bewegungsmangel',
      'Vitamin-D- und Kalziummangel',
      'Stürze und Sturzrisiko'
    ],
    symptome: [
      'Lange symptomlos („stiller Knochenschwund“)',
      'Akute Rückenschmerzen bei Wirbelkörperbrüchen, chronische Rückenschmerzen',
      'Abnahme der Körpergröße, Rundrücken („Witwenbuckel“), Hautfalten am Rücken („Tannenbaumphänomen“)',
      'Knochenbrüche nach geringem Trauma'
    ],
    diagnostik: [
      'Knochendichtemessung mit DXA (Lendenwirbelsäule, Hüfte)',
      'Röntgen bzw. Bildgebung bei Verdacht auf Wirbelkörperfrakturen',
      'Labor zum Ausschluss sekundärer Ursachen',
      'Abschätzung des Frakturrisikos nach DVO-Leitlinie (Risikofaktoren, Alter, Knochendichte)'
    ],
    differenzialdiagnosen: [
      'Osteomalazie (Vitamin-D-Mangel)',
      'Knochenmetastasen, Multiples Myelom',
      'Hyperparathyreoidismus'
    ],
    therapie: [
      'Basismaßnahmen: Bewegung und Kraft-/Gleichgewichtstraining, Sturzprävention, ausreichende Versorgung mit Kalzium und Vitamin D, Rauchstopp',
      'Medikamentöse Therapie bei erhöhtem Frakturrisiko (z. B. Bisphosphonate, Denosumab, knochenaufbauende Wirkstoffe) – ärztliche Entscheidung',
      'Schmerztherapie und Mobilisation bei Frakturen'
    ],
    pflege: [
      'Sturzprophylaxe nach Expertenstandard: Umgebung, Schuhwerk, Licht, Hilfsmittel, Hüftprotektoren erwägen',
      'Bewegung fördern, Schmerzen einschätzen',
      'Ernährung: kalziumreiche Kost, Vitamin D nach Anordnung, ausreichend Eiweiß',
      'Bisphosphonate in Tablettenform: nüchtern mit Leitungswasser, aufrecht bleiben – Einnahmehinweise erklären (Speiseröhrenreizung)',
      'Rückenschonende Bewegungsabläufe anleiten'
    ],
    komplikationen: [
      'Frakturen (Wirbelkörper, Hüfte, Handgelenk, Oberarm)',
      'Chronische Schmerzen, Immobilität, Pflegebedürftigkeit',
      'Selten unter Therapie: Kiefernekrose, atypische Oberschenkelfrakturen'
    ],
    warnzeichen: [
      'Plötzlicher Rückenschmerz ohne Unfall: Wirbelkörperfraktur',
      'Sturz mit Hüftschmerz oder Gehunfähigkeit',
      'Unter antiresorptiver Therapie: Kieferschmerzen, freiliegender Knochen im Mund'
    ],
    pruefung: [
      'Definition: T-Score von −2,5 oder niedriger (DXA)',
      'Typische Frakturen: Wirbelkörper, Schenkelhals, distaler Radius',
      'Risikofaktor Glukokortikoid-Langzeittherapie',
      'Sturzprophylaxe als wichtigste pflegerische Maßnahme',
      'Einnahmehinweise für Bisphosphonate'
    ],
    aktualitaet: 'Grundlage: DVO-Leitlinie Osteoporose 2023 (AWMF 183-001). Stand Dezember 2026.',
    atlas: [
      { id: THORACIC[11], rolle: '12. Brustwirbel – Wirbelkörperfrakturen häufig am thorakolumbalen Übergang' },
      { id: LUMBAR[0], rolle: '1. Lendenwirbel – typische Lokalisation osteoporotischer Sinterungsfrakturen' },
      { id: OR.femurR, rolle: 'Oberschenkelknochen – Schenkelhalsfraktur als schwerwiegende Folge' }
    ],
    fragen: [
      {
        frage: 'Ab welchem T-Score spricht man densitometrisch von Osteoporose?',
        optionen: ['Ab +1,0', 'Ab −1,0', '−2,5 oder niedriger', 'Nur bei −5,0'],
        richtig: 2,
        erklaerung: 'Ein T-Score von −2,5 oder darunter entspricht nach WHO-Definition einer Osteoporose.'
      },
      {
        frage: 'Welches Medikament erhöht bei Langzeitgabe das Osteoporoserisiko deutlich?',
        optionen: ['Glukokortikoide', 'Vitamin D', 'Kalzium', 'Paracetamol'],
        richtig: 0,
        erklaerung: 'Glukokortikoide hemmen den Knochenaufbau und fördern den Abbau.'
      },
      {
        frage: 'Was ist bei der Einnahme von Bisphosphonat-Tabletten zu beachten?',
        optionen: ['Zum Essen mit Milch einnehmen', 'Nüchtern mit Leitungswasser, danach aufrecht bleiben', 'Im Liegen einnehmen', 'Mit Orangensaft einnehmen'],
        richtig: 1,
        erklaerung: 'Nahrung und Kalzium verhindern die Aufnahme; aufrechte Haltung schützt die Speiseröhre vor Reizung.'
      }
    ],
    meta: meta('dvo', 'thiemesPflege')
  }
]
