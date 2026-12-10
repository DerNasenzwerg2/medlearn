import { app, BrowserWindow, dialog, ipcMain, nativeTheme, session, shell } from 'electron'
import { join } from 'node:path'
import { readFile, writeFile } from 'node:fs/promises'
import { Store } from './db'
import type { ActivityEvent, Card, Deck, ReviewLogEntry } from '../shared/api'

let store: Store
let win: BrowserWindow | null = null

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
    const deck = store.listDecks().find((d) => d.id === id)
    if (!deck) return { ok: false }
    const r = await dialog.showSaveDialog(win!, { title: 'Kartensatz exportieren', defaultPath: `${deck.name}.medlearn-deck.json`, filters: jsonFilter })
    if (r.canceled || !r.filePath) return { ok: false }
    await writeFile(r.filePath, JSON.stringify({ format: 'medlearn-deck', version: 1, deck, cards: store.listCards(id) }), 'utf8')
    return { ok: true, path: r.filePath }
  })
  handle('data:importDeck', async () => {
    const r = await dialog.showOpenDialog(win!, { title: 'Kartensatz importieren', properties: ['openFile'], filters: jsonFilter })
    if (r.canceled || !r.filePaths[0]) return { ok: false, message: 'Abgebrochen' }
    try {
      const f = JSON.parse(await readFile(r.filePaths[0], 'utf8'))
      if (f?.format !== 'medlearn-deck' || !f.deck?.id || !Array.isArray(f.cards)) throw new Error('Keine gültige Kartensatz-Datei.')
      store.upsertDeck({ ...f.deck, builtin: false })
      store.upsertCards(f.cards.map((c: Card) => ({ ...c, deckId: f.deck.id })))
      return { ok: true, message: `${f.cards.length} Karten importiert.` }
    } catch (err) {
      return { ok: false, message: (err as Error).message }
    }
  })
}

app.whenReady().then(() => {
  store = new Store(join(app.getPath('userData'), 'medlearn.db'))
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
