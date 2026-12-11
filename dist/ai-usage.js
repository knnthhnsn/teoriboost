// Lokalt forbrug er også reserveplanen, når den delte kvotetjeneste ikke svarer.
// Det er lagring på enheden, ikke en kvote, der tåler svindel eller går på tværs af enheder. Servermetadata,
// hvis de findes, erstatter den lokale tælling. Der gemmes hverken beskeder eller fingeraftryk her.
import { AI_CONFIG, aiDayKey, aiQuestionLimit, aiResetAt } from './ai-config.js';

const DEVICE_KEY = 'teoriboost.aiDevice.v1';
const USAGE_PREFIX = 'teoriboost.aiUsage.v1.';
const accountKey = uid => 'user.' + encodeURIComponent(String(uid));

export function clearAiUsageForAccount(uid, storage = availableStorage()) {
  const key = accountKey(uid);
  for (const prefix of [USAGE_PREFIX, USAGE_PREFIX + 'lifetime.']) {
    try { storage?.removeItem(prefix + key); } catch { /* Lagerplads kan være utilgængelig. */ }
  }
}

function availableStorage() {
  try { return globalThis.localStorage; } catch { return null; }
}
export function randomAiId(cryptoSource = globalThis.crypto) {
  if (cryptoSource?.randomUUID) return cryptoSource.randomUUID();
  if (!cryptoSource?.getRandomValues) throw new Error('Sikker tilfældighed er ikke tilgængelig.');
  const bytes = cryptoSource.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

export function createAiUsage({ storage = availableStorage(), now = () => Date.now(), locks = globalThis.navigator?.locks,
  id = () => randomAiId(), win = globalThis.window, config = AI_CONFIG } = {}) {
  const fallback = new Map(); let storageUnavailable = !storage;
  const get = key => { try { if (!storageUnavailable) return storage.getItem(key); } catch { storageUnavailable = true; } return fallback.get(key) ?? null; };
  const set = (key, value) => { fallback.set(key, value); try { if (!storageUnavailable) storage.setItem(key, value); } catch { storageUnavailable = true; } };
  const validDevice = value => /^[A-Za-z0-9_-]{16,128}$/.test(value || '');
  let device = get(DEVICE_KEY);
  if (!validDevice(device)) device = id();
  if (!validDevice(device)) throw new Error('Ugyldigt enheds-id.');
  // Et midlertidigt ID offentliggøres under en delt lås ved første brug. To faner
  // åbnet samtidig må ikke kappes om at oprette forskellige varige enheds-ID'er.
  function deviceId() { const stored = get(DEVICE_KEY); if (validDevice(stored)) device = stored; return device; }
  function ensureDevice() { const stored = get(DEVICE_KEY); if (validDevice(stored)) device = stored; else set(DEVICE_KEY, device); return device; }
  const listeners = new Set(), lastTier = new Map(), ignoredOverride = new Map();
  const owner = identity => identity?.uid ? accountKey(identity.uid) : `device.${deviceId()}`;
  const tierOf = identity => !identity?.uid ? 'guest' : identity.premium === true ? 'premium' : 'free';
  const storageKey = (identity, period = 'day') => USAGE_PREFIX + (period === 'lifetime' ? 'lifetime.' : '') + owner(identity);
  const emit = () => listeners.forEach(fn => fn());
  const limitFor = tier => aiQuestionLimit(tier, config);
  function read(identity, period = 'day') {
    let value;
    try { value = JSON.parse(get(storageKey(identity, period)) || 'null'); } catch {}
    const day = period === 'lifetime' ? null : aiDayKey(now());
    if (!value || value.day !== day || !Number.isSafeInteger(value.used) || value.used < 0) return { day, used: 0, mode: 'local' };
    return value;
  }
  function serverOverride(identity, value) {
    const server = value.server, clientTier = tierOf(identity), key = owner(identity), previousTier = lastTier.get(key);
    const configChanged = server && (server.clientConfigLimit !== limitFor(clientTier) || server.serverConfigLimit !== limitFor(server.tier));
    if (server?.revision && ((previousTier && previousTier !== clientTier) || configChanged)) ignoredOverride.set(key, server.revision);
    lastTier.set(key, clientTier);
    if (!server || server.clientTier !== clientTier ||
        typeof server.revision !== 'string' || ignoredOverride.get(key) === server.revision ||
        server.clientConfigLimit !== limitFor(clientTier) || server.serverConfigLimit !== limitFor(server.tier) ||
        !Number.isSafeInteger(server.limit) || server.limit < 0 ||
        (clientTier === 'guest' ? server.tier !== 'guest' : !['free', 'premium'].includes(server.tier))) return null;
    return server;
  }
  function write(identity, value, period = 'day') { set(storageKey(identity, period), JSON.stringify(value)); }
  function view(identity) {
    const daily = read(identity), server = serverOverride(identity, daily);
    const tier = server?.tier ?? tierOf(identity), limit = server?.limit ?? limitFor(tier);
    const period = tier === 'free' ? 'lifetime' : 'day';
    const value = period === 'lifetime' ? read(identity, period) : daily;
    return { tier, period, limit, used: value.used, remaining: Math.max(0, limit - value.used), mode: server ? 'server' : value.mode,
      resetAt: period === 'lifetime' ? null : value.resetAt || aiResetAt(now()) };
  }
  function reconcile(identity, response) {
    const headers = response.headers;
    const mode = headers?.get('X-TeoriBoost-AI-Mode');
    const accepted = headers?.get('X-TeoriBoost-AI-Accepted');
    const daily = read(identity);
    const lifetime = identity?.uid ? read(identity, 'lifetime') : null;
    const resetAt = headers?.get('X-TeoriBoost-AI-Reset');
    const resetMs = Date.parse(resetAt || '');
    const validReset = Number.isFinite(resetMs) && aiDayKey(resetMs - 1) !== aiDayKey(resetMs);
    const reset = validReset ? new Date(resetMs).toISOString() : aiResetAt(now());
    const day = aiDayKey(Date.parse(reset) - 1);
    const fallbackUse = value => Number.isSafeInteger(value.fallbackUsed) && value.fallbackUsed >= 0 ? value.fallbackUsed : 0;
    const dailyFallback = daily.day === day ? fallbackUse(daily) : 0;
    const clientTier = tierOf(identity);
    if (mode === 'server') {
      const rawLimit = headers.get('X-TeoriBoost-AI-Limit'), rawRemaining = headers.get('X-TeoriBoost-AI-Remaining'), serverTier = headers.get('X-TeoriBoost-AI-Tier');
      const limit = Number(rawLimit), remaining = Number(rawRemaining);
      const validTier = identity?.uid ? ['free', 'premium'].includes(serverTier) : serverTier === 'guest';
      const validAdmission = accepted === '1' || (accepted === '0' && response.status === 429);
      const period = headers.get('X-TeoriBoost-AI-Period');
      const lifetimeQuota = serverTier === 'free' && period === 'lifetime' && !resetAt;
      const dailyQuota = serverTier !== 'free' && (!period || period === 'day') && validReset;
      const priorFallback = lifetimeQuota && lifetime ? fallbackUse(lifetime) : dailyFallback;
      const used = limit - remaining + priorFallback;
      if ((dailyQuota || lifetimeQuota) && validTier && /^(0|[1-9]\d*)$/.test(rawLimit || '') && /^(0|[1-9]\d*)$/.test(rawRemaining || '') &&
          Number.isSafeInteger(limit) && Number.isSafeInteger(remaining) && remaining <= limit && Number.isSafeInteger(used) && validAdmission) {
        // Forbruget på serveren omfatter også andre enheder. Fallback-tilladelser er givet, mens
        // serverlageret var utilgængeligt, så de ekstra lokale tilladelser skal beholdes.
        // Bind den autoritative niveau til den klientidentitet, der lavede
        // anmodningen; et senere login, logud eller ændring af rettigheder kan ikke arve det.
        ignoredOverride.delete(owner(identity));
        const server = { tier: serverTier, limit, clientTier, clientConfigLimit: limitFor(clientTier),
          serverConfigLimit: limitFor(serverTier), revision: randomAiId() };
        if (lifetimeQuota) {
          write(identity, { day: null, used, fallbackUsed: priorFallback, mode }, 'lifetime');
          write(identity, { ...daily, used: daily.used + Number(accepted === '1'), server });
        } else {
          write(identity, { day, used, fallbackUsed: priorFallback, mode, resetAt: reset, server });
        }
        emit();
      }
    } else if (mode === 'client' && accepted === '1') {
      // Tæl først når svarhovederne bekræfter adgangen. En netværksfejl før
      // hovederne kan ikke bekræftes lokalt; serverlageret afstemmes ved et senere svar.
      const server = daily.day === day ? serverOverride(identity, daily) : null;
      const tier = server?.tier ?? clientTier;
      if (tier === 'free') {
        write(identity, { day: null, used: lifetime.used + 1, fallbackUsed: fallbackUse(lifetime) + 1, mode }, 'lifetime');
      }
      write(identity, { day, used: (daily.day === day ? daily.used : 0) + 1, fallbackUsed: dailyFallback + 1, mode, resetAt: reset,
        ...(server ? { server } : {}) });
      emit();
    }
  }
  async function request(identity, send, { signal } = {}) {
    const run = async () => {
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      const quota = view(identity);
      if (!quota.remaining) return { blocked: true, quota };
      const response = await send();
      reconcile(identity, response);
      return { response, quota: view(identity) };
    };
    // Web Locks serialiserer oprettelse af ID og fallback-tilladelser på tværs af samme oprindelse
    // faner. Uden den opdaterer storage-events kun UI, og det er ikke autoritativt.
    if (locks?.request) {
      await locks.request('teoriboost.aiDevice.init', { signal }, ensureDevice);
      const lockOwner = identity?.uid ? owner(identity) : 'guest-device';
      return locks.request(`teoriboost.aiUsage:${lockOwner}`, { signal }, run);
    }
    ensureDevice();
    return run();
  }
  function onStorage(event) {
    if (!event.key || event.key === DEVICE_KEY || event.key.startsWith(USAGE_PREFIX)) emit();
  }
  win?.addEventListener?.('storage', onStorage);
  return { deviceId, view, request, reconcile, subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    dispose() { win?.removeEventListener?.('storage', onStorage); listeners.clear(); } };
}
