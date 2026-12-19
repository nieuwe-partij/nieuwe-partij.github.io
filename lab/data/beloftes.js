/*
 * FICTIEVE BELOFTES voor het democratisch observatorium, in de verzonnen gemeente Voorbeeldegem.
 * Een status wordt nooit door één AI-interpretatie bepaald: mensen kennen ze toe, met bewijs,
 * en een eventueel AI-voorstel staat er apart naast.
 */
export const STATUSSEN = {
  aangekondigd: 'Aangekondigd', voorgesteld: 'Voorgesteld', goedgekeurd: 'Goedgekeurd', uitvoering: 'In uitvoering',
  gerealiseerd: 'Gerealiseerd', gedeeltelijk: 'Gedeeltelijk gerealiseerd', niet: 'Niet gerealiseerd',
  onvoldoende: 'Onvoldoende gegevens', betwist: 'Betwist'
};

/* De keten die het observatorium naast elkaar legt. */
export const KETEN = ['Belofte', 'Beleidsvoornemen', 'Formeel besluit', 'Uitvoering', 'Resultaat'];

export const BELOFTES = [
  {
    id: 'schoolroutes', herkomst: 'fictief',
    belofte: 'Elke school krijgt tegen 2027 een veilige schoolroute.',
    wie: 'Bestuursmeerderheid, verkiezingsprogramma 2024', verantwoordelijk: 'Schepen van mobiliteit',
    status: 'gedeeltelijk', bijgewerkt: '2026-11-30',
    waarom: 'Drie van de vier scholen hebben een schoolstraat en de fietspaden zijn voor twee derde aangelegd. De vierde school wacht op een bemiddeling, en het doel "veilig" kan pas beoordeeld worden als de ongevallencijfers bekend zijn.',
    keten: [
      { fase: 'Belofte', datum: '2024-09-15', tekst: 'Opgenomen in het verkiezingsprogramma.' },
      { fase: 'Beleidsvoornemen', datum: '2024-12-16', tekst: 'Actie in het meerjarenplan, met 1.530.000 euro.' },
      { fase: 'Formeel besluit', datum: '2025-03-24', tekst: 'Gunning van de fietspaden door de gemeenteraad.' },
      { fase: 'Uitvoering', datum: '2026-11-30', tekst: '1.020.000 euro betaald; drie schoolstraten actief.' },
      { fase: 'Resultaat', datum: null, tekst: 'Fietsgebruik gestegen; effect op ongevallen nog onbekend.' }
    ],
    mijlpalen: [['Meerjarenplan', true], ['Gunning fietspaden', true], ['Drie schoolstraten', true], ['Vierde schoolstraat', false], ['Evaluatie ongevallen', false]],
    bewijs: [
      { titel: 'Notulen gemeenteraad 24 maart 2025', soort: 'besluit' },
      { titel: 'Betalingsoverzicht 30 november 2026', soort: 'boekhouding' },
      { titel: 'Fietstelling 15 oktober 2026', soort: 'meting' }
    ],
    tegenspraak: [
      { wie: 'Buurtcomité bij de vierde school', zegt: 'Wij werden pas gehoord toen alles al beslist was.' },
      { wie: 'Bestuur', zegt: 'De vertraging komt net doordat we de buurt nu wel horen.' }
    ],
    onzekerheid: 'Het belangrijkste effect, minder ongevallen, is nog niet meetbaar.',
    toekenning: { door: 'Twee menselijke reviewers, onafhankelijk van elkaar', ai: 'Gedeeltelijk gerealiseerd', aiZekerheid: 'Laag: de demo-adapter telt alleen afgevinkte mijlpalen.' }
  },
  {
    id: 'loket', herkomst: 'fictief',
    belofte: 'Elke digitale dienst krijgt een menselijke route aan het loket.',
    wie: 'Bestuursmeerderheid', verantwoordelijk: 'Schepen van dienstverlening',
    status: 'uitvoering', bijgewerkt: '2026-10-01',
    waarom: 'Het besluit is genomen en twee van de zes diensten hebben een loketroute. Er is een planning voor de andere vier.',
    keten: [
      { fase: 'Belofte', datum: '2024-09-15', tekst: 'In het verkiezingsprogramma.' },
      { fase: 'Beleidsvoornemen', datum: '2025-02-10', tekst: 'Opgenomen in het plan voor dienstverlening.' },
      { fase: 'Formeel besluit', datum: '2025-06-30', tekst: 'Collegebesluit met planning per dienst.' },
      { fase: 'Uitvoering', datum: '2026-10-01', tekst: 'Twee van de zes diensten klaar.' },
      { fase: 'Resultaat', datum: null, tekst: 'Nog niet gemeten.' }
    ],
    mijlpalen: [['Besluit', true], ['Dienst 1 en 2', true], ['Dienst 3 tot 6', false]],
    bewijs: [{ titel: 'Collegebesluit 30 juni 2025', soort: 'besluit' }],
    tegenspraak: [],
    onzekerheid: 'Onbekend hoeveel mensen het loket gebruiken.',
    toekenning: { door: 'Eén menselijke reviewer; tweede review gepland', ai: 'In uitvoering', aiZekerheid: 'Gemiddeld.' }
  },
  {
    id: 'belangenregister', herkomst: 'fictief',
    belofte: 'Een openbaar, doorzoekbaar register van mandaten en belangen.',
    wie: 'Oppositie, amendement op het meerjarenplan', verantwoordelijk: 'Gemeenteraad',
    status: 'niet', bijgewerkt: '2026-09-15',
    waarom: 'Het amendement werd verworpen. Er is geen beleidsvoornemen en geen besluit.',
    keten: [
      { fase: 'Belofte', datum: '2024-09-15', tekst: 'Voorstel van de oppositie.' },
      { fase: 'Beleidsvoornemen', datum: null, tekst: 'Amendement verworpen op 16 december 2024.' },
      { fase: 'Formeel besluit', datum: null, tekst: 'Geen.' },
      { fase: 'Uitvoering', datum: null, tekst: 'Geen.' },
      { fase: 'Resultaat', datum: null, tekst: 'Geen.' }
    ],
    mijlpalen: [['Amendement ingediend', true], ['Amendement goedgekeurd', false]],
    bewijs: [{ titel: 'Notulen gemeenteraad 16 december 2024', soort: 'besluit' }],
    tegenspraak: [{ wie: 'Bestuur', zegt: 'Mandaten zijn al openbaar via de bestaande wettelijke aangifte.' }],
    onzekerheid: 'Geen.',
    toekenning: { door: 'Twee menselijke reviewers', ai: 'Niet gerealiseerd', aiZekerheid: 'Hoog.' }
  },
  {
    id: 'sporthal', herkomst: 'fictief',
    belofte: 'Een nieuwe sporthal, binnen het budget van 4 miljoen euro.',
    wie: 'Bestuursmeerderheid', verantwoordelijk: 'Schepen van sport',
    status: 'betwist', bijgewerkt: '2026-11-15',
    waarom: 'De sporthal is open, maar of ze binnen budget bleef, hangt af van wat je meetelt. Het bestuur rekent de parking apart; de oppositie niet. Daarom staat de status op betwist.',
    keten: [
      { fase: 'Belofte', datum: '2024-09-15', tekst: 'Sporthal voor 4 miljoen euro.' },
      { fase: 'Beleidsvoornemen', datum: '2024-12-16', tekst: 'In het meerjarenplan.' },
      { fase: 'Formeel besluit', datum: '2025-01-27', tekst: 'Gunning.' },
      { fase: 'Uitvoering', datum: '2026-09-01', tekst: 'Sporthal geopend.' },
      { fase: 'Resultaat', datum: '2026-11-15', tekst: 'Eindafrekening: 4,1 miljoen zonder, 4,7 miljoen met parking.' }
    ],
    mijlpalen: [['Gunning', true], ['Opening', true], ['Eindafrekening', true]],
    bewijs: [{ titel: 'Eindafrekening 15 november 2026', soort: 'boekhouding' }],
    tegenspraak: [
      { wie: 'Bestuur', zegt: 'De parking was een apart project; de sporthal zelf kostte 4,1 miljoen.' },
      { wie: 'Oppositie', zegt: 'Zonder parking kan de sporthal niet open; de echte kost is 4,7 miljoen.' }
    ],
    onzekerheid: 'Geen over de bedragen; wel over wat bij het project hoort.',
    toekenning: { door: 'Twee menselijke reviewers, die het oneens waren', ai: 'Gerealiseerd', aiZekerheid: 'Laag: de demo-adapter ziet de discussie over de afbakening niet. Daarom volgden de reviewers het AI-voorstel niet.' }
  }
];
