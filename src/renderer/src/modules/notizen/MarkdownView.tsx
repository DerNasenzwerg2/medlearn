import { Fragment, type ReactNode } from 'react'
import { Check } from 'lucide-react'
import { cx } from '../../design/ui'
import { parseMarkdown, type Inline, type ListItem } from './markdown'

/**
 * Sichere Markdown-Darstellung: ausschließlich React-Elemente aus dem Syntaxbaum,
 * kein dangerouslySetInnerHTML – HTML im Text wird als Text angezeigt.
 */
export function Markdown({ source, onToggleTask, className }: { source: string; onToggleTask?: (line: number) => void; className?: string }) {
  const blocks = parseMarkdown(source)
  return (
    <div className={cx('md text-[14.5px] leading-[1.7] text-fg/90', className)}>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'h':
            return b.level === 1
              ? <h1 key={i} className="mb-3 mt-6 font-serif text-[30px] leading-tight text-fg first:mt-0">{inl(b.c)}</h1>
              : b.level === 2
                ? <h2 key={i} className="mb-2 mt-6 font-serif text-[23px] leading-tight text-fg first:mt-0">{inl(b.c)}</h2>
                : <h3 key={i} className="mb-1.5 mt-5 text-[15px] font-semibold text-fg first:mt-0">{inl(b.c)}</h3>
          case 'p': return <p key={i} className="my-2.5 first:mt-0">{inl(b.c)}</p>
          case 'quote': return <blockquote key={i} className="my-3 border-l-2 border-accent/50 pl-4 text-muted">{inl(b.c)}</blockquote>
          case 'code': return <pre key={i} className="my-3 overflow-x-auto rounded-xl bg-raised p-3.5 font-mono text-[12.5px] leading-relaxed text-fg/85 hairline">{b.v}</pre>
          case 'hr': return <hr key={i} className="my-5 border-line-strong" />
          case 'ul': return <ul key={i} className="my-2.5 space-y-1 first:mt-0">{b.items.map((it, k) => <Item key={k} item={it} bullet="•" onToggle={onToggleTask} />)}</ul>
          case 'ol': return <ol key={i} className="my-2.5 space-y-1 first:mt-0">{b.items.map((it, k) => <Item key={k} item={it} bullet={`${b.start + k}.`} onToggle={onToggleTask} />)}</ol>
        }
      })}
    </div>
  )
}

function Item({ item, bullet, onToggle }: { item: ListItem; bullet: string; onToggle?: (line: number) => void }) {
  if (item.checked === undefined) {
    return <li className="flex gap-2.5"><span className="num w-4 shrink-0 text-right text-[12.5px] leading-[1.7rem] text-faint">{bullet}</span><span>{inl(item.c)}</span></li>
  }
  return (
    <li className="flex items-start gap-2.5">
      <button type="button" role="checkbox" aria-checked={item.checked} disabled={!onToggle} onClick={() => onToggle?.(item.line)}
        className={cx('mt-[5px] grid h-[17px] w-[17px] shrink-0 place-items-center rounded-[5px] transition-colors',
          item.checked ? 'bg-accent text-ink' : 'border border-line-strong hover:border-accent/60')}>
        {item.checked && <Check size={12} strokeWidth={3} />}
      </button>
      <span className={cx(item.checked && 'text-muted line-through decoration-faint')}>{inl(item.c)}</span>
    </li>
  )
}

function inl(c: Inline[]): ReactNode {
  return c.map((n, i) => {
    switch (n.t) {
      case 'text': return <Fragment key={i}>{n.v}</Fragment>
      case 'strong': return <strong key={i} className="font-semibold text-fg">{inl(n.c)}</strong>
      case 'em': return <em key={i} className="italic">{inl(n.c)}</em>
      case 'code': return <code key={i} className="rounded-md bg-raised px-1.5 py-0.5 font-mono text-[0.86em] text-accent hairline">{n.v}</code>
    }
  })
}
