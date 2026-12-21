/*
 * Het onthaal: tekent de acht secties uit config/onthaal.js. Hergebruikt PrincipleChip, StatusIndicator en
 * de Constellatie; de principes zelf blijven in config/principes.js.
 */
{
const $ = id => document.getElementById(id);
const O = ONTHAAL;
const alinea = t => `<p>${esc(t)}</p>`;
const mail = PARTIJ.contact ? 'mailto:' + PARTIJ.contact : null;
const adres = href => href === 'mail' ? mail : href;

document.querySelectorAll('[data-merkzin]').forEach(e => e.textContent = O.merkzin);

/* 2. Waarom zijn we nodig? Vijf menselijke ervaringen, in zachte vlakken. */
/* Aanhef: de eerste alinea is de korte beschrijving, wat volgt staat er gewoon onder. */
$('wNodigIntro').innerHTML = O.nodig.intro.map((t, i) => `<p${i ? '' : ' class="lead"'}>${esc(t)}</p>`).join('');
$('wNodig').innerHTML = O.nodig.ervaringen.map(([kop, uitleg]) => `<li><b>${esc(kop)}</b><p>${esc(uitleg)}</p></li>`).join('');
$('wNodigSlot').textContent = O.nodig.slot;

/* 3. Waar geloven we in? Zes richtingen, elk met de chip van het principe waar ze op steunt. */
const g = O.geloven;
$('wGelovenTekst').textContent = g.tekst;
$('wBuitenHokjes').textContent = g.buitenhokjes;
$('wRichtingen').innerHTML = g.richtingen.map(([wel, zonder, principe]) =>
  `<li><b>${esc(wel)}</b><span>${esc(zonder)}</span>${PrincipleChip(principe)}</li>`).join('');
$('wRichtingenNoot').textContent = g.noot;
$('wUitgangspunten').innerHTML = g.uitgangspunten.map(t => `<li>${icoon('vink')}<span>${esc(t)}</span></li>`).join('');
$('wDimensies').innerHTML = g.dimensies.map(([d, w]) => `<div><dt>${esc(d)}</dt><dd>${esc(w)}</dd></div>`).join('');
/* Beide lijsten delen hun rijen: de kop en zoveel rijen als de langste lijst (.twee.rijen in css/site.css). */
$('wDimensies').closest('.twee').style.setProperty('--rijen', 1 + Math.max(g.uitgangspunten.length, g.dimensies.length));
$('wVoorbeeldKop').textContent = g.voorbeeld.titel;
$('wVoorbeeld').innerHTML = g.voorbeeld.punten.map(t => `<li>${esc(t)}</li>`).join('');
$('wVoorbeeldSlot').textContent = g.voorbeeld.slot;

/* 4. Een ander perspectief: vijf delen in één veld, rond evenwicht. Geen links: wie wil, trekt aan een deel. */
$('wPerspectiefLead').textContent = O.perspectief.tekst[0];
$('wPerspectief').innerHTML = O.perspectief.tekst.slice(1).map(alinea).join('');
$('wSamenhang').setAttribute('viewBox', CONSTELLATIE_VIEWBOX);
$('wSamenhang').insertAdjacentHTML('beforeend', Constellatie(O.perspectief.delen, { adres: null, midden: O.perspectief.midden }));
$('wTrekHint').textContent = O.perspectief.hint;
$('wTerug').textContent = O.perspectief.terug;
Trekbaar($('wSamenhang'), { terug: $('wTerug') });

/* 5. Een technologisch kantelpunt, met drie nuances. */
const m = O.momentum;
$('wMomentumKop').textContent = m.kop;
$('wMomentum').innerHTML = m.tekst.map(alinea).join('');
$('wNuances').innerHTML = m.nuances.map(([wel, niet]) => `<li><b>${esc(wel)}</b> <span>${esc(niet)}</span></li>`).join('');

/* 6. Hoe we politiek anders aanpakken: zes stappen die rondgaan. */
$('wAanpak').innerHTML = O.aanpak.map(([ic, titel, tekst]) => `<li>${icoon(ic)}<b>${esc(titel)}</b><p>${esc(tekst)}</p></li>`).join('');

/* 7. Het menselijke verhaal: per kolom een shot uit het storyboard, en eronder het stuk leven dat hij draagt.
 *    Eén lijst, zodat beide lagen samen schuiven en een schermlezer ze samen voorleest.
 *    De eerste twee momenten staan er altijd helemaal: ze openen het verhaal. Hun lengte is de maat (VOLLEDIG):
 *    een moment dat niet langer is, staat er ook helemaal, want het past in dezelfde rij. Een langer moment toont
 *    zijn eerste alinea's (tot BEGIN woorden, minstens één) en een Lees verder, dat het hele moment in een venster
 *    opent: zo blijft de rij even hoog en verspringt er niets (principe Het kader staat stil). */
const v = O.verhaal, n = v.shots.length, nr = i => String(i + 1).padStart(2, '0');
const woorden = t => t.trim().split(/\s+/).length, lengte = m => woorden(m.tekst.join(' '));
const VOLLEDIG = Math.max(...v.mijn.slice(0, 2).map(lengte)), BEGIN = 50;
const begin = tekst => { let som = 0; return tekst.filter((t, j) => (som += woorden(t)) <= BEGIN || j === 0); };
const kort = m => lengte(m) <= VOLLEDIG;
$('wVerhaalIntro').textContent = v.intro;
$('wVerhaal').innerHTML = v.shots.map((shot, i) => {
  const m = v.mijn[i];
  const mijn = !m ? '' : `<div class="mijn"><span class="shotnr">Mijn verhaal</span><h3>${esc(m.titel)}</h3>${
    (kort(m) ? m.tekst : begin(m.tekst)).map(alinea).join('')}${
    kort(m) ? '' : `<button type="button" class="leesverder" data-moment="${i}" aria-haspopup="dialog">Lees verder<span class="chevron" aria-hidden="true"></span></button>`}${
    m.verwijzing ? Doorgang(m.verwijzing[0], m.verwijzing[1], { links: true }) : ''}${
    m.slot ? `<p class="slotzin">${esc(m.slot)}</p>` : ''}</div>`;
  return `<li aria-label="Shot ${i + 1} van ${n}"${m?.kantelpunt ? ' class="kantelpunt"' : ''}><div class="shot"><span class="shotnr">${nr(i)} <span>/ ${n}</span></span><p>${esc(shot)}</p></div>${mijn}</li>`;
}).join('');
/* Het kantelpunt krijgt een bredere kolom: meer lucht rond hetzelfde woord, geen extra inhoud. */
const k = v.mijn.findIndex(m => m?.kantelpunt);
if (k >= 0) $('wVerhaal').style.gridTemplateColumns = `repeat(${k}, var(--kolom)) calc(var(--kolom) * 1.3) repeat(${n - k - 1}, var(--kolom))`;
/* Het venster: het hele moment, met zijn shot erboven. Sluiten met de knop, Escape of een klik ernaast. */
const venster = $('verhaalDialoog');
$('wVerhaal').addEventListener('click', e => {
  const knop = e.target.closest('.leesverder');
  if (!knop) return;
  const i = Number(knop.dataset.moment), m = v.mijn[i];
  $('verhaalInhoud').innerHTML = `<span class="shotnr">${nr(i)} <span>/ ${n}</span></span><p class="vraag">${esc(v.shots[i])}</p>
    <span class="shotnr mijnlabel">Mijn verhaal</span><h2 id="verhaalTitel">${esc(m.titel)}</h2>${m.tekst.map(alinea).join('')}${m.slot ? `<p class="slotzin">${esc(m.slot)}</p>` : ''}`;
  venster.showModal();
});
$('verhaalSluit').addEventListener('click', () => venster.close());
venster.addEventListener('click', e => { if (e.target === venster) venster.close(); });

/* 8. Uitnodiging: wat vandaag kan, en wat nog niet. */
$('wMeedoen').innerHTML = O.meedoen.map(d => {
  const [href, tekst] = d.actie, doel = adres(href);
  return `<div class="vorm${d.kan ? ' kan' : ''}">${icoon(d.icoon)}<b>${esc(d.titel)}</b><p>${esc(d.tekst)}</p>
    ${StatusIndicator(d.kan ? 'gedaan' : 'open', 'stand', d.stand)}
    ${doel ? `<a class="btn klein-btn" href="${esc(doel)}">${esc(tekst)}</a>` : ''}</div>`;
}).join('');

/* Het kantelpunt: de vier pijlers als poorten naar binnen. */
$('wBinnen').innerHTML = O.binnen.map(([href, ic, titel, tekst]) =>
  `<li><a href="${esc(href)}">${icoon(ic)}<b>${esc(titel)}</b><span>${esc(tekst)}</span></a></li>`).join('');
}
