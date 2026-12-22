/*
 * Herbruikbare componenten: functies die gegevens omzetten in HTML.
 * Alle tekst uit de configuratie gaat door esc(), ook al schrijven we die zelf.
 */
/* esc, fmt, euro, datum en Balk staan in js/basis.js, gedeeld met het ontwerpportaal en het labo. */

const principe = id => PRINCIPES.find(p => p.id === id);
const programmapunt = id => PROGRAMMA.find(p => p.id === id);
const onderzoekslijn = id => ONDERZOEK.find(o => o.id === id);

/* De stand van een vereiste of een stap: één woord en één icoon, overal hetzelfde (bord, legende, transparantie). */
const STAND = { gedaan: { label: 'Gedaan', icoon: 'vink' }, bezig: { label: 'Bezig', icoon: 'spiraal' }, open: { label: 'Nog te doen', icoon: 'klok' } };

function StatusIndicator(sleutel, soort = 'onderzoek', eigenLabel) {
  const label = eigenLabel || (soort === 'onderzoek' ? STATUSSEN[sleutel]?.label : STAND[sleutel]?.label);
  const uitleg = soort === 'onderzoek' ? STATUSSEN[sleutel]?.uitleg : '';
  return `<span class="status s-${esc(sleutel)}" title="${esc(uitleg)}">${esc(label || sleutel)}</span>`;
}

/* `metUitgever: false` binnen een groep die de uitgever al als kop draagt. */
function EvidenceReference(bronId, { metUitgever = true } = {}) {
  const b = BRONNEN[bronId];
  if (!b) return '';
  return `<a class="bron" href="${esc(b.url)}" rel="noopener">${icoon('link')}<span>${metUitgever ? esc(b.uitgever) + ': ' : ''}${esc(b.titel)}<small>geraadpleegd op ${esc(datum(b.geraadpleegd))}</small></span></a>`;
}

/* Alle bronnen, gegroepeerd per uitgever, elk onder een uitklapper. */
function BronnenPerUitgever() {
  const groepen = new Map();
  for (const id of Object.keys(BRONNEN)) groepen.set(BRONNEN[id].uitgever, [...(groepen.get(BRONNEN[id].uitgever) || []), id]);
  return [...groepen].map(([uitgever, ids]) => `<details class="bronnengroep"><summary>${esc(uitgever)}</summary>${ids.map(id => EvidenceReference(id, { metUitgever: false })).join('')}</details>`).join('');
}

/* Martine: de eerste vermelding in een tekst linkt naar de uitleg van de FOD, zodat je kunt nalezen wat ze betekent.
 * Krijgt al ontsnapte HTML. Een vaste link in de HTML draagt data-martine en krijgt dezelfde bestemming. */
const MARTINE_BRON = 'fod-martine-kiezer';
const metMartine = html => html.replace(/\bMartine\b/, `<a href="${esc(BRONNEN[MARTINE_BRON].url)}" rel="noopener">Martine</a>`);

/* Handtekenvak: tekenen met muis, pen of vinger. De lijnen staan relatief bewaard, zodat ze een andere
 * breedte of grootte overleven. Geeft { leeg, wis, voorbeeld } terug; elke lijn meldt zich met een input-event. */
function Handtekenvak(vak) {
  const doek = vak.querySelector('canvas'), ctx = doek.getContext('2d');
  let lijnen = [], bezig = null;
  const teken = () => {
    const { width: w, height: h } = doek.getBoundingClientRect(), dpr = devicePixelRatio || 1;
    doek.width = w * dpr; doek.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineWidth = 2; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = getComputedStyle(vak).color;
    lijnen.forEach(l => { ctx.beginPath(); l.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x * w, y * h)); ctx.stroke(); });
    vak.classList.toggle('getekend', lijnen.length > 0);
  };
  const punt = e => { const r = doek.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  doek.addEventListener('pointerdown', e => { doek.setPointerCapture(e.pointerId); bezig = [punt(e)]; lijnen.push(bezig); teken(); });
  doek.addEventListener('pointermove', e => { if (bezig) { bezig.push(punt(e)); teken(); } });
  const stop = () => { if (bezig) { bezig = null; vak.dispatchEvent(new Event('input')); } };
  doek.addEventListener('pointerup', stop); doek.addEventListener('pointercancel', stop);
  new ResizeObserver(teken).observe(doek);
  return {
    leeg: () => !lijnen.length,
    wis() { lijnen = []; teken(); },
    /* Een testhandtekening: een golvende lijn, geen echte. */
    voorbeeld() { lijnen = [Array.from({ length: 60 }, (_, i) => { const t = i / 59; return [0.12 + 0.7 * t, 0.6 - 0.14 * Math.sin(t * 13) * (1 - t * 0.6)]; })]; teken(); }
  };
}

