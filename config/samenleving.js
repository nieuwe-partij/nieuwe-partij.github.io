/*
 * De dertien pijlers van een samenleving: de laag boven de dertien principes.
 * Elk principe valt onder precies één pijler (`principes`, ids uit config/principes.js); een pijler mag (nog) leeg zijn.
 * Elke pijler krijgt een eigen pagina (#pijler-<id>) met een menselijk verhaal en een kernvoorstel.
 *   verhaal   null = nog aan te leveren. Verzin er geen: een verhaal komt van een echt mens.
 *   voorstel  id van een bestaand ontwerpvoorstel in config/programma.js, of null.
 * De namen zijn telkens een tweeslag "X en Y". De ids volgen de Nederlandse naam, zoals elders op de site.
 */
const SAMENLEVING = [
  { id: 'milieu-en-ecologie', naam: 'Milieu en ecologie', icoon: 'boom', principes: ['evenwicht'], verhaal: null, voorstel: null },
  { id: 'grondwet-en-soevereiniteit', naam: 'Grondwet en soevereiniteit', icoon: 'schild', principes: ['vrijheid', 'eenheid'], verhaal: null, voorstel: 'open-burgerberaad' },
  { id: 'geloof-en-waarden', naam: 'Geloof en waarden', icoon: 'ster', principes: ['integriteit'], verhaal: null, voorstel: null },
  { id: 'recht-en-justitie', naam: 'Recht en justitie', icoon: 'hamer', principes: ['rechtvaardigheid'], verhaal: null, voorstel: 'open-beslissingsdossier' },
  { id: 'onderwijs-en-kennis', naam: 'Onderwijs en kennis', icoon: 'muts', principes: ['wijsheid'], verhaal: null, voorstel: null },
  { id: 'cultuur-en-media', naam: 'Cultuur en media', icoon: 'noot', principes: ['verbinding'], verhaal: null, voorstel: null },
  { id: 'arbeid-en-beroepsbevolking', naam: 'Arbeid en beroepsbevolking', icoon: 'hand', principes: ['verantwoordelijkheid'], verhaal: null, voorstel: null },
  { id: 'informatie-en-communicatie', naam: 'Informatie en communicatie', icoon: 'ballon', principes: ['waarheid', 'transparantie'], verhaal: null, voorstel: 'publieke-kennisbibliotheek' },
  { id: 'energie-en-grondstoffen', naam: 'Energie en grondstoffen', icoon: 'bliksem', principes: [], verhaal: null, voorstel: null },
  { id: 'infrastructuur-en-productie', naam: 'Infrastructuur en productie', icoon: 'tandwiel', principes: [], verhaal: null, voorstel: null },
  { id: 'economie-en-ruil', naam: 'Economie en ruil', icoon: 'vectoren', principes: ['creativiteit'], verhaal: null, voorstel: 'traceerbaar-budget' },
  { id: 'gezondheidszorg-en-welzijn', naam: 'Gezondheidszorg en welzijn', icoon: 'hartslag', principes: ['zorg'], verhaal: null, voorstel: null },
  { id: 'technologie-en-digitale-infrastructuur', naam: 'Technologie en digitale infrastructuur', icoon: 'chip', principes: ['samenwerking'], verhaal: null, voorstel: 'eenmalige-gegevens' }
];
