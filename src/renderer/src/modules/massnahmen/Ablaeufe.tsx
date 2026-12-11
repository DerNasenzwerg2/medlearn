import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Info } from 'lucide-react'
import { cx } from '../../design/ui'
import { ABLAEUFE, PRAXIS_HINWEIS, THEMEN } from '../../content/massnahmen'
import { EASE, Kopf, Quellen, Ueberzeile } from '../pflegewissenschaft/shared/parts'
import { Ordnen } from '../pflegewissenschaft/shared/Ordnen'
import { antworte, useFortschritt } from './store'
import { LEER } from '../pflegewissenschaft/shared/fortschritt'

export default function Ablaeufe({ zurueck, startId, zuThema }: { zurueck: () => void; startId?: string; zuThema: (id: string) => void }) {
  const gueltig = (x?: string): x is string => !!x && ABLAEUFE.some((a) => a.id === x)
  const [id, setId] = useState(gueltig(startId) ? startId : ABLAEUFE[0].id)
  useEffect(() => { if (gueltig(startId)) setId(startId) }, [startId])
  const erledigt = useFortschritt((s) => s.erledigt.ablaeufe) ?? LEER
  const a = ABLAEUFE.find((x) => x.id === id)!
  const thema = THEMEN.find((t) => t.id === a.thema)

  return (
    <>
      <Kopf zurueck={zurueck} zurueckLabel="Pflegerische Maßnahmen" eyebrow="Handlungsabläufe" titel="Schritte in die richtige Reihenfolge"
        text="Ziehen Sie die Schritte an ihren Platz. Beim Prüfen erfahren Sie für jeden falsch platzierten Schritt, wohin er gehört – und warum." />
      <div className="grid grid-cols-[280px_minmax(0,1fr)] gap-14 max-xl:grid-cols-1">
        <nav className="self-start xl:sticky xl:top-0">
          <ol className="border-t border-line">
            {ABLAEUFE.map((x, i) => (
              <li key={x.id} className="border-b border-line">
                <button onClick={() => setId(x.id)} className={cx('no-drag grid w-full grid-cols-[26px_minmax(0,1fr)_14px] items-baseline gap-2 py-2.5 text-left transition-colors', x.id === id ? 'text-fg' : 'text-muted hover:text-fg')}>
                  <span className={cx('num text-[11px]', x.id === id ? 'text-accent' : 'text-faint')}>{String(i + 1).padStart(2, '0')}</span>
                  <span><span className="block text-[13.5px]">{x.titel}</span><span className="block text-[11.5px] text-faint">{x.schritte.length} Schritte · {x.kurz}</span></span>
                  {erledigt.includes(x.id) ? <Check size={12} className="text-accent" /> : <span />}
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <AnimatePresence mode="wait">
          <motion.section key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
            <div className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
              <div>
                <Ueberzeile className="mb-2">{a.kurz}</Ueberzeile>
                <h2 className="font-serif text-[40px] leading-tight text-fg">{a.titel}</h2>
                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted"><span className="text-faint">Situation: </span>{a.kontext}</p>
              </div>
              {thema && <button onClick={() => zuThema(thema.id)} className="no-drag text-[12.5px] text-muted underline-offset-4 hover:text-fg hover:underline">Thema „{thema.titel}“ →</button>}
            </div>
            <Ordnen key={a.id} id={a.id} schritte={a.schritte} onGeprueft={(ok) => antworte('ablaeufe', a.id, ok)} />
            {a.hinweis && <p className="mt-8 flex max-w-3xl items-start gap-2 text-[12.5px] leading-relaxed text-faint"><Info size={13} className="mt-0.5 shrink-0" />{a.hinweis}</p>}
            <Quellen meta={a.meta} hinweise={[PRAXIS_HINWEIS]} />
          </motion.section>
        </AnimatePresence>
      </div>
    </>
  )
}
