import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button, Segmented, cx } from '../../design/ui'
import { logAnswer } from '../../lib/activity'
import {
  RECHNEN_META, masse, mgProMlZuProzent, neueUmrechnung, parseZahl, prozentZuMgProMl, volumen, zahl, type Masse, type Volumen
} from '../../content/pharmakologie/rechnen'
import { Abschnitt, EASE, Kopf, Quellen, Rueckmeldung, inputCls, selectCls, useOeffne, zufallsSaat } from './parts'

type Art = 'masse' | 'volumen' | 'prozent'
const MASSEN: Masse[] = ['kg', 'g', 'mg', 'µg']
const VOLUMINA: Volumen[] = ['l', 'ml']

export default function Einheiten() {
  const oeffne = useOeffne()
  return (
    <>
      <Kopf eyebrow="Pharmakologie · Rechnen" titel="Einheiten umrechnen"
        text="Die Grundlage jeder Medikamentenberechnung: Masse, Volumen, Prozentangaben und Internationale Einheiten sicher ineinander umrechnen."
        rechts={<Button variant="subtle" onClick={() => oeffne('rechnen')} icon={<ArrowRight size={15} />}>Zum Rechentrainer</Button>} />

      <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 max-xl:grid-cols-1">
        <Umrechner />
        <Treppe />
      </div>

      <div className="mt-6 grid grid-cols-3 gap-6 max-xl:grid-cols-1">
        <Merkfeld titel="Prozentangaben bei Lösungen">
          <p><span className="text-fg">1 % = 1 g in 100 ml = 10 mg/ml.</span> Gemeint ist bei Arzneimittellösungen meist Masse pro Volumen (m/V).</p>
          <p className="num mt-3 text-fg">% × 10 = mg/ml</p>
          <p className="mt-3">Beispiel: Eine 0,9%ige Kochsalzlösung enthält 9 mg NaCl pro ml, also 9 g pro Liter.</p>
        </Merkfeld>
        <Merkfeld titel="Internationale Einheiten (IE)">
          <p>IE geben die <span className="text-fg">biologische Wirksamkeit</span> an, nicht die Masse (z. B. bei Insulin, Heparin). Eine IE entspricht je nach Wirkstoff einer ganz anderen Masse – IE lassen sich daher nicht allgemein in mg umrechnen.</p>
          <p className="mt-3">Umgerechnet wird nur über die Konzentration des konkreten Präparats: <span className="num text-fg">IE ÷ (IE/ml) = ml</span>.</p>
        </Merkfeld>
        <Merkfeld titel="Sicherheitsregeln">
          <p>Einheiten immer ausschreiben bzw. eindeutig angeben, z. B. <span className="text-fg">„µg“ oder „Mikrogramm“</span> statt missverständlicher Abkürzungen. Bei Unsicherheit: Rechenweg aufschreiben und von einer zweiten Person prüfen lassen.</p>
          <p className="mt-3">Führende Null schreiben (<span className="num text-fg">0,5</span> statt <span className="num">,5</span>), keine nachgestellte Null (<span className="num text-fg">5</span> statt <span className="num">5,0</span>) – sonst droht ein Zehnfachfehler.</p>
        </Merkfeld>
      </div>

      <Uebung />

      <Quellen meta={RECHNEN_META} />
    </>
  )
}

function Merkfeld({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <div className="rounded-[var(--radius-card)] bg-surface p-6 text-[13.5px] leading-relaxed text-muted hairline">
      <Abschnitt titel={titel}>{children}</Abschnitt>
    </div>
  )
}

