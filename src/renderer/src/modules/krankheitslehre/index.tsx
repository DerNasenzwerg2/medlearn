// Modul „Krankheitslehre“: Wissensbibliothek nach Fachbereichen, 13-Punkte-Struktur, 3D-Bezug, Prüfungsfragen.
// Ansteuerbar per go('krankheitslehre', { id }) und optional { fach }.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Search, X } from 'lucide-react'
import { Empty, Page, PageHeader, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import {
  FACHBEREICH, FACHBEREICHE, KRANKHEITEN, KRANKHEIT_FRAGEN, krankheitById, sucheKrankheiten, type FachbereichId, type Krankheit
} from '../../content/krankheitslehre'
import Detail from './Detail'
import { EASE, FACH_ICON, inputCls } from './parts'

const istFach = (f: string | undefined): f is FachbereichId => !!f && f in FACHBEREICH

export default function Krankheitslehre() {
  const params = useNav((s) => s.params)
  const go = useNav((s) => s.go)
  const [q, setQ] = useState('')
  const [fach, setFach] = useState<FachbereichId | ''>(istFach(params.fach) ? params.fach : '')
  const suche = useRef<HTMLInputElement>(null)
  const oben = useRef<HTMLDivElement>(null)

  // Parameter von außen (z. B. aus Dashboard, Bibliothek oder Prüfung)
  useEffect(() => { if (istFach(params.fach)) setFach(params.fach) }, [params.fach])
  const gewaehlt = krankheitById(params.id)

  const liste = useMemo(() => sucheKrankheiten(q, fach ? KRANKHEITEN.filter((k) => k.fachbereich === fach) : KRANKHEITEN), [q, fach])
  const aktiv: Krankheit | undefined = gewaehlt && liste.includes(gewaehlt) ? gewaehlt : liste[0]

  const waehle = (id: string): void => go('krankheitslehre', fach ? { id, fach } : { id })

  // Beim Wechsel des Krankheitsbildes an den Anfang der Detailansicht
  useEffect(() => {
    const el = oben.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' })
  }, [aktiv?.id])

  // Tastatur: „/“ fokussiert die Suche, Pfeiltasten wechseln in der Liste
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      const tag = (e.target as HTMLElement)?.tagName
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA'
      if (e.key === '/' && !inInput) { e.preventDefault(); suche.current?.focus(); return }
      if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || !e.altKey) return
      const i = liste.findIndex((k) => k.id === aktiv?.id)
      const n = liste[Math.max(0, Math.min(liste.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]
      if (n) { e.preventDefault(); waehle(n.id) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Page>
      <PageHeader eyebrow="Krankheitslehre" title="Krankheitsbilder verstehen"
        subtitle="Ausbildungs- und examensrelevante Krankheitsbilder aus 14 Fachbereichen – jeweils in derselben 13-Punkte-Struktur, mit dem Blick der Pflege, Bezug zum 3D-Atlas und Prüfungsfragen."
        right={
          <div className="flex gap-8 text-right">
            <Zahl n={KRANKHEITEN.length} label="Krankheitsbilder" />
            <Zahl n={FACHBEREICHE.length} label="Fachbereiche" />
            <Zahl n={KRANKHEIT_FRAGEN.length} label="Prüfungsfragen" />
          </div>
        } />

      {/* Suche und Fachbereichsfilter */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[300px] max-w-[520px] flex-1">
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint" />
          <input ref={suche} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Krankheitsbild, Synonym oder ICD suchen …  ( / )"
            aria-label="Krankheitsbilder durchsuchen" className={cx(inputCls, 'pl-10 pr-10')} />
          {q && <button onClick={() => setQ('')} aria-label="Suche leeren" className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-fg"><X size={15} /></button>}
        </div>
        <span className="num ml-auto text-[12px] text-faint">{liste.length} von {KRANKHEITEN.length}</span>
      </div>
      <div className="mb-8 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Fachbereich">
        <Chip an={fach === ''} onClick={() => setFach('')}>Alle</Chip>
        {FACHBEREICHE.map((f) => {
          const Icon = FACH_ICON[f.id]
          return (
            <Chip key={f.id} an={fach === f.id} onClick={() => setFach(fach === f.id ? '' : f.id)} title={f.text}>
              <Icon size={13} strokeWidth={1.75} /> {f.name}
            </Chip>
          )
        })}
      </div>

      <div ref={oben} className="scroll-mt-6" />
      {liste.length === 0 || !aktiv ? (
        <Empty icon={<Search size={24} />} title="Kein Krankheitsbild gefunden">Suche nach Name (z. B. „Pneumonie“), Synonym („Herzinfarkt“) oder ICD-Kode („I50“) – oder setze den Fachbereichsfilter zurück.</Empty>
      ) : (
        <div className="grid grid-cols-[272px_minmax(0,1fr)] items-start gap-6 max-lg:grid-cols-1">
          <nav aria-label="Krankheitsbilder" className="sticky top-6 max-h-[calc(100vh-120px)] overflow-y-auto rounded-[var(--radius-card)] bg-surface py-2 hairline max-lg:static max-lg:max-h-72">
            <Liste liste={liste} gruppiert={!q.trim()} aktiv={aktiv.id} onWahl={waehle} />
          </nav>
          <AnimatePresence mode="wait">
            <motion.div key={aktiv.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -4 }} transition={{ duration: 0.28, ease: EASE }} className="min-w-0">
              <Detail k={aktiv} onFach={(f) => { setQ(''); setFach(f) }} />
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </Page>
  )
}

function Zahl({ n, label }: { n: number; label: string }) {
  return (
    <div>
      <div className="num text-[26px] font-light leading-none text-fg">{n}</div>
      <div className="mt-1.5 text-[11.5px] text-muted">{label}</div>
    </div>
  )
}

function Chip({ an, onClick, title, children }: { an: boolean; onClick: () => void; title?: string; children: ReactNode }) {
  return (
    <button role="radio" aria-checked={an} onClick={onClick} title={title}
      className={cx('no-drag inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12.5px] transition-colors',
        an ? 'bg-fg font-medium text-ink' : 'text-muted hairline hover:border-line-strong hover:text-fg')}>
      {children}
    </button>
  )
}

function Liste({ liste, gruppiert, aktiv, onWahl }: { liste: Krankheit[]; gruppiert: boolean; aktiv: string; onWahl: (id: string) => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  // nur die Liste selbst scrollen, nicht die Seite
  useEffect(() => {
    const el = ref.current
    const box = el?.closest('nav')
    if (!el || !box) return
    const o = el.offsetTop - box.scrollTop
    if (o < 40) box.scrollTop = el.offsetTop - 40
    else if (o + el.offsetHeight > box.clientHeight - 8) box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 8
  }, [aktiv])
  let letzte: FachbereichId | null = null
  return (
    <ul>
      {liste.map((k) => {
        const kopf = gruppiert && k.fachbereich !== letzte
        letzte = k.fachbereich
        const an = k.id === aktiv
        const Icon = FACH_ICON[k.fachbereich]
        return (
          <li key={k.id}>
            {kopf && (
              <div className="flex items-center gap-2 px-5 pb-1.5 pt-4 text-[10.5px] font-medium uppercase tracking-[0.16em] text-faint">
                <Icon size={12} strokeWidth={1.75} /> {FACHBEREICH[k.fachbereich].name}
              </div>
            )}
            <button ref={an ? ref : undefined} onClick={() => onWahl(k.id)} aria-current={an}
              className={cx('no-drag relative flex w-full items-baseline justify-between gap-3 px-5 py-2 text-left transition-colors', an ? 'bg-raised text-fg' : 'text-muted hover:bg-raised/50 hover:text-fg')}>
              {an && <motion.span layoutId="kl-liste" className="absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-accent" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
              <span className="text-[13.5px] leading-snug">{k.name}</span>
              {!gruppiert && <span className="shrink-0 text-[11px] text-faint">{FACHBEREICH[k.fachbereich].name}</span>}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
