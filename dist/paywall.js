import { createEntitlementClient, loadPremiumConfig, gatesEnabled, contentAccess, createPracticeQuota, createExamQuota } from './entitlements.js';
import { createReferral } from './referral.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
export const IMMEDIATE_ACCESS_TEXT = 'Jeg anmoder om, at leveringen af det digitale indhold begynder straks inden udløbet af fortrydelsesfristen, og jeg anerkender, at jeg mister min fortrydelsesret, når leveringen begynder.';
export const TERMS_TEXT = 'Jeg accepterer handelsbetingelserne.';
export function priceText(amount) {
  return Number.isFinite(amount) && amount > 0 ? new Intl.NumberFormat('da-DK', { style: 'currency', currency: 'DKK', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 }).format(amount) : 'Prisen kommer snart';
}

export function createPaywall({ account, chapters = [], questions = [], fetcher = globalThis.fetch, config: providedConfig, document: doc = globalThis.document, win = globalThis.window, onAccessChange = () => {}, currentExamId = () => '' }) {
  const client = createEntitlementClient({ account, fetcher });
  const quota = createPracticeQuota({ owner: () => client.view().uid || 'device' });
  const exams = createExamQuota({ owner: () => client.view().uid || 'device' });
  const freeExams = () => Number.isSafeInteger(config?.free?.fullExams) && config.free.fullExams > 0 ? config.free.fullExams : 0;
  // Én fuld øvelsesprøve er gratis (Founder-test, 13. nov. 2026). Prøven den lærende startede gratis, må genoptages og gennemgås.
  function examAllowed(id = currentExamId()) { return !gatesEnabled(config) || isPremium() || exams.allows(freeExams(), id); }
  let config = providedConfig || null, configError = '', selected = '30-days', busy = false, returnFocus, pendingRoute = '', closed = false;
  let sheet, message, mode = 'offer', expiryTimer, referral, prefill = '';
  // Koden fra QR-koden i rapporten (?kode=TURBO): kodevinduet åbner med koden udfyldt, også efter et login
  const CODE_KEY = 'tb-kode';
  function readUrlCode() {
    try {
      const url = new URL(win.location.href), raw = (url.searchParams.get('kode') || '').trim();
      if (raw) {
        url.searchParams.delete('kode'); win.history.replaceState(win.history.state, '', url.pathname + url.search + url.hash);
        if (/^[\w-]{1,64}$/.test(raw)) win.sessionStorage.setItem(CODE_KEY, raw);
      }
      return win.sessionStorage.getItem(CODE_KEY) || '';
    } catch { return ''; }
  }

  function isPremium() { return client.view().premium; }
  function chapterNumber(id) {
    const index = chapters.findIndex(chapter => chapter.id === id || chapter.sections?.some(section => section.id === id));
    return index < 0 ? null : index + 1;
  }
  function allowChapter(id) { return contentAccess(config, isPremium(), 'chapter', chapterNumber(id)); }
  function notify(text, isError = false) {
    if (!message) return;
    message.textContent = text;
    message.setAttribute('role', isError ? 'alert' : 'status');
    message.dataset.error = String(isError);
  }
  function loginMarkup(describe = false) {
    const status = account.status(), id = describe ? ' id="tb-pw-description"' : '';
    if (status.state === 'user') return '<p' + id + ' class="pw-fine pw-account">Din adgang gemmes på ' + esc(status.email || 'din konto') + '.</p>';
    if (['off', 'local'].includes(status.state)) return '<p' + id + ' class="pw-fine">Login er ikke åbnet her endnu. Køb og koder kræver en konto.</p>';
    return '<div' + id + ' class="pw-login"><p>Log ind, og så er adgangen med dig på alle dine enheder.</p><button type="button" data-pw="google">Fortsæt med Google</button><button type="button" data-pw="email">Få et login-link på e-mail</button></div>';
  }
  // Betalingssiden sælger kun 7-dages-passet, mens vilkårene er en pilotversion, så arket tilbyder det samme.
  const offeredPlans = () => { const plans = config?.plans || []; return typeof config?.termsVersion === 'string' && config.termsVersion.startsWith('pilot-') ? plans.filter(plan => plan.id === '7-days') : plans; };
  const planDays = plan => plan.duration?.days || (plan.duration?.months || 0) * 30 || (plan.duration?.years || 0) * 365;
  const perDay = plan => { const days = planDays(plan), amount = purchasePrice(plan.amountDkk); return days && Number.isFinite(amount) ? 'Ca. ' + new Intl.NumberFormat('da-DK', { maximumFractionDigits: amount / days >= 10 ? 0 : 2 }).format(amount / days) + ' kr. om dagen' : ''; };
  // Retning B, valgt 24. nov. 2026: en kontakt til længden, derefter én stor gul billet med prisen på det valgte pas.
  const genitive = label => /dage$/.test(label) ? label.replace(/dage$/, 'dages') : /år$/.test(label) ? label.replace(/år$/, 'års') : label;
  function savingText(plan) {
    const week = offeredPlans().find(item => item.id === '7-days');
    if (!week || week === plan) return '';
    const a = purchasePrice(plan.amountDkk) / planDays(plan), b = purchasePrice(week.amountDkk) / planDays(week);
    const pct = Math.floor((1 - a / b) * 100);
    return pct > 0 ? pct + ' % billigere pr. dag end 7 dage' : '';
  }
  function planMarkup() {
    const plans = offeredPlans(), plan = plans.find(item => item.id === selected) || plans[0];
    if (!plan) return '';
    const amount = purchasePrice(plan.amountDkk), saving = savingText(plan);
    const price = Number.isInteger(amount) && amount > 0 ? '<span class="pw-offer-num" data-value="' + amount + '">' + amount + '</span><span class="pw-offer-cur">kr.</span>' : esc(priceText(amount));
    const seg = plans.length > 1 ? '<fieldset class="pw-seg"><legend class="pw-sr">Vælg hvor længe</legend>' + plans.map(item =>
      '<label class="pw-seg-item"><input type="radio" name="premium-plan" value="' + esc(item.id) + '"' + (item.id === plan.id ? ' checked' : '') + '><span>' + esc(item.label) + '</span></label>').join('') + '</fieldset>' : '';
    return seg + '<div class="pw-ticket" aria-live="polite"><div class="pw-ticket-top"><p class="pw-ticket-name">' + esc(genitive(plan.label)) + '<br>fuld adgang</p><p class="pw-ticket-price"><span class="pw-sr">' + esc(priceText(amount)) + '</span><span aria-hidden="true">' + price + '</span></p></div>' +
      (saving ? '<p class="pw-ticket-save">' + esc(saving) + '</p>' : '') +
      '<p class="pw-ticket-meta"><span>' + esc(perDay(plan)) + '</span><span>Engangskøb</span></p></div>';
  }
  function countUp(el, from, ms) {
    if (!el || win.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const end = Number(el.dataset.value), t0 = win.performance.now();
    const tick = now => { const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = String(Math.round(from + (end - from) * e)); if (k < 1) win.requestAnimationFrame(tick); };
    el.textContent = String(from); win.requestAnimationFrame(tick);
  }
  const buyLabel = plan => 'Køb ' + plan.label + ' for ' + priceText(purchasePrice(plan.amountDkk));
  function purchasePrice(amount) {
    const percent = referral?.discountPercent() || 0;
    return Number.isFinite(amount) ? Math.round(amount * 100 * (100 - percent) / 100) / 100 : amount;
  }
  function render() {
    if (!sheet) return;
    if (!offeredPlans().some(item => item.id === selected)) selected = offeredPlans()[0]?.id || selected;
    const plan = offeredPlans().find(item => item.id === selected);
    const available = gatesEnabled(config) && Number.isFinite(plan?.amountDkk) && plan.amountDkk > 0;
    const premium = isPremium();
    const X = '<button type="button" class="pw-x" data-pw="close" aria-label="Luk vinduet"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg></button>';
    const title = premium ? 'Din premiumadgang' : mode === 'code' ? 'Har du en rabatkode?' : 'Få hele TeoriBoost';
    const codeForm = '<form class="pw-code" data-pw-code><label for="tb-pw-code-input">Din kode</label><input id="tb-pw-code-input" name="code" type="text" maxlength="128" autocomplete="off" autocapitalize="characters" spellcheck="false" required autofocus value="' + esc(prefill) + '"><button type="submit" class="pw-cta">Brug kode</button></form>';
    const signedIn = account.status().state === 'user';
    let body;
    if (premium) {
      body = '<p id="tb-pw-description" class="pw-lead">' + (client.view().entitlement.expiresAt ? 'Din adgang gælder til ' + esc(new Date(client.view().entitlement.expiresAt).toLocaleString('da-DK', { dateStyle: 'long', timeStyle: 'short' })) + '.' : 'Din adgang har ingen udløbsdato.') + '</p>' +
        (mode === 'code' ? codeForm : '<button class="pw-cta" type="button" data-pw="close">Tilbage til appen</button>');
    } else if (mode === 'code') {
      body = (signedIn ? '' : loginMarkup(true)) + codeForm + (signedIn ? loginMarkup(true) : '') +
        '<p class="pw-links"><button type="button" class="pw-link" data-pw="open">Se priser</button></p>';
    } else {
      // 24. nov. 2026 ("ikke lækkert nok"): en gul hero med Bobbel parkeret på kanten, appens egne tal og en prisbillet.
      const stats = [[questions.length, 'spørgsmål'], [chapters.length, 'emner']].filter(([n]) => n > 0);
      body = (stats.length ? '<ul class="pw-stats">' + stats.map(([n, label]) => '<li><b>' + esc(n) + '</b><span>' + label + '</span></li>').join('') + '</ul>' : '') +
        '<ul id="tb-pw-description" class="pw-benefits"><li>En forklaring på hver fejl</li><li>Øveprøver som den rigtige</li><li>Hjælp fra Sneglen, når du går i stå</li></ul>' + planMarkup() +
        // BILLING-HOOK: samtykke og kortindtastning hører til vores egen betalingsside.
        '<button class="pw-cta pw-cta-shine" type="button" data-pw="buy">' + (available ? esc(buyLabel(plan)) : 'Gå til betaling') + '</button>' +
        (referral?.discountPercent() ? '<p class="pw-fine">Din vens rabat på ' + esc(referral.discountPercent()) + ' % er med i priserne. Den gælder dit første pas.</p>' : '') +
        '<p class="pw-fine">' + (available ? 'Prisen er med moms, og adgangen fornyes ikke af sig selv. ' : config?.price?.confirmed ? 'Køb er ikke åbnet endnu. ' : 'Priserne er ikke fastlagt endnu. ') + (signedIn ? '' : 'Du logger ind på næste side, før du betaler. ') + '<a href="handelsbetingelser.html" target="_blank" rel="noopener">Handelsbetingelser</a></p>' +
        (signedIn ? loginMarkup() : '') +
        '<p class="pw-links"><button type="button" class="pw-link" data-pw="code">Har du en rabatkode?</button><button type="button" class="pw-link" data-pw="restore">Gendan køb</button></p>';
    }
    const hero = !premium && mode !== 'code';
    sheet.classList.toggle('pw-has-hero', hero);
    sheet.innerHTML = (hero
      ? '<header class="pw-hero"><div class="pw-hero-text"><p class="pw-kicker">Premium</p><h2 id="tb-pw-title">' + esc(title) + '</h2><p class="pw-hero-sub">Øv det hele, indtil du er klar til prøven.</p></div><img class="pw-hero-art" src="assets/approved-cast/bobbel.webp" width="512" height="512" alt="" decoding="async">' + X + '</header><div class="pw-body">'
      : '<div class="pw-body"><header class="pw-head"><h2 id="tb-pw-title">' + esc(title) + '</h2>' + X + '</header>') +
      body + '<p class="tb-pw-message" aria-live="polite" role="status"></p></div>';
    // prisen tæller op én gang, når arket åbner
    if (hero && !sheet.open) countUp(sheet.querySelector('.pw-offer-num'), 0, 700);
    message = sheet.querySelector('.tb-pw-message');
    if (configError) notify(configError, true);
    if (mode === 'code') sheet.querySelector('input[name=code]')?.focus();
  }
  function close() {
    sheet?.close();
    if (returnFocus?.isConnected) returnFocus.focus();
  }
  function open(nextMode = 'offer', target = '') {
    mode = nextMode; pendingRoute = target || pendingRoute;
    const wasOpen = sheet.open;
    if (!wasOpen) returnFocus = doc.activeElement;
    // Never stack two blocking modal dialogs.
    doc.querySelector('#modal[open]')?.close();
    render();
    // arket selv får fokus, så luk-knappen ikke lyser med en fokusring i det øjeblik den åbner
    if (!wasOpen) { sheet.showModal(); if (nextMode !== 'code') sheet.focus(); }
    else if (nextMode === 'offer') sheet.querySelector('.pw-plan input:checked')?.focus();
  }
  function requireAccess(kind, value, target = '') {
    if (contentAccess(config, isPremium(), kind, value)) return true;
    open('offer', target); return false;
  }
  function allowRoute(route, arg) {
    // Konfigurationen indlæses før første rute. En defekt konfiguration låser aldrig indhold op.
    if (!config) { open(); return false; }
    if (!gatesEnabled(config) || isPremium()) return true;
    if (['chapter', 'lesson', 'learn', 'journey'].includes(route)) {
      if (allowChapter(arg)) return true;
      open('offer', win.location.hash); return false;
    }
    if (route === 'garage' || route === 'garage-zone') return requireAccess('chapter', 1, win.location.hash);
    if (route === 'exam' && examAllowed()) return true;
    if (route === 'exam-result' && exams.used() > 0) return true;
    if (['theory', 'exam', 'exam-result', 'trafiklab', 'order', 'drive'].includes(route)) return requireAccess('premium', null, win.location.hash);
    if (route === 'judge') return requireAccess('game', 1, win.location.hash);
    if (['mission', 'review'].includes(route) && !quota.allows(config.free.practiceQuestionsPerDay, 'new')) {
      open('offer', win.location.hash); return false;
    }
    return true;
  }
  function requireExam(id) {
    if (!config) { open(); return false; }
    if (examAllowed(id)) return true;
    open('offer', win.location.hash); return false;
  }
  function recordExam(id) { if (gatesEnabled(config) && !isPremium()) exams.record(id); }
  function practiceAllowed(attempt) {
    if (!gatesEnabled(config) || isPremium() || quota.allows(config.free.practiceQuestionsPerDay, attempt)) return true;
    open(); return false;
  }
  function recordPractice(attempt) {
    if (gatesEnabled(config) && !isPremium()) quota.record(attempt);
  }
  function settingsMarkup() {
    return '<section class="tb-premium-settings" data-premium-settings aria-label="Premium"><h3>Din adgang</h3><p>' + (isPremium() ? 'Premium er aktiv på din konto.' : 'Se din adgang, eller brug en kode.') + '</p><button type="button" data-pw="open">Se premium</button><button type="button" data-pw="code">Har du en kode?</button><button type="button" data-pw="restore">Gendan køb</button></section>' + (referral?.markup() || '');
  }
  function decorate() {
    const host = doc.querySelector('.profile');
    if (host && !host.querySelector('.tb-premium-settings')) host.insertAdjacentHTML('beforeend', settingsMarkup());
    referral?.decorate();
  }
  async function chatHeaders() {
    const token = await account.idToken?.();
    return token ? { Authorization: 'Bearer ' + token } : {};
  }
  async function action(fn, success) {
    if (busy) return;
    busy = true; sheet?.setAttribute('aria-busy', 'true');
    sheet?.querySelectorAll('button,input').forEach(node => node.disabled = true);
    try {
      const result = await fn();
      render(); notify(typeof success === 'function' ? success(result) : success || 'Din premiumadgang er klar.');
      if (isPremium()) {
        decorate(); onAccessChange();
        if (pendingRoute) { const target = pendingRoute; pendingRoute = ''; win.location.hash = target; }
      }
    } catch (error) { render(); notify(error.message, true); }
    finally { busy = false; sheet?.removeAttribute('aria-busy'); }
  }
  async function click(event) {
    const target = event.target.closest('[data-pw]');
    if (!target) return;
    event.preventDefault();
    switch (target.dataset.pw) {
      case 'close': close(); break;
      case 'open': open(); break;
      case 'code': open('code'); break;
      case 'profile': close(); win.location.hash = 'profil'; break;
      case 'google': await action(() => account.signInGoogle(), 'Du er logget ind. Tjek, at det er den rigtige konto.'); break;
      case 'email': close(); account.setUi('email'); win.location.hash = 'profil'; break;
      case 'restore':
        if (!sheet.open) open();
        await action(() => client.restore(), 'Vi har tjekket dine køb. ' + (isPremium() ? 'Premium er aktiv.' : 'Du har ingen aktiv adgang endnu.')); break;
      case 'buy': {
        const url = new URL('betaling.html', win.location.href);
        url.searchParams.set('plan', selected);
        win.location.assign(url.href);
        break;
      }
    }
  }
  const unsubscribe = client.subscribe(() => {
    clearTimeout(expiryTimer);
    const expiresAt = client.view().entitlement.expiresAt;
    if (expiresAt && isPremium()) expiryTimer = setTimeout(() => { void client.refresh(); onAccessChange(); }, Math.min(2147483647, Math.max(0, Date.parse(expiresAt) - Date.now() + 50)));
    if (sheet?.open && !busy) render();
    doc.querySelectorAll('[data-premium-settings]').forEach(node => {
      node.parentElement?.querySelectorAll('[data-referral-card]').forEach(card => card.remove());
      node.outerHTML = settingsMarkup();
    });
  });
  const visibility = () => { if (!doc.hidden) void client.refresh(); };
  const ready = (async () => {
    if (!config) {
      try { config = await loadPremiumConfig(fetcher); }
      catch (error) { configError = error.message; }
    }
    if (closed) return;
    referral = createReferral({ account, config, questions, firstSectionId: chapters[0]?.sections?.[0]?.id, firstSectionTitle: chapters[0]?.sections?.[0]?.title, fetcher, doc, win,
      onLogin: () => { close(); win.location.hash = 'profil'; },
      onOpenLesson: sectionId => { close(); doc.querySelector('#modal[open]')?.close(); win.location.hash = 'journey:' + sectionId; },
      onChange: () => { if (sheet?.open && !busy) render(); doc.dispatchEvent(new CustomEvent('teoriboost:referral-change')); } });
    sheet = doc.createElement('dialog');
    sheet.className = 'tb-paywall'; sheet.id = 'tb-paywall'; sheet.tabIndex = -1;
    sheet.setAttribute('aria-labelledby', 'tb-pw-title');
    sheet.setAttribute('aria-describedby', 'tb-pw-description');
    doc.body.append(sheet);
    sheet.addEventListener('cancel', event => { event.preventDefault(); close(); });
    const outside = event => { const r = sheet.getBoundingClientRect(); return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom; };
    let pressedBackdrop = false;
    sheet.addEventListener('pointerdown', event => { pressedBackdrop = outside(event); });
    sheet.addEventListener('click', event => { if (pressedBackdrop && outside(event)) close(); pressedBackdrop = false; });
    sheet.addEventListener('change', event => {
      if (event.target.name !== 'premium-plan') return;
      // billetten følger kontakten: byg arket om, behold fokus på kontakten, og rul prisen fra den gamle til den nye
      const from = Number(sheet.querySelector('.pw-offer-num')?.textContent) || 0;
      selected = event.target.value;
      render();
      sheet.querySelector('input[name=premium-plan]:checked')?.focus();
      countUp(sheet.querySelector('.pw-offer-num'), from, 380);
    });
    sheet.addEventListener('submit', event => {
      if (!event.target.matches('[data-pw-code]')) return;
      event.preventDefault();
      const code = event.target.elements.code.value;
      void action(async () => {
        const result = await client.redeem(code);
        prefill = ''; try { win.sessionStorage.removeItem(CODE_KEY); } catch {}
        if (result.referral) await referral.refresh();
        return result;
      }, result => result.referral ? 'Din vens kode er gemt. Se Inviter en ven for rabat og velkomstbelønning.' : 'Koden er aktiveret. Du har nu fuld premiumadgang på din konto.');
    });
    doc.addEventListener('click', click);
    doc.addEventListener('visibilitychange', visibility);
    await client.refresh();
    // Return-URL'en er kun en udløser for opdatering. Den kan ikke oprette adgang.
    const result = new URL(win.location.href).searchParams.get('billing');
    if (result) { open(); notify(result === 'cancelled' ? 'Købet blev afbrudt. Der er ikke trukket penge.' : 'Vi tjekker din betaling. Tryk på Gendan køb, hvis adgangen ikke er klar endnu.'); }
    else if ((prefill = readUrlCode()) && !isPremium()) open('code');
  })();
  return {
    ready, client, open, close, allowRoute, requireAccess, requireExam, recordExam, practiceAllowed, recordPractice, settingsMarkup, decorate, chatHeaders,
    config: () => config,
    recordReferralAssessment: (question, answers) => referral?.recordAssessment(question, answers),
    completeReferralLesson: (evidence, session) => referral?.completeLesson(evidence, session),
    referralGarage: garage => ({ ...garage, referralBonus: referral?.boosterTotal() || 0 }),
    dispose() { closed = true; clearTimeout(expiryTimer); unsubscribe(); client.dispose(); referral?.dispose(); sheet?.remove(); doc.removeEventListener('click', click); doc.removeEventListener('visibilitychange', visibility); }
  };
}
