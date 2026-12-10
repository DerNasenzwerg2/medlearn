// Karteikarten-Planung mit ts-fsrs (FSRS-Algorithmus) und Hilfen rund um Kartensätze.
// Der FSRS-Zustand wird in Card.fsrs als JSON mit ISO-Datumswerten gespeichert.
import { fsrs, generatorParameters, createEmptyCard, Rating, State, type Card as FsrsCard, type Grade, type ReviewLog } from 'ts-fsrs'
import type { Card, Deck, MedLearnApi, ReviewLogEntry } from '@shared/api'
import { BUILTIN_DECKS, type BuiltinDeck, type BuiltinCard } from '../content/karteikarten'

export * from './level'
export { Rating, State }
export type { FsrsCard, Grade }

/** Gemeinsamer Planer. Ohne Fuzz, damit die angezeigten Intervalle exakt den gespeicherten entsprechen. */
export const scheduler = fsrs(generatorParameters({ request_retention: 0.9, maximum_interval: 3650, enable_fuzz: false, enable_short_term: true }))

/** Höchstzahl neuer Karten pro Tag in der Sitzung „Fällige Karten“. */
export const NEW_PER_DAY = 20

export const GRADES: { grade: Grade; label: string; key: string }[] = [
  { grade: Rating.Again, label: 'Nochmal', key: '1' },
  { grade: Rating.Hard, label: 'Schwer', key: '2' },
  { grade: Rating.Good, label: 'Gut', key: '3' },
  { grade: Rating.Easy, label: 'Einfach', key: '4' }
]

// ---------------------------------------------------------------- Serialisierung

export interface FsrsData {
  card: FsrsCard
  /** Zeitpunkt der allerersten Wiederholung (für das Tageslimit neuer Karten) */
  firstReview: Date | null
}

interface SerializedFsrs {
  v: 1
  due: string
  stability: number
  difficulty: number
  elapsed_days: number
  scheduled_days: number
  learning_steps: number
  reps: number
  lapses: number
  state: State
  last_review: string | null
  first_review: string | null
}

