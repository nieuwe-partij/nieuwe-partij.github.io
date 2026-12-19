/*
 * Genereert het voorlopige beeldmerk (richting B, "spiraal van dertien") als img/logo.svg.
 * Dezelfde formule als in ontwerp/identiteit.html: dertien punten op een groeiende spiraal,
 * afstand en grootte groeien met een vaste factor, een oranje kern in het midden.
 *
 * Gebruik: node scripts/logo.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const KLEUR = '#1f5a52', BLAUW = '#2D85C3', ACCENT = '#e07a4a';
const f = n => n.toFixed(2);

/* Lineaire menging van twee hexkleuren; t = 0 geeft a, t = 1 geeft b. */
function meng(a, b, t) {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  return '#' + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

const punten = Array.from({ length: 13 }, (_, i) => {
  const g = Math.pow(19 / 2.6, i / 12), h = 0.8 + i * 0.47, s = 2.6 * g * 1.3, r = 0.42 * g * 1.3;
  return { x: s * Math.cos(h), y: s * Math.sin(h), r, kleur: meng(KLEUR, BLAUW, i / 12) };
});
const kern = { x: 0, y: 0, r: 2.2, kleur: ACCENT };
const alle = [...punten, kern];

/* Vierkante viewBox rond de omtrek van alle punten, met een kleine marge. */
const minX = Math.min(...alle.map(p => p.x - p.r)), maxX = Math.max(...alle.map(p => p.x + p.r));
const minY = Math.min(...alle.map(p => p.y - p.r)), maxY = Math.max(...alle.map(p => p.y + p.r));
const zijde = Math.max(maxX - minX, maxY - minY) + 2;
const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f(cx - zijde / 2)} ${f(cy - zijde / 2)} ${f(zijde)} ${f(zijde)}">
<title>Een levende democratie</title>
<style>@media (prefers-color-scheme: dark) { .punt { filter: brightness(1.9) saturate(.8); } }</style>
${alle.map(p => `<circle${p === kern ? '' : ' class="punt"'} cx="${f(p.x)}" cy="${f(p.y)}" r="${f(p.r)}" fill="${p.kleur}"/>`).join('\n')}
</svg>
`;

const map = fileURLToPath(new URL('../img/', import.meta.url));
mkdirSync(map, { recursive: true });
writeFileSync(map + 'logo.svg', svg);
console.log('img/logo.svg geschreven');
