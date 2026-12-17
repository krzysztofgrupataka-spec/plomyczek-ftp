# Kontekst rozmowy – 17.12.2026

To uporządkowany zapis decyzji i wyników testów, bez prywatnej korespondencji, logów i tokenów. Użytkownik pracuje sekcjami według wizualizacji Wioli. Oczekuje gotowych plików do podmiany, krótkiego podsumowania i informacji, czy zmienić HTML, JS lub CSS. Oryginalny katalog na Windows to D:\dev\płomyczek\plikiFTP.

## Stan na koniec sesji

Sprawdzono publiczny CSS i JS po normalizacji końców linii. Zgadzają się z wersją 2.0.190 i js/plomyczek.js w tym repo. Arkusz pobierany jest jako /plomyczek/img/cms/plomyczek/css/plomyczek.css?1.0.0 przez rewrite w css/.htaccess. Skrypt to /plomyczek/img/cms/plomyczek/js/plomyczek.js?1.0.0. Następny numer CSS to 191, o ile nikt nie wdrożył nowszego.

### Poznaj Płomyczka
[Strona](https://dev2.grupataka.pl/plomyczek/strona/4-poznaj-plomyczka) · [Wizualizacja](poznaj-wizualizacja.png) · [Cztery sekcje z dev2](poznaj-dev2.html)

- 179–182. Hero z plomyczek_stoi.png ma już chmurki w obrazie. Wartości w kolejności Akceptacja 05, Emocje 01, Empatia 02, Wiara w siebie 04, Szacunek dla różnorodności 03. Portrety smok_XX.png są w HTML. Nie wracaj do podmiany CSS z wersji 181.
- 183–186. Bajkoterapia ma obraz plomyczek_czyta.png w kolumnie 1/3, tekst 2/3, Sora 17 px, nagłówki Nunito, płomyczki SVG w li. Uzgodniono mniejsze odstępy wewnątrz i więcej miejsca przy fali. Na telefonie jedna kolumna.
- Sekcja końcowa #plom-join zawiera URL_PAKIETU w pliku SEKCJA-DOLACZ.html i w publicznym HTML. Sprawdzić cel kliknięcia i zamienić placeholder w CMS na /plomyczek/22-pakiet-ksiazek-o-smoku-plomyczku.html. Plik SEKCJA-POZNAJ.html jest innym blokiem niż #plom-top.
- 187. Fala newslettera na stronie głównej przesunięta nad tło opinii. Wiola zgłaszała za wysoką sekcję pod banerem. Poprzedni pomiar przy 1280 px dał 685 px banera i 927 px kolejnej sekcji. Do ponownego sprawdzenia.
- [Opinie](https://dev2.grupataka.pl/plomyczek/strona/5-opinie) mają 10 kart, w tym 7 nowych z maila. Sprawdzono rozwijanie opinii.

### Formularz akcji i tłumaczenia
[Akcja](https://dev2.grupataka.pl/plomyczek/strona/1-czytamy-plomyczka) · SEKCJA-CZYTAMY.html, CSS 188 i nowsze, js/plomyczek.js.

- 2 grudnia, sześć typów uczestnika. Rodzina podaje imię i nazwisko bez osobnego kontaktu. Miejscowość i e-mail obowiązkowe, liczba wszystkich uczestników i uwagi opcjonalne. Usunięto termin. W innej sekcji wciąż jest przycisk „Zgłoś swoją placówkę”, sugerowany tekst „Zgłoś udział”.
- Zapisy celowo zablokowane. Brakuje regulaminu akcji, potwierdzonego administratora i pełnej polityki prywatności. Nie podstawiać regulaminu sklepu. Po publikacji dokumentów sprawdzić link #plm-privacy, uzupełnić data-plm-rules-url i data-plm-controller w CMS. Skrypt sprawdza obecność konfiguracji, nie treść dokumentów.
- #plm-signup ma osobny kod wysyłki. GET /plomyczek/kontakt pobiera token, POST na ten sam adres z id_contact=3, zgodą psgdpr_consent_checkbox i treścią. Brak mailto w nowym formularzu. Zwykły kontakt ma ID 2. Sprawdzić odbiorcę działu 3, komunikaty i dostarczenie po odblokowaniu. Testy lokalne symulowały sukces, błąd, brak tokenu, blokadę i zmianę typu. Na dev2 sprawdzono 6 opcji i układ 390/1280 px. Nie wysłano zgłoszenia.
- JS tłumaczy angielskie komunikaty Presty, w tym RODO rejestracji i checkoutu, działa po zmianach DOM. Nie zmieniano tłumaczeń motywu w panelu. Sprawdzono dodanie i usunięcie produktu, pierwszy krok jako gość oraz przełączanie logowania. Nie składano zamówienia ani nie testowano płatności.

### Sklep i ostatnia zmiana
[Pakiet ID 22](https://dev2.grupataka.pl/plomyczek/22-pakiet-ksiazek-o-smoku-plomyczku.html) · [Aktualne teksty](pakiet-22-dev2.html) · [Przed zmianą](../pakiet-22-kopia.html)

- Wszystkie 4 książki mają po 39,90 zł, 22 × 22 cm, 36 stron, twardą oprawę i wiek 3–6 lat. Zweryfikowano ISBN i lata. ID 1, 21, 2, 3 odpowiednio 978-83-961303-0-3 (2021), 978-83-961303-1-0 (2021), 978-83-961303-2-7 (2022), 978-83-961303-4-1 (2024). Tematyka jest cechą, osobne kategorie niepotwierdzone.
- 189 zmniejsza tytuły produktów z 68 do 32–40 px na desktopie. W panelu zapisano nazwę „Wyjątkowy smok Płomyczek – komplet serii”, nowy krótki opis z klasami plm-pack-offer i plm-pack-gift, przeniesiono dawny wstęp do pełnego opisu. Gratis to scenariusz PomaBajki. Cena 120 zł, suma osobno 159,60 zł. Oszczędność 39,60 zł jest wpisana ręcznie w opisie i widoczna na grafice. Zmiana ceny wymaga aktualizacji obu.
- 190 styluje tylko body#product.product-id-22. Zweryfikowano treści i zgodność pliku z serwerem. Warto sprawdzić wizualnie końcowy wygląd oznaczeń i ceny na desktopie i telefonie.
