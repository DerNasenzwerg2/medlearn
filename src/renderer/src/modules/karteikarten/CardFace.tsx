import type { Card } from '@shared/api'
import { cx } from '../../design/ui'
import { parseCloze } from './cloze'

/** Textgröße abhängig von der Länge – kurze Fragen groß in Serif, lange Antworten ruhiger. */
export function sizeFor(text: string): string {
  const n = text.length
  if (n < 60) return 'text-[34px] leading-[1.18]'
  if (n < 140) return 'text-[28px] leading-[1.25]'
  if (n < 260) return 'text-[23px] leading-[1.35]'
  return 'text-[19px] leading-[1.45]'
}

export function ClozeText({ text, reveal, className }: { text: string; reveal: boolean; className?: string }) {
  return (
    <span className={cx('whitespace-pre-line', className)}>
      {parseCloze(text).map((s, i) =>
        s.type === 'text' ? <span key={i}>{s.text}</span> : reveal
          ? <span key={i} className="rounded-md bg-accent-dim px-1.5 text-accent">{s.answer}</span>
          : <span key={i} className="mx-0.5 inline-block min-w-[3.2em] rounded-md border-b-2 border-accent/60 bg-raised px-2 text-center text-muted">{s.hint ?? '…'}</span>
      )}
    </span>
  )
}

/** Eine Kartenseite für Lernsitzung und Vorschau. */
export function CardFace({ card, side }: { card: Card; side: 'front' | 'back' }) {
  const cloze = card.kind === 'cloze'
  const main = side === 'front' || cloze ? card.front : card.back
  return (
    <div className="flex w-full flex-col items-center gap-6 text-center">
      {card.image && side === 'front' && (
        <img src={card.image} alt="" className="max-h-[300px] max-w-full rounded-2xl object-contain hairline" draggable={false} />
      )}
      {side === 'back' && !cloze && (
        <p className="max-w-2xl whitespace-pre-line border-b border-line pb-5 text-[14px] leading-relaxed text-muted">{card.front}</p>
      )}
      <div className={cx('font-serif text-fg', sizeFor(main))}>
        {cloze ? <ClozeText text={card.front} reveal={side === 'back'} /> : <span className="whitespace-pre-line">{main}</span>}
      </div>
      {side === 'back' && cloze && card.back.trim() && (
        <p className="max-w-xl whitespace-pre-line text-[14.5px] leading-relaxed text-muted">{card.back}</p>
      )}
      {side === 'back' && !cloze && card.image && (
        <img src={card.image} alt="" className="max-h-[180px] max-w-full rounded-2xl object-contain opacity-90 hairline" draggable={false} />
      )}
    </div>
  )
}
