// Gemeinsame UI-Bausteine der Module „Pflegewissenschaft“ und „Pflegerische Maßnahmen“.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, ChevronDown, Info } from 'lucide-react'
import type { ContentMeta, SourceRef } from '@shared/content'
import { Bar, SourceNote, StatusBadge, cx } from '../../../design/ui'

export const EASE = [0.22, 1, 0.36, 1] as const

export const zufallsSaat = (): string => Math.random().toString(36).slice(2)

/** stabile Pseudo-Zufallsreihenfolge je Saat */
export function mische<T>(arr: T[], seed: string): T[] {
  let h = 0
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/** Mischt so lange neu, bis die Reihenfolge nicht der Ausgangsreihenfolge entspricht. */
export function mischeAnders<T>(arr: T[], seed: string): T[] {
  if (arr.length < 2) return [...arr]
  let s = seed
  for (let k = 0; k < 8; k++) {
    const m = mische(arr, s)
    if (m.some((x, i) => x !== arr[i])) return m
    s += 'x'
  }
  return [...arr].reverse()
}

/** Mehrere ContentMeta zu einer Quellenangabe zusammenführen (Status: schwächster gewinnt). */
export function vereine(...metas: ContentMeta[]): ContentMeta {
  const seen = new Map<string, SourceRef>()
  metas.forEach((m) => m.sources.forEach((s) => seen.set(s.title, s)))
  return { sources: [...seen.values()], stand: metas[0]?.stand ?? '2026-12', status: metas.every((m) => m.status === 'geprueft') ? 'geprueft' : 'entwurf' }
}

export function Ueberzeile({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('text-[11px] font-medium uppercase tracking-[0.18em] text-muted', className)}>{children}</div>
}

/** Kopf einer Unteransicht mit Rücksprung zur Modulübersicht. */
export function Kopf({ zurueck, zurueckLabel, eyebrow, titel, text, rechts }: { zurueck: () => void; zurueckLabel: string; eyebrow: string; titel: ReactNode; text?: ReactNode; rechts?: ReactNode }) {
  return (
    <header className="mb-10">
      <button onClick={zurueck} className="no-drag group mb-8 inline-flex items-center gap-2 text-[12.5px] text-muted transition-colors hover:text-fg">
        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" /> {zurueckLabel}
      </button>
      <div className="flex items-end justify-between gap-8">
        <div>
          <Ueberzeile className="mb-3">{eyebrow}</Ueberzeile>
          <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-0.01em] text-fg">{titel}</h1>
          {text && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{text}</p>}
        </div>
        {rechts && <div className="no-drag shrink-0">{rechts}</div>}
      </div>
    </header>
  )
}

/** Eingeklappte Quellenangabe am Ende jeder Einheit. */
export function Quellen({ meta, hinweise = [], className }: { meta: ContentMeta; hinweise?: string[]; className?: string }) {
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
              {hinweise.map((h) => <p key={h} className="mt-3 flex items-start gap-2 text-[12px] leading-relaxed text-faint"><Info size={12} className="mt-0.5 shrink-0" /> {h}</p>)}
              <p className="mt-2 text-[12px] text-faint">Lernsoftware, kein Ersatz für Anleitung in der Praxis oder einrichtungsinterne Standards.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FiktivMarke({ text = 'fiktive Person' }: { text?: string }) {
  return <span className="inline-flex items-center gap-1.5 text-[11.5px] text-faint"><Info size={12} /> {text}</span>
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

/** Fortschrittspunkte als feine Linie. */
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

/** Einstiegskachel der Modulübersicht. */
export function Kachel({ nr, titel, meta, anteil, onClick, className, children }: { nr: string; titel: string; meta: string; anteil?: number; onClick: () => void; className?: string; children?: ReactNode }) {
  return (
    <motion.button onClick={onClick} whileHover={{ y: -2 }} transition={{ duration: 0.25, ease: EASE }}
      className={cx('no-drag group flex flex-col justify-between rounded-[var(--radius-card)] bg-surface p-7 text-left transition-colors hairline hover:border-line-strong', className)}>
      <div className="w-full">
        <div className="flex items-start justify-between">
          <span className="num text-[12px] text-faint">{nr}</span>
          <ArrowUpRight size={17} className="text-faint transition-colors group-hover:text-accent" />
        </div>
        <h3 className="mt-4 font-serif text-[30px] leading-tight text-fg">{titel}</h3>
        <div className="mt-1.5 text-[12.5px] text-muted">{meta}</div>
        {children}
      </div>
      {anteil !== undefined && (
        <div className="mt-8 flex w-full items-center gap-3">
          <Bar value={anteil} className="flex-1" />
          <span className="num w-10 text-right text-[11px] text-faint">{Math.round(anteil * 100)} %</span>
        </div>
      )}
    </motion.button>
  )
}

/** Einzelne Auswahlfrage (z. B. Check-Frage einer Wissenseinheit). */
export function CheckFrage({ frage, optionen, richtig, erklaerung, onAntwort }: { frage: string; optionen: string[]; richtig: number; erklaerung: string; onAntwort: (ok: boolean) => void }) {
  const [wahl, setWahl] = useState<number | null>(null)
  return (
    <div>
      <p className="text-[15px] leading-relaxed text-fg">{frage}</p>
      <div className="mt-4 space-y-1.5">
        {optionen.map((o, i) => {
          const st = wahl === null ? 'offen' : i === richtig ? 'ok' : i === wahl ? 'falsch' : 'aus'
          return (
            <button key={o} disabled={wahl !== null} onClick={() => { setWahl(i); onAntwort(i === richtig) }}
              className={cx('no-drag flex w-full items-start gap-3 rounded-xl px-4 py-2.5 text-left text-[13.5px] leading-snug transition-colors hairline',
                st === 'offen' && 'text-fg hover:border-line-strong hover:bg-raised', st === 'ok' && 'border-ok/40 text-fg', st === 'falsch' && 'border-warn/40 text-muted', st === 'aus' && 'text-faint')}>
              <span className={cx('num mt-px w-4 shrink-0 text-[12px]', st === 'ok' ? 'text-ok' : st === 'falsch' ? 'text-warn' : 'text-faint')}>{String.fromCharCode(65 + i)}</span>
              {o}
            </button>
          )
        })}
      </div>
      {wahl !== null && <div className="mt-4"><Rueckmeldung richtig={wahl === richtig}>{erklaerung}</Rueckmeldung></div>}
    </div>
  )
}
