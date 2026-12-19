/*
 * Het Open Laboratorium. Experimenten zijn geen partijstandpunten.
 * Status van een onderzoekslijn moet overeenkomen met de werkelijkheid.
 */
const STATUSSEN = {
  idee:          { label: 'Idee',          uitleg: 'Een vraag die we willen onderzoeken. Er is nog niets gebouwd.' },
  gepland:       { label: 'Gepland',       uitleg: 'Er is een plan en iemand die het opneemt.' },
  onderzoek:     { label: 'In onderzoek',  uitleg: 'We verzamelen bronnen, gegevens en ervaringen.' },
  prototype:     { label: 'Prototype',     uitleg: 'Er bestaat een eerste werkende versie, nog niet getoetst.' },
  beschikbaar:   { label: 'Beschikbaar',   uitleg: 'Bruikbaar voor anderen, met documentatie.' },
  geevalueerd:   { label: 'Geëvalueerd',   uitleg: 'Getoetst; de resultaten zijn gepubliceerd.' }
};

/* Van idee tot partijstandpunt: elk niveau vraagt meer toetsing. */
const KENNISNIVEAUS = [
  ['Idee', 'Een mogelijke richting.'],
  ['Hypothese', 'Een toetsbare bewering.'],
  ['Experiment', 'Een kleine, begrensde proef.'],
  ['Observatie', 'Wat we zagen gebeuren.'],
  ['Onderzoeksresultaat', 'Een getoetste en gedeelde bevinding.'],
  ['Beleidsvoorstel', 'Een uitgewerkt voorstel, met kosten en waarborgen.'],
  ['Partijstandpunt', 'Pas na een democratische beslissing binnen de partij.']
];

/*
 * Volgorde = prioriteit. `rol` toont waar een lijn staat in onze aanpak.
 * Kern van het laboratorium: de principes blijven overeind, de concrete invulling
 * groeit met de input van mensen (collectieve intelligentie).
 */
const ONDERZOEK = [
  { id: 'collectieve-intelligentie', titel: 'Collectieve intelligentie', programma: 'participatieve-democratie',
    rol: 'Eerste experiment',
    vraag: 'Hoe geven we onze principes samen een concrete invulling die meegroeit met de input van mensen?',
    beschrijving: 'Ons programma vertrekt van principes. De tastbare invulling komt van wie meedenkt: ideeën en ervaringen worden gegroepeerd, getoetst aan de principes en teruggekoppeld. Hoe meer mensen meedoen, hoe rijker de invulling, zonder dat de principes verschuiven. Minderheidsstemmen blijven zichtbaar.',
    principes: ['verbinding', 'samenwerking', 'vrijheid', 'wijsheid'], status: 'prototype',
    experiment: 'collectief', visie: 'collectieve-intelligentie', statusNoot: 'Werkend prototype met fictieve bijdragen. Echte bijdragen volgen zodra er een veilige opslag en privacyverklaring zijn.' },
  { id: 'publieke-geldstromen', titel: 'Publieke geldstromen', programma: 'publiek-geld',
    rol: 'Volgende stap',
    vraag: 'Waar gaat het publieke geld vandaag naartoe, en wat nemen we over van het huidige beleid?',
    beschrijving: 'We analyseren de huidige begrotingen en uitgaven, federaal, Vlaams en lokaal, om te begrijpen welke engagementen, schulden en verplichtingen we zouden overnemen. Eerst begrijpen, dan oordelen.',
    principes: ['verantwoordelijkheid', 'transparantie', 'waarheid'], status: 'gepland',
    experiment: 'geldstromen', statusNoot: 'Een demonstratie met fictieve gegevens toont hoe we de keten willen volgen. De analyse van echte, openbare begrotingsdata is de volgende stap.' },
  { id: 'eerlijke-besluitvorming', titel: 'Eerlijke besluitvorming', programma: 'eerlijke-besluitvorming',
    vraag: 'Kan een systeem zichtbaar maken wanneer een beslissing afwijkt van de eigen, vooraf bekende criteria?',
    beschrijving: 'Openbare beslissingen vergelijken met de procedures en criteria die ervoor golden, en afwijkingen voorleggen aan mensen.',
    principes: ['integriteit', 'rechtvaardigheid'], status: 'idee' },
  { id: 'open-bestuur', titel: 'Open bestuur', programma: 'open-bestuur',
    vraag: 'Hoe maken we beleidsdocumenten begrijpelijk zonder dat de nuance of de bron verloren gaat?',
    beschrijving: 'Samenvattingen die altijd terugverwijzen naar de bron, en tonen welke informatie ontbreekt.',
    principes: ['waarheid', 'transparantie'], status: 'idee' },
  { id: 'administratieve-vereenvoudiging', titel: 'Administratieve vereenvoudiging', programma: 'slagkrachtige-overheid',
    vraag: 'Welke procedures kosten burgers het meest tijd, en welke daarvan kunnen eenvoudiger zonder rechtsbescherming te verliezen?',
    beschrijving: 'Procedures in kaart brengen vanuit de ervaring van wie ze moet doorlopen.',
    principes: ['wijsheid', 'zorg'], status: 'idee' },
  { id: 'democratische-observatie', titel: 'Democratische observatie', programma: 'lerende-democratie',
    vraag: 'Hoe leggen we beloftes, beslissingen en resultaten blijvend naast elkaar, ook voor onze eigen partij?',
    beschrijving: 'Een open register dat feiten, interpretaties en onzekerheden apart houdt.',
    principes: ['waarheid', 'wijsheid'], status: 'idee' }
];
