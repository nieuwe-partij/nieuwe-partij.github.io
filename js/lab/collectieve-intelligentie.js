/*
 * Laboratorium › Collectieve intelligentie: de visiepagina.
 * Tekent de inhoud uit config/collectief.js. Geen gedrag buiten weergave.
 */
{
const $ = id => document.getElementById(id);
const C = COLLECTIEF;

$('ciKop').textContent = C.kop;
$('ciIntro').textContent = C.intro;

$('ciVeld').innerHTML = C.spanningsveld.map(s => {
  const p = principe(s.principe);
  return `<li class="spanpaar">
    <p class="vandaag">${esc(s.vandaag)}</p>
    <span class="koord" aria-hidden="true"><i></i>${p ? icoon(p.icoon) : ''}<i></i></span>
    <p class="richting">${esc(s.richting)}${p ? `<span class="klein">Principe: ${esc(p.naam)}</span>` : ''}</p>
  </li>`;
}).join('');

$('ciSchalen').innerHTML = C.schalen.map(([wie, wat]) => `<li><b>${esc(wie)}</b><span>${esc(wat)}</span></li>`).join('');
$('ciRegisters').innerHTML = C.registers.map(([naam, uitleg]) => `<li><b>${esc(naam)}</b><span>${esc(uitleg)}</span></li>`).join('');
$('ciSpelregels').innerHTML = C.spelregels.map(([t, u]) => `<div class="spelregel"><h3>${esc(t)}</h3><p>${esc(u)}</p></div>`).join('');
$('ciInspiratie').innerHTML = C.inspiratie.map(i => `<a class="bronkaart" href="${esc(i.url)}" rel="noopener"><span class="rol">${esc(i.rol)}</span><b>${esc(i.titel)}</b><span>${esc(i.uitleg)}</span></a>`).join('');
$('ciInspiratieBand').hidden = !C.inspiratie.length;
$('ciOpen').innerHTML = C.openVragen.map(v => `<li>${esc(v)}</li>`).join('');
}
