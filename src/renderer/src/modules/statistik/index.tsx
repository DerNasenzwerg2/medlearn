import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Award, BookOpenCheck, CalendarCheck, Clock, Flame, Layers, Repeat, Target, Trophy, Compass, Sparkles, Check, ArrowRight, ChartNoAxesColumn } from 'lucide-react'
import type { Card, ModuleId, StatsSummary, TopicStat } from '@shared/api'
import { Bar, Button, Empty, Page, PageHeader, Panel, Pill, Segmented, cx } from '../../design/ui'
import { api } from '../../lib/api'
import { useNav } from '../../lib/nav'
import { computeAchievements, computeLevel, dueCards, ensureBuiltinDecks, isNewCard, longestStreak, topicDomain, XP_RULES, type Achievement } from '../../lib/fsrs'
import { MODULES } from '../registry'
import { BarChart, PercentLine, type BarDatum, type LinePoint } from './charts'
import { Heatmap, MonthCalendar, addDays, localDay, weekday } from './calendar'

const DOMAIN_LABEL: Record<string, string> = Object.fromEntries(MODULES.flatMap((m) => [[m.id, m.label], ...(m.domain ? [[m.domain, m.label]] : [])]))
const domainLabel = (d: string): string => DOMAIN_LABEL[d] ?? cap(d)
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1)
const humanize = (s: string): string => cap(s.replace(/[-_]+/g, ' '))
function topicLabel(topic: string): { domain: string; area: string } {
  const [d, ...rest] = topic.split('.')
  return { domain: domainLabel(d), area: rest.length ? humanize(rest.join(' · ')) : 'Allgemein' }
}

export function fmtDuration(sec: number): string {
  if (sec > 0 && sec < 60) return '< 1 Min.'
  const m = Math.round(sec / 60)
  if (m < 60) return `${m} Min.`
  const h = Math.floor(m / 60)
  return m % 60 ? `${h} Std. ${m % 60} Min.` : `${h} Std.`
}
const pct = (c: number, n: number): number => (n ? Math.round((c / n) * 100) : 0)

export default function Statistik() {
  const [s, setS] = useState<StatsSummary | null>(null)
  const [cards, setCards] = useState<Card[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        await ensureBuiltinDecks(api)
        const [sum, cs] = await Promise.all([api.stats.summary(), api.cards.list()])
        if (alive) { setS(sum); setCards(cs) }
      } catch (e) { if (alive) setError((e as Error).message) }
    })()
    return () => { alive = false }
  }, [])

  return (
    <Page>
      <PageHeader eyebrow="Fortschritt" title="Lernstatistik"
        subtitle="Alle Werte stammen ausschließlich aus deiner tatsächlichen Lernaktivität auf diesem Gerät." />
      {error ? <Empty title="Statistik konnte nicht geladen werden">{error}</Empty> : !s ? <div className="h-[60vh]" /> : <Content s={s} cards={cards} />}
    </Page>
  )
}

