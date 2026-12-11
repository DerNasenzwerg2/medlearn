import type { Wirkstoff } from '../types'
import { Q, wMeta } from '../quellen'

const RR_ERSTGABE = 'Blutdruck und Puls, besonders nach der ersten Gabe und bei Lagewechsel (Orthostase, Sturzgefahr)'
const SCHWANGER = 'Schwangerschaft (fruchtschädigend im 2. und 3. Drittel; Anwendung in der Schwangerschaft nicht empfohlen)'

export const HERZKREISLAUF: Wirkstoff[] = [
  /* ---------- ACE-Hemmer ---------- */
  {
    id: 'ramipril', name: 'Ramipril', gruppe: 'ace-hemmer', untergruppe: 'ACE-Hemmer (Prodrug)',
    mechanismus: 'Hemmt das Angiotensin-Konversionsenzym (ACE): weniger Angiotensin II → Gefäßerweiterung und weniger Aldosteron (weniger Natrium- und Wasserrückhalt). Zugleich wird Bradykinin langsamer abgebaut.',
    indikationen: ['Arterielle Hypertonie', 'Herzinsuffizienz', 'Nach Myokardinfarkt', 'Diabetische und nicht diabetische Nierenerkrankung mit Eiweißausscheidung'],
    kontraindikationen: ['Angioödem in der Vorgeschichte', SCHWANGER, 'Beidseitige Nierenarterienstenose', 'Gleichzeitige Gabe von Sacubitril/Valsartan', 'Kombination mit Aliskiren bei Diabetes oder eingeschränkter Nierenfunktion'],
    nebenwirkungen: ['Trockener Reizhusten (durch Bradykinin)', 'Hyperkaliämie', 'Blutdruckabfall, besonders bei Therapiebeginn', 'Verschlechterung der Nierenfunktion', 'Angioödem (Schwellung von Lippen, Zunge, Rachen) – selten, aber lebensbedrohlich'],
    wechselwirkungen: ['Kaliumsparende Diuretika, Kaliumpräparate, Sartane: Hyperkaliämie', 'NSAR: abgeschwächte Blutdrucksenkung, Gefahr eines Nierenversagens', 'Diuretika: verstärkter Blutdruckabfall', 'Lithium: Spiegelanstieg'],
    applikation: ['p.o.'],
    beobachtung: [RR_ERSTGABE, 'Kalium und Nierenwerte nach Anordnung', 'Husten', 'Schwellungen im Gesicht oder Rachen, Atemnot → Notfall'],
    verabreichung: ['Regelmäßig zur gleichen Tageszeit', 'Kaliumreiche Ersatzsalze nur nach Rücksprache'],
    meta: wMeta()
  },
  {
    id: 'enalapril', name: 'Enalapril', gruppe: 'ace-hemmer', untergruppe: 'ACE-Hemmer (Prodrug)',
    mechanismus: 'Wird in der Leber zum wirksamen Enalaprilat umgewandelt und hemmt das ACE: weniger Angiotensin II und Aldosteron, verzögerter Bradykininabbau.',
    indikationen: ['Arterielle Hypertonie', 'Symptomatische Herzinsuffizienz', 'Asymptomatische linksventrikuläre Dysfunktion'],
    kontraindikationen: ['Angioödem in der Vorgeschichte', SCHWANGER, 'Gleichzeitige Gabe von Sacubitril/Valsartan', 'Kombination mit Aliskiren bei Diabetes oder eingeschränkter Nierenfunktion'],
    nebenwirkungen: ['Reizhusten', 'Schwindel, Blutdruckabfall', 'Hyperkaliämie', 'Nierenfunktionsverschlechterung', 'Angioödem (selten)'],
    wechselwirkungen: ['Kaliumsparende Diuretika, Kaliumpräparate: Hyperkaliämie', 'NSAR: abgeschwächte Wirkung, Nierenrisiko', 'Lithium: Spiegelanstieg'],
    applikation: ['p.o.'],
    beobachtung: [RR_ERSTGABE, 'Kalium und Nierenwerte nach Anordnung', 'Husten, Schwellungen im Gesicht'],
    verabreichung: ['Regelmäßig zur gleichen Tageszeit'],
    meta: wMeta()
  },

  /* ---------- Sartane ---------- */
  {
    id: 'candesartan', name: 'Candesartan', gruppe: 'sartane', untergruppe: 'Angiotensin-II-Rezeptor-Antagonist (AT₁-Blocker)',
    mechanismus: 'Blockiert den AT₁-Rezeptor, sodass Angiotensin II nicht mehr wirken kann: Gefäßerweiterung, weniger Aldosteron. Bradykinin wird nicht beeinflusst – Reizhusten ist deshalb selten.',
    indikationen: ['Arterielle Hypertonie', 'Herzinsuffizienz, z. B. bei Unverträglichkeit von ACE-Hemmern'],
    kontraindikationen: [SCHWANGER, 'Schwere Leberfunktionsstörung oder Cholestase', 'Kombination mit Aliskiren bei Diabetes oder eingeschränkter Nierenfunktion'],
    nebenwirkungen: ['Schwindel, Blutdruckabfall', 'Hyperkaliämie', 'Verschlechterung der Nierenfunktion', 'Angioödem (sehr selten)'],
    wechselwirkungen: ['Kaliumsparende Diuretika, Kaliumpräparate, ACE-Hemmer: Hyperkaliämie', 'NSAR: abgeschwächte Wirkung, Nierenrisiko', 'Lithium: Spiegelanstieg'],
    applikation: ['p.o.'],
    beobachtung: [RR_ERSTGABE, 'Kalium und Nierenwerte nach Anordnung'],
    verabreichung: ['Regelmäßig zur gleichen Tageszeit, unabhängig von den Mahlzeiten'],
    meta: wMeta()
  },
  {
    id: 'valsartan', name: 'Valsartan', gruppe: 'sartane', untergruppe: 'Angiotensin-II-Rezeptor-Antagonist (AT₁-Blocker)',
    mechanismus: 'Blockiert den AT₁-Rezeptor. In Kombination mit Sacubitril (Neprilysin-Hemmer) als ARNI bei Herzinsuffizienz eingesetzt.',
    indikationen: ['Arterielle Hypertonie', 'Herzinsuffizienz', 'Nach Myokardinfarkt'],
    kontraindikationen: [SCHWANGER, 'Schwere Leberfunktionsstörung, Cholestase', 'Kombination mit Aliskiren bei Diabetes oder eingeschränkter Nierenfunktion'],
    nebenwirkungen: ['Schwindel, Blutdruckabfall', 'Hyperkaliämie', 'Nierenfunktionsverschlechterung'],
    wechselwirkungen: ['Kaliumsparende Diuretika, Kaliumpräparate: Hyperkaliämie', 'NSAR: abgeschwächte Wirkung, Nierenrisiko', 'Lithium: Spiegelanstieg'],
    applikation: ['p.o.'],
    beobachtung: [RR_ERSTGABE, 'Kalium und Nierenwerte nach Anordnung', 'Bei Herzinsuffizienz: Gewicht, Ödeme, Atemnot'],
    verabreichung: ['Regelmäßig zur gleichen Tageszeit', 'Sacubitril/Valsartan nie zusammen mit einem ACE-Hemmer (Angioödem-Gefahr; Fachinformation nennt einen Mindestabstand)'],
    meta: wMeta()
  },

  /* ---------- Betablocker ---------- */
  {
    id: 'metoprolol', name: 'Metoprolol', gruppe: 'betablocker', untergruppe: 'β₁-selektiver Betablocker (kardioselektiv)',
    mechanismus: 'Blockiert vorwiegend β₁-Rezeptoren am Herzen: Herzfrequenz, Kontraktionskraft und Sauerstoffverbrauch sinken, die AV-Überleitung wird verlangsamt, die Reninfreisetzung gehemmt.',
    indikationen: ['Arterielle Hypertonie', 'Koronare Herzkrankheit, Angina pectoris, nach Myokardinfarkt', 'Tachykarde Herzrhythmusstörungen', 'Stabile Herzinsuffizienz (bestimmte Zubereitungen)', 'Migräneprophylaxe'],
    kontraindikationen: ['AV-Block II./III. Grades, Sinusknotensyndrom', 'Ausgeprägte Bradykardie, Hypotonie', 'Kardiogener Schock, dekompensierte Herzinsuffizienz', 'Schweres Asthma bronchiale', 'Schwere periphere Durchblutungsstörungen', 'Unbehandeltes Phäochromozytom'],
    nebenwirkungen: ['Bradykardie, Blutdruckabfall', 'Müdigkeit, Schwindel', 'Kalte Hände und Füße', 'Bronchospasmus bei empfindlichen Personen', 'Verschleierung von Hypoglykämie-Warnzeichen (Herzrasen, Zittern)', 'Erektionsstörungen, depressive Verstimmung'],
    wechselwirkungen: ['Verapamil, Diltiazem (besonders i.v.): ausgeprägte Bradykardie, AV-Block', 'Antidiabetika/Insulin: Hypoglykämie wird schlechter bemerkt', 'Andere Antihypertensiva: verstärkte Blutdrucksenkung', 'Clonidin: überschießender Blutdruckanstieg beim Absetzen'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Puls und Blutdruck vor der Gabe – bei auffällig niedrigen Werten Rücksprache', 'Atemnot, pfeifende Atmung', 'Bei Herzinsuffizienz: Gewicht, Ödeme', 'Bei Diabetes: Blutzucker, da Warnzeichen fehlen können'],
    verabreichung: ['Nicht abrupt absetzen (Gefahr von Tachykardie, Angina pectoris, Blutdruckanstieg) – Absetzen nur ausschleichend nach Anordnung', 'Retardtabletten nur teilen, wenn die Packungsbeilage es erlaubt', 'i.v.-Gabe nur unter Monitorüberwachung'],
    meta: wMeta()
  },
  {
    id: 'bisoprolol', name: 'Bisoprolol', gruppe: 'betablocker', untergruppe: 'Hoch β₁-selektiver Betablocker',
    mechanismus: 'Blockiert sehr selektiv β₁-Rezeptoren am Herzen: senkt Herzfrequenz, Kontraktionskraft und Blutdruck.',
    indikationen: ['Arterielle Hypertonie', 'Koronare Herzkrankheit', 'Stabile chronische Herzinsuffizienz'],
    kontraindikationen: ['AV-Block II./III. Grades, Sinusknotensyndrom', 'Symptomatische Bradykardie oder Hypotonie', 'Akute oder dekompensierte Herzinsuffizienz, kardiogener Schock', 'Schweres Asthma bronchiale', 'Unbehandeltes Phäochromozytom'],
    nebenwirkungen: ['Bradykardie, Schwindel', 'Müdigkeit, Kältegefühl in den Extremitäten', 'Verschlechterung einer Herzinsuffizienz zu Beginn', 'Verschleierung von Hypoglykämie-Warnzeichen'],
    wechselwirkungen: ['Verapamil, Diltiazem: Bradykardie, AV-Block', 'Antiarrhythmika: verstärkte Wirkung auf die Erregungsleitung', 'Antidiabetika/Insulin: Hypoglykämie schlechter erkennbar'],
    applikation: ['p.o.'],
    beobachtung: ['Puls und Blutdruck vor der Gabe', 'Bei Herzinsuffizienz: tägliches Gewicht, Ödeme, Atemnot', 'Schwindel und Sturzgefahr'],
    verabreichung: ['Morgens, regelmäßig; nicht abrupt absetzen'],
    meta: wMeta()
  },

  /* ---------- Calciumantagonisten ---------- */
  {
    id: 'amlodipin', name: 'Amlodipin', gruppe: 'calciumantagonisten', untergruppe: 'Calciumantagonist vom Dihydropyridin-Typ',
    mechanismus: 'Hemmt L-Typ-Calciumkanäle vor allem in der glatten Gefäßmuskulatur: Gefäßerweiterung und Blutdrucksenkung. Kaum Wirkung auf die Erregungsleitung im Herzen; lange Wirkdauer.',
    indikationen: ['Arterielle Hypertonie', 'Chronisch stabile Angina pectoris'],
    kontraindikationen: ['Schwere Hypotonie', 'Kardiogener Schock', 'Höhergradige Aortenstenose', 'Hämodynamisch instabile Herzinsuffizienz nach akutem Myokardinfarkt'],
    nebenwirkungen: ['Knöchelödeme', 'Gesichtsrötung (Flush), Kopfschmerzen', 'Schwindel, Herzklopfen', 'Zahnfleischwucherung (selten)'],
    wechselwirkungen: ['CYP3A4-Hemmer (z. B. Clarithromycin): verstärkte Wirkung', 'Simvastatin: Spiegelanstieg (Fachinformation beachten)', 'Andere Antihypertensiva: verstärkte Blutdrucksenkung'],
    applikation: ['p.o.'],
    beobachtung: ['Blutdruck und Puls', 'Knöchelödeme (sprechen kaum auf Diuretika an)', 'Kopfschmerzen, Schwindel'],
    verabreichung: ['Regelmäßig zur gleichen Tageszeit', 'Grapefruitsaft meiden (Fachinformation)'],
    meta: wMeta()
  },
  {
    id: 'verapamil', name: 'Verapamil', gruppe: 'calciumantagonisten', untergruppe: 'Calciumantagonist vom Phenylalkylamin-Typ (kardial wirksam)',
    mechanismus: 'Hemmt Calciumkanäle am Herzen (Sinus- und AV-Knoten, Arbeitsmyokard) und in Gefäßen: senkt Herzfrequenz, verlangsamt die AV-Überleitung, verringert die Kontraktionskraft.',
    indikationen: ['Supraventrikuläre Tachykardien', 'Frequenzkontrolle bei Vorhofflimmern/-flattern', 'Arterielle Hypertonie', 'Angina pectoris'],
    kontraindikationen: ['AV-Block II./III. Grades, Sinusknotensyndrom', 'Kardiogener Schock, dekompensierte Herzinsuffizienz', 'Vorhofflimmern bei Präexzitation (WPW-Syndrom)', 'Gleichzeitige i.v.-Gabe von Betablockern'],
    nebenwirkungen: ['Obstipation (häufig)', 'Bradykardie, AV-Block', 'Blutdruckabfall, Schwindel', 'Knöchelödeme, Flush'],
    wechselwirkungen: ['Betablocker: Bradykardie, AV-Block, Herzinsuffizienz', 'Digoxin: Spiegelanstieg', 'Hemmt CYP3A4 und P-Glykoprotein: Spiegelanstieg z. B. von Simvastatin und Dabigatran'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Puls (Frequenz und Regelmäßigkeit), Blutdruck', 'Bei i.v.-Gabe: kontinuierliches EKG-Monitoring', 'Stuhlgang (Obstipationsprophylaxe)'],
    verabreichung: ['i.v. nur langsam unter Monitorüberwachung', 'Retardtabletten nicht zerkleinern, sofern nicht ausdrücklich erlaubt'],
    meta: wMeta()
  },

  /* ---------- Diuretika ---------- */
  {
    id: 'furosemid', name: 'Furosemid', gruppe: 'diuretika', untergruppe: 'Schleifendiuretikum',
    mechanismus: 'Hemmt den Na⁺-K⁺-2Cl⁻-Cotransporter im dicken aufsteigenden Teil der Henle-Schleife: starke, schnell einsetzende Ausscheidung von Natrium und Wasser. Wirkt auch bei eingeschränkter Nierenfunktion.',
    indikationen: ['Ödeme bei Herz-, Nieren- oder Lebererkrankungen', 'Akute Herzinsuffizienz, Lungenödem', 'Arterielle Hypertonie (v. a. bei eingeschränkter Nierenfunktion)'],
    kontraindikationen: ['Anurie', 'Schwere Hypokaliämie oder Hyponatriämie', 'Hypovolämie, Dehydratation', 'Leberkoma (Coma hepaticum)', 'Überempfindlichkeit gegen Sulfonamide (Kreuzallergie möglich)'],
    nebenwirkungen: ['Hypokaliämie, Hyponatriämie, Hypomagnesiämie', 'Dehydratation, Blutdruckabfall, Thromboseneigung durch Bluteindickung', 'Anstieg von Harnsäure (Gicht) und Blutzucker', 'Hörstörungen bei schneller i.v.-Gabe hoher Mengen'],
    wechselwirkungen: ['Digitalisglykoside: Hypokaliämie verstärkt deren Toxizität', 'Aminoglykoside, Vancomycin: verstärkte Ohr- und Nierenschädigung', 'Lithium: Spiegelanstieg', 'NSAR: abgeschwächte Wirkung', 'Glukokortikoide: verstärkter Kaliumverlust'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Ein- und Ausfuhr (Bilanz), tägliches Gewicht zur gleichen Zeit', 'Blutdruck, Puls, Exsikkosezeichen (trockene Schleimhäute, stehende Hautfalten, Verwirrtheit)', 'Elektrolyte nach Anordnung, Muskelschwäche oder Rhythmusstörungen als Hinweis auf Hypokaliämie', 'Sturzgefahr durch Harndrang und Blutdruckabfall'],
    verabreichung: ['In der Regel morgens geben, damit die Nachtruhe nicht gestört wird', 'i.v. langsam injizieren', 'Toilettengang bzw. Hilfsmittel (Urinflasche, Steckbecken, Klingel) in Reichweite'],
    meta: wMeta()
  },
  {
    id: 'torasemid', name: 'Torasemid', gruppe: 'diuretika', untergruppe: 'Schleifendiuretikum',
    mechanismus: 'Hemmt wie Furosemid den Na⁺-K⁺-2Cl⁻-Cotransporter in der Henle-Schleife; längere Wirkdauer als Furosemid.',
    indikationen: ['Ödeme bei Herzinsuffizienz, Nieren- oder Lebererkrankung', 'Arterielle Hypertonie'],
    kontraindikationen: ['Anurie', 'Leberkoma', 'Hypotonie, Hypovolämie', 'Schwere Elektrolytstörungen', 'Überempfindlichkeit gegen Sulfonylharnstoffe/Sulfonamide'],
    nebenwirkungen: ['Elektrolytstörungen (v. a. Hypokaliämie)', 'Dehydratation, Blutdruckabfall', 'Anstieg von Harnsäure und Blutzucker'],
    wechselwirkungen: ['Digitalisglykoside: erhöhte Toxizität bei Hypokaliämie', 'Lithium: Spiegelanstieg', 'NSAR: abgeschwächte Wirkung', 'Nieren- und ohrschädigende Arzneimittel'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Gewicht, Bilanz, Ödeme', 'Blutdruck, Exsikkosezeichen', 'Elektrolyte nach Anordnung'],
    verabreichung: ['Morgens geben', 'Toilettengang und Sturzprophylaxe einplanen'],
    meta: wMeta()
  },
  {
    id: 'hydrochlorothiazid', name: 'Hydrochlorothiazid (HCT)', gruppe: 'diuretika', untergruppe: 'Thiaziddiuretikum',
    mechanismus: 'Hemmt den Na⁺-Cl⁻-Cotransporter im frühen distalen Tubulus; mäßig starke, länger anhaltende Wirkung. Senkt die Calciumausscheidung.',
    indikationen: ['Arterielle Hypertonie (oft in Kombination)', 'Ödeme', 'Herzinsuffizienz (ergänzend)'],
    kontraindikationen: ['Anurie, schwere Niereninsuffizienz', 'Therapieresistente Hypokaliämie, Hyponatriämie, Hyperkalzämie', 'Symptomatische Hyperurikämie (Gicht)', 'Überempfindlichkeit gegen Sulfonamide'],
    nebenwirkungen: ['Hypokaliämie, Hyponatriämie (besonders bei älteren Menschen), Hyperkalzämie', 'Anstieg von Harnsäure und Blutzucker', 'Lichtempfindlichkeit; erhöhtes Risiko für hellen Hautkrebs bei Langzeitanwendung', 'Orthostatische Hypotonie'],
    wechselwirkungen: ['Lithium: Spiegelanstieg', 'Digitalisglykoside: Toxizität bei Hypokaliämie', 'NSAR: abgeschwächte Wirkung'],
    applikation: ['p.o.'],
    beobachtung: ['Blutdruck, Gewicht', 'Elektrolyte nach Anordnung; Verwirrtheit kann auf Hyponatriämie hinweisen', 'Hautveränderungen; Sonnenschutz'],
    verabreichung: ['Morgens geben'],
    meta: wMeta(Q.bfarmRhb)
  },
  {
    id: 'spironolacton', name: 'Spironolacton', gruppe: 'diuretika', untergruppe: 'Aldosteronantagonist (kaliumsparendes Diuretikum)',
    mechanismus: 'Blockiert Mineralokortikoid-(Aldosteron-)Rezeptoren im spätdistalen Tubulus und Sammelrohr: mehr Natrium- und Wasserausscheidung, weniger Kaliumausscheidung. Wirkung setzt verzögert ein.',
    indikationen: ['Herzinsuffizienz (zusätzlich zur Basistherapie)', 'Aszites und Ödeme bei Leberzirrhose', 'Primärer Hyperaldosteronismus', 'Therapieresistente Hypertonie'],
    kontraindikationen: ['Hyperkaliämie', 'Anurie, schwere Niereninsuffizienz', 'Hyponatriämie'],
    nebenwirkungen: ['Hyperkaliämie (gefährlich: Herzrhythmusstörungen)', 'Gynäkomastie, Brustspannen, Zyklusstörungen', 'Hyponatriämie, Verschlechterung der Nierenfunktion'],
    wechselwirkungen: ['ACE-Hemmer, Sartane, Kaliumpräparate, Trimethoprim: Hyperkaliämie', 'NSAR: Hyperkaliämie und Nierenrisiko', 'Digoxin: Spiegelanstieg möglich'],
    applikation: ['p.o.'],
    beobachtung: ['Kalium und Nierenwerte nach Anordnung', 'Herzrhythmus, Muskelschwäche', 'Gewicht, Ödeme, Bauchumfang bei Aszites'],
    verabreichung: ['Kaliumreiche Ersatzsalze und Kaliumpräparate nur nach ärztlicher Rücksprache'],
    meta: wMeta()
  }
]
