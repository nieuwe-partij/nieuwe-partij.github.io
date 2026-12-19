/*
 * ECHTE, OPENBARE GEGEVENS voor "Publieke geldstromen: wat nemen we over?".
 * Enkel cijfers die we op de bron zelf nagingen; `bron` verwijst naar GELD_BRONNEN.
 * Geraadpleegd op 19 december 2026. Werk bij zodra er nieuwe cijfers verschijnen.
 */
const GELD_KERNCIJFERS = [
  { waarde: '€ 692,8 mld', label: 'Brutoschuld van alle Belgische overheden', detail: '108,1% van het bbp, eind 2025 (104,0% in 2024).', bron: 'eurostat-edp' },
  { waarde: '€ 33,4 mld', label: 'Tekort in 2025', detail: '5,2% van het bbp (4,4% in 2024).', bron: 'eurostat-edp' },
  { waarde: '€ 14,5 mld', label: 'Rentelasten in 2025', detail: '2,3% van het bbp: geld dat naar het verleden gaat, niet naar beleid.', bron: 'eurostat-edp' },
  { waarde: '€ 98,8 mld', label: 'Federale uitgaven 2025', detail: 'Waarvan € 53,4 mld doorstroomt naar andere overheden.', bron: 'rekenhof-183' },
  { waarde: '€ 179,9 mld', label: 'Federale overdrachten in 2025', detail: '8.993 posten in het nieuwe toelagenregister.', bron: 'bosa-register' },
  { waarde: '€ 50,2 mld', label: 'Vlaamse geconsolideerde schuld', detail: 'Eind 2025, € 8,4 mld meer dan een jaar eerder.', bron: 'vlaanderen-schuld' }
];

/* Waar gaat een euro overheidsuitgaven naartoe? Eurostat COFOG, 2024, in % van het bbp (totaal 54,1%). */
const GELD_FUNCTIES = {
  totaal: 54.1, jaar: 2024, bron: 'eurostat-cofog',
  posten: [
    ['Sociale bescherming', 20.4], ['Gezondheid', 8.0], ['Algemene diensten (incl. rente)', 7.1],
    ['Economische zaken', 6.4], ['Onderwijs', 6.3], ['Defensie', 1.3]
  ]
};

/* `soort`: 'data' = officiële bron of dataset, 'analyse' = duiding door media of anderen. */
const GELD_BRONNEN = {
  'eurostat-edp': { soort: 'data', titel: 'Tekort, schuld en rentelasten (gov_10dd_edpt1)', uitgever: 'Eurostat',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table', uitleg: 'De officiële Europese cijfers over tekort en schuld, bijgewerkt op 21 oktober 2026.' },
  'eurostat-cofog': { soort: 'data', titel: 'Overheidsuitgaven per functie (COFOG)', uitgever: 'Eurostat',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10a_exp/default/table', uitleg: 'Waar elke euro naartoe gaat, vergelijkbaar met andere Europese landen.' },
  'rekenhof-183': { soort: 'data', titel: '183e Boek, deel III: begrotingsbeleid van de federale overheid', uitgever: 'Rekenhof',
    url: 'https://www.ccrek.be/nl/publicatie/183e-boek-deel-iii', uitleg: 'De onafhankelijke controleur over de federale begroting en wat ze nalaat.' },
  'rekenhof-vlaams': { soort: 'data', titel: 'Onderzoek van de Vlaamse begroting voor 2027', uitgever: 'Rekenhof',
    url: 'https://www.ccrek.be/nl/publicatie/onderzoek-van-de-vlaamse-begroting-voor-2027', uitleg: 'Dezelfde kritische blik op de Vlaamse begroting.' },
  'bosa-begroting': { soort: 'data', titel: 'Begrijpbare begroting', uitgever: 'FOD BOSA',
    url: 'https://bosa.belgium.be/nl/themas/begroting-en-boek-houding/begrijpbare-begroting', uitleg: 'Interactieve overzichten van de federale begroting en wat er werkelijk werd uitgegeven.' },
  'bosa-register': { soort: 'data', titel: 'Federaal register van financiële overdrachten', uitgever: 'FOD BOSA',
    url: 'https://bosa.belgium.be/nl/themas/begroting-en-boek-houding/toelagen/federaal-register-van-financiele-overdrachten', uitleg: 'Welke subsidies en overdrachten de federale overheid doet, en aan wie.' },
  'vlaanderen-schuld': { soort: 'data', titel: 'De Vlaamse overheidsschuld', uitgever: 'Departement Financiën en Begroting',
    url: 'https://www.vlaanderen.be/departement-financien-en-begroting/financien/de-vlaamse-overheidsschuld/geconsolideerde-schuld', uitleg: 'De geconsolideerde schuld van de Vlaamse overheid, met het kas-, schuld- en waarborgrapport.' },
  'abb-lokaal': { soort: 'data', titel: 'Financiële tools en data voor lokale besturen', uitgever: 'Agentschap Binnenlands Bestuur',
    url: 'https://www.vlaanderen.be/lokaal-bestuur/financieel-beleid-en-beheer-bbc/financiele-tools-en-data', uitleg: 'Meerjarenplannen, jaarrekeningen en een financieel profiel per gemeente.' },
  'hrf-vergrijzing': { soort: 'data', titel: 'Jaarlijks verslag 2026 van de Studiecommissie voor de Vergrijzing', uitgever: 'Hoge Raad van Financiën',
    url: 'https://hogeraadvanfinancien.be/nl/publication/jaarlijks-verslag-2026-studiecommissie-voor-de-vergrijzing', uitleg: 'De lange termijn: wat pensioenen en zorg de komende decennia kosten.' },
  'vrt-bewakers': { soort: 'analyse', titel: 'Wie bewaakt de begroting?', uitgever: 'VRT NWS',
    url: 'https://www.vrt.be/vrtnws/nl/2026/06/12/bewakers-begroting/', uitleg: 'Legt uit welke instellingen de begroting controleren en wat ze zeggen.' },
  'vrt-nbb': { soort: 'analyse', titel: 'Nationale Bank over economie, begroting en prognoses', uitgever: 'VRT NWS',
    url: 'https://www.vrt.be/vrtnws/nl/2026/06/12/nationale-bank-over-economie-begroting-prognoses/', uitleg: 'Zonder bijkomende maatregelen loopt het tekort verder op.' },
  'vrt-toelagen': { soort: 'analyse', titel: 'Federale regering lanceert toelagenregister', uitgever: 'VRT NWS',
    url: 'https://www.vrt.be/vrtnws/nl/2026/07/17/toelagenregister-federale-regering-vincent-van-peteghem-politiek/', uitleg: 'Wat het nieuwe register toont, en wat nog niet.' }
};
