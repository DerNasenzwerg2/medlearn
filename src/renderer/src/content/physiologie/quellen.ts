// Quellen des Moduls „Physiologie“. Nur reale Werke; Auflage/Seite bewusst weggelassen, wo nicht sicher.
// Alle Texte sind eigene, vereinfachte Formulierungen für Pflege-Auszubildende.
import type { ContentMeta, SourceRef } from '../../../../shared/content'

export const STAND = '2026-12'

export const Q = {
  schmidt: { title: 'Schmidt R. F., Lang F., Heckmann M. (Hrsg.): Physiologie des Menschen mit Pathophysiologie. Springer, Berlin/Heidelberg' },
  silbernagl: { title: 'Silbernagl S., Despopoulos A.: Taschenatlas Physiologie. Thieme, Stuttgart' },
  pape: { title: 'Pape H.-C., Kurtz A., Silbernagl S. (Hrsg.): Physiologie. Thieme, Stuttgart' },
  huch: { title: 'Huch R., Jürgens K. D. (Hrsg.): Mensch Körper Krankheit. Elsevier, München' },
  menche: { title: 'Menche N. (Hrsg.): Biologie Anatomie Physiologie. Elsevier, München' },
  kenhubErregung: {
    title: 'Kenhub: Erregungsbildungs- und -leitungssystem des Herzens (Eigenfrequenzen; abgerufen 12/2026)',
    url: 'https://www.kenhub.com/de/library/anatomie/erregungsbildungs-und-leitungssystem-des-herzens'
  },
  loyolaGas: {
    title: 'Loyola University Chicago, Stritch School of Medicine: Pulmonary Physiology – Gas Exchange (Partialdrücke, Kontaktzeit; abgerufen 12/2026)',
    url: 'https://stritch.luc.edu/lumen/meded/medicine/pulmonar/physio/pf3.htm'
  }
} satisfies Record<string, SourceRef>

export const meta = (...sources: SourceRef[]): ContentMeta => ({ sources, stand: STAND, status: 'entwurf' })

export const SCHEMATISCH = 'Schematische Animation: Formen, Farben und Zeitverhältnisse sind vereinfacht und dienen dem Verständnis – keine maßstabsgetreue Darstellung.'
