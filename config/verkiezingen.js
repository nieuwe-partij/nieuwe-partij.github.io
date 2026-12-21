/*
 * Verkiezingsvereisten. Gebaseerd op de verkiezingen van 9 juni 2024; de FOD werkt
 * de uitleg bij voor 2029. Controleer alles opnieuw zodra die versie verschijnt.
 */
const REGELS_GELDIG_VOOR = 'de verkiezingen van 2024';

/* Kieskringen met het aantal vereiste kiezershandtekeningen. null = niet van toepassing. */
const KK = {
  ANT: { n: 'Antwerpen', kamer: 500, vlaams: 500, senaat: null },
  OVL: { n: 'Oost-Vlaanderen', kamer: 500, vlaams: 500, senaat: null },
  WVL: { n: 'West-Vlaanderen', kamer: 500, vlaams: 500, senaat: null },
  VBR: { n: 'Vlaams-Brabant', kamer: 500, vlaams: 500, senaat: null },
  LIM: { n: 'Limburg', kamer: 400, vlaams: 400, senaat: null },
  BRU: { n: 'Brussel-Hoofdstad', kamer: 500, vlaams: null, senaat: null },
  HEN: { n: 'Henegouwen', kamer: 500, vlaams: null, senaat: null },
  LUI: { n: 'Luik', kamer: 500, vlaams: null, senaat: null },
  NAM: { n: 'Namen', kamer: 400, vlaams: null, senaat: null },
  WBR: { n: 'Waals-Brabant', kamer: 200, vlaams: null, senaat: null },
  LUX: { n: 'Luxemburg', kamer: 200, vlaams: null, senaat: null }
};
const DREMPEL_BRON = { kamer: 'fod-kamer', vlaams: 'fod-vlaams', senaat: 'senaat-afschaffing' };
const VERKIEZING_NAAM = { kamer: 'Kamer', vlaams: 'Vlaams Parlement', senaat: 'Senaat' };

/*
 * De Senaat wordt sinds 2014 niet meer rechtstreeks verkozen: er zijn geen lijsten en geen
 * handtekeningen. De zetels volgen uit de uitslag van de deelstaatparlementen en de Kamer.
 */
const SENAAT_NOOT = 'De Senaat wordt sinds 2014 niet meer rechtstreeks verkozen. Er zijn geen lijsten en geen handtekeningen nodig: deelstaatparlementen duiden senatoren aan, en de overige zetels volgen uit de uitslag van de Kamer. Bovendien zette de Senaat in april 2026 de eerste stap naar zijn eigen afschaffing. We doen hier dus geen verloren moeite: wie de Kamer en het Vlaams Parlement haalt, krijgt vanzelf een plaats in de Senaat zolang die bestaat.';

/*
 * Geverifieerde steun: alleen handtekeningen die werkelijk geldig zijn
 * (geteld in Martine of door de gemeente gecontroleerd). Nooit schattingen.
 * Voorbeeld: { stand: { ANT: 12 }, bijgewerkt: '2027-03-01', bron: 'Martine-teller' }
 */
const GEVERIFIEERD = { stand: {}, bijgewerkt: null, bron: null };

/* Officiële Martine-links per kieskring, zodra de lijsten daar aangemaakt zijn. */
const MARTINE = {};

/*
 * Vereisten. status: 'open' | 'bezig' | 'gedaan' (de werkelijke stand bij ons).
 * Pas de status hier aan; bezoekers kunnen hem niet wijzigen.
 */
/*
 * Vereisten. `soort`: 'wettelijk' = de wet legt het op; 'eigen' = we leggen het onszelf op.
 * Twee verschillende soorten grenzen, dus ook zichtbaar verschillend.
 */
const SOORTEN = {
  wettelijk: { label: 'Wettelijk verplicht', uitleg: 'Opgelegd door de kieswet, de GDPR of andere regelgeving.' },
  eigen: { label: 'Zelf opgelegd', uitleg: 'Een afspraak die we onszelf opleggen, vastgelegd in onze statuten.' }
};

