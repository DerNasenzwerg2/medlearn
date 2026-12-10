import { useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Search, Star, Flag, Pencil, Trash2, Bone, ImageIcon, ChevronDown } from 'lucide-react'
import type { Card } from '@shared/api'
import { Empty, Pill, Segmented, cx } from '../../design/ui'
import { cardStage, formatInterval, isBuiltinCard } from '../../lib/fsrs'
import { ClozeText } from './CardFace'
import { clozeToPlain } from './cloze'
import { Confirm, inputCls, selectCls } from './Dialog'
import { useKK } from './store'

type Filter = 'all' | 'due' | 'new' | 'favorites' | 'difficult'
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Alle' }, { value: 'due', label: 'Fällig' }, { value: 'new', label: 'Neu' },
  { value: 'favorites', label: 'Favoriten' }, { value: 'difficult', label: 'Schwierig' }
]

const norm = (s: string): string => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export function matchesQuery(c: Card, q: string): boolean {
  if (!q.trim()) return true
  const hay = norm([c.kind === 'cloze' ? clozeToPlain(c.front, 'back') : c.front, c.back, c.tags.join(' '), c.structureId ?? ''].join(' '))
  return norm(q).split(/\s+/).filter(Boolean).every((w) => hay.includes(w))
}

export function dueLabel(c: Card, now = Date.now()): { text: string; tone: 'accent' | 'neutral' | 'warn' } {
  const st = cardStage(c)
  if (st === 'new') return { text: 'neu', tone: 'neutral' }
  if (c.due <= now) return { text: 'fällig', tone: 'accent' }
  return { text: `in ${formatInterval(c.due - now)}`, tone: 'neutral' }
}

