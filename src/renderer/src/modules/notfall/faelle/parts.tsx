import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ChevronDown, Info } from 'lucide-react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ContentMeta } from '@shared/content'
import { SourceNote, StatusBadge, cx } from '../../../design/ui'
import { FIKTIV_HINWEIS, ROLLEN_HINWEIS, type Einstufung } from '../../../content/notfall/faelle'

export const EASE = [0.22, 1, 0.36, 1] as const

export type Feedback = 'ende' | 'sofort'

interface FaelleStore {
  /** bestes Gesamtergebnis je Fall (0–1) */
  best: Record<string, number>
  feedback: Feedback
  speichere(id: string, wert: number): void
  setFeedback(f: Feedback): void
}

export const useFaelle = create<FaelleStore>()(
  persist(
    (set) => ({
      best: {},
      feedback: 'ende',
      speichere: (id, wert) => set((s) => ({ best: { ...s.best, [id]: Math.max(wert, s.best[id] ?? 0) } })),
      setFeedback: (feedback) => set({ feedback })
    }),
    { name: 'medlearn.notfall.faelle.v1' }
  )
)

export const ton = (e: Einstufung): 'ok' | 'neutral' | 'warn' => (e === 'geeignet' ? 'ok' : e === 'vertretbar' ? 'neutral' : 'warn')

/** Breite eines Elements (ResizeObserver). */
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
export function Quellen({ meta, className, offen: start = false }: { meta: ContentMeta; className?: string; offen?: boolean }) {
  const [offen, setOffen] = useState(start)
  return (
    <div className={cx('mt-14 border-t border-line pt-6', className)}>
      <button onClick={() => setOffen(!offen)} className="no-drag flex w-full items-center gap-3 text-left text-[12.5px] text-muted hover:text-fg">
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
              <p className="mt-1.5 text-[12px] text-faint">Lernsoftware, kein klinisches Entscheidungssystem und kein Ersatz für Anleitung in der Praxis oder einrichtungsinterne Standards.</p>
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
