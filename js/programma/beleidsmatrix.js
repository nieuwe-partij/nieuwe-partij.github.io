/*
 * Programma › Beleidsdomeinen: de interactieve beleidsmatrix.
 * Rijen = programmarichtingen, kolommen = beleidsdomeinen. Een kruispunt kiezen toont
 * de mogelijke toepassing; een uitgewerkt kruispunt toont het beleidsexperiment.
 * Leest config/programma.js, config/beleidsdomeinen.js en config/systemen.js.
 */
{
const $ = id => document.getElementById(id);
const sleutel = (p, d) => `${p}|${d}`;
let gekozen = sleutel('slagkrachtige-overheid', 'onderwijs');  // start bij het uitgewerkte voorbeeld

function Matrix() {
  const kop = DOMEINEN.map(d => `<th scope="col">${icoon(d.icoon)}<span>${esc(d.naam)}</span></th>`).join('');
  const rijen = PROGRAMMA.map(pp => `<tr><th scope="row"><a href="#punt-${esc(pp.id)}">${esc(pp.kort)}</a></th>${DOMEINEN.map(d => {
    const k = sleutel(pp.id, d.id), [titel, , voorbeeld] = KRUISPUNTEN[k] || [], aan = k === gekozen;
    return `<td><button type="button" class="cel ${aan ? 'aan' : ''} ${voorbeeld ? 'uitgewerkt' : ''}" data-cel="${esc(k)}" aria-pressed="${aan}"
      aria-label="${esc(pp.kort)} × ${esc(d.naam)}: ${esc(titel)}${voorbeeld ? ' (uitgewerkt voorbeeld)' : ''}">${icoon(aan ? 'vink' : 'plus')}</button></td>`;
  }).join('')}</tr>`).join('');
  return `<table class="matrix"><thead><tr><td></td>${kop}</tr></thead><tbody>${rijen}</tbody></table>`;
}

function Experiment(e) {
  return `<div class="experiment">
    <p class="klein">${esc(e.soort)}</p>
    <ul class="systeemstappen" aria-label="Elk systeem vanuit zijn eigen verantwoordelijkheid">${e.stappen.map(([id, tekst]) =>
      `<li>${SystemChip(id)}<p>${esc(tekst)}</p></li>`).join('')}</ul>
    <div class="twee resultaat">
      <div><h4>Mogelijk resultaat</h4><p>${esc(e.resultaat)}</p></div>
      <div><h4>Geëvalueerd op</h4><p class="chips">${e.evaluatie.map(c => `<span class="chip stil">${esc(c)}</span>`).join('')}</p></div>
    </div>
    <p class="voorbehoud">${icoon('oog')}${esc(e.voorbehoud)}</p>
  </div>`;
}

function Detail() {
  const [p, d] = gekozen.split('|'), pp = programmapunt(p), dom = DOMEINEN.find(x => x.id === d);
  const [titel, tekst, voorbeeld] = KRUISPUNTEN[gekozen];
  const v = pp.voorstellen[0], e = voorbeeld && BELEIDSEXPERIMENTEN[voorbeeld];
  return `<p class="kruis">${esc(pp.kort)} × ${esc(dom.naam)}</p>
    <h3>${esc(titel)}</h3>
    <p class="lead-klein">${esc(tekst)}</p>
    ${e ? Experiment(e) : `<p>Een mogelijke onderzoekslijn waarin we dezelfde structurele programmarichting toepassen binnen een specifieke maatschappelijke context. Nog niet uitgewerkt.</p>`}
    ${v ? `<p class="klein">Vertrekt van het ontwerpvoorstel <a href="#punt-${esc(pp.id)}">${esc(v.titel)}</a>.</p>` : ''}`;
}

function teken() {
  $('bmMatrix').innerHTML = Matrix();
  $('bmDetail').innerHTML = Detail();
}

$('bmMatrix').addEventListener('click', e => {
  const b = e.target.closest('[data-cel]');
  if (!b) return;
  gekozen = b.dataset.cel;
  teken();
  $('bmMatrix').querySelector(`[data-cel="${CSS.escape(gekozen)}"]`).focus();
});
$('bmSystemen').innerHTML = SYSTEMEN.map(s => `<li>${SystemChip(s.id)}<span>${esc(s.wat)}</span></li>`).join('');
teken();
}
