// Fiktiver Fall (Normalstation): Herzinsuffizienz mit Gewichtszunahme, Atemnot und neuem unregelmäßigem Puls.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

const VHF = { id: 'vorhofflimmern', hr: 112, seed: 41 } as const

export const HERZINSUFFIZIENZ: Fall = {
  id: 'herzinsuffizienz',
  einsatzort: 'normalstation',
  titel: 'Nachts im Sessel geschlafen',
  kurz: 'Herzinsuffizienz, Gewichtszunahme',
  leitsymptom: 'Atemnot im Liegen, Beinödeme, 1,5 kg mehr als gestern',
  ort: 'Station 4B (Innere Medizin), Zimmer 12, Bett am Fenster',
  rolle: 'Sie sind Pflegefachperson im Frühdienst und übernehmen Frau Hallmann. Im Nachtdienstbericht steht: „Pat. schlecht geschlafen, saß im Sessel.“',
  uhrzeit: '07:00',
  patient: { name: 'Ingrid Hallmann', alter: 81, geschlecht: 'w', gewichtKg: 75, groesseCm: 163 },
  akte: {
    aufnahme: 'Vor zwei Tagen stationär aufgenommen mit ambulant erworbener Pneumonie bei bekannter Herzinsuffizienz. Seitdem intravenöse Antibiotikatherapie und Infusionen.',
    beschwerden: [
      { text: '„Ich krieg im Liegen keine Luft. Ich hab mich in den Sessel gesetzt, da ging es besser.“' },
      { text: 'Schläft seit gestern mit drei Kissen, kann nicht flach liegen; spricht in kurzen Sätzen, hustet gelegentlich.', quelle: 'hi-atmung' },
      { text: '„Die Beine sind so schwer, die Schuhe passen nicht mehr.“', quelle: 'hi-oedeme' }
    ],
    anamnese: [
      { text: 'Herzinsuffizienz seit mehreren Jahren bekannt, zu Hause tägliches Wiegen „meistens“.' },
      { text: 'Wohnt allein im Erdgeschoss, Tochter kommt zweimal pro Woche.' },
      { text: 'Laut Hausarztbrief bisher Sinusrhythmus, kein Vorhofflimmern bekannt.', quelle: 'hi-puls' }
    ],
    vorerkrankungen: [
      { text: 'Chronische Herzinsuffizienz mit reduzierter Pumpfunktion' },
      { text: 'Arterielle Hypertonie' },
      { text: 'Chronische Nierenerkrankung' },
      { text: 'Arthrose beider Kniegelenke' }
    ],
    medikation: [
      { wirkstoff: 'Ramipril', gruppe: 'ACE-Hemmer' },
      { wirkstoff: 'Bisoprolol', gruppe: 'Betablocker' },
      { wirkstoff: 'Torasemid', gruppe: 'Schleifendiuretikum' },
      { wirkstoff: 'Spironolacton', gruppe: 'Mineralokortikoid-Rezeptor-Antagonist' },
      { wirkstoff: 'Ampicillin/Sulbactam', gruppe: 'Antibiotikum, intravenös seit Aufnahme' },
      { wirkstoff: 'Enoxaparin', gruppe: 'niedermolekulares Heparin (Thromboseprophylaxe)' },
      { wirkstoff: 'Vollelektrolytlösung', gruppe: 'Infusion, laut Kurve gestern zusätzlich zu den Kurzinfusionen', quelle: 'hi-bilanz' }
    ],
    allergien: ['keine bekannt'],
    laborZeit: 'heute 06:00',
    labor: [
      { parameter: 'Natrium', wert: '134', einheit: 'mmol/l', referenz: '135–145', bewertung: 'niedrig', quelle: 'hi-labor' },
      { parameter: 'Kalium', wert: '4,1', einheit: 'mmol/l', referenz: '3,5–5,0', bewertung: 'normal', quelle: 'hi-labor' },
      { parameter: 'Kreatinin', wert: '1,4', einheit: 'mg/dl', bewertung: 'hoch', quelle: 'hi-labor' },
      { parameter: 'CRP', wert: '48', einheit: 'mg/l', referenz: '< 5', bewertung: 'hoch', quelle: 'hi-labor' },
      { parameter: 'Leukozyten', wert: '9,8', einheit: '/nl', referenz: '4–10', bewertung: 'normal', quelle: 'hi-labor' },
      { parameter: 'Hämoglobin', wert: '12,4', einheit: 'g/dl', referenz: '12–16 (Frauen)', bewertung: 'normal', quelle: 'hi-labor' }
    ],
    pflegeanamnese: [
      { bereich: 'Mobilität', text: 'Geht mit Rollator auf Station, unsicher beim Aufstehen.' },
      { bereich: 'Ausscheidung', text: 'Nutzt nachts den Toilettenstuhl, Urin wird bilanziert.' },
      { bereich: 'Ernährung', text: 'Isst etwa die Hälfte der Portionen, trinkt „viel, weil das bei Lungenentzündung gut ist“.' },
      { bereich: 'Gewicht', text: 'Heute 06:30 auf der Stationswaage: 74,6 kg (gestern 06:30: 73,1 kg) – gleiche Waage, nach dem Toilettengang.', quelle: 'hi-gewicht' },
      { bereich: 'Haut', text: 'Unterschenkel beidseits geschwollen, Dellen bleiben nach Fingerdruck stehen; reichen bis knapp unter das Knie (gestern bis zum Knöchel).', quelle: 'hi-oedeme' }
    ],
    vorwerte: [
      { zeit: 'gestern 07:30', werte: { af: 18, spo2: 95, o2: false, sys: 134, dia: 80, hf: 82, temp: 37.9, bewusstsein: 'A', gewicht: 73.1 } },
      { zeit: 'gestern 18:00', werte: { af: 19, spo2: 95, o2: false, sys: 132, dia: 78, hf: 86, temp: 37.6, bewusstsein: 'A' } }
    ],
    berichte: [
      { zeit: 'Nacht 03:10', text: 'Pat. klingelt, „keine Luft im Bett“, wünscht in den Sessel. Danach ruhiger.' },
      { zeit: 'Bilanz 24 h bis 06:00', text: 'Einfuhr 2 600 ml (davon Infusionen 1 100 ml, Trinkmenge 1 500 ml), Ausfuhr 1 150 ml → Bilanz +1 450 ml.', quelle: 'hi-bilanz' }
    ]
  },
  startWerte: { af: 24, spo2: 92, o2: false, sys: 148, dia: 88, hf: 112, temp: 37.4, bewusstsein: 'A', gewicht: 74.6 },
  news2: true,
  start: 'uebernahme',
  knoten: k([
    {
      id: 'uebernahme', typ: 'erhebung', phase: 'Übernahme', dims: ['denken', 'sicherheit', 'priorisierung'],
      situation: [
        'Frau Hallmann sitzt im Sessel am Fenster, die Beine hängen herunter. Sie atmet schnell und spricht in kurzen Sätzen.',
        'Bevor Sie handeln, verschaffen Sie sich ein Bild. Jede Erhebung kostet Zeit – wählen Sie gezielt.'
      ],
      frage: 'Welche Informationen erheben Sie jetzt?',
      optionen: [
        { id: 'hi-vital', text: 'Vitalzeichen messen (Atemfrequenz, SpO₂, Blutdruck, Puls, Temperatur, Bewusstsein)', befund: 'Messung übernommen – siehe Vitalwerte in der Akte.', relevant: true, minuten: 4, misst: true, erklaerung: 'Atemnot ist ein Warnzeichen. Ohne aktuelle Werte lässt sich die Dringlichkeit nicht einschätzen.' },
        { id: 'hi-gewicht', text: 'Heutiges Gewicht mit dem Vortag vergleichen', befund: '74,6 kg heute, 73,1 kg gestern: +1,5 kg über Nacht.', relevant: true, minuten: 2, erklaerung: 'Eine rasche Gewichtszunahme ist bei Herzinsuffizienz ein frühes Zeichen der Flüssigkeitseinlagerung. Im NVL-Patientenblatt gelten mehr als 1 kg über Nacht als Grund, ärztlichen Rat einzuholen.' },
        { id: 'hi-bilanz', text: 'Ein- und Ausfuhrbilanz der letzten 24 Stunden prüfen', befund: 'Bilanz +1 450 ml, davon 1 100 ml Infusionen.', relevant: true, minuten: 2, erklaerung: 'Die positive Bilanz passt zur Gewichtszunahme und zeigt eine mögliche Ursache: zusätzliche Infusionen.' },
        { id: 'hi-oedeme', text: 'Beine auf Ödeme inspizieren (Fingerdruck)', befund: 'Eindrückbare Ödeme beidseits bis knapp unter das Knie, gestern bis zum Knöchel.', relevant: true, minuten: 2, erklaerung: 'Zunehmende Ödeme bestätigen die Flüssigkeitseinlagerung und dokumentieren den Verlauf.' },
        { id: 'hi-atmung', text: 'Atmung beobachten und nach Atemnot im Liegen und Schlaf fragen', befund: 'Atemnot im Liegen (Orthopnoe), drei Kissen, spricht in kurzen Sätzen.', relevant: true, minuten: 2, erklaerung: 'Atemnot im Liegen ist ein typischer Hinweis auf eine Lungenstauung.' },
        { id: 'hi-puls', text: 'Puls an der A. radialis eine volle Minute tasten', befund: 'Puls um 110/min, deutlich unregelmäßig, wechselnd kräftig. Laut Hausarztbrief bisher regelmäßig.', relevant: true, minuten: 2, erklaerung: 'Ein neu unregelmäßiger Puls kann auf eine neue Rhythmusstörung hinweisen und eine Herzinsuffizienz verschlechtern – er gehört in die Meldung an die Ärztin.' },
        { id: 'hi-labor', text: 'Laborwerte von heute früh ansehen', befund: 'Natrium leicht erniedrigt, Kreatinin erhöht, CRP rückläufig erhöht.', relevant: true, minuten: 2, erklaerung: 'Elektrolyte und Nierenwerte sind für die ärztliche Therapieentscheidung (z. B. Diuretika) wichtig und gehören in die Meldung.' },
        { id: 'hi-essen', text: 'Essenswünsche für morgen aufnehmen', befund: 'Frau Hallmann möchte Haferbrei.', relevant: false, minuten: 3, erklaerung: 'Wichtig für das Wohlbefinden, aber jetzt nachrangig.' },
        { id: 'hi-bz', text: 'Blutzucker messen', befund: 'BZ 112 mg/dl.', relevant: false, minuten: 3, erklaerung: 'Kein Diabetes bekannt, kein Hinweis auf Stoffwechselentgleisung – hier ohne Mehrwert.' },
        { id: 'hi-pflege', text: 'Ganzkörperwaschung am Waschbecken anbieten', befund: 'Frau Hallmann winkt ab: „Dafür habe ich jetzt keine Puste.“', relevant: false, minuten: 5, erklaerung: 'Körperpflege bei Atemnot belastet zusätzlich. Erst stabilisieren, dann angepasst unterstützen.' }
      ],
      weiter: { gut: 'news', schlecht: 'news', minuten: 0, folgeSchlecht: 'Wichtige Informationen fehlen noch. Sie holen die Messung jetzt nach.' }
    },
    {
      id: 'news', typ: 'news2', phase: 'Einschätzung', misst: true, dims: ['denken', 'sicherheit'],
      situation: ['Die aktuellen Werte stehen in der Kurve. Ihr Haus nutzt den NEWS2 als Frühwarnscore.'],
      frage: 'Berechnen Sie den NEWS2 und wählen Sie die passende Reaktion.',
      weiter: { gut: 'ekg', schlecht: 'ekg', minuten: 2 }
    },
    {
      id: 'ekg', typ: 'ekg', phase: 'Rhythmus', dims: ['denken', 'fachwissen'], minuten: 4,
      frage: 'Schätzen Sie den Rhythmusstreifen ein.',
      situation: [
        'Der Puls ist unregelmäßig. Nach hausinternem Standard schreiben Sie ein EKG und legen es der Ärztin vor.',
        'Die Befundung ist ärztliche Aufgabe. Damit Sie die Lage präzise beschreiben können, schätzen Sie den Rhythmusstreifen selbst ein.'
      ],
      ekg: {
        darstellung: 'streifen', rhythm: VHF, sekunden: 10,
        frequenz: { wert: 112, toleranz: 15 }, regelmaessig: 'unregelmaessig', pWellen: 'flimmerwellen', qrs: 'schmal',
        diagnose: 'vorhofflimmern', optionen: ['sinustachykardie', 'vorhofflimmern', 'vorhofflattern', 'avb2-wenckebach', 'sinus'],
        befund: 'Unregelmäßige RR-Abstände ohne Muster, keine abgrenzbaren P-Wellen, unruhige Grundlinie, schmale QRS-Komplexe, Kammerfrequenz um 110/min: Bild eines tachykarden Vorhofflimmerns. Laut Hausarztbrief ist es neu – ein möglicher Auslöser oder Verstärker der Verschlechterung.',
        folgeFalsch: 'Ohne den Hinweis auf einen neuen, unregelmäßigen Rhythmus fehlt in der Meldung eine wichtige Information für die ärztliche Einschätzung.',
        weiter: { richtig: 'isbar', falsch: 'isbar' }
      }
    },
    {
      id: 'isbar', typ: 'baukasten', phase: 'Ärztin informieren', schema: 'ISBAR', empfaenger: 'Stationsärztin Dr. Aydın (Telefon)', dims: ['kommunikation', 'sicherheit'],
      situation: ['Die Stationsärztin ist bei einer Aufnahme in der Notaufnahme und nimmt das Telefon ab.'],
      frage: 'Stellen Sie Ihre Meldung nach ISBAR zusammen.',
      abschnitte: [
        { label: 'I', titel: 'Identifikation', bausteine: [
          { text: '„Hier ist Pflegefachperson Krüger, Station 4B. Es geht um Frau Hallmann, 81, Zimmer 12, aufgenommen mit Pneumonie.“', guete: 'gut', erklaerung: 'Wer ruft an, um wen geht es, wo liegt die Patientin – vollständig.' },
          { text: '„Hallo, ich bin’s von der 4B, wegen der Dame am Fenster.“', guete: 'falsch', erklaerung: 'Ohne Namen und Zimmer ist eine Verwechslung möglich.' },
          { text: '„Frau Hallmann aus Zimmer 12.“', guete: 'teil', erklaerung: 'Patientin genannt, aber Anrufer:in und Station fehlen.' }
        ] },
        { label: 'S', titel: 'Situation', bausteine: [
          { text: '„Sie hat seit der Nacht zunehmend Atemnot im Liegen, AF 24, SpO₂ 92 % ohne Sauerstoff, Puls 112 und neu unregelmäßig. NEWS2 6.“', guete: 'gut', erklaerung: 'Das Problem mit den entscheidenden Werten und dem Score – die Ärztin erkennt die Dringlichkeit.' },
          { text: '„Sie fühlt sich nicht so gut.“', guete: 'falsch', erklaerung: 'Unspezifisch, ohne Werte – die Dringlichkeit bleibt unklar.' },
          { text: '„Sie hat Atemnot.“', guete: 'teil', erklaerung: 'Richtig, aber ohne Werte und Verlauf.' }
        ] },
        { label: 'B', titel: 'Hintergrund', bausteine: [
          { text: '„Bekannte Herzinsuffizienz. Gewicht heute +1,5 kg gegenüber gestern, Bilanz +1 450 ml mit 1 100 ml Infusionen, Ödeme bis unters Knie. Laut Hausarztbrief bisher Sinusrhythmus.“', guete: 'gut', erklaerung: 'Gewicht, Bilanz, Ödeme und der neue Rhythmus verknüpfen die Beobachtungen.' },
          { text: '„Sie hat eine Lungenentzündung und bekommt Antibiotika.“', guete: 'teil', erklaerung: 'Stimmt, erklärt aber die aktuelle Verschlechterung nicht.' },
          { text: '„Sie hat in der Nacht schlecht geschlafen und ist etwas quengelig.“', guete: 'falsch', erklaerung: 'Wertend und ohne fachlichen Gehalt.' }
        ] },
        { label: 'A', titel: 'Einschätzung', bausteine: [
          { text: '„Ich mache mir Sorgen, dass sich Flüssigkeit einlagert und die Atmung schlechter wird.“', guete: 'gut', erklaerung: 'Eine pflegerische Einschätzung, keine Diagnose – sie macht die Sorge klar.' },
          { text: '„Sie ist kardial dekompensiert und braucht ein Diuretikum.“', guete: 'falsch', erklaerung: 'Diagnose und Therapie sind ärztliche Entscheidungen. Beschreiben Sie Ihre Beobachtung und Sorge.' },
          { text: '„Ich weiß nicht genau, was los ist.“', guete: 'teil', erklaerung: 'Ehrlich, aber Sie haben genügend Befunde für eine klare Einschätzung.' }
        ] },
        { label: 'R', titel: 'Empfehlung / Rückfrage', bausteine: [
          { text: '„Bitte kommen Sie in den nächsten Minuten. Soll die laufende Infusion bis dahin pausiert werden? Ich lagere sie jetzt mit erhöhtem Oberkörper.“', guete: 'gut', erklaerung: 'Konkrete Bitte mit Zeitrahmen, eine Rückfrage zur Anordnung und die eigene Maßnahme.' },
          { text: '„Vielleicht schauen Sie bei der Visite mal vorbei.“', guete: 'falsch', erklaerung: 'Bei NEWS2 6 ist eine dringliche ärztliche Einschätzung angezeigt, nicht die Visite.' },
          { text: '„Was soll ich machen?“', guete: 'teil', erklaerung: 'Die Rückfrage ist legitim, aber ohne eigene Bitte bleibt der Zeitrahmen offen.' }
        ] }
      ],
      weiter: {
        gut: 'prio', schlecht: 'nachfassen', minuten: 3,
        folgeGut: 'Dr. Aydın: „Danke, ich komme sofort. Infusion bitte stoppen.“',
        folgeSchlecht: 'Dr. Aydın: „Ich komme nach der Aufnahme vorbei.“ Zwanzig Minuten vergehen.',
        werteSchlecht: { af: 28, spo2: 89, hf: 124, sys: 156, dia: 92 }
      }
    },
    {
      id: 'nachfassen', typ: 'entscheidung', phase: 'Verschlechterung', misst: true, zeitsprung: '20 Minuten später', sprung: 17,
      situation: ['Frau Hallmann ist unruhig, atmet schneller und hustet etwas schaumiges Sekret ab. SpO₂ 89 % unter Raumluft, AF 28/min, Puls 124/min unregelmäßig.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Oberkörper hoch, Beine tief lagern, nicht allein lassen; Ärztin sofort erneut anrufen: „NEWS2 jetzt 8, SpO₂ 89 %. Bitte kommen Sie jetzt.“ Sauerstoff nach Hausstandard bzw. Anordnung vorbereiten.', next: 'prio', minuten: 5, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Bei einer Verschlechterung muss erneut und klarer eskaliert werden. Ein NEWS2 ≥ 7 erfordert eine Notfallbewertung. Herzbettlage entlastet die Atmung.', folge: 'Die Ärztin kommt nach drei Minuten.' },
        { id: 'b', text: 'Abwarten, die Ärztin hat ja zugesagt zu kommen.', next: 'prio', minuten: 15, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 1],
          erklaerung: 'Eine Zusage entbindet nicht von der Beobachtung. Eine Verschlechterung muss sofort erneut gemeldet werden – notfalls über das Notfallteam.', folge: 'Bei der nächsten Runde ist die SpO₂ auf 87 % gefallen. Sie lösen nun den Notruf aus.', werte: { spo2: 87, af: 30 } },
        { id: 'c', text: 'Aus dem Stationsschrank selbst ein Diuretikum spritzen, das hat bei ihr ja schon geholfen.', next: 'prio', minuten: 6, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 1],
          erklaerung: 'Medikamente ohne ärztliche Anordnung zu geben, liegt außerhalb der pflegerischen Kompetenz – Wirkstoff, Dosis und Weg legt die Ärztin fest.', folge: 'Eine Kollegin hält Sie auf und ruft die Ärztin an, die sofort kommt.' }
      ]
    },
    {
      id: 'prio', typ: 'reihenfolge', phase: 'Maßnahmen', dims: ['priorisierung', 'fachwissen', 'sicherheit'],
      team: 'Dr. Aydın untersucht Frau Hallmann. Sie ordnet an: Infusion beenden, Sauerstoff mit Zielbereich, ein Schleifendiuretikum intravenös, stündliche Vitalzeichen, strenge Bilanz, Kontroll-Labor; sie klärt den neuen Rhythmus weiter ab.',
      situation: ['Sie setzen die Anordnungen gemeinsam mit einer Kollegin um.'],
      frage: 'Bringen Sie die pflegerischen Schritte in eine sinnvolle Reihenfolge (oben = zuerst).',
      schritte: [
        { id: 'lage', text: 'Oberkörper hoch, Beine tief lagern; Klingel in Reichweite, Patientin nicht allein lassen', erklaerung: 'Sofort wirksam und ohne Material: entlastet Atmung und Herz, gibt Sicherheit.' },
        { id: 'o2', text: 'Sauerstoff nach Anordnung, SpO₂-Zielbereich überwachen', erklaerung: 'Behebt den Sauerstoffmangel – die zweite Priorität nach der Lagerung.' },
        { id: 'med', text: 'Angeordnetes Diuretikum nach der 6-R-Regel verabreichen, Infusion stoppen', erklaerung: 'Ursachenbezogene ärztliche Therapie, pflegerisch sicher umgesetzt.' },
        { id: 'vital', text: 'Vitalzeichen stündlich, NEWS2 neu berechnen, Wirkung beobachten', erklaerung: 'Zeigt, ob die Maßnahmen wirken, und erkennt eine erneute Verschlechterung früh.' },
        { id: 'bilanz', text: 'Bilanz und Urinausscheidung exakt erfassen, Toilettenstuhl bereitstellen; morgen gleiche Bedingungen beim Wiegen', erklaerung: 'Die Wirkung des Diuretikums wird über Ausscheidung und Gewicht beurteilt; der Toilettenstuhl senkt das Sturzrisiko.' }
      ],
      weiter: { gut: 'probleme', schlecht: 'probleme', minuten: 20, werteGut: { o2: true, spo2: 94, af: 22 }, werteSchlecht: { o2: true, spo2: 92, af: 24 }, folgeSchlecht: 'Wichtige Schritte kommen zu spät – die Atemnot hält länger an.' }
    },
    {
      id: 'probleme', typ: 'pflegeproblem', phase: 'Pflegeplanung', dims: ['denken', 'fachwissen'],
      situation: ['Frau Hallmann ist ruhiger. Sie aktualisieren den Pflegeplan.'],
      frage: 'Welche Pflegeprobleme bestehen? Wählen Sie die zutreffenden aus und begründen Sie jeweils.',
      probleme: [
        { id: 'atem', text: 'Atemnot bei Belastung und im Liegen', zutreffend: true, begruendungen: ['Orthopnoe, AF erhöht, SpO₂ erniedrigt, kurze Sätze', 'Patientin ist im Krankenhaus ängstlich', 'CRP ist erhöht'], richtig: 0, erklaerung: 'Atemnot ist für Frau Hallmann das belastendste Problem und bestimmt die Lagerung, Belastungsdosierung und Überwachung.' },
        { id: 'fluessig', text: 'Flüssigkeitsüberschuss mit Ödemen', zutreffend: true, begruendungen: ['Sie trinkt gern Tee', 'Gewicht +1,5 kg, Bilanz +1 450 ml, zunehmende Beinödeme', 'Natrium ist im Normbereich'], richtig: 1, erklaerung: 'Gewicht, Bilanz und Ödeme belegen die Einlagerung – sie werden täglich gleich erfasst.' },
        { id: 'sturz', text: 'Erhöhtes Sturzrisiko', zutreffend: true, begruendungen: ['Sie ist 81 Jahre alt – das allein reicht', 'Häufiger Harndrang durch das Diuretikum, Atemnot, Rollator, nächtliche Toilettengänge', 'Sie trägt eine Brille'], richtig: 1, erklaerung: 'Die Risikofaktoren müssen konkret benannt werden – das Alter allein begründet kein individuelles Risiko.' },
        { id: 'hypo', text: 'Gefahr einer Unterzuckerung', zutreffend: false, begruendungen: ['Sie isst wenig', 'BZ war einmal 112 mg/dl', 'Sie ist müde'], richtig: 0, erklaerung: 'Kein Diabetes, keine blutzuckersenkende Medikation – kein begründetes Pflegeproblem.' },
        { id: 'haut', text: 'Gefahr von Hautschäden an den geschwollenen Unterschenkeln', zutreffend: true, begruendungen: ['Gespannte, ödematöse Haut, sitzt lange im Sessel mit hängenden Beinen', 'Sie mag keine Kompressionsstrümpfe', 'Sie hat Arthrose'], richtig: 0, erklaerung: 'Ödematöse Haut ist verletzlicher. Hautbeobachtung und Positionswechsel gehören in den Plan.' }
      ],
      weiter: { gut: 'trinken', schlecht: 'trinken', minuten: 10 }
    },
    {
      id: 'trinken', typ: 'entscheidung', phase: 'Drei Stunden später', zeitsprung: '3 Stunden später', sprung: 170,
      werte: { af: 19, spo2: 95, hf: 96, sys: 132, dia: 80 },
      situation: [
        'Frau Hallmann hat 1 300 ml Urin ausgeschieden und atmet ruhiger. Puls 96/min, weiter unregelmäßig.',
        'Sie bittet Sie um eine große Flasche Wasser: „Bei einer Lungenentzündung soll man doch viel trinken.“'
      ],
      frage: 'Wie reagieren Sie?',
      optionen: [
        { id: 'a', text: 'Erklären, warum die Trinkmenge gerade wichtig ist; bei der Ärztin die Trinkmengenvorgabe erfragen, Trinkprotokoll gemeinsam führen und ein Glas Wasser anbieten.', next: 'doku', minuten: 6, einstufung: 'geeignet', s: [3, 3, 3, 2, 3],
          erklaerung: 'Laut NVL Herzinsuffizienz orientiert sich die Flüssigkeitszufuhr an Gewichtsänderungen und Nierenfunktion – die Vorgabe macht die Ärztin. Pflege erklärt, beteiligt die Patientin und dokumentiert.' },
        { id: 'b', text: '„Sie dürfen ab sofort nichts mehr trinken.“', next: 'doku', minuten: 1, einstufung: 'ungeeignet', s: [1, 0, 0, 1, 1],
          erklaerung: 'Ein eigenmächtiges Trinkverbot ist keine pflegerische Entscheidung und gefährdet (Nierenfunktion, Verwirrtheit). Ohne Erklärung fehlt zudem die Mitarbeit.' },
        { id: 'c', text: 'Die Flasche bringen – Trinken ist bei Fieber wichtig.', next: 'doku', minuten: 2, einstufung: 'ungeeignet', s: [0, 1, 1, 1, 0],
          erklaerung: 'Die Situation hat sich geändert: Die Patientin lagert Flüssigkeit ein. Eine unkontrollierte Trinkmenge kann die Atemnot verschlechtern.' }
      ]
    },
    {
      id: 'doku', typ: 'dokumentation', phase: 'Dokumentation', dims: ['kommunikation', 'fachwissen'],
      situation: ['Sie lesen die Einträge des Vormittags im Pflegebericht – einige stammen von einer Aushilfe.'],
      frage: 'Welche Einträge sind sachlich und überprüfbar, welche wertend oder ungenau?',
      eintraege: [
        { text: '07:15 Atemnot im Liegen, hat nachts im Sessel geschlafen. AF 24/min, SpO₂ 92 % unter Raumluft, Puls 112/min unregelmäßig.', sachlich: true, erklaerung: 'Uhrzeit, Beobachtung, Messwerte.' },
        { text: 'Pat. ist heute schlecht drauf und jammert viel.', sachlich: false, erklaerung: 'Wertend; besser: was genau sie sagt (Wortlaut) und was beobachtet wurde.' },
        { text: 'Ödeme beidseits bis knapp unter das Knie, eindrückbar (gestern bis Knöchel).', sachlich: true, erklaerung: 'Beschreibt Ausmaß und Verlauf.' },
        { text: 'Pat. ist wohl kardial dekompensiert.', sachlich: false, erklaerung: 'Eine Diagnose stellt die Ärztin. Pflege dokumentiert Beobachtungen und Werte.' },
        { text: '07:25 Dr. Aydın telefonisch informiert (NEWS2 6, neuer unregelmäßiger Puls), kommt sofort. 07:30 Infusion auf Anordnung gestoppt.', sachlich: true, erklaerung: 'Informationsweitergabe und Maßnahme mit Uhrzeit sind nachvollziehbar.' },
        { text: 'Trinkt wie immer viel zu viel.', sachlich: false, erklaerung: 'Ungenau und wertend; besser: Trinkmenge in ml laut Protokoll.' }
      ],
      formulierung: {
        frage: 'Wie dokumentieren Sie die Gewichtskontrolle?',
        optionen: [
          { text: '06:30 Gewicht 74,6 kg (Vortag 73,1 kg, +1,5 kg), Stationswaage, nach Toilettengang. Ärztin informiert.', richtig: true, erklaerung: 'Vergleichbar (gleiche Bedingungen), mit Differenz und Konsequenz.' },
          { text: 'Gewicht deutlich mehr als gestern.', richtig: false, erklaerung: 'Ohne Zahlen nicht überprüfbar.' },
          { text: 'Pat. hat zugenommen, war aber auch gestern spät noch beim Essen.', richtig: false, erklaerung: 'Eine Vermutung ersetzt keine Messung.' }
        ]
      },
      weiter: { gut: 'uebergabe', schlecht: 'uebergabe', minuten: 8 }
    },
    {
      id: 'uebergabe', typ: 'baukasten', phase: 'Übergabe', schema: 'Übergabe', empfaenger: 'Spätdienst (Pflegefachperson Herr Demir)', dims: ['kommunikation', 'sicherheit', 'priorisierung'],
      situation: ['13:30 Uhr – Übergabe am Bett an den Spätdienst.'],
      frage: 'Stellen Sie die Übergabe zusammen.',
      abschnitte: [
        { label: 'P', titel: 'Patientin', bausteine: [
          { text: 'Frau Hallmann, 81, Zimmer 12, Tag 3 nach Aufnahme mit Pneumonie, bekannte Herzinsuffizienz.', guete: 'gut', erklaerung: 'Eindeutig und mit dem relevanten Hintergrund.' },
          { text: 'Die Lungenentzündung am Fenster.', guete: 'falsch', erklaerung: 'Menschen nicht über Diagnosen benennen – Verwechslungsgefahr.' },
          { text: 'Frau Hallmann, Zimmer 12.', guete: 'teil', erklaerung: 'Eindeutig, aber ohne Kontext.' }
        ] },
        { label: 'V', titel: 'Verlauf heute', bausteine: [
          { text: 'Morgens Atemnot, NEWS2 6, +1,5 kg, neuer unregelmäßiger Puls. Ärztin 07:25 informiert, Infusion gestoppt, Diuretikum i. v., Sauerstoff. Seither 1 300 ml Urin.', guete: 'gut', erklaerung: 'Chronologisch mit Werten und Wirkung.' },
          { text: 'War heute früh etwas los, jetzt geht es wieder.', guete: 'falsch', erklaerung: 'Verharmlosend und ohne Inhalt.' },
          { text: 'Hat ein Diuretikum bekommen.', guete: 'teil', erklaerung: 'Ohne Anlass und Wirkung unvollständig.' }
        ] },
        { label: 'Z', titel: 'Aktueller Zustand', bausteine: [
          { text: 'AF 19, SpO₂ 95 % mit Sauerstoff, Puls 96 unregelmäßig, RR 132/80. Atmet ruhiger, Ödeme unverändert.', guete: 'gut', erklaerung: 'Aktuelle Werte als Ausgangspunkt für den Spätdienst.' },
          { text: 'Stabil.', guete: 'teil', erklaerung: '„Stabil“ ohne Werte ist nicht überprüfbar.' },
          { text: 'Schläft viel, ist halt alt.', guete: 'falsch', erklaerung: 'Wertend; Müdigkeit wäre zu beobachten, nicht zu erklären.' }
        ] },
        { label: 'O', titel: 'Offene Aufgaben und Risiken', bausteine: [
          { text: 'Stündlich Vitalzeichen und NEWS2, Bilanz, Trinkmenge laut ärztlicher Vorgabe erfragen, Kontroll-Labor 16 Uhr, Abklärung des Rhythmus läuft. Sturzrisiko: Toilettenstuhl, Begleitung.', guete: 'gut', erklaerung: 'Was wann zu tun ist und worauf zu achten ist.' },
          { text: 'Nichts Besonderes.', guete: 'falsch', erklaerung: 'Offene Anordnungen gehen verloren.' },
          { text: 'Bitte weiter beobachten.', guete: 'teil', erklaerung: 'Zu unspezifisch: was, wie oft, bis zu welchem Wert?' }
        ] }
      ],
      weiter: { gut: 'ende_gut', schlecht: 'ende_neutral', minuten: 5 }
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Herr Demir übernimmt mit allen Informationen.'],
      ende: { titel: 'Früh erkannt, klar gemeldet, sauber übergeben', text: 'Gewicht, Bilanz, Ödeme und der neue unregelmäßige Puls ergaben zusammen ein klares Bild. Sie haben strukturiert gemeldet, im Kompetenzrahmen gehandelt und vollständig übergeben.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Im Spätdienst fragt Herr Demir mehrfach nach.'],
      ende: { titel: 'Versorgt, aber Informationen gingen verloren', text: 'Die Akutsituation wurde bewältigt. In der Übergabe fehlten jedoch Werte oder offene Aufgaben – der Spätdienst muss vieles nachsuchen.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'Tägliches Wiegen unter gleichen Bedingungen ist bei Herzinsuffizienz eine Kernbeobachtung (NVL Empfehlung 5-17). Das NVL-Patientenblatt nennt als Warnzeichen: mehr als 1 kg über Nacht, mehr als 2 kg in 3 Tagen, mehr als 2,5 kg in einer Woche.',
    'Gewicht, Bilanz, Ödeme und Atemnot im Liegen gehören zusammen – einzeln wirken sie harmlos.',
    'NEWS2 5–6 oder ein Einzelwert mit 3 Punkten: dringliche ärztliche Einschätzung; ab 7: Notfallbewertung.',
    'Beobachtungen und Sorge klar benennen („Ich mache mir Sorgen, dass …“) – Diagnose und Medikation bleiben ärztliche Aufgabe.'
  ],
  meta: meta(Q.nvlHi, Q.nvlHiPatient, Q.news2, Q.escAf, Q.who2007)
}
