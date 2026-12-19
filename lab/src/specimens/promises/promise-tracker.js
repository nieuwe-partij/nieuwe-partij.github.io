/* Specimen PromiseTracker: van belofte tot resultaat, met bewijs, tegenspraak en onzekerheid. */
import { esc, ic, elk, datum } from '../../core/html.js';
import { Herkomst } from '../../core/governance/herkomst.js';

export const meta = {
  id: 'PromiseTracker', intentie: 'Het verschil tussen beloven, beslissen en realiseren zichtbaar maken.',
  grenzen: 'Een status wordt nooit door één AI-interpretatie bepaald.',
  relaties: ['BudgetFlow', 'EvidenceReference', 'GovernanceObserver'], feedback: 'Elke status kan betwist worden.'
};

export const StatusLabel = (sleutel, statussen) => `<span class="pstatus ps-${esc(sleutel)}">${esc(statussen[sleutel])}</span>`;

export function PromiseRow(b, statussen, gekozen) {
  return `<button type="button" class="belofte-rij ${gekozen ? 'aan' : ''}" data-belofte="${esc(b.id)}" aria-pressed="${gekozen}">
    <span>${esc(b.belofte)}</span>${StatusLabel(b.status, statussen)}</button>`;
}

export function PromiseDetail(b, statussen, keten, correctieLink) {
  const fase = f => b.keten.find(k => k.fase === f);
  return `<article class="belofte">
    <div class="rij">${StatusLabel(b.status, statussen)}${Herkomst(b.herkomst)}<span class="klein">Bijgewerkt op ${esc(datum(b.bijgewerkt))}</span></div>
    <h3>${esc(b.belofte)}</h3>
    <p class="klein">${esc(b.wie)} · Verantwoordelijk: ${esc(b.verantwoordelijk)}</p>
    <h4>Waarom deze status?</h4><p>${esc(b.waarom)}</p>
    <ol class="keten5">${elk(keten, f => { const k = fase(f); return `<li class="${k?.datum ? 'gezet' : 'open'}"><b>${esc(f)}</b><span class="klein">${k?.datum ? esc(datum(k.datum)) : 'niet bereikt'}</span><span>${esc(k?.tekst || '')}</span></li>`; })}</ol>
    <div class="belofte-raster">
      <div><h4>Mijlpalen</h4><ul class="mijlpalen">${elk(b.mijlpalen, ([m, ok]) => `<li class="${ok ? 'ok' : 'nog'}">${ic(ok ? 'vink' : 'klok')}${esc(m)}</li>`)}</ul></div>
      <div><h4>Bewijsstukken (fictief)</h4><ul>${elk(b.bewijs, x => `<li>${esc(x.titel)} <span class="klein">(${esc(x.soort)})</span></li>`)}</ul></div>
      <div><h4>Tegenspraak</h4>${b.tegenspraak.length ? `<ul>${elk(b.tegenspraak, t => `<li><b>${esc(t.wie)}:</b> ${esc(t.zegt)}</li>`)}</ul>` : '<p class="klein">Geen tegenspraak ontvangen.</p>'}</div>
      <div><h4>Onzekerheid</h4><p>${esc(b.onzekerheid)}</p></div>
    </div>
    <div class="toekenning">${ic('oog')}<div><b>Hoe de status werd toegekend.</b> Door: ${esc(b.toekenning.door)}. Het AI-voorstel was "${esc(b.toekenning.ai)}", met zekerheid: ${esc(b.toekenning.aiZekerheid)} Het AI-voorstel staat apart en beslist niet.</div></div>
    ${correctieLink ? `<a class="btn klein-btn" href="${esc(correctieLink)}">Meld een correctie</a>` : ''}
  </article>`;
}
