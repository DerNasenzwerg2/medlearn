// Gemeinsame Bausteine des Physiologie-Moduls: Kopf, Lernkarte, Quellen, Rahmen einer Einheit.
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ChevronDown, Info } from 'lucide-react'
import { Pill, SourceNote, StatusBadge, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import { SCHEMATISCH, type Einheit } from '../../content/physiologie'
import { Fragen } from './Fragen'

export const EASE = [0.22, 1, 0.36, 1] as const

/** Farben: Rot/Blau ausschließlich für sauerstoffreich/-arm */
export const O2_REICH = '#e5484d'
export const O2_ARM = '#4c7dff'

/** Mischfarbe zwischen sauerstoffarm (0) und -reich (1) */
export function o2Farbe(s: number): string {
  const a = [0x4c, 0x7d, 0xff], b = [0xe5, 0x48, 0x4d]
  const u = Math.max(0, Math.min(1, s))
  const c = a.map((x, k) => Math.round(x + (b[k] - x) * u))
  return `rgb(${c[0]} ${c[1]} ${c[2]})`
}

export const clamp = (x: number, a = 0, b = 1): number => Math.max(a, Math.min(b, x))
export const smooth = (x: number): number => { const u = clamp(x); return u * u * (3 - 2 * u) }
export const lerp = (a: number, b: number, u: number): number => a + (b - a) * u

export function useBreite<T extends HTMLElement>(): [RefObject<T | null>, number] {
  const ref = useRef<T>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.floor(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}

export function NachOben() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.scrollIntoView({ block: 'start' }) }, [])
  return <div ref={ref} className="scroll-mt-14" />
}

export function SchematischMarke({ className }: { className?: string }) {
  return <span className={cx('inline-flex items-center gap-1.5 text-[11.5px] text-faint', className)} title={SCHEMATISCH}><Info size={12} /> schematisch</span>
}

/** Kopf einer Einheit mit Rücksprung zur Modulübersicht */
export function Kopf({ einheit, rechts }: { einheit: Einheit; rechts?: ReactNode }) {
  const go = useNav((s) => s.go)
  return (
    <header className="mb-8">
      <button onClick={() => go('physiologie', {})} className="no-drag group mb-7 inline-flex items-center gap-2 text-[12.5px] text-muted transition-colors hover:text-fg">
        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" /> Physiologie
      </button>
      <div className="flex items-end justify-between gap-8">
        <div>
          <div className="mb-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            <span className="num tracking-normal text-faint">{einheit.nr}</span> {einheit.gruppe}
            {einheit.tiefe === 'kompakt' && <Pill className="normal-case tracking-normal">kompakte Einheit</Pill>}
          </div>
          <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-0.01em] text-fg">{einheit.titel}</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{einheit.kurz}</p>
        </div>
        {rechts && <div className="no-drag shrink-0">{rechts}</div>}
      </div>
    </header>
  )
}

/** Lernkarte: Kernaussagen, Kennwerte, Praxisbezug */
export function Lernkarte({ einheit, className }: { einheit: Einheit; className?: string }) {
  const k = einheit.karte
  return (
    <section className={cx('rounded-[var(--radius-card)] bg-surface p-6 hairline', className)}>
      <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Lernkarte</div>
      <ol className="space-y-2.5">
        {k.kern.map((s, i) => (
          <li key={i} className="flex gap-3 text-[14px] leading-snug text-fg">
            <span className="num mt-[3px] text-[11px] text-faint">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      {k.werte && (
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5">
          {k.werte.map((w) => (
            <div key={w.label}>
              <div className="text-[11.5px] text-muted">{w.label}</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="num text-[19px] text-fg">{w.wert}</span>
                {w.einheit && <span className="text-[11.5px] text-muted">{w.einheit}</span>}
              </div>
              {w.hinweis && <div className="text-[11px] text-faint">{w.hinweis}</div>}
            </div>
          ))}
        </div>
      )}
      {k.praxis && (
        <p className="mt-5 border-t border-line pt-4 text-[13px] leading-relaxed text-muted">
          <span className="mr-1.5 font-medium text-accent">Praxis</span>{k.praxis}
        </p>
      )}
    </section>
  )
}

/** Eingeklappte Quellenangabe am Ende jeder Einheit */
export function Quellen({ einheit }: { einheit: Einheit }) {
  const [offen, setOffen] = useState(false)
  const meta = einheit.meta
  return (
    <div className="mt-14 border-t border-line pt-6">
      <button onClick={() => setOffen(!offen)} aria-expanded={offen} className="no-drag flex w-full items-center gap-3 text-left text-[12.5px] text-muted hover:text-fg">
        <span className="font-medium">Quellen und Prüfstatus</span>
        <StatusBadge status={meta.status} />
        <span className="text-faint">{meta.sources.length} Quellen · Stand {meta.stand}</span>
        <ChevronDown size={14} className={cx('ml-auto transition-transform', offen && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {offen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
            <div className="pt-4">
              <SourceNote meta={meta} />
              <p className="mt-3 flex items-center gap-2 text-[12px] text-faint"><Info size={12} /> {SCHEMATISCH}</p>
              <p className="mt-2 text-[12px] text-faint">Werte sind Lehrbuch-Größenordnungen für gesunde Erwachsene; Referenzbereiche können je nach Labor und Quelle leicht abweichen. Lernsoftware, kein Ersatz für Unterricht und Praxisanleitung.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Rahmen: Kopf, Bühne (children), Lernkarte + Fragen, Quellen */
export function Einheitsrahmen({ einheit, kopfRechts, children }: { einheit: Einheit; kopfRechts?: ReactNode; children: ReactNode }) {
  return (
    <>
      <NachOben />
      <Kopf einheit={einheit} rechts={kopfRechts} />
      {children}
      <div className="mt-10 grid grid-cols-12 gap-5">
        <Lernkarte einheit={einheit} className="col-span-5 self-start max-xl:col-span-12" />
        <Fragen einheit={einheit} className="col-span-7 max-xl:col-span-12" />
      </div>
      <Quellen einheit={einheit} />
    </>
  )
}

/** Bühne: schwarze Fläche für Animationen */
export function Buehne({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('relative overflow-hidden rounded-[var(--radius-card)] bg-ink hairline', className)}>{children}</div>
}
