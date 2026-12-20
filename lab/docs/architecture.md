# Architectuur van het labo

Het labo (`/lab`) is een aparte omgeving naast de partijsite. De laboratoriumpagina van de partijsite is de deur ernaartoe. De hoofdnavigatie van de partijsite (Programma, Teken, Opvolging, Laboratorium) blijft ongewijzigd.

## Fase A: wat er was

**Herbruikbaar en hergebruikt**
- De dertien principes (`config/principes.js`), de identiteit en kleuren (`config.js`), de programmapunten (`config/programma.js`), de fictieve bijdragen (`data/fictief-bijdragen.js`), de iconen (`js/iconen.js`) en de basisstijl (`css/site.css`). Het labo laadt ze rechtstreeks: één bron van waarheid.
- De verkiezingsopvolging (kaart, drempels, vereisten, deadlines) blijft volledig op de partijsite. Het labo verwijst ernaar en verandert er niets aan.

**Gewijzigd**
- `config/principes.js` kreeg per principe een reflectievraag, verwante principes, waarneembaar gedrag en het antwoord op "Hoe beschermen we dit?".
- `js/iconen.js` kreeg de symbolen van de visuele grammatica (cirkel, veld, vectoren, vijf, terugkoppeling).
- De laboratoriumpagina werd een portaal: een deur naar het labo en een overzicht van de kamers.

**Ontbrak**
- Een beleidslab, een budgetverkenner, een democratisch observatorium, een governancepagina, contracten voor AI en een adapter zonder API-sleutel.

**Technische risico's**
- ES-modules werken niet via `file://`; het labo vraagt een lokale webserver (zie onder).
- De modules binnen `lab/src` dragen geen versienummer in hun URL. GitHub Pages bewaart bestanden tot tien minuten in de cache; vlak na een publicatie kan een browser even oude en nieuwe modules mengen. Herladen lost dat op.
- Het labo leunt op globale waarden uit de klassieke scripts van de partijsite. `src/core/bronnen.js` is de enige plaats die ze leest.

## Fase B: ontwerp

### Informatiearchitectuur

| Rubriek | Hash | Wat de bezoeker er doet |
|---|---|---|
| Ontdek | `#ontdek` | Begrijpt in enkele seconden wat het initiatief wil; volgt hoe een idee groeit; ziet zes uitdagingen. |
| De uitdagingen | `#uitdagingen` | Verkent de zes uitdagingen; toetst een selectieprocedure (`#procedure`). |
| Denk mee | `#denk-mee` | Deelt een idee en ziet hoe het gestructureerd, gerelateerd, getoetst en gemedieerd wordt. |
| Beleidslab | `#beleidslab:<scenario>:<stap>` | Doorloopt een scenario in zeven stappen, voegt argumenten toe, keurt AI-voorstellen goed of betwist ze. |
| Publiek geld | `#publiek-geld` | Volgt een project van begroting tot resultaat, met datakwaliteit en leemtes. |
| Democratisch observatorium | `#observatorium` | Legt belofte, voornemen, besluit, uitvoering en resultaat naast elkaar. |
| Onze principes | `#principes` | Ontdekt het veld van dertien, verwante principes, spanningen en het gedrag dat ze vragen. |
| Doe mee | `#doe-mee` | Kiest een vorm van deelname, zonder lid te worden. |
| Governance (verdieping) | `#governance` | Controleert het labo zelf: AI-gebruik, contracten, wijzigingen, datasets, beperkingen, bezwaar, zelfreflectie. |
| De Blueprint (verdieping) | `#blueprint` | Leest de structuur eronder. |

### Belangrijkste user journeys

1. **Nieuwsgierige bezoeker**: Ontdek → kiest een stap in de cyclus → "Zie het in het labo" → beleidslab.
2. **Burger met een ergernis**: Denk mee → typt een probleem → ziet thema's, verwante signalen en onzekerheden → "Werk het uit in het beleidslab".
3. **Kritische lezer**: Publiek geld → ziet 260.000 euro betaald maar niet gecontroleerd → observatorium → status "gedeeltelijk" met de reden → meldt een correctie.
4. **Scepticus over AI**: elke AI-uitvoer → het oog-kader met herkomst en grenzen → Governance → "Er draait geen AI-model".

### Blueprint en website

| Laag | Waar in het labo |
|---|---|
| 1 Blueprint | De gedeelde taal: `src/core/blueprint/blueprint.js`, gelezen door het beleidslab en de verdiepingspagina. |
| 1 Context | Beleidslab A (oorsprong) en B (identiteit en veld). |
| 2 Spanningen | Beleidslab C; spanningen tussen principes op `#principes`. |
| 3 Mediatie | Beleidslab D: luisteren, afwegen, bijsturen (driehoek). |
| 5 Functies | Inference (A–D), design (E), coordination en orchestration (F), execution (G); elk met eigen capabilities. |
| 8 Governance | Het oog-kader bij elke AI-uitvoer, het observatorium, de governancepagina. |
| 13 Bloei | Beleidslab G: bloeidimensies als gemeten, verwacht of onbekend. |

