import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { cx } from '../../design/ui'
import { SET_INFO, type SetId } from '@/content/anatomie'
import { AVAILABLE_SETS } from './three/model'

/** Kopfzeile der Vollbild-Modi: Zurück + Titel links, optional Inhalt rechts. */
export function ModeHeader({ title, onBack, right, center }: { title: string; onBack: () => void; right?: ReactNode; center?: ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-6 px-7 pt-12">
      <div className="pointer-events-auto flex items-center gap-3">
        <button onClick={onBack} className="no-drag grid h-8 w-8 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/[0.07] hover:text-white" aria-label="Zurück zur Übersicht">
          <ArrowLeft size={16} />
        </button>
        <div className="whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.2em] text-white/45">{title}</div>
      </div>
      {center && <div className="pointer-events-auto absolute left-1/2 top-12 -translate-x-1/2">{center}</div>}
      <div className="pointer-events-auto">{right}</div>
    </div>
  )
}

/** schlanke Set-Auswahl als Textreihe */
export function SetSwitch({ value, onChange, sets = AVAILABLE_SETS }: { value: SetId; onChange: (s: SetId) => void; sets?: SetId[] }) {
  return (
    <div className="no-drag inline-flex flex-wrap items-center gap-1 rounded-[18px] bg-white/[0.04] p-1">
      {sets.map((s) => (
        <button key={s} onClick={() => onChange(s)}
          className={cx('h-7 whitespace-nowrap rounded-full px-3 text-[12px] font-medium transition-colors', s === value ? 'bg-white/[0.12] text-white' : 'text-white/45 hover:text-white/80')}>
          {SET_INFO[s].title}
        </button>
      ))}
    </div>
  )
}

/** kleine, dezente Umschalter (Referenzbild: „Aa · DE · Ton an“) */
export function MiniToggle({ children, active, onClick, title, disabled }: { children: ReactNode; active?: boolean; onClick: () => void; title?: string; disabled?: boolean }) {
  return (
    <button onClick={onClick} title={title} disabled={disabled}
      className={cx('no-drag h-7 rounded-full px-3 text-[11.5px] font-medium tracking-wide transition-colors disabled:opacity-30',
        active ? 'text-white' : 'text-white/35 hover:text-white/70')}>
      {children}
    </button>
  )
}

export function Slider({ label, value, onChange, min = 0, max = 1, step = 0.01, disabled }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; disabled?: boolean }) {
  return (
    <label className={cx('no-drag flex items-center gap-2.5', disabled && 'opacity-35')}>
      {label && <span className="whitespace-nowrap text-[11px] text-white/45">{label}</span>}
      <input type="range" min={min} max={max} step={step} value={value} disabled={disabled} onChange={(e) => onChange(Number(e.target.value))}
        className="anat-range h-1 w-[72px] cursor-pointer appearance-none rounded-full bg-white/15" />
    </label>
  )
}

/** Stil für Range-Inputs (einmalig eingebunden) */
export const RANGE_CSS = `
.anat-dark { --color-ink: #000000; --color-ground: #070708; --color-surface: #0d0d0f; --color-raised: #141417; --color-line: rgb(255 255 255 / 0.07); --color-line-strong: rgb(255 255 255 / 0.14); --color-fg: #ededee; --color-muted: #8b8b92; --color-faint: #55555c; --color-accent: #5eead4; --color-accent-dim: rgb(94 234 212 / 0.12); color-scheme: dark; }
.anat-range::-webkit-slider-thumb { -webkit-appearance: none; width: 12px; height: 12px; border-radius: 999px; background: #ededee; box-shadow: 0 0 0 3px rgba(0,0,0,.6); }
.anat-range:focus { outline: none; }
@keyframes anat-blink { 0%, 45% { opacity: 1 } 55%, 100% { opacity: 0 } }
.anat-caret { animation: anat-blink 1.05s steps(1) infinite; }
`
