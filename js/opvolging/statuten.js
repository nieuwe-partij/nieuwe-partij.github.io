/*
 * Opvolging › Onze statuten: het gedachtegoed achter de statuten.
 * Tekent de inhoud uit config/governance.js. Geen gedrag buiten weergave.
 */
{
const $ = id => document.getElementById(id);
const S = STATUTEN;

$('stKop').textContent = S.kop;
$('stIntro').textContent = S.intro;
$('stDimensies').innerHTML = S.dimensies.map((d, i) => `<article class="dimensie" id="dimensie-${esc(d.id)}">
  <header><span class="pnr">${i + 1}</span>${icoon(d.icoon)}<div><h3>${esc(d.titel)}</h3><p class="kop">${esc(d.kern)}</p></div></header>
  <p>${esc(d.uitleg)}</p>
  <p class="klein">${d.inspiratie ? `Wat al werkt: ${esc(d.inspiratie)}. ` : ''}Statutenmodel: artikel ${esc(d.artikels)}.</p>
</article>`).join('');
$('stStand').innerHTML = S.stand.map(t => `<li>${esc(t)}</li>`).join('');
$('stBronnen').innerHTML = S.bronnen.map(SourceCard).join('');
}
