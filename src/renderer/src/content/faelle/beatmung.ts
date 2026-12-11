// Fiktiver Fall (Intensivstation): beatmeter Patient – VAP-Prävention, Sekretmanagement, Delir-Beobachtung.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

export const BEATMUNG: Fall = {
  id: 'beatmung',
  einsatzort: 'intensiv',
  titel: 'Dritter Beatmungstag',
  kurz: 'Beatmung, VAP-Prävention, Delir',
  leitsymptom: 'Beatmet und analgosediert, Sättigungsabfall, später Unruhe beim Aufwachversuch',
  ort: 'Interdisziplinäre Intensivstation, Bettplatz 7',
  rolle: 'Sie sind Pflegefachperson im Spätdienst und betreuen Herrn Mertens und einen weiteren Patienten.',
  uhrzeit: '13:30',
  patient: { name: 'Josef Mertens', alter: 58, geschlecht: 'm', gewichtKg: 92, groesseCm: 181 },
  monitor: true,
  akte: {
    aufnahme: 'Vor drei Tagen mit schwerer Pneumonie und zunehmender Atemnot aufgenommen, in der Notaufnahme intubiert. Seitdem kontrolliert beatmet und analgosediert; arterieller Zugang, zentraler Venenkatheter, Magensonde, Blasenkatheter.',
    beschwerden: [
      { text: 'Kann nicht sprechen (intubiert). Öffnet auf laute Ansprache kurz die Augen, kein anhaltender Blickkontakt.', quelle: 'its-rass' }
    ],
    anamnese: [
      { text: 'Selbstständiger Elektriker, verheiratet, zwei erwachsene Kinder. Trägt eine Brille.' },
      { text: 'Laut Ehefrau täglich zwei bis drei Flaschen Bier am Abend.' }
    ],
    vorerkrankungen: [
      { text: 'Arterielle Hypertonie' },
      { text: 'Adipositas' }
    ],
    medikation: [
      { wirkstoff: 'Propofol', gruppe: 'Sedativum, kontinuierlich nach ärztlicher Anordnung' },
      { wirkstoff: 'Sufentanil', gruppe: 'Opioid-Analgetikum, kontinuierlich nach ärztlicher Anordnung' },
      { wirkstoff: 'Piperacillin/Tazobactam', gruppe: 'Antibiotikum, intravenös' },
      { wirkstoff: 'Heparin', gruppe: 'Antikoagulans (Thromboseprophylaxe)' },
      { wirkstoff: 'Pantoprazol', gruppe: 'Protonenpumpenhemmer' }
    ],
    allergien: ['keine bekannt'],
    laborZeit: 'heute 06:00',
    labor: [
      { parameter: 'CRP', wert: '138', einheit: 'mg/l', referenz: '< 5', bewertung: 'hoch', quelle: 'its-labor' },
      { parameter: 'Leukozyten', wert: '14,6', einheit: '/nl', referenz: '4–10', bewertung: 'hoch', quelle: 'its-labor' },
      { parameter: 'Kalium', wert: '3,9', einheit: 'mmol/l', referenz: '3,5–5,0', bewertung: 'normal', quelle: 'its-labor' },
      { parameter: 'Natrium', wert: '139', einheit: 'mmol/l', referenz: '135–145', bewertung: 'normal', quelle: 'its-labor' }
    ],
    pflegeanamnese: [
      { bereich: 'Ärztliche Zielvorgaben', text: 'SpO₂ 92–96 %, Sedierungstiefe RASS 0 bis −1, mittlerer arterieller Druck ≥ 65 mmHg. Heute 15:00 Reduktion der Sedierung (Aufwachversuch) nach ärztlicher Anordnung.' },
      { bereich: 'Atemweg', text: 'Tubusmarkierung 23 cm an der Zahnreihe, unverändert. Cuffdruck gemessen: 18 cmH₂O.', quelle: 'its-tubus' },
      { bereich: 'Lagerung', text: 'Liegt nach dem letzten Lagerungswechsel nahezu flach; Kopfteil auf etwa 10° abgesunken.', quelle: 'its-lage' },
      { bereich: 'Atmung / Sekret', text: 'Grobblasige Atemgeräusche rechts, zähes gelbliches Sekret im Tubus sichtbar; letzte Absaugung vor drei Stunden.', quelle: 'its-sekret' },
      { bereich: 'Mund', text: 'Zunge belegt, Lippen trocken, Beißschutz verschoben.', quelle: 'its-mund' },
      { bereich: 'Sedierung', text: 'RASS −3 (öffnet die Augen auf Ansprache, aber ohne Blickkontakt).', quelle: 'its-rass' },
      { bereich: 'Haut', text: 'Sakral und an den Fersen ohne Rötung; Fingertest negativ.', quelle: 'its-haut' }
    ],
    vorwerte: [
      { zeit: 'heute 08:00', werte: { af: 16, spo2: 96, o2: true, sys: 122, dia: 66, hf: 88, temp: 37.9, bewusstsein: 'P', etco2: 37 } },
      { zeit: 'heute 12:00', werte: { af: 16, spo2: 95, o2: true, sys: 118, dia: 64, hf: 90, temp: 38.0, bewusstsein: 'V', etco2: 38 } }
    ],
    berichte: [
      { zeit: 'Frühdienst 12:30', text: 'Beatmung unverändert. Sedierung ohne Änderung. Ehefrau kommt um 16 Uhr.' }
    ]
  },
  startWerte: { af: 16, spo2: 95, o2: true, sys: 118, dia: 64, hf: 92, temp: 38.1, bewusstsein: 'V', etco2: 38 },
  news2: false,
  start: 'uebernahme',
  knoten: k([
    {
      id: 'uebernahme', typ: 'erhebung', phase: 'Übernahme am Bettplatz', dims: ['denken', 'sicherheit', 'fachwissen'],
      situation: ['Sie übernehmen Herrn Mertens nach der Übergabe am Bett. Der Monitor läuft, das Beatmungsgerät zeigt keine Alarme.', 'Prüfen Sie systematisch – auch das, was „schon immer so war“.'],
      frage: 'Was prüfen Sie bei der Übernahme?',
      optionen: [
        { id: 'its-vital', text: 'Monitorwerte ablesen und Alarmgrenzen prüfen', befund: 'Werte in die Kurve übernommen, Alarmgrenzen passend eingestellt.', relevant: true, minuten: 3, misst: true, erklaerung: 'Ausgangswerte und funktionierende Alarme sind die Basis der Überwachung.' },
        { id: 'its-tubus', text: 'Tubuslage (Markierung) und Cuffdruck messen', befund: 'Markierung 23 cm unverändert, Cuffdruck nur 18 cmH₂O.', relevant: true, minuten: 2, erklaerung: 'Die KRINKO empfiehlt einen Cuffdruck zwischen 20 und 30 cmH₂O und dessen Kontrolle. Ein zu niedriger Druck erleichtert das Durchsickern von Sekret in die Lunge.' },
        { id: 'its-lage', text: 'Lagerung und Oberkörperhöhe kontrollieren', befund: 'Kopfteil auf etwa 10° abgesunken.', relevant: true, minuten: 1, erklaerung: 'Die Oberkörperhochlage ist Teil vieler VAP-Präventionsbündel; laut KRINKO wird die Lagerung nach klinischen Gesichtspunkten festgelegt – flach ohne Grund ist ungünstig.' },
        { id: 'its-sekret', text: 'Atemgeräusche, Sekret im Tubus und Zeitpunkt der letzten Absaugung', befund: 'Grobblasige Geräusche rechts, zähes Sekret sichtbar.', relevant: true, minuten: 2, erklaerung: 'Sichtbares Sekret und Rasselgeräusche sind Zeichen für einen Absaugbedarf.' },
        { id: 'its-mund', text: 'Mund und Beißschutz inspizieren', befund: 'Belegte Zunge, trockene Lippen, Beißschutz verschoben.', relevant: true, minuten: 1, erklaerung: 'Regelmäßige Mundpflege mit wirksamen Antiseptika empfiehlt die KRINKO (Kategorie IA).' },
        { id: 'its-rass', text: 'Sedierungstiefe beobachten (RASS) und mit dem Ziel vergleichen', befund: 'RASS −3, Ziel laut Anordnung 0 bis −1.', relevant: true, minuten: 2, erklaerung: 'Eine tiefere Sedierung als angeordnet ist eine Information für den ärztlichen Dienst – die Steuerung der Sedierung ist ärztliche Aufgabe.' },
        { id: 'its-haut', text: 'Haut an Auflagepunkten inspizieren', befund: 'Ohne Rötung.', relevant: true, minuten: 2, erklaerung: 'Ausgangsbefund zur Dekubitusprophylaxe.' },
        { id: 'its-labor', text: 'Laborwerte von heute ansehen', befund: 'Entzündungswerte weiter erhöht.', relevant: false, minuten: 2, erklaerung: 'Hilfreicher Kontext, für die unmittelbaren Pflegeschritte aber nachrangig.' },
        { id: 'its-schrank', text: 'Den Materialschrank am Bettplatz auffüllen', befund: 'Erledigt.', relevant: false, minuten: 6, erklaerung: 'Wichtig, aber nicht vor dem Patientencheck.' }
      ],
      weiter: { gut: 'werte', schlecht: 'werte', minuten: 0 }
    },
    {
      id: 'werte', typ: 'einschaetzung', phase: 'Einschätzung', dims: ['denken', 'fachwissen'],
      situation: ['Sie fassen die Befunde zusammen und vergleichen sie mit den Zielvorgaben.'],
      frage: 'Ordnen Sie jeden Wert ein.',
      parameter: [
        { id: 'cuff', label: 'Cuffdruck', wert: '18 cmH₂O', richtig: 'niedrig', norm: 'KRINKO: 20–30 cmH₂O, je nach Beatmungssituation', erklaerung: 'Nach Hausstandard korrigieren und erneut messen.' },
        { id: 'spo2', label: 'SpO₂', wert: '95 %', richtig: 'normal', norm: 'Zielbereich laut Anordnung 92–96 %', erklaerung: 'Im Ziel.' },
        { id: 'temp', label: 'Temperatur', wert: '38,1 °C', richtig: 'hoch', norm: 'Über 38,0 °C gilt als Fieber', erklaerung: 'Steigend seit dem Morgen – dokumentieren und melden.' },
        { id: 'etco2', label: 'etCO₂', wert: '38 mmHg', richtig: 'normal', norm: 'Üblicher Bereich etwa 35–45 mmHg', erklaerung: 'Unauffällig.' },
        { id: 'rass', label: 'Sedierungstiefe', wert: 'RASS −3', richtig: 'niedrig', norm: 'Ziel laut Anordnung RASS 0 bis −1', erklaerung: 'Tiefer sediert als angeordnet: dem ärztlichen Dienst melden.' }
      ],
      weiter: { gut: 'alarm', schlecht: 'alarm', minuten: 4 }
    },
    {
      id: 'alarm', typ: 'entscheidung', phase: 'Alarm', zeitsprung: 'Wenige Minuten später',
      werte: { spo2: 88, hf: 108, sys: 132, dia: 74, etco2: 44 },
      situation: ['Das Beatmungsgerät alarmiert: Spitzendruck hoch. SpO₂ 88 %, HF 108/min. Herr Mertens hustet gegen das Gerät, im Tubus brodelt Sekret.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Am Bett bleiben, Ursachen systematisch prüfen (Tubuslage, Obstruktion, Gerät) und bei sichtbarem Sekret bedarfsgerecht über das geschlossene System absaugen – nach Hausstandard, mit Präoxygenierung; danach Wirkung kontrollieren.', next: 'vap', minuten: 5, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Absaugen bei Bedarf statt nach Uhr: In der KRINKO-Empfehlung ist „keine routinemäßige endotracheale Absaugung“ als Bündelelement aufgeführt. Offene und geschlossene Systeme unterscheiden sich in der VAP-Rate nicht.', werte: { spo2: 95, hf: 94, sys: 120, dia: 66, etco2: 39 } },
        { id: 'b', text: 'Alarm stummschalten und auf die Visite warten.', next: 'vap', minuten: 8, einstufung: 'ungeeignet', s: [0, 0, 1, 0, 0],
          erklaerung: 'Ein Beatmungsalarm mit Sättigungsabfall erfordert sofortiges Handeln am Patienten.', folge: 'Eine Kollegin kommt dazu und saugt ab. Die Sättigung erholt sich langsam.', werte: { spo2: 93, hf: 100, sys: 124, dia: 70, etco2: 41 } },
        { id: 'c', text: 'Die Sedierung an der Spritzenpumpe erhöhen, damit er nicht mehr gegen das Gerät hustet.', next: 'vap', minuten: 5, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 0],
          erklaerung: 'Die Sedierung steuert der ärztliche Dienst. Außerdem behandelt das nicht die Ursache (Sekret).', folge: 'Die Ärztin wird hinzugerufen und bittet um Absaugung.', werte: { spo2: 93, hf: 98, sys: 116, dia: 62, etco2: 40 } }
      ]
    },
    {
      id: 'vap', typ: 'reihenfolge', phase: 'VAP-Prävention', dims: ['priorisierung', 'fachwissen', 'sicherheit'],
      situation: ['Nach der Absaugung führen Sie die Grundpflege am Atemweg durch.'],
      frage: 'Bringen Sie die Schritte in eine sinnvolle Reihenfolge.',
      schritte: [
        { id: 'hand', text: 'Hygienische Händedesinfektion, Schutzausrüstung nach Standard', erklaerung: 'Händehygiene vor aseptischen Tätigkeiten am Atemweg.' },
        { id: 'cuff', text: 'Cuffdruck auf den Zielbereich korrigieren und kontrollieren', erklaerung: 'Ein dichter Cuff vor der Mundpflege verringert das Risiko, dass Flüssigkeit in die Atemwege läuft.' },
        { id: 'lage', text: 'Oberkörper nach Hausstandard hochlagern', erklaerung: 'Lagerung nach klinischen Gesichtspunkten, als Teil eines Präventionsbündels.' },
        { id: 'mund', text: 'Mundpflege mit einem Antiseptikum nach Hausstandard, Beißschutz neu positionieren', erklaerung: 'KRINKO: regelmäßige Mundpflege mit antiseptischen Substanzen nachgewiesener Wirksamkeit.' },
        { id: 'doku', text: 'Cuffdruck, Lagerung, Sekret und Mundbefund dokumentieren', erklaerung: 'Nachvollziehbarkeit und Verlaufsbeurteilung.' }
      ],
      weiter: { gut: 'probleme', schlecht: 'probleme', minuten: 20 }
    },
    {
      id: 'probleme', typ: 'pflegeproblem', phase: 'Pflegeplanung', dims: ['denken', 'fachwissen'],
      situation: ['Sie ergänzen die Pflegeplanung.'],
      frage: 'Welche Pflegeprobleme formulieren Sie?',
      probleme: [
        { id: 'vap', text: 'Gefahr einer beatmungsassoziierten Pneumonie', zutreffend: true, begruendungen: ['Intubation, Sekretstau, Cuffdruck zu niedrig, flache Lagerung', 'Er ist Elektriker', 'CRP ist erhöht – er hat bereits eine VAP'], richtig: 0, erklaerung: 'Erhöhte Entzündungswerte erklären sich hier auch durch die Grunderkrankung; eine VAP-Diagnose stellt der ärztliche Dienst.' },
        { id: 'delir', text: 'Gefahr eines Delirs', zutreffend: true, begruendungen: ['Er ist männlich', 'Sedierung, Beatmung, schwere Infektion, regelmäßiger Alkoholkonsum', 'Er trägt eine Brille'], richtig: 1, erklaerung: 'Mehrere bekannte Risikofaktoren; Delir-Screening mit einem validierten Instrument nach Hausstandard.' },
        { id: 'deku', text: 'Dekubitusgefahr', zutreffend: true, begruendungen: ['Immobilität, Sedierung, Fieber, Fremdkörper (Tubus, Sonde) mit Druckstellenrisiko', 'Die Haut ist intakt', 'Er wiegt 92 kg'], richtig: 0, erklaerung: 'Auch Medizinprodukte (Tubus, Magensonde) verursachen Druckstellen.' },
        { id: 'komm', text: 'Beeinträchtigte verbale Kommunikation', zutreffend: true, begruendungen: ['Intubiert, sediert', 'Er ist schwerhörig', 'Er spricht Dialekt'], richtig: 0, erklaerung: 'Ja/Nein-Fragen, Buchstabentafel, Brille – sobald er wacher ist.' },
        { id: 'sturz', text: 'Sturzgefahr beim Gehen zur Toilette', zutreffend: false, begruendungen: ['Er ist schwer', 'Er hat Fieber', 'Er ist sediert'], richtig: 0, erklaerung: 'Er ist beatmet und geht nicht zur Toilette; relevant wäre eher die Gefahr, beim Aufwachen aus dem Bett zu gelangen oder Zugänge zu entfernen.' }
      ],
      weiter: { gut: 'aufwachen', schlecht: 'aufwachen', minuten: 10 }
    },
    {
      id: 'aufwachen', typ: 'auswahl', phase: 'Aufwachversuch', zeitsprung: 'Eine Stunde später', sprung: 60, misst: true, dims: ['denken', 'sicherheit'],
      team: 'Die Ärztin hat die Sedierung wie geplant reduziert (Aufwachversuch).',
      werte: { hf: 112, sys: 148, dia: 82, af: 22, bewusstsein: 'C', spo2: 94 },
      situation: [
        'Herr Mertens öffnet die Augen, schaut aber nicht zu Ihnen, wenn Sie ihn ansprechen. Er zupft an der Magensonde und versucht, mit der Hand zum Tubus zu greifen.',
        'Mal wirkt er ruhig, wenige Minuten später wieder sehr unruhig. Auf die Bitte „Drücken Sie meine Hand bei dem Buchstaben A“ reagiert er nicht verlässlich.'
      ],
      frage: 'Welche Beobachtungen beschreiben Sie dem ärztlichen Dienst als mögliche Delirzeichen? (Die Diagnose stellt der ärztliche Dienst.)',
      optionen: [
        { id: 'aufm', text: 'Aufmerksamkeitsstörung (folgt der Aufforderung nicht verlässlich)', richtig: true, erklaerung: 'Ein Kernmerkmal im Delir-Screening (z. B. CAM-ICU).' },
        { id: 'fluk', text: 'Schwankender Verlauf innerhalb von Minuten', richtig: true, erklaerung: 'Fluktuation ist typisch.' },
        { id: 'zupf', text: 'Zupfen an Sonde und Greifen zum Tubus', richtig: true, erklaerung: 'Motorische Unruhe mit Gefahr der Selbstextubation – sicherheitsrelevant.' },
        { id: 'blick', text: 'Kein Blickkontakt auf Ansprache', richtig: true, erklaerung: 'Hinweis auf eingeschränkte Aufmerksamkeit und Kontaktaufnahme.' },
        { id: 'augen', text: 'Öffnet die Augen', richtig: false, erklaerung: 'Erwünscht beim Aufwachversuch und für sich kein Delirzeichen.' },
        { id: 'bier', text: 'Trinkt abends Bier', richtig: false, erklaerung: 'Ein Risikofaktor (Entzug als Differenzial), aber keine Beobachtung am Patienten.' }
      ],
      weiter: { gut: 'isbar', schlecht: 'isbar', minuten: 4 }
    },
    {
      id: 'isbar', typ: 'baukasten', phase: 'Ärztin informieren', schema: 'ISBAR', empfaenger: 'Stationsärztin Dr. Lindqvist (am Bettplatz 3)', dims: ['kommunikation', 'sicherheit'],
      situation: ['Eine Kollegin bleibt bei Herrn Mertens und hält beruhigend seine Hand. Sie gehen zur Ärztin zwei Bettplätze weiter.'],
      frage: 'Stellen Sie Ihre Meldung zusammen.',
      abschnitte: [
        { label: 'I', titel: 'Identifikation', bausteine: [
          { text: '„Es geht um Herrn Mertens, Bettplatz 7, dritter Beatmungstag, Aufwachversuch seit 15 Uhr.“', guete: 'gut', erklaerung: 'Eindeutig mit Kontext.' },
          { text: '„Die 7 ist wach.“', guete: 'falsch', erklaerung: 'Menschen nicht als Bettnummer.' },
          { text: '„Herr Mertens.“', guete: 'teil', erklaerung: 'Zu knapp.' }
        ] },
        { label: 'S', titel: 'Situation', bausteine: [
          { text: '„Er ist sehr unruhig, greift zum Tubus, zupft an der Sonde. HF 112, RR 148/82, SpO₂ 94 %.“', guete: 'gut', erklaerung: 'Gefahr und Werte.' },
          { text: '„Er ist aufgewacht.“', guete: 'teil', erklaerung: 'Die Gefahr fehlt.' },
          { text: '„Er randaliert.“', guete: 'falsch', erklaerung: 'Wertend und ungenau.' }
        ] },
        { label: 'B', titel: 'Hintergrund', bausteine: [
          { text: '„Sedierung um 15 Uhr reduziert. Fieber 38,1, regelmäßiger Alkoholkonsum laut Ehefrau. Cuffdruck war zu niedrig und ist korrigiert, abgesaugt um 13:50.“', guete: 'gut', erklaerung: 'Risikofaktoren und relevante Ereignisse.' },
          { text: '„Er hat Pneumonie.“', guete: 'teil', erklaerung: 'Bekannt, aber ohne Neuigkeitswert.' },
          { text: '„Seine Frau ist auch so nervös.“', guete: 'falsch', erklaerung: 'Ohne Bezug.' }
        ] },
        { label: 'A', titel: 'Einschätzung', bausteine: [
          { text: '„Er ist unaufmerksam, der Zustand schwankt – ich sehe Zeichen, die zu einem Delir passen könnten, und habe Sorge vor einer Selbstextubation.“', guete: 'gut', erklaerung: 'Beobachtung und Sorge, keine Diagnose.' },
          { text: '„Er hat ein Alkoholentzugsdelir.“', guete: 'falsch', erklaerung: 'Diagnose ist ärztliche Aufgabe.' },
          { text: '„Er ist halt unruhig.“', guete: 'teil', erklaerung: 'Verharmlosend.' }
        ] },
        { label: 'R', titel: 'Empfehlung', bausteine: [
          { text: '„Bitte sehen Sie ihn sich jetzt an. Bis dahin bleibe ich bei ihm, sichere Tubus und Zugänge und spreche ihn orientierend an. Brille hole ich aus dem Schrank.“', guete: 'gut', erklaerung: 'Bitte, Sicherung, nicht-medikamentöse Maßnahmen.' },
          { text: '„Sollen wir ihn fixieren?“', guete: 'falsch', erklaerung: 'Fixierung ist kein Mittel der ersten Wahl und braucht ärztliche Anordnung und eine rechtliche Grundlage.' },
          { text: '„Können Sie mal kommen?“', guete: 'teil', erklaerung: 'Ohne Dringlichkeit und eigene Maßnahmen.' }
        ] }
      ],
      weiter: { gut: 'angehoerige', schlecht: 'greift', minuten: 3, folgeGut: 'Dr. Lindqvist kommt sofort, beurteilt Herrn Mertens und passt die Therapie an. Die Unruhe lässt nach.', folgeSchlecht: 'Die Ärztin schließt erst ihre Tätigkeit ab.' }
    },
    {
      id: 'greift', typ: 'entscheidung', phase: 'Gefahr der Selbstextubation',
      situation: ['Als Sie zurückkommen, hat Herr Mertens den Tubus mit der Hand umfasst. Ihre Kollegin hält seine Hand und ruft Sie.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Ruhig, mit Namen und kurzen Sätzen ansprechen, Hand sanft lösen, Tubus sichern; laut um ärztliche Hilfe rufen. Bei akuter Gefahr nur kurzzeitig festhalten – keine eigenmächtige Fixierung.', next: 'angehoerige', minuten: 4, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Freiheitsentziehende Maßnahmen brauchen eine rechtliche Grundlage (Einwilligung, bei Betreuten die Genehmigung nach § 1831 BGB; in akuter Gefahr nur kurzfristig mit unverzüglicher Nachholung) und eine ärztliche Anordnung. Mildere Mittel zuerst.', folge: 'Die Ärztin ist sofort da. Der Tubus liegt sicher.' },
        { id: 'b', text: 'Beide Handgelenke sofort am Bett fixieren und weitermachen – dann ist Ruhe.', next: 'angehoerige', minuten: 4, einstufung: 'ungeeignet', s: [1, 0, 1, 1, 0],
          erklaerung: 'Eine eigenmächtige Fixierung ist ein schwerer Eingriff in die Freiheit. Sie erfordert ärztliche Anordnung, eine rechtliche Grundlage und engmaschige Überwachung – und ersetzt nicht die Ursachensuche.', folge: 'Die Ärztin löst die Fixierung und ordnet eine Sitzwache an.' }
      ]
    },
    {
      id: 'angehoerige', typ: 'entscheidung', phase: 'Angehörige', zeitsprung: 'Eine halbe Stunde später', sprung: 30,
      werte: { hf: 98, sys: 134, dia: 74, af: 18, spo2: 95 },
      situation: ['Frau Mertens kommt zu Besuch. Sie sieht ihren Mann unruhig und fragt: „Ist er jetzt verwirrt? Bleibt das so?“'],
      frage: 'Wie antworten Sie?',
      optionen: [
        { id: 'a', text: 'Zuhören, beschreiben, was Sie beobachten, und dass die Ärztin informiert ist; ein Arztgespräch vermitteln. Sie einbeziehen: vertraute Stimme, Fotos, Brille, Orientierung geben.', next: 'doku', minuten: 10, einstufung: 'geeignet', s: [3, 3, 3, 2, 3], erklaerung: 'Angehörige sind eine wichtige Ressource für Orientierung. Diagnose und Prognose bespricht der ärztliche Dienst.' },
        { id: 'b', text: '„Er hat ein Delir, das wird aber schon wieder.“', next: 'doku', minuten: 2, einstufung: 'ungeeignet', s: [1, 0, 1, 1, 1], erklaerung: 'Eine Diagnose plus ein Versprechen – beides steht der Pflege nicht zu.' },
        { id: 'c', text: '„Dazu darf ich nichts sagen, fragen Sie den Arzt.“', next: 'doku', minuten: 1, einstufung: 'vertretbar', s: [2, 1, 1, 2, 1], erklaerung: 'Formal korrekt, aber abweisend. Pflegerische Beobachtungen dürfen und sollen erklärt werden.' }
      ]
    },
    {
      id: 'doku', typ: 'dokumentation', phase: 'Dokumentation', dims: ['kommunikation', 'fachwissen'],
      situation: ['Sie dokumentieren den Nachmittag.'],
      frage: 'Welche Einträge sind sachlich, welche nicht?',
      eintraege: [
        { text: '13:50 Beatmungsalarm Spitzendruck, SpO₂ 88 %, zähes gelbes Sekret, bedarfsgerecht über geschlossenes System abgesaugt, danach SpO₂ 95 %.', sachlich: true, erklaerung: 'Anlass, Maßnahme, Wirkung.' },
        { text: 'Cuffdruck war schlecht.', sachlich: false, erklaerung: 'Wert fehlt: „18 cmH₂O, auf 25 cmH₂O korrigiert“.' },
        { text: '15:20 nach Sedierungsreduktion unruhig, greift zum Tubus, folgt Aufforderungen nicht verlässlich, Verlauf schwankend; Dr. Lindqvist informiert.', sachlich: true, erklaerung: 'Beobachtungen statt Etikett.' },
        { text: 'Pat. ist total durchgedreht.', sachlich: false, erklaerung: 'Abwertend und ohne Information.' },
        { text: 'Pat. hat ein Delir.', sachlich: false, erklaerung: 'Diagnose; dokumentieren Sie Screening-Ergebnis und Beobachtungen.' }
      ],
      weiter: { gut: 'uebergabe', schlecht: 'uebergabe', minuten: 8 }
    },
    {
      id: 'uebergabe', typ: 'baukasten', phase: 'Übergabe', schema: 'Übergabe', empfaenger: 'Nachtdienst', dims: ['kommunikation', 'sicherheit', 'priorisierung'],
      situation: ['21:00 Uhr – Übergabe am Bettplatz.'],
      frage: 'Stellen Sie die Übergabe zusammen.',
      abschnitte: [
        { label: 'P', titel: 'Patient', bausteine: [
          { text: 'Herr Mertens, 58, dritter Beatmungstag bei schwerer Pneumonie.', guete: 'gut', erklaerung: 'Eindeutig.' },
          { text: 'Bettplatz 7.', guete: 'teil', erklaerung: 'Ohne Kontext.' },
          { text: 'Der Unruhige.', guete: 'falsch', erklaerung: 'Etikett statt Person.' }
        ] },
        { label: 'V', titel: 'Verlauf', bausteine: [
          { text: 'Cuffdruck 18 auf 25 korrigiert, Lagerung angepasst, 13:50 Sekretverlegung mit Sättigungsabfall, abgesaugt. 15 Uhr Aufwachversuch: unruhig, unaufmerksam, Ärztin hat Therapie angepasst.', guete: 'gut', erklaerung: 'Ereignisse mit Maßnahmen.' },
          { text: 'Ging so.', guete: 'falsch', erklaerung: 'Keine Information.' },
          { text: 'Einmal abgesaugt.', guete: 'teil', erklaerung: 'Unvollständig.' }
        ] },
        { label: 'O', titel: 'Offen / Risiken', bausteine: [
          { text: 'Selbstextubationsgefahr: engmaschig beobachten, Delir-Screening nach Standard, Orientierung (Brille liegt bereit). Cuffdruck und Mundpflege nach Plan. Fieber beobachten.', guete: 'gut', erklaerung: 'Konkrete Aufgaben und Risiken.' },
          { text: 'Ruhige Nacht wünschen.', guete: 'falsch', erklaerung: 'Keine Übergabeinformation.' },
          { text: 'Aufpassen, dass er nichts rauszieht.', guete: 'teil', erklaerung: 'Richtig, aber ohne konkrete Maßnahmen.' }
        ] }
      ],
      weiter: { gut: 'ende_gut', schlecht: 'ende_neutral', minuten: 5 }
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Die Nacht verläuft ohne Zwischenfall.'],
      ende: { titel: 'Atemweg gesichert, Veränderungen beobachtet', text: 'Sie haben den Atemweg systematisch geprüft, bedarfsgerecht abgesaugt, VAP-Präventionsmaßnahmen umgesetzt und mögliche Delirzeichen als Beobachtung gemeldet – ohne Diagnose, ohne eigenmächtige Fixierung.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Der Nachtdienst muss Informationen nachsuchen.'],
      ende: { titel: 'Sicher versorgt, Übergabe lückenhaft', text: 'Die Versorgung war im Kern sicher, aber in der Übergabe fehlten Risiken oder Aufgaben.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'KRINKO: Cuffdruck zwischen 20 und 30 cmH₂O einstellen und kontrollieren; regelmäßige Mundpflege mit wirksamen Antiseptika; Lagerung nach klinischen Gesichtspunkten.',
    'Absaugen nach Bedarf (Sekret sichtbar oder hörbar, Druck- oder Sättigungsänderung), nicht nach der Uhr.',
    'Delirzeichen beobachten und mit einem validierten Instrument nach Hausstandard erfassen; die Diagnose stellt der ärztliche Dienst.',
    'Freiheitsentziehende Maßnahmen nie eigenmächtig: mildere Mittel, ärztliche Anordnung und rechtliche Grundlage.'
  ],
  meta: meta(Q.krinkoVap, Q.das, Q.bgb1831, Q.who2007)
}
