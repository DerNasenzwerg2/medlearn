import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { ImagePlus, Trash2, Star, Flag, Brackets, X } from 'lucide-react'
import type { Card, CardKind, Deck } from '@shared/api'
import { Button, Segmented, Toggle, Kbd, Pill, cx } from '../../design/ui'
import { newCard } from '../../lib/fsrs'
import { Modal, Field, inputCls, selectCls } from './Dialog'
import { clozeGapCount, wrapCloze } from './cloze'
import { ClozeText } from './CardFace'
import { fileToDataUrl } from './image'
import { useKK } from './store'

const KIND_OPTS: { value: CardKind; label: string }[] = [
  { value: 'basic', label: 'Frage – Antwort' },
  { value: 'cloze', label: 'Lückentext' },
  { value: 'anatomy', label: 'Anatomie' }
]

type Draft = Pick<Card, 'kind' | 'deckId' | 'front' | 'back' | 'image' | 'structureId' | 'tags' | 'favorite' | 'difficult'>

const emptyDraft = (deckId: string, keep?: Partial<Draft>): Draft => ({
  kind: keep?.kind ?? 'basic', deckId, front: '', back: '', image: null, structureId: null, tags: keep?.tags ?? [], favorite: false, difficult: false
})

export function CardEditor({ open, card, deckId, onClose }: { open: boolean; card: Card | null; deckId: string; onClose: () => void }) {
  const decks = useKK((s) => s.decks)
  const allCards = useKK((s) => s.cards)
  const saveCard = useKK((s) => s.saveCard)
  const own = decks.filter((d) => !d.builtin)
  const [d, setD] = useState<Draft>(() => emptyDraft(deckId))
  const [tagInput, setTagInput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [savedCount, setSavedCount] = useState(0)
  const frontRef = useRef<HTMLTextAreaElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    setD(card ? { kind: card.kind, deckId: card.deckId, front: card.front, back: card.back, image: card.image ?? null, structureId: card.structureId ?? null, tags: card.tags, favorite: card.favorite, difficult: card.difficult } : emptyDraft(deckId))
    setTagInput(''); setError(null); setSavedCount(0)
    setTimeout(() => frontRef.current?.focus(), 60)
  }, [open, card, deckId])

  const knownTags = useMemo(() => [...new Set(allCards.flatMap((c) => c.tags))].sort((a, b) => a.localeCompare(b, 'de')), [allCards])
  const set = <K extends keyof Draft>(k: K, v: Draft[K]): void => setD((x) => ({ ...x, [k]: v }))

  const addTag = (raw: string): void => {
    const t = raw.trim().replace(/,$/, '').trim()
    if (t && !d.tags.includes(t)) set('tags', [...d.tags, t])
    setTagInput('')
  }

  const insertGap = (): void => {
    const el = frontRef.current
    if (!el) return
    const { text, cursor } = wrapCloze(d.front, el.selectionStart, el.selectionEnd)
    set('front', text)
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(cursor, cursor) })
  }

  const validate = (): string | null => {
    if (!d.deckId) return 'Bitte zuerst einen eigenen Kartensatz anlegen.'
    if (!d.front.trim()) return d.kind === 'cloze' ? 'Bitte einen Text mit mindestens einer Lücke eingeben.' : 'Bitte eine Frage eingeben.'
    if (d.kind === 'cloze' && clozeGapCount(d.front) === 0) return 'Der Lückentext enthält noch keine Lücke. Markiere ein Wort und wähle „Lücke aus Auswahl“.'
    if (d.kind !== 'cloze' && !d.back.trim()) return 'Bitte eine Antwort eingeben.'
    if (d.kind === 'anatomy' && !d.structureId?.trim() && !d.image) return 'Für eine Anatomie-Karte bitte eine Struktur-ID oder ein Bild angeben.'
    return null
  }

  const save = async (next: boolean): Promise<void> => {
    const err = validate()
    if (err) { setError(err); return }
    setBusy(true)
    try {
      const pending = tagInput.trim() ? [...new Set([...d.tags, tagInput.trim()])] : d.tags
      const fields = { ...d, tags: pending, front: d.front.trim(), back: d.back.trim(), structureId: d.kind === 'anatomy' ? d.structureId?.trim() || null : null }
      const now = Date.now()
      await saveCard(card ? { ...card, ...fields, updatedAt: now } : newCard(fields, now))
      if (next && !card) {
        setD(emptyDraft(d.deckId, { kind: d.kind, tags: pending }))
        setTagInput(''); setError(null); setSavedCount((n) => n + 1)
        frontRef.current?.focus()
      } else onClose()
    } catch (e) {
      setError((e as Error).message)
    } finally { setBusy(false) }
  }

  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); void save(!card && e.shiftKey) }
    if (d.kind === 'cloze' && e.key.toLowerCase() === 'l' && (e.ctrlKey || e.metaKey) && e.shiftKey) { e.preventDefault(); insertGap() }
  }

  const pickImage = async (f: File | undefined): Promise<void> => {
    if (!f) return
    try { set('image', await fileToDataUrl(f)); setError(null) } catch (e) { setError((e as Error).message) }
  }

  return (
    <Modal open={open} onClose={onClose} title={card ? 'Karte bearbeiten' : 'Neue Karte'} width={760}
      footer={
        <>
          {savedCount > 0 && <span className="mr-auto text-[12.5px] text-ok">{savedCount} {savedCount === 1 ? 'Karte' : 'Karten'} gespeichert</span>}
          <span className="mr-2 hidden items-center gap-1 text-[11.5px] text-faint xl:flex"><Kbd>Strg</Kbd>+<Kbd>Enter</Kbd> speichern</span>
          <Button variant="ghost" onClick={onClose}>Abbrechen</Button>
          {!card && <Button onClick={() => void save(true)} disabled={busy}>Speichern & nächste</Button>}
          <Button variant="primary" onClick={() => void save(false)} disabled={busy}>Speichern</Button>
        </>
      }>
      <div className="space-y-5" onKeyDown={onKey}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented value={d.kind} options={KIND_OPTS} onChange={(v) => { set('kind', v); requestAnimationFrame(() => frontRef.current?.focus()) }} size="sm" />
          <select value={d.deckId} onChange={(e) => set('deckId', e.target.value)} className={selectCls} aria-label="Kartensatz">
            {own.map((x: Deck) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </div>

        <Field label={d.kind === 'cloze' ? 'Text mit Lücken' : d.kind === 'anatomy' ? 'Frage zur Struktur' : 'Frage'}
          hint={d.kind === 'cloze' ? <>Syntax <code className="num text-muted">{'{{c1::Antwort}}'}</code>, optional mit Hinweis <code className="num text-muted">{'{{c1::Antwort::Hinweis}}'}</code>. Alle Lücken einer Karte werden gemeinsam abgefragt.</> : undefined}>
          <div className="relative">
            <textarea ref={frontRef} value={d.front} onChange={(e) => set('front', e.target.value)} rows={d.kind === 'cloze' ? 4 : 3}
              placeholder={d.kind === 'cloze' ? 'z. B. Die Wirbelsäule hat {{c1::7}} Halswirbel.' : d.kind === 'anatomy' ? 'z. B. Benenne die markierte Struktur.' : 'z. B. Was ist ein Pulsdefizit?'}
              className={cx(inputCls, 'resize-y font-serif text-[19px] leading-snug')} />
          </div>
        </Field>
        {d.kind === 'cloze' && (
          <div className="-mt-2 flex flex-wrap items-center gap-3">
            <Button size="sm" icon={<Brackets size={14} />} onClick={insertGap}>Lücke aus Auswahl</Button>
            <span className="flex items-center gap-1 text-[11.5px] text-faint"><Kbd>Strg</Kbd>+<Kbd>Umschalt</Kbd>+<Kbd>L</Kbd></span>
            {d.front.trim() && (
              <div className="w-full rounded-xl bg-ink/40 px-4 py-3 text-[15px] text-fg hairline">
                <div className="mb-1 text-[11px] uppercase tracking-[0.14em] text-faint">Vorschau · {clozeGapCount(d.front)} Lücke{clozeGapCount(d.front) === 1 ? '' : 'n'}</div>
                <ClozeText text={d.front} reveal={false} className="font-serif text-[18px]" />
              </div>
            )}
          </div>
        )}

        <Field label={d.kind === 'cloze' ? 'Zusatzinformation (optional)' : d.kind === 'anatomy' ? 'Antwort (Name der Struktur)' : 'Antwort'}>
          <textarea value={d.back} onChange={(e) => set('back', e.target.value)} rows={3} className={cx(inputCls, 'resize-y')}
            placeholder={d.kind === 'cloze' ? 'Wird nach dem Aufdecken angezeigt.' : ''} />
        </Field>

        {d.kind === 'anatomy' && (
          <Field label="Struktur-ID (Anatomie-Katalog)" hint="Verknüpft die Karte mit einer Struktur des Anatomie-Atlas, z. B. eine FMA-ID.">
            <input value={d.structureId ?? ''} onChange={(e) => set('structureId', e.target.value)} className={cx(inputCls, 'num text-[13px]')} placeholder="z. B. FMA9611" />
          </Field>
        )}

        <div className="grid grid-cols-[1fr_auto] gap-6">
          <Field label="Schlagwörter" hint="Enter oder Komma fügt ein Schlagwort hinzu.">
            <div className={cx(inputCls, 'flex flex-wrap items-center gap-1.5 py-2')}>
              {d.tags.map((t) => (
                <Pill key={t} tone="accent">{t}<button aria-label={`${t} entfernen`} onClick={(e) => { e.preventDefault(); set('tags', d.tags.filter((x) => x !== t)) }}><X size={11} /></button></Pill>
              ))}
              <input value={tagInput} list="kk-tags" onChange={(e) => (e.target.value.endsWith(',') ? addTag(e.target.value) : setTagInput(e.target.value))}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) { e.preventDefault(); addTag(tagInput) } if (e.key === 'Backspace' && !tagInput && d.tags.length) set('tags', d.tags.slice(0, -1)) }}
                className="min-w-[120px] flex-1 bg-transparent text-[13px] outline-none placeholder:text-faint" placeholder={d.tags.length ? '' : 'z. B. Wirbelsäule'} />
              <datalist id="kk-tags">{knownTags.map((t) => <option key={t} value={t} />)}</datalist>
            </div>
          </Field>
          <div className="space-y-3 pt-6">
            <label className="flex items-center justify-between gap-4 text-[13px] text-muted"><span className="flex items-center gap-1.5"><Star size={14} /> Favorit</span><Toggle checked={d.favorite} onChange={(v) => set('favorite', v)} label="Favorit" /></label>
            <label className="flex items-center justify-between gap-4 text-[13px] text-muted"><span className="flex items-center gap-1.5"><Flag size={14} /> Schwierig</span><Toggle checked={d.difficult} onChange={(v) => set('difficult', v)} label="Schwierig" /></label>
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-[12px] font-medium text-muted">Bild</div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { void pickImage(e.target.files?.[0]); e.target.value = '' }} />
          {d.image ? (
            <div className="flex items-end gap-4">
              <img src={d.image} alt="" className="max-h-40 rounded-xl object-contain hairline" />
              <div className="flex gap-2">
                <Button size="sm" onClick={() => fileRef.current?.click()}>Ersetzen</Button>
                <Button size="sm" variant="danger" icon={<Trash2 size={13} />} onClick={() => set('image', null)}>Entfernen</Button>
              </div>
            </div>
          ) : (
            <button onClick={() => fileRef.current?.click()} className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line-strong py-5 text-[13px] text-muted transition-colors hover:border-accent/50 hover:text-fg">
              <ImagePlus size={16} /> Bild wählen <span className="text-faint">· wird auf max. 1600 px verkleinert und lokal gespeichert</span>
            </button>
          )}
        </div>

        {error && <div className="rounded-xl bg-err/10 px-4 py-3 text-[13px] text-err">{error}</div>}
      </div>
    </Modal>
  )
}
