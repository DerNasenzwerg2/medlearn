// Geometrie-Hilfen für Pfad-Animationen (Partikel entlang eines Polygonzugs).
export type P = [number, number]

export interface Pfad { punkte: P[]; laengen: number[]; gesamt: number }

export function pfad(punkte: P[]): Pfad {
  const laengen = [0]
  for (let i = 1; i < punkte.length; i++) laengen.push(laengen[i - 1] + Math.hypot(punkte[i][0] - punkte[i - 1][0], punkte[i][1] - punkte[i - 1][1]))
  return { punkte, laengen, gesamt: laengen[laengen.length - 1] }
}

/** Punkt bei Anteil s ∈ [0,1] der Gesamtlänge */
export function punktBei(p: Pfad, s: number): P {
  const L = Math.max(0, Math.min(1, s)) * p.gesamt
  let i = 1
  while (i < p.laengen.length - 1 && p.laengen[i] < L) i++
  const a = p.punkte[i - 1], b = p.punkte[i]
  const seg = p.laengen[i] - p.laengen[i - 1] || 1
  const u = (L - p.laengen[i - 1]) / seg
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
}

/** Anteil der Gesamtlänge am Punkt mit Index i */
export const anteilBei = (p: Pfad, i: number): number => p.laengen[i] / p.gesamt

export const d = (pts: P[], zu = false): string => pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ') + (zu ? ' Z' : '')
