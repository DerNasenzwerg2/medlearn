import type { Wirkstoff } from '../types'
import { Q, wMeta } from '../quellen'

const SUIZID = 'Stimmung, Antrieb und Suizidgedanken – besonders in den ersten Wochen: Der Antrieb kann sich vor der Stimmung bessern'
const SEROTONIN = 'Serotoninsyndrom: Unruhe, Zittern, Muskelzuckungen, Schwitzen, Fieber, Durchfall, Herzrasen'
const NICHT_ABRUPT = 'Nicht abrupt absetzen (Absetzsymptome wie Schwindel, Unruhe, Schlafstörungen) – Ausschleichen nach Anordnung'
const EINNAHME_KONTROLLE = 'Einnahme bei Suizidgefahr beobachten; keine Vorräte beim Patienten sammeln lassen'
const ZNS = 'Alkohol, Opioide und andere zentral dämpfende Stoffe: verstärkte Sedierung und Atemdepression'
const EPS = 'Extrapyramidale Störungen: Frühdyskinesien (z. B. Zungen-Schlund-Krämpfe, Blickkrämpfe), Parkinsonoid, Sitzunruhe (Akathisie), Spätdyskinesien'
const MNS = 'Malignes neuroleptisches Syndrom (selten, lebensbedrohlich): Fieber, Muskelsteife, Bewusstseinsstörung, Kreislaufinstabilität'
const DEMENZ = 'Erhöhte Sterblichkeit und Schlaganfallrisiko bei älteren Menschen mit Demenz'

