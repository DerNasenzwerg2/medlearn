// pdf.js (pdfjs-dist), vollständig lokal gebündelt: Worker, Standardschriften, CMaps und Bilddecoder
// liegen als Assets im App-Paket. Kein Netzwerkzugriff, keine Skriptausführung aus PDFs (enableScripting ist
// nur Teil des Viewers aus pdf_viewer, den wir nicht verwenden), CSP bleibt unverändert (worker-src 'self').
import { GlobalWorkerOptions, getDocument, TextLayer, type PDFDocumentProxy } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = workerUrl

type UrlMap = Record<string, () => Promise<string>>
const toMap = (g: UrlMap): Record<string, () => Promise<string>> =>
  Object.fromEntries(Object.entries(g).map(([k, v]) => [k.split('/').pop()!, v]))

const ASSETS: Record<'standardFontDataUrl' | 'cMapUrl' | 'wasmUrl', Record<string, () => Promise<string>>> = {
  standardFontDataUrl: toMap(import.meta.glob('../../../../../node_modules/pdfjs-dist/standard_fonts/*.{pfb,ttf}', { query: '?url', import: 'default' }) as UrlMap),
  cMapUrl: toMap(import.meta.glob('../../../../../node_modules/pdfjs-dist/cmaps/*.bcmap', { query: '?url', import: 'default' }) as UrlMap),
  wasmUrl: toMap(import.meta.glob('../../../../../node_modules/pdfjs-dist/wasm/*.wasm', { query: '?url', import: 'default' }) as UrlMap)
}

/**
 * Liefert Schriften/CMaps/Decoder aus den gebündelten Assets (Dateinamen werden auf die gehashten
 * Asset-URLs abgebildet). Unbekannte Namen werden abgelehnt.
 */
class BundledDataFactory {
  constructor(_opts: unknown) { /* Basis-URLs werden nicht benötigt */ }
  async fetch({ kind, filename }: { kind: keyof typeof ASSETS; filename: string }): Promise<Uint8Array> {
    const load = ASSETS[kind]?.[filename]
    if (!load) throw new Error(`pdf.js-Ressource nicht gebündelt: ${filename}`)
    const res = await fetch(await load())
    if (!res.ok) throw new Error(`pdf.js-Ressource nicht lesbar: ${filename}`)
    return new Uint8Array(await res.arrayBuffer())
  }
}

export function openPdf(data: ArrayBuffer): Promise<PDFDocumentProxy> {
  return getDocument({
    data: new Uint8Array(data),
    // Platzhalter-URLs: pdf.js verlangt sie, geladen wird ausschließlich über BundledDataFactory
    cMapUrl: 'bundled/', cMapPacked: true, standardFontDataUrl: 'bundled/', wasmUrl: 'bundled/',
    BinaryDataFactory: BundledDataFactory as never,
    useWorkerFetch: false,
    enableXfa: false,
    stopAtErrors: false
  } as Parameters<typeof getDocument>[0]).promise
}

/** Dokument schließen und Worker freigeben (pdf.js 6: über den Ladeauftrag). */
export function closePdf(doc: PDFDocumentProxy | null | undefined): void {
  if (doc) void doc.loadingTask.destroy().catch(() => undefined)
}

export { TextLayer }
export type { PDFDocumentProxy }

/** Text einer Seite (für die Suche). */
export async function pageText(doc: PDFDocumentProxy, n: number): Promise<string> {
  const page = await doc.getPage(n)
  const tc = await page.getTextContent()
  return tc.items.map((i) => ('str' in i ? i.str + (i.hasEOL ? '\n' : ' ') : '')).join('')
}
