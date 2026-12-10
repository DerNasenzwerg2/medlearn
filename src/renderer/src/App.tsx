import { Suspense, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { Sidebar } from './shell/Sidebar'
import { Splash } from './shell/Splash'
import { PlannedModule } from './shell/PlannedModule'
import { moduleById } from './modules/registry'
import { useNav } from './lib/nav'
import { useSettings } from './lib/settings'
import { useStudyTimer } from './lib/activity'

export default function App() {
  const load = useSettings((s) => s.load)
  const loaded = useSettings((s) => s.loaded)
  const reduced = useSettings((s) => s.reducedMotion)
  const [splashDone, setSplashDone] = useState(false)

  useEffect(() => { void load() }, [load])

  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'user'}>
      <AnimatePresence>{(!splashDone || !loaded) && <Splash key="splash" onDone={() => setSplashDone(true)} />}</AnimatePresence>
      {loaded && <Shell />}
    </MotionConfig>
  )
}

function Shell() {
  const route = useNav((s) => s.route)
  const mod = moduleById(route)
  useStudyTimer(route)
  const Comp = mod.component
  return (
    <div className="flex h-full bg-ink">
      <Sidebar />
      <main className="relative min-w-0 flex-1">
        <div className="drag absolute inset-x-0 top-0 z-10 h-10" />
        <AnimatePresence mode="wait">
          <Suspense key={route} fallback={<div className="h-full" />}>
            {Comp ? <Comp key={route} /> : <PlannedModule key={route} mod={mod} />}
          </Suspense>
        </AnimatePresence>
      </main>
    </div>
  )
}
