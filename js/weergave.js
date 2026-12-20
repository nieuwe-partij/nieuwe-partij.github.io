/* Weergave: het oogje rechts in de kop. Daarachter kiest een bezoeker hoe de site zich toont: de grootte (overzicht,
 * gewoon, groot), hoog contrast, minder beweging en ruimer lezen. js/weergave-start.js zet de keuzes al vóór de stijl
 * laadt; dit bestand toont ze en bewaart een wijziging. Werkt op de site en in het ontwerpportaal (dezelfde kop). */
(() => {
  const kop = document.querySelector('header.top .wrap');
  if (!kop || !window.WEERGAVE) return;
  const W = window.WEERGAVE;
  const GROOTTES = [['overzicht', 'Overzicht', 'Meer op één scherm'], ['gewoon', 'Gewoon', 'Zoals je browser'], ['groot', 'Groot', 'Grotere letters en ruimte']];
  const SCHAKELAARS = [
    ['contrast', 'hoog', 'Hoog contrast', 'Scherpere tekst en lijnen'],
    ['beweging', 'rustig', 'Minder beweging', 'Geen overgangen of glijden'],
    ['lezen', 'ruim', 'Ruimer lezen', 'Meer ruimte tussen letters en regels']];
  const vak = document.createElement('div');
  vak.className = 'weergave';
  vak.innerHTML = `<button class="oog" type="button" aria-expanded="false" aria-controls="weergavePaneel" title="Weergave">${icoon('oog')}<span class="vh">Weergave</span></button>
  <div class="weergave-paneel" id="weergavePaneel" role="group" aria-label="Weergave" hidden>
    <fieldset><legend>Grootte</legend><div class="grootte">${GROOTTES.map(([w, naam, uitleg]) =>
      `<label><input type="radio" name="schaal" value="${w}"><b>${naam}</b><span>${uitleg}</span></label>`).join('')}</div></fieldset>
    ${SCHAKELAARS.map(([k, w, naam, uitleg]) =>
      `<label class="keuze-schakel"><input type="checkbox" role="switch" data-keuze="${k}" value="${w}"><span><b>${naam}</b><small>${uitleg}</small></span></label>`).join('')}
    <button class="terug" type="button">Terug naar de standaard</button>
  </div>`;
  kop.append(vak);
  const knop = vak.querySelector('.oog'), paneel = vak.querySelector('.weergave-paneel');
  const toon = () => {
    paneel.querySelectorAll('[name=schaal]').forEach(r => { r.checked = r.value === W.huidig('schaal'); });
    paneel.querySelectorAll('[data-keuze]').forEach(c => { c.checked = W.huidig(c.dataset.keuze) === c.value; });
  };
  const open = aan => { paneel.hidden = !aan; knop.setAttribute('aria-expanded', aan); if (aan) toon(); };
  knop.addEventListener('click', () => open(paneel.hidden));
  paneel.addEventListener('change', e => {
    const i = e.target;
    if (i.name === 'schaal') W.kies('schaal', i.value);
    else if (i.dataset.keuze) W.kies(i.dataset.keuze, i.checked ? i.value : '');
  });
  paneel.querySelector('.terug').addEventListener('click', () => { W.terug(); toon(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !paneel.hidden) { open(false); knop.focus(); } });
  document.addEventListener('click', e => { if (!paneel.hidden && !vak.contains(e.target)) open(false); });
})();
