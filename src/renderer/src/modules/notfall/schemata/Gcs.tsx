import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { Button, cx } from '../../../design/ui'
import { logAnswer } from '../../../lib/activity'
import { GCS, GCS_HINWEISE, GCS_QUIZ, gcs } from '../../../content/notfall'
import { EASE, Rueckmeldung, Schritte, mische, zufallsSaat } from '../trainer/parts'

const BEREICHE = [
  { id: 'augen', kurz: 'E', titel: 'Augen öffnen', liste: GCS.augen },
  { id: 'verbal', kurz: 'V', titel: 'Verbale Reaktion', liste: GCS.verbal },
  { id: 'motorik', kurz: 'M', titel: 'Motorische Reaktion', liste: GCS.motorik }
] as const

export function GcsRechner() {
  const [w, setW] = useState({ augen: 4, verbal: 5, motorik: 6 })
  const r = gcs(w.augen, w.verbal, w.motorik)
  return (
    <div>
      <div className="grid grid-cols-3 gap-4 max-2xl:grid-cols-1">
        {BEREICHE.map((b) => (
          <div key={b.id} className="rounded-2xl bg-surface p-5 hairline">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-[13px] font-medium text-fg">{b.titel}</span>
              <span className="num text-[13px] text-accent">{b.kurz}{w[b.id]}</span>
            </div>
            <div className="space-y-1">
              {b.liste.map((o) => (
                <button key={o.p} onClick={() => setW({ ...w, [b.id]: o.p })}
                  className={cx('no-drag grid w-full grid-cols-[24px_minmax(0,1fr)] items-baseline gap-2 rounded-lg px-3 py-2 text-left text-[13px] transition-colors',
                    w[b.id] === o.p ? 'bg-accent-dim text-fg' : 'text-muted hover:bg-raised hover:text-fg')}>
                  <span className={cx('num', w[b.id] === o.p ? 'text-accent' : 'text-faint')}>{o.p}</span>{o.text}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-8 rounded-2xl bg-surface p-6 hairline">
        <div>
          <div className="text-[12px] text-muted">Glasgow Coma Scale</div>
          <div className="num mt-1 text-[56px] font-light leading-none text-fg">{r.summe}<span className="text-[20px] text-faint"> / 15</span></div>
          <div className="num mt-2 text-[13px] text-muted">E{w.augen} V{w.verbal} M{w.motorik}</div>
        </div>
        <div className="min-w-[260px] flex-1">
          <div className="relative h-2 rounded-full bg-line-strong">
            <div className="absolute inset-y-0 left-0 rounded-l-full bg-err/70" style={{ width: `${(5.5 / 12) * 100}%` }} />
            <div className="absolute inset-y-0 rounded-none bg-warn/70" style={{ left: `${(5.5 / 12) * 100}%`, width: `${(4 / 12) * 100}%` }} />
            <div className="absolute inset-y-0 right-0 rounded-r-full bg-ok/70" style={{ width: `${(2.5 / 12) * 100}%` }} />
            <motion.div className="absolute -top-1.5 h-5 w-1 rounded-full bg-fg" animate={{ left: `calc(${((r.summe - 3) / 12) * 100}% - 2px)` }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
          </div>
          <div className="num relative mt-2 h-4 text-[11px] text-faint">{[3, 8, 12, 15].map((n) => <span key={n} className="absolute -translate-x-1/2" style={{ left: `${((n - 3) / 12) * 100}%` }}>{n}</span>)}</div>
          <p className={cx('mt-3 text-[13.5px] leading-relaxed', r.stufe === 'schwer' ? 'text-err' : r.stufe === 'mittel' ? 'text-warn' : 'text-fg')}>{r.text}</p>
        </div>
      </div>
      <ul className="mt-5 space-y-1.5 text-[13px] leading-relaxed text-muted">
        {GCS_HINWEISE.map((h, i) => <li key={i} className="flex gap-2"><span className="text-faint">·</span>{h}</li>)}
      </ul>
    </div>
  )
}

export function GcsQuiz() {
  const [saat, setSaat] = useState(zufallsSaat)
  const folge = useMemo(() => mische(GCS_QUIZ, saat).slice(0, 6), [saat])
  const [i, setI] = useState(0)
  const [wahl, setWahl] = useState<number | null>(null)
  const [punkte, setPunkte] = useState(0)
  const it = folge[i]
  const fertig = i >= folge.length
  const bereich = it ? BEREICHE.find((b) => b.id === it.bereich)! : BEREICHE[0]
  const waehle = (p: number): void => {
    if (wahl !== null) return
    setWahl(p)
    if (p === it.p) setPunkte((x) => x + 1)
    logAnswer('notfall', `schemata.gcs.${it.id}`, p === it.p, 'notfall.schemata')
  }
  return (
    <aside className="rounded-[var(--radius-card)] bg-surface p-7 hairline">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-[13px] font-medium text-muted">Wie viele Punkte?</span>
        <Schritte n={folge.length} i={Math.min(i, folge.length - 1)} erledigt={(k) => k < i} />
      </div>
      {!fertig ? (
        <AnimatePresence mode="wait">
          <motion.div key={it.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.28, ease: EASE }}>
            <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-faint">{bereich.titel}</div>
            <p className="min-h-[72px] font-serif text-[21px] leading-snug text-fg">{it.text}</p>
            <div className="mt-4 space-y-1.5">
              {bereich.liste.map((o) => (
                <button key={o.p} onClick={() => waehle(o.p)} disabled={wahl !== null}
                  className={cx('no-drag grid w-full grid-cols-[48px_minmax(0,1fr)] rounded-xl px-4 py-2 text-left text-[13px] transition-colors hairline',
                    wahl === null ? 'text-fg hover:border-line-strong hover:bg-raised' : o.p === it.p ? 'border-ok/40 bg-ok/10 text-fg' : o.p === wahl ? 'border-warn/40 bg-warn/10 text-fg' : 'text-faint')}>
                  <span className="num">{bereich.kurz}{o.p}</span>{o.text}
                </button>
              ))}
            </div>
            {wahl !== null && (
              <div className="mt-5 space-y-4">
                <Rueckmeldung richtig={wahl === it.p}>{bereich.kurz}{it.p}: {bereich.liste.find((o) => o.p === it.p)?.text}</Rueckmeldung>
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
