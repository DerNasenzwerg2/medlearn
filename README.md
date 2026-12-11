# MedLearn · Anatomy & Nursing Academy

Interaktive Lernsoftware für die Pflegeausbildung (Pflegefachfrau/-mann, Pflegefachassistenz, Examensvorbereitung) als Windows-Desktop-Anwendung. Offline, ohne Konto, alle Daten lokal.

> MedLearn ist eine Lernsoftware und **kein Medizinprodukt** und kein klinisches Entscheidungsunterstützungssystem. Inhalte ohne fachliche Prüfung sind in der App als **Entwurf** gekennzeichnet.

## Stand: Release 0.2

Alle 16 Bereiche der Navigation sind umgesetzt. Sämtliche Lerninhalte tragen Quellen, Aktualitätsstand und den Prüfstatus **Entwurf**, bis eine Fachperson sie freigibt.

| Bereich | Umfang |
|---|---|
| Übersicht | Tagesziel, Lernserie, Fortschritt, fällige Wiederholungen, Wissensübersicht, Tagesfrage, Wochenstatistik, Wissenslücken, Empfehlungen, Prüfungs-Countdown |
| Anatomie | 3D-Atlas (BodyParts3D) mit 7 Sets inkl. Pulstaststellen; Modi Entdecken, Schreiben, Identifizieren, Beschriften, Prüfung |
| Physiologie | 14 animierte Einheiten (u. a. Herzzyklus mit Herz, EKG und Wiggers-Diagramm), pausier-/verlangsambar, 60 Fragen |
| Krankheitslehre | 37 Krankheitsbilder in 14 Fachbereichen, 13-Punkte-Struktur, 3D-Bezug, 128 Fragen |
| Pharmakologie | 61 Wirkstoffe, Quiz, Wirkstoffzuordnung, Einheiten, fiktive Rechenaufgaben, 6-R-Regel |
| Pflegewissenschaft | Pflegeprozess, Pflegetheorien, SIS, AEDL/ABEDL/ATL, Pflegeplanungs-Trainer, Recht & Berufskunde |
| Kommunikation | Vier-Seiten-/Vier-Ohren-Modell, Gesprächssimulator, Watzlawick, ISBAR, Wissenskarten |
| Pflegerische Maßnahmen | 20 Themen, Handlungsabläufe ordnen, DNQP-Expertenstandards (Themen), Braden, Händehygiene |
| Notfallmedizin | EKG-Engine, Patientenmonitor, EKG-Trainer, Schemata (xABCDE, GCS, NEWS2, BLS), 6 Schockraum-Fälle |
| Klinische Fallbeispiele | 7 Stationsfälle (Normal-, Intensiv-, chirurgische Station, Psychiatrie, Pädiatrie, ambulant, Altenpflege) |
| Karteikarten | FSRS, eigene Karten (Lückentext, Bild, Anatomie), vorgefertigte Sätze, Import/Export |
| Prüfungssimulation | Kompetenzbereiche I–V (PflAPrV), schriftlich/mündlich/praktisch, Operatoren, Erwartungshorizonte |
| Lernbibliothek | Lokaler Import von PDF, Bildern, Texten; PDF-Viewer mit Suche, Verknüpfung mit Modulen |
| Persönliche Notizen | Markdown-Notizen mit Verknüpfungen, Notiz → Karteikarte |
| Lernstatistik | Lernzeit, Trefferquote, Wissensentwicklung, Heatmap, Kalender, Level & Erfolge |
| Einstellungen | Profil, Hell/Dunkel, Lernziel, Prüfungsdatum, Toleranz, Sicherung |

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
