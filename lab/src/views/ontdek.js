/* Ontdek: de startpagina. Begint met een menselijke vraag, toont hoe een idee groeit en de zes uitdagingen. */
import { esc, ic, elk, opCirkel } from '../core/html.js';
import { HERKOMST, Herkomst } from '../core/governance/herkomst.js';
import { CYCLUS } from '../../data/cyclus.js';
import { UITDAGINGEN } from '../../data/uitdagingen.js';
import { ChallengeCard } from '../components/kaarten.js';
import { bijKeuze } from '../behaviours/keuze.js';

let gekozen = 0;

function tekenCyclus(el) {
  const pos = opCirkel(CYCLUS.length, 40), c = CYCLUS[gekozen];
  el.querySelector('#cyclusRing').innerHTML = `<svg class="ring-lijn" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40"/></svg>
    ${elk(CYCLUS, (s, i) => `<button type="button" class="knoop ${i === gekozen ? 'aan' : ''}" style="left:${pos[i][0]}%;top:${pos[i][1]}%" data-stap="${i}" aria-pressed="${i === gekozen}"><span class="nr">${i + 1}</span>${esc(s.naam)}</button>`)}
    <div class="ring-kern" aria-hidden="true">${ic('terugkoppeling')}</div>`;
  el.querySelector('#cyclusDetail').innerHTML = `<p class="klein">Stap ${gekozen + 1} van ${CYCLUS.length}</p>
    <div class="kop-ic">${ic(c.symbool)}<h3>${esc(c.naam)}</h3></div>
    <dl><dt>${ic('mensen')}Wat mensen doen</dt><dd>${esc(c.mens)}</dd><dt>${ic('kolf')}Wat AI kan ondersteunen</dt><dd>${esc(c.ai)}</dd></dl>
    <div class="rij"><a class="btn klein-btn" href="${esc(c.link)}">Zie het in het labo ${ic('pijl')}</a>
    <button type="button" class="btn klein-btn" data-stap="${(gekozen + 1) % CYCLUS.length}">Volgende stap</button></div>`;
}

export default {
  id: 'ontdek', titel: 'Ontdek', icoon: 'spiraal', menu: true,
  render(el) {
    el.innerHTML = `
    <div class="band labhero"><div class="wrap held">
      <div>
        <p class="vraag-mens">Wat zou jij veranderen als je kon zien hoe beslissingen tot stand komen?</p>
        <h1>Een democratie die blijft luisteren.</h1>
        <p class="lead">Wat als we technologie gebruiken om beslissingen begrijpelijker, overheidsgeld inzichtelijker en burgerinspraak betekenisvoller te maken?</p>
        <div class="rij"><a class="btn vol" href="#hoe">Ontdek hoe het werkt</a><a class="btn licht-btn" href="#denk-mee">Deel een idee</a></div>
        <p class="klein licht">AI ondersteunt, mensen beslissen. Lid worden is niet nodig om hier rond te kijken.</p>
      </div>
      <svg class="spiraal-motief" viewBox="0 0 200 200" aria-hidden="true"><path d="M100 100a6 6 0 0 1 6 6 12 12 0 0 1-12 12 18 18 0 0 1-18-18 30 30 0 0 1 30-30 48 48 0 0 1 48 48 78 78 0 0 1-78 78"/></svg>
    </div></div>

    <div class="band" id="hoe"><div class="wrap twee">
      <div>
        <h2>Hoe een idee kan groeien</h2>
        <p>Van een signaal van een burger tot een resultaat dat je kan nagaan, en terug. Kies een stap om te zien wat mensen doen en waar AI kan helpen.</p>
        <div class="cyclus-detail" id="cyclusDetail" aria-live="polite"></div>
      </div>
      <div class="ring" id="cyclusRing" role="group" aria-label="De acht stappen van een idee"></div>
    </div></div>

    <div class="band zacht"><div class="wrap">
      <h2>Zes uitdagingen</h2>
      <p>Zes structurele problemen van onze democratie, en wat een andere werkwijze kan veranderen.</p>
      <div class="kaarten6">${elk(UITDAGINGEN, ChallengeCard)}</div>
    </div></div>

    <div class="band"><div class="wrap twee">
      <div><h2>Wat is echt, wat is een voorbeeld?</h2><p>Elk onderdeel in het labo draagt een label. Zo kan je altijd nagaan wat je ziet.</p><a href="#governance">Hoe het labo zichzelf controleert ${ic('pijl')}</a></div>
      <ul class="legende-herkomst">${elk(Object.keys(HERKOMST), k => `<li>${Herkomst(k)}<span>${esc(HERKOMST[k].uitleg)}</span></li>`)}</ul>
    </div></div>`;
    bijKeuze(el, 'stap', i => { gekozen = Number(i); tekenCyclus(el); });
    tekenCyclus(el);
  }
};
