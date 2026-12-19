/*
 * Laboratorium: demonstratie publieke geldstromen (fictieve gegevens).
 * Los van de partijfunctionaliteit; leest enkel config, data en componenten.
 */
{
const $ = id => document.getElementById(id);

let gekozenDoel = GELDSTROMEN.doelen[0].id;
const ontbreekt = (titel, uitleg) => `<li class="schakel ontbreekt"><h3>${esc(titel)}</h3><span class="waarde">Gegevens ontbreken</span><p>${esc(uitleg)}</p></li>`;
function tekenExperiment() {
  $('xDoelen').innerHTML = GELDSTROMEN.doelen.map(d => `<button type="button" data-doel="${esc(d.id)}" aria-pressed="${d.id === gekozenDoel}">${esc(d.titel)}</button>`).join('');
  const d = GELDSTROMEN.doelen.find(x => x.id === gekozenDoel);
  const pct = (a, b) => Math.min(100, Math.round(a / b * 100));
  const balk = p => `<span class="balk"><i style="width:${p}%"></i></span>`;
  const schakels = [
    `<li class="schakel"><h3>Doel</h3><span class="waarde">${esc(d.doel.streef)} ${esc(d.doel.eenheid)}</span><p>${esc(d.doel.tekst)}</p></li>`,
    d.begroting.bedrag == null ? ontbreekt('Begroting', d.begroting.toelichting)
      : `<li class="schakel"><h3>Begroting</h3><span class="waarde">${esc(euro(d.begroting.bedrag))}</span><p>${esc(d.begroting.toelichting)}</p></li>`,
    d.uitgaven.bedrag == null ? ontbreekt('Uitgaven', d.uitgaven.toelichting)
      : `<li class="schakel"><h3>Uitgaven</h3><span class="waarde">${esc(euro(d.uitgaven.bedrag))}</span>${balk(pct(d.uitgaven.bedrag, d.begroting.bedrag))}<p>${pct(d.uitgaven.bedrag, d.begroting.bedrag)}% van de begroting. ${esc(d.uitgaven.toelichting)}</p></li>`,
    `<li class="schakel"><h3>Uitvoering</h3><span class="waarde">${esc(d.uitvoering.gedaan)} / ${esc(d.uitvoering.totaal)} ${esc(d.uitvoering.eenheid)}</span>${balk(pct(d.uitvoering.gedaan, d.uitvoering.totaal))}<p>${esc(d.uitvoering.toelichting)}</p></li>`,
    d.resultaat.waarde == null ? ontbreekt('Resultaat', d.resultaat.toelichting)
      : `<li class="schakel"><h3>Resultaat</h3><span class="waarde">${esc(fmt(d.resultaat.waarde))} van ${esc(d.doel.streef)} ${esc(d.doel.eenheid)}</span>${balk(pct(d.resultaat.waarde, d.doel.streef))}<p>${esc(d.resultaat.toelichting)}</p></li>`
  ];
  $('xKeten').innerHTML = schakels.join('');
}
$('xDoelen').addEventListener('click', e => { const b = e.target.closest('[data-doel]'); if (b) { gekozenDoel = b.dataset.doel; tekenExperiment(); } });
tekenExperiment();
}
