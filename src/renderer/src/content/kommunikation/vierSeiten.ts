// Kommunikationsquadrat und Vier-Ohren-Modell nach Schulz von Thun.
// Aussagen und Situationen sind fiktiv; die Zerlegung ist eine mögliche, plausible Deutung –
// das Modell selbst betont, dass Empfangende jede Seite unterschiedlich hören können.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export type Seite = 'sach' | 'selbst' | 'beziehung' | 'appell'

export const SEITEN: { id: Seite; label: string; ohr: string; frage: string; kurz: string }[] = [
  { id: 'sach', label: 'Sachinhalt', ohr: 'Sach-Ohr', frage: 'Worüber informiere ich?', kurz: 'Daten, Fakten, Sachverhalte' },
  { id: 'selbst', label: 'Selbstoffenbarung', ohr: 'Selbstoffenbarungs-Ohr', frage: 'Was gebe ich von mir preis?', kurz: 'Gefühle, Werte, Bedürfnisse der sprechenden Person' },
  { id: 'beziehung', label: 'Beziehung', ohr: 'Beziehungs-Ohr', frage: 'Was halte ich von dir, wie stehen wir zueinander?', kurz: 'Haltung, Wertschätzung, Rollenverständnis' },
  { id: 'appell', label: 'Appell', ohr: 'Appell-Ohr', frage: 'Wozu möchte ich dich veranlassen?', kurz: 'Wünsche, Aufforderungen, Ratschläge' }
]

export interface Aussage {
  id: string
  kontext: string
  sender: string
  empfaenger: string
  text: string
  /** Mögliche Teilbotschaften der Senderseite */
  seiten: Record<Seite, string>
  /** Was die empfangende Person mit dem jeweiligen Ohr hören könnte */
  ohren: Record<Seite, string>
}

export const VIER_SEITEN_META: ContentMeta = meta(Q.schulzVonThun, Q.icare)

