import { motion } from 'motion/react'
import type { ReactNode, ButtonHTMLAttributes } from 'react'
import { BookOpenCheck, FlaskConical, ExternalLink } from 'lucide-react'
import type { ContentMeta } from '@shared/content'

export const cx = (...c: (string | false | null | undefined)[]): string => c.filter(Boolean).join(' ')

/* ---------- Layout ---------- */

export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cx('h-full overflow-y-auto px-12 pb-16 pt-14 max-2xl:px-8', className)}
    >
      <div className="mx-auto max-w-[1480px]">{children}</div>
    </motion.div>
  )
}

export function PageHeader({ eyebrow, title, subtitle, right }: { eyebrow?: string; title: ReactNode; subtitle?: ReactNode; right?: ReactNode }) {
  return (
    <header className="mb-10 flex items-end justify-between gap-8">
      <div>
        {eyebrow && <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{eyebrow}</div>}
        <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-0.01em] text-fg">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{subtitle}</p>}
      </div>
      {right && <div className="no-drag shrink-0">{right}</div>}
    </header>
  )
}

export function Panel({ children, className, title, action, pad = true }: { children: ReactNode; className?: string; title?: ReactNode; action?: ReactNode; pad?: boolean }) {
  return (
    <section className={cx('rounded-[var(--radius-card)] bg-surface hairline', pad && 'p-6', className)}>
      {(title || action) && (
        <div className={cx('mb-5 flex items-center justify-between', !pad && 'px-6 pt-6')}>
          <h2 className="text-[13px] font-medium tracking-wide text-muted">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

/* ---------- Bedienelemente ---------- */

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'subtle' | 'danger'; size?: 'sm' | 'md' | 'lg'; icon?: ReactNode }
export function Button({ variant = 'subtle', size = 'md', icon, className, children, ...rest }: BtnProps) {
  return (
    <button
      {...rest}
      className={cx(
        'no-drag inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background,color,box-shadow,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60',
        size === 'sm' && 'h-8 px-3.5 text-[12.5px]',
        size === 'md' && 'h-10 px-5 text-[13.5px]',
        size === 'lg' && 'h-12 px-7 text-[15px]',
        variant === 'primary' && 'bg-fg text-ink hover:bg-fg/90',
        variant === 'subtle' && 'bg-raised text-fg hairline hover:border-line-strong hover:bg-raised/80',
        variant === 'ghost' && 'text-muted hover:bg-raised hover:text-fg',
        variant === 'danger' && 'bg-err/10 text-err hover:bg-err/20',
        className
      )}
    >
      {icon}
      {children}
    </button>
  )
}

export function Segmented<T extends string>({ value, options, onChange, size = 'md' }: { value: T; options: { value: T; label: ReactNode }[]; onChange: (v: T) => void; size?: 'sm' | 'md' }) {
  return (
    <div className="no-drag inline-flex rounded-full bg-raised p-1 hairline">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cx(
            'relative rounded-full font-medium transition-colors',
            size === 'sm' ? 'h-7 px-3 text-[12px]' : 'h-8 px-4 text-[13px]',
            value === o.value ? 'text-ink' : 'text-muted hover:text-fg'
          )}
        >
          {value === o.value && <motion.span layoutId={`seg-${options.map((x) => x.value).join()}`} className="absolute inset-0 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  )
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cx('no-drag relative h-6 w-11 rounded-full transition-colors', checked ? 'bg-accent' : 'bg-line-strong')}>
      <motion.span layout transition={{ type: 'spring', stiffness: 600, damping: 35 }}
        className={cx('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow', checked ? 'right-0.5' : 'left-0.5')} />
    </button>
  )
}

export function Pill({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'neutral' | 'accent' | 'ok' | 'warn' | 'err' | 'anat'; className?: string }) {
  return (
    <span className={cx(
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-medium',
      tone === 'neutral' && 'bg-raised text-muted hairline',
      tone === 'accent' && 'bg-accent-dim text-accent',
      tone === 'ok' && 'bg-ok/10 text-ok',
      tone === 'warn' && 'bg-warn/10 text-warn',
      tone === 'err' && 'bg-err/10 text-err',
      tone === 'anat' && 'bg-anat/10 text-anat',
      className
    )}>{children}</span>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="num rounded-md bg-raised px-1.5 py-0.5 text-[11px] text-muted hairline">{children}</kbd>
}

/* ---------- Fortschritt ---------- */

export function ProgressRing({ value, size = 64, stroke = 5, color = 'var(--color-accent)', children }: { value: number; size?: number; stroke?: number; color?: string; children?: ReactNode }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const v = Math.max(0, Math.min(1, value))
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-line-strong)" strokeWidth={stroke} />
        <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - v) }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}

export function Bar({ value, color = 'var(--color-accent)', className }: { value: number; color?: string; className?: string }) {
  return (
    <div className={cx('h-1.5 overflow-hidden rounded-full bg-line-strong', className)}>
      <motion.div className="h-full rounded-full" style={{ background: color }} initial={{ width: 0 }} animate={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
    </div>
  )
}

export function Stat({ label, value, unit, hint }: { label: string; value: ReactNode; unit?: string; hint?: ReactNode }) {
  return (
    <div>
      <div className="text-[12px] text-muted">{label}</div>
      <div className="mt-1.5 flex items-baseline gap-1.5">
        <span className="num text-[28px] font-medium tracking-tight text-fg">{value}</span>
        {unit && <span className="text-[13px] text-muted">{unit}</span>}
      </div>
      {hint && <div className="mt-1 text-[12px] text-faint">{hint}</div>}
    </div>
  )
}

/* ---------- Qualitätssicherung ---------- */

export function StatusBadge({ status }: { status: ContentMeta['status'] }) {
  return status === 'geprueft'
    ? <Pill tone="ok"><BookOpenCheck size={12} /> fachlich geprüft</Pill>
    : <Pill tone="warn"><FlaskConical size={12} /> Entwurf – nicht fachlich geprüft</Pill>
}

/** Quellenangabe, Aktualitätsstand und Prüfstatus eines Lerninhalts. */
export function SourceNote({ meta, className }: { meta: ContentMeta; className?: string }) {
  return (
    <div className={cx('rounded-2xl bg-raised/60 p-4 text-[12px] leading-relaxed text-muted hairline', className)}>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <StatusBadge status={meta.status} />
        <span className="text-faint">Stand {meta.stand}</span>
      </div>
      <ul className="space-y-1">
        {meta.sources.map((s, i) => (
          <li key={i} className="flex gap-1.5">
            <span className="text-faint">{i + 1}.</span>
            <span>
              {s.title}
              {s.license && <span className="text-faint"> · {s.license}</span>}
              {s.url && (
                <button onClick={() => window.medlearn.app.openExternal(s.url!)} className="ml-1 inline-flex items-center gap-0.5 text-accent hover:underline">
                  Link <ExternalLink size={10} />
                </button>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Empty({ icon, title, children }: { icon?: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="grid place-items-center rounded-[var(--radius-card)] border border-dashed border-line-strong px-8 py-14 text-center">
      {icon && <div className="mb-4 text-faint">{icon}</div>}
      <div className="text-[15px] font-medium text-fg">{title}</div>
      {children && <div className="mt-2 max-w-md text-[13px] leading-relaxed text-muted">{children}</div>}
    </div>
  )
}
