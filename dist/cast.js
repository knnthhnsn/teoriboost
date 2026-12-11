import {APPROVED_CAST_ART} from './approved-cast.js';
/**
 * TeoriBoost-rollebesætning: seks originale 2D-figurer (lavet med Codex image_gen ud fra vores egne briefs,
 * se docs/redesign/characters-v4). Hver figur har én opgave i læringsloopet, og dens replik
 * støtter altid forklaringen; den erstatter den aldrig.
 */
const ROOT = 'assets/cast/';

export const CAST = Object.freeze({
  sneglen: Object.freeze({ name: 'Sneglen', role: 'Din rolige guide', src: `${ROOT}sneglen.webp` }),
  kegle: Object.freeze({ name: 'Kegle', role: 'Vakler, men vælter aldrig', src: `${ROOT}kegle.webp` }),
  blink: Object.freeze({ name: 'Blink', role: 'Lyser op, når du ser det rigtige', src: `${ROOT}blink.webp` }),
  bobbel: Object.freeze({ name: 'Bobbel', role: 'Fejrer de store øjeblikke', src: `${ROOT}bobbel.webp` }),
  krabbe: Object.freeze({ name: 'Krabbe', role: 'Byder dig velkommen tilbage', src: `${ROOT}krabbe.webp` }),
  daek: Object.freeze({ name: 'Dæk', role: 'Din træner til øveprøven', src: `${ROOT}daek.webp` }),
});
export const CAST_SIZE = 512;

const LINES = Object.freeze({
  home: ['Én regel ad gangen, så sidder den.', 'Roligt nu. Vi tager næste stræk sammen.', '5 minutter i dag slår en hel aften før prøven.'],
  comeback: ['Godt at se dig igen. Vi tager det stille og roligt.', 'Velkommen tilbage. Vi starter, hvor du slap.'],
  correct: ['Du blinkede i god tid. Præcis rigtigt.', 'Sådan, den sidder.', 'Du så det, før det blev farligt.'],
  wrong: ['Det var ikke helt rigtigt. Kig på reglen, så prøver du igen.', 'Tæt på. Kig på reglen, så tager vi den igen.', 'Den her regel er værd at øve før prøven.'],
  missions: ['Korte øvelser, der bliver siddende.'],
  exam: ['25 situationer, én ad gangen. Du må gerne gå tilbage og ændre svar.'],
  pass: ['Inden for grænsen. Det er godt kørt.'],
  fail: ['Vi kører en tur mere. Forklaringerne viser vejen.'],
});

/** Vælg en fast replik for et øjeblik, så re-renderinger ikke flytter teksten under læseren. */
export function castLine(moment, seed = '') {
  const lines = LINES[moment] || LINES.home;
  let hash = 0;
  for (const character of String(seed)) hash = (hash * 31 + character.codePointAt(0)) >>> 0;
  return lines[hash % lines.length];
}

const SIZES = new Set(['xs', 'sm', 'md', 'lg']);
const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

/**
 * En figur med en valgfri snakkeboble. Billedet er dekorativt (tom alt); replikken er rigtig
 * tekst, så skærmlæsere får ordene uden en beskrivelse af en tegneserie.
 */
export function renderCast(id, { size = 'md', line = '', mood = '', priority = false } = {}) {
  const member = Object.hasOwn(CAST, id) ? CAST[id] : null;
  if (!member) return '';
  const safeSize = SIZES.has(size) ? size : 'md';
  const loading = priority ? ' fetchpriority="high"' : ' loading="lazy"';
  const bubble = line ? `<p class="cast-bubble"><span class="cast-name">${escape(member.name)}</span>${escape(line)}</p>` : '';
  const upright=id==='sneglen', asset=upright?{src:member.src,width:512,height:512}:APPROVED_CAST_ART[id];
  const animation=upright?'':` data-approved-cast="${escape(id)}" data-approved-state="${mood==='correct'||mood==='wrong'?'react':'idle'}"`;
  return `<figure class="cast cast--${safeSize}${mood ? ` cast--${escape(mood)}` : ''}" data-cast="${escape(id)}"><span class="cast-art"${animation}><img class="cast-img"${upright?' style="animation:none!important;transform:none!important"':''} src="${escape(asset?.display||asset?.src||member.src)}" width="${asset?.width||CAST_SIZE}" height="${asset?.height||CAST_SIZE}" alt="" decoding="async"${loading}></span>${bubble}</figure>`;
}
