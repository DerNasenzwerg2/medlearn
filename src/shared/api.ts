// Gemeinsame Typen für die IPC-Schnittstelle zwischen Main- und Renderer-Prozess.
// Jeder Kanal ist hier deklariert; der Preload exponiert ausschließlich diese Funktionen.

export type ModuleId =
  | 'dashboard' | 'anatomie' | 'physiologie' | 'krankheitslehre' | 'pflegewissenschaft'
  | 'kommunikation' | 'pharmakologie' | 'notfall' | 'massnahmen' | 'faelle' | 'karteikarten'
  | 'pruefung' | 'bibliothek' | 'notizen' | 'statistik' | 'einstellungen'

/** Ein einzelnes Lernereignis (Antwort, Kartenwiederholung, Lernzeit). */
export interface ActivityEvent {
  module: ModuleId
  kind: 'answer' | 'review' | 'session'
  /** Fachbereich für die Wissensübersicht, z. B. "anatomie.skelett" */
  topic?: string
  itemId?: string
  correct?: boolean
  /** Dauer in Millisekunden (bei kind = 'session' die Lernzeit) */
  durationMs?: number
}

export interface DayStat { date: string; seconds: number; answers: number; correct: number }
export interface TopicStat { topic: string; answers: number; correct: number; lastTs: number }
export interface ItemStat { module: ModuleId; itemId: string; topic: string | null; answers: number; correct: number; lastTs: number; lastCorrect: boolean }

export interface StatsSummary {
  days: DayStat[]          // die letzten 365 Tage mit Aktivität
  topics: TopicStat[]
  weakItems: ItemStat[]    // häufig falsch beantwortet
  recentItems: ItemStat[]  // zuletzt bearbeitet
  totals: { seconds: number; answers: number; correct: number; reviews: number }
  streak: number           // aufeinanderfolgende Lerntage bis heute
}

export interface Deck { id: string; name: string; description: string; builtin: boolean; color: string; createdAt: number }

export type CardKind = 'basic' | 'cloze' | 'anatomy'
export interface Card {
  id: string
  deckId: string
  kind: CardKind
  front: string
  back: string
  /** Bild als data-URL (lokal gespeichert) */
  image?: string | null
  /** Bei kind = 'anatomy': ID der Struktur im Anatomie-Katalog */
  structureId?: string | null
  tags: string[]
  favorite: boolean
  difficult: boolean
  /** Serialisierter FSRS-Kartenzustand (ts-fsrs Card, Datumswerte als ISO-String) */
  fsrs: string | null
  due: number
  createdAt: number
  updatedAt: number
  /** Quelle bzw. Prüfstatus für vorgefertigte Karten */
  source?: string | null
}

export interface ReviewLogEntry { cardId: string; ts: number; rating: number; elapsedMs: number; log: string }

/** Exportdatei eines einzelnen Kartensatzes (api.data.exportDeck/importDeck). */
export interface DeckFile { format: 'medlearn-deck'; version: 1; deck: Deck; cards: Card[] }

export interface ExportFile { format: 'medlearn-export'; version: 1; exportedAt: string; tables: Record<string, unknown[]> }

export interface AppInfo { version: string; platform: string; userData: string; electron: string }

export interface MedLearnApi {
  app: { info(): Promise<AppInfo>; openExternal(url: string): Promise<void> }
  settings: { getAll(): Promise<Record<string, unknown>>; set(key: string, value: unknown): Promise<void> }
  activity: { log(e: ActivityEvent): Promise<void> }
  stats: { summary(): Promise<StatsSummary> }
  decks: { list(): Promise<Deck[]>; upsert(d: Deck): Promise<void>; remove(id: string): Promise<void> }
  cards: {
    list(deckId?: string): Promise<Card[]>
    upsert(c: Card): Promise<void>
    upsertMany(c: Card[]): Promise<void>
    remove(id: string): Promise<void>
    review(entry: ReviewLogEntry, updated: Card): Promise<void>
  }
  data: { exportAll(): Promise<{ ok: boolean; path?: string }>; importAll(): Promise<{ ok: boolean; message: string }>; exportDeck(deckId: string): Promise<{ ok: boolean; path?: string }>; importDeck(): Promise<{ ok: boolean; message: string }> }
}

declare global {
  interface Window { medlearn: MedLearnApi }
}
