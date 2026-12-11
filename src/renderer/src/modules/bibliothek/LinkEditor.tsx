import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Bone, FileText, Link2, Plus, X } from 'lucide-react'
import type { ContentLink, LibraryDoc, ModuleId } from '@shared/api'
import { Button, cx } from '../../design/ui'
import { MODULES, moduleById } from '../registry'
import { CATALOG, displayName, structureById } from '../../content/anatomie'
import { useNav } from '../../lib/nav'
import { fold } from '../notizen/logic'

/** Module, mit denen Dokumente und Notizen verknüpft werden können (Lernmodule aus der Registry). */
export const LINKABLE: ModuleId[] = MODULES.map((m) => m.id).filter((id) => !['dashboard', 'statistik', 'einstellungen', 'bibliothek', 'notizen'].includes(id))

export function linkLabel(l: ContentLink, docs?: LibraryDoc[]): string {
  const parts: string[] = [moduleById(l.module).label]
  const s = l.structureId ? structureById(l.structureId) : undefined
  if (s) parts.push(displayName(s))
  else if (l.structureId) parts.push(l.structureId)
  if (l.topic) parts.push(l.topic)
  if (l.docId) parts.push(docs?.find((d) => d.id === l.docId)?.title ?? 'Dokument')
  return parts.join(' · ')
}

const sameLink = (a: ContentLink, b: ContentLink): boolean =>
  a.module === b.module && (a.topic ?? '') === (b.topic ?? '') && (a.structureId ?? '') === (b.structureId ?? '') && (a.docId ?? '') === (b.docId ?? '')

/** Navigiert zum verknüpften Inhalt (Anatomie-Struktur öffnet den Atlas, Dokument die Bibliothek). */
export function useOpenLink(): (l: ContentLink) => void {
  const go = useNav((s) => s.go)
  return (l) => {
    if (l.docId) go('bibliothek', { doc: l.docId })
    else if (l.module === 'anatomie' && l.structureId) go('anatomie', { structure: l.structureId })
    else go(l.module)
  }
}

export function LinkChips({ links, docs, onRemove, className }: { links: ContentLink[]; docs?: LibraryDoc[]; onRemove?: (i: number) => void; className?: string }) {
  const open = useOpenLink()
  const mod = (l: ContentLink) => moduleById(l.docId ? 'bibliothek' : l.module)
  return (
    <div className={cx('flex flex-wrap gap-1.5', className)}>
      {links.map((l, i) => {
        const Icon = l.docId ? FileText : l.structureId ? Bone : mod(l).icon
        return (
          <span key={i} className="group inline-flex max-w-full items-center gap-1 rounded-full bg-raised py-0.5 pl-2.5 pr-1 text-[12px] text-fg/85 hairline">
            <button onClick={() => open(l)} title="Öffnen" className="inline-flex min-w-0 items-center gap-1.5 hover:text-accent">
              <Icon size={12} className="shrink-0 text-accent" /><span className="truncate">{linkLabel(l, docs)}</span>
            </button>
            {onRemove
              ? <button onClick={() => onRemove(i)} aria-label="Verknüpfung entfernen" className="grid h-5 w-5 place-items-center rounded-full text-faint hover:bg-ink hover:text-fg"><X size={11} /></button>
              : <span className="w-1" />}
          </span>
        )
      })}
    </div>
  )
}

