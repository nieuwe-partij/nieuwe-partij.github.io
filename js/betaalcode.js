/*
 * Betaalcode: een EPC-QR (SEPA-overschrijving) die in de browser ontstaat. Niets verlaat de browser.
 * Eigen, kleine QR-encoder volgens ISO/IEC 18004: alleen bytemodus en foutcorrectie M, zoals de
 * EPC-richtlijn (EPC069-12) vraagt. Geen bibliotheek, zodat elke regel te lezen en na te gaan is.
 */

/* Foutcorrectie M per versie 1–40: codewoorden per blok en aantal blokken. */
const QR_ECC_M = [, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28];
const QR_BLOKKEN_M = [, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49];

/* Rekenen in GF(256) met het veelterm-grondtal 0x11D. */
const gfMaal = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
function rsDeler(graad) {
  const d = Array(graad).fill(0); d[graad - 1] = 1; let wortel = 1;
  for (let i = 0; i < graad; i++) {
    for (let j = 0; j < graad; j++) { d[j] = gfMaal(d[j], wortel); if (j + 1 < graad) d[j] ^= d[j + 1]; }
    wortel = gfMaal(wortel, 2);
  }
  return d;
}
function rsRest(data, deler) {
  const r = Array(deler.length).fill(0);
  for (const b of data) { const f = b ^ r.shift(); r.push(0); deler.forEach((c, i) => { r[i] ^= gfMaal(c, f); }); }
  return r;
}

const qrRuweModules = v => { let n = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; } return n; };
const qrDataWoorden = v => Math.floor(qrRuweModules(v) / 8) - QR_ECC_M[v] * QR_BLOKKEN_M[v];
function qrUitlijning(v) {
  if (v === 1) return [];
  const n = Math.floor(v / 7) + 2, grootte = v * 4 + 17;
  const stap = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2;
  const pos = [6];
  for (let p = grootte - 7; pos.length < n; p -= stap) pos.splice(1, 0, p);
  return pos;
}

