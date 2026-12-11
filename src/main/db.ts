import { DatabaseSync } from 'node:sqlite'
import type { ActivityEvent, Card, Deck, DeckFile, ReviewLogEntry, StatsSummary, ItemStat, ExportFile, LibraryDoc, LibraryPatch, Note, ContentLink, ModuleId } from '../shared/api'

/**
 * Lokale SQLite-Datenbank (node:sqlite, in Electron eingebaut – keine nativen Zusatzmodule).
 * Alle Lernfortschritte liegen ausschließlich lokal im Benutzerverzeichnis.
 */
export class Store {
  db: DatabaseSync

  constructor(file: string) {
    this.db = new DatabaseSync(file)
    this.db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;')
    this.migrate()
  }

  private migrate(): void {
    const v = (this.db.prepare('PRAGMA user_version').get() as { user_version: number }).user_version
    if (v < 1) {
      this.db.exec(`
        CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
        CREATE TABLE activity (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          ts INTEGER NOT NULL, day TEXT NOT NULL, module TEXT NOT NULL, kind TEXT NOT NULL,
          topic TEXT, item_id TEXT, correct INTEGER, duration_ms INTEGER
        );
        CREATE INDEX activity_day ON activity(day);
        CREATE INDEX activity_item ON activity(module, item_id);
        CREATE TABLE decks (
          id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
          builtin INTEGER NOT NULL DEFAULT 0, color TEXT NOT NULL DEFAULT '#5eead4', created_at INTEGER NOT NULL
        );
        CREATE TABLE cards (
          id TEXT PRIMARY KEY, deck_id TEXT NOT NULL REFERENCES decks(id) ON DELETE CASCADE,
          kind TEXT NOT NULL, front TEXT NOT NULL, back TEXT NOT NULL, image TEXT, structure_id TEXT,
          tags TEXT NOT NULL DEFAULT '[]', favorite INTEGER NOT NULL DEFAULT 0, difficult INTEGER NOT NULL DEFAULT 0,
          fsrs TEXT, due INTEGER NOT NULL, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, source TEXT
        );
        CREATE INDEX cards_due ON cards(due);
        CREATE TABLE review_log (
          id INTEGER PRIMARY KEY AUTOINCREMENT, card_id TEXT NOT NULL, ts INTEGER NOT NULL,
          rating INTEGER NOT NULL, elapsed_ms INTEGER NOT NULL, log TEXT NOT NULL
        );
        PRAGMA user_version = 1;
      `)
    }
    if (v < 2) {
      // v2: Lernbibliothek (Metadaten; Dateien liegen in userData/library/) und persönliche Notizen
      this.tx(() => this.db.exec(`
        CREATE TABLE library_docs (
          id TEXT PRIMARY KEY, title TEXT NOT NULL, kind TEXT NOT NULL, mime TEXT NOT NULL, original_name TEXT NOT NULL,
          size INTEGER NOT NULL, sha256 TEXT NOT NULL UNIQUE, pages INTEGER, category TEXT NOT NULL DEFAULT '',
          tags TEXT NOT NULL DEFAULT '[]', links TEXT NOT NULL DEFAULT '[]', favorite INTEGER NOT NULL DEFAULT 0,
          last_opened INTEGER, progress_page INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
        );
        CREATE TABLE notes (
          id TEXT PRIMARY KEY, title TEXT NOT NULL DEFAULT '', body TEXT NOT NULL DEFAULT '',
          tags TEXT NOT NULL DEFAULT '[]', links TEXT NOT NULL DEFAULT '[]', pinned INTEGER NOT NULL DEFAULT 0,
          created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
        );
        CREATE INDEX notes_updated ON notes(updated_at);
        PRAGMA user_version = 2;
      `))
    }
  }

  /** Aktuelle Schemaversion (PRAGMA user_version) */
  get schemaVersion(): number {
    return (this.db.prepare('PRAGMA user_version').get() as { user_version: number }).user_version
  }

