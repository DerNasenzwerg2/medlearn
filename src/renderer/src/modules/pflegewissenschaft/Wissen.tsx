import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'
import { cx } from '../../design/ui'
import { EINHEITEN, GRUPPEN, type Einheit } from '../../content/pflegewissenschaft'
import { CheckFrage, EASE, Kopf, Quellen, Ueberzeile } from './shared/parts'
import { antworte, useFortschritt } from './store'
import { LEER } from './shared/fortschritt'

export default function Wissen({ zurueck, startId }: { zurueck: () => void; startId?: string }) {
  const [id, setId] = useState(startId && EINHEITEN.some((e) => e.id === startId) ? startId : EINHEITEN[0].id)
  useEffect(() => { if (startId && EINHEITEN.some((e) => e.id === startId)) setId(startId) }, [startId])
  const erledigt = useFortschritt((s) => s.erledigt.wissen) ?? LEER
  const e = EINHEITEN.find((x) => x.id === id)!

  return (
    <>
      <Kopf zurueck={zurueck} zurueckLabel="Pflegewissenschaft" eyebrow="Modelle, Methoden, Haltung" titel="Wissen"
        text="Jede Einheit fasst ein Modell oder eine Methode knapp zusammen, zeigt die Struktur und endet mit einer Prüffrage." />
      <div className="grid grid-cols-[260px_minmax(0,1fr)] gap-14 max-xl:grid-cols-1">
        <nav className="self-start xl:sticky xl:top-0">
          {GRUPPEN.map((g) => (
            <div key={g.id} className="mb-7">
              <Ueberzeile className="mb-2 text-faint">{g.label}</Ueberzeile>
              <ul>
                {EINHEITEN.filter((x) => x.gruppe === g.id).map((x) => (
                  <li key={x.id}>
                    <button onClick={() => setId(x.id)}
                      className={cx('no-drag flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13.5px] transition-colors', x.id === id ? 'bg-raised text-fg' : 'text-muted hover:text-fg')}>
                      <span className="flex-1">{x.titel}</span>
                      {erledigt.includes(x.id) && <Check size={12} className="text-accent" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <AnimatePresence mode="wait">
          <motion.article key={e.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
            <Detail e={e} />
          </motion.article>
        </AnimatePresence>
      </div>
    </>
  )
}

function Detail({ e }: { e: Einheit }) {
  return (
    <div>
      {e.person && <Ueberzeile className="mb-3">{e.person}</Ueberzeile>}
      <h2 className="font-serif text-[52px] leading-[1.02] tracking-[-0.01em] text-fg">{e.titel}</h2>
      <p className="mt-5 max-w-3xl font-serif text-[22px] leading-snug text-muted">{e.kern}</p>
      <div className="my-10"><Struktur e={e} /></div>
      <div className="grid grid-cols-2 gap-12 max-2xl:grid-cols-1">
        <div>
          <Ueberzeile className="mb-3 text-faint">In der Pflege</Ueberzeile>
          <p className="text-[14.5px] leading-relaxed text-fg">{e.pflege}</p>
          {e.merke && <p className="mt-5 border-l border-accent/60 pl-4 text-[13.5px] leading-relaxed text-muted"><span className="text-accent">Merke </span>{e.merke}</p>}
        </div>
        <div className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
          <Ueberzeile className="mb-4 text-faint">Prüffrage</Ueberzeile>
          <CheckFrage key={e.id} {...e.check} onAntwort={(ok) => antworte('wissen', e.id, ok)} />
        </div>
      </div>
      <Quellen meta={e.meta} />
    </div>
  )
}

/** Visualisierung je nach Form des Modells */
function Struktur({ e }: { e: Einheit }) {
  const reduziert = useReducedMotion()
  const el = e.elemente
  const erscheinen = (i: number) => ({ initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: 0.05 * i, ease: EASE } })

  if (e.form === 'raster') return (
    <div className={cx('grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-line hairline', el.length > 6 ? 'grid-cols-4 max-2xl:grid-cols-3' : el.length === 4 ? 'grid-cols-4 max-2xl:grid-cols-2' : 'grid-cols-5 max-2xl:grid-cols-3')}>
      {el.map((x, i) => (
        <motion.div key={x.label} {...erscheinen(i)} className="bg-surface p-5">
          <div className="num text-[11px] text-faint">{String(i + 1).padStart(2, '0')}</div>
          <div className="mt-2 text-[14px] font-medium leading-snug text-fg">{x.label}</div>
          {x.text && <div className="mt-1.5 text-[12.5px] leading-snug text-muted">{x.text}</div>}
        </motion.div>
      ))}
    </div>
  )

  if (e.form === 'trias') return (
    <div className="grid grid-cols-[320px_minmax(0,1fr)] items-center gap-12 max-2xl:grid-cols-1">
      <svg viewBox="0 0 320 290" className="w-full max-w-[320px]">
        {[[160, 100], [105, 190], [215, 190]].map(([cx_, cy], i) => (
          <motion.circle key={i} cx={cx_} cy={cy} r={82} fill="var(--color-accent)" fillOpacity={0.06} stroke="var(--color-accent)" strokeOpacity={0.55} strokeWidth={1.2}
            initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, delay: i * 0.15, ease: EASE }} />
        ))}
        {[[160, 70], [80, 222], [240, 222]].map(([x, y], i) => (
          <text key={i} x={x} y={y} textAnchor="middle" fontSize={15} fontFamily="var(--font-serif)" fill="var(--color-fg)">{el[i]?.label.split(' ')[0]}</text>
        ))}
      </svg>
      <ol className="divide-y divide-line border-y border-line">
        {el.map((x, i) => (
          <motion.li key={x.label} {...erscheinen(i)} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 py-4">
            <span className="font-serif text-[22px] leading-none text-accent">{i + 1}</span>
            <div><div className="text-[15px] font-medium text-fg">{x.label}</div>{x.text && <div className="mt-1 text-[13.5px] text-muted">{x.text}</div>}</div>
          </motion.li>
        ))}
      </ol>
    </div>
  )

  if (e.form === 'stufen') return (
    <div className="flex flex-col items-center gap-1.5">
      {el.map((x, i) => (
        <motion.div key={x.label} initial={{ opacity: 0, scaleX: 0.7 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: 0.5, delay: (el.length - i) * 0.08, ease: EASE }}
          className="flex items-baseline justify-between gap-4 rounded-xl px-5 py-3 hairline"
          style={{ width: `${40 + i * 15}%`, background: `color-mix(in oklab, var(--color-accent) ${6 + i * 3}%, var(--color-surface))` }}>
          <span className="text-[14px] font-medium text-fg">{x.label}</span>
          <span className="text-[12.5px] text-muted">{x.text}</span>
        </motion.div>
      ))}
      <p className="mt-3 text-[12px] text-faint">Darstellung als Stufen zur Orientierung – die Pyramidenform stammt nicht von Maslow selbst.</p>
    </div>
  )

  if (e.form === 'phasen') return (
    <div>
      <svg viewBox="0 0 800 70" className="mb-2 w-full">
        {el.map((_, i) => (
          <motion.path key={i} d={`M ${40 + i * 180} 60 Q ${130 + i * 180} ${-10} ${220 + i * 180} 60`} fill="none" stroke="var(--color-accent)" strokeOpacity={0.6} strokeWidth={1.4}
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, delay: i * 0.25, ease: EASE }} />
        ))}
      </svg>
      <div className="grid grid-cols-4 gap-4 max-2xl:grid-cols-2">
        {el.map((x, i) => (
          <motion.div key={x.label} {...erscheinen(i)}>
            <div className="num text-[11px] text-faint">Phase {i + 1}</div>
            <div className="mt-1 font-serif text-[24px] text-fg">{x.label}</div>
            <div className="mt-1 text-[13px] leading-snug text-muted">{x.text}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )

  if (e.form === 'kreis') return (
    <div className="grid grid-cols-[260px_minmax(0,1fr)] items-center gap-12 max-2xl:grid-cols-1">
      <svg viewBox="0 0 260 260" className="w-full max-w-[260px]">
        <motion.circle cx={130} cy={130} r={100} fill="none" stroke="var(--color-line-strong)" strokeWidth={1.2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease: EASE }} />
        {!reduziert && (
          <g>
            <circle cx={130} cy={30} r={3.5} fill="var(--color-accent)" />
            <animateTransform attributeName="transform" type="rotate" from="0 130 130" to="360 130 130" dur="14s" repeatCount="indefinite" />
          </g>
        )}
        {el.map((_, i) => {
          const w = ((-90 + (i * 360) / el.length) * Math.PI) / 180
          return (
            <g key={i}>
              <circle cx={130 + 100 * Math.cos(w)} cy={130 + 100 * Math.sin(w)} r={15} fill="var(--color-surface)" stroke="var(--color-accent)" strokeOpacity={0.7} />
              <text x={130 + 100 * Math.cos(w)} y={130 + 100 * Math.sin(w) + 5} textAnchor="middle" fontSize={14} fontFamily="var(--font-serif)" fill="var(--color-fg)">{i + 1}</text>
            </g>
          )
        })}
      </svg>
      <ol className="grid grid-cols-2 gap-x-8 gap-y-4 max-2xl:grid-cols-1">
        {el.map((x, i) => (
          <motion.li key={x.label} {...erscheinen(i)} className="grid grid-cols-[28px_minmax(0,1fr)] gap-2">
            <span className="font-serif text-[20px] leading-none text-accent">{i + 1}</span>
            <div><div className="text-[14px] font-medium text-fg">{x.label}</div>{x.text && <div className="mt-0.5 text-[13px] text-muted">{x.text}</div>}</div>
          </motion.li>
        ))}
      </ol>
    </div>
  )

  if (e.form === 'fluss') return (
    <div className="flex items-stretch gap-0 max-2xl:flex-col">
      {el.map((x, i) => (
        <motion.div key={x.label} {...erscheinen(i)} className="relative flex-1 border-t border-line-strong pr-6 pt-5 max-2xl:border-l max-2xl:border-t-0 max-2xl:pb-5 max-2xl:pl-5 max-2xl:pt-0">
          <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-accent max-2xl:-left-[5px] max-2xl:top-1" />
          <div className="text-[14.5px] font-medium text-fg">{x.label}</div>
          {x.text && <div className="mt-1.5 text-[13px] leading-snug text-muted">{x.text}</div>}
        </motion.div>
      ))}
    </div>
  )

  // kategorien
  return (
    <div className="space-y-2">
      {el.map((x, i) => (
        <motion.div key={x.label} {...erscheinen(i)} className="grid grid-cols-[40px_minmax(0,320px)_minmax(0,1fr)] items-baseline gap-5 rounded-2xl bg-surface px-5 py-4 hairline max-2xl:grid-cols-[40px_minmax(0,1fr)]">
          <span className="font-serif text-[26px] leading-none text-accent">{['I', 'II', 'III', 'IV', 'V'][i] ?? i + 1}</span>
          <span className="text-[15px] font-medium text-fg">{x.label}</span>
          {x.text && <span className="text-[13.5px] leading-snug text-muted max-2xl:col-start-2">{x.text}</span>}
        </motion.div>
      ))}
    </div>
  )
}
