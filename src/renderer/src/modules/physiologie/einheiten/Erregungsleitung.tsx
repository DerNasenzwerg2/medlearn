// Einheit „Erregungsleitung“: Erregung wandert vom Sinusknoten zu den Purkinje-Fasern; EKG-Ausschnitt synchron.
import { useMemo, useState } from 'react'
import { Segmented, cx } from '../../../design/ui'
import { EIGENFREQUENZEN, ERREGUNGSLEITUNG } from '../../../content/physiologie'
import { createEcg } from '../../notfall/ecg/engine'
import { EcgStrip } from '../../notfall/ecg/EcgStrip'
import { smooth, useBreite } from '../parts'
import type { Wiedergabe } from '../player'
import { AnimEinheit, Feld } from './rahmen'
import { d, pfad, punktBei, type P } from './geo'

const AKZ = 'var(--color-accent)'
const SA: P = [118, 64]
const AV: P = [196, 214]
const HIS: P[] = [AV, [204, 246]]
const TAW_L: P[] = [[204, 246], [214, 300], [236, 368], [270, 410]]
const TAW_R: P[] = [[204, 246], [198, 300], [184, 360], [160, 390]]
const PUR_L: P[][] = [[[270, 410], [320, 404], [356, 360], [372, 290]], [[236, 368], [290, 330], [330, 290]], [[270, 410], [300, 380], [322, 340]]]
const PUR_R: P[][] = [[[160, 390], [104, 372], [70, 320], [60, 262]], [[184, 360], [130, 330], [96, 290]]]
const VORHOF_WEG: P[][] = [[SA, [80, 120], [92, 180]], [SA, [160, 120], AV], [SA, [210, 80], [270, 90], [330, 120], [350, 180]]]

/** EKG-Abschnitt (s, relativ zum P-Beginn) je Phase */
const EKG_ABSCHNITT: ([number, number] | null)[] = [null, [0, 0.1], [0.1, 0.13], [0.13, 0.145], [0.145, 0.16], [0.16, 0.25], [0.25, 0.56]]

