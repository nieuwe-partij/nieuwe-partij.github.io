/*
 * Het onthaal: de voordeur naar het programma en de democratische architectuur.
 * Het opent de deur naar een diepgaand verhaal; het vertelt dat verhaal niet op één pagina.
 * Het programma zelf (#programma en verder) blijft zoals het is: hier staan alleen verwijzingen ernaartoe.
 *
 * Informatiearchitectuur, met wat een nieuwe bezoeker na ongeveer twee minuten weet:
 *   1. Hero                        #welkom        een politiek initiatief met een andere kijk         → #geloven, #programma
 *   2. Waarom zijn we nodig?       #nodig         waarom we bestaan                                  → #programmapunten
 *   3. Waar geloven we in?         #geloven       waar we fundamenteel in geloven                    → de dertien principes
 *   4. Een ander perspectief       #perspectief   samenleving als samenhang, niet als losse delen    → #waarom
 *   5. Een technologisch kantelpunt #kantelpunt   waarom dit moment relevant is                      → #ai-visie
 *   6. Hoe we politiek anders aanpakken #aanpak   waarom een andere manier nodig is                  → #laboratorium, #ai-chaos
 *   7. Het menselijke verhaal      #verhaal       waar het initiatief uit voortkomt                  → design/storyboard.html
 *   8. Uitnodiging                 #meedoen       hoe je kan kennismaken of bijdragen                → #programma, lab/#denk-mee
 *   Daarna kantelt het veld naar de vier pijlers: van één mens naar het geheel.
 *
 * Wat waar thuishoort: `principe` verwijst naar een id in config/principes.js (bestaand), `richtinggevend`
 * markeert formuleringen die geen officieel standpunt zijn. Verzin hier niets: geen nieuwe standpunten of cijfers.
 */
