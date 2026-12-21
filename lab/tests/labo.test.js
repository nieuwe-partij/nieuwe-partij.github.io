/*
 * Tests voor het labo: contracten, de demo-adapter, de consistentie van de fictieve gegevens
 * en de eerlijkheidsregels. Draai met: cd lab && npm test   (Node 20+, geen afhankelijkheden)
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/* De gedeelde klassieke scripts van de partijsite laden, zoals de browser ze als globale waarden ziet. */
const laad = (pad, naam) => new Function(`${readFileSync(new URL(pad, import.meta.url), 'utf8')}; return ${naam};`)();
laad('../../js/basis.js', 'basis');  // zet globalThis.basis: esc, euro, datum …
globalThis.PRINCIPES = laad('../../config/principes.js', 'PRINCIPES');
globalThis.PROGRAMMA = laad('../../config/programma.js', 'PROGRAMMA');
globalThis.BIJDRAGEN = laad('../../data/fictief-bijdragen.js', 'BIJDRAGEN');

const { CAPABILITIES, controleer } = await import('../src/core/contracts/capabilities.js');
const { maakAI, ContractFout } = await import('../src/services/ai.js');
const { demoAdapter, zoekScenario } = await import('../src/services/demo-adapter.js');
const { SCENARIOS } = await import('../data/scenarios.js');
const { PROJECT, FASEN } = await import('../data/budget.js');
const { BELOFTES, STATUSSEN, KETEN } = await import('../data/beloftes.js');
const { UITDAGINGEN } = await import('../data/uitdagingen.js');
const { SPANNINGEN } = await import('../data/spanningen.js');
const { HERKOMST } = await import('../src/core/governance/herkomst.js');
const { STAPPEN } = await import('../src/core/blueprint/blueprint.js');
const { SPECIMENS } = await import('../src/specimens/index.js');
const { REFLECTIE } = await import('../data/reflectie.js');

const ai = maakAI(demoAdapter);

test('contractcontrole vindt ontbrekende en verkeerde velden', () => {
  assert.deepEqual(controleer({ a: 'string', b: 'array?' }, { a: 'x' }), []);
  assert.equal(controleer({ a: 'string' }, {}).length, 1);
  assert.equal(controleer({ a: 'array' }, { a: 'x' }).length, 1);
});

test('elke capability geeft voor elk scenario uitvoer volgens contract, als voorstel', async () => {
  for (const s of SCENARIOS) {
    for (const cap of Object.keys(CAPABILITIES)) {
      const invoer = cap === 'SignalAnalysis' ? { tekst: s.vraag } : { scenario: s.id };
      const r = await ai.voer(cap, invoer);
      assert.equal(r.status, 'voorstel');
      assert.equal(r.herkomst.modus, 'gesimuleerd');
      assert.ok(r.grenzen.length > 0);
    }
  }
});

test('de AI-dienst weigert ongeldige invoer en onbekende capabilities', async () => {
  await assert.rejects(ai.voer('SignalAnalysis', {}), ContractFout);
  await assert.rejects(ai.voer('Beslis', { tekst: 'x' }), ContractFout);
});

test('de demo-adapter is deterministisch', async () => {
  const a = await ai.voer('SignalAnalysis', { tekst: 'Ik moet telkens opnieuw attesten opsturen' });
  const b = await ai.voer('SignalAnalysis', { tekst: 'Ik moet telkens opnieuw attesten opsturen' });
  assert.deepEqual(a, b);
});

test('de voorbeeldvragen van de opdracht komen bij het juiste scenario', () => {
  assert.equal(zoekScenario('Waarom moeten burgers dezelfde gegevens meerdere keren aan verschillende overheidsdiensten bezorgen?').id, 'eenmalige-gegevens');
  assert.equal(zoekScenario('Wat kost het gemeentelijk mobiliteitsproject en wat levert het op?').id, 'mobiliteitsproject');
});

