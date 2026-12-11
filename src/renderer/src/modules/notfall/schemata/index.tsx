import { useState, type ReactNode } from 'react'
import { Segmented } from '../../../design/ui'
import {
  BLS, BLS_META, BLS_NEU_2025, GCS_META, NEWS2_META, OPQRST, OPQRST_QUIZ, SAMPLER, SAMPLER_QUIZ, XABCDE
} from '../../../content/notfall'
import { Kopf, Quellen, vereine } from '../trainer/parts'
import { ReihenfolgeQuiz, SchemaKarte, ZuordnungsQuiz } from './Merkschema'
import { GcsQuiz, GcsRechner } from './Gcs'
import { News2Hinweise, News2Quiz, News2Rechner, News2Tabelle } from './News2'

export type SchemaTab = 'xabcde' | 'sampler' | 'opqrst' | 'gcs' | 'news2' | 'bls'
export const SCHEMA_TABS: SchemaTab[] = ['xabcde', 'sampler', 'opqrst', 'gcs', 'news2', 'bls']

const ABCDE_ELEMENTE = XABCDE.schritte.map((s) => ({ key: s.k, label: s.titel }))
// ohne „AED holen lassen“: geschieht parallel zum Notruf und ist als Reihenfolge nicht eindeutig
const BLS_ELEMENTE = BLS.filter((s) => s.id !== 'aed').map((s) => ({ key: s.titel, label: s.titel }))

export default function Schemata({ tab: start = 'xabcde' }: { tab?: SchemaTab }) {
  const [tab, setTab] = useState<SchemaTab>(start)
  return (
    <>
      <Kopf eyebrow="Notfallmedizin · Ersteinschätzung" titel="Notfallschemata"
        text="Strukturen, die in der Aufregung tragen: erst Leben sichern, dann systematisch einschätzen, gezielt nachfragen und Verschlechterung früh erkennen."
        rechts={<Segmented value={tab} onChange={setTab} options={[
          { value: 'xabcde', label: 'xABCDE' }, { value: 'sampler', label: 'SAMPLER' }, { value: 'opqrst', label: 'OPQRST' },
          { value: 'gcs', label: 'GCS' }, { value: 'news2', label: 'NEWS2' }, { value: 'bls', label: 'BLS' }
        ]} />} />

      {tab === 'xabcde' && (
        <Raster haupt={<SchemaKarte schema={XABCDE} />} seite={<ReihenfolgeQuiz key="x" id="xabcde" titel="Reihenfolge antippen" elemente={ABCDE_ELEMENTE} />} />
      )}
      {tab === 'sampler' && (
        <Raster haupt={<SchemaKarte schema={SAMPLER} />} seite={<ZuordnungsQuiz key="s" schema={SAMPLER} items={SAMPLER_QUIZ} />} />
      )}
      {tab === 'opqrst' && (
        <Raster haupt={<SchemaKarte schema={OPQRST} />} seite={<ZuordnungsQuiz key="o" schema={OPQRST} items={OPQRST_QUIZ} />} />
      )}
      {tab === 'gcs' && (
        <>
          <Titel titel="Glasgow Coma Scale" text="Bewusstseinslage in drei Bereichen: Augen öffnen (E, 1–4), verbale Reaktion (V, 1–5), motorische Reaktion (M, 1–6). Summe 3–15." />
          <Raster haupt={<GcsRechner />} seite={<GcsQuiz />} />
        </>
      )}
      {tab === 'news2' && (
        <>
          <Titel titel="National Early Warning Score 2" text="Sieben Messgrößen ergeben eine Punktsumme, die das Risiko einer akuten Verschlechterung abschätzt und eine abgestufte Reaktion auslöst (Royal College of Physicians, 2017). Für Erwachsene ab 16 Jahren." />
          <News2Rechner />
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)_420px] gap-10 max-xl:grid-cols-1">
            <div>
              <h3 className="mb-4 text-[11px] uppercase tracking-[0.16em] text-faint">Bewertungstabelle</h3>
              <News2Tabelle />
              <div className="mt-6"><News2Hinweise /></div>
            </div>
            <News2Quiz />
          </div>
        </>
      )}
      {tab === 'bls' && (
        <>
          <Titel titel="Basismaßnahmen der Wiederbelebung (Erwachsene)" text="Ablauf nach den Leitlinien des European Resuscitation Council (ERC) 2025. Im Krankenhaus gilt zusätzlich der hausinterne Notfallstandard (Notrufnummer, Reanimationsteam)." />
          <Raster haupt={<BlsAblauf />} seite={<ReihenfolgeQuiz key="b" id="bls" titel="Ablauf in die richtige Reihenfolge bringen" elemente={BLS_ELEMENTE} />} />
        </>
      )}

      <Quellen meta={tab === 'gcs' ? GCS_META : tab === 'news2' ? NEWS2_META : tab === 'bls' ? BLS_META : vereine(XABCDE.meta, SAMPLER.meta, OPQRST.meta)} />
    </>
  )
}

function Raster({ haupt, seite }: { haupt: ReactNode; seite: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_420px] gap-12 max-xl:grid-cols-1">
      <div className="min-w-0">{haupt}</div>
      <div className="self-start xl:sticky xl:top-0">{seite}</div>
    </div>
  )
}

function Titel({ titel, text }: { titel: string; text: string }) {
  return (
    <div className="mb-6">
      <h2 className="font-serif text-[32px] leading-tight text-fg">{titel}</h2>
      <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-muted">{text}</p>
    </div>
  )
}

function BlsAblauf() {
  return (
    <div>
      <ol className="relative space-y-0">
        {BLS.map((s, i) => (
          <li key={s.id} className="grid grid-cols-[48px_minmax(0,1fr)] gap-4">
            <div className="flex flex-col items-center">
              <span className={`num grid h-9 w-9 shrink-0 place-items-center rounded-full text-[13px] ${s.id === 'hdm' || s.id === 'defi' ? 'bg-accent-dim text-accent' : 'text-muted hairline'}`}>{i + 1}</span>
              {i < BLS.length - 1 && <span className="w-px flex-1 bg-line-strong" />}
            </div>
            <div className="pb-6 pt-1.5">
              <div className="text-[15px] font-medium text-fg">{s.titel}</div>
              <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid grid-cols-3 gap-3 max-2xl:grid-cols-1">
        {[['5–6 cm', 'Drucktiefe'], ['100–120/min', 'Frequenz'], ['30 : 2', 'Kompression : Beatmung']].map(([w, l]) => (
          <div key={l} className="rounded-2xl bg-surface p-5 hairline">
            <div className="num text-[26px] text-fg">{w}</div>
            <div className="mt-1 text-[12px] text-muted">{l}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl p-6 hairline">
        <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-faint">Was ist neu in den ERC-Leitlinien 2025?</div>
        <ul className="space-y-2 text-[13.5px] leading-relaxed text-muted">
          {BLS_NEU_2025.map((t, i) => <li key={i} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{t}</li>)}
        </ul>
        <p className="mt-4 text-[12px] text-faint">Zusammengefasst nach der ERC-Leitlinie 2025 (BLS) und der darauf beruhenden Darstellung des Resuscitation Council UK; vollständige Änderungen siehe Originalquellen.</p>
      </div>
    </div>
  )
}
