// Små undervisningsanimationer til vend-kortet i "Brug" (pilot, 8. dec. 2026).
// Når kortet vendes, spiller en 3D-scene af den rigtige handling med lyd, og Jeppe læser handlingen og begrundelsen op.
// Scenen, lydene og stemmen kører på samme ur, så bevægelsen passer til det, der bliver sagt.
// Piloten er kun slået til med ?anim=1 (huskes på enheden), indtil den er godkendt.

const learner = (x, z, extra = {}) => ({ t: 'car', learner: true, x, z, ...extra });
// fælles udseende: den malede sommerhimmel og et klart blåt dis i horisonten (våd asfalt, spec.wet, kun i scener med regn)
const LOOK = { sky: 'sky-anim', look: { fogColor: 0x8FCBEE, fog: [60, 140] } };

// x: tværs over vejen (højre = +), z: langs vejen (fremad = -), retning: PI/2 = fremad, 0 = mod højre. Tider i sekunder.
export const LESSON_ANIMS = {
  // Højresving med en cyklist ved bilens højre baghjørne: vent, til cyklisten er forbi, og sving så.
  'sving-cykel': {
    duration: 9.4,
    spec: {
      ...LOOK, road: 'junction', jz: -10, buildings: [{ n: 'bakery', x: -14, z: -19, h: 7.5 }, { n: 'yellowhouse', x: -6.5, z: -19, h: 7 }, { n: 'bikeshop', x: 12, z: -19, h: 7.5 }, { n: 'hotdog', x: -6.4, z: -3, h: 3.6, face: true }],  extras: { cyclePath: true, street: true },
      actors: [learner(1.7, -3, { id: 'me', signal: 'R' }), { t: 'cyclist', id: 'bike', x: 4.9, z: 1.5 },
        // liv i gaden: en mor med barnevogn, en hund og en modkørende bil
        { t: 'person', p: 'pram-mum', id: 'mum', walk: true, x: -6, z: -26 }, { t: 'person', p: 'dog-dachshund', x: 7.6, z: -17 },
        { t: 'car', kind: 'hatch', id: 'oncoming', x: -1.7, z: -45, color: '#3F5F73' }],
      cam: { pos: [9.5, 9, 9], look: [3, 0, -6] }
    },
    cam: [[0, 11, 5, 12, 2, 1, -5], [4.4, 9.5, 4.6, 8.5, 3, 0.8, -6], [9.4, 8, 4.4, 4, 5, 0.6, -9]],
    tracks: {
      bike: [[0, 4.9, 1.5], [9.4, 4.9, -48]], // cyklisten kører jævnt ligeud forbi bilen og videre, i stedet for at bremse op midt på stien
      mum: [[0, -6, -26], [9.4, -6, -17]],
      oncoming: [[0, -1.7, -45, -Math.PI / 2], [5.2, -1.7, 22, -Math.PI / 2], [9.4, -1.7, 76, -Math.PI / 2]],
      me: [[0, 1.7, -3, Math.PI / 2], [4.4, 1.7, -3, Math.PI / 2], [5.6, 2.1, -6.2, 1.35], [6.6, 4.4, -8.0, 0.55], [7.8, 7.6, -8.4, 0.05], [9.4, 14, -8.4, 0]]
    },
    sounds: [[0, 'anim-ambience', 0.5], [0, 'anim-tick', 1.8, 0.76, 10], [1.2, 'anim-bell', 0.7]]
  },
  // Lastbilen trækker mod venstre før et højresving: bliv bagved og uden for svingområdet, til den er færdig.
  tunge: {
    duration: 13.4,
    spec: {
      ...LOOK, road: 'junction', jz: -22, buildings: [{ n: 'tyres', x: -12.5, z: -30.5, h: 5.5 }, { n: 'yellowhouse', x: -5.5, z: -30.5, h: 7 }, { n: 'kiosk', x: 10, z: -30.5, h: 5.5 }, { n: 'bakery', x: -8.6, z: -12, h: 7.5, ry: Math.PI / 2 }, { n: 'hotdog', x: -6.4, z: 0, h: 3.6, face: true }, { n: 'hedge', x: 13, z: -14.4, h: 1.1, depth: 1 }, { n: 'hedge', x: 21, z: -14.4, h: 1.1, depth: 1 }],  extras: { yieldSign: true, yieldLeft: true, street: true },
      actors: [learner(1.7, 8, { id: 'me' }), { t: 'car', kind: 'lorry', id: 'lorry', x: 1.7, z: -8, color: '#3F5F73', signal: 'R' },
        // liv i gaden: en løber, en ældre dame med rollator og en modkørende bil, når lastbilen er væk
        { t: 'person', p: 'jogger-headphones', id: 'jog', walk: true, x: -6.2, z: -12 }, { t: 'person', p: 'granny-rollator', id: 'gran', walk: true, x: 6.4, z: -34 },
        { t: 'car', kind: 'bus', id: 'oncoming', x: -1.7, z: -70 },
        // en scooter på sidevejen holder for os ved hajtænderne
        { t: 'car', kind: 'scooter', x: -7, z: -20.3, rot: 0 }],
      // hjørnet til højre er en lille lomme-park: lav nok til, at lastbilens sving kan ses hen over den
      props: [['planter', 10, -5, 1.3], ['planter', 10, -1, 1.3], ['planter', 13.6, -7.5, 1.3], ['bench', 12.4, -3, 1.1], ['bench', 15.5, 0.5, 1.1], ['bikes', 10.4, 4, 1.2],
        ['bin', 12.2, 1.2, 1.2], ['planter', 14, 3.5, 1.3], ['tree-linden', 16.2, -11.5, 5.6], ['tree-tall', 18.5, -5, 7], ['tree-linden', 17, 3, 5.2], ['tree-linden', 20, 9, 5.4]],
      cam: { pos: [12, 16, 25], look: [3, 0, -7] }
    },
    cam: [[0, 13, 10, 24, 2, 0.5, -6], [8.2, 12, 9.5, 20, 4, 0.5, -10], [13.4, 9, 7, 10, 2, 0.5, -18]],
    tracks: {
      lorry: [[0, 1.7, -8, Math.PI / 2], [2.2, 0.6, -12.5, Math.PI / 2 + 0.05], [3.6, 0.9, -16.5, Math.PI / 2], [5.2, 4.5, -21.4, 0.75], [6.6, 11, -20.6, 0.12], [8.2, 17, -20.3, 0], [13.4, 40, -20.3, 0]],
      me: [[0, 1.7, 8, Math.PI / 2], [8.2, 1.7, 8, Math.PI / 2], [13.4, 1.7, -28, Math.PI / 2]],
      jog: [[0, -6.2, -12], [13.4, -6.2, 14]],
      gran: [[0, 6.4, -34], [13.4, 6.4, -29]],
      oncoming: [[0, -1.7, -150, -Math.PI / 2], [13.4, -1.7, 4, -Math.PI / 2]]
    },
    sounds: [[0, 'anim-ambience', 0.45], [0, 'anim-truck', 0.8]]
  },
  // Rødt lys, en ambulance kommer bagfra i venstre bane: bliv holdende og kør ikke over stoplinjen.
  udrykning: {
    duration: 11.3,
    spec: {
      ...LOOK, road: 'junction', jz: -16, buildings: [{ n: 'yellowhouse', x: -14, z: -24.8, h: 7 }, { n: 'bikeshop', x: 12, z: -24.8, h: 7.5 }, { n: 'tyres', x: 19, z: -24.8, h: 5.5 }, { n: 'kiosk', x: -10.8, z: -6, h: 5.5, ry: Math.PI / 2 }],  extras: { trafficLight: 'red', allSignals: true, lanes: 2, street: true, pigeons: { x: -7.6, z: -1.5, t: 3.3 }, laneArrows: [['arrow-both-left', 1.4], ['arrow-both', 4.2], ['arrow-both-left', -1.4, -1], ['arrow-both', -4.2, -1]] },
      actors: [learner(4.3, -5, { id: 'me' }), { t: 'car', kind: 'ambulance', id: 'amb', x: 1.5, z: 40, color: '#F4F5F7', beacons: true },
        // tværtrafikken har grønt, men holder for ambulancen og kører først bagefter; børnehaven venter på hjørnet
        { t: 'car', kind: 'hatch', id: 'cross', x: -12, z: -14.3, color: '#3F5F73' }, { t: 'car', kind: 'bus', x: 4.3, z: 11.5 }, { t: 'person', p: 'kindergarten-group', x: 8.2, z: -10.5 },
        { t: 'person', p: 'phone-walker', id: 'walker', walk: true, x: -7.5, z: 2 }],
      cam: { pos: [11, 7.5, 13], look: [2, 0.5, -6] }
    },
    cam: [[0, 11.5, 5.2, 9, 2, 1, -4], [4.6, 10.5, 5, 6.5, 1.5, 1, -9], [11.3, 10, 5, 5, 0.5, 1, -13]],
    tracks: {
      amb: [[0, 1.5, 40, Math.PI / 2], [1.4, 1.5, 30, Math.PI / 2], [4.6, 1.5, -5, Math.PI / 2], [7.2, 1.5, -45, Math.PI / 2], [11.3, 1.5, -108, Math.PI / 2]],
      me: [[0, 4.3, -5, Math.PI / 2], [11.3, 4.3, -5, Math.PI / 2]],
      cross: [[0, -12, -14.3, 0], [6.2, -12, -14.3, 0], [11.3, 26, -14.3, 0]],
      walker: [[0, -7.5, 2], [11.3, -7.5, -8]]
    },
    sounds: [[0, 'anim-ambience', 0.4], [0.1, 'anim-siren', 0.9]]
  },
  // Ud af rundkørslen: en cyklist kører videre på stien rundt, og en mor med barnevogn går ud i fodgængerfeltet. Hold tilbage for begge.
  // Rundkørslen er en dansk byrundkørsel: cykelsti og fortov rundt om, blåt cykelfelt, fodgængerfelt med helle og hajtænder ved ringen.
  'fodgaenger-rund': {
    duration: 10.3,
    spec: {
      ...LOOK, road: 'roundabout', rz: -14, buildings: [{ n: 'bakery', x: 27, z: -27, h: 7.5 }, { n: 'bikeshop', x: 37.5, z: -27, h: 7.5 }, { n: 'yellowhouse', x: -28, z: -1, h: 7, ry: Math.PI }],
      extras: { street: true },
      actors: [learner(2.0, 20, { id: 'me', signal: 'R' }), { t: 'cyclist', id: 'bike', x: 4.85, z: 8 },
        { t: 'person', p: 'pram-mum', id: 'mum', walk: true, x: 17.6, z: -6.5 }, { t: 'person', p: 'dog-dachshund', x: -8.4, z: 5 },
        { t: 'car', kind: 'hatch', id: 'other', x: -2.0, z: -48, color: '#3F5F73' }],
      cam: { pos: [24, 13, 8], look: [6, 0, -8] }
    },
    cam: [[0, 24, 13, 8, 6, 0, -8], [5, 30, 9.5, -2, 10, 0, -14], [10.3, 33, 8, -7, 12, 0, -15]],
    tracks: {
      me: [[0, 2.0, 20, Math.PI / 2], [2.6, 2.0, 2, Math.PI / 2], [3.4, 2.6, -2.4, 1.35], [4.3, 5.8, -6.6, 0.8], [5.2, 9.8, -12.1, 0.05], [7.0, 9.8, -12.1, 0.05], [8.1, 14, -12.1, 0], [10.3, 30, -12.1, 0]],
      bike: [[0, 4.85, 13], [3.1, 4.85, -1.4], [4.6, 11.06, -6.26], [6.1, 13.50, -14.00], [7.6, 11.06, -21.74], [9.1, 4.85, -26.6], [10.3, 4.85, -32]],
      mum: [[0, 17.6, -6.5], [10.3, 17.6, -21]],
      other: [[0, -2.0, -48, -Math.PI / 2], [2.4, -2.0, -30, -Math.PI / 2], [3.2, -3.2, -24.5, -2.2], [4.4, -8.6, -17, -1.75], [5.1, -8.6, -11, -1.4], [6.3, -3.2, -3.5, -1.0], [7.0, -2.0, 2, -Math.PI / 2], [10.3, -2.0, 26, -Math.PI / 2]]
    },
    sounds: [[0, 'anim-ambience', 0.5], [0, 'anim-tick', 1.8, 0.76, 13], [5.0, 'anim-bell', 0.7]]
  },
  // Ud fra en tankstation over fortov og cykelsti: hold tilbage, til cyklisten er forbi, og kør så ud.
  ubetinget: {
    duration: 10.2,
    spec: {
      ...LOOK, buildings: [{ n: 'petrol', x: 19, z: -21.5, h: 7 }, { n: 'bakery', x: -14, z: -30, h: 7.5, ry: Math.PI / 2 }],
      extras: { cyclePath: true, street: true, pads: [[17, -12, 14, 17]], gaps: [[-3, -19]] },
      actors: [learner(17, -10, { id: 'me', signal: 'R' }), { t: 'cyclist', id: 'bike', x: 4.85, z: 18 },
        { t: 'person', p: 'pram-mum', id: 'mum', walk: true, x: -6, z: -32 }, { t: 'car', kind: 'hatch', id: 'oncoming', x: -1.7, z: -70, color: '#3F5F73' }],
      cam: { pos: [-5, 8, 6], look: [13, 0.6, -13] }
    },
    cam: [[0, -5, 8, 6, 13, 0.6, -13], [5, -4, 7.5, 4, 10, 0.6, -13], [10.2, -3, 8, 0, 5, 0.6, -18]],
    tracks: {
      me: [[0, 17, -10, Math.PI], [2.4, 12.9, -10, Math.PI], [4.8, 12.9, -10, Math.PI], [6.2, 9.2, -10, Math.PI], [7.4, 5.2, -10.6, 2.55], [8.6, 2.4, -13.6, 1.85], [10.2, 1.7, -22, Math.PI / 2]],
      bike: [[0, 4.85, 18], [7, 4.85, -36], [10.2, 4.85, -60]],
      mum: [[0, -6, -32], [10.2, -6, -22]],
      oncoming: [[0, -1.7, -70, -Math.PI / 2], [10.2, -1.7, 20, -Math.PI / 2]]
    },
    sounds: [[0, 'anim-ambience', 0.5], [0, 'anim-tick', 1.8, 0.76, 10], [2.6, 'anim-bell', 0.7]]
  },
  // Stop ved stoplinjen, en hæk skjuler trafikken fra højre: kør langsomt lidt frem, stands igen, og kør først, når vejen er fri.
  stop: {
    duration: 11.4,
    spec: {
      ...LOOK, road: 'junction', jz: -12, buildings: [{ n: 'hedge', x: -15.6, z: -3.8, h: 1.7, ry: Math.PI, depth: 1 }, { n: 'hedge', x: -7.6, z: 3.2, h: 1.7, ry: Math.PI / 2, depth: 1 },
        { n: 'yellowhouse', x: -14, z: -21, h: 7 }, { n: 'kiosk', x: 10, z: -21, h: 5.5 }, { n: 'bikeshop', x: 13, z: -4, h: 7.5, ry: -Math.PI / 2 },
        // husrækker langs sidevejen: bag hækken med forhaver og på den anden side af vejen
        { n: 'row-pastel', x: -24, z: 2, h: 10, ry: Math.PI }, { n: 'row-brick', x: -40.5, z: 2, h: 10, ry: Math.PI }, { n: 'row-brick', x: -29, z: -22, h: 10 }, { n: 'row-pastel', x: -45.5, z: -22, h: 10 }, { n: 'yellowhouse', x: -13.5, z: 13, h: 7, ry: Math.PI / 2 }],
      props: [['tree-linden', -11, 0, 5.6], ['tree-tall', -12.5, 6.5, 7], ['tree-round', -30, 9, 5.4], ['tree-linden', -48, 8, 5.8]],
      extras: { stopLeft: true, noSideZebra: true, street: true, back: 96 },
      actors: [learner(-26, -10.4, { id: 'me', signal: 'R' }), { t: 'car', kind: 'hatch', id: 'cross', x: 1.7, z: 45, color: '#3F5F73' },
        { t: 'person', p: 'jogger-headphones', id: 'jog', walk: true, x: 6.2, z: 6 }],
      cam: { pos: [4, 7.5, -30], look: [-9, 0.6, -8] }
    },
    cam: [[0, 4, 7.5, -30, -9, 0.6, -8], [6, 2, 6.5, -28, -6, 0.6, -6], [11.4, 5, 8, -27, -3, 0.6, -3]],
    tracks: {
      me: [[0, -26, -10.4, 0], [3.0, -8.5, -10.4, 0], [4.4, -8.5, -10.4, 0], [6.0, -7.2, -10.4, 0], [8.6, -7.2, -10.4, 0], [9.6, -4.6, -9.6, -0.5], [10.4, -2.4, -7.2, -1.2], [11.4, -1.7, -2, -Math.PI / 2]],
      cross: [[0, 1.7, 45, Math.PI / 2], [11.4, 1.7, -40, Math.PI / 2]],
      jog: [[0, 6.2, 6], [11.4, 6.2, -14]]
    },
    sounds: [[0, 'anim-ambience', 0.5], [0, 'anim-tick', 1.8, 0.76, 13]]
  },
  // Højre vigepligt i et lille kryds uden tavler: sæt farten ned, og lad bilen fra højre køre først.
  hoejre: {
    duration: 10.0,
    spec: {
      ...LOOK, road: 'junction', jz: -12, buildings: [{ n: 'bakery', x: -14, z: -21, h: 7.5 }, { n: 'yellowhouse', x: -6.5, z: -21, h: 7 }, { n: 'tyres', x: 12, z: -21, h: 5.5 }],
      extras: { street: true },
      actors: [learner(1.7, 14, { id: 'me' }), { t: 'car', kind: 'hatch', id: 'cross', x: 32, z: -13.6, color: '#7C8FA0' },
        { t: 'person', p: 'granny-rollator', id: 'gran', walk: true, x: -6.2, z: -2 }, { t: 'person', p: 'dog-dachshund', x: 7.6, z: -1 }],
      cam: { pos: [9, 7, 16], look: [1, 0.6, -6] }
    },
    cam: [[0, 9, 7, 16, 1, 0.6, -6], [5, 10, 8.5, 11, -1, 0.6, -9], [10, 6, 7, -4, 0, 0.6, -24]],
    tracks: {
      me: [[0, 1.7, 14, Math.PI / 2], [3.4, 1.7, -4.6, Math.PI / 2], [5.6, 1.7, -4.6, Math.PI / 2], [10, 1.7, -40, Math.PI / 2]],
      cross: [[0, 32, -13.6, Math.PI], [10, -40, -13.6, Math.PI]],
      gran: [[0, -6.2, -2], [10, -6.2, 3]]
    },
    sounds: [[0, 'anim-ambience', 0.5]]
  },
  // Grønt uden venstrepil: en modkørende lastbil, der også skal til venstre, skjuler en motorcykel. Vent, til den er forbi.
  venstresving: {
    duration: 11.9,
    spec: {
      ...LOOK, road: 'junction', jz: -16, buildings: [{ n: 'yellowhouse', x: -14, z: -24.8, h: 7 }, { n: 'bikeshop', x: 12, z: -24.8, h: 7.5 }, { n: 'kiosk', x: -10.8, z: -6, h: 5.5, ry: Math.PI / 2 }],
      extras: { trafficLight: 'green', allSignals: true, lanes: 2, street: true, laneArrows: [['arrow-both-left', 1.4], ['arrow-both', 4.2], ['arrow-both-left', -1.4, -1], ['arrow-both', -4.2, -1]] },
      actors: [learner(1.4, 2, { id: 'me', signal: 'L' }), { t: 'car', kind: 'lorry', id: 'van', x: -1.7, z: -33, rot: -Math.PI / 2, color: '#3F5F73', signal: 'L' },
        { t: 'car', kind: 'scooter', id: 'moto', x: -4.2, z: -80, color: '#1F2328' }, { t: 'person', p: 'phone-walker', id: 'walker', walk: true, x: 7.5, z: -2 }],
      cam: { pos: [6, 6, 12], look: [0, 0.8, -12] }
    },
    cam: [[0, 2.5, 9.5, 12, 0, 0.8, -14], [5, 2.5, 9, 1, -1, 0.8, -22], [11.9, 3, 9, -4, -8, 0.8, -22]],
    tracks: {
      me: [[0, 1.4, 2, Math.PI / 2], [3.0, 1.2, -12.6, Math.PI / 2 + 0.05], [3.9, 0.7, -15.4, 1.9], [7.4, 0.7, -15.4, 1.9], [8.6, -1.6, -17.3, 2.6], [10.0, -5.5, -17.6, 3.05], [11.9, -16, -17.6, Math.PI]],
      van: [[0, -1.7, -33, -Math.PI / 2], [11.9, -1.7, -33, -Math.PI / 2]],
      moto: [[0, -4.2, -80, -Math.PI / 2], [11.9, -4.2, 40, -Math.PI / 2]],
      walker: [[0, 7.5, -2], [11.9, 7.5, -12]]
    },
    sounds: [[0, 'anim-ambience', 0.45], [0, 'anim-tick', 1.8, 0.76, 14]]
  }
};

