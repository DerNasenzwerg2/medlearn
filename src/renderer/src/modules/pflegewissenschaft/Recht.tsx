import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, ExternalLink, Scale } from 'lucide-react'
import { cx } from '../../design/ui'
import { RECHT, RECHTSSTAND, RECHT_HINWEIS, type RechtsThema } from '../../content/pflegewissenschaft'
import { CheckFrage, EASE, Kopf, Quellen, Ueberzeile } from './shared/parts'
import { antworte, useFortschritt } from './store'
import { LEER } from './shared/fortschritt'

const datum = (iso: string): string => { const [j, m, t] = iso.split('-'); return `${t}.${m}.${j}` }

export default function Recht({ zurueck, startId }: { zurueck: () => void; startId?: string }) {
  const gueltig = (x?: string): x is string => !!x && RECHT.some((r) => r.id === x)
  const [id, setId] = useState(gueltig(startId) ? startId : RECHT[0].id)
  useEffect(() => { if (gueltig(startId)) setId(startId) }, [startId])
  const erledigt = useFortschritt((s) => s.erledigt.recht) ?? LEER
  const t = RECHT.find((r) => r.id === id)!

  return (
    <>
      <Kopf zurueck={zurueck} zurueckLabel="Pflegewissenschaft" eyebrow="Recht & Berufskunde" titel="Rechtliche Grundlagen"
        text="Die wichtigsten Normen für den Pflegealltag – mit Paragraph, Link zum Gesetzestext und Prüffrage."
        rechts={<div className="text-right text-[12px] leading-relaxed text-muted">Rechtsstand geprüft<br /><span className="num text-fg">{datum(RECHTSSTAND)}</span></div>} />

      <div className="mb-10 flex items-start gap-3 rounded-2xl border border-warn/25 px-5 py-4 text-[13px] leading-relaxed text-muted">
        <Scale size={16} className="mt-0.5 shrink-0 text-warn" />
        <span><span className="font-medium text-fg">Keine Rechtsberatung. </span>{RECHT_HINWEIS}</span>
      </div>

      <div className="grid grid-cols-[300px_minmax(0,1fr)] gap-14 max-xl:grid-cols-1">
        <nav className="self-start xl:sticky xl:top-0">
          <ol className="border-t border-line">
            {RECHT.map((r, i) => (
              <li key={r.id} className="border-b border-line">
                <button onClick={() => setId(r.id)} className={cx('no-drag grid w-full grid-cols-[28px_minmax(0,1fr)_14px] items-baseline gap-2 py-2.5 text-left text-[13.5px] transition-colors', r.id === id ? 'text-fg' : 'text-muted hover:text-fg')}>
                  <span className={cx('num text-[11px]', r.id === id ? 'text-accent' : 'text-faint')}>{String(i + 1).padStart(2, '0')}</span>
                  <span>{r.titel}</span>
                  {erledigt.includes(r.id) ? <Check size={12} className="text-accent" /> : <span />}
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <AnimatePresence mode="wait">
          <motion.article key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
            <Detail t={t} />
          </motion.article>
        </AnimatePresence>
      </div>
    </>
  )
}

function Detail({ t }: { t: RechtsThema }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        {t.normen.map((n) => <span key={n.bez} className="num text-[13px] text-accent">{n.bez}</span>)}
      </div>
      <h2 className="mt-3 font-serif text-[48px] leading-[1.03] text-fg">{t.titel}</h2>
      <p className="mt-4 max-w-3xl font-serif text-[22px] leading-snug text-muted">{t.kern}</p>

      <div className="mt-10 grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-12 max-2xl:grid-cols-1">
        <div>
          <Ueberzeile className="mb-3 text-faint">Das Wichtigste</Ueberzeile>
          <ul className="space-y-3">
            {t.punkte.map((p) => (
              <li key={p} className="grid grid-cols-[14px_minmax(0,1fr)] gap-3 text-[14.5px] leading-relaxed text-fg">
                <span className="mt-[9px] h-[5px] w-[5px] rounded-full bg-accent/80" />{p}
              </li>
            ))}
          </ul>
          <div className="mt-8 border-l border-line-strong pl-5">
            <Ueberzeile className="mb-2 text-faint">Im Pflegealltag</Ueberzeile>
            <p className="text-[14px] leading-relaxed text-muted">{t.praxis}</p>
          </div>
          {t.merke && <p className="mt-6 border-l border-accent/60 pl-5 text-[13.5px] leading-relaxed text-muted"><span className="text-accent">Merke </span>{t.merke}</p>}
        </div>
        <div className="space-y-6">
          <div>
            <Ueberzeile className="mb-3 text-faint">Gesetzestext</Ueberzeile>
            <ul className="divide-y divide-line rounded-2xl bg-surface hairline">
              {t.normen.map((n) => (
                <li key={n.bez}>
                  <button onClick={() => window.medlearn.app.openExternal(n.url)} className="no-drag group flex w-full items-center gap-4 px-4 py-3 text-left">
                    <span className="num w-[92px] shrink-0 text-[12.5px] text-fg">{n.bez}</span>
                    <span className="flex-1 text-[13px] leading-snug text-muted group-hover:text-fg">{n.titel}</span>
                    <ExternalLink size={13} className="shrink-0 text-faint group-hover:text-accent" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11.5px] text-faint">Rechtsstand dieses Abschnitts: {datum(t.rechtsstand)} · öffnet im Browser</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
            <Ueberzeile className="mb-4 text-faint">Prüffrage</Ueberzeile>
            <CheckFrage key={t.id} {...t.check} onAntwort={(ok) => antworte('recht', t.id, ok)} />
          </div>
        </div>
      </div>
      <Quellen meta={t.meta} hinweise={[RECHT_HINWEIS]} />
    </div>
  )
}
