import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ChevronDown, Info } from 'lucide-react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ContentMeta } from '@shared/content'
import { SourceNote, StatusBadge, cx } from '../../design/ui'
import { FIKTIV_HINWEIS, ROLLEN_HINWEIS, type Einstufung } from '../../content/faelle'

export const EASE = [0.22, 1, 0.36, 1] as const

interface StationsStore {
  /** bestes Gesamtergebnis je Fall (0–1) */
  best: Record<string, number>
  speichere(id: string, wert: number): void
}

export const useStation = create<StationsStore>()(
  persist(
    (set) => ({
      best: {},
      speichere: (id, wert) => set((s) => ({ best: { ...s.best, [id]: Math.max(wert, s.best[id] ?? 0) } }))
    }),
    { name: 'medlearn.faelle.v1' }
  )
)

export const ton = (e: Einstufung): 'ok' | 'neutral' | 'warn' => (e === 'geeignet' ? 'ok' : e === 'vertretbar' ? 'neutral' : 'warn')
export const punktFarbe = (e: Einstufung): string => (e === 'geeignet' ? 'bg-ok' : e === 'vertretbar' ? 'bg-muted' : 'bg-warn')

export function Zurueck({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} className="no-drag group mb-8 inline-flex items-center gap-2 text-[12.5px] text-muted transition-colors hover:text-fg">
      <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" /> {children}
    </button>
  )
}

export function Ueberzeile({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('text-[11px] font-medium uppercase tracking-[0.18em] text-muted', className)}>{children}</div>
}

export function FiktivMarke() {
  return <span className="inline-flex items-center gap-1.5 text-[11.5px] text-faint"><Info size={12} /> fiktiver Fall</span>
}

/** Eingeklappte Quellenangabe mit Fiktiv- und Rollenhinweis. */
export function Quellen({ meta, className }: { meta: ContentMeta; className?: string }) {
  const [offen, setOffen] = useState(false)
  return (
    <div className={cx('mt-14 border-t border-line pt-6', className)}>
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
              <p className="mt-3 flex items-start gap-2 text-[12px] leading-relaxed text-faint"><Info size={12} className="mt-0.5 shrink-0" /> {FIKTIV_HINWEIS}</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-faint">{ROLLEN_HINWEIS}</p>
              <p className="mt-1.5 text-[12px] text-faint">Lernsoftware, kein klinisches Entscheidungssystem und kein Ersatz für Anleitung in der Praxis.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Mehrere ContentMeta zusammenführen (Status: schwächster gewinnt). */
export function vereine(...metas: ContentMeta[]): ContentMeta {
  const seen = new Map<string, ContentMeta['sources'][number]>()
  metas.forEach((m) => m.sources.forEach((s) => seen.set(s.title, s)))
  return { sources: [...seen.values()], stand: metas[0]?.stand ?? '2026-12', status: metas.every((m) => m.status === 'geprueft') ? 'geprueft' : 'entwurf' }
}

/** Auswahl-Chip (Mehrfach- oder Einzelauswahl) */
export function Chip({ aktiv, onClick, children, disabled, className, tone }: { aktiv: boolean; onClick: () => void; children: ReactNode; disabled?: boolean; className?: string; tone?: 'ok' | 'warn' }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-pressed={aktiv}
      className={cx(
        'no-drag rounded-full px-3.5 py-1.5 text-left text-[12.5px] leading-snug transition-colors disabled:cursor-default',
        aktiv ? (tone === 'warn' ? 'bg-warn/15 text-warn ring-1 ring-warn/40' : tone === 'ok' ? 'bg-ok/15 text-ok ring-1 ring-ok/40' : 'bg-accent-dim text-accent ring-1 ring-accent/40') : 'bg-raised text-muted hairline hover:text-fg',
        className
      )}>
      {children}
    </button>
  )
}

/** „1,5“ statt „1.5“ */
export const dez = (x: number, stellen = 1): string => x.toFixed(stellen).replace('.', ',')
