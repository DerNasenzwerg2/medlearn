// Fiktiver Fall: polytraumatisierter Motorradfahrer mit hämorrhagischem Schock (xABCDE).
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

const R = (hr: number) => ({ id: 'sinustachykardie', hr, seed: 71 }) as const

export const POLYTRAUMA: Fall = {
  id: 'polytrauma',
  titel: 'Motorrad gegen Pkw',
  kurz: 'Polytrauma',
  leitsymptom: 'Hochrasanztrauma, Blutung Oberschenkel, Schockzeichen',
  rhythmus: 'sinustachykardie',
  uhrzeit: '14:31',
  patient: {
    name: 'Dennis Wolf', alter: 34, geschlecht: 'm', gewichtKg: 80,
    vorerkrankungen: ['keine bekannt'],
    medikation: ['keine'],
    allergien: ['unbekannt – Patient kann es nicht sicher angeben']
  },
  uebergabe: {
    schema: 'MIST', von: 'Notärztin, NEF',
    teile: [
      { label: 'M', text: 'Mechanismus: Motorradfahrer, mit etwa 70 km/h gegen einen abbiegenden Pkw, Helm getragen, mehrere Meter weggeschleudert.' },
      { label: 'I', text: 'Verletzungen: offene Oberschenkelfraktur links mit starker Blutung, Tourniquet um 14:02 Uhr angelegt. Becken instabil, Beckengurt angelegt. Prellmarke rechter Thorax.' },
      { label: 'S', text: 'Zeichen: HF 128, RR 94/62, AF 26, SpO₂ 93 % mit Sauerstoff, GCS 14, kaltschweißig.' },
      { label: 'T', text: 'Therapie: Tourniquet, Beckengurt, Vakuummatratze, zwei venöse Zugänge, Infusion, Sauerstoff, Analgesie.' }
    ]
  },
  startVitals: { rhythm: R(128), hr: 128, spo2: 93, rr: 26, nibp: { sys: 94, dia: 62 }, temp: 35.8, etco2: null, pulse: true },
  start: 'ankunft',
  knoten: k([
    {
      id: 'ankunft', typ: 'entscheidung', phase: 'Übergabe',
      situation: ['Der Rettungsdienst rollt herein. Das Schockraumteam steht bereit, einige wollen sofort umlagern.'],
      frage: 'Wie läuft die Übernahme?',
      optionen: [
        { id: 'a', text: 'Kurze, strukturierte Übergabe nach MIST, bei der alle zuhören und niemand den Patienten anfasst („Hands-off“) – danach gemeinsam auf Kommando umlagern.', next: 'xabcde', minuten: 2, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Eine kurze Pause für die Übergabe verhindert, dass Informationen (z. B. die Tourniquet-Zeit) im Umlagern verloren gehen. Umgelagert wird koordiniert mit Achsenstabilität.' },
        { id: 'b', text: 'Sofort umlagern und die Übergabe nebenbei anhören.', next: 'xabcde', minuten: 2, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1],
          erklaerung: 'Wer umlagert, hört nicht zu. Typische Folge: Tourniquet-Zeit und Beckengurt sind nachher nicht allen bekannt.',
          folge: 'Die Tourniquet-Zeit hat niemand mitbekommen.' }
      ]
    },
    {
      id: 'xabcde', typ: 'entscheidung', phase: 'Primary Survey',
      situation: ['Nach dem Umlagern sehen Sie: Der Verband unterhalb des Tourniquets ist durchgeblutet, unter dem Bein sammelt sich frisches Blut.'],
      frage: 'Was hat jetzt Vorrang?',
      optionen: [
        { id: 'a', text: 'x – kritische Blutung: laut ans Team melden („Starke Blutung linkes Bein trotz Tourniquet!“), manuell komprimieren und Material nach Anweisung anreichen; Tourniquet-Zeit dokumentieren.', next: 'ekg', minuten: 2, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Lebensbedrohliche äußere Blutungen kommen im xABCDE-Schema noch vor dem Atemweg. Klare, laute Meldung bringt das Team auf denselben Stand.' },
        { id: 'b', text: 'A – Atemweg: Kopf überstrecken und Atemwege freimachen.', next: 'ekg', minuten: 2, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 1],
          erklaerung: 'Er spricht – der Atemweg ist frei. Überstrecken ist bei möglicher Wirbelsäulenverletzung zudem zu vermeiden. Die Blutung bleibt unbehandelt.',
          folge: 'Das Blut am Boden wird mehr.', vitals: { rhythm: R(136), hr: 136, nibp: { sys: 86, dia: 56 } } },
        { id: 'c', text: 'E – zuerst vollständig entkleiden, um alle Verletzungen zu sehen.', next: 'ekg', minuten: 3, einstufung: 'ungeeignet', s: [1, 1, 1, 0, 1],
          erklaerung: 'Das Entkleiden gehört zu E und kommt später. Die sichtbare, starke Blutung muss zuerst kontrolliert werden.',
          folge: 'Der Blutdruck fällt.', vitals: { rhythm: R(136), hr: 136, nibp: { sys: 86, dia: 56 }, temp: 35.5 } }
      ]
    },
    {
      id: 'ekg', typ: 'ekg', phase: 'Rhythmusstreifen',
      team: 'Der Team-Leader legt ein zweites Tourniquet oberhalb des ersten an. Die Blutung steht.',
      vitals: { rhythm: R(130), hr: 130 },
      situation: ['Der Monitor zeigt eine Tachykardie. Befunden Sie den Streifen.'],
      ekg: {
        darstellung: 'streifen', rhythm: R(130), sekunden: 6,
        frequenz: { wert: 130, toleranz: 12 }, regelmaessig: 'regelmaessig', pWellen: 'normal', qrs: 'schmal',
        diagnose: 'sinustachykardie', optionen: ['sinus', 'sinustachykardie', 'vorhofflattern', 'vorhofflimmern', 'vt'],
        befund: 'Regelmäßig, P-Wellen vor jedem schmalen QRS-Komplex, Frequenz um 130/min: Sinustachykardie. Beim Trauma ist sie zunächst Zeichen eines Volumenmangels durch Blutung – bis das Gegenteil bewiesen ist. Schockindex (HF ÷ systolischer RR): 130 ÷ 94 ≈ 1,4.',
        folgeFalsch: 'Wird die Tachykardie als eigenständige Rhythmusstörung gedeutet, lenkt das vom Wesentlichen ab: der Blutung. Der Schock schreitet fort, während über das Herz diskutiert wird.',
        weiter: { richtig: 'schock', falsch: 'ablenkung' }
      }
    },
    {
      id: 'ablenkung', typ: 'entscheidung', phase: 'Folge der Fehlbefundung',
      vitals: { rhythm: R(138), hr: 138, nibp: { sys: 82, dia: 52 } },
      situation: ['Sie melden eine „Herzrhythmusstörung“. Der Team-Leader: „Das ist eine Sinustachykardie – das ist der Schock. Wo blutet er noch?“'],
      frage: 'Ihre Antwort?',
      optionen: [
        { id: 'a', text: 'Blutungsquellen systematisch denken: außen (Bein), Thorax, Abdomen, Becken, lange Röhrenknochen – Thorax und Becken sind hier verdächtig.', next: 'schock', minuten: 1, einstufung: 'geeignet', s: [2, 3, 3, 2, 3],
          erklaerung: 'Klinisches Denken eingeholt: Bei unklarer Schockursache nach Trauma werden alle großen Blutungsräume gedanklich und diagnostisch (z. B. Sonografie) abgearbeitet.' },
        { id: 'b', text: 'Ein Medikament zur Frequenzsenkung vorschlagen.', next: 'schock', minuten: 1, einstufung: 'ungeeignet', s: [0, 0, 1, 0, 0],
          erklaerung: 'Gefährlich: Die Tachykardie hält den Kreislauf aufrecht. Wer sie senkt, ohne die Blutung zu stoppen, verschlimmert den Schock.' }
      ]
    },
    {
      id: 'schock', typ: 'entscheidung', phase: 'C – Kreislauf',
      team: 'Der Team-Leader stellt einen hämorrhagischen Schock fest, aktiviert das Massivtransfusionsprotokoll und ordnet Blutprodukte an. Die Ultraschalluntersuchung (eFAST) zeigt freie Flüssigkeit im Bauchraum.',
      situation: ['Die Blutbank ist informiert. Sie sind für die Vorbereitung zuständig.'],
      frage: 'Was übernehmen Sie?',
      optionen: [
        { id: 'a', text: 'Blutprodukte abholen lassen, den Bedside-Test für die Ärztin vorbereiten, Konserven und Infusionen über ein Wärmesystem vorbereiten, Zeiten und Chargen dokumentieren.', next: 'waerme', minuten: 8, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Sicher und vorausschauend: Die Identitätssicherung (Bedside-Test) führt die Ärztin durch, Sie bereiten vor. Angewärmte Konserven beugen der Unterkühlung vor, die die Gerinnung verschlechtert.',
          vitals: { rhythm: R(122), hr: 122, nibp: { sys: 98, dia: 64 } } },
        { id: 'b', text: 'Möglichst viel kalte Infusionslösung im Schuss laufen lassen, bis der Blutdruck normal ist.', next: 'waerme', minuten: 8, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 0],
          erklaerung: 'Den Zielblutdruck legt der Team-Leader fest. Große Mengen kalter Lösung verdünnen das Blut, kühlen aus und verschlechtern die Gerinnung.',
          folge: 'Die Körpertemperatur sinkt.', vitals: { rhythm: R(128), hr: 128, nibp: { sys: 92, dia: 58 }, temp: 35.0 } },
        { id: 'c', text: 'Den Beckengurt kurz öffnen, damit die Ärztin das Becken untersuchen kann.', next: 'waerme', minuten: 3, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 0],
          erklaerung: 'Ein angelegter Beckengurt bleibt geschlossen, bis die Bildgebung erfolgt ist und das Team anders entscheidet. Öffnen kann eine Beckenblutung verstärken.',
          folge: 'Der Kreislauf verschlechtert sich, der Gurt wird sofort wieder geschlossen.', vitals: { rhythm: R(140), hr: 140, nibp: { sys: 80, dia: 50 } } }
      ]
    },
    {
      id: 'waerme', typ: 'entscheidung', phase: 'E – Exposure/Environment',
      situation: ['Herr Wolf zittert. Die Temperatur liegt unter 36 °C. Für die Untersuchung muss er entkleidet werden.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Nur so weit wie nötig und abschnittsweise entkleiden, danach sofort zudecken, aktiv wärmen (Wärmedecke, angewärmte Infusionen) und die Temperatur überwachen.', next: 'uebergabe', minuten: 3, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Die S3-Leitlinie empfiehlt, eine Unterkühlung bei Schwerverletzten aktiv zu vermeiden. Sie verschlechtert Gerinnung und Prognose.',
          vitals: { temp: 35.9 } },
        { id: 'b', text: 'Komplett entkleidet lassen, damit im CT nichts übersehen wird.', next: 'uebergabe', minuten: 3, einstufung: 'ungeeignet', s: [0, 1, 1, 1, 0],
          erklaerung: 'Gesehen werden muss alles – aber danach wird zugedeckt. Jede Minute unbedeckt kühlt den Schockpatienten weiter aus.',
          vitals: { temp: 35.0 } }
      ]
    },
    {
      id: 'uebergabe', typ: 'entscheidung', phase: 'Übergabe OP',
      situation: ['Nach der Computertomografie geht Herr Wolf direkt in den OP zur Blutstillung.'],
      frage: 'Wie übergeben Sie an das OP-Team?',
      optionen: [
        { id: 'a', text: 'Strukturiert: Unfallmechanismus, Verletzungen, Tourniquet-Zeiten (14:02 Uhr, zweites im Schockraum), Beckengurt, Blutprodukte mit Chargen, Temperatur, aktuelle Werte, Allergie unbekannt.', next: 'ende_gut', minuten: 3, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Die Tourniquet-Zeit ist für das OP-Team entscheidend, ebenso die Blutprodukte und die Temperatur. Eine strukturierte Übergabe hilft, Informationsverluste zu vermeiden.' },
        { id: 'b', text: '„Polytrauma, Bein hat stark geblutet, Rest steht im Protokoll.“', next: 'ende_neutral', minuten: 1, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1],
          erklaerung: 'Zu knapp. Gerade Tourniquet-Zeiten und Blutprodukte müssen aktiv übergeben werden.' }
      ]
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Herr Wolf erreicht den OP mit stabilisiertem Kreislauf.'],
      ende: { titel: 'xABCDE konsequent umgesetzt', text: 'Die Versorgung folgte xABCDE bis zum OP: Blutungskontrolle, Blutprodukte, Wärmeerhalt und eine vollständige Übergabe mit Tourniquet-Zeiten.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Im OP fragt das Team nach der Tourniquet-Zeit – sie muss erst im Protokoll gesucht werden.'],
      ende: { titel: 'Gut versorgt, lückenhaft übergeben', text: 'Die Schockraumversorgung lief. Bei der Übergabe fehlten jedoch zeitkritische Informationen.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'xABCDE: Lebensbedrohliche äußere Blutungen (x) werden vor dem Atemweg behandelt.',
    'Sinustachykardie nach Trauma = Volumenmangel, bis das Gegenteil bewiesen ist. Schockindex (HF ÷ systolischer RR) > 1 ist ein Warnzeichen.',
    'Beckengurt bleibt zu, Tourniquet-Zeit wird dokumentiert und übergeben.',
    'Wärmeerhalt ist Therapie: Unterkühlung verschlechtert die Gerinnung.'
  ],
  meta: meta(Q.s3Polytrauma, Q.atls, Q.who2007)
}
