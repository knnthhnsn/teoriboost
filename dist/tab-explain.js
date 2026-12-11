// Lær / Øvelser / Prøve-skifteren på Lær og Øvelser: tre faner med menuikonerne og én linje, der siger, hvad den aktuelle fane er til.
const TABS = [
  ['learn', 'Lær', 'wheel', 'Her lærer du reglerne.', '#home'],
  ['practice', 'Øvelser', 'light', 'Her øver du reglerne i nye situationer.', '#practice'],
  ['exam', 'Prøve', 'exam', 'En prøve, der ligner den rigtige.', '#exam'],
];
export const tabExplain = active => `<nav class="tab-explain" aria-label="Lær, Øvelser eller Prøve"><div class="tab-explain__bar">${TABS.map(([id, name, ico, , href]) =>
  `<a class="tab-explain__card${id === active ? ' is-here' : ''}" href="${href}"${id === active ? ' aria-current="page"' : ''}><img src="assets/nav/${ico}.webp" alt="" width="24" height="24"><strong>${name}</strong></a>`).join('')}</div>${(TABS.find(tab => tab[0] === active) || [])[3] ? `<p class="tab-explain__line">${TABS.find(tab => tab[0] === active)[3]}</p>` : ''}</nav>`;
