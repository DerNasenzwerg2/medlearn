// Schematisches Herz (Frontalschnitt, vereinfacht): Vorhöfe und Kammern füllen sich und kontrahieren,
// Segel- und Taschenklappen öffnen und schließen, die Ventilebene bewegt sich. Rechte Hälfte zeitgleich vereinfacht.
import { memo } from 'react'
import { O2_ARM, O2_REICH, clamp, smooth } from '../parts'
import { erregung, falte, fluss, volumen, vorhofFuellung, type Zyklus } from './modell'

/** Öffnungsgrad einer Klappe (0…1) mit kurzer Übergangszeit an den Ereignissen */
function oeffnung(x: number, auf: number, zu: number, rr: number): number {
  const d = 0.022
  const inIntervall = (y: number): boolean => (auf < zu ? y >= auf && y < zu : y >= auf || y < zu)
  if (!inIntervall(x)) {
    const seitZu = ((x - zu) % rr + rr) % rr
    return seitZu < d ? 1 - smooth(seitZu / d) : 0
  }
  const seitAuf = ((x - auf) % rr + rr) % rr
  return smooth(seitAuf / d)
}

function Segel({ cx, y, breite, a, nachUnten, farbe }: { cx: number; y: number; breite: number; a: number; nachUnten: boolean; farbe: string }) {
  const L = breite / 2 - 1
  const th = (a * 72 * Math.PI) / 180
  const s = nachUnten ? 1 : -1
  const lx = cx - breite / 2, rx = cx + breite / 2
  return (
    <g stroke={farbe} strokeWidth={3} strokeLinecap="round" fill="none">
      <line x1={lx} y1={y} x2={lx + L * Math.cos(th)} y2={y + s * L * Math.sin(th)} />
      <line x1={rx} y1={y} x2={rx - L * Math.cos(th)} y2={y + s * L * Math.sin(th)} />
      <circle cx={lx} cy={y} r={2.4} fill={farbe} stroke="none" />
      <circle cx={rx} cy={y} r={2.4} fill={farbe} stroke="none" />
    </g>
  )
}

function Pfeil({ x, y, richtung, staerke, farbe }: { x: number; y: number; richtung: 'auf' | 'ab'; staerke: number; farbe: string }) {
  if (staerke < 0.05) return null
  const s = richtung === 'ab' ? 1 : -1
  return (
    <path d={`M ${x - 7} ${y - 4 * s} L ${x} ${y + 4 * s} L ${x + 7} ${y - 4 * s}`} fill="none" stroke={farbe} strokeWidth={2.2}
      strokeLinecap="round" strokeLinejoin="round" opacity={0.25 + 0.75 * clamp(staerke)} />
  )
}

