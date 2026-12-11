import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Store } from '../src/main/db'
import { parseMarkdown, parseInline, plainText, toggleTask, taskStats } from '../src/renderer/src/modules/notizen/markdown'
import { Markdown } from '../src/renderer/src/modules/notizen/MarkdownView'
import { noteToCard, filterNotes, sortNotes } from '../src/renderer/src/modules/notizen/logic'
import type { Note } from '../src/shared/api'

const NOW = new Date('2026-12-10T12:00:00').getTime()
const note = (id: string, p: Partial<Note> = {}): Note => ({ id, title: `Notiz ${id}`, body: '', tags: [], links: [], pinned: false, createdAt: NOW, updatedAt: NOW, ...p })

describe('Notizen im Store', () => {
  it('anlegen, ändern, sortieren (angeheftet zuerst), löschen, validieren', () => {
    const s = new Store(':memory:')
    s.upsertNote(note('a', { updatedAt: NOW }))
    s.upsertNote(note('b', { updatedAt: NOW + 10 }))
    s.upsertNote(note('c', { updatedAt: NOW - 10, pinned: true, tags: ['x', 'x', ''] }))
    expect(s.listNotes().map((n) => n.id)).toEqual(['c', 'b', 'a'])
    expect(s.getNote('c')?.tags).toEqual(['x'])
    s.upsertNote({ ...s.getNote('a')!, title: 'Neu', body: '**fett**', updatedAt: NOW + 20 })
    expect(s.getNote('a')).toMatchObject({ title: 'Neu', body: '**fett**', createdAt: NOW })
    s.removeNote('b')
    expect(s.listNotes().map((n) => n.id)).toEqual(['c', 'a'])
    expect(() => s.upsertNote({ ...note('x'), id: '../x' })).toThrow()
    expect(() => s.upsertNote({ ...note('x'), links: [{ module: 'evil' }] })).toThrow()
    expect(() => s.upsertNote({ ...note('x'), body: 'x'.repeat(200_001) })).toThrow()
    expect(() => s.upsertNote(null)).toThrow()
  })
})

describe('Markdown-Renderer', () => {
  it('erkennt Überschriften, Listen, Checklisten, Hervorhebungen', () => {
    const b = parseMarkdown('# Titel\n\nText mit **fett** und *kursiv*\n\n- eins\n- [x] erledigt\n- [ ] offen\n\n1. a\n2. b\n\n> Zitat\n\n---\n```\ncode <b>\n```')
    expect(b.map((x) => x.t)).toEqual(['h', 'p', 'ul', 'ol', 'quote', 'hr', 'code'])
    expect(parseInline('**a** *b* `c` _d_ a_b_c')).toEqual([
      { t: 'strong', c: [{ t: 'text', v: 'a' }] }, { t: 'text', v: ' ' }, { t: 'em', c: [{ t: 'text', v: 'b' }] }, { t: 'text', v: ' ' },
      { t: 'code', v: 'c' }, { t: 'text', v: ' ' }, { t: 'em', c: [{ t: 'text', v: 'd' }] }, { t: 'text', v: ' a_b_c' }])
    expect(taskStats('- [x] a\n- [ ] b\n- c')).toEqual({ done: 1, total: 2 })
    expect(toggleTask('- [ ] a\n- [x] b', 0)).toBe('- [x] a\n- [x] b')
    expect(toggleTask('- [ ] a\n- [x] b', 1)).toBe('- [ ] a\n- [ ] b')
    expect(plainText('# H\n- **a**\n- b')).toBe('H\na · b')
  })

  it('escaped HTML: Tags, Event-Handler und Skripte erscheinen nur als Text', () => {
    const evil = '# <img src=x onerror=alert(1)>\n<script>alert("x")</script>\n- **<b onclick="x()">fett</b>**\n- [ ] <iframe src="javascript:alert(1)">\n`<svg onload=alert(1)>`\n\n```\n</pre><script>1</script>\n```'
    const html = renderToStaticMarkup(createElement(Markdown, { source: evil }))
    expect(html).not.toMatch(/<(script|img|iframe|svg|b )/i)
    expect(html).toContain('&lt;script&gt;')
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;')
    expect(html).not.toMatch(/<[^>]*\son\w+=/i)
  })
})

describe('Notiz-Logik', () => {
  it('Suche über Titel, Inhalt und Tags; Sortierung', () => {
    const ns = [note('a', { title: 'Herzzyklus', updatedAt: NOW }), note('b', { body: 'Puls an der **A. radialis**', updatedAt: NOW + 5 }), note('c', { tags: ['Prüfung'], title: 'Zeta', pinned: true, updatedAt: NOW - 5 })]
    expect(filterNotes(ns, 'radialis').map((n) => n.id)).toEqual(['b'])
    expect(filterNotes(ns, 'prufung').map((n) => n.id)).toEqual(['c'])
    expect(filterNotes(ns, 'herz').map((n) => n.id)).toEqual(['a'])
    expect(sortNotes(ns, 'updated').map((n) => n.id)).toEqual(['c', 'b', 'a'])
    expect(sortNotes(ns, 'title').map((n) => n.id)).toEqual(['c', 'a', 'b'])
    expect(sortNotes(ns, 'created').map((n) => n.id)[0]).toBe('c')
  })

  it('Karteikarte aus Notiz', () => {
    const c = noteToCard(note('n1', { title: 'Was ist PESR?', body: '## Antwort\n**P**roblem, Ätiologie …', tags: ['pflege'] }), 'deck1', NOW)
    expect(c).toMatchObject({ deckId: 'deck1', kind: 'basic', front: 'Was ist PESR?', tags: ['pflege', 'notiz'], due: NOW, fsrs: null })
    expect(c.back).toBe('Antwort\nProblem, Ätiologie …')
    expect(c.source).toContain('Notiz')
  })
})
