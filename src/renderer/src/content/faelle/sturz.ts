// Fiktiver Fall (Altenpflege): nächtlicher Sturz einer Bewohnerin unter Antikoagulation.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

export const STURZ: Fall = {
  id: 'sturz',
  einsatzort: 'altenpflege',
  titel: 'Neben dem Bett',
  kurz: 'Sturz in der Nacht, Antikoagulation',
  leitsymptom: 'Nachts am Boden aufgefunden, Platzwunde an der Stirn, Schmerzen in der linken Leiste',
  ort: 'Pflegeheim, Wohnbereich 2, Zimmer 14',
  rolle: 'Sie sind Pflegefachperson im Nachtdienst und für zwei Wohnbereiche zuständig, unterstützt von einer Pflegehelferin.',
  uhrzeit: '03:10',
  patient: { name: 'Elfriede Baumann', alter: 87, geschlecht: 'w', gewichtKg: 58 },
  akte: {
    aufnahme: 'Lebt seit zwei Jahren im Pflegeheim. Pflegegrad 3. Tochter hat eine Vorsorgevollmacht für Gesundheitsangelegenheiten.',
    beschwerden: [
      { text: '„Ich wollte doch nur zur Toilette. Mein Bein tut so weh.“' },
      { text: 'Schmerz in der linken Leiste NRS 7 bei Bewegung, in Ruhe NRS 4.', quelle: 'st-bein' }
    ],
    anamnese: [
      { text: 'Bekannte leichte bis mittelschwere Demenz: örtlich meist orientiert, zeitlich nicht – das ist ihr gewohnter Zustand.', quelle: 'st-bewusst' },
      { text: 'Zwei Stürze im letzten Jahr ohne Verletzung (Sturzereignisprotokolle).' },
      { text: 'Patientenverfügung liegt in der Dokumentation: wünscht Krankenhausbehandlung bei behandelbaren Erkrankungen.', quelle: 'st-papiere' }
    ],
    vorerkrankungen: [
      { text: 'Vorhofflimmern' },
      { text: 'Demenz vom Alzheimer-Typ' },
      { text: 'Osteoporose' },
      { text: 'Arterielle Hypertonie' }
    ],
    medikation: [
      { wirkstoff: 'Apixaban', gruppe: 'direktes orales Antikoagulans', quelle: 'st-med' },
      { wirkstoff: 'Bisoprolol', gruppe: 'Betablocker', quelle: 'st-med' },
      { wirkstoff: 'Torasemid', gruppe: 'Schleifendiuretikum', quelle: 'st-med' },
      { wirkstoff: 'Alendronsäure', gruppe: 'Bisphosphonat', quelle: 'st-med' },
      { wirkstoff: 'Colecalciferol', gruppe: 'Vitamin D', quelle: 'st-med' }
    ],
    allergien: ['keine bekannt'],
    labor: [],
    pflegeanamnese: [
      { bereich: 'Kopf', text: 'Stirn rechts: Platzwunde etwa 2 cm, blutet leicht, Beule darum herum.', quelle: 'st-kopf' },
      { bereich: 'Bein', text: 'Linkes Bein wirkt verkürzt und ist nach außen gedreht; sie kann es nicht anheben.', quelle: 'st-bein' },
      { bereich: 'Bewusstsein', text: 'Wach, erkennt Sie, örtlich orientiert, zeitlich nicht (wie gewohnt). Erinnert sich nicht, wie sie gefallen ist.', quelle: 'st-bewusst' },
      { bereich: 'Umgebung', text: 'Barfuß, Nachtlicht aus, Brille auf dem Nachttisch, Rollator am Fenster. Boden trocken.', quelle: 'st-umgebung' },
      { bereich: 'Mobilität', text: 'Geht tagsüber mit Rollator, nachts zwei- bis dreimal zur Toilette.' }
    ],
    vorwerte: [
      { zeit: 'gestern 18:00', werte: { af: 16, spo2: 95, o2: false, sys: 138, dia: 78, hf: 78, temp: 36.6, bewusstsein: 'A' } }
    ],
    berichte: [
      { zeit: 'Spätdienst 21:00', text: 'Ins Bett begleitet, Klingel in Reichweite, wirkte müde.' }
    ]
  },
  startWerte: { af: 20, spo2: 95, o2: false, sys: 158, dia: 86, hf: 96, temp: 36.4, bewusstsein: 'A', schmerz: 7 },
  news2: false,
  start: 'auffinden',
  knoten: k([
    {
      id: 'auffinden', typ: 'entscheidung', phase: 'Auffinden',
      situation: ['Bei Ihrem Rundgang finden Sie Frau Baumann neben ihrem Bett auf dem Boden liegend. Sie stöhnt, an der Stirn ist Blut.'],
      frage: 'Was tun Sie zuerst?',
      optionen: [
        { id: 'a', text: 'Ansprechen, auf Bewusstsein und Atmung achten, bei ihr bleiben und die Kollegin rufen. Noch nicht aufheben.', next: 'erhebung', minuten: 2, einstufung: 'geeignet', s: [3, 3, 2, 3, 3], erklaerung: 'Erst Lebensfunktionen, dann Verletzungen einschätzen. Hochheben vor der Einschätzung kann Verletzungen verschlimmern.' },
        { id: 'b', text: 'Mit der Kollegin sofort ins Bett heben, damit sie nicht auskühlt.', next: 'erhebung', minuten: 3, einstufung: 'ungeeignet', s: [0, 1, 1, 1, 0], erklaerung: 'Bei einer möglichen Hüftfraktur verursacht das Anheben starke Schmerzen und kann schaden. Wärme gibt eine Decke.', folge: 'Frau Baumann schreit beim Anheben vor Schmerz auf; Sie legen sie wieder ab.', werte: { schmerz: 9, hf: 104 } },
        { id: 'c', text: 'Erst das Sturzereignisprotokoll aus dem Dienstzimmer holen.', next: 'erhebung', minuten: 5, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 1], erklaerung: 'Dokumentation kommt nach der Versorgung.' }
      ]
    },
    {
      id: 'erhebung', typ: 'erhebung', phase: 'Einschätzung am Boden', dims: ['denken', 'sicherheit'],
      situation: ['Frau Baumann ist wach und antwortet. Die Pflegehelferin ist bei Ihnen.'],
      frage: 'Was erheben Sie?',
      optionen: [
        { id: 'st-vital', text: 'Vitalzeichen messen', befund: 'Messung übernommen.', relevant: true, minuten: 4, misst: true, erklaerung: 'Ausgangswerte für die Meldung und den Verlauf.' },
        { id: 'st-kopf', text: 'Kopf auf Verletzungen ansehen', befund: 'Platzwunde an der Stirn, Beule.', relevant: true, minuten: 1, erklaerung: 'Kopfverletzung bei Antikoagulation: Blutungsgefahr auch im Schädel.' },
        { id: 'st-bewusst', text: 'Bewusstsein und Orientierung mit dem gewohnten Zustand vergleichen', befund: 'Wie gewohnt örtlich orientiert; Erinnerungslücke für den Sturz.', relevant: true, minuten: 2, erklaerung: 'Nur der Vergleich mit dem Ausgangszustand zeigt eine Veränderung – wichtig bei Demenz.' },
        { id: 'st-bein', text: 'Beine ansehen, nach Schmerzen fragen (ohne aktiv zu bewegen)', befund: 'Linkes Bein verkürzt und außenrotiert, Leistenschmerz.', relevant: true, minuten: 2, erklaerung: 'Typischer Hinweis auf eine hüftgelenksnahe Fraktur.' },
        { id: 'st-med', text: 'Medikamentenplan prüfen', befund: 'Apixaban (Antikoagulans).', relevant: true, minuten: 2, erklaerung: 'Antikoagulation erhöht das Risiko einer Hirnblutung nach Kopfanprall.' },
        { id: 'st-umgebung', text: 'Sturzumstände erfassen (Schuhe, Licht, Brille, Hilfsmittel)', befund: 'Barfuß, ohne Licht und Brille, Rollator außer Reichweite.', relevant: true, minuten: 1, erklaerung: 'Grundlage für Sturzprotokoll und Analyse.' },
        { id: 'st-papiere', text: 'Patientenverfügung und Vollmacht in der Dokumentation nachsehen', befund: 'Wünscht Krankenhausbehandlung; Tochter bevollmächtigt.', relevant: true, minuten: 2, erklaerung: 'Bestimmt das weitere Vorgehen und wer zu informieren ist.' },
        { id: 'st-bett', text: 'Bett frisch beziehen', befund: 'Erledigt.', relevant: false, minuten: 5, erklaerung: 'Jetzt nicht.' },
        { id: 'st-bz', text: 'Blutzucker messen', befund: '118 mg/dl.', relevant: false, minuten: 2, erklaerung: 'Kein Diabetes und keine Hinweise auf Unterzucker – hier ohne Mehrwert.' }
      ],
      weiter: { gut: 'gefahr', schlecht: 'gefahr', minuten: 0 }
    },
    {
      id: 'gefahr', typ: 'auswahl', phase: 'Risiken erkennen', dims: ['denken', 'sicherheit', 'fachwissen'],
      situation: ['Sie fassen Ihre Befunde zusammen.'],
      frage: 'Welche Befunde machen eine sofortige ärztliche Abklärung nötig?',
      optionen: [
        { id: 'kopf', text: 'Kopfverletzung unter Antikoagulation', richtig: true, erklaerung: 'Erhöhtes Blutungsrisiko; NICE NG232 empfiehlt bei Antikoagulation eine zeitnahe Bildgebung zu erwägen – die Entscheidung trifft die Ärztin.' },
        { id: 'bein', text: 'Verkürztes, außenrotiertes Bein mit Leistenschmerz', richtig: true, erklaerung: 'Verdacht auf hüftgelenksnahe Fraktur.' },
        { id: 'amnesie', text: 'Erinnerungslücke für den Sturz', richtig: true, erklaerung: 'Ein Hinweis, der nach Kopfanprall ärztlich eingeschätzt werden muss.' },
        { id: 'rr', text: 'Blutdruck 158/86 mmHg', richtig: false, erklaerung: 'Erhöht durch Schmerz und Stress, für sich kein Abklärungsgrund.' },
        { id: 'zeit', text: 'Zeitlich nicht orientiert', richtig: false, erklaerung: 'Das ist ihr gewohnter Zustand. Eine neue Verwirrtheit wäre dagegen ein Warnzeichen.' },
        { id: 'schuh', text: 'Sie war barfuß', richtig: false, erklaerung: 'Wichtig für die Sturzanalyse, aber kein medizinischer Notfallbefund.' }
      ],
      weiter: { gut: 'ruf', schlecht: 'ruf', minuten: 1 }
    },
    {
      id: 'ruf', typ: 'entscheidung', phase: 'Hilfe holen',
      situation: ['Es ist 03:20 Uhr. Die Hausärztin ist nachts nicht erreichbar.'],
      frage: 'Wen verständigen Sie?',
      optionen: [
        { id: 'a', text: 'Notruf 112: Verdacht auf Hüftfraktur und Kopfverletzung unter Antikoagulation; die Patientenverfügung wünscht Krankenhausbehandlung.', next: 'warten', minuten: 3, einstufung: 'geeignet', s: [3, 3, 3, 3, 3], erklaerung: 'Eine mögliche Fraktur plus Kopfverletzung unter Antikoagulation braucht Transport und Diagnostik im Krankenhaus.' },
        { id: 'b', text: 'Ärztlicher Bereitschaftsdienst 116117 und auf einen Hausbesuch warten.', next: 'warten', minuten: 40, einstufung: 'vertretbar', s: [1, 2, 2, 1, 2], erklaerung: 'Der Bereitschaftsdienst hilft bei nicht lebensbedrohlichen Fällen. Hier ist absehbar eine Klinikeinweisung nötig – das kostet Zeit.', folge: 'Die Bereitschaftsärztin kommt nach 40 Minuten und alarmiert den Rettungsdienst.' },
        { id: 'c', text: 'Bis zum Morgen warten und dann die Hausärztin anrufen.', next: 'warten', minuten: 60, einstufung: 'ungeeignet', s: [0, 0, 1, 0, 0], erklaerung: 'Eine Fraktur und eine mögliche Blutung im Kopf dulden keinen Aufschub.', folge: 'Um 04:20 ist Frau Baumann schläfriger. Sie rufen nun den Notruf.', werte: { bewusstsein: 'V', sys: 168, dia: 92, hf: 102 } }
      ]
    },
    {
      id: 'warten', typ: 'reihenfolge', phase: 'Bis der Rettungsdienst kommt', dims: ['priorisierung', 'fachwissen', 'sicherheit'],
      situation: ['Der Rettungsdienst ist unterwegs.'],
      frage: 'Ordnen Sie die Schritte.',
      schritte: [
        { id: 'bleiben', text: 'Bei ihr bleiben, beruhigen, Wärme durch Decke', erklaerung: 'Sicherheit und Schutz vor Auskühlung am Boden.' },
        { id: 'lage', text: 'Bein nicht bewegen, schmerzarm mit Kissen unterstützen', erklaerung: 'Schonung bei Frakturverdacht.' },
        { id: 'wunde', text: 'Platzwunde keimarm abdecken, leichter Druck', erklaerung: 'Blutstillung, Schutz der Wunde.' },
        { id: 'kontrolle', text: 'Bewusstsein, Atmung und Puls wiederholt kontrollieren', erklaerung: 'Eine Verschlechterung des Bewusstseins wäre ein Warnzeichen für eine Hirnblutung.' },
        { id: 'papiere', text: 'Überleitungsbogen, Medikamentenplan, Patientenverfügung und Vollmacht bereitlegen', erklaerung: 'Damit das Krankenhaus alle Informationen hat – vor allem die Antikoagulation.' }
      ],
      weiter: { gut: 'isbar', schlecht: 'isbar', minuten: 12, werteGut: { schmerz: 5 } }
    },
    {
      id: 'isbar', typ: 'baukasten', phase: 'Übergabe an den Rettungsdienst', schema: 'ISBAR', empfaenger: 'Notfallsanitäter des Rettungsdienstes', dims: ['kommunikation', 'sicherheit'],
      situation: ['Der Rettungsdienst trifft ein.'],
      frage: 'Übergeben Sie nach ISBAR.',
      abschnitte: [
        { label: 'I', titel: 'Identifikation', bausteine: [
          { text: '„Frau Elfriede Baumann, 87, Bewohnerin seit zwei Jahren, Pflegegrad 3.“', guete: 'gut', erklaerung: 'Eindeutig.' },
          { text: '„Das ist Oma Baumann.“', guete: 'falsch', erklaerung: 'Respektlos und unpräzise.' },
          { text: '„Frau Baumann.“', guete: 'teil', erklaerung: 'Ohne Alter und Kontext.' }
        ] },
        { label: 'S', titel: 'Situation', bausteine: [
          { text: '„Um 03:10 neben dem Bett am Boden gefunden, Sturz unbeobachtet. Platzwunde Stirn, linkes Bein verkürzt und außenrotiert, Leistenschmerz NRS 7.“', guete: 'gut', erklaerung: 'Zeitpunkt, Hergang, Befunde.' },
          { text: '„Sie ist hingefallen.“', guete: 'teil', erklaerung: 'Ohne Befunde.' },
          { text: '„Sie ist schon wieder aus dem Bett gefallen.“', guete: 'falsch', erklaerung: 'Vorwurfsvoll und ohne Befund.' }
        ] },
        { label: 'B', titel: 'Hintergrund', bausteine: [
          { text: '„Nimmt Apixaban wegen Vorhofflimmern. Demenz – gewohnt örtlich orientiert, zeitlich nicht. Osteoporose. Erinnert sich nicht an den Sturz.“', guete: 'gut', erklaerung: 'Antikoagulation und Ausgangszustand sind entscheidend.' },
          { text: '„Sie ist dement.“', guete: 'teil', erklaerung: 'Ausgangszustand und Antikoagulation fehlen.' },
          { text: '„Die Familie kümmert sich wenig.“', guete: 'falsch', erklaerung: 'Ohne Bezug und wertend.' }
        ] },
        { label: 'A', titel: 'Einschätzung', bausteine: [
          { text: '„Ich mache mir Sorgen wegen einer Hüftverletzung und der Kopfverletzung unter Antikoagulation. Bewusstsein bisher unverändert.“', guete: 'gut', erklaerung: 'Klar und ohne Diagnose.' },
          { text: '„Schenkelhalsfraktur.“', guete: 'falsch', erklaerung: 'Diagnose.' },
          { text: '„Wird schon nicht so schlimm sein.“', guete: 'falsch', erklaerung: 'Verharmlosend.' }
        ] },
        { label: 'R', titel: 'Empfehlung', bausteine: [
          { text: '„Hier sind Überleitungsbogen, Medikamentenplan, Patientenverfügung und die Vollmacht der Tochter. Ich informiere die Tochter. In welches Krankenhaus fahren Sie?“', guete: 'gut', erklaerung: 'Unterlagen, nächste Schritte, Rückfrage.' },
          { text: '„Nehmen Sie sie mit.“', guete: 'teil', erklaerung: 'Ohne Unterlagen und Rückfrage.' },
          { text: '„Unterlagen schicken wir morgen.“', guete: 'falsch', erklaerung: 'Die Antikoagulation muss sofort bekannt sein.' }
        ] }
      ],
      weiter: { gut: 'tochter', schlecht: 'tochter', minuten: 5 }
    },
    {
      id: 'tochter', typ: 'entscheidung', phase: 'Angehörige informieren', zeitsprung: 'Nach der Abfahrt des Rettungsdienstes',
      situation: ['Frau Baumann ist auf dem Weg ins Krankenhaus.'],
      frage: 'Wie informieren Sie die Tochter (Vorsorgebevollmächtigte)?',
      optionen: [
        { id: 'a', text: 'Jetzt anrufen: ruhig und sachlich, was passiert ist, welche Verletzungen vermutet werden, in welches Krankenhaus sie gebracht wird; Fragen beantworten, Rückruf anbieten.', next: 'doku', minuten: 8, einstufung: 'geeignet', s: [3, 2, 3, 3, 2], erklaerung: 'Die Bevollmächtigte muss zeitnah informiert werden, um im Krankenhaus Entscheidungen treffen zu können.' },
        { id: 'b', text: 'Erst morgen früh anrufen, um sie nicht zu wecken.', next: 'doku', minuten: 1, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1], erklaerung: 'Gut gemeint, aber die Klinik braucht möglicherweise ihre Entscheidung – etwa zu einer Operation.' },
        { id: 'c', text: '„Ihre Mutter ist gestürzt, weil sie nicht geklingelt hat.“', next: 'doku', minuten: 3, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 0], erklaerung: 'Schuldzuweisung statt Information.' }
      ]
    },
    {
      id: 'doku', typ: 'dokumentation', phase: 'Sturzprotokoll', dims: ['kommunikation', 'fachwissen'],
      situation: ['Sie füllen das Sturzereignisprotokoll aus.'],
      frage: 'Welche Einträge sind sachlich, welche nicht?',
      eintraege: [
        { text: '03:10 Bewohnerin neben dem Bett auf dem Boden liegend aufgefunden, Sturz unbeobachtet. Barfuß, Nachtlicht aus, Brille auf dem Nachttisch.', sachlich: true, erklaerung: 'Zeitpunkt und Umstände für die Analyse.' },
        { text: 'Bewohnerin ist mal wieder unvorsichtig gewesen.', sachlich: false, erklaerung: 'Schuldzuweisung, keine Beobachtung.' },
        { text: 'Platzwunde Stirn rechts ca. 2 cm, linkes Bein verkürzt und außenrotiert, Schmerz Leiste NRS 7.', sachlich: true, erklaerung: 'Verletzungsfolgen konkret.' },
        { text: 'Pat. hat sich die Hüfte gebrochen.', sachlich: false, erklaerung: 'Diagnose – beschreiben Sie den Befund.' },
        { text: '03:22 Notruf, 03:45 Übergabe an Rettungsdienst nach ISBAR mit Unterlagen; 03:55 Tochter (Bevollmächtigte) telefonisch informiert.', sachlich: true, erklaerung: 'Informationskette nachvollziehbar.' }
      ],
      weiter: { gut: 'uebergabe', schlecht: 'uebergabe', minuten: 10 }
    },
    {
      id: 'nachbereitung', typ: 'auswahl', phase: 'Nachbereitung', zeitsprung: 'Zwei Tage später', sprung: 2880, dims: ['fachwissen', 'sicherheit', 'denken'],
      situation: ['Frau Baumann wurde an der Hüfte operiert und soll in einigen Tagen zurückkehren. Im Team wird ihre Rückkehr vorbereitet.'],
      frage: 'Was gehört laut Expertenstandard Sturzprophylaxe und Recht zur Nachbereitung? Markieren Sie alle zutreffenden.',
      optionen: [
        { id: 'analyse', text: 'Den Sturz dokumentieren und analysieren (Umstände, Ursachen, Folgen)', richtig: true, erklaerung: 'DNQP: Jeder Sturz wird dokumentiert und analysiert.' },
        { id: 'risiko', text: 'Das Sturzrisiko nach dem Sturz erneut einschätzen', richtig: true, erklaerung: 'DNQP: Einschätzung nach einem Sturz wiederholen.' },
        { id: 'gemeinsam', text: 'Maßnahmen mit Frau Baumann und ihrer Tochter besprechen und anpassen (z. B. Nachtlicht, rutschfeste Schuhe, Toilettengang begleiten)', richtig: true, erklaerung: 'Maßnahmen werden gemeinsam mit Betroffenen und Angehörigen geplant und überprüft.' },
        { id: 'gitter', text: 'Bettgitter jede Nacht hochziehen, damit sie nicht aufsteht', richtig: false, erklaerung: 'Regelmäßig hochgezogene Bettgitter sind eine freiheitsentziehende Maßnahme – nur mit wirksamer Einwilligung bzw. Genehmigung des Betreuungsgerichts (§ 1831 Abs. 4 BGB).' },
        { id: 'gurt', text: 'Nachts einen Bauchgurt anlegen', richtig: false, erklaerung: 'Ebenfalls eine freiheitsentziehende Maßnahme (§ 1831 Abs. 4 BGB) – mildere Mittel haben Vorrang.' },
        { id: 'brille', text: 'Brille, Klingel und Rollator nachts in Reichweite', richtig: true, erklaerung: 'Einfache Umgebungsanpassungen.' }
      ],
      weiter: { gut: 'ende_gut', schlecht: 'ende_neutral', minuten: 15 }
    },
    {
      id: 'uebergabe', typ: 'baukasten', phase: 'Übergabe', schema: 'Übergabe', empfaenger: 'Frühdienst (am Morgen nach dem Sturz)', dims: ['kommunikation', 'sicherheit'],
      sprung: 120, zeitsprung: '06:00 Uhr', situation: ['Übergabe an den Frühdienst.'],
      frage: 'Stellen Sie die Übergabe zusammen.',
      abschnitte: [
        { label: 'P', titel: 'Bewohnerin', bausteine: [
          { text: 'Frau Baumann, Zimmer 14, nachts gestürzt und ins Krankenhaus gebracht.', guete: 'gut', erklaerung: 'Eindeutig.' },
          { text: 'Zimmer 14 ist leer.', guete: 'falsch', erklaerung: 'Respektlos und ohne Information.' },
          { text: 'Frau Baumann ist weg.', guete: 'teil', erklaerung: 'Unklar.' }
        ] },
        { label: 'V', titel: 'Verlauf', bausteine: [
          { text: '03:10 aufgefunden, Platzwunde Stirn, Verdacht Hüftverletzung links, Apixaban; 03:45 Rettungsdienst, Klinikum Nord; Tochter informiert.', guete: 'gut', erklaerung: 'Wann, was, wohin, wer informiert.' },
          { text: 'Hingefallen, im Krankenhaus.', guete: 'teil', erklaerung: 'Ohne Details.' },
          { text: 'War eine unruhige Nacht.', guete: 'falsch', erklaerung: 'Ohne Inhalt.' }
        ] },
        { label: 'O', titel: 'Offen', bausteine: [
          { text: 'Hausärztin heute informieren, Rückmeldung aus der Klinik abwarten, Sturzanalyse im Team, Pflegedienstleitung informieren.', guete: 'gut', erklaerung: 'Klare Folgeaufgaben.' },
          { text: 'Mal in der Klinik anrufen.', guete: 'teil', erklaerung: 'Unvollständig.' },
          { text: 'Nichts.', guete: 'falsch', erklaerung: 'Aufgaben bleiben liegen.' }
        ] }
      ],
      weiter: { gut: 'nachbereitung', schlecht: 'nachbereitung', minuten: 5 }
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Frau Baumann kehrt nach der Operation zurück, der Pflegeplan ist angepasst.'],
      ende: { titel: 'Sicher versorgt, sauber nachbereitet', text: 'Sie haben Frau Baumann nicht vorschnell bewegt, die Gefahr der Antikoagulation erkannt, rasch den Rettungsdienst gerufen, vollständig übergeben und den Sturz ohne freiheitsentziehende Maßnahmen nachbereitet.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Frau Baumann kehrt zurück, doch der Pflegeplan ist kaum angepasst.'],
      ende: { titel: 'Versorgt, Nachbereitung lückenhaft', text: 'Die Notfallversorgung lief. In der Nachbereitung fehlten jedoch Analyse, Neueinschätzung des Sturzrisikos oder es wurden freiheitsentziehende Maßnahmen erwogen.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'Nach einem Sturz nicht sofort aufheben: erst Bewusstsein, Atmung und Verletzungen einschätzen.',
    'Kopfverletzung unter Antikoagulation: ärztliche Abklärung ohne Verzögerung; NICE NG232 empfiehlt, zeitnah eine Bildgebung zu erwägen.',
    'Verkürztes, außenrotiertes Bein mit Leistenschmerz: Verdacht auf hüftgelenksnahe Fraktur – nicht bewegen.',
    'DNQP Sturzprophylaxe: jeden Sturz dokumentieren und analysieren, das Sturzrisiko erneut einschätzen, Maßnahmen mit Betroffenen und Angehörigen anpassen. Bettgitter oder Gurte sind freiheitsentziehende Maßnahmen: nur mit wirksamer Einwilligung bzw. betreuungsgerichtlicher Genehmigung.'
  ],
  meta: meta(Q.dnqpSturz, Q.ng232, Q.bgb1831, Q.who2007)
}
