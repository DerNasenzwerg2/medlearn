// Vorschaubilder für das Raster: nur im Arbeitsspeicher, nacheinander erzeugt (keine Parallel-Last).
import type { LibraryDoc } from '@shared/api'
import { api } from '../../lib/api'
import { closePdf, openPdf } from './pdf'

export type Thumb = { kind: 'image'; url: string } | { kind: 'text'; text: string } | null

/** Vorschau nur für Dateien bis zu dieser Größe (die ganze Datei wird dafür gelesen). */
const MAX_THUMB_BYTES = 40 * 1024 * 1024
const cache = new Map<string, Promise<Thumb>>()
let chain: Promise<unknown> = Promise.resolve()

const key = (d: LibraryDoc): string => `${d.id}:${d.sha256}`

export function getThumb(d: LibraryDoc): Promise<Thumb> {
  if (d.missing || d.size > MAX_THUMB_BYTES) return Promise.resolve(null)
  const k = key(d)
  let p = cache.get(k)
  if (!p) {
    p = chain.then(() => make(d)).catch((e: unknown) => { console.warn('Vorschau nicht möglich:', d.title, String(e)); return null })
    chain = p
    cache.set(k, p)
  }
  return p
}

export function dropThumb(d: LibraryDoc): void {
  const k = key(d)
  void cache.get(k)?.then((t) => { if (t?.kind === 'image') URL.revokeObjectURL(t.url) })
  cache.delete(k)
}

async function make(d: LibraryDoc): Promise<Thumb> {
  const buf = await api.library.read(d.id)
  if (d.kind === 'image') return { kind: 'image', url: URL.createObjectURL(new Blob([buf], { type: d.mime })) }
  if (d.kind === 'text') return { kind: 'text', text: new TextDecoder().decode(buf.slice(0, 2400)) }
  const pdf = await openPdf(buf)
  try {
    const page = await pdf.getPage(1)
    const base = page.getViewport({ scale: 1 })
    const vp = page.getViewport({ scale: 420 / base.width })
    const c = document.createElement('canvas')
    c.width = Math.floor(vp.width)
    c.height = Math.floor(vp.height)
    await page.render({ canvas: c, viewport: vp }).promise
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/png'))
    return blob ? { kind: 'image', url: URL.createObjectURL(blob) } : null
  } finally {
    closePdf(pdf)
  }
}
