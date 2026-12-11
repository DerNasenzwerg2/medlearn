// Reihenfolge-Übung per Drag-and-drop (mit Tastatur-/Pfeilalternative) und Erklärung bei Fehlern.
import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, Reorder, motion } from 'motion/react'
import { ArrowDown, ArrowUp, Eye, GripVertical, RotateCcw } from 'lucide-react'
import { Button, cx } from '../../../design/ui'
import { EASE, Rueckmeldung, mischeAnders, zufallsSaat } from './parts'

export interface OrdnenSchritt { id: string; text: string; warum: string }

export function Ordnen({ id, schritte, onGeprueft, beschriftung = 'Schritt' }: { id: string; schritte: OrdnenSchritt[]; onGeprueft: (fehlerfrei: boolean, richtigePositionen: number) => void; beschriftung?: string }) {
  const [saat, setSaat] = useState(zufallsSaat)
  const schluessel = schritte.map((s) => s.id).join('|')
  // nur neu mischen, wenn sich die Schritte (IDs), die Übung oder die Saat ändern
  const start = useMemo(() => mischeAnders(schluessel.split('|'), id + saat), [schluessel, id, saat])
  const [folge, setFolge] = useState<string[]>(start)
  const [geprueft, setGeprueft] = useState(false)
  const [versuche, setVersuche] = useState(0)
  const [geloest, setGeloest] = useState(false)
  useEffect(() => { setFolge(start); setGeprueft(false); setVersuche(0); setGeloest(false) }, [start])

  const soll = schritte.map((s) => s.id)
  const nach = (sid: string): OrdnenSchritt => schritte.find((s) => s.id === sid)!
  const richtig = folge.filter((sid, i) => soll[i] === sid).length
  const alles = richtig === soll.length

  const verschiebe = (i: number, d: -1 | 1): void => {
    const j = i + d
    if (j < 0 || j >= folge.length) return
    const neu = [...folge]; [neu[i], neu[j]] = [neu[j], neu[i]]
    setFolge(neu); setGeprueft(false)
  }
  const pruefen = (): void => {
    setGeprueft(true)
    // nur der erste Prüfversuch geht in die Statistik
    if (versuche === 0) onGeprueft(alles, richtig)
    setVersuche((v) => v + 1)
  }
  const loesung = (): void => { setFolge(soll); setGeprueft(true); setGeloest(true) }

  return (
    <div>
      <Reorder.Group axis="y" values={folge} onReorder={(v) => { setFolge(v); setGeprueft(false) }} className="space-y-2">
        {folge.map((sid, i) => {
          const s = nach(sid)
          const ok = soll[i] === sid
          const sollPos = soll.indexOf(sid) + 1
          return (
            <Reorder.Item key={sid} value={sid} transition={{ duration: 0.3, ease: EASE }} whileDrag={{ scale: 1.015, zIndex: 10 }}
              className={cx('no-drag group relative flex cursor-grab items-start gap-4 rounded-2xl bg-surface px-4 py-3.5 hairline active:cursor-grabbing',
                geprueft && ok && 'border-ok/35', geprueft && !ok && 'border-warn/45')}>
              <span className={cx('num mt-0.5 w-6 shrink-0 text-right text-[13px]', geprueft ? (ok ? 'text-ok' : 'text-warn') : 'text-faint')}>{i + 1}</span>
              <GripVertical size={15} className="mt-0.5 shrink-0 text-faint transition-colors group-hover:text-muted" />
              <div className="min-w-0 flex-1">
                <div className="text-[14px] leading-snug text-fg">{s.text}</div>
                <AnimatePresence initial={false}>
                  {geprueft && !ok && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: EASE }} className="overflow-hidden">
                      <p className="pt-2 text-[12.5px] leading-relaxed text-muted"><span className="text-warn">gehört an {beschriftung} {sollPos}.</span> {s.warum}</p>
                    </motion.div>
                  )}
                  {geprueft && ok && geloest && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-1.5 text-[12.5px] leading-relaxed text-muted">{s.warum}</motion.p>
                  )}
                </AnimatePresence>
              </div>
              <div className="-my-1 flex shrink-0 gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                <button aria-label="nach oben" onClick={() => verschiebe(i, -1)} disabled={i === 0} className="rounded-md p-1 text-faint hover:bg-raised hover:text-fg disabled:opacity-30"><ArrowUp size={13} /></button>
                <button aria-label="nach unten" onClick={() => verschiebe(i, 1)} disabled={i === folge.length - 1} className="rounded-md p-1 text-faint hover:bg-raised hover:text-fg disabled:opacity-30"><ArrowDown size={13} /></button>
              </div>
            </Reorder.Item>
          )
        })}
      </Reorder.Group>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {!(geprueft && alles) && <Button variant="primary" onClick={pruefen}>Reihenfolge prüfen</Button>}
        {geprueft && !alles && <Button variant="ghost" icon={<Eye size={14} />} onClick={loesung}>Lösung zeigen</Button>}
        <Button variant="ghost" icon={<RotateCcw size={14} />} onClick={() => setSaat(zufallsSaat())}>Neu mischen</Button>
        <span className="ml-auto text-[12px] text-faint">Ziehen oder mit den Pfeilen verschieben</span>
      </div>
      {geprueft && (
        <div className="mt-5">
          <Rueckmeldung richtig={alles && !geloest} titel={geloest ? 'Musterlösung' : alles ? (versuche <= 1 ? 'Fehlerfrei' : `Geschafft im ${versuche}. Versuch`) : `${richtig} von ${soll.length} an der richtigen Stelle`}>
            {geloest ? 'Unter jedem Schritt steht die Begründung. Mischen Sie neu und versuchen Sie es ohne Hilfe.' : alles ? 'Alle Schritte stehen in einer fachlich begründeten Reihenfolge.' : 'Die markierten Schritte stehen noch falsch – die Begründung zeigt, warum.'}
          </Rueckmeldung>
        </div>
      )}
    </div>
  )
}
