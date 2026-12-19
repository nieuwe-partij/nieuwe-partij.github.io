/*
 * Toegang tot de gegevens die het labo deelt met de partijsite (klassieke scripts in /config en /data).
 * Eén bron van waarheid: de principes en de identiteit staan maar op één plaats.
 */
export const partij = () => (typeof PARTIJ !== 'undefined' ? PARTIJ : { naam: 'Een levende democratie', contact: null, motto: '' });
export const principes = () => (typeof PRINCIPES !== 'undefined' ? PRINCIPES : []);
export const principe = id => principes().find(p => p.id === id);
export const programma = () => (typeof PROGRAMMA !== 'undefined' ? PROGRAMMA : []);
export const bijdragen = () => (typeof BIJDRAGEN !== 'undefined' ? BIJDRAGEN : {});
export const mailto = onderwerp => (partij().contact ? `mailto:${partij().contact}?subject=${encodeURIComponent(onderwerp)}` : null);