function Szene({ w }: { w: Wiedergabe }) {
  const { i, u } = w
  const fertig = (k: number): number => (i > k ? 1 : i === k ? u : 0)
  const vorhof = i === 1 ? smooth(u * 1.2) : i > 1 && i < 6 ? 1 - smooth((i - 1 + u) / 3) * 0.7 : 0
  const kammer = i === 5 ? smooth(u * 1.3) : i === 6 ? 1 - smooth(u) : 0
  const sa = i === 0 ? 0.3 + 0.7 * smooth(u) : i === 6 ? 0.25 * smooth(u) : 0.3
  const linie = (pts: P[], f: number, breit = 2.4) => {
    const p = pfad(pts)
    const ende = punktBei(p, f)
    const teil: P[] = [pts[0]]
    for (let k = 1; k < pts.length; k++) { if (p.laengen[k] / p.gesamt <= f) teil.push(pts[k]); else break }
    teil.push(ende)
    return (
      <g>
        <path d={d(pts)} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={breit} strokeLinecap="round" strokeLinejoin="round" />
        {f > 0 && <path d={d(teil)} fill="none" stroke={AKZ} strokeWidth={breit} strokeLinecap="round" strokeLinejoin="round" opacity={kammer > 0 && i === 6 ? 1 - u * 0.7 : 1} />}
        {f > 0 && f < 1 && <circle cx={ende[0]} cy={ende[1]} r={5} fill={AKZ} opacity={0.9} />}
      </g>
    )
  }
  const purkF = fertig(5)
  return (
    <svg viewBox="0 0 500 450" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="Erregungsleitungssystem des Herzens">
      {/* Herzschema */}
      <rect x={40} y={36} width={150} height={170} rx={40} fill="#1d1d22" stroke="rgba(255,255,255,0.1)" />
      <rect x={232} y={36} width={150} height={170} rx={40} fill="#1d1d22" stroke="rgba(255,255,255,0.1)" />
      <rect x={40} y={36} width={150} height={170} rx={40} fill={AKZ} opacity={0.32 * vorhof} />
      <rect x={232} y={36} width={150} height={170} rx={40} fill={AKZ} opacity={0.32 * vorhof} />
      <path d="M 34 222 L 392 222 C 398 330, 336 420, 280 440 C 220 452, 30 380, 34 222 Z" fill="#1d1d22" stroke="rgba(255,255,255,0.1)" />
      <path d="M 34 222 L 392 222 C 398 330, 336 420, 280 440 C 220 452, 30 380, 34 222 Z" fill={AKZ} opacity={0.3 * kammer} />
      <line x1={30} x2={396} y1={214} y2={214} stroke="rgba(255,255,255,0.22)" strokeWidth={4} />
      <text x={402} y={212} fontSize={9.5} fill="var(--color-faint)">Herzskelett</text>
      <text x={402} y={224} fontSize={9.5} fill="var(--color-faint)">(isoliert elektrisch)</text>

      {/* Vorhofausbreitung */}
      {VORHOF_WEG.map((pts, k) => <g key={k} opacity={i >= 1 ? 1 : 0}>{linie(pts, fertig(1), 1.4)}</g>)}
      {/* Leitungssystem */}
      {linie(HIS, fertig(3), 3.4)}
      {linie(TAW_L, fertig(4), 3)}
      {linie(TAW_R, fertig(4), 3)}
      {[...PUR_L, ...PUR_R].map((pts, k) => <g key={k}>{linie(pts, purkF, 1.8)}</g>)}

      {/* Knoten */}
      <circle cx={SA[0]} cy={SA[1]} r={11} fill={AKZ} opacity={sa} />
      <circle cx={SA[0]} cy={SA[1]} r={11} fill="none" stroke={AKZ} strokeWidth={1.5} />
      <circle cx={AV[0]} cy={AV[1]} r={9} fill={AKZ} opacity={i === 2 ? 0.25 + 0.6 * Math.abs(Math.sin(u * Math.PI * 3)) : i > 2 && i < 6 ? 0.5 : 0.15} />
      <circle cx={AV[0]} cy={AV[1]} r={9} fill="none" stroke={AKZ} strokeWidth={1.5} />

      <g fontSize={11} fill="var(--color-fg)">
        <text x={SA[0] + 16} y={SA[1] - 8}>Sinusknoten</text>
        <text x={AV[0] + 16} y={AV[1] - 10}>AV-Knoten</text>
        <text x={214} y={262} fill="var(--color-muted)">His-Bündel</text>
        <text x={244} y={322} fill="var(--color-muted)">li. Tawara-Schenkel</text>
        <text x={110} y={300} fill="var(--color-muted)" textAnchor="middle">re. Schenkel</text>
        <text x={330} y={432} fill="var(--color-muted)">Purkinje-Fasern</text>
      </g>
      <g fontSize={10} fill="var(--color-faint)">
        <text x={70} y={196} textAnchor="start">re. Vorhof</text>
        <text x={307} y={196} textAnchor="middle">li. Vorhof</text>
      </g>
    </svg>
  )
}

function EkgAusschnitt({ i, u }: { i: number; u: number }) {
  const [ref, w] = useBreite<HTMLDivElement>()
  const daten = useMemo(() => {
    const m = createEcg({ id: 'sinus', hr: 72, seed: 4 })
    const b = m.beats(3, 30)[2]
    const p0 = (b.pOn ?? b.on - 0.16) - 0.05
    return { m, p0 }
  }, [])
  const H = 120
  const T = 0.7
  const X = (s: number): number => ((s + 0.05) / T) * w
  const pts: string[] = []
  if (w > 0) for (let k = 0; k <= 280; k++) { const s = (k / 280) * T; pts.push(`${k ? 'L' : 'M'}${((s / T) * w).toFixed(1)} ${(H * 0.7 - daten.m.valueAt(daten.p0 + s) * 44).toFixed(1)}`) }
  const ab = EKG_ABSCHNITT[i]
  return (
    <div ref={ref} className="overflow-hidden rounded-xl bg-ink hairline">
      {w > 0 && (
        <svg width={w} height={H}>
          {ab && <rect x={X(ab[0])} width={Math.max(2, X(ab[1]) - X(ab[0]))} y={0} height={H} fill="rgba(94,234,212,0.12)" />}
          {ab && <line x1={X(ab[0] + (ab[1] - ab[0]) * u)} x2={X(ab[0] + (ab[1] - ab[0]) * u)} y1={0} y2={H} stroke={AKZ} strokeWidth={1} />}
          <path d={pts.join('')} fill="none" stroke="#3ff08f" strokeWidth={1.5} />
          <g fontSize={10} fill="var(--color-muted)">
            <text x={X(0.05)} y={H * 0.7 - 16} textAnchor="middle">P</text>
            <text x={X(0.13)} y={H * 0.7 + 14} textAnchor="middle">PQ</text>
            <text x={X(0.196)} y={12} textAnchor="middle">QRS</text>
            <text x={X(0.43)} y={H * 0.7 - 22} textAnchor="middle">T</text>
          </g>
        </svg>
      )}
    </div>
  )
}

