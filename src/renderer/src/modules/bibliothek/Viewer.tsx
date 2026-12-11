import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, LoaderCircle, Minus, Plus, Maximize, NotebookPen, Star } from 'lucide-react'
import type { LibraryDoc } from '@shared/api'
import { cx } from '../../design/ui'
import { api } from '../../lib/api'
import { useNav } from '../../lib/nav'
import { Markdown } from '../notizen/MarkdownView'
import { PdfViewer } from './PdfViewer'
import { KIND_LABEL, formatBytes, useLib } from './store'

/** Vollflächige Anzeige eines Dokuments innerhalb des App-Fensters. */
export function DocViewer({ doc, onClose }: { doc: LibraryDoc; onClose: () => void }) {
  const { update, opened } = useLib()
  const go = useNav((s) => s.go)
  const [data, setData] = useState<ArrayBuffer | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState<{ n: number; total: number } | null>(null)

  useEffect(() => {
    let alive = true
    setData(null); setError(null)
    api.library.read(doc.id).then((b) => { if (alive) { setData(b); opened(doc.id) } }, (e: Error) => alive && setError(e.message.replace(/^Error invoking remote method '[^']+': (Error: )?/, '')))
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc.id])

  // Lesefortschritt verzögert speichern
  const saveT = useRef<ReturnType<typeof setTimeout>>(undefined)
  const onPage = (n: number, total: number): void => {
    setPage({ n, total })
    clearTimeout(saveT.current)
    saveT.current = setTimeout(() => { if (n !== doc.progressPage) void update(doc.id, { progressPage: n }) }, 700)
  }
  useEffect(() => () => clearTimeout(saveT.current), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => { if (e.key === 'Escape' && !(e.target as HTMLElement)?.closest?.('input, textarea')) onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="flex h-full min-h-0 flex-col pt-10">
      <div className="flex shrink-0 items-center gap-4 border-b border-line px-6 pb-3">
        <button onClick={onClose} className="no-drag inline-flex h-9 items-center gap-2 rounded-full pl-2.5 pr-4 text-[13px] text-muted hover:bg-raised hover:text-fg">
          <ArrowLeft size={16} /> Bibliothek
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-serif text-[26px] leading-tight text-fg">{doc.title}</h1>
          <div className="mt-0.5 flex items-center gap-2 text-[11.5px] text-faint">
            <span>{KIND_LABEL[doc.kind]}</span><span>·</span><span className="num">{formatBytes(doc.size)}</span>
            {doc.category && <><span>·</span><span>{doc.category}</span></>}
            {page && <><span>·</span><span className="num">Seite {page.n} von {page.total}</span></>}
          </div>
        </div>
        {page && page.total > 1 && (
          <div className="no-drag hidden w-40 items-center gap-2 xl:flex" title="Lesefortschritt">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-line-strong"><div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${(page.n / page.total) * 100}%` }} /></div>
            <span className="num text-[11px] text-muted">{Math.round((page.n / page.total) * 100)} %</span>
          </div>
        )}
        <button onClick={() => void update(doc.id, { favorite: !doc.favorite })} aria-pressed={doc.favorite} aria-label="Favorit"
          className={cx('no-drag grid h-9 w-9 place-items-center rounded-full hover:bg-raised', doc.favorite ? 'text-warn' : 'text-muted hover:text-fg')}>
          <Star size={16} fill={doc.favorite ? 'currentColor' : 'none'} />
        </button>
        <button onClick={() => go('notizen', { new: '1', doc: doc.id })}
          className="no-drag inline-flex h-9 items-center gap-2 rounded-full bg-raised px-4 text-[12.5px] font-medium text-fg hairline hover:border-line-strong">
          <NotebookPen size={14} /> Notiz zum Dokument
        </button>
      </div>
      <div className="min-h-0 flex-1">
        {error ? (
          <div className="grid h-full place-items-center px-10 text-center"><div className="max-w-md text-[14px] leading-relaxed text-err">{error}</div></div>
        ) : !data ? (
          <div className="grid h-full place-items-center text-muted"><LoaderCircle className="animate-spin" size={22} /></div>
        ) : doc.kind === 'pdf' ? (
          <PdfViewer data={data} initialPage={doc.progressPage} onPage={onPage}
            onPages={(n) => { if (n !== doc.pages) void update(doc.id, { pages: n }) }} />
        ) : doc.kind === 'image' ? (
          <ImageView data={data} mime={doc.mime} title={doc.title} />
        ) : (
          <TextView data={data} markdown={doc.mime === 'text/markdown'} />
        )}
      </div>
    </motion.div>
  )
}

function ImageView({ data, mime, title }: { data: ArrayBuffer; mime: string; title: string }) {
  const url = useMemo(() => URL.createObjectURL(new Blob([data], { type: mime })), [data, mime])
  useEffect(() => () => URL.revokeObjectURL(url), [url])
  const [zoom, setZoom] = useState<number | 'fit'>('fit')
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null)
  const btn = 'grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-raised hover:text-fg'
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center gap-1 border-b border-line px-4 py-2 text-[12px] text-muted">
        <button className={btn} aria-label="Verkleinern" onClick={() => setZoom((z) => Math.max(0.1, (z === 'fit' ? 1 : z) / 1.25))}><Minus size={15} /></button>
        <span className="num w-14 text-center">{zoom === 'fit' ? 'Einpassen' : `${Math.round(zoom * 100)} %`}</span>
        <button className={btn} aria-label="Vergrößern" onClick={() => setZoom((z) => Math.min(8, (z === 'fit' ? 1 : z) * 1.25))}><Plus size={15} /></button>
        <button onClick={() => setZoom('fit')} className={cx('ml-1 inline-flex h-8 items-center gap-1.5 rounded-full px-3 font-medium', zoom === 'fit' ? 'bg-accent-dim text-accent' : 'hover:bg-raised hover:text-fg')}><Maximize size={13} /> Einpassen</button>
        <button onClick={() => setZoom(1)} className={cx('inline-flex h-8 items-center rounded-full px-3 font-medium', zoom === 1 ? 'bg-accent-dim text-accent' : 'hover:bg-raised hover:text-fg')}>Originalgröße</button>
        {nat && <span className="num ml-auto text-faint">{nat.w} × {nat.h} px</span>}
      </div>
      <div className={cx('min-h-0 flex-1 overflow-auto', zoom === 'fit' && 'grid place-items-center p-8')}>
        <img src={url} alt={title} draggable={false} onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
          className={cx('select-none', zoom === 'fit' ? 'max-h-full max-w-full object-contain' : 'm-8 max-w-none')}
          style={zoom === 'fit' || !nat ? undefined : { width: nat.w * zoom, height: nat.h * zoom }} />
      </div>
    </div>
  )
}

function TextView({ data, markdown }: { data: ArrayBuffer; markdown: boolean }) {
  const text = useMemo(() => new TextDecoder().decode(data), [data])
  const [size, setSize] = useState(16)
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center gap-1 border-b border-line px-4 py-2 text-[12px] text-muted">
        <span className="mr-2">Lesemodus</span>
        <button className="grid h-8 w-8 place-items-center rounded-full hover:bg-raised hover:text-fg" aria-label="Schrift verkleinern" onClick={() => setSize((s) => Math.max(12, s - 1))}><Minus size={15} /></button>
        <span className="num w-10 text-center">{size} px</span>
        <button className="grid h-8 w-8 place-items-center rounded-full hover:bg-raised hover:text-fg" aria-label="Schrift vergrößern" onClick={() => setSize((s) => Math.min(24, s + 1))}><Plus size={15} /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <article className="mx-auto max-w-[72ch] px-10 py-12 select-text" style={{ fontSize: size }}>
          {markdown ? <Markdown source={text} className="text-[1em]!" /> : <pre className="whitespace-pre-wrap font-sans leading-[1.75] text-fg/90">{text}</pre>}
        </article>
      </div>
    </div>
  )
}
