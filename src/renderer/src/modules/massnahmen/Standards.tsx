import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ExternalLink, Info } from 'lucide-react'
import { cx } from '../../design/ui'
import { EXPERTENSTANDARDS, Q, RECHERCHE, THEMEN } from '../../content/massnahmen'
import { EASE, Kopf, Quellen, Ueberzeile, vereine } from '../pflegewissenschaft/shared/parts'

const VON = 2016, BIS = 2026
const datum = RECHERCHE.split('-').reverse().join('.')

export default function Standards({ zurueck, startId, zuThema }: { zurueck: () => void; startId?: string; zuThema: (id: string) => void }) {
  const gueltig = (x?: string): x is string => !!x && EXPERTENSTANDARDS.some((s) => s.id === x)
  const [id, setId] = useState(gueltig(startId) ? startId : EXPERTENSTANDARDS[0].id)
  useEffect(() => { if (gueltig(startId)) setId(startId) }, [startId])
  const s = EXPERTENSTANDARDS.find((x) => x.id === id)!
  const sortiert = [...EXPERTENSTANDARDS].sort((a, b) => a.jahr - b.jahr)

  return (
    <>
      <Kopf zurueck={zurueck} zurueckLabel="Pflegerische Maßnahmen" eyebrow="DNQP und § 113a SGB XI" titel="Expertenstandards"
        text="Expertenstandards beschreiben das professionell abgestimmte Leistungsniveau zu zentralen Pflegethemen. Hier: aktueller Stand, Themenzuordnung und eine eigene, knappe Lernzusammenfassung – nicht der Standardtext."
        rechts={<div className="text-right text-[12px] leading-relaxed text-muted">Stand recherchiert<br /><span className="num text-fg">{datum}</span></div>} />

      {/* Zeitleiste der aktuellen Fassungen */}
      <div className="relative mb-14 h-[150px] rounded-[var(--radius-card)] bg-surface px-10 hairline">
        <div className="absolute inset-x-10 top-[96px] h-px bg-line-strong" />
        {Array.from({ length: BIS - VON + 1 }, (_, k) => VON + k).map((j) => (
          <div key={j} className="absolute top-[104px] -translate-x-1/2 text-center" style={{ left: `calc(40px + (100% - 80px) * ${(j - VON) / (BIS - VON)})` }}>
            <div className="num text-[11px] text-faint">{j}</div>
          </div>
        ))}
        {sortiert.map((x) => {
          const gleich = sortiert.filter((y) => y.jahr === x.jahr)
          const ebene = gleich.indexOf(x)
          const an = x.id === id
          return (
            <motion.button key={x.id} onClick={() => setId(x.id)} title={x.titel}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}
              className="no-drag group absolute -translate-x-1/2" style={{ left: `calc(40px + (100% - 80px) * ${(x.jahr - VON) / (BIS - VON)})`, top: `${70 - ebene * 26}px` }}>
              <span className={cx('block whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] transition-colors', an ? 'bg-fg text-ink' : 'text-muted hairline group-hover:text-fg')}>{kurz(x.titel)}</span>
            </motion.button>
          )
        })}
      </div>

      <div className="grid grid-cols-[300px_minmax(0,1fr)] gap-14 max-xl:grid-cols-1">
        <nav className="self-start xl:sticky xl:top-0">
          <ul className="border-t border-line">
            {EXPERTENSTANDARDS.map((x) => (
              <li key={x.id} className="border-b border-line">
                <button onClick={() => setId(x.id)} className={cx('no-drag grid w-full grid-cols-[42px_minmax(0,1fr)] items-baseline gap-2 py-2.5 text-left text-[13.5px] transition-colors', x.id === id ? 'text-fg' : 'text-muted hover:text-fg')}>
                  <span className={cx('num text-[12px]', x.id === id ? 'text-accent' : 'text-faint')}>{x.jahr}</span>{x.titel}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <AnimatePresence mode="wait">
          <motion.article key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
            <div className="flex items-baseline gap-4">
              <span className="num text-[40px] font-light leading-none text-accent">{s.jahr}</span>
              <Ueberzeile>{s.fassung}</Ueberzeile>
            </div>
            <h2 className="mt-4 font-serif text-[44px] leading-[1.05] text-fg">{s.titel}</h2>
            {s.hinweis && <p className="mt-3 flex max-w-3xl items-start gap-2 text-[13px] leading-relaxed text-muted"><Info size={13} className="mt-0.5 shrink-0 text-faint" />{s.hinweis}</p>}
            <p className="mt-6 max-w-3xl font-serif text-[22px] leading-snug text-fg">{s.kern}</p>
            <div className="mt-10 grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-12 max-2xl:grid-cols-1">
              <div>
                <Ueberzeile className="mb-3 text-faint">Schwerpunkte (eigene Zusammenfassung)</Ueberzeile>
                <ol className="space-y-2.5">
                  {s.schwerpunkte.map((p, i) => <li key={p} className="grid grid-cols-[24px_minmax(0,1fr)] gap-2 text-[14px] leading-snug text-fg"><span className="num text-[12px] text-faint">{i + 1}</span>{p}</li>)}
                </ol>
              </div>
              <div className="space-y-6">
                <div>
                  <Ueberzeile className="mb-3 text-faint">Themen in diesem Modul</Ueberzeile>
                  <div className="flex flex-wrap gap-2">
                    {s.themen.map((tid) => {
                      const t = THEMEN.find((x) => x.id === tid)!
                      return <button key={tid} onClick={() => zuThema(tid)} className="no-drag inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] text-muted transition-colors hairline hover:border-line-strong hover:text-fg">{t.titel}<ArrowRight size={12} /></button>
                    })}
                  </div>
                </div>
                <button onClick={() => window.medlearn.app.openExternal(s.meta.sources[0].url ?? Q.dnqp.url)} className="no-drag inline-flex items-center gap-2 text-[12.5px] text-accent hover:underline">
                  Originalstandard beim Herausgeber <ExternalLink size={12} />
                </button>
                <p className="text-[12px] leading-relaxed text-faint">Die vollständigen Standards sind urheberrechtlich geschützt und über den Herausgeber erhältlich. Diese Seite ersetzt sie nicht.</p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
      <Quellen meta={vereine(...EXPERTENSTANDARDS.map((x) => x.meta))} hinweise={[`Aktualisierungsstand am ${datum} recherchiert (Website und veröffentlichte Auszüge des DNQP). Vor Prüfungen den aktuellen Stand beim Herausgeber prüfen.`]} />
    </>
  )
}

function kurz(t: string): string {
  const map: Record<string, string> = {
    'Dekubitusprophylaxe in der Pflege': 'Dekubitus', 'Sturzprophylaxe in der Pflege': 'Sturz', 'Schmerzmanagement in der Pflege': 'Schmerz',
    'Entlassungsmanagement in der Pflege': 'Entlassung', 'Kontinenzförderung in der Pflege': 'Kontinenz', 'Pflege von Menschen mit chronischen Wunden': 'Chron. Wunden',
    'Förderung der Mundgesundheit in der Pflege': 'Mundgesundheit', 'Erhaltung und Förderung der Hautintegrität in der Pflege': 'Hautintegrität',
    'Erhaltung und Förderung der Mobilität in der Pflege': 'Mobilität'
  }
  return map[t] ?? (t.startsWith('Ernährung') ? 'Ernährung' : t)
}
