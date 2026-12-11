import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Float } from '@react-three/drei'
import { Button, Segmented, cx } from '../../design/ui'
import { useSettings } from '../../lib/settings'
import { matchTerm } from '../../lib/text'
import { SET_INFO, SYSTEMS, acceptedTerms, displayName, structureById, targetsInSet, type Lang, type SetId } from '@/content/anatomie'
import { AnatomyModel, COLORS, baseColor, quietColor, useSetModel, type Look } from './three/model'
import { Stage } from './three/Stage'
import { ModeHeader, SetSwitch } from './chrome'
import { isDeep, logStructureAnswer, shuffle, tone } from './lib'
import { FaceStructure } from './shared3d'

type Kind = 'benennen' | 'zeigen'
type TaskMix = 'gemischt' | 'benennen' | 'zeigen'
interface Config { set: SetId; count: number; lang: Lang; mix: TaskMix; timeLimit: number; strict: boolean }
interface Task { id: string; kind: Kind }
interface Result { task: Task; answer: string; ok: boolean; exact: boolean; ms: number; timeout: boolean }

/** Strukturen, die vollständig von anderen umschlossen sind, eignen sich nicht zum Zeigen ohne Hilfen */
const NOT_CLICKABLE = new Set(['FMA7234', 'FMA7235', 'FMA7246'])

export function Pruefung({ set, onBack }: { set: SetId; onBack: () => void }) {
  const tolerance = useSettings((s) => s.spellingTolerance)
  const [cfg, setCfg] = useState<Config>({ set, count: 10, lang: 'la', mix: 'gemischt', timeLimit: 0, strict: false })
  const [tasks, setTasks] = useState<Task[] | null>(null)
  const [results, setResults] = useState<Result[]>([])
  const [startedAt, setStartedAt] = useState(0)

  const start = (): void => {
    const pool = shuffle(targetsInSet(cfg.set).map((s) => s.id))
    const list: Task[] = []
    for (let i = 0; list.length < cfg.count && i < pool.length * 3; i++) {
      const id = pool[i % pool.length]
      let kind: Kind = cfg.mix === 'gemischt' ? (Math.random() < 0.5 ? 'benennen' : 'zeigen') : cfg.mix
      if (kind === 'zeigen' && NOT_CLICKABLE.has(id)) kind = 'benennen'
      if (list.some((t) => t.id === id && t.kind === kind)) continue
      list.push({ id, kind })
    }
    setTasks(list); setResults([]); setStartedAt(Date.now())
  }

  if (!tasks) return <Setup cfg={cfg} setCfg={setCfg} onStart={start} onBack={onBack} tolerance={tolerance} />
  if (results.length >= tasks.length) return <Report cfg={cfg} results={results} totalMs={Date.now() - startedAt} onAgain={() => setTasks(null)} onBack={onBack} />
  return <Exam cfg={cfg} task={tasks[results.length]} index={results.length} total={tasks.length} tol={cfg.strict ? 0 : tolerance}
    onAnswer={(r) => { logStructureAnswer(r.task.id, r.ok); setResults((x) => [...x, r]) }} onBack={() => setTasks(null)} />
}

