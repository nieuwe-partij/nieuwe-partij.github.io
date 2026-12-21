/*
 * Tekent de ontwerppagina's uit design/inhoud.js. Een pagina zegt in <body data-pagina> wat ze is:
 * "portaal", "lijst:<soort>", "deur" (leest #soort/id) of "vrij" (eigen inhoud, alleen de kop).
 * Geen gedrag buiten weergave.
 */
{
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nr = i => String(i + 1).padStart(2, '0');
/* Een aantal in woorden: vierentwintig, drieëntwintig. Boven de honderd blijft het een getal. */
const EENHEDEN = ['', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien'];
const TIENTALLEN = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig'];
function telwoord(n) {
  if (n < 20) return EENHEDEN[n] || String(n);
  if (n >= 100) return String(n);
  const e = EENHEDEN[n % 10], t = TIENTALLEN[Math.floor(n / 10)];
  return e ? `${e}${e.endsWith('e') ? 'ë' : 'e'}n${t}` : t;
}
/* Tellingen worden nooit met de hand geschreven: {N} of {n} is het aantal van de eigen soort, {N:soort} dat van een andere. */
const tel = (tekst, eigen) => tekst && tekst.replace(/\{([Nn])(?::(\w+))?\}/g, (_, h, soort) => {
  const w = telwoord(SOORTEN[soort || eigen].lijst.length);
  return h === 'N' ? w[0].toUpperCase() + w.slice(1) : w;
});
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
  <p class="boven">${esc(bovenschrift)}</p><h1>${esc(titel)}</h1>${intro ? `<p class="lead">${esc(intro)}</p>` : ''}</div></div>`;
const band = (html, smal = true) => `<div class="band"><div class="wrap${smal ? ' o-smal' : ''}">${html}</div></div>`;
const status = (soort, st) => SOORTEN[soort].statussen && st ? `<span class="o-status ${st}">${SOORTEN[soort].statussen[st]}</span>` : '';

/* De kern van een item: de eerste zin van zijn regel. Wat volgt, is verdieping. */
function kern(x) {
  const t = x.regel || x.wat || x.brein || '', m = t.match(/^(.+?[.!?])\s+(?=[\p{Lu}"'(])/u);
  return m ? [m[1], t.slice(m[0].length)] : [t, ''];
}

/* Een genummerde rij deuren: nummer, naam, de kern, en een pijltje. */
function Deuren(soort, items = SOORTEN[soort].lijst) {
  return `<ol class="o-deuren">${items.map((x, i) => `<li><a href="${deurLink(soort, x.id)}"><span class="o-nr">${nr(SOORTEN[soort].lijst.indexOf(x))}</span>
    <span><b>${esc(x.label)}</b>${status(soort, x.status)}<span>${esc(kern(x)[0])}</span></span>${icoon('pijl')}</a></li>`).join('')}</ol>`;
}

/* Een gevouwen lijst: per item de naam en de kern; de verdieping klapt open, met een weg naar de eigen pagina. */
function Vouwlijst(soort) {
  const S = SOORTEN[soort];
  return `<div class="o-vouwlijst">${S.lijst.map(x => { const [k, rest] = kern(x);
    return `<details><summary><b>${esc(x.label)}</b>${status(soort, x.status)}<span>${esc(k)}</span></summary><div class="o-verdieping">
      ${rest ? `<p>${esc(rest)}</p>` : ''}${(S.vouw || []).map(v => Veld(soort, v, x[v])).join('')}
      <p class="doorgang links"><a href="${deurLink(soort, x.id)}">Naar de eigen pagina${icoon('pijl')}</a></p></div></details>`; }).join('')}</div>`;
}

/* De groeitrap (gedraging Groeien): tot vijf staat elk item open, tot twaalf vouwt het, daarna krijgt de lijst een eigen pagina. */
function Trap(soort) {
  const S = SOORTEN[soort], n = S.lijst.length;
  if (n <= 5) return Deuren(soort);
  if (n <= 12) return Vouwlijst(soort);
  return `<p class="doorgang"><a href="${S.pagina}">Naar ${esc(S.titel[0].toLowerCase() + S.titel.slice(1))}${icoon('pijl')}</a></p>`;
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
  if (!x) { inhoud.innerHTML = kopblok('Ontwerp', 'Deze deur bestaat niet', 'Kies een deur in het portaal.'); return; }
  document.title = `${x.label} · Ontwerp · Een levende democratie`;
  const i = S.lijst.indexOf(x), vorige = S.lijst[i - 1], volgende = S.lijst[i + 1];
  const proef = x.proef ? `<div class="o-proef">${x.proef.replace(/\{(\w+)\}/g, (_, n) => icoon(n))}</div>` : '';
  /* Een deur opent rustig: een zacht vlak in plaats van de hero, zodat de inhoud het woord heeft. */
  inhoud.innerHTML = `<div class="band zacht o-deurkop"><div class="wrap o-smal">
    <p class="boven"><a href="${S.pagina}">${esc(S.meervoud)}</a> · ${nr(i)}</p>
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
  inhoud.innerHTML = kopblok(S.meervoud, S.titel, tel(S.intro, soort)) + band(`${inhoud.innerHTML}
    <p class="o-telling">${esc(tel(S.telling, soort))}</p>${Deuren(soort)}
    ${S.slot ? `<p class="o-slot">${esc(S.slot)}</p>` : ''}`);
}

/* Het portaal: een vaste inhoudskolom links, genummerde secties rechts. Elke lijst toont zich volgens haar trap. */
function Portaal() {
  inhoud.innerHTML = tel(inhoud.innerHTML);
  const secties = [...inhoud.querySelectorAll('[data-sectie]')];
  const kop = inhoud.querySelector('[data-kop]');
  inhoud.innerHTML = kopblok(kop.dataset.boven, kop.dataset.titel, kop.textContent.trim()) + `<div class="band"><div class="wrap o-portaal"><nav class="o-inhoud" aria-label="Inhoud"><p class="boven">Inhoud</p><ol>${secties.map((s, i) => `<li><a href="#${s.id}"><span class="o-nr">${String(i).padStart(2, '0')}</span>${esc(s.dataset.sectie)}</a></li>`).join('')}</ol></nav>
    <div>${secties.map((s, i) => `<section class="o-sectie" id="${s.id}"><h2><span class="o-nr">${String(i).padStart(2, '0')}</span>${esc(s.dataset.sectie)}</h2>${s.innerHTML}</section>`).join('')}</div></div></div>`;
  inhoud.querySelectorAll('[data-deuren]').forEach(e => { e.outerHTML = Trap(e.dataset.deuren); });
  /* Onderweg: de inhoudskolom toont rustig welke sectie je passeert, ook tijdens het glijden.
   * De meetlijn ligt net onder de kop, waar een sectie aankomt (scroll-margin 5.5625rem). */
  const links = new Map([...inhoud.querySelectorAll('.o-inhoud a')].map(a => [a.hash.slice(1), a]));
  const waarnemer = new IntersectionObserver(items => items.forEach(i => {
    if (i.isIntersecting) links.forEach((a, id) => a.classList.toggle('hier', id === i.target.id));
  }), { rootMargin: `-${Math.round(5.5625 * parseFloat(getComputedStyle(document.documentElement).fontSize))}px 0px -80% 0px` }); // 5.5625rem (89px), in pixels: volgt de gekozen grootte
  inhoud.querySelectorAll('.o-sectie').forEach(s => waarnemer.observe(s));
}

/* Glijden: Rit() en glijd() staan sinds stap 5 in js/beweging.js, gedeeld met de site. */
document.addEventListener('click', e => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;  // een nieuw tabblad blijft een nieuw tabblad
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
  const ontwerp = ['principe', 'gedraging', 'component', 'schrijfregel', 'les', 'hefboom', 'inclusie'].map(s => `<a href="${SOORTEN[s].pagina}">${esc(SOORTEN[s].meervoud)}</a>`).join('');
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
    <p class="boven">Met dank aan</p><h2>Waar dit ontwerp uit groeit</h2>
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
