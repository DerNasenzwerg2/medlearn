// Herzzyklus-Modell (schematisch, Lernzwecke): Zeitpunkte der Klappenereignisse, Druck- und Volumenkurven
// der linken Herzhälfte, gekoppelt an das EKG der Notfall-EKG-Engine (wird nur gelesen, nicht verändert).
// Zeiten in Sekunden relativ zum Beginn der P-Welle; ein Fenster entspricht genau einem RR-Intervall.
import { createEcg } from '../../notfall/ecg/engine'
import type { RhythmId } from '../../notfall/ecg/types'

export const HF_MIN = 40
export const HF_MAX = 120

/** Lehrbuch-Größenordnungen (Erwachsene in Ruhe) */
export const WERTE = {
  esv: 50,          // endsystolisches Volumen (ml)
  edvRef: 120,      // enddiastolisches Volumen bei normaler Frequenz (ml)
  aortaDia: 80,     // Aortendruck bei Öffnung der Aortenklappe (mmHg)
  aortaSys: 120,    // Spitzendruck (mmHg)
  aortaEnde: 100,   // Druck am Ende der Austreibung (mmHg)
  edp: 8,           // enddiastolischer Kammerdruck (mmHg)
  vSpitze: 10,      // v-Welle im linken Vorhof (mmHg)
  anspannung: 0.05  // Dauer der Anspannungsphase (s)
} as const

export type HerzPhaseId = 'vorhofsystole' | 'anspannung' | 'austreibung' | 'entspannung' | 'schnelle-fuellung' | 'diastase'
export const PHASEN_REIHENFOLGE: HerzPhaseId[] = ['vorhofsystole', 'anspannung', 'austreibung', 'entspannung', 'schnelle-fuellung', 'diastase']

export interface Spanne { id: HerzPhaseId; start: number; ende: number }

export interface Zyklus {
  hf: number
  rhythmus: RhythmId
  rr: number
  /** EKG-Zeitpunkte */
  pOn: number; qrsOn: number; qrsDauer: number; rZacke: number; tGipfel: number; tEnde: number
  /** Klappenereignisse */
  mitralSchluss: number; aortenOeffnung: number; aortenSchluss: number; mitralOeffnung: number; schnellEnde: number
  phasen: Spanne[]
  systole: number
  diastole: number
  /** EKG-Abtastung (Ableitung II) über das Fenster */
  ekg: Float32Array
  fs: number
  /** Volumina (ml) */
  edv: number
  esv: number
  /** Füllungsbeiträge */
  fuellung: { schnell: number; langsam: number; vorhof: number }
}

const clamp = (x: number, a: number, b: number): number => Math.max(a, Math.min(b, x))
const smooth = (x: number): number => { const u = clamp(x, 0, 1); return u * u * (3 - 2 * u) }
/** Profil 0→1 mit Fluss 0 am Anfang und Ende, Maximum bei 1/3 (Austreibung, Vorhofkontraktion) */
const beta = (x: number): number => { const u = clamp(x, 0, 1); return 1 - (1 - u) ** 3 * (1 + 3 * u) }
/** Gamma-Profil 0→1 mit Fluss 0 am Anfang, Maximum bei s = tau (schnelle Füllung) */
const gamma = (s: number, tau: number): number => (s <= 0 ? 0 : 1 - (1 + s / tau) * Math.exp(-s / tau))
const gauss = (x: number, mu: number, sd: number): number => Math.exp(-0.5 * ((x - mu) / sd) ** 2)

export function rhythmusFuer(hf: number): RhythmId {
  return hf < 60 ? 'sinusbradykardie' : hf > 100 ? 'sinustachykardie' : 'sinus'
}

const cache = new Map<number, Zyklus>()
const SV0 = WERTE.edvRef - WERTE.esv
/** Anteile am Schlagvolumen bei normaler Frequenz: schnelle Füllung, langsame Füllung, Vorhofkontraktion */
const SCHNELL_ANTEIL = 0.65, LANGSAM_ANTEIL = 0.15, VORHOF_ANTEIL = 0.2

