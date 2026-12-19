/* Publiek geld: een budgetverkenner met fictieve gegevens van één gemeentelijk project. */
import { esc, ic, elk, euro, procent, datum } from '../core/html.js';
import { Herkomst } from '../core/governance/herkomst.js';
import { PROJECT, FASEN, SOORTEN, totaal } from '../../data/budget.js';
import { BudgetStages, DataQuality } from '../specimens/budgets/budget-flow.js';
import { bijKeuze } from '../behaviours/keuze.js';
import { RubriekKop } from '../components/kaarten.js';

let gekozen = PROJECT.posten[0].id;
const STATUS = { gedeeltelijk: 'Gedeeltelijk', onbekend: 'Onbekend', gehaald: 'Gehaald' };

function tekenPost(el) {
  const p = PROJECT.posten.find(x => x.id === gekozen);
  el.querySelectorAll('[data-post]').forEach(b => b.setAttribute('aria-pressed', b.dataset.post === gekozen));
  el.querySelector('#pgPost').innerHTML = `<h3>${esc(p.titel)}</h3>
    <p class="klein">${esc(SOORTEN[p.soort])} · ${esc(p.wie)}</p>
    ${BudgetStages(p, FASEN)}${DataQuality(p)}`;
}

export default {
  id: 'publiek-geld', titel: 'Publiek geld', icoon: 'grafiek', menu: true,
  render(el) {
    const tot = { gepland: totaal('gepland') };
    const middelen = PROJECT.middelen.reduce((s, m) => s + m.bedrag, 0);
    el.innerHTML = `${RubriekKop({ icoon: 'grafiek', label: 'Publiek geld', titel: 'Volg het geld, van begroting tot resultaat', intro: 'Een verzonnen gemeente, een verzonnen project, echte vragen: waar komt het geld vandaan, waaraan ging het, wie is verantwoordelijk, en wat leverde het op?', extra: Herkomst('fictief') })}
    <div class="band"><div class="wrap">
      <div class="rij"><h2>${esc(PROJECT.titel)}</h2>${Herkomst('fictief')}</div>
      <p>Gemeente ${esc(PROJECT.gemeente)} · Verantwoordelijk: ${esc(PROJECT.verantwoordelijk)} · Stand op ${esc(datum(PROJECT.bijgewerkt))}</p>
      <div class="tegels">${elk(FASEN, ([f, label, uitleg]) => `<div class="tegel"><span class="klein">${esc(label)}</span><b>${esc(euro(totaal(f)))}</b><span class="klein">${esc(uitleg)}</span>${f !== 'gepland' ? `<span class="tegel-balk"><i style="width:${procent(totaal(f), tot.gepland)}%"></i></span>` : ''}</div>`)}
        <div class="tegel"><span class="klein">Resultaat gemeten</span><b>${PROJECT.posten.filter(p => p.resultaat.gemeten).length} van ${PROJECT.posten.length}</b><span class="klein">posten met een meting</span></div></div>
      <p class="klein">Toegekend is niet uitgegeven, en uitgegeven is niet gecontroleerd. ${esc(euro(totaal('uitgegeven') - totaal('geverifieerd')))} is betaald maar nog niet gecontroleerd tegen oplevering.</p>
    </div></div>
    <div class="band zacht"><div class="wrap twee">
      <div><h2>Waar het geld vandaan komt</h2>
        <div class="stapel" role="img" aria-label="${esc(PROJECT.middelen.map(m => `${m.bron}: ${euro(m.bedrag)}`).join(', '))}">${elk(PROJECT.middelen, (m, i) => `<i class="s${i}" style="width:${procent(m.bedrag, middelen)}%"></i>`)}</div>
        <ul class="stapel-legende">${elk(PROJECT.middelen, (m, i) => `<li><i class="s${i}"></i>${esc(m.bron)}: <b>${esc(euro(m.bedrag))}</b></li>`)}</ul>
      </div>
      <div><h2>Waaraan het gaat</h2><div class="seg" role="group" aria-label="Kies een uitgavenpost">${elk(PROJECT.posten, p => `<button type="button" data-post="${esc(p.id)}">${esc(p.titel)}</button>`)}</div>
        <div id="pgPost" aria-live="polite"></div></div>
    </div></div>
    <div class="band"><div class="wrap twee">
      <div><h2>${ic('klok')}Besluitvorming</h2><ol class="tijdlijn-lab">${elk(PROJECT.besluiten, b => `<li><span class="klein">${esc(datum(b.datum))} · ${esc(b.orgaan)}</span>${esc(b.wat)}</li>`)}</ol></div>
      <div><h2>${ic('oog')}Verwacht en gerealiseerd</h2>
        <table class="indicatoren"><thead><tr><th scope="col">Doel</th><th scope="col">Verwacht</th><th scope="col">Gemeten</th></tr></thead>
        <tbody>${elk(PROJECT.resultaten, r => `<tr><th scope="row">${esc(r.doel)}<br><span class="m m-${r.status === 'onbekend' ? 'onbekend' : 'verwacht'}">${esc(STATUS[r.status])}</span></th><td>${esc(r.verwacht)}</td><td>${r.gemeten ? esc(r.gemeten) : `<span class="leemte">Ontbreekt.</span> <span class="klein">${esc(r.reden)}</span>`}</td></tr>`)}</tbody></table>
      </div>
    </div></div>
    <div class="band zacht"><div class="wrap twee">
      <div><h2>Wat we hier niet concluderen</h2><p>Een afwijking in de cijfers is geen bewijs van fraude. Ontbrekende gegevens tonen we als leemte, zonder ze op te vullen. Niet elke euro is van begroting tot resultaat te volgen; waar de gegevens ophouden, houdt ook de stroom op.</p></div>
      <div class="rij"><a class="btn" href="#beleidslab:mobiliteitsproject">Werk de vraag uit in het beleidslab</a><a class="btn" href="#observatorium">Bekijk de belofte in het observatorium</a></div>
    </div></div>`;
    bijKeuze(el, 'post', id => { gekozen = id; tekenPost(el); });
    tekenPost(el);
  }
};
