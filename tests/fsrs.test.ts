import { describe, expect, it } from 'vitest'
import { createEmptyCard } from 'ts-fsrs'
import {
  applyReview, dueCards, dueCount, formatInterval, newCard, parseFsrs, previewIntervals, serializeFsrs, cardStage,
  Rating, State, computeLevel, computeAchievements, levelFromXp, longestStreak, xpForLevel, NEW_PER_DAY
} from '../src/renderer/src/lib/fsrs'
import { BUILTIN_DECKS } from '../src/renderer/src/content/karteikarten'
import { parseCloze, clozeToPlain, clozeGapCount, clozeNumbers, nextClozeNumber, wrapCloze } from '../src/renderer/src/modules/karteikarten/cloze'
import type { StatsSummary } from '../src/shared/api'

const T0 = new Date('2026-12-01T09:00:00.000Z')

describe('FSRS-Serialisierung', () => {
  it('Rundreise erhält alle Felder inkl. Datumswerten', () => {
    const c = newCard({ deckId: 'd', front: 'F', back: 'B' }, T0.getTime())
    const r1 = applyReview(c, Rating.Good, T0).card
    const r2 = applyReview(r1, Rating.Good, new Date(r1.due)).card
    const parsed = parseFsrs(r2.fsrs)
    const again = parseFsrs(serializeFsrs(parsed.card, parsed.firstReview))
    expect(again).toEqual(parsed)
    expect(parsed.card.due).toBeInstanceOf(Date)
    expect(parsed.card.due.getTime()).toBe(r2.due)
    expect(parsed.card.last_review?.toISOString()).toBe(new Date(r1.due).toISOString())
    expect(parsed.firstReview?.toISOString()).toBe(T0.toISOString())
    const raw = JSON.parse(r2.fsrs!)
    expect(typeof raw.due).toBe('string')
    expect(raw.due).toMatch(/^\d{4}-\d{2}-\d{2}T/)
  })

  it('serialisiert eine leere ts-fsrs-Karte verlustfrei', () => {
    const empty = createEmptyCard(T0)
    const back = parseFsrs(serializeFsrs(empty)).card
    expect(back.due.getTime()).toBe(empty.due.getTime())
    expect(back.state).toBe(State.New)
    expect(back.last_review).toBeUndefined()
  })

  it('beschädigter Zustand → neue Karte statt Absturz', () => {
    expect(parseFsrs('{kaputt', T0).card.state).toBe(State.New)
    expect(parseFsrs(JSON.stringify({ due: 'nope' }), T0).card.state).toBe(State.New)
    expect(parseFsrs(null, T0).firstReview).toBeNull()
  })
})

describe('FSRS-Planung', () => {
  it('neue Karte: Intervalle steigen mit der Bewertung, Vorschau = tatsächliche Planung', () => {
    const c = newCard({ deckId: 'd', front: 'F', back: 'B' }, T0.getTime())
    const p = previewIntervals(c, T0)
    expect(p[Rating.Again].ms).toBeLessThanOrEqual(p[Rating.Hard].ms)
    expect(p[Rating.Hard].ms).toBeLessThanOrEqual(p[Rating.Good].ms)
    expect(p[Rating.Good].ms).toBeLessThan(p[Rating.Easy].ms)
    for (const g of [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy] as const) {
      expect(applyReview(c, g, T0).card.due).toBe(p[g].due.getTime())
    }
  })

  it('applyReview liefert Protokolleintrag und Status', () => {
    const c = newCard({ deckId: 'd', front: 'F', back: 'B' }, T0.getTime())
    const { card, entry } = applyReview(c, Rating.Easy, T0, 4200)
    expect(entry).toMatchObject({ cardId: c.id, ts: T0.getTime(), rating: Rating.Easy, elapsedMs: 4200 })
    expect(JSON.parse(entry.log).review).toBe(T0.toISOString())
    expect(cardStage(card)).toBe('review')
    expect(card.due).toBeGreaterThan(T0.getTime() + 86400000)
    expect(cardStage(c)).toBe('new')
  })

  it('dueCards: fällige Wiederholungen zuerst, neue Karten mit Tageslimit', () => {
    const now = T0.getTime()
    const fresh = Array.from({ length: 30 }, (_, i) => newCard({ deckId: 'd', front: `n${i}`, back: '' }, now - 1000 + i))
    const reviewed = applyReview(newCard({ deckId: 'd', front: 'r', back: '' }, now - 10 * 86400000), Rating.Good, new Date(now - 10 * 86400000)).card
    const notDue = applyReview(newCard({ deckId: 'd', front: 'x', back: '' }, now), Rating.Easy, new Date(now - 3600000)).card
    const list = dueCards([...fresh, reviewed, notDue], now)
    expect(list[0].id).toBe(reviewed.id)
    expect(list).not.toContain(notDue)
    // notDue wurde heute (vor einer Stunde) erstmals gelernt → zählt gegen das Tageslimit
    expect(list.length).toBe(1 + NEW_PER_DAY - 1)
    expect(dueCount([...fresh], now, 5)).toBe(5)
  })

  it('formatInterval', () => {
    expect(formatInterval(30_000)).toBe('< 1 Min.')
    expect(formatInterval(10 * 60000)).toBe('10 Min.')
    expect(formatInterval(3 * 3600000)).toBe('3 Std.')
    expect(formatInterval(86400000)).toBe('1 Tag')
    expect(formatInterval(4 * 86400000)).toBe('4 Tage')
    expect(formatInterval(61 * 86400000)).toBe('2 Mon.')
    expect(formatInterval(365 * 86400000)).toBe('1 J.')
  })
})

