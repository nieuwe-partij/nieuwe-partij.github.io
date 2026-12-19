/*
 * Laboratorium: experiment collectieve intelligentie (fictieve bijdragen).
 * Een eigen idee blijft alleen in het geheugen van deze pagina; niets wordt opgeslagen of verstuurd.
 * Los van de partijfunctionaliteit; leest enkel config, data en componenten.
 */
{
const $ = id => document.getElementById(id);

const PUNTEN_MET_DATA = Object.keys(BIJDRAGEN);
let cPunt = PUNTEN_MET_DATA[0];
const eigenIdeeen = {};  // { programmapunt: [{ tekst, cluster }] } — nooit opgeslagen of verstuurd
const NIEUW = 'nieuw';

function plaatsIdee(tekst, punt) {
  const laag = tekst.toLowerCase();
  let beste = null, score = 0;
  for (const c of BIJDRAGEN[punt].clusters) {
    const s = c.trefwoorden.filter(w => laag.includes(w)).length;
    if (s > score) { beste = c; score = s; }
  }
  return beste ? beste.id : NIEUW;
}

function tekenGroeimodel() {
  const totaal = PUNTEN_MET_DATA.reduce((n, p) => n + BIJDRAGEN[p].clusters.reduce((m, c) => m + c.bijdragen.length, 0) + (eigenIdeeen[p]?.length || 0), 0);
  const stippen = Array.from({ length: totaal }, (_, i) => {
    const hoek = i * 2.39996, r = 128 + (i % 3) * 9;  // gulden hoek: gelijkmatig verspreid
    return `<circle cx="${(160 + r * Math.cos(hoek)).toFixed(1)}" cy="${(160 + r * Math.sin(hoek)).toFixed(1)}" r="3.2" class="stip"/>`;
  }).join('');
  const richtingen = PROGRAMMA.map((pp, i) => {
    const hoek = -Math.PI / 2 + i * Math.PI / 3;
    return `<circle cx="${(160 + 88 * Math.cos(hoek)).toFixed(1)}" cy="${(160 + 88 * Math.sin(hoek)).toFixed(1)}" r="7" class="richting"><title>${esc(pp.titel)}</title></circle>`;
  }).join('');
  $('groeiRingen').innerHTML = `<circle cx="160" cy="160" r="146" class="ring buiten"/><circle cx="160" cy="160" r="88" class="ring midden"/>${stippen}${richtingen}
    <circle cx="160" cy="160" r="52" class="kern"/>
    <text x="160" y="156" class="kt">13 principes</text><text x="160" y="173" class="ks">blijven</text>
    <text x="160" y="99" class="rt">6 richtingen</text>
    <text x="160" y="-8" class="bt">${totaal} bijdragen: de invulling groeit</text>`;
}

function tekenCollectief() {
  const data = BIJDRAGEN[cPunt];
  $('cVraag').textContent = data.vraag;
  $('cPunten').innerHTML = PUNTEN_MET_DATA.map(id => `<button type="button" data-punt="${esc(id)}" aria-pressed="${id === cPunt}">${esc(programmapunt(id).titel)}</button>`).join('');
  const eigen = eigenIdeeen[cPunt] || [];
  const groepen = data.clusters.map(c => ({ ...c, eigen: eigen.filter(e => e.cluster === c.id).map(e => e.tekst) }));
  const nieuw = eigen.filter(e => e.cluster === NIEUW).map(e => e.tekst);
  const max = Math.max(...groepen.map(g => g.bijdragen.length + g.eigen.length), nieuw.length, 1);
  const kaart = (titel, items, eigenItems, principes, minderheid, isNieuw) => {
    const n = items.length + eigenItems.length;
    return `<article class="cluster ${minderheid ? 'minderheid' : ''} ${eigenItems.length ? 'met-eigen' : ''} ${isNieuw ? 'nieuw' : ''}">
      <header><h3>${esc(titel)}</h3><span class="klein">${n} ${n === 1 ? 'bijdrage' : 'bijdragen'}</span></header>
      <span class="balk"><i style="width:${(n / max) * 100}%"></i></span>
      ${minderheid ? '<p class="minder">Minderheidsstandpunt: blijft zichtbaar, ook als weinig mensen het delen.</p>' : ''}
      ${isNieuw ? '<p class="minder">Past bij geen bestaande groep. Een mens bekijkt of dit een nieuwe groep wordt.</p>' : ''}
      <ul>${eigenItems.map(t => `<li class="eigen"><b>Jouw idee:</b> ${esc(t)}</li>`).join('')}${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      ${principes.length ? `<div class="toets"><span class="klein">Getoetst aan</span><div class="chips">${principes.map(PrincipleChip).join('')}</div></div>` : ''}
    </article>`;
  };
  $('cClusters').innerHTML = groepen.map(g => kaart(g.titel, g.bijdragen, g.eigen, g.principes, g.minderheid, false)).join('') +
    (nieuw.length ? kaart('Nog niet gegroepeerd', [], nieuw, [], false, true) : '');
  tekenGroeimodel();
}
$('cPunten').addEventListener('click', e => { const b = e.target.closest('[data-punt]'); if (b) { cPunt = b.dataset.punt; $('cMelding').hidden = true; tekenCollectief(); } });
$('cForm').addEventListener('submit', e => {
  e.preventDefault();
  const tekst = $('cIdee').value.trim();
  if (tekst.length < 5) { $('cMelding').hidden = false; $('cMelding').textContent = 'Schrijf je idee in een zin.'; return; }
  const cluster = plaatsIdee(tekst, cPunt);
  (eigenIdeeen[cPunt] ||= []).push({ tekst, cluster });
  const groep = BIJDRAGEN[cPunt].clusters.find(c => c.id === cluster);
  $('cMelding').hidden = false;
  $('cMelding').textContent = groep ? `Je idee is bij de groep "${groep.titel}" geplaatst.` : 'Je idee past nog bij geen groep; het staat apart tot een mens het bekijkt.';
  $('cIdee').value = '';
  tekenCollectief();
});
tekenCollectief();
}
