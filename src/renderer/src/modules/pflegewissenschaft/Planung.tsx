import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, Info, Minus, RotateCcw } from 'lucide-react'
import { Button, ProgressRing, cx } from '../../design/ui'
import { FIKTIV_HINWEIS, PLANUNGSFAELLE, PLANUNG_HINWEIS, abgleich, smartHinweise, type PlanungsFall } from '../../content/pflegewissenschaft'
import { EASE, FiktivMarke, Kopf, Quellen, Rueckmeldung, Ueberzeile, mische } from './shared/parts'
import { antworte, useFortschritt } from './store'
import { LEER } from './shared/fortschritt'

const SCHRITTE = ['Anamnese', 'Probleme', 'PESR', 'Ressourcen', 'Ziel', 'Maßnahmen', 'Auswertung'] as const
const PESR_K = ['P', 'E', 'S', 'R'] as const
const PESR_LABEL: Record<(typeof PESR_K)[number], string> = { P: 'Problem', E: 'Einflussfaktoren', S: 'Symptome', R: 'Ressourcen' }
const SMART = [
  { k: 'S', label: 'spezifisch – auf Person und Problem bezogen' },
  { k: 'M', label: 'messbar – Menge, Strecke, Häufigkeit, Skala' },
  { k: 'A', label: 'akzeptiert – mit der Person vereinbar' },
  { k: 'R', label: 'realistisch – mit den Ressourcen erreichbar' },
  { k: 'T', label: 'terminiert – Datum oder Zeitraum' }
]

