// Prüft, ob sich Dateipfade nur in Groß-/Kleinschreibung unterscheiden (bricht sonst unter Windows).
import { execSync } from 'node:child_process'
const files = execSync('git ls-files', { encoding: 'utf8' }).split('\n').filter(Boolean)
const seen = new Map()
let bad = 0
for (const f of files) {
  const k = f.replace(/\.(tsx?|jsx?|mjs)$/i, '').toLowerCase()
  if (seen.has(k) && seen.get(k) !== f) { console.error(`Namenskonflikt (Windows): ${seen.get(k)} <-> ${f}`); bad++ }
  seen.set(k, f)
}
process.exit(bad ? 1 : 0)
