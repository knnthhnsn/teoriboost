// Bevægelseshjælpere. Udseendet ligger i motion.css; her styres kun, hvornår ting kommer ind.
const still = () => document.body.classList.contains('no-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Indhold kommer ind i en kort kaskade, fra top til bund. Kun det der er på skærmen, er med. */
const REVEAL = ['.page-head', '.home-hello', '.road-loop', '.journey-unit', '.mission-card', '.chapter-card', '.progress-card', '.route-strip',
  '.learning-note', '.result-hero', '.badge', '.mybil-head', '.mybil-tabs', '.mybil-base', '.exam-cast', '.home-cta', '.card-grid > *'].join(',');
const REPLAY = new Set(['start', 'exam-result']); // sjældne øjeblikke afspiller deres kaskade igen hver gang
const revealed = new Set();                        // ruter der allerede har kaskaderet i denne session
export function revealView(root, route = '') {
  if (still() || !root) return;
  if (route && !REPLAY.has(route)) {
    if (revealed.has(route)) return;
    revealed.add(route);
  }
  let i = 0; const h = innerHeight;
  for (const el of root.querySelectorAll(REVEAL)) {
    if (el.closest('.reveal') && el.closest('.reveal') !== el) continue;
    if (el.getBoundingClientRect().top > h) continue;
    el.style.setProperty('--i', String(Math.min(i++, 3)));
    el.classList.add('reveal');
    const done = e => {
      if (e.target !== el) return; // et barns animation (fx titlen) bobler op hertil; vent på vores egen
      el.classList.remove('reveal');
      el.removeEventListener('animationend', done);
    };
    el.addEventListener('animationend', done);
  }
}

/** Sideskift glider, hvor browseren understøtter view transitions; ellers skiftes siderne bare. */
export function withTransition(update) {
  if (still() || !document.startViewTransition) return update();
  try {
    const transition = document.startViewTransition(update);
    for (const phase of ['ready', 'finished', 'updateCallbackDone']) transition?.[phase]?.catch(() => {});
  } catch { update(); }
}

/** Ingen løkker, mens ingen kigger. */
export function initMotion() {
  const sync = () => document.documentElement.classList.toggle('is-hidden', document.hidden);
  document.addEventListener('visibilitychange', sync); sync();
}

/** Forsidens vejloop: jo længere man scroller, jo senere kommer det. Solen synker og bliver rød, himlen
 *  går gennem skumring til nat, månen stiger med et blødere skær, og køretøjet tænder sine lygter.
 *  Alt styres af CSS-variabler på loopet, så det følger fingeren præcist, begge veje. */
const ramp = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function mountDayNight(el) {
  if (!el) return () => {};
  let range = 1, raf = 0;
  const slot = el.closest('.road-top'), bar = document.querySelector('.topbar');
  const measure = () => {
    if (slot) slot.style.setProperty('--stick', (bar?.offsetHeight || 0) + 'px'); // fastgør lige under topbaren
    const top = slot ? slot.offsetTop : el.getBoundingClientRect().top + scrollY, max = document.documentElement.scrollHeight - innerHeight;
    const h = el.offsetHeight || 190;
    range = Math.max(1, Math.min(Math.max(top + h * .75, 220), max)); // fuld nat når vejloopet er scrollet ud af billedet
  };
  const apply = () => {
    raf = 0; const n = Math.min(1, Math.max(0, scrollY / range));
    const set = (k, v) => el.style.setProperty(k, v.toFixed(3));
    set('--n', n); set('--sunset', ramp(0, .8, n)); set('--dusk', Math.max(0, 1 - Math.abs(n - .42) / .3));
    set('--dark', ramp(.3, .85, n)); set('--moon', ramp(.42, 1, n)); set('--lamps', ramp(.48, .8, n));
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
  const onResize = () => { measure(); onScroll(); };
  measure(); apply();
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onResize);
  return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); cancelAnimationFrame(raf); };
}
