## Graderna är inte lika långa överallt

### Decimalerna visar hur noga läget är

Koordinater kan skrivas med olika många decimaler. För latitud går det att räkna ut vad varje decimal är värd, eftersom en grad är ungefär 111 kilometer:

| Latitud | Sista siffran betyder ungefär |
|---|---|
| 58° | 111 km |
| 57,8° | 11 km |
| 57,76° | 1,1 km |
| 57,758° | 110 m |
| 57,7584° | 11 m |

Den som ska hitta en skadad person i skogen behöver alltså minst fyra decimaler. En app kan visa sju eller åtta, men det gör inte läget säkrare. Telefonen kan ändå ha fel på flera meter.

På sjökort och i äldre böcker delas graden i stället i 60 **minuter**. Då skrivs 57,76° som 57° 45,6′. Det är samma plats, men skrivet på ett annat sätt.

### En längdgrad krymper mot polerna

Längdgradernas linjer möts vid polerna. Därför blir det kortare mellan dem ju längre bort från ekvatorn man kommer. Vid ekvatorn är en längdgrad ungefär 111 kilometer. Vid Västervik är den bara ungefär 59 kilometer. Vid polerna är den noll.

Om du går en grad österut i Västervik kommer du alltså ungefär hälften så långt som vid ekvatorn. Därför går det inte att räkna om grader till kilometer utan att veta latituden.

## Längdgraden var sjöfartens svåraste gåta

### Latituden syns på himlen

En sjöman på 1700-talet kunde ganska lätt ta reda på sin latitud. På norra halvklotet står Polstjärnan nästan rakt ovanför Nordpolen. Vinkeln mellan Polstjärnan och horisonten är därför ungefär lika stor som latituden. Om stjärnan står 58 grader upp är du på 58 grader nord.

Longituden var mycket svårare. Jorden snurrar, så stjärnorna passerar på samma sätt över alla platser på samma latitud, bara vid olika tidpunkter. Fartyg gick på grund för att ingen ombord visste hur långt österut eller västerut de hade kommit.

### En snickares klocka löste problemet

Lösningen var tid. Jorden snurrar 360 grader på 24 timmar.

360 / 24 = 15 grader per timme

Anta att en klocka ombord visar tiden i London. När solen står som högst där du är visar klockan 14. Då är London ungefär två timmar före, och du är 30 grader väster om London.

Problemet var att 1700-talets klockor gick fel när fartyget gungade och temperaturen ändrades. År 1714 utlovade Storbritannien en stor belöning till den som kunde bestämma longituden till sjöss. John Harrison, en snickare som hade lärt sig själv att bygga klockor, arbetade med problemet i flera årtionden. Hans fjärde sjöklocka provades på en resa till Jamaica 1761–1762 och gick bara några få sekunder fel.

## GPS är också en fråga om tid

### En miljondels sekund är 300 meter

GPS bygger på samma idé: läget bestäms med klockor. Signalen från satelliten går med ljusets hastighet, ungefär 300 000 kilometer per sekund. Om klockan går fel med en miljondels sekund blir avståndet fel med 300 meter.

Om telefonen vet avståndet till en satellit kan den vara var som helst på ett stort klot runt satelliten. Med två satelliter måste den vara där kloten skär varandra, alltså på en cirkel. Med tre återstår två punkter, och bara en av dem ligger nära jordytan. Den fjärde behövs för tiden. Satelliterna har mycket noggranna atomklockor, men det har inte telefonen.

<figure class="brodtext-bild fordjupning">
<img src="../../img/kartografi/gps-avstand.webp" alt="Tre steg med satelliterna A, B och C. Med ett avstånd ligger telefonen någonstans på en cirkel. Med två avstånd skär cirklarna varandra i två punkter. Med tre avstånd passar bara en punkt." loading="lazy">
<figcaption>Bilden är förenklad till en platt yta. I verkligheten är cirklarna klot, och därför behövs en satellit till. Den fjärde rättar telefonens klocka.</figcaption>
</figure>

### Vem äger satelliterna?

GPS byggdes av USA:s militär och drivs fortfarande av den. EU har byggt ett eget system som heter **Galileo**. Ryssland har Glonass och Kina har Beidou. De flesta nya telefoner använder flera system samtidigt.

Signalerna är svaga när de når marken och går därför att störa ut. I Östersjöområdet har flygplan de senaste åren rapporterat många sådana störningar, och myndigheter i flera länder har pekat ut Ryssland. Därför måste piloter och sjökaptener kunna navigera även utan satelliter. Hur mycket ska ett samhälle lita på en teknik som någon annan kan störa eller stänga av?

> - Ju fler decimaler en koordinat har, desto mindre område pekar den ut.
> - En längdgrad är ungefär 111 kilometer vid ekvatorn men bara ungefär 59 kilometer vid Västervik.
> - Latituden går att läsa av på himlen, men för longituden behövs en noggrann klocka.
> - GPS mäter tid. En miljondels sekund fel blir 300 meter fel.
> - Satellitsystemen ägs av stater och signalerna går att störa.