function Umrechner() {
  const [art, setArt] = useState<Art>('masse')
  const [eingabe, setEingabe] = useState('0,5')
  const [m, setM] = useState<Masse>('mg')
  const [v, setV] = useState<Volumen>('l')
  const [pEinheit, setPEinheit] = useState<'%' | 'mg/ml'>('%')
  const x = parseZahl(eingabe)

  let zeilen: { wert: string; einheit: string; quelle: boolean }[] = []
  if (x !== null) {
    if (art === 'masse') zeilen = MASSEN.map((e) => ({ wert: zahl(masse(x, m, e), 9), einheit: e, quelle: e === m }))
    if (art === 'volumen') zeilen = VOLUMINA.map((e) => ({ wert: zahl(volumen(x, v, e), 9), einheit: e, quelle: e === v }))
    if (art === 'prozent') {
      const proz = pEinheit === '%' ? x : mgProMlZuProzent(x)
      const mgml = prozentZuMgProMl(proz)
      zeilen = [
        { wert: zahl(proz, 6), einheit: '%', quelle: pEinheit === '%' },
        { wert: zahl(mgml, 6), einheit: 'mg/ml', quelle: pEinheit === 'mg/ml' },
        { wert: zahl(proz, 6), einheit: 'g/100 ml', quelle: false },
        { wert: zahl(mgml, 6), einheit: 'g/l', quelle: false }
      ]
    }
  }

  return (
    <div className="rounded-[var(--radius-card)] bg-surface p-7 hairline">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-[28px] text-fg">Umrechner</h2>
        <Segmented size="sm" value={art} onChange={setArt} options={[{ value: 'masse', label: 'Masse' }, { value: 'volumen', label: 'Volumen' }, { value: 'prozent', label: 'Prozent' }]} />
      </div>
      <div className="flex gap-3">
        <input value={eingabe} onChange={(e) => setEingabe(e.target.value)} inputMode="decimal" aria-label="Wert" className={cx(inputCls, 'num flex-1 text-[18px]')} />
        {art === 'masse' && <select value={m} onChange={(e) => setM(e.target.value as Masse)} className={selectCls} aria-label="Einheit">{MASSEN.map((e) => <option key={e}>{e}</option>)}</select>}
        {art === 'volumen' && <select value={v} onChange={(e) => setV(e.target.value as Volumen)} className={selectCls} aria-label="Einheit">{VOLUMINA.map((e) => <option key={e}>{e}</option>)}</select>}
        {art === 'prozent' && <select value={pEinheit} onChange={(e) => setPEinheit(e.target.value as '%' | 'mg/ml')} className={selectCls} aria-label="Einheit"><option>%</option><option>mg/ml</option></select>}
      </div>
      <div className="mt-6 divide-y divide-line">
        {x === null ? <p className="py-3 text-[13px] text-faint">Bitte eine Zahl eingeben (Dezimalkomma oder -punkt).</p> : zeilen.map((z) => (
          <div key={z.einheit} className="flex items-baseline justify-between py-3">
            <span className={cx('num text-[22px] font-light', z.quelle ? 'text-faint' : 'text-fg')}>{z.wert}</span>
            <span className={cx('num text-[14px]', z.quelle ? 'text-faint' : 'text-accent')}>{z.einheit}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Treppe() {
  const stufen = [['kg', 'Kilogramm'], ['g', 'Gramm'], ['mg', 'Milligramm'], ['µg', 'Mikrogramm']] as const
  return (
    <div className="rounded-[var(--radius-card)] bg-surface p-7 hairline">
      <h2 className="font-serif text-[28px] text-fg">Die Einheitentreppe</h2>
      <p className="mt-1 text-[13px] text-muted">Jede Stufe ist Faktor 1000. Hinunter (kleinere Einheit) multiplizieren, hinauf teilen.</p>
      <div className="mt-6 space-y-1.5">
        {stufen.map(([k, lang], i) => (
          <div key={k} style={{ marginLeft: `${i * 14}%` }} className="relative">
            <div className="flex items-baseline gap-3 rounded-xl bg-raised px-4 py-2.5 hairline">
              <span className="num w-8 text-[17px] text-fg">{k}</span>
              <span className="text-[12.5px] text-muted">{lang}</span>
            </div>
            {i < stufen.length - 1 && <div className="num py-0.5 pl-16 text-[11.5px] text-accent">× 1000 ↓ · ↑ ÷ 1000</div>}
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-baseline gap-3 border-t border-line pt-5">
        <span className="num text-[17px] text-fg">1 l = 1000 ml</span>
        <span className="text-[12.5px] text-muted">Volumen: ebenfalls Faktor 1000</span>
      </div>
    </div>
  )
}

function Uebung() {
  const [saat, setSaat] = useState(zufallsSaat)
  const [eingabe, setEingabe] = useState('')
  const [ergebnis, setErgebnis] = useState<'ok' | 'falsch' | 'ungueltig' | null>(null)
  const [serie, setSerie] = useState({ richtig: 0, gesamt: 0 })
  const a = neueUmrechnung(saat)

  const pruefe = (): void => {
    if (ergebnis === 'ok' || ergebnis === 'falsch') return
    const x = parseZahl(eingabe)
    if (x === null) { setErgebnis('ungueltig'); return }
    const ok = Math.abs(x - a.loesung) < 1e-9 * Math.max(1, Math.abs(a.loesung))
    setErgebnis(ok ? 'ok' : 'falsch')
    setSerie((s) => ({ richtig: s.richtig + (ok ? 1 : 0), gesamt: s.gesamt + 1 }))
    logAnswer('pharmakologie', `einheiten:${a.frage}`, ok, 'pharmakologie.einheiten')
  }
  const weiter = (): void => { setSaat(zufallsSaat()); setEingabe(''); setErgebnis(null) }

  return (
    <section className="mt-10 rounded-[var(--radius-card)] bg-surface p-8 hairline">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Übung</div>
          <h2 className="mt-1 font-serif text-[28px] text-fg">Schnell umrechnen</h2>
        </div>
        <span className="num text-[13px] text-muted">{serie.richtig} / {serie.gesamt} richtig</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={saat} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease: EASE }}>
          <div className="text-[21px] leading-snug text-fg">{a.frage}</div>
          <form className="mt-5 flex max-w-md gap-3" onSubmit={(e) => { e.preventDefault(); if (ergebnis === 'ok' || ergebnis === 'falsch') weiter(); else pruefe() }}>
            <div className="relative flex-1">
              <input value={eingabe} onChange={(e) => { setEingabe(e.target.value); if (ergebnis === 'ungueltig') setErgebnis(null) }} disabled={ergebnis === 'ok' || ergebnis === 'falsch'}
                inputMode="decimal" aria-label="Antwort" placeholder="Antwort" className={cx(inputCls, 'num pr-16 text-[16px]')} />
              <span className="num pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[13px] text-faint">{a.einheit}</span>
            </div>
            {ergebnis === 'ok' || ergebnis === 'falsch'
              ? <Button type="submit" variant="primary">Nächste</Button>
              : <Button type="submit" variant="primary" disabled={!eingabe.trim()}>Prüfen</Button>}
          </form>
          <div className="mt-5 max-w-2xl">
            {ergebnis === 'ungueltig' && <p className="text-[13px] text-warn">Bitte eine Zahl eingeben.</p>}
            {(ergebnis === 'ok' || ergebnis === 'falsch') && (
              <Rueckmeldung ton={ergebnis === 'ok' ? 'ok' : 'err'} titel={ergebnis === 'ok' ? 'Richtig' : `Richtig wäre: ${zahl(a.loesung, 6)} ${a.einheit}`}>{a.erklaerung}</Rueckmeldung>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
