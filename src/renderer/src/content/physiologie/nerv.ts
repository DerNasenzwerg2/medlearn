// Nerv und Muskel: Aktionspotenzial und synaptische Übertragung.
import type { Einheit } from './typen'
import { Q, meta } from './quellen'

/** Membranpotenziale einer Nervenzelle in mV (Lehrbuch-Größenordnung, vereinfacht) */
export const AP_WERTE = { ruhe: -70, schwelle: -50, overshoot: 30, hyperpolarisation: -80 } as const

export const AKTIONSPOTENZIAL: Einheit = {
  id: 'aktionspotenzial', nr: '06', titel: 'Aktionspotenzial', gruppe: 'Nerv und Muskel', tiefe: 'voll',
  kurz: 'Membranpotenzial, Na⁺- und K⁺-Kanäle, Alles-oder-nichts und Refraktärzeit.',
  phasen: [
    { id: 'ruhe', titel: 'Ruhepotenzial', dauer: 1.4, text: 'Innen ist die Zelle negativ geladen (ca. −70 mV). Grund: Die Membran ist in Ruhe vor allem für K⁺ durchlässig, und die Na⁺/K⁺-Pumpe hält die Konzentrationsunterschiede aufrecht (innen viel K⁺, außen viel Na⁺). Spannungsgesteuerte Na⁺-Kanäle sind geschlossen.' },
    { id: 'reiz', titel: 'Reiz bis zur Schwelle', dauer: 1.2, text: 'Ein Reiz verschiebt das Potenzial in positive Richtung. Erreicht es die Schwelle (ca. −50 mV), öffnen sich schlagartig viele Na⁺-Kanäle. Unterschwellige Reize verebben – Alles-oder-nichts-Prinzip.' },
    { id: 'depolarisation', titel: 'Depolarisation', dauer: 1.4, text: 'Na⁺ strömt entlang seines Konzentrations- und Ladungsgefälles in die Zelle. Das Potenzial steigt steil an und wird kurz positiv (Overshoot, ca. +30 mV). Die Na⁺-Kanäle schließen sich danach von selbst und sind vorübergehend nicht aktivierbar (inaktiviert).' },
    { id: 'repolarisation', titel: 'Repolarisation', dauer: 1.6, text: 'Verzögert öffnen spannungsgesteuerte K⁺-Kanäle. K⁺ strömt aus der Zelle, das Potenzial wird wieder negativ.' },
    { id: 'hyperpolarisation', titel: 'Nachhyperpolarisation', dauer: 1.4, text: 'Die K⁺-Kanäle schließen langsam; kurzzeitig ist das Potenzial negativer als in Ruhe. In dieser Zeit ist ein neues Aktionspotenzial nur mit stärkerem Reiz auslösbar (relative Refraktärzeit).' },
    { id: 'erholung', titel: 'Zurück zur Ruhe', dauer: 1.2, text: 'Das Ruhepotenzial ist wieder erreicht. Pro Aktionspotenzial fließen nur sehr wenige Ionen – die Na⁺/K⁺-Pumpe gleicht das laufend aus (unter ATP-Verbrauch).' }
  ],
  karte: {
    kern: [
      'Ruhepotenzial ca. −70 mV, Schwelle ca. −50 mV, Spitze ca. +30 mV; Dauer an der Nervenfaser ca. 1–2 ms.',
      'Depolarisation durch Na⁺-Einstrom, Repolarisation durch K⁺-Ausstrom.',
      'Alles-oder-nichts: Ist die Schwelle erreicht, läuft das Aktionspotenzial immer gleich hoch ab.',
      'Absolute Refraktärzeit: keine neue Erregung möglich (Na⁺-Kanäle inaktiviert). Relative Refraktärzeit: nur mit stärkerem Reiz.'
    ],
    werte: [
      { label: 'Ruhepotenzial', wert: '≈ −70', einheit: 'mV', hinweis: 'Nervenzelle' },
      { label: 'Schwelle', wert: '≈ −50', einheit: 'mV' },
      { label: 'Overshoot', wert: '≈ +30', einheit: 'mV' },
      { label: 'Dauer', wert: '≈ 1–2', einheit: 'ms', hinweis: 'Nervenfaser; Herzmuskel deutlich länger' }
    ],
    praxis: 'Kalium bestimmt das Ruhepotenzial wesentlich. Deshalb sind Hypo- und Hyperkaliämie gefährlich: Sie verändern die Erregbarkeit von Herz- und Skelettmuskel (Rhythmusstörungen).'
  },
  fragen: [
    { id: 'depolarisation', typ: 'mc', frage: 'Welcher Ionenstrom verursacht den steilen Anstieg (Depolarisation)?',
      optionen: ['K⁺-Ausstrom', 'Na⁺-Einstrom', 'Cl⁻-Einstrom', 'Ca²⁺-Ausstrom'], richtig: 1,
      erklaerung: 'An der Schwelle öffnen spannungsgesteuerte Na⁺-Kanäle; Na⁺ strömt ein. Die Repolarisation folgt durch K⁺-Ausstrom.' },
    { id: 'alles-oder-nichts', typ: 'mc', frage: 'Was bedeutet das Alles-oder-nichts-Prinzip?',
      optionen: ['Ein stärkerer Reiz erzeugt ein höheres Aktionspotenzial', 'Wird die Schwelle erreicht, läuft das Aktionspotenzial immer gleich ab; darunter entsteht keines', 'Jeder Reiz löst ein Aktionspotenzial aus', 'Die Zelle ist nach einem Aktionspotenzial dauerhaft unerregbar'], richtig: 1,
      erklaerung: 'Reizstärke wird nicht über die Höhe, sondern über die Frequenz der Aktionspotenziale verschlüsselt. Probiere unterschwellige Reize im Reizversuch aus.' },
    { id: 'reihenfolge', typ: 'reihenfolge', frage: 'Bringe die Abschnitte des Aktionspotenzials in die richtige Reihenfolge.',
      schritte: ['Ruhepotenzial', 'Schwelle erreicht', 'Depolarisation', 'Repolarisation', 'Nachhyperpolarisation'],
      erklaerung: 'Nach der Nachhyperpolarisation kehrt das Potenzial zum Ruhewert zurück.' },
    { id: 'refraktaer', typ: 'mc', frage: 'Warum kann während der absoluten Refraktärzeit kein neues Aktionspotenzial ausgelöst werden?',
      optionen: ['Die Na⁺/K⁺-Pumpe ist ausgeschaltet', 'Die Na⁺-Kanäle sind inaktiviert', 'Es gibt keine K⁺-Ionen mehr in der Zelle', 'Die Zelle ist hyperpolarisiert'], richtig: 1,
      erklaerung: 'Inaktivierte Na⁺-Kanäle lassen sich erst nach einer Erholungszeit wieder öffnen. Das verhindert auch, dass die Erregung rückwärts läuft.' },
    { id: 'kanaele', typ: 'zuordnung', frage: 'Ordne zu, was in der jeweiligen Phase geschieht.',
      paare: [
        { links: 'Depolarisation', rechts: 'Na⁺-Kanäle offen, Na⁺ strömt ein' },
        { links: 'Repolarisation', rechts: 'K⁺-Kanäle offen, K⁺ strömt aus' },
        { links: 'Ruhepotenzial', rechts: 'Na⁺/K⁺-Pumpe erhält die Gradienten' }
      ],
      erklaerung: 'Die Pumpe arbeitet ständig; die spannungsgesteuerten Kanäle öffnen nur kurz.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}

export const SYNAPSE: Einheit = {
  id: 'synapse', nr: '07', titel: 'Synaptische Übertragung', gruppe: 'Nerv und Muskel', tiefe: 'kompakt',
  kurz: 'Chemische Synapse am Beispiel der motorischen Endplatte (Acetylcholin).',
  phasen: [
    { id: 'ap', titel: 'Aktionspotenzial erreicht die Endigung', dauer: 1.4, text: 'Das Aktionspotenzial läuft das Axon entlang bis zur präsynaptischen Endigung.' },
    { id: 'calcium', titel: 'Ca²⁺-Einstrom', dauer: 1.4, text: 'Die Depolarisation öffnet spannungsgesteuerte Ca²⁺-Kanäle. Ca²⁺ strömt in die Endigung ein.' },
    { id: 'exozytose', titel: 'Ausschüttung (Exozytose)', dauer: 1.6, text: 'Ca²⁺ löst die Verschmelzung der Bläschen (Vesikel) mit der Membran aus. Der Transmitter – an der motorischen Endplatte Acetylcholin – gelangt in den synaptischen Spalt.' },
    { id: 'rezeptor', titel: 'Bindung am Rezeptor', dauer: 1.6, text: 'Acetylcholin diffundiert durch den Spalt und bindet an Rezeptoren der postsynaptischen Membran. Diese öffnen Ionenkanäle, v. a. für Na⁺: Die Membran depolarisiert (Endplattenpotenzial) – an der Muskelzelle entsteht ein Aktionspotenzial.' },
    { id: 'abbau', titel: 'Abbau und Wiederaufnahme', dauer: 1.6, text: 'Das Enzym Acetylcholinesterase spaltet Acetylcholin im Spalt. Cholin wird in die Endigung zurückgeholt und wiederverwendet. So endet die Übertragung rasch.' }
  ],
  karte: {
    kern: [
      'Elektrisch → chemisch → elektrisch: Aktionspotenzial, Transmitter, postsynaptisches Potenzial.',
      'Ca²⁺-Einstrom löst die Transmitterfreisetzung aus.',
      'Die Übertragung ist gerichtet: nur von prä- nach postsynaptisch.',
      'Acetylcholinesterase beendet die Wirkung von Acetylcholin.'
    ],
    praxis: 'Viele Arzneimittel wirken an Synapsen, z. B. Muskelrelaxanzien in der Anästhesie an der motorischen Endplatte.'
  },
  fragen: [
    { id: 'calcium', typ: 'mc', frage: 'Welches Ion löst die Freisetzung des Transmitters aus?',
      optionen: ['K⁺', 'Na⁺', 'Ca²⁺', 'Cl⁻'], richtig: 2,
      erklaerung: 'Spannungsgesteuerte Ca²⁺-Kanäle öffnen bei Depolarisation; der Ca²⁺-Einstrom löst die Exozytose der Vesikel aus.' },
    { id: 'reihenfolge', typ: 'reihenfolge', frage: 'Ordne die Schritte der Übertragung an der motorischen Endplatte.',
      schritte: ['Aktionspotenzial erreicht die Endigung', 'Ca²⁺ strömt ein', 'Acetylcholin wird freigesetzt', 'Acetylcholin bindet an Rezeptoren', 'Acetylcholinesterase spaltet Acetylcholin'],
      erklaerung: 'Die Spaltung im synaptischen Spalt beendet die Übertragung.' },
    { id: 'richtung', typ: 'mc', frage: 'Warum leitet eine chemische Synapse nur in eine Richtung?',
      optionen: ['Weil nur die präsynaptische Endigung Transmitter freisetzt und nur die postsynaptische Membran Rezeptoren trägt', 'Weil der Spalt elektrisch isoliert ist', 'Weil Aktionspotenziale nur vorwärts laufen können', 'Weil Acetylcholin positiv geladen ist'], richtig: 0,
      erklaerung: 'Vesikel liegen vor dem Spalt, Rezeptoren dahinter – der Aufbau bestimmt die Richtung.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.menche)
}
