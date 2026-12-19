/*
 * Het labo: tekent alle rubrieken, bouwt de navigatie en start de routing.
 * Identiteit en kleuren komen uit /config.js, zodat partij en labo één geheel blijven.
 */
import { esc, ic, elk } from './core/html.js';
import { partij, mailto } from './core/bronnen.js';
import { maakRouter } from './core/router.js';
import ontdek from './views/ontdek.js';
import uitdagingen from './views/uitdagingen.js';
import denkMee from './views/denk-mee.js';
import beleidslab from './views/beleidslab.js';
import publiekGeld from './views/publiek-geld.js';
import observatorium from './views/observatorium.js';
import principes from './views/principes.js';
import doeMee from './views/doe-mee.js';
import governance from './views/governance.js';
import blueprint from './views/blueprint.js';

const VIEWS = [ontdek, uitdagingen, denkMee, beleidslab, publiekGeld, observatorium, principes, doeMee, governance, blueprint];

const P = partij(), root = document.documentElement.style;
[['--kleur', P.kleur], ['--blauw', P.blauw], ['--accent', P.accent], ['--lab', P.labKleur]].forEach(([k, v]) => v && root.setProperty(k, v));
document.title = `Labo · ${P.naam}`;
document.querySelectorAll('[data-naam]').forEach(e => { e.textContent = P.naam; });

const main = document.getElementById('inhoud');
main.innerHTML = elk(VIEWS, v => `<section class="view lab" id="${esc(v.id)}" aria-label="${esc(v.titel)}"></section>`);
VIEWS.forEach(v => v.render(document.getElementById(v.id)));

document.getElementById('labNav').innerHTML = elk(VIEWS.filter(v => v.menu), v => `<a href="#${esc(v.id)}" data-view="${esc(v.id)}">${ic(v.icoon)}<span>${esc(v.titel)}</span></a>`);
const contact = mailto('Over het labo');
document.getElementById('labContact').innerHTML = contact ? `<a href="${esc(contact)}">${esc(P.contact)}</a>` : 'Nog geen contactadres.';

const { route } = maakRouter({
  views: VIEWS, start: 'ontdek',
  opWissel(view) {
    document.querySelectorAll('.view').forEach(s => s.classList.toggle('aan', s.id === view.id));
    document.querySelectorAll('#labNav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.view === view.id));
    const huidig = document.querySelector('#labNav a[aria-current]'), nav = document.getElementById('labNav');
    if (huidig) nav.scrollLeft = huidig.offsetLeft - nav.offsetLeft - 16;  // actieve rubriek zichtbaar op smalle schermen
    document.title = `${view.titel} · Labo · ${P.naam}`;
  }
});
route();
