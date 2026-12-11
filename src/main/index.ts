import { app, BrowserWindow, dialog, ipcMain, nativeTheme, session, shell } from 'electron'
import { join } from 'node:path'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { Store } from './db'
import { ID_RE, LIBRARY_EXTENSIONS, exportFiles, importFiles, listDocs, readDocFile, removeDoc } from './library'
import type { ActivityEvent, Card, Deck, ReviewLogEntry } from '../shared/api'

let store: Store
let win: BrowserWindow | null = null
let libraryDir = ''

const isDev = !app.isPackaged && !!process.env.ELECTRON_RENDERER_URL

function createWindow(): void {
  win = new BrowserWindow({
    width: 1600,
    height: 980,
    minWidth: 1100,
    minHeight: 720,
    show: false,
    backgroundColor: '#000000',
    title: 'MedLearn',
    titleBarStyle: 'hidden',
    titleBarOverlay: { color: '#00000000', symbolColor: '#8a8a8e', height: 40 },
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      webSecurity: true,
      spellcheck: false
    }
  })
  win.once('ready-to-show', () => win?.show())

  // Keine Navigation weg von der App, keine neuen Fenster; externe Links nur im Standardbrowser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//.test(url)) void shell.openExternal(url)
    return { action: 'deny' }
  })
  win.webContents.on('will-navigate', (e, url) => {
    if (!(isDev && url.startsWith(process.env.ELECTRON_RENDERER_URL!))) e.preventDefault()
  })

  if (isDev) void win.loadURL(process.env.ELECTRON_RENDERER_URL!)
  else void win.loadFile(join(__dirname, '../renderer/index.html'))
}

/** Absender jeder IPC-Nachricht prüfen: nur das eigene Hauptfenster darf sprechen. */
function guard(e: Electron.IpcMainInvokeEvent): void {
  if (!win || e.sender !== win.webContents) throw new Error('IPC von unbekanntem Absender abgelehnt')
}
function handle<A extends unknown[], R>(channel: string, fn: (...args: A) => R | Promise<R>): void {
  ipcMain.handle(channel, (e, ...args) => { guard(e); return fn(...(args as A)) })
}
const str = (v: unknown, max = 200): string => {
  if (typeof v !== 'string' || v.length > max) throw new Error('Ungültiger Parameter')
  return v
}