/* Tekst (UTF-8) naar een matrix van donkere (true) en lichte modules. */
function QrMatrix(tekst) {
  const bytes = [...new TextEncoder().encode(tekst)];
  let v = 1;
  for (; v <= 40; v++) if (4 + (v <= 9 ? 8 : 16) + bytes.length * 8 <= qrDataWoorden(v) * 8) break;
  if (v > 40) throw new Error('Te veel tekst voor een QR-code');
  // Bits: modus 0100 (bytes), lengte, gegevens, afsluiter, opvulling.
  const bits = [], zet = (w, n) => { for (let i = n - 1; i >= 0; i--) bits.push((w >>> i) & 1); };
  const capaciteit = qrDataWoorden(v) * 8;
  zet(4, 4); zet(bytes.length, v <= 9 ? 8 : 16); bytes.forEach(b => zet(b, 8));
  zet(0, Math.min(4, capaciteit - bits.length)); zet(0, (8 - bits.length % 8) % 8);
  for (let p = 0xEC; bits.length < capaciteit; p ^= 0xEC ^ 0x11) zet(p, 8);
  const data = []; for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0));
  // Blokken met foutcorrectie, daarna verweven.
  const nBlok = QR_BLOKKEN_M[v], eccLen = QR_ECC_M[v], ruw = Math.floor(qrRuweModules(v) / 8);
  const nKort = nBlok - ruw % nBlok, kortLen = Math.floor(ruw / nBlok), deler = rsDeler(eccLen), blokken = [];
  for (let i = 0, k = 0; i < nBlok; i++) {
    const d = data.slice(k, k += kortLen - eccLen + (i < nKort ? 0 : 1)), ecc = rsRest(d, deler);
    if (i < nKort) d.push(0);
    blokken.push(d.concat(ecc));
  }
  const woorden = [];
  for (let i = 0; i < blokken[0].length; i++) blokken.forEach((b, j) => { if (i !== kortLen - eccLen || j >= nKort) woorden.push(b[i]); });

  // Vaste patronen: zoekers, tijdlijnen, uitlijning, versie- en formaatplaats.
  const n = v * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(false)), vast = Array.from({ length: n }, () => Array(n).fill(false));
  const plaats = (x, y, donker) => { m[y][x] = donker; vast[y][x] = true; };
  for (let i = 0; i < n; i++) { plaats(6, i, i % 2 === 0); plaats(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]])
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx, y = cy + dy, a = Math.max(Math.abs(dx), Math.abs(dy));
      if (x >= 0 && x < n && y >= 0 && y < n) plaats(x, y, a !== 2 && a !== 4);
    }
  const al = qrUitlijning(v), laatste = al.length - 1;
  al.forEach((ax, i) => al.forEach((ay, j) => {
    if ((i === 0 && j === 0) || (i === 0 && j === laatste) || (i === laatste && j === 0)) return;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) plaats(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }));
  const formaat = masker => {
    const d = masker; let r = d; // foutcorrectie M = 00
    for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((d << 10) | r) ^ 0x5412, bit = i => ((b >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) plaats(8, i, bit(i));
    plaats(8, 7, bit(6)); plaats(8, 8, bit(7)); plaats(7, 8, bit(8));
    for (let i = 9; i < 15; i++) plaats(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) plaats(n - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) plaats(8, n - 15 + i, bit(i));
    plaats(8, n - 8, true);
  };
  formaat(0);
  if (v >= 7) {
    let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
    const b = (v << 12) | r;
    for (let i = 0; i < 18; i++) { const bit = ((b >>> i) & 1) === 1, a = n - 11 + i % 3, c = Math.floor(i / 3); plaats(a, c, bit); plaats(c, a, bit); }
  }
  // Gegevens in zigzag, van rechtsonder naar boven.
  let i = 0;
  for (let rechts = n - 1; rechts >= 1; rechts -= 2) {
    if (rechts === 6) rechts = 5;
    for (let r = 0; r < n; r++) for (let j = 0; j < 2; j++) {
      const x = rechts - j, y = ((rechts + 1) & 2) === 0 ? n - 1 - r : r;
      if (!vast[y][x] && i < woorden.length * 8) { m[y][x] = ((woorden[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
    }
  }
  // Maskers: de norm kiest het masker met de laagste strafscore.
  const MASKERS = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3,
    (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
  const pas = k => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!vast[y][x] && MASKERS[k](x, y) === 0) m[y][x] = !m[y][x]; };
  let beste = 0, laagste = Infinity;
  for (let k = 0; k < 8; k++) { pas(k); formaat(k); const s = qrStraf(m); if (s < laagste) { laagste = s; beste = k; } pas(k); }
  pas(beste); formaat(beste);
  return m;
}

/* Strafscore volgens de norm: lange reeksen, 2×2-vlakken, zoekerachtige patronen, onevenwicht. */
function qrStraf(m) {
  const n = m.length; let s = 0, donker = 0;
  const lijnen = [];
  for (let a = 0; a < n; a++) { lijnen.push(m[a].map(Number).join('')); lijnen.push(m.map(r => Number(r[a])).join('')); }
  for (const l of lijnen) {
    for (const reeks of l.match(/0{5,}|1{5,}/g) || []) s += reeks.length - 2;
    for (const p of ['10111010000', '00001011101']) for (let i = l.indexOf(p); i >= 0; i = l.indexOf(p, i + 1)) s += 40;
  }
  for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) { const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) s += 3; }
  m.forEach(r => r.forEach(c => { donker += c; }));
  return s + (Math.ceil(Math.abs(donker * 20 - n * n * 10) / (n * n)) - 1) * 10;
}

/* De EPC-tekst: BCD, versie 002, UTF-8 (1), SCT, BIC leeg, naam, IBAN, bedrag, doel leeg,
 * gestructureerde mededeling leeg, vrije mededeling (ten hoogste 140 tekens). */
function EpcTekst({ naam, iban, bedrag, mededeling }) {
  return ['BCD', '002', '1', 'SCT', '', naam.slice(0, 70), iban.replace(/\s/g, ''), 'EUR' + bedrag.toFixed(2), '', '', mededeling.slice(0, 140)].join('\n');
}

/* Matrix naar een SVG-beeld (data-URL), met een witte stille zone rondom. */
function QrBeeld(m, rand = 2) {
  const n = m.length + rand * 2;
  let pad = '';
  m.forEach((r, y) => r.forEach((c, x) => { if (c) pad += `M${x + rand} ${y + rand}h1v1h-1z`; }));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${n * 8}" height="${n * 8}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${pad}" fill="#000"/></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
