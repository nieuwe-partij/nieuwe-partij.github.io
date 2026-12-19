/*
 * Het labo toetst zichzelf. Alles hier is ECHT: de werkelijke stand van het labo, geen voorbeeld.
 * Bouw geen schijntransparantie: wat ontbreekt, staat er ook.
 */
export const GOVERNANCE = {
  principesVersie: { versie: '1.1', datum: '2026-12-19', wat: 'Dertien principes, met praktijkvoorbeeld, reflectievraag, verwante principes en waarneembaar gedrag.' },

  /* Wijzigingen aan methode en principes. Nieuwste eerst. `door`: wie of welk proces. */
  wijzigingen: [
    { datum: '2026-12-19', wat: 'Labo-omgeving geopend: beleidslab, budgetverkenner, observatorium, principes en governance.', waarom: 'Een werkende demonstratie tonen in plaats van alleen een visie te beschrijven.', door: 'Initiatiefnemer, gebouwd met hulp van een AI-codeerassistent (Claude). Elke wijziging werd door de initiatiefnemer gevraagd en nagekeken.', invloed: 'Nieuwe onderdelen; de partijsite blijft ongewijzigd.' },
    { datum: '2026-12-19', wat: 'Relateren, toetsen en medieren uit elkaar gehaald in het experiment collectieve intelligentie.', waarom: 'Een idee kan het ene principe versterken en tegelijk spanning geven met een ander.', door: 'Initiatiefnemer', invloed: 'Groepen bijdragen tonen nu ook spanningen en een voorstel tot mediatie.' },
    { datum: '2026-12-19', wat: 'Praktijkvoorbeelden toegevoegd aan de dertien principes.', waarom: 'Principes werden te abstract gevonden.', door: 'Initiatiefnemer', invloed: 'Geen wijziging aan de betekenis van de principes.' },
    { datum: '2026-12-19', wat: 'Dertien principes vastgelegd als ethisch kompas (versie 1.0).', waarom: 'Een gedeelde waardenbasis voor programma en laboratorium.', door: 'Initiatiefnemer', invloed: 'Basis voor alle verdere toetsing.' }
  ],

  datasets: [
    { naam: 'Dertien principes', herkomst: 'geverifieerd', uitleg: 'Vastgelegd door het initiatief zelf; dit is onze eigen tekst.', pad: 'config/principes.js' },
    { naam: 'Verkiezingsregels en drempels', herkomst: 'geverifieerd', uitleg: 'FOD Binnenlandse Zaken, zoals ze golden voor 2024. Nog niet nagekeken voor 2029.', pad: 'config/verkiezingen.js' },
    { naam: 'Gemeenten en kieskringen', herkomst: 'onzeker', uitleg: 'Uit Wikidata, niet officieel gecontroleerd.', pad: 'data/gemeenten-kieskringen.js' },
    { naam: 'Scenario\'s van het beleidslab', herkomst: 'fictief', uitleg: 'Vooraf geschreven voorbeelden.', pad: 'lab/data/scenarios.js' },
    { naam: 'Mobiliteitsproject Voorbeeldegem', herkomst: 'fictief', uitleg: 'Verzonnen gemeente en bedragen.', pad: 'lab/data/budget.js' },
    { naam: 'Beloftes in het observatorium', herkomst: 'fictief', uitleg: 'Verzonnen beloftes, in dezelfde verzonnen gemeente.', pad: 'lab/data/beloftes.js' },
    { naam: 'Bijdragen van burgers', herkomst: 'fictief', uitleg: 'Verzonnen bijdragen; er worden nog geen echte bijdragen verzameld.', pad: 'data/fictief-bijdragen.js' }
  ],

  ai: {
    stand: 'Er draait geen AI-model. Alle "AI-uitvoer" komt van een deterministische demo-adapter: vooraf geschreven tekst of een eenvoudige woordvergelijking.',
    regels: [
      'Elke capability heeft een contract: vaste invoer, vaste uitvoer, vaste grenzen.',
      'Elke uitvoer is een voorstel en draagt het label "Gesimuleerde AI".',
      'Een mens keurt goed of betwist; zonder dat blijft de status "voorstel".',
      'Geen API-sleutels in de code, geen externe gegevensverwerking.'
    ],
    voorwaarden: [
      'Een rechtsgrond en een privacyverklaring, want politieke voorkeur is een bijzondere categorie persoonsgegevens onder de AVG.',
      'Een beoordeling onder de Europese AI-verordening en de regels voor politieke reclame.',
      'Een publieke beslissing, gemotiveerd en in deze historiek opgenomen.',
      'Geen gevoelige bijdragen naar een externe provider zonder die waarborgen.'
    ]
  },

  verantwoordelijk: [
    ['Inhoud en principes', 'De initiatiefnemer. Er zijn nog geen leden, organen of statuten.'],
    ['Code en publicatie', 'De initiatiefnemer, via de openbare broncode op GitHub.'],
    ['Onafhankelijke controle', 'Bestaat nog niet. Dat is een bekende tekortkoming.']
  ],

  beperkingen: [
    'Eén initiatiefnemer beslist vandaag over alles; er is geen onafhankelijk toezicht.',
    'Er worden geen echte bijdragen verzameld, dus collectieve intelligentie is nog niet getest met echte mensen.',
    'De scenario\'s zijn vooraf geschreven; het beleidslab analyseert je vraag niet echt.',
    'De woordvergelijking herkent alleen onderwerpen uit twee scenario\'s en drie programmapunten.',
    'Toegankelijkheid is nagekeken met toetsenbord en in donkere modus, niet met een schermlezer of door een externe audit.'
  ],

  /* Wat we ontvingen en corrigeerden. Leeg is een eerlijk antwoord. */
  correcties: [],

  verbeterpunten: [
    'Een onafhankelijke lezer of reviewcommissie aanstellen.',
    'Een privacyverklaring en beveiligde opslag, zodat echte bijdragen mogelijk worden.',
    'Echte, openbare begrotingsdata van één gemeente in de budgetverkenner.',
    'Een toegankelijkheidsaudit met een schermlezer.',
    'Een procedure voor bezwaar met termijnen en een publiek antwoord.'
  ]
};
