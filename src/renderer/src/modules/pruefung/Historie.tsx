// Historie der eigenen Prüfungen (lokal gespeichert).
import { useState } from 'react'
import { History, Trash2 } from 'lucide-react'
import { Button, Empty, Panel, cx } from '../../design/ui'
import { KBS, historieProKb, noteAusProzent, type HistorienArt } from '../../content/pruefung'
import { KbBalken, Kopf, mmss } from './parts'
import { usePruefung } from './store'

export const ART_LABEL: Record<HistorienArt, string> = { schriftlich: 'Schriftlich', training: 'Training', muendlich: 'Mündlich', praktisch: 'Praktisch' }

export default function Historie({ zurueck, neu }: { zurueck: () => void; neu: () => void }) {
  const historie = usePruefung((s) => s.historie)
  const loeschen = usePruefung((s) => s.loeschen)
  const [sicher, setSicher] = useState(false)
  const kb = historieProKb(historie)

  return (
    <>
      <Kopf zurueck={zurueck} eyebrow="Historie" titel="Deine Prüfungen"
        text="Alle Simulationen werden nur lokal gespeichert. Die Note ist eine Orientierung nach dem 100-Punkte-Schlüssel, keine offizielle Bewertung."
        rechts={historie.length > 0 && (sicher
          ? <div className="flex items-center gap-2"><span className="text-[12.5px] text-muted">Alle Einträge löschen?</span><Button size="sm" variant="ghost" onClick={() => setSicher(false)}>Nein</Button><Button size="sm" variant="danger" onClick={() => { loeschen(); setSicher(false) }}>Ja, löschen</Button></div>
          : <Button size="sm" variant="ghost" icon={<Trash2 size={14} />} onClick={() => setSicher(true)}>Historie löschen</Button>)} />
      {!historie.length ? (
        <Empty icon={<History size={28} />} title="Noch keine Prüfung abgelegt">
          <span>Starte eine Simulation – das Ergebnis erscheint hier mit Auswertung je Kompetenzbereich.</span>
          <div className="mt-5"><Button variant="primary" onClick={neu}>Prüfung konfigurieren</Button></div>
        </Empty>
      ) : (
        <div className="grid grid-cols-12 gap-4">
          <Panel className="col-span-8 max-xl:col-span-12" title={`${historie.length} ${historie.length === 1 ? 'Eintrag' : 'Einträge'}`} pad={false}>
            <table className="w-full text-left text-[13px]">
              <thead><tr className="text-[11.5px] text-faint"><th className="px-6 pb-3 font-normal">Datum</th><th className="pb-3 font-normal">Art</th><th className="pb-3 font-normal">Prüfung</th><th className="pb-3 text-right font-normal">Punkte</th><th className="pb-3 text-right font-normal">Zeit</th><th className="px-6 pb-3 text-right font-normal">Orientierung</th></tr></thead>
              <tbody>
                {historie.map((e) => {
                  const p = e.max ? (e.punkte / e.max) * 100 : 0
                  return (
                    <tr key={e.id} className="border-t border-line">
                      <td className="num px-6 py-3 text-muted whitespace-nowrap">{e.datum ? new Date(e.datum).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' }) : '–'}</td>
                      <td className="py-3 text-muted">{ART_LABEL[e.art] ?? e.art}</td>
                      <td className="max-w-[280px] truncate py-3 text-fg">{e.titel}{e.selbstbewertet && <span className="ml-2 text-[11px] text-accent">selbst bewertet</span>}</td>
                      <td className="num py-3 text-right text-fg">{Math.round(e.punkte * 10) / 10}/{e.max}</td>
                      <td className="num py-3 text-right text-muted">{mmss(e.dauer)}</td>
                      <td className={cx('px-6 py-3 text-right', p >= 50 ? 'text-fg' : 'text-warn')}><span className="num">{Math.round(p)} %</span> · {noteAusProzent(p).label}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <div className="h-4" />
          </Panel>
          <Panel className="col-span-4 max-xl:col-span-12" title="Über alle Prüfungen">
            <div className="space-y-5">{KBS.map((k) => <KbBalken key={k} kb={k} punkte={kb[k].punkte} max={kb[k].max} />)}</div>
          </Panel>
        </div>
      )}
    </>
  )
}