/** passiv eingeströmtes Volumen (ml) s Sekunden nach Mitralöffnung */
function passiveFuellung(s: number): { schnell: number; langsam: number } {
  const schnell = SCHNELL_ANTEIL * SV0 * Math.min(1, gamma(s, 0.035) / gamma(0.4, 0.035))
  const langsam = LANGSAM_ANTEIL * SV0 * clamp((s - 0.12) / 0.3, 0, 1)
  return { schnell, langsam }
}

/** Zyklus für eine Herzfrequenz (/min) berechnen; deterministisch. */
export function zyklus(hfIn: number): Zyklus {
  const hf = Math.round(clamp(hfIn, HF_MIN, HF_MAX))
  const c = cache.get(hf)
  if (c) return c
  const rr = 60 / hf
  const rhythmus = rhythmusFuer(hf)
  const ecg = createEcg({ id: rhythmus, hr: hf, seed: 3 })
  // Schlag wählen, dessen Folgeschlag nicht früher kommt als das nominelle RR (keine Fremd-P-Welle im Fenster)
  const beats = ecg.beats(4, 120)
  let b = beats[0]
  for (let i = 1; i < beats.length - 1; i++) {
    const cur = beats[i], next = beats[i + 1], prev = beats[i - 1]
    if (cur.pOn === undefined || next.pOn === undefined || prev.pOn === undefined) continue
    if (next.pOn - cur.pOn >= rr * 0.999 && cur.pOn - prev.pOn >= rr * 0.97) { b = cur; break }
  }
  const p0 = b.pOn ?? b.on - 0.16
  const fs = 500
  const ekg = ecg.render(p0, rr, fs, 'II')
  const qrsOn = b.on - p0
  const qrsDauer = b.dur
  const rZacke = b.r - p0
  // T-Gipfel aus dem Signal bestimmen (robust gegenüber Engine-Details)
  let tGipfel = qrsOn + b.qt - 0.1, best = -Infinity
  for (let i = Math.round((qrsOn + qrsDauer + 0.05) * fs); i < Math.min(ekg.length, Math.round((qrsOn + b.qt) * fs)); i++) {
    if (ekg[i] > best) { best = ekg[i]; tGipfel = i / fs }
  }
  const tEnde = qrsOn + b.qt

  const mitralSchluss = qrsOn + 0.04
  const aortenOeffnung = mitralSchluss + WERTE.anspannung
  const aortenSchluss = tEnde
  const ivr = 0.08 - 0.02 * clamp((hf - 72) / 48, 0, 1)
  const mitralOeffnung = aortenSchluss + ivr
  const rest = rr - mitralOeffnung
  const schnellEnde = mitralOeffnung + Math.min(0.12, rest * 0.6)

  const phasen: Spanne[] = [
    { id: 'vorhofsystole', start: 0, ende: mitralSchluss },
    { id: 'anspannung', start: mitralSchluss, ende: aortenOeffnung },
    { id: 'austreibung', start: aortenOeffnung, ende: aortenSchluss },
    { id: 'entspannung', start: aortenSchluss, ende: mitralOeffnung },
    { id: 'schnelle-fuellung', start: mitralOeffnung, ende: schnellEnde },
    { id: 'diastase', start: schnellEnde, ende: rr }
  ]

  // Passive Füllung läuft ab Mitralöffnung bis zum Mitralschluss des nächsten Zyklus (also auch während der
  // Vorhofkontraktion); dazu kommt der Vorhofbeitrag. Bei kurzer Diastole fehlt v. a. die langsame Füllung.
  const sv0 = WERTE.edvRef - WERTE.esv
  const dauerPassiv = rr - mitralOeffnung + mitralSchluss
  const fSchnell = passiveFuellung(dauerPassiv).schnell
  const fLangsam = passiveFuellung(dauerPassiv).langsam
  const fVorhof = VORHOF_ANTEIL * sv0
  const edv = WERTE.esv + fSchnell + fLangsam + fVorhof

  const z: Zyklus = {
    hf, rhythmus, rr, pOn: 0, qrsOn, qrsDauer, rZacke, tGipfel, tEnde,
    mitralSchluss, aortenOeffnung, aortenSchluss, mitralOeffnung, schnellEnde, phasen,
    systole: aortenSchluss - mitralSchluss, diastole: rr - (aortenSchluss - mitralSchluss),
    ekg, fs, edv, esv: WERTE.esv,
    fuellung: { schnell: fSchnell, langsam: fLangsam, vorhof: fVorhof }
  }
  cache.set(hf, z)
  return z
}

