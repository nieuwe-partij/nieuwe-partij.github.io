/*
 * De zes programmapunten. Dit zijn richtingen, geen uitgewerkte beleidsmaatregelen.
 * `voorstellen`: eerste ontwerpvoorstellen, één per richting. Nog geen partijstandpunt:
 *   { id, titel, samenvatting, onderdelen[], evaluatie, systemen[] (ids uit config/systemen.js),
 *     status: 'ontwerp' | 'goedgekeurd' }
 * `kort`: korte naam voor de beleidsmatrix. `principes` en `onderzoek` verwijzen naar stabiele ids.
 */
const PROGRAMMA = [
  { id: 'eerlijke-besluitvorming', kort: 'Eerlijke besluitvorming', titel: 'Eerlijke besluitvorming', kop: 'Minder vriendjespolitiek.',
    uitdaging: 'Burgers zien vaak niet waarom een benoeming, vergunning of subsidie naar de ene en niet naar de andere ging. Dat voedt wantrouwen, terecht of niet.',
    intentie: 'Transparante procedures, vooraf bekende criteria en beslissingen die achteraf te controleren zijn.',
    technologie: 'AI kan procedures vergelijken, afwijkingen van de eigen criteria signaleren en beslissingsdossiers leesbaar maken voor wie geen jurist is.',
    waarborgen: 'Een signaal van een systeem is geen beschuldiging. Menselijke controle, het recht op wederwoord en een onafhankelijke beoordeling blijven nodig.',
    principes: ['integriteit', 'waarheid', 'rechtvaardigheid'], onderzoek: 'eerlijke-besluitvorming', voorstellen: [
      { id: 'open-beslissingsdossier', titel: 'Het open beslissingsdossier', status: 'ontwerp',
        samenvatting: 'Voor belangrijke publieke beslissingen wordt een controleerbaar dossier opgebouwd.',
        onderdelen: ['Vooraf vastgelegde criteria', 'Beschikbare alternatieven', 'Relevante belangenconflicten', 'Motivering van de beslissing', 'Verantwoordelijke beslissers', 'Mogelijkheid tot bezwaar en correctie'],
        evaluatie: 'Volledigheid van dossiers, controleerbaarheid, doorlooptijd en afhandeling van bezwaren.',
        systemen: ['trust-spine', 'lantern-library'] }] },
  { id: 'open-bestuur', kort: 'Open bestuur', titel: 'Open bestuur', kop: 'Meer transparantie.',
    uitdaging: 'Beleidskeuzes, belangenconflicten, uitgaven en resultaten zijn vaak wel ergens openbaar. Ze staan alleen verspreid en zijn moeilijk te begrijpen.',
    intentie: 'Burgers inzicht geven in beleidskeuzes, relevante belangenconflicten, publieke uitgaven en wat beleid werkelijk opleverde.',
    technologie: 'AI kan complexe documenten begrijpelijk samenvatten, informatie uit verschillende bronnen verbinden en zichtbaar maken welke informatie ontbreekt.',
    waarborgen: 'Transparantie respecteert privacy en wettelijke grenzen. Samenvattingen verwijzen altijd naar de oorspronkelijke bron.',
    principes: ['waarheid', 'transparantie', 'verantwoordelijkheid'], onderzoek: 'open-bestuur', voorstellen: [
      { id: 'publieke-kennisbibliotheek', titel: 'De publieke kennisbibliotheek', status: 'ontwerp',
        samenvatting: 'Een gedeelde, doorzoekbare kennislaag die openbare beleidsdocumenten, wetenschappelijke inzichten, statistieken en evaluaties met elkaar verbindt. AI helpt de informatie toegankelijk te maken, maar verwijst steeds naar de oorspronkelijke bronnen en vermeldt onzekerheden.',
        onderdelen: [],
        evaluatie: 'Bronkwaliteit, actualiteit, reproduceerbaarheid en toegankelijkheid.',
        systemen: ['lantern-library'] }] },
  { id: 'publiek-geld', kort: 'Publiek geld', titel: 'Verantwoord publiek geld', kop: 'Belastinggeld onder de loep.',
    uitdaging: 'Wie wil weten waar een euro belastinggeld naartoe gaat en wat hij opleverde, moet begrotingen, contracten en jaarverslagen zelf aan elkaar puzzelen.',
    intentie: 'Burgers kunnen volgen waar publieke middelen vandaan komen, waar ze naartoe gaan en wat ze opleveren.',
    technologie: 'AI kan begrotingen, contracten, uitgaven en beleidsresultaten met elkaar verbinden.',
    waarborgen: 'We maken altijd duidelijk welke gegevens beschikbaar zijn en welke ontbreken, en we vullen gaten niet met schattingen die als feiten ogen.',
    principes: ['verantwoordelijkheid', 'transparantie', 'evenwicht'], onderzoek: 'publieke-geldstromen', voorstellen: [
      { id: 'traceerbaar-budget', titel: 'Het traceerbare publieke budget', status: 'ontwerp',
        samenvatting: 'Verbind publieke middelen met beleidsdoelstellingen, contracten, uitgaven en gerealiseerde resultaten, voor zover de beschikbare gegevens dat toelaten. Ontbrekende gegevens worden expliciet zichtbaar.',
        onderdelen: [],
        evaluatie: 'Traceerbaarheid van uitgaven, budgetafwijkingen en beschikbaarheid van resultaatmetingen.',
        systemen: ['trust-spine', 'vioras'] }] },
  { id: 'participatieve-democratie', kort: 'Inspraak', titel: 'Participatieve democratie', kop: 'Meer betekenisvolle inspraak.',
    uitdaging: 'Inspraak blijft vaak beperkt tot een bevraging waarvan niemand weet wat er met de antwoorden gebeurt.',
    intentie: 'Burgers meer mogelijkheden geven om signalen, ideeën, ervaringen en bezorgdheden te delen, en zichtbaar maken wat ermee gebeurt.',
    technologie: 'AI kan bijdragen structureren, verwante ideeën herkennen en verschillende perspectieven vertalen naar concrete beleidsopties.',
    waarborgen: 'Ook minderheidsstandpunten krijgen aandacht; een samenvatting mag ze niet wegpoetsen. Mensen beslissen, niet het systeem.',
    principes: ['vrijheid', 'verbinding', 'samenwerking'], onderzoek: 'collectieve-intelligentie', voorstellen: [
      { id: 'open-burgerberaad', titel: 'Het open burgerberaad', status: 'ontwerp',
        samenvatting: 'Burgers brengen signalen en voorstellen aan, onderzoeken argumenten en nemen deel aan afwegingen. Elke bijdrage krijgt een zichtbare plaats in het proces en minderheidsstandpunten blijven behouden. De deelnemers vormen niet automatisch een representatieve afspiegeling van de bevolking.',
        onderdelen: [],
        evaluatie: 'Diversiteit van deelname, herleidbaarheid van voorstellen en kwaliteit van terugkoppeling.',
        systemen: ['bee-hive', 'lantern-library'] }] },
  { id: 'slagkrachtige-overheid', kort: 'Slagkracht', titel: 'Een slagkrachtige overheid', kop: 'Minder administratieve ballast.',
    uitdaging: 'Burgers, ondernemers en ambtenaren verliezen veel tijd aan versnipperde procedures en het opnieuw aanleveren van dezelfde gegevens.',
    intentie: 'Een overheid die eenvoudiger samenwerkt, minder versnipperd is en meer aandacht heeft voor maatschappelijke resultaten.',
    technologie: 'AI en automatisering kunnen repetitieve processen vereenvoudigen, kennis toegankelijk maken en administratieve lasten verminderen.',
    waarborgen: 'Efficiëntie mag niet ten koste gaan van menselijke zorgvuldigheid, toegankelijkheid of rechtsbescherming. Er blijft altijd een mens aanspreekbaar.',
    principes: ['wijsheid', 'creativiteit', 'zorg'], onderzoek: 'administratieve-vereenvoudiging', voorstellen: [
      { id: 'eenmalige-gegevens', titel: 'Gegevens slechts één keer aanleveren, waar dat verantwoord kan', status: 'ontwerp',
        samenvatting: 'Onderzoek per overheidsprocedure welke gegevens burgers onnodig opnieuw moeten bezorgen. Verbind diensten waar dat rechtmatig, veilig en functioneel verantwoord is. Behoud menselijke dienstverlening en vermijd een onbeperkt centraal burgerdossier.',
        onderdelen: [],
        evaluatie: 'Administratieve tijd, aantal dubbele gegevensvragen, foutieve gegevensdeling en toegankelijkheid.',
        systemen: ['bee-hive', 'trust-spine'] }] },
  { id: 'lerende-democratie', kort: 'Lerende democratie', titel: 'Een lerende democratie', kop: 'Continue democratische controle.',
    uitdaging: 'Verkiezingsbeloftes, beleidsdoelen en resultaten worden zelden naast elkaar gelegd. Na vijf jaar weet niemand nog precies wat beloofd was.',
    intentie: 'Beloftes, doelstellingen, beslissingen, uitvoering en resultaten permanent naast elkaar kunnen leggen, ook voor onze eigen partij.',
    technologie: 'AI kan deze informatie verzamelen, structureren en vergelijken.',
    waarborgen: 'We maken onderscheid tussen feiten, interpretaties, verwachtingen en onzekerheden. Dezelfde transparantie geldt voor onszelf.',
    principes: ['waarheid', 'verantwoordelijkheid', 'wijsheid', 'eenheid'], onderzoek: 'democratische-observatie', voorstellen: [
      { id: 'beleidsobservatorium', titel: 'Het permanente beleidsobservatorium', status: 'ontwerp',
        samenvatting: 'Publiceer beleidsbeloftes met concrete doelstellingen, verantwoordelijken, mijlpalen, beschikbare middelen en resultaatindicatoren. Geef ook gefundeerde redenen waarom een eerder voorstel gewijzigd of stopgezet werd.',
        onderdelen: [],
        evaluatie: 'Actualiteit van de opvolging, kwaliteit van bewijs en aantoonbare maatschappelijke resultaten.',
        systemen: ['vioras', 'trust-spine'] }] }
];

