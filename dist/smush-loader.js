// Forkert svar i en kritisk situation (et menneske eller dyr i scenen): figuren fra scenen smasker mod ruden,
// glider langsomt ned ad glasset med en gnidelyd, og forklaringen glider bagefter ned på plads.
import { situationFor } from './situation-specs.js';
import { crackCanvas } from './glass-crack.js';

const ART = ['phone-walker', 'jogger', 'scooter-teen', 'road-worker', 'cyclist', 'deer', 'dachshund', 'dog-stick'];
// figuren i scenen giver figuren på ruden; personer vi ikke har tegnet mast, får en tilfældig af de tegnede
const FROM_SCENE = { 'phone-walker': 'phone-walker', 'road-worker': 'road-worker', 'jogger-headphones': 'jogger', 'scooter-teen': 'scooter-teen',
  'deer-startled': 'deer', 'deer-fawn': 'deer', 'dog-dachshund': 'dachshund', 'dog-stick': 'dog-stick' };

export function smushArt(q) {
  let spec; try { spec = situationFor(q); } catch { return null; }
  const users = (spec?.actors || []).filter(a => a.t === 'person' || a.t === 'cyclist');
  if (!users.length) return null;
  const named = users.map(a => a.t === 'cyclist' ? 'cyclist' : FROM_SCENE[a.p]).find(Boolean);
  return named || ART[(Number(String(q.id).slice(2)) || 0) % ART.length];
}

const CSS = `.smush{position:fixed;inset:0;z-index:300;overflow:hidden;background:#FFD60A;cursor:pointer;contain:strict}
.smush:before,.smush:after{content:'';position:absolute;inset:-20% -40%;pointer-events:none;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.34) 38.5%,rgba(255,255,255,.34) 44%,transparent 44.5%,transparent 47%,rgba(255,255,255,.22) 47.5%,rgba(255,255,255,.22) 49%,transparent 49.5%)}
.smush:after{background:linear-gradient(115deg,transparent 70%,rgba(255,255,255,.16) 70.5%,rgba(255,255,255,.16) 78%,transparent 78.5%)}
.smush-fig{position:absolute;left:50%;top:0;width:min(125vw,100vh);transform-origin:50% 40%;will-change:transform}
@media (max-aspect-ratio:3/5){.smush-fig{top:auto;bottom:-4vh}}
.smush-fig.flip{top:0;bottom:auto}
.smush-fig img{display:block;width:100%;height:auto}
.smush-prop{position:absolute;z-index:2;will-change:transform}
.smush-crack{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}
.smush-smear{position:absolute;left:50%;top:22%;width:min(46vw,300px);height:0;transform:translateX(-50%);border-radius:40% 40% 0 0;background:linear-gradient(rgba(255,255,255,0),rgba(255,255,255,.3));will-change:height}
.feedback.smush-wait{opacity:0;transform:translateY(-28px)}`;

// from: [x, y, drejning, skala] før smækket; r: hældning på ruden; squash: hvordan smækket klemmer (bred eller høj)
const LAND = {
  'phone-walker': { from: ['-90vw', '4vh', -24, 1.1], r: -6, squash: [.86, 1.12], prop: 'phone' },
  jogger: { from: ['0vw', '-90vh', 188, 1.1], r: 183, squash: [1.12, .84], slide: 8, prop: 'towel' }, /* tegnet oprejst; koden vender ham, så han hænger ned fra taget */
  'scooter-teen': { from: ['80vw', '-60vh', 32, 1.1], r: 8, squash: [1.1, .88] },
  'road-worker': { from: ['0vw', '20vh', 0, .2], r: 0, squash: [1.2, .82], fade: true, prop: 'stop-sign' },
  cyclist: { from: ['0vw', '-10vh', 0, 1.5], r: 0, squash: [1.16, .84], fade: true },
  deer: { from: ['95vw', '0vh', 14, 1.05], r: 4, squash: [.84, 1.1] },
  dachshund: { from: ['-100vw', '8vh', -6, 1], r: -3, squash: [.82, 1.08], prop: 'leash' },
  'dog-stick': { from: ['-70vw', '-70vh', -40, 1.1], r: -10, squash: [1.08, .9] }
};

