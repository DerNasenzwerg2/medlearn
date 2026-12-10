import { useEffect, useState, type ReactNode } from 'react'
import { Download, Upload, Moon, Sun, Info, Scale } from 'lucide-react'
import type { AppInfo } from '@shared/api'
import { api } from '../../lib/api'
import { useSettings, type Settings } from '../../lib/settings'
import { Page, PageHeader, Panel, Button, Segmented, Toggle, Pill } from '../../design/ui'

function Row({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-8 border-b border-line py-4 last:border-0">
      <div>
        <div className="text-[14px]">{label}</div>
        {hint && <div className="mt-0.5 max-w-lg text-[12.5px] leading-relaxed text-muted">{hint}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

export default function Einstellungen() {
  const s = useSettings()
  const [info, setInfo] = useState<AppInfo | null>(null)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [customGoal, setCustomGoal] = useState(![10, 15, 30, 60].includes(s.dailyGoalMin))
  useEffect(() => { void api.app.info().then(setInfo) }, [])

  const exportAll = async (): Promise<void> => {
    const r = await api.data.exportAll()
    setMsg(r.ok ? { ok: true, text: `Gesichert unter ${r.path}` } : null)
  }
  const importAll = async (): Promise<void> => {
    if (!confirm('Beim Import wird der aktuelle Lernfortschritt durch den Inhalt der Datei ersetzt. Fortfahren?')) return
    const r = await api.data.importAll()
    if (r.message === 'Abgebrochen') return
    setMsg({ ok: r.ok, text: r.message })
    if (r.ok) await s.load()
  }

  return (
    <Page>
      <PageHeader eyebrow="Einstellungen" title="Persönlich & Lernen" subtitle="Alle Änderungen werden sofort und ausschließlich lokal gespeichert." />
      <div className="grid grid-cols-2 gap-5 max-xl:grid-cols-1">
        <Panel title="Profil & Darstellung">
          <Row label="Name" hint="Für die Begrüßung in der Übersicht. Optional.">
            <input value={s.userName} onChange={(e) => s.set('userName', e.target.value.slice(0, 40))} placeholder="Vorname"
              className="no-drag h-9 w-56 rounded-full bg-raised px-4 text-[13.5px] outline-none hairline focus:border-accent" />
          </Row>
          <Row label="Erscheinungsbild" hint="Tiefschwarzer OLED-Modus oder heller Modus.">
            <Segmented value={s.theme} onChange={(v) => s.set('theme', v)} size="sm"
              options={[{ value: 'dark', label: <span className="flex items-center gap-1.5"><Moon size={12} /> Dunkel</span> }, { value: 'light', label: <span className="flex items-center gap-1.5"><Sun size={12} /> Hell</span> }]} />
          </Row>
          <Row label="Animationen reduzieren" hint="Übergänge und Bewegungen werden minimiert.">
            <Toggle checked={s.reducedMotion} onChange={(v) => s.set('reducedMotion', v)} label="Animationen reduzieren" />
          </Row>
          <Row label="Englische Begriffe anzeigen" hint="Zusätzlich zu Deutsch und Latein.">
            <Toggle checked={s.showEnglish} onChange={(v) => s.set('showEnglish', v)} label="Englische Begriffe" />
          </Row>
          <Row label="Ton" hint="Aussprache der Fachbegriffe und dezente Rückmeldetöne.">
            <Toggle checked={s.sound} onChange={(v) => s.set('sound', v)} label="Ton" />
          </Row>
        </Panel>

        <Panel title="Lernziele">
          <Row label="Tägliches Lernziel">
            <div className="flex items-center gap-2">
              <Segmented<string> size="sm" value={customGoal ? 'x' : String(s.dailyGoalMin)}
                onChange={(v) => { if (v === 'x') setCustomGoal(true); else { setCustomGoal(false); s.set('dailyGoalMin', Number(v)) } }}
                options={[{ value: '10', label: '10' }, { value: '15', label: '15' }, { value: '30', label: '30' }, { value: '60', label: '60' }, { value: 'x', label: 'Eigene' }]} />
              {customGoal && (
                <input type="number" min={5} max={240} value={s.dailyGoalMin}
                  onChange={(e) => s.set('dailyGoalMin', Math.max(5, Math.min(240, Number(e.target.value) || 5)))}
                  className="no-drag num h-8 w-16 rounded-full bg-raised px-3 text-[13px] outline-none hairline" />
              )}
              <span className="text-[12px] text-muted">Min.</span>
            </div>
          </Row>
          <Row label="Prüfungsdatum" hint="Für Countdown und Lernplanung in der Übersicht.">
            <div className="flex items-center gap-2">
              <input type="date" value={s.examDate ?? ''} onChange={(e) => s.set('examDate', e.target.value || null)}
                className="no-drag h-9 rounded-full bg-raised px-4 text-[13px] text-fg outline-none hairline [color-scheme:dark]" />
              {s.examDate && <Button size="sm" variant="ghost" onClick={() => s.set('examDate', null)}>Entfernen</Button>}
            </div>
          </Row>
          <Row label="Rechtschreibtoleranz" hint="Wie viele Tippfehler bei „Anatomie schreiben“ noch als richtig gelten (erst ab 5 Buchstaben). In Prüfungen kann sie auf exakt gestellt werden.">
            <Segmented<string> size="sm" value={String(s.spellingTolerance)} onChange={(v) => s.set('spellingTolerance', Number(v) as Settings['spellingTolerance'])}
              options={[{ value: '0', label: 'Exakt' }, { value: '1', label: '1 Fehler' }, { value: '2', label: '2 Fehler' }]} />
          </Row>
          <Row label="Virtuelle Tastatur" hint="Im Modus „Anatomie schreiben“ einblenden.">
            <Toggle checked={s.showKeyboard} onChange={(v) => s.set('showKeyboard', v)} label="Virtuelle Tastatur" />
          </Row>
        </Panel>

        <Panel title="Daten & Sicherung">
          <p className="mb-5 text-[13px] leading-relaxed text-muted">
            Dein gesamter Lernfortschritt (Antworten, Lernzeit, Karteikarten, Einstellungen) liegt lokal auf diesem Gerät. Es gibt keine Cloud und kein Konto. Sichere ihn regelmäßig als Datei, z. B. vor einem Gerätewechsel.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button icon={<Download size={15} />} onClick={exportAll}>Lernfortschritt exportieren</Button>
            <Button icon={<Upload size={15} />} onClick={importAll}>Importieren …</Button>
          </div>
          {msg && <div className={`mt-4 break-all text-[12.5px] ${msg.ok ? 'text-ok' : 'text-err'}`}>{msg.text}</div>}
          {info && <div className="mt-5 break-all text-[11.5px] text-faint">Speicherort: {info.userData}</div>}
        </Panel>

        <Panel title="Über MedLearn">
          <div className="flex items-start gap-4">
            <Info size={18} className="mt-0.5 shrink-0 text-accent" />
            <div className="text-[13px] leading-relaxed text-muted">
              <div className="text-fg">MedLearn · Anatomy &amp; Nursing Academy {info && <span className="num text-muted">v{info.version}</span>}</div>
              MedLearn ist eine Lernsoftware und <strong className="font-medium text-fg">kein Medizinprodukt</strong> und kein klinisches Entscheidungsunterstützungssystem. Inhalte ohne fachliche Prüfung sind als <Pill tone="warn">Entwurf</Pill> gekennzeichnet. Rechenaufgaben sind fiktiv; es gibt keine patientenbezogenen Therapie- oder Dosierungsempfehlungen.
            </div>
          </div>
          <div className="mt-6 flex items-start gap-4">
            <Scale size={18} className="mt-0.5 shrink-0 text-accent" />
            <div className="text-[12.5px] leading-relaxed text-muted">
              <div className="mb-1 text-[13px] text-fg">Lizenzen</div>
              3D-Modelle: BodyParts3D, © Database Center for Life Science (DBCLS), CC BY-SA 2.1 JP – vereinfacht und konvertiert; abgeleitete Modelle unter derselben Lizenz.{' '}
              <button className="text-accent hover:underline" onClick={() => api.app.openExternal('https://creativecommons.org/licenses/by-sa/2.1/jp/deed.de')}>Lizenztext</button>
              <br />Schriften: Geist, Geist Mono, Instrument Serif (SIL OFL 1.1). Bibliotheken: Electron, React, three.js, React Three Fiber, drei, Motion, Zustand, ts-fsrs (MIT), Lucide (ISC).
              <br />Vollständige Übersicht: LICENSES.md im Installationsordner.
            </div>
          </div>
          {info && <div className="num mt-6 text-[11px] text-faint">Electron {info.electron} · {info.platform}</div>}
        </Panel>
      </div>
    </Page>
  )
}
