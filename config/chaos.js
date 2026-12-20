/*
 * AI-visie en het ecosysteem chaOS: inhoud van de portaalpagina (#ai-visie) en de vijf onepagers (#ai-<id>).
 * Dit is de canonieke definitie van de vijf systemen; config/systemen.js leidt er de korte vorm van af.
 * Alleen inhoud; weergave in js/ai/chaos.js.
 */

/* Maturiteit van een bouwsteen, van laag naar hoog. Staat los van beschikbaarheid (publiek of niet). */
const CHAOS_MATURITEIT = {
  gedachtegoed: 'Gedachtegoed',
  concept: 'Conceptueel model',
  architectuur: 'Architectuur',
  specificatie: 'Technische specificatie',
  draft: 'Draft',
  bouwsteen: 'Geïmplementeerde bouwsteen',
  prototype: 'Prototype',
  'geteste-capability': 'Geteste capability',
  geintegreerd: 'Geïntegreerd systeem',
  productie: 'Productie'
};

/*
 * Waar elk systeem vandaag staat: hooguit drie bouwstenen per systeem, de sterkste eerst.
 * Regels: claim alleen wat een concrete basis heeft. 'geteste-capability' alleen als we de tests zelf
 * lieten slagen. `url` = publiek beschikbaar. Interne merk- of klantnamen, paden en servers blijven weg.
 */
const CHAOS_INVENTARIS_DATUM = '2026-12-20';
const CHAOS_INVENTARIS = [
  { systeem: 'fountain-of-love', naam: 'Dertien principes en soevereiniteitskompas', maturiteit: 'gedachtegoed', url: '#principes',
    wat: 'Het ethisch kompas achter onze statuten, met vijf dimensies van soevereiniteit.' },
  { systeem: 'fountain-of-love', naam: 'Operating model, statutenmodel en governance-architectuur', maturiteit: 'draft', url: 'https://github.com/fountain-of-love/operating-model',
    wat: 'Doel en werkingsprincipes, juridisch getoetste statuten in dertien artikels, en een governance met mandaten, toetsing en een noodrem.' },
  { systeem: 'lantern-library', naam: 'Domeinbibliotheken', maturiteit: 'prototype', url: 'https://github.com/fountain-of-love',
    wat: 'Repositories die open kennis delen per domein, zoals wiskunde, edelstenen en waargenomen universele wetten.' },
  { systeem: 'lantern-library', naam: 'Polyphony: semantische vertaling tussen kennisdomeinen', maturiteit: 'architectuur',
    wat: 'Hoe begrippen uit verschillende domeinen elkaar kunnen verstaan, zonder dat één domein de betekenis oplegt.', beperking: 'Nog niet publiek.' },
  { systeem: 'lantern-library', naam: 'Methode voor herleidbare kennis', maturiteit: 'specificatie', url: 'https://github.com/concordia-field/knowledge-engineering-chaOS',
    wat: 'Bronnen, aannames en begrippen zo vastleggen dat elke bevinding te herleiden is.' },
  { systeem: 'trust-spine', naam: 'chaOS-seed', maturiteit: 'geteste-capability', url: 'https://github.com/fountain-of-love/chaOS-seed',
    wat: 'Registreert elke interactie als gebeurtenis en houdt de historiek bij.', beperking: 'Alle tests geslaagd; een lokaal hulpmiddel voor één gebruiker.' },
  { systeem: 'trust-spine', naam: 'Governance-architectuur met contracten, gates, bewijsvoering en observability', maturiteit: 'prototype',
    wat: 'Een stap gaat pas verder als bron, toestemming en goedkeuring kloppen; elke goedkeuring laat bewijs na, en de werking blijft waarneembaar.', beperking: 'Deels prototype, deels specificatie; nog niet publiek.' },
  { systeem: 'bee-hive', naam: 'Signaalgestuurde zelforganisatie', maturiteit: 'prototype',
    wat: 'Teams en agents stemmen af via signalen, een teambord en een capaciteitenmatrix, niet via een centraal systeem.', beperking: 'Nog niet publiek.' },
  { systeem: 'bee-hive', naam: 'Samenwerking in het operating model', maturiteit: 'draft', url: 'https://github.com/fountain-of-love/operating-model/blob/main/FOUNDATION_draft.md',
    wat: 'Een netwerk van zelfstandige entiteiten, open werkgroepen op gelijke voet, elkaar aanspreken zonder hiërarchie, en samenwerkingen met vastgelegde rollen.' },
  { systeem: 'bee-hive', naam: 'Collective Organisation Laboratory', maturiteit: 'concept', url: '#experiment-collectief',
    wat: 'Een laboratorium voor nieuwe vormen van samenwerking. Het experiment collectieve intelligentie op deze site is een eerste demonstratie van de vijf systemen samen.' },
  { systeem: 'vioras', naam: 'chaOS-runtime', maturiteit: 'prototype',
    wat: 'YAML-gedreven operationalisatie: werkstromen bouwen in de Workflow Builder, plannen, orchestreren en uitvoeren.', beperking: 'Nog niet publiek.' },
  { systeem: 'vioras', naam: 'Eigen werkstromen, met een volledig spoor', maturiteit: 'prototype', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7532097590159675392/',
    wat: 'Iedereen legt zijn eigen werkstromen vast. Alles wordt lokaal bijgehouden, zodat je kunt nagaan wat er gebeurde. Wie vertrouwen opbouwt, kan stappen automatiseren, met menselijk toezicht.', beperking: 'Getoond in een demo; nog niet beschikbaar.' },
  { systeem: 'vioras', naam: 'Beleidslab in ons labo', maturiteit: 'prototype', url: 'lab/#beleidslab',
    wat: 'Een kleine, publieke manifestatie: stappen die pas verder gaan na menselijke goedkeuring.', beperking: 'Fictieve gegevens, gesimuleerde AI.' }
];

