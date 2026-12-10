import { useMemo, useState, type DragEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Info, RotateCcw } from 'lucide-react'
import { Button, Segmented, cx } from '../../design/ui'
import { ISBAR_FAELLE, ISBAR_HINWEIS, ISBAR_TEILE, type IsbarFall, type IsbarInfo, type IsbarTeil } from '../../content/kommunikation'
import { EASE, FiktivMarke, Kopf, Quellen, Rueckmeldung, antworte, mische } from './parts'

export default function Isbar({ zurueck }: { zurueck: () => void }) {
  const [fallId, setFallId] = useState(ISBAR_FAELLE[0].id)
  const fall = ISBAR_FAELLE.find((f) => f.id === fallId)!
  return (
    <>
      <Kopf zurueck={zurueck} eyebrow="Strukturierte Übergabe" titel="ISBAR-Trainer"
        text="Identifikation, Situation, Hintergrund, Einschätzung, Empfehlung: Sortieren Sie die Informationen eines Falls in die richtige Reihenfolge – und erkennen Sie, was nicht hineingehört." />
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Segmented size="sm" value={fallId} onChange={setFallId} options={ISBAR_FAELLE.map((f, i) => ({ value: f.id, label: `Fall ${i + 1}` }))} />
        <p className="flex max-w-3xl items-start gap-2 text-[12px] leading-relaxed text-faint"><Info size={13} className="mt-0.5 shrink-0" /> {ISBAR_HINWEIS}</p>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={fall.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
          <Sortierer fall={fall} weiter={() => { const k = ISBAR_FAELLE.indexOf(fall); if (k < ISBAR_FAELLE.length - 1) setFallId(ISBAR_FAELLE[k + 1].id) }} letzter={fall === ISBAR_FAELLE[ISBAR_FAELLE.length - 1]} />
        </motion.div>
      </AnimatePresence>
      <Quellen meta={fall.meta} fiktiv />
    </>
  )
}

function Sortierer({ fall, weiter, letzter }: { fall: IsbarFall; weiter: () => void; letzter: boolean }) {
  const gemischt = useMemo(() => mische(fall.infos, fall.id), [fall])
  const [platz, setPlatz] = useState<Record<string, IsbarTeil>>({})
  const [wahl, setWahl] = useState<string | null>(null)
  const [geprueft, setGeprueft] = useState(false)
  const [ueber, setUeber] = useState<IsbarTeil | null>(null)
  const frei = gemischt.filter((x) => !platz[x.id])
  const richtig = fall.infos.filter((x) => platz[x.id] === x.teil).length

  const lege = (id: string, teil: IsbarTeil): void => { if (geprueft) return; setPlatz((p) => ({ ...p, [id]: teil })); setWahl(null) }
  const pruefen = (): void => { setGeprueft(true); fall.infos.forEach((x) => antworte('isbar', `${fall.id}.${x.id}`, platz[x.id] === x.teil)) }
  const reset = (): void => { setPlatz({}); setGeprueft(false); setWahl(null) }

  const chip = (x: IsbarInfo) => {
    const st = geprueft ? (platz[x.id] === x.teil ? 'ok' : 'falsch') : null
    return (
      <motion.div key={x.id} layoutId={`isbar-${fall.id}-${x.id}`} transition={{ duration: 0.35, ease: EASE }}>
        <button draggable={!geprueft} onDragStart={(e) => e.dataTransfer.setData('text/plain', x.id)}
          onClick={(e) => { e.stopPropagation(); if (!geprueft) { if (platz[x.id]) setPlatz(({ [x.id]: _, ...rest }) => rest); else setWahl(wahl === x.id ? null : x.id) } }}
          className={cx('no-drag w-full rounded-xl bg-raised px-3.5 py-2.5 text-left text-[13px] leading-snug text-fg hairline',
            !geprueft && 'cursor-grab active:cursor-grabbing', wahl === x.id && 'ring-2 ring-accent/60',
            st === 'ok' && 'border-ok/40', st === 'falsch' && 'border-warn/50')}>
          {x.text}
          {st === 'falsch' && <span className="mt-2 block text-[12px] text-warn">gehört zu: {ISBAR_TEILE.find((t) => t.id === x.teil)!.label}</span>}
          {geprueft && <span className="mt-1.5 block text-[12px] text-muted">{x.warum}</span>}
        </button>
      </motion.div>
    )
  }

  const spur = (teil: (typeof ISBAR_TEILE)[number], breit = false) => {
    const drin = fall.infos.filter((x) => platz[x.id] === teil.id)
    const dnd = {
      onDragOver: (e: DragEvent) => { e.preventDefault(); setUeber(teil.id) },
      onDragLeave: () => setUeber(null),
      onDrop: (e: DragEvent) => { e.preventDefault(); setUeber(null); lege(e.dataTransfer.getData('text/plain'), teil.id) }
    }
    return (
      <div key={teil.id} {...dnd} onClick={() => wahl && lege(wahl, teil.id)} data-teil={teil.id}
        className={cx('no-drag flex min-h-[220px] flex-col rounded-2xl p-4 transition-colors', teil.id === 'X' ? 'border border-dashed border-line-strong' : 'bg-surface hairline',
          breit && 'min-h-[120px]', ueber === teil.id && 'bg-accent-dim', wahl && 'cursor-pointer hover:bg-raised/60')}>
        <div className="mb-3 flex items-baseline gap-2.5">
          {teil.id !== 'X' && <span className="font-serif text-[30px] leading-none text-accent">{teil.id}</span>}
          <span className="text-[12.5px] font-medium text-fg">{teil.label}</span>
        </div>
        <p className="mb-3 text-[11.5px] leading-snug text-faint">{teil.frage}</p>
        <div className={cx('gap-2', breit ? 'grid grid-cols-3' : 'flex flex-col')}>{drin.map(chip)}</div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <h2 className="font-serif text-[28px] leading-tight text-fg">{fall.titel}</h2>
          <p className="mt-1 text-[13.5px] text-muted">{fall.setting}</p>
          <div className="mt-2"><FiktivMarke /></div>
        </div>
        <span className="num shrink-0 text-[12px] text-muted">{fall.infos.length - frei.length} / {fall.infos.length} einsortiert</span>
      </div>

      {frei.length > 0 && (
        <div className="mb-8">
          <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-faint">Informationen – ziehen oder anklicken und dann Abschnitt wählen</div>
          <div className="grid grid-cols-3 gap-2 max-xl:grid-cols-2">{frei.map(chip)}</div>
        </div>
      )}

      <div className="grid grid-cols-5 gap-3 max-xl:grid-cols-2">{ISBAR_TEILE.filter((t) => t.id !== 'X').map((t) => spur(t))}</div>
      <div className="mt-3">{spur(ISBAR_TEILE.find((t) => t.id === 'X')!, true)}</div>

      <div className="mt-8 flex flex-wrap items-start gap-6">
        {!geprueft && <Button variant="primary" disabled={frei.length > 0} onClick={pruefen}>Prüfen</Button>}
        {geprueft && (
          <>
            <div className="min-w-[320px] flex-1">
              <Rueckmeldung richtig={richtig === fall.infos.length} titel={`${richtig} von ${fall.infos.length} richtig`}>
                {richtig === fall.infos.length ? 'Die Übergabe ist vollständig und logisch aufgebaut.' : 'Die Begründungen stehen unter jeder Information. Achten Sie besonders auf die Grenze zwischen Situation und Hintergrund.'}
              </Rueckmeldung>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={reset}>Noch einmal</Button>
              {!letzter && <Button size="sm" variant="primary" onClick={weiter}>Nächster Fall <ArrowRight size={14} /></Button>}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
