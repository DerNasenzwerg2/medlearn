// Aufgaben für den EKG-Befundungstrainer (rein funktional, testbar).
import { createEcg, mulberry32, stripFacts, type EcgModel, type StripFacts } from '../ecg/engine'
import type { RhythmId, RhythmSpec, Vitals } from '../ecg/types'
import { RHYTHMEN, TRAINER_RHYTHMEN } from '../../../content/notfall/rhythmen'

/** plausible Frequenzbereiche für Übungsstreifen (Kammerfrequenz /min) */
const BEREICH: Partial<Record<RhythmId, [number, number]>> = {
  sinus: [62, 94], sinustachykardie: [106, 148], sinusbradykardie: [38, 54],
  vorhofflimmern: [78, 150], avb1: [56, 88], 'avb2-wenckebach': [50, 70], 'avb2-mobitz': [40, 56],
  avb3: [30, 42], vt: [150, 220]
}

export const STREIFEN_SEKUNDEN = 10

export interface Aufgabe { id: RhythmId; spec: RhythmSpec }

export function aufgabeFuer(id: RhythmId, seed: number): Aufgabe {
  const r = mulberry32(seed)
  if (id === 'vorhofflattern') {
    const n = r() < 0.6 ? 2 : r() < 0.5 ? 3 : 4
    return { id, spec: { id, conduction: n, seed } }
  }
  const b = BEREICH[id]
  const hr = b ? Math.round(b[0] + r() * (b[1] - b[0])) : undefined
  return { id, spec: { id, hr, seed } }
}

/** Zufällige Aufgabe, möglichst nicht derselbe Rhythmus wie zuvor */
export function neueAufgabe(seed: number, vorher?: RhythmId, pool: RhythmId[] = TRAINER_RHYTHMEN): Aufgabe {
  const r = mulberry32(seed ^ 0x5bd1e995)
  const kandidaten = pool.length > 1 && vorher ? pool.filter((x) => x !== vorher) : pool
  return aufgabeFuer(kandidaten[Math.floor(r() * kandidaten.length)], seed)
}

/** Serie für den Prüfungsmodus: jeder Rhythmus höchstens einmal */
export function pruefungsSerie(seed: number, n = 10): Aufgabe[] {
  const r = mulberry32(seed)
  const pool = [...TRAINER_RHYTHMEN]
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]] }
  return pool.slice(0, Math.min(n, pool.length)).map((id, i) => aufgabeFuer(id, (seed + i * 7919) >>> 0))
}

export interface Soll {
  model: EcgModel
  facts: StripFacts
  /** Sollfrequenz (/min), null = keine Kammerkomplexe */
  frequenz: number | null
  /** akzeptierter Bereich */
  min: number
  max: number
}

export function sollwerte(a: Aufgabe, seconds = STREIFEN_SEKUNDEN): Soll {
  const model = createEcg(a.spec)
  const facts = stripFacts(model, 0, seconds)
  if (RHYTHMEN[a.id].befund.qrs === 'keine' || facts.beats.length < 2) return { model, facts, frequenz: null, min: 0, max: 0 }
  const regel = RHYTHMEN[a.id].befund.regel === 'regelmaessig'
  const f = regel ? facts.rateRR! : (facts.rateRR! + facts.rateCount) / 2
  // Toleranz: Schätzmethoden (300er-Regel, Zählen über 10 s) sind ungenau
  const tol = Math.max(10, f * (regel ? 0.12 : 0.2))
  return { model, facts, frequenz: Math.round(f), min: Math.floor(f - tol), max: Math.ceil(f + tol) }
}

export function frequenzRichtig(eingabe: number | 'keine' | null, s: Soll): boolean {
  if (s.frequenz === null) return eingabe === 'keine'
  return typeof eingabe === 'number' && eingabe >= s.min && eingabe <= s.max
}

/** Vitalwerte, die zu einem Rhythmus am Monitor plausibel passen (Übung „Rhythmus am Monitor erkennen“). */
export function vitalsFuer(a: Aufgabe): Vitals {
  const id = a.id
  const hr = id === 'kammerflimmern' || id === 'asystolie' ? null : sollHr(a)
  const base: Vitals = { rhythm: a.spec, hr, spo2: 96, rr: 16, nibp: { sys: 124, dia: 76 }, temp: 36.8, etco2: 38, pulse: true }
  switch (id) {
    case 'kammerflimmern': case 'asystolie': case 'pea':
      return { ...base, hr: id === 'pea' ? hr : null, spo2: null, rr: 0, nibp: null, etco2: null, pulse: false }
    case 'vt': return { ...base, spo2: 91, rr: 26, nibp: { sys: 82, dia: 50 }, etco2: 30 }
    case 'avb3': return { ...base, spo2: 94, rr: 20, nibp: { sys: 88, dia: 52 }, etco2: 33 }
    case 'avb2-mobitz': return { ...base, nibp: { sys: 102, dia: 60 } }
    case 'sinusbradykardie': return { ...base, nibp: { sys: 108, dia: 64 } }
    case 'sinustachykardie': return { ...base, rr: 22, nibp: { sys: 104, dia: 62 }, temp: 38.6 }
    case 'vorhofflimmern': return { ...base, nibp: { sys: 132, dia: 84 } }
    case 'vorhofflattern': return { ...base, nibp: { sys: 112, dia: 70 } }
    default: return base
  }
}
function sollHr(a: Aufgabe): number {
  const s = sollwerte(a, 30)
  return s.frequenz ?? 0
}
