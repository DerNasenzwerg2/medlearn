// Einheit „Herzzyklus“: Herz, EKG und Wiggers-Diagramm synchron, mit Frequenzregler.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { cx } from '../../../design/ui'
import { useSettings } from '../../../lib/settings'
import { HERZZYKLUS } from '../../../content/physiologie'
import { Buehne, Einheitsrahmen, SchematischMarke, useBreite } from '../parts'
import { PhasenText, Steuerleiste, useWiedergabe } from '../player'
import { HerzSchema } from './HerzSchema'
import { Wiggers, WIGGERS_HOEHE } from './Wiggers'
import { HF_MAX, HF_MIN, falte, volumen, zyklus } from './modell'

const ms = (s: number): string => String(Math.round(s * 1000))

export default function Herzzyklus() {
  const [hf, setHf] = useState(72)
  const z = useMemo(() => zyklus(hf), [hf])
  const spannen = useMemo(() => z.phasen.map((p) => ({ start: p.start, ende: p.ende })), [z])
  const w = useWiedergabe(spannen, { tempo: 0.25 })
  const [ref, breite] = useBreite<HTMLDivElement>()
  const x = falte(z, w.t)
  const ton = useHerztoene(z, w.t, w.laeuft)

  const mitralOffen = x >= z.mitralOeffnung || x < z.mitralSchluss
  const aortaOffen = x >= z.aortenOeffnung && x < z.aortenSchluss
  const diastAnteil = z.diastole / z.rr
  const ref72 = zyklus(72)

  return (
    <Einheitsrahmen einheit={HERZZYKLUS}>
      <div className="grid grid-cols-12 gap-5">
        <Buehne className="col-span-5 flex flex-col max-xl:col-span-12">
          <div className="flex items-center justify-between px-5 pt-4">
            <span className="text-[12px] text-muted">Herz · Frontalschnitt</span>
            <SchematischMarke />
          </div>
          <HerzSchema z={z} t={w.t} className="mx-auto mt-1 w-full max-w-[440px] flex-1 px-4" />
          <div className="grid grid-cols-2 gap-2 px-5 pb-5 pt-2">
            <Klappe name="Segelklappen" detail="Mitral- und Trikuspidalklappe" offen={mitralOffen} />
            <Klappe name="Taschenklappen" detail="Aorten- und Pulmonalklappe" offen={aortaOffen} />
          </div>
        </Buehne>

        <Buehne className="col-span-7 max-xl:col-span-12">
          <div className="flex items-center justify-between px-5 pt-4">
            <span className="text-[12px] text-muted">Wiggers-Diagramm · linkes Herz · ein Herzzyklus</span>
            <div className="flex items-center gap-4">
              {ton.verfuegbar && (
                <button onClick={() => ton.setAn(!ton.an)} className={cx('no-drag inline-flex items-center gap-1.5 text-[11.5px] transition-colors', ton.an ? 'text-accent' : 'text-faint hover:text-fg')}
                  aria-pressed={ton.an} title="Herztöne als Klick hörbar machen">
                  {ton.an ? <Volume2 size={13} /> : <VolumeX size={13} />} Herztöne
                </button>
              )}
              <span className="num text-[11.5px] text-faint">{(x * 1000).toFixed(0).padStart(3, ' ')} ms</span>
            </div>
          </div>
          <div ref={ref} className="px-3 pb-3 pt-2" style={{ minHeight: WIGGERS_HOEHE + 20 }}>
            {breite > 0 && <Wiggers z={z} t={w.t} breite={breite} aktiv={w.i} />}
          </div>
        </Buehne>
      </div>

      <Steuerleiste w={w} phasen={HERZZYKLUS.phasen} spannen={spannen} tempoHinweis="1× = Echtzeit" className="mt-5" />

      <div className="mt-5 grid grid-cols-12 gap-5">
        <PhasenText phasen={HERZZYKLUS.phasen} i={w.i} className="col-span-7 pr-4 max-xl:col-span-12" />
        <section className="col-span-5 rounded-[var(--radius-card)] bg-surface p-6 hairline max-xl:col-span-12">
          <div className="flex items-baseline justify-between">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Herzfrequenz</div>
            <span className="text-[11.5px] text-faint">{z.rhythmus === 'sinus' ? 'Sinusrhythmus' : z.rhythmus === 'sinustachykardie' ? 'Sinustachykardie' : 'Sinusbradykardie'}</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="num text-[40px] font-light leading-none text-fg">{hf}</span>
            <span className="text-[13px] text-muted">/min</span>
          </div>
          <input type="range" min={HF_MIN} max={HF_MAX} step={1} value={hf} onChange={(e) => setHf(Number(e.target.value))}
            aria-label="Herzfrequenz" className="no-drag mt-4 w-full accent-[var(--color-accent)]" />
          <div className="num flex justify-between text-[10.5px] text-faint"><span>{HF_MIN}</span><span>72</span><span>{HF_MAX}</span></div>

          <div className="mt-5">
            <div className="mb-1.5 flex justify-between text-[11.5px] text-muted"><span>Systole</span><span>Diastole</span></div>
            <div className="flex h-2.5 overflow-hidden rounded-full">
              <div className="bg-fg/85" style={{ width: `${(1 - diastAnteil) * 100}%` }} />
              <div className="bg-accent/70" style={{ width: `${diastAnteil * 100}%` }} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <Zahl label="RR-Intervall" wert={ms(z.rr)} einheit="ms" />
              <Zahl label="Systole" wert={ms(z.systole)} einheit="ms" vergleich={hf !== 72 ? `${ms(ref72.systole)} bei 72` : undefined} />
              <Zahl label="Diastole" wert={ms(z.diastole)} einheit="ms" vergleich={hf !== 72 ? `${ms(ref72.diastole)} bei 72` : undefined} />
            </div>
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
            {hf > 95
              ? 'Die Diastole schrumpft deutlich stärker als die Systole – die langsame Füllung verschwindet fast ganz. Auch das enddiastolische Volumen im Modell sinkt.'
              : hf < 60 ? 'Bei niedriger Frequenz verlängert sich vor allem die langsame Füllungsphase; die Kammer ist schon früh weitgehend gefüllt.'
                : 'Verschiebe den Regler: Beobachte, welche Phase sich bei steigender Frequenz am stärksten verkürzt.'}
          </p>
          <div className="mt-3 flex gap-5 text-[11.5px] text-faint">
            <span>EDV <span className="num text-muted">{Math.round(z.edv)}</span> ml</span>
            <span>ESV <span className="num text-muted">{Math.round(z.esv)}</span> ml</span>
            <span>aktuell <span className="num text-muted">{Math.round(volumen(z, x))}</span> ml</span>
            <span className="ml-auto">Modellwerte</span>
          </div>
        </section>
      </div>
    </Einheitsrahmen>
  )
}

