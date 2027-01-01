# Strona aplikacji „Groby – miejsce spoczynku”

Publiczna strona pod adresem https://miejscespoczynku.github.io – statyczne pliki HTML i CSS, bez budowania, plików cookie i skryptów zewnętrznych. Kod aplikacji jest w osobnym repozytorium `miejscespoczynku/groby`, które dołącza tę stronę jako katalog `site/`.

## Pliki

- `index.html` – strona główna
- `polityka-prywatnosci.html` – adres do podania w Google Play i App Store
- `regulamin.html`
- `kontakt.html` i `assets/kontakt.js` – adres e-mail z przyciskiem kopiowania (bez formularza: strona nie ma serwera)
- `sitemap.xml`, `robots.txt` – dla wyszukiwarek; nową podstronę dopisz do mapy i daj jej `canonical`
- `llms.txt`, `llms-full.txt` – opis i pełna treść strony dla agentów LLM; drugi plik jest generowany, pierwszy popraw ręcznie, gdy zmieni się aplikacja
- `404.html` – strona błędu; ma adresy od `/`, bo otwiera się pod dowolną ścieżką
- `assets/podglad.png` (obrazek przy udostępnianiu linku), `assets/icon-180.png` (ikona na ekranie iPhone’a)
- `assets/menu.js` – menu zwijane na wąskim ekranie
- `assets/style.css`, `assets/icon.svg`
- `assets/ekran-*.webp` – zrzuty ekranu z emulatora: zmyślone osoby, własne zdjęcia nagrobków z zamazanymi napisami

Nagłówek i stopka są powtórzone w każdym pliku – zmieniając nawigację, popraw wszystkie pięć.

Pliki z `assets/` są podpinane z numerem wersji (teraz `?v=16`). Po zmianie logo, stylów lub skryptu podnieś ten numer we wszystkich pięciu plikach HTML – inaczej przeglądarki przez jakiś czas pokazują starą wersję z pamięci podręcznej.

## Do uzupełnienia przed publikacją aplikacji

- Przycisk „Wkrótce w Google Play” – zamienić na link do sklepu.
- Polityka prywatności i regulamin są wersjami roboczymi; przed publikacją warto je dać do sprawdzenia prawnikowi i usunąć baner „Wersja robocza”.
