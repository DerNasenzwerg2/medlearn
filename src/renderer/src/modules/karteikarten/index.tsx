import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Download, Upload, Plus, Pencil, Trash2, Play, Search, Layers, Star, Flag, RotateCcw, FlaskConical, X } from 'lucide-react'
import type { Card, Deck } from '@shared/api'
import { Bar, Button, Empty, Page, PageHeader, Pill, Segmented, SourceNote, cx } from '../../design/ui'
import { api } from '../../lib/api'
import { useNav } from '../../lib/nav'
import { deckProgress, dueCards, ensureBuiltinDecks, isNewCard, missingBuiltinDecks } from '../../lib/fsrs'
import { builtinDeckById } from '../../content/karteikarten'
import { CardBrowser } from './CardBrowser'
import { CardEditor } from './CardEditor'
import { DeckEditor } from './DeckEditor'
import { Confirm, inputCls } from './Dialog'
import { Session } from './Session'
import { MODE_LABEL, useKK, type StudyMode } from './store'

type View = { type: 'overview' } | { type: 'deck'; id: string } | { type: 'session'; deckId: string | null; mode: StudyMode; from: 'overview' | 'deck' }
const MODES: StudyMode[] = ['due', 'favorites', 'difficult', 'all']

export default function Karteikarten() {
  const { loaded, load, error } = useKK()
  const params = useNav((s) => s.params)
  const [view, setView] = useState<View>({ type: 'overview' })
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null)

  useEffect(() => {
    void load().then(() => {
      // Einstieg von außen (z. B. Dashboard): { deck?, mode?, start?: '1' }
      const deckId = params.deck && useKK.getState().decks.some((d) => d.id === params.deck) ? params.deck : null
      const mode = (MODES as string[]).includes(params.mode) ? (params.mode as StudyMode) : 'due'
      if (params.start === '1') setView({ type: 'session', deckId, mode, from: deckId ? 'deck' : 'overview' })
      else if (deckId) setView({ type: 'deck', id: deckId })
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(t)
  }, [toast])

  const notify = (text: string, ok = true): void => setToast({ text, ok })

  return (
    <Page>
      {!loaded ? <div className="h-[60vh]" /> : error ? (
        <Empty title="Karteikarten konnten nicht geladen werden">{error}</Empty>
      ) : view.type === 'session' ? (
        <Session key={`${view.deckId}-${view.mode}`} deckId={view.deckId} mode={view.mode}
          onExit={() => setView(view.from === 'deck' && view.deckId ? { type: 'deck', id: view.deckId } : { type: 'overview' })} />
      ) : view.type === 'deck' ? (
        <DeckView id={view.id} onBack={() => setView({ type: 'overview' })} notify={notify}
          onStudy={(mode) => setView({ type: 'session', deckId: view.id, mode, from: 'deck' })} />
      ) : (
        <Overview notify={notify} onOpen={(id) => setView({ type: 'deck', id })}
          onStudy={(deckId, mode) => setView({ type: 'session', deckId, mode, from: 'overview' })} />
      )}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            className={cx('glass fixed bottom-8 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full px-5 py-2.5 text-[13px] shadow-xl', toast.ok ? 'text-fg' : 'text-err')}>
            {toast.text}
            <button aria-label="Hinweis schließen" onClick={() => setToast(null)} className="text-faint hover:text-fg"><X size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}

/* ------------------------------------------------------------------ Übersicht */

function Overview({ onOpen, onStudy, notify }: { onOpen: (id: string) => void; onStudy: (deckId: string | null, mode: StudyMode) => void; notify: (t: string, ok?: boolean) => void }) {
  const { decks, cards, load } = useKK()
  const [q, setQ] = useState('')
  const [newDeckOpen, setNewDeckOpen] = useState(false)
  const [editing, setEditing] = useState<Card | null>(null)
  const [missing, setMissing] = useState(0)

  useEffect(() => { void missingBuiltinDecks(api).then((m) => setMissing(m.length)) }, [decks])

  const due = useMemo(() => dueCards(cards), [cards])
  const dueNew = due.filter(isNewCard).length
  const favs = cards.filter((c) => c.favorite).length
  const hard = cards.filter((c) => c.difficult).length
  const byDeck = useMemo(() => {
    const m = new Map<string, Card[]>()
    for (const c of cards) m.set(c.deckId, [...(m.get(c.deckId) ?? []), c])
    return m
  }, [cards])

  const importDeck = async (): Promise<void> => {
    const r = await api.data.importDeck()
    if (r.message !== 'Abgebrochen') notify(r.message, r.ok)
    if (r.ok) await load()
  }
  const restore = async (): Promise<void> => {
    const r = await ensureBuiltinDecks(api, { restore: true })
    await load()
    notify(`Vorgefertigte Kartensätze wiederhergestellt (${r.added} Karten).`)
  }

  return (
    <>
      <PageHeader eyebrow="Verteilte Wiederholung" title="Karteikarten"
        subtitle="Jede Karte kommt dann wieder, wenn du sie sonst vergessen würdest. Geplant mit dem FSRS-Algorithmus, gespeichert nur auf diesem Gerät."
        right={<div className="flex gap-2">
          <Button icon={<Upload size={15} />} onClick={() => void importDeck()}>Importieren</Button>
          <Button variant="primary" icon={<Plus size={15} />} onClick={() => setNewDeckOpen(true)}>Neuer Kartensatz</Button>
        </div>} />

      <section className="mb-12 grid grid-cols-[1.3fr_1fr] gap-6 max-xl:grid-cols-1">
        <div className="flex items-end justify-between gap-8 rounded-[var(--radius-card)] bg-surface p-8 hairline">
          <div>
            <div className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted">Heute fällig</div>
            <div className="num mt-3 text-[72px] font-light leading-none tracking-tight text-fg">{due.length}</div>
            <div className="mt-3 text-[13px] text-muted">
              <span className="num text-fg">{due.length - dueNew}</span> Wiederholungen · <span className="num text-fg">{dueNew}</span> neue Karten
            </div>
          </div>
          <Button variant="primary" size="lg" icon={<Play size={16} />} disabled={!due.length} onClick={() => onStudy(null, 'due')}>
            {due.length ? 'Jetzt lernen' : 'Alles erledigt'}
          </Button>
        </div>
        <div className="grid grid-rows-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-line hairline">
          <QuickMode icon={<Star size={16} />} label="Favoriten lernen" count={favs} onClick={() => onStudy(null, 'favorites')} empty="Markiere Karten mit dem Stern." />
          <QuickMode icon={<Flag size={16} />} label="Schwierige Karten üben" count={hard} onClick={() => onStudy(null, 'difficult')} empty="Markiere Karten mit der Fahne." />
        </div>
      </section>

      <div className="mb-6 flex items-center justify-between gap-6">
        <h2 className="font-serif text-[30px] text-fg">{q ? 'Suchergebnisse' : 'Kartensätze'}</h2>
        <div className="relative w-[360px]">
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Alle Karten durchsuchen …" className={cx(inputCls, 'pl-10')} />
        </div>
      </div>

      {q ? (
        <CardBrowser cards={cards} showDeck query={q} onEdit={setEditing} />
      ) : decks.length === 0 ? (
        <Empty icon={<Layers size={26} />} title="Noch keine Kartensätze">
          Lege einen eigenen Kartensatz an oder importiere einen.
          <div className="mt-5 flex justify-center gap-2">
            <Button variant="primary" icon={<Plus size={15} />} onClick={() => setNewDeckOpen(true)}>Neuer Kartensatz</Button>
            {missing > 0 && <Button icon={<RotateCcw size={14} />} onClick={() => void restore()}>Vorgefertigte Sätze wiederherstellen</Button>}
          </div>
        </Empty>
      ) : (
        <div className="grid grid-cols-3 gap-5 max-2xl:grid-cols-2">
          {decks.map((d, i) => <DeckTile key={d.id} deck={d} cards={byDeck.get(d.id) ?? []} index={i} onOpen={() => onOpen(d.id)} onStudy={() => onStudy(d.id, 'due')} />)}
          <button onClick={() => setNewDeckOpen(true)}
            className="flex min-h-[230px] flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border border-dashed border-line-strong text-[13.5px] text-muted transition-colors hover:border-accent/50 hover:text-fg">
            <Plus size={20} /> Eigenen Kartensatz anlegen
          </button>
        </div>
      )}

      {!q && missing > 0 && decks.length > 0 && (
        <div className="mt-8 flex items-center gap-3 text-[12.5px] text-faint">
          {missing} vorgefertigte{missing === 1 ? 'r Kartensatz wurde' : ' Kartensätze wurden'} gelöscht.
          <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={() => void restore()}>Wiederherstellen</Button>
        </div>
      )}

      <DeckEditor open={newDeckOpen} deck={null} onClose={() => setNewDeckOpen(false)} onSaved={(d) => onOpen(d.id)} />
      <CardEditor open={!!editing} card={editing} deckId={editing?.deckId ?? ''} onClose={() => setEditing(null)} />
    </>
  )
}

function QuickMode({ icon, label, count, onClick, empty }: { icon: ReactNode; label: string; count: number; onClick: () => void; empty: string }) {
  return (
    <button disabled={!count} onClick={onClick}
      className="group flex items-center gap-4 bg-surface px-7 text-left transition-colors enabled:hover:bg-raised disabled:cursor-default">
      <span className={cx('grid h-10 w-10 place-items-center rounded-full bg-raised hairline', count ? 'text-warn' : 'text-faint')}>{icon}</span>
      <span className="flex-1">
        <span className={cx('block text-[14px] font-medium', count ? 'text-fg' : 'text-muted')}>{label}</span>
        <span className="block text-[12px] text-faint">{count ? `${count} ${count === 1 ? 'Karte' : 'Karten'}` : empty}</span>
      </span>
      {count > 0 && <Play size={14} className="text-faint transition-colors group-hover:text-fg" />}
    </button>
  )
}

function DeckTile({ deck, cards, index, onOpen, onStudy }: { deck: Deck; cards: Card[]; index: number; onOpen: () => void; onStudy: () => void }) {
  const p = deckProgress(cards)
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      className="group flex min-h-[230px] cursor-pointer flex-col rounded-[var(--radius-card)] bg-surface p-6 transition-colors hairline hover:border-line-strong hover:bg-raised/40">
      <div className="flex items-center justify-between">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: deck.color }} />
        {deck.builtin && <Pill tone="warn"><FlaskConical size={11} /> Entwurf</Pill>}
      </div>
      <h3 className="mt-4 font-serif text-[25px] leading-tight text-fg">{deck.name}</h3>
      {deck.description && <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted">{deck.description}</p>}
      <div className="mt-auto pt-6">
        <div className="mb-3 flex items-end justify-between">
          <div className="flex gap-5 text-[12px] text-muted">
            <span><span className={cx('num text-[18px]', p.due ? 'text-accent' : 'text-fg')}>{p.due}</span> fällig</span>
            <span><span className="num text-[18px] text-fg">{p.new}</span> neu</span>
            <span><span className="num text-[18px] text-fg">{p.total}</span> gesamt</span>
          </div>
          <Button size="sm" variant={p.due ? 'primary' : 'ghost'} disabled={!p.due}
            onClick={(e) => { e.stopPropagation(); onStudy() }}>Lernen</Button>
        </div>
        <Bar value={p.learned} color={deck.color} />
        <div className="mt-1.5 text-[11px] text-faint"><span className="num">{Math.round(p.learned * 100)} %</span> in der Wiederholungsphase</div>
      </div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ Kartensatz */

function DeckView({ id, onBack, onStudy, notify }: { id: string; onBack: () => void; onStudy: (m: StudyMode) => void; notify: (t: string, ok?: boolean) => void }) {
  const { decks, cards: all, removeDeck } = useKK()
  const deck = decks.find((d) => d.id === id)
  const cards = useMemo(() => all.filter((c) => c.deckId === id), [all, id])
  const [mode, setMode] = useState<StudyMode>('due')
  const [editDeck, setEditDeck] = useState(false)
  const [confirmDel, setConfirmDel] = useState(false)
  const [editor, setEditor] = useState<{ card: Card | null } | null>(null)

  useEffect(() => { if (!deck) onBack() }, [deck, onBack])
  if (!deck) return null

  const p = deckProgress(cards)
  const counts: Record<StudyMode, number> = { due: p.due, favorites: cards.filter((c) => c.favorite).length, difficult: cards.filter((c) => c.difficult).length, all: cards.length }
  const meta = deck.builtin ? builtinDeckById(deck.id)?.meta : undefined

  const exportDeck = async (): Promise<void> => {
    const r = await api.data.exportDeck(deck.id)
    if (r.ok) notify(`Exportiert: ${r.path}`)
  }

  return (
    <>
      <Button variant="ghost" size="sm" icon={<ArrowLeft size={14} />} onClick={onBack} className="-ml-3 mb-6">Alle Kartensätze</Button>
      <PageHeader
        eyebrow={deck.builtin ? 'Vorgefertigter Kartensatz' : 'Eigener Kartensatz'}
        title={<span className="flex items-center gap-4"><span className="h-3 w-3 shrink-0 rounded-full" style={{ background: deck.color }} />{deck.name}</span>}
        subtitle={deck.description || undefined}
        right={<div className="flex gap-1.5">
          {!deck.builtin && <Button variant="primary" icon={<Plus size={15} />} onClick={() => setEditor({ card: null })}>Karte</Button>}
          <Button variant="ghost" icon={<Pencil size={14} />} onClick={() => setEditDeck(true)}>Bearbeiten</Button>
          <Button variant="ghost" icon={<Download size={14} />} onClick={() => void exportDeck()}>Exportieren</Button>
          <Button variant="ghost" icon={<Trash2 size={14} />} onClick={() => setConfirmDel(true)} className="hover:text-err">Löschen</Button>
        </div>} />

      <section className="mb-10 grid grid-cols-[1fr_auto] items-center gap-8 rounded-[var(--radius-card)] bg-surface p-7 hairline max-xl:grid-cols-1">
        <div>
          <div className="flex gap-10">
            {[['Karten', p.total], ['Neu', p.new], ['In Lernphase', p.learning], ['Wiederholung', p.review]].map(([l, v]) => (
              <div key={l}><div className="text-[12px] text-muted">{l}</div><div className="num mt-1 text-[26px] text-fg">{v}</div></div>
            ))}
          </div>
          <Bar value={p.learned} color={deck.color} className="mt-5 max-w-xl" />
        </div>
        <div className="flex flex-col items-end gap-3 max-xl:items-start">
          <Segmented value={mode} onChange={setMode} size="sm"
            options={MODES.map((m) => ({ value: m, label: <span>{MODE_LABEL[m].replace(' Karten', '')} <span className="num opacity-60">{counts[m]}</span></span> }))} />
          <Button variant="primary" icon={<Play size={15} />} disabled={!counts[mode]} onClick={() => onStudy(mode)}>
            {counts[mode] ? `${MODE_LABEL[mode]} lernen` : mode === 'due' ? 'Heute nichts fällig' : 'Keine Karten in dieser Auswahl'}
          </Button>
        </div>
      </section>

      {meta && <SourceNote meta={meta} className="mb-8" />}

      <CardBrowser cards={cards} onEdit={(c) => setEditor({ card: c })}
        emptyHint={deck.builtin ? undefined : 'Füge die erste Karte hinzu – Frage-Antwort, Lückentext oder Anatomie.'} />

      <DeckEditor open={editDeck} deck={deck} onClose={() => setEditDeck(false)} />
      <CardEditor open={!!editor} card={editor?.card ?? null} deckId={deck.builtin ? '' : deck.id} onClose={() => setEditor(null)} />
      <Confirm open={confirmDel} title="Kartensatz löschen?" onClose={() => setConfirmDel(false)}
        onConfirm={() => { void removeDeck(deck.id); onBack() }}>
        „{deck.name}“ mit {cards.length} {cards.length === 1 ? 'Karte' : 'Karten'} und dem gesamten Lernstand wird dauerhaft gelöscht.
        {deck.builtin ? ' Vorgefertigte Sätze lassen sich später in der Übersicht wiederherstellen (ohne Lernstand).' : ' Exportiere den Satz vorher, wenn du ihn behalten möchtest.'}
      </Confirm>
    </>
  )
}
