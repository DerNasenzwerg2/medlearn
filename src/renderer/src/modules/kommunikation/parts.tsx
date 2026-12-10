import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ChevronDown, Info } from 'lucide-react'
import type { ContentMeta, SourceRef } from '@shared/content'
import { Button, SourceNote, StatusBadge, cx } from '../../design/ui'
import { logAnswer } from '../../lib/activity'
import { FIKTIV_HINWEIS, STAND } from '../../content/kommunikation'
import { useFortschritt, type Bereich } from './store'

export const EASE = [0.22, 1, 0.36, 1] as const

/** stabile Pseudo-Zufallsreihenfolge je Aussage */
export function mische<T>(arr: T[], seed: string): T[] {
  let h = 0
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/** Antwort protokollieren (Statistik) und lokal als bearbeitet markieren. */
export function antworte(bereich: Bereich, itemId: string, correct: boolean): void {
  logAnswer('kommunikation', `${bereich}.${itemId}`, correct, `kommunikation.${bereich}`)
  useFortschritt.getState().markiere(bereich, itemId)
}

/** Kopf einer Lerneinheit mit Rücksprung zur Modulübersicht. */
export function Kopf({ zurueck, eyebrow, titel, text, rechts }: { zurueck: () => void; eyebrow: string; titel: ReactNode; text?: ReactNode; rechts?: ReactNode }) {
  return (
    <header className="mb-10">
      <button onClick={zurueck} className="no-drag group mb-8 inline-flex items-center gap-2 text-[12.5px] text-muted transition-colors hover:text-fg">
        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" /> Kommunikation
      </button>
      <div className="flex items-end justify-between gap-8">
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

/** Mehrere ContentMeta zu einer Quellenangabe zusammenführen (Status: schwächster gewinnt). */
export function vereine(...metas: ContentMeta[]): ContentMeta {
  const seen = new Map<string, SourceRef>()
  metas.forEach((m) => m.sources.forEach((s) => seen.set(s.title, s)))
  return { sources: [...seen.values()], stand: metas[0]?.stand ?? STAND, status: metas.every((m) => m.status === 'geprueft') ? 'geprueft' : 'entwurf' }
}

/** Eingeklappte Quellenangabe am Ende jeder Einheit. */
export function Quellen({ meta, fiktiv, className }: { meta: ContentMeta; fiktiv?: boolean; className?: string }) {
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
              {fiktiv && <p className="mt-3 flex items-center gap-2 text-[12px] text-faint"><Info size={12} /> {FIKTIV_HINWEIS}</p>}
              <p className="mt-2 text-[12px] text-faint">Lernsoftware, kein Ersatz für Anleitung in der Praxis oder einrichtungsinterne Standards.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FiktivMarke() {
  return <span className="inline-flex items-center gap-1.5 text-[11.5px] text-faint"><Info size={12} /> fiktive Situation</span>
}

/** Rückmeldung nach einer Antwort – ruhig, ohne Farbflächen. */
export function Rueckmeldung({ richtig, titel, children }: { richtig: boolean; titel?: string; children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}
      className="flex gap-4 rounded-2xl bg-raised/60 p-5 hairline">
      <span className={cx('mt-1.5 h-2 w-2 shrink-0 rounded-full', richtig ? 'bg-ok' : 'bg-warn')} />
      <div className="text-[14px] leading-relaxed">
        <div className="mb-1 font-medium text-fg">{titel ?? (richtig ? 'Richtig' : 'Nicht ganz')}</div>
        <div className="text-muted">{children}</div>
      </div>
    </motion.div>
  )
}

export function Weiter({ onClick, children = 'Weiter' }: { onClick: () => void; children?: ReactNode }) {
  return <Button variant="primary" onClick={onClick}>{children}</Button>
}

/** Fortschrittspunkte, z. B. „3 / 12“ als feine Linie. */
export function Schritte({ n, i, erledigt }: { n: number; i: number; erledigt?: (k: number) => boolean }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: n }, (_, k) => (
        <span key={k} className={cx('h-[3px] rounded-full transition-all duration-300', k === i ? 'w-6 bg-fg' : erledigt?.(k) ? 'w-3 bg-accent/70' : 'w-3 bg-line-strong')} />
      ))}
    </div>
  )
}

/** Scrollt den Seitencontainer beim Einblenden einer neuen Ansicht nach oben. */
export function NachOben() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.scrollIntoView({ block: 'start' }) }, [])
  return <div ref={ref} className="scroll-mt-14" />
}
