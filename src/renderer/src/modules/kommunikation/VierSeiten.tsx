import { useEffect, useMemo, useState, type DragEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Ear, RotateCcw } from 'lucide-react'
import { Button, Segmented, cx } from '../../design/ui'
import { AUSSAGEN, SEITEN, VIER_SEITEN_META, type Aussage, type Seite } from '../../content/kommunikation'
import { EASE, FiktivMarke, Kopf, Quellen, Rueckmeldung, Schritte, antworte, mische } from './parts'
import { useFortschritt } from './store'

type Modus = 'zerlegen' | 'zuordnen' | 'ohren'
const IDS: Seite[] = ['sach', 'selbst', 'beziehung', 'appell']
const label = (s: Seite): string => SEITEN.find((x) => x.id === s)!.label
const ohr = (s: Seite): string => SEITEN.find((x) => x.id === s)!.ohr

export default function VierSeiten({ zurueck }: { zurueck: () => void }) {
  const [modus, setModus] = useState<Modus>('zerlegen')
  const [i, setI] = useState(0)
  const a = AUSSAGEN[i]
  const erledigt = useFortschritt((s) => s.erledigt)
  const done = new Set([...(erledigt['vier-seiten'] ?? []), ...(erledigt['vier-ohren'] ?? []).map((x) => x.split('.')[0])])

  return (
    <>
      <Kopf zurueck={zurueck} eyebrow="Schulz von Thun · Kommunikationsquadrat" titel="Vier Seiten einer Nachricht"
        text="Jede Aussage enthält vier Botschaften zugleich – und wer zuhört, kann sie mit vier verschiedenen Ohren aufnehmen. Zerlegen Sie Aussagen aus dem Pflegealltag, ordnen Sie Teilbotschaften zu und erkennen Sie, mit welchem Ohr gehört wird."
        rechts={<Segmented value={modus} onChange={setModus} options={[{ value: 'zerlegen', label: 'Zerlegen' }, { value: 'zuordnen', label: 'Zuordnen' }, { value: 'ohren', label: 'Vier Ohren' }]} />} />

      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <span className="num text-[12px] text-muted">{String(i + 1).padStart(2, '0')} / {AUSSAGEN.length}</span>
          <Schritte n={AUSSAGEN.length} i={i} erledigt={(k) => done.has(AUSSAGEN[k].id)} />
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" icon={<ArrowLeft size={14} />} disabled={i === 0} onClick={() => setI(i - 1)}>Vorherige</Button>
          <Button size="sm" variant="ghost" disabled={i === AUSSAGEN.length - 1} onClick={() => setI(i + 1)}>Nächste <ArrowRight size={14} /></Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={`${modus}-${a.id}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
          {modus === 'zerlegen' && <Zerlegen a={a} />}
          {modus === 'zuordnen' && <Zuordnen a={a} weiter={i < AUSSAGEN.length - 1 ? () => setI(i + 1) : undefined} />}
          {modus === 'ohren' && <Ohren a={a} weiter={i < AUSSAGEN.length - 1 ? () => setI(i + 1) : undefined} />}
        </motion.div>
      </AnimatePresence>

      <Quellen meta={VIER_SEITEN_META} fiktiv />
    </>
  )
}

/* ---------------- Bühne: Quadrat mit vier Zonen ---------------- */

function Kontext({ a, children }: { a: Aussage; children?: ReactNode }) {
  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center gap-3 text-[12px] text-muted">
          <span className="text-fg">{a.sender}</span><ArrowRight size={12} className="text-faint" /><span>{a.empfaenger}</span>
        </div>
        <p className="text-[14px] leading-relaxed text-muted">{a.kontext}</p>
        <div className="mt-2"><FiktivMarke /></div>
      </div>
      {children}
    </div>
  )
}

function Buehne({ a, aktiv, zone, onZone, modusOhr }: {
  a: Aussage
  aktiv: Partial<Record<Seite, 'an' | 'ok' | 'falsch'>>
  zone: (s: Seite) => ReactNode
  onZone?: (s: Seite) => void
  modusOhr?: boolean
}) {
  // Quadrat: oben Sachinhalt, links Selbstoffenbarung, unten Beziehung, rechts Appell
  const P = 12, L = 268
  const seiten: Record<Seite, [number, number, number, number]> = {
    sach: [P, P, P + L, P], appell: [P + L, P, P + L, P + L], beziehung: [P + L, P + L, P, P + L], selbst: [P, P + L, P, P]
  }
  const farbe = (s: Seite): string => aktiv[s] === 'ok' ? 'var(--color-ok)' : aktiv[s] === 'falsch' ? 'var(--color-warn)' : aktiv[s] === 'an' ? 'var(--color-accent)' : 'var(--color-line-strong)'
  const Z = (s: Seite, className?: string) => (
    <Zone s={s} aktiv={aktiv[s]} onClick={onZone ? () => onZone(s) : undefined} titel={modusOhr ? ohr(s) : label(s)} className={className}>{zone(s)}</Zone>
  )
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_292px_minmax(0,1fr)] grid-rows-[auto_292px_auto] gap-x-6 gap-y-5">
      <div />
      {Z('sach', 'items-center text-center')}
      <div />
      {Z('selbst', 'items-end justify-center text-right')}
      <div className="relative">
        <svg viewBox="0 0 292 292" className="absolute inset-0 h-full w-full overflow-visible">
          {IDS.map((s, k) => {
            const [x1, y1, x2, y2] = seiten[s]
            return (
              <motion.line key={s} x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1, stroke: farbe(s), strokeWidth: aktiv[s] ? 2.5 : 1.25 }}
                transition={{ pathLength: { duration: 0.7, delay: 0.08 * k, ease: EASE }, default: { duration: 0.35 } }} />
            )
          })}
          {IDS.map((s) => {
            const [x1, y1, x2, y2] = seiten[s]
            return <motion.circle key={s} cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r={3} animate={{ fill: farbe(s), opacity: aktiv[s] ? 1 : 0.6 }} />
          })}
        </svg>
        <div className="absolute inset-[34px] grid place-items-center text-center">
          <div>
            <div className="mb-3 text-[10.5px] uppercase tracking-[0.2em] text-faint">{modusOhr ? 'gehört' : 'gesagt'}</div>
            <p className="font-serif text-[27px] italic leading-[1.15] text-fg">„{a.text}“</p>
          </div>
        </div>
      </div>
      {Z('appell', 'items-start justify-center text-left')}
      <div />
      {Z('beziehung', 'items-center text-center')}
      <div />
    </div>
  )
}

function Zone({ s, titel, aktiv, onClick, children, className }: { s: Seite; titel: string; aktiv?: 'an' | 'ok' | 'falsch'; onClick?: () => void; children: ReactNode; className?: string }) {
  const [ueber, setUeber] = useState(false)
  const drop = onClick ? {
    onDragOver: (e: DragEvent) => { e.preventDefault(); setUeber(true) },
    onDragLeave: () => setUeber(false),
    onDrop: (e: DragEvent) => { e.preventDefault(); setUeber(false); const id = e.dataTransfer.getData('text/plain'); window.dispatchEvent(new CustomEvent('ks-drop', { detail: { zone: s, chip: id } })) }
  } : {}
  return (
    <div {...drop} onClick={onClick} role={onClick ? 'button' : undefined} data-zone={s}
      className={cx('flex min-h-[92px] flex-col gap-2 rounded-2xl p-4 transition-colors', onClick && 'no-drag cursor-pointer hover:bg-raised/60', ueber && 'bg-accent-dim', className)}>
      <span className={cx('text-[11px] font-medium uppercase tracking-[0.16em]', aktiv === 'an' ? 'text-accent' : aktiv === 'ok' ? 'text-ok' : aktiv === 'falsch' ? 'text-warn' : 'text-muted')}>{titel}</span>
      {children}
    </div>
  )
}

/* ---------------- Modus 1: Zerlegen ---------------- */

function Zerlegen({ a }: { a: Aussage }) {
  const [offen, setOffen] = useState<Seite[]>([])
  const [ohrenSicht, setOhrenSicht] = useState(false)
  // Seiten nacheinander aufdecken (dezente Animation)
  const alle = offen.length === 4
  const quelle = ohrenSicht ? a.ohren : a.seiten
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-14 max-xl:grid-cols-1">
      <Buehne a={a} modusOhr={ohrenSicht} aktiv={Object.fromEntries(offen.map((s) => [s, 'an']))}
        onZone={(s) => setOffen((o) => (o.includes(s) ? o : [...o, s]))}
        zone={(s) => (
          <AnimatePresence mode="wait">
            {offen.includes(s)
              ? <motion.p key={`${s}-${ohrenSicht}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="text-[14px] leading-snug text-fg">{quelle[s]}</motion.p>
              : <motion.span key="zu" className="text-[12.5px] text-faint">{SEITEN.find((x) => x.id === s)!.frage}</motion.span>}
          </AnimatePresence>
        )} />
      <Kontext a={a}>
        <p className="text-[13.5px] leading-relaxed text-muted">
          {ohrenSicht
            ? 'Empfängerseite: So könnte die Pflegekraft die Aussage mit jedem Ohr hören. Welches Ohr dominiert, prägt die Reaktion.'
            : 'Klicken Sie auf eine Seite des Quadrats, um die Teilbotschaft aufzudecken. Die Deutung ist eine mögliche – nicht die einzig richtige.'}
        </p>
        <div className="flex flex-wrap gap-2">
          {!alle && <Button size="sm" onClick={() => setOffen(IDS)}>Alle aufdecken</Button>}
          {alle && <Button size="sm" icon={<Ear size={14} />} onClick={() => setOhrenSicht(!ohrenSicht)}>{ohrenSicht ? 'Senderseite zeigen' : 'Empfängerseite: vier Ohren'}</Button>}
          {offen.length > 0 && <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={() => { setOffen([]); setOhrenSicht(false) }}>Zurücksetzen</Button>}
        </div>
        <dl className="space-y-3 border-t border-line pt-5">
          {SEITEN.map((s) => (
            <div key={s.id} className="grid grid-cols-[130px_1fr] gap-3 text-[12.5px]">
              <dt className="text-fg">{ohrenSicht ? s.ohr : s.label}</dt><dd className="text-muted">{s.kurz}</dd>
            </div>
          ))}
        </dl>
      </Kontext>
    </div>
  )
}

