/*
 * Basis: wat de site, het ontwerpportaal en het labo alle drie doen, één keer.
 * Laadt vóór de scripts die het gebruiken; het labo neemt dezelfde functies over via globalThis.basis (src/core/html.js).
 * Geen gedrag buiten deze hulpmiddelen: wat een pagina tekent, staat in zijn eigen script.
 */

/* Een element op id. */
const $ = id => document.getElementById(id);

/* Alle tekst uit de configuratie gaat door esc(), ook al schrijven we die zelf. */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Getallen, bedragen en data zoals een Belgische lezer ze kent. */
const fmt = n => Number(n).toLocaleString('nl-BE');
/* Een bedrag; vanaf een miljoen kort ("€ 1,53 mln"), tenzij voluit gevraagd. Geen bedrag: null. */
const euro = (n, { kort = true } = {}) => n == null ? null
  : '€ ' + (kort && n >= 1e6 ? (n / 1e6).toLocaleString('nl-BE', { maximumFractionDigits: 2 }) + ' mln' : fmt(n));
/* 'JJJJ-MM-DD' of 'JJJJ-MM' als lokale datum, niet als UTC. Geen datum: null. */
function datum(iso) {
  if (!iso) return null;
  const [j, m, d] = iso.split('-').map(Number);
  return new Date(j, m - 1, d || 1).toLocaleDateString('nl-BE', d ? { day: 'numeric', month: 'long', year: 'numeric' } : { month: 'long', year: 'numeric' });
}

/* Een volgnummer in twee cijfers: 01, 02 … Telt vanaf start (standaard 1). */
const nr = (i, start = 1) => String(i + start).padStart(2, '0');

/* Een aantal in woorden: vierentwintig, drieëntwintig. Vanaf honderd blijft het een getal. */
const EENHEDEN = ['', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien'];
const TIENTALLEN = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig'];
function telwoord(n) {
  if (n < 20) return EENHEDEN[n] || String(n);
  if (n >= 100) return String(n);
  const e = EENHEDEN[n % 10], t = TIENTALLEN[Math.floor(n / 10)];
  return e ? `${e}${e.endsWith('e') ? 'ë' : 'e'}n${t}` : t;
}

/* Een voortgangsbalk: deel van geheel, begrensd tussen 0 en 100 procent. */
function Balk(deel, geheel = 100, klasse = '') {
  const pct = geheel ? Math.max(0, Math.min(100, (deel / geheel) * 100)) : 0;
  return `<span class="balk${klasse ? ' ' + klasse : ''}"><i style="width:${pct}%"></i></span>`;
}

/* De identiteit van de partij op de pagina: kleuren als CSS-variabelen, de naam in de titel en in [data-naam]. */
function pasIdentiteitToe(P = PARTIJ, titel = P.naam) {
  const root = document.documentElement.style;
  [['--kleur', P.kleur], ['--accent', P.accent], ['--blauw', P.blauw], ['--lab', P.labKleur]].forEach(([k, v]) => v && root.setProperty(k, v));
  document.title = titel;
  document.querySelectorAll('[data-naam]').forEach(e => { e.textContent = P.naam; });
}

/* Iconen invullen: een lege <span data-icoon="naam"> krijgt het icoon uit js/iconen.js. */
const vulIconen = (binnen = document) => binnen.querySelectorAll('[data-icoon]:empty').forEach(e => { e.innerHTML = icoon(e.dataset.icoon); });

/* Afwisselen (gedraging Ademen): opeenvolgende banden van een view wisselen vanzelf tussen papier en zacht,
 * zodat elke band leest als een eigen sectie. Geen band draagt zelf `zacht`: een band toevoegen, schrappen,
 * verschuiven of verbergen houdt de afwisseling juist.
 * Vaste banden houden hun eigen kleur en zetten de telling terug op papier: een hero, een navigatieband, donker, het kantelveld.
 * Een verborgen band ([hidden]) telt niet mee. */
const VASTE_BAND = '.hero,.onthaalhero,.labhero,nav,.donker,.kantel';
function afwisselen(binnen = document) {
  binnen.querySelectorAll('.view').forEach(view => {
    let i = 0;
    for (const band of view.querySelectorAll(':scope>.band')) {
      if (band.hidden) continue;
      if (band.matches(VASTE_BAND)) { i = 0; continue; }
      band.classList.toggle('zacht', i++ % 2 === 1);
    }
  });
}
/* Blijven afwisselen: opnieuw zodra een band verschijnt, verdwijnt of verschuift. Eén keer per reeks wijzigingen. */
function blijfAfwisselen(binnen = document.body) {
  afwisselen(binnen);
  let gepland = false;
  new MutationObserver(() => {
    if (gepland) return;
    gepland = true;
    queueMicrotask(() => { gepland = false; afwisselen(binnen); });
  }).observe(binnen, { subtree: true, childList: true, attributeFilter: ['hidden'] });
}

/* Voor ES-modules (het labo): een const in een klassiek script staat niet op globalThis, dit object wel. */
globalThis.basis = { $, esc, fmt, euro, datum, nr, telwoord, Balk, pasIdentiteitToe, vulIconen, afwisselen, blijfAfwisselen };
