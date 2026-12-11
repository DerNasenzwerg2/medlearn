import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Plus, Search, Pin, PinOff, Trash2, Layers, Heading1, Heading2, Bold, Italic, List, ListOrdered, ListChecks, Quote, X,
  NotebookPen, Check, LoaderCircle, Undo2, Columns2, Eye, PenLine, Hash
} from 'lucide-react'
import type { Deck, Note } from '@shared/api'
import { Button, Empty, Page, PageHeader, Segmented, cx } from '../../design/ui'
import { api } from '../../lib/api'
import { useNav } from '../../lib/nav'
import { newDeck } from '../../lib/fsrs'
import { Modal, Field, inputCls } from '../karteikarten/Dialog'
import { LinkChips, LinkEditor, TagInput } from '../bibliothek/LinkEditor'
import { useLib } from '../bibliothek/store'
import { Markdown } from './MarkdownView'
import { continueList, linePrefix, wrap, type Sel } from './editing'
import { filterNotes, newNote, noteTitle, noteToCard, relTime, sortNotes, type NoteSort } from './logic'
import { plainText, taskStats, toggleTask } from './markdown'
import { isEmptyNote, useNotes } from './store'

type Mode = 'split' | 'edit' | 'preview'
type Toast = { text: string; ok: boolean; undo?: () => void }

export default function Notizen() {
  const { notes, loaded, load, save, remove, error } = useNotes()
  const lib = useLib()
  const params = useNav((s) => s.params)
  const [selId, setSelId] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [tag, setTag] = useState<string | null>(null)
  const [sort, setSort] = useState<NoteSort>('updated')
  const [toast, setToast] = useState<Toast | null>(null)

  useEffect(() => { void load(); if (!lib.loaded) void lib.load() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const create = useCallback((init: Partial<Note> = {}) => {
    const n = newNote(Date.now(), init)
    void save(n)
    setSelId(n.id)
    setQ(''); setTag(null)
  }, [save])

  // Einstieg von außen: { note } wählt aus, { new: '1', doc?, module?, structure?, topic? } legt eine verknüpfte Notiz an
  const handled = useRef<Record<string, string> | null>(null)
  useEffect(() => {
    if (!loaded || handled.current === params) return
    handled.current = params
    if (params.note && notes.some((n) => n.id === params.note)) setSelId(params.note)
    else if (params.new === '1') {
      const links: Note['links'] = []
      if (params.doc) links.push({ module: 'bibliothek', docId: params.doc })
      else if (params.module) links.push({ module: params.module as Note['links'][number]['module'], ...(params.structure ? { structureId: params.structure } : {}), ...(params.topic ? { topic: params.topic } : {}) })
      create({ links })
    } else if (!selId && notes.length) setSelId(sortNotes(notes, 'updated')[0].id)
  }, [loaded, params, notes, create, selId])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), toast.undo ? 9000 : 5000)
    return () => clearTimeout(t)
  }, [toast])

  const allTags = useMemo(() => [...new Set(notes.flatMap((n) => n.tags))].sort((a, b) => a.localeCompare(b, 'de')), [notes])
  const list = useMemo(() => sortNotes(filterNotes(notes, q, tag), sort), [notes, q, tag, sort])
  const sel = notes.find((n) => n.id === selId) ?? null

  const select = (id: string | null): void => setSelId(id)

  const del = (n: Note): void => {
    const idx = list.findIndex((x) => x.id === n.id)
    void remove(n.id)
    setSelId(list[idx + 1]?.id ?? list[idx - 1]?.id ?? null)
    setToast({ text: `„${noteTitle(n)}“ gelöscht`, ok: true, undo: () => { void save(n); setSelId(n.id); setToast(null) } })
  }

  return (
    <Page>
      <PageHeader eyebrow="Eigene Gedanken" title="Persönliche Notizen"
        subtitle="Mitschriften, Merksätze und Checklisten – mit Lernmodulen, Anatomie-Strukturen und Dokumenten verknüpft. Speichert automatisch."
        right={<Button variant="primary" icon={<Plus size={15} />} onClick={() => create()}>Neue Notiz</Button>} />
      {!loaded ? <div className="h-[60vh]" /> : error ? <Empty title="Notizen konnten nicht geladen werden">{error}</Empty> : notes.length === 0 ? (
        <Empty icon={<NotebookPen size={26} strokeWidth={1.5} />} title="Noch keine Notizen">
          Lege eine Notiz an – Überschriften mit #, Listen mit -, Checklisten mit - [ ], **fett** und *kursiv*.
          <div className="mt-5"><Button variant="primary" icon={<Plus size={15} />} onClick={() => create()}>Erste Notiz anlegen</Button></div>
        </Empty>
      ) : (
        <div className="grid h-[calc(100vh-250px)] min-h-[560px] grid-cols-[330px_minmax(0,1fr)] gap-5">
          {/* Liste */}
          <div className="flex min-h-0 flex-col rounded-[var(--radius-card)] bg-surface hairline">
            <div className="space-y-2.5 border-b border-line p-4">
              <div className="relative">
                <Search size={14} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Notizen durchsuchen"
                  className="h-9 w-full rounded-full bg-raised pl-9 pr-8 text-[13px] text-fg outline-none hairline placeholder:text-faint focus:border-accent/50" />
                {q && <button onClick={() => setQ('')} aria-label="Suche leeren" className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-fg"><X size={13} /></button>}
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="num text-[11.5px] text-faint">{list.length} von {notes.length}</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as NoteSort)} aria-label="Sortierung" className="rounded-full bg-transparent text-[12px] text-muted outline-none hover:text-fg">
                  <option value="updated">Zuletzt bearbeitet</option>
                  <option value="created">Zuletzt erstellt</option>
                  <option value="title">Titel A–Z</option>
                </select>
              </div>
              {allTags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {allTags.slice(0, 14).map((t) => (
                    <button key={t} onClick={() => setTag(tag === t ? null : t)}
                      className={cx('rounded-full px-2 py-0.5 text-[11px] transition-colors', tag === t ? 'bg-accent text-ink' : 'bg-raised text-muted hover:text-fg')}>#{t}</button>
                  ))}
                </div>
              )}
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-2">
              {list.length === 0 && <div className="px-4 py-10 text-center text-[12.5px] text-faint">Keine Treffer.</div>}
              {list.map((n) => <NoteRow key={n.id} n={n} active={n.id === selId} onClick={() => select(n.id)} />)}
            </div>
          </div>

          {/* Editor */}
          {sel ? (
            <Editor key={sel.id} note={sel} allTags={allTags} onDelete={del} notify={(text, ok = true) => setToast({ text, ok })} />
          ) : (
            <div className="grid place-items-center rounded-[var(--radius-card)] border border-dashed border-line-strong text-[13px] text-faint">Notiz links auswählen oder neu anlegen.</div>
          )}
        </div>
      )}

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            className={cx('glass fixed bottom-8 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full py-2 pl-5 pr-2 text-[13px] shadow-xl', toast.ok ? 'text-fg' : 'text-err')}>
            {toast.text}
            {toast.undo && <Button size="sm" variant="subtle" icon={<Undo2 size={13} />} onClick={toast.undo}>Rückgängig</Button>}
            <button aria-label="Hinweis schließen" onClick={() => setToast(null)} className="grid h-7 w-7 place-items-center text-faint hover:text-fg"><X size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}

