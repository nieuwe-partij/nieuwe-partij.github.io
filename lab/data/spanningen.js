/*
 * Spanningen tussen principes. Geen principe krijgt automatisch voorrang:
 * de afweging is contextueel, beargumenteerd en controleerbaar.
 */
export const SPANNINGEN = [
  { a: 'transparantie', b: 'vrijheid', titel: 'Transparantie versus privacy',
    waarom: 'Openheid over beslissingen kan mensen blootstellen die geen macht hebben.',
    afweging: 'Open over wie beslist en waarom; beschermend voor burgers en individuele medewerkers.',
    voorbeeld: 'Een register van belangen van bestuurders, zonder gegevens over hun familie.' },
  { a: 'vrijheid', b: 'zorg', titel: 'Vrijheid versus collectieve veiligheid',
    waarom: 'Wat de één beschermt, kan de keuze van de ander beperken.',
    afweging: 'Beperk zo weinig als nodig, zo kort als nodig, met een evaluatie.',
    voorbeeld: 'Een schoolstraat sluit auto\'s uit tijdens schooluren, niet de hele dag.' },
  { a: 'creativiteit', b: 'wijsheid', titel: 'Efficiëntie versus zorgvuldigheid',
    waarom: 'Snel vernieuwen kan fouten verspreiden; te lang wachten laat mensen in de kou.',
    afweging: 'Klein beginnen, vooraf meten, dan pas uitbreiden.',
    voorbeeld: 'Gegevens hergebruiken bij één procedure voor het overal gebeurt.' },
  { a: 'vrijheid', b: 'eenheid', titel: 'Individuele autonomie versus gemeenschappelijk belang',
    waarom: 'Wat goed is voor het geheel, is niet vanzelf goed voor elke persoon.',
    afweging: 'Maak zichtbaar wie wat draagt, en compenseer wie onevenredig getroffen wordt.',
    voorbeeld: 'Handelaars krijgen leveringsuren buiten de schoolstraat.' },
  { a: 'samenwerking', b: 'integriteit', titel: 'Samenwerking versus onafhankelijk toezicht',
    waarom: 'Wie nauw samenwerkt, kan elkaar moeilijk nog controleren.',
    afweging: 'Samenwerken in de uitvoering, toezicht door wie er niet bij betrokken is.',
    voorbeeld: 'Het Steering Committee adviseert onafhankelijk van de Raad van Bestuur.' },
  { a: 'waarheid', b: 'verbinding', titel: 'Waarheid zeggen versus de verbinding bewaren',
    waarom: 'Een harde waarheid kan een gesprek beëindigen voor het begon.',
    afweging: 'Zeg wat waar is, met aandacht voor hoe het aankomt.',
    voorbeeld: 'Een evaluatie die zegt wat mislukte, zonder een schuldige aan te wijzen.' }
];

export const spanningTussen = (a, b) => SPANNINGEN.find(s => (s.a === a && s.b === b) || (s.a === b && s.b === a));
