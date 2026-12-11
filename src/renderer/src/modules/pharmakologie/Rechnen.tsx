import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Eye, FlaskConical, RotateCcw } from 'lucide-react'
import { Button, Segmented, cx } from '../../design/ui'
import { logAnswer } from '../../lib/activity'
import {
  FIKTIV_HINWEIS, RECHNEN_META, RUNDUNG, TYPEN, bewerte, neueRechenaufgabe, zahl, type AufgabenTyp, type Bereich, type Bewertung, type Rechenaufgabe
} from '../../content/pharmakologie/rechnen'
import { Abschnitt, EASE, Kopf, Quellen, Rueckmeldung, inputCls, mische, useOeffne, zufallsSaat } from './parts'

type Wahl = AufgabenTyp | 'gemischt'

function erzeuge(bereich: Bereich, wahl: Wahl): Rechenaufgabe {
  const typ = wahl === 'gemischt' ? mische(TYPEN.filter((t) => t.bereich === bereich))[0].id : wahl
  return neueRechenaufgabe(typ, zufallsSaat())
}

export default function Rechnen({ typ: startTyp }: { typ?: string }) {
  const oeffne = useOeffne()
  const start = TYPEN.find((t) => t.id === startTyp)
  const [bereich, setBereich] = useState<Bereich>(start?.bereich ?? 'medikamente')
  const [wahl, setWahl] = useState<Wahl>(start?.id ?? 'gemischt')
  const [aufgabe, setAufgabe] = useState(() => erzeuge(start?.bereich ?? 'medikamente', start?.id ?? 'gemischt'))
  const [nr, setNr] = useState(0)
  const [eingabe, setEingabe] = useState('')
  const [bewertung, setBewertung] = useState<Bewertung | null>(null)
  const [loesungSichtbar, setLoesungSichtbar] = useState(false)
  const [serie, setSerie] = useState({ richtig: 0, gesamt: 0 })
  const feld = useRef<HTMLInputElement>(null)

  const abgeschlossen = bewertung !== null && (bewertung.ok || bewertung.grund !== 'ungueltig')
  const neu = (b = bereich, w = wahl): void => {
    setAufgabe(erzeuge(b, w)); setNr((n) => n + 1); setEingabe(''); setBewertung(null); setLoesungSichtbar(false)
    requestAnimationFrame(() => feld.current?.focus({ preventScroll: true }))
  }
  const pruefe = (): void => {
    const b = bewerte(aufgabe, eingabe)
    setBewertung(b)
    if (b.ok || b.grund !== 'ungueltig') {
      setLoesungSichtbar(true)
      setSerie((s) => ({ richtig: s.richtig + (b.ok ? 1 : 0), gesamt: s.gesamt + 1 }))
      logAnswer('pharmakologie', `rechnen:${aufgabe.typ}`, b.ok, 'pharmakologie.rechnen')
    }
  }
  const aufgeben = (): void => {
    if (abgeschlossen) return
    setLoesungSichtbar(true); setBewertung({ ok: false, grund: 'falsch' })
    setSerie((s) => ({ richtig: s.richtig, gesamt: s.gesamt + 1 }))
    logAnswer('pharmakologie', `rechnen:${aufgabe.typ}`, false, 'pharmakologie.rechnen')
  }

  const typen = TYPEN.filter((t) => t.bereich === bereich)
  const typInfo = TYPEN.find((t) => t.id === aufgabe.typ)!

  return (
    <>
      <Kopf eyebrow="Pharmakologie · Rechnen" titel="Rechentrainer"
        text="Medikamenten- und Infusionsberechnung mit dem Dreisatz. Jede Aufgabe wird zufällig erzeugt – mit plausiblen, aber ausdrücklich fiktiven Zahlen."
        rechts={<Segmented value={bereich} onChange={(b) => { setBereich(b); setWahl('gemischt'); neu(b, 'gemischt') }} options={[{ value: 'medikamente', label: 'Medikamente' }, { value: 'infusion', label: 'Infusionen' }]} />} />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {[{ id: 'gemischt' as const, titel: 'Gemischt' }, ...typen].map((t) => (
          <button key={t.id} onClick={() => { setWahl(t.id); neu(bereich, t.id) }}
            className={cx('no-drag rounded-full px-3.5 py-1.5 text-[12.5px] transition-colors hairline', wahl === t.id ? 'border-fg/40 bg-fg text-ink' : 'text-muted hover:border-line-strong hover:text-fg')}>{t.titel}</button>
        ))}
        <span className="num ml-auto text-[12.5px] text-muted">{serie.richtig} / {serie.gesamt} richtig</span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-6 max-xl:grid-cols-1">
        <AnimatePresence mode="wait">
          <motion.section key={nr} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: EASE }}
            className="rounded-[var(--radius-card)] bg-surface p-8 hairline max-xl:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-warn/30 bg-warn/[0.07] px-3 py-1 text-[12px] font-medium text-warn"><FlaskConical size={13} /> {FIKTIV_HINWEIS}</span>
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{typInfo.titel}</span>
            </div>

            <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-fg">{aufgabe.text}</p>

            <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-line hairline" style={{ gridTemplateColumns: `repeat(${aufgabe.gegeben.length}, minmax(0, 1fr))` }}>
              {aufgabe.gegeben.map((g) => (
                <div key={g.label} className="bg-surface px-5 py-4">
                  <dt className="text-[11.5px] text-muted">{g.label}</dt>
                  <dd className="num mt-1 text-[19px] text-fg">{g.wert}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 font-serif text-[26px] leading-snug text-fg">{aufgabe.frage}</div>
            <form className="mt-4 flex flex-wrap gap-3" onSubmit={(e) => { e.preventDefault(); if (abgeschlossen) neu(); else pruefe() }}>
              <div className="relative w-64">
                <input ref={feld} value={eingabe} onChange={(e) => { setEingabe(e.target.value); if (bewertung && !bewertung.ok && bewertung.grund === 'ungueltig') setBewertung(null) }}
                  disabled={abgeschlossen} inputMode="decimal" aria-label="Ergebnis" placeholder="Ergebnis"
                  className={cx(inputCls, 'num pr-24 text-[17px]', bewertung?.ok && 'border-ok/50', bewertung && !bewertung.ok && bewertung.grund !== 'ungueltig' && 'border-err/50')} />
                <span className="num pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[13px] text-faint">{aufgabe.einheit}</span>
              </div>
              {abgeschlossen
                ? <Button type="submit" variant="primary" icon={<RotateCcw size={15} />}>Neue Aufgabe</Button>
                : <>
                    <Button type="submit" variant="primary" disabled={!eingabe.trim()}>Prüfen</Button>
                    <Button type="button" variant="ghost" icon={<Eye size={15} />} onClick={aufgeben}>Lösung zeigen</Button>
                  </>}
            </form>
            <p className="mt-3 text-[12.5px] text-faint">Rundung: {aufgabe.rundung}</p>

            <div className="mt-6 space-y-5">
              {bewertung && !bewertung.ok && bewertung.grund === 'ungueltig' && <p className="text-[13px] text-warn">Bitte eine Zahl eingeben, z. B. 2,5.</p>}
              {bewertung && (bewertung.ok || bewertung.grund !== 'ungueltig') && (
                <Rueckmeldung ton={bewertung.ok ? 'ok' : bewertung.grund === 'rundung' ? 'warn' : 'err'}
                  titel={bewertung.ok ? 'Richtig' : bewertung.grund === 'rundung' ? 'Fast – achte auf die Rundung' : `Lösung: ${zahl(aufgabe.loesung)} ${aufgabe.einheit}`}>
                  {bewertung.ok
                    ? (bewertung.exaktGleich ? `${zahl(aufgabe.loesung)} ${aufgabe.einheit}.` : `Gerundet: ${zahl(aufgabe.loesung)} ${aufgabe.einheit}.`)
                    : bewertung.grund === 'rundung'
                      ? `Dein Wert liegt nahe am Ergebnis (${zahl(aufgabe.exakt, 3)}), ist aber falsch gerundet. Erwartet: ${zahl(aufgabe.loesung)} ${aufgabe.einheit}.`
                      : 'Vergleiche deinen Rechenweg mit dem Dreisatz unten.'}
                  {aufgabe.zusatz && <span className="num ml-1 text-fg">({aufgabe.zusatz})</span>}
                </Rueckmeldung>
              )}
              {loesungSichtbar && <Loesungsweg a={aufgabe} />}
            </div>
          </motion.section>
        </AnimatePresence>

        <aside className="space-y-4">
          <Formeln bereich={bereich} />
          <div className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
            <Abschnitt titel="Rundungsregeln">
              <ul className="space-y-2.5 text-[13px] leading-relaxed text-muted">
                <li><span className="text-fg">ml (Spritze):</span> {RUNDUNG.ml}</li>
                <li><span className="text-fg">Tropfen/min:</span> {RUNDUNG.tropfen}</li>
                <li><span className="text-fg">ml/h (Pumpe):</span> {RUNDUNG.rate}</li>
                <li><span className="text-fg">Laufzeit:</span> {RUNDUNG.minuten}</li>
                <li><span className="text-fg">Grundsatz:</span> Erst am Ende runden – Zwischenergebnisse mit allen Stellen weiterrechnen.</li>
              </ul>
            </Abschnitt>
          </div>
          <button onClick={() => oeffne('einheiten')} className="no-drag inline-flex items-center gap-2 px-1 text-[13px] text-accent hover:underline">Einheiten umrechnen üben <ArrowRight size={14} /></button>
        </aside>
      </div>

      <Quellen meta={RECHNEN_META} />
    </>
  )
}

function Loesungsweg({ a }: { a: Rechenaufgabe }) {
  return (
    <div className="rounded-2xl bg-raised/50 p-6 hairline">
      <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Lösungsweg · Dreisatz</div>
      <ol className="space-y-2.5">
        {a.schritte.map((s, i) => (
          <motion.li key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 * i, duration: 0.3, ease: EASE }} className="flex gap-4">
            <span className="num mt-0.5 w-4 shrink-0 text-[12px] text-faint">{i + 1}</span>
            <span className="num text-[14.5px] leading-relaxed text-fg">{s}</span>
          </motion.li>
        ))}
      </ol>
      <div className="mt-5 flex items-baseline gap-3 border-t border-line pt-4">
        <span className="text-[12.5px] text-muted">Ergebnis</span>
        <span className="num text-[22px] text-accent">{zahl(a.loesung)} {a.einheit}</span>
        {a.zusatz && <span className="num text-[13px] text-muted">= {a.zusatz.split('= ')[1]}</span>}
      </div>
    </div>
  )
}

