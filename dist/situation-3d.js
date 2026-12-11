// En lille three.js-diorama for en køreprøvesituation, i garagens look: den godkendte Nordic GT, flade farver med ink-kanter.
import { loadThree } from './initial-load.js';
import { loadApprovedFleet } from './approved-fleet.js';
import { plateTexture, addPlates } from './plate-3d.js';
import { attachCylindricalBillboard } from './cylindrical-billboard.js';
import { createSeatedOccupants } from './seated-occupants.js';
import { buildExtra, addPoliceMarkings } from './vehicles-extra.js';
import { povPose, POV_EYE } from './situation-specs.js';
const EXTRA_KINDS = new Set(['bus', 'lorry', 'ambulance', 'tractor']); // tegnet af kasser, når der ingen model er (traktor), eller modellen ikke kan indlæses

// Road-side people (Codex art, cut out): name -> height in metres.
const PEOPLE = { 'dad-shoulders': 2.0, 'granny-rollator': 1.55, 'jogger-headphones': 1.8, 'kid-ball': 1.15, 'kindergarten-group': 1.55, 'phone-walker': 1.8, 'pram-mum': 1.7, 'road-worker': 1.8, 'scooter-teen': 1.75, 'wheelchair-cheer': 1.45, 'wheelchair-finger': 1.45, 'white-cane': 1.8, 'dog-stick': 0.75, 'dog-dachshund': 0.5, 'deer-startled': 1.1, 'deer-fawn': 1.05, 'snowman-cool': 1.35, 'snowman-melting': 1.3 };
const loadSprite = (T, path, height) => new Promise((resolve, reject) => new T.TextureLoader().load(new URL(path, import.meta.url).href, tex => {
  tex.encoding = T.sRGBEncoding; const h = height, geo = new T.PlaneGeometry(h * tex.image.width / tex.image.height, h); geo.translate(0, h / 2, 0);
  const m = attachCylindricalBillboard(T, new T.Mesh(geo, new T.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.05, depthWrite: false, side: T.DoubleSide })));
  m.userData.dispose = () => { geo.dispose(); m.material.dispose(); tex.dispose(); }; resolve(m);
}, undefined, () => reject(new Error('sprite unavailable'))));
// three.js kopierer ikke onBeforeRender ved clone(), så en kopi skal have kamera-drejningen sat på igen
const cloneCard = (T, m) => { const c = m.clone(); c.userData.cylindricalBillboard = false; return attachCylindricalBillboard(T, c); };
const PROP_H = { licence: 3.6, laptop: 3.2, phone: 3.8, drinks: 3.4, pills: 3.2, 'coffee-clock': 3.4, charger: 4.6, fine: 3.4, keys: 3.0, clipboard: 3.8, documents: 3.2, steering: 3.0 };
const loadProp = (T, name) => loadSprite(T, `./assets/props/${name}.webp`, PROP_H[name]);
const loadPerson = (T, name) => loadSprite(T, `./assets/people-situations/${name}.webp`, PEOPLE[name] * 1.4);
// En cyklist, der kører samme vej som os foran bilen, ses bagfra. En cyklist bag bilen eller en, der kommer imod os, ses forfra (3. dec. 2026).
const loadCyclist = (T, front) => loadSprite(T, `./assets/people-cse/a_cyclist_${front ? 'front' : 'rear'}.webp`, 2.3);

const INK = 0x0F1215;
// De 3D-køretøjer vi har: den godkendte Nordic GT (sedan) og Petrol GT (scooter), og det foreløbige Rally Hatch til baggrundstrafik.
const LODS = { sedan: 'lod1', scooter: 'lod1', hatch: 'lod0' }, fleet = {};
// Bus, lastbil og ambulance er vores egne Blender-modeller (car-studio), eksporteret til almindelig GLB; de beholder deres egen maling.
const PLAIN = { bus: 'citybus', lorry: 'truck', ambulance: 'ambulance' };
// Førerpladsen i de andre køretøjer som brøkdele af modellens mål: f fra fronten, y af højden, z af den halve bredde (venstre side).
const SEATS = { hatch: { f: 0.46, y: 0.42, z: 0.42, w: 0.55, h: 0.66 }, bus: { f: 0.08, y: 0.3, z: 0.5, w: 0.8, h: 1.0 }, lorry: { f: 0.1, y: 0.5, z: 0.32, w: 0.8, h: 1.0 }, ambulance: { f: 0.27, y: 0.4, z: 0.35, w: 0.7, h: 0.95 } };
const NOSE_FLIP = {}; // models whose nose points -x
// GLB-eksporten gør Blenders procedurelle maling grå, så karrosserifarverne sættes igen her efter materialenavn.
const PLAIN_COLOURS = {
  ambulance: { ambulance_paint_PBR: '#F4F5F7', ambulance_dark_PBR: '#2B3138', ambulance_silver_PBR: '#C2CCD6', ambulance_green_PBR: '#58CC02', ambulance_blue_PBR: '#2D7BFF', ambulance_red_PBR: '#D42F2F', ambulance_seat_PBR: '#5F656D', ambulance_lamp_PBR: '#2D7BFF', ambulance_mirror_PBR: '#2B3138', ambulance_glass_PBR: '#243542' },
  lorry: { truck_paint_PBR: '#3F5F73', truck_dark_PBR: '#2B3138', truck_cream_PBR: '#E3E5E8', truck_trailer_cream_PBR: '#E3E5E8', truck_silver_PBR: '#C2CCD6', truck_mustard_PBR: '#C9A200', truck_lamp_PBR: '#FFF2B0', truck_mirror_PBR: '#2B3138', seat_PBR: '#171918' },
  bus: {}
};
const loadPlain = (T, file) => (T.GLTFLoader ? Promise.resolve() : import('./assets/GLTFLoader-r128.js')).then(() => new Promise((res, rej) => new T.GLTFLoader().load(new URL(`./assets/models/vehicles/${file}.glb`, import.meta.url).href, res, undefined, rej)));
const loadVehicle = (T, kind) => fleet[kind] ||= (PLAIN[kind] ? loadPlain(T, PLAIN[kind]) : loadApprovedFleet(T, kind, LODS[kind])).catch(e => { fleet[kind] = null; throw e; });
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function shadowTexture(T) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 6, 64, 64, 62);
  r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  return new T.CanvasTexture(c);
}

