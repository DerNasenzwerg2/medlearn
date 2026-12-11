import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { DatabaseSync } from 'node:sqlite'
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Store } from '../src/main/db'
import { detectType, estimatePdfPages, exportFiles, importFiles, listDocs, readDocFile, removeDoc, resolveInside, sanitizeFileName, storedName, titleFromName, MAX_FILE_BYTES } from '../src/main/library'

const NOW = new Date('2026-12-10T12:00:00').getTime()
let tmp = ''
const PDF = Buffer.from('%PDF-1.4\n1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n2 0 obj << /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >> endobj\n3 0 obj << /Type /Page >> endobj\n4 0 obj << /Type /Page >> endobj\n%%EOF\n', 'latin1')
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13])

beforeAll(() => { tmp = mkdtempSync(join(tmpdir(), 'medlearn-bib-')) })
afterAll(() => rmSync(tmp, { recursive: true, force: true }))

function file(name: string, data: Buffer | string): string {
  const dir = join(tmp, 'src'); mkdirSync(dir, { recursive: true })
  const p = join(dir, name); writeFileSync(p, data); return p
}

describe('Migration v1 → v2', () => {
  it('bestehende v1-Datenbank wird erweitert, Daten bleiben erhalten', () => {
    const f = join(tmp, 'v1.db')
    const db = new DatabaseSync(f)
    // Schema exakt wie Version 1
    db.exec(`CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
      CREATE TABLE activity (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, day TEXT NOT NULL, module TEXT NOT NULL, kind TEXT NOT NULL, topic TEXT, item_id TEXT, correct INTEGER, duration_ms INTEGER);
      CREATE TABLE decks (id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', builtin INTEGER NOT NULL DEFAULT 0, color TEXT NOT NULL DEFAULT '#5eead4', created_at INTEGER NOT NULL);
      CREATE TABLE cards (id TEXT PRIMARY KEY, deck_id TEXT NOT NULL REFERENCES decks(id) ON DELETE CASCADE, kind TEXT NOT NULL, front TEXT NOT NULL, back TEXT NOT NULL, image TEXT, structure_id TEXT, tags TEXT NOT NULL DEFAULT '[]', favorite INTEGER NOT NULL DEFAULT 0, difficult INTEGER NOT NULL DEFAULT 0, fsrs TEXT, due INTEGER NOT NULL, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, source TEXT);
      CREATE TABLE review_log (id INTEGER PRIMARY KEY AUTOINCREMENT, card_id TEXT NOT NULL, ts INTEGER NOT NULL, rating INTEGER NOT NULL, elapsed_ms INTEGER NOT NULL, log TEXT NOT NULL);
      INSERT INTO settings VALUES('userName', '"Alex"');
      INSERT INTO decks(id, name, created_at) VALUES('d1', 'Alt', 1);
      PRAGMA user_version = 1;`)
    db.close()
    const s = new Store(f)
    expect(s.schemaVersion).toBe(2)
    expect(s.getSettings().userName).toBe('Alex')
    expect(s.listDecks().map((d) => d.id)).toEqual(['d1'])
    expect(s.listNotes()).toEqual([])
    expect(s.listLibraryDocs()).toEqual([])
    s.db.close()
    // erneutes Öffnen migriert nicht doppelt
    const s2 = new Store(f)
    expect(s2.schemaVersion).toBe(2)
    s2.db.close()
  })

  it('neue Datenbank startet direkt in Version 2', () => {
    expect(new Store(':memory:').schemaVersion).toBe(2)
  })
})

