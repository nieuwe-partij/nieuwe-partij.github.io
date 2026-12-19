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
  const kaart = (g, eigenItems, isNieuw) => {
    const n = g.bijdragen.length + eigenItems.length, toets = g.toets || [];
    const spanningen = toets.filter(([, oordeel]) => oordeel === 'spanning');
    return `<article class="cluster ${g.minderheid ? 'minderheid' : ''} ${eigenItems.length ? 'met-eigen' : ''} ${isNieuw ? 'nieuw' : ''}">
      <header><h3>${esc(g.titel)}</h3><span class="klein">${n} ${n === 1 ? 'bijdrage' : 'bijdragen'}</span></header>
      <span class="balk"><i style="width:${(n / max) * 100}%"></i></span>
      ${g.minderheid ? '<p class="minder">Minderheidsstandpunt: blijft zichtbaar, ook als weinig mensen het delen.</p>' : ''}
      ${isNieuw ? '<p class="minder">Past bij geen bestaande groep. Een mens bekijkt of dit een nieuwe groep wordt.</p>' : ''}
      <ul>${eigenItems.map(t => `<li class="eigen"><b>Jouw idee:</b> ${esc(t)}</li>`).join('')}${g.bijdragen.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      ${toets.length ? `<details class="toets"><summary>Toetsing aan de principes <span class="klein">${toets.length - spanningen.length} steunt, ${spanningen.length} spanning</span></summary>
        <p class="stap-kop"><b>1. Relateren</b> <span class="klein">Welke principes zijn relevant?</span></p>
        <div class="chips">${toets.map(([id]) => PrincipleChip(id)).join('')}</div>
        <p class="stap-kop"><b>2. Toetsen</b> <span class="klein">Respecteert de groep die principes?</span></p>
        <ul class="oordelen">${toets.map(([id, oordeel, uitleg]) => `<li class="o-${esc(oordeel)}"><span class="oordeel">${oordeel === 'steunt' ? 'Steunt' : 'Spanning'}</span><span><b>${esc(principe(id)?.naam)}:</b> ${esc(uitleg)}</span></li>`).join('')}</ul>
        ${spanningen.length && g.mediatie ? `<p class="stap-kop"><b>3. Medieren</b> <span class="klein">Wat doen we met de spanning?</span></p><p class="mediatie">${esc(g.mediatie)}</p>` : ''}
        ${eigenItems.length ? '<p class="klein">De toetsing geldt voor de groep, niet automatisch voor jouw idee.</p>' : ''}
      </details>` : ''}
    </article>`;
  };
  $('cClusters').innerHTML = groepen.map(g => kaart(g, g.eigen, false)).join('') +
    (nieuw.length ? kaart({ titel: 'Nog niet gegroepeerd', bijdragen: [] }, nieuw, true) : '');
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
  $('cMelding').textContent = groep ? `Je voorbeeld landt bij de groep "${groep.titel}" geplaatst.` : 'Je voorbeeld past nog bij geen groep; het staat apart tot een mens het bekijkt.';
  $('cIdee').value = '';
  tekenCollectief();
});
tekenCollectief();
}
