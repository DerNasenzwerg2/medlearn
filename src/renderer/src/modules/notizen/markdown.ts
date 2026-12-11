// Kleiner Markdown-Parser für Notizen. Erzeugt einen Syntaxbaum – kein HTML.
// Die Darstellung (Markdown.tsx) baut daraus React-Elemente; Text wird dabei immer als Text
// eingesetzt, eingebettetes HTML erscheint also wörtlich und kann nichts ausführen.

export type Inline =
  | { t: 'text'; v: string }
  | { t: 'strong'; c: Inline[] }
  | { t: 'em'; c: Inline[] }
  | { t: 'code'; v: string }

export interface ListItem { c: Inline[]; checked?: boolean; line: number }

export type Block =
  | { t: 'h'; level: 1 | 2 | 3; c: Inline[] }
  | { t: 'p'; c: Inline[] }
  | { t: 'ul'; items: ListItem[] }
  | { t: 'ol'; items: ListItem[]; start: number }
  | { t: 'quote'; c: Inline[] }
  | { t: 'code'; v: string }
  | { t: 'hr' }

const UL = /^\s*[-*+]\s+(.*)$/
const OL = /^\s*(\d{1,6})[.)]\s+(.*)$/
const TASK = /^\[( |x|X)\]\s+(.*)$/

export function parseMarkdown(src: string): Block[] {
  const lines = src.replace(/\r\n?/g, '\n').split('\n')
  const out: Block[] = []
  let para: string[] = []
  const flush = (): void => { if (para.length) { out.push({ t: 'p', c: parseInline(para.join(' ')) }); para = [] } }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (/^\s*```/.test(line)) {
      flush()
      const buf: string[] = []
      for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) buf.push(lines[i])
      out.push({ t: 'code', v: buf.join('\n') })
      continue
    }
    if (!line.trim()) { flush(); continue }
    const h = /^(#{1,3})\s+(.*)$/.exec(line)
    if (h) { flush(); out.push({ t: 'h', level: h[1].length as 1 | 2 | 3, c: parseInline(h[2].trim()) }); continue }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { flush(); out.push({ t: 'hr' }); continue }
    const q = /^\s*>\s?(.*)$/.exec(line)
    if (q) {
      flush()
      const buf = [q[1]]
      while (i + 1 < lines.length && /^\s*>/.test(lines[i + 1])) buf.push(lines[++i].replace(/^\s*>\s?/, ''))
      out.push({ t: 'quote', c: parseInline(buf.join(' ')) })
      continue
    }
    const ul = UL.exec(line)
    const ol = OL.exec(line)
    if (ul || ol) {
      flush()
      const ordered = !ul
      const items: ListItem[] = []
      let j = i
      for (; j < lines.length; j++) {
        const m = ordered ? OL.exec(lines[j]) : UL.exec(lines[j])
        if (!m) break
        const text = ordered ? m[2] : m[1]
        const task = TASK.exec(text)
        items.push(task ? { c: parseInline(task[2]), checked: task[1] !== ' ', line: j } : { c: parseInline(text), line: j })
      }
      i = j - 1
      out.push(ordered ? { t: 'ol', items, start: Number(ol![1]) } : { t: 'ul', items })
      continue
    }
    para.push(line.trim())
  }
  flush()
  return out
}

/** Inline-Formatierung: `code`, **fett**, *kursiv* bzw. _kursiv_. */
export function parseInline(s: string): Inline[] {
  const out: Inline[] = []
  let text = ''
  const push = (n: Inline): void => { if (text) { out.push({ t: 'text', v: text }); text = '' } out.push(n) }
  let i = 0
  while (i < s.length) {
    const ch = s[i]
    if (ch === '\\' && i + 1 < s.length && /[\\`*_#>\-[\]]/.test(s[i + 1])) { text += s[i + 1]; i += 2; continue }
    if (ch === '`') {
      const end = s.indexOf('`', i + 1)
      if (end > i + 1) { push({ t: 'code', v: s.slice(i + 1, end) }); i = end + 1; continue }
    }
    if ((ch === '*' || ch === '_') && s[i + 1] === ch) {
      const end = s.indexOf(ch + ch, i + 2)
      if (end > i + 2) { push({ t: 'strong', c: parseInline(s.slice(i + 2, end)) }); i = end + 2; continue }
    }
    if ((ch === '*' || ch === '_') && s[i + 1] !== ch && s[i + 1] !== ' ' && s[i + 1] !== undefined) {
      // _ nur an Wortgrenzen (z. B. nicht in "a_b_c")
      const okStart = ch === '*' || i === 0 || /\W/.test(s[i - 1])
      let end = i + 1
      while (end < s.length && !(s[end] === ch && s[end + 1] !== ch && s[end - 1] !== ' ')) end++
      if (okStart && end < s.length && end > i + 1) { push({ t: 'em', c: parseInline(s.slice(i + 1, end)) }); i = end + 1; continue }
    }
    text += ch
    i++
  }
  if (text) out.push({ t: 'text', v: text })
  return out
}

/** Reiner Text einer Notiz (für Suche, Kartenrückseite, Vorschau in der Liste). */
export function plainText(src: string): string {
  const flat = (c: Inline[]): string => c.map((n) => (n.t === 'text' || n.t === 'code' ? n.v : flat(n.c))).join('')
  return parseMarkdown(src).map((b) => {
    switch (b.t) {
      case 'h': case 'p': case 'quote': return flat(b.c)
      case 'ul': case 'ol': return b.items.map((i) => flat(i.c)).join(' · ')
      case 'code': return b.v
      default: return ''
    }
  }).filter(Boolean).join('\n')
}

/** Checkliste in der Vorschau umschalten: ändert genau die Quellzeile. */
export function toggleTask(src: string, line: number): string {
  const lines = src.split('\n')
  const l = lines[line]
  if (l === undefined) return src
  lines[line] = l.replace(/^(\s*(?:[-*+]|\d{1,6}[.)])\s+)\[( |x|X)\]/, (_m, pre: string, c: string) => `${pre}[${c === ' ' ? 'x' : ' '}]`)
  return lines.join('\n')
}

/** Offene/erledigte Aufgaben zählen. */
export function taskStats(src: string): { done: number; total: number } {
  let done = 0, total = 0
  for (const b of parseMarkdown(src)) if (b.t === 'ul' || b.t === 'ol') for (const i of b.items) if (i.checked !== undefined) { total++; if (i.checked) done++ }
  return { done, total }
}