/*
 * Deel 1 van het programma: wat we vandaag al verdedigen. Elk item is een engagement dat
 * nu al geldt en te controleren is; `waar` verwijst naar de plek op de site waar je het nagaat.
 */
const VERDEDIGEN = [
  { tekst: 'Dertien principes als ethisch kompas, vastgelegd in onze statuten.', waar: '#principes' },
  { tekst: 'Geld geeft geen macht: lidgeld en giften kopen nooit extra stemrecht of invloed.', waar: '#dimensie-economisch' },
  { tekst: 'Geen orgaan controleert zichzelf: drie rollen houden elkaar in evenwicht.', waar: '#dimensie-rollen' },
  { tekst: 'AI is een instrument. Mensen beslissen, niet het systeem.', waar: '#programmapunten' },
  { tekst: 'Transparantie begint bij onszelf: onze oprichting is publiek te volgen.', waar: '#stand' },
  { tekst: 'Elke bewering heeft een bron; wat ontbreekt, tonen we als ontbrekend.', waar: '#bronnen' },
  { tekst: 'Minderheidsstemmen blijven zichtbaar, ook als ze het niet halen.', waar: '#experiment-collectief' }
];

/* Spanningen die we erkennen. Geen tegenstellingen waarbij één kant moet winnen. [a, b, uitleg, link?] */
const SPANNINGEN = [
  ['Individuele vrijheid', 'Collectieve verantwoordelijkheid', 'Vrijheid groeit waar mensen zich ook voor elkaar verantwoordelijk voelen.'],
  ['Transparantie', 'Privacy', 'Openheid over hoe macht werkt, bescherming van wie er geen heeft.'],
  ['Efficiëntie', 'Zorgvuldigheid', 'Sneller waar het kan, met tijd voor wie die nodig heeft.'],
  ['Vernieuwing', 'Continuïteit', 'Nieuwe wegen uitproberen zonder wat werkt af te breken.'],
  ['Een mandaat verwerven', 'Macht teruggeven', 'We zoeken macht in het huidige systeem om ze terug te geven, niet om ze te houden.', '#st-mandaat']
];