/** Zeit in das Fenster [0, rr) falten */
export const falte = (z: Zyklus, t: number): number => ((t % z.rr) + z.rr) % z.rr

/** Phase zum Zeitpunkt t */
export function phaseBei(z: Zyklus, t: number): Spanne {
  const x = falte(z, t)
  return z.phasen.find((p) => x >= p.start && x < p.ende) ?? z.phasen[z.phasen.length - 1]
}

/* ---------------- Volumen ---------------- */

/** Volumen der linken Kammer (ml) */
export function volumen(z: Zyklus, t: number): number {
  const x = falte(z, t)
  const { esv, edv, fuellung: f } = z
  if (x >= z.mitralSchluss && x < z.aortenOeffnung) return edv
  if (x >= z.aortenOeffnung && x < z.aortenSchluss) return edv - (edv - esv) * beta((x - z.aortenOeffnung) / (z.aortenSchluss - z.aortenOeffnung))
  if (x >= z.aortenSchluss && x < z.mitralOeffnung) return esv
  // Mitralklappe offen: passive Füllung (+ Vorhofbeitrag während der Vorhofkontraktion)
  const s = x >= z.mitralOeffnung ? x - z.mitralOeffnung : x + z.rr - z.mitralOeffnung
  const p = passiveFuellung(s)
  const vorhof = x < z.mitralSchluss ? f.vorhof * beta((x - 0.04) / (z.mitralSchluss - 0.01 - 0.04)) : 0
  return esv + p.schnell + p.langsam + vorhof
}

/** Volumenstrom (ml/s), numerisch */
export function fluss(z: Zyklus, t: number): number {
  const h = 0.002
  return (volumen(z, t + h) - volumen(z, t - h)) / (2 * h)
}

/* ---------------- Drücke (mmHg) ---------------- */

/** passiver Kammerdruck aus dem Volumen (Dehnungskurve, nichtlinear) */
const passiv = (v: number, edv: number = WERTE.edvRef): number => {
  const f = Math.max(0, (v - WERTE.esv) / (edv - WERTE.esv))
  return 2 + (WERTE.edp - 2) * f * f
}

/** Restspannung der Kammer nach Öffnen der Mitralklappe (aktive Relaxation klingt ab) */
function rest(z: Zyklus, x: number): number {
  const s = x >= z.mitralOeffnung ? x - z.mitralOeffnung : x + z.rr - z.mitralOeffnung
  return (WERTE.vSpitze - passiv(WERTE.esv)) * Math.exp(-s / 0.03)
}

const aortaAustreibung = (u: number): number => {
  const s = u < 0.35 ? Math.sin((Math.PI / 2) * (u / 0.35)) : 1 - 0.5 * smooth((u - 0.35) / 0.65)
  return WERTE.aortaDia + (WERTE.aortaSys - WERTE.aortaDia) * s
}

/** Linke Kammer */
export function druckLV(z: Zyklus, t: number): number {
  const x = falte(z, t)
  if (x < z.mitralSchluss) return passiv(volumen(z, x), z.edv) + rest(z, x)
  if (x < z.aortenOeffnung) {
    const u = (x - z.mitralSchluss) / (z.aortenOeffnung - z.mitralSchluss)
    const p0 = passiv(z.edv, z.edv) + rest(z, z.mitralSchluss - 1e-9)
    return p0 + (WERTE.aortaDia - p0) * (u * u * 0.6 + u * 0.4)
  }
  if (x < z.aortenSchluss) {
    const u = (x - z.aortenOeffnung) / (z.aortenSchluss - z.aortenOeffnung)
    return aortaAustreibung(u) + 4 * Math.sin(Math.PI * u)
  }
  if (x < z.mitralOeffnung) {
    const u = (x - z.aortenSchluss) / (z.mitralOeffnung - z.aortenSchluss)
    const k = 3
    return WERTE.vSpitze + (WERTE.aortaEnde - WERTE.vSpitze) * (Math.exp(-k * u) - Math.exp(-k)) / (1 - Math.exp(-k))
  }
  return passiv(volumen(z, x), z.edv) + rest(z, x)
}

