import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Bone, CalendarClock, Flame, Keyboard, Layers, MessagesSquare, Stethoscope, Target, Sparkles, Check, X } from 'lucide-react'
import type { StatsSummary } from '@shared/api'
import { api } from '../../lib/api'
import { useNav } from '../../lib/nav'
import { useSettings } from '../../lib/settings'
import { logAnswer } from '../../lib/activity'
import { matchTerm } from '../../lib/text'
import { loadDueCount, computeLevel, topicDomain } from '../../lib/fsrs'
import { MODULES, moduleById } from '../registry'
import { CATALOG, structureById, displayName, acceptedTerms, topicFor } from '../../content/anatomie'
import { Page, Panel, Button, ProgressRing, Bar, Pill, Stat, cx } from '../../design/ui'

const DAY = 86400000
const localDay = (t: number): string => {
  const d = new Date(t)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const fmtMin = (sec: number): string => (sec < 3600 ? `${Math.round(sec / 60)} Min.` : `${Math.floor(sec / 3600)} Std. ${Math.round((sec % 3600) / 60)} Min.`)

function greeting(): string {
  const h = new Date().getHours()
  return h < 11 ? 'Guten Morgen' : h < 18 ? 'Guten Tag' : 'Guten Abend'
}

export default function Dashboard() {
  const s = useSettings()
  const go = useNav((n) => n.go)
  const [stats, setStats] = useState<StatsSummary | null>(null)
  const [due, setDue] = useState<number | null>(null)

  useEffect(() => {
    void api.stats.summary().then(setStats)
    void loadDueCount().then(setDue).catch(() => setDue(0))
  }, [])

  if (!s.onboarded) return <Onboarding />
  if (!stats) return <Page><div /></Page>

  const today = stats.days.find((d) => d.date === localDay(Date.now()))
  const todayMin = (today?.seconds ?? 0) / 60
  const goal = s.dailyGoalMin
  const level = computeLevel(stats)

  return (
    <Page>
      {/* Kopf */}
      <header className="mb-10 flex items-end justify-between gap-8">
        <div>
          <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            {new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}
          </div>
          <h1 className="font-serif text-[52px] leading-[1.02] tracking-[-0.01em]">
            {greeting()}{s.userName ? <>, <span className="italic">{s.userName}</span></> : ''}.
          </h1>
          <p className="mt-3 text-[15px] text-muted">
            {todayMin >= goal
              ? 'Dein Tagesziel ist erreicht. Alles Weitere ist Bonus.'
              : due
                ? `${due} Karteikarten warten heute auf dich.`
                : 'Schön, dass du da bist. Wähle unten einen Einstieg.'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Pill tone="accent"><Sparkles size={12} /> Level {level.level} · {level.title}</Pill>
        </div>
      </header>

      {/* Kennzahlen-Reihe */}
      <div className="grid grid-cols-12 gap-5">
        <Panel className="col-span-4 max-xl:col-span-6">
          <div className="flex items-center gap-6">
            <ProgressRing value={todayMin / goal} size={92} stroke={6}>
              <div className="text-center leading-none">
                <div className="num text-[22px]">{Math.floor(todayMin)}</div>
                <div className="mt-1 text-[10px] text-muted">von {goal} Min.</div>
              </div>
            </ProgressRing>
            <div>
              <div className="flex items-center gap-2 text-[12px] text-muted"><Target size={13} /> Heutiges Lernziel</div>
              <div className="mt-2 text-[20px] font-medium">{todayMin >= goal ? 'Erreicht' : `Noch ${Math.max(1, Math.ceil(goal - todayMin))} Minuten`}</div>
              <div className="mt-1 text-[12px] text-faint">Lernzeit heute: {fmtMin(today?.seconds ?? 0)}</div>
            </div>
          </div>
        </Panel>

        <Panel className="col-span-2 max-xl:col-span-3">
          <div className="flex items-center gap-2 text-[12px] text-muted"><Flame size={13} /> Lernserie</div>
          <div className="mt-3 flex items-baseline gap-1.5"><span className="num text-[34px]">{stats.streak}</span><span className="text-muted">{stats.streak === 1 ? 'Tag' : 'Tage'}</span></div>
          <WeekDots days={stats.days} />
        </Panel>

        <Panel className="col-span-3 max-xl:col-span-3">
          <OverallProgress stats={stats} />
        </Panel>

        <Panel className="col-span-3 max-xl:col-span-12">
          <div className="flex items-center gap-2 text-[12px] text-muted"><Layers size={13} /> Anstehende Wiederholungen</div>
          <div className="mt-3 flex items-baseline gap-1.5"><span className="num text-[34px]">{due ?? '–'}</span><span className="text-muted">Karten fällig</span></div>
          <Button className="mt-4" size="sm" variant={due ? 'primary' : 'subtle'} disabled={!due} onClick={() => go('karteikarten', { start: '1', mode: 'due' })} icon={<ArrowRight size={14} />}>
            Jetzt wiederholen
          </Button>
        </Panel>

        {/* Schnellzugriff */}
        <QuickTile className="col-span-4 max-xl:col-span-6" icon={<Keyboard size={18} />} title="Anatomie schreiben" text="Schädelknochen benennen – Deutsch oder Latein." onClick={() => go('anatomie', { mode: 'schreiben', set: 'skull' })} accent />
        <QuickTile className="col-span-4 max-xl:col-span-6" icon={<Bone size={18} />} title="3D-Atlas" text={`${CATALOG.length} Strukturen frei drehen, isolieren und erkunden.`} onClick={() => go('anatomie', { mode: 'atlas' })} />
        <QuickTile className="col-span-4 max-xl:col-span-12" icon={<Stethoscope size={18} />} title="Schockraum-Fälle" text="6 Notfälle mit EKG-Befundung, Monitor und Debriefing." onClick={() => go('notfall', { view: 'faelle' })} />

        {/* Wissensübersicht */}
        <Panel className="col-span-8 max-xl:col-span-12" title="Wissensübersicht" action={<span className="text-[12px] text-faint">Trefferquote je Fachbereich</span>}>
          <KnowledgeMap stats={stats} />
        </Panel>

        {/* Tagesfrage */}
        <Panel className="col-span-4 max-xl:col-span-12" title="Tagesfrage">
          <DailyQuestion />
        </Panel>

        {/* Wochenstatistik */}
        <Panel className="col-span-5 max-xl:col-span-12" title="Diese Woche" action={<button className="no-drag text-[12px] text-muted hover:text-fg" onClick={() => go('statistik')}>Statistik öffnen →</button>}>
          <WeekChart stats={stats} />
        </Panel>

        {/* Wissenslücken & zuletzt */}
        <Panel className="col-span-4 max-xl:col-span-6" title="Persönliche Wissenslücken">
          <ItemList items={stats.weakItems.slice(0, 5)} empty="Noch keine Lücken erkannt. Sie erscheinen, sobald Antworten falsch waren." weak />
        </Panel>
        <Panel className="col-span-3 max-xl:col-span-6" title="Zuletzt bearbeitet">
          <ItemList items={stats.recentItems.slice(0, 5)} empty="Noch nichts bearbeitet." />
        </Panel>

        {/* Empfehlungen + Prüfung */}
        <Panel className="col-span-8 max-xl:col-span-12" title="Empfohlen für dich">
          <Recommendations stats={stats} due={due ?? 0} />
        </Panel>
        <Panel className="col-span-4 max-xl:col-span-12" title="Prüfungsvorbereitung">
          <ExamCountdown />
        </Panel>
      </div>
    </Page>
  )
}

/* ---------------------------------------------------------------- */

function Onboarding() {
  const s = useSettings()
  const [name, setName] = useState(s.userName)
  const [goal, setGoal] = useState(s.dailyGoalMin)
  return (
    <Page>
      <div className="mx-auto mt-[12vh] max-w-xl">
        <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Willkommen bei MedLearn</div>
        <h1 className="font-serif text-[52px] leading-[1.02]">Wie dürfen wir dich nennen?</h1>
        <p className="mt-3 text-[15px] text-muted">Keine Registrierung, kein Konto. Alles bleibt lokal auf diesem Gerät.</p>
        <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Vorname (optional)" maxLength={40}
          className="no-drag mt-8 w-full border-b border-line-strong bg-transparent pb-3 font-serif text-[30px] outline-none placeholder:text-faint focus:border-accent" />
        <div className="mt-10 text-[13px] text-muted">Tägliches Lernziel</div>
        <div className="mt-3 flex gap-2">
          {[10, 15, 30, 60].map((m) => (
            <button key={m} onClick={() => setGoal(m)}
              className={cx('no-drag h-11 flex-1 rounded-2xl text-[14px] hairline transition-colors', goal === m ? 'bg-fg text-ink' : 'bg-raised text-muted hover:text-fg')}>
              {m} Min.
            </button>
          ))}
        </div>
        <Button variant="primary" size="lg" className="mt-10" icon={<ArrowRight size={16} />}
          onClick={() => { s.set('userName', name.trim()); s.set('dailyGoalMin', goal); s.set('onboarded', true) }}>
          Loslegen
        </Button>
        <p className="mt-10 text-[12px] leading-relaxed text-faint">
          MedLearn ist eine Lernsoftware und kein Medizinprodukt. Inhalte, die noch nicht fachlich geprüft wurden, sind als „Entwurf“ gekennzeichnet.
        </p>
      </div>
    </Page>
  )
}

function WeekDots({ days }: { days: StatsSummary['days'] }) {
  const set = new Set(days.filter((d) => d.seconds > 0 || d.answers > 0).map((d) => d.date))
  const now = Date.now()
  return (
    <div className="mt-4 flex gap-1.5">
      {Array.from({ length: 7 }, (_, i) => {
        const t = now - (6 - i) * DAY
        const on = set.has(localDay(t))
        return (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className={cx('h-2 w-2 rounded-full', on ? 'bg-accent' : 'bg-line-strong')} />
            <div className="text-[9.5px] text-faint">{new Date(t).toLocaleDateString('de-DE', { weekday: 'narrow' })}</div>
          </div>
        )
      })}
    </div>
  )
}

/** Gesamtfortschritt: Trefferquote über alle gewerteten Antworten. */
function OverallProgress({ stats }: { stats: StatsSummary }) {
  const answered = stats.totals.answers
  const rate = answered ? stats.totals.correct / answered : 0
  return (
    <div>
      <div className="flex items-center gap-2 text-[12px] text-muted"><Check size={13} /> Gesamter Lernfortschritt</div>
      <div className="mt-3 flex items-baseline gap-1.5"><span className="num text-[34px]">{answered ? Math.round(rate * 100) : '–'}</span><span className="text-muted">{answered ? '% richtig' : 'noch keine Antworten'}</span></div>
      <Bar value={rate} className="mt-3" />
      <div className="mt-2 text-[12px] text-faint">{answered} Antworten · {stats.totals.reviews} Kartenwiederholungen</div>
    </div>
  )
}

function QuickTile({ icon, title, text, onClick, className, accent, badge }: { icon: React.ReactNode; title: string; text: string; onClick: () => void; className?: string; accent?: boolean; badge?: string }) {
  return (
    <motion.button whileHover={{ y: -2 }} transition={{ duration: 0.2 }} onClick={onClick}
      className={cx('no-drag group flex items-center gap-5 rounded-[var(--radius-card)] bg-surface p-6 text-left hairline hover:border-line-strong', className)}>
      <div className={cx('grid h-12 w-12 shrink-0 place-items-center rounded-2xl hairline', accent ? 'bg-anat/10 text-anat' : 'bg-raised text-accent')}>{icon}</div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-[15px] font-medium">{title}{badge && <span className="rounded-full px-1.5 text-[10px] font-normal text-faint hairline">{badge}</span>}</div>
        <div className="mt-1 truncate text-[13px] text-muted">{text}</div>
      </div>
      <ArrowRight size={16} className="text-faint transition-transform group-hover:translate-x-1 group-hover:text-fg" />
    </motion.button>
  )
}

/** Interaktive Wissensübersicht: ein Ring je Fachbereich, Farbe nach Sicherheit. */
function KnowledgeMap({ stats }: { stats: StatsSummary }) {
  const go = useNav((n) => n.go)
  const byDomain = new Map<string, { answers: number; correct: number }>()
  for (const t of stats.topics) {
    const d = topicDomain(t.topic)
    const cur = byDomain.get(d) ?? { answers: 0, correct: 0 }
    cur.answers += t.answers; cur.correct += t.correct
    byDomain.set(d, cur)
  }
  const domains = MODULES.filter((m) => m.domain && m.id !== 'karteikarten')
  return (
    <div className="grid grid-cols-5 gap-x-4 gap-y-6 max-2xl:grid-cols-4">
      {domains.map((m, i) => {
        const v = byDomain.get(m.domain!)
        const rate = v && v.answers ? v.correct / v.answers : 0
        const color = !v ? 'var(--color-faint)' : rate >= 0.8 ? 'var(--color-ok)' : rate >= 0.6 ? 'var(--color-accent)' : 'var(--color-warn)'
        const Icon = m.icon
        return (
          <motion.button key={m.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
            onClick={() => go(m.id)} className="no-drag group flex flex-col items-center gap-2.5 rounded-2xl py-2 hover:bg-raised/60">
            <ProgressRing value={v ? rate : 0} size={62} stroke={4} color={color}>
              <Icon size={18} strokeWidth={1.6} className={m.status === 'planned' ? 'text-faint' : 'text-fg'} />
            </ProgressRing>
            <div className="text-center">
              <div className="text-[12.5px] leading-tight">{m.label}</div>
              <div className="num mt-0.5 text-[11px] text-faint">
                {m.status === 'planned' ? 'bald' : v ? `${Math.round(rate * 100)} % · ${v.answers}` : 'noch offen'}
              </div>
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}

/** Tagesfrage: jeden Tag eine andere Anatomie-Struktur, lateinischen Namen eingeben. */
function DailyQuestion() {
  const tol = useSettings((s) => s.spellingTolerance)
  const todayKey = localDay(Date.now())
  const q = useMemo(() => {
    let h = 0
    for (const c of todayKey) h = (h * 31 + c.charCodeAt(0)) >>> 0
    return CATALOG[h % CATALOG.length]
  }, [todayKey])
  const [input, setInput] = useState('')
  const [result, setResult] = useState<null | { ok: boolean; text: string }>(null)
  const check = (): void => {
    if (!input.trim()) return
    const r = matchTerm(input, acceptedTerms(q, 'la'), tol)
    setResult({ ok: r.ok, text: q.la })
    logAnswer('anatomie', q.id, r.ok, topicFor(q))
  }
  return (
    <div>
      <div className="text-[13px] text-muted">Wie lautet der lateinische Fachbegriff?</div>
      <div className="mt-3 font-serif text-[32px] leading-tight">{displayName(q, 'de')}</div>
      {!result ? (
        <form onSubmit={(e) => { e.preventDefault(); check() }} className="mt-5 flex gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Lateinischer Begriff"
            className="no-drag h-10 flex-1 rounded-full bg-raised px-4 text-[14px] outline-none hairline focus:border-accent" />
          <Button type="submit" variant="primary" disabled={!input.trim()}>Prüfen</Button>
        </form>
      ) : (
        <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
          <div className={cx('flex items-center gap-2 text-[14px]', result.ok ? 'text-ok' : 'text-err')}>
            {result.ok ? <Check size={16} /> : <X size={16} />}{result.ok ? 'Richtig' : 'Nicht ganz'}: <span className="font-serif text-[20px] text-fg">{result.text}</span>
          </div>
          <div className="mt-2 text-[12.5px] leading-relaxed text-muted">{q.lage}</div>
          <ShowInAtlas id={q.id} />
        </motion.div>
      )}
    </div>
  )
}

function ShowInAtlas({ id }: { id: string }) {
  const go = useNav((n) => n.go)
  return <button className="no-drag mt-3 text-[12.5px] text-accent hover:underline" onClick={() => go('anatomie', { mode: 'atlas', structure: id })}>Im 3D-Atlas zeigen →</button>
}

function WeekChart({ stats }: { stats: StatsSummary }) {
  const now = Date.now()
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = localDay(now - (6 - i) * DAY)
    const d = stats.days.find((x) => x.date === date)
    return { date, min: (d?.seconds ?? 0) / 60, answers: d?.answers ?? 0, correct: d?.correct ?? 0 }
  })
  const max = Math.max(15, ...days.map((d) => d.min))
  const totalMin = days.reduce((a, d) => a + d.min, 0)
  const answers = days.reduce((a, d) => a + d.answers, 0)
  const correct = days.reduce((a, d) => a + d.correct, 0)
  return (
    <div>
      <div className="mb-5 grid grid-cols-3 gap-4">
        <Stat label="Lernzeit" value={Math.round(totalMin)} unit="Min." />
        <Stat label="Antworten" value={answers} />
        <Stat label="Richtig" value={answers ? Math.round((correct / answers) * 100) : '–'} unit={answers ? '%' : undefined} />
      </div>
      <div className="flex h-28 items-end gap-3">
        {days.map((d, i) => (
          <div key={d.date} className="flex flex-1 flex-col items-center gap-2">
            <div className="relative flex h-24 w-full items-end">
              <motion.div className="w-full rounded-md bg-accent/80" initial={{ height: 0 }} animate={{ height: `${Math.max(d.min > 0 ? 4 : 1, (d.min / max) * 100)}%` }}
                transition={{ delay: i * 0.04, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} style={{ opacity: d.min > 0 ? 1 : 0.15 }} title={`${Math.round(d.min)} Min.`} />
            </div>
            <div className="text-[10.5px] text-faint">{new Date(d.date).toLocaleDateString('de-DE', { weekday: 'short' })}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function itemLabel(module: string, itemId: string): string {
  if (module === 'anatomie') {
    const s = structureById(itemId)
    if (s) return displayName(s, 'de')
  }
  const m = moduleById(module as never)
  const part = itemId.split('.')[0]
  const names: Record<string, string> = { 'vier-seiten': 'Vier-Seiten-Modell', 'vier-ohren': 'Vier-Ohren-Modell', simulator: 'Gesprächssimulator', watzlawick: 'Axiome nach Watzlawick', isbar: 'ISBAR', wissen: 'Wissenskarte' }
  return module === 'karteikarten' ? 'Karteikarte' : `${m.label} · ${names[part] ?? part}`
}

function ItemList({ items, empty, weak }: { items: StatsSummary['weakItems']; empty: string; weak?: boolean }) {
  const go = useNav((n) => n.go)
  if (!items.length) return <div className="text-[13px] leading-relaxed text-faint">{empty}</div>
  return (
    <ul className="-mx-2 space-y-0.5">
      {items.map((i) => (
        <li key={i.module + i.itemId}>
          <button className="no-drag flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-raised"
            onClick={() => (i.module === 'anatomie' ? go('anatomie', { mode: 'atlas', structure: i.itemId }) : go(i.module))}>
            <span className={cx('h-1.5 w-1.5 shrink-0 rounded-full', i.lastCorrect ? 'bg-ok' : 'bg-err')} />
            <span className="min-w-0 flex-1 truncate text-[13.5px]">{itemLabel(i.module, i.itemId)}</span>
            <span className="num shrink-0 text-[11.5px] text-faint">{weak ? `${i.correct}/${i.answers}` : new Date(i.lastTs).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

/** Empfehlungen: fällige Karten, schwächster Bereich, vernachlässigter Bereich, neuer Bereich. */
function Recommendations({ stats, due }: { stats: StatsSummary; due: number }) {
  const go = useNav((n) => n.go)
  const recs: { icon: React.ReactNode; title: string; why: string; action: () => void }[] = []
  if (due > 0) recs.push({ icon: <Layers size={16} />, title: `${due} Karteikarten wiederholen`, why: 'Fällig nach deinem Wiederholungsplan (FSRS).', action: () => go('karteikarten', { start: '1', mode: 'due' }) })
  const weakTopic = [...stats.topics].filter((t) => t.answers >= 5 && t.topic.startsWith('anatomie.')).sort((a, b) => a.correct / a.answers - b.correct / b.answers)[0]
  if (weakTopic && weakTopic.correct / weakTopic.answers < 0.75) {
    recs.push({ icon: <Bone size={16} />, title: 'Schwachstellen in der Anatomie üben', why: `Trefferquote ${Math.round((weakTopic.correct / weakTopic.answers) * 100)} % im Bereich ${weakTopic.topic.split('.')[1]}.`, action: () => go('anatomie', { mode: 'schreiben' }) })
  }
  const last = (prefix: string): number => Math.max(0, ...stats.topics.filter((t) => t.topic.startsWith(prefix)).map((t) => t.lastTs))
  const komm = last('kommunikation.')
  if (!komm) recs.push({ icon: <MessagesSquare size={16} />, title: 'Gesprächssimulator ausprobieren', why: 'Kommunikation hast du noch nicht geübt.', action: () => go('kommunikation', { view: 'simulator' }) })
  else if (Date.now() - komm > 7 * DAY) recs.push({ icon: <MessagesSquare size={16} />, title: 'Kommunikation auffrischen', why: 'Seit über einer Woche nicht mehr geübt.', action: () => go('kommunikation') })
  const anat = last('anatomie.')
  if (!anat) recs.push({ icon: <Keyboard size={16} />, title: 'Schädelknochen schreiben', why: 'Der ideale Einstieg in die Anatomie.', action: () => go('anatomie', { mode: 'schreiben', set: 'skull' }) })
  else if (Date.now() - anat > 5 * DAY) recs.push({ icon: <Bone size={16} />, title: 'Anatomie wieder aufnehmen', why: 'Seit einigen Tagen nicht mehr geübt.', action: () => go('anatomie') })
  if (recs.length < 3) recs.push({ icon: <Bone size={16} />, title: 'Brustkorb & Atmung im Atlas', why: 'Rippen, Lungenlappen und Zwerchfell in 3D erkunden.', action: () => go('anatomie', { mode: 'atlas', set: 'thorax' }) })
  return (
    <div className="grid grid-cols-3 gap-3 max-xl:grid-cols-1">
      {recs.slice(0, 3).map((r) => (
        <button key={r.title} onClick={r.action} className="no-drag group flex flex-col items-start gap-3 rounded-2xl bg-raised/60 p-5 text-left hairline hover:border-line-strong">
          <div className="text-accent">{r.icon}</div>
          <div className="text-[14px] font-medium">{r.title}</div>
          <div className="text-[12.5px] leading-relaxed text-muted">{r.why}</div>
          <div className="mt-auto text-[12px] text-faint group-hover:text-fg">Starten →</div>
        </button>
      ))}
    </div>
  )
}

function ExamCountdown() {
  const examDate = useSettings((s) => s.examDate)
  const set = useSettings((s) => s.set)
  if (!examDate) {
    return (
      <div>
        <div className="flex items-center gap-2 text-[13px] text-muted"><CalendarClock size={14} /> Kein Prüfungsdatum hinterlegt</div>
        <p className="mt-2 text-[12.5px] leading-relaxed text-faint">Trage dein Examensdatum ein, dann siehst du hier den Countdown und dein empfohlenes Tagespensum.</p>
        <input type="date" onChange={(e) => e.target.value && set('examDate', e.target.value)}
          className="no-drag mt-4 h-10 rounded-full bg-raised px-4 text-[13px] text-fg outline-none hairline [color-scheme:dark]" />
      </div>
    )
  }
  const days = Math.ceil((new Date(examDate).getTime() - Date.now()) / DAY)
  return (
    <div>
      <div className="flex items-baseline gap-2"><span className="num text-[40px]">{Math.max(0, days)}</span><span className="text-muted">{days === 1 ? 'Tag' : 'Tage'} bis zur Prüfung</span></div>
      <div className="mt-1 text-[12.5px] text-faint">{new Date(examDate).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
      <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
        {days <= 0 ? 'Das Prüfungsdatum ist erreicht. Viel Erfolg!' : days <= 30 ? 'Heiße Phase: Wiederholungen haben jetzt Vorrang vor neuen Themen.' : 'Gleichmäßig jeden Tag lernen wirkt besser als lange Einheiten kurz vor der Prüfung.'}
      </p>
      <button className="no-drag mt-3 text-[12px] text-faint hover:text-fg" onClick={() => set('examDate', null)}>Datum ändern</button>
    </div>
  )
}
