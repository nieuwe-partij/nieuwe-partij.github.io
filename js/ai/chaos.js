/*
 * Programma › AI-visie: het portaal (#ai-visie) en de vijf onepagers van chaOS (#ai-<id>).
 * Leest config/chaos.js. Maakt de onepagers aan vóór app.js de routing start, zodat elk systeem
 * een eigen, deelbaar adres heeft. Alle tekeningen gebruiken dezelfde grammatica: veld, kern, spiraal.
 */
{
const $ = id => document.getElementById(id);
const C = CHAOS;
const f = n => n.toFixed(1);
const GOUD = 137.508 * Math.PI / 180;
const systeem = id => C.systemen.find(s => s.id === id);
const adres = s => `#ai-${s.id}`;
const maturiteitLabel = niveau => `<span class="mat m-${esc(niveau)}">${esc(CHAOS_MATURITEIT[niveau])}</span>`;

/* Een lijnicoon als los SVG-element, te plaatsen in een grotere tekening. */
const icoonIn = (naam, x, y, maat, kleur) =>
  `<svg x="${f(x - maat / 2)}" y="${f(y - maat / 2)}" width="${maat}" height="${maat}" viewBox="0 0 24 24" fill="none" stroke="${kleur}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICOON_PADEN[naam]}</svg>`;

/* Zonnebloempatroon: n punten op de gulden hoek binnen straal r. */
const veld = (n, r) => Array.from({ length: n }, (_, i) => { const s = r * Math.sqrt((i + .5) / n), h = i * GOUD; return [s * Math.cos(h), s * Math.sin(h), i]; });

/* ---------- Tekeningen ---------- */

/* Hero: mens en AI als twee spiraalarmen in één gedeeld veld, rond één kern. */
function tekenHeroVeld() {
  const arm = (fase, n) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), h = fase + t * 2.6 * Math.PI, s = 14 + 168 * Math.pow(t, 1.25); return [s * Math.cos(h), s * Math.sin(h), t]; });
  const mens = arm(0, 26).map(([x, y, t]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2.2 + t * 5)}" fill="#fff" opacity="${f(.95 - t * .25)}"/>`).join('');
  const ai = arm(Math.PI, 26).map(([x, y, t]) => { const m = 3 + t * 7; return `<rect x="${f(x - m / 2)}" y="${f(y - m / 2)}" width="${f(m)}" height="${f(m)}" rx="${f(m * .25)}" fill="#9cd2f5" opacity="${f(.95 - t * .25)}" transform="rotate(45 ${f(x)} ${f(y)})"/>`; }).join('');
  const achtergrond = veld(240, 196).map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="1.4" fill="#fff" opacity=".18"/>`).join('');
  $('aiVeld').innerHTML += `${achtergrond}<circle r="190" fill="none" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 6"/>${mens}${ai}
    <circle r="9" fill="${PARTIJ.accent}"/>
    <g class="legende-svg"><circle cx="-150" cy="188" r="5" fill="#fff"/><text x="-140" y="192">mensen</text>
    <rect x="-64" y="183" width="9" height="9" rx="2" fill="#9cd2f5" transform="rotate(45 -59.5 187.5)"/><text x="-48" y="192">AI</text>
    <text x="40" y="192">één gedeeld veld</text></g>`;
}

/* chaOS: vijf gelijkwaardige systemen in een vijfhoek, allemaal met elkaar verbonden. */
function tekenConstellatie() {
  const r = 150, pos = C.systemen.map((s, i) => { const h = -Math.PI / 2 + i * 2 * Math.PI / 5; return { s, x: r * Math.cos(h), y: r * Math.sin(h) }; });
  const lijnen = pos.flatMap((a, i) => pos.slice(i + 1).map(b => `<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}"/>`)).join('');
  const knopen = pos.map(({ s, x, y }) => {
    const onder = y > 0, ly = y + (onder ? 58 : -50);
    return `<a href="${adres(s)}" class="knoop" aria-label="${esc(s.naam)}: ${esc(s.kern)}">
      <circle cx="${f(x)}" cy="${f(y)}" r="36" fill="${s.kleur}" fill-opacity=".18" stroke="${s.kleur}" stroke-width="2"/>
      ${icoonIn(s.icoon, x, y, 34, s.kleur)}
      <text x="${f(x)}" y="${f(ly)}" class="naam">${esc(s.naam)}</text>
      <text x="${f(x)}" y="${f(ly + 16)}" class="kern">${esc(s.werkwoord)}</text></a>`;
  }).join('');
  const kern = veld(60, 62).map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="1.6" fill="#fff" opacity=".35"/>`).join('');
  $('aiConstellatie').innerHTML += `<g class="verbindingen">${lijnen}</g>${kern}<text y="6" class="chaosnaam">chaOS</text>${knopen}`;
}

/* Samen aan het werk: de burger in het midden, de vijf systemen eromheen, alles verbonden. */
function tekenSamen() {
  const r = 108, pos = C.systemen.map((s, i) => { const h = -Math.PI / 2 + i * 2 * Math.PI / 5; return { s, x: r * Math.cos(h), y: r * Math.sin(h) }; });
  const rand = pos.map((p, i) => { const q = pos[(i + 1) % 5]; return `<line x1="${f(p.x)}" y1="${f(p.y)}" x2="${f(q.x)}" y2="${f(q.y)}"/>`; }).join('');
  const spaken = pos.map(p => `<line x1="0" y1="0" x2="${f(p.x)}" y2="${f(p.y)}"/>`).join('');
  return `<svg class="samenveld" viewBox="-150 -140 300 280" role="img" aria-label="De burger in het midden, de vijf systemen eromheen, onderling en met de burger verbonden">
    <g class="verbindingen">${rand}${spaken}</g>
    ${pos.map(({ s, x, y }) => `<circle cx="${f(x)}" cy="${f(y)}" r="22" fill="${s.kleur}" fill-opacity=".2" stroke="${s.kleur}" stroke-width="1.5"/>${icoonIn(s.icoon, x, y, 22, s.kleur)}`).join('')}
    <circle r="26" class="burger"/>${icoonIn('mensen', 0, 0, 24, 'currentColor')}</svg>`;
}

/* Eén centrale tekening per systeem: kompas, kennisnetwerk, ruggengraat, honingraat, spiraal. */
const VISUALS = {
  'fountain-of-love': k => {
    const streepjes = Array.from({ length: 13 }, (_, i) => { const h = -Math.PI / 2 + i * 2 * Math.PI / 13; return `<line x1="${f(118 * Math.cos(h))}" y1="${f(118 * Math.sin(h))}" x2="${f(132 * Math.cos(h))}" y2="${f(132 * Math.sin(h))}" stroke-width="3"/>`; }).join('');
    return `<circle r="140" fill="none" stroke-opacity=".5"/><g stroke="${k}">${streepjes}</g>
      <circle r="62" fill="${k}" fill-opacity=".15" stroke="${k}"/>
      <path d="M0-54 9-9 54 0 9 9 0 54-9 9-54 0-9-9Z" fill="${k}" fill-opacity=".55" stroke="none"/>
      <g transform="rotate(32)"><path d="M0-104 8 0 0 18-8 0Z" fill="#fff"/><path d="M0 18 8 0 0 104-8 0Z" fill="#fff" opacity=".35"/></g>
      <circle r="6" fill="${k}"/>
      <text y="-150" class="lbl">richting: telkens opnieuw bepaald</text><text y="166" class="lbl">fundament: dertien principes</text>`;
  },
  'lantern-library': k => {
    const pts = veld(26, 128).map(([x, y, i]) => ({ x, y, i }));
    const randen = pts.flatMap(a => pts.filter(b => b.i > a.i).map(b => [a, b, Math.hypot(a.x - b.x, a.y - b.y)]).sort((p, q) => p[2] - q[2]).slice(0, 2)).map(([a, b]) => `<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}"/>`).join('');
    const vorm = ({ x, y, i }) => i % 7 === 0 ? `<rect x="${f(x - 5)}" y="${f(y - 5)}" width="10" height="10" fill="#fff"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="${i % 3 ? 4 : 6}" fill="${i % 3 ? '#fff' : k}" opacity="${i % 2 ? .65 : 1}"/>`;
    return `<circle r="70" fill="${k}" opacity=".16"/><circle r="38" fill="${k}" opacity=".22"/>
      <g stroke="#fff" stroke-opacity=".35">${randen}</g>${pts.map(vorm).join('')}
      ${icoonIn('lantaarn', 0, 0, 40, '#fff')}
      <text y="-150" class="lbl">verbonden kennis, met herkomst</text><text y="166" class="lbl">vierkant: bron · rond: bijdrage of inzicht</text>`;
  },
  'trust-spine': k => {
    const wervels = Array.from({ length: 6 }, (_, i) => { const y = -110 + i * 44;
      return `<rect x="-22" y="${y - 13}" width="44" height="26" rx="10" fill="${k}" fill-opacity=".35" stroke="${k}"/>
        <line x1="-22" y1="${y}" x2="-92" y2="${y - 8}"/><circle cx="-100" cy="${y - 8}" r="7" fill="#fff"/>
        <line x1="22" y1="${y}" x2="92" y2="${y + 6}"/><circle cx="100" cy="${y + 6}" r="7" ${i % 3 === 1 ? 'fill="none" stroke-dasharray="3 3"' : 'fill="#fff"'}/>`; }).join('');
    return `<line x1="0" y1="-140" x2="0" y2="140" stroke-width="3"/><g stroke="#fff" stroke-opacity=".55">${wervels}</g>
      <text x="-100" y="-142" class="lbl">bewijs en regel</text><text x="100" y="-142" class="lbl">wie mag het zien</text>
      <text y="170" class="lbl">elk blok verwijst naar het vorige · gestippeld: privé</text>`;
  },
  'bee-hive': k => {
    const zeshoek = (cx, cy, r) => Array.from({ length: 6 }, (_, i) => { const h = Math.PI / 6 + i * Math.PI / 3; return `${f(cx + r * Math.cos(h))},${f(cy + r * Math.sin(h))}`; }).join(' ');
    const r = 26, cellen = [];
    for (let q = -3; q <= 3; q++) for (let s = -3; s <= 3; s++) { if (Math.abs(q + s) > 3) continue; const x = r * Math.sqrt(3) * (q + s / 2), y = r * 1.5 * s; cellen.push({ x, y, q, s }); }
    const actief = new Set(['0,0', '1,0', '0,1', '-1,1', '1,-1', '-1,0', '2,-1', '-2,1']);
    const soort = c => ({ '1,0': 'agent', '-1,1': 'agent', '2,-1': 'org', '-2,1': 'org' })[`${c.q},${c.s}`] || 'mens';
    return cellen.map(c => { const aan = actief.has(`${c.q},${c.s}`), doel = c.q === 0 && c.s === 0;
      return `<polygon points="${zeshoek(c.x, c.y, r - 2)}" fill="${doel ? k : aan ? k : 'none'}" fill-opacity="${doel ? .9 : aan ? .35 : 0}" stroke="#fff" stroke-opacity="${aan ? .9 : .3}" ${aan && soort(c) === 'agent' ? 'stroke-dasharray="4 3"' : ''}/>
        ${aan && !doel ? icoonIn(soort(c) === 'agent' ? 'vonk' : soort(c) === 'org' ? 'zuil' : 'mensen', c.x, c.y, 18, '#fff') : ''}`; }).join('') +
      `${icoonIn('ster', 0, 0, 20, '#fff')}<text y="-150" class="lbl">elke cel zelfstandig, verbonden rond een doel</text><text y="168" class="lbl">gestippeld: AI-agent · zuil: organisatie</text>`;
  },
  vioras: k => {
    /* Drie lagen, drie verantwoordelijkheden: de bibliotheek beschrijft de werkstroom, Vioras voert hem uit
       (RACI per stap, één menselijke goedkeuring), de spine registreert wat gebeurde. */
    const stappen = [['R', 'uitvoeren'], ['C', 'raadplegen'], ['A', 'goedkeuren'], ['R', 'uitvoeren'], ['I', 'informeren']];
    const pos = stappen.map((_, i) => ({ x: -130 + i * 65, y: i % 2 ? 22 : -22 }));
    const pijlen = pos.slice(1).map((q, i) => `<line x1="${f(pos[i].x + 22)}" y1="${f(pos[i].y)}" x2="${f(q.x - 22)}" y2="${f(q.y)}" marker-end="url(#vpijl)"/>`).join('');
    const laag = (id, y, tekst) => `<circle cx="-162" cy="${y - 4}" r="5" fill="${systeem(id).kleur}" stroke="#fff"/><text x="-150" y="${y}" class="lbl" style="text-anchor:start"><tspan font-weight="800">${esc(systeem(id).naam.replace('The ', ''))}</tspan> · ${tekst}</text>`;
    const verbind = pos.map(p => `<line x1="${f(p.x)}" y1="-114" x2="${f(p.x)}" y2="${f(p.y - 22)}"/><line x1="${f(p.x)}" y1="102" x2="${f(p.x)}" y2="124"/>`).join('');
    return `<defs><marker id="vpijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#fff"/></marker></defs>
      ${laag('lantern-library', -156, 'protocol en werkstroomdefinitie')}
      <g fill="none" stroke="#fff" stroke-opacity=".7" stroke-dasharray="3 3">${pos.map(p => `<circle cx="${f(p.x)}" cy="-124" r="9"/>`).join('')}</g>
      <g stroke="#fff" stroke-opacity=".25" stroke-dasharray="2 4">${verbind}</g>
      ${laag('vioras', -84, 'actieve uitvoering')}
      <g stroke="#fff" stroke-opacity=".6" stroke-width="2">${pijlen}</g>
      ${pos.map((p, i) => { const [rol, wat] = stappen[i], mens = rol === 'A';
        return `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="21" fill="${mens ? PARTIJ.accent : k}" fill-opacity="${mens ? .9 : .55}" stroke="#fff" stroke-opacity=".8"/>
          <text x="${f(p.x)}" y="${f(p.y + 5)}" class="rol">${rol}</text><text x="${f(p.x)}" y="${f(p.y + (i % 2 ? 42 : -32))}" class="lbl">${wat}</text>`; }).join('')}
      <text y="94" class="lbl">R voert uit · A beslist (oranje: een mens) · C denkt mee · I wordt geïnformeerd</text>
      <line x1="-155" y1="130" x2="155" y2="130" stroke="#fff" stroke-opacity=".5"/>
      <g fill="#fff" stroke="none">${pos.map(p => `<rect x="${f(p.x - 3)}" y="124" width="6" height="12" rx="1"/>`).join('')}</g>
      ${laag('trust-spine', 164, 'registratie van gebeurtenissen')}`;
  }
};
const visual = s => `<svg class="sysvisual" viewBox="-180 -180 360 370" role="img" aria-label="${esc(s.naam)}: ${esc(s.concept)}">${VISUALS[s.id](s.kleur)}</svg>`;