// Husenes 3D-krop bag den tegnede facade, målt på billederne (brøkdele): x0/x1 vægkanter, eave tagfod, ridge tagryg, væg- og tagfarve
const BODY = {
  bakery: { x0: 0.04, x1: 0.79, rx1: 0.8, eave: 0.68, ridge: 0.92, wall: 0xF1D7B3, roof: 0xB65C3B },
  bikeshop: { x0: 0.04, x1: 0.96, eave: 0.77, ridge: 0.92, wall: 0x4E5B50, roof: 0x4D4D4D },
  tyres: { x0: 0.08, x1: 0.92, eave: 0.53, ridge: 0.53, wall: 0xF2DAB5, roof: 0x8A8A80 },
  yellowhouse: { x0: 0.03, x1: 0.97, eave: 0.51, ridge: 0.88, wall: 0xFBB63C, roof: 0xDE6231 },
  kiosk: { x0: 0.04, x1: 0.93, eave: 0.5, ridge: 0.53, wall: 0x4E6A72, roof: 0x7A7A4E, depth: 3.5 },
  'row-brick': { x0: 0, x1: 1, eave: 0.76, ridge: 0.95, wall: 0xB9654F, roof: 0x9E3F2A, depth: 5 },
  'row-pastel': { x0: 0, x1: 1, eave: 0.66, ridge: 0.92, wall: 0xC9B48E, roof: 0x8F4433, depth: 5 },
  petrol: { x0: 0.49, x1: 0.99, eave: 0.65, ridge: 0.65, wall: 0xF3EBD6, roof: 0x8F8A80, depth: 5 }
};
for (const a of Object.values(LESSON_ANIMS)) for (const b of a.spec.buildings || []) if (!b.face && BODY[b.n]) { b.body ??= BODY[b.n]; b.depth ??= BODY[b.n].depth; }

