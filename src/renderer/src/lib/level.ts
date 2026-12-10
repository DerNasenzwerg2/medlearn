// Dezentes Level- und Erfolgssystem – ausschließlich aus echten Lerndaten (StatsSummary) berechnet.
import type { StatsSummary } from '@shared/api'

/** XP-Regeln: richtige Antwort 10, falsche Antwort 3 (Anstrengung zählt), Kartenwiederholung +2, Lernminute 2. */
export const XP_RULES = { correct: 10, wrong: 3, review: 2, minute: 2 } as const

export function computeXp(s: Pick<StatsSummary, 'totals'>): number {
  const t = s.totals
  const wrong = Math.max(0, t.answers - t.correct)
  return Math.round(t.correct * XP_RULES.correct + wrong * XP_RULES.wrong + t.reviews * XP_RULES.review + Math.floor(t.seconds / 60) * XP_RULES.minute)
}

/** Gesamt-XP, ab der ein Level erreicht ist (Level 1 = 0 XP; leicht progressiv). */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0
  return Math.round(100 * Math.pow(level - 1, 1.8))
}

export interface LevelInfo {
  xp: number
  level: number
  /** XP-Schwelle des aktuellen Levels */
  levelXp: number
  /** XP-Schwelle des nächsten Levels */
  nextLevelXp: number
  /** Fortschritt im aktuellen Level, 0..1 */
  progress: number
  title: string
}

const TITLES: [number, string][] = [[1, 'Einstieg'], [3, 'Grundlagen'], [6, 'Aufbau'], [10, 'Vertiefung'], [15, 'Routine'], [22, 'Expertise']]

export function levelFromXp(xp: number): LevelInfo {
  let level = 1
  while (xpForLevel(level + 1) <= xp) level++
  const levelXp = xpForLevel(level)
  const nextLevelXp = xpForLevel(level + 1)
  const title = [...TITLES].reverse().find(([l]) => level >= l)?.[1] ?? 'Einstieg'
  return { xp, level, levelXp, nextLevelXp, progress: (xp - levelXp) / (nextLevelXp - levelXp), title }
}

export function computeLevel(s: Pick<StatsSummary, 'totals'>): LevelInfo { return levelFromXp(computeXp(s)) }

/** Längste Serie aufeinanderfolgender Lerntage innerhalb der gelieferten Tage. */
export function longestStreak(dates: string[]): number {
  const sorted = [...new Set(dates)].sort()
  let best = 0
  let run = 0
  let prev: number | null = null
  for (const d of sorted) {
    const t = Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10))
    run = prev !== null && t - prev === 86400000 ? run + 1 : 1
    best = Math.max(best, run)
    prev = t
  }
  return best
}

export interface Achievement {
  id: string
  title: string
  description: string
  achieved: boolean
  current: number
  target: number
  /** 0..1 */
  progress: number
}

/** Bereichs-Präfix eines Topics („anatomie.skelett“ → „anatomie“). */
export const topicDomain = (topic: string): string => topic.split('.')[0]

export function computeAchievements(s: StatsSummary): Achievement[] {
  const t = s.totals
  const longest = Math.max(longestStreak(s.days.filter((d) => d.seconds > 0 || d.answers > 0).map((d) => d.date)), s.streak)
  const domains = new Set(s.topics.filter((x) => x.answers > 0).map((x) => topicDomain(x.topic))).size
  const hours = t.seconds / 3600
  const accuracy = t.answers ? t.correct / t.answers : 0
  const def = (id: string, title: string, description: string, current: number, target: number, extra = true): Achievement => ({
    id, title, description, current, target, achieved: current >= target && extra, progress: Math.min(1, current / target)
  })
  return [
    def('first', 'Erster Schritt', 'Die erste Frage oder Karte beantwortet.', t.answers, 1),
    def('streak3', '3-Tage-Serie', 'An drei aufeinanderfolgenden Tagen gelernt.', longest, 3),
    def('streak7', '7-Tage-Serie', 'Eine Woche lang jeden Tag gelernt.', longest, 7),
    def('streak30', '30-Tage-Serie', 'Einen Monat lang jeden Tag gelernt.', longest, 30),
    def('hour1', 'Erste Lernstunde', 'Insgesamt eine Stunde aktive Lernzeit.', hours, 1),
    def('hour10', '10 Lernstunden', 'Insgesamt zehn Stunden aktive Lernzeit.', hours, 10),
    def('reviews100', '100 Wiederholungen', '100 Karteikarten wiederholt.', t.reviews, 100),
    def('reviews1000', '1.000 Wiederholungen', '1.000 Karteikarten wiederholt.', t.reviews, 1000),
    def('correct500', '500 richtige Antworten', '500 Fragen und Karten richtig beantwortet.', t.correct, 500),
    def('domains3', 'Breites Fundament', 'In drei Fachbereichen geübt.', domains, 3),
    { ...def('accuracy', 'Treffsicher', 'Mindestens 85 % Trefferquote bei 200 oder mehr Antworten.', Math.min(t.answers, 200), 200, accuracy >= 0.85) }
  ]
}
