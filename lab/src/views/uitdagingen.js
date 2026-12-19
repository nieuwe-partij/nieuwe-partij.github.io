/* De uitdagingen: de zes structurele problemen in detail, met een interactieve toets voor uitdaging A. */
import { esc, ic, elk } from '../core/html.js';
import { programma } from '../core/bronnen.js';
import { UITDAGINGEN, WAARBORGEN } from '../../data/uitdagingen.js';
import { RubriekKop, lijst } from '../components/kaarten.js';

const aan = new Set();

function tekenToets(el) {
  const ontbreekt = WAARBORGEN.filter(([id]) => !aan.has(id));
  el.querySelector('#procedureUitkomst').innerHTML = `<p class="groot">${aan.size} van ${WAARBORGEN.length} waarborgen</p>
    ${ontbreekt.length ? `<p>Wat ontbreekt, maakt de beslissing moeilijker te controleren:</p><ul>${elk(ontbreekt, ([, t]) => `<li>${esc(t)}</li>`)}</ul>` : '<p>Alle waarborgen zijn aanwezig: de beslissing is controleerbaar.</p>'}
    <p class="klein">Dit zegt iets over de procedure, niets over de mensen. Een ontbrekende waarborg is geen bewijs van vriendjespolitiek.</p>`;
}

export default {
  id: 'uitdagingen', titel: 'De uitdagingen', icoon: 'ster', menu: true,
  render(el) {
    el.innerHTML = `${RubriekKop({ icoon: 'ster', label: 'De uitdagingen', titel: 'Zes structurele uitdagingen', intro: 'Telkens: het probleem, waarom het ertoe doet, wat AI kan doen, wat bij mensen moet blijven, en een voorbeeld dat je kan uitproberen.' })}
    <div class="band"><div class="wrap uitdagingen-lijst">
      ${elk(UITDAGINGEN, u => { const pp = programma().find(p => p.id === u.programma); return `<article class="uitdaging-vol" id="${esc(u.id)}">
        <header><span class="letter">${esc(u.letter)}</span>${ic(u.icoon)}<div><h2>${esc(u.titel)}</h2>${pp ? `<p class="klein">Programmapunt op de partijsite: <a href="../#punt-${esc(pp.id)}">${esc(pp.titel)}</a></p>` : ''}</div></header>
        <div class="twee">
          <dl><dt>Het probleem</dt><dd>${esc(u.probleem)}</dd><dt>Waarom het ertoe doet</dt><dd>${esc(u.relevantie)}</dd>
          <dt>Wat AI kan doen</dt><dd>${esc(u.ai)}</dd><dt>Wat bij mensen blijft</dt><dd>${esc(u.mens)}</dd></dl>
          <div><h3>Bijvoorbeeld</h3>${lijst(u.voorbeelden)}<a class="btn klein-btn" href="${esc(u.voorbeeld[1])}">${esc(u.voorbeeld[0])} ${ic('pijl')}</a></div>
        </div>
        ${u.id === 'vriendjespolitiek' ? `<section class="procedure" id="procedure" aria-labelledby="procedureKop">
          <h3 id="procedureKop">${ic('weegschaal')}Toets een selectieprocedure</h3>
          <p>Denk aan een benoeming, een subsidie of een opdracht die je kent. Welke waarborgen waren er?</p>
          <div class="twee"><fieldset><legend class="klein">Vink aan wat aanwezig was</legend>${elk(WAARBORGEN, ([id, t]) => `<label class="vinkje"><input type="checkbox" value="${esc(id)}"> ${esc(t)}</label>`)}</fieldset>
          <div class="uitkomst" id="procedureUitkomst" aria-live="polite"></div></div>
          <p class="klein">Je antwoorden blijven op je scherm. Er wordt niets verstuurd of bewaard.</p>
        </section>` : ''}
      </article>`; })}
    </div></div>`;
    el.querySelector('#procedure').addEventListener('change', e => { if (e.target.checked) aan.add(e.target.value); else aan.delete(e.target.value); tekenToets(el); });
    tekenToets(el);
  }
};