export function serializeFsrs(card: FsrsCard, firstReview: Date | null = null): string {
  const s: SerializedFsrs = {
    v: 1,
    due: card.due.toISOString(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    learning_steps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.last_review ? card.last_review.toISOString() : null,
    first_review: firstReview ? firstReview.toISOString() : null
  }
  return JSON.stringify(s)
}

const validDate = (v: unknown): Date | null => {
  if (typeof v !== 'string') return null
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? null : d
}
const num = (v: unknown, d = 0): number => (typeof v === 'number' && Number.isFinite(v) ? v : d)

/** Liest den gespeicherten Zustand; fehlend oder beschädigt → neue, leere FSRS-Karte. */
export function parseFsrs(json: string | null | undefined, now: Date = new Date()): FsrsData {
  if (!json) return { card: createEmptyCard(now), firstReview: null }
  try {
    const s = JSON.parse(json) as Partial<SerializedFsrs>
    const due = validDate(s.due)
    if (!due) throw new Error('due')
    const lr = validDate(s.last_review)
    const card: FsrsCard = {
      due,
      stability: num(s.stability),
      difficulty: num(s.difficulty),
      elapsed_days: num(s.elapsed_days),
      scheduled_days: num(s.scheduled_days),
      learning_steps: num(s.learning_steps),
      reps: num(s.reps),
      lapses: num(s.lapses),
      state: [State.New, State.Learning, State.Review, State.Relearning].includes(s.state as State) ? (s.state as State) : State.New,
      ...(lr ? { last_review: lr } : {})
    }
    return { card, firstReview: validDate(s.first_review) }
  } catch {
    return { card: createEmptyCard(now), firstReview: null }
  }
}

// ---------------------------------------------------------------- Planung

export type CardStage = 'new' | 'learning' | 'review' | 'relearning'

export function cardStage(c: Card): CardStage {
  if (!c.fsrs) return 'new'
  const st = parseFsrs(c.fsrs).card.state
  return st === State.New ? 'new' : st === State.Learning ? 'learning' : st === State.Relearning ? 'relearning' : 'review'
}
export const isNewCard = (c: Card): boolean => cardStage(c) === 'new'

export interface IntervalPreview { grade: Grade; due: Date; ms: number; label: string }

/** Nächste Fälligkeit je Bewertung (für die Anzeige unter den Buttons). */
export function previewIntervals(c: Card, now: Date = new Date()): Record<Grade, IntervalPreview> {
  const { card } = parseFsrs(c.fsrs, now)
  const prev = scheduler.repeat(card, now)
  const out = {} as Record<Grade, IntervalPreview>
  for (const { grade } of GRADES) {
    const due = prev[grade].card.due
    const ms = due.getTime() - now.getTime()
    out[grade] = { grade, due, ms, label: formatInterval(ms) }
  }
  return out
}

/** Kompakte deutsche Intervallangabe: „< 1 Min.“, „10 Min.“, „3 Std.“, „4 Tage“, „2 Mon.“, „1,4 J.“ */
export function formatInterval(ms: number): string {
  const min = ms / 60000
  if (min < 1) return '< 1 Min.'
  if (min < 60) return `${Math.round(min)} Min.`
  const h = min / 60
  if (h < 24) return `${Math.round(h)} Std.`
  const d = Math.round(h / 24)
  if (d < 31) return d === 1 ? '1 Tag' : `${d} Tage`
  if (d < 365) return `${Math.round(d / 30.4)} Mon.`
  return `${(d / 365).toFixed(1).replace('.', ',').replace(',0', '')} J.`
}

/** Bewertet eine Karte; liefert die aktualisierte Karte und den Protokolleintrag für api.cards.review(). */
export function applyReview(c: Card, grade: Grade, now: Date = new Date(), elapsedMs = 0): { card: Card; entry: ReviewLogEntry } {
  const data = parseFsrs(c.fsrs, now)
  const res = scheduler.next(data.card, now, grade)
  const updated: Card = {
    ...c,
    fsrs: serializeFsrs(res.card, data.firstReview ?? now),
    due: res.card.due.getTime(),
    updatedAt: now.getTime()
  }
  return { card: updated, entry: { cardId: c.id, ts: now.getTime(), rating: grade, elapsedMs: Math.max(0, Math.round(elapsedMs)), log: serializeLog(res.log) } }
}

function serializeLog(l: ReviewLog): string {
  return JSON.stringify({ ...l, due: l.due.toISOString(), review: l.review.toISOString() })
}

const sameLocalDay = (a: Date, b: Date): boolean => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

/** Anzahl neuer Karten, die heute zum ersten Mal gelernt wurden. */
export function newIntroducedToday(cards: Card[], now = Date.now()): number {
  const today = new Date(now)
  return cards.filter((c) => {
    if (!c.fsrs) return false
    const f = parseFsrs(c.fsrs).firstReview
    return !!f && sameLocalDay(f, today)
  }).length
}

/**
 * Heute fällige Karten: zuerst Lern-/Wiederholungskarten (nach Fälligkeit),
 * dann neue Karten bis zum Tageslimit (abzüglich der heute bereits eingeführten).
 */
export function dueCards(cards: Card[], now = Date.now(), newPerDay = NEW_PER_DAY): Card[] {
  const reviews = cards.filter((c) => !isNewCard(c) && c.due <= now).sort((a, b) => a.due - b.due)
  const room = Math.max(0, newPerDay - newIntroducedToday(cards, now))
  const fresh = cards.filter(isNewCard).sort((a, b) => a.createdAt - b.createdAt).slice(0, room)
  return [...reviews, ...fresh]
}

export function dueCount(cards: Card[], now = Date.now(), newPerDay = NEW_PER_DAY): number {
  return dueCards(cards, now, newPerDay).length
}

export interface DeckProgress { total: number; new: number; learning: number; review: number; due: number; /** Anteil Karten in der Wiederholungsphase */ learned: number }

export function deckProgress(cards: Card[], now = Date.now()): DeckProgress {
  let n = 0, l = 0, r = 0
  for (const c of cards) {
    const s = cardStage(c)
    if (s === 'new') n++
    else if (s === 'review') r++
    else l++
  }
  return { total: cards.length, new: n, learning: l, review: r, due: dueCount(cards, now), learned: cards.length ? r / cards.length : 0 }
}

// ---------------------------------------------------------------- Karten anlegen

const rid = (): string => (globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`)

export function newCard(init: Pick<Card, 'deckId' | 'front' | 'back'> & Partial<Card>, now = Date.now()): Card {
  return {
    id: rid(), kind: 'basic', image: null, structureId: null, tags: [], favorite: false, difficult: false,
    fsrs: null, due: now, createdAt: now, updatedAt: now, source: null, ...init
  }
}

export function newDeck(init: Pick<Deck, 'name'> & Partial<Deck>, now = Date.now()): Deck {
  return { id: rid(), description: '', builtin: false, color: '#5eead4', createdAt: now, ...init }
}

// ---------------------------------------------------------------- Vorgefertigte Kartensätze

const BUILTIN_CARD_IDS = new Set(BUILTIN_DECKS.flatMap((d) => d.cards.map((c) => c.id)))
export const isBuiltinCard = (c: Pick<Card, 'id'>): boolean => BUILTIN_CARD_IDS.has(c.id)

export function builtinSource(deck: BuiltinDeck, bc: BuiltinCard): string {
  const s = deck.meta.sources[bc.src - 1] ?? deck.meta.sources[0]
  return `${s.title} — Entwurf, nicht fachlich geprüft (Stand ${deck.meta.stand})`
}

export function builtinToCard(deck: BuiltinDeck, bc: BuiltinCard, createdAt: number): Card {
  return {
    id: bc.id, deckId: deck.id, kind: bc.kind, front: bc.front, back: bc.back, image: null, structureId: null,
    tags: bc.tags, favorite: false, difficult: false, fsrs: null, due: createdAt, createdAt, updatedAt: createdAt,
    source: builtinSource(deck, bc)
  }
}

export const BUILTIN_SETTING = 'karteikarten.builtinVersions'

type BuiltinApi = Pick<MedLearnApi, 'decks' | 'cards' | 'settings'>
const defaultApi = (): BuiltinApi => (globalThis as unknown as { window: { medlearn: MedLearnApi } }).window.medlearn

let inflight: Promise<{ added: number }> | null = null

/**
 * Legt die vorgefertigten Kartensätze idempotent an (beim ersten Start).
 * - Bereits angelegte Sätze werden nicht erneut erzeugt, auch nicht, wenn sie gelöscht wurden.
 * - Bei höherer Inhaltsversion werden neue Karten ergänzt und Texte aktualisiert; Lernfortschritt bleibt erhalten.
 * - restore = true stellt gelöschte vorgefertigte Sätze wieder her.
 */
export function ensureBuiltinDecks(api: BuiltinApi = defaultApi(), opts: { restore?: boolean } = {}): Promise<{ added: number }> {
  if (inflight && !opts.restore) return inflight
  const run = (async () => {
    const settings = await api.settings.getAll()
    const raw = settings[BUILTIN_SETTING]
    const versions: Record<string, number> = raw && typeof raw === 'object' ? { ...(raw as Record<string, number>) } : {}
    const decks = await api.decks.list()
    let added = 0
    let changed = false
    const now = Date.now()
    for (const bd of BUILTIN_DECKS) {
      const exists = decks.some((d) => d.id === bd.id)
      const seen = versions[bd.id]
      const create = !exists && (seen === undefined || opts.restore)
      const update = exists && (seen === undefined || seen < bd.version)
      if (!create && !update) continue
      if (create) {
        await api.decks.upsert({ id: bd.id, name: bd.name, description: bd.description, builtin: true, color: bd.color, createdAt: now })
      }
      const current = new Map((create ? [] : await api.cards.list(bd.id)).map((c) => [c.id, c]))
      const batch: Card[] = bd.cards.map((bc, i) => {
        const fresh = builtinToCard(bd, bc, now + i) // stabile Reihenfolge
        const old = current.get(bc.id)
        if (!old) { added++; return fresh }
        return { ...old, kind: fresh.kind, front: fresh.front, back: fresh.back, tags: fresh.tags, source: fresh.source, updatedAt: now }
      })
      await api.cards.upsertMany(batch)
      versions[bd.id] = bd.version
      changed = true
    }
    if (changed) await api.settings.set(BUILTIN_SETTING, versions)
    return { added }
  })()
  if (!opts.restore) inflight = run.finally(() => { inflight = null })
  return run
}

/** Fehlende (gelöschte) vorgefertigte Sätze. */
export async function missingBuiltinDecks(api: Pick<MedLearnApi, 'decks'> = defaultApi()): Promise<BuiltinDeck[]> {
  const ids = new Set((await api.decks.list()).map((d) => d.id))
  return BUILTIN_DECKS.filter((d) => !ids.has(d.id))
}

/** Für Dashboard u. a.: legt ggf. Standardsätze an und zählt die heute fälligen Karten. */
export async function loadDueCount(api: BuiltinApi = defaultApi()): Promise<number> {
  await ensureBuiltinDecks(api)
  return dueCount(await api.cards.list())
}
