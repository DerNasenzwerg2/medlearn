import { create, type StoreApi, type UseBoundStore } from 'zustand'
import { persist } from 'zustand/middleware'

/** Lokaler Bearbeitungsstand je Bereich (nur für Fortschrittsanzeigen im Modul). */
export interface Fortschritt {
  erledigt: Record<string, string[]>
  markiere(bereich: string, id: string): void
}

export function erzeugeFortschritt(name: string): UseBoundStore<StoreApi<Fortschritt>> {
  return create<Fortschritt>()(
    persist(
      (set) => ({
        erledigt: {},
        markiere: (b, id) => set((s) => {
          const alt = s.erledigt[b] ?? []
          return alt.includes(id) ? s : { erledigt: { ...s.erledigt, [b]: [...alt, id] } }
        })
      }),
      { name }
    )
  )
}

/** Stabile leere Liste für Selektoren (verhindert Endlos-Renders durch neue Array-Instanzen). */
export const LEER: string[] = []
