/*
 * Constellatie: de vijf systemen van chaOS in een vijfhoek, allemaal met elkaar verbonden.
 * Gedeeld door het AI-portaal (js/ai/chaos.js) en het ontwerpportaal (design/constellatie.html).
 * Regels, zodat niets overlapt (component Constellatie in design/):
 *   - lijnen lopen van rand tot rand, nooit door een cirkel;
 *   - labels staan aan de buitenkant, waar geen lijn komt: boven, schuin boven en onder;
 *   - het veld in het midden laat ruimte voor het woord chaOS.
 * Gebruikt ICOON_PADEN uit js/iconen.js. Geeft de inhoud van een <svg> met viewBox CONSTELLATIE_VIEWBOX.
 * Ook gebruikt door het onthaal (js/onthaal.js): vijf delen van de samenleving rond het woord evenwicht.
 *   midden  het woord in het veld (standaard chaOS)
 *   adres   een functie die een link geeft, of null: dan is een knoop geen link
 */
const CONSTELLATIE_VIEWBOX = '-300 -215 600 440';
function Constellatie(systemen, { adres = s => `#ai-${s.id}`, midden = 'chaOS' } = {}) {
  const f = n => n.toFixed(1), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const R = 150, cirkel = 36, marge = 6, GOUD = 137.508 * Math.PI / 180;
  const pos = systemen.map((s, i) => { const h = -Math.PI / 2 + i * 2 * Math.PI / 5; return { s, x: R * Math.cos(h), y: R * Math.sin(h) }; });
  /* Een lijn begint en eindigt net buiten de cirkels. */
  const inkort = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy), k = (cirkel + marge) / l;
    return `<line x1="${f(a.x + dx * k)}" y1="${f(a.y + dy * k)}" x2="${f(b.x - dx * k)}" y2="${f(b.y - dy * k)}"/>`; };
  const lijnen = pos.flatMap((a, i) => pos.slice(i + 1).map(b => inkort(a, b))).join('');
  /* Labels aan de buitenkant: de top erboven, de twee zijknopen schuin erboven naar buiten, de onderste eronder. */
  const label = ({ x, y }) => {
    if (y > 0) return { lx: x, ly: y + 62, anker: 'middle' };
    if (Math.abs(x) < 1) return { lx: x, ly: y - 64, anker: 'middle' };
    return x < 0 ? { lx: x + 14, ly: y - 64, anker: 'end' } : { lx: x - 14, ly: y - 64, anker: 'start' };
  };
  const icoon = (naam, x, y, maat, kleur) => `<svg x="${f(x - maat / 2)}" y="${f(y - maat / 2)}" width="${maat}" height="${maat}" viewBox="0 0 24 24" fill="none" stroke="${kleur}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICOON_PADEN[naam] || ''}</svg>`;
  const knopen = pos.map(p => {
    const { s, x, y } = p, { lx, ly, anker } = label(p);
    const open = adres ? `<a href="${esc(adres(s))}" class="knoop" aria-label="${esc(s.naam)}: ${esc(s.kern || s.werkwoord)}">` : '<g class="knoop">';
    return `${open}
      <circle cx="${f(x)}" cy="${f(y)}" r="${cirkel}" fill="${s.kleur}" fill-opacity=".18" stroke="${s.kleur}" stroke-width="2"/>
      ${icoon(s.icoon, x, y, 34, s.kleur)}
      <text x="${f(lx)}" y="${f(ly)}" text-anchor="${anker}" class="naam">${esc(s.naam)}</text>
      <text x="${f(lx)}" y="${f(ly + 18)}" text-anchor="${anker}" class="kern">${esc(s.werkwoord)}</text>${adres ? '</a>' : '</g>'}`;
  }).join('');
  /* Zonnebloemveld in het midden, met een vrije ruimte rond het middenwoord. De stippen nemen de tekstkleur. */
  const veld = Array.from({ length: 70 }, (_, i) => { const r = 62 * Math.sqrt((i + .5) / 70), h = i * GOUD; return [r * Math.cos(h), r * Math.sin(h)]; })
    .filter(([x, y]) => !(Math.abs(x) < Math.max(40, midden.length * 6.5) && Math.abs(y) < 16))
    .map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="1.6" fill="currentColor" opacity=".35"/>`).join('');
  return `<g class="verbindingen">${lijnen}</g>${veld}<text y="6" text-anchor="middle" class="chaosnaam">${esc(midden)}</text>${knopen}`;
}
