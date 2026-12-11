import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { MOMENTE, MOMENTE_META, MOMENT_SITUATIONEN, type Moment } from '../../content/massnahmen'
import { EASE, FiktivMarke, Kopf, Quellen, Rueckmeldung, Schritte, Ueberzeile, mische, vereine, zufallsSaat } from '../pflegewissenschaft/shared/parts'
import { antworte } from './store'

export default function Hygiene({ zurueck, zuAblauf }: { zurueck: () => void; zuAblauf: () => void }) {
  const [hervor, setHervor] = useState<Moment['nr'] | null>(null)
  return (
    <>
      <Kopf zurueck={zurueck} zurueckLabel="Pflegerische Maßnahmen" eyebrow="WHO 2009 · KRINKO 2016" titel="5 Momente der Händehygiene"
        text="Wann ist eine hygienische Händedesinfektion nötig? Die WHO teilt den Arbeitsplatz in Patientenzone und Umgebung – und benennt fünf Momente." />
      <div className="grid grid-cols-[minmax(0,520px)_minmax(0,1fr)] items-start gap-16 max-xl:grid-cols-1">
        <div>
          <Diagramm hervor={hervor} setHervor={setHervor} />
          <ol className="mt-6 space-y-1">
            {MOMENTE.map((m) => (
              <li key={m.nr} onMouseEnter={() => setHervor(m.nr)} onMouseLeave={() => setHervor(null)}
                className={cx('grid grid-cols-[28px_minmax(0,1fr)] gap-2 rounded-lg px-2 py-1.5 text-[13.5px] transition-colors', hervor === m.nr ? 'bg-raised text-fg' : 'text-muted')}>
                <span className="font-serif text-[20px] leading-none text-accent">{m.nr}</span>{m.kurz}
              </li>
            ))}
          </ol>
          <button onClick={zuAblauf} className="no-drag mt-6 text-[12.5px] text-muted underline-offset-4 hover:text-fg hover:underline">Ablauf der Einreibemethode sortieren →</button>
        </div>
        <Quiz />
      </div>
      <Quellen meta={vereine(MOMENTE_META)} hinweise={['Die Situationen sind frei erfunden.']} />
    </>
  )
}

/** Schematische Darstellung: Patientenzone mit Bett, Pflegeperson außerhalb, Momente an den Übergängen. */
function Diagramm({ hervor, setHervor }: { hervor: Moment['nr'] | null; setHervor: (n: Moment['nr'] | null) => void }) {
  const pos: Record<Moment['nr'], [number, number]> = { 1: [120, 120], 2: [260, 70], 3: [400, 120], 4: [400, 300], 5: [120, 300] }
  return (
    <svg viewBox="0 0 520 400" className="w-full">
      <motion.rect x={150} y={90} width={220} height={240} rx={110} fill="var(--color-accent)" fillOpacity={0.05} stroke="var(--color-accent)" strokeOpacity={0.45} strokeDasharray="5 6"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} />
      <text x={260} y={360} textAnchor="middle" fontSize={11} fill="var(--color-faint)" letterSpacing="0.16em">PATIENTENZONE</text>
      {/* Bett */}
      <rect x={210} y={150} width={100} height={150} rx={14} fill="var(--color-raised)" stroke="var(--color-line-strong)" />
      <rect x={226} y={160} width={68} height={26} rx={8} fill="var(--color-surface)" stroke="var(--color-line-strong)" />
      <circle cx={260} cy={210} r={16} fill="var(--color-surface)" stroke="var(--color-muted)" />
      <text x={260} y={276} textAnchor="middle" fontSize={11} fill="var(--color-muted)">Patient/in</text>
      {(Object.keys(pos) as unknown as Moment['nr'][]).map((k) => {
        const nr = Number(k) as Moment['nr']
        const [x, y] = pos[nr]
        const an = hervor === nr
        return (
          <g key={nr} onMouseEnter={() => setHervor(nr)} onMouseLeave={() => setHervor(null)} className="cursor-default">
            <motion.circle cx={x} cy={y} r={22} animate={{ scale: 1, fill: an ? 'var(--color-accent)' : 'var(--color-surface)' }} stroke="var(--color-accent)" strokeWidth={1.2}
              initial={{ scale: 0 }} transition={{ duration: 0.4, delay: nr * 0.08, ease: EASE }} />
            <text x={x} y={y + 8} textAnchor="middle" fontSize={22} fontFamily="var(--font-serif)" fill={an ? 'var(--color-ink)' : 'var(--color-fg)'}>{nr}</text>
          </g>
        )
      })}
    </svg>
  )
}