describe('Lückentext-Parser', () => {
  it('zerlegt Text und Lücken inkl. Hinweis', () => {
    const s = parseCloze('A {{c1::Herz}} B {{c2::Lunge::Organ}}.')
    expect(s).toEqual([
      { type: 'text', text: 'A ' }, { type: 'gap', n: 1, answer: 'Herz' }, { type: 'text', text: ' B ' },
      { type: 'gap', n: 2, answer: 'Lunge', hint: 'Organ' }, { type: 'text', text: '.' }
    ])
    expect(clozeToPlain('A {{c1::Herz}} B {{c2::Lunge::Organ}}.', 'front')).toBe('A […] B [Organ].')
    expect(clozeToPlain('A {{c1::Herz}} B {{c2::Lunge::Organ}}.', 'back')).toBe('A Herz B Lunge.')
  })
  it('zählt Lücken und vergibt Nummern', () => {
    expect(clozeGapCount('ohne Lücke')).toBe(0)
    expect(clozeNumbers('{{c3::a}} {{c1::b}} {{c3::c}}')).toEqual([1, 3])
    expect(nextClozeNumber('{{c3::a}}')).toBe(4)
    expect(wrapCloze('Das Herz schlägt', 4, 8)).toEqual({ text: 'Das {{c1::Herz}} schlägt', cursor: 16 })
  })
  it('unvollständige Syntax bleibt Text', () => {
    expect(parseCloze('{{c1::offen')).toEqual([{ type: 'text', text: '{{c1::offen' }])
  })
  it('alle vorgefertigten Lückentexte sind gültig', () => {
    for (const d of BUILTIN_DECKS) for (const c of d.cards) if (c.kind === 'cloze') expect(clozeGapCount(c.front), c.id).toBeGreaterThan(0)
  })
})

describe('Vorgefertigte Kartensätze', () => {
  it('haben Quellen, Stand, Entwurfsstatus und eindeutige IDs', () => {
    const ids = new Set<string>()
    for (const d of BUILTIN_DECKS) {
      expect(d.meta.status).toBe('entwurf')
      expect(d.meta.stand).toBe('2026-12')
      expect(d.meta.sources.length).toBeGreaterThan(0)
      expect(d.cards.length).toBeGreaterThanOrEqual(15)
      for (const c of d.cards) {
        expect(ids.has(c.id), c.id).toBe(false)
        ids.add(c.id)
        expect(d.meta.sources[c.src - 1], c.id).toBeDefined()
        expect(c.front.trim()).not.toBe('')
      }
    }
  })
})

describe('Level und Erfolge', () => {
  const summary = (p: Partial<StatsSummary['totals']>, days: string[] = [], streak = 0): StatsSummary => ({
    days: days.map((date) => ({ date, seconds: 600, answers: 1, correct: 1 })), topics: [], weakItems: [], recentItems: [],
    totals: { seconds: 0, answers: 0, correct: 0, reviews: 0, ...p }, streak
  })
  it('Level-Kurve ist monoton und beginnt bei 0 XP', () => {
    expect(xpForLevel(1)).toBe(0)
    for (let l = 1; l < 40; l++) expect(xpForLevel(l + 1)).toBeGreaterThan(xpForLevel(l))
    expect(levelFromXp(0).level).toBe(1)
    expect(levelFromXp(xpForLevel(5)).level).toBe(5)
    expect(levelFromXp(xpForLevel(5) - 1).level).toBe(4)
  })
  it('XP aus Antworten, Wiederholungen und Minuten', () => {
    const l = computeLevel(summary({ answers: 10, correct: 8, reviews: 5, seconds: 600 }))
    expect(l.xp).toBe(8 * 10 + 2 * 3 + 5 * 2 + 10 * 2)
  })
  it('Serien und Erfolge', () => {
    expect(longestStreak(['2026-01-01', '2026-01-02', '2026-01-03', '2026-01-05'])).toBe(3)
    const a = computeAchievements(summary({ answers: 1, correct: 1 }, ['2026-11-01', '2026-11-02', '2026-11-03']))
    expect(a.find((x) => x.id === 'first')?.achieved).toBe(true)
    expect(a.find((x) => x.id === 'streak3')?.achieved).toBe(true)
    expect(a.find((x) => x.id === 'streak7')?.achieved).toBe(false)
    expect(a.length).toBeGreaterThanOrEqual(10)
  })
})
