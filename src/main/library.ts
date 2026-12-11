// Lernbibliothek: Dateiverwaltung im Main-Prozess (ohne Electron-Abhängigkeit, damit testbar).
// Der Renderer kennt nur Dokument-IDs; Pfade werden ausschließlich hier gebildet und geprüft.
import { createHash, randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { copyFile, mkdir, readFile, stat, unlink, writeFile } from 'node:fs/promises'
import { basename, extname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import type { LibraryDoc, LibraryImportResult, LibraryKind } from '../shared/api'
import type { Store } from './db'

/** Höchstgröße je Datei */
export const MAX_FILE_BYTES = 100 * 1024 * 1024
/** Textdateien werden vollständig gelesen und angezeigt – deshalb kleiner */
export const MAX_TEXT_BYTES = 5 * 1024 * 1024

export const LIBRARY_EXTENSIONS = ['pdf', 'png', 'jpg', 'jpeg', 'txt', 'md', 'markdown'] as const

const TYPES: Record<string, { kind: LibraryKind; mime: string }> = {
  pdf: { kind: 'pdf', mime: 'application/pdf' },
  png: { kind: 'image', mime: 'image/png' },
  jpg: { kind: 'image', mime: 'image/jpeg' },
  jpeg: { kind: 'image', mime: 'image/jpeg' },
  txt: { kind: 'text', mime: 'text/plain' },
  md: { kind: 'text', mime: 'text/markdown' },
  markdown: { kind: 'text', mime: 'text/markdown' }
}

export const ID_RE = /^[a-z0-9-]{8,64}$/

/** Dateiname für Anzeige/Export bereinigen: keine Pfadanteile, keine Steuer- oder reservierten Zeichen. */
export function sanitizeFileName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? ''
  // eslint-disable-next-line no-control-regex
  let s = base.normalize('NFC').replace(/[\u0000-\u001f\u007f<>:"/\\|?*]/g, '_').replace(/^[.\s]+|[.\s]+$/g, '').replace(/\s+/g, ' ')
  if (/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s)) s = '_' + s
  if (s.length > 120) {
    const ext = extname(s).slice(0, 12)
    s = s.slice(0, 120 - ext.length) + ext
  }
  return s || 'Dokument'
}

/** Titel aus dem Dateinamen (ohne Endung, Unterstriche als Leerzeichen). */
export function titleFromName(name: string): string {
  const n = sanitizeFileName(name)
  return (n.slice(0, n.length - extname(n).length) || n).replace(/[_]+/g, ' ').trim().slice(0, 200) || 'Dokument'
}

/**
 * Pfad innerhalb des Bibliotheksordners auflösen. Wirft bei allem, was den Ordner verlassen könnte
 * (Pfadtrenner, "..", absolute Pfade, Laufwerksangaben, Nullbytes).
 */
export function resolveInside(dir: string, fileName: string): string {
  if (typeof fileName !== 'string' || !/^[A-Za-z0-9-]+\.[a-z0-9]{1,8}$/.test(fileName)) throw new Error('Ungültiger Dateiname in der Bibliothek')
  const root = resolve(dir)
  const full = resolve(root, fileName)
  const rel = relative(root, full)
  if (!rel || rel.startsWith('..') || isAbsolute(rel) || rel.includes(sep)) throw new Error('Pfad außerhalb der Bibliothek abgelehnt')
  return full
}

/** Dateityp über Endung bestimmen und über den Dateiinhalt (Signatur) bestätigen. */
export function detectType(name: string, head: Uint8Array): { kind: LibraryKind; mime: string; ext: string } {
  const ext = extname(name).slice(1).toLowerCase()
  const t = TYPES[ext]
  if (!t) throw new Error('Dateityp wird nicht unterstützt (PDF, PNG, JPG, TXT, Markdown).')
  const starts = (...b: number[]): boolean => b.every((v, i) => head[i] === v)
  if (t.kind === 'pdf') {
    // %PDF- darf laut Spezifikation innerhalb der ersten 1024 Bytes stehen
    const s = Buffer.from(head.subarray(0, 1024)).toString('latin1')
    if (!s.includes('%PDF-')) throw new Error('Die Datei ist keine gültige PDF-Datei.')
  } else if (t.mime === 'image/png') {
    if (!starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) throw new Error('Die Datei ist kein gültiges PNG-Bild.')
  } else if (t.mime === 'image/jpeg') {
    if (!starts(0xff, 0xd8, 0xff)) throw new Error('Die Datei ist kein gültiges JPEG-Bild.')
  }
  return { ...t, ext: ext === 'jpeg' ? 'jpg' : ext === 'markdown' ? 'md' : ext }
}

/** Seitenzahl einer PDF grob ermitteln (ohne Parser); wird beim ersten Öffnen per pdf.js korrigiert. */
export function estimatePdfPages(buf: Uint8Array): number | null {
  const s = Buffer.from(buf).toString('latin1')
  const counts = [...s.matchAll(/\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)/g)].map((m) => Number(m[1]))
  if (counts.length) return Math.max(...counts) || null
  const n = (s.match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length
  return n || null
}

export const sha256 = (buf: Uint8Array): string => createHash('sha256').update(buf).digest('hex')

export function storedName(doc: Pick<LibraryDoc, 'id' | 'kind' | 'mime'>): string {
  const ext = doc.mime === 'application/pdf' ? 'pdf' : doc.mime === 'image/png' ? 'png' : doc.mime === 'image/jpeg' ? 'jpg' : doc.mime === 'text/markdown' ? 'md' : 'txt'
  return `${doc.id}.${ext}`
}

/** Dateien in die Bibliothek übernehmen (kopieren, Hash-Duplikate erkennen, fehlende Kopien wiederherstellen). */
export async function importFiles(store: Store, dir: string, paths: string[], now = Date.now()): Promise<LibraryImportResult> {
  await mkdir(dir, { recursive: true })
  const res: LibraryImportResult = { added: [], duplicates: [], restored: [], errors: [] }
  for (const p of paths) {
    const name = sanitizeFileName(basename(p))
    try {
      const st = await stat(p)
      if (!st.isFile()) throw new Error('Keine Datei.')
      if (st.size > MAX_FILE_BYTES) throw new Error(`Datei ist größer als ${MAX_FILE_BYTES / 1024 / 1024} MB.`)
      if (st.size === 0) throw new Error('Datei ist leer.')
      const buf = await readFile(p)
      const type = detectType(name, buf.subarray(0, 1024))
      if (type.kind === 'text') {
        if (buf.length > MAX_TEXT_BYTES) throw new Error(`Textdateien dürfen höchstens ${MAX_TEXT_BYTES / 1024 / 1024} MB groß sein.`)
        try { new TextDecoder('utf-8', { fatal: true }).decode(buf) } catch { throw new Error('Textdatei ist nicht UTF-8-kodiert.') }
      }
      const hash = sha256(buf)
      const existing = store.libraryByHash(hash)
      if (existing) {
        const target = resolveInside(dir, storedName(existing))
        if (!existsSync(target)) {
          await writeFile(target, buf)
          res.restored.push(store.getLibraryDoc(existing.id)!)
        } else {
          res.duplicates.push({ name, title: existing.title, id: existing.id })
        }
        continue
      }
      const doc: LibraryDoc = {
        id: randomUUID(), title: titleFromName(name), kind: type.kind, mime: type.mime, originalName: name, size: buf.length, sha256: hash,
        pages: type.kind === 'pdf' ? estimatePdfPages(buf) : null, category: '', tags: [], links: [], favorite: false,
        lastOpened: null, progressPage: null, createdAt: now, updatedAt: now
      }
      const target = resolveInside(dir, storedName(doc))
      await copyFile(p, target)
      try {
        store.insertLibraryDoc(doc)
      } catch (e) {
        await unlink(target).catch(() => undefined)
        throw e
      }
      res.added.push(doc)
    } catch (e) {
      res.errors.push({ name, message: (e as Error).message })
    }
  }
  return res
}

/** Dateiinhalt eines Dokuments lesen (nur per ID, Pfad wird hier gebildet und geprüft). */
export async function readDocFile(store: Store, dir: string, id: string): Promise<ArrayBuffer> {
  if (!ID_RE.test(id)) throw new Error('Ungültige Dokument-ID')
  const doc = store.getLibraryDoc(id)
  if (!doc) throw new Error('Dokument nicht gefunden')
  const full = resolveInside(dir, storedName(doc))
  const st = await stat(full).catch(() => null)
  if (!st?.isFile()) throw new Error('Die Datei fehlt im Bibliotheksordner. Importiere sie erneut, um sie wiederherzustellen.')
  if (st.size > MAX_FILE_BYTES) throw new Error('Datei zu groß')
  const buf = await readFile(full)
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer
}

/** Eintrag und Dateikopie löschen. */
export async function removeDoc(store: Store, dir: string, id: string): Promise<void> {
  if (!ID_RE.test(id)) throw new Error('Ungültige Dokument-ID')
  const doc = store.getLibraryDoc(id)
  if (!doc) return
  const full = resolveInside(dir, storedName(doc))
  store.removeLibraryDoc(id)
  await unlink(full).catch((e: NodeJS.ErrnoException) => { if (e.code !== 'ENOENT') throw e })
}

/** Liste mit Kennzeichnung fehlender Dateien. */
export function listDocs(store: Store, dir: string): LibraryDoc[] {
  return store.listLibraryDocs().map((d) => {
    let missing = true
    try { missing = !existsSync(resolveInside(dir, storedName(d))) } catch { /* ungültig → fehlt */ }
    return missing ? { ...d, missing } : d
  })
}

/** Alle vorhandenen Dateien mit lesbarem Namen in einen Zielordner kopieren (Sicherung). */
export async function exportFiles(store: Store, dir: string, target: string): Promise<number> {
  const used = new Set<string>()
  let n = 0
  for (const d of store.listLibraryDocs()) {
    const src = resolveInside(dir, storedName(d))
    if (!existsSync(src)) continue
    const ext = extname(storedName(d))
    const base = sanitizeFileName(d.title.replace(/[\\/]/g, '_')).replace(/\.[a-z0-9]{1,8}$/i, '')
    let name = base + ext
    for (let i = 2; used.has(name.toLowerCase()) || existsSync(join(target, name)); i++) name = `${base} (${i})${ext}`
    used.add(name.toLowerCase())
    await copyFile(src, join(target, name))
    n++
  }
  return n
}
