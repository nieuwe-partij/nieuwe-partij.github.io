/*
 * Zelfreflectie: hoe het labo scoort op zijn eigen dertien principes.
 * Geschreven bij de oplevering van versie 1 (2026-12-19). Eerlijk boven gunstig.
 * `oordeel`: 'goed' | 'deels' | 'zwak'.
 */
export const REFLECTIE = [
  { id: 'waarheid', oordeel: 'deels', bevinding: 'Alles draagt een herkomstlabel en bronnen vermelden hun beperking. Maar de bronnen zijn bijna allemaal fictief, en één wettelijk principe is niet opnieuw nagekeken.' },
  { id: 'vrijheid', oordeel: 'goed', bevinding: 'Geen account, geen cookies, geen opslag. Alles is anoniem te verkennen.' },
  { id: 'integriteit', oordeel: 'deels', bevinding: 'De procedure-toets beoordeelt waarborgen, geen personen. Het labo zelf heeft nog geen vooraf gepubliceerde criteria voor wat in het programma komt.' },
  { id: 'verbinding', oordeel: 'deels', bevinding: 'Perspectieven en tegenspraak staan naast elkaar. Maar ze zijn door één persoon geschreven, niet door de mensen die ze vertegenwoordigen.' },
  { id: 'verantwoordelijkheid', oordeel: 'deels', bevinding: 'Elke AI-uitvoer vraagt een menselijk oordeel, en de wijzigingshistoriek zegt wie wat deed. Dat oordeel wordt nergens bewaard.' },
  { id: 'rechtvaardigheid', oordeel: 'zwak', bevinding: 'Bezwaar kan alleen per e-mail, zonder termijn of procedure. Er is geen impactanalyse op het labo zelf.' },
  { id: 'wijsheid', oordeel: 'goed', bevinding: 'Indicatoren en onzekerheden zijn expliciet; ook wat niet gemeten is, staat er.' },
  { id: 'zorg', oordeel: 'deels', bevinding: 'Werkt met toetsenbord en op gsm, met een keuze voor hoog contrast. Niet getest met een schermlezer of door mensen met weinig digitale vaardigheden.' },
  { id: 'transparantie', oordeel: 'goed', bevinding: 'Broncode, contracten, datasets en beperkingen zijn openbaar. De correctiehistoriek is leeg, en dat staat er ook.' },
  { id: 'samenwerking', oordeel: 'deels', bevinding: 'Open broncode onder de Fountain of Love-licentie. Er zijn nog geen andere bijdragers.' },
  { id: 'creativiteit', oordeel: 'goed', bevinding: 'Twee kleine, omkeerbare scenario\'s in plaats van een groot platform.' },
  { id: 'evenwicht', oordeel: 'goed', bevinding: 'Spanningen worden getoond zonder dat één principe automatisch wint.' },
  { id: 'eenheid', oordeel: 'deels', bevinding: 'Labo en partijsite delen principes en identiteit. Ze zijn nog twee aparte omgevingen met een eigen navigatie.' }
];

/* Waar de implementatie afwijkt van de bedoeling. */
export const AFWIJKINGEN = [
  'Het beleidslab analyseert niets: het toont vooraf geschreven scenario\'s. De vrije vraag wordt alleen aan een scenario gekoppeld.',
  'Een bezoeker kan argumenten toevoegen en stappen goedkeuren. Niemand anders ziet dat. Collectieve intelligentie is dus nog niet collectief.',
  'Afwijkende perspectieven zijn zichtbaar, wel verwoord door de initiatiefnemer.',
  'Er is geen onafhankelijke controle op het platform zelf.'
];
