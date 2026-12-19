/*
 * De beleidsmatrix: zes programmarichtingen (rijen, uit config/programma.js) maal vijf
 * maatschappelijke beleidsdomeinen (kolommen). Elk kruispunt is een MOGELIJKE onderzoekslijn:
 * dezelfde structurele richting, toegepast in een concrete maatschappelijke context.
 * Geen standpunt, geen maatregel. `voorbeeld` verwijst naar een uitgewerkt beleidsexperiment.
 */
const DOMEINEN = [
  { id: 'onderwijs', naam: 'Onderwijs', icoon: 'muts' },
  { id: 'gezondheidszorg', naam: 'Gezondheidszorg', icoon: 'hartslag' },
  { id: 'economie', naam: 'Economie', icoon: 'groei' },
  { id: 'veiligheid', naam: 'Veiligheid', icoon: 'schild' },
  { id: 'mobiliteit', naam: 'Mobiliteit', icoon: 'trein' }
];

/* Sleutel: 'programmapunt|domein'. */
const KRUISPUNTEN = {
  'eerlijke-besluitvorming|onderwijs': ['Transparante toewijzingscriteria', 'Worden schoolplaatsen, werkingsmiddelen en directiebenoemingen toegekend volgens criteria die vooraf bekend waren?'],
  'eerlijke-besluitvorming|gezondheidszorg': ['Eerlijke toegang tot zorg', 'Zijn de criteria voor terugbetaling, erkenning en de volgorde op wachtlijsten vooraf bekend en controleerbaar?'],
  'eerlijke-besluitvorming|economie': ['Open subsidies en vergunningen', 'Krijgen ondernemers subsidies en vergunningen op basis van vooraf gepubliceerde criteria?'],
  'eerlijke-besluitvorming|veiligheid': ['Controleerbare benoemingen', 'Hoe worden leidinggevende functies bij politie en hulpdiensten ingevuld, en kan je dat nagaan?'],
  'eerlijke-besluitvorming|mobiliteit': ['Transparante projectkeuze', 'Waarom krijgt het ene infrastructuurproject voorrang op het andere?'],
  'open-bestuur|onderwijs': ['Begrijpelijk onderwijsbeleid', 'Eindtermen, hervormingen en adviezen in begrijpelijke taal, altijd met een link naar de bron.'],
  'open-bestuur|gezondheidszorg': ['Open kwaliteitsgegevens', 'Wachttijden en kwaliteitsindicatoren van zorginstellingen, met hun beperkingen erbij.'],
  'open-bestuur|economie': ['Zicht op lobbycontacten', 'Welke belangengroepen spraken met beleidsmakers voor een economische beslissing?'],
  'open-bestuur|veiligheid': ['Openheid met grenzen', 'Wat kan publiek over veiligheidsbeleid, en wat moet om goede redenen vertrouwelijk blijven?'],
  'open-bestuur|mobiliteit': ['Open mobiliteitsplannen', 'Plannen, studies en verkeerstellingen op één plaats, met hun status.'],
  'publiek-geld|onderwijs': ['Van werkingsmiddel tot klas', 'Welk deel van het onderwijsbudget komt in de klas terecht, en wat valt niet te volgen?'],
  'publiek-geld|gezondheidszorg': ['Zorguitgaven en resultaat', 'Wat kost een zorgprogramma, en wat levert het aantoonbaar op voor de gezondheid?'],
  'publiek-geld|economie': ['Steunmaatregelen nagaan', 'Wat kostten economische steunmaatregelen, en welke investeringen of banen volgden er?'],
  'publiek-geld|veiligheid': ['Middelen en effect', 'Hoe hangen budgetten voor veiligheid samen met gemeten resultaten?'],
  'publiek-geld|mobiliteit': ['Projectkosten volgen', 'Van begroting tot oplevering: wat kostte een project, en wat leverde het op?'],
  'participatieve-democratie|onderwijs': ['Leerlingen en ouders aan tafel', 'Leerlingen, ouders en leraren denken mee over hervormingen die hen raken.'],
  'participatieve-democratie|gezondheidszorg': ['De stem van patiënten', 'Ervaringen van patiënten en zorgverleners als volwaardige bron bij zorgbeleid.'],
  'participatieve-democratie|economie': ['Lokale economie samen vormgeven', 'Ondernemers en buurtbewoners wegen samen af hoe een handelskern ingericht wordt.'],
  'participatieve-democratie|veiligheid': ['Buurten die meedenken', 'Buurtbewoners brengen signalen over veiligheid aan, zonder dat het verklikken wordt.'],
  'participatieve-democratie|mobiliteit': ['Inspraak vóór de beslissing', 'Buurtbewoners worden gehoord voor een plan vastligt, niet erna.'],
  'slagkrachtige-overheid|onderwijs': ['Meer tijd voor onderwijs', 'Hoe geven we leraren meer tijd om daadwerkelijk les te geven?', 'meer-tijd-onderwijs'],
  'slagkrachtige-overheid|gezondheidszorg': ['Minder registratielast in de zorg', 'Zorgverleners besteden minder tijd aan dubbele registraties en meer aan patiënten.'],
  'slagkrachtige-overheid|economie': ['Eenmalige aanlevering voor ondernemers', 'Ondernemers leveren gegevens één keer aan, waar dat verantwoord kan.'],
  'slagkrachtige-overheid|veiligheid': ['Eenvoudiger aangifte', 'Een aangifte die je één keer doet, met een mens die je verder helpt.'],
  'slagkrachtige-overheid|mobiliteit': ['Snellere, zorgvuldige vergunningen', 'Kortere doorlooptijden voor infrastructuur, zonder inspraak of milieutoets over te slaan.'],
  'lerende-democratie|onderwijs': ['Hervormingen evalueren', 'Elke onderwijshervorming krijgt vooraf indicatoren en een publieke evaluatie.'],
  'lerende-democratie|gezondheidszorg': ['Leren van zorgbeleid', 'Doelen in de zorg worden opgevolgd en bijgestuurd op basis van resultaten.'],
  'lerende-democratie|economie': ['Beloftes over banen opvolgen', 'Aangekondigde banen en investeringen naast de werkelijke cijfers.'],
  'lerende-democratie|veiligheid': ['Wat werkt in veiligheid', 'Maatregelen worden geëvalueerd op hun effect, niet alleen op hun zichtbaarheid.'],
  'lerende-democratie|mobiliteit': ['Verkeersveiligheid opvolgen', 'Doelen voor verkeersveiligheid met een jaarlijkse, publieke opvolging.']
};

