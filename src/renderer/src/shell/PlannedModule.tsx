import { Construction } from 'lucide-react'
import type { ModuleDef } from '../modules/registry'
import { Page, PageHeader, Panel, Pill } from '../design/ui'

/** Ehrlich gekennzeichnete Seite für Module, die noch nicht im aktuellen Release enthalten sind. */
export function PlannedModule({ mod }: { mod: ModuleDef }) {
  const Icon = mod.icon
  return (
    <Page>
      <PageHeader eyebrow="In Entwicklung" title={mod.label}
        subtitle="Dieses Modul ist noch nicht Teil des aktuellen Releases. Es gibt hier bewusst keine Platzhalter-Funktionen." right={<Pill tone="warn"><Construction size={12} /> Geplant</Pill>} />
      <Panel title="Geplanter Umfang" className="max-w-3xl">
        <div className="flex gap-6">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-raised hairline"><Icon size={24} strokeWidth={1.5} className="text-accent" /></div>
          <ul className="space-y-2.5 text-[14px] text-muted">
            {mod.planned?.map((p) => <li key={p} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />{p}</li>)}
          </ul>
        </div>
      </Panel>
    </Page>
  )
}
