# Partij-starterkit

Een kleine, statische website om een nieuwe politieke partij in België op het stembiljet te krijgen. Kopieer hem, zet je eigen naam en kleuren in `config.js`, en je hebt:

- **Programma**: een campagnepagina met kernpunten (voorlopige tekst om te vervangen).
- **Teken**: een formulier waarmee sympathisanten hun steun geven. Uit de gemeente volgt automatisch de kieskring.
- **Teken met itsme**: dezelfde stap via itsme, die daarna doorverwijst naar de officiële ondertekening.
- **Opvolging**: de wettelijke voorwaarden als checklist, een kaart van de kieskringen en de stand per kieskring.

Geen framework, geen build-stap: één HTML-bestand, een configuratiebestand en een databestand.

## Belangrijk: wat telt wettelijk wel en niet

Een handtekening op deze website is **geen geldige voordracht**. Wettelijk tellen alleen:

1. **Martine**, de onlinetoepassing van FOD Binnenlandse Zaken. Je maakt je lijst daar aan en krijgt een unieke link; kiezers tekenen met eID of itsme.
2. **Het officiële papieren formulier**, met onder meer het rijksregisternummer. Het gemeentebestuur controleert die handtekeningen voor ze meetellen.

Deze site verzamelt dus *steunbeloftes*: mensen van wie je weet in welke kieskring ze stemmen, en die je de officiële link stuurt zodra je lijst in Martine staat. Zet die links in `MARTINE` in `config.js`.

## Voorwaarden in het kort (verkiezingen van 2024)

| Kamer: kieskring | Handtekeningen |
|---|---|
| Antwerpen, Oost-Vlaanderen, West-Vlaanderen, Vlaams-Brabant, Brussel-Hoofdstad, Henegouwen, Luik | 500 |
| Limburg, Namen | 400 |
| Waals-Brabant, Luxemburg | 200 |

- Of steun van 3 uittredende Kamerleden. Vlaams Parlement: 500 per kieskring, 400 in Limburg, of 2 uittredende leden. Europees Parlement, Nederlandstalig kiescollege: 5.000.
- Per kieskring minstens 1 titularis en 6 opvolgers; de eerste twee kandidaten van verschillend geslacht.
- Indienen uiterlijk de 56e dag voor de verkiezingen.

De volledige checklist staat op de pagina Opvolging. Controleer alles bij de bron voor je erop rekent; de regels worden bijgewerkt voor 2029:
[FOD Binnenlandse Zaken](https://verkiezingen.fgov.be/kandidaten/hoe-stel-ik-mij-kandidaat) en [Vlaanderen kiest](https://www.vlaanderen.be/vlaanderen-kiest/kandidaatstelling/hoe-kandidaat-stellen).

## Aan de slag

```bash
git clone <url-van-deze-repo> mijn-partij
cd mijn-partij
python3 -m http.server 8000
```

Open daarna http://localhost:8000. (Rechtstreeks `index.html` openen werkt ook in de meeste browsers.)

### Aanpassen

| Wat | Waar |
|---|---|
| Naam, logo-letter, kleuren, contactadres | `PARTIJ` in `config.js` |
| Drempels per kieskring | `KK` in `config.js` |
| Officiële Martine-links per kieskring | `MARTINE` in `config.js` |
| Checklist met voorwaarden | `CHECK` in `config.js` |
| Voorbeeldtellingen (vervangen door echte cijfers) | `VOORBEELD` in `config.js` |
| Programmatekst | sectie `v-programma` in `index.html` |

### Gemeenten en kaart opnieuw genereren

`data/gemeenten-kieskringen.js` bevat alle 565 gemeenten (na de fusies van 2025) met hun kieskring, en vereenvoudigde provinciegrenzen voor de kaart. Bij nieuwe fusies:

```bash
python3 scripts/build_data.py
```

### Online zetten

Elke statische host werkt. Met GitHub Pages: *Settings → Pages → Deploy from a branch → main / root*.

## Wat nog ontbreekt

- **Een backend.** Steunbetuigingen blijven nu in de browser van de bezoeker (localStorage), en de tellers combineren die met voorbeeldcijfers. Voor echt gebruik heb je een databank nodig, plus een bevestigingsmail zodat elke steun bij een echt persoon hoort.
- **Echte itsme-koppeling.** De itsme-stap is gesimuleerd. Een echte koppeling vraagt een contract met itsme of een erkende partner (OpenID Connect).
- **Privacyverklaring.** Je verwerkt persoonsgegevens en politieke voorkeur, een bijzondere categorie onder de GDPR. Zorg voor een privacyverklaring en een duidelijke toestemming voor je live gaat.

## Bronnen en licenties

- Code: MIT, zie `LICENSE`.
- Gemeentelijst: [Wikidata](https://www.wikidata.org) (CC0).
- Provinciegrenzen: [mathiasleroy/Belgium-Geographic-Data](https://github.com/mathiasleroy/Belgium-Geographic-Data) (MIT), op basis van Statbel-data.
- Lettertypes: Archivo en Inter via Google Fonts (OFL).
