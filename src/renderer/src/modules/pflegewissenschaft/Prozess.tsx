import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { EINHEITEN } from '../../content/pflegewissenschaft'
import { EASE, FiktivMarke, Kopf, Quellen, Ueberzeile } from './shared/parts'
import { Ordnen } from './shared/Ordnen'
import { antworte } from './store'

const PROZESS = EINHEITEN.find((e) => e.id === 'pflegeprozess')!
const PROZESS_SCHRITTE = PROZESS.elemente.map((e, i) => ({ id: `pp${i}`, text: e.label, warum: e.text ?? '' }))

/** Ein durchgehendes, fiktives Beispiel durch alle sechs Schritte */
const BEISPIEL = [
  'Frau K., 81, trinkt laut Protokoll etwa 800 ml am Tag. Die Zunge ist trocken. Sie sagt: „Sonst muss ich nachts so oft raus.“',
  'Problem: Gefahr eines Flüssigkeitsdefizits, weil sie aus Sorge vor nächtlichem Harndrang wenig trinkt. Ressourcen: hält den Becher selbst, trinkt gern Kräutertee.',
  'Ziel: Frau K. trinkt bis 18 Uhr die mit der Hausärztin abgestimmte Menge von mindestens 1300 ml. Überprüfung in 7 Tagen.',
  'Maßnahmen: bis 18 Uhr stündlich Tee anbieten, gemeinsam einen Trinkplan gestalten, abends Toilettengang vor dem Schlafen anbieten.',
  'Durchführung nach Plan, Trinkmenge im Protokoll festhalten, Abweichungen und Gründe im Bericht dokumentieren.',
  'Nach 7 Tagen: durchschnittlich 1200 ml, nachts nur noch ein Toilettengang. Ziel teilweise erreicht – mit Frau K. besprechen und den Plan anpassen. Der Kreis beginnt neu.'
]

export default function Prozess({ zurueck }: { zurueck: () => void }) {
  const [aktiv, setAktiv] = useState(0)
  const [spielt, setSpielt] = useState(true)
  const reduziert = useReducedMotion()
  useEffect(() => {
    if (!spielt) return
    const t = setInterval(() => setAktiv((a) => (a + 1) % 6), 4200)
    return () => clearInterval(t)
  }, [spielt])
  const waehle = (i: number): void => { setAktiv(i); setSpielt(false) }

  return (
    <>
      <Kopf zurueck={zurueck} zurueckLabel="Pflegewissenschaft" eyebrow="Fiechter & Meier, 1981" titel="Der Pflegeprozess als Regelkreis"
        text="Sechs Schritte, die aufeinander aufbauen und sich wiederholen. Folgen Sie einem durchgehenden Beispiel – oder klicken Sie einen Schritt an."
        rechts={<Button size="sm" variant="ghost" icon={spielt ? <Pause size={13} /> : <Play size={13} />} onClick={() => setSpielt(!spielt)}>{spielt ? 'Anhalten' : 'Abspielen'}</Button>} />

      <div className="grid grid-cols-[minmax(0,640px)_minmax(0,1fr)] items-center gap-14 max-xl:grid-cols-1">
        <Regelkreis aktiv={aktiv} waehle={waehle} bewegt={!reduziert} />
        <div className="min-h-[360px]">
          <AnimatePresence mode="wait">
            <motion.div key={aktiv} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-[72px] leading-none text-accent">{aktiv + 1}</span>
                <div>
                  <Ueberzeile>Schritt {aktiv + 1} von 6</Ueberzeile>
                  <h2 className="mt-1 font-serif text-[34px] leading-tight text-fg">{PROZESS.elemente[aktiv].label}</h2>
                </div>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{PROZESS.elemente[aktiv].text}</p>
              <div className="mt-8 border-l border-line-strong pl-5">
                <div className="mb-2 flex items-center gap-3"><Ueberzeile className="text-faint">Beispiel</Ueberzeile><FiktivMarke /></div>
                <p className="font-serif text-[21px] leading-snug text-fg">{BEISPIEL[aktiv]}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex gap-1.5">
            {PROZESS.elemente.map((_, i) => (
              <button key={i} aria-label={`Schritt ${i + 1}`} onClick={() => waehle(i)} className={cx('h-1.5 flex-1 rounded-full transition-colors', i === aktiv ? 'bg-accent' : i < aktiv ? 'bg-accent/30' : 'bg-line-strong hover:bg-muted')} />
            ))}
          </div>
        </div>
      </div>

      <section className="mt-20 grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-16 max-xl:grid-cols-1">
        <div>
          <h2 className="font-serif text-[30px] text-fg">Reihenfolge üben</h2>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">Bringen Sie die sechs Schritte in die richtige Reihenfolge. {PROZESS.merke}</p>
          <p className="mt-6 max-w-md text-[13.5px] leading-relaxed text-muted">{PROZESS.pflege}</p>
        </div>
        <Ordnen id="pflegeprozess" schritte={PROZESS_SCHRITTE}
          onGeprueft={(ok) => antworte('prozess', 'reihenfolge', ok)} />
      </section>
      <Quellen meta={PROZESS.meta} hinweise={['Das Fallbeispiel ist frei erfunden.']} />
    </>
  )
}

