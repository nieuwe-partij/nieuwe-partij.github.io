/*
 * AI-visie en het ecosysteem chaOS: inhoud van de portaalpagina (#ai-visie) en de vijf onepagers (#ai-<id>).
 * Alleen inhoud; weergave in js/ai/chaos.js.
 *
 * Herkomst (geraadpleegd 19 december 2026):
 *  - Fountain of Love: operating model, statutenmodel en licentie (github.com/fountain-of-love/operating-model).
 *  - chaOS-seed: een kleine hook die een AI-assistent laat leren uit eerdere interacties (fountain-of-love/chaOS-seed).
 *  - knowledge-engineering chaOS: herleidbare bevindingen, "de agent bereidt voor, een mens beslist" (concordia-field).
 *  - The Living Fibonacci Blueprint (fountain-of-love/fibonacci-blueprint).
 *  - The Lantern Library, The Trust Spine, Bee Hive en Vioras: geen publieke repositories gevonden. Hun beschrijving
 *    is een visie en een voorstel, en wordt zo gelabeld.
 *
 * `status.niveau`: 'gedachtegoed' | 'visie' | 'bouwsteen' | 'prototype' | 'werkend'. Verzin hier niets.
 */
const CHAOS_STATUS = {
  gedachtegoed: 'Gedachtegoed',
  visie: 'Visie, nog niet gebouwd',
  bouwsteen: 'Eerste bouwstenen bestaan',
  prototype: 'Werkend prototype',
  werkend: 'In gebruik'
};

