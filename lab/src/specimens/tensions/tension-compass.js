/* Specimen TensionCompass: twee krachten, en wat we erover afspreken. */
import { esc, ic, elk } from '../../core/html.js';
import { principe } from '../../core/bronnen.js';

export const meta = {
  id: 'TensionCompass', intentie: 'Een spanning zichtbaar maken zonder één kant te laten winnen.',
  grenzen: 'Geen principe krijgt automatisch voorrang.',
  relaties: ['MediationTriangle', 'PrincipleCard'], feedback: 'Wie een spanning anders ziet, kan een argument toevoegen.'
};

export function TensionCompass(s) {
  const namen = elk(s.principes, id => { const p = principe(id); return p ? `<span class="chip stil">${ic(p.icoon)}${esc(p.naam)}</span>` : ''; });
  return `<article class="spanning-kompas">
    <div class="vectoren" aria-label="${esc(s.links)} tegenover ${esc(s.rechts)}">
      <span class="pool links">${esc(s.links)}</span>
      <svg viewBox="0 0 120 20" aria-hidden="true"><path d="M58 10H6M14 4 6 10l8 6M62 10h52M106 4l8 6-8 6"/></svg>
      <span class="pool rechts">${esc(s.rechts)}</span>
    </div>
    <p class="chips">${namen}</p>
    <dl>
      <dt>Belanghebbenden</dt><dd>${esc(s.belanghebbenden)}</dd>
      <dt>Gewenste richting</dt><dd>${esc(s.richting)}</dd>
      <dt>Grenzen</dt><dd>${esc(s.grenzen)}</dd>
      <dt>Risico's</dt><dd>${esc(s.risicos)}</dd>
      <dt>Evaluatiecriteria</dt><dd>${esc(s.criteria)}</dd>
    </dl>
  </article>`;
}