test('een onbekend onderwerp wordt eerlijk niet herkend', async () => {
  const r = await ai.voer('SignalAnalysis', { tekst: 'Ik hou van katten en honden' });
  assert.equal(r.uitvoer.scenario, undefined);
  assert.equal(r.uitvoer.themas.length, 0);
  assert.ok(r.uitvoer.onzekerheden.length > 0);
});

test('budget: per post geldt gepland ≥ toegekend ≥ uitgegeven ≥ geverifieerd', () => {
  const volgorde = FASEN.map(([f]) => f);
  for (const p of PROJECT.posten) {
    for (let i = 1; i < volgorde.length; i++) assert.ok(p[volgorde[i - 1]] >= p[volgorde[i]], `${p.id}: ${volgorde[i - 1]} < ${volgorde[i]}`);
  }
});

test('budget: de middelen dekken precies het geplande budget', () => {
  const middelen = PROJECT.middelen.reduce((s, m) => s + m.bedrag, 0);
  assert.equal(middelen, PROJECT.posten.reduce((s, p) => s + p.gepland, 0));
});

test('beloftes: geldige status, volledige keten, en een AI-voorstel apart van de menselijke toekenning', () => {
  for (const b of BELOFTES) {
    assert.ok(STATUSSEN[b.status], b.id);
    assert.deepEqual(b.keten.map(k => k.fase), KETEN);
    assert.ok(b.toekenning.door && b.toekenning.ai);
  }
  assert.ok(BELOFTES.some(b => b.status === 'gedeeltelijk'), 'er is een gedeeltelijk gerealiseerde belofte');
});

test('elk voorbeeldgegeven heeft een geldige herkomst', () => {
  for (const x of [...SCENARIOS, PROJECT, ...BELOFTES, ...SCENARIOS.flatMap(s => s.bronnen)]) assert.ok(HERKOMST[x.herkomst], JSON.stringify(x).slice(0, 60));
});

test('principes: alle dertien hebben de velden voor het labo, met bestaande verwijzingen', () => {
  assert.equal(PRINCIPES.length, 13);
  const ids = new Set(PRINCIPES.map(p => p.id));
  for (const p of PRINCIPES) {
    for (const veld of ['betekenis', 'praktijk', 'vraag', 'bescherming']) assert.ok(p[veld], `${p.id}.${veld}`);
    assert.ok(p.verwant.every(id => ids.has(id) && id !== p.id), p.id);
    assert.ok(p.gedrag.length > 0);
  }
  for (const s of SPANNINGEN) assert.ok(ids.has(s.a) && ids.has(s.b));
  for (const s of SCENARIOS) for (const t of s.spanningen) assert.ok(t.principes.every(id => ids.has(id)));
  assert.deepEqual(REFLECTIE.map(r => r.id).sort(), [...ids].sort());
});

test('verwijzingen tussen onderdelen bestaan', () => {
  const programma = new Set(PROGRAMMA.map(p => p.id));
  assert.equal(UITDAGINGEN.length, 6);
  for (const u of UITDAGINGEN) assert.ok(programma.has(u.programma), u.id);
  for (const s of SCENARIOS) assert.ok(UITDAGINGEN.some(u => u.id === s.uitdaging), s.id);
  for (const st of STAPPEN) for (const c of st.capabilities) assert.ok(CAPABILITIES[c], c);
});

test('elk specimen heeft identiteit, intentie, grenzen, relaties en feedback', () => {
  const namen = new Set(SPECIMENS.map(m => m.id));
  for (const m of SPECIMENS) {
    for (const veld of ['id', 'intentie', 'grenzen', 'feedback']) assert.ok(m[veld], `${m.id}.${veld}`);
    assert.ok(m.relaties.every(r => namen.has(r)), m.id);
  }
});

test('geen API-sleutels of externe AI-adressen in de code van het labo', () => {
  const bronnen = ['../src/services/ai.js', '../src/services/demo-adapter.js', '../src/app.js'].map(p => readFileSync(new URL(p, import.meta.url), 'utf8')).join('\n');
  assert.doesNotMatch(bronnen, /api[_-]?key|sk-[a-z0-9]|https?:\/\/api\./i);
});
