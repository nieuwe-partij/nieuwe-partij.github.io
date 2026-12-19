/*
 * FICTIEVE BIJDRAGEN voor het experiment "Collectieve intelligentie".
 * Verzonnen voorbeelden om het mechanisme te tonen. Geen echte meningen, geen echte personen.
 *
 * Per programmapunt: een vraag en clusters van verwante bijdragen.
 * `trefwoorden` dienen enkel om een nieuwe bijdrage in deze demonstratie bij een cluster
 * te plaatsen (eenvoudige woordvergelijking, geen AI).
 *
 * Drie functies, bewust uit elkaar gehouden:
 *   relateren  welke principes zijn relevant?          = de principes in `toets`
 *   toetsen    respecteert de groep die principes?     = 'steunt' of 'spanning', met uitleg
 *   medieren   wat doen we bij een spanning?           = `mediatie`
 * Ook de toetsing en mediatie zijn hier verzonnen voorbeelden; in het echte proces doen mensen dit.
 */
const BIJDRAGEN = {
  'slagkrachtige-overheid': {
    vraag: 'Waar verlies jij tijd aan de overheid, en wat zou het eenvoudiger maken?',
    clusters: [
      { id: 'eenmalig', titel: 'Gegevens maar één keer opgeven',
        toets: [['samenwerking', 'steunt', 'Diensten werken samen in plaats van de burger te laten pendelen.'],
                ['zorg', 'steunt', 'Minder administratieve last, vooral voor wie het al moeilijk heeft.'],
                ['vrijheid', 'spanning', 'Automatisch delen kan gebeuren zonder dat je het weet of wil.']],
        mediatie: 'Delen alleen met jouw toestemming, met een overzicht van wie wat inzag en wanneer. Wie niet wil delen, kan zijn gegevens zelf blijven aanleveren.',
        trefwoorden: ['opnieuw', 'telkens', 'gegevens', 'formulier', 'attest', 'twee keer', 'dubbel'],
        bijdragen: ['Ik moet bij elke dienst opnieuw mijn gezinssamenstelling bewijzen.', 'Waarom vraagt de gemeente een attest dat de federale overheid al heeft?', 'Eén keer invullen, en dan delen tussen diensten, met mijn toestemming.', 'Bij een verhuis moet ik vijf instanties apart verwittigen.'] },
      { id: 'mens', titel: 'Een mens die je verder helpt',
        toets: [['zorg', 'steunt', 'Wie niet digitaal kan, valt niet uit de boot.'],
                ['vrijheid', 'steunt', 'Digitaal blijft een keuze, geen verplichting.'],
                ['evenwicht', 'spanning', 'Loketten openhouden vraagt mensen en middelen die ook elders nodig zijn.']],
        mediatie: 'Digitaal als standaard voor wie dat wil, met een gegarandeerde menselijke route en een maximale wachttijd.',
        trefwoorden: ['loket', 'telefoon', 'mens', 'persoon', 'digitaal', 'computer', 'ouderen', 'hulp'],
        bijdragen: ['Mijn moeder kan niet met itsme werken; aan het loket moet ze weken wachten.', 'Bij een probleem wil ik iemand kunnen bellen die het dossier kent.', 'Digitaal is fijn, maar het mag geen verplichting zijn.'] },
      { id: 'termijnen', titel: 'Duidelijke termijnen',
        toets: [['transparantie', 'steunt', 'Je ziet waar je aanvraag zit.'],
                ['verantwoordelijkheid', 'steunt', 'Een termijn maakt iemand aanspreekbaar.']],
        trefwoorden: ['wachten', 'termijn', 'lang', 'maanden', 'vergunning', 'status', 'antwoord'],
        bijdragen: ['Ik wacht al vier maanden op een vergunning zonder te weten waar ze zit.', 'Laat me online zien in welke fase mijn aanvraag is.'] },
      { id: 'minder-regels', titel: 'Minder regels in plaats van snellere regels', minderheid: true,
        toets: [['evenwicht', 'steunt', 'Minder last voor iedereen.'],
                ['creativiteit', 'steunt', 'Ruimte voor nieuwe aanpakken.'],
                ['rechtvaardigheid', 'spanning', 'Sommige regels beschermen net wie kwetsbaar is.']],
        mediatie: 'Een regel verdwijnt pas na een toets op wie ze beschermt, en die toets is openbaar.',
        trefwoorden: ['regels', 'schrappen', 'afschaffen', 'minder'],
        bijdragen: ['Automatiseren is goed, maar waarom bestaan sommige procedures überhaupt nog?'] }
    ]
  },
  'publiek-geld': {
    vraag: 'Wat wil jij kunnen nagaan over hoe publiek geld besteed wordt?',
    clusters: [
      { id: 'per-euro', titel: 'Waar gaat mijn belastingeuro naartoe',
        toets: [['transparantie', 'steunt', 'Uitgaven worden leesbaar voor iedereen.'],
                ['verantwoordelijkheid', 'steunt', 'Wie uitgeeft, kan erop aangesproken worden.']],
        trefwoorden: ['belasting', 'euro', 'waarheen', 'begroting', 'naartoe', 'overzicht'],
        bijdragen: ['Een eenvoudig overzicht: van elke 100 euro gaat zoveel naar zorg, zoveel naar onderwijs.', 'Ik wil weten wat mijn gemeente met mijn aanslagbiljet doet.', 'Toon het per beleidsdomein, niet per begrotingsartikel.'] },
      { id: 'resultaat', titel: 'Wat heeft het opgeleverd',
        toets: [['wijsheid', 'steunt', 'We leren van wat werkte en wat niet.'],
                ['waarheid', 'steunt', 'Ook mislukkingen worden benoemd.'],
                ['creativiteit', 'spanning', 'Wie op elk resultaat wordt afgerekend, durft minder te experimenteren.']],
        mediatie: 'Een proefproject krijgt vooraf een leerdoel, niet alleen een resultaatdoel.',
        trefwoorden: ['resultaat', 'opgeleverd', 'effect', 'gewerkt', 'evaluatie', 'nut'],
        bijdragen: ['Na elk groot project: wat kostte het en wat bracht het op?', 'Durf ook te zeggen wanneer iets niet gewerkt heeft.'] },
      { id: 'contracten', titel: 'Openbare contracten',
        toets: [['integriteit', 'steunt', 'Toewijzingen worden controleerbaar.'],
                ['transparantie', 'steunt', 'Je ziet wie wat kreeg.'],
                ['samenwerking', 'spanning', 'Bedrijven bieden minder graag in als alles van hun offerte publiek wordt.']],
        mediatie: 'Publiek wie won, waarom en tegen welke prijs; echte bedrijfsgeheimen blijven afgeschermd.',
        trefwoorden: ['contract', 'aanbesteding', 'consultant', 'firma', 'bedrijf', 'opdracht'],
        bijdragen: ['Welke firma kreeg de opdracht, en waren er andere kandidaten?', 'Consultancy-uitgaven per bestuur publiceren.'] },
      { id: 'schuld', titel: 'Ook de schuld en verplichtingen tonen', minderheid: true,
        toets: [['verantwoordelijkheid', 'steunt', 'Ook de rekening van later hoort erbij.'],
                ['eenheid', 'steunt', 'Volgende generaties tellen mee.']],
        trefwoorden: ['schuld', 'lening', 'pensioen', 'later', 'generatie'],
        bijdragen: ['Laat ook zien welke rekeningen we doorschuiven naar de volgende generatie.'] }
    ]
  },
  'open-bestuur': {
    vraag: 'Welke informatie over beleid vind je vandaag niet of begrijp je niet?',
    clusters: [
      { id: 'begrijpelijk', titel: 'Begrijpelijke taal',
        toets: [['verbinding', 'steunt', 'Meer mensen kunnen meepraten.'],
                ['waarheid', 'spanning', 'Een samenvatting kan nuance verliezen.']],
        mediatie: 'Elke samenvatting linkt naar de volledige tekst en zegt wat ze weglaat.',
        trefwoorden: ['begrijp', 'taal', 'jargon', 'moeilijk', 'samenvatting', 'uitleg'],
        bijdragen: ['Gemeenteraadsbesluiten zijn onleesbaar voor gewone mensen.', 'Een samenvatting van één alinea bij elk besluit.'] },
      { id: 'belangen', titel: 'Wie heeft welke belangen',
        toets: [['integriteit', 'steunt', 'Belangenvermenging wordt zichtbaar.'],
                ['transparantie', 'steunt', 'Je ziet wie invloed had op een beslissing.'],
                ['vrijheid', 'spanning', 'Ook bestuurders hebben recht op een privéleven.']],
        mediatie: 'Mandaten, belangen en lobbycontacten worden openbaar; privéleven en familie niet.',
        trefwoorden: ['belang', 'mandaat', 'lobby', 'vriend', 'conflict', 'bestuurder'],
        bijdragen: ['Een register van mandaten en belangen dat je kan doorzoeken.', 'Wie heeft met de minister gesproken voor deze beslissing?'] },
      { id: 'privacy', titel: 'Openheid met respect voor privacy', minderheid: true,
        toets: [['rechtvaardigheid', 'steunt', 'Individuen worden beschermd.'],
                ['evenwicht', 'steunt', 'Openheid zonder blootstelling.'],
                ['transparantie', 'spanning', 'Te veel afscherming kan verbergen wat publiek hoort te zijn.']],
        mediatie: 'Openheid over beslissingen, bescherming van individuen; en de afweging per soort gegeven is zelf openbaar.',
        trefwoorden: ['privacy', 'persoonlijk', 'gegevens', 'bescherm'],
        bijdragen: ['Openheid over beleid, maar niet over individuele ambtenaren of burgers.'] }
    ]
  }
};
