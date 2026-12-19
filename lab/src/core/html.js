/* Kleine hulpmiddelen om HTML op te bouwen. Alle tekst uit data gaat door esc(). */
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const ic = (naam, label) => (typeof icoon === 'function' ? icoon(naam, label) : '');
export const elk = (items, f) => (items || []).map(f).join('');
export const euro = n => (n == null ? 'onbekend' : '€ ' + Number(n).toLocaleString('nl-BE'));
export const procent = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export function datum(iso) {
  if (!iso) return 'onbekend';
  const [j, m, d] = iso.split('-').map(Number);
  return new Date(j, m - 1, d || 1).toLocaleDateString('nl-BE', d ? { day: 'numeric', month: 'long', year: 'numeric' } : { month: 'long', year: 'numeric' });
}

/* Dingen op een cirkel plaatsen, beginnend bovenaan: posities in procent. */
export const opCirkel = (n, straal = 41) => Array.from({ length: n }, (_, i) => {
  const h = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return [+(50 + straal * Math.cos(h)).toFixed(2), +(50 + straal * Math.sin(h)).toFixed(2)];
});
