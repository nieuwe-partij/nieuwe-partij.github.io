/*
 * Beleidslab: een maatschappelijke vraag stap voor stap uitwerken, van signaal tot observatie.
 * De bezoeker kan vrij tussen de stappen springen. Elke AI-uitvoer komt via de AI-dienst
 * (vandaag de demo-adapter) en draagt zijn herkomst en een menselijke goedkeuring.
 */
import { esc, ic, elk } from '../core/html.js';
import { Herkomst } from '../core/governance/herkomst.js';
import { STAPPEN, FUNCTIES } from '../core/blueprint/blueprint.js';
import { ai } from '../services/labo-ai.js';
import { SCENARIOS, scenario } from '../../data/scenarios.js';
import { CivicSignal } from '../specimens/signals/civic-signal.js';
import { TensionCompass } from '../specimens/tensions/tension-compass.js';
import { MediationTriangle } from '../specimens/mediation/mediation-triangle.js';
import { PolicyProposal, ProposalOption } from '../specimens/proposals/policy-proposal.js';
import { EvidenceReference } from '../specimens/evidence/evidence-reference.js';
import { AIProvenance, HumanOnly } from '../specimens/governance/governance-observer.js';
import { oordeel, bindOordelen } from '../behaviours/oordeel.js';
import { bijKeuze } from '../behaviours/keuze.js';
import { RubriekKop, lijst } from '../components/kaarten.js';

const toestand = { scenario: SCENARIOS[0].id, stap: 'a', hoek: 'luisteren', eigenVraag: null, argumenten: {} };
const cache = new Map();  // `${scenario}:${capability}` -> resultaat (de adapter is deterministisch)

async function voer(capability, invoer) {
  const k = `${toestand.scenario}:${capability}:${invoer.tekst || ''}`;
  if (!cache.has(k)) cache.set(k, await ai.voer(capability, invoer));
  return cache.get(k);
}
const observer = (r, stap) => AIProvenance(r, oordeel(`${toestand.scenario}:${stap}:${r.capability}`), `${toestand.scenario}:${stap}:${r.capability}`);

