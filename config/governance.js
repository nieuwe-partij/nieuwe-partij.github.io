/*
 * Governance: het groeiende observatorium (pijler Opvolging) en het gedachtegoed
 * achter onze statuten (subpagina #statuten).
 *
 * Bronnen: het statutenmodel in fountain-of-love/operating-model en het artikel
 * "Ons soevereiniteitskompas". De artikelnummers verwijzen naar dat model.
 */

/* Dezelfde functie, een steeds rijkere context. `nu`: de fase waarin we vandaag zitten. */
const OBSERVATORIUM = [
  { titel: 'Oprichting', wat: 'Handtekeningen, administratieve vereisten, organisatie.', nu: true },
  { titel: 'Interne werking', wat: 'Rollen, verantwoordelijkheden, financiering en beslissingen.', link: '#statuten' },
  { titel: 'Programmaontwikkeling', wat: 'Onderzoek, voorstellen, afwegingen en goedkeuringen.', link: '#laboratorium' },
  { titel: 'Democratisch mandaat', wat: 'Toezeggingen, acties, resultaten en bijsturing.' }
];

const STATUTEN = {
  kop: 'Onze statuten: de afspraken die we onszelf opleggen.',
  intro: 'Statuten zijn de grondregels van een organisatie: wie wanneer beslist, hoe macht circuleert, hoe geld geen invloed koopt en hoe ze zichzelf corrigeert. Dit zijn de statuten van onze partij. Vertrouwen groeit uit zulke heldere afspraken, niet uit goede bedoelingen alleen.',
  ambitie: 'Vandaag gelden ze voor de partij. Op termijn willen we dat ze uitgroeien tot afspraken voor onze samenleving: een levend document dat mee evolueert, en dat we eerst op onszelf toepassen voor we het anderen voorstellen.',
  vertrek: 'Niet het wiel heruitvinden: we vertrekken van een bestaand en uitgewerkt statutenmodel en combineren wat elders al werkt.',
  dimensies: [
    { id: 'collectief', titel: 'Collectieve soevereiniteit', kern: 'Iedereen telt, niet alles tegelijk.', icoon: 'mensen',
      inspiratie: 'Het Zwitserse politieke model',
      uitleg: 'Elk lid heeft stemrecht. Niet elke beslissing gaat naar stemming. Wie telt, telt wanneer het ertoe doet. Beslissingen die de kern raken, krijgen extra zorg: drempels, bedenktijd en soms een dubbele meerderheid. Zo voorkomen we stemmoeheid en dat snelheid of volume de macht verschuift.' },
    { id: 'economisch', titel: 'Economische soevereiniteit', kern: 'Geld mag nooit toegang tot macht worden.', icoon: 'weegschaal',
      inspiratie: 'Intercommunales: partners die kosten en opbrengsten delen',
      uitleg: 'Lidgeld en bijdragen maken de werking mogelijk. Ze geven geen extra stemrecht en sturen geen beslissingen. Bijdragen zijn wederkerig, proportioneel en transparant; bijdragen in natura, kennis of arbeid tellen even zwaar. Lid worden kan ongeacht je financiële draagkracht.' },
    { id: 'rollen', titel: 'Scheiding van rollen', kern: 'Drie rollen, één evenwicht.', icoon: 'driehoek',
      inspiratie: 'Separation of duties: functiescheiding',
      uitleg: 'De Algemene Vergadering is de bron van legitimiteit. Het Steering Committee bewaakt richting en waarden, onafhankelijk, en zijn aanbevelingen binden het bestuur tenzij dat gemotiveerd afwijkt. De Raad van Bestuur voert uit en maakt beslissingen wettig en haalbaar. Geen orgaan kan zichzelf controleren, legitimeren of overstijgen.' },
    { id: 'cultuur', titel: 'Cultuur, ritme en menselijke maat', kern: 'Goed bestuur ademt.', icoon: 'blad',
      uitleg: 'Respect voor het ritme van mensen, tijd voor reflectie en herstel, en het recht om te leren en bij te sturen. Drie zinnen geven richting: herstel vóór sanctie, dialoog vóór escalatie, zorg vóór snelheid.' },
    { id: 'zelfcorrectie', titel: 'Zelfcorrectie en noodrem', kern: 'Wanneer het systeem zichzelf moet beschermen.', icoon: 'anker',
      uitleg: 'Wijkt de organisatie structureel af van haar doel en waarden, dan kan het Steering Committee of een vijfde van de leden een herijking vragen, om coherentie te herstellen en niet om te straffen. Faalt ook dat, dan volgt een vooraf vastgelegde onafhankelijke gerechtelijke toets. De noodrem is er om misbruik onaantrekkelijk te maken, niet om gebruikt te worden.' }
  ],
  /*
   * De dertien artikels van het statutenmodel. `principe`: het leidend principe uit het model.
   * `dimensies`: welke van de vijf dimensies het artikel ondersteunt (ids hierboven).
   */
  artikels: [
    { nr: 1, titel: 'Naam en identificatie', icoon: 'oog', principe: 'Wie we zijn, is helder en verifieerbaar.',
      regelt: 'De naam van de organisatie en wat op elk officieel stuk moet staan, zodat iedereen weet met wie hij te maken heeft.', dimensies: [] },
    { nr: 2, titel: 'Zetel', icoon: 'anker', principe: 'Een vaste thuis, vrij in beweging.',
      regelt: 'Waar de organisatie gevestigd is en hoe ze afdelingen kan openen.', dimensies: [] },
    { nr: 3, titel: 'Doel en bestaansreden', icoon: 'kompas', principe: 'Oorsprong en richting.',
      regelt: 'Waarom we bestaan en wat we doen. Het doel is de toetssteen: wie ervan afwijkt, kan aangesproken worden.', dimensies: ['zelfcorrectie'] },
    { nr: 4, titel: 'Leden en lidmaatschap', icoon: 'mensen', principe: 'Ieder lid behoudt zijn eigenheid binnen een gedeeld veld van vertrouwen.',
      regelt: 'Wie lid kan worden, welke rechten en plichten daarbij horen, en hoe bijdragen werken: proportioneel, ook in tijd of kennis, en nooit in ruil voor extra stemrecht.', dimensies: ['collectief', 'economisch'] },
    { nr: 5, titel: 'Algemene Vergadering', icoon: 'ringen', principe: 'Collectieve wijsheid.',
      regelt: 'De vergadering van alle leden is de bron van legitimiteit. Ze regelt quorum, drempels en bedenktijd, en richt een onafhankelijk Steering Committee op.', dimensies: ['collectief', 'rollen'] },
    { nr: 6, titel: 'Raad van Bestuur', icoon: 'zuil', principe: 'Bestuur is hoederschap, geen macht.',
      regelt: 'Het bestuur voert uit, vertegenwoordigt de organisatie en legt verantwoording af. Belangenconflicten worden gemeld en het lid in kwestie beslist niet mee.', dimensies: ['rollen'] },
    { nr: 7, titel: 'Waarden en cultuur', icoon: 'blad', principe: 'Cultuur is de onzichtbare architectuur van ons samenzijn.',
      regelt: 'Het ethisch kompas waaraan elke beslissing getoetst wordt. Hier staan onze dertien principes, als levend document dat mee kan groeien.', dimensies: ['cultuur'] },
    { nr: 8, titel: 'Middelen en zorg', icoon: 'weegschaal', principe: 'Middelen dienen het geheel, niet het gewin.',
      regelt: 'Waar het geld vandaan komt, hoe het besteed wordt en hoe dat publiek verantwoord wordt. Bijdragen zijn wederkerig en transparant. Zorg voor mensen hoort bij de werking: welzijn, opleiding en ondersteuning, zoals coaching of een bijstandsfonds.', dimensies: ['economisch'] },
    { nr: 9, titel: 'Activiteiten, ritme en feedback', icoon: 'spiraal', principe: 'Leren door te handelen, groeien door terugkoppeling.',
      regelt: 'Hoe we plannen, met rust- en reflectiemomenten na elke grote cyclus. Hoe we deelname en co-creatie mogelijk maken, en de impact van wat we doen meten en delen, ook de lessen en mislukkingen.', dimensies: ['cultuur'] },
    { nr: 10, titel: 'Communicatie en kennisdeling', icoon: 'venster', principe: 'Kennis circuleert vrij, en wordt beschermd waar zorg dat vraagt.',
      regelt: 'Publieke verantwoording, open publicaties, wie namens de organisatie spreekt en hoe de digitale infrastructuur veilig blijft.', dimensies: [] },
    { nr: 11, titel: 'Governance en toezicht', icoon: 'driehoek', principe: 'Evenwicht in beweging.',
      regelt: 'Controle, een lerende cultuur waarin fouten bouwstenen zijn, herstel en bemiddeling. Met een herijking bij structurele afwijking, en als laatste middel een noodrem met onafhankelijke gerechtelijke toets.', dimensies: ['rollen', 'cultuur', 'zelfcorrectie'] },
    { nr: 12, titel: 'Ontbinding en vereffening', icoon: 'stenen', principe: 'Ontbinding is transformatie, geen einde.',
      regelt: 'Wat er gebeurt als de organisatie stopt. Geen enkel deel van het vermogen gaat naar leden, bestuurders of oprichters; kennis blijft publiek toegankelijk.', dimensies: ['economisch'] },
    { nr: 13, titel: 'Hernieuwing en toekomst', icoon: 'vonk', principe: 'Elke voltooiing is het begin van iets nieuws.',
      regelt: 'De missie blijft behouden bij elke verandering, en iedereen die zich erin herkent, mag ze verder dragen.', dimensies: [] }
  ],
  /*
   * Een spanning die we benoemen: onze licentie verbiedt het werk te gebruiken om macht te verwerven,
   * en een partij zoekt net een mandaat. `voorwaarden`: waaraan we dat mandaat binden.
   */
  mandaat: {
    intro: 'Onze licentie verbiedt dat dit werk gebruikt wordt om gezag, controle of macht te verwerven. Een partij zoekt net een mandaat. Die spanning redeneren we niet weg. We zoeken macht in het huidige systeem om ze terug te geven, niet om ze te houden: een mandaat als brug.',
    voorwaarden: [
      'De partij verwerft geen gezag over de vzw of de commons. Die blijven onafhankelijk.',
      'Een mandaat in het huidige systeem dient om macht terug te geven: meer inspraak, meer transparantie, minder concentratie.',
      'We leggen publiek verantwoording af over die overdracht. De noodrem uit onze statuten geldt ook hier.'
    ],
    stand: 'Vandaag is dit een verklaring. We willen ze steviger vastleggen: in onze statuten, en als verduidelijking in de licentie van Fountain of Love zelf.'
  },
  /* Wat dit vandaag wel en niet is. */
  stand: [
    'Het statutenmodel bestaat, is openbaar en is juridisch getoetst: een uitgewerkt sjabloon voor een vzw.',
    'Voor de partij moeten we het nog aanpassen en laten nakijken. Een politieke partij heeft bijkomende wettelijke verplichtingen, onder meer over financiering en verkiezingsuitgaven.',
    'Het statutenmodel heeft eigen dertien waarden. In onze statuten komen daar de dertien principes van deze partij in de plaats (artikel 7).',
    'Zolang de statuten niet zijn neergelegd, zijn dit intenties, geen rechten die je kan afdwingen.'
  ],
  bronnen: [
    { titel: 'Statutenmodel (oprichtingsdocument)', rol: 'De artikels', uitleg: 'Het uitgewerkte statutenmodel waarop de dertien artikels op deze pagina gebaseerd zijn.', url: 'https://github.com/fountain-of-love/operating-model/blob/main/Oprichtingsdocument-FoL_vzw.md' },
    { titel: 'Operating model van Fountain of Love', rol: 'Het geheel', uitleg: 'Doel, missie, visie en werkingsprincipes waarin het statutenmodel past.', url: 'https://github.com/fountain-of-love/operating-model' },
    { titel: 'Ons soevereiniteitskompas', rol: 'Het gedachtegoed', uitleg: 'Artikel over hoe we macht, geld, besluitvorming en zorg in balans houden.', url: 'https://www.linkedin.com/pulse/ons-soevereiniteitskompas-yves-langeraert-or3ye/' }
  ]
};
