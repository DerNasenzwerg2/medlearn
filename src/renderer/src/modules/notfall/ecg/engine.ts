// Synthetische EKG-Engine (simuliert, Lernzwecke – kein Medizinprodukt).
// Ereignisbasiert: Vorhof- (P/F) und Kammerereignisse (QRS+ST+T) werden fortlaufend und
// deterministisch per Saat erzeugt; das Signal ist eine Summe glatter Teilwellen (Gauß-Kurven).
// Zeiten in Sekunden, Spannung in mV. Rein funktional, ohne DOM – auch in Tests nutzbar.
import type { LeadId, RhythmId, RhythmSpec } from './types'

/* ---------------- Zufall (deterministisch) ---------------- */

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Hash-basiertes Wertrauschen in [-1, 1], glatt interpoliert – unabhängig von der Abfragereihenfolge. */
function hash(i: number, seed: number): number {
  let h = (Math.imul(i | 0, 374761393) + Math.imul(seed | 0, 668265263)) >>> 0
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0
  return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1
}
function valueNoise(x: number, seed: number): number {
  const i = Math.floor(x)
  const f = x - i
  const u = f * f * (3 - 2 * f)
  return hash(i, seed) * (1 - u) + hash(i + 1, seed) * u
}

/* ---------------- Rhythmus-Parameter ---------------- */

/** Standard-Kammerfrequenz je Rhythmus (/min); 0 = keine Kammerkomplexe */
export const DEFAULT_HR: Record<RhythmId, number> = {
  sinus: 72, sinustachykardie: 125, sinusbradykardie: 45,
  vorhofflimmern: 110, vorhofflattern: 150,
  avb1: 68, 'avb2-wenckebach': 60, 'avb2-mobitz': 50, avb3: 36,
  vt: 180, kammerflimmern: 0, asystolie: 0,
  'stemi-inferior': 84, 'stemi-anterior': 92, pea: 64
}

/** Zeitwerte, auf die die Engine die Rhythmen einstellt (für Lerntexte und Tests). */
export const TIMING = {
  pDauer: 0.1,
  pq: { sinus: 0.16, tachy: 0.13, brady: 0.18, avb1: 0.28, mobitz: 0.18 },
  wenckebachPq: [0.16, 0.26, 0.31],
  qrs: { schmal: 0.09, vhf: 0.085, mobitz: 0.1, avb3Ersatz: 0.14, vt: 0.16 },
  flatterVorhof: 300,
  avb3Vorhof: 78
} as const

/** Kammerfrequenz, die die Engine für eine Spezifikation tatsächlich erzeugt (/min, Mittelwert). */
export function ventricularRate(spec: RhythmSpec): number {
  if (spec.id === 'kammerflimmern' || spec.id === 'asystolie') return 0
  if (spec.id === 'pea') return ventricularRate({ ...spec, id: spec.base && spec.base !== 'pea' ? spec.base : 'sinus', hr: spec.hr ?? DEFAULT_HR.pea })
  if (spec.id === 'vorhofflattern') {
    const n = flutterConduction(spec)
    return flutterAtrialRate(spec, n) / n
  }
  return clampHr(spec.hr ?? DEFAULT_HR[spec.id])
}
const clampHr = (hr: number): number => Math.max(15, Math.min(260, hr))
function flutterConduction(spec: RhythmSpec): number { return Math.max(1, Math.min(6, Math.round(spec.conduction ?? 2))) }
function flutterAtrialRate(spec: RhythmSpec, n: number): number {
  return spec.hr ? Math.max(240, Math.min(340, spec.hr * n)) : TIMING.flatterVorhof
}

/* ---------------- Ableitungen ---------------- */

