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
  kop: 'Niet het wiel heruitvinden. Combineren wat vandaag al werkt.',
  intro: 'Vertrouwen ontstaat niet uit goede bedoelingen alleen, maar uit heldere afspraken: wie wanneer beslist, hoe macht circuleert, en hoe een organisatie zichzelf corrigeert. Ons soevereiniteitskompas legt die afspraken vast. Het is geen dogma en geen controlemechanisme, maar een gedeeld begrip van hoe we samen richting geven.',
  dimensies: [
    { id: 'collectief', titel: 'Collectieve soevereiniteit', kern: 'Iedereen telt, niet alles tegelijk.', icoon: 'mensen',
      inspiratie: 'Het Zwitserse politieke model',
      uitleg: 'Elk lid heeft stemrecht, maar niet elke beslissing gaat naar stemming. Wie telt, telt wanneer het ertoe doet. Beslissingen die de kern raken, krijgen extra zorg: drempels, bedenktijd en soms een dubbele meerderheid. Zo voorkomen we stemmoeheid en dat snelheid of volume de macht verschuift.',
      artikels: '5.4' },
    { id: 'economisch', titel: 'Economische soevereiniteit', kern: 'Geld mag nooit toegang tot macht worden.', icoon: 'weegschaal',
      inspiratie: 'Intercommunales: partners die kosten en opbrengsten delen',
      uitleg: 'Lidgeld en bijdragen maken de werking mogelijk, maar geven geen extra stemrecht en sturen geen beslissingen. Bijdragen zijn wederkerig, proportioneel en transparant; bijdragen in natura, kennis of arbeid tellen even zwaar. Lid worden kan ongeacht je financiële draagkracht.',
      artikels: '4.4, 8.2' },
    { id: 'rollen', titel: 'Scheiding van rollen', kern: 'Drie rollen, één evenwicht.', icoon: 'driehoek',
      inspiratie: 'Separation of duties: functiescheiding',
      uitleg: 'De Algemene Vergadering is de bron van legitimiteit. Het Steering Committee bewaakt richting en waarden, onafhankelijk, en zijn aanbevelingen binden het bestuur tenzij dat gemotiveerd afwijkt. De Raad van Bestuur voert uit en maakt beslissingen wettig en haalbaar. Geen orgaan kan zichzelf controleren, legitimeren of overstijgen.',
      artikels: '5, 5.7, 6' },
    { id: 'cultuur', titel: 'Cultuur, ritme en menselijke maat', kern: 'Goed bestuur ademt.', icoon: 'blad',
      uitleg: 'Respect voor het ritme van mensen, tijd voor reflectie en herstel, en het recht om te leren en bij te sturen. Drie zinnen geven richting: herstel vóór sanctie, dialoog vóór escalatie, zorg vóór snelheid.',
      artikels: '7, 11.5' },
    { id: 'zelfcorrectie', titel: 'Zelfcorrectie en noodrem', kern: 'Wanneer het systeem zichzelf moet beschermen.', icoon: 'anker',
      uitleg: 'Wijkt de organisatie structureel af van haar doel en waarden, dan kan het Steering Committee of een vijfde van de leden een herijking vragen: niet om te straffen, maar om coherentie te herstellen. Faalt ook dat, dan volgt een vooraf vastgelegde onafhankelijke gerechtelijke toets. De noodrem is er om misbruik onaantrekkelijk te maken, niet om gebruikt te worden.',
      artikels: '11.8, 11.9' }
  ],
  /* Wat dit vandaag wel en niet is. */
  stand: [
    'Het statutenmodel bestaat en is openbaar: een uitgewerkt sjabloon voor een vzw.',
    'Voor de partij moeten we het nog aanpassen en laten nakijken. Een politieke partij heeft bijkomende wettelijke verplichtingen, onder meer over financiering en verkiezingsuitgaven.',
    'De dertien waarden in het statutenmodel en de dertien principes van deze partij zijn verwant, maar niet dezelfde lijst.',
    'Zolang de statuten niet zijn neergelegd, zijn dit intenties, geen rechten die je kan afdwingen.'
  ],
  bronnen: [
    { titel: 'Statutenmodel (oprichtingsdocument)', rol: 'De artikels', uitleg: 'Het uitgewerkte statutenmodel waarnaar de artikelnummers op deze pagina verwijzen.', url: 'https://github.com/fountain-of-love/operating-model/blob/main/Oprichtingsdocument-FoL_vzw.md' },
    { titel: 'Operating model van Fountain of Love', rol: 'Het geheel', uitleg: 'Doel, missie, visie en werkingsprincipes waarin het statutenmodel past.', url: 'https://github.com/fountain-of-love/operating-model' },
    { titel: 'Ons soevereiniteitskompas', rol: 'Het gedachtegoed', uitleg: 'Artikel over hoe we macht, geld, besluitvorming en zorg in balans houden.', url: 'https://www.linkedin.com/pulse/ons-soevereiniteitskompas-yves-langeraert-or3ye/' }
  ]
};
