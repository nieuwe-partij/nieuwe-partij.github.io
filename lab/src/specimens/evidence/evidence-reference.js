/* Specimen EvidenceReference: een bron, met feit en interpretatie apart. */
import { esc, datum } from '../../core/html.js';
import { Herkomst } from '../../core/governance/herkomst.js';

export const meta = {
  id: 'EvidenceReference', intentie: 'Tonen waarop een bewering steunt.',
  grenzen: 'Een bron zonder beperkingen bestaat niet; ze worden altijd vermeld.',
  relaties: ['PolicyProposal', 'PromiseTracker'], feedback: 'Een bron kan als onjuist gemeld worden.'
};

export function EvidenceReference(b) {
  return `<article class="bewijs">
    <header><b>${esc(b.titel)}</b>${Herkomst(b.herkomst)}</header>
    <p class="klein">${esc(b.soort)} · ${b.datum ? esc(datum(b.datum)) : 'datum niet vermeld'}</p>
    <dl><dt>Feit</dt><dd>${esc(b.feit)}</dd><dt>Interpretatie</dt><dd>${esc(b.interpretatie)}</dd><dt>Beperking</dt><dd>${esc(b.beperking)}</dd></dl>
  </article>`;
}