interface LeadTpl {
  p: number; q: number; r: number; s: number; t: number
  /** Skalierung kontinuierlicher Vorhofaktivität (Flimmer-/Flatterwellen) */
  f: number
  /** Skalierung für breite ventrikuläre Komplexe (Vorzeichen = Hauptausschlag) */
  v: number
}
// Typische Amplituden (mV) eines normalen 12-Kanal-EKG mit normaler Herzachse (vereinfacht).
const LEADS: Record<LeadId, LeadTpl> = {
  I: { p: 0.1, q: -0.04, r: 0.75, s: -0.1, t: 0.25, f: 0.4, v: 0.6 },
  II: { p: 0.15, q: -0.05, r: 1.15, s: -0.15, t: 0.32, f: 1, v: 1 },
  III: { p: 0.06, q: -0.03, r: 0.55, s: -0.2, t: 0.12, f: 0.9, v: 0.5 },
  aVR: { p: -0.12, q: 0, r: 0.12, s: -0.85, t: -0.28, f: -0.6, v: -0.8 },
  aVL: { p: 0.04, q: -0.03, r: 0.35, s: -0.25, t: 0.08, f: -0.3, v: -0.3 },
  aVF: { p: 0.11, q: -0.04, r: 0.85, s: -0.17, t: 0.22, f: 0.95, v: 0.75 },
  V1: { p: 0.07, q: 0, r: 0.2, s: -1.0, t: -0.08, f: 0.9, v: -1 },
  V2: { p: 0.08, q: 0, r: 0.45, s: -1.4, t: 0.42, f: 0.6, v: -0.9 },
  V3: { p: 0.08, q: 0, r: 0.85, s: -0.85, t: 0.48, f: 0.4, v: -0.3 },
  V4: { p: 0.08, q: -0.03, r: 1.35, s: -0.5, t: 0.48, f: 0.3, v: 0.5 },
  V5: { p: 0.08, q: -0.08, r: 1.45, s: -0.25, t: 0.38, f: 0.25, v: 0.9 },
  V6: { p: 0.08, q: -0.08, r: 1.1, s: -0.15, t: 0.3, f: 0.2, v: 1 }
}
export const LEAD_ORDER: LeadId[] = ['I', 'II', 'III', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6']

/** ST-Strecken-Verschiebung (mV) am J-Punkt je Ableitung */
function stShift(id: RhythmId, lead: LeadId): number {
  if (id === 'stemi-inferior') {
    return ({ II: 0.2, III: 0.3, aVF: 0.25, I: -0.1, aVL: -0.2, V2: -0.05 } as Partial<Record<LeadId, number>>)[lead] ?? 0
  }
  if (id === 'stemi-anterior') {
    return ({ V1: 0.15, V2: 0.35, V3: 0.35, V4: 0.25, V5: 0.08, I: 0.05, aVL: 0.08, III: -0.08, aVF: -0.05 } as Partial<Record<LeadId, number>>)[lead] ?? 0
  }
  return 0
}

/* ---------------- Ereignisse ---------------- */

export interface AtrialEvent {
  /** Beginn der P-Welle bzw. Flatterwelle */
  t: number
  kind: 'p' | 'f'
  /** wird auf die Kammern übergeleitet */
  conducted: boolean
}
export interface Beat {
  /** QRS-Beginn */
  on: number
  /** QRS-Dauer (s) */
  dur: number
  /** Zeitpunkt der R-Zacke */
  r: number
  /** QT-Zeit (s) ab QRS-Beginn */
  qt: number
  morph: 'normal' | 'ventrikulaer'
  /** Beginn der zugehörigen (übergeleiteten) P-Welle */
  pOn?: number
  /** PQ-Zeit (s), falls übergeleitet */
  pq?: number
}

const sorted = <T extends { t?: number; on?: number }>(arr: T[], key: (x: T) => number, t: number): number => {
  let lo = 0, hi = arr.length
  while (lo < hi) { const m = (lo + hi) >> 1; if (key(arr[m]) < t) lo = m + 1; else hi = m }
  return lo
}

const gauss = (x: number, mu: number, s: number): number => { const d = (x - mu) / s; return Math.exp(-0.5 * d * d) }
const smooth = (a: number, b: number, x: number): number => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u) }
const qtFor = (rr: number): number => Math.max(0.26, Math.min(0.46, 0.4 * Math.sqrt(rr)))