type Fall = 'normal' | 'sinus-aus' | 'av-block'

function Hierarchie() {
  const [fall, setFall] = useState<Fall>('normal')
  const [ref, w] = useBreite<HTMLDivElement>()
  const aktiv = fall === 'normal' ? 0 : fall === 'sinus-aus' ? 1 : 2
  const spec = useMemo(() => (fall === 'av-block' ? { id: 'avb3' as const, hr: 36, seed: 5 } : { id: 'sinus' as const, hr: 72, seed: 5 }), [fall])
  return (
    <Feld titel="Schrittmacher-Hierarchie">
      <Segmented size="sm" value={fall} onChange={setFall} options={[{ value: 'normal', label: 'Normal' }, { value: 'sinus-aus', label: 'Sinusknoten fällt aus' }, { value: 'av-block', label: 'AV-Block III°' }]} />
      <div className="mt-4 space-y-2.5">
        {EIGENFREQUENZEN.map((e, k) => (
          <div key={e.zentrum} className={cx('rounded-xl px-3.5 py-2.5 transition-colors hairline', k === aktiv ? 'border-accent/50 bg-accent-dim' : (k < aktiv ? 'opacity-40' : ''))}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[12.5px] text-fg">{e.zentrum}</span>
              <span className="num text-[13px] text-fg">{e.frequenz}<span className="text-[10.5px] text-muted"> /min</span></span>
            </div>
            <div className="text-[11px] text-faint">{e.rang}{k === aktiv ? ' · gibt jetzt den Takt vor' : k < aktiv ? ' · ausgefallen bzw. nicht übergeleitet' : ''}</div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-muted">
        {fall === 'normal' && 'Der Sinusknoten ist am schnellsten und erregt die tieferen Zentren, bevor diese ihre eigene Schwelle erreichen.'}
        {fall === 'sinus-aus' && 'Bleibt der Sinusknoten stumm, springt meist der AV-Knoten als Ersatzzentrum ein – langsamer, oft ohne vorausgehende P-Welle, mit schmalem QRS-Komplex.'}
        {fall === 'av-block' && 'Erreicht keine Vorhoferregung die Kammern, schlagen Vorhöfe und Kammern unabhängig: P-Wellen im Sinustakt, langsame, breite Kammerkomplexe (Kammerersatzrhythmus).'}
      </p>
      {fall !== 'sinus-aus' && (
        <div ref={ref} className="mt-3 overflow-hidden rounded-xl bg-black hairline">
          {w > 0 && <EcgStrip rhythm={spec} width={w - 2} height={96} mode="static" seconds={6} grid={false} footer={false} label="II · simuliert" />}
        </div>
      )}
    </Feld>
  )
}

export default function Erregungsleitung() {
  return (
    <AnimEinheit einheit={ERREGUNGSLEITUNG} titel="Erregungsbildungs- und Leitungssystem"
      szene={(w) => <Szene w={w} />}
      seite={(w) => (
        <>
          <Feld titel="Im EKG">
            <EkgAusschnitt i={w.i} u={w.u} />
            <p className="mt-2.5 text-[12px] leading-relaxed text-muted">
              {w.i === 0 ? 'Die Erregung des Sinusknotens selbst ist im Oberflächen-EKG nicht sichtbar.'
                : w.i >= 2 && w.i <= 4 ? 'AV-Knoten, His-Bündel und Schenkel liegen zeitlich in der PQ-Strecke – zu klein, um im EKG eigene Zacken zu erzeugen.'
                  : w.i === 5 ? 'Die schnelle Ausbreitung im Kammermyokard erzeugt den schmalen QRS-Komplex.'
                    : w.i === 6 ? 'Die T-Welle zeigt die Erregungsrückbildung der Kammern.' : 'Die P-Welle entsteht durch die Erregung der Vorhöfe.'}
            </p>
          </Feld>
          <Hierarchie />
        </>
      )} />
  )
}
