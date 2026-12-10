/** Normalisiert Eingaben für den Vergleich (Groß/Klein, Akzente, ß, Leerzeichen, Bindestriche). */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[-–_.,]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Damerau-Levenshtein-Distanz (optimal string alignment). */
export function editDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  }
  return d[a.length][b.length]
}

export type MatchResult = { ok: true; exact: boolean; matched: string; distance: number } | { ok: false; closest: string; distance: number }

/** Prüft eine Eingabe gegen eine Liste akzeptierter Begriffe (inkl. Synonyme) mit Toleranz. */
export function matchTerm(input: string, accepted: string[], tolerance: number): MatchResult {
  const n = normalize(input)
  let best = { term: accepted[0] ?? '', dist: Infinity }
  for (const t of accepted) {
    const dist = editDistance(n, normalize(t))
    if (dist < best.dist) best = { term: t, dist }
  }
  // Toleranz nur bei ausreichend langen Begriffen, damit kurze Wörter nicht „zufällig“ passen
  const allowed = normalize(best.term).length >= 5 ? tolerance : 0
  if (best.dist === 0) return { ok: true, exact: true, matched: best.term, distance: 0 }
  if (best.dist <= allowed) return { ok: true, exact: false, matched: best.term, distance: best.dist }
  return { ok: false, closest: best.term, distance: best.dist }
}

/** Buchstabenweise Rückmeldung: pro Zeichen der Eingabe, ob es zum Zielbegriff passt. */
export function letterFeedback(input: string, target: string): ('ok' | 'wrong' | 'pending')[] {
  const a = input.toLowerCase()
  const b = target.toLowerCase()
  return Array.from(a).map((ch, i) => (i >= b.length ? 'wrong' : ch === b[i] ? 'ok' : 'wrong'))
}

export const uid = (): string => crypto.randomUUID()
