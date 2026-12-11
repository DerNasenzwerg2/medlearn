// Rhythmus-Katalog: Erkennungskriterien, Bedeutung und pflegerische Erstmaßnahmen.
// Pflegerische Erstmaßnahmen bewusst im Rahmen der Pflegerolle: keine Medikamente, keine ärztlichen Anordnungen.
import type { ContentMeta } from '../../../../shared/content'
import type { RhythmId } from '../../modules/notfall/ecg/types'
import { Q, meta } from './quellen'

export type Regel = 'regelmaessig' | 'unregelmaessig' | 'keine'
export type PBefund = 'normal' | 'keine' | 'flatter' | 'mehr-p'
export type PqBefund = 'normal' | 'verlaengert' | 'zunehmend' | 'konstant-ausfall' | 'keine-beziehung' | 'entfaellt'
export type QrsBefund = 'schmal' | 'breit' | 'keine'

export const REGEL_LABEL: Record<Regel, string> = {
  regelmaessig: 'regelmäßig', unregelmaessig: 'unregelmäßig', keine: 'keine Kammerkomplexe erkennbar'
}
export const P_LABEL: Record<PBefund, string> = {
  normal: 'vor jedem QRS eine normale P-Welle',
  keine: 'keine P-Wellen erkennbar',
  flatter: 'Sägezahn-Flatterwellen',
  'mehr-p': 'mehr P-Wellen als QRS-Komplexe'
}
export const PQ_LABEL: Record<PqBefund, string> = {
  normal: 'normal (120–200 ms), konstant',
  verlaengert: 'verlängert (> 200 ms), konstant',
  zunehmend: 'zunehmend länger bis zum Ausfall',
  'konstant-ausfall': 'konstant, dann plötzlicher Ausfall',
  'keine-beziehung': 'keine feste Beziehung zwischen P und QRS',
  entfaellt: 'nicht bestimmbar'
}
export const QRS_LABEL: Record<QrsBefund, string> = {
  schmal: 'schmal (< 120 ms)', breit: 'breit (≥ 120 ms)', keine: 'keine QRS-Komplexe'
}

export type Dringlichkeit = 'stabil' | 'beobachten' | 'dringend' | 'lebensbedrohlich'
export const DRINGLICHKEIT_LABEL: Record<Dringlichkeit, string> = {
  stabil: 'Normalbefund', beobachten: 'beobachten, Ursache klären', dringend: 'dringend ärztlich abklären', lebensbedrohlich: 'lebensbedrohlich – sofort handeln'
}

export interface Erstfrage {
  frage: string
  optionen: { text: string; richtig: boolean; warum: string }[]
}

export interface RhythmInfo {
  name: string
  kurz: string
  kriterien: string[]
  bedeutung: string
  meta: ContentMeta
  /* ---- additiv ---- */
  /** typische Kammerfrequenz als Text */
  frequenz: string
  /** Sollbefund für den Befundungstrainer */
  befund: { regel: Regel; p: PBefund; pq: PqBefund; qrs: QrsBefund }
  dringlichkeit: Dringlichkeit
  /** pflegerische Erstmaßnahmen in sinnvoller Reihenfolge */
  massnahmen: string[]
  /** „Was tust du zuerst?“ */
  erstfrage: Erstfrage
  /** im EKG-Trainer als Streifen befundbar */
  trainer: boolean
}

const KREISLAUFSTILLSTAND_MASSNAHMEN = [
  'Patientin/Patienten ansprechen und anfassen; keine normale Atmung → Kreislaufstillstand annehmen',
  'Sofort Hilfe rufen: Reanimationsalarm nach Einrichtungsstandard (z. B. Notrufnummer des Hauses)',
  'Thoraxkompressionen beginnen: Mitte des Brustkorbs, 5–6 cm tief, 100–120/min, 30:2 mit Beatmung (sobald Beutel-Maske verfügbar)',
  'Defibrillator/AED holen lassen und so früh wie möglich anschließen; Anweisungen des Geräts befolgen',
  'Unterbrechungen der Kompressionen minimieren; Helfende spätestens alle 2 Minuten wechseln',
  'Zeitpunkte und Maßnahmen dokumentieren (Beginn, Schocks, Übergabe an das Reanimationsteam)'
]

const META_RHYTHMUS = meta(Q.ekgIsabel, Q.icare)