describe('Pfadprüfung und Dateinamen', () => {
  it('resolveInside lehnt Traversierung, absolute Pfade und Trenner ab', () => {
    const dir = join(tmp, 'lib')
    expect(resolveInside(dir, 'abc-123.pdf')).toBe(join(dir, 'abc-123.pdf'))
    for (const bad of ['../x.pdf', '..\\x.pdf', '/etc/passwd', 'C:\\Windows\\x.pdf', 'a/b.pdf', '..', '.', '', 'x.pdf\0.png', '%2e%2e/x.pdf', 'abc', 'a b.pdf']) {
      expect(() => resolveInside(dir, bad), bad).toThrow()
    }
    expect(() => resolveInside(dir, 42 as never)).toThrow()
  })

  it('sanitizeFileName entfernt Pfadanteile und reservierte Zeichen', () => {
    expect(sanitizeFileName('../../geheim/Skript: Herz?.pdf')).toBe('Skript_ Herz_.pdf')
    expect(sanitizeFileName('C:\\Users\\x\\a<b>.png')).toBe('a_b_.png')
    expect(sanitizeFileName('CON.txt')).toBe('_CON.txt')
    expect(sanitizeFileName('...')).toBe('Dokument')
    expect(sanitizeFileName('x'.repeat(300) + '.pdf').length).toBeLessThanOrEqual(120)
    expect(titleFromName('Anatomie_Herz_2026.pdf')).toBe('Anatomie Herz 2026')
  })

  it('detectType prüft Endung und Dateisignatur', () => {
    expect(detectType('a.PDF', PDF).kind).toBe('pdf')
    expect(detectType('a.png', PNG)).toMatchObject({ kind: 'image', mime: 'image/png' })
    expect(detectType('a.jpeg', Buffer.from([0xff, 0xd8, 0xff, 0xe0])).ext).toBe('jpg')
    expect(detectType('notiz.markdown', Buffer.from('# Hallo')).ext).toBe('md')
    expect(() => detectType('a.pdf', PNG)).toThrow(/PDF/)
    expect(() => detectType('a.png', PDF)).toThrow(/PNG/)
    expect(() => detectType('a.exe', PDF)).toThrow(/nicht unterstützt/)
    expect(() => detectType('a.html', Buffer.from('<script>'))).toThrow()
    expect(estimatePdfPages(PDF)).toBe(2)
  })
})

