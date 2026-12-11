import type { RegionId, SetId, SetInfo, SystemId } from './types'

export const SYSTEMS: Record<SystemId, { label: string; topic: string }> = {
  skelett: { label: 'Skelett', topic: 'anatomie.skelett' },
  atmung: { label: 'Atmung', topic: 'anatomie.atmung' },
  'herz-kreislauf': { label: 'Herz-Kreislauf', topic: 'anatomie.herz-kreislauf' },
  verdauung: { label: 'Verdauung', topic: 'anatomie.verdauung' },
  harnsystem: { label: 'Harnsystem', topic: 'anatomie.harnsystem' },
  lymphsystem: { label: 'Lymphatisches System', topic: 'anatomie.lymphsystem' }
}

export const REGIONS: Record<RegionId, string> = {
  kopf: 'Kopf',
  hals: 'Hals',
  thorax: 'Brustkorb',
  wirbelsaeule: 'Wirbelsäule',
  abdomen: 'Bauchraum',
  becken: 'Becken',
  'obere-extremitaet': 'Obere Extremität',
  'untere-extremitaet': 'Untere Extremität'
}

/** Reihenfolge = Anzeige in der Übersicht */
export const SET_INFO: Record<SetId, SetInfo> = {
  skull: {
    id: 'skull', title: 'Schädel', subtitle: 'Hirn- und Gesichtsschädel, 20 Knochen', system: 'skelett',
    layers: [{ id: 'hirnschaedel', label: 'Hirnschädel' }, { id: 'gesichtsschaedel', label: 'Gesichtsschädel' }]
  },
  thorax: {
    id: 'thorax', title: 'Brustkorb & Atmung', subtitle: 'Rippen, Schultergürtel, BWS, Lunge, Atemwege, Zwerchfell', system: 'atmung',
    layers: [
      { id: 'rippen', label: 'Rippen' }, { id: 'schultergürtel', label: 'Brustbein & Schultergürtel' }, { id: 'bws', label: 'Brustwirbel' },
      { id: 'lunge', label: 'Lungenlappen' }, { id: 'atemwege', label: 'Luftröhre & Bronchien' }, { id: 'zwerchfell', label: 'Zwerchfell' }
    ]
  },
  heart: {
    id: 'heart', title: 'Herz & große Gefäße', subtitle: 'Herzwand, Klappen, Aorta, Hohlvenen', system: 'herz-kreislauf',
    layers: [{ id: 'herzwand', label: 'Herzwand' }, { id: 'klappen', label: 'Herzklappen' }, { id: 'gefaesse', label: 'Große Gefäße' }]
  },
  spine: {
    id: 'spine', title: 'Wirbelsäule & Becken', subtitle: 'HWS, BWS, LWS, Kreuzbein, Hüftbeine', system: 'skelett',
    layers: [{ id: 'hws', label: 'Halswirbel' }, { id: 'bws', label: 'Brustwirbel' }, { id: 'lws', label: 'Lendenwirbel' }, { id: 'becken', label: 'Becken' }]
  },
  abdomen: {
    id: 'abdomen', title: 'Bauchorgane', subtitle: 'Leber, Magen, Nieren, Milz, Gallenblase, Speiseröhre, Harnblase', system: 'verdauung',
    layers: [{ id: 'organe', label: 'Organe' }]
  },
  limbs: {
    id: 'limbs', title: 'Lange Röhrenknochen', subtitle: 'Oberarm, Oberschenkel, Schienbein', system: 'skelett',
    layers: [{ id: 'arm', label: 'Arm' }, { id: 'bein', label: 'Bein' }]
  },
  pulse: {
    id: 'pulse', title: 'Pulstaststellen', subtitle: 'Arterien von Kopf bis Fuß, Skelett zur Orientierung', system: 'herz-kreislauf',
    layers: [
      { id: 'puls-kopf', label: 'Tastpulse Kopf & Hals' }, { id: 'puls-arm', label: 'Tastpulse Arm' }, { id: 'puls-bein', label: 'Tastpulse Bein' },
      { id: 'gefaesse', label: 'Verbindende Arterien' },
      { id: 'kopf', label: 'Schädel' }, { id: 'wirbelsaeule', label: 'Wirbelsäule' }, { id: 'schultergürtel', label: 'Schultergürtel' },
      { id: 'arm', label: 'Armskelett' }, { id: 'becken', label: 'Becken' }, { id: 'bein', label: 'Beinskelett' }
    ],
    contextLayers: ['gefaesse', 'kopf', 'wirbelsaeule', 'schultergürtel', 'arm', 'becken', 'bein']
  }
}

export const SET_ORDER: SetId[] = ['skull', 'thorax', 'heart', 'spine', 'abdomen', 'limbs', 'pulse']

export const isSetId = (s: string | undefined): s is SetId => !!s && (SET_ORDER as string[]).includes(s)

export const MODEL_LICENSE = 'BodyParts3D, © Database Center for Life Science (DBCLS), lizenziert unter CC BY-SA 2.1 JP. Modelle vereinfacht und konvertiert.'

/** Ist eine Ebene in diesem Set nur Orientierung (kein Lernziel)? */
export const isContextLayer = (set: SetId, layer: string): boolean => !!SET_INFO[set].contextLayers?.includes(layer)