export const PSYCHE: Wirkstoff[] = [
  /* ---------- Antidepressiva ---------- */
  {
    id: 'sertralin', name: 'Sertralin', gruppe: 'antidepressiva', untergruppe: 'Selektiver Serotonin-Wiederaufnahmehemmer (SSRI)',
    mechanismus: 'Hemmt die Wiederaufnahme von Serotonin in die Nervenendigung; dadurch steht mehr Serotonin im synaptischen Spalt zur Verfügung. Die stimmungsaufhellende Wirkung entwickelt sich erst über Wochen.',
    indikationen: ['Depressive Episoden', 'Angst- und Panikstörungen', 'Zwangsstörungen', 'Posttraumatische Belastungsstörung'],
    kontraindikationen: ['Gleichzeitige Behandlung mit MAO-Hemmern', 'Gleichzeitige Gabe von Pimozid'],
    nebenwirkungen: ['Übelkeit, Durchfall (v. a. zu Beginn)', 'Unruhe, Schlafstörungen, Schwitzen', 'Sexuelle Funktionsstörungen', 'Hyponatriämie (besonders bei älteren Menschen)', 'Erhöhte Blutungsneigung', SEROTONIN],
    wechselwirkungen: ['MAO-Hemmer, Tramadol, Triptane, Linezolid, Johanniskraut: Serotoninsyndrom', 'NSAR, ASS, Antikoagulanzien: erhöhtes Blutungsrisiko'],
    applikation: ['p.o.'],
    beobachtung: [SUIZID, 'Schlaf, Appetit, Unruhe', 'Verwirrtheit oder Schwäche als Hinweis auf Hyponatriämie'],
    verabreichung: [NICHT_ABRUPT, 'Patienten informieren, dass die Wirkung verzögert einsetzt'],
    meta: wMeta()
  },
  {
    id: 'citalopram', name: 'Citalopram', gruppe: 'antidepressiva', untergruppe: 'Selektiver Serotonin-Wiederaufnahmehemmer (SSRI)',
    mechanismus: 'Hemmt selektiv die Serotonin-Wiederaufnahme; Wirkung auf die Stimmung nach einigen Wochen.',
    indikationen: ['Depressive Episoden', 'Panikstörung'],
    kontraindikationen: ['Bekannte QT-Verlängerung oder angeborenes Long-QT-Syndrom', 'Gleichzeitige Gabe anderer QT-verlängernder Arzneimittel', 'Gleichzeitige Behandlung mit MAO-Hemmern'],
    nebenwirkungen: ['Dosisabhängige QT-Verlängerung', 'Übelkeit, Schwitzen, Schlafstörungen', 'Hyponatriämie', 'Erhöhte Blutungsneigung', SEROTONIN],
    wechselwirkungen: ['QT-verlängernde Arzneimittel (z. B. bestimmte Antipsychotika, Makrolide): Herzrhythmusstörungen', 'Serotonerge Arzneimittel: Serotoninsyndrom', 'NSAR, Antikoagulanzien: Blutungsrisiko'],
    applikation: ['p.o.'],
    beobachtung: [SUIZID, 'Herzrhythmus, Schwindel, Synkopen; EKG und Elektrolyte nach Anordnung', 'Natrium bei älteren Menschen'],
    verabreichung: [NICHT_ABRUPT],
    meta: wMeta(Q.bfarmRhb)
  },
  {
    id: 'amitriptylin', name: 'Amitriptylin', gruppe: 'antidepressiva', untergruppe: 'Trizyklisches Antidepressivum (TZA)',
    mechanismus: 'Hemmt die Wiederaufnahme von Noradrenalin und Serotonin. Blockiert zusätzlich Muskarin-, Histamin- und α₁-Rezeptoren – daraus erklären sich Sedierung und viele Nebenwirkungen.',
    indikationen: ['Depressive Erkrankungen', 'Chronische, insbesondere neuropathische Schmerzen (im Rahmen eines Gesamtkonzepts)', 'Prophylaxe chronischer Spannungskopfschmerzen'],
    kontraindikationen: ['Frischer Herzinfarkt, Erregungsleitungsstörungen, QT-Verlängerung', 'Engwinkelglaukom', 'Harnverhalt, Prostatavergrößerung mit Restharn', 'Paralytischer Ileus', 'Delir; gleichzeitige Behandlung mit MAO-Hemmern'],
    nebenwirkungen: ['Anticholinerg: Mundtrockenheit, Obstipation, Harnverhalt, Sehstörungen', 'Müdigkeit, Gewichtszunahme', 'Orthostatische Hypotonie, Herzrhythmusstörungen', 'Verwirrtheit bis Delir, besonders bei älteren Menschen', 'In Überdosis lebensgefährlich (Herzrhythmusstörungen, Krampfanfälle)'],
    wechselwirkungen: ['Andere anticholinerge Arzneimittel: verstärkte Nebenwirkungen', ZNS, 'MAO-Hemmer, serotonerge Arzneimittel: Serotoninsyndrom', 'QT-verlängernde Arzneimittel'],
    applikation: ['p.o.'],
    beobachtung: [SUIZID, 'Puls, Blutdruck, Schwindel und Sturzgefahr', 'Ausscheidung: Harnverhalt, Obstipation', 'Verwirrtheit, Mundtrockenheit (Mundpflege)'],
    verabreichung: ['Meist abends wegen der Müdigkeit', EINNAHME_KONTROLLE, NICHT_ABRUPT],
    merke: 'Bei älteren Menschen steht Amitriptylin auf der PRISCUS-Liste potenziell inadäquater Medikation.',
    meta: wMeta(Q.priscus)
  },
  {
    id: 'mirtazapin', name: 'Mirtazapin', gruppe: 'antidepressiva', untergruppe: 'Noradrenerges und spezifisch serotonerges Antidepressivum (NaSSA)',
    mechanismus: 'Blockiert präsynaptische α₂-Rezeptoren und steigert so die Freisetzung von Noradrenalin und Serotonin; blockiert außerdem Histamin-H₁-Rezeptoren (stark müde machend) und bestimmte Serotoninrezeptoren.',
    indikationen: ['Depressive Episoden, besonders mit Schlafstörungen'],
    kontraindikationen: ['Gleichzeitige Behandlung mit MAO-Hemmern', 'Überempfindlichkeit gegen Mirtazapin'],
    nebenwirkungen: ['Müdigkeit, Benommenheit', 'Appetitsteigerung und Gewichtszunahme', 'Mundtrockenheit, Ödeme', 'Selten Agranulozytose', 'Hyponatriämie'],
    wechselwirkungen: [ZNS, 'Serotonerge Arzneimittel: Serotoninsyndrom'],
    applikation: ['p.o.'],
    beobachtung: [SUIZID, 'Tagesmüdigkeit, Sturzgefahr', 'Gewicht', 'Fieber, Halsschmerzen oder Mundschleimhautentzündung → Blutbild nach Anordnung'],
    verabreichung: ['Abends geben', 'Schmelztabletten zergehen auf der Zunge', NICHT_ABRUPT],
    meta: wMeta()
  },

  /* ---------- Antipsychotika ---------- */
  {
    id: 'haloperidol', name: 'Haloperidol', gruppe: 'antipsychotika', untergruppe: 'Hochpotentes konventionelles Antipsychotikum (Butyrophenon)',
    mechanismus: 'Blockiert stark Dopamin-D₂-Rezeptoren: antipsychotisch, dämpft Erregung, wirkt gegen Übelkeit. Kaum sedierend und kaum anticholinerg, aber häufig extrapyramidale Nebenwirkungen.',
    indikationen: ['Schizophrenie, akute psychotische Zustände', 'Akute Erregungszustände', 'Delir, wenn nicht medikamentöse Maßnahmen nicht ausreichen', 'Übelkeit und Erbrechen (v. a. in der Palliativversorgung)'],
    kontraindikationen: ['Komatöse Zustände, Bewusstseinstrübung durch zentral dämpfende Stoffe', 'Parkinson-Krankheit, Lewy-Körperchen-Demenz', 'QT-Verlängerung, unbehandelte Hypokaliämie, klinisch relevante Herzerkrankung'],
    nebenwirkungen: [EPS, 'QT-Verlängerung, Torsade-de-pointes-Tachykardie', MNS, DEMENZ],
    wechselwirkungen: ['QT-verlängernde Arzneimittel und Diuretika (Hypokaliämie): Rhythmusstörungen', ZNS, 'Levodopa und Dopaminagonisten: gegenseitige Wirkabschwächung'],
    applikation: ['p.o.', 'i.m.', 'i.v.'],
    beobachtung: ['Bewegungsstörungen, Zungen-Schlund-Krämpfe, Sitzunruhe – ärztlich melden', 'Temperatur, Muskeltonus, Bewusstsein (malignes neuroleptisches Syndrom)', 'Puls, Blutdruck; EKG nach Anordnung', 'Sturzgefahr'],
    verabreichung: ['i.v.-Gabe nur unter EKG-Überwachung', 'Tropfen exakt abmessen'],
    meta: wMeta(Q.priscus)
  },
  {
    id: 'risperidon', name: 'Risperidon', gruppe: 'antipsychotika', untergruppe: 'Atypisches Antipsychotikum (2. Generation)',
    mechanismus: 'Blockiert Serotonin-5-HT₂A- und Dopamin-D₂-Rezeptoren.',
    indikationen: ['Schizophrenie', 'Mäßige bis schwere manische Episoden', 'Kurzzeitbehandlung anhaltender Aggression bei Alzheimer-Demenz (eng begrenzt)'],
    kontraindikationen: ['Überempfindlichkeit gegen Risperidon'],
    nebenwirkungen: ['Extrapyramidale Störungen (dosisabhängig)', 'Prolaktinanstieg: Milchfluss, Zyklusstörungen, sexuelle Funktionsstörungen', 'Gewichtszunahme, Müdigkeit', 'Orthostatische Hypotonie', DEMENZ],
    wechselwirkungen: ['Furosemid: bei älteren Menschen mit Demenz erhöhte Sterblichkeit beschrieben', 'Levodopa und Dopaminagonisten: gegenseitige Wirkabschwächung', ZNS],
    applikation: ['p.o.', 'i.m.'],
    beobachtung: ['Bewegungsstörungen, Sitzunruhe', 'Blutdruck und Sturzgefahr', 'Gewicht, Blutzucker', 'Bei Demenz: Zeichen eines Schlaganfalls'],
    verabreichung: ['Depotspritzen nur i.m. und nach Herstellerangaben zubereiten'],
    meta: wMeta()
  },
  {
    id: 'olanzapin', name: 'Olanzapin', gruppe: 'antipsychotika', untergruppe: 'Atypisches Antipsychotikum (2. Generation)',
    mechanismus: 'Blockiert zahlreiche Rezeptoren (u. a. Dopamin-D₂, Serotonin-5-HT₂, Histamin-H₁, Muskarin).',
    indikationen: ['Schizophrenie', 'Manische Episoden, Phasenprophylaxe bei bipolarer Störung'],
    kontraindikationen: ['Engwinkelglaukom', 'Überempfindlichkeit gegen Olanzapin'],
    nebenwirkungen: ['Starke Gewichtszunahme, Anstieg von Blutzucker und Blutfetten', 'Müdigkeit', 'Anticholinerge Effekte (Mundtrockenheit, Obstipation)', 'Depot: Post-Injektions-Syndrom mit Sedierung bis Koma oder Delir', DEMENZ],
    wechselwirkungen: ['Rauchen beschleunigt den Abbau – ein Rauchstopp (z. B. bei Klinikaufnahme) kann den Spiegel deutlich erhöhen', 'Fluvoxamin: Spiegelanstieg', ZNS],
    applikation: ['p.o.', 'i.m.'],
    beobachtung: ['Gewicht, Bauchumfang, Blutzucker', 'Müdigkeit und Sturzgefahr', 'Nach Depotinjektion: Überwachung über mehrere Stunden laut Fachinformation'],
    verabreichung: ['Schmelztabletten sofort auf die Zunge legen', 'Rauchverhalten in der Anamnese erfassen'],
    meta: wMeta()
  },
  {
    id: 'quetiapin', name: 'Quetiapin', gruppe: 'antipsychotika', untergruppe: 'Atypisches Antipsychotikum (2. Generation)',
    mechanismus: 'Blockiert Serotonin-5-HT₂- und Dopamin-D₂-Rezeptoren (relativ schwach) sowie Histamin-H₁- und α₁-Rezeptoren: deutlich sedierend, wenig extrapyramidale Störungen.',
    indikationen: ['Schizophrenie', 'Bipolare Störung (manische und depressive Episoden)', 'Zusatzbehandlung bei Depression (Retardform)'],
    kontraindikationen: ['Gleichzeitige Gabe starker CYP3A4-Hemmer (z. B. Azol-Antimykotika, Clarithromycin, HIV-Proteasehemmer)'],
    nebenwirkungen: ['Müdigkeit, Schwindel', 'Orthostatische Hypotonie, Herzklopfen', 'Gewichtszunahme, Anstieg von Blutzucker und Blutfetten', 'Mundtrockenheit, Obstipation', DEMENZ],
    wechselwirkungen: ['CYP3A4-Hemmer: deutlicher Spiegelanstieg', 'CYP3A4-Induktoren (Carbamazepin, Phenytoin): Wirkverlust', ZNS, 'QT-verlängernde Arzneimittel'],
    applikation: ['p.o.'],
    beobachtung: ['Blutdruck im Liegen/Stehen, Sturzgefahr', 'Gewicht, Blutzucker', 'Müdigkeit'],
    verabreichung: ['Retardtabletten nicht teilen oder zerkleinern', 'Langsam aufstehen lassen (Orthostase)'],
    meta: wMeta()
  },

  /* ---------- Benzodiazepine ---------- */
  {
    id: 'lorazepam', name: 'Lorazepam', gruppe: 'benzodiazepine', untergruppe: 'Benzodiazepin, mittellang wirksam',
    mechanismus: 'Bindet an GABA-A-Rezeptoren und verstärkt die hemmende Wirkung von GABA (häufigere Öffnung der Chloridkanäle): angstlösend, beruhigend, schlafanstoßend, krampflösend, muskelentspannend.',
    indikationen: ['Akute Angst- und Spannungszustände', 'Status epilepticus (i.v.)', 'Prämedikation vor Eingriffen'],
    kontraindikationen: ['Myasthenia gravis', 'Schwere Ateminsuffizienz, Schlafapnoe-Syndrom', 'Schwere Leberinsuffizienz', 'Abhängigkeit von Alkohol, Arzneimitteln oder Drogen in der Vorgeschichte', 'Akute Vergiftung mit Alkohol oder zentral dämpfenden Stoffen'],
    nebenwirkungen: ['Müdigkeit, Benommenheit, verlängerte Reaktionszeit', 'Atemdepression (v. a. i.v. und in Kombination mit Opioiden)', 'Muskelschwäche, Gangunsicherheit, Stürze', 'Erinnerungslücken (anterograde Amnesie)', 'Paradoxe Reaktionen (Unruhe, Aggressivität), besonders bei älteren Menschen', 'Toleranz und Abhängigkeit'],
    wechselwirkungen: [ZNS, 'Opioide: lebensbedrohliche Atemdepression möglich'],
    applikation: ['p.o.', 'sublingual', 'i.v.', 'i.m.'],
    beobachtung: ['Bewusstsein, Atmung und SpO₂ nach Gabe', 'Sturzgefahr, Gangsicherheit', 'Paradoxe Reaktionen', 'Hinweise auf Gewöhnung bei längerer Einnahme'],
    verabreichung: ['Injektionslösung im Kühlschrank lagern (Fachinformation)', 'Sicher aufbewahren (Missbrauchspotenzial), Bestand kontrollieren', 'Längere Einnahme nur nach ärztlicher Verordnung; nicht abrupt absetzen (Entzugssymptome, Krampfanfälle)'],
    merke: 'Gegenmittel bei Benzodiazepin-Überdosierung: Flumazenil – wirkt kürzer als viele Benzodiazepine, daher weiter überwachen.',
    meta: wMeta(Q.priscus)
  },
  {
    id: 'midazolam', name: 'Midazolam', gruppe: 'benzodiazepine', untergruppe: 'Benzodiazepin, kurz wirksam, wasserlöslich',
    mechanismus: 'Verstärkt die GABA-Wirkung am GABA-A-Rezeptor; schneller Wirkeintritt und kurze Wirkdauer.',
    indikationen: ['Sedierung bei diagnostischen und therapeutischen Eingriffen', 'Prämedikation, Narkoseeinleitung, Analgosedierung auf der Intensivstation', 'Akuter Krampfanfall (bukkal, nasal, i.m.)'],
    kontraindikationen: ['Schwere Ateminsuffizienz bzw. akute Atemdepression (außer bei kontrollierter Beatmung)', 'Myasthenia gravis', 'Überempfindlichkeit gegen Benzodiazepine'],
    nebenwirkungen: ['Atemdepression bis Atemstillstand', 'Blutdruckabfall', 'Paradoxe Erregung', 'Erinnerungslücken'],
    wechselwirkungen: ['CYP3A4-Hemmer (z. B. Clarithromycin, Azol-Antimykotika): stark verlängerte Wirkung', 'Opioide und andere zentral dämpfende Stoffe: Atemdepression'],
    applikation: ['i.v.', 'i.m.', 'bukkal', 'nasal', 'p.o.', 'rektal'],
    beobachtung: ['Kontinuierliche Überwachung von Atmung, SpO₂, Bewusstsein und Kreislauf', 'Notfallausrüstung (Beatmungsbeutel, Absaugung) griffbereit'],
    verabreichung: ['Ampullen gibt es in verschiedenen Konzentrationen – Verwechslungsgefahr: Etikett und Anordnung genau abgleichen', 'Hochrisikoarzneimittel bei i.v.-Sedierung: Zubereitung im Vier-Augen-Prinzip'],
    hochrisiko: true,
    meta: wMeta(Q.apsAmts)
  },
  {
    id: 'diazepam', name: 'Diazepam', gruppe: 'benzodiazepine', untergruppe: 'Benzodiazepin, lang wirksam',
    mechanismus: 'Verstärkt die GABA-Wirkung am GABA-A-Rezeptor. Lange Wirkdauer durch wirksame Abbauprodukte – Gefahr der Anreicherung.',
    indikationen: ['Angst-, Spannungs- und Erregungszustände', 'Krampfanfälle (z. B. rektal als Rektaltube)', 'Muskelverspannungen', 'Alkoholentzugssyndrom (nach Anordnung)'],
    kontraindikationen: ['Myasthenia gravis', 'Schwere Ateminsuffizienz, Schlafapnoe-Syndrom', 'Schwere Leberinsuffizienz', 'Abhängigkeitserkrankung in der Vorgeschichte'],
    nebenwirkungen: ['Lang anhaltende Müdigkeit („Hang-over“), Gangunsicherheit, Stürze', 'Atemdepression', 'Verwirrtheit und paradoxe Reaktionen bei älteren Menschen', 'Abhängigkeit', 'Venenreizung bei i.v.-Gabe'],
    wechselwirkungen: [ZNS],
    applikation: ['p.o.', 'rektal', 'i.v.', 'i.m.'],
    beobachtung: ['Bewusstsein, Atmung', 'Sturzgefahr – auch am Folgetag', 'Verwirrtheit bei älteren Menschen'],
    verabreichung: ['i.v. langsam in eine große Vene; nicht mit anderen Arzneimitteln mischen', 'Nicht abrupt absetzen'],
    merke: 'Lang wirksame Benzodiazepine wie Diazepam gelten bei älteren Menschen als potenziell inadäquat (PRISCUS).',
    meta: wMeta(Q.priscus)
  }
]
