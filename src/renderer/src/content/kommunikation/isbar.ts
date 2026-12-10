// ISBAR-Trainer: fiktive Fallinformationen den Abschnitten zuordnen.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export type IsbarTeil = 'I' | 'S' | 'B' | 'A' | 'R' | 'X'

export const ISBAR_TEILE: { id: IsbarTeil; label: string; frage: string }[] = [
  { id: 'I', label: 'Identifikation', frage: 'Wer spricht, von wo, über wen?' },
  { id: 'S', label: 'Situation', frage: 'Was ist jetzt das Problem? Aktuelle Beobachtungen und Messwerte.' },
  { id: 'B', label: 'Hintergrund', frage: 'Was ist für das Problem wichtig an Vorgeschichte, Verlauf, Medikation, Allergien?' },
  { id: 'A', label: 'Einschätzung', frage: 'Wie schätze ich als Pflegefachkraft die Lage ein?' },
  { id: 'R', label: 'Empfehlung', frage: 'Was brauche ich, was schlage ich vor, was wird vereinbart?' },
  { id: 'X', label: 'Gehört nicht hinein', frage: 'Irrelevant oder außerhalb der pflegerischen Rolle' }
]

export const ISBAR_HINWEIS =
  'ISBAR-Vorlagen unterscheiden sich im Detail – manche führen aktuelle Vitalwerte unter „Einschätzung“. In diesem Trainer gilt: S = aktuelles Problem mit aktuellen Messwerten, A = eigene pflegerische Einschätzung. Diagnosen stellen und Medikamente anordnen sind ärztliche Aufgaben.'

export interface IsbarInfo { id: string; text: string; teil: IsbarTeil; warum: string }
export interface IsbarFall { id: string; titel: string; setting: string; infos: IsbarInfo[]; meta: ContentMeta }

const M = meta(Q.who2007, Q.leonard, Q.pflbg, Q.icare)

