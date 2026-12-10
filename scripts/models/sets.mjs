// Definition der GLB-Sets. Nur Strukturen, deren STL in BodyParts3D vorliegt, landen im Modell.
// group = Ebene im Atlas (zum gemeinsamen Ein-/Ausblenden).
// maxTris = Obergrenze Dreiecke pro Struktur; error = zulässiger Vereinfachungsfehler (relativ zur Ausdehnung).

const p = (group, ...ids) => ids.map((id) => ({ id, group }))

const ribsR = ['FMA7857', 'FMA7882', 'FMA7909', 'FMA7957', 'FMA8066', 'FMA8175', 'FMA8229', 'FMA8283', 'FMA8364', 'FMA8445', 'FMA8531', 'FMA8533']
const ribsL = ['FMA7987', 'FMA8012', 'FMA8039', 'FMA8148', 'FMA8093', 'FMA8202', 'FMA8256', 'FMA8310', 'FMA8391', 'FMA8472', 'FMA8532', 'FMA8534']
const cervical = ['FMA12519', 'FMA12520', 'FMA12521', 'FMA12522', 'FMA12523', 'FMA12524', 'FMA12525']
const thoracic = ['FMA9165', 'FMA9187', 'FMA9209', 'FMA9248', 'FMA9922', 'FMA9945', 'FMA9968', 'FMA9991', 'FMA10014', 'FMA10037', 'FMA10059', 'FMA10081']
const lumbar = ['FMA13072', 'FMA13073', 'FMA13074', 'FMA13075', 'FMA13076']

export const SETS = [
  {
    id: 'skull', maxTris: 60000, error: 0.0005,
    parts: [
      ...p('hirnschaedel', 'FMA52734', 'FMA52789', 'FMA52788', 'FMA52735', 'FMA52739', 'FMA52738', 'FMA52736', 'FMA52740'),
      ...p('gesichtsschaedel', 'FMA52893', 'FMA52892', 'FMA53650', 'FMA53649', 'FMA53648', 'FMA53647', 'FMA53646', 'FMA53645', 'FMA53656', 'FMA53655', 'FMA9710', 'FMA52748')
    ]
  },
  {
    id: 'thorax', maxTris: 4500, error: 0.006,
    parts: [
      ...p('rippen', ...ribsR, ...ribsL),
      ...p('schultergürtel', 'FMA7487', 'FMA13322', 'FMA13323', 'FMA13395', 'FMA13396'),
      ...p('bws', ...thoracic),
      ...['FMA7333', 'FMA7383', 'FMA7337', 'FMA7370', 'FMA7371'].map((id) => ({ id, group: 'lunge', maxTris: 11000 })),
      { id: 'FMA7394', group: 'atemwege', maxTris: 8000 },
      { id: 'FMA7409', group: 'atemwege', maxTris: 16000 },
      { id: 'FMA13295', group: 'zwerchfell', maxTris: 18000 }
    ]
  },
  {
    id: 'heart', maxTris: 16000, error: 0.002,
    parts: [
      { id: 'FMA7274', group: 'herzwand', maxTris: 70000 },
      ...p('klappen', 'FMA7234', 'FMA7235', 'FMA7246'),
      ...p('gefaesse', 'FMA3736', 'FMA3768', 'FMA3784', 'FMA4720', 'FMA10951')
    ]
  },
  {
    id: 'spine', maxTris: 9000, error: 0.003,
    parts: [
      ...p('hws', ...cervical),
      ...p('bws', ...thoracic),
      ...p('lws', ...lumbar),
      ...p('becken', 'FMA16202', 'FMA16586', 'FMA16587')
    ]
  },
  {
    id: 'abdomen', maxTris: 12000, error: 0.003,
    parts: p('organe', 'FMA7197', 'FMA7148', 'FMA7204', 'FMA7205', 'FMA7196', 'FMA7202', 'FMA7131', 'FMA15900')
  },
  {
    id: 'limbs', maxTris: 10000, error: 0.003,
    parts: [...p('arm', 'FMA23130', 'FMA23131'), ...p('bein', 'FMA24474', 'FMA24475', 'FMA24477', 'FMA24478')]
  }
]
