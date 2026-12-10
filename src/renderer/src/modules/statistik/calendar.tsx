import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { DayStat } from '@shared/api'
import { cx } from '../../design/ui'
import { Tip, useWidth } from './charts'

export function localDay(ts: number | Date): string {
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export const addDays = (d: Date, n: number): Date => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
/** Montag = 0 */
export const weekday = (d: Date): number => (d.getDay() + 6) % 7

/** Aktivitätswert eines Tages in Minuten (Lernzeit; ersatzweise ca. 30 s pro Antwort). */
export const dayMinutes = (s?: DayStat): number => (s ? Math.max(s.seconds / 60, s.answers * 0.5) : 0)
export function level(min: number): 0 | 1 | 2 | 3 | 4 {
  if (min <= 0) return 0
  if (min < 5) return 1
  if (min < 15) return 2
  if (min < 30) return 3
  return 4
}
/** Ruhige Teal-Abstufungen (eine Farbe, zunehmende Deckkraft). */
export const LEVEL_FILL = ['var(--color-raised)', 'rgb(94 234 212 / 0.22)', 'rgb(94 234 212 / 0.42)', 'rgb(94 234 212 / 0.68)', 'rgb(94 234 212 / 0.95)']
const MONTHS = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']
const MONTHS_LONG = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']

export function dayTip(date: Date, s?: DayStat): string {
  const d = date.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  if (!s || (!s.seconds && !s.answers)) return `${d} · keine Aktivität`
  const parts = [s.seconds >= 60 ? `${Math.round(s.seconds / 60)} Min.` : s.seconds > 0 ? '< 1 Min.' : null, s.answers ? `${s.answers} Antworten, ${Math.round((s.correct / s.answers) * 100)} % richtig` : null].filter(Boolean)
  return `${d} · ${parts.join(' · ')}`
}

/** GitHub-artige Aktivitäts-Heatmap über 52 Wochen (+ laufende Woche). */
export function Heatmap({ days, now = new Date() }: { days: Map<string, DayStat>; now?: Date }) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<{ x: number; y: number; text: string } | null>(null)
  const weeks = 53
  const gap = 3
  const left = 26
  const cell = Math.max(8, Math.min(15, Math.floor((width - left) / weeks) - gap))
  const start = addDays(now, -(weekday(now) + (weeks - 1) * 7))
  const cols = useMemo(() => Array.from({ length: weeks }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(start, w * 7 + d))), [start.getTime()])
  const today = localDay(now)
  const top = 18
  return (
    <div ref={ref} className="relative" onMouseLeave={() => setHover(null)}>
      {width > 0 && (
        <svg width={left + weeks * (cell + gap)} height={top + 7 * (cell + gap)} role="img" aria-label="Lernaktivität der letzten 52 Wochen">
          {cols.map((col, w) => {
            const first = col.find((d) => d.getDate() === 1)
            return first && w < weeks - 1 ? <text key={'m' + w} x={left + w * (cell + gap)} y={11} className="fill-[var(--color-faint)] text-[10px]">{MONTHS[first.getMonth()]}</text> : null
          })}
          {['Mo', '', 'Mi', '', 'Fr', '', ''].map((l, i) => l && <text key={l} x={0} y={top + i * (cell + gap) + cell - 2} className="fill-[var(--color-faint)] text-[10px]">{l}</text>)}
          {cols.map((col, w) => col.map((date, d) => {
            const key = localDay(date)
            if (key > today) return null
            const s = days.get(key)
            const x = left + w * (cell + gap)
            const y = top + d * (cell + gap)
            return (
              <rect key={key} x={x} y={y} width={cell} height={cell} rx={3} fill={LEVEL_FILL[level(dayMinutes(s))]}
                stroke={key === today ? 'var(--color-fg)' : 'none'} strokeOpacity={0.5}
                onMouseEnter={() => setHover({ x: x + cell / 2, y, text: dayTip(date, s) })} />
            )
          }))}
        </svg>
      )}
      {hover && <Tip x={hover.x} y={hover.y}>{hover.text}</Tip>}
      <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-faint">
        weniger {LEVEL_FILL.map((f, i) => <span key={i} className="inline-block h-[11px] w-[11px] rounded-[3px]" style={{ background: f }} />)} mehr
      </div>
    </div>
  )
}

/** Monatskalender mit Lerntagen; Klick zeigt Details des Tages. */
export function MonthCalendar({ days, now = new Date() }: { days: Map<string, DayStat>; now?: Date }) {
  const [month, setMonth] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1))
  const [sel, setSel] = useState<string>(localDay(now))
  const first = month
  const offset = weekday(first)
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const today = localDay(now)
  const cells = Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, i) => (i < offset || i >= offset + count ? null : new Date(first.getFullYear(), first.getMonth(), i - offset + 1)))
  const isCurrent = first.getFullYear() === now.getFullYear() && first.getMonth() === now.getMonth()
  const learned = cells.filter((d) => d && dayMinutes(days.get(localDay(d))) > 0).length
  const selDate = new Date(sel + 'T12:00:00')
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-[15px] font-medium text-fg">{MONTHS_LONG[first.getMonth()]} {first.getFullYear()}</div>
          <div className="text-[12px] text-muted"><span className="num">{learned}</span> {learned === 1 ? 'Lerntag' : 'Lerntage'}</div>
        </div>
        <div className="flex gap-1">
          <button aria-label="Vorheriger Monat" onClick={() => setMonth(new Date(first.getFullYear(), first.getMonth() - 1, 1))} className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-raised hover:text-fg"><ChevronLeft size={16} /></button>
          <button aria-label="Nächster Monat" disabled={isCurrent} onClick={() => setMonth(new Date(first.getFullYear(), first.getMonth() + 1, 1))} className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-raised hover:text-fg disabled:opacity-30"><ChevronRight size={16} /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((d) => <div key={d} className="pb-1 text-[10.5px] text-faint">{d}</div>)}
        {cells.map((d, i) => {
          if (!d) return <div key={i} />
          const key = localDay(d)
          const lv = level(dayMinutes(days.get(key)))
          const future = key > today
          return (
            <button key={key} disabled={future} onClick={() => setSel(key)} title={dayTip(d, days.get(key))}
              className={cx('num relative grid aspect-square place-items-center rounded-lg text-[12px] transition-colors',
                future ? 'text-faint/50' : lv >= 3 ? 'text-ink' : 'text-fg', sel === key && 'ring-1 ring-fg/60', key === today && sel !== key && 'ring-1 ring-accent/60')}
              style={{ background: future ? 'transparent' : LEVEL_FILL[lv] }}>
              {d.getDate()}
            </button>
          )
        })}
      </div>
      <div className="mt-4 min-h-[36px] rounded-xl bg-raised/60 px-3.5 py-2.5 text-[12px] text-muted hairline">{dayTip(selDate, days.get(sel))}</div>
    </div>
  )
}
