// Einheitliches Schema für alle medizinischen/pflegerischen Lerninhalte.
// Jeder Inhalt trägt Quellen, Aktualitätsstand und Prüfstatus (Kap. 20 der Spezifikation).

export type ReviewStatus = 'entwurf' | 'geprueft'

export interface SourceRef {
  /** Kurzzitat, z. B. "Schulz von Thun F. Miteinander reden 1. Rowohlt" */
  title: string
  url?: string
  /** Lizenz, falls Inhalte/Medien übernommen wurden */
  license?: string
}

export interface ContentMeta {
  sources: SourceRef[]
  /** Aktualitätsstand im Format JJJJ-MM */
  stand: string
  status: ReviewStatus
  /** Wer hat fachlich geprüft (nur bei status = 'geprueft') */
  reviewedBy?: string
}
