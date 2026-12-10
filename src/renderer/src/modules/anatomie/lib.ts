import { useEffect, useState } from 'react'
import type { ModuleId } from '@shared/api'
import { logAnswer } from '../../lib/activity'
import { topicFor, structureById, type Structure, type SetId } from '@/content/anatomie'
import { useSettings } from '../../lib/settings'

export const MODULE: ModuleId = 'anatomie'

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/** Antwort protokollieren: logAnswer('anatomie', id, correct, 'anatomie.<system>') */
export function logStructureAnswer(id: string, correct: boolean): void {
  const s = structureById(id)
  logAnswer(MODULE, id, correct, s ? topicFor(s) : 'anatomie.skelett')
}

export type Mode = 'atlas' | 'schreiben' | 'identifizieren' | 'beschriften' | 'pruefung'
export const MODES: { id: Mode; title: string; text: string }[] = [
  { id: 'atlas', title: 'Anatomie entdecken', text: '3D-Atlas: drehen, zoomen, Strukturen auswählen, ausblenden, Schnitt und Explosionsansicht.' },
  { id: 'schreiben', title: 'Anatomie schreiben', text: 'Fachbegriffe buchstabengenau tippen – Deutsch oder Latein, mit Fehleranalyse.' },
  { id: 'identifizieren', title: 'Anatomie identifizieren', text: 'Begriff lesen, Struktur am Modell anklicken.' },
  { id: 'beschriften', title: 'Anatomie beschriften', text: 'Begriffe per Drag-and-drop an die Markierungen ziehen.' },
  { id: 'pruefung', title: 'Anatomische Prüfung', text: 'Ohne Hilfen, optional mit Zeitlimit, detaillierte Auswertung.' }
]
export const isMode = (m: string | undefined): m is Mode => !!m && MODES.some((x) => x.id === m)

export type Go = (mode: Mode | null, set?: SetId, extra?: Record<string, string>) => void

/* ---------------- Aussprache (offline, speechSynthesis) ---------------- */

function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return voices.find((v) => v.lang === 'de-DE' && v.localService) ?? voices.find((v) => v.lang?.toLowerCase().startsWith('de')) ?? null
}

/** Liefert eine deutsche Stimme (lateinische Begriffe werden wie im deutschen Unterricht üblich deutsch ausgesprochen). */
export function useGermanVoice(): { voice: SpeechSynthesisVoice | null; speak: (text: string) => void } {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null)
  useEffect(() => {
    if (typeof speechSynthesis === 'undefined') return
    const update = (): void => setVoice(pickVoice(speechSynthesis.getVoices()))
    update()
    speechSynthesis.addEventListener('voiceschanged', update)
    return () => { speechSynthesis.removeEventListener('voiceschanged', update); speechSynthesis.cancel() }
  }, [])
  const speak = (text: string): void => {
    if (!voice) return
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.voice = voice; u.lang = voice.lang; u.rate = 0.9
    speechSynthesis.speak(u)
  }
  return { voice, speak }
}

/* ---------------- dezente Töne (WebAudio, offline) ---------------- */

let ctx: AudioContext | null = null
export function tone(kind: 'key' | 'ok' | 'wrong' | 'done'): void {
  if (!useSettings.getState().sound) return
  try {
    ctx ??= new AudioContext()
    const t = ctx.currentTime
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.connect(g); g.connect(ctx.destination)
    const spec = { key: [1800, 0.012, 0.03], ok: [880, 0.05, 0.18], wrong: [220, 0.05, 0.16], done: [660, 0.06, 0.35] }[kind]
    o.type = kind === 'key' ? 'triangle' : 'sine'
    o.frequency.setValueAtTime(spec[0], t)
    if (kind === 'ok' || kind === 'done') o.frequency.exponentialRampToValueAtTime(spec[0] * 1.5, t + spec[2] * 0.6)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(spec[1], t + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0001, t + spec[2])
    o.start(t); o.stop(t + spec[2] + 0.02)
  } catch { /* Audio nicht verfügbar */ }
}

/** Strukturen, die im Modell innen liegen: andere Strukturen werden dann durchscheinend dargestellt. */
const DEEP = new Set(['FMA52736', 'FMA52740', 'FMA9710', 'FMA53656', 'FMA53655', 'FMA7234', 'FMA7235', 'FMA7246', 'FMA7409', 'FMA7383'])
export const isDeep = (id: string): boolean => DEEP.has(id)

export const sideLabel = (s: Structure): string => (s.side ? s.side : '')
