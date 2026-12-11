// Säure-Basen-Haushalt: Henderson-Hasselbalch und vereinfachte Einordnung (Lernmodell, keine Diagnostik).

export const NORM = { phMin: 7.35, phMax: 7.45, pco2Min: 35, pco2Max: 45, hco3Min: 22, hco3Max: 26 } as const

/** pH aus pCO₂ (mmHg) und HCO₃⁻ (mmol/l): pH = 6,1 + log10(HCO₃⁻ / (0,03 · pCO₂)) */
export function ph(pco2: number, hco3: number): number {
  return 6.1 + Math.log10(hco3 / (0.03 * pco2))
}

/** HCO₃⁻, das bei gegebenem pCO₂ einen bestimmten pH ergibt */
export function hco3Fuer(phWert: number, pco2: number): number {
  return 0.03 * pco2 * 10 ** (phWert - 6.1)
}

export type Richtung = 'normal' | 'azidose' | 'alkalose'
export type Ursache = 'respiratorisch' | 'metabolisch' | 'gemischt' | null
export type Kompensation = 'keine' | 'teilweise' | 'vollstaendig' | null

export interface Einordnung {
  ph: number
  richtung: Richtung
  ursache: Ursache
  kompensation: Kompensation
  text: string
}

const r2 = (x: number): number => Math.round(x * 100) / 100

/**
 * Vereinfachtes Schema, wie es in der Pflegeausbildung gelehrt wird:
 * 1) pH → Azidose/Alkalose (bei normalem pH: Seite von 7,40)
 * 2) Welcher Parameter erklärt die Richtung? → Ursache
 * 3) Bewegt sich der andere Parameter gegenläufig? → Kompensation
 */
export function einordnen(pco2: number, hco3: number): Einordnung {
  const p = r2(ph(pco2, hco3))
  const pco2Hoch = pco2 > NORM.pco2Max, pco2Tief = pco2 < NORM.pco2Min
  const hco3Hoch = hco3 > NORM.hco3Max, hco3Tief = hco3 < NORM.hco3Min
  const phNormal = p >= NORM.phMin && p <= NORM.phMax
  if (phNormal && !pco2Hoch && !pco2Tief && !hco3Hoch && !hco3Tief) {
    return { ph: p, richtung: 'normal', ursache: null, kompensation: null, text: 'Normalbefund' }
  }
  const richtung: Richtung = p < NORM.phMin ? 'azidose' : p > NORM.phMax ? 'alkalose' : p < 7.4 ? 'azidose' : 'alkalose'
  const resp = richtung === 'azidose' ? pco2Hoch : pco2Tief
  const meta = richtung === 'azidose' ? hco3Tief : hco3Hoch
  let ursache: Ursache = resp && meta ? 'gemischt' : resp ? 'respiratorisch' : meta ? 'metabolisch' : null
  // Kompensation: der jeweils andere Parameter bewegt sich in dieselbe Richtung wie der verursachende
  let kompensation: Kompensation = null
  if (ursache === 'respiratorisch') kompensation = (richtung === 'azidose' ? hco3Hoch : hco3Tief) ? (phNormal ? 'vollstaendig' : 'teilweise') : 'keine'
  if (ursache === 'metabolisch') kompensation = (richtung === 'azidose' ? pco2Tief : pco2Hoch) ? (phNormal ? 'vollstaendig' : 'teilweise') : 'keine'
  if (ursache === null) {
    // pH verschoben, aber keiner der beiden Parameter erklärt es (Grenzbereich)
    ursache = null
    kompensation = null
  }
  const name = richtung === 'azidose' ? 'Azidose' : 'Alkalose'
  let text: string
  if (ursache === 'gemischt') text = `Kombinierte (respiratorische und metabolische) ${name}`
  else if (ursache) {
    const kText = kompensation === 'vollstaendig' ? ', vollständig kompensiert' : kompensation === 'teilweise' ? `, teilweise ${ursache === 'respiratorisch' ? 'metabolisch' : 'respiratorisch'} kompensiert` : ', nicht kompensiert'
    text = `${ursache === 'respiratorisch' ? 'Respiratorische' : 'Metabolische'} ${name}${kText}`
  } else text = phNormal ? 'Grenzbefund – Parameter im Normbereich' : `${name} – Ursache aus pCO₂/HCO₃⁻ allein nicht eindeutig`
  return { ph: p, richtung, ursache, kompensation, text }
}

/** Fiktive Lernbeispiele; Werte so gewählt, dass sie zur Henderson-Hasselbalch-Gleichung passen. */
export const SB_BEISPIELE = [
  { id: 'normal', titel: 'Normalbefund', pco2: 40, hco3: 24, kontext: 'Gesunde Person in Ruhe.' },
  { id: 'resp-azidose', titel: 'Atemdepression', pco2: 65, hco3: 25, kontext: 'Fiktiv: Eingeschränkte Atmung, z. B. nach Opioidgabe – CO₂ wird nicht ausreichend abgeatmet; die Niere hatte noch keine Zeit zu reagieren.' },
  { id: 'resp-azidose-komp', titel: 'Chronische Hyperkapnie', pco2: 60, hco3: 30, kontext: 'Fiktiv: Langjährige COPD – die Niere hat über Tage Bikarbonat zurückgehalten.' },
  { id: 'resp-alkalose', titel: 'Hyperventilation', pco2: 28, hco3: 23, kontext: 'Fiktiv: Panikattacke mit schneller, tiefer Atmung.' },
  { id: 'met-azidose', titel: 'Ketoazidose', pco2: 25, hco3: 10, kontext: 'Fiktiv: Entgleister Typ-1-Diabetes; Kußmaul-Atmung senkt den pCO₂.' },
  { id: 'met-alkalose', titel: 'Erbrechen', pco2: 46, hco3: 34, kontext: 'Fiktiv: Wiederholtes Erbrechen von Magensaft; flachere Atmung hält etwas CO₂ zurück.' }
] as const
