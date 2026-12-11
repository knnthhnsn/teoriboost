// Holder øvelsen fra at blive genkendelse: lærende i målgruppen huskede billedet og
// placeringen af hvert svar i stedet for reglen. Så næste spørgsmål fra en regel er det, der længst er set
// siden, og de fire udsagn skifter rækkefølge, hver gang ét vises.
// "Set" har sin egen nøgle, fordi restoreState fjerner ukendte felter fra læreprofilen.
export const SEEN_KEY = 'teoriboost.seen.v1';
const defaultStorage = () => { try { return globalThis.localStorage; } catch { return null; } };

export function readSeen(storage = defaultStorage()) {
  try {
    const parsed = JSON.parse(storage.getItem(SEEN_KEY) || 'null');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch { return {}; }
}

export function markSeen(ids, { storage = defaultStorage(), now = Date.now() } = {}) {
  try {
    const seen = readSeen(storage);
    for (const id of [].concat(ids)) seen[id] = now;
    storage.setItem(SEEN_KEY, JSON.stringify(seen));
  } catch { /* spørgsmålet virker stadig, når browseren nægter at gemme dette */ }
}

// Spørgsmålet der er set for længst siden. Dem der aldrig er set, kommer først, og ved lighed er rækkefølgen tilfældig.
export function pickFresh(candidates, seen = {}, random = Math.random) {
  let oldest = Infinity, best = [];
  for (const question of candidates) {
    const at = Number(seen[question.id]) || 0;
    if (at < oldest) { oldest = at; best = [question]; }
    else if (at === oldest) best.push(question);
  }
  return best.length ? best[Math.floor(random() * best.length)] : null;
}

// Rækkefølgen de fire udsagn vises i. Samme seed giver altid samme rækkefølge, så en ny tegning eller en genoptaget prøve
// beholder sine rækker på plads. Svarene gemmes under udsagnets eget indeks.
export function statementOrder(seed) {
  let hash = 2166136261;
  for (const char of String(seed)) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  const next = () => {
    hash = Math.imul(hash ^ (hash >>> 15), 2246822519);
    hash = Math.imul(hash ^ (hash >>> 13), 3266489917);
    hash ^= hash >>> 16;
    return (hash >>> 0) / 4294967296;
  };
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return order;
}