function NoteRow({ n, active, onClick }: { n: Note; active: boolean; onClick: () => void }) {
  const excerpt = useMemo(() => plainText(n.body).replace(/\n/g, ' ').slice(0, 140), [n.body])
  const tasks = useMemo(() => taskStats(n.body), [n.body])
  const title = n.title.trim() || excerpt.split(' ').slice(0, 6).join(' ') || 'Neue Notiz'
  return (
    <button onClick={onClick} className={cx('relative mb-0.5 block w-full rounded-xl px-3.5 py-3 text-left transition-colors', active ? 'bg-raised' : 'hover:bg-raised/60')}>
      {active && <motion.span layoutId="note-active" className="absolute inset-y-3 left-0 w-[2px] rounded-full bg-accent" />}
      <div className="flex items-center gap-1.5">
        {n.pinned && <Pin size={11} className="shrink-0 text-accent" fill="currentColor" />}
        <span className={cx('truncate text-[13.5px] font-medium', n.title.trim() ? 'text-fg' : 'text-muted')}>{title}</span>
      </div>
      {excerpt && <div className="mt-1 line-clamp-2 text-[12px] leading-snug text-muted">{excerpt}</div>}
      <div className="mt-1.5 flex items-center gap-2 text-[11px] text-faint">
        <span>{relTime(n.updatedAt)}</span>
        {tasks.total > 0 && <span className="num inline-flex items-center gap-1"><Check size={10} />{tasks.done}/{tasks.total}</span>}
        {n.tags.slice(0, 2).map((t) => <span key={t} className="truncate">#{t}</span>)}
      </div>
    </button>
  )
}

/* ------------------------------------------------------------------ Editor */

function Editor({ note, allTags, onDelete, notify }: { note: Note; allTags: string[]; onDelete: (n: Note) => void; notify: (t: string, ok?: boolean) => void }) {
  const save = useNotes((s) => s.save)
  const removeNote = useNotes((s) => s.remove)
  const docs = useLib((s) => s.docs)
  const [draft, setDraft] = useState(note)
  const [status, setStatus] = useState<'saved' | 'pending' | 'saving' | 'error'>('saved')
  const [mode, setMode] = useState<Mode>(() => (localStorage.getItem('notizen.mode') as Mode) || 'split')
  const [cardOpen, setCardOpen] = useState(false)
  const ta = useRef<HTMLTextAreaElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const latest = useRef(draft)
  const dirty = useRef(false)
  const deleted = useRef(false)
  useEffect(() => localStorage.setItem('notizen.mode', mode), [mode])

  const flush = useCallback(async () => {
    clearTimeout(timer.current)
    if (!dirty.current) return
    dirty.current = false
    setStatus('saving')
    try { await save(latest.current); setStatus('saved') } catch (e) { setStatus('error'); notify((e as Error).message, false) }
  }, [save, notify])

  // automatisch speichern (verzögert); beim Verlassen sofort
  const change = (patch: Partial<Note>, immediate = false): void => {
    const n = { ...latest.current, ...patch, updatedAt: Date.now() }
    latest.current = n
    dirty.current = true
    setDraft(n)
    setStatus('pending')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => void flush(), immediate ? 0 : 650)
  }
  // beim Verlassen: leere Notiz still entfernen, sonst sofort speichern
  useEffect(() => () => {
    if (deleted.current) return
    if (isEmptyNote(latest.current)) { clearTimeout(timer.current); void removeNote(latest.current.id) } else void flush()
  }, [flush, removeNote])
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); void flush() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flush])

  // Formatierung über die Werkzeugleiste
  const apply = (fn: (s: Sel) => Sel): void => {
    const el = ta.current
    if (!el) return
    const r = fn({ text: draft.body, start: el.selectionStart, end: el.selectionEnd })
    change({ body: r.text })
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(r.start, r.end) })
  }
  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>): void => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') { e.preventDefault(); apply((s) => wrap(s, '**')) }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'i') { e.preventDefault(); apply((s) => wrap(s, '*')) }
    else if (e.key === 'Enter' && !e.shiftKey) {
      const el = e.currentTarget
      const r = continueList({ text: draft.body, start: el.selectionStart, end: el.selectionEnd })
      if (r) { e.preventDefault(); change({ body: r.text }); requestAnimationFrame(() => el.setSelectionRange(r.start, r.end)) }
    }
  }

  const tool = 'grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-raised hover:text-fg'
  const words = useMemo(() => (plainText(draft.body).match(/\S+/g) ?? []).length, [draft.body])

  return (
    <div className="flex min-h-0 flex-col rounded-[var(--radius-card)] bg-surface hairline">
      {/* Kopf */}
      <div className="flex items-start gap-3 px-7 pt-6">
        <input value={draft.title} onChange={(e) => change({ title: e.target.value.slice(0, 300) })} placeholder="Titel der Notiz" aria-label="Titel"
          autoFocus={!note.title && !note.body}
          className="min-w-0 flex-1 bg-transparent font-serif text-[34px] leading-tight text-fg outline-none placeholder:text-faint" />
        <div className="flex shrink-0 items-center gap-1 pt-2">
          <SaveState status={status} updatedAt={draft.updatedAt} />
          <button onClick={() => change({ pinned: !draft.pinned }, true)} aria-pressed={draft.pinned} title={draft.pinned ? 'Lösen' : 'Anheften'} aria-label={draft.pinned ? 'Lösen' : 'Anheften'}
            className={cx('grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-raised', draft.pinned ? 'text-accent' : 'text-muted hover:text-fg')}>
            {draft.pinned ? <PinOff size={16} /> : <Pin size={16} />}
          </button>
          <button onClick={() => setCardOpen(true)} title="Als Karteikarte speichern" aria-label="Als Karteikarte speichern" className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-raised hover:text-fg"><Layers size={16} /></button>
          <button onClick={() => { clearTimeout(timer.current); deleted.current = true; onDelete(latest.current) }} title="Löschen" aria-label="Notiz löschen" className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-err/10 hover:text-err"><Trash2 size={16} /></button>
        </div>
      </div>

      {/* Tags und Verknüpfungen */}
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 px-7 pt-3 max-2xl:grid-cols-1">
        <div className="flex items-start gap-2">
          <Hash size={13} className="mt-2.5 shrink-0 text-faint" />
          <div className="min-w-0 flex-1"><TagInput tags={draft.tags} onChange={(tags) => change({ tags }, true)} suggestions={allTags} /></div>
        </div>
        <LinkEditor links={draft.links} onChange={(links) => change({ links }, true)} docs={docs} />
      </div>

      {/* Werkzeugleiste */}
      <div className="mt-4 flex items-center gap-0.5 border-y border-line px-5 py-1.5">
        {mode !== 'preview' && <>
          <button className={tool} onClick={() => apply((s) => linePrefix(s, '# '))} title="Überschrift 1" aria-label="Überschrift 1"><Heading1 size={16} /></button>
          <button className={tool} onClick={() => apply((s) => linePrefix(s, '## '))} title="Überschrift 2" aria-label="Überschrift 2"><Heading2 size={16} /></button>
          <span className="mx-1.5 h-4 w-px bg-line-strong" />
          <button className={tool} onClick={() => apply((s) => wrap(s, '**'))} title="Fett (Strg+B)" aria-label="Fett"><Bold size={15} /></button>
          <button className={tool} onClick={() => apply((s) => wrap(s, '*'))} title="Kursiv (Strg+I)" aria-label="Kursiv"><Italic size={15} /></button>
          <span className="mx-1.5 h-4 w-px bg-line-strong" />
          <button className={tool} onClick={() => apply((s) => linePrefix(s, '- '))} title="Liste" aria-label="Liste"><List size={16} /></button>
          <button className={tool} onClick={() => apply((s) => linePrefix(s, '1. '))} title="Nummerierte Liste" aria-label="Nummerierte Liste"><ListOrdered size={16} /></button>
          <button className={tool} onClick={() => apply((s) => linePrefix(s, '- [ ] '))} title="Checkliste" aria-label="Checkliste"><ListChecks size={16} /></button>
          <button className={tool} onClick={() => apply((s) => linePrefix(s, '> '))} title="Zitat / Merksatz" aria-label="Zitat"><Quote size={15} /></button>
        </>}
        <div className="ml-auto flex items-center gap-3">
          <span className="num text-[11px] text-faint">{words} {words === 1 ? 'Wort' : 'Wörter'}</span>
          <Segmented size="sm" value={mode} onChange={setMode} options={[
            { value: 'edit', label: <span className="inline-flex items-center gap-1"><PenLine size={12} /> Text</span> },
            { value: 'split', label: <span className="inline-flex items-center gap-1"><Columns2 size={12} /> Geteilt</span> },
            { value: 'preview', label: <span className="inline-flex items-center gap-1"><Eye size={12} /> Vorschau</span> }
          ]} />
        </div>
      </div>

      {/* Text und Vorschau */}
      <div className={cx('grid min-h-0 flex-1', mode === 'split' ? 'grid-cols-2' : 'grid-cols-1')}>
        {mode !== 'preview' && (
          <textarea ref={ta} value={draft.body} onChange={(e) => change({ body: e.target.value })} onKeyDown={onKeyDown} onBlur={() => void flush()} spellCheck={false}
            placeholder={'# Überschrift\n\nText mit **fett** und *kursiv*\n\n- Stichpunkt\n- [ ] Aufgabe'}
            className={cx('min-h-0 resize-none bg-transparent px-7 py-5 font-mono text-[13px] leading-[1.75] text-fg/90 outline-none placeholder:text-faint', mode === 'split' && 'border-r border-line')} />
        )}
        {mode !== 'edit' && (
          <div className="min-h-0 overflow-y-auto px-8 py-5">
            {draft.body.trim()
              ? <Markdown source={draft.body} onToggleTask={(line) => change({ body: toggleTask(draft.body, line) }, true)} />
              : <div className="pt-1 text-[13px] text-faint">Die Vorschau erscheint hier.</div>}
          </div>
        )}
      </div>

      {draft.links.length > 0 && mode === 'preview' && (
        <div className="border-t border-line px-7 py-3"><LinkChips links={draft.links} docs={docs} /></div>
      )}

      <CardDialog open={cardOpen} note={draft} onClose={() => setCardOpen(false)} notify={notify} />
    </div>
  )
}