describe('Lernbibliothek – Import, Lesen, Ändern, Löschen', () => {
  it('Import kopiert Dateien, erkennt Duplikate und Fehler; Lesen nur per ID', async () => {
    const s = new Store(':memory:')
    const lib = join(tmp, 'lib1')
    const paths = [file('Skript Herz.pdf', PDF), file('bild.png', PNG), file('notiz.md', '# Titel\n- Punkt'), file('falsch.pdf', 'kein pdf'), file('virus.exe', 'MZ'), file('leer.txt', '')]
    const r = await importFiles(s, lib, paths, NOW)
    expect(r.added.map((d) => d.kind)).toEqual(['pdf', 'image', 'text'])
    expect(r.errors.map((e) => e.name)).toEqual(['falsch.pdf', 'virus.exe', 'leer.txt'])
    const pdf = r.added[0]
    expect(pdf).toMatchObject({ title: 'Skript Herz', pages: 2, size: PDF.length, originalName: 'Skript Herz.pdf' })
    expect(readdirSync(lib).sort()).toEqual(r.added.map(storedName).sort())

    // Duplikat per Hash (anderer Name)
    const dup = await importFiles(s, lib, [file('kopie.pdf', PDF)], NOW)
    expect(dup.added).toHaveLength(0)
    expect(dup.duplicates[0]).toMatchObject({ id: pdf.id, title: 'Skript Herz' })

    const buf = await readDocFile(s, lib, pdf.id)
    expect(Buffer.from(buf).equals(PDF)).toBe(true)
    await expect(readDocFile(s, lib, '../../etc/passwd')).rejects.toThrow(/Ungültige/)
    await expect(readDocFile(s, lib, '00000000-0000-0000-0000-000000000000')).rejects.toThrow(/nicht gefunden/)

    // manipulierte Zeile darf keinen fremden Pfad liefern (Dateiname wird nur aus ID gebildet)
    s.db.prepare("UPDATE library_docs SET original_name = '../../x' WHERE id = ?").run(pdf.id)
    expect(Buffer.from(await readDocFile(s, lib, pdf.id)).equals(PDF)).toBe(true)

    // Metadaten ändern (validiert)
    const u = s.updateLibraryDoc(pdf.id, { title: '  Herz  ', category: 'Unterricht', tags: ['herz', 'herz', ' kreislauf '], favorite: true, progressPage: 2,
      links: [{ module: 'anatomie', structureId: 'FMA7088', topic: '' }] }, NOW + 1)
    expect(u).toMatchObject({ title: 'Herz', category: 'Unterricht', tags: ['herz', 'kreislauf'], favorite: true, progressPage: 2, updatedAt: NOW + 1 })
    expect(u.links).toEqual([{ module: 'anatomie', structureId: 'FMA7088' }])
    expect(s.getLibraryDoc(pdf.id)).toEqual(u)
    expect(() => s.updateLibraryDoc(pdf.id, { links: [{ module: 'gibtsnicht' }] })).toThrow()
    expect(() => s.updateLibraryDoc(pdf.id, { favorite: 'ja' })).toThrow()
    expect(() => s.updateLibraryDoc(pdf.id, { progressPage: -1 })).toThrow()
    s.markLibraryOpened(pdf.id, NOW + 5)
    expect(s.getLibraryDoc(pdf.id)?.lastOpened).toBe(NOW + 5)

    // Löschen entfernt Eintrag und Kopie
    await removeDoc(s, lib, pdf.id)
    expect(s.getLibraryDoc(pdf.id)).toBeNull()
    expect(existsSync(join(lib, storedName(pdf)))).toBe(false)
    await expect(removeDoc(s, lib, '../x')).rejects.toThrow()
  })

  it('fehlende Datei wird markiert und durch erneuten Import wiederhergestellt; Export kopiert Dateien', async () => {
    const s = new Store(':memory:')
    const lib = join(tmp, 'lib2')
    const { added: [doc] } = await importFiles(s, lib, [file('a.pdf', PDF)], NOW)
    rmSync(join(lib, storedName(doc)))
    expect(listDocs(s, lib)[0].missing).toBe(true)
    await expect(readDocFile(s, lib, doc.id)).rejects.toThrow(/fehlt/)
    const r = await importFiles(s, lib, [file('a.pdf', PDF)], NOW)
    expect(r.restored.map((d) => d.id)).toEqual([doc.id])
    expect(listDocs(s, lib)[0].missing).toBeUndefined()

    s.updateLibraryDoc(doc.id, { title: 'Skript: Herz/Kreislauf' })
    const out = join(tmp, 'export'); mkdirSync(out)
    writeFileSync(join(out, 'Skript_ Herz_Kreislauf.pdf'), 'vorhanden')
    expect(await exportFiles(s, lib, out)).toBe(1)
    expect(readdirSync(out).sort()).toEqual(['Skript_ Herz_Kreislauf (2).pdf', 'Skript_ Herz_Kreislauf.pdf'])
    expect(readFileSync(join(out, 'Skript_ Herz_Kreislauf (2).pdf')).equals(PDF)).toBe(true)
  })

  it('Größenlimit', () => { expect(MAX_FILE_BYTES).toBe(100 * 1024 * 1024) })
})

describe('Export/Import inkl. Bibliothek und Notizen', () => {
  it('Rundreise ist verlustfrei; ältere Exporte ohne neue Tabellen lassen diese unverändert', async () => {
    const a = new Store(':memory:')
    a.setSetting('userName', 'Test')
    const lib = join(tmp, 'lib3')
    await importFiles(a, lib, [file('r.pdf', PDF)], NOW)
    a.upsertNote({ id: 'n1', title: 'Herz', body: '# Herz\n- [ ] lernen', tags: ['herz'], links: [{ module: 'anatomie', structureId: 'FMA7088' }], pinned: true, createdAt: NOW, updatedAt: NOW })
    const exp = JSON.parse(JSON.stringify(a.exportAll()))
    expect(Object.keys(exp.tables)).toEqual(expect.arrayContaining(['library_docs', 'notes']))
    const b = new Store(':memory:')
    b.importAll(exp)
    expect(b.exportAll().tables).toEqual(a.exportAll().tables)
    expect(b.listNotes()).toEqual(a.listNotes())
    expect(b.listLibraryDocs()).toEqual(a.listLibraryDocs())

    // Export aus Version 1 (ohne library_docs/notes): Notizen bleiben erhalten
    const old = { ...exp, tables: { settings: [{ key: 'userName', value: '"Alt"' }], activity: [], decks: [], cards: [], review_log: [] } }
    b.importAll(old)
    expect(b.getSettings().userName).toBe('Alt')
    expect(b.listNotes()).toHaveLength(1)
    expect(b.listLibraryDocs()).toHaveLength(1)
  })
})
