import type { Wirkstoff } from '../types'
import { Q, wMeta } from '../quellen'

const BLUTUNG = 'Blutungszeichen: Hämatome, Zahnfleisch- und Nasenbluten, Blut in Urin oder Stuhl (auch Teerstuhl), Bluterbrechen, Kopfschmerz oder Bewusstseinsänderung (Hirnblutung)'
const KEIN_IM = 'Keine i.m.-Injektionen (Gefahr großer Muskelhämatome)'
const NSAR_WW = 'NSAR, ASS, andere Thrombozytenaggregationshemmer, SSRI: erhöhtes Blutungsrisiko'

export const GERINNUNG: Wirkstoff[] = [
  /* ---------- Heparine ---------- */
  {
    id: 'heparin', name: 'Heparin (unfraktioniert)', gruppe: 'heparine', untergruppe: 'Unfraktioniertes Heparin (UFH)',
    mechanismus: 'Bindet an Antithrombin und beschleunigt dessen Hemmwirkung auf Thrombin (Faktor IIa) und Faktor Xa um ein Vielfaches. Wirkt sofort nach i.v.-Gabe; kurze Wirkdauer, gut steuerbar. Überwachung meist über die aPTT.',
    indikationen: ['Thromboseprophylaxe', 'Behandlung von Thrombosen und Lungenembolien', 'Akutes Koronarsyndrom', 'Antikoagulation bei extrakorporalen Verfahren (z. B. Dialyse, Herz-Lungen-Maschine)'],
    kontraindikationen: ['Heparininduzierte Thrombozytopenie Typ II (HIT II), auch in der Vorgeschichte', 'Akute Blutungen, erhöhte Blutungsneigung', 'Frische Operationen oder Verletzungen an Gehirn, Rückenmark oder Auge', 'Rückenmarksnahe Punktionen und Anästhesien ohne Einhaltung der empfohlenen Zeitabstände'],
    nebenwirkungen: ['Blutungen', 'HIT II: Abfall der Thrombozyten mit paradoxen Thrombosen, typischerweise einige Tage nach Beginn', 'Hämatome an der Einstichstelle', 'Hyperkaliämie, Anstieg der Leberwerte', 'Osteoporose bei Langzeitanwendung'],
    wechselwirkungen: [NSAR_WW, 'Andere Antikoagulanzien: additive Wirkung'],
    applikation: ['i.v.', 's.c.'],
    beobachtung: [BLUTUNG, 'Thrombozytenzahl nach Anordnung (HIT-Erkennung)', 'aPTT-Kontrollen zeitgerecht und nach Anordnung', 'Einstichstellen'],
    verabreichung: ['Hochrisikoarzneimittel: Zubereitung für Perfusoren im Vier-Augen-Prinzip kontrollieren, Spritze vollständig beschriften', 'Mengenangaben in Internationalen Einheiten (IE) – unterschiedliche Konzentrationen der Ampullen beachten', 's.c. in eine abgehobene Bauchhautfalte; Einstichstelle nicht reiben', KEIN_IM],
    merke: 'Gegenmittel bei Überdosierung: Protamin (nach ärztlicher Anordnung).',
    hochrisiko: true,
    meta: wMeta(Q.apsAmts)
  },
  {
    id: 'enoxaparin', name: 'Enoxaparin', gruppe: 'heparine', untergruppe: 'Niedermolekulares Heparin (NMH)',
    mechanismus: 'Verstärkt über Antithrombin vor allem die Hemmung von Faktor Xa, weniger von Thrombin. Gleichmäßigere Wirkung als unfraktioniertes Heparin; Routinekontrollen meist nicht nötig. Wird über die Niere ausgeschieden.',
    indikationen: ['Thromboseprophylaxe (z. B. perioperativ, bei Immobilität)', 'Behandlung von tiefer Venenthrombose und Lungenembolie', 'Akutes Koronarsyndrom'],
    kontraindikationen: ['HIT II, auch in der Vorgeschichte', 'Akute, klinisch relevante Blutung', 'Rückenmarksnahe Anästhesie/Punktion ohne Einhaltung der Zeitabstände', 'Schwere Niereninsuffizienz (Anpassung oder Alternative nach ärztlicher Entscheidung)'],
    nebenwirkungen: ['Blutungen, Hämatome an der Einstichstelle', 'HIT (seltener als bei unfraktioniertem Heparin)', 'Anstieg der Leberwerte, Hyperkaliämie'],
    wechselwirkungen: [NSAR_WW, 'Andere Antikoagulanzien: additive Wirkung'],
    applikation: ['s.c.', 'i.v.'],
    beobachtung: [BLUTUNG, 'Thrombozyten und Nierenfunktion nach Anordnung', 'Einstichstellen auf Hämatome'],
    verabreichung: ['Fertigspritze: Luftblase nicht entfernen (sonst Wirkstoffverlust)', 'Tief s.c. in eine abgehobene Bauchhautfalte, Falte während der Injektion halten, Einstichstelle nicht reiben', 'Injektionsstellen wechseln', KEIN_IM],
    hochrisiko: true,
    meta: wMeta(Q.apsAmts)
  },

  /* ---------- DOAK ---------- */
  {
    id: 'apixaban', name: 'Apixaban', gruppe: 'doak', untergruppe: 'Direkter Faktor-Xa-Hemmer',
    mechanismus: 'Hemmt Faktor Xa direkt und reversibel, ohne Antithrombin. Wirkt schnell nach Einnahme und klingt relativ rasch wieder ab.',
    indikationen: ['Schlaganfallprophylaxe bei nicht valvulärem Vorhofflimmern', 'Behandlung und Rezidivprophylaxe von Venenthrombose und Lungenembolie', 'Thromboseprophylaxe nach Hüft- oder Kniegelenkersatz'],
    kontraindikationen: ['Akute, klinisch relevante Blutung', 'Lebererkrankung mit Gerinnungsstörung', 'Gleichzeitige andere Antikoagulation (außer bei Umstellung)', 'Mechanische Herzklappen (DOAK dort nicht geeignet)'],
    nebenwirkungen: ['Blutungen (Nase, Zahnfleisch, Magen-Darm, Harnwege)', 'Anämie', 'Übelkeit'],
    wechselwirkungen: ['Starke CYP3A4- und P-Glykoprotein-Hemmer (z. B. Azol-Antimykotika, HIV-Proteasehemmer): Spiegelanstieg', 'Starke Induktoren (Rifampicin, Carbamazepin, Phenytoin, Johanniskraut): Wirkverlust', NSAR_WW],
    applikation: ['p.o.'],
    beobachtung: [BLUTUNG, 'Nierenfunktion nach Anordnung', 'Regelmäßige Einnahme – eine vergessene Gabe bedeutet wegen der kurzen Wirkdauer schnell fehlenden Schutz'],
    verabreichung: ['Unabhängig von Mahlzeiten', 'Laut Fachinformation zerkleinert über eine Magensonde gabefähig', 'Vor Eingriffen Pausierung nach ärztlicher Anordnung', KEIN_IM],
    merke: 'Es gibt ein spezifisches Gegenmittel für Faktor-Xa-Hemmer (Andexanet alfa).',
    hochrisiko: true,
    meta: wMeta()
  },
  {
    id: 'rivaroxaban', name: 'Rivaroxaban', gruppe: 'doak', untergruppe: 'Direkter Faktor-Xa-Hemmer',
    mechanismus: 'Hemmt Faktor Xa direkt und reversibel.',
    indikationen: ['Schlaganfallprophylaxe bei nicht valvulärem Vorhofflimmern', 'Behandlung und Rezidivprophylaxe von Venenthrombose und Lungenembolie', 'Thromboseprophylaxe nach Hüft- oder Kniegelenkersatz', 'In niedriger Dosierung zusätzlich bei KHK/pAVK (Kombination mit ASS)'],
    kontraindikationen: ['Akute, klinisch relevante Blutung', 'Lebererkrankung mit Gerinnungsstörung', 'Schwangerschaft und Stillzeit', 'Mechanische Herzklappen'],
    nebenwirkungen: ['Blutungen', 'Anämie', 'Schwindel, Übelkeit'],
    wechselwirkungen: ['Starke CYP3A4- und P-Glykoprotein-Hemmer: Spiegelanstieg', 'Starke Induktoren (Rifampicin, Carbamazepin, Johanniskraut): Wirkverlust', NSAR_WW],
    applikation: ['p.o.'],
    beobachtung: [BLUTUNG, 'Nierenfunktion nach Anordnung', 'Regelmäßige Einnahme'],
    verabreichung: ['Die höheren Wirkstärken müssen zusammen mit einer Mahlzeit eingenommen werden (sonst schlechtere Aufnahme)', 'Zerkleinern ist laut Fachinformation möglich', 'Vor Eingriffen Pausierung nach ärztlicher Anordnung', KEIN_IM],
    hochrisiko: true,
    meta: wMeta()
  },
  {
    id: 'dabigatran', name: 'Dabigatran', gruppe: 'doak', untergruppe: 'Direkter Thrombinhemmer',
    mechanismus: 'Die Vorstufe Dabigatranetexilat wird im Körper zu Dabigatran umgewandelt, das Thrombin (Faktor IIa) direkt und reversibel hemmt. Wird überwiegend über die Niere ausgeschieden.',
    indikationen: ['Schlaganfallprophylaxe bei nicht valvulärem Vorhofflimmern', 'Behandlung und Rezidivprophylaxe von Venenthrombose und Lungenembolie', 'Thromboseprophylaxe nach Hüft- oder Kniegelenkersatz'],
    kontraindikationen: ['Schwere Niereninsuffizienz', 'Akute, klinisch relevante Blutung', 'Mechanische Herzklappen', 'Gleichzeitige Gabe bestimmter starker P-Glykoprotein-Hemmer (z. B. systemisches Ketoconazol, Dronedaron)'],
    nebenwirkungen: ['Blutungen', 'Bauchschmerzen, Sodbrennen, Verdauungsbeschwerden'],
    wechselwirkungen: ['P-Glykoprotein-Hemmer (z. B. Verapamil, Amiodaron): Spiegelanstieg', 'Induktoren (Rifampicin, Johanniskraut): Wirkverlust', NSAR_WW],
    applikation: ['p.o.'],
    beobachtung: [BLUTUNG, 'Nierenfunktion (besonders bei älteren Menschen und Exsikkose)', 'Magenbeschwerden'],
    verabreichung: ['Kapseln im Ganzen schlucken – nicht öffnen (sonst deutlich stärkere Aufnahme und Blutungsgefahr)', 'Vor Feuchtigkeit geschützt in der Originalverpackung aufbewahren', KEIN_IM],
    merke: 'Spezifisches Gegenmittel: Idarucizumab.',
    hochrisiko: true,
    meta: wMeta()
  },

  /* ---------- Vitamin-K-Antagonist ---------- */
  {
    id: 'phenprocoumon', name: 'Phenprocoumon', gruppe: 'vka', untergruppe: 'Vitamin-K-Antagonist (Cumarinderivat)',
    mechanismus: 'Hemmt die Vitamin-K-Epoxid-Reduktase in der Leber. Dadurch werden weniger funktionsfähige Gerinnungsfaktoren II, VII, IX und X (sowie Protein C und S) gebildet. Wirkung setzt erst nach Tagen ein und hält nach dem Absetzen lange an. Steuerung über den INR-Wert.',
    indikationen: ['Langzeitantikoagulation, z. B. bei mechanischen Herzklappen', 'Vorhofflimmern', 'Behandlung und Rezidivprophylaxe von Thrombosen und Lungenembolien'],
    kontraindikationen: ['Erhöhte Blutungsneigung, akute Blutung', 'Schwangerschaft (fruchtschädigend)', 'Schwere Leberfunktionsstörung', 'Fehlende Möglichkeit zuverlässiger Einnahme und INR-Kontrolle'],
    nebenwirkungen: ['Blutungen', 'Selten Hautnekrosen zu Therapiebeginn', 'Haarausfall', 'Leberschäden'],
    wechselwirkungen: ['Sehr viele Wechselwirkungen – jede neue Medikation prüfen lassen', 'Wirkverstärkung u. a. durch NSAR, ASS, Amiodaron, viele Antibiotika, längerfristig Paracetamol', 'Wirkabschwächung u. a. durch Rifampicin, Carbamazepin, Johanniskraut', 'Stark schwankende Zufuhr Vitamin-K-reicher Lebensmittel (z. B. Kohl, Spinat) verändert die Wirkung'],
    applikation: ['p.o.'],
    beobachtung: [BLUTUNG, 'INR-Werte nach Plan; Ergebnisse vor der nächsten Gabe beachten', 'Gerinnungspass/Antikoagulanzien-Ausweis vorhanden?'],
    verabreichung: ['Die Tagesmenge kann sich je nach INR ändern – exakt nach aktuellem ärztlichem Plan geben', 'Vitamin-K-reiche Lebensmittel nicht meiden, sondern gleichmäßig verzehren', KEIN_IM],
    merke: 'Gegenmittel: Vitamin K (wirkt verzögert), bei bedrohlicher Blutung Gerinnungsfaktorenkonzentrat (PPSB) – beides nur nach Anordnung.',
    hochrisiko: true,
    meta: wMeta(Q.apsAmts)
  }
]