  // ---------- Einstellungen ----------
  getSettings(): Record<string, unknown> {
    const rows = this.db.prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[]
    return Object.fromEntries(rows.map((r) => [r.key, JSON.parse(r.value)]))
  }
  setSetting(key: string, value: unknown): void {
    this.db.prepare('INSERT INTO settings(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
      .run(key, JSON.stringify(value ?? null))
  }

  // ---------- Aktivität ----------
  logActivity(e: ActivityEvent, now = Date.now()): void {
    this.db.prepare(`INSERT INTO activity(ts, day, module, kind, topic, item_id, correct, duration_ms)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?)`).run(
      now, localDay(now), e.module, e.kind, e.topic ?? null, e.itemId ?? null,
      e.correct === undefined ? null : e.correct ? 1 : 0, e.durationMs ?? null
    )
  }

  summary(now = Date.now()): StatsSummary {
    const since = localDay(now - 365 * 86400000)
    const days = this.db.prepare(`
      SELECT day AS date,
        COALESCE(SUM(CASE WHEN kind = 'session' THEN duration_ms END), 0) / 1000 AS seconds,
        SUM(CASE WHEN correct IS NOT NULL THEN 1 ELSE 0 END) AS answers,
        COALESCE(SUM(correct), 0) AS correct
      FROM activity WHERE day >= ? GROUP BY day ORDER BY day`).all(since) as unknown as StatsSummary['days']
    const topics = this.db.prepare(`
      SELECT topic, COUNT(*) AS answers, SUM(correct) AS correct, MAX(ts) AS lastTs
      FROM activity WHERE topic IS NOT NULL AND correct IS NOT NULL GROUP BY topic`).all() as unknown as StatsSummary['topics']
    const items = this.db.prepare(`
      SELECT module, item_id AS itemId, MAX(topic) AS topic, COUNT(*) AS answers, SUM(correct) AS correct, MAX(ts) AS lastTs,
        (SELECT a2.correct FROM activity a2 WHERE a2.module = a.module AND a2.item_id = a.item_id AND a2.correct IS NOT NULL ORDER BY a2.ts DESC LIMIT 1) AS lastCorrect
      FROM activity a WHERE item_id IS NOT NULL AND correct IS NOT NULL GROUP BY module, item_id`).all() as unknown as (Omit<ItemStat, 'lastCorrect'> & { lastCorrect: number })[]
    const norm = items.map((i) => ({ ...i, lastCorrect: !!i.lastCorrect }))
    const weakItems = norm
      .filter((i) => i.answers - i.correct > 0 && (i.correct / i.answers < 0.7 || !i.lastCorrect))
      .sort((a, b) => a.correct / a.answers - b.correct / b.answers || b.answers - a.answers)
      .slice(0, 20)
    const recentItems = [...norm].sort((a, b) => b.lastTs - a.lastTs).slice(0, 20)
    const t = this.db.prepare(`SELECT
        COALESCE(SUM(CASE WHEN kind = 'session' THEN duration_ms END), 0) / 1000 AS seconds,
        SUM(CASE WHEN correct IS NOT NULL THEN 1 ELSE 0 END) AS answers,
        COALESCE(SUM(correct), 0) AS correct,
        SUM(CASE WHEN kind = 'review' THEN 1 ELSE 0 END) AS reviews FROM activity`).get() as StatsSummary['totals']
    const totals = { seconds: t.seconds ?? 0, answers: t.answers ?? 0, correct: t.correct ?? 0, reviews: t.reviews ?? 0 }
    return { days, topics, weakItems, recentItems, totals, streak: streak(days.map((d) => d.date), now) }
  }

  // ---------- Karteikarten ----------
  listDecks(): Deck[] {
    return (this.db.prepare('SELECT * FROM decks ORDER BY builtin DESC, name').all() as Record<string, unknown>[]).map((r) => ({
      id: r.id as string, name: r.name as string, description: r.description as string,
      builtin: !!r.builtin, color: r.color as string, createdAt: r.created_at as number
    }))
  }
  upsertDeck(d: Deck): void {
    this.db.prepare(`INSERT INTO decks(id, name, description, builtin, color, created_at) VALUES(?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET name = excluded.name, description = excluded.description, color = excluded.color`)
      .run(d.id, d.name, d.description, d.builtin ? 1 : 0, d.color, d.createdAt)
  }
  removeDeck(id: string): void { this.db.prepare('DELETE FROM decks WHERE id = ?').run(id) }

  listCards(deckId?: string): Card[] {
    const rows = (deckId
      ? this.db.prepare('SELECT * FROM cards WHERE deck_id = ? ORDER BY created_at').all(deckId)
      : this.db.prepare('SELECT * FROM cards ORDER BY created_at').all()) as Record<string, unknown>[]
    return rows.map(rowToCard)
  }
  upsertCard(c: Card): void {
    this.db.prepare(`INSERT INTO cards(id, deck_id, kind, front, back, image, structure_id, tags, favorite, difficult, fsrs, due, created_at, updated_at, source)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET deck_id = excluded.deck_id, kind = excluded.kind, front = excluded.front, back = excluded.back,
        image = excluded.image, structure_id = excluded.structure_id, tags = excluded.tags, favorite = excluded.favorite,
        difficult = excluded.difficult, fsrs = excluded.fsrs, due = excluded.due, updated_at = excluded.updated_at, source = excluded.source`)
      .run(c.id, c.deckId, c.kind, c.front, c.back, c.image ?? null, c.structureId ?? null, JSON.stringify(c.tags ?? []),
        c.favorite ? 1 : 0, c.difficult ? 1 : 0, c.fsrs ?? null, c.due, c.createdAt, c.updatedAt, c.source ?? null)
  }
  upsertCards(cs: Card[]): void { this.tx(() => cs.forEach((c) => this.upsertCard(c))) }
  removeCard(id: string): void { this.db.prepare('DELETE FROM cards WHERE id = ?').run(id) }
  review(entry: ReviewLogEntry, updated: Card): void {
    this.tx(() => {
      this.upsertCard(updated)
      this.db.prepare('INSERT INTO review_log(card_id, ts, rating, elapsed_ms, log) VALUES(?, ?, ?, ?, ?)')
        .run(entry.cardId, entry.ts, entry.rating, entry.elapsedMs, entry.log)
      this.logActivity({ module: 'karteikarten', kind: 'review', itemId: entry.cardId, topic: 'karteikarten', correct: entry.rating > 1 }, entry.ts)
    })
  }

  // ---------- Lernbibliothek (nur Metadaten; Dateien verwaltet src/main/library.ts) ----------
  listLibraryDocs(): LibraryDoc[] {
    return (this.db.prepare('SELECT * FROM library_docs ORDER BY created_at DESC').all() as Record<string, unknown>[]).map(rowToDoc)
  }
  getLibraryDoc(id: string): LibraryDoc | null {
    const r = this.db.prepare('SELECT * FROM library_docs WHERE id = ?').get(id) as Record<string, unknown> | undefined
    return r ? rowToDoc(r) : null
  }
  libraryByHash(sha256: string): LibraryDoc | null {
    const r = this.db.prepare('SELECT * FROM library_docs WHERE sha256 = ?').get(sha256) as Record<string, unknown> | undefined
    return r ? rowToDoc(r) : null
  }
  insertLibraryDoc(d: LibraryDoc): void {
    this.db.prepare(`INSERT INTO library_docs(id, title, kind, mime, original_name, size, sha256, pages, category, tags, links, favorite, last_opened, progress_page, created_at, updated_at)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(d.id, d.title, d.kind, d.mime, d.originalName, d.size, d.sha256, d.pages, d.category, JSON.stringify(d.tags), JSON.stringify(d.links),
        d.favorite ? 1 : 0, d.lastOpened, d.progressPage, d.createdAt, d.updatedAt)
  }
  /** Metadaten ändern (Patch wird validiert); gibt das aktualisierte Dokument zurück. */
  updateLibraryDoc(id: string, raw: unknown, now = Date.now()): LibraryDoc {
    const cur = this.getLibraryDoc(id)
    if (!cur) throw new Error('Dokument nicht gefunden')
    const p = validateLibraryPatch(raw)
    const n: LibraryDoc = { ...cur, ...p, updatedAt: now }
    this.db.prepare(`UPDATE library_docs SET title = ?, category = ?, tags = ?, links = ?, favorite = ?, progress_page = ?, pages = ?, updated_at = ? WHERE id = ?`)
      .run(n.title, n.category, JSON.stringify(n.tags), JSON.stringify(n.links), n.favorite ? 1 : 0, n.progressPage, n.pages, n.updatedAt, id)
    return n
  }
  markLibraryOpened(id: string, now = Date.now()): void {
    this.db.prepare('UPDATE library_docs SET last_opened = ? WHERE id = ?').run(now, id)
  }
  removeLibraryDoc(id: string): void { this.db.prepare('DELETE FROM library_docs WHERE id = ?').run(id) }

  // ---------- Persönliche Notizen ----------
  listNotes(): Note[] {
    return (this.db.prepare('SELECT * FROM notes ORDER BY pinned DESC, updated_at DESC').all() as Record<string, unknown>[]).map(rowToNote)
  }
  getNote(id: string): Note | null {
    const r = this.db.prepare('SELECT * FROM notes WHERE id = ?').get(id) as Record<string, unknown> | undefined
    return r ? rowToNote(r) : null
  }
  /** Notiz anlegen oder ändern (wird validiert); gibt die gespeicherte Notiz zurück. */
  upsertNote(raw: unknown): Note {
    const n = validateNote(raw)
    this.db.prepare(`INSERT INTO notes(id, title, body, tags, links, pinned, created_at, updated_at) VALUES(?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET title = excluded.title, body = excluded.body, tags = excluded.tags, links = excluded.links,
        pinned = excluded.pinned, updated_at = excluded.updated_at`)
      .run(n.id, n.title, n.body, JSON.stringify(n.tags), JSON.stringify(n.links), n.pinned ? 1 : 0, n.createdAt, n.updatedAt)
    return n
  }
  removeNote(id: string): void { this.db.prepare('DELETE FROM notes WHERE id = ?').run(id) }

  // ---------- Export / Import ----------
  static TABLES = ['settings', 'activity', 'decks', 'cards', 'review_log', 'library_docs', 'notes'] as const

  exportAll(): ExportFile {
    const tables: Record<string, unknown[]> = {}
    for (const t of Store.TABLES) tables[t] = this.db.prepare(`SELECT * FROM ${t}`).all()
    return { format: 'medlearn-export', version: 1, exportedAt: new Date().toISOString(), tables }
  }

  /**
   * Ersetzt alle Daten durch den Inhalt der Exportdatei (transaktional, bei Fehlern unverändert).
   * Tabellen, die in der Datei gar nicht vorkommen (z. B. ältere Exporte ohne Bibliothek/Notizen), bleiben unverändert.
   */
  importAll(file: ExportFile): void {
    if (file?.format !== 'medlearn-export' || file.version !== 1 || typeof file.tables !== 'object') {
      throw new Error('Keine gültige MedLearn-Exportdatei.')
    }
    this.tx(() => {
      for (const t of [...Store.TABLES].reverse()) if (Array.isArray(file.tables[t])) this.db.exec(`DELETE FROM ${t}`)
      for (const t of Store.TABLES) {
        const rows = file.tables[t]
        if (!Array.isArray(rows)) continue
        const cols = this.columns(t)
        for (const row of rows) {
          if (!row || typeof row !== 'object') continue
          const keys = Object.keys(row).filter((k) => cols.includes(k))
          if (!keys.length) continue
          this.db.prepare(`INSERT INTO ${t}(${keys.join(',')}) VALUES(${keys.map(() => '?').join(',')})`)
            .run(...keys.map((k) => (row as Record<string, never>)[k]))
        }
      }
    })
  }

  /** Einzelnen Kartensatz exportieren (inkl. Lernstand der Karten). */
  exportDeck(id: string): DeckFile | null {
    const deck = this.listDecks().find((d) => d.id === id)
    return deck ? { format: 'medlearn-deck', version: 1, deck, cards: this.listCards(id) } : null
  }

  /** Kartensatz importieren (transaktional; ungültige Dateien werfen und ändern nichts). */
  importDeck(file: unknown): { deck: Deck; count: number } {
    const f = file as Partial<DeckFile> | null
    const d = f?.deck as Partial<Deck> | undefined
    if (f?.format !== 'medlearn-deck' || !d || typeof d.id !== 'string' || !d.id || typeof d.name !== 'string' || !Array.isArray(f.cards)) {
      throw new Error('Keine gültige Kartensatz-Datei.')
    }
    const now = Date.now()
    const deck: Deck = {
      id: d.id, name: d.name, description: typeof d.description === 'string' ? d.description : '', builtin: false,
      color: typeof d.color === 'string' ? d.color : '#5eead4', createdAt: typeof d.createdAt === 'number' ? d.createdAt : now
    }
    const cards: Card[] = f.cards.map((raw) => {
      const c = raw as Partial<Card>
      if (!c || typeof c.id !== 'string' || typeof c.front !== 'string' || typeof c.back !== 'string') throw new Error('Keine gültige Kartensatz-Datei: fehlerhafte Karte.')
      return {
        id: c.id, deckId: deck.id, kind: c.kind === 'cloze' || c.kind === 'anatomy' ? c.kind : 'basic', front: c.front, back: c.back,
        image: typeof c.image === 'string' ? c.image : null, structureId: typeof c.structureId === 'string' ? c.structureId : null,
        tags: Array.isArray(c.tags) ? c.tags.filter((t): t is string => typeof t === 'string') : [],
        favorite: !!c.favorite, difficult: !!c.difficult, fsrs: typeof c.fsrs === 'string' ? c.fsrs : null,
        due: typeof c.due === 'number' ? c.due : now, createdAt: typeof c.createdAt === 'number' ? c.createdAt : now,
        updatedAt: typeof c.updatedAt === 'number' ? c.updatedAt : now, source: typeof c.source === 'string' ? c.source : null
      }
    })
    this.tx(() => {
      this.upsertDeck(deck)
      cards.forEach((c) => this.upsertCard(c))
    })
    return { deck, count: cards.length }
  }

  private columns(table: string): string[] {
    return (this.db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[]).map((c) => c.name)
  }

  private tx(fn: () => void): void {
    this.db.exec('BEGIN')
    try { fn(); this.db.exec('COMMIT') } catch (e) { this.db.exec('ROLLBACK'); throw e }
  }
}

const MODULE_IDS: readonly ModuleId[] = ['dashboard', 'anatomie', 'physiologie', 'krankheitslehre', 'pflegewissenschaft',
  'kommunikation', 'pharmakologie', 'notfall', 'massnahmen', 'faelle', 'karteikarten', 'pruefung', 'bibliothek', 'notizen', 'statistik', 'einstellungen']

const fail = (what: string): never => { throw new Error(`Ungültige Daten: ${what}`) }
const optStr = (v: unknown, max: number, what: string): string | null =>
  v === undefined || v === null || v === '' ? null : typeof v === 'string' && v.length <= max ? v : fail(what)
const reqStr = (v: unknown, max: number, what: string): string => (typeof v === 'string' && v.length <= max ? v : fail(what))
const optInt = (v: unknown, what: string): number | null =>
  v === undefined || v === null ? null : Number.isInteger(v) && (v as number) >= 0 && (v as number) < 1e15 ? (v as number) : fail(what)

export function validateTags(v: unknown): string[] {
  if (!Array.isArray(v) || v.length > 30) return fail('Tags')
  const out = v.map((t) => reqStr(t, 40, 'Tag').trim()).filter(Boolean)
  return [...new Set(out)]
}

export function validateLinks(v: unknown): ContentLink[] {
  if (!Array.isArray(v) || v.length > 20) return fail('Verknüpfungen')
  return v.map((l) => {
    if (!l || typeof l !== 'object') return fail('Verknüpfung')
    const o = l as Record<string, unknown>
    if (!MODULE_IDS.includes(o.module as ModuleId)) return fail('Modul')
    const link: ContentLink = { module: o.module as ModuleId }
    const topic = optStr(o.topic, 120, 'Thema'); if (topic) link.topic = topic
    const sid = optStr(o.structureId, 40, 'Struktur'); if (sid) link.structureId = sid
    const doc = optStr(o.docId, 64, 'Dokument'); if (doc) link.docId = doc
    return link
  })
}

export function validateLibraryPatch(raw: unknown): LibraryPatch {
  if (!raw || typeof raw !== 'object') return fail('Änderung')
  const o = raw as Record<string, unknown>
  const p: LibraryPatch = {}
  if ('title' in o) { const t = reqStr(o.title, 300, 'Titel').trim(); p.title = t || 'Dokument' }
  if ('category' in o) p.category = reqStr(o.category, 80, 'Kategorie').trim()
  if ('tags' in o) p.tags = validateTags(o.tags)
  if ('links' in o) p.links = validateLinks(o.links)
  if ('favorite' in o) p.favorite = typeof o.favorite === 'boolean' ? o.favorite : fail('Favorit')
  if ('progressPage' in o) p.progressPage = optInt(o.progressPage, 'Seite')
  if ('pages' in o) p.pages = optInt(o.pages, 'Seitenzahl')
  return p
}

export function validateNote(raw: unknown): Note {
  if (!raw || typeof raw !== 'object') return fail('Notiz')
  const o = raw as Record<string, unknown>
  const id = reqStr(o.id, 64, 'ID')
  if (!/^[A-Za-z0-9-]{1,64}$/.test(id)) fail('ID')
  return {
    id, title: reqStr(o.title ?? '', 300, 'Titel'), body: reqStr(o.body ?? '', 200_000, 'Inhalt'),
    tags: validateTags(o.tags ?? []), links: validateLinks(o.links ?? []), pinned: !!o.pinned,
    createdAt: optInt(o.createdAt, 'Erstellt') ?? Date.now(), updatedAt: optInt(o.updatedAt, 'Geändert') ?? Date.now()
  }
}

const parseJson = <T>(v: unknown, d: T): T => { try { return typeof v === 'string' ? (JSON.parse(v) as T) : d } catch { return d } }

function rowToDoc(r: Record<string, unknown>): LibraryDoc {
  return {
    id: r.id as string, title: r.title as string, kind: r.kind as LibraryDoc['kind'], mime: r.mime as string, originalName: r.original_name as string,
    size: r.size as number, sha256: r.sha256 as string, pages: (r.pages as number | null) ?? null, category: (r.category as string) ?? '',
    tags: parseJson(r.tags, [] as string[]), links: parseJson(r.links, [] as ContentLink[]), favorite: !!r.favorite,
    lastOpened: (r.last_opened as number | null) ?? null, progressPage: (r.progress_page as number | null) ?? null,
    createdAt: r.created_at as number, updatedAt: r.updated_at as number
  }
}

function rowToNote(r: Record<string, unknown>): Note {
  return {
    id: r.id as string, title: r.title as string, body: r.body as string, tags: parseJson(r.tags, [] as string[]),
    links: parseJson(r.links, [] as ContentLink[]), pinned: !!r.pinned, createdAt: r.created_at as number, updatedAt: r.updated_at as number
  }
}

function rowToCard(r: Record<string, unknown>): Card {
  return {
    id: r.id as string, deckId: r.deck_id as string, kind: r.kind as Card['kind'], front: r.front as string, back: r.back as string,
    image: (r.image as string) ?? null, structureId: (r.structure_id as string) ?? null, tags: JSON.parse(r.tags as string),
    favorite: !!r.favorite, difficult: !!r.difficult, fsrs: (r.fsrs as string) ?? null, due: r.due as number,
    createdAt: r.created_at as number, updatedAt: r.updated_at as number, source: (r.source as string) ?? null
  }
}

export function localDay(ts: number): string {
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Anzahl aufeinanderfolgender Lerntage bis heute (heute darf noch fehlen). */
export function streak(dates: string[], now: number): number {
  const set = new Set(dates)
  let n = 0
  let t = now
  if (!set.has(localDay(t))) t -= 86400000
  while (set.has(localDay(t))) { n++; t -= 86400000 }
  return n
}
