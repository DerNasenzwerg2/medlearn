import { memo } from 'react'
import { cx } from '../../design/ui'

/** QWERTZ-Layout (deutsche Tastatur). value = gesendetes Zeichen bzw. Steuertaste. */
interface K { label: string; value: string; w?: number }
const c = (s: string): K[] => Array.from(s).map((ch) => ({ label: ch, value: ch }))
const ROWS: K[][] = [
  [...c('^1234567890ß´'), { label: 'entf', value: 'Backspace', w: 1.6 }],
  [{ label: 'tab', value: 'Tab', w: 1.45 }, ...c('qwertzuiopü+')],
  [{ label: 'caps', value: 'CapsLock', w: 1.75 }, ...c('asdfghjklöä#'), { label: 'enter', value: 'Enter', w: 1.55 }],
  [{ label: 'shift', value: 'Shift', w: 1.3 }, ...c('<yxcvbnm,.-'), { label: 'shift', value: 'Shift', w: 2.3 }],
  [{ label: '', value: ' ', w: 7 }]
]

interface Props {
  /** nächste erwartete Taste (Zeichen klein oder 'Backspace'/'Enter') */
  next: string | null
  /** zuletzt gedrückte Taste, n wechselt bei jedem Druck (für das kurze Aufleuchten) */
  pressed: { key: string; n: number } | null
  onKey: (value: string) => void
}

const UNIT = 44
const GAP = 6

export const Keyboard = memo(function Keyboard({ next, pressed, onKey }: Props) {
  const nextKey = next === null ? null : next.length === 1 ? next.toLowerCase() : next
  return (
    <div className="no-drag inline-flex select-none flex-col items-center" style={{ gap: GAP }}>
      {ROWS.map((row, r) => (
        <div key={r} className="flex" style={{ gap: GAP }}>
          {row.map((k, i) => {
            const isNext = nextKey !== null && k.value === nextKey
            const flash = pressed && (pressed.key.length === 1 ? pressed.key.toLowerCase() : pressed.key) === k.value
            const disabled = k.value === 'Shift' || k.value === 'CapsLock'
            return (
              <button key={`${r}-${i}-${flash ? pressed?.n : 0}`} tabIndex={-1} onMouseDown={(e) => e.preventDefault()}
                onClick={() => !disabled && onKey(k.value)}
                className={cx(
                  'relative grid place-items-center rounded-[9px] text-[12px] transition-colors duration-150',
                  k.label.length > 1 ? 'text-[10.5px] tracking-wide text-white/35' : 'text-white/60',
                  'bg-[#121214] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]',
                  isNext ? 'border border-[#ff4d4d] text-white' : 'border border-white/[0.06]',
                  !disabled && 'hover:bg-[#1a1a1d]',
                  flash && 'anat-key-flash'
                )}
                style={{ width: UNIT * (k.w ?? 1) + GAP * ((k.w ?? 1) - 1), height: 40 }}>
                {k.label}
              </button>
            )
          })}
        </div>
      ))}
      <style>{`.anat-key-flash { animation: anat-key 260ms ease-out; } @keyframes anat-key { 0% { background: rgba(255,255,255,0.32); color: #000 } 100% { background: #121214 } }`}</style>
    </div>
  )
})
