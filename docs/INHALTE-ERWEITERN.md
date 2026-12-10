# Lerninhalte erweitern

Alle Inhalte sind typisierte TypeScript-Daten unter `src/renderer/src/content/`. Nach einer Änderung: `npm run typecheck && npm test` – die Tests prüfen u. a., dass jeder Inhalt Quellen, Stand und Prüfstatus hat.

## Grundregeln (verbindlich)

1. **Keine erfundenen Fakten, Studien, Leitlinien oder Quellen.** Nur überprüfbare Quellen (Leitlinien von AWMF, RKI, ERC/GRC, DNQP; Gesetzestexte; anerkannte Lehrbücher; Terminologia Anatomica).
2. **Eigene Formulierungen.** Keine Übernahme von Texten, Abbildungen oder Tabellen aus geschützten Werken.
3. Jeder Inhalt trägt `meta: ContentMeta` (`src/shared/content.ts`):
   ```ts
   meta: { sources: [{ title: 'FIPAT. Terminologia Anatomica. 2nd ed. 2019', url: 'https://fipat.library.dal.ca/ta2/' }], stand: '2026-12', status: 'entwurf' }
   ```
4. `status: 'entwurf'` bleibt, bis eine Fachperson (z. B. Praxisanleitung, Lehrkraft) geprüft hat. Danach `status: 'geprueft', reviewedBy: 'Name, Funktion, Datum'`.
5. Keine patientenbezogenen Therapie- oder Dosierungsempfehlungen. Rechenaufgaben sind als fiktiv zu kennzeichnen.

## Anatomie

- Katalog: `content/anatomie/skull.ts`, `axial.ts`, `organs.ts` (Typ `Structure` in `types.ts`).
- `id` ist die FMA-ID und zugleich der Knotenname im GLB-Modell.
- Neue 3D-Strukturen: STL aus BodyParts3D in `scripts/models/sets.mjs` einem Set zuordnen, `npm run models` ausführen, Katalogeintrag anlegen. Der Test `tests/anatomie.test.ts` schlägt fehl, wenn ein Mesh keinen Katalogeintrag hat.
- `synonyms.de` / `synonyms.la` bestimmen, welche Eingaben im Schreibmodus akzeptiert werden.

## Karteikarten (vorgefertigte Sätze)

- `content/karteikarten/<satz>.ts`, Typ `BuiltinDeck`; in `content/karteikarten/index.ts` registrieren.
- Karten-IDs müssen stabil bleiben (Lernfortschritt hängt daran). Inhaltliche Änderungen: `version` des Satzes erhöhen.
- Lückentext: `{{c1::Antwort}}` oder `{{c1::Antwort::Hinweis}}`.

## Kommunikation

- Vier-Seiten-Aussagen: `content/kommunikation/vierSeiten.ts`
- Gesprächsszenarien: `content/kommunikation/szenarien.ts` – Knoten mit Antworten; jede Antwort hat Bewertung in 6 Dimensionen (0–3), Einstufung (`geeignet` / `vertretbar` / `weniger geeignet`) und Erklärung. Der Test prüft Erreichbarkeit aller Knoten und dass jeder Pfad endet.
- ISBAR-Fälle: `isbar.ts`, Watzlawick: `watzlawick.ts`, Wissenskarten: `wissen.ts`.

## Neues Modul

1. Ordner `src/renderer/src/modules/<id>/index.tsx` mit Default-Export.
2. In `modules/registry.tsx` Status auf `ready` setzen und `component: lazy(() => import('./<id>'))` eintragen.
3. Antworten mit `logAnswer('<id>', itemId, correct, '<id>.<bereich>')` protokollieren – dann erscheinen sie automatisch in Dashboard und Statistik.
