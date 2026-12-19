# Governance van het labo

De governancepagina (`#governance`) toont de echte stand, uit `lab/data/governance.js` en `lab/data/reflectie.js`. Niets daar is een voorbeeld.

## Regels

- Elk gegeven draagt een herkomstlabel: geverifieerd, fictief, gesimuleerde AI, onzeker of jouw invoer.
- Elke AI-uitvoer gaat door een contract en is een voorstel tot een mens goedkeurt of betwist.
- Een status in het observatorium wordt door mensen toegekend; het AI-voorstel staat er apart naast.
- Geen persoonsgegevens, geen cookies, geen tracking, geen opslag. Invoer blijft in de browser.
- Geen API-sleutels in de code. De tests controleren dat.
- Wat ontbreekt, wordt getoond als leemte.

## Een wijziging doorvoeren

Voeg bij elke wijziging aan methode, principes of AI-gebruik een regel toe aan `wijzigingen` in `lab/data/governance.js`: datum, wat, waarom, door wie of welk proces, en de mogelijke invloed. Een correctie na een melding komt in `correcties`.

## Voor er echte AI of echte bijdragen komen

1. Een rechtsgrond en een privacyverklaring (politieke voorkeur is een bijzondere categorie onder de AVG).
2. Een beoordeling onder de Europese AI-verordening en de regels voor politieke reclame.
3. Beveiligde opslag, met dataminimalisatie en doelbinding.
4. Een publieke, gemotiveerde beslissing, opgenomen in de wijzigingshistoriek.
5. Een tweede adapter in `src/services/`, achter dezelfde contracten; de demo-adapter blijft beschikbaar.

## Zelfreflectie (versie 1)

Zie de tabel op de governancepagina. Samengevat: sterk op vrijheid (geen gegevens), transparantie en het tonen van onzekerheid; zwak op rechtvaardigheid (geen bezwaarprocedure) en op onafhankelijk toezicht. De belangrijkste afwijking van de bedoeling: collectieve intelligentie is nog niet collectief, want niemand ziet de bijdragen van een ander.

### Volgende iteraties

- Een onafhankelijke lezer of reviewcommissie.
- Privacyverklaring en opslag, zodat bijdragen en argumenten gedeeld kunnen worden.
- Echte, openbare begrotingsdata van één gemeente.
- Een toegankelijkheidsaudit met een schermlezer.
- Een bezwaarprocedure met termijnen.
