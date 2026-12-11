// Rive animations (assets/rive/teoriboost.riv, built by tools/rive/build-teoriboost.mjs; glowup-<base>.riv by build-glowup.mjs;
// brand.riv by build-brand.mjs; flame.riv by build-flame.mjs; signal.riv by build-signal.mjs; road.riv by build-road.mjs; cast.riv by build-cast.mjs).
// Et element med data-rive="<navn>[:<tilstand>]" får en Rive-animation lagt oven på sit eget indhold.
// Indholdet bliver stående og ses, mens animationen henter, hvis den fejler, og når eleven har slået bevægelse fra.
// Selve Rive fylder cirka 2,6 MB, så den hentes først, første gang sådan et element dukker op.
//   feedback:right | feedback:wrong   skiven popper ind, et flueben eller kryds tegner sig selv
//   flame:<0-5>[:up|:boost]           streak-flammen, en dansende figur på sit niveau (0 er røg); :up afspiller
//                                     niveauopgangen fra niveauet under, :boost et glædesspring (det gør et tryk også)
//   celebrate                         badge, ringudbrud og konfetti
//   confetti                          konfettiudbruddet uden mærket, omkring en figur
//   gauge:<0-100>                     et speedometer; nålen svinger hen til tallet
//   traffic                           et trafiklys med den danske sekvens (venter)
//   signal:<0-4> | signal:cycle       plakatens trafiklys: slukket, rødt, rødt og gult, grønt, gult, eller sekvensen
//   road                              Prøve-plakatens gule vej: de fire køretøjer set oppefra, begge veje
//   cast:<name>                       en castfigur, der trækker vejret, bevæger sig på sin egen måde og blinker; et tryk får den til at hoppe
//   bolt | bolt:earn                  Booster-lynet; glimter nu og da, springer når det optjenes
//   target:open | target:met          dagens mål; en pil rammer, når det er nået
//   glowup:<base>                     drømmebygge-showet for scooter | smallcar | bigcar | racecar
//   hero:<base>                       startsidens glow-up: kører ind, forvandles, kører ud (riveSwap for den næste)
//   pass:<base>                       en bestået øvelsesprøve: drømmebygget krydser målstregen, fyrværkeri
//   logo                              logoets intro: banemarkeringerne løber ind og klikker på plads som ///
//   streak:a | streak:b               dage i træk (celebrate.riv): flammen løfter pladen, eller flammen på speedometeret
//   lessondone:a | lessondone:b       en lektion er klaret (celebrate.riv): stoppet bliver gult, eller bilen ruller over stopstregen
//   cta                               introens startknap: bool "hover" lyser den op, trigger "press" starter den
// Elementet får en boblende 'rive-on'-hændelse, når dens animation kører, og 'rive-off', når den ikke kører.
import {afterFirstScreen} from './first-screen.js';
const BASE = 'assets/rive/';
const BOARDS = {
  feedback: { artboard: 'Feedback', machine: 'Feedback' },
  flame: { artboard: 'Flame', machine: 'Flame', file: () => 'flame.riv' },
  signal: { artboard: 'Signal', machine: 'Signal', file: () => 'signal.riv' },
  road: { artboard: 'Road', machine: 'Road', file: () => 'road.riv', fit: 'Cover' },
  cast: { artboard: name => 'Cast-' + name, machine: 'Cast', file: () => 'cast.riv', states: ['sneglen', 'kegle', 'blink', 'bobbel', 'krabbe', 'daek'] },
  roadcast: { artboard: name => 'RoadCast-' + name, machine: 'Cast', file: () => 'road-cast.riv', states: ['sneglen', 'krabbe'] },
  celebrate: { artboard: 'Celebrate', machine: 'Celebrate' },
  confetti: { artboard: 'Confetti', machine: 'Confetti' },
  gauge: { artboard: 'Gauge', machine: 'Gauge' },
  traffic: { artboard: 'TrafficLight', machine: 'TrafficLight' },
  bolt: { artboard: 'Bolt', machine: 'Bolt' },
  target: { artboard: 'Target', machine: 'Target' },
  glowup: { artboard: 'GlowUp', machine: 'GlowUp', file: base => `glowup-${base}.riv`, states: ['scooter', 'smallcar', 'bigcar', 'racecar'] },
  hero: { artboard: 'Hero', machine: 'Hero', file: base => `glowup-${base}.riv`, states: ['scooter', 'smallcar', 'bigcar', 'racecar'] },
  pass: { artboard: 'Pass', machine: 'Pass', file: base => `glowup-${base}.riv`, states: ['scooter', 'smallcar', 'bigcar', 'racecar'] },
  logo: { artboard: 'Logo', machine: 'Logo', file: () => 'brand.riv' },
  streak: { artboard: v => 'Streak' + v.toUpperCase(), machine: 'Streak', file: () => 'celebrate.riv', states: ['a', 'b'] },
  lessondone: { artboard: v => 'Lesson' + v.toUpperCase(), machine: 'Lesson', file: () => 'celebrate.riv', states: ['a', 'b'] },
  cta: { artboard: 'Cta', machine: 'Cta', file: () => 'brand.riv', fit: 'Fill' }, // lærredet lægges præcist over knappen
};
let runtime = null; const files = new Map(); // file name -> its bytes
const live = new Map(); // element -> Rive instance

