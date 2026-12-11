// Grundlagen: Operatoren, Kompetenzbereiche (Anlage 2), Prüfungsablauf (§§ 14–16) und Notenstufen (§ 17).
import { useEffect, useState } from 'react'
import { Segmented, cx } from '../../design/ui'
import {
  ABLAUF_META, AB_LABEL, EIGENE_AUFGABEN, FASSUNG, KBS, KB_META, KOMPETENZBEREICHE, NOTENSTUFEN, NOTEN_META, NOTE_HINWEIS, OPERATOREN, OPERATOREN_META,
  PRUEFUNGSTEILE, RECHTSSTAND, ROEMISCH, SCHLUESSEL
} from '../../content/pruefung'
import { Kopf, OperatorMarke, Quellen, Ueberzeile, vereine } from './parts'

export type Tab = 'operatoren' | 'kompetenzen' | 'ablauf' | 'noten'
const datum = RECHTSSTAND.split('-').reverse().join('.')

export default function Grundlagen({ start = 'operatoren', zurueck }: { start?: Tab; zurueck: () => void }) {
  const [tab, setTab] = useState<Tab>(start)
  useEffect(() => setTab(start), [start])
  return (
    <>
      <Kopf zurueck={zurueck} eyebrow="Grundlagen der Prüfung" titel={tab === 'operatoren' ? 'Operatoren verstehen' : tab === 'kompetenzen' ? 'Kompetenzbereiche I–V' : tab === 'ablauf' ? 'Ablauf der staatlichen Prüfung' : 'Notenstufen'}
        text={tab === 'operatoren' ? 'Operatoren sagen, was eine Aufgabe verlangt. Wer „beurteilen“ mit „beschreiben“ verwechselt, verschenkt Punkte – auch bei richtigem Fachwissen.' : `Pflegeberufe-Ausbildungs- und -Prüfungsverordnung, abgerufen am ${datum} auf gesetze-im-internet.de (${FASSUNG}).`}
        rechts={<Segmented size="sm" value={tab} onChange={setTab} options={[{ value: 'operatoren', label: 'Operatoren' }, { value: 'kompetenzen', label: 'Kompetenzbereiche' }, { value: 'ablauf', label: 'Ablauf' }, { value: 'noten', label: 'Noten' }]} />} />

      {tab === 'operatoren' && (
        <>
          <div className="space-y-10">
            {([1, 2, 3] as const).map((ab) => (
              <section key={ab}>
                <Ueberzeile className="mb-4">{AB_LABEL[ab]}</Ueberzeile>
                <div className="grid grid-cols-2 gap-4 max-xl:grid-cols-1">
                  {OPERATOREN.filter((o) => o.ab === ab).map((o) => {
                    const beispiel = EIGENE_AUFGABEN.find((a) => a.operator === o.id)
                    const n = EIGENE_AUFGABEN.filter((a) => a.operator === o.id).length
                    return (
                      <article key={o.id} className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
                        <div className="flex items-center justify-between"><OperatorMarke id={o.id} gross /><span className="num text-[11.5px] text-faint">{n} Aufgaben</span></div>
                        <p className="mt-4 text-[15px] leading-relaxed text-fg">{o.verlangt}</p>
                        <dl className="mt-4 space-y-2 text-[13px] leading-relaxed">
                          <div><dt className="inline text-ok">So gelingt es: </dt><dd className="inline text-muted">{o.tipp}</dd></div>
                          <div><dt className="inline text-warn">Typischer Fehler: </dt><dd className="inline text-muted">{o.fehler}</dd></div>
                        </dl>
                        {beispiel && <p className="mt-4 border-t border-line pt-4 font-serif text-[18px] leading-snug text-fg/80">„{beispiel.frage}“</p>}
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
          <Quellen meta={OPERATOREN_META} hinweise={['Operatorenlisten unterscheiden sich zwischen Bundesländern und Pflegeschulen. Maßgeblich ist die Liste deiner Schule.']} />
        </>
      )}

      {tab === 'kompetenzen' && (
        <>
          <div className="space-y-3">
            {KBS.map((k) => {
              const kb = KOMPETENZBEREICHE[k]
              return (
                <article key={k} className="grid grid-cols-[72px_1fr] gap-6 rounded-[var(--radius-card)] bg-surface p-7 hairline">
                  <span className="font-serif text-[48px] leading-none text-accent">{ROEMISCH[k]}</span>
                  <div>
                    <h3 className="font-serif text-[24px] leading-snug text-fg">{kb.titel}</h3>
                    <ol className="mt-4 space-y-1.5">{kb.unterpunkte.map((u, i) => <li key={i} className="flex gap-3 text-[13px] leading-snug text-muted"><span className="num text-faint">{i + 1}.</span>{u}</li>)}</ol>
                    <div className="mt-4 text-[12px] text-faint">{EIGENE_AUFGABEN.filter((a) => a.kb.includes(k)).length} eigene Prüfungsaufgaben · üben: {kb.ueben.map((u) => u.label).join(', ')}</div>
                  </div>
                </article>
              )
            })}
          </div>
          <Quellen meta={KB_META} hinweise={['Überschriften der Kompetenzbereiche wörtlich nach Anlage 2; Unterpunkte gekürzt.']} />
        </>
      )}

      {tab === 'ablauf' && (
        <>
          <div className="grid grid-cols-3 gap-4 max-xl:grid-cols-1">
            {PRUEFUNGSTEILE.map((t) => (
              <article key={t.id} className="rounded-[var(--radius-card)] bg-surface p-7 hairline">
                <div className="text-[12px] text-faint">{t.norm}</div>
                <h3 className="mt-2 font-serif text-[30px] text-fg">{t.titel}</h3>
                <div className="mt-2 text-[12px] text-muted">Kompetenzbereiche {t.kbs.map((k) => ROEMISCH[k]).join(', ')}</div>
                <ul className="mt-5 space-y-3">{t.punkte.map((p) => <li key={p} className="flex gap-2.5 text-[13px] leading-relaxed text-fg/85"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{p}</li>)}</ul>
              </article>
            ))}
          </div>
          <Quellen meta={ABLAUF_META} hinweise={['Lerninhalt, keine Rechtsberatung. Termine und Organisation regelt die zuständige Behörde bzw. deine Pflegeschule.']} />
        </>
      )}

      {tab === 'noten' && (
        <>
          <div className="grid grid-cols-12 gap-4">
            <section className="col-span-7 rounded-[var(--radius-card)] bg-surface p-7 hairline max-xl:col-span-12">
              <Ueberzeile className="mb-4">§ 17 PflAPrV – Notenstufen</Ueberzeile>
              <table className="w-full text-left text-[13px]">
                <tbody>
                  {NOTENSTUFEN.map((n) => (
                    <tr key={n.note} className="border-t border-line align-top">
                      <td className="py-3 pr-4 font-serif text-[20px] text-fg">{n.label}</td>
                      <td className="num py-3 pr-4 text-muted whitespace-nowrap">{n.bereich}</td>
                      <td className="py-3 text-muted">{n.text}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <section className="col-span-5 rounded-[var(--radius-card)] bg-surface p-7 hairline max-xl:col-span-12">
              <Ueberzeile className="mb-4">In MedLearn: Orientierungsschlüssel</Ueberzeile>
              <ul className="space-y-2">
                {SCHLUESSEL.map((s, i) => (
                  <li key={s.note} className="flex items-baseline justify-between text-[13.5px]">
                    <span className="text-fg">{NOTENSTUFEN[s.note - 1].label}</span>
                    <span className={cx('num', s.note <= 4 ? 'text-muted' : 'text-faint')}>{i === 0 ? `ab ${s.ab} %` : `${s.ab}–${SCHLUESSEL[i - 1].ab - 1} %`}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[12px] leading-relaxed text-faint">{NOTE_HINWEIS}</p>
            </section>
          </div>
          <Quellen meta={vereine(NOTEN_META, ABLAUF_META)} />
        </>
      )}
    </>
  )
}
