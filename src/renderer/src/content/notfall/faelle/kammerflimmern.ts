// Fiktiver Fall: Kreislaufstillstand mit Kammerflimmern im Schockraum (beobachtet, am Monitor).
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

const STEMI = { id: 'stemi-anterior', hr: 92, seed: 61 } as const
const VF = { id: 'kammerflimmern', seed: 62 } as const
const ROSC = { id: 'sinustachykardie', hr: 108, seed: 63 } as const
const STILLSTAND = { rhythm: VF, hr: null, spo2: null, nibp: null, rr: 0, pulse: false }

export const KAMMERFLIMMERN: Fall = {
  id: 'kammerflimmern',
  titel: 'Alarm am Monitor',
  kurz: 'Kreislaufstillstand',
  leitsymptom: 'Vorderwandinfarkt, plötzlicher Bewusstseinsverlust im Schockraum',
  rhythmus: 'kammerflimmern',
  uhrzeit: '21:47',
  patient: {
    name: 'Jürgen Haas', alter: 58, geschlecht: 'm', gewichtKg: 86,
    vorerkrankungen: ['Hypercholesterinämie', 'Raucher'],
    medikation: ['Atorvastatin (Statin)'],
    allergien: ['keine bekannt']
  },
  uebergabe: {
    schema: 'ISBAR', von: 'Notarzt, NEF',
    teile: [
      { label: 'I', text: 'Herr Haas, 58 Jahre.' },
      { label: 'S', text: 'Seit einer Stunde starker Brustschmerz. Im 12-Kanal-EKG ST-Hebungen in V1–V4, als Vorderwandinfarkt angemeldet.' },
      { label: 'B', text: 'Erhöhte Blutfette, Raucher. Keine Allergien.' },
      { label: 'A', text: 'HF 92, RR 128/80, SpO₂ 96 %, wach und orientiert.' },
      { label: 'R', text: 'Das Herzkatheterteam ist alarmiert und in etwa 20 Minuten da. Bis dahin Überwachung im Schockraum.' }
    ]
  },
  startVitals: { rhythm: STEMI, hr: 92, spo2: 96, rr: 18, nibp: { sys: 128, dia: 80 }, temp: 36.7, etco2: null, pulse: true },
  start: 'ankunft',
  knoten: k([
    {
      id: 'ankunft', typ: 'entscheidung', phase: 'Übernahme',
      situation: ['Herr Haas ist umgelagert und am Monitor. Er hat Schmerzen, ist aber ansprechbar.'],
      frage: 'Was bereiten Sie vorausschauend vor?',
      optionen: [
        { id: 'a', text: 'Defi-Pads schon jetzt kleben und den Defibrillator angeschlossen lassen – beim akuten Infarkt ist Kammerflimmern eine häufige Frühkomplikation.', next: 'alarm', minuten: 4, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Vorausdenken spart im Ernstfall die entscheidenden Sekunden bis zum ersten Schock.' },
        { id: 'b', text: 'Den Defibrillator neben die Trage stellen und auf Funktion prüfen.', next: 'alarm', minuten: 4, einstufung: 'vertretbar', s: [2, 2, 2, 2, 2],
          erklaerung: 'Gut, dass das Gerät bereitsteht. Geklebte Pads wären noch schneller – und ermöglichen zugleich die Rhythmusanzeige über die Pads.' },
        { id: 'c', text: 'Nichts Besonderes – er ist stabil, das Katheterteam kommt ja bald.', next: 'alarm', minuten: 4, einstufung: 'ungeeignet', s: [0, 1, 1, 1, 0],
          erklaerung: 'Ein „stabiler“ Infarktpatient kann jederzeit instabil werden. Das ist der Grund, warum er im Schockraum überwacht wird.' }
      ]
    },
    {
      id: 'alarm', typ: 'entscheidung', phase: 'Alarm',
      vitals: STILLSTAND,
      situation: ['Herr Haas sagt: „Mir wird ganz komisch …“ – dann sackt sein Kopf zur Seite. Der Monitor alarmiert.'],
      frage: 'Was tun Sie zuerst?',
      optionen: [
        { id: 'a', text: 'Laut Hilfe rufen, ihn ansprechen und anfassen, Atmung prüfen (höchstens 10 Sekunden) – gleichzeitig auf den Monitor schauen.', next: 'ekg', minuten: 0.25, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Patient zuerst: Bewusstlosigkeit und fehlende normale Atmung bestätigen, dass es kein Artefakt ist. Hilfe zu rufen bringt sofort das Team.' },
        { id: 'b', text: 'Ohne Prüfung sofort mit Thoraxkompressionen beginnen.', next: 'ekg', minuten: 0.25, einstufung: 'vertretbar', s: [2, 2, 1, 2, 1],
          erklaerung: 'Lieber zu früh drücken als zu spät – aber ohne Hilfe zu rufen fehlt das Team, und die kurze Prüfung (Bewusstsein, Atmung) kostet kaum Zeit.' },
        { id: 'c', text: 'Die EKG-Kabel kontrollieren, das ist bestimmt ein Artefakt.', next: 'ekg', minuten: 1, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 0],
          erklaerung: 'Artefakte gibt es – aber ein Patient, der dabei bewusstlos wird, hat kein Kabelproblem. Immer zuerst den Patienten ansehen.' }
      ]
    },
    {
      id: 'ekg', typ: 'ekg', phase: 'Rhythmusanalyse',
      vitals: STILLSTAND,
      situation: ['Herr Haas reagiert nicht und atmet nicht normal. Eine Kollegin kommt angelaufen.', 'Befunden Sie den Rhythmus – die Zeit läuft.'],
      ekg: {
        darstellung: 'streifen', rhythm: VF, sekunden: 6,
        frequenz: null, regelmaessig: 'nicht-beurteilbar', pWellen: 'keine', qrs: 'keine',
        diagnose: 'kammerflimmern', optionen: ['vt', 'kammerflimmern', 'asystolie', 'vorhofflimmern', 'pea'],
        befund: 'Ungeordnete, unregelmäßige Wellen unterschiedlicher Form und Höhe, keine abgrenzbaren QRS-Komplexe und keine P-Wellen, keine messbare Frequenz: Kammerflimmern – ein defibrillierbarer Rhythmus. Zusammen mit Bewusstlosigkeit und fehlender Atmung: Kreislaufstillstand.',
        folgeFalsch: 'Wird Kammerflimmern nicht erkannt (z. B. als Artefakt oder Asystolie), verzögern sich Kompressionen und Defibrillation. Jede Minute ohne Kreislauf und ohne Schock senkt die Überlebenschance.',
        weiter: { richtig: 'cpr', falsch: 'cpr_spaet' }
      }
    },
    {
      id: 'cpr_spaet', typ: 'entscheidung', phase: 'Reanimation',
      vitals: STILLSTAND,
      situation: ['Die Ärztin stürzt herein: „Das ist Kammerflimmern! Reanimation, Defi!“ – 90 Sekunden sind seit dem Alarm vergangen.'],
      frage: 'Ihre Aufgabe?',
      optionen: [
        { id: 'a', text: 'Sofort Thoraxkompressionen beginnen.', next: 'schock', minuten: 1.5, einstufung: 'geeignet', s: [2, 3, 2, 3, 2],
          erklaerung: 'Jetzt richtig: ohne weitere Verzögerung drücken, bis der Defibrillator bereit ist.' },
        { id: 'b', text: 'Erst den Puls an der Halsschlagader tasten, um sicherzugehen.', next: 'schock', minuten: 2, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 1],
          erklaerung: 'Bewusstlosigkeit, keine normale Atmung und Kammerflimmern am Monitor reichen. Weitere Prüfungen verzögern die Kompressionen.' }
      ]
    },
    {
      id: 'cpr', typ: 'entscheidung', phase: 'Reanimation',
      vitals: STILLSTAND,
      situation: ['Bewusstlos, keine normale Atmung, Kammerflimmern am Monitor.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Reanimationsalarm auslösen lassen und sofort Thoraxkompressionen beginnen (Mitte des Brustkorbs, 5–6 cm tief, 100–120/min); die Kollegin bereitet den Defibrillator vor bzw. klebt die Pads.', next: 'schock', minuten: 1, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Hochwertige Kompressionen ohne Verzögerung und parallele Vorbereitung der Defibrillation – genau die Aufgabenteilung, die die ERC-Leitlinien betonen.' },
        { id: 'b', text: 'Erst den Defibrillator holen und anschließen, dann mit den Kompressionen beginnen.', next: 'schock', minuten: 1.5, einstufung: 'vertretbar', s: [1, 2, 2, 1, 2],
          erklaerung: 'Allein wäre das nachvollziehbar, wenn der Defi sofort greifbar ist. Im Team aber gilt: Eine Person drückt, eine andere holt bzw. bedient den Defibrillator.' },
        { id: 'c', text: 'Zuerst einen venösen Zugang legen, damit Medikamente gegeben werden können.', next: 'schock', minuten: 3, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 0],
          erklaerung: 'Medikamente sind beim Kammerflimmern nachrangig. Kompressionen und frühe Defibrillation sind das, was überleben lässt.' }
      ]
    },
    {
      id: 'schock', typ: 'entscheidung', phase: 'Defibrillation',
      vitals: STILLSTAND,
      team: 'Die Ärztin übernimmt als Team-Leaderin, bestätigt Kammerflimmern und entscheidet zu defibrillieren. Sie bittet Sie, den Defibrillator auf ihr Kommando zu bedienen.',
      situation: ['Die Pads kleben, eine Kollegin drückt.'],
      frage: 'Wie läuft die Defibrillation ab?',
      optionen: [
        { id: 'a', text: 'Laden, während weiter gedrückt wird; dann „Alle weg vom Patienten, Sauerstoff weg!“ – Sichtkontrolle – Schock auf Freigabe; sofort danach weiterdrücken, ohne Puls- oder Rhythmuskontrolle.', next: 'zyklus', minuten: 0.5, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Laden unter laufenden Kompressionen und sofortiges Weiterdrücken halten die Pause unter 5 Sekunden, wie es die ERC-Leitlinien 2025 anstreben.' },
        { id: 'b', text: 'Kompressionen zum Laden unterbrechen, nach dem Schock den Puls tasten und auf den Monitor schauen.', next: 'zyklus', minuten: 1, einstufung: 'ungeeignet', s: [1, 1, 2, 0, 1],
          erklaerung: 'Jede Pause senkt den Perfusionsdruck. Nach dem Schock folgen sofort 2 Minuten Kompressionen – auch wenn das Herz wieder anspringt, braucht es diese Unterstützung.' }
      ]
    },
    {
      id: 'zyklus', typ: 'entscheidung', phase: 'Zwei-Minuten-Zyklus',
      vitals: { ...STILLSTAND, etco2: 18 },
      team: 'Die Ärztin sichert den Atemweg; eine Kapnografie ist angeschlossen. Nach dem dritten Schock ordnet sie die ersten Medikamente an.',
      situation: ['Es läuft der dritte Zyklus. Die Kollegin an der Brust wird sichtbar müde.'],
      frage: 'Was übernehmen Sie?',
      optionen: [
        { id: 'a', text: 'Den Wechsel bei den Kompressionen zur nächsten Rhythmusanalyse ankündigen und selbst übernehmen.', next: 'ekg2', minuten: 2, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Die Kompressionsqualität lässt nach etwa 2 Minuten nach. Der Wechsel in der ohnehin geplanten Analysepause kostet keine zusätzliche Zeit.' },
        { id: 'b', text: 'Die Zeitpunkte von Schocks und Medikamenten dokumentieren und den Team-Leader an die Rhythmusanalyse nach 2 Minuten erinnern.', next: 'ekg2', minuten: 2, einstufung: 'geeignet', s: [3, 3, 3, 3, 2],
          erklaerung: 'Ebenso wichtig: Zeitmanagement und Dokumentation entlasten den Team-Leader. Der Helferwechsel sollte trotzdem angesprochen werden.' },
        { id: 'c', text: 'Die Kollegin weiterdrücken lassen – ein Wechsel kostet Zeit.', next: 'ekg2', minuten: 2, einstufung: 'ungeeignet', s: [1, 1, 1, 0, 1],
          erklaerung: 'Ermüdung verschlechtert die Drucktiefe, ohne dass die Person es merkt. Ein geplanter Wechsel bei der Analyse ist besser als durchhalten.' }
      ]
    },
    {
      id: 'ekg2', typ: 'ekg', phase: 'Rhythmusanalyse',
      vitals: { rhythm: ROSC, hr: null, spo2: null, nibp: null, rr: 0, pulse: false, etco2: 38 },
      situation: ['Rhythmusanalyse. Die Kompressionen sind kurz unterbrochen. Die Kapnografie war in der letzten Minute deutlich angestiegen.', 'Befunden Sie den Rhythmus.'],
      ekg: {
        darstellung: 'streifen', rhythm: ROSC, sekunden: 6,
        frequenz: { wert: 108, toleranz: 12 }, regelmaessig: 'regelmaessig', pWellen: 'normal', qrs: 'schmal',
        diagnose: 'sinustachykardie', optionen: ['kammerflimmern', 'vt', 'asystolie', 'sinustachykardie'],
        befund: 'Regelmäßige, schmale QRS-Komplexe mit vorausgehenden P-Wellen, um 108/min: ein organisierter Rhythmus (Sinustachykardie). Ob er einen Kreislauf erzeugt, zeigt nur die Pulskontrolle – das EKG allein kann eine pulslose elektrische Aktivität nicht ausschließen.',
        folgeFalsch: 'Wer einen organisierten Rhythmus als defibrillierbar verkennt, riskiert einen unnötigen Schock. Wer ihn als Asystolie verkennt, verpasst die Pulskontrolle und drückt weiter, obwohl das Herz wieder schlägt.',
        weiter: { richtig: 'rosc', falsch: 'rosc_spaet' }
      }
    },
    {
      id: 'rosc_spaet', typ: 'entscheidung', phase: 'Rhythmusanalyse',
      vitals: { rhythm: ROSC, hr: null, spo2: null, nibp: null, rr: 0, pulse: false, etco2: 38 },
      situation: ['Die Ärztin korrigiert: „Organisierter Rhythmus – Pulskontrolle!“'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Puls an der A. carotis tasten (höchstens 10 Sekunden) und auf Lebenszeichen achten.', next: 'postrosc', minuten: 0.5, einstufung: 'geeignet', s: [2, 3, 2, 3, 2],
          erklaerung: 'Bei organisiertem Rhythmus entscheidet der Puls: tastbar = Spontankreislauf, nicht tastbar = sofort weiterdrücken.',
          folge: 'Ein kräftiger Puls ist tastbar.', vitals: { rhythm: ROSC, hr: 108, pulse: true, spo2: 91, nibp: { sys: 98, dia: 60 }, rr: 14 } },
        { id: 'b', text: 'Vorsichtshalber weiterdrücken.', next: 'postrosc', minuten: 1, einstufung: 'ungeeignet', s: [1, 1, 1, 1, 0],
          erklaerung: 'Ohne Pulskontrolle bleibt unklar, ob ein Kreislauf besteht. Die Ärztin unterbricht und lässt den Puls tasten.',
          folge: 'Die Ärztin unterbricht und tastet einen Puls.', vitals: { rhythm: ROSC, hr: 108, pulse: true, spo2: 91, nibp: { sys: 98, dia: 60 }, rr: 14 } }
      ]
    },
    {
      id: 'rosc', typ: 'entscheidung', phase: 'Rhythmusanalyse',
      vitals: { rhythm: ROSC, hr: null, spo2: null, nibp: null, rr: 0, pulse: false, etco2: 38 },
      situation: ['Organisierter Rhythmus am Monitor, die Kapnografie ist gestiegen.'],
      frage: 'Was ist jetzt zu tun?',
      optionen: [
        { id: 'a', text: 'Pulskontrolle (höchstens 10 Sekunden) und auf Lebenszeichen achten – der etCO₂-Anstieg kann auf einen Spontankreislauf hinweisen.', next: 'postrosc', minuten: 0.5, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Richtig verknüpft: organisierter Rhythmus + steigendes etCO₂ – jetzt entscheidet der Puls.',
          folge: 'Ein kräftiger Puls ist tastbar.', vitals: { rhythm: ROSC, hr: 108, pulse: true, spo2: 91, nibp: { sys: 98, dia: 60 }, rr: 14 } },
        { id: 'b', text: 'Einen weiteren Schock vorschlagen.', next: 'postrosc', minuten: 1, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 0],
          erklaerung: 'Ein organisierter Rhythmus ist nicht defibrillierbar. Die Ärztin lehnt ab und lässt den Puls tasten.',
          folge: 'Die Ärztin lehnt ab und tastet einen Puls.', vitals: { rhythm: ROSC, hr: 108, pulse: true, spo2: 91, nibp: { sys: 98, dia: 60 }, rr: 14 } }
      ]
    },
    {
      id: 'postrosc', typ: 'entscheidung', phase: 'Nach Wiederkehr des Kreislaufs',
      team: 'Die Ärztin stellt einen Spontankreislauf fest (ROSC). Herr Haas bleibt bewusstlos und wird beatmet. Sie ordnet ein 12-Kanal-EKG an und bereitet den Transport ins Herzkatheterlabor vor.',
      situation: ['Der Kreislauf ist zurück, der Zustand bleibt kritisch.'],
      frage: 'Was übernehmen Sie?',
      optionen: [
        { id: 'a', text: '12-Kanal-EKG schreiben, Vitalwerte engmaschig überwachen, Pads kleben lassen, Reanimationsprotokoll mit allen Zeiten vervollständigen und den Transport mit Defi-Monitor vorbereiten.', next: 'ende_gut', minuten: 6, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Nach ROSC droht erneutes Kammerflimmern. Überwachung, vollständige Zeiten und das 12-Kanal-EKG sind die Grundlage für die weitere Versorgung im Katheterlabor.' },
        { id: 'b', text: 'Die Pads abnehmen, die Reanimation ist vorbei.', next: 'ende_kritisch', minuten: 3, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 0],
          erklaerung: 'Die Ursache (der Infarkt) ist nicht behoben. Pads bleiben, bis das Team anders entscheidet.' }
      ]
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Herr Haas wird mit Spontankreislauf ins Herzkatheterlabor gebracht.'],
      ende: { titel: 'Spontankreislauf erreicht', text: 'Frühe Kompressionen, schnelle Defibrillation mit kurzen Pausen, Helferwechsel und eine saubere Rhythmusanalyse haben zum Erfolg beigetragen. Die Weiterbehandlung im Herzkatheterlabor beginnt.', ton: 'gut' }
    },
    {
      id: 'ende_kritisch', typ: 'ende', phase: 'Ende',
      vitals: { ...STILLSTAND, etco2: null },
      situation: ['Wenige Minuten später tritt erneut Kammerflimmern auf. Die Pads müssen neu geklebt werden – wertvolle Sekunden vergehen.'],
      ende: { titel: 'Zu früh entwarnt', text: 'Nach einem Spontankreislauf ist das Risiko für erneutes Kammerflimmern hoch, solange die Ursache besteht. Pads und Überwachung bleiben.', ton: 'kritisch' }
    }
  ]),
  lernhinweise: [
    'Erst den Patienten ansehen, dann den Monitor: Bewusstlosigkeit und fehlende normale Atmung bestätigen den Stillstand.',
    'Kammerflimmern: chaotische Wellen, keine QRS-Komplexe – defibrillierbar. Die Entscheidung zum Schock trifft der Team-Leader.',
    'Laden während der Kompressionen, Pause vor dem Schock unter 5 Sekunden, danach sofort weiterdrücken; Rhythmusanalyse alle 2 Minuten.',
    'Organisierter Rhythmus in der Analyse: Pulskontrolle – das EKG allein zeigt keinen Kreislauf.'
  ],
  meta: meta(Q.ercAls, Q.ercExec, Q.escAcs)
}
