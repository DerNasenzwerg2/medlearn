import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  FileText, FileImage, FileType2, Upload, Search, Star, LayoutGrid, List, X, Trash2, BookOpen, FolderOpen, HardDriveDownload,
  TriangleAlert, Sparkles, NotebookPen, Library as LibraryIcon, ArrowDownWideNarrow
} from 'lucide-react'
import type { LibraryDoc, ModuleId } from '@shared/api'
import { Button, Empty, Page, PageHeader, Pill, Segmented, cx } from '../../design/ui'
import { api } from '../../lib/api'
import { useNav } from '../../lib/nav'
import { moduleById } from '../registry'
import { Confirm } from '../karteikarten/Dialog'
import { fold } from '../notizen/logic'
import { LINKABLE, LinkEditor, TagInput } from './LinkEditor'
import { getThumb, type Thumb } from './thumbs'
import { DocViewer } from './Viewer'
import { KIND_LABEL, formatBytes, formatDate, useLib } from './store'

type Kind = 'all' | LibraryDoc['kind']
type Sort = 'added' | 'opened' | 'title'
const KIND_ICON = { pdf: FileText, image: FileImage, text: FileType2 } as const

export default function Bibliothek() {
  const { docs, loaded, load, error } = useLib()
  const params = useNav((s) => s.params)
  const [openId, setOpenId] = useState<string | null>(null)
  const [selId, setSelId] = useState<string | null>(null)
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null)

  useEffect(() => { void load() }, [load])
  // Einstieg von außen: { doc: id } öffnet das Dokument (z. B. aus einer Notiz)
  useEffect(() => {
    if (params.doc) { setSelId(params.doc); setOpenId(params.doc) } else setOpenId(null)
  }, [params])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 6000)
    return () => clearTimeout(t)
  }, [toast])

  const open = openId ? docs.find((d) => d.id === openId) : undefined

  return (
    <>
      <AnimatePresence mode="wait">
        {open ? (
          <DocViewer key={`v-${open.id}`} doc={open} onClose={() => setOpenId(null)} />
        ) : (
          <Page key="list">
            {!loaded ? <div className="h-[60vh]" /> : error ? <Empty title="Bibliothek konnte nicht geladen werden">{error}</Empty> : (
              <Overview selId={selId} setSelId={setSelId} onOpen={(id) => { setSelId(id); setOpenId(id) }} notify={(text, ok = true) => setToast({ text, ok })} />
            )}
          </Page>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            className={cx('glass fixed bottom-8 left-1/2 z-40 flex max-w-[640px] -translate-x-1/2 items-center gap-3 rounded-full px-5 py-2.5 text-[13px] shadow-xl', toast.ok ? 'text-fg' : 'text-err')}>
            {toast.text}
            <button aria-label="Hinweis schließen" onClick={() => setToast(null)} className="text-faint hover:text-fg"><X size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ------------------------------------------------------------------ Übersicht */

function Overview({ selId, setSelId, onOpen, notify }: { selId: string | null; setSelId: (id: string | null) => void; onOpen: (id: string) => void; notify: (t: string, ok?: boolean) => void }) {
  const { docs, importFiles } = useLib()
  const [q, setQ] = useState('')
  const [kind, setKind] = useState<Kind>('all')
  const [cat, setCat] = useState('')
  const [mod, setMod] = useState<ModuleId | ''>('')
  const [favOnly, setFavOnly] = useState(false)
  const [sort, setSort] = useState<Sort>('added')
  const [layout, setLayout] = useState<'grid' | 'list'>(() => (localStorage.getItem('bibliothek.layout') === 'list' ? 'list' : 'grid'))
  const [busy, setBusy] = useState(false)
  useEffect(() => localStorage.setItem('bibliothek.layout', layout), [layout])

  const categories = useMemo(() => [...new Set(docs.map((d) => d.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'de')), [docs])
  const linkedModules = useMemo(() => LINKABLE.filter((m) => docs.some((d) => d.links.some((l) => l.module === m))), [docs])
  const allTags = useMemo(() => [...new Set(docs.flatMap((d) => d.tags))].sort(), [docs])

  const list = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean)
    const r = docs.filter((d) =>
      (kind === 'all' || d.kind === kind) && (!cat || d.category === cat) && (!mod || d.links.some((l) => l.module === mod)) && (!favOnly || d.favorite) &&
      words.every((w) => fold(`${d.title} ${d.originalName} ${d.category} ${d.tags.join(' ')}`).includes(w)))
    return r.sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title, 'de') : sort === 'opened' ? (b.lastOpened ?? 0) - (a.lastOpened ?? 0) : b.createdAt - a.createdAt)
  }, [docs, q, kind, cat, mod, favOnly, sort])

  const sel = selId ? docs.find((d) => d.id === selId) : undefined
  const totalBytes = docs.reduce((n, d) => n + d.size, 0)
  const missing = docs.filter((d) => d.missing).length

  const doImport = async (): Promise<void> => {
    setBusy(true)
    try {
      const r = await importFiles()
      if (!r) return
      const parts: string[] = []
      if (r.added.length) parts.push(`${r.added.length} ${r.added.length === 1 ? 'Datei' : 'Dateien'} importiert`)
      if (r.restored.length) parts.push(`${r.restored.length} wiederhergestellt`)
      if (r.duplicates.length) parts.push(`${r.duplicates.length} bereits vorhanden („${r.duplicates[0].title}“${r.duplicates.length > 1 ? ' …' : ''})`)
      if (r.errors.length) parts.push(`${r.errors.length} abgelehnt: ${r.errors[0].name} – ${r.errors[0].message}`)
      notify(parts.join(' · ') || 'Nichts importiert.', !r.errors.length)
      if (r.added.length === 1) setSelId(r.added[0].id)
    } catch (e) {
      notify((e as Error).message, false)
    } finally { setBusy(false) }
  }
  const exportFiles = async (): Promise<void> => {
    const r = await api.library.exportFiles()
    if (r.ok) notify(`${r.count} ${r.count === 1 ? 'Datei' : 'Dateien'} gesichert nach ${r.path}`)
  }

  return (
    <>
      <PageHeader eyebrow="Eigene Materialien" title="Lernbibliothek"
        subtitle="Skripte, Arbeitsblätter, Bilder und Lernnotizen aus dem Unterricht – lokal gespeichert, mit Lernmodulen verknüpft und direkt hier lesbar."
        right={<Button variant="primary" icon={<Upload size={15} />} onClick={() => void doImport()} disabled={busy}>{busy ? 'Importiere …' : 'Dateien importieren'}</Button>} />

      {docs.length === 0 ? (
        <div className="grid grid-cols-[1fr_360px] gap-6 max-xl:grid-cols-1">
          <button onClick={() => void doImport()} className="group grid place-items-center rounded-[var(--radius-card)] border border-dashed border-line-strong px-8 py-20 text-center transition-colors hover:border-accent/50 hover:bg-surface">
            <div>
              <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-raised text-accent hairline transition-transform group-hover:-translate-y-0.5"><LibraryIcon size={26} strokeWidth={1.5} /></div>
              <div className="font-serif text-[30px] leading-tight text-fg">Noch keine Dokumente</div>
              <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">
                PDF, PNG, JPG, TXT oder Markdown auswählen. Die Dateien werden in den MedLearn-Datenordner kopiert – das Original bleibt unverändert.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-accent"><Upload size={15} /> Dateien auswählen</div>
            </div>
          </button>
          <InfoColumn count={0} bytes={0} onExportFiles={exportFiles} />
        </div>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)_360px] items-start gap-6 max-xl:grid-cols-1">
          <div className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <div className="relative w-64">
                <Search size={14} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Titel, Kategorie, Tag"
                  className="h-10 w-full rounded-full bg-raised pl-9 pr-4 text-[13px] text-fg outline-none hairline placeholder:text-faint focus:border-accent/50" />
              </div>
              <Segmented size="sm" value={kind} onChange={setKind}
                options={[{ value: 'all', label: 'Alle' }, { value: 'pdf', label: 'PDF' }, { value: 'image', label: 'Bilder' }, { value: 'text', label: 'Text' }]} />
              {categories.length > 0 && (
                <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Kategorie" className="h-9 rounded-full bg-raised px-3.5 text-[12.5px] text-fg outline-none hairline">
                  <option value="">Alle Kategorien</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              )}
              {linkedModules.length > 0 && (
                <select value={mod} onChange={(e) => setMod(e.target.value as ModuleId | '')} aria-label="Lernmodul" className="h-9 rounded-full bg-raised px-3.5 text-[12.5px] text-fg outline-none hairline">
                  <option value="">Alle Module</option>
                  {linkedModules.map((m) => <option key={m} value={m}>{moduleById(m).label}</option>)}
                </select>
              )}
              <button onClick={() => setFavOnly(!favOnly)} aria-pressed={favOnly}
                className={cx('inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-medium hairline transition-colors', favOnly ? 'bg-warn/10 text-warn' : 'bg-raised text-muted hover:text-fg')}>
                <Star size={13} fill={favOnly ? 'currentColor' : 'none'} /> Favoriten
              </button>
              <div className="ml-auto flex items-center gap-2">
                <label className="inline-flex h-9 items-center gap-1.5 rounded-full bg-raised pl-3 pr-1 text-[12.5px] text-muted hairline">
                  <ArrowDownWideNarrow size={13} />
                  <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sortierung" className="h-8 bg-transparent pr-2 text-fg outline-none">
                    <option value="added">Zuletzt hinzugefügt</option>
                    <option value="opened">Zuletzt geöffnet</option>
                    <option value="title">Titel A–Z</option>
                  </select>
                </label>
                <Segmented size="sm" value={layout} onChange={setLayout}
                  options={[{ value: 'grid', label: <LayoutGrid size={14} aria-label="Raster" /> }, { value: 'list', label: <List size={14} aria-label="Liste" /> }]} />
              </div>
            </div>

            {list.length === 0 ? (
              <Empty icon={<Search size={22} />} title="Keine passenden Dokumente">Filter zurücksetzen oder anderen Suchbegriff wählen.</Empty>
            ) : layout === 'grid' ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
                {list.map((d, i) => <GridCard key={d.id} d={d} i={i} selected={d.id === selId} onSelect={() => setSelId(d.id)} onOpen={() => onOpen(d.id)} />)}
              </div>
            ) : (
              <div className="overflow-hidden rounded-[var(--radius-card)] bg-surface hairline">
                <div className="grid grid-cols-[minmax(0,1fr)_120px_90px_110px_110px] gap-4 border-b border-line px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-faint">
                  <span>Titel</span><span>Kategorie</span><span className="text-right">Größe</span><span>Fortschritt</span><span>Geöffnet</span>
                </div>
                {list.map((d) => <ListRow key={d.id} d={d} selected={d.id === selId} onSelect={() => setSelId(d.id)} onOpen={() => onOpen(d.id)} />)}
              </div>
            )}
          </div>

          <div className="sticky top-0 space-y-4">
            <AnimatePresence mode="wait">
              {sel ? (
                <Detail key={sel.id} d={sel} categories={categories} allTags={allTags} onOpen={() => onOpen(sel.id)} onClose={() => setSelId(null)} notify={notify} />
              ) : (
                <motion.div key="info" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <InfoColumn count={docs.length} bytes={totalBytes} missing={missing} onExportFiles={exportFiles} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ Karten und Zeilen */

function useThumb(d: LibraryDoc): Thumb {
  const [t, setT] = useState<Thumb>(null)
  const ref = useRef(true)
  useEffect(() => {
    ref.current = true
    void getThumb(d).then((x) => ref.current && setT(x))
    return () => { ref.current = false }
  }, [d])
  return t
}

function progressOf(d: LibraryDoc): number | null {
  return d.kind === 'pdf' && d.pages && d.progressPage ? Math.min(1, d.progressPage / d.pages) : null
}

function GridCard({ d, i, selected, onSelect, onOpen }: { d: LibraryDoc; i: number; selected: boolean; onSelect: () => void; onOpen: () => void }) {
  const thumb = useThumb(d)
  const Icon = KIND_ICON[d.kind]
  const p = progressOf(d)
  return (
    <motion.button layout="position" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: Math.min(i, 12) * 0.03 }}
      onClick={onSelect} onDoubleClick={onOpen}
      className={cx('group flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-surface text-left transition-[border-color,transform] duration-200 hover:-translate-y-0.5',
        selected ? 'border border-accent/60' : 'hairline hover:border-line-strong')}>
      <div className="relative h-44 overflow-hidden border-b border-line bg-raised">
        {thumb?.kind === 'image' ? (
          <img src={thumb.url} alt="" draggable={false} className={cx('h-full w-full', d.kind === 'pdf' ? 'object-cover object-top' : 'object-cover')} />
        ) : thumb?.kind === 'text' ? (
          <div className="h-full overflow-hidden whitespace-pre-line break-words px-4 pb-3 pt-10 font-mono text-[10px] leading-[1.6] text-muted">{thumb.text}</div>
        ) : (
          <div className="grid h-full place-items-center text-faint"><Icon size={34} strokeWidth={1.2} /></div>
        )}
        <span className="absolute left-2.5 top-2.5 rounded-full bg-black/70 px-2 py-0.5 text-[10.5px] font-medium tracking-wide text-white/85 backdrop-blur">{KIND_LABEL[d.kind]}</span>
        {d.favorite && <Star size={14} fill="currentColor" className="absolute right-3 top-3 text-warn drop-shadow" />}
        {d.missing && <span className="absolute inset-x-0 bottom-0 bg-err/90 px-3 py-1 text-[11px] font-medium text-white">Datei fehlt</span>}
      </div>
      <div className="flex flex-1 flex-col px-4 pb-3.5 pt-3">
        <div className="line-clamp-2 text-[13.5px] font-medium leading-snug text-fg">{d.title}</div>
        <div className="mt-1 flex items-center gap-1.5 text-[11.5px] text-faint">
          {d.category ? <span className="truncate">{d.category}</span> : <span className="num">{formatBytes(d.size)}</span>}
          {d.kind === 'pdf' && d.pages && <><span>·</span><span className="num shrink-0">{d.pages} S.</span></>}
        </div>
        {p !== null && (
          <div className="mt-2.5 flex items-center gap-2">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-line-strong"><div className="h-full rounded-full bg-accent" style={{ width: `${p * 100}%` }} /></div>
            <span className="num text-[10.5px] text-muted">S. {d.progressPage}</span>
          </div>
        )}
      </div>
    </motion.button>
  )
}