export const ISBAR_FAELLE: IsbarFall[] = [
  {
    id: 'atemnot', titel: 'Atemnot nach Hüftoperation', setting: 'Unfallchirurgie, Spätdienst. Telefonat mit dem Stationsarzt.', meta: M,
    infos: [
      { id: 'i1', teil: 'I', text: 'Hier spricht Lena Vogt, Pflegefachkraft auf Station 4B.', warum: 'Eigene Person, Funktion und Ort zuerst – so weiß das Gegenüber, mit wem es spricht.' },
      { id: 'i2', teil: 'I', text: 'Ich rufe an wegen Herrn Tobias Brandt, 67 Jahre, Zimmer 12.', warum: 'Eindeutige Patientenidentifikation verhindert Verwechslungen.' },
      { id: 's1', teil: 'S', text: 'Herr Brandt klagt seit 20 Minuten über zunehmende Atemnot.', warum: 'Das aktuelle Problem – der Anlass des Anrufs.' },
      { id: 's2', teil: 'S', text: 'Sauerstoffsättigung jetzt 89 % unter Raumluft, Atemfrequenz 26 pro Minute.', warum: 'Aktuelle Messwerte gehören in diesem Trainer zur Situation.' },
      { id: 'b1', teil: 'B', text: 'Er wurde vor zwei Tagen an der rechten Hüfte operiert.', warum: 'Relevante Vorgeschichte für die Einordnung.' },
      { id: 'b2', teil: 'B', text: 'Bekannt ist eine COPD; dokumentiert ist eine Penicillin-Allergie.', warum: 'Vorerkrankungen und Allergien sind Hintergrundinformationen.' },
      { id: 'b3', teil: 'B', text: 'Heute Mittag lag die Sättigung noch bei 94 %.', warum: 'Der Verlauf zeigt, wie sich der Zustand verändert hat.' },
      { id: 'a1', teil: 'A', text: 'Ich schätze ihn als zunehmend instabil ein und mache mir ernsthafte Sorgen.', warum: 'Die eigene pflegerische Einschätzung – klar ausgesprochen.' },
      { id: 'r1', teil: 'R', text: 'Ich bitte Sie, in den nächsten zehn Minuten zu kommen und ihn anzusehen.', warum: 'Konkrete Bitte mit Zeitrahmen.' },
      { id: 'r2', teil: 'R', text: 'Gibt es bis dahin Anordnungen von Ihnen, zum Beispiel zur Sauerstoffgabe?', warum: 'Pflege fragt nach ärztlichen Anordnungen, statt selbst Medikation festzulegen.' },
      { id: 'x1', teil: 'X', text: 'Seine Frau hat vorhin angerufen, sie kommt morgen zu Besuch.', warum: 'Für die akute Situation ohne Bedeutung – verlängert nur das Gespräch.' }
    ]
  },
  {
    id: 'sturz', titel: 'Sturz im Pflegeheim', setting: 'Wohnbereich eines Seniorenzentrums. Telefonat mit der Hausärztin.', meta: M,
    infos: [
      { id: 'i1', teil: 'I', text: 'Guten Tag, hier ist Murat Aydin, Pflegefachkraft im Wohnbereich 2 des Seniorenzentrums.', warum: 'Wer ruft an, aus welcher Einrichtung.' },
      { id: 'i2', teil: 'I', text: 'Es geht um Ihre Patientin Frau Erika Sommer, 84 Jahre.', warum: 'Eindeutige Zuordnung der Person.' },
      { id: 's1', teil: 'S', text: 'Frau Sommer ist vor etwa 30 Minuten im Bad gestürzt.', warum: 'Anlass des Anrufs.' },
      { id: 's2', teil: 'S', text: 'Sie hat Schmerzen in der linken Hüfte und kann das Bein kaum belasten.', warum: 'Aktuelle Beobachtung – ohne Diagnose, aber präzise.' },
      { id: 'b1', teil: 'B', text: 'Laut Medikationsplan nimmt sie einen Gerinnungshemmer ein.', warum: 'Für die ärztliche Einschätzung nach einem Sturz wichtig.' },
      { id: 'b2', teil: 'B', text: 'Sonst ist sie mit Rollator selbstständig mobil.', warum: 'Der Ausgangszustand macht die Veränderung erkennbar.' },
      { id: 'a1', teil: 'A', text: 'Im Vergleich zu sonst wirkt sie auf mich deutlich verlangsamt – das beunruhigt mich.', warum: 'Eine bewertete Veränderung: pflegerische Einschätzung.' },
      { id: 'r1', teil: 'R', text: 'Bitte kommen Sie heute noch vorbei oder entscheiden Sie, ob sie in die Klinik gebracht werden soll.', warum: 'Klare Bitte um eine ärztliche Entscheidung.' },
      { id: 'r2', teil: 'R', text: 'Bis dahin lagern wir sie bequem und kontrollieren Vitalzeichen und Bewusstsein engmaschig – sind Sie einverstanden?', warum: 'Vorschlag für das Vorgehen bis zur ärztlichen Beurteilung, mit Rückfrage.' },
      { id: 'x1', teil: 'X', text: 'Ihre Tochter hat sich letzte Woche über das Mittagessen beschwert.', warum: 'Für die akute Sturzsituation ohne Bedeutung.' }
    ]
  },
  {
    id: 'schichtwechsel', titel: 'Übergabe beim Schichtwechsel', setting: 'Innere Medizin, Übergabe vom Früh- an den Spätdienst.', meta: M,
    infos: [
      { id: 'i1', teil: 'I', text: 'Ich übergebe Frau Petra Lindner, 58 Jahre, Zimmer 7, Bett am Fenster.', warum: 'Eindeutige Identifikation der Patientin.' },
      { id: 's1', teil: 'S', text: 'Sie wurde heute zur Umstellung ihrer Diabetestherapie auf Insulin aufgenommen.', warum: 'Aktueller Behandlungsanlass.' },
      { id: 's2', teil: 'S', text: 'Der Blutzucker um 13 Uhr lag bei 245 mg/dl.', warum: 'Aktueller Messwert.' },
      { id: 'b1', teil: 'B', text: 'Typ-2-Diabetes seit zehn Jahren, bisher mit Tabletten behandelt.', warum: 'Vorgeschichte.' },
      { id: 'b2', teil: 'B', text: 'Sie lebt allein und versorgt sich bisher selbstständig.', warum: 'Wichtig für Schulung und Entlassungsplanung.' },
      { id: 'a1', teil: 'A', text: 'Sie wirkt mit dem Insulin noch unsicher und hat viele Fragen.', warum: 'Pflegerische Einschätzung von Bedarf und Ressourcen.' },
      { id: 'r1', teil: 'R', text: 'Bitte um 17 Uhr Blutzucker messen – das Insulinschema ist ärztlich angeordnet und im Kurvenblatt.', warum: 'Konkreter Auftrag mit Verweis auf die ärztliche Anordnung.' },
      { id: 'r2', teil: 'R', text: 'Bitte mit ihr das Spritzen üben, sie wünscht sich Anleitung.', warum: 'Empfehlung für die weitere Pflege.' },
      { id: 'x1', teil: 'X', text: 'Im Nachbarzimmer funktioniert der Fernseher nicht.', warum: 'Für diese Patientin ohne Bedeutung.' }
    ]
  },
  {
    id: 'schmerz', titel: 'Starke Schmerzen nach Bauchoperation', setting: 'Viszeralchirurgie, Nachtdienst. Telefonat mit dem diensthabenden Arzt.', meta: M,
    infos: [
      { id: 'i1', teil: 'I', text: 'Hier ist Jonas Keller, Pflegefachkraft, Station 2C.', warum: 'Eigene Person und Station.' },
      { id: 'i2', teil: 'I', text: 'Es geht um Frau Anna Weiß, 45 Jahre, Zimmer 4, erster Tag nach einer Bauchoperation.', warum: 'Patientin und Kontext eindeutig benennen.' },
      { id: 's1', teil: 'S', text: 'Sie gibt Schmerzen von 8 auf einer Skala von 0 bis 10 an.', warum: 'Aktuelles Problem, mit Skala präzise beschrieben.' },
      { id: 's2', teil: 'S', text: 'Die angeordnete Bedarfsmedikation hat sie vor 45 Minuten erhalten, ohne spürbare Linderung.', warum: 'Was bereits getan wurde, gehört zur aktuellen Lage.' },
      { id: 'b1', teil: 'B', text: 'Bis 22 Uhr lagen die Schmerzen bei 3 von 10.', warum: 'Der Verlauf zeigt die Veränderung.' },
      { id: 'b2', teil: 'B', text: 'Keine bekannten Allergien, keine Vorerkrankungen.', warum: 'Hintergrund für ärztliche Entscheidungen.' },
      { id: 'a1', teil: 'A', text: 'Die Schmerzen sind nach meiner Einschätzung mit der aktuellen Anordnung nicht ausreichend behandelt.', warum: 'Pflegerische Einschätzung, ohne eine Ursache zu diagnostizieren.' },
      { id: 'r1', teil: 'R', text: 'Ich bitte Sie, die Patientin anzusehen und die Schmerztherapie zu überprüfen.', warum: 'Konkrete Bitte; die Anpassung der Therapie bleibt ärztliche Aufgabe.' },
      { id: 'x1', teil: 'X', text: 'Ich würde die Dosis einfach verdoppeln, das hilft bestimmt.', warum: 'Dosisänderungen ordnet die Ärztin oder der Arzt an – nicht die Pflege.' }
    ]
  }
]
