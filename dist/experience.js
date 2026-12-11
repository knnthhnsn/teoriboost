// TeoriBoosts lydsæt. Hver lyd er designet og masteret i docs/redesign/sound/synth.py
// og leveret som en lille mono-MP3. Intet hentes eller afspilles, før brugeren har interageret med siden.

/** lydsignal -> prioritet. Et nyt lydsignal dæmper stemmer med samme eller lavere prioritet, så et tryk aldrig
 *  afbryder en fejring, men to fejringer hober sig aldrig op. */
export const CUES = Object.freeze({
  select: 1, spin: 1, nav: 1, node: 1, 'card-advance': 1, 'toggle-on': 1, 'toggle-off': 1, color: 1,
  step: 2, correct: 2, repair: 2, 'exam-fail': 2,
  paint: 2, part: 2, wheels: 2, neon: 2, lower: 2, plate: 2, 'glass-squeak': 2, 'glass-crack': 2,
  'rev-scooter': 2, 'rev-smallcar': 2, 'rev-bigcar': 2, 'rev-racecar': 2,
  booster: 3, buy: 3, complete: 3, milestone: 3, 'exam-pass': 3
});
/** Tryk får en hårfin tilfældig tonehøjde, så gentagne tryk lyder spillet og ikke som et maskingevær. */
const HUMANIZE = new Set(['select', 'spin', 'nav', 'node', 'card-advance', 'toggle-on', 'toggle-off', 'part', 'paint', 'plate']);
/** Hentes lige efter det første klik; alt andet indlæses ved første brug. */
const WARM = ['select', 'spin', 'nav', 'correct', 'repair', 'step', 'node', 'card-advance', 'complete'];
export const cueUrl = cue => `assets/sfx/${cue}.mp3`;

export function createExperienceAudio({
  createContext = () => new (globalThis.AudioContext || globalThis.webkitAudioContext)(),
  fetchCue = cue => fetch(cueUrl(cue)).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }),
  enabled = () => true,
  suppressed = () => false,
  now = () => Date.now(),
  random = Math.random,
  onPlay = () => {}
} = {}) {
  let context = null, out = null, disposed = false, generation = 0, lastAt = -Infinity, lastCue = '';
  const voices = new Set(), buffers = new Map();

  function load(cue) {
    if (!buffers.has(cue)) {
      buffers.set(cue, Promise.resolve().then(() => fetchCue(cue))
        .then(data => new Promise((resolve, reject) => {
          const p = context.decodeAudioData(data, resolve, reject); // callback-form til ældre Safari
          if (p?.then) p.then(resolve, reject);
        }))
        .catch(() => { buffers.delete(cue); return null; }));
    }
    return buffers.get(cue);
  }
  function release(voice, at = 0) {
    voices.delete(voice);
    try {
      const t = context.currentTime;
      voice.gain.gain.cancelScheduledValues(t);
      voice.gain.gain.setValueAtTime(voice.gain.gain.value ?? 1, t);
      voice.gain.gain.linearRampToValueAtTime(0, t + at);
      voice.source.stop(t + at + .01);
    } catch {}
  }
  function stop() {
    generation++;
    for (const voice of [...voices]) release(voice, .03);
  }
  function arm() {
    if (disposed || !enabled() || suppressed()) return;
    try {
      if (!context) {
        context = createContext();
        // hovedbus: en blød samlekompressor, der også fanger overlappende lydsignaler, før de klipper
        out = context.createGain(); out.gain.value = .9;
        const limiter = context.createDynamicsCompressor?.();
        if (limiter) {
          limiter.threshold.value = -10; limiter.knee.value = 6; limiter.ratio.value = 8;
          limiter.attack.value = .003; limiter.release.value = .12;
          out.connect(limiter); limiter.connect(context.destination);
        } else out.connect(context.destination);
        for (const cue of WARM) void load(cue);
      }
      if (context.state !== 'running') void context.resume().catch(() => {});
    } catch { context = null; }
  }
  async function play(cue, { rate = 1, delay = 0, gain = 1 } = {}) {
    const priority = CUES[cue];
    if (disposed || !context || !priority || !enabled() || suppressed()) return false;
    const stamp = now();
    if (cue === lastCue && stamp - lastAt < 85) return false;
    lastAt = stamp; lastCue = cue;
    for (const voice of [...voices]) if (voice.priority <= priority) release(voice, .04);
    const ticket = generation; // kun stop() (lyd fra, navigation, stemmeoplæsning) annullerer et ventende lydsignal
    try {
      if (context.state !== 'running') await context.resume();
      const buffer = await load(cue);
      if (!buffer || disposed || ticket !== generation || !enabled() || suppressed()) return false;
      const source = context.createBufferSource(), level = context.createGain();
      source.buffer = buffer;
      source.playbackRate.value = rate * (HUMANIZE.has(cue) ? 1 + (random() - .5) * .05 : 1);
      level.gain.value = gain;
      source.connect(level); level.connect(out);
      const voice = { source, gain: level, priority }; voices.add(voice);
      source.onended = () => { voices.delete(voice); try { source.disconnect(); level.disconnect(); } catch {} };
      source.start(context.currentTime + .005 + delay);
      onPlay(cue);
      return true;
    } catch { return false; }
  }
  return {
    arm, play, stop,
    dispose() { if (disposed) return; stop(); disposed = true; void context?.close()?.catch(() => {}); }
  };
}
