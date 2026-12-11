// Startet die gebaute App unter Playwright (Electron), navigiert und erstellt Screenshots.
// Nutzung: node scripts/shot.mjs <ausgabeordner> [route ...]   (Linux: unter xvfb-run)
import { _electron as electron } from 'playwright'
import { mkdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'

const out = resolve(process.argv[2] ?? 'shots')
const routes = process.argv.slice(3)
mkdirSync(out, { recursive: true })
const userData = join(tmpdir(), 'medlearn-shot-' + Date.now())
const app = await electron.launch({ args: ['.', `--user-data-dir=${userData}`, '--force-device-scale-factor=1'], env: { ...process.env, ELECTRON_ENABLE_LOGGING: '1' } })
const win = await app.firstWindow()
const errors = []
win.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
win.on('pageerror', (e) => errors.push(String(e)))
await win.setViewportSize({ width: 1600, height: 980 })
await win.waitForTimeout(3200)
await win.screenshot({ path: join(out, '00-start.png') })
for (const [i, r] of routes.entries()) {
  const [target, ...actions] = r.split('+')
  // Route optional mit Parametern: notfall?view=faelle&fall=stemi-inferior
  const [route, query = ''] = target.split('?')
  await win.evaluate(([id, p]) => window.__nav?.(id, p), [route, Object.fromEntries(new URLSearchParams(query))])
  await win.waitForTimeout(2500)
  for (const a of actions) {
    if (a.startsWith('click=')) { await win.getByText(a.slice(6), { exact: false }).first().click(); await win.waitForTimeout(1800) }
    if (a.startsWith('type=')) { await win.keyboard.type(a.slice(5), { delay: 60 }); await win.waitForTimeout(800) }
    if (a.startsWith('key=')) { await win.keyboard.press(a.slice(4)); await win.waitForTimeout(800) }
    if (a.startsWith('wait=')) await win.waitForTimeout(Number(a.slice(5)))
  }
  await win.screenshot({ path: join(out, `${String(i + 1).padStart(2, '0')}-${route}.png`) })
}
console.log(errors.length ? 'FEHLER:\n' + errors.join('\n') : 'keine Konsolenfehler')
if (errors.length) process.exitCode = 1
await app.close()
rmSync(userData, { recursive: true, force: true })
