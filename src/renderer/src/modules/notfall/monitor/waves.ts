// Pulsoxymetrie- (Pleth) und Kapnografiekurven, synchron zur EKG-Engine (simuliert).
import type { EcgModel } from '../ecg/engine'
import type { RhythmId, Vitals } from '../ecg/types'

/** Rhythmen ohne Auswurf: keine Pulskurve, unabhängig von vitals.pulse */
export const OHNE_AUSWURF: RhythmId[] = ['kammerflimmern', 'asystolie', 'pea']

export function hasPulse(v: Vitals): boolean {
  return v.pulse && !OHNE_AUSWURF.includes(v.rhythm.id)
}

const g = (x: number, mu: number, s: number): number => { const d = (x - mu) / s; return Math.exp(-0.5 * d * d) }

/** Form einer Pulswelle (0..~1), x = Zeit seit Beginn der Pulswelle in s */
function pulseShape(x: number): number {
  if (x < 0 || x > 0.9) return 0
  // steiler Anstieg, Gipfel, Inzisur, dikroter Gipfel, Abfall
  const sys = x < 0.11 ? g(x, 0.11, 0.045) : g(x, 0.11, 0.11)
  return sys + 0.28 * g(x, 0.36, 0.06) - 0.06 * g(x, 0.29, 0.025)
}

/** Pleth-Signal (normiert 0..1) – Pulswelle ca. 200 ms nach der R-Zacke */
export function plethAt(model: EcgModel, t: number, pulse: boolean, amplitude = 1): number {
  if (!pulse) return 0.02 * Math.sin(t * 2.1) + 0.01 * Math.sin(t * 7.3)
  let v = 0
  for (const b of model.beats(t - 1.2, t)) v += pulseShape(t - b.r - 0.2)
  // leichte Atemmodulation
  return amplitude * v * (0.92 + 0.08 * Math.sin(2 * Math.PI * 0.23 * t))
}

/** Kapnografie (mmHg): Plateau während der Ausatmung, Nulllinie bei Einatmung */
export function capnoAt(t: number, rr: number | null, etco2: number | null): number {
  if (!etco2 || !rr || rr <= 0) return 0
  const period = 60 / Math.max(4, Math.min(60, rr))
  const ph = ((t % period) + period) % period / period
  const up = 0.07, plateauEnd = 0.55, down = 0.06
  if (ph < up) { const u = ph / up; return etco2 * 0.9 * u * u * (3 - 2 * u) }
  if (ph < plateauEnd) return etco2 * (0.9 + 0.1 * (ph - up) / (plateauEnd - up))
  if (ph < plateauEnd + down) { const u = 1 - (ph - plateauEnd) / down; return etco2 * u * u * (3 - 2 * u) }
  return 0
}

/* ---------------- Alarme ---------------- */

export interface Alarm { key: 'hr' | 'spo2' | 'rr' | 'nibp' | 'temp' | 'etco2' | 'rhythm'; text: string; prio: 'hoch' | 'mittel' }

/** Vereinfachte Standard-Alarmgrenzen für Erwachsene (Einrichtungen legen eigene Grenzen fest). */
export const GRENZEN = {
  hr: [50, 120], spo2: [90, 100], rr: [8, 25], sys: [90, 180], map: [65, 120], temp: [35.5, 38.5], etco2: [30, 50]
} as const

export const mad = (sys: number, dia: number): number => Math.round(dia + (sys - dia) / 3)

export function alarmsFor(v: Vitals): Alarm[] {
  const a: Alarm[] = []
  const id = v.rhythm.id
  if (id === 'kammerflimmern') a.push({ key: 'rhythm', text: 'Kammerflimmern', prio: 'hoch' })
  else if (id === 'asystolie') a.push({ key: 'rhythm', text: 'Asystolie', prio: 'hoch' })
  else if (id === 'vt') a.push({ key: 'rhythm', text: 'Ventrikuläre Tachykardie', prio: 'hoch' })
  else if (id === 'pea' || !v.pulse) a.push({ key: 'spo2', text: 'SpO₂ – kein Puls erkennbar', prio: 'hoch' })
  if (v.hr !== null && id !== 'vt') {
    if (v.hr < GRENZEN.hr[0]) a.push({ key: 'hr', text: `HF niedrig ${v.hr}`, prio: v.hr < 40 ? 'hoch' : 'mittel' })
    if (v.hr > GRENZEN.hr[1]) a.push({ key: 'hr', text: `HF hoch ${v.hr}`, prio: v.hr > 150 ? 'hoch' : 'mittel' })
  }
  if (v.spo2 !== null && v.spo2 < GRENZEN.spo2[0]) a.push({ key: 'spo2', text: `SpO₂ niedrig ${v.spo2}`, prio: v.spo2 < 85 ? 'hoch' : 'mittel' })
  if (v.rr !== null) {
    if (v.rr < GRENZEN.rr[0]) a.push({ key: 'rr', text: v.rr === 0 ? 'Apnoe' : `AF niedrig ${v.rr}`, prio: 'hoch' })
    else if (v.rr > GRENZEN.rr[1]) a.push({ key: 'rr', text: `AF hoch ${v.rr}`, prio: 'mittel' })
  }
  if (v.nibp) {
    const m = mad(v.nibp.sys, v.nibp.dia)
    if (v.nibp.sys < GRENZEN.sys[0] || m < GRENZEN.map[0]) a.push({ key: 'nibp', text: `NIBP niedrig ${v.nibp.sys}/${v.nibp.dia}`, prio: v.nibp.sys < 80 ? 'hoch' : 'mittel' })
    else if (v.nibp.sys > GRENZEN.sys[1]) a.push({ key: 'nibp', text: `NIBP hoch ${v.nibp.sys}/${v.nibp.dia}`, prio: 'mittel' })
  }
  if (v.temp !== null && (v.temp < GRENZEN.temp[0] || v.temp > GRENZEN.temp[1])) a.push({ key: 'temp', text: `Temp ${v.temp.toFixed(1).replace('.', ',')} °C`, prio: 'mittel' })
  if (v.etco2 !== null && v.rr !== 0 && (v.etco2 < GRENZEN.etco2[0] || v.etco2 > GRENZEN.etco2[1])) a.push({ key: 'etco2', text: `etCO₂ ${v.etco2 < GRENZEN.etco2[0] ? 'niedrig' : 'hoch'} ${v.etco2}`, prio: 'mittel' })
  return a.sort((x, y) => (x.prio === y.prio ? 0 : x.prio === 'hoch' ? -1 : 1))
}
