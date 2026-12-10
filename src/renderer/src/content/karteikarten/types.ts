import type { ContentMeta } from '@shared/content'

/** Eine vorgefertigte Karte. Lückentext-Syntax: {{c1::Antwort}} (alle Lücken werden gemeinsam abgefragt). */
export interface BuiltinCard {
  /** stabile ID – niemals ändern, sonst geht der Lernfortschritt verloren */
  id: string
  kind: 'basic' | 'cloze'
  front: string
  /** Antwort (basic) bzw. optionale Zusatzinfo (cloze) */
  back: string
  tags: string[]
  /** Kurzquelle dieser Karte (Nummer in meta.sources, beginnend bei 1) */
  src: number
}

export interface BuiltinDeck {
  id: string
  /** Inhaltsversion – erhöhen, wenn Karten hinzukommen; neue Karten werden beim Start ergänzt */
  version: number
  name: string
  description: string
  color: string
  meta: ContentMeta
  cards: BuiltinCard[]
}