/* Links die het portaal gebruikt; bronnen per systeem staan in CHAOS_INVENTARIS. */
const CHAOS_LINKS = {
  blueprint: { titel: 'The Living Fibonacci Blueprint', url: 'https://github.com/fountain-of-love/fibonacci-blueprint' },
  avg: { titel: 'Algemene verordening gegevensbescherming (AVG/GDPR)', url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32016R0679' },
  aiAct: { titel: 'Europese AI-verordening (AI Act)', url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32024R1689' },
  idepot: { titel: 'i-DEPOT (Benelux-Bureau voor de Intellectuele Eigendom)', url: 'https://www.boip.int/nl/ie-professionals/nieuws/ruim-25-jaar-i-depot-in-praktijk-zo-werkt-het' },
  licentie: { titel: 'Fountain of Love-licentie', url: 'https://github.com/nieuwe-partij/nieuwe-partij.github.io/blob/main/LICENSE.md' },
  dossier: { titel: 'Lopend burgeronderzoek naar informatieasymmetrie (concordia-field)', url: 'https://github.com/concordia-field/KBC-systemisch-falen' }
};

const CHAOS = {
  hero: {
    titel: 'Menselijke en artificiële intelligentie in harmonie.',
    vraag: 'Hoe kunnen we als samenleving intelligenter worden zonder onze menselijke autonomie te verliezen?',
    intro: 'AI is geen doel op zich. Het is een vermogen dat mensen helpt kennis te begrijpen, samen te werken, mogelijkheden te ontdekken en beslissingen beter te onderbouwen. Wij willen een samenleving waarin menselijke en artificiële intelligentie elkaar versterken, zonder dat iemand zijn vrijheid, eigenheid of verantwoordelijkheid verliest.',
    grens: 'AI wordt nooit een centrale autoriteit die bepaalt wat waar is, wat mensen nodig hebben of welke beslissingen een samenleving neemt.'
  },

  /* Wat we op ons af zien komen. Bewust in de voorwaardelijke wijs: mogelijkheden, geen voorspellingen. */
  pijnen: {
    intro: 'AI zal veel goeds brengen. Ze zal ook schuren, en dat zeggen we liever nu dan achteraf. Drie bewegingen zien we op ons afkomen.',
    items: [
      { id: 'werk', titel: 'Werk en inkomen', icoon: 'anker',
        keten: ['AI neemt werk over', 'inkomen valt weg', 'leningen raken onbetaalbaar', 'een crisis dreigt'],
        tekst: 'Wanneer AI veel werk overneemt, valt voor velen het inkomen weg waarmee ze hun lening afbetalen. Gebeurt dat bij veel mensen tegelijk, dan komen huizen massaal te koop en dreigt een crisis die iedereen raakt.',
        gevolg: 'Solidariteit wordt dan geen gunst meer. Ze wordt een noodzaak.', link: ['Artikel 8 van onze statuten: middelen en zorg', '#artikel-8'] },
      { id: 'eigenheid', titel: 'Eigenheid en veerkracht', icoon: 'veer',
        keten: ['werk is makkelijk te kopiëren', 'voortdurend schakelen', 'veerkracht raakt op', 'eigenheid verdort'],
        tekst: 'AI maakt het eenvoudig om elkaars werk over te nemen. Mensen moeten zich telkens opnieuw aanpassen. Wie daar de veerkracht niet voor heeft, raakt opgebrand. Wie zijn creativiteit nergens meer kwijt kan, verliest een stuk van wie hij is.',
        gevolg: 'Mensen hebben een eigen ritme nodig, met tijd voor reflectie en herstel.', link: ['Artikel 9 van onze statuten: activiteiten, ritme en feedback', '#artikel-9'] },
      { id: 'standaard', titel: 'De lat ligt hoger', icoon: 'weegschaal',
        keten: ['AI verhoogt de standaard', 'het minimum stijgt', 'wat volstond, volstaat niet meer', 'wie geen plek vindt, valt uit'],
        tekst: 'AI legt standaarden op: een minimum dat plots voor iedereen haalbaar wordt. Wat vroeger volstond, volstaat niet meer, bij mensen, bij organisaties en ook in de politiek.',
        gevolg: 'Wanneer AI de standaard verhoogt, ontstaat ruimte om menselijke meerwaarde anders te waarderen: in creativiteit, vakmanschap, oordeelsvermogen, zorg en verbinding.', link: ['Artikel 11 van onze statuten: een lerende cultuur', '#artikel-11'] }
    ],
    slot: 'Daarom moeten we als samenleving voor elkaar zorgen en ons hierop voorbereiden. Niet door AI tegen te houden, wel door haar in te bedden in een geheel dat mensen beschermt en versterkt. Zo zien wij dat geheel.'
  },

  /* De drie centrale spanningen: krachten die elkaar kunnen versterken binnen duidelijke grenzen. */
  spanningen: [
    ['Intelligentie', 'Soevereiniteit', 'Slimmere systemen, zonder dat mensen hun zeggenschap uit handen geven.'],
    ['Kennis', 'Autonomie', 'Collectieve kennis groeit, terwijl ieder individueel autonoom blijft denken.'],
    ['Mogelijkheden', 'Verantwoordelijkheid', 'Wat technologisch mogelijk is, toetsen we aan onze maatschappelijke verantwoordelijkheid voor wie het raakt.']
  ],

  chaos: {
    intro: 'chaOS is het gemeenschappelijke kader waarin vijf zelfstandige systemen samenwerken. Het zijn geen vijf stappen na elkaar. Het zijn vijf gelijkwaardige entiteiten, elk met een eigen verantwoordelijkheid, die elkaar aanvullen en controleren.',
    naam: 'De naam komt van chaos: de ruimte waaruit patronen ontstaan. OS maakt er een fundament van, zoals een besturingssysteem.',
    functies: 'Binnen elk systeem keren dezelfde vijf functies terug: begrijpen, ontwerpen, afstemmen, plannen en uitvoeren. Ze horen niet elk bij één systeem; elk systeem gebruikt ze op zijn eigen manier.'
  },

  /*
   * Vijf systemen, één canonieke definitie per systeem. `kern` is de primaire verantwoordelijkheid;
   * `werkwoord` vat ze samen (de Library ontsluit, de Spine registreert, ...). Systemen mogen elkaars
   * capaciteiten gebruiken, en nemen elkaars primaire verantwoordelijkheid niet over.
   * `verantwoordelijk`: wat primair bij dit systeem hoort. `inventaris`: zie CHAOS_INVENTARIS.
   */
  systemen: [
    { id: 'fountain-of-love', naam: 'Fountain of Love', rol: 'Intentie', kern: 'Integriteit van intentie', werkwoord: 'geeft richting', concept: 'Intentie en waarden', icoon: 'kompas', kleur: '#e07a4a',
      vannaar: ['formele naleving', 'integriteit van doel', 'Waarden geven richting aan hoe organisaties en technologie ontwikkeld en geëvalueerd worden, niet alleen aan wat mag.'],
      zin: 'Zodat waarden nooit onderhandelbaar worden.',
      naamHerkomst: 'Liefde in de brede zin: passie voor je werk, vriendschap, zorg voor wie je omringt. En een fontein: wat ze geeft, keert terug en wordt opnieuw gegeven. Hoe meer je geeft, hoe meer je terugkrijgt. Datzelfde principe staat in onze licentie: waarde stroomt naar buiten om iedereen te voeden, en wat overblijft vloeit terug naar de bron.',
      vraag: 'Hoe blijven we trouw aan onze intentie wanneer omstandigheden, mogelijkheden en belangen veranderen?',
      waarom: 'Elke organisatie begint met een goede bedoeling. Onder druk van tijd, geld of macht schuift die bedoeling ongemerkt op. Fountain of Love houdt de oorspronkelijke intentie zichtbaar en toetsbaar: menselijke waardigheid, autonomie en zorg voor het geheel.',
      identiteit: 'Het ethische en organisatorische veld waarin intentie en waarden verankerd worden. Fountain of Love geeft richting aan de werking, zonder zelf de operationele verantwoordelijkheden op te nemen. Ze vertrekt van een beeld op vier schalen: jij voelt je thuis als jezelf, ik word gezien zonder oordeel, wij voelen ons vrij in verbinding, en wij allen dragen samen veiligheid.',
      spanning: ['Continuïteit', 'Verandering', 'De waarden blijven continu staan; wie het mandaat heeft, kiest de richting in een veranderende maatschappelijke context.'],
      verantwoordelijk: [
        ['Dertien principes', 'Het ethisch kompas.'],
        ['Statuten', 'De afspraken die we onszelf opleggen.'],
        ['Operating model', 'Waarom we bestaan, waar we naartoe willen en hoe we werken.'],
        ['Governance en mandaten', 'Wie wat mag beslissen, en binnen welke grenzen.'],
        ['Licentie', 'Wat anderen met ons werk mogen, en wat niet.'],
        ['Zelfreflectie', 'Herijking bij afwijking, met een noodrem als laatste middel.']
      ],
      voorbeeld: { titel: 'Sneller, en nog steeds juist?', tekst: 'Een innovatie kan administratieve processen sterk versnellen, en dreigt tegelijk de autonomie van burgers te beperken: wie niet digitaal mee kan, valt uit de boot. Fountain of Love stelt de vraag die anders blijft liggen: dient dit middel nog de oorspronkelijke intentie? Ze legt de afweging bloot en geeft ze terug aan wie beslist.' },
      grenzen: [
        'Ze bewaakt het ethische fundament, niet de politieke prioriteiten. Een nieuw bestuur kiest vanuit zijn democratisch mandaat zijn eigen richting.',
        'Richting geven is geen operationele autoriteit. Fountain of Love adviseert, toetst en maakt zichtbaar; ze beslist niet in de plaats van mensen.',
        'Haar eigen werking valt onder dezelfde toetsing: geen orgaan controleert zichzelf.',
        'Haar licentie verbiedt dat haar werk gebruikt wordt om macht te verwerven.'
      ],
      relaties: {
        'lantern-library': 'Haar principes, statuten en modellen zijn kennis; de bibliotheek maakt ze toegankelijk en houdt hun versies bij.',
        'trust-spine': 'Of beslissingen trouw bleven aan de waarden, kan je nagaan in de historiek van de spine.',
        'bee-hive': 'Geeft samenwerking een gedeelde richting, zonder ze voor te schrijven.',
        'vioras': 'Vioras operationaliseert binnen de intentie en waarden die hier verankerd zijn.'
      },
      verwant: [['Onze dertien principes', '#principes'], ['Het soevereiniteitskompas in onze statuten', '#statuten'], ['Een mandaat als brug', '#st-mandaat']] },

    { id: 'lantern-library', naam: 'The Lantern Library', rol: 'Kennis', kern: 'Neutraliteit en continuïteit van kennis', werkwoord: 'ontsluit', concept: 'Kennis en betekenis', icoon: 'lantaarn', kleur: '#c9952b',
      vannaar: ['informatie verstrekken', 'zelfstandig inzicht', 'Kennis, definities, protocollen en hun versies worden toegankelijk en toetsbaar, en wat we leerden blijft bewaard, zodat ieder zelf kan nadenken.'],
      zin: 'Waar niemand de waarheid bezit of manipuleert.',
      vraag: 'Wat als iedereen toegang heeft tot dezelfde kennis, en niemand ze voor zich alleen kan houden?',
      waarom: 'Kennis is macht. Wie de regels kent, heeft een voorsprong. Vandaag zit kennis verspreid: in wetteksten die weinigen lezen, achter betaalmuren, of in hoofden die vertrekken. The Lantern Library maakt kennis toegankelijk, verbindt perspectieven en helpt nieuwe kennis ontwikkelen. Door informatieasymmetrie te verkleinen, vergroten we het vermogen van mensen om zelfstandig te begrijpen, te handelen en beslissingen te betwisten.',
      identiteit: 'De levende bibliotheek van het ecosysteem: de kennis, betekenis, relaties, context en protocollen waarop de andere systemen steunen. Ze maakt die kennis toegankelijk, toetsbaar, herbruikbaar en evolueerbaar. Ze voert zelf niets uit: een protocol beschrijft hoe iets kan of hoort te werken; Vioras gebruikt het om de werking te operationaliseren. Neutraliteit is een ontwerpintentie, geen garantie; daarom heeft de bibliotheek controlemechanismen nodig.',
      soorten: [
        ['Definitie', 'Wat een begrip betekent, en in welke context.'],
        ['Bron', 'Waar iets vandaan komt, met datum.'],
        ['Protocol', 'Hoe iets hoort te werken, met zijn versie.'],
        ['Werkstroomdefinitie', 'Kennis over een mogelijke werking, nog geen uitvoering.'],
        ['Onderzoeksresultaat', 'Wat werd vastgesteld, met de methode erbij.'],
        ['Les', 'Wat we leerden, met een spoor terug.']
      ],
      spanning: ['Vrijheid', 'Betrouwbaarheid', 'Kennis ontwikkelt zich vrij: iedereen mag bijdragen en herzien. Ze blijft betrouwbaar: elke bewering is herleidbaar tot haar bron en haar versie.'],
      verantwoordelijk: [
        ['Concepten en definities', 'Een gedeelde taal.'],
        ['Bronnen en kennis', 'Wetgeving, onderzoek en domeinmodellen.'],
        ['Protocollen en werkstroomdefinities', 'Hoe iets hoort te werken, en welke versie wanneer gold.'],
        ['Toegangsregels en protocollen', 'Welke regels bepalen wie wat mag zien of doen.'],
        ['Rollenmodellen en operationele context', 'De definitie van wie wat doet, niet de registratie van wat iemand deed.'],
        ['Architecturale specificaties', 'Hoe de systemen gebouwd worden.'],
        ['Lessen en inzichten', 'Feedback als inhoudelijke bijdrage, zodat wijsheid niet verdwijnt.']
      ],
      voorbeeld: { titel: 'Welke regels golden voor mij?', tekst: 'Een burger wil weten waarom een beslissing over hem zo uitviel. De bibliotheek toont de wet, het protocol en de criteria in de versie die toen gold, met de onderzoeken en argumenten erachter. AI helpt verkennen en samenvatten, en toont waar bronnen elkaar tegenspreken. Ze legt geen waarheid op: de burger vormt zelf een oordeel.' },
      grenzen: [
        'Een samenvatting van AI verwijst altijd naar de oorspronkelijke bron en versie.',
        'De bibliotheek voert niets uit en registreert geen gebeurtenissen; ze beschrijft.',
        'Kennis over mensen valt onder privacy, toegangsrechten en bewaartermijnen.'
      ],
      relaties: {
        'fountain-of-love': 'Volgt de ethische ondergrens: welke kennis we delen, en hoe zorgvuldig.',
        'trust-spine': 'De spine registreert wat gebeurde, en verwijst naar de protocolversie uit de bibliotheek die toen gold.',
        'bee-hive': 'Wat uit samenwerking ontstaat aan kennis, kan hier bijdragen.',
        'vioras': 'Levert de protocollen, werkstroomdefinities en context die Vioras operationaliseert.'
      },
      verwant: [['De zeven registers van collectieve intelligentie', '#collectieve-intelligentie'], ['Bronnen bij onze cijfers over publiek geld', '#experiment-geldstromen']] },

    { id: 'trust-spine', naam: 'The Trust Spine', rol: 'Vertrouwen', kern: 'Transparantie van besluitvorming en continuïteit van historiek', werkwoord: 'registreert', concept: 'Vertrouwen en historiek', icoon: 'oog', kleur: '#2D85C3',
      vannaar: ['verantwoording op aanvraag', 'standaard inzicht', 'Wie er recht op heeft, ziet zijn gegevens, de gebeurtenissen en de beslissingen, met ruimte voor correctie, bezwaar en onafhankelijke toetsing. Een aparte inzageaanvraag is niet langer de gewone weg.'],
      zin: 'Zodat vertrouwen steunt op inzicht, niet op belofte.',
      vraag: 'Wat als je kan nagaan wat er werkelijk gebeurde, zonder het te moeten vragen aan wie het deed?',
      waarom: 'Vertrouwen in instellingen kalft af, terecht of niet. Wie de registers beheert, kan ze ook aanpassen, en de burger moet bewijzen wat er misliep. The Trust Spine maakt controleerbaar wat er gebeurde, voor wie er recht op heeft.',
      identiteit: 'De vertrouwensarchitectuur van het ecosysteem: ze maakt besluitvorming transparant en controleerbaar. Historiek is daarvoor haar vermogen: hier worden relevante gebeurtenissen, handelingen, beslissingen en wijzigingen geregistreerd en controleerbaar gemaakt, met hun herkomst en bewijs. Git, blockchain en verwante bewijsstructuren zijn mogelijke technische vormen, waar hun eigenschappen passen; ze zijn niet de definitie.',
      spanning: ['Transparantie', 'Privacy', 'Openheid over hoe macht werkt, bescherming van de menselijke waardigheid van wie er geen heeft. Transparant betekent niet dat alles voor iedereen zichtbaar is.'],
      bescherming: [
        ['Het concept van de Trust Spine is vastgelegd met een '], ['i-DEPOT', 'idepot'],
        [' bij het Benelux-Bureau voor de Intellectuele Eigendom. Dat bewijst dat het concept op een bepaalde datum bestond; een eigendomsrecht creëert het niet. Het gemeenschappelijke karakter waarborgen we met '], ['onze licentie', 'licentie'],
        [', ook tegenover instellingen die al met blockchain werken, zoals KBC. '], ['Waarom dat nodig is', 'dossier'], ['.']
      ],
      onderscheid: [
        ['Traceerbaar', 'We kunnen nagaan hoe het gebeurde.'],
        ['Rechtmatig', 'Het gebeurde volgens de wet.'],
        ['Rechtvaardig', 'Het is ook eerlijk voor wie het raakt.']
      ],
      verantwoordelijk: [
        ['Gebeurtenissen en historiek', 'Wat er gebeurde, en wanneer.'],
        ['Herkomst en bewijs', 'Waar het vandaan komt, en wat het ondersteunt.'],
        ['Beslissingssporen en goedkeuringen', 'Wie besliste of goedkeurde, met welke bevoegdheid.'],
        ['Vastgelegde afspraken en wijzigingen', 'Wat afgesproken werd, en wat later veranderde.'],
        ['Toegekende rechten', 'Welke rechten werden toegekend, gewijzigd en uitgeoefend, en wie keek.'],
        ['Onafhankelijke verificatie', 'Nagaan zonder toestemming van wie gecontroleerd wordt.']
      ],
      voorbeeld: { titel: 'Je verhuist, één keer', tekst: 'Iemand verhuist. Die gebeurtenis wordt één keer geregistreerd. De gemeente, de school en het ziekenfonds die het mogen weten, zien het; anderen niet. De burger hoeft zijn adres niet tien keer door te geven, en ziet standaard welke instantie zijn gegevens raadpleegde.' },
      grenzen: [
        'De bewijsstructuur is niet de inhoud: persoonsgegevens en vertrouwelijke documenten staan er niet zelf in. Zo blijven correctie, verwijdering en bewaartermijnen mogelijk.',
        'De spine registreert en toont; ze oordeelt niet. Het oordeel blijft bij mensen en bij de rechter.',
        'Transparantie hangt niet af van de goodwill van wie gecontroleerd wordt.'
      ],
      relaties: {
        'fountain-of-love': 'Maakt nagaanbaar of beslissingen trouw bleven aan de waarden.',
        'lantern-library': 'Elke gebeurtenis verwijst naar de protocolversie die toen gold; die versie staat in de bibliotheek.',
        'bee-hive': 'Afspraken die uit samenwerking voortkomen, worden hier controleerbaar.',
        'vioras': 'Wat Vioras uitvoert, wordt hier geregistreerd; Vioras zelf is niet de eigenaar van die historiek.'
      },
      verwant: [['Hoe wij onze eigen oprichting opvolgen', '#observatorium'], ['Programmapunt Verantwoord publiek geld', '#punt-publiek-geld'], ['Programmapunt Eerlijke besluitvorming', '#punt-eerlijke-besluitvorming']] },

    { id: 'bee-hive', naam: 'Bee Hive', rol: 'Samenwerking', kern: 'Soevereine samenwerking', werkwoord: 'verbindt', concept: 'Samenwerking', icoon: 'honingraat', kleur: '#3c8a6e',
      vannaar: ['taakuitvoering', 'soevereine samenwerking', 'Mensen, organisaties en AI-agents werken samen vanuit uitgesproken intenties, capaciteiten en afspraken, zonder dat iemand zijn eigenheid verliest.'],
      zin: 'Waar mensen handelen zonder zichzelf te verliezen.',
      vraag: 'Wat als mensen hun capaciteiten kunnen verbinden zonder hun eigenheid of autonomie te verliezen?',
      waarom: 'Grote vraagstukken vragen veel handen. Samenwerking glijdt vaak af naar hiërarchie, of vervalt in versnippering. Bee Hive zoekt de vorm daartussen: zelfstandige mensen die zich vrij verbinden rond een gedeelde intentie.',
      identiteit: 'Het levende samenwerkingsnetwerk van autonome entiteiten. Elke cel is zelfstandig: een mens, een organisatie of een AI-agent. Zelfstandig is niet gelijk: rechten, soevereiniteit en verantwoordelijkheid blijven bij mensen en hun organisaties. Bee Hive maakt zichtbaar wie kan bijdragen en hoe capaciteiten verbonden kunnen worden. Verbindingen ontstaan rond een gedeelde intentie, en lossen weer op wanneer die bereikt is.',
      spanning: ['Autonomie', 'Samenhang', 'Individuele autonomie in collectieve samenhang: samen sterker, zonder dat iemand een radertje wordt in andermans machine.'],
      verantwoordelijk: [
        ['Identiteiten', 'Wie is wie, als zelfstandige entiteit.'],
        ['Capaciteiten', 'Wie kan wat, en wil dat inbrengen?'],
        ['Relaties en gedeelde intenties', 'Waar bedoelingen elkaar raken.'],
        ['Samenwerkingsvelden en teams', 'Waar mensen samen aan werken.'],
        ['Mens en AI-agent', 'Naast elkaar, elk met een eigen rol; een agent draagt niet dezelfde rechten of verantwoordelijkheid als een mens.'],
        ['Afstemming', 'Hoe bijdragen op elkaar aansluiten.']
      ],
      voorbeeld: { titel: 'Minder papierwerk in de klas', tekst: 'Burgers, leerkrachten, beleidsmakers, onderzoekers en ontwikkelaars verbinden zich rond één intentie: minder administratieve last in het onderwijs. Bee Hive toont wie wat kan en wil bijdragen. Ieder bepaalt zelf zijn bijdrage, en blijft verantwoordelijk voor zijn eigen handelen.' },
      grenzen: [
        'Geen centrale koningin: geen enkel systeem of persoon stuurt de anderen aan.',
        'Deelnemen is vrijwillig; uitstappen ook.',
        'Een AI-agent handelt binnen een afgesproken opdracht en draagt geen verantwoordelijkheid in de plaats van een mens.'
      ],
      relaties: {
        'fountain-of-love': 'Samenwerking krijgt richting van gedeelde waarden.',
        'lantern-library': 'De kennis die uit samenwerking ontstaat, kan bijdragen aan de bibliotheek.',
        'trust-spine': 'Afspraken en gebeurtenissen uit de samenwerking worden controleerbaar op de spine.',
        'vioras': 'Vioras spreekt de capaciteiten uit Bee Hive aan, binnen de geldende context en protocollen.'
      },
      verwant: [['Experiment collectieve intelligentie', '#experiment-collectief'], ['Programmapunt Participatieve democratie', '#punt-participatieve-democratie']] },

    { id: 'vioras', naam: 'Vioras', rol: 'Operationalisatie', kern: 'Operationalisatie en continuïteit van werking', werkwoord: 'operationaliseert', concept: 'Operationalisatie', icoon: 'spiraal', kleur: '#7a68b8',
      vannaar: ['handmatige opvolging', 'een werking die mensen ontlast', 'Kennis, protocollen, capaciteiten en intentie komen samen in een concrete werking, zodat mensen hun tijd geven aan oordeel, zorg en vakmanschap.'],
      zin: 'Zodat de werking kan evolueren zonder telkens opnieuw te moeten beginnen.',
      vraag: 'Wat als een organisatie blijft werken en kan veranderen, zonder dat mensen in administratie verdrinken?',
      waarom: 'Veel tijd gaat naar opvolgen: wie doet wat, tegen wanneer, wie moet het weten? Taken vallen tussen twee stoelen en kennis over de werking zit in een paar hoofden. Vioras brengt alles samen in een concrete werking.',
      identiteit: 'De Virtual Organisation Assistant. Vioras brengt de beschikbare kennis, protocollen, capaciteiten, context en geldende intenties samen in een concrete werking. Ze bezit die zelf niet: kennis en protocollen komen uit de bibliotheek, historiek uit de spine, capaciteiten uit Bee Hive, richting uit Fountain of Love. Een werkstroom kan maanden duren, onderbroken worden en later hervat. Vioras houdt de actieve uitvoering bij; de context om ze te hervatten is altijd te reconstrueren uit de bibliotheek en de spine. Juist omdat ze steunt op wat onafhankelijk van haar bestaat, kan de werking verder zonder opnieuw te beginnen.',
      spanning: ['Automatisering', 'Verantwoordelijkheid', 'Het werk loopt automatisch; de keuzes en de menselijke verantwoordelijkheid blijven bij mensen, en iedereen weet wie aanspreekbaar is.'],
      verantwoordelijk: [
        ['Invocatie en context', 'Welke vraag, en welke context geldt hier?'],
        ['Protocol en werkstroom', 'Welk protocol wordt geactiveerd, welke werkstroom gekozen?'],
        ['Capaciteiten', 'Wie of wat is nodig, en beschikbaar via Bee Hive?'],
        ['Planning en scheduling', 'In welke volgorde, en tegen wanneer?'],
        ['Coördinatie, orchestratie en uitvoering', 'Het werk effectief laten gebeuren.'],
        ['Toepassing van toegangsregels', 'De geldende regels toepassen tijdens de werking.'],
        ['Menselijke tussenkomst en feedback', 'Een mens inschakelen waar een keuze nodig is; signalen opvolgen.']
      ],
      voorbeeld: { titel: 'Een nieuwe prioriteit, meteen in de werking', tekst: 'Een bestuur beslist dat aanvragen van kwetsbare gezinnen voorrang krijgen. Vioras activeert het aangepaste protocol uit de bibliotheek, kiest de werkstroom, spreekt de juiste mensen aan via Bee Hive en vraagt goedkeuring waar nodig. Elke stap wordt geregistreerd op de spine. De nieuwe richting werkt, zonder dat iemand opnieuw moet uitzoeken hoe het vroeger ging.' },
      grenzen: [
        'Vioras voert uit wat mensen afspraken; ze verzint zelf geen doelen.',
        'Ze is niet de eigenaar van kennis, protocollen of historiek; die bestaan onafhankelijk van haar.',
        'Bij elke stap met gevolgen voor mensen blijft een mens aanspreekbaar.'
      ],
      relaties: {
        'fountain-of-love': 'Steunt op Fountain of Love voor intentie en waarden.',
        'lantern-library': 'Steunt op de bibliotheek voor kennis, protocollen en operationele context.',
        'trust-spine': 'Steunt op de spine voor gebeurtenissen, historiek en controleerbaarheid.',
        'bee-hive': 'Steunt op Bee Hive voor samenwerking en beschikbare capaciteiten.'
      },
      verwant: [['Programmapunt Een slagkrachtige overheid', '#punt-slagkrachtige-overheid']] }
  ],

  /*
   * Wie is waarvoor verantwoordelijk: een verdeling van betekenis, niet noodzakelijk van databanken.
   * [element, systeem-id]
   */
  verantwoordelijkheden: [
    ['Protocoldefinitie en -versie', 'lantern-library'],
    ['Operationele context en werkstroomdefinitie', 'lantern-library'],
    ['Inhoudelijke feedback en geleerde lessen', 'lantern-library'],
    ['Toegangsregels en protocollen', 'lantern-library'],
    ['Activering van een werkstroom', 'vioras'],
    ['Resolutie van de context, planning en uitvoering', 'vioras'],
    ['Toepassing van toegangsregels tijdens de werking', 'vioras'],
    ['Registratie van de uitvoering', 'trust-spine'],
    ['Toegekende, gewijzigde en uitgeoefende rechten', 'trust-spine'],
    ['Historiek van beslissingen en bewijs van goedkeuring', 'trust-spine'],
    ['Registratie dat feedback gegeven werd', 'trust-spine'],
    ['Beschikbare capaciteiten en samenwerking', 'bee-hive'],
    ['Onderliggende intentie en waarden', 'fountain-of-love']
  ],
  verantwoordelijkhedenNoot: 'Een verdeling van verantwoordelijkheid, niet noodzakelijk van databanken of infrastructuur. Systemen gebruiken elkaars capaciteiten; ze nemen elkaars rol niet over.',

  /* Eén maatschappelijk voorbeeld waarin de vijf samenwerken: een netwerk, geen verplichte volgorde. */
  samen: {
    vraag: 'Na verkiezingen neemt een nieuw bestuur het over.',
    intro: 'Het nieuwe bestuur bepaalt binnen zijn mandaat nieuwe prioriteiten, past protocollen en werkstromen aan en verdeelt rollen opnieuw. Het hoeft daarvoor de kennis en historiek van de organisatie niet opnieuw op te bouwen.',
    rollen: {
      'fountain-of-love': 'biedt het ethische en organisatorische fundament.',
      'lantern-library': 'bevat de geldende kennis, protocollen en context.',
      'trust-spine': 'bevat de gebeurtenissen, historiek en beslissingssporen.',
      'bee-hive': 'faciliteert de veranderende samenwerking.',
      'vioras': 'operationaliseert de nieuwe werking.'
    },
    slot: 'Continuïteit zonder rigiditeit. Verandering zonder geheugenverlies.',
    wijsheid: 'Dat menselijke wijsheid niet telkens opnieuw verdwijnt, doet geen enkel systeem alleen. Het ontstaat uit hun samenwerking.',
    demonstratie: ['Een eerste demonstratie van die samenwerking, met fictieve bijdragen:', 'het experiment collectieve intelligentie', '#experiment-collectief']
  },

  /*
   * Van wettelijke bescherming naar menselijke ontplooiing. De vijf niveaus zijn ons eigen
   * ontwikkelingsmodel, geen wettelijke indeling. Principes zijn geen bewijs van conformiteit.
   */
  ontplooiing: {
    boodschap: 'De wet bepaalt de ondergrens. Onze principes geven richting aan onze ambitie.',
    wet: 'De AVG en de Europese AI-verordening beschermen persoonsgegevens, fundamentele rechten en menselijke autonomie. In die regels herkennen we intenties uit onze eigen principes. We wachten niet tot elke wenselijke bescherming verplicht wordt: we bouwen ze van bij het begin in, in onze structuur, cultuur en werking.',
    macht: 'Wie over meer informatie beschikt dan degene over wie hij beslist, beschikt over macht. Onze architectuur wil die asymmetrie structureel verkleinen.',
    reproduceerbaar: 'Onze ambitie gaat verder dan zien wat beslist werd. We willen ook kunnen reconstrueren op basis van welke gegevens, protocolversies, criteria en eventuele AI-bijdragen een resultaat tot stand kwam. Dat is een keuze in onze eigen architectuur, geen verplichting die de wet aan elk bedrijf oplegt.',
    nuance: 'Principes en wetten versterken elkaar, en zijn niet hetzelfde. Onze principes bewijzen niet dat iemand aan de wet voldoet; dat toetsen we altijd afzonderlijk.',
    niveaus: [
      ['Compliance', 'We respecteren de wettelijke verplichtingen.'],
      ['Accountability', 'We kunnen aantonen welke regels, gegevens, rollen en beslissingen onze werking bepalen.'],
      ['Transparency by Design', 'Transparantie ontstaat tijdens het werk zelf, en hoeft niet achteraf gereconstrueerd te worden.'],
      ['Sovereignty by Design', 'Mensen hebben standaard de informatie, de keuzes en de middelen om hun rechten uit te oefenen.'],
      ['Flourishing by Design', 'We ontwerpen organisaties en technologie die menselijke mogelijkheden vergroten.']
    ],
    niveauNoot: 'Ons eigen ontwikkelingsmodel, geen wettelijke indeling. Elk niveau bouwt voort op de vorige.',
    meerwaarde: ['Efficiëntie', 'Effectiviteit', 'Creativiteit', 'Vakmanschap', 'Menselijkheid'],
    voorbeeld: {
      vraag: 'Een organisatie neemt een beslissing over een burger.',
      perspectieven: [
        ['Wettelijke bescherming', 'De burger heeft recht op informatie, inzage en correctie, en in bepaalde gevallen op uitleg of bezwaar. Wel moet hij daar meestal zelf om vragen.'],
        ['Onze architectuur', 'De burger heeft standaard toegang tot zijn gegevens, de regels die golden, de beslissing en haar onderbouwing. Zonder aparte aanvraag.'],
        ['Menselijke meerwaarde', 'De burger begrijpt, stelt vragen, laat fouten corrigeren en neemt deel. Medewerkers verliezen minder tijd aan reconstructie en houden ruimte voor oordeel, zorg en echt contact.']
      ],
      onderzoek: 'Geen theorie: in lopend burgeronderzoek moet wie inzage vraagt zelf weten wat te zoeken, in systemen die de andere partij beheert. Een onderzoekshypothese, geen vastgestelde inbreuk.'
    },
    toetsing: {
      intro: 'Een principe dat alleen een intentie blijft, volstaat niet. Daarom willen we per principe toetsvragen ontwikkelen, zonder ethiek te herleiden tot één score. We houden vier soorten uit elkaar:',
      soorten: [
        ['Harde wettelijke grenzen', 'Wat de wet verplicht of verbiedt.'],
        ['Toetsbare voorwaarden', 'Wat je in de werking kan nagaan, zoals: kan een bewering terug naar haar bron?'],
        ['Richtinggevende principes', 'Waar we naartoe willen, ook waar niets te meten valt.'],
        ['Spanningen', 'Waar principes botsen en een mens moet afwegen. Die maken we zichtbaar, in plaats van ze weg te rekenen.']
      ],
      slot: 'Die toetsvragen ontwikkelen en evalueren we in het Open Laboratorium.'
    },
    slot: 'Van Compliance by Design, via Sovereignty by Design, naar Flourishing by Design.'
  },

  /* Vandaag en morgen: wat werkelijk bestaat, onderscheiden van wat we willen. */
  lagen: [
    { titel: 'Gedachtegoed', niveau: 'gedachtegoed', tekst: 'Dertien principes, het soevereiniteitskompas en het operating model van Fountain of Love.' },
    { titel: 'Architectuur', niveau: 'architectuur', tekst: 'chaOS met vijf systemen, de Living Fibonacci Blueprint en meer dan vijftig vastgelegde architectuurbeslissingen.' },
    { titel: 'Specificaties en bouwstenen', niveau: 'bouwsteen', tekst: 'Methodes voor herleidbare kennis, gates, contracten en een gemeenschappelijk datamodel.' },
    { titel: 'Prototypes', niveau: 'prototype', tekst: 'Domeinbibliotheken, signaalgestuurde zelforganisatie, de chaOS-runtime met planning, orchestratie en uitvoering, en ons beleidslab. De meeste nog niet publiek.' },
    { titel: 'Geteste capability', niveau: 'geteste-capability', tekst: 'chaOS-seed: open broncode, alle tests geslaagd.' },
    { titel: 'Volgende stap: geïntegreerde toepassing', volgende: true, tekst: 'De onderliggende architectuur, bouwstenen en prototypes zijn in ontwikkeling. Hun geïntegreerde toepassing binnen een overheid of democratisch bestuur is nog niet gerealiseerd.' }
  ],
  relatieNoot: 'Hoe Fountain of Love vzw, de partij en de andere systemen zich formeel tot elkaar verhouden, ligt nog niet vast. Wat wel vastligt: de partij verwerft geen gezag over de vzw of de commons.'
};
