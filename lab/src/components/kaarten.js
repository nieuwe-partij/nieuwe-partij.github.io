/* Onderdelen die op meerdere rubrieken terugkomen. */
import { esc, ic, elk } from '../core/html.js';

export function ChallengeCard(u) {
  return `<article class="uitdaging" id="uitdaging-${esc(u.id)}">
    <header><span class="letter">${esc(u.letter)}</span>${ic(u.icoon)}<h3>${esc(u.titel)}</h3></header>
    <dl>
      <dt>Het probleem</dt><dd>${esc(u.probleem)}</dd>
      <dt>Waarom het ertoe doet</dt><dd>${esc(u.relevantie)}</dd>
      <dt>Wat AI kan doen</dt><dd>${esc(u.ai)}</dd>
      <dt>Wat bij mensen blijft</dt><dd>${esc(u.mens)}</dd>
    </dl>
    <a class="btn klein-btn" href="${esc(u.voorbeeld[1])}">${esc(u.voorbeeld[0])} ${ic('pijl')}</a>
  </article>`;
}

/* Kop van een rubriek, met het symbool uit de visuele grammatica. */
export const RubriekKop = ({ icoon, label, titel, intro, extra = '' }) => `<div class="band labhero kort"><div class="wrap">
  <div class="kop-ic">${ic(icoon)}<p class="badge licht">${esc(label)}</p>${extra}</div>
  <h1>${esc(titel)}</h1>${intro ? `<p class="lead">${esc(intro)}</p>` : ''}
</div></div>`;

export const lijst = items => `<ul>${elk(items, i => `<li>${esc(i)}</li>`)}</ul>`;
