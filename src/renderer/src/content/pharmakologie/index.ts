// Modul „Pharmakologie“ – Inhalte
import type { Wirkstoff } from './types'
import { ANALGETIKA } from './wirkstoffe/analgetika'
import { ANTIBIOTIKA } from './wirkstoffe/antibiotika'
import { HERZKREISLAUF } from './wirkstoffe/herzkreislauf'
import { GERINNUNG } from './wirkstoffe/gerinnung'
import { PSYCHE } from './wirkstoffe/psyche'
import { STOFFWECHSEL } from './wirkstoffe/stoffwechsel'
import { NOTFALL } from './wirkstoffe/notfall'
import { GRUPPEN } from './gruppen'

export * from './types'
export * from './gruppen'
export * from './quellen'
export { QUIZ, QUIZ_META } from './quiz'
export { ENDUNGS_BEISPIELE } from './endungen'

const reihenfolge = new Map(GRUPPEN.map((g, i) => [g.id, i]))

/** Alle Wirkstoffe, sortiert nach Gruppe (Reihenfolge wie GRUPPEN) und Name */
export const WIRKSTOFFE: Wirkstoff[] = [...ANALGETIKA, ...ANTIBIOTIKA, ...HERZKREISLAUF, ...GERINNUNG, ...PSYCHE, ...STOFFWECHSEL, ...NOTFALL]
  .sort((a, b) => (reihenfolge.get(a.gruppe)! - reihenfolge.get(b.gruppe)!) || a.name.localeCompare(b.name, 'de'))

export const WIRKSTOFF: Record<string, Wirkstoff> = Object.fromEntries(WIRKSTOFFE.map((w) => [w.id, w]))

const norm = (s: string): string => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss')

/** Volltextsuche über Wirkstoff, Gruppe, Untergruppe und Indikation; alle Wörter müssen vorkommen. */
export function sucheWirkstoffe(q: string, liste: Wirkstoff[] = WIRKSTOFFE): Wirkstoff[] {
  const woerter = norm(q).split(/\s+/).filter(Boolean)
  if (!woerter.length) return liste
  const gruppen = new Map(GRUPPEN.map((g) => [g.id, `${g.name} ${g.klasse}`]))
  return liste
    .map((w) => {
      const name = norm(w.name)
      const heu = norm([w.name, w.untergruppe, gruppen.get(w.gruppe), ...w.indikationen].join(' '))
      if (!woerter.every((x) => heu.includes(x))) return null
      const score = name.startsWith(woerter[0]) ? 0 : name.includes(woerter[0]) ? 1 : 2
      return { w, score }
    })
    .filter((x): x is { w: Wirkstoff; score: number } => x !== null)
    .sort((a, b) => a.score - b.score)
    .map((x) => x.w)
}
