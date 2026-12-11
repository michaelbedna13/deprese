# Začarovaný kruh

Web o depresi. Třináct témat stojí v kruhové místnosti, divák je uprostřed
ve tmě a chodí k nim. Otáčení tažením, kolečkem, šipkami nebo přes Tab.
Deska vepředu se otevře kliknutím.

## Soubory

    index.html              místnost a karty
    assets/css/fonts.css    Thunder a Instrument Sans
    assets/css/room.css     místnost, desky, karty
    assets/js/room.js       otáčení, osvětlení, otevírání karet
    typografie.html         zkouška písma Thunder
    assets/fonts/originals  originální balík Thunder včetně licence

## Jak doplnit téma

Název se bere z atributu `data-nazev`, text z obsahu článku.
V `index.html` na konci:

    <article id="t1" data-nazev="Název tématu">
      <p>Text.</p>
    </article>

Stejný název je potřeba přepsat i na desce v místnosti (`.plate .nazev`)
a v seznamu témat. Jakmile budou názvy známé, dá se to spojit do jednoho
zdroje.

## Písma

Thunder (Rajesh Rajput) je zdarma pro osobní i komerční použití, licence
je v `assets/fonts/originals/THUNDER-License.pdf`. Používá se proměnná
verze: jeden soubor 44 kB místo 36 statických řezů, osy wght, CNTR a ital.
Text sází Instrument Sans, rozdělený na latin a latin-ext.
