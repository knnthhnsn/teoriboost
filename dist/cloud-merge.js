// Sammenfletning af en elevs fremskridt fra to steder (denne enhed og deres konto) uden at miste noget.
// Lærings-profilen har sin egen sammenfletning i app.js (mergeState); disse dækker de mindre lagre.

const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const union = (a, b) => [...new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])])];

/** Intro: en færdig intro vinder over en uafsluttet; ellers vinder denne enheds valg. */
export function mergeIntro(remote, local) {
  const r = obj(remote), l = obj(local);
  if (r.done && !l.done) return { ...l, ...r };
  return { ...r, ...l };
}

/** Min bil: behold hver del der nogensinde er købt og det højeste forbrug; udseendet kommer fra den garage der sidst er brugt. */
export function mergeGarage(remote, local) {
  const r = obj(remote), l = obj(local);
  const used = g => (Number(g.spent) || 0) > 0 || (Array.isArray(g.owned) && g.owned.length > 0);
  const look = used(l) || !used(r) ? l : r;
  return {
    ...r, ...l,
    spent: Math.max(Number(r.spent) || 0, Number(l.spent) || 0),
    earnedSeen: Math.max(Number(r.earnedSeen) || 0, Number(l.earnedSeen) || 0),
    bonus: Math.max(Number(r.bonus) || 0, Number(l.bonus) || 0),
    ...(Number.isFinite(r.boostBase) || Number.isFinite(l.boostBase) ? { boostBase: Math.max(Number(r.boostBase) || 0, Number(l.boostBase) || 0) } : {}),
    owned: union(r.owned, l.owned),
    bases: union(r.bases, l.bases),
    active: look.active ?? r.active ?? l.active,
    equipped: obj(look.equipped),
    style: obj(look.style),
  };
}

/** Sorteringsøvelser: gjort et sted tæller som gjort; behold det seneste tidspunkt. */
export function mergeOrder(remote, local) {
  const r = obj(remote), l = obj(local), out = {};
  for (const id of new Set([...Object.keys(r), ...Object.keys(l)])) {
    const a = obj(r[id]), b = obj(l[id]);
    out[id] = { done: !!(a.done || b.done), at: Math.max(Number(a.at) || 0, Number(b.at) || 0) };
  }
  return out;
}

export const SYNC_KEYS = ['learning', 'intro', 'mybil', 'order'];
const LIMITS = { learning: 700000, intro: 20000, mybil: 50000, order: 20000 }; // same as firebase/firestore.rules

/** Værdier -> dokumentets strengfelter i Firestore (JSON bevarer indlejrede arrays, som Firestore ikke kan gemme). */
export function packProgress(values) {
  const out = {};
  for (const k of SYNC_KEYS) {
    if (values?.[k] == null) continue;
    const s = JSON.stringify(values[k]);
    if (s.length <= LIMITS[k]) out[k] = s;
  }
  return out;
}
export function unpackProgress(data) {
  const out = {};
  for (const k of SYNC_KEYS) {
    if (typeof data?.[k] !== 'string') continue;
    try { out[k] = JSON.parse(data[k]); } catch { /* et ødelagt felt springes over, resten synkroniseres */ }
  }
  return out;
}
