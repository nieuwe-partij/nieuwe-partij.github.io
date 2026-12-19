/*
 * De zes structurele uitdagingen. `programma` verwijst naar het programmapunt op de partijsite.
 * `voorbeeld` wijst naar een werkende interactie in het labo.
 */
export const UITDAGINGEN = [
  { id: 'vriendjespolitiek', letter: 'A', programma: 'eerlijke-besluitvorming', icoon: 'weegschaal',
    titel: 'Minder vriendjespolitiek',
    probleem: 'Benoemingen, subsidies en opdrachten gaan soms naar wie de juiste mensen kent, niet naar wie het best past.',
    relevantie: 'Wie het gevoel heeft dat de uitkomst vooraf vastlag, haakt af en verliest vertrouwen.',
    ai: 'Afwijkingen van een procedure signaleren, bijvoorbeeld criteria die achteraf veranderden.',
    mens: 'Een signaal is geen beschuldiging. Mensen onderzoeken, de betrokkene wordt gehoord, en AI classificeert nooit personen als corrupt of onbetrouwbaar.',
    voorbeelden: ['Transparante selectieprocedures', 'Vooraf gepubliceerde beoordelingscriteria', 'Openbare motivatie van besluiten', 'Registratie van belangenconflicten', 'Controle op afwijkingen van procedures', 'Beslissingen kunnen betwisten'],
    voorbeeld: ['Toets een procedure', '#procedure'] },
  { id: 'transparantie', letter: 'B', programma: 'open-bestuur', icoon: 'venster',
    titel: 'Meer transparantie',
    probleem: 'Beslissingen zijn zichtbaar, maar de afwegingen, bronnen en alternatieven erachter meestal niet.',
    relevantie: 'Wie niet ziet waarom iets beslist werd, kan het niet controleren en niet verbeteren.',
    ai: 'Dossiers ordenen: bronnen, tijdlijn, alternatieven en argumenten bij elkaar brengen.',
    mens: 'De ordening is een hulpmiddel; de verantwoordelijke instantie motiveert de beslissing zelf.',
    voorbeelden: ['Publieke beslissingsdossiers', 'Bronverwijzingen', 'Tijdlijnen', 'Alternatieve voorstellen', 'Voor- en tegenargumenten', 'Verantwoordelijke instanties', 'Publieke feedback en correcties'],
    voorbeeld: ['Bekijk een beslissingsdossier', '#beleidslab:eenmalige-gegevens:b'] },
  { id: 'belastinggeld', letter: 'C', programma: 'publiek-geld', icoon: 'grafiek',
    titel: 'Belastinggeld onder de loep',
    probleem: 'Begrotingen zijn openbaar, maar bijna niemand kan volgen van budget tot betaling tot resultaat.',
    relevantie: 'Burgers betalen, maar zien zelden wat het opleverde.',
    ai: 'Bedragen uit verschillende documenten samenbrengen en ontbrekende schakels aanwijzen.',
    mens: 'Een statistische afwijking is geen bewijs van fraude. Niet elke euro is traceerbaar; we tonen waar de gegevens ophouden.',
    voorbeelden: ['Waar het geld vandaan komt', 'Hoe budgetten worden toegewezen', 'Wat werkelijk uitgegeven is', 'Wie waarvoor verantwoordelijk is', 'Welke resultaten nagestreefd en aangetoond zijn'],
    voorbeeld: ['Verken een gemeentelijk project', '#publiek-geld'] },
  { id: 'inspraak', letter: 'D', programma: 'participatieve-democratie', icoon: 'mensen',
    titel: 'Meer inspraak',
    probleem: 'Inspraak is vaak een eenmalige bevraging, waarna niemand hoort wat ermee gebeurde.',
    relevantie: 'Wie meedenkt en niets terughoort, denkt de volgende keer niet meer mee.',
    ai: 'Signalen structureren, verwante ideeën herkennen, tegenstrijdige belangen en voorstellen zichtbaar maken.',
    mens: 'De oorspronkelijke bijdragen blijven raadpleegbaar. Minderheidsstandpunten worden niet weggemiddeld.',
    voorbeelden: ['Problemen, ideeën en ervaringen delen', 'Zien bij welke groep je idee hoort', 'Terugkoppeling over wat ermee gebeurt'],
    voorbeeld: ['Deel een idee', '#denk-mee'] },
  { id: 'efficiente-overheid', letter: 'E', programma: 'slagkrachtige-overheid', icoon: 'klok',
    titel: 'Een efficiëntere overheid',
    probleem: 'Procedures stapelen zich op; burgers en ondernemers leveren telkens dezelfde gegevens aan.',
    relevantie: 'Administratieve last kost tijd en sluit mensen uit die hun rechten niet opnemen.',
    ai: 'Procedures in kaart brengen en voorstellen hoe ze eenvoudiger kunnen.',
    mens: 'Elke vereenvoudiging wordt getoetst op rechtsbescherming en op wie erdoor uit de boot valt.',
    voorbeelden: ['Huidig probleem', 'Betrokken actoren', 'Maatschappelijke impact', 'Bestaande procedure', 'Voorgestelde verbetering', 'Benodigde veranderingen', 'Risico\'s', 'Meetbare resultaten'],
    voorbeeld: ['Volg scenario 1 in het beleidslab', '#beleidslab:eenmalige-gegevens'] },
  { id: 'democratische-controle', letter: 'F', programma: 'lerende-democratie', icoon: 'oog',
    titel: 'Continue democratische controle',
    probleem: 'Beloftes, besluiten en resultaten worden zelden naast elkaar gelegd, en zeker niet doorlopend.',
    relevantie: 'Zonder opvolging verdwijnt het verschil tussen beloven en doen uit beeld.',
    ai: 'Een status voorstellen op basis van bewijs, met de onzekerheid erbij.',
    mens: 'Een AI-evaluatie is nooit vanzelf een objectief oordeel. Mensen kennen de status toe, en iedereen kan ze betwisten.',
    voorbeelden: ['Aangekondigd', 'Voorgesteld', 'Goedgekeurd', 'In uitvoering', 'Gerealiseerd', 'Gedeeltelijk gerealiseerd', 'Niet gerealiseerd', 'Onvoldoende gegevens', 'Betwist'],
    voorbeeld: ['Open het observatorium', '#observatorium'] }
];

/* Uitdaging A, interactief: welke waarborgen heeft een procedure? Zegt niets over personen. */
export const WAARBORGEN = [
  ['criteria', 'De beoordelingscriteria waren bekend vóór de kandidaturen binnenkwamen.'],
  ['belangen', 'Wie beoordeelde, gaf belangenconflicten op.'],
  ['motivatie', 'De beslissing werd openbaar gemotiveerd aan de hand van de criteria.'],
  ['afwijking', 'Een afwijking van de procedure werd gemeld en uitgelegd.'],
  ['bezwaar', 'Kandidaten konden bezwaar maken bij een onafhankelijke instantie.']
];
