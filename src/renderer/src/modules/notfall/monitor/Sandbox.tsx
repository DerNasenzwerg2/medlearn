import { useState } from 'react'
import { Toggle, cx } from '../../../design/ui'
import { RHYTHMEN, Q, meta } from '../../../content/notfall'
import { DEFAULT_HR } from '../ecg/engine'
import type { RhythmId, Vitals } from '../ecg/types'
import { Kopf, Quellen, vereine } from '../trainer/parts'
import { FARBEN, PatientMonitor } from './PatientMonitor'
import { GRENZEN, OHNE_AUSWURF, alarmsFor } from './waves'

const RHYTHMEN_WAHL: RhythmId[] = ['sinus', 'sinustachykardie', 'sinusbradykardie', 'vorhofflimmern', 'vorhofflattern', 'avb1', 'avb2-wenckebach', 'avb2-mobitz', 'avb3', 'vt', 'kammerflimmern', 'asystolie', 'pea', 'stemi-inferior']

interface Szenario { id: string; name: string; v: Vitals }
const SZENARIEN: Szenario[] = [
  { id: 'normal', name: 'Unauffällig', v: { rhythm: { id: 'sinus', hr: 74 }, hr: 74, spo2: 97, rr: 14, nibp: { sys: 126, dia: 78 }, temp: 36.8, etco2: 38, pulse: true } },
  { id: 'schock', name: 'Volumenmangel', v: { rhythm: { id: 'sinustachykardie', hr: 128 }, hr: 128, spo2: 95, rr: 24, nibp: { sys: 86, dia: 54 }, temp: 36.1, etco2: 30, pulse: true } },
  { id: 'hypoxie', name: 'Hypoxie', v: { rhythm: { id: 'sinustachykardie', hr: 112 }, hr: 112, spo2: 84, rr: 30, nibp: { sys: 142, dia: 88 }, temp: 37.6, etco2: 33, pulse: true } },
  { id: 'fieber', name: 'Fieber, VHF', v: { rhythm: { id: 'vorhofflimmern', hr: 124 }, hr: 124, spo2: 93, rr: 22, nibp: { sys: 104, dia: 62 }, temp: 39.2, etco2: 34, pulse: true } },
  { id: 'vf', name: 'Kreislaufstillstand', v: { rhythm: { id: 'kammerflimmern' }, hr: null, spo2: null, rr: 0, nibp: null, temp: 36.5, etco2: null, pulse: false } }
]

/** Orientierende Normbereiche (Erwachsene in Ruhe) und was der Wert aussagt */
const PARAMETER = [
  { k: 'HF', farbe: FARBEN.ekg, norm: '60–100/min', text: 'Herzfrequenz aus dem EKG. Am Monitor immer mit dem Puls (Pleth) und dem Patienten abgleichen.' },
  { k: 'SpO₂', farbe: FARBEN.spo2, norm: '≥ 94 % (Zielbereich nach Anordnung)', text: 'Sauerstoffsättigung aus dem Fingerclip. Nur verlässlich bei sauberer Pulskurve; Bewegung, Kälte und Nagellack stören.' },
  { k: 'AF', farbe: FARBEN.rr, norm: '12–20/min', text: 'Atemfrequenz – ein früher, oft übersehener Warnwert bei Verschlechterung.' },
  { k: 'NIBP', farbe: FARBEN.nibp, norm: 'MAD ≥ 65 mmHg', text: 'Nicht-invasiver Blutdruck (Manschette), in Klammern der mittlere arterielle Druck (MAD ≈ dia + (sys − dia)/3).' },
  { k: 'Temp', farbe: FARBEN.temp, norm: '36,1–38,0 °C', text: 'Körpertemperatur; Fieber und Unterkühlung verändern Kreislauf und Atmung.' },
  { k: 'etCO₂', farbe: FARBEN.co2, norm: '35–45 mmHg', text: 'Endtidales CO₂ (Kapnografie) – zeigt, ob und wie ausgeatmet wird. Bei Reanimation Hinweis auf die Qualität der Kompressionen und auf Rückkehr des Kreislaufs.' }
]

const SANDBOX_META = vereine(meta(Q.news2, Q.ercAls2025, Q.icare))

