// Einheit „Niere“: Nephron mit Filtration, Rückresorption und Sekretion; Blutzucker- und ADH-Experiment.
import { useState } from 'react'
import { Segmented, cx } from '../../../design/ui'
import { NIERE } from '../../../content/physiologie'
import { O2_REICH } from '../parts'
import type { Wiedergabe } from '../player'
import { AnimEinheit, Feld } from './rahmen'
import { d, pfad, punktBei, type P } from './geo'

// Tubulusverlauf: Bowman-Kapsel → proximal (gewunden) → Henle ab/auf → distal → Sammelrohr
const PROX: P[] = [[150, 120], [200, 96], [230, 130], [262, 100], [292, 132], [318, 104], [330, 150]]
const HENLE_AB: P[] = [[330, 150], [330, 400]]
const HENLE_AUF: P[] = [[330, 400], [370, 420], [376, 400], [376, 190]]
const DIST: P[] = [[376, 190], [360, 150], [390, 120], [420, 150], [450, 120], [480, 140]]
const SAMMEL: P[] = [[480, 140], [520, 160], [520, 470]]
const ABSCHNITTE = [[[110, 120], [150, 120]] as P[], PROX, [...HENLE_AB, ...HENLE_AUF.slice(1)], DIST, DIST, SAMMEL]
const GANZ = pfad([[110, 120], ...PROX, ...HENLE_AB.slice(1), ...HENLE_AUF.slice(1), ...DIST.slice(1), ...SAMMEL.slice(1)])
const ANT = (() => { const l = (pts: P[]): number => pfad(pts).gesamt; const a = l([[110, 120], ...PROX]); const b = a + l(HENLE_AB) + l(HENLE_AUF); const c = b + l(DIST); return { prox: a / GANZ.gesamt, henle: b / GANZ.gesamt, dist: c / GANZ.gesamt } })()

type Teilchen = 'wasser' | 'na' | 'glukose'
interface Exp { bz: number; adh: 'hoch' | 'niedrig' }
const NIERENSCHWELLE = 180

/** Wird das Teilchen k bis zur Stelle s zurückresorbiert? Liefert Anteil der Strecke, an dem es den Tubulus verlässt (oder 1 = bleibt im Harn). */
function austritt(art: Teilchen, k: number, e: Exp): number {
  const r = ((k * 7919) % 100) / 100
  if (art === 'glukose') return e.bz > NIERENSCHWELLE && r < Math.min(0.8, (e.bz - NIERENSCHWELLE) / 150) ? 1 : ANT.prox * (0.3 + 0.6 * r)
  if (art === 'na') return r < 0.66 ? ANT.prox * (0.2 + 0.75 * r / 0.66) : r < 0.9 ? ANT.henle * (0.75 + 0.2 * r) : r < 0.98 ? ANT.dist * (0.85 + 0.1 * r) : 1
  // Wasser: 2/3 proximal, Teil im absteigenden Henle-Schenkel, Rest im Sammelrohr (ADH)
  if (r < 0.66) return ANT.prox * (0.2 + 0.75 * r / 0.66)
  if (r < 0.82) return ANT.prox + (ANT.henle - ANT.prox) * 0.45 * ((r - 0.66) / 0.16)
  if (e.adh === 'hoch') return r < 0.98 ? ANT.dist + (1 - ANT.dist) * 0.9 * ((r - 0.82) / 0.16) : 1
  return r < 0.88 ? ANT.dist + (1 - ANT.dist) * 0.9 * ((r - 0.82) / 0.06) : 1
}

const N = 42
const ARTEN: Teilchen[] = ['wasser', 'wasser', 'na', 'glukose']
const FARBE: Record<Teilchen, string> = { wasser: '#ededee', na: 'var(--color-accent)', glukose: '#f5a524' }

