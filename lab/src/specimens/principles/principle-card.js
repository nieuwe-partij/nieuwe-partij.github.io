/* Specimen PrincipleCard: één principe, in een veld van dertien of als detail. */
import { esc, ic, elk, opCirkel } from '../../core/html.js';
import { principe } from '../../core/bronnen.js';

export const meta = {
  id: 'PrincipleCard', intentie: 'Een principe begrijpelijk maken en verbinden met de praktijk.',
  grenzen: 'Een principe vervangt geen wet, mensenrecht of democratische procedure.',
  relaties: ['TensionCompass'], feedback: 'Kritiek op een principe is welkom via Doe mee.'
};

/* Dertien knoppen op een cirkel; lijnen naar de verwante principes van het gekozen principe. */
export function PrincipleField(lijst, gekozen) {
  const posities = opCirkel(lijst.length), pos = i => posities[i];
  const plek = Object.fromEntries(lijst.map((p, i) => [p.id, pos(i)]));
  const g = lijst.find(p => p.id === gekozen);
  const lijnen = g ? elk(g.verwant, id => plek[id] ? `<line x1="${plek[g.id][0]}" y1="${plek[g.id][1]}" x2="${plek[id][0]}" y2="${plek[id][1]}"/>` : '') : '';
  return `<div class="veld13">
    <svg class="veld13-lijnen" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="41"/>${lijnen}</svg>
    ${elk(lijst, (p, i) => `<button type="button" class="p13 ${p.id === gekozen ? 'aan' : ''} ${g?.verwant.includes(p.id) ? 'verwant' : ''}" style="left:${pos(i)[0]}%;top:${pos(i)[1]}%" data-principe="${esc(p.id)}" aria-pressed="${p.id === gekozen}">${ic(p.icoon)}<span>${esc(p.naam)}</span></button>`)}
    <div class="veld13-kern" aria-hidden="true">${ic('kompas')}<span>13 principes</span></div>
  </div>`;
}

export function PrincipleDetail(p) {
  return `<div class="pdetail">
    <div class="kop-ic">${ic(p.icoon)}<h3>${esc(p.naam)}</h3></div>
    <p class="betekenis">${esc(p.betekenis)}</p>
    <dl>
      <dt>In de praktijk</dt><dd>${esc(p.praktijk)}</dd>
      <dt>Om over na te denken</dt><dd><i>${esc(p.vraag)}</i></dd>
      <dt>Verwant met</dt><dd class="chips">${elk(p.verwant, id => { const v = principe(id); return v ? `<button type="button" class="chip" data-principe="${esc(id)}">${ic(v.icoon)}${esc(v.naam)}</button>` : ''; })}</dd>
    </dl>
  </div>`;
}

/* Tweede weergave: het principe als waarneembaar gedrag van het platform. */
export function PrincipleBehaviour(p) {
  return `<article class="gedrag">
    <h3>${ic(p.icoon)}Hoe beschermen we ${esc(p.naam.toLowerCase())}?</h3>
    <p>${esc(p.bescherming)}</p>
    <ul>${elk(p.gedrag, g => `<li>${esc(g)}</li>`)}</ul>
    <a href="${esc(p.inLabo[1])}">${esc(p.inLabo[0])} ${ic('pijl')}</a>
  </article>`;
}
