/* Specimen GovernanceObserver: toont bij elke AI-uitvoer wat het is, waar het vandaan komt en wie goedkeurt. */
import { esc, ic, elk } from '../../core/html.js';
import { Herkomst } from '../../core/governance/herkomst.js';

export const meta = {
  id: 'GovernanceObserver', intentie: 'Elke AI-uitvoer controleerbaar maken.',
  grenzen: 'Zonder menselijke goedkeuring blijft een uitvoer een voorstel.',
  relaties: ['CivicSignal', 'PolicyProposal', 'PromiseTracker'], feedback: 'Goedkeuren of betwisten, per stap.'
};

const STAND = { voorstel: 'Voorstel, nog niet beoordeeld', goedgekeurd: 'Goedgekeurd door jou (alleen op dit scherm)', betwist: 'Betwist door jou (alleen op dit scherm)' };

export function AIProvenance(resultaat, oordeel = 'voorstel', sleutel = '') {
  return `<aside class="observer" aria-label="Herkomst van deze uitvoer">
    <div class="rij">${ic('oog')}${Herkomst(resultaat.herkomst.modus)}<b>${esc(resultaat.capability)}</b><span class="klein">adapter: ${esc(resultaat.herkomst.adapter)} ${esc(resultaat.herkomst.versie)}</span></div>
    <ul class="klein">${elk(resultaat.grenzen, g => `<li>${esc(g)}</li>`)}</ul>
    <div class="rij oordeel-rij"><span class="oordeel-stand o-${esc(oordeel)}">${esc(STAND[oordeel])}</span>
      <button type="button" class="btn klein-btn" data-oordeel="goedgekeurd" data-sleutel="${esc(sleutel)}">Goedkeuren</button>
      <button type="button" class="btn klein-btn" data-oordeel="betwist" data-sleutel="${esc(sleutel)}">Betwisten</button></div>
  </aside>`;
}

/* Voor stappen zonder AI: zeg dat ook. */
export const HumanOnly = tekst => `<aside class="observer mens">${ic('mensen')}<span>${esc(tekst)}</span></aside>`;
