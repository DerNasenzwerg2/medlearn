import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, RotateCcw } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { logAnswer } from '../../lib/activity'
import {
  KATEGORIE_LABEL, SECHS_R, SICHERHEITSREGELN, SICHERHEIT_META, SZENARIEN, VARIANTEN, VARIANTEN_TEXT, type FehlerKategorie
} from '../../content/pharmakologie/sicherheit'
import { Abschnitt, EASE, Fortschritt, Kopf, Quellen, Rueckmeldung, Wahl, mische } from './parts'

export default function Sicherheit() {
  return (
    <>
      <Kopf eyebrow="Pharmakologie · Medikationssicherheit" titel="Die 6-R-Regel"
        text="Vor jeder Arzneimittelgabe dieselbe Prüfung – und darüber hinaus die Regeln, die Verwechslungen, Rechenfehler und falsche Lagerung verhindern." />
      <SechsR />
      <Varianten />
      <Regeln />
      <Szenarien />
      <Quellen meta={SICHERHEIT_META} />
    </>
  )
}

function SechsR() {
  const [offen, setOffen] = useState<string | null>(SECHS_R[0].id)
  return (
    <section className="rounded-[var(--radius-card)] bg-surface hairline">
      <ol className="divide-y divide-line">
        {SECHS_R.map((r, i) => {
          const an = offen === r.id
          return (
            <li key={r.id}>
              <button onClick={() => setOffen(an ? null : r.id)} aria-expanded={an} className="no-drag group flex w-full items-center gap-6 px-8 py-5 text-left max-md:px-5">
                <span className={cx('num w-6 text-[13px] transition-colors', an ? 'text-accent' : 'text-faint')}>{i + 1}</span>
                <span className="flex-1">
                  <span className="block font-serif text-[27px] leading-tight text-fg">{r.titel}</span>
                  <span className="mt-0.5 block text-[13.5px] text-muted">{r.frage}</span>
                </span>
                <ChevronDown size={16} className={cx('text-faint transition-transform group-hover:text-fg', an && 'rotate-180')} />
              </button>
              <AnimatePresence initial={false}>
                {an && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
                    <ul className="space-y-2 pb-6 pl-[84px] pr-8 max-md:pl-12">
                      {r.pruefen.map((p) => (
                        <li key={p} className="flex gap-3 text-[14px] leading-relaxed text-fg/90"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />{p}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Varianten() {
  return (
    <section className="mt-12">
      <h2 className="font-serif text-[32px] text-fg">5, 6, 8 oder 10 R?</h2>
      <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-muted">{VARIANTEN_TEXT}</p>
      <div className="mt-6 grid grid-cols-3 gap-4 max-xl:grid-cols-1">
        {VARIANTEN.map((v) => (
          <div key={v.name} className={cx('rounded-[var(--radius-card)] bg-surface p-6 hairline', v.name === '6-R-Regel' && 'border-accent/40')}>
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-[24px] text-fg">{v.name}</h3>
              <span className="num text-[12px] text-faint">{v.inhalt.length} Punkte</span>
            </div>
            <ol className="mt-4 space-y-1">
              {v.inhalt.map((x, i) => (
                <li key={x} className="flex gap-3 text-[13.5px] text-fg/90"><span className="num w-5 text-faint">{i + 1}</span>{x}</li>
              ))}
            </ol>
            <p className="mt-4 text-[12.5px] leading-relaxed text-muted">{v.hinweis}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Regeln() {
  return (
    <section className="mt-12">
      <h2 className="font-serif text-[32px] text-fg">Erweiterte Sicherheitsregeln</h2>
      <div className="mt-6 grid grid-cols-2 gap-x-10 border-t border-line max-xl:grid-cols-1">
        {SICHERHEITSREGELN.map((r) => (
          <div key={r.titel} className="border-b border-line py-5">
            <h3 className="text-[15px] font-medium text-fg">{r.titel}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{r.text}</p>
            {r.titel === 'Tall-Man-Lettering' && (
              <div className="mt-3 flex flex-wrap gap-3">
                <span className="num rounded-lg bg-raised px-3 py-1.5 text-[14px] text-fg hairline">hydr<b className="text-accent">OXY</b>zin</span>
                <span className="num rounded-lg bg-raised px-3 py-1.5 text-[14px] text-fg hairline">hydr<b className="text-accent">ALAZIN</b></span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function Szenarien() {
  const [runde, setRunde] = useState(0)
  const reihe = useMemo(() => mische(SZENARIEN).map((s) => ({ s, optionen: mische(s.optionen) })), [runde])
  const [i, setI] = useState(0)
  const [antworten, setAntworten] = useState<(FehlerKategorie | undefined)[]>([])
  const fertig = i >= reihe.length
  const akt = reihe[i]
  const gewaehlt = antworten[i]
  const ergebnisse = antworten.map((a, k) => (a === undefined ? undefined : a === reihe[k].s.richtig))

  const antworte = (o: FehlerKategorie): void => {
    if (gewaehlt) return
    const n = [...antworten]; n[i] = o; setAntworten(n)
    logAnswer('pharmakologie', `szenario:${akt.s.id}`, o === akt.s.richtig, 'pharmakologie.sicherheit')
  }
  const neu = (): void => { setRunde((r) => r + 1); setI(0); setAntworten([]) }

  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Fehlerszenarien · fiktive Fälle</div>
          <h2 className="mt-2 font-serif text-[32px] text-fg">Was ist hier schiefgelaufen?</h2>
        </div>
        {!fertig && <Fortschritt n={reihe.length} i={i} ergebnisse={ergebnisse} />}
      </div>

      <AnimatePresence mode="wait">
        {!fertig ? (
          <motion.div key={`${runde}-${i}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: EASE }}
            className="mt-6 grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-6 max-xl:grid-cols-1">
            <div className="rounded-[var(--radius-card)] bg-surface p-8 hairline">
              <div className="num text-[12px] text-faint">{i + 1} / {reihe.length}</div>
              <h3 className="mt-2 font-serif text-[28px] leading-tight text-fg">{akt.s.titel}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-fg/90">{akt.s.situation}</p>
              {gewaehlt && (
                <div className="mt-6">
                  <Abschnitt titel="So wäre es vermeidbar gewesen">
                    <ul className="space-y-2">
                      {akt.s.vorbeugung.map((v) => <li key={v} className="flex gap-3 text-[13.5px] leading-relaxed text-fg/90"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />{v}</li>)}
                    </ul>
                  </Abschnitt>
                </div>
              )}
            </div>
            <div>
              <div className="mb-3 text-[13px] text-muted">Welche Regel wurde vor allem verletzt?</div>
              <div className="space-y-2.5">
                {akt.optionen.map((o, k) => (
                  <Wahl key={o} buchstabe={String(k + 1)} onClick={() => antworte(o)}
                    status={!gewaehlt ? 'offen' : o === akt.s.richtig ? 'ok' : o === gewaehlt ? 'falsch' : 'aus'}>{KATEGORIE_LABEL[o]}</Wahl>
                ))}
              </div>
              {gewaehlt && (
                <div className="mt-5 space-y-4">
                  <Rueckmeldung ton={gewaehlt === akt.s.richtig ? 'ok' : 'err'} titel={gewaehlt === akt.s.richtig ? 'Richtig erkannt' : `Hier ging es vor allem um: ${KATEGORIE_LABEL[akt.s.richtig]}`}>{akt.s.erklaerung}</Rueckmeldung>
                  <div className="flex justify-end"><Button variant="primary" onClick={() => setI(i + 1)}>{i + 1 < reihe.length ? 'Nächster Fall' : 'Auswertung'}</Button></div>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div key="ende" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] bg-surface p-8 hairline">
            <div>
              <div className="font-serif text-[28px] text-fg"><span className="num">{ergebnisse.filter(Boolean).length}</span> von <span className="num">{reihe.length}</span> Fehlern richtig zugeordnet</div>
              <p className="mt-1 text-[13.5px] text-muted">In der Praxis wirken oft mehrere Fehler zusammen – die Zuordnung zeigt die wichtigste Lücke.</p>
            </div>
            <Button variant="primary" icon={<RotateCcw size={15} />} onClick={neu}>Noch einmal</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
