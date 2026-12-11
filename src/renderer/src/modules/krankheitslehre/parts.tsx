// Gemeinsame Bausteine des Moduls „Krankheitslehre“.
import type { ReactNode } from 'react'
import {
  Baby, Bone, Brain, Bug, Droplets, FlaskConical, HeartHandshake, HeartPulse, Hourglass, MonitorDot, Ribbon, Scissors, Utensils, Wind,
  type LucideIcon
} from 'lucide-react'
import type { FachbereichId } from '../../content/krankheitslehre'

export const EASE = [0.22, 1, 0.36, 1] as const

export const FACH_ICON: Record<FachbereichId, LucideIcon> = {
  kardiologie: HeartPulse,
  pneumologie: Wind,
  neurologie: Brain,
  gastroenterologie: Utensils,
  nephrologie: Droplets,
  endokrinologie: FlaskConical,
  chirurgie: Scissors,
  orthopaedie: Bone,
  psychiatrie: HeartHandshake,
  paediatrie: Baby,
  geriatrie: Hourglass,
  onkologie: Ribbon,
  infektiologie: Bug,
  intensivmedizin: MonitorDot
}

/** Überzeile (11 px, Versalien, Sperrung) */
export function Ueberzeile({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`text-[11px] font-medium uppercase tracking-[0.18em] text-muted ${className ?? ''}`}>{children}</div>
}

/** Stellt „Label: Text“ mit hervorgehobenem Label dar, wenn das Label kurz ist */
export function Punkttext({ text }: { text: string }) {
  const i = text.indexOf(': ')
  if (i > 0 && i <= 34 && !text.slice(0, i).includes('(')) {
    return <><span className="font-medium text-fg">{text.slice(0, i)}:</span> {text.slice(i + 2)}</>
  }
  return <>{text}</>
}

export const inputCls = 'no-drag h-11 w-full rounded-xl bg-raised px-4 text-[14px] text-fg outline-none transition-colors hairline placeholder:text-faint focus:border-line-strong focus-visible:ring-2 focus-visible:ring-accent/40'