/** Animierter Regelkreis: sechs Knoten, verbindende Bögen, umlaufender Impuls. */
export function Regelkreis({ aktiv, waehle, bewegt = true, klein = false }: { aktiv: number; waehle?: (i: number) => void; bewegt?: boolean; klein?: boolean }) {
  const R = 200, C = 280, n = 6
  const punkt = (i: number, r = R): [number, number] => {
    const w = ((-90 + i * 60) * Math.PI) / 180
    return [C + r * Math.cos(w), C + r * Math.sin(w)]
  }
  const bogen = (i: number): string => {
    const off = 15 // Grad Abstand zu den Knoten
    const a1 = ((-90 + i * 60 + off) * Math.PI) / 180, a2 = ((-90 + (i + 1) * 60 - off) * Math.PI) / 180
    return `M ${C + R * Math.cos(a1)} ${C + R * Math.sin(a1)} A ${R} ${R} 0 0 1 ${C + R * Math.cos(a2)} ${C + R * Math.sin(a2)}`
  }
  const kurz = ['Informationen sammeln', 'Probleme & Ressourcen', 'Ziele festlegen', 'Maßnahmen planen', 'Durchführen', 'Evaluieren']
  return (
    <svg viewBox={klein ? '0 0 560 560' : '-130 -10 820 580'} className={cx('w-full overflow-visible', klein ? 'max-w-[220px]' : 'max-w-[640px]')}>
      <defs>
        <marker id="pp-pfeil" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--color-line-strong)" />
        </marker>
        <marker id="pp-pfeil-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--color-accent)" />
        </marker>
      </defs>
      {Array.from({ length: n }, (_, i) => (
        <motion.path key={i} d={bogen(i)} fill="none" strokeWidth={klein ? 4 : 1.6} strokeLinecap="round" markerEnd={klein ? undefined : `url(#${i === aktiv ? 'pp-pfeil-a' : 'pp-pfeil'})`}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1, stroke: i === aktiv ? 'var(--color-accent)' : 'var(--color-line-strong)' }}
          transition={{ pathLength: { duration: 0.7, delay: i * 0.12, ease: EASE }, stroke: { duration: 0.4 } }} />
      ))}
      {bewegt && (
        <g>
          <circle cx={C} cy={C - R} r={klein ? 7 : 4} fill="var(--color-accent)" opacity={0.9} />
          <animateTransform attributeName="transform" type="rotate" from={`0 ${C} ${C}`} to={`360 ${C} ${C}`} dur="18s" repeatCount="indefinite" />
        </g>
      )}
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = punkt(i)
        const [lx, ly] = punkt(i, R + 62)
        const an = i === aktiv
        return (
          <g key={i} onClick={() => waehle?.(i)} className={waehle ? 'cursor-pointer' : undefined}>
            <motion.circle cx={x} cy={y} r={klein ? 30 : 32} animate={{ fill: an ? 'var(--color-accent)' : 'var(--color-surface)', stroke: an ? 'var(--color-accent)' : 'var(--color-line-strong)' }} strokeWidth={1.2} transition={{ duration: 0.35 }} />
            <text x={x} y={y + (klein ? 12 : 10)} textAnchor="middle" fontSize={klein ? 34 : 28} fontFamily="var(--font-serif)" fill={an ? 'var(--color-ink)' : 'var(--color-fg)'}>{i + 1}</text>
            {!klein && <text x={lx} y={ly + 4} textAnchor={Math.abs(lx - C) < 10 ? 'middle' : lx > C ? 'start' : 'end'} fontSize={13} fill={an ? 'var(--color-fg)' : 'var(--color-muted)'}>{kurz[i]}</text>}
          </g>
        )
      })}
      {!klein && (
        <>
          <text x={C} y={C - 6} textAnchor="middle" fontSize={30} fontFamily="var(--font-serif)" fontStyle="italic" fill="var(--color-fg)">Pflegeprozess</text>
          <text x={C} y={C + 22} textAnchor="middle" fontSize={12} fill="var(--color-faint)" letterSpacing="0.18em">REGELKREIS</text>
        </>
      )}
    </svg>
  )
}