const wait = ms => new Promise(r => setTimeout(r, ms));

// ting figuren tabte: de rammer ruden ved siden af hovedet lidt efter ansigtet. Hårde ting slår glasset i stykker ud fra slaget
// og falder ned; håndklædet klasker blødt og glider langsomt ned uden revne. Revnen bliver i glasset, mens figuren glider videre.
// size: bredde i forhold til figuren; y: højde på skærmen; crack: revnens størrelse (0 = ingen); at: hvor på tingen glasset knækker
const PROPS = {
  phone: { size: .34, y: .2, crack: 1, at: [-.2, -.35], tilt: -14 },
  'stop-sign': { size: .36, y: .26, crack: 1.15, at: [.05, -.3], tilt: 18 },
  leash: { size: .38, y: .26, crack: .6, at: [-.25, -.1], tilt: -22 },
  towel: { size: .55, y: .62, crack: 0, at: [0, 0], tilt: 8, soft: true }
};

async function propImpact(root, fig, prop, play) {
  const P = PROPS[prop]; if (!P) return;
  const thing = new Image(); thing.alt = ''; thing.className = 'smush-prop'; thing.src = `assets/smush/${prop}.webp`;
  if (!await thing.decode().then(() => true, () => false)) return;
  await wait(150); // ansigtet smækker først
  if (!root.isConnected) return;
  const W = innerWidth, H = innerHeight, fw = fig.offsetWidth, pw = fw * P.size, ph = pw * thing.naturalHeight / thing.naturalWidth;
  const x = Math.min(W / 2 + fw * .34, W - pw * .7), y = Math.min(Math.max(H * P.y, ph * .55), H - ph * .55); // ved siden af hovedet, helt inde på skærmen
  thing.style.cssText = `left:${x}px;top:${y}px;width:${pw}px`;
  root.append(thing);
  const pos = 'translate(-50%,-50%)', r = P.tilt;
  await thing.animate([
    { transform: `${pos} translate(-8vw,16vh) rotate(${r - 26}deg) scale(.55,.7)` },
    { transform: `${pos} rotate(${r}deg) scale(1)` }
  ], { duration: 150, easing: 'cubic-bezier(.5,0,1,.7)', fill: 'forwards' }).finished.catch(() => {});
  if (!root.isConnected) return;
  if (P.soft) { // et vådt håndklæde: klasker fladt ud og glider langsomt ned ad glasset
    thing.animate([
      { transform: `${pos} rotate(${r}deg) scale(1.14,.86)` },
      { transform: `${pos} rotate(${r}deg) scale(1)`, offset: .12 },
      { transform: `${pos} translate(0,4vh) rotate(${r + 2}deg) scale(1,1.03)`, offset: .55 },
      { transform: `${pos} translate(1vw,70vh) rotate(${r + 10}deg) scale(1,1.08)`, easing: 'ease-in' }
    ], { duration: 1500, fill: 'forwards', easing: 'linear' });
    return;
  }
  void play?.('glass-crack');
  root.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-4px,3px)' }, { transform: 'translate(3px,-2px)' }, { transform: 'translate(-1px,1px)' }, { transform: 'translate(0,0)' }],
    { duration: 180, easing: 'ease-out' });
  // glasset knækker ud fra der, hvor tingen ramte
  const canvas = document.createElement('canvas'); canvas.className = 'smush-crack'; root.append(canvas);
  const draw = crackCanvas(canvas, x + pw * P.at[0], y + pw * P.at[1], Math.min(W, H) * .42 * P.crack, Math.floor(Math.random() * 1e6));
  const t0 = performance.now(), grow = now => { if (!root.isConnected) return; const p = (now - t0) / 280; draw(Math.min(1, p * p * .6 + p * .4)); if (p < 1) requestAnimationFrame(grow); };
  requestAnimationFrame(grow);
  // tingen klemmes mod glasset, hænger et øjeblik og falder så ned
  thing.animate([
    { transform: `${pos} rotate(${r}deg) scale(1.06,.94)` },
    { transform: `${pos} rotate(${r}deg) scale(1)`, offset: .1 },
    { transform: `${pos} rotate(${r + 2}deg) scale(1)`, offset: .3, easing: 'cubic-bezier(.55,0,.9,.5)' },
    { transform: `${pos} translate(3vw,75vh) rotate(${r + 62}deg) scale(.96)` }
  ], { duration: 950, fill: 'forwards' });
}