/** Aorta */
export function druckAorta(z: Zyklus, t: number): number {
  const x = falte(z, t)
  if (x >= z.aortenOeffnung && x < z.aortenSchluss) return aortaAustreibung((x - z.aortenOeffnung) / (z.aortenSchluss - z.aortenOeffnung))
  // Diastole der Aorta: Windkessel-Abfall bis zur nächsten Öffnung, mit Inzisur am Klappenschluss
  const S = z.rr - (z.aortenSchluss - z.aortenOeffnung)
  const s = x >= z.aortenSchluss ? x - z.aortenSchluss : x + z.rr - z.aortenSchluss
  const tau = 0.45
  const abfall = (Math.exp(-s / tau) - Math.exp(-S / tau)) / (1 - Math.exp(-S / tau))
  const inzisur = -5 * (s / 0.012) * Math.exp(1 - s / 0.012)
  const dikrot = 3 * (s / 0.045) * Math.exp(1 - s / 0.045)
  return WERTE.aortaDia + (WERTE.aortaEnde - WERTE.aortaDia) * abfall + inzisur + dikrot
}

/** Linker Vorhof */
export function druckLA(z: Zyklus, t: number): number {
  const x = falte(z, t)
  const offen = x >= z.mitralOeffnung || x < z.mitralSchluss
  if (offen) {
    // Vorhof liegt knapp über der Kammer; Gradient proportional zum Einstrom
    return druckLV(z, x) + Math.max(0, fluss(z, x)) / 110
  }
  // Mitralklappe zu: c-Welle, x-Abfall, v-Welle bis zur Öffnung
  const p0 = druckLV(z, z.mitralSchluss - 1e-6) + Math.max(0, fluss(z, z.mitralSchluss - 1e-6)) / 110
  const xTief = z.aortenOeffnung + 0.3 * (z.aortenSchluss - z.aortenOeffnung)
  const c = 1.5 * gauss(x, z.mitralSchluss + 0.015, 0.01)
  if (x < xTief) return p0 + (4 - p0) * smooth((x - z.mitralSchluss) / (xTief - z.mitralSchluss)) + c
  return 4 + (WERTE.vSpitze - 4) * smooth((x - xTief) / (z.mitralOeffnung - xTief)) ** 0.9 + c
}

/** Füllgrad der Vorhöfe 0…1 (für die Herzdarstellung): Reservoir füllt sich bei geschlossener Klappe, entleert sich danach */
export function vorhofFuellung(z: Zyklus, t: number): number {
  const x = falte(z, t)
  if (x >= z.mitralSchluss && x < z.mitralOeffnung) return smooth((x - z.mitralSchluss) / (z.mitralOeffnung - z.mitralSchluss))
  const s = x >= z.mitralOeffnung ? x - z.mitralOeffnung : x + z.rr - z.mitralOeffnung
  const p = passiveFuellung(s)
  const passiv = 1 - 0.55 * (p.schnell + p.langsam) / Math.max(1, z.fuellung.schnell + z.fuellung.langsam)
  const vorhof = x < z.mitralSchluss ? beta((x - 0.04) / (z.mitralSchluss - 0.01 - 0.04)) : 0
  return clamp(passiv * (1 - vorhof), 0, 1)
}

/** EKG-Wert (mV) im Fenster */
export function ekgBei(z: Zyklus, t: number): number {
  const i = Math.floor(falte(z, t) * z.fs)
  return z.ekg[Math.min(z.ekg.length - 1, Math.max(0, i))]
}

/** Erregungszustand: Vorhöfe bzw. Kammern depolarisiert (0…1) – für die farbliche Markierung im Herz */
export function erregung(z: Zyklus, t: number): { vorhof: number; kammer: number } {
  const x = falte(z, t)
  const vorhof = x < 0.1 ? smooth(x / 0.05) : 1 - smooth((x - 0.1) / Math.max(0.02, z.qrsOn + 0.05 - 0.1))
  const kammer = x < z.qrsOn ? 0 : x < z.qrsOn + z.qrsDauer ? smooth((x - z.qrsOn) / z.qrsDauer) : 1 - smooth((x - z.tGipfel) / Math.max(0.02, z.tEnde - z.tGipfel))
  return { vorhof: clamp(vorhof, 0, 1), kammer: clamp(kammer, 0, 1) }
}
