import type { Wirkstoff } from '../types'
import { Q, wMeta } from '../quellen'

export const ANALGETIKA: Wirkstoff[] = [
  /* ---------- Nicht-Opioide ---------- */
  {
    id: 'paracetamol', name: 'Paracetamol', gruppe: 'nichtopioide', untergruppe: 'Anilinderivat (nicht saures Analgetikum)',
    mechanismus: 'Hemmt die Prostaglandinbildung vor allem im zentralen Nervensystem; der genaue Mechanismus ist nicht vollständig geklärt. Wirkt schmerzlindernd und fiebersenkend, aber kaum entzündungshemmend.',
    indikationen: ['Leichte bis mäßig starke Schmerzen', 'Fieber'],
    kontraindikationen: ['Schwere Leberfunktionsstörung', 'Überempfindlichkeit gegen Paracetamol'],
    nebenwirkungen: ['Bei Überdosierung schwere, teils tödliche Leberschädigung (Leberzellnekrose)', 'Selten Überempfindlichkeitsreaktionen der Haut', 'Selten Blutbildveränderungen'],
    wechselwirkungen: ['Alkohol und enzyminduzierende Arzneimittel erhöhen das Risiko für Leberschäden', 'Längerfristige Einnahme kann die Wirkung von Vitamin-K-Antagonisten verstärken (INR-Anstieg)'],
    applikation: ['p.o.', 'rektal', 'i.v.'],
    beobachtung: ['Schmerzintensität (z. B. NRS) und Wirkung einschätzen', 'Körpertemperatur bei Fiebersenkung', 'Bei Risikopatienten (Leberschaden, Alkoholabusus, Mangelernährung) auf Zeichen einer Leberschädigung achten'],
    verabreichung: ['Auf Paracetamol in Kombinationspräparaten achten – die Gesamtmenge aus allen Präparaten zählt', 'i.v. als Kurzinfusion; bei Kindern und untergewichtigen Erwachsenen ist die gewichtsbezogene Anordnung besonders genau zu prüfen (bekannte Verwechslungsfehler)'],
    merke: 'Bei Überdosierung gibt es ein Gegenmittel (Acetylcystein) – es wirkt umso besser, je früher es gegeben wird.',
    meta: wMeta()
  },
  {
    id: 'metamizol', name: 'Metamizol', gruppe: 'nichtopioide', untergruppe: 'Pyrazolon (nicht saures Analgetikum)',
    mechanismus: 'Hemmt die Prostaglandinbildung; wirkt stark schmerzlindernd, fiebersenkend und krampflösend auf glatte Muskulatur (spasmolytisch), kaum entzündungshemmend.',
    indikationen: ['Starke akute oder chronische Schmerzen, wenn andere Maßnahmen nicht ausreichen', 'Kolikartige Schmerzen', 'Hohes Fieber, das auf andere Maßnahmen nicht anspricht'],
    kontraindikationen: ['Agranulozytose in der Vorgeschichte oder Störung der Blutbildung', 'Überempfindlichkeit gegen Pyrazolone', 'Akute hepatische Porphyrie', 'Glukose-6-Phosphat-Dehydrogenase-Mangel', 'Letztes Schwangerschaftsdrittel'],
    nebenwirkungen: ['Agranulozytose (selten, aber lebensbedrohlich)', 'Blutdruckabfall bis Schock, besonders bei zu schneller i.v.-Gabe', 'Überempfindlichkeitsreaktionen bis zur Anaphylaxie', 'Harmlose Rotfärbung des Urins durch ein Abbauprodukt'],
    wechselwirkungen: ['Methotrexat: verstärkte Schädigung der Blutbildung', 'Kann die thrombozytenhemmende Wirkung von ASS abschwächen', 'Kann die Spiegel von Ciclosporin senken'],
    applikation: ['p.o.', 'i.v.', 'rektal'],
    beobachtung: ['Blutdruck und Puls während und nach i.v.-Gabe', 'Zeichen einer Agranulozytose: Fieber, Halsschmerzen, schmerzhafte Schleimhautläsionen – sofort ärztlich melden', 'Wirkung auf Schmerzen bzw. Temperatur'],
    verabreichung: ['i.v. nur sehr langsam oder als Kurzinfusion, Patient liegend', 'Patientinnen und Patienten über Warnzeichen einer Agranulozytose informieren'],
    meta: wMeta(Q.bfarmRhb)
  },
  {
    id: 'ibuprofen', name: 'Ibuprofen', gruppe: 'nichtopioide', untergruppe: 'NSAR (Propionsäurederivat)',
    mechanismus: 'Hemmt nicht selektiv die Cyclooxygenasen COX-1 und COX-2 und damit die Bildung von Prostaglandinen: schmerzlindernd, fiebersenkend und entzündungshemmend.',
    indikationen: ['Leichte bis mäßig starke Schmerzen', 'Fieber', 'Entzündliche und degenerative rheumatische Erkrankungen'],
    kontraindikationen: ['Aktive oder wiederholte Magen-Darm-Ulzera bzw. -Blutungen', 'Schwere Herz-, Leber- oder Niereninsuffizienz', 'Analgetika-Asthma (NSAR-Unverträglichkeit)', 'Letztes Schwangerschaftsdrittel'],
    nebenwirkungen: ['Magenbeschwerden, Ulzera, gastrointestinale Blutungen', 'Verschlechterung der Nierenfunktion, Wassereinlagerung, Blutdruckanstieg', 'Erhöhtes kardiovaskuläres Risiko bei längerer Anwendung', 'Bronchospasmus bei Analgetika-Asthma'],
    wechselwirkungen: ['Antikoagulanzien, SSRI und Glukokortikoide: erhöhtes Blutungs- bzw. Ulkusrisiko', 'ACE-Hemmer, Sartane, Diuretika: abgeschwächte Wirkung und Gefahr eines Nierenversagens', 'Lithium und Methotrexat: Spiegelanstieg', 'Kann die thrombozytenhemmende Wirkung von ASS abschwächen'],
    applikation: ['p.o.', 'rektal', 'i.v.', 'topisch'],
    beobachtung: ['Magenschmerzen, Teerstuhl, Bluterbrechen', 'Ausscheidung, Ödeme, Gewicht und Blutdruck', 'Wirkung auf Schmerzen und Temperatur'],
    verabreichung: ['Zu oder nach einer Mahlzeit mit ausreichend Flüssigkeit einnehmen', 'Magenschutz nur nach ärztlicher Anordnung'],
    meta: wMeta()
  },
  {
    id: 'diclofenac', name: 'Diclofenac', gruppe: 'nichtopioide', untergruppe: 'NSAR (Arylessigsäurederivat)',
    mechanismus: 'Hemmt die Cyclooxygenasen und damit die Prostaglandinbildung: schmerzlindernd, entzündungshemmend und fiebersenkend.',
    indikationen: ['Schmerzhafte Entzündungen und Schwellungen', 'Rheumatische Erkrankungen', 'Akute Gichtanfälle', 'Lokal (Gel) bei Prellungen und Zerrungen'],
    kontraindikationen: ['Magen-Darm-Ulzera oder -Blutungen', 'Herzinsuffizienz (NYHA II–IV), koronare Herzkrankheit, pAVK, zerebrovaskuläre Erkrankung', 'Schwere Leber- oder Niereninsuffizienz', 'Analgetika-Asthma', 'Letztes Schwangerschaftsdrittel'],
    nebenwirkungen: ['Magen-Darm-Beschwerden, Ulzera und Blutungen', 'Erhöhtes Risiko für Herzinfarkt und Schlaganfall', 'Nierenfunktionsstörung, Wassereinlagerung', 'Erhöhte Leberwerte'],
    wechselwirkungen: ['Antikoagulanzien, Thrombozytenaggregationshemmer, SSRI: erhöhtes Blutungsrisiko', 'Antihypertensiva und Diuretika: abgeschwächte Wirkung, Nierenfunktion kann sich verschlechtern', 'Lithium, Methotrexat: Spiegelanstieg'],
    applikation: ['p.o.', 'rektal', 'topisch'],
    beobachtung: ['Magenbeschwerden, Zeichen einer Magen-Darm-Blutung', 'Blutdruck, Ödeme, Ausscheidung', 'Wirkung auf Schmerzen und Schwellung'],
    verabreichung: ['Magensaftresistente und retardierte Tabletten nicht teilen oder zerkleinern', 'Gel nicht auf verletzte Haut oder Schleimhäute auftragen'],
    meta: wMeta()
  },
  {
    id: 'ass', name: 'Acetylsalicylsäure (ASS)', gruppe: 'nichtopioide', untergruppe: 'Salicylat; zugleich Thrombozytenaggregationshemmer',
    mechanismus: 'Hemmt die Cyclooxygenase irreversibel (Acetylierung). In Thrombozyten wird dadurch die Thromboxan-Bildung für deren gesamte Lebensdauer blockiert. In höherer Dosierung schmerzlindernd, fiebersenkend und entzündungshemmend.',
    indikationen: ['Hemmung der Thrombozytenaggregation, z. B. nach Herzinfarkt, Stent oder Schlaganfall', 'Akutes Koronarsyndrom', 'Schmerzen und Fieber (heute seltener)'],
    kontraindikationen: ['Magen-Darm-Ulzera, erhöhte Blutungsneigung', 'Analgetika-Asthma', 'Kinder und Jugendliche mit fieberhaften Virusinfekten (Gefahr eines Reye-Syndroms)', 'Letztes Schwangerschaftsdrittel (in analgetischer Dosierung)', 'Schwere Leber-, Nieren- oder Herzinsuffizienz'],
    nebenwirkungen: ['Blutungen (z. B. Nasenbluten, Hämatome, Magen-Darm-Blutungen)', 'Magenbeschwerden und Ulzera', 'Bronchospasmus bei Analgetika-Asthma', 'Ohrensausen bei hoher Dosierung'],
    wechselwirkungen: ['Antikoagulanzien, andere Thrombozytenaggregationshemmer, SSRI: erhöhtes Blutungsrisiko', 'Ibuprofen kann die thrombozytenhemmende Wirkung abschwächen', 'Glukokortikoide: erhöhtes Ulkusrisiko', 'Methotrexat: erhöhte Toxizität'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Blutungszeichen: Hämatome, Zahnfleisch- und Nasenbluten, Teerstuhl, Blut im Urin', 'Magenbeschwerden', 'Vor Eingriffen klären, ob und wann ASS ärztlich pausiert wird – die Wirkung hält Tage an'],
    verabreichung: ['Nach einer Mahlzeit mit Flüssigkeit einnehmen', 'Magensaftresistente Tabletten nicht zerkleinern'],
    meta: wMeta()
  },

  /* ---------- Opioide ---------- */
  {
    id: 'morphin', name: 'Morphin', gruppe: 'opioide', untergruppe: 'Starkes Opioid (µ-Agonist), Referenzsubstanz',
    mechanismus: 'Aktiviert µ-Opioidrezeptoren in Gehirn und Rückenmark und hemmt so die Schmerzweiterleitung und -wahrnehmung.',
    indikationen: ['Starke und stärkste Schmerzen (z. B. Tumorschmerz, postoperativ)', 'Atemnot in der Palliativversorgung'],
    kontraindikationen: ['Atemdepression', 'Paralytischer Ileus', 'Akutes Abdomen ungeklärter Ursache', 'Überempfindlichkeit gegen Morphin'],
    nebenwirkungen: ['Atemdepression', 'Sedierung, Schwindel, Verwirrtheit', 'Übelkeit und Erbrechen (v. a. zu Beginn)', 'Obstipation (bleibt bestehen, keine Gewöhnung)', 'Miosis, Harnverhalt, Juckreiz, Blutdruckabfall', 'Toleranz und Abhängigkeit'],
    wechselwirkungen: ['Benzodiazepine, Alkohol und andere zentral dämpfende Stoffe: verstärkte Atemdepression und Sedierung', 'MAO-Hemmer: schwere zentrale Reaktionen möglich', 'Bei Niereninsuffizienz Anreicherung wirksamer Abbauprodukte'],
    applikation: ['p.o.', 's.c.', 'i.v.', 'rektal', 'epidural/intrathekal'],
    beobachtung: ['Atemfrequenz, Atemtiefe, SpO₂', 'Bewusstseinslage (Sedierungsgrad)', 'Schmerzintensität und Wirkung', 'Stuhlgang (Obstipationsprophylaxe von Beginn an), Miktion', 'Übelkeit, Sturzgefahr'],
    verabreichung: ['Betäubungsmittel: verschlossene Aufbewahrung, lückenlose Dokumentation von Zu- und Abgang', 'Retardtabletten nicht teilen, kauen oder zerkleinern (Gefahr der schnellen Freisetzung)', 'Opioidantagonist (Naloxon) muss im Notfall verfügbar sein'],
    btm: true,
    meta: wMeta(Q.btmvv)
  },
  {
    id: 'fentanyl', name: 'Fentanyl', gruppe: 'opioide', untergruppe: 'Hochpotentes Opioid (µ-Agonist)',
    mechanismus: 'Sehr stark wirksamer, gut fettlöslicher µ-Opioidrezeptor-Agonist; tritt schnell ins Gehirn über.',
    indikationen: ['Analgesie bei Narkose und Analgosedierung (i.v.)', 'Chronische starke Schmerzen, z. B. Tumorschmerzen (Pflaster)', 'Durchbruchschmerzen bei Tumorpatienten (bukkal/nasal)'],
    kontraindikationen: ['Atemdepression', 'Pflaster: nicht bei akuten oder postoperativen Schmerzen und nicht bei opioidnaiven Personen'],
    nebenwirkungen: ['Atemdepression', 'Sedierung, Übelkeit, Obstipation', 'Bradykardie, Blutdruckabfall', 'Muskelstarre des Brustkorbs bei schneller i.v.-Gabe', 'Hautreaktionen unter dem Pflaster'],
    wechselwirkungen: ['CYP3A4-Hemmer (z. B. Clarithromycin, Azol-Antimykotika): Spiegelanstieg, Gefahr der Atemdepression', 'Zentral dämpfende Stoffe (Benzodiazepine, Alkohol): verstärkte Atemdepression', 'Serotonerge Arzneimittel: Serotoninsyndrom möglich'],
    applikation: ['transdermal', 'i.v.', 'bukkal', 'nasal'],
    beobachtung: ['Atmung, SpO₂ und Bewusstsein', 'Pflaster: Sitz, Hautstelle, Datum des Wechsels', 'Fieber oder äußere Wärme (Heizdecke, Wärmflasche, Sauna) erhöhen die Freisetzung aus dem Pflaster – Überdosierungsgefahr', 'Obstipation, Übelkeit'],
    verabreichung: ['Pflaster auf unbehaarte, intakte Haut kleben; Klebestelle bei jedem Wechsel ändern', 'Wirkung setzt verzögert ein und hält nach dem Entfernen noch an (Depot in der Haut)', 'Gebrauchte Pflaster mit der Klebefläche nach innen falten und nach Hausregelung entsorgen – sie enthalten noch Wirkstoff', 'Betäubungsmittel: Dokumentation nach BtM-Recht'],
    btm: true,
    meta: wMeta(Q.btmvv)
  },
  {
    id: 'oxycodon', name: 'Oxycodon', gruppe: 'opioide', untergruppe: 'Starkes Opioid (µ-Agonist)',
    mechanismus: 'Aktiviert µ-Opioidrezeptoren im zentralen Nervensystem. Auch als Kombination mit Naloxon erhältlich, das im Darm die Opioidwirkung abschwächt und so Verstopfung mindern soll.',
    indikationen: ['Starke Schmerzen, die nur mit Opioiden ausreichend behandelt werden können'],
    kontraindikationen: ['Atemdepression', 'Paralytischer Ileus', 'Schwere chronisch-obstruktive Lungenerkrankung, schweres Asthma'],
    nebenwirkungen: ['Atemdepression', 'Obstipation, Übelkeit, Erbrechen', 'Müdigkeit, Schwindel, Verwirrtheit', 'Juckreiz, Schwitzen', 'Toleranz und Abhängigkeit'],
    wechselwirkungen: ['Zentral dämpfende Stoffe (Benzodiazepine, Alkohol): verstärkte Atemdepression', 'CYP3A4-Hemmer: Spiegelanstieg'],
    applikation: ['p.o.', 'i.v.', 's.c.'],
    beobachtung: ['Atmung und Bewusstsein', 'Schmerzintensität und Wirkung', 'Stuhlgang, Übelkeit', 'Sturzgefahr'],
    verabreichung: ['Retardtabletten im Ganzen schlucken – nicht teilen, kauen oder zerkleinern', 'Betäubungsmittel: Aufbewahrung und Dokumentation nach BtM-Recht'],
    btm: true,
    meta: wMeta(Q.btmvv)
  },
  {
    id: 'piritramid', name: 'Piritramid', gruppe: 'opioide', untergruppe: 'Starkes Opioid (µ-Agonist)',
    mechanismus: 'µ-Opioidrezeptor-Agonist; in Deutschland häufig zur postoperativen Schmerztherapie eingesetzt.',
    indikationen: ['Starke und sehr starke Schmerzen, besonders nach Operationen', 'Patientenkontrollierte Analgesie (PCA)'],
    kontraindikationen: ['Atemdepression', 'Komatöse Zustände', 'Überempfindlichkeit gegen Piritramid'],
    nebenwirkungen: ['Atemdepression', 'Sedierung, Schwindel', 'Übelkeit und Erbrechen', 'Blutdruckabfall, Bradykardie', 'Obstipation, Harnverhalt'],
    wechselwirkungen: ['Benzodiazepine, Alkohol und andere zentral dämpfende Stoffe: verstärkte Atemdepression', 'MAO-Hemmer: schwere Reaktionen möglich'],
    applikation: ['i.v.', 'i.m.', 's.c.'],
    beobachtung: ['Atmung, SpO₂ und Bewusstsein nach jeder Gabe', 'Schmerz vor und nach Gabe', 'Blutdruck und Puls', 'Übelkeit, Miktion, Sturzgefahr bei Mobilisation'],
    verabreichung: ['Meist als Kurzinfusion oder über eine PCA-Pumpe', 'Betäubungsmittel: Aufbewahrung und Dokumentation nach BtM-Recht'],
    btm: true,
    meta: wMeta(Q.btmvv)
  },
  {
    id: 'tramadol', name: 'Tramadol', gruppe: 'opioide', untergruppe: 'Schwaches Opioid; zusätzlich Hemmung der Wiederaufnahme von Serotonin und Noradrenalin',
    mechanismus: 'Schwacher µ-Opioidrezeptor-Agonist (vor allem über ein aktives Abbauprodukt) und Hemmung der Wiederaufnahme von Noradrenalin und Serotonin.',
    indikationen: ['Mäßig starke bis starke Schmerzen'],
    kontraindikationen: ['Nicht ausreichend kontrollierte Epilepsie', 'Gleichzeitige Behandlung mit MAO-Hemmern', 'Akute Vergiftung mit Alkohol, Schlafmitteln oder anderen zentral wirksamen Stoffen'],
    nebenwirkungen: ['Übelkeit und Erbrechen (häufig)', 'Schwindel, Benommenheit, Schwitzen', 'Krampfanfälle', 'Serotoninsyndrom (in Kombination mit serotonergen Arzneimitteln)', 'Abhängigkeit'],
    wechselwirkungen: ['SSRI, SNRI, MAO-Hemmer, Triptane: Serotoninsyndrom', 'Arzneimittel, die die Krampfschwelle senken: erhöhtes Anfallsrisiko', 'Zentral dämpfende Stoffe: verstärkte Sedierung', 'Carbamazepin: abgeschwächte Wirkung'],
    applikation: ['p.o.', 'i.v.', 'i.m.', 's.c.'],
    beobachtung: ['Übelkeit und Erbrechen', 'Wirkung auf Schmerzen', 'Schwindel und Sturzgefahr', 'Unruhe, Fieber, Zittern, Schwitzen als mögliche Zeichen eines Serotoninsyndroms'],
    verabreichung: ['Unterliegt in Deutschland nicht dem Betäubungsmittelrecht, hat aber ein Abhängigkeitspotenzial', 'Tropfenzahl und Retardform genau prüfen (verschiedene Darreichungen)'],
    meta: wMeta()
  }
]