/* Gemeentekeuze: een veld met een eigen lijst suggesties uit alle gemeenten (data/gemeenten-kieskringen.js).
 * Geen <datalist>: niet elke browser toont daar een lijst bij. Pijltjes kiezen, Enter neemt over, Escape sluit.
 * Een keuze vult het veld en meldt zich met een input-event. bij(naam) geeft een korte toelichting per suggestie. */
function Gemeentekeuze(veld, bij = () => '') {
  const zonder = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const namen = GEMEENTEN.map(([n]) => [n, zonder(n)]);
  const lijst = Object.assign(document.createElement('ul'), { id: veld.id + 'Lijst', className: 'keuzelijst', hidden: true });
  lijst.setAttribute('role', 'listbox');
  veld.after(lijst);
  Object.entries({ role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': 'false', 'aria-controls': lijst.id }).forEach(([a, w]) => veld.setAttribute(a, w));
  let treffers = [], actief = -1;
  const wijs = i => {
    actief = i;
    [...lijst.children].forEach((li, j) => li.setAttribute('aria-selected', j === i));
    if (i < 0) return veld.removeAttribute('aria-activedescendant');
    veld.setAttribute('aria-activedescendant', lijst.children[i].id);
    lijst.children[i].scrollIntoView({ block: 'nearest' });
  };
  const open = aan => { lijst.hidden = !aan; veld.setAttribute('aria-expanded', aan); if (!aan) wijs(-1); };
  const zoek = () => {
    const q = zonder(veld.value.trim());
    treffers = q ? [...namen.filter(([, z]) => z.startsWith(q)), ...namen.filter(([, z]) => !z.startsWith(q) && z.includes(q))].slice(0, 8).map(([n]) => n) : [];
    if (treffers.length === 1 && zonder(treffers[0]) === q) treffers = [];
    lijst.innerHTML = treffers.map((n, i) => `<li role="option" id="${lijst.id}${i}" aria-selected="false"><span>${esc(n)}</span><span class="klein">${esc(bij(n))}</span></li>`).join('');
    actief = -1; open(treffers.length > 0);
  };
  const kies = i => { veld.value = treffers[i]; open(false); veld.dispatchEvent(new Event('input', { bubbles: true })); };
  /* Alleen wie zelf typt, krijgt suggesties; een keuze of testgegevens openen de lijst niet opnieuw. */
  veld.addEventListener('input', e => { if (e.isTrusted) zoek(); });
  veld.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (lijst.hidden) zoek();
      const n = treffers.length, stap = e.key === 'ArrowDown' ? 1 : -1;
      if (n) wijs(actief < 0 ? (stap > 0 ? 0 : n - 1) : (actief + stap + n) % n);
    } else if (e.key === 'Enter' && !lijst.hidden && actief >= 0) { e.preventDefault(); kies(actief); }
    else if (e.key === 'Escape' && !lijst.hidden) { e.preventDefault(); open(false); }
  });
  veld.addEventListener('blur', () => open(false));
  /* Klikken in de lijst houdt de focus in het veld, zodat blur de lijst niet eerst sluit. */
  lijst.addEventListener('mousedown', e => e.preventDefault());
  lijst.addEventListener('click', e => { const li = e.target.closest('li'); if (li) kies([...lijst.children].indexOf(li)); });
}

function ProgressIndicator({ label, waarde, doel, sleutel, gekozen }) {
  const nvt = !doel;
  const tekst = nvt ? 'n.v.t.' : `${fmt(waarde)} / ${fmt(doel)}`;
  return `<div class="voortgang ${nvt ? 'nvt' : ''} ${waarde >= doel && !nvt ? 'gehaald' : ''} ${gekozen ? 'gekozen' : ''}" data-k="${esc(sleutel)}" role="button" tabindex="0" aria-label="${esc(label)}: ${esc(tekst)}">
    <span>${esc(label)}</span>${Balk(nvt ? 0 : waarde, doel)}<span class="getal">${esc(tekst)}</span></div>`;
}