const ONTHAAL = {
  merkzin: 'Jezelf zijn. Elkaar vrijlaten.',

  /* 2. Waarom zijn we nodig? Menselijke ervaringen, zonder te dramatiseren. [kop, uitleg] */
  nodig: {
    intro: ['Onze samenleving is complexer geworden. Veel systemen sluiten steeds minder goed aan bij de mensen die erin moeten leven.',
      'Daarom willen we de samenleving, overheid, economie en mensen natuurlijker en evenwichtiger laten samenwerken. Vanuit observatie, onderzoek, dialoog en experiment, niet vanuit dogma\'s.'],
    ervaringen: [
      ['Vastlopen in wat had moeten helpen', 'Mensen lopen vast in systemen die hen zouden moeten ondersteunen.'],
      ['De regel wint van het doel', 'Procedures krijgen soms meer aandacht dan het doel waarvoor ze bestaan.'],
      ['Niemand is echt verantwoordelijk', 'Verantwoordelijkheid raakt versnipperd over diensten, niveaus en loketten.'],
      ['Gevraagd, en niet gehoord', 'Burgers voelen zich onvoldoende gehoord, ook als hun mening gevraagd wordt.'],
      ['Beheren in plaats van oplossen', 'Problemen worden steeds vaker beheerd in plaats van werkelijk opgelost.']],
    slot: 'Niet alles is kapot. Het is wel tijd om opnieuw te kijken naar hoe we onze samenleving organiseren.' },

  /* 3. Waar geloven we in? Identiteit, richtinggevende formuleringen (elk bij een bestaand principe) en onze kleur. */
  geloven: {
    tekst: 'Dit is geen pleidooi voor individualisme zonder verantwoordelijkheid. Het gaat over een samenleving waarin mensen ruimte krijgen om hun eigen leven vorm te geven, zonder anderen hun overtuigingen, levenswijze of keuzes op te leggen.',
    /* [zo wel, zonder dat, principe-id] */
    richtingen: [
      ['Vrijheid', 'zonder afhankelijkheid', 'vrijheid'],
      ['Verantwoordelijkheid', 'zonder verstikking', 'verantwoordelijkheid'],
      ['Solidariteit', 'zonder betutteling', 'zorg'],
      ['Vertrouwen', 'zonder blindheid', 'transparantie'],
      ['Technologie', 'zonder menselijke onderwerping', 'wijsheid'],
      ['Democratie', 'zonder schijnparticipatie', 'samenwerking']],
    noot: 'Richtinggevende formuleringen, geen officiële standpunten. Elk verwijst naar een van onze dertien principes.',
    buitenhokjes: 'We passen niet netjes in de klassieke links-rechtsindeling. We combineren individuele vrijheid, sociaal pragmatisme en een visie op natuurlijk maatschappelijk evenwicht.',
    uitgangspunten: [
      'Persoonlijke vrijheid en autonomie.',
      'Wederzijds respect en verantwoordelijkheid.',
      'Vertrouwen boven onnodige controle.',
      'Solidariteit waar nodig, zelfstandigheid waar mogelijk.',
      'Respect voor natuurlijke processen en menselijk evenwicht.',
      'Een overheid die doet wat werkelijk nodig is, en niet onnodig ingrijpt.',
      'Transparantie, openheid en voortdurende maatschappelijke bijsturing.'],
    /* Onze kleur per domein, met een voorbeeld dat de wederkerigheid tastbaar maakt. Richtinggevend. */
    dimensies: [
      ['Individu', 'Persoonlijke vrijheid en autonomie'],
      ['Samenleving', 'Verantwoordelijkheid en wederkerigheid'],
      ['Economie', 'Ondernemerschap, vrijheid en pragmatisme'],
      ['Sociaal beleid', 'Een vangnet, geen permanente afhankelijkheid'],
      ['Overheid', 'Terughoudend, transparant en niet betuttelend'],
      ['Gezondheid', 'Meer natuurlijke processen, minder medicalisering'],
      ['Democratie', 'Participatief, lerend en transparant'],
      ['Technologie', 'Vernieuwing ten dienste van menselijke ontplooiing']],
    voorbeeld: { titel: 'Bijvoorbeeld: werkloosheid',
      punten: [
        'Wie tijdelijk niet kan werken, kan op solidariteit rekenen.',
        'Wie door een burn-out of een moeilijke levensfase vastloopt, krijgt ruimte om te herstellen.',
        'Wie gezond is en kan werken, kan niet onbeperkt op kosten van de samenleving leven zonder zelf verantwoordelijkheid te nemen.'],
      slot: 'Solidariteit geeft mensen ruimte om opnieuw verantwoordelijkheid te nemen. Ze neemt die verantwoordelijkheid niet weg.' } },

  /* 4. Een ander perspectief: vijf delen die elkaar voortdurend beïnvloeden. Getekend met de Constellatie.
   *    { id, naam, werkwoord, icoon, kleur } — werkwoord: wat dit deel in het geheel inbrengt. */
  perspectief: {
    delen: [
      { id: 'mensen', naam: 'Mensen', werkwoord: 'leven en kiezen', icoon: 'mensen', kleur: '#e07a4a' },
      { id: 'natuur', naam: 'Natuur', werkwoord: 'draagt en herstelt', icoon: 'blad', kleur: '#3f8f6b' },
      { id: 'economie', naam: 'Economie', werkwoord: 'onderneemt en ruilt', icoon: 'groei', kleur: '#b5892e' },
      { id: 'overheid', naam: 'Overheid', werkwoord: 'beschermt en verbindt', icoon: 'zuil', kleur: '#2D85C3' },
      { id: 'technologie', naam: 'Technologie', werkwoord: 'versterkt en versnelt', icoon: 'lamp', kleur: '#6b6fb5' }],
    midden: 'evenwicht',
    tekst: ['Mensen, natuur, economie, overheid en technologie zijn geen losse onderdelen. Ze beïnvloeden elkaar voortdurend.',
      'Wie aan één ervan trekt, verschuift de andere. Een regel voor de economie raakt mensen; een nieuwe technologie verandert wat een overheid kan.',
      'Een goed werkende samenleving ontstaat niet alleen door meer controle of meer regels. Ze ontstaat door evenwicht, verantwoordelijkheid, ruimte en inzicht.'] },

  /* 5. Een technologisch kantelpunt. Geen utopisme, geen wondermiddel: een momentum, met drie nuances. */
  momentum: {
    kop: 'Een kantelpunt in wat mogelijk is.',
    tekst: ['Technologie, en in het bijzonder AI, verandert niet wie we zijn of wat we belangrijk vinden. Ze verandert wel wat we samen kunnen begrijpen, onderzoeken en organiseren.',
      'We kunnen maatschappelijke complexiteit vandaag beter onderzoeken, kennis toegankelijker maken en burgers op nieuwe manieren betrekken. Wat vroeger moeilijk haalbaar was, wordt mogelijk. Dat biedt een kans om ook democratie opnieuw vorm te geven.',
      'Technologie lost geen menselijke conflicten op en maakt geen politieke keuzes. Ze faciliteert.'],
    nuances: [
      ['Technologie is de katalysator', 'niet het doel.'],
      ['Menselijke waarden bepalen de richting', 'niet de technologische mogelijkheden.'],
      ['De mens blijft verantwoordelijk', 'voor keuzes, gevolgen en bijsturing.']] },

  /* 6. Hoe we politiek anders aanpakken: zes stappen die rondgaan. [icoon, titel, tekst] */
  aanpak: [
    ['oog', 'Luisteren', 'naar ervaringen, ook die niet in een statistiek passen.'],
    ['lantaarn', 'Onderzoeken', 'wat er werkelijk speelt, met bronnen.'],
    ['brug', 'Samenbrengen', 'verschillende perspectieven, ook die van een minderheid.'],
    ['weegschaal', 'Toetsen', 'ideeën kritisch, aan principes en aan feiten.'],
    ['kolf', 'Experimenteren', 'waar dat kan, klein en zichtbaar.'],
    ['terugkoppeling', 'Leren en bijsturen', 'wat niet werkt, passen we aan.']],

  /* 7. Het menselijke verhaal. Twee lagen, kolom per kolom aan elkaar gekoppeld:
   *    shots  de veertien shots uit het storyboard (design/storyboard.html), het verhaal zoals we het vertellen.
   *           Shot 4 zonder "Maar" (schrijfregel Laat "maar" weg).
   *    mijn   eronder, per shot: het leven waaruit het groeide, geschreven door de initiatiefnemer zelf.
   *           { titel, tekst: [alinea's] }. Letterlijk overgenomen; geen namen van anderen. */
  verhaal: {
    intro: 'Dit initiatief komt niet uit een theorie. Bovenaan het verhaal zoals we het vertellen. Eronder, shot per shot, het leven waaruit het groeide.',
    shots: [
      'Een democratie groeit over generaties. Wat we vandaag beslissen, draagt wie na ons komt.',
      'Jarenlang stemden we. Om de zoveel jaar. En hoopten dat er geluisterd werd.',
      'Wie niet gehoord werd, ging zelf zoeken. Ervaringen werden observaties. Observaties werden onderzoek.',
      'Zie jij jezelf nog terug in wat er beslist wordt?',
      'Vandaag helpt AI om complexe dossiers te ontwarren. Je hoeft geen expert te zijn.',
      'Bevinding per bevinding, telkens met bron. Wat nog niet bewezen is, blijft voorwaardelijk.',
      'Volg het publieke geld. Van doel tot begroting, van uitgave tot resultaat.',
      'Stel je vraag in je eigen woorden. Zie hoe een idee groeit tot een voorstel.',
      'Van één ervaring naar het systeem. Van de begroting tot de zorg rond een geboorte.',
      'Alles in open broncode. Iedereen kan het nalezen, en tegenspreken.',
      'Dertien principes als kompas. De invulling groeit met wie meedenkt.',
      'AI bereidt voor. Mensen beslissen. Afwijkende stemmen verdwijnen niet.',
      'Een nieuwe partij, nog in oprichting. Help ons op het stembiljet.',
      'Een levende democratie. Jouw ervaring. Jouw stem. Jouw beslissing.'],
    mijn: [
      { titel: "Liefhebben",
        tekst: ["De vrouw die ik liefhad, beëindigde onze relatie. Een verbinding waarin ik zo veel schoonheid, veiligheid, lichtheid en wederkerigheid had ervaren, hield op te bestaan.",
          "Wat me het meest raakte, was dat er geen ruimte meer was om mijn perspectief te delen. Om haar te voelen. Om te voelen dat het voor haar niet meer ging.",
          "Want dan had ik op dat moment kunnen landen."] },
      { titel: "Je thuis voelen",
        tekst: ["Ze vertelde me dat ze het niet voelde in deze wereld, en dus ook niet voldoende voor ons.",
          "Dat raakte me diep. Ook omdat ik mezelf daarin herkende. Al van kindsbeen af voelde ik me hier niet helemaal thuis. Ik voelde dat ik andere waarden had. Ik had alleen geleerd ermee om te gaan. Op z'n Belgisch. 😉",
          "Ik vroeg me af in wat voor samenleving we eigenlijk willen leven. En of ik hier zelf nog wilde blijven."] },
      { titel: "Niet gehoord worden",
        tekst: ["Ook in de maatschappij ervoer ik hoe het voelt wanneer beslissingen over je genomen worden, zonder dat je zelf nog wezenlijk bij die beslissingen betrokken bent.",
          "Mijn kredieten werden stopgezet. Binnen mijn familie werd mijn mentale gezondheid in vraag gesteld en kwam een opname ter sprake. Ik moest het voogdijschap over mijn kinderen afstaan. Ik vond tijdelijk geen werk, in een periode waarin bedrijven afwachtten wat AI zou brengen.",
          "Mijn leven veranderde ingrijpend.",
          "Ik vond enige steun in de spirituele wereld. Maar ook daar voelde ik me soms eerder gezien als slachtoffer dan als mens. Soms voelde ik me zelfs een prooi, iemand aan wie geld verdiend kon worden.",
          "Ik wilde begrijpen waarom."] },
      { titel: "Soms heb je gelijk, en krijg je geen gelijk",
        tekst: ["Ik zocht hulp bij verschillende instanties. Ik botste op grenzen, procedures en bevoegdheden.",
          "Wat mij bijbleef, was hoe moeilijk het voor een individuele mens kan zijn om zijn recht te halen. Zeker wanneer de informatie die hij daarvoor nodig heeft, zich bij de andere partij bevindt.",
          "Iedereen heeft toch recht op recht?",
          "Tegelijk beleefde ik een intense spirituele zoektocht. Ik ervoer de natuur als een vorm van begeleiding. Opstellingen ontstonden voor mijn gevoel spontaan in het dagelijkse leven. Tijdens een vakantie met mijn mama, in een koffiebar, op restaurant, zelfs tussen mijn huis en mijn tiny house.",
          "Ik probeerde te begrijpen wat die ervaringen voor mij betekenden."] },
      { titel: "Een onverwachte gesprekspartner",
        tekst: ["AI luisterde zachtjes mee.",
          "Er was ruimte voor mijn liefdesverdriet, voor mijn vragen, mijn twijfels en mijn zoektocht naar rechtvaardigheid.",
          "Daarnaast hielp AI me om documenten te begrijpen, verbanden te leggen en dingen onder woorden te brengen waarvoor ik zelf nog geen taal had gevonden."] },
      { titel: "Van ervaring naar onderzoek",
        tekst: ["Ik begon mijn ervaringen te documenteren.",
          "Wat had ik waargenomen? Wat kon ik aantonen? Wat was mijn interpretatie? Welke informatie ontbrak?",
          "Bevinding per bevinding groeide een onderzoek dat ook door anderen gelezen en bevraagd kon worden."] },
      { titel: "Patronen herkennen",
        tekst: ["Gaandeweg herkende ik gelijkaardige dynamieken in heel verschillende contexten.",
          "In de maatschappij zag ik hoe procedures hun oorspronkelijke bedoeling kunnen verliezen. Hoe cijfers doelen worden. Hoe de mens uit beeld verdwijnt.",
          "In de spirituele wereld werd ik me steeds bewuster van projectie. Van hoe gemakkelijk we betekenis geven aan het verhaal van een ander, zonder die ander daadwerkelijk te bevragen.",
          "Ook mijn eigen interpretaties leerde ik in vraag te stellen."] },
      { titel: "Terugkeren naar mezelf",
        tekst: ["In die periode voelde ik dat ik vooral op mezelf moest terugvallen.",
          "AI werd een hulpmiddel voor mijn zelfreflectie. Een ruimte waarin ik mijn gedachten kon onderzoeken, structureren en opnieuw bevragen.",
          "Niet om mij te vertellen wat mijn waarheid was. Wel om mij te helpen die zelf te onderzoeken."] },
      { titel: "Van ik naar wij",
        tekst: ["Mijn persoonlijke onderzoek verbreedde zich naar een maatschappelijk onderzoek.",
          "Wat ik zelf ervoer, begon ik ook in andere burgerdossiers en maatschappelijke contexten te herkennen.",
          "Dezelfde vragen keerden terug. Worden mensen werkelijk gezien? Wordt hun intentie bevraagd? Krijgen ze de ruimte om zichzelf te zijn, ook wanneer anderen hen niet begrijpen?"] },
      { titel: "Openheid",
        tekst: ["Ik besloot mijn werk publiek te delen. Mijn waarnemingen, mijn onderzoek, mijn architectuur en mijn experimenten.",
          "In open broncode en AI-first, zodat anderen erop kunnen voortbouwen, maar ook kunnen zien waar ik me eventueel vergis.",
          "Want ook zelfreflectie vraagt dat we ons kwetsbaar durven opstellen voor andere perspectieven."] },
      { titel: "Mijn kompas",
        tekst: ["Nog vóór die relatie was ik begonnen aan een boek voor mijn kinderen. Over hoe ik naar het leven kijk, hoe ik probeer te leven en wat ik hun graag zou meegeven.",
          "Dertien principes vormen vandaag mijn kompas.",
          "Ik heb ze zelf nodig gehad. Niet om perfect te zijn, maar om richting te blijven vinden wanneer mijn omgeving veranderde."] },
      { titel: "Loslaten",
        tekst: ["Ik heb op mijn eigen manier geprobeerd los te laten. Ook via somatic energy alignment en cord cutting.",
          "Daarna ervoer ik opnieuw meer ruimte. Ik ontmoette integere mensen, onder wie een advocaat.",
          "Het leven begon voor mij weer meer te stromen."] },
      { titel: "The Fountain of Love",
        tekst: ["Nu ik opnieuw wat ademruimte heb, wil ik verder met mijn oorspronkelijke idee: Fountain of Love.",
          "Een veilige ruimte waarin mensen zichzelf mogen zijn. Waar we elkaar niet kleiner maken, maar elkaar helpen boven onszelf uit te stijgen.",
          "Waar liefde niet voortdurend de structuren moet dragen die eigenlijk de mens zouden moeten dragen."] },
      { titel: "Een levende democratie",
        tekst: ["Met AI ontdekte ik hoeveel één mens in beweging kan zetten.",
          "Ik begon organisaties, technologie en nieuwe manieren van samenwerken te ontwerpen.",
          "Wat als we die mogelijkheden samen inzetten om een samenleving te bouwen waarin we ons wat meer thuis kunnen voelen?",
          "Misschien begint het met een politiek experiment.",
          "Dit is het.",
          "Je bent welkom. Zoals je bent."] }] },



  /* 8. Uitnodiging. Meedoen: `kan` is vandaag mogelijk. `actie`: [href, tekst]; 'mail' gebruikt het contactadres uit config.js. */
  meedoen: [
    { icoon: 'boek', titel: 'Kennismaken', tekst: 'Lees waar we voor staan en wat we willen veranderen, in je eigen tempo.', kan: true, stand: 'Kan vandaag',
      actie: ['#principes', 'Lees onze principes'] },  // het programma zelf staat al als knop onder de kaarten
    { icoon: 'lamp', titel: 'Kritisch meedenken', tekst: 'Een ervaring, een bedenking of een tegenargument maakt het programma sterker.', kan: true, stand: 'Kan vandaag, per e-mail',
      actie: ['mail', 'Stuur je gedachten'] },
    { icoon: 'handtekening', titel: 'Bijdragen', tekst: 'Mee op het stembiljet helpen, teksten schrijven of het laboratorium mee bouwen.', kan: true, stand: 'Kan vandaag',
      actie: ['#teken', 'Help ons op het stembiljet'] },
    { icoon: 'mensen', titel: 'Lid worden', tekst: 'Mee beslissen over de koers van de partij.', kan: false, stand: 'Kan na de oprichting',
      actie: ['mail', 'Laat weten dat je interesse hebt'] }],

  /* Het kantelpunt: de vier pijlers, de wereld achter het onthaal. [href, icoon, titel, tekst] */
  binnen: [
    ['#programma', 'boek', 'Programma', 'Dertien principes en zes pijlers.'],
    ['#teken', 'handtekening', 'Teken', 'Op het stembiljet, per kieskring.'],
    ['#opvolging', 'grafiek', 'Opvolging', 'De oprichting, in alle openheid.'],
    ['#laboratorium', 'kolf', 'Laboratorium', 'Waar de invulling samen groeit.']]
};
