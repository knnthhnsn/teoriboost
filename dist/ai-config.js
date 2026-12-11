// Delt af browseren og chatfunktionen. Dagsgrænser følger dansk lokaltid
// i stedet for et fast UTC-offset, så skifte til sommertid bliver håndteret rigtigt.
export const AI_CONFIG = Object.freeze({
  timeZone: 'Europe/Copenhagen',
  freeLifetimeLimit: 3,
  dailyLimits: Object.freeze({ guest: 1, free: 3, premium: 50 }),
  guestIpDailyLimit: 30,
  webSearch: Object.freeze({
    dailyLimits: Object.freeze({ guest: 1, free: 1, premium: 10 }),
    perQuestion: Object.freeze({ guest: 1, free: 1, premium: 2 }),
  }),
});

export function aiQuestionLimit(tier, config = AI_CONFIG) {
  return tier === 'free' ? config.freeLifetimeLimit ?? config.dailyLimits.free : config.dailyLimits[tier];
}

const dayFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: AI_CONFIG.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
});

export function aiDayKey(now = Date.now()) {
  const date = new Date(now);
  if (!Number.isFinite(date.getTime())) throw new RangeError('Ugyldig dato');
  const parts = Object.fromEntries(dayFormatter.formatToParts(date).map(p => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function aiResetAt(now = Date.now()) {
  let low = new Date(now).getTime();
  const day = aiDayKey(low);
  let high = low + 36 * 60 * 60 * 1000;
  // Find det første millisekund i den næste lokale dag. Det undgår at antage en
  // Et døgn på 24 timer, eller en fast UTC-forskel under skifte til og fra sommertid.
  while (low + 1 < high) {
    const mid = Math.floor((low + high) / 2);
    if (aiDayKey(mid) === day) low = mid; else high = mid;
  }
  return new Date(high).toISOString();
}
