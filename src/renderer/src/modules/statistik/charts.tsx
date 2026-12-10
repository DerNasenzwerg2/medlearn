import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { cx } from '../../design/ui'

export function useWidth<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T>(null)
  const [w, setW] = useState(0)
  useLayoutEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setW(Math.floor(e.contentRect.width)))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}

/** Schwebender Hinweis über einem Diagramm (Position in px relativ zum Container). */
export function Tip({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <div className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-raised px-2.5 py-1.5 text-[11.5px] text-fg shadow-lg hairline"
      style={{ left: x, top: y - 8 }}>{children}</div>
  )
}

export interface BarDatum { key: string; label: string; value: number; tip: ReactNode; highlight?: boolean }

/** Vertikale Balken mit Grundlinie, dezenten Rasterlinien und Hover-Hinweis. */
export function BarChart({ data, height = 200, unit, labelEvery = 1 }: { data: BarDatum[]; height?: number; unit: string; labelEvery?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<number | null>(null)
  const padL = 36, padB = 24, padT = 8
  const max = niceMax(Math.max(1, ...data.map((d) => d.value)))
  const innerW = Math.max(0, w - padL)
  const innerH = height - padB - padT
  const step = data.length ? innerW / data.length : 0
  const bw = Math.max(2, Math.min(28, step * 0.62))
  const ticks = [0, max / 2, max]
  return (
    <div ref={ref} className="relative" style={{ height }} onMouseLeave={() => setHover(null)}>
      {w > 0 && (
        <svg width={w} height={height} role="img" aria-label={`Balkendiagramm in ${unit}`}>
          {ticks.map((t) => {
            const y = padT + innerH - (t / max) * innerH
            return (
              <g key={t}>
                <line x1={padL} x2={w} y1={y} y2={y} stroke="var(--color-line)" />
                <text x={padL - 8} y={y + 3.5} textAnchor="end" className="num fill-[var(--color-faint)] text-[10px]">{fmtTick(t)}</text>
              </g>
            )
          })}
          {data.map((d, i) => {
            const h = (d.value / max) * innerH
            const x = padL + i * step + (step - bw) / 2
            return (
              <g key={d.key} onMouseEnter={() => setHover(i)}>
                <rect x={padL + i * step} y={padT} width={step} height={innerH} fill="transparent" />
                {d.value > 0 && (
                  <motion.path
                    d={roundedTop(x, padT + innerH, bw, h, Math.min(4, bw / 2))}
                    initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: 1, scaleY: 1 }}
                    transition={{ duration: 0.7, delay: i * 0.015, ease: [0.22, 1, 0.36, 1] }}
                    style={{ originY: 1, transformBox: 'fill-box' }}
                    fill="var(--color-accent)" fillOpacity={hover === i ? 1 : d.highlight ? 0.9 : 0.62} />
                )}
                {i % labelEvery === 0 && (
                  <text x={padL + i * step + step / 2} y={height - 6} textAnchor="middle" className={cx('num text-[10px]', d.highlight ? 'fill-[var(--color-fg)]' : 'fill-[var(--color-faint)]')}>{d.label}</text>
                )}
              </g>
            )
          })}
          <line x1={padL} x2={w} y1={padT + innerH} y2={padT + innerH} stroke="var(--color-line-strong)" />
        </svg>
      )}
      {hover !== null && data[hover] && (
        <Tip x={padL + hover * step + step / 2} y={padT + innerH - (data[hover].value / max) * innerH}>{data[hover].tip}</Tip>
      )}
    </div>
  )
}

export interface LinePoint { key: string; label: string; value: number | null; tip: ReactNode }

/** Linie 0–100 % mit Lücken bei fehlenden Werten, Markern und Fadenkreuz-Hinweis. */
export function PercentLine({ data, height = 200 }: { data: LinePoint[]; height?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<number | null>(null)
  const padL = 36, padR = 10, padB = 24, padT = 10
  const innerW = Math.max(0, w - padL - padR)
  const innerH = height - padB - padT
  const x = (i: number): number => padL + (data.length <= 1 ? innerW / 2 : (i / (data.length - 1)) * innerW)
  const y = (v: number): number => padT + innerH - v * innerH
  const segs: string[] = []
  let cur = ''
  data.forEach((d, i) => {
    if (d.value === null) { if (cur) segs.push(cur); cur = ''; return }
    cur += `${cur ? 'L' : 'M'}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`
  })
  if (cur) segs.push(cur)
  return (
    <div ref={ref} className="relative" style={{ height }} onMouseLeave={() => setHover(null)}>
      {w > 0 && (
        <svg width={w} height={height} role="img" aria-label="Trefferquote im Zeitverlauf">
          {[0, 0.5, 0.75, 1].map((t) => (
            <g key={t}>
              <line x1={padL} x2={w - padR} y1={y(t)} y2={y(t)} stroke={t === 0 ? 'var(--color-line-strong)' : 'var(--color-line)'} strokeDasharray={t === 0 ? undefined : '2 4'} />
              <text x={padL - 8} y={y(t) + 3.5} textAnchor="end" className="num fill-[var(--color-faint)] text-[10px]">{t * 100}%</text>
            </g>
          ))}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={padT} y2={padT + innerH} stroke="var(--color-line-strong)" />}
          {segs.map((d, i) => (
            <motion.path key={i} d={d} fill="none" stroke="var(--color-accent)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} />
          ))}
          {data.map((d, i) => d.value !== null && (
            <circle key={d.key} cx={x(i)} cy={y(d.value)} r={hover === i ? 5 : 4} fill="var(--color-accent)" stroke="var(--color-surface)" strokeWidth={2} />
          ))}
          {data.map((d, i) => (
            <g key={'l' + d.key}>
              <rect x={x(i) - innerW / Math.max(1, data.length - 1) / 2} y={padT} width={innerW / Math.max(1, data.length - 1)} height={innerH} fill="transparent" onMouseEnter={() => setHover(i)} />
              {(i % 2 === 0 || data.length <= 8) && <text x={x(i)} y={height - 6} textAnchor="middle" className="num fill-[var(--color-faint)] text-[10px]">{d.label}</text>}
            </g>
          ))}
        </svg>
      )}
      {hover !== null && data[hover] && <Tip x={x(hover)} y={data[hover].value === null ? padT + innerH / 2 : y(data[hover].value!)}>{data[hover].tip}</Tip>}
    </div>
  )
}

function roundedTop(x: number, base: number, w: number, h: number, r: number): string {
  const rr = Math.min(r, h)
  const top = base - h
  return `M${x},${base}V${top + rr}Q${x},${top} ${x + rr},${top}H${x + w - rr}Q${x + w},${top} ${x + w},${top + rr}V${base}Z`
}

function niceMax(v: number): number {
  const p = Math.pow(10, Math.floor(Math.log10(v)))
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= v) return m * p
  return 10 * p
}
const fmtTick = (t: number): string => (Number.isInteger(t) ? String(t) : t.toFixed(1).replace('.', ','))
