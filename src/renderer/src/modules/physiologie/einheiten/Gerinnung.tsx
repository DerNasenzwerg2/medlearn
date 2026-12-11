// Einheit „Blutgerinnung“ (kompakt): primäre und sekundäre Hämostase am Gefäßschnitt.
import { GERINNUNG } from '../../../content/physiologie'
import { O2_REICH, smooth } from '../parts'
import type { Wiedergabe } from '../player'
import { AnimEinheit, Feld } from './rahmen'

const AKZ = 'var(--color-accent)'
const PLAETTCHEN: [number, number][] = [[278, 98], [300, 92], [322, 98], [288, 116], [312, 114], [298, 134], [270, 122], [330, 120], [284, 150], [316, 148]]

function Szene({ w }: { w: Wiedergabe }) {
  const { i, u, t } = w
  const enge = i === 1 ? smooth(u) * 14 : i >= 2 && i < 6 ? 14 - smooth((i - 2 + u) / 4) * 8 : i === 6 ? 6 * (1 - smooth(u)) : 0
  const haft = i === 2 ? smooth(u) : i > 2 ? 1 : 0
  const aggr = i === 3 ? smooth(u) : i > 3 ? 1 : 0
  const fib = i === 5 ? smooth(u) : i === 4 ? 0 : i === 6 ? 1 - smooth(u) : 0
  const blut = i === 0 ? 1 : i === 1 ? 0.6 : i === 2 ? 0.35 : 0
  const oben = 80 + enge, unten = 300 - enge
  const anzahl = i >= 3 ? 4 + Math.round(6 * aggr) : Math.round(4 * haft)
  return (
    <svg viewBox="0 0 600 360" className="mx-auto block w-full max-w-[720px]" role="img" aria-label="Gefäß mit Verletzung und Blutstillung">
      {/* Gefäßwand mit Lücke */}
      <path d={`M 20 ${oben} L 270 ${oben} M 330 ${oben} L 580 ${oben}`} stroke="rgba(237,237,238,0.55)" strokeWidth={10} />
      <path d={`M 20 ${unten} L 580 ${unten}`} stroke="rgba(237,237,238,0.55)" strokeWidth={10} />
      <rect x={270} y={oben - 8} width={60} height={6} fill="#c9a37a" opacity={0.7} />
      <text x={300} y={oben - 16} textAnchor="middle" fontSize={10} fill="var(--color-faint)">freiliegendes Kollagen</text>
      {/* austretendes Blut */}
      {blut > 0 && [0, 1, 2, 3].map((j) => { const ph = (t * 1.2 + j / 4) % 1; return <circle key={j} cx={300 + (j - 1.5) * 8} cy={oben - ph * 50} r={6} fill={O2_REICH} opacity={blut * (1 - ph)} /> })}
      {/* Erythrozyten im Lumen */}
      {Array.from({ length: 9 }, (_, k) => {
        const lauf = i >= 5 ? 0 : t * 50
        const x = ((k * 70 + lauf) % 620) - 10
        const y = 150 + ((k * 53) % 90)
        const gefangen = i >= 5 && k < 3
        return <ellipse key={k} cx={gefangen ? 284 + k * 16 : x} cy={gefangen ? oben + 26 + (k % 2) * 14 : Math.min(unten - 20, Math.max(oben + 20, y))} rx={14} ry={9} fill={O2_REICH} opacity={gefangen ? 0.9 * fib + 0.1 : 0.55} />
      })}
      {/* Thrombozyten */}
      {PLAETTCHEN.slice(0, anzahl).map(([x, y], k) => (
        <ellipse key={k} cx={x} cy={oben + (y - 80) * 0.55} rx={9} ry={5} fill="#ededee" opacity={0.85} />
      ))}
      {haft > 0 && <text x={360} y={oben + 40} fontSize={10.5} fill="var(--color-muted)">Thrombozyten {i >= 3 ? '· Plättchenpfropf' : '· Adhäsion über vWF'}</text>}
      {/* Fibrinnetz */}
      {fib > 0 && Array.from({ length: 9 }, (_, k) => (
        <line key={k} x1={262 + k * 9} y1={oben - 4} x2={262 + ((k * 5) % 9) * 9} y2={oben + 64} stroke={AKZ} strokeWidth={1.3} opacity={fib} />
      ))}
      {fib > 0 && <text x={360} y={oben + 60} fontSize={10.5} fill={AKZ} opacity={fib}>Fibrinnetz {i === 6 ? '· wird durch Plasmin aufgelöst' : ''}</text>}
      {i === 1 && <text x={300} y={unten + 34} textAnchor="middle" fontSize={10.5} fill="var(--color-muted)">Gefäß verengt sich</text>}
    </svg>
  )
}

const KASKADE = ['Gewebsfaktor bzw. Kontaktaktivierung', 'Gerinnungsfaktoren (Kaskade, Ca²⁺)', 'Prothrombin → Thrombin', 'Fibrinogen → Fibrin', 'Faktor XIII vernetzt Fibrin']

export default function Gerinnung() {
  return (
    <AnimEinheit einheit={GERINNUNG} titel="Blutstillung am verletzten Gefäß"
      szene={(w) => <Szene w={w} />}
      seite={(w) => (
        <Feld titel="Sekundäre Hämostase (vereinfacht)">
          <ol className="space-y-1.5">
            {KASKADE.map((k, j) => {
              const an = (w.i === 4 && j <= Math.floor(w.u * 3)) || (w.i === 5 && j >= 2)
              return <li key={k} className={`rounded-lg px-3 py-1.5 text-[12.5px] transition-colors hairline ${an ? 'border-accent/50 bg-accent-dim text-fg' : 'text-muted'}`}>{k}</li>
            })}
          </ol>
          <p className="mt-3 text-[11.5px] leading-relaxed text-faint">Die klassische Einteilung in intrinsischen und extrinsischen Weg ist eine Vereinfachung; beide münden in die Bildung von Thrombin.</p>
        </Feld>
      )} />
  )
}
