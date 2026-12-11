// Gemeinsame Bausteine der Prüfungssimulation.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, Info } from 'lucide-react'
import type { ContentMeta } from '@shared/content'
import { Bar, SourceNote, StatusBadge, cx } from '../../design/ui'
import {
  BEWERTUNG_HINWEIS, KOMPETENZBEREICHE, OPERATOR, ROEMISCH, anteil,
  type AspektErgebnis, type Kb, type Kernaspekt, type OperatorId
} from '../../content/pruefung'

export const EASE = [0.22, 1, 0.36, 1] as const

export function Ueberzeile({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('text-[11px] font-medium uppercase tracking-[0.18em] text-muted', className)}>{children}</div>
}

export function Zurueck({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className="no-drag group inline-flex items-center gap-2 text-[12.5px] text-muted transition-colors hover:text-fg">
      <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" /> {label}
    </button>
  )
}

export function Kopf({ zurueck, eyebrow, titel, text, rechts }: { zurueck: () => void; eyebrow: string; titel: ReactNode; text?: ReactNode; rechts?: ReactNode }) {
  return (
    <header className="mb-10">
      <div className="mb-8"><Zurueck onClick={zurueck} label="Prüfungssimulation" /></div>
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

/** Hervorgehobener Operator mit Erklärung beim Überfahren */
export function OperatorMarke({ id, gross }: { id: OperatorId; gross?: boolean }) {
  const o = OPERATOR[id]
  return (
    <span title={`${o.label}: ${o.verlangt}`}
      className={cx('inline-flex items-center rounded-full bg-accent-dim font-medium uppercase text-accent', gross ? 'px-3 py-1 text-[11.5px] tracking-[0.16em]' : 'px-2 py-0.5 text-[10.5px] tracking-[0.14em]')}>
      {o.label}
    </span>
  )
}

export function KbMarken({ kbs }: { kbs: Kb[] }) {
  return (
    <span className="inline-flex gap-1">
      {kbs.map((k) => (
        <span key={k} title={`Kompetenzbereich ${ROEMISCH[k]}: ${KOMPETENZBEREICHE[k].titel}`}
          className="num inline-flex h-[22px] min-w-[30px] items-center justify-center rounded-full px-2 text-[10.5px] text-muted hairline">KB {ROEMISCH[k]}</span>
      ))}
    </span>
  )
}

/* ---------- Zeit ---------- */

export const mmss = (sek: number): string => {
  const s = Math.max(0, Math.floor(sek))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const r = String(s % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${String(m).padStart(2, '0')}:${r}`
}

/** Sekundentakt seit `start` (ms). Läuft nur, solange `aktiv`. */
export function useVerstrichen(start: number | null, aktiv = true): number {
  const [jetzt, setJetzt] = useState(() => Date.now())
  useEffect(() => {
    if (!aktiv || start === null) return
    const t = setInterval(() => setJetzt(Date.now()), 500)
    return () => clearInterval(t)
  }, [aktiv, start])
  return start === null ? 0 : Math.max(0, (jetzt - start) / 1000)
}

/** Dezente Uhr: Restzeit (bei Limit) oder verstrichene Zeit */
export function Uhr({ verstrichen, limitMin }: { verstrichen: number; limitMin: number | null }) {
  const rest = limitMin ? limitMin * 60 - verstrichen : null
  const knapp = rest !== null && rest < 300
  return (
    <div className="flex items-center gap-2" aria-label={rest !== null ? 'Restzeit' : 'Bearbeitungszeit'}>
      <span className={cx('h-1.5 w-1.5 rounded-full', knapp ? 'bg-warn' : 'bg-faint')} />
      <span className={cx('num text-[13px] tracking-tight', knapp ? 'text-warn' : 'text-muted')}>{mmss(rest ?? verstrichen)}</span>
      <span className="text-[11px] text-faint">{rest !== null ? 'verbleibend' : 'Zeit'}</span>
    </div>
  )
}

/** Optionaler Timer (mündliche Prüfung, Vorbereitung) */
export function OptionalerTimer({ minuten, label }: { minuten: number; label: string }) {
  const [start, setStart] = useState<number | null>(null)
  const v = useVerstrichen(start, start !== null)
  return (
    <div className="flex items-center gap-3">
      {start === null
        ? <button onClick={() => setStart(Date.now())} className="no-drag rounded-full px-3 py-1 text-[12px] text-muted hairline hover:text-fg">{label} · {minuten} Min. starten</button>
        : <>
            <Uhr verstrichen={v} limitMin={minuten} />
            <button onClick={() => setStart(null)} className="no-drag text-[11.5px] text-faint hover:text-fg">zurücksetzen</button>
          </>}
    </div>
  )
}

/* ---------- Erwartungshorizont mit Selbstbewertung ---------- */

/**
 * Erwartungshorizont: automatische Treffer (Orientierung) + Selbstbewertung je Kernaspekt.
 * `erfuellt` = aktueller Stand (auto oder selbst angepasst); onToggle schaltet einen Aspekt um.
 */
export function Erwartungshorizont({ aspekte, auto, erfuellt, onToggle, deckel, muster, hinweis = true }: {
  aspekte: Kernaspekt[]; auto?: AspektErgebnis[]; erfuellt: Record<string, boolean>; onToggle?: (id: string) => void; deckel?: number; muster: string; hinweis?: boolean
}) {
  const summe = aspekte.reduce((s, a) => s + (erfuellt[a.id] ? a.punkte : 0), 0)
  const max = aspekte.reduce((s, a) => s + a.punkte, 0)
  const p = deckel ? Math.min(deckel, summe) : summe
  const m = deckel ? Math.min(deckel, max) : max
  return (
    <div className="space-y-6">
      <div>
        <div className="mb-3 flex items-baseline justify-between">
          <Ueberzeile>Erwartungshorizont</Ueberzeile>
          <span className="num text-[12px] text-muted">{p} / {m} P.{deckel && deckel < max ? <span className="text-faint"> · höchstens {deckel}</span> : null}</span>
        </div>
        <ul className="space-y-1.5">
          {aspekte.map((a) => {
            const an = !!erfuellt[a.id]
            const fund = auto?.find((x) => x.id === a.id)
            const geaendert = fund !== undefined && fund.treffer !== an
            return (
              <li key={a.id}>
                <button disabled={!onToggle} onClick={() => onToggle?.(a.id)}
                  className={cx('no-drag flex w-full items-start gap-3 rounded-xl px-4 py-2.5 text-left transition-colors hairline', onToggle && 'hover:bg-raised', an ? 'border-ok/30' : '')}>
                  <span className={cx('mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[5px]', an ? 'bg-ok text-ink' : 'border border-line-strong')}>{an && <Check size={11} strokeWidth={3} />}</span>
                  <span className="flex-1 text-[13.5px] leading-snug">
                    <span className={an ? 'text-fg' : 'text-muted'}>{a.label}</span>
                    {fund?.treffer && fund.fund && <span className="ml-2 text-[11.5px] text-faint">erkannt: „{fund.fund}“</span>}
                    {geaendert && <span className="ml-2 text-[11.5px] text-accent">selbst bewertet</span>}
                  </span>
                  <span className="num text-[11.5px] text-faint">{a.punkte} P.</span>
                </button>
              </li>
            )
          })}
        </ul>
        {hinweis && <p className="mt-3 flex items-start gap-2 text-[12px] leading-relaxed text-faint"><Info size={12} className="mt-0.5 shrink-0" /> {BEWERTUNG_HINWEIS}</p>}
      </div>
      <div>
        <Ueberzeile className="mb-2">Musterlösung</Ueberzeile>
        <p className="text-[14px] leading-relaxed text-fg/90">{muster}</p>
      </div>
    </div>
  )
}

/** Punkte aus Selbstbewertungs-Status */
export function punkteAus(aspekte: Kernaspekt[], erfuellt: Record<string, boolean>, deckel?: number): number {
  const s = aspekte.reduce((x, a) => x + (erfuellt[a.id] ? a.punkte : 0), 0)
  return deckel ? Math.min(deckel, s) : s
}

/* ---------- sonstiges ---------- */

export function KbBalken({ kb, punkte, max }: { kb: Kb; punkte: number; max: number }) {
  const a = anteil({ punkte, max })
  return (
    <div className="grid grid-cols-[44px_1fr_auto] items-center gap-4">
      <span className="font-serif text-[22px] leading-none text-fg">{ROEMISCH[kb]}</span>
      <div>
        <div className="mb-1.5 text-[12.5px] text-muted">{KOMPETENZBEREICHE[kb].kurz}</div>
        <Bar value={a} color={max === 0 ? 'var(--color-line-strong)' : a >= 0.67 ? 'var(--color-ok)' : a >= 0.5 ? 'var(--color-accent)' : 'var(--color-warn)'} />
      </div>
      <span className="num w-20 text-right text-[12px] text-muted">{max ? `${Math.round(a * 100)} %` : '–'}</span>
    </div>
  )
}

export function Kachel({ nr, titel, meta, onClick, className, children }: { nr: string; titel: string; meta: string; onClick: () => void; className?: string; children?: ReactNode }) {
  return (
    <motion.div role="button" tabIndex={0} onClick={onClick} onKeyDown={(e) => { if (e.key === 'Enter') onClick() }} whileHover={{ y: -2 }} transition={{ duration: 0.25, ease: EASE }}
      className={cx('no-drag group flex cursor-pointer flex-col rounded-[var(--radius-card)] bg-surface p-7 text-left transition-colors hairline hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60', className)}>
      <div className="flex items-start justify-between">
        <span className="num text-[12px] text-faint">{nr}</span>
        <ArrowUpRight size={17} className="text-faint transition-colors group-hover:text-accent" />
      </div>
      <h3 className="mt-4 font-serif text-[30px] leading-tight text-fg">{titel}</h3>
      <div className="mt-1.5 text-[12.5px] text-muted">{meta}</div>
      {children}
    </motion.div>
  )
}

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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Mehrere ContentMeta zu einer Quellenangabe zusammenführen */
export function vereine(...metas: ContentMeta[]): ContentMeta {
  const seen = new Map<string, ContentMeta['sources'][number]>()
  metas.forEach((m) => m.sources.forEach((s) => seen.set(s.title, s)))
  return { sources: [...seen.values()], stand: metas[0]?.stand ?? '2026-12', status: metas.every((m) => m.status === 'geprueft') ? 'geprueft' : 'entwurf' }
}

export function NachOben() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.scrollIntoView({ block: 'start' }) }, [])
  return <div ref={ref} className="scroll-mt-14" />
}