/*
 * Uitgewerkte beleidsexperimenten: de vijf systemen ondersteunen samen één vraag, elk vanuit hun eigen verantwoordelijkheid (config/systemen.js).
 * Hypothetisch: nog niet uitgevoerd.
 */
const BELEIDSEXPERIMENTEN = {
  'meer-tijd-onderwijs': {
    titel: 'Meer tijd voor onderwijs',
    soort: 'Een eerste hypothetisch beleidsexperiment',
    vraag: 'Hoe kunnen we leraren meer tijd geven om daadwerkelijk les te geven?',
    stappen: [
      ['fountain-of-love', 'Veranker de intentie: technologie dient de ontwikkeling van leerlingen en het welzijn van leerkrachten.'],
      ['lantern-library', 'Verzamel bestaande procedures, onderzoek naar werkbelasting, regelgeving en ervaringen van leraren. Maak onderscheid tussen bewijs en vermoedens, en bewaar wat het experiment leert, zodat volgende scholen niet vanaf nul beginnen.'],
      ['bee-hive', 'Laat leraren, directies, administratieve medewerkers, ouders, experten en ontwikkelaars samen mogelijke verbeteringen onderzoeken.'],
      ['trust-spine', 'Registreer voorstellen, afwegingen, kosten, beslissingen, goedkeuringen en resultaten, zodat iedereen kan nagaan wat er gebeurde.'],
      ['vioras', 'Zet de gekozen verbetering om in een werkstroom op school: wie doet wat en wanneer, met menselijke goedkeuring waar nodig.']
    ],
    resultaat: 'Een vereenvoudigde administratieve procedure, eerst getest binnen een beperkte context.',
    evaluatie: ['Tijdswinst', 'Kwaliteit', 'Privacy', 'Werkbelasting'],
    voorbehoud: 'Geen vooraf veronderstelde besparing. Het experiment moet aantonen of de verbetering daadwerkelijk werkt.'
  }
};
