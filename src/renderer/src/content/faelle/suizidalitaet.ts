// Fiktiver Fall (Psychiatrie): akute Suizidalität und Agitation – Gesprächsführung, Sicherheit, Deeskalation, Recht.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

export const SUIZIDALITAET: Fall = {
  id: 'suizidalitaet',
  einsatzort: 'psychiatrie',
  titel: 'Auf einmal so ruhig',
  kurz: 'Akute Suizidalität, Deeskalation',
  leitsymptom: 'Plötzliche Gelassenheit nach Tagen der Hoffnungslosigkeit, verschenkt persönliche Dinge',
  ort: 'Allgemeinpsychiatrische Station, offen geführt, Zimmer 3',
  rolle: 'Sie sind Pflegefachperson im Spätdienst und Bezugspflegeperson von Frau Kessler.',
  uhrzeit: '19:30',
  patient: { name: 'Miriam Kessler', alter: 34, geschlecht: 'w' },
  akte: {
    aufnahme: 'Vor fünf Tagen freiwillig aufgenommen wegen einer schweren depressiven Episode nach Trennung und Verlust der Arbeitsstelle.',
    beschwerden: [
      { text: '„Heute geht es mir eigentlich gut. Bald wird alles leichter.“' },
      { text: 'Hat ihrer Zimmernachbarin heute ihr Lieblingsarmband geschenkt: „Ich brauche es nicht mehr.“', quelle: 'ps-mitpat' }
    ],
    anamnese: [
      { text: 'Suizidversuch vor zwei Jahren mit Tabletten, danach ambulante Psychotherapie.', quelle: 'ps-anamnese' },
      { text: 'Lebt allein, Schwester als Vertrauensperson; Kontakt zur Schwester nach Angabe der Patientin „abgebrochen“.', quelle: 'ps-anamnese' }
    ],
    vorerkrankungen: [
      { text: 'Rezidivierende depressive Störung' }
    ],
    medikation: [
      { wirkstoff: 'Sertralin', gruppe: 'Antidepressivum (SSRI), seit Aufnahme eindosiert' },
      { wirkstoff: 'Zopiclon', gruppe: 'Schlafmittel, ärztliche Bedarfsanordnung' }
    ],
    allergien: ['keine bekannt'],
    labor: [],
    pflegeanamnese: [
      { bereich: 'Stimmung', text: 'Bis gestern gedrückt, hoffnungslos („Es hat alles keinen Sinn“). Heute auffällig gelöst und freundlich.', quelle: 'ps-bericht' },
      { bereich: 'Schlaf', text: 'Schläft schlecht, hat in den letzten Nächten die Bedarfsmedikation „nicht gebraucht“ – nimmt die Tablette aber jeweils entgegen.', quelle: 'ps-bericht' },
      { bereich: 'Zimmer', text: 'Im Kulturbeutel liegen mehrere ausgedrückte und volle Tabletten in einem Taschentuch.', quelle: 'ps-zimmer' },
      { bereich: 'Absprachen', text: 'Ausgang nur in Begleitung (ärztliche Festlegung bei Aufnahme).' }
    ],
    vorwerte: [
      { zeit: 'Aufnahme', werte: { af: 15, spo2: 98, o2: false, sys: 116, dia: 72, hf: 84, temp: 36.6, bewusstsein: 'A' } }
    ],
    berichte: [
      { zeit: 'gestern 20:10', text: 'Pat. sagt im Gespräch: „Es hat alles keinen Sinn mehr.“ Distanziert sich auf Nachfrage von Suizidgedanken.', quelle: 'ps-bericht' },
      { zeit: 'heute 14:00', text: 'Nimmt an der Gruppe teil, wirkt entspannt.' }
    ]
  },
  startWerte: { af: 16, spo2: 98, o2: false, sys: 118, dia: 72, hf: 88, temp: 36.6, bewusstsein: 'A' },
  news2: false,
  start: 'beobachtung',
  knoten: k([
    {
      id: 'beobachtung', typ: 'erhebung', phase: 'Abendrunde', dims: ['denken', 'sicherheit'],
      situation: ['Frau Kessler sitzt auf ihrem Bett und sortiert Briefe. Sie lächelt Sie an: „Alles gut, wirklich.“', 'Ihre Zimmernachbarin hält Sie auf dem Flur kurz an.'],
      frage: 'Welche Informationen holen Sie ein?',
      optionen: [
        { id: 'ps-mitpat', text: 'Der Zimmernachbarin zuhören', befund: 'Frau Kessler hat ihr heute ihr Lieblingsarmband geschenkt.', relevant: true, minuten: 2, erklaerung: 'Das Verschenken persönlicher Dinge kann ein Warnsignal für konkrete Suizidpläne sein.' },
        { id: 'ps-bericht', text: 'Pflegeberichte der letzten Tage lesen', befund: 'Gestern noch Hoffnungslosigkeit; nimmt Bedarfstabletten entgegen, ohne sie „zu brauchen“.', relevant: true, minuten: 3, erklaerung: 'Ein plötzlicher Stimmungsumschwung nach Hoffnungslosigkeit kann Entlastung durch einen gefassten Entschluss bedeuten.' },
        { id: 'ps-anamnese', text: 'Anamnese auf frühere Suizidversuche prüfen', befund: 'Suizidversuch mit Tabletten vor zwei Jahren; sozialer Rückzug.', relevant: true, minuten: 2, erklaerung: 'Frühere Suizidversuche gehören zu den stärksten Risikofaktoren.' },
        { id: 'ps-zimmer', text: 'Gemeinsam mit ihr auf gefährliche Gegenstände achten (Zimmercheck nach Stationsstandard)', befund: 'Gesammelte Tabletten im Kulturbeutel.', relevant: true, minuten: 4, erklaerung: 'Zugang zu Mitteln (hier gesammelte Tabletten) erhöht die Gefahr unmittelbar. Durchsuchungen nur nach Stationsstandard und transparent.' },
        { id: 'ps-vital', text: 'Vitalzeichen messen', befund: 'Unauffällig.', relevant: false, minuten: 3, misst: true, erklaerung: 'Hier ohne Hinweis auf eine körperliche Ursache – nachrangig.' },
        { id: 'ps-plan', text: 'Wochenplan für morgen besprechen', befund: 'Sie nickt nur.', relevant: false, minuten: 4, erklaerung: 'Ablenkung statt Klärung.' }
      ],
      weiter: { gut: 'gespraech', schlecht: 'gespraech', minuten: 0 }
    },
    {
      id: 'gespraech', typ: 'entscheidung', phase: 'Gespräch',
      situation: ['Sie setzen sich zu Frau Kessler, ohne Zeitdruck, in ruhiger Umgebung.'],
      frage: 'Wie sprechen Sie das Thema an?',
      optionen: [
        { id: 'a', text: '„Ich habe gehört, dass Sie Ihr Armband verschenkt haben, und Sie wirken heute so anders. Ich mache mir Sorgen. Denken Sie daran, sich das Leben zu nehmen?“', next: 'geheim', minuten: 10, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Direkt, offen und wertschätzend. Die NVL Unipolare Depression empfiehlt, Suizidalität regelmäßig und direkt anzusprechen – aktives Fragen löst keine Suizidalität aus.', folge: 'Frau Kessler schweigt lange. Dann: „Ja. Ich habe Tabletten gesammelt. Heute Nacht.“' },
        { id: 'b', text: '„Sie denken doch nicht etwa an etwas Dummes?“', next: 'geheim', minuten: 3, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1],
          erklaerung: 'Die Frage legt ein „Nein“ nahe und wertet ab. Sie verschließt das Gespräch.', folge: 'Sie lacht kurz: „Nein, nein.“ Erst als Sie ihr Sorge zeigen und nachfragen, erzählt sie von den gesammelten Tabletten.' },
        { id: 'c', text: '„Morgen ist Gruppentherapie, das wird Ihnen guttun.“', next: 'geheim', minuten: 3, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 0],
          erklaerung: 'Ablenken übergeht die Warnzeichen.', folge: 'Später finden Sie beim Kontrollgang die gesammelten Tabletten. Im Gespräch bestätigt sie ihren Plan.' }
      ]
    },
    {
      id: 'geheim', typ: 'entscheidung', phase: 'Vertrauen und Sicherheit',
      situation: ['Frau Kessler weint: „Bitte sagen Sie es niemandem. Sonst darf ich hier gar nichts mehr.“'],
      frage: 'Was antworten Sie?',
      optionen: [
        { id: 'a', text: '„Danke, dass Sie mir das sagen. Das kann ich nicht für mich behalten, weil ich mir Sorgen um Ihre Sicherheit mache. Ich bleibe bei Ihnen, und wir holen die Ärztin dazu.“', next: 'prio', minuten: 3, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Ehrlichkeit erhält das Vertrauen langfristig; Sicherheit hat Vorrang vor Geheimhaltung. Nicht allein lassen.' },
        { id: 'b', text: '„In Ordnung, das bleibt unter uns, wenn Sie mir versprechen, nichts zu tun.“', next: 'prio', minuten: 2, einstufung: 'ungeeignet', s: [0, 0, 1, 0, 0],
          erklaerung: 'Ein Geheimhaltungsversprechen gefährdet die Patientin und ist nicht einzuhalten. Ein „Versprechen“ der Patientin ersetzt keine Einschätzung durch den ärztlichen Dienst.', folge: 'Sie geben die Information schließlich doch weiter – Frau Kessler fühlt sich verraten.' },
        { id: 'c', text: 'Sofort aufstehen und ins Dienstzimmer laufen, um die Ärztin anzurufen.', next: 'prio', minuten: 3, einstufung: 'vertretbar', s: [1, 2, 1, 2, 2],
          erklaerung: 'Die Information weitergeben ist richtig – aber nicht, indem Sie die Patientin mit den Tabletten allein lassen. Kollegin per Ruf holen.' }
      ]
    },
    {
      id: 'prio', typ: 'reihenfolge', phase: 'Sofortmaßnahmen', dims: ['priorisierung', 'sicherheit', 'fachwissen'],
      situation: ['Ihre Kollegin kommt auf Ihr Rufen ins Zimmer.'],
      frage: 'Bringen Sie die Schritte in eine sinnvolle Reihenfolge.',
      schritte: [
        { id: 'bleiben', text: 'Bei Frau Kessler bleiben, nicht allein lassen', erklaerung: 'Die akute Gefahr verlangt ständige Anwesenheit.' },
        { id: 'mittel', text: 'Die gesammelten Tabletten mit ihr gemeinsam sicherstellen, erklären warum', erklaerung: 'Mittel entfernen senkt die unmittelbare Gefahr; transparent und möglichst im Einvernehmen.' },
        { id: 'arzt', text: 'Kollegin informiert sofort die diensthabende Ärztin', erklaerung: 'Die Einschätzung der Suizidalität und weitere Anordnungen sind ärztliche Aufgabe.' },
        { id: 'beob', text: 'Beobachtungsstufe nach ärztlicher Anordnung umsetzen (z. B. Eins-zu-eins-Begleitung)', erklaerung: 'Sicherheit bis zur Entlastung, abgestimmt mit dem ärztlichen Dienst.' },
        { id: 'doku', text: 'Gespräch mit wörtlichen Aussagen und Uhrzeit dokumentieren', erklaerung: 'Wörtliche Zitate sind für die Einschätzung im Team zentral.' }
      ],
      weiter: { gut: 'isbar', schlecht: 'isbar', minuten: 5 }
    },
    {
      id: 'isbar', typ: 'baukasten', phase: 'Ärztin informieren', schema: 'ISBAR', empfaenger: 'Diensthabende Ärztin Dr. Okafor', dims: ['kommunikation', 'sicherheit'],
      situation: ['Die Ärztin ruft zurück.'],
      frage: 'Stellen Sie die Meldung zusammen.',
      abschnitte: [
        { label: 'I', titel: 'Identifikation', bausteine: [
          { text: '„Pflegefachperson Brandt, Station P2. Frau Kessler, 34, Zimmer 3, seit fünf Tagen freiwillig wegen schwerer Depression.“', guete: 'gut', erklaerung: 'Vollständig.' },
          { text: '„Frau Kessler.“', guete: 'teil', erklaerung: 'Zu knapp.' },
          { text: '„Die Depressive aus der 3.“', guete: 'falsch', erklaerung: 'Etikettierend.' }
        ] },
        { label: 'S', titel: 'Situation', bausteine: [
          { text: '„Sie hat eben gesagt: ‚Ich habe Tabletten gesammelt. Heute Nacht.‘ Die Tabletten sind sichergestellt, eine Kollegin ist bei ihr.“', guete: 'gut', erklaerung: 'Wörtliches Zitat, konkreter Plan, Sicherheitsstatus.' },
          { text: '„Sie ist suizidal.“', guete: 'teil', erklaerung: 'Einschätzung ohne die konkreten Aussagen.' },
          { text: '„Sie macht wieder Theater.“', guete: 'falsch', erklaerung: 'Abwertend und gefährlich verharmlosend.' }
        ] },
        { label: 'B', titel: 'Hintergrund', bausteine: [
          { text: '„Suizidversuch mit Tabletten vor zwei Jahren. Seit heute auffällig gelöst, hat ein Armband verschenkt. Gestern noch Hoffnungslosigkeit.“', guete: 'gut', erklaerung: 'Risikofaktoren und Warnzeichen.' },
          { text: '„Sie nimmt Sertralin.“', guete: 'teil', erklaerung: 'Relevant, aber nicht das Wichtigste.' },
          { text: '„Sie hat sich von ihrem Freund getrennt.“', guete: 'falsch', erklaerung: 'Hintergrund ohne Bezug zur akuten Gefahr.' }
        ] },
        { label: 'A', titel: 'Einschätzung', bausteine: [
          { text: '„Ich schätze die Gefahr als akut ein: konkreter Plan, gesammelte Mittel, Zeitpunkt genannt.“', guete: 'gut', erklaerung: 'Begründete pflegerische Einschätzung.' },
          { text: '„Ich glaube, sie meint das nicht ernst.“', guete: 'falsch', erklaerung: 'Suizidäußerungen sind immer ernst zu nehmen.' },
          { text: '„Schwer zu sagen.“', guete: 'teil', erklaerung: 'Die Befunde erlauben eine klare Einschätzung.' }
        ] },
        { label: 'R', titel: 'Empfehlung', bausteine: [
          { text: '„Bitte kommen Sie jetzt zur Einschätzung. Bis dahin bleibt jemand ständig bei ihr. Welche Beobachtungsstufe ordnen Sie an?“', guete: 'gut', erklaerung: 'Bitte, Sicherung, Rückfrage.' },
          { text: '„Reicht es, wenn sie morgen bei der Visite drankommt?“', guete: 'falsch', erklaerung: 'Akute Suizidalität duldet keinen Aufschub.' },
          { text: '„Soll ich ihr eine Schlaftablette geben?“', guete: 'teil', erklaerung: 'Medikation entscheidet die Ärztin; die Kernbitte (kommen, einschätzen) fehlt.' }
        ] }
      ],
      weiter: { gut: 'unruhe', schlecht: 'unruhe', minuten: 4, folgeGut: 'Dr. Okafor kommt in zehn Minuten und ordnet bis dahin eine Eins-zu-eins-Begleitung an.', folgeSchlecht: 'Die Ärztin fragt mehrfach nach und kommt verzögert.' }
    },
    {
      id: 'unruhe', typ: 'entscheidung', phase: 'Anspannung', zeitsprung: 'Kurz darauf',
      situation: [
        'Frau Kessler springt auf, läuft zur Stationstür und ruft: „Ich will hier raus! Sie können mich nicht festhalten!“ Mitpatienten schauen aus ihren Zimmern.',
        'Ein Kollege sagt: „Komm, wir bringen sie ins Zimmer und fixieren sie, bevor was passiert.“'
      ],
      frage: 'Wie handeln Sie?',
      optionen: [
        { id: 'a', text: 'Deeskalieren: Abstand halten, seitlich stehen, ruhig und langsam mit Namen ansprechen, Gefühle anerkennen („Sie wollen weg, weil das hier gerade unerträglich ist“), Wahlmöglichkeiten anbieten; Mitpatienten in ihre Zimmer bitten, zweite Person in Sichtweite, Ärztin informieren.', next: 'recht', minuten: 12, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Deeskalation ist die erste Wahl. Die S3-Leitlinie „Verhinderung von Zwang“ empfiehlt, alle Mitarbeitenden systematisch darin zu schulen. Zwang ist das letzte Mittel.', folge: 'Frau Kessler setzt sich nach einigen Minuten auf einen Stuhl im Flur und weint. Die Ärztin kommt dazu.' },
        { id: 'b', text: 'Dem Kollegen folgen: festhalten, ins Zimmer bringen, Fixierung vorbereiten.', next: 'recht', minuten: 15, einstufung: 'ungeeignet', s: [1, 0, 0, 1, 0],
          erklaerung: 'Eine Fixierung ohne ärztliche Anordnung, ohne Ausschöpfen milderer Mittel und ohne rechtliche Grundlage ist unzulässig und traumatisierend.', folge: 'Die Situation eskaliert. Die Ärztin kommt hinzu, stoppt die Vorbereitung und führt das Gespräch.' },
        { id: 'c', text: 'Die Tür öffnen – sie ist freiwillig hier und darf gehen.', next: 'recht', minuten: 5, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 1],
          erklaerung: 'Freiwilligkeit ist zu respektieren – aber bei akuter Selbstgefährdung muss die Ärztin sofort beurteilen, ob eine Unterbringung nach Landesrecht erforderlich ist. Die Patientin ohne Klärung gehen zu lassen, ist gefährlich.', folge: 'Ein Kollege bleibt bei ihr vor der Tür, bis die Ärztin eintrifft. Frau Kessler kehrt zurück.' }
      ]
    },
    {
      id: 'recht', typ: 'auswahl', phase: 'Rechtlicher Rahmen', dims: ['fachwissen', 'sicherheit'],
      team: 'Dr. Okafor führt ein ausführliches Gespräch. Frau Kessler willigt ein, freiwillig zu bleiben. Die Ärztin ordnet eine Eins-zu-eins-Begleitung an und informiert die Oberärztin.',
      situation: ['Im Team wird nachher über den Vorschlag des Kollegen gesprochen.'],
      frage: 'Welche Aussagen zu freiheitsentziehenden Maßnahmen treffen zu?',
      optionen: [
        { id: 'r1', text: 'Eine 5- oder 7-Punkt-Fixierung, die absehbar länger als etwa eine halbe Stunde dauert, braucht eine richterliche Entscheidung.', richtig: true, erklaerung: 'BVerfG, Urteil vom 24.07.2018.' },
        { id: 'r2', text: 'Bei akuter Gefahr darf die richterliche Entscheidung ausnahmsweise nachträglich eingeholt werden – dann unverzüglich.', richtig: true, erklaerung: 'So das BVerfG 2018; ebenso § 1831 Abs. 2 BGB für Betreute (Genehmigung unverzüglich nachholen).' },
        { id: 'r3', text: 'Während einer solchen Fixierung ist grundsätzlich eine Eins-zu-eins-Betreuung durch therapeutisches oder pflegerisches Personal nötig.', richtig: true, erklaerung: 'Vorgabe des BVerfG 2018.' },
        { id: 'r4', text: 'Ist die Ärztin nicht erreichbar, darf die Pflege eine Fixierung anordnen.', richtig: false, erklaerung: 'Anordnung und Überwachung sind ärztliche Aufgabe.' },
        { id: 'r5', text: 'Bei betreuten Menschen genügt immer die Zustimmung der rechtlichen Betreuung, ein Gericht ist nie beteiligt.', richtig: false, erklaerung: '§ 1831 Abs. 4 BGB: Freiheitsentzug durch mechanische Vorrichtungen, Medikamente oder auf andere Weise über einen längeren Zeitraum oder regelmäßig braucht die Genehmigung des Betreuungsgerichts.' },
        { id: 'r6', text: 'Nach Ende einer Fixierung ist die Person auf die Möglichkeit hinzuweisen, die Rechtmäßigkeit gerichtlich überprüfen zu lassen.', richtig: true, erklaerung: 'Vorgabe des BVerfG 2018.' },
        { id: 'r7', text: 'Eine Fixierung ist eine geeignete Erstmaßnahme, um Gespräche abzukürzen.', richtig: false, erklaerung: 'Zwang ist immer letztes Mittel, wenn mildere Mittel nicht ausreichen.' }
      ],
      weiter: { gut: 'doku', schlecht: 'doku', minuten: 5 }
    },
    {
      id: 'doku', typ: 'dokumentation', phase: 'Dokumentation', dims: ['kommunikation', 'fachwissen'],
      situation: ['Sie dokumentieren den Abend.'],
      frage: 'Welche Einträge sind sachlich, welche wertend?',
      eintraege: [
        { text: '19:50 Pat. sagt wörtlich: „Ich habe Tabletten gesammelt. Heute Nacht.“ Im Kulturbeutel Tabletten gefunden, mit Einverständnis der Pat. sichergestellt.', sachlich: true, erklaerung: 'Wörtliches Zitat, Uhrzeit, Maßnahme.' },
        { text: 'Pat. war heute manipulativ und wollte Aufmerksamkeit.', sachlich: false, erklaerung: 'Wertung statt Beobachtung – und eine gefährliche Fehlinterpretation.' },
        { text: '19:58 Dr. Okafor informiert, Eins-zu-eins-Begleitung ab 20:00 laut Anordnung.', sachlich: true, erklaerung: 'Nachvollziehbar.' },
        { text: '20:05 Pat. läuft zur Stationstür, ruft „Ich will hier raus“. Nach Gespräch auf Abstand setzt sie sich nach ca. 5 min, weint. Keine Zwangsmaßnahme.', sachlich: true, erklaerung: 'Verhalten, Intervention, Ergebnis.' },
        { text: 'Pat. ist aggressiv ausgerastet.', sachlich: false, erklaerung: 'Wertend; beschreiben, was sie tat und sagte.' }
      ],
      formulierung: {
        frage: 'Wie dokumentieren Sie die Stimmung am frühen Abend?',
        optionen: [
          { text: '19:30 Wirkt im Vergleich zu gestern gelöst, lächelt, sagt: „Bald wird alles leichter.“ Hat laut Mitpatientin ihr Armband verschenkt.', richtig: true, erklaerung: 'Beobachtung, Zitat, Quelle der Information.' },
          { text: 'Heute endlich besser drauf.', richtig: false, erklaerung: 'Wertend – und verkennt das Warnzeichen.' },
          { text: 'Stimmung o. B.', richtig: false, erklaerung: 'Falsch und ohne Inhalt.' }
        ]
      },
      weiter: { gut: 'uebergabe', schlecht: 'uebergabe', minuten: 8 }
    },
    {
      id: 'uebergabe', typ: 'baukasten', phase: 'Übergabe', schema: 'Übergabe', empfaenger: 'Nachtdienst', dims: ['kommunikation', 'sicherheit', 'priorisierung'],
      situation: ['21:30 Uhr – Übergabe an den Nachtdienst.'],
      frage: 'Stellen Sie die Übergabe zusammen.',
      abschnitte: [
        { label: 'P', titel: 'Patientin', bausteine: [
          { text: 'Frau Kessler, 34, Zimmer 3, schwere depressive Episode, freiwillig.', guete: 'gut', erklaerung: 'Eindeutig.' },
          { text: 'Zimmer 3.', guete: 'teil', erklaerung: 'Zu knapp.' },
          { text: 'Die Suizidale.', guete: 'falsch', erklaerung: 'Etikett.' }
        ] },
        { label: 'V', titel: 'Verlauf', bausteine: [
          { text: '19:50 konkreter Suizidplan geäußert (gesammelte Tabletten, „heute Nacht“), Tabletten sichergestellt, Ärztin hat eingeschätzt, 20:05 Anspannung an der Tür, ohne Zwang deeskaliert.', guete: 'gut', erklaerung: 'Ereignisse mit Uhrzeit.' },
          { text: 'Hatte einen schlechten Abend.', guete: 'falsch', erklaerung: 'Ohne Inhalt.' },
          { text: 'Hat Suizidgedanken.', guete: 'teil', erklaerung: 'Konkretisierung fehlt.' }
        ] },
        { label: 'O', titel: 'Offen / Sicherheit', bausteine: [
          { text: 'Eins-zu-eins-Begleitung laut Anordnung bis zur Neubewertung, Bedarfsmedikation nur unter Sicht einnehmen lassen, morgen Gespräch mit Oberärztin; Schwester als Kontakt nur mit Einverständnis.', guete: 'gut', erklaerung: 'Klare Aufträge und Sicherheitsregeln.' },
          { text: 'Gut auf sie aufpassen.', guete: 'teil', erklaerung: 'Ohne Konkretisierung.' },
          { text: 'Läuft schon.', guete: 'falsch', erklaerung: 'Gefährlich ungenau.' }
        ] }
      ],
      weiter: { gut: 'ende_gut', schlecht: 'ende_neutral', minuten: 5 }
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Frau Kessler schläft in Begleitung. Am Morgen spricht sie mit der Oberärztin.'],
      ende: { titel: 'Warnzeichen erkannt, Sicherheit ohne Zwang', text: 'Sie haben den plötzlichen Stimmungsumschwung als Warnzeichen gedeutet, direkt gefragt, keine Geheimhaltung versprochen, die Gefahr gesichert und ohne Zwang deeskaliert.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Der Nachtdienst fragt mehrfach nach.'],
      ende: { titel: 'Sicher, aber lückenhaft übergeben', text: 'Die Akutsituation war gesichert. In der Übergabe fehlten aber konkrete Anordnungen oder Ereignisse.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'Suizidalität direkt ansprechen – laut NVL Unipolare Depression löst aktives Fragen keine Suizidalität aus.',
    'Warnzeichen: plötzliche Ruhe nach Hoffnungslosigkeit, Verschenken persönlicher Dinge, Sammeln von Mitteln, früherer Suizidversuch.',
    'Keine Geheimhaltung versprechen. Nicht allein lassen. Ärztlichen Dienst sofort informieren. Wörtlich dokumentieren.',
    'Deeskalation vor Zwang. 5-/7-Punkt-Fixierung von nicht nur kurzer Dauer nur mit richterlicher Entscheidung (BVerfG 2018), bei Betreuten Genehmigung nach § 1831 BGB; Anordnung immer ärztlich.'
  ],
  meta: meta(Q.nvlDepression, Q.s3Zwang, Q.bverfg2018, Q.bgb1831, Q.who2007)
}
