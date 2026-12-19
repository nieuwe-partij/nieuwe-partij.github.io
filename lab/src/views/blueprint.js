/* Verdieping: de Living Fibonacci Blueprint als gemeenschappelijke taal van het labo. */
import { esc, ic, elk } from '../core/html.js';
import { BLUEPRINT, FUNCTIES, GOVERNANCE, STAPPEN } from '../core/blueprint/blueprint.js';
import { RubriekKop } from '../components/kaarten.js';

const GRAMMATICA = [['cirkel', 'Cirkel', 'identiteit of eenheid'], ['veld', 'Veld', 'context'], ['vectoren', 'Twee vectoren', 'spanning'], ['driehoek', 'Driehoek', 'mediator'], ['vijf', 'Vijf elementen', 'functies'], ['oog', 'Oog', 'observatie en governance'], ['spiraal', 'Spiraal', 'ontwikkeling door de tijd'], ['terugkoppeling', 'Terugkoppeling', 'leren en bijsturen']];

export default {
  id: 'blueprint', titel: 'De Blueprint', icoon: 'spiraal', menu: false,
  render(el) {
    el.innerHTML = `${RubriekKop({ icoon: 'spiraal', label: 'Verdieping', titel: 'De structuur onder het labo', intro: 'Voor wie wil weten hoe het in elkaar zit. Je hebt dit niet nodig om het labo te gebruiken.' })}
    <div class="band"><div class="wrap">
      <h2>1 · 1 · 2 · 3 · 5 · 8 · 13</h2>
      <p>De Living Fibonacci Blueprint is geen stappenplan waar iedereen door moet. Het is een gedeelde taal om processen te begrijpen, te ordenen en te verbeteren. Twee eigenschappen: <b>zelfgelijkvormigheid</b> (hetzelfde patroon op elke schaal) en <b>zelfreflectie</b> (het systeem observeert en beoordeelt zichzelf).</p>
      <ol class="lagen">${elk(BLUEPRINT, l => `<li><span class="getal">${l.n}</span>${ic(l.symbool)}<div><b>${esc(l.naam)}</b> <span class="klein">· ${esc(l.burger)}</span><p>${esc(l.uitleg)}</p>
        ${l.stappen.length ? `<p class="klein">In het beleidslab: ${elk(l.stappen, s => { const st = STAPPEN.find(x => x.id === s); return `<a href="#beleidslab:eenmalige-gegevens:${s}">${esc(s.toUpperCase())} ${esc(st.naam)}</a> `; })}</p>` : ''}</div></li>`)}</ol>
    </div></div>
    <div class="band zacht"><div class="wrap">
      <h2>${ic('vijf')}Vijf functies, elk met een eigen contract</h2>
      <ol class="functies">${elk(FUNCTIES, f => `<li><b>${esc(f.naam)}</b><span>${esc(f.burger)}: van ${esc(f.van)} naar ${esc(f.naar)}.</span><span class="klein">${f.capabilities.length ? 'AI-capabilities: ' + esc(f.capabilities.join(', ')) : 'Alleen mensen'}</span></li>`)}</ol>
      <p class="klein">Geen monolithische AI die alles doet: elke capability heeft een eigen contract. <a href="#gv-ai">Bekijk de contracten</a>.</p>
    </div></div>
    <div class="band"><div class="wrap">
      <h2>${ic('oog')}Achtvoudige governance, als software</h2>
      <table class="indicatoren"><thead><tr><th scope="col">Inspiratie</th><th scope="col">Betekenis</th><th scope="col">Mechanisme in het labo</th></tr></thead>
      <tbody>${elk(GOVERNANCE, ([a, b, c]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td><td>${esc(c)}</td></tr>`)}</tbody></table>
    </div></div>
    <div class="band zacht"><div class="wrap">
      <h2>Visuele grammatica</h2><p>Dezelfde symbolen keren overal terug, zodat je ze herkent.</p>
      <ul class="grammatica">${elk(GRAMMATICA, ([i, n, b]) => `<li>${ic(i)}<b>${esc(n)}</b><span>${esc(b)}</span></li>`)}</ul>
      <p class="klein">De dertien principes zijn niet zonder meer gelijk aan de dertien bloeivormen van de Blueprint; dat blijft een open vraag.</p>
    </div></div>`;
  }
};
