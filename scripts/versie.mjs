/*
 * Zet achter elk lokaal bestand dat een pagina laadt (?v=…) een versie die uit de inhoud van dat bestand volgt.
 * Eén bron voor elke versie: verandert een bestand, dan verandert zijn versie op elke pagina tegelijk;
 * verandert het niet, dan blijft de browser de bewaarde kopie gebruiken. Niemand hoeft nog met de hand op te hogen.
 *
 * Gebruik: node scripts/versie.mjs            schrijft de versies in elke *.html
 *          node scripts/versie.mjs --controle  schrijft niets, faalt als een versie niet klopt
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const WORTEL = join(dirname(fileURLToPath(import.meta.url)), '..');
const OVERSLAAN = new Set(['.git', 'node_modules']);
const VERWIJZING = /((?:src|href)=")([^"?#:]+\.(?:js|mjs|css))\?v=[^"]*(")/g;  // alleen lokale paden: geen schema, dus geen ':'

const paginas = map => readdirSync(map, { withFileTypes: true }).flatMap(d =>
  OVERSLAAN.has(d.name) ? [] : d.isDirectory() ? paginas(join(map, d.name)) : d.name.endsWith('.html') ? [join(map, d.name)] : []);

const versies = new Map();
function versie(bestand) {
  if (!versies.has(bestand)) versies.set(bestand, createHash('sha256').update(readFileSync(bestand)).digest('hex').slice(0, 8));
  return versies.get(bestand);
}

const controle = process.argv.includes('--controle');
const fouten = [], gewijzigd = [];
for (const pagina of paginas(WORTEL)) {
  const oud = readFileSync(pagina, 'utf8');
  const nieuw = oud.replace(VERWIJZING, (heel, voor, pad, na) => {
    const bestand = join(dirname(pagina), pad);
    if (!existsSync(bestand)) { fouten.push(`${relative(WORTEL, pagina)}: ${pad} bestaat niet`); return heel; }
    return `${voor}${pad}?v=${versie(bestand)}${na}`;
  });
  if (nieuw === oud) continue;
  gewijzigd.push(relative(WORTEL, pagina));
  if (!controle) writeFileSync(pagina, nieuw);
}

for (const f of fouten) console.error(f);
if (controle && gewijzigd.length) console.error(`Versies kloppen niet in: ${gewijzigd.join(', ')}. Voer node scripts/versie.mjs uit.`);
else console.log(gewijzigd.length ? `Versies bijgewerkt in ${gewijzigd.length} pagina's.` : 'Alle versies kloppen.');
process.exit(fouten.length || (controle && gewijzigd.length) ? 1 : 0);
