/* Governance: het labo toetst zichzelf. Alles hier is de echte stand, geen voorbeeld. */
import { esc, ic, elk, datum } from '../core/html.js';
import { principe, mailto } from '../core/bronnen.js';
import { Herkomst } from '../core/governance/herkomst.js';
import { CAPABILITIES } from '../core/contracts/capabilities.js';
import { GOVERNANCE as G } from '../../data/governance.js';
import { REFLECTIE, AFWIJKINGEN } from '../../data/reflectie.js';
import { SPECIMENS } from '../specimens/index.js';
import { RubriekKop, lijst } from '../components/kaarten.js';

const OORDEEL = { goed: 'Goed', deels: 'Deels', zwak: 'Zwak' };
const vorm = o => elk(Object.entries(o), ([k, t]) => `<code>${esc(k)}: ${esc(t)}</code>`);

export default {
  id: 'governance', titel: 'Governance', icoon: 'oog', menu: false,
  render(el) {
    const bezwaar = mailto('Bezwaar of correctie');
    el.innerHTML = `${RubriekKop({ icoon: 'oog', label: 'Governance en transparantie', titel: 'Hoe het labo zichzelf controleert', intro: 'De echte stand van het labo, geen voorbeeld. Als iets ontbreekt of niet reconstrueerbaar is, staat het hier ook.' })}
    <nav class="band sub scroll" aria-label="Op deze pagina"><div class="wrap rij">
      <a href="#gv-ai">AI-gebruik</a><a href="#gv-wijzigingen">Wijzigingen</a><a href="#gv-data">Bronnen en data</a><a href="#gv-grenzen">Beperkingen</a><a href="#gv-bezwaar">Bezwaar</a><a href="#gv-reflectie">Zelfreflectie</a><a href="#gv-specimens">Onderdelen</a>
    </div></nav>
    <div class="band"><div class="wrap twee">
      <div><h2>Versie van de principes</h2><p class="groot">${esc(G.principesVersie.versie)}</p><p>${esc(G.principesVersie.wat)}</p><p class="klein">Vastgelegd op ${esc(datum(G.principesVersie.datum))}.</p></div>
      <div><h2>Wie is verantwoordelijk</h2><dl>${elk(G.verantwoordelijk, ([w, t]) => `<dt>${esc(w)}</dt><dd>${esc(t)}</dd>`)}</dl></div>
    </div></div>
    <div class="band zacht" id="gv-ai"><div class="wrap">
      <h2>${ic('kolf')}AI-gebruik</h2><p class="groot-tekst">${esc(G.ai.stand)}</p>
      <div class="twee"><div><h3>Regels die vandaag gelden</h3>${lijst(G.ai.regels)}</div><div><h3>Voor er een echt AI-model komt</h3>${lijst(G.ai.voorwaarden)}</div></div>
      <h3>Contracten van de capabilities</h3>
      <div class="contracten">${elk(Object.entries(CAPABILITIES), ([naam, c]) => `<article><h4>${esc(naam)}</h4><p>${esc(c.doel)}</p><p class="klein">Functie: ${esc(c.functie)}</p>
        <p class="klein"><b>Invoer</b> ${vorm(c.invoer)}</p><p class="klein"><b>Uitvoer</b> ${vorm(c.uitvoer)}</p><ul class="klein">${elk(c.grenzen, g => `<li>${esc(g)}</li>`)}</ul></article>`)}</div>
    </div></div>
    <div class="band" id="gv-wijzigingen"><div class="wrap">
      <h2>${ic('klok')}Wijzigingen aan methode en principes</h2>
      <ol class="wijzigingen">${elk(G.wijzigingen, w => `<li><span class="klein">${esc(datum(w.datum))}</span><b>${esc(w.wat)}</b><dl><dt>Waarom</dt><dd>${esc(w.waarom)}</dd><dt>Door</dt><dd>${esc(w.door)}</dd><dt>Invloed</dt><dd>${esc(w.invloed)}</dd></dl></li>`)}</ol>
    </div></div>
    <div class="band zacht" id="gv-data"><div class="wrap">
      <h2>Bronnen en datasets</h2>
      <table class="indicatoren"><thead><tr><th scope="col">Dataset</th><th scope="col">Herkomst</th><th scope="col">Toelichting</th><th scope="col">Bestand</th></tr></thead>
      <tbody>${elk(G.datasets, d => `<tr><th scope="row">${esc(d.naam)}</th><td>${Herkomst(d.herkomst)}</td><td>${esc(d.uitleg)}</td><td><code>${esc(d.pad)}</code></td></tr>`)}</tbody></table>
    </div></div>
    <div class="band" id="gv-grenzen"><div class="wrap twee">
      <div><h2>Bekende beperkingen</h2>${lijst(G.beperkingen)}</div>
      <div><h2>Openstaande verbeterpunten</h2>${lijst(G.verbeterpunten)}</div>
    </div></div>
    <div class="band zacht" id="gv-bezwaar"><div class="wrap twee">
      <div><h2>Bezwaar en correctie</h2><p>Klopt iets niet, of ben je het oneens met een status, een conclusie of een principe? Laat het weten. We antwoorden, en een correctie komt in de historiek hieronder.</p>
        ${bezwaar ? `<a class="btn vol" href="${esc(bezwaar)}">Maak bezwaar of meld een fout</a>` : ''}<p class="klein">Er is nog geen formele procedure met termijnen; dat staat bij de verbeterpunten.</p></div>
      <div><h2>Correctiehistoriek</h2>${G.correcties.length ? lijst(G.correcties) : '<p>Nog geen correcties ontvangen.</p>'}</div>
    </div></div>
    <div class="band" id="gv-reflectie"><div class="wrap">
      <h2>${ic('kompas')}Zelfreflectie op de dertien principes</h2><p>Hoe goed doet dit labo wat het van anderen vraagt? Ons eigen oordeel bij versie 1; je mag het betwisten.</p>
      <div class="reflectie">${elk(REFLECTIE, r => { const p = principe(r.id); return `<article class="r-${esc(r.oordeel)}"><header>${ic(p?.icoon)}<b>${esc(p?.naam)}</b><span class="oordeel">${esc(OORDEEL[r.oordeel])}</span></header><p>${esc(r.bevinding)}</p></article>`; })}</div>
      <h3>Waar de implementatie afwijkt van onze bedoeling</h3>${lijst(AFWIJKINGEN)}
    </div></div>
    <div class="band zacht" id="gv-specimens"><div class="wrap">
      <h2>De onderdelen (specimens)</h2><p>Elk onderdeel van het labo heeft een identiteit, een intentie, grenzen, relaties en een manier om feedback te krijgen.</p>
      <div class="contracten">${elk(SPECIMENS, m => `<article><h4>${esc(m.id)}</h4><p>${esc(m.intentie)}</p><p class="klein"><b>Grens:</b> ${esc(m.grenzen)}</p><p class="klein"><b>Relaties:</b> ${esc(m.relaties.join(', '))}</p><p class="klein"><b>Feedback:</b> ${esc(m.feedback)}</p></article>`)}</div>
    </div></div>`;
  }
};