export default function Planung({ zurueck, startId }: { zurueck: () => void; startId?: string }) {
  const gueltig = (x?: string): x is string => !!x && PLANUNGSFAELLE.some((f) => f.id === x)
  const [fallId, setFallId] = useState<string | null>(gueltig(startId) ? startId : null)
  useEffect(() => { if (gueltig(startId)) setFallId(startId) }, [startId])
  const fall = PLANUNGSFAELLE.find((f) => f.id === fallId)

  return (
    <>
      <Kopf zurueck={fall ? () => setFallId(null) : zurueck} zurueckLabel={fall ? 'Alle Fälle' : 'Pflegewissenschaft'} eyebrow="Pflegeplanungs-Trainer"
        titel={fall ? fall.name : 'Pflegeplanung üben'}
        text={fall ? `${fall.alter} Jahre · ${fall.setting}` : 'Aus einer Anamnese Pflegeprobleme ableiten, nach PESR formulieren, Ressourcen erkennen, ein SMART-Ziel setzen und Maßnahmen auswählen – mit Musterlösung und Erwartungshorizont.'}
        rechts={<FiktivMarke />} />
      <AnimatePresence mode="wait">
        <motion.div key={fall?.id ?? 'auswahl'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
          {fall ? <Trainer fall={fall} /> : <Auswahl waehle={setFallId} />}
        </motion.div>
      </AnimatePresence>
      <Quellen meta={fall?.meta ?? PLANUNGSFAELLE[0].meta} hinweise={[FIKTIV_HINWEIS, PLANUNG_HINWEIS]} />
    </>
  )
}

function Auswahl({ waehle }: { waehle: (id: string) => void }) {
  const erledigt = useFortschritt((s) => s.erledigt.planung) ?? LEER
  return (
    <div>
      <p className="mb-6 flex max-w-3xl items-start gap-2 text-[12.5px] leading-relaxed text-faint"><Info size={13} className="mt-0.5 shrink-0" />{PLANUNG_HINWEIS}</p>
      <ol className="border-t border-line">
        {PLANUNGSFAELLE.map((f, i) => {
          const fertig = erledigt.includes(`${f.id}.abschluss`)
          return (
            <li key={f.id} className="border-b border-line">
              <button onClick={() => waehle(f.id)} className="no-drag group grid w-full grid-cols-[56px_minmax(0,1.1fr)_minmax(0,1fr)_120px] items-baseline gap-6 py-6 text-left">
                <span className="font-serif text-[34px] leading-none text-faint transition-colors group-hover:text-accent">{i + 1}</span>
                <span>
                  <span className="block font-serif text-[26px] leading-tight text-fg">{f.name}, {f.alter}</span>
                  <span className="mt-1 block text-[13px] text-muted">{f.setting}</span>
                </span>
                <span className="text-[14px] text-muted">{f.kurz}</span>
                <span className="flex items-center justify-end gap-2 text-[12px] text-faint">
                  {fertig && <><Check size={13} className="text-accent" /> bearbeitet</>}
                  <ArrowRight size={15} className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

type Status = 'ok' | 'falsch' | 'verpasst' | 'neutral' | null

function Option({ text, an, onClick, status, warum, disabled }: { text: string; an: boolean; onClick: () => void; status: Status; warum?: string; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className={cx('no-drag flex w-full items-start gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] leading-snug transition-colors hairline',
        !status && (an ? 'border-accent/50 bg-accent-dim text-fg' : 'text-fg hover:border-line-strong hover:bg-raised'),
        status === 'ok' && 'border-ok/40 text-fg', status === 'falsch' && 'border-warn/50 text-fg', status === 'verpasst' && 'border-dashed border-warn/50 text-muted', status === 'neutral' && 'text-faint')}>
      <span className={cx('mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border',
        an ? (status === 'falsch' ? 'border-warn bg-warn/20' : 'border-accent bg-accent text-ink') : 'border-line-strong')}>
        {an && <Check size={11} strokeWidth={3} />}
      </span>
      <span className="flex-1">
        {text}
        {status && status !== 'neutral' && status !== 'ok' && warum && <span className="mt-1 block text-[12px] text-muted">{warum}</span>}
        {status === 'verpasst' && !warum && <span className="mt-1 block text-[12px] text-warn">gehört dazu</span>}
        {status === 'ok' && warum && <span className="mt-1 block text-[12px] text-muted">{warum}</span>}
      </span>
    </button>
  )
}

const status = (geprueft: boolean, an: boolean, richtig: boolean): Status => !geprueft ? null : an && richtig ? 'ok' : an && !richtig ? 'falsch' : !an && richtig ? 'verpasst' : 'neutral'

function Trainer({ fall }: { fall: PlanungsFall }) {
  const [schritt, setSchritt] = useState(0)
  const [geprueft, setGeprueft] = useState<Record<number, boolean>>({})
  // Schritt 1
  const [prob, setProb] = useState<Record<string, boolean>>({})
  // Schritt 2
  const [pesr, setPesr] = useState<Record<string, boolean>>({})
  const [pesrText, setPesrText] = useState('')
  // Schritt 3
  const [res, setRes] = useState<Record<number, boolean>>({})
  // Schritt 4
  const [ziel, setZiel] = useState<number | null>(null)
  const [zielText, setZielText] = useState('')
  const [selbst, setSelbst] = useState<Record<string, boolean>>({})
  // Schritt 5
  const [mass, setMass] = useState<Record<number, boolean>>({})

  const probleme = useMemo(() => mische(fall.probleme, fall.id + 'p'), [fall])
  const pesrOpt = useMemo(() => Object.fromEntries(PESR_K.map((k) => [k, mische(fall.pesr[k].map((b, i) => ({ ...b, i })), fall.id + k)])), [fall]) as Record<(typeof PESR_K)[number], (PlanungsFall['pesr']['P'][number] & { i: number })[]>
  const ressourcen = useMemo(() => mische(fall.ressourcen.map((r, i) => ({ ...r, i })), fall.id + 'r'), [fall])
  const ziele = useMemo(() => mische(fall.ziele.map((z, i) => ({ ...z, i })), fall.id + 'z'), [fall])
  const massnahmen = useMemo(() => mische(fall.massnahmen.map((m, i) => ({ ...m, i })), fall.id + 'm'), [fall])

  const punkte = {
    probleme: fall.probleme.filter((p) => !!prob[p.id] === p.relevant).length / fall.probleme.length,
    pesr: (() => { const alle = PESR_K.flatMap((k) => fall.pesr[k].map((b, i) => !!pesr[`${k}${i}`] === b.richtig)); return alle.filter(Boolean).length / alle.length })(),
    ressourcen: fall.ressourcen.filter((r, i) => !!res[i] === r.ist).length / fall.ressourcen.length,
    ziel: ziel !== null && fall.ziele[ziel].smart ? 1 : 0,
    massnahmen: fall.massnahmen.filter((m, i) => !!mass[i] === m.geeignet).length / fall.massnahmen.length
  }
  const pesrTreffer = abgleich(pesrText, fall.pesrSchluessel)
  const zielTreffer = abgleich(zielText, fall.zielSchluessel)

  const pruefe = (s: number): void => {
    setGeprueft((g) => ({ ...g, [s]: true }))
    const id = (x: string): string => `${fall.id}.${x}`
    if (s === 1) antworte('planung', id('probleme'), punkte.probleme === 1)
    if (s === 2) antworte('planung', id('pesr'), punkte.pesr === 1)
    if (s === 3) antworte('planung', id('ressourcen'), punkte.ressourcen === 1)
    if (s === 4) antworte('planung', id('ziel'), punkte.ziel === 1)
    if (s === 5) { antworte('planung', id('massnahmen'), punkte.massnahmen === 1); useFortschritt.getState().markiere('planung', id('abschluss')) }
  }
  const neu = (): void => { setSchritt(0); setGeprueft({}); setProb({}); setPesr({}); setPesrText(''); setRes({}); setZiel(null); setZielText(''); setSelbst({}); setMass({}) }
  const g = !!geprueft[schritt]
  const kannWeiter = schritt === 0 || g

  return (
    <div>
      <nav className="mb-10 flex items-center gap-1 overflow-x-auto">
        {SCHRITTE.map((s, i) => {
          const erreichbar = i <= schritt || geprueft[i - 1] || (i === 1 && true)
          return (
            <button key={s} disabled={!erreichbar} onClick={() => setSchritt(i)}
              className={cx('no-drag flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12.5px] transition-colors disabled:opacity-40',
                i === schritt ? 'bg-fg text-ink' : geprueft[i] ? 'text-fg hover:bg-raised' : 'text-muted hover:bg-raised')}>
              <span className={cx('num text-[11px]', i === schritt ? 'text-ink/60' : geprueft[i] ? 'text-accent' : 'text-faint')}>{geprueft[i] ? '✓' : i}</span>{s}
            </button>
          )
        })}
      </nav>

      <div className={cx('grid gap-12', schritt === 0 || schritt === 6 ? 'grid-cols-1' : 'grid-cols-[380px_minmax(0,1fr)] max-xl:grid-cols-1')}>
        {schritt > 0 && schritt < 6 && <aside className="self-start xl:sticky xl:top-0"><Anamnese fall={fall} kompakt /></aside>}
        <AnimatePresence mode="wait">
          <motion.section key={schritt} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.3, ease: EASE }}>
            {schritt === 0 && <Anamnese fall={fall} />}

            {schritt === 1 && (
              <Aufgabe titel="Welche Pflegeprobleme lassen sich aus der Anamnese begründet ableiten?" text="Wählen Sie alle zutreffenden aus. Achten Sie darauf, nur abzuleiten, wofür die Anamnese Hinweise liefert.">
                <div className="space-y-1.5">
                  {probleme.map((p) => <Option key={p.id} text={p.text} an={!!prob[p.id]} disabled={g} onClick={() => setProb((x) => ({ ...x, [p.id]: !x[p.id] }))} status={status(g, !!prob[p.id], p.relevant)} warum={p.warum} />)}
                </div>
                {g && <Ergebnis wert={punkte.probleme} text="Gestrichelt: zutreffend, aber nicht gewählt. Pflegeprobleme brauchen Belege aus Beobachtung, Aussagen oder Assessments." />}
              </Aufgabe>
            )}

            {schritt === 2 && (
              <Aufgabe titel={<>Hauptproblem nach PESR: <span className="text-accent">{fall.hauptproblem}</span></>} text="Wählen Sie je Baustein alle passenden Aussagen. Formulieren Sie dann das Pflegeproblem vollständig in eigenen Worten.">
                <div className="grid grid-cols-2 gap-x-8 gap-y-7 max-2xl:grid-cols-1">
                  {PESR_K.map((k) => (
                    <div key={k}>
                      <div className="mb-2.5 flex items-baseline gap-2.5"><span className="font-serif text-[30px] leading-none text-accent">{k}</span><span className="text-[13px] font-medium text-fg">{PESR_LABEL[k]}</span></div>
                      <div className="space-y-1.5">
                        {pesrOpt[k].map((b) => <Option key={b.i} text={b.text} an={!!pesr[`${k}${b.i}`]} disabled={g} onClick={() => setPesr((x) => ({ ...x, [`${k}${b.i}`]: !x[`${k}${b.i}`] }))} status={status(g, !!pesr[`${k}${b.i}`], b.richtig)} warum={b.warum} />)}
                      </div>
                    </div>
                  ))}
                </div>
                <Freitext label="Ihre PESR-Formulierung" wert={pesrText} setze={setPesrText} disabled={g}
                  platzhalter="z. B. „… (P) aufgrund von … (E), erkennbar an … (S). Ressourcen: … (R)“" />
                {g && (
                  <div className="mt-6 space-y-5">
                    <Ergebnis wert={punkte.pesr} text="Bewertet werden die Bausteine. Der Freitext wird nur grob über Schlüsselbegriffe abgeglichen." />
                    {pesrText.trim() && <Treffer treffer={pesrTreffer} />}
                    <Muster titel="Musterformulierung">{fall.pesrMuster}</Muster>
                  </div>
                )}
              </Aufgabe>
            )}

            {schritt === 3 && (
              <Aufgabe titel="Welche Angaben sind Ressourcen?" text="Ressourcen sind Fähigkeiten, Motivation und Hilfen, die zur Bewältigung beitragen – innere wie äußere.">
                <div className="space-y-1.5">
                  {ressourcen.map((r) => <Option key={r.i} text={r.text} an={!!res[r.i]} disabled={g} onClick={() => setRes((x) => ({ ...x, [r.i]: !x[r.i] }))} status={status(g, !!res[r.i], r.ist)} warum={r.warum} />)}
                </div>
                {g && <Ergebnis wert={punkte.ressourcen} text="Ressourcen sind die Brücke zu Zielen und Maßnahmen: Was kann die Person selbst einbringen?" />}
              </Aufgabe>
            )}

            {schritt === 4 && (
              <Aufgabe titel="Pflegeziel formulieren" text="Formulieren Sie zuerst selbst ein Ziel und prüfen Sie es mit der SMART-Checkliste. Wählen Sie dann die am besten formulierte Vorlage.">
                <Freitext label="Ihr Pflegeziel" wert={zielText} setze={setZielText} disabled={g} platzhalter="Wer erreicht was, woran messbar, bis wann?" zeilen={3} />
                <div className="mt-5 grid grid-cols-2 gap-8 max-2xl:grid-cols-1">
                  <div>
                    <Ueberzeile className="mb-3 text-faint">SMART-Selbstcheck</Ueberzeile>
                    <div className="space-y-1">
                      {SMART.map((s) => (
                        <button key={s.k} disabled={g} onClick={() => setSelbst((x) => ({ ...x, [s.k]: !x[s.k] }))} className="no-drag flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-[13px] text-muted hover:bg-raised hover:text-fg">
                          <span className={cx('grid h-4 w-4 place-items-center rounded-[5px] border', selbst[s.k] ? 'border-accent bg-accent text-ink' : 'border-line-strong')}>{selbst[s.k] && <Check size={11} strokeWidth={3} />}</span>
                          <span className="font-serif text-[18px] leading-none text-fg">{s.k}</span>{s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Ueberzeile className="mb-3 text-faint">Automatische Hinweise <span className="normal-case tracking-normal">(Heuristik)</span></Ueberzeile>
                    {zielText.trim().length < 8 ? <p className="text-[13px] text-faint">Erscheinen, sobald Sie ein Ziel eingeben.</p> : (
                      <ul className="space-y-2">
                        {smartHinweise(zielText).map((h) => (
                          <li key={h.label} className="flex items-start gap-2.5 text-[13px]">
                            {h.ok ? <Check size={14} className="mt-0.5 shrink-0 text-ok" /> : <Minus size={14} className="mt-0.5 shrink-0 text-warn" />}
                            <span className={h.ok ? 'text-fg' : 'text-muted'}>{h.label}{!h.ok && <span className="block text-[12px] text-faint">{h.tipp}</span>}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
                <div className="mt-8">
                  <Ueberzeile className="mb-3 text-faint">Welche Vorlage ist SMART formuliert?</Ueberzeile>
                  <div className="space-y-1.5">
                    {ziele.map((z) => (
                      <Option key={z.i} text={z.text} an={ziel === z.i} disabled={g} onClick={() => setZiel(z.i)}
                        status={g ? (z.smart ? (ziel === z.i ? 'ok' : 'verpasst') : ziel === z.i ? 'falsch' : 'neutral') : null} warum={z.warum} />
                    ))}
                  </div>
                </div>
                {g && (
                  <div className="mt-6 space-y-5">
                    <Ergebnis wert={punkte.ziel} text={punkte.ziel ? 'Die gewählte Vorlage erfüllt die SMART-Kriterien.' : 'Vergleichen Sie die Begründungen: Maßnahmen, unscharfe Wünsche und unrealistische Ziele sind keine guten Pflegeziele.'} />
                    {zielText.trim() && <Treffer treffer={zielTreffer} />}
                    <Muster titel="Musterziel">{fall.zielMuster}</Muster>
                  </div>
                )}
              </Aufgabe>
            )}

            {schritt === 5 && (
              <Aufgabe titel="Welche Maßnahmen sind geeignet?" text="Wählen Sie alle fachlich geeigneten Maßnahmen aus. Einige Vorschläge sind überholt oder rechtlich problematisch.">
                <div className="space-y-1.5">
                  {massnahmen.map((m) => <Option key={m.i} text={m.text} an={!!mass[m.i]} disabled={g} onClick={() => setMass((x) => ({ ...x, [m.i]: !x[m.i] }))} status={status(g, !!mass[m.i], m.geeignet)} warum={m.warum} />)}
                </div>
                {g && <Ergebnis wert={punkte.massnahmen} text="Maßnahmen konkret planen: wer, was, wann, wie oft, womit – und immer mit Bezug zum Ziel." />}
              </Aufgabe>
            )}

            {schritt === 6 && <Auswertung fall={fall} punkte={punkte} pesrText={pesrText} zielText={zielText} neu={neu} />}
          </motion.section>
        </AnimatePresence>
      </div>

      {schritt < 6 && (
        <div className="mt-10 flex items-center gap-3 border-t border-line pt-6">
          {schritt > 0 && <Button variant="ghost" icon={<ArrowLeft size={14} />} onClick={() => setSchritt(schritt - 1)}>Zurück</Button>}
          <div className="ml-auto flex gap-3">
            {schritt > 0 && !g && <Button variant="primary" onClick={() => pruefe(schritt)} disabled={schritt === 4 && ziel === null}>Prüfen</Button>}
            {kannWeiter && <Button variant={schritt === 0 ? 'primary' : 'subtle'} onClick={() => setSchritt(schritt + 1)}>{schritt === 0 ? 'Planung beginnen' : schritt === 5 ? 'Zur Auswertung' : 'Weiter'} <ArrowRight size={14} /></Button>}
          </div>
        </div>
      )}
    </div>
  )
}

function Anamnese({ fall, kompakt }: { fall: PlanungsFall; kompakt?: boolean }) {
  return (
    <div className={cx(kompakt ? 'rounded-[var(--radius-card)] bg-surface p-6 hairline' : 'grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-14 max-xl:grid-cols-1')}>
      <div>
        <Ueberzeile className="mb-4 text-faint">Anamnese</Ueberzeile>
        <div className={cx('space-y-4', kompakt ? 'max-h-[52vh] overflow-y-auto pr-2 text-[13px] leading-relaxed text-muted' : 'font-serif text-[21px] leading-snug text-fg')}>
          {fall.anamnese.map((a) => <p key={a}>{a}</p>)}
        </div>
      </div>
      <div className={kompakt ? 'mt-5 border-t border-line pt-4' : ''}>
        {!kompakt && <Ueberzeile className="mb-4 text-faint">Auf einen Blick</Ueberzeile>}
        <dl className={cx('grid gap-x-4', kompakt ? 'grid-cols-[90px_minmax(0,1fr)] gap-y-1.5 text-[12px]' : 'grid-cols-[110px_minmax(0,1fr)] gap-y-3 text-[13.5px]')}>
          {fall.fakten.map((f) => <div key={f.label} className="contents"><dt className="text-faint">{f.label}</dt><dd className="text-fg">{f.wert}</dd></div>)}
        </dl>
        {!kompakt && <p className="mt-8 text-[13px] leading-relaxed text-muted">Lesen Sie die Anamnese aufmerksam. Sie bleibt während der Planung links eingeblendet.</p>}
      </div>
    </div>
  )
}

function Aufgabe({ titel, text, children }: { titel: ReactNode; text: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-[30px] leading-tight text-fg">{titel}</h2>
      <p className="mb-6 mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">{text}</p>
      {children}
    </div>
  )
}

function Freitext({ label, wert, setze, platzhalter, disabled, zeilen = 4 }: { label: string; wert: string; setze: (s: string) => void; platzhalter: string; disabled?: boolean; zeilen?: number }) {
  return (
    <label className="mt-8 block">
      <Ueberzeile className="mb-2 text-faint">{label} <span className="normal-case tracking-normal">· optional, nur grob ausgewertet</span></Ueberzeile>
      <textarea value={wert} onChange={(e) => setze(e.target.value)} disabled={disabled} rows={zeilen} placeholder={platzhalter}
        className="no-drag w-full resize-y rounded-2xl bg-surface px-4 py-3 text-[14px] leading-relaxed text-fg outline-none placeholder:text-faint hairline focus:border-accent/50 disabled:opacity-80" />
    </label>
  )
}

function Ergebnis({ wert, text }: { wert: number; text: string }) {
  return <div className="mt-5"><Rueckmeldung richtig={wert === 1} titel={wert === 1 ? 'Alle Entscheidungen passend' : `${Math.round(wert * 100)} % der Entscheidungen passend`}>{text}</Rueckmeldung></div>
}

function Treffer({ treffer }: { treffer: { label: string; treffer: boolean }[] }) {
  const n = treffer.filter((t) => t.treffer).length
  return (
    <div className="rounded-2xl p-5 hairline">
      <div className="mb-3 flex items-baseline justify-between">
        <Ueberzeile className="text-faint">Schlüsselbegriffe in Ihrem Text</Ueberzeile>
        <span className="num text-[12px] text-muted">{n} / {treffer.length}</span>
      </div>
      <ul className="flex flex-wrap gap-2">
        {treffer.map((t) => (
          <li key={t.label} className={cx('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px]', t.treffer ? 'bg-ok/10 text-ok' : 'text-faint hairline')}>
            {t.treffer ? <Check size={11} /> : <Minus size={11} />}{t.label}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[12px] leading-relaxed text-faint">Nur ein grober Abgleich: Fehlende Begriffe können auch mit anderen Worten richtig beschrieben sein. Vergleichen Sie selbst mit der Musterformulierung.</p>
    </div>
  )
}

function Muster({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <div className="border-l border-accent/60 pl-5">
      <Ueberzeile className="mb-2 text-accent">{titel}</Ueberzeile>
      <p className="font-serif text-[19px] leading-snug text-fg">{children}</p>
    </div>
  )
}

function Auswertung({ fall, punkte, pesrText, zielText, neu }: { fall: PlanungsFall; punkte: Record<string, number>; pesrText: string; zielText: string; neu: () => void }) {
  const teile = [['Probleme', punkte.probleme], ['PESR-Bausteine', punkte.pesr], ['Ressourcen', punkte.ressourcen], ['Ziel', punkte.ziel], ['Maßnahmen', punkte.massnahmen]] as const
  const gesamt = teile.reduce((a, [, v]) => a + v, 0) / teile.length
  return (
    <div>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-10 max-xl:grid-cols-1">
        <ProgressRing value={gesamt} size={132} stroke={6}><span className="num text-[30px] text-fg">{Math.round(gesamt * 100)}</span></ProgressRing>
        <div className="grid grid-cols-5 gap-6 max-2xl:grid-cols-3">
          {teile.map(([l, v]) => (
            <div key={l}>
              <div className="text-[12px] text-muted">{l}</div>
              <div className="num mt-1 text-[24px] text-fg">{Math.round(v * 100)}<span className="text-[13px] text-faint"> %</span></div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-14 max-xl:grid-cols-1">
        <div className="space-y-8">
          <Muster titel="Musterlösung · Pflegeproblem (PESR)">{fall.pesrMuster}</Muster>
          <Muster titel="Musterlösung · Pflegeziel">{fall.zielMuster}</Muster>
          <div>
            <Ueberzeile className="mb-3 text-accent">Musterlösung · geeignete Maßnahmen</Ueberzeile>
            <ul className="space-y-2">
              {fall.massnahmen.filter((m) => m.geeignet).map((m) => <li key={m.text} className="grid grid-cols-[14px_minmax(0,1fr)] gap-3 text-[14px] leading-relaxed text-fg"><span className="mt-[9px] h-[5px] w-[5px] rounded-full bg-accent/80" />{m.text}</li>)}
            </ul>
          </div>
        </div>
        <div className="space-y-8">
          <div className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
            <Ueberzeile className="mb-4 text-faint">Erwartungshorizont</Ueberzeile>
            <ol className="space-y-3">
              {fall.erwartung.map((e, i) => <li key={e} className="grid grid-cols-[24px_minmax(0,1fr)] gap-2 text-[13.5px] leading-relaxed text-fg"><span className="num text-[12px] text-faint">{i + 1}</span>{e}</li>)}
            </ol>
          </div>
          {(pesrText.trim() || zielText.trim()) && (
            <div>
              <Ueberzeile className="mb-3 text-faint">Ihre Formulierungen zum Vergleich</Ueberzeile>
              {pesrText.trim() && <p className="mb-4 whitespace-pre-wrap text-[14px] leading-relaxed text-muted"><span className="text-faint">PESR: </span>{pesrText}</p>}
              {zielText.trim() && <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-muted"><span className="text-faint">Ziel: </span>{zielText}</p>}
              <p className="mt-3 flex items-start gap-2 text-[12px] leading-relaxed text-faint"><Info size={12} className="mt-0.5 shrink-0" />{PLANUNG_HINWEIS}</p>
            </div>
          )}
        </div>
      </div>
      <div className="mt-10 flex gap-3 border-t border-line pt-6">
        <Button variant="ghost" icon={<RotateCcw size={14} />} onClick={neu}>Fall neu bearbeiten</Button>
      </div>
    </div>
  )
}
