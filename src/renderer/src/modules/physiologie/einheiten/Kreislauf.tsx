// Einheit „Blutkreislauf“: Partikel laufen durch Lungen- und Körperkreislauf; Farbe = Sauerstoffsättigung.
import { useMemo } from 'react'
import { KREISLAUF } from '../../../content/physiologie'
import { O2_ARM, O2_REICH, o2Farbe, smooth } from '../parts'
import type { Wiedergabe } from '../player'
import { AnimEinheit, Feld } from './rahmen'
import { d, pfad, punktBei, type P } from './geo'

// Weg (Uhrzeigersinn): RA → RV → Truncus pulm. → Lungenkapillaren → Lungenvenen → LA → LV → Aorta → Körperkapillaren → Hohlvenen → RA
const WEG: P[] = [
  [200, 250], [200, 300],            // RA → RV
  [150, 300], [110, 220], [110, 110], // Truncus pulmonalis / Lungenarterie
  [180, 70], [260, 70], [330, 70],   // Lungenkapillaren (oben)
  [400, 110], [400, 220],            // Lungenvenen
  [340, 250], [340, 300],            // LA → LV
  [400, 330], [450, 420], [450, 470], // Aorta
  [380, 520], [300, 520], [220, 520], // Körperkapillaren (unten)
  [150, 470], [110, 400], [150, 260], [200, 250] // Hohlvenen
]
const P_WEG = pfad(WEG)
const anteil = (i: number): number => P_WEG.laengen[i] / P_WEG.gesamt
const LUNGE = [anteil(5), anteil(7)]
const KOERPER = [anteil(15), anteil(17)]
/** Bereiche der Phasen entlang des Weges */
const BEREICH: [number, number][] = [
  [anteil(0), anteil(2)], [anteil(2), anteil(10)], [anteil(10), anteil(12)], [anteil(12), anteil(18)], [anteil(18), 1]
]

/** Sättigung entlang des Weges (0 = venös ≈ 70–75 %, 1 = arteriell ≈ 97 %) */
function saettigung(s: number): number {
  if (s >= LUNGE[0] && s < LUNGE[1]) return smooth(((s - LUNGE[0]) / (LUNGE[1] - LUNGE[0])) * 3)
  if (s >= LUNGE[1] && s < KOERPER[0]) return 1
  if (s >= KOERPER[0] && s < KOERPER[1]) return 1 - smooth((s - KOERPER[0]) / (KOERPER[1] - KOERPER[0]))
  return 0
}

const N = 34

function Szene({ w }: { w: Wiedergabe }) {
  const lauf = (w.t / w.gesamt)
  const [a, b] = BEREICH[w.i]
  const markierung = useMemo(() => {
    const pts: P[] = []
    for (let k = 0; k <= 40; k++) pts.push(punktBei(P_WEG, a + ((b - a) * k) / 40))
    return d(pts)
  }, [a, b])
  return (
    <svg viewBox="0 0 560 570" className="mx-auto block w-full max-w-[640px]" role="img" aria-label="Schema von Lungen- und Körperkreislauf">
      {/* Kapillarbetten */}
      <rect x={150} y={40} width={220} height={60} rx={22} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />
      <rect x={190} y={490} width={230} height={60} rx={22} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${170 + k * 52} 58 q 13 24 26 0 q 13 -24 26 0`} fill="none" stroke="rgba(255,255,255,0.08)" />)}
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${210 + k * 52} 532 q 13 -24 26 0 q 13 24 26 0`} fill="none" stroke="rgba(255,255,255,0.08)" />)}
      <text x={260} y={30} textAnchor="middle" fontSize={12} fill="var(--color-fg)">Lunge</text>
      <text x={305} y={566} textAnchor="middle" fontSize={12} fill="var(--color-fg)">Organe und Gewebe</text>

      {/* Gefäßbahn */}
      <path d={d(WEG)} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
      <path d={markierung} fill="none" stroke="var(--color-accent)" strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" opacity={0.18} />

      {/* Herz */}
      <g>
        <rect x={170} y={228} width={60} height={44} rx={12} fill={O2_ARM} opacity={0.35} />
        <rect x={170} y={280} width={60} height={56} rx={14} fill={O2_ARM} opacity={0.35} />
        <rect x={310} y={228} width={60} height={44} rx={12} fill={O2_REICH} opacity={0.35} />
        <rect x={310} y={280} width={60} height={56} rx={14} fill={O2_REICH} opacity={0.35} />
        <g fontSize={10.5} fill="var(--color-fg)" textAnchor="middle">
          <text x={200} y={254}>RA</text><text x={200} y={312}>RV</text><text x={340} y={254}>LA</text><text x={340} y={312}>LV</text>
        </g>
        <text x={270} y={290} textAnchor="middle" fontSize={11} fill="var(--color-muted)">Herz</text>
      </g>

      {/* Partikel */}
      {Array.from({ length: N }, (_, k) => {
        const s = (k / N + lauf) % 1
        const [x, y] = punktBei(P_WEG, s)
        return <circle key={k} cx={x} cy={y} r={4.2} fill={o2Farbe(saettigung(s))} />
      })}

      <g fontSize={10.5} fill="var(--color-muted)">
        <text x={86} y={170} textAnchor="end">Lungen-</text><text x={86} y={183} textAnchor="end">arterie</text>
        <text x={414} y={170}>Lungen-</text><text x={414} y={183}>venen</text>
        <text x={464} y={400}>Aorta</text>
        <text x={96} y={420} textAnchor="end">Hohl-</text><text x={96} y={433} textAnchor="end">venen</text>
      </g>
      <g fontSize={10} fill="var(--color-faint)">
        <text x={20} y={250}>Lungenkreislauf</text><text x={20} y={263}>Niederdrucksystem</text>
        <text x={470} y={250}>Körperkreislauf</text><text x={470} y={263}>Hochdrucksystem</text>
      </g>
    </svg>
  )
}

export default function Kreislauf() {
  return (
    <AnimEinheit einheit={KREISLAUF} titel="Lungen- und Körperkreislauf · Farbe = O₂-Sättigung"
      szene={(w) => <Szene w={w} />}
      seite={() => (
        <Feld titel="Sauerstoffsättigung">
          <div className="flex h-3 overflow-hidden rounded-full">
            {Array.from({ length: 24 }, (_, k) => <div key={k} className="flex-1" style={{ background: o2Farbe(k / 23) }} />)}
          </div>
          <div className="mt-2 flex justify-between text-[11.5px] text-muted">
            <span>sauerstoffarm<br /><span className="num text-fg">≈ 70–75 %</span></span>
            <span className="text-right">sauerstoffreich<br /><span className="num text-fg">≈ 96–98 %</span></span>
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-muted">Rot und Blau stehen in diesem Modul nur für sauerstoffreiches und -armes Blut. Venöses Blut ist in Wirklichkeit dunkelrot, nicht blau.</p>
        </Feld>
      )} />
  )
}
