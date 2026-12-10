import { create } from 'zustand'
import type { ModuleId } from '@shared/api'

interface Nav {
  route: ModuleId
  /** optionale Parameter, z. B. { system: 'skelett', mode: 'schreiben' } */
  params: Record<string, string>
  go(route: ModuleId, params?: Record<string, string>): void
}
export const useNav = create<Nav>((set) => ({
  route: 'dashboard',
  params: {},
  go: (route, params = {}) => set({ route, params })
}))

// Testhaken für automatisierte UI-Tests (scripts/shot.mjs, tests/e2e)
;(window as unknown as { __nav: (id: ModuleId, p?: Record<string, string>) => void }).__nav = (id, p) => useNav.getState().go(id, p)
