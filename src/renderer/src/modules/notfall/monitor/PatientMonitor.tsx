import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { BellOff, Bell } from 'lucide-react'
import { createEcg, type EcgModel } from '../ecg/engine'
import { MM_PER_MV } from '../ecg/draw'
import { startSweep } from '../ecg/sweep'
import { MONITOR_GREEN, useDpr } from '../ecg/EcgStrip'
import type { Vitals } from '../ecg/types'
import { useSettings } from '../../../lib/settings'
import { alarmsFor, capnoAt, hasPulse, mad, plethAt, type Alarm } from './waves'

export interface PatientMonitorProps {
  vitals: Vitals
  /** Alarmanzeige (Standard: an) */
  alarms?: boolean
  compact?: boolean
  /* ---- additiv ---- */
  /** Kopfzeile, z. B. „Schockraum 1“ */
  title?: string
  className?: string
  /** feste Uhrzeit in der Kopfzeile (z. B. fiktive Fallzeit „06:45“); Standard: echte Uhrzeit */
  clock?: string
}

export const FARBEN = {
  ekg: MONITOR_GREEN,
  spo2: '#38e1f5',
  co2: '#f5d33b',
  nibp: '#f2f2f4',
  temp: '#c7b8ff',
  rr: '#f5d33b',
  alarm: '#ff4545'
}

