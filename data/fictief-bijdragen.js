/*
 * FICTIEVE BIJDRAGEN voor het experiment "Collectieve intelligentie".
 * Verzonnen voorbeelden om het mechanisme te tonen. Geen echte meningen, geen echte personen.
 *
 * Per programmapunt: een vraag en clusters van verwante bijdragen.
 * `trefwoorden` dienen enkel om een nieuwe bijdrage in deze demonstratie bij een cluster
 * te plaatsen (eenvoudige woordvergelijking, geen AI).
 */
const BIJDRAGEN = {
  'slagkrachtige-overheid': {
    vraag: 'Waar verlies jij tijd aan de overheid, en wat zou het eenvoudiger maken?',
    clusters: [
      { id: 'eenmalig', titel: 'Gegevens maar één keer opgeven', principes: ['samenwerking', 'zorg'],
        trefwoorden: ['opnieuw', 'telkens', 'gegevens', 'formulier', 'attest', 'twee keer', 'dubbel'],
        bijdragen: ['Ik moet bij elke dienst opnieuw mijn gezinssamenstelling bewijzen.', 'Waarom vraagt de gemeente een attest dat de federale overheid al heeft?', 'Eén keer invullen, en dan delen tussen diensten, met mijn toestemming.', 'Bij een verhuis moet ik vijf instanties apart verwittigen.'] },
      { id: 'mens', titel: 'Een mens die je verder helpt', principes: ['zorg', 'vrijheid'],
        trefwoorden: ['loket', 'telefoon', 'mens', 'persoon', 'digitaal', 'computer', 'ouderen', 'hulp'],
        bijdragen: ['Mijn moeder kan niet met itsme werken; aan het loket moet ze weken wachten.', 'Bij een probleem wil ik iemand kunnen bellen die het dossier kent.', 'Digitaal is fijn, maar het mag geen verplichting zijn.'] },
      { id: 'termijnen', titel: 'Duidelijke termijnen', principes: ['transparantie', 'verantwoordelijkheid'],
        trefwoorden: ['wachten', 'termijn', 'lang', 'maanden', 'vergunning', 'status', 'antwoord'],
        bijdragen: ['Ik wacht al vier maanden op een vergunning zonder te weten waar ze zit.', 'Laat me online zien in welke fase mijn aanvraag is.'] },
      { id: 'minder-regels', titel: 'Minder regels in plaats van snellere regels', principes: ['evenwicht', 'creativiteit'], minderheid: true,
        trefwoorden: ['regels', 'schrappen', 'afschaffen', 'minder'],
        bijdragen: ['Automatiseren is goed, maar waarom bestaan sommige procedures überhaupt nog?'] }
    ]
  },
  'publiek-geld': {
    vraag: 'Wat wil jij kunnen nagaan over hoe publiek geld besteed wordt?',
    clusters: [
      { id: 'per-euro', titel: 'Waar gaat mijn belastingeuro naartoe', principes: ['transparantie', 'verantwoordelijkheid'],
        trefwoorden: ['belasting', 'euro', 'waarheen', 'begroting', 'naartoe', 'overzicht'],
        bijdragen: ['Een eenvoudig overzicht: van elke 100 euro gaat zoveel naar zorg, zoveel naar onderwijs.', 'Ik wil weten wat mijn gemeente met mijn aanslagbiljet doet.', 'Toon het per beleidsdomein, niet per begrotingsartikel.'] },
      { id: 'resultaat', titel: 'Wat heeft het opgeleverd', principes: ['wijsheid', 'waarheid'],
        trefwoorden: ['resultaat', 'opgeleverd', 'effect', 'gewerkt', 'evaluatie', 'nut'],
        bijdragen: ['Na elk groot project: wat kostte het en wat bracht het op?', 'Durf ook te zeggen wanneer iets niet gewerkt heeft.'] },
      { id: 'contracten', titel: 'Openbare contracten', principes: ['integriteit', 'transparantie'],
        trefwoorden: ['contract', 'aanbesteding', 'consultant', 'firma', 'bedrijf', 'opdracht'],
        bijdragen: ['Welke firma kreeg de opdracht, en waren er andere kandidaten?', 'Consultancy-uitgaven per bestuur publiceren.'] },
      { id: 'schuld', titel: 'Ook de schuld en verplichtingen tonen', principes: ['verantwoordelijkheid', 'eenheid'], minderheid: true,
        trefwoorden: ['schuld', 'lening', 'pensioen', 'later', 'generatie'],
        bijdragen: ['Laat ook zien welke rekeningen we doorschuiven naar de volgende generatie.'] }
    ]
  },
  'open-bestuur': {
    vraag: 'Welke informatie over beleid vind je vandaag niet of begrijp je niet?',
    clusters: [
      { id: 'begrijpelijk', titel: 'Begrijpelijke taal', principes: ['waarheid', 'verbinding'],
        trefwoorden: ['begrijp', 'taal', 'jargon', 'moeilijk', 'samenvatting', 'uitleg'],
        bijdragen: ['Gemeenteraadsbesluiten zijn onleesbaar voor gewone mensen.', 'Een samenvatting van één alinea bij elk besluit.'] },
      { id: 'belangen', titel: 'Wie heeft welke belangen', principes: ['integriteit', 'transparantie'],
        trefwoorden: ['belang', 'mandaat', 'lobby', 'vriend', 'conflict', 'bestuurder'],
        bijdragen: ['Een register van mandaten en belangen dat je kan doorzoeken.', 'Wie heeft met de minister gesproken voor deze beslissing?'] },
      { id: 'privacy', titel: 'Openheid met respect voor privacy', principes: ['rechtvaardigheid', 'evenwicht'], minderheid: true,
        trefwoorden: ['privacy', 'persoonlijk', 'gegevens', 'bescherm'],
        bijdragen: ['Openheid over beleid, maar niet over individuele ambtenaren of burgers.'] }
    ]
  }
};