export function CardBrowser({ cards, showDeck, onEdit, query: externalQuery, emptyHint }: {
  cards: Card[]; showDeck?: boolean; onEdit: (c: Card) => void; query?: string; emptyHint?: string
}) {
  const decks = useKK((s) => s.decks)
  const saveCard = useKK((s) => s.saveCard)
  const removeCard = useKK((s) => s.removeCard)
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [tag, setTag] = useState('')
  const [open, setOpen] = useState<string | null>(null)
  const [del, setDel] = useState<Card | null>(null)
  const query = externalQuery ?? q
  const now = Date.now()

  const tags = useMemo(() => [...new Set(cards.flatMap((c) => c.tags))].sort((a, b) => a.localeCompare(b, 'de')), [cards])
  const list = useMemo(() => cards.filter((c) => {
    if (filter === 'due' && !(cardStage(c) !== 'new' && c.due <= now)) return false
    if (filter === 'new' && cardStage(c) !== 'new') return false
    if (filter === 'favorites' && !c.favorite) return false
    if (filter === 'difficult' && !c.difficult) return false
    if (tag && !c.tags.includes(tag)) return false
    return matchesQuery(c, query)
  }), [cards, filter, tag, query, now])

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        {externalQuery === undefined && (
          <div className="relative min-w-[260px] flex-1">
            <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Karten durchsuchen …" className={cx(inputCls, 'pl-10')} />
          </div>
        )}
        <Segmented value={filter} options={FILTERS} onChange={setFilter} size="sm" />
        {tags.length > 0 && (
          <select value={tag} onChange={(e) => setTag(e.target.value)} className={selectCls} aria-label="Schlagwort filtern">
            <option value="">Alle Schlagwörter</option>
            {tags.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        )}
        <span className="num ml-auto text-[12px] text-faint">{list.length} von {cards.length}</span>
      </div>

      {list.length === 0 ? (
        <Empty icon={<Search size={24} />} title={cards.length ? 'Keine Karten gefunden' : 'Noch keine Karten'}>
          {cards.length ? 'Passe Suche oder Filter an.' : emptyHint}
        </Empty>
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] bg-surface hairline">
          {list.map((c) => {
            const builtin = isBuiltinCard(c)
            const d = dueLabel(c, now)
            const deck = showDeck ? decks.find((x) => x.id === c.deckId) : null
            const expanded = open === c.id
            return (
              <li key={c.id} className="group">
                <div className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-raised/50">
                  <button onClick={() => setOpen(expanded ? null : c.id)} className="flex min-w-0 flex-1 items-start gap-3 text-left" aria-expanded={expanded}>
                    <ChevronDown size={15} className={cx('mt-1 shrink-0 text-faint transition-transform', expanded && 'rotate-180')} />
                    <div className="min-w-0 flex-1">
                      <div className={cx('text-[14.5px] leading-snug text-fg', !expanded && 'line-clamp-2')}>
                        {c.kind === 'cloze' ? <ClozeText text={c.front} reveal /> : <span className="whitespace-pre-line">{c.front}</span>}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {deck && <span className="mr-1 flex items-center gap-1.5 text-[11.5px] text-muted"><span className="h-1.5 w-1.5 rounded-full" style={{ background: deck.color }} />{deck.name}</span>}
                        <Pill tone={d.tone}>{d.text}</Pill>
                        {c.kind === 'cloze' && <Pill>Lückentext</Pill>}
                        {c.kind === 'anatomy' && <Pill tone="anat"><Bone size={10} /> {c.structureId || 'Anatomie'}</Pill>}
                        {c.image && <Pill><ImageIcon size={10} /> Bild</Pill>}
                        {c.tags.slice(0, 4).map((t) => <span key={t} className="text-[11.5px] text-faint">#{t}</span>)}
                      </div>
                    </div>
                  </button>
                  <div className="flex shrink-0 items-center gap-0.5">
                    <RowBtn on={c.favorite} label={c.favorite ? 'Favorit entfernen' : 'Als Favorit markieren'} onClick={() => void saveCard({ ...c, favorite: !c.favorite, updatedAt: Date.now() })}><Star size={14} fill={c.favorite ? 'currentColor' : 'none'} /></RowBtn>
                    <RowBtn on={c.difficult} label={c.difficult ? 'Markierung „schwierig“ entfernen' : 'Als schwierig markieren'} onClick={() => void saveCard({ ...c, difficult: !c.difficult, updatedAt: Date.now() })}><Flag size={14} fill={c.difficult ? 'currentColor' : 'none'} /></RowBtn>
                    {!builtin && <>
                      <RowBtn label="Bearbeiten" onClick={() => onEdit(c)}><Pencil size={14} /></RowBtn>
                      <RowBtn label="Löschen" danger onClick={() => setDel(c)}><Trash2 size={14} /></RowBtn>
                    </>}
                  </div>
                </div>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <div className="flex gap-6 px-12 pb-5">
                        <div className="min-w-0 flex-1">
                          {c.back.trim() && <p className="whitespace-pre-line text-[13.5px] leading-relaxed text-muted">{c.back}</p>}
                          {c.source && <p className="mt-3 text-[11.5px] leading-relaxed text-faint">Quelle: {c.source}</p>}
                        </div>
                        {c.image && <img src={c.image} alt="" className="max-h-32 rounded-lg object-contain hairline" />}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      )}

      <Confirm open={!!del} title="Karte löschen?" onClose={() => setDel(null)} onConfirm={() => del && void removeCard(del.id)}>
        Die Karte und ihr Lernstand werden dauerhaft gelöscht. Das lässt sich nicht rückgängig machen.
      </Confirm>
    </div>
  )
}

function RowBtn({ on, label, onClick, danger, children }: { on?: boolean; label: string; onClick: () => void; danger?: boolean; children: ReactNode }) {
  return (
    <button onClick={onClick} aria-label={label} title={label} aria-pressed={on}
      className={cx('grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-raised',
        on ? 'text-warn' : danger ? 'text-faint hover:text-err' : 'text-faint hover:text-fg', !on && 'opacity-60 group-hover:opacity-100')}>
      {children}
    </button>
  )
}