/** Weicher Übergang zwischen Messwerten (ca. 0,9 s) */
function useTween(target: number | null, ms = 900): number | null {
  const [v, setV] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (target === null || from.current === null) { from.current = target; setV(target); return }
    const a = from.current, b = target
    if (a === b) return
    const t0 = performance.now()
    let raf = 0
    const step = (): void => {
      const u = Math.min(1, (performance.now() - t0) / ms)
      const e = 1 - Math.pow(1 - u, 3)
      const x = a + (b - a) * e
      from.current = x
      setV(x)
      if (u < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return v
}

/** Element-Breite beobachten */
function useWidth<T extends HTMLElement>(): [RefObject<T | null>, number] {
  const ref = useRef<T>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.floor(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}

/* ---------------- Ton ---------------- */

let audio: AudioContext | null = null
function beep(prio: Alarm['prio']): void {
  try {
    audio ??= new AudioContext()
    const ctx = audio
    const n = prio === 'hoch' ? 3 : 2
    for (let i = 0; i < n; i++) {
      const t = ctx.currentTime + i * 0.16
      const o = ctx.createOscillator()
      const gn = ctx.createGain()
      o.type = 'sine'
      o.frequency.value = prio === 'hoch' ? 960 : 660
      gn.gain.setValueAtTime(0, t)
      gn.gain.linearRampToValueAtTime(0.045, t + 0.012)
      gn.gain.linearRampToValueAtTime(0, t + 0.11)
      o.connect(gn).connect(ctx.destination)
      o.start(t); o.stop(t + 0.12)
    }
  } catch { /* kein Audio verfügbar */ }
}

/* ---------------- Monitor ---------------- */

export function PatientMonitor({ vitals, alarms = true, compact = false, title, className, clock }: PatientMonitorProps) {
  const sound = useSettings((s) => s.sound)
  const reduced = useSettings((s) => s.reducedMotion)
  const [muted, setMuted] = useState(false)
  const dpr = useDpr()
  const [wavesRef, wavesW] = useWidth<HTMLDivElement>()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Modell nur bei geänderter Rhythmus-Spezifikation neu erzeugen; laufende Kurve liest über Refs
  const r = vitals.rhythm
  const model = useMemo(() => createEcg(r), [r.id, r.hr, r.conduction, r.seed, r.base]) // eslint-disable-line react-hooks/exhaustive-deps
  const modelRef = useRef<EcgModel>(model)
  const vitalsRef = useRef(vitals)
  useEffect(() => { modelRef.current = model }, [model])
  useEffect(() => { vitalsRef.current = vitals }, [vitals])

  const rowH = compact ? 64 : 92
  const rows = 3
  const height = rowH * rows
  const seconds = compact ? 5 : 6

  useEffect(() => {
    const c = canvasRef.current
    if (!c || wavesW < 50) return
    const pxPerMm = wavesW / (seconds * 25)
    // EKG am Monitor: Verstärkung so, dass die Kurve die Zeile gut füllt (Größenangabe wie am Gerät „×1“ ≙ 10 mm/mV)
    const ekgScale = Math.min(MM_PER_MV * pxPerMm, rowH * 0.42)
    return startSweep(c, {
      width: wavesW, height, seconds, glow: true,
      channels: [
        { valueAt: (t) => modelRef.current.valueAt(t, 'II'), y0: rowH * 0.6, scale: ekgScale, color: FARBEN.ekg, lineWidth: 1.7, clip: [4, rowH - 2] },
        { valueAt: (t) => plethAt(modelRef.current, t, hasPulse(vitalsRef.current)), y0: rowH * 1.85, scale: rowH * 0.62, color: FARBEN.spo2, lineWidth: 1.6, clip: [rowH + 4, 2 * rowH - 2] },
        { valueAt: (t) => { const v = vitalsRef.current; return capnoAt(t, v.rr, v.etco2) }, y0: rowH * 2.88, scale: (rowH * 0.7) / 50, color: FARBEN.co2, lineWidth: 1.6, clip: [2 * rowH + 6, 3 * rowH - 2] }
      ]
    })
  }, [wavesW, height, rowH, seconds, dpr])

  const pulse = hasPulse(vitals)
  const list = alarms ? alarmsFor(vitals) : []
  const top = list[0]
  const hasHigh = list.some((a) => a.prio === 'hoch')
  const flagged = new Set(list.map((a) => a.key))

  // Alarmton (nur mit Einstellung „Ton“, abschaltbar am Monitor)
  useEffect(() => {
    if (!alarms || !sound || muted || !top) return
    beep(top.prio)
    const id = setInterval(() => beep(top.prio), top.prio === 'hoch' ? 2600 : 6000)
    return () => clearInterval(id)
  }, [alarms, sound, muted, top?.prio, top?.text]) // eslint-disable-line react-hooks/exhaustive-deps

  const hr = useTween(vitals.hr)
  const spo2 = useTween(pulse ? vitals.spo2 : null)
  const rr = useTween(vitals.rr)
  const sys = useTween(vitals.nibp?.sys ?? null)
  const dia = useTween(vitals.nibp?.dia ?? null)
  const temp = useTween(vitals.temp)
  const et = useTween(vitals.etco2)
  const fmt = (v: number | null, d = 0): string => (v === null ? '---' : d ? v.toFixed(d).replace('.', ',') : String(Math.round(v)))

  const blink = !reduced
  const big = compact ? 'text-[38px]' : 'text-[60px]'
  const mid = compact ? 'text-[24px]' : 'text-[34px]'

  return (
    <div className={className}>
      <style>{`@keyframes nf-blink{0%,55%{opacity:1}56%,100%{opacity:.28}}.nf-blink{animation:nf-blink 1s steps(1) infinite}`}</style>
      <div className="relative overflow-hidden rounded-[14px] bg-black transition-[box-shadow] duration-300"
        style={{ boxShadow: hasHigh ? `0 0 0 1.5px ${FARBEN.alarm}, 0 0 28px -8px ${FARBEN.alarm}` : '0 0 0 1px rgba(255,255,255,0.09)' }}>
        {/* Kopfzeile */}
        <div className="flex h-8 items-center gap-3 border-b border-white/[0.07] px-3 text-[11px]">
          <span className="font-medium tracking-wide text-white/60">{title ?? 'Monitor'}</span>
          <span className="text-white/30">Erw. · simuliert</span>
          <div className="mx-auto flex min-w-0 items-center gap-2">
            {top && (
              <span className={`num truncate rounded px-2 py-0.5 text-[11.5px] font-semibold ${blink && top.prio === 'hoch' ? 'nf-blink' : ''}`}
                style={{ background: top.prio === 'hoch' ? FARBEN.alarm : '#f5a524', color: '#000' }}>
                {top.prio === 'hoch' ? '!!! ' : '! '}{top.text}
              </span>
            )}
            {list.length > 1 && <span className="num text-white/40">+{list.length - 1}</span>}
          </div>
          {alarms && sound && (
            <button onClick={() => setMuted(!muted)} title={muted ? 'Alarmton einschalten' : 'Alarmton stumm schalten'} aria-label={muted ? 'Alarmton einschalten' : 'Alarmton stumm schalten'}
              className="no-drag grid h-6 w-6 place-items-center rounded text-white/50 transition-colors hover:bg-white/10 hover:text-white">
              {muted ? <BellOff size={13} /> : <Bell size={13} />}
            </button>
          )}
          {clock ? <span className="num text-white/45">{clock}</span> : <Uhr />}
        </div>

        <div className={`grid ${compact ? 'grid-cols-[minmax(0,1fr)_190px]' : 'grid-cols-[minmax(0,1fr)_300px]'}`}>
          {/* Kurven */}
          <div ref={wavesRef} className="relative border-r border-white/[0.07]" style={{ height }}>
            <canvas ref={canvasRef} className="absolute inset-0" role="img" aria-label="Monitorkurven: EKG, Pulsoxymetrie, Kapnografie (simuliert)" />
            <WaveLabel y={0} color={FARBEN.ekg} text="II" sub="×1" />
            <WaveLabel y={rowH} color={FARBEN.spo2} text="Pleth" sub={pulse ? '' : 'kein Puls'} />
            <WaveLabel y={rowH * 2} color={FARBEN.co2} text="CO₂" sub={vitals.etco2 === null ? 'nicht angeschlossen' : 'mmHg'} />
            {[1, 2].map((i) => <div key={i} className="absolute inset-x-0 border-t border-white/[0.05]" style={{ top: rowH * i }} />)}
          </div>

          {/* Messwerte */}
          <div className="grid grid-rows-3" style={{ height }}>
            <Tile label="HF" unit="/min" color={FARBEN.ekg} alarm={flagged.has('hr') || flagged.has('rhythm')} blink={blink}>
              <span className={`num ${big} font-light leading-none`}>{fmt(hr)}</span>
            </Tile>
            <Tile label="SpO₂" unit="%" color={FARBEN.spo2} alarm={flagged.has('spo2')} blink={blink}>
              <span className={`num ${big} font-light leading-none`}>{fmt(spo2)}</span>
            </Tile>
            <div className="grid grid-cols-2 border-t border-white/[0.07]">
              <Tile label="etCO₂" unit="mmHg" color={FARBEN.co2} alarm={flagged.has('etco2')} blink={blink} small>
                <span className={`num ${mid} font-light leading-none`}>{fmt(et)}</span>
              </Tile>
              <Tile label="AF" unit="/min" color={FARBEN.rr} alarm={flagged.has('rr')} blink={blink} small border>
                <span className={`num ${mid} font-light leading-none`}>{fmt(rr)}</span>
              </Tile>
            </div>
          </div>
        </div>

        {/* Fußzeile: NIBP und Temperatur */}
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center border-t border-white/[0.07]">
          <div className={`flex items-baseline gap-3 px-3 ${compact ? 'py-1.5' : 'py-2.5'}`} style={{ color: flagged.has('nibp') ? FARBEN.alarm : FARBEN.nibp }}>
            <span className={`text-[11px] font-medium ${flagged.has('nibp') && blink ? 'nf-blink' : ''}`}>NIBP</span>
            <span className={`num ${compact ? 'text-[22px]' : 'text-[30px]'} font-light leading-none`}>{fmt(sys)}<span className="text-white/40">/</span>{fmt(dia)}</span>
            <span className="num text-[15px] text-white/55">({sys !== null && dia !== null ? mad(sys, dia) : '--'})</span>
            <span className="text-[10.5px] text-white/35">mmHg · MAD</span>
          </div>
          <div className={`flex items-baseline gap-2 px-4 ${compact ? 'py-1.5' : 'py-2.5'}`} style={{ color: flagged.has('temp') ? FARBEN.alarm : FARBEN.temp }}>
            <span className="text-[11px] font-medium">Temp</span>
            <span className={`num ${compact ? 'text-[20px]' : 'text-[26px]'} font-light leading-none`}>{fmt(temp, 1)}</span>
            <span className="text-[10.5px] text-white/35">°C</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function WaveLabel({ y, color, text, sub }: { y: number; color: string; text: string; sub?: string }) {
  return (
    <div className="pointer-events-none absolute left-2.5 flex items-baseline gap-2 text-[11px]" style={{ top: y + 6, color }}>
      <span className="num font-medium">{text}</span>
      {sub && <span className="opacity-60">{sub}</span>}
    </div>
  )
}

function Tile({ label, unit, color, alarm, blink, small, border, children }: { label: string; unit: string; color: string; alarm: boolean; blink: boolean; small?: boolean; border?: boolean; children: ReactNode }) {
  const c = alarm ? FARBEN.alarm : color
  return (
    <div className={`relative flex flex-col justify-between px-3 ${small ? 'py-2' : 'py-2.5'} ${border ? 'border-l border-white/[0.07]' : ''} ${!small ? 'border-b border-white/[0.07] last:border-b-0' : ''}`} style={{ color: c }}>
      <div className="flex items-baseline justify-between text-[11px]">
        <span className={`font-medium ${alarm && blink ? 'nf-blink' : ''}`}>{label}</span>
        <span className="opacity-50">{unit}</span>
      </div>
      <div className="text-right">{children}</div>
    </div>
  )
}

function Uhr() {
  const [d, setD] = useState(() => new Date())
  useEffect(() => { const id = setInterval(() => setD(new Date()), 1000 * 15); return () => clearInterval(id) }, [])
  return <span className="num text-white/45">{d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</span>
}

export default PatientMonitor
