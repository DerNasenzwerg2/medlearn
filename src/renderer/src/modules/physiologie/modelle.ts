// Reine Rechenmodelle der Animationen (ohne DOM, auch in Tests nutzbar). Schematisch, Lehrbuch-Größenordnungen.
import { AP_WERTE as AP, ATEMDRUCK, ATEMMECHANIK, PARTIALDRUCK as PD } from '../../content/physiologie'

const clamp = (x: number, a = 0, b = 1): number => Math.max(a, Math.min(b, x))
const smooth = (x: number): number => { const u = clamp(x); return u * u * (3 - 2 * u) }

/* ---------------- Atemmechanik ---------------- */

const DAUER = ATEMMECHANIK.phasen.map((p) => p.dauer)
export const T_INSP0 = DAUER[0]
export const T_INSP1 = DAUER[0] + DAUER[1]
export const T_EXSP0 = T_INSP1 + DAUER[2]
export const T_ATEM = T_EXSP0 + DAUER[3]
const VT = ATEMDRUCK.zugvolumenMl / 1000

/** Lungenvolumen über der Atemruhelage (l) */
export function atemVolumen(t: number): number {
  const x = ((t % T_ATEM) + T_ATEM) % T_ATEM
  if (x < T_INSP0) return 0
  if (x < T_INSP1) return VT * (1 - Math.cos(Math.PI * (x - T_INSP0) / (T_INSP1 - T_INSP0))) / 2
  if (x < T_EXSP0) return VT
  // passive Ausatmung: Luftstrom setzt rasch ein und klingt dann ab
  const u = (x - T_EXSP0) / (T_ATEM - T_EXSP0)
  const g = (v: number): number => 1 - (1 + 7 * v) * Math.exp(-7 * v)
  return VT * (1 - g(u) / g(1))
}
/** Luftstrom (l/s), positiv = Einatmung */
export const atemFluss = (t: number): number => (atemVolumen(t + 0.01) - atemVolumen(t - 0.01)) / 0.02
const flussSpitzen = (() => { let ein = 0, aus = 0; for (let t = 0; t < T_ATEM; t += 0.005) { const f = atemFluss(t); ein = Math.max(ein, f); aus = Math.max(aus, -f) } return { ein, aus } })()
export const ATEM_FLUSS_MAX = Math.max(flussSpitzen.ein, flussSpitzen.aus)
/** Alveolardruck (cmH₂O): folgt dem Luftstrom, Spitzen ≈ −1 (Inspiration) und ≈ +1 (Exspiration) */
export const alveolardruck = (t: number): number => {
  const f = atemFluss(t)
  return f >= 0 ? (f / flussSpitzen.ein) * ATEMDRUCK.alveolarInspiration : (-f / flussSpitzen.aus) * ATEMDRUCK.alveolarExspiration
}
/** Pleuradruck (cmH₂O) = Alveolardruck − elastischer Rückstelldruck der Lunge (5 → 8 cmH₂O mit dem Volumen) */
export const pleuradruck = (t: number): number =>
  alveolardruck(t) - (-ATEMDRUCK.pleuraRuhe + (ATEMDRUCK.pleuraRuhe - ATEMDRUCK.pleuraInspiration) * atemVolumen(t) / VT)

/* ---------------- Gasaustausch ---------------- */

export interface GasBedingung { membranDick: boolean; belastung: boolean }
/** Zeitkonstanten (s) der Angleichung; gesund ist O₂ nach ≈ 0,25 s ausgeglichen */
const TAU_O2 = 0.06, TAU_CO2 = 0.05
/** pO₂ und pCO₂ (mmHg) im Kapillarblut nach t Sekunden Kontaktzeit */
export function partialdruecke(t: number, b: GasBedingung): { o2: number; co2: number } {
  return {
    o2: PD.alveolarO2 - (PD.alveolarO2 - PD.venoesO2) * Math.exp(-t / (TAU_O2 * (b.membranDick ? 5 : 1))),
    co2: PD.alveolarCO2 + (PD.venoesCO2 - PD.alveolarCO2) * Math.exp(-t / (TAU_CO2 * (b.membranDick ? 2 : 1)))
  }
}
export const kontaktzeit = (b: GasBedingung): number => (b.belastung ? 0.25 : PD.kontaktzeit)

/* ---------------- Aktionspotenzial ---------------- */

/** Zeitfenster (ms) je Phase der Einheit „Aktionspotenzial“ */
export const AP_ZEIT: [number, number][] = [[0, 1], [1, 1.4], [1.4, 1.8], [1.8, 2.6], [2.6, 3.6], [3.6, 6]]
export const AP_ENDE = 6
export const REFRAKTAER = { absolut: [1.4, 2.4] as [number, number], relativ: [2.4, 3.8] as [number, number] }

/** Membranpotenzial (mV) einer Nervenzelle zur Zeit ms */
export function potenzial(ms: number): number {
  if (ms < 1) return AP.ruhe
  if (ms < 1.4) return AP.ruhe + (AP.schwelle - AP.ruhe) * ((ms - 1) / 0.4) ** 1.6
  if (ms < 1.8) return AP.schwelle + (AP.overshoot - AP.schwelle) * Math.sin((Math.PI / 2) * (ms - 1.4) / 0.4)
  if (ms < 2.6) {
    const u = (ms - 1.8) / 0.8
    return AP.overshoot + (AP.ruhe - AP.overshoot) * (u < 0.15 ? 0.06 * (u / 0.15) ** 2 : 0.06 + 0.94 * smooth((u - 0.15) / 0.85))
  }
  if (ms < 3.6) {
    const u = ms - 2.6
    return AP.ruhe + (AP.hyperpolarisation - AP.ruhe) * Math.sin(Math.PI * Math.min(1, u * 1.4) / 2) * (u < 0.7 ? 1 : 1 - smooth((u - 0.7) / 0.3) * 0.4)
  }
  const v0 = AP.ruhe + (AP.hyperpolarisation - AP.ruhe) * 0.6
  return v0 + (AP.ruhe - v0) * smooth((ms - 3.6) / 1.6)
}
