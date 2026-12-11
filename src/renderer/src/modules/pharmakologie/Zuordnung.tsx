import { useEffect, useMemo, useState, type DragEvent } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'motion/react'
import { Check, RotateCcw } from 'lucide-react'
import { Button, Segmented, Toggle, cx } from '../../design/ui'
import { logAnswer } from '../../lib/activity'
import { ENDUNGS_BEISPIELE, GRUPPE, GRUPPEN, WIRKSTOFFE, type GruppeId } from '../../content/pharmakologie'
import { EASE, Kopf, Quellen, Rueckmeldung, mische, vereine } from './parts'

type Modus = 'endungen' | 'alle'
interface Karte { name: string; gruppe: GruppeId; ausBibliothek: boolean }

const ENDUNG_RE = /(pril|sartan|olol|prazol|xaban|gatran|dipin|azepam|zolam|parin|gliflozin|floxacin|cillin|terol|tropium(bromid)?)$/i

function pool(modus: Modus): Karte[] {
  const bib = WIRKSTOFFE.map((w) => ({ name: w.name.replace(/ \(.*\)$/, ''), gruppe: w.gruppe, ausBibliothek: true }))
  if (modus === 'alle') return bib
  return [...bib, ...ENDUNGS_BEISPIELE.map((e) => ({ ...e, ausBibliothek: false }))].filter((k) => ENDUNG_RE.test(k.name) && GRUPPE[k.gruppe].endung)
}

function neueRunde(modus: Modus): { karten: Karte[]; gruppen: GruppeId[] } {
  const p = pool(modus)
  const moegliche = mische([...new Set(p.map((k) => k.gruppe))].filter((g) => p.filter((k) => k.gruppe === g).length >= 2))
  const gruppen = moegliche.slice(0, 4)
  const karten = mische(gruppen.flatMap((g) => mische(p.filter((k) => k.gruppe === g)).slice(0, 2)))
  return { karten, gruppen: GRUPPEN.map((g) => g.id).filter((g) => gruppen.includes(g)) }
}

