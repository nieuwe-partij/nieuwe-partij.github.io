/* Specimen MediationTriangle: luisteren, afwegen, bijsturen. */
import { esc } from '../../core/html.js';

export const meta = {
  id: 'MediationTriangle', intentie: 'De beweging tussen perspectieven zichtbaar maken.',
  grenzen: 'De mediator stelt voor; mensen beslissen.',
  relaties: ['TensionCompass', 'PolicyProposal'], feedback: 'Argumenten van bezoekers komen bij de richtingen.'
};

export const HOEKEN = [
  ['luisteren', 'Luisteren', 'Sensorium: signalen waarnemen en begrijpen'],
  ['afwegen', 'Afwegen', 'Conformatio: perspectieven, voorstellen en beperkingen afstemmen'],
  ['bijsturen', 'Bijsturen', 'Synchronia: acties en feedback in de tijd coördineren']
];

/* Het voorstel is de entiteit (midden), het proces de beweging (pijlen), de bedoeling de richting. */
export function MediationTriangle(actief, teksten) {
  const plek = { luisteren: [50, 8], afwegen: [92, 84], bijsturen: [8, 84] };
  return `<div class="driehoek">
    <svg viewBox="0 0 100 92" aria-hidden="true"><path class="rand" d="M50 8 92 84H8Z"/><path class="beweging" d="M58 22 80 64M72 84H28M20 64 42 22"/><circle cx="50" cy="58" r="7"/></svg>
    ${HOEKEN.map(([id, naam, uitleg]) => `<button type="button" class="hoek ${id === actief ? 'aan' : ''}" style="left:${plek[id][0]}%;top:${plek[id][1]}%" data-hoek="${id}" aria-pressed="${id === actief}" title="${esc(uitleg)}">${esc(naam)}</button>`).join('')}
  </div>
  <div class="hoek-tekst" aria-live="polite"><p class="klein">${esc(HOEKEN.find(h => h[0] === actief)[2])}</p><p>${esc(teksten[actief])}</p></div>`;
}
