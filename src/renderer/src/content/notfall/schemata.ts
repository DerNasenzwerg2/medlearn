// Notfallschemata: xABCDE/ABCDE, SAMPLER, OPQRST, Glasgow Coma Scale, NEWS2, BLS (ERC 2025).
// NEWS2-Punktwerte geprüft gegen RCP-Unterlagen (Tabellen inkl. SpO₂-Skala 2), Stand 2026-12.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

/* ---------------- Merkschemata ---------------- */

export interface SchemaSchritt { k: string; titel: string; text: string; pflege?: string }
export interface Schema { id: 'xabcde' | 'sampler' | 'opqrst'; name: string; untertitel: string; schritte: SchemaSchritt[]; hinweis: string; meta: ContentMeta }

export const XABCDE: Schema = {
  id: 'xabcde',
  name: 'xABCDE',
  untertitel: 'Strukturierte Ersteinschätzung – „treat first what kills first“',
  hinweis: 'ABCDE ist das Grundschema für alle kritisch kranken Menschen. Das vorangestellte x (kritische äußere Blutung) stammt aus der Traumaversorgung (PHTLS). Nach jeder Maßnahme und bei jeder Verschlechterung wieder bei A bzw. x beginnen.',
  schritte: [
    { k: 'x', titel: 'eXsanguination – kritische Blutung', text: 'Lebensbedrohliche äußere Blutung sofort erkennen und stoppen.', pflege: 'Direkter Druck, Druckverband; Hilfe rufen' },
    { k: 'A', titel: 'Airway – Atemweg', text: 'Ist der Atemweg frei? Sprechen, Geräusche (Gurgeln, Stridor, Schnarchen), Fremdkörper, Erbrochenes. Beim Trauma an die Halswirbelsäule denken.', pflege: 'Ansprechen, Kopf überstrecken/Esmarch-Handgriff, Absaugen nach Standard' },
    { k: 'B', titel: 'Breathing – Atmung', text: 'Atemfrequenz, Atemarbeit, Thoraxbewegung, Hautfarbe, SpO₂; Atemgeräusche hören.', pflege: 'Oberkörper hoch (wenn Kreislauf stabil), O₂ nach Anordnung/Standard, Monitoring' },
    { k: 'C', titel: 'Circulation – Kreislauf', text: 'Puls (Frequenz, Rhythmus, Qualität), Blutdruck, Rekapillarisierungszeit, Hautfarbe und -temperatur, Blutungen, Urinausscheidung.', pflege: 'Vitalzeichen, EKG-Monitor, Venenzugang vorbereiten, Beine hoch bei Schock (wenn keine Gegenanzeige besteht)' },
    { k: 'D', titel: 'Disability – Neurologie', text: 'Bewusstsein (AVPU oder GCS), Pupillen, Blutzucker, Lähmungen, Sprache.', pflege: 'Blutzucker messen, GCS, Pupillenkontrolle, Schutz vor Sturz' },
    { k: 'E', titel: 'Exposure/Environment – Entkleiden, Umgebung', text: 'Ganzkörperuntersuchung: Verletzungen, Hautveränderungen, Drainagen, Temperatur. Wärmeerhalt und Intimsphäre beachten.', pflege: 'Temperatur messen, zudecken, Befunde dokumentieren' }
  ],
  meta: meta(Q.thim, Q.ercAls2025, Q.atls, Q.phtls)
}

export const SAMPLER: Schema = {
  id: 'sampler',
  name: 'SAMPLER',
  untertitel: 'Kurzanamnese in der Notfallsituation',
  hinweis: 'Die Anamnese ergänzt die ABCDE-Untersuchung und wird – wenn möglich – parallel oder danach erhoben, auch bei Angehörigen.',
  schritte: [
    { k: 'S', titel: 'Symptome', text: 'Welche Beschwerden bestehen jetzt? (z. B. Schmerz, Atemnot, Schwindel)' },
    { k: 'A', titel: 'Allergien', text: 'Bekannte Allergien, insbesondere gegen Medikamente.' },
    { k: 'M', titel: 'Medikamente', text: 'Welche Medikamente werden eingenommen? (z. B. Gerinnungshemmer, Insulin)' },
    { k: 'P', titel: 'Patientengeschichte', text: 'Vorerkrankungen, Operationen, Schwangerschaft.' },
    { k: 'L', titel: 'Letzte …', text: 'Letzte Mahlzeit bzw. Flüssigkeitsaufnahme (ggf. auch letzter Stuhlgang, letzte Regelblutung).' },
    { k: 'E', titel: 'Ereignis', text: 'Was ist passiert? Was ging den Beschwerden voraus?' },
    { k: 'R', titel: 'Risikofaktoren', text: 'z. B. Rauchen, Diabetes, familiäre Belastung, Drogen-/Alkoholkonsum.' }
  ],
  meta: meta(Q.phtls, Q.icare)
}

