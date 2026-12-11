import { contextBridge, ipcRenderer } from 'electron'
import type { MedLearnApi } from '../shared/api'

// Ausschließlich diese Funktionen sind im Renderer sichtbar (kein generischer ipcRenderer-Zugriff).
const inv = (ch: string) => (...a: unknown[]) => ipcRenderer.invoke(ch, ...a)

const api: MedLearnApi = {
  app: { info: inv('app:info') as MedLearnApi['app']['info'], openExternal: inv('app:openExternal') as MedLearnApi['app']['openExternal'] },
  settings: { getAll: inv('settings:getAll') as never, set: inv('settings:set') as never },
  activity: { log: inv('activity:log') as never },
  stats: { summary: inv('stats:summary') as never },
  decks: { list: inv('decks:list') as never, upsert: inv('decks:upsert') as never, remove: inv('decks:remove') as never },
  cards: {
    list: inv('cards:list') as never, upsert: inv('cards:upsert') as never, upsertMany: inv('cards:upsertMany') as never,
    remove: inv('cards:remove') as never, review: inv('cards:review') as never
  },
  library: {
    list: inv('library:list') as never, import: inv('library:import') as never, read: inv('library:read') as never,
    update: inv('library:update') as never, markOpened: inv('library:markOpened') as never, remove: inv('library:remove') as never,
    exportFiles: inv('library:exportFiles') as never, openFolder: inv('library:openFolder') as never
  },
  notes: { list: inv('notes:list') as never, upsert: inv('notes:upsert') as never, remove: inv('notes:remove') as never },
  data: {
    exportAll: inv('data:exportAll') as never, importAll: inv('data:importAll') as never,
    exportDeck: inv('data:exportDeck') as never, importDeck: inv('data:importDeck') as never
  }
}

contextBridge.exposeInMainWorld('medlearn', api)