export default function Zuordnung() {
  const [modus, setModus] = useState<Modus>('endungen')
  const [hilfe, setHilfe] = useState(true)
  const [runde, setRunde] = useState(() => neueRunde('endungen'))
  const [zugeordnet, setZugeordnet] = useState<Record<string, GruppeId>>({})
  const [fehler, setFehler] = useState<Record<string, number>>({})
  const [auswahl, setAuswahl] = useState<string | null>(null)
  const [meldung, setMeldung] = useState<{ ok: boolean; text: string } | null>(null)
  const [ueber, setUeber] = useState<GruppeId | null>(null)

  const neu = (m: Modus = modus): void => { setRunde(neueRunde(m)); setZugeordnet({}); setFehler({}); setAuswahl(null); setMeldung(null) }
  const offen = runde.karten.filter((k) => !zugeordnet[k.name])
  const fertig = offen.length === 0
  const ersteVersuche = useMemo(() => runde.karten.filter((k) => !fehler[k.name]).length, [runde, fehler])

  const lege = (name: string, ziel: GruppeId): void => {
    const k = runde.karten.find((x) => x.name === name)
    if (!k || zugeordnet[name]) return
    const ok = k.gruppe === ziel
    // nur der erste Versuch je Karte zählt für die Statistik
    if (!fehler[name]) logAnswer('pharmakologie', `zuordnung:${name}`, ok, 'pharmakologie.zuordnung')
    if (ok) {
      setZugeordnet((z) => ({ ...z, [name]: ziel }))
      setMeldung({ ok: true, text: `${name} gehört zu: ${GRUPPE[ziel].name}.` })
    } else {
      setFehler((f) => ({ ...f, [name]: (f[name] ?? 0) + 1 }))
      const e = GRUPPE[k.gruppe].endung
      setMeldung({ ok: false, text: `${name} gehört nicht zu ${GRUPPE[ziel].name}.${e && hilfe ? ` Tipp: Achte auf die Endung (${e.muster}).` : ''}` })
    }
    setAuswahl(null)
  }

  const onDrop = (e: DragEvent, g: GruppeId): void => { e.preventDefault(); setUeber(null); const n = e.dataTransfer.getData('text/plain'); if (n) lege(n, g) }

  return (
    <>
      <Kopf eyebrow="Pharmakologie · Üben" titel="Wirkstoffzuordnung"
        text="Ziehe jeden Wirkstoff in die passende Gruppe – oder tippe erst den Wirkstoff und dann die Gruppe an. Viele Gruppen verraten sich durch ihre Namensendung."
        rechts={<Segmented value={modus} onChange={(m) => { setModus(m); neu(m) }} options={[{ value: 'endungen', label: 'Typische Endungen' }, { value: 'alle', label: 'Alle Gruppen' }]} />} />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-3 text-[13px] text-muted"><Toggle checked={hilfe} onChange={setHilfe} label="Endungshilfe anzeigen" /> Endungshilfe anzeigen</label>
        <span className="num text-[12px] text-faint">{runde.karten.length - offen.length} / {runde.karten.length} zugeordnet</span>
      </div>

      {/* Karten-Ablage */}
      <div className="min-h-[76px] rounded-[var(--radius-card)] border border-dashed border-line-strong p-4">
        {fertig ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap items-center justify-between gap-4 px-2 py-1">
            <div>
              <div className="font-serif text-[26px] text-fg">Runde geschafft</div>
              <div className="text-[13px] text-muted"><span className="num">{ersteVersuche}</span> von <span className="num">{runde.karten.length}</span> im ersten Versuch richtig</div>
            </div>
            <Button variant="primary" icon={<RotateCcw size={15} />} onClick={() => neu()}>Neue Runde</Button>
          </motion.div>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            <AnimatePresence>
              {offen.map((k) => <Chip key={k.name} karte={k} gewaehlt={auswahl === k.name} fehler={fehler[k.name] ?? 0} onClick={() => setAuswahl(auswahl === k.name ? null : k.name)} />)}
            </AnimatePresence>
          </div>
        )}
      </div>

      <div className="mt-4 h-[74px]">
        <AnimatePresence mode="wait">
          {!meldung && !fertig && <motion.p key="tipp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full items-center px-1 text-[13px] text-faint">{auswahl ? `„${auswahl}“ gewählt – jetzt die passende Gruppe antippen.` : 'Wirkstoff in eine Gruppe ziehen oder antippen und dann die Gruppe wählen.'}</motion.p>}
          {meldung && <motion.div key={meldung.text} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Rueckmeldung ton={meldung.ok ? 'ok' : 'err'} titel={meldung.ok ? 'Richtig' : 'Nicht ganz'}>{meldung.text}</Rueckmeldung></motion.div>}
        </AnimatePresence>
      </div>

      {/* Zielgruppen */}
      <div className="mt-4 grid grid-cols-4 gap-4 max-xl:grid-cols-2">
        {runde.gruppen.map((g) => {
          const gr = GRUPPE[g]
          const drin = runde.karten.filter((k) => zugeordnet[k.name] === g)
          return (
            <div key={g} role="button" tabIndex={0} aria-label={`In ${gr.name} ablegen`}
              onClick={() => auswahl && lege(auswahl, g)} onKeyDown={(e) => { if (auswahl && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); lege(auswahl, g) } }}
              onDragOver={(e) => { e.preventDefault(); setUeber(g) }} onDragLeave={() => setUeber(null)} onDrop={(e) => onDrop(e, g)}
              className={cx('no-drag flex min-h-[230px] flex-col rounded-[var(--radius-card)] bg-surface p-5 transition-colors hairline',
                ueber === g && 'border-accent/60 bg-accent-dim', auswahl && ueber !== g && 'cursor-pointer hover:border-line-strong')}>
              <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-faint">{gr.klasse}</div>
              <div className="mt-1.5 font-serif text-[23px] leading-tight text-fg">{gr.name}</div>
              <AnimatePresence initial={false}>
                {hilfe && gr.endung && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <div className="num pt-2 text-[13px] text-accent">{gr.endung.muster}</div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="mt-auto flex flex-col gap-1.5 pt-5">
                {drin.map((k) => (
                  <motion.div key={k.name} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, ease: EASE }}
                    className="flex items-center gap-2 rounded-lg bg-ok/10 px-3 py-1.5 text-[13px] text-fg">
                    <Check size={13} className="text-ok" /> {k.name}
                  </motion.div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-6 text-[12.5px] leading-relaxed text-faint">Im Modus „Typische Endungen“ kommen neben Wirkstoffen aus der Bibliothek weitere real existierende Wirkstoffe vor, die nur zum Üben der Endungen dienen. Endungen sind eine Lernhilfe – es gibt Ausnahmen (z. B. Salbutamol, Verapamil).</p>

      <Quellen meta={vereine(...GRUPPEN.map((g) => g.meta))} />
    </>
  )
}

function Chip({ karte, gewaehlt, fehler, onClick }: { karte: Karte; gewaehlt: boolean; fehler: number; onClick: () => void }) {
  const ctl = useAnimationControls()
  useEffect(() => { void ctl.start({ opacity: 1, scale: 1, transition: { duration: 0.25 } }) }, [ctl])
  useEffect(() => { if (fehler > 0) void ctl.start({ x: [0, -6, 6, -4, 4, 0], transition: { duration: 0.4 } }) }, [fehler, ctl])
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={ctl} exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}>
      <button draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', karte.name); e.dataTransfer.effectAllowed = 'move' }}
        onClick={onClick} aria-pressed={gewaehlt}
        className={cx('no-drag cursor-grab rounded-full px-4 py-2 text-[14px] transition-colors hairline active:cursor-grabbing',
          gewaehlt ? 'border-fg/50 bg-fg text-ink' : 'bg-raised text-fg hover:border-line-strong', fehler > 0 && !gewaehlt && 'border-err/40')}>
        {karte.name}
      </button>
    </motion.div>
  )
}