function PrincipleChip(id) {
  const p = principe(id);
  return p ? `<button type="button" class="chip" data-principe="${esc(p.id)}">${icoon(p.icoon)}${esc(p.naam)}</button>` : '';
}

/* Tegel: icoon en naam in een keuzevak; het detail staat in het vak ernaast. Eén tegel voor principes en pijlers.
 * `prefix` maakt het id (principe-waarheid, samenleving-recht-en-justitie): een adres met dat id kiest de tegel.
 * `wacht`: de inhoud volgt nog; de tegel staat gestippeld, zoals een leeg aanbod. */
function Tegel(i, prefix, titel = '', wacht = false) {
  return `<button type="button" class="principe kort${wacht ? ' wacht' : ''}" data-kies="${esc(i.id)}" aria-pressed="false" id="${prefix}-${esc(i.id)}"${titel ? ` title="${esc(titel)}"` : ''}>
    ${icoon(i.icoon)}<b>${esc(i.naam)}</b></button>`;
}
const PrincipleCard = p => Tegel(p, 'principe', p.betekenis);

/* Een pijler van een samenleving (config/samenleving.js). */
const samenlevingspijler = id => SAMENLEVING.find(z => z.id === id);
const pijlerVanPrincipe = id => SAMENLEVING.find(z => z.principes.includes(id));

/* Keuzevak: tegels en één detailvak. Alles wordt één keer getekend en gestapeld; het vak neemt
 * de hoogte van het langste detail. Een keuze wisselt alleen klassen, dus het kader beweegt niet.
 * Tegels dragen data-kies. Geeft een functie terug die een keuze toont. */
function Keuzevak(rooster, stapel, items, sleutel, tegel, detail, opKeuze) {
  rooster.innerHTML = items.map(tegel).join('');
  stapel.innerHTML = items.map(i => `<div class="laag" data-voor="${esc(sleutel(i))}">${detail(i)}</div>`).join('');
  rooster.addEventListener('click', e => { const b = e.target.closest('[data-kies]'); if (b) opKeuze(b.dataset.kies); });
  return id => {
    rooster.querySelectorAll('[data-kies]').forEach(b => { const aan = b.dataset.kies === String(id); b.classList.toggle('gekozen', aan); b.setAttribute('aria-pressed', aan); });
    stapel.querySelectorAll(':scope>.laag').forEach(l => l.classList.toggle('aan', l.dataset.voor === String(id)));
  };
}

const STAND_VOORSTEL = { ontwerp: 'Ontwerpvoorstel', goedgekeurd: 'Partijstandpunt' };
const systeem = id => SYSTEMEN.find(s => s.id === id);

/* Een van de vijf ondersteunende systemen, als label met zijn rol. */
function SystemChip(id) {
  const s = systeem(id);
  return s ? `<span class="systeem" title="${esc(s.wat)}">${icoon(s.icoon)}${esc(s.naam)}<small>${esc(s.rol)}</small></span>` : '';
}

