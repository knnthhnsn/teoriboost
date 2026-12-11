const FNV_OFFSET_64 = 0xcbf29ce484222325n;
const FNV_PRIME_64 = 0x100000001b3n;
const UINT64_MASK = 0xffffffffffffffffn;

/** Normaliser præcis som stemmepakke-generatoren gør. */
export function normalizeVoiceText(value) {
  if (typeof value !== 'string') return '';
  return value.normalize('NFC').trim().replace(/\s+/gu, ' ');
}

/**
 * Stabil FNV-1a 64-bit-nøgle over JavaScript-UTF-16-kodeenheder.
 * v1-præfikset gør fremtidige hash-ændringer eksplicitte.
 */
export function voiceKey(value) {
  const text = normalizeVoiceText(value);
  let hash = FNV_OFFSET_64;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= BigInt(text.charCodeAt(index));
    hash = (hash * FNV_PRIME_64) & UINT64_MASK;
  }
  return `v1-${hash.toString(16).padStart(16, '0')}`;
}
