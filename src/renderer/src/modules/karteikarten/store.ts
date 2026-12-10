import { create } from 'zustand'
import type { Card, Deck } from '@shared/api'
import { api } from '../../lib/api'
import { ensureBuiltinDecks } from '../../lib/fsrs'

interface KK {
  decks: Deck[]
  cards: Card[]
  loaded: boolean
  error: string | null
  load(): Promise<void>
  saveDeck(d: Deck): Promise<void>
  removeDeck(id: string): Promise<void>
  saveCard(c: Card): Promise<void>
  removeCard(id: string): Promise<void>
  /** nach einer Wiederholung lokal aktualisieren (Speichern übernimmt api.cards.review) */
  replaceCard(c: Card): void
}

export const useKK = create<KK>((set, get) => ({
  decks: [],
  cards: [],
  loaded: false,
  error: null,
  async load() {
    try {
      await ensureBuiltinDecks(api)
      const [decks, cards] = await Promise.all([api.decks.list(), api.cards.list()])
      set({ decks, cards, loaded: true, error: null })
    } catch (e) {
      set({ loaded: true, error: (e as Error).message })
    }
  },
  async saveDeck(d) {
    await api.decks.upsert(d)
    set({ decks: await api.decks.list() })
  },
  async removeDeck(id) {
    await api.decks.remove(id)
    set({ decks: get().decks.filter((d) => d.id !== id), cards: get().cards.filter((c) => c.deckId !== id) })
  },
  async saveCard(c) {
    await api.cards.upsert(c)
    const cards = get().cards
    set({ cards: cards.some((x) => x.id === c.id) ? cards.map((x) => (x.id === c.id ? c : x)) : [...cards, c] })
  },
  async removeCard(id) {
    await api.cards.remove(id)
    set({ cards: get().cards.filter((c) => c.id !== id) })
  },
  replaceCard(c) {
    set({ cards: get().cards.map((x) => (x.id === c.id ? c : x)) })
  }
}))

export const DECK_COLORS = ['#5eead4', '#7aa7ff', '#a78bfa', '#f5a524', '#f472b6', '#3dd68c', '#e8e2d4', '#ff7a59']

export type StudyMode = 'due' | 'favorites' | 'difficult' | 'all'
export const MODE_LABEL: Record<StudyMode, string> = { due: 'Fällige Karten', favorites: 'Favoriten', difficult: 'Schwierige Karten', all: 'Ganzer Satz' }
