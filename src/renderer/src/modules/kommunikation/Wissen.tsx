import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { WISSENSKARTEN, type KartenForm, type Wissenskarte } from '../../content/kommunikation'
import { EASE, Kopf, NachOben, Quellen, Rueckmeldung, antworte, vereine } from './parts'
import { useFortschritt } from './store'

export default function Wissen({ zurueck, startId }: { zurueck: () => void; startId?: string }) {
  const [id, setId] = useState<string | null>(startId && WISSENSKARTEN.some((k) => k.id === startId) ? startId : null)
  const karte = WISSENSKARTEN.find((k) => k.id === id)
  return (
    <AnimatePresence mode="wait">
      {karte
        ? <motion.div key={karte.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
            <NachOben />
            <Detail k={karte} zurueck={() => setId(null)} gehe={setId} />
          </motion.div>
        : <motion.div key="raster" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <NachOben />
            <Kopf zurueck={zurueck} eyebrow="Wissenskarten" titel="Grundlagen kompakt"
              text="Vierzehn Modelle und Haltungen der pflegerischen Kommunikation – jeweils auf einen Blick, mit einer kurzen Check-Frage." />
            <Raster oeffne={setId} />
            <Quellen meta={vereine(...WISSENSKARTEN.map((k) => k.meta))} />
          </motion.div>}
    </AnimatePresence>
  )
}

export function Raster({ oeffne }: { oeffne: (id: string) => void }) {
  const erledigt = new Set(useFortschritt((s) => s.erledigt.wissen) ?? [])
  return (
    <div className="grid grid-cols-4 overflow-hidden rounded-[var(--radius-card)] border-l border-t border-line max-2xl:grid-cols-3 max-lg:grid-cols-2">
      {WISSENSKARTEN.map((k, i) => (
        <motion.button key={k.id} onClick={() => oeffne(k.id)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.025 }}
          className="no-drag group flex min-h-[168px] flex-col justify-between border-b border-r border-line bg-ink p-6 text-left transition-colors hover:bg-surface">
          <div className="flex items-start justify-between">
            <Glyph form={k.form} />
            {erledigt.has(k.id) && <span className="h-1.5 w-1.5 rounded-full bg-accent" title="Check-Frage beantwortet" />}
          </div>
          <div>
            <div className="font-serif text-[21px] leading-tight text-fg">{k.titel}</div>
            <div className="mt-1.5 text-[12px] text-muted">{k.elemente.map((e) => e.label.replace(/\s*\(.*\)/, '')).slice(0, 4).join(' · ')}</div>
          </div>
        </motion.button>
      ))}
    </div>
  )
}

/** Kleines Formzeichen für die Kartenübersicht */
function Glyph({ form }: { form: KartenForm }) {
  const st = { stroke: 'currentColor', strokeWidth: 1.25, fill: 'none' }
  return (
    <svg width={44} height={28} viewBox="0 0 44 28" className="text-faint transition-colors group-hover:text-accent">
      {form === 'fluss' && <><circle cx={5} cy={14} r={3} {...st} /><circle cx={22} cy={14} r={3} {...st} /><circle cx={39} cy={14} r={3} {...st} /><path d="M9 14h9M26 14h9" {...st} /></>}
      {form === 'trias' && <><circle cx={16} cy={11} r={7} {...st} /><circle cx={28} cy={11} r={7} {...st} /><circle cx={22} cy={19} r={7} {...st} /></>}
      {form === 'zonen' && <><circle cx={22} cy={14} r={3} {...st} /><circle cx={22} cy={14} r={7.5} {...st} /><circle cx={22} cy={14} r={12.5} {...st} /></>}
      {form === 'stufen' && <path d="M4 25h9v-6h9v-6h9v-6h9" {...st} />}
      {form === 'eisberg' && <><path d="M2 10h40" {...st} strokeDasharray="2 3" /><path d="M18 10l4-7 4 7M12 10l-4 9 14 7 14-7-4-9" {...st} /></>}
      {form === 'raster' && <><rect x={4} y={3} width={10} height={9} rx={2} {...st} /><rect x={17} y={3} width={10} height={9} rx={2} {...st} /><rect x={30} y={3} width={10} height={9} rx={2} {...st} /><rect x={4} y={16} width={10} height={9} rx={2} {...st} /><rect x={17} y={16} width={10} height={9} rx={2} {...st} /></>}
    </svg>
  )
}

