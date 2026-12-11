// Fiktiver Fall: akutes Koronarsyndrom mit inferiorem ST-Hebungsinfarkt (12-Kanal-EKG befunden).
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

const RHYTHMUS = { id: 'stemi-inferior', hr: 56, seed: 11 } as const

export const STEMI: Fall = {
  id: 'stemi-inferior',
  titel: 'Druck auf der Brust',
  kurz: 'Akutes Koronarsyndrom',
  leitsymptom: 'Brustschmerz seit 40 Minuten, kaltschweißig',
  rhythmus: 'stemi-inferior',
  uhrzeit: '06:42',
  patient: {
    name: 'Klaus Brenner', alter: 64, geschlecht: 'm', gewichtKg: 92,
    vorerkrankungen: ['Arterielle Hypertonie', 'Diabetes mellitus Typ 2', 'Raucher (ca. 40 Packungsjahre)'],
    medikation: ['Ramipril (ACE-Hemmer)', 'Metformin (orales Antidiabetikum)'],
    allergien: ['keine bekannt']
  },
  uebergabe: {
    schema: 'ISBAR', von: 'Notfallsanitäterin, RTW',
    teile: [
      { label: 'I', text: 'Herr Brenner, 64 Jahre, von zu Hause.' },
      { label: 'S', text: 'Seit etwa 40 Minuten drückender Brustschmerz, Ausstrahlung in den linken Arm, kaltschweißig, Übelkeit. Schmerz 7 von 10.' },
      { label: 'B', text: 'Bluthochdruck, Diabetes, Raucher. Keine Allergien bekannt.' },
      { label: 'A', text: 'HF 56, RR 108/68, SpO₂ 95 % unter Raumluft, AF 20. Das 12-Kanal-EKG im RTW war stark verwackelt und nicht beurteilbar.' },
      { label: 'R', text: 'Bitte sofort ein 12-Kanal-EKG schreiben.' }
    ]
  },
  startVitals: { rhythm: RHYTHMUS, hr: 56, spo2: 95, rr: 20, nibp: { sys: 108, dia: 68 }, temp: 36.6, etco2: null, pulse: true },
  start: 'ankunft',
  knoten: k([
    {
      id: 'ankunft', typ: 'entscheidung', phase: 'Übernahme',
      situation: ['Herr Brenner liegt auf der Trage, blass, die Hand auf der Brust. Er wirkt ängstlich.', 'Die diensthabende Ärztin ist gerade bei einem anderen Patienten im Nachbarraum.'],
      frage: 'Was tun Sie zuerst?',
      optionen: [
        { id: 'a', text: 'Umlagern, Monitoring anschließen (EKG, SpO₂, NIBP) und sofort ein 12-Kanal-EKG schreiben.', next: 'ekg', minuten: 3, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Bei Brustschmerz ist das 12-Kanal-EKG die zentrale Erstuntersuchung: Leitlinien fordern, dass es innerhalb von 10 Minuten nach Erstkontakt vorliegt und beurteilt wird.' },
        { id: 'b', text: 'Monitoring anschließen, 12-Kanal-EKG schreiben und währenddessen kurz nach OPQRST fragen (Beginn, Charakter, Ausstrahlung, Stärke).', next: 'ekg', minuten: 3, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Ideal: Das EKG wird nicht verzögert, und die Schmerzanamnese läuft parallel. Die Antworten (Beginn 06:00 Uhr, Druck, Ausstrahlung) braucht die Ärztin gleich für ihre Entscheidung.' },
        { id: 'c', text: 'Erst eine ausführliche Anamnese erheben und den Medikamentenplan durchgehen, danach das EKG.', next: 'ekg', minuten: 10, einstufung: 'ungeeignet', s: [1, 2, 2, 0, 1],
          erklaerung: 'Die Informationen sind wichtig, aber sie dürfen das EKG nicht verzögern. Beim ST-Hebungsinfarkt zählt jede Minute bis zur Wiedereröffnung des Gefäßes.',
          folge: 'Zehn Minuten vergehen, bis das EKG geschrieben ist.', vitals: { hr: 54, rhythm: { ...RHYTHMUS, hr: 54 } } },
        { id: 'd', text: 'Ihn aufsetzen und Sauerstoff mit hohem Flow über Maske geben, er hat ja Brustschmerzen.', next: 'ekg', minuten: 4, einstufung: 'ungeeignet', s: [1, 0, 1, 1, 0],
          erklaerung: 'Bei einer SpO₂ von 95 % ist Sauerstoff nicht routinemäßig angezeigt; die ESC-Leitlinie empfiehlt ihn erst bei Hypoxie (SpO₂ < 90 %). Vor allem verzögert es das EKG.',
          folge: 'Die Sättigung steigt auf 100 %, am Schmerz ändert sich nichts.', vitals: { spo2: 100 } }
      ]
    },
    {
      id: 'ekg', typ: 'ekg', phase: '12-Kanal-EKG',
      situation: ['Das 12-Kanal-EKG ist geschrieben. Die Ärztin ist noch nebenan.', 'Befunden Sie das EKG selbst – Ihre Einschätzung bestimmt, wie dringlich Sie die Ärztin holen.'],
      vitals: { rhythm: RHYTHMUS, hr: 56 },
      ekg: {
        darstellung: '12kanal', rhythm: RHYTHMUS,
        frequenz: { wert: 56, toleranz: 8 }, regelmaessig: 'regelmaessig', pWellen: 'normal', qrs: 'schmal',
        diagnose: 'stemi-inferior', optionen: ['sinus', 'sinusbradykardie', 'avb1', 'stemi-inferior', 'stemi-anterior'],
        zusatz: { frage: 'In welchen Ableitungen sehen Sie ST-Hebungen?', optionen: ['II, III, aVF', 'V1–V4', 'I, aVL, V5, V6', 'keine ST-Hebungen'], richtig: 0 },
        highlight: ['II', 'III', 'aVF'],
        befund: 'Regelmäßiger Rhythmus, jeder P-Welle folgt ein schmaler QRS-Komplex, Frequenz um 56/min. ST-Hebungen in II, III und aVF – den Ableitungen der Herzunterwand (inferior). Das ist das Bild eines inferioren ST-Hebungsinfarkts; eine leichte Bradykardie ist dabei häufig.',
        folgeFalsch: 'Ohne erkannte ST-Hebungen holen Sie die Ärztin nicht mit der nötigen Dringlichkeit. Das EKG liegt zwölf Minuten unbeachtet in der Ablage, der Infarkt schreitet fort.',
        weiter: { richtig: 'melden', falsch: 'verzoegert' }
      }
    },
    {
      id: 'verzoegert', typ: 'entscheidung', phase: 'Folge der Fehlbefundung',
      situation: ['Zwölf Minuten später: Herr Brenner ist grau-blass, Schmerz 8 von 10, er hat erbrochen.', 'Die Ärztin kommt herein, nimmt das EKG aus der Ablage und sagt: „Das ist ein inferiorer Infarkt – warum hat mich niemand geholt?“'],
      vitals: { rhythm: { ...RHYTHMUS, hr: 48 }, hr: 48, nibp: { sys: 94, dia: 58 }, spo2: 94 },
      frage: 'Wie reagieren Sie?',
      optionen: [
        { id: 'a', text: '„Ich habe die ST-Hebungen nicht erkannt. Aktuell: HF 48, RR 94/58, Schmerz 8 von 10, einmal erbrochen.“ Dann alles für das Herzkatheterlabor vorbereiten.', next: 'team', minuten: 2, einstufung: 'geeignet', s: [2, 3, 3, 2, 2],
          erklaerung: 'Fehler offen benennen und sofort mit aktuellen, strukturierten Werten weiterarbeiten – so wird aus einem Fehler kein zweiter. Später gehört der Vorfall in eine Fallbesprechung, nicht unter den Teppich.' },
        { id: 'b', text: '„Ich dachte, das EKG ist unauffällig“ – und erst einmal die nächste Blutdruckmessung abwarten.', next: 'team', minuten: 5, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 1],
          erklaerung: 'Rechtfertigen statt handeln kostet weitere Minuten. Der fallende Blutdruck bei inferiorem Infarkt ist ein Warnzeichen (z. B. Mitbeteiligung der rechten Herzkammer) und muss sofort gemeldet werden.',
          folge: 'Der Blutdruck fällt weiter.', vitals: { nibp: { sys: 88, dia: 54 } } }
      ]
    },
    {
      id: 'melden', typ: 'entscheidung', phase: 'Ärztin informieren',
      situation: ['Sie haben ST-Hebungen gesehen. Die Ärztin ist im Nachbarraum.'],
      frage: 'Wie informieren Sie die Ärztin?',
      optionen: [
        { id: 'a', text: 'Telefonisch nach ISBAR: „Hier Schockraum, Herr Brenner, 64. Seit 06:00 Uhr Brustschmerz, im 12-Kanal-EKG sehe ich ST-Hebungen in II, III und aVF. HF 56, RR 108/68. Bitte kommen Sie sofort.“', next: 'team', minuten: 1, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Strukturiert, vollständig, mit klarer Forderung. Sie stellen keine Diagnose, sondern berichten Ihren Befund – die Ärztin kann sofort einschätzen, wie dringend es ist.' },
        { id: 'b', text: 'Mit dem EKG in der Hand in den Nachbarraum gehen: „Bitte sofort ansehen – ST-Hebungen inferior, der Patient hat aktuell starke Schmerzen.“', next: 'team', minuten: 1, einstufung: 'geeignet', s: [2, 3, 3, 3, 3],
          erklaerung: 'Ebenso wirksam: Die Ärztin sieht das EKG direkt. Achten Sie darauf, dass Herr Brenner dabei nicht ohne Überwachung bleibt – idealerweise bleibt eine Kollegin bei ihm.' },
        { id: 'c', text: '„Herr Brenner hat Brustschmerzen, können Sie bei Gelegenheit vorbeischauen?“', next: 'team', minuten: 10, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 1],
          erklaerung: 'Ohne Befund und ohne Dringlichkeit klingt der Anruf nach Routine. Ihre Beobachtung (ST-Hebungen) ist die wichtigste Information – sie fehlt.',
          folge: 'Die Ärztin kommt nach zehn Minuten.', vitals: { rhythm: { ...RHYTHMUS, hr: 50 }, hr: 50, nibp: { sys: 98, dia: 60 } } }
      ]
    },
    {
      id: 'team', typ: 'entscheidung', phase: 'Teamarbeit',
      team: 'Die Ärztin bestätigt den Verdacht auf einen inferioren ST-Hebungsinfarkt, alarmiert das Herzkatheterlabor und ordnet Medikamente an. Wegen des niedrigen Blutdrucks lässt sie zusätzlich rechtspräkordiale Ableitungen schreiben.',
      situation: ['Das Herzkatheterlabor ist in 15 Minuten bereit.'],
      frage: 'Welche pflegerischen Aufgaben übernehmen Sie jetzt?',
      optionen: [
        { id: 'a', text: 'Venösen Zugang legen bzw. assistieren, Blut für das Labor abnehmen (u. a. Troponin, nach Anordnung), die angeordneten Medikamente vorbereiten und im Closed-Loop-Verfahren bestätigen.', next: 'sauerstoff', minuten: 5, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Genau Ihr Bereich: Zugang, Labor, Vorbereitung angeordneter Medikamente. Closed Loop („Medikament X vorbereitet – soll ich es geben?“ – „Ja“) verhindert Verwechslungen im Stress.' },
        { id: 'b', text: 'Defi-Pads vorsorglich kleben, die rechtspräkordialen Ableitungen (V3R/V4R) schreiben und den Zugang assistieren.', next: 'sauerstoff', minuten: 5, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Vorausschauend: In der Frühphase eines Infarkts ist das Risiko für Kammerflimmern erhöht; geklebte Pads sparen im Ernstfall Zeit. Die rechtspräkordialen Ableitungen hat die Ärztin angeordnet.' },
        { id: 'c', text: 'Ein Schmerzmittel aus dem Notfallstandard vorbereiten und selbst geben, damit es schneller geht.', next: 'sauerstoff', minuten: 5, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 1],
          erklaerung: 'Medikamente gibt die Pflege nur nach ärztlicher Anordnung. Gerade bei niedrigem Blutdruck kann ein „schnell gegebenes“ Medikament gefährlich sein – die Auswahl trifft die Ärztin.' }
      ]
    },
    {
      id: 'sauerstoff', typ: 'entscheidung', phase: 'B – Atmung',
      situation: ['Herr Brenner sagt: „Mir ist so eng in der Brust. Bekomme ich Sauerstoff?“', 'SpO₂ unter Raumluft 95 %, Atemfrequenz 20/min.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Erklären, dass seine Sättigung gut ist; SpO₂ weiter überwachen, Oberkörper leicht erhöht lagern, sofern der Blutdruck es zulässt, beruhigen. Bei SpO₂ < 90 % die Ärztin informieren.', next: 'transport', minuten: 2, einstufung: 'geeignet', s: [3, 3, 3, 2, 3],
          erklaerung: 'Entspricht der ESC-Leitlinie 2023: Sauerstoff nur bei Hypoxie (SpO₂ < 90 %). Das Engegefühl kommt vom Herzen, nicht vom Sauerstoffmangel – Zuwendung und Information helfen mehr.' },
        { id: 'b', text: 'Kurz bei der Ärztin nachfragen, ob Sauerstoff gegeben werden soll.', next: 'transport', minuten: 1, einstufung: 'vertretbar', s: [2, 2, 3, 2, 2],
          erklaerung: 'Nachfragen ist nie falsch. Mit dem Wissen um die Leitlinie könnten Sie die Frage aber selbst beantworten und die Ärztin entlasten.' },
        { id: 'c', text: 'Sauerstoff mit 10 l/min über Maske – schaden kann es nicht.', next: 'transport', minuten: 1, einstufung: 'ungeeignet', s: [1, 0, 1, 1, 0],
          erklaerung: 'Routinemäßiger Sauerstoff bringt ohne Hypoxie keinen Vorteil. Sauerstoff ist ein Arzneimittel und wird nach Anordnung oder Standard gegeben, nicht „zur Sicherheit“.',
          vitals: { spo2: 100 } }
      ]
    },
    {
      id: 'transport', typ: 'entscheidung', phase: 'Transport',
      situation: ['Das Herzkatheterlabor meldet: bereit. Die Ärztin begleitet den Transport.'],
      frage: 'Was ist vor dem Transport entscheidend?',
      optionen: [
        { id: 'a', text: 'Transport am Defi-Monitor mit geklebten Pads und Notfallausrüstung; Zeiten (Eintreffen, EKG, Arztkontakt, Medikamente) dokumentieren und dem Team im Herzkatheterlabor nach ISBAR übergeben.', next: 'ende_gut', minuten: 4, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Lückenlose Überwachung und eine strukturierte Übergabe mit Zeitpunkten. Die Zeiten sind Qualitätsindikatoren der Infarktversorgung.' },
        { id: 'b', text: 'Erst die Dokumentation vollständig abschließen, dann losfahren.', next: 'ende_spaet', minuten: 12, einstufung: 'vertretbar', s: [2, 2, 2, 0, 1],
          erklaerung: 'Dokumentation ist wichtig, darf aber den Transport nicht aufhalten. Die Zeiten lassen sich nachtragen; verlorenes Herzmuskelgewebe nicht.' },
        { id: 'c', text: 'Monitor abnehmen, damit es schneller geht – im Katheterlabor wird ohnehin neu angeschlossen.', next: 'ende_kritisch', minuten: 3, einstufung: 'ungeeignet', s: [0, 1, 1, 1, 0],
          erklaerung: 'Gerade auf dem Transport ist ein Patient mit akutem Infarkt besonders gefährdet. Ohne Monitor wird eine Rhythmusstörung erst bemerkt, wenn er bewusstlos ist.' }
      ]
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      vitals: { nibp: { sys: 104, dia: 66 } },
      situation: ['Herr Brenner erreicht das Herzkatheterlabor überwacht und gut vorbereitet.'],
      ende: { titel: 'Zügige Infarktversorgung', text: 'Herr Brenner wurde überwacht und mit vollständigen Zeiten übergeben. Wie kurz die Zeit bis zur Gefäßeröffnung ist, hing vor allem daran, wie schnell das EKG vorlag, befundet und gemeldet wurde.', ton: 'gut' }
    },
    {
      id: 'ende_spaet', typ: 'ende', phase: 'Ende',
      situation: ['Das Katheterlabor wartet zwölf Minuten auf den Patienten.'],
      ende: { titel: 'Versorgt – aber verzögert', text: 'Fachlich wurde vieles richtig gemacht. Die abgeschlossene Dokumentation hat den Transport aber verzögert; beim ST-Hebungsinfarkt hat die Zeit bis zur Gefäßeröffnung Vorrang.', ton: 'neutral' }
    },
    {
      id: 'ende_kritisch', typ: 'ende', phase: 'Ende',
      vitals: { rhythm: { id: 'kammerflimmern', seed: 4 }, hr: null, spo2: null, nibp: null, pulse: false },
      situation: ['Im Aufzug wird Herr Brenner plötzlich bewusstlos. Ohne Monitor dauert es, bis Kammerflimmern erkannt und der Defibrillator angeschlossen ist.'],
      ende: { titel: 'Unüberwachter Transport', text: 'Kammerflimmern ist eine typische Frühkomplikation des Infarkts. Am Monitor wäre es sofort erkannt worden. Patienten mit akutem Koronarsyndrom werden immer mit Defi-Monitor transportiert.', ton: 'kritisch' }
    }
  ]),
  lernhinweise: [
    '12-Kanal-EKG bei Brustschmerz innerhalb von 10 Minuten nach Erstkontakt – vor allem anderen.',
    'Inferior = II, III, aVF; anterior = V1–V4; lateral = I, aVL, V5–V6. Bei inferiorem Infarkt an Bradykardie, AV-Blockierungen und Mitbeteiligung des rechten Ventrikels denken.',
    'Sauerstoff bei akutem Koronarsyndrom nur bei Hypoxie (SpO₂ < 90 %).',
    'Befunde mit Dringlichkeit melden (ISBAR) – Pflege stellt keine Diagnose, berichtet aber klar, was sie sieht.'
  ],
  meta: meta(Q.escAcs, Q.ercAls, Q.who2007)
}
