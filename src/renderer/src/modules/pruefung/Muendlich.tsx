// Mündliche Prüfung: Fallvorstellung, Vorbereitung, Leitfragen, Selbstbewertung anhand des Erwartungshorizonts.
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Eye, Info, Mic } from 'lucide-react'
import { Button, Panel, ProgressRing } from '../../design/ui'
import { useSettings } from '../../lib/settings'
import { FIKTIV_HINWEIS, KBS, MUENDLICHE_FAELLE, ROEMISCH, bewerteFreitext, noteAusProzent, type Kb, type MuendlicherFall } from '../../content/pruefung'
import { EASE, Erwartungshorizont, KbBalken, KbMarken, Kopf, NachOben, OperatorMarke, OptionalerTimer, Quellen, Ueberzeile, Zurueck, punkteAus } from './parts'
import { neueId, protokolliere, usePruefung } from './store'

export default function Muendlich({ startId, zurueck }: { startId?: string; zurueck: () => void }) {
  const [fall, setFall] = useState<MuendlicherFall | null>(() => MUENDLICHE_FAELLE.find((f) => f.id === startId) ?? null)
  if (fall) return <Fall key={fall.id} fall={fall} zurueck={() => setFall(null)} />
  return (
    <>
      <NachOben />
      <Kopf zurueck={zurueck} eyebrow="Mündliche Prüfung · § 15 PflAPrV" titel="Fallvorstellung und Prüfungsgespräch"
        text="Der mündliche Teil prüft die Kompetenzbereiche III, IV und V anhand einer Fallsituation – 30 bis 45 Minuten je Person nach einer Vorbereitungszeit. Bereite dich vor, beantworte die Leitfragen laut oder in Stichpunkten und bewerte dich anschließend selbst anhand des Erwartungshorizonts." />
      <div className="grid grid-cols-3 gap-4 max-xl:grid-cols-1">
        {MUENDLICHE_FAELLE.map((f, i) => (
          <button key={f.id} onClick={() => setFall(f)} className="no-drag group rounded-[var(--radius-card)] bg-surface p-7 text-left transition-colors hairline hover:border-line-strong">
            <span className="num text-[12px] text-faint">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-4 font-serif text-[28px] leading-tight text-fg">{f.titel}</h3>
            <div className="mt-1.5 text-[12.5px] text-muted">{f.setting}</div>
            <p className="mt-5 line-clamp-3 text-[13px] leading-relaxed text-muted">{f.fall[0]}</p>
            <div className="mt-6 flex items-center gap-3 text-[12px] text-faint">
              <span>{f.leitfragen.length} Leitfragen</span><span>·</span><span className="num">{f.vorbereitung}′ Vorbereitung</span><span>·</span><span className="num">{f.dauer}′ Gespräch</span>
            </div>
          </button>
        ))}
      </div>
      <p className="mt-6 flex items-center gap-2 text-[12px] text-faint"><Info size={12} /> {FIKTIV_HINWEIS}</p>
    </>
  )
}