export const RHYTHMEN: Record<RhythmId, RhythmInfo> = {
  sinus: {
    name: 'Sinusrhythmus', kurz: 'SR', frequenz: '60–100/min',
    kriterien: ['Frequenz 60–100/min', 'regelmäßig (leichte atemabhängige Schwankung möglich)', 'vor jedem QRS eine positive P-Welle in II', 'PQ-Zeit 120–200 ms, konstant', 'QRS schmal (< 120 ms)'],
    bedeutung: 'Normaler Herzrhythmus: Die Erregung entsteht im Sinusknoten und wird regelrecht auf die Kammern übergeleitet.',
    befund: { regel: 'regelmaessig', p: 'normal', pq: 'normal', qrs: 'schmal' },
    dringlichkeit: 'stabil',
    massnahmen: ['Befund im Zusammenhang mit dem Befinden und den übrigen Vitalzeichen beurteilen', 'Monitoralarmgrenzen nach Standard einstellen', 'Dokumentation'],
    erstfrage: {
      frage: 'Der Patient ist wach, beschwerdefrei, der Monitor zeigt diesen Rhythmus. Was ist angemessen?',
      optionen: [
        { text: 'Normal weiter überwachen und dokumentieren', richtig: true, warum: 'Sinusrhythmus mit normaler Frequenz ist ein Normalbefund. Entscheidend bleibt der klinische Gesamteindruck.' },
        { text: 'Reanimationsalarm auslösen', richtig: false, warum: 'Kein Hinweis auf einen Kreislaufstillstand – der Patient ist wach.' },
        { text: 'Sofort den Defibrillator anschließen', richtig: false, warum: 'Ein normaler Rhythmus braucht keinen Defibrillator.' },
        { text: 'Alarme am Monitor ausschalten', richtig: false, warum: 'Alarme werden nach Standard eingestellt, nicht abgeschaltet – sie dienen der Sicherheit.' }
      ]
    },
    trainer: true, meta: META_RHYTHMUS
  },
  sinustachykardie: {
    name: 'Sinustachykardie', kurz: 'ST', frequenz: '> 100/min',
    kriterien: ['Frequenz > 100/min', 'regelmäßig', 'vor jedem QRS eine normale P-Welle', 'PQ normal', 'QRS schmal'],
    bedeutung: 'Meist eine Reaktion des Körpers, z. B. auf Fieber, Schmerz, Angst, Volumenmangel, Blutung, Hypoxie oder Sepsis. Die Ursache ist wichtiger als der Rhythmus selbst.',
    befund: { regel: 'regelmaessig', p: 'normal', pq: 'normal', qrs: 'schmal' },
    dringlichkeit: 'beobachten',
    massnahmen: ['Patientin/Patienten ansehen: Schmerzen, Angst, Atemnot, Blässe, Schweiß?', 'Vitalzeichen vollständig erheben (RR, SpO₂, AF, Temperatur, Bewusstsein) – z. B. NEWS2', 'Mögliche Ursachen beobachten (Blutung, Fieber, Flüssigkeitsbilanz)', 'Ärztin/Arzt informieren, wenn neu, anhaltend oder mit auffälligen Vitalzeichen', 'Dokumentation'],
    erstfrage: {
      frage: 'Frau K., 67, am 1. Tag nach einer Hüft-OP: HF 124/min, dieser Rhythmus. Was tust du zuerst?',
      optionen: [
        { text: 'Zur Patientin gehen, nach Beschwerden fragen und alle Vitalzeichen erheben', richtig: true, warum: 'Die Sinustachykardie ist meist ein Symptom. Erst das klinische Bild (z. B. Blutung, Schmerz, Fieber) zeigt die Dringlichkeit.' },
        { text: 'Die Alarmgrenze auf 140/min hochsetzen', richtig: false, warum: 'Das verdeckt das Problem, statt es zu klären.' },
        { text: 'Reanimation beginnen', richtig: false, warum: 'Bei Sinustachykardie liegt kein Kreislaufstillstand vor.' },
        { text: 'Nichts tun, das ist nach einer OP normal', richtig: false, warum: 'Eine neue Tachykardie nach OP kann ein frühes Zeichen von Blutung, Schmerz oder Infektion sein.' }
      ]
    },
    trainer: true, meta: META_RHYTHMUS
  },
  sinusbradykardie: {
    name: 'Sinusbradykardie', kurz: 'SB', frequenz: '< 60/min',
    kriterien: ['Frequenz < 60/min', 'regelmäßig', 'vor jedem QRS eine normale P-Welle', 'PQ normal', 'QRS schmal'],
    bedeutung: 'Bei Trainierten oder im Schlaf oft harmlos. Mögliche Ursachen sind u. a. Medikamente (z. B. Betablocker), Hypothyreose, Unterkühlung oder erhöhter Hirndruck. Gefährlich, wenn Schwindel, Bewusstseinsstörung oder Blutdruckabfall auftreten.',
    befund: { regel: 'regelmaessig', p: 'normal', pq: 'normal', qrs: 'schmal' },
    dringlichkeit: 'beobachten',
    massnahmen: ['Patientin/Patienten ansehen und ansprechen: Schwindel, Bewusstsein, Hautfarbe?', 'Blutdruck und weitere Vitalzeichen messen', 'Bei Symptomen: Flachlagerung, nicht allein lassen, Ärztin/Arzt sofort informieren', 'Dokumentation (inkl. aktueller Medikation laut Kurve)'],
    erstfrage: {
      frage: 'Herr B., 72, HF 44/min, er klagt über Schwindel. Was tust du zuerst?',
      optionen: [
        { text: 'Blutdruck und Bewusstsein prüfen, bei ihm bleiben und ärztliche Hilfe rufen', richtig: true, warum: 'Eine symptomatische Bradykardie braucht ärztliche Abklärung. Sicherheit (Sturzgefahr) und Vitalzeichen gehen vor.' },
        { text: 'Ihn zur Toilette begleiten, damit er sich bewegt', richtig: false, warum: 'Bei Schwindel besteht Sturz- und Synkopengefahr.' },
        { text: 'Reanimation beginnen', richtig: false, warum: 'Er ist ansprechbar und hat einen Puls – kein Kreislaufstillstand.' },
        { text: 'Bis zur nächsten Visite abwarten', richtig: false, warum: 'Symptome bei langsamer Herzfrequenz sind ein Grund für zeitnahe ärztliche Beurteilung.' }
      ]
    },
    trainer: true, meta: META_RHYTHMUS
  },
  vorhofflimmern: {
    name: 'Vorhofflimmern', kurz: 'VHF', frequenz: 'wechselnd, häufig 100–160/min',
    kriterien: ['absolut unregelmäßige RR-Abstände (absolute Arrhythmie)', 'keine P-Wellen, stattdessen feine, unregelmäßige Flimmerwellen', 'PQ-Zeit nicht bestimmbar', 'QRS meist schmal', 'Kammerfrequenz wechselnd – zur Bestimmung QRS über 6 bzw. 10 Sekunden zählen'],
    bedeutung: 'Häufigste anhaltende Rhythmusstörung. Die Vorhöfe ziehen sich nicht mehr geordnet zusammen: Gefahr von Blutgerinnseln im Vorhof (Schlaganfall) und, bei schneller Überleitung, Herzschwäche und Blutdruckabfall.',
    befund: { regel: 'unregelmaessig', p: 'keine', pq: 'entfaellt', qrs: 'schmal' },
    dringlichkeit: 'dringend',
    massnahmen: ['Patientin/Patienten ansehen: Herzrasen, Luftnot, Brustschmerz, Schwindel?', 'Puls fühlen (Pulsdefizit möglich) und Blutdruck messen', 'Ärztin/Arzt informieren – besonders wenn neu aufgetreten oder mit Beschwerden', '12-Kanal-EKG nach Anordnung bzw. Standard vorbereiten/schreiben', 'Auf neurologische Auffälligkeiten achten (Sprache, Lähmung)', 'Dokumentation mit Uhrzeit des ersten Auftretens'],
    erstfrage: {
      frage: 'Bei Herrn D. zeigt der Monitor plötzlich diesen Rhythmus mit ca. 130/min. Was tust du zuerst?',
      optionen: [
        { text: 'Zu ihm gehen, Beschwerden und Blutdruck erfassen und die Ärztin informieren', richtig: true, warum: 'Neu aufgetretenes VHF mit schneller Kammerfrequenz muss ärztlich beurteilt werden; Symptome und Kreislauf bestimmen die Dringlichkeit.' },
        { text: 'Defibrillieren', richtig: false, warum: 'Er hat einen Kreislauf. Eine Defibrillation ist nur beim Kreislaufstillstand mit schockbarem Rhythmus vorgesehen.' },
        { text: 'Den Alarm quittieren und weiterarbeiten', richtig: false, warum: 'Ein neuer Rhythmus muss geklärt werden.' },
        { text: 'Sofort mit Thoraxkompressionen beginnen', richtig: false, warum: 'Kompressionen nur bei Kreislaufstillstand (keine Reaktion, keine normale Atmung).' }
      ]
    },
    trainer: true, meta: meta(Q.escAf2024, Q.ekgIsabel, Q.icare)
  },
  vorhofflattern: {
    name: 'Vorhofflattern', kurz: 'VFla', frequenz: 'Vorhof ca. 250–350/min, Kammer z. B. 150/min bei 2:1',
    kriterien: ['Sägezahnartige Flatterwellen (F-Wellen), am besten in II, III, aVF sichtbar', 'Vorhoffrequenz um 300/min', 'feste Überleitung (z. B. 2:1, 3:1, 4:1) → regelmäßige Kammerfrequenz', 'QRS meist schmal', 'Merke: regelmäßige schmale Tachykardie um 150/min → an Flattern mit 2:1 denken'],
    bedeutung: 'Kreisende Erregung in den Vorhöfen. Bei 2:1-Überleitung oft deutlich schnelle Kammerfrequenz mit Kreislaufbelastung; Thromboserisiko ähnlich wie beim Vorhofflimmern.',
    befund: { regel: 'regelmaessig', p: 'flatter', pq: 'entfaellt', qrs: 'schmal' },
    dringlichkeit: 'dringend',
    massnahmen: ['Patientin/Patienten ansehen: Beschwerden, Bewusstsein, Hautfarbe?', 'Blutdruck und SpO₂ messen', 'Ärztin/Arzt informieren', '12-Kanal-EKG nach Anordnung bzw. Standard', 'Dokumentation'],
    erstfrage: {
      frage: 'Regelmäßige schmale Tachykardie mit 150/min, in II Sägezahnwellen. Die Patientin fühlt sich unwohl. Was tust du zuerst?',
      optionen: [
        { text: 'Vitalzeichen erheben und ärztliche Beurteilung veranlassen', richtig: true, warum: 'Vorhofflattern mit schneller Überleitung muss ärztlich behandelt werden; die Kreislaufsituation bestimmt das Tempo.' },
        { text: 'Die Patientin auffordern, kräftig zu husten', richtig: false, warum: 'Vagusmanöver sind ärztlich angeordnete Maßnahmen und keine pflegerische Erstmaßnahme.' },
        { text: 'Reanimation beginnen', richtig: false, warum: 'Die Patientin ist ansprechbar – kein Kreislaufstillstand.' },
        { text: 'Den Rhythmus als Artefakt werten', richtig: false, warum: 'Regelmäßige Sägezahnwellen sind typisch für Flattern, nicht für Artefakte.' }
      ]
    },
    trainer: true, meta: meta(Q.escAf2024, Q.ekgIsabel, Q.icare)
  },
  avb1: {
    name: 'AV-Block I. Grades', kurz: 'AVB I', frequenz: 'meist 60–100/min',
    kriterien: ['PQ-Zeit > 200 ms und konstant', 'jede P-Welle wird übergeleitet (1:1)', 'regelmäßig', 'QRS meist schmal'],
    bedeutung: 'Verzögerte Überleitung im AV-Knoten. Meist ohne Beschwerden; Ursachen u. a. Medikamente, Alter, Ischämie. Verlauf beobachten.',
    befund: { regel: 'regelmaessig', p: 'normal', pq: 'verlaengert', qrs: 'schmal' },
    dringlichkeit: 'beobachten',
    massnahmen: ['Befinden und Vitalzeichen erfassen', 'Befund ärztlich mitteilen (z. B. bei der Visite), sofort bei Beschwerden', 'Im Verlauf auf Ausfälle von QRS-Komplexen achten', 'Dokumentation'],
    erstfrage: {
      frage: 'Beschwerdefreier Patient, PQ-Zeit 280 ms, jede P-Welle übergeleitet. Was ist angemessen?',
      optionen: [
        { text: 'Befund dokumentieren, ärztlich mitteilen und weiter überwachen', richtig: true, warum: 'Der AV-Block I. Grades ist meist ungefährlich, sollte aber bekannt sein und im Verlauf beobachtet werden.' },
        { text: 'Sofort Reanimationsalarm', richtig: false, warum: 'Es besteht ein Kreislauf und keine akute Gefahr.' },
        { text: 'Den Patienten nüchtern lassen und in den OP bringen', richtig: false, warum: 'Dafür gibt es keinen Anlass.' },
        { text: 'Monitor abnehmen, da harmlos', richtig: false, warum: 'Über die Monitorüberwachung entscheidet die ärztliche Anordnung, nicht ein einzelner Befund.' }
      ]
    },
    trainer: true, meta: meta(Q.escPacing2021, Q.ekgIsabel, Q.icare)
  },
  'avb2-wenckebach': {
    name: 'AV-Block II. Grades Typ Wenckebach (Mobitz I)', kurz: 'AVB II Wenckebach', frequenz: 'meist normal bis leicht erniedrigt',
    kriterien: ['PQ-Zeit wird von Schlag zu Schlag länger, bis eine P-Welle nicht übergeleitet wird (QRS fällt aus)', 'danach beginnt der Zyklus mit kürzerer PQ-Zeit neu', 'mehr P-Wellen als QRS-Komplexe', 'gruppierte, dadurch unregelmäßige Kammeraktion', 'QRS meist schmal'],
    bedeutung: 'Meist Störung im AV-Knoten selbst, häufig gutartig (z. B. nachts, bei Trainierten). Beobachten; ärztliche Abklärung, besonders bei Beschwerden.',
    befund: { regel: 'unregelmaessig', p: 'mehr-p', pq: 'zunehmend', qrs: 'schmal' },
    dringlichkeit: 'beobachten',
    massnahmen: ['Patientin/Patienten ansehen: Schwindel, Bewusstsein?', 'Blutdruck und Puls messen', 'Ärztin/Arzt informieren', 'Dokumentation, Streifen ausdrucken/speichern nach Standard'],
    erstfrage: {
      frage: 'Am Monitor: PQ wird länger und länger, dann fehlt ein QRS. Der Patient schläft ruhig, RR normal. Was ist angemessen?',
      optionen: [
        { text: 'Weiter beobachten, Befund dokumentieren und ärztlich mitteilen', richtig: true, warum: 'Wenckebach ohne Beschwerden ist meist nicht akut gefährlich, sollte aber ärztlich bekannt sein.' },
        { text: 'Patienten wecken und Thoraxkompressionen beginnen', richtig: false, warum: 'Es besteht ein Kreislauf.' },
        { text: 'Defibrillator anschließen und schocken', richtig: false, warum: 'Bradykarde Überleitungsstörungen werden nicht defibrilliert.' },
        { text: 'Alarme stumm schalten, damit er schlafen kann', richtig: false, warum: 'Alarme bleiben aktiv; Grenzen werden nach Standard und Anordnung eingestellt.' }
      ]
    },
    trainer: true, meta: meta(Q.escPacing2021, Q.ekgIsabel, Q.icare)
  },
  'avb2-mobitz': {
    name: 'AV-Block II. Grades Typ Mobitz (Mobitz II)', kurz: 'AVB II Mobitz', frequenz: 'oft erniedrigt (z. B. 3:2- oder 2:1-Block)',
    kriterien: ['PQ-Zeit der übergeleiteten Schläge konstant (normal oder verlängert)', 'plötzlich wird eine P-Welle nicht übergeleitet – ohne vorherige PQ-Verlängerung', 'mehr P-Wellen als QRS-Komplexe', 'QRS kann schmal oder (häufiger) breit sein', 'Hinweis: im simulierten Beispiel 3:2-Block mit schmalem QRS'],
    bedeutung: 'Störung meist unterhalb des AV-Knotens. Gefahr des plötzlichen Übergangs in einen totalen AV-Block mit sehr langsamer Kammerfrequenz oder Asystolie. Ärztlich dringend abzuklären.',
    befund: { regel: 'unregelmaessig', p: 'mehr-p', pq: 'konstant-ausfall', qrs: 'schmal' },
    dringlichkeit: 'dringend',
    massnahmen: ['Patientin/Patienten ansehen: Bewusstsein, Schwindel, Hautfarbe?', 'Blutdruck messen, Puls tasten', 'Ärztin/Arzt sofort informieren', 'Bei Symptomen nicht allein lassen, Notfallwagen und Defibrillator (mit Schrittmacherfunktion) bereitstellen lassen', 'Dokumentation'],
    erstfrage: {
      frage: 'Konstante PQ-Zeit, plötzlich fällt ein QRS aus, die Frequenz sinkt auf 45/min. Was tust du zuerst?',
      optionen: [
        { text: 'Patienten ansehen, Vitalzeichen prüfen und sofort ärztliche Hilfe rufen', richtig: true, warum: 'Mobitz II kann jederzeit in einen AV-Block III. Grades übergehen – rasche ärztliche Beurteilung ist nötig.' },
        { text: 'Bis zur nächsten Visite abwarten', richtig: false, warum: 'Mobitz II gilt als potenziell gefährlich.' },
        { text: 'Den Patienten zum Laufen auffordern, um die Frequenz zu steigern', richtig: false, warum: 'Bei langsamer Frequenz besteht Synkopen- und Sturzgefahr.' },
        { text: 'Sofort defibrillieren', richtig: false, warum: 'Er hat einen Kreislauf; ein langsamer Rhythmus wird nicht defibrilliert.' }
      ]
    },
    trainer: true, meta: meta(Q.escPacing2021, Q.ekgIsabel, Q.icare)
  },
  avb3: {
    name: 'AV-Block III. Grades (totaler AV-Block)', kurz: 'AVB III', frequenz: 'Kammer langsam, hier ca. 30–40/min',
    kriterien: ['P-Wellen regelmäßig, QRS-Komplexe regelmäßig – aber ohne Beziehung zueinander (AV-Dissoziation)', 'mehr P-Wellen als QRS-Komplexe, PQ-Zeit „wandert“', 'Ersatzrhythmus: junktional (40–60/min, schmal) oder ventrikulär (20–40/min, breit)', 'hier simuliert: breiter Kammerersatzrhythmus um 36/min'],
    bedeutung: 'Keine Erregung wird mehr von den Vorhöfen auf die Kammern übergeleitet. Ein langsamer Ersatzrhythmus hält den Kreislauf aufrecht – Gefahr von Bewusstlosigkeit (Adams-Stokes-Anfall) und Asystolie.',
    befund: { regel: 'regelmaessig', p: 'mehr-p', pq: 'keine-beziehung', qrs: 'breit' },
    dringlichkeit: 'lebensbedrohlich',
    massnahmen: ['Patientin/Patienten ansehen, ansprechen, Puls und Atmung prüfen', 'Sofort ärztliche Hilfe/Notfallteam rufen', 'Nicht allein lassen; Flachlagerung bei Schwindel', 'Defibrillator mit Schrittmacherfunktion und Notfallwagen bringen lassen', 'Bei Bewusstlosigkeit ohne normale Atmung: Reanimation beginnen', 'Dokumentation'],
    erstfrage: {
      frage: 'Herzfrequenz 34/min, P-Wellen und breite QRS-Komplexe laufen unabhängig. Die Patientin ist blass und schläfrig. Was tust du zuerst?',
      optionen: [
        { text: 'Notfallteam bzw. Ärztin sofort rufen, bei ihr bleiben, Vitalzeichen prüfen', richtig: true, warum: 'Totaler AV-Block mit Symptomen ist ein Notfall; sie braucht sofort ärztliche Behandlung (z. B. Schrittmacher).' },
        { text: 'Erst den Arztbrief schreiben', richtig: false, warum: 'Akute Gefährdung geht vor Dokumentation.' },
        { text: 'Defibrillieren', richtig: false, warum: 'Eine Defibrillation hilft bei Bradykardie nicht und ist nicht indiziert.' },
        { text: 'Ihr ein Glas Wasser geben und den Oberkörper hochlagern', richtig: false, warum: 'Bei Bewusstseinsstörung besteht Aspirationsgefahr; Hochlagern verschlechtert die Hirndurchblutung.' }
      ]
    },
    trainer: true, meta: meta(Q.escPacing2021, Q.ercAls2025, Q.ekgIsabel)
  },
  vt: {
    name: 'Ventrikuläre Tachykardie', kurz: 'VT', frequenz: 'meist 150–250/min (hier monomorph)',
    kriterien: ['breite QRS-Komplexe (≥ 120 ms), gleich aussehend (monomorph)', 'regelmäßig, Frequenz > 100/min (typisch 150–250/min)', 'P-Wellen meist nicht erkennbar (unabhängig von den QRS-Komplexen)', 'T-Welle entgegengesetzt zum Hauptausschlag des QRS'],
    bedeutung: 'Lebensbedrohliche Rhythmusstörung aus der Kammer. Mit Puls oft instabil (Blutdruckabfall, Bewusstseinsstörung); ohne Puls ist sie ein Kreislaufstillstand mit schockbarem Rhythmus – sie kann jederzeit in Kammerflimmern übergehen.',
    befund: { regel: 'regelmaessig', p: 'keine', pq: 'entfaellt', qrs: 'breit' },
    dringlichkeit: 'lebensbedrohlich',
    massnahmen: ['Sofort zur Patientin/zum Patienten: ansprechen, Atmung und Puls (Karotis) prüfen', 'Notfallteam/Reanimationsalarm auslösen', 'Defibrillator sofort holen lassen und anschließen', 'Kein Puls, keine normale Atmung → Reanimation beginnen (schockbarer Rhythmus)', 'Mit Puls: nicht allein lassen, Vitalzeichen, ärztliche Behandlung', 'Dokumentation mit Uhrzeiten'],
    erstfrage: {
      frage: 'Am Monitor plötzlich breite, regelmäßige Komplexe mit 190/min. Was tust du zuerst?',
      optionen: [
        { text: 'Sofort zum Patienten: Bewusstsein, Atmung und Puls prüfen, Hilfe rufen', richtig: true, warum: 'Ob ein Kreislauf besteht, entscheidet über alles Weitere: ohne Puls Reanimation und Defibrillation, mit Puls sofortige ärztliche Behandlung.' },
        { text: 'Erst ein 12-Kanal-EKG schreiben', richtig: false, warum: 'Ein EKG kann später kommen – zuerst wird geprüft, ob der Patient einen Kreislauf hat.' },
        { text: 'Elektroden neu kleben, das ist bestimmt ein Artefakt', richtig: false, warum: 'Immer zuerst den Patienten ansehen – Artefakt erst annehmen, wenn er wach ist und einen Puls hat.' },
        { text: 'Den Alarm quittieren und die Ärztin per Nachricht informieren', richtig: false, warum: 'Eine VT ist ein unmittelbarer Notfall; schriftliche Nachrichten sind zu langsam.' }
      ]
    },
    trainer: true, meta: meta(Q.escVa2022, Q.ercAls2025, Q.ekgIsabel)
  },
  kammerflimmern: {
    name: 'Kammerflimmern', kurz: 'VF', frequenz: 'keine messbare Kammerfrequenz',
    kriterien: ['völlig unregelmäßige, wechselnd hohe Flimmerwellen', 'keine abgrenzbaren QRS-Komplexe, keine P-Wellen', 'keine geordnete Herzaktion → kein Puls'],
    bedeutung: 'Kreislaufstillstand. Die Kammern zucken ungeordnet, es wird kein Blut ausgeworfen. Schockbarer Rhythmus – jede Minute ohne Wiederbelebung und Defibrillation senkt die Überlebenschance.',
    befund: { regel: 'keine', p: 'keine', pq: 'entfaellt', qrs: 'keine' },
    dringlichkeit: 'lebensbedrohlich',
    massnahmen: KREISLAUFSTILLSTAND_MASSNAHMEN,
    erstfrage: {
      frage: 'Der Monitor zeigt diesen Rhythmus, die Patientin reagiert nicht und atmet nicht normal. Was tust du zuerst?',
      optionen: [
        { text: 'Hilfe/Reanimationsalarm, sofort Thoraxkompressionen, Defibrillator so früh wie möglich', richtig: true, warum: 'Kammerflimmern ist ein Kreislaufstillstand mit schockbarem Rhythmus: Kompressionen und frühe Defibrillation sind entscheidend.' },
        { text: 'Puls eine Minute lang suchen', richtig: false, warum: 'Die Prüfung von Reaktion und Atmung darf höchstens etwa 10 Sekunden dauern.' },
        { text: 'Zuerst ein 12-Kanal-EKG schreiben', richtig: false, warum: 'Verzögert die lebensrettenden Maßnahmen.' },
        { text: 'Die Angehörigen anrufen', richtig: false, warum: 'Zuerst werden Reanimation und Defibrillation begonnen.' }
      ]
    },
    trainer: true, meta: meta(Q.ercBls2025, Q.ercAls2025, Q.ekgIsabel)
  },
  asystolie: {
    name: 'Asystolie', kurz: 'Asystolie', frequenz: '0/min',
    kriterien: ['(nahezu) Nulllinie, nur leichte Grundlinienschwankung', 'keine QRS-Komplexe', 'ggf. noch einzelne P-Wellen (hier nicht dargestellt)', 'Vorher prüfen: Elektroden/Kabel angeschlossen? richtige Ableitung? Verstärkung?'],
    bedeutung: 'Kreislaufstillstand ohne elektrische Kammeraktivität. Nicht schockbarer Rhythmus – Reanimation mit Thoraxkompressionen, Ursachensuche durch das Reanimationsteam.',
    befund: { regel: 'keine', p: 'keine', pq: 'entfaellt', qrs: 'keine' },
    dringlichkeit: 'lebensbedrohlich',
    massnahmen: ['Patientin/Patienten sofort ansehen – eine Nulllinie kann auch eine gelöste Elektrode sein', ...KREISLAUFSTILLSTAND_MASSNAHMEN.slice(1)],
    erstfrage: {
      frage: 'Der Monitor zeigt eine Nulllinie. Was tust du zuerst?',
      optionen: [
        { text: 'Sofort zum Patienten: Reaktion und Atmung prüfen – bei Kreislaufstillstand Alarm und Reanimation', richtig: true, warum: 'Der Patient entscheidet, nicht der Monitor: Eine abgefallene Elektrode sieht ähnlich aus. Liegt ein Kreislaufstillstand vor, sofort reanimieren.' },
        { text: 'Defibrillieren', richtig: false, warum: 'Asystolie ist nicht schockbar.' },
        { text: 'Gerät neu starten', richtig: false, warum: 'Kostet Zeit; zuerst den Patienten beurteilen.' },
        { text: 'Den Alarm am Stationsstützpunkt quittieren', richtig: false, warum: 'Ein Asystolie-Alarm verlangt sofortiges Handeln am Patienten.' }
      ]
    },
    trainer: true, meta: meta(Q.ercBls2025, Q.ercAls2025, Q.ekgIsabel)
  },
  'stemi-inferior': {
    name: 'ST-Hebungsinfarkt der Hinterwand (inferior)', kurz: 'STEMI inferior', frequenz: 'Grundrhythmus meist Sinus',
    kriterien: ['ST-Hebung in II, III und aVF (benachbarte Ableitungen der Hinterwand)', 'spiegelbildliche ST-Senkung in I und aVL', 'Grenzwert: neue ST-Hebung am J-Punkt ≥ 1 mm (0,1 mV) in zwei benachbarten Ableitungen (V2/V3: eigene, höhere Grenzwerte)', 'Bradykardie und AV-Blockierungen möglich (Versorgung des AV-Knotens)'],
    bedeutung: 'Akuter Verschluss eines Herzkranzgefäßes (meist rechte Kranzarterie). Zeitkritischer Notfall: Je schneller die Wiedereröffnung, desto mehr Herzmuskel bleibt erhalten.',
    befund: { regel: 'regelmaessig', p: 'normal', pq: 'normal', qrs: 'schmal' },
    dringlichkeit: 'lebensbedrohlich',
    massnahmen: ['Patientin/Patienten nicht allein lassen; Brustschmerz, Atemnot, Übelkeit erfragen', 'Sofort ärztliche Hilfe rufen (Infarktverdacht)', 'Oberkörper bequem lagern, körperliche Belastung vermeiden', 'Vitalzeichen und Monitor; Defibrillator in Reichweite', '12-Kanal-EKG nach Standard schreiben bzw. vorbereiten', 'Uhrzeit des Schmerzbeginns erfragen und dokumentieren'],
    erstfrage: {
      frage: 'Herr S., 61, Brustschmerz seit 30 Minuten, im EKG ST-Hebungen in II, III, aVF. Was tust du zuerst?',
      optionen: [
        { text: 'Sofort ärztliche Hilfe rufen, bei ihm bleiben, Vitalzeichen und Monitor', richtig: true, warum: 'STEMI ist zeitkritisch („time is muscle“). Ärztliche Behandlung und Herzkatheter müssen so schnell wie möglich erfolgen; Kammerflimmern ist jederzeit möglich.' },
        { text: 'Ihn zum Röntgen gehen lassen', richtig: false, warum: 'Körperliche Belastung und Transport ohne Überwachung sind gefährlich.' },
        { text: 'Bis zum Laborwert abwarten', richtig: false, warum: 'Beim STEMI wird nicht auf Laborwerte gewartet – das EKG entscheidet.' },
        { text: 'Ein Schmerzmittel aus dem Stationsvorrat geben', richtig: false, warum: 'Medikamente nur nach ärztlicher Anordnung.' }
      ]
    },
    trainer: false, meta: meta(Q.escAcs2023, Q.udmi4, Q.ekgIsabel)
  },
  'stemi-anterior': {
    name: 'ST-Hebungsinfarkt der Vorderwand (anterior)', kurz: 'STEMI anterior', frequenz: 'Grundrhythmus meist Sinus, oft tachykard',
    kriterien: ['ST-Hebung in V1–V4 (Vorderwand/Septum)', 'oft spiegelbildliche ST-Senkungen in II, III, aVF', 'Grenzwerte V2/V3 (4. universelle Infarktdefinition): ≥ 2 mm bei Männern ≥ 40 J., ≥ 2,5 mm bei Männern < 40 J., ≥ 1,5 mm bei Frauen'],
    bedeutung: 'Meist Verschluss des Ramus interventricularis anterior (LAD). Großes Versorgungsgebiet – Gefahr von Pumpversagen und Kammerflimmern.',
    befund: { regel: 'regelmaessig', p: 'normal', pq: 'normal', qrs: 'schmal' },
    dringlichkeit: 'lebensbedrohlich',
    massnahmen: ['Patientin/Patienten nicht allein lassen', 'Sofort ärztliche Hilfe rufen (Infarktverdacht)', 'Oberkörper bequem lagern, Belastung vermeiden', 'Monitor, Vitalzeichen; Defibrillator in Reichweite', 'Uhrzeit des Beschwerdebeginns dokumentieren'],
    erstfrage: {
      frage: 'Frau L., 58, Engegefühl in der Brust und Übelkeit, ST-Hebungen in V1–V4. Was tust du zuerst?',
      optionen: [
        { text: 'Sofort ärztliche Hilfe rufen und bei ihr bleiben', richtig: true, warum: 'Vorderwandinfarkt ist zeitkritisch; Frauen haben häufiger untypische Beschwerden wie Übelkeit.' },
        { text: 'Ein Antazidum gegen die Übelkeit anbieten', richtig: false, warum: 'Übelkeit kann Infarktsymptom sein; Medikamente nur nach Anordnung.' },
        { text: 'Sie zum Duschen begleiten, damit sie sich entspannt', richtig: false, warum: 'Belastung vermeiden, Überwachung sicherstellen.' },
        { text: 'Abwarten, ob die Beschwerden nachlassen', richtig: false, warum: 'Jede Minute Verzögerung kostet Herzmuskel.' }
      ]
    },
    trainer: false, meta: meta(Q.escAcs2023, Q.udmi4, Q.ekgIsabel)
  },
  pea: {
    name: 'Pulslose elektrische Aktivität', kurz: 'PEA', frequenz: 'EKG zeigt geordnete Komplexe – aber kein tastbarer Puls',
    kriterien: ['im EKG ein organisierter Rhythmus (z. B. Sinusrhythmus)', 'kein tastbarer Puls, keine Pulskurve (Pleth) – Kreislaufstillstand', 'Diagnose nur am Patienten möglich, nicht am EKG allein'],
    bedeutung: 'Kreislaufstillstand trotz elektrischer Aktivität, z. B. bei Hypoxie, Blutverlust, Spannungspneumothorax oder Perikardtamponade. Nicht schockbar – Reanimation und Ursachensuche (4 H / HITS) durch das Team.',
    befund: { regel: 'regelmaessig', p: 'normal', pq: 'normal', qrs: 'schmal' },
    dringlichkeit: 'lebensbedrohlich',
    massnahmen: ['Patientin/Patienten beurteilen: Reaktion, Atmung, Puls (max. 10 s)', ...KREISLAUFSTILLSTAND_MASSNAHMEN.slice(1)],
    erstfrage: {
      frage: 'Der Monitor zeigt einen normal aussehenden Rhythmus, aber keine Pulskurve. Der Patient reagiert nicht und atmet nicht normal. Was tust du?',
      optionen: [
        { text: 'Reanimationsalarm und sofort Thoraxkompressionen', richtig: true, warum: 'Ein unauffälliges EKG schließt einen Kreislaufstillstand nicht aus – entscheidend sind Reaktion, Atmung und Puls.' },
        { text: 'Weiter beobachten, das EKG ist ja normal', richtig: false, warum: 'Das ist die typische Falle der PEA.' },
        { text: 'Defibrillieren', richtig: false, warum: 'PEA ist nicht schockbar.' },
        { text: 'Den SpO₂-Clip an einen anderen Finger setzen und abwarten', richtig: false, warum: 'Ohne Reaktion und normale Atmung wird nicht abgewartet.' }
      ]
    },
    trainer: false, meta: meta(Q.ercAls2025, Q.ercBls2025)
  }
}

/** Reihenfolge im Trainer und in der Übersicht */
export const TRAINER_RHYTHMEN: RhythmId[] = (Object.keys(RHYTHMEN) as RhythmId[]).filter((id) => RHYTHMEN[id].trainer)