### Specimens

| Specimen | Bestand | Intentie |
|---|---|---|
| PrincipleCard | `src/specimens/principles/principle-card.js` | Een principe begrijpelijk maken en verbinden met de praktijk. |
| CivicSignal | `src/specimens/signals/civic-signal.js` | Een bijdrage begrijpen zonder ze te vervormen. |
| TensionCompass | `src/specimens/tensions/tension-compass.js` | Een spanning zichtbaar maken zonder één kant te laten winnen. |
| MediationTriangle | `src/specimens/mediation/mediation-triangle.js` | De beweging tussen perspectieven zichtbaar maken. |
| PolicyProposal | `src/specimens/proposals/policy-proposal.js` | Een voorstel toetsbaar maken. |
| EvidenceReference | `src/specimens/evidence/evidence-reference.js` | Tonen waarop een bewering steunt. |
| BudgetFlow | `src/specimens/budgets/budget-flow.js` | Publiek geld volgbaar maken. |
| PromiseTracker | `src/specimens/promises/promise-tracker.js` | Beloven, beslissen en realiseren onderscheiden. |
| GovernanceObserver | `src/specimens/governance/governance-observer.js` | Elke AI-uitvoer controleerbaar maken. |

Elk specimen exporteert een `meta` (identiteit, intentie, grenzen, relaties, feedback) en pure weergavefuncties. Gedrag (klikken, goedkeuren) staat apart in `src/behaviours/`. De governancepagina toont de `meta` van alle specimens; de tests controleren ze.

### Design system

- **Kleuren**: uit `config.js`. Het labo draagt het blauw-diepblauw van het laboratorium (`--labblend`); accent abrikoos voor acties. Altijd licht: `css/site.css` zet `color-scheme: light`, ook bij een donkere systeemstand. Wie meer contrast nodig heeft, kiest Hoog contrast.
- **Typografie**: Figtree voor koppen, Inter voor tekst.
- **Herkomstlabels**: Geverifieerd (groen kader), Fictief voorbeeld (abrikoos vlak), Gesimuleerde AI (blauw, gestippeld), Onzeker (grijs, gestippeld), Jouw invoer (abrikoos kader).
- **Visuele grammatica**: cirkel = identiteit, veld = context, vectoren = spanning, driehoek = mediator, vijf = functies, oog = governance, spiraal = ontwikkeling, terugkoppeling = bijsturen.
- **Visualisaties**: een ring (cyclus, veld van dertien), een driehoek (mediatie), balken per fase (budget), een keten van vijf (observatorium).

## Mappen

```text
lab/
  index.html            schil: banner, navigatie, voet; laadt de gedeelde scripts en src/app.js
  lab.css               eigen stijl, bouwt op ../css/site.css
  package.json          alleen voor de tests (geen afhankelijkheden)
  data/                 fictieve scenario's, budget, beloftes; echte governance en reflectie
  src/
    app.js              tekent de rubrieken, bouwt de navigatie, start de routing
    core/
      html.js           esc, euro, datum, opCirkel
      bronnen.js        toegang tot de gedeelde gegevens van de partijsite
      router.js         hash-routing met parameters
      blueprint/        de Blueprint, de vijf functies, de acht governancepunten, de stappen
      contracts/        contracten van de AI-capabilities en de controle ervan
      governance/       herkomstlabels
    services/           AI-dienst (provider-onafhankelijk) en de deterministische demo-adapter
    specimens/          de negen specimens
    behaviours/         keuze en menselijke goedkeuring
    components/         onderdelen die op meerdere rubrieken terugkomen
    views/              één bestand per rubriek
  tests/                node --test
  docs/                 deze documentatie
```

De voorgestelde mappen `manifestations/` en een aparte `governance/` in `src/core` voor beleidsregels zijn niet aangemaakt: er was nog geen code voor. Geen lege abstractielagen.

## AI

`src/services/ai.js` is de enige toegang tot AI. Het controleert invoer en uitvoer tegen het contract (`src/core/contracts/capabilities.js`), voegt de herkomst toe en zet de status op `voorstel`. Een mens keurt goed of betwist (`src/behaviours/oordeel.js`). Vandaag is er alleen `demoAdapter`: deterministisch, zonder API-sleutel, zonder netwerk. Een echte provider komt later als tweede adapter achter dezelfde interface, pas na de voorwaarden op de governancepagina.

## Lokaal draaien en testen

```bash
python3 -m http.server 8000
```

Open daarna `http://localhost:8000/lab/`. Tests (Node 20 of nieuwer):

```bash
cd lab && npm test
```
