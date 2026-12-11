// Zuordnungsübungen: bis 5 Kategorien als Fächer (Drag-and-drop oder Klick), sonst als Einzelquiz mit Kategorienraster.
import { useMemo, useState, type DragEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Button, cx } from '../../../design/ui'
import { EASE, Rueckmeldung, Schritte, mische, zufallsSaat } from './parts'

export interface ZKategorie { id: string; label: string; kurz?: string }
export interface ZItem { id: string; text: string; kat: string; warum: string }

export function Zuordnen({ setId, kategorien, items, onAntwort }: { setId: string; kategorien: ZKategorie[]; items: ZItem[]; onAntwort: (itemId: string, ok: boolean) => void }) {
  return kategorien.length <= 5
    ? <Faecher key={setId} setId={setId} kategorien={kategorien} items={items} onAntwort={onAntwort} />
    : <EinzelQuiz key={setId} kategorien={kategorien} items={items} onAntwort={onAntwort} />
}

function Faecher({ setId, kategorien, items, onAntwort }: { setId: string; kategorien: ZKategorie[]; items: ZItem[]; onAntwort: (itemId: string, ok: boolean) => void }) {
  const [saat, setSaat] = useState(zufallsSaat)
  const gemischt = useMemo(() => mische(items, setId + saat), [items, setId, saat])
  const [platz, setPlatz] = useState<Record<string, string>>({})
  const [wahl, setWahl] = useState<string | null>(null)
  const [ueber, setUeber] = useState<string | null>(null)
  const [geprueft, setGeprueft] = useState(false)
  const frei = gemischt.filter((x) => !platz[x.id])
  const richtig = items.filter((x) => platz[x.id] === x.kat).length

  const lege = (id: string, kat: string): void => { if (geprueft || !id) return; setPlatz((p) => ({ ...p, [id]: kat })); setWahl(null) }
  const pruefen = (): void => { setGeprueft(true); items.forEach((x) => onAntwort(x.id, platz[x.id] === x.kat)) }
  const neu = (): void => { setPlatz({}); setGeprueft(false); setWahl(null); setSaat(zufallsSaat()) }

  const chip = (x: ZItem) => {
    const st = geprueft ? (platz[x.id] === x.kat ? 'ok' : 'falsch') : null
    return (
      <motion.div key={x.id} layoutId={`z-${setId}-${x.id}`} transition={{ duration: 0.35, ease: EASE }}>
        <button draggable={!geprueft} onDragStart={(e) => e.dataTransfer.setData('text/plain', x.id)}
          onClick={(e) => { e.stopPropagation(); if (geprueft) return; if (platz[x.id]) setPlatz(({ [x.id]: _, ...rest }) => rest); else setWahl(wahl === x.id ? null : x.id) }}
          className={cx('no-drag w-full rounded-xl bg-raised px-3.5 py-2.5 text-left text-[13px] leading-snug text-fg hairline',
            !geprueft && 'cursor-grab active:cursor-grabbing', wahl === x.id && 'ring-2 ring-accent/60', st === 'ok' && 'border-ok/40', st === 'falsch' && 'border-warn/50')}>
          {x.text}
          {st === 'falsch' && <span className="mt-2 block text-[12px] text-warn">gehört zu: {kategorien.find((k) => k.id === x.kat)?.label}</span>}
          {geprueft && <span className="mt-1.5 block text-[12px] text-muted">{x.warum}</span>}
        </button>
      </motion.div>
    )
  }

  return (
    <div>
      {frei.length > 0 && (
        <div className="mb-8">
          <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-faint">Aussagen – ziehen oder anklicken und dann ein Fach wählen</div>
          <div className="grid grid-cols-3 gap-2 max-xl:grid-cols-2">{frei.map(chip)}</div>
        </div>
      )}
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${kategorien.length}, minmax(0, 1fr))` }}>
        {kategorien.map((k) => {
          const dnd = {
            onDragOver: (e: DragEvent) => { e.preventDefault(); setUeber(k.id) },
            onDragLeave: () => setUeber(null),
            onDrop: (e: DragEvent) => { e.preventDefault(); setUeber(null); lege(e.dataTransfer.getData('text/plain'), k.id) }
          }
          return (
            <div key={k.id} {...dnd} onClick={() => wahl && lege(wahl, k.id)}
              className={cx('no-drag flex min-h-[200px] flex-col rounded-2xl bg-surface p-4 transition-colors hairline', ueber === k.id && 'bg-accent-dim', wahl && 'cursor-pointer hover:bg-raised/60')}>
              <div className="mb-3">
                <div className="font-serif text-[22px] leading-tight text-fg">{k.label}</div>
                {k.kurz && <div className="mt-0.5 text-[12px] text-faint">{k.kurz}</div>}
              </div>
              <div className="flex flex-col gap-2">{items.filter((x) => platz[x.id] === k.id).map(chip)}</div>
            </div>
          )
        })}
      </div>
      <div className="mt-8 flex flex-wrap items-start gap-6">
        {!geprueft && <Button variant="primary" disabled={frei.length > 0} onClick={pruefen}>Prüfen</Button>}
        {geprueft && (
          <>
            <div className="min-w-[320px] flex-1">
              <Rueckmeldung richtig={richtig === items.length} titel={`${richtig} von ${items.length} richtig zugeordnet`}>
                {richtig === items.length ? 'Alle Aussagen sind passend zugeordnet.' : 'Die Begründungen stehen unter jeder Aussage. In der Praxis überschneiden sich Kategorien – gefragt ist der vorrangige Bezug.'}
              </Rueckmeldung>
            </div>
            <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={neu}>Noch einmal</Button>
          </>
        )}
      </div>
    </div>
  )
}

function EinzelQuiz({ kategorien, items, onAntwort }: { kategorien: ZKategorie[]; items: ZItem[]; onAntwort: (itemId: string, ok: boolean) => void }) {
  const [saat, setSaat] = useState(zufallsSaat)
  const folge = useMemo(() => mische(items, saat), [items, saat])
  const [i, setI] = useState(0)
  const [wahl, setWahl] = useState<string | null>(null)
  const [punkte, setPunkte] = useState(0)
  const fertig = i >= folge.length
  const it = folge[i]

  const waehle = (k: string): void => {
    if (wahl) return
    setWahl(k)
    const ok = k === it.kat
    if (ok) setPunkte((p) => p + 1)
    onAntwort(it.id, ok)
  }

  if (fertig) return (
    <div className="rounded-[var(--radius-card)] bg-surface p-8 hairline">
      <div className="flex items-baseline gap-2"><span className="num text-[48px] font-medium tracking-tight text-fg">{punkte}</span><span className="text-[14px] text-muted">von {folge.length} richtig</span></div>
      <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted">Viele Situationen berühren mehrere Bereiche. Entscheidend ist, den vorrangigen Bezug begründen zu können.</p>
      <Button className="mt-6" size="sm" icon={<RotateCcw size={13} />} onClick={() => { setSaat(zufallsSaat()); setI(0); setPunkte(0); setWahl(null) }}>Neue Runde</Button>
    </div>
  )

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10 max-xl:grid-cols-1">
      <div>
        <div className="mb-6 flex items-center justify-between">
          <span className="num text-[12px] text-faint">{i + 1} / {folge.length}</span>
          <Schritte n={folge.length} i={i} erledigt={(k) => k < i} />
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={it.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.28, ease: EASE }}
            className="font-serif text-[28px] leading-snug text-fg">{it.text}</motion.p>
        </AnimatePresence>
        {wahl && (
          <div className="mt-8 space-y-4">
            <Rueckmeldung richtig={wahl === it.kat} titel={wahl === it.kat ? 'Richtig' : `Vorrangig: ${kategorien.find((k) => k.id === it.kat)?.label}`}>{it.warum}</Rueckmeldung>
            <Button size="sm" variant="primary" onClick={() => { setWahl(null); setI(i + 1) }}>{i < folge.length - 1 ? 'Weiter' : 'Ergebnis'} <ArrowRight size={14} /></Button>
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 content-start gap-1.5 max-2xl:grid-cols-1">
        {kategorien.map((k, n) => {
          const st = wahl ? (k.id === it.kat ? 'ok' : k.id === wahl ? 'falsch' : 'aus') : 'offen'
          return (
            <button key={k.id} onClick={() => waehle(k.id)} disabled={!!wahl}
              className={cx('no-drag flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13px] transition-colors hairline',
                st === 'offen' && 'text-fg hover:border-line-strong hover:bg-raised', st === 'ok' && 'border-ok/40 text-fg', st === 'falsch' && 'border-warn/40 text-muted', st === 'aus' && 'text-faint')}>
              <span className={cx('num w-5 text-[11.5px]', st === 'ok' ? 'text-ok' : st === 'falsch' ? 'text-warn' : 'text-faint')}>{n + 1}</span>
              {k.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