function ListRow({ d, selected, onSelect, onOpen }: { d: LibraryDoc; selected: boolean; onSelect: () => void; onOpen: () => void }) {
  const Icon = KIND_ICON[d.kind]
  const p = progressOf(d)
  return (
    <button onClick={onSelect} onDoubleClick={onOpen}
      className={cx('grid w-full grid-cols-[minmax(0,1fr)_120px_90px_110px_110px] items-center gap-4 border-b border-line px-5 py-3 text-left text-[13px] transition-colors last:border-b-0',
        selected ? 'bg-accent-dim' : 'hover:bg-raised')}>
      <span className="flex min-w-0 items-center gap-3">
        <Icon size={16} className={cx('shrink-0', d.missing ? 'text-err' : 'text-accent')} strokeWidth={1.6} />
        <span className="truncate text-fg">{d.title}</span>
        {d.favorite && <Star size={12} fill="currentColor" className="shrink-0 text-warn" />}
        {d.missing && <Pill tone="err">Datei fehlt</Pill>}
      </span>
      <span className="truncate text-muted">{d.category || '–'}</span>
      <span className="num text-right text-muted">{formatBytes(d.size)}</span>
      <span className="flex items-center gap-2">
        {p !== null ? <><span className="h-1 flex-1 overflow-hidden rounded-full bg-line-strong"><span className="block h-full rounded-full bg-accent" style={{ width: `${p * 100}%` }} /></span><span className="num text-[11px] text-muted">{Math.round(p * 100)} %</span></> : <span className="text-faint">–</span>}
      </span>
      <span className="num text-muted">{formatDate(d.lastOpened)}</span>
    </button>
  )
}

