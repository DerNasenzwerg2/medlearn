import { useEffect } from 'react'
import type { ActivityEvent, ModuleId } from '@shared/api'
import { api } from './api'

/** Antwort/Ergebnis protokollieren (für Statistik, Wissenslücken, Wiederholungen). */
export function logAnswer(module: ModuleId, itemId: string, correct: boolean, topic?: string): void {
  void api.activity.log({ module, kind: 'answer', itemId, correct, topic })
}

export function logEvent(e: ActivityEvent): void { void api.activity.log(e) }

/**
 * Misst aktive Lernzeit im aktuellen Modul: zählt nur, solange das Fenster sichtbar ist
 * und in den letzten 90 s eine Eingabe stattfand. Speichert alle 30 s automatisch.
 */
export function useStudyTimer(module: ModuleId): void {
  useEffect(() => {
    let lastInput = Date.now()
    let acc = 0
    let last = Date.now()
    const onInput = (): void => { lastInput = Date.now() }
    const tick = (): void => {
      const now = Date.now()
      if (document.visibilityState === 'visible' && document.hasFocus() && now - lastInput < 90_000) acc += now - last
      last = now
    }
    const flush = (): void => {
      tick()
      if (acc >= 1000) { void api.activity.log({ module, kind: 'session', durationMs: Math.round(acc) }); acc = 0 }
    }
    const t1 = setInterval(tick, 1000)
    const t2 = setInterval(flush, 30_000)
    const evs = ['pointerdown', 'keydown', 'wheel', 'pointermove'] as const
    evs.forEach((e) => window.addEventListener(e, onInput, { passive: true }))
    window.addEventListener('beforeunload', flush)
    return () => {
      clearInterval(t1); clearInterval(t2); flush()
      evs.forEach((e) => window.removeEventListener(e, onInput))
      window.removeEventListener('beforeunload', flush)
    }
  }, [module])
}
