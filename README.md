# MedLearn · Anatomy & Nursing Academy

Interaktive Lernsoftware für die Pflegeausbildung (Pflegefachfrau/-mann, Pflegefachassistenz, Examensvorbereitung) als Windows-Desktop-Anwendung. Offline, ohne Konto, alle Daten lokal.

> MedLearn ist eine Lernsoftware und **kein Medizinprodukt** und kein klinisches Entscheidungsunterstützungssystem. Inhalte ohne fachliche Prüfung sind in der App als **Entwurf** gekennzeichnet.

## Stand: Release 0.1 (Phase 1)

| Bereich | Status |
|---|---|
| Übersicht (Dashboard) | fertig: Tagesziel, Lernserie, Fortschritt, fällige Wiederholungen, Wissensübersicht, Tagesfrage, Wochenstatistik, Wissenslücken, Empfehlungen, Prüfungs-Countdown |
| Anatomie | fertig: 3D-Atlas (107 Strukturen aus BodyParts3D, 6 Sets) + Modi Entdecken, Schreiben, Identifizieren, Beschriften, Prüfung |
| Kommunikation | fertig: Vier-Seiten-/Vier-Ohren-Modell, Gesprächssimulator (6 Szenarien), Watzlawick, ISBAR-Trainer, 14 Wissenskarten |
| Karteikarten | fertig: FSRS-Wiederholung, eigene Karten (Frage/Antwort, Lückentext, Bild, Anatomie), 4 vorgefertigte Sätze (82 Karten), Import/Export |
| Lernstatistik | fertig: Lernzeit, Trefferquote, Wissensentwicklung, Heatmap, Kalender, Fachbereiche, Stärken/Schwächen, Level & Erfolge |
| Einstellungen | fertig: Profil, Hell/Dunkel, Lernziel, Prüfungsdatum, Rechtschreibtoleranz, Sicherung/Wiederherstellung |
| Physiologie, Krankheitslehre, Pflegewissenschaft, Pharmakologie, Notfallmedizin, Pflegerische Maßnahmen, Fallbeispiele, Prüfungssimulation, Lernbibliothek, Notizen | geplant – in der App als „in Entwicklung“ gekennzeichnet |

## Installation (Windows 10/11)

1. Die neueste `MedLearn-Setup-<version>.exe` herunterladen (GitHub → Actions → letzter erfolgreicher Lauf „Windows-Build“ → Artefakt **MedLearn-Windows**).
2. Setup starten. Da die Datei (noch) nicht digital signiert ist, zeigt Windows SmartScreen ggf. „Der Computer wurde durch Windows geschützt“ → **Weitere Informationen → Trotzdem ausführen**.
3. Installationsordner wählen, fertig. Alternativ `MedLearn-Portable-<version>.exe` ohne Installation starten.

Lernfortschritt liegt in `%APPDATA%\MedLearn\medlearn.db`. Sichern/Übertragen: *Einstellungen → Lernfortschritt exportieren/importieren*.

## Entwicklung

Voraussetzung: Node.js 22.

```bash
npm install
npm run dev          # App mit Hot Reload starten
npm run typecheck    # TypeScript prüfen
npm test             # Vitest (Datenbank, FSRS, Textvergleich, Inhaltsvalidierung)
npm run dist:win     # Setup.exe + portable EXE nach release/ (unter Linux/macOS wird Wine benötigt)
npm run models       # 3D-Modelle aus BodyParts3D-STLs neu erzeugen (siehe scripts/build-models.mjs)
```

UI-Smoke-Test mit Screenshots: `npx electron-vite build && node scripts/shot.mjs shots dashboard anatomie` (unter Linux mit `xvfb-run`).

Jeder Push auf `main` baut in GitHub Actions auf `windows-latest`: Typprüfung, Tests, Start der App mit Screenshots, Setup.exe und portable EXE.

## Dokumentation

- [Architektur](docs/ARCHITEKTUR.md) – Aufbau, Sicherheit, Datenbank, Tests, Build
- [Designsystem](docs/DESIGNSYSTEM.md) – Farben, Typografie, Komponenten, Bewegung
- [Lerninhalte erweitern](docs/INHALTE-ERWEITERN.md) – neue Strukturen, Karten, Szenarien, Quellen, Prüfstatus
- [Lizenzübersicht](LICENSES.md)
