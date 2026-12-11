// Definition der GLB-Sets. Nur Strukturen, deren STL in BodyParts3D vorliegt, landen im Modell.
// group = Ebene im Atlas (zum gemeinsamen Ein-/Ausblenden).
// maxTris = Obergrenze Dreiecke pro Struktur; error = zulässiger Vereinfachungsfehler (relativ zur Ausdehnung).
//
// source: 'obj' → Meshes aus BodyParts3D/Anatomography 4.3 (OBJ, Dateien FJxxxx_…obj). Ein Knoten kann aus
// mehreren FJ-Dateien zusammengesetzt sein (obj: [...]); Name = FMA-ID des Ganzen (z. B. Skelett der Hand).
// Die 4.3-Meshes liegen in einem anderen Koordinatenbezug als die STL-Sammlung (abweichende Modellversion),
// daher stammt ein OBJ-Set vollständig aus 4.3 – Knochen und Gefäße passen so exakt zueinander.
//
// tast = Regel für den Tastpunkt einer Pulstaststelle (Berechnung in build-models.mjs, Koordinaten in mm der Quelle):
//   { level: { ref: 'FJxxxx', end: 'min'|'max', offset: mm } } → Horizontalebene relativ zum unteren/oberen Ende
//       eines Referenzknochens; Tastpunkt = Mittelpunkt des Gefäßquerschnitts in dieser Höhe.
//   { t: 0…1 } → Anteil der Gefäßlänge entlang der Hauptachse, gemessen vom herznahen (proximalen) Ende.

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

/* ---------------- Pulstaststellen (BodyParts3D 4.3, OBJ) ---------------- */

const o = (group, id, obj, extra = {}) => ({ id, group, obj, ...extra })
const HAND_R = ['FJ1245', 'FJ3193', 'FJ3194', 'FJ3196', 'FJ3197', 'FJ3198', 'FJ3292', 'FJ3303', 'FJ3304', 'FJ3306', 'FJ3322', 'FJ3323', 'FJ3325', 'FJ3326', 'FJ3327', 'FJ3350', 'FJ3352', 'FJ3354', 'FJ3356', 'FJ3358', 'FJ3361', 'FJ3367', 'FJ3374', 'FJ3382', 'FJ3383', 'FJ3388', 'FJ3390']
const HAND_L = ['FJ3183', 'FJ3184', 'FJ3186', 'FJ3187', 'FJ3188', 'FJ3240', 'FJ3243', 'FJ3246', 'FJ3249', 'FJ3252', 'FJ3257', 'FJ3261', 'FJ3268', 'FJ3276', 'FJ3278', 'FJ3283', 'FJ3284', 'FJ3285', 'FJ3291', 'FJ3296', 'FJ3297', 'FJ3299', 'FJ3313', 'FJ3314', 'FJ3316', 'FJ3317', 'FJ3318']
const FOOT_R = ['FJ3189', 'FJ3190', 'FJ3191', 'FJ3192', 'FJ3195', 'FJ3300', 'FJ3301', 'FJ3302', 'FJ3305', 'FJ3308', 'FJ3310', 'FJ3319', 'FJ3320', 'FJ3321', 'FJ3324', 'FJ3351', 'FJ3353', 'FJ3355', 'FJ3357', 'FJ3359', 'FJ3360', 'FJ3364', 'FJ3370', 'FJ3373', 'FJ3377', 'FJ3385']
const FOOT_L = ['FJ3179', 'FJ3180', 'FJ3181', 'FJ3182', 'FJ3185', 'FJ3241', 'FJ3244', 'FJ3247', 'FJ3250', 'FJ3253', 'FJ3256', 'FJ3258', 'FJ3264', 'FJ3267', 'FJ3271', 'FJ3280', 'FJ3293', 'FJ3294', 'FJ3295', 'FJ3298', 'FJ3307', 'FJ3311', 'FJ3312', 'FJ3315', 'FJ3328', 'FJ3329']
// Schädelknochen (ohne Zungenbein, Augen, Bänder); Wirbelsäule: C1–L5 + Kreuzbein (ohne Bandscheiben)
const SKULL = ['FJ3200', 'FJ3274', 'FJ3380', 'FJ3309', 'FJ3281', 'FJ3386', 'FJ3394', 'FJ3287', 'FJ3392', 'FJ3269', 'FJ3375', 'FJ3289', 'FJ6383', 'FJ6470']
const VERTEBRAE = [...Array.from({ length: 24 }, (_, i) => `FJ${3154 + i}`), 'FJ3393']

