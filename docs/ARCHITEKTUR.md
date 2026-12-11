# MedLearn – Architektur

Stand: Release 0.2. Dieses Dokument ist die verbindliche Grundlage für alle Module.

## 1. Überblick

| Schicht | Technik | Ort |
|---|---|---|
| Hauptprozess | Electron 45, `node:sqlite` (eingebaut, keine nativen Module) | `src/main/` |
| Preload | `contextBridge`, nur deklarierte Funktionen | `src/preload/` |
| Gemeinsame Typen | IPC-Schnittstelle, Inhaltsschema | `src/shared/` |
| Oberfläche | React 19, TypeScript, Tailwind CSS 4, Motion (Framer Motion), Zustand | `src/renderer/src/` |
| 3D | three.js, React Three Fiber, drei; Modelle als GLB | `src/renderer/public/models/` |
| Build | electron-vite, electron-builder (NSIS-Setup + portable EXE) | `electron.vite.config.ts`, `electron-builder.yml` |

Warum `node:sqlite` statt `better-sqlite3`: Electron 45 bringt SQLite 3.54 bereits mit. Ohne native Module lässt sich die Windows-Version zuverlässig bauen, und es gibt keine ABI-Probleme bei Electron-Updates.

## 2. Sicherheit

- `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`, `webSecurity: true`.
- Strikte CSP (kein Remote-Code, keine Remote-Verbindungen).
- Navigation und neue Fenster blockiert; externe `https://`-Links öffnen im Standardbrowser.
- Alle Berechtigungsanfragen (Kamera, Mikrofon …) werden abgelehnt.
- Jeder IPC-Aufruf prüft den Absender (nur das Hauptfenster) und validiert Parameter.
- Der Renderer sieht ausschließlich `window.medlearn` (Typ `MedLearnApi` in `src/shared/api.ts`).

## 3. Datenhaltung (lokal, `userData/medlearn.db`)

| Tabelle | Inhalt |
|---|---|
| `settings` | Schlüssel/Wert (JSON) – Name, Theme, Lernziel, Toleranz … |
| `activity` | jedes Lernereignis: Antwort (richtig/falsch), Kartenwiederholung, Lernzeit; mit `module`, `topic`, `item_id` |
| `decks`, `cards` | Karteikarten inkl. serialisiertem FSRS-Zustand und Fälligkeit |
| `review_log` | FSRS-Wiederholungsprotokoll |
| `library_docs` | Lernbibliothek: Metadaten importierter Dateien (Dateien selbst in `userData/library/`) |
| `notes` | Persönliche Notizen mit Verknüpfungen |

Migrationen über `PRAGMA user_version` in `src/main/db.ts`. Export/Import als JSON (gesamter Fortschritt oder einzelner Kartensatz), Import transaktional.

Statistik, Wissenslücken, Lernserie und Heatmap werden aus `activity` berechnet (`Store.summary()`).

**Topic-Konvention** für `activity.topic`: `<modul>.<bereich>`, z. B. `anatomie.skelett`, `kommunikation.vier-seiten`. Die Wissensübersicht im Dashboard gruppiert nach dem Teil vor dem Punkt.

## 4. Oberfläche

- `App.tsx`: Splashscreen → Shell (Sidebar + Inhaltsbereich mit animierten Seitenübergängen).
- Navigation über `useNav()` (`lib/nav.ts`): `go(moduleId, params)`.
- Module registrieren sich in `modules/registry.tsx`. Status `ready` = im Release, `planned` = ehrlich als „in Entwicklung“ gekennzeichnet (keine Platzhalterfunktionen).
- Jedes Modul liegt in `modules/<id>/index.tsx` (Default-Export) und wird lazy geladen.
- Lernzeit misst `useStudyTimer()` automatisch pro aktivem Modul (nur bei Eingabe in den letzten 90 s).
- Antworten protokollieren Module mit `logAnswer(module, itemId, correct, topic)`.

## 5. Inhalte und Qualitätssicherung

Alle Lerninhalte liegen als typisierte TypeScript-Daten unter `src/renderer/src/content/<modul>/` und tragen `ContentMeta` (`src/shared/content.ts`):

```ts
{ sources: [{ title, url?, license? }], stand: '2026-12', status: 'entwurf' | 'geprueft', reviewedBy? }
```

- Neue Inhalte sind immer `entwurf`, bis eine Fachperson sie geprüft hat. Die UI zeigt den Status sichtbar an (`<SourceNote>`, `<StatusBadge>`).
- Es werden keine Fakten, Studien oder Quellen erfunden. Nur überprüfbare Quellen.
- Die App ist Lernsoftware, kein klinisches Entscheidungsunterstützungssystem.

Siehe `docs/INHALTE-ERWEITERN.md`.

## 6. 3D-Anatomie

- Quelle: **BodyParts3D** (© Database Center for Life Science, CC BY-SA 2.1 JP), Struktur-IDs nach Foundational Model of Anatomy (FMA).
- Pipeline `scripts/build-models.mjs`: STL → GLB, Vereinfachung (meshoptimizer), ein Knoten pro Struktur, Name = FMA-ID.
- Set Pulstaststellen: OBJ aus BodyParts3D 4.3 (eigener Koordinatenbezug, daher Knochen und Arterien konsistent aus 4.3), Tastpunkte im Manifest; dünne Gefäße erhalten in der Darstellung eine Hülle (Sichtbarkeit und Trefferfläche), Knochen sind Orientierung (`contextLayers`).
- Abgeleitete Modelle stehen unter derselben Lizenz (CC BY-SA); Nachweis in `LICENSES.md` und in der App.

## 7. Tests

- `npm test` – Vitest: Datenbank (Store), Textvergleich/Toleranz, FSRS-Planung, Inhaltsvalidierung (jeder Inhalt hat Quelle, Stand, Status).
- `scripts/shot.mjs` – startet die gebaute App per Playwright/Electron, navigiert, erstellt Screenshots und meldet Konsolenfehler.

## 8. Build

- `npm run dist:win` → `release/MedLearn-Setup-<v>.exe` und `release/MedLearn-Portable-<v>.exe`.
- Auf Linux erfordert der Windows-Build Wine. Verbindlich getestet wird der Installer nur auf Windows (z. B. GitHub Actions `windows-latest`, siehe `.github/workflows/build.yml`).
