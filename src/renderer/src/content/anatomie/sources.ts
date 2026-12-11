import type { ContentMeta, SourceRef } from '@shared/content'

// Nur reale, überprüfbare Quellen. Lehrbuchangaben ohne Auflage/Seite, da nicht einzeln abgeglichen.
export const SRC = {
  ta2: { title: 'FIPAT. Terminologia Anatomica, 2nd ed. Federative International Programme for Anatomical Terminology, 2019', url: 'https://fipat.library.dal.ca/ta2/' },
  bp3d: { title: 'BodyParts3D, Database Center for Life Science (DBCLS) – 3D-Modell und englische Bezeichnung', url: 'https://lifesciencedb.jp/bp3d/', license: 'CC BY-SA 2.1 JP' },
  fma: { title: 'Foundational Model of Anatomy (FMA), Structural Informatics Group, University of Washington – Struktur-ID', url: 'http://si.washington.edu/projects/fma' },
  prometheus: { title: 'Schünke M, Schulte E, Schumacher U. Prometheus LernAtlas der Anatomie. Thieme' },
  menche: { title: 'Menche N (Hrsg.). Biologie Anatomie Physiologie. Elsevier/Urban & Fischer' },
  dnqpDekubitus: { title: 'DNQP. Expertenstandard Dekubitusprophylaxe in der Pflege, 2. Aktualisierung 2017', url: 'https://www.dnqp.de/' },
  dnqpSturz: { title: 'DNQP. Expertenstandard Sturzprophylaxe in der Pflege, 1. Aktualisierung 2013', url: 'https://www.dnqp.de/' },
  dnqpKontinenz: { title: 'DNQP. Expertenstandard Förderung der Harnkontinenz in der Pflege, 1. Aktualisierung 2014', url: 'https://www.dnqp.de/' },
  erc: { title: 'European Resuscitation Council. ERC Guidelines 2021: Basic Life Support', url: 'https://www.erc.edu/' },
  bp3d43: { title: 'BodyParts3D/Anatomography 4.3, Database Center for Life Science (DBCLS) – 3D-Modelle (OBJ) der Arterien und Knochen des Sets Pulstaststellen', url: 'https://lifesciencedb.jp/bp3d/', license: 'CC BY-SA 2.1 JP' },
  ercBls2025: { title: 'Smyth MA, van Goor S, Perkins GD et al. European Resuscitation Council Guidelines 2025 Adult Basic Life Support. Resuscitation 2025;215 Suppl 1:110771', url: 'https://doi.org/10.1016/j.resuscitation.2025.110771' },
  ercAls2025: { title: 'Soar J, Böttiger BW, Nolan JP et al. European Resuscitation Council Guidelines 2025 Adult Advanced Life Support. Resuscitation 2025;215 Suppl 1:110769', url: 'https://doi.org/10.1016/j.resuscitation.2025.110769' },
  rcukIhca2025: { title: 'Resuscitation Council UK. Adult in-hospital resuscitation algorithm 2025 (auf Basis ERC 2025)', url: 'https://www.resus.org.uk/sites/default/files/2025-10/Adult%20in%20hospital%20algorithm%202025.pdf' },
  pflegeHeute: { title: 'Pflege Heute. Elsevier/Urban & Fischer – Kapitel Vitalzeichen: Puls' }
} satisfies Record<string, SourceRef>

export type SrcKey = keyof typeof SRC

/** Standard-Metadaten: TA2, BodyParts3D, FMA, Lehrbücher – plus ggf. weitere Quellen. Alles Entwurf. */
export function meta(...extra: SrcKey[]): ContentMeta {
  const keys: SrcKey[] = ['ta2', 'bp3d', 'fma', 'prometheus', 'menche', ...extra]
  return { sources: [...new Set(keys)].map((k) => SRC[k]), stand: '2026-12', status: 'entwurf' }
}

/** Metadaten für Strukturen, deren Modell nur aus BodyParts3D 4.3 stammt (Set Pulstaststellen) */
export function meta43(...extra: SrcKey[]): ContentMeta {
  const keys: SrcKey[] = ['ta2', 'bp3d43', 'fma', 'prometheus', 'menche', ...extra]
  return { sources: [...new Set(keys)].map((k) => SRC[k]), stand: '2026-12', status: 'entwurf' }
}
