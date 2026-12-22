/*
 * Gedrag van de site: identiteit toepassen, de vier pijlers tekenen, routing.
 * Alle inhoud komt uit config.js, config/*.js en data/*.js.
 */
{
const alle = sel => document.querySelectorAll(sel);

/* ---------- 1. Identiteit ---------- */
pasIdentiteitToe(PARTIJ);
alle('[data-status]').forEach(e => e.textContent = e.closest('.badge') ? 'Partij ' + PARTIJ.status : PARTIJ.status);
alle('[data-motto]').forEach(e => e.textContent = PARTIJ.motto);
alle('[data-actueel]').forEach(e => e.textContent = datum(PARTIJ.laatsteActualisatie));
alle('#logoMerk,[data-logo-merk]').forEach(e => {
  if (PARTIJ.logo) e.innerHTML = `<img src="${esc(PARTIJ.logo)}" alt="">`; else e.textContent = PARTIJ.initiaal;
});
const mailto = PARTIJ.contact ? 'mailto:' + PARTIJ.contact : null;
if (mailto) {
  alle('[data-contact]').forEach(e => e.innerHTML = `<a href="${esc(mailto)}">${esc(PARTIJ.contact)}</a>`);
  alle('[data-contact-link]').forEach(e => e.href = mailto);
  alle('[data-contact-noot]').forEach(e => e.hidden = false);
}
if (TECHNIEK.privacyverklaring) alle('[data-privacy]').forEach(e => e.innerHTML = `<a href="${esc(TECHNIEK.privacyverklaring)}">Privacyverklaring</a>`);
alle('[data-martine]').forEach(e => { e.href = BRONNEN[MARTINE_BRON].url; e.rel = 'noopener'; });
alle('[data-bewijs]').forEach(e => { e.outerHTML = EvidenceReference(e.dataset.bewijs); });
alle('[data-broncode]').forEach(e => e.href = TECHNIEK.broncode);
alle('[data-licentie]').forEach(e => e.href = TECHNIEK.licentie);
alle('[data-sjabloon]').forEach(e => e.href = TECHNIEK.sjabloon);
vulIconen();

/* Spiraalmotief: een gulden spiraal als achtergrond van de hero. */
(() => {
  const b = 0.30635, pts = [];
  for (let t = 0; t < 4.2 * Math.PI; t += 0.05) { const r = 3 * Math.exp(b * t); pts.push([200 + r * Math.cos(t), 200 + r * Math.sin(t)]); }
  const d = 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
  alle('#spiraalPad,[data-spiraal]').forEach(e => e.setAttribute('d', d));
})();

/* ---------- 2. Tellingen en kaart ---------- */
let verkiezing = 'kamer';
let gekozenKK = null;
const telling = k => GEVERIFIEERD.stand[k] || 0;
const drempel = k => KK[k][verkiezing];
const actieveKK = () => Object.keys(KK).filter(drempel);

/* Een gemeente uit de lijst, als [naam, kieskring]: de volle naam, of het eerste deel ervan (Amblève voor Amblève (Amel)). */
const gemeenteVan = v => {
  v = (v || '').trim().toLowerCase();
  return GEMEENTEN.find(([n]) => n.toLowerCase() === v) || GEMEENTEN.find(([n]) => n.toLowerCase().split(/ \/ | \(/)[0] === v) || null;
};
const kieskringVan = v => gemeenteVan(v)?.[1] ?? null;

const naarXY = ([lon, lat]) => [(lon - 2.5) * Math.cos(50.5 * Math.PI / 180) * 100, (51.55 - lat) * 100];
const VORM = VORMEN.map(f => {
  let d = '', sx = 0, sy = 0, c = 0;
  f.polys.forEach(p => p.forEach(r => { d += r.map((pt, i) => { const [x, y] = naarXY(pt); sx += x; sy += y; c++; return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join('') + 'Z'; }));
  return { id: f.id, d, cx: sx / c, cy: sy / c };
});
const KADER = (() => {
  let a = [1e9, 1e9, -1e9, -1e9];
  VORMEN.forEach(f => f.polys.forEach(p => p[0].forEach(pt => { const [x, y] = naarXY(pt); a = [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x), Math.max(a[3], y)]; })));
  return `${(a[0] - 4).toFixed(1)} ${(a[1] - 4).toFixed(1)} ${(a[2] - a[0] + 8).toFixed(1)} ${(a[3] - a[1] + 8).toFixed(1)}`;
})();
const LABEL = { BRU: [0, 1], VBR: [22, 2], WBR: [0, 4], OVL: [-2, 4], WVL: [2, 4], ANT: [4, 4] };
const kort = n => n.replace('-Hoofdstad', '').replace('-Vlaanderen', '-Vl.').replace('-Brabant', '-Br.');
const kleurVan = k => {
  const g = drempel(k);
  if (!g) return 'var(--k3)';
  const t = telling(k);
  if (t >= g) return 'var(--accent)';
  if (!t) return 'var(--k0)';
  return `color-mix(in srgb, var(--kleur) ${Math.round(25 + 75 * t / g)}%, var(--k0))`;
};
function tekenKaart(svg, metLabels) {
  svg.setAttribute('viewBox', KADER);
  svg.innerHTML = VORM.map(v => `<path d="${v.d}" data-k="${v.id}" fill="${kleurVan(v.id)}" class="${gekozenKK === v.id ? 'gekozen' : ''}"><title>${esc(KK[v.id].n)}: ${fmt(telling(v.id))}${drempel(v.id) ? ' van ' + drempel(v.id) : ' (n.v.t.)'}</title></path>`).join('') +
    (metLabels ? VORM.map(v => { const o = LABEL[v.id] || [0, 0]; return `<text x="${(v.cx + o[0]).toFixed(1)}" y="${(v.cy + o[1]).toFixed(1)}" text-anchor="middle" class="${v.id === 'BRU' ? 's' : ''}">${esc(kort(KK[v.id].n))}</text>`; }).join('') : '');
}
const gehaald = () => actieveKK().filter(k => telling(k) >= drempel(k)).length;
const totaalGeverifieerd = () => Object.values(GEVERIFIEERD.stand).reduce((s, n) => s + n, 0);

/* ---------- 3. Programma ---------- */
/* Pijlers van een samenleving: een keuzevak zoals de principes, en voor elke pijler een eigen pagina (#pijler-<id>).
 * Alle pagina's worden één keer getekend; het adres kiest welke zichtbaar is, vóór route() ernaartoe scrolt. */
const verhaalVolgt = z => z.verhaalVolgt || 'Verhaal volgt. Het komt van een echt mens; we verzinnen het niet.';
/* Het verhaal: één alinea of een lijst alinea's. Zolang het ontbreekt, een eerlijke plaatshouder en een gestippelde tegel. */
const Verhaal = z => z.verhaal ? [].concat(z.verhaal).map(t => `<p>${esc(t)}</p>`).join('') : `<p class="klein">${esc(verhaalVolgt(z))}</p>`;
const voorstelMetPunt = id => PROGRAMMA.flatMap(pp => pp.voorstellen.map(v => [v, pp])).find(([v]) => v.id === id);
/* Een eigen voorstel van een pijler: tekst, hoe het vandaag werkt, en de bronnen. */
function PillarProposal(v) {
  return `<section class="pijlervoorstel">${StatusIndicator('ontwerp', 'stand', 'Ontwerpvoorstel')}<h4>${esc(v.titel)}</h4>
    ${v.tekst.map(t => `<p>${esc(t)}</p>`).join('')}
    ${v.vandaag ? `<p class="klein"><b>Vandaag.</b> ${esc(v.vandaag)}</p>` : ''}
    ${(v.bronnen || []).map(id => EvidenceReference(id)).join('')}</section>`;
}
/* Verdieping: een uitklapper onder de voorstellen (groeiladder: de kern open, de verdieping gevouwen). */
function PillarDeepening(d) {
  return `<details class="verder"><summary>${esc(d.titel)}</summary>
    ${d.tekst.map(t => `<p>${esc(t)}</p>`).join('')}
    <dl class="pijlerdomeinen">${d.lijst.map(([kop, wat]) => `<div><dt>${esc(kop)}</dt><dd>${esc(wat)}</dd></div>`).join('')}</dl>
    ${d.slot ? `<p>${esc(d.slot)}</p>` : ''}${(d.bronnen || []).map(id => EvidenceReference(id)).join('')}</details>`;
}
function SocietyPage(z, nr) {
  const [v, pp] = (z.voorstel && voorstelMetPunt(z.voorstel)) || [];
  const verhaal = Verhaal(z);
  const kern = v ? `<p><b>${esc(v.titel)}</b></p><p>${esc(v.samenvatting)}</p>${Doorgang(`#punt-${pp.id}`, `Naar ${pp.titel.toLowerCase()} in ons programma`, { links: true, stand: 'Ontwerpvoorstel, nog geen standpunt' })}` : '<p class="klein">Voorstel volgt.</p>';
  const inhoud = z.voorstellen
    ? `<div class="pijlerpagina"><section><h3>Een menselijk verhaal</h3>${verhaal}</section>
       <h3>Voorstellen</h3><div class="twee pijlervoorstellen">${z.voorstellen.map(PillarProposal).join('')}</div>
       ${z.verdieping ? PillarDeepening(z.verdieping) : ''}</div>`
    : `<div class="twee pijlerpagina"><section><h3>Een menselijk verhaal</h3>${verhaal}</section><section><h3>Kernvoorstel</h3>${kern}</section></div>`;
  return `<article class="band" id="pijler-${esc(z.id)}" hidden><div class="wrap">
    <div class="aanhef"><p class="boven">Pijler ${nr} van ${SAMENLEVING.length}</p><div class="kop-ic">${icoon(z.icoon)}<h2>${esc(z.naam)}</h2></div></div>
    ${inhoud}
    <h3>Principes onder deze pijler</h3>
    ${z.principes.length ? `<div class="chips">${z.principes.map(PrincipleChip).join('')}</div>` : '<p class="klein">Nog geen van onze principes valt onder deze pijler.</p>'}
    ${Doorgang('#samenleving', 'Alle dertien pijlers', { links: true })}
  </div></article>`;
}
/* Het pijlerblok: hetzelfde keuzevak als de principes. Twee vlakken: een menselijk verhaal en het kernvoorstel. */
function PillarDetail(z) {
  const [v, pp] = (z.voorstel && voorstelMetPunt(z.voorstel)) || [];
  const kern = z.kern ? `<p>${esc(z.kern)}</p>`
    : v ? `<p><b>${esc(v.titel)}</b></p><p>${esc(v.samenvatting)}</p><p class="klein">Een ontwerpvoorstel uit <a href="#punt-${esc(pp.id)}">${esc(pp.titel)}</a>, nog geen standpunt.</p>`
    : '<p class="klein">Voorstel volgt.</p>';
  return `<div class="kop-ic">${icoon(z.icoon)}<h3>${esc(z.naam)}</h3></div>
    ${z.principes.length ? `<div class="chips" aria-label="Principes onder deze pijler">${z.principes.map(PrincipleChip).join('')}</div>` : '<p class="definitie">Nog geen van onze principes valt onder deze pijler.</p>'}
    <div class="vlak" data-vlak="verhaal">${Verhaal(z)}</div>
    <div class="vlak" data-vlak="voorstel">${kern}</div>
    ${Doorgang(`#pijler-${z.id}`, 'Naar de eigen pagina', { links: true })}`;
}
const toonSamenleving = Keuzevak($('samenlevingRooster'), $('samenlevingStapel'), SAMENLEVING, z => z.id, z => Tegel(z, 'samenleving', '', !z.verhaal), PillarDetail, id => toonSamenleving(id));
Vlakken($('samenlevingStapel'), $('samenlevingLagen'), 'verhaal');
/* Een adres als #samenleving-recht-en-justitie kiest die pijler, zoals #punt-… een programmapunt. */
const samenlevingUitAdres = () => { const m = location.hash.match(/^#samenleving-(.+)$/); toonSamenleving(m && samenlevingspijler(m[1]) ? m[1] : (SAMENLEVING.find(z => z.verhaal) || SAMENLEVING[0]).id); };
addEventListener('hashchange', samenlevingUitAdres);
samenlevingUitAdres();
$('samenlevingspijlers').innerHTML = SAMENLEVING.map((z, i) => SocietyPage(z, i + 1)).join('');
const pijlerpaginaUitAdres = () => alle('#samenlevingspijlers>article').forEach(a => { a.hidden = '#' + a.id !== location.hash; });
addEventListener('hashchange', pijlerpaginaUitAdres);
pijlerpaginaUitAdres();

/* Principes als keuzevak; daarbinnen wisselt "In de praktijk" met "Verder dan de wet". */
let gekozenPrincipe = PRINCIPES[0].id;
function PrincipleDetail(p) {
  const punten = PROGRAMMA.filter(pp => pp.principes.includes(p.id));
  const v = p.verderDanDeWet;
  const z = pijlerVanPrincipe(p.id);
  return `<div class="kop-ic">${icoon(p.icoon)}<h3>${esc(p.naam)}</h3></div><p class="definitie">${esc(p.betekenis)}</p>
    <div class="vlak" data-vlak="praktijk">
      <p class="bijschrift">Bijvoorbeeld</p><p>${esc(p.praktijk)}</p>
      <h4>In ons programma</h4>
      ${punten.length ? `<ul>${punten.map(pp => `<li><a href="#punt-${esc(pp.id)}">${esc(pp.titel)}</a></li>`).join('')}</ul>` : '<p>Een algemeen principe, niet aan één programmapunt gebonden.</p>'}
      ${z ? `<p class="klein">Onder de pijler <a href="#samenleving-${esc(z.id)}">${esc(z.naam)}</a>.</p>` : ''}
    </div>
    <div class="vlak" data-vlak="verder">${v ? `<dl>
      <dt>Wat het beschermt</dt><dd>${esc(v.beschermt)}</dd>
      <dt>Hoe het werkt</dt><dd>${esc(v.architectuur)}</dd>
      <dt>Wat het mogelijk maakt</dt><dd>${esc(v.ontplooiing)}</dd>
      ${v.toets ? `<dt>Toetsvraag</dt><dd>${esc(v.toets)}</dd>` : ''}</dl>
      <p class="klein">Een eerste interpretatie, geen bewijs van wettelijke conformiteit. <a href="#ai-ontplooiing">Waarom verder dan de wet?</a></p>` : ''}</div>`;
}
const toonPrincipe = Keuzevak($('principesRooster'), $('principeStapel'), PRINCIPES, p => p.id, p => PrincipleCard(p, false), PrincipleDetail, id => kiesPrincipe(id, false));
const tekenPrincipes = () => toonPrincipe(gekozenPrincipe);
Vlakken($('principeStapel'), $('principeLagen'), 'praktijk');
function kiesPrincipe(id, scroll) {
  gekozenPrincipe = id;
  tekenPrincipes();
  if (scroll) {
    if (location.hash !== '#principes') history.pushState(null, '', '#principes');
    const zelfde = $('programma').classList.contains('aan');
    if (!zelfde) toonView('programma');
    if (zelfde) glijd($('principes')); else $('principes').scrollIntoView();
  }
}
document.addEventListener('click', e => { const c = e.target.closest('.chip[data-principe]'); if (c) kiesPrincipe(c.dataset.principe, true); });
tekenPrincipes();
$('verdedigLijst').innerHTML = VERDEDIGEN.map(v => `<li>${icoon('vink')}<a href="${esc(v.waar)}">${esc(v.tekst)}</a></li>`).join('');
/* Pijlers als keuzevak; een adres als #punt-open-bestuur kiest die pijler. */
const nrVan = pp => PROGRAMMA.indexOf(pp) + 1;
const toonPijler = Keuzevak($('pijlerRooster'), $('pijlerStapel'), PROGRAMMA, pp => pp.id, pp => ProgrammeTile(pp, nrVan(pp)), pp => ProgrammeDetail(pp, nrVan(pp)), id => toonPijler(id));
Vlakken($('pijlerStapel'), $('pijlerLagen'), 'uitdaging');
const pijlerUitAdres = () => { const m = location.hash.match(/^#punt-(.+)$/); toonPijler(m && PROGRAMMA.some(pp => pp.id === m[1]) ? m[1] : PROGRAMMA[0].id); };
addEventListener('hashchange', pijlerUitAdres);
pijlerUitAdres();
$('spanningen').innerHTML = SPANNINGEN.map(Tension).join('');
document.querySelectorAll('[data-slot]').forEach(e => { e.innerHTML = SlotBand(SLOTEN[e.dataset.slot]); });

function tekenHero() {
  verkiezing = 'kamer';
  tekenKaart($('heroKaart'), false);
  const n = totaalGeverifieerd();
  $('heroStand').textContent = n
    ? `${fmt(n)} geverifieerde handtekeningen · ${gehaald()} van ${actieveKK().length} kieskringen boven de drempel`
    : `Nog geen geverifieerde handtekeningen. 0 van ${actieveKK().length} kieskringen. Bekijk de stand →`;
}

/* ---------- 4. Teken ---------- */
const kan = v => v.beschikbaar && (v.kanaal !== 'mail' || mailto);
$('steunvormen').innerHTML = STEUNVORMEN.map(v => `<div class="vorm ${v.wettelijk ? 'wettelijk' : ''} ${kan(v) ? 'kan' : ''}"><b>${esc(v.titel)}</b><p>${metMartine(esc(v.uitleg))}</p><p class="klein">${esc(v.gewicht)}</p>${kan(v)
  ? (v.kanaal === 'mail' ? `<a class="btn vol klein-btn" href="${esc(mailto)}" title="${esc(PARTIJ.contact)}">${icoon('pijl')}Stuur een e-mail</a>` : StatusIndicator('gedaan', 'stand', 'Mogelijk'))
  : StatusIndicator('open', 'stand', 'Nog niet mogelijk')}</div>`).join('');

/* Het paneel naast het formulier: de kieskring van de gekozen gemeente. Een andere kieskring ademt in (ademWissel). */
function kkPaneel(el, k) {
  if (el.dataset.kk === String(k)) return;
  const eerst = !('kk' in el.dataset);
  el.dataset.kk = k;
  const g = k && KK[k].kamer, t = k && telling(k), link = k && MARTINE[k];
  const html = !k ? `<span class="klein">Jouw kieskring</span><h2>Kies je gemeente</h2><p class="klein">Voor de Kamer zijn 200 tot 500 handtekeningen nodig per kieskring.</p>`
    : `<span class="klein">Jouw kieskring</span><h2>${esc(KK[k].n)}</h2>
    <span class="groot">${fmt(g)}</span><span>handtekeningen nodig voor de Kamer</span>
    ${Balk(t, g, 'ruim')}
    <p class="klein">${t ? `${fmt(t)} geverifieerd` : 'Nog geen geverifieerde handtekeningen.'} ${link ? `<a href="${esc(link)}" rel="noopener">Teken officieel in Martine</a>` : metMartine('Onze lijst staat nog niet in Martine.')}</p>`;
  if (eerst) el.innerHTML = html; else ademWissel(el, () => { el.innerHTML = html; });
}
kkPaneel($('tPaneel'), null);

const tGem = $('tGemeente');
/* Eén gemeentekeuze voor elk gemeenteveld; elke suggestie toont haar kieskring. */
alle('#tGemeente,#bGemeente').forEach(v => Gemeentekeuze(v, n => KK[kieskringVan(n)]?.n));
tGem.addEventListener('input', () => {
  const k = kieskringVan(tGem.value);
  kkPaneel($('tPaneel'), k);
  ademTekst($('tGemInfo'), k ? `Je hoort bij de kieskring ${KK[k].n}.` : 'Uit je gemeente volgt je kieskring.');
});

/* Steunbelofte: naam, gemeente en handtekening volstaan. Contact is optioneel, en dient alleen voor de volgende stap.
 * Demonstratie: valideert, en verstuurt en bewaart niets zolang er geen backend is. */
const hand = Handtekenvak($('tHand'));
$('tHandWis').addEventListener('click', () => hand.wis());
$('fTeken').addEventListener('submit', e => {
  e.preventDefault();
  const v = { voornaam: $('tVoornaam').value.trim(), naam: $('tNaam').value.trim(), mail: $('tMail').value.trim(), gsm: $('tGsm').value.trim() };
  const k = kieskringVan(tGem.value), fouten = [];
  if (!v.voornaam || !v.naam) fouten.push('Vul je voornaam en naam in.');
  if (!k) fouten.push('Kies je gemeente uit de lijst.');
  if (hand.leeg()) fouten.push('Zet je handtekening in het vak.');
  if (v.mail && !/^\S+@\S+\.\S+$/.test(v.mail)) fouten.push('Controleer je e-mailadres.');
  if (v.gsm && !/^\+?[\d\s./()-]{9,}$/.test(v.gsm)) fouten.push('Controleer je gsm-nummer.');
  if (fouten.some(f => f.includes('e-mail') || f.includes('gsm'))) $('tContact').open = true;
  ademTekst($('tFout'), fouten.join(' '));
  if (fouten.length) return;
  const melding = $('tResultaat');
  const tekst = TECHNIEK.backend
    ? '<b>Bedankt.</b> Je steunbelofte is genoteerd.'
    : `<b>Het formulier werkt.</b> In de echte versie telt je belofte mee in de kieskring ${esc(KK[k].n)}.${v.mail || v.gsm ? metMartine(' Wanneer we starten, nodigen we je uit voor de handtekening in Martine.') : ''} Nu is er niets verstuurd of bewaard.`;
  ademWissel(melding, () => { melding.hidden = false; melding.innerHTML = tekst; });
  $('fTeken').reset(); hand.wis(); $('tContact').open = false;
  kkPaneel($('tPaneel'), null); ademTekst($('tGemInfo'), 'Uit je gemeente volgt je kieskring.');
  melding.scrollIntoView({ block: 'nearest' });
});
/* Testgegevens: het proces tonen zonder echte persoonsgegevens. */
$('tTest').addEventListener('click', () => {
  Object.entries({ tVoornaam: 'Test', tNaam: 'Persoon', tGemeente: 'Leuven', tMail: 'test@voorbeeld.be' }).forEach(([id, w]) => $(id).value = w);
  tGem.dispatchEvent(new Event('input'));
  hand.voorbeeld();
});

/* Drie wijzen in één kaart (Stil kiezen): de kaart wisselt, nooit de pagina.
 * Kosteloos eerst; de symbolische euro is vrijwillig; itsme staat doorgehaald, met de reden erbij. */
function kiesWijze(w) {
  alle('#tWijze [data-wijze]').forEach(b => b.setAttribute('aria-selected', b.dataset.wijze === w));
  ademWissel($('belofte').querySelector('.stapel'), () => alle('#belofte .stapel>.laag').forEach(l => l.classList.toggle('aan', l.dataset.voor === w)));
  /* Bij itsme tekent niemand: het paneel met de kieskring ademt uit en verdwijnt. */
  const paneel = $('tPaneel'), weg = w === 'itsme';
  if (paneel.hidden !== weg) ademWissel(paneel, () => { paneel.hidden = weg; });
}
/* De kaart groeit en krimpt mee met de gekozen wijze, de melding en het paneel (ademKader in js/beweging.js). */
ademKader($('belofte').querySelector('.formkaart'));
alle('#belofte [data-wijze]').forEach(b => b.addEventListener('click', () => kiesWijze(b.dataset.wijze)));
const wijzeUitAdres = () => { if (location.hash === '#teken-itsme') kiesWijze('itsme'); };
addEventListener('hashchange', wijzeUitAdres);
wijzeUitAdres();
/* De symbolische euro komt uit één instelling (TECHNIEK.betaling): rekening en betaalcode.
 * Zolang de code een voorbeeld is, staat de noot erbij. */
const betaling = TECHNIEK.betaling, code = betaling.code;
Object.assign($('bQr'), { src: code.beeld, alt: code.echt ? `Betaalcode: € 1 aan ${betaling.naam}, IBAN ${betaling.iban}, mededeling ${betaling.mededeling}` : 'Voorbeeld van een betaalcode, niet werkend' });
alle('#lBijdrage [data-voorbeeld]').forEach(e => { e.hidden = code.echt; });
$('bIban').textContent = betaling.iban; $('bNaam').textContent = betaling.naam; $('bBank').textContent = betaling.bank;
/* De gemeente bij de euro is indicatief: ze komt achter de mededeling, zodat we de spreiding over de kieskringen zien.
 * Alleen een gemeente uit de lijst telt. Dan maakt de browser de betaalcode met die mededeling; anders blijft het vaste beeld. */
let getoond = betaling.mededeling;
function toonBetaling() {
  const g = gemeenteVan($('bGemeente').value), tekst = g ? `${betaling.mededeling} - ${g[0]}` : betaling.mededeling;
  $('bMededeling').textContent = tekst;
  kkPaneel($('tPaneel'), g?.[1] ?? null);
  if (tekst === getoond) return;
  getoond = tekst;
  const img = $('bQr'), src = g ? QrBeeld(QrMatrix(EpcTekst({ ...betaling, mededeling: tekst }))) : code.beeld;
  const alt = g || code.echt ? `Betaalcode: € 1 aan ${betaling.naam}, IBAN ${betaling.iban}, mededeling ${tekst}` : 'Voorbeeld van een betaalcode, niet werkend';
  /* De oude code ademt uit, de nieuwe in (ademWissel in js/beweging.js). */
  ademWissel(img, () => {
    Object.assign(img, { src, alt });
    alle('#lBijdrage [data-voorbeeld]').forEach(e => { e.hidden = !!g || code.echt; });
  });
}
toonBetaling();
$('bGemeente').addEventListener('input', toonBetaling);
/* Kopieer: lukt het klembord niet, dan staat de tekst geselecteerd en kopieer je hem zelf. Een IBAN gaat zonder spaties. */
alle('[data-kopieer]').forEach(knop => knop.addEventListener('click', async () => {
  const doel = $(knop.dataset.kopieer);
  let melding = 'Gekopieerd';
  try { await navigator.clipboard.writeText(doel === $('bIban') ? betaling.iban.replace(/\s/g, '') : doel.textContent); }
  catch { getSelection().selectAllChildren(doel); melding = 'Geselecteerd'; }
  knop.textContent = $('bGekopieerd').textContent = melding;
  setTimeout(() => { knop.textContent = 'Kopieer'; $('bGekopieerd').textContent = ''; }, 2000);
}));

/* ---------- 5. Opvolging ---------- */
const alleItems = VEREISTEN.flatMap(g => g.items);
function tekenOpvolging() {
  const n = totaalGeverifieerd(), ks = actieveKK();
  const nodig = ks.reduce((s, k) => s + drempel(k), 0);
  $('oLead').textContent = n
    ? `${fmt(n)} geverifieerde handtekeningen, bijgewerkt op ${datum(GEVERIFIEERD.bijgewerkt)} (${GEVERIFIEERD.bron}).`
    : 'De verzameling van handtekeningen is nog niet gestart. Hier zie je wat ervoor nodig is en hoe ver we staan.';
  $('oCijfers').innerHTML = [
    [fmt(n), 'geverifieerde handtekeningen'],
    [`${gehaald()} / ${ks.length}`, 'kieskringen boven de drempel'],
    [fmt(nodig), `handtekeningen nodig (${VERKIEZING_NAAM[verkiezing]})`],
    [`${alleItems.filter(v => v.status === 'gedaan').length} / ${alleItems.length}`, 'vereisten afgerond']
  ].map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
  $('oActueel').textContent = `Inhoud laatst nagekeken op ${datum(PARTIJ.laatsteActualisatie)}. Wettelijke regels zoals ze golden voor ${REGELS_GELDIG_VOOR}.`;
  tekenKaart($('oKaart'), true);
  const volgorde = Object.keys(KK).sort((a, b) => (drempel(b) ? 1 : 0) - (drempel(a) ? 1 : 0) || drempel(b) - drempel(a) || KK[a].n.localeCompare(KK[b].n));
  $('oRijen').innerHTML = volgorde.map(k => ProgressIndicator({ label: KK[k].n, waarde: telling(k), doel: drempel(k), sleutel: k, gekozen: k === gekozenKK })).join('');
  if (gekozenKK) {
    const g = drempel(gekozenKK), t = telling(gekozenKK);
    $('oSelNaam').textContent = KK[gekozenKK].n;
    $('oSelTekst').textContent = !g ? 'Geen kieskring voor deze verkiezing.' : t >= g ? `Drempel gehaald: ${fmt(t)} van ${fmt(g)}.` : `${fmt(t)} van de ${fmt(g)} nodige handtekeningen. Nog ${fmt(g - t)} te gaan.`;
  } else {
    $('oSelNaam').textContent = 'Alle kieskringen';
    $('oSelTekst').textContent = 'Kies een kieskring op de kaart of in de lijst.';
  }
  $('oTelNoot').innerHTML = GEVERIFIEERD.bijgewerkt
    ? esc(`Geverifieerde steun volgens ${GEVERIFIEERD.bron}, bijgewerkt op ${datum(GEVERIFIEERD.bijgewerkt)}.`)
    : metMartine('We tonen alleen geverifieerde handtekeningen: geteld in Martine of door de gemeente gecontroleerd. Er zijn er nog geen.');
  $('oSenaat').hidden = verkiezing !== 'senaat';
  $('oSenaat').textContent = SENAAT_NOOT;
  $('oDrempelBron').innerHTML = EvidenceReference(DREMPEL_BRON[verkiezing]);
}
const kiesKK = k => { gekozenKK = gekozenKK === k ? null : k; tekenOpvolging(); };
$('oKaart').addEventListener('click', e => { const k = e.target.dataset?.k; if (k) kiesKK(k); });
$('oRijen').addEventListener('click', e => { const r = e.target.closest('[data-k]'); if (r) kiesKK(r.dataset.k); });
$('oRijen').addEventListener('keydown', e => { const r = e.target.closest('[data-k]'); if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); kiesKK(r.dataset.k); } });
alle('#kieskringen .seg button').forEach(b => b.addEventListener('click', () => {
  verkiezing = b.dataset.el;
  alle('#kieskringen .seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
  tekenOpvolging();
}));
$('oRegelsNoot').textContent = `De vereisten zoals ze golden voor ${REGELS_GELDIG_VOOR}. De FOD Binnenlandse Zaken werkt ze bij voor 2029; we controleren ze opnieuw zodra die versie verschijnt. De status toont onze werkelijke stand.`;
$('oSoorten').innerHTML = Object.keys(SOORTEN).map(k => `<p>${SoortLabel(k)} ${esc(SOORTEN[k].uitleg)}</p>`).join('');
/* Vereisten: een bord met de wettelijke groepen, en daaronder wat we onszelf opleggen, met een eigen intro. */
const eigen = VEREISTEN.find(g => g.statuten);
$('oVereisten').innerHTML = `<div class="bord">${VEREISTEN.filter(g => g !== eigen).map(VereisteBaan).join('')}</div>
  <section class="eigen-afspraken"><div class="kop-ic">${icoon(eigen.icoon)}<h3>${esc(eigen.titel)}</h3></div><p>${esc(eigen.intro)}</p>
    <ul class="bordkaarten evenwichtig">${eigen.items.map(VereisteItem).join('')}</ul>
    ${Doorgang('#statuten', 'Lees het gedachtegoed achter onze statuten')}</section>`;
$('oFasen').innerHTML = OBSERVATORIUM.map((f, i) => `<li class="${f.nu ? 'nu' : ''}"><span class="pnr">${i + 1}</span><div><b>${esc(f.titel)}</b>${f.nu ? ' <span class="rol">Vandaag</span>' : ''}<span>${esc(f.wat)}</span>${f.link ? `<a href="${esc(f.link)}">Meer ${icoon('pijl')}</a>` : ''}</div></li>`).join('');
$('oDeadlines').innerHTML = DEADLINES.map(d => `<li class="${d.onzeker ? 'onzeker' : ''}"><b>${esc(d.wat)}</b>${esc(d.wanneer)}${d.uitleg ? `<p class="klein">${esc(d.uitleg)}</p>` : ''}${d.bron ? '<br>' + EvidenceReference(d.bron) : ''}</li>`).join('');
/* De stand komt uit STAND in componenten.js: vinkje = gedaan, spiraal = bezig, klokje = nog te doen. */
$('oStandLegende').innerHTML = Object.entries(STAND).map(([s, st]) => `<span class="t-${s}">${icoon(st.icoon)}${st.label}</span>`).join('');
$('oTransparantie').innerHTML = TRANSPARANTIE.map(g => `<section><h3>${esc(g.titel)}</h3><ul>${g.items.map(([t, s, link]) => `<li class="t-${esc(s)}">${icoon(STAND[s].icoon, STAND[s].label)}<span>${esc(t)}${link ? ` <a href="${esc(link)}">Bekijk de verkenning</a>` : ''}</span></li>`).join('')}</ul></section>`).join('');
$('oBronnen').innerHTML = BronnenPerUitgever();

/* ---------- 6. Laboratorium ---------- */
$('lNiveaus').innerHTML = KENNISNIVEAUS.map(([n, u]) => `<li><b>${esc(n)}</b><span>${esc(u)}</span></li>`).join('');
$('lLijnen').innerHTML = ONDERZOEK.map(ResearchCard).join('');
/* Details van een onderzoekslijn in een pop-up; links erin sluiten de pop-up. */
const dialoog = $('lijnDialoog');
$('lLijnen').addEventListener('click', e => {
  const b = e.target.closest('[data-lijn]');
  if (!b) return;
  $('lijnInhoud').innerHTML = ResearchDetail(onderzoekslijn(b.dataset.lijn));
  dialoog.showModal();
});
$('lijnSluit').addEventListener('click', () => dialoog.close());
dialoog.addEventListener('click', e => { if (e.target === dialoog || e.target.closest('a, .chip')) dialoog.close(); });
/* Carousel: native scroll-snap; de knoppen schuiven één kaart van de rij die ze bedienen (aria-controls). */
document.querySelectorAll('[data-schuif]').forEach(b => b.addEventListener('click', () => {
  const rij = $(b.getAttribute('aria-controls')), kaart = rij.firstElementChild;
  rij.scrollBy({ left: Number(b.dataset.schuif) * (kaart ? kaart.offsetWidth + (parseFloat(getComputedStyle(rij).columnGap) || 0) : rij.clientWidth), behavior: 'smooth' });
}));

/* De experimenten staan in js/experimenten/. */

/* Schermritme: de hoogte van kop en subnavigatie als CSS-variabelen, voor .scherm en de hero. */
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--kop', document.querySelector('.top').offsetHeight + 'px');
  const sub = document.querySelector('.view.aan>.sub') || document.querySelector('#programma .sub');
  if (sub.offsetHeight) document.documentElement.style.setProperty('--subnav', sub.offsetHeight + 'px');
}).observe(document.body);

/* ---------- 7. Routing ----------
 * Een hash is een pijler (#teken) of een anker binnen een pijler (#principes, #lijn-open-bestuur).
 * Zonder hash opent het onthaal (#welkom).
 */
function toonView(id) {
  alle('.view').forEach(v => v.classList.toggle('aan', v.id === id));
  const pijler = $(id).dataset.pijler;  // het onthaal hoort bij geen pijler: geen menu-item staat aan
  alle('nav[aria-label=Hoofdmenu] a').forEach(a => a.toggleAttribute('aria-current', a.dataset.pijler === pijler));
  if (id === 'programma') tekenHero();
  if (id === 'opvolging') { verkiezing = document.querySelector('#kieskringen .seg [aria-pressed=true]').dataset.el; tekenOpvolging(); }
}
/* Binnen dezelfde pagina glijdt de site naar het doel; een andere pagina verschijnt zacht, bovenaan of bij het doel. */
let eersteRoute = true;
function route() {
  const doel = $(decodeURIComponent(location.hash.slice(1))) || $('welkom');
  const view = doel.classList.contains('view') ? doel : doel.closest('.view') || $('welkom');
  const zelfde = !eersteRoute && view.classList.contains('aan');
  eersteRoute = false;
  if (!zelfde) toonView(view.id);
  if (zelfde) glijd(doel === view ? document.body : doel);
  else if (doel === view) scrollTo(0, 0); else doel.scrollIntoView();
}
addEventListener('hashchange', route);
/* Een link naar een plek op de pagina die al open is: glijden (glijdLinks in js/beweging.js).
 * Het adres verandert wel, en het hashchange-signaal laat route, pijlers en artikels meekiezen. */
glijdLinks({
  magGlijden: (doel, a) => { const view = doel.classList.contains('view') ? doel : doel.closest('.view'); return view?.classList.contains('aan') && a.hash !== location.hash; },
  naKlik: () => dispatchEvent(new HashChangeEvent('hashchange'))
});
blijfAfwisselen();  // papier en zacht wisselen af per view (js/basis.js), ook na elke nieuwe of verborgen band
route();
/* Subnavigatie: toont rustig in welke sectie je bent (Hier in js/beweging.js). Na route(), zodat de meetlijn de subnavigatie meetelt. */
alle('nav.sub').forEach(nav => Hier(nav.querySelectorAll('a[href^="#"]')));
}
