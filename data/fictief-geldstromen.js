/*
 * FICTIEVE GEGEVENS voor het laboratoriumexperiment "Publieke geldstromen".
 * Verzonnen gemeente, verzonnen bedragen. Niet gebruiken als feit.
 * Per schakel: waarde of null (= gegevens ontbreken), met een korte toelichting.
 */
const GELDSTROMEN = {
  bestuur: 'Fictieve gemeente Voorbeeldegem',
  jaar: 2026,
  doelen: [
    { id: 'fietspaden', titel: 'Veilige fietsroutes naar school',
      doel: { tekst: '12 km afgescheiden fietspad rond scholen tegen eind 2027', eenheid: 'km', streef: 12 },
      begroting: { bedrag: 4200000, toelichting: 'Meerjarenplan, actie 3.2' },
      uitgaven: { bedrag: 2650000, toelichting: 'Drie aanbestedingen gegund' },
      uitvoering: { gedaan: 5, totaal: 9, eenheid: 'werven', toelichting: '5 van 9 werven opgeleverd' },
      resultaat: { waarde: 6.8, toelichting: 'Kilometers in gebruik; ongevallencijfers nog niet gepubliceerd' } },
    { id: 'woningen', titel: 'Betaalbare huurwoningen',
      doel: { tekst: '80 extra sociale huurwoningen tegen 2028', eenheid: 'woningen', streef: 80 },
      begroting: { bedrag: 9500000, toelichting: 'Samen met de huisvestingsmaatschappij' },
      uitgaven: { bedrag: 1100000, toelichting: 'Grondaankoop' },
      uitvoering: { gedaan: 0, totaal: 2, eenheid: 'projecten', toelichting: 'Vergunning aangevraagd voor project 1' },
      resultaat: { waarde: 0, toelichting: 'Nog geen woningen opgeleverd' } },
    { id: 'eenzaamheid', titel: 'Minder eenzaamheid bij ouderen',
      doel: { tekst: 'Elk buurthuis wekelijks open voor ouderen', eenheid: 'buurthuizen', streef: 7 },
      begroting: { bedrag: 380000, toelichting: 'Werkingsmiddelen welzijn' },
      uitgaven: { bedrag: null, toelichting: 'Uitgaven niet apart geboekt; zitten in de algemene welzijnspost' },
      uitvoering: { gedaan: 5, totaal: 7, eenheid: 'buurthuizen', toelichting: '5 van 7 buurthuizen wekelijks open' },
      resultaat: { waarde: null, toelichting: 'Effect op eenzaamheid wordt niet gemeten' } }
  ]
};
