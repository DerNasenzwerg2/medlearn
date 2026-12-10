import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** Bereiche des Moduls – zugleich Suffix des Statistik-Topics `kommunikation.<bereich>` */
export type Bereich = 'vier-seiten' | 'vier-ohren' | 'simulator' | 'watzlawick' | 'isbar' | 'wissen'

interface Fortschritt {
  /** erledigte Item-IDs je Bereich (lokal, nur für die Fortschrittsanzeige im Modul) */
  erledigt: Partial<Record<Bereich, string[]>>
  /** bestes Ergebnis je Szenario (0–1) */
  szenarioBest: Record<string, number>
  markiere(b: Bereich, id: string): void
  szenario(id: string, wert: number): void
}

export const useFortschritt = create<Fortschritt>()(
  persist(
    (set) => ({
      erledigt: {},
      szenarioBest: {},
      markiere: (b, id) => set((s) => {
        const alt = s.erledigt[b] ?? []
        return alt.includes(id) ? s : { erledigt: { ...s.erledigt, [b]: [...alt, id] } }
      }),
      szenario: (id, wert) => set((s) => ({ szenarioBest: { ...s.szenarioBest, [id]: Math.max(wert, s.szenarioBest[id] ?? 0) } }))
    }),
    { name: 'medlearn.kommunikation.v1' }
  )
)
