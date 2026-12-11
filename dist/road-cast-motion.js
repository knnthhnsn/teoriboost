// Den godkendte registrerede Sneglen: billedet forbliver synligt, mens det kompakte rig
// indlæses, hvis det fejler, og når bevægelse er slået fra.
import { loadRiveRuntime, loadRiveFile } from './rive-fx.js';

export function mountRoadCast(host) {
  const learn = host?.querySelector('.learn');
  const panel = learn?.querySelector('.learn-path-wrap');
  if (!learn || !panel) return { dispose() {} };
  learn.querySelector('.learn-guide')?.remove();
  const pose = document.createElement('span');
  pose.className = 'learn-guide-figure';
  pose.setAttribute('aria-hidden', 'true');
  pose.innerHTML = '<img src="assets/rive/registered-guide-web.webp" alt="" decoding="async">';
  learn.append(pose);
  pose.addEventListener('click', () => { if (innerWidth < 1100) location.hash = '#chat'; });
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => media.matches || document.body.classList.contains('no-motion');
  let instance = null, visible = false, loading = false, disposed = false, generation = 0, touchTarget = null, navigationTimer = 0;

  function layout() {
    if (disposed || !panel.isConnected) return;
    const p = panel.getBoundingClientRect(), root = learn.getBoundingClientRect();
    const desktop = innerWidth >= 1100;
    const width = desktop ? Math.min(274, p.width * .38) : Math.min(190, Math.max(130, innerWidth * .44));
    const height = width * 1118 / 1407;
    let x, y;
    if (desktop) {
      pose.style.transform = ''; pose.style.clipPath = '';
      x = p.right - root.left - 10 - width * 72 / 1407;
      y = p.top - root.top + p.height * .5 - height * .5;
    } else {
      // Telefon: sin egen komposition. Sneglen hælder mod vejpanelets højre kant i højde med den lærendes
      // næste trin (beskåret af kanten, spejlvendt så den kigger mod vejen, som i den godkendte layout) og dækker aldrig
      // vejen eller den lodrette titel.
      const title = panel.querySelector('.learn-poster-word'), t = title?.getBoundingClientRect();
      const node = panel.querySelector('.pn--next') || panel.querySelector('.pn');
      const edge = p.right - root.left, bleed = width * .36;
      x = edge - width + bleed;
      pose.style.transform = 'scaleX(-1)';
      const centre = node ? node.getBoundingClientRect().top + node.getBoundingClientRect().height * .5 : p.top + p.height * .3;
      y = centre - height * .55 - root.top;
      if (t) y = Math.max(y, t.bottom - root.top + 10);
      const over = Math.max(0, x + width - edge);
      pose.style.clipPath = `polygon(${over}px 0, 100% 0, 100% 100%, ${over}px 100%)`; // spejlvendt, så figurens lokale venstre er den visuelle højre
    }
    pose.style.width = width + 'px'; pose.style.left = x + 'px'; pose.style.top = y + 'px';
    pose.style.pointerEvents = desktop ? 'none' : 'auto'; pose.style.cursor = desktop ? '' : 'pointer';
    if (!pose.style.transition && !still()) requestAnimationFrame(() => { pose.style.transition = 'left .55s cubic-bezier(.2,.8,.2,1), top .55s cubic-bezier(.2,.8,.2,1)'; });
  }
  function fit() {
    if (!instance) return;
    const canvas = instance.canvas, dpr = Math.min(2, devicePixelRatio || 1);
    if (!pose.clientWidth || !pose.clientHeight) return;
    canvas.width = Math.round(pose.clientWidth * dpr); canvas.height = Math.round(pose.clientHeight * dpr);
    instance.resizeToCanvas();
  }
  function clear() {
    generation++; loading = false;
    instance?.cleanup(); instance = null;
    pose.querySelector('canvas')?.remove(); pose.classList.remove('is-live');
  }
  async function start() {
    if (disposed || still() || loading || instance || !visible || document.hidden) return;
    loading = true; const token = ++generation;
    try {
      const r = await loadRiveRuntime();
      if (disposed || token !== generation || still() || !visible || document.hidden) { if (token === generation) loading = false; return; }
      const bytes = await loadRiveFile('registered-guide-compact.riv');
      if (disposed || token !== generation || still() || !visible || document.hidden) { if (token === generation) loading = false; return; }
      const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); pose.append(canvas);
      const created = new r.Rive({
        buffer: bytes.slice(0), canvas, artboard: 'RegisteredGuide', autoplay: false,
        layout: new r.Layout({fit:r.Fit.Contain, alignment:r.Alignment.Center}),
        onLoad() {
          if (disposed || token !== generation || still()) { created.cleanup(); canvas.remove(); return; }
          fit(); created.play('Guide'); pose.classList.add('is-live'); loading = false;
          created.on('statechange', event => pose.dispatchEvent(new CustomEvent('guide-statechange', {detail:event.data})));
          pose.dispatchEvent(new CustomEvent('guide-ready', {detail:created}));
          installEyes(created);
          if (!visible || document.hidden) created.pause();
        },
        onLoadError() {
          if (token === generation) { loading = false; instance = null; pose.classList.remove('is-live'); }
          created.cleanup(); canvas.remove();
        }
      });
      instance = created;
    } catch (error) {
      if (token === generation) loading = false;
      if (!disposed) console.warn('Sneglen fallback:', error?.message || error);
    }
  }
  const intersection = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
    if (!visible) instance?.pause();
    else if (instance && !document.hidden && !still()) instance.play('Guide');
    else void start();
  });
  intersection.observe(pose);
  const resize = new ResizeObserver(() => { layout(); fit(); });
  resize.observe(panel); resize.observe(pose);
  /* Riggen flytter kun pupillerne 3-5 artboard-px (en fjerdedel af en skærm-px), så øjnene så frosne ud.
     Blikmålet styrer nu pupilknuderne direkte, lige før hver tegning, med en meget længere bevægelse. */
  /* 28. nov. 2026: hvert øje sigter fra sit eget midtpunkt (øjnene sidder nederst til højre i figuren, ikke midt i den),
     udslaget er rundt i stedet for firkantet, så pupillen ikke skyder ud i hjørnerne, og bevægelsen er blødere. */
  const EYE_TRAVEL = 30, EYE_REACH = 260, EYES = [[.82, .655], [.894, .83]], looks = EYES.map(() => ({tx:0, ty:0, x:0, y:0}));
  function installEyes(rive) {
    const board = rive.artboard;
    if (!board || board.__eyesInstalled) return;
    board.__eyesInstalled = true;
    const draw = board.draw.bind(board);
    const nodes = ['upperPupilX', 'lowerPupilX'].map(name => board.node(name)), nodesY = ['upperPupilY', 'lowerPupilY'].map(name => board.node(name));
    board.draw = renderer => {
      looks.forEach((look, i) => {
        look.x += (look.tx - look.x) * 0.16; look.y += (look.ty - look.y) * 0.16;
        if (nodes[i]) nodes[i].x = look.x * EYE_TRAVEL;
        if (nodesY[i]) nodesY[i].y = look.y * EYE_TRAVEL;
      });
      return draw(renderer);
    };
  }
  const onPointer = event => {
    if (event.pointerType !== 'mouse' || !instance || !visible || still()) return;
    const r = pose.getBoundingClientRect(), flip = innerWidth < 1100 ? -1 : 1;
    const inputs = instance.stateMachineInputs('Guide') || [];
    const x = inputs.find(input => input.name === 'lookX'), y = inputs.find(input => input.name === 'lookY');
    if (x) x.value = Math.max(-1, Math.min(1, (event.clientX - r.left - r.width / 2) / 200)) * flip;
    if (y) y.value = Math.max(-1, Math.min(1, (event.clientY - r.top - r.height / 2) / 200));
    EYES.forEach(([fx, fy], i) => {
      const ex = flip < 0 ? r.right - r.width * fx : r.left + r.width * fx, ey = r.top + r.height * fy;
      const dx = event.clientX - ex, dy = event.clientY - ey, dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, dist / EYE_REACH); // nær øjet kigger pupillen kun lidt; længere væk helt ud til kanten
      looks[i].tx = dx / dist * reach * flip; looks[i].ty = dy / dist * reach;
    });
  };
  const onLesson = event => {
    const link = event.target.closest('.pn-btn');
    if (event.pointerType !== 'touch') touchTarget = null;
    if (!link || !instance || !visible || still()) return;
    if (event.pointerType === 'touch') {
      touchTarget = {link, until:performance.now() + 1500};
      if (navigationTimer) return;
    }
    instance.stateMachineInputs('Guide')?.find(input => input.name === 'react')?.fire();
  };
  // Giv en touch-reaktion et øjeblik til at blive tegnet, før der navigeres. Mus,
  // tastatur, modificerede klik, slået fra bevægelse og fallback forbliver native.
  const onLessonClick = event => {
    const link = event.target.closest('.pn-btn');
    if (!touchTarget || touchTarget.link !== link || performance.now() > touchTarget.until || event.detail === 0 || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented || still()) return;
    const href = link.getAttribute('href'); touchTarget = null;
    if (!href?.startsWith('#')) return;
    event.preventDefault();
    if (!navigationTimer) navigationTimer = setTimeout(() => { navigationTimer = 0; if (!disposed && link.isConnected) location.hash = href; }, 180);
  };
  const onCancel = () => { touchTarget = null; };
  const onVisibility = () => { if (document.hidden) instance?.pause(); else if (visible && !still()) { if (instance) instance.play('Guide'); else void start(); } };
  const onMedia = () => { if (still()) clear(); else void start(); };
  window.addEventListener('resize', layout);
  document.addEventListener('pointermove', onPointer);
  document.addEventListener('visibilitychange', onVisibility);
  learn.addEventListener('pointerdown', onLesson);
  learn.addEventListener('pointercancel', onCancel);
  learn.addEventListener('click', onLessonClick);
  media.addEventListener('change', onMedia);
  document.fonts?.ready.then(layout); pose.querySelector('img').addEventListener('load', layout); layout();
  return { dispose() {
    disposed = true; clearTimeout(navigationTimer); clear(); intersection.disconnect(); resize.disconnect();
    window.removeEventListener('resize', layout); document.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility); learn.removeEventListener('pointerdown', onLesson);
    learn.removeEventListener('pointercancel', onCancel); learn.removeEventListener('click', onLessonClick);
    media.removeEventListener('change', onMedia); pose.remove();
  } };
}
