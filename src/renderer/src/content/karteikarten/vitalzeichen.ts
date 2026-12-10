import type { BuiltinDeck } from './types'

/**
 * Nur Grundlagen und Normbereiche gesunder Erwachsener in üblicher Lehrbuchform.
 * Bewusst keine Therapie- oder Dosierungsempfehlungen.
 */
export const vitalzeichen: BuiltinDeck = {
  id: 'builtin-vitalzeichen',
  version: 1,
  name: 'Vitalzeichen – Grundlagen',
  description: 'Puls, Atmung, Blutdruck, Temperatur und Sauerstoffsättigung: Begriffe, Messung und Normbereiche Erwachsener.',
  color: '#f5a524',
  meta: {
    sources: [
      { title: 'Thiemes Pflege. Das Lehrbuch für Pflegende in der Ausbildung. Stuttgart: Thieme.' },
      { title: 'I care Pflege. Stuttgart: Thieme.' },
      { title: 'Williams B, Mancia G et al. 2018 ESC/ESH Guidelines for the management of arterial hypertension. Eur Heart J. 2018;39(33):3021–3104.', url: 'https://doi.org/10.1093/eurheartj/ehy339' }
    ],
    stand: '2026-12',
    status: 'entwurf'
  },
  cards: [
    { id: 'kk-vit-01', kind: 'basic', src: 1, tags: ['Grundbegriffe'],
      front: 'Welche vier klassischen Vitalzeichen werden unterschieden?',
      back: 'Puls bzw. Herzfrequenz, Blutdruck, Atmung und Körpertemperatur. Häufig ergänzt um Sauerstoffsättigung und Bewusstseinslage.' },
    { id: 'kk-vit-02', kind: 'cloze', src: 1, tags: ['Puls'],
      front: 'Der Ruhepuls gesunder Erwachsener liegt etwa bei {{c1::60–100}} Schlägen pro Minute.',
      back: 'Ausdauertrainierte Personen können darunter liegen.' },
    { id: 'kk-vit-03', kind: 'basic', src: 1, tags: ['Puls'],
      front: 'Was bedeuten Tachykardie und Bradykardie bei Erwachsenen?',
      back: 'Tachykardie: Herzfrequenz über 100/min. Bradykardie: Herzfrequenz unter 60/min.' },
    { id: 'kk-vit-04', kind: 'basic', src: 1, tags: ['Puls'],
      front: 'Welche Merkmale werden bei der Pulsmessung beurteilt?',
      back: 'Frequenz, Rhythmus (regelmäßig oder unregelmäßig) und Qualität (Füllung und Spannung).' },
    { id: 'kk-vit-05', kind: 'basic', src: 1, tags: ['Puls'],
      front: 'Was ist ein Pulsdefizit?',
      back: 'Die Differenz zwischen der am Herzen gemessenen Herzfrequenz und dem peripher getasteten Puls. Nicht jede Herzaktion erzeugt eine tastbare Pulswelle, z. B. bei Vorhofflimmern.' },
    { id: 'kk-vit-06', kind: 'basic', src: 2, tags: ['Puls', 'Messung'],
      front: 'Wo wird der Puls im Alltag meist getastet?',
      back: 'An der A. radialis am Handgelenk auf der Daumenseite.' },
    { id: 'kk-vit-07', kind: 'cloze', src: 1, tags: ['Atmung'],
      front: 'Die Atemfrequenz Erwachsener in Ruhe liegt etwa bei {{c1::12–20}} Atemzügen pro Minute.',
      back: 'Die Angaben in Lehrbüchern variieren leicht.' },
    { id: 'kk-vit-08', kind: 'basic', src: 1, tags: ['Atmung', 'Grundbegriffe'],
      front: 'Was bedeuten Tachypnoe, Bradypnoe, Apnoe und Dyspnoe?',
      back: 'Tachypnoe: beschleunigte Atmung. Bradypnoe: verlangsamte Atmung. Apnoe: Atemstillstand. Dyspnoe: erschwerte Atmung bzw. Atemnot.' },
    { id: 'kk-vit-09', kind: 'basic', src: 1, tags: ['Atmung'],
      front: 'Was kennzeichnet die Kussmaul-Atmung?',
      back: 'Regelmäßige, deutlich vertiefte Atemzüge. Typisch bei metabolischer Azidose, z. B. bei diabetischer Ketoazidose.' },
    { id: 'kk-vit-10', kind: 'basic', src: 1, tags: ['Atmung'],
      front: 'Was kennzeichnet die Cheyne-Stokes-Atmung?',
      back: 'Periodisch an- und abschwellende Atemtiefe mit Atempausen dazwischen.' },
    { id: 'kk-vit-11', kind: 'basic', src: 1, tags: ['Blutdruck', 'Grundbegriffe'],
      front: 'Was geben der systolische und der diastolische Blutdruck an?',
      back: 'Systolisch: der höchste arterielle Druck während der Kontraktion des Herzens. Diastolisch: der niedrigste Druck während der Erschlaffung. Angabe in mmHg.' },
    { id: 'kk-vit-12', kind: 'cloze', src: 3, tags: ['Blutdruck'],
      front: 'Nach der ESC/ESH-Leitlinie liegt eine Hypertonie bei Praxismessung ab {{c1::140/90 mmHg}} vor.',
      back: 'Für eine Diagnose reicht eine Einzelmessung nicht aus.' },
    { id: 'kk-vit-13', kind: 'basic', src: 1, tags: ['Blutdruck', 'Grundbegriffe'],
      front: 'Was ist die Blutdruckamplitude?',
      back: 'Die Differenz zwischen systolischem und diastolischem Blutdruck.' },
    { id: 'kk-vit-14', kind: 'basic', src: 2, tags: ['Blutdruck', 'Messung'],
      front: 'Was passiert, wenn die Blutdruckmanschette nicht zum Oberarmumfang passt?',
      back: 'Eine zu kleine Manschette ergibt falsch hohe, eine zu große falsch niedrige Werte.' },
    { id: 'kk-vit-15', kind: 'basic', src: 1, tags: ['Blutdruck', 'Messung'],
      front: 'Welche Bedeutung haben die Korotkow-Geräusche?',
      back: 'Bei der auskultatorischen Messung entspricht das erste hörbare Geräusch dem systolischen, das Verschwinden der Geräusche dem diastolischen Wert.' },
    { id: 'kk-vit-16', kind: 'cloze', src: 1, tags: ['Temperatur'],
      front: 'Subfebrile Temperatur: {{c1::37,5–38,0 °C}}; Fieber: über {{c2::38,0 °C}}.',
      back: 'Grenzwerte hängen vom Messort ab; Lehrbuchangaben variieren leicht.' },
    { id: 'kk-vit-17', kind: 'basic', src: 1, tags: ['Temperatur', 'Messung'],
      front: 'Wie verhalten sich rektal und axillär gemessene Temperatur zueinander?',
      back: 'Die rektale Messung kommt der Körperkerntemperatur am nächsten. Axillär gemessene Werte liegen etwa 0,5 °C darunter.' },
    { id: 'kk-vit-18', kind: 'basic', src: 2, tags: ['Sauerstoffsättigung', 'Messung'],
      front: 'Was misst die Pulsoxymetrie, und welche Fehlerquellen gibt es?',
      back: 'Die Sauerstoffsättigung des Hämoglobins (SpO₂), bei Gesunden in Ruhe meist etwa 95–100 %. Fehlerquellen: kalte Finger bzw. Minderdurchblutung, Nagellack, Bewegung; bei Kohlenmonoxidvergiftung falsch hohe Werte.' }
  ]
}
