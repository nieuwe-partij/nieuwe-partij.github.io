/*
 * Visiepagina "Collectieve intelligentie" (subpagina van het Open Laboratorium).
 * Vertrekt van een spanningsveld: signalen van vandaag tegenover waar we naartoe willen.
 *
 * Herkomst van de inhoud:
 *  - Signalen: lopend burgeronderzoek in concordia-field (beslissingen zonder gehoord te worden,
 *    bewijslast bij wie het minst toegang heeft). Bewust zonder namen van instellingen.
 *  - Visie: het operating model van Fountain of Love (de vier schalen jij, ik, wij, wij allen).
 *  - Werkwijze: de zeven registers en spelregels uit knowledge-engineering chaOS.
 */
const COLLECTIEF = {
  kop: 'Van niet gehoord worden naar samen wijzer worden.',
  intro: 'Collectieve intelligentie is voor ons geen stemming en geen algoritme dat beslist. Het is de manier waarop veel mensen samen meer zien dan één bestuur alleen, op voorwaarde dat hun stem herleidbaar blijft en niet verdwijnt in een gemiddelde.',

  /* Het spanningsveld: elk paar is een spanning, geen strijd waarin één kant wint. */
  spanningsveld: [
    { vandaag: 'Beslissingen worden genomen zonder dat de betrokken mens werkelijk gehoord wordt.',
      richting: 'Je wordt gezien zonder oordeel, en je stem landt ergens.', principe: 'verbinding' },
    { vandaag: 'Systemen vullen je intentie in, in plaats van ze te bevragen.',
      richting: 'Vragen gaat voor invullen: wie het betreft, krijgt het woord.', principe: 'waarheid' },
    { vandaag: 'De bewijslast ligt bij wie het minst toegang heeft tot de informatie.',
      richting: 'Veiligheid dragen we samen; informatie is toegankelijk voor wie ze nodig heeft.', principe: 'rechtvaardigheid' },
    { vandaag: 'Regels zijn formeel correct en werken toch scheef uit in een concrete situatie.',
      richting: 'Rechtvaardigheid als afstemming tussen mensen, niet alleen als procedure.', principe: 'evenwicht' },
    { vandaag: 'Vermoedens lenen de zekerheid van feiten, en feiten verliezen geloofwaardigheid door vermoedens.',
      richting: 'Waarheid die verbindt: elke uitspraak zegt wat voor soort waarheid ze is.', principe: 'integriteit' },
    { vandaag: 'We zijn digitaal verbonden en voelen ons toch alleen met onze vragen.',
      richting: 'Vrij in verbinding: technologie die menselijkheid versterkt in plaats van vervangt.', principe: 'samenwerking' }
  ],

  /* Waar we naartoe willen, op vier schalen. */
  schalen: [
    ['Jij', 'kan thuis zijn als jezelf, zonder je aan te passen om erbij te horen.'],
    ['Ik', 'word gezien zonder oordeel; mijn waarheid mag zacht landen.'],
    ['Wij', 'zijn vrij in verbinding: nabijheid zonder verstikking.'],
    ['Wij allen', 'dragen veiligheid samen, als gedeelde vaardigheid en niet als last van één persoon.']
  ],

  /* Hoe een bijdrage een voorstel wordt, zonder dat haar herkomst verloren gaat. */
  registers: [
    ['Bijdrage', 'Wat iemand deelt: een idee, ervaring of bezorgdheid, met haar herkomst.'],
    ['Waarneming', 'Wat iedereen in die bijdragen zelf kan nagaan.'],
    ['Interpretatie', 'Wat de bijdragen samen kunnen betekenen. Meerdere lezingen blijven naast elkaar staan.'],
    ['Hypothese', 'Een toetsbare verklaring of richting.'],
    ['Voorstel', 'Een concrete invulling die we bereid zijn te verdedigen.'],
    ['Toetsing', 'Hoe het voorstel standhoudt tegenover onze dertien principes en de wet.'],
    ['Beslissing', 'Wat we ermee doen, en waarom. Altijd door mensen, met een spoor terug naar de bijdragen.']
  ],

  /* Spelregels. */
  spelregels: [
    ['Geen stille aannames', 'Wat een voorstel veronderstelt zonder het te kunnen aantonen, staat er uitdrukkelijk bij, met de manier om het te toetsen.'],
    ['Elke uitspraak zegt wat ze is', 'Feit, interpretatie, verwachting of onzekerheid: we houden ze uit elkaar, ook in onze eigen communicatie.'],
    ['Herhaling verdient aandacht, geen waarheid', 'Dat veel mensen iets zeggen, maakt het belangrijk om te bekijken, niet automatisch juist. Wat weinigen zeggen, blijft zichtbaar.'],
    ['Het systeem bereidt voor, een mens beslist', 'AI mag groeperen, samenvatten en vergelijken. Beslissen, en die beslissing verantwoorden, doen mensen.']
  ],

  /* Wat we nog niet weten. */
  openVragen: [
    'Hoe zorgen we dat wie digitaal minder sterk staat even goed gehoord wordt?',
    'Hoe voorkomen we dat georganiseerde groepen de bijdragen overspoelen?',
    'Hoe bewaren we de herkomst van een bijdrage zonder de privacy van wie ze gaf te schaden?',
    'Wie modereert, volgens welke regels, en hoe maken we die moderatie zelf controleerbaar?',
    'Wanneer is een groep bijdragen representatief genoeg om er een voorstel op te bouwen?'
  ],

  /* Inspiratie en herkomst. */
  inspiratie: [
    { titel: 'Concordia', rol: 'Signalen van vandaag', uitleg: 'Burgeronderzoek naar beslissingen waarbij de betrokken mens niet gehoord wordt.', url: 'https://github.com/orgs/concordia-field/' },
    { titel: 'Fountain of Love', rol: 'Waar we naartoe willen', uitleg: 'De visie op vier schalen en de werkprincipes waaruit deze richting vertrekt.', url: 'https://github.com/fountain-of-love/' },
    { titel: 'knowledge-engineering chaOS', rol: 'Werkwijze', uitleg: 'De zeven registers en spelregels voor herleidbare kennis, één bevinding tegelijk.', url: 'https://github.com/concordia-field/knowledge-engineering-chaOS' }
  ]
};
