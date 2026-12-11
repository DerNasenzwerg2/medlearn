import type { Wirkstoff } from '../types'
import { Q, wMeta } from '../quellen'

const MONITOR = 'Kontinuierliches Monitoring: EKG, Blutdruck, SpO₂, Bewusstsein'
const BESCHRIFTEN = 'Aufgezogene Spritzen sofort und eindeutig beschriften (Wirkstoff, Konzentration); Anordnung im Notfall laut wiederholen (Closed-Loop-Kommunikation)'
const INHALATION = 'Inhalationstechnik anleiten und regelmäßig kontrollieren'

export const NOTFALL: Wirkstoff[] = [
  {
    id: 'adrenalin', name: 'Adrenalin (Epinephrin)', gruppe: 'notfall', untergruppe: 'Katecholamin (α- und β-Sympathomimetikum)',
    mechanismus: 'Aktiviert α- und β-Adrenozeptoren: Gefäßverengung (α₁), Steigerung von Herzkraft und Herzfrequenz (β₁), Bronchienerweiterung (β₂) und Hemmung der Mediatorfreisetzung aus Mastzellen.',
    indikationen: ['Herz-Kreislauf-Stillstand (Reanimation)', 'Anaphylaxie (i.m. als erste Maßnahme)', 'Schwere Hypotonie und Schock (als Dauerinfusion über Spritzenpumpe)', 'Vernebelt bei schwerem Pseudokrupp oder Schwellung der oberen Atemwege'],
    kontraindikationen: ['In lebensbedrohlichen Notfällen (Reanimation, Anaphylaxie) keine absoluten Kontraindikationen'],
    nebenwirkungen: ['Tachykardie, Herzrhythmusstörungen bis Kammerflimmern', 'Starker Blutdruckanstieg, Myokardischämie', 'Unruhe, Zittern, Angst', 'Blutzuckeranstieg, Hypokaliämie', 'Gewebsnekrosen bei Paravasat'],
    wechselwirkungen: ['Betablocker: abgeschwächte Wirkung (bei Anaphylaxie relevant), teils Blutdruckanstieg', 'Trizyklische Antidepressiva: verstärkte Kreislaufwirkung', 'Bestimmte Inhalationsanästhetika: erhöhtes Rhythmusstörungsrisiko'],
    applikation: ['i.v.', 'i.o.', 'i.m.', 'inhalativ'],
    beobachtung: [MONITOR, 'Bei Dauerinfusion: Infusionsstelle (Paravasat), Durchblutung der Extremitäten', 'Blutzucker und Kalium nach Anordnung'],
    verabreichung: ['Unverdünnte und verdünnte Zubereitungen nicht verwechseln – Konzentration auf Ampulle und Spritze genau prüfen', BESCHRIFTEN, 'Anaphylaxie: i.m. in den seitlichen Oberschenkel; Autoinjektoren sind dafür vorgesehen', 'Lichtgeschützt lagern'],
    hochrisiko: true,
    meta: wMeta(Q.ercAls2025)
  },
  {
    id: 'amiodaron', name: 'Amiodaron', gruppe: 'notfall', untergruppe: 'Antiarrhythmikum der Klasse III',
    mechanismus: 'Blockiert vor allem Kaliumkanäle und verlängert so Aktionspotenzial und Refraktärzeit; hemmt zusätzlich Natrium- und Calciumkanäle sowie β-Rezeptoren. Enthält viel Jod; sehr lange Halbwertszeit.',
    indikationen: ['Reanimation: Kammerflimmern bzw. pulslose ventrikuläre Tachykardie nach erfolglosen Defibrillationen', 'Ventrikuläre und supraventrikuläre Tachyarrhythmien, z. B. Vorhofflimmern'],
    kontraindikationen: ['Außerhalb der Reanimation u. a.: Sinusbradykardie, AV-Block, Sinusknotensyndrom ohne Schrittmacher', 'Schilddrüsenfunktionsstörungen, Jodallergie', 'QT-Verlängerung', 'Schwangerschaft und Stillzeit'],
    nebenwirkungen: ['Akut (i.v.): Blutdruckabfall, Bradykardie, Venenreizung', 'QT-Verlängerung, Torsade de pointes', 'Langzeit: Schilddrüsenüber- oder -unterfunktion, Lungenfibrose, Hornhautablagerungen, Lichtempfindlichkeit mit grau-bläulicher Hautverfärbung, Leberschäden'],
    wechselwirkungen: ['Vitamin-K-Antagonisten: Wirkverstärkung, Blutungsgefahr', 'Digoxin: Spiegelanstieg', 'Simvastatin: Muskelschäden', 'Betablocker, Verapamil: Bradykardie, AV-Block', 'Andere QT-verlängernde Arzneimittel'],
    applikation: ['i.v.', 'i.o.', 'p.o.'],
    beobachtung: [MONITOR, 'Venenzugang auf Phlebitis (möglichst großlumiger bzw. zentraler Zugang)', 'Langzeit: Atemnot, Husten, Sehstörungen, Hautveränderungen; Schilddrüsenwerte nach Anordnung'],
    verabreichung: ['Nur mit Glukose 5 % verdünnen – nicht mit Kochsalzlösung (Fachinformation)', 'Sonnenschutz bei Langzeittherapie'],
    meta: wMeta(Q.ercAls2025)
  },
  {
    id: 'atropin', name: 'Atropin', gruppe: 'notfall', untergruppe: 'Parasympatholytikum (Muskarinrezeptor-Antagonist)',
    mechanismus: 'Blockiert kompetitiv Muskarinrezeptoren und hebt so die Wirkung des Parasympathikus auf: Herzfrequenz steigt, AV-Überleitung wird beschleunigt, Sekrete nehmen ab, Pupillen werden weit.',
    indikationen: ['Symptomatische Bradykardie', 'Vergiftung mit Organophosphaten (Alkylphosphate, z. B. Pflanzenschutzmittel)', 'Hemmung von Speichel- und Bronchialsekretion vor Narkosen'],
    kontraindikationen: ['Im Notfall relativ: Engwinkelglaukom, Tachyarrhythmien, Harnverhalt bei Prostatavergrößerung'],
    nebenwirkungen: ['Tachykardie', 'Mundtrockenheit, Hautrötung, Wärmestau (fehlendes Schwitzen)', 'Weite Pupillen, Sehstörungen', 'Harnverhalt, Darmträgheit', 'Unruhe, Verwirrtheit bis Delir (zentrales anticholinerges Syndrom)'],
    wechselwirkungen: ['Andere anticholinerg wirkende Arzneimittel (z. B. trizyklische Antidepressiva, manche Antihistaminika): verstärkte Nebenwirkungen'],
    applikation: ['i.v.', 'i.o.', 'i.m.', 's.c.'],
    beobachtung: [MONITOR, 'Herzfrequenz und Rhythmus vor und nach Gabe', 'Miktion, Körpertemperatur, Verwirrtheit'],
    verabreichung: [BESCHRIFTEN],
    merke: 'Atropin ist in den aktuellen Reanimationsleitlinien nicht mehr routinemäßig bei Asystolie oder PEA vorgesehen.',
    meta: wMeta(Q.ercAls2025)
  },
  {
    id: 'naloxon', name: 'Naloxon', gruppe: 'notfall', untergruppe: 'Opioidrezeptor-Antagonist',
    mechanismus: 'Verdrängt Opioide kompetitiv von den Opioidrezeptoren und hebt ihre Wirkung (Atemdepression, Sedierung, aber auch Schmerzlinderung) auf. Wirkt schnell, aber oft kürzer als das Opioid.',
    indikationen: ['Opioidbedingte Atemdepression bzw. Opioidvergiftung', 'Aufhebung einer Opioidwirkung nach Narkosen'],
    kontraindikationen: ['Überempfindlichkeit gegen Naloxon'],
    nebenwirkungen: ['Akutes Entzugssyndrom bei Opioidabhängigkeit: Unruhe, Schwitzen, Erbrechen, Tachykardie, Blutdruckanstieg', 'Wiederkehrende Schmerzen', 'Selten Lungenödem, Herzrhythmusstörungen'],
    wechselwirkungen: ['Opioide: Wirkung wird aufgehoben, auch die gewünschte Schmerzlinderung'],
    applikation: ['i.v.', 'i.m.', 's.c.', 'nasal', 'i.o.'],
    beobachtung: ['Atmung, SpO₂ und Bewusstsein – über längere Zeit, da die Opioidwirkung zurückkehren kann („Re-Narkotisierung“)', 'Schmerzen, Entzugszeichen', 'Kreislauf'],
    verabreichung: ['In kleinen Schritten nach Wirkung (Titration) nach ärztlicher Anordnung, um starke Entzugssymptome zu vermeiden', 'Nasenspray als Laienanwendung verfügbar'],
    meta: wMeta()
  },
  {
    id: 'glyceroltrinitrat', name: 'Glyceroltrinitrat (Nitroglycerin)', gruppe: 'notfall', untergruppe: 'Organisches Nitrat (NO-Donator)',
    mechanismus: 'Setzt Stickstoffmonoxid (NO) frei und erweitert vor allem die Venen: weniger Blut fließt zum Herzen (Vorlast sinkt), der Sauerstoffbedarf des Herzens nimmt ab. Erweitert auch Koronararterien.',
    indikationen: ['Angina-pectoris-Anfall', 'Akute Linksherzinsuffizienz, Lungenödem (bei ausreichendem Blutdruck)', 'Hypertensiver Notfall (i.v., nach Anordnung)'],
    kontraindikationen: ['Hypotonie, Schock', 'Einnahme von PDE-5-Hemmern (z. B. Sildenafil, Tadalafil) in den letzten Tagen', 'Rechtsherzinfarkt bzw. Hinterwandinfarkt mit rechtsventrikulärer Beteiligung', 'Schwere Aortenstenose, hypertroph-obstruktive Kardiomyopathie', 'Erhöhter Hirndruck'],
    nebenwirkungen: ['Kopfschmerzen („Nitratkopfschmerz“)', 'Blutdruckabfall, Schwindel, Synkope', 'Reflektorische Tachykardie', 'Gesichtsrötung (Flush)', 'Toleranzentwicklung bei Dauertherapie'],
    wechselwirkungen: ['PDE-5-Hemmer: lebensbedrohlicher Blutdruckabfall', 'Andere Antihypertensiva, Alkohol: verstärkte Blutdrucksenkung'],
    applikation: ['sublingual', 'i.v.', 'transdermal'],
    beobachtung: ['Blutdruck vor und nach jeder Gabe', 'Schmerzverlauf (Brustschmerz)', 'Kopfschmerzen, Schwindel'],
    verabreichung: ['Nur im Sitzen oder Liegen geben (Kollapsgefahr)', 'Vor der Gabe nach PDE-5-Hemmern fragen', 'Spray nicht inhalieren, sondern unter die Zunge sprühen', 'i.v.: Wirkstoff kann an PVC-haltigen Leitungen haften – geeignete Infusionssysteme laut Fachinformation verwenden', 'Bei Dauertherapie nitratfreies Intervall nach Anordnung'],
    meta: wMeta()
  },

  /* ---------- Bronchodilatatoren ---------- */
  {
    id: 'salbutamol', name: 'Salbutamol', gruppe: 'bronchodilatatoren', untergruppe: 'Kurz wirksames β₂-Sympathomimetikum (SABA)',
    mechanismus: 'Aktiviert β₂-Rezeptoren der Bronchialmuskulatur: rasche Erschlaffung und Erweiterung der Bronchien innerhalb weniger Minuten.',
    indikationen: ['Akute Atemnot bei Asthma bronchiale (Bedarfsmedikation)', 'Akute Exazerbation einer COPD', 'Vorbeugung von anstrengungsbedingtem Asthma'],
    kontraindikationen: ['Überempfindlichkeit gegen Salbutamol', 'Vorsicht bei Tachyarrhythmien, schwerer KHK, Hyperthyreose'],
    nebenwirkungen: ['Zittern (Tremor), Unruhe', 'Herzklopfen, Tachykardie', 'Hypokaliämie', 'Blutzuckeranstieg', 'Kopfschmerzen'],
    wechselwirkungen: ['Nicht selektive Betablocker: Wirkverlust, Bronchospasmus', 'Diuretika, Glukokortikoide, Theophyllin: verstärkte Hypokaliämie', 'Andere Sympathomimetika: verstärkte Herz-Kreislauf-Wirkung'],
    applikation: ['inhalativ', 'i.v.'],
    beobachtung: ['Atemfrequenz, Atemgeräusche, SpO₂, Sprechfähigkeit', 'Puls, Zittern', 'Häufigkeit der Anwendung: Steigender Bedarf weist auf eine schlechte Asthmakontrolle hin'],
    verabreichung: ['Dosieraerosol: schütteln, ausatmen, beim langsamen tiefen Einatmen auslösen, Luft kurz anhalten', 'Bei Koordinationsproblemen Inhalierhilfe (Spacer) verwenden', 'Vernebler: Maske bzw. Mundstück nach Anordnung, Gerät hygienisch aufbereiten'],
    meta: wMeta(Q.nvlAsthma, Q.nvlCopd)
  },
  {
    id: 'ipratropium', name: 'Ipratropiumbromid', gruppe: 'bronchodilatatoren', untergruppe: 'Kurz wirksames Anticholinergikum (SAMA)',
    mechanismus: 'Blockiert Muskarinrezeptoren in den Bronchien und hebt so die bronchienverengende Wirkung des Parasympathikus auf; wird kaum ins Blut aufgenommen.',
    indikationen: ['COPD', 'Schwerer Asthmaanfall (zusätzlich zu einem β₂-Sympathomimetikum)'],
    kontraindikationen: ['Überempfindlichkeit gegen Ipratropium oder Atropin-Abkömmlinge'],
    nebenwirkungen: ['Mundtrockenheit, Husten', 'Harnverhalt (v. a. bei Prostatavergrößerung)', 'Augeninnendruckanstieg bzw. Glaukomanfall, wenn Aerosol in die Augen gelangt', 'Herzklopfen'],
    wechselwirkungen: ['Andere Anticholinergika: verstärkte Nebenwirkungen'],
    applikation: ['inhalativ'],
    beobachtung: ['Atmung, SpO₂', 'Augenschmerzen, Sehstörungen', 'Miktion'],
    verabreichung: ['Beim Vernebeln über Maske Augen schützen (enganliegende Maske oder Mundstück)', INHALATION],
    meta: wMeta(Q.nvlCopd)
  },
  {
    id: 'tiotropium', name: 'Tiotropiumbromid', gruppe: 'bronchodilatatoren', untergruppe: 'Lang wirksames Anticholinergikum (LAMA)',
    mechanismus: 'Blockiert lang anhaltend Muskarinrezeptoren in den Bronchien – Bronchienerweiterung über den ganzen Tag.',
    indikationen: ['Dauertherapie der COPD', 'Zusatztherapie bei Asthma (nach Leitlinie)'],
    kontraindikationen: ['Überempfindlichkeit gegen Tiotropium oder Atropin-Abkömmlinge'],
    nebenwirkungen: ['Mundtrockenheit', 'Obstipation, Harnverhalt', 'Glaukomanfall bei Augenkontakt', 'Herzrhythmusstörungen (selten)'],
    wechselwirkungen: ['Andere Anticholinergika: verstärkte Nebenwirkungen'],
    applikation: ['inhalativ'],
    beobachtung: ['Atemnot im Verlauf', 'Mundtrockenheit, Miktion, Stuhlgang'],
    verabreichung: ['Nicht zur Behandlung des akuten Anfalls', 'Kapseln für Pulverinhalatoren nur inhalieren, niemals schlucken', 'Jeden Tag zur gleichen Uhrzeit', INHALATION],
    meta: wMeta(Q.nvlCopd)
  }
]