export function animEnabled(win = globalThis.window) {
  try {
    const flag = new URL(win.location.href).searchParams.get('anim');
    if (flag === '1') win.localStorage.setItem('tb-anim', '1');
    if (flag === '0') win.localStorage.removeItem('tb-anim');
    return win.localStorage.getItem('tb-anim') === '1';
  } catch { return false; }
}

/* Lyden låses op i selve trykket: iPhone tillader kun lyd, der startes fra et tryk, og scenen indlæses bagefter.
   Derfor oprettes og genoptages AudioContext her, før noget andet venter. */
let shared = null;
export function unlockAnimAudio() {
  try {
    shared = shared || new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    if (shared.state !== 'running') void shared.resume().catch(() => {});
  } catch { shared = null; }
  return shared;
}

const buffers = new Map();
function loadBuffer(ctx, url) {
  if (!buffers.has(url)) buffers.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(data => new Promise((res, rej) => { const p = ctx.decodeAudioData(data, res, rej); if (p?.then) p.then(res, rej); }))
    .catch(() => { buffers.delete(url); return null; }));
  return buffers.get(url);
}

/* Undertekster til det, Jeppe siger. Filerne er tidsat efter videoerne i præsentationen, hvor stemmen begynder efter 0,583 sekunder;
   her regnes tiderne om til sekunder fra stemmens start. */
