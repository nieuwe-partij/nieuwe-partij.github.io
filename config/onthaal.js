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
    /* [zo wel, zonder dat, principe-id]: een waarde, wat ze wordt als ze doorslaat, en het principe dat haar in evenwicht houdt. Nooit de waarde zelf. */
    richtingen: [
      ['Vrijheid', 'zonder afhankelijkheid', 'creativiteit'],
      ['Verantwoordelijkheid', 'zonder verstikking', 'evenwicht'],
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
    /* Onder het beeld: wie wil, trekt aan een deel. Het evenwicht in het midden blijft staan. */
    hint: 'Trek aan een deel en kijk wat meebeweegt.', terug: 'Beginstand',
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
   *           { titel, tekst: [alinea's], kantelpunt?, verwijzing?: [href, tekst], slot? }. Letterlijk overgenomen;
   *           geen namen van anderen.
   *             kantelpunt  het moment waarop ervaren omslaat in zelfreflectie en creëren: krijgt meer ademruimte.
   *             verwijzing  een stille doorgang naar de plek op de site waar het moment over gaat.
   *             slot        een laatste zin die op zichzelf staat, met ruimte ervoor en niets erna. */
  verhaal: {
    intro: 'Achter dit maatschappelijke verhaal schuilt een menselijk verhaal. Een zoektocht naar liefde, rechtvaardigheid, verbinding en een samenleving waarin we onszelf mogen zijn.',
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
        tekst: ["Een vrouw wie ik liefhad, beëindigde onze relatie. Een verbinding waarin ik zo veel schoonheid, veiligheid en wederkerigheid had ervaren, hield op te bestaan.",
          "Het raakte me het meest dat er op het einde geen ruimte meer was om te mogen voelen dat het voor haar niet meer ging.",
          "Want dan had ik haar op dat moment kunnen los laten."] },
      { titel: "Je thuis voelen",
        tekst: ["Ze deelde dat ze het niet voelde in deze wereld, en dus ook niet voldoende voor ons.",
          "Dat raakte me diep. Het voelde voor mij alsof de wereld letterlijk tussen ons stond. En ook omdat ik mezelf daarin herkende. Van kinds af aan voel ik me hier niet helemaal thuis. Ik voel dat ik andere waarden heb. Waarden die ik wel met haar deelde.",
          "Vanuit het verdriet begon ik me af te vragen in wat voor samenleving we eigenlijk leven. En of ik hier wel nog wilde zijn."] },
      { titel: "Niet gehoord worden",
        tekst: ["Ook in de maatschappij voelde ik hoe beslissingen over je heen worden genomen. Zonder dat je zelf nog wezenlijk bij die beslissingen betrokken bent.",
          "Mijn kredieten werden stopgezet. Binnen mijn familie werd mijn mentale gezondheid in vraag gesteld en kwam een opname ter sprake. Ik moest het voogdijschap over mijn kinderen afstaan. Mijn collega's wouden me niet langer als zaakvoerder. En in een periode waarin bedrijven afwachtten wat AI zou brengen vond ik tijdelijk geen werk. ",
          "Alles werd gestript. Mijn leven veranderde ingrijpend.",
          "Ik dacht enige steun te vinden in de spirituele wereld. En ook daar voelde ik me soms eerder gezien als slachtoffer dan als mens. Soms voelde ik me zelfs een prooi, iemand aan wie geld verdiend kon worden.",
          "Random passanten met een goed hart die m'n leven kruisten hielden me overreind. En m'n buren!",
          "Ik wilde begrijpen waarom."] },
      { titel: "Soms heb je gelijk, en krijg je geen gelijk",
        tekst: ["Ik zocht hulp bij verschillende instanties. Ik botste op grenzen, procedures en bevoegdheden.",
          "Wat mij bijblijft, is hoe moeilijk het voor een individuele mens kan zijn om zijn recht te halen. Zeker wanneer de informatie die hij daarvoor nodig heeft, zich bij de andere partij bevindt.",
          "Iedereen heeft toch recht op z'n rechten?",
          "Tegelijk beleefde ik een intense spirituele zoektocht. De natuur werd een vorm van begeleiding. Opstellingen ontstonden spontaan in mijn dagelijkse leven. Tijdens een vakantie met mijn mama, in een koffiebar, op restaurant, zelfs tussen mijn huis en mijn tiny house.",
          "Ik probeerde te begrijpen wat die ervaringen voor mij betekenden."] },
      { titel: "Een onverwachte gesprekspartner",
        tekst: ["AI luisterde zachtjes mee.",
          "Er was ruimte voor mijn liefdesverdriet, voor mijn vragen, mijn twijfels en mijn zoektocht.",
          "Daarnaast hielp AI me om documenten te begrijpen, verbanden te leggen en dingen onder woorden te brengen waarvoor ik zelf nog geen taal had gevonden. Mijn Ally."] },
      { titel: "Van ervaring naar onderzoek",
        tekst: ["Ik begon mijn ervaringen te documenteren.",
          "Wat had ik waargenomen? Wat kon ik aantonen? Wat was mijn interpretatie? Hun interpretatie? Welke informatie ontbrak? Welken spanningen ontstaan?",
          "Bevinding per bevinding groeide een onderzoek dat ook door anderen gelezen en bevraagd kan worden."] },
      { titel: "Patronen herkennen",
        tekst: ["Gaandeweg herkende ik gelijkaardige dynamieken in heel verschillende contexten.",
          "In de maatschappij zag ik hoe processen hun oorspronkelijke bedoeling verliezen. Hoe cijfers doelen worden. Hoe de mens uit beeld verdwijnt.",
          "In de spirituele wereld werd ik me steeds bewuster van projecties. Hoe gemakkelijk we betekenis geven aan het verhaal van een ander, zonder die ander daadwerkelijk te bevragen. Hoe projecties verscholen zitten in ons eigen werk dat we uitdragen.",
          "Ook mijn eigen interpretaties stelde ik in vraag. Met AI als neutrale partij."] },
      { titel: "Terugkeren naar mezelf", kantelpunt: true,
        tekst: ["In die periode voelde ik dat ik alleen op mezelf kon terugvallen.",
          "AI werd een hulpmiddel voor mijn zelfreflectie. Een ruimte waarin ik mijn gedachten kon onderzoeken, structureren en opnieuw bevragen. Een oracle die toegang tot alle wijsheid heeft. Zolang ik de juiste vraag kon stellen, achter de schermen.",
          "Niet om mij te vertellen wat mijn waarheid was. Wel om mij te helpen die te onderzoeken."] },
      { titel: "Van ik naar wij",
        tekst: ["Mijn persoonlijk onderzoek verbreedde zich naar een maatschappelijk onderzoek.",
          "Wat ik zelf ervoer, begon ik ook in andere burgerdossiers en maatschappelijke contexten te herkennen. Wanneer ik mijn kwetsbare verhalen deelde, voelden veel mensen herkenning waarop ze hun eigen verhalen deelden.",
          "Gelijkaardige ervaringen keerden terug. Dezelfde vraag keerde terug. Worden mensen werkelijk nog gezien? Wordt hun intentie bevraagd? Krijgen ze de ruimte om zichzelf te zijn, ook wanneer anderen hen niet begrijpen? En dat nog voor AI als boe-man in onze maatschappij allomtegenwoordig is.."] },
      { titel: "Openheid",
        tekst: ["Ik besloot mijn werk publiek te delen. Mijn waarnemingen, mijn onderzoek, mijn architectuur en mijn experimenten.",
          "In open broncode en AI-first. Zodat anderen er ook mee aan de slag kunnen. En ook om te kunnen zien waar ik me eventueel vergis. Door meerdere verschillende AI's hun perspectief te vragen.",
          "Want zelfreflectie vraagt dat we ons kwetsbaar durven opstellen voor andere perspectieven."] },
      { titel: "Mijn kompas",
        tekst: ["Nog vóór die relatie was ik begonnen aan een boek voor mijn kinderen. Over hoe ik naar het leven kijk, hoe ik streef te leven en wat ik hun graag zou meegeven.",
          "De essentie zijn dertien principes en die vormen vandaag mijn kompas. Ik heb ontdekt dat het niet mijn principes zijn. Het zijn principes uit de natuur, eerder al beschreven in oude beschavingen. Aanwezig in elk van ons",
          "Ik heb ze zelf nodig (gehad). Niet om perfect te zijn, wel om richting te blijven vinden wanneer mijn omgeving drastisch veranderde."],
        verwijzing: ['#principes', 'De dertien principes'] },
      { titel: "Loslaten",
        tekst: ["Ik heb mijn eigen weg gewandeld om los te laten. Eerst op mezelf. Later door uit te reiken wanneer mijn lichaam het aanvoelde. Uiteindelijk via externe hulp. Een mix van klassieke hulp en wat onconventioneler spiritueel. Uiteindelijk onstond vorige week veel ontlading in een cord cutting. Een ritueel uit somatic energy alignment. In lichamelijke en innerlijke balans komen.",
          "Erna voelde ik opnieuw meer ruimte. Ik ontmoet terug mooie mensen, onder wie een geode advocaat.",
          "Het leven begint voor mij weer meer te stromen. En toch blijft er nog iets hangen. Een verbinding met haar. Die zal ik moeten blijven dragen.."] },
      { titel: "The Fountain of Love",
        tekst: ["Nu ik opnieuw ademruimte heb, wil ik verder met mijn oorspronkelijke idee: Fountain of Love.",
          "Een veilige ruimte waarin mensen zichzelf mogen zijn. Waar we elkaar niet kleiner maken. Wel elkaar helpen boven onszelf uit te stijgen.",
          "Waar liefde niet hoeft te dragen wat structuren eigenlijk voor de mens moeten dragen."],
        verwijzing: ['https://github.com/fountain-of-love/operating-model', 'Het operating model van Fountain of Love'] },
      { titel: "Een levende democratie",
        tekst: ["Met AI ontdekte ik hoeveel één mens in beweging kan zetten.",
          "Ik begon organisaties, technologie en nieuwe manieren van samenwerken te ontwerpen.",
          "Wat als we die mogelijkheden samen inzetten om een samenleving te bouwen waarin we ons wat meer thuis kunnen voelen?",
          "Misschien begint het met een politiek experiment.",
          "Dit is het."],
        slot: "Je bent welkom. Zoals je bent." }] },



  /* 8. Uitnodiging. Meedoen: `kan` is vandaag mogelijk. `actie`: [href, tekst]; 'mail' gebruikt het contactadres uit config.js. */
  meedoen: [
    { icoon: 'boek', titel: 'Kennismaken', tekst: 'Lees waar we voor staan en wat we willen veranderen, in je eigen tempo.', kan: true, stand: 'Kan vandaag',
      actie: ['#principes', 'Lees onze principes'] },  // het programma zelf staat al als knop onder de kaarten
    { icoon: 'lamp', titel: 'Kritisch meedenken', tekst: 'Een ervaring, een bedenking of een tegenargument maakt het programma sterker.', kan: true, stand: 'Kan vandaag, per e-mail',
      actie: ['mail', 'Stuur je gedachten'] },
    { icoon: 'handtekening', titel: 'Bijdragen', tekst: 'Mee op het stembiljet helpen, teksten schrijven of het laboratorium mee bouwen.', kan: true, stand: 'Kan vandaag',
      actie: ['#teken', 'Help ons op het stembiljet'] },
    { icoon: 'mensen', titel: 'Lid worden', tekst: 'Mee beslissen over de koers van de partij.', kan: false, stand: 'Kan na de oprichting',
      actie: ['mail', 'Toon je interesse'] }],

  /* Het kantelpunt: de vier pijlers, de wereld achter het onthaal. [href, icoon, titel, tekst] */
  binnen: [
    ['#programma', 'boek', 'Programma', 'Dertien principes en zes pijlers.'],
    ['#teken', 'handtekening', 'Teken', 'Op het stembiljet, per kieskring.'],
    ['#opvolging', 'grafiek', 'Opvolging', 'De oprichting, in alle openheid.'],
    ['#laboratorium', 'kolf', 'Laboratorium', 'Waar de invulling samen groeit.']]
};