function registerIpc(): void {
  handle('app:info', () => ({ version: app.getVersion(), platform: process.platform, userData: app.getPath('userData'), electron: process.versions.electron }))
  handle('app:openExternal', async (url: unknown) => { const u = str(url, 2000); if (u.startsWith('https://')) await shell.openExternal(u) })

  handle('settings:getAll', () => store.getSettings())
  handle('settings:set', (key: unknown, value: unknown) => {
    store.setSetting(str(key, 80), value)
    if (key === 'theme') nativeTheme.themeSource = value === 'light' ? 'light' : 'dark'
  })

  handle('activity:log', (e: ActivityEvent) => store.logActivity(e))
  handle('stats:summary', () => store.summary())

  handle('decks:list', () => store.listDecks())
  handle('decks:upsert', (d: Deck) => store.upsertDeck(d))
  handle('decks:remove', (id: unknown) => store.removeDeck(str(id)))
  handle('cards:list', (deckId?: unknown) => store.listCards(deckId === undefined ? undefined : str(deckId)))
  handle('cards:upsert', (c: Card) => store.upsertCard(c))
  handle('cards:upsertMany', (c: Card[]) => store.upsertCards(c))
  handle('cards:remove', (id: unknown) => store.removeCard(str(id)))
  handle('cards:review', (entry: ReviewLogEntry, updated: Card) => store.review(entry, updated))

  // ---------- Lernbibliothek: Dateien nur per ID, Pfade bildet und prüft ausschließlich der Main-Prozess ----------
  const docId = (v: unknown): string => { const id = str(v, 64); if (!ID_RE.test(id)) throw new Error('Ungültige Dokument-ID'); return id }
  handle('library:list', () => listDocs(store, libraryDir))
  handle('library:import', async () => {
    const r = await dialog.showOpenDialog(win!, {
      title: 'Dokumente in die Lernbibliothek importieren', properties: ['openFile', 'multiSelections'],
      filters: [{ name: 'PDF, Bilder, Text', extensions: [...LIBRARY_EXTENSIONS] }]
    })
    if (r.canceled || !r.filePaths.length) return null
    return importFiles(store, libraryDir, r.filePaths.slice(0, 200))
  })
  handle('library:read', (id: unknown) => readDocFile(store, libraryDir, docId(id)))
  handle('library:update', (id: unknown, patch: unknown) => store.updateLibraryDoc(docId(id), patch))
  handle('library:markOpened', (id: unknown) => store.markLibraryOpened(docId(id)))
  handle('library:remove', (id: unknown) => removeDoc(store, libraryDir, docId(id)))
  handle('library:exportFiles', async () => {
    const r = await dialog.showOpenDialog(win!, { title: 'Ordner für die Sicherung der Bibliotheksdateien wählen', properties: ['openDirectory', 'createDirectory'] })
    if (r.canceled || !r.filePaths[0]) return { ok: false }
    const count = await exportFiles(store, libraryDir, r.filePaths[0])
    return { ok: true, count, path: r.filePaths[0] }
  })
  handle('library:openFolder', async () => { await mkdir(libraryDir, { recursive: true }); await shell.openPath(libraryDir) })

  // ---------- Persönliche Notizen ----------
  handle('notes:list', () => store.listNotes())
  handle('notes:upsert', (n: unknown) => store.upsertNote(n))
  handle('notes:remove', (id: unknown) => store.removeNote(str(id, 64)))

  const jsonFilter = [{ name: 'MedLearn-Daten', extensions: ['json'] }]
  handle('data:exportAll', async () => {
    const r = await dialog.showSaveDialog(win!, { title: 'Lernfortschritt exportieren', defaultPath: `medlearn-sicherung-${new Date().toISOString().slice(0, 10)}.json`, filters: jsonFilter })
    if (r.canceled || !r.filePath) return { ok: false }
    await writeFile(r.filePath, JSON.stringify(store.exportAll()), 'utf8')
    return { ok: true, path: r.filePath }
  })
  handle('data:importAll', async () => {
    const r = await dialog.showOpenDialog(win!, { title: 'Lernfortschritt importieren', properties: ['openFile'], filters: jsonFilter })
    if (r.canceled || !r.filePaths[0]) return { ok: false, message: 'Abgebrochen' }
    try {
      store.importAll(JSON.parse(await readFile(r.filePaths[0], 'utf8')))
      return { ok: true, message: 'Lernfortschritt wurde importiert.' }
    } catch (err) {
      return { ok: false, message: (err as Error).message }
    }
  })
  handle('data:exportDeck', async (deckId: unknown) => {
    const id = str(deckId)
    const file = store.exportDeck(id)
    if (!file) return { ok: false }
    const r = await dialog.showSaveDialog(win!, { title: 'Kartensatz exportieren', defaultPath: `${file.deck.name.replace(/[\\/:*?"<>|]/g, '-')}.medlearn-deck.json`, filters: jsonFilter })
    if (r.canceled || !r.filePath) return { ok: false }
    await writeFile(r.filePath, JSON.stringify(file), 'utf8')
    return { ok: true, path: r.filePath }
  })
  handle('data:importDeck', async () => {
    const r = await dialog.showOpenDialog(win!, { title: 'Kartensatz importieren', properties: ['openFile'], filters: jsonFilter })
    if (r.canceled || !r.filePaths[0]) return { ok: false, message: 'Abgebrochen' }
    try {
      let f: unknown
      try { f = JSON.parse(await readFile(r.filePaths[0], 'utf8')) } catch { throw new Error('Die Datei ist kein gültiges JSON.') }
      const res = store.importDeck(f)
      return { ok: true, message: `„${res.deck.name}“: ${res.count} Karten importiert.` }
    } catch (err) {
      return { ok: false, message: (err as Error).message }
    }
  })
}

app.commandLine.appendSwitch('lang', 'de-DE')

app.whenReady().then(() => {
  store = new Store(join(app.getPath('userData'), 'medlearn.db'))
  libraryDir = join(app.getPath('userData'), 'library')
  // Testhaken nur für automatisierte UI-Tests aus dem Quellbaum (nie in der installierten App):
  // Dateidialoge lassen sich per Playwright nicht bedienen, daher Import direkt über den Main-Prozess.
  if (process.env.MEDLEARN_TEST === '1' && !app.isPackaged) {
    ;(globalThis as Record<string, unknown>).__medlearnTest = { importLibraryFiles: (paths: string[]) => importFiles(store, libraryDir, paths) }
  }
  const theme = store.getSettings().theme
  nativeTheme.themeSource = theme === 'light' ? 'light' : 'dark'

  // Strikte Content-Security-Policy; keine Remote-Inhalte, keine Berechtigungen (Kamera, Mikrofon …).
  session.defaultSession.webRequest.onHeadersReceived((details, cb) => {
    cb({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          isDev
            ? "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' ws: blob: data:; worker-src 'self' blob:; font-src 'self' data:"
            : "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' blob: data:; worker-src 'self' blob:; font-src 'self' data:"
        ]
      }
    })
  })
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false))

  registerIpc()
  createWindow()
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() })
})

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
app.on('web-contents-created', (_e, contents) => {
  contents.on('will-attach-webview', (ev) => ev.preventDefault())
})
