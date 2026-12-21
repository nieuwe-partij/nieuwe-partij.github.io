# Een levende democratie

Website van een Belgische politieke partij **in oprichting**. "Een levende democratie" is een werktitel.

> Ik mag zijn wie ik ben, en ik gun jou hetzelfde.

De site opent met een **onthaal** (`#welkom`), de voordeur naar het programma: waarom we nodig zijn, waar we in geloven, een ander perspectief, het technologische kantelpunt, onze aanpak, het menselijke verhaal en een uitnodiging. Het vertelt het programma niet na; het verwijst ernaar. Daarna kantelt het veld naar de vier pijlers:

1. **Programma**: waarom we bestaan, onze dertien principes, zes programmapunten en hoe we blijven leren.
2. **Teken**: waarom een nieuwe partij steun nodig heeft, de vormen van steun, een steunbelofte (demonstratie) en een itsme-route (demonstratie) die naar de officiële toepassing Martine leidt.
3. **Opvolging**: de oprichting van de partij in alle openheid: voortgang per kieskring, vereisten, deadlines, wat er al is en wat nog niet, met officiële bronnen.
4. **Open Laboratorium**: onderzoek naar hoe technologie, AI en samenwerking de democratie kunnen versterken. De pagina is een portaal naar het **labo** (`/lab`): een werkende demonstratie met een beleidslab, een budgetverkenner, een democratisch observatorium, de dertien principes en een governancepagina. Fictieve gegevens en gesimuleerde AI, telkens gelabeld. Zie [lab/docs/architecture.md](lab/docs/architecture.md).

Gebouwd op de [Partij-starterkit](https://github.com/nieuwe-partij/template).

## Wat deze site vandaag wel en niet doet

- **Geen gegevensverzameling.** Er is geen backend en geen privacyverklaring. Het formulier valideert, maar verstuurt en bewaart niets.
- **Geen echte itsme-koppeling.** De itsme-route is een demonstratie.
- **Geen voorbeeldtellingen.** De teller toont alleen geverifieerde handtekeningen (geteld in Martine of door de gemeente gecontroleerd). Er zijn er nog geen.
- **Wettelijke regels van 2024.** De vereisten gelden voor de verkiezingen van 2024 en moeten opnieuw nagekeken worden voor 2029.

## Lokaal bekijken

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. Het labo staat op http://localhost:8000/lab/ (ES-modules: werkt niet via `file://`).

Tests van het labo (Node 20 of nieuwer):

```bash
cd lab && npm test
```

## Aanpassen

| Wat | Waar |
|---|---|
| Naam, letterwoord, logo, kleuren, contact, status | `PARTIJ` in `config.js` |
| Backend, privacyverklaring, itsme | `TECHNIEK` in `config.js` |
| Wat er al is en wat nog niet | `TRANSPARANTIE` in `config.js` |
| Onthaal: informatiearchitectuur en alle teksten | `config/onthaal.js` |
| Principes | `config/principes.js` |
| Programmapunten en concrete voorstellen | `config/programma.js` |
| Onderzoekslijnen en hun status | `config/onderzoek.js` |
| Drempels, vereisten, deadlines, geverifieerde tellingen, Martine-links | `config/verkiezingen.js` |
| Officiële bronnen | `config/bronnen.js` |

Werk bij een inhoudelijke controle ook `PARTIJ.laatsteActualisatie` en de `geraadpleegd`-datums van de bronnen bij.

Voer na elke wijziging aan een CSS- of JS-bestand dit uit:

```bash
node scripts/versie.mjs
```

Het zet achter elk bestand dat een pagina laadt (`?v=`) een versie die uit de inhoud volgt, in elke pagina: de site, het ontwerpportaal en het laboratorium. Anders kan een browser oude en nieuwe bestanden door elkaar gebruiken (GitHub Pages bewaart ze 10 minuten in de cache). `node scripts/versie.mjs --controle` schrijft niets en faalt als een versie niet klopt.

Zie [docs/ARCHITECTUUR.md](docs/ARCHITECTUUR.md) voor de opbouw en [docs/LABORATORIUM.md](docs/LABORATORIUM.md) voor hoe het laboratorium kan groeien.

## Verbeteringen uit de starterkit overnemen

```bash
git pull template main
```

## Gemeenten en kaart opnieuw genereren

```bash
python3 scripts/build_data.py
```

## Logo opnieuw genereren

Het voorlopige beeldmerk (de spiraal van dertien) wordt berekend, niet getekend. De verkenning staat in `design/identiteit.html`.

```bash
node scripts/logo.mjs
```

## Bronnen en licenties

- Code en inhoud: Fountain of Love-licentie v2.0 samen met CC BY-NC-SA 4.0, zie [LICENSE.md](LICENSE.md) (Nederlandse vertaling). Delen uit de Partij-starterkit blijven MIT.
- Gemeentelijst: [Wikidata](https://www.wikidata.org) (CC0). Niet officieel gecontroleerd.
- Provinciegrenzen: [mathiasleroy/Belgium-Geographic-Data](https://github.com/mathiasleroy/Belgium-Geographic-Data) (MIT), op basis van Statbel-data.
- Verkiezingsregels: [FOD Binnenlandse Zaken](https://verkiezingen.fgov.be/kandidaten/hoe-stel-ik-mij-kandidaat).
- Lettertypes: Figtree en Inter via Google Fonts (OFL).
