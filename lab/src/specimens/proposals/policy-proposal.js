/* Specimen PolicyProposal: een voorstel met zijn aannames en toetsbare verwachtingen. */
import { esc, elk } from '../../core/html.js';

export const meta = {
  id: 'PolicyProposal', intentie: 'Een voorstel toetsbaar maken.',
  grenzen: 'Een voorstel is geen beslissing. Aannames staan er altijd bij.',
  relaties: ['CivicSignal', 'PromiseTracker'], feedback: 'Elke aanname kan betwist worden.'
};

const lijst = (titel, items) => `<div><h4>${esc(titel)}</h4><ul>${elk(items, i => `<li>${esc(i)}</li>`)}</ul></div>`;

export function PolicyProposal(v) {
  return `<article class="voorstel">
    <h3>${esc(v.titel)}</h3>
    <dl><dt>Doel</dt><dd>${esc(v.doel)}</dd><dt>Mechanisme</dt><dd>${esc(v.mechanisme)}</dd><dt>Kosten</dt><dd>${esc(v.kosten)}</dd></dl>
    <div class="voorstel-raster">
      ${lijst('Verwachte voordelen', v.voordelen)}${lijst('Risico\'s', v.risicos)}
      ${lijst('Aannames', v.aannames)}${lijst('Toetsbare verwachtingen', v.verwachtingen)}
    </div>
    <p class="klein">Betrokken: ${esc(v.betrokkenen.join(', '))}.</p>
  </article>`;
}

export function ProposalOption(o, argumenten = []) {
  return `<article class="optie" data-optie="${esc(o.id)}">
    <h4>${esc(o.titel)}</h4>
    <p>${esc(o.mechanisme)}</p>
    <p class="klein"><b>Voordelen:</b> ${esc(o.voordelen)}<br><b>Risico's:</b> ${esc(o.risicos)}</p>
    ${argumenten.length ? `<ul class="argumenten">${elk(argumenten, a => `<li class="arg-${esc(a.kant)}"><b>${a.kant === 'voor' ? 'Voor' : 'Tegen'}:</b> ${esc(a.tekst)}</li>`)}</ul>` : ''}
  </article>`;
}