export const OPQRST: Schema = {
  id: 'opqrst',
  name: 'OPQRST',
  untertitel: 'Schmerz und Beschwerden genauer erfragen',
  hinweis: 'Besonders hilfreich bei Brust- und Bauchschmerz. Die Schmerzstärke wird z. B. mit der Numerischen Rating-Skala (0–10) erfasst.',
  schritte: [
    { k: 'O', titel: 'Onset – Beginn', text: 'Wann und wie hat es angefangen? Plötzlich oder allmählich? In Ruhe oder bei Belastung?' },
    { k: 'P', titel: 'Provocation/Palliation', text: 'Was verstärkt, was lindert die Beschwerden? (Bewegung, Atmung, Lage)' },
    { k: 'Q', titel: 'Quality – Qualität', text: 'Wie fühlt es sich an? Drückend, stechend, brennend, krampfartig?' },
    { k: 'R', titel: 'Region/Radiation', text: 'Wo genau? Strahlt es aus (Arm, Kiefer, Rücken)?' },
    { k: 'S', titel: 'Severity – Stärke', text: 'Wie stark auf einer Skala von 0 bis 10?' },
    { k: 'T', titel: 'Time – Zeitverlauf', text: 'Seit wann? Dauerhaft oder in Wellen? Schon einmal so gehabt?' }
  ],
  meta: meta(Q.phtls, Q.icare)
}

/* ---------------- Glasgow Coma Scale ---------------- */

export const GCS = {
  augen: [
    { p: 4, text: 'spontan' },
    { p: 3, text: 'auf Ansprache' },
    { p: 2, text: 'auf Druck-/Schmerzreiz' },
    { p: 1, text: 'keine Reaktion' }
  ],
  verbal: [
    { p: 5, text: 'orientiert' },
    { p: 4, text: 'verwirrt' },
    { p: 3, text: 'einzelne Wörter' },
    { p: 2, text: 'unverständliche Laute' },
    { p: 1, text: 'keine Reaktion' }
  ],
  motorik: [
    { p: 6, text: 'befolgt Aufforderungen' },
    { p: 5, text: 'lokalisiert den Reiz (gezielte Abwehr)' },
    { p: 4, text: 'normale Beugung (Wegziehen)' },
    { p: 3, text: 'abnorme Beugung' },
    { p: 2, text: 'Streckung' },
    { p: 1, text: 'keine Reaktion' }
  ]
} as const

export interface GcsErgebnis { summe: number; stufe: 'leicht' | 'mittel' | 'schwer'; text: string }

/** GCS-Summe (3–15) und übliche Schweregradeinteilung (v. a. beim Schädel-Hirn-Trauma). */
export function gcs(augen: number, verbal: number, motorik: number): GcsErgebnis {
  const e = Math.max(1, Math.min(4, Math.round(augen)))
  const v = Math.max(1, Math.min(5, Math.round(verbal)))
  const m = Math.max(1, Math.min(6, Math.round(motorik)))
  const summe = e + v + m
  if (summe <= 8) return { summe, stufe: 'schwer', text: 'GCS 3–8: schwere Bewusstseinsstörung. Schutzreflexe können fehlen – Atemweg gefährdet, sofort ärztliche Hilfe.' }
  if (summe <= 12) return { summe, stufe: 'mittel', text: 'GCS 9–12: mittelschwere Bewusstseinsstörung – engmaschig überwachen, ärztlich beurteilen lassen.' }
  return { summe, stufe: 'leicht', text: 'GCS 13–15: leichte oder keine Bewusstseinsstörung. Jede Verschlechterung ist ein Alarmzeichen.' }
}

