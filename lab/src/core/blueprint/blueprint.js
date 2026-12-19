/*
 * De Living Fibonacci Blueprint als gemeenschappelijke taal: 1 · 1 · 2 · 3 · 5 · 8 · 13.
 * Geen verplicht stappenplan. Het beleidslab en de verdiepingspagina lezen deze ene definitie.
 * `stappen` verwijst naar de stappen van het beleidslab (A–G).
 */
export const BLUEPRINT = [
  { n: 1, naam: 'Blueprint', burger: 'Eén gedeelde taal', symbool: 'cirkel',
    uitleg: 'Hetzelfde patroon keert terug op elke schaal: bij één idee, een voorstel, de partij en het platform zelf.', stappen: [] },
  { n: 1, naam: 'Context', burger: 'Het veld', symbool: 'veld',
    uitleg: 'Een voorstel heeft een identiteit, maar bestaat altijd in een veld van mensen, regels en middelen. Het veld mag groeien zonder dat de identiteit verandert.', stappen: ['a', 'b'] },
  { n: 2, naam: 'Tensions', burger: 'Spanningen', symbool: 'vectoren',
    uitleg: 'Twee of meer krachten die elkaar tegenwerken of aanvullen. Een spanning is niet altijd een probleem; soms is ze de voorwaarde voor evenwicht.', stappen: ['c'] },
  { n: 3, naam: 'Manifestations', burger: 'Luisteren, afwegen, bijsturen', symbool: 'driehoek',
    uitleg: 'Drie vormen van mediatie: Sensorium (signalen waarnemen), Conformatio (perspectieven en beperkingen afstemmen) en Synchronia (acties en feedback in de tijd coördineren).', stappen: ['d'] },
  { n: 5, naam: 'Functions', burger: 'Vijf functies', symbool: 'vijf',
    uitleg: 'Inference, design, coordination, orchestration en execution: elk zelfstandig herkenbaar, met eigen contracten, geen alles-in-één-AI.', stappen: ['a', 'e', 'f', 'g'] },
  { n: 8, naam: 'Governance', burger: 'Toezicht en verantwoording', symbool: 'oog',
    uitleg: 'Acht aandachtspunten, vertaald naar rollen, regels, grenzen, registers, bewijs, observatie, bezwaar en correctie.', stappen: ['g'] },
  { n: 13, naam: 'Flourishing', burger: 'Bloei', symbool: 'spiraal',
    uitleg: 'Een resultaat is meer dan een afgewerkt project: autonomie, vertrouwen, dienstverlening, gelijkheid, kennis, samenwerking, minder lasten, toekomstbestendigheid. Een goed resultaat kan een nieuwe cyclus starten.', stappen: ['g'] }
];

/* De vijf functies, met de capability die ze ondersteunt (null = alleen mensen). */
export const FUNCTIES = [
  { id: 'inference', naam: 'Inference', burger: 'Begrijpen', van: 'signalen en bewijs', naar: 'inzichten en vereisten', capabilities: ['SignalAnalysis', 'PerspectiveMapping', 'EvidenceAnalysis'] },
  { id: 'design', naam: 'Design', burger: 'Ontwerpen', van: 'inzichten', naar: 'mogelijke oplossingen', capabilities: ['ProposalDesign'] },
  { id: 'coordination', naam: 'Coordination', burger: 'Afstemmen', van: 'voorstellen', naar: 'verantwoordelijkheden en afhankelijkheden', capabilities: [] },
  { id: 'orchestration', naam: 'Orchestration', burger: 'Plannen', van: 'afhankelijkheden', naar: 'uitvoerbare stappen', capabilities: [] },
  { id: 'execution', naam: 'Execution', burger: 'Uitvoeren en nagaan', van: 'plan', naar: 'uitvoering en resultaten', capabilities: ['OutcomeEvaluation'] }
];

/* Achtvoudige governance: inspiratie, operationalisering en softwaremechanisme. */
export const GOVERNANCE = [
  ['View', 'Juiste interpretatie van bewijs', 'Evidence: bron, datum, feit versus interpretatie'],
  ['Intention', 'Legitieme en expliciete doelen', 'Contracts: elke capability heeft een vastgelegd doel'],
  ['Speech', 'Eerlijke communicatie', 'Herkomstlabels: echt, fictief, gesimuleerd of onzeker'],
  ['Action', 'Rechtmatige uitvoering', 'Gates: geen echte gegevens zonder rechtsgrond en privacyverklaring'],
  ['Livelihood', 'Verantwoord gebruik van middelen', 'Budgetverkenner: gepland, toegekend, uitgegeven, geverifieerd'],
  ['Effort', 'Zorgvuldige inspanning', 'Menselijke goedkeuring per stap, met recht op betwisting'],
  ['Mindfulness', 'Continue observatie', 'Observability: observatorium en wijzigingshistoriek'],
  ['Concentration', 'Focus en consistentie', 'Boundaries: elke capability doet één ding binnen haar grenzen']
];

/* De stappen van het beleidslab, gekoppeld aan de Blueprint, de functies en de AI-capabilities (leeg = alleen mensen). */
export const STAPPEN = [
  { id: 'a', naam: 'Signaal', vraag: 'Wat is de vraag, en wat zeggen anderen?', laag: 'Context', functie: 'inference', capabilities: ['SignalAnalysis'], symbool: 'cirkel' },
  { id: 'b', naam: 'Context', vraag: 'Wie en wat speelt mee?', laag: 'Context', functie: 'inference', capabilities: ['EvidenceAnalysis'], symbool: 'veld' },
  { id: 'c', naam: 'Spanningen', vraag: 'Welke krachten trekken in een andere richting?', laag: 'Tensions', functie: 'inference', capabilities: [], symbool: 'vectoren' },
  { id: 'd', naam: 'Mediatie', vraag: 'Welke perspectieven en richtingen zijn er?', laag: 'Manifestations', functie: 'inference', capabilities: ['PerspectiveMapping', 'ProposalDesign'], symbool: 'driehoek' },
  { id: 'e', naam: 'Ontwerp', vraag: 'Wat stellen we voor, en wat nemen we aan?', laag: 'Functions', functie: 'design', capabilities: [], symbool: 'vijf' },
  { id: 'f', naam: 'Uitvoering', vraag: 'Wie doet wat, en wat hangt waarvan af?', laag: 'Functions', functie: 'orchestration', capabilities: [], symbool: 'vijf' },
  { id: 'g', naam: 'Observatie', vraag: 'Hoe weten we of het werkt?', laag: 'Governance', functie: 'execution', capabilities: ['OutcomeEvaluation'], symbool: 'oog' }
];