/* ------------------------------------------------------------------ Detailpanel */

function Detail({ d, categories, allTags, onOpen, onClose, notify }: {
  d: LibraryDoc; categories: string[]; allTags: string[]; onOpen: () => void; onClose: () => void; notify: (t: string, ok?: boolean) => void
}) {
  const { update, remove, docs } = useLib()
  const go = useNav((s) => s.go)
  const [title, setTitle] = useState(d.title)
  const [category, setCategory] = useState(d.category)
  const [confirm, setConfirm] = useState(false)
  useEffect(() => { setTitle(d.title); setCategory(d.category) }, [d.title, d.category])
  const save = (patch: Parameters<typeof update>[1]): void => { void update(d.id, patch).catch((e: Error) => notify(e.message, false)) }
  const Icon = KIND_ICON[d.kind]
  const p = progressOf(d)

  return (
    <motion.aside initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[var(--radius-card)] bg-surface hairline">
      <div className="flex items-start gap-3 px-6 pt-6">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-raised text-accent hairline"><Icon size={18} strokeWidth={1.6} /></div>
        <textarea value={title} rows={2} onChange={(e) => setTitle(e.target.value.replace(/\n/g, ''))} onBlur={() => title.trim() !== d.title && save({ title })}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur() } }} aria-label="Titel"
          className="min-w-0 flex-1 resize-none bg-transparent font-serif text-[24px] leading-[1.15] text-fg outline-none" />
        <button onClick={onClose} aria-label="Details schließen" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted hover:bg-raised hover:text-fg"><X size={15} /></button>
      </div>

      {d.missing && (
        <div className="mx-6 mt-4 flex gap-2.5 rounded-xl bg-err/10 p-3 text-[12.5px] leading-relaxed text-err">
          <TriangleAlert size={15} className="mt-0.5 shrink-0" />
          <span>Die Datei fehlt im Bibliotheksordner (z. B. nach Import einer Sicherung). Importiere dieselbe Datei erneut – sie wird anhand ihres Inhalts erkannt und wieder zugeordnet.</span>
        </div>
      )}

      <div className="mt-5 flex gap-2 px-6">
        <Button variant="primary" className="flex-1" icon={<BookOpen size={15} />} onClick={onOpen} disabled={d.missing}>
          {d.progressPage && d.progressPage > 1 ? `Weiterlesen · S. ${d.progressPage}` : 'Öffnen'}
        </Button>
        <button onClick={() => save({ favorite: !d.favorite })} aria-pressed={d.favorite} aria-label={d.favorite ? 'Favorit entfernen' : 'Als Favorit markieren'}
          className={cx('grid h-10 w-10 place-items-center rounded-full hairline transition-colors', d.favorite ? 'bg-warn/10 text-warn' : 'bg-raised text-muted hover:text-fg')}>
          <Star size={16} fill={d.favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <dl className="mx-6 mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 text-[12px]">
        <Meta label="Typ">{KIND_LABEL[d.kind]}{d.kind === 'pdf' && d.pages ? ` · ${d.pages} Seiten` : ''}</Meta>
        <Meta label="Größe"><span className="num">{formatBytes(d.size)}</span></Meta>
        <Meta label="Hinzugefügt"><span className="num">{formatDate(d.createdAt)}</span></Meta>
        <Meta label="Zuletzt geöffnet"><span className="num">{formatDate(d.lastOpened)}</span></Meta>
        {p !== null && <Meta label="Lesefortschritt" wide>
          <div className="mt-1 flex items-center gap-2"><div className="h-1 flex-1 overflow-hidden rounded-full bg-line-strong"><div className="h-full rounded-full bg-accent" style={{ width: `${p * 100}%` }} /></div><span className="num text-muted">Seite {d.progressPage} / {d.pages}</span></div>
        </Meta>}
        <Meta label="Originaldatei" wide><span className="break-all text-muted">{d.originalName}</span></Meta>
      </dl>

      <div className="space-y-5 px-6 py-5">
        <Section label="Kategorie">
          <input value={category} list="bib-categories" onChange={(e) => setCategory(e.target.value.slice(0, 80))} onBlur={() => category.trim() !== d.category && save({ category })}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} placeholder="z. B. Unterricht, Skript, Arbeitsblatt"
            className="w-full rounded-xl bg-raised px-3 py-2 text-[13px] text-fg outline-none hairline placeholder:text-faint focus:border-accent/50" />
          <datalist id="bib-categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        </Section>
        <Section label="Tags"><TagInput tags={d.tags} onChange={(tags) => save({ tags })} suggestions={allTags} /></Section>
        <Section label="Verknüpfte Lernmodule"><LinkEditor links={d.links} onChange={(links) => save({ links })} docs={docs} excludeDocId={d.id} /></Section>
      </div>

      <div className="flex items-center justify-between border-t border-line px-6 py-3.5">
        <Button size="sm" variant="ghost" icon={<NotebookPen size={13} />} onClick={() => go('notizen', { new: '1', doc: d.id })} className="-ml-2">Notiz anlegen</Button>
        <Button size="sm" variant="danger" icon={<Trash2 size={13} />} onClick={() => setConfirm(true)}>Entfernen</Button>
      </div>

      <Confirm open={confirm} title="Dokument entfernen?" confirmLabel="Endgültig entfernen" onClose={() => setConfirm(false)}
        onConfirm={() => { void remove(d.id).then(() => { onClose(); notify(`„${d.title}“ wurde entfernt.`) }, (e: Error) => notify(e.message, false)) }}>
        „{d.title}“ wird aus der Bibliothek entfernt und die Kopie im MedLearn-Datenordner gelöscht. Deine Originaldatei bleibt unberührt. Verknüpfungen aus Notizen zeigen danach ins Leere.
      </Confirm>
    </motion.aside>
  )
}

