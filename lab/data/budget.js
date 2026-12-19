/*
 * FICTIEVE BEGROTINGSGEGEVENS voor de budgetverkenner: een gemeentelijk mobiliteitsproject
 * in de verzonnen gemeente Voorbeeldegem. Bedragen in euro.
 *
 * Vijf fasen, die je niet mag verwarren:
 *   gepland      budget in de begroting (een intentie)
 *   toegekend    vastgelegd: een gunning, een subsidiebesluit of een vastlegging
 *   uitgegeven   werkelijk betaald
 *   geverifieerd betaling gecontroleerd tegen factuur en oplevering
 *   resultaat    het maatschappelijke resultaat is gemeten (of niet)
 * null = het gegeven ontbreekt; we tonen de leemte in plaats van ze op te vullen.
 */
export const FASEN = [
  ['gepland', 'Gepland', 'In de begroting'],
  ['toegekend', 'Toegekend', 'Vastgelegd via gunning, besluit of subsidie'],
  ['uitgegeven', 'Uitgegeven', 'Werkelijk betaald'],
  ['geverifieerd', 'Geverifieerd', 'Gecontroleerd tegen factuur en oplevering']
];

export const SOORTEN = {
  contract: 'Contract na openbare aanbesteding',
  eigen: 'Eigen werking van de gemeente',
  subsidie: 'Subsidie aan derden'
};

export const PROJECT = {
  herkomst: 'fictief',
  gemeente: 'Voorbeeldegem',
  titel: 'Veilige schoolroutes 2025–2027',
  verantwoordelijk: 'Schepen van mobiliteit (politiek), dienst mobiliteit (uitvoering)',
  bijgewerkt: '2026-11-30',
  middelen: [
    { bron: 'Eigen middelen van de gemeente', bedrag: 930000 },
    { bron: 'Subsidie van de Vlaamse overheid', bedrag: 600000 }
  ],
  posten: [
    { id: 'fietspaden', titel: 'Vrijliggende fietspaden', soort: 'contract', wie: 'Aannemer, gegund na openbare aanbesteding',
      gepland: 1200000, toegekend: 1150000, uitgegeven: 780000, geverifieerd: 600000,
      resultaat: { gemeten: true, tekst: 'Fietstelling 2026: 41 procent van de leerlingen fietst (35 procent in 2024).' },
      kwaliteit: 'goed', kwaliteitUitleg: 'Gunning, facturen en opleveringsverslagen zijn beschikbaar. 180.000 euro aan facturen wacht nog op de opleveringscontrole.' },
    { id: 'schoolstraten', titel: 'Schoolstraten aan vier scholen', soort: 'eigen', wie: 'Dienst mobiliteit',
      gepland: 210000, toegekend: 190000, uitgegeven: 160000, geverifieerd: 160000,
      resultaat: { gemeten: true, tekst: 'Drie van de vier schoolstraten zijn ingevoerd; bij de vierde loopt een bemiddeling.' },
      kwaliteit: 'beperkt', kwaliteitUitleg: 'Personeelskosten zijn geschat op basis van uren; ze worden niet per project geboekt.' },
    { id: 'sensibilisering', titel: 'Fietslessen en sensibilisering via de scholen', soort: 'subsidie', wie: 'Vier scholen, via een gemeentelijke subsidie',
      gepland: 120000, toegekend: 100000, uitgegeven: 80000, geverifieerd: 0,
      resultaat: { gemeten: false, tekst: 'Niet gemeten: er is geen indicator afgesproken.' },
      kwaliteit: 'ontbreekt', kwaliteitUitleg: 'De scholen moeten de besteding pas in 2027 verantwoorden. Tot dan is niet controleerbaar waaraan het geld ging.' }
  ],
  besluiten: [
    { datum: '2024-12-16', orgaan: 'Gemeenteraad', wat: 'Meerjarenplan 2025–2030 goedgekeurd, met 1.530.000 euro voor veilige schoolroutes.' },
    { datum: '2025-03-24', orgaan: 'Gemeenteraad', wat: 'Fietspaden gegund aan de laagste regelmatige bieder (drie offertes).' },
    { datum: '2025-05-12', orgaan: 'Vlaamse overheid', wat: 'Subsidie van 600.000 euro toegekend.' },
    { datum: '2025-09-01', orgaan: 'College van burgemeester en schepenen', wat: 'Schoolstraten aan drie scholen ingevoerd.' },
    { datum: '2026-06-22', orgaan: 'Gemeenteraad', wat: 'Tussentijdse evaluatie besproken; vierde schoolstraat uitgesteld na bezwaar.' }
  ],
  resultaten: [
    { doel: 'Meer kinderen met de fiets naar school', verwacht: '45 procent in 2027', gemeten: '41 procent in 2026', status: 'gedeeltelijk' },
    { doel: 'Schoolstraten aan vier scholen', verwacht: '4', gemeten: '3', status: 'gedeeltelijk' },
    { doel: 'Minder verkeersongevallen met kinderen', verwacht: '30 procent minder in 2027', gemeten: null, status: 'onbekend', reden: 'De cijfers van 2026 zijn nog niet gepubliceerd.' },
    { doel: 'Onderhoud na 2027 verzekerd', verwacht: 'Onderhoudsbudget in de begroting', gemeten: null, status: 'onbekend', reden: 'Er staat geen onderhoudsbudget in de begroting.' }
  ]
};

/* Totalen per fase over alle posten. */
export const totaal = fase => PROJECT.posten.reduce((s, p) => s + (p[fase] ?? 0), 0);
