// Gemeinsame Wiedergabe-Logik und Steuerleiste für alle Animationen des Moduls.
// Eine Animation besteht aus aufeinanderfolgenden Phasen; Zeit t läuft in Sekunden (bei 1×) und wiederholt sich.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { cx } from '../../design/ui'
import { useSettings } from '../../lib/settings'

export type Tempo = 0.25 | 0.5 | 1
export const TEMPI: Tempo[] = [0.25, 0.5, 1]

export interface Spanne { start: number; ende: number }

export function spannenAus(dauern: number[]): Spanne[] {
  let t = 0
  return dauern.map((d) => { const s = { start: t, ende: t + d }; t += d; return s })
}

export interface Wiedergabe {
  /** aktuelle Zeit (s) in [0, gesamt) */
  t: number
  gesamt: number
  /** Index der aktuellen Phase */
  i: number
  /** Fortschritt innerhalb der Phase 0…1 */
  u: number
  laeuft: boolean
  tempo: Tempo
  /** true, wenn „Animationen reduzieren“ aktiv ist */
  reduziert: boolean
  setTempo(t: Tempo): void
  umschalten(): void
  vor(): void
  zurueck(): void
  gehe(i: number): void
  springe(t: number): void
}

const EPS = 1e-4

export function phaseIndex(spannen: Spanne[], t: number): number {
  for (let k = 0; k < spannen.length; k++) if (t >= spannen[k].start && t < spannen[k].ende) return k
  return spannen.length - 1
}

/**
 * Wiedergabe über Phasen. Läuft mit requestAnimationFrame; bei „Animationen reduzieren“ startet sie pausiert,
 * und die Schritt-Tasten springen direkt in die Phase, statt sie abzuspielen.
 */