const VEREISTEN = [
  { id: 'organisatie', titel: 'Organisatie en juridische mijlpalen', icoon: 'oog', items: [
    { id: 'naam', soort: 'wettelijk', tekst: 'Definitieve naam en letterwoord', detail: 'Het letterwoord boven de lijst telt maximaal 18 tekens.', bron: 'fod-kamer', status: 'open' },
    { id: 'structuur', soort: 'eigen', tekst: 'Juridische structuur oprichten', detail: 'Een vzw of feitelijke vereniging. Wettelijk niet verplicht om op te komen; wij willen het wel, voor rekeningen, giften en heldere verantwoording.', status: 'open' },
    { id: 'privacy', soort: 'wettelijk', tekst: 'Privacyverklaring en gegevensverwerking', detail: 'Politieke voorkeur is een bijzondere categorie persoonsgegevens onder de GDPR. Verplicht zodra we gegevens verzamelen.', status: 'open' },
    { id: 'backend', soort: 'eigen', tekst: 'Beveiligde opslag voor steunbetuigingen', detail: 'Met bevestiging per e-mail en een duidelijke rechtsgrond.', status: 'open' }]},
  { id: 'kandidaten', titel: 'Kandidaten per kieskring (Kamer)', icoon: 'handtekening', items: [
    { id: 'aantal', soort: 'wettelijk', tekst: 'Minstens 1 titularis en 6 opvolgers', detail: 'Het maximum aantal titularissen verschilt per kieskring: van 4 (Luxemburg) tot 24 (Antwerpen).', bron: 'fod-kamer', status: 'open' },
    { id: 'opvolgers', soort: 'wettelijk', tekst: 'Opvolgers: hoogstens de helft van de titularissen plus één', detail: 'Naar boven afgerond en altijd minstens 6. Niemand staat tegelijk als titularis en als opvolger.', bron: 'fod-kamer', status: 'open' },
    { id: 'gender', soort: 'wettelijk', tekst: 'Gendervoorwaarden', detail: 'De eerste twee kandidaten zijn niet van hetzelfde geslacht; titularissen en opvolgers zijn elk evenwichtig verdeeld.', bron: 'fod-kamer', status: 'open' },
    { id: 'verkiesbaar', soort: 'wettelijk', tekst: 'Verkiesbaarheid van elke kandidaat', detail: 'Belg, in België wonend, minstens 18 jaar. Niemand staat dezelfde dag op lijsten voor verschillende parlementen.', bron: 'fod-kamer', status: 'open' },
    { id: 'indieners', soort: 'wettelijk', tekst: 'Drie kandidaten aanduiden die de lijst indienen', detail: 'Hun namen staan in de bewilliging.', bron: 'fod-kamer', status: 'open' }]},
  { id: 'handtekeningen', titel: 'Voordrachtshandtekeningen', icoon: 'grafiek', items: [
    { id: 'martine', soort: 'wettelijk', tekst: 'Lijsten aanmaken in Martine', detail: 'De onlinetoepassing van FOD Binnenlandse Zaken. Zonder lijst in Martine geen digitale handtekeningen.', bron: 'fod-kandidaat', status: 'open' },
    { id: 'drempel', soort: 'wettelijk', tekst: 'Drempel halen in elke kieskring waar we opkomen', detail: 'Kamer: 500 kiezers in de grote kieskringen, 400 in Limburg en Namen, 200 in Waals-Brabant en Luxemburg. Of de steun van 3 uittredende Kamerleden.', bron: 'fod-kamer', status: 'open' },
    { id: 'vlaams', soort: 'wettelijk', tekst: 'Vlaams Parlement', detail: '500 kiezers per kieskring, 400 in Limburg, of de steun van 2 uittredende leden.', bron: 'fod-vlaams', status: 'open' },
    { id: 'europees', soort: 'wettelijk', tekst: 'Europees Parlement', detail: '5.000 kiezers voor het Nederlandstalig kiescollege, of 5 uittredende federale parlementsleden.', bron: 'fod-europees', status: 'open' },
    { id: 'papier', soort: 'wettelijk', tekst: 'Papieren handtekeningen laten controleren', detail: 'Het gemeentebestuur kijkt ze na; daarna worden ze aan de lijst in Martine toegevoegd.', bron: 'fod-kamer', status: 'open' }]},
  { id: 'eigen', titel: 'Wat we onszelf opleggen', icoon: 'kompas', statuten: true,
    intro: 'Naast wat de wet vraagt, binden we onszelf aan afspraken die in onze statuten komen. Niemand verplicht ons ertoe. Ze volgen uit onze principes, en wie wil, kan ons eraan houden.',
    items: [
    { id: 'statuten', soort: 'eigen', tekst: 'Statuten volgens het soevereiniteitskompas', detail: 'We vertrekken van een bestaand en uitgewerkt statutenmodel, en passen het aan voor een partij.', status: 'bezig' },
    { id: 'rollen', soort: 'eigen', tekst: 'Drie rollen, één evenwicht', detail: 'Een Algemene Vergadering, een onafhankelijk Steering Committee en een Raad van Bestuur. Geen orgaan controleert of legitimeert zichzelf.', status: 'open' },
    { id: 'geld', soort: 'eigen', tekst: 'Geld geeft geen macht', detail: 'Lidgeld en giften maken de werking mogelijk en geven nooit extra stemrecht of invloed. Lid worden kan ongeacht je financiële draagkracht.', status: 'open' },
    { id: 'zelfcorrectie', soort: 'eigen', tekst: 'Zelfcorrectie en noodrem', detail: 'Bij structurele afwijking van onze principes volgt een herijking door de leden; faalt die, dan een vooraf vastgelegde onafhankelijke gerechtelijke toets.', status: 'open' },
    { id: 'openbaar', soort: 'eigen', tekst: 'Openbare opvolging', detail: 'Wat we beloven en hoe ver we staan, is publiek te volgen op deze pagina.', status: 'bezig' }]}
];

