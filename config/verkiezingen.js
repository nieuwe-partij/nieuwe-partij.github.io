/*
 * Verkiezingsvereisten. Gebaseerd op de verkiezingen van 9 juni 2024; de FOD werkt
 * de uitleg bij voor 2029. Controleer alles opnieuw zodra die versie verschijnt.
 */
const REGELS_GELDIG_VOOR = 'de verkiezingen van 2024';

/* Kieskringen met het aantal vereiste kiezershandtekeningen. null = niet van toepassing. */
const KK = {
  ANT: { n: 'Antwerpen', kamer: 500, vlaams: 500 },
  OVL: { n: 'Oost-Vlaanderen', kamer: 500, vlaams: 500 },
  WVL: { n: 'West-Vlaanderen', kamer: 500, vlaams: 500 },
  VBR: { n: 'Vlaams-Brabant', kamer: 500, vlaams: 500 },
  LIM: { n: 'Limburg', kamer: 400, vlaams: 400 },
  BRU: { n: 'Brussel-Hoofdstad', kamer: 500, vlaams: null },
  HEN: { n: 'Henegouwen', kamer: 500, vlaams: null },
  LUI: { n: 'Luik', kamer: 500, vlaams: null },
  NAM: { n: 'Namen', kamer: 400, vlaams: null },
  WBR: { n: 'Waals-Brabant', kamer: 200, vlaams: null },
  LUX: { n: 'Luxemburg', kamer: 200, vlaams: null }
};
const DREMPEL_BRON = { kamer: 'fod-kamer', vlaams: 'fod-vlaams' };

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
const VEREISTEN = [
  { id: 'organisatie', titel: 'Organisatie en juridische mijlpalen', icoon: 'oog', items: [
    { id: 'naam', tekst: 'Definitieve naam en letterwoord', detail: 'Het letterwoord boven de lijst telt maximaal 18 tekens.', bron: 'fod-kamer', status: 'open' },
    { id: 'structuur', tekst: 'Juridische structuur oprichten', detail: 'Een vzw of feitelijke vereniging. Niet verplicht om op te komen, wel nodig voor rekeningen, giften en latere partijfinanciering.', status: 'open' },
    { id: 'privacy', tekst: 'Privacyverklaring en gegevensverwerking', detail: 'Politieke voorkeur is een bijzondere categorie persoonsgegevens onder de GDPR. Nodig voor we gegevens verzamelen.', status: 'open' },
    { id: 'backend', tekst: 'Beveiligde opslag voor steunbetuigingen', detail: 'Met bevestiging per e-mail en een duidelijke rechtsgrond.', status: 'open' }]},
  { id: 'kandidaten', titel: 'Kandidaten per kieskring (Kamer)', icoon: 'handtekening', items: [
    { id: 'aantal', tekst: 'Minstens 1 titularis en 6 opvolgers', detail: 'Het maximum aantal titularissen verschilt per kieskring: van 4 (Luxemburg) tot 24 (Antwerpen).', bron: 'fod-kamer', status: 'open' },
    { id: 'opvolgers', tekst: 'Opvolgers: hoogstens de helft van de titularissen plus één', detail: 'Naar boven afgerond en altijd minstens 6. Niemand staat tegelijk als titularis en als opvolger.', bron: 'fod-kamer', status: 'open' },
    { id: 'gender', tekst: 'Gendervoorwaarden', detail: 'De eerste twee kandidaten zijn niet van hetzelfde geslacht; titularissen en opvolgers zijn elk evenwichtig verdeeld.', bron: 'fod-kamer', status: 'open' },
    { id: 'verkiesbaar', tekst: 'Verkiesbaarheid van elke kandidaat', detail: 'Belg, in België wonend, minstens 18 jaar. Niemand staat dezelfde dag op lijsten voor verschillende parlementen.', bron: 'fod-kamer', status: 'open' },
    { id: 'indieners', tekst: 'Drie kandidaten aanduiden die de lijst indienen', detail: 'Hun namen staan in de bewilliging.', bron: 'fod-kamer', status: 'open' }]},
  { id: 'handtekeningen', titel: 'Voordrachtshandtekeningen', icoon: 'grafiek', items: [
    { id: 'martine', tekst: 'Lijsten aanmaken in Martine', detail: 'De onlinetoepassing van FOD Binnenlandse Zaken. Zonder lijst in Martine geen digitale handtekeningen.', bron: 'fod-kandidaat', status: 'open' },
    { id: 'drempel', tekst: 'Drempel halen in elke kieskring waar we opkomen', detail: 'Kamer: 500 kiezers in de grote kieskringen, 400 in Limburg en Namen, 200 in Waals-Brabant en Luxemburg. Of de steun van 3 uittredende Kamerleden.', bron: 'fod-kamer', status: 'open' },
    { id: 'vlaams', tekst: 'Vlaams Parlement', detail: '500 kiezers per kieskring, 400 in Limburg, of de steun van 2 uittredende leden.', bron: 'fod-vlaams', status: 'open' },
    { id: 'europees', tekst: 'Europees Parlement', detail: '5.000 kiezers voor het Nederlandstalig kiescollege, of 5 uittredende federale parlementsleden.', bron: 'fod-europees', status: 'open' },
    { id: 'papier', tekst: 'Papieren handtekeningen laten controleren', detail: 'Het gemeentebestuur kijkt ze na; daarna worden ze aan de lijst in Martine toegevoegd.', bron: 'fod-kamer', status: 'open' }]}
];

/* Deadlines. `datum` alleen als ze vastligt; anders een omschrijving. */
const DEADLINES = [
  { wat: 'Verkiezingen voor Kamer, Vlaams en Europees Parlement', wanneer: '2029, datum nog niet officieel bekend', vast: false },
  { wat: 'Lijsten indienen', wanneer: 'Uiterlijk de 56e dag voor de verkiezingen, om 12 uur (in 2024: zaterdag 13 april)', bron: 'fod-kamer', vast: false },
  { wat: 'Verkiezingsuitgaven aangeven', wanneer: 'Binnen 45 dagen na de verkiezingen; giften vanaf 125 euro registreren', bron: 'fod-kamer', vast: false }
];

/*
 * Vormen van steun, van vrijblijvend tot rechtsgeldig. `beschikbaar` = werkt vandaag echt.
 */
const STEUNVORMEN = [
  { id: 'interesse', titel: 'Interesse tonen', uitleg: 'Op de hoogte blijven van de oprichting.', gewicht: 'Geen verplichting.', beschikbaar: false },
  { id: 'belofte', titel: 'Een steunbelofte geven', uitleg: 'Laten weten dat je onze lijst wil steunen, zodat we je de officiële link kunnen sturen.', gewicht: 'Telt niet wettelijk mee.', beschikbaar: false },
  { id: 'lid', titel: 'Lid worden', uitleg: 'Mee beslissen over de partij zodra er statuten en een ledenwerking zijn.', gewicht: 'Kan pas na de oprichting.', beschikbaar: false },
  { id: 'vrijwilliger', titel: 'Vrijwilliger worden', uitleg: 'Mee handtekeningen verzamelen, teksten schrijven of het laboratorium helpen.', gewicht: 'Geen verplichting.', beschikbaar: false },
  { id: 'voordracht', titel: 'Een voordrachtshandtekening', uitleg: 'Je officiële steun voor onze lijst in jouw kieskring, via Martine of op papier.', gewicht: 'Rechtsgeldig; wordt door de overheid gecontroleerd.', beschikbaar: false, wettelijk: true }
];
