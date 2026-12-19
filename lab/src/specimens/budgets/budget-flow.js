/* Specimen BudgetFlow: van gepland tot geverifieerd, met de leemtes zichtbaar. */
import { esc, euro, elk, procent } from '../../core/html.js';

export const meta = {
  id: 'BudgetFlow', intentie: 'Publiek geld volgbaar maken van begroting tot resultaat.',
  grenzen: 'Geen conclusies over fraude uit statistiek. Waar gegevens ophouden, houdt de stroom op.',
  relaties: ['PromiseTracker', 'EvidenceReference'], feedback: 'Een bedrag kan als onjuist gemeld worden.'
};

/* Vijf balken: de vier fasen plus of het resultaat gemeten is. */
export function BudgetStages(post, fasen) {
  return `<ol class="fasen" aria-label="Geldstroom van ${esc(post.titel)}">
    ${elk(fasen, ([sleutel, label, uitleg]) => `<li><span class="fase-naam" title="${esc(uitleg)}">${esc(label)}</span>
      <span class="fase-balk"><i style="width:${procent(post[sleutel] ?? 0, post.gepland)}%"></i></span>
      <span class="fase-bedrag">${esc(euro(post[sleutel]))}</span></li>`)}
    <li class="${post.resultaat.gemeten ? 'gemeten' : 'niet-gemeten'}"><span class="fase-naam">Resultaat gemeten</span><span class="fase-tekst">${esc(post.resultaat.tekst)}</span></li>
  </ol>`;
}

export function DataQuality(post) {
  const label = { goed: 'Goed', beperkt: 'Beperkt', ontbreekt: 'Ontbreekt' }[post.kwaliteit];
  return `<p class="kwaliteit k-${esc(post.kwaliteit)}"><b>Datakwaliteit: ${esc(label)}.</b> ${esc(post.kwaliteitUitleg)}</p>`;
}