export const GCS_HINWEISE = [
  'Immer die beste Reaktion werten und die drei Teilwerte einzeln angeben, z. B. „GCS 11 (E3 V3 M5)“.',
  'Nicht prüfbare Bereiche (z. B. Sprache bei Intubation, Augen bei Schwellung) als „NT“ (nicht testbar) dokumentieren statt einen Wert zu raten.',
  'Für Säuglinge und Kleinkinder gibt es eine angepasste Skala.'
]

export const GCS_META = meta(Q.gcs1974, Q.gcs2014, Q.gcsWeb, Q.atls)

/* ---------------- NEWS2 ---------------- */

export type Acvpu = 'A' | 'C' | 'V' | 'P' | 'U'
export const ACVPU_LABEL: Record<Acvpu, string> = {
  A: 'Alert – wach', C: 'Confusion – neu verwirrt', V: 'Voice – reagiert auf Ansprache', P: 'Pain – reagiert auf Schmerz', U: 'Unresponsive – keine Reaktion'
}

export interface News2Eingabe {
  af: number            // Atemfrequenz /min
  spo2: number          // %
  skala: 1 | 2          // SpO₂-Skala 2 nur bei ärztlich festgelegtem Zielbereich 88–92 % (hyperkapnisches Atemversagen)
  sauerstoff: boolean   // Sauerstoffgabe
  sys: number           // systolischer Blutdruck mmHg
  puls: number          // /min
  bewusstsein: Acvpu
  temp: number          // °C
}

export type News2Param = 'af' | 'spo2' | 'sauerstoff' | 'sys' | 'puls' | 'bewusstsein' | 'temp'
export type News2Risiko = 'niedrig' | 'niedrig-mittel' | 'mittel' | 'hoch'

export interface News2Ergebnis {
  punkte: Record<News2Param, number>
  summe: number
  /** ein Einzelparameter mit 3 Punkten („red score“) */
  einzel3: boolean
  risiko: News2Risiko
  reaktion: string
  ueberwachung: string
}

export function news2Af(af: number): number {
  if (af <= 8) return 3
  if (af <= 11) return 1
  if (af <= 20) return 0
  if (af <= 24) return 2
  return 3
}
export function news2Spo2(spo2: number, skala: 1 | 2, sauerstoff: boolean): number {
  const s = Math.round(spo2)
  if (skala === 1) {
    if (s <= 91) return 3
    if (s <= 93) return 2
    if (s <= 95) return 1
    return 0
  }
  if (s <= 83) return 3
  if (s <= 85) return 2
  if (s <= 87) return 1
  if (s <= 92) return 0
  if (!sauerstoff) return 0   // ≥ 93 % unter Raumluft
  if (s <= 94) return 1
  if (s <= 96) return 2
  return 3
}
export function news2Sys(sys: number): number {
  if (sys <= 90) return 3
  if (sys <= 100) return 2
  if (sys <= 110) return 1
  if (sys <= 219) return 0
  return 3
}
export function news2Puls(p: number): number {
  if (p <= 40) return 3
  if (p <= 50) return 1
  if (p <= 90) return 0
  if (p <= 110) return 1
  if (p <= 130) return 2
  return 3
}
export function news2Temp(t: number): number {
  const x = Math.round(t * 10) / 10
  if (x <= 35.0) return 3
  if (x <= 36.0) return 1
  if (x <= 38.0) return 0
  if (x <= 39.0) return 1
  return 2
}

/** NEWS2 nach Royal College of Physicians (2017). */
export function news2(e: News2Eingabe): News2Ergebnis {
  const punkte: Record<News2Param, number> = {
    af: news2Af(e.af),
    spo2: news2Spo2(e.spo2, e.skala, e.sauerstoff),
    sauerstoff: e.sauerstoff ? 2 : 0,
    sys: news2Sys(e.sys),
    puls: news2Puls(e.puls),
    bewusstsein: e.bewusstsein === 'A' ? 0 : 3,
    temp: news2Temp(e.temp)
  }
  const summe = Object.values(punkte).reduce((a, b) => a + b, 0)
  const einzel3 = (Object.keys(punkte) as News2Param[]).some((k) => k !== 'sauerstoff' && punkte[k] === 3)
  let risiko: News2Risiko = 'niedrig'
  if (summe >= 7) risiko = 'hoch'
  else if (summe >= 5) risiko = 'mittel'
  else if (einzel3) risiko = 'niedrig-mittel'
  return { punkte, summe, einzel3, risiko, ...NEWS2_REAKTION[summe === 0 ? 'null' : risiko] }
}

