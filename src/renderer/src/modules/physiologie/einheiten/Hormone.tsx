// Einheit „Hormonregulation“ (kompakt): Schilddrüsen-Regelkreis und Blutzuckerregulation – zwei Animationen.
import { BLUTZUCKER_PHASEN, HORMONE, SCHILDDRUESE_PHASEN } from '../../../content/physiologie'
import { Einheitsrahmen, smooth } from '../parts'
import type { Wiedergabe } from '../player'
import { AnimationsBlock, Feld } from './rahmen'

const AKZ = 'var(--color-accent)'

function Knoten({ x, y, titel, sub, aktiv }: { x: number; y: number; titel: string; sub: string; aktiv: boolean }) {
  return (
    <g>
      <rect x={x - 90} y={y - 26} width={180} height={52} rx={16} fill={aktiv ? 'rgba(94,234,212,0.12)' : 'rgba(255,255,255,0.04)'} stroke={aktiv ? AKZ : 'rgba(255,255,255,0.2)'} />
      <text x={x} y={y - 3} textAnchor="middle" fontSize={13} fill="var(--color-fg)">{titel}</text>
      <text x={x} y={y + 14} textAnchor="middle" fontSize={10} fill="var(--color-muted)">{sub}</text>
    </g>
  )
}

function Fluss({ x, y1, y2, label, an, t }: { x: number; y1: number; y2: number; label: string; an: number; t: number }) {
  return (
    <g>
      <line x1={x} x2={x} y1={y1} y2={y2} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} />
      <path d={`M ${x - 5} ${y2 - 8} L ${x} ${y2} L ${x + 5} ${y2 - 8}`} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} />
      <text x={x + 12} y={(y1 + y2) / 2 + 4} fontSize={11} fill={an > 0 ? AKZ : 'var(--color-muted)'}>{label} +</text>
      {an > 0 && [0, 1, 2].map((j) => { const ph = (t * 0.9 + j / 3) % 1; return <circle key={j} cx={x} cy={y1 + (y2 - y1) * ph} r={4} fill={AKZ} opacity={an * (1 - ph * 0.6)} /> })}
    </g>
  )
}

function Schilddruese({ w }: { w: Wiedergabe }) {
  const { i, t } = w
  const hemm = i === 4 ? smooth(w.u * 1.5) : 0
  return (
    <svg viewBox="0 0 520 420" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="Regelkreis Hypothalamus, Hypophyse, Schilddrüse">
      <Knoten x={220} y={40} titel="Hypothalamus" sub="misst den Hormonspiegel" aktiv={i === 0} />
      <Knoten x={220} y={150} titel="Hypophyse" sub="Vorderlappen" aktiv={i === 1} />
      <Knoten x={220} y={260} titel="Schilddrüse" sub="braucht Jod" aktiv={i === 2} />
      <Knoten x={220} y={370} titel="Zielzellen" sub="Stoffwechsel, Wärme, Wachstum" aktiv={i === 3} />
      <Fluss x={220} y1={66} y2={124} label="TRH" an={i === 0 ? 1 : 0} t={t} />
      <Fluss x={220} y1={176} y2={234} label="TSH" an={i === 1 ? 1 : 0} t={t} />
      <Fluss x={220} y1={286} y2={344} label="T₃/T₄" an={i === 2 || i === 3 ? 1 : 0} t={t} />
      {/* negative Rückkopplung */}
      <g opacity={0.35 + 0.65 * hemm}>
        <path d="M 310 260 C 400 260, 400 150, 318 150" fill="none" stroke={hemm > 0 ? 'var(--color-warn)' : 'rgba(255,255,255,0.3)'} strokeWidth={1.6} strokeDasharray="5 4" />
        <path d="M 310 260 C 470 260, 470 40, 318 40" fill="none" stroke={hemm > 0 ? 'var(--color-warn)' : 'rgba(255,255,255,0.3)'} strokeWidth={1.6} strokeDasharray="5 4" />
        <path d="M 326 144 L 318 150 L 326 156 M 326 34 L 318 40 L 326 46" fill="none" stroke={hemm > 0 ? 'var(--color-warn)' : 'rgba(255,255,255,0.4)'} strokeWidth={1.6} />
        <text x={330} y={140} fontSize={16} fill={hemm > 0 ? 'var(--color-warn)' : 'var(--color-muted)'}>−</text>
        <text x={330} y={30} fontSize={16} fill={hemm > 0 ? 'var(--color-warn)' : 'var(--color-muted)'}>−</text>
        <text x={500} y={290} textAnchor="end" fontSize={10.5} fill="var(--color-muted)">negative Rückkopplung</text>
      </g>
    </svg>
  )
}

/** Blutzucker (schematisch, ohne Skala): 0 = niedrig, 1 = hoch, Normbereich dazwischen */
function bz(i: number, u: number): number {
  if (i === 0) return 0.5 + 0.4 * smooth(u)
  if (i === 1) return 0.9 - 0.4 * smooth(u)
  if (i === 2) return 0.5 - 0.3 * smooth(u)
  return 0.2 + 0.3 * smooth(u)
}

