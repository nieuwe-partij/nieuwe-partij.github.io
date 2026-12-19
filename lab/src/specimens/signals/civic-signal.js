/* Specimen CivicSignal: een bijdrage van een burger, gestructureerd. */
import { esc, elk } from '../../core/html.js';

export const meta = {
  id: 'CivicSignal', intentie: 'Een bijdrage begrijpen zonder ze te vervormen.',
  grenzen: 'De oorspronkelijke tekst blijft zichtbaar; minderheden worden niet weggemiddeld.',
  relaties: ['PolicyProposal', 'GovernanceObserver'], feedback: 'De burger kan aangeven dat de samenvatting niet klopt.'
};

export function CivicSignal(tekst, uitvoer) {
  const blok = (titel, items) => items.length ? `<div><h4>${esc(titel)}</h4><ul>${elk(items, i => `<li>${esc(i)}</li>`)}</ul></div>` : '';
  return `<div class="signaal">
    <blockquote>${esc(tekst)}</blockquote>
    <p><b>Samenvatting:</b> ${esc(uitvoer.samenvatting)}</p>
    ${uitvoer.themas.length ? `<p class="chips">${elk(uitvoer.themas, t => `<span class="chip stil">${esc(t)}</span>`)}</p>` : ''}
    <div class="signaal-blokken">
      ${blok('Verwante signalen (fictief)', uitvoer.verwant)}
      ${blok('Mogelijke tegenstrijdigheden', uitvoer.tegenstrijdigheden)}
      ${blok('Onzekerheden', uitvoer.onzekerheden)}
    </div>
  </div>`;
}