const CHAOS_LINKS = {
  operatingModel: { titel: 'Operating model van Fountain of Love', url: 'https://github.com/fountain-of-love/operating-model' },
  statutenmodel: { titel: 'Statutenmodel (oprichtingsdocument)', url: 'https://github.com/fountain-of-love/operating-model/blob/main/Oprichtingsdocument-FoL_vzw.md' },
  licentie: { titel: 'De Fountain of Love-licentie', url: 'https://github.com/nieuwe-partij/nieuwe-partij.github.io/blob/main/LICENSE.md' },
  seed: { titel: 'chaOS-seed: leren uit eerdere interacties', url: 'https://github.com/fountain-of-love/chaOS-seed' },
  kennis: { titel: 'knowledge-engineering chaOS: herleidbare bevindingen', url: 'https://github.com/concordia-field/knowledge-engineering-chaOS' },
  blueprint: { titel: 'The Living Fibonacci Blueprint', url: 'https://github.com/fountain-of-love/fibonacci-blueprint' },
  wiskunde: { titel: 'Living mathematics library: een levende bibliotheek voor één domein', url: 'https://github.com/fountain-of-love/living-mathematics-library' },
  labo: { titel: 'Onze labo-omgeving (demonstratie)', url: 'lab/' },
  avg: { titel: 'Algemene verordening gegevensbescherming (AVG/GDPR)', url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32016R0679' },
  aiAct: { titel: 'Europese AI-verordening (AI Act)', url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32024R1689' },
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
      { id: 'standaard', titel: 'De lat en de middelmaat', icoon: 'weegschaal',
        keten: ['AI legt een standaard op', 'het minimum stijgt', 'middelmaat valt door de mand', 'wie achterblijft, valt uit'],
        tekst: 'AI legt standaarden op: een minimum dat plots voor iedereen haalbaar wordt. Wat vroeger volstond, volstaat niet meer. Middelmatigheid valt door de mand, bij mensen, bij organisaties en ook in de politiek.',
        gevolg: 'Dat kan bevrijdend zijn, als we leren en bijsturen belangrijker maken dan straffen.', link: ['Artikel 11 van onze statuten: een lerende cultuur', '#artikel-11'] }
    ],
    slot: 'Daarom moeten we als samenleving voor elkaar zorgen en ons hierop voorbereiden. Niet door AI tegen te houden, wel door haar in te bedden in een geheel dat mensen beschermt en versterkt. Zo zien wij dat geheel.'
  },

  /* De drie centrale spanningen: krachten die elkaar kunnen versterken binnen duidelijke grenzen. */
  spanningen: [
    ['Intelligentie', 'Soevereiniteit', 'Slimmere systemen, zonder dat mensen hun zeggenschap uit handen geven.'],
    ['Collectieve kennis', 'Individuele autonomie', 'Samen meer weten, terwijl ieder zelf blijft denken.'],
    ['Technologische mogelijkheden', 'Maatschappelijke verantwoordelijkheid', 'Wat kan, toetsen aan wat goed is voor wie het raakt.']
  ],

  chaos: {
    intro: 'chaOS is het gemeenschappelijke kader waarin vijf zelfstandige systemen samenwerken. Het zijn geen vijf stappen na elkaar. Het zijn vijf gelijkwaardige entiteiten, elk met een eigen verantwoordelijkheid, die elkaar aanvullen en controleren.',
    naam: 'De naam komt van chaos: de ruimte waaruit patronen ontstaan. OS maakt er een fundament van, zoals een besturingssysteem.',
    functies: 'Binnen elk systeem keren dezelfde vijf functies terug: begrijpen, ontwerpen, afstemmen, plannen en uitvoeren. Ze horen niet elk bij één systeem; elk systeem gebruikt ze op zijn eigen manier.'
  },

  /* Vijf systemen. `id` is stabiel: de onepager staat op #ai-<id>. `relaties` per ander systeem. */
  systemen: [
    { id: 'fountain-of-love', naam: 'Fountain of Love', kern: 'Integriteit van doel', concept: 'Intentie en waarden', icoon: 'kompas', kleur: '#e07a4a',
      vannaar: ["formele naleving", "integriteit van doel", "Waarden geven richting aan hoe organisaties en technologie ontwikkeld en geëvalueerd worden, niet alleen aan wat mag."],
      zin: 'Zorgt dat waarden nooit onderhandelbaar worden.',
      naamHerkomst: 'Liefde in de brede zin: passie voor je werk, vriendschap, zorg voor wie je omringt. En een fontein: wat ze geeft, keert terug en wordt opnieuw gegeven. Hoe meer je geeft, hoe meer je terugkrijgt. Datzelfde principe staat in onze licentie: waarde stroomt naar buiten om iedereen te voeden, en wat overblijft vloeit terug naar de bron.',
      vraag: 'Hoe blijven we trouw aan onze intentie wanneer omstandigheden, mogelijkheden en belangen veranderen?',
      waarom: 'Elke organisatie begint met een goede bedoeling. Onder druk van tijd, geld of macht schuift die bedoeling ongemerkt op. Fountain of Love bestaat om de oorspronkelijke intentie zichtbaar en toetsbaar te houden: menselijke waardigheid, autonomie en zorg voor het geheel.',
      identiteit: 'Een hoeder van intentie en waarden, binnen een afgebakend mandaat. Fountain of Love heeft een uitgewerkt operating model, een statutenmodel voor een vzw en een eigen licentie. Ze vertrekt van een beeld op vier schalen: jij voelt je thuis als jezelf, ik word gezien zonder oordeel, wij voelen ons vrij in verbinding, en wij allen dragen samen veiligheid.',
      spanning: ['Continuïteit van waarden', 'Veranderende maatschappelijke context', 'De waarden blijven staan; de concrete richting wordt telkens opnieuw bepaald in de context van vandaag.'],
      gedrag: [
        ['Identiteit', 'Weten wie we zijn, ook wanneer we groeien.'],
        ['Intentie', 'Elk initiatief kan terug naar de reden waarom het bestaat.'],
        ['Waarden', 'Dertien principes als ethisch kompas.'],
        ['Ethische afweging', 'Een middel toetsen aan het doel, voor het wordt ingezet.'],
        ['Coherentie', 'Woorden, structuren en daden in lijn houden.'],
        ['Zelfreflectie', 'Een herijking bij structurele afwijking, met een noodrem als laatste middel.']
      ],
      voorbeeld: { titel: 'Sneller, en nog steeds juist?', tekst: 'Een innovatie kan administratieve processen sterk versnellen, en dreigt tegelijk de autonomie van burgers te beperken: wie niet digitaal mee kan, valt uit de boot. Fountain of Love stelt de vraag die anders blijft liggen: dient dit middel nog de oorspronkelijke intentie? Ze legt de afweging bloot en geeft ze terug aan wie beslist.' },
      grenzen: [
        'Waarden bewaken is geen beslissingsmacht over anderen. Fountain of Love adviseert, toetst en maakt zichtbaar; ze beslist niet in de plaats van mensen.',
        'Haar eigen werking valt onder dezelfde toetsing: geen orgaan controleert zichzelf.',
        'Haar licentie verbiedt dat haar werk gebruikt wordt om macht te verwerven.'
      ],
      relaties: {
        'lantern-library': 'Haar intentie blijft in de bibliotheek bewaard, zodat elke nieuwe generatie ze kan terugvinden.',
        'trust-spine': 'Haar afwegingen worden zelf traceerbaar in de ruggengraat.',
        'bee-hive': 'Geeft samenwerking een richting zonder ze voor te schrijven.',
        'vioras': 'Geeft de werking haar richting: Vioras voert uit binnen deze intentie.'
      },
      status: { niveau: 'bouwsteen', tekst: 'Het gedachtegoed, het operating model, een statutenmodel en de licentie zijn openbaar. Hoe de vzw zich formeel verhoudt tot de partij en de andere systemen, ligt nog niet vast.' },
      links: ['operatingModel', 'statutenmodel', 'licentie'],
      verwant: [['Onze dertien principes', '#principes'], ['Het soevereiniteitskompas in onze statuten', '#statuten'], ['Een mandaat als brug', '#st-mandaat']] },

    { id: 'lantern-library', naam: 'The Lantern Library', kern: 'Neutraliteit van kennis', concept: 'Kennis en geheugen', icoon: 'lantaarn', kleur: '#c9952b',
      vannaar: ["informatie verstrekken", "zelfstandig inzicht", "Kennis, definities, protocollen, criteria en hun versies worden toegankelijk en toetsbaar, en wat we leerden blijft bewaard, zodat ieder zelf kan nadenken."],
      zin: 'Kennis is macht. Gelijke toegang tot kennis is gelijke macht.',
      vraag: 'Wat als iedereen toegang heeft tot dezelfde kennis, en niemand ze voor zich alleen kan houden?',
      waarom: 'Wie de regels kent, heeft een voorsprong. Vandaag zit kennis verspreid: in wetteksten die weinigen lezen, achter betaalmuren, of in hoofden die vertrekken. Nieuwe besturen ontdekken opnieuw wat vorige al wisten. The Lantern Library wil kennis bijlichten en delen, zodat gelijke kennis gelijke macht wordt.',
      identiteit: 'Een levende bibliotheek om kennis te delen: protocollen, wetgeving, regels, limieten, criteria, en de weg naar onderwijs. Ze is ook het geheugen: ervaringen, beslissingen en geleerde lessen blijven er met elkaar verbonden, zodat wijsheid niet telkens opnieuw verdwijnt. Neutraliteit is een ontwerpintentie, geen garantie. Ook kennis en AI dragen vooroordelen; daarom heeft de bibliotheek controlemechanismen nodig.',
      soorten: [
        ['Bron', 'Waar iets vandaan komt, met datum.'],
        ['Regel', 'Wat geldt: een wet, protocol of criterium, met zijn versie.'],
        ['Waarneming', 'Wat iedereen zelf kan nagaan.'],
        ['Feit', 'Wat vaststaat, tot het tegendeel bewezen is.'],
        ['Interpretatie', 'Wat het kan betekenen; meerdere lezingen naast elkaar.'],
        ['Hypothese', 'Een toetsbare verklaring.'],
        ['Les', 'Wat we ervan leerden, met een spoor terug.']
      ],
      spanning: ['Kennis delen en bewaren', 'Vrijheid om te veranderen en te vergeten', 'Open waar kennis mensen sterker maakt; beschermd en tijdelijk waar ze over mensen gaat.'],
      gedrag: [
        ['Regels toegankelijk', 'Wetten, protocollen en limieten in begrijpelijke taal, met hun versie.'],
        ['Herkomst', 'Elke bewering is traceerbaar tot een bron.'],
        ['Meerdere perspectieven', 'Uiteenlopende lezingen blijven naast elkaar staan.'],
        ['Redeneren over domeinen', 'AI helpt verbanden te leggen die één vakgebied overstijgen.'],
        ['Geheugen', 'Beslissingen en lessen blijven bewaard, met hun context.'],
        ['Herziening', 'Correcties blijven zichtbaar, in plaats van stil te verdwijnen.']
      ],
      voorbeeld: { titel: 'Welke regels gelden voor mij?', tekst: 'Een burger wil weten waarom een beslissing over hem zo uitviel. De bibliotheek toont de regels, protocollen en limieten die golden, in de versie van toen, met de onderzoeken en argumenten erachter. AI helpt verkennen en samenvatten, en toont waar bronnen elkaar tegenspreken. Ze legt geen waarheid op: de burger vormt zelf een oordeel.' },
      grenzen: [
        'Een samenvatting van AI verwijst altijd naar de oorspronkelijke bron.',
        'Wat over mensen gaat, valt onder privacy, toegangsrechten en bewaartermijnen. Wat niet meer nodig is, verdwijnt.',
        'Wie in het geheugen staat, kan een fout laten rechtzetten en heeft recht om vergeten te worden.'
      ],
      relaties: {
        'fountain-of-love': 'Volgt de ethische ondergrens: welke kennis we delen, en hoe zorgvuldig.',
        'trust-spine': 'De spine legt vast wat beslist werd; de bibliotheek legt uit welke regels daarbij golden.',
        'bee-hive': 'Voedt samenwerking met kennis, en ontvangt wat die samenwerking leert.',
        'vioras': 'Levert de protocollen die Vioras uitvoert, en bewaart wat de werking leert.'
      },
      status: { niveau: 'visie', tekst: 'The Lantern Library heeft nog geen publieke broncode. Verwante bouwstenen bestaan wel: knowledge-engineering chaOS legt vast hoe een bevinding herleidbaar blijft, chaOS-seed laat een assistent leren uit eerdere interacties, en Fountain of Love publiceert levende bibliotheken voor afzonderlijke domeinen.' },
      links: ['kennis', 'seed', 'wiskunde'],
      verwant: [['De zeven registers van collectieve intelligentie', '#collectieve-intelligentie'], ['Bronnen bij onze cijfers over publiek geld', '#experiment-geldstromen']] },

    { id: 'trust-spine', naam: 'The Trust Spine', kern: 'Transparantie van besluitvorming', concept: 'Vertrouwen en transparantie', icoon: 'oog', kleur: '#2D85C3',
      vannaar: ["verantwoording op aanvraag", "standaard inzicht", "Wie er recht op heeft, ziet zijn gegevens, de beslissingen, de verantwoordelijken, de regels en het bewijs, met ruimte voor correctie, bezwaar en onafhankelijke toetsing. Transparantie hangt niet af van de goodwill van wie gecontroleerd wordt."],
      zin: 'Waar niemand de waarheid bezit of manipuleert.',
      vraag: 'Wat als vertrouwen niet afhangt van wie iets zegt, en wel steunt op wat niemand achteraf kan veranderen?',
      waarom: 'Vertrouwen in instellingen kalft af, terecht of niet. Wie de registers beheert, kan ze ook aanpassen, en de burger moet bewijzen wat er misliep. The Trust Spine wil een gedeelde ruggengraat waarop niemand alleen de waarheid in handen heeft.',
      identiteit: 'Een gedeeld register dat niemand achteraf kan herschrijven, zoals git of een blockchain, met slimme contracten: afspraken die zichzelf uitvoeren binnen vooraf vastgelegde grenzen. Privacy zit in het ontwerp. Zo kan op termijn een hele samenleving erop draaien.',
      spanning: ['Transparantie', 'Privacy en menselijke waardigheid', 'Openheid over hoe macht werkt, bescherming van wie er geen heeft. Transparant betekent niet dat alles voor iedereen zichtbaar is.'],
      gedrag: [
        ['Onveranderlijk spoor', 'Wat vastgelegd is, blijft staan; elke stap verwijst naar de vorige.'],
        ['Slimme contracten', 'Afspraken die zichzelf uitvoeren, binnen grenzen die mensen bepaalden.'],
        ['Privacy by design', 'Alleen wie het mag weten, ziet het. Jij ziet wie keek.'],
        ['Herkomst en bewijs', 'Waar komt de informatie vandaan, en wat ondersteunt de beslissing?'],
        ['Onafhankelijke observatie', 'Iedereen met recht kan het spoor nagaan, zonder de toestemming van wie gecontroleerd wordt.'],
        ['Bezwaar en correctie', 'Een fout wordt rechtgezet met een nieuwe stap, zichtbaar, in plaats van stil gewist.']
      ],
      onderscheid: [
        ['Traceerbaar', 'We kunnen nagaan hoe het gebeurde.'],
        ['Rechtmatig', 'Het gebeurde volgens de wet.'],
        ['Rechtvaardig', 'Het is ook eerlijk voor wie het raakt.']
      ],
      voorbeeld: { titel: 'Je verhuist, één keer', tekst: 'Iemand verhuist. Dat komt één keer op de trust spine. De gemeente, de school en het ziekenfonds die het mogen weten, zien het meteen; anderen niet. De burger hoeft zijn adres niet tien keer door te geven, en ziet zelf welke instantie zijn gegevens raadpleegde.' },
      grenzen: [
        'Persoonsgegevens staan niet zelf op de keten; alleen een bewijs en een verwijzing. Zo blijven correctie en het recht om vergeten te worden mogelijk.',
        'Een slim contract voert uit wat mensen afspraken; het beslist niet zelf wat rechtvaardig is.',
        'De spine toont; ze oordeelt niet. Het oordeel blijft bij mensen en bij de rechter.'
      ],
      relaties: {
        'fountain-of-love': 'Maakt zichtbaar of beslissingen trouw blijven aan de waarden.',
        'lantern-library': 'Legt vast wat beslist werd; de bibliotheek legt uit welke regels daarbij golden.',
        'bee-hive': 'Legt de afspraken van een samenwerking vast, zodat niemand ze achteraf kan bijbuigen.',
        'vioras': 'Vioras voert de werking uit; de spine bewaart onveranderlijk wat er gebeurde.'
      },
      status: { niveau: 'visie', tekst: 'The Trust Spine heeft nog geen publieke broncode. Verwante bouwstenen: knowledge-engineering chaOS legt vast welke stappen alleen een mens mag zetten, en ons labo toont observatie, herkomstlabels en menselijke goedkeuring per stap met fictieve gegevens.' },
      links: ['kennis', 'labo'],
      verwant: [['Hoe wij onze eigen oprichting opvolgen', '#observatorium'], ['Programmapunt Eerlijke besluitvorming', '#punt-eerlijke-besluitvorming']] },

    { id: 'bee-hive', naam: 'Bee Hive', kern: 'Menselijke samenwerking', concept: 'Samenwerking', icoon: 'honingraat', kleur: '#3c8a6e',
      vannaar: ["taakuitvoering", "soevereine samenwerking", "Mensen, organisaties en AI-agents werken samen vanuit uitgesproken intenties, capaciteiten, afspraken en verantwoordelijkheden, zonder dat iemand zijn eigenheid verliest."],
      zin: 'Samen handelen zonder jezelf te verliezen.',
      vraag: 'Wat als mensen hun capaciteiten kunnen verbinden zonder hun eigenheid of autonomie te verliezen?',
      waarom: 'Grote vraagstukken vragen veel handen. Samenwerking glijdt vaak af naar hiërarchie, of vervalt in versnippering. Bee Hive zoekt de vorm daartussen: zelfstandige mensen die zich vrij verbinden rond een gedeeld doel, ondersteund door AI.',
      identiteit: 'Een omgeving voor menselijke samenwerking, ondersteund door AI. Elke cel is zelfstandig: een mens, een organisatie of een AI-agent. Verbindingen ontstaan wanneer cellen samenwerken rond een doel, en lossen weer op wanneer het doel bereikt is.',
      spanning: ['Individuele autonomie', 'Collectieve samenhang', 'Samen sterker, zonder dat iemand een radertje wordt in andermans machine.'],
      gedrag: [
        ['Intenties', 'Ieder brengt zijn eigen bedoeling mee.'],
        ['Gedeeld doel', 'Waar die bedoelingen elkaar raken.'],
        ['Capaciteiten', 'Wie kan wat, en wil dat inbrengen?'],
        ['Rollen', 'Wie neemt welke verantwoordelijkheid op?'],
        ['Afstemming', 'Taken en afhankelijkheden zichtbaar maken.'],
        ['Terugkoppeling', 'Wat werkte, en wat stellen we bij?'],
        ['Mens en agent', 'AI-agents nemen werk op, mensen behouden de verantwoordelijkheid.']
      ],
      voorbeeld: { titel: 'Minder papierwerk in de klas', tekst: 'Burgers, leerkrachten, beleidsmakers, onderzoekers en ontwikkelaars werken samen aan een voorstel om de administratieve last in het onderwijs te verminderen. AI helpt kennis verwerken, taken verdelen, afstemmen en opvolgen. Ieder bepaalt zelf wat hij bijdraagt, en blijft verantwoordelijk voor zijn eigen handelen.' },
      grenzen: [
        'Geen centrale koningin: geen enkel systeem of persoon stuurt de anderen aan.',
        'Deelnemen is vrijwillig; uitstappen ook.',
        'Een AI-agent handelt binnen een vooraf afgesproken opdracht en draagt geen verantwoordelijkheid in de plaats van een mens.'
      ],
      relaties: {
        'fountain-of-love': 'Samenwerking krijgt richting van gedeelde waarden.',
        'lantern-library': 'Haalt kennis uit de bibliotheek, en wat de samenwerking leerde, blijft daar bewaard.',
        'trust-spine': 'De afspraken van de samenwerking staan vast op de spine; niemand buigt ze achteraf bij.',
        'vioras': 'Bee Hive brengt mensen samen rond een doel; Vioras houdt het afgesproken werk daarna in gang.'
      },
      status: { niveau: 'visie', tekst: 'Bee Hive heeft nog geen publieke broncode. Een verwant prototype: ons experiment collectieve intelligentie toont, met fictieve bijdragen, hoe ideeën gegroepeerd, getoetst en teruggekoppeld kunnen worden.' },
      links: ['labo'],
      verwant: [['Experiment collectieve intelligentie', '#experiment-collectief'], ['Programmapunt Participatieve democratie', '#punt-participatieve-democratie']] },

    { id: 'vioras', naam: 'Vioras', kern: 'Continuïteit van werking', concept: 'Organisatie en uitvoering', icoon: 'spiraal', kleur: '#7a68b8',
      vannaar: ["handmatige opvolging", "een werking die mensen ontlast", "De afgesproken werkstromen lopen vanzelf verder, met heldere rollen en prioriteiten, zodat mensen hun tijd geven aan oordeel, zorg en vakmanschap."],
      zin: 'De virtuele organisatie-assistent die het werk in gang houdt.',
      vraag: 'Wat als een organisatie vanzelf blijft lopen, zonder dat mensen in administratie verdrinken?',
      waarom: 'Veel tijd gaat naar opvolgen: wie doet wat, tegen wanneer, wie moet het weten, en wat gebeurde er al? Taken vallen tussen twee stoelen en kennis over de werking zit in een paar hoofden. Vioras wil dat het werk blijft lopen, ook wanneer mensen wisselen.',
      identiteit: 'De virtuele organisatie-assistent. Vioras voert de afgesproken werkstromen uit, bewaakt prioriteiten en houdt een kroniek bij van wat er gebeurde. Ze kent de bedrijfsarchitectuur: wie welke rol heeft en welke rechten daarbij horen, volgens het RACI-model: wie voert uit, wie is eindverantwoordelijk, wie wordt geraadpleegd en wie wordt geïnformeerd.',
      spanning: ['Automatisch uitvoeren', 'Menselijke verantwoordelijkheid', 'Het werk loopt vanzelf; de keuzes blijven bij mensen, en iedereen weet wie aanspreekbaar is.'],
      gedrag: [
        ['Werkstromen', 'Afgesproken stappen worden uitgevoerd, in de juiste volgorde.'],
        ['Prioriteiten', 'Wat dringend en belangrijk is, komt eerst.'],
        ['Rollen en rechten', 'Wie mag wat, volgens het RACI-model.'],
        ['Kroniek', 'Wat er gebeurde, door wie en wanneer.'],
        ['Overdracht', 'Wie vertrekt, laat een lopende werking achter, geen chaos.'],
        ['Menselijke goedkeuring', 'Waar een keuze nodig is, vraagt Vioras het aan wie bevoegd is.']
      ],
      voorbeeld: { titel: 'Een nieuw bestuur begint niet bij nul', tekst: 'Na verkiezingen neemt een nieuw bestuur het over. Vioras toont welke werkstromen lopen, wie welke rol had, wat de prioriteiten waren en wat er al beslist werd. Het nieuwe bestuur kiest vrij een andere richting, zonder eerst maanden te moeten reconstrueren wat er gaande was.' },
      grenzen: [
        'Vioras voert uit wat mensen afspraken; ze verzint zelf geen doelen.',
        'Rollen en rechten zijn zichtbaar en betwistbaar; niemand krijgt ongemerkt meer macht.',
        'Bij elke stap met gevolgen voor mensen blijft een mens aanspreekbaar.'
      ],
      relaties: {
        'fountain-of-love': 'Voert uit binnen de intentie en waarden die Fountain of Love bewaakt.',
        'lantern-library': 'Volgt de protocollen uit de bibliotheek, en geeft terug wat de werking leert.',
        'trust-spine': 'Wat Vioras uitvoert, wordt onveranderlijk vastgelegd op de spine.',
        'bee-hive': 'Bee Hive brengt mensen samen rond een doel; Vioras houdt het afgesproken werk in gang.'
      },
      status: { niveau: 'visie', tekst: 'Vioras heeft nog geen publieke broncode. Een verwant prototype: het beleidslab in ons labo toont, met fictieve gegevens, stappen die pas verder gaan na menselijke goedkeuring.' },
      links: ['labo'],
      verwant: [['Programmapunt Een slagkrachtige overheid', '#punt-slagkrachtige-overheid']] }
  ],

  /* Eén maatschappelijk voorbeeld waarin de vijf samenwerken: een netwerk, geen verplichte volgorde. */
  samen: {
    vraag: 'Een burger vraagt waarom haar gemeente een buurtschool sluit.',
    rollen: {
      'fountain-of-love': 'bewaakt de intentie: gaat dit nog over goed onderwijs voor elk kind?',
      'lantern-library': 'toont de regels, cijfers en studies die gelden, en wat andere gemeenten al leerden.',
      'trust-spine': 'legt onveranderlijk vast wie wat besliste en op welke criteria, met respect voor privacy.',
      'bee-hive': 'brengt ouders, leerkrachten en bestuur samen rond alternatieven.',
      'vioras': 'zet de afspraken om in werkstromen: wie doet wat, tegen wanneer, en wie moet het weten.'
    },
    slot: 'Er is geen vaste volgorde. Elk systeem kan het eerste zijn, en wat het ene leert, voedt de andere. De burger en de verkozenen beslissen.'
  },

  /*
   * Van wettelijke bescherming naar menselijke ontplooiing. De vijf niveaus zijn ons eigen
   * ontwikkelingsmodel, geen wettelijke indeling. Principes zijn geen bewijs van conformiteit.
   */
  ontplooiing: {
    boodschap: 'De wet bepaalt de ondergrens. Onze principes geven richting aan onze ambitie.',
    wet: 'De AVG en de Europese AI-verordening beschermen persoonsgegevens, fundamentele rechten en menselijke autonomie. In die regels herkennen we intenties uit onze eigen principes. We wachten niet tot elke wenselijke bescherming verplicht wordt: we bouwen ze van bij het begin in, in onze structuur, cultuur en werking.',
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
    { titel: 'Gedachtegoed', niveau: 'werkend', tekst: 'Dertien principes, het soevereiniteitskompas en het operating model van Fountain of Love.' },
    { titel: 'Architecturale visie', niveau: 'gedachtegoed', tekst: 'chaOS met vijf complementaire systemen, op de taal van de Living Fibonacci Blueprint.' },
    { titel: 'Bestaande bouwstenen', niveau: 'bouwsteen', tekst: 'chaOS-seed (leren uit interacties) en knowledge-engineering chaOS (herleidbare bevindingen) zijn open broncode.' },
    { titel: 'Werkende prototypes', niveau: 'prototype', tekst: 'Ons labo en het experiment collectieve intelligentie, met fictieve gegevens en gesimuleerde AI.' },
    { titel: 'Geplande ontwikkelingen', niveau: 'visie', tekst: 'The Lantern Library, The Trust Spine, Bee Hive en Vioras als eigen systemen, open en controleerbaar.' },
    { titel: 'Maatschappelijke toepassingen', niveau: 'visie', tekst: 'Bijvoorbeeld beslissingen die je kan nagaan, publiek geld dat je kan volgen en besturen die niet bij nul beginnen.' }
  ],
  relatieNoot: 'Hoe Fountain of Love vzw, de partij en de andere systemen zich formeel tot elkaar verhouden, ligt nog niet vast. Wat wel vastligt: de partij verwerft geen gezag over de vzw of de commons.'
};
