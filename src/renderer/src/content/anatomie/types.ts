import type { ContentMeta } from '@shared/content'

/** GLB-Sets unter public/models/<set>.glb (erzeugt von scripts/build-models.mjs) */
export type SetId = 'skull' | 'thorax' | 'heart' | 'spine' | 'abdomen' | 'limbs' | 'pulse'

export type SystemId = 'skelett' | 'atmung' | 'herz-kreislauf' | 'verdauung' | 'harnsystem' | 'lymphsystem'

export type RegionId = 'kopf' | 'hals' | 'thorax' | 'wirbelsaeule' | 'abdomen' | 'becken' | 'obere-extremitaet' | 'untere-extremitaet'

export type Side = 'rechts' | 'links'

/** Eine anatomische Struktur des 3D-Atlas. id = FMA-ID (= Knotenname im GLB). */
export interface Structure {
  id: string
  /** Sets, in denen die Struktur als Mesh vorkommt */
  sets: SetId[]
  /** Ebene im Atlas (zum gemeinsamen Ein-/Ausblenden), siehe SET_INFO[set].layers */
  layer: string
  system: SystemId
  region: RegionId
  /** deutscher Name ohne Seitenangabe (Lernbegriff) */
  de: string
  /** lateinischer Name nach Terminologia Anatomica, ohne Seitenangabe (Lernbegriff) */
  la: string
  /** englischer Name (FMA/BodyParts3D) */
  en: string
  side?: Side
  /** weitere akzeptierte Eingaben (Kurzformen, Synonyme); de und la sind immer akzeptiert */
  synonyms: { de: string[]; la: string[] }
  lage: string
  funktion: string
  /** benachbarte bzw. gelenkig verbundene Strukturen (IDs dieses Katalogs) */
  nachbarn: string[]
  klinik?: string
  pflege?: string
  krankheitsbilder?: string[]
  /** kurze, gesicherte Wortherkunft */
  herkunft?: string
  /** Pulstaststelle (nur Arterien, an denen der Puls getastet wird) */
  puls?: PulsInfo
  meta: ContentMeta
}

export interface PulsInfo {
  /** wo genau getastet wird (Landmarke) */
  stelle: string
  /** wie getastet wird */
  technik: string
  /** klinische bzw. pflegerische Bedeutung dieser Taststelle */
  hinweis?: string
}

export interface LayerInfo { id: string; label: string }

export interface SetInfo {
  id: SetId
  title: string
  subtitle: string
  system: SystemId
  layers: LayerInfo[]
  /** Ebenen, die in diesem Set nur der Orientierung dienen (z. B. Knochen bei den Pulstaststellen): keine Lernziele */
  contextLayers?: string[]
}
