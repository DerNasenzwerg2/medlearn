import { create } from 'zustand'
import { api } from './api'

export interface Settings {
  userName: string
  theme: 'dark' | 'light'
  dailyGoalMin: number
  examDate: string | null
  /** Rechtschreibtoleranz im Modus „Anatomie schreiben“: 0 = exakt, 1 = ein Fehler, 2 = zwei Fehler */
  spellingTolerance: 0 | 1 | 2
  showKeyboard: boolean
  showEnglish: boolean
  sound: boolean
  reducedMotion: boolean
  sidebarCollapsed: boolean
  pomodoroMin: number
  onboarded: boolean
}

export const defaults: Settings = {
  userName: '', theme: 'dark', dailyGoalMin: 15, examDate: null, spellingTolerance: 1, showKeyboard: true,
  showEnglish: true, sound: true, reducedMotion: false, sidebarCollapsed: false, pomodoroMin: 25, onboarded: false
}

interface SettingsStore extends Settings {
  loaded: boolean
  load(): Promise<void>
  set<K extends keyof Settings>(key: K, value: Settings[K]): void
}

export const useSettings = create<SettingsStore>((setState, get) => ({
  ...defaults,
  loaded: false,
  async load() {
    const s = await api.settings.getAll()
    setState({ ...defaults, ...(s as Partial<Settings>), loaded: true })
    applyTheme(get().theme)
  },
  set(key, value) {
    setState({ [key]: value } as Partial<SettingsStore>)
    if (key === 'theme') applyTheme(value as Settings['theme'])
    void api.settings.set(key, value) // automatische Speicherung
  }
}))

function applyTheme(t: Settings['theme']): void {
  document.documentElement.classList.toggle('dark', t === 'dark')
}
