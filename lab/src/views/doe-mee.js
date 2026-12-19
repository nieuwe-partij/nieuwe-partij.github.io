/* Doe mee: vormen van deelname, bewust uit elkaar gehouden. Lidmaatschap is nooit nodig om te verkennen. */
import { esc, ic, elk } from '../core/html.js';
import { mailto } from '../core/bronnen.js';
import { DEELNAME } from '../../data/deelname.js';
import { RubriekKop } from '../components/kaarten.js';

const href = actie => (actie[1].startsWith('mail:') ? mailto(actie[1].slice(5)) : actie[1]);

export default {
  id: 'doe-mee', titel: 'Doe mee', icoon: 'hand', menu: true,
  render(el) {
    el.innerHTML = `${RubriekKop({ icoon: 'hand', label: 'Doe mee', titel: 'Doe mee op jouw manier', intro: 'Verkennen, meedenken, kritiek geven of meebouwen: je hoeft geen lid te zijn en niemand vraagt je politieke voorkeur.' })}
    <div class="band"><div class="wrap">
      <div class="deelname">${elk(DEELNAME, d => { const h = href(d.actie); return `<article class="deelvorm ${d.kan ? 'kan' : 'nog-niet'}">
        <h3>${esc(d.titel)}</h3><p>${esc(d.wat)}</p>
        <dl><dt>Wat het niet is</dt><dd>${esc(d.niet)}</dd><dt>Je gegevens</dt><dd>${esc(d.gegevens)}</dd></dl>
        ${h ? `<a class="btn klein-btn ${d.kan ? 'vol' : ''}" href="${esc(h)}" ${h.startsWith('http') ? 'rel="noopener"' : ''}>${esc(d.actie[0])} ${ic('pijl')}</a>` : '<p class="klein">Nog geen contactadres.</p>'}
      </article>`; })}</div>
      <p class="klein">Lidmaatschap, politieke steun, vrijwilligerswerk, deelname aan een discussie en de officiële voordrachtshandtekening zijn vijf verschillende dingen. Het labo vraagt geen van de laatste vier.</p>
    </div></div>`;
  }
};
