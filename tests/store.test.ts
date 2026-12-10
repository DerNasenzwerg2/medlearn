import { describe, expect, it } from 'vitest'
import { Store, localDay } from '../src/main/db'
import type { Card, Deck, MedLearnApi } from '../src/shared/api'
import { applyReview, ensureBuiltinDecks, newCard, newDeck, Rating, BUILTIN_SETTING, dueCount } from '../src/renderer/src/lib/fsrs'
import { BUILTIN_DECKS } from '../src/renderer/src/content/karteikarten'

const DAY = 86400000
const NOW = new Date('2026-12-10T12:00:00').getTime()

function deck(id = 'd1'): Deck { return { id, name: 'Testsatz', description: '', builtin: false, color: '#5eead4', createdAt: NOW } }
function card(id: string, deckId = 'd1'): Card { return newCard({ id, deckId, front: `Frage ${id}`, back: 'Antwort', tags: ['t'] }, NOW) }

/** Fake-API über einen echten Store, für ensureBuiltinDecks. */
function storeApi(s: Store): Pick<MedLearnApi, 'decks' | 'cards' | 'settings'> {
  return {
    settings: { getAll: async () => s.getSettings(), set: async (k, v) => s.setSetting(k, v) },
    decks: { list: async () => s.listDecks(), upsert: async (d) => s.upsertDeck(d), remove: async (id) => s.removeDeck(id) },
    cards: {
      list: async (id) => s.listCards(id), upsert: async (c) => s.upsertCard(c), upsertMany: async (c) => s.upsertCards(c),
      remove: async (id) => s.removeCard(id), review: async (e, c) => s.review(e, c)
    }
  }
}

describe('Store – Aktivität und Statistik', () => {
  it('summary: Zeiten, Antworten, Themen, Serie', () => {
    const s = new Store(':memory:')
    for (let i = 0; i < 4; i++) {
      s.logActivity({ module: 'anatomie', kind: 'session', durationMs: 120_000 }, NOW - i * DAY)
      s.logActivity({ module: 'anatomie', kind: 'answer', topic: 'anatomie.skelett', itemId: 'femur', correct: i % 2 === 0 }, NOW - i * DAY)
    }
    s.logActivity({ module: 'kommunikation', kind: 'answer', topic: 'kommunikation.vier-seiten', itemId: 'q1', correct: true }, NOW - 10 * DAY)
    const sum = s.summary(NOW)
    expect(sum.totals).toEqual({ seconds: 480, answers: 5, correct: 3, reviews: 0 })
    expect(sum.streak).toBe(4)
    expect(sum.days.find((d) => d.date === localDay(NOW))).toMatchObject({ seconds: 120, answers: 1, correct: 1 })
    expect(sum.topics.map((t) => t.topic).sort()).toEqual(['anatomie.skelett', 'kommunikation.vier-seiten'])
    expect(sum.weakItems.map((w) => w.itemId)).toContain('femur')
  })

  it('Serie: heute darf fehlen, Lücke beendet die Serie', () => {
    const s = new Store(':memory:')
    s.logActivity({ module: 'anatomie', kind: 'session', durationMs: 1000 }, NOW - DAY)
    s.logActivity({ module: 'anatomie', kind: 'session', durationMs: 1000 }, NOW - 2 * DAY)
    s.logActivity({ module: 'anatomie', kind: 'session', durationMs: 1000 }, NOW - 4 * DAY)
    expect(s.summary(NOW).streak).toBe(2)
    expect(new Store(':memory:').summary(NOW).streak).toBe(0)
  })
})

