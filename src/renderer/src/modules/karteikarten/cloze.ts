// Lückentext-Parser. Syntax: {{c1::Antwort}} oder {{c1::Antwort::Hinweis}}.
// MedLearn fragt alle Lücken einer Karte gemeinsam ab (eine Karte = eine Abfrage).

export type ClozeSegment =
  | { type: 'text'; text: string }
  | { type: 'gap'; n: number; answer: string; hint?: string }

const RE = /\{\{c(\d+)::([\s\S]*?)(?:::([\s\S]*?))?\}\}/g

export function parseCloze(src: string): ClozeSegment[] {
  const out: ClozeSegment[] = []
  let last = 0
  for (const m of src.matchAll(RE)) {
    const i = m.index ?? 0
    if (i > last) out.push({ type: 'text', text: src.slice(last, i) })
    const hint = m[3]?.trim()
    out.push({ type: 'gap', n: Number(m[1]), answer: m[2].trim(), ...(hint ? { hint } : {}) })
    last = i + m[0].length
  }
  if (last < src.length) out.push({ type: 'text', text: src.slice(last) })
  return out
}

/** Anzahl der Lücken (Vorkommen). */
export function clozeGapCount(src: string): number {
  return parseCloze(src).filter((s) => s.type === 'gap').length
}

/** Sortierte, eindeutige Lückennummern. */
export function clozeNumbers(src: string): number[] {
  return [...new Set(parseCloze(src).flatMap((s) => (s.type === 'gap' ? [s.n] : [])))].sort((a, b) => a - b)
}

/** Nächste freie Lückennummer. */
export function nextClozeNumber(src: string): number {
  const ns = clozeNumbers(src)
  return ns.length ? Math.max(...ns) + 1 : 1
}

/** Klartext: Vorderseite mit „[…]“ bzw. „[Hinweis]“, Rückseite mit eingesetzten Antworten. */
export function clozeToPlain(src: string, side: 'front' | 'back'): string {
  return parseCloze(src).map((s) => (s.type === 'text' ? s.text : side === 'back' ? s.answer : `[${s.hint ?? '…'}]`)).join('')
}

/** Umschließt die Auswahl [start, end) mit einer neuen Lücke. */
export function wrapCloze(src: string, start: number, end: number): { text: string; cursor: number } {
  const n = nextClozeNumber(src)
  const sel = src.slice(start, end)
  const ins = `{{c${n}::${sel}}}`
  return { text: src.slice(0, start) + ins + src.slice(end), cursor: sel ? start + ins.length : start + `{{c${n}::`.length }
}
