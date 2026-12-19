/*
 * FICTIEVE SCENARIO'S voor het beleidslab. Vooraf geschreven, niet door een AI-model gegenereerd.
 * Ze tonen hoe een vraag van een burger kan groeien tot een voorstel en een observeerbaar resultaat.
 * Instellingen zijn generiek beschreven; de gemeente Voorbeeldegem bestaat niet.
 * `trefwoorden` laten de demo-adapter een vrije vraag aan een scenario koppelen (woordvergelijking).
 */
export const SCENARIOS = [
  {
    id: 'eenmalige-gegevens', herkomst: 'fictief', uitdaging: 'efficiente-overheid',
    titel: 'Gegevens maar één keer opgeven',
    vraag: 'Waarom moeten burgers dezelfde gegevens meerdere keren aan verschillende overheidsdiensten bezorgen?',
    trefwoorden: ['gegevens', 'opnieuw', 'meerdere keren', 'telkens', 'attest', 'formulier', 'diensten', 'dubbel', 'administratie', 'invullen', 'papieren'],
    signaal: {
      samenvatting: 'Een burger moet dezelfde gegevens telkens opnieuw aanleveren aan verschillende overheidsdiensten.',
      themas: ['Administratieve lasten', 'Gegevensdeling tussen overheden', 'Toegankelijkheid van diensten'],
      verwant: ['Bij een verhuis moet ik vijf instanties apart verwittigen.', 'Waarom vraagt de gemeente een attest dat een andere overheid al heeft?', 'Mijn moeder kan niet met itsme werken en zit vast bij elke aanvraag.'],
      tegenstrijdigheden: ['Sommigen willen dat overheden automatisch gegevens delen; anderen willen net controle over wie wat ziet.'],
      onzekerheden: ['We weten niet hoeveel tijd burgers hier werkelijk aan verliezen; er zijn geen eigen metingen.'],
      oorsprong: {
        waarom: 'Burgers verliezen tijd en haken af bij aanvragen waar ze recht op hebben.',
        doel: 'Gegevens één keer opvragen en, met toestemming, hergebruiken.',
        betrokken: 'Burgers, gemeenten, Vlaamse en federale diensten.',
        beschikbaar: 'Ervaringen van burgers (hier fictief) en het bestaande wettelijke principe van eenmalige gegevensopvraging.',
        onzeker: 'Welke koppelingen technisch al bestaan, en waarom ze niet overal gebruikt worden.'
      }
    },
    context: {
      identiteit: 'Eenmalige gegevensopvraging: de overheid vraagt een gegeven maar één keer en hergebruikt het met toestemming.',
      veld: [['Burgers', 'leveren gegevens en willen controle'], ['Gemeente', 'eerste aanspreekpunt, vraagt vaak attesten op'], ['Vlaamse en federale diensten', 'beheren de basisregisters'], ['Toezichthouder gegevensbescherming', 'bewaakt doelbinding en minimale gegevens'], ['Wetgever', 'bepaalt wie welke gegevens mag gebruiken'], ['IT-leveranciers', 'bouwen en onderhouden de koppelingen'], ['Budget', 'koppelingen en loketpersoneel kosten geld']],
      procedures: ['Aanvraag van een premie of tegemoetkoming', 'Melding van een verhuis', 'Inschrijving in een school of kinderopvang'],
      beperkingen: ['Doelbinding: een gegeven mag niet voor elk doel hergebruikt worden.', 'Bevoegdheden zijn verdeeld over gemeente, gewest en federale overheid.', 'Niet iedereen gebruikt digitale kanalen.']
    },
    bronnen: [
      { titel: 'Wettelijk principe van eenmalige gegevensopvraging (only once)', datum: null, soort: 'wetgeving', feit: 'Er bestaat in België een wettelijk principe dat overheden gegevens die ze al hebben niet opnieuw mogen opvragen.', interpretatie: 'Het principe wordt in de praktijk niet overal toegepast.', beperking: 'De precieze tekst en reikwijdte zijn voor deze demonstratie niet opnieuw nagekeken.', herkomst: 'onzeker' },
      { titel: 'Ervaringen van burgers', datum: null, soort: 'bijdragen', feit: 'Vier fictieve bijdragen beschrijven dubbele aanvragen.', interpretatie: 'Het probleem is herkenbaar, maar de omvang is onbekend.', beperking: 'Verzonnen voor de demonstratie.', herkomst: 'fictief' }
    ],
    spanningen: [
      { links: 'Gegevens delen', rechts: 'Privacy', principes: ['samenwerking', 'vrijheid'], belanghebbenden: 'Burgers, diensten, toezichthouder',
        richting: 'Delen alleen met toestemming en voor een omschreven doel.', grenzen: 'Geen centrale profielen; geen hergebruik voor controle zonder wettelijke basis.',
        risicos: 'Een datalek treft meteen meerdere diensten.', criteria: 'Aantal burgers dat toestemming geeft en weer intrekt; incidenten.' },
      { links: 'Efficiëntie', rechts: 'Controle', principes: ['zorg', 'integriteit'], belanghebbenden: 'Diensten, burgers, rekenhof',
        richting: 'Automatisch waar het risico laag is, een menselijke controle waar het risico hoog is.', grenzen: 'Een fout in een register mag niet automatisch tot weigering leiden.',
        risicos: 'Fouten verspreiden zich sneller.', criteria: 'Doorlooptijd, aantal correcties, aantal bezwaren.' },
      { links: 'Autonomie', rechts: 'Standaardisatie', principes: ['vrijheid', 'eenheid'], belanghebbenden: 'Gemeenten, gewest, federale overheid',
        richting: 'Gemeenschappelijke afspraken over gegevens, vrijheid in de dienstverlening.', grenzen: 'Lokale besturen houden hun eigen loket en keuzes.',
        risicos: 'Eén standaard kan lokale noden negeren.', criteria: 'Aantal gemeenten dat aansluit; tevredenheid van burgers per gemeente.' }
    ],
    mediatie: {
      luisteren: 'Burgers willen minder dubbel werk, maar ook weten wie hun gegevens gebruikt. Loketmedewerkers zien wie digitaal afhaakt.',
      afwegen: 'Snelheid en eenvoud wegen zwaar, maar mogen de keuzevrijheid en de bescherming van gegevens niet wegnemen.',
      bijsturen: 'Begin klein bij één procedure, meet, en breid pas uit als bezwaren en fouten beheersbaar blijven.',
      perspectieven: [
        { wie: 'Burgers die vaak aanvragen doen', zegt: 'Vul het één keer in en laat de diensten het onderling regelen.' },
        { wie: 'Burgers met weinig digitale vaardigheden', zegt: 'Een automatische koppeling helpt alleen als er ook een mens is die me verder helpt.' },
        { wie: 'Privacyverdedigers', zegt: 'Elke koppeling is een risico; ik wil kunnen weigeren en zien wie inkeek.' },
        { wie: 'Loketmedewerkers', zegt: 'We zien elke dag mensen afhaken bij het verzamelen van attesten.' },
        { wie: 'Kleine gemeenten', zegt: 'We hebben niet het budget om elke koppeling zelf te bouwen.' }
      ],
      ondervertegenwoordigd: ['Mensen die nooit een aanvraag indienen omdat het te moeilijk is: zij laten zich zelden horen.'],
      opties: [
        { id: 'toestemming', titel: 'Hergebruik met toestemming', mechanisme: 'De burger geeft per aanvraag toestemming om gegevens op te halen bij de bron.', voordelen: 'Minder dubbel werk, controle blijft bij de burger.', risicos: 'Vraagt meer klikken; toestemming kan een formaliteit worden.' },
        { id: 'automatisch', titel: 'Automatisch hergebruik', mechanisme: 'Diensten halen gegevens zelf op waar de wet dat toelaat, zonder aparte vraag.', voordelen: 'Het eenvoudigst voor de burger.', risicos: 'Minder zicht voor de burger; grotere impact bij fouten.' },
        { id: 'loket', titel: 'Eén menselijk loket', mechanisme: 'Een medewerker verzamelt de gegevens voor de burger bij de andere diensten.', voordelen: 'Werkt ook voor wie niet digitaal is.', risicos: 'Duurder en trager; afhankelijk van personeel.' }
      ]
    },
    ontwerp: {
      titel: 'Hergebruik met toestemming, met een menselijke route',
      doel: 'Burgers leveren een gegeven maar één keer aan, en houden zicht op wie het gebruikt.',
      mechanisme: 'Bij elke aanvraag kiest de burger: gegevens ophalen bij de bron, of zelf aanleveren. Een overzicht toont wie welk gegeven wanneer gebruikte. Wie niet digitaal kan, krijgt dezelfde dienst aan het loket.',
      kosten: 'Hypothese: vooral koppelingen en opleiding van loketpersoneel; geen raming beschikbaar.',
      voordelen: ['Minder tijdverlies voor burgers', 'Minder fouten door overtypen', 'Meer mensen krijgen waar ze recht op hebben'],
      risicos: ['Datalekken', 'Fouten in een basisregister verspreiden zich', 'Digitale kloof als het loket verdwijnt'],
      betrokkenen: ['Burgers', 'Gemeenten', 'Beheerders van basisregisters', 'Toezichthouder gegevensbescherming'],
      aannames: ['De gegevens bestaan al bij een andere overheid.', 'Burgers geven toestemming als ze zien wie inkijkt.', 'Het loket blijft bestaan.'],
      verwachtingen: ['De doorlooptijd van de proefprocedure daalt.', 'Het aandeel onvolledige aanvragen daalt.', 'Het aantal klachten over gegevensgebruik stijgt niet.']
    },
    uitvoering: [
      { wat: 'Eén proefprocedure kiezen, bijvoorbeeld een premieaanvraag', wie: 'Gemeente, samen met burgers', hangtAf: [] },
      { wat: 'Juridische toets: welke gegevens mogen hergebruikt worden', wie: 'Juridische dienst en toezichthouder', hangtAf: ['Eén proefprocedure kiezen, bijvoorbeeld een premieaanvraag'] },
      { wat: 'Koppeling met de bronregisters bouwen', wie: 'IT-dienst en registerbeheerder', hangtAf: ['Juridische toets: welke gegevens mogen hergebruikt worden'] },
      { wat: 'Loketpersoneel opleiden', wie: 'Gemeente', hangtAf: ['Eén proefprocedure kiezen, bijvoorbeeld een premieaanvraag'] },
      { wat: 'Na zes maanden evalueren en publiek rapporteren', wie: 'Gemeente, met een onafhankelijke lezer', hangtAf: ['Koppeling met de bronregisters bouwen', 'Loketpersoneel opleiden'] }
    ],
    observatie: {
      indicatoren: [
        { naam: 'Doorlooptijd van de proefprocedure', status: 'verwacht', waarde: 'Daling verwacht; nog niet gemeten' },
        { naam: 'Aandeel onvolledige aanvragen', status: 'verwacht', waarde: 'Daling verwacht; nog niet gemeten' },
        { naam: 'Klachten over gegevensgebruik', status: 'onbekend', waarde: 'Geen nulmeting beschikbaar' },
        { naam: 'Gebruik van het loket door wie niet digitaal is', status: 'onbekend', waarde: 'Moet apart gemeten worden' }
      ],
      bloei: [['Minder administratieve lasten', 'verwacht'], ['Betere dienstverlening', 'verwacht'], ['Hoger vertrouwen', 'onbekend'], ['Grotere autonomie', 'onbekend']],
      bijsturing: ['Stijgen de klachten over gegevensgebruik, dan pauzeren we de uitbreiding.', 'Haken mensen af aan het loket, dan herzien we de menselijke route.'],
      conclusie: 'Er zijn nog geen resultaten: dit is een voorstel. De indicatoren liggen vast voor de proef start, zodat niemand ze achteraf kan kiezen.'
    }
  },
  {
    id: 'mobiliteitsproject', herkomst: 'fictief', uitdaging: 'belastinggeld',
    titel: 'Wat kost en wat levert een mobiliteitsproject op?',
    vraag: 'Wat kost het project Veilige schoolroutes in mijn gemeente, en wat heeft het opgeleverd?',
    trefwoorden: ['kost', 'kosten', 'geld', 'budget', 'begroting', 'mobiliteit', 'fietspad', 'schoolroute', 'schoolstraat', 'project', 'opgeleverd', 'belasting', 'uitgaven'],
    signaal: {
      samenvatting: 'Een burger wil weten wat een gemeentelijk mobiliteitsproject kost en wat het oplevert.',
      themas: ['Publiek geld', 'Verkeersveiligheid', 'Verantwoording'],
      verwant: ['Ik wil weten wat mijn gemeente met mijn aanslagbiljet doet.', 'Na elk groot project: wat kostte het en wat bracht het op?', 'Durf ook te zeggen wanneer iets niet gewerkt heeft.'],
      tegenstrijdigheden: ['Ouders vragen meer veiligheid; sommige handelaars vrezen minder bereikbaarheid.'],
      onzekerheden: ['De ongevallencijfers van 2026 zijn nog niet gepubliceerd.'],
      oorsprong: {
        waarom: 'Burgers zien werken in hun straat, maar niet wat ze kosten of opleveren.',
        doel: 'Kosten, beslissingen en resultaten van één project naast elkaar leggen.',
        betrokken: 'Gemeenteraad, dienst mobiliteit, scholen, ouders, buurtbewoners, handelaars.',
        beschikbaar: 'Begroting, gunningsbesluit, betalingen en twee tellingen (alles fictief).',
        onzeker: 'Het effect op ongevallen, en de onderhoudskosten na 2027.'
      }
    },
    context: {
      identiteit: 'Veilige schoolroutes 2025–2027: fietspaden, schoolstraten en sensibilisering rond vier scholen.',
      veld: [['Gemeenteraad', 'keurt budget en grote opdrachten goed'], ['Schepen van mobiliteit', 'politiek verantwoordelijk'], ['Dienst mobiliteit', 'bereidt voor en volgt op'], ['Aannemer', 'voert de fietspaden uit na een openbare aanbesteding'], ['Vlaamse overheid', 'betaalt een deel via een subsidie'], ['Scholen en ouders', 'gebruiken de routes'], ['Handelaars en buurtbewoners', 'ervaren de gevolgen voor bereikbaarheid']],
      procedures: ['Meerjarenplan en jaarlijkse begroting', 'Openbare aanbesteding', 'Subsidieaanvraag bij het gewest', 'Evaluatie in de gemeenteraad'],
      beperkingen: ['Betalingen volgen de facturen, met vertraging.', 'Niet elke uitgave is aan één doel toe te wijzen.', 'Effecten op ongevallen zijn pas na jaren zichtbaar.']
    },
    bronnen: [
      { titel: 'Meerjarenplan 2025–2030 van Voorbeeldegem', datum: '2024-12-16', soort: 'begroting', feit: 'Het plan voorziet 1,53 miljoen euro voor veilige schoolroutes.', interpretatie: 'Het plan zegt wat men wil uitgeven, niet wat werkelijk uitgegeven wordt.', beperking: 'Fictief document.', herkomst: 'fictief' },
      { titel: 'Betalingsoverzicht dienst financiën', datum: '2026-11-30', soort: 'boekhouding', feit: 'Er is 1,02 miljoen euro betaald.', interpretatie: 'Betaald betekent nog niet: opgeleverd volgens de afspraken.', beperking: 'Fictief; 0,26 miljoen nog niet gecontroleerd tegen oplevering.', herkomst: 'fictief' },
      { titel: 'Fietstelling aan de schoolpoorten', datum: '2026-10-15', soort: 'meting', feit: '41 procent van de leerlingen komt met de fiets, tegenover 35 procent in 2024.', interpretatie: 'De stijging kan ook andere oorzaken hebben, zoals het weer op de teldag.', beperking: 'Eén teldag per jaar.', herkomst: 'fictief' }
    ],
    spanningen: [
      { links: 'Snel uitvoeren', rechts: 'Inspraak van de buurt', principes: ['verantwoordelijkheid', 'verbinding'], belanghebbenden: 'Ouders, buurtbewoners, bestuur',
        richting: 'Inspraak vóór de gunning, niet erna.', grenzen: 'Veiligheid van kinderen wacht niet op unanimiteit.',
        risicos: 'Bezwaren vertragen alsnog de uitvoering.', criteria: 'Aantal bezwaren, doorlooptijd, tevredenheid na oplevering.' },
      { links: 'Verkeersveiligheid', rechts: 'Bereikbaarheid voor handelaars', principes: ['zorg', 'rechtvaardigheid'], belanghebbenden: 'Ouders, kinderen, handelaars',
        richting: 'Schoolstraten alleen tijdens schooluren; leveringen buiten die uren.', grenzen: 'Geen afsluiting zonder alternatief voor hulpdiensten.',
        risicos: 'Omzetverlies voor kleine handelaars.', criteria: 'Ongevallen, klachten van handelaars, omzetbevraging.' },
      { links: 'Investeren nu', rechts: 'Onderhoud later', principes: ['evenwicht', 'eenheid'], belanghebbenden: 'Huidige en volgende besturen, belastingbetalers',
        richting: 'Onderhoudskosten mee begroten bij de beslissing.', grenzen: 'Geen nieuwe infrastructuur zonder onderhoudsplan.',
        risicos: 'Een volgend bestuur erft kosten die niet zichtbaar waren.', criteria: 'Onderhoudsbudget per jaar, staat van de fietspaden.' }
    ],
    mediatie: {
      luisteren: 'Ouders willen veiligheid, handelaars bereikbaarheid, de gemeente wil binnen budget blijven. Eén school botst op bezwaar van de buurt.',
      afwegen: 'Veiligheid van kinderen weegt zwaar, maar de oplossing moet ook werken voor wie in de straat woont of werkt.',
      bijsturen: 'Bij de vierde school loopt een bemiddeling. De evaluatie in 2027 beslist over uitbreiding of aanpassing.',
      perspectieven: [
        { wie: 'Ouders', zegt: 'Mijn kind fietst nu wel alleen naar school.' },
        { wie: 'Handelaars', zegt: 'Tijdens de schoolstraat kunnen klanten niet voor de deur parkeren.' },
        { wie: 'Buurtbewoners bij de vierde school', zegt: 'We werden pas gehoord nadat alles beslist was.' },
        { wie: 'Gemeentebestuur', zegt: 'We blijven binnen het budget en zijn op schema voor drie scholen.' },
        { wie: 'Oppositie', zegt: 'De onderhoudskosten na 2027 staan nergens.' }
      ],
      ondervertegenwoordigd: ['Kinderen zelf worden niet bevraagd.', 'Mensen die door de werken omrijden, maar niet in de buurt wonen.'],
      opties: [
        { id: 'doorgaan', titel: 'Afwerken zoals gepland', mechanisme: 'De vierde schoolstraat volgt na de bemiddeling.', voordelen: 'Binnen budget en planning.', risicos: 'Weerstand in de buurt blijft.' },
        { id: 'aanpassen', titel: 'Vierde school anders aanpakken', mechanisme: 'Een zone 30 met begeleiders in plaats van een schoolstraat.', voordelen: 'Minder hinder voor de buurt.', risicos: 'Mogelijk minder veilig.' },
        { id: 'evalueren', titel: 'Eerst evalueren', mechanisme: 'Pauze tot de ongevallencijfers van 2026 bekend zijn.', voordelen: 'Beslissen op basis van bewijs.', risicos: 'Een jaar vertraging; subsidie kan vervallen.' }
      ]
    },
    ontwerp: {
      titel: 'Gereconstrueerde beleidsdoelen',
      doel: 'Meer kinderen veilig met de fiets of te voet naar school, binnen het voorziene budget.',
      mechanisme: 'De doelen staan verspreid over het meerjarenplan, het gunningsbesluit en de subsidieaanvraag. Hier zijn ze samengebracht, zodat je ze naast de resultaten kan leggen.',
      kosten: '1,53 miljoen euro gepland, waarvan 0,6 miljoen via een Vlaamse subsidie.',
      voordelen: ['Veiligere schoolroutes', 'Meer kinderen die zelfstandig naar school gaan'],
      risicos: ['Onderhoudskosten niet begroot', 'Weerstand bij één school'],
      betrokkenen: ['Gemeente', 'Aannemer', 'Scholen', 'Vlaamse overheid'],
      aannames: ['Fietspaden en schoolstraten verhogen het fietsgebruik.', 'Meer fietsgebruik leidt niet tot meer ongevallen.', 'De subsidie blijft behouden bij vertraging.'],
      verwachtingen: ['Aandeel fietsende leerlingen van 35 naar 45 procent in 2027.', 'Dertig procent minder verkeersongevallen met kinderen rond de scholen in 2027.', 'Schoolstraten aan vier scholen.']
    },
    uitvoering: [
      { wat: 'Meerjarenplan goedgekeurd', wie: 'Gemeenteraad', hangtAf: [] },
      { wat: 'Fietspaden gegund na openbare aanbesteding', wie: 'Gemeenteraad en dienst mobiliteit', hangtAf: ['Meerjarenplan goedgekeurd'] },
      { wat: 'Subsidie toegekend', wie: 'Vlaamse overheid', hangtAf: ['Meerjarenplan goedgekeurd'] },
      { wat: 'Schoolstraten ingevoerd aan drie scholen', wie: 'Dienst mobiliteit en scholen', hangtAf: ['Meerjarenplan goedgekeurd'] },
      { wat: 'Evaluatie in de gemeenteraad', wie: 'Schepen van mobiliteit', hangtAf: ['Fietspaden gegund na openbare aanbesteding', 'Schoolstraten ingevoerd aan drie scholen'] }
    ],
    observatie: {
      indicatoren: [
        { naam: 'Aandeel fietsende leerlingen', status: 'gemeten', waarde: '41 procent (doel: 45 procent in 2027)' },
        { naam: 'Schoolstraten', status: 'gemeten', waarde: '3 van de 4' },
        { naam: 'Verkeersongevallen met kinderen', status: 'onbekend', waarde: 'Cijfers 2026 nog niet gepubliceerd' },
        { naam: 'Onderhoudskosten na 2027', status: 'onbekend', waarde: 'Niet begroot' }
      ],
      bloei: [['Meer toekomstbestendigheid', 'onbekend'], ['Grotere autonomie van kinderen', 'verwacht'], ['Betere samenwerking met de buurt', 'onbekend'], ['Meer publieke kennis', 'gemeten']],
      bijsturing: ['De bemiddeling bij de vierde school bepaalt of de schoolstraat er komt.', 'Het onderhoud moet in de volgende begroting staan.'],
      conclusie: 'Gedeeltelijk op koers: het fietsgebruik stijgt en drie van de vier schoolstraten zijn er. Het belangrijkste doel, minder ongevallen, kan nog niet beoordeeld worden.'
    }
  }
];

export const scenario = id => SCENARIOS.find(s => s.id === id);
