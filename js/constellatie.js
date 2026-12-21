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
 * Trekbaar(svg) maakt de knopen daarna versleepbaar; alleen waar de knopen geen links zijn (het onthaal).
 */
const CONSTELLATIE_VIEWBOX = '-300 -215 600 440';
function Constellatie(systemen, { adres = s => `#ai-${s.id}`, midden = 'chaOS' } = {}) {
  const f = n => n.toFixed(1), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const R = 150, cirkel = 36, marge = 6, GOUD = 137.508 * Math.PI / 180;
  const pos = systemen.map((s, i) => { const h = -Math.PI / 2 + i * 2 * Math.PI / 5; return { s, x: R * Math.cos(h), y: R * Math.sin(h) }; });
  /* Een lijn begint en eindigt net buiten de cirkels. */
  const inkort = (a, b, i, j) => { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy), k = (cirkel + marge) / l;
    return `<line data-van="${i}" data-naar="${j}" x1="${f(a.x + dx * k)}" y1="${f(a.y + dy * k)}" x2="${f(b.x - dx * k)}" y2="${f(b.y - dy * k)}"/>`; };
  const lijnen = pos.flatMap((a, i) => pos.slice(i + 1).map((b, j) => inkort(a, b, i, i + 1 + j))).join('');
  /* Labels aan de buitenkant: de top erboven, de twee zijknopen schuin erboven naar buiten, de onderste eronder. */
  const label = ({ x, y }) => {
    if (y > 0) return { lx: x, ly: y + 62, anker: 'middle' };
    if (Math.abs(x) < 1) return { lx: x, ly: y - 64, anker: 'middle' };
    return x < 0 ? { lx: x + 14, ly: y - 64, anker: 'end' } : { lx: x - 14, ly: y - 64, anker: 'start' };
  };
  const icoon = (naam, x, y, maat, kleur) => `<svg x="${f(x - maat / 2)}" y="${f(y - maat / 2)}" width="${maat}" height="${maat}" viewBox="0 0 24 24" fill="none" stroke="${kleur}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICOON_PADEN[naam] || ''}</svg>`;
  const knopen = pos.map((p, i) => {
    const { s, x, y } = p, { lx, ly, anker } = label(p);
    const open = adres ? `<a href="${esc(adres(s))}" class="knoop" aria-label="${esc(s.naam)}: ${esc(s.kern || s.werkwoord)}">` : `<g class="knoop" data-i="${i}" data-x="${f(x)}" data-y="${f(y)}" aria-label="${esc(s.naam)}: ${esc(s.werkwoord)}">`;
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

/*
 * Trekken: wie aan één deel trekt, ziet de andere meebewegen. Elk deel hangt aan zijn plaats en aan elk ander deel,
 * als met veren; het midden (evenwicht) staat stil, het is het anker. Wat je loslaat, blijft staan waar het is;
 * de andere komen tot rust in hun nieuwe evenwicht, en dat wordt de rust voor de volgende trek.
 * Alles blijft binnen het kader (de viewBox).
 * Beweging volgt de adem: tijdens het trekken op een teug in (--teug-in), na het loslaten op een teug uit
 * (--teug-uit). Wie minder beweging vraagt, ziet de andere meteen op hun nieuwe plaats.
 * Toetsenbord: focus een deel en verplaats het met de pijltoetsen (Shift: grotere stap).
 *   terug   een knop die zichtbaar wordt zodra iets verschoven is, en alles naar de beginstand brengt
 */
function Trekbaar(svg, { terug = null } = {}) {
  const VEER = .4, PLAATS = 1, AFSTAND = 104, LABEL = 66, KADER = 4, ZACHT = .8, STAP = 12, cirkel = 36, marge = 6;
  const knopen = [...svg.querySelectorAll('.knoop')], lijnen = [...svg.querySelectorAll('.verbindingen line')];
  const rust = knopen.map(k => ({ x: +k.dataset.x, y: +k.dataset.y }));
  const afstanden = ps => ps.map(a => ps.map(b => Math.hypot(a.x - b.x, a.y - b.y)));
  let L = afstanden(rust);
  const thuis = rust.map(p => ({ ...p })), doel = rust.map(p => ({ ...p })), nu = rust.map(p => ({ ...p })), snel = rust.map(() => ({ x: 0, y: 0 }));
  let vast = -1, hand = null, trekt = false, randen = [], labels = [], midden = 118, loopt = false, vorige = 0;
  const css = n => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n)) || 0;
  const rustig = () => document.documentElement.dataset.beweging === 'rustig';
  svg.classList.add('trekbaar');
  svg.setAttribute('role', 'group');
  knopen.forEach(k => {
    k.setAttribute('tabindex', '0');
    k.setAttribute('role', 'button');
    k.setAttribute('aria-roledescription', 'versleepbaar deel');
    k.setAttribute('aria-label', `${k.getAttribute('aria-label')}. Verplaats met de pijltoetsen.`);
  });

  /* De rand van elk deel (cirkel en label) tegenover zijn middelpunt, gemeten wanneer iemand begint te trekken:
     de lettergrootte volgt het oogje. De beginstand telt altijd als binnen, ook waar een label net over de rand komt. */
  const meet = () => {
    const vb = svg.viewBox.baseVal;
    randen = knopen.map((k, i) => { const b = k.getBBox(), { x, y } = rust[i];   // getBBox: zonder de verschuiving
      return { x0: Math.min(x, vb.x + KADER - (b.x - x)), x1: Math.max(x, vb.x + vb.width - KADER - (b.x + b.width - x)),
               y0: Math.min(y, vb.y + KADER - (b.y - y)), y1: Math.max(y, vb.y + vb.height - KADER - (b.y + b.height - y)) }; });
    /* Het midden blijft vrij: het veld en het woord evenwicht, dat met het oogje meegroeit. */
    const w = svg.querySelector('.chaosnaam')?.getBBox().width || 0;
    midden = Math.max(118, w / 2 + cirkel + 12);
    /* Waar het label van elk deel staat, tegenover zijn middelpunt: ook een label houdt afstand van een ander deel. */
    labels = knopen.map((k, i) => { const b = k.querySelector('.naam').getBBox(); return { x: b.x + b.width / 2 - rust[i].x, y: b.y + b.height - rust[i].y }; });
  };
  const opRand = (p, i) => { const r = randen[i]; return r && (p.x <= r.x0 + 1 || p.x >= r.x1 - 1 || p.y <= r.y0 + 1 || p.y >= r.y1 - 1); };
  const binnen = (p, i) => { const r = randen[i]; if (!r) return p;
    p.x = Math.min(r.x1, Math.max(r.x0, p.x)); p.y = Math.min(r.y1, Math.max(r.y0, p.y)); return p; };
  const weg = (p, q, min) => { const dx = p.x - q.x, dy = p.y - q.y, l = Math.hypot(dx, dy) || 1e-6;
    if (l < min) { p.x = q.x + dx / l * min; p.y = q.y + dy / l * min; } };
  /* Twee delen houden afstand: cirkel tot cirkel, en elk label tot de cirkel van het andere. */
  const ruimte = (p, i, q, j) => {
    weg(p, q, AFSTAND);
    const li = labels[i], lj = labels[j]; if (!li || !lj) return;
    const a = { x: p.x + li.x, y: p.y + li.y }; weg(a, q, LABEL); p.x = a.x - li.x; p.y = a.y - li.y;
    weg(p, { x: q.x + lj.x, y: q.y + lj.y }, LABEL);
  };
  /* Het nieuwe evenwicht: elk vrij deel zoekt het midden tussen zijn plaats en zijn rustlengte tot elk ander deel. */
  const evenwicht = () => {
    for (let n = 0; n < 40; n++) knopen.forEach((_, i) => {
      if (i === vast) return;
      let x = PLAATS * thuis[i].x, y = PLAATS * thuis[i].y, w = PLAATS;
      doel.forEach((q, j) => { if (j === i) return;
        const dx = doel[i].x - q.x, dy = doel[i].y - q.y, l = Math.hypot(dx, dy) || 1e-6;
        x += VEER * (q.x + dx / l * L[i][j]); y += VEER * (q.y + dy / l * L[i][j]); w += VEER; });
      const p = { x: x / w, y: y / w };
      weg(p, { x: 0, y: 0 }, midden);
      doel.forEach((q, j) => { if (j !== i) ruimte(p, i, q, j); });
      doel[i] = binnen(p, i);
    });
  };
  const teken = () => {
    knopen.forEach((k, i) => k.setAttribute('transform', `translate(${(nu[i].x - rust[i].x).toFixed(1)} ${(nu[i].y - rust[i].y).toFixed(1)})`));
    lijnen.forEach(l => { const a = nu[+l.dataset.van], b = nu[+l.dataset.naar], dx = b.x - a.x, dy = b.y - a.y,
      k = (cirkel + marge) / (Math.hypot(dx, dy) || 1);
      l.setAttribute('x1', (a.x + dx * k).toFixed(1)); l.setAttribute('y1', (a.y + dy * k).toFixed(1));
      l.setAttribute('x2', (b.x - dx * k).toFixed(1)); l.setAttribute('y2', (b.y - dy * k).toFixed(1)); });
    if (terug) terug.hidden = doel.every((p, i) => Math.hypot(p.x - rust[i].x, p.y - rust[i].y) < .5);
  };
  /* Elk deel volgt zijn doel als een zachte veer: zacht vertrekken, zacht aankomen, nauwelijks naveren. */
  const stap = t => {
    const dt = Math.min(1 / 30, (t - vorige) / 1000 || 0); vorige = t;
    const duur = trekt ? css('--teug-in') || 1 : css('--teug-uit') || 1.5, w = 4 / (ZACHT * duur);
    let stil = true;
    nu.forEach((p, i) => {
      if (i === vast && hand) { p.x = doel[i].x; p.y = doel[i].y; snel[i].x = snel[i].y = 0; return; }
      if (rustig()) { p.x = doel[i].x; p.y = doel[i].y; snel[i].x = snel[i].y = 0; return; }
      const vrij = {};
      ['x', 'y'].forEach(a => { snel[i][a] += (w * w * (doel[i][a] - p[a]) - 2 * ZACHT * w * snel[i][a]) * dt; vrij[a] = p[a] + snel[i][a] * dt; });
      const c = binnen({ ...vrij }, i);                              // ook het naveren blijft binnen het kader
      ['x', 'y'].forEach(a => { if (c[a] !== vrij[a]) snel[i][a] = 0; p[a] = c[a]; });
      if (Math.hypot(doel[i].x - p.x, doel[i].y - p.y) > .05 || Math.hypot(snel[i].x, snel[i].y) > .05) stil = false;
    });
    teken();
    if (stil && !hand) { loopt = false; return; }
    requestAnimationFrame(stap);
  };
  const beweeg = () => { evenwicht(); if (!loopt) { loopt = true; vorige = performance.now(); requestAnimationFrame(stap); } };
  /* Een deel vastnemen. Wat er nu staat, is de nieuwe rust: een deel dat eerder werd losgelaten, blijft waar het is
     en geeft alleen toe aan de nieuwe trek. */
  const neem = i => { if (vast !== i) { doel.forEach((p, j) => thuis[j] = { ...p }); L = afstanden(doel); } vast = i; meet(); };
  /* Het getrokken deel volgt de hand, tot het midden of een deel dat al tegen de rand staat het tegenhoudt. */
  const zet = (i, p) => {
    const q = { ...p };
    for (let n = 0; n < 4; n++) {
      doel.forEach((d, j) => { if (j !== i && opRand(d, j)) ruimte(q, i, d, j); });
      weg(q, { x: 0, y: 0 }, midden); binnen(q, i);
    }
    doel[i] = q; beweeg();
  };

  const punt = e => { const m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return { x: p.x, y: p.y }; };
  knopen.forEach((k, i) => {
    k.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      e.preventDefault(); k.focus({ preventScroll: true }); k.setPointerCapture(e.pointerId);
      neem(i); const p = punt(e); hand = { dx: doel[i].x - p.x, dy: doel[i].y - p.y, id: e.pointerId }; trekt = true;
      k.classList.add('trekt');
    });
    k.addEventListener('pointermove', e => { if (!hand || hand.id !== e.pointerId || vast !== i) return;
      const p = punt(e); zet(i, { x: p.x + hand.dx, y: p.y + hand.dy }); });
    const los = e => { if (!hand || hand.id !== e.pointerId) return; hand = null; trekt = false; k.classList.remove('trekt'); beweeg(); };
    k.addEventListener('pointerup', los); k.addEventListener('pointercancel', los);
    k.addEventListener('keydown', e => {
      const r = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!r) return;
      e.preventDefault(); neem(i); trekt = false;
      const s = e.shiftKey ? STAP * 3 : STAP; zet(i, { x: doel[i].x + r[0] * s, y: doel[i].y + r[1] * s });
    });
  });
  /* Terug naar de beginstand, op een teug uit. */
  if (terug) terug.addEventListener('click', () => {
    vast = -1; trekt = false; L = afstanden(rust);
    rust.forEach((p, i) => { thuis[i] = { ...p }; doel[i] = { ...p }; });
    beweeg();
  });
}