describe('Store – Karteikarten', () => {
  it('upsert ändert bestehende Karten und behält Felder', () => {
    const s = new Store(':memory:')
    s.upsertDeck(deck())
    const c = { ...card('c1'), image: 'data:image/png;base64,AAAA', structureId: 'FMA9611', favorite: true }
    s.upsertCard(c)
    s.upsertCard({ ...c, front: 'Neu', tags: ['a', 'b'] })
    const list = s.listCards('d1')
    expect(list).toHaveLength(1)
    expect(list[0]).toMatchObject({ front: 'Neu', tags: ['a', 'b'], favorite: true, structureId: 'FMA9611', image: 'data:image/png;base64,AAAA' })
  })

  it('review speichert Karte, Protokoll und Aktivität', () => {
    const s = new Store(':memory:')
    s.upsertDeck(deck())
    const c = card('c1')
    s.upsertCard(c)
    const { card: upd, entry } = applyReview(c, Rating.Good, new Date(NOW), 3000)
    s.review(entry, upd)
    expect(s.listCards()[0].fsrs).toBe(upd.fsrs)
    expect(s.listCards()[0].due).toBe(upd.due)
    const log = s.db.prepare('SELECT * FROM review_log').all() as { card_id: string; rating: number }[]
    expect(log).toEqual([expect.objectContaining({ card_id: 'c1', rating: Rating.Good })])
    const sum = s.summary(NOW)
    expect(sum.totals.reviews).toBe(1)
    expect(sum.totals.correct).toBe(1)
    const again = applyReview(upd, Rating.Again, new Date(NOW + 1000))
    s.review(again.entry, again.card)
    expect(s.summary(NOW + 2000).totals).toMatchObject({ reviews: 2, answers: 2, correct: 1 })
  })

  it('Löschen eines Satzes entfernt seine Karten', () => {
    const s = new Store(':memory:')
    s.upsertDeck(deck())
    s.upsertCards([card('a'), card('b')])
    s.removeDeck('d1')
    expect(s.listCards()).toHaveLength(0)
  })

  it('Kartensatz Export → Import (Rundreise in einen anderen Store)', () => {
    const a = new Store(':memory:')
    a.upsertDeck(deck())
    const reviewed = applyReview(card('c1'), Rating.Easy, new Date(NOW)).card
    a.upsertCards([reviewed, { ...card('c2'), kind: 'cloze', front: 'Das {{c1::Herz}}' }])
    const file = JSON.parse(JSON.stringify(a.exportDeck('d1')))
    expect(a.exportDeck('fehlt')).toBeNull()
    const b = new Store(':memory:')
    const res = b.importDeck(file)
    expect(res.count).toBe(2)
    expect(b.listDecks()).toEqual(a.listDecks())
    expect(b.listCards('d1')).toEqual(a.listCards('d1'))
  })

  it('ungültige Kartensatz-Datei wirft und lässt Daten unverändert', () => {
    const s = new Store(':memory:')
    s.upsertDeck(deck())
    s.upsertCards([card('c1')])
    const before = { decks: s.listDecks(), cards: s.listCards() }
    expect(() => s.importDeck({ format: 'etwas-anderes' })).toThrow()
    expect(() => s.importDeck(null)).toThrow()
    // gültiger Kopf, aber eine fehlerhafte Karte → nichts darf übernommen werden
    expect(() => s.importDeck({ format: 'medlearn-deck', version: 1, deck: deck('d2'), cards: [card('x'), { id: 'kaputt' }] })).toThrow()
    expect({ decks: s.listDecks(), cards: s.listCards() }).toEqual(before)
  })

  it('Gesamtexport → Import ist verlustfrei, ungültige Datei ändert nichts', () => {
    const a = new Store(':memory:')
    a.setSetting('userName', 'Test')
    a.upsertDeck(deck())
    a.upsertCards([card('c1')])
    a.logActivity({ module: 'anatomie', kind: 'answer', topic: 'anatomie.skelett', itemId: 'x', correct: true }, NOW)
    const exp = JSON.parse(JSON.stringify(a.exportAll()))
    const b = new Store(':memory:')
    b.importAll(exp)
    expect(b.exportAll().tables).toEqual(a.exportAll().tables)
    expect(() => b.importAll({ format: 'x' } as never)).toThrow()
    expect(b.exportAll().tables).toEqual(a.exportAll().tables)
  })
})

describe('Vorgefertigte Kartensätze anlegen', () => {
  it('idempotent, gelöschte Sätze bleiben gelöscht, Wiederherstellen möglich, Fortschritt bleibt', async () => {
    const s = new Store(':memory:')
    const api = storeApi(s)
    const total = BUILTIN_DECKS.reduce((n, d) => n + d.cards.length, 0)
    expect((await ensureBuiltinDecks(api)).added).toBe(total)
    expect((await ensureBuiltinDecks(api)).added).toBe(0)
    expect(s.listCards()).toHaveLength(total)
    expect(s.listDecks().every((d) => d.builtin)).toBe(true)
    expect(s.listCards().every((c) => c.source?.includes('Entwurf'))).toBe(true)

    // Fortschritt einer Karte bleibt bei erneutem Lauf / Versionswechsel erhalten
    const c = s.listCards()[0]
    const r = applyReview(c, Rating.Good, new Date(NOW))
    s.review(r.entry, r.card)
    s.setSetting(BUILTIN_SETTING, { ...(s.getSettings()[BUILTIN_SETTING] as object), [c.deckId]: 0 })
    await ensureBuiltinDecks(api)
    expect(s.listCards().find((x) => x.id === c.id)?.fsrs).toBe(r.card.fsrs)

    const first = BUILTIN_DECKS[0].id
    s.removeDeck(first)
    await ensureBuiltinDecks(api)
    expect(s.listDecks().some((d) => d.id === first)).toBe(false)
    await ensureBuiltinDecks(api, { restore: true })
    expect(s.listDecks().some((d) => d.id === first)).toBe(true)
    expect(dueCount(s.listCards(), NOW)).toBeGreaterThan(0)
  })

  it('newDeck erzeugt eigenen Satz', () => {
    const d = newDeck({ name: 'Mein Satz' })
    expect(d.builtin).toBe(false)
    expect(d.id).toBeTruthy()
  })
})
