// Gemeinsame Canvas-Hilfen für EKG-Streifen und 12-Kanal-Ansicht.
import type { EcgModel } from './engine'
import type { LeadId } from './types'

/** Papiervorschub 25 mm/s, Verstärkung 10 mm/mV */
export const MM_PER_S = 25
export const MM_PER_MV = 10

export interface PaperStyle { bg: string; small: string; big: string; trace: string }
export const PAPER_DARK: PaperStyle = {
  bg: '#09090a',
  small: 'rgba(255, 92, 92, 0.085)',
  big: 'rgba(255, 92, 92, 0.22)',
  trace: '#ededee'
}

/** Canvas auf CSS-Größe × devicePixelRatio einstellen; liefert den Kontext in CSS-Pixeln. */
export function setupCanvas(c: HTMLCanvasElement, w: number, h: number): CanvasRenderingContext2D | null {
  const dpr = Math.min(4, Math.max(1, window.devicePixelRatio || 1))
  const W = Math.max(1, Math.round(w * dpr)), H = Math.max(1, Math.round(h * dpr))
  if (c.width !== W) c.width = W
  if (c.height !== H) c.height = H
  c.style.width = `${w}px`
  c.style.height = `${h}px`
  const ctx = c.getContext('2d')
  if (!ctx) return null
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return ctx
}

/** Millimeterraster: kleines Kästchen 1 mm (0,04 s / 0,1 mV), großes Kästchen 5 mm (0,2 s / 0,5 mV). */
export function drawGrid(ctx: CanvasRenderingContext2D, x0: number, y0: number, w: number, h: number, pxPerMm: number, st: PaperStyle, originX = x0, originY = y0): void {
  ctx.save()
  ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip()
  ctx.fillStyle = st.bg
  ctx.fillRect(x0, y0, w, h)
  const dpr = ctx.getTransform().a || 1
  const snap = (v: number): number => (Math.round(v * dpr) + 0.5) / dpr
  const lines = (major: boolean): void => {
    ctx.beginPath()
    const step = pxPerMm * (major ? 5 : 1)
    if (!major && pxPerMm < 2.2) return // zu dicht – nur große Kästchen
    const startX = originX + Math.ceil((x0 - originX) / step) * step
    for (let x = startX; x <= x0 + w + 0.01; x += step) { const sx = snap(x); ctx.moveTo(sx, y0); ctx.lineTo(sx, y0 + h) }
    const startY = originY + Math.ceil((y0 - originY) / step) * step
    for (let y = startY; y <= y0 + h + 0.01; y += step) { const sy = snap(y); ctx.moveTo(x0, sy); ctx.lineTo(x0 + w, sy) }
    ctx.strokeStyle = major ? st.big : st.small
    ctx.lineWidth = 1 / dpr
    ctx.stroke()
  }
  lines(false)
  lines(true)
  ctx.restore()
}

/** Kurve eines Modells zeichnen: Zeit t0..t0+seconds auf x0..x0+w, Nulllinie bei yBase. */
export function drawTrace(ctx: CanvasRenderingContext2D, model: EcgModel, lead: LeadId, t0: number, seconds: number,
  x0: number, w: number, yBase: number, pxPerMv: number, color: string, lineWidth = 1.3): void {
  const dpr = ctx.getTransform().a || 1
  // eine Stützstelle pro Gerätepixel, mindestens 500 Hz
  const n = Math.max(2, Math.ceil(Math.max(w * dpr, seconds * 500)))
  ctx.save()
  ctx.beginPath()
  for (let i = 0; i <= n; i++) {
    const t = t0 + (i / n) * seconds
    const x = x0 + (i / n) * w
    const y = yBase - model.valueAt(t, lead) * pxPerMv
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
  }
  ctx.strokeStyle = color
  ctx.lineWidth = lineWidth
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.stroke()
  ctx.restore()
}

/** Eichzacke 1 mV (10 mm hoch, 0,2 s breit) */
export function drawCalibration(ctx: CanvasRenderingContext2D, x: number, yBase: number, pxPerMm: number, color: string, lineWidth = 1.3): void {
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(x, yBase)
  ctx.lineTo(x + pxPerMm, yBase)
  ctx.lineTo(x + pxPerMm, yBase - 10 * pxPerMm)
  ctx.lineTo(x + 6 * pxPerMm, yBase - 10 * pxPerMm)
  ctx.lineTo(x + 6 * pxPerMm, yBase)
  ctx.lineTo(x + 7 * pxPerMm, yBase)
  ctx.strokeStyle = color
  ctx.lineWidth = lineWidth
  ctx.stroke()
  ctx.restore()
}
