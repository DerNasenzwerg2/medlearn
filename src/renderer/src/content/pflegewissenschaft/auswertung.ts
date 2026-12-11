// Grober Freitextabgleich für den Pflegeplanungs-Trainer (Schlüsselbegriffe, keine inhaltliche Bewertung).
import { normalize } from '../../lib/text'
import type { Schluessel } from './planung'

/** Normalisiert und vereinheitlicht Umlaut-Umschreibungen (ä/ae → a usw.). */
export function vereinfache(s: string): string {
  return normalize(s).replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u')
}

/** Liefert je Schlüsselbegriff, ob einer seiner Wortstämme im Text vorkommt. */
export function abgleich(text: string, schluessel: Schluessel[]): { label: string; treffer: boolean }[] {
  const hay = ` ${vereinfache(text)} `
  return schluessel.map((k) => ({
    label: k.label,
    treffer: k.stamm.some((st) => {
      const kern = vereinfache(st)
      if (!kern) return false
      const nadel = (st.startsWith(' ') ? ' ' : '') + kern + (st.endsWith(' ') ? ' ' : '')
      return hay.includes(nadel)
    })
  }))
}

/** Einfache SMART-Hinweise für ein frei formuliertes Ziel (nur Heuristik). */
export function smartHinweise(text: string): { label: string; ok: boolean; tipp: string }[] {
  const t = ` ${vereinfache(text)} `
  const hatZahl = /\d/.test(text)
  const termin = /\b(bis|ab|innerhalb|taglich|tag|tage|woche|wochen|monat|morgen|heute|entlass|datum)\b/.test(t) || /\d{1,2}\.\s?\d{1,2}\./.test(text)
  const massnahmeWorte = /\b(fordern|forderung|durchfuhren|verabreichen|anleiten|lagern|unterstutzen|kontrollieren|beobachten)\b/.test(t)
  const unscharf = /\b(mehr|besser|weniger|ausreichend|gut|optimal)\b/.test(t) && !hatZahl
  return [
    { label: 'Messgröße enthalten', ok: hatZahl, tipp: 'Zahl, Strecke, Menge, Häufigkeit oder Skalenwert nennen.' },
    { label: 'Zeitbezug enthalten', ok: termin, tipp: 'Termin oder Zeitraum zur Überprüfung angeben.' },
    { label: 'Aus Sicht der Person, nicht als Maßnahme', ok: !massnahmeWorte, tipp: 'Verben wie „fördern“, „anleiten“, „lagern“ beschreiben Pflegehandlungen – Ziele beschreiben, was die Person erreicht.' },
    { label: 'Keine unscharfen Vergleiche ohne Maß', ok: !unscharf, tipp: '„mehr“, „besser“, „ausreichend“ nur mit konkreter Größe verwenden.' }
  ]
}