export interface EcgModel {
  readonly spec: RhythmSpec
  /** effektiver Rhythmus (bei PEA der Grundrhythmus) */
  readonly id: RhythmId
  /** Ereignisse mindestens bis t erzeugen */
  ensure(t: number): void
  /** Spannung (mV) zum Zeitpunkt t in der gewählten Ableitung */
  valueAt(t: number, lead?: LeadId): number
  /** Kammerkomplexe mit R-Zacke in [t0, t1) */
  beats(t0: number, t1: number): Beat[]
  /** Vorhofereignisse mit Beginn in [t0, t1) */
  atrial(t0: number, t1: number): AtrialEvent[]
  /** Signal in [t0, t0 + n/fs) abtasten */
  render(t0: number, seconds: number, fs: number, lead?: LeadId): Float32Array
}

/** EKG-Modell für eine Rhythmus-Spezifikation erzeugen (gleiche Saat → gleiche Kurve). */
export function createEcg(spec: RhythmSpec): EcgModel {
  const seed = (spec.seed ?? 1) >>> 0
  const rng = mulberry32(seed * 9973 + 17)
  const id: RhythmId = spec.id === 'pea' ? (spec.base && spec.base !== 'pea' ? spec.base : 'sinus') : spec.id
  const hr = spec.id === 'pea' ? clampHr(spec.hr ?? DEFAULT_HR.pea) : clampHr(spec.hr ?? DEFAULT_HR[id])
  const stId: RhythmId = spec.id

  const atrialEv: AtrialEvent[] = []
  const vent: Beat[] = []
  // Phasen für kontinuierliche Anteile
  const ph = Array.from({ length: 8 }, () => rng() * Math.PI * 2)
  const fr = [4.6 + rng() * 0.6, 5.9 + rng() * 0.8, 7.1 + rng() * 0.9, 3.8 + rng() * 0.6]

  let tGen = -4 - rng() * 0.5   // Beginn vor 0, damit der Streifen mitten im Rhythmus startet
  let lastRR = 60 / Math.max(hr, 30)
  let k = 0                      // Zykluszähler (für Blockbilder)
  // AV-Block III: unabhängiger Kammerzeitgeber
  let tVent = -4 + 0.37 + rng() * 0.3
  const flN = flutterConduction(spec)
  const flAtrial = flutterAtrialRate(spec, flN)
  const flPeriod = 60 / flAtrial
  const flT0 = -4

  const pushBeat = (on: number, dur: number, morph: Beat['morph'], pOn?: number): void => {
    const rr = vent.length ? on - vent[vent.length - 1].on : lastRR
    lastRR = rr > 0.15 ? rr : lastRR
    vent.push({ on, dur, r: on + 0.4 * dur, qt: morph === 'ventrikulaer' ? Math.min(0.42, qtFor(lastRR) + 0.04) : qtFor(lastRR), morph, pOn, pq: pOn !== undefined ? on - pOn : undefined })
  }

  const stepSinusLike = (pq: number, qrs: number, variab: number): void => {
    const base = 60 / hr
    // respiratorische Sinusarrhythmie (ca. 15/min) + kleine Zufallsstreuung
    const rr = base * (1 + variab * Math.sin(2 * Math.PI * tGen / 4 + ph[0]) + variab * 0.4 * (rng() * 2 - 1))
    atrialEv.push({ t: tGen, kind: 'p', conducted: true })
    pushBeat(tGen + pq, qrs, 'normal', tGen)
    tGen += rr
  }

  const step = (): void => {
    switch (id) {
      case 'sinus': case 'stemi-inferior': case 'stemi-anterior':
        stepSinusLike(TIMING.pq.sinus, TIMING.qrs.schmal, 0.035); break
      case 'sinustachykardie': stepSinusLike(TIMING.pq.tachy, TIMING.qrs.schmal, 0.012); break
      case 'sinusbradykardie': stepSinusLike(TIMING.pq.brady, TIMING.qrs.schmal, 0.03); break
      case 'avb1': stepSinusLike(TIMING.pq.avb1, TIMING.qrs.schmal, 0.025); break
      case 'vorhofflimmern': {
        // absolute Arrhythmie: RR gleichverteilt ±45 % um den Mittelwert
        const rr = (60 / hr) * (0.55 + 0.9 * rng())
        pushBeat(tGen, TIMING.qrs.vhf, 'normal')
        tGen += rr
        break
      }
      case 'vorhofflattern': {
        // Flatterwellen sind kontinuierlich; jede n-te wird übergeleitet
        const i = Math.round((tGen - flT0) / flPeriod)
        const fOn = flT0 + i * flPeriod
        for (let j = 0; j < flN; j++) atrialEv.push({ t: fOn + j * flPeriod, kind: 'f', conducted: j === 0 })
        pushBeat(fOn + 0.26, TIMING.qrs.schmal, 'normal', fOn)
        tGen = fOn + flN * flPeriod
        break
      }
      case 'avb2-wenckebach': {
        // 4:3-Periodik: PQ nimmt zu (Zuwachs wird kleiner), dann fällt ein QRS aus
        const pp = 60 / (hr * 4 / 3)
        const pos = k % 4
        if (pos < 3) { atrialEv.push({ t: tGen, kind: 'p', conducted: true }); pushBeat(tGen + TIMING.wenckebachPq[pos], TIMING.qrs.schmal, 'normal', tGen) }
        else atrialEv.push({ t: tGen, kind: 'p', conducted: false })
        tGen += pp * (1 + 0.01 * (rng() * 2 - 1)); k++
        break
      }
      case 'avb2-mobitz': {
        // 3:2-Block: konstante PQ-Zeit, dann plötzlich nicht übergeleitete P-Welle
        const pp = 60 / (hr * 3 / 2)
        const pos = k % 3
        if (pos < 2) { atrialEv.push({ t: tGen, kind: 'p', conducted: true }); pushBeat(tGen + TIMING.pq.mobitz, TIMING.qrs.mobitz, 'normal', tGen) }
        else atrialEv.push({ t: tGen, kind: 'p', conducted: false })
        tGen += pp * (1 + 0.01 * (rng() * 2 - 1)); k++
        break
      }
      case 'avb3': {
        // Vorhöfe im Sinusrhythmus, Kammern unabhängig mit breitem Kammerersatzrhythmus
        const pp = 60 / TIMING.avb3Vorhof
        atrialEv.push({ t: tGen, kind: 'p', conducted: false })
        tGen += pp * (1 + 0.02 * (rng() * 2 - 1))
        while (tVent < tGen) { pushBeat(tVent, TIMING.qrs.avb3Ersatz, 'ventrikulaer'); tVent += (60 / hr) * (1 + 0.01 * (rng() * 2 - 1)) }
        break
      }
      case 'vt': {
        pushBeat(tGen, TIMING.qrs.vt, 'ventrikulaer')
        tGen += (60 / hr) * (1 + 0.008 * (rng() * 2 - 1))
        break
      }
      default:
        tGen += 1 // Kammerflimmern, Asystolie: nur kontinuierliche Anteile
    }
  }

  const ensure = (t: number): void => { while (tGen < t + 2) step() }

  const isVf = id === 'kammerflimmern'
  const isAsys = id === 'asystolie'
  const isAf = id === 'vorhofflimmern'
  const isFlutter = id === 'vorhofflattern'

  const valueAt = (t: number, lead: LeadId = 'II'): number => {
    ensure(t)
    const L = LEADS[lead]
    // Grundlinie: leichtes Rauschen und Atemschwankung
    let v = 0.012 * valueNoise(t * 90, seed) + 0.004 * valueNoise(t * 400, seed + 7)
    v += (isAsys ? 0.035 : 0.02) * Math.sin(2 * Math.PI * 0.22 * t + ph[1]) + (isAsys ? 0.02 * valueNoise(t * 1.3, seed + 3) : 0)

    if (isVf) {
      // grobes Kammerflimmern: unregelmäßige Wellen 4–8 Hz mit schwankender Amplitude
      const amp = 0.32 + 0.2 * valueNoise(t * 0.9, seed + 11) + 0.08 * Math.sin(t * 1.7 + ph[2])
      const w = Math.sin(2 * Math.PI * fr[0] * t + ph[3] + 1.6 * valueNoise(t * 1.1, seed + 5))
        + 0.6 * Math.sin(2 * Math.PI * fr[1] * t + ph[4]) + 0.35 * Math.sin(2 * Math.PI * fr[2] * t + ph[5] + 2 * valueNoise(t * 0.7, seed + 9))
      return v + Math.sign(L.v || 1) * Math.max(0.4, Math.abs(L.v)) * amp * w * 0.75
    }
    if (isAf) {
      // Flimmerwellen 350–600/min, niedrige Amplitude, unregelmäßig
      const a = 0.045 * (0.7 + 0.3 * Math.sin(0.8 * t + ph[6]))
      v += L.f * a * (Math.sin(2 * Math.PI * fr[1] * t + ph[2] + 1.2 * valueNoise(t * 2, seed + 13)) + 0.6 * Math.sin(2 * Math.PI * fr[2] * 1.1 * t + ph[3]))
    }
    if (isFlutter) {
      // Sägezahn: langsam abfallend, rasch wieder ansteigend (in II/III/aVF negativ)
      const x = ((t - flT0) / flPeriod) % 1
      const xs = x < 0 ? x + 1 : x
      const saw = xs < 0.72 ? xs / 0.72 : 1 - (xs - 0.72) / 0.28
      v += -L.f * 0.2 * (saw - 0.45)
    }
    // P-Wellen
    if (!isFlutter && atrialEv.length) {
      for (let i = Math.max(0, sorted(atrialEv, (a) => a.t, t - 0.2)); i < atrialEv.length && atrialEv[i].t <= t; i++) {
        const a = atrialEv[i]
        if (lead === 'V1') v += 0.06 * gauss(t, a.t + 0.035, 0.016) - 0.05 * gauss(t, a.t + 0.075, 0.016)
        else v += L.p * gauss(t, a.t + TIMING.pDauer / 2, 0.021)
      }
    }
    // Kammerkomplexe
    const st = stShift(stId, lead)
    for (let i = Math.max(0, sorted(vent, (b) => b.on, t - 0.7)); i < vent.length && vent[i].on <= t + 0.05; i++) {
      const b = vent[i]
      const d = b.dur
      if (b.morph === 'normal') {
        v += L.q * gauss(t, b.on + 0.12 * d, 0.05 * d)
        v += L.r * gauss(t, b.on + 0.4 * d, 0.1 * d)
        v += L.s * gauss(t, b.on + 0.72 * d, 0.08 * d)
        const tp = b.on + b.qt - 0.1
        const tAmp = L.t + (st > 0 ? 0.6 * st : 0)
        v += tAmp * (t < tp ? gauss(t, tp, 0.055) : gauss(t, tp, 0.036))
        if (st !== 0) {
          const j = b.on + d
          v += st * smooth(j - 0.012, j + 0.02, t) * (1 - smooth(tp - 0.02, tp + 0.09, t))
        }
      } else {
        // breiter, monomorpher Komplex mit diskordanter Repolarisation
        const s = L.v
        v += s * 1.25 * gauss(t, b.on + 0.38 * d, 0.15 * d)
        v += -s * 0.45 * gauss(t, b.on + 0.78 * d, 0.1 * d)
        const tp = b.on + b.qt - 0.11
        v += -s * 0.42 * (t < tp ? gauss(t, tp, 0.06) : gauss(t, tp, 0.045))
      }
    }
    return v
  }

  return {
    spec,
    id,
    ensure,
    valueAt,
    beats(t0, t1) {
      ensure(t1)
      const out: Beat[] = []
      for (let i = sorted(vent, (b) => b.r, t0); i < vent.length && vent[i].r < t1; i++) out.push(vent[i])
      return out
    },
    atrial(t0, t1) {
      ensure(t1)
      const out: AtrialEvent[] = []
      for (let i = sorted(atrialEv, (a) => a.t, t0); i < atrialEv.length && atrialEv[i].t < t1; i++) out.push(atrialEv[i])
      return out
    },
    render(t0, seconds, fs, lead = 'II') {
      const n = Math.round(seconds * fs)
      ensure(t0 + seconds)
      const out = new Float32Array(n)
      for (let i = 0; i < n; i++) out[i] = valueAt(t0 + i / fs, lead)
      return out
    }
  }
}

