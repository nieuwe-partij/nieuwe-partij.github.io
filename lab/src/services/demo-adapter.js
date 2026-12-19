/*
 * Deterministische demo-adapter: dezelfde invoer geeft altijd dezelfde uitvoer.
 * Er draait geen AI-model. Signalen worden gekoppeld met een eenvoudige woordvergelijking;
 * de andere capabilities geven de vooraf geschreven inhoud van een scenario terug.
 */
import { SCENARIOS, scenario } from '../../data/scenarios.js';
import { bijdragen, programma } from '../core/bronnen.js';

const normaal = t => String(t).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
const telTreffers = (tekst, woorden) => woorden.filter(w => tekst.includes(normaal(w))).length;

/* Beste scenario voor een vrije vraag, of null. */
export function zoekScenario(tekst) {
  const t = normaal(tekst);
  let beste = null, score = 0;
  for (const s of SCENARIOS) {
    const n = telTreffers(t, s.trefwoorden);
    if (n > score) { beste = s; score = n; }
  }
  return beste;
}

/* Beste groep uit de fictieve bijdragen van de partijsite, of null. */
export function zoekGroep(tekst) {
  const t = normaal(tekst);
  let beste = null, score = 0;
  for (const [punt, data] of Object.entries(bijdragen())) {
    for (const groep of data.clusters) {
      const n = telTreffers(t, groep.trefwoorden);
      if (n > score) { beste = { punt, groep }; score = n; }
    }
  }
  return beste;
}

const BEPERKING = 'Woordvergelijking: het labo herkent woorden, het begrijpt je zin niet.';

function signaalAnalyse({ tekst }) {
  const s = zoekScenario(tekst), g = zoekGroep(tekst);
  if (!s && !g) {
    return { samenvatting: 'Geen bekend onderwerp herkend.', themas: [], verwant: [], tegenstrijdigheden: [],
      onzekerheden: [BEPERKING, 'In deze versie herkent het labo alleen onderwerpen uit twee voorbeeldscenario\'s en drie programmapunten. Een mens zou je bijdrage lezen.'] };
  }
  const pp = g && programma().find(p => p.id === g.punt);
  const themas = [...(s ? s.signaal.themas : []), ...(g ? [g.groep.titel] : [])];
  const verwant = [...(g ? g.groep.bijdragen : []), ...(s ? s.signaal.verwant : [])].slice(0, 4);
  return {
    samenvatting: s ? s.signaal.samenvatting : `Je bijdrage lijkt te gaan over: ${g.groep.titel.toLowerCase()}${pp ? ` (${pp.titel})` : ''}.`,
    themas: [...new Set(themas)], verwant,
    tegenstrijdigheden: s ? s.signaal.tegenstrijdigheden : (g.groep.toets || []).filter(([, o]) => o === 'spanning').map(([, , u]) => u),
    onzekerheden: [BEPERKING, ...(s ? s.signaal.onzekerheden : [])],
    scenario: s ? s.id : undefined
  };
}

function vanScenario(id) {
  const s = scenario(id);
  if (!s) throw new Error(`Geen scenario met id ${id}.`);
  return s;
}

export const demoAdapter = {
  naam: 'demo', modus: 'gesimuleerd', versie: '1.0',
  voer(capability, invoer) {
    switch (capability) {
      case 'SignalAnalysis': return signaalAnalyse(invoer);
      case 'PerspectiveMapping': { const s = vanScenario(invoer.scenario); return { perspectieven: s.mediatie.perspectieven, ondervertegenwoordigd: s.mediatie.ondervertegenwoordigd }; }
      case 'ProposalDesign': return { opties: vanScenario(invoer.scenario).mediatie.opties };
      case 'EvidenceAnalysis': return { bronnen: vanScenario(invoer.scenario).bronnen };
      case 'OutcomeEvaluation': { const o = vanScenario(invoer.scenario).observatie; return { resultaten: o.indicatoren, conclusie: o.conclusie }; }
      default: throw new Error(`De demo-adapter kent ${capability} niet.`);
    }
  }
};
