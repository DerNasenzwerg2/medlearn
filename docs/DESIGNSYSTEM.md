# MedLearn – Designsystem

Ziel: seriös, wissenschaftlich, ruhig – und trotzdem motivierend. Vorbilder sind medizinische Visualisierungssoftware und Premium-Desktop-Apps, nicht Web-Dashboards.

## Farben (`src/renderer/src/design/tokens.css`)

| Token | Dunkel (OLED) | Verwendung |
|---|---|---|
| `ink` | `#000000` | App-Hintergrund, 3D-Bühne |
| `ground` | `#070708` | Sidebar |
| `surface` / `raised` | `#0d0d0f` / `#141417` | Flächen, Hover |
| `line` / `line-strong` | Weiß 7 % / 14 % | Haarlinien statt Schatten |
| `fg` / `muted` / `faint` | `#ededee` / `#8b8b92` / `#55555c` | Text-Hierarchie |
| `accent` | `#5eead4` | einzige Akzentfarbe (klinisches Teal) |
| `anat` | `#ff4d4d` | ausschließlich anatomische Hervorhebung |
| `ok` / `warn` / `err` | Grün / Bernstein / Rot | Rückmeldung, Prüfstatus |

Der helle Modus überschreibt dieselben Tokens (`html:not(.dark)`). Keine Farbverläufe als Dekoration.

## Typografie

- **Instrument Serif** (`font-serif`): Seitentitel, anatomische Fachbegriffe, Zitate im Gesprächssimulator. Groß (40–96 px), enges Tracking.
- **Geist** (`font-sans`): gesamte UI, 12–15 px.
- **Geist Mono** (`num`): Zahlen, Zähler, Zeiten (tabellarische Ziffern).
- Überzeilen: 11 px, Versalien, Sperrung 0,18 em, `muted`.

Alle Schriften sind lokal eingebunden (offline), Lizenz SIL OFL 1.1.

## Komponenten (`design/ui.tsx`)

`Page`, `PageHeader`, `Panel`, `Button` (primary/subtle/ghost/danger), `Segmented`, `Toggle`, `Pill`, `Kbd`, `ProgressRing`, `Bar`, `Stat`, `StatusBadge`, `SourceNote`, `Empty`.

Regeln: großzügige Abstände (Panels 24 px Innenabstand, 20 px Raster), Radius 18 px für Flächen, Pillen voll gerundet, Haarlinien statt Schlagschatten, maximal eine Akzentfarbe pro Ansicht.

## Bewegung

`motion/react`, Standardkurve `cubic-bezier(0.22, 1, 0.36, 1)`, 200–450 ms. Seitenwechsel: Einblenden + 8 px Versatz. Fortschritt animiert sich beim Erscheinen. „Animationen reduzieren“ und `prefers-reduced-motion` werden respektiert.

## 3D-Bühne

Pechschwarzer Hintergrund, Modell zentral und schwebend, weicher Kontaktschatten, dezentes Dreipunktlicht, Knochen elfenbeinfarben, Hervorhebung `anat`, richtig `ok`. Bedienelemente schmal am Rand, das Modell bleibt frei.