const STAPINHOUD = {
  async a(s) {
    const tekst = toestand.eigenVraag || s.vraag;
    const r = await voer('SignalAnalysis', { tekst });
    const o = s.signaal.oorsprong;
    return `<div class="twee"><div>${CivicSignal(tekst, r.uitvoer)}${observer(r, 'a')}</div>
      <div><h3>${ic('cirkel')}Oorsprong</h3><dl>
        <dt>Waarom dit idee ontstaat</dt><dd>${esc(o.waarom)}</dd><dt>Wat het wil bereiken</dt><dd>${esc(o.doel)}</dd>
        <dt>Wie betrokken is</dt><dd>${esc(o.betrokken)}</dd><dt>Welke informatie er is</dt><dd>${esc(o.beschikbaar)}</dd>
        <dt>Wat onzeker is</dt><dd>${esc(o.onzeker)}</dd></dl>
        <p class="klein">Intentie (het doel), betekenis (waarom het ertoe doet) en manifestatie (wat er concreet verandert) houden we apart.</p></div></div>`;
  },
  async b(s) {
    const r = await voer('EvidenceAnalysis', { scenario: s.id });
    return `<div class="identiteit">${ic('cirkel')}<div><p class="klein">Identiteit van het voorstel</p><p><b>${esc(s.context.identiteit)}</b></p></div></div>
      <h3>${ic('veld')}Het veld</h3><p class="klein">Het veld mag groeien zonder dat de identiteit verandert.</p>
      <ul class="veldlijst">${elk(s.context.veld, ([wie, rol]) => `<li><b>${esc(wie)}</b><span>${esc(rol)}</span></li>`)}</ul>
      <div class="twee"><div><h3>Procedures</h3>${lijst(s.context.procedures)}</div><div><h3>Beperkingen</h3>${lijst(s.context.beperkingen)}</div></div>
      <h3>Bronnen</h3><div class="bewijzen">${elk(r.uitvoer.bronnen, EvidenceReference)}</div>${observer(r, 'b')}`;
  },
  async c(s) {
    return `<p>Een spanning is niet noodzakelijk een probleem. Soms is ze de voorwaarde voor een goed evenwicht.</p>
      <div class="spanningen3">${elk(s.spanningen, TensionCompass)}</div>
      ${HumanOnly('Spanningen worden door mensen benoemd en beschreven (hier: fictief, vooraf geschreven). Geen AI in deze stap.')}`;
  },
  async d(s) {
    const p = await voer('PerspectiveMapping', { scenario: s.id }), o = await voer('ProposalDesign', { scenario: s.id });
    const args = id => toestand.argumenten[`${s.id}:${id}`] || [];
    return `<div class="twee"><div>${MediationTriangle(toestand.hoek, s.mediatie)}</div>
      <div><h3>Perspectieven</h3><ul class="perspectieven">${elk(p.uitvoer.perspectieven, x => `<li><b>${esc(x.wie)}</b><span>"${esc(x.zegt)}"</span></li>`)}</ul>
      <h4>Wie we te weinig horen</h4>${lijst(p.uitvoer.ondervertegenwoordigd)}${observer(p, 'd')}</div></div>
      <h3>${ic('driehoek')}Oplossingsrichtingen</h3>
      <div class="opties">${elk(o.uitvoer.opties, x => ProposalOption(x, args(x.id)))}</div>
      <form class="argument" id="blArgument" novalidate>
        <label for="blArgTekst"><b>Voeg een argument toe</b> ${Herkomst('eigen')}</label>
        <div class="rij"><select id="blArgOptie" aria-label="Bij welke richting">${elk(o.uitvoer.opties, x => `<option value="${esc(x.id)}">${esc(x.titel)}</option>`)}</select>
        <select id="blArgKant" aria-label="Voor of tegen"><option value="voor">Voor</option><option value="tegen">Tegen</option></select>
        <input id="blArgTekst" maxlength="200" placeholder="Jouw argument"><button class="btn klein-btn vol" type="submit">Voeg toe</button></div>
      </form>${observer(o, 'd')}`;
  },
  async e(s) {
    return `${PolicyProposal(s.ontwerp)}${HumanOnly('Het voorstel wordt door mensen uitgewerkt op basis van de gekozen richting (hier: fictief). AI stelde enkel de richtingen voor in de vorige stap.')}`;
  },
  async f(s) {
    return `<ol class="acties">${elk(s.uitvoering, a => `<li><b>${esc(a.wat)}</b><span>${ic('mensen')}${esc(a.wie)}</span>${a.hangtAf.length ? `<span class="klein">Hangt af van: ${esc(a.hangtAf.join('; '))}</span>` : '<span class="klein">Kan meteen starten</span>'}</li>`)}</ol>
      ${s.id === 'mobiliteitsproject' ? `<p><a class="btn klein-btn" href="#publiek-geld">Volg het geld in de budgetverkenner ${ic('pijl')}</a></p>` : ''}
      ${HumanOnly('Coördinatie en planning gebeuren door mensen. Geen AI in deze stap.')}`;
  },
  async g(s) {
    const r = await voer('OutcomeEvaluation', { scenario: s.id });
    const label = { gemeten: 'Gemeten', verwacht: 'Verwacht', onbekend: 'Onbekend' };
    return `<table class="indicatoren"><thead><tr><th scope="col">Indicator</th><th scope="col">Stand</th><th scope="col">Waarde</th></tr></thead>
      <tbody>${elk(r.uitvoer.resultaten, i => `<tr><th scope="row">${esc(i.naam)}</th><td><span class="m m-${esc(i.status)}">${esc(label[i.status])}</span></td><td>${esc(i.waarde)}</td></tr>`)}</tbody></table>
      <p><b>Voorgestelde conclusie:</b> ${esc(r.uitvoer.conclusie)}</p>${observer(r, 'g')}
      <div class="twee"><div><h3>${ic('spiraal')}Bloei: meer dan een afgewerkt project</h3><ul class="bloei">${elk(s.observatie.bloei, ([d, st]) => `<li><span class="m m-${esc(st)}">${esc(label[st])}</span>${esc(d)}</li>`)}</ul></div>
      <div><h3>${ic('terugkoppeling')}Wanneer we bijsturen</h3>${lijst(s.observatie.bijsturing)}</div></div>
      ${s.id === 'mobiliteitsproject' ? `<p><a class="btn klein-btn" href="#observatorium">Bekijk de belofte in het observatorium ${ic('pijl')}</a></p>` : ''}`;
  }
};

async function tekenStap(el) {
  const s = scenario(toestand.scenario), i = STAPPEN.findIndex(x => x.id === toestand.stap), st = STAPPEN[i];
  const functie = FUNCTIES.find(f => f.id === st.functie);
  el.querySelectorAll('[data-blstap]').forEach(b => { const aan = b.dataset.blstap === st.id; b.setAttribute('aria-selected', aan); b.tabIndex = aan ? 0 : -1; });
  const inhoud = await STAPINHOUD[st.id](s);
  el.querySelector('#blPaneel').innerHTML = `<header class="stapkop"><span class="stapletter">${esc(st.id.toUpperCase())}</span>${ic(st.symbool)}<div><h2>${esc(st.naam)}</h2><p>${esc(st.vraag)}</p></div>
      <p class="klein blueprintlabel">Blueprint: ${esc(st.laag)} · functie ${esc(functie.burger.toLowerCase())} (${esc(functie.naam)}) · <a href="#blueprint">verdieping</a></p></header>
    ${inhoud}
    <nav class="rij stapnav" aria-label="Vorige of volgende stap">
      ${i > 0 ? `<button type="button" class="btn klein-btn" data-blstap="${STAPPEN[i - 1].id}">← ${esc(STAPPEN[i - 1].naam)}</button>` : ''}
      ${i < STAPPEN.length - 1 ? `<button type="button" class="btn klein-btn vol" data-blstap="${STAPPEN[i + 1].id}">${esc(STAPPEN[i + 1].naam)} →</button>` : ''}
    </nav>`;
}

