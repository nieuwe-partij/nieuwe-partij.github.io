/*
 * De vijf ondersteunende systemen. Ze komen terug in onze AI-visie; hier staat alleen wat ze doen.
 * Fountain of Love is de container: de statuten waarin de intentie verankerd is.
 * `id` is stabiel: voorstellen en de beleidsmatrix verwijzen ernaar.
 */
const SYSTEMEN = [
  { id: 'fountain-of-love', naam: 'Fountain of Love', rol: 'Intentie', icoon: 'blad',
    wat: 'De container: de statuten waarin de intentie en de waarden verankerd zijn.' },
  { id: 'lantern-library', naam: 'The Lantern Library', rol: 'Kennis', icoon: 'lamp',
    wat: 'Verzamelt bestaande procedures, onderzoek, regelgeving en ervaringen, en maakt onderscheid tussen bewijs en vermoedens.' },
  { id: 'bee-hive', naam: 'Bee Hive', rol: 'Samenwerking', icoon: 'mensen',
    wat: 'Brengt betrokkenen samen om mogelijke verbeteringen te onderzoeken.' },
  { id: 'trust-spine', naam: 'The Trust Spine', rol: 'Verantwoording', icoon: 'zuil',
    wat: 'Legt voorstellen, afwegingen, kosten, beslissingsbevoegdheden en waarborgen vast.' },
  { id: 'vioras', naam: 'Vioras', rol: 'Geheugen', icoon: 'spiraal',
    wat: 'Bewaart verworven kennis, experimenten, fouten en resultaten, zodat niemand opnieuw vanaf nul begint.' }
];
