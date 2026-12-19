/*
 * Vormen van deelname, bewust uit elkaar gehouden. Lidmaatschap is nooit nodig om te verkennen.
 * `actie`: [label, href] of null; 'mail:onderwerp' opent een e-mail naar het contactadres.
 * `gegevens`: wat er met je gegevens gebeurt; `kan`: werkt dit vandaag echt?
 */
export const DEELNAME = [
  { id: 'verkennen', titel: 'Vrij verkennen', wat: 'Alles in het labo bekijken en uitproberen.', niet: 'Geen account, geen lidmaatschap, geen steunbetuiging.', gegevens: 'Geen. Wat je invoert blijft in je browser.', kan: true, actie: ['Begin bij het beleidslab', '#beleidslab'] },
  { id: 'idee', titel: 'Een idee delen', wat: 'Een idee of ervaring bij een thema plaatsen en zien bij welke groep het hoort.', niet: 'Nog geen echte inspraak: je idee wordt niet bewaard.', gegevens: 'Geen. Het blijft op je scherm tot je herlaadt.', kan: true, actie: ['Denk mee', '#denk-mee'] },
  { id: 'signaal', titel: 'Een probleem signaleren', wat: 'Ons per e-mail een probleem melden dat je ervaart met de overheid.', niet: 'Geen klachtendienst; we kunnen je dossier niet oplossen.', gegevens: 'Je e-mail komt in een gewone mailbox. We gebruiken hem enkel om te antwoorden.', kan: true, actie: ['Meld een probleem', 'mail:Een probleem signaleren'] },
  { id: 'voorstel', titel: 'Een voorstel onderzoeken', wat: 'Een scenario stap voor stap doorlopen, en argumenten toevoegen.', niet: 'Je argumenten worden niet bewaard.', gegevens: 'Geen.', kan: true, actie: ['Naar het beleidslab', '#beleidslab'] },
  { id: 'feedback', titel: 'Feedback of kritiek geven', wat: 'Kritiek op het labo, de werkwijze of de principes zelf. Kritiek op de principes is welkom.', niet: 'Geen stemming; wel een antwoord.', gegevens: 'Je e-mail komt in een gewone mailbox.', kan: true, actie: ['Geef feedback', 'mail:Feedback op het labo'] },
  { id: 'expertise', titel: 'Expertise aanbieden', wat: 'Meedenken als jurist, onderzoeker, ontwerper, ambtenaar of ervaringsdeskundige.', niet: 'Geen engagement voor de partij.', gegevens: 'Je e-mail komt in een gewone mailbox.', kan: true, actie: ['Bied expertise aan', 'mail:Expertise aanbieden'] },
  { id: 'code', titel: 'Meewerken aan de broncode', wat: 'Het labo is open broncode onder de Fountain of Love-licentie. Iedereen mag het gebruiken, verbeteren en hergebruiken, zonder winstoogmerk en met naamsvermelding.', niet: 'Geen politieke steun.', gegevens: 'Via GitHub, onder je eigen account.', kan: true, actie: ['Open de broncode', 'https://github.com/nieuwe-partij/nieuwe-partij.github.io'] },
  { id: 'steun', titel: 'Politieke steun of lidmaatschap', wat: 'Informatie over een steunbelofte, lidmaatschap en de officiële voordrachtshandtekening.', niet: 'Dit is een aparte stap, op de partijsite. Het labo is er niet voor nodig.', gegevens: 'Nog niet mogelijk: er is nog geen beveiligde opslag.', kan: false, actie: ['Naar de partijsite', '../#teken'] }
];
