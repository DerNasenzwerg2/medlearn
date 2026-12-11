import type { Card, Note } from '@shared/api'
import { newCard } from '../../lib/fsrs'
import { plainText } from './markdown'

export type NoteSort = 'updated' | 'created' | 'title'

/** Für die Suche: Kleinschreibung, ohne Diakritika (ü → u, ß bleibt ß). */
export const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export function filterNotes(notes: Note[], query: string, tag?: string | null): Note[] {
  const words = fold(query).split(/\s+/).filter(Boolean)
  return notes.filter((n) => {
    if (tag && !n.tags.includes(tag)) return false
    if (!words.length) return true
    const hay = fold(`${n.title}\n${plainText(n.body)}\n${n.tags.join(' ')}`)
    return words.every((w) => hay.includes(w))
  })
}

/** Angeheftete Notizen stehen immer oben. */
export function sortNotes(notes: Note[], by: NoteSort): Note[] {
  const cmp = (a: Note, b: Note): number =>
    by === 'title' ? (a.title || '').localeCompare(b.title || '', 'de', { sensitivity: 'base' })
      : by === 'created' ? b.createdAt - a.createdAt : b.updatedAt - a.updatedAt
  return [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned) || cmp(a, b))
}

export const noteTitle = (n: Pick<Note, 'title' | 'body'>): string => n.title.trim() || plainText(n.body).split('\n')[0]?.slice(0, 80) || 'Ohne Titel'

/** Karteikarte (Frage = Titel, Antwort = Text der Notiz) für einen Kartensatz. */
export function noteToCard(n: Note, deckId: string, now = Date.now(), front?: string, back?: string): Card {
  return newCard({
    deckId, kind: 'basic', front: (front ?? noteTitle(n)).trim(), back: (back ?? plainText(n.body)).trim(),
    tags: [...new Set([...n.tags, 'notiz'])], source: `Eigene Notiz „${noteTitle(n)}“`
  }, now)
}

export function newNote(now = Date.now(), init: Partial<Note> = {}): Note {
  return { id: crypto.randomUUID(), title: '', body: '', tags: [], links: [], pinned: false, createdAt: now, updatedAt: now, ...init }
}

export function relTime(ts: number, now = Date.now()): string {
  const d = Math.round((now - ts) / 60000)
  if (d < 1) return 'gerade eben'
  if (d < 60) return `vor ${d} min`
  const h = Math.round(d / 60)
  if (h < 24) return `vor ${h} h`
  const days = Math.round(h / 24)
  if (days < 7) return days === 1 ? 'gestern' : `vor ${days} Tagen`
  return new Date(ts).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })
}