function Setup({ cfg, setCfg, onStart, onBack, tolerance }: { cfg: Config; setCfg: (c: Config) => void; onStart: () => void; onBack: () => void; tolerance: number }) {
  const max = targetsInSet(cfg.set).length
  const Row = ({ label, children }: { label: string; children: ReactNode }) => (
    <div className="flex items-center justify-between gap-8 border-t border-white/[0.07] py-4">
      <span className="text-[13px] text-white/55">{label}</span>{children}
    </div>
  )
  return (
    <div className="relative grid h-full place-items-center bg-black text-white">
      <ModeHeader title="Anatomische Prüfung" onBack={onBack} />
      <div className="w-[min(640px,92%)]">
        <h1 className="font-serif text-[52px] leading-none">Prüfung</h1>
        <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-white/50">Ohne Hinweise, ohne Vorlage und ohne Rückmeldung während der Prüfung. Zufällige Strukturen; am Ende eine detaillierte Auswertung. Jede Antwort fließt in die Lernstatistik ein.</p>
        <div className="mt-8">
          <div className="border-t border-white/[0.07] py-4">
            <div className="mb-3 text-[13px] text-white/55">Modell</div>
            <SetSwitch value={cfg.set} onChange={(s) => setCfg({ ...cfg, set: s })} />
          </div>
          <Row label="Anzahl Aufgaben">
            <Segmented size="sm" value={String(cfg.count)} onChange={(v) => setCfg({ ...cfg, count: Number(v) })}
              options={[5, 10, 20].map((n) => ({ value: String(n), label: String(n) }))} />
          </Row>
          <Row label="Aufgabentyp">
            <Segmented size="sm" value={cfg.mix} onChange={(v) => setCfg({ ...cfg, mix: v })}
              options={[{ value: 'gemischt', label: 'Gemischt' }, { value: 'benennen', label: 'Benennen' }, { value: 'zeigen', label: 'Zeigen' }]} />
          </Row>
          <Row label="Sprache beim Benennen">
            <Segmented size="sm" value={cfg.lang} onChange={(v) => setCfg({ ...cfg, lang: v })} options={[{ value: 'de', label: 'Deutsch' }, { value: 'la', label: 'Latein' }]} />
          </Row>
          <Row label="Rechtschreibung">
            <Segmented size="sm" value={cfg.strict ? 'streng' : 'normal'} onChange={(v) => setCfg({ ...cfg, strict: v === 'streng' })}
              options={[{ value: 'normal', label: `Toleranz ${tolerance}` }, { value: 'streng', label: 'Exakt (0)' }]} />
          </Row>
          <Row label="Zeitlimit pro Aufgabe">
            <Segmented size="sm" value={String(cfg.timeLimit)} onChange={(v) => setCfg({ ...cfg, timeLimit: Number(v) })}
              options={[{ value: '0', label: 'aus' }, { value: '30', label: '30 s' }, { value: '15', label: '15 s' }]} />
          </Row>
        </div>
        <div className="mt-8 flex items-center gap-3">
          <Button variant="primary" size="lg" onClick={onStart}>Prüfung starten</Button>
          <span className="text-[12px] text-white/35">{SET_INFO[cfg.set].title} · {max} Strukturen im Pool</span>
        </div>
      </div>
    </div>
  )
}