export async function playSmush(q, { play, feedback } = {}) {
  const name = smushArt(q);
  if (!name) return false;
  const img = new Image(); img.alt = ''; img.src = `assets/smush/${name}.webp`;
  feedback?.classList.add('smush-wait');
  const ready = await Promise.race([img.decode().then(() => true, () => false), wait(700).then(() => false)]);
  if (!ready) { feedback?.classList.remove('smush-wait'); return false; }
  if (!document.getElementById('smush-css')) document.head.insertAdjacentHTML('beforeend', `<style id="smush-css">${CSS}</style>`);

  const root = document.createElement('div'); root.className = 'smush'; root.setAttribute('aria-hidden', 'true');
  const smear = document.createElement('div'); smear.className = 'smush-smear';
  const fig = document.createElement('div'); fig.className = Math.abs((LAND[name] || LAND.cyclist).r) > 90 ? 'smush-fig flip' : 'smush-fig'; fig.append(img); /* figuren fylder skærmen og skæres af kanten; den vendte jogger går ud gennem taget */
  root.append(smear, fig); document.body.append(root);
  void play?.('glass-squeak');

  // smæk mod ruden, så tre ryk ned ad glasset i takt med lyden (gnid ved 0,18 s, 0,66 s og 1,06 s)
  const D = 1500;
  // hver figur lander på sin egen måde: hvor den kommer fra, hvordan den er drejet, og hvilken vej smækket klemmer den
  const L = LAND[name] || LAND.cyclist, k = (L.slide || 14) / 30, at = (y, sx = 1, sy = 1) => `translateX(-50%) translateY(${parseFloat(y) * k}vh) rotate(${L.r}deg) scale(${sx},${sy})`;
  const [qx, qy] = L.squash, [fx, fy, fr, fs] = L.from;
  if (L.prop) void propImpact(root, fig, L.prop, play);
  const hit = fig.animate([
    { transform: `translateX(calc(-50% + ${fx})) translateY(${fy}) rotate(${fr}deg) scale(${fs})`, opacity: L.fade ? 0 : 1 },
    { transform: at('0vh', qx, qy), opacity: 1, offset: .1 },
    { transform: at('0vh', 2 - qx * .94, 2 - qy * .94), offset: .15 },
    { transform: at('.5vh'), offset: .2 },
    { transform: at('9vh', 1, .99), offset: .44, easing: 'ease-out' },
    { transform: at('10vh'), offset: .5 },
    { transform: at('18vh', 1, .99), offset: .7, easing: 'ease-out' },
    { transform: at('19vh'), offset: .76 },
    { transform: at('30vh', 1, .985), offset: 1 }
  ], { duration: D, easing: 'linear', fill: 'forwards' });
  smear.animate([{ height: '0vh', offset: 0 }, { height: '0vh', offset: .18 }, { height: `${30 * k}vh`, offset: 1 }], { duration: D, fill: 'forwards' });

  let done;
  const finished = new Promise(r => { done = r; });
  const skip = () => done();
  root.addEventListener('pointerdown', skip, { once: true });
  addEventListener('keydown', skip, { once: true });
  hit.finished.then(skip, skip);
  await finished;
  removeEventListener('keydown', skip);

  // ruden glider ud nedad, og forklaringen falder blødt ned på sin plads bagefter
  await root.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(105%)' }], { duration: 420, easing: 'cubic-bezier(.55,0,.75,.2)', fill: 'forwards' }).finished.catch(() => {});
  root.remove();
  if (feedback) {
    feedback.classList.remove('smush-wait');
    feedback.animate([
      { transform: 'translateY(-28px)', opacity: 0 },
      { transform: 'translateY(4px)', opacity: 1, offset: .62 },
      { transform: 'translateY(0)', opacity: 1 }
    ], { duration: 560, easing: 'cubic-bezier(.2,.8,.3,1)' });
  }
  return true;
}
