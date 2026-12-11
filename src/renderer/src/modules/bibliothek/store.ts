import { create } from 'zustand'
import type { LibraryDoc, LibraryImportResult, LibraryPatch } from '@shared/api'
import { api } from '../../lib/api'
import { dropThumb } from './thumbs'

interface Lib {
  docs: LibraryDoc[]
  loaded: boolean
  error: string | null
  load(): Promise<void>
  importFiles(): Promise<LibraryImportResult | null>
  update(id: string, patch: LibraryPatch): Promise<void>
  remove(id: string): Promise<void>
  opened(id: string): void
}

export const useLib = create<Lib>((set, get) => ({
  docs: [],
  loaded: false,
  error: null,
  async load() {
    try { set({ docs: await api.library.list(), loaded: true, error: null }) } catch (e) { set({ loaded: true, error: (e as Error).message }) }
  },
  async importFiles() {
    const r = await api.library.import()
    if (r) {
      r.restored.forEach(dropThumb)
      set({ docs: await api.library.list() })
    }
    return r
  },
  async update(id, patch) {
    // sofort lokal übernehmen, dann speichern
    set({ docs: get().docs.map((d) => (d.id === id ? { ...d, ...patch } : d)) })
    const saved = await api.library.update(id, patch)
    set({ docs: get().docs.map((d) => (d.id === id ? { ...saved, missing: d.missing } : d)) })
  },
  async remove(id) {
    const d = get().docs.find((x) => x.id === id)
    await api.library.remove(id)
    if (d) dropThumb(d)
    set({ docs: get().docs.filter((x) => x.id !== id) })
  },
  opened(id) {
    const now = Date.now()
    set({ docs: get().docs.map((d) => (d.id === id ? { ...d, lastOpened: now } : d)) })
    void api.library.markOpened(id)
  }
}))

export const KIND_LABEL: Record<LibraryDoc['kind'], string> = { pdf: 'PDF', image: 'Bild', text: 'Text' }

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10 * 1024 ? 1 : 0).replace('.', ',')} KB`
  return `${(n / 1024 / 1024).toFixed(1).replace('.', ',')} MB`
}

export const formatDate = (ts: number | null): string =>
  ts ? new Date(ts).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '–'
