import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Minus, Plus, MoveHorizontal, Search, X, LoaderCircle } from 'lucide-react'
import { cx } from '../../design/ui'
import { closePdf, openPdf, pageText, TextLayer, type PDFDocumentProxy } from './pdf'
import { fold } from '../notizen/logic'
import './pdf.css'

interface Size { w: number; h: number }
const ZOOMS = [0.5, 0.67, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3]
const GAP = 20

/** PDF-Ansicht mit fortlaufenden Seiten, Seitennavigation, Zoom und Volltextsuche (pdf.js). */
export function PdfViewer({ data, initialPage, onPage, onPages }: {
  data: ArrayBuffer
  initialPage?: number | null
  /** aktuelle Seite (für den Lesefortschritt) */
  onPage?: (page: number, total: number) => void
  /** tatsächliche Seitenzahl nach dem Laden */
  onPages?: (total: number) => void
}) {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [sizes, setSizes] = useState<Size[]>([])
  const [zoom, setZoom] = useState<number | 'fit' | 'auto'>('auto')
  const [width, setWidth] = useState(800)
  const [page, setPage] = useState(1)
  const [pageInput, setPageInput] = useState('1')
  const scroller = useRef<HTMLDivElement>(null)
  const restored = useRef(false)

  // Dokument laden
  useEffect(() => {
    let doc: PDFDocumentProxy | null = null
    let alive = true
    setPdf(null); setError(null); restored.current = false
    openPdf(data.slice(0)).then(async (d) => {
      doc = d
      if (!alive) { closePdf(d); return }
      const first = (await d.getPage(1)).getViewport({ scale: 1 })
      const s = Array.from({ length: d.numPages }, () => ({ w: first.width, h: first.height }))
      setSizes(s)
      setPdf(d)
      onPages?.(d.numPages)
      // weitere Seitengrößen im Hintergrund nachladen (gemischte Formate)
      for (let i = 2; i <= d.numPages && alive; i++) {
        const v = (await d.getPage(i)).getViewport({ scale: 1 })
        if (Math.abs(v.width - first.width) > 1 || Math.abs(v.height - first.height) > 1) {
          setSizes((prev) => prev.map((p, k) => (k === i - 1 ? { w: v.width, h: v.height } : p)))
        }
      }
    }).catch((e: Error) => alive && setError(e?.name === 'PasswordException' ? 'Passwortgeschützte PDFs werden nicht unterstützt.' : `PDF konnte nicht geöffnet werden: ${e?.message ?? e}`))
    return () => { alive = false; closePdf(doc) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  // Breite des Anzeigebereichs (für „Seitenbreite“)
  useLayoutEffect(() => {
    const el = scroller.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(el.clientWidth))
    ro.observe(el)
    setWidth(el.clientWidth)
    return () => ro.disconnect()
  }, [])

  const maxW = sizes.reduce((m, s) => Math.max(m, s.w), 1)
  const fitScale = Math.max(0.3, Math.min(3, (width - 64) / maxW))
  // Standard: Seitenbreite, aber höchstens 140 % (gut lesbare Zeilenlänge auf großen Bildschirmen)
  const scale = zoom === 'fit' ? fitScale : zoom === 'auto' ? Math.min(fitScale, 1.4) : zoom
  const tops = useMemo(() => {
    const t: number[] = []
    let y = GAP
    for (const s of sizes) { t.push(y); y += s.h * scale + GAP }
    return t
  }, [sizes, scale])

  const scrollToPage = useCallback((n: number, behavior: ScrollBehavior = 'smooth') => {
    const el = scroller.current
    if (!el || !tops.length) return
    const p = Math.max(1, Math.min(tops.length, n))
    el.scrollTo({ top: tops[p - 1] - GAP / 2, behavior })
  }, [tops])

  // Lesefortschritt wiederherstellen
  useEffect(() => {
    if (!pdf || restored.current || !tops.length) return
    restored.current = true
    if (initialPage && initialPage > 1) requestAnimationFrame(() => scrollToPage(initialPage, 'auto'))
  }, [pdf, tops, initialPage, scrollToPage])

  // aktuelle Seite beim Scrollen bestimmen; Zoom behält die relative Position
  const onScroll = (): void => {
    const el = scroller.current
    if (!el || !tops.length) return
    const mid = el.scrollTop + el.clientHeight * 0.35
    let p = 1
    for (let i = 0; i < tops.length; i++) if (tops[i] <= mid) p = i + 1
    if (p !== page) { setPage(p); setPageInput(String(p)) }
  }
  const prevScale = useRef(scale)
  useLayoutEffect(() => {
    const el = scroller.current
    if (el && prevScale.current !== scale) el.scrollTop = el.scrollTop * (scale / prevScale.current)
    prevScale.current = scale
  }, [scale])

  useEffect(() => { if (pdf) onPage?.(page, pdf.numPages) }, [page, pdf]) // eslint-disable-line react-hooks/exhaustive-deps

  // ---- Suche
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [hits, setHits] = useState<{ page: number; count: number }[] | null>(null)
  const [hitIdx, setHitIdx] = useState(0)
  const [searching, setSearching] = useState(false)
  const textCache = useRef(new Map<number, string>())
  useEffect(() => { textCache.current.clear() }, [pdf])
  useEffect(() => {
    if (!pdf || fold(query).trim().length < 2) { setHits(null); return }
    let alive = true
    const q = fold(query).trim()
    const t = setTimeout(async () => {
      setSearching(true)
      const res: { page: number; count: number }[] = []
      for (let i = 1; i <= pdf.numPages && alive; i++) {
        let txt = textCache.current.get(i)
        if (txt === undefined) { txt = fold(await pageText(pdf, i).catch(() => '')); textCache.current.set(i, txt) }
        const count = txt.split(q).length - 1
        if (count) res.push({ page: i, count })
      }
      if (!alive) return
      setSearching(false)
      setHits(res)
      setHitIdx(0)
      if (res.length) scrollToPage(res.find((h) => h.page >= page)?.page ?? res[0].page)
    }, 250)
    return () => { alive = false; clearTimeout(t) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, pdf])
  const total = hits?.reduce((n, h) => n + h.count, 0) ?? 0
  const stepHit = (d: number): void => {
    if (!hits?.length) return
    const i = (hitIdx + d + hits.length) % hits.length
    setHitIdx(i)
    scrollToPage(hits[i].page)
  }

  // Tastatur: Pfeile/Bild-Tasten blättern, Strg+F sucht, Strg +/- zoomt
  const zoomStep = (d: number): void => {
    const next = d > 0 ? ZOOMS.find((z) => z > scale + 0.001) ?? ZOOMS[ZOOMS.length - 1] : [...ZOOMS].reverse().find((z) => z < scale - 0.001) ?? ZOOMS[0]
    setZoom(next)
  }
  const searchInput = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      const typing = (e.target as HTMLElement)?.closest?.('input, textarea')
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') { e.preventDefault(); setSearchOpen(true); setTimeout(() => searchInput.current?.select(), 0); return }
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '=')) { e.preventDefault(); zoomStep(1); return }
      if ((e.ctrlKey || e.metaKey) && e.key === '-') { e.preventDefault(); zoomStep(-1); return }
      if (typing) return
      if (e.key === 'PageDown' || e.key === 'ArrowRight') { e.preventDefault(); scrollToPage(page + 1) }
      if (e.key === 'PageUp' || e.key === 'ArrowLeft') { e.preventDefault(); scrollToPage(page - 1) }
      if (e.key === 'Home') { e.preventDefault(); scrollToPage(1) }
      if (e.key === 'End' && pdf) { e.preventDefault(); scrollToPage(pdf.numPages) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const btn = 'grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-fg disabled:opacity-30 disabled:hover:bg-transparent'

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center gap-1 border-b border-line px-4 py-2">
        <button className={btn} aria-label="Vorherige Seite" disabled={page <= 1} onClick={() => scrollToPage(page - 1)}><ChevronLeft size={17} /></button>
        <form className="flex items-center gap-1.5 text-[12.5px] text-muted" onSubmit={(e) => { e.preventDefault(); scrollToPage(Number(pageInput) || 1) }}>
          <input aria-label="Seite" value={pageInput} onChange={(e) => setPageInput(e.target.value.replace(/\D/g, '').slice(0, 5))} onBlur={() => setPageInput(String(page))}
            className="num h-7 w-11 rounded-lg bg-raised text-center text-[12.5px] text-fg outline-none hairline focus:border-accent/50" />
          <span className="num">/ {pdf?.numPages ?? '–'}</span>
        </form>
        <button className={btn} aria-label="Nächste Seite" disabled={!pdf || page >= pdf.numPages} onClick={() => scrollToPage(page + 1)}><ChevronRight size={17} /></button>

        <div className="mx-3 h-5 w-px bg-line-strong" />
        <button className={btn} aria-label="Verkleinern" onClick={() => zoomStep(-1)}><Minus size={15} /></button>
        <span className="num w-12 text-center text-[12px] text-muted">{Math.round(scale * 100)} %</span>
        <button className={btn} aria-label="Vergrößern" onClick={() => zoomStep(1)}><Plus size={15} /></button>
        <button onClick={() => setZoom('fit')} aria-pressed={zoom === 'fit'}
          className={cx('ml-1 inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors', zoom === 'fit' ? 'bg-accent-dim text-accent' : 'text-muted hover:bg-raised hover:text-fg')}>
          <MoveHorizontal size={14} /> Seitenbreite
        </button>

        <div className="ml-auto flex items-center gap-1">
          {searchOpen ? (
            <div className="flex items-center gap-1 rounded-full bg-raised pl-3 pr-1 hairline">
              <Search size={14} className="text-faint" />
              <input ref={searchInput} autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Im Dokument suchen"
                onKeyDown={(e) => { if (e.key === 'Enter') stepHit(e.shiftKey ? -1 : 1); if (e.key === 'Escape') { setSearchOpen(false); setQuery('') } }}
                className="h-8 w-48 bg-transparent text-[12.5px] text-fg outline-none placeholder:text-faint" />
              <span className="num min-w-16 text-right text-[11.5px] text-muted">
                {searching ? <LoaderCircle size={13} className="ml-auto animate-spin" /> : hits ? (hits.length ? `${total} auf ${hits.length} S.` : 'keine Treffer') : ''}
              </span>
              <button className={btn} aria-label="Vorheriger Treffer" disabled={!hits?.length} onClick={() => stepHit(-1)}><ChevronUp size={15} /></button>
              <button className={btn} aria-label="Nächster Treffer" disabled={!hits?.length} onClick={() => stepHit(1)}><ChevronDown size={15} /></button>
              <button className={btn} aria-label="Suche schließen" onClick={() => { setSearchOpen(false); setQuery('') }}><X size={14} /></button>
            </div>
          ) : (
            <button onClick={() => setSearchOpen(true)} className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium text-muted hover:bg-raised hover:text-fg">
              <Search size={14} /> Suchen
            </button>
          )}
        </div>
      </div>

      <div ref={scroller} onScroll={onScroll} className="relative min-h-0 flex-1 overflow-auto bg-ink">
        {error ? (
          <div className="grid h-full place-items-center px-8 text-center text-[13.5px] text-err">{error}</div>
        ) : !pdf ? (
          <div className="grid h-full place-items-center text-muted"><LoaderCircle className="animate-spin" size={22} /></div>
        ) : (
          <div className="relative mx-auto" style={{ width: maxW * scale + 64, height: (tops[tops.length - 1] ?? 0) + (sizes[sizes.length - 1]?.h ?? 0) * scale + GAP }}>
            {sizes.map((s, i) => (
              <PdfPage key={i} pdf={pdf} n={i + 1} scale={scale} size={s} top={tops[i]} root={scroller} query={hits?.some((h) => h.page === i + 1) ? query : ''} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** Eine Seite: wird erst gezeichnet, wenn sie in die Nähe des sichtbaren Bereichs kommt. */
function PdfPage({ pdf, n, scale, size, top, root, query }: {
  pdf: PDFDocumentProxy; n: number; scale: number; size: Size; top: number; root: React.RefObject<HTMLDivElement | null>; query: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const textEl = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [rendered, setRendered] = useState(false)
  const qRef = useRef(query)
  qRef.current = query
  // Treffer markieren (ganze Textstücke, die den Suchbegriff enthalten)
  const mark = useCallback(() => {
    const tc = textEl.current
    if (!tc) return
    const q = fold(qRef.current).trim()
    tc.querySelectorAll('span').forEach((s) => s.classList.toggle('pdf-hit', q.length >= 2 && fold(s.textContent ?? '').includes(q)))
  }, [])
  useEffect(mark, [query, mark])

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { root: root.current, rootMargin: '900px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [root])

  useEffect(() => {
    if (!visible) return
    let cancelled = false
    let task: { cancel(): void } | null = null
    let tl: TextLayer | null = null
    void (async () => {
      const p = await pdf.getPage(n)
      if (cancelled || !canvas.current || !textEl.current) return
      const vp = p.getViewport({ scale })
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const c = canvas.current
      c.width = Math.floor(vp.width * dpr)
      c.height = Math.floor(vp.height * dpr)
      c.style.width = `${vp.width}px`
      c.style.height = `${vp.height}px`
      const t = p.render({ canvas: c, viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined })
      task = t
      try { await t.promise } catch { return }
      if (cancelled) return
      setRendered(true)
      const tc = textEl.current
      tc.replaceChildren()
      tc.style.setProperty('--total-scale-factor', String(scale))
      tc.style.setProperty('--scale-factor', String(scale))
      tl = new TextLayer({ textContentSource: p.streamTextContent(), container: tc, viewport: vp })
      await tl.render().catch(() => undefined)
      if (!cancelled) mark()
    })()
    return () => { cancelled = true; task?.cancel(); tl?.cancel() }
  }, [visible, pdf, n, scale, mark])

  return (
    <div ref={box} className="absolute left-1/2 -translate-x-1/2 overflow-hidden rounded-[3px] bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
      style={{ top, width: size.w * scale, height: size.h * scale }} data-page={n}>
      <canvas ref={canvas} className={cx('block transition-opacity duration-300', rendered ? 'opacity-100' : 'opacity-0')} />
      <div ref={textEl} className="pdf-text" />
      {!rendered && <div className="absolute inset-0 grid place-items-center text-[12px] text-black/30"><span className="num">{n}</span></div>}
    </div>
  )
}
