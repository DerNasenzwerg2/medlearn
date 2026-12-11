import type { Krankheit } from './types'
import { meta } from './quellen'
import { OR } from '../anatomie/organs'

const LUNGE = [OR.lungORe, OR.lungMRe, OR.lungURe, OR.lungOLi, OR.lungULi]

export const PNEUMOLOGIE: Krankheit[] = [
  {
    id: 'copd',
    name: 'COPD',
    synonyme: ['chronisch obstruktive Lungenerkrankung', 'chronische Bronchitis', 'Lungenemphysem', 'AECOPD', 'Exazerbation'],
    fachbereich: 'pneumologie',
    icd: 'J44',
    kurz: 'Chronische, nicht vollständig rückbildungsfähige Verengung der Atemwege – meist durch Rauchen.',
    definition: [
      'Chronische Lungenerkrankung mit dauerhafter, nicht vollständig reversibler Atemwegsobstruktion. Ursache sind Veränderungen der Atemwege (chronische Bronchitis/Bronchiolitis) und/oder der Lungenbläschen (Emphysem).',
      'Typisch ist ein fortschreitender Verlauf mit akuten Verschlechterungen (Exazerbationen).'
    ],
    aetiologie: [
      'Hauptursache: inhalatives Zigarettenrauchen (auch Passivrauchen)',
      'Berufliche Stäube und Dämpfe, Luftverschmutzung, Rauch aus offenen Feuerstellen',
      'Selten angeboren: Alpha-1-Antitrypsin-Mangel',
      'Häufige Atemwegsinfekte in der Kindheit, gestörtes Lungenwachstum'
    ],
    pathophysiologie: [
      'Schadstoffe lösen eine chronische Entzündung aus: Die Schleimproduktion steigt, die Flimmerhärchen werden geschädigt (gestörte mukoziliäre Clearance), die Bronchialwände verdicken sich.',
      'Beim Emphysem werden Alveolarwände zerstört. Die Gasaustauschfläche nimmt ab, die kleinen Atemwege kollabieren bei der Ausatmung („air trapping“) – die Lunge überbläht.',
      'Im Spätstadium: Sauerstoffmangel (Hypoxämie), teils CO₂-Anstieg (Hyperkapnie) und Belastung des rechten Herzens (Cor pulmonale).'
    ],
    risikofaktoren: [
      'Rauchen (Packungsjahre)',
      'Berufliche Exposition (z. B. Bergbau, Landwirtschaft, Schweißen)',
      'Alpha-1-Antitrypsin-Mangel',
      'Höheres Lebensalter, niedriger sozioökonomischer Status'
    ],
    symptome: [
      '„AHA“-Symptome: Auswurf, Husten, Atemnot (zuerst bei Belastung)',
      'Verlängerte Ausatmung, Giemen und Brummen',
      'Fassthorax, Lippenbremse, Einsatz der Atemhilfsmuskulatur',
      'Spätzeichen: Zyanose, Gewichtsverlust, Ödeme (Rechtsherzbelastung)'
    ],
    diagnostik: [
      'Spirometrie nach Bronchodilatation: erniedrigtes Verhältnis FEV₁/FVC (Tiffeneau-Index) – Obstruktion bleibt bestehen',
      'Ganzkörperplethysmografie, Diffusionsmessung',
      'Blutgasanalyse oder Pulsoxymetrie',
      'Röntgen-Thorax (Überblähung, Ausschluss anderer Ursachen), ggf. CT',
      'Einteilung nach Schweregrad der Obstruktion und nach Symptomlast und Exazerbationsrisiko'
    ],
    differenzialdiagnosen: [
      'Asthma bronchiale (variable, reversible Obstruktion)',
      'Herzinsuffizienz',
      'Bronchiektasen, Tuberkulose',
      'Lungenkrebs (bei Raucherinnen und Rauchern immer mitbedenken)'
    ],
    therapie: [
      'Rauchstopp – die wichtigste Maßnahme',
      'Inhalative Bronchodilatatoren (langwirksame Anticholinergika und Beta-2-Sympathomimetika), bei häufigen Exazerbationen ggf. zusätzlich inhalative Kortikosteroide – nach ärztlichem Plan',
      'Schutzimpfungen (u. a. Influenza, Pneumokokken, COVID-19, RSV nach STIKO)',
      'Lungensport, pneumologische Rehabilitation, Atemphysiotherapie',
      'Langzeit-Sauerstofftherapie bei chronischer Hypoxämie, ggf. nicht-invasive Beatmung bei Hyperkapnie',
      'Exazerbation: Bronchodilatatoren, systemische Kortikosteroide, ggf. Antibiotika und Beatmung nach ärztlicher Entscheidung'
    ],
    pflege: [
      'Atemerleichternde Positionen: Kutschersitz, Torwartstellung, Oberkörperhochlage',
      'Lippenbremse und Atemtechniken anleiten',
      'Inhalationstechnik regelmäßig prüfen und üben (häufigste Fehlerquelle)',
      'Sekretmanagement: Flüssigkeit nach Anordnung, Hustentechniken, Hilfsmittel',
      'Sauerstoffgabe nur nach Anordnung und mit Zielsättigung; bei Hyperkapnierisiko meist 88–92 %',
      'Beobachtung: Atemfrequenz, Atemgeräusche, Sauerstoffsättigung, Bewusstsein (CO₂-Narkose), Hautfarbe',
      'Rauchstopp unterstützen, Ernährung (Untergewicht vermeiden), Pneumonieprophylaxe'
    ],
    komplikationen: [
      'Akute Exazerbation, respiratorische Insuffizienz',
      'Pneumonie',
      'Cor pulmonale (Rechtsherzbelastung)',
      'Pneumothorax bei Emphysemblasen',
      'Muskelabbau, Osteoporose, Depression'
    ],
    warnzeichen: [
      'Zunehmende Atemnot, mehr oder eitriger Auswurf: Exazerbation',
      'Schläfrigkeit, Verwirrtheit, Kopfschmerz unter Sauerstoff: Verdacht auf CO₂-Anstieg – Arzt sofort informieren',
      'Sprechdyspnoe, Zyanose, sehr hohe Atemfrequenz, Erschöpfung'
    ],
    pruefung: [
      'AHA-Symptome: Auswurf, Husten, Atemnot',
      'Unterschied COPD (nicht vollständig reversibel) – Asthma (variabel, reversibel)',
      'Atemerleichternde Positionen und Lippenbremse',
      'Sauerstoffgabe mit Zielsättigung (bei Hyperkapnierisiko 88–92 %)',
      'Rauchstopp als wichtigste Therapie'
    ],
    aktualitaet: 'Grundlage: NVL COPD, 2. Auflage 2021, GOLD-Report 2025, S3-Leitlinie Sauerstoff in der Akuttherapie 2021. Impfempfehlungen nach aktueller STIKO prüfen. Stand Dezember 2026.',
    atlas: [
      ...LUNGE.map((id) => ({ id, rolle: 'Lungenlappen – Emphysem und Entzündung der kleinen Atemwege' })),
      { id: OR.bronchus, rolle: 'Bronchien – chronische Entzündung, Schleim, Obstruktion' },
      { id: OR.diaphragma, rolle: 'Zwerchfell – durch die Überblähung abgeflacht, Atemarbeit steigt' }
    ],
    fragen: [
      {
        frage: 'Welche Maßnahme beeinflusst den Verlauf der COPD am stärksten?',
        optionen: ['Rauchstopp', 'Hohe Trinkmenge', 'Bettruhe', 'Dauerhafte Antibiotikagabe'],
        richtig: 0,
        erklaerung: 'Nur der Rauchstopp verlangsamt den Verlust an Lungenfunktion wirksam.'
      },
      {
        frage: 'Welche Zielsättigung gilt bei Patienten mit Hyperkapnierisiko (z. B. schwere COPD) in der Regel?',
        optionen: ['98–100 %', '94–98 %', '88–92 %', '80–84 %'],
        richtig: 2,
        erklaerung: 'Ein zu hoher Sauerstoffpartialdruck kann bei diesen Patienten den CO₂-Anstieg verstärken. Die Zielsättigung wird ärztlich festgelegt.'
      },
      {
        frage: 'Wozu dient die Lippenbremse?',
        optionen: ['Sie verhindert Aspiration', 'Sie hält die Atemwege bei der Ausatmung offen', 'Sie senkt den Blutdruck', 'Sie löst Sekret aus der Lunge'],
        richtig: 1,
        erklaerung: 'Durch den Gegendruck an den Lippen kollabieren die kleinen Atemwege bei der Ausatmung weniger – die Luft entweicht besser.'
      },
      {
        frage: 'Was spricht eher für COPD als für Asthma?',
        optionen: ['Beginn im Kindesalter', 'Nach Bronchodilatation vollständig normale Lungenfunktion', 'Langjähriges Rauchen und Beginn nach dem 40. Lebensjahr', 'Anfälle nach Allergenkontakt'],
        richtig: 2,
        erklaerung: 'COPD beginnt meist im mittleren bis höheren Alter nach langjähriger Schadstoffbelastung; die Obstruktion bildet sich nicht vollständig zurück.'
      }
    ],
    meta: meta('nvlCopd', 'gold', 's3O2')
  },
  {
    id: 'asthma-bronchiale',
    name: 'Asthma bronchiale',
    synonyme: ['Asthma', 'Status asthmaticus', 'schwerer Asthmaanfall', 'allergisches Asthma'],
    fachbereich: 'pneumologie',
    icd: 'J45, J46',
    kurz: 'Chronisch-entzündliche Atemwegserkrankung mit anfallsartiger, rückbildungsfähiger Atemwegsverengung.',
    definition: [
      'Chronische Entzündung der Atemwege mit bronchialer Überempfindlichkeit (Hyperreagibilität) und variabler, meist rückbildungsfähiger Atemwegsobstruktion.',
      'Formen: allergisches (extrinsisches) und nicht-allergisches (intrinsisches) Asthma, häufig Mischformen.'
    ],
    aetiologie: [
      'Allergisches Asthma: Allergene wie Pollen, Hausstaubmilben, Tierhaare, Schimmelpilze',
      'Nicht-allergisch: Atemwegsinfekte, Kälte, körperliche Anstrengung, Reizstoffe, bestimmte Medikamente (z. B. Analgetika-Asthma bei NSAR, Betablocker)',
      'Genetische Veranlagung (Atopie)'
    ],
    pathophysiologie: [
      'Auslöser führen zu einer Entzündungsreaktion der Bronchialschleimhaut. Drei Mechanismen verengen die Atemwege: Verkrampfung der Bronchialmuskulatur (Bronchospasmus), Schleimhautschwellung (Ödem) und zäher Schleim (Dyskrinie).',
      'Die Ausatmung ist besonders behindert; die Luft wird in der Lunge „gefangen“ (Überblähung).'
    ],
    risikofaktoren: [
      'Atopie, familiäre Belastung, andere allergische Erkrankungen (Heuschnupfen, Neurodermitis)',
      'Tabakrauch (auch in der Schwangerschaft und passiv)',
      'Übergewicht, berufliche Allergene'
    ],
    symptome: [
      'Anfallsartige Atemnot, oft nachts oder frühmorgens',
      'Pfeifendes Atemgeräusch (Giemen), verlängerte Ausatmung',
      'Husten (auch als einziges Symptom), Engegefühl in der Brust',
      'Schwerer Anfall: Sprechen nur in Satzteilen oder Worten, Einsatz der Atemhilfsmuskulatur, Tachykardie, Angst'
    ],
    diagnostik: [
      'Anamnese (Auslöser, Tageszeit, Allergien)',
      'Spirometrie mit Reversibilitätstest: Obstruktion bessert sich deutlich nach Bronchodilatator',
      'Peak-Flow-Messung (Tagesschwankungen, Selbstkontrolle)',
      'Bronchiale Provokation, Allergietestung, FeNO (Entzündungsmarker in der Ausatemluft)',
      'Im Anfall: Pulsoxymetrie, Blutgasanalyse, Peak-Flow'
    ],
    differenzialdiagnosen: [
      'COPD',
      'Herzinsuffizienz („Asthma cardiale“)',
      'Fremdkörperaspiration (besonders bei Kindern)',
      'Stimmbanddysfunktion, Hyperventilation'
    ],
    therapie: [
      'Auslöser meiden, Rauchstopp, Asthmaschulung',
      'Langzeittherapie im Stufenschema nach ärztlichem Plan; bei persistierendem Asthma bilden inhalative Kortikosteroide die Basis (entzündungshemmend)',
      'Bedarfstherapie zur raschen Erweiterung der Bronchien',
      'Bei schwerem Asthma zusätzliche Wirkstoffe, z. B. Biologika',
      'Schwerer Anfall: Notfallbehandlung mit Sauerstoff, Bronchodilatatoren und systemischen Kortikosteroiden nach ärztlicher Anordnung'
    ],
    pflege: [
      'Im Anfall: Ruhe bewahren, nicht allein lassen, Oberkörper hoch, Kutschersitz bzw. Abstützen der Arme, Lippenbremse',
      'Bedarfsmedikation nach ärztlichem Notfallplan ermöglichen, Wirkung beobachten',
      'Vitalzeichen, Atemfrequenz, Sauerstoffsättigung, Sprechfähigkeit, Bewusstsein überwachen',
      'Inhalationstechnik schulen (Dosieraerosol mit Spacer, Pulverinhalator), Mund nach inhalativen Kortikosteroiden ausspülen oder vor dem Essen inhalieren (Soor-Prophylaxe)',
      'Peak-Flow-Tagebuch und Asthma-Aktionsplan erklären'
    ],
    komplikationen: [
      'Schwerer, lebensbedrohlicher Asthmaanfall (früher Status asthmaticus)',
      'Respiratorische Erschöpfung, Atemstillstand',
      'Pneumothorax',
      'Bei langer schlechter Kontrolle: bleibende Atemwegsveränderungen (Remodeling)'
    ],
    warnzeichen: [
      '„Stille Lunge“ (kaum hörbare Atemgeräusche trotz Atemnot) – höchste Gefahr',
      'Zyanose, Bradykardie, Verwirrtheit, Erschöpfung, fallende Sauerstoffsättigung',
      'Keine Besserung nach Bedarfsmedikation – Notruf/Arzt'
    ],
    pruefung: [
      'Trias der Obstruktion: Bronchospasmus, Schleimhautödem, Dyskrinie',
      'Asthma: variabel und reversibel – COPD: nicht vollständig reversibel',
      'Atemerleichternde Haltung und Lippenbremse',
      'Nach inhalativem Kortikosteroid Mund ausspülen (Mundsoor)',
      'Stille Lunge = lebensbedrohliches Warnzeichen'
    ],
    aktualitaet: 'Grundlage: NVL Asthma, 5. Auflage 2024. Konkrete Stufentherapie ist ärztliche Aufgabe und ändert sich mit neuen Fassungen. Stand Dezember 2026.',
    atlas: [
      { id: OR.bronchus, rolle: 'Bronchien – Ort der Entzündung und Verengung' },
      { id: OR.trachea, rolle: 'Luftröhre – Teil der leitenden Atemwege' },
      ...LUNGE.map((id) => ({ id, rolle: 'Lungenlappen – Überblähung im Anfall' }))
    ],
    fragen: [
      {
        frage: 'Welcher Befund ist im schweren Asthmaanfall besonders alarmierend?',
        optionen: ['Lautes Giemen', '„Stille Lunge“ bei Atemnot', 'Husten', 'Verlängerte Ausatmung'],
        richtig: 1,
        erklaerung: 'Wenn kaum noch Luft bewegt wird, verschwinden die Atemgeräusche – Zeichen drohender Erschöpfung.'
      },
      {
        frage: 'Warum sollen Patientinnen nach Inhalation eines Kortikosteroids den Mund ausspülen?',
        optionen: ['Um den Geschmack zu verbessern', 'Zur Vorbeugung von Mundsoor und Heiserkeit', 'Um die Wirkung zu verstärken', 'Damit kein Bronchospasmus entsteht'],
        richtig: 1,
        erklaerung: 'Rückstände in Mund und Rachen begünstigen Pilzinfektionen (Soor) und Heiserkeit.'
      },
      {
        frage: 'Welche drei Mechanismen verengen beim Asthma die Atemwege?',
        optionen: ['Bronchospasmus, Schleimhautödem, zäher Schleim', 'Alveolarzerstörung, Fibrose, Erguss', 'Fremdkörper, Tumor, Lymphknoten', 'Zwerchfelllähmung, Rippenfraktur, Pneumothorax'],
        richtig: 0,
        erklaerung: 'Spasmus, Ödem und Dyskrinie bilden die klassische Trias der Obstruktion.'
      },
      {
        frage: 'Welche Medikamentengruppe kann bei manchen Menschen Asthmaanfälle auslösen?',
        optionen: ['Protonenpumpenhemmer', 'Nichtsteroidale Antirheumatika (NSAR)', 'Paracetamol in jedem Fall', 'Vitamin D'],
        richtig: 1,
        erklaerung: 'Beim sogenannten Analgetika-Asthma lösen NSAR wie Acetylsalicylsäure oder Ibuprofen Anfälle aus; auch Betablocker können die Bronchien verengen.'
      }
    ],
    meta: meta('nvlAsthma', 'thiemesPflege')
  },
  {
    id: 'pneumonie',
    name: 'Pneumonie',
    synonyme: ['Lungenentzündung', 'ambulant erworbene Pneumonie', 'nosokomiale Pneumonie', 'Aspirationspneumonie', 'CAP', 'HAP'],
    fachbereich: 'pneumologie',
    icd: 'J12–J18',
    kurz: 'Akute Entzündung des Lungengewebes, meist durch Bakterien oder Viren – eine der häufigsten Infektionen im Krankenhaus.',
    definition: [
      'Akute Entzündung des Lungenparenchyms (Alveolen und/oder Interstitium), meist infektiös bedingt.',
      'Einteilung nach Ort des Erwerbs: ambulant erworben (außerhalb des Krankenhauses), nosokomial (frühestens 48 Stunden nach Aufnahme oder kurz nach Entlassung) und Pneumonie bei Immunsuppression – entscheidend für das zu erwartende Erregerspektrum.'
    ],
    aetiologie: [
      'Ambulant: häufigster Erreger Streptococcus pneumoniae (Pneumokokken); außerdem Haemophilus influenzae, Mykoplasmen, Viren (Influenza, SARS-CoV-2, RSV)',
      'Nosokomial: zusätzlich gramnegative Erreger und Staphylococcus aureus, teils multiresistent',
      'Aspiration von Mageninhalt oder Speichel (Schluckstörung, Bewusstseinsstörung)'
    ],
    pathophysiologie: [
      'Erreger gelangen über die Atemwege in die Alveolen, wenn die Abwehr (Husten, Flimmerepithel, Immunsystem) überwunden wird.',
      'Die Entzündung füllt die Alveolen mit Flüssigkeit und Entzündungszellen. Dieser Lungenabschnitt wird zwar durchblutet, aber nicht belüftet – der Sauerstoffgehalt im Blut sinkt.'
    ],
    risikofaktoren: [
      'Höheres Alter, Bettlägerigkeit, eingeschränkte Mobilität',
      'Schluckstörungen (z. B. nach Schlaganfall), Bewusstseinsstörung, Sonden',
      'Chronische Erkrankungen (COPD, Herzinsuffizienz, Diabetes), Immunschwäche',
      'Flache Atmung (Schmerzen, Operation an Brust oder Bauch), Beatmung',
      'Rauchen, Alkohol'
    ],
    symptome: [
      'Fieber, Schüttelfrost, Krankheitsgefühl',
      'Husten mit Auswurf, Atemnot, erhöhte Atemfrequenz',
      'Atemabhängige Brustschmerzen (Pleurabeteiligung)',
      'Bei älteren Menschen oft untypisch: Verwirrtheit, Sturz, Schwäche, kaum Fieber'
    ],
    diagnostik: [
      'Klinik und Auskultation (Rasselgeräusche, Bronchialatmen)',
      'Röntgen-Thorax: neues Infiltrat sichert die Diagnose',
      'Labor: Entzündungswerte (CRP, Leukozyten, ggf. Procalcitonin), Blutgasanalyse/Pulsoxymetrie',
      'Erregerdiagnostik bei Krankenhausaufnahme: Blutkulturen, Sputum, ggf. Urin-Antigentests',
      'Schweregrad ambulant: CRB-65 (Verwirrtheit, Atemfrequenz ab 30/min, systolisch unter 90 bzw. diastolisch höchstens 60 mmHg, Alter ab 65)'
    ],
    differenzialdiagnosen: [
      'Akute Bronchitis, Exazerbation einer COPD',
      'Lungenembolie mit Infarktpneumonie',
      'Herzinsuffizienz mit Lungenstauung',
      'Lungenkrebs mit poststenotischer Entzündung, Tuberkulose'
    ],
    therapie: [
      'Antibiotikatherapie so früh wie möglich, Auswahl nach Schweregrad, Risikofaktoren und lokaler Resistenzlage – ärztliche Entscheidung',
      'Sauerstoff bei Hypoxämie, Flüssigkeit, fiebersenkende und schmerzlindernde Maßnahmen',
      'Frühe Mobilisation',
      'Bei schwerer Pneumonie oder Sepsis Intensivbehandlung'
    ],
    pflege: [
      'Pneumonieprophylaxe: Frühmobilisation, Atemübungen, atemunterstützende Positionierung, Sekretmanagement, Mundpflege',
      'Aspirationsprophylaxe: Oberkörperhochlage beim Essen, Schluckscreening, angepasste Kostform',
      'Vitalzeichen und Atmung beobachten (Frequenz, Sättigung, Bewusstsein) – Frühwarnscores nutzen',
      'Fieber- und Flüssigkeitsmanagement, Bilanz',
      'Hygiene: Händedesinfektion, ggf. Isolierung nach Erreger'
    ],
    komplikationen: [
      'Sepsis, septischer Schock',
      'Respiratorische Insuffizienz, ARDS',
      'Pleuraerguss, Pleuraempyem, Lungenabszess',
      'Dekompensation von Begleiterkrankungen (z. B. Herzinsuffizienz), Delir'
    ],
    warnzeichen: [
      'Atemfrequenz ab etwa 22/min, neu aufgetretene Verwirrtheit, systolischer Blutdruck höchstens 100 mmHg: Sepsisverdacht (qSOFA)',
      'Fallende Sauerstoffsättigung, Zyanose, Erschöpfung',
      'Ausbleibende Besserung nach 48–72 Stunden Therapie'
    ],
    pruefung: [
      'Ambulant erworben vs. nosokomial (ab 48 Stunden nach Aufnahme)',
      'Häufigster Erreger der ambulanten Pneumonie: Pneumokokken',
      'CRB-65-Score',
      'Pneumonie- und Aspirationsprophylaxe als zentrale Pflegeaufgabe',
      'Ältere Menschen: oft Verwirrtheit statt Fieber'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie ambulant erworbene Pneumonie (AWMF 020-020, Update 2021). Für nosokomiale Pneumonie gilt eine eigene S3-Leitlinie. Stand Dezember 2026.',
    atlas: [
      ...LUNGE.map((id) => ({ id, rolle: 'Lungenlappen – Infiltrat (bei Lobärpneumonie ein ganzer Lappen)' })),
      { id: OR.bronchus, rolle: 'Bronchien – Eintrittsweg der Erreger; rechter Hauptbronchus steiler (Aspiration häufiger rechts)' }
    ],
    fragen: [
      {
        frage: 'Ab wann spricht man von einer nosokomialen Pneumonie?',
        optionen: ['Ab Aufnahme', 'Frühestens 48 Stunden nach Krankenhausaufnahme', 'Erst nach einer Woche', 'Nur bei beatmeten Patienten'],
        richtig: 1,
        erklaerung: 'Tritt die Pneumonie frühestens 48 Stunden nach Aufnahme auf, gilt sie als im Krankenhaus erworben – mit anderem Erregerspektrum.'
      },
      {
        frage: 'Was gehört NICHT zum CRB-65-Score?',
        optionen: ['Verwirrtheit', 'Atemfrequenz ab 30/min', 'Körpertemperatur über 39 °C', 'Alter ab 65 Jahren'],
        richtig: 2,
        erklaerung: 'CRB-65: Confusion (Verwirrtheit), Respiratory rate, Blood pressure, Alter ab 65. Fieber ist nicht Teil des Scores.'
      },
      {
        frage: 'Wie zeigt sich eine Pneumonie bei älteren Menschen häufig?',
        optionen: ['Immer mit hohem Fieber', 'Oft untypisch mit Verwirrtheit, Schwäche oder Sturz', 'Nur mit Brustschmerz', 'Ausschließlich mit Durchfall'],
        richtig: 1,
        erklaerung: 'Im Alter fehlen typische Zeichen oft. Neu aufgetretene Verwirrtheit ist ein wichtiger Hinweis.'
      },
      {
        frage: 'Welche Maßnahme dient der Aspirationsprophylaxe?',
        optionen: ['Flachlagerung beim Essen', 'Oberkörperhochlage beim Essen und nach dem Essen', 'Möglichst viel Flüssigkeit schnell trinken', 'Mundpflege vermeiden'],
        richtig: 1,
        erklaerung: 'Aufrechte Haltung, angepasste Kost und Schluckscreening senken das Aspirationsrisiko; Mundpflege reduziert die Keimlast im Speichel.'
      }
    ],
    meta: meta('s3Cap', 'thiemesPflege')
  }
]