function SaveState({ status, updatedAt }: { status: 'saved' | 'pending' | 'saving' | 'error'; updatedAt: number }) {
  const [, tick] = useState(0)
  useEffect(() => { const t = setInterval(() => tick((x) => x + 1), 30000); return () => clearInterval(t) }, [])
  return (
    <span className={cx('mr-2 inline-flex items-center gap-1.5 text-[11.5px]', status === 'error' ? 'text-err' : 'text-faint')}>
      {status === 'saved' ? <><Check size={12} className="text-ok" /> Gespeichert · {relTime(updatedAt)}</>
        : status === 'error' ? 'Nicht gespeichert'
          : <><LoaderCircle size={12} className="animate-spin" /> Speichert …</>}
    </span>
  )
}

/* ------------------------------------------------------------------ Karteikarte aus Notiz */

const NEW_DECK = '__new'

function CardDialog({ open, note, onClose, notify }: { open: boolean; note: Note; onClose: () => void; notify: (t: string, ok?: boolean) => void }) {
  const go = useNav((s) => s.go)
  const [decks, setDecks] = useState<Deck[]>([])
  const [deckId, setDeckId] = useState('')
  const [deckName, setDeckName] = useState('Aus meinen Notizen')
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!open) return
    setFront(noteTitle(note))
    setBack(plainText(note.body))
    void api.decks.list().then((ds) => {
      setDecks(ds)
      const own = ds.filter((d) => !d.builtin)
      const last = localStorage.getItem('notizen.cardDeck')
      setDeckId(last && ds.some((d) => d.id === last) ? last : own[0]?.id ?? NEW_DECK)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const submit = async (): Promise<void> => {
    setBusy(true)
    try {
      let id = deckId
      let name = decks.find((d) => d.id === deckId)?.name ?? ''
      if (deckId === NEW_DECK) {
        const d = newDeck({ name: deckName.trim() || 'Aus meinen Notizen', description: 'Karten, die aus persönlichen Notizen erstellt wurden.' })
        await api.decks.upsert(d)
        id = d.id; name = d.name
      }
      await api.cards.upsert(noteToCard(note, id, Date.now(), front, back))
      localStorage.setItem('notizen.cardDeck', id)
      onClose()
      notify(`Karteikarte in „${name}“ angelegt.`)
    } catch (e) {
      notify((e as Error).message, false)
    } finally { setBusy(false) }
  }

  const own = decks.filter((d) => !d.builtin)
  const builtin = decks.filter((d) => d.builtin)
  return (
    <Modal open={open} onClose={onClose} title="Als Karteikarte speichern" width={620}
      footer={<>
        <Button variant="ghost" onClick={() => { onClose(); go('karteikarten') }}>Zu den Karteikarten</Button>
        <span className="flex-1" />
        <Button variant="ghost" onClick={onClose}>Abbrechen</Button>
        <Button variant="primary" onClick={() => void submit()} disabled={busy || !front.trim() || !back.trim()}>Karte anlegen</Button>
      </>}>
      <div className="space-y-4">
        <Field label="Kartensatz">
          <select value={deckId} onChange={(e) => setDeckId(e.target.value)} className={inputCls}>
            {own.length > 0 && <optgroup label="Eigene Kartensätze">{own.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</optgroup>}
            {builtin.length > 0 && <optgroup label="Vorgefertigte Kartensätze">{builtin.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</optgroup>}
            <option value={NEW_DECK}>+ Neuer Kartensatz …</option>
          </select>
        </Field>
        {deckId === NEW_DECK && <Field label="Name des neuen Kartensatzes"><input value={deckName} onChange={(e) => setDeckName(e.target.value)} className={inputCls} /></Field>}
        <Field label="Vorderseite (Frage)"><textarea value={front} onChange={(e) => setFront(e.target.value)} rows={2} className={cx(inputCls, 'resize-none')} /></Field>
        <Field label="Rückseite (Antwort)" hint="Vorbelegt mit dem Text der Notiz (ohne Formatierung). Die Karte wird als neue Karte eingeplant (FSRS).">
          <textarea value={back} onChange={(e) => setBack(e.target.value)} rows={6} className={cx(inputCls, 'resize-none')} />
        </Field>
      </div>
    </Modal>
  )
}