SETS.push({
  id: 'pulse', source: 'obj', maxTris: 2500, error: 0.004,
  parts: [
    // Pulstaststellen (Lernziele). Nicht vorhanden in 4.3: linke A. carotis communis (FJ1682M ist trotz Namens
    // das Spiegelbild der rechten A. carotis interna), linke A. facialis, linke A. temporalis superficialis.
    o('puls-kopf', 'FMA69325', ['FJ4986'], { maxTris: 2400, tast: { t: 0.55 } }), // FJ3564 = ältere, kürzere Darstellung desselben Gefäßes (versetzt) → nicht übernommen
    o('puls-kopf', 'FMA79429', ['FJ5197'], { maxTris: 2000, tast: { level: { ref: 'FJ3392', end: 'min', offset: 20 } } }),
    o('puls-kopf', 'FMA66450', ['FJ5084'], { maxTris: 2000, tast: { t: 0.5 } }),
    o('puls-arm', 'FMA22655', ['FJ2268'], { tast: { t: 0.75 } }),
    o('puls-arm', 'FMA22656', ['FJ2216'], { tast: { t: 0.75 } }),
    o('puls-arm', 'FMA22691', ['FJ2271'], { tast: { level: { ref: 'FJ3368', end: 'min', offset: 15 } } }),
    o('puls-arm', 'FMA22692', ['FJ2219'], { tast: { level: { ref: 'FJ3262', end: 'min', offset: 15 } } }),
    o('puls-arm', 'FMA66625', ['FJ2294'], { maxTris: 3500, tast: { level: { ref: 'FJ3349', end: 'min', offset: 20 } } }),
    o('puls-arm', 'FMA66626', ['FJ2242'], { maxTris: 3500, tast: { level: { ref: 'FJ3277', end: 'min', offset: 20 } } }),
    o('puls-arm', 'FMA66623', ['FJ2310'], { maxTris: 3500, tast: { level: { ref: 'FJ3391', end: 'min', offset: 20 } } }),
    o('puls-arm', 'FMA66624', ['FJ2258'], { maxTris: 3500, tast: { level: { ref: 'FJ3286', end: 'min', offset: 20 } } }),
    o('puls-bein', 'FMA20731', ['FJ2143'], { tast: { t: 0.07 } }), // FJ2127 gehört laut FMA2Obj zur A. profunda femoris
    o('puls-bein', 'FMA20732', ['FJ2074'], { tast: { t: 0.07 } }),
    o('puls-bein', 'FMA77380', ['FJ2170'], { tast: { level: { ref: 'FJ3387', end: 'max', offset: 10 } } }),
    o('puls-bein', 'FMA77381', ['FJ2086'], { tast: { level: { ref: 'FJ3282', end: 'max', offset: 10 } } }),
    o('puls-bein', 'FMA66426', ['FJ2172'], { maxTris: 3000, tast: { level: { ref: 'FJ3387', end: 'min', offset: 25 } } }),
    o('puls-bein', 'FMA66427', ['FJ2087'], { maxTris: 3000, tast: { level: { ref: 'FJ3282', end: 'min', offset: 25 } } }),
    o('puls-bein', 'FMA43916', ['FJ2055'], { tast: { t: 0.35 } }),
    o('puls-bein', 'FMA43917', ['FJ2073'], { tast: { t: 0.35 } }),
    // verbindende Arterien (Orientierung)
    o('gefaesse', 'FMA3736', ['FJ3413']), o('gefaesse', 'FMA3768', ['FJ3411']), o('gefaesse', 'FMA3784', ['FJ3427'], { maxTris: 3000 }),
    o('gefaesse', 'FMA69316', ['FJ3417']), o('gefaesse', 'FMA69318', ['FJ3579']), o('gefaesse', 'FMA69319', ['FJ3479']),
    o('gefaesse', 'FMA66531', ['FJ4989']),
    o('gefaesse', 'FMA69383', ['FJ3565']), o('gefaesse', 'FMA69384', ['FJ3464']), o('gefaesse', 'FMA69390', ['FJ3567']), o('gefaesse', 'FMA69391', ['FJ3466']),
    o('gefaesse', 'FMA66424', ['FJ2130'], { maxTris: 3000 }), o('gefaesse', 'FMA66425', ['FJ2065'], { maxTris: 3000 }),
    o('gefaesse', 'FMA22835', ['FJ2300']), o('gefaesse', 'FMA22837', ['FJ2248']),
    // Knochen zur Orientierung (keine Lernziele in diesem Set)
    o('kopf', 'FMA46565', SKULL, { maxTris: 1800 }),
    o('wirbelsaeule', 'FMA13478', VERTEBRAE, { maxTris: 400 }),
    o('schultergürtel', 'FMA13322', ['FJ3362']), o('schultergürtel', 'FMA13323', ['FJ3237']),
    o('schultergürtel', 'FMA13395', ['FJ3384']), o('schultergürtel', 'FMA13396', ['FJ3279']),
    o('arm', 'FMA23130', ['FJ3368']), o('arm', 'FMA23131', ['FJ3262']),
    o('arm', 'FMA23464', ['FJ3349']), o('arm', 'FMA23465', ['FJ3277']),
    o('arm', 'FMA23467', ['FJ3391']), o('arm', 'FMA23468', ['FJ3286']),
    o('arm', 'FMA24167', HAND_R, { maxTris: 160 }), o('arm', 'FMA24168', HAND_L, { maxTris: 160 }),
    o('becken', 'FMA16586', ['FJ3152']), o('becken', 'FMA16587', ['FJ3288']),
    o('bein', 'FMA24474', ['FJ3365']), o('bein', 'FMA24475', ['FJ3259']),
    o('bein', 'FMA24477', ['FJ3387']), o('bein', 'FMA24478', ['FJ3282']),
    o('bein', 'FMA24480', ['FJ3366']), o('bein', 'FMA24481', ['FJ3260']),
    o('bein', 'FMA24224', FOOT_R, { maxTris: 160 }), o('bein', 'FMA24225', FOOT_L, { maxTris: 160 })
  ]
})