const VOICE_AT = 0.583;
async function loadSubs(id) {
  try {
    const r = await fetch(`assets/undertekster/${id}.vtt`); if (!r.ok) return [];
    return [...(await r.text()).matchAll(/(\d+):(\d+):([\d.]+) --> (\d+):(\d+):([\d.]+)\r?\n(.+)/g)]
      .map(m => ({ from: m[1] * 3600 + m[2] * 60 + +m[3] - VOICE_AT, to: m[4] * 3600 + m[5] * 60 + +m[6] - VOICE_AT, text: m[7].trim() }));
  } catch { return []; }
}

/** Monterer animationen i stage. autoplay: spil med lyd fra start; ellers vises slutbilledet stille.
 *  voiceSrc: Jeppes klip med handling og begrundelse. Returnerer { replay, dispose }. */
export async function mountLessonAnim(stage, id, { autoplay, sound = true, voice = true, voiceSrc = '', voiceRate = 1, reduced = false, onEnd = () => {} } = {}) {
  const anim = LESSON_ANIMS[id]; if (!anim || !stage) return null;
  const { mountSituation3d } = await import('./situation-3d.js');
  const handle = await mountSituation3d(stage, { ...anim.spec, timeline: { duration: anim.duration, tracks: anim.tracks, cam: anim.cam } });
  if (!handle) return null;
  let sources = [], timer = 0, gone = false, subTimer = 0;
  const sub = document.createElement('div'); sub.className = 'journey-anim-sub'; stage.after(sub);
  const quiet = () => { clearInterval(subTimer); sub.textContent = ''; sub.parentElement?.classList.remove('is-talking'); };
  // underteksten følger lydens eget ur, så den passer til stemmen, også hvis lyden kommer sent i gang
  function showSubs(ctx, start, cues) {
    quiet(); if (!cues.length) return;
    sub.parentElement?.classList.add('is-talking');
    subTimer = setInterval(() => { const t = (ctx.currentTime - start) * voiceRate; if (t >= cues.at(-1).to) return quiet(); const text = cues.find(c => t >= c.from && t < c.to)?.text || ''; if (sub.textContent !== text) sub.textContent = text; }, 60);
  }
  function stopAudio() {
    clearTimeout(timer); quiet();
    for (const s of sources) { try { s.stop(); } catch {} }
    sources = [];
  }
  async function play() {
    stopAudio();
    // hele scenen og underteksten skal kunne ses over knappen i bunden (scroll-margin i journey-player.css)
    stage.parentElement?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    if (reduced) handle.seek(anim.duration); else { handle.seek(0); handle.play(); }
    const useCtx = shared && shared.state !== 'closed' ? shared : null;
    if (useCtx && (sound || voice)) {
      if (useCtx.state !== 'running') await useCtx.resume().catch(() => {});
      const bus = useCtx.createGain(); bus.connect(useCtx.destination);
      const t0 = useCtx.currentTime + 0.12;
      // stemmen ligger øverst; lydene dæmpes ca. 11 dB, mens den taler
      const fx = useCtx.createGain(); fx.connect(bus); fx.gain.value = 1;
      const jobs = [];
      if (sound && !reduced) for (const [at, cue, gain = 1, every = 0, times = 1] of anim.sounds) jobs.push(loadBuffer(useCtx, `assets/sfx/${cue}.mp3`).then(buf => {
        if (!buf || gone) return;
        for (let i = 0; i < times; i++) { const s = useCtx.createBufferSource(), g = useCtx.createGain(); s.buffer = buf; g.gain.value = gain; s.connect(g); g.connect(fx); s.start(t0 + at + i * every); sources.push(s); }
      }));
      if (voice && voiceSrc) jobs.push(Promise.all([loadBuffer(useCtx, voiceSrc), loadSubs(id)]).then(([buf, cues]) => {
        if (!buf || gone) return;
        const s = useCtx.createBufferSource(); s.buffer = buf; s.playbackRate.value = voiceRate; s.connect(bus);
        const vAt = t0 + 0.6; s.start(vAt); sources.push(s);
        showSubs(useCtx, Math.max(vAt, useCtx.currentTime), cues);
        fx.gain.setValueAtTime(1, vAt - 0.2); fx.gain.linearRampToValueAtTime(0.28, vAt + 0.1);
      }));
      await Promise.all(jobs);
    }
    timer = setTimeout(() => { if (!gone) onEnd(); }, anim.duration * 1000 + 400);
  }
  if (autoplay) void play(); else handle.seek(anim.duration);
  return {
    replay: () => { unlockAnimAudio(); return play(); },
    seek: t => { stopAudio(); handle.seek(t); },
    dispose() { gone = true; stopAudio(); sub.remove(); handle.dispose(); }
  };
}