function Klappe({ name, detail, offen }: { name: string; detail: string; offen: boolean }) {
  return (
    <div className="rounded-xl bg-surface/60 px-3.5 py-2.5 hairline">
      <div className="flex items-center justify-between">
        <span className="text-[12.5px] text-fg">{name}</span>
        <span className={cx('text-[11.5px] font-medium', offen ? 'text-accent' : 'text-muted')}>{offen ? 'offen' : 'geschlossen'}</span>
      </div>
      <div className="text-[11px] text-faint">{detail}</div>
    </div>
  )
}

function Zahl({ label, wert, einheit, vergleich }: { label: string; wert: string; einheit: string; vergleich?: string }) {
  return (
    <div>
      <div className="text-[11px] text-muted">{label}</div>
      <div className="flex items-baseline gap-1"><span className="num text-[18px] text-fg">{wert}</span><span className="text-[11px] text-faint">{einheit}</span></div>
      {vergleich && <div className="num text-[10.5px] text-faint">{vergleich}</div>}
    </div>
  )
}

/** Optionaler, dezenter Klick bei den Herztönen (nur wenn „Ton“ in den Einstellungen aktiv ist) */
function useHerztoene(z: ReturnType<typeof zyklus>, t: number, laeuft: boolean) {
  const sound = useSettings((s) => s.sound)
  const [an, setAn] = useState(false)
  const ctx = useRef<AudioContext | null>(null)
  const letzte = useRef(falte(z, t))
  useEffect(() => {
    const x = falte(z, t)
    const vorher = letzte.current
    letzte.current = x
    if (!an || !sound || !laeuft) return
    const passiert = (s: number): boolean => (vorher <= x ? vorher < s && x >= s : vorher < s || x >= s)
    const spiele = (f: number, dauer: number): void => {
      ctx.current ??= new AudioContext()
      const c = ctx.current
      const o = c.createOscillator(), g = c.createGain()
      o.frequency.value = f
      g.gain.setValueAtTime(0.0001, c.currentTime)
      g.gain.exponentialRampToValueAtTime(0.25, c.currentTime + 0.008)
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dauer)
      o.connect(g).connect(c.destination)
      o.start(); o.stop(c.currentTime + dauer + 0.02)
    }
    if (passiert(z.mitralSchluss)) spiele(55, 0.12)
    if (passiert(z.aortenSchluss)) spiele(75, 0.09)
  }, [t, z, an, sound, laeuft])
  useEffect(() => () => { void ctx.current?.close() }, [])
  return { verfuegbar: sound, an, setAn }
}