/* ---------------- Modus 2: Zuordnen (Drag & Drop oder Klick) ---------------- */

function Zuordnen({ a, weiter }: { a: Aussage; weiter?: () => void }) {
  const chips = useMemo(() => mische(IDS, a.id), [a.id])
  const [platz, setPlatz] = useState<Partial<Record<Seite, Seite>>>({})
  const [wahl, setWahl] = useState<Seite | null>(null)
  const [geprueft, setGeprueft] = useState(false)
  const frei = chips.filter((c) => !Object.values(platz).includes(c))

  const lege = (zone: Seite, chip: Seite): void => {
    if (geprueft) return
    setPlatz((p) => {
      const n = { ...p }
      for (const z of IDS) if (n[z] === chip) delete n[z]
      n[zone] = chip
      return n
    })
    setWahl(null)
  }
  useEffect(() => {
    const h = (e: Event): void => { const d = (e as CustomEvent<{ zone: Seite; chip: string }>).detail; if (IDS.includes(d.chip as Seite)) lege(d.zone, d.chip as Seite) }
    window.addEventListener('ks-drop', h)
    return () => window.removeEventListener('ks-drop', h)
  })

  const richtig = IDS.filter((z) => platz[z] === z).length
  const pruefen = (): void => { setGeprueft(true); antworte('vier-seiten', a.id, richtig === 4) }
  const zuruecksetzen = (): void => { setPlatz({}); setGeprueft(false); setWahl(null) }

  const chip = (c: Seite) => (
    <motion.div layoutId={`chip-${a.id}-${c}`} className="w-full">
    <button draggable={!geprueft}
      onDragStart={(e) => e.dataTransfer.setData('text/plain', c)}
      onClick={(e) => { e.stopPropagation(); if (!geprueft) setWahl(wahl === c ? null : c) }}
      className={cx('no-drag w-full cursor-grab rounded-xl bg-raised px-3.5 py-2.5 text-left text-[13.5px] leading-snug text-fg hairline active:cursor-grabbing',
        wahl === c && 'ring-2 ring-accent/60')}>
      {a.seiten[c]}
    </button>
    </motion.div>
  )

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-14 max-xl:grid-cols-1">
      <Buehne a={a}
        aktiv={Object.fromEntries(IDS.filter((z) => platz[z]).map((z) => [z, geprueft ? (platz[z] === z ? 'ok' : 'falsch') : 'an']))}
        onZone={(z) => { if (wahl) lege(z, wahl) }}
        zone={(z) => (
          <>
            {platz[z] ? chip(platz[z]!) : <span className="rounded-xl border border-dashed border-line-strong px-3.5 py-2.5 text-[12px] text-faint">{wahl ? 'hier ablegen' : 'Teilbotschaft hierher ziehen'}</span>}
            {geprueft && platz[z] !== z && <span className="text-[12px] text-muted">Passend: {a.seiten[z]}</span>}
          </>
        )} />
      <Kontext a={a}>
        <p className="text-[13.5px] leading-relaxed text-muted">Ziehen Sie jede Teilbotschaft auf die passende Seite – oder wählen Sie sie aus und klicken Sie dann auf die Seite.</p>
        <div className="space-y-2">
          <AnimatePresence>{frei.map((c) => <div key={c}>{chip(c)}</div>)}</AnimatePresence>
        </div>
        {!geprueft && <Button variant="primary" disabled={frei.length > 0} onClick={pruefen}>Prüfen</Button>}
        {geprueft && (
          <>
            <Rueckmeldung richtig={richtig === 4} titel={richtig === 4 ? 'Alle vier Seiten richtig erkannt' : `${richtig} von 4 richtig`}>
              {richtig === 4 ? 'Sie haben die Botschaften sauber getrennt.' : 'Tipp: Selbstoffenbarung spricht über die sprechende Person („ich“), Beziehung über das Verhältnis („du/wir“), Appell will etwas bewirken.'}
            </Rueckmeldung>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={zuruecksetzen}>Noch einmal</Button>
              {weiter && <Button size="sm" variant="primary" onClick={weiter}>Nächste Aussage <ArrowRight size={14} /></Button>}
            </div>
          </>
        )}
      </Kontext>
    </div>
  )
}

