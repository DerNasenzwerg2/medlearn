import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Float } from '@react-three/drei'
import { Button, cx } from '../../design/ui'
import { displayName, structureById, targetsInSet, type SetId } from '@/content/anatomie'
import { AnatomyModel, COLORS, baseColor, isVesselSet, useSetModel, type Look } from './three/model'
import { Stage } from './three/Stage'
import { ModeHeader, SetSwitch } from './chrome'
import { logStructureAnswer, shuffle, tone } from './lib'
import { LayerChips, firstSentence, layerOf, relativePosition } from './shared3d'

const ROUND = 10

interface Answer { id: string; clicked: string; ok: boolean }

export function Identifizieren({ set, onSet, onBack }: { set: SetId; onSet: (s: SetId) => void; onBack: () => void }) {
  const [items, setItems] = useState(() => shuffle(targetsInSet(set).map((s) => s.id)).slice(0, ROUND))
  const [idx, setIdx] = useState(0)
  const [clicked, setClicked] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [hiddenLayers, setHiddenLayers] = useState<Set<string>>(new Set())

  const restart = (ids?: string[]): void => {
    setItems(ids ?? shuffle(targetsInSet(set).map((s) => s.id)).slice(0, ROUND)); setIdx(0); setClicked(null); setAnswers([]); setHiddenLayers(new Set())
  }
  useEffect(() => restart(), [set]) // eslint-disable-line react-hooks/exhaustive-deps

  const done = idx >= items.length
  const target = items[Math.min(idx, items.length - 1)]
  const t = structureById(target)!
  const ok = clicked === target
  const next = (): void => { setClicked(null); setIdx((i) => i + 1) }

  const pick = (id: string): void => {
    if (clicked || done) return
    setClicked(id)
    const correct = id === target
    logStructureAnswer(target, correct)
    setAnswers((a) => [...a, { id: target, clicked: id, ok: correct }])
    tone(correct ? 'ok' : 'wrong')
    if (correct) setTimeout(next, 1100)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => { if (e.key === 'Enter' && clicked && !ok) next() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const look = (id: string): Look => {
    const vis = !hiddenLayers.has(layerOf(id))
    if (clicked) {
      if (id === target) return { color: COLORS.ok, glow: 0.45, visible: true }
      if (id === clicked) return { color: '#8c5552', visible: vis }
      return { color: baseColor(id), opacity: ok ? 1 : 0.55, visible: vis }
    }
    return { color: baseColor(id), glow: id === hovered ? 0.8 : 0, visible: vis }
  }

  const c = clicked ? structureById(clicked) : undefined
  const correctCount = answers.filter((a) => a.ok).length

  return (
    <div className="relative h-full bg-black text-white">
      <Stage className="absolute inset-0" onMissed={() => setHovered(null)}>
        <Scene set={set} look={look} onPick={pick} onHover={setHovered} />
      </Stage>
      <ModeHeader title="Anatomie identifizieren" onBack={onBack} center={<SetSwitch value={set} onChange={onSet} />} />

      {!done && (
        <div className="pointer-events-none absolute inset-x-0 top-[112px] z-10 flex flex-col items-center">
          <div className="num text-[11.5px] tracking-wide text-white/40">Zeige am Modell · <span className="text-white/75">{idx + 1} / {items.length}</span></div>
          <AnimatePresence mode="wait">
            <motion.div key={target} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="mt-2 text-center">
              <div className="font-serif text-[54px] leading-none">{t.de}{t.side && <span className="text-white/45"> {t.side}</span>}</div>
              <div className="mt-1.5 font-serif text-[20px] italic text-white/50">{t.la}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Rückmeldung */}
      <AnimatePresence>
        {clicked && !done && (
          <motion.div key={`fb-${idx}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="absolute bottom-20 left-1/2 z-10 w-[min(640px,90%)] -translate-x-1/2 rounded-2xl border border-white/[0.08] bg-black/80 px-6 py-4 backdrop-blur-md">
            {ok ? (
              <div className="text-center text-[14px] text-[#3dd68c]">Richtig – {displayName(t)}</div>
            ) : (
              <div className="text-[13px] leading-relaxed text-white/70">
                <div className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#ff8080]/80">Nicht ganz</div>
                Angeklickt: <span className="text-white">{c ? displayName(c) : clicked}</span>{c && <span className="text-white/45"> – {firstSentence(c.lage)}</span>}
                <div className="mt-1.5">Gesucht (grün): <span className="text-white">{displayName(t)}</span> – <RelPos set={set} target={target} clicked={clicked} /> {firstSentence(t.lage)}</div>
                <div className="mt-3 flex justify-end"><Button size="sm" variant="primary" onClick={next}>Weiter <span className="opacity-50">Enter</span></Button></div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!done && (
        <div className="absolute bottom-7 left-7 z-10"><LayerChips set={set} hidden={hiddenLayers} onToggle={(l) => setHiddenLayers((h) => { const n = new Set(h); if (n.has(l)) n.delete(l); else n.add(l); return n })} /></div>
      )}
      <div className="pointer-events-none absolute bottom-2 right-7 text-[10px] text-white/25">Modell: BodyParts3D (DBCLS) · CC BY-SA 2.1 JP</div>

      {done && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 z-20 grid place-items-center bg-black/85 backdrop-blur-sm">
          <div className="w-[min(620px,90%)]">
            <div className="text-[11.5px] tracking-wide text-white/40">Auswertung</div>
            <div className="mt-2 font-serif text-[56px] leading-none">{correctCount} <span className="text-white/35">/ {answers.length}</span></div>
            <div className="mt-5 max-h-[340px] overflow-y-auto">
              {answers.map((a, i) => {
                const s = structureById(a.id)!, k = structureById(a.clicked)
                return (
                  <div key={i} className="flex items-baseline justify-between gap-4 border-t border-white/[0.06] py-2 text-[13px]">
                    <span className="text-white/85">{displayName(s)}</span>
                    <span className={cx('text-[12px]', a.ok ? 'text-[#3dd68c]' : 'text-[#ff8080]')}>{a.ok ? 'richtig' : `angeklickt: ${k ? displayName(k) : a.clicked}`}</span>
                  </div>
                )
              })}
            </div>
            <div className="mt-7 flex gap-2">
              <Button variant="primary" onClick={() => restart()}>Neue Runde</Button>
              {answers.some((a) => !a.ok) && <Button onClick={() => restart(answers.filter((a) => !a.ok).map((a) => a.id))}>Fehler wiederholen</Button>}
              <Button variant="ghost" onClick={onBack}>Übersicht</Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

function RelPos({ set, target, clicked }: { set: SetId; target: string; clicked: string }) {
  const model = useSetModel(set)
  const rel = useMemo(() => relativePosition(model, target, clicked), [model, target, clicked])
  return rel ? <span>liegt im Vergleich zur angeklickten Struktur {rel}.</span> : null
}

function Scene({ set, look, onPick, onHover }: { set: SetId; look: (id: string) => Look; onPick: (id: string) => void; onHover: (id: string | null) => void }) {
  const model = useSetModel(set)
  return (
    <Float speed={1} rotationIntensity={0.05} floatIntensity={0.25} floatingRange={[-0.02, 0.02]}>
      <group position={[0, isVesselSet(set) ? -0.2 : -0.12, 0]}>
        <AnatomyModel model={model} look={look} interactive onPick={onPick} onHover={onHover} />
      </group>
    </Float>
  )
}
