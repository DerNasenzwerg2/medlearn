// Laufende Monitorkurven („Sweep“ mit Löschbalken) auf einem Canvas – unabhängig von der Bildwiederholrate.
import { setupCanvas } from './draw'

export interface SweepChannel {
  /** Messwert zum Zeitpunkt t (s) */
  valueAt(t: number): number
  /** Nulllinie in CSS-px */
  y0: number
  /** px pro Einheit (nach oben positiv) */
  scale: number
  color: string
  lineWidth?: number
  /** Kurve auf diesen Bereich begrenzen (CSS-px) */
  clip?: [number, number]
}

export interface SweepOptions {
  width: number
  height: number
  /** Sekunden pro Bildschirmbreite */
  seconds: number
  channels: SweepChannel[]
  /** Glow-Effekt der Kurven */
  glow?: boolean
  /** Abtastrate der Kurven (Hz) */
  fs?: number
}

/** Startet die Animation; gibt eine Stopp-Funktion zurück. */
export function startSweep(canvas: HTMLCanvasElement, o: SweepOptions): () => void {
  const ctx = setupCanvas(canvas, o.width, o.height)
  if (!ctx) return () => undefined
  const fs = o.fs ?? 250
  const speed = o.width / o.seconds // px/s
  const gap = Math.max(10, o.width * 0.012)
  const yOf = (ch: SweepChannel, t: number): number => {
    let y = ch.y0 - ch.valueAt(t) * ch.scale
    if (ch.clip) y = Math.max(ch.clip[0], Math.min(ch.clip[1], y))
    return y
  }
  const stroke = (ch: SweepChannel): void => {
    ctx.strokeStyle = ch.color
    ctx.lineWidth = ch.lineWidth ?? 1.6
    if (o.glow) { ctx.shadowColor = ch.color; ctx.shadowBlur = 4 }
    ctx.stroke()
    ctx.shadowBlur = 0
  }
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'

  // Erstes Bild: eine volle Breite Vorlauf, damit die Kurve sofort „läuft“
  ctx.clearRect(0, 0, o.width, o.height)
  const n0 = Math.ceil(o.seconds * fs)
  for (const ch of o.channels) {
    ctx.beginPath()
    for (let i = 0; i <= n0; i++) {
      const t = i / fs
      const x = t * speed
      if (x > o.width - gap) break
      const y = yOf(ch, t)
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
    }
    stroke(ch)
  }

  let start = performance.now() / 1000
  let lastT = o.seconds
  let raf = 0
  let running = true
  const prev = o.channels.map((ch) => ({ x: (lastT * speed) % o.width, y: yOf(ch, lastT) }))

  const frame = (): void => {
    if (!running) return
    const T = o.seconds + performance.now() / 1000 - start
    if (T - lastT > 1) { lastT = T - 1 / fs; prev.forEach((p, i) => { p.x = (lastT * speed) % o.width; p.y = yOf(o.channels[i], lastT) }) }
    const x0 = (lastT * speed) % o.width
    const x1 = (T * speed) % o.width
    // Löschbalken vor der Schreibposition
    const clear = (a: number, b: number): void => { if (b > a) ctx.clearRect(a, 0, b - a, o.height) }
    const from = x0 + 1.5, to = x1 + gap
    if (to <= o.width && x1 >= x0) clear(from, to)
    else { clear(from, o.width); clear(0, to > o.width ? to - o.width : to) }

    o.channels.forEach((ch, ci) => {
      const p = prev[ci]
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      for (let t = lastT + 1 / fs; t <= T; t += 1 / fs) {
        const x = (t * speed) % o.width
        const y = yOf(ch, t)
        if (x < p.x) ctx.moveTo(x, y); else ctx.lineTo(x, y)
        p.x = x; p.y = y
      }
      stroke(ch)
    })
    lastT = lastT + Math.floor((T - lastT) * fs) / fs
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)

  // Unsichtbar → anhalten (spart Rechenzeit bei mehreren Kurven)
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; start = performance.now() / 1000 - (lastT - o.seconds); raf = requestAnimationFrame(frame) }
    else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf) }
  })
  io.observe(canvas)
  return () => { running = false; cancelAnimationFrame(raf); io.disconnect() }
}