function Content({ s, cards }: { s: StatsSummary; cards: Card[] }) {
  const go = useNav((st) => st.go)
  const now = new Date()
  const dayMap = useMemo(() => new Map(s.days.map((d) => [d.date, d])), [s.days])
  const hasActivity = s.totals.answers > 0 || s.totals.seconds > 0
  const longest = Math.max(s.streak, longestStreak(s.days.filter((d) => d.seconds > 0 || d.answers > 0).map((d) => d.date)))
  const weekStart = addDays(now, -weekday(now))
  const weekSec = s.days.filter((d) => d.date >= localDay(weekStart)).reduce((a, d) => a + d.seconds, 0)
  const todaySec = dayMap.get(localDay(now))?.seconds ?? 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-5 gap-px overflow-hidden rounded-[var(--radius-card)] bg-line hairline max-xl:grid-cols-3">
        <Kpi icon={<Clock size={14} />} label="Gesamtlernzeit" value={<DurationValue sec={s.totals.seconds} />} hint={`heute ${fmtDuration(todaySec)}`} />
        <Kpi icon={<CalendarCheck size={14} />} label="Diese Woche" value={<DurationValue sec={weekSec} />} hint="seit Montag" />
        <Kpi icon={<Flame size={14} />} label="Lernserie" value={`${s.streak} ${s.streak === 1 ? 'Tag' : 'Tage'}`} hint={`längste: ${longest}`} />
        <Kpi icon={<Target size={14} />} label="Trefferquote" value={s.totals.answers ? `${pct(s.totals.correct, s.totals.answers)} %` : '–'} hint={`${s.totals.correct} von ${s.totals.answers} richtig`} />
        <Kpi icon={<Repeat size={14} />} label="Kartenwiederholungen" value={String(s.totals.reviews)} hint="insgesamt" />
      </div>

      {!hasActivity && (
        <Empty icon={<ChartNoAxesColumn size={28} />} title="Noch keine Lernaktivität">
          Sobald du Karteikarten wiederholst oder Fragen in den Modulen beantwortest, erscheinen hier Lernzeit, Trefferquote, Wissensentwicklung und deine Stärken und Schwächen.
          <div className="mt-5 flex justify-center gap-2">
            <Button variant="primary" icon={<Layers size={15} />} onClick={() => go('karteikarten')}>Karteikarten lernen</Button>
            <Button onClick={() => go('anatomie')}>Anatomie üben</Button>
          </div>
        </Empty>
      )}

      {hasActivity && (
        <div className="grid grid-cols-[1.6fr_1fr] gap-6 max-xl:grid-cols-1">
          <StudyTime dayMap={dayMap} now={now} />
          <RightWrong s={s} />
        </div>
      )}
      {hasActivity && <Knowledge dayMap={dayMap} now={now} />}

      <Panel title="Lernkalender">
        <div className="grid grid-cols-[1fr_300px] gap-10 max-xl:grid-cols-1">
          <div className="min-w-0"><Heatmap days={dayMap} now={now} /></div>
          <MonthCalendar days={dayMap} now={now} />
        </div>
      </Panel>

      {hasActivity && (
        <div className="grid grid-cols-2 gap-6 max-xl:grid-cols-1">
          <Domains topics={s.topics} />
          <StrengthsWeaknesses topics={s.topics} />
        </div>
      )}

      <Review s={s} cards={cards} />

      <div className="grid grid-cols-[1fr_2fr] gap-6 max-xl:grid-cols-1">
        <LevelPanel s={s} />
        <Achievements list={computeAchievements(s)} />
      </div>
    </div>
  )
}

/** Dauer mit kleinen Einheiten für große Kennzahlen. */
function DurationValue({ sec }: { sec: number }) {
  const u = (t: string) => <span className="ml-1 mr-2 font-sans text-[13px] font-normal text-muted">{t}</span>
  if (sec > 0 && sec < 60) return <>{'< 1'}{u('Min.')}</>
  const m = Math.round(sec / 60)
  const h = Math.floor(m / 60)
  return h ? <>{h}{u('Std.')}{m % 60 ? <>{m % 60}{u('Min.')}</> : null}</> : <>{m}{u('Min.')}</>
}

function Kpi({ icon, label, value, hint }: { icon: ReactNode; label: string; value: ReactNode; hint?: string }) {
  return (
    <div className="bg-surface px-6 py-5">
      <div className="flex items-center gap-1.5 text-[12px] text-muted"><span className="text-faint">{icon}</span>{label}</div>
      <div className="num mt-2 whitespace-nowrap text-[26px] font-medium tracking-tight text-fg">{value}</div>
      {hint && <div className="mt-0.5 text-[11.5px] text-faint">{hint}</div>}
    </div>
  )
}

/* ---------- Lernzeit ---------- */

function StudyTime({ dayMap, now }: { dayMap: Map<string, StatsSummary['days'][number]>; now: Date }) {
  const [range, setRange] = useState<'tage' | 'wochen'>('tage')
  const data: BarDatum[] = useMemo(() => {
    if (range === 'tage') {
      return Array.from({ length: 21 }, (_, i) => {
        const d = addDays(now, i - 20)
        const sec = dayMap.get(localDay(d))?.seconds ?? 0
        return { key: localDay(d), label: `${d.getDate()}.`, value: sec / 60, highlight: i === 20,
          tip: `${d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' })} · ${fmtDuration(sec)}` }
      })
    }
    const monday = addDays(now, -weekday(now))
    return Array.from({ length: 12 }, (_, i) => {
      const start = addDays(monday, (i - 11) * 7)
      let sec = 0
      for (let k = 0; k < 7; k++) sec += dayMap.get(localDay(addDays(start, k)))?.seconds ?? 0
      return { key: localDay(start), label: `KW ${isoWeek(start)}`, value: sec / 60, highlight: i === 11,
        tip: `Woche ab ${start.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })} · ${fmtDuration(sec)}` }
    })
  }, [range, dayMap, now.toDateString()])
  const total = data.reduce((a, d) => a + d.value, 0)
  return (
    <Panel title={<span>Lernzeit <span className="ml-2 text-faint">Minuten</span></span>}
      action={<Segmented size="sm" value={range} onChange={setRange} options={[{ value: 'tage', label: 'Täglich' }, { value: 'wochen', label: 'Wöchentlich' }]} />}>
      <BarChart data={data} unit="Minuten" labelEvery={range === 'tage' ? 2 : 1} height={210} />
      <div className="mt-3 text-[12px] text-muted">
        {range === 'tage' ? 'Letzte 3 Wochen' : 'Letzte 12 Wochen'}: <span className="num text-fg">{fmtDuration(total * 60)}</span>
        {' · '}Ø <span className="num text-fg">{fmtDuration((total * 60) / data.length)}</span> pro {range === 'tage' ? 'Tag' : 'Woche'}
      </div>
    </Panel>
  )
}