/* ---------------- Auswertung (für Trainer und Tests) ---------------- */

/** R-Zacken-Erkennung auf einem Signal (vereinfachter Pan-Tompkins: Steilheit², gleitendes Fenster, Refraktärzeit). */
export function detectR(sig: Float32Array, fs: number): number[] {
  const n = sig.length
  const e = new Float32Array(n)
  for (let i = 1; i < n - 1; i++) { const d = (sig[i + 1] - sig[i - 1]) * fs / 2; e[i] = d * d }
  const w = Math.max(1, Math.round(0.06 * fs))
  const m = new Float32Array(n)
  let acc = 0
  for (let i = 0; i < n; i++) { acc += e[i]; if (i >= w) acc -= e[i - w]; m[i] = acc / w }
  let max = 0
  for (let i = 0; i < n; i++) if (m[i] > max) max = m[i]
  const thr = 0.25 * max
  const refr = Math.round(0.22 * fs)
  const peaks: number[] = []
  let i = 0
  while (i < n) {
    if (m[i] > thr) {
      let j = i
      while (j < n && m[j] > thr) j++
      // R = Betragsmaximum im Bereich (inkl. Fensterverzug)
      let best = i, bv = -Infinity
      for (let k = Math.max(0, i - w); k < Math.min(n, j); k++) if (Math.abs(sig[k]) > bv) { bv = Math.abs(sig[k]); best = k }
      if (!peaks.length || best - peaks[peaks.length - 1] > refr) peaks.push(best)
      i = j + 1
    } else i++
  }
  return peaks.map((p) => p / fs)
}

/** Kennwerte eines Streifens aus den Ereignissen (Sollwerte für die Befundung). */
export interface StripFacts {
  /** Kammerkomplexe im Streifen × (60 / Sekunden) */
  rateCount: number
  /** aus mittlerem RR-Abstand (/min) */
  rateRR: number | null
  /** Variationskoeffizient der RR-Abstände */
  rrCv: number | null
  beats: Beat[]
  atrial: AtrialEvent[]
}
export function stripFacts(model: EcgModel, t0: number, seconds: number): StripFacts {
  const beats = model.beats(t0, t0 + seconds)
  const atrial = model.atrial(t0, t0 + seconds)
  const rr = beats.slice(1).map((b, i) => b.r - beats[i].r)
  const mean = rr.length ? rr.reduce((a, b) => a + b, 0) / rr.length : 0
  const sd = rr.length ? Math.sqrt(rr.reduce((a, b) => a + (b - mean) ** 2, 0) / rr.length) : 0
  return {
    rateCount: beats.length * (60 / seconds),
    rateRR: rr.length ? 60 / mean : null,
    rrCv: rr.length ? sd / mean : null,
    beats,
    atrial
  }
}
