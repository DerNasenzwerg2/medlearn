// Detailansicht eines Krankheitsbildes: 13 Punkte mit Sprungmarken, 3D-Bezug, Schema, Prüfungsfragen.
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { AlertTriangle, GraduationCap } from 'lucide-react'
import { Pill, SourceNote, StatusBadge, cx } from '../../design/ui'
import { FACHBEREICH, PUNKTE, fragenZu, type Krankheit, type PunktKey, type TextPunkt } from '../../content/krankheitslehre'
import { FACH_ICON, Punkttext, Ueberzeile } from './parts'
import Fragen from './Fragen'
import KoronarSchema from './KoronarSchema'

const Organ3D = lazy(() => import('./Organ3D'))

type Marke = { key: string; nr?: number; titel: string }

export default function Detail({ k, onFach }: { k: Krankheit; onFach: (f: Krankheit['fachbereich']) => void }) {
  const fb = FACHBEREICH[k.fachbereich]
  const Icon = FACH_ICON[k.fachbereich]
  const anzahlFragen = fragenZu(k.id).length

  const marken: Marke[] = [
    { key: 'atlas', titel: k.schema === 'koronar' ? 'Herz & Versorgung' : 'Im 3D-Atlas' },
    ...PUNKTE.map((p) => ({ key: p.key, nr: p.nr, titel: p.titel })),
    { key: 'fragen', titel: `Prüfungsfragen (${anzahlFragen})` }
  ]
  const aktiv = useAktiveMarke(marken.map((m) => m.key), k.id)

  const spring = (key: string): void => {
    document.getElementById(`kl-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <article className="rounded-[var(--radius-card)] bg-surface hairline">
      {/* Kopf */}
      <header className="border-b border-line px-10 pb-8 pt-9 max-xl:px-7">
        <button onClick={() => onFach(k.fachbereich)} title="Nach diesem Fachbereich filtern"
          className="no-drag inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-fg">
          <Icon size={13} strokeWidth={1.75} /> {fb.name}
        </button>
        <h2 className="mt-3 font-serif text-[48px] leading-[1.02] tracking-[-0.01em] text-fg max-xl:text-[40px]">{k.name}</h2>
        <p className="mt-3 max-w-[64ch] text-[15.5px] leading-relaxed text-muted">{k.kurz}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {k.icd && <span className="num rounded-full px-2.5 py-0.5 text-[11.5px] text-muted hairline" title="ICD-10-GM">ICD-10 {k.icd}</span>}
          <StatusBadge status={k.meta.status} />
          <span className="text-[12px] text-faint">Stand {k.meta.stand}</span>
          {k.synonyme.length > 0 && <span className="ml-1 text-[12px] text-faint">auch: {k.synonyme.slice(0, 4).join(', ')}</span>}
        </div>
      </header>

      <div className="grid grid-cols-[176px_minmax(0,1fr)] gap-10 px-10 pb-12 pt-8 max-xl:grid-cols-1 max-xl:px-7">
        {/* Sprungmarken */}
        <nav aria-label="Abschnitte" className="sticky top-6 self-start max-xl:hidden">
          <Ueberzeile className="mb-3">Inhalt</Ueberzeile>
          <ol className="space-y-px border-l border-line">
            {marken.map((m) => {
              const an = aktiv === m.key
              return (
                <li key={m.key}>
                  <button onClick={() => spring(m.key)} aria-current={an ? 'location' : undefined}
                    className={cx('no-drag -ml-px flex w-full items-baseline gap-2 border-l py-[5px] pl-3 text-left text-[12.5px] leading-snug transition-colors',
                      an ? 'border-fg text-fg' : 'border-transparent text-muted hover:text-fg')}>
                    <span className="num w-4 shrink-0 text-[10.5px] text-faint">{m.nr ?? ''}</span>
                    <span>{m.titel}</span>
                    {m.key === 'warnzeichen' && <span className="ml-auto mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-err" aria-hidden />}
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="min-w-0">
          {/* 3D-Bezug bzw. Koronarschema */}
          <Abschnitt id="atlas" titel={k.schema === 'koronar' ? 'Herz und koronare Versorgungsgebiete' : 'Betroffene Strukturen im 3D-Atlas'} breit>
            <Suspense fallback={<div className={cx(k.atlas.length ? "h-[340px] bg-black" : "h-12", "rounded-2xl hairline")} />}>
              <Organ3D atlas={k.atlas} hinweis={k.atlasHinweis} />
            </Suspense>
            {k.schema === 'koronar' && (
              <div className="mt-8 border-t border-line pt-8">
                <KoronarSchema />
              </div>
            )}
          </Abschnitt>

          {PUNKTE.filter((p) => p.key !== 'quellen').map((p) => (
            <Abschnitt key={p.key} id={p.key} nr={p.nr} titel={p.titel}>
              <Punkt k={k} p={p.key as TextPunkt} />
            </Abschnitt>
          ))}

          <Abschnitt id="quellen" nr={13} titel="Quellen und fachlicher Aktualitätsstand">
            <p className="mb-4 max-w-[70ch] text-[14.5px] leading-relaxed text-fg/90">{k.aktualitaet}</p>
            <SourceNote meta={k.meta} />
            <p className="mt-3 max-w-[70ch] text-[12px] leading-relaxed text-faint">
              Lernsoftware – kein Ersatz für ärztliche Diagnose, Leitlinie oder hausinterne Standards. Keine Dosierungen, keine patientenbezogenen Therapieempfehlungen.
            </p>
          </Abschnitt>

          <Abschnitt id="fragen" titel="Prüfungsfragen zu diesem Krankheitsbild" icon={<GraduationCap size={18} strokeWidth={1.6} className="text-muted" />} breit>
            <Fragen k={k} />
          </Abschnitt>
        </div>
      </div>
    </article>
  )
}

function Abschnitt({ id, nr, titel, icon, breit, children }: { id: PunktKey | 'atlas' | 'fragen'; nr?: number; titel: string; icon?: ReactNode; breit?: boolean; children: ReactNode }) {
  return (
    <section id={`kl-${id}`} data-marke={id} className={cx('scroll-mt-6 border-t border-line py-9 first:border-t-0 first:pt-0', !breit && 'max-w-[72ch]')}>
      <h3 className="mb-5 flex items-baseline gap-3">
        {nr !== undefined && <span className="num text-[12px] text-faint">{String(nr).padStart(2, '0')}</span>}
        {icon}
        <span className="font-serif text-[27px] leading-tight text-fg">{titel}</span>
      </h3>
      {children}
    </section>
  )
}

function Liste({ punkte, ton }: { punkte: string[]; ton?: 'err' | 'accent' }) {
  return (
    <ul className="space-y-2.5">
      {punkte.map((t) => (
        <li key={t} className="flex gap-3 text-[14.5px] leading-relaxed text-fg/90">
          <span className={cx('mt-[10px] h-1 w-1 shrink-0 rounded-full', ton === 'err' ? 'bg-err' : ton === 'accent' ? 'bg-accent' : 'bg-faint')} />
          <span><Punkttext text={t} /></span>
        </li>
      ))}
    </ul>
  )
}

function Punkt({ k, p }: { k: Krankheit; p: TextPunkt }) {
  const t = k[p]
  if (p === 'definition' || p === 'pathophysiologie') {
    return (
      <div className="space-y-4">
        {t.map((s) => <p key={s} className="text-[15px] leading-[1.7] text-fg/90">{s}</p>)}
      </div>
    )
  }
  if (p === 'warnzeichen') {
    return (
      <div className="rounded-2xl border border-err/25 bg-err/[0.05] p-5">
        <div className="mb-3 flex items-center gap-2 text-[12.5px] font-medium text-err"><AlertTriangle size={14} /> Sofort handeln bzw. ärztlich abklären lassen</div>
        <Liste punkte={t} ton="err" />
      </div>
    )
  }
  if (p === 'komplikationen') {
    return (
      <div className="border-l-2 border-warn/50 pl-5">
        <Liste punkte={t} />
      </div>
    )
  }
  if (p === 'pruefung') {
    return (
      <div className="rounded-2xl bg-raised/60 p-5 hairline">
        <Liste punkte={t} ton="accent" />
      </div>
    )
  }
  if (p === 'therapie') {
    return (
      <>
        <Liste punkte={t} />
        <div className="mt-4"><Pill tone="neutral">Nur Behandlungsprinzipien – keine Dosierungen</Pill></div>
      </>
    )
  }
  return <Liste punkte={t} ton={p === 'pflege' ? 'accent' : undefined} />
}

/** Welche Sprungmarke liegt gerade im oberen Lesebereich? */
function useAktiveMarke(keys: string[], reset: string): string {
  const [aktiv, setAktiv] = useState(keys[0])
  const sichtbar = useRef(new Map<string, boolean>())
  useEffect(() => {
    setAktiv(keys[0])
    sichtbar.current.clear()
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) sichtbar.current.set((e.target as HTMLElement).dataset.marke!, e.isIntersecting)
      const erste = keys.find((key) => sichtbar.current.get(key))
      if (erste) setAktiv(erste)
    }, { rootMargin: '-15% 0px -60% 0px' })
    keys.forEach((key) => { const el = document.getElementById(`kl-${key}`); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [reset]) // eslint-disable-line react-hooks/exhaustive-deps
  return aktiv
}
