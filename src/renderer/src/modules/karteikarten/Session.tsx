import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Star, Flag, RotateCcw, CheckCircle2, Bone, Layers, FlaskConical } from 'lucide-react'
import type { Card } from '@shared/api'
import { Button, Empty, Kbd, Pill, cx } from '../../design/ui'
import { api } from '../../lib/api'
import { useNav } from '../../lib/nav'
import { applyReview, dueCards, formatInterval, GRADES, isBuiltinCard, previewIntervals, Rating, type Grade } from '../../lib/fsrs'
import { CardFace } from './CardFace'
import { MODE_LABEL, useKK, type StudyMode } from './store'

const LEARNING_REQUEUE_MS = 20 * 60000

function buildQueue(cards: Card[], deckId: string | null, mode: StudyMode): Card[] {
  const base = deckId ? cards.filter((c) => c.deckId === deckId) : cards
  if (mode === 'due') return dueCards(base)
  const pick = mode === 'favorites' ? base.filter((c) => c.favorite) : mode === 'difficult' ? base.filter((c) => c.difficult) : base
  return [...pick].sort((a, b) => a.due - b.due)
}

interface Result { cardId: string; grade: Grade }

export function Session({ deckId, mode, onExit }: { deckId: string | null; mode: StudyMode; onExit: () => void }) {
  const cards = useKK((s) => s.cards)
  const decks = useKK((s) => s.decks)
  const replaceCard = useKK((s) => s.replaceCard)
  const saveCard = useKK((s) => s.saveCard)
  const go = useNav((s) => s.go)
  const [round, setRound] = useState(0)
  const [queue, setQueue] = useState<string[]>(() => buildQueue(cards, deckId, mode).map((c) => c.id))
  const [pos, setPos] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [results, setResults] = useState<Result[]>([])
  const [saving, setSaving] = useState(false)
  const [startedAt, setStartedAt] = useState(() => Date.now())
  const shownAt = useRef(Date.now())

  const byId = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards])
  const card = pos < queue.length ? byId.get(queue[pos]) : undefined
  const deck = deckId ? decks.find((d) => d.id === deckId) : null
  const done = pos >= queue.length
  const intervals = useMemo(() => (card && flipped ? previewIntervals(card) : null), [card, flipped])

  useEffect(() => { shownAt.current = Date.now() }, [pos, round])

  const rate = useCallback(async (grade: Grade) => {
    if (!card || !flipped || saving) return
    setSaving(true)
    try {
      const now = new Date()
      const { card: updated, entry } = applyReview(card, grade, now, now.getTime() - shownAt.current)
      await api.cards.review(entry, updated)
      replaceCard(updated)
      setResults((r) => [...r, { cardId: card.id, grade }])
      // Karten in kurzen Lernschritten kommen in derselben Sitzung erneut
      if (updated.due - now.getTime() < LEARNING_REQUEUE_MS) setQueue((q) => [...q, card.id])
      setFlipped(false)
      setPos((p) => p + 1)
    } finally { setSaving(false) }
  }, [card, flipped, saving, replaceCard])

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      const t = e.target as HTMLElement
      if (t?.closest('input, textarea, select, [role="dialog"]') || e.ctrlKey || e.metaKey || e.altKey) return
      if (done) return
      if (e.code === 'Space') {
        e.preventDefault()
        if (!flipped) setFlipped(true)
        else void rate(Rating.Good)
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault()
        void rate(Number(e.key) as Grade)
      } else if (e.key === 'Escape') onExit()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flipped, rate, done, onExit])

  const restartDue = (): void => {
    setQueue(buildQueue(useKK.getState().cards, deckId, 'due').map((c) => c.id))
    setPos(0); setResults([]); setFlipped(false); setStartedAt(Date.now()); setRound((r) => r + 1)
  }

  const title = `${deck?.name ?? 'Alle Kartensätze'} · ${MODE_LABEL[mode]}`

  if (queue.length === 0) {
    return (
      <div>
        <SessionHeader title={title} onExit={onExit} />
        <Empty icon={<CheckCircle2 size={28} />} title={mode === 'due' ? 'Heute ist nichts mehr fällig' : 'Keine passenden Karten'}>
          {mode === 'due' ? 'Alle fälligen Karten sind wiederholt. Neue Wiederholungen werden automatisch geplant.' : mode === 'favorites' ? 'Markiere Karten mit dem Stern als Favorit, um sie hier gezielt zu lernen.' : mode === 'difficult' ? 'Markiere Karten mit der Fahne als schwierig, um sie hier gezielt zu üben.' : 'Dieser Kartensatz enthält noch keine Karten.'}
          <div className="mt-5"><Button onClick={onExit}>Zurück</Button></div>
        </Empty>
      </div>
    )
  }

  if (done || !card) {
    return (
      <div>
        <SessionHeader title={title} onExit={onExit} />
        <Summary results={results} startedAt={startedAt} sessionIds={queue} byId={byId}
          moreDue={buildQueue(cards, deckId, 'due').length} onExit={onExit} onMore={restartDue} />
      </div>
    )
  }

  const progress = pos / queue.length
  const builtin = isBuiltinCard(card)
  const cardDeck = decks.find((d) => d.id === card.deckId)

  return (
    <div className="flex min-h-[calc(100vh-140px)] flex-col">
      <SessionHeader title={title} onExit={onExit}>
        <div className="flex items-center gap-4">
          <span className="num text-[13px] text-muted">{Math.min(pos + 1, queue.length)} / {queue.length}</span>
          <div className="h-1 w-48 overflow-hidden rounded-full bg-line-strong">
            <motion.div className="h-full rounded-full bg-accent" animate={{ width: `${progress * 100}%` }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
          </div>
        </div>
      </SessionHeader>

      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="mb-4 flex w-full max-w-3xl items-center justify-between">
          <div className="flex items-center gap-2 text-[12px] text-muted">
            {!deckId && cardDeck && <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: cardDeck.color }} />{cardDeck.name}</span>}
            {card.kind === 'cloze' && <Pill>Lückentext</Pill>}
            {card.kind === 'anatomy' && <Pill tone="anat"><Bone size={11} /> Anatomie</Pill>}
            {builtin && <Pill tone="warn"><FlaskConical size={11} /> Entwurf</Pill>}
          </div>
          <div className="flex items-center gap-1">
            <IconToggle on={card.favorite} label="Favorit" onClick={() => void saveCard({ ...card, favorite: !card.favorite, updatedAt: Date.now() })}><Star size={15} fill={card.favorite ? 'currentColor' : 'none'} /></IconToggle>
            <IconToggle on={card.difficult} label="Als schwierig markieren" onClick={() => void saveCard({ ...card, difficult: !card.difficult, updatedAt: Date.now() })}><Flag size={15} fill={card.difficult ? 'currentColor' : 'none'} /></IconToggle>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={`${card.id}-${pos}-${round}`} className="w-full max-w-3xl"
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
            <div className="relative h-[460px] [perspective:1800px]">
              <motion.div className="relative h-full w-full [transform-style:preserve-3d]"
                animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
                <Face onClick={() => !flipped && setFlipped(true)} label="Frage" className="cursor-pointer">
                  <CardFace card={card} side="front" />
                </Face>
                <Face back label={card.kind === 'cloze' ? 'Lösung' : 'Antwort'}>
                  <CardFace card={card} side="back" />
                  {(card.structureId || builtin) && (
                    <div className="mt-8 flex flex-col items-center gap-3">
                      {card.structureId && (
                        <Button size="sm" icon={<Bone size={13} />} onClick={() => go('anatomie', { structure: card.structureId! })}>
                          Im Anatomie-Atlas zeigen <span className="num text-faint">{card.structureId}</span>
                        </Button>
                      )}
                      {builtin && card.source && <p className="max-w-xl text-[11.5px] leading-relaxed text-faint">Quelle: {card.source}</p>}
                    </div>
                  )}
                </Face>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 h-[92px] w-full max-w-3xl">
          {!flipped ? (
            <div className="flex flex-col items-center gap-3">
              <Button variant="primary" size="lg" onClick={() => setFlipped(true)}>Antwort zeigen</Button>
              <span className="flex items-center gap-1.5 text-[12px] text-faint"><Kbd>Leertaste</Kbd> umdrehen</span>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.25 }} className="grid grid-cols-4 gap-3">
              {GRADES.map((g) => (
                <button key={g.grade} disabled={saving} onClick={() => void rate(g.grade)}
                  className={cx('no-drag group flex flex-col items-center gap-1 rounded-2xl bg-raised px-3 py-3 transition-colors hairline hover:border-line-strong disabled:opacity-50',
                    g.grade === Rating.Good && 'border-accent/40 bg-accent-dim')}>
                  <span className={cx('text-[14px] font-medium', g.grade === Rating.Again ? 'text-err' : g.grade === Rating.Good ? 'text-accent' : 'text-fg')}>{g.label}</span>
                  <span className="num text-[12px] text-muted">{intervals?.[g.grade].label}</span>
                  <Kbd>{g.key}</Kbd>
                </button>
              ))}
            </motion.div>
          )}
          {flipped && <div className="mt-3 text-center text-[11.5px] text-faint">Leertaste = Gut · darunter: nächste Wiederholung</div>}
        </div>
      </div>
    </div>
  )
}