/* ---------------- Modus 3: Vier Ohren ---------------- */

function Ohren({ a, weiter }: { a: Aussage; weiter?: () => void }) {
  const folge = useMemo(() => mische(IDS, a.id + 'ohr'), [a.id])
  const [k, setK] = useState(0)
  const [antwort, setAntwort] = useState<Seite | null>(null)
  const [treffer, setTreffer] = useState(0)
  const ziel = folge[k]
  const fertig = k >= 4

  const waehle = (s: Seite): void => {
    if (antwort || fertig) return
    setAntwort(s)
    if (s === ziel) setTreffer((t) => t + 1)
    antworte('vier-ohren', `${a.id}.${ziel}`, s === ziel)
  }
  const naechste = (): void => { setAntwort(null); setK(k + 1) }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-14 max-xl:grid-cols-1">
      <Buehne a={a} modusOhr onZone={waehle}
        aktiv={antwort ? { [ziel]: 'ok', ...(antwort !== ziel ? { [antwort]: 'falsch' } : {}) } : {}}
        zone={(s) => <span className="text-[12.5px] text-faint">{SEITEN.find((x) => x.id === s)!.frage}</span>} />
      <Kontext a={a}>
        {!fertig ? (
          <>
            <div>
              <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-muted">{a.empfaenger} hört · {k + 1} / 4</div>
              <AnimatePresence mode="wait">
                <motion.p key={k} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-serif text-[22px] leading-snug text-fg">„{a.ohren[ziel]}“</motion.p>
              </AnimatePresence>
              <p className="mt-3 text-[13px] text-muted">Mit welchem Ohr wird hier gehört? Klicken Sie auf die passende Seite.</p>
            </div>
            {antwort && (
              <>
                <Rueckmeldung richtig={antwort === ziel} titel={antwort === ziel ? `Richtig – ${ohr(ziel)}` : `Hier hört das ${ohr(ziel)}`}>
                  {SEITEN.find((x) => x.id === ziel)!.kurz}.{ziel === 'beziehung' && ' Wer vorwiegend mit dem Beziehungs-Ohr hört, fühlt sich schnell angegriffen.'}
                  {ziel === 'appell' && ' Ein überempfindliches Appell-Ohr will es allen recht machen.'}
                </Rueckmeldung>
                <Button size="sm" variant="primary" onClick={naechste}>{k < 3 ? 'Nächstes Ohr' : 'Auswertung'} <ArrowRight size={14} /></Button>
              </>
            )}
          </>
        ) : (
          <>
            <Rueckmeldung richtig={treffer >= 3} titel={`${treffer} von 4 Ohren erkannt`}>
              Professionell zuhören heißt, alle vier Ohren bewusst zu nutzen – besonders das Selbstoffenbarungs-Ohr: Was teilt mir die Person über sich mit?
            </Rueckmeldung>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={() => { setK(0); setAntwort(null); setTreffer(0) }}>Noch einmal</Button>
              {weiter && <Button size="sm" variant="primary" onClick={weiter}>Nächste Aussage <ArrowRight size={14} /></Button>}
            </div>
          </>
        )}
      </Kontext>
    </div>
  )
}
