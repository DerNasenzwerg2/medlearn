import type { Krankheit } from './types'
import { meta } from './quellen'
import { OR } from '../anatomie/organs'

export const GASTROENTEROLOGIE: Krankheit[] = [
  {
    id: 'ulkuskrankheit',
    name: 'Gastroduodenale Ulkuskrankheit',
    synonyme: ['Magengeschwür', 'Zwölffingerdarmgeschwür', 'Ulcus ventriculi', 'Ulcus duodeni', 'Ulkusblutung', 'Helicobacter pylori'],
    fachbereich: 'gastroenterologie',
    icd: 'K25–K27',
    kurz: 'Schleimhautdefekt in Magen oder Zwölffingerdarm, der tiefer als die Schleimhaut reicht – meist durch Helicobacter pylori oder NSAR.',
    definition: [
      'Ein Ulkus (Geschwür) ist ein Defekt der Magen- oder Duodenalwand, der über die Schleimhaut hinaus bis in die Muskelschicht der Schleimhaut (Lamina muscularis mucosae) oder tiefer reicht. Oberflächlichere Defekte heißen Erosionen.',
      'Ulcus ventriculi (Magen) und Ulcus duodeni (Zwölffingerdarm) werden als peptische Ulkuskrankheit zusammengefasst.'
    ],
    aetiologie: [
      'Infektion mit Helicobacter pylori (häufigste Ursache)',
      'Medikamente: NSAR (z. B. Ibuprofen, Diclofenac, Acetylsalicylsäure), besonders in Kombination mit Kortikosteroiden, Antikoagulanzien oder SSRI',
      'Stressulkus bei schwer kranken Intensivpatienten',
      'Selten: Gastrinom (Zollinger-Ellison-Syndrom), Tumoren'
    ],
    pathophysiologie: [
      'Ein Ulkus entsteht, wenn schädigende Faktoren (Magensäure, Pepsin) die schützenden Faktoren (Schleim, Bikarbonat, Durchblutung, Prostaglandine) überwiegen.',
      'Helicobacter pylori schädigt die Schleimhaut direkt und verändert die Säureregulation. NSAR hemmen die Bildung schützender Prostaglandine.'
    ],
    risikofaktoren: [
      'Helicobacter-pylori-Infektion',
      'Einnahme von NSAR, besonders im Alter und in Kombination mit Gerinnungshemmern oder Kortikosteroiden',
      'Rauchen, Alkohol',
      'Schwere Allgemeinerkrankung (Intensivstation)'
    ],
    symptome: [
      'Oberbauchschmerzen: beim Magenulkus oft nach dem Essen, beim Duodenalulkus eher nüchtern und nachts, Besserung durch Essen (nicht zuverlässig)',
      'Völlegefühl, Übelkeit, Appetitlosigkeit',
      'Häufig symptomarm – besonders unter NSAR; Erstmanifestation dann als Blutung'
    ],
    diagnostik: [
      'Gastroskopie (Magenspiegelung) mit Biopsie: sichert die Diagnose, schließt Karzinom aus, ermöglicht Blutstillung',
      'Helicobacter-Nachweis (Biopsie-Urease-Test, Histologie, Atemtest, Stuhl-Antigentest)',
      'Bei Blutung: Hämoglobin, Gerinnung, Blutgruppe, Kreislaufüberwachung'
    ],
    differenzialdiagnosen: [
      'Magenkarzinom',
      'Refluxkrankheit, funktionelle Dyspepsie',
      'Gallenkolik, Pankreatitis',
      'Herzinfarkt (Hinterwand – Oberbauchschmerz!)'
    ],
    therapie: [
      'Säurehemmung mit Protonenpumpenhemmern',
      'Eradikation von Helicobacter pylori durch Kombinationstherapie (Antibiotika plus Säureblocker) mit anschließender Erfolgskontrolle',
      'Auslösende Medikamente (NSAR) nach ärztlicher Prüfung absetzen oder schützen',
      'Ulkusblutung: endoskopische Blutstillung, Kreislaufstabilisierung, ggf. Transfusion',
      'Perforation: Notfalloperation'
    ],
    pflege: [
      'Beobachtung auf Blutungszeichen: Bluterbrechen (kaffeesatzartig oder frisch), Teerstuhl, Blässe, Tachykardie, Blutdruckabfall',
      'Bei Blutungsverdacht: Arzt sofort informieren, Nüchternheit, venöser Zugang, Vitalzeichen engmaschig',
      'Schmerzeinschätzung; NSAR-Einnahme erfragen',
      'Beratung: Rauchstopp, Alkohol reduzieren, Medikamente nur nach Rücksprache, Eradikationstherapie vollständig einnehmen'
    ],
    komplikationen: [
      'Blutung (häufigste Komplikation)',
      'Perforation in die freie Bauchhöhle mit Peritonitis',
      'Penetration in Nachbarorgane (z. B. Pankreas)',
      'Magenausgangsstenose durch Narben'
    ],
    warnzeichen: [
      'Bluterbrechen oder kaffeesatzartiges Erbrechen, Teerstuhl: obere GI-Blutung – Notfall',
      'Plötzlicher, heftiger Bauchschmerz mit brettharter Bauchdecke: Perforation',
      'Schwindel, Blässe, Tachykardie, Blutdruckabfall: Volumenmangel'
    ],
    pruefung: [
      'Hauptursachen: Helicobacter pylori und NSAR',
      'Teerstuhl und Kaffeesatzerbrechen als Blutungszeichen',
      'Gastroskopie mit Biopsie (Karzinomausschluss)',
      'Eradikationstherapie',
      'Perforation: brettharter Bauch'
    ],
    aktualitaet: 'Grundlage: S2k-Leitlinie Helicobacter pylori und gastroduodenale Ulkuskrankheit (DGVS, AWMF 021-001). Eradikationsschemata ändern sich mit der Resistenzlage – ärztliche Aufgabe. Stand Dezember 2026.',
    atlas: [
      { id: OR.magen, rolle: 'Magen – Ort des Ulcus ventriculi (der Zwölffingerdarm ist im Modell nicht enthalten)' }
    ],
    fragen: [
      {
        frage: 'Was ist die häufigste Ursache eines gastroduodenalen Ulkus?',
        optionen: ['Stress im Beruf', 'Helicobacter-pylori-Infektion', 'Scharfe Gewürze', 'Kaffeekonsum'],
        richtig: 1,
        erklaerung: 'Helicobacter pylori und NSAR sind die beiden Hauptursachen. Ernährung spielt eine geringe Rolle.'
      },
      {
        frage: 'Welche Beobachtung weist auf eine Blutung aus einem Ulkus hin?',
        optionen: ['Heller, fettiger Stuhl', 'Schwarzer, klebriger Teerstuhl', 'Grüner Stuhl', 'Bleistiftstuhl'],
        richtig: 1,
        erklaerung: 'Blut aus dem oberen Verdauungstrakt wird durch Magensäure und Verdauung schwarz (Teerstuhl, Meläna).'
      },
      {
        frage: 'Ein Patient mit bekanntem Ulkus klagt über plötzliche, heftigste Bauchschmerzen, die Bauchdecke ist bretthart. Woran denken Sie?',
        optionen: ['Obstipation', 'Perforation mit Peritonitis', 'Reflux', 'Harnwegsinfekt'],
        richtig: 1,
        erklaerung: 'Der Durchbruch des Ulkus in die Bauchhöhle reizt das Bauchfell – ein chirurgischer Notfall.'
      }
    ],
    meta: meta('s2kHp', 'thiemesPflege')
  },
  {
    id: 'leberzirrhose',
    name: 'Leberzirrhose',
    synonyme: ['Zirrhose', 'Schrumpfleber', 'Ösophagusvarizen', 'hepatische Enzephalopathie', 'Aszites'],
    fachbereich: 'gastroenterologie',
    icd: 'K70.3, K74',
    kurz: 'Endstadium chronischer Lebererkrankungen: bindegewebiger Umbau mit Funktionsverlust und Pfortaderhochdruck.',
    definition: [
      'Irreversibler Umbau der Leber mit Zerstörung der Läppchen- und Gefäßstruktur, Bindegewebsvermehrung (Fibrose) und Bildung von Regeneratknoten.',
      'Folgen sind eine eingeschränkte Leberfunktion und ein Pfortaderhochdruck (portale Hypertension). Kompensierte Zirrhose: noch ohne Komplikationen; dekompensiert: mit Aszites, Varizenblutung, Enzephalopathie oder Gelbsucht.'
    ],
    aetiologie: [
      'Alkohol (in Deutschland häufigste Ursache)',
      'Metabolische Fettlebererkrankung (MASLD/MASH) bei Übergewicht und Diabetes',
      'Chronische Virushepatitis B und C',
      'Seltener: Autoimmunhepatitis, cholestatische Erkrankungen, Hämochromatose, Morbus Wilson'
    ],
    pathophysiologie: [
      'Chronische Schädigung führt zu Entzündung und Narbenbildung. Der Blutfluss durch die Leber wird behindert – der Druck in der Pfortader steigt.',
      'Das Blut sucht Umgehungswege (Kollateralen): Krampfadern in der Speiseröhre (Ösophagusvarizen), am Magen, um den Nabel. Die Milz vergrößert sich.',
      'Die Leber bildet weniger Eiweiß (Albumin, Gerinnungsfaktoren) und entgiftet schlechter (Ammoniak → Enzephalopathie, Bilirubin → Ikterus). Albuminmangel und Pfortaderhochdruck fördern Aszites.'
    ],
    risikofaktoren: [
      'Chronischer Alkoholkonsum',
      'Übergewicht, Typ-2-Diabetes',
      'Risikofaktoren für Hepatitis B/C (z. B. intravenöser Drogenkonsum, ungeschützter Sex, frühere Bluttransfusionen)'
    ],
    symptome: [
      'Anfangs unspezifisch: Müdigkeit, Leistungsminderung, Druck im rechten Oberbauch',
      'Leberhautzeichen: Gefäßsternchen (Spider naevi), Palmarerythem, Lackzunge, Bauchglatze, Gynäkomastie',
      'Ikterus, Juckreiz',
      'Aszites (Bauchwasser), Ödeme, Muskelschwund',
      'Blutungsneigung (Hämatome, Zahnfleischbluten)',
      'Hepatische Enzephalopathie: Konzentrationsstörung, Schläfrigkeit, Verwirrtheit, Flattertremor (Asterixis) bis Koma'
    ],
    diagnostik: [
      'Labor: Leberwerte, Albumin, Gerinnung (Quick/INR), Bilirubin, Blutbild (Thrombozyten erniedrigt), Ammoniak bei Enzephalopathie',
      'Ultraschall, Elastografie (Lebersteifigkeit)',
      'Gastroskopie zur Suche nach Varizen',
      'Ursachensuche (Hepatitisserologie, Eisen, Autoantikörper)',
      'Schweregrad: Child-Pugh-Klassifikation (A–C) und MELD-Score'
    ],
    differenzialdiagnosen: [
      'Aszites anderer Ursache: Herzinsuffizienz, Tumor (Peritonealkarzinose), Nephrotisches Syndrom',
      'Akutes Leberversagen',
      'Verwirrtheit anderer Ursache (Hypoglykämie, Alkoholintoxikation, Entzug, Subduralhämatom)'
    ],
    therapie: [
      'Ursache behandeln: strikte Alkoholkarenz, antivirale Therapie, Gewichtsreduktion',
      'Aszites: Kochsalzrestriktion, Diuretika, Parazentese (Punktion) mit Albumingabe, ggf. TIPS',
      'Varizen: Primärprophylaxe (z. B. nichtselektive Betablocker oder Gummibandligatur); akute Blutung als Notfall (Endoskopie, Antibiotikaprophylaxe, Vasokonstriktoren)',
      'Hepatische Enzephalopathie: Auslöser behandeln (Infektion, Blutung, Obstipation, Elektrolytstörung), Lactulose, ggf. Rifaximin',
      'Ernährung: ausreichend Energie und Eiweiß (keine Eiweißrestriktion), Spätmahlzeit',
      'Lebertransplantation als Option im Endstadium'
    ],
    pflege: [
      'Täglich Gewicht und Bauchumfang (gleiche Stelle markieren), Flüssigkeitsbilanz',
      'Bewusstsein und Orientierung beobachten (Enzephalopathie), Schriftprobe, Flattertremor',
      'Stuhlgang regelmäßig fördern (Abführmaßnahmen nach Anordnung) – Obstipation begünstigt Enzephalopathie',
      'Blutungsprophylaxe: weiche Zahnbürste, elektrischer Rasierer, Blutungszeichen beobachten',
      'Hautpflege bei Juckreiz und Ödemen, Dekubitusprophylaxe',
      'Ernährungsberatung, Unterstützung bei Alkoholabstinenz, wertschätzende Haltung'
    ],
    komplikationen: [
      'Ösophagusvarizenblutung (lebensbedrohlich)',
      'Hepatische Enzephalopathie bis Coma hepaticum',
      'Spontan bakterielle Peritonitis (SBP)',
      'Hepatorenales Syndrom (Nierenversagen)',
      'Hepatozelluläres Karzinom'
    ],
    warnzeichen: [
      'Bluterbrechen, Teerstuhl, Kreislaufinstabilität: Varizenblutung – Notfall',
      'Zunehmende Schläfrigkeit, Verwirrtheit, Flattertremor: Enzephalopathie',
      'Fieber, Bauchschmerzen, Verschlechterung des Allgemeinzustands bei Aszites: Verdacht auf SBP',
      'Abnehmende Urinmenge'
    ],
    pruefung: [
      'Folgen des Pfortaderhochdrucks: Varizen, Aszites, Splenomegalie, Caput medusae',
      'Folgen der Syntheseschwäche: Gerinnungsstörung, Albuminmangel',
      'Hepatische Enzephalopathie: Ammoniak, Flattertremor; Obstipation vermeiden',
      'Täglich Gewicht und Bauchumfang',
      'Child-Pugh-Klassifikation'
    ],
    aktualitaet: 'Grundlage: S2k-Leitlinie Komplikationen der Leberzirrhose (DGVS, AWMF 021-017, Veröffentlichung 2019; Gültigkeit laut AWMF-Register abgelaufen, Aktualisierung prüfen). Stand Dezember 2026.',
    atlas: [
      { id: OR.leber, rolle: 'Leber – bindegewebiger Umbau, Funktionsverlust' },
      { id: OR.milz, rolle: 'Milz – vergrößert durch den Pfortaderhochdruck (Splenomegalie)' },
      { id: OR.oesophagus, rolle: 'Speiseröhre – Krampfadern (Ösophagusvarizen) als Umgehungskreislauf' },
      { id: OR.magen, rolle: 'Magen – Fundusvarizen und portal-hypertensive Gastropathie' }
    ],
    fragen: [
      {
        frage: 'Welche Komplikation der Leberzirrhose entsteht durch den Pfortaderhochdruck?',
        optionen: ['Ösophagusvarizen', 'Hypoglykämie', 'Hyperthyreose', 'Nierensteine'],
        richtig: 0,
        erklaerung: 'Das Blut umgeht die Leber über Kollateralen. Die Venen der Speiseröhre erweitern sich zu Varizen, die lebensbedrohlich bluten können.'
      },
      {
        frage: 'Warum wird bei hepatischer Enzephalopathie auf regelmäßigen Stuhlgang geachtet?',
        optionen: ['Um Gewicht zu reduzieren', 'Weil bei Obstipation mehr Ammoniak aus dem Darm aufgenommen wird', 'Um den Blutdruck zu senken', 'Weil sonst Aszites entsteht'],
        richtig: 1,
        erklaerung: 'Darmbakterien bilden Ammoniak. Lactulose und regelmäßiger Stuhlgang verringern die Aufnahme.'
      },
      {
        frage: 'Welche Pflegemaßnahme dient der Verlaufskontrolle bei Aszites?',
        optionen: ['Blutzuckertagesprofil', 'Tägliches Wiegen und Messen des Bauchumfangs', 'Pupillenkontrolle', 'Peak-Flow-Messung'],
        richtig: 1,
        erklaerung: 'Gewicht und Bauchumfang zeigen Zu- oder Abnahme der Flüssigkeit; immer unter gleichen Bedingungen messen.'
      },
      {
        frage: 'Wozu wird bei Leberzirrhose eine weiche Zahnbürste empfohlen?',
        optionen: ['Wegen Mundsoor', 'Wegen der erhöhten Blutungsneigung', 'Wegen Zahnfleischwucherung', 'Wegen Geschmacksstörungen'],
        richtig: 1,
        erklaerung: 'Die Leber bildet weniger Gerinnungsfaktoren, zudem sind die Thrombozyten oft erniedrigt.'
      }
    ],
    meta: meta('s2kZirrhose', 'thiemesPflege')
  },
  {
    id: 'chronisch-entzuendliche-darmerkrankungen',
    name: 'Morbus Crohn und Colitis ulcerosa',
    synonyme: ['CED', 'chronisch-entzündliche Darmerkrankung', 'Morbus Crohn', 'Colitis ulcerosa', 'IBD'],
    fachbereich: 'gastroenterologie',
    icd: 'K50, K51',
    kurz: 'Chronisch-entzündliche Darmerkrankungen mit schubweisem Verlauf – meist Beginn im jungen Erwachsenenalter.',
    definition: [
      'Morbus Crohn: chronische Entzündung, die den gesamten Verdauungstrakt vom Mund bis zum After befallen kann, bevorzugt das terminale Ileum. Typisch: diskontinuierlicher (segmentaler) Befall, alle Wandschichten betroffen (transmural).',
      'Colitis ulcerosa: chronische Entzündung nur des Dickdarms, beginnt im Rektum und breitet sich kontinuierlich nach oben aus; betroffen ist nur die Schleimhaut.'
    ],
    aetiologie: [
      'Ursache nicht vollständig geklärt: Zusammenspiel aus genetischer Veranlagung, gestörter Darmbarriere, Darmflora und überschießender Immunantwort',
      'Umweltfaktoren: Rauchen erhöht das Risiko für Morbus Crohn und verschlechtert dessen Verlauf'
    ],
    pathophysiologie: [
      'Eine fehlgeleitete Immunreaktion gegen Bestandteile der Darmflora unterhält eine chronische Entzündung. Bei Morbus Crohn reicht sie durch alle Wandschichten – dadurch entstehen Fisteln, Abszesse und Engstellen.',
      'Bei der Colitis ulcerosa entstehen oberflächliche Geschwüre der Schleimhaut, die bluten. Bei langem Verlauf steigt das Risiko für Dickdarmkrebs.'
    ],
    risikofaktoren: [
      'Familiäre Belastung',
      'Rauchen (Morbus Crohn)',
      'Erkrankungsgipfel im jungen Erwachsenenalter'
    ],
    symptome: [
      'Morbus Crohn: Bauchschmerzen (oft rechter Unterbauch), Durchfälle meist ohne Blut, Gewichtsverlust, Fieber, Fisteln und Abszesse am After',
      'Colitis ulcerosa: blutig-schleimige Durchfälle, schmerzhafter Stuhldrang (Tenesmen), Bauchkrämpfe',
      'Extraintestinale Beteiligung: Gelenkentzündungen, Hautveränderungen (Erythema nodosum), Augenentzündungen, Gallenwegsentzündung (PSC, v. a. bei Colitis ulcerosa)',
      'Schubweiser Verlauf mit beschwerdearmen Phasen'
    ],
    diagnostik: [
      'Ileokoloskopie mit Biopsien (Diagnosesicherung, Unterscheidung)',
      'Labor: Entzündungswerte, Blutbild (Anämie), Eisen, Vitamin B12; Calprotectin im Stuhl',
      'Darmultraschall, MRT des Dünndarms (Morbus Crohn), Gastroskopie',
      'Stuhluntersuchung zum Ausschluss infektiöser Ursachen'
    ],
    differenzialdiagnosen: [
      'Infektiöse Darmentzündungen (z. B. Clostridioides difficile)',
      'Reizdarmsyndrom',
      'Zöliakie',
      'Appendizitis (bei Schmerzen im rechten Unterbauch), Divertikulitis, Kolorektales Karzinom'
    ],
    therapie: [
      'Schubtherapie und Erhaltungstherapie nach Schweregrad und Befallsmuster: Aminosalicylate (v. a. Colitis ulcerosa), Kortikosteroide im Schub, Immunsuppressiva, Biologika und weitere zielgerichtete Wirkstoffe – ärztliche Entscheidung',
      'Rauchstopp (Morbus Crohn)',
      'Ernährungstherapie, Ausgleich von Mangelzuständen',
      'Operation bei Komplikationen; bei Colitis ulcerosa kann die Entfernung des Dickdarms (Proktokolektomie) heilend sein',
      'Krebsvorsorge durch regelmäßige Koloskopien bei langjährigem Verlauf'
    ],
    pflege: [
      'Stuhlbeobachtung: Häufigkeit, Konsistenz, Blut, Schleim; Flüssigkeitsbilanz',
      'Haut- und Analpflege, Fistelversorgung',
      'Ernährung: Gewicht kontrollieren, im Schub angepasste Kost nach Ernährungsberatung',
      'Toilette gut erreichbar, Intimsphäre wahren, Scham ansprechen',
      'Psychosoziale Begleitung (chronische Erkrankung im jungen Alter), Selbsthilfegruppen',
      'Stomaversorgung nach Operation'
    ],
    komplikationen: [
      'Morbus Crohn: Fisteln, Abszesse, Stenosen mit Ileus',
      'Colitis ulcerosa: schwere Blutung, toxisches Megakolon (lebensbedrohliche Dickdarmerweiterung), Perforation',
      'Mangelernährung, Anämie, Osteoporose, Wachstumsstörung bei Kindern',
      'Erhöhtes Risiko für Kolorektales Karzinom'
    ],
    warnzeichen: [
      'Aufgetriebener, schmerzhafter Bauch, Fieber, Tachykardie: toxisches Megakolon',
      'Starke Blutung mit Kreislaufzeichen',
      'Zeichen eines Darmverschlusses (Erbrechen, Stuhl- und Windverhalt)',
      'Ausgeprägte Exsikkose bei sehr häufigen Durchfällen'
    ],
    pruefung: [
      'Morbus Crohn: ganzer Verdauungstrakt, segmental, transmural, Fisteln',
      'Colitis ulcerosa: nur Dickdarm, vom Rektum aus kontinuierlich, nur Schleimhaut, blutige Durchfälle',
      'Rauchen schadet beim Morbus Crohn',
      'Toxisches Megakolon als Notfall',
      'Erhöhtes Darmkrebsrisiko'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinien Morbus Crohn (AWMF 021-004, 2024) und Colitis ulcerosa (AWMF 021-009) der DGVS. Medikamentöse Optionen erweitern sich rasch – ärztliche Aufgabe. Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: 'Dünn- und Dickdarm sind im 3D-Atlas nicht enthalten.',
    fragen: [
      {
        frage: 'Welche Aussage trifft auf die Colitis ulcerosa zu?',
        optionen: ['Befall des gesamten Verdauungstrakts möglich', 'Kontinuierlicher Befall des Dickdarms vom Rektum aus', 'Typisch sind Fisteln durch alle Wandschichten', 'Rauchen verschlechtert den Verlauf am stärksten'],
        richtig: 1,
        erklaerung: 'Die Colitis ulcerosa betrifft nur den Dickdarm, beginnt im Rektum und breitet sich ohne Lücken aus.'
      },
      {
        frage: 'Welches Merkmal ist typisch für Morbus Crohn?',
        optionen: ['Nur Schleimhautentzündung', 'Segmentaler, transmuraler Befall mit Fistelbildung', 'Beginn immer im Rektum', 'Heilung durch Kolektomie'],
        richtig: 1,
        erklaerung: 'Beim Morbus Crohn sind alle Wandschichten betroffen, gesunde und kranke Abschnitte wechseln sich ab.'
      },
      {
        frage: 'Welche lebensbedrohliche Komplikation ist vor allem bei der Colitis ulcerosa gefürchtet?',
        optionen: ['Toxisches Megakolon', 'Ösophagusvarizen', 'Hirnödem', 'Lungenembolie'],
        richtig: 0,
        erklaerung: 'Eine massive Erweiterung des entzündeten Dickdarms mit Fieber und Tachykardie droht zu perforieren.'
      }
    ],
    meta: meta('s3Crohn', 's3Cu', 'thiemesPflege')
  }
]

export const NEPHROLOGIE: Krankheit[] = [
  {
    id: 'akute-nierenschaedigung',
    name: 'Akute Nierenschädigung',
    synonyme: ['akutes Nierenversagen', 'ANV', 'AKI', 'acute kidney injury', 'prärenal', 'postrenal'],
    fachbereich: 'nephrologie',
    icd: 'N17',
    kurz: 'Plötzlicher Rückgang der Nierenfunktion innerhalb von Stunden bis Tagen – häufig bei Krankenhauspatienten und oft vermeidbar.',
    definition: [
      'Rasche Abnahme der Nierenfunktion, erkennbar an einem Anstieg des Serumkreatinins und/oder einer verminderten Urinausscheidung (Oligurie). Definition und Stadieneinteilung (Stadium 1–3) nach KDIGO.',
      'Häufig reversibel, wenn die Ursache rechtzeitig erkannt und behandelt wird.'
    ],
    aetiologie: [
      'Prärenal (häufigste Form): Minderdurchblutung der Niere durch Volumenmangel (Erbrechen, Durchfall, Blutung, zu wenig Trinken), Herzinsuffizienz, Sepsis, Blutdruckabfall',
      'Renal (intrarenal): Schädigung der Niere selbst, z. B. akute Tubulusnekrose nach Schock, nierenschädigende Substanzen (Kontrastmittel, NSAR, bestimmte Antibiotika), Glomerulonephritis, Rhabdomyolyse',
      'Postrenal: Abflussbehinderung des Harns, z. B. Prostatavergrößerung, Steine, Tumor, verstopfter Blasenkatheter'
    ],
    pathophysiologie: [
      'Sinkt die glomeruläre Filtrationsrate, werden harnpflichtige Substanzen (Kreatinin, Harnstoff), Kalium, Säuren und Wasser nicht mehr ausreichend ausgeschieden.',
      'Folgen: Überwässerung, Hyperkaliämie (Gefahr von Herzrhythmusstörungen), metabolische Azidose, Urämie.'
    ],
    risikofaktoren: [
      'Höheres Alter, chronische Nierenerkrankung, Diabetes, Herzinsuffizienz',
      'Sepsis, große Operationen, Volumenmangel',
      'Nierenschädigende Medikamente und Kontrastmittel, besonders in Kombination (z. B. NSAR + ACE-Hemmer + Diuretikum)'
    ],
    symptome: [
      'Verminderte Urinmenge (Oligurie) bis fehlende Urinausscheidung (Anurie) – kann aber auch normal bleiben',
      'Gewichtszunahme, Ödeme, Atemnot bei Überwässerung',
      'Übelkeit, Müdigkeit, Verwirrtheit (Urämie)',
      'Herzrhythmusstörungen bei Hyperkaliämie'
    ],
    diagnostik: [
      'Serumkreatinin im Verlauf, Urinausscheidung stündlich bzw. bilanziert',
      'Elektrolyte (v. a. Kalium), Blutgasanalyse (Azidose), Harnstoff',
      'Urinuntersuchung (Eiweiß, Blut, Sediment)',
      'Ultraschall der Nieren und Blase: Harnstau? Restharn?',
      'Medikamentenliste prüfen'
    ],
    differenzialdiagnosen: [
      'Bisher unbekannte chronische Niereninsuffizienz',
      'Harnverhalt (Blase prall gefüllt)',
      'Kreatininanstieg ohne Nierenschaden (z. B. durch bestimmte Medikamente, Muskelmasse)'
    ],
    therapie: [
      'Ursache beseitigen: Volumen bei Mangel, Kreislauf stabilisieren, Infektion behandeln, Abflusshindernis beheben (Katheter)',
      'Nierenschädigende Medikamente absetzen oder anpassen; Dosierungen aller Medikamente an die Nierenfunktion anpassen (ärztliche Aufgabe)',
      'Flüssigkeits- und Elektrolytmanagement, Behandlung der Hyperkaliämie',
      'Nierenersatzverfahren (Dialyse) bei lebensbedrohlichen Komplikationen'
    ],
    pflege: [
      'Genaue Ein- und Ausfuhrbilanz, tägliches Wiegen',
      'Urinmenge, -farbe und -beschaffenheit beobachten; Blasenkatheter auf Durchgängigkeit prüfen',
      'Vitalzeichen, Ödeme, Atmung (Überwässerung), Bewusstsein',
      'Monitoring bei Hyperkaliämie nach Anordnung',
      'Bei Risikopatienten: ausreichende Flüssigkeitszufuhr nach Anordnung, an nierenschädigende Medikamente denken und ansprechen',
      'Infektionsprophylaxe, Hautpflege, Mundpflege'
    ],
    komplikationen: [
      'Hyperkaliämie mit Herzrhythmusstörungen bis Herzstillstand',
      'Lungenödem durch Überwässerung',
      'Metabolische Azidose, Urämie (Perikarditis, Enzephalopathie)',
      'Übergang in eine chronische Nierenerkrankung'
    ],
    warnzeichen: [
      'Deutlicher Rückgang der Urinmenge – rechtzeitig melden',
      'Atemnot, Rasselgeräusche, rasche Gewichtszunahme: Überwässerung',
      'Muskelschwäche, Bradykardie, Rhythmusstörungen: Verdacht auf Hyperkaliämie',
      'Volle, schmerzhafte Blase bei fehlender Urinausscheidung: Harnverhalt'
    ],
    pruefung: [
      'Prärenal – renal – postrenal',
      'Hyperkaliämie als gefährlichste akute Komplikation',
      'KDIGO: Kreatininanstieg und/oder verminderte Urinausscheidung',
      'Bilanzierung und tägliches Wiegen',
      'Postrenal: an verstopften Katheter und Harnverhalt denken'
    ],
    aktualitaet: 'Grundlage: KDIGO Clinical Practice Guideline for Acute Kidney Injury (2012). Eine Aktualisierung der KDIGO-Leitlinie ist angekündigt – Stand prüfen. Stand Dezember 2026.',
    atlas: [
      { id: OR.niereR, rolle: 'Rechte Niere – renale Schädigung' },
      { id: OR.niereL, rolle: 'Linke Niere – renale Schädigung' },
      { id: OR.blase, rolle: 'Harnblase – postrenale Ursache (Harnverhalt, Abflusshindernis)' }
    ],
    fragen: [
      {
        frage: 'Welche Ursache einer akuten Nierenschädigung ist prärenal?',
        optionen: ['Prostatavergrößerung mit Harnstau', 'Volumenmangel durch Durchfall und Erbrechen', 'Glomerulonephritis', 'Verstopfter Blasenkatheter'],
        richtig: 1,
        erklaerung: 'Prärenal heißt: Die Niere wird zu wenig durchblutet. Harnstau und verstopfter Katheter sind postrenal.'
      },
      {
        frage: 'Welche Elektrolytstörung ist bei akuter Nierenschädigung besonders gefährlich?',
        optionen: ['Hypokaliämie', 'Hyperkaliämie', 'Hypernatriämie', 'Hyperkalzämie'],
        richtig: 1,
        erklaerung: 'Kalium wird über die Niere ausgeschieden. Ein hoher Kaliumspiegel kann lebensbedrohliche Herzrhythmusstörungen auslösen.'
      },
      {
        frage: 'Ein Patient mit Dauerkatheter scheidet seit Stunden keinen Urin aus. Was prüfen Sie zuerst?',
        optionen: ['Blutzucker', 'Durchgängigkeit des Katheters und Füllung der Blase', 'Pupillen', 'Peak-Flow'],
        richtig: 1,
        erklaerung: 'Ein abgeknickter oder verstopfter Katheter ist eine häufige, leicht behebbare postrenale Ursache.'
      }
    ],
    meta: meta('kdigoAki', 'thiemesPflege')
  },
  {
    id: 'chronische-nierenkrankheit',
    name: 'Chronische Nierenkrankheit',
    synonyme: ['chronische Niereninsuffizienz', 'CKD', 'Niereninsuffizienz', 'Dialyse', 'terminale Niereninsuffizienz', 'Urämie'],
    fachbereich: 'nephrologie',
    icd: 'N18',
    kurz: 'Über mehr als drei Monate bestehende Schädigung oder Funktionsminderung der Nieren – oft lange unbemerkt.',
    definition: [
      'Strukturelle oder funktionelle Veränderung der Nieren, die länger als drei Monate besteht und gesundheitliche Bedeutung hat.',
      'Einteilung nach KDIGO anhand der glomerulären Filtrationsrate (G1–G5) und der Albuminausscheidung im Urin (A1–A3). G5 entspricht dem Nierenversagen.'
    ],
    aetiologie: [
      'Diabetes mellitus (diabetische Nephropathie) – häufigste Ursache in Industrieländern',
      'Arterielle Hypertonie (hypertensive Nephropathie)',
      'Glomerulonephritiden, Zystennieren, chronische Harnabflussstörungen',
      'Medikamente, wiederholte akute Nierenschädigungen'
    ],
    pathophysiologie: [
      'Funktionstüchtige Nephrone gehen zugrunde. Die verbleibenden filtern mehr (Hyperfiltration) und werden dadurch zusätzlich geschädigt – ein sich selbst verstärkender Prozess.',
      'Mit sinkender Filtrationsleistung sammeln sich harnpflichtige Substanzen an. Gleichzeitig fallen hormonelle Funktionen aus: weniger Erythropoetin (renale Anämie), weniger aktives Vitamin D (Störung des Knochenstoffwechsels).'
    ],
    risikofaktoren: [
      'Diabetes mellitus, Hypertonie, Übergewicht',
      'Höheres Alter, familiäre Belastung',
      'Rauchen, Herz-Kreislauf-Erkrankungen',
      'Regelmäßige Einnahme nierenschädigender Medikamente (z. B. NSAR)'
    ],
    symptome: [
      'Lange symptomlos',
      'Später: Müdigkeit, Leistungsschwäche (Anämie), Blässe, Juckreiz',
      'Ödeme, Hypertonie, schäumender Urin (Eiweiß)',
      'Spät (Urämie): Übelkeit, Appetitlosigkeit, Harngeruch der Atemluft, Konzentrationsstörung, Wadenkrämpfe'
    ],
    diagnostik: [
      'Geschätzte GFR aus Kreatinin (ggf. Cystatin C)',
      'Albumin-Kreatinin-Quotient im Urin, Urinstatus',
      'Ultraschall der Nieren',
      'Folgeuntersuchungen: Blutbild, Elektrolyte, Kalzium/Phosphat, Parathormon, Säure-Basen-Status'
    ],
    differenzialdiagnosen: [
      'Akute Nierenschädigung (Verlauf beachten)',
      'Harnabflussstörung',
      'Messfehler bei veränderter Muskelmasse'
    ],
    therapie: [
      'Grunderkrankung behandeln: Blutdruck- und Blutzuckereinstellung',
      'Nierenschützende Medikamente nach ärztlicher Entscheidung (z. B. ACE-Hemmer/Sartane, SGLT2-Hemmer)',
      'Nierenschädigende Substanzen vermeiden, Dosierungen anpassen (ärztliche/pharmazeutische Aufgabe)',
      'Behandlung von Anämie, Knochenstoffwechselstörung, Azidose',
      'Im Endstadium: Nierenersatztherapie (Hämodialyse, Peritonealdialyse) oder Nierentransplantation; alternativ konservative palliative Begleitung'
    ],
    pflege: [
      'Gewicht, Blutdruck, Ödeme und Bilanz kontrollieren; Trinkmenge nach ärztlicher Vorgabe (bei Dialysepflicht oft begrenzt)',
      'Shuntarm schützen: kein Blutdruckmessen, keine Blutentnahme oder Infusion, nichts Einschnürendes; Shunt täglich auf Schwirren prüfen',
      'Ernährungsberatung (Kalium, Phosphat, Salz, Eiweiß – individuell nach Stadium)',
      'Hautpflege bei Juckreiz, Infektionsprophylaxe',
      'Begleitung bei Belastung durch Dialyse, Förderung der Selbstständigkeit'
    ],
    komplikationen: [
      'Herz-Kreislauf-Erkrankungen (häufigste Todesursache)',
      'Hyperkaliämie, Überwässerung mit Lungenödem',
      'Renale Anämie, Störungen des Knochen- und Mineralstoffwechsels',
      'Urämie mit Perikarditis, Polyneuropathie, Enzephalopathie',
      'Shuntthrombose oder Shuntinfektion'
    ],
    warnzeichen: [
      'Atemnot, rasche Gewichtszunahme zwischen Dialysen: Überwässerung',
      'Muskelschwäche, langsamer oder unregelmäßiger Puls: Hyperkaliämie',
      'Fehlendes Schwirren am Shunt, Rötung, Schmerzen: Shuntverschluss oder -infektion',
      'Verwirrtheit, starke Übelkeit'
    ],
    pruefung: [
      'Definition: länger als drei Monate; Stadien G1–G5 nach GFR, A1–A3 nach Albuminurie',
      'Häufigste Ursachen: Diabetes und Hypertonie',
      'Renale Anämie durch Erythropoetinmangel',
      'Shuntarm schonen',
      'Hyperkaliämie und Überwässerung als gefährliche Komplikationen'
    ],
    aktualitaet: 'Grundlage: KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD. Stand Dezember 2026.',
    atlas: [
      { id: OR.niereR, rolle: 'Rechte Niere – fortschreitender Nephronverlust, Schrumpfniere' },
      { id: OR.niereL, rolle: 'Linke Niere – fortschreitender Nephronverlust, Schrumpfniere' }
    ],
    fragen: [
      {
        frage: 'Was ist die häufigste Ursache der chronischen Nierenkrankheit in Industrieländern?',
        optionen: ['Nierensteine', 'Diabetes mellitus', 'Harnwegsinfekte', 'Nierentumoren'],
        richtig: 1,
        erklaerung: 'Diabetische und hypertensive Nephropathie sind die häufigsten Ursachen.'
      },
      {
        frage: 'Was ist am Shuntarm eines Dialysepatienten verboten?',
        optionen: ['Hautpflege', 'Blutdruckmessung', 'Bewegungsübungen', 'Tasten des Schwirrens'],
        richtig: 1,
        erklaerung: 'Druck, Stauung und Punktionen können den Shunt verschließen oder infizieren.'
      },
      {
        frage: 'Warum entwickeln Menschen mit chronischer Nierenkrankheit häufig eine Anämie?',
        optionen: ['Durch Eisenüberladung', 'Durch verminderte Bildung von Erythropoetin', 'Durch zu viel Vitamin D', 'Durch Hyperkaliämie'],
        richtig: 1,
        erklaerung: 'Die Niere bildet das Hormon Erythropoetin, das die Blutbildung anregt. Mit sinkender Nierenfunktion sinkt auch dessen Bildung.'
      }
    ],
    meta: meta('kdigoCkd', 'thiemesPflege')
  }
]
