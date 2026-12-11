// Login (Firebase Auth) og synkronisering af fremskridt med Firestore (EU).
// Gæster bliver på enheden uden at oprette en konto. Login med Google
// eller et e-mail-link flettes enhedens fremskridt ind i kontoen, og de holdes synkroniseret fra da af.
// Gæstesessionen har aldrig skydata, så "opgradering" er en sammenfletning og ikke en kontokobling. Det
// virker også når Google-kontoen allerede findes, og et mislykket link kan ikke bruge op et engangs-e-maillink.
import { packProgress, unpackProgress } from './cloud-merge.js';
import { clearAiUsageForAccount } from './ai-usage.js';

export const SDK_URL = 'https://www.gstatic.com/firebasejs/12.18.0/';
const EMAIL_KEY = 'teoriboost.emailForSignIn';
const PUSH_EVERY = 20000, PULL_AFTER = 60000;

const loadFirebase = () => Promise.all(['app', 'auth', 'firestore'].map(m => import(`${SDK_URL}firebase-${m}.js`)))
  .then(mods => Object.assign({}, ...mods));

const MESSAGES = {
  'auth/popup-blocked': 'Din browser blokerede login-vinduet. Tillad pop op-vinduer for TeoriBoost, og prøv igen.',
  'auth/network-request-failed': 'Vi kunne ikke logge ind lige nu. Tjek din forbindelse, og prøv igen.',
  'auth/invalid-email': 'Tjek e-mailadressen. Den ser ikke rigtig ud.',
  'auth/missing-email': 'Skriv din e-mailadresse.',
  'auth/invalid-action-code': 'Login-linket er udløbet eller allerede brugt. Bed om et nyt.',
  'auth/expired-action-code': 'Login-linket er udløbet. Bed om et nyt.',
  'auth/requires-recent-login': 'Log ud og ind igen, før du sletter kontoen. Det er for din sikkerheds skyld.',
  'auth/quota-exceeded': 'Vi kan ikke sende flere login-links i dag. Brug Google, eller prøv igen i morgen.',
  'auth/too-many-requests': 'For mange forsøg lige nu. Vent lidt, og prøv igen.',
  'auth/unauthorized-domain': 'Login er ikke slået til for denne adresse endnu.',
  'auth/unauthorized-continue-uri': 'Login er ikke slået til for denne adresse endnu.',
  'auth/operation-not-allowed': 'Den login-metode er ikke slået til endnu.',
};
const CANCELLED = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/user-cancelled'];
export const friendly = e => MESSAGES[e?.code] || 'Vi kunne ikke gennemføre det lige nu. Prøv igen om lidt.';

/**
 * adaptere: read() -> { learning, intro, mybil, order }; merge(remote) fletter kontoens kopi ind på
 * denne enhed; clear() fjerner elevens data fra enheden (log ud, slet konto).
 */
