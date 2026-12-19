/*
 * Menselijke goedkeuring: een bezoeker keurt een AI-voorstel goed of betwist het.
 * Alleen in het geheugen van deze pagina; niets wordt bewaard of verstuurd.
 */
const oordelen = new Map();
export const oordeel = sleutel => oordelen.get(sleutel) || 'voorstel';

export function bindOordelen(root, herteken) {
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-oordeel]');
    if (!b) return;
    oordelen.set(b.dataset.sleutel, b.dataset.oordeel);
    herteken();
  });
}
