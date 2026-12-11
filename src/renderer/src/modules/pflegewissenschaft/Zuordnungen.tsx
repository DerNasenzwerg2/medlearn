import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { cx } from '../../design/ui'
import { ZUORDNUNGEN } from '../../content/pflegewissenschaft'
import { EASE, Kopf, Quellen, vereine } from './shared/parts'
import { Zuordnen } from './shared/Zuordnen'
import { antworte, useFortschritt } from './store'
import { LEER } from './shared/fortschritt'

export default function Zuordnungen({ zurueck, startId }: { zurueck: () => void; startId?: string }) {
  const gueltig = (x?: string): x is string => !!x && ZUORDNUNGEN.some((z) => z.id === x)
  const [id, setId] = useState(gueltig(startId) ? startId : ZUORDNUNGEN[0].id)
  useEffect(() => { if (gueltig(startId)) setId(startId) }, [startId])
  const erledigt = useFortschritt((s) => s.erledigt.zuordnen) ?? LEER
  const set = ZUORDNUNGEN.find((z) => z.id === id)!
  const anteil = (sid: string): number => {
    const z = ZUORDNUNGEN.find((x) => x.id === sid)!
    return z.items.filter((i) => erledigt.includes(`${sid}.${i.id}`)).length / z.items.length
  }

  return (
    <>
      <Kopf zurueck={zurueck} zurueckLabel="Pflegewissenschaft" eyebrow="Zuordnungsaufgaben" titel="Zuordnen"
        text="Aussagen, Situationen und Begriffe den passenden Modellen zuordnen. Bis fünf Kategorien als Fächer zum Hineinziehen, sonst Schritt für Schritt." />
      <div className="mb-10 flex flex-wrap gap-2">
        {ZUORDNUNGEN.map((z) => (
          <button key={z.id} onClick={() => setId(z.id)}
            className={cx('no-drag relative overflow-hidden rounded-full px-4 py-2 text-[13px] transition-colors hairline', z.id === id ? 'border-line-strong bg-raised text-fg' : 'text-muted hover:text-fg')}>
            {z.titel}
            <span className="absolute inset-x-3 bottom-1 h-px bg-accent/70 origin-left transition-transform" style={{ transform: `scaleX(${anteil(z.id)})` }} />
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={set.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
          <p className="mb-8 max-w-3xl font-serif text-[24px] leading-snug text-fg">{set.aufgabe}</p>
          <Zuordnen setId={set.id} kategorien={set.kategorien} items={set.items} onAntwort={(itemId, ok) => antworte('zuordnen', `${set.id}.${itemId}`, ok)} />
        </motion.div>
      </AnimatePresence>
      <Quellen meta={vereine(...ZUORDNUNGEN.map((z) => z.meta))} hinweise={['Alle Aussagen und Situationen sind frei erfunden und dienen nur der Übung.']} />
    </>
  )
}
