import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Lightbulb, Volume2 } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { useSettings } from '../../lib/settings'
import { matchTerm } from '../../lib/text'
import { SET_INFO, acceptedTerms, structureById, structuresInSet, type Lang, type SetId } from '@/content/anatomie'
import { Carousel, type ItemState } from './three/Carousel'
import { Keyboard } from './Keyboard'
import { MiniToggle, ModeHeader } from './chrome'
import { AVAILABLE_SETS } from './three/model'
import { logStructureAnswer, shuffle, tone, useGermanVoice } from './lib'

const ROUND = 8

type Phase = 'r1' | 'r2' | 'wdh' | 'ende'
type Result = 'ok' | 'tol' | 'hint' | 'wrong'
interface Stat { r1Errors: number; r2: Result | null; r2Input: string; r2Hints: number; wdh: Result | null; confusions: [string, string][] }

const PHASE_LABEL: Record<Exclude<Phase, 'ende'>, string> = { r1: 'Runde 1 · Schreiben', r2: 'Runde 2 · Erinnern', wdh: 'Wiederholung' }

function newRun(set: SetId, only?: string[]) {
  const pool = only ?? shuffle(structuresInSet(set).map((s) => s.id)).slice(0, ROUND)
  const items = shuffle(pool)
  return { items, track: [...items, ...shuffle(items)], pos: 0, wdhAdded: false }
}

/** Zielbegriff für die Live-Rückmeldung: akzeptierter Begriff mit längstem gemeinsamen Anfang */
function bestTarget(typed: string, accepted: string[]): string {
  const t = typed.toLowerCase()
  let best = accepted[0], bestLen = -1
  for (const a of accepted) {
    const al = a.toLowerCase()
    let k = 0
    while (k < t.length && k < al.length && t[k] === al[k]) k++
    if (k > bestLen) { best = a; bestLen = k }
  }
  return best
}

const initials = (term: string): string => term.split(' ').map((w) => w[0] + '·'.repeat(Math.max(0, w.length - 1))).join(' ')