function Detail({ k, zurueck, gehe }: { k: Wissenskarte; zurueck: () => void; gehe: (id: string) => void }) {
  const idx = WISSENSKARTEN.indexOf(k)
  const vor = WISSENSKARTEN[idx - 1], nach = WISSENSKARTEN[idx + 1]
  return (
    <>
      <Kopf zurueck={zurueck} eyebrow={`Wissenskarte ${idx + 1} / ${WISSENSKARTEN.length}`} titel={k.titel}
        rechts={<div className="flex gap-2">
          <Button size="sm" variant="ghost" icon={<ArrowLeft size={14} />} disabled={!vor} onClick={() => vor && gehe(vor.id)}>{vor?.titel ?? 'Zurück'}</Button>
          <Button size="sm" variant="ghost" disabled={!nach} onClick={() => nach && gehe(nach.id)}>{nach?.titel ?? 'Weiter'} <ArrowRight size={14} /></Button>
        </div>} />
      <div className="grid grid-cols-[minmax(0,1fr)_420px] gap-16 max-xl:grid-cols-1">
        <div>
          <p className="mb-12 max-w-3xl font-serif text-[25px] leading-snug text-fg">{k.kern}</p>
          <Visual k={k} />
          {k.merke && <p className="mt-10 max-w-3xl border-l border-accent/50 pl-5 text-[13.5px] leading-relaxed text-muted">{k.merke}</p>}
        </div>
        <Check k={k} />
      </div>
      <Quellen meta={k.meta} />
    </>
  )
}

function Check({ k }: { k: Wissenskarte }) {
  const [wahl, setWahl] = useState<number | null>(null)
  const waehle = (i: number): void => { if (wahl !== null) return; setWahl(i); antworte('wissen', k.id, i === k.check.richtig) }
  return (
    <aside className="self-start rounded-[var(--radius-card)] bg-surface p-7 hairline">
      <div className="mb-4 text-[11px] uppercase tracking-[0.16em] text-muted">Check</div>
      <p className="mb-5 text-[15px] leading-relaxed text-fg">{k.check.frage}</p>
      <div className="space-y-1.5">
        {k.check.optionen.map((o, i) => {
          const st = wahl === null ? 'offen' : i === k.check.richtig ? 'ok' : i === wahl ? 'falsch' : 'aus'
          return (
            <button key={i} onClick={() => waehle(i)} disabled={wahl !== null}
              className={cx('no-drag w-full rounded-xl px-4 py-3 text-left text-[13.5px] leading-snug transition-colors hairline',
                st === 'offen' && 'text-fg hover:border-line-strong hover:bg-raised', st === 'ok' && 'border-ok/40 text-fg', st === 'falsch' && 'border-warn/40 text-muted', st === 'aus' && 'text-faint')}>
              {o}
            </button>
          )
        })}
      </div>
      {wahl !== null && <div className="mt-5"><Rueckmeldung richtig={wahl === k.check.richtig}>{k.check.erklaerung}</Rueckmeldung></div>}
    </aside>
  )
}

/* ---------------- Visualisierungen je Kartenform ---------------- */

