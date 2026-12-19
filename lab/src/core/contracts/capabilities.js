/*
 * Contracten van de AI-capabilities. Elke capability doet één ding, met vaste invoer en uitvoer.
 * Een type eindigend op '?' is optioneel. De grenzen zijn even bindend als de types.
 * Elke uitvoer is een voorstel: een mens keurt goed of betwist (menselijkeGoedkeuring).
 */
export const CAPABILITIES = {
  SignalAnalysis: {
    functie: 'inference', doel: 'Een bijdrage van een burger structureren.',
    invoer: { tekst: 'string', context: 'string?', onderwerp: 'string?' },
    uitvoer: { samenvatting: 'string', themas: 'array', verwant: 'array', tegenstrijdigheden: 'array', onzekerheden: 'array', scenario: 'string?' },
    grenzen: ['Beoordeelt geen personen.', 'Middelt minderheidsstandpunten niet weg.', 'Zegt wat het niet herkent.']
  },
  PerspectiveMapping: {
    functie: 'inference', doel: 'De betrokken perspectieven zichtbaar maken.',
    invoer: { scenario: 'string' },
    uitvoer: { perspectieven: 'array', ondervertegenwoordigd: 'array' },
    grenzen: ['De grootste of luidste groep is niet vanzelf representatief.']
  },
  ProposalDesign: {
    functie: 'design', doel: 'Van een signaal naar verschillende beleidsopties.',
    invoer: { scenario: 'string' },
    uitvoer: { opties: 'array' },
    grenzen: ['Stelt opties voor, kiest er geen.', 'Elke optie heeft risico\'s en toetsbare aannames.']
  },
  EvidenceAnalysis: {
    functie: 'inference', doel: 'Bronnen structureren en feit van interpretatie scheiden.',
    invoer: { scenario: 'string' },
    uitvoer: { bronnen: 'array' },
    grenzen: ['Vermeldt bron, datum, beperkingen en onzekerheid.']
  },
  OutcomeEvaluation: {
    functie: 'execution', doel: 'Doelen, acties en aantoonbare resultaten naast elkaar leggen.',
    invoer: { scenario: 'string' },
    uitvoer: { resultaten: 'array', conclusie: 'string' },
    grenzen: ['Een evaluatie is een voorstel, nooit een definitief oordeel.']
  }
};

const isType = (type, w) => (type === 'array' ? Array.isArray(w) : typeof w === type);

/* Geeft de lijst fouten terug; leeg betekent: voldoet aan het contract. */
export function controleer(vorm, waarde) {
  if (!waarde || typeof waarde !== 'object') return ['Geen object.'];
  const fouten = [];
  for (const [veld, t] of Object.entries(vorm)) {
    const optioneel = t.endsWith('?'), type = t.replace('?', '');
    const w = waarde[veld];
    if (w == null) { if (!optioneel) fouten.push(`Veld ontbreekt: ${veld}.`); continue; }
    if (!isType(type, w)) fouten.push(`Veld ${veld} is geen ${type}.`);
  }
  return fouten;
}
