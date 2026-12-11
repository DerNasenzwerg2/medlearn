import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Activity, ChevronDown, GraduationCap, RotateCcw } from 'lucide-react'
import { Bar, Button, Pill, cx } from '../../../design/ui'
import {
  DIMENSIONEN, EINSTUFUNG_LABEL, tPlus, uhrzeitPlus,
  type EndeKnoten, type Ergebnis, type Eintrag, type Fall, type Lauf
} from '../../../content/notfall/faelle'
import { BefundTabelle } from './EkgBefund'
import { EASE, Quellen, Ueberzeile, ton } from './parts'

const ACHSEN = [...DIMENSIONEN.map((d) => ({ label: d.label, kurz: d.kurz })), { label: 'EKG-Befundung', kurz: 'Frequenz, Rhythmus, P, QRS, Diagnose' }]

export function Debriefing({ fall, knoten, lauf, erg, neu, zurueck }: { fall: Fall; knoten: EndeKnoten; lauf: Lauf; erg: Ergebnis; neu: () => void; zurueck: () => void }) {
  const e = knoten.ende
  const werte = [...erg.dimensionen, erg.ekg]
  const ekgEintraege = lauf.verlauf.filter((x) => x.ekg)
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.3 }} className="mt-16 border-t border-line pt-12">
      <div className="mb-2 flex items-center gap-3">
        <span className={cx('h-2 w-2 rounded-full', e.ton === 'gut' ? 'bg-ok' : e.ton === 'neutral' ? 'bg-muted' : 'bg-warn')} />
        <Ueberzeile>Debriefing · {uhrzeitPlus(fall.uhrzeit, lauf.minute)} · {tPlus(lauf.minute)}</Ueberzeile>
      </div>
      <h2 className="font-serif text-[40px] leading-tight text-fg">{e.titel}</h2>
      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{e.text}</p>
      {ekgEintraege.some((x) => !x.ekg?.pruefung.korrekt) && (
        <p className="mt-5 max-w-3xl rounded-2xl border border-warn/30 bg-warn/[0.06] px-5 py-4 text-[13.5px] leading-relaxed text-fg/90">
          <span className="text-warn">EKG fehlbefundet. </span>Der Rhythmus wurde nicht richtig erkannt – im Verlauf hat das Zeit gekostet und den Zustand verschlechtert. Die Zeitleiste unten zeigt, an welcher Stelle.
        </p>
      )}

      <div className="mt-12 grid grid-cols-[400px_minmax(0,1fr)] items-center gap-12 max-2xl:grid-cols-1">
        <Radar werte={werte} />
        <div>
          <div className="mb-6 flex flex-wrap items-baseline gap-x-8 gap-y-2">
            <span><span className="num text-[38px] font-medium tracking-tight text-fg">{Math.round(erg.gesamt * 100)}</span><span className="ml-1.5 text-[13px] text-muted">% gesamt</span></span>
            <span className="text-[13px] text-muted"><span className="num text-fg">{erg.geeignet}</span> von <span className="num text-fg">{erg.entscheidungen}</span> Entscheidungen geeignet</span>
            <span className="text-[13px] text-muted">Dauer <span className="num text-fg">{tPlus(lauf.minute).slice(2)}</span> min</span>
          </div>
          <dl className="space-y-3.5">
            {ACHSEN.map((d, i) => (
              <div key={d.label} className="grid grid-cols-[190px_minmax(0,1fr)_44px] items-center gap-4">
                <dt><span className="block text-[13px] text-fg">{d.label}</span><span className="block text-[11.5px] text-faint">{d.kurz}</span></dt>
                <dd><Bar value={werte[i]} /></dd>
                <dd className="num text-right text-[12px] text-muted">{Math.round(werte[i] * 100)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {ekgEintraege.length > 0 && (
        <>
          <h3 className="mb-5 mt-16 flex items-center gap-2 text-[13px] font-medium tracking-wide text-muted"><Activity size={14} /> Ihre EKG-Befunde</h3>
          <div className="grid grid-cols-2 gap-6 max-2xl:grid-cols-1">
            {ekgEintraege.map((x, i) => {
              const n = fall.knoten[x.knotenId]
              if (n.typ !== 'ekg' || !x.ekg) return null
              return (
                <div key={i} className="rounded-2xl p-5 hairline">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="num text-[11.5px] text-faint">{uhrzeitPlus(fall.uhrzeit, x.minute)}</span>
                    <span className="text-[13px] text-fg">{n.phase}</span>
                    <Pill tone={x.ekg.pruefung.korrekt ? 'ok' : 'warn'}>{x.ekg.pruefung.korrekt ? 'Rhythmus erkannt' : 'Rhythmus verkannt'}</Pill>
                  </div>
                  <BefundTabelle aufgabe={n.ekg} antwort={x.ekg.antwort} pruefung={x.ekg.pruefung} />
                  <p className="mt-4 text-[13px] leading-relaxed text-muted">{n.ekg.befund}</p>
                </div>
              )
            })}
          </div>
        </>
      )}

      <h3 className="mb-6 mt-16 text-[13px] font-medium tracking-wide text-muted">Verlauf mit Begründungen</h3>
      <ol className="relative space-y-4 border-l border-line pl-8">
        {lauf.verlauf.map((x, i) => <Schritt key={i} fall={fall} eintrag={x} />)}
        <li className="relative">
          <span className={cx('absolute -left-[36.5px] top-1.5 h-2 w-2 rounded-full ring-4 ring-ink', e.ton === 'gut' ? 'bg-ok' : e.ton === 'neutral' ? 'bg-muted' : 'bg-warn')} />
          <div className="flex items-baseline gap-3"><span className="num text-[12px] text-muted">{uhrzeitPlus(fall.uhrzeit, lauf.minute)}</span><span className="text-[13.5px] text-fg">{e.titel}</span></div>
          {knoten.situation.map((t, j) => <p key={j} className="mt-1 text-[13px] leading-relaxed text-muted">{t}</p>)}
        </li>
      </ol>

      <h3 className="mb-5 mt-16 flex items-center gap-2 text-[13px] font-medium tracking-wide text-muted"><GraduationCap size={14} /> Lernhinweise</h3>
      <ul className="grid grid-cols-2 gap-x-10 gap-y-3 max-xl:grid-cols-1">
        {fall.lernhinweise.map((h) => (
          <li key={h} className="flex gap-3 text-[14px] leading-relaxed text-fg/90"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{h}</li>
        ))}
      </ul>

      <div className="mt-12 flex gap-3">
        <Button variant="primary" icon={<RotateCcw size={14} />} onClick={neu}>Fall neu beginnen</Button>
        <Button onClick={zurueck}>Anderer Fall</Button>
      </div>
      <p className="mt-6 max-w-2xl text-[12px] leading-relaxed text-faint">Die Punktwerte sind eine didaktische Rückmeldung zu diesem fiktiven Fall, keine Leistungsbewertung. Vitalwerte und Zeitangaben sind vereinfacht simuliert.</p>
      <Quellen meta={fall.meta} offen />
    </motion.section>
  )
}

function Schritt({ fall, eintrag }: { fall: Fall; eintrag: Eintrag }) {
  const [alt, setAlt] = useState(false)
  const n = fall.knoten[eintrag.knotenId]
  const zeit = uhrzeitPlus(fall.uhrzeit, eintrag.minute)
  if (eintrag.ekg && n.typ === 'ekg') {
    const ok = eintrag.ekg.pruefung.korrekt
    return (
      <li className="relative">
        <span className={cx('absolute -left-[36.5px] top-1.5 h-2 w-2 rounded-full ring-4 ring-ink', ok ? 'bg-ok' : 'bg-warn')} />
        <div className="flex flex-wrap items-baseline gap-3"><span className="num text-[12px] text-muted">{zeit}</span><span className="text-[13.5px] text-fg">{n.phase}</span>
          <Pill tone={ok ? 'ok' : 'warn'}>{ok ? 'richtig befundet' : 'fehlbefundet'}</Pill></div>
        {!ok && <p className="mt-1 text-[13px] leading-relaxed text-muted">{n.ekg.folgeFalsch}</p>}
      </li>
    )
  }
  if (!eintrag.option || n.typ !== 'entscheidung') return null
  const o = eintrag.option
  const andere = n.optionen.filter((x) => x.id !== o.id)
  return (
    <li className="relative">
      <span className={cx('absolute -left-[36.5px] top-1.5 h-2 w-2 rounded-full ring-4 ring-ink', o.einstufung === 'geeignet' ? 'bg-ok' : o.einstufung === 'vertretbar' ? 'bg-muted' : 'bg-warn')} />
      <div className="rounded-2xl p-5 hairline">
        <div className="mb-2 flex flex-wrap items-baseline gap-3">
          <span className="num text-[12px] text-muted">{zeit}</span>
          <span className="text-[12px] uppercase tracking-[0.14em] text-faint">{n.phase}</span>
          <span className="num text-[11.5px] text-faint">+{o.minuten < 1 ? `${Math.round(o.minuten * 60)} s` : `${o.minuten} min`}</span>
        </div>
        <p className="text-[13px] text-muted">{n.frage}</p>
        <div className="mt-2 flex flex-wrap items-start gap-3">
          <p className="min-w-0 flex-1 text-[14.5px] leading-relaxed text-fg">{o.text}</p>
          <Pill tone={ton(o.einstufung)}>{EINSTUFUNG_LABEL[o.einstufung]}</Pill>
        </div>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{o.erklaerung}</p>
        {o.folge && <p className="mt-1.5 text-[13px] italic text-faint">Folge: {o.folge}</p>}
        <button onClick={() => setAlt(!alt)} className="no-drag mt-3 inline-flex items-center gap-1.5 text-[12px] text-muted hover:text-fg">
          {andere.length} {andere.length === 1 ? 'Alternative' : 'Alternativen'} <ChevronDown size={13} className={cx('transition-transform', alt && 'rotate-180')} />
        </button>
        <AnimatePresence initial={false}>
          {alt && (
            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              {andere.map((x) => (
                <li key={x.id} className="mt-3 border-l border-line-strong pl-4">
                  <div className="flex flex-wrap items-start gap-3"><p className="min-w-0 flex-1 text-[13.5px] text-fg">{x.text}</p><Pill tone={ton(x.einstufung)}>{EINSTUFUNG_LABEL[x.einstufung]}</Pill></div>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{x.erklaerung}</p>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </li>
  )
}

/** Netzdiagramm über sechs Achsen (eine Serie, Werte 0–1). */
function Radar({ werte }: { werte: number[] }) {
  const S = 320, c = S / 2, R = 104
  const n = ACHSEN.length
  const pt = (i: number, r: number): [number, number] => {
    const w = -Math.PI / 2 + (i * 2 * Math.PI) / n
    return [c + Math.cos(w) * r, c + Math.sin(w) * r]
  }
  const poly = (r: (i: number) => number): string => ACHSEN.map((_, i) => pt(i, r(i)).join(',')).join(' ')
  return (
    <svg viewBox={`-70 -6 ${S + 140} ${S + 12}`} className="w-full max-w-[400px] overflow-visible" role="img" aria-label="Ergebnis in sechs Bereichen">
      {[1 / 3, 2 / 3, 1].map((f) => <polygon key={f} points={poly(() => R * f)} fill="none" stroke="var(--color-line-strong)" strokeWidth={1} />)}
      {ACHSEN.map((_, i) => { const [x, y] = pt(i, R); return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="var(--color-line)" /> })}
      <motion.polygon points={poly((i) => R * Math.max(0.04, werte[i]))} fill="var(--color-accent)" fillOpacity={0.12} stroke="var(--color-accent)" strokeWidth={2} strokeLinejoin="round"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ transformOrigin: `${c}px ${c}px` }} transition={{ duration: 1, ease: EASE, delay: 0.5 }} />
      {ACHSEN.map((d, i) => {
        const [x, y] = pt(i, R * Math.max(0.04, werte[i]))
        return <circle key={d.label} cx={x} cy={y} r={4} fill="var(--color-accent)" stroke="var(--color-ink)" strokeWidth={2}><title>{`${d.label}: ${Math.round(werte[i] * 100)} %`}</title></circle>
      })}
      {ACHSEN.map((d, i) => {
        const [x, y] = pt(i, R + 20)
        const anchor = Math.abs(x - c) < 4 ? 'middle' : x > c ? 'start' : 'end'
        return <text key={d.label} x={x} y={y} dy="0.35em" textAnchor={anchor} fontSize={11.5} fill="var(--color-muted)">{d.label}</text>
      })}
    </svg>
  )
}
