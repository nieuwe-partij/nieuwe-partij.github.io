/* Denk mee: een idee delen en zien hoe het gestructureerd wordt (SignalAnalysis, gesimuleerd). */
import { esc, ic, elk } from '../core/html.js';
import { principe } from '../core/bronnen.js';
import { Herkomst } from '../core/governance/herkomst.js';
import { ai } from '../services/labo-ai.js';
import { zoekGroep } from '../services/demo-adapter.js';
import { scenario } from '../../data/scenarios.js';
import { CivicSignal } from '../specimens/signals/civic-signal.js';
import { AIProvenance } from '../specimens/governance/governance-observer.js';
import { oordeel, bindOordelen } from '../behaviours/oordeel.js';
import { RubriekKop } from '../components/kaarten.js';

const VOORBEELDEN = ['Ik moet telkens opnieuw dezelfde attesten opsturen.', 'Wat heeft de nieuwe fietsweg in onze gemeente gekost?', 'Wie heeft met de minister gesproken voor deze beslissing?'];
let laatste = null;  // { tekst, resultaat } — alleen in het geheugen

/* Relateren, toetsen en medieren van de groep waar het idee bij hoort (fictieve bijdragen van de partijsite). */
function Groep(tekst) {
  const g = zoekGroep(tekst);
  if (!g) return '';
  const { groep } = g;
  return `<article class="groep">
    <h3>Je idee hoort bij: ${esc(groep.titel)} ${Herkomst('fictief')}</h3>
    <ul class="klein">${elk(groep.bijdragen, b => `<li>${esc(b)}</li>`)}</ul>
    <h4>1. Relateren · 2. Toetsen</h4>
    <ul class="oordelen">${elk(groep.toets, ([id, o, uitleg]) => `<li class="o-${esc(o)}"><span class="oordeel">${o === 'steunt' ? 'Steunt' : 'Spanning'}</span><span><b>${esc(principe(id)?.naam)}:</b> ${esc(uitleg)}</span></li>`)}</ul>
    ${groep.mediatie ? `<h4>3. Medieren</h4><p class="mediatie">${esc(groep.mediatie)}</p>` : ''}
    <p class="klein">De toetsing geldt voor de groep, niet automatisch voor jouw idee. In het echte proces doen mensen dit.</p>
  </article>`;
}

function teken(el) {
  const uit = el.querySelector('#dmUitkomst');
  if (!laatste) { uit.innerHTML = ''; return; }
  const { tekst, resultaat } = laatste, s = resultaat.uitvoer.scenario && scenario(resultaat.uitvoer.scenario);
  uit.innerHTML = `<div class="rij">${Herkomst('eigen')}${Herkomst('gesimuleerd')}</div>
    ${CivicSignal(tekst, resultaat.uitvoer)}
    ${AIProvenance(resultaat, oordeel('denkmee'), 'denkmee')}
    ${s ? `<p class="verder">${ic('kolf')}Dit lijkt op het scenario <b>${esc(s.titel)}</b>. <a class="btn klein-btn vol" href="#beleidslab:${esc(s.id)}">Werk het uit in het beleidslab</a></p>` : ''}
    ${Groep(tekst)}`;
}

export default {
  id: 'denk-mee', titel: 'Denk mee', icoon: 'mensen', menu: true,
  render(el) {
    el.innerHTML = `${RubriekKop({ icoon: 'mensen', label: 'Denk mee', titel: 'Deel een probleem, idee of ervaring', intro: 'Zie hoe je bijdrage gestructureerd wordt: het onderwerp, verwante signalen, tegenstrijdigheden en wat onzeker blijft.' })}
    <div class="band"><div class="wrap">
      <form class="denkmee" id="dmForm" novalidate>
        <label for="dmTekst"><b>Wat zou jij veranderen?</b></label>
        <textarea id="dmTekst" rows="3" maxlength="500" placeholder="Bijvoorbeeld: ik moet telkens opnieuw dezelfde attesten opsturen."></textarea>
        <div class="rij"><button class="btn vol" type="submit">Structureer mijn bijdrage</button><span class="klein">of probeer:</span>
          ${elk(VOORBEELDEN, v => `<button type="button" class="chip" data-voorbeeld="${esc(v)}">${esc(v)}</button>`)}</div>
        <p class="fout" id="dmFout" role="alert"></p>
        <p class="klein">${ic('oog')}Je tekst blijft in je browser. Er wordt niets verstuurd of bewaard, en er draait geen AI-model: het labo vergelijkt woorden.</p>
      </form>
      <div id="dmUitkomst" aria-live="polite"></div>
    </div></div>`;
    const veld = el.querySelector('#dmTekst');
    const verwerk = async tekst => {
      if (tekst.trim().length < 5) { el.querySelector('#dmFout').textContent = 'Schrijf je bijdrage in een zin.'; return; }
      el.querySelector('#dmFout').textContent = '';
      laatste = { tekst: tekst.trim(), resultaat: await ai.voer('SignalAnalysis', { tekst: tekst.trim() }) };
      teken(el);
    };
    el.querySelector('#dmForm').addEventListener('submit', e => { e.preventDefault(); verwerk(veld.value); });
    el.addEventListener('click', e => { const v = e.target.closest('[data-voorbeeld]'); if (v) { veld.value = v.dataset.voorbeeld; verwerk(veld.value); } });
    bindOordelen(el, () => teken(el));
  }
};
