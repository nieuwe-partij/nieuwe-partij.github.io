/*
 * Herkomst: elk gegeven in het labo zegt waar het vandaan komt.
 * Dit is de regel "duidelijke scheiding van demonstratie en echte gegevens", als code.
 */
import { esc } from '../html.js';

export const HERKOMST = {
  geverifieerd: { label: 'Geverifieerd', uitleg: 'Gecontroleerd tegen een officiële of openbare bron, met datum.' },
  fictief: { label: 'Fictief voorbeeld', uitleg: 'Verzonnen om te tonen hoe het werkt. Geen echte gegevens, personen of instellingen.' },
  gesimuleerd: { label: 'Gesimuleerde AI', uitleg: 'Vooraf geschreven of met een eenvoudige regel berekend. Er draait geen AI-model.' },
  onzeker: { label: 'Onzeker', uitleg: 'Onvoldoende gegevens om dit te beoordelen.' },
  eigen: { label: 'Jouw invoer', uitleg: 'Blijft alleen in je browser tot je de pagina herlaadt. Er wordt niets verstuurd of bewaard.' }
};

export const Herkomst = sleutel => {
  const h = HERKOMST[sleutel];
  if (!h) throw new Error(`Onbekende herkomst: ${sleutel}`);
  return `<span class="herkomst h-${esc(sleutel)}" title="${esc(h.uitleg)}">${esc(h.label)}</span>`;
};
