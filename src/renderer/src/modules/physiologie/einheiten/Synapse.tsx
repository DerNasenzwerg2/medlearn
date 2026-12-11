// Einheit „Synaptische Übertragung“ (kompakt): motorische Endplatte mit Acetylcholin.
import { SYNAPSE } from '../../../content/physiologie'
import { smooth } from '../parts'
import type { Wiedergabe } from '../player'
import { AnimEinheit } from './rahmen'

const AKZ = 'var(--color-accent)'
const VESIKEL: [number, number][] = [[230, 150], [270, 172], [310, 148], [350, 170], [250, 208], [330, 206], [290, 214]]
const FUSION = [2, 3, 6] // diese Vesikel verschmelzen
const REZEPTOREN = [200, 250, 300, 350, 400]

function Szene({ w }: { w: Wiedergabe }) {
  const { i, u, t } = w
  const ap = i === 0 ? u : i > 0 ? 1 : 0
  const ca = i === 1 ? u : i > 1 && i < 4 ? 1 : 0
  const fus = i === 2 ? smooth(u) : i > 2 ? 1 : 0
  const ach = i === 2 ? smooth(Math.max(0, u - 0.4) / 0.6) * 0.3 : i === 3 ? 0.3 + 0.7 * smooth(u) : i === 4 ? 1 : 0
  const gebunden = i === 3 ? smooth(Math.max(0, u - 0.4) / 0.6) : i === 4 ? 1 - smooth(u * 1.4) : 0
  const spalt = i === 4 ? smooth(u) : 0
  const post = i === 3 ? smooth(Math.max(0, u - 0.5) / 0.5) : i === 4 ? 1 - smooth(u) : 0
  return (
    <svg viewBox="0 0 600 420" className="mx-auto block w-full max-w-[720px]" role="img" aria-label="Chemische Synapse an der motorischen Endplatte">
      {/* Axon und Endigung */}
      <path d="M 270 0 L 270 60 C 270 80, 170 90, 170 150 C 170 230, 200 262, 300 262 C 400 262, 430 230, 430 150 C 430 90, 330 80, 330 60 L 330 0 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.25)" />
      <rect x={278} y={0} width={44} height={70} fill={AKZ} opacity={0.35 * Math.sin(Math.PI * Math.min(1, ap))} />
      {i === 0 && <circle cx={300} cy={10 + 60 * u} r={9} fill={AKZ} />}
      <path d="M 180 230 C 210 262, 390 262, 420 230" fill="none" stroke={AKZ} strokeWidth={3} opacity={ap >= 1 && i < 4 ? 0.6 : 0} />
      <text x={440} y={40} fontSize={11} fill="var(--color-muted)">präsynaptische Endigung</text>

      {/* Ca²⁺-Kanäle */}
      {[205, 395].map((x) => (
        <g key={x}>
          <rect x={x - 8} y={244} width={16} height={22} rx={4} fill="rgba(237,237,238,0.5)" />
          {ca > 0 && Array.from({ length: 3 }, (_, j) => {
            const ph = (t * 1.3 + j / 3) % 1
            return <text key={j} x={x + (x < 300 ? 10 : -10) * ph} y={300 - 90 * ph} textAnchor="middle" fontSize={9.5} fill={AKZ} opacity={ca * (1 - ph)}>Ca²⁺</text>
          })}
        </g>
      ))}

      {/* Vesikel */}
      {VESIKEL.map(([x, y], k) => {
        const f = FUSION.includes(k) ? fus : 0
        const yy = y + (254 - y) * f
        return (
          <g key={k} opacity={1 - f * 0.85}>
            <circle cx={x} cy={yy} r={15} fill="none" stroke="rgba(237,237,238,0.6)" />
            {[[-5, -4], [4, -5], [0, 5], [6, 4]].map(([dx, dy], j) => <circle key={j} cx={x + dx} cy={yy + dy} r={2.2} fill={AKZ} opacity={1 - f} />)}
          </g>
        )
      })}

      {/* Spalt */}
      <text x={448} y={286} fontSize={10} fill="var(--color-faint)">synaptischer Spalt</text>

      {/* ACh im Spalt */}
      {Array.from({ length: 16 }, (_, k) => {
        const x0 = 230 + (k % 8) * 20
        const ziel = REZEPTOREN[k % REZEPTOREN.length]
        const x = x0 + (ziel - x0) * gebunden
        const y = 270 + 40 * ach * ((k * 37) % 10) / 10 + (312 - 270 - 40 * ach * ((k * 37) % 10) / 10) * gebunden
        const geteilt = spalt
        if (ach <= 0) return null
        return (
          <g key={k} opacity={Math.min(1, ach * 1.5) * (1 - geteilt * 0.3)}>
            <circle cx={x - geteilt * 4} cy={y} r={3} fill={AKZ} />
            {geteilt > 0 && <circle cx={x + geteilt * 5} cy={y - geteilt * 30 * (k % 2)} r={2.2} fill="#ededee" opacity={geteilt} />}
          </g>
        )
      })}

      {/* Postsynapse */}
      <rect x={110} y={318} width={380} height={70} rx={10} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.25)" />
      <rect x={110} y={318} width={380} height={70} rx={10} fill={AKZ} opacity={0.25 * post} />
      {REZEPTOREN.map((x) => (
        <g key={x}>
          <path d={`M ${x - 10} 318 L ${x - 10} 306 M ${x + 10} 318 L ${x + 10} 306`} stroke="rgba(237,237,238,0.6)" strokeWidth={4} strokeLinecap="round" />
          {post > 0 && <text x={x} y={340 + 30 * ((t * 1.5 + x / 100) % 1)} textAnchor="middle" fontSize={9} fill={AKZ} opacity={post}>Na⁺</text>}
        </g>
      ))}
      <text x={120} y={406} fontSize={11} fill="var(--color-muted)">Muskelfaser · Endplatte mit ACh-Rezeptoren</text>
      {i === 4 && <text x={480} y={300} textAnchor="end" fontSize={10.5} fill="#ededee" opacity={spalt}>Acetylcholinesterase spaltet → Cholin zurück</text>}
      <g fontSize={10} fill="var(--color-faint)">
        <circle cx={460} cy={120} r={3} fill={AKZ} /><text x={470} y={124}>Acetylcholin</text>
        <circle cx={460} cy={140} r={8} fill="none" stroke="rgba(237,237,238,0.6)" /><text x={472} y={144}>Vesikel</text>
      </g>
    </svg>
  )
}

export default function Synapse() {
  return <AnimEinheit einheit={SYNAPSE} titel="Chemische Synapse · motorische Endplatte" szene={(w) => <Szene w={w} />} />
}
