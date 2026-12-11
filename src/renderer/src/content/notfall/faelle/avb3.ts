// Fiktiver Fall: Synkope bei AV-Block III°.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

const R = (hr: number) => ({ id: 'avb3', hr, seed: 37 }) as const

export const AVB3: Fall = {
  id: 'avb3',
  titel: 'Plötzlich weggesackt',
  kurz: 'Synkope',
  leitsymptom: 'Synkope beim Einkaufen, langsamer Puls',
  rhythmus: 'avb3',
  uhrzeit: '10:05',
  patient: {
    name: 'Werner Albrecht', alter: 81, geschlecht: 'm', gewichtKg: 74,
    vorerkrankungen: ['Koronare Herzkrankheit', 'Arterielle Hypertonie'],
    medikation: ['Bisoprolol (Betablocker) – laut Hausarztbrief vor sechs Tagen erhöht', 'Ramipril (ACE-Hemmer)', 'ASS (Thrombozytenaggregationshemmer)'],
    allergien: ['keine bekannt']
  },
  uebergabe: {
    schema: 'ISBAR', von: 'Notfallsanitäterin, RTW',
    teile: [
      { label: 'I', text: 'Herr Albrecht, 81 Jahre, aus einem Supermarkt.' },
      { label: 'S', text: 'An der Kasse ohne Vorwarnung zusammengesackt, laut Zeugen etwa 20 Sekunden nicht ansprechbar, danach rasch wieder orientiert. Platzwunde an der Stirn.' },
      { label: 'B', text: 'KHK, Bluthochdruck. Medikamentenplan liegt bei.' },
      { label: 'A', text: 'HF 36, RR 92/54, SpO₂ 95 %, AF 18, GCS 15. Ihm ist schwindelig.' },
      { label: 'R', text: 'Bitte Monitoring und rasche ärztliche Beurteilung – der Puls ist sehr langsam.' }
    ]
  },
  startVitals: { rhythm: R(36), hr: 36, spo2: 95, rr: 18, nibp: { sys: 92, dia: 54 }, temp: 36.4, etco2: null, pulse: true },
  start: 'ankunft',
  knoten: k([
    {
      id: 'ankunft', typ: 'entscheidung', phase: 'Übernahme',
      situation: ['Herr Albrecht ist blass, aber wach. „Mir geht es schon wieder gut, ich will nach Hause.“', 'Die Platzwunde an der Stirn blutet leicht durch den Verband.'],
      frage: 'Was tun Sie zuerst?',
      optionen: [
        { id: 'a', text: 'Flach lagern, an den Defi-Monitor anschließen, Rhythmusstreifen ausdrucken und die Ärztin informieren lassen.', next: 'ekg', minuten: 2, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Synkope plus Bradykardie: zuerst Überwachung und Rhythmusdokumentation. Der Defi-Monitor kann bei Bedarf auch extern stimulieren – gut, wenn er schon angeschlossen ist.' },
        { id: 'b', text: 'Zuerst die Platzwunde neu verbinden, sie blutet durch.', next: 'ekg', minuten: 5, einstufung: 'ungeeignet', s: [1, 2, 1, 0, 1],
          erklaerung: 'Die Wunde ist sichtbar, aber nicht lebensbedrohlich. Die Ursache der Synkope (Puls 36!) ist die eigentliche Gefahr – C kommt vor E.' },
        { id: 'c', text: 'Ihn zum Umlagern selbst aufstehen lassen, er fühlt sich ja wieder gut.', next: 'ekg', minuten: 3, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 0],
          erklaerung: 'Nach einer Synkope mit Bradykardie droht beim Aufrichten ein erneuter Kreislaufzusammenbruch – mit Sturzgefahr. Umlagern im Liegen mit Hilfe.',
          folge: 'Beim Aufsetzen wird ihm schwarz vor Augen, Sie fangen ihn gerade noch ab.', vitals: { nibp: { sys: 84, dia: 48 } } }
      ]
    },
    {
      id: 'ekg', typ: 'ekg', phase: 'Rhythmusstreifen',
      situation: ['Der Rhythmusstreifen liegt vor. Befunden Sie ihn – achten Sie besonders auf die Beziehung zwischen P-Wellen und QRS-Komplexen.'],
      vitals: { rhythm: R(36), hr: 36 },
      ekg: {
        darstellung: 'streifen', rhythm: R(36), sekunden: 10,
        frequenz: { wert: 36, toleranz: 6 }, regelmaessig: 'regelmaessig', pWellen: 'ohne-bezug', qrs: 'breit',
        diagnose: 'avb3', optionen: ['sinusbradykardie', 'avb1', 'avb2-wenckebach', 'avb2-mobitz', 'avb3'],
        befund: 'Die P-Wellen kommen regelmäßig und schneller als die QRS-Komplexe, haben aber keinen festen Bezug zu ihnen (wechselnde PQ-Abstände). Die Kammern schlagen in einem langsamen, regelmäßigen Ersatzrhythmus um 36/min. Das ist ein AV-Block III. Grades: Keine Vorhoferregung wird übergeleitet.',
        folgeFalsch: 'Als harmlose Bradykardie oder leichtere Blockierung verkannt, wird die Gefahr unterschätzt: Beim totalen AV-Block kann der Ersatzrhythmus jederzeit langsamer werden oder aussetzen.',
        weiter: { richtig: 'vorbereiten', falsch: 'zweite_synkope' }
      }
    },
    {
      id: 'zweite_synkope', typ: 'entscheidung', phase: 'Folge der Fehlbefundung',
      vitals: { rhythm: R(28), hr: 28, nibp: { sys: 74, dia: 40 } },
      situation: ['Während Sie die Platzwunde versorgen, verdreht Herr Albrecht die Augen und reagiert nicht. Der Monitor zeigt eine Pause von mehreren Sekunden, dann eine Frequenz um 28/min.', 'Nach einigen Sekunden kommt er wieder zu sich.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Laut Hilfe rufen und die Ärztin sofort holen lassen, Patient ansprechen, Atmung und Puls prüfen, Defi-Pads kleben.', next: 'melden', minuten: 2, einstufung: 'geeignet', s: [2, 3, 3, 3, 3],
          erklaerung: 'Jetzt richtig priorisiert: erneute Synkope mit Pause ist ein Notfall. Geklebte Pads ermöglichen eine sofortige externe Stimulation, falls die Ärztin sie anordnet.' },
        { id: 'b', text: 'Abwarten – er ist ja wieder wach – und die Wunde fertig versorgen.', next: 'melden', minuten: 5, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 0],
          erklaerung: 'Eine zweite Synkope ist ein deutliches Warnsignal. Die nächste Pause kann länger dauern und in einen Kreislaufstillstand übergehen.',
          vitals: { nibp: { sys: 70, dia: 38 } } }
      ]
    },
    {
      id: 'vorbereiten', typ: 'entscheidung', phase: 'Vorbereitung',
      situation: ['Sie haben einen höhergradigen AV-Block erkannt. Die Ärztin ist auf dem Weg.'],
      frage: 'Was bereiten Sie vor?',
      optionen: [
        { id: 'a', text: 'Defibrillator mit externer Stimulationsfunktion bereitstellen und die Pads nach Herstellerangabe kleben; venösen Zugang vorbereiten.', next: 'melden', minuten: 3, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Bei instabiler Bradykardie kann die Ärztin eine externe (transkutane) Stimulation anordnen. Sind Pads und Gerät bereit, geht keine Zeit verloren.' },
        { id: 'b', text: 'Ein Medikament gegen die Bradykardie aus dem Notfallwagen aufziehen und schon einmal geben.', next: 'melden', minuten: 3, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 1],
          erklaerung: 'Medikamente nur nach ärztlicher Anordnung. Zudem wirken manche Medikamente beim AV-Block III° mit breitem Ersatzrhythmus oft nicht – die Auswahl gehört zur ärztlichen Entscheidung.' },
        { id: 'c', text: 'Sauerstoff mit hohem Flow anlegen.', next: 'melden', minuten: 2, einstufung: 'ungeeignet', s: [1, 1, 1, 1, 1],
          erklaerung: 'Mit 95 % Sättigung besteht keine Hypoxie. Die Maßnahme verbessert die Herzfrequenz nicht und lenkt von der eigentlichen Vorbereitung ab.' }
      ]
    },
    {
      id: 'melden', typ: 'entscheidung', phase: 'Ärztin informieren',
      situation: ['Die Ärztin betritt den Raum.'],
      frage: 'Wie übergeben Sie?',
      optionen: [
        { id: 'a', text: '„Herr Albrecht, 81, Synkope mit Platzwunde. HF 36, RR 92/54. Im Streifen sehe ich P-Wellen ohne Bezug zu den QRS-Komplexen – ich denke an einen AV-Block III°. Pads sind geklebt. Betablocker wurde vor sechs Tagen erhöht.“', next: 'team', minuten: 1, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Befund, Einschätzung, Vorbereitung und ein wichtiger Hinweis aus dem Medikamentenplan – genau das braucht die Ärztin. Die Diagnose stellt sie selbst, Ihre Beobachtung beschleunigt das.' },
        { id: 'b', text: '„Der Patient hat einen langsamen Puls und eine Platzwunde.“', next: 'team', minuten: 3, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 0],
          erklaerung: 'Zu ungenau und falsch gewichtet. Die Synkope, die Werte und der Medikamentenhinweis fehlen.' }
      ]
    },
    {
      id: 'team', typ: 'entscheidung', phase: 'Teamarbeit',
      team: 'Die Ärztin bestätigt einen AV-Block III° mit Kreislaufinstabilität. Sie ordnet ein Medikament an, lässt die transkutane Stimulation vorbereiten und ruft die Kardiologie hinzu.',
      situation: ['Herr Albrecht fragt ängstlich: „Was passiert denn jetzt mit mir?“'],
      frage: 'Wie reagieren Sie?',
      optionen: [
        { id: 'a', text: 'In einfachen Worten erklären, dass sein Herz gerade zu langsam schlägt und ein Gerät notfalls von außen den Takt vorgeben kann; die angeordnete Medikation vorbereiten und im Closed Loop bestätigen.', next: 'stimulation', minuten: 3, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Information nimmt Angst und macht die folgende, unangenehme Maßnahme verständlich. Closed Loop sichert die Medikamentengabe.' },
        { id: 'b', text: '„Keine Sorge, das wird schon.“ und weiter vorbereiten.', next: 'stimulation', minuten: 2, einstufung: 'vertretbar', s: [2, 2, 1, 2, 1],
          erklaerung: 'Gut gemeint, aber eine leere Beruhigung. Ein Satz echter Information hätte mehr Sicherheit gegeben.' },
        { id: 'c', text: 'Den Betablocker auf dem Medikamentenplan durchstreichen, damit er heute Abend nicht mehr gegeben wird.', next: 'stimulation', minuten: 2, einstufung: 'ungeeignet', s: [1, 0, 0, 1, 1],
          erklaerung: 'Die Beobachtung ist klug, aber Änderungen am Medikamentenplan sind ärztliche Entscheidung. Richtig: Hinweis an die Ärztin, die dann anordnet.' }
      ]
    },
    {
      id: 'stimulation', typ: 'entscheidung', phase: 'Externe Stimulation',
      team: 'Das Medikament zeigt keine ausreichende Wirkung. Die Ärztin beginnt unter Analgosedierung mit der transkutanen Stimulation.',
      vitals: { rhythm: R(34), hr: 34, nibp: { sys: 86, dia: 50 } },
      situation: ['Der Monitor zeigt nach jedem Stimulationsimpuls einen breiten Komplex.'],
      frage: 'Welche Beobachtung ist jetzt entscheidend?',
      optionen: [
        { id: 'a', text: 'Prüfen, ob jeder Impuls auch eine Kammeraktion auslöst: Puls tasten (z. B. A. femoralis), Pulskurve und Blutdruck beobachten; Schmerz und Bewusstsein im Blick behalten.', next: 'ende_gut', minuten: 5, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Ein Komplex im EKG beweist nicht, dass das Herz auch pumpt (elektrische vs. mechanische Antwort). Nur ein tastbarer Puls zeigt eine wirksame Stimulation.',
          vitals: { nibp: { sys: 108, dia: 62 } } },
        { id: 'b', text: 'Der Monitor zeigt die eingestellte Frequenz – damit ist alles gut.', next: 'ende_kritisch', minuten: 5, einstufung: 'ungeeignet', s: [0, 1, 1, 1, 0],
          erklaerung: 'Die Anzeige kann Stimulationsartefakte als Herzaktionen zählen. Ohne Pulskontrolle bleibt eine unwirksame Stimulation unbemerkt.' }
      ]
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Die Stimulation ist wirksam. Herr Albrecht wird zur Anlage eines Schrittmachers in die Kardiologie verlegt.'],
      ende: { titel: 'Gefahr erkannt, Brücke gebaut', text: 'Die Stimulation ist wirksam und wurde am Puls überprüft. Der Hinweis auf die erhöhte Betablockerdosis hilft bei der Ursachensuche. Je früher der AV-Block III° erkannt wird, desto früher stehen Pads und Gerät bereit.', ton: 'gut' }
    },
    {
      id: 'ende_kritisch', typ: 'ende', phase: 'Ende',
      vitals: { nibp: { sys: 76, dia: 42 } },
      situation: ['Der Blutdruck fällt weiter, obwohl der Monitor eine „gute“ Frequenz anzeigt. Erst die Ärztin bemerkt, dass kein Puls zu jedem Impuls tastbar ist.'],
      ende: { titel: 'Elektrisch ja, mechanisch nein', text: 'Die Stimulation erfasste die Kammer nicht zuverlässig. Bei externer Stimulation wird die Wirksamkeit immer am tastbaren Puls und am Kreislauf überprüft.', ton: 'kritisch' }
    }
  ]),
  lernhinweise: [
    'AV-Block III°: P-Wellen und QRS-Komplexe laufen unabhängig voneinander; die Kammer schlägt im langsamen Ersatzrhythmus.',
    'Synkope plus Bradykardie heißt: Defi-Monitor mit Stimulationsfunktion anschließen, Pads früh kleben.',
    'Medikamentenplan lesen: Frequenzsenkende Medikamente können Ursache oder Verstärker sein – Hinweis an die Ärztin, keine eigenmächtige Änderung.',
    'Bei externer Stimulation zählt der tastbare Puls, nicht die Monitorzahl.'
  ],
  meta: meta(Q.ercAls, Q.escPacing, Q.who2007)
}
