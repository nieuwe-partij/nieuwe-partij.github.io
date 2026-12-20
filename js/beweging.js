/*
 * Beweging, gedeeld door de site en het ontwerpportaal. Gebruikt het ademtempo uit css/site.css
 * (--inademen, --uitademen, --kruis). Eerst beproefd in design/; zie de gedraging Glijden daar.
 */
/* Glijden: een link binnen de pagina springt niet. Alsof iemand naast je zit: "Je wil dat zien? Laten we
 * er even heen gaan." Het is een rit zoals met een lift of een trein:
 *   optrekken  in --inademen tot de kruissnelheid (--kruis, in schermhoogtes per seconde),
 *   rijden     aan die snelheid zolang het nodig is,
 *   remmen     in --uitademen, langer dan optrekken (2 : 3).
 * Optrekken en remmen verlopen zacht (smoothstep in de snelheid): geen schok bij vertrek of aankomst.
 * Een korte rit haalt de kruissnelheid niet: ze trekt even zacht op, piekt lager en remt eerder.
 * Wie zelf scrolt, neemt het over; wie minder beweging vraagt, gaat meteen. */
{
const css = naam => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(naam));
function Rit(afstand) {
  const vmax = (css('--kruis') || 1.4) * innerHeight, inn = css('--inademen') || 2, uit = css('--uitademen') || 3;
  const vol = vmax * (inn + uit) / 2;                              // afstand van een rit die net de kruissnelheid haalt
  const k = Math.min(1, Math.sqrt(afstand / vol));                 // korter: lagere piek, kortere fasen
  const v = vmax * k, A = inn * k, B = uit * k, C = Math.max(0, (afstand - vol) / vmax);
  const duur = A + C + B;
  /* Afgelegde weg op tijdstip t (seconden). Snelheid stijgt als smoothstep, blijft, en daalt als smoothstep. */
  const weg = t => {
    if (t <= A) { const x = t / A; return v * A * (x ** 3 - x ** 4 / 2); }
    if (t <= A + C) return v * A / 2 + v * (t - A);
    const y = Math.min(1, (t - A - C) / B);
    return v * A / 2 + v * C + v * B * (y - y ** 3 + y ** 4 / 2);
  };
  return { duur, weg, piek: v };
}
let rit = 0;
function glijd(doel) {
  /* Marges staan in CSS-pixels; in de AI-browser (zoom) rekenen we ze om naar schermpixels. */
  const zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  const marge = (parseFloat(getComputedStyle(doel).scrollMarginTop) || parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) * zoom;
  const van = scrollY, naar = Math.min(doel.getBoundingClientRect().top + scrollY - marge, document.documentElement.scrollHeight - innerHeight);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || naar === van) { scrollTo(0, naar); return; }
  const r = Rit(Math.abs(naar - van)), richting = Math.sign(naar - van), start = performance.now(), deze = ++rit;
  const stap = nu => {
    if (deze !== rit) return;
    const t = Math.min(r.duur, (nu - start) / 1000);
    scrollTo(0, van + richting * r.weg(t));
    if (t < r.duur) requestAnimationFrame(stap); else scrollTo(0, naar);
  };
  requestAnimationFrame(stap);
}
['wheel', 'touchstart', 'keydown'].forEach(e => addEventListener(e, () => rit++, { passive: true }));
window.glijd = glijd;
}
