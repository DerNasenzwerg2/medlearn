import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, Lock, Search, X, HelpCircle } from 'lucide-react'
import { Empty, Pill, SourceNote, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import {
  APPLIKATION_LANG, GRUPPE, GRUPPEN, KLASSEN, QUIZ, WIRKSTOFF, WIRKSTOFFE, sucheWirkstoffe, type GruppeId, type Wirkstoff
} from '../../content/pharmakologie'
import { Abschnitt, EASE, Kopf, Lernhinweis, Quellen, inputCls, selectCls, useOeffne, vereine } from './parts'

export default function Bibliothek({ start, gruppe: startGruppe }: { start?: string; gruppe?: string }) {
  const go = useNav((s) => s.go)
  const [q, setQ] = useState('')
  const [gruppe, setGruppe] = useState<GruppeId | ''>(startGruppe && GRUPPE[startGruppe as GruppeId] ? (startGruppe as GruppeId) : '')
  const [id, setId] = useState<string>(start && WIRKSTOFF[start] ? start : WIRKSTOFFE[0].id)
  const suche = useRef<HTMLInputElement>(null)

  const liste = useMemo(() => sucheWirkstoffe(q, gruppe ? WIRKSTOFFE.filter((w) => w.gruppe === gruppe) : WIRKSTOFFE), [q, gruppe])
  const sortiertNachGruppe = !q.trim()

  // Auswahl folgt dem ersten Treffer, wenn der aktuelle herausgefiltert wurde
  useEffect(() => { if (liste.length && !liste.some((w) => w.id === id)) setId(liste[0].id) }, [liste, id])

  const waehle = (w: string): void => { setId(w); go('pharmakologie', { view: 'bibliothek', wirkstoff: w }) }

  // Tastatur: Pfeiltasten in der Liste, „/“ fokussiert die Suche
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      const inInput = (e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'SELECT'
      if (e.key === '/' && !inInput) { e.preventDefault(); suche.current?.focus(); return }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      if (inInput && (e.target as HTMLElement).tagName === 'SELECT') return
      const i = liste.findIndex((w) => w.id === id)
      const n = liste[Math.max(0, Math.min(liste.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]
      if (n) { e.preventDefault(); setId(n.id) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [liste, id])

  const aktiv = WIRKSTOFF[id]

  return (
    <>
      <Kopf eyebrow="Pharmakologie · Nachschlagen" titel="Wirkstoffbibliothek"
        text="Häufige, ausbildungsrelevante Wirkstoffe mit Wirkmechanismus, Nebenwirkungen, Wechselwirkungen und dem, worauf Pflegende bei Beobachtung und Verabreichung achten." />

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[280px] flex-1">
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint" />
          <input ref={suche} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Wirkstoff, Gruppe oder Indikation suchen …  ( / )" aria-label="Wirkstoffe durchsuchen" className={cx(inputCls, 'pl-10 pr-10')} />
          {q && <button onClick={() => setQ('')} aria-label="Suche leeren" className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-fg"><X size={15} /></button>}
        </div>
        <select value={gruppe} onChange={(e) => setGruppe(e.target.value as GruppeId | '')} className={selectCls} aria-label="Nach Gruppe filtern">
          <option value="">Alle Gruppen</option>
          {KLASSEN.map((k) => (
            <optgroup key={k} label={k}>
              {GRUPPEN.filter((g) => g.klasse === k).map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </optgroup>
          ))}
        </select>
        <span className="num ml-auto text-[12px] text-faint">{liste.length} von {WIRKSTOFFE.length}</span>
      </div>

      {liste.length === 0 ? (
        <Empty icon={<Search size={24} />} title="Kein Wirkstoff gefunden">Suche nach Wirkstoffname, Gruppe (z. B. „Betablocker“) oder Indikation (z. B. „Vorhofflimmern“).</Empty>
      ) : (
        <div className="grid grid-cols-[320px_minmax(0,1fr)] items-start gap-6 max-lg:grid-cols-1">
          <nav aria-label="Wirkstoffe" className="sticky top-6 max-h-[calc(100vh-140px)] overflow-y-auto rounded-[var(--radius-card)] bg-surface py-2 hairline max-lg:static max-lg:max-h-72">
            <Liste liste={liste} gruppiert={sortiertNachGruppe} aktiv={id} onWahl={waehle} />
          </nav>
          <AnimatePresence mode="wait">
            {aktiv && (
              <motion.div key={aktiv.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -4 }} transition={{ duration: 0.28, ease: EASE }}>
                <Detail w={aktiv} onGruppe={(g) => { setQ(''); setGruppe(g) }} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <Quellen meta={vereine(...WIRKSTOFFE.map((w) => w.meta), ...GRUPPEN.map((g) => g.meta))} />
    </>
  )
}

function Liste({ liste, gruppiert, aktiv, onWahl }: { liste: Wirkstoff[]; gruppiert: boolean; aktiv: string; onWahl: (id: string) => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  // nur die Liste selbst scrollen, nicht die Seite
  useEffect(() => {
    const el = ref.current
    const box = el?.closest('nav')
    if (!el || !box) return
    const oben = el.offsetTop - box.scrollTop
    if (oben < 40) box.scrollTop = el.offsetTop - 40
    else if (oben + el.offsetHeight > box.clientHeight - 8) box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 8
  }, [aktiv])
  let letzte: GruppeId | null = null
  return (
    <ul>
      {liste.map((w) => {
        const kopf = gruppiert && w.gruppe !== letzte
        letzte = w.gruppe
        const an = w.id === aktiv
        return (
          <li key={w.id}>
            {kopf && <div className="px-5 pb-1.5 pt-4 text-[10.5px] font-medium uppercase tracking-[0.16em] text-faint">{GRUPPE[w.gruppe].name}</div>}
            <button ref={an ? ref : undefined} onClick={() => onWahl(w.id)} aria-current={an}
              className={cx('no-drag relative flex w-full items-baseline justify-between gap-3 px-5 py-2 text-left transition-colors', an ? 'bg-raised text-fg' : 'text-muted hover:bg-raised/50 hover:text-fg')}>
              {an && <motion.span layoutId="ph-liste" className="absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-accent" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
              <span className="truncate text-[13.5px]">{w.name}</span>
              {!gruppiert && <span className="shrink-0 text-[11px] text-faint">{GRUPPE[w.gruppe].name.replace(/ \(.*\)$/, '')}</span>}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

function Detail({ w, onGruppe }: { w: Wirkstoff; onGruppe: (g: GruppeId) => void }) {
  const oeffne = useOeffne()
  const g = GRUPPE[w.gruppe]
  const fragen = QUIZ.filter((q) => q.wirkstoff === w.id).length
  return (
    <article className="rounded-[var(--radius-card)] bg-surface p-8 hairline max-xl:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => onGruppe(g.id)} title="Nach dieser Gruppe filtern" className="no-drag text-[11px] font-medium uppercase tracking-[0.18em] text-muted hover:text-fg">{g.klasse} · {g.name}</button>
      </div>
      <h2 className="mt-3 font-serif text-[46px] leading-[1.02] tracking-[-0.01em] text-fg">{w.name}</h2>
      <p className="mt-1.5 text-[14px] text-muted">{w.untergruppe}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {w.hochrisiko && <Pill tone="warn"><AlertTriangle size={11} /> Hochrisikoarzneimittel</Pill>}
        {w.btm && <Pill tone="warn"><Lock size={11} /> Betäubungsmittel</Pill>}
        {w.applikation.map((a) => <span key={a} title={APPLIKATION_LANG[a]} className="num rounded-full px-2.5 py-0.5 text-[11.5px] text-muted hairline">{a}</span>)}
        {g.endung && <span className="ml-1 text-[12px] text-faint">Endung <span className="num text-muted">{g.endung.muster}</span></span>}
      </div>

      <div className="mt-8 border-l-2 border-accent/60 pl-5">
        <div className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Wirkmechanismus</div>
        <p className="max-w-3xl text-[15px] leading-relaxed text-fg">{w.mechanismus}</p>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-x-10 gap-y-8 max-xl:grid-cols-1">
        <Feld titel="Indikationen" punkte={w.indikationen} />
        <Feld titel="Kontraindikationen" punkte={w.kontraindikationen} />
        <Feld titel="Nebenwirkungen" punkte={w.nebenwirkungen} />
        <Feld titel="Wichtige Wechselwirkungen" punkte={w.wechselwirkungen} />
      </div>

      <div className="mt-9 grid grid-cols-2 gap-x-10 gap-y-8 rounded-2xl bg-raised/50 p-6 hairline max-xl:grid-cols-1">
        <Feld titel="Pflegerische Beobachtung" punkte={w.beobachtung} akzent />
        <Feld titel="Besonderheiten bei der Verabreichung" punkte={w.verabreichung} akzent />
      </div>

      {w.merke && <p className="mt-6 text-[13.5px] leading-relaxed text-muted"><span className="font-medium text-fg">Merke: </span>{w.merke}</p>}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        {fragen > 0 && (
          <button onClick={() => oeffne('quiz', { wirkstoff: w.id })} className="no-drag inline-flex items-center gap-2 text-[13px] text-accent hover:underline">
            <HelpCircle size={14} /> {fragen} {fragen === 1 ? 'Quizfrage' : 'Quizfragen'} zu {w.name}
          </button>
        )}
      </div>

      <Lernhinweis kompakt className="mt-8" />
      <SourceNote meta={w.meta} className="mt-4" />
    </article>
  )
}

function Feld({ titel, punkte, akzent }: { titel: string; punkte: string[]; akzent?: boolean }) {
  return (
    <Abschnitt titel={titel}>
      <ul className="space-y-2">
        {punkte.map((p) => (
          <li key={p} className="flex gap-3 text-[13.5px] leading-relaxed text-fg/90">
            <span className={cx('mt-[9px] h-1 w-1 shrink-0 rounded-full', akzent ? 'bg-accent' : 'bg-faint')} />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </Abschnitt>
  )
}
