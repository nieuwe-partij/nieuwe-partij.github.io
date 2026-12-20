# Architectuur

Deze site is een eigen variant van de [Partij-starterkit](https://github.com/nieuwe-partij/template). Ze blijft statisch: HTML, CSS en JavaScript zonder framework of build-stap, lokaal te openen en op elke statische host te zetten.

## Bestanden

| Laag | Bestand | Wat erin staat |
|---|---|---|
| Inhoud | `config.js` | Partijidentiteit, technische stand (`TECHNIEK`), zelfreflectie (`TRANSPARANTIE`) |
| | `config/principes.js` | De dertien principes |
| | `config/programma.js` | De zes programmapunten en de erkende spanningen |
| | `config/onderzoek.js` | Onderzoekslijnen, statussen en kennisniveaus van het laboratorium |
| | `config/verkiezingen.js` | Drempels, vereisten, deadlines, geverifieerde tellingen, Martine-links, steunvormen |
| | `config/bronnen.js` | Officiële bronnen met raadplegingsdatum |
| | `config/systemen.js` | Korte vorm van de vijf systemen voor voorstellen en de beleidsmatrix, afgeleid van `config/chaos.js` |
| | `config/beleidsdomeinen.js` | Beleidsmatrix: vijf domeinen, dertig kruispunten, uitgewerkte beleidsexperimenten |
| | `config/collectief.js` | Visiepagina collectieve intelligentie: spanningsveld, schalen, registers, spelregels, open vragen |
| | `config/governance.js` | Groeiend observatorium (Opvolging) en het soevereiniteitskompas achter de statuten |
| | `config/chaos.js` | AI-visie en de canonieke definitie van de vijf systemen van chaOS: verantwoordelijkheden, relaties, en een inventaris van bestaand werk met maturiteit per bouwsteen |
| Data | `data/gemeenten-kieskringen.js` | 565 gemeenten met kieskring en kaartvormen (gegenereerd) |
| | `data/fictief-bijdragen.js` | Fictieve bijdragen voor het experiment collectieve intelligentie |
| | `data/fictief-geldstromen.js` | Fictieve gegevens voor de demonstratie geldstromen |
| Beeld | `img/logo.svg` | Voorlopig beeldmerk, gegenereerd door `scripts/logo.mjs` |
| | `design/` | Ontwerpportaal (link in de voet) en stagingomgeving voor de zachte stijl: principes, gedragingen, componenten, stijl, identiteit, hefbomen. Woorden in `inhoud.js`, weergave in `ontwerp.js`, één deur per item (`deur.html#soort/id`) |
| | `data/publieke-geldstromen.js` | Echte, openbare kerncijfers over publieke geldstromen, elk met bron en raadplegingsdatum |
| Presentatie | `css/site.css` | Eén visuele basis; het laboratorium krijgt een eigen kleur |
| Gedrag | `js/iconen.js` | Eén lijnstijl voor alle iconen |
| | `js/componenten.js` | `PrincipleCard`, `ProgrammeCard`, `ResearchCard`, `ProgressIndicator`, `EvidenceReference`, `StatusIndicator` |
| | `js/lab/*.js` | Subpagina's van het laboratorium (niet in het hoofdmenu) |
| | `js/programma/*.js` | Subpagina's van het programma, zoals de beleidsmatrix (`#beleidsdomeinen`) |
| | `js/opvolging/*.js` | Subpagina's van de opvolging (niet in het hoofdmenu) |
| | `js/ai/chaos.js` | Portaal `#ai-visie` en de vijf onepagers `#ai-<id>` uit één sjabloon, met hun tekeningen |
| | `lab/` | De labo-omgeving: een aparte app met eigen navigatie, zie `lab/docs/architecture.md` |
| | `js/experimenten/*.js` | De experimenten van het laboratorium, elk in een eigen bestand |
| | `js/app.js` | Identiteit toepassen, de vier pijlers tekenen, routing |
| Structuur | `index.html` | De vier pijlers als secties; vaste teksten |

## Stabiele identifiers

Principes, programmapunten en onderzoekslijnen hebben een vaste `id`. Ze verwijzen naar elkaar met die ids:

- een programmapunt noemt zijn `principes` en zijn `onderzoek`slijn;
- een onderzoekslijn noemt haar `programma`punt en haar `principes`;
- een vereiste of deadline noemt haar `bron`.

De ids zijn ook ankers in de pagina: `#principe-waarheid`, `#punt-open-bestuur`, `#lijn-publieke-geldstromen`. Hernoem een id dus nooit zonder alle verwijzingen mee te veranderen.

## Routing

Elke hash is een pijler (`#programma`, `#teken`, `#opvolging`, `#laboratorium`) of een anker binnen een pijler. `app.js` zoekt het element, toont de pijler waartoe het behoort en scrolt ernaar. `#teken-itsme` is een eigen sectie die onder de pijler Teken valt. Zo hangt ook `#collectieve-intelligentie` onder de pijler Laboratorium: een subpagina, alleen bereikbaar via de link bij de onderzoekslijn. `#statuten` hangt op dezelfde manier onder Opvolging, bereikbaar via de vereisten en het observatorium. Het hoofdmenu blijft vier items.

## Eerlijkheidsregels in de code

- Er zijn geen voorbeeldtellingen. Tellers lezen alleen `GEVERIFIEERD`, dat leeg is tot er echte, gecontroleerde handtekeningen zijn.
- Zolang `TECHNIEK.backend` `null` is, bewaart en verstuurt het formulier niets. Ook `localStorage` wordt niet gebruikt.
- De itsme-route is altijd als demonstratie gelabeld; `TECHNIEK.itsmeEcht` staat op `false`.
- Statussen van vereisten en onderzoekslijnen staan in de configuratie en tonen de werkelijke stand. Bezoekers kunnen ze niet aanpassen.
- Wettelijke informatie draagt een bron en een raadplegingsdatum, en vermeldt voor welke verkiezingen ze gold.

## De Living Fibonacci Blueprint als interne leidraad

De Blueprint ordent hoe de onderdelen samenhangen. Ze staat niet op de publieke pagina's.

| Laag | Hoe ze hier terugkomt |
|---|---|
| **1 Blueprint** | Eén gemeenschappelijk fundament: de configuratie en de visuele basis die partij en laboratorium delen. |
| **1 Context** | Het veld waarin de partij werkt: de verkiezingsregels, de kieskringen en de officiële bronnen (`config/verkiezingen.js`, `config/bronnen.js`). Dat veld is apart gehouden van de identiteit (`config.js`). |
| **2 Spanningen** | Op het niveau van de organisatie: partij en laboratorium, verankeren en experimenteren. Op het niveau van de samenleving: de vier spanningen in `SPANNINGEN`. Geen van beide wordt opgelost door één kant te laten winnen. |
| **3 Manifestaties** | Programma (waar we voor staan), Teken en Opvolging (de weg naar het stembiljet) en het Open Laboratorium (onderzoek). |
| **5 Functies** | Voor de latere groei van het laboratorium: *inference* (vragen en signalen begrijpen), *design* (voorstellen ontwerpen), *coordination* (samenwerking organiseren), *orchestration* (onderzoek, voorstel en besluit op elkaar afstemmen), *execution* (uitvoeren en opvolgen). De kennisniveaus in `KENNISNIVEAUS` zijn de eerste, eenvoudige vorm daarvan. |
| **8 Governance** | Expliciete verantwoordelijkheden, grenzen, toetsingscriteria, observatie en feedback: de statussen, de bronverwijzingen, de pagina "Waar we staan" en de regel dat een experiment pas een standpunt wordt na een democratische beslissing. |
| **13 Bloei** | Maatschappelijke waarde, nieuwe mogelijkheden, samenwerking en verdere ontwikkeling als gewenste uitkomst. |

De dertien principes zijn het morele kompas. Ze zijn **niet** zonder verdere analyse gelijkgesteld aan de dertien bloeivormen van de Blueprint; dat blijft een open vraag.

## Mediatie

Luisteren, afwegen en terugkoppelen (het driehoek-icoon) is op de programmapagina enkel benoemd. Het wordt verder uitgewerkt in het laboratorium, waar bijdragen van burgers gestructureerd en teruggekoppeld kunnen worden.
