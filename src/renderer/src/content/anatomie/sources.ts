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
  erc: { title: 'European Resuscitation Council. ERC Guidelines 2021: Basic Life Support', url: 'https://www.erc.edu/' }
} satisfies Record<string, SourceRef>

export type SrcKey = keyof typeof SRC

/** Standard-Metadaten: TA2, BodyParts3D, FMA, Lehrbücher – plus ggf. weitere Quellen. Alles Entwurf. */
export function meta(...extra: SrcKey[]): ContentMeta {
  const keys: SrcKey[] = ['ta2', 'bp3d', 'fma', 'prometheus', 'menche', ...extra]
  return { sources: [...new Set(keys)].map((k) => SRC[k]), stand: '2026-12', status: 'entwurf' }
}