function Meta({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return <div className={cx(wide && 'col-span-2')}><dt className="text-faint">{label}</dt><dd className="mt-0.5 text-fg/90">{children}</dd></div>
}
function Section({ label, children }: { label: string; children: ReactNode }) {
  return <div><div className="mb-2 text-[11.5px] font-medium uppercase tracking-[0.12em] text-faint">{label}</div>{children}</div>
}

/* ------------------------------------------------------------------ Hinweise */

function InfoColumn({ count, bytes, missing = 0, onExportFiles }: { count: number; bytes: number; missing?: number; onExportFiles: () => void }) {
  return (
    <div className="space-y-4">
      {count > 0 && (
        <div className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
          <div className="text-[12px] text-muted">Gespeichert auf diesem Gerät</div>
          <div className="mt-2 flex items-baseline gap-2"><span className="num text-[30px] font-medium tracking-tight text-fg">{count}</span><span className="text-[13px] text-muted">{count === 1 ? 'Dokument' : 'Dokumente'}</span></div>
          <div className="num mt-1 text-[12px] text-faint">{formatBytes(bytes)}</div>
          {missing > 0 && <div className="mt-3 flex items-center gap-2 text-[12px] text-err"><TriangleAlert size={13} /> {missing} {missing === 1 ? 'Datei fehlt' : 'Dateien fehlen'}</div>}
          <p className="mt-4 text-[12px] leading-relaxed text-faint">Dokument anklicken für Details, Doppelklick zum Öffnen.</p>
        </div>
      )}
      <div className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
        <div className="flex items-center gap-2 text-[13px] font-medium text-fg"><HardDriveDownload size={15} className="text-accent" /> Sicherung der Dateien</div>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
          Der Export unter <span className="text-fg/90">Einstellungen → Daten & Sicherung</span> enthält Titel, Kategorien, Verknüpfungen und Lesefortschritt, aber <span className="text-fg/90">nicht die Dateien selbst</span>. Sichere sie zusätzlich in einen Ordner. Nach einer Wiederherstellung einfach dieselben Dateien erneut importieren – sie werden am Inhalt erkannt und ihren Einträgen wieder zugeordnet.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {count > 0 && <Button size="sm" icon={<HardDriveDownload size={13} />} onClick={onExportFiles}>Dateien in Ordner kopieren</Button>}
          <Button size="sm" variant="ghost" icon={<FolderOpen size={13} />} onClick={() => void api.library.openFolder()}>Bibliotheksordner</Button>
        </div>
      </div>
      <div className="rounded-[var(--radius-card)] border border-dashed border-line-strong p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[13px] font-medium text-fg/85"><Sparkles size={14} className="text-faint" /> KI-Fragengenerator</div>
          <Pill>geplant, optional</Pill>
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-faint">
          Lernfragen aus eigenen Dokumenten erzeugen – klar getrennt von geprüften Inhalten und nie Voraussetzung. In diesem Release nicht enthalten; MedLearn stellt keine Netzwerkverbindungen her.
        </p>
      </div>
      <div className="text-[11.5px] leading-relaxed text-faint">PDF, PNG, JPG (bis 100 MB) · TXT, Markdown (bis 5 MB, UTF-8)</div>
    </div>
  )
}

