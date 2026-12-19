/*
 * De dertien principes, in hun oorspronkelijke volgorde. Ze zijn ons ethisch kompas;
 * ze vervangen geen wetgeving, mensenrechten of democratische procedures.
 * `id` is stabiel: programmapunten en onderzoekslijnen verwijzen ernaar.
 * `praktijk` is een herkenbare situatie die toont wat het principe betekent:
 * een illustratie, geen beleidsmaatregel.
 */
const PRINCIPES = [
  { id: 'waarheid', naam: 'Waarheid', icoon: 'zon',
    betekenis: 'We spreken en handelen vanuit transparantie.',
    praktijk: 'Een burger leest bij een beleidsbeslissing ook wat men niet wist of niet zeker was.' },
  { id: 'vrijheid', naam: 'Vrijheid', icoon: 'veer',
    betekenis: 'Ieder mens mag kiezen, bewegen en creëren zonder dwang.',
    praktijk: 'Een burger kan deelnemen zonder verplicht zijn politieke voorkeuren bekend te maken.' },
  { id: 'integriteit', naam: 'Integriteit', icoon: 'zuil',
    betekenis: 'We handelen in lijn met onze waarden.',
    praktijk: 'Een vereniging weet vooraf op basis van welke criteria subsidies worden toegekend.' },
  { id: 'verbinding', naam: 'Verbinding', icoon: 'brug',
    betekenis: 'We luisteren, delen en bouwen bruggen.',
    praktijk: 'Buurtbewoners met tegengestelde standpunten worden samen rond dezelfde vraag gehoord.' },
  { id: 'verantwoordelijkheid', naam: 'Verantwoordelijkheid', icoon: 'anker',
    betekenis: 'We dragen zorg voor onze daden en hun gevolgen.',
    praktijk: 'Een beleidsbeslissing heeft een aanspreekbare verantwoordelijke.' },
  { id: 'rechtvaardigheid', naam: 'Rechtvaardigheid', icoon: 'weegschaal',
    betekenis: 'We zoeken balans in besluiten en beschermen wie kwetsbaar is.',
    praktijk: 'Een nieuwe regel wordt vooraf getoetst op wat ze betekent voor wie het minst slagkracht heeft.' },
  { id: 'wijsheid', naam: 'Wijsheid', icoon: 'lamp',
    betekenis: 'We leren, reflecteren en passen toe.',
    praktijk: 'Een proefproject dat mislukte, wordt publiek geëvalueerd, zodat anderen eruit leren.' },
  { id: 'zorg', naam: 'Zorg', icoon: 'blad',
    betekenis: 'We zorgen voor mens, natuur en systeem.',
    praktijk: 'Ook iemand zonder digitale vaardigheden kan gebruikmaken van overheidsdiensten.' },
  { id: 'transparantie', naam: 'Transparantie', icoon: 'venster',
    betekenis: 'We maken processen zichtbaar en controleerbaar.',
    praktijk: 'Een burger kan nagaan waarom een aanbesteding werd toegekend.' },
  { id: 'samenwerking', naam: 'Samenwerking', icoon: 'ringen',
    betekenis: 'We werken vanuit vertrouwen.',
    praktijk: 'Een gezin geeft zijn gegevens één keer door, niet aan elke dienst opnieuw.' },
  { id: 'creativiteit', naam: 'Creativiteit', icoon: 'vonk',
    betekenis: 'We vinden nieuwe wegen.',
    praktijk: 'Een gemeente mag een nieuwe aanpak eerst klein en tijdelijk uitproberen.' },
  { id: 'evenwicht', naam: 'Evenwicht', icoon: 'stenen',
    betekenis: 'We bewaken harmonie tussen actie en rust, individu en geheel.',
    praktijk: 'Een hervorming krijgt de tijd om te landen voor de volgende komt.' },
  { id: 'eenheid', naam: 'Eenheid', icoon: 'cirkels',
    betekenis: 'We erkennen dat we deel zijn van een groter geheel.',
    praktijk: 'Een burger botst niet op tegenstrijdige regels van gemeente, gewest en federale overheid.' }
];
