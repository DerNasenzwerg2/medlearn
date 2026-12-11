// Fiktiver Fall: Palpitationen bei tachykardem Vorhofflimmern ohne Instabilitätszeichen.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

const R = (hr: number) => ({ id: 'vorhofflimmern', hr, seed: 52 }) as const

export const VHF: Fall = {
  id: 'vorhofflimmern',
  titel: 'Herzrasen seit dem Frühstück',
  kurz: 'Palpitationen',
  leitsymptom: 'Herzrasen und leichte Belastungsluftnot seit dem Morgen',
  rhythmus: 'vorhofflimmern',
  uhrzeit: '11:10',
  patient: {
    name: 'Petra Lindner', alter: 67, geschlecht: 'w', gewichtKg: 71,
    vorerkrankungen: ['Arterielle Hypertonie', 'Obstruktive Schlafapnoe'],
    medikation: ['Candesartan (Angiotensin-Rezeptorblocker)', 'Hydrochlorothiazid (Diuretikum)'],
    allergien: ['Jodhaltiges Kontrastmittel (Nesselsucht)']
  },
  uebergabe: {
    schema: 'ISBAR', von: 'Notfallsanitäter, RTW',
    teile: [
      { label: 'I', text: 'Frau Lindner, 67 Jahre, von zu Hause.' },
      { label: 'S', text: 'Seit heute Morgen Herzrasen und „Stolpern“, beim Treppensteigen etwas Luftnot. Kein Brustschmerz, keine Bewusstlosigkeit.' },
      { label: 'B', text: 'Bluthochdruck, Schlafapnoe. Keine Blutverdünnung. Allergie auf jodhaltiges Kontrastmittel.' },
      { label: 'A', text: 'Puls unregelmäßig um 140, RR 134/86, SpO₂ 96 %, AF 20.' },
      { label: 'R', text: 'Bitte EKG und ärztliche Abklärung.' }
    ]
  },
  startVitals: { rhythm: R(142), hr: 142, spo2: 96, rr: 20, nibp: { sys: 134, dia: 86 }, temp: 36.8, etco2: null, pulse: true },
  start: 'ankunft',
  knoten: k([
    {
      id: 'ankunft', typ: 'entscheidung', phase: 'Übernahme',
      situation: ['Frau Lindner sitzt aufrecht, wirkt angespannt, spricht in ganzen Sätzen. Die Haut ist rosig und warm.'],
      frage: 'Was tun Sie zuerst?',
      optionen: [
        { id: 'a', text: 'Monitoring anschließen, Rhythmusstreifen und 12-Kanal-EKG schreiben und dabei auf Zeichen der Instabilität achten (Bewusstsein, Blutdruck, Brustschmerz, Luftnot).', next: 'ekg', minuten: 3, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Eine Tachykardie wird zuerst dokumentiert (EKG) und auf Instabilität geprüft. Davon hängt ab, wie dringend und wie behandelt wird.' },
        { id: 'b', text: 'Monitoring anschließen und die Patientin beruhigen; das EKG schreibt die Ärztin.', next: 'ekg', minuten: 5, einstufung: 'vertretbar', s: [2, 1, 2, 2, 1],
          erklaerung: 'Beruhigen ist wichtig. Das 12-Kanal-EKG gehört aber zu den pflegerischen Aufgaben im Schockraum und sollte nicht warten.' },
        { id: 'c', text: 'Die Patientin anleiten, kräftig zu pressen, damit das Herzrasen aufhört.', next: 'ekg', minuten: 3, einstufung: 'ungeeignet', s: [1, 0, 1, 1, 0],
          erklaerung: 'Vagusmanöver sind nur bei bestimmten regelmäßigen Tachykardien sinnvoll und werden ärztlich entschieden – zuerst muss der Rhythmus dokumentiert sein.' }
      ]
    },
    {
      id: 'ekg', typ: 'ekg', phase: 'Rhythmusstreifen',
      situation: ['Der Streifen liegt vor. Bestimmen Sie die Frequenz über die QRS-Komplexe in 10 Sekunden × 6 – bei unregelmäßigem Rhythmus der verlässlichste Weg.'],
      vitals: { rhythm: R(142), hr: 142 },
      ekg: {
        darstellung: 'streifen', rhythm: R(142), sekunden: 10,
        frequenz: { wert: 142, toleranz: 18 }, regelmaessig: 'unregelmaessig', pWellen: 'flimmerwellen', qrs: 'schmal',
        diagnose: 'vorhofflimmern', optionen: ['sinustachykardie', 'vorhofflimmern', 'vorhofflattern', 'vt', 'avb2-wenckebach'],
        befund: 'Völlig unregelmäßige RR-Abstände (absolute Arrhythmie), keine abgrenzbaren P-Wellen, unruhige Grundlinie, schmale QRS-Komplexe, Kammerfrequenz um 140/min: tachykardes Vorhofflimmern. Vorhofflattern wäre meist regelmäßig mit sägezahnartigen Flatterwellen.',
        folgeFalsch: 'Wird das Vorhofflimmern nicht erkannt, fragt niemand gezielt nach dem genauen Beginn der Beschwerden – für die ärztliche Entscheidung über Rhythmuskontrolle und Gerinnungshemmung aber eine Schlüsselinformation.',
        weiter: { richtig: 'stabil', falsch: 'unklar' }
      }
    },
    {
      id: 'unklar', typ: 'entscheidung', phase: 'Folge der Fehlbefundung',
      situation: ['Die Ärztin befundet: absolute Arrhythmie bei Vorhofflimmern. „Seit wann genau hat sie das?“ – Das wurde noch nicht erfragt.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Gezielt nach OPQRST nachfragen: Beginn mit Uhrzeit, Auslöser, frühere Episoden, Begleitsymptome – und dokumentieren.', next: 'stabil', minuten: 3, einstufung: 'geeignet', s: [2, 3, 3, 2, 3],
          erklaerung: 'Frau Lindner kann den Beginn genau angeben (07:30 Uhr, beim Frühstück). Die Uhrzeit gehört in die Akte – sie bestimmt das weitere Vorgehen mit.' },
        { id: 'b', text: 'Schätzen: „Seit ein paar Stunden, glaube ich.“', next: 'stabil', minuten: 1, einstufung: 'ungeeignet', s: [0, 1, 0, 1, 0],
          erklaerung: 'Eine geschätzte Zeitangabe ist für diese Entscheidung wertlos und kann zu falschen Schlüssen führen. Lieber nachfragen.' }
      ]
    },
    {
      id: 'stabil', typ: 'entscheidung', phase: 'Einschätzung',
      situation: ['Frau Lindner fragt: „Ist das gefährlich?“'],
      frage: 'Was erheben und beobachten Sie jetzt gezielt?',
      optionen: [
        { id: 'a', text: 'Zeichen der Instabilität: Schock (Blutdruck, Haut, Bewusstsein), Synkope, Herzinsuffizienz (Luftnot, Rasselgeräusche), Myokardischämie (Brustschmerz) – und den Beginn der Beschwerden genau dokumentieren.', next: 'melden', minuten: 3, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Das sind die Warnzeichen, nach denen die ERC-Leitlinien eine Tachykardie als instabil einstufen. Bei Frau Lindner liegen sie nicht vor.' },
        { id: 'b', text: 'Den Puls am Handgelenk zählen und mit dem Monitor vergleichen.', next: 'melden', minuten: 2, einstufung: 'vertretbar', s: [2, 2, 1, 1, 2],
          erklaerung: 'Lehrreich, aber nicht vorrangig: Beim Vorhofflimmern ist der tastbare Puls oft niedriger als die Herzfrequenz im EKG (Pulsdefizit), weil nicht jeder Schlag eine tastbare Pulswelle erzeugt.' },
        { id: 'c', text: 'Nur die Monitorzahl beobachten, sie ist ja wach.', next: 'melden', minuten: 1, einstufung: 'ungeeignet', s: [0, 1, 1, 1, 0],
          erklaerung: 'Wach heißt nicht stabil. Ohne gezielte Einschätzung bleiben z. B. beginnende Herzinsuffizienzzeichen unbemerkt.' }
      ]
    },
    {
      id: 'melden', typ: 'entscheidung', phase: 'Ärztin informieren',
      situation: ['Die Ärztin kommt zu Ihnen.'],
      frage: 'Wie informieren Sie?',
      optionen: [
        { id: 'a', text: '„Frau Lindner, 67, seit 07:30 Uhr Herzrasen. Im EKG unregelmäßige Tachykardie um 140 ohne P-Wellen. RR 134/86, keine Brustschmerzen, keine Synkope, wenig Luftnot. Keine Blutverdünnung. Allergie auf jodhaltiges Kontrastmittel.“', next: 'team', minuten: 1, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Alle entscheidungsrelevanten Informationen in einem Satz: Beginn, Befund, Stabilität, Antikoagulation, Allergie.' },
        { id: 'b', text: '„Die Patientin hat Herzrasen, ist aber stabil, eilt nicht.“', next: 'team', minuten: 6, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1],
          erklaerung: 'Die Einschätzung „stabil“ mag stimmen, aber die Begründung und der Beginn fehlen. Zudem relativieren Sie selbst die Dringlichkeit – das entscheidet die Ärztin.' }
      ]
    },
    {
      id: 'team', typ: 'entscheidung', phase: 'Teamarbeit',
      team: 'Die Ärztin bestätigt ein tachykardes Vorhofflimmern ohne Instabilitätszeichen. Sie bespricht mit Frau Lindner das weitere Vorgehen und ordnet ein Medikament zur Frequenzsenkung an.',
      situation: ['Das Medikament ist gegeben. Frau Lindner fühlt sich etwas ruhiger.'],
      frage: 'Worauf achten Sie danach?',
      optionen: [
        { id: 'a', text: 'Engmaschig Herzfrequenz, Blutdruck und Befinden überwachen, Werte mit Uhrzeit dokumentieren; bei Blutdruckabfall, Bradykardie oder Schwindel sofort melden.', next: 'uebergabe', minuten: 15, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Nach frequenzsenkenden Medikamenten sind Blutdruckabfall und zu starke Verlangsamung typische Risiken. Die Überwachung ist pflegerische Kernaufgabe.',
          vitals: { rhythm: R(104), hr: 104, nibp: { sys: 124, dia: 78 } } },
        { id: 'b', text: 'Monitor abnehmen, sie fühlt sich ja besser.', next: 'uebergabe', minuten: 15, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 0],
          erklaerung: 'Gerade jetzt ist die Überwachung wichtig, weil die Wirkung des Medikaments erst eintritt. Befinden allein ist kein Ersatz für Messwerte.',
          vitals: { rhythm: R(104), hr: 104, nibp: { sys: 124, dia: 78 } } }
      ]
    },
    {
      id: 'uebergabe', typ: 'entscheidung', phase: 'Übergabe Station',
      situation: ['Frau Lindner wird zur Überwachung auf die Intermediate-Care-Station verlegt.'],
      frage: 'Wie übergeben Sie?',
      optionen: [
        { id: 'a', text: 'Nach ISBAR: Beginn 07:30 Uhr, Befund, gegebene Medikamente mit Uhrzeit, Verlauf der Frequenz, keine Antikoagulation, Kontrastmittelallergie, offene ärztliche Fragen.', next: 'ende_gut', minuten: 3, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Der genaue Beginn und die Allergie müssen die Station sicher erreichen – beides beeinflusst die nächsten Entscheidungen.' },
        { id: 'b', text: '„Vorhofflimmern, jetzt besser.“', next: 'ende_neutral', minuten: 1, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1],
          erklaerung: 'Zu knapp: Beginn, Medikamente und Allergie fehlen. Die Station müsste alles neu erfragen.' }
      ]
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Frau Lindner ist mit einer Frequenz um 100/min stabil auf Station.'],
      ende: { titel: 'Rhythmus erkannt, Zeit dokumentiert', text: 'Die Instabilitätszeichen wurden geprüft, die Uhrzeit des Beginns ist gesichert und vollständig übergeben. Damit kann das ärztliche Team fundiert über die weitere Behandlung entscheiden.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Auf Station muss die Kollegin den Beginn und die Allergie neu erfragen.'],
      ende: { titel: 'Gut versorgt, knapp übergeben', text: 'Die Akutversorgung war richtig. Bei der Übergabe gingen jedoch entscheidende Details verloren.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'Vorhofflimmern: absolut unregelmäßig, keine P-Wellen, meist schmale QRS-Komplexe. Vorhofflattern: oft regelmäßig, Sägezahnwellen.',
    'Frequenz bei unregelmäßigem Rhythmus: QRS-Komplexe in 10 Sekunden zählen und mit 6 multiplizieren.',
    'Instabilitätszeichen (ERC): Schock, Synkope, Herzinsuffizienz, Myokardischämie – bei Tachykardie immer gezielt prüfen.',
    'Den Beginn der Beschwerden mit Uhrzeit dokumentieren – er ist für das ärztliche Vorgehen entscheidend.'
  ],
  meta: meta(Q.escAf, Q.ercAls, Q.who2007)
}
