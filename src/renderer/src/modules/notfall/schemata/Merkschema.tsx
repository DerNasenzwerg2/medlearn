import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { Button, cx } from '../../../design/ui'
import { logAnswer } from '../../../lib/activity'
import type { Schema } from '../../../content/notfall'
import { EASE, Rueckmeldung, Schritte, mische, zufallsSaat } from '../trainer/parts'

/** Lernkarte eines Buchstabenschemas */
export function SchemaKarte({ schema }: { schema: Schema }) {
  const [offen, setOffen] = useState(0)
  return (
    <div>
      <div className="flex gap-2">
        {schema.schritte.map((s, i) => (
          <button key={i} onClick={() => setOffen(i)}
            className={cx('no-drag grid h-16 flex-1 place-items-center rounded-2xl font-serif text-[34px] transition-colors hairline',
              offen === i ? 'border-accent/50 bg-accent-dim text-accent' : 'text-muted hover:border-line-strong hover:text-fg')}>
            {s.k}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={offen} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease: EASE }}
          className="mt-5 min-h-[150px] rounded-2xl bg-surface p-6 hairline">
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-[44px] leading-none text-accent">{schema.schritte[offen].k}</span>
            <h3 className="text-[17px] font-medium text-fg">{schema.schritte[offen].titel}</h3>
          </div>
          <p className="mt-4 text-[14.5px] leading-relaxed text-muted">{schema.schritte[offen].text}</p>
          {schema.schritte[offen].pflege && (
            <p className="mt-3 border-l border-line-strong pl-4 text-[13.5px] leading-relaxed text-fg"><span className="text-faint">Pflege: </span>{schema.schritte[offen].pflege}</p>
          )}
        </motion.div>
      </AnimatePresence>
      <ol className="mt-6 divide-y divide-line border-y border-line">
        {schema.schritte.map((s, i) => (
          <li key={i} className="grid grid-cols-[40px_minmax(0,220px)_minmax(0,1fr)] items-baseline gap-4 py-3 text-[13.5px]">
            <span className="font-serif text-[22px] text-faint">{s.k}</span>
            <span className="text-fg">{s.titel}</span>
            <span className="text-muted">{s.text}</span>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-[13px] leading-relaxed text-muted">{schema.hinweis}</p>
    </div>
  )
}

/** Reihenfolge-Quiz: Elemente in die richtige Reihenfolge tippen */
export function ReihenfolgeQuiz({ id, titel, elemente }: { id: string; titel: string; elemente: { key: string; label: string; detail?: string }[] }) {
  const [saat, setSaat] = useState(zufallsSaat)
  const gemischt = useMemo(() => mische(elemente.map((_, i) => i), saat), [elemente, saat])
  const [gewaehlt, setGewaehlt] = useState<number[]>([])
  const [fehler, setFehler] = useState<number | null>(null)
  const [fehlerZahl, setFehlerZahl] = useState(0)
  const fertig = gewaehlt.length === elemente.length

  const tippe = (i: number): void => {
    if (fertig || gewaehlt.includes(i)) return
    if (i === gewaehlt.length) {
      const neu = [...gewaehlt, i]
      setGewaehlt(neu); setFehler(null)
      if (neu.length === elemente.length) logAnswer('notfall', `schemata.${id}.reihenfolge`, fehlerZahl === 0, 'notfall.schemata')
    } else { setFehler(i); setFehlerZahl((f) => f + 1) }
  }
  const neu = (): void => { setSaat(zufallsSaat()); setGewaehlt([]); setFehler(null); setFehlerZahl(0) }

  return (
    <aside className="rounded-[var(--radius-card)] bg-surface p-7 hairline">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-[13px] font-medium text-muted">{titel}</span>
        <Schritte n={elemente.length} i={gewaehlt.length} erledigt={(k) => k < gewaehlt.length} />
      </div>
      <div className="mb-5 flex min-h-[44px] flex-wrap gap-1.5">
        {gewaehlt.map((i) => (
          <motion.span key={i} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="rounded-full bg-accent-dim px-3 py-1.5 text-[12.5px] text-accent">
            {elemente[i].key}
          </motion.span>
        ))}
        {!fertig && <span className="rounded-full border border-dashed border-line-strong px-3 py-1.5 text-[12.5px] text-faint">{gewaehlt.length + 1}. ?</span>}
      </div>
      <div className="space-y-1.5">
        {gemischt.map((i) => {
          const done = gewaehlt.includes(i)
          return (
            <button key={i} onClick={() => tippe(i)} disabled={done || fertig}
              className={cx('no-drag w-full rounded-xl px-4 py-2.5 text-left text-[13.5px] transition-colors hairline',
                done ? 'text-faint' : fehler === i ? 'border-warn/40 bg-warn/10 text-fg' : 'text-fg hover:border-line-strong hover:bg-raised')}>
              <span className="font-medium">{elemente[i].label}</span>
              {elemente[i].detail && <span className="block text-[12px] text-muted">{elemente[i].detail}</span>}
            </button>
          )
        })}
      </div>
      {fehler !== null && !fertig && <p className="mt-4 text-[12.5px] text-warn">Noch nicht – was kommt davor?</p>}
      {fertig && (
        <div className="mt-6 space-y-4">
          <Rueckmeldung richtig={fehlerZahl === 0} titel={fehlerZahl === 0 ? 'Fehlerfrei' : `Geschafft – mit ${fehlerZahl} ${fehlerZahl === 1 ? 'Fehlversuch' : 'Fehlversuchen'}`}>
            Reihenfolge: {elemente.map((e) => e.key).join(' → ')}
          </Rueckmeldung>
          <Button icon={<RotateCcw size={14} />} onClick={neu}>Noch einmal</Button>
        </div>
      )}
    </aside>
  )
}

/** Zuordnungsquiz: Aussage → Buchstabe */
export function ZuordnungsQuiz({ schema, items }: { schema: Schema; items: { id: string; text: string; k: number }[] }) {
  const [saat, setSaat] = useState(zufallsSaat)
  const folge = useMemo(() => mische(items, saat), [items, saat])
  const [i, setI] = useState(0)
  const [wahl, setWahl] = useState<number | null>(null)
  const [punkte, setPunkte] = useState(0)
  const fertig = i >= folge.length
  const it = folge[i]
  const waehle = (k: number): void => {
    if (wahl !== null) return
    setWahl(k)
    const ok = k === it.k
    if (ok) setPunkte((p) => p + 1)
    logAnswer('notfall', `schemata.${schema.id}.${it.id}`, ok, 'notfall.schemata')
  }
  return (
    <aside className="rounded-[var(--radius-card)] bg-surface p-7 hairline">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-[13px] font-medium text-muted">Zuordnen</span>
        <Schritte n={folge.length} i={Math.min(i, folge.length - 1)} erledigt={(k) => k < i} />
      </div>
      {!fertig ? (
        <AnimatePresence mode="wait">
          <motion.div key={it.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.28, ease: EASE }}>
            <p className="min-h-[84px] font-serif text-[22px] leading-snug text-fg">„{it.text}“</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {schema.schritte.map((s, k) => (
                <button key={k} onClick={() => waehle(k)} disabled={wahl !== null} title={s.titel}
                  className={cx('no-drag grid h-12 w-12 place-items-center rounded-xl font-serif text-[22px] transition-colors hairline',
                    wahl === null ? 'text-fg hover:border-line-strong hover:bg-raised' : k === it.k ? 'border-ok/50 bg-ok/10 text-ok' : k === wahl ? 'border-warn/50 bg-warn/10 text-warn' : 'text-faint')}>
                  {s.k}
                </button>
              ))}
            </div>
            {wahl !== null && (
              <div className="mt-5 space-y-4">
                <Rueckmeldung richtig={wahl === it.k}>{schema.schritte[it.k].k} – {schema.schritte[it.k].titel}</Rueckmeldung>
                <Button variant="primary" onClick={() => { setWahl(null); setI(i + 1) }}>Weiter</Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="space-y-5">
          <div className="num text-[44px] font-light text-fg">{punkte}<span className="text-faint">/{folge.length}</span></div>
          <Button icon={<RotateCcw size={14} />} onClick={() => { setSaat(zufallsSaat()); setI(0); setPunkte(0); setWahl(null) }}>Noch einmal</Button>
        </div>
      )}
    </aside>
  )
}
