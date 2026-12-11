import type { ReactNode } from 'react'
import { Eye, EyeOff, Focus, HeartPulse, Volume2, X } from 'lucide-react'
import { SourceNote, cx } from '../../design/ui'
import { REGIONS, SYSTEMS, structureById, displayName, type Structure } from '@/content/anatomie'
import { useSettings } from '../../lib/settings'
import { useGermanVoice } from './lib'

interface Props {
  s: Structure
  onClose: () => void
  onSelect: (id: string) => void
  onIsolate?: () => void
  onHide?: () => void
  isolated?: boolean
  /** IDs, die im aktuellen Modell vorhanden sind (Nachbarn außerhalb werden nur genannt) */
  inModel?: Set<string>
}

/** Seitenpanel mit allen Katalogfeldern einer Struktur. */
export function StructurePanel({ s, onClose, onSelect, onIsolate, onHide, isolated, inModel }: Props) {
  const showEnglish = useSettings((x) => x.showEnglish)
  const { voice, speak } = useGermanVoice()
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3 px-6 pt-6">
        <div className="min-w-0">
          <div className="mb-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/40">
            {SYSTEMS[s.system].label} · {REGIONS[s.region]}{s.side ? ` · ${s.side}` : ''}
          </div>
          <h2 className="font-serif text-[34px] leading-[1.02] text-white">{s.de}</h2>
          <div className="mt-1.5 font-serif text-[19px] italic text-white/60">{s.la}</div>
          {showEnglish && <div className="mt-1 text-[12px] text-white/35">engl. {s.en}</div>}
        </div>
        <button onClick={onClose} className="no-drag -mr-2 grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/40 hover:bg-white/5 hover:text-white" aria-label="Schließen"><X size={16} /></button>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 px-6">
        {onIsolate && <PanelBtn onClick={onIsolate} active={isolated} icon={<Focus size={13} />}>{isolated ? 'Alle zeigen' : 'Isolieren'}</PanelBtn>}
        {onHide && <PanelBtn onClick={onHide} icon={<EyeOff size={13} />}>Ausblenden</PanelBtn>}
        <span title={voice ? 'Aussprechen (deutsche Systemstimme)' : 'Keine deutsche Sprachausgabe auf diesem System installiert'}>
          <PanelBtn onClick={() => speak(`${s.de}. ${s.la}`)} disabled={!voice} icon={<Volume2 size={13} />}>Anhören</PanelBtn>
        </span>
      </div>

      <div className="mt-5 min-h-0 flex-1 space-y-5 overflow-y-auto px-6 pb-6 text-[13px] leading-relaxed text-white/75">
        {s.herkunft && <Field label="Wortherkunft"><span className="italic text-white/65">{s.herkunft}</span></Field>}
        <Field label="Lage">{s.lage}</Field>
        <Field label="Funktion">{s.funktion}</Field>
        {s.puls && (
          <div className="rounded-xl border border-[#ff4d4d]/20 bg-[#ff4d4d]/[0.05] px-4 py-3.5">
            <div className="mb-2 flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#ff8a80]"><HeartPulse size={12} />Pulstaststelle</div>
            <div className="space-y-2.5">
              <div><span className="text-white/45">Wo: </span>{s.puls.stelle}</div>
              <div><span className="text-white/45">Wie: </span>{s.puls.technik}</div>
              {s.puls.hinweis && <div><span className="text-white/45">Bedeutung: </span>{s.puls.hinweis}</div>}
            </div>
          </div>
        )}
        {s.klinik && <Field label="Klinische Relevanz">{s.klinik}</Field>}
        {s.pflege && <Field label="Pflegerische Relevanz">{s.pflege}</Field>}
        {s.krankheitsbilder && s.krankheitsbilder.length > 0 && (
          <Field label="Zugehörige Krankheitsbilder">
            <div className="flex flex-wrap gap-1.5">
              {s.krankheitsbilder.map((k) => <span key={k} className="rounded-full border border-white/10 px-2.5 py-0.5 text-[12px] text-white/70">{k}</span>)}
            </div>
          </Field>
        )}
        {s.nachbarn.length > 0 && (
          <Field label="Nachbarstrukturen">
            <div className="flex flex-wrap gap-1.5">
              {s.nachbarn.map((id) => {
                const n = structureById(id)
                if (!n) return null
                const here = !inModel || inModel.has(id)
                return (
                  <button key={id} disabled={!here} onClick={() => onSelect(id)} title={here ? 'Auswählen' : 'Nicht in diesem Modell'}
                    className={cx('no-drag rounded-full px-2.5 py-0.5 text-[12px] transition-colors', here ? 'bg-white/[0.06] text-white/80 hover:bg-white/[0.12] hover:text-white' : 'text-white/35 border border-white/[0.06]')}>
                    {displayName(n)}
                  </button>
                )
              })}
            </div>
          </Field>
        )}
        <Field label="Akzeptierte Begriffe">
          <span className="text-white/55">{[s.de, s.la, ...s.synonyms.de, ...s.synonyms.la].join(' · ')}</span>
        </Field>
        <div className="text-[11px] text-white/30">FMA-ID {s.id.replace('FMA', '')}</div>
        <SourceNote meta={s.meta} className="!bg-white/[0.03]" />
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-1 text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/35">{label}</div>
      <div>{children}</div>
    </div>
  )
}

export function PanelBtn({ children, onClick, icon, active, disabled }: { children: ReactNode; onClick: () => void; icon?: ReactNode; active?: boolean; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className={cx('no-drag inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors disabled:opacity-35',
        active ? 'bg-white text-black' : 'bg-white/[0.06] text-white/75 hover:bg-white/[0.12] hover:text-white')}>
      {icon}{children}
    </button>
  )
}

export { Eye, EyeOff }
