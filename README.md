# Strona aplikacji „Groby – miejsce spoczynku”

Publiczna strona pod adresem https://miejscespoczynku.github.io – statyczne pliki HTML i CSS, bez budowania, plików cookie i skryptów zewnętrznych. Kod aplikacji jest w osobnym repozytorium `miejscespoczynku/groby`, które dołącza tę stronę jako katalog `site/`.

## Pliki

- `index.html` – strona główna
- `polityka-prywatnosci.html` – adres do podania w Google Play i App Store
- `regulamin.html`
- `kontakt.html` i `assets/kontakt.js` – formularz, który otwiera program pocztowy odwiedzającego
- `assets/style.css`, `assets/icon.svg`

Nagłówek i stopka są powtórzone w każdym pliku – zmieniając nawigację, popraw wszystkie cztery.

Pliki z `assets/` są podpinane z numerem wersji (teraz `?v=6`). Po zmianie logo, stylów lub skryptu podnieś ten numer we wszystkich czterech plikach HTML – inaczej przeglądarki przez jakiś czas pokazują starą wersję z pamięci podręcznej.

## Do uzupełnienia przed publikacją aplikacji

- Nazwa wydawcy i adres e-mail: miejsca oznaczone `class="todo"` w `polityka-prywatnosci.html` i `regulamin.html`.
- Adres formularza: stała `CONTACT` w `assets/kontakt.js` (dopóki jest pusta, formularz jest wyłączony).
- Zrzuty ekranu na stronie głównej (teraz zaślepki).
- Przycisk „Wkrótce w Google Play” – zamienić na link do sklepu.
- Polityka prywatności i regulamin są wersjami roboczymi; przed publikacją warto je dać do sprawdzenia prawnikowi i usunąć baner „Wersja robocza”.