/** Klinische Reaktion je Risikostufe (sinngemäß nach RCP 2017; Einrichtungen konkretisieren die Abläufe). */
export const NEWS2_REAKTION: Record<News2Risiko | 'null', { reaktion: string; ueberwachung: string }> = {
  null: { reaktion: 'Routinemäßige Überwachung fortsetzen.', ueberwachung: 'mindestens alle 12 Stunden' },
  niedrig: { reaktion: 'Beurteilung durch eine examinierte Pflegefachperson; sie entscheidet über häufigere Kontrollen bzw. Eskalation.', ueberwachung: 'mindestens alle 4–6 Stunden' },
  'niedrig-mittel': { reaktion: 'Ein Einzelwert mit 3 Punkten: ärztliches Team informieren, dringende ärztliche Beurteilung.', ueberwachung: 'mindestens stündlich' },
  mittel: { reaktion: 'Schwellenwert erreicht: sofort ärztliches Team informieren, dringende Beurteilung durch eine in der Akutversorgung erfahrene Person.', ueberwachung: 'mindestens stündlich' },
  hoch: { reaktion: 'Notfallreaktion: sofortige Beurteilung durch ein intensivmedizinisch erfahrenes Team, meist Verlegung auf eine höhere Versorgungsstufe.', ueberwachung: 'kontinuierliche Überwachung' }
}

export const NEWS2_RISIKO_LABEL: Record<News2Risiko, string> = {
  niedrig: 'niedrig', 'niedrig-mittel': 'niedrig–mittel (Einzelwert 3)', mittel: 'mittel', hoch: 'hoch'
}

/** Bereiche für die Lernkarte (Punkte 3 2 1 0 1 2 3) */
export const NEWS2_TABELLE: { param: string; zellen: { p: number; text: string }[] }[] = [
  { param: 'Atemfrequenz /min', zellen: [{ p: 3, text: '≤ 8' }, { p: 1, text: '9–11' }, { p: 0, text: '12–20' }, { p: 2, text: '21–24' }, { p: 3, text: '≥ 25' }] },
  { param: 'SpO₂ Skala 1 (%)', zellen: [{ p: 3, text: '≤ 91' }, { p: 2, text: '92–93' }, { p: 1, text: '94–95' }, { p: 0, text: '≥ 96' }] },
  { param: 'SpO₂ Skala 2 (%)', zellen: [{ p: 3, text: '≤ 83' }, { p: 2, text: '84–85' }, { p: 1, text: '86–87' }, { p: 0, text: '88–92 · ≥ 93 Raumluft' }, { p: 1, text: '93–94 mit O₂' }, { p: 2, text: '95–96 mit O₂' }, { p: 3, text: '≥ 97 mit O₂' }] },
  { param: 'Raumluft oder O₂', zellen: [{ p: 2, text: 'Sauerstoff' }, { p: 0, text: 'Raumluft' }] },
  { param: 'Systolischer RR mmHg', zellen: [{ p: 3, text: '≤ 90' }, { p: 2, text: '91–100' }, { p: 1, text: '101–110' }, { p: 0, text: '111–219' }, { p: 3, text: '≥ 220' }] },
  { param: 'Puls /min', zellen: [{ p: 3, text: '≤ 40' }, { p: 1, text: '41–50' }, { p: 0, text: '51–90' }, { p: 1, text: '91–110' }, { p: 2, text: '111–130' }, { p: 3, text: '≥ 131' }] },
  { param: 'Bewusstsein', zellen: [{ p: 0, text: 'A' }, { p: 3, text: 'C, V, P oder U' }] },
  { param: 'Temperatur °C', zellen: [{ p: 3, text: '≤ 35,0' }, { p: 1, text: '35,1–36,0' }, { p: 0, text: '36,1–38,0' }, { p: 1, text: '38,1–39,0' }, { p: 2, text: '≥ 39,1' }] }
]

