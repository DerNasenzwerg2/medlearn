// Fiktiver Fall (Ambulante Pflege): Hausbesuch bei Typ-2-Diabetes mit neuer Fußläsion.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

export const DIABETISCHER_FUSS: Fall = {
  id: 'diabetischer-fuss',
  einsatzort: 'ambulant',
  titel: 'Die neuen Schuhe',
  kurz: 'Diabetisches Fußsyndrom, Hausbesuch',
  leitsymptom: 'Wunde am Großzehenballen, die er nicht spürt, Blutzucker erhöht',
  ort: 'Hausbesuch, Erdgeschosswohnung, Morgentour',
  rolle: 'Sie sind Pflegefachperson eines ambulanten Pflegedienstes. Sie kommen täglich morgens zu Herrn Hoffmann (Blutzuckermessung und Insulingabe nach ärztlicher Verordnung).',
  uhrzeit: '08:10',
  patient: { name: 'Günter Hoffmann', alter: 74, geschlecht: 'm', gewichtKg: 96, groesseCm: 175 },
  akte: {
    aufnahme: 'Versorgung durch den Pflegedienst seit einem Jahr: Blutzuckermessung, Insulingabe nach Verordnung, Unterstützung bei der Medikamentenstellung. Lebt allein, Sohn wohnt im Nachbarort.',
    beschwerden: [
      { text: '„Mir geht es gut. Nur die neuen Schuhe drücken ein bisschen – aber weh tut nichts.“' },
      { text: 'Spürt an beiden Füßen kaum Berührung, „wie mit Watte“.', quelle: 'fu-gefuehl' }
    ],
    anamnese: [
      { text: 'Typ-2-Diabetes seit 18 Jahren, seit vier Jahren mit Basalinsulin.' },
      { text: 'Hat vor einer Woche neue Halbschuhe im Discounter gekauft und läuft damit täglich zum Bäcker.', quelle: 'fu-schuh' }
    ],
    vorerkrankungen: [
      { text: 'Diabetes mellitus Typ 2 mit diabetischer Polyneuropathie' },
      { text: 'Arterielle Hypertonie' },
      { text: 'Periphere arterielle Verschlusskrankheit (laut Hausarztbrief, Fußpulse schwach tastbar)' }
    ],
    medikation: [
      { wirkstoff: 'Insulin glargin', gruppe: 'Basalinsulin, Gabe durch den Pflegedienst nach Verordnung' },
      { wirkstoff: 'Metformin', gruppe: 'orales Antidiabetikum' },
      { wirkstoff: 'Ramipril', gruppe: 'ACE-Hemmer' },
      { wirkstoff: 'Atorvastatin', gruppe: 'Statin' },
      { wirkstoff: 'Acetylsalicylsäure', gruppe: 'Thrombozytenaggregationshemmer' }
    ],
    allergien: ['keine bekannt'],
    laborZeit: 'Hausarztpraxis vor 6 Wochen',
    labor: [
      { parameter: 'HbA1c', wert: '8,4', einheit: '%', quelle: 'fu-bz' }
    ],
    pflegeanamnese: [
      { bereich: 'Fuß rechts', text: 'Am Großzehenballen eine Wunde 1,5 × 1,0 cm, Wundgrund gelblich belegt, Wundrand mazeriert, Umgebung etwa 2 cm gerötet und überwärmt, trübes Exsudat, süßlich-übler Geruch. Strumpf am Ballen verfärbt.', quelle: 'fu-wunde' },
      { bereich: 'Fuß links', text: 'Haut trocken, Hornhaut an der Ferse, keine Wunde, Zehenzwischenräume intakt.', quelle: 'fu-wunde' },
      { bereich: 'Schuhe', text: 'Enge Halbschuhe mit harter Innennaht genau auf Höhe des Großzehenballens.', quelle: 'fu-schuh' },
      { bereich: 'Blutzuckertagebuch', text: 'Seit drei Tagen morgens deutlich höher als sonst (gewohnt um 130–150 mg/dl).', quelle: 'fu-bz' },
      { bereich: 'Selbstversorgung', text: 'Kann seine Fußsohlen wegen des Bauchumfangs nicht selbst ansehen; Brille liegt meist im Schlafzimmer.' }
    ],
    vorwerte: [
      { zeit: 'gestern 08:15', werte: { af: 15, spo2: 96, o2: false, sys: 142, dia: 82, hf: 84, temp: 36.8, bewusstsein: 'A', bz: 196 } }
    ]
  },
  startWerte: { af: 16, spo2: 96, o2: false, sys: 146, dia: 84, hf: 92, temp: 37.9, bewusstsein: 'A', bz: 248 },
  news2: false,
  start: 'besuch',
  knoten: k([
    {
      id: 'besuch', typ: 'erhebung', phase: 'Hausbesuch', dims: ['denken', 'sicherheit'],
      situation: ['Herr Hoffmann öffnet in Socken. Beim Gehen schont er den rechten Fuß nicht, aber auf der Socke ist ein gelblicher Fleck.', 'Für den Besuch sind 20 Minuten eingeplant.'],
      frage: 'Was erheben Sie?',
      optionen: [
        { id: 'fu-bz', text: 'Blutzucker messen und das Blutzuckertagebuch ansehen', befund: 'BZ 248 mg/dl; seit drei Tagen morgens höher als gewohnt.', relevant: true, minuten: 3, misst: true, erklaerung: 'Steigende Blutzuckerwerte ohne andere Erklärung können auf eine Infektion hinweisen.' },
        { id: 'fu-wunde', text: 'Beide Füße inklusive Sohlen und Zehenzwischenräumen inspizieren, Wunde beurteilen', befund: 'Wunde am rechten Großzehenballen mit Infektionszeichen.', relevant: true, minuten: 5, erklaerung: 'Tägliche Fußinspektion ist bei Polyneuropathie unverzichtbar – Herr Hoffmann kann seine Sohlen nicht selbst sehen.' },
        { id: 'fu-gefuehl', text: 'Nach Gefühl und Schmerz an den Füßen fragen', befund: 'Spürt kaum etwas, „wie Watte“.', relevant: true, minuten: 1, erklaerung: 'Fehlendes Schmerzempfinden erklärt, warum die Wunde unbemerkt blieb – und warum der Schweregrad unterschätzt werden kann.' },
        { id: 'fu-schuh', text: 'Schuhe von innen ansehen und abtasten', befund: 'Harte Innennaht genau am Ballen.', relevant: true, minuten: 2, erklaerung: 'Die Ursache (Druck) muss gefunden werden, sonst entsteht die Wunde erneut.' },
        { id: 'fu-temp', text: 'Temperatur und Puls messen', befund: 'Temperatur 37,9 °C, Puls 92/min.', relevant: true, minuten: 2, misst: true, erklaerung: 'Hinweise auf eine Allgemeinreaktion gehören in die Meldung an den Hausarzt.' },
        { id: 'fu-kuehl', text: 'Kühlschrank auf abgelaufene Lebensmittel prüfen', befund: 'Ein Joghurt ist abgelaufen.', relevant: false, minuten: 3, erklaerung: 'Heute nicht der Auftrag.' },
        { id: 'fu-post', text: 'Post sortieren helfen', befund: 'Herr Hoffmann freut sich.', relevant: false, minuten: 4, erklaerung: 'Nett, aber nicht jetzt.' }
      ],
      weiter: { gut: 'zeichen', schlecht: 'zeichen', minuten: 0 }
    },
    {
      id: 'zeichen', typ: 'auswahl', phase: 'Risiken erkennen', dims: ['denken', 'fachwissen', 'sicherheit'],
      situation: ['Sie betrachten die Wunde genau.'],
      frage: 'Welche Befunde sprechen für eine Infektion bzw. erhöhen das Risiko? Markieren Sie alle zutreffenden.',
      optionen: [
        { id: 'roet', text: 'Rötung etwa 2 cm um die Wunde', richtig: true, erklaerung: 'Ein klassisches lokales Infektionszeichen (IWGDF).' },
        { id: 'warm', text: 'Überwärmung der Umgebung', richtig: true, erklaerung: 'Lokales Infektionszeichen.' },
        { id: 'exs', text: 'Trübes, übelriechendes Exsudat', richtig: true, erklaerung: 'Hinweis auf eine Infektion.' },
        { id: 'neuro', text: 'Fehlendes Schmerzempfinden', richtig: true, erklaerung: 'Kein Infektionszeichen, aber ein großer Risikofaktor: Schmerz als Warnsignal fehlt.' },
        { id: 'pavk', text: 'Schwach tastbare Fußpulse (bekannte pAVK)', richtig: true, erklaerung: 'Durchblutungsstörung verschlechtert die Heilung – Risikofaktor.' },
        { id: 'bz', text: 'Blutzucker seit Tagen höher als gewohnt', richtig: true, erklaerung: 'Kann Ausdruck einer Infektion sein.' },
        { id: 'horn', text: 'Hornhaut an der linken Ferse', richtig: false, erklaerung: 'Häufig, hier ohne Wunde – Pflege, aber kein Akutzeichen.' },
        { id: 'puls', text: 'Puls 92/min', richtig: false, erklaerung: 'Allein wenig aussagekräftig.' }
      ],
      weiter: { gut: 'prio', schlecht: 'prio', minuten: 2 }
    },
    {
      id: 'prio', typ: 'reihenfolge', phase: 'Vorgehen', dims: ['priorisierung', 'fachwissen'],
      situation: ['Ihre Zeit ist knapp, die nächsten Patientinnen warten.'],
      frage: 'Bringen Sie Ihre Schritte in eine sinnvolle Reihenfolge.',
      schritte: [
        { id: 'entlast', text: 'Fuß entlasten: Schuhe nicht mehr tragen, möglichst wenig gehen', erklaerung: 'Druckentlastung ist zentral – jeder Schritt im falschen Schuh verschlimmert die Wunde.' },
        { id: 'abdeck', text: 'Wunde nach Standard des Pflegedienstes keimarm abdecken, Fotodokumentation mit Einwilligung', erklaerung: 'Schutz und Verlaufsdokumentation; die Wundtherapie verordnet der Arzt.' },
        { id: 'arzt', text: 'Hausarztpraxis noch heute informieren', erklaerung: 'Infektionszeichen beim diabetischen Fuß brauchen eine zeitnahe ärztliche Beurteilung.' },
        { id: 'insulin', text: 'Insulin nach Verordnung geben, BZ-Werte in die Meldung aufnehmen', erklaerung: 'Verordnete Behandlungspflege fortführen; Änderungen nur auf ärztliche Anordnung.' },
        { id: 'sohn', text: 'Mit Einverständnis den Sohn informieren (Einkauf, Fahrt zur Praxis)', erklaerung: 'Ressourcen im Umfeld nutzen, damit die Entlastung gelingt.' }
      ],
      weiter: { gut: 'isbar', schlecht: 'isbar', minuten: 15 }
    },
    {
      id: 'isbar', typ: 'baukasten', phase: 'Hausarzt informieren', schema: 'ISBAR', empfaenger: 'Hausarztpraxis Dr. Weber (Telefon, Ärztin am Apparat)', dims: ['kommunikation', 'sicherheit'],
      situation: ['Die Medizinische Fachangestellte verbindet Sie mit Dr. Weber.'],
      frage: 'Stellen Sie Ihre Meldung zusammen.',
      abschnitte: [
        { label: 'I', titel: 'Identifikation', bausteine: [
          { text: '„Pflegedienst Lindenhof, Pflegefachperson Schulte. Es geht um Ihren Patienten Günter Hoffmann, 74, Typ-2-Diabetes mit Insulin.“', guete: 'gut', erklaerung: 'Wer, um wen, Kontext.' },
          { text: '„Wegen Herrn Hoffmann.“', guete: 'teil', erklaerung: 'Ohne Absender und Kontext.' },
          { text: '„Ich hab hier einen mit Fuß.“', guete: 'falsch', erklaerung: 'Keine Identifikation.' }
        ] },
        { label: 'S', titel: 'Situation', bausteine: [
          { text: '„Neue Wunde am rechten Großzehenballen, 1,5 × 1 cm, gelblich belegt, Rötung 2 cm, überwärmt, übelriechendes Exsudat. Temperatur 37,9, BZ 248.“', guete: 'gut', erklaerung: 'Wundbefund mit Maßen, Infektionszeichen, Allgemeinzeichen.' },
          { text: '„Er hat eine kleine Blase am Fuß.“', guete: 'falsch', erklaerung: 'Verharmlosend und falsch.' },
          { text: '„Er hat eine Wunde am Fuß.“', guete: 'teil', erklaerung: 'Ohne Befund.' }
        ] },
        { label: 'B', titel: 'Hintergrund', bausteine: [
          { text: '„Polyneuropathie und pAVK bekannt, er spürt die Wunde nicht. Ursache vermutlich neue Schuhe mit harter Naht. BZ seit drei Tagen höher als gewohnt.“', guete: 'gut', erklaerung: 'Risikofaktoren, Ursache, Verlauf.' },
          { text: '„Er achtet einfach nicht auf sich.“', guete: 'falsch', erklaerung: 'Wertend.' },
          { text: '„Er ist Diabetiker.“', guete: 'teil', erklaerung: 'Bekannt, zu wenig.' }
        ] },
        { label: 'A', titel: 'Einschätzung', bausteine: [
          { text: '„Ich sehe Infektionszeichen an einer Wunde bei diabetischem Fuß und halte eine Beurteilung heute für nötig.“', guete: 'gut', erklaerung: 'Begründete Einschätzung ohne Diagnose.' },
          { text: '„Das ist eine Osteomyelitis.“', guete: 'falsch', erklaerung: 'Diagnose – und nicht belegbar.' },
          { text: '„Sieht nicht so gut aus.“', guete: 'teil', erklaerung: 'Zu unbestimmt.' }
        ] },
        { label: 'R', titel: 'Empfehlung', bausteine: [
          { text: '„Können Sie ihn heute ansehen oder einen Hausbesuch machen? Ich habe die Wunde abgedeckt, er soll die Schuhe nicht mehr tragen. Bitte eine Verordnung zur Wundversorgung.“', guete: 'gut', erklaerung: 'Konkrete Bitte, eigene Maßnahmen, Verordnungsbedarf.' },
          { text: '„Ich mache erst mal Salbe drauf.“', guete: 'falsch', erklaerung: 'Eigenmächtige Wundtherapie ohne Verordnung.' },
          { text: '„Schauen Sie mal, wann Sie Zeit haben.“', guete: 'teil', erklaerung: 'Ohne Zeitrahmen.' }
        ] }
      ],
      weiter: { gut: 'folgetag', schlecht: 'termin', minuten: 5, folgeGut: 'Dr. Weber kommt am Mittag zum Hausbesuch, verordnet eine Wundversorgung und eine Antibiotikatherapie und überweist in eine diabetologische Fußambulanz.', folgeSchlecht: 'Die Praxis bietet einen Termin „nächste Woche“ an.' }
    },
    {
      id: 'termin', typ: 'entscheidung', phase: 'Terminangebot',
      situation: ['Die Medizinische Fachangestellte sagt: „Nächsten Dienstag um 10 Uhr wäre was frei.“'],
      frage: 'Wie reagieren Sie?',
      optionen: [
        { id: 'a', text: '„Das ist zu spät: Es gibt Infektionszeichen an einer Wunde bei diabetischem Fuß. Bitte verbinden Sie mich mit der Ärztin – sonst muss er heute in den ärztlichen Bereitschaftsdienst oder eine Notaufnahme.“', next: 'folgetag', minuten: 5, einstufung: 'geeignet', s: [3, 3, 3, 3, 3], erklaerung: 'Nachdrücklich bleiben und die Dringlichkeit begründen. Die Ärztin kommt am Mittag.', folge: 'Dr. Weber übernimmt das Gespräch und kommt mittags vorbei.' },
        { id: 'b', text: 'Termin annehmen und dem Patienten sagen, er soll bis dahin aufpassen.', next: 'folgetag', minuten: 1, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 0], erklaerung: 'Ein infizierter diabetischer Fuß kann sich innerhalb von Tagen dramatisch verschlechtern.', folge: 'Am Abend ruft der Sohn den Bereitschaftsdienst; Herr Hoffmann wird am nächsten Morgen in die Fußambulanz eingewiesen.', werte: { temp: 38.4, bz: 286, hf: 98 } },
        { id: 'c', text: 'Eine Antibiotikasalbe aus seinem Badschrank auftragen.', next: 'folgetag', minuten: 3, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 0], erklaerung: 'Wundtherapie und Antibiotika sind ärztlich zu verordnen.', folge: 'Ihre Pflegedienstleitung ruft später erneut in der Praxis an.' }
      ]
    },
    {
      id: 'folgetag', typ: 'entscheidung', phase: 'Nächster Morgen', zeitsprung: 'Am nächsten Morgen', sprung: 1380, misst: true,
      werte: { temp: 37.4, bz: 212, hf: 86 },
      situation: ['Die Wunde ist nach ärztlicher Verordnung versorgt. Herr Hoffmann hat einen Verbandschuh verordnet bekommen, ihn aber nicht an.', '„Ich gehe jetzt zum Bäcker – in den neuen Schuhen, die sind ja eingelaufen.“'],
      frage: 'Wie beraten Sie ihn?',
      optionen: [
        { id: 'a', text: 'Erklären, warum er den Druck nicht spürt und warum Entlastung die Heilung bestimmt; gemeinsam Alternativen finden (Sohn kauft ein, Bäcker liefert); Verbandschuh anziehen helfen. Tägliche Fußkontrolle mit Spiegel oder durch den Pflegedienst vereinbaren.', next: 'doku', minuten: 12, einstufung: 'geeignet', s: [3, 3, 3, 2, 3], erklaerung: 'Beratung knüpft an sein Verständnis an und findet praktikable Lösungen. Druckentlastung und tägliche Fußinspektion sind Kern der IWGDF-Empfehlungen.' },
        { id: 'b', text: '„Das verbiete ich Ihnen.“', next: 'doku', minuten: 2, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1], erklaerung: 'Herr Hoffmann entscheidet selbst. Ein Verbot ohne Erklärung führt selten zur Mitarbeit.' },
        { id: 'c', text: 'Nichts sagen – er ist erwachsen.', next: 'doku', minuten: 1, einstufung: 'ungeeignet', s: [0, 0, 0, 1, 0], erklaerung: 'Selbstbestimmung setzt Information voraus. Beratung gehört zum pflegerischen Auftrag.' }
      ]
    },
    {
      id: 'doku', typ: 'dokumentation', phase: 'Dokumentation', dims: ['kommunikation', 'fachwissen'],
      situation: ['Sie dokumentieren im Tablet des Pflegedienstes.'],
      frage: 'Welche Einträge sind sachlich, welche nicht?',
      eintraege: [
        { text: 'Rechter Großzehenballen: Wunde 1,5 × 1,0 cm, Wundgrund gelblich belegt, Rand mazeriert, Rötung ca. 2 cm, überwärmt, Exsudat trüb, übelriechend. Foto mit Maßband (Einwilligung liegt vor).', sachlich: true, erklaerung: 'Wundassessment mit Lokalisation, Größe, Grund, Rand, Umgebung, Exsudat.' },
        { text: 'Wunde sieht ziemlich übel aus.', sachlich: false, erklaerung: 'Ohne Befund.' },
        { text: '08:40 Dr. Weber telefonisch informiert, Hausbesuch für 12 Uhr zugesagt.', sachlich: true, erklaerung: 'Nachvollziehbar.' },
        { text: 'Pat. ist uneinsichtig und stur.', sachlich: false, erklaerung: 'Wertend; beschreiben, was er sagt und was vereinbart wurde.' },
        { text: 'BZ 08:15: 248 mg/dl, Insulin nach Verordnung verabreicht.', sachlich: true, erklaerung: 'Messwert und Maßnahme.' }
      ],
      formulierung: {
        frage: 'Wie dokumentieren Sie die Beratung am Folgetag?',
        optionen: [
          { text: 'Über Druckentlastung und fehlendes Schmerzempfinden beraten. Pat. will auf Spaziergänge verzichten, Sohn übernimmt Einkäufe. Verbandschuh angezogen. Tägliche Fußinspektion durch den Pflegedienst vereinbart.', richtig: true, erklaerung: 'Inhalt, Ergebnis, Vereinbarung.' },
          { text: 'Pat. beraten.', richtig: false, erklaerung: 'Inhalt fehlt.' },
          { text: 'Pat. will nicht hören, hat es aber jetzt hoffentlich verstanden.', richtig: false, erklaerung: 'Wertend und unklar.' }
        ]
      },
      weiter: { gut: 'uebergabe', schlecht: 'uebergabe', minuten: 5 }
    },
    {
      id: 'uebergabe', typ: 'baukasten', phase: 'Übergabe', schema: 'Übergabe', empfaenger: 'Kollegin der Abendtour (Telefon)', dims: ['kommunikation', 'sicherheit'],
      situation: ['Sie rufen die Kollegin an, die abends zu Herrn Hoffmann fährt.'],
      frage: 'Stellen Sie die Übergabe zusammen.',
      abschnitte: [
        { label: 'P', titel: 'Patient', bausteine: [
          { text: 'Herr Hoffmann, 74, Typ-2-Diabetes mit Insulin, neue infizierte Wunde am rechten Großzehenballen.', guete: 'gut', erklaerung: 'Eindeutig mit dem Neuen.' },
          { text: 'Herr Hoffmann.', guete: 'teil', erklaerung: 'Ohne das Neue.' },
          { text: 'Der mit dem Fuß.', guete: 'falsch', erklaerung: 'Etikett.' }
        ] },
        { label: 'V', titel: 'Verlauf', bausteine: [
          { text: 'Heute früh entdeckt, Hausärztin hat gesehen, Antibiotikum und Wundversorgung verordnet, Überweisung Fußambulanz. Temperatur heute früh 37,4, BZ 212.', guete: 'gut', erklaerung: 'Was ist geschehen, was gilt jetzt.' },
          { text: 'Fuß ist versorgt.', guete: 'teil', erklaerung: 'Ohne Verordnung und Werte.' },
          { text: 'Lief alles.', guete: 'falsch', erklaerung: 'Ohne Inhalt.' }
        ] },
        { label: 'O', titel: 'Offen', bausteine: [
          { text: 'Abends Verbandschuh kontrollieren, Antibiotikaeinnahme nach Plan prüfen, BZ messen; bei Fieber über 38 °C, zunehmender Rötung oder Schwellung Hausärztin bzw. Bereitschaftsdienst. Termin Fußambulanz Donnerstag.', guete: 'gut', erklaerung: 'Konkrete Aufgaben und Eskalationskriterien.' },
          { text: 'Mal auf den Fuß schauen.', guete: 'teil', erklaerung: 'Ohne Kriterien.' },
          { text: 'Nichts weiter.', guete: 'falsch', erklaerung: 'Offene Punkte gehen verloren.' }
        ] }
      ],
      weiter: { gut: 'ende_gut', schlecht: 'ende_neutral', minuten: 4 }
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Zwei Wochen später ist die Rötung abgeklungen, die Wunde verkleinert sich.'],
      ende: { titel: 'Früh gesehen, konsequent entlastet', text: 'Die Fußinspektion hat eine Wunde aufgedeckt, die Herr Hoffmann nicht spüren konnte. Sie haben die Infektionszeichen klar benannt, die ärztliche Beurteilung noch am selben Tag erreicht und ihn so beraten, dass Entlastung im Alltag gelingt.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Die Abendtour muss in der Praxis nachfragen.'],
      ende: { titel: 'Versorgt, aber Informationslücken', text: 'Die Wunde wird behandelt, doch der Abendtour fehlen Verordnungen oder Eskalationskriterien.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'Bei Polyneuropathie fehlt der Schmerz als Warnsignal: tägliche Inspektion beider Füße einschließlich Sohlen und Zehenzwischenräume.',
    'Lokale Infektionszeichen (Rötung um die Wunde, Überwärmung, Schwellung, Eiter oder übler Geruch) beim diabetischen Fuß brauchen eine zeitnahe ärztliche Beurteilung.',
    'Druckentlastung ist eine Kernmaßnahme; die Ursache (Schuh) muss gefunden werden.',
    'Wundassessment dokumentieren: Lokalisation, Größe, Wundgrund, Exsudat, Wundrand, Umgebung, Geruch – mit Foto nur nach Einwilligung.'
  ],
  meta: meta(Q.iwgdf, Q.dnqpWunden, Q.who2007)
}