function Exam({ cfg, task, index, total, tol, onAnswer, onBack }: { cfg: Config; task: Task; index: number; total: number; tol: number; onAnswer: (r: Result) => void; onBack: () => void }) {
  const s = structureById(task.id)!
  const [value, setValue] = useState('')
  const [hovered, setHovered] = useState<string | null>(null)
  const [left, setLeft] = useState(cfg.timeLimit)
  const t0 = useRef(Date.now())
  const answered = useRef(false)
  const input = useRef<HTMLInputElement>(null)

  const answer = (ans: string, ok: boolean, exact: boolean, timeout = false): void => {
    if (answered.current) return
    answered.current = true
    tone('key')
    onAnswer({ task, answer: ans, ok, exact, ms: Date.now() - t0.current, timeout })
  }

  // neue Aufgabe: Zustand zurücksetzen (Canvas bleibt bestehen, kein neuer WebGL-Kontext)
  useEffect(() => {
    setValue(''); setHovered(null); setLeft(cfg.timeLimit)
    t0.current = Date.now(); answered.current = false
    input.current?.focus()
  }, [index, cfg.timeLimit])
  useEffect(() => {
    if (!cfg.timeLimit) return
    const iv = setInterval(() => {
      const rest = cfg.timeLimit - (Date.now() - t0.current) / 1000
      setLeft(Math.max(0, rest))
      if (rest <= 0) answer(task.kind === 'benennen' ? value : '', false, false, true)
    }, 200)
    return () => clearInterval(iv)
  })

  const submit = (): void => {
    if (!value.trim()) return
    const m = matchTerm(value, acceptedTerms(s, cfg.lang), tol)
    answer(value, m.ok, m.ok && m.exact)
  }

  const look = (id: string): Look => {
    if (task.kind === 'benennen') return id === task.id ? { color: COLORS.highlight, glow: 0.3 } : { color: quietColor(id, cfg.set), opacity: isDeep(task.id) ? 0.22 : 1 }
    return { color: baseColor(id), glow: id === hovered ? 0.7 : 0 }
  }

  return (
    <div className="relative h-full bg-black text-white">
      <Stage className="absolute inset-0" minZoom={0.12}>
        <ExamScene set={cfg.set} look={look} focus={task.kind === 'benennen' ? task.id : null}
          onPick={task.kind === 'zeigen' ? (id) => answer(id, id === task.id, true) : undefined} onHover={task.kind === 'zeigen' ? setHovered : undefined} />
      </Stage>
      <ModeHeader title="Anatomische Prüfung" onBack={onBack}
        right={<div className="num pt-1.5 text-[12px] text-white/55">Aufgabe {index + 1} / {total}</div>} />
      {cfg.timeLimit > 0 && (
        <div className="absolute inset-x-0 top-0 z-30 h-[2px] bg-white/[0.06]">
          <div className={cx('h-full transition-[width] duration-200 ease-linear', left < 5 ? 'bg-[#ff5c5c]' : 'bg-white/60')} style={{ width: `${(left / cfg.timeLimit) * 100}%` }} />
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-14 z-10 flex flex-col items-center">
        <motion.div key={index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="pointer-events-auto flex flex-col items-center">
          {task.kind === 'benennen' ? (
            <>
              <div className="text-[11.5px] tracking-wide text-white/40">Wie heißt die rot markierte Struktur? · {cfg.lang === 'de' ? 'Deutsch' : 'Latein'}{s.side ? ` · Seite: ${s.side}` : ''}</div>
              <input ref={input} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') submit() }}
                spellCheck={false} autoComplete="off" placeholder="Begriff eingeben"
                className="no-drag mt-3 w-[min(620px,80vw)] border-b border-white/15 bg-transparent pb-2 text-center font-serif text-[52px] leading-tight text-white caret-[#ff4d4d] outline-none placeholder:text-white/15 focus:border-white/40" />
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="primary" onClick={submit} disabled={!value.trim()}>Antworten <span className="opacity-50">Enter</span></Button>
                <Button size="sm" variant="ghost" onClick={() => answer('', false, false)}>Weiß ich nicht</Button>
              </div>
            </>
          ) : (
            <>
              <div className="text-[11.5px] tracking-wide text-white/40">Klicke die Struktur am Modell an</div>
              <div className="mt-2 font-serif text-[52px] leading-none">{cfg.lang === 'de' ? s.de : s.la}{s.side && <span className="text-white/45"> {s.side}</span>}</div>
              <div className="mt-3"><Button size="sm" variant="ghost" onClick={() => answer('', false, false)}>Weiß ich nicht</Button></div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}

function ExamScene({ set, look, focus, onPick, onHover }: { set: SetId; look: (id: string) => Look; focus: string | null; onPick?: (id: string) => void; onHover?: (id: string | null) => void }) {
  const model = useSetModel(set)
  return (
    <>
      <FaceStructure model={model} id={focus} />
      <Float speed={1} rotationIntensity={0.04} floatIntensity={0.2} floatingRange={[-0.02, 0.02]}>
        <AnatomyModel model={model} look={look} interactive={!!onPick} onPick={onPick} onHover={onHover} />
      </Float>
    </>
  )
}

function Report({ cfg, results, totalMs, onAgain, onBack }: { cfg: Config; results: Result[]; totalMs: number; onAgain: () => void; onBack: () => void }) {
  const ok = results.filter((r) => r.ok).length
  const pct = Math.round((ok / Math.max(1, results.length)) * 100)
  const byKind = (k: Kind) => { const r = results.filter((x) => x.task.kind === k); return r.length ? `${r.filter((x) => x.ok).length} / ${r.length}` : '–' }
  const bySystem = useMemo(() => {
    const m = new Map<string, { n: number; ok: number }>()
    for (const r of results) {
      const s = structureById(r.task.id)!
      const k = SYSTEMS[s.system].label
      const v = m.get(k) ?? { n: 0, ok: 0 }
      v.n++; if (r.ok) v.ok++
      m.set(k, v)
    }
    return [...m.entries()]
  }, [results])
  useEffect(() => { tone('done') }, [])
  const fmt = (ms: number): string => `${Math.floor(ms / 60000)}:${String(Math.round((ms % 60000) / 1000)).padStart(2, '0')}`
  return (
    <div className="relative h-full overflow-y-auto bg-black text-white">
      <ModeHeader title="Anatomische Prüfung" onBack={onBack} />
      <div className="mx-auto max-w-[1040px] px-8 pb-16 pt-28">
        <div className="text-[11.5px] tracking-wide text-white/40">Auswertung · {SET_INFO[cfg.set].title} · {cfg.lang === 'de' ? 'Deutsch' : 'Latein'}{cfg.strict ? ' · exakte Schreibweise' : ''}{cfg.timeLimit ? ` · ${cfg.timeLimit} s pro Aufgabe` : ''}</div>
        <div className="mt-3 flex items-end gap-12">
          <div className="font-serif text-[88px] leading-none">{pct}<span className="text-[40px] text-white/40"> %</span></div>
          <div className="grid grid-cols-4 gap-10 pb-3 text-[12px] text-white/45">
            <div><div className="num text-[22px] text-white">{ok} / {results.length}</div>richtig</div>
            <div><div className="num text-[22px] text-white">{byKind('benennen')}</div>benannt</div>
            <div><div className="num text-[22px] text-white">{byKind('zeigen')}</div>gezeigt</div>
            <div><div className="num text-[22px] text-white">{fmt(totalMs)}</div>Gesamtzeit</div>
          </div>
        </div>
        {bySystem.length > 1 && (
          <div className="mt-6 flex gap-6 text-[12px] text-white/50">{bySystem.map(([k, v]) => <span key={k}>{k}: <span className="text-white/80">{v.ok}/{v.n}</span></span>)}</div>
        )}
        <div className="mt-10">
          <div className="grid grid-cols-[28px_1.3fr_90px_1.3fr_70px_64px] gap-4 pb-2 text-[10.5px] uppercase tracking-[0.14em] text-white/30">
            <span>#</span><span>Gesucht</span><span>Aufgabe</span><span>Deine Antwort</span><span>Zeit</span><span />
          </div>
          {results.map((r, i) => {
            const s = structureById(r.task.id)!
            const ans = r.task.kind === 'zeigen' ? (r.answer ? displayName(structureById(r.answer) ?? s) : '—') : r.answer || '—'
            return (
              <div key={i} className="grid grid-cols-[28px_1.3fr_90px_1.3fr_70px_64px] items-baseline gap-4 border-t border-white/[0.06] py-2.5 text-[13px]">
                <span className="num text-white/30">{i + 1}</span>
                <span><span className="text-white/90">{cfg.lang === 'de' ? s.de : s.la}</span>{s.side && <span className="text-white/35"> · {s.side}</span>}
                  <span className="block text-[11.5px] text-white/35">{cfg.lang === 'de' ? s.la : s.de}</span></span>
                <span className="text-white/45">{r.task.kind}</span>
                <span className={cx(r.ok ? 'text-white/75' : 'text-[#ff8080]')}>{r.timeout ? 'Zeit abgelaufen' : ans}{r.ok && !r.exact && r.task.kind === 'benennen' && <span className="ml-1.5 text-[11px] text-[#f5a524]">mit Tippfehler</span>}</span>
                <span className="num text-white/40">{(r.ms / 1000).toFixed(1)} s</span>
                <span className={cx('text-right text-[12px]', r.ok ? 'text-[#3dd68c]' : 'text-[#ff5c5c]')}>{r.ok ? 'richtig' : 'falsch'}</span>
              </div>
            )
          })}
        </div>
        <div className="mt-10 flex gap-2">
          <Button variant="primary" onClick={onAgain}>Neue Prüfung</Button>
          <Button variant="ghost" onClick={onBack}>Übersicht</Button>
        </div>
      </div>
    </div>
  )
}

