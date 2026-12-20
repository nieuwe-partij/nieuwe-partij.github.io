/*
 * Slotbanden: elke pijler eindigt licht, zacht, donker, donkerder (gedraging Afronden, component Slot in design/).
 * Per pagina een titel, een optionele intro en ten hoogste drie wegen verder: [href, icoon, titel, tekst, linktekst].
 * Getekend door SlotBand in js/componenten.js, op elke plek met data-slot="<sleutel>".
 */
const SLOTEN = {
  programma: { titel: 'Hoe blijven we leren en verbeteren?', icoon: 'spiraal',
    intro: 'We vragen geen transparantie van anderen zonder ze zelf toe te passen.',
    wegen: [
      ['#opvolging', 'oog', 'We tonen waar we staan', 'De oprichting van de partij is open te volgen: wat klaar is, wat niet, en waar onze informatie vandaan komt.', 'Naar de opvolging'],
      ['#experiment-collectief', 'kolf', 'Jij geeft mee vorm', 'Onze principes liggen vast. Wat ze concreet betekenen, groeit met de ideeën en ervaringen van wie meedenkt. Een experiment is nog geen standpunt.', 'Naar het laboratorium'],
      ['#teken', 'handtekening', 'We bouwen het samen', 'Een nieuwe partij komt pas op het stembiljet met de steun van kiezers in elke kieskring.', 'Help ons op het stembiljet']] },
  'ai-visie': { titel: 'Waar wil je verder?',
    wegen: [
      ['#principes', 'kompas', 'Onze principes', 'Dertien principes vormen het kompas, ook voor hoe we AI inzetten.', 'Naar de principes'],
      ['#experiment-collectief', 'kolf', 'Zie het werken', 'Een eerste demonstratie van de vijf systemen samen, met fictieve bijdragen.', 'Naar het experiment'],
      ['#programmapunten', 'boek', 'Zes pijlers', 'Wat we concreet willen veranderen, en waar technologie daarbij kan helpen.', 'Naar de pijlers']] },
  teken: { titel: 'Waar wil je verder?',
    wegen: [
      ['#opvolging', 'oog', 'Volg de stand', 'Per kieskring zie je hoeveel handtekeningen er nodig zijn, en hoe ver we staan.', 'Naar de opvolging'],
      ['#programma', 'boek', 'Lees waarvoor je tekent', 'Dertien principes en zes pijlers: waar we voor staan en wat we willen veranderen.', 'Naar het programma'],
      ['#statuten', 'zuil', 'Hoe we onszelf binden', 'De statuten leggen vast hoe de partij werkt en hoe ze zich laat controleren.', 'Naar de statuten']] },
  opvolging: { titel: 'Waar wil je verder?',
    wegen: [
      ['#teken', 'handtekening', 'Help ons op het stembiljet', 'Elke kieskring heeft handtekeningen nodig om ons op het stembiljet te krijgen.', 'Naar tekenen'],
      ['#statuten', 'zuil', 'Onze statuten', 'Dertien artikels en vijf dimensies die bewaken hoe we werken.', 'Naar de statuten'],
      ['#laboratorium', 'kolf', 'Denk mee', 'In het laboratorium groeit de concrete invulling met de ideeën van wie meedenkt.', 'Naar het laboratorium']] },
  laboratorium: { titel: 'Waar wil je verder?',
    wegen: [
      ['#programma', 'boek', 'Het programma', 'De principes liggen vast. Wat ze concreet betekenen, groeit hier.', 'Naar het programma'],
      ['lab/', 'kolf', 'De werkplaats', 'Een eigen omgeving om voorstellen mee uit te werken, stap voor stap.', 'Naar het labo'],
      ['#opvolging', 'oog', 'Waar we staan', 'De oprichting is open te volgen, ook wat nog niet klaar is.', 'Naar de opvolging']] },
};
