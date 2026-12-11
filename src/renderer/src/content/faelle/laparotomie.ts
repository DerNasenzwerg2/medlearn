// Fiktiver Fall (Chirurgische Station): 1. postoperativer Tag nach Laparotomie, Nachblutung im Verlauf.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

export const LAPAROTOMIE: Fall = {
  id: 'laparotomie',
  einsatzort: 'chirurgie',
  titel: 'Erster Tag nach der Operation',
  kurz: 'Postoperative Pflege, Nachblutung',
  leitsymptom: 'Schmerzen bei Bewegung, flache Atmung – mittags Unruhe und blutige Drainage',
  ort: 'Station C2 (Allgemein- und Viszeralchirurgie), Zimmer 5',
  rolle: 'Sie sind Pflegefachperson im Frühdienst. Herr Albrecht wurde gestern laparotomiert und kam am Abend aus dem Aufwachraum.',
  uhrzeit: '07:00',
  patient: { name: 'Werner Albrecht', alter: 67, geschlecht: 'm', gewichtKg: 88, groesseCm: 178 },
  akte: {
    aufnahme: 'Geplante Sigmaresektion über eine mediane Laparotomie gestern Vormittag. Wundverband, eine Drainage im Unterbauch, Blasenkatheter, peripherer Venenzugang.',
    beschwerden: [
      { text: '„In Ruhe geht es. Aber husten oder bewegen – das zieht furchtbar.“' },
      { text: 'Schmerz in Ruhe NRS 3, bei Bewegung und Husten NRS 6.', quelle: 'ch-schmerz' },
      { text: 'Atmet flach, vermeidet das Abhusten, leicht brodelndes Atemgeräusch beim Sprechen.', quelle: 'ch-atmung' }
    ],
    anamnese: [
      { text: 'Wiederholte Divertikelentzündungen, deshalb geplante Operation.' },
      { text: 'Raucht seit 40 Jahren etwa eine Schachtel pro Tag, laut eigener Aussage „seit einer Woche weniger“.', quelle: 'ch-atmung' },
      { text: 'Ehefrau ist telefonisch erreichbar und möchte informiert werden.' }
    ],
    vorerkrankungen: [
      { text: 'Koronare Herzkrankheit, Stent vor vier Jahren' },
      { text: 'Chronisch obstruktive Lungenerkrankung (COPD)' },
      { text: 'Arterielle Hypertonie' }
    ],
    medikation: [
      { wirkstoff: 'Acetylsalicylsäure', gruppe: 'Thrombozytenaggregationshemmer (perioperativ fortgeführt)' },
      { wirkstoff: 'Enoxaparin', gruppe: 'niedermolekulares Heparin (Thromboseprophylaxe)' },
      { wirkstoff: 'Metamizol', gruppe: 'Nichtopioid-Analgetikum, fest angeordnet' },
      { wirkstoff: 'Piritramid', gruppe: 'Opioid-Analgetikum, ärztliche Bedarfsanordnung mit Kriterien' },
      { wirkstoff: 'Bisoprolol', gruppe: 'Betablocker' },
      { wirkstoff: 'Tiotropium', gruppe: 'inhalatives Anticholinergikum' },
      { wirkstoff: 'Vollelektrolytlösung', gruppe: 'Infusion nach Anordnung' }
    ],
    allergien: ['keine bekannt'],
    laborZeit: 'heute 06:00',
    labor: [
      { parameter: 'Hämoglobin', wert: '11,8', einheit: 'g/dl', referenz: '13,5–17,5 (Männer)', bewertung: 'niedrig', quelle: 'ch-labor' },
      { parameter: 'Leukozyten', wert: '11,2', einheit: '/nl', referenz: '4–10', bewertung: 'hoch', quelle: 'ch-labor' },
      { parameter: 'CRP', wert: '62', einheit: 'mg/l', referenz: '< 5', bewertung: 'hoch', quelle: 'ch-labor' },
      { parameter: 'Kalium', wert: '4,0', einheit: 'mmol/l', referenz: '3,5–5,0', bewertung: 'normal', quelle: 'ch-labor' }
    ],
    pflegeanamnese: [
      { bereich: 'Mobilität', text: 'Vor der OP selbstständig. Seit der OP noch nicht außerhalb des Bettes.' },
      { bereich: 'Wunde', text: 'Verband trocken, keine Durchblutung sichtbar, Wundränder nicht beurteilbar (Verband bleibt nach Standard zunächst geschlossen).', quelle: 'ch-wunde' },
      { bereich: 'Drainage', text: 'Seit OP 90 ml serös-blutig, in der Nacht kaum Förderung.', quelle: 'ch-drainage' },
      { bereich: 'Ausscheidung', text: 'Blasenkatheter: Urin klar, zuletzt etwa 60 ml pro Stunde.', quelle: 'ch-urin' },
      { bereich: 'Beine', text: 'Keine Schwellung, Waden weich, keine Rötung; Thromboseprophylaxestrümpfe angezogen.', quelle: 'ch-beine' }
    ],
    vorwerte: [
      { zeit: 'gestern 19:00', werte: { af: 16, spo2: 95, o2: true, sys: 132, dia: 78, hf: 84, temp: 36.9, bewusstsein: 'A', schmerz: 4 }, notiz: 'Übernahme aus dem Aufwachraum' },
      { zeit: 'Nacht 02:00', werte: { af: 17, spo2: 94, o2: true, sys: 126, dia: 74, hf: 86, temp: 37.3, bewusstsein: 'A', schmerz: 3 } }
    ],
    berichte: [
      { zeit: 'Nacht 02:00', text: 'Schläft mit Unterbrechungen. Bedarfsanalgesie nach Anordnung einmal erhalten, danach NRS 3.' }
    ]
  },
  startWerte: { af: 18, spo2: 94, o2: true, sys: 128, dia: 76, hf: 88, temp: 37.6, bewusstsein: 'A', schmerz: 3 },
  news2: true,
  start: 'uebernahme',
  knoten: k([
    {
      id: 'uebernahme', typ: 'erhebung', phase: 'Übernahme am Bett', dims: ['denken', 'sicherheit', 'priorisierung'],
      situation: ['Herr Albrecht liegt flach im Bett und hält sich beim Sprechen den Bauch. Der Sauerstoff läuft über eine Nasenbrille.', 'Verschaffen Sie sich einen strukturierten Überblick über den ersten postoperativen Tag.'],
      frage: 'Was erheben Sie?',
      optionen: [
        { id: 'ch-vital', text: 'Vitalzeichen messen', befund: 'Messung übernommen – siehe Vitalwerte.', relevant: true, minuten: 4, misst: true, erklaerung: 'Ausgangswerte sind die Grundlage, um eine Nachblutung oder Infektion später überhaupt zu erkennen.' },
        { id: 'ch-schmerz', text: 'Schmerz in Ruhe und bei Bewegung erfragen (NRS)', befund: 'Ruhe NRS 3, Bewegung/Husten NRS 6.', relevant: true, minuten: 2, erklaerung: 'Die Schmerzeinschätzung bei Belastung zeigt, ob Mobilisation und Abhusten möglich sind.' },
        { id: 'ch-wunde', text: 'Verband auf Durchblutung und Sitz kontrollieren', befund: 'Verband trocken und intakt.', relevant: true, minuten: 2, erklaerung: 'Der Ausgangsbefund des Verbands macht eine spätere Veränderung erkennbar.' },
        { id: 'ch-drainage', text: 'Drainage: Menge, Aussehen, Durchgängigkeit', befund: 'Seit OP 90 ml serös-blutig, nachts kaum Förderung.', relevant: true, minuten: 2, erklaerung: 'Die Drainage ist ein wichtiges Fenster zur Nachblutung – Menge und Farbe werden mit Uhrzeit festgehalten.' },
        { id: 'ch-urin', text: 'Urinausscheidung über den Blasenkatheter prüfen', befund: 'Klar, etwa 60 ml pro Stunde.', relevant: true, minuten: 1, erklaerung: 'Die Urinmenge zeigt indirekt die Kreislaufsituation.' },
        { id: 'ch-atmung', text: 'Atmung beobachten, Abhusten und Rauchanamnese erfragen', befund: 'Flache Schonatmung, vermeidet Husten, Raucher mit COPD.', relevant: true, minuten: 2, erklaerung: 'Schonatmung bei Bauchschmerz, COPD und Rauchen erhöhen das Pneumonierisiko deutlich.' },
        { id: 'ch-beine', text: 'Beine auf Thrombosezeichen ansehen', befund: 'Unauffällig, Strümpfe sitzen.', relevant: true, minuten: 1, erklaerung: 'Ausgangsbefund für die Thromboseprophylaxe.' },
        { id: 'ch-labor', text: 'Postoperatives Labor ansehen', befund: 'Hb 11,8 g/dl, Leukozyten und CRP erhöht.', relevant: true, minuten: 2, erklaerung: 'Der Hb-Ausgangswert ist für eine spätere Blutungsbeurteilung wichtig.' },
        { id: 'ch-tv', text: 'Fernseher anmelden', befund: 'Erledigt.', relevant: false, minuten: 4, erklaerung: 'Freundlich, aber nicht jetzt.' },
        { id: 'ch-haare', text: 'Haare waschen im Bett anbieten', befund: 'Herr Albrecht lehnt ab.', relevant: false, minuten: 3, erklaerung: 'Körperpflege kann warten, bis die Schmerzen eingestellt sind.' }
      ],
      weiter: { gut: 'prio', schlecht: 'prio', minuten: 0, folgeSchlecht: 'Einige wesentliche Befunde fehlen in Ihrem Überblick.' }
    },
    {
      id: 'prio', typ: 'reihenfolge', phase: 'Morgen-Planung', dims: ['priorisierung', 'fachwissen'],
      situation: ['Der Arztplan sieht für heute die Erstmobilisation vor. Herr Albrecht sagt: „Aufstehen? Das schaffe ich nie.“'],
      frage: 'In welcher Reihenfolge gehen Sie vor?',
      schritte: [
        { id: 'schmerz', text: 'Schmerz bei Bewegung einschätzen und die angeordnete Bedarfsanalgesie geben, Wirkeintritt abwarten', erklaerung: 'Ausreichende Schmerzlinderung ist die Voraussetzung für Mobilisation und Abhusten (DNQP Schmerzmanagement).' },
        { id: 'vital', text: 'Vitalzeichen vor der Mobilisation kontrollieren', erklaerung: 'Ein instabiler Kreislauf wäre ein Grund, die Mobilisation zu verschieben.' },
        { id: 'mobil', text: 'Schrittweise mobilisieren: Bettkante, Stand, wenige Schritte – zu zweit, Kreislauf beobachten', erklaerung: 'Frühmobilisation fördert Atmung, Darm und Kreislauf und ist Teil der Thromboseprophylaxe.' },
        { id: 'atem', text: 'Im Sitzen Atemübungen und Abhusten mit Wundschutz (Hände oder Kissen auf die Wunde) anleiten', erklaerung: 'Aufrechte Position und Schmerzfreiheit verbessern die Belüftung – Pneumonieprophylaxe.' },
        { id: 'reeval', text: 'Schmerz und Belastung neu einschätzen, Wirkung dokumentieren', erklaerung: 'Wiedereinschätzung nach jeder Maßnahme zeigt, ob der Plan angepasst werden muss.' }
      ],
      weiter: { gut: 'probleme', schlecht: 'probleme', minuten: 45, werteGut: { schmerz: 2, spo2: 95 }, werteSchlecht: { schmerz: 6 }, folgeGut: 'Herr Albrecht sitzt zehn Minuten im Stuhl und hustet zweimal kräftig ab.', folgeSchlecht: 'Die Mobilisation bricht ab: Herr Albrecht hat zu starke Schmerzen.' }
    },
    {
      id: 'probleme', typ: 'pflegeproblem', phase: 'Pflegeplanung', dims: ['denken', 'fachwissen'],
      situation: ['Sie aktualisieren die Pflegeplanung für den ersten postoperativen Tag.'],
      frage: 'Welche Pflegeprobleme formulieren Sie – mit welcher Begründung?',
      probleme: [
        { id: 'schmerz', text: 'Akute Schmerzen bei Bewegung und Husten', zutreffend: true, begruendungen: ['NRS 6 bei Bewegung, vermeidet Husten und Lagewechsel', 'Er klagt viel', 'Er hat eine KHK'], richtig: 0, erklaerung: 'Schmerz begrenzt Mobilisation und Atmung – Einschätzung in Ruhe und bei Belastung.' },
        { id: 'pneu', text: 'Erhöhtes Pneumonierisiko', zutreffend: true, begruendungen: ['Er bekommt Sauerstoff', 'Schonatmung, eingeschränktes Abhusten, COPD, Rauchen, Oberbauch-/Mittellinienschnitt', 'Leukozyten sind erhöht'], richtig: 1, erklaerung: 'Mehrere Risikofaktoren treffen zusammen; Atemübungen, Mobilisation und Schmerzlinderung wirken vorbeugend.' },
        { id: 'thrombose', text: 'Erhöhtes Thromboserisiko', zutreffend: true, begruendungen: ['Große Bauchoperation, eingeschränkte Mobilität, Alter', 'Er trägt Strümpfe', 'Die Beine sind unauffällig'], richtig: 0, erklaerung: 'Basismaßnahmen (Mobilisation, Bewegungsübungen) ergänzen die ärztlich angeordnete medikamentöse Prophylaxe.' },
        { id: 'infekt', text: 'Infektionsgefahr über Wunde, Drainage, Katheter und Venenzugang', zutreffend: true, begruendungen: ['Eintrittspforten durch Wunde und mehrere Zugänge', 'CRP ist erhöht – er hat eine Infektion', 'Er ist Raucher'], richtig: 0, erklaerung: 'Ein erhöhter CRP-Wert am ersten Tag nach der OP ist häufig postoperativ bedingt und keine Diagnose – das Risiko begründen die Zugänge.' },
        { id: 'mangel', text: 'Mangelernährung', zutreffend: false, begruendungen: ['Er isst heute noch wenig', 'BMI erhöht', 'Kostaufbau nach Anordnung'], richtig: 0, erklaerung: 'Ein geplanter postoperativer Kostaufbau ist kein Ernährungsdefizit; es gibt keinen Hinweis auf vorbestehende Mangelernährung.' }
      ],
      weiter: { gut: 'mittag', schlecht: 'mittag', minuten: 15 }
    },
    {
      id: 'mittag', typ: 'auswahl', phase: 'Mittagsrunde', zeitsprung: 'Mittags, knapp vier Stunden später', sprung: 215, misst: true, dims: ['denken', 'sicherheit'],
      werte: { af: 20, spo2: 95, sys: 102, dia: 64, hf: 112, temp: 36.8, schmerz: 5 },
      situation: [
        'Herr Albrecht ist unruhig, blass, die Stirn feucht. „Mir ist so komisch.“',
        'Die Drainage hat in der letzten Stunde 220 ml frisches, hellrotes Blut gefördert. Der Verband zeigt einen frischen Blutfleck. Urin zuletzt 25 ml pro Stunde.'
      ],
      frage: 'Welche Befunde sprechen für eine mögliche Nachblutung? Markieren Sie alle zutreffenden.',
      optionen: [
        { id: 'hf', text: 'Puls von 88 auf 112/min gestiegen', richtig: true, erklaerung: 'Ein steigender Puls ist oft das erste Kreislaufzeichen eines Volumenverlusts.' },
        { id: 'rr', text: 'Blutdruck von 128 auf 102 systolisch gefallen', richtig: true, erklaerung: 'Der Blutdruck fällt häufig erst später – zusammen mit dem Puls ein Warnzeichen.' },
        { id: 'drain', text: 'Drainage plötzlich hellrot und mit großer Menge', richtig: true, erklaerung: 'Zunehmende, frisch blutige Förderung ist ein direkter Hinweis.' },
        { id: 'haut', text: 'Blässe, Kaltschweißigkeit, Unruhe', richtig: true, erklaerung: 'Zeichen der Kreislaufzentralisation und Minderdurchblutung.' },
        { id: 'urin', text: 'Urinmenge auf 25 ml pro Stunde gesunken', richtig: true, erklaerung: 'Die Niere wird schlechter durchblutet – auch ein Kreislaufzeichen.' },
        { id: 'ass', text: 'Acetylsalicylsäure in der Medikation', richtig: true, erklaerung: 'Kein Befund, aber ein Risikofaktor, der die Blutungsneigung erhöht und in die Meldung gehört.' },
        { id: 'temp', text: 'Temperatur 36,8 °C', richtig: false, erklaerung: 'Normal – spricht weder für noch gegen eine Blutung.' },
        { id: 'spo2', text: 'SpO₂ 95 % unter Sauerstoff', richtig: false, erklaerung: 'Unverändert; die Sauerstoffsättigung ist bei Blutverlust lange normal und daher kein verlässliches Frühzeichen.' }
      ],
      weiter: { gut: 'news', schlecht: 'news', minuten: 3 }
    },
    {
      id: 'news', typ: 'news2', phase: 'Einschätzung', dims: ['denken', 'priorisierung'],
      situation: ['Die Werte von eben stehen in der Kurve.'],
      frage: 'Berechnen Sie den NEWS2 und wählen Sie die Reaktion.',
      weiter: { gut: 'isbar', schlecht: 'isbar', minuten: 1 }
    },
    {
      id: 'isbar', typ: 'baukasten', phase: 'Chirurgen informieren', schema: 'ISBAR', empfaenger: 'Diensthabender Chirurg Dr. Brandt (Telefon)', dims: ['kommunikation', 'sicherheit', 'priorisierung'],
      situation: ['Eine Kollegin bleibt bei Herrn Albrecht und lagert ihn flach. Sie rufen den diensthabenden Chirurgen an.'],
      frage: 'Formulieren Sie Ihre Meldung nach ISBAR.',
      abschnitte: [
        { label: 'I', titel: 'Identifikation', bausteine: [
          { text: '„Pflegefachperson Yilmaz, Station C2. Herr Albrecht, 67, Zimmer 5, erster Tag nach Sigmaresektion.“', guete: 'gut', erklaerung: 'Vollständig.' },
          { text: '„Ich rufe wegen dem Darm von gestern an.“', guete: 'falsch', erklaerung: 'Keine Identifikation, abwertend.' },
          { text: '„Herr Albrecht, Zimmer 5.“', guete: 'teil', erklaerung: 'Ohne Anrufer und OP-Kontext.' }
        ] },
        { label: 'S', titel: 'Situation', bausteine: [
          { text: '„Drainage in der letzten Stunde 220 ml hellrot, Verband frisch durchgeblutet. Puls 112, RR 102/64, blass und kaltschweißig. NEWS2 6.“', guete: 'gut', erklaerung: 'Leitbefund plus Kreislaufzeichen und Score.' },
          { text: '„Die Drainage fördert etwas.“', guete: 'falsch', erklaerung: 'Verharmlosend, ohne Menge und Farbe.' },
          { text: '„Er ist unruhig und der Puls ist hoch.“', guete: 'teil', erklaerung: 'Wichtig, aber der Leitbefund Drainage fehlt.' }
        ] },
        { label: 'B', titel: 'Hintergrund', bausteine: [
          { text: '„Heute früh stabil: Puls 88, RR 128/76, Drainage seit OP 90 ml. Nimmt Acetylsalicylsäure, bekommt Enoxaparin. Hb heute früh 11,8.“', guete: 'gut', erklaerung: 'Der Vergleich mit dem Ausgangswert zeigt die Dynamik; Gerinnungsrelevantes ist genannt.' },
          { text: '„Er hat COPD.“', guete: 'teil', erklaerung: 'Stimmt, ist aber für die Blutungsfrage nachrangig.' },
          { text: '„Er war morgens schon so wehleidig.“', guete: 'falsch', erklaerung: 'Wertend und irreführend.' }
        ] },
        { label: 'A', titel: 'Einschätzung', bausteine: [
          { text: '„Ich mache mir Sorgen, dass er nachblutet und der Kreislauf instabil wird.“', guete: 'gut', erklaerung: 'Klar formulierte pflegerische Sorge.' },
          { text: '„Er hat eine Anastomoseninsuffizienz.“', guete: 'falsch', erklaerung: 'Eine Diagnose – und hier auch fachlich unbegründet.' },
          { text: '„Vielleicht ist es nur der Kreislauf.“', guete: 'teil', erklaerung: 'Unterschätzt die Lage.' }
        ] },
        { label: 'R', titel: 'Empfehlung', bausteine: [
          { text: '„Bitte kommen Sie sofort. Er bleibt nüchtern und flach gelagert, ich kontrolliere alle 5 Minuten. Soll ich Blut für Labor und Kreuzprobe vorbereiten?“', guete: 'gut', erklaerung: 'Klare Bitte, eigene Sofortmaßnahmen, Vorbereitung als Rückfrage.' },
          { text: '„Melden Sie sich, wenn Sie Zeit haben.“', guete: 'falsch', erklaerung: 'Keine Dringlichkeit – bei möglicher Nachblutung gefährlich.' },
          { text: '„Was sollen wir tun?“', guete: 'teil', erklaerung: 'Legitim, aber ohne Zeitrahmen.' }
        ] }
      ],
      weiter: {
        gut: 'team', schlecht: 'verzoegert', minuten: 3,
        folgeGut: 'Dr. Brandt: „Ich bin in zwei Minuten da. Nüchtern lassen, Blut abnehmen ist gut.“',
        folgeSchlecht: 'Dr. Brandt fragt mehrfach nach und sagt dann, er komme „gleich“.',
        werteSchlecht: { hf: 124, sys: 92, dia: 56, af: 22 }
      }
    },
    {
      id: 'verzoegert', typ: 'entscheidung', phase: 'Zehn Minuten später', zeitsprung: '10 Minuten später', sprung: 7, misst: true,
      situation: ['Der Chirurg ist noch nicht da. Puls 124/min, RR 92/56. Herr Albrecht wirkt schläfrig, antwortet aber.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Notfallteam nach Hausstandard alarmieren und den Chirurgen parallel erneut anrufen: „Er wird instabil, wir brauchen Sie jetzt.“', next: 'team', minuten: 3, einstufung: 'geeignet', s: [3, 3, 3, 3, 3], erklaerung: 'Bei Verschlechterung wird ohne Zögern eskaliert. Das ist keine Grenzüberschreitung, sondern Pflicht.' },
        { id: 'b', text: 'Die Drainage abklemmen, damit weniger Blut verloren geht.', next: 'team', minuten: 4, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 0], erklaerung: 'Das Abklemmen ist ärztliche Entscheidung und verschleiert den Blutverlust – die Blutung geht im Bauch weiter.' },
        { id: 'c', text: 'Weiter warten und alle 15 Minuten messen.', next: 'team', minuten: 15, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 1], erklaerung: 'Ein instabiler Kreislauf duldet keinen Aufschub.', werte: { hf: 128, sys: 88, dia: 52 } }
      ]
    },
    {
      id: 'team', typ: 'entscheidung', phase: 'Teamarbeit',
      team: 'Der Chirurg untersucht Herrn Albrecht und stellt den Verdacht auf eine Nachblutung. Er ordnet Labor mit Blutgruppe und Kreuzprobe, Volumengabe und die Vorbereitung einer Revisionsoperation an; die Oberärztin und die Anästhesie sind informiert.',
      situation: ['Die Revision soll in etwa 30 Minuten beginnen.'],
      frage: 'Welche Vorbereitung übernehmen Sie pflegerisch?',
      optionen: [
        { id: 'a', text: 'Nüchternheit sichern, Zugang prüfen, Blutentnahme vorbereiten, Volumengabe nach Anordnung, Vitalzeichen engmaschig, OP-Checkliste, Herrn Albrecht erklären, was passiert; Ehefrau nach ärztlicher Absprache informieren.', next: 'doku', minuten: 25, einstufung: 'geeignet', s: [3, 3, 3, 3, 3], erklaerung: 'Strukturierte OP-Vorbereitung mit Überwachung und Information – alles im pflegerischen Rahmen.', werte: { hf: 108, sys: 106, dia: 66 } },
        { id: 'b', text: 'Zuerst das Bett frisch beziehen und den Patienten waschen, damit er sauber in den OP kommt.', next: 'doku', minuten: 25, einstufung: 'ungeeignet', s: [1, 1, 1, 0, 1], erklaerung: 'Bei einem Notfalleingriff hat die Kreislaufüberwachung Vorrang; Hygiene ja, aber nicht als Zeitfresser.' },
        { id: 'c', text: 'Den Patienten zum Gehen motivieren, damit der Kreislauf in Schwung kommt.', next: 'doku', minuten: 10, einstufung: 'ungeeignet', s: [0, 0, 1, 0, 0], erklaerung: 'Bei Kreislaufinstabilität besteht Sturz- und Kollapsgefahr. Flach lagern, nicht mobilisieren.' }
      ]
    },
    {
      id: 'doku', typ: 'dokumentation', phase: 'Dokumentation', dims: ['kommunikation', 'fachwissen'],
      situation: ['Herr Albrecht ist im OP. Sie ergänzen den Pflegebericht.'],
      frage: 'Welche Einträge sind sachlich, welche wertend oder ungenau?',
      eintraege: [
        { text: '12:05 Drainage 220 ml hellrot in 60 min, Verband frischer Blutfleck ca. 5 × 5 cm. HF 112/min, RR 102/64 mmHg, blass, kaltschweißig.', sachlich: true, erklaerung: 'Messbar und mit Uhrzeit.' },
        { text: 'Pat. hat sich heute morgen beim Aufstehen sehr angestellt.', sachlich: false, erklaerung: 'Wertend. Besser: Schmerz NRS, Dauer der Mobilisation, Abbruchgrund.' },
        { text: '12:08 Dr. Brandt telefonisch informiert, kommt sofort. Pat. nüchtern, flach gelagert.', sachlich: true, erklaerung: 'Informationsweitergabe und Maßnahmen nachvollziehbar.' },
        { text: 'Viel Blut in der Drainage.', sachlich: false, erklaerung: 'Ungenau: Menge, Farbe, Zeitraum fehlen.' },
        { text: '08:10 Mobilisation in den Stuhl für 10 min nach Bedarfsanalgesie, Schmerz bei Bewegung danach NRS 3, zweimal produktiv abgehustet.', sachlich: true, erklaerung: 'Maßnahme, Wirkung, Einschätzung.' }
      ],
      formulierung: {
        frage: 'Wie dokumentieren Sie die Information der Ehefrau?',
        optionen: [
          { text: '12:40 Ehefrau nach Absprache mit Dr. Brandt telefonisch über die Revision informiert; Rückruf durch den Operateur nach dem Eingriff vereinbart.', richtig: true, erklaerung: 'Wer, wann, was, mit wessen Absprache.' },
          { text: 'Ehefrau Bescheid gesagt.', richtig: false, erklaerung: 'Ohne Zeit, Inhalt und Absprache nicht nachvollziehbar.' },
          { text: 'Ehefrau war am Telefon sehr hysterisch.', richtig: false, erklaerung: 'Wertend; Wortlaut oder beobachtetes Verhalten beschreiben.' }
        ]
      },
      weiter: { gut: 'uebergabe', schlecht: 'uebergabe', minuten: 8 }
    },
    {
      id: 'uebergabe', typ: 'baukasten', phase: 'Übergabe', schema: 'Übergabe', empfaenger: 'Spätdienst', dims: ['kommunikation', 'sicherheit'],
      situation: ['Herr Albrecht kommt nach der Revision voraussichtlich auf die Intermediate-Care-Station. Sie übergeben den Spätdienst, der die Rückverlegung koordiniert.'],
      frage: 'Stellen Sie die Übergabe zusammen.',
      abschnitte: [
        { label: 'P', titel: 'Patient', bausteine: [
          { text: 'Herr Albrecht, 67, Zimmer 5, Sigmaresektion gestern, heute Revision wegen Verdachts auf Nachblutung.', guete: 'gut', erklaerung: 'Eindeutig mit Kontext.' },
          { text: 'Zimmer 5.', guete: 'teil', erklaerung: 'Zu knapp.' },
          { text: 'Der Bluter von heute Mittag.', guete: 'falsch', erklaerung: 'Abwertend und missverständlich.' }
        ] },
        { label: 'V', titel: 'Verlauf', bausteine: [
          { text: 'Morgens stabil, mobilisiert. 12:05 Drainage 220 ml hellrot, HF 112, RR 102/64, Chirurg informiert, 12:45 in den OP.', guete: 'gut', erklaerung: 'Zeitpunkte und Werte.' },
          { text: 'Mittags ging es ihm schlechter.', guete: 'teil', erklaerung: 'Ohne Befunde und Zeitpunkte.' },
          { text: 'Lief alles, steht in der Kurve.', guete: 'falsch', erklaerung: 'Die Kurve ersetzt keine Übergabe.' }
        ] },
        { label: 'O', titel: 'Offen / Risiken', bausteine: [
          { text: 'Rückmeldung aus dem OP abwarten, Verlegungsort klären, Ehefrau wartet auf Anruf des Operateurs. Blutungsrisiko (Acetylsalicylsäure), Pneumonierisiko (COPD, Raucher).', guete: 'gut', erklaerung: 'Offene Punkte und Risiken für die weitere Versorgung.' },
          { text: 'Nichts offen.', guete: 'falsch', erklaerung: 'Die Rückverlegung und Angehörigeninformation sind offen.' },
          { text: 'Bitte Ehefrau anrufen.', guete: 'teil', erklaerung: 'Ein Punkt, aber die Risiken fehlen.' }
        ] }
      ],
      weiter: { gut: 'ende_gut', schlecht: 'ende_neutral', minuten: 5 }
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Am Abend meldet der OP: Eine Gefäßblutung wurde versorgt, Herr Albrecht ist stabil.'],
      ende: { titel: 'Nachblutung früh erkannt', text: 'Sie haben morgens Ausgangsbefunde erhoben – nur dadurch fiel die Veränderung mittags so klar auf. Schmerzlinderung vor Mobilisation, Pneumonie- und Thromboseprophylaxe, dann rasches Eskalieren bei Kreislaufzeichen: ein guter erster postoperativer Tag in schwieriger Lage.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Herr Albrecht wurde operiert, der Spätdienst muss vieles nachfragen.'],
      ende: { titel: 'Versorgt, Übergabe lückenhaft', text: 'Die Nachblutung wurde behandelt. In der Übergabe fehlten Zeitpunkte, Werte oder offene Punkte.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'Ausgangsbefunde am Morgen (Vitalzeichen, Drainage, Verband, Hb) machen Veränderungen erst erkennbar.',
    'Zeichen einer Nachblutung: steigender Puls, später fallender Blutdruck, Blässe, Kaltschweißigkeit, Unruhe, sinkende Urinmenge, zunehmend blutige Drainage oder durchgebluteter Verband.',
    'Schmerz in Ruhe und bei Belastung einschätzen; ausreichende Analgesie nach Anordnung vor der Mobilisation (DNQP Schmerzmanagement).',
    'Frühmobilisation, Atemübungen mit Wundschutz und Bewegungsübungen sind pflegerische Basismaßnahmen der Pneumonie- und Thromboseprophylaxe.'
  ],
  meta: meta(Q.dnqpSchmerz, Q.vte, Q.news2, Q.who2007)
}
