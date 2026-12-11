import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, X } from 'lucide-react'
import { cx } from '../../design/ui'
import { ABLAEUFE, EXPERTENSTANDARDS, GRUPPEN, PRAXIS_HINWEIS, THEMEN, type Thema } from '../../content/massnahmen'
import { CheckFrage, EASE, Kopf, Quellen, Ueberzeile } from '../pflegewissenschaft/shared/parts'
import { antworte, useFortschritt } from './store'
import { LEER } from '../pflegewissenschaft/shared/fortschritt'

export default function Themen({ zurueck, startId, zuAblauf, zuStandard }: { zurueck: () => void; startId?: string; zuAblauf: (id: string) => void; zuStandard: (id: string) => void }) {
  const gueltig = (x?: string): x is string => !!x && THEMEN.some((t) => t.id === x)
  const [id, setId] = useState(gueltig(startId) ? startId : THEMEN[0].id)
  useEffect(() => { if (gueltig(startId)) setId(startId) }, [startId])
  const erledigt = useFortschritt((s) => s.erledigt.themen) ?? LEER
  const t = THEMEN.find((x) => x.id === id)!

  return (
    <>
      <Kopf zurueck={zurueck} zurueckLabel="Pflegerische Maßnahmen" eyebrow="Themen" titel="Prophylaxen und Pflegetechniken"
        text={`${THEMEN.length} Themen kompakt: worauf es ankommt, typische Fehler, Bezug zu Expertenstandards und Abläufen.`} />
      <div className="grid grid-cols-[250px_minmax(0,1fr)] gap-14 max-xl:grid-cols-1">
        <nav className="self-start xl:sticky xl:top-0">
          {GRUPPEN.map((g) => (
            <div key={g.id} className="mb-6">
              <Ueberzeile className="mb-1.5 text-faint">{g.label}</Ueberzeile>
              {THEMEN.filter((x) => x.gruppe === g.id).map((x) => (
                <button key={x.id} onClick={() => setId(x.id)}
                  className={cx('no-drag flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13.5px] transition-colors', x.id === id ? 'bg-raised text-fg' : 'text-muted hover:text-fg')}>
                  <span className="flex-1">{x.titel}</span>{erledigt.includes(x.id) && <Check size={12} className="text-accent" />}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <AnimatePresence mode="wait">
          <motion.article key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
            <Detail t={t} zuAblauf={zuAblauf} zuStandard={zuStandard} />
          </motion.article>
        </AnimatePresence>
      </div>
    </>
  )
}

function Detail({ t, zuAblauf, zuStandard }: { t: Thema; zuAblauf: (id: string) => void; zuStandard: (id: string) => void }) {
  const standards = EXPERTENSTANDARDS.filter((s) => t.standards?.includes(s.id))
  const ablaeufe = ABLAEUFE.filter((a) => t.ablaeufe?.includes(a.id))
  return (
    <div>
      <Ueberzeile className="mb-3">{GRUPPEN.find((g) => g.id === t.gruppe)?.label}</Ueberzeile>
      <h2 className="font-serif text-[52px] leading-[1.02] text-fg">{t.titel}</h2>
      <p className="mt-5 max-w-3xl font-serif text-[22px] leading-snug text-muted">{t.kern}</p>

      <div className="mt-10 grid grid-cols-2 gap-x-10 gap-y-6 max-2xl:grid-cols-1">
        {t.punkte.map((p, i) => (
          <motion.div key={p.label} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, duration: 0.35, ease: EASE }}
            className="grid grid-cols-[30px_minmax(0,1fr)] gap-3 border-t border-line pt-4">
            <span className="num text-[12px] text-accent">{String(i + 1).padStart(2, '0')}</span>
            <div><div className="text-[15px] font-medium text-fg">{p.label}</div><div className="mt-1 text-[13.5px] leading-relaxed text-muted">{p.text}</div></div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 max-2xl:grid-cols-1">
        <div className="space-y-8">
          {t.fehler && (
            <div>
              <Ueberzeile className="mb-3 text-faint">Häufige Fehler und überholte Maßnahmen</Ueberzeile>
              <ul className="space-y-2">
                {t.fehler.map((f) => <li key={f} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-fg"><X size={14} className="mt-0.5 shrink-0 text-warn" />{f}</li>)}
              </ul>
            </div>
          )}
          {(standards.length > 0 || ablaeufe.length > 0) && (
            <div>
              <Ueberzeile className="mb-3 text-faint">Weiter lernen</Ueberzeile>
              <div className="divide-y divide-line rounded-2xl hairline">
                {standards.map((s) => (
                  <button key={s.id} onClick={() => zuStandard(s.id)} className="no-drag group flex w-full items-center gap-4 px-4 py-3 text-left">
                    <span className="num w-10 text-[12px] text-accent">{s.jahr}</span>
                    <span className="flex-1 text-[13px] text-muted group-hover:text-fg">Expertenstandard: {s.titel}</span>
                    <ArrowRight size={13} className="text-faint group-hover:text-accent" />
                  </button>
                ))}
                {ablaeufe.map((a) => (
                  <button key={a.id} onClick={() => zuAblauf(a.id)} className="no-drag group flex w-full items-center gap-4 px-4 py-3 text-left">
                    <span className="num w-10 text-[12px] text-faint">{a.schritte.length} ▸</span>
                    <span className="flex-1 text-[13px] text-muted group-hover:text-fg">Ablauf sortieren: {a.titel}</span>
                    <ArrowRight size={13} className="text-faint group-hover:text-accent" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
          <Ueberzeile className="mb-4 text-faint">Prüffrage</Ueberzeile>
          <CheckFrage key={t.id} {...t.check} onAntwort={(ok) => antworte('themen', t.id, ok)} />
        </div>
      </div>
      <Quellen meta={t.meta} hinweise={[PRAXIS_HINWEIS]} />
    </div>
  )
}
