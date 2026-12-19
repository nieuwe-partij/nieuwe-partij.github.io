# Hoe het Open Laboratorium kan groeien

Het laboratorium is vandaag een landingspagina met zes onderzoekslijnen, een werkend prototype voor collectieve intelligentie en een demonstratie over publieke geldstromen.

De kern: **onze principes blijven overeind, de concrete invulling van het programma groeit met de input van mensen.** Collectieve intelligentie is daarom het eerste experiment. De analyse van de huidige publieke geldstromen (wat nemen we over?) is de volgende stap. Dit document beschrijft hoe het kan uitgroeien tot een eigen werking, zonder de partijsite over te nemen.

## Uitgangspunten

1. **Naast de partij, niet erin.** Een experiment is nooit vanzelf een partijstandpunt. Het doorloopt de kennisniveaus: idee, hypothese, experiment, observatie, onderzoeksresultaat, beleidsvoorstel, en pas na een democratische beslissing een partijstandpunt.
2. **Eerlijke status.** Een onderzoekslijn toont alleen de status die klopt: idee, gepland, in onderzoek, prototype, beschikbaar of geëvalueerd.
3. **Open voor anderen.** Op termijn kunnen andere partijen, onderzoekers, burgers, organisaties en overheden bijdragen en de resultaten gebruiken.
4. **Mensen beslissen.** AI ondersteunt het begrijpen, structureren en vergelijken. Het neemt geen politieke beslissingen.

## Groeistappen

| Stap | Wat | Wanneer |
|---|---|---|
| 1 | Landingspagina, zes onderzoekslijnen, prototype collectieve intelligentie en demonstratie geldstromen (fictieve gegevens) | Nu |
| 1b | De labo-omgeving (`/lab`): beleidslab met twee scenario's, budgetverkenner, observatorium, principes, governance; deterministische demo-adapter achter AI-contracten | Gedaan |
| 2 | Collectieve intelligentie met echte bijdragen: veilige opslag, privacyverklaring, moderatieregels, menselijke controle op de groepering | Eerst |
| 3 | Analyse van de huidige publieke geldstromen met echte, openbare begrotingsdata | Daarna |
| 3b | Per onderzoekslijn een eigen pagina met vraag, aanpak, bronnen en open vragen | Zodra iemand een lijn opneemt |
| 4 | Een publiek logboek per experiment: hypothese, wat we deden, wat we zagen | Bij het eerste echte experiment |
| 5 | Het labo (`/lab`) naar een eigen repository en domein, met dezelfde visuele basis | Als er meer dan een paar experimenten lopen |
| 6 | Bijdragen van buitenaf (issues, voorstellen, datasets) met duidelijke regels | Na stap 5 |

## Technisch

- De labo-omgeving staat in `lab/`, met eigen documentatie in `lab/docs/`. Ze deelt principes, identiteit en iconen met de partijsite.
- Onderzoekslijnen staan in `config/onderzoek.js`. Een nieuwe lijn krijgt een vaste `id`, een `programma`-verwijzing en een eerlijke `status`.
- Een experiment met interface krijgt een eigen sectie in `index.html` en een eigen bestand onder `js/experimenten/`.
- Fictieve gegevens staan altijd in een bestand met `fictief` in de naam en worden op de pagina als fictief gelabeld.
- Echte gegevens krijgen een bron (`config/bronnen.js`) en een datum.
- Om het laboratorium af te splitsen: kopieer `css/site.css`, `js/iconen.js`, `js/componenten.js`, `js/experimenten/` en `config/principes.js`, `config/programma.js` en `config/onderzoek.js`. Die zijn al los van de verkiezingsfunctionaliteit.

## Wat het laboratorium niet doet

- Geen live-integraties tonen die niet bestaan.
- Geen persoonsgegevens verzamelen zonder backend, privacyverklaring en rechtsgrond.
- Geen fictieve cijfers presenteren als feiten.
