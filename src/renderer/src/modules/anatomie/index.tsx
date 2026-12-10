import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useNav } from '../../lib/nav'
import { isSetId, SET_INFO, structureById, type SetId, type SystemId } from '@/content/anatomie'
import { AVAILABLE_SETS, preloadSet } from './three/model'
import { isMode, type Go, type Mode } from './lib'
import { RANGE_CSS } from './chrome'
import { Overview } from './Overview'
import { Atlas } from './Atlas'
import { Schreiben } from './Schreiben'
import { Identifizieren } from './Identifizieren'
import { Beschriften } from './Beschriften'
import { Pruefung } from './Pruefung'

// Standardmodell früh laden (useGLTF-Cache)
if (AVAILABLE_SETS.includes('skull')) preloadSet('skull')

interface State { mode: Mode | null; set: SetId; structure?: string }

/** Parameter aus useNav().params, z. B. { mode: 'schreiben', set: 'skull' } oder { system: 'atmung' } oder { structure: 'FMA52734' } */
function fromParams(p: Record<string, string>): State {
  const mode = p.mode === 'entdecken' ? 'atlas' : p.mode
  let set: SetId = isSetId(p.set) && AVAILABLE_SETS.includes(p.set) ? p.set : (AVAILABLE_SETS[0] ?? 'skull')
  if (!isSetId(p.set) && p.system) {
    const bySystem = AVAILABLE_SETS.find((s) => SET_INFO[s].system === (p.system as SystemId))
    if (bySystem) set = bySystem
  }
  const st = p.structure ? structureById(p.structure) : undefined
  if (st && !st.sets.includes(set)) set = st.sets.find((s) => AVAILABLE_SETS.includes(s)) ?? set
  return { mode: isMode(mode) ? mode : st ? 'atlas' : null, set, structure: st?.id }
}

export default function AnatomieModule() {
  const params = useNav((s) => s.params)
  const [state, setState] = useState<State>(() => fromParams(params))
  useEffect(() => setState(fromParams(params)), [params])

  const go: Go = (mode, set, extra) => setState((s) => ({ mode, set: set ?? s.set, structure: extra?.structure }))
  const back = (): void => setState((s) => ({ mode: null, set: s.set }))
  const setSet = (set: SetId): void => setState((s) => ({ ...s, set, structure: undefined }))

  const key = `${state.mode ?? 'overview'}`
  return (
    <div className="relative h-full">
      <style>{RANGE_CSS}</style>
      <AnimatePresence mode="wait">
        <motion.div key={key} className={state.mode ? "anat-dark h-full bg-black" : "h-full"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          {state.mode === null && <Overview set={state.set} onSet={setSet} go={go} />}
          {state.mode === 'atlas' && <Atlas set={state.set} onSet={setSet} onBack={back} initialStructure={state.structure} />}
          {state.mode === 'schreiben' && <Schreiben set={state.set} onSet={setSet} onBack={back} />}
          {state.mode === 'identifizieren' && <Identifizieren set={state.set} onSet={setSet} onBack={back} />}
          {state.mode === 'beschriften' && <Beschriften set={state.set} onSet={setSet} onBack={back} />}
          {state.mode === 'pruefung' && <Pruefung set={state.set} onBack={back} />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