function tekenScenarios(el) {
  el.querySelector('#blScenarios').innerHTML = elk(SCENARIOS, s => `<button type="button" class="scenario ${s.id === toestand.scenario ? 'aan' : ''}" data-scenario="${esc(s.id)}" aria-pressed="${s.id === toestand.scenario}">
    ${Herkomst(s.herkomst)}<b>${esc(s.titel)}</b><span>${esc(s.vraag)}</span></button>`);
}

function zetLink() { history.replaceState(null, '', `#beleidslab:${toestand.scenario}:${toestand.stap}`); }

export default {
  id: 'beleidslab', titel: 'Beleidslab', icoon: 'kolf', menu: true,
  render(el) {
    el.innerHTML = `${RubriekKop({ icoon: 'kolf', label: 'Beleidslab', titel: 'Van een vraag naar een voorstel dat je kan nagaan', intro: 'Kies een scenario of stel je eigen vraag. Doorloop de zeven stappen in volgorde, of spring vrij naar wat je interesseert.' })}
    <div class="band"><div class="wrap">
      <div class="scenarios" id="blScenarios"></div>
      <form class="eigenvraag" id="blVraag" novalidate>
        <label for="blVraagTekst"><b>Of stel je eigen vraag</b></label>
        <div class="rij"><input id="blVraagTekst" maxlength="300" placeholder="Waarom moet ik dezelfde gegevens telkens opnieuw invullen?"><button class="btn vol" type="submit">Onderzoek</button></div>
        <p class="klein" id="blVraagInfo" aria-live="polite">In deze versie zijn er twee vooraf geschreven scenario's. Het labo koppelt je vraag aan een scenario met een woordvergelijking, en zegt het als dat niet lukt.</p>
      </form>
    </div></div>
    <div class="band zacht"><div class="wrap">
      <div class="stappen" role="tablist" aria-label="Stappen van het beleidslab">${elk(STAPPEN, s => `<button type="button" role="tab" id="tab-${s.id}" aria-controls="blPaneel" data-blstap="${s.id}"><span class="stapletter">${esc(s.id.toUpperCase())}</span>${ic(s.symbool)}<span>${esc(s.naam)}</span></button>`)}</div>
      <div class="stappaneel" id="blPaneel" role="tabpanel" tabindex="0" aria-live="polite"></div>
    </div></div>`;
    tekenScenarios(el);
    bijKeuze(el.querySelector('#blScenarios'), 'scenario', id => { toestand.scenario = id; toestand.eigenVraag = null; toestand.stap = 'a'; zetLink(); tekenScenarios(el); tekenStap(el); });
    bijKeuze(el, 'blstap', id => { toestand.stap = id; zetLink(); tekenStap(el); });
    bijKeuze(el, 'hoek', h => { toestand.hoek = h; tekenStap(el); });
    el.querySelector('.stappen').addEventListener('keydown', e => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const i = STAPPEN.findIndex(s => s.id === toestand.stap), n = (i + (e.key === 'ArrowRight' ? 1 : -1) + STAPPEN.length) % STAPPEN.length;
      toestand.stap = STAPPEN[n].id; zetLink(); tekenStap(el).then(() => el.querySelector(`#tab-${toestand.stap}`).focus());
    });
    el.querySelector('#blVraag').addEventListener('submit', async e => {
      e.preventDefault();
      const tekst = el.querySelector('#blVraagTekst').value.trim(), info = el.querySelector('#blVraagInfo');
      if (tekst.length < 5) { info.textContent = 'Schrijf je vraag in een zin.'; return; }
      const r = await ai.voer('SignalAnalysis', { tekst });
      if (!r.uitvoer.scenario) { info.textContent = 'Je vraag past bij geen van de twee scenario\'s. In een echte versie leest een mens ze. Probeer een vraag over dubbele administratie of over de kosten van een project.'; return; }
      Object.assign(toestand, { scenario: r.uitvoer.scenario, stap: 'a', eigenVraag: tekst });
      info.textContent = `Je vraag is gekoppeld aan het scenario "${scenario(r.uitvoer.scenario).titel}". Hieronder zie je hoe ze kan groeien.`;
      zetLink(); tekenScenarios(el); tekenStap(el);
    });
    el.addEventListener('submit', e => {
      if (e.target.id !== 'blArgument') return;
      e.preventDefault();
      const tekst = el.querySelector('#blArgTekst').value.trim();
      if (tekst.length < 3) return;
      const k = `${toestand.scenario}:${el.querySelector('#blArgOptie').value}`;
      (toestand.argumenten[k] ||= []).push({ kant: el.querySelector('#blArgKant').value, tekst });
      tekenStap(el);
    });
    bindOordelen(el, () => tekenStap(el));
  },
  opParam([id, stap]) {
    if (id && scenario(id)) { if (id !== toestand.scenario) toestand.eigenVraag = null; toestand.scenario = id; }
    if (stap && STAPPEN.some(s => s.id === stap)) toestand.stap = stap;
    const el = document.getElementById('beleidslab');
    tekenScenarios(el); tekenStap(el);
  }
};
