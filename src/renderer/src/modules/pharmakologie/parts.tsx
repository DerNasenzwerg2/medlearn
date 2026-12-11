// Gemeinsame UI-Bausteine des Moduls „Pharmakologie“.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ChevronDown, ShieldAlert } from 'lucide-react'
import type { ContentMeta, SourceRef } from '@shared/content'
import { SourceNote, StatusBadge, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import { HINWEIS, STAND } from '../../content/pharmakologie'

export const EASE = [0.22, 1, 0.36, 1] as const

export type Ansicht = 'uebersicht' | 'bibliothek' | 'quiz' | 'zuordnung' | 'einheiten' | 'rechnen' | 'sicherheit'
export const ANSICHTEN: Ansicht[] = ['uebersicht', 'bibliothek', 'quiz', 'zuordnung', 'einheiten', 'rechnen', 'sicherheit']

export function useOeffne(): (view: Ansicht, extra?: Record<string, string>) => void {
  const go = useNav((s) => s.go)
  return (view, extra = {}) => go('pharmakologie', view === 'uebersicht' ? {} : { view, ...extra })
}

/** zufällig mischen (Fisher-Yates, nicht deterministisch) */
export function mische<T>(arr: readonly T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
export const zufallsSaat = (): number => (Math.random() * 2 ** 31) >>> 0

/** Kopf einer Unteransicht mit Rücksprung zur Modulübersicht */
export function Kopf({ eyebrow, titel, text, rechts }: { eyebrow: string; titel: ReactNode; text?: ReactNode; rechts?: ReactNode }) {
  const oeffne = useOeffne()
  return (
    <header className="mb-10">
      <button onClick={() => oeffne('uebersicht')} className="no-drag group mb-8 inline-flex items-center gap-2 text-[12.5px] text-muted transition-colors hover:text-fg">
        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" /> Pharmakologie
      </button>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{eyebrow}</div>
          <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-0.01em] text-fg">{titel}</h1>
          {text && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{text}</p>}
        </div>
        {rechts && <div className="no-drag shrink-0">{rechts}</div>}
      </div>
    </header>
  )
}

/** Hinweis: Lernsoftware, keine Dosierungen */
export function Lernhinweis({ className, kompakt }: { className?: string; kompakt?: boolean }) {
  return (
    <div className={cx('flex items-start gap-3 rounded-2xl border border-warn/25 bg-warn/[0.06] text-[13px] leading-relaxed text-fg', kompakt ? 'px-4 py-3' : 'px-5 py-4', className)}>
      <ShieldAlert size={16} className="mt-0.5 shrink-0 text-warn" />
      <span><span className="font-medium">Lernsoftware.</span> <span className="text-muted">{HINWEIS.replace(/^Lernsoftware – k/, 'K')}</span></span>
    </div>
  )
}

/** Mehrere ContentMeta zusammenführen */
export function vereine(...metas: ContentMeta[]): ContentMeta {
  const seen = new Map<string, SourceRef>()
  metas.forEach((m) => m.sources.forEach((s) => seen.set(s.title, s)))
  return { sources: [...seen.values()], stand: metas[0]?.stand ?? STAND, status: metas.every((m) => m.status === 'geprueft') ? 'geprueft' : 'entwurf' }
}

/** Eingeklappte Quellenangabe am Ende einer Ansicht */
export function Quellen({ meta, className }: { meta: ContentMeta; className?: string }) {
  const [offen, setOffen] = useState(false)
  return (
    <div className={cx('mt-14 border-t border-line pt-6', className)}>
      <button onClick={() => setOffen(!offen)} className="no-drag flex w-full items-center gap-3 text-left text-[12.5px] text-muted hover:text-fg">
        <span className="font-medium">Quellen und Prüfstatus</span>
        <StatusBadge status={meta.status} />
        <span className="text-faint">{meta.sources.length} {meta.sources.length === 1 ? 'Quelle' : 'Quellen'} · Stand {meta.stand}</span>
        <ChevronDown size={14} className={cx('ml-auto transition-transform', offen && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {offen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
            <div className="pt-4">
              <SourceNote meta={meta} />
              <p className="mt-3 text-[12px] text-faint">{HINWEIS}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Rückmeldung nach einer Antwort */
export function Rueckmeldung({ ton, titel, children }: { ton: 'ok' | 'warn' | 'err'; titel: string; children?: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}
      className="flex gap-4 rounded-2xl bg-raised/60 p-5 hairline">
      <span className={cx('mt-1.5 h-2 w-2 shrink-0 rounded-full', ton === 'ok' ? 'bg-ok' : ton === 'warn' ? 'bg-warn' : 'bg-err')} />
      <div className="min-w-0 text-[14px] leading-relaxed">
        <div className="mb-1 font-medium text-fg">{titel}</div>
        {children && <div className="text-muted">{children}</div>}
      </div>
    </motion.div>
  )
}

/** Auswahlknopf in Quiz-Listen */
export function Wahl({ status, onClick, children, buchstabe }: { status: 'offen' | 'ok' | 'falsch' | 'aus'; onClick?: () => void; children: ReactNode; buchstabe?: string }) {
  return (
    <button onClick={onClick} disabled={status !== 'offen'}
      className={cx('no-drag flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left text-[14px] leading-snug transition-colors hairline',
        status === 'offen' && 'text-fg hover:border-line-strong hover:bg-raised',
        status === 'ok' && 'border-ok/40 bg-ok/10 text-fg',
        status === 'falsch' && 'border-err/40 bg-err/10 text-fg',
        status === 'aus' && 'text-faint')}>
      {buchstabe && <span className="num mt-px w-4 shrink-0 text-[12px] text-faint">{buchstabe}</span>}
      <span>{children}</span>
    </button>
  )
}

export function Fortschritt({ n, i, ergebnisse }: { n: number; i: number; ergebnisse: (boolean | undefined)[] }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Frage ${i + 1} von ${n}`}>
      {Array.from({ length: n }, (_, k) => (
        <span key={k} className={cx('h-[3px] rounded-full transition-all duration-300',
          k === i ? 'w-6 bg-fg' : ergebnisse[k] === true ? 'w-3 bg-ok/70' : ergebnisse[k] === false ? 'w-3 bg-err/70' : 'w-3 bg-line-strong')} />
      ))}
    </div>
  )
}

export function NachOben() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.scrollIntoView({ block: 'start' }) }, [])
  return <div ref={ref} className="scroll-mt-14" />
}

export function Abschnitt({ titel, children, className }: { titel: string; children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{titel}</h3>
      {children}
    </section>
  )
}

export const inputCls = 'no-drag h-11 w-full rounded-xl bg-raised px-4 text-[14px] text-fg outline-none transition-colors hairline placeholder:text-faint focus:border-line-strong focus-visible:ring-2 focus-visible:ring-accent/40'
export const selectCls = 'no-drag h-11 rounded-xl bg-raised px-3 text-[13.5px] text-fg outline-none hairline focus:border-line-strong'
