/* Onze principes: een interactief veld van dertien waarden, spanningen, en het gedrag dat ze vragen. */
import { esc, ic, elk } from '../core/html.js';
import { principes, principe } from '../core/bronnen.js';
import { spanningTussen } from '../../data/spanningen.js';
import { PrincipleField, PrincipleDetail, PrincipleBehaviour } from '../specimens/principles/principle-card.js';
import { bijKeuze } from '../behaviours/keuze.js';
import { RubriekKop } from '../components/kaarten.js';

const toestand = { gekozen: 'waarheid', ander: null, weergave: 'veld' };

function Spanning() {
  const a = principe(toestand.gekozen), b = toestand.ander && principe(toestand.ander);
  const kies = `<div class="chips">${elk(principes().filter(p => p.id !== a.id), p => `<button type="button" class="chip ${p.id === toestand.ander ? 'aan' : ''} ${spanningTussen(a.id, p.id) ? 'beschreven' : ''}" data-ander="${esc(p.id)}" aria-pressed="${p.id === toestand.ander}">${ic(p.icoon)}${esc(p.naam)}</button>`)}</div>`;
  if (!b) return `<h3>${ic('vectoren')}Onderzoek een spanning met ${esc(a.naam.toLowerCase())}</h3><p class="klein">Kies een ander principe. Gemarkeerde principes hebben een beschreven spanning.</p>${kies}`;
  const s = spanningTussen(a.id, b.id);
  return `<h3>${ic('vectoren')}${esc(a.naam)} en ${esc(b.naam.toLowerCase())}</h3>${kies}
    ${s ? `<div class="spanning-uitleg"><h4>${esc(s.titel)}</h4><dl><dt>Waarom het schuurt</dt><dd>${esc(s.waarom)}</dd><dt>Hoe we afwegen</dt><dd>${esc(s.afweging)}</dd><dt>Voorbeeld</dt><dd>${esc(s.voorbeeld)}</dd></dl></div>`
      : `<p class="spanning-uitleg">We beschreven hier nog geen spanning. Dat betekent niet dat er geen is: in een concrete situatie kan elk paar principes schuren. De afweging is dan contextueel en moet beargumenteerd worden.</p>`}
    <p class="klein">Geen principe krijgt automatisch voorrang.</p>`;
}

function teken(el) {
  el.querySelectorAll('[data-weergave]').forEach(b => b.setAttribute('aria-pressed', b.dataset.weergave === toestand.weergave));
  el.querySelector('#prInhoud').innerHTML = toestand.weergave === 'veld'
    ? `<div class="principes-lab">${PrincipleField(principes(), toestand.gekozen)}<div aria-live="polite">${PrincipleDetail(principe(toestand.gekozen))}</div></div><div class="spanning-blok">${Spanning()}</div>`
    : `<div class="gedragingen">${elk(principes(), PrincipleBehaviour)}</div>`;
}

export default {
  id: 'principes', titel: 'Onze principes', icoon: 'kompas', menu: true,
  render(el) {
    el.innerHTML = `${RubriekKop({ icoon: 'kompas', label: 'Onze principes', titel: 'Dertien principes, één kompas', intro: 'Kies een principe: zie wat het betekent, hoe het er in de praktijk uitziet, welke principes ermee verbonden zijn en waar het schuurt.' })}
    <div class="band"><div class="wrap">
      <div class="seg" role="group" aria-label="Weergave"><button type="button" data-weergave="veld">Het veld van dertien</button><button type="button" data-weergave="gedrag">Hoe het platform ze beschermt</button></div>
      <div id="prInhoud"></div>
      <p class="klein">De dertien principes zijn een moreel kader. Ze vervangen geen wetgeving, mensenrechten of democratische besluitvorming. Kritiek op de principes is welkom: <a href="#doe-mee">geef feedback</a>.</p>
    </div></div>`;
    bijKeuze(el, 'weergave', w => { toestand.weergave = w; teken(el); });
    bijKeuze(el, 'principe', id => { toestand.gekozen = id; if (toestand.ander === id) toestand.ander = null; teken(el); });
    bijKeuze(el, 'ander', id => { toestand.ander = id; teken(el); });
    teken(el);
  }
};
