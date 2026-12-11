// Fiktiver Fall (Pädiatrie): Kleinkind mit Fieber, Erbrechen, Durchfall und Dehydratation; Eltern einbeziehen.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

export const EXSIKKOSE: Fall = {
  id: 'exsikkose',
  einsatzort: 'paediatrie',
  titel: 'Er trinkt einfach nicht',
  kurz: 'Fieber und Dehydratation beim Kleinkind',
  leitsymptom: 'Seit zwei Tagen Erbrechen und Durchfall, Fieber, kaum nasse Windeln',
  ort: 'Kinderstation, Zimmer 2 (Einzelzimmer, Kontaktisolation)',
  rolle: 'Sie sind Pflegefachperson im Frühdienst. Emil wurde vor einer halben Stunde aus der Kindernotaufnahme aufgenommen, seine Mutter ist bei ihm.',
  uhrzeit: '09:30',
  patient: { name: 'Emil Wagner', alter: 2, alterText: '2 Jahre', geschlecht: 'm', gewichtKg: 11.4 },
  normen: { af: '18–40/min', hf: '90–160/min', quelle: 'ERC PLS 2021, Normwerte für 2 Jahre' },
  akte: {
    aufnahme: 'Aufnahme aus der Kindernotaufnahme mit Verdacht auf Magen-Darm-Infekt und Flüssigkeitsmangel. Kinderärztliche Untersuchung erfolgt; Weiteres nach Einschätzung auf Station.',
    beschwerden: [
      { text: 'Mutter: „Er spuckt alles aus, was er trinkt, und hat ständig wässrigen Durchfall.“' },
      { text: 'Seit gestern Abend sechsmal Erbrechen, achtmal wässriger Durchfall, kein Blut. Seit 12 Stunden nur eine nasse Windel.', quelle: 'pd-eltern' },
      { text: 'Quengelig, will nur auf dem Arm liegen, ungewöhnlich müde.', quelle: 'pd-verhalten' }
    ],
    anamnese: [
      { text: 'Bisher gesund, altersgerecht entwickelt. Besucht eine Kita, dort mehrere Kinder mit Durchfall.' },
      { text: 'Gewicht bei der Vorsorgeuntersuchung vor zwei Wochen: 12,0 kg (Eintrag im Kinderuntersuchungsheft).', quelle: 'pd-gewicht' }
    ],
    vorerkrankungen: [{ text: 'keine' }],
    medikation: [
      { wirkstoff: 'Ibuprofen-Saft', gruppe: 'fiebersenkend, zu Hause einmal von den Eltern gegeben (laut Mutter heute 06:00)', quelle: 'pd-eltern' }
    ],
    allergien: ['keine bekannt'],
    labor: [],
    pflegeanamnese: [
      { bereich: 'Gewicht', text: 'Heute 11,4 kg (vor zwei Wochen 12,0 kg).', quelle: 'pd-gewicht' },
      { bereich: 'Haut und Schleimhäute', text: 'Lippen und Mundschleimhaut trocken, Augen eingesunken, Hautfalte am Bauch verstreicht verzögert. Hände und Füße warm, Haut rosig.', quelle: 'pd-haut' },
      { bereich: 'Verhalten', text: 'Reizbar, weint ohne Tränen, schläfrig zwischendurch, erkennt die Mutter.', quelle: 'pd-verhalten' },
      { bereich: 'Familie', text: 'Mutter seit zwei Nächten wach, Vater kommt am Nachmittag. Ein älteres Geschwisterkind ist bei den Großeltern.' }
    ],
    vorwerte: [
      { zeit: 'Kindernotaufnahme 08:40', werte: { af: 32, spo2: 98, o2: false, sys: 94, dia: 58, hf: 162, temp: 38.8, bewusstsein: 'A' } }
    ]
  },
  startWerte: { af: 34, spo2: 98, o2: false, sys: 92, dia: 56, hf: 168, temp: 39.0, bewusstsein: 'A', rekap: 2, gewicht: 11.4 },
  news2: false,
  start: 'aufnahme',
  knoten: k([
    {
      id: 'aufnahme', typ: 'erhebung', phase: 'Pflegerische Aufnahme', dims: ['denken', 'sicherheit', 'kommunikation'],
      situation: ['Emil liegt matt auf dem Arm seiner Mutter. Sie wirkt erschöpft und besorgt.', 'Die Mutter kennt ihr Kind am besten – beziehen Sie sie in die Einschätzung ein.'],
      frage: 'Was erheben Sie?',
      optionen: [
        { id: 'pd-vital', text: 'Vitalzeichen messen (möglichst auf dem Arm der Mutter)', befund: 'Messung übernommen.', relevant: true, minuten: 5, misst: true, erklaerung: 'Auf dem Arm der Bezugsperson sind die Werte ruhiger und aussagekräftiger.' },
        { id: 'pd-eltern', text: 'Mutter nach Trinkmenge, Erbrechen, Durchfall, nassen Windeln und Medikamenten fragen', befund: '6× Erbrechen, 8× Durchfall, nur eine nasse Windel in 12 h, Ibuprofen-Saft um 06:00.', relevant: true, minuten: 4, erklaerung: 'Eine verminderte Urinausscheidung ist ein Dehydratationszeichen; die Gabe zu Hause ist für die ärztliche Planung wichtig.' },
        { id: 'pd-gewicht', text: 'Wiegen und mit dem Vorgewicht im Kinderuntersuchungsheft vergleichen', befund: '11,4 kg statt 12,0 kg vor zwei Wochen.', relevant: true, minuten: 3, erklaerung: 'Der Gewichtsverlust hilft, das Ausmaß einzuschätzen, und ist Ausgangswert für den Verlauf.' },
        { id: 'pd-haut', text: 'Schleimhäute, Augen, Hautturgor, Hände und Füße beurteilen', befund: 'Trockene Schleimhäute, eingesunkene Augen, verminderter Hautturgor; Extremitäten warm.', relevant: true, minuten: 2, erklaerung: 'Klinische Zeichen nach NICE CG84; warme Extremitäten sprechen gegen einen Schock.' },
        { id: 'pd-rekap', text: 'Rekapillarisierungszeit prüfen', befund: '2 Sekunden.', relevant: true, minuten: 1, erklaerung: 'Eine verlängerte Rekapillarisierung wäre ein Schockzeichen.' },
        { id: 'pd-verhalten', text: 'Verhalten und Reaktion beobachten', befund: 'Reizbar, zwischendurch schläfrig, weint ohne Tränen.', relevant: true, minuten: 2, erklaerung: 'Veränderte Reaktion (reizbar, lethargisch) ist ein Warnzeichen.' },
        { id: 'pd-kopf', text: 'Kopfumfang messen', befund: 'Altersentsprechend.', relevant: false, minuten: 3, erklaerung: 'Für die akute Situation ohne Bedeutung.' },
        { id: 'pd-spiel', text: 'Spielzeug aus dem Spielzimmer holen', befund: 'Emil hat kein Interesse.', relevant: false, minuten: 4, erklaerung: 'Freundlich, aber jetzt nachrangig – und bei Durchfallerkrankung hygienisch problematisch.' }
      ],
      weiter: { gut: 'werte', schlecht: 'werte', minuten: 0 }
    },
    {
      id: 'werte', typ: 'einschaetzung', phase: 'Werte einordnen', misst: true, dims: ['denken', 'fachwissen'],
      situation: ['Der NEWS2 ist für Kinder unter 16 Jahren nicht vorgesehen. Sie vergleichen die Werte mit altersspezifischen Normbereichen.'],
      frage: 'Ordnen Sie die Werte für ein zweijähriges Kind ein.',
      parameter: [
        { id: 'hf', label: 'Herzfrequenz', wert: '168/min', richtig: 'hoch', norm: 'ERC 2021, 2 Jahre: 90–160/min', erklaerung: 'Tachykardie – bei Fieber und Flüssigkeitsmangel typisch, aber ein Warnzeichen.' },
        { id: 'af', label: 'Atemfrequenz', wert: '34/min', richtig: 'normal', norm: 'ERC 2021, 2 Jahre: 18–40/min', erklaerung: 'Im Normbereich, eher am oberen Rand.' },
        { id: 'temp', label: 'Temperatur', wert: '39,0 °C', richtig: 'hoch', norm: 'Fieber ab 38,0 °C', erklaerung: 'Fieber erhöht zusätzlich den Flüssigkeitsbedarf.' },
        { id: 'rekap', label: 'Rekapillarisierungszeit', wert: '2 s', richtig: 'normal', norm: 'Normal bis 2 Sekunden', erklaerung: 'Noch kein Hinweis auf einen Schock.' },
        { id: 'gew', label: 'Gewicht', wert: '11,4 kg', richtig: 'niedrig', norm: 'Vorgewicht 12,0 kg vor zwei Wochen', erklaerung: 'Gewichtsverlust von rund 5 %.' }
      ],
      weiter: { gut: 'zeichen', schlecht: 'zeichen', minuten: 2 }
    },
    {
      id: 'zeichen', typ: 'auswahl', phase: 'Risiken erkennen', dims: ['denken', 'sicherheit'],
      situation: ['Die Kinderklinik nutzt die Einschätzungstabelle aus der NICE-Leitlinie CG84.'],
      frage: 'Welche dieser Befunde hat Emil – und sie gehören zu den Zeichen einer klinischen Dehydratation?',
      optionen: [
        { id: 'augen', text: 'Eingesunkene Augen', richtig: true, erklaerung: 'Zeichen der klinischen Dehydratation.' },
        { id: 'schleim', text: 'Trockene Schleimhäute', richtig: true, erklaerung: 'Zeichen der klinischen Dehydratation (außer bei Mundatmung).' },
        { id: 'tachy', text: 'Tachykardie', richtig: true, erklaerung: 'Zeichen der klinischen Dehydratation.' },
        { id: 'urin', text: 'Verminderte Urinausscheidung', richtig: true, erklaerung: 'Eine nasse Windel in 12 Stunden.' },
        { id: 'reiz', text: 'Reizbar, zwischendurch schläfrig', richtig: true, erklaerung: 'Veränderte Reaktion – ein Warnzeichen.' },
        { id: 'turgor', text: 'Verminderter Hautturgor', richtig: true, erklaerung: 'Zeichen der klinischen Dehydratation.' },
        { id: 'kalt', text: 'Kalte, marmorierte Hände und Füße', richtig: false, erklaerung: 'Bei Emil nicht vorhanden – das wäre ein Zeichen eines Schocks.' },
        { id: 'fieber', text: 'Fieber 39,0 °C', richtig: false, erklaerung: 'Vorhanden, aber kein Dehydratationszeichen in der Tabelle; es erhöht aber den Flüssigkeitsbedarf.' }
      ],
      weiter: { gut: 'isbar', schlecht: 'isbar', minuten: 2 }
    },
    {
      id: 'isbar', typ: 'baukasten', phase: 'Kinderärztin informieren', schema: 'ISBAR', empfaenger: 'Stationsärztin Dr. Petersen', dims: ['kommunikation', 'sicherheit'],
      situation: ['Die Stationsärztin ist auf dem Flur.'],
      frage: 'Stellen Sie Ihre Meldung zusammen.',
      abschnitte: [
        { label: 'I', titel: 'Identifikation', bausteine: [
          { text: '„Emil Wagner, 2 Jahre, Zimmer 2, eben aus der Notaufnahme aufgenommen.“', guete: 'gut', erklaerung: 'Eindeutig.' },
          { text: '„Der Kleine in der 2.“', guete: 'falsch', erklaerung: 'Ohne Namen.' },
          { text: '„Emil.“', guete: 'teil', erklaerung: 'Zu knapp.' }
        ] },
        { label: 'S', titel: 'Situation', bausteine: [
          { text: '„Er hat in 12 Stunden nur eine nasse Windel, HF 168, Fieber 39,0, erbricht alles. Rekap 2 Sekunden.“', guete: 'gut', erklaerung: 'Leitbefunde mit Werten.' },
          { text: '„Er trinkt nicht so gut.“', guete: 'teil', erklaerung: 'Zu vage.' },
          { text: '„Die Mutter ist total überfordert.“', guete: 'falsch', erklaerung: 'Nicht das Thema – und wertend.' }
        ] },
        { label: 'B', titel: 'Hintergrund', bausteine: [
          { text: '„Seit gestern 6× Erbrechen, 8× Durchfall. Gewicht 11,4 kg, vor zwei Wochen 12,0. Ibuprofen-Saft um 06:00 zu Hause.“', guete: 'gut', erklaerung: 'Verlauf, Gewichtsverlust, Medikamentengabe.' },
          { text: '„In der Kita haben alle Durchfall.“', guete: 'teil', erklaerung: 'Kontext, aber nachrangig.' },
          { text: '„Er war schon immer ein schlechter Esser.“', guete: 'falsch', erklaerung: 'Unbelegt, irreführend.' }
        ] },
        { label: 'A', titel: 'Einschätzung', bausteine: [
          { text: '„Er hat mehrere Zeichen eines Flüssigkeitsmangels: eingesunkene Augen, trockene Schleimhäute, verminderter Hautturgor, reizbar. Keine Schockzeichen.“', guete: 'gut', erklaerung: 'Strukturierte pflegerische Einschätzung.' },
          { text: '„Er hat eine Rotavirus-Infektion.“', guete: 'falsch', erklaerung: 'Diagnose; zudem unbelegt.' },
          { text: '„Er ist halt krank.“', guete: 'teil', erklaerung: 'Ohne Inhalt.' }
        ] },
        { label: 'R', titel: 'Empfehlung', bausteine: [
          { text: '„Bitte sehen Sie ihn sich zeitnah an und legen Sie fest, wie wir rehydrieren. Ich beginne mit der Bilanz und wiege die Windeln.“', guete: 'gut', erklaerung: 'Bitte und eigene Maßnahmen.' },
          { text: '„Ich gebe ihm schon mal einen Saft, das mag er.“', guete: 'falsch', erklaerung: 'Fruchtsäfte rät NICE CG84 bei Dehydratationsrisiko gerade ab; die Rehydratation ordnet die Ärztin an.' },
          { text: '„Was soll ich ihm geben?“', guete: 'teil', erklaerung: 'Legitim, aber ohne Bitte um Untersuchung.' }
        ] }
      ],
      weiter: { gut: 'plan', schlecht: 'plan', minuten: 3, folgeSchlecht: 'Die Ärztin fragt nach und untersucht Emil mit etwas Verzögerung.' }
    },
    {
      id: 'plan', typ: 'reihenfolge', phase: 'Rehydratation', dims: ['priorisierung', 'fachwissen', 'kommunikation'],
      team: 'Dr. Petersen untersucht Emil. Sie ordnet eine orale Rehydratationslösung in kleinen, häufigen Portionen an, eine Trinkmenge für die nächsten Stunden, eine Bilanz, eine fiebersenkende Bedarfsmedikation nach Gewicht und eine Stuhlprobe. Falls Emil weiter erbricht, soll sie sofort informiert werden.',
      situation: ['Die Mutter möchte mithelfen.'],
      frage: 'In welcher Reihenfolge gehen Sie vor?',
      schritte: [
        { id: 'ors', text: 'Mutter anleiten: Rehydratationslösung in kleinen Mengen häufig mit Löffel oder Spritze geben', erklaerung: 'Rehydratation ist die vorrangige Maßnahme; kleine, häufige Portionen werden trotz Erbrechen eher behalten.' },
        { id: 'bilanz', text: 'Ein- und Ausfuhr erfassen, Windeln wiegen, Erbrechen und Stühle zählen', erklaerung: 'Nur so lässt sich beurteilen, ob die Rehydratation reicht.' },
        { id: 'reeval', text: 'In festen Abständen Herzfrequenz, Rekapillarisierung, Verhalten und Urin neu einschätzen', erklaerung: 'Verschlechterung früh erkennen.' },
        { id: 'hyg', text: 'Hygiene: Händedesinfektion, Windelentsorgung, Eltern zur Händehygiene anleiten', erklaerung: 'Schützt andere Kinder und die Familie; läuft ab Aufnahme nach Standard mit, die Anleitung folgt nach der ersten Rehydratation.' },
        { id: 'doku', text: 'Maßnahmen, Mengen und Reaktion dokumentieren', erklaerung: 'Grundlage für die ärztliche Reevaluation.' }
      ],
      weiter: { gut: 'besser', schlecht: 'schlechter', minuten: 120, werteGut: { hf: 142, temp: 38.2, rekap: 2 }, werteSchlecht: { hf: 176, temp: 38.9, rekap: 3, bewusstsein: 'V', sys: 88, dia: 52 } }
    },
    {
      id: 'besser', typ: 'entscheidung', phase: 'Zwei Stunden später', zeitsprung: '2 Stunden später', misst: true,
      situation: ['Emil hat in zwei Stunden kleine Mengen getrunken und einmal wenig erbrochen. Eine nasse Windel. Er greift nach seinem Kuscheltier.', 'Die Mutter fragt: „Darf er jetzt Apfelsaft oder Cola? Das trinkt er wenigstens.“'],
      frage: 'Was antworten Sie?',
      optionen: [
        { id: 'a', text: 'Erklären, dass die Rehydratationslösung jetzt besser ist und Säfte und Limonaden den Durchfall verstärken können; ein Becher mit seinem Lieblingsstrohhalm anbieten. Die Mutter für ihre Hilfe bestärken.', next: 'doku', minuten: 5, einstufung: 'geeignet', s: [3, 3, 3, 2, 3], erklaerung: 'NICE CG84 rät von Fruchtsäften und kohlensäurehaltigen Getränken ab, vor allem bei Dehydratationsrisiko. Eltern einbeziehen und stärken.' },
        { id: 'b', text: '„Cola und Salzstangen sind ein bewährtes Hausmittel.“', next: 'doku', minuten: 2, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 0], erklaerung: 'Ein verbreiteter Irrtum: zu viel Zucker, zu wenig Elektrolyte.' },
        { id: 'c', text: '„Das entscheidet die Ärztin.“', next: 'doku', minuten: 1, einstufung: 'vertretbar', s: [2, 1, 1, 2, 1], erklaerung: 'Nicht falsch, aber die Anleitung der Eltern ist pflegerische Aufgabe – die Rehydratation ist bereits angeordnet.' }
      ]
    },
    {
      id: 'schlechter', typ: 'entscheidung', phase: 'Zwei Stunden später', zeitsprung: '2 Stunden später', misst: true,
      situation: ['Emil erbricht nach jeder Portion. Keine nasse Windel. Er ist sehr schläfrig und reagiert nur noch auf laute Ansprache. Hände und Füße fühlen sich kühl an, Rekapillarisierung 3 Sekunden.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Ärztin sofort rufen: „Emil wird schlechter: HF 176, Rekap 3 s, reagiert nur auf Ansprache, keine Ausscheidung, erbricht alles.“ Material für einen Zugang vorbereiten, bei Emil bleiben, Mutter informieren.', next: 'doku', minuten: 15, einstufung: 'geeignet', s: [3, 3, 3, 3, 3], erklaerung: 'Verlängerte Rekapillarisierung, kühle Extremitäten und Bewusstseinsminderung sind Schockzeichen nach NICE CG84. Die Ärztin hat ausdrücklich um Meldung bei anhaltendem Erbrechen gebeten.', folge: 'Die Ärztin legt einen Zugang und beginnt eine Infusionstherapie. Emil wird wacher.', werte: { hf: 150, rekap: 2, bewusstsein: 'A', sys: 92, dia: 56 } },
        { id: 'b', text: 'Weiter kleine Portionen geben und in einer Stunde erneut schauen.', next: 'doku', minuten: 30, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 0], erklaerung: 'Schockzeichen dulden keinen Aufschub.', folge: 'Bei der nächsten Kontrolle ruft die Kollegin sofort die Ärztin; Emil erhält eine Infusionstherapie.', werte: { hf: 152, rekap: 2, bewusstsein: 'A', sys: 92, dia: 56 } },
        { id: 'c', text: 'Emil wecken und ihm die Lösung mit der Spritze in größeren Mengen geben.', next: 'doku', minuten: 10, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 0], erklaerung: 'Aspirationsgefahr bei Bewusstseinsminderung; ändert nichts an der Notwendigkeit ärztlicher Reevaluation.', folge: 'Emil verschluckt sich. Die Kollegin ruft die Ärztin.', werte: { hf: 154, rekap: 2, bewusstsein: 'A', sys: 92, dia: 56 } }
      ]
    },
    {
      id: 'doku', typ: 'dokumentation', phase: 'Dokumentation', dims: ['kommunikation', 'fachwissen'],
      situation: ['Sie dokumentieren den Vormittag.'],
      frage: 'Welche Einträge sind sachlich, welche wertend?',
      eintraege: [
        { text: '09:40 Gewicht 11,4 kg (U-Heft vor 2 Wochen 12,0 kg). Schleimhäute trocken, Augen eingesunken, Rekap 2 s, Extremitäten warm.', sachlich: true, erklaerung: 'Messbar, vergleichbar.' },
        { text: 'Mutter kümmert sich schlecht um das Trinken.', sachlich: false, erklaerung: 'Wertend und unfair; beschreiben Sie Trinkmengen und Anleitung.' },
        { text: '10:00–12:00 Rehydratationslösung 5-ml-weise mit Spritze, gesamt 240 ml getrunken, einmal ca. 30 ml erbrochen, 1 nasse Windel (48 g).', sachlich: true, erklaerung: 'Mengen, Zeitraum, Ausfuhr.' },
        { text: 'Kind ist sehr dehydriert.', sachlich: false, erklaerung: 'Einordnung ohne Befunde; die Zeichen gehören in den Eintrag.' },
        { text: 'Mutter in Händehygiene und Windelentsorgung angeleitet, führt sie korrekt durch.', sachlich: true, erklaerung: 'Anleitung und Ergebnis.' }
      ],
      weiter: { gut: 'uebergabe', schlecht: 'uebergabe', minuten: 6 }
    },
    {
      id: 'uebergabe', typ: 'baukasten', phase: 'Übergabe', schema: 'Übergabe', empfaenger: 'Spätdienst', dims: ['kommunikation', 'sicherheit'],
      situation: ['13:30 Uhr – Übergabe im Zimmer, die Mutter ist dabei.'],
      frage: 'Stellen Sie die Übergabe zusammen.',
      abschnitte: [
        { label: 'P', titel: 'Patient und Familie', bausteine: [
          { text: 'Emil Wagner, 2 Jahre, Magen-Darm-Infekt mit Flüssigkeitsmangel; Mutter seit zwei Nächten wach, Vater kommt am Nachmittag.', guete: 'gut', erklaerung: 'Kind und Familie im Blick.' },
          { text: 'Emil, Durchfall.', guete: 'teil', erklaerung: 'Zu knapp.' },
          { text: 'Der Durchfall in der 2.', guete: 'falsch', erklaerung: 'Ein Kind ist keine Diagnose.' }
        ] },
        { label: 'V', titel: 'Verlauf und Zustand', bausteine: [
          { text: 'Aufnahme 09:00, Gewicht −0,6 kg, Rehydratation oral nach Anordnung; aktuelle HF, Rekap, Verhalten und Ausscheidung siehe Bilanz – Trend benennen.', guete: 'gut', erklaerung: 'Verlauf mit Trend.' },
          { text: 'Trinkt jetzt besser.', guete: 'teil', erklaerung: 'Ohne Zahlen.' },
          { text: 'Alles im Griff.', guete: 'falsch', erklaerung: 'Ohne Inhalt.' }
        ] },
        { label: 'O', titel: 'Offen', bausteine: [
          { text: 'Trinkmenge laut Anordnung weiterführen, Bilanz, stündlich einschätzen; bei Erbrechen jeder Portion, fehlender Ausscheidung oder Schläfrigkeit sofort Ärztin. Stuhlprobe ausstehend. Mutter Pause ermöglichen.', guete: 'gut', erklaerung: 'Konkrete Kriterien zur Eskalation.' },
          { text: 'Weiter trinken lassen.', guete: 'teil', erklaerung: 'Keine Kriterien.' },
          { text: 'Nichts.', guete: 'falsch', erklaerung: 'Offene Punkte gehen verloren.' }
        ] }
      ],
      weiter: { gut: 'ende_gut', schlecht: 'ende_neutral', minuten: 5 }
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Am Abend trinkt Emil gut und spielt im Bett.'],
      ende: { titel: 'Altersgerecht eingeschätzt, Familie einbezogen', text: 'Sie haben altersspezifische Normwerte genutzt statt Erwachsenen-Scores, die Zeichen eines Flüssigkeitsmangels strukturiert erhoben, die Mutter angeleitet und klare Kriterien für die Eskalation übergeben.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Der Spätdienst muss nachfragen, wann er die Ärztin rufen soll.'],
      ende: { titel: 'Gut versorgt, Übergabe unklar', text: 'Die Versorgung lief, aber Eskalationskriterien oder offene Aufgaben fehlten in der Übergabe.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'Bei Kindern altersspezifische Normwerte nutzen (ERC PLS 2021: 2 Jahre – Atemfrequenz 18–40/min, Herzfrequenz 90–160/min). NEWS2 ist für Kinder unter 16 Jahren nicht vorgesehen.',
    'Klinische Dehydratation (NICE CG84): u. a. verminderte Urinausscheidung, eingesunkene Augen, trockene Schleimhäute, Tachykardie, verminderter Hautturgor, veränderte Reaktion. Schockzeichen: kalte Extremitäten, verlängerte Rekapillarisierung, Bewusstseinsminderung.',
    'Eltern sind Expertinnen und Experten für ihr Kind – einbeziehen, anleiten, entlasten.',
    'Fruchtsäfte und kohlensäurehaltige Getränke bei Dehydratationsrisiko vermeiden.'
  ],
  meta: meta(Q.ercPls, Q.niceCg84, Q.who2007)
}