export function createAccount({ config, adapters, load = loadFirebase, storage = globalThis.localStorage, win = globalThis.window, now = () => Date.now() }) {
  let fb, auth, db, uid = null, timer = 0, lastSent = '', lastPull = 0, paused = false, pendingHref = '';
  let status = { state: config ? 'loading' : 'off', email: null, provider: null, syncedAt: null, syncing: false, busy: false, error: null, ui: '', sentTo: null };
  const subs = new Set();
  const set = patch => { status = { ...status, ...patch }; subs.forEach(f => f(status)); };
  const userDoc = id => fb.doc(db, 'users', id);

  /* sync */
  async function pull() {
    const snap = await fb.getDoc(userDoc(uid)); lastPull = now();
    if (snap.exists()) adapters.merge(unpackProgress(snap.data()));
  }
  async function push(force = false) {
    if (!uid || paused) return;
    const packed = packProgress(adapters.read()), sig = JSON.stringify(packed);
    if (!force && sig === lastSent) return; // Intet nyt siden sidste gem
    set({ syncing: true });
    try { await fb.setDoc(userDoc(uid), { ...packed, v: 1, updatedAt: fb.serverTimestamp() }); lastSent = sig; set({ syncing: false, syncedAt: now(), error: null }); }
    catch { set({ syncing: false, error: 'Vi kunne ikke gemme i din konto lige nu. Vi prøver igen af os selv.' }); }
  }
  async function startSync() {
    paused = false; set({ syncing: true });
    try { await pull(); await push(true); }
    catch { set({ syncing: false, error: 'Vi kunne ikke hente din fremgang lige nu. Vi prøver igen af os selv.' }); }
    clearInterval(timer); timer = setInterval(() => void push(), PUSH_EVERY);
    timer?.unref?.(); // (Node, i tests) gem-timeren må ikke holde processen i live
  }
  function stopSync() { clearInterval(timer); timer = 0; uid = null; lastSent = ''; }
  function onVisibility() {
    if (!uid) return;
    if (win.document.visibilityState === 'hidden') void push();
    else if (now() - lastPull > PULL_AFTER) pull().then(() => push()).catch(() => {});
  }

  /* session */
  function handle(user) {
    if (!user) { stopSync(); set({ state: 'anon', email: null, provider: null }); return; }
    if (user.isAnonymous) { stopSync(); set({ state: 'anon', email: null, provider: null }); return; }
    const provider = user.providerData?.some(p => p.providerId === 'google.com') ? 'Google' : 'e-mail';
    set({ state: 'user', email: user.email, provider, ui: '', busy: false, error: null, sentTo: null });
    if (uid !== user.uid) { uid = user.uid; void startSync(); }
  }
  /** Logger ind på en rigtig konto og fjerner den anonyme session, den erstatter. */
  async function replaceAnonymous(signIn) {
    const prev = auth.currentUser?.isAnonymous ? auth.currentUser : null;
    await signIn();
    handle(auth.currentUser);
    if (prev && prev.uid !== auth.currentUser?.uid) {
      // SDK'ens deleteUser ville logge den aktuelle bruger ud.
      try {
        const idToken = await prev.getIdToken();
        await win.fetch(`https://identitytoolkit.googleapis.com/v1/accounts:delete?key=${config.apiKey}`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken })
        });
      } catch {} // oprydning er best effort og må ikke forstyrre login
    }
  }
  async function finishEmailLink(email) {
    await replaceAnonymous(() => fb.signInWithEmailLink(auth, email, pendingHref));
    storage.removeItem(EMAIL_KEY); pendingHref = '';
    win.history.replaceState(null, '', win.location.pathname); // fjern engangskoden fra adressen
    win.location.hash = 'profil';
  }

  async function init() {
    if (!config) return;
    try {
      fb = await load();
      const app = fb.initializeApp(config);
      auth = fb.getAuth(app); auth.languageCode = 'da';
      db = fb.getFirestore(app);
      win.document.addEventListener('visibilitychange', onVisibility);
      if (fb.isSignInWithEmailLink(auth, win.location.href)) {
        pendingHref = win.location.href;
        await auth.authStateReady();
        const email = storage.getItem(EMAIL_KEY);
        if (email) await finishEmailLink(email).catch(e => set({ error: friendly(e) }));
        else { set({ ui: 'finish' }); win.location.hash = 'profil'; } // åbnet på en anden enhed: bed om adressen
      }
      fb.onAuthStateChanged(auth, handle);
    } catch (e) {
      set({ state: 'local' }); console.warn('account: Firebase could not load', e?.message);
    }
  }

  /* actions */
  async function signInGoogle() {
    if (!auth) return; set({ error: null });
    try { await replaceAnonymous(() => fb.signInWithPopup(auth, new fb.GoogleAuthProvider())); }
    catch (e) { console.warn('account: Google sign-in ended:', e?.code || e?.message); if (!CANCELLED.includes(e?.code)) set({ error: friendly(e) }); }
  }
  async function sendEmailLink(email) {
    if (!auth) return; email = String(email || '').trim(); set({ error: null, busy: true });
    try {
      await fb.sendSignInLinkToEmail(auth, email, { url: `${win.location.origin}${win.location.pathname}?konto=link`, handleCodeInApp: true });
      storage.setItem(EMAIL_KEY, email); set({ ui: 'sent', sentTo: email, busy: false });
    } catch (e) { set({ error: friendly(e), busy: false }); }
  }
  async function confirmEmail(email) {
    if (!auth || !pendingHref) return; set({ error: null, busy: true });
    try { await finishEmailLink(String(email || '').trim()); } catch (e) { set({ error: friendly(e), busy: false }); }
  }
  async function signOutUser() {
    if (!auth) return; set({ busy: true });
    await push(true).catch(() => {});
    stopSync(); await fb.signOut(auth);
    adapters.clear(); win.location.reload();
  }
  async function deleteAccount() {
    const user = auth?.currentUser; if (!user || user.isAnonymous) return;
    set({ busy: true, error: null }); paused = true; clearInterval(timer);
    let cleanupToken;
    try {
      await adapters.beforeDelete?.(); // f.eks. forlad holdet, så intet af eleven bliver liggende der
      try { cleanupToken = await user.getIdToken(); } catch { /* Tillad at Firebase-kontoen slettes. */ }
      await fb.deleteDoc(userDoc(user.uid));
      await fb.deleteUser(user);
    } catch (e) {
      set({ busy: false, ui: '', error: friendly(e) });
      return; // synkronisering er sat på pause, så dokumentet ikke skrives igen
    }
    clearAiUsageForAccount(user.uid, storage);
    adapters.clear();
    // BILLING HOOK: brug kun token i hukommelsen, når Firebase har bekræftet sletningen.
    for (let attempt = 0; cleanupToken && attempt < 2; attempt++) {
      try {
        const response = await win.fetch('/api/billing/account-cleanup', {
          method: 'POST',
          credentials: 'omit',
          headers: { Authorization: 'Bearer ' + cleanupToken },
          signal: AbortSignal.timeout(4000),
        });
        if (response.ok) { win.location.reload(); return; }
        if (response.status < 500 && response.status !== 409) break;
      } catch { /* Prøv igen ved en midlertidig fejl med samme token. */ }
    }
    set({ busy: false, ui: '', error: 'Kontoen er slettet. Vi kunne ikke bekræfte, at Sneglen-kvoten blev ryddet. Kontakt TeoriBoost, hvis du vil have det undersøgt.' });
  }

  return {
    init, signInGoogle, sendEmailLink, confirmEmail, signOutUser, deleteAccount,
    status: () => status,
    identity: () => auth?.currentUser ? {uid:auth.currentUser.uid,isAnonymous:auth.currentUser.isAnonymous===true} : null,
    // BILLING HOOK: Den eksisterende session-token identificerer også gratis, anonym AI-brug.
    idToken: async () => { if(!auth)return null; await auth.authStateReady(); return auth.currentUser?.getIdToken() || null; },
    setUi: ui => set({ ui, error: null }),
    subscribe: fn => { subs.add(fn); return () => subs.delete(fn); },
    syncNow: () => push(),
    /** Firestore til andre funktioner (holdkapløbet), kun mens der er logget ind på en rigtig konto. */
    firestore: async () => { const u = auth?.currentUser; return u && !u.isAnonymous ? { fb, db, uid: u.uid } : null; },
  };
}
