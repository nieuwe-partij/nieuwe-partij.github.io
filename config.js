/*
 * config.js: de identiteit van de partij en de eerlijke stand van zaken.
 *
 * Inhoud staat in config/:
 *   config/principes.js     de dertien principes (ethisch kompas)
 *   config/programma.js     de zes programmapunten en de spanningen
 *   config/onderzoek.js     de onderzoekslijnen van het Open Laboratorium
 *   config/verkiezingen.js  drempels, vereisten, mijlpalen, deadlines, tellingen
 *   config/bronnen.js       officiële bronnen met raadplegingsdatum
 *
 * Verzin hier niets: zet enkel wat werkelijk zo is.
 */
const PARTIJ = {
  naam: 'Een levende democratie',   // werktitel; definitieve naam nog niet gekozen
  letterwoord: null,                // max. 18 tekens op het stembiljet; nog niet gekozen
  initiaal: 'L',                    // letter in het logo zolang er geen logo is
  logo: 'img/logo.svg',             // voorlopig beeldmerk (richting B), gegenereerd door scripts/logo.mjs; null = initiaal
  kleur: '#1f5a52',                 // groen: groei, zorg, natuur
  blauw: '#2D85C3',                 // blauw: vertrouwen, openheid; samen met groen de blend
  accent: '#e07a4a',                // accentkleur voor wat aandacht vraagt
  labKleur: '#1d4f86',              // diepblauw: eigen karakter van het Open Laboratorium
  contact: 'yves@impute.be',        // e-mailadres; null = nog niet beschikbaar
  status: 'in oprichting',          // werkelijke juridische status
  motto: 'Ik mag zijn wie ik ben, en ik gun jou hetzelfde.',
  laatsteActualisatie: '2026-12-19' // datum waarop deze site inhoudelijk werd nagekeken
};

/*
 * Wat er technisch klaar is. Zolang `backend` null is, verzamelt de site
 * geen persoonsgegevens: formulieren draaien in demonstratiemodus.
 */
const TECHNIEK = {
  backend: null,           // URL van een API met privacyverklaring en rechtsgrond, of null
  privacyverklaring: null, // URL, of null
  /* De symbolische euro (Teken › Met € 1): een lege rekening, geopend voor dit experiment.
   * `mededeling`: de vrije mededeling; de site zet er de gekozen gemeente achter (indicatief, per kieskring).
   * Met een gemeente maakt de browser zelf de betaalcode (js/betaalcode.js). Zonder gemeente, of zonder JavaScript,
   * toont de site `code.beeld`: dezelfde overschrijving, met de mededeling zonder gemeente.
   * Met `echt` op false toont de site de noot "Illustratief prototype" bij dat beeld. */
  betaling: {
    iban: 'BE83 3632 8308 2315', bank: 'ING', naam: 'Yves Langeraert', bedrag: 1, mededeling: 'Nieuwe partij - steunbelofte',
    code: { beeld: 'img/betaalcode.png', echt: true }
  },
  broncode: 'https://github.com/nieuwe-partij/nieuwe-partij.github.io',
  licentie: 'https://github.com/nieuwe-partij/nieuwe-partij.github.io/blob/main/LICENSE.md',
  sjabloon: 'https://github.com/nieuwe-partij/template'
};

/*
 * Zelfreflectie: wat we willen, wat er al is, en wat nog niet.
 * Elk item: [tekst, status, link?] met status 'gedaan' | 'bezig' | 'open'; `link` is optioneel.
 */
const TRANSPARANTIE = [
  { id: 'intenties', titel: 'Onze intenties', items: [
    ['Een partij oprichten die opkomt bij de federale, Vlaamse en Europese verkiezingen van 2029.', 'open'],
    ['Een programma rond eerlijke besluitvorming, open bestuur en een lerende democratie.', 'bezig'],
    ['Een Open Laboratorium waar de concrete invulling van ons programma samen met burgers groeit.', 'bezig'],
    ['De huidige publieke geldstromen analyseren: wat zouden we overnemen?', 'bezig']]},
  { id: 'gerealiseerd', titel: 'Wat er vandaag al is', items: [
    ['Een gedachtegoed en dertien principes.', 'gedaan'],
    ['Zes programmarichtingen, nog geen uitgewerkte beleidsvoorstellen.', 'gedaan'],
    ['Deze website, als open broncode.', 'gedaan'],
    ['Een werkend prototype voor collectieve intelligentie, met fictieve bijdragen.', 'gedaan'],
    ['Eerste kerncijfers over publieke geldstromen, telkens met bron, en een demonstratie van de keten met fictieve gegevens.', 'gedaan'],
    ['Een contactadres waarop je ons echt bereikt.', 'gedaan']]},
  { id: 'open-vragen', titel: 'Wat nog openstaat', items: [
    ['Definitieve naam en letterwoord.', 'open'],
    ['Logo en visuele identiteit: voorlopig gekozen voor de spiraal van dertien. De definitieve keuze maken we samen met de leden.', 'bezig', 'ontwerp/identiteit.html'],
    ['Juridische structuur (vzw of feitelijke vereniging) en statuten, vertrekkend van het soevereiniteitskompas.', 'bezig'],
    ['Kandidaten en lijsttrekkers per kieskring.', 'open'],
    ['Concrete beleidsvoorstellen per programmapunt: een eerste ontwerpvoorstel per richting, nog te toetsen op haalbaarheid, kostprijs en impact.', 'bezig'],
    ['Klassieke beleidsdomeinen (onderwijs, gezondheidszorg, economie, veiligheid, mobiliteit) vanuit hetzelfde gedachtegoed: een beleidsmatrix met één uitgewerkt voorbeeld.', 'bezig'],
    ['De precieze verkiezingsregels en datum voor 2029.', 'open']]},
  { id: 'beperkingen', titel: 'Wat deze website nog niet kan', items: [
    ['Er is geen backend: formulieren verzamelen niets en tellen niets. Contact verloopt voorlopig per e-mail.', 'open'],
    ['De itsme-route is een demonstratie zonder echte authenticatie.', 'open'],
    ['Er zijn nog geen geverifieerde steunbetuigingen om te tonen.', 'open'],
    ['De gemeentelijst komt uit Wikidata en is niet officieel gecontroleerd.', 'open']]}
];