export const NEWS2_HINWEISE = [
  'Neu aufgetretene Verwirrtheit (C) zählt 3 Punkte – im Zweifel als neu werten, bis das Gegenteil bekannt ist.',
  'SpO₂-Skala 2 nur bei ärztlich festgelegtem Zielbereich von 88–92 % (z. B. bei hyperkapnischem Atemversagen) – die Entscheidung wird dokumentiert.',
  'NEWS2 gilt für Erwachsene ab 16 Jahren; nicht für Kinder und nicht für Schwangere.',
  'Der Score ersetzt nicht das klinische Urteil: Sorge um eine Patientin oder einen Patienten ist immer ein Grund zur Eskalation.'
]

export const NEWS2_META = meta(Q.news2)

/* ---------------- BLS (Erwachsene) ---------------- */

export interface BlsSchritt { id: string; titel: string; text: string }

export const BLS: BlsSchritt[] = [
  { id: 'sicher', titel: 'Sicherheit', text: 'Gefahren für dich und die Person ausschließen.' },
  { id: 'reaktion', titel: 'Reaktion prüfen', text: 'Laut ansprechen, an den Schultern berühren.' },
  { id: 'notruf', titel: 'Notruf', text: 'Reagiert die Person nicht: sofort Hilfe/Notruf (112, im Krankenhaus Reanimationsteam nach Standard) – die Atmung wird währenddessen geprüft.' },
  { id: 'atmung', titel: 'Atemweg & Atmung', text: 'Kopf überstrecken, Kinn anheben; höchstens 10 Sekunden sehen, hören, fühlen. Keine oder keine normale Atmung (auch Schnappatmung) = Kreislaufstillstand.' },
  { id: 'aed', titel: 'AED holen lassen', text: 'Eine zweite Person bringt den AED bzw. Defibrillator – nicht selbst die Person verlassen, wenn andere helfen können.' },
  { id: 'hdm', titel: '30 Thoraxkompressionen', text: 'Mitte des Brustkorbs, 5–6 cm tief, 100–120/min, vollständig entlasten, Unterbrechungen minimieren.' },
  { id: 'beatmung', titel: '2 Beatmungen', text: 'Wenn trainiert: 30:2. Sonst durchgehend komprimieren.' },
  { id: 'defi', titel: 'AED anschließen', text: 'Sobald verfügbar einschalten, Elektroden kleben, Sprachanweisungen folgen; beim Schock niemand berührt die Person.' },
  { id: 'weiter', titel: 'Fortsetzen', text: 'Bis die Person Lebenszeichen zeigt (aufwacht, sich bewegt, normal atmet) oder das Team übernimmt.' }
]

export const BLS_NEU_2025 = [
  'Notruf für jede Person, die nicht reagiert – die abnorme Atmung muss vorher nicht mehr bestätigt werden; die Atmung wird während des Notrufs (ggf. mit Anleitung der Leitstelle) geprüft.',
  'Die Rolle der Leitstelle bei der Erkennung des Kreislaufstillstands wird ausführlicher beschrieben.',
  'Unverändert: Drucktiefe 5–6 cm, Frequenz 100–120/min, 30:2 bei Trainierten, AED so früh wie möglich.',
  'Langsame, mühsame, agonale oder hechelnde Atmung sowie kurze krampfanfallähnliche Bewegungen zu Beginn können Zeichen eines Kreislaufstillstands sein.'
]

export const BLS_META = meta(Q.ercBls2025, Q.ercSummary2025, Q.rcukBls2025, Q.ercBls2021)

/* ---------------- Übungsdaten ---------------- */

/** GCS: Beobachtung → Bereich und Punktwert */
export const GCS_QUIZ: { id: string; text: string; bereich: 'augen' | 'verbal' | 'motorik'; p: number }[] = [
  { id: 'e3', text: 'Öffnet die Augen erst, als du ihn laut ansprichst.', bereich: 'augen', p: 3 },
  { id: 'e2', text: 'Öffnet die Augen nur auf Druck am Nagelbett.', bereich: 'augen', p: 2 },
  { id: 'v4', text: 'Antwortet in Sätzen, weiß aber nicht, wo sie ist und welcher Tag heute ist.', bereich: 'verbal', p: 4 },
  { id: 'v3', text: 'Sagt einzelne, nicht passende Wörter.', bereich: 'verbal', p: 3 },
  { id: 'v2', text: 'Gibt nur stöhnende, unverständliche Laute von sich.', bereich: 'verbal', p: 2 },
  { id: 'm6', text: 'Hebt auf Aufforderung beide Arme.', bereich: 'motorik', p: 6 },
  { id: 'm5', text: 'Greift beim Schmerzreiz gezielt zur Reizstelle.', bereich: 'motorik', p: 5 },
  { id: 'm4', text: 'Zieht den Arm beim Schmerzreiz weg, ohne die Reizstelle zu finden.', bereich: 'motorik', p: 4 },
  { id: 'm2', text: 'Streckt Arme und Beine auf Schmerzreiz.', bereich: 'motorik', p: 2 }
]

