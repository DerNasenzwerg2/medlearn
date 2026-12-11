import { useState } from 'react'
import { motion } from 'motion/react'
import { Info, RotateCcw } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { BRADEN, BRADEN_HINWEIS, BRADEN_MAX, BRADEN_META, BRADEN_MIN } from '../../content/massnahmen'
import { EASE, Kopf, Quellen, Ueberzeile } from '../pflegewissenschaft/shared/parts'

export default function Braden({ zurueck }: { zurueck: () => void }) {
  const [wert, setWert] = useState<Record<string, number>>({})
  const vollstaendig = BRADEN.every((k) => wert[k.id] !== undefined)
  const summe = BRADEN.reduce((a, k) => a + (wert[k.id] ?? 0), 0)
  const anteil = vollstaendig ? (summe - BRADEN_MIN) / (BRADEN_MAX - BRADEN_MIN) : 0

  return (
    <>
      <Kopf zurueck={zurueck} zurueckLabel="Pflegerische Maßnahmen" eyebrow="Risikoeinschätzung" titel="Braden-Skala"
        text="Sechs Kategorien, zusammen 6 bis 23 Punkte. Üben Sie die Einschätzung an einer vorgestellten oder fiktiven Person – nicht zur Dokumentation realer Patientinnen und Patienten." />
      <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-14 max-xl:grid-cols-1">
        <div className="divide-y divide-line border-y border-line">
          {BRADEN.map((k, i) => (
            <div key={k.id} className="grid grid-cols-[minmax(0,260px)_minmax(0,1fr)] items-center gap-6 py-5 max-2xl:grid-cols-1">
              <div>
                <div className="flex items-baseline gap-3"><span className="num text-[11px] text-faint">{i + 1}</span><span className="text-[15px] font-medium text-fg">{k.titel}</span></div>
                <p className="mt-1 pl-6 text-[12.5px] leading-snug text-muted">{k.frage}</p>
              </div>
              <div className={cx('grid gap-1.5', k.stufen.length === 4 ? 'grid-cols-4' : 'grid-cols-3')}>
                {k.stufen.map((s) => (
                  <button key={s.punkte} onClick={() => setWert((w) => ({ ...w, [k.id]: s.punkte }))}
                    className={cx('no-drag flex flex-col justify-start rounded-xl px-3 py-2.5 text-left transition-colors hairline', wert[k.id] === s.punkte ? 'border-accent/60 bg-accent-dim' : 'hover:border-line-strong hover:bg-raised')}>
                    <div className={cx('num text-[18px] leading-none', wert[k.id] === s.punkte ? 'text-accent' : 'text-fg')}>{s.punkte}</div>
                    <div className="mt-1.5 text-[11.5px] leading-snug text-muted">{s.label}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <aside className="self-start rounded-[var(--radius-card)] bg-surface p-7 hairline xl:sticky xl:top-0">
          <Ueberzeile className="mb-5 text-faint">Summe</Ueberzeile>
          <div className="flex items-baseline gap-2">
            <motion.span key={summe} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: EASE }} className="num text-[64px] font-light leading-none tracking-tight text-fg">{vollstaendig ? summe : '–'}</motion.span>
            <span className="text-[14px] text-muted">von {BRADEN_MIN}–{BRADEN_MAX}</span>
          </div>
          {/* Skala: links hohes Risiko, rechts niedriges */}
          <div className="relative mt-8 h-2 rounded-full bg-line-strong">
            {vollstaendig && <motion.span layout className="absolute -top-1.5 h-5 w-[3px] rounded-full bg-accent" style={{ left: `calc(${anteil * 100}% - 1.5px)` }} />}
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-faint"><span>{BRADEN_MIN} · höheres Risiko</span><span>niedrigeres · {BRADEN_MAX}</span></div>
          <p className="mt-6 text-[12.5px] leading-relaxed text-muted">{vollstaendig ? 'Ein Skalenwert ersetzt nicht die klinische Einschätzung: Hautinspektion, individuelle Risikofaktoren und die Sicht der Person gehören immer dazu.' : `Noch ${BRADEN.filter((k) => wert[k.id] === undefined).length} Kategorien offen.`}</p>
          <Button className="mt-6" size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={() => setWert({})}>Zurücksetzen</Button>
        </aside>
      </div>
      <p className="mt-8 flex max-w-4xl items-start gap-2 text-[12.5px] leading-relaxed text-faint"><Info size={13} className="mt-0.5 shrink-0" />{BRADEN_HINWEIS}</p>
      <Quellen meta={BRADEN_META} />
    </>
  )
}
