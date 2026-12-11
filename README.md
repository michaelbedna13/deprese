# Začarovaný kruh

Deprese zevnitř a zvenku. Sedmnáct témat stojí v kruhové místnosti,
divák je uprostřed ve tmě a chodí k nim. Otáčení tažením, kolečkem,
šipkami nebo Tabem, deska vepředu se otevře kliknutím, Esc zavírá.
Kdo místnost obcházet nechce, má dole seznam témat.

Obsah pochází z prezentace Začarovaný kruh.

## Soubory

    index.html              místnost, karty a všechen text
    assets/css/fonts.css    Thunder a Instrument Sans
    assets/css/room.css     místnost, desky, karty
    assets/js/room.js       otáčení, osvětlení, otevírání karet
    typografie.html         zkouška písma Thunder
    assets/fonts/originals  originální balík Thunder včetně licence

## Jak se edituje obsah

Všechen text je na jednom místě: v `index.html` v bloku `<div id="obsah">`.
Jedno téma je jeden `<article>`. Název z `data-nazev` se použije zároveň
jako nápis na desce v místnosti a jako položka v seznamu, takže se píše
jen jednou. Pořadí článků určuje pořadí po obvodu kruhu.

    <article data-nazev="Ruminace">
      <h2>Ruminace</h2>
      <p class="veta">Chtěl bych to prožít znovu. Tentokrát zdravý.</p>
      <p class="perex">Krátké shrnutí.</p>
      <h3>Zevnitř</h3>
      <p>…</p>
      <h3>Co to je</h3>
      <p class="klic">Hlavní věta.</p>
      <p>…</p>
      <h3>Co můžu zkusit</h3>
      <ul class="kroky"><li><b>Název kroku.</b> Popis.</li></ul>
      <h3>Kdo je mi blízko</h3>
      <p class="otazka">„Co by ti teď pomohlo?“</p>
      <p class="pozn">Co naopak nepomůže.</p>
    </article>

Přidat nebo ubrat téma znamená přidat nebo ubrat článek. Místnost se
přepočítá sama, včetně rozestupů a čísla v rohu.

Bez JavaScriptu se tahle část zobrazí jako obyčejná čitelná stránka.

## Písma

Thunder (Rajesh Rajput) je zdarma pro osobní i komerční použití, licence
je v `assets/fonts/originals/THUNDER-License.pdf`. Používá se proměnná
verze: jeden soubor 44 kB místo 36 statických řezů, osy wght, CNTR a ital.
Text sází Instrument Sans, rozdělený na latin a latin-ext.