export async function mountSituation3d(stage, spec) {
  if (!stage || !await loadThree() || !stage.isConnected) return null;
  const T = window.THREE;
  /* 17. nov. 2026: førerens udsyn (spec.view, besluttet i situation-specs.js): kameraet sidder på den lærendes sæde; se povPose */
  const POV = spec.view === 'driver' && !spec.studio && spec.actors.some(a => a.learner), pose = POV ? povPose(spec, spec.variant ? 1 : 0) : null;
  const kinds = [...new Set(['sedan', ...spec.actors.filter(a => a.t === 'car' || a.t === 'parked').map(a => a.kind === 'police' ? 'sedan' : a.kind || 'sedan').filter(k => LODS[k] || PLAIN[k])])], models = {};
  for (const k of kinds) { try { models[k] = await loadVehicle(T, k); } catch { if (k === 'sedan') return null; } }
  // Førere: spillets egne siddende 2D-personer (seated-occupants.js), kun når en kørende sedan er i scenen.
  let occupants = null, scooterRider = null;
  // en scooter i trafikken får spillets rytterkort (fire synsvinkler)
  if (spec.actors.some(a => a.t === 'car' && a.kind === 'scooter')) { try { const { createScooterRider } = await import('./traffic-scooter.js'); scooterRider = await createScooterRider(T, attachCylindricalBillboard); } catch { scooterRider = null; } }
  if (spec.actors.some(a => a.t === 'car' && (a.learner ? !POV : (!a.kind || ['sedan', 'police', ...Object.keys(SEATS)].includes(a.kind))))) { try { occupants = await createSeatedOccupants(T); } catch { occupants = null; } }
  let cyclist = null, cyclistFront = null; const facesUs = a => a.rear || a.dir === 'toward' || a.rot === Math.PI;
  /* 9. dec. 2026: en gående eller cyklist, der bevæger sig på tidslinjen, har også en tegning set fra siden. Den vises, når de bevæger
     sig på tværs af billedet, så de går og cykler i stedet for at glide sidelæns forfra. */
  const moving = a => !!(a.id && spec.timeline?.tracks?.[a.id]), SIDE = new Set(['pram-mum', 'granny-rollator', 'phone-walker', 'jogger-headphones']);
  const cyclists = spec.actors.filter(a => a.t === 'cyclist'); let cyclistSide = null;
  if (cyclists.some(moving)) { const [f, r, sd] = await Promise.allSettled([loadCyclist(T, true), loadCyclist(T, false), loadSprite(T, './assets/people-side/cyclist.webp', 2.3)]); cyclistFront = f.value || null; cyclist = r.value || null; cyclistSide = sd.value || null; }
  if (cyclists.some(a => !facesUs(a))) { try { cyclist = await loadCyclist(T, false); } catch { cyclist = null; } } if (cyclists.some(facesUs)) { try { cyclistFront = await loadCyclist(T, true); } catch { cyclistFront = cyclist; } }
  const people = {};
  // (effektkort indlæses nedenfor, når scenens hjælpere findes)
  for (const n of new Set(spec.actors.filter(a => a.t === 'person' && PEOPLE[a.p]).map(a => a.p))) { try { people[n] = await loadPerson(T, n); } catch { /* scenen virker stadig uden denne person */ } }
  const peopleSide = {}, peopleRear = {}; await Promise.all([...new Set(spec.actors.filter(a => a.t === 'person' && moving(a) && SIDE.has(a.p)).map(a => a.p))].map(async n => { try { peopleSide[n] = await loadSprite(T, `./assets/people-side/${n}.webp`, PEOPLE[n] * 1.4); peopleRear[n] = await loadSprite(T, `./assets/people-rear/${n}.webp`, PEOPLE[n] * 1.4); } catch { /* så bruges tegningen forfra */ } }));
  const props = {};
  for (const n of (spec.studio || [])) { if (PROP_H[n]) { try { props[n] = await loadProp(T, n); } catch { /* bilen står stadig i studiet */ } } }
  // Malede omgivelser (græs, asfalt, træer, huse), lavet af Codex i seriens stil; scenerne virker også uden dem.
  const envTex = {};
  if (!spec.studio) await Promise.all(['grass', 'asphalt', 'tree-pine', 'tree-round', 'tree-bare-autumn', 'house-a', 'house-b', 'house-c', ...new Set([...(spec.buildings || []).map(b => b.n), ...(spec.props || []).map(p => p[0]), ...(spec.extras?.street ? ['tree-linden', 'tree-tall', 'lamp', 'bikes', 'bench', 'bin', 'planter', 'row-brick', 'row-pastel', 'row-far', 'hedge'] : []), ...(spec.extras?.pigeons ? [1, 2, 3, 4, 5].map(i => 'pigeon-sit-' + i).concat([1, 2, 3, 4, 5, 6].map(i => 'pigeon-fly-' + i)) : [])])].map(n => new Promise(res => new T.TextureLoader().load(`assets/scene-env/${n}.webp`, t => { t.encoding = T.sRGBEncoding; t.anisotropy = 4; envTex[n] = t; res(); }, undefined, () => res()))));
  if (!stage.isConnected) return null;

  const canvas = document.createElement('canvas'); canvas.className = 'sit3d'; canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Situationen i 3D. Alle betingelser står i situationens tekst.');
  /* 22. nov. 2026: en malet himmel pr. vejr (Codex, CSE-stil) i stedet for en flad farve; dagscener roterer mellem tre.
     Maleriets horisont ligger SKY_H op fra dets underkant; under den er det vejrets tågefarve (lavet sådan i efterarbejdet). */
  const SKIES = { day: ['sky-day-1', 'sky-day-2', 'sky-day-3'], sun: ['sky-sun'], rain: ['sky-rain'], fog: ['sky-fog'], snow: ['sky-snow'], night: ['sky-night'] }, SKY_H = 0.42;
  const skyList = spec.sky ? [spec.sky] : SKIES[spec.env] || SKIES.day, skyPick = [...JSON.stringify(spec.actors || [])].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) + (spec.variant || 0);
  const skyTex = spec.studio ? null : await new Promise(res => new T.TextureLoader().load(`assets/scene-env/${skyList[skyPick % skyList.length]}.webp?v=20261122c`, t => { t.encoding = T.sRGBEncoding; res(t); }, undefined, () => res(null)));
  let renderer; try { renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: !!spec.capture }); } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); renderer.outputEncoding = T.sRGBEncoding;
  // 16. nov. 2026: ingen filmisk tonemapping. ACES gjorde det brandgule pastelagtigt og gjorde den Codex-malede CSE-kunst gråere;
  // farverne kommer nu ud som tegnet, og lyset nedskaleres i stedet (env.lightScale).
  renderer.toneMapping = T.NoToneMapping;
  // Vejr og lys: himmel, tåge, jord og lysstyrke pr. miljø. 22. nov. 2026: dag og solens tåge tager den malede himmels horisontfarve, så fjerne marker toner ud i luften og ikke i et grårt slør.
  const ENVS = { day: { sky: 0x9DB7B2, fogColor: 0xA4BFC8, fog: [70, 150], ground: 0x56703A, hemiSky: 0xC9D9D0, hemiGround: 0x3F3A2A, hemi: 0.6, hemiBoost: 4.3, sunColor: 0xFFD9A0, sun: 1.9, sunPos: [-14, 6, 10], exposure: 0.88 }, night: { sky: 0x101C2C, fog: [14, 60], ground: 0x25382A, hemi: 0.45, sun: 0.18 }, fog: { sky: 0xD3D9DE, fog: [6, 34], ground: 0x8FA070, hemi: 1.2, sun: 0.5 }, snow: { sky: 0xDCE6EC, fog: [30, 90], ground: 0xD9E0E6, hemi: 1.35, sun: 0.7, lightScale: 0.55 }, rain: { sky: 0x93A6B3, fog: [22, 80], ground: 0x62804F, hemi: 0.95, sun: 0.35 }, sun: { sky: 0xF3E3B0, fogColor: 0xD6B793, fog: [60, 130], ground: 0x8AA645, hemi: 1.3, sun: 1.5 } };
  const env = { ...(ENVS[spec.env] || ENVS.day), ...(spec.look || {}) };
  if (spec.variant && env.sunPos) env.sunPos = [-env.sunPos[0], env.sunPos[1], env.sunPos[2]];
  const LS = env.lightScale ?? 0.9, HF = env.hemiBoost ?? 1; // lys uden tonemapping: mindre direkte sol, mere jævn himmelfyld (målt mod det gamle udseende)
  const scene = new T.Scene(); scene.background = skyTex || new T.Color(env.sky); scene.fog = new T.Fog(env.fogColor ?? env.sky, env.fog[0], env.fog[1]);
  const camera = new T.PerspectiveCamera(36, 1, 0.5, 160);
  /* skærmhøjden for den rigtige horisont (et fjernt punkt lige frem i øjenhøjde) bestemmer, hvor malerens horisont skal ligge,
     så himlen møder landet både fra førersædet og fra det høje udsyn; et spejlkamera får sin egen tilpasning */
  if (skyTex) {
    const far = new T.Vector3(), dir = new T.Vector3(), render0 = renderer.render.bind(renderer);
    renderer.render = (sc, cam) => {
      cam.updateMatrixWorld(); cam.getWorldDirection(dir); dir.y = 0; if (dir.lengthSq() < 1e-6) dir.set(0, 0, -1);
      far.copy(cam.position).addScaledVector(dir.normalize(), 1000).project(cam);
      skyTex.offset.y = SKY_H + (env.skyLift || 0) - Math.min(1.3, Math.max(-0.3, (far.y + 1) / 2)); // skyLift trækker de malede skyer ned mod horisonten
      render0(sc, cam);
    };
  }
  scene.add(new T.HemisphereLight(env.hemiSky ?? 0xEAF1F5, env.hemiGround ?? 0x6A7452, env.hemi * HF * LS));
  const sun = new T.DirectionalLight(env.sunColor ?? 0xFFF1D6, env.sun * LS); sun.position.set(...(env.sunPos || [-8, 14, 6])); scene.add(sun);

  // Hex-farver her er sRGB-værdier, som de er tegnet; three r128 læser dem som lineære, hvilket vasker alt ud, så der konverteres én gang.
  const mat = (color, o = {}) => new T.MeshStandardMaterial({ color: new T.Color(color).convertSRGBToLinear(), roughness: 0.95, metalness: 0, flatShading: true, ...o });
  // Vejfarvede flade overflader får den malede asfalt (flisesat efter størrelse), så sideveje, gårde og rundkørsler matcher hovedvejen.
  const asphaltFor = (w, d) => { const t = envTex.asphalt.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(Math.max(0.2, w / 8), Math.max(0.2, d / 8)); return t; };
  const ROAD_COLOURS = new Set([0x2D343B, 0x23292E]);
  const inkMat = new T.LineBasicMaterial({ color: INK });
  const box = (w, h, d, color, x, y, z, edges = true) => {
    const g = new T.BoxGeometry(w, h, d), m = new T.Mesh(g, mat(color)); m.position.set(x, y, z);
    if (edges) m.add(new T.LineSegments(new T.EdgesGeometry(g), inkMat));
    scene.add(m); return m;
  };
  const flat = (w, d, color, x, y, z) => { const road = envTex.asphalt && ROAD_COLOURS.has(color), m = new T.Mesh(new T.PlaneGeometry(w, d), mat(road ? 0xFFFFFF : color)); if (road) { m.material.color.set(0xFFFFFF); m.material.map = asphaltFor(w, d); } m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); return m; };
  const shadowTex = shadowTexture(T);
  const blob = (x, z, w, d) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.03, z); scene.add(m); return m; };

  // Jord og hovedvejen (løber langs z).
  // Malet jord: bløde plamager i stedet for én flad farve (ganges med jordfarven).
  const mottle = (rep, seed, lo = 205) => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), q = rng(seed); g.fillStyle = `rgb(${lo + 25},${lo + 25},${lo + 25})`; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 260; i++) { const v = lo + Math.floor(q() * 50), x = q() * 256, y = q() * 256, rad = 6 + q() * 26; g.fillStyle = `rgba(${v},${v},${v},0.35)`; for (const [ox, oy] of [[0, 0], [256, 0], [-256, 0], [0, 256], [0, -256]]) { g.beginPath(); g.arc(x + ox, y + oy, rad, 0, 7); g.fill(); } } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; };
  const groundTex = mottle([36, 36], 11), roadTex = mottle([1.4, 24], 5, 225);
  const painted = spec.env !== 'snow' && envTex.grass;
  if (painted) { for (const [t, rx, ry] of [[envTex.grass, 30, 30], [envTex.asphalt, 1.2, 14]]) { if (!t) continue; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } }
  const gm = flat(300, 300, painted ? 0xFFFFFF : env.ground, 0, -0.02, -40); gm.material.map = painted ? envTex.grass : groundTex;
  // En motorvej er én kørebane i én retning: 2 spor, eller 3 når spørgsmålet siger det (16. nov. 2026: den tegnede tidligere
  // en tovejsvej med 4 spor og en stiplet midterlinje, en opstilling der ikke findes i Danmark).
  const exm = spec.extras || {}, MW = spec.road === 'highway' && !spec.studio, MWN = MW ? (exm.lanes >= 3 ? 3 : 2) : 0;
  const W = MW ? (MWN === 3 ? 10.5 : 7) : exm.lanes ? 11.2 : 7, E = W / 2 - 0.25; // vejbredde og x-værdien for kantlinjerne
  // back: hvor langt gaden er bygget bag os, til scener hvor kameraet ser tilbage mod +z
  const NZ = exm.back || 20;
  if (exm.back) flat(W, 100, 0x2D343B, 0, 0, 100);
  flat(W, 200, painted && envTex.asphalt ? 0xFFFFFF : 0x2D343B, 0, 0, -50).material.map = painted && envTex.asphalt ? envTex.asphalt : roadTex;
  const jz0 = spec.road === 'junction' ? spec.jz : spec.road === 'roundabout' ? spec.rz : null, RB = spec.road === 'roundabout' && exm.street ? 21.2 : 0 /* rundkørslens lærred når 21,2 m ud */, gapHalf = RB || (spec.road === 'roundabout' ? 12.6 : 3.6), inGap = z => jz0 !== null && Math.abs(z - jz0) < gapHalf;
  const segs = jz0 === null ? [[NZ, -80]] : [[NZ, jz0 + gapHalf], [jz0 - gapHalf, -80]];
  const WHITE = 0xFEFFED;
  // streger langs z: længde len, mellemrum gap; faste linjer er ét langt strimmel. De stopper, hvor en sidevej krydser.
  // I bygaden stopper stregerne ved fodgængerfeltet på den anden side af krydset i stedet for at løbe hen over det
  const segsL = exm.street && jz0 !== null && spec.road === 'junction' ? [[NZ, jz0 + gapHalf], [jz0 - gapHalf - 4.8, -80]] : segs;
  const lineAlong = (x, color, len, gap, w = 0.15) => { for (const [a, b] of segsL) { if (!gap) flat(w, a - b, color, x, 0.02, (a + b) / 2); else for (let z = a; z > b; z -= len + gap) box(w, 0.02, Math.min(len, z - b), color, x, 0.02, z - Math.min(len, z - b) / 2, false); } };
  // kantlinjer: faste, eller stiplede når spørgsmålet siger det; en gul linje langs højre kantsten, når det nævnes
  lineAlong(-E, WHITE, exm.edge === 'dashed' ? 1.2 : 0, exm.edge === 'dashed' ? 1.2 : 0);
  if (exm.sos) { box(0.12, 1.5, 0.12, 0x6B7077, W / 2 + 2.6, 0.75, -6); box(0.7, 0.9, 0.35, 0xE8742A, W / 2 + 2.6, 1.55, -6); box(0.34, 0.2, 0.05, 0xFEFFED, W / 2 + 2.6, 1.7, -5.8, false); box(0.2, 0.34, 0.04, 0x1F2328, W / 2 + 2.6, 1.35, -5.8, false); }
  if (exm.sharkTeeth) for (const z of [-3.5]) for (let i = 0; i < 4; i++) { const t = new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(-0.4, 0), new T.Vector2(0, -0.75), new T.Vector2(0.4, 0)])), new T.MeshBasicMaterial({ color: 0xFEFFED })); t.rotation.x = -Math.PI / 2; t.position.set(0.7 + i * 0.9, 0.04, z); scene.add(t); }
  if (exm.ramp) { for (let z = 12; z > -18; z -= 3) box(0.15, 0.02, 1.6, WHITE, E, 0.02, z - 0.8, false); flat(0.15, 62, WHITE, E, 0.02, -49); } // stiplet linje langs accelerationsbanen, igen fast hvor den slutter
  else lineAlong(E, WHITE, exm.edge === 'dashed' ? 1.2 : 0, exm.edge === 'dashed' ? 1.2 : 0, MW ? 0.3 : 0.15); // motorvejens kantlinje er den brede
  if (exm.kerbYellow) lineAlong(W / 2 + 0.05, 0xFFD60A, 0, 0, 0.3);
  /* Op mod et lyskryds (8. dec. 2026): spor- og midterlinjer bliver til fuldt optrukne spærrelinjer de sidste 20 m og stopper
     ved stoplinjen, så man vælger spor i god tid som i et rigtigt dansk lyskryds. Andre steder er de stiplede som før. */
  const SN = exm.allSignals && jz0 !== null ? 20 : 0;
  const laneLine = (x, len, gap, w) => {
    if (!SN) return lineAlong(x, WHITE, len, gap, w);
    for (const [a, b] of segsL) {
      const nearB = Math.abs(b - jz0) < Math.abs(a - jz0), s = nearB ? b + 1.8 : a; // vores side: stoplinjen ligger 1,8 m før krydset
      flat(w, SN, WHITE, x, 0.02, nearB ? s + SN / 2 : s - SN / 2);
      const from = nearB ? a : s - SN - gap, to = nearB ? s + SN : b;
      for (let z = from; z > to + 0.01; z -= len + gap) { const l = Math.min(len, z - to); box(w, 0.02, l, WHITE, x, 0.02, z - l / 2, false); }
    }
  };
  // centre line: broken (default), solid, double solid, warning line (long strokes, short gaps) or none
  const cl = MW ? 'motorway' : exm.centre || 'dashed';
  if (MW) for (let k = 1; k < MWN; k++) lineAlong(-W / 2 + k * W / MWN, WHITE, 3, 6, 0.15); // lane lines: long strokes, long gaps
  else if (cl === 'solid') lineAlong(0, WHITE, 0, 0, 0.18);
  else if (cl === 'double') { lineAlong(-0.16, WHITE, 0, 0, 0.14); lineAlong(0.16, WHITE, 0, 0, 0.14); }
  else if (cl === 'warning') lineAlong(0, WHITE, 6, 1.5, 0.16);
  else if (cl === 'dashed') laneLine(0, 2, 2, 0.14);
  if (exm.lanes && !MW) for (const x of [-W / 4 - 0.25, W / 4 + 0.25]) laneLine(x, 2, 2, 0.14);

  const V = spec.variant ? 1 : 0; // andet take af det samme spørgsmål: andet landskab, kamera, solside og bilfarver, så en gentagelse ikke kan løses ved at genkende billedet
  const r = rng(7 + V * 101);
  // Malet udskåret kort, der står på jorden, let skråt tilbage mod kameraet.
  const tint = spec.env === 'night' ? 0x56668A : spec.env === 'rain' ? 0xC4CCD0 : 0xFFFFFF;
  const card = (name, h, x, z, ry) => { const t = envTex[name]; if (!t) return null; const w = h * t.image.width / t.image.height, g = new T.PlaneGeometry(w, h); g.translate(0, h / 2, 0); g.rotateX(POV ? -0.05 : spec.timeline ? -0.12 : -0.42); /* 17. nov. 2026: bagudtiltet var til det høje jagtkamera; i øjenhøjde står kortene lodret */ const m = attachCylindricalBillboard(T, new T.Mesh(g, new T.MeshBasicMaterial({ map: t, color: tint, transparent: true, alphaTest: 0.45, fog: true }))); m.position.set(x, 0, z); scene.add(m);
    /* 8. dec. 2026: i en lektionsanimation svajer træerne let i vinden om deres fod; svajet lægges oven på drejningen mod kameraet */
    if (spec.timeline && /^tree-/.test(name)) { const prev = m.onBeforeRender, ph = x * 0.37 + z * 0.21, ax = new T.Vector3(0, 0, 1), qq = new T.Quaternion();
      m.onBeforeRender = function (...args) { prev.apply(this, args); if (reduced()) return; const tt = performance.now() / 1000; qq.setFromAxisAngle(ax, Math.sin(tt * 1.1 + ph) * 0.016 + Math.sin(tt * 2.7 + ph * 2) * 0.006); this.quaternion.multiply(qq); this.updateMatrix(); this.updateMatrixWorld(true); }; }
    /* 8. dec. 2026: gadeinventar står fast; det drejes mod kameraet én gang og følger det ikke, når kameraet panorerer */
    /* 9. dec. 2026: gadeinventar står fast i verden med sin egen retning (ry, 0 = mod +z langs vejen) og drejer slet ikke mod kameraet */
    if (spec.timeline && /^(planter|bench|bikes|bin|lamp|hedge)$/.test(name)) { m.onBeforeRender = () => {}; m.rotation.set(0, ry || 0, 0); m.updateMatrix(); }
    return m; }; /* 16. nov. 2026: træer og huse drejer mod kameraet kun om y-aksen (de så flade ud set fra siden) */
  const tree = (x, z, s) => {
    const names = ['tree-pine', 'tree-round', 'tree-pine', 'tree-bare-autumn'], n = names[Math.floor(r() * 4)];
    if (envTex[n]) { card(n, (n === 'tree-pine' ? 6.2 : 5.2) * s, x, z); blob(x, z, 3.2 * s, 2.2 * s); return; }
    box(0.35 * s, 1.6 * s, 0.35 * s, 0x6B4F3A, x, 0.8 * s, z, false);
    const hue = [0x4F7A47, 0x5B7F3E, 0x436B45, 0x6A7F3C][Math.floor(r() * 4)];
    const c = new T.Mesh(new T.ConeGeometry(1.5 * s, 3.4 * s, 7), mat(hue)); c.position.set(x, 3 * s, z);
    c.add(new T.LineSegments(new T.EdgesGeometry(c.geometry), inkMat)); scene.add(c);
    const top = new T.Mesh(new T.ConeGeometry(1.0 * s, 2.3 * s, 7), mat(new T.Color(hue).offsetHSL(0.02, 0.05, 0.07))); top.position.set(x, 4.3 * s, z);
    top.add(new T.LineSegments(new T.EdgesGeometry(top.geometry), inkMat)); scene.add(top);
  };
  if (!spec.studio && !exm.street) for (let z = 14; z > -80; z -= 6 + r() * 5) { const lx = MW ? -(1.5 * W + 4) - r() * 6 : -7 - r() * 7, rx = 8 + r() * 7, ls = 0.9 + r() * 0.5, rs = 0.9 + r() * 0.5; if (!(jz0 !== null && Math.abs(z - jz0) < 11)) { tree(lx, z, ls); tree(rx, z + 2, rs); } }


  // Vejskilte: en stolpe og et fladt skilt, drejet lidt mod kameraet, så det kan læses.
  const signTexture = kind => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    if (kind === 'triangle') {
      g.beginPath(); g.moveTo(128, 18); g.lineTo(244, 226); g.lineTo(12, 226); g.closePath(); g.lineJoin = 'round'; g.fillStyle = '#D42F2F'; g.fill(); g.strokeStyle = '#D42F2F'; g.lineWidth = 16; g.stroke();
      g.beginPath(); g.moveTo(128, 78); g.lineTo(196, 196); g.lineTo(60, 196); g.closePath(); g.fillStyle = '#FFFFFF'; g.fill();
    } else if (kind === 'stop') { // B 19: rød ottekant med hvid kant og STOP
      const oct = r0 => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(128 + r0 * Math.cos(a), 128 + r0 * Math.sin(a)); } g.closePath(); };
      oct(124); g.fillStyle = '#FFFFFF'; g.fill(); oct(112); g.fillStyle = '#D42F2F'; g.fill();
      g.fillStyle = '#FFFFFF'; g.font = '800 70px Rubik, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', 128, 132);
    } else if (kind === 'yield') {
      g.beginPath(); g.moveTo(14, 38); g.lineTo(242, 38); g.lineTo(128, 238); g.closePath();
      g.lineJoin = 'round'; g.fillStyle = '#D42F2F'; g.fill(); g.strokeStyle = '#D42F2F'; g.lineWidth = 18; g.stroke();
      g.beginPath(); g.moveTo(60, 70); g.lineTo(196, 70); g.lineTo(128, 190); g.closePath(); g.fillStyle = '#FFFFFF'; g.fill();
    } else {
      g.translate(128, 128); g.rotate(Math.PI / 4); g.fillStyle = '#FFFFFF'; g.fillRect(-84, -84, 168, 168); g.fillStyle = '#1F2328'; g.fillRect(-90, -90, 180, 6);
      g.fillStyle = '#1F2328'; g.fillRect(-94, -94, 188, 188); g.fillStyle = '#FFFFFF'; g.fillRect(-84, -84, 168, 168); g.fillStyle = '#FFD60A'; g.fillRect(-66, -66, 132, 132);
    }
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t;
  };
  const signTextures = [];
  const sign = (kind, x, z, ry, size) => {
    box(0.16, 2.3, 0.16, 0x2B3138, x, 1.15, z);
    const tex = signTexture(kind); signTextures.push(tex);
    const m = new T.Mesh(new T.PlaneGeometry(size, size), new T.MeshBasicMaterial({ map: tex, transparent: false, alphaTest: 0.5, side: T.FrontSide, toneMapped: false }));
    m.position.set(x, 2.3 + size * 0.2, z); m.rotation.y = POV ? Math.atan2(pose.eye[0] - x, pose.eye[2] - z) : ry; scene.add(m); /* førerens synsvinkel: skiltet vender mod sædet */
    // 9. dec. 2026: bagsiden er en grå plade i skiltets form, ikke spejlvendt tekst
    const bc = document.createElement('canvas'); bc.width = bc.height = 256; const bg = bc.getContext('2d'); bg.drawImage(tex.image, 0, 0); bg.globalCompositeOperation = 'source-in'; bg.fillStyle = '#9AA0A6'; bg.fillRect(0, 0, 256, 256);
    const bt = new T.CanvasTexture(bc); signTextures.push(bt);
    m.add(new T.Mesh(m.geometry, new T.MeshBasicMaterial({ map: bt, alphaTest: 0.5, side: T.BackSide, toneMapped: false })));
  };
  const ex = spec.extras || {};
  // Cykelsti: en særskilt rødbrun strimmel med kantsten ved siden af vejen. Cykelbane: en rødbrun strimmel inden for kantlinjen. Hvide cykelmarkeringer på begge.
  // Cykelpiktogram malet på cykelstien (to hjul, stel, styr, sadel), tegnet én gang på et canvas.
  const bikeTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'); g.strokeStyle = '#FEFFED'; g.fillStyle = '#FEFFED'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; for (const wx of [58, 198]) { g.beginPath(); g.arc(wx, 78, 34, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(58, 78); g.lineTo(104, 40); g.lineTo(168, 40); g.lineTo(198, 78); g.moveTo(104, 40); g.lineTo(128, 78); g.lineTo(58, 78); g.moveTo(128, 78); g.lineTo(168, 40); g.moveTo(96, 28); g.lineTo(116, 28); g.moveTo(168, 40); g.lineTo(160, 18); g.lineTo(184, 18); g.stroke(); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t; })();
  const bikeMark = (x, z) => { const m = new T.Mesh(new T.PlaneGeometry(1.9, 0.95), new T.MeshBasicMaterial({ map: bikeTex, transparent: true, depthWrite: false })); m.rotation.set(-Math.PI / 2, 0, Math.PI / 2); m.position.set(x, 0.045, z); scene.add(m); };
  if (exm.cyclePath) {
    /* 22. nov. 2026: en dansk cykelsti (Kenneth: den flade laksefarvede strimmel var uden kvalitet). Asfalt som vejen, en tone lysere, bag en lav mat kantsten.
       Ved en sidevej stopper stien og krydser i et blåt cykelfelt med hvide blokkanter i stedet for at løbe hen over krydset. */
    const cx = W / 2 + 1.35, gap = spec.road === 'junction' ? [spec.jz + 3.3, spec.jz - 3.3] : null;
    const seg = (z0, z1) => { if (z0 - z1 < 0.5) return; const cz = (z0 + z1) / 2, len = z0 - z1; flat(2.3, len, 0x2D343B, cx, 0.012, cz).material.color.set(0xE4DFDA); box(0.2, 0.1, len, 0x6E7378, W / 2 + 0.1, 0.05, cz, false); };
    if (gap) {
      seg(50, gap[0]); seg(gap[1], -150);
      flat(2.3, gap[0] - gap[1], 0x235390, cx, 0.016, spec.jz);
      for (const bx of [cx - 1.06, cx + 1.06]) for (let z = gap[1] + 0.3; z < gap[0] - 0.2; z += 0.9) box(0.18, 0.01, 0.5, 0xFEFFED, bx, 0.022, z + 0.25, false);
    } else seg(50, exm.bend ? -10 : -150); /* i et sving er stien efter z = -10 lagt med den buede vej nedenunder */
    for (let z = 8; z > (exm.bend ? -10 : -60); z -= 15) if (!gap || z > gap[0] + 2 || z < gap[1] - 2) bikeMark(cx, z);
  }
  for (const [px, pz, pw, pd] of exm.pads || []) flat(pw, pd, 0x2D343B, px, 0.006, pz); // asfaltflader uden for vejen (forplads, indkørsel)
  if (exm.cycleLane) { flat(1.4, 200, 0x8A4B3C, E - 0.7, 0.012, -50); for (let z = 8; z > -60; z -= 9) bikeMark(E - 0.7, z); }
  /* Rundkørsel i bygaden (9. dec. 2026, bygget om efter Kenneths gennemgang): som en dansk byrundkørsel.
     Udefra og ind på hver arm: fortov, cykelsti langs vejen, fodgængerfelt over vejen med en helle i midten, cykelfeltet (blåt med
     hvide blokke) i cykelstiens ring, og hajtænderne ved ringen med spidsen mod de bilister, der skal vige. Om midterøen ligger et
     overkørselsareal af brosten til lange køretøjer. Alt fladt er malet på ét lærred, så intet ligger oven i hinanden og flimrer. */
  const RBG = { CP0: 12.4, CP1: 14.6, ZR: 17.6, H: 21.2, AW: 3.2, HEL: 0.6 }; // cykelstiens ring, fodgængerfeltets midte, lærredets rækkevidde, sidearmens halve bredde, hellens halve bredde
  const roundaboutStreet = (rz, R1, R2) => {
    const { CP0, CP1, ZR, H, AW, HEL } = RBG, PX = 20, S = Math.round(2 * H * PX), c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
    const X = x => (x + H) * PX, Z = z => (z + H) * PX, RW = W / 2, rect = (x0, z0, x1, z1) => g.rect(X(Math.min(x0, x1)), Z(Math.min(z0, z1)), Math.abs(x1 - x0) * PX, Math.abs(z1 - z0) * PX);
    const disc = r => { g.beginPath(); g.arc(X(0), Z(0), r * PX, 0, 7); };
    // armene: [retning x, retning z, halv vejbredde]; langs hver arm cykelsti (0,2-2,5 m fra kanten) og fortov (2,5-6,7 m)
    const ARMS = [[0, 1, RW], [0, -1, RW], [1, 0, AW], [-1, 0, AW]];
    const band = (ax, az, hw, a, b) => { for (const sd of [-1, 1]) ax ? rect(ax * R2, sd * (hw + a), ax * H, sd * (hw + b)) : rect(sd * (hw + a), az * R2, sd * (hw + b), az * H); };
    // fliser
    g.save(); g.beginPath(); for (const [ax, az, hw] of ARMS) band(ax, az, hw, 0, 6.7); g.clip();
    g.fillStyle = '#B9AF9F'; g.fillRect(0, 0, S, S); g.strokeStyle = 'rgba(92,82,70,0.45)'; g.lineWidth = 1; g.beginPath(); for (let v = 0; v <= S; v += 0.7 * PX) { g.moveTo(v, 0); g.lineTo(v, S); g.moveTo(0, v); g.lineTo(S, v); } g.stroke(); g.restore();
    // cykelstien: ringen og stierne langs armene i samme lyse asfalt som cykelstierne på vejene
    g.beginPath(); g.arc(X(0), Z(0), CP1 * PX, 0, 7); g.arc(X(0), Z(0), CP0 * PX, 7, 0, true); for (const [ax, az, hw] of ARMS) band(ax, az, hw, 0.2, 2.5);
    // samme asfalt som vejen, en tone lysere, ligesom cykelstierne langs vejene
    const aimg = envTex.asphalt?.image; if (aimg) { const pat = g.createPattern(aimg, 'repeat'); pat.setTransform(new DOMMatrix().scale(8 * PX / aimg.width)); g.save(); g.fillStyle = pat; g.fill('nonzero'); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#E4DFDA'; g.fill('nonzero'); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,255,255,0.2)'; g.fill('nonzero'); g.restore(); } else { g.fillStyle = '#8F8C89'; g.fill('nonzero'); }
    // kantsten: ved kørebanen og mellem cykelsti og fortov
    g.strokeStyle = '#9C968C'; g.lineWidth = 0.2 * PX; for (const r0 of [R2 + 0.1, CP0 - 0.05, CP1 + 0.05]) { disc(r0); g.stroke(); }
    g.lineWidth = 0.14 * PX; g.beginPath(); for (const [ax, az, hw] of ARMS) for (const sd of [-1, 1]) for (const o of [0.1, 2.5]) { const q = sd * (hw + o); if (ax) { g.moveTo(X(ax * CP1), Z(q)); g.lineTo(X(ax * H), Z(q)); } else { g.moveTo(X(q), Z(az * CP1)); g.lineTo(X(q), Z(az * H)); } } g.stroke();
    // kørebanen er bar, så asfalten nedenunder ses: ringen og de fire arme
    g.globalCompositeOperation = 'destination-out'; disc(R2); g.fill(); g.beginPath(); for (const [ax, az, hw] of ARMS) ax ? rect(0, -hw, ax * H, hw) : rect(-hw, 0, hw, az * H); g.fill(); g.globalCompositeOperation = 'source-over';
    for (const [ax, az, hw] of ARMS) {
      const P = (rad, q) => ax ? [ax * rad, q] : [q, az * rad], box2 = (rad, q, dr, dq) => { const [x, z] = P(rad, q); return ax ? [x - dr / 2, z - dq / 2, dr, dq] : [x - dq / 2, z - dr / 2, dq, dr]; }, fr = (rad, q, dr, dq) => { const [x, z, w, d] = box2(rad, q, dr, dq); g.fillRect(X(x), Z(z), w * PX, d * PX); };
      // cykelfeltet: blåt over hele vejen med hvide blokke langs begge kanter
      g.fillStyle = '#235390'; fr((CP0 + CP1) / 2, 0, CP1 - CP0, 2 * hw);
      g.fillStyle = '#F4F2EA'; for (const rr of [CP0 + 0.15, CP1 - 0.15]) for (let q = -hw + 0.3; q < hw - 0.2; q += 0.9) fr(rr, q + 0.25, 0.18, 0.5);
      // fodgængerfeltet: hvide bjælker på begge vejhalvdele, afbrudt af hellen
      for (let q = -hw + 0.45; q < hw - 0.3; q += 1.0) if (Math.abs(q) > HEL + 0.3) fr(ZR, q, 3.0, 0.5);
      // hellen: en smal flisebelagt ø med kantsten mellem ind- og udkørsel, fra ringen og ud forbi fodgængerfeltet
      // hellen er skåret igennem i vejens niveau, hvor cykelfeltet og fodgængerfeltet krydser, så cykler, barnevogne og kørestole ikke skal over en kantsten
      for (const [r0_, r1_] of [[CP1 + 0.35, ZR - 1.65], [ZR + 1.65, ZR + 4]]) { const [hx, hz, hw2, hd] = box2((r0_ + r1_) / 2, 0, r1_ - r0_, 2 * HEL); const L = Math.max(hw2, hd), Wd = Math.min(hw2, hd), r0 = Wd / 2, sh = new T.Shape(); sh.moveTo(-L / 2 + r0, -r0); sh.lineTo(L / 2 - r0, -r0); sh.absarc(L / 2 - r0, 0, r0, -Math.PI / 2, Math.PI / 2); sh.lineTo(-L / 2 + r0, r0); sh.absarc(-L / 2 + r0, 0, r0, Math.PI / 2, Math.PI * 1.5);
        const eg = new T.ExtrudeGeometry(sh, { depth: 0.13, bevelEnabled: false, curveSegments: 10 }), hm = new T.Mesh(eg, [mat(0x9F9686), mat(0x8A8478)]);
        hm.rotation.set(-Math.PI / 2, 0, ax ? 0 : Math.PI / 2); hm.position.set(hx + hw2 / 2, 0, rz + hz + hd / 2); hm.add(new T.LineSegments(new T.EdgesGeometry(eg, 30), inkMat)); scene.add(hm); }
      // hajtænder over indkørslen, lige uden for ringen, med spidsen ud mod den bilist, der skal vige
      const side = ax ? -ax : az, n = 4, lane0 = HEL + 0.25, step = (hw - lane0) / n; g.fillStyle = '#F4F2EA';
      for (let k = 0; k < n; k++) { const q = side * (lane0 + step * (k + 0.5)), b0 = R2 + 0.15, tip = R2 + 0.7, a = P(b0, q - step * 0.42), b = P(b0, q + step * 0.42), t = P(tip, q); g.beginPath(); g.moveTo(X(a[0]), Z(a[1])); g.lineTo(X(b[0]), Z(b[1])); g.lineTo(X(t[0]), Z(t[1])); g.closePath(); g.fill(); }
    }
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8;
    const m = flat(2 * H, 2 * H, 0xFFFFFF, 0, 0.05, rz); m.material.map = t; m.material.transparent = true; m.material.alphaTest = 0.02; m.material.needsUpdate = true; // samme lys som gadens fliser
    // overkørselsarealet: en ring af brosten om midterøen
    const cc = document.createElement('canvas'); cc.width = cc.height = 128; const cg = cc.getContext('2d'); cg.fillStyle = '#7E7A74'; cg.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 16) for (let x = (y / 16) % 2 ? -8 : 0; x < 128; x += 16) { cg.fillStyle = ['#9A958E', '#A39E96', '#928D86'][(x * 7 + y * 3) % 3 & 3] || '#9A958E'; cg.beginPath(); cg.roundRect(x + 1.5, y + 1.5, 13, 13, 4); cg.fill(); }
    const ct = new T.CanvasTexture(cc); ct.encoding = T.sRGBEncoding; ct.wrapS = ct.wrapT = T.RepeatWrapping; ct.repeat.set(14, 14);
    const ap = new T.Mesh(new T.RingGeometry(R1 - 0.3, R1 + 1.6, 64), mat(0xFFFFFF)); ap.material.map = ct; ap.rotation.x = -Math.PI / 2; ap.position.set(0, 0.03, rz); scene.add(ap);
    return H;
  };
  if (spec.road === 'roundabout') {
    const rz = spec.rz, R1 = 5.2, R2 = 11.2;
    const ring = new T.Mesh(new T.RingGeometry(R1, R2, 48), mat(envTex.asphalt ? 0xFFFFFF : 0x2D343B)); if (envTex.asphalt) { ring.material.color.set(0xFFFFFF); ring.material.map = asphaltFor(R2 * 2, R2 * 2); } ring.rotation.x = -Math.PI / 2; ring.position.set(0, 0.012, rz); scene.add(ring);
    if (exm.street) for (let q = 0; q < 4; q++) { const l = new T.Mesh(new T.RingGeometry(R2 - 0.27, R2 - 0.13, 24, 1, q * Math.PI / 2 + 0.42, Math.PI / 2 - 0.84), mat(WHITE)); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.022, rz); scene.add(l); }
    else for (const rr of [R2 - 0.2, R1 + 0.2]) { const l = new T.Mesh(new T.RingGeometry(rr - 0.07, rr + 0.07, 48), mat(WHITE)); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.022, rz); scene.add(l); }
    flat(exm.street ? 200 : 40, 6.4, 0x2D343B, 0, 0.006, rz); // armen der krydser hovedvejen
    if (exm.street) for (const sx of [-1, 1]) for (let x = RBG.H + 1; x < 90; x += 4) box(2, 0.02, 0.14, 0xFEFFED, sx * x, 0.02, rz, false);
    const island = new T.Mesh(new T.CylinderGeometry(R1 - 0.35, R1 - 0.35, 0.4, 32), mat(0x6E8F42)); if (envTex.grass) { island.material.color.set(0xFFFFFF); island.material.map = envTex.grass.clone(); island.material.map.needsUpdate = true; island.material.map.repeat.set(1, 1); } island.position.set(0, 0.2, rz); island.add(new T.LineSegments(new T.EdgesGeometry(island.geometry), inkMat)); scene.add(island);
    if (envTex['tree-round']) { const c = card('tree-round', 4.2, 0, rz); c.position.y = 0.4; } else { const tree = new T.Mesh(new T.ConeGeometry(1.2, 3, 7), mat(0x4F7A47)); tree.position.set(0, 1.9, rz); scene.add(tree); }
    // vigemærker (hajtænder) og en hvid stopstreg, hvor hver tilkørsel møder rundkørslen
    if (!exm.street) for (const [ax, az, ry] of [[1.7, rz + R2 + 0.9, 0], [-1.7, rz - R2 - 0.9, Math.PI], [R2 + 0.9, rz - 1.7, Math.PI / 2], [-R2 - 0.9, rz + 1.7, -Math.PI / 2]]) {
      for (let i = 0; i < 4; i++) { const t = new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(-0.4, 0), new T.Vector2(0, 0.7), new T.Vector2(0.4, 0)])), mat(WHITE)); t.rotation.set(-Math.PI / 2, 0, ry); const ox = Math.cos(ry) * (i - 1.5) * 0.9, oz = -Math.sin(ry) * (i - 1.5) * 0.9; t.position.set(ax + ox, 0.03, az + oz); scene.add(t); }
    }
    if (exm.street) roundaboutStreet(rz, R1, R2);
    else for (const [x, z] of [[-17, rz + 14], [17, rz - 14], [-17, rz - 14], [17, rz + 14]]) { if (card(['house-a', 'house-b', 'house-c'][Math.abs(Math.round(x + z)) % 3], 5.2, x, z)) continue; box(5, 3.2, 5, 0xE3E5E8, x, 1.6, z); box(5.3, 0.5, 5.3, 0xB5543A, x, 3.4, z); }
  }
  if (spec.road === 'junction') {
    // 9. dec. 2026: sidevejens asfalt ligger 9 mm over hovedvejens, så de ikke flimrer i krydset
    const jz = spec.jz; flat(200, 6.4, 0x2D343B, 0, 0.009, jz);
    // sidevejen: kantlinjer på begge sider, en stiplet midterlinje og stopstregen, hvor hovedvejstrafikken ikke er
    for (const sx of [1, -1]) {
      // stregerne begynder efter cykelstien, så de ikke løber hen over det blå cykelfelt
      const lx0 = sx > 0 && exm.cyclePath ? W / 2 + 2.6 : 3.6;
      flat(40, 0.16, 0xFEFFED, sx * (lx0 + 20), 0.02, jz + 3.1); flat(40, 0.16, 0xFEFFED, sx * (lx0 + 20), 0.02, jz - 3.1);
      for (let x = lx0 + 0.9; x < 40; x += 4) box(2, 0.02, 0.14, 0xFEFFED, sx * x, 0.02, jz, false);
    }
    /* stopLeft (9. dec. 2026): stoptavle B 19 og stoplinje på sidevejen til venstre, foran fodgængerfeltet og kun over den indkørende bane */
    if (ex.stopLeft) {
      sign('stop', -7.2, jz + 4.2, -1.0, 1.9);
      const sl = new T.Mesh(new T.PlaneGeometry(0.5, 3.1), new T.MeshBasicMaterial({ color: 0xF4F2EA })); sl.rotation.x = -Math.PI / 2; sl.position.set(-6.2, 0.03, jz + 1.6); scene.add(sl);
    }
    if (ex.yieldSign) {
      // B 1 Ubetinget vigepligt på sidevejen (til højre for føreren, der kommer ind), E 34 Hovedvej på hovedvejen, og de hvide hajtænder hen over sidevejen.
      sign('yield', 6.3, jz - 4.4, 0.7, 2.1); sign('main', 4.9, jz + 8, 0.3, 1.8);
      for (let i = 0; i < 4; i++) { const t = new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(0, -0.4), new T.Vector2(1.0, 0), new T.Vector2(0, 0.4)])), mat(0xFEFFED)); t.rotation.x = -Math.PI / 2; t.position.set(4.2, 0.035, jz - 2.6 + i * 0.85); scene.add(t); }
      // yieldLeft: sidevejen til venstre har også ubetinget vigepligt, så hovedvejen er tydelig fra begge sider
      if (ex.yieldLeft) {
        sign('yield', -6.3, jz + 4.4, -0.7, 2.1);
        for (let i = 0; i < 4; i++) { const t = new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(0, -0.4), new T.Vector2(-1.0, 0), new T.Vector2(0, 0.4)])), mat(0xFEFFED)); t.rotation.x = -Math.PI / 2; t.position.set(-4.2, 0.035, jz + 2.6 - i * 0.85); scene.add(t); }
      }
    }
    if (!spec.buildings) for (const [x, z] of [[-17, jz - 8], [-17, jz + 9], [17, jz + 12], [17, jz - 9]]) { if (card(['house-a', 'house-b', 'house-c'][Math.abs(Math.round(x + z)) % 3], 5.2, x, z)) continue; box(5, 3.4, 5, 0xE3E5E8, x, 1.7, z); box(5.3, 0.5, 5.3, 0xB5543A, x, 3.6, z); }
  }
  /* street (8. dec. 2026): en dansk bygade. Fortove af lyse fliser med kantsten langs begge veje og et fodgængerfelt hinsides krydset.
     Gadens træer, lygter, cykler og bænke kommer fra spec.props: [navn, x, z, højde]. */
  if (exm.street) {
    const paveTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#B9AF9F'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(92,82,70,0.6)'; g.lineWidth = 3; for (let i = 0; i <= 128; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; return t; })();
    const pave = (w, d, x, z) => { const m = flat(w, d, 0xFFFFFF, x, 0.05, z), t = paveTex.clone(); t.needsUpdate = true; t.repeat.set(w / 1.4, d / 1.4); m.material.map = t; return m; };
    const KERB = 0x9C968C, PW = 4.2;
    for (const sx of [-1, 1]) {
      const x0 = (sx > 0 && exm.cyclePath) || RB ? W / 2 + 2.5 : W / 2 + 0.2;
      for (const [a, b] of (RB ? [[20, jz0 + RB], [jz0 - RB, -80]] : segs)) { pave(PW, a - b, sx * (x0 + PW / 2), (a + b) / 2); if (!(sx > 0 && exm.cyclePath)) box(0.22, 0.14, a - b, KERB, sx * (W / 2 + 0.1), 0.07, (a + b) / 2, false); }
      /* 9. dec. 2026: sidevejens fortov starter, hvor hovedvejens fortov slutter, så de to fliseflader ikke ligger oven i hinanden og flimrer i hjørnet */
      if (RB) { for (const [a, b] of [[20, jz0 + RB], [jz0 - RB, -80]]) flat(2.3, a - b, 0x2D343B, sx * (W / 2 + 1.35), 0.012, (a + b) / 2).material.color.set(0xE4DFDA);
        for (const sz of [-1, 1]) { flat(50, 2.3, 0x2D343B, sx * (RB + 25), 0.012, jz0 + sz * 4.55).material.color.set(0xE4DFDA); pave(50, PW, sx * (RB + 25), jz0 + sz * (5.7 + PW / 2)); box(50, 0.14, 0.22, KERB, sx * (RB + 25), 0.07, jz0 + sz * 3.3, false); } }
      if (spec.road === 'junction') for (const sz of [-1, 1]) { pave(60, PW, sx * (x0 + PW + 30), jz0 + sz * (gapHalf + PW / 2)); box(60, 0.14, 0.22, KERB, sx * (W / 2 + 30), 0.07, jz0 + sz * (gapHalf + 0.1), false); }
    }
    if (spec.road === 'junction') {
      const bar = (w, d, x, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ color: 0xF4F2EA })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.03, z); scene.add(m); };
      for (let x = -W / 2 + 0.55; x < W / 2 - 0.3; x += 1.0) bar(0.5, 3.4, x, jz0 - gapHalf - 2.6);
      if (!exm.noSideZebra) for (let z = jz0 - gapHalf + 0.55; z < jz0 + gapHalf - 0.3; z += 1.0) bar(3.4, 0.5, -W / 2 - 2.6, z);
    }
  }
  // natur i bygaden: sommertræer langs fortovets yderkant og en række træer bag husene
  const streetRows = [];
  if (exm.street) {
    const rx = (exm.cyclePath || RB ? W / 2 + 2.5 : W / 2 + 0.2) + 3.5, lx = -((RB ? W / 2 + 2.5 : W / 2 + 0.2) + 3.5), clear = z => (jz0 !== null && Math.abs(z - jz0) < (RB ? RB + 2 : gapHalf + 5)) || (exm.gaps || []).some(([a, b]) => z < a + 2 && z > b - 2); // gaps: indkørsler uden træer og hæk
    /* 9. dec. 2026: kameraets hele vej mellem nøglebillederne tælles med, og intet træ eller lygtepæl må stå i sigtelinjen
       fra kameraet ned til det, det ser på (før kunne et træ glide ind foran handlingen midt i en animation) */
    const ck = spec.timeline?.cam || [], camKeys = [], sight = [];
    for (let i = 0; i < ck.length; i++) { const k0 = ck[i], k1 = ck[i + 1] || k0; for (let f = 0; f < (ck[i + 1] ? 1 : 1.01); f += 0.125) { const k = k0.map((v, j) => v + (k1[j] - v) * f); camKeys.push([k[1], k[3]]); sight.push([k[1], k[3], k[4], k[6]]); } }
    if (spec.cam) { camKeys.push([spec.cam.pos[0], spec.cam.pos[2]]); sight.push([spec.cam.pos[0], spec.cam.pos[2], spec.cam.look[0], spec.cam.look[2]]); }
    const segD = (x, z, [ax, az, bx, bz]) => { const dx = bx - ax, dz = bz - az, u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - ax - dx * u, z - az - dz * u); };
    const nearCam = (x, z, d) => camKeys.some(([cx, cz]) => Math.hypot(cx - x, cz - z) < d) || (spec.timeline && sight.some(l => segD(x, z, l) < 3.2));
    const own = (spec.buildings || []).filter(b => !b.face), taken = (x, z, d) => own.some(b => Math.hypot(b.x - x, b.z - z) < d), PW = 4.2;
    const leafy = (x, z, s, street) => { if (nearCam(x, z, 7)) return; const n = street ? (r() < 0.6 ? 'tree-linden' : 'tree-tall') : r() < 0.75 ? 'tree-round' : 'tree-pine'; if (envTex[n]) { card(n, (n === 'tree-tall' ? 7.2 : n === 'tree-linden' ? 5.6 : n === 'tree-pine' ? 6.2 : 5.4) * s, x, z); blob(x, z, 3 * s, 2 * s); } };
    // gadetræer og lygtepæle skiftes langs fortovets yderkant
    let k = 0; for (let z = NZ - 6; z > -70; z -= 7 + r() * 2, k++) for (const x of [lx, rx]) if (!clear(z)) { if (k % 3 === 2) { if (!nearCam(x, z, 5)) card('lamp', 5.6, x, z); } else leafy(x, z, 0.9 + r() * 0.25, true); }
    for (let z = NZ - 10; z > -80; z -= 6 + r() * 4) for (const sx of [-1, 1]) leafy(sx * (24 + r() * 10), z, 1 + r() * 0.4);
    // husrækker med butikker langs venstre side og bag krydset til højre; facaderne vender mod vejen og står fast
    const back = (RB ? W / 2 + 2.5 : W / 2 + 0.2) + PW + 0.3, rowH = 10, rowW = n => rowH * (envTex[n]?.image.width || 1) / (envTex[n]?.image.height || 1);
    const ROWBODY = { 'row-brick': { x0: 0, x1: 1, eave: 0.76, ridge: 0.95, wall: 0xB9654F, roof: 0x9E3F2A }, 'row-pastel': { x0: 0, x1: 1, eave: 0.66, ridge: 0.92, wall: 0xC9B48E, roof: 0x8F4433 } }; // gavlene er husenes skyggeside: en tone mørkere
    const rxb = (exm.cyclePath || RB ? W / 2 + 2.5 : W / 2 + 0.2) + PW + 0.3;
    // et hus med facaden mod sidevejen må aldrig stå ud over hovedvejens fortov, fodgængerfelt eller kørebane: det skubbes ud bag fortovet
    for (const b of own) { const t = envTex[b.n]; if (!t || b.ry) continue; const w = (b.h || 6) * t.image.width / t.image.height, lim = (b.x < 0 ? back : rxb) + w / 2 + 0.3; if (Math.abs(b.x) < lim) b.x = Math.sign(b.x || 1) * lim; }
    // naboer i samme husrække rykkes udad, så ingen overlapper
    const bw = b => (b.h || 6) * envTex[b.n].image.width / envTex[b.n].image.height, line = own.filter(b => envTex[b.n] && !b.ry).sort((p, q) => Math.abs(p.x) - Math.abs(q.x));
    for (const b of line) for (const p of line) { if (p === b || Math.sign(p.x) !== Math.sign(b.x) || Math.abs(p.z - b.z) > 1 || Math.abs(p.x) >= Math.abs(b.x)) continue; const need = Math.abs(p.x) + (bw(p) + bw(b)) / 2 + 0.4; if (Math.abs(b.x) < need) b.x = Math.sign(b.x) * need; }
    // en hæk, kameraet ser lige ind i enden af, ligner en grøn streg og udelades
    const edgeOn = !!exm.back || (ck.length > 0 && Math.abs(ck[0][1] - rxb) < 2.5);
    let i = 0, hk = 0; for (let z = NZ - 4; z > -78; i++) { const n = i % 2 ? 'row-pastel' : 'row-brick', m = i % 2 ? 'row-brick' : 'row-pastel', w = rowW(n), cz = z - w / 2; z -= w + 0.4;
      if (jz0 !== null && Math.abs(cz - jz0) < (RB ? RB + 1 : gapHalf + PW) + w / 2) continue;
      if (!taken(-back, cz, w / 2 + 3)) streetRows.push({ n, x: -back - 0.05, z: cz, h: rowH, ry: Math.PI / 2, body: ROWBODY[n], depth: 5 });
      if (jz0 !== null && cz < jz0 && !nearCam(rxb, cz, w / 2 + 6) && !taken(rxb, cz, w / 2 + 3)) streetRows.push({ n: m, x: rxb + 0.05, z: cz, h: rowH, ry: -Math.PI / 2, body: ROWBODY[m], depth: 5 });
      // hvor et hus ville stå i vejen for kameraet, står en lav hæk langs fortovet i stedet
      /* 9. dec. 2026: hækstykkerne er 9,2 m brede og overlapper hinanden lidt; hvert andet står 6 cm længere tilbage, så de ikke flimrer i overlappet */
      else if (!edgeOn) for (let hz = cz + w / 2 - 4.2; hz > cz - w / 2; hz -= 8.4) if (!taken(rxb, hz, 4) && !(exm.gaps || []).some(([a, b]) => hz < a + 4.6 && hz > b - 4.6)) streetRows.push({ n: 'hedge', x: rxb + 0.2 + (hk++ % 2) * 0.06, z: hz, h: 1.1, ry: -Math.PI / 2, depth: 1 }); }
    // byen i det fjerne og lave hække langs sidevejens fortov
    /* 9. dec. 2026: byen i det fjerne står på begge sider af vejen, så vejen fortsætter mellem husene i stedet for at ende i en husfacade */
    { const fw = 9 * (envTex['row-far']?.image.width || 1600) / (envTex['row-far']?.image.height || 417), x0 = W / 2 + 6 + fw / 2;
      for (const sx of [-1, 1]) for (const k of [0, 1]) { streetRows.push({ n: 'row-far', x: sx * (x0 + k * (fw + 0.3)), z: -82, h: 9 }); if (exm.back) streetRows.push({ n: 'row-far', x: sx * (x0 + k * (fw + 0.3)), z: NZ + 2, h: 9, ry: Math.PI }); } }
    if (RB) for (const sx of [-1, 1]) for (let x = sx * (RB + 5); Math.abs(x) < 45; x += sx * 8.5) for (const sz of [-1, 1]) streetRows.push({ n: 'hedge', x, z: jz0 + sz * (5.7 + PW + 0.6) + (Math.round(Math.abs(x) / 8.5) % 2) * 0.06 * sz, h: 1.1, ry: sz > 0 ? Math.PI : 0, depth: 1 });
    if (spec.road === 'junction') for (const sx of [-1, 1]) for (let x = sx * (W / 2 + 14); Math.abs(x) < 40; x += sx * 8.5) if (!taken(x, jz0 - gapHalf - PW - 0.6, 5)) streetRows.push({ n: 'hedge', x, z: jz0 - gapHalf - PW - 0.6 - (Math.round(Math.abs(x) / 8.5) % 2) * 0.06, h: 1.1, depth: 1 });
    // inventar langs venstre fortov, tæt på facaderne
    const kit = ['bikes', 'planter', 'bench', 'bin', 'planter'], kh = { bikes: 1.1, planter: 1.0, bench: 0.9, bin: 1.1 };
    let j = 0; for (let z = 12; z > -60; z -= 5 + r() * 3) { if (clear(z) || nearCam(-back + 1.1, z, 5)) continue; const n = kit[j++ % kit.length]; card(n, kh[n], -back + 1.1, z); blob(-back + 1.1, z, kh[n] * 1.2, 1); }
  }
  for (const [n, x, z, h, ry] of spec.props || []) { const c = card(n, h, x, z, ry); if (c) blob(x, z, h * 0.45, h * 0.3); }
  // Sving og bakker: den lige vej er dækket efter z = -10, og en ekstra vejstrækning er lagt oven på, drejet sidelæns (sving) eller hældet (bakke).
  if (exm.bend) {
    // En rigtig kurve: vejen efter z = -10 er en kæde af korte lige stykker, der hver drejes lidt mere, så banerne bøjer i stedet for at knække.
    const cover = new T.Mesh(new T.PlaneGeometry(W + 16, 160), mat(painted ? 0xFFFFFF : env.ground)); if (painted) { cover.material.color.set(0xFFFFFF); const gt = envTex.grass.clone(); gt.needsUpdate = true; gt.wrapS = gt.wrapT = T.RepeatWrapping; gt.repeat.set((W + 16) / 10, 16); cover.material.map = gt; } else { const gt = groundTex.clone(); gt.needsUpdate = true; gt.repeat.set((W + 16) * 36 / 300, 160 * 36 / 300); cover.material.map = gt; } /* samme plettede underlag som resten (sne havde et fladt bånd) */ cover.rotation.x = -Math.PI / 2; cover.position.set(0, 0.05, -90); scene.add(cover);
    const turn = exm.bend === 'left' ? 0.55 : exm.bend === 'right' ? -0.55 : exm.bend === 'sharpLeft' ? 0.95 : exm.bend === 'sharpRight' ? -0.95 : 0;
    const SEG = 10, N = 12, CURVE = 5;
    let parent = new T.Group(); parent.position.set(0, 0, -10); scene.add(parent);
    for (let i = 0; i < N; i++) {
      const g = new T.Group(); g.rotation.y = i < CURVE ? turn / CURVE : 0; if (i) g.position.set(0, 0, -SEG); parent.add(g); parent = g;
      const part = (w, d, color, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), mat(color)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); g.add(m); return m; };
      const road = part(W, SEG + 0.5, 0x2D343B, 0, 0.07, -SEG / 2); if (painted && envTex.asphalt) { road.material.color.set(0xFFFFFF); road.material.map = asphaltFor(W, SEG); } else { if (envTex.asphalt) road.material.color.set(0xFFFFFF); const rt = roadTex.clone(); rt.needsUpdate = true; rt.repeat.set(1.4, 24 * (SEG + 0.5) / 200); road.material.map = rt; } /* 16. nov. 2026: samme overflade som den lige vej; i sne var svinget mørk asfalt ved siden af en snedækket vej */
      for (const x of [-E, E]) part(0.16, SEG + 0.5, WHITE, x, 0.08, -SEG / 2);
      for (const z of [-2.5, -7.5]) part(0.14, 2, WHITE, 0, 0.08, z);
      for (const sx of [-1, 1]) { const tx = sx * (W / 2 + 4 + ((i * 7 + (sx > 0 ? 3 : 0)) % 4)); const tc = i % 2 === (sx > 0 ? 0 : 1) ? card((i + (sx > 0 ? 1 : 0)) % 2 ? 'tree-pine' : 'tree-round', 5.4, tx, -SEG / 2) : null; if (tc) { scene.remove(tc); g.add(tc); } }
      if (exm.cyclePath) { /* 22. nov. 2026: sti og kantsten følger hvert svingstykke (lidt længere, så den ydre side ikke har huller) */
        const cp = part(2.3, SEG + 1.4, 0x2D343B, W / 2 + 1.35, 0.075, -SEG / 2); if (envTex.asphalt) { cp.material.color.set(0xE4DFDA); cp.material.map = asphaltFor(2.3, SEG); }
        const kb = new T.Mesh(new T.BoxGeometry(0.2, 0.1, SEG + 0.9), mat(0x6E7378)); kb.position.set(W / 2 + 0.1, 0.12, -SEG / 2); g.add(kb);
      }
      if (exm.guardrail) for (const sx of [-1, 1]) { const rail = new T.Mesh(new T.BoxGeometry(0.15, 0.5, SEG + 0.2), mat(0xC2CCD6)); rail.position.set(sx * (W / 2 + 0.9), 0.7, -SEG / 2); g.add(rail); }
    }
  }
  if (exm.guardrail && !exm.bend) for (const sx of [-1, 1]) { box(0.16, 0.42, 90, 0xC2CCD6, sx * (W / 2 + 0.9), 0.78, -35, false); for (let z = 12; z > -80; z -= 4) box(0.14, 0.8, 0.14, 0x4A5560, sx * (W / 2 + 0.9), 0.4, z, false); }
  if (exm.footbridge) { box(0.7, 5.2, 0.7, 0x6B7077, -W / 2 - 1.2, 2.6, -9); box(0.7, 5.2, 0.7, 0x6B7077, W / 2 + 1.2, 2.6, -9); box(W + 4, 0.5, 2.4, 0x8A929A, 0, 5.3, -9); box(W + 4, 0.9, 0.12, 0xC2CCD6, 0, 6, -10.1); }
  if (exm.bridge) { flat(60, 8, 0x3E6F9A, 0, 0.01, -14); box(W + 2, 0.35, 9, 0x9AA3AB, 0, 0.1, -14); for (const sx of [-1, 1]) { box(0.35, 1.0, 9.2, 0xC2CCD6, sx * (W / 2 + 0.5), 0.75, -14); } }
  if (exm.gravel) { flat(W, 200, 0xB59D78, 0, 0.012, -50); }
  if (exm.leaves) { for (let i = 0; i < 70; i++) { const lf = new T.Mesh(new T.CircleGeometry(0.22, 6), mat(i % 2 ? 0xE08A1E : 0xC9A200)); lf.rotation.x = -Math.PI / 2; lf.position.set((r() - 0.5) * (W - 1), 0.04, 8 - r() * 40); scene.add(lf); } }
  // skin: ingen tegnet plet (en flad grå firkant så kunstig ud); scenen beholder den almindelige vej
  if (exm.school) { box(0.16, 2.4, 0.16, 0x2B3138, W / 2 + 1.2, 1.2, -5); box(1.3, 1.3, 0.08, 0xFFD60A, W / 2 + 1.2, 2.8, -5); }
  // Trafiklys før et kryds: en stolpe med tre lamper, og den tændte lampe er den spørgsmålet nævner.
  if (exm.trafficLight) {
    const z = (spec.jz ?? spec.rz ?? -14) + 6, x = W / 2 + 0.8;
    box(0.18, 3.6, 0.18, 0x2B3138, x, 1.8, z); box(0.55, 1.5, 0.45, 0x1F2328, x, 3.9, z);
    [[0xD42F2F, 'red', 4.35], [0xFFD60A, 'yellow', 3.9], [0x58CC02, 'green', 3.45]].forEach(([c, n, y]) => { const lamp = new T.Mesh(new T.SphereGeometry(0.17, 12, 8), new T.MeshBasicMaterial({ color: n === exm.trafficLight ? c : 0x3A3F45 })); lamp.position.set(x, y, z + 0.24); scene.add(lamp); });
    box(exm.lanes ? W / 2 - 0.3 : 3, 0.02, exm.street ? 0.3 : 0.18, WHITE, exm.lanes ? W / 4 : 1.7, 0.03, z - 0.6, false); // stop line, over alle vores spor
    // allSignals: et rigtigt signalreguleret kryds har en lygte til hver tilkørsel; tværtrafikken har modsat farve af vores
    if (exm.allSignals && spec.jz !== undefined) {
      const cross = exm.trafficLight === 'red' ? 'green' : 'red', jz = spec.jz;
      const post = (px, pz, ry, state) => {
        const g = new T.Group(); g.position.set(px, 0, pz); g.rotation.y = ry; scene.add(g);
        g.add(box(0.18, 3.6, 0.18, 0x2B3138, 0, 1.8, 0)); g.add(box(0.55, 1.5, 0.45, 0x1F2328, 0, 3.9, 0));
        [[0xD42F2F, 'red', 4.35], [0xFFD60A, 'yellow', 3.9], [0x58CC02, 'green', 3.45]].forEach(([c, n, y]) => { const lamp = new T.Mesh(new T.SphereGeometry(0.17, 12, 8), new T.MeshBasicMaterial({ color: n === state ? c : 0x3A3F45 })); lamp.position.set(0, y, 0.24); g.add(lamp); });
      };
      post(-(W / 2 + 0.8), jz - 6, Math.PI, exm.trafficLight); // modkørende
      post(-(W / 2 + 1.2), jz + 4.2, -Math.PI / 2, cross); // fra venstre
      post(W / 2 + 1.2, jz - 4.2, Math.PI / 2, cross); // fra højre
      if (exm.street) {
        // de modkørendes stoplinje, lige før fodgængerfeltet på den anden side af krydset
        box(W / 2 - 0.3, 0.02, 0.3, WHITE, -W / 4, 0.03, jz - gapHalf - 4.95, false);
        // tværtrafikkens stoplinjer: fra venstre før fodgængerfeltet, fra højre ved kantstenen; hver dækker kun sit eget spor
        box(0.3, 0.02, gapHalf - 0.2, WHITE, -W / 2 - 4.95, 0.03, jz + gapHalf / 2, false); box(0.3, 0.02, gapHalf - 0.2, WHITE, W / 2 + 1.0, 0.03, jz - gapHalf / 2, false);
        /* Fodgængersignaler i begge ender af hvert fodgængerfelt: rød stående og grøn gående mand. Felterne over hovedvejen
           følger tværtrafikken, felterne over sidevejen følger os. Hovedet har en lampeflade på begge sider. */
        const manTex = st => {
          const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#16191D'; g.fillRect(0, 0, 64, 128); g.lineCap = 'round';
          const man = (cy, col, walk) => { g.fillStyle = g.strokeStyle = col; g.beginPath(); g.arc(32, cy - 20, 6, 0, 7); g.fill(); g.lineWidth = 8; g.beginPath(); g.moveTo(32, cy - 10); g.lineTo(32, cy + 6); g.stroke(); g.lineWidth = 6; g.beginPath();
            if (walk) { g.moveTo(32, cy + 6); g.lineTo(22, cy + 24); g.moveTo(32, cy + 6); g.lineTo(42, cy + 24); g.moveTo(32, cy - 6); g.lineTo(21, cy + 4); g.moveTo(32, cy - 6); g.lineTo(43, cy + 2); }
            else { g.moveTo(28, cy + 6); g.lineTo(28, cy + 24); g.moveTo(36, cy + 6); g.lineTo(36, cy + 24); g.moveTo(26, cy - 7); g.lineTo(24, cy + 8); g.moveTo(38, cy - 7); g.lineTo(40, cy + 8); }
            g.stroke(); };
          man(36, st === 'red' ? '#FF3B30' : '#3A2626', false); man(98, st === 'green' ? '#58CC02' : '#22301E', true); // slukket lampe er mørk
          const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; signTextures.push(t); return t;
        };
        const ped = (px, pz, ry, st) => {
          const g = new T.Group(); g.position.set(px, 0, pz); g.rotation.y = ry; scene.add(g);
          g.add(box(0.12, 2.5, 0.12, 0x2B3138, 0, 1.25, 0)); g.add(box(0.36, 0.72, 0.24, 0x1F2328, 0, 2.3, 0));
          const fm = new T.MeshBasicMaterial({ map: manTex(st), toneMapped: false });
          for (const sd of [1, -1]) { const f = new T.Mesh(new T.PlaneGeometry(0.3, 0.6), fm); f.position.set(0, 2.3, sd * 0.125); f.rotation.y = sd > 0 ? 0 : Math.PI; g.add(f); }
        };
        const zx = jz - gapHalf - 2.6, sideX = -W / 2 - 2.6;
        ped(-(W / 2 + 0.7), zx, Math.PI / 2, cross); ped(W / 2 + 0.7, zx, Math.PI / 2, cross); // over hovedvejen
        ped(sideX, jz - gapHalf - 0.7, 0, exm.trafficLight); ped(sideX, jz + gapHalf + 0.7, 0, exm.trafficLight); // over sidevejen
      }
    }
  }
  // Malede vejmarkeringer før et kryds: vognbanepile, STOP, en stor hvid trekant og hajtænder.
  if (exm.paint || exm.laneArrows) {
    const z = (spec.jz ?? spec.rz ?? -14) + 9.5;
    const paintTex = kind => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#FEFFED'; g.strokeStyle = '#FEFFED';
      if (kind === 'arrow-straight' || kind === 'arrow-both') { g.fillRect(112, 90, 32, 150); g.beginPath(); g.moveTo(128, 10); g.lineTo(176, 96); g.lineTo(80, 96); g.closePath(); g.fill(); }
      if (kind === 'arrow-both') { g.lineWidth = 30; g.beginPath(); g.moveTo(128, 230); g.lineTo(128, 190); g.quadraticCurveTo(128, 150, 190, 150); g.stroke(); g.beginPath(); g.moveTo(232, 150); g.lineTo(184, 118); g.lineTo(184, 182); g.closePath(); g.fill(); }
      if (kind === 'arrow-both-left') { g.fillRect(112, 90, 32, 150); g.beginPath(); g.moveTo(128, 10); g.lineTo(176, 96); g.lineTo(80, 96); g.closePath(); g.fill(); g.lineWidth = 30; g.beginPath(); g.moveTo(128, 230); g.lineTo(128, 190); g.quadraticCurveTo(128, 150, 66, 150); g.stroke(); g.beginPath(); g.moveTo(24, 150); g.lineTo(72, 118); g.lineTo(72, 182); g.closePath(); g.fill(); }
      if (kind === 'arrow-right') { g.lineWidth = 34; g.beginPath(); g.moveTo(112, 236); g.lineTo(112, 150); g.quadraticCurveTo(112, 96, 170, 96); g.stroke(); g.beginPath(); g.moveTo(236, 96); g.lineTo(168, 50); g.lineTo(168, 142); g.closePath(); g.fill(); }
      if (kind === 'arrow-left') { g.lineWidth = 34; g.beginPath(); g.moveTo(144, 236); g.lineTo(144, 150); g.quadraticCurveTo(144, 96, 86, 96); g.stroke(); g.beginPath(); g.moveTo(20, 96); g.lineTo(88, 50); g.lineTo(88, 142); g.closePath(); g.fill(); }
      if (kind === 'triangle') { g.beginPath(); g.moveTo(10, 30); g.lineTo(246, 30); g.lineTo(128, 236); g.closePath(); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(70, 70); g.lineTo(186, 70); g.lineTo(128, 170); g.closePath(); g.fill(); }
      if (kind === 'stop') { g.font = '900 120px Rubik, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(128, 128); g.scale(1, 1.7); g.fillText('STOP', 0, 0, 250); g.restore(); }
      const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; signTextures.push(t); return t;
    };
    const lay = (kind, x, zz, w = 1.8, h = 3.0, rot = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: paintTex(kind), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.rotation.z = rot; m.position.set(x, 0.045, zz); scene.add(m); };
    /* laneArrows (8. dec. 2026): lange vognbanepile i hvert spor, malet to gange før krydset som på rigtige veje.
       Hver er [form, x, retning]; retning -1 er de modkørendes spor, hvor pilen vender den anden vej. */
    const jzA = spec.jz ?? spec.rz ?? -14;
    for (const [k, x, d = 1] of exm.laneArrows || []) for (const off of [11, 18]) lay(k, x, jzA + d * (d > 0 ? off : off - 1.5), 1.9, 4.8, d < 0 ? Math.PI : 0);
    for (const k of exm.paint || []) { if (k === 'arrow-both' || k === 'arrow-straight' || k === 'arrow-right' || k === 'arrow-left') lay(k, 1.7, z); if (k === 'stop') { lay('stop', 1.7, z - 2.2, 2.6, 2.4); } if (k === 'triangle') lay('triangle', 1.7, z - 1, 2.4, 2.4); }
  }
  // Studie: ved spørgsmål om kørekort, prøver, alkohol, piller, træthed eller elbiler dækkes vejen af et rent gulv, din bil står midt på det, og de nævnte rekvisitter står rundt om den.
  if (spec.studio) {
    const floor = new T.Mesh(new T.CircleGeometry(160, 48), mat(0xF1F2F4)); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.09, -2); scene.add(floor);
    const ring = new T.Mesh(new T.RingGeometry(4.6, 4.9, 48), mat(0xFFD60A)); ring.rotation.x = -Math.PI / 2; ring.position.set(1.0, 0.1, 0.4); scene.add(ring);
    const slots = [[2.6, 1.0], [-0.6, -3.2], [5.0, -4.6], [-5.4, 2.4]];
    Object.values(props).forEach((pm, i) => { const c = cloneCard(T, pm); c.position.set(slots[i][0], 0, slots[i][1]); scene.add(c); blob(slots[i][0], slots[i][1], 2.2, 1.4); });
  }
  // Vejudformninger som spørgsmålet nævner: fodgængerovergang, tunnel, busbane, trafikø, skraveret område, vejarbejde, parkeringsbåse, parkeringsplads, enkeltrettet vej, svingbane.
  // Hvor en vognbane eller vejen ender, er alt ud over indsnævringen igen rabat: græs over den gamle vej og en ny hvid kantlinje.
  const vergeFrom = (x2, zb) => {
    const x3 = W / 2 + 3, g = new T.PlaneGeometry(x3 - x2, 100 + zb), m = mat(painted ? 0xFFFFFF : env.ground);
    if (painted) { const t = envTex.grass.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set((x3 - x2) / 10, (100 + zb) / 10); m.map = t; }
    const v = new T.Mesh(g, m); v.rotation.x = -Math.PI / 2; v.position.set((x2 + x3) / 2, 0.04, (zb - 100) / 2); scene.add(v);
    box(0.16, 0.02, 100 + zb, WHITE, x2 + 0.05, 0.06, (zb - 100) / 2, false);
  };
  if (exm.merge) {
    const x1 = W / 2, x2 = W / 4, za = -1, zb = -17, g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute([x1, 0.04, za, x2, 0.04, zb, x1, 0.04, zb], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    const wm = mat(painted ? 0xFFFFFF : env.ground, { side: T.DoubleSide }); if (painted) { g.setAttribute('uv', new T.Float32BufferAttribute([x1 / 10, za / 10, x2 / 10, zb / 10, x1 / 10, zb / 10], 2)); const t = envTex.grass.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1, 1); wm.map = t; }
    const wedge = new T.Mesh(g, wm); scene.add(wedge);
    const L = Math.hypot(x1 - x2, za - zb), edge = box(0.18, 0.02, L, WHITE, (x1 + x2) / 2, 0.06, (za + zb) / 2, false); edge.rotation.y = Math.atan2(x1 - x2, za - zb);
    vergeFrom(x2, zb);
  }
  if (exm.yard) {
    // En lukket øvelsesbane: én bred asfaltplade over vejen, et lavt hegn rundt om den og kegler, der markerer øvelsen.
    flat(36, 52, 0x23292E, 0, 0.07, -16);
    const cone = (x, z) => { const k = new T.Mesh(new T.ConeGeometry(0.28, 0.8, 8), mat(0xFF7A00)); k.position.set(x, 0.47, z); scene.add(k); };
    box(0.12, 0.7, 52, 0xC9CED4, -18, 0.4, -16, false); box(0.12, 0.7, 52, 0xC9CED4, 18, 0.4, -16, false); box(36, 0.7, 0.12, 0xC9CED4, 0, 0.4, -42, false);
    if (exm.yard === 'straight') { for (let z = -2; z > -30; z -= 3.2) { cone(-2.2, z); cone(2.2, z); } for (let x = -2.2; x <= 2.2; x += 1.1) cone(x, -30); }
    else if (exm.yard === 'uturn') { for (let a = 0; a <= Math.PI + 0.01; a += Math.PI / 10) { cone(1.5 + 6 * Math.cos(a), -9 - 6 * Math.sin(a)); cone(1.5 + 3 * Math.cos(a), -9 - 3 * Math.sin(a)); } }
    else if (exm.yard === 'bay') { for (const [bx, bz, bw, bd] of [[5.5, -9, 3, 0.15], [5.5, -15, 3, 0.15], [4, -12, 0.15, 6], [7, -12, 0.15, 6]]) box(bw, 0.02, bd, WHITE, bx, 0.09, bz, false); cone(4, -9); cone(7, -9); cone(4, -15); cone(7, -15); }
    else { for (let z = -4; z >= -12; z -= 1.6) cone(5.5, z); for (let x = 5.5; x >= -1; x -= 1.6) cone(x, -12); }
  }
  if (exm.narrow) {
    const x1 = W / 2, x2 = W / 2 - 1.9, za = -1, zb = -15, g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute([x1, 0.04, za, x2, 0.04, zb, x1, 0.04, zb], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    const nm = mat(painted ? 0xFFFFFF : env.ground, { side: T.DoubleSide }); if (painted) { g.setAttribute('uv', new T.Float32BufferAttribute([x1 / 10, za / 10, x2 / 10, zb / 10, x1 / 10, zb / 10], 2)); const t = envTex.grass.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1, 1); nm.map = t; }
    scene.add(new T.Mesh(g, nm));
    const L = Math.hypot(x1 - x2, za - zb), edge = box(0.18, 0.02, L, WHITE, (x1 + x2) / 2, 0.06, (za + zb) / 2, false); edge.rotation.y = Math.atan2(x1 - x2, za - zb);
    vergeFrom(x2, zb);
  }
  if (exm.ramp) {
    // Accelerationsbane: en strimmel langs højre vejkant, der smalner ind i vejen længere fremme.
    const xa = W / 2, xb = W / 2 + 3.6, z0r = 12, z1r = -2, z2r = -18, pts = [[xa, z0r], [xb, z0r], [xb, z1r], [xa, z0r], [xb, z1r], [xa, z1r], [xb, z1r], [xa, z2r], [xa, z1r]];
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts.flatMap(([x, z]) => [x, 0.03, z]), 3)); g.setAttribute('normal', new T.Float32BufferAttribute(pts.flatMap(() => [0, 1, 0]), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(pts.flatMap(([x, z]) => [x / 7, z / 7]), 2));
    const rm = mat(envTex.asphalt ? 0xFFFFFF : 0x2D343B, { side: T.DoubleSide }); if (envTex.asphalt) { const t = envTex.asphalt.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1, 1); rm.map = t; } scene.add(new T.Mesh(g, rm));
    box(0.15, 0.02, z0r - z1r, WHITE, xb - 0.1, 0.06, (z0r + z1r) / 2, false);
    const dl = Math.hypot(xb - xa, z1r - z2r), diag = box(0.15, 0.02, dl, WHITE, (xa + xb) / 2, 0.06, (z1r + z2r) / 2, false); diag.rotation.y = Math.atan2(xb - xa, z1r - z2r);
  }
  if (exm.tow) box(0.07, 0.07, exm.tow.z1 - exm.tow.z2, 0x1F2328, exm.tow.x, 0.62, (exm.tow.z1 + exm.tow.z2) / 2, false);
  if (exm.bumps) for (const z of [-5, -9.5, -14]) { box(W, 0.16, 1.3, 0xD7D9DC, 0, 0.1, z, false); for (let i = -2; i <= 2; i++) box(W / 6, 0.17, 0.5, 0x2B3138, i * W / 5, 0.11, z, false); }
  if (exm.zebra) for (let i = -4; i <= 4; i++) box(0.6, 0.02, 2.4, WHITE, i * 0.95 * (W / 7), 0.03, -7, false);
  if (exm.tunnel) {
    // Kameraet står inde i røret: vægge, et lavt mørkt loft, en række lamper, refleksbånd langs kantstenen og en mørk ende forude.
    box(0.6, 5.4, 92, 0x8A9097, -W / 2 - 0.4, 2.7, -13); box(0.6, 5.4, 92, 0x8A9097, W / 2 + 0.4, 2.7, -13); box(W + 2, 0.7, 92, 0x4C535A, 0, 5.75, -13);
    for (let z = 26; z > -56; z -= 6) { box(0.9, 0.1, 0.9, 0xFFF2B0, 0, 5.35, z, false, true); box(0.16, 0.2, 0.5, 0xFFD60A, -W / 2 + 0.05, 0.3, z - 3, false, true); box(0.16, 0.2, 0.5, 0xFFD60A, W / 2 - 0.05, 0.3, z - 3, false, true); }
    box(W + 2, 6.4, 0.6, 0x15181C, 0, 3.2, -58);
  }
  if (exm.busLane) { flat(2.6, 200, 0xB5543A, W / 2 - 1.5, 0.014, -50); for (let z = 6; z > -50; z -= 11) { box(0.9, 0.02, 0.12, WHITE, W / 2 - 1.5, 0.04, z, false); box(0.12, 0.02, 0.9, WHITE, W / 2 - 1.5, 0.04, z, false); } }
  if (exm.island) { box(1.6, 0.3, 8, 0xB9C0C6, 0, 0.15, -5); for (const z of [-1.2, -8.8]) { box(0.28, 0.9, 0.28, 0x1F2328, 0, 0.75, z); box(0.3, 0.2, 0.3, 0xFFD60A, 0, 1.1, z, false); } }
  if (exm.hatch) {
    // Skraveret område: en hvidkantet strimmel med diagonale striber, malet på ét canvas, så intet løber ud over kanten.
    const c = document.createElement('canvas'); c.width = 128; c.height = 640; const g = c.getContext('2d'); g.strokeStyle = '#FEFFED'; g.fillStyle = '#FEFFED'; g.lineWidth = 8; g.strokeRect(6, 6, 116, 628); g.lineWidth = 9;
    g.save(); g.beginPath(); g.rect(10, 10, 108, 620); g.clip(); for (let y = -140; y < 760; y += 44) { g.beginPath(); g.moveTo(0, y + 120); g.lineTo(128, y); g.stroke(); } g.restore();
    const ht = new T.CanvasTexture(c); ht.encoding = T.sRGBEncoding; const hm = new T.Mesh(new T.PlaneGeometry(2.6, 13), new T.MeshBasicMaterial({ map: ht, transparent: true, depthWrite: false })); hm.rotation.x = -Math.PI / 2; hm.position.set(0, 0.04, -11); scene.add(hm);
  }
  if (exm.roadworks) {
    for (let i = 0; i < 6; i++) { const c = new T.Mesh(new T.ConeGeometry(0.3, 0.85, 8), mat(0xFF7A00)); c.position.set(0.9 - i * 0.28, 0.42, -4 - i * 1.6); scene.add(c); }
    box(2.2, 0.9, 0.2, 0xFFD60A, -1.9, 0.9, -13); box(2.2, 0.35, 0.22, 0x1F2328, -1.9, 0.9, -13, false); box(3, 0.1, 6, 0x6B7077, -1.9, 0.05, -16);
    box(0.16, 1.2, 0.16, 0x2B3138, 4.6, 0.6, -6); box(1.1, 1.1, 0.08, 0xFFD60A, 4.6, 1.6, -6);
  }
  if (exm.bays) {
    for (let i = 0; i < 5; i++) box(0.12, 0.02, 4.6, WHITE, W / 2 + 0.2 + 2.6, 0.03, 4 - i * 4.6 + 0, false);
    flat(2.7, 28, 0x3A4048, W / 2 + 1.55 + 0.3, 0.01, -8);
    for (let i = 0; i < 5; i++) box(2.7, 0.02, 0.12, WHITE, W / 2 + 1.9, 0.03, 4.6 - i * 4.6, false);
    box(0.16, 2.4, 0.16, 0x2B3138, W / 2 + 3.9, 1.2, -4); box(0.9, 0.9, 0.08, 0x1CB0F6, W / 2 + 3.9, 2.6, -4); box(0.2, 0.5, 0.1, WHITE, W / 2 + 3.9, 2.6, -3.94, false);
  }
  if (exm.garage) {
    box(18, 11, 14, 0x9AA3AB, 13, 5.5, -22); box(10, 4.2, 0.6, 0x23272C, 13, 2.1, -14.8, false); for (const y of [4.8, 8]) box(17.4, 0.5, 0.5, 0xE3E5E8, 13, y, -14.6, false);
    box(0.16, 2.4, 0.16, 0x2B3138, 6.6, 1.2, -8); box(1.1, 1.1, 0.08, 0x1CB0F6, 6.6, 2.7, -8); box(0.25, 0.6, 0.1, WHITE, 6.6, 2.7, -7.94, false);
  }
  if (exm.oneway) for (const z of [-3, -14]) { box(0.16, 2.4, 0.16, 0x2B3138, W / 2 + 1.3, 1.2, z); box(1.5, 0.8, 0.08, 0x1CB0F6, W / 2 + 1.3, 2.7, z); box(0.9, 0.16, 0.1, WHITE, W / 2 + 1.3, 2.7, z + 0.06, false); const hd = box(0.4, 0.4, 0.1, WHITE, W / 2 + 1.3, 2.7, z + 0.06, false); hd.rotation.z = Math.PI / 4; hd.position.x = W / 2 + 1.65; }
  if (exm.turnLane) for (const z of [-3, -12]) {
    // Vejpil: en skaft og en trekantet spids, bøjet mod venstre.
    const sh = new T.Shape(); sh.moveTo(-0.11, 0); sh.lineTo(0.11, 0); sh.lineTo(0.11, 1.5); sh.lineTo(0.5, 1.5); sh.lineTo(0, 2.3); sh.lineTo(-0.5, 1.5); sh.lineTo(-0.11, 1.5); sh.closePath();
    const ar = new T.Mesh(new T.ShapeGeometry(sh), new T.MeshBasicMaterial({ color: 0xFEFFED, side: T.DoubleSide })); ar.rotation.set(-Math.PI / 2, 0, 0.55); ar.position.set(-W / 4, 0.04, z + 1.1); scene.add(ar);
  }
  // Den del spørgsmålet handler om (spec.mark) vises af nærbilledet i draw(), ikke af en ring.
  if (spec.road === 'rail') {
    const rz = spec.rz; flat(200, 5, 0x6A6F73, 0, 0.01, rz);
    for (const dz of [-0.75, 0.75]) box(200, 0.1, 0.1, 0xC2CCD6, 0, 0.12, rz + dz, false);
    for (let x = -60; x < 60; x += 0.9) box(0.3, 0.07, 2.6, 0x5B4636, x, 0.05, rz, false);
    box(7, 0.02, 0.3, 0xFEFFED, 0, 0.025, rz + 4.2, false);
    for (const sx of [4.4, -4.4]) {
      const sz = rz + 3.4 * Math.sign(sx);
      box(0.2, 3.4, 0.2, 0x2B3138, sx, 1.7, sz); box(1.1, 0.8, 0.12, 0xFEFFED, sx, 3.2, sz);
      for (const dx of [-0.28, 0.28]) { const l = new T.Mesh(new T.SphereGeometry(0.2, 12, 8), new T.MeshBasicMaterial({ color: ex.redLights ? 0xFF3B30 : 0x4A4F55 })); l.position.set(sx + dx, 3.2, sz + 0.1 * Math.sign(sx)); scene.add(l); }
      if (ex.barrier) { const a = box(0.12, 0.12, 3.4, 0xFEFFED, sx * 0.9, 2.2, sz + (sx > 0 ? -1.3 : 1.3)); a.rotation.x = Math.sign(sx) * -0.9; }
    }
    if (ex.train) for (let i = 0; i < 4; i++) box(9, 3.2, 2.7, i ? 0xB5543A : 0x3F5F73, -40 - i * 9.4, 1.9, rz);
  }
  // Malet facade: rækker af mørke vinduer med lyse rammer; ganges med væggens farve.
  const facadeTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 128, 128); for (let row = 0; row < 2; row++) for (let col = 0; col < 3; col++) { const x = 12 + col * 38, y = 14 + row * 54; g.fillStyle = '#F4F0E6'; g.fillRect(x - 3, y - 3, 30, 40); g.fillStyle = '#6F8793'; g.fillRect(x, y, 24, 34); g.fillStyle = '#A9BCC2'; g.fillRect(x, y, 24, 10); g.fillStyle = '#F4F0E6'; g.fillRect(x + 11, y, 2, 34); } const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; })();
  if (ex.town && !exm.yard) for (let z = 8; z > -60; z -= 11 + r() * 3) for (const sx of [-1, 1]) {
    const x = sx * (8.5 + r() * 1.5), h = 3 + r() * 2, hn = ['house-a', 'house-b', 'house-c'][Math.floor(r() * 3)];
    if (envTex[hn]) { card(hn, hn === 'house-c' ? 4.4 : 3.6 + h * 0.9, x, z); blob(x, z, 6, 3); continue; }
    const wall = box(5, h, 6, [0xD9CDB4, 0xE0B97C, 0x9FB5AE, 0xD8A58A][Math.floor(r() * 4)], x, h / 2, z); wall.material.map = facadeTex; box(5.4, 0.5, 6.4, [0xB5543A, 0x8A4B38, 0x6E5A4A][Math.floor(r() * 3)], x, h + 0.25, z);
  }
  // Motorvej: stålværn mod den modsatte kørebane til venstre (ingen gul linje: i Danmark markerer gul
  // vejarbejde), reflekspæle til højre.
  // Til højre for den brede kantlinje: et nødspor, kun hvor en stoppet bil står på det. Det er smallere og
  // lysere end en vognbane, så det aldrig læses som en ekstra vognbane eller en sidevej (Kenneth, 16. nov. 2026).
  if (MW) { const bx = -W / 2 - 0.9; box(0.12, 0.32, 200, 0xB8C0C8, bx, 0.62, -50); for (let z = 14; z > -80; z -= 4) box(0.12, 0.75, 0.12, 0x6B7077, bx, 0.38, z);
    // Den modsatte kørebane bag midterrabatten: de samme vognbaner, trafik den anden vej (Kenneth, 16. nov. 2026).
    const ox = -W - 2.4, ow = painted && envTex.asphalt;
    flat(W, 200, ow ? 0xFFFFFF : 0x2D343B, ox, 0, -50).material.map = ow ? envTex.asphalt : roadTex;
    flat(0.3, 200, WHITE, ox - W / 2 + 0.25, 0.02, -50); flat(0.15, 200, WHITE, ox + W / 2 - 0.25, 0.02, -50);
    for (let k = 1; k < MWN; k++) lineAlong(ox - W / 2 + k * W / MWN, WHITE, 3, 6, 0.15);
    const shoulder = !exm.ramp && (spec.actors || []).some(a => a.t === 'car' && a.x > W / 2);
    if (shoulder) flat(2.8, 200, 0x6B7077, W / 2 + 1.4, -0.005, -50);
    for (const z of [10, -4, -18, -32]) box(0.14, 1.2, 0.14, 0x2B3138, W / 2 + (shoulder ? 3.3 : exm.ramp ? 2.1 : 1.2), 0.6, z); }

  // Biler: malet om pr. aktør. Hver models næse peger mod +x; dens midte findes ud fra dens egne grænser.
  const plateMap = plateTexture(T);
  const paintNames = new Set(['portable_nordic_paint', 'portable_paint', 'portable_paint2']);
  const centres = {}, halves = {}, boxes = {}, inkOutline = {}, toonCache = new Map();
  const toonRamp = (() => { const d = new Uint8Array([95, 150, 210, 255]), t = new T.DataTexture(d, 4, 1, T.LuminanceFormat); t.minFilter = t.magFilter = T.NearestFilter; t.needsUpdate = true; return t; })();
  // En fører i en kørende sedan: samme siddende person og sædeplads som i spillet (judge-world.js), hænderne på rattet. Parkerede biler står tomme.
  let driverN = 0, povCar = null, layoutCockpit = null, mirrorPass = null, mirrors = [];
  const addDriver = body => { if (!occupants) return; const raw = body.children[0]?.children[0] || body, d = occupants.create({ identity: driverN++ % 4, width: 0.55, height: 0.66 }); d.position.set(2.5, 0.83, -0.43); raw.add(d); };
  const makeCar = (kind, hex, driver = false) => {
    const model = models[kind] || models.sedan, k = models[kind] ? kind : 'sedan';
    const g = new T.Group(), body = model.scene.clone(true);
    centres[k] ||= (() => { const bb = new T.Box3().setFromObject(model.scene); halves[k] = (bb.max.x - bb.min.x) / 2; boxes[k] = bb; return (bb.min.x + bb.max.x) / 2; })();
    body.traverse(o => {
      if (!o.isMesh) return;
      const list = [].concat(o.material).map(m => { if (PLAIN[kind]) { const col = PLAIN_COLOURS[kind][m.name]; if (!col) return m; const c = m.clone(); c.map = null; c.vertexColors = false; c.color.set(col).convertSRGBToLinear(); c.roughness = 0.6; c.metalness = 0.05; return c; } if (!paintNames.has(m.name)) return m; const c = m.clone(); c.map = null; c.vertexColors = false; c.color.set(hex).convertSRGBToLinear(); /* lakken er en sRGB-brandhex, ligesom alle andre farver her */ c.roughness = 0.5; c.metalness = 0.05; return c; });
      // Trinvis (cel) skygning: 4 flade toner i stedet for blank glans, så bilen ser malet ud ligesom resten af scenen.
      const toon = list.map(m => { if (!m.isMeshStandardMaterial || m.transparent || m.emissiveIntensity > 0.5) return m; const t = (toonCache.get(m) || (toonCache.set(m, new T.MeshToonMaterial({ color: m.color, map: m.map, vertexColors: m.vertexColors, gradientMap: toonRamp, side: m.side, name: m.name })), toonCache.get(m))); return t; });
      o.material = toon.length === 1 ? toon[0] : toon;
    });
    // Konturlinje: en lidt tykkere sort kopi af hver massiv mesh, vendt bagud, ligesom den tegnede kontur i serien.
    const thick = halves[k] * 0.007;
    const outlineMat = (inkOutline[k] ||= new T.MeshBasicMaterial({ color: 0x2B2622, side: T.BackSide }));
    outlineMat.onBeforeCompile = sh => { sh.uniforms.thick = { value: thick }; sh.vertexShader = 'uniform float thick;\n' + sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * thick;'); };
    const hulls = []; body.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && ![].concat(o.material).some(m => m.transparent)) hulls.push(o); });
    for (const o of hulls) { const h = new T.Mesh(o.geometry, outlineMat); h.name = 'ink'; o.add(h); }
    if (k === 'sedan') addPlates(T, body, plateMap);
    if (driver && k === 'sedan') addDriver(body);
    body.position.x = -centres[k]; g.add(body);
    const seat = SEATS[k], bb = boxes[k];
    if (driver && seat && occupants) { const d = occupants.create({ identity: driverN++ % 4, width: seat.w, height: seat.h, hands: false }); d.position.set(halves[k] * (1 - 2 * seat.f), bb.min.y + (bb.max.y - bb.min.y) * seat.y, -(bb.max.z - bb.min.z) / 2 * seat.z); g.add(d); }
    if (driver && k === 'scooter' && scooterRider && !scooterRider.parent) g.add(scooterRider);
    return g;
  };

  // Lygter: to forlygter og to baglygter. Om natten viser alle køretøjer dem, og forlygterne kaster to lysstråler. I tåge, regn og sne er baglygterne og et svagt par forlygter tændt.
  const lampMats = { front: new T.MeshBasicMaterial({ color: 0xFFF6C9 }), rear: new T.MeshBasicMaterial({ color: 0xFF2A1A }) };
  const beamMat = new T.MeshBasicMaterial({ color: 0xFFF2B0, transparent: true, opacity: 0.16, depthWrite: false, side: T.DoubleSide });
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(255,60,40,.9)'); r.addColorStop(1, 'rgba(255,60,40,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  const blueTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(45,123,255,.95)'); r.addColorStop(1, 'rgba(45,123,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  const lit = exm.lampsOn || spec.env === 'night' || spec.env === 'fog' || spec.env === 'rain' || spec.env === 'snow';
  // 16. nov. 2026: på flådebilerne er lygterne modellens egne lygtedele, tændt (LED-strimmel, glas), med en blød glød på
  // hver og et varmt lyskar på vejen om natten, i stedet for hvide kugler sat fast på ydersiden af karrosseriet.
  const LAMP_PARTS = { sedan: { front: ['portable_led'], rear: ['portable_rear050_led'] }, hatch: { front: ['portable_lens'], rear: ['portable_red'] } };
  const lampSpots = {};
  const spotsFor = k => lampSpots[k] ||= (() => {
    const parts = LAMP_PARTS[k], boxes = { front: [[], []], rear: [[], []] }, v = new T.Vector3();
    models[k].scene.updateMatrixWorld(true);
    models[k].scene.traverse(o => {
      if (!o.isMesh) return;
      const mats = [].concat(o.material), pos = o.geometry.attributes.position, idx = o.geometry.index;
      const groups = Array.isArray(o.material) && o.geometry.groups.length ? o.geometry.groups : [{ start: 0, count: idx ? idx.count : pos.count, materialIndex: 0 }];
      for (const gr of groups) {
        const name = mats[gr.materialIndex]?.name, side = parts.front.includes(name) ? 'front' : parts.rear.includes(name) ? 'rear' : null;
        if (!side) continue;
        for (let i = gr.start; i < gr.start + gr.count; i++) { v.fromBufferAttribute(pos, idx ? idx.getX(i) : i).applyMatrix4(o.matrixWorld); boxes[side][v.z < 0 ? 0 : 1].push(v.clone()); }
      }
    });
    const c = list => list.length ? list.reduce((s, p) => s.add(p), new T.Vector3()).divideScalar(list.length) : null;
    return { front: boxes.front.map(c).filter(Boolean), rear: boxes.rear.map(c).filter(Boolean), names: new Set([...parts.front, ...parts.rear]), frontNames: new Set(parts.front) };
  })();
  const softGlow = rgb => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 62); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(0.18, `rgba(${rgb},.75)`); r.addColorStop(0.5, `rgba(${rgb},.18)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(c); signTextures.push(t); return t; };
  const glowFront = softGlow('255,244,214'), glowRear = softGlow('235,30,24');
  const poolTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'); g.scale(1, 0.5); const r = g.createRadialGradient(96, 128, 4, 120, 128, 122); r.addColorStop(0, 'rgba(255,240,200,.8)'); r.addColorStop(0.5, 'rgba(255,236,190,.3)'); r.addColorStop(1, 'rgba(255,236,190,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); const t = new T.CanvasTexture(c); signTextures.push(t); return t; })();
  const litFront = new T.MeshBasicMaterial({ color: 0xFFF6DC }), litRear = new T.MeshBasicMaterial({ color: 0xFF3A2A });
  const lampKind = (kind, a) => { const fk = a.learner || kind === 'police' ? 'sedan' : models[kind] && LAMP_PARTS[kind] ? kind : !EXTRA_KINDS.has(kind) && !PLAIN[kind] && models.sedan && !models[kind] ? 'sedan' : null; return fk && LAMP_PARTS[fk] ? fk : null; };
  // et blinklys: ravfarvet glas, tæt glød og et lille skær på vejen. Lysstyrken styres i tick (userData.blink = hvor meget det lyser fuldt tændt)
  const blinkOff = new T.Color(0x6B4A14), blinkOn = new T.Color(0xFF7A00);
  const blinkGlow = softGlow('255,128,0'), blinkPool = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 31); r.addColorStop(0, 'rgba(255,128,0,.9)'); r.addColorStop(1, 'rgba(255,128,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
  const addBlinker = (parent, x, y, z, facing, pool = true) => {
    const lens = new T.Mesh(new T.BoxGeometry(0.06, 0.1, 0.2), new T.MeshBasicMaterial({ color: 0x6B4A14 })); lens.position.set(x, y, z); lens.userData.blink = 'lens'; parent.add(lens);
    const gl = new T.Sprite(new T.SpriteMaterial({ map: blinkGlow, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); gl.scale.set(0.75, 0.75, 1); gl.position.set(x + facing * 0.05, y, z); gl.userData.blink = 1; parent.add(gl);
    if (pool) { const pl = new T.Mesh(new T.PlaneGeometry(1.4, 1.4), new T.MeshBasicMaterial({ map: blinkPool, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); pl.rotation.x = -Math.PI / 2; pl.position.set(x + facing * 0.45, 0.03, z); pl.userData.blink = 0.28; parent.add(pl); }
  };
  const addFleetLamps = (car, k, a) => {
    const body = car.children[0], spots = spotsFor(k);
    body.traverse(o => { if (!o.isMesh || o.name === 'ink') return; if (Array.isArray(o.material)) o.material = o.material.map(m => spots.names.has(m.name) ? (spots.frontNames.has(m.name) ? litFront : litRear) : m); else if (spots.names.has(o.material.name)) o.material = spots.frontNames.has(o.material.name) ? litFront : litRear; });
    const glow = (map, p, s, dx) => { const sp = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: spec.env === 'night' ? 0.95 : 0.7 })); sp.scale.set(s, s, 1); sp.position.set(p.x + dx, p.y, p.z); body.add(sp); };
    for (const p of spots.front) glow(glowFront, p, spec.env === 'night' ? 0.62 : 0.45, 0.04);
    for (const p of spots.rear) glow(glowRear, p, spec.env === 'night' ? 0.55 : 0.4, -0.04); // 9. dec. 2026: baglygten gløder tæt om lampen, ikke som en lyserød sky
    if (spec.env === 'night' && (a.learner || a.dir === 'toward') && spots.front.length) {
      const fx = Math.max(...spots.front.map(p => p.x)), pool = new T.Mesh(new T.PlaneGeometry(11, 4.2), new T.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0.6 }));
      pool.name = 'pool'; pool.rotation.x = -Math.PI / 2; pool.position.set(fx + 5.3, 0.04, 0); body.add(pool);
    }
  };
  const addLamps = (car, kind, a) => {
    if (!lit) return;
    const fk = lampKind(kind, a);
    if (fk && car.children[0]) { addFleetLamps(car, fk, a); return; }
    const half = halves[kind] || ({ bus: 6, lorry: 8, ambulance: 3, tractor: 2.2, scooter: 1 }[kind] || 2.3), y = ({ bus: 0.8, lorry: 0.9, ambulance: 0.9, scooter: 0.7 }[kind] || 0.72), w = ({ bus: 0.9, lorry: 0.9, ambulance: 0.8, scooter: 0.0 }[kind] ?? 0.72);
    const zs = w ? [-w, w] : [0];
    for (const z of zs) {
      const hl = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), lampMats.front); hl.position.set(half - 0.05, y, z); car.add(hl);
      const tl = new T.Mesh(new T.BoxGeometry(0.08, 0.14, 0.34), lampMats.rear); tl.position.set(-half + 0.02, y + 0.05, z); car.add(tl);
      const gl = new T.Sprite(new T.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false })); gl.scale.set(1.1, 1.1, 1); gl.position.set(-half - 0.1, y + 0.05, z); car.add(gl);
      if (spec.env === 'night' && (a.learner || a.dir === 'toward')) { const beam = new T.Mesh(new T.ConeGeometry(1.1, 9, 12, 1, true), beamMat); beam.rotation.z = Math.PI / 2; beam.position.set(half + 4.4, y - 0.1, z); car.add(beam); }
    }
  };

  // Ild og røg er Codex-tegninger (klippede kort, der altid vender mod kameraet), sat på et vrag efter specifikationen: røg: 'plume' | 'steam', ild: 'big' | 'small'.
  const EFFECT_H = { 'smoke-plume': 4.2, steam: 2.2, 'fire-big': 2.0, 'fire-small': 1.1 };
  const effectCards = {};
  for (const n of new Set(spec.actors.flatMap(a => [a.smoke && (a.smoke === 'steam' ? 'steam' : 'smoke-plume'), a.fire && (a.fire === 'small' ? 'fire-small' : 'fire-big')]).filter(Boolean))) { try { effectCards[n] = await loadSprite(T, `./assets/effects/${n}.webp`, EFFECT_H[n]); } catch { /* scenen virker stadig uden det */ } }
  const addEffects = (car, a) => {
    for (const [n, off] of [[a.smoke && (a.smoke === 'steam' ? 'steam' : 'smoke-plume'), [0.9, 0.9, 0]], [a.fire && (a.fire === 'small' ? 'fire-small' : 'fire-big'), [1.3, 0.55, 0]]]) {
      if (!n || !effectCards[n]) continue;
      const c = effectCards[n].clone(); c.position.set(...off); car.add(c);
    }
  };
  // Skilte uden officiel grafik tegnes her af simple former (farve og symbol følger det danske skilt for den kode).
  const drawnSign = code => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const RED = '#D42F2F', BLUE = '#0A5BB0', INK = '#1F2328';
    const tri = inner => { g.beginPath(); g.moveTo(128, 18); g.lineTo(244, 226); g.lineTo(12, 226); g.closePath(); g.lineJoin = 'round'; g.fillStyle = RED; g.fill(); g.strokeStyle = RED; g.lineWidth = 16; g.stroke(); g.beginPath(); g.moveTo(128, 70); g.lineTo(200, 198); g.lineTo(56, 198); g.closePath(); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = 10; g.lineCap = 'round'; inner(); };
    const disc = (fill, ring, inner) => { g.beginPath(); g.arc(128, 128, 116, 0, 7); g.fillStyle = ring; g.fill(); g.beginPath(); g.arc(128, 128, 92, 0, 7); g.fillStyle = fill; g.fill(); g.strokeStyle = fill === '#fff' ? INK : '#fff'; g.fillStyle = g.strokeStyle; g.lineWidth = 16; g.lineCap = 'round'; g.lineJoin = 'round'; inner(); };
    const arrow = (x, y, ang, len = 70) => { g.save(); g.translate(x, y); g.rotate(ang); g.beginPath(); g.moveTo(0, len / 2); g.lineTo(0, -len / 2 + 16); g.stroke(); g.beginPath(); g.moveTo(-26, -len / 2 + 34); g.lineTo(0, -len / 2); g.lineTo(26, -len / 2 + 34); g.closePath(); g.fill(); g.restore(); };
    const sq = col => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(8, 8, 240, 240, 22); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(20, 20, 216, 216, 14); g.fill(); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 16; g.lineCap = 'round'; g.lineJoin = 'round'; };
    const k = code.split(',')[0].trim();
    if (k === 'A 11') tri(() => { g.beginPath(); g.moveTo(128, 100); g.lineTo(128, 190); g.moveTo(84, 150); g.lineTo(172, 150); g.stroke(); });
    else if (k === 'A 19') tri(() => { for (const [y, col] of [[100, RED], [140, '#E8B400'], [180, '#2E9B4E']]) { g.fillStyle = col; g.beginPath(); g.arc(128, y, 14, 0, 7); g.fill(); } });
    else if (k === 'A 16') tri(() => { g.lineWidth = 8; g.beginPath(); g.arc(128, 150, 32, 0, 5.2); g.stroke(); arrow(128, 186, 1.6, 30); });
    else if (k === 'C 19') disc('#fff', RED, () => { g.fillStyle = RED; g.fillRect(66, 108, 124, 40); });
    else if (k === 'C 11') disc('#fff', RED, () => { g.lineWidth = 18; g.strokeStyle = INK; g.fillStyle = INK; g.beginPath(); g.moveTo(150, 190); g.lineTo(150, 128); g.lineTo(104, 128); g.stroke(); g.beginPath(); g.moveTo(112, 98); g.lineTo(78, 128); g.lineTo(112, 158); g.closePath(); g.fill(); g.strokeStyle = RED; g.lineWidth = 14; g.beginPath(); g.moveTo(64, 192); g.lineTo(192, 64); g.stroke(); });
    else if (k === 'D 11') disc(BLUE, BLUE, () => { arrow(128, 128, Math.PI / 2, 120); });
    else if (k === 'B 13') { g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(128 + 120 * Math.cos(a), 128 + 120 * Math.sin(a)); } g.closePath(); g.fillStyle = '#fff'; g.fill(); g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(128 + 104 * Math.cos(a), 128 + 104 * Math.sin(a)); } g.closePath(); g.fillStyle = RED; g.fill(); g.fillStyle = '#fff'; g.font = '900 62px Rubik, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', 128, 132); }
    else if (k === 'B 17') { g.translate(128, 128); g.rotate(Math.PI / 4); g.fillStyle = INK; g.fillRect(-94, -94, 188, 188); g.fillStyle = '#fff'; g.fillRect(-84, -84, 168, 168); g.fillStyle = '#FFD60A'; g.fillRect(-66, -66, 132, 132); g.fillStyle = INK; for (const o of [-24, 4]) g.fillRect(-66, o, 132, 12); }
    else if (k === 'D 21') { sq(BLUE); g.lineWidth = 9; g.beginPath(); g.arc(88, 156, 28, 0, 7); g.arc(168, 156, 28, 0, 7); g.moveTo(88, 156); g.lineTo(122, 104); g.lineTo(168, 156); g.moveTo(104, 104); g.lineTo(138, 104); g.stroke(); }
    else if (k === 'E 18') { sq(BLUE); g.fillRect(104, 90, 48, 110); g.fillStyle = RED; g.fillRect(70, 62, 116, 30); }
    else if (k === 'E 19') { sq(BLUE); arrow(128, 128, 0, 150); }
    else if (k === 'E 33') { sq(BLUE); g.font = '900 170px Rubik, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 128, 138); } /* 24 Nov 2026: parking */
    else if (k === 'D 15') disc(BLUE, BLUE, () => { arrow(128, 128, Math.PI * 1.25, 120); }); /* 24. nov. 2026: hold til venstre, pil ned til venstre */
    else if (k === 'F 11') { g.fillStyle = RED; g.beginPath(); g.moveTo(10, 70); g.lineTo(190, 70); g.lineTo(246, 128); g.lineTo(190, 186); g.lineTo(10, 186); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(26, 86); g.lineTo(184, 86); g.lineTo(228, 128); g.lineTo(184, 170); g.lineTo(26, 170); g.closePath(); g.fill(); g.fillStyle = '#C9CED4'; for (const y of [104, 128, 152]) g.fillRect(44, y - 5, 110, 10); }
    else if (k === 'E 68') { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(8, 60, 240, 136, 16); g.fill(); g.fillStyle = '#2E8B57'; g.beginPath(); g.roundRect(18, 70, 220, 116, 10); g.fill(); g.fillStyle = '#fff'; g.font = '900 34px Rubik, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MILJØ', 128, 110); g.fillText('ZONE', 128, 150); }
    else if (k.startsWith('C 55')) disc('#fff', RED, () => { g.fillStyle = INK; g.font = '900 96px Rubik, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(k.startsWith('C 55:') ? k.slice(5) : '80', 128, 136); });
    else return null;
    return c;
  };
  // Den officielle skiltegrafik fra spørgsmålet (diagrams.js: OFFICIAL_SIGN_ART), sat på stolper ved højre vejkant og drejet lidt mod kameraet.
  const signArt = [];
  for (const code of (spec.extras?.signs || []).slice(0, 3)) {
    try {
      const D = await import('./diagrams.js'), src = D.OFFICIAL_SIGN_ART[code]?.src;
      let tex = src && await new Promise(res => new T.TextureLoader().load(src, t => { t.encoding = T.sRGBEncoding; res(t); }, undefined, () => res(null)));
      if (!tex && !src) { const cv = drawnSign(code); if (cv) { tex = new T.CanvasTexture(cv); tex.encoding = T.sRGBEncoding; tex.anisotropy = 4; } }
      if (tex) signArt.push(tex);
    } catch { /* ingen grafik til dette skilt: scenen har simpelthen intet skilt */ }
  }
  signArt.forEach((tex, i) => {
    const size = 2.1, aspect = tex.image.width / tex.image.height, x = W / 2 + 1.5, z = POV ? pose.eye[2] - 11 - i * 6.5 : -2 - i * 5.5; /* førerens synsvinkel: 11 m frem, derefter hver 6,5 m, så første skilt kan læses fra sædet */
    box(0.16, 2.6, 0.16, 0x2B3138, x, 1.3, z);
    const m = new T.Mesh(new T.PlaneGeometry(size * Math.min(aspect, 1.6), size / Math.max(aspect, 1)), new T.MeshBasicMaterial({ map: tex, transparent: false, alphaTest: 0.5, side: T.DoubleSide, toneMapped: false }));
    m.position.set(x, 2.9, z); m.rotation.y = POV ? Math.atan2(pose.eye[0] - x, pose.eye[2] - z) : 0.55; scene.add(m);
  });
  const lorry = (x, z, color) => {
    box(2.5, 3.1, 8.4, color, x, 2.15, z + 1.4); box(2.4, 2.5, 2.1, 0x3F5F73, x, 1.6, z - 3.9); box(2.45, 0.4, 8, 0x1F2328, x, 0.5, z + 1.4);
    for (const dz of [-3.7, 0.2, 2.2, 4]) for (const dx of [-1.2, 1.2]) { const w = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.35, 14), mat(0x1F2328)); w.rotation.z = Math.PI / 2; w.position.set(x + dx, 0.55, z + dz); scene.add(w); }
    blob(x, z, 4, 11);
  };
  const rigs = {}; // aktører med et id, som en tidslinje kan flytte (lektionsanimationer)
  for (let a of spec.actors) {
    if (a.t === 'lorry') a = { ...a, t: 'car', kind: 'lorry', dir: a.dir };
    const viewRig = (views, x, z, sh, a) => { const g = new T.Group(); g.position.set(x, 0, z); let cur = null;
      for (const [k, v] of Object.entries(views)) { if (!v) { delete views[k]; continue; } views[k] = cloneCard(T, v); views[k].visible = false; g.add(views[k]); }
      const show = k => { if (k === cur) return; for (const [n, v] of Object.entries(views)) v.visible = n === k; cur = k; }; show('front');
      const face = r => { if (r.v < 0.15 && cur) return; const mx = Math.cos(r.h), mz = -Math.sin(r.h), dx = g.position.x - camera.position.x, dz = g.position.z - camera.position.z, l = Math.hypot(dx, dz) || 1;
        const lat = (mx * -dz + mz * dx) / l, along = (mx * dx + mz * dz) / l, side = views.side && Math.abs(lat) > (cur === 'side' ? 0.4 : 0.6);
        show(side ? 'side' : along > 0.2 && views.rear ? 'rear' : along < -0.2 || !views.rear ? 'front' : cur || 'front');
        if (side) views.side.scale.x = lat > 0 ? 1 : -1; };
      scene.add(g); if (a.id) rigs[a.id] = { obj: g, sh, a, face }; };
    if (a.t === 'person' && moving(a) && peopleSide[a.p] && people[a.p]) { viewRig({ front: people[a.p], rear: peopleRear[a.p], side: peopleSide[a.p] }, a.x, a.z, blob(a.x, a.z, 1.3, 1.3), a); continue; }
    if (a.t === 'cyclist' && moving(a) && cyclistSide && (cyclistFront || cyclist)) { viewRig({ front: cyclistFront || cyclist, rear: cyclist, side: cyclistSide }, a.x, a.z, blob(a.x, a.z, 1.0, 2.0), a); continue; }
    if (a.t === 'person') { const pm = people[a.p]; if (pm) { const c = cloneCard(T, pm); c.position.set(a.x, 0, a.z); if (/^(dog|deer)/.test(a.p) && a.x > 0) c.scale.x = -1; scene.add(c); const sh = blob(a.x, a.z, 1.3, 1.3); if (a.id) rigs[a.id] = { obj: c, sh, a }; } continue; }
    if (a.t === 'pedestrian') { box(0.5, 1.0, 0.35, 0x3F5F73, a.x, 0.9, a.z); const h = new T.Mesh(new T.SphereGeometry(0.22, 12, 10), mat(0xE9C9A0)); h.position.set(a.x, 1.65, a.z); scene.add(h); box(0.45, 0.55, 0.3, 0x1F2328, a.x, 0.28, a.z); blob(a.x, a.z, 1, 1); continue; }
    if (a.t === 'cyclist') { const look = facesUs(a) ? cyclistFront : cyclist; if (look) { const mv = POV && a.rear, x = mv ? a.x - pose.f[0] * pose.back : a.x, z = mv ? a.z - pose.f[1] * pose.back : a.z; /* 24. nov. 2026: en cyklist bagved dig flytter sig tilbage med bilen i take 2, som bagvedkørende biler gør, så den bliver i spejlet */ const c = cloneCard(T, look); c.position.set(x, 0, z); scene.add(c); const sh = blob(x, z, 1.0, 2.0); if (a.id) rigs[a.id] = { obj: c, sh, a }; } continue; }
    const kind = a.kind || 'sedan';
    if (V && !a.learner && a.color) a = { ...a, color: ({ '#B5543A': '#4F7A8C', '#7C8FA0': '#C9A04A', '#C2CCD6': '#D9D2C0', '#3F5F73': '#8A4F3F', '#5F7F6B': '#9A5B6E' })[a.color] || a.color };
    const car = EXTRA_KINDS.has(kind) && !models[kind] ? buildExtra(T, kind, a.color) : makeCar(a.learner ? 'sedan' : kind === 'police' ? 'sedan' : kind, a.learner ? '#FFD60A' : kind === 'police' ? '#F4F5F7' : a.color, a.t !== 'parked' && !(a.learner && POV));
    if (kind === 'police') addPoliceMarkings(T, car);
    car.rotation.y = a.dir === 'toward' ? -Math.PI / 2 : a.dir === 'side' ? Math.PI : Math.PI / 2;
    if (NOSE_FLIP[kind] && models[kind]) car.rotation.y += NOSE_FLIP[kind];
    if (a.rot !== undefined) car.rotation.y = a.rot;
    if (a.tilt) car.rotation.x = a.tilt;
    if (a.learner && ex.trailer) { const tr = buildExtra(T, ex.trailer, '#F4F5F7'); tr.position.x = ex.trailer === 'caravan' ? -5.4 : -4.4; tr.rotation.y = 0; car.add(tr); }
    if (a.learner && ex.overhang) {
      for (const zz of [-0.35, 0.35]) { const bm = new T.Mesh(new T.BoxGeometry(6.6, 0.12, 0.12), mat(0xC9CED4)); bm.position.set(-0.9, 1.6, zz); bm.add(new T.LineSegments(new T.EdgesGeometry(bm.geometry), inkMat)); car.add(bm); }
      for (let rx = -3.9; rx < 2.2; rx += 0.7) { const rg = new T.Mesh(new T.BoxGeometry(0.06, 0.06, 0.8), mat(0xC9CED4)); rg.position.set(rx, 1.6, 0); car.add(rg); }
      const fl = new T.Mesh(new T.BoxGeometry(0.05, 0.5, 0.5), mat(0xD42F2F)); fl.position.set(-4.2, 1.6, 0); car.add(fl);
    }
    if (a.learner && ex.cargo) { const cg = new T.Mesh(new T.BoxGeometry(1.6, 0.5, 1.1), mat(0x7C8FA0)); cg.position.set(0, 1.85, 0); cg.add(new T.LineSegments(new T.EdgesGeometry(cg.geometry), inkMat)); car.add(cg); }
    addLamps(car, kind, a);
    /* 9. dec. 2026: blinklyset sidder i bilens egne lygter som et ravfarvet glas, der altid kan ses (mørkt når slukket) og lyser op
       med en tæt glød og et svagt skær på vejen; ikke længere en orange kugle, der svæver ved siden af bilen */
    if (a.signal) {
      const fk = lampKind(kind, a), sgn = a.signal === 'L' ? -1 : 1;
      if (fk && car.children[0]) {
        const spots = spotsFor(fk), pick = list => list.find(p => Math.sign(p.z) === sgn);
        const f = pick(spots.front), r = pick(spots.rear);
        if (f) addBlinker(car.children[0], f.x - 0.02, f.y, f.z + sgn * 0.16, 1);
        if (r) addBlinker(car.children[0], r.x + 0.02, r.y, r.z + sgn * 0.12, -1);
      } else {
        const hl = halves[kind] || ({ bus: 6, lorry: 8, ambulance: 3 }[kind] || 2.3), wy = ({ bus: 1.0, lorry: 1.0, ambulance: 1.0 }[kind] || 0.75), wz = ({ bus: 1.1, lorry: 1.1, ambulance: 0.95 }[kind] || 0.85) * sgn;
        addBlinker(car, hl, wy, wz, 1); addBlinker(car, -hl, wy, wz, -1);
      }
    }
    if (a.beacons) { // blå udrykningslys på taget, der skifter side i en animation
      for (const [i, bz_] of [[0, -0.45], [1, 0.45]]) {
        const bl = new T.Mesh(new T.SphereGeometry(0.16, 8, 6), new T.MeshBasicMaterial({ color: 0x2D7BFF })); bl.position.set(0.9, a.beaconY || 2.75, bz_); car.add(bl);
        const gl = new T.Sprite(new T.SpriteMaterial({ map: blueTex, transparent: true, depthWrite: false })); gl.scale.set(2.2, 2.2, 1); gl.position.copy(bl.position); car.add(gl);
        bl.userData.beacon = gl.userData.beacon = i + 1;
      }
    }
    if (a.blink) { // havariblink: alle fire hjørner
      const hl = halves[kind] || ({ bus: 6, lorry: 8, ambulance: 3 }[kind] || 2.3), wy = ({ bus: 1.0, lorry: 1.0, ambulance: 1.0 }[kind] || 0.75), wz = ({ bus: 1.1, lorry: 1.1, ambulance: 0.95 }[kind] || 0.85);
      for (const [bx_, bz_] of [[hl, wz], [hl, -wz], [-hl, wz], [-hl, -wz]]) addBlinker(car, bx_, wy, bz_, Math.sign(bx_), false);
    }
    if (a.smoke || a.fire) addEffects(car, a);
    const own = a.learner && POV, moved = POV && (own || a.rear), cx = moved ? a.x - pose.f[0] * pose.back : a.x, cz = moved ? a.z - pose.f[1] * pose.back : a.z; /* take 2 af førerens synsvinkel: bilen (og den i spejlet bag den) står lidt længere tilbage */
    car.position.set(cx, 0, cz); scene.add(car); { const big = { bus: [3.2, 12.5], lorry: [3.2, 11.5], ambulance: [2.6, 6.4], tractor: [2.6, 4.6], scooter: [1.2, 3] }[kind] || [3, 6]; const sh = blob(cx, cz, big[0], big[1]); if (own) sh.visible = false; if (a.id) rigs[a.id] = { obj: car, sh, a }; }
    /* Lektionsanimation (8. dec. 2026): biler, der kører på tidslinjen, får rullende hjul, forhjul der drejer i sving, og bremselys,
       der lyser, når bilen bremser eller holder stille. Kun personbilerne har hjulene som separate dele; lastbil og ambulance får bremselys. */
    if (spec.timeline?.tracks?.[a.id] && rigs[a.id]) {
      const rig = rigs[a.id], body = car.children[0], fleetK = models[kind] && LAMP_PARTS[kind] ? kind : !EXTRA_KINDS.has(kind) && !PLAIN[kind] && models.sedan ? 'sedan' : null;
      rig.wheels = []; body?.traverse(o => { const m = /^wheel_([fr])[lr]$/.exec(o.name); if (m) rig.wheels.push({ o, front: m[1] === 'f', r: o.position.y || 0.38 }); });
      const lamps = [], glows = [];
      if (fleetK && body) {
        const spots = spotsFor(fleetK), rearNames = new Set(LAMP_PARTS[fleetK].rear);
        body.traverse(o => { if (!o.isMesh || o.name === 'ink') return; [].concat(o.material).forEach((m, i) => { if (rearNames.has(m.name)) lamps.push({ o, i, off: m }); }); });
        for (const p of spots.rear) { const sp = new T.Sprite(new T.SpriteMaterial({ map: glowRear, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); sp.scale.set(0.6, 0.6, 1); sp.position.set(p.x - 0.06, p.y, p.z); body.add(sp); glows.push(sp); }
      } else {
        const half = halves[kind] || ({ bus: 6, lorry: 8, ambulance: 3 }[kind] || 2.3), y = ({ bus: 0.8, lorry: 0.9, ambulance: 0.9 }[kind] || 0.72), w = ({ bus: 0.9, lorry: 0.9, ambulance: 0.8 }[kind] ?? 0.72);
        for (const z of [-w, w]) { const sp = new T.Sprite(new T.SpriteMaterial({ map: glowRear, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); sp.scale.set(0.8, 0.8, 1); sp.position.set(-half - 0.1, y + 0.05, z); car.add(sp); glows.push(sp); }
      }
      rig.brake = on => { if (rig.braking === on) return; rig.braking = on; glows.forEach(g => { g.visible = on; }); lamps.forEach(({ o, i, off }) => { const v = on ? litRear : off; if (Array.isArray(o.material)) { o.material = o.material.slice(); o.material[i] = v; } else o.material = v; }); };
      rig.brake(false);
    }
    if (own) { povCar = car; car.children.forEach(ch => { if (ch !== car.children[0]) ch.visible = false; /* pærer og glød rundt om bilen */ }); car.children[0].traverse(o => { if (o.isSprite) o.visible = false; /* forlygter og glød; natlyskarret bliver */ }); }
  }
  // Ekstra rekvisitter nævnt i specifikationen: vejr, en advarselstrekant, kegler, en trailer bag køreskolebilen og lyskegler fra forlygterne om natten.
  if (spec.env === 'snow' || spec.env === 'rain') {
    const m = new T.MeshBasicMaterial({ color: spec.env === 'snow' ? 0xFFFFFF : 0xDDE8F0, transparent: true, opacity: spec.env === 'snow' ? 0.9 : 0.6 });
    for (let i = 0; i < (spec.env === 'snow' ? 90 : 120) * (POV ? 1.6 : 1); i++) {
      const f = spec.env === 'snow' ? new T.Mesh(new T.SphereGeometry(0.07, 5, 4), m) : new T.Mesh(new T.BoxGeometry(0.03, 0.9, 0.03), m);
      if (POV) f.position.set(pose.eye[0] + (r() - 0.5) * 22, 0.4 + r() * 6, pose.eye[2] - 3 - r() * 30); /* ingen inden for 3 m af øjet: de ville blive store klatter på linsen */ else f.position.set((r() - 0.5) * 24, 0.5 + r() * 9, 12 - r() * 40); if (spec.env === 'rain') f.rotation.z = 0.2; scene.add(f);
    }
  }
  if (ex.triangle) { // en stående advarselstrekant på en lille fod
    box(0.5, 0.05, 0.4, 0xD42F2F, ex.triangle.x, 0.03, ex.triangle.z, false);
    const tex = signTexture('triangle'); signTextures.push(tex);
    const m = new T.Mesh(new T.PlaneGeometry(1.2, 1.2), new T.MeshBasicMaterial({ map: tex, transparent: false, alphaTest: 0.5, side: T.DoubleSide, toneMapped: false })); m.position.set(ex.triangle.x, 0.7, ex.triangle.z); m.rotation.y = 0.35; scene.add(m);
    for (let i = 0; i < 4; i++) { const c = new T.Mesh(new T.ConeGeometry(0.26, 0.75, 8), mat(0xFF7A00)); c.position.set(0.6 + i * 1.0, 0.38, -1.2 - i * 0.3); scene.add(c); }
  }
  if (ex.hazard) {
    const tri = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.05, 3), mat(0xD42F2F)); tri.rotation.set(Math.PI / 2, Math.PI / 2, 0); tri.position.set(1.7, 0.6, ex.hazard.z); tri.add(new T.LineSegments(new T.EdgesGeometry(tri.geometry), inkMat)); scene.add(tri);
    const inner = new T.Mesh(new T.CylinderGeometry(0.33, 0.33, 0.06, 3), mat(0xFEFFED)); inner.rotation.copy(tri.rotation); inner.position.copy(tri.position); inner.position.z += 0.02; scene.add(inner);
    for (let i = 0; i < 3; i++) { const c = new T.Mesh(new T.ConeGeometry(0.28, 0.8, 8), mat(0xFF7A00)); c.position.set(-0.4 + i * 1.1, 0.4, ex.hazard.z + 3 + i * 0.4); scene.add(c); }
  }
  if (ex.wind) {
    const w = mat(0xFEFFED, { transparent: true, opacity: 0.8 });
    for (let i = 0; i < 9; i++) { const m = new T.Mesh(new T.BoxGeometry(2.6 + r() * 2, 0.07, 0.07), w); m.position.set(7 + r() * 3, 1 + r() * 3.2, 5 - i * 3.4); m.rotation.y = 0.12; scene.add(m); }
  }

  const size = () => {
    const w = Math.max(1, stage.clientWidth), h = Math.max(1, stage.clientHeight);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = POV ? (w / h < 1.3 ? 50 : 44) : w / h < 1.3 ? 46 : 36; camera.updateProjectionMatrix(); if (layoutCockpit) layoutCockpit(camera);
  };
  const z0 = spec.actors[0]?.z || 0;
  const reduced = () => document.body.classList.contains('no-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mirrorTick = 0; const eyeV = new T.Vector3(), dirV = new T.Vector3(), fwdV = new T.Vector3(), rightV = new T.Vector3(), upV = new T.Vector3();
  /* Lektionsanimation (8. dec. 2026): spec.timeline flytter aktører med id gennem nøglebilleder [sekund, x, z, retning].
     Blinklys blinker og udrykningslys skifter side, mens den spiller. play() starter fra 0, seek(t) viser et bestemt øjeblik. */
  const TL = spec.timeline || null; let tlStart = null, tlFixed = 0;
  const blinkers = [], beacons = []; Object.values(rigs).forEach(r => r.obj.traverse(o => { if (o.userData.blink) blinkers.push(o); if (o.userData.beacon) beacons.push(o); }));
  const ease = u => u * u * (3 - 2 * u);
  const sample = (keys, t) => {
    if (t <= keys[0][0]) return keys[0]; const last = keys[keys.length - 1]; if (t >= last[0]) return last;
    for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const k0 = keys[i - 1], k1 = keys[i], u = ease((t - k0[0]) / (k1[0] - k0[0])); return k0.map((v, j) => v + (k1[j] - v) * u); }
    return last;
  };
  /* 9. dec. 2026: kameraet glider gennem nøglebillederne uden at stoppe i dem (før bremsede det ned til stilstand i hvert punkt).
     Farten i et midterste punkt er hældningen mellem naboerne; kun start og slut er bløde. */
  const camSample = (keys, t) => {
    const n = keys.length; if (n < 2 || t <= keys[0][0]) return keys[0]; if (t >= keys[n - 1][0]) return keys[n - 1];
    let i = 0; while (t > keys[i + 1][0]) i++;
    const k0 = keys[i], k1 = keys[i + 1], h = k1[0] - k0[0], u = (t - k0[0]) / h, u2 = u * u, u3 = u2 * u;
    const tan = (j, c) => j === 0 || j === n - 1 ? 0 : (keys[j + 1][c] - keys[j - 1][c]) / (keys[j + 1][0] - keys[j - 1][0]);
    return k0.map((v, c) => c === 0 ? t : v * (2 * u3 - 3 * u2 + 1) + h * tan(i, c) * (u3 - 2 * u2 + u) + k1[c] * (3 * u2 - 2 * u3) + h * tan(i + 1, c) * (u3 - u2));
  };
  let tlT = 0;
  /* Biler kører en blød bane (8. dec. 2026): banen er en Catmull-Rom-kurve gennem nøglepunkterne, målt i meter langs vejen.
     Hvor langt bilen er nået, følger en glat kurve over tid gennem nøglebillederne, så farten aldrig springer: bilen sætter
     jævnt i gang fra et holdt punkt, bremser jævnt ned til det næste og holder farten mellem punkter, den kører igennem.
     Næsen følger banens retning, og karrosseriet krænger i sving og nikker ved opbremsning og igangsætning. */
  const carPaths = new WeakMap(), N = 24;
  const carPath = (keys, actor) => {
    let P = carPaths.get(keys); if (P) return P;
    const pts = [], idx = []; keys.forEach(k => { const l = pts[pts.length - 1]; if (!l || Math.hypot(k[1] - l[0], k[2] - l[1]) > 0.01) pts.push([k[1], k[2]]); idx.push(pts.length - 1); });
    // punkter uden for enderne lægges i nøglens egen retning, så bilen holder lige, før den kører
    const out = (p, q, h, sg) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return h === undefined ? [2 * p[0] - q[0], 2 * p[1] - q[1]] : [p[0] - sg * Math.cos(h) * d, p[1] + sg * Math.sin(h) * d]; };
    const xs = [], zs = [], cum = [0], n = pts.length;
    if (n === 1) { xs.push(pts[0][0]); zs.push(pts[0][1]); }
    else {
      const A = out(pts[0], pts[1], keys[0][3], 1), B = out(pts[n - 1], pts[n - 2], keys[keys.length - 1][3], -1);
      for (let i = 0; i < n - 1; i++) {
        const pa = pts[i - 1] || A, p0 = pts[i], p1 = pts[i + 1], pb = pts[i + 2] || B;
        /* 9. dec. 2026: centripetal Catmull-Rom. Den almindelige kurve slog en løkke, når et kort stykke fulgte et langt
           (bilen drejede en hel omgang, når den krøb en meter frem ved stoplinjen); den centripetale kan ikke slå løkker */
        const kn = (a, b) => Math.max(1e-3, Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1]))), t1 = kn(pa, p0), t2 = t1 + kn(p0, p1), t3 = t2 + kn(p1, pb);
        const lp = (a, b, ta, tb, t) => { const w = (t - ta) / (tb - ta); return [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w]; };
        for (let j = 0; j < (i === n - 2 ? N + 1 : N); j++) { const t = t1 + (t2 - t1) * j / N;
          const A1 = lp(pa, p0, 0, t1, t), A2 = lp(p0, p1, t1, t2, t), A3 = lp(p1, pb, t2, t3, t), B1 = lp(A1, A2, 0, t2, t), B2 = lp(A2, A3, t1, t3, t), C = lp(B1, B2, t1, t2, t);
          const cr = c => C[c];
          xs.push(cr(0)); zs.push(cr(1)); if (xs.length > 1) cum.push(cum[cum.length - 1] + Math.hypot(xs[xs.length - 1] - xs[xs.length - 2], zs[zs.length - 1] - zs[zs.length - 2])); }
      }
    }
    const T = keys.map(k => k[0]), S = idx.map(i => cum[i * N]), m = keys.length, d = [], sl = new Array(m).fill(0);
    for (let i = 0; i < m - 1; i++) d[i] = (S[i + 1] - S[i]) / (T[i + 1] - T[i]);
    // hældning i hvert nøglebillede: 0 ved et holdt punkt, ellers et vægtet harmonisk gennemsnit, så farten aldrig skyder over
    for (let i = 1; i < m - 1; i++) if (d[i - 1] > 0 && d[i] > 0) { const h0 = T[i] - T[i - 1], h1 = T[i + 1] - T[i]; sl[i] = 3 * (h0 + h1) / ((2 * h1 + h0) / d[i - 1] + (h1 + 2 * h0) / d[i]); }
    // enderne: et spor, der varer hele animationen, kører videre ud af billedet; et kortere standser blødt i sit sidste punkt
    const cruiseEnd = T[m - 1] >= (TL?.duration ?? 0) - 1e-3;
    if (m > 1) {
      const dl = d[m - 2], df = d[0];
      if (m === 2) { sl[1] = cruiseEnd ? df : 0; sl[0] = cruiseEnd ? df : 1.5 * df; }
      else { sl[m - 1] = dl && cruiseEnd ? (sl[m - 2] ? dl : 1.5 * dl) : 0; sl[0] = df ? (sl[1] ? df : 1.5 * df) : 0; }
    }
    P = { xs, zs, cum, T, S, sl, runs: [] };
    /* 9. dec. 2026: en kørsel, der starter fra holdt eller slutter i holdt, køres efter fysik i stedet for efter nøgletiderne indeni.
       Farten langs banen begrænses af køretøjets acceleration, opbremsning og sidekraft i sving (et træk frem og et tilbage over banen),
       og profilen glattes, så accelerationen aldrig springer. En bil, der holder ved et punkt, kommer frem præcis til tiden, også hvis den
       så må komme længere ude fra; en bil, der kører ud af billedet, sætter i gang med en realistisk acceleration og kører videre ud ad
       banens sidste retning. Før kunne en bil trække op med over 15 m/s², nu holdes det på det, en almindelig bil kan. */
    const kap = s => { const a = carHeadAt(P, s - 1.5), b = carHeadAt(P, s + 1.5); return Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))) / 3; };
    const kind = actor?.t === 'person' ? 'walk' : actor?.t === 'cyclist' ? 'bike' : actor?.kind;
    const [aAcc, aDec, aLat] = kind === 'walk' ? [0.8, 1.0, 3] : kind === 'bike' ? [1.0, 1.6, 1.6] : /^(lorry|bus|tractor)$/.test(kind) ? [1.1, 1.8, 1.5] : /^(ambulance|police)$/.test(kind) ? [2.6, 3.2, 3] : [2.0, 2.6, 2.2];
    for (let i = 0; i < m - 1; i++) {
      if (!(d[i] > 0)) continue; let j = i; while (j < m - 1 && d[j] > 0) j++;
      const restA = i > 0, restB = j < m - 1 || !cruiseEnd;
      if (restA || restB) {
        const t0 = T[i], D = T[j] - t0, s0 = S[i], L = S[j] - s0, n = 160, ds = Math.max(0.05, L / 400), K = Math.max(2, Math.ceil(L / ds));
        const vlat = []; for (let k = 0; k <= K; k++) { const c = kap(s0 + k * L / K); vlat.push(c > 1e-3 ? Math.sqrt(aLat / c) : 99); }
        const prof = Vc => { const v = vlat.map(x => Math.min(x, Vc)); if (restA) v[0] = 0; const h = L / K;
          for (let k = 1; k <= K; k++) v[k] = Math.min(v[k], Math.sqrt(v[k - 1] ** 2 + 2 * aAcc * h)); if (restB) v[K] = 0; for (let k = K - 1; k >= 0; k--) v[k] = Math.min(v[k], Math.sqrt(v[k + 1] ** 2 + 2 * aDec * h));
          const tt = [0]; for (let k = 1; k <= K; k++) tt.push(tt[k - 1] + 2 * h / Math.max(0.05, v[k - 1] + v[k])); return { v, tt }; };
        let Vc = Math.max(1.2, Math.min(kind === 'walk' ? 1.6 : 14, L / D)), pr = prof(Vc);
        if (restA && restB) { let lo = 0.3, hi = 25; for (let it = 0; it < 30; it++) { Vc = (lo + hi) / 2; pr = prof(Vc); if (pr.tt[K] > D) lo = Vc; else hi = Vc; } }
        const TL_ = pr.tt[K], tS = restB && !restA ? D - TL_ : 0, sc = restA && restB ? D / TL_ : 1; // når på banen kørslen begynder, regnet fra t0
        const sAt = tau => { const x = (tau - tS) / sc; if (x <= 0) return restA ? 0 : x * pr.v[0]; if (x >= pr.tt[K]) return restB ? L : L + (x - pr.tt[K]) * pr.v[K];
          let lo = 0, hi = K; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (pr.tt[mid] <= x) lo = mid; else hi = mid; } const f = (x - pr.tt[lo]) / ((pr.tt[hi] - pr.tt[lo]) || 1); return (lo + f) * L / K; };
        const raw = []; for (let k = 0; k <= n; k++) raw.push(sAt(k * D / n));
        if (restA && restB && (sc < 0.95 || sc > 1.05)) console.warn(`lektionsanimation: kørslen ${t0}-${T[j]} s kan ikke nås inden for køretøjets acceleration (faktor ${sc.toFixed(2)}); giv den mere tid eller kortere vej`);
        // glat profil: tre gange et glidende gennemsnit over 0,35 s; enderne forlænges, som kørslen fortsætter, og rammer stadig præcis holdepunkterne
        const w = Math.max(1, Math.round(0.35 / (D / n) / 2)), ext = k => k < 0 ? (restA ? 0 : raw[0] + k * (raw[1] - raw[0])) : k > n ? (restB ? L : raw[n] + (k - n) * (raw[n] - raw[n - 1])) : raw[k];
        let tab = raw; for (let pass = 0; pass < 3; pass++) { const src = tab, get = k => k < 0 || k > n ? ext(k) : src[k]; tab = src.map((_, k) => { let a = 0; for (let q = -w; q <= w; q++) a += get(k + q); return a / (2 * w + 1); }); }
        const fix0 = restA ? -tab[0] : 0, fix1 = restB ? L - tab[n] : 0, span = Math.min(n, 3 * w);
        tab = tab.map((x, k) => x + fix0 * Math.max(0, 1 - k / span) + fix1 * Math.max(0, 1 - (n - k) / span));
        P.runs.push({ t0, t1: T[j], D, s0, tab, free: !restB });
      }
      i = j - 1;
    }
    carPaths.set(keys, P); return P;
  };
  // afstand, fart og acceleration langs banen til tiden t
  const carMove = (P, t) => {
    const { T, S, sl } = P, m = T.length, run = P.runs.find(r => t >= r.t0 - 1e-6 && t <= r.t1 + 1e-6); // en kørsel går forud for enderne: den kan begynde før banen og slutte efter den
    if (!run) { if (m < 2 || t <= T[0]) return [S[0], 0, 0]; if (t >= T[m - 1]) return [S[m - 1], 0, 0]; }
    if (run) { const n = run.tab.length - 1, at = tt => { const x = Math.max(0, Math.min(n, (tt - run.t0) / run.D * n)), k = Math.min(n - 1, Math.floor(x)); return run.s0 + run.tab[k] + (run.tab[k + 1] - run.tab[k]) * (x - k); };
      const e = 0.05, v = tt => { tt = Math.max(run.t0 + e, Math.min(run.t1 - e, tt)); return (at(tt + e) - at(tt - e)) / (2 * e); }; return [at(t), v(t), (v(t + e) - v(t - e)) / (2 * e)]; }
    let i = 0; while (t > T[i + 1]) i++; const h = T[i + 1] - T[i], u = (t - T[i]) / h, s0 = S[i], s1 = S[i + 1], m0 = sl[i] * h, m1 = sl[i + 1] * h;
    const u2 = u * u, u3 = u2 * u;
    const s = s0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + s1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2);
    const v = (s0 * (6 * u2 - 6 * u) + m0 * (3 * u2 - 4 * u + 1) + s1 * (6 * u - 6 * u2) + m1 * (3 * u2 - 2 * u)) / h;
    const a = (s0 * (12 * u - 6) + m0 * (6 * u - 4) + s1 * (6 - 12 * u) + m1 * (6 * u - 2)) / (h * h);
    return [s, v, a];
  };
  const carAt = (P, s) => {
    const { xs, zs, cum } = P, L = cum[cum.length - 1], N1 = xs.length - 1; if (xs.length < 2) return [xs[0], zs[0]];
    if (s < 0) { const l = Math.hypot(xs[1] - xs[0], zs[1] - zs[0]) || 1; return [xs[0] + (xs[1] - xs[0]) / l * s, zs[0] + (zs[1] - zs[0]) / l * s]; } // før banens start: bagud i startretningen
    if (s > L) { const l = Math.hypot(xs[N1] - xs[N1 - 1], zs[N1] - zs[N1 - 1]) || 1; return [xs[N1] + (xs[N1] - xs[N1 - 1]) / l * (s - L), zs[N1] + (zs[N1] - zs[N1 - 1]) / l * (s - L)]; } // efter banens slutning: videre ud
    let lo = 0, hi = cum.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] <= s) lo = mid; else hi = mid; }
    const f = (s - cum[lo]) / ((cum[hi] - cum[lo]) || 1); return [xs[lo] + (xs[hi] - xs[lo]) * f, zs[lo] + (zs[hi] - zs[lo]) * f];
  };
  const carHeadAt = (P, s, k0) => { const L = P.cum[P.cum.length - 1]; if (L > 1) s = Math.max(0.4, Math.min(L - 0.4, s)); const a = carAt(P, s - 0.4), b = carAt(P, s + 0.4), dx = b[0] - a[0], dz = b[1] - a[1]; return Math.hypot(dx, dz) < 1e-4 ? k0 ?? 0 : Math.atan2(-dz, dx); };
  const applyTimeline = now => {
    const t = tlT = tlStart === null ? tlFixed : Math.min(TL.duration, (now - tlStart) / 1000);
    for (const [id, keys] of Object.entries(TL.tracks || {})) {
      const r = rigs[id]; if (!r) continue;
      if (r.a.t === 'car') {
        const P = carPath(keys, r.a), [s, v, acc] = carMove(P, t), [x, z] = carAt(P, s), h = carHeadAt(P, s, keys[0][3]);
        const turn = Math.atan2(Math.sin(carHeadAt(P, s + 0.6) - carHeadAt(P, s - 0.6)), Math.cos(carHeadAt(P, s + 0.6) - carHeadAt(P, s - 0.6))) / 1.2; // retningsskift pr. meter
        r.obj.position.x = x; r.obj.position.z = z; r.obj.rotation.order = 'YXZ'; r.obj.rotation.y = h;
        r.obj.rotation.x = Math.max(-0.05, Math.min(0.05, turn * v * v * 0.008)); // krængning ud af svinget, efter sidekraften
        r.obj.rotation.z = Math.max(-0.035, Math.min(0.035, acc * 0.008)); // nik: næsen løfter sig ved igangsætning og dykker ved opbremsning
        if (r.sh) { r.sh.position.x = x; r.sh.position.z = z; r.sh.rotation.z = h - Math.PI / 2; }
        // hjulene ruller præcis den strækning, bilen har kørt; forhjulene drejer efter svingets krumning (akselafstand 2,96 m)
        if (r.wheels?.length) { const steer = Math.max(-0.55, Math.min(0.55, Math.atan(2.96 * turn))); for (const w of r.wheels) { w.o.rotation.z = -s / w.r; w.o.rotation.y = w.front ? steer : 0; } }
        r.brake?.(v < 0.05 || (acc < -0.4 && v > 0.05)); // bremselys: når bilen bremser, og mens den holder stille
        r.v = v;
        continue;
      }
      if (r.a.t === 'person' || r.a.t === 'cyclist') {
        /* 9. dec. 2026: gående og cyklister følger en blød bane med jævn fart, ligesom bilerne. Før bremsede de ned til stilstand
           i hvert nøglepunkt. Skridtene følger den strækning, de har gået, og stopper, når de står stille. */
        const P = carPath(keys, r.a), [s, v] = carMove(P, t), [x, z] = carAt(P, s);
        r.obj.position.x = x; r.obj.position.z = z; if (r.sh) { r.sh.position.x = x; r.sh.position.z = z; }
        r.v = v; r.s = s; r.h = carHeadAt(P, s, keys[0][3]);
        if (r.a.t === 'cyclist' && r.sh && v > 0.1) r.sh.rotation.z = r.h - Math.PI / 2; // cyklens skygge ligger langs kørselsretningen
        if (r.a.walk) r.obj.position.y = Math.abs(Math.sin(s * Math.PI / 0.72)) * 0.05 * Math.min(1, v / 0.6);
        r.face?.(r);
        continue;
      }
      const k = sample(keys, t);
      r.obj.position.x = k[1]; r.obj.position.z = k[2]; if (k[3] !== undefined) r.obj.rotation.y = k[3];
      if (r.sh) { r.sh.position.x = k[1]; r.sh.position.z = k[2]; if (k[3] !== undefined) r.sh.rotation.z = k[3] - Math.PI / 2; }
    }
    pigeonTick?.(); glintMats.forEach(m => { m.uniforms.t.value = now / 1000; m.uniforms.cx.value = camera.position.x; });
    // skyerne driver langsomt hen over himlen, mens animationen spiller
    if (skyTex) { skyTex.repeat.x = 0.92; skyTex.offset.x = 0.08 * Math.min(1, tlT / TL.duration); }
    // blinket tælles fra start, så tik-lyden følger lyset
    // pæren tænder hurtigt (45 ms) og dør lidt langsommere ud (90 ms), ligesom et rigtigt blinklys
    const ph = ((now - (tlStart ?? 0)) % 760 + 760) % 760, lit = ph < 380 ? Math.min(1, ph / 45) : Math.max(0, 1 - (ph - 380) / 90);
    blinkers.forEach(o => { if (o.userData.blink === 'lens') o.material.color.copy(blinkOff).lerp(blinkOn, lit); else o.material.opacity = o.userData.blink * lit; });
    const side = Math.floor(now / 260) % 2 + 1; beacons.forEach(o => { o.visible = o.userData.beacon === side; });
  };
  // spec.buildings: tegnede bygninger (assets/scene-env/<n>.webp) i stedet for de tre standardhuse ved krydset
  // Bygninger: den tegnede facade foran og en 3D-krop bagved (vægge, gavle og tag i husets egne farver), så huset har dybde
  // og står fast med facaden mod vejen (ry: 0 = facaden mod +z). body er brøkdele af billedet: x0/x1 vægkanter, eave tagfod, ridge tagryg.
  // face: true er til ting uden fast retning (pølsevognen), der vender mod kameraet ligesom personerne.
  // skyggen ved husets fod: mørkest ved muren, blød ud mod vejen
  const footShadow = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 64; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(20,24,40,.42)'); gr.addColorStop(0.45, 'rgba(20,24,40,.14)'); gr.addColorStop(1, 'rgba(20,24,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 8, 64); const t = new T.CanvasTexture(c); signTextures.push(t); return t; })();
  /* Glimt i ruderne (8. dec. 2026): ruderne findes i tegningen som de lyseblå felter; et blødt lysbånd glider hen over netop dem,
     og båndet flytter sig med kameraet, ligesom solens spejling i rigtigt glas. */
  const glintMats = [], glassCache = new Map();
  const glassMask = img => { if (glassCache.has(img)) return glassCache.get(img);
    const c = document.createElement('canvas'), W4 = c.width = Math.max(1, img.width >> 2), H4 = c.height = Math.max(1, img.height >> 2), x = c.getContext('2d'); x.drawImage(img, 0, 0, W4, H4);
    const d = x.getImageData(0, 0, W4, H4); let n = 0; for (let i = 0; i < d.data.length; i += 4) { const r = d.data[i], gg = d.data[i + 1], bb = d.data[i + 2], a = d.data[i + 3]; const glass = a > 200 && bb > 140 && bb > r + 25 && bb >= gg - 8; d.data[i] = d.data[i + 1] = d.data[i + 2] = 255; d.data[i + 3] = glass ? 255 : 0; n += glass; }
    x.putImageData(d, 0, 0); const t = n > 40 ? new T.CanvasTexture(c) : null; if (t) signTextures.push(t); glassCache.set(img, t); return t; };
  const glintMat = (mask, seed) => { const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { mask: { value: mask }, t: { value: 0 }, cx: { value: 0 }, seed: { value: seed } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D mask; uniform float t, cx, seed; varying vec2 vUv; void main(){ float m = texture2D(mask, vUv).a; float ph = fract(t * 0.07 + cx * 0.035 + seed) * 2.4 - 0.7; float band = smoothstep(0.16, 0.0, abs(vUv.x * 0.8 + vUv.y * 0.55 - ph)); gl_FragColor = vec4(vec3(1.0, 0.97, 0.88) * m * band * 0.6, 1.0); }' });
    glintMats.push(m); return m; };
  const pixelCache = new Map(), pixelsOf = img => { if (!pixelCache.has(img)) { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); pixelCache.set(img, { w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data }); } return pixelCache.get(img); };
  for (const b of [...(spec.buildings || []), ...streetRows]) {
    const tx = envTex[b.n]; if (!tx) continue;
    const h = b.h || 6, w = h * tx.image.width / tx.image.height;
    if (b.face) { card(b.n, h, b.x, b.z); blob(b.x, b.z, w * 0.9, 2.4); continue; }
    const g = new T.Group(); g.position.set(b.x, 0, b.z); g.rotation.y = b.ry || 0; scene.add(g);
    if (spec.timeline && b.n !== 'hedge' && b.n !== 'row-far') {
      // blød kontaktskygge, hvor facaden møder fortovet, så huset står på jorden i stedet for at svæve
      const cs = new T.Mesh(new T.PlaneGeometry(w * 0.96, 1.6), new T.MeshBasicMaterial({ map: footShadow, transparent: true, depthWrite: false })); cs.rotation.x = -Math.PI / 2; cs.position.set(0, 0.06, 0.8); g.add(cs);
    }
    const bd = b.body, D = b.depth || 6, fm = new T.MeshBasicMaterial({ map: tx, color: tint, transparent: true, alphaTest: 0.45, fog: true, side: T.DoubleSide });
    // et stykke af tegningen (u0..u1, v0..v1 som brøkdele) lagt på fire hjørner i husets eget rum
    const X = u => (u - 0.5) * w, quad = (pts, uv) => { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3)); q.setAttribute('uv', new T.Float32BufferAttribute(uv.flat(), 2)); q.setIndex([0, 1, 2, 0, 2, 3]); g.add(new T.Mesh(q, fm)); };
    const front = (u0, u1, v0, v1, z) => quad([[X(u0), v0 * h, z], [X(u1), v0 * h, z], [X(u1), v1 * h, z], [X(u0), v1 * h, z]], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
    const pitched = bd && bd.ridge - bd.eave > 0.05;
    if (spec.timeline && b.n !== 'hedge' && b.n !== 'row-far') { const mk = glassMask(tx.image); if (mk) { const v1 = pitched ? bd.eave : 1, q = new T.Mesh(new T.PlaneGeometry(w, v1 * h), glintMat(mk, (b.x * 0.13 + b.z * 0.07) % 1));
      q.geometry.attributes.uv.array.forEach((v, i, arr) => { if (i % 2) arr[i] = v * v1; }); q.position.set(0, v1 * h / 2, 0.03); g.add(q); } }
    if (!pitched) { front(0, 1, 0, 1, 0); }
    else {
      /* Tegningen foldes om 3D-kroppen (8. dec. 2026): væggen står lodret, tagfladen bøjes ned over tagets skråninger foran og bagpå,
         og det, der rager op over rygningen (skorsten, vejrhane), står på rygningen. rx0/rx1 er tagets bredde i billedet, så et
         udhængsskilt ved siden af taget bliver stående lodret. */
      const { eave: ve, ridge: vr, x0, x1, rx0 = 0, rx1 = 1 } = bd, ye = ve * h, yr = vr * h;
      front(0, 1, 0, ve, 0); if (rx0 > 0) front(0, rx0, ve, 1, 0); if (rx1 < 1) front(rx1, 1, ve, 1, 0);
      front(rx0, rx1, vr, 1, -D / 2);
      for (const zb of [0, -D]) quad([[X(rx0), ye, zb], [X(rx1), ye, zb], [X(rx1), yr, -D / 2], [X(rx0), yr, -D / 2]], [[rx0, ve], [rx1, ve], [rx1, vr], [rx0, vr]]);
      // siderne og bagsiden er ensfarvede i husets vægfarve (Kenneth: ingen facadetegning rundt om huset)
      const xa = X(x0) + 0.05, xb = X(x1) - 0.05;
      g.add(box(xb - xa, ye, D - 0.04, bd.wall, (xa + xb) / 2, ye / 2, -D / 2));
      // tagets ender har præcis tagets farve, aflæst i tegningen ved hver ende og tegnet uden lys ligesom tagfladen
      const px = pixelsOf(tx.image), row = Math.round((1 - (ve + vr) / 2) * px.h);
      // et lille felt inde på tagfladen ved enden; medianen efter lysstyrke springer konturstreger og vinduer over
      const roofAt = (from, dir) => { let x = Math.round(from * (px.w - 1)); while (x > 0 && x < px.w - 1 && px.d[(row * px.w + x) * 4 + 3] < 200) x += dir; const all = [];
        for (let dy = -4; dy <= 4; dy += 2) for (let f = 0.03; f <= 0.15; f += 0.01) { const xx = Math.min(px.w - 1, Math.max(0, x + dir * Math.round(px.w * f))), k = ((row + dy) * px.w + xx) * 4; if (px.d[k + 3] > 200) all.push([px.d[k], px.d[k + 1], px.d[k + 2]]); }
        all.sort((p, q) => (p[0] + p[1] + p[2]) - (q[0] + q[1] + q[2])); const m = all[all.length >> 1] || [110, 90, 74]; return new T.Color(m[0] / 255, m[1] / 255, m[2] / 255).convertSRGBToLinear(); };
      for (const [xs, c] of [[xa, roofAt(rx0, 1)], [xb, roofAt(rx1, -1)]]) { const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute([xs, ye, -0.02, xs, yr - 0.03, -D / 2, xs, ye, -D + 0.02], 3)); g.add(new T.Mesh(tg, new T.MeshBasicMaterial({ color: c, side: T.DoubleSide, fog: true }))); }
    }
    if (bd && !pitched) {
      const xa = X(bd.x0) + 0.05, xb = X(bd.x1) - 0.05, eave = bd.eave * h;
      g.add(box(xb - xa, eave, D, bd.wall, (xa + xb) / 2, eave / 2, -D / 2 - 0.03));
    }
    const sh = blob(b.x - D / 2 * Math.sin(b.ry || 0), b.z - D / 2 * Math.cos(b.ry || 0), w * 1.05, D + 1); sh.rotation.z = b.ry || 0;
  }
  // spec.kit: rigtige 3D-huse, træer, hække og lygtepæle fra byggesættet i stedet for flade husbilleder
  let kitEnv = null;
  if (spec.kit) import('./illustrated-environment.js').then(({ createIllustratedEnvironment }) => {
    if (disposed) return;
    const gap = jz0 !== null ? [jz0 - 6, jz0 + 6] : null;
    kitEnv = createIllustratedEnvironment(T, scene, { variant: 'junction', laneProfile: gap ? { crossStreet: { bounds: gap } } : null, lodDistance: 500 });
  }).catch(() => {});
  /* spec.wet (8. dec. 2026): våd asfalt efter regn. Scenen tegnes spejlet i vejen i lav opløsning hver andet billede og lægges over
     asfalten som pletvis spejling (pytter stærkest, strakt lodret som på en rigtig våd vej). Kun på kørebanerne; striberne ligger ovenpå. */
  let wetPass = null;
  if (spec.wet && !POV) {
    const rt = new T.WebGLRenderTarget(2, 2), mcam = new T.PerspectiveCamera(), mvp = new T.Matrix4(), lookV = new T.Vector3();
    const noise = mottle([1, 1], 23, 120); noise.wrapS = noise.wrapT = T.RepeatWrapping;
    const wm = new T.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { tMirror: { value: rt.texture }, tNoise: { value: noise }, mvp: { value: mvp }, px: { value: new T.Vector2(1, 1) } },
      vertexShader: 'varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform sampler2D tMirror; uniform sampler2D tNoise; uniform mat4 mvp; uniform vec2 px; varying vec3 vW;
        void main() {
          vec4 c = mvp * vec4(vW, 1.0); vec2 uv = c.xy / c.w * 0.5 + 0.5;
          vec3 sharp = texture2D(tMirror, uv).rgb;
          // kun lyse ting (lygter, blink, den gule bil) trækker farvede striber i den våde asfalt
          vec3 streak = vec3(0.0); for (int k = -6; k <= 6; k++) streak += max(texture2D(tMirror, uv + vec2(0.0, float(k) * px.y * 2.5)).rgb - 0.42, 0.0); streak /= 7.0;
          // pytter: få, skarpt afgrænsede flader med en lys kant og en klar spejling i
          float n = texture2D(tNoise, vW.xz * 0.035).r, pud = smoothstep(0.615, 0.63, n), rim = smoothstep(0.595, 0.615, n) - pud;
          vec3 v = normalize(cameraPosition - vW); float fr = pow(1.0 - abs(v.y), 4.0);
          vec3 dark = vec3(0.03, 0.037, 0.05);
          vec3 wet = dark + sharp * mix(0.03, 0.55, fr) * 0.7 + streak * 0.9, puddle = mix(dark, sharp, mix(0.6, 0.95, fr));
          gl_FragColor = vec4(mix(wet, puddle, pud) + rim * 0.08, mix(0.5, 0.97, max(pud, rim)));
          #include <encodings_fragment>
        }`
    });
    const wetMeshes = [], wp = (w, d, x, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), wm); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.012, z); m.renderOrder = 1; scene.add(m); wetMeshes.push(m); };
    wp(W, 200, 0, -50); if (jz0 !== null && spec.road === 'junction') wp(120, gapHalf * 2, 0, jz0);
    let tick = 0;
    wetPass = () => {
      const s = renderer.getDrawingBufferSize(new T.Vector2()), tw = Math.max(64, Math.round(s.x * 0.5)), th = Math.max(64, Math.round(s.y * 0.5));
      if (rt.width !== tw || rt.height !== th) { rt.setSize(tw, th); wm.uniforms.px.value.set(1 / tw, 1 / th); tick = 0; }
      if (tick++ % 2) return;
      camera.updateMatrixWorld(); camera.getWorldDirection(lookV);
      mcam.copy(camera); mcam.position.y = -camera.position.y; mcam.up.set(0, 1, 0);
      mcam.lookAt(camera.position.x + lookV.x * 20, -(camera.position.y + lookV.y * 20), camera.position.z + lookV.z * 20); mcam.updateMatrixWorld();
      mvp.multiplyMatrices(mcam.projectionMatrix, mcam.matrixWorldInverse);
      const au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; wetMeshes.forEach(m => { m.visible = false; });
      renderer.setRenderTarget(rt); renderer.render(scene, mcam); renderer.setRenderTarget(null);
      wetMeshes.forEach(m => { m.visible = true; }); renderer.shadowMap.autoUpdate = au;
    };
    wetMeshes.dispose = () => { rt.dispose(); noise.dispose(); };
    wetPass.dispose = wetMeshes.dispose;
  }
  /* Duer (8. dec. 2026): spec.extras.pigeons = { x, z, t }: en lille flok på fortovet, der pikker, og som letter i alle retninger
     ved tiden t. En flyvende due skifter mellem tegningerne af vingeslag, så den basker med vingerne. */
  const pigeonTick = (() => {
    const pg = exm.pigeons; if (!pg || !envTex['pigeon-sit-1']) return null;
    const q = rng(31), birds = [], flyTex = [1, 2, 3, 4, 5, 6].map(i => envTex['pigeon-fly-' + i]).filter(Boolean), asp = t => t.image.width / t.image.height;
    for (let i = 0; i < 6; i++) {
      const sx = pg.x + (q() - 0.5) * 2.4, sz = pg.z + (q() - 0.5) * 2.4, sit = card('pigeon-sit-' + (1 + i % 5), 0.46, sx, sz); if (!sit) continue;
      if (q() < 0.5) sit.scale.x = -1;
      const fly = card('pigeon-fly-1', 0.56, sx, sz); fly.visible = false;
      birds.push({ sit, fly, sx, sz, ph: q() * 6, delay: q() * 0.45, vx: Math.sign(pg.x || 1) * (1.2 + q() * 2.6), // væk fra vejen
        vz: (q() - 0.5) * 4.5, vy: 2.2 + q() * 1.6, f0: Math.floor(q() * 6) });
    }
    return () => {
      for (const b of birds) {
        const dt = tlT - pg.t - b.delay;
        if (dt <= 0) { b.sit.visible = true; b.fly.visible = false; b.sit.position.y = 0.05 * Math.pow(Math.max(0, Math.sin(tlT * 2.3 + b.ph)), 12); continue; } // små hop, mens de pikker
        b.sit.visible = false; b.fly.visible = dt < 4;
        b.fly.position.set(b.sx + b.vx * dt, 0.1 + b.vy * dt + 0.35 * dt * dt, b.sz + b.vz * dt);
        const k = (b.f0 + Math.floor(dt * 14)) % flyTex.length, tex = flyTex[k]; b.fly.material.map = tex; b.fly.scale.x = (b.vx < 0 ? -1 : 1) * asp(tex) / asp(flyTex[0]);
      }
    };
  })();
  // let håndholdt kamera og et ryk, når et tungt køretøj eller en udrykning suser tæt forbi
  const camShake = now => {
    const tt = now / 1000; let ax = Math.sin(tt * 0.7) * 0.06 + Math.sin(tt * 1.9) * 0.025, ay = Math.sin(tt * 0.9 + 1) * 0.04 + Math.sin(tt * 2.3) * 0.015;
    for (const r of Object.values(rigs)) { if (!(r.v > 6) || !(r.a.beacons || r.a.kind === 'lorry' || r.a.kind === 'bus')) continue;
      const d = camera.position.distanceTo(r.obj.position), k = Math.max(0, 1 - d / 16), amp = k * k * Math.min(1, r.v / 14) * 0.14; ax += Math.sin(tt * 11) * amp * 0.6; ay += Math.sin(tt * 13 + 1) * amp * 0.4; /* lav rumlen: hurtigere ryk hakker ved 60 billeder i sekundet */ }
    return [ax, ay];
  };
  const draw = now => {
    if (TL) applyTimeline(now);
    const sway = reduced() ? 0 : Math.sin(now / 3200) * 0.9;
    if (POV && povCar) {
      /* sædet: øjet er et punkt i køreskolebilens eget koordinatsystem, så bakker, en drejet bil og take 2-forskydningen følger med */
      povCar.updateMatrixWorld(true); const m4 = povCar.matrixWorld;
      eyeV.set(POV_EYE.x, pose.eye[1], POV_EYE.z).applyMatrix4(m4); fwdV.set(1, 0, 0).transformDirection(m4); rightV.set(0, 0, 1).transformDirection(m4); upV.set(0, 1, 0).transformDirection(m4);
      const yaw = pose.yaw + (reduced() ? 0 : Math.sin(now / 3200) * 0.012);
      dirV.copy(fwdV).multiplyScalar(Math.cos(yaw)).addScaledVector(rightV, Math.sin(yaw)).multiplyScalar(Math.cos(pose.pitch)).addScaledVector(upV, Math.sin(pose.pitch));
      // Spejlene tegnes kun hvert andet billede. Det ser øjet ikke, men telefonen sparer meget arbejde.
      if (mirrorPass && mirrorTick++ % 2 === 0) mirrorPass(m4); camera.position.copy(eyeV); camera.lookAt(eyeV.x + dirV.x * 20, eyeV.y + dirV.y * 20, eyeV.z + dirV.z * 20); renderer.render(scene, camera); return;
    }
    // timeline.cam: kameraet glider gennem nøglebilleder [sekund, x, y, z, se-på x, y, z], så scenen får et filmisk skud
    const ck = TL?.cam && camSample(TL.cam, tlT), c = ck ? { pos: ck.slice(1, 4), look: ck.slice(4, 7) } : spec.cam; if (c) { const p = [c.pos[0] + (V ? (c.pos[0] > 0 ? -1.6 : 1.6) : 0), c.pos[1] * (V ? 0.85 : 1), c.pos[2]], m = spec.mark; if (m) { /* nærbillede af den del spørgsmålet handler om, set fra reglens side, i stedet for en ring over den (16. nov. 2026) */ const d = p.map((v, i) => v - m[i]), k = Math.min(1, (spec.markDist || 3.2) / Math.hypot(...d)); camera.position.set(m[0] + d[0] * k + sway * k, m[1] + d[1] * k, m[2] + d[2] * k); camera.lookAt(...m); } else { const [hx, hy] = TL && !reduced() ? camShake(now) : [0, 0]; camera.position.set(p[0] + sway + hx, p[1] + hy, p[2]); camera.lookAt(c.look[0] + hx * 0.5, c.look[1] + hy * 0.5, c.look[2]); } } else { camera.position.set((exm.tunnel ? 0.8 : V ? -1.2 : 2.6) + sway, (exm.tunnel ? 4.5 : ex.trailer ? 11 : 8.4) * (V ? 0.72 : 1), z0 + (V ? 14.5 : 12.5) + (ex.trailer ? 8 : 0)); camera.lookAt(0.5, 0.2, z0 - 3.5 + (ex.trailer ? 2 : 0)); } wetPass?.(); renderer.render(scene, camera);
  };
  // Bakker: hele verden hældes om køreskolebilen, så vejen stiger eller falder væk foran den (en top toner også ud i tåge).
  if (exm.hill) {
    const pivot = new T.Group(), world = new T.Group(); pivot.position.set(0, 0, z0); world.position.set(0, 0, -z0);
    for (const o of [...scene.children]) if (!o.isLight) world.add(o);
    pivot.add(world); scene.add(pivot); pivot.rotation.x = exm.hill === 'down' ? -0.2 : exm.hill === 'crest' ? 0.2 : 0.16;
    if (exm.hill === 'crest') scene.fog = new T.Fog(env.sky, 12, 38);
  }
  /* Førerens synsvinkel: køreskolebilen selv tegnes ikke (ingen tag, stolper eller indvendige vægge); kun dens natlyskar bliver. Det, der siger "du kører", er
     et rent motorhjelm- og instrumentbræt-bånd tegnet på selve kameraet i brandgult med seriens konturlinje (17. nov. 2026: modellens egen hjelm, skåret op, var ujævn). */
  let dash = null;
  if (POV && povCar) {
    povCar.traverse(o => { if (o.isMesh && o.name !== 'pool') o.visible = false; });
    const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d');
    /* motorhjelm: den øverste kant er en krone (lav i siderne, høj i midten); flad #FFD60A-lak, et blødt lysere bånd langs kronen og en sennepsfarvet nuance, hvor den møder instrumentbrættet */
    const crown = dy => { g.beginPath(); g.moveTo(-10, 194 + dy); g.bezierCurveTo(250, 36 + dy, 774, 36 + dy, 1034, 194 + dy); };
    const bonnet = dy => { crown(dy); g.lineTo(1034, 256); g.lineTo(-10, 256); g.closePath(); };
    bonnet(-7); g.fillStyle = '#0F1215'; g.fill();
    bonnet(0); g.fillStyle = '#FFD60A'; g.fill();
    g.save(); bonnet(0); g.clip();
    crown(20); g.lineWidth = 16; g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,0.4)'; g.shadowColor = 'rgba(255,255,255,0.6)'; g.shadowBlur = 26; g.stroke();
    g.shadowBlur = 0; const sh = g.createLinearGradient(0, 168, 0, 196); sh.addColorStop(0, 'rgba(201,162,0,0)'); sh.addColorStop(1, 'rgba(201,162,0,0.55)'); g.fillStyle = sh; g.fillRect(0, 168, 1024, 28);
    g.restore();
    /* instrumentbrætsbånd under motorhjelmen, med seriens konturlinje på den øverste kant */
    g.fillStyle = '#2B3138'; g.fillRect(0, 196, 1024, 60); g.strokeStyle = '#0F1215'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 196); g.lineTo(1024, 196); g.stroke();
    const tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding; signTextures.push(tex);
    dash = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
    dash.renderOrder = 999; dash.frustumCulled = false;
    const cockpit = new T.Group(); cockpit.add(dash); camera.add(cockpit); scene.add(camera);
    /* Bakspejl, kun når spec.rearMirror siger, at trafikken bagved er en del af svaret (se REAR_RULES i situation-specs.js). Andre scener
       bygger ingen render-target og laver ingen ekstra gennemgang. Huset tegnes på et canvas: en kort stilk ned fra øverste kant, en afrundet mørk krop med
       konturlinje og en indre skygge rundt om glasset. Glasset under er en lille gengivelse fra et kamera, der kigger bagud (hvert andet billede), og den er vendt. */
    /* 24. nov. 2026: sidespejle også ("du glemmer ofte bagspejl sidespejl"). spec.mirrors lister 'rear', 'left' og 'right'. spec.rearMirror alene
       betyder stadig det bageste. Hvert spejl er den samme idé: en lille bagudrettet gengivelse fra der, hvor spejlet sidder på bilen, vendt, i et tegnet hus. */
    // Hvilke spejle skal scenen have? Kun dem, situationen beder om, så andre scener ikke tegner noget ekstra.
    const wanted = [...new Set([...(spec.mirrors || []), ...(spec.rearMirror ? ['rear'] : [])])];
    const housingTex = (w, ht, stem) => {
      const hc = document.createElement('canvas'); hc.width = w; hc.height = ht; const h = hc.getContext('2d'), r0 = Math.min(66, ht * 0.24);
      const rr = (x, y, ww, hh, r, more) => { if (!more) h.beginPath(); h.moveTo(x + r, y); h.arcTo(x + ww, y, x + ww, y + hh, r); h.arcTo(x + ww, y + hh, x, y + hh, r); h.arcTo(x, y + hh, x, y, r); h.arcTo(x, y, x + ww, y, r); h.closePath(); };
      const top = stem ? 44 : 16, gx = 30, gy = top + 30;
      h.lineJoin = 'round'; h.lineWidth = 8; h.strokeStyle = '#0F1215';
      if (stem) { rr(w / 2 - 34, -20, 68, 84, 14); h.fillStyle = '#1F2328'; h.fill(); h.stroke(); }
      rr(16, top, w - 32, ht - top - 16, r0); h.fillStyle = '#2B3138'; h.fill(); h.stroke();
      rr(30, top + 12, w - 60, 40, 30); h.fillStyle = 'rgba(255,255,255,0.07)'; h.fill(); /* blødt lys på toppen af huset */
      const gw = w - 2 * gx, gh = ht - gy - 44; rr(gx, gy, gw, gh, r0 * 0.64); h.globalCompositeOperation = 'destination-out'; h.fillStyle = '#000'; h.fill(); h.globalCompositeOperation = 'source-over';
      h.save(); rr(gx, gy, gw, gh, r0 * 0.64); h.clip();
      h.beginPath(); h.rect(-60, -60, w + 120, ht + 120); rr(gx, gy, gw, gh, r0 * 0.64, true); h.shadowColor = 'rgba(15,18,21,0.7)'; h.shadowBlur = 24; h.shadowOffsetY = 7; h.fillStyle = '#0F1215'; h.fill('evenodd');
      h.shadowColor = 'transparent'; h.beginPath(); h.moveTo(w * 0.55, gy); h.lineTo(w * 0.66, gy); h.lineTo(w * 0.55, gy + gh); h.lineTo(w * 0.43, gy + gh); h.closePath(); h.fillStyle = 'rgba(255,255,255,0.09)'; h.fill(); /* glass sheen */
      h.restore();
      const t = new T.CanvasTexture(hc); t.encoding = T.sRGBEncoding; signTextures.push(t);
      return { tex: t, glass: [gx / w, gy / ht, gw / w, gh / ht] };
    };
    const flat = map => new T.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false });
    /* bilens ramme: næse +x, højre +z, meter. pos = hvor glasset sidder, dir = hvor det kigger (bagud, og et sidespejl drejet lidt udad) */
    const KIND = { rear: { w: 1024, h: 330, stem: true, fov: 15, pos: [0.6, 1.4, 0], dir: [-1, -0.03, 0] }, left: { w: 620, h: 400, stem: false, fov: 24, pos: [0.55, 1.05, -1.02], dir: [-1, -0.04, -0.2] }, right: { w: 620, h: 400, stem: false, fov: 24, pos: [0.55, 1.05, 1.02], dir: [-1, -0.04, 0.2] } };
    // Hvert spejl er et lille kamera, der kigger bagud fra spejlets plads på bilen.
    // Billedet vendes om, så det ser ud som i et rigtigt spejl.
    for (const which of wanted) {
      const k = KIND[which]; if (!k) continue;
      const hs = housingTex(k.w, k.h, k.stem), ratio = (hs.glass[2] * k.w) / (hs.glass[3] * k.h);
      const rt = new T.WebGLRenderTarget(Math.round(ratio * 110), 110); rt.texture.encoding = T.sRGBEncoding; rt.texture.wrapS = T.RepeatWrapping; rt.texture.repeat.x = -1; rt.texture.offset.x = 1; /* et spejl viser billedet spejlvendt */
      const m = { which, k, hs, rt, ratio, glass: new T.Mesh(new T.PlaneGeometry(1, 1), flat(rt.texture)), housing: new T.Mesh(new T.PlaneGeometry(1, 1), flat(hs.tex)), cam: new T.PerspectiveCamera(k.fov, ratio, 0.3, 160) };
      m.glass.renderOrder = 1000; m.housing.renderOrder = 1001; for (const o of [m.glass, m.housing]) { o.frustumCulled = false; cockpit.add(o); } mirrors.push(m);
    }
    if (mirrors.length) {
      const p0 = new T.Vector3(), fw = new T.Vector3();
      mirrorPass = m4 => {
        cockpit.visible = false;
        for (const m of mirrors) {
          p0.set(...m.k.pos).applyMatrix4(m4); fw.set(...m.k.dir).normalize().transformDirection(m4);
          m.cam.position.copy(p0); m.cam.lookAt(p0.x + fw.x * 20, p0.y + fw.y * 20, p0.z + fw.z * 20);
          renderer.setRenderTarget(m.rt); renderer.render(scene, m.cam);
        }
        renderer.setRenderTarget(null); cockpit.visible = true;
      };
    }
    layoutCockpit = cam => {
      const vh = 2 * Math.tan(cam.fov * Math.PI / 360), vw = vh * cam.aspect, bh = vh * 0.2;
      dash.scale.set(vw, bh, 1); dash.position.set(0, -vh / 2 + bh / 2, -1);
      for (const m of mirrors) {
        const rear = m.which === 'rear', W = rear ? Math.min(vw * 0.42, vh * 0.72) : Math.min(vw * 0.2, vh * 0.34), H = W * m.k.h / m.k.w;
        /* bagspejl: øverst i midten. Sidespejle: lavt i hjørnerne, lige over motorhjelmslinjen */
        const cx = rear ? 0 : (m.which === 'left' ? -1 : 1) * (vw / 2 - W / 2 - vw * 0.025), cy = rear ? vh / 2 - H / 2 : -vh / 2 + bh + H / 2 + vh * 0.02;
        m.housing.scale.set(W, H, 1); m.housing.position.set(cx, cy, -1);
        const [gx, gy, gw, gh] = m.hs.glass; m.glass.scale.set(W * gw, H * gh, 1); m.glass.position.set(cx - W / 2 + W * (gx + gw / 2), cy + H / 2 - H * (gy + gh / 2), -1);
      }
    };
  }
  // Hårde solskygger, tegnet én gang (scenen er stadig adskilt fra kameraets sving): skarpt afgrænsede kastede skygger som en cel-tegning.
  // En animation flytter biler, så dens skygger tegnes hvert billede på et mindre kort; en stillbar scene tegner dem én gang.
  if (!spec.capture && env.sun >= 1.2) {
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = !!TL;
    const tz = TL && jz0 !== null ? jz0 + 3 : z0 - 6; sun.target.position.set(0, 0, tz); scene.add(sun.target);
    { const sp = env.sunPos || [-8, 14, 6]; sun.position.set(sp[0], sp[1] * 2.2, sp[2] + tz); }; sun.castShadow = true;
    // animationer: lav eftermiddagssol fra venstre, så lange skygger falder ud over vejen mod kameraet
    if (TL) sun.position.set(-22, 9, tz - 6);
    sun.shadow.mapSize.set(TL ? 1024 : 2048, TL ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 90 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04;
    scene.traverse(o => { if (!o.isMesh) return; o.receiveShadow = true; const gp = o.geometry.parameters; if (!(o.geometry.type === 'PlaneGeometry') && !(gp && gp.height !== undefined && gp.height < 0.1)) o.castShadow = true; });
    renderer.shadowMap.needsUpdate = true;
    // vej og græs er malede flader uden lys, så animationens skygger lægges på et usynligt lag lige over jorden (kølig cel-skygge)
    if (TL) { const sg = new T.Mesh(new T.PlaneGeometry(140, 140), new T.ShadowMaterial({ color: 0x1E2A44, opacity: 0.34, depthWrite: false })); sg.rotation.x = -Math.PI / 2; sg.position.set(0, 0.07, tz); sg.receiveShadow = true; sg.renderOrder = 1; scene.add(sg); }
  }
  stage.append(canvas); stage.classList.add('has-sit3d'); size();
  const ro = new ResizeObserver(() => { size(); draw(performance.now()); }); ro.observe(stage);
  let raf = 0, disposed = false, last = 0;
  function dispose() {
    if (disposed) return; disposed = true; cancelAnimationFrame(raf); ro.disconnect(); kitEnv?.dispose(); wetPass?.dispose();
    Object.values(props).forEach(pm => pm.userData.dispose?.()); Object.values(people).forEach(pm => pm.userData.dispose?.()); Object.values(effectCards).forEach(c => c.userData.dispose?.()); cyclist?.userData.dispose?.(); if (cyclistFront !== cyclist) cyclistFront?.userData.dispose?.(); mirrors.forEach(m => m.rt.dispose()); signTextures.forEach(t => t.dispose()); signArt.forEach(t => t.dispose());
    scene.traverse(o => { o.geometry?.dispose?.(); for (const m of [].concat(o.material || [])) { if (!paintNames.has(m.name)) if (m.map !== plateMap) m.map?.dispose?.(); m.dispose?.(); } });
    plateMap.dispose(); occupants?.dispose(); scooterRider?.dispose?.(); renderer.dispose(); renderer.forceContextLoss?.(); canvas.remove(); stage.classList.remove('has-sit3d');
  }
  function frame(now) {
    if (disposed) return; raf = requestAnimationFrame(frame);
    if (!stage.isConnected) { dispose(); return; }
    const b = stage.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || document.hidden || now - last < (TL ? 12 : 28)) return; /* 9. dec. 2026: 33 ms tabte hvert andet billede ujævnt ved 60 Hz (33 og 50 ms skiftevis), så bilerne hakkede; en lektionsanimation tegnes hvert billede, de stille scener ca. 30 gange i sekundet */
    last = now; draw(now);
  }
  draw(performance.now()); raf = requestAnimationFrame(frame);
  return { dispose, duration: TL?.duration || 0, play() { tlStart = performance.now(); }, seek(t) { tlStart = null; tlFixed = t; draw(performance.now()); } };
}
