import { motion } from 'motion/react'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { MODULES } from '../modules/registry'
import { useNav } from '../lib/nav'
import { useSettings } from '../lib/settings'
import { cx } from '../design/ui'
import { Logo } from './Logo'

const GROUPS: { label?: string; ids: string[] }[] = [
  { ids: ['dashboard'] },
  { label: 'Grundlagen', ids: ['anatomie', 'physiologie', 'krankheitslehre', 'pharmakologie'] },
  { label: 'Pflege', ids: ['pflegewissenschaft', 'kommunikation', 'massnahmen', 'notfall', 'faelle'] },
  { label: 'Lernen', ids: ['karteikarten', 'pruefung', 'bibliothek', 'notizen', 'statistik'] }
]

export function Sidebar() {
  const { route, go } = useNav()
  const collapsed = useSettings((s) => s.sidebarCollapsed)
  const set = useSettings((s) => s.set)
  const settings = MODULES.find((m) => m.id === 'einstellungen')!

  const Item = ({ id }: { id: string }) => {
    const m = MODULES.find((x) => x.id === id)!
    const active = route === m.id
    const Icon = m.icon
    return (
      <button
        onClick={() => go(m.id)}
        title={collapsed ? m.label + (m.status === 'planned' ? ' (in Entwicklung)' : '') : undefined}
        className={cx('no-drag group relative flex h-9 w-full items-center gap-3 rounded-xl px-2.5 text-[13.5px] transition-colors',
          active ? 'text-fg' : 'text-muted hover:text-fg')}
      >
        {active && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-xl bg-raised hairline" transition={{ type: 'spring', stiffness: 500, damping: 42 }} />}
        <Icon size={17} strokeWidth={1.6} className={cx('relative shrink-0', active && 'text-accent')} />
        {!collapsed && <span className="relative truncate">{m.label}</span>}
        {!collapsed && m.status === 'planned' && <span className="relative ml-auto rounded-full px-1.5 text-[10px] text-faint hairline">bald</span>}
      </button>
    )
  }

  return (
    <motion.aside animate={{ width: collapsed ? 68 : 248 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="drag relative flex h-full shrink-0 flex-col border-r border-line bg-ground">
      <div className={cx('flex h-[72px] items-center pt-4', collapsed ? 'justify-center' : 'px-5')}>
        <Logo size={26} />
        {!collapsed && (
          <div className="ml-2.5 leading-tight">
            <div className="text-[14px] font-semibold tracking-tight">MedLearn</div>
            <div className="text-[10.5px] tracking-wide text-faint">Anatomy &amp; Nursing Academy</div>
          </div>
        )}
      </div>
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {GROUPS.map((g, i) => (
          <div key={i}>
            {g.label && !collapsed && <div className="mb-1.5 px-2.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-faint">{g.label}</div>}
            {g.label && collapsed && <div className="mx-auto mb-2 h-px w-6 bg-line" />}
            <div className="space-y-0.5">{g.ids.map((id) => <Item key={id} id={id} />)}</div>
          </div>
        ))}
      </nav>
      <div className="space-y-0.5 border-t border-line px-3 py-3">
        <Item id={settings.id} />
        <button onClick={() => set('sidebarCollapsed', !collapsed)}
          className="no-drag flex h-9 w-full items-center gap-3 rounded-xl px-2.5 text-[13px] text-faint hover:text-fg">
          {collapsed ? <PanelLeftOpen size={17} strokeWidth={1.6} /> : <PanelLeftClose size={17} strokeWidth={1.6} />}
          {!collapsed && 'Einklappen'}
        </button>
      </div>
    </motion.aside>
  )
}