/** Verknüpfungen bearbeiten: Modul aus der Registry, optional Thema, bei Anatomie optional Struktur, optional Dokument. */
export function LinkEditor({ links, onChange, docs, excludeDocId }: {
  links: ContentLink[]; onChange: (l: ContentLink[]) => void; docs?: LibraryDoc[]; excludeDocId?: string
}) {
  const [open, setOpen] = useState(false)
  const [module, setModule] = useState<ModuleId>('anatomie')
  const [topic, setTopic] = useState('')
  const [q, setQ] = useState('')
  const [structureId, setStructureId] = useState<string | null>(null)
  const [docId, setDocId] = useState<string>('')

  const results = useMemo(() => {
    const f = fold(q).trim()
    if (module !== 'anatomie' || f.length < 2) return []
    return CATALOG.filter((s) => fold(`${s.de} ${s.la} ${s.side ?? ''} ${s.synonyms.de.join(' ')}`).includes(f)).slice(0, 8)
  }, [q, module])

  const reset = (): void => { setTopic(''); setQ(''); setStructureId(null); setDocId('') }
  const add = (): void => {
    const l: ContentLink = docId ? { module: 'bibliothek', docId } : { module }
    if (!docId) {
      if (topic.trim()) l.topic = topic.trim()
      if (module === 'anatomie' && structureId) l.structureId = structureId
    }
    if (!links.some((x) => sameLink(x, l))) onChange([...links, l])
    reset(); setOpen(false)
  }
  const s = structureId ? structureById(structureId) : undefined
  const sel = 'w-full rounded-xl bg-raised px-3 py-2 text-[13px] text-fg outline-none hairline focus:border-accent/50'
  const otherDocs = docs?.filter((d) => d.id !== excludeDocId) ?? []

  return (
    <div>
      {links.length > 0 && <LinkChips links={links} docs={docs} onRemove={(i) => onChange(links.filter((_, k) => k !== i))} className="mb-2.5" />}
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div key="form" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="space-y-2.5 rounded-2xl bg-ink/60 p-3.5 hairline">
              <label className="block">
                <span className="mb-1 block text-[11.5px] text-muted">Lernmodul</span>
                <select value={docId ? '__doc' : module} onChange={(e) => { if (e.target.value === '__doc') { setDocId(otherDocs[0]?.id ?? '') } else { setDocId(''); setModule(e.target.value as ModuleId); setStructureId(null); setQ('') } }} className={sel}>
                  {LINKABLE.map((id) => <option key={id} value={id}>{moduleById(id).label}</option>)}
                  {otherDocs.length > 0 && <option value="__doc">Dokument aus der Lernbibliothek</option>}
                </select>
              </label>
              {docId ? (
                <label className="block">
                  <span className="mb-1 block text-[11.5px] text-muted">Dokument</span>
                  <select value={docId} onChange={(e) => setDocId(e.target.value)} className={sel}>
                    {otherDocs.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
                  </select>
                </label>
              ) : (
                <>
                  {module === 'anatomie' && (
                    <div>
                      <span className="mb-1 block text-[11.5px] text-muted">Struktur im 3D-Atlas (optional)</span>
                      {s ? (
                        <div className="flex items-center justify-between rounded-xl bg-raised px-3 py-2 text-[13px] hairline">
                          <span><span className="text-fg">{displayName(s)}</span> <span className="text-faint">· {s.la}</span></span>
                          <button onClick={() => setStructureId(null)} aria-label="Struktur entfernen" className="text-faint hover:text-fg"><X size={13} /></button>
                        </div>
                      ) : (
                        <>
                          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="z. B. Femur, A. radialis, Herz" className={sel} />
                          {results.length > 0 && (
                            <ul className="mt-1.5 max-h-48 overflow-y-auto rounded-xl bg-raised p-1 hairline">
                              {results.map((r) => (
                                <li key={r.id}>
                                  <button onClick={() => { setStructureId(r.id); setQ('') }} className="flex w-full items-baseline justify-between gap-3 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] hover:bg-ink">
                                    <span className="text-fg">{displayName(r)}</span><span className="truncate text-[11.5px] text-faint">{r.la}</span>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      )}
                    </div>
                  )}
                  <label className="block">
                    <span className="mb-1 block text-[11.5px] text-muted">Thema (optional)</span>
                    <input value={topic} onChange={(e) => setTopic(e.target.value.slice(0, 120))} placeholder="z. B. Pulstaststellen, Herzinsuffizienz" className={sel} />
                  </label>
                </>
              )}
              <div className="flex justify-end gap-2 pt-1">
                <Button size="sm" variant="ghost" onClick={() => { reset(); setOpen(false) }}>Abbrechen</Button>
                <Button size="sm" variant="primary" onClick={add} disabled={!!docId && !otherDocs.length}>Verknüpfen</Button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="btn" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Button size="sm" variant="ghost" icon={links.length ? <Plus size={13} /> : <Link2 size={13} />} onClick={() => setOpen(true)} className="-ml-2">
              {links.length ? 'Weitere Verknüpfung' : 'Mit Lernmodul verknüpfen'}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Tag-Eingabe: Enter oder Komma fügt hinzu, Rücktaste entfernt den letzten. */
export function TagInput({ tags, onChange, placeholder = 'Tag hinzufügen', suggestions = [] }: { tags: string[]; onChange: (t: string[]) => void; placeholder?: string; suggestions?: string[] }) {
  const [v, setV] = useState('')
  const add = (raw: string): void => {
    const t = raw.trim().replace(/^#/, '').slice(0, 40)
    if (t && !tags.includes(t) && tags.length < 30) onChange([...tags, t])
    setV('')
  }
  const listId = useMemo(() => `tags-${Math.random().toString(36).slice(2)}`, [])
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-raised px-2 py-1.5 hairline focus-within:border-accent/50">
      {tags.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-full bg-accent-dim py-0.5 pl-2 pr-1 text-[11.5px] text-accent">
          #{t}
          <button onClick={() => onChange(tags.filter((x) => x !== t))} aria-label={`Tag ${t} entfernen`} className="grid h-4 w-4 place-items-center rounded-full hover:bg-accent/20"><X size={10} /></button>
        </span>
      ))}
      <input value={v} list={listId} onChange={(e) => { if (e.target.value.endsWith(',')) add(e.target.value.slice(0, -1)); else setV(e.target.value) }}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(v) } if (e.key === 'Backspace' && !v && tags.length) onChange(tags.slice(0, -1)) }}
        onBlur={() => v && add(v)} placeholder={tags.length ? '' : placeholder}
        className="min-w-24 flex-1 bg-transparent px-1 py-0.5 text-[12.5px] text-fg outline-none placeholder:text-faint" />
      <datalist id={listId}>{suggestions.filter((s) => !tags.includes(s)).map((s) => <option key={s} value={s} />)}</datalist>
    </div>
  )
}
