import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import type { Deck } from '@shared/api'
import { Button, cx } from '../../design/ui'
import { newDeck } from '../../lib/fsrs'
import { Modal, Field, inputCls } from './Dialog'
import { DECK_COLORS, useKK } from './store'

export function DeckEditor({ open, deck, onClose, onSaved }: { open: boolean; deck: Deck | null; onClose: () => void; onSaved?: (d: Deck) => void }) {
  const saveDeck = useKK((s) => s.saveDeck)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [color, setColor] = useState(DECK_COLORS[0])
  const [error, setError] = useState<string | null>(null)
  const builtin = !!deck?.builtin

  useEffect(() => {
    if (!open) return
    setName(deck?.name ?? ''); setDescription(deck?.description ?? ''); setColor(deck?.color ?? DECK_COLORS[0]); setError(null)
  }, [open, deck])

  const save = async (): Promise<void> => {
    if (!name.trim()) { setError('Bitte einen Namen eingeben.'); return }
    const d = deck ? { ...deck, name: builtin ? deck.name : name.trim(), description: builtin ? deck.description : description.trim(), color } : newDeck({ name: name.trim(), description: description.trim(), color })
    await saveDeck(d)
    onSaved?.(d)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={deck ? 'Kartensatz bearbeiten' : 'Neuer Kartensatz'} width={520}
      footer={<><Button variant="ghost" onClick={onClose}>Abbrechen</Button><Button variant="primary" onClick={() => void save()}>{deck ? 'Speichern' : 'Anlegen'}</Button></>}>
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); void save() }}>
        <Field label="Name" hint={builtin ? 'Vorgefertigte Kartensätze behalten ihren Namen; die Farbe kannst du ändern.' : undefined}>
          <input autoFocus value={name} disabled={builtin} onChange={(e) => setName(e.target.value)} className={cx(inputCls, 'disabled:opacity-50')} placeholder="z. B. Herz-Kreislauf" maxLength={80} />
        </Field>
        <Field label="Beschreibung (optional)">
          <textarea value={description} disabled={builtin} onChange={(e) => setDescription(e.target.value)} rows={2} className={cx(inputCls, 'resize-none disabled:opacity-50')} maxLength={240} />
        </Field>
        <div>
          <div className="mb-2 text-[12px] font-medium text-muted">Farbe</div>
          <div className="flex gap-2.5">
            {DECK_COLORS.map((c) => (
              <button type="button" key={c} onClick={() => setColor(c)} aria-label={`Farbe ${c}`}
                className={cx('grid h-8 w-8 place-items-center rounded-full transition-transform hover:scale-110', color === c && 'ring-2 ring-fg/70 ring-offset-2 ring-offset-surface')}
                style={{ background: c }}>
                {color === c && <Check size={14} className="text-black/70" />}
              </button>
            ))}
          </div>
        </div>
        {error && <div className="rounded-xl bg-err/10 px-4 py-3 text-[13px] text-err">{error}</div>}
      </form>
    </Modal>
  )
}