function Blutzucker({ w }: { w: Wiedergabe }) {
  const { i, u, t } = w
  const wert = bz(i, u)
  const Y = (v: number): number => 230 - v * 160
  let kurve = ''
  const N = 4
  for (let k = 0; k <= 160; k++) {
    const x = k / 160 * N
    const ii = Math.min(N - 1, Math.floor(x)), uu = x - ii
    kurve += `${k ? 'L' : 'M'}${(40 + (k / 160) * 230).toFixed(1)} ${Y(bz(ii, uu)).toFixed(1)}`
  }
  const px = 40 + ((i + u) / N) * 230
  return (
    <svg viewBox="0 0 520 300" className="mx-auto block w-full max-w-[600px]" role="img" aria-label="Blutzuckerregulation durch Insulin und Glukagon">
      <rect x={40} y={Y(0.62)} width={230} height={Y(0.38) - Y(0.62)} fill="rgba(61,214,140,0.07)" />
      <text x={44} y={Y(0.62) - 4} fontSize={9.5} fill="var(--color-faint)">Normbereich</text>
      <path d={kurve} fill="none" stroke="#ededee" strokeWidth={1.8} />
      <circle cx={px} cy={Y(wert)} r={4.5} fill={AKZ} />
      <text x={40} y={270} fontSize={10.5} fill="var(--color-muted)">Blutzucker · schematischer Verlauf</text>

      {/* Pankreas mit A- und B-Zellen */}
      <rect x={310} y={40} width={190} height={92} rx={22} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)" />
      <text x={405} y={60} textAnchor="middle" fontSize={11.5} fill="var(--color-fg)">Langerhans-Inseln</text>
      <circle cx={360} cy={96} r={18} fill={i === 1 ? 'rgba(94,234,212,0.25)' : 'rgba(255,255,255,0.05)'} stroke="rgba(255,255,255,0.3)" />
      <text x={360} y={100} textAnchor="middle" fontSize={11} fill="var(--color-fg)">B</text>
      <circle cx={450} cy={96} r={18} fill={i === 3 ? 'rgba(245,165,36,0.25)' : 'rgba(255,255,255,0.05)'} stroke="rgba(255,255,255,0.3)" />
      <text x={450} y={100} textAnchor="middle" fontSize={11} fill="var(--color-fg)">A</text>
      {i === 1 && [0, 1, 2].map((j) => { const ph = (t + j / 3) % 1; return <text key={j} x={360} y={124 + ph * 90} textAnchor="middle" fontSize={10} fill={AKZ} opacity={1 - ph}>Insulin</text> })}
      {i === 3 && [0, 1, 2].map((j) => { const ph = (t + j / 3) % 1; return <text key={j} x={450} y={124 + ph * 90} textAnchor="middle" fontSize={10} fill="var(--color-warn)" opacity={1 - ph}>Glukagon</text> })}

      <rect x={310} y={220} width={88} height={52} rx={14} fill="rgba(255,255,255,0.04)" stroke={i === 1 ? AKZ : 'rgba(255,255,255,0.2)'} />
      <text x={354} y={242} textAnchor="middle" fontSize={11} fill="var(--color-fg)">Muskel, Fett</text>
      <text x={354} y={258} textAnchor="middle" fontSize={9.5} fill="var(--color-muted)">Glukoseaufnahme</text>
      <rect x={412} y={220} width={88} height={52} rx={14} fill="rgba(255,255,255,0.04)" stroke={i === 1 || i === 3 ? (i === 3 ? 'var(--color-warn)' : AKZ) : 'rgba(255,255,255,0.2)'} />
      <text x={456} y={242} textAnchor="middle" fontSize={11} fill="var(--color-fg)">Leber</text>
      <text x={456} y={258} textAnchor="middle" fontSize={9.5} fill="var(--color-muted)">{i === 3 ? 'Glykogen → Glukose' : 'Glukose → Glykogen'}</text>
    </svg>
  )
}

export default function Hormone() {
  return (
    <Einheitsrahmen einheit={HORMONE}>
      <AnimationsBlock phasen={SCHILDDRUESE_PHASEN} titel="Regelkreis Hypothalamus – Hypophyse – Schilddrüse" szene={(w) => <Schilddruese w={w} />}
        seite={() => (
          <Feld titel="Rückkopplung im Laborbefund">
            {[['Primäre Unterfunktion', 'z. B. Jodmangel, Hashimoto', 'T₃/T₄ ↓', 'TSH ↑'], ['Primäre Überfunktion', 'z. B. Morbus Basedow', 'T₃/T₄ ↑', 'TSH ↓']].map(([t, b, a, c]) => (
              <div key={t} className="border-b border-line py-2.5 last:border-0">
                <div className="text-[12.5px] text-fg">{t}</div>
                <div className="text-[11px] text-faint">{b}</div>
                <div className="num mt-1 flex gap-4 text-[13px] text-fg"><span>{a}</span><span className="text-accent">{c}</span></div>
              </div>
            ))}
            <p className="mt-2 text-[11.5px] leading-relaxed text-muted">Liegt die Störung in der Schilddrüse selbst, reagiert die Hypophyse gegenläufig – deshalb ist TSH ein empfindlicher Suchtest.</p>
          </Feld>
        )} />
      <AnimationsBlock className="mt-12" phasen={BLUTZUCKER_PHASEN} titel="Blutzucker · Insulin und Glukagon" tasten={false} szene={(w) => <Blutzucker w={w} />}
        seite={() => (
          <Feld titel="Gegenspieler">
            <div className="space-y-2.5 text-[12.5px]">
              <div><span className="text-accent">Insulin</span> <span className="text-muted">· B-Zellen · senkt den Blutzucker</span></div>
              <div><span className="text-warn">Glukagon</span> <span className="text-muted">· A-Zellen · hebt den Blutzucker</span></div>
              <div className="text-muted">Ebenfalls blutzuckersteigernd: Adrenalin, Cortisol, Wachstumshormon.</div>
            </div>
            <div className="mt-4 border-t border-line pt-3 text-[11.5px] text-faint">Nüchternblutzucker normal 70–99 mg/dl (≈ 3,9–5,5 mmol/l).</div>
          </Feld>
        )} />
    </Einheitsrahmen>
  )
}