export const HerzSchema = memo(function HerzSchema({ z, t, className }: { z: Zyklus; t: number; className?: string }) {
  const x = falte(z, t)
  const v = volumen(z, x)
  const k = clamp((v - z.esv) / (120 - z.esv), 0, 1.05)       // Füllgrad der Kammern
  const vf = vorhofFuellung(z, x)                               // Füllgrad der Vorhöfe
  const er = erregung(z, x)
  const vp = 214 + 16 * (1 - clamp((v - z.esv) / Math.max(1, z.edv - z.esv)))  // Ventilebene senkt sich in der Austreibung
  const mitral = oeffnung(x, z.mitralOeffnung, z.mitralSchluss, z.rr)
  const aorta = oeffnung(x, z.aortenOeffnung, z.aortenSchluss, z.rr)
  const q = fluss(z, x)
  const ein = clamp(q / 450), aus = clamp(-q / 450)
  const myo = '#2b2b31'
  const myoRand = 'rgba(255,255,255,0.10)'
  const akz = 'var(--color-accent)'

  // Vorhöfe
  const vh = 52 + 9 * vf
  const vTop = 64 - 4 * vf
  const vorhof = (cx: number, farbe: string) => (
    <g>
      <rect x={cx - vh - 7} y={vTop - 7} width={2 * (vh + 7)} height={vp - vTop + 3} rx={34} fill={myo} stroke={myoRand} />
      <rect x={cx - vh - 7} y={vTop - 7} width={2 * (vh + 7)} height={vp - vTop + 3} rx={34} fill={akz} opacity={0.32 * er.vorhof} />
      <rect x={cx - vh} y={vTop} width={2 * vh} height={vp - vTop - 6} rx={28} fill={farbe} opacity={0.8} />
    </g>
  )

  // Kammern: Außenkontur und Höhlen werden mit dem Füllgrad breiter
  const apexY = 448 - 18 * (1 - k)
  const ausLinks = 34 + 18 * (1 - k), ausRechts = 386 - 20 * (1 - k)
  const aussen = `M ${ausLinks} ${vp + 4} L ${ausRechts} ${vp + 4} C ${ausRechts + 6} ${vp + 120}, ${336} ${apexY - 20}, ${290} ${apexY} C ${236} ${apexY + 8}, ${ausLinks - 6} ${vp + 150}, ${ausLinks} ${vp + 4} Z`
  const lvB = 40 + 48 * k
  const lvCx = 300
  const lvBoden = 418 - 40 * (1 - k)
  const lv = `M ${214} ${vp + 12} L ${lvCx + lvB} ${vp + 12} C ${lvCx + lvB + 4} ${vp + 110}, ${lvCx + 30} ${lvBoden - 10}, ${lvCx - 8} ${lvBoden} C ${236} ${lvBoden - 30}, ${214} ${vp + 120}, ${214} ${vp + 12} Z`
  const rvBoden = 376 - 40 * (1 - k)
  const rvL = 54 + 30 * (1 - k)
  const rv = `M ${rvL} ${vp + 12} L ${202} ${vp + 12} C ${203} ${vp + 90}, ${200} ${rvBoden - 30}, ${190} ${rvBoden} C ${140} ${rvBoden - 10}, ${rvL - 2} ${vp + 110}, ${rvL} ${vp + 12} Z`

  return (
    <svg viewBox="0 0 420 470" className={className} role="img" aria-label="Schematisches Herz mit Vorhöfen, Kammern und Klappen">
      {/* große Gefäße */}
      <g>
        <rect x={180} y={18} width={28} height={vp - 18} fill={O2_ARM} opacity={0.55} />
        <rect x={212} y={10} width={30} height={vp - 10} fill={O2_REICH} opacity={0.55} />
        <rect x={84} y={14} width={30} height={60} rx={4} fill={O2_ARM} opacity={0.55} />
        <rect x={368} y={92} width={40} height={14} rx={4} fill={O2_REICH} opacity={0.55} />
        <rect x={368} y={124} width={40} height={14} rx={4} fill={O2_REICH} opacity={0.55} />
      </g>
      {vorhof(112, O2_ARM)}
      {vorhof(308, O2_REICH)}

      {/* Kammern */}
      <path d={aussen} fill={myo} stroke={myoRand} />
      <path d={aussen} fill={akz} opacity={0.3 * er.kammer} />
      <path d={rv} fill={O2_ARM} opacity={0.8} />
      <path d={lv} fill={O2_REICH} opacity={0.8} />

      {/* Ventilebene */}
      <line x1={40} x2={380} y1={vp} y2={vp} stroke="rgba(255,255,255,0.16)" strokeDasharray="2 5" />

      {/* Klappen: Segelklappen öffnen nach unten, Taschenklappen nach oben */}
      <Segel cx={112} y={vp} breite={74} a={mitral} nachUnten farbe="#ededee" />
      <Segel cx={308} y={vp} breite={74} a={mitral} nachUnten farbe="#ededee" />
      <Segel cx={194} y={vp} breite={28} a={aorta} nachUnten={false} farbe="#ededee" />
      <Segel cx={227} y={vp} breite={30} a={aorta} nachUnten={false} farbe="#ededee" />

      {/* Strömung */}
      <Pfeil x={112} y={vp + 38} richtung="ab" staerke={ein * mitral} farbe="#ededee" />
      <Pfeil x={308} y={vp + 38} richtung="ab" staerke={ein * mitral} farbe="#ededee" />
      <Pfeil x={194} y={vp - 34} richtung="auf" staerke={aus * aorta} farbe="#ededee" />
      <Pfeil x={227} y={vp - 34} richtung="auf" staerke={aus * aorta} farbe="#ededee" />

      {/* Beschriftung */}
      <g fontSize={11} fill="rgba(237,237,238,0.85)" fontFamily="var(--font-sans)">
        <text x={112} y={vTop + 34} textAnchor="middle">RA</text>
        <text x={308} y={vTop + 34} textAnchor="middle">LA</text>
        <text x={128} y={vp + 84} textAnchor="middle">RV</text>
        <text x={300} y={vp + 96} textAnchor="middle">LV</text>
      </g>
      <g fontSize={9.5} fill="rgba(139,139,146,1)" fontFamily="var(--font-sans)">
        <text x={227} y={8} textAnchor="middle" dy={-1}>Aorta</text>
        <text x={168} y={30} textAnchor="end">Truncus pulm.</text>
        <text x={80} y={24} textAnchor="end">Hohlvene</text>
        <text x={412} y={84} textAnchor="end">Lungenvenen</text>
      </g>
    </svg>
  )
})
