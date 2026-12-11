import { useEffect, useMemo, useRef, useState } from 'react'
import { createEcg, type EcgModel } from './engine'
import { MM_PER_MV, MM_PER_S, PAPER_DARK, drawCalibration, drawGrid, drawTrace, setupCanvas } from './draw'
import { startSweep } from './sweep'
import type { LeadId, RhythmSpec } from './types'

export const MONITOR_GREEN = '#3ff08f'

export interface EcgStripProps {
  rhythm: RhythmSpec
  width: number
  height: number
  /** "live": laufende Kurve wie am Monitor; "static": Papierstreifen 25 mm/s mit Raster */
  mode: 'live' | 'static'
  /** sichtbare Dauer in Sekunden (bestimmt den Maßstab: Breite = Sekunden × 25 mm) */
  seconds: number
  grid: boolean
  color?: string
  /* ---- additive Erweiterungen ---- */
  /** Ableitung (Standard II) */
  lead?: LeadId
  /** Startzeitpunkt des statischen Streifens (s) */
  t0?: number
  /** Beschriftung oben links (Standard: Ableitung); false = keine */
  label?: string | false
  /** Fußzeile „25 mm/s · 10 mm/mV · simuliert“ anzeigen (Standard: static = ja) */
  footer?: boolean
  /** Eichzacke 1 mV am Streifenanfang (nur static) */
  calibration?: boolean
  className?: string
  /** bereits erzeugtes Modell wiederverwenden (z. B. Trainer, damit Sollwerte und Bild übereinstimmen) */
  model?: EcgModel
}

/** px pro mm für einen Streifen gegebener Breite und Dauer */
export const stripPxPerMm = (width: number, seconds: number): number => width / (seconds * MM_PER_S)

/** Erzeugt ein Modell, stabil solange sich die Spezifikation nicht ändert. */
export function useEcgModel(rhythm: RhythmSpec): EcgModel {
  return useMemo(() => createEcg(rhythm), [rhythm.id, rhythm.hr, rhythm.conduction, rhythm.seed, rhythm.base]) // eslint-disable-line react-hooks/exhaustive-deps
}

/** Re-render, wenn sich devicePixelRatio ändert (z. B. Fenster auf 4K-Monitor verschoben) */
export function useDpr(): number {
  const [dpr, setDpr] = useState(() => window.devicePixelRatio || 1)
  useEffect(() => {
    const mq = window.matchMedia(`(resolution: ${dpr}dppx)`)
    const on = (): void => setDpr(window.devicePixelRatio || 1)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [dpr])
  return dpr
}

export function EcgStrip({ rhythm, width, height, mode, seconds, grid, color, lead = 'II', t0 = 0, label, footer, calibration, className, model: given }: EcgStripProps) {
  const own = useEcgModel(rhythm)
  const model = given ?? own
  const bgRef = useRef<HTMLCanvasElement>(null)
  const fgRef = useRef<HTMLCanvasElement>(null)
  const dpr = useDpr()
  const pxPerMm = stripPxPerMm(width, seconds)
  const live = mode === 'live'
  const trace = color ?? (live ? MONITOR_GREEN : PAPER_DARK.trace)

  // Hintergrund (Raster)
  useEffect(() => {
    const c = bgRef.current
    if (!c) return
    const ctx = setupCanvas(c, width, height)
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    if (grid) drawGrid(ctx, 0, 0, width, height, pxPerMm, live ? { ...PAPER_DARK, bg: '#000', small: 'rgba(63,240,143,0.05)', big: 'rgba(63,240,143,0.12)' } : PAPER_DARK, 0, height * 0.58 - Math.floor(height * 0.58 / (5 * pxPerMm)) * 5 * pxPerMm)
    else if (!live) { ctx.fillStyle = PAPER_DARK.bg; ctx.fillRect(0, 0, width, height) }
  }, [width, height, pxPerMm, grid, live, dpr])

  // Kurve
  useEffect(() => {
    const c = fgRef.current
    if (!c) return
    const yBase = height * 0.58
    const pxPerMv = MM_PER_MV * pxPerMm
    if (live) {
      return startSweep(c, {
        width, height, seconds, glow: true,
        channels: [{ valueAt: (t) => model.valueAt(t, lead), y0: yBase, scale: pxPerMv, color: trace, lineWidth: Math.max(1.4, Math.min(2.2, width / 600)), clip: [2, height - 2] }]
      })
    }
    const ctx = setupCanvas(c, width, height)
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    // mit Eichzacke beginnt die Kurve 8 mm später (gleicher Maßstab)
    const x0 = calibration ? 8 * pxPerMm : 0
    if (calibration) drawCalibration(ctx, pxPerMm, yBase, pxPerMm, trace, 1.4)
    drawTrace(ctx, model, lead, t0, seconds - x0 / pxPerMm / MM_PER_S, x0, width - x0, yBase, pxPerMv, trace, Math.max(1.2, Math.min(1.8, pxPerMm * 0.32)))
    return undefined
  }, [model, width, height, seconds, live, lead, t0, trace, pxPerMm, calibration, dpr])

  const showFooter = footer ?? !live
  return (
    <div className={className} style={{ position: 'relative', width, height }}>
      <canvas ref={bgRef} style={{ position: 'absolute', inset: 0 }} aria-hidden />
      <canvas ref={fgRef} style={{ position: 'absolute', inset: 0 }} role="img" aria-label={`EKG-Ableitung ${lead}, simuliert`} />
      {label !== false && (
        <span className="num pointer-events-none absolute top-2 text-[11px] font-medium" style={{ left: calibration && !live ? 8 * pxPerMm + 6 : 10, color: live ? trace : 'var(--color-muted)' }}>{label ?? lead}</span>
      )}
      {showFooter && (
        <span className="num pointer-events-none absolute bottom-1.5 right-2.5 text-[10px] tracking-wide text-faint">25 mm/s · 10 mm/mV · simuliert</span>
      )}
    </div>
  )
}

export default EcgStrip