export function useWiedergabe(spannen: Spanne[], opt: { tempo?: Tempo; tasten?: boolean; autoplay?: boolean } = {}): Wiedergabe {
  const reduziert = useSettings((s) => s.reducedMotion) || (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  const gesamt = spannen.length ? spannen[spannen.length - 1].ende : 1
  const [t, setT] = useState(() => (reduziert && spannen.length ? spannen[0].start + 0.55 * (spannen[0].ende - spannen[0].start) : 0))
  const [laeuft, setLaeuft] = useState(() => !reduziert && opt.autoplay !== false)
  const [tempo, setTempo] = useState<Tempo>(opt.tempo ?? 0.5)
  const stopBei = useRef<number | null>(null)
  const tRef = useRef(t)
  tRef.current = t

  // Phasen ändern sich (z. B. Herzfrequenz): an gleicher Phase und gleichem Fortschritt weitermachen
  const alte = useRef(spannen)
  useEffect(() => {
    const a = alte.current
    if (a === spannen) return
    const k = Math.min(phaseIndex(a, tRef.current), spannen.length - 1)
    const sa = a[k], sn = spannen[k]
    const u = sa ? (tRef.current - sa.start) / Math.max(EPS, sa.ende - sa.start) : 0
    const neu = sn ? sn.start + u * (sn.ende - sn.start) : 0
    if (stopBei.current !== null && sn) stopBei.current = sn.ende - EPS
    alte.current = spannen
    setT(Math.min(Math.max(0, neu), gesamt - EPS))
  }, [spannen, gesamt])

  useEffect(() => {
    if (!laeuft) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number): void => {
      const dt = Math.min(0.1, (now - last) / 1000) * tempo
      last = now
      let n = tRef.current + dt
      const stop = stopBei.current
      if (stop !== null && n >= stop) {
        n = stop
        stopBei.current = null
        tRef.current = n
        setT(n)
        setLaeuft(false)
        return
      }
      if (n >= gesamt) n -= gesamt
      tRef.current = n
      setT(n)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [laeuft, tempo, gesamt])

  const i = phaseIndex(spannen, t)
  const sp = spannen[i]
  const u = sp ? Math.min(1, Math.max(0, (t - sp.start) / Math.max(EPS, sp.ende - sp.start))) : 0

  const gehe = useCallback((k: number) => {
    const n = spannen.length
    if (!n) return
    const idx = ((k % n) + n) % n
    const s = spannen[idx]
    if (reduziert) {
      stopBei.current = null
      setLaeuft(false)
      setT(s.start + 0.55 * (s.ende - s.start))
    } else {
      stopBei.current = s.ende - EPS
      setT(s.start)
      setLaeuft(true)
    }
  }, [spannen, reduziert])

  const umschalten = useCallback(() => {
    stopBei.current = null
    setLaeuft((l) => !l)
  }, [])

  const vor = useCallback(() => gehe(phaseIndex(spannen, tRef.current) + 1), [gehe, spannen])
  const zurueck = useCallback(() => {
    const k = phaseIndex(spannen, tRef.current)
    // innerhalb der Phase weit fortgeschritten → Phase wiederholen, sonst vorherige
    const s = spannen[k]
    const weit = s && (tRef.current - s.start) > 0.6 * (s.ende - s.start) && !laeuft
    gehe(weit && stopBei.current === null ? k : k - 1)
  }, [gehe, spannen, laeuft])

  const springe = useCallback((x: number) => { stopBei.current = null; setT(Math.min(Math.max(0, x), gesamt - EPS)) }, [gesamt])

  useEffect(() => {
    if (opt.tasten === false) return
    const onKey = (e: KeyboardEvent): void => {
      const el = e.target as HTMLElement | null
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)) return
      if (e.key === ' ' && !(el && el.tagName === 'BUTTON')) { e.preventDefault(); umschalten() }
      else if (e.key === 'ArrowRight') { e.preventDefault(); vor() }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); zurueck() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [opt.tasten, umschalten, vor, zurueck])

  return { t, gesamt, i, u, laeuft, tempo, reduziert, setTempo, umschalten, vor, zurueck, gehe, springe }
}

/** Phasen-Wiedergabe aus Phasendauern (für die didaktischen Animationen) */
export function usePhasen(dauern: number[], opt?: { tempo?: Tempo; tasten?: boolean }): Wiedergabe {
  const key = dauern.join(',')
  const spannen = useMemo(() => spannenAus(dauern), [key]) // eslint-disable-line react-hooks/exhaustive-deps
  return useWiedergabe(spannen, { tempo: 1, ...opt })
}

/* ---------------- Steuerleiste ---------------- */

export function Steuerleiste({ w, phasen, spannen, tempoHinweis, className }: {
  w: Wiedergabe
  phasen: { titel: string }[]
  spannen: Spanne[]
  /** z. B. „1× = Echtzeit“ oder „1× = Lerntempo“ */
  tempoHinweis?: string
  className?: string
}) {
  const aktuell = phasen[w.i]
  return (
    <div className={cx('no-drag rounded-2xl bg-raised/50 px-4 py-3 hairline', className)}>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <Knopf label="Vorherige Phase (←)" onClick={w.zurueck}><ChevronLeft size={17} /></Knopf>
          <button onClick={w.umschalten} aria-label={w.laeuft ? 'Pause (Leertaste)' : 'Abspielen (Leertaste)'} title={w.laeuft ? 'Pause (Leertaste)' : 'Abspielen (Leertaste)'}
            className="grid h-10 w-10 place-items-center rounded-full bg-fg text-ink transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">
            {w.laeuft ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="translate-x-px" />}
          </button>
          <Knopf label="Nächste Phase (→)" onClick={w.vor}><ChevronRight size={17} /></Knopf>
        </div>

        <div className="inline-flex rounded-full bg-raised p-0.5 hairline" role="radiogroup" aria-label="Geschwindigkeit">
          {TEMPI.map((x) => (
            <button key={x} role="radio" aria-checked={w.tempo === x} onClick={() => w.setTempo(x)}
              className={cx('num h-7 rounded-full px-2.5 text-[11.5px] transition-colors', w.tempo === x ? 'bg-fg text-ink' : 'text-muted hover:text-fg')}>
              {String(x).replace('.', ',')}×
            </button>
          ))}
        </div>
        {tempoHinweis && <span className="text-[11px] text-faint">{tempoHinweis}</span>}

        <div className="ml-auto flex min-w-0 items-baseline gap-2 text-[12.5px]">
          <span className="num text-faint">{w.i + 1}/{phasen.length}</span>
          <span className="truncate font-medium text-fg">{aktuell?.titel}</span>
          {!w.laeuft && <span className="text-[11px] text-faint">· pausiert</span>}
        </div>
      </div>

      <div className="mt-3 flex h-6 items-stretch gap-[3px]" aria-label="Phasen">
        {spannen.map((s, k) => {
          const breite = Math.max(0.02, (s.ende - s.start) / w.gesamt)
          const fort = k < w.i ? 1 : k > w.i ? 0 : w.u
          return (
            <button key={k} onClick={() => w.gehe(k)} title={phasen[k]?.titel} aria-label={`Phase ${k + 1}: ${phasen[k]?.titel}`}
              className="group relative flex items-center" style={{ flexGrow: breite, flexBasis: 0 }}>
              <span className={cx('relative h-[5px] w-full overflow-hidden rounded-full transition-colors', k === w.i ? 'bg-line-strong' : 'bg-line group-hover:bg-line-strong')}>
                <span className="absolute inset-y-0 left-0 rounded-full bg-accent" style={{ width: `${fort * 100}%`, opacity: k === w.i ? 1 : 0.45 }} />
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Knopf({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-label={label} title={label}
      className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">
      {children}
    </button>
  )
}

/** Erklärung zur aktuellen Phase */
export function PhasenText({ phasen, i, className }: { phasen: { titel: string; text: string }[]; i: number; className?: string }) {
  const p = phasen[i]
  if (!p) return null
  return (
    <div className={cx('min-h-[132px]', className)} aria-live="polite">
      <motion.div key={i} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
        <div className="mb-1.5 flex items-baseline gap-2">
          <span className="num text-[11px] text-faint">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="font-serif text-[24px] leading-tight text-fg">{p.titel}</h3>
        </div>
        <p className="max-w-[68ch] text-[14px] leading-relaxed text-muted">{p.text}</p>
      </motion.div>
    </div>
  )
}
