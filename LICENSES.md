# Lizenzübersicht – MedLearn

## 3D-Anatomiemodelle

**BodyParts3D** © The Database Center for Life Science (DBCLS), lizenziert unter
[Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.de).
Originalquelle: https://lifesciencedb.jp/bp3d/ · bezogen über den Spiegel https://github.com/Kevin-Mattheus-Moerman/BodyParts3D

Änderungen: STL → GLB konvertiert, Normalen neu berechnet, Geometrie vereinfacht (meshoptimizer), quantisiert,
zu Sets zusammengefasst (`scripts/build-models.mjs`). Die abgeleiteten Modelle in `src/renderer/public/models/`
(und das daraus gerenderte Splash-Bild) stehen unter derselben Lizenz CC BY-SA 2.1 JP.

Struktur-IDs und englische Bezeichnungen: Foundational Model of Anatomy (FMA), University of Washington.

## Schriften (SIL Open Font License 1.1)

- Geist, Geist Mono – © Vercel
- Instrument Serif – © Instrument

## Software-Bibliotheken (in der App enthalten)

| Paket | Lizenz |
|---|---|
| Electron | MIT |
| React, React DOM | MIT |
| three.js | MIT |
| @react-three/fiber, @react-three/drei | MIT |
| motion (Framer Motion) | MIT |
| zustand | MIT |
| ts-fsrs (FSRS-Algorithmus) | MIT |
| lucide-react (Icons) | ISC |

Entwicklungswerkzeuge (nicht Teil der ausgelieferten App): electron-vite, Vite, Tailwind CSS, TypeScript, Vitest,
Playwright, electron-builder, glTF-Transform, meshoptimizer (MIT bzw. Apache-2.0).

## Lerninhalte

Alle Texte sind eigene Formulierungen auf Grundlage der in der App je Inhalt angegebenen Quellen.
Es werden keine Texte, Abbildungen oder Tabellen aus urheberrechtlich geschützten Werken übernommen.
Inhalte ohne fachliche Prüfung sind in der App als **Entwurf** gekennzeichnet.

MedLearn ist eine Lernsoftware und kein Medizinprodukt bzw. klinisches Entscheidungsunterstützungssystem.
