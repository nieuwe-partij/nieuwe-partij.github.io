/*
 * Eén lijnstijl voor alle iconen: 24×24, lijn 1.75, ronde uiteinden, kleur volgt de tekst.
 * Visuele grammatica: programma = boek, teken = handtekening, opvolging = grafiek,
 * laboratorium = kolf, principes = kompas, mediatie = driehoek, governance = oog, evolutie = spiraal.
 */
const ICOON_PADEN = {
  boek: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z"/><path d="M12 6.5v13"/>',
  handtekening: '<path d="M3 17c2.5 0 3.5-9 6-9 2 0 0 7 2.5 7 1.5 0 2-3 3.5-3 1.2 0 1 2 2.5 2H21"/><path d="M3 20.5h18"/>',
  grafiek: '<path d="M4 4v16h16"/><path d="M7.5 15l3.5-4 3 2.5L19 8"/><circle cx="19" cy="8" r="1"/>',
  kolf: '<path d="M9.5 3.5h5M10.5 3.5v5.5L5 18.5a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L13.5 9V3.5"/><path d="M7.5 14.5h9"/>',
  kompas: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2Z"/>',
  driehoek: '<path d="M12 4l8.5 15h-17L12 4Z"/><circle cx="12" cy="13.5" r="1.6"/>',
  oog: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  spiraal: '<path d="M12 12a1.5 1.5 0 0 1 1.5 1.5A3 3 0 0 1 10.5 16.5a4.5 4.5 0 0 1-4.5-4.5A6 6 0 0 1 12 6a7.5 7.5 0 0 1 7.5 7.5"/>',
  pijl: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  vink: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  klok: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  link: '<path d="M10 14l4-4M9 7.5 10.5 6a3.5 3.5 0 0 1 5 5L14 12.5M15 16.5 13.5 18a3.5 3.5 0 0 1-5-5L10 11.5"/>',
  hand: '<path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V10M11 9.5V4.5a1.5 1.5 0 0 1 3 0V10M14 9.5V6a1.5 1.5 0 0 1 3 0v6.5c0 4-2.5 7-6 7S6 17.5 5 15l-1.5-3a1.4 1.4 0 0 1 2.3-1.5L8 13"/>',
  mensen: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3.5 2.5-5.5 5.5-5.5s5 2 5.5 5.5"/><circle cx="17" cy="9" r="2.2"/><path d="M15.5 13.6c2.6-.4 4.5 1.4 5 4.4"/>',
  ster: '<path d="M12 4.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 9.8l5-.7L12 4.5Z"/>',
  /* principes */
  zon: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/>',
  veer: '<path d="M20 4C12 4 6.5 9 5.5 17.5L4 20"/><path d="M20 4c0 6-3 11.5-10 13M13.5 7.5 9 12M17 9.5h-5"/>',
  zuil: '<path d="M4.5 6.5 12 3l7.5 3.5M5 8.5h14M7 8.5v9M12 8.5v9M17 8.5v9M4 20.5h16M5 17.5h14"/>',
  brug: '<path d="M2.5 17h19M4 17V9M20 17V9M4 9c3 4.5 13 4.5 16 0M8 12v5M12 13v4M16 12v5"/>',
  anker: '<circle cx="12" cy="5" r="2"/><path d="M12 7v13.5M8 10.5h8M4.5 13.5c0 4 3.5 7 7.5 7s7.5-3 7.5-7"/>',
  weegschaal: '<path d="M12 4v16M7.5 20.5h9M5 7h14M5 7l-2.5 6a2.5 2.5 0 0 0 5 0L5 7ZM19 7l-2.5 6a2.5 2.5 0 0 0 5 0L19 7Z"/>',
  lamp: '<path d="M9 17.5h6M10 20.5h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.2-1 2v1h-5v-1c0-.8-.4-1.5-1-2Z"/>',
  blad: '<path d="M5 19C5 10 10 4.5 19.5 4.5 19.5 14 14 19 5 19Z"/><path d="M5 19 13 11"/>',
  venster: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16M4 12h16"/>',
  ringen: '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
  vonk: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M12 8.5l1.2 2.3 2.3 1.2-2.3 1.2L12 15.5l-1.2-2.3L8.5 12l2.3-1.2L12 8.5Z"/>',
  stenen: '<ellipse cx="12" cy="18" rx="7" ry="2.5"/><ellipse cx="12" cy="12.2" rx="5" ry="2.2"/><ellipse cx="12" cy="7" rx="3" ry="1.8"/>',
  cirkels: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  /* visuele grammatica van de Blueprint (labo) */
  cirkel: '<circle cx="12" cy="12" r="7.5"/>',
  veld: '<rect x="3.5" y="5" width="17" height="14" rx="3" stroke-dasharray="3 2.5"/><circle cx="12" cy="12" r="2.5"/>',
  vectoren: '<path d="M11 12H3.5M6.5 9 3.5 12l3 3M13 12h7.5M17.5 9l3 3-3 3"/>',
  vijf: '<circle cx="12" cy="4.5" r="2"/><circle cx="19" cy="9.5" r="2"/><circle cx="16.5" cy="18" r="2"/><circle cx="7.5" cy="18" r="2"/><circle cx="5" cy="9.5" r="2"/><path d="M13.7 5.6 17.3 8.4M18.4 11.5l-1.2 4.5M14.5 18h-5M6.8 16l-1.2-4.5M6.7 8.4l3.6-2.8"/>',
  terugkoppeling: '<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M17.5 3.5V7h-3.5"/>',
  plus: '<path d="M12 5.5v13M5.5 12h13"/>',
  /* maatschappelijke beleidsdomeinen */
  muts: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z"/><path d="M6.5 11.5v4c1.5 1.6 3.5 2.5 5.5 2.5s4-.9 5.5-2.5v-4M21.5 9.5v5"/>',
  hart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/>',
  hartslag: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/><path d="M5 12h3.5l1.5-2.5 2.5 5 1.5-2.5H19"/>',
  groei: '<path d="M4 20.5h16M6.5 20.5v-4M10.5 20.5v-7M14.5 20.5V11M18.5 20.5V7.5"/><path d="M5 11.5 10 7l3 2.5 6-6M15.5 3.5H19V7"/>',
  schild: '<path d="M12 3.5 19 6v5.5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-2.5Z"/>',
  trein: '<rect x="6" y="3.5" width="12" height="13" rx="3.5"/><path d="M6 10.5h12M9.5 13.5h.01M14.5 13.5h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>',
  /* chaOS: lantaarn = kennis (The Lantern Library), honingraat = samenwerking (Bee Hive) */
  lantaarn: '<path d="M10 3.5h4M12 3.5V5"/><path d="M8.5 7.5h7l-1 1.5v8l1 1.5h-7l1-1.5V9l-1-1.5Z"/><path d="M7.5 7.5h9M7.5 18.5h9"/><path d="M12 11c1 1.2 1.2 2.2.4 3a.6.6 0 0 1-.8 0c-.8-.8-.6-1.8.4-3Z"/><path d="M9 21h6"/>',
  honingraat: '<path d="M8 4.5l3 1.75v3.5L8 11.5 5 9.75v-3.5L8 4.5Z"/><path d="M16 4.5l3 1.75v3.5l-3 1.75-3-1.75v-3.5L16 4.5Z"/><path d="M12 11.5l3 1.75v3.5l-3 1.75-3-1.75v-3.5l3-1.75Z"/>',
  /* De dertien pijlers van een samenleving (config/samenleving.js). */
  boom: '<circle cx="12" cy="9" r="5.5"/><path d="M12 14.5V21M8.5 21h7M12 17.5l-2.5-2"/>',
  hamer: '<path d="M13.5 3.5l7 7-4 4-7-7 4-4Z"/><path d="M13 11l-8.5 8.5"/><path d="M13 20.5h8"/>',
  noot: '<path d="M9 18V6l10-2.5V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  ballon: '<path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5h-8l-5 4v-4H5a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 5 4.5Z"/>',
  bliksem: '<path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12L13 3Z"/>',
  tandwiel: '<circle cx="12" cy="12" r="2.75"/><circle cx="12" cy="12" r="6"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/>',
};

/* Geeft een inline SVG; decoratief tenzij er een label is. */
function icoon(naam, label) {
  const pad = ICOON_PADEN[naam] || ICOON_PADEN.ster;
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="ic" viewBox="0 0 24 24" ${a11y} fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${pad}</svg>`;
}
