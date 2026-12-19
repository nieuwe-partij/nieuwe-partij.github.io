/*
 * config.js: alles wat je aanpast om deze site voor je eigen partij te gebruiken.
 * De pagina (index.html) leest enkel deze waarden; je hoeft de HTML niet te doorzoeken.
 */
const PARTIJ={
  naam:'Nieuwe Partij',        // naam of werktitel, verschijnt overal op de site
  initiaal:'N',                // letter in het logo
  kleur:'#2338c9',             // hoofdkleur
  accent:'#ff5a3c',            // accentkleur (knoppen, drempel gehaald)
  contact:'info@voorbeeld.be'  // contactadres in de footer
};

/* ---------- Wettelijke drempels (FOD Binnenlandse Zaken, verkiezingen 2024) ---------- */
const KK={
  ANT:{n:'Antwerpen',kamer:500,vlaams:500},OVL:{n:'Oost-Vlaanderen',kamer:500,vlaams:500},
  WVL:{n:'West-Vlaanderen',kamer:500,vlaams:500},VBR:{n:'Vlaams-Brabant',kamer:500,vlaams:500},
  LIM:{n:'Limburg',kamer:400,vlaams:400},BRU:{n:'Brussel-Hoofdstad',kamer:500,vlaams:null},
  HEN:{n:'Henegouwen',kamer:500,vlaams:null},LUI:{n:'Luik',kamer:500,vlaams:null},
  NAM:{n:'Namen',kamer:400,vlaams:null},WBR:{n:'Waals-Brabant',kamer:200,vlaams:null},
  LUX:{n:'Luxemburg',kamer:200,vlaams:null}};
/* Voorbeeldcijfers: vervang door echte tellingen (databank of Martine). */
const VOORBEELD={ANT:212,OVL:388,WVL:131,VBR:507,LIM:96,BRU:174,HEN:22,LUI:41,NAM:18,WBR:63,LUX:9};
/* Officiële Martine-links per kieskring, in te vullen zodra de lijsten aangemaakt zijn. */
const MARTINE={};

const CHECK=[
 {g:'Partij en lijst',items:[
  ['naam','Naam en letterwoord vastleggen','Het letterwoord boven de lijst telt maximaal 18 tekens.'],
  ['vzw','Juridische structuur oprichten','Een vzw of feitelijke vereniging. Niet verplicht om op te komen, wel nodig voor rekeningen, giften en later partijfinanciering.'],
  ['martine','Lijsten aanmaken in Martine','De onlinetoepassing van FOD Binnenlandse Zaken. Zonder lijst in Martine geen digitale handtekeningen.'],
  ['indieners','Drie kandidaten aanduiden die de lijst indienen','Hun namen staan in de bewilliging.']]},
 {g:'Kandidaten per kieskring (Kamer)',items:[
  ['min','Minstens 1 titularis en 6 opvolgers','Maximum titularissen verschilt: van 4 (Luxemburg) tot 24 (Antwerpen).'],
  ['opv','Opvolgers: hoogstens de helft van de titularissen plus één','Naar boven afgerond, en altijd minstens 6. Niemand staat tegelijk als titularis en opvolger.'],
  ['gender','Gendervoorwaarden','De eerste twee kandidaten zijn niet van hetzelfde geslacht; titularissen en opvolgers zijn elk evenwichtig verdeeld.'],
  ['voorw','Kandidaten voldoen aan de verkiesbaarheid','Belg, in België wonend, minstens 18 jaar. Niemand staat op dezelfde dag op twee lijsten voor verschillende parlementen.']]},
 {g:'Handtekeningen',items:[
  ['drempel','Drempel halen in elke kieskring waar we opkomen','Kamer: 500 in Antwerpen, Oost- en West-Vlaanderen, Vlaams-Brabant, Brussel, Henegouwen en Luik; 400 in Limburg en Namen; 200 in Waals-Brabant en Luxemburg.'],
  ['alt','Of: steun van drie uittredende Kamerleden','Een alternatief voor de kiezershandtekeningen. Voor het Vlaams Parlement volstaan twee uittredende leden.'],
  ['kiezer','Elke ondertekenaar is kiezer in die kieskring','Kandidaten mogen mee tekenen en tellen mee.'],
  ['papier','Papieren handtekeningen laten controleren','Het gemeentebestuur kijkt ze na; daarna worden ze aan de lijst in Martine toegevoegd.']]},
 {g:'Indienen en daarna',items:[
  ['deadline','Indienen tegen de 56e dag voor de verkiezingen','In 2024 was dat zaterdag 13 april, 12 uur (online). Op papier bij het kieskringhoofdbureau.'],
  ['nummer','Lijstnummer en volgorde opvolgen','Nieuwe partijen krijgen hun nummer bij loting.'],
  ['uitgaven','Verkiezingsuitgaven aangeven','Binnen 45 dagen na de verkiezingen; giften vanaf 125 euro registreren.']]}];