function isoWeek(d: Date): number {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const day = t.getUTCDay() || 7
  t.setUTCDate(t.getUTCDate() + 4 - day)
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1))
  return Math.ceil(((t.getTime() - y0.getTime()) / 86400000 + 1) / 7)
}

/* ---------- Richtig / falsch ---------- */

function RightWrong({ s }: { s: StatsSummary }) {
  const { answers, correct } = s.totals
  const wrong = answers - correct
  const p = answers ? correct / answers : 0
  return (
    <Panel title="Richtig und falsch">
      {answers === 0 ? <p className="text-[13px] text-muted">Noch keine beantworteten Fragen oder bewerteten Karten.</p> : (
        <div>
          <div className="flex items-baseline gap-2"><span className="num text-[44px] font-light text-fg">{Math.round(p * 100)}</span><span className="text-[15px] text-muted">% richtig</span></div>
          <div className="mt-5 flex h-3 gap-[2px] overflow-hidden rounded-full">
            <motion.div className="h-full rounded-l-full bg-ok" initial={{ width: 0 }} animate={{ width: `${p * 100}%` }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
            <div className="h-full flex-1 rounded-r-full bg-err/70" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 text-[12.5px]">
            <div><div className="flex items-center gap-1.5 text-muted"><span className="h-2 w-2 rounded-full bg-ok" />Richtig</div><div className="num mt-1 text-[20px] text-fg">{correct}</div></div>
            <div><div className="flex items-center gap-1.5 text-muted"><span className="h-2 w-2 rounded-full bg-err/70" />Falsch bzw. „Nochmal“</div><div className="num mt-1 text-[20px] text-fg">{wrong}</div></div>
          </div>
          <p className="mt-5 text-[11.5px] leading-relaxed text-faint">Karteikarten zählen als richtig, wenn sie mit Schwer, Gut oder Einfach bewertet wurden.</p>
        </div>
      )}
    </Panel>
  )
}

/* ---------- Wissensentwicklung ---------- */

function Knowledge({ dayMap, now }: { dayMap: Map<string, StatsSummary['days'][number]>; now: Date }) {
  const monday = addDays(now, -weekday(now))
  const data: LinePoint[] = Array.from({ length: 12 }, (_, i) => {
    const start = addDays(monday, (i - 11) * 7)
    let a = 0, c = 0
    for (let k = 0; k < 7; k++) { const d = dayMap.get(localDay(addDays(start, k))); if (d) { a += d.answers; c += d.correct } }
    const label = `KW ${isoWeek(start)}`
    return { key: localDay(start), label, value: a ? c / a : null, tip: a ? `${label} · ${pct(c, a)} % richtig (${a} Antworten)` : `${label} · keine Antworten` }
  })
  const vals = data.filter((d) => d.value !== null)
  const trend = vals.length >= 2 ? Math.round(((vals[vals.length - 1].value as number) - (vals[0].value as number)) * 100) : null
  return (
    <Panel title="Wissensentwicklung – Trefferquote je Woche"
      action={trend !== null && <Pill tone={trend >= 0 ? 'accent' : 'neutral'}>{trend >= 0 ? '+' : '−'}{Math.abs(trend)} Prozentpunkte seit {vals[0].label}</Pill>}>
      {vals.length === 0 ? <p className="text-[13px] text-muted">In den letzten 12 Wochen wurden noch keine Fragen beantwortet.</p> : <PercentLine data={data} height={210} />}
    </Panel>
  )
}

/* ---------- Fachbereiche, Stärken/Schwächen ---------- */

function Domains({ topics }: { topics: TopicStat[] }) {
  const groups = useMemo(() => {
    const m = new Map<string, { answers: number; correct: number; areas: number }>()
    for (const t of topics) {
      const d = topicDomain(t.topic)
      const g = m.get(d) ?? { answers: 0, correct: 0, areas: 0 }
      m.set(d, { answers: g.answers + t.answers, correct: g.correct + (t.correct ?? 0), areas: g.areas + 1 })
    }
    return [...m.entries()].sort((a, b) => b[1].answers - a[1].answers)
  }, [topics])
  return (
    <Panel title="Fortschritt nach Fachbereich">
      {groups.length === 0 ? <p className="text-[13px] text-muted">Noch keine Antworten mit Fachbereichszuordnung.</p> : (
        <ul className="space-y-5">
          {groups.map(([d, g]) => (
            <li key={d}>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-[14px] text-fg">{domainLabel(d)}</span>
                <span className="text-[12px] text-muted"><span className="num text-fg">{pct(g.correct, g.answers)} %</span> · <span className="num">{g.answers}</span> Antworten</span>
              </div>
              <Bar value={g.answers ? g.correct / g.answers : 0} />
            </li>
          ))}
        </ul>
      )}
    </Panel>
  )
}

function StrengthsWeaknesses({ topics }: { topics: TopicStat[] }) {
  const MIN = 5
  const rated = topics.filter((t) => t.answers >= MIN).map((t) => ({ ...t, p: (t.correct ?? 0) / t.answers }))
  const strong = rated.filter((t) => t.p >= 0.8).sort((a, b) => b.p - a.p || b.answers - a.answers).slice(0, 4)
  const weak = rated.filter((t) => t.p < 0.7).sort((a, b) => a.p - b.p || b.answers - a.answers).slice(0, 4)
  const Row = ({ t, tone }: { t: (typeof rated)[number]; tone: 'ok' | 'warn' }) => {
    const l = topicLabel(t.topic)
    return (
      <li className="flex items-center justify-between gap-4 py-2.5">
        <div className="min-w-0"><div className="truncate text-[13.5px] text-fg">{l.area}</div><div className="text-[11.5px] text-faint">{l.domain} · <span className="num">{t.answers}</span> Antworten</div></div>
        <Pill tone={tone}><span className="num">{Math.round(t.p * 100)} %</span></Pill>
      </li>
    )
  }
  return (
    <Panel title="Stärken und Schwächen">
      {rated.length === 0 ? (
        <p className="text-[13px] leading-relaxed text-muted">Für eine belastbare Einschätzung braucht es mindestens {MIN} Antworten pro Themenbereich. Lerne weiter – die Auswertung erscheint automatisch.</p>
      ) : (
        <div className="grid grid-cols-2 gap-8">
          <div>
            <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ok">Stärken</div>
            {strong.length ? <ul className="divide-y divide-line">{strong.map((t) => <Row key={t.topic} t={t} tone="ok" />)}</ul> : <p className="py-2 text-[12.5px] text-faint">Noch kein Bereich mit ≥ 80 % Trefferquote.</p>}
          </div>
          <div>
            <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-warn">Schwächen</div>
            {weak.length ? <ul className="divide-y divide-line">{weak.map((t) => <Row key={t.topic} t={t} tone="warn" />)}</ul> : <p className="py-2 text-[12.5px] text-faint">Kein Bereich unter 70 % – sehr gut.</p>}
          </div>
        </div>
      )}
    </Panel>
  )
}

/* ---------- Wiederholungsbedarf ---------- */

function Review({ s, cards }: { s: StatsSummary; cards: Card[] }) {
  const go = useNav((st) => st.go)
  const due = useMemo(() => dueCards(cards), [cards])
  const fresh = due.filter(isNewCard).length
  const byId = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards])
  const weak = s.weakItems.slice(0, 6)
  const moduleLabel = (m: ModuleId): string => MODULES.find((x) => x.id === m)?.label ?? m
  return (
    <Panel title="Wiederholungsbedarf">
      <div className="grid grid-cols-[300px_1fr] gap-10 max-xl:grid-cols-1">
        <div>
          <div className="text-[12px] text-muted">Heute fällige Karteikarten</div>
          <div className="num mt-1 text-[52px] font-light leading-none text-fg">{due.length}</div>
          <div className="mt-2 text-[12.5px] text-muted"><span className="num">{due.length - fresh}</span> Wiederholungen · <span className="num">{fresh}</span> neu</div>
          <Button className="mt-5" variant={due.length ? 'primary' : 'subtle'} icon={<Layers size={15} />} disabled={!due.length}
            onClick={() => go('karteikarten', { start: '1', mode: 'due' })}>{due.length ? 'Jetzt wiederholen' : 'Nichts fällig'}</Button>
        </div>
        <div>
          <div className="mb-2 text-[12px] text-muted">Häufig falsch beantwortet</div>
          {weak.length === 0 ? <p className="text-[13px] text-faint">Keine auffälligen Wissenslücken – oder noch zu wenige Antworten.</p> : (
            <ul className="divide-y divide-line">
              {weak.map((w) => {
                const card = w.module === 'karteikarten' ? byId.get(w.itemId) : undefined
                const label = card ? card.front.replace(/\{\{c\d+::([\s\S]*?)(::[\s\S]*?)?\}\}/g, '[…]') : w.topic ? topicLabel(w.topic).area + ' · ' + humanize(w.itemId) : humanize(w.itemId)
                return (
                  <li key={w.module + w.itemId}>
                    <button onClick={() => go(w.module)} className="group flex w-full items-center gap-4 py-2.5 text-left">
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13.5px] text-fg">{label}</div>
                        <div className="text-[11.5px] text-faint">{moduleLabel(w.module)} · <span className="num">{w.correct}/{w.answers}</span> richtig{!w.lastCorrect && ' · zuletzt falsch'}</div>
                      </div>
                      <span className="num text-[12px] text-warn">{pct(w.correct, w.answers)} %</span>
                      <ArrowRight size={14} className="text-faint transition-colors group-hover:text-fg" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </Panel>
  )
}

/* ---------- Level und Erfolge ---------- */

function LevelPanel({ s }: { s: StatsSummary }) {
  const l = computeLevel(s)
  return (
    <Panel title="Level">
      <div className="flex items-end gap-4">
        <div className="font-serif text-[76px] leading-[0.9] text-fg">{l.level}</div>
        <div className="pb-1.5">
          <div className="text-[14px] text-fg">{l.title}</div>
          <div className="num text-[12px] text-muted">{l.xp.toLocaleString('de-DE')} XP</div>
        </div>
      </div>
      <Bar value={l.progress} className="mt-6" />
      <div className="mt-2 flex justify-between text-[11.5px] text-faint">
        <span>Level {l.level}</span>
        <span className="num">noch {(l.nextLevelXp - l.xp).toLocaleString('de-DE')} XP bis Level {l.level + 1}</span>
      </div>
      <p className="mt-6 text-[11.5px] leading-relaxed text-faint">
        XP: richtige Antwort {XP_RULES.correct}, falsche Antwort {XP_RULES.wrong}, Kartenwiederholung +{XP_RULES.review}, Lernminute {XP_RULES.minute}.
      </p>
    </Panel>
  )
}

const ACH_ICON: Record<string, ReactNode> = {
  first: <Sparkles size={15} />, streak3: <Flame size={15} />, streak7: <Flame size={15} />, streak30: <Flame size={15} />,
  hour1: <Clock size={15} />, hour10: <Clock size={15} />, reviews100: <Repeat size={15} />, reviews1000: <Repeat size={15} />,
  correct500: <BookOpenCheck size={15} />, domains3: <Compass size={15} />, accuracy: <Target size={15} />
}

function Achievements({ list }: { list: Achievement[] }) {
  const n = list.filter((a) => a.achieved).length
  return (
    <Panel title="Erfolge" action={<span className="num text-[12px] text-muted"><Trophy size={12} className="mr-1 inline" />{n} / {list.length}</span>}>
      <div className="grid grid-cols-2 gap-x-8 gap-y-1 max-2xl:grid-cols-1">
        {list.map((a) => (
          <div key={a.id} className="flex items-center gap-3.5 py-2.5">
            <span className={cx('grid h-9 w-9 shrink-0 place-items-center rounded-full hairline', a.achieved ? 'bg-accent-dim text-accent' : 'bg-raised text-faint')}>
              {a.achieved ? <Check size={15} /> : ACH_ICON[a.id] ?? <Award size={15} />}
            </span>
            <div className="min-w-0 flex-1">
              <div className={cx('text-[13.5px]', a.achieved ? 'text-fg' : 'text-muted')}>{a.title}</div>
              <div className="truncate text-[11.5px] text-faint">{a.description}</div>
              {!a.achieved && a.progress > 0 && <Bar value={a.progress} className="mt-1.5 h-1 max-w-[180px]" color="var(--color-muted)" />}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}