function Formeln({ bereich }: { bereich: Bereich }) {
  const f = bereich === 'medikamente'
    ? [['Volumen (ml)', 'angeordnete Menge ÷ Konzentration'], ['Konzentration', 'Wirkstoffmenge ÷ Volumen'], ['Wirkstoffmenge', 'Konzentration × Volumen'], ['Prozentlösung', '% × 10 = mg/ml']]
    : [['Tropfen/min', 'Volumen (ml) × 20 ÷ Zeit (min)'], ['Faustregel', 'ml/h ÷ 3 = Tropfen/min'], ['ml/h', 'Volumen ÷ Zeit (h)'], ['ml/h (Perfusor)', 'angeordnete Menge pro h ÷ Konzentration'], ['Laufzeit (min)', 'Volumen ÷ ml/h × 60']]
  return (
    <div className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
      <Abschnitt titel="Formeln">
        <dl className="space-y-3">
          {f.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[12px] text-muted">{k}</dt>
              <dd className="num mt-0.5 text-[13.5px] text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        {bereich === 'infusion' && <p className="mt-4 text-[12px] leading-relaxed text-faint">Standard-Infusionsbesteck (Schwerkraft): 20 Tropfen ≙ 1 ml wässrige Lösung. Andere Bestecke (z. B. Mikrotropf) haben andere Werte – Herstellerangabe beachten.</p>}
      </Abschnitt>
    </div>
  )
}
