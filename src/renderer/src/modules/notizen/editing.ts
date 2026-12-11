// Textbearbeitung im Markdown-Editor (reine Funktionen auf Text + Auswahl).

export interface Sel { text: string; start: number; end: number }

/** Auswahl mit Markierung umschließen bzw. Markierung entfernen (z. B. ** für fett). */
export function wrap(s: Sel, mark: string): Sel {
  const { text, start, end } = s
  const before = text.slice(0, start), mid = text.slice(start, end), after = text.slice(end)
  if (before.endsWith(mark) && after.startsWith(mark)) {
    return { text: before.slice(0, -mark.length) + mid + after.slice(mark.length), start: start - mark.length, end: end - mark.length }
  }
  const inner = mid || 'Text'
  return { text: before + mark + inner + mark + after, start: start + mark.length, end: start + mark.length + inner.length }
}

const PREFIX_RE = /^(\s*)(#{1,3}\s+|[-*+]\s+\[[ xX]\]\s+|[-*+]\s+|\d{1,6}[.)]\s+|>\s?)?/

/** Zeilenpräfix für alle ausgewählten Zeilen setzen oder (wenn schon gesetzt) entfernen. */
export function linePrefix(s: Sel, prefix: '# ' | '## ' | '- ' | '- [ ] ' | '1. ' | '> '): Sel {
  const { text } = s
  const ls = text.lastIndexOf('\n', s.start - 1) + 1
  let le = text.indexOf('\n', s.end)
  if (le === -1) le = text.length
  const lines = text.slice(ls, le).split('\n')
  const kind = (p: string | undefined): string => (!p ? '' : p.startsWith('#') ? p.trim() : /\[/.test(p) ? 'task' : /^\d/.test(p) ? 'ol' : p.startsWith('>') ? 'quote' : 'ul')
  const want = kind(prefix)
  const allHave = lines.every((l) => kind(PREFIX_RE.exec(l)?.[2]) === want)
  let n = 0
  const out = lines.map((l) => {
    const m = PREFIX_RE.exec(l)!
    const body = l.slice(m[0].length)
    if (allHave) return m[1] + body
    n++
    return m[1] + (prefix === '1. ' ? `${n}. ` : prefix) + body
  }).join('\n')
  const text2 = text.slice(0, ls) + out + text.slice(le)
  return { text: text2, start: ls, end: ls + out.length }
}

/** Enter in einer Liste: nächsten Eintrag beginnen; leerer Eintrag beendet die Liste. null = Standardverhalten. */
export function continueList(s: Sel): Sel | null {
  if (s.start !== s.end) return null
  const { text, start } = s
  const ls = text.lastIndexOf('\n', start - 1) + 1
  const line = text.slice(ls, start)
  const m = /^(\s*)([-*+]\s+\[[ xX]\]\s+|[-*+]\s+|(\d{1,6})([.)])\s+)/.exec(line)
  if (!m) return null
  if (line.trim() === m[0].trim() && text.slice(start, text.indexOf('\n', start) === -1 ? text.length : text.indexOf('\n', start)).trim() === '') {
    // leerer Eintrag → Präfix entfernen
    return { text: text.slice(0, ls) + text.slice(start), start: ls, end: ls }
  }
  const next = m[3] ? `${Number(m[3]) + 1}${m[4]} ` : /\[/.test(m[2]) ? m[2].replace(/\[[xX]\]/, '[ ]').replace(/\s+$/, ' ') : m[2]
  const ins = '\n' + m[1] + next
  return { text: text.slice(0, start) + ins + text.slice(start), start: start + ins.length, end: start + ins.length }
}