/* Vijf niveaus op één spiraal: elk niveau bouwt voort op het vorige. */
function tekenNiveauSpiraal(n) {
  const pad = [], punten = [];
  for (let t = 0; t <= 1.0001; t += .02) { const h = -Math.PI / 2 + t * 2.2 * Math.PI, r = 14 + 100 * t; pad.push(`${f(r * Math.cos(h))} ${f(r * Math.sin(h))}`); }
  for (let i = 0; i < n; i++) { const t = i / (n - 1), h = -Math.PI / 2 + t * 2.2 * Math.PI, r = 14 + 100 * t; punten.push([r * Math.cos(h), r * Math.sin(h), i]); }
  return `<path d="M${pad.join('L')}" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 5"/>
    ${punten.map(([x, y, i]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(9 + i * 2.5)}" fill="${i === n - 1 ? PARTIJ.accent : PARTIJ.blauw}" fill-opacity="${f(.35 + i * .15)}"/><text x="${f(x)}" y="${f(y + 4.5)}">${i + 1}</text>`).join('')}`;
}
function tekenOntplooiing() {
  const O = C.ontplooiing;
  $('aiBoodschap').textContent = O.boodschap;
  $('aiWet').textContent = O.wet;
  $('aiNuance').textContent = O.nuance;
  $('aiMacht').innerHTML = `<b>${esc(O.macht)}</b> <a href="${adres(systeem('trust-spine'))}">Daarom bestaat The Trust Spine</a>.`;
  $('aiReproduceerbaar').textContent = O.reproduceerbaar;
  $('aiWetLinks').innerHTML = ['avg', 'aiAct'].map(k => `<li><a href="${esc(CHAOS_LINKS[k].url)}" rel="noopener">${esc(CHAOS_LINKS[k].titel)}</a></li>`).join('');
  $('aiNiveauSpiraal').innerHTML = tekenNiveauSpiraal(O.niveaus.length);
  $('aiNiveaus').innerHTML = O.niveaus.map(([n, u]) => `<li><b>${esc(n)}</b><span>${esc(u)}</span></li>`).join('');
  $('aiNiveauNoot').textContent = O.niveauNoot;
  $('aiOntVraag').textContent = O.voorbeeld.vraag;
  $('aiPerspectieven').innerHTML = O.voorbeeld.perspectieven.map(([t, u], i) => `<article class="perspectief p${i}"><h4>${esc(t)}</h4><p>${esc(u)}</p></article>`).join('');
  $('aiOnderzoek').innerHTML = `${esc(O.voorbeeld.onderzoek)} <a href="${esc(CHAOS_LINKS.dossier.url)}" rel="noopener">${esc(CHAOS_LINKS.dossier.titel)}</a>`;
  $('aiMeerwaarde').innerHTML = O.meerwaarde.map(m => `<li>${esc(m)}</li>`).join('');
  $('aiVanNaar').innerHTML = C.systemen.map(s => `<li style="--sys:${s.kleur}"><a href="${adres(s)}"><span class="sysic">${icoon(s.icoon)}</span><span><b>${esc(s.naam)}</b><span>van ${esc(s.vannaar[0])} naar <b>${esc(s.vannaar[1])}</b></span></span></a></li>`).join('');
  $('aiToetsIntro').textContent = O.toetsing.intro;
  $('aiToetsSoorten').innerHTML = O.toetsing.soorten.map(([t, u]) => `<li><b>${esc(t)}</b><span>${esc(u)}</span></li>`).join('');
  $('aiToetsSlot').innerHTML = `${esc(O.toetsing.slot)} <a href="#laboratorium">Naar het laboratorium</a>.`;
  $('aiOntSlot').textContent = O.slot;
}

/* ---------- Portaal ---------- */
function tekenPortaal() {
  $('aiTitel').textContent = C.hero.titel;
  $('aiVraag').textContent = C.hero.vraag;
  $('aiIntro').textContent = C.hero.intro;
  $('aiGrens').textContent = C.hero.grens;
  tekenHeroVeld();

  $('aiPijnIntro').textContent = C.pijnen.intro;
  $('aiPijnen').innerHTML = C.pijnen.items.map(p => `<article class="pijn">
    <div class="kop-ic">${icoon(p.icoon)}<h3>${esc(p.titel)}</h3></div>
    <ol class="pijnketen" aria-label="Hoe het kan doorwerken">${p.keten.map(k => `<li>${esc(k)}</li>`).join('')}</ol>
    <p>${esc(p.tekst)}</p><p class="gevolg">${esc(p.gevolg)}</p>
    ${p.link ? `<a class="visielink" href="${esc(p.link[1])}">${esc(p.link[0])} ${icoon('pijl')}</a>` : ''}</article>`).join('');
  $('aiPijnSlot').textContent = C.pijnen.slot;

  $('aiSpanningen').innerHTML = C.spanningen.map(([a, b, t]) => `<div class="spanning"><div class="paar"><span>${esc(a)}</span><i></i><span>${esc(b)}</span></div><p>${esc(t)}</p></div>`).join('');

  $('aiChaosIntro').textContent = C.chaos.intro;
  $('aiChaosNaam').textContent = C.chaos.naam;
  $('aiFuncties').textContent = C.chaos.functies;
  $('aiVerantwoordelijk').innerHTML = C.verantwoordelijkheden.map(([wat, id]) => { const s = systeem(id); return `<tr><td>${esc(wat)}</td><td><a href="${adres(s)}" style="--sys:${s.kleur}">${esc(s.naam)}</a></td></tr>`; }).join('');
  $('aiVerantwoordelijkNoot').textContent = C.verantwoordelijkhedenNoot;
  tekenConstellatie();
  $('aiSystemen').innerHTML = C.systemen.map(s => `<li style="--sys:${s.kleur}"><a href="${adres(s)}">
    <span class="sysic">${icoon(s.icoon)}</span><span><b>${esc(s.naam)}</b><span class="kern">${esc(s.kern)}</span><span>${esc(s.zin)}</span></span>${icoon('pijl')}</a></li>`).join('');

  $('aiSamenVraag').textContent = C.samen.vraag;
  $('aiSamenSlot').innerHTML = `${esc(C.samen.intro)}</p><p class="pijnslot">${esc(C.samen.slot)}</p><p class="klein">${esc(C.samen.wijsheid)}</p><p class="klein">${esc(C.samen.demonstratie[0])} <a href="${esc(C.samen.demonstratie[2])}">${esc(C.samen.demonstratie[1])}</a>.` + tekenSamen();
  $('aiSamen').innerHTML = C.systemen.map(s => `<li style="--sys:${s.kleur}"><span class="sysic">${icoon(s.icoon)}</span><span><a href="${adres(s)}"><b>${esc(s.naam)}</b></a> ${esc(C.samen.rollen[s.id])}</span></li>`).join('');

  tekenOntplooiing();
  $('aiLagen').innerHTML = C.lagen.map(l => `<li${l.volgende ? ' class="volgende"' : ''}><b>${esc(l.titel)}</b>${l.volgende || CHAOS_MATURITEIT[l.niveau] === l.titel ? '' : maturiteitLabel(l.niveau)}<span>${esc(l.tekst)}</span></li>`).join('');
  $('aiRelatie').innerHTML = `${esc(C.relatieNoot)} <a href="#st-mandaat">Een mandaat als brug</a>.`;
}

/* Waar we vandaag staan: hooguit twee bouwstenen per systeem, elk met zijn eigen maturiteit. */
const bouwsteen = b => `<li><div><b>${b.url ? `<a href="${esc(b.url)}" rel="noopener">${esc(b.naam)}</a>` : esc(b.naam)}</b>
  ${maturiteitLabel(b.maturiteit)}</div>
  <span>${esc(b.wat)}${b.beperking ? ` <i>${esc(b.beperking)}</i>` : ''}</span></li>`;
const Inventaris = id => `<ul class="inventaris">${CHAOS_INVENTARIS.filter(b => b.systeem === id).map(bouwsteen).join('')}</ul>
  <p class="klein">Er is meer werk in opbouw. We tonen alleen wat we konden nagaan, op ${esc(datum(CHAOS_INVENTARIS_DATUM))}.</p>`;

/* ---------- Onepager: één sjabloon voor elk systeem ---------- */
const lijst = items => `<ul class="sysgedrag">${items.map(([t, u]) => `<li><b>${esc(t)}</b><span>${esc(u)}</span></li>`).join('')}</ul>`;
function onepager(s, i) {
  const vorige = C.systemen[(i + 4) % 5], volgende = C.systemen[(i + 1) % 5];
  const extra = s.soorten ? `<div class="band"><div class="wrap"><h2>Wat voor kennis is het?</h2><p>De bibliotheek houdt soorten kennis uit elkaar, zodat je altijd weet wat je leest.</p>${lijst(s.soorten)}</div></div>`
    : s.onderscheid ? `<div class="band"><div class="wrap"><h2>Drie dingen die we uit elkaar houden</h2>${lijst(s.onderscheid)}</div></div>` : '';
  return `<section class="view ai chaossysteem" id="ai-${esc(s.id)}" data-pijler="programma" style="--sys:${s.kleur}">
  <div class="band hero syshero"><div class="wrap held">
    <div>
      <nav class="kruimel" aria-label="Kruimelpad"><a href="#programma">Programma</a> <span aria-hidden="true">›</span> <a href="#ai-chaos">Onze AI-visie</a> <span aria-hidden="true">›</span> <span>${esc(s.naam)}</span></nav>
      <p class="badge licht">${icoon(s.icoon)} ${esc(s.kern)}</p>
      <h1>${esc(s.naam)}</h1>
      <p class="lead aivraag">${esc(s.vraag)}</p>
      <p>${esc(s.zin)}</p>
      <a class="herolink klein" href="#ai-${esc(s.id)}-stand">Waar we vandaag staan</a>
    </div>
    ${visual(s)}
  </div></div>
  <div class="band"><div class="wrap twee">
    <div><h2>Waarom het bestaat</h2><p>${esc(s.waarom)}</p>
      ${s.naamHerkomst ? `<h3>Waar de naam vandaan komt</h3><p>${esc(s.naamHerkomst)}</p>` : ''}</div>
    <div><h2>Wat het is</h2><p>${esc(s.identiteit)}</p>
      <aside class="sysvannaar"><p class="klein">Verder dan de wet</p><p><b>Van ${esc(s.vannaar[0])} naar ${esc(s.vannaar[1])}.</b> ${esc(s.vannaar[2])}</p><a class="visielink" href="#ai-ontplooiing">Van wettelijke bescherming naar ontplooiing ${icoon('pijl')}</a></aside></div>
  </div></div>
  ${extra}
  <div class="band zacht"><div class="wrap twee">
    <div><h2>De spanning die het helpt dragen</h2><div class="spanning"><div class="paar"><span>${esc(s.spanning[0])}</span><i></i><span>${esc(s.spanning[1])}</span></div><p>${esc(s.spanning[2])}</p></div></div>
    <div><h2>Primaire verantwoordelijkheid</h2><p class="klein">${esc(s.kern)}.</p>${lijst(s.verantwoordelijk)}</div>
  </div></div>
  <div class="band"><div class="wrap twee">
    <div><h2>Een voorbeeld</h2><article class="sysvoorbeeld"><h3>${esc(s.voorbeeld.titel)}</h3><p>${esc(s.voorbeeld.tekst)}</p></article></div>
    <div><h2>Grenzen die het bewaakt</h2><ul class="sysgrenzen">${s.grenzen.map(g => `<li>${icoon('schild')}<span>${esc(g)}</span></li>`).join('')}</ul></div>
  </div></div>
  <div class="band zacht"><div class="wrap">
    <h2>Samen met de andere vier</h2>
    <ul class="sysrelaties">${C.systemen.filter(o => o.id !== s.id).map(o => `<li style="--sys:${o.kleur}"><a href="${adres(o)}"><span class="sysic">${icoon(o.icoon)}</span><b>${esc(o.naam)}</b><span>${esc(s.relaties[o.id])}</span></a></li>`).join('')}</ul>
  </div></div>
  <div class="band" id="ai-${esc(s.id)}-stand"><div class="wrap">
    <h2>Waar we vandaag staan</h2>
    ${Inventaris(s.id)}
    ${s.bescherming ? `<p>${s.bescherming.map(([t, link]) => link ? `<a href="${esc(CHAOS_LINKS[link].url)}" rel="noopener">${esc(t)}</a>` : esc(t)).join('')}</p>` : ''}
    <h3>Verwant op deze site</h3><ul class="syslinks">${s.verwant.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul>
  </div></div>
  <div class="band donker"><div class="wrap rij" style="justify-content:space-between">
    <p class="klein">Elke systeempagina volgt dezelfde opbouw: waarom, wat, verantwoordelijkheid, spanning, voorbeeld, grenzen, relaties en waar we staan. Dezelfde vorm op elke schaal, naar <a href="${esc(CHAOS_LINKS.blueprint.url)}" rel="noopener">de Living Fibonacci Blueprint</a>.</p>
    <div class="rij"><a class="btn" href="${adres(vorige)}">‹ ${esc(vorige.naam)}</a><a class="btn vol" href="#ai-chaos">Alle vijf</a><a class="btn" href="${adres(volgende)}">${esc(volgende.naam)} ›</a></div>
  </div></div>
</section>`;
}

tekenPortaal();
$('ai-visie').insertAdjacentHTML('afterend', C.systemen.map(onepager).join('\n'));
}