function Quiz() {
  const [saat, setSaat] = useState(zufallsSaat)
  const folge = useMemo(() => mische(MOMENT_SITUATIONEN, saat), [saat])
  const [i, setI] = useState(0)
  const [wahl, setWahl] = useState<Moment['nr'] | null>(null)
  const [punkte, setPunkte] = useState(0)
  const fertig = i >= folge.length
  const s = folge[i]
  const waehle = (nr: Moment['nr']): void => {
    if (wahl) return
    setWahl(nr)
    const ok = nr === s.nr
    if (ok) setPunkte((p) => p + 1)
    antworte('hygiene', s.id, ok)
  }
  return (
    <aside className="rounded-[var(--radius-card)] bg-surface p-7 hairline">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-[13px] font-medium text-muted">Welcher Moment?</span>
        <Schritte n={folge.length} i={Math.min(i, folge.length - 1)} erledigt={(k) => k < i} />
      </div>
      {fertig ? (
        <div>
          <div className="flex items-baseline gap-2"><span className="num text-[48px] font-medium tracking-tight text-fg">{punkte}</span><span className="text-[14px] text-muted">von {folge.length} richtig</span></div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">Manche Situationen erfüllen mehrere Momente zugleich – eine Desinfektion genügt dann. Wichtig ist, keinen Moment auszulassen.</p>
          <Button className="mt-6" size="sm" icon={<RotateCcw size={13} />} onClick={() => { setSaat(zufallsSaat()); setI(0); setPunkte(0); setWahl(null) }}>Neue Runde</Button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div key={s.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.28, ease: EASE }}>
            <p className="min-h-[90px] font-serif text-[24px] leading-snug text-fg">{s.text}</p>
            <div className="mb-5 mt-2"><FiktivMarke text="fiktive Situation" /></div>
            <div className="space-y-1.5">
              {MOMENTE.map((m) => {
                const st = wahl ? (m.nr === s.nr ? 'ok' : m.nr === wahl ? 'falsch' : 'aus') : 'offen'
                return (
                  <button key={m.nr} onClick={() => waehle(m.nr)} disabled={!!wahl}
                    className={cx('no-drag flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition-colors hairline',
                      st === 'offen' && 'text-fg hover:border-line-strong hover:bg-raised', st === 'ok' && 'border-ok/40 text-fg', st === 'falsch' && 'border-warn/40 text-muted', st === 'aus' && 'text-faint')}>
                    <span className={cx('font-serif text-[18px] leading-none', st === 'ok' ? 'text-ok' : st === 'falsch' ? 'text-warn' : 'text-faint')}>{m.nr}</span>{m.kurz}
                  </button>
                )
              })}
            </div>
            {wahl && (
              <div className="mt-5 space-y-4">
                <Rueckmeldung richtig={wahl === s.nr} titel={wahl === s.nr ? 'Richtig' : `Moment ${s.nr}`}>{s.warum}</Rueckmeldung>
                <Button size="sm" variant="primary" onClick={() => { setWahl(null); setI(i + 1) }}>{i < folge.length - 1 ? 'Nächste Situation' : 'Ergebnis'} <ArrowRight size={14} /></Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
      <Ueberzeile className="mt-8 text-faint">Hinweis</Ueberzeile>
      <p className="mt-2 text-[12px] leading-relaxed text-faint">Handschuhe ersetzen die Händedesinfektion nicht. Nach dem Ausziehen werden die Hände desinfiziert.</p>
    </aside>
  )
}
