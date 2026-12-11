// Brud i en lamineret forrude, bygget efter hvordan rigtigt glas knækker: et knust punkt, mange tynde revner ud fra det,
// og korte ringstykker mellem revnerne, så glasset deles i små celler, der bliver større længere ude. Revnerne løber ud fra punktet.

function rand(seed) { // lille seedet tilfældighed, så bruddet kan gentages
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// bygger stregerne: hver har to punkter, en tykkelse og et tidspunkt (0 til 1), hvor revnen når frem
function build(R, rnd) {
  const segs = [], r0 = R * .035, rays = [];
  const n = 18 + Math.floor(rnd() * 9);
  for (let i = 0; i < n; i++) {
    const a = (i + rnd() * .7) / n * Math.PI * 2;
    // de fleste revner stopper inden for nettet; nogle få løber langt ud over skærmen
    const long = rnd() < .22, len = R * (long ? 1.6 + rnd() * 1.4 : .35 + rnd() * .65);
    rays.push({ a, len, pts: walk(a, r0, len, long ? 1.4 : 1) });
  }
  function walk(a, from, len, w) {
    const pts = [[Math.cos(a) * from, Math.sin(a) * from, from]];
    let x = pts[0][0], y = pts[0][1], ang = a, d = from;
    while (d < len) {
      const step = R * (.025 + rnd() * .035);
      ang += (rnd() - .5) * .22; // små knæk, men revnen holder retningen
      const nx = x + Math.cos(ang) * step, ny = y + Math.sin(ang) * step; d += step;
      segs.push({ x1: x, y1: y, x2: nx, y2: ny, w: Math.max(.5, w * (1.5 - d / (R * 1.6))), t: d / (R * 3) });
      x = nx; y = ny; pts.push([x, y, d]);
      if (d > R * .12 && rnd() < .05) fork(x, y, d, ang, w);
    }
    return pts;
  }
  function fork(x, y, d, ang, w) { // en gren der springer ud af en revne
    let a = ang + (rnd() < .5 ? -1 : 1) * (.3 + rnd() * .4), dd = d; const end = d + R * (.08 + rnd() * .3);
    while (dd < end) { const s = R * (.02 + rnd() * .03); a += (rnd() - .5) * .25; const nx = x + Math.cos(a) * s, ny = y + Math.sin(a) * s; dd += s;
      segs.push({ x1: x, y1: y, x2: nx, y2: ny, w: Math.max(.4, w * .7 * (1.4 - dd / (R * 1.6))), t: dd / (R * 3) }); x = nx; y = ny; }
  }
  // ringstykker: korte, næsten lige stykker fra den ene revne til den næste, tættest inde ved midten
  rays.sort((p, q) => p.a - q.a);
  for (let r = r0 * 2.2, k = 0; r < R * .75; r *= 1.32 + rnd() * .25, k++) {
    for (let i = 0; i < rays.length; i++) {
      const A = rays[i], B = rays[(i + 1) % rays.length];
      if (rnd() > .85 - k * .09) continue;
      const pa = at(A.pts, r * (.9 + rnd() * .2)), pb = at(B.pts, r * (.9 + rnd() * .2));
      if (!pa || !pb) continue;
      const mx = (pa[0] + pb[0]) / 2 * (1 + (rnd() - .5) * .06), my = (pa[1] + pb[1]) / 2 * (1 + (rnd() - .5) * .06);
      const tt = r / (R * 3) + .02;
      segs.push({ x1: pa[0], y1: pa[1], x2: mx, y2: my, w: .8, t: tt }, { x1: mx, y1: my, x2: pb[0], y2: pb[1], w: .8, t: tt });
    }
  }
  function at(pts, r) { for (const p of pts) if (p[2] >= r) return p; return null; }
  // det knuste punkt: mange små streger tæt omkring slaget
  for (let i = 0; i < 70; i++) {
    const a = rnd() * Math.PI * 2, d = rnd() * r0 * 1.6, l = r0 * (.2 + rnd() * .5), b = a + (rnd() - .5) * 2;
    const x = Math.cos(a) * d, y = Math.sin(a) * d;
    segs.push({ x1: x, y1: y, x2: x + Math.cos(b) * l, y2: y + Math.sin(b) * l, w: .6, t: 0 });
  }
  return { segs: segs.sort((p, q) => p.t - q.t), r0 };
}

// tegner bruddet på et canvas, der dækker hele skærmen; returnerer en funktion, der viser det op til et tidspunkt (0 til 1)
export function crackCanvas(canvas, cx, cy, R, seed = 7) {
  const dpr = Math.min(devicePixelRatio || 1, 2), W = canvas.clientWidth, H = canvas.clientHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  const g = canvas.getContext('2d'); g.scale(dpr, dpr); g.translate(cx, cy); g.lineCap = 'round';
  const { segs, r0 } = build(R, rand(seed));
  const light = -2.3; // lyset kommer oppe fra venstre; revner på tværs af det glimter mest
  let i = 0, haze = false;
  return t => {
    if (!haze && t > 0) { // glasset omkring slaget bliver mælket af de knuste stumper
      haze = true; const h = g.createRadialGradient(0, 0, 0, 0, 0, r0 * 2.4);
      h.addColorStop(0, 'rgba(255,255,255,.75)'); h.addColorStop(.45, 'rgba(255,255,255,.3)'); h.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = h; g.beginPath(); g.arc(0, 0, r0 * 2.4, 0, Math.PI * 2); g.fill();
    }
    // nye stykker samles i én sti pr. lysstyrke og tykkelse, så samlingerne ikke bliver til perler
    const groups = new Map();
    for (; i < segs.length && segs[i].t <= t; i++) {
      const s = segs[i], ang = Math.atan2(s.y2 - s.y1, s.x2 - s.x1);
      const key = Math.round((.35 + .65 * Math.abs(Math.sin(ang - light))) * 4) + '|' + Math.round(s.w * 4);
      (groups.get(key) || groups.set(key, []).get(key)).push(s);
    }
    for (const [key, list] of groups) {
      const [gl, wq] = key.split('|').map(Number), glint = gl / 4, w = wq / 4;
      // skyggekant under revnen, så den sidder i glasset
      g.strokeStyle = `rgba(31,35,40,${.2 * glint})`; g.lineWidth = w + .8; g.beginPath();
      for (const s of list) { g.moveTo(s.x1 + .6, s.y1 + .8); g.lineTo(s.x2 + .6, s.y2 + .8); } g.stroke();
      g.strokeStyle = `rgba(255,255,255,${.45 + .55 * glint})`; g.lineWidth = w; g.beginPath();
      for (const s of list) { g.moveTo(s.x1, s.y1); g.lineTo(s.x2, s.y2); } g.stroke();
    }
  };
}
