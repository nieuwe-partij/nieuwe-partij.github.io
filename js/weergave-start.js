/* Weergave, vóór de stijl laadt: zet de keuzes van de bezoeker op <html>, zodat de pagina meteen goed verschijnt.
 * Vier keuzes, elk een data-attribuut dat css/site.css leest:
 *   schaal    overzicht | gewoon | groot   (de grondmaat: letters, ruimte en breekpunten samen)
 *   contrast  hoog                        (scherpere tekst en lijnen)
 *   beweging  rustig                      (geen overgangen of glijden)
 *   lezen     ruim                        (meer ruimte tussen letters, woorden en regels)
 * Zonder keuze volgt de site de browser: minder beweging en meer contrast uit de systeeminstellingen. Het
 * browserpaneel van een AI-app (Claude, Codex) krijgt overzicht, zodat het de opbouw van een laptop toont.
 * ?schaal=…, ?contrast=…, ?beweging=…, ?lezen=… (en het oudere ?weergave=ai|gewoon) leggen een keuze vast. */
window.WEERGAVE = (() => {
  const SLEUTEL = 'weergave', html = document.documentElement;
  const KEUZES = { schaal: ['overzicht', 'gewoon', 'groot'], contrast: ['hoog'], beweging: ['rustig'], lezen: ['ruim'] };
  const lees = () => {
    try {
      const v = localStorage.getItem(SLEUTEL);
      if (v === 'ai') return { schaal: 'overzicht' };         // vroegere waarde
      if (v === 'gewoon') return { schaal: 'gewoon' };
      return JSON.parse(v) || {};
    } catch { return {}; }
  };
  const bewaard = lees();
  const adres = new URLSearchParams(location.search);
  const oud = adres.get('weergave');
  if (oud) bewaard.schaal = oud === 'ai' ? 'overzicht' : 'gewoon';
  for (const k in KEUZES) {
    const v = adres.get(k);
    if (v === null) continue;
    if (KEUZES[k].includes(v)) bewaard[k] = v;
    else if (k === 'schaal') delete bewaard[k];   // een onbekende grootte: terug naar de standaard
    else bewaard[k] = '';                          // ?contrast= zet het uit
  }
  const standaard = {
    schaal: /\b(Claude|Codex)\//.test(navigator.userAgent) ? 'overzicht' : 'gewoon',
    contrast: matchMedia('(prefers-contrast: more)').matches ? 'hoog' : '',
    beweging: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'rustig' : '',
    lezen: ''
  };
  const zet = keuzes => {
    for (const k in KEUZES) {
      const v = k in keuzes ? keuzes[k] : standaard[k];
      if (v) html.dataset[k] = v; else delete html.dataset[k];
    }
  };
  const bewaar = keuzes => { try { localStorage.setItem(SLEUTEL, JSON.stringify(keuzes)); } catch {} };
  if (adres.toString()) bewaar(bewaard);
  zet(bewaard);
  return {
    KEUZES,
    huidig: k => html.dataset[k] || '',
    kies(k, v) { const b = lees(); b[k] = v; bewaar(b); zet(b); dispatchEvent(new CustomEvent('weergave', { detail: { [k]: v } })); },
    terug() { try { localStorage.removeItem(SLEUTEL); } catch {} zet({}); dispatchEvent(new CustomEvent('weergave')); }
  };
})();