export const AUSSAGEN: Aussage[] = [
  {
    id: 'klingel', kontext: 'Spätdienst, Patient hat vor einigen Minuten geklingelt.', sender: 'Patient', empfaenger: 'Pflegefachkraft',
    text: 'Die Klingel funktioniert wohl nicht.',
    seiten: {
      sach: 'Ich habe geklingelt, und es kam längere Zeit niemand.',
      selbst: 'Ich bin ungeduldig und fühle mich übersehen.',
      beziehung: 'Du hast mich warten lassen, obwohl ich auf dich angewiesen bin.',
      appell: 'Komm künftig schneller, wenn ich klingle.'
    },
    ohren: {
      sach: 'Ich sollte prüfen, ob die Rufanlage technisch in Ordnung ist.',
      selbst: 'Er hat sich beim Warten allein gelassen gefühlt.',
      beziehung: 'Er wirft mir vor, dass ich trödle.',
      appell: 'Ich soll alles stehen lassen und sofort kommen.'
    }
  },
  {
    id: 'verbandwagen', kontext: 'Praxisanleiterin und Auszubildender am Morgen im Stationsflur.', sender: 'Praxisanleiterin', empfaenger: 'Auszubildender',
    text: 'Der Verbandwagen ist ja schon wieder nicht aufgefüllt.',
    seiten: {
      sach: 'Im Verbandwagen fehlt Material – nicht zum ersten Mal.',
      selbst: 'Ich bin genervt, weil mich das Zeit kostet.',
      beziehung: 'Ich erwarte von dir, dass du das zuverlässig erledigst.',
      appell: 'Füll den Wagen bitte auf, bevor die Verbandsrunde beginnt.'
    },
    ohren: {
      sach: 'Es fehlen Kompressen und Pflaster im Wagen.',
      selbst: 'Sie steht heute offenbar unter Zeitdruck.',
      beziehung: 'Sie hält mich für unzuverlässig.',
      appell: 'Ich soll den Wagen jetzt sofort auffüllen.'
    }
  },
  {
    id: 'mittagessen', kontext: 'Tochter besucht ihre Mutter im Pflegeheim.', sender: 'Angehörige', empfaenger: 'Pflegefachkraft',
    text: 'Meine Mutter hat ihr Mittagessen gar nicht angerührt.',
    seiten: {
      sach: 'Der Teller ist unberührt zurückgekommen.',
      selbst: 'Ich mache mir Sorgen um meine Mutter.',
      beziehung: 'Ich bin nicht sicher, ob Sie genug darauf achten.',
      appell: 'Kümmern Sie sich darum, dass sie genug isst.'
    },
    ohren: {
      sach: 'Die Bewohnerin hat heute Mittag nichts gegessen.',
      selbst: 'Die Tochter ist beunruhigt.',
      beziehung: 'Sie unterstellt uns, dass wir ihre Mutter vernachlässigen.',
      appell: 'Ich soll die Ernährung beobachten und ihr berichten.'
    }
  },
  {
    id: 'uebergabe-nacht', kontext: 'Übergabe vom Nacht- an den Frühdienst.', sender: 'Kollege (Nachtdienst)', empfaenger: 'Kollegin (Frühdienst)',
    text: 'Zimmer 12 hat heute Nacht dreimal geklingelt.',
    seiten: {
      sach: 'Der Patient in Zimmer 12 hat in der Nacht dreimal Hilfe angefordert.',
      selbst: 'Ich hatte eine anstrengende Nacht.',
      beziehung: 'Ich vertraue dir an, was du im Blick behalten solltest.',
      appell: 'Achte heute besonders auf Zimmer 12.'
    },
    ohren: {
      sach: 'Dreimal Klingeln in der Nacht – das notiere ich mir.',
      selbst: 'Er ist erschöpft und möchte das loswerden.',
      beziehung: 'Er beschwert sich, dass ich ihm den Patienten „überlassen“ habe.',
      appell: 'Ich soll den Patienten heute genauer beobachten.'
    }
  },
  {
    id: 'blutdruck', kontext: 'Visite, die Ärztin betritt das Stationszimmer.', sender: 'Ärztin', empfaenger: 'Pflegefachkraft',
    text: 'Haben Sie den Blutdruck schon gemessen?',
    seiten: {
      sach: 'Ich brauche den aktuellen Blutdruckwert.',
      selbst: 'Ich möchte vor meiner Entscheidung sicher sein.',
      beziehung: 'Ich gehe davon aus, dass Sie das im Blick haben.',
      appell: 'Teilen Sie mir den Wert mit – oder messen Sie bitte.'
    },
    ohren: {
      sach: 'Sie fragt, ob der Wert bereits vorliegt.',
      selbst: 'Sie ist besorgt um den Patienten.',
      beziehung: 'Sie kontrolliert mich, als würde ich meine Arbeit nicht machen.',
      appell: 'Ich soll jetzt sofort messen gehen.'
    }
  },
  {
    id: 'narkose', kontext: 'Abend vor einer geplanten Operation.', sender: 'Patientin', empfaenger: 'Pflegefachkraft',
    text: 'Ich hatte noch nie eine Narkose.',
    seiten: {
      sach: 'Es ist meine erste Operation in Narkose.',
      selbst: 'Ich habe Angst vor dem, was auf mich zukommt.',
      beziehung: 'Ich vertraue Ihnen das an und hoffe auf Verständnis.',
      appell: 'Nehmen Sie sich kurz Zeit für mich und meine Sorgen.'
    },
    ohren: {
      sach: 'Keine Narkose in der Vorgeschichte – das ist für den Anästhesiebogen relevant.',
      selbst: 'Sie wirkt ängstlich.',
      beziehung: 'Sie sucht bei mir Halt.',
      appell: 'Sie möchte, dass ich ihr den Ablauf erkläre oder bleibe.'
    }
  },
  {
    id: 'frueher', kontext: 'Bewohner beim Frühstück im Wohnbereich.', sender: 'Bewohner', empfaenger: 'Pflegefachkraft',
    text: 'Früher hatte man hier noch Zeit für einen.',
    seiten: {
      sach: 'Die Kontakte mit dem Personal sind kürzer geworden.',
      selbst: 'Ich fühle mich einsam.',
      beziehung: 'Ihr habt keine Zeit mehr für mich.',
      appell: 'Setzen Sie sich doch einmal kurz zu mir.'
    },
    ohren: {
      sach: 'Er vergleicht die heutige Personalsituation mit früher.',
      selbst: 'Er vermisst Gesellschaft.',
      beziehung: 'Er kritisiert, dass ich zu wenig für ihn da bin.',
      appell: 'Ich soll mir mehr Zeit für ihn nehmen.'
    }
  },
  {
    id: 'dienstplan', kontext: 'Teamsitzung, die Stationsleitung spricht.', sender: 'Stationsleitung', empfaenger: 'Team',
    text: 'Der Dienstplan für nächste Woche hängt seit Montag aus.',
    seiten: {
      sach: 'Der neue Dienstplan ist seit Montag einsehbar.',
      selbst: 'Mich ärgert, dass trotzdem noch nachgefragt wird.',
      beziehung: 'Ich erwarte von euch, dass ihr euch selbst informiert.',
      appell: 'Schaut bitte selbst nach.'
    },
    ohren: {
      sach: 'Der Plan liegt seit Montag vor.',
      selbst: 'Sie ist gereizt, weil sie oft dasselbe beantworten muss.',
      beziehung: 'Sie hält uns für nachlässig.',
      appell: 'Ich soll mir den Plan heute noch ansehen.'
    }
  },
  {
    id: 'tabletten', kontext: 'Medikamentenausgabe am Morgen.', sender: 'Patient', empfaenger: 'Pflegefachkraft',
    text: 'Die Tabletten sehen heute anders aus.',
    seiten: {
      sach: 'Die Tabletten unterscheiden sich in Form oder Farbe von denen gestern.',
      selbst: 'Ich bin unsicher und möchte nichts Falsches einnehmen.',
      beziehung: 'Ich traue Ihnen zu, das aufzuklären.',
      appell: 'Prüfen Sie das bitte und erklären Sie es mir.'
    },
    ohren: {
      sach: 'Ich gleiche die Tabletten mit der Anordnung ab – z. B. Präparatewechsel oder Verwechslung.',
      selbst: 'Er ist verunsichert.',
      beziehung: 'Er misstraut mir.',
      appell: 'Ich soll nachsehen und ihm Bescheid geben.'
    }
  },
  {
    id: 'mobilisation', kontext: 'Auszubildende im ersten Einsatz spricht ihre Kollegin an.', sender: 'Auszubildende', empfaenger: 'Pflegefachkraft',
    text: 'Ich habe Frau K. noch nie allein mobilisiert.',
    seiten: {
      sach: 'Diese Mobilisation habe ich bisher nicht selbstständig durchgeführt.',
      selbst: 'Ich fühle mich dafür noch nicht sicher.',
      beziehung: 'Ich hoffe, dass ich dich um Unterstützung bitten darf.',
      appell: 'Komm bitte mit oder leite mich an.'
    },
    ohren: {
      sach: 'Sie hat bei dieser Patientin noch keine Erfahrung mit der Mobilisation.',
      selbst: 'Sie ist unsicher.',
      beziehung: 'Sie will sich vor der Aufgabe drücken.',
      appell: 'Ich soll sie begleiten.'
    }
  },
  {
    id: 'keiner-meldet', kontext: 'Angehöriger am Telefon, einen Tag nach der Aufnahme seines Vaters.', sender: 'Angehöriger', empfaenger: 'Pflegefachkraft',
    text: 'Wir haben uns schon gewundert, dass sich keiner meldet.',
    seiten: {
      sach: 'Seit der Aufnahme hat uns niemand vom Krankenhaus kontaktiert.',
      selbst: 'Wir sind beunruhigt und fühlen uns außen vor.',
      beziehung: 'Wir fühlen uns von Ihnen nicht ernst genommen.',
      appell: 'Informieren Sie uns bitte – und sagen Sie uns, wie es ihm geht.'
    },
    ohren: {
      sach: 'Die Familie hatte seit der Aufnahme keinen Kontakt zur Station.',
      selbst: 'Die Familie ist besorgt.',
      beziehung: 'Er macht mir Vorwürfe, dass ich mich nicht gekümmert habe.',
      appell: 'Er möchte jetzt Auskunft und künftig regelmäßig informiert werden.'
    }
  },
  {
    id: 'kalt', kontext: 'Patientin liegt nach dem Waschen im Bett.', sender: 'Patientin', empfaenger: 'Pflegefachkraft',
    text: 'Es ist so kalt hier drin.',
    seiten: {
      sach: 'Die Raumtemperatur ist für mich zu niedrig.',
      selbst: 'Ich friere und fühle mich unwohl.',
      beziehung: 'Sie haben das Fenster zu lange offen gelassen.',
      appell: 'Schließen Sie bitte das Fenster oder bringen Sie mir eine Decke.'
    },
    ohren: {
      sach: 'Im Zimmer ist es kühl.',
      selbst: 'Ihr ist kalt und unangenehm.',
      beziehung: 'Sie findet, ich habe beim Lüften nicht an sie gedacht.',
      appell: 'Ich soll für Wärme sorgen.'
    }
  },
  {
    id: 'schon-fertig', kontext: 'Frühdienst, kurz nach 9 Uhr im Stationszimmer.', sender: 'Kollegin', empfaenger: 'Kollege',
    text: 'Du bist ja schon fertig mit deinen Zimmern?',
    seiten: {
      sach: 'Du hast deine Zimmer früher als erwartet abgeschlossen.',
      selbst: 'Ich bin selbst noch mitten drin und gestresst.',
      beziehung: 'Ich frage mich, ob du gründlich gearbeitet hast.',
      appell: 'Hilf mir bitte bei meinen Zimmern.'
    },
    ohren: {
      sach: 'Sie stellt fest, dass ich fertig bin.',
      selbst: 'Sie ist im Rückstand und überlastet.',
      beziehung: 'Sie unterstellt mir, ich hätte schludrig gearbeitet.',
      appell: 'Ich soll ihr Hilfe anbieten.'
    }
  }
]