function Visual({ k }: { k: Wissenskarte }) {
  const el = k.elemente
  switch (k.form) {
    case 'fluss':
      return (
        <div className="relative grid gap-6" style={{ gridTemplateColumns: `repeat(${el.length}, minmax(0, 1fr))` }}>
          <motion.div className="absolute left-[6px] right-[6px] top-[6px] h-px origin-left bg-line-strong" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: EASE }} />
          {el.map((e, i) => (
            <motion.div key={e.label} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.4, ease: EASE }} className="relative">
              <span className={cx('relative mb-5 block h-3 w-3 rounded-full ring-4 ring-ink', i === 0 ? 'bg-accent' : 'bg-fg')} />
              <div className="num mb-1 text-[11px] text-faint">{String(i + 1).padStart(2, '0')}</div>
              <div className="font-serif text-[22px] leading-tight text-fg">{e.label}</div>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{e.text}</p>
            </motion.div>
          ))}
        </div>
      )
    case 'trias': {
      const pos = [[150, 82], [92, 182], [208, 182]] as const
      return (
        <div className="grid grid-cols-[300px_minmax(0,1fr)] items-center gap-12 max-2xl:grid-cols-1">
          <svg viewBox="0 0 300 260" className="w-full max-w-[300px]">
            {pos.map(([x, y], i) => (
              <motion.circle key={i} cx={x} cy={y} r={72} fill="none" stroke={i === 0 ? 'var(--color-accent)' : 'var(--color-line-strong)'} strokeWidth={1.25}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: i * 0.15, ease: EASE }} />
            ))}
            {pos.map(([x, y], i) => <text key={i} x={x} y={y + (i === 0 ? -18 : 22)} textAnchor="middle" fontSize={15} fill="var(--color-fg)" fontFamily="var(--font-serif)">{el[i]?.label}</text>)}
          </svg>
          <dl className="space-y-6">
            {el.map((e) => <div key={e.label}><dt className="font-serif text-[22px] text-fg">{e.label}</dt><dd className="mt-1 text-[13.5px] leading-relaxed text-muted">{e.text}</dd></div>)}
          </dl>
        </div>
      )
    }
    case 'zonen':
      return (
        <div className="grid grid-cols-[320px_minmax(0,1fr)] items-center gap-12 max-2xl:grid-cols-1">
          <svg viewBox="0 0 320 320" className="w-full max-w-[320px]">
            {[150, 112, 74, 36].map((r, i) => (
              <motion.circle key={r} cx={160} cy={160} r={r} fill="none" stroke={i === 3 ? 'var(--color-accent)' : 'var(--color-line-strong)'} strokeWidth={1.25}
                initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ transformOrigin: '160px 160px' }} transition={{ duration: 0.8, delay: 0.1 * (3 - i), ease: EASE }} />
            ))}
            <circle cx={160} cy={160} r={4} fill="var(--color-fg)" />
            {el.map((e, i) => <text key={e.label} x={160} y={160 - [36, 74, 112, 150][i] + 15} textAnchor="middle" fontSize={11} fill="var(--color-muted)">{e.label}</text>)}
          </svg>
          <dl className="space-y-5">
            {el.map((e) => <div key={e.label} className="grid grid-cols-[120px_1fr] gap-4"><dt className="font-serif text-[21px] text-fg">{e.label}</dt><dd className="num pt-1.5 text-[13px] text-muted">{e.text}</dd></div>)}
          </dl>
        </div>
      )
    case 'stufen':
      return (
        <div className="grid items-end gap-3" style={{ gridTemplateColumns: `repeat(${el.length}, minmax(0, 1fr))` }}>
          {el.map((e, i) => (
            <motion.div key={e.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12, duration: 0.45, ease: EASE }}>
              <div className="font-serif text-[21px] leading-tight text-fg">{e.label}</div>
              <p className="mb-4 mt-1.5 text-[13px] leading-relaxed text-muted">{e.text}</p>
              <motion.div className="origin-bottom rounded-t-xl border-t border-line-strong bg-surface"
                style={{ height: 40 + i * (160 / Math.max(1, el.length - 1)) }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.1 + i * 0.12, duration: 0.6, ease: EASE }}>
                <div className="num p-3 text-[11px] text-faint">{i + 1}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      )
    case 'eisberg':
      return (
        <div className="grid grid-cols-[340px_minmax(0,1fr)] items-center gap-12 max-2xl:grid-cols-1">
          <svg viewBox="0 0 340 300" className="w-full max-w-[340px]">
            <motion.path d="M150 92 L170 40 L192 92 Z" fill="var(--color-fg)" fillOpacity={0.9} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} />
            <motion.path d="M150 92 L104 150 L120 220 L170 276 L232 232 L250 150 L192 92 Z" fill="var(--color-accent)" fillOpacity={0.08} stroke="var(--color-accent)" strokeWidth={1.25}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.2, ease: EASE }} />
            <line x1={10} x2={330} y1={92} y2={92} stroke="var(--color-line-strong)" strokeDasharray="3 5" />
            <text x={12} y={82} fontSize={11} fill="var(--color-muted)">sichtbar</text>
            <text x={12} y={110} fontSize={11} fill="var(--color-muted)">unter der Oberfläche</text>
          </svg>
          <dl className="space-y-6">
            {el.map((e, i) => <div key={e.label}><dt className={cx('font-serif text-[22px]', i === 0 ? 'text-fg' : 'text-accent')}>{e.label}</dt><dd className="mt-1 text-[13.5px] leading-relaxed text-muted">{e.text}</dd></div>)}
          </dl>
        </div>
      )
    case 'raster':
      return (
        <div className="grid grid-cols-3 gap-x-10 gap-y-9 max-2xl:grid-cols-2">
          {el.map((e, i) => (
            <motion.div key={e.label} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.4, ease: EASE }} className="border-t border-line-strong pt-4">
              <div className="num mb-2 text-[11px] text-faint">{String(i + 1).padStart(2, '0')}</div>
              <div className="font-serif text-[21px] leading-tight text-fg">{e.label}</div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{e.text}</p>
            </motion.div>
          ))}
        </div>
      )
  }
}