/** NEWS2-Übungsfälle (fiktiv); die Lösung wird mit news2() berechnet. */
export const NEWS2_FAELLE: { id: string; text: string; e: News2Eingabe }[] = [
  { id: 'f1', text: 'Frau A., 54, nach Appendektomie: AF 18, SpO₂ 97 % Raumluft, RR 128/80, Puls 84, wach, 37,2 °C.', e: { af: 18, spo2: 97, skala: 1, sauerstoff: false, sys: 128, puls: 84, bewusstsein: 'A', temp: 37.2 } },
  { id: 'f2', text: 'Herr B., 71, Pneumonie: AF 24, SpO₂ 93 % mit 2 l O₂, RR 108/64, Puls 104, wach, 38,6 °C.', e: { af: 24, spo2: 93, skala: 1, sauerstoff: true, sys: 108, puls: 104, bewusstsein: 'A', temp: 38.6 } },
  { id: 'f3', text: 'Frau C., 82, Harnwegsinfekt: AF 20, SpO₂ 96 % Raumluft, RR 132/78, Puls 88, seit heute neu verwirrt, 37,9 °C.', e: { af: 20, spo2: 96, skala: 1, sauerstoff: false, sys: 132, puls: 88, bewusstsein: 'C', temp: 37.9 } },
  { id: 'f4', text: 'Herr D., 63, Sepsisverdacht: AF 28, SpO₂ 91 % mit 4 l O₂, RR 88/50, Puls 132, reagiert nur auf Ansprache, 39,4 °C.', e: { af: 28, spo2: 91, skala: 1, sauerstoff: true, sys: 88, puls: 132, bewusstsein: 'V', temp: 39.4 } },
  { id: 'f5', text: 'Frau E., 76, COPD mit ärztlich festgelegter Skala 2: AF 22, SpO₂ 90 % mit 1 l O₂, RR 138/82, Puls 96, wach, 37,0 °C.', e: { af: 22, spo2: 90, skala: 2, sauerstoff: true, sys: 138, puls: 96, bewusstsein: 'A', temp: 37.0 } }
]

/** SAMPLER-Zuordnung: Aussage → Index in SAMPLER.schritte (fiktive Antworten) */
export const SAMPLER_QUIZ: { id: string; text: string; k: number }[] = [
  { id: 's', text: 'Mir ist so schwindelig und ich bekomme schlecht Luft.', k: 0 },
  { id: 'a', text: 'Auf Penicillin bekomme ich einen Ausschlag.', k: 1 },
  { id: 'm', text: 'Ich nehme morgens eine Blutverdünnungstablette.', k: 2 },
  { id: 'p', text: 'Vor zwei Jahren hatte ich einen Herzinfarkt.', k: 3 },
  { id: 'l', text: 'Gegessen habe ich zuletzt heute Mittag.', k: 4 },
  { id: 'e', text: 'Ich bin beim Treppensteigen plötzlich zusammengesackt.', k: 5 },
  { id: 'r', text: 'Ich rauche seit 30 Jahren eine Schachtel am Tag.', k: 6 }
]

/** OPQRST-Zuordnung */
export const OPQRST_QUIZ: { id: string; text: string; k: number }[] = [
  { id: 'o', text: 'Es fing ganz plötzlich an, als ich die Einkäufe hochgetragen habe.', k: 0 },
  { id: 'p', text: 'Wenn ich mich hinsetze und ausruhe, wird es etwas besser.', k: 1 },
  { id: 'q', text: 'Es drückt, als ob ein Elefant auf meiner Brust sitzt.', k: 2 },
  { id: 'r', text: 'Es zieht bis in den linken Arm und den Unterkiefer.', k: 3 },
  { id: 's', text: 'Ich würde sagen, eine 8 von 10.', k: 4 },
  { id: 't', text: 'Seit etwa 40 Minuten, ununterbrochen.', k: 5 }
]
