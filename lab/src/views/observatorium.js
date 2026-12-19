/* Democratisch observatorium: beloftes, besluiten, uitvoering en resultaten naast elkaar. */
import { esc, ic, elk } from '../core/html.js';
import { mailto } from '../core/bronnen.js';
import { Herkomst } from '../core/governance/herkomst.js';
import { BELOFTES, STATUSSEN, KETEN } from '../../data/beloftes.js';
import { PromiseRow, PromiseDetail, StatusLabel } from '../specimens/promises/promise-tracker.js';
import { bijKeuze } from '../behaviours/keuze.js';
import { RubriekKop } from '../components/kaarten.js';

let gekozen = BELOFTES[0].id;

function teken(el) {
  const b = BELOFTES.find(x => x.id === gekozen);
  el.querySelector('#obLijst').innerHTML = elk(BELOFTES, x => PromiseRow(x, STATUSSEN, x.id === gekozen));
  el.querySelector('#obDetail').innerHTML = PromiseDetail(b, STATUSSEN, KETEN, mailto(`Correctie observatorium: ${b.belofte}`));
}

export default {
  id: 'observatorium', titel: 'Democratisch observatorium', icoon: 'oog', menu: true,
  render(el) {
    el.innerHTML = `${RubriekKop({ icoon: 'oog', label: 'Democratisch observatorium', titel: 'Van belofte tot resultaat', intro: 'Een belofte is geen beslissing, en een beslissing is geen resultaat. Hier liggen ze naast elkaar, met het bewijs, de tegenspraak en wat onzeker blijft.', extra: Herkomst('fictief') })}
    <div class="band"><div class="wrap">
      <ol class="keten-uitleg">${elk(KETEN, k => `<li>${esc(k)}</li>`)}</ol>
      <div class="observatorium-lab">
        <div><h2 class="klein-kop">Beloftes in Voorbeeldegem ${Herkomst('fictief')}</h2><div class="belofte-lijst" id="obLijst"></div>
          <details class="statussen"><summary>Alle statussen</summary><p>${elk(Object.keys(STATUSSEN), k => StatusLabel(k, STATUSSEN))}</p></details></div>
        <div id="obDetail" aria-live="polite"></div>
      </div>
      <p class="klein">${ic('oog')}Een status wordt nooit door één AI-interpretatie bepaald. Mensen kennen ze toe op basis van bewijs; het AI-voorstel staat er apart naast. Wil je de stand van de partij zelf volgen? Die staat op de <a href="../#opvolging">opvolgingspagina</a>.</p>
    </div></div>`;
    bijKeuze(el, 'belofte', id => { gekozen = id; teken(el); });
    teken(el);
  }
};
