/*
 * De dertien pijlers van een samenleving: de laag boven de dertien principes.
 * Elk principe valt onder precies één pijler (`principes`, ids uit config/principes.js); een pijler mag (nog) leeg zijn.
 * Elke pijler krijgt een eigen pagina (#pijler-<id>) met een menselijk verhaal en een kernvoorstel.
 *   verhaal   null = nog aan te leveren. Verzin er geen: een verhaal komt van een echt mens.
 *   voorstel  id van een bestaand ontwerpvoorstel in config/programma.js, of null.
 *   kern      het kernvoorstel in één of twee zinnen (gaat voor `voorstel`), voor het keuzevak.
 *   voorstellen, verdieping  de eigen voorstellen en een verdieping onder een uitklapper, voor de eigen pagina.
 *   verhaalVolgt  een eigen plaatshouder zolang het verhaal ontbreekt.
 * De namen zijn telkens een tweeslag "X en Y". De ids volgen de Nederlandse naam, zoals elders op de site.
 */
const SAMENLEVING = [
  { id: 'milieu-en-ecologie', naam: 'Milieu en ecologie', icoon: 'boom', principes: ['evenwicht'], verhaal: null, voorstel: null },
  { id: 'grondwet-en-soevereiniteit', naam: 'Grondwet en soevereiniteit', icoon: 'schild', principes: ['vrijheid', 'eenheid'], verhaal: null, voorstel: 'open-burgerberaad' },
  { id: 'geloof-en-waarden', naam: 'Geloof en waarden', icoon: 'ster', principes: ['integriteit'], verhaal: null, voorstel: null },
  { id: 'recht-en-justitie', naam: 'Recht en justitie', icoon: 'hamer', principes: ['rechtvaardigheid'], verhaal: null, voorstel: null,
    verhaalVolgt: 'Verhaal volgt: een echt voorval waarvan mensen zeggen: dat klopt toch niet.',
    kern: 'De dertien principes als fundament in de Grondwet: een regel die ze schendt, wijkt. En een digitaal bergloon: wie een digitaal lek opspoort, verantwoord meldt en helpt dichten, krijgt een vergoeding, zoals een berger op zee.',
    voorstellen: [
      { titel: 'De principes als fundament',
        tekst: ['De dertien principes worden basiswetgeving in de Grondwet. De rest van het recht bouwt erop voort.',
          'Schendt een latere regel dat fundament, dan geldt het fundament, niet de regel.'],
        vandaag: 'Een grondwetsartikel verandert via artikel 195: het parlement verklaart welke artikels herzien mogen worden, de Kamers worden ontbonden, en de nieuwe Kamers beslissen met twee derde van de stemmen. Het Grondwettelijk Hof toetst wetten aan onder meer de grondrechten van titel II. Wie een belang heeft, kan een strijdige wet binnen zes maanden na de bekendmaking laten vernietigen. Staan de principes in titel II, dan toetst het Hof ook daaraan.',
        bronnen: ['grondwet', 'bijzondere-wet-gh'] },
      { titel: 'Digitaal bergloon',
        tekst: ['Wie een schip of lading in nood met succes redt, heeft van oudsher recht op bergloon. Dat principe staat vandaag nog in het Belgisch Scheepvaartwetboek.',
          'We vertalen het naar de digitale economie. Ethische hackers en cybersecurity-experten die een kwetsbaarheid opsporen, verantwoord melden en een oplossing aanreiken, krijgen een wettelijk verankerde vergoeding.',
          'Zo halen we expertise van buiten binnen en versterken we de weerbaarheid van ondernemingen, overheidsdiensten en kritieke infrastructuur.',
          'Mogelijk kan dit zonder nieuwe wet, door bestaande rechtsprincipes functioneel toe te passen. Een prejudiciële vraag aan het Grondwettelijk Hof kan die weg openen. Alleen een rechter stelt zo\'n vraag, in een zaak die voor hem loopt.'],
        vandaag: 'Sinds 15 februari 2023 beschermt de wet wie te goeder trouw een kwetsbaarheid meldt, onder strikte voorwaarden: snel melden, niet verder gaan dan nodig, niets openbaar maken zonder toestemming. Een vergoeding regelt ze niet.',
        bronnen: ['scheepvaartwetboek', 'wet-melders-2022', 'nis2-wet', 'bijzondere-wet-gh'] }],
    verdieping: { titel: 'Breder: één kader voor wie redt',
      tekst: ['We willen onderzoeken of bestaande rechtsprincipes over redding, bescherming, preventie en vergoeding samen één samenhangend kader kunnen vormen. Ze bestaan al, verspreid over verschillende rechtsdomeinen.'],
      lijst: [['Maritiem recht', 'Bergloon voor wie een schip of lading met succes redt.'],
        ['Burgerlijk recht', 'Zaakwaarneming: wie andermans zaak behartigt, krijgt kosten en verliezen vergoed, geen loon. En aansprakelijkheid.'],
        ['Economisch recht', 'Vergoeding voor geleverde prestaties.'],
        ['Cybersecurityrecht', 'Bescherming voor wie een kwetsbaarheid verantwoord meldt, en bug bounty.'],
        ['Europees recht', 'Cyberbeveiliging (NIS2) en de weerbaarheid van kritieke entiteiten.']],
      slot: 'Het doel is een kanteling: van regels gebruiken voor eigen voordeel, naar gaten in de regels melden en dichten. Daar ligt het grotere persoonlijke belang.',
      bronnen: ['bw-boek5', 'richtlijn-nis2', 'richtlijn-cer'] } },
  { id: 'onderwijs-en-kennis', naam: 'Onderwijs en kennis', icoon: 'muts', principes: ['wijsheid'], verhaal: null, voorstel: null },
  { id: 'cultuur-en-media', naam: 'Cultuur en media', icoon: 'noot', principes: ['verbinding'], verhaal: null, voorstel: null },
  { id: 'arbeid-en-beroepsbevolking', naam: 'Arbeid en beroepsbevolking', icoon: 'hand', principes: ['verantwoordelijkheid'], verhaal: null, voorstel: null },
  { id: 'informatie-en-communicatie', naam: 'Informatie en communicatie', icoon: 'ballon', principes: ['waarheid', 'transparantie'], verhaal: null, voorstel: 'publieke-kennisbibliotheek' },
  { id: 'energie-en-grondstoffen', naam: 'Energie en grondstoffen', icoon: 'bliksem', principes: [], verhaal: null, voorstel: null },
  { id: 'infrastructuur-en-productie', naam: 'Infrastructuur en productie', icoon: 'tandwiel', principes: [], verhaal: null, voorstel: null },
  { id: 'economie-en-ruil', naam: 'Economie en ruil', icoon: 'vectoren', principes: ['creativiteit'], verhaal: null, voorstel: 'traceerbaar-budget' },
  { id: 'gezondheidszorg-en-welzijn', naam: 'Gezondheidszorg en welzijn', icoon: 'hartslag', principes: ['zorg'], verhaal: null, voorstel: null },
  { id: 'technologie-en-digitale-infrastructuur', naam: 'Technologie en digitale infrastructuur', icoon: 'chip', principes: ['samenwerking'], verhaal: null, voorstel: 'eenmalige-gegevens' }
];
