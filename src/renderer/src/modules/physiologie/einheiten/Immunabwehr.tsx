// Einheit „Immunreaktion“ (kompakt): angeborene und erworbene Abwehr gegen eindringende Bakterien.
import { IMMUNABWEHR } from '../../../content/physiologie'
import { smooth } from '../parts'
import type { Wiedergabe } from '../player'
import { AnimEinheit, Feld } from './rahmen'

const AKZ = 'var(--color-accent)'
const BAKT: [number, number][] = [[150, 120], [190, 150], [130, 170], [210, 110], [175, 195]]

function Zelle({ x, y, r, label, farbe = 'rgba(237,237,238,0.6)', fill = 'rgba(255,255,255,0.05)' }: { x: number; y: number; r: number; label: string; farbe?: string; fill?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={farbe} strokeWidth={1.4} />
      <text x={x} y={y + r + 13} textAnchor="middle" fontSize={10} fill="var(--color-muted)">{label}</text>
    </g>
  )
}

function Antikoerper({ x, y, o }: { x: number; y: number; o: number }) {
  return <path d={`M ${x} ${y + 7} L ${x} ${y} L ${x - 5} ${y - 6} M ${x} ${y} L ${x + 5} ${y - 6}`} stroke={AKZ} strokeWidth={1.8} fill="none" opacity={o} strokeLinecap="round" />
}

function Szene({ w }: { w: Wiedergabe }) {
  const { i, u } = w
  const s = smooth(u)
  const bakt = i === 0 ? s : 1
  const gefressen = i === 1 ? Math.floor(s * 2) : i > 1 ? 2 : 0
  const dzX = i === 2 ? 200 + 240 * s : i > 2 ? 440 : 200
  const plasma = i >= 3 ? (i === 3 ? s : 1) : 0
  const ak = i === 4 ? s : i > 4 ? 1 : 0
  return (
    <svg viewBox="0 0 620 330" className="mx-auto block w-full max-w-[760px]" role="img" aria-label="Immunreaktion schematisch">
      {/* Haut */}
      <rect x={20} y={40} width={300} height={16} fill="rgba(237,237,238,0.25)" />
      <rect x={150} y={38} width={30} height={20} fill="#000" />
      <text x={24} y={30} fontSize={10.5} fill="var(--color-muted)">Haut mit Wunde</text>
      <rect x={20} y={60} width={300} height={250} rx={14} fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.1)" />
      <text x={30} y={300} fontSize={10.5} fill="var(--color-faint)">Gewebe</text>
      {/* Lymphknoten */}
      <ellipse cx={500} cy={170} rx={100} ry={120} fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.14)" />
      <text x={500} y={66} textAnchor="middle" fontSize={10.5} fill="var(--color-faint)">Lymphknoten</text>
      {/* Bakterien */}
      {BAKT.map(([x, y], k) => {
        const weg = k < gefressen || (ak > 0.7 && k >= 2)
        const yy = 40 + (y - 40) * bakt
        return weg ? null : (
          <g key={k}>
            <rect x={x - 9} y={yy - 4} width={18} height={8} rx={4} fill="#c9a37a" opacity={0.85} />
            {ak > 0 && k >= 2 && <Antikoerper x={x + 12} y={yy - 2} o={ak} />}
          </g>
        )
      })}
      {/* Fresszelle */}
      {i >= 1 && <Zelle x={110} y={230} r={26} label="Fresszelle" farbe={i === 1 ? AKZ : undefined} />}
      {i === 1 && <text x={110} y={234} textAnchor="middle" fontSize={9} fill={AKZ}>Phagozytose</text>}
      {/* dendritische Zelle */}
      {i >= 2 && <g><Zelle x={dzX} y={200} r={16} label="dendritische Zelle" farbe={i === 2 ? AKZ : undefined} /><rect x={dzX - 6} y={196} width={12} height={6} rx={3} fill="#c9a37a" /></g>}
      {/* T-Helfer, B-Zelle, Plasmazelle, Gedächtnis */}
      {i >= 2 && <Zelle x={470} y={130} r={18} label="T-Helferzelle" farbe={i === 3 ? AKZ : undefined} />}
      {i >= 3 && <Zelle x={540} y={190} r={18 + 6 * plasma} label={plasma > 0.6 ? 'Plasmazelle' : 'B-Zelle'} farbe={i === 3 || i === 4 ? AKZ : undefined} />}
      {i >= 3 && <Zelle x={545} y={272} r={13} label="zytotox. T-Zelle" />}
      {i === 5 && <Zelle x={445} y={276} r={13} label="Gedächtniszelle" farbe={AKZ} fill="rgba(94,234,212,0.12)" />}
      {/* Antikörper wandern ins Gewebe */}
      {ak > 0 && Array.from({ length: 6 }, (_, k) => <Antikoerper key={k} x={520 - (520 - 220) * ((ak + k / 6) % 1)} y={190 - k * 12 * ((ak + k / 6) % 1)} o={0.8} />)}
    </svg>
  )
}

export default function Immunabwehr() {
  return (
    <AnimEinheit einheit={IMMUNABWEHR} titel="Abwehr einer bakteriellen Wundinfektion"
      szene={(w) => <Szene w={w} />}
      seite={(w) => (
        <Feld titel="Welcher Teil arbeitet?">
          {[['Angeborene Abwehr', 'sofort · unspezifisch', [0, 1]], ['Erworbene Abwehr', 'nach Tagen · spezifisch', [2, 3, 4, 5]]].map(([t, s, ph]) => {
            const an = (ph as number[]).includes(w.i)
            return (
              <div key={t as string} className={`mb-2 rounded-xl px-3.5 py-2.5 transition-colors hairline ${an ? 'border-accent/50 bg-accent-dim' : ''}`}>
                <div className="text-[13px] text-fg">{t as string}</div>
                <div className="text-[11.5px] text-muted">{s as string}</div>
              </div>
            )
          })}
          <p className="mt-2 text-[11.5px] leading-relaxed text-faint">Zeitlich stark gerafft: Die spezifische Antwort braucht beim Erstkontakt mehrere Tage.</p>
        </Feld>
      )} />
  )
}
