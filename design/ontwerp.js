/*
 * Tekent de ontwerppagina's uit design/inhoud.js. Een pagina zegt in <body data-pagina> wat ze is:
 * "portaal", "lijst:<soort>", "deur" (leest #soort/id) of "vrij" (eigen inhoud, alleen de kop).
 * Geen gedrag buiten weergave.
 */
{
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nr = i => String(i + 1).padStart(2, '0');
const deurLink = (soort, id) => `deur.html#${soort}/${id}`;
const vind = (soort, id) => SOORTEN[soort].lijst.find(x => x.id === id);
const pagina = document.body.dataset.pagina || 'vrij';
const inhoud = document.getElementById('inhoud');

/* Kop: dezelfde als op de site, met één weg terug. */
const terug = pagina === 'portaal' ? ['../', 'Naar de site'] : ['./', 'Terug naar het ontwerp'];
document.body.insertAdjacentHTML('afterbegin', `<header class="top"><div class="wrap"><a class="logo" href="../"><i><img src="../img/logo.svg" alt=""></i><span>Een levende democratie</span></a><span class="badge">Ontwerp</span>
  <a class="o-terug" href="${terug[0]}">${icoon('pijl')}${terug[1]}</a></div></header>`);

/* Hero in de kleurovergang van de partij, met de spiraal van dertien als achtergrond. */
const kopblok = (bovenschrift, titel, intro) => `<div class="band hero o-hero"><img class="o-spiraal" src="../img/logo.svg" alt=""><div class="wrap">
  <p class="o-boven">${esc(bovenschrift)}</p><h1>${esc(titel)}</h1>${intro ? `<p class="lead">${esc(intro)}</p>` : ''}</div></div>`;
const band = (html, smal = true) => `<div class="band"><div class="wrap${smal ? ' o-smal' : ''}">${html}</div></div>`;
const status = (soort, st) => SOORTEN[soort].statussen && st ? `<span class="o-status ${st}">${SOORTEN[soort].statussen[st]}</span>` : '';

/* Een genummerde rij deuren: nummer, naam, één regel, en een pijltje. */
function Deuren(soort, items = SOORTEN[soort].lijst) {
  return `<ol class="o-deuren">${items.map((x, i) => `<li><a href="${deurLink(soort, x.id)}"><span class="o-nr">${nr(SOORTEN[soort].lijst.indexOf(x))}</span>
    <span><b>${esc(x.label)}</b>${status(soort, x.status)}<span>${esc(x.regel || x.wat || x.brein)}</span></span>${icoon('pijl')}</a></li>`).join('')}</ol>`;
}

/* Een veld van een deur: tekst, paren [label, tekst], of verwijzingen naar andere deuren. */
function Veld(soort, veld, waarde) {
  if (!waarde || (Array.isArray(waarde) && !waarde.length)) return '';
  const naar = VERWIJST[veld];
  if (naar) return `<ul class="o-verwijzingen">${waarde.map(id => `<li><a class="chip" href="${deurLink(naar, id)}">${esc(vind(naar, id).label)}</a></li>`).join('')}</ul>`;
  if (Array.isArray(waarde)) return `<dl class="o-paren">${waarde.map(([a, b]) => veld === 'vastgehouden' ? `<dt><code>${esc(a)}</code></dt><dd>${esc(b)}</dd>` : `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`;
  return `<p>${esc(waarde)}</p>`;
}

function Deur() {
  const [soort, id] = decodeURIComponent(location.hash.slice(1)).split('/');
  const S = SOORTEN[soort], x = S && vind(soort, id);
  if (!x) { inhoud.innerHTML = kopblok('Ontwerp', 'Deze deur bestaat niet', 'Kies een principe, gedraging, component of hefboom in het portaal.'); return; }
  document.title = `${x.label} · Ontwerp · Een levende democratie`;
  const i = S.lijst.indexOf(x), vorige = S.lijst[i - 1], volgende = S.lijst[i + 1];
  const proef = x.proef ? `<div class="o-proef">${x.proef.replace(/\{(\w+)\}/g, (_, n) => icoon(n))}</div>` : '';
  /* Een deur opent rustig: een zacht vlak in plaats van de hero, zodat de inhoud het woord heeft. */
  inhoud.innerHTML = `<div class="band zacht o-deurkop"><div class="wrap o-smal">
    <p class="o-boven"><a href="${S.pagina}">${esc(S.meervoud)}</a> · ${nr(i)}</p>
    <h1>${esc(x.label)}</h1>${status(soort, x.status)}
    ${x.regel ? `<p class="lead">${esc(x.regel)}</p>` : ''}</div></div>
  <div class="band"><div class="wrap o-smal">${proef}
    ${S.velden.map(([veld, label]) => { const v = Veld(soort, veld, x[veld]); return v ? `<section class="o-veld"><h2>${label}</h2>${v}</section>` : ''; }).join('')}
    <nav class="o-buren" aria-label="Vorige en volgende">${vorige ? `<a href="${deurLink(soort, vorige.id)}"><small>Vorige</small>${esc(vorige.label)}</a>` : '<span></span>'}${volgende ? `<a class="volgende" href="${deurLink(soort, volgende.id)}"><small>Volgende</small>${esc(volgende.label)}</a>` : ''}</nav>
  </div></div>`;
  scrollTo(0, 0);
}

function Lijst(soort) {
  const S = SOORTEN[soort];
  inhoud.innerHTML = kopblok(S.meervoud, S.titel, S.intro) + band(`${inhoud.innerHTML}
    <p class="o-telling">${esc(S.telling)}</p>${Deuren(soort)}
    ${S.slot ? `<p class="o-slot">${esc(S.slot)}</p>` : ''}`);
}

/* Het portaal: een vaste inhoudskolom links, genummerde secties rechts. Elke sectie is een drempel naar een deur. */
function Portaal() {
  const secties = [...inhoud.querySelectorAll('[data-sectie]')];
  const kop = inhoud.querySelector('[data-kop]');
  inhoud.innerHTML = kopblok(kop.dataset.boven, kop.dataset.titel, kop.textContent.trim()) + `<div class="band"><div class="wrap o-portaal"><nav class="o-inhoud" aria-label="Inhoud"><p class="o-boven">Inhoud</p><ol>${secties.map((s, i) => `<li><a href="#${s.id}"><span class="o-nr">${String(i).padStart(2, '0')}</span>${esc(s.dataset.sectie)}</a></li>`).join('')}</ol></nav>
    <div>${secties.map((s, i) => `<section class="o-sectie" id="${s.id}"><h2><span class="o-nr">${String(i).padStart(2, '0')}</span>${esc(s.dataset.sectie)}</h2>${s.innerHTML}</section>`).join('')}</div></div></div>`;
  inhoud.querySelectorAll('[data-deuren]').forEach(e => { e.outerHTML = Deuren(e.dataset.deuren); });
  /* Onderweg: de inhoudskolom toont rustig welke sectie je passeert, ook tijdens het glijden.
   * De meetlijn ligt net onder de kop, waar een sectie aankomt (scroll-margin 89px). */
  const links = new Map([...inhoud.querySelectorAll('.o-inhoud a')].map(a => [a.hash.slice(1), a]));
  const waarnemer = new IntersectionObserver(items => items.forEach(i => {
    if (i.isIntersecting) links.forEach((a, id) => a.classList.toggle('hier', id === i.target.id));
  }), { rootMargin: '-89px 0px -80% 0px' });
  inhoud.querySelectorAll('.o-sectie').forEach(s => waarnemer.observe(s));
}

/* Glijden: een link binnen de pagina springt niet. Alsof iemand naast je zit: "Je wil dat zien? Laten we
 * er even heen gaan." Het is een rit zoals met een lift of een trein:
 *   optrekken  in --inademen tot de kruissnelheid (--kruis, in schermhoogtes per seconde),
 *   rijden     aan die snelheid zolang het nodig is,
 *   remmen     in --uitademen, langer dan optrekken (2 : 3).
 * Optrekken en remmen verlopen zacht (smoothstep in de snelheid): geen schok bij vertrek of aankomst.
 * Een korte rit haalt de kruissnelheid niet: ze trekt even zacht op, piekt lager en remt eerder.
 * Wie zelf scrolt, neemt het over; wie minder beweging vraagt, gaat meteen. */
const css = naam => parseFloat(getComputedStyle(document.body).getPropertyValue(naam));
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
  const marge = parseFloat(getComputedStyle(doel).scrollMarginTop) || 0;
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
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'), doel = a && document.getElementById(decodeURIComponent(a.hash.slice(1)));
  if (!doel || pagina === 'deur') return;
  e.preventDefault();
  history.pushState(null, '', a.hash);
  glijd(doel);
});

/* Slot: zoals op de site wordt elke pagina naar het einde toe donkerder. Eerst een donkere slotband
 * met drie wegen verder, dan een nog donkerdere voet (gedraging Afronden, component Slot). */
const SLOT = [
  ['../#programma', 'boek', 'Terug naar de site', 'Zie hoe deze principes, patronen en schrijfregels er op de site uitzien.', 'Naar het programma'],
  ['lessen.html', 'lamp', 'Wat we leerden', 'Waar we op botsten en waar het nu is opgelost, zodat we er niet opnieuw op botsen.', 'Naar de geleerde lessen'],
  ['https://github.com/nieuwe-partij/nieuwe-partij.github.io/tree/main/design', 'link', 'Alles is open', 'De woorden staan in inhoud.js, de weergave in ontwerp.js. Iedereen kan meelezen en voorstellen doen.', 'Naar de broncode'],
];
function Slot() {
  const ontwerp = ['principe', 'gedraging', 'component', 'schrijfregel', 'les', 'hefboom'].map(s => `<a href="${SOORTEN[s].pagina}">${esc(SOORTEN[s].meervoud)}</a>`).join('');
  document.querySelector('main').insertAdjacentHTML('afterend', `<div class="band donker slot"><div class="wrap">
    <h2>Waar wil je verder?</h2>
    <div class="drie">${SLOT.map(([href, ic, titel, tekst, meer]) => `<a class="leerkaart" href="${href}">${icoon(ic)}<h3>${esc(titel)}</h3><p>${esc(tekst)}</p><span class="meer">${esc(meer)}</span></a>`).join('')}</div>
  </div></div>
  <footer class="band"><div class="wrap voet">
    <div><div class="logo"><i><img src="../img/logo.svg" alt=""></i><span>Een levende democratie</span></div><p class="klein">Het ontwerp van een Belgische partij in oprichting. Deze pagina's zijn ook onze proefomgeving.</p></div>
    <div><b>Ontwerp</b><a href="./">Het portaal</a>${ontwerp}</div>
    <div><b>De site</b><a href="../#programma">Programma</a><a href="../#teken">Teken</a><a href="../#opvolging">Opvolging</a><a href="../#laboratorium">Laboratorium</a></div>
  </div></footer>`);
}

/* Dank: wie ons inspireerde, vóór het slot. Leestekst, dus geen kaarten: drie kolommen onder een haarlijn. */
const LINKEDIN = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 10.5v6M8 7.6v.1M11.5 16.5v-6M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1.9 2.1 2.6v3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const DANK = [
  { naam: 'Vitaly Friedman', ic: 'venster',
    tekst: 'Zijn Smart Interface Design Patterns leerden ons dat een goede interface bestaat uit herkenbare, beproefde patronen, één keer bedacht en overal hergebruikt. Wie een site bouwt die iedereen moet kunnen gebruiken, begint best bij zijn werk.',
    links: [['https://smart-interface-design-patterns.com/', 'Smart Interface Design Patterns'], ['https://www.linkedin.com/in/vitalyfriedman/', 'LinkedIn', LINKEDIN]] },
  { naam: 'Aarron Walter', ic: 'hartslag',
    tekst: 'Designing for Emotion toonde ons dat bruikbaar niet genoeg is: een site moet ook betrouwbaar en plezierig aanvoelen. Een warm, helder boek voor wie mensen wil raken zonder ze te sturen.',
    links: [['https://aarronwalter.com/', 'aarronwalter.com'], ['https://www.linkedin.com/in/aarron/', 'LinkedIn', LINKEDIN]] },
  { naam: 'Martin Fowler', ic: 'stenen',
    tekst: 'Zijn catalogus van refactorings leerde ons code te verbeteren in kleine, veilige stappen, zonder te veranderen wat ze doet. Onze eigen catalogus vertrekt van zijn werk en ordent het volgens de dertien wetten van IT, met uitbreidingen voor werking, veiligheid en zorg.',
    links: [['https://martinfowler.com/', 'martinfowler.com'], ['https://github.com/fountain-of-love/advanced-technology-and-infrastructure/blob/main/refactorings-according-to-13-IT-laws', 'Onze verfijnde versie']] },
  { naam: 'De natuur', ic: 'spiraal',
    tekst: 'Levende organismen groeien vanuit een kern, in ritme en zonder haast. De spiraal van dertien, het ademtempo en de rit van het scrollen komen daarvandaan. Onze blueprint beschrijft hoe.',
    links: [['https://github.com/fountain-of-love/fibonacci-blueprint/', 'De Fibonacci Blueprint']] },
];
function Dank() {
  document.querySelector('main').insertAdjacentHTML('afterend', `<div class="band o-dank"><div class="wrap">
    <p class="o-boven">Met dank aan</p><h2>Waar dit ontwerp uit groeit</h2>
    <div class="drie">${DANK.map(d => `<div class="o-dankbaar">${icoon(d.ic)}<h3>${esc(d.naam)}</h3><p>${esc(d.tekst)}</p>
      <p class="o-danklinks">${d.links.map(([href, label, ic]) => `<a href="${href}" rel="noopener" target="_blank"${ic ? ` aria-label="${esc(d.naam)} op ${label}" title="${label}"` : ''}>${ic || esc(label)}</a>`).join('')}</p></div>`).join('')}</div>
  </div></div>`);
}

if (pagina === 'portaal') Portaal();
else if (pagina.startsWith('lijst:')) Lijst(pagina.slice(6));
else if (pagina === 'deur') { Deur(); addEventListener('hashchange', Deur); }
Slot();
Dank();  // na Slot(), zodat de dank tussen de inhoud en het slot komt
document.querySelectorAll('[data-icoon]').forEach(e => { e.outerHTML = icoon(e.dataset.icoon); });
}
