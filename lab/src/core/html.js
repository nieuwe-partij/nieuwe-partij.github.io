/* Kleine hulpmiddelen om HTML op te bouwen. Alle tekst uit data gaat door esc().
 * esc, euro en datum komen uit js/basis.js, gedeeld met de site. Het labo toont bedragen voluit en zegt 'onbekend'. */
const B = globalThis.basis;
export const esc = B.esc;
export const ic = (naam, label) => (typeof icoon === 'function' ? icoon(naam, label) : '');
export const elk = (items, f) => (items || []).map(f).join('');
export const euro = n => B.euro(n, { kort: false }) ?? 'onbekend';
export const datum = iso => B.datum(iso) ?? 'onbekend';
export const procent = (a, b) => (b ? Math.round((a / b) * 100) : 0);

/* Dingen op een cirkel plaatsen, beginnend bovenaan: posities in procent. */
export const opCirkel = (n, straal = 41) => Array.from({ length: n }, (_, i) => {
  const h = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return [+(50 + straal * Math.cos(h)).toFixed(2), +(50 + straal * Math.sin(h)).toFixed(2)];
});