export default function Sandbox() {
  const [v, setV] = useState<Vitals>(SZENARIEN[0].v)
  const [szenario, setSzenario] = useState('normal')
  const set = (p: Partial<Vitals>): void => { setV((x) => ({ ...x, ...p })); setSzenario('') }
  const setRhythmus = (id: RhythmId): void => {
    const hr = DEFAULT_HR[id] || null
    const stillstand = OHNE_AUSWURF.includes(id)
    set({
      rhythm: { id, hr: hr ?? undefined, seed: 2 },
      hr: id === 'kammerflimmern' || id === 'asystolie' ? null : hr,
      pulse: !stillstand,
      spo2: stillstand ? null : v.spo2 ?? 96,
      nibp: stillstand ? null : v.nibp ?? { sys: 120, dia: 76 },
      rr: stillstand ? 0 : v.rr || 16
    })
  }
  const setHr = (hr: number): void => set({ hr, rhythm: { ...v.rhythm, hr } })
  const ohneKammer = v.rhythm.id === 'kammerflimmern' || v.rhythm.id === 'asystolie'
  const alarme = alarmsFor(v)

  return (
    <>
      <Kopf eyebrow="Notfallmedizin · Überwachung" titel="Patientenmonitor"
        text="Ein simulierter Überwachungsmonitor wie im Schockraum: Kurven, Messwerte und Alarme verstehen. Rhythmus und Werte frei einstellen und beobachten, wie der Monitor reagiert." />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="mr-2 text-[11px] uppercase tracking-[0.16em] text-faint">Szenario</span>
        {SZENARIEN.map((s) => (
          <button key={s.id} onClick={() => { setV(s.v); setSzenario(s.id) }}
            className={cx('no-drag rounded-full px-3.5 py-1.5 text-[12.5px] transition-colors hairline', szenario === s.id ? 'bg-fg text-ink' : 'text-muted hover:border-line-strong hover:text-fg')}>{s.name}</button>
        ))}
      </div>

      <PatientMonitor vitals={v} title="Schockraum 1" />
      <div className="mt-2 flex justify-between text-[12px] text-faint">
        <span>Alle Kurven simuliert · vereinfachte Alarmgrenzen (Einrichtungen legen eigene fest)</span>
        <span>{alarme.length ? `${alarme.length} aktive${alarme.length === 1 ? 'r' : ''} Alarm${alarme.length === 1 ? '' : 'e'}` : 'keine Alarme'}</span>
      </div>

      <div className="mt-10 grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-12 max-xl:grid-cols-1">
        <section>
          <h2 className="mb-4 text-[11px] uppercase tracking-[0.16em] text-faint">Rhythmus</h2>
          <div className="flex flex-wrap gap-1.5">
            {RHYTHMEN_WAHL.map((id) => (
              <button key={id} onClick={() => setRhythmus(id)}
                className={cx('no-drag rounded-full px-3 py-1.5 text-[12.5px] transition-colors hairline', v.rhythm.id === id ? 'border-accent/50 bg-accent-dim text-accent' : 'text-muted hover:border-line-strong hover:text-fg')}>
                {RHYTHMEN[id].kurz}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-muted">{RHYTHMEN[v.rhythm.id].name}</p>

          <h2 className="mb-4 mt-9 text-[11px] uppercase tracking-[0.16em] text-faint">Werte</h2>
          <div className="space-y-4">
            {!ohneKammer && v.rhythm.id !== 'vorhofflattern' && (
              <Regler label="Herzfrequenz" einheit="/min" farbe={FARBEN.ekg} wert={v.hr ?? 0} min={25} max={230} onChange={setHr} grenzen={GRENZEN.hr} />
            )}
            <Regler label="SpO₂" einheit="%" farbe={FARBEN.spo2} wert={v.spo2 ?? 0} min={60} max={100} onChange={(x) => set({ spo2: x })} grenzen={[GRENZEN.spo2[0], 101]} aus={v.spo2 === null} />
            <Regler label="Atemfrequenz" einheit="/min" farbe={FARBEN.rr} wert={v.rr ?? 0} min={0} max={45} onChange={(x) => set({ rr: x })} grenzen={GRENZEN.rr} />
            <Regler label="RR systolisch" einheit="mmHg" farbe={FARBEN.nibp} wert={v.nibp?.sys ?? 0} min={50} max={230} onChange={(x) => set({ nibp: { sys: x, dia: Math.min(v.nibp?.dia ?? 70, x - 15) } })} grenzen={GRENZEN.sys} aus={!v.nibp} />
            <Regler label="RR diastolisch" einheit="mmHg" farbe={FARBEN.nibp} wert={v.nibp?.dia ?? 0} min={25} max={130} onChange={(x) => set({ nibp: { sys: Math.max(v.nibp?.sys ?? 120, x + 15), dia: x } })} aus={!v.nibp} />
            <Regler label="Temperatur" einheit="°C" farbe={FARBEN.temp} wert={v.temp ?? 36.8} min={33} max={41} schritt={0.1} onChange={(x) => set({ temp: Math.round(x * 10) / 10 })} grenzen={GRENZEN.temp} />
            <Regler label="etCO₂" einheit="mmHg" farbe={FARBEN.co2} wert={v.etco2 ?? 0} min={0} max={80} onChange={(x) => set({ etco2: x })} grenzen={GRENZEN.etco2} aus={v.etco2 === null} />
            <div className="flex flex-wrap items-center gap-8 pt-2 text-[13px] text-muted">
              <label className="flex items-center gap-3">Pulskurve vorhanden <Toggle checked={v.pulse} onChange={(x) => set({ pulse: x })} label="Pulskurve" /></label>
              <label className="flex items-center gap-3">Blutdruck gemessen <Toggle checked={v.nibp !== null} onChange={(x) => set({ nibp: x ? { sys: 120, dia: 76 } : null })} label="Blutdruck" /></label>
              <label className="flex items-center gap-3">Kapnografie angeschlossen <Toggle checked={v.etco2 !== null} onChange={(x) => set({ etco2: x ? 38 : null })} label="Kapnografie" /></label>
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-[11px] uppercase tracking-[0.16em] text-faint">Was zeigt der Monitor?</h2>
          <div className="divide-y divide-line border-y border-line">
            {PARAMETER.map((p) => (
              <div key={p.k} className="grid grid-cols-[64px_minmax(0,1fr)] gap-4 py-4">
                <span className="num text-[15px] font-medium" style={{ color: p.farbe }}>{p.k}</span>
                <div>
                  <div className="num text-[12.5px] text-fg">{p.norm}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[13px] leading-relaxed text-muted">
            <span className="text-fg">Merke:</span> Der Monitor zeigt Messwerte, keinen Patientenzustand. Bei jedem Alarm zuerst den Menschen ansehen – Artefakte (Bewegung, gelöste Elektrode) sind häufig, ein Kreislaufstillstand darf trotzdem nie übersehen werden. Bei Kammerflimmern, Asystolie und PEA fehlt die Pulskurve.
          </p>
        </section>
      </div>
      <Quellen meta={SANDBOX_META} simuliert />
    </>
  )
}

function Regler({ label, einheit, farbe, wert, min, max, schritt = 1, onChange, grenzen, aus }: {
  label: string; einheit: string; farbe: string; wert: number; min: number; max: number; schritt?: number; onChange: (v: number) => void; grenzen?: readonly [number, number]; aus?: boolean
}) {
  const alarm = grenzen && !aus ? wert < grenzen[0] || wert > grenzen[1] : false
  return (
    <div className={cx('grid grid-cols-[130px_minmax(0,1fr)_96px] items-center gap-4', aus && 'opacity-40')}>
      <span className="text-[13px] text-muted">{label}</span>
      <input type="range" min={min} max={max} step={schritt} value={wert} disabled={aus} onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label} className="nf-range w-full" style={{ accentColor: farbe }} />
      <span className={cx('num text-right text-[14px]', alarm ? 'text-err' : 'text-fg')}>{aus ? '---' : schritt < 1 ? wert.toFixed(1).replace('.', ',') : wert} <span className="text-[11px] text-faint">{einheit}</span></span>
    </div>
  )
}
