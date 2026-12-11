import { create } from 'zustand'
import type { Note } from '@shared/api'
import { api } from '../../lib/api'

interface Notes {
  notes: Note[]
  loaded: boolean
  error: string | null
  load(): Promise<void>
  /** lokal sofort übernehmen und speichern */
  save(n: Note): Promise<void>
  remove(id: string): Promise<void>
}

export const useNotes = create<Notes>((set, get) => ({
  notes: [],
  loaded: false,
  error: null,
  async load() {
    try { set({ notes: await api.notes.list(), loaded: true, error: null }) } catch (e) { set({ loaded: true, error: (e as Error).message }) }
  },
  async save(n) {
    const exists = get().notes.some((x) => x.id === n.id)
    set({ notes: exists ? get().notes.map((x) => (x.id === n.id ? n : x)) : [n, ...get().notes] })
    await api.notes.upsert(n)
  },
  async remove(id) {
    set({ notes: get().notes.filter((x) => x.id !== id) })
    await api.notes.remove(id)
  }
}))

export const isEmptyNote = (n: Note): boolean => !n.title.trim() && !n.body.trim() && !n.tags.length && !n.links.length
