// Zustand des Moduls „Prüfungssimulation“: Fragenpool (inkl. optionaler Krankheitslehre) und Historie.
import { create } from 'zustand'
import { api } from '../../lib/api'
import { logAnswer } from '../../lib/activity'
import {
  HISTORIE_KEY, basisPool, ladeKrankheitslehre, leseHistorie, mitEintrag,
  type Aufgabe, type HistorienEintrag, type Kb
} from '../../content/pruefung'

interface PruefungStore {
  pool: Aufgabe[]
  krankheitslehre: number
  historie: HistorienEintrag[]
  geladen: boolean
  laden(): Promise<void>
  speichern(e: HistorienEintrag): void
  loeschen(): void
}

export const usePruefung = create<PruefungStore>((set, get) => ({
  pool: basisPool(),
  krankheitslehre: 0,
  historie: [],
  geladen: false,
  async laden() {
    if (get().geladen) return
    const [alle, krank] = await Promise.all([api.settings.getAll(), ladeKrankheitslehre()])
    set({ historie: leseHistorie(alle[HISTORIE_KEY]), pool: [...basisPool(), ...krank], krankheitslehre: krank.length, geladen: true })
  },
  speichern(e) {
    const h = mitEintrag(get().historie, e)
    set({ historie: h })
    void api.settings.set(HISTORIE_KEY, h)
  },
  loeschen() {
    set({ historie: [] })
    void api.settings.set(HISTORIE_KEY, [])
  }
}))

/** Ergebnis einer Aufgabe protokollieren: richtig ab 50 % der Punkte; Topic nach Schwerpunkt-Kompetenzbereich. */
export function protokolliere(id: string, kb: Kb, punkte: number, max: number): void {
  logAnswer('pruefung', id, max > 0 && punkte / max >= 0.5, `pruefung.kb${kb}`)
}

export const neueId = (): string => crypto.randomUUID()