function Fall({ fall, zurueck }: { fall: MuendlicherFall; zurueck: () => void }) {
  const toleranz = useSettings((s) => s.spellingTolerance)
  const speichern = usePruefung((s) => s.speichern)
  const [schritt, setSchritt] = useState(-1) // -1 = Vorbereitung, n = Leitfrage, length = Ergebnis
  const [notizen, setNotizen] = useState<Record<string, string>>({})
  const [aufgedeckt, setAufgedeckt] = useState<Record<string, boolean>>({})
  const [erfuellt, setErfuellt] = useState<Record<string, Record<string, boolean>>>({})
  const [start] = useState(() => Date.now())
  const id = useRef(neueId())

  const aufdecken = (lid: string): void => {
    const l = fall.leitfragen.find((x) => x.id === lid)!
    const auto = bewerteFreitext(notizen[lid] ?? '', l.erwartung, toleranz)
    setErfuellt((e) => ({ ...e, [lid]: Object.fromEntries(auto.aspekte.map((a) => [a.id, a.treffer])) }))
    setAufgedeckt((x) => ({ ...x, [lid]: true }))
  }
  const toggle = (lid: string, a: string): void => setErfuellt((e) => ({ ...e, [lid]: { ...e[lid], [a]: !e[lid]?.[a] } }))

  const fertig = schritt >= fall.leitfragen.length
  const punkte = fall.leitfragen.map((l) => punkteAus(l.erwartung, erfuellt[l.id] ?? {}))
  const maxe = fall.leitfragen.map((l) => l.erwartung.reduce((s, a) => s + a.punkte, 0))
  const summe = punkte.reduce((s, p) => s + p, 0)
  const max = maxe.reduce((s, p) => s + p, 0)
  const kb: Partial<Record<Kb, { punkte: number; max: number }>> = {}
  fall.leitfragen.forEach((l, i) => l.kb.forEach((k) => { const b = (kb[k] ??= { punkte: 0, max: 0 }); b.punkte += punkte[i]; b.max += maxe[i] }))

  useEffect(() => {
    if (!fertig) return
    speichern({ id: id.current, datum: new Date().toISOString(), art: 'muendlich', titel: `Mündlich: ${fall.titel}`, anzahl: fall.leitfragen.length, punkte: summe, max, dauer: Math.round((Date.now() - start) / 1000), kb, selbstbewertet: true })
  }, [fertig, summe]) // eslint-disable-line react-hooks/exhaustive-deps
  const geloggt = useRef(false)
  useEffect(() => {
    if (!fertig || geloggt.current) return
    geloggt.current = true
    fall.leitfragen.forEach((l, i) => protokolliere(`muendlich:${l.id}`, l.kb[0], punkte[i], maxe[i]))
  }, [fertig]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="mx-auto max-w-[900px]">
      <NachOben />
      <div className="mb-10 flex items-center justify-between">
        <Zurueck onClick={zurueck} label="Alle mündlichen Fälle" />
        {schritt === -1 ? <OptionalerTimer minuten={fall.vorbereitung} label="Vorbereitungszeit" /> : !fertig ? <OptionalerTimer minuten={fall.dauer} label="Prüfungsgespräch" /> : null}
      </div>

      <Ueberzeile className="mb-3">Mündliche Prüfung · {fall.setting}</Ueberzeile>
      <h1 className="font-serif text-[44px] leading-[1.05] text-fg">{fall.titel}</h1>

      <AnimatePresence mode="wait">
        <motion.div key={schritt} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: EASE }} className="mt-10">
          {schritt === -1 && (
            <>
              <div className="rounded-2xl bg-surface p-7 hairline">
                <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-faint">Fallsituation</div>
                <div className="space-y-3">{fall.fall.map((p, i) => <p key={i} className="text-[15.5px] leading-relaxed text-fg/90">{p}</p>)}</div>
              </div>
              <div className="mt-8">
                <Ueberzeile className="mb-3">Leitfragen des Prüfungsgesprächs</Ueberzeile>
                <ol className="space-y-3">
                  {fall.leitfragen.map((l, i) => (
                    <li key={l.id} className="flex gap-4">
                      <span className="num mt-0.5 text-[12px] text-faint">{i + 1}</span>
                      <div><div className="mb-1.5 flex gap-2"><OperatorMarke id={l.operator} /><KbMarken kbs={l.kb} /></div><p className="text-[14.5px] leading-snug text-fg">{l.frage}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-10 flex justify-end"><Button variant="primary" icon={<Mic size={15} />} onClick={() => setSchritt(0)}>Prüfungsgespräch beginnen</Button></div>
            </>
          )}

          {schritt >= 0 && !fertig && (() => {
            const l = fall.leitfragen[schritt]
            return (
              <>
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="num text-[12px] text-faint">Leitfrage {schritt + 1} / {fall.leitfragen.length}</span>
                  <OperatorMarke id={l.operator} gross /><KbMarken kbs={l.kb} />
                </div>
                <h2 className="font-serif text-[32px] leading-[1.18] text-fg">{l.frage}</h2>
                <p className="mt-3 text-[12.5px] text-faint">Antworte laut wie im Prüfungsgespräch und halte deine Kernaussagen in Stichpunkten fest.</p>
                <textarea autoFocus value={notizen[l.id] ?? ''} onChange={(e) => setNotizen({ ...notizen, [l.id]: e.target.value })} disabled={aufgedeckt[l.id]} spellCheck lang="de"
                  placeholder="Stichpunkte deiner Antwort …"
                  className="no-drag mt-6 min-h-[200px] w-full resize-y rounded-2xl bg-surface p-5 text-[15px] leading-relaxed text-fg outline-none placeholder:text-faint hairline focus:border-line-strong disabled:opacity-70" />
                {!aufgedeckt[l.id]
                  ? <div className="mt-6 flex justify-end"><Button variant="subtle" icon={<Eye size={15} />} onClick={() => aufdecken(l.id)}>Erwartungshorizont aufdecken</Button></div>
                  : <div className="mt-8">
                      <p className="mb-4 text-[12.5px] leading-relaxed text-muted">Selbstbewertung: Hake ab, welche Aspekte du im Gespräch genannt hast – auch wenn sie in deinen Stichpunkten fehlen.</p>
                      <Erwartungshorizont aspekte={l.erwartung} erfuellt={erfuellt[l.id] ?? {}} onToggle={(a) => toggle(l.id, a)} muster={l.muster} hinweis={false} />
                      <div className="mt-8 flex justify-end"><Button variant="primary" onClick={() => setSchritt(schritt + 1)}>{schritt === fall.leitfragen.length - 1 ? 'Ergebnis anzeigen' : 'Nächste Leitfrage'} <ArrowRight size={15} /></Button></div>
                    </div>}
              </>
            )
          })()}

          {fertig && (
            <div className="grid grid-cols-12 gap-4">
              <Panel className="col-span-5 max-xl:col-span-12" title="Selbstbewertung">
                <div className="flex items-center gap-6">
                  <ProgressRing value={max ? summe / max : 0} size={88} stroke={5}><span className="num text-[15px] text-fg">{max ? Math.round((summe / max) * 100) : 0} %</span></ProgressRing>
                  <div>
                    <div className="num text-[26px] text-fg">{summe} / {max}</div>
                    <div className="text-[12.5px] text-muted">Punkte · {noteAusProzent(max ? (summe / max) * 100 : 0).label} (Orientierung)</div>
                  </div>
                </div>
                <p className="mt-6 text-[12px] leading-relaxed text-faint">Im echten mündlichen Teil bewerten zwei Fachprüfende Inhalt, Argumentation und Gesprächsführung. Die Selbstbewertung zeigt, welche Inhalte du sicher abrufen kannst.</p>
              </Panel>
              <Panel className="col-span-7 max-xl:col-span-12" title="Kompetenzbereiche">
                <div className="space-y-5">{KBS.filter((k) => kb[k]).map((k) => <KbBalken key={k} kb={k} punkte={kb[k]!.punkte} max={kb[k]!.max} />)}</div>
                <ul className="mt-6 space-y-2">
                  {fall.leitfragen.map((l, i) => (
                    <li key={l.id} className="flex items-baseline gap-3 text-[12.5px]">
                      <span className="num text-faint">{i + 1}</span><span className="flex-1 text-muted">{l.frage}</span><span className="num text-fg">{punkte[i]}/{maxe[i]}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[12px] text-faint">Kompetenzbereiche im mündlichen Teil: {([3, 4, 5] as Kb[]).map((k) => ROEMISCH[k]).join(', ')}</p>
              </Panel>
              <div className="col-span-12 mt-2 flex justify-end gap-3">
                <Button variant="ghost" onClick={zurueck}>Anderen Fall wählen</Button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <Quellen meta={fall.meta} hinweise={[FIKTIV_HINWEIS]} />
    </div>
  )
}
