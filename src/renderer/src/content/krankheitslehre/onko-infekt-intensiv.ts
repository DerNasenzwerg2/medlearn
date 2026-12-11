import type { Krankheit } from './types'
import { meta } from './quellen'
import { OR } from '../anatomie/organs'

const LUNGE = [OR.lungORe, OR.lungMRe, OR.lungURe, OR.lungOLi, OR.lungULi]

export const ONKOLOGIE: Krankheit[] = [
  {
    id: 'mammakarzinom',
    name: 'Mammakarzinom',
    synonyme: ['Brustkrebs', 'Mamma-Ca', 'Mastektomie', 'brusterhaltende Therapie'],
    fachbereich: 'onkologie',
    icd: 'C50',
    kurz: 'Bösartiger Tumor der Brustdrüse – häufigste Krebserkrankung bei Frauen; selten auch bei Männern.',
    definition: [
      'Bösartige Neubildung, die meist von den Milchgängen (duktal) oder Drüsenläppchen (lobulär) der Brust ausgeht.',
      'Einteilung nach Ausbreitung (TNM), Grading und Tumorbiologie (Hormonrezeptoren, HER2-Status, Proliferation) – diese bestimmt maßgeblich die Therapie.'
    ],
    aetiologie: [
      'Multifaktoriell; hormonelle Einflüsse (Östrogene) spielen eine wichtige Rolle',
      'Erblich bedingt in einem kleineren Teil der Fälle (z. B. Mutationen in BRCA1/BRCA2)'
    ],
    pathophysiologie: [
      'Genetische Veränderungen führen zu unkontrolliertem Wachstum von Brustdrüsenzellen. Vorstufen (z. B. duktales Carcinoma in situ) können in ein invasives Karzinom übergehen.',
      'Ausbreitung lymphogen, zuerst in die Achsellymphknoten, und hämatogen v. a. in Knochen, Lunge, Leber und Gehirn.'
    ],
    risikofaktoren: [
      'Höheres Alter, familiäre Belastung, BRCA-Mutation',
      'Lange Östrogenexposition: frühe erste Regel, späte Menopause, Kinderlosigkeit',
      'Hormonersatztherapie in den Wechseljahren, Übergewicht nach der Menopause, Alkohol, Bewegungsmangel',
      'Frühere Bestrahlung des Brustkorbs'
    ],
    symptome: [
      'Tastbarer, meist schmerzloser, derber Knoten',
      'Hauteinziehung, Orangenhaut, Rötung, Veränderung der Brustwarze (Einziehung, Sekretion, Ekzem)',
      'Vergrößerte Lymphknoten in der Achsel',
      'Spätzeichen: Knochenschmerzen, Atemnot, Gewichtsverlust (Metastasen)'
    ],
    diagnostik: [
      'Tastuntersuchung, Mammografie, Ultraschall, ggf. MRT',
      'Stanzbiopsie zur histologischen Sicherung und Bestimmung der Tumorbiologie',
      'Ausbreitungsdiagnostik je nach Stadium',
      'Früherkennung: Mammografie-Screening-Programm für Frauen im gesetzlich festgelegten Altersbereich'
    ],
    differenzialdiagnosen: [
      'Gutartige Veränderungen: Fibroadenom, Zysten, Mastopathie',
      'Mastitis (Entzündung) – inflammatorisches Karzinom kann eine Entzündung vortäuschen'
    ],
    therapie: [
      'Interdisziplinär im zertifizierten Brustzentrum, Entscheidung in der Tumorkonferenz',
      'Operation: brusterhaltend mit anschließender Bestrahlung oder Mastektomie; Sentinel-Lymphknotenbiopsie',
      'Systemtherapie je nach Tumorbiologie: Chemotherapie, endokrine (antihormonelle) Therapie, zielgerichtete Therapie (z. B. gegen HER2), Immuntherapie',
      'Psychoonkologische Begleitung, Rehabilitation, Nachsorge'
    ],
    pflege: [
      'Psychosoziale Begleitung: Diagnoseschock, Körperbild, Sexualität, Familie; Psychoonkologie vermitteln',
      'Postoperativ: Wunde, Drainage, Schmerz, Beweglichkeit des Arms (Physiotherapie), Lymphödem früh erkennen',
      'Arm der operierten Seite nach hausinternem Standard schonen und beobachten (Schwellung, Spannungsgefühl)',
      'Begleitung bei Chemotherapie: Übelkeit, Mundschleimhaut, Infektionsschutz, Haarverlust (Perücke, Kopfbedeckung)',
      'Brustprothesen- und BH-Versorgung organisieren, Selbsthilfegruppen nennen'
    ],
    komplikationen: [
      'Lymphödem des Arms',
      'Nebenwirkungen der Therapie: Infektionen bei Neutropenie, Polyneuropathie, Fatigue, Herzschädigung (bestimmte Wirkstoffe), Wechseljahresbeschwerden unter antihormoneller Therapie',
      'Lokalrezidiv, Fernmetastasen',
      'Depression, Angst'
    ],
    warnzeichen: [
      'Fieber unter Chemotherapie: möglicherweise febrile Neutropenie – sofort ärztlich abklären',
      'Neue Knochenschmerzen, neurologische Ausfälle, Atemnot (Metastasen)',
      'Rötung, Schwellung, Überwärmung des Arms: Erysipel bei Lymphödem'
    ],
    pruefung: [
      'Häufigste Krebserkrankung der Frau',
      'Leitsymptom schmerzloser Knoten, Hauteinziehung, Mamillenveränderung',
      'Lymphogene Metastasierung zuerst in die Achsel',
      'Lymphödem als Komplikation nach Axilla-Operation und Bestrahlung',
      'Fieber unter Chemotherapie = Notfall'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie Früherkennung, Diagnostik, Therapie und Nachsorge des Mammakarzinoms (Leitlinienprogramm Onkologie, AWMF 032-045OL, Aktualisierung 2025). Altersgrenzen des Screenings und Therapien ändern sich – aktuellen Stand prüfen. Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: 'Brustdrüse und Lymphknoten sind im 3D-Atlas nicht enthalten.',
    fragen: [
      {
        frage: 'Wohin metastasiert das Mammakarzinom lymphogen zuerst?',
        optionen: ['In die Leistenlymphknoten', 'In die Achsellymphknoten', 'In die Halslymphknoten der Gegenseite', 'In die Milz'],
        richtig: 1,
        erklaerung: 'Der Lymphabfluss der Brust erfolgt überwiegend in die Achsel – daher die Sentinel-Lymphknotenbiopsie.'
      },
      {
        frage: 'Welche Spätkomplikation nach Brustkrebsoperation mit Lymphknotenentfernung ist typisch?',
        optionen: ['Lymphödem des Arms', 'Ösophagusvarizen', 'Hüftkopfnekrose', 'Glaukom'],
        richtig: 0,
        erklaerung: 'Der gestörte Lymphabfluss kann zu einer chronischen Schwellung des Arms führen.'
      },
      {
        frage: 'Eine Patientin unter Chemotherapie hat 38,5 °C Fieber. Was ist richtig?',
        optionen: ['Abwarten bis morgen', 'Sofort ärztlich abklären lassen (Verdacht auf febrile Neutropenie)', 'Nur kalte Wickel', 'Chemotherapie einfach weiter planen'],
        richtig: 1,
        erklaerung: 'Bei wenigen Abwehrzellen kann eine Infektion rasch lebensbedrohlich werden.'
      }
    ],
    meta: meta('s3Mamma', 'thiemesPflege')
  },
  {
    id: 'kolorektales-karzinom',
    name: 'Kolorektales Karzinom',
    synonyme: ['Darmkrebs', 'Kolonkarzinom', 'Rektumkarzinom', 'KRK', 'Enterostoma'],
    fachbereich: 'onkologie',
    icd: 'C18–C20',
    kurz: 'Bösartiger Tumor des Dick- oder Mastdarms, meist aus Polypen entstehend – durch Früherkennung oft vermeidbar.',
    definition: [
      'Bösartiger Tumor des Kolons oder Rektums, fast immer ein Adenokarzinom der Schleimhaut.',
      'Einteilung nach TNM bzw. UICC-Stadien I–IV.'
    ],
    aetiologie: [
      'Meist über Jahre aus gutartigen Adenomen (Polypen) entstehend (Adenom-Karzinom-Sequenz)',
      'Erbliche Syndrome (z. B. Lynch-Syndrom, familiäre adenomatöse Polyposis) in einem kleineren Teil'
    ],
    pathophysiologie: [
      'Schrittweise genetische Veränderungen führen von normaler Schleimhaut über Adenome zum Karzinom. Das Entfernen von Polypen bei der Koloskopie unterbricht diesen Weg.',
      'Metastasierung über Lymphknoten und Blut; über die Pfortader vor allem in die Leber, beim tiefen Rektumkarzinom auch in die Lunge.'
    ],
    risikofaktoren: [
      'Höheres Alter, familiäre Belastung, Polypen in der Vorgeschichte',
      'Chronisch-entzündliche Darmerkrankung (v. a. lange bestehende Colitis ulcerosa)',
      'Ernährung mit viel rotem und verarbeitetem Fleisch, wenig Ballaststoffen; Übergewicht, Bewegungsmangel, Rauchen, Alkohol'
    ],
    symptome: [
      'Lange symptomlos',
      'Blut im Stuhl (sichtbar oder okkult), Änderung der Stuhlgewohnheiten (Wechsel von Verstopfung und Durchfall), bleistiftdünner Stuhl',
      'Eisenmangelanämie, Müdigkeit, Leistungsknick, ungewollter Gewichtsverlust',
      'Bauchschmerzen, Ileus als Erstmanifestation möglich'
    ],
    diagnostik: [
      'Koloskopie mit Biopsie (Goldstandard)',
      'Ausbreitungsdiagnostik: CT, beim Rektumkarzinom MRT des Beckens, Tumormarker CEA zur Verlaufskontrolle',
      'Früherkennung: gesetzliches Programm mit Stuhltest auf Blut und Koloskopie ab dem gesetzlich festgelegten Alter'
    ],
    differenzialdiagnosen: [
      'Hämorrhoiden (Blutung – trotzdem immer abklären)',
      'Divertikulitis, chronisch-entzündliche Darmerkrankung',
      'Reizdarmsyndrom'
    ],
    therapie: [
      'Interdisziplinär im Darmkrebszentrum, Tumorkonferenz',
      'Operation mit Entfernung des tumortragenden Darmabschnitts und der Lymphknoten; ggf. vorübergehendes oder dauerhaftes Stoma',
      'Rektumkarzinom: je nach Stadium Vorbehandlung mit Strahlen- und/oder Chemotherapie',
      'Chemotherapie und zielgerichtete Therapie je nach Stadium und Tumormerkmalen',
      'Nachsorge nach festem Schema'
    ],
    pflege: [
      'Präoperativ: Aufklärung unterstützen, Stomamarkierung durch Stomatherapie, Darmvorbereitung nach Anordnung',
      'Postoperativ: Vitalzeichen, Schmerz, Wunde, Drainagen, Darmtätigkeit, Frühmobilisation, Kostaufbau nach Schema (Fast-Track/ERAS)',
      'Stomaversorgung: Durchblutung des Stomas (rosig, feucht), Hautschutz, Anleitung zur Selbstversorgung',
      'Ernährung, Flüssigkeit (besonders bei Ileostoma), psychosoziale Begleitung, Körperbild'
    ],
    komplikationen: [
      'Ileus, Blutung, Perforation',
      'Postoperativ: Anastomoseninsuffizienz, Wundinfektion',
      'Stomakomplikationen: Nekrose, Retraktion, Hautschäden, Hernie',
      'Leber- und Lungenmetastasen, Rezidiv'
    ],
    warnzeichen: [
      'Postoperativ Fieber, zunehmender Bauchschmerz, Tachykardie, trübes Drainagesekret: Anastomoseninsuffizienz',
      'Dunkles, bläuliches oder schwarzes Stoma: Durchblutungsstörung',
      'Hohe Ausscheidung über Ileostoma mit Durst, Schwindel, weniger Urin: Exsikkose',
      'Blut im Stuhl, Stuhlgewohnheitsänderung über 50 Jahre: ärztlich abklären'
    ],
    pruefung: [
      'Adenom-Karzinom-Sequenz – Früherkennung durch Koloskopie',
      'Warnzeichen: Blut im Stuhl, veränderte Stuhlgewohnheiten, Anämie',
      'Lebermetastasen über die Pfortader',
      'Stomapflege: Farbe, Hautschutz, Selbstständigkeit',
      'Anastomoseninsuffizienz als gefürchtete postoperative Komplikation'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie Kolorektales Karzinom (Leitlinienprogramm Onkologie, AWMF 021-007OL, Version 2.1, 2019; die Fassung war laut AWMF-Register abgelaufen, Aktualisierung prüfen). Altersgrenzen der Früherkennung nach aktueller G-BA-Richtlinie. Stand Dezember 2026.',
    atlas: [
      { id: OR.leber, rolle: 'Leber – häufigster Ort von Fernmetastasen (Abfluss über die Pfortader)' }
    ],
    atlasHinweis: 'Dick- und Mastdarm sind im 3D-Atlas nicht enthalten.',
    fragen: [
      {
        frage: 'Wie entsteht ein kolorektales Karzinom in den meisten Fällen?',
        optionen: ['Aus Hämorrhoiden', 'Über Jahre aus gutartigen Polypen (Adenomen)', 'Durch Viren', 'Durch akute Entzündung über wenige Tage'],
        richtig: 1,
        erklaerung: 'Die Adenom-Karzinom-Sequenz erklärt, warum die Entfernung von Polypen bei der Koloskopie Krebs verhindert.'
      },
      {
        frage: 'In welches Organ metastasiert das Kolonkarzinom am häufigsten?',
        optionen: ['Gehirn', 'Leber', 'Niere', 'Schilddrüse'],
        richtig: 1,
        erklaerung: 'Das venöse Blut des Darms fließt über die Pfortader zuerst zur Leber.'
      },
      {
        frage: 'Wie sollte ein gut durchblutetes Stoma aussehen?',
        optionen: ['Schwarz und trocken', 'Rosig bis rot und feucht', 'Blass und weiß', 'Bläulich-violett'],
        richtig: 1,
        erklaerung: 'Ein gesundes Stoma ist rosig-rot und feucht. Dunkle Verfärbung weist auf eine Durchblutungsstörung hin.'
      }
    ],
    meta: meta('s3Krk', 'thiemesPflege')
  }
]

export const INFEKTIOLOGIE: Krankheit[] = [
  {
    id: 'sepsis',
    name: 'Sepsis',
    synonyme: ['Blutvergiftung', 'septischer Schock', 'Urosepsis', 'qSOFA'],
    fachbereich: 'infektiologie',
    icd: 'A40, A41, R65',
    kurz: 'Lebensbedrohliche Organfunktionsstörung durch eine fehlregulierte Antwort des Körpers auf eine Infektion – Notfall.',
    definition: [
      'Nach Sepsis-3 (2016): lebensbedrohliche Organdysfunktion, verursacht durch eine fehlregulierte Wirtsantwort auf eine Infektion. Organdysfunktion wird über einen Anstieg des SOFA-Scores erfasst.',
      'Septischer Schock: Sepsis mit Kreislaufversagen, bei dem trotz ausreichender Volumengabe Vasopressoren nötig sind, um einen mittleren arteriellen Druck von mindestens 65 mmHg zu halten, und das Laktat erhöht ist.'
    ],
    aetiologie: [
      'Häufige Infektionsquellen: Lunge (Pneumonie), Bauchraum, Harnwege, Haut und Weichteile, Katheter und Implantate',
      'Erreger: Bakterien (grampositiv und gramnegativ), seltener Pilze oder Viren'
    ],
    pathophysiologie: [
      'Die Abwehrreaktion gerät außer Kontrolle: Entzündungsbotenstoffe weiten die Gefäße, machen sie durchlässig (Kapillarleck) und aktivieren die Gerinnung.',
      'Folgen: Blutdruckabfall, Minderdurchblutung der Organe (Niere, Lunge, Gehirn, Leber), Laktatanstieg, Gerinnungsstörungen bis zum Multiorganversagen.'
    ],
    risikofaktoren: [
      'Höheres Alter, Säuglinge',
      'Immunschwäche (Chemotherapie, Immunsuppression, Splenektomie), Diabetes, chronische Erkrankungen',
      'Invasive Zugänge (Venenkatheter, Blasenkatheter), Operationen, Wunden',
      'Krankenhausaufenthalt, Intensivstation'
    ],
    symptome: [
      'Fieber oder Untertemperatur, Schüttelfrost',
      'Erhöhte Atemfrequenz, Tachykardie, Blutdruckabfall',
      'Neu aufgetretene Verwirrtheit oder Schläfrigkeit',
      'Marmorierte, kühle Haut, verlängerte Rekapillarisierungszeit, verminderte Urinausscheidung',
      'Starkes Krankheitsgefühl („Ich fühle mich, als würde ich sterben“)'
    ],
    diagnostik: [
      'Früherkennung durch Vitalzeichen und Frühwarnscores (z. B. NEWS2) sowie qSOFA (Atemfrequenz ab 22/min, veränderter Bewusstseinszustand, systolisch höchstens 100 mmHg) – ersetzen nicht die klinische Einschätzung',
      'Laktat, Blutgasanalyse, Blutbild, Entzündungswerte, Nieren- und Leberwerte, Gerinnung',
      'Blutkulturen (mindestens zwei Paare) möglichst vor Beginn der Antibiotikatherapie',
      'Fokussuche: Röntgen, Ultraschall, CT, Urin, Wundabstriche'
    ],
    differenzialdiagnosen: [
      'Nicht-infektiöse Entzündungsreaktion (z. B. Pankreatitis, Trauma, Verbrennung)',
      'Andere Schockformen (kardiogen, hypovolämisch, anaphylaktisch)',
      'Lungenembolie, Nebenniereninsuffizienz'
    ],
    therapie: [
      'Zeitkritisch: Antibiotikatherapie so früh wie möglich, beim septischen Schock innerhalb der ersten Stunde',
      'Fokussanierung (z. B. Abszessdrainage, Entfernung infizierter Katheter, Operation)',
      'Kreislauftherapie: Flüssigkeit nach Bedarf, Vasopressoren bei anhaltender Hypotonie (auch über periphere Venenzugänge möglich)',
      'Organunterstützung auf der Intensivstation (Beatmung, Nierenersatz)',
      'Nachsorge: Hinweise auf Folgen (Post-Intensive-Care-Syndrom), Selbsthilfe'
    ],
    pflege: [
      'Vitalzeichen engmaschig: Atemfrequenz, Herzfrequenz, Blutdruck, Temperatur, Bewusstsein, Sauerstoffsättigung, Urinausscheidung – Frühwarnscore berechnen und weitergeben',
      'Bei Verdacht sofort Arzt informieren (strukturierte Übergabe, z. B. ISBAR)',
      'Blutkulturen aseptisch abnehmen bzw. vorbereiten, Antibiotika zeitgerecht nach Anordnung verabreichen',
      'Hautdurchblutung und Rekapillarisierungszeit beobachten, Bilanz',
      'Hygiene: Händedesinfektion, Pflege von Kathetern und Zugängen, Indikation täglich hinterfragen',
      'Prophylaxen, Begleitung der Angehörigen'
    ],
    komplikationen: [
      'Septischer Schock, Multiorganversagen',
      'Akute Nierenschädigung, ARDS, Delir, Gerinnungsstörung (DIC)',
      'Langzeitfolgen: Muskelschwäche, kognitive Einschränkungen, psychische Belastungen'
    ],
    warnzeichen: [
      'Atemfrequenz ab 22/min, Verwirrtheit, systolischer Blutdruck höchstens 100 mmHg bei Infektion',
      'Marmorierte Haut, kalte Extremitäten, kaum Urin',
      'Rasche Verschlechterung trotz Therapie'
    ],
    pruefung: [
      'Sepsis-3-Definition: Organdysfunktion durch fehlregulierte Antwort auf Infektion',
      'qSOFA-Kriterien',
      'Blutkulturen vor Antibiotikagabe, Antibiotika so früh wie möglich',
      'Septischer Schock: Vasopressoren für MAP ab 65 mmHg und erhöhtes Laktat',
      'Pflegerische Früherkennung durch konsequente Vitalzeichenkontrolle'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie Sepsis (AWMF 079-001, Update 2025) und Sepsis-3-Definition (2016). Stand Dezember 2026.',
    atlas: [
      { id: OR.lungURe, rolle: 'Lunge – häufigster Ausgangsort (Pneumonie); auch Zielorgan (ARDS)' },
      { id: OR.niereR, rolle: 'Niere – Urosepsis als Ausgangsort; akute Nierenschädigung als Organversagen' },
      { id: OR.blase, rolle: 'Harnblase – Harnwegsinfekte (z. B. katheterassoziiert) als Sepsisquelle' }
    ],
    fragen: [
      {
        frage: 'Welche Kriterien umfasst der qSOFA?',
        optionen: ['Fieber, Leukozytose, Tachykardie', 'Atemfrequenz ab 22/min, veränderter Bewusstseinszustand, systolischer Blutdruck höchstens 100 mmHg', 'Laktat, CRP, Procalcitonin', 'Schmerz, Rötung, Schwellung'],
        richtig: 1,
        erklaerung: 'Der qSOFA nutzt drei bettseitig erfassbare Zeichen. Er ersetzt nicht die klinische Einschätzung.'
      },
      {
        frage: 'Wann sollen Blutkulturen bei Sepsisverdacht abgenommen werden?',
        optionen: ['Erst nach drei Tagen Antibiotikatherapie', 'Möglichst vor Beginn der Antibiotikatherapie, ohne diese zu verzögern', 'Nur bei Fieber über 40 °C', 'Gar nicht'],
        richtig: 1,
        erklaerung: 'Vor der ersten Antibiotikagabe ist die Chance auf einen Erregernachweis am höchsten – die Therapie darf aber nicht verzögert werden.'
      },
      {
        frage: 'Welche Beobachtung ist ein frühes Sepsiszeichen, das oft übersehen wird?',
        optionen: ['Erhöhte Atemfrequenz', 'Rote Wangen', 'Hunger', 'Leichter Muskelkater'],
        richtig: 0,
        erklaerung: 'Die Atemfrequenz steigt früh, wird aber im Alltag am seltensten gemessen.'
      },
      {
        frage: 'Was kennzeichnet den septischen Schock nach Sepsis-3?',
        optionen: ['Fieber über 39 °C', 'Vasopressorbedarf für einen MAP ab 65 mmHg trotz Volumengabe und erhöhtes Laktat', 'Positive Blutkultur', 'Bradykardie'],
        richtig: 1,
        erklaerung: 'Kreislaufversagen trotz Volumen plus Zeichen der gestörten Zellversorgung (Laktat) definieren den septischen Schock.'
      }
    ],
    meta: meta('s3Sepsis', 'sepsis3', 'thiemesPflege')
  },
  {
    id: 'mrsa',
    name: 'MRSA-Besiedlung und -Infektion',
    synonyme: ['MRSA', 'Methicillin-resistenter Staphylococcus aureus', 'multiresistente Erreger', 'MRE', 'Dekolonisierung', 'Infektionsprävention'],
    fachbereich: 'infektiologie',
    icd: 'U80.0 (Zusatzkode)',
    kurz: 'Staphylococcus aureus mit Resistenz gegen alle Betalaktam-Antibiotika – Schwerpunkt Infektionsprävention und Basishygiene.',
    definition: [
      'MRSA ist ein Staphylococcus-aureus-Stamm, der gegen Methicillin/Oxacillin und damit gegen nahezu alle Betalaktam-Antibiotika (Penicilline, Cephalosporine) resistent ist.',
      'Unterschieden werden Besiedlung (Kolonisation, ohne Krankheitszeichen) und Infektion. Je nach Herkunft: krankenhausassoziiert (HA-MRSA), ambulant erworben (CA-MRSA) und tierassoziiert (LA-MRSA).'
    ],
    aetiologie: [
      'Übertragung vor allem über die Hände (Kontakt), auch über Flächen und Gegenstände',
      'Häufigste Besiedlungsorte: Nasenvorhof, Rachen, Leiste, Achseln, Wunden'
    ],
    pathophysiologie: [
      'Staphylococcus aureus besiedelt bei vielen Menschen die Haut und Schleimhäute. Gelangt er durch Wunden oder Zugänge ins Gewebe, kann er Infektionen auslösen: Wund- und Weichteilinfektionen, Pneumonie, Katheterinfektionen, Sepsis.',
      'Die Resistenz entsteht durch ein verändertes Penicillin-Bindeprotein (mecA-Gen). MRSA ist nicht aggressiver, aber schwerer zu behandeln.'
    ],
    risikofaktoren: [
      'Frühere MRSA-Besiedlung',
      'Krankenhausaufenthalte, Pflegeheimbewohner mit Pflegebedarf, chronische Wunden, Katheter',
      'Antibiotikatherapie in den letzten Monaten, Dialyse',
      'Beruflicher Kontakt zu landwirtschaftlichen Nutztieren (LA-MRSA)'
    ],
    symptome: [
      'Besiedlung: keine Symptome',
      'Infektion: wie bei anderen Staphylokokken – z. B. Abszesse, Wundinfektionen mit Eiter, Rötung, Überwärmung; Fieber; Pneumonie oder Sepsis bei invasiver Infektion'
    ],
    diagnostik: [
      'Aufnahmescreening von Risikopatienten (Abstriche aus Nasenvorhöfen, Rachen, Wunden) nach hausinterner Regel auf Basis der KRINKO-Empfehlung',
      'Kultur bzw. molekularbiologischer Schnelltest, Resistenzbestimmung',
      'Meldepflicht: Nachweis von MRSA in Blut oder Liquor (§ 7 IfSG)'
    ],
    differenzialdiagnosen: [
      'Infektionen durch andere Erreger (z. B. Streptokokken, gramnegative Bakterien)',
      'Andere multiresistente Erreger (z. B. VRE, MRGN)'
    ],
    therapie: [
      'Infektion: Antibiotika, gegen die der Stamm empfindlich ist, laut Antibiogramm – ärztliche Entscheidung',
      'Besiedlung: Dekolonisierung nach Schema (z. B. antiseptische Nasensalbe, Mund- und Rachenspülung, Ganzkörperwaschung), Erfolgskontrolle durch Kontrollabstriche',
      'Fokus- und Wundsanierung, Entfernung besiedelter Fremdkörper wenn möglich'
    ],
    pflege: [
      'Basishygiene konsequent: Händedesinfektion nach den fünf Indikationen der WHO, Flächendesinfektion',
      'Erweiterte Maßnahmen nach hausinternem Hygieneplan: Einzelzimmer oder Kohortierung, Schutzkittel und Handschuhe bei Kontakt, Mund-Nasen-Schutz bei Tätigkeiten mit Aerosolbildung bzw. Besiedlung der Atemwege',
      'Patientenbezogene Pflegeutensilien (Stethoskop, Blutdruckmanschette)',
      'Dekolonisierung anleiten und dokumentieren (Wäsche, Utensilien wechseln)',
      'Information bei Verlegung und Entlassung weitergeben',
      'Patienten und Angehörige aufklären, Stigmatisierung vermeiden – soziale Kontakte sind möglich'
    ],
    komplikationen: [
      'Wundinfektionen, postoperative Infektionen',
      'Pneumonie, katheterassoziierte Infektionen, Sepsis, Endokarditis',
      'Weiterverbreitung auf andere Patienten (nosokomiale Übertragung)',
      'Psychische Belastung durch Isolation'
    ],
    warnzeichen: [
      'Fieber, Rötung und Eiter an Wunden oder Kathetereinstichstellen',
      'Sepsiszeichen bei bekannter Besiedlung',
      'Häufung von Nachweisen auf einer Station (Ausbruch) – Hygienefachpersonal informieren'
    ],
    pruefung: [
      'Hauptübertragungsweg: Hände',
      'Besiedlung vs. Infektion',
      'Händedesinfektion als wichtigste Maßnahme',
      'Schutzkleidung und Isolierung nach Hygieneplan, Dekolonisierung',
      'Meldepflicht bei Nachweis in Blut oder Liquor'
    ],
    aktualitaet: 'Grundlage: KRINKO-Empfehlung zur Prävention und Kontrolle von MRSA (2014) sowie Infektionsschutzgesetz. Konkrete Maßnahmen richten sich nach dem hausinternen Hygieneplan. Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: 'Kein bestimmtes Organ: MRSA betrifft vor allem Haut, Schleimhäute und Wunden.',
    fragen: [
      {
        frage: 'Wie wird MRSA im Krankenhaus hauptsächlich übertragen?',
        optionen: ['Über die Luft auf große Distanz', 'Über die Hände des Personals und Kontakt', 'Über Trinkwasser', 'Über Insekten'],
        richtig: 1,
        erklaerung: 'Die Kontaktübertragung, vor allem über Hände, steht im Vordergrund – daher ist die Händedesinfektion entscheidend.'
      },
      {
        frage: 'Was ist der Unterschied zwischen MRSA-Besiedlung und -Infektion?',
        optionen: ['Es gibt keinen', 'Bei Besiedlung ist der Erreger nachweisbar, verursacht aber keine Krankheitszeichen', 'Besiedlung ist immer gefährlicher', 'Infektion verläuft immer ohne Symptome'],
        richtig: 1,
        erklaerung: 'Viele Menschen tragen MRSA symptomlos; sie können ihn aber weitergeben.'
      },
      {
        frage: 'Welche Meldepflicht besteht nach § 7 IfSG für MRSA?',
        optionen: ['Jede Nasenbesiedlung', 'Nachweis in Blut oder Liquor', 'Keine', 'Nur bei Kindern'],
        richtig: 1,
        erklaerung: 'Meldepflichtig ist der Nachweis aus normalerweise sterilen Materialien wie Blut oder Liquor.'
      }
    ],
    meta: meta('krinkoMrsa', 'thiemesPflege')
  },
  {
    id: 'tuberkulose',
    name: 'Tuberkulose',
    synonyme: ['TB', 'Tbc', 'offene Lungentuberkulose', 'latente tuberkulöse Infektion', 'Mycobacterium tuberculosis'],
    fachbereich: 'infektiologie',
    icd: 'A15–A19',
    kurz: 'Bakterielle Infektionskrankheit durch Mykobakterien, meist der Lunge; Übertragung über die Luft.',
    definition: [
      'Infektionskrankheit durch Bakterien des Mycobacterium-tuberculosis-Komplexes. Am häufigsten ist die Lunge betroffen; grundsätzlich kann jedes Organ befallen sein.',
      'Latente tuberkulöse Infektion: Infektion ohne Krankheitszeichen, nicht ansteckend. Ansteckungsfähige (offene) Lungentuberkulose: Erreger werden über die Atemwege ausgeschieden.'
    ],
    aetiologie: [
      'Übertragung fast immer über eingeatmete Tröpfchenkerne von Menschen mit ansteckungsfähiger Lungentuberkulose, meist erst nach längerem engem Kontakt in geschlossenen Räumen',
      'Extrapulmonale Formen gelten im sozialen Kontakt als nicht ansteckend'
    ],
    pathophysiologie: [
      'Die Erreger werden in der Lunge von Fresszellen aufgenommen, überleben aber darin. Das Immunsystem kapselt sie in Granulomen mit käsiger Nekrose ein. Oft bleibt die Infektion lebenslang latent.',
      'Bei Abwehrschwäche kann die Infektion aktiv werden; typisch ist der Befall der gut belüfteten Lungenoberlappen mit Höhlenbildung (Kavernen), aus denen Erreger ausgehustet werden.',
      'Das Risiko, nach Infektion zu erkranken, liegt bei immunkompetenten Erwachsenen lebenslang bei etwa 5–10 %, bei Kleinkindern und Immungeschwächten deutlich höher (RKI).'
    ],
    risikofaktoren: [
      'Enger Kontakt zu Erkrankten',
      'Herkunft aus oder Aufenthalt in Ländern mit hoher Tuberkulosehäufigkeit',
      'Abwehrschwäche: HIV, Immunsuppression (z. B. TNF-alpha-Blocker), Diabetes, Mangelernährung, Alkohol- und Drogenabhängigkeit, Obdachlosigkeit',
      'Säuglinge, Kleinkinder, ältere Menschen'
    ],
    symptome: [
      'Husten über mehr als zwei bis drei Wochen, evtl. mit Auswurf oder Bluthusten',
      'Allgemeinsymptome (B-Symptome): Fieber, Nachtschweiß, ungewollter Gewichtsverlust',
      'Müdigkeit, Appetitlosigkeit, Brustschmerzen',
      'Oft schleichender Verlauf'
    ],
    diagnostik: [
      'Röntgen- bzw. CT-Thorax',
      'Mikroskopie, Kultur und molekularbiologischer Nachweis aus Sputum (mehrere Proben) mit Resistenztestung',
      'Infektionsnachweis: Interferon-Gamma-Test (IGRA) oder Tuberkulin-Hauttest – unterscheiden nicht zwischen latenter Infektion und Erkrankung',
      'Meldepflicht nach IfSG (Erkrankung und Tod an behandlungsbedürftiger Tuberkulose, Erregernachweis); Umgebungsuntersuchung durch das Gesundheitsamt'
    ],
    differenzialdiagnosen: [
      'Pneumonie anderer Ursache',
      'Lungenkrebs',
      'Sarkoidose',
      'Nicht-tuberkulöse Mykobakteriosen'
    ],
    therapie: [
      'Standardtherapie der unkomplizierten Tuberkulose: Kombination aus vier Wirkstoffen über zwei Monate, danach zwei Wirkstoffe über weitere vier Monate (Gesamtdauer sechs Monate) – nach RKI/DZK; Anpassung bei Resistenzen ärztlich',
      'Regelmäßige, vollständige Einnahme ist entscheidend (sonst Resistenzentwicklung); ggf. überwachte Einnahme',
      'Latente Infektion: präventive Therapie bei erhöhtem Erkrankungsrisiko',
      'Die BCG-Impfung wird von der STIKO in Deutschland seit 1998 nicht mehr empfohlen'
    ],
    pflege: [
      'Bei ansteckungsfähiger Lungentuberkulose: Einzelzimmer (möglichst mit Unterdruck/Schleuse), gute Belüftung, Tür geschlossen',
      'Personal und Besucher: FFP2-Maske; Patient trägt Mund-Nasen-Schutz, wenn andere Personen anwesend sind oder er das Zimmer verlässt',
      'Hustenhygiene anleiten, Sputum sachgerecht gewinnen',
      'Medikamenteneinnahme begleiten, Nebenwirkungen beobachten (u. a. Leberwerte, Sehstörungen, Hautausschlag, Orangefärbung von Urin und Tränen durch Rifampicin)',
      'Ernährung, Gewicht, psychosoziale Begleitung bei langer Isolierung und Stigmatisierung',
      'Die Aufhebung der Isolierung entscheidet der Arzt (Therapieansprechen, Befunde) – unter wirksamer Therapie meist nach zwei bis drei Wochen nicht mehr ansteckend'
    ],
    komplikationen: [
      'Ausbreitung (Miliartuberkulose, tuberkulöse Meningitis)',
      'Bluthusten, Pleuraerguss, narbige Lungenschäden',
      'Resistente Tuberkulose (MDR-/XDR-TB)',
      'Medikamentennebenwirkungen (Hepatotoxizität)'
    ],
    warnzeichen: [
      'Bluthusten, Atemnot',
      'Kopfschmerz, Nackensteife, Bewusstseinsstörung: tuberkulöse Meningitis',
      'Gelbsucht, Übelkeit, Oberbauchschmerz unter Therapie: Leberschädigung',
      'Abbruch der Medikamenteneinnahme'
    ],
    pruefung: [
      'Übertragung aerogen über Tröpfchenkerne',
      'Leitsymptome: Husten über drei Wochen, Fieber, Nachtschweiß, Gewichtsverlust',
      'Schutz: FFP2-Maske für Personal, Mund-Nasen-Schutz für Patienten, Einzelzimmer',
      'Sechsmonatige Kombinationstherapie, Adhärenz entscheidend',
      'Meldepflicht und Umgebungsuntersuchung'
    ],
    aktualitaet: 'Grundlage: RKI-Ratgeber Tuberkulose (aktualisiert 2024) und S2k-Leitlinie Tuberkulose im Erwachsenenalter (DZK, AWMF 020-019, 2022). Stand Dezember 2026.',
    atlas: [
      { id: OR.lungORe, rolle: 'Rechter Oberlappen – bevorzugter Ort der Lungentuberkulose (gut belüftet), Kavernenbildung' },
      { id: OR.lungOLi, rolle: 'Linker Oberlappen – bevorzugter Ort der Lungentuberkulose' },
      { id: OR.bronchus, rolle: 'Bronchien – über sie werden Erreger aus Kavernen ausgehustet' }
    ],
    fragen: [
      {
        frage: 'Welche Schutzmaske tragen Pflegende bei der Versorgung eines Patienten mit offener Lungentuberkulose?',
        optionen: ['Keine', 'Einfacher Mund-Nasen-Schutz', 'FFP2-Maske', 'Nur Schutzbrille'],
        richtig: 2,
        erklaerung: 'Die Erreger werden mit kleinsten Tröpfchenkernen übertragen. FFP2-Masken filtern diese zuverlässig.'
      },
      {
        frage: 'Welche Symptome sind typisch für die Lungentuberkulose?',
        optionen: ['Plötzlicher Brustschmerz und Lähmung', 'Länger anhaltender Husten, Nachtschweiß, Fieber, Gewichtsverlust', 'Durchfall und Erbrechen', 'Juckender Hautausschlag'],
        richtig: 1,
        erklaerung: 'Husten über mehr als zwei bis drei Wochen mit B-Symptomen ist verdächtig.'
      },
      {
        frage: 'Warum ist die regelmäßige Einnahme der Tuberkulosemedikamente so wichtig?',
        optionen: ['Wegen des Geschmacks', 'Unregelmäßige Einnahme fördert Resistenzen und Rückfälle', 'Weil die Medikamente sonst abhängig machen', 'Weil sonst der Blutzucker steigt'],
        richtig: 1,
        erklaerung: 'Mykobakterien wachsen langsam. Nur eine vollständige Kombinationstherapie verhindert resistente Stämme.'
      },
      {
        frage: 'Wie lange dauert die Standardtherapie einer unkomplizierten Tuberkulose?',
        optionen: ['Zehn Tage', 'Sechs Wochen', 'Sechs Monate', 'Lebenslang'],
        richtig: 2,
        erklaerung: 'Zwei Monate Vierfachkombination und vier Monate Zweifachkombination ergeben sechs Monate.'
      }
    ],
    meta: meta('rkiTb', 's2kTb', 'thiemesPflege')
  }
]

export const INTENSIVMEDIZIN: Krankheit[] = [
  {
    id: 'ards',
    name: 'ARDS',
    synonyme: ['akutes Lungenversagen', 'Acute Respiratory Distress Syndrome', 'Schocklunge', 'Bauchlagerung', 'lungenprotektive Beatmung'],
    fachbereich: 'intensivmedizin',
    icd: 'J80',
    kurz: 'Akutes Lungenversagen durch eine diffuse Entzündung der Lunge mit schwerer Sauerstoffaufnahmestörung.',
    definition: [
      'Akut (innerhalb einer Woche nach einem Auslöser) auftretendes Lungenversagen mit beidseitigen Verschattungen in der Bildgebung, die nicht allein durch Herzversagen oder Überwässerung erklärt sind, und schwerer Hypoxämie.',
      'Schweregrad nach Berlin-Definition (2012) über den Horowitz-Quotienten (PaO₂/FiO₂) unter PEEP: mild höchstens 300, moderat höchstens 200, schwer höchstens 100 mmHg. Die globale Definition (2024) bezieht zusätzlich High-Flow-Sauerstoff und die Pulsoxymetrie (SpO₂/FiO₂) ein.'
    ],
    aetiologie: [
      'Direkt (pulmonal): Pneumonie, Aspiration, Lungenkontusion, Inhalationstrauma, Beinahe-Ertrinken',
      'Indirekt (extrapulmonal): Sepsis (häufigste Ursache), Polytrauma, Schock, Pankreatitis, Massivtransfusion'
    ],
    pathophysiologie: [
      'Die Entzündung schädigt die Wand zwischen Alveolen und Kapillaren. Eiweißreiche Flüssigkeit tritt in die Alveolen (nicht kardiales Lungenödem), Surfactant geht verloren, Alveolen kollabieren.',
      'Große Lungenbereiche werden durchblutet, aber nicht belüftet (Shunt) – die Hypoxämie spricht schlecht auf Sauerstoff an. Die Lunge wird steif. Im Verlauf kann es zu Umbau und Fibrose kommen.'
    ],
    risikofaktoren: [
      'Sepsis, schwere Pneumonie, Aspiration',
      'Polytrauma, Massivtransfusion',
      'Alkoholabhängigkeit, höheres Alter',
      'Beatmung mit zu hohen Volumina oder Drücken (beatmungsassoziierte Lungenschädigung)'
    ],
    symptome: [
      'Rasch zunehmende Atemnot, sehr hohe Atemfrequenz',
      'Zyanose, fallende Sauerstoffsättigung trotz Sauerstoffgabe',
      'Einsatz der Atemhilfsmuskulatur, Erschöpfung, Unruhe',
      'Zeichen der auslösenden Erkrankung (z. B. Sepsis)'
    ],
    diagnostik: [
      'Blutgasanalyse (Horowitz-Quotient), Pulsoxymetrie',
      'Röntgen- oder CT-Thorax, Lungenultraschall: beidseitige Verschattungen',
      'Echokardiografie zum Ausschluss eines kardialen Lungenödems',
      'Ursachensuche (Infektion, Aspiration, Trauma)'
    ],
    differenzialdiagnosen: [
      'Kardiales Lungenödem (Linksherzinsuffizienz)',
      'Beidseitige Pneumonie ohne ARDS-Kriterien',
      'Überwässerung, diffuse Alveolarblutung'
    ],
    therapie: [
      'Behandlung der Ursache (z. B. Sepsistherapie, Fokussanierung)',
      'Lungenprotektive Beatmung: niedrige Atemzugvolumina bezogen auf das Idealgewicht, begrenzte Beatmungsdrücke, angepasster PEEP',
      'Bauchlagerung über viele Stunden bei moderatem bis schwerem ARDS',
      'Restriktives Flüssigkeitsmanagement, wenn der Kreislauf es erlaubt',
      'Rettungsverfahren bei schwerstem Verlauf: extrakorporale Membranoxygenierung (ECMO) in Zentren'
    ],
    pflege: [
      'Beatmungs- und Atemüberwachung: Sättigung, Atemfrequenz, Beatmungsparameter, Blutgase nach Anordnung',
      'Bauchlagerung im Team nach Standard: Tubus und Zugänge sichern, Druckstellen (Gesicht, Knie, Brust) schützen, Augenpflege',
      'VAP-Prophylaxe: Oberkörperhochlage (sofern nicht in Bauchlage), Mundpflege, Cuffdruck kontrollieren, geschlossenes Absaugen nach Bedarf',
      'Analgesie, Sedierung und Delir regelmäßig einschätzen (Scores)',
      'Dekubitus-, Thrombose-, Kontrakturprophylaxe, Frühmobilisation sobald möglich',
      'Angehörige begleiten'
    ],
    komplikationen: [
      'Beatmungsassoziierte Pneumonie (VAP)',
      'Barotrauma, Pneumothorax',
      'Multiorganversagen',
      'Langzeitfolgen: Muskelschwäche (ICU-acquired weakness), eingeschränkte Lungenfunktion, Post-Intensive-Care-Syndrom'
    ],
    warnzeichen: [
      'Fallende Sättigung und steigender Sauerstoffbedarf',
      'Plötzlicher Druckanstieg am Beatmungsgerät, einseitig fehlendes Atemgeräusch: Pneumothorax/Tubusverlegung',
      'Kreislaufinstabilität beim Lagerungswechsel'
    ],
    pruefung: [
      'Definition: akut, beidseitige Infiltrate, nicht kardial, Hypoxämie',
      'Horowitz-Quotient und Schweregrade',
      'Häufigste Ursache: Sepsis/Pneumonie',
      'Lungenprotektive Beatmung und Bauchlagerung',
      'VAP-Prophylaxe'
    ],
    aktualitaet: 'Grundlage: Berlin-Definition (2012), neue globale ARDS-Definition (2024), intensivmedizinisches Lehrbuchwissen. Konkrete Beatmungseinstellungen sind ärztliche Aufgabe. Stand Dezember 2026.',
    atlas: LUNGE.map((id) => ({ id, rolle: 'Lungenlappen – diffuse, beidseitige Schädigung (nicht kardiales Lungenödem)' })),
    fragen: [
      {
        frage: 'Welcher Wert wird zur Einteilung des ARDS-Schweregrades nach Berlin-Definition genutzt?',
        optionen: ['Glasgow Coma Scale', 'Horowitz-Quotient (PaO₂/FiO₂)', 'Schockindex', 'Body-Mass-Index'],
        richtig: 1,
        erklaerung: 'Je niedriger das Verhältnis von arteriellem Sauerstoffpartialdruck zur Sauerstoffkonzentration, desto schwerer das ARDS.'
      },
      {
        frage: 'Welche Lagerung verbessert bei moderatem bis schwerem ARDS die Oxygenierung und wird über viele Stunden angewendet?',
        optionen: ['Kopftieflage', 'Bauchlagerung', 'Sitzende Lagerung', 'Seitenlage für fünf Minuten'],
        richtig: 1,
        erklaerung: 'In Bauchlage werden die zuvor kollabierten rückseitigen Lungenabschnitte besser belüftet.'
      },
      {
        frage: 'Was ist die häufigste Ursache eines ARDS?',
        optionen: ['Asthmaanfall', 'Sepsis und Pneumonie', 'Hypertonie', 'Hypoglykämie'],
        richtig: 1,
        erklaerung: 'Direkte (Pneumonie) und indirekte (Sepsis) Lungenschädigung sind die häufigsten Auslöser.'
      }
    ],
    meta: meta('ardsBerlin', 'ardsGlobal', 'thiemesPflege')
  },
  {
    id: 'schock',
    name: 'Schock',
    synonyme: ['Kreislaufschock', 'hypovolämischer Schock', 'kardiogener Schock', 'anaphylaktischer Schock', 'Schockindex', 'distributiver Schock', 'obstruktiver Schock'],
    fachbereich: 'intensivmedizin',
    icd: 'R57, T78.2',
    kurz: 'Lebensbedrohliches Kreislaufversagen mit Missverhältnis zwischen Sauerstoffangebot und -bedarf der Gewebe.',
    definition: [
      'Akutes Kreislaufversagen, bei dem die Organe nicht mehr ausreichend durchblutet und mit Sauerstoff versorgt werden. Unbehandelt führt der Schock zu Organversagen und Tod.',
      'Vier Hauptgruppen: hypovolämisch, kardiogen, distributiv (septisch, anaphylaktisch, neurogen) und obstruktiv (Standl et al. 2018).'
    ],
    aetiologie: [
      'Hypovolämisch: Blutverlust (Trauma, gastrointestinale Blutung), Flüssigkeitsverlust (Erbrechen, Durchfall, Verbrennung)',
      'Kardiogen: Pumpversagen, z. B. großer Herzinfarkt, Herzrhythmusstörungen, Kardiomyopathie',
      'Distributiv: Sepsis, Anaphylaxie, Querschnittverletzung (neurogen)',
      'Obstruktiv: Lungenembolie, Spannungspneumothorax, Herzbeuteltamponade'
    ],
    pathophysiologie: [
      'Der Körper versucht zunächst zu kompensieren: Sympathikusaktivierung mit Tachykardie und Engstellung der Gefäße in Haut, Darm und Niere („Zentralisation“), um Herz und Gehirn zu versorgen.',
      'Gelingt das nicht, entsteht Sauerstoffmangel in den Zellen mit Laktatbildung (Azidose). Es folgen Schäden an Gefäßwänden und Gerinnung, schließlich Multiorganversagen.'
    ],
    risikofaktoren: [
      'Trauma, große Operationen, Blutungsquellen, Gerinnungshemmung',
      'Herzerkrankungen',
      'Infektionen, Immunschwäche',
      'Bekannte schwere Allergien'
    ],
    symptome: [
      'Tachykardie, schwacher Puls, Blutdruckabfall (kann anfangs noch normal sein!)',
      'Blasse, kalte, schweißige oder marmorierte Haut, verlängerte Rekapillarisierungszeit (Ausnahme: warme Haut in frühen Phasen des distributiven Schocks)',
      'Unruhe, Angst, Verwirrtheit bis Bewusstlosigkeit',
      'Schnelle Atmung, verminderte Urinausscheidung',
      'Gestaute Halsvenen bei kardiogenem und obstruktivem Schock, flache Halsvenen bei Volumenmangel',
      'Anaphylaxie: zusätzlich Urtikaria, Schwellungen, Atemnot, Stridor'
    ],
    diagnostik: [
      'Strukturierte Einschätzung nach ABCDE',
      'Vitalzeichen; Schockindex (Herzfrequenz geteilt durch systolischen Blutdruck) – Werte über 1 sprechen für einen Schock',
      'Blutgasanalyse mit Laktat, Hämoglobin, Gerinnung, Blutgruppe',
      'EKG, Ultraschall (Herz, Lunge, Bauch, Hohlvene), Suche nach der Ursache'
    ],
    differenzialdiagnosen: [
      'Vasovagale Synkope (kurz, selbstlimitierend)',
      'Medikamentös bedingte Hypotonie',
      'Die Schockformen untereinander (Therapie unterscheidet sich!)'
    ],
    therapie: [
      'Ursache behandeln: Blutung stillen, Volumen ersetzen; Reperfusion beim Infarkt; Entlastung bei Spannungspneumothorax oder Tamponade; Lyse/Thrombektomie bei Lungenembolie; Antibiotika und Fokussanierung bei Sepsis',
      'Anaphylaxie: Adrenalin intramuskulär als Erstmaßnahme nach Notfallalgorithmus, Allergenzufuhr stoppen',
      'Sauerstoff, Volumentherapie und Katecholamine nach ärztlicher Anordnung',
      'Intensivmedizinische Überwachung'
    ],
    pflege: [
      'Notruf/Reanimationsteam alarmieren, nicht allein lassen',
      'Lagerung nach Schockform: bei Volumenmangel flach mit angehobenen Beinen (nicht bei Kopf-, Thorax- oder Wirbelsäulenverletzung); bei kardiogenem Schock und Atemnot Oberkörper hoch',
      'Vitalzeichen, Bewusstsein, Haut, Rekapillarisierungszeit, Urinausscheidung engmaschig überwachen und dokumentieren',
      'Venöse Zugänge, Volumen- und Blutprodukte nach Anordnung vorbereiten',
      'Wärmeerhalt, Beruhigung'
    ],
    komplikationen: [
      'Multiorganversagen: akute Nierenschädigung, ARDS, Leberversagen',
      'Gerinnungsstörung (DIC)',
      'Herz-Kreislauf-Stillstand'
    ],
    warnzeichen: [
      'Schockindex über 1, steigende Herzfrequenz bei fallendem Blutdruck',
      'Zunehmende Bewusstseinsstörung',
      'Urinausscheidung stark vermindert, steigendes Laktat',
      'Stridor, Gesichtsschwellung nach Medikamentengabe: Anaphylaxie'
    ],
    pruefung: [
      'Vier Schockformen: hypovolämisch, kardiogen, distributiv, obstruktiv',
      'Schockindex',
      'Zentralisation als Kompensation',
      'Lagerung abhängig von der Schockform (keine Beinhochlagerung beim kardiogenen Schock)',
      'Anaphylaxie: Adrenalin i. m. als Erstmaßnahme'
    ],
    aktualitaet: 'Grundlage: Standl et al., Nomenklatur und Differenzierung der Schockformen (Dtsch Arztebl Int 2018), Sepsis-3, intensiv- und notfallmedizinisches Lehrbuchwissen. Stand Dezember 2026.',
    atlas: [
      { id: OR.herz, rolle: 'Herz – Pumpversagen beim kardiogenen Schock; Tamponade beim obstruktiven Schock' },
      { id: OR.vci, rolle: 'Untere Hohlvene – im Ultraschall bei Volumenmangel schmal und atemvariabel' },
      { id: OR.aortaDesc, rolle: 'Absteigende Aorta – Blutungsquelle bei Aortenruptur (hypovolämischer Schock)' }
    ],
    fragen: [
      {
        frage: 'Wie berechnet sich der Schockindex?',
        optionen: ['Systolischer Blutdruck geteilt durch Herzfrequenz', 'Herzfrequenz geteilt durch systolischen Blutdruck', 'Atemfrequenz mal Herzfrequenz', 'Diastolischer Blutdruck minus Puls'],
        richtig: 1,
        erklaerung: 'HF/RRsys: Werte über 1 (z. B. Puls 120, Blutdruck 90 mmHg) weisen auf einen Schock hin.'
      },
      {
        frage: 'Welche Schockform ist eine Lungenembolie zuzuordnen?',
        optionen: ['Hypovolämisch', 'Kardiogen', 'Distributiv', 'Obstruktiv'],
        richtig: 3,
        erklaerung: 'Der Blutfluss wird mechanisch behindert – wie auch beim Spannungspneumothorax und der Herzbeuteltamponade.'
      },
      {
        frage: 'Bei welchem Schock ist die Hochlagerung der Beine ungünstig?',
        optionen: ['Hypovolämischer Schock nach Blutverlust', 'Kardiogener Schock', 'Volumenmangel durch Durchfall', 'Bei keinem'],
        richtig: 1,
        erklaerung: 'Mehr Rückstrom belastet das versagende Herz zusätzlich und kann ein Lungenödem verstärken.'
      },
      {
        frage: 'Was versteht man unter „Zentralisation“?',
        optionen: ['Bewusstlosigkeit', 'Engstellung peripherer Gefäße zugunsten von Herz und Gehirn', 'Fieber', 'Vergrößerung des Herzens'],
        richtig: 1,
        erklaerung: 'Die Haut wird blass und kalt, die Urinausscheidung sinkt – der Körper versorgt bevorzugt lebenswichtige Organe.'
      }
    ],
    meta: meta('schock', 'sepsis3', 'thiemesPflege')
  }
]
