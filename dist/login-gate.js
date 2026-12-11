// Login før øvelserne (Founder-test, 13. nov. 2026): først introduktionen, så oprettelse, og så første svar.
// Blokerer kun når et rigtigt login er muligt. Uden Firebase (tilstand 'off') eller når det fejlede ('local'),
// er alt åbent, så en defekt konfiguration aldrig låser lærende ude.
import { renderAccountActions } from './screens.js';
import { renderCast } from './cast.js';

// Ruter der registrerer svar. Hubs (home, practice, theory, profil, garage, chat, start) forbliver åbne.
export const LOGIN_ROUTES = ['journey', 'learn', 'lesson', 'mission', 'review', 'exam', 'exam-result', 'drive', 'trafiklab', 'judge'];
// Teamets åbne kopier (16. nov. 2026): login virker dér, men er aldrig påkrævet.
const OPEN_HOST = ['teoriboost.vercel.app', 'teoriboost-team.web.app', 'teoriboost-team.firebaseapp.com'].includes(globalThis.location?.hostname);
const RETURN_KEY = 'teoriboost.loginReturn.v1';
const RETURN_TTL = 24 * 60 * 60 * 1000;

// "Fortsæt som gæst" (2. dec. 2026): fremskridt gemmes kun på denne enhed. Køb kræver stadig et login.
const GUEST_KEY = 'teoriboost.guest.v1';
const isGuest = () => { try { return globalThis.localStorage?.getItem(GUEST_KEY) === '1'; } catch { return false; } };

export function needsLogin(state, route, arg = '') {
  if (OPEN_HOST) return false;
  if (route !== 'order' && isGuest()) return false;
  const gated = LOGIN_ROUTES.includes(route) || (route === 'order' && !!arg);
  return gated && (state === 'anon' || state === 'loading');
}

export function createLoginGate({ account, route, doc = globalThis.document, win = globalThis.window, storage = globalThis.localStorage, now = () => Date.now() }) {
  let last = account.status().state;
  const remember = hash => { try { storage.setItem(RETURN_KEY, JSON.stringify({ hash, at: now() })); } catch {} };
  const takeReturn = () => {
    try {
      const saved = JSON.parse(storage.getItem(RETURN_KEY) || 'null');
      storage.removeItem(RETURN_KEY);
      return saved && now() - saved.at < RETURN_TTL && /^#[a-z-]+(:[\w.-]*)?$/.test(saved.hash) ? saved.hash : '';
    } catch { return ''; }
  };
  const onGate = () => !!doc.querySelector('[data-login-gate]');
  doc.addEventListener?.('click', e => {
    const el = e.target.closest?.('[data-login-guest]');
    if (!el) return;
    try { storage.setItem(GUEST_KEY, '1'); } catch {}
    if (el.getAttribute('href')) return; // onboarding link navigates by itself
    const target = takeReturn();
    if (target && win.location.hash !== target) win.location.hash = target; else route();
  });
  account.subscribe(s => {
    const body = doc.querySelector('[data-login-body]');
    if (body) body.innerHTML = renderAccountActions(s);
    if (s.state === last) return;
    const was = last; last = s.state;
    if (s.state !== 'user') { if (onGate()) route(); return; }
    // E-mail-linket lander på #profil efter sin egen omdirigering, så vent et øjeblik før man går tilbage.
    const target = takeReturn();
    win.setTimeout(() => {
      if (target && win.location.hash !== target) win.location.hash = target;
      else if (onGate() || was === 'loading') route();
    }, 0);
  });
  return {
    blocks(r, arg) { return needsLogin(account.status().state, r, arg); },
    view() {
      remember(win.location.hash || '#home');
      const s = account.status();
      return `<section class="login-gate" data-login-gate aria-labelledby="login-gate-title">
        <div class="login-gate__cast">${renderCast('sneglen', { size: 'md', priority: true })}</div>
        <h1 id="login-gate-title">Gem din fremgang, før du går i gang</h1>
        <p class="login-gate__lead">Log ind, så gemmes dine svar, dine fejl og din bil i din konto. Så fortsætter du på telefon og computer, og intet går tabt.</p>
        <div class="login-gate__actions" data-login-body>${renderAccountActions(s)}</div>
        <button type="button" class="login-gate__guest" data-login-guest>Fortsæt som gæst</button>
        <p class="login-gate__fine">Som gæst gemmes din fremgang kun på denne enhed. Logger du ind, gemmes den på Googles servere i EU. <a href="#home">Tilbage til Lær</a></p>
      </section>`;
    },
    accountActions: () => renderAccountActions(account.status()),
    remember
  };
}
