/*
 * Opvolging › Onze statuten: wat statuten zijn, de dertien artikels en de vijf dimensies.
 * Tekent de inhoud uit config/governance.js. Geen gedrag buiten weergave en de keuze van een artikel.
 */
{
const $ = id => document.getElementById(id);
const S = STATUTEN;
const dimensie = id => S.dimensies.find(d => d.id === id);

$('stKop').textContent = S.kop;
$('stIntro').textContent = S.intro;
$('stAmbitie').textContent = S.ambitie;
$('stVertrek').textContent = S.vertrek;

/* Dertien artikels als tegels, zoals de principes; het detail toont welke dimensies een artikel draagt. */
let gekozen = S.artikels[0].nr;
function tekenArtikels() {
  $('stArtikels').innerHTML = S.artikels.map(a => `<button type="button" class="principe ${a.nr === gekozen ? 'gekozen' : ''}" id="artikel-${a.nr}" data-artikel="${a.nr}" aria-pressed="${a.nr === gekozen}">
    <span class="pnr">${a.nr}</span>${icoon(a.icoon)}<b>${esc(a.titel)}</b><span>${esc(a.principe)}</span></button>`).join('');
  const a = S.artikels.find(x => x.nr === gekozen);
  const dims = a.dimensies.map(dimensie);
  $('stArtikel').innerHTML = `${icoon(a.icoon)}<p class="klein">Artikel ${a.nr}</p><h3>${esc(a.titel)}</h3><p class="kop">${esc(a.principe)}</p>
    <dl><dt>Wat het regelt</dt><dd>${esc(a.regelt)}</dd>
    <dt>Ondersteunt</dt><dd>${dims.length ? dims.map(d => `<a href="#dimensie-${esc(d.id)}">${esc(d.titel)}</a>`).join(', ') : 'Een formeel artikel: de basis waarop de dimensies rusten.'}</dd></dl>`;
}
$('stArtikels').addEventListener('click', e => { const b = e.target.closest('[data-artikel]'); if (b) { gekozen = Number(b.dataset.artikel); tekenArtikels(); } });
/* Een link als #artikel-8 kiest dat artikel; de routing brengt het in beeld. */
const kiesUitAdres = () => { const m = location.hash.match(/^#artikel-(\d+)$/); if (m && S.artikels.some(a => a.nr === Number(m[1]))) gekozen = Number(m[1]); };
kiesUitAdres();
addEventListener('hashchange', () => { kiesUitAdres(); tekenArtikels(); });
tekenArtikels();

$('stDimensies').innerHTML = S.dimensies.map((d, i) => `<article class="dimensie" id="dimensie-${esc(d.id)}">
  <header><span class="pnr">${i + 1}</span>${icoon(d.icoon)}<div><h3>${esc(d.titel)}</h3><p class="kop">${esc(d.kern)}</p></div></header>
  <p>${esc(d.uitleg)}</p>
  ${d.inspiratie ? `<p class="klein">Wat al werkt: ${esc(d.inspiratie)}.</p>` : ''}
</article>`).join('');
$('stMandaatIntro').textContent = S.mandaat.intro;
$('stMandaat').innerHTML = S.mandaat.voorwaarden.map(t => `<li>${esc(t)}</li>`).join('');
$('stMandaatStand').textContent = S.mandaat.stand;
$('stStand').innerHTML = S.stand.map(t => `<li>${esc(t)}</li>`).join('');
$('stBronnen').innerHTML = S.bronnen.map(SourceCard).join('');
}