/* Deadlines. `datum` alleen als ze vastligt; anders een omschrijving. `onzeker`: een scenario, geen vastgelegde datum. */
const DEADLINES = [
  { wat: 'Vervroegde verkiezingen?', wanneer: '2027?', onzeker: true,
    uitleg: 'Niets wijst er officieel op, en toch sluiten we het niet uit. Een nieuwe partij op drie maanden tijd op het stembiljet krijgen leek lang onhaalbaar. Met AI willen we aantonen dat het vandaag plots wel realistisch is. We zetten ons klaar in de startblokken.' },
  { wat: 'Verkiezingen voor Kamer, Vlaams en Europees Parlement', wanneer: '2029, datum nog niet officieel bekend', vast: false },
  { wat: 'Lijsten indienen', wanneer: 'Uiterlijk de 56e dag voor de verkiezingen, om 12 uur (in 2024: zaterdag 13 april)', bron: 'fod-kamer', vast: false },
  { wat: 'Verkiezingsuitgaven aangeven', wanneer: 'Binnen 45 dagen na de verkiezingen; giften vanaf 125 euro registreren', bron: 'fod-kamer', vast: false }
];

/*
 * Vormen van steun, van vrijblijvend tot rechtsgeldig. `beschikbaar` = werkt vandaag echt.
 * `kanaal: 'mail'` = loopt via het contactadres in PARTIJ.contact (geen formulier, geen opslag op de site).
 */
const STEUNVORMEN = [
  { id: 'interesse', titel: 'Contact opnemen', uitleg: 'Een vraag stellen, op de hoogte blijven of laten weten dat je wil meehelpen. Per e-mail.', gewicht: 'Geen verplichting. We gebruiken je adres enkel om te antwoorden.', beschikbaar: true, kanaal: 'mail' },
  { id: 'belofte', titel: 'Een steunbelofte geven', uitleg: 'Laten weten dat je onze lijst wil steunen, zodat we je de officiële link kunnen sturen.', gewicht: 'Telt niet wettelijk mee.', beschikbaar: false },
  { id: 'lid', titel: 'Lid worden', uitleg: 'Mee beslissen over de partij zodra er statuten en een ledenwerking zijn.', gewicht: 'Kan pas na de oprichting.', beschikbaar: false },
  { id: 'vrijwilliger', titel: 'Vrijwilliger worden', uitleg: 'Mee handtekeningen verzamelen, teksten schrijven of het laboratorium helpen.', gewicht: 'Geen verplichting.', beschikbaar: false },
  { id: 'voordracht', titel: 'Een voordrachtshandtekening', uitleg: 'Je officiële steun voor onze lijst in jouw kieskring: online in Martine, de toepassing van FOD Binnenlandse Zaken, of op papier.', gewicht: 'Rechtsgeldig; wordt door de overheid gecontroleerd.', beschikbaar: false, wettelijk: true }
];