export function Schreiben({ set, onSet, onBack }: { set: SetId; onSet: (s: SetId) => void; onBack: () => void }) {
  const tolerance = useSettings((s) => s.spellingTolerance)
  const showKeyboard = useSettings((s) => s.showKeyboard)
  const showEnglish = useSettings((s) => s.showEnglish)
  const sound = useSettings((s) => s.sound)
  const setSetting = useSettings((s) => s.set)
  const { voice, speak } = useGermanVoice()

  const [lang, setLang] = useState<Lang>('la')
  const [caseSensitive, setCaseSensitive] = useState(false)
  const [run, setRun] = useState(() => newRun(set))
  const [typed, setTyped] = useState('')
  const [status, setStatus] = useState<'typing' | 'correct' | 'wrong'>('typing')
  const [note, setNote] = useState<string | null>(null)
  const [hints, setHints] = useState(0)
  const [pressed, setPressed] = useState<{ key: string; n: number } | null>(null)
  const [shake, setShake] = useState(0)
  const stats = useRef<Record<string, Stat>>({})

  useEffect(() => { setRun(newRun(set)); stats.current = {}; reset() }, [set]) // eslint-disable-line react-hooks/exhaustive-deps

  const n = run.items.length
  const phase: Phase = run.pos < n ? 'r1' : run.pos < 2 * n ? 'r2' : run.pos < run.track.length ? 'wdh' : 'ende'
  const id = run.track[Math.min(run.pos, run.track.length - 1)]
  const s = structureById(id)!
  const accepted = useMemo(() => (phase === 'r1' ? [lang === 'de' ? s.de : s.la] : acceptedTerms(s, lang)), [s, lang, phase])
  const primary = accepted[0]
  const target = phase === 'r1' ? primary : bestTarget(typed, accepted)
  const counter = phase === 'r1' ? [run.pos + 1, n] : phase === 'r2' ? [run.pos - n + 1, n] : [run.pos - 2 * n + 1, run.track.length - 2 * n]

  const stat = (x: string): Stat => (stats.current[x] ??= { r1Errors: 0, r2: null, r2Input: '', r2Hints: 0, wdh: null, confusions: [] })

  function reset(): void { setTyped(''); setStatus('typing'); setNote(null); setHints(0) }

  const advance = useCallback(() => {
    reset()
    setRun((r) => {
      const next = r.pos + 1
      if (next === 2 * r.items.length && !r.wdhAdded) {
        const wrong = r.items.filter((x) => stats.current[x]?.r2 === 'wrong' || stats.current[x]?.r2 === 'hint')
        return { ...r, track: [...r.track, ...shuffle(wrong)], pos: next, wdhAdded: true }
      }
      return { ...r, pos: next }
    })
  }, [])

  useEffect(() => { if (phase === 'ende') tone('done') }, [phase])

  const eqExact = (a: string, b: string): boolean => (caseSensitive ? a.trim() === b : a.trim().toLowerCase() === b.toLowerCase())

  const finish = useCallback((result: Result, input: string) => {
    const st = stat(id)
    if (phase === 'r2') { st.r2 = result; st.r2Input = input; st.r2Hints = hints }
    if (phase === 'wdh') st.wdh = result
    if (phase !== 'r1') logStructureAnswer(id, result === 'ok' || result === 'tol')
  }, [id, phase, hints]) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-Erkennung: exakter Treffer → weiter
  useEffect(() => {
    if (status !== 'typing' || !typed) return
    if (accepted.some((a) => eqExact(typed, a))) {
      setStatus('correct'); tone('ok')
      finish(hints > 0 ? 'hint' : 'ok', typed)
      const t = setTimeout(advance, 750)
      return () => clearTimeout(t)
    }
  }, [typed]) // eslint-disable-line react-hooks/exhaustive-deps

  // nach falscher Antwort / Toleranztreffer automatisch weiter
  useEffect(() => {
    if (status === 'correct' && note) { const t = setTimeout(advance, 1700); return () => clearTimeout(t) }
  }, [status, note, advance])

  const submit = (): void => {
    if (status === 'wrong') { advance(); return }
    if (status !== 'typing' || phase === 'r1') return
    if (!typed.trim()) return
    const m = matchTerm(typed, accepted, tolerance)
    const caseOk = !caseSensitive || !m.ok || typed.trim()[0] === m.matched[0]
    if (m.ok && caseOk) {
      setStatus('correct'); tone('ok')
      setNote(m.exact ? null : `Fast richtig – geschrieben wird „${m.matched}“`)
      finish(hints > 0 ? 'hint' : 'tol', typed)
      if (m.exact) setTimeout(advance, 750)
    } else {
      setStatus('wrong'); tone('wrong'); setShake((k) => k + 1)
      finish('wrong', typed)
    }
  }

  const hint = (): void => {
    if (status !== 'typing' || phase === 'r1') return
    setHints((h) => h + 1)
    if (hints === 0) return // erster Hinweis: Anfangsbuchstaben einblenden
    // weitere Hinweise: falschen Rest entfernen, nächsten Buchstaben ergänzen
    let k = 0
    const t = primary
    while (k < typed.length && k < t.length && typed[k].toLowerCase() === t[k].toLowerCase()) k++
    setTyped(t.slice(0, Math.min(t.length, k + 1)))
  }

  const press = (key: string): void => {
    if (phase === 'ende') return
    setPressed((p) => ({ key, n: (p?.n ?? 0) + 1 }))
    if (key === 'Enter') { submit(); return }
    if (status !== 'typing') return
    if (key === 'Tab') { hint(); return }
    if (key === 'Backspace') { setTyped((t) => t.slice(0, -1)); tone('key'); return }
    if (key.length !== 1) return
    const i = typed.length
    const exp = target[i]
    const wrongChar = exp === undefined || (caseSensitive ? key !== exp : key.toLowerCase() !== exp.toLowerCase())
    if (wrongChar) {
      const st = stat(id)
      st.confusions.push([exp ?? '∅', key])
      if (phase === 'r1') st.r1Errors++
    }
    tone('key')
    setTyped((t) => t + key)
  }

  // physische Tastatur
  const pressRef = useRef(press)
  pressRef.current = press
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      const el = e.target as HTMLElement
      if (el && (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA')) return
      if (e.metaKey || e.ctrlKey || e.altKey && e.key.length !== 1) return
      if (e.key === 'Tab' || e.key === ' ' || e.key === 'Backspace') e.preventDefault()
      if (e.key === 'Enter' || e.key === 'Backspace' || e.key === 'Tab' || e.key.length === 1) pressRef.current(e.key)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // nächste erwartete Taste (bei Fehler: Rücktaste)
  const fb = Array.from(typed).map((ch, i) => (i < target.length && (caseSensitive ? ch === target[i] : ch.toLowerCase() === target[i].toLowerCase()) ? 'ok' : 'wrong'))
  const hasError = fb.includes('wrong')
  const nextKey = status !== 'typing' ? (status === 'wrong' ? 'Enter' : null) : hasError ? 'Backspace' : phase === 'r1' || hints > 0 ? (target[typed.length] ?? 'Enter') : null

  const itemState: ItemState = status === 'correct' ? 'correct' : status === 'wrong' ? 'wrong' : 'neutral'
  const other = lang === 'de' ? s.la : s.de
  const explain = [phase === 'r1' || status !== 'typing' ? other : null, s.side, phase === 'r1' || status !== 'typing' ? s.herkunft : null, showEnglish && (phase === 'r1' || status !== 'typing') ? `engl. ${s.en}` : null].filter(Boolean).join(' · ')

  const restart = (only?: string[]): void => { stats.current = {}; reset(); setRun(newRun(set, only)) }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-black text-white">
      <ModeHeader title="Anatomie schreiben" onBack={onBack}
        center={
          <div className="flex items-center gap-1">
            <MiniToggle active={caseSensitive} onClick={() => setCaseSensitive((c) => !c)} title="Groß-/Kleinschreibung beachten">Aa</MiniToggle>
            <MiniToggle active onClick={() => { setLang((l) => (l === 'de' ? 'la' : 'de')); reset() }} title="Sprache: Deutsch oder Latein">{lang === 'de' ? 'DE' : 'LA'}</MiniToggle>
            <MiniToggle active={sound} onClick={() => setSetting('sound', !sound)} title="Töne">{sound ? 'Ton an' : 'Ton aus'}</MiniToggle>
          </div>
        }
        right={
          <div className="flex items-center gap-3 pt-1">
            {AVAILABLE_SETS.length > 1 && (
              <select value={set} onChange={(e) => onSet(e.target.value as SetId)} className="no-drag h-7 rounded-full border border-white/10 bg-black px-2.5 text-[11.5px] text-white/60 outline-none">
                {AVAILABLE_SETS.map((x) => <option key={x} value={x}>{SET_INFO[x].title}</option>)}
              </select>
            )}
          </div>
        } />

      {/* 3D-Reihe */}
      <div className="relative mt-[84px] min-h-[240px] flex-1">
        <Carousel className="absolute inset-0" set={set} track={run.track} pos={Math.min(run.pos, run.track.length - 1)} state={itemState} />
        {/* links unscharf/abgedunkelt, rechts angeschnitten und dunkel */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[34%]" style={{ backdropFilter: 'blur(5px)', WebkitMaskImage: 'linear-gradient(to right, #000 55%, transparent)', background: 'linear-gradient(to right, rgba(0,0,0,0.35), transparent)' }} />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[22%]" style={{ backdropFilter: 'blur(3px)', WebkitMaskImage: 'linear-gradient(to left, #000 50%, transparent)', background: 'linear-gradient(to left, rgba(0,0,0,0.55), transparent)' }} />
        <div className="pointer-events-none absolute bottom-1 right-7 text-[10px] text-white/25">Modell: BodyParts3D (DBCLS) · CC BY-SA 2.1 JP</div>
      </div>

      {/* Begriff */}
      <div className="relative shrink-0 px-8 pb-7 pt-2">
        {phase === 'ende' ? (
          <Summary items={run.items} stats={stats.current} lang={lang} onRestart={() => restart()} onWrongOnly={(ids) => restart(ids)} onBack={onBack} />
        ) : (
          <div className="flex flex-col items-center">
            <div className="num text-[11.5px] tracking-wide text-white/40">
              {PHASE_LABEL[phase]} · <span className="text-white/75">{counter[0]} / {counter[1]}</span>
            </div>

            <motion.div key={`w-${run.pos}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="relative mt-3 flex items-center gap-4">
              <motion.div key={shake} animate={shake ? { x: [0, -9, 8, -5, 3, 0] } : undefined} transition={{ duration: 0.38 }}
                className="font-serif text-[76px] leading-[1.05] tracking-[-0.005em] max-xl:text-[60px]">
                <Word typed={typed} target={target} phase={phase} status={status} hints={hints} caseSensitive={caseSensitive} />
              </motion.div>
            </motion.div>

            <div className="mt-2 flex min-h-[22px] items-center gap-3 text-[13px] text-white/45">
              <AnimatePresence mode="wait">
                {status === 'wrong' ? (
                  <motion.span key="wrong" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/70">
                    <span className="text-[#ff5c5c] line-through decoration-[#ff5c5c]/60">{typed || '—'}</span>
                    <span className="mx-2 text-white/30">→</span> richtig: <span className="font-medium text-white">{primary}</span>
                    {accepted.length > 1 && <span className="text-white/35"> (auch: {accepted.slice(1).join(', ')})</span>}
                    <span className="ml-3 text-white/35">Enter: weiter</span>
                  </motion.span>
                ) : note ? (
                  <motion.span key="note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#3dd68c]">{note}</motion.span>
                ) : (
                  <motion.span key={`x-${run.pos}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{explain || ' '}</motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span title={voice ? 'Aussprache (deutsche Systemstimme)' : 'Keine deutsche Sprachausgabe auf diesem System installiert'}>
                <button onClick={() => speak(primary)} disabled={!voice} className="no-drag grid h-8 w-8 place-items-center rounded-full text-white/45 transition-colors hover:bg-white/[0.07] hover:text-white disabled:opacity-30"><Volume2 size={15} /></button>
              </span>
              {phase !== 'r1' && status === 'typing' && (
                <button onClick={hint} className="no-drag inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] text-white/45 transition-colors hover:bg-white/[0.07] hover:text-white">
                  <Lightbulb size={13} /> {hints === 0 ? 'Anfangsbuchstaben' : 'Nächster Buchstabe'} <span className="text-white/25">Tab</span>
                </button>
              )}
              {phase !== 'r1' && status === 'typing' && typed && (
                <button onClick={submit} className="no-drag h-8 rounded-full px-3 text-[12px] text-white/45 transition-colors hover:bg-white/[0.07] hover:text-white">Prüfen <span className="text-white/25">Enter</span></button>
              )}
              {phase === 'r1' && status === 'typing' && (
                <button onClick={advance} className="no-drag h-8 rounded-full px-3 text-[12px] text-white/30 transition-colors hover:text-white/70">überspringen</button>
              )}
              {hints > 0 && <span className="text-[11px] text-white/30">{hints} Hinweis{hints > 1 ? 'e' : ''} · zählt nicht als frei gewusst</span>}
            </div>

            {showKeyboard && (
              <div className="mt-5">
                <Keyboard next={nextKey} pressed={pressed} onKey={press} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/** Begriff mit buchstabenweiser Rückmeldung, rotem Cursor und (in Runde 1) grauer Vorlage */
function Word({ typed, target, phase, status, hints, caseSensitive }: { typed: string; target: string; phase: Phase; status: string; hints: number; caseSensitive: boolean }) {
  const chars = Array.from(typed)
  const ghost = phase === 'r1' ? target.slice(chars.length) : hints > 0 ? initials(target).slice(chars.length) : ''
  const done = status === 'correct'
  return (
    <span className="relative inline-flex items-baseline whitespace-pre">
      {chars.map((ch, i) => {
        const ok = i < target.length && (caseSensitive ? ch === target[i] : ch.toLowerCase() === target[i].toLowerCase())
        return (
          <motion.span key={i} initial={{ y: 10, opacity: 0, scale: 0.92 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 700, damping: 32 }}
            className={cx(done ? 'text-[#3dd68c]' : ok ? 'text-white' : 'text-[#ff5c5c]', !ok && ch === ' ' && 'underline decoration-[#ff5c5c]')}>
            {ch}
          </motion.span>
        )
      })}
      {status === 'typing' && <span className="anat-caret mx-[2px] inline-block h-[0.82em] w-[3px] translate-y-[0.1em] self-center rounded-full bg-[#ff4d4d]" />}
      {ghost && <span className="text-white/[0.18]">{ghost}</span>}
      {!chars.length && !ghost && status === 'typing' && <span className="text-white/[0.12]">…</span>}
    </span>
  )
}

function Summary({ items, stats, lang, onRestart, onWrongOnly, onBack }: { items: string[]; stats: Record<string, Stat>; lang: Lang; onRestart: () => void; onWrongOnly: (ids: string[]) => void; onBack: () => void }) {
  const rows = items.map((id) => ({ id, s: structureById(id)!, st: stats[id] }))
  const free = rows.filter((r) => r.st?.r2 === 'ok' || r.st?.r2 === 'tol').length
  const wrongIds = rows.filter((r) => r.st?.r2 === 'wrong' || r.st?.r2 === 'hint' || r.st?.wdh === 'wrong').map((r) => r.id)
  // typische Vertipper
  const pairs = new Map<string, number>()
  for (const r of rows) for (const [e, g] of r.st?.confusions ?? []) {
    const k = `${e}→${g}`
    pairs.set(k, (pairs.get(k) ?? 0) + 1)
  }
  const top = [...pairs.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)
  const label = (r: Result | null | undefined): { t: string; c: string } =>
    r === 'ok' ? { t: 'gewusst', c: 'text-[#3dd68c]' } : r === 'tol' ? { t: 'fast richtig', c: 'text-[#3dd68c]/70' } : r === 'hint' ? { t: 'mit Hinweis', c: 'text-[#f5a524]' } : r === 'wrong' ? { t: 'falsch', c: 'text-[#ff5c5c]' } : { t: '–', c: 'text-white/30' }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto grid max-w-[1080px] grid-cols-[1.25fr_1fr] gap-12 pt-2">
      <div>
        <div className="text-[11.5px] tracking-wide text-white/40">Rundenende · Fehleranalyse</div>
        <div className="mt-2 font-serif text-[52px] leading-none">{free} <span className="text-white/35">/ {items.length}</span></div>
        <div className="mt-1 text-[13px] text-white/45">ohne Hilfe aus dem Gedächtnis geschrieben ({lang === 'de' ? 'Deutsch' : 'Latein'})</div>
        <div className="mt-5 max-h-[230px] overflow-y-auto">
          {rows.map(({ id, s, st }) => {
            const a = label(st?.r2), w = label(st?.wdh)
            return (
              <div key={id} className="grid grid-cols-[1fr_auto_auto_auto] items-baseline gap-4 border-t border-white/[0.06] py-2 text-[13px]">
                <span className="truncate"><span className="text-white/85">{lang === 'de' ? s.de : s.la}</span>{s.side && <span className="text-white/30"> · {s.side}</span>}
                  {st?.r2 === 'wrong' && st.r2Input && <span className="ml-2 text-[12px] text-[#ff5c5c]/80 line-through">{st.r2Input}</span>}</span>
                <span className="num text-[11px] text-white/35" title="Tippfehler in Runde 1">{st?.r1Errors ?? 0} Tippf.</span>
                <span className={cx('text-[12px]', a.c)}>{a.t}</span>
                <span className={cx('w-[86px] text-right text-[12px]', w.c)}>{st?.wdh ? `Wdh.: ${w.t}` : ''}</span>
              </div>
            )
          })}
        </div>
      </div>
      <div>
        <div className="text-[11.5px] tracking-wide text-white/40">Typische Vertipper</div>
        {top.length === 0 ? (
          <div className="mt-3 text-[13px] text-white/50">Keine Tippfehler – sauber.</div>
        ) : (
          <div className="mt-3 space-y-1.5">
            {top.map(([k, c]) => {
              const [e, g] = k.split('→')
              return (
                <div key={k} className="flex items-baseline gap-3 text-[13px]">
                  <span className="num w-8 text-white/35">{c}×</span>
                  <span className="text-white/70">erwartet <Kbd>{e === ' ' ? '␣' : e}</Kbd> getippt <Kbd red>{g === ' ' ? '␣' : g}</Kbd></span>
                </div>
              )
            })}
          </div>
        )}
        <div className="mt-8 flex flex-wrap gap-2">
          <Button variant="primary" onClick={onRestart}>Neue Runde</Button>
          {wrongIds.length > 0 && <Button onClick={() => onWrongOnly(wrongIds)}>Fehler üben ({wrongIds.length})</Button>}
          <Button variant="ghost" onClick={onBack}>Übersicht</Button>
        </div>
      </div>
    </motion.div>
  )
}

const Kbd = ({ children, red }: { children: string; red?: boolean }) => (
  <span className={cx('mx-0.5 inline-grid min-w-[22px] place-items-center rounded-md border px-1.5 font-mono text-[12px]', red ? 'border-[#ff5c5c]/40 text-[#ff8080]' : 'border-white/15 text-white')}>{children}</span>
)