const still = () => document.body.classList.contains('no-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Gamle telefoner: hver animation tegner hvert billede, og det kan en gammel telefon ikke følge med til.
   Et par sekunder efter den første animation starter, måler vi billedfrekvensen. Under cirka 38 billeder i sekundet
   stopper alle animationer, hvor de er, og der starter ingen nye resten af besøget (elementets eget billede vises i
   stedet). Datasparetilstand og en forbindelse, browseren kalder 2G eller 3G, springer dem over fra start, fordi
   runtime alene fylder cirka 1 MB. */
const LITE_KEY = 'teoriboost.riveLite';
let lite = (() => { const c = globalThis.navigator?.connection, save = c?.saveData === true || ['slow-2g', '2g', '3g'].includes(c?.effectiveType); try { return save || sessionStorage.getItem(LITE_KEY) === '1'; } catch { return save; } })();
const instances = new Set(); // hver kørende Rive, uanset hvilket modul der lavede den
// måles, når en animation er begyndt at tegne (dens onLoad), højst tre gange pr. besøg
let probing = false, probes = 0;
function watchFrames() {
  if (probing || lite || probes >= 3) return;
  probing = true; setTimeout(sample, 2500);
}
function sample() {
  if (document.hidden) { setTimeout(sample, 2500); return; }
  if (!instances.size) { probing = false; return; } // måles i stedet med den næste animation
  const gaps = []; let first = 0, last = 0;
  const step = t => {
    if (last) gaps.push(t - last); else first = t;
    last = t;
    if (t - first < 2000) { requestAnimationFrame(step); return; }
    probing = false; probes++;
    gaps.sort((a, b) => a - b);
    if ((gaps[gaps.length >> 1] || 0) > 26) goLite();
  };
  requestAnimationFrame(step);
}
function goLite() {
  lite = true;
  try { sessionStorage.setItem(LITE_KEY, '1'); } catch {}
  for (const inst of instances) { try { inst.pause(); } catch {} }
}
/** Runtimen (ca. 1 MB sendt) venter, til første skærm og dens billeder er klar, og browseren har et roligt øjeblik,
 *  så appens egen første skærm ikke deler forbindelsen og processoren med den. */
const afterStart = afterFirstScreen;
let prepared = null;
function prepare(r) {
  if (prepared) return prepared;
  r.RuntimeLoader.setWasmUrl(new URL(BASE + 'rive.wasm', location.href).href);
  r.RuntimeLoader.setWasmFallbackUrl(new URL(BASE + 'rive_fallback.wasm', location.href).href);
  r.Rive.suppressDeprecationWarnings = ['state-machine-inputs'];
  // hver instans registreres, så en langsom telefon kan sætte de andre moduler på pause. Runtimens egne
  // eksporter er skrivebeskyttede, så modulerne får et view af den med en registrerende Rive, og alt andet er uændret
  const Base = r.Rive;
  class Rive extends Base {
    constructor(options) {
      const onLoad = options?.onLoad;
      super({ ...options, onLoad: (...args) => { watchFrames(); return onLoad?.(...args); } });
      instances.add(this);
    }
    cleanup() { instances.delete(this); return super.cleanup(); }
  }
  prepared = Object.create(r, { Rive: { value: Rive } });
  return prepared;
}

export function loadRiveRuntime() {
  if (lite) return Promise.reject(new Error('animations are off on this device'));
  if (runtime) return runtime;
  const pending = afterStart().then(() => new Promise((resolve, reject) => {
    if (lite) return reject(new Error('animations are off on this device'));
    if (globalThis.rive) return resolve(prepare(globalThis.rive));
    const s = document.createElement('script'); s.src = BASE + 'rive.js'; s.async = true;
    s.onload = () => resolve(prepare(globalThis.rive));
    s.onerror = () => reject(new Error('rive.js did not load'));
    document.head.append(s);
  }));
  runtime = pending;
  pending.catch(() => { if (runtime === pending) runtime = null; });
  return pending;
}
// hver fils bytes hentes kun én gang; hver animation parser sin egen kopi. En delt RiveFile frigives
// af runtimen, når den sidste animation der bruger den ryddes op, hvilket ødelægger den næste side.
export function loadRiveFile(name) {
  if (!files.has(name)) {
    const pending = fetch(BASE + name).then(res => { if (!res.ok) throw new Error(name + ' ' + res.status); return res.arrayBuffer(); });
    files.set(name, pending);
    // En midlertidig offline- eller indlæsningsfejl må ikke ødelægge alle senere besøg.
    pending.catch(() => { if (files.get(name) === pending) files.delete(name); });
  }
  return files.get(name);
}
/** Størrelsen på tegnefladen sættes ud fra lærredets layoutboks (offsetWidth/Height), ikke dens synlige boks: i en roteret
 *  eller skæv forælder (Prøve-plakatens vej, spejlet) er den synlige boks bredere end lærredet, hvilket strakte
 *  tegningen. */
function fit(inst) {
  // højst to gange CSS-størrelsen: en 3x-skærm tegner 2,25 gange så mange pixels for en forskel, man ikke kan se i bevægelse
  const c = inst.canvas, dpr = Math.min(2, globalThis.devicePixelRatio || 1);
  if (!c?.offsetWidth) return;
  c.width = Math.round(c.offsetWidth * dpr); c.height = Math.round(c.offsetHeight * dpr); inst.resizeToCanvas();
}
const signal = (el, type) => el.dispatchEvent(new CustomEvent(type, { bubbles: true }));

async function mount(el) {
  const requested = el.dataset.rive;
  const [name, state = ''] = requested.split(':'); const spec = BOARDS[name];
  if (!spec || (spec.states && !spec.states.includes(state)) || lite) { el.dataset.riveOn = 'off'; signal(el, 'rive-off'); return; }
  el.dataset.riveOn = 'loading';
  try {
    const r = await loadRiveRuntime(); const bytes = await loadRiveFile(spec.file ? spec.file(state) : 'teoriboost.riv');
    // visningen kan være flyttet ud af skærmen eller have ændret sig, mens filen blev indlæst
    // Genopliv ikke en forældet animation oven på en nyere ønsket tilstand.
    if (el.dataset.rive !== requested) return;
    if (!el.isConnected || still()) { delete el.dataset.riveOn; signal(el, 'rive-off'); return; }
    const canvas = document.createElement('canvas'); canvas.className = 'rive-canvas'; canvas.setAttribute('aria-hidden', 'true');
    el.append(canvas);
    const inst = new r.Rive({
      buffer: bytes.slice(0), canvas, artboard: typeof spec.artboard === 'function' ? spec.artboard(state) : spec.artboard, stateMachine: spec.machine, autoplay: true,
      layout: new r.Layout({ fit: r.Fit[spec.fit || 'Contain'], alignment: r.Alignment.Center }),
      onLoad: () => {
        fit(inst); el.dataset.riveOn = 'on'; signal(el, 'rive-on');
        requestAnimationFrame(() => fit(inst)); // 'on'-stilarter kan ændre elementets størrelse
        const inputs = inst.stateMachineInputs(spec.machine) || [];
        const input = n => inputs.find(i => i.name === n);
        if (name === 'feedback' && input(state)) setTimeout(() => input(state)?.fire(), 60);
        if (name === 'cast') el.addEventListener('click', () => input('hop')?.fire()); // et tryk får figuren til at hoppe
        if (name === 'signal') { if (input('cycle')) input('cycle').value = state === 'cycle'; if (input('light')) input('light').value = Number(state) || 0; }
        if (name === 'flame') flame(el, input, Math.max(0, Math.min(5, Number(state) || 0)), el.dataset.rive.split(':')[2]);
        if (name === 'gauge' && input('pct')) swing(input('pct'), Math.max(0, Math.min(100, Number(state) || 0)));
        if (name === 'target' && state === 'met') setTimeout(() => { if (input('met')) input('met').value = true; }, 350);
        if (name === 'bolt' && state === 'earn') setTimeout(() => input('earn')?.fire(), 450);
      },
    });
    live.set(el, inst);
  } catch (e) {
    if (!el.isConnected || el.dataset.rive !== requested) return;
    el.dataset.riveOn = 'off'; signal(el, 'rive-off'); console.warn('rive-fx:', e?.message || e); // elementets eget ikon bliver
  }
}

/** streak-flammen på sit niveau; et niveauopgang starter et niveau under og skifter, mens flammen er trykket sammen */
function flame(el, input, level, event) {
  const lv = input('level'); if (!lv) return;
  lv.value = event === 'up' ? level - 1 : level;
  if (event === 'up') setTimeout(() => { input('up')?.fire(); setTimeout(() => { lv.value = level; }, 170); }, 400);
  if (event === 'boost') setTimeout(() => input('boost')?.fire(), 250);
  el.addEventListener('click', () => { if (lv.value > 0) input('boost')?.fire(); }); // et tryk får en tændt flamme til at hoppe
}

/** nålen svinger op til værdien med et lille overskud, ligesom en rigtig måler der sætter sig */
function swing(input, to) {
  const t0 = performance.now(), dur = 1300;
  const tick = t => {
    const k = Math.min(1, (t - t0) / dur), settle = 1 - Math.pow(1 - k, 3);
    try { input.value = k < 1 ? to * settle + Math.sin(k * Math.PI * 3) * (1 - k) * Math.min(10, to * .25 + 3) : to; }
    catch { return; } // siden er ændret, og animationen er væk
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function sweep() {
  for (const [el, inst] of live) if (!el.isConnected) { inst.cleanup(); live.delete(el); }
  if (still()) return;
  document.querySelectorAll('[data-rive]:not([data-rive-on])').forEach(el => void mount(el));
}

/** Sætter en bool- eller number-input på et kørende element. */
export function riveSet(el, input, value) {
  const inst = live.get(el); if (!inst) return;
  const i = inst.stateMachineInputs(BOARDS[el.dataset.rive.split(':')[0]].machine)?.find(x => x.name === input); if (i) i.value = value;
}

/** Peger et element hen på en anden bane/tilstand (data-rive-værdi) og monterer det igen. */
export function riveSwap(el, value) {
  const inst = live.get(el); if (inst) { inst.cleanup(); live.delete(el); }
  el.querySelector('canvas.rive-canvas')?.remove(); el.dataset.rive = value; delete el.dataset.riveOn;
  if (!still()) void mount(el);
}
/** Begynder at hente filen bag en data-rive-værdi, så et senere skift til den går hurtigt. */
export function rivePreload(value) {
  const [name, state = ''] = value.split(':'); const spec = BOARDS[name];
  if (spec && !still() && !lite) afterStart().then(() => lite || loadRiveFile(spec.file ? spec.file(state) : 'teoriboost.riv')).catch(() => {});
}

/** Afspiller et feedback-/celebrate-element igen på stedet (til indhold der genbruges, ikke gentegnes). */
export function riveFire(el, input) {
  const inst = live.get(el); if (!inst) return;
  inst.stateMachineInputs(BOARDS[el.dataset.rive.split(':')[0]].machine)?.find(i => i.name === input)?.fire();
}

let queued = 0;
export function initRiveFx() {
  const schedule = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; sweep(); }); };
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', () => { for (const inst of live.values()) fit(inst); });
  schedule();
}