function Face({ children, back, onClick, label, className }: { children: ReactNode; back?: boolean; onClick?: () => void; label: string; className?: string }) {
  return (
    <div onClick={onClick}
      className={cx('absolute inset-0 flex flex-col rounded-[26px] bg-surface hairline [backface-visibility:hidden]', back && '[transform:rotateY(180deg)]', className)}>
      <div className="px-8 pt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-faint">{label}</div>
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-14 pb-10 pt-4">{children}</div>
    </div>
  )
}

function IconToggle({ on, label, onClick, children }: { on: boolean; label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={on} aria-label={label} title={label}
      className={cx('no-drag grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-raised', on ? 'text-warn' : 'text-faint hover:text-fg')}>
      {children}
    </button>
  )
}

function SessionHeader({ title, onExit, children }: { title: string; onExit: () => void; children?: ReactNode }) {
  return (
    <div className="mb-8 flex items-center justify-between gap-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" icon={<ArrowLeft size={14} />} onClick={onExit}>Beenden</Button>
        <span className="text-[13px] text-muted">{title}</span>
      </div>
      {children}
    </div>
  )
}

function Summary({ results, startedAt, sessionIds, byId, moreDue, onExit, onMore }: {
  results: Result[]; startedAt: number; sessionIds: string[]; byId: Map<string, Card>; moreDue: number; onExit: () => void; onMore: () => void
}) {
  const total = results.length
  const unique = new Set(results.map((r) => r.cardId)).size
  const correct = results.filter((r) => r.grade > Rating.Again).length
  const minutes = Math.max(1, Math.round((Date.now() - startedAt) / 60000))
  const nextDue = Math.min(...[...new Set(sessionIds)].map((id) => byId.get(id)?.due ?? Infinity).filter((d) => d > Date.now()))
  const counts = GRADES.map((g) => ({ ...g, n: results.filter((r) => r.grade === g.grade).length }))
  const max = Math.max(1, ...counts.map((c) => c.n))
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-3xl pt-6">
      <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-accent">Sitzung abgeschlossen</div>
      <h2 className="font-serif text-[48px] leading-[1.05] text-fg">{total ? 'Gut gemacht.' : 'Sitzung beendet.'}</h2>
      <p className="mt-3 text-[15px] text-muted">
        {total ? <>Du hast {unique} {unique === 1 ? 'Karte' : 'Karten'} in {total} {total === 1 ? 'Wiederholung' : 'Wiederholungen'} gelernt.</> : 'Es wurden keine Karten bewertet.'}
        {Number.isFinite(nextDue) && <> Nächste Fälligkeit in <span className="num text-fg">{formatInterval(nextDue - Date.now())}</span>.</>}
      </p>
      <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-card)] bg-line hairline">
        {[['Wiederholungen', total, ''], ['Gewusst', total ? Math.round((correct / total) * 100) : 0, '%'], ['Dauer', minutes, 'Min.']].map(([l, v, u]) => (
          <div key={l as string} className="bg-surface px-6 py-5">
            <div className="text-[12px] text-muted">{l}</div>
            <div className="mt-1 flex items-baseline gap-1"><span className="num text-[30px] text-fg">{v}</span><span className="text-[13px] text-muted">{u}</span></div>
          </div>
        ))}
      </div>
      <div className="mt-8 space-y-2.5">
        {counts.map((c) => (
          <div key={c.grade} className="grid grid-cols-[80px_1fr_40px] items-center gap-4 text-[13px]">
            <span className="text-muted">{c.label}</span>
            <div className="h-2 overflow-hidden rounded-full bg-raised">
              <motion.div className="h-full rounded-full" style={{ background: c.grade === Rating.Again ? 'var(--color-err)' : 'var(--color-accent)', opacity: c.grade === Rating.Again ? 0.8 : 0.45 + c.grade * 0.13 }}
                initial={{ width: 0 }} animate={{ width: `${(c.n / max) * 100}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
            </div>
            <span className="num text-right text-fg">{c.n}</span>
          </div>
        ))}
      </div>
      <div className="mt-10 flex gap-3">
        <Button variant="primary" icon={<Layers size={15} />} onClick={onExit}>Zur Übersicht</Button>
        {moreDue > 0 && <Button icon={<RotateCcw size={15} />} onClick={onMore}>Weitere {moreDue} fällige Karten</Button>}
      </div>
    </motion.div>
  )
}