/* Een concreet voorstel binnen een programmapunt: wat het is, waaruit het bestaat, hoe we het evalueren. */
function ProposalItem(v) {
  return `<div class="voorstel" id="voorstel-${esc(v.id)}">
    <div class="rij">${StatusIndicator(v.status, 'stand', STAND_VOORSTEL[v.status])}<b>${esc(v.titel)}</b></div>
    <p>${esc(v.samenvatting)}</p>
    ${v.onderdelen.length ? `<ul>${v.onderdelen.map(o => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
    <p><span class="klein">Evaluatie:</span> ${esc(v.evaluatie)}</p>
    <div class="chips" aria-label="Ondersteunende systemen">${v.systemen.map(SystemChip).join('')}</div>
  </div>`;
}


/* Vlakken: binnen elk detail van een keuzevak wisselt een segmentknop (data-laag) tussen .vlak[data-vlak].
 * Alle vlakken liggen gestapeld, dus ook hier beweegt het kader niet. */
function Vlakken(stapel, knoppen, begin) {
  const toon = laag => {
    stapel.querySelectorAll('.vlak').forEach(v => v.classList.toggle('aan', v.dataset.vlak === laag));
    knoppen.querySelectorAll('[data-laag]').forEach(b => b.setAttribute('aria-pressed', b.dataset.laag === laag));
  };
  knoppen.addEventListener('click', e => { const b = e.target.closest('[data-laag]'); if (b) toon(b.dataset.laag); });
  toon(begin);
}

/* Spanning: twee woorden met een oranje lijn ertussen, de bemiddeling gecentreerd eronder.
 * [links, rechts, bemiddeling, link?]. Richtlijnen: design/deur.html#component/spanning. */
function Tension([a, b, tekst, link]) {
  return `<div class="spanning"><p class="paar"><span>${esc(a)}</span><i aria-hidden="true"></i><span>${esc(b)}</span></p>
    <p class="bemiddeling">${esc(tekst)}${link ? ` <a href="${esc(link)}">Hoe we dat binden</a>` : ''}</p></div>`;
}

/* Doorgang: de enige vorm voor "verder lezen" (css/site.css). links = onder een zin; stand = korte tekst ernaast. */
function Doorgang(href, tekst, { tip, links, stand, attr = '' } = {}) {
  return `<p class="doorgang${links ? ' links' : ''}"><a href="${esc(href)}"${tip ? ` data-tip="${esc(tip)}"` : ''}${attr}>${esc(tekst)}${icoon('pijl')}</a>${stand ? `<span class="stand">${esc(stand)}</span>` : ''}</p>`;
}

/* Slotband: de donkere afsluiting van een pagina, met ten hoogste drie wegen verder (config/sloten.js). */
function SlotBand(s) {
  return `<div class="wrap">
    <div class="kop-ic">${s.icoon ? icoon(s.icoon) : ''}<h2>${esc(s.titel)}</h2></div>${s.intro ? `<p>${esc(s.intro)}</p>` : ''}
    <div class="drie">${s.wegen.map(([href, ic, titel, tekst, meer]) => `<a class="leerkaart" href="${esc(href)}">${icoon(ic)}<h3>${esc(titel)}</h3><p>${esc(tekst)}</p><span class="meer">${esc(meer)}</span></a>`).join('')}</div>
  </div>`;
}

/* Een pijler als tegel in het keuzevak: nummer, titel en kernzin. */
function ProgrammeTile(pp, nr) {
  return `<button type="button" class="pijler" id="punt-${esc(pp.id)}" data-kies="${esc(pp.id)}" aria-pressed="false">
    <span class="pnr">${nr}</span><span><b>${esc(pp.titel)}</b><span>${esc(pp.kop)}</span></span></button>`;
}

/* Het detail van een pijler: intentie vast bovenaan, daaronder twee vlakken. */
function ProgrammeDetail(pp, nr) {
  const lijn = onderzoekslijn(pp.onderzoek);
  const voorstellen = pp.voorstellen.length
    ? pp.voorstellen.map(ProposalItem).join('') + '<p class="klein">Een ontwerpvoorstel, nog geen partijstandpunt. Juridische haalbaarheid, kostprijs en maatschappelijke impact moeten nog onderzocht worden.</p>'
    : '<p class="klein">Nog geen uitgewerkte beleidsvoorstellen. Dit is een richting, geen maatregel.</p>';
  return `<div class="pijler-kop"><p class="boven">Pijler ${nr}</p><h3>${esc(pp.titel)}</h3><p class="intentie">${esc(pp.intentie)}</p>
      ${lijn ? Doorgang(`#lijn-${lijn.id}`, 'Naar de onderzoekslijn in het laboratorium', { links: true, tip: STATUSSEN[lijn.status]?.uitleg, stand: `Stand: ${(STATUSSEN[lijn.status]?.label || lijn.status).toLowerCase()}` }) : ''}</div>
    <div class="vlak" data-vlak="uitdaging"><dl>
      <dt>De uitdaging</dt><dd>${esc(pp.uitdaging)}</dd>
      <dt>Wat technologie en AI kunnen doen</dt><dd>${esc(pp.technologie)}</dd>
      <dt>Menselijke waarborgen</dt><dd>${esc(pp.waarborgen)}</dd>
    </dl><div class="chips" aria-label="Verbonden principes">${pp.principes.map(PrincipleChip).join('')}</div></div>
    <div class="vlak" data-vlak="voorstel">${voorstellen}</div>`;
}

/*
 * Wat een onderzoekslijn al te bieden heeft: altijd dezelfde twee vakjes,
 * gevuld (link) of leeg (gestippeld). Zo zie je meteen wat er is en wat niet.
 */
function ResearchOffers(o) {
  const vak = (icoonNaam, href, label, leeg) => href
    ? `<a class="aanbod aan" href="${esc(href)}">${icoon(icoonNaam)}<span>${esc(label)}</span></a>`
    : `<span class="aanbod uit">${icoon(icoonNaam)}<span>${esc(leeg)}</span></span>`;
  return `<div class="aanbiedingen">
    ${vak('kolf', o.experiment && `#experiment-${o.experiment}`, o.status === 'prototype' ? 'Experiment' : 'Demonstratie', 'Nog geen experiment')}
    ${vak('boek', o.visie && `#${o.visie}`, 'Visie', 'Nog geen visie')}
  </div>`;
}

/* Beknopte kaart met een vaste opbouw; alle details staan in de pop-up (ResearchDetail). */
function ResearchCard(o) {
  return `<article class="onderzoek" id="lijn-${esc(o.id)}">
    <div class="rij">${StatusIndicator(o.status)}${o.rol ? `<span class="rol">${esc(o.rol)}</span>` : ''}</div>
    <h3>${esc(o.titel)}</h3>
    <p class="vraag">${esc(o.vraag)}</p>
    <button type="button" class="meer" data-lijn="${esc(o.id)}" aria-haspopup="dialog">Meer over deze lijn</button>
    ${ResearchOffers(o)}
  </article>`;
}

function ResearchDetail(o) {
  const pp = programmapunt(o.programma);
  return `<div class="rij">${StatusIndicator(o.status)}${o.rol ? `<span class="rol">${esc(o.rol)}</span>` : ''}</div>
    <h2 id="lijnTitel">${esc(o.titel)}</h2>
    <p class="vraag">${esc(o.vraag)}</p>
    <p>${esc(o.beschrijving)}</p>
    ${o.statusNoot ? `<p class="klein">${esc(o.statusNoot)}</p>` : ''}
    <p class="klein">Hoort bij programmapunt: ${pp ? `<a href="#punt-${esc(pp.id)}">${esc(pp.titel)}</a>` : 'nog geen'}</p>
    <div class="chips">${o.principes.map(PrincipleChip).join('')}</div>
    ${ResearchOffers(o)}`;
}

/* Een bron of inspiratie als klikbare kaart: { titel, rol, uitleg, url }. */
function SourceCard(b) {
  return `<a class="bronkaart" href="${esc(b.url)}" rel="noopener"><span class="rol">${esc(b.rol)}</span><b>${esc(b.titel)}</b><span>${esc(b.uitleg)}</span></a>`;
}

/* Wettelijk verplicht of zelf opgelegd: twee soorten grenzen. */
function SoortLabel(sleutel) {
  const s = SOORTEN[sleutel];
  return s ? `<span class="soort soort-${esc(sleutel)}" title="${esc(s.uitleg)}">${esc(s.label)}</span>` : '';
}

/* Een vereiste als kaart op het bord: stand en soort bovenaan, dan wat het is, waarom, en de bron. */
function VereisteItem(v) {
  return `<li class="bordkaart st-${esc(v.status)}"><div class="boven-rij">${StatusIndicator(v.status, 'stand')}${SoortLabel(v.soort)}</div><b>${esc(v.tekst)}</b><p>${metMartine(esc(v.detail))}</p>${v.bron ? EvidenceReference(v.bron) : ''}</li>`;
}
/* Een groep vereisten als baan op het bord, met hoeveel er al gedaan is. */
function VereisteBaan(g) {
  const gedaan = g.items.filter(v => v.status === 'gedaan').length;
  return `<section class="baan"><div class="baan-kop">${icoon(g.icoon)}<h3>${esc(g.titel)}</h3><span class="teller">${gedaan} van ${g.items.length} gedaan</span></div><ul class="bordkaarten">${g.items.map(VereisteItem).join('')}</ul></section>`;
}