function Szene({ w, e }: { w: Wiedergabe; e: Exp }) {
  const { i, t } = w
  const hl = ABSCHNITTE[i]
  return (
    <svg viewBox="0 0 600 500" className="mx-auto block w-full max-w-[680px]" role="img" aria-label="Schema eines Nephrons">
      <rect x={0} y={0} width={600} height={250} fill="rgba(255,255,255,0.015)" />
      <rect x={0} y={250} width={600} height={250} fill="rgba(255,255,255,0.04)" />
      <text x={588} y={20} textAnchor="end" fontSize={10.5} fill="var(--color-faint)">Rinde</text>
      <text x={588} y={270} textAnchor="end" fontSize={10.5} fill="var(--color-faint)">Mark · hohe Salzkonzentration</text>

      {/* Glomerulus */}
      <circle cx={90} cy={120} r={46} fill="none" stroke="rgba(237,237,238,0.45)" strokeWidth={6} />
      {[[-14, -12], [8, -16], [16, 6], [-6, 14], [-18, 6], [2, 0]].map(([dx, dy], k) => (
        <circle key={k} cx={90 + dx} cy={120 + dy} r={11} fill="none" stroke={O2_REICH} strokeWidth={4} opacity={0.75} />
      ))}
      <path d="M 20 70 L 70 104 M 20 170 L 70 136" stroke={O2_REICH} strokeWidth={5} opacity={0.6} />
      <text x={90} y={186} textAnchor="middle" fontSize={10.5} fill="var(--color-muted)">Glomerulus</text>
      <text x={90} y={199} textAnchor="middle" fontSize={9.5} fill="var(--color-faint)">mit Bowman-Kapsel</text>

      {/* Tubulus */}
      <path d={d(GANZ.punkte)} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d(hl)} fill="none" stroke="var(--color-accent)" strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" opacity={0.16} />

      {/* Filtration: große Eiweiße bleiben */}
      {i === 0 && [0, 1, 2].map((k) => <circle key={k} cx={50 + k * 14} cy={110 + (k % 2) * 16} r={6} fill="none" stroke="#ededee" opacity={0.7} />)}
      {i === 0 && <text x={30} y={60} fontSize={9.5} fill="var(--color-faint)">Eiweiße, Blutzellen bleiben</text>}

      {/* Teilchen */}
      {Array.from({ length: N }, (_, k) => {
        const art = ARTEN[k % ARTEN.length]
        const s = ((k / N) + t * 0.06) % 1
        const raus = austritt(art, k, e)
        if (s > raus) {
          const ueber = (s - raus) * 6
          if (ueber > 1) return null
          const [x, y] = punktBei(GANZ, raus)
          return <circle key={k} cx={x + (x < 330 ? 0 : 0)} cy={y - 26 * ueber * (y < 250 ? 1 : 0) + (y >= 250 ? 0 : 0)} r={3} fill={FARBE[art]} opacity={1 - ueber} transform={y >= 250 ? `translate(${-26 * ueber} 0)` : undefined} />
        }
        const [x, y] = punktBei(GANZ, s)
        return <circle key={k} cx={x} cy={y} r={3} fill={FARBE[art]} />
      })}

      {/* Sekretion */}
      {i === 4 && ['H⁺', 'K⁺', 'Arzneimittel'].map((s, k) => {
        const ph = (t * 0.8 + k / 3) % 1
        const [x, y] = [400 + k * 30, 70 + ph * 50]
        return <text key={s} x={x} y={y} textAnchor="middle" fontSize={10} fill="var(--color-accent)" opacity={1 - ph}>{s} ↓</text>
      })}
      {i === 5 && <text x={540} y={300} fontSize={10.5} fill="var(--color-fg)">ADH {e.adh}</text>}
      {i === 3 && <text x={420} y={96} textAnchor="middle" fontSize={10.5} fill="var(--color-fg)">Aldosteron: Na⁺ ↑ K⁺ ↓</text>}

      <g fontSize={10.5} fill="var(--color-muted)">
        <text x={230} y={80} textAnchor="middle">proximaler Tubulus</text>
        <text x={300} y={440} textAnchor="end">Henle-Schleife</text>
        <text x={440} y={176}>distaler Tubulus</text>
        <text x={532} y={420}>Sammelrohr</text>
        <text x={520} y={492} textAnchor="middle" fill="var(--color-fg)">Endharn ↓</text>
      </g>
      <g fontSize={10} fill="var(--color-faint)">
        <circle cx={22} cy={230} r={3} fill={FARBE.wasser} /><text x={30} y={234}>Wasser</text>
        <circle cx={82} cy={230} r={3} fill={FARBE.na} /><text x={90} y={234}>Na⁺</text>
        <circle cx={130} cy={230} r={3} fill={FARBE.glukose} /><text x={138} y={234}>Glukose</text>
      </g>
    </svg>
  )
}

export default function Niere() {
  const [e, setE] = useState<Exp>({ bz: 100, adh: 'hoch' })
  const glukosurie = e.bz > NIERENSCHWELLE
  return (
    <AnimEinheit einheit={NIERE} titel="Nephron · Filtration, Rückresorption, Sekretion"
      szene={(w) => <Szene w={w} e={e} />}
      seite={() => (
        <>
          <Feld titel="Mengen pro Tag">
            {[{ l: 'Primärharn', v: 180, t: '≈ 180 l' }, { l: 'nach dem proximalen Tubulus', v: 60, t: '≈ 60 l' }, { l: 'Endharn', v: 1.5, t: '≈ 1,5 l' }].map((x) => (
              <div key={x.l} className="mb-3">
                <div className="mb-1 flex justify-between text-[12px] text-muted"><span>{x.l}</span><span className="num text-fg">{x.t}</span></div>
                <div className="h-1.5 rounded-full bg-line-strong"><div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(1.2, (x.v / 180) * 100)}%` }} /></div>
              </div>
            ))}
            <p className="text-[11.5px] text-faint">GFR ≈ 120 ml/min × 1440 min ≈ 170–180 l/Tag. Rund 99 % werden zurückgeholt.</p>
          </Feld>
          <Feld titel="Ausprobieren">
            <div className="flex items-baseline justify-between text-[12px] text-muted"><span>Blutzucker</span><span className="num text-fg">{e.bz} mg/dl</span></div>
            <input type="range" min={70} max={350} step={5} value={e.bz} onChange={(ev) => setE({ ...e, bz: Number(ev.target.value) })} aria-label="Blutzucker" className="no-drag mt-1 w-full accent-[var(--color-accent)]" />
            <p className={cx('mt-1 text-[12px]', glukosurie ? 'text-warn' : 'text-muted')}>
              {glukosurie ? 'Über der Nierenschwelle: Nicht alle Glukose wird zurückgeholt – Glukose im Urin (Glukosurie).' : 'Unter der Nierenschwelle (ca. 160–180 mg/dl): Glukose wird vollständig zurückgeholt.'}
            </p>
            <div className="mt-4 mb-2 text-[12px] text-muted">ADH</div>
            <Segmented size="sm" value={e.adh} onChange={(adh) => setE({ ...e, adh })} options={[{ value: 'hoch', label: 'viel ADH' }, { value: 'niedrig', label: 'wenig ADH' }]} />
            <p className="mt-2 text-[12px] text-muted">{e.adh === 'hoch' ? 'Viel Wasser wird im Sammelrohr zurückgeholt: wenig, konzentrierter Harn.' : 'Das Sammelrohr bleibt weitgehend wasserdicht: viel verdünnter Harn.'}</p>
          </Feld>
        </>
      )} />
  )
}
