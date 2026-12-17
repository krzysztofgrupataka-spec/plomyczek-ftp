# Płomyczek — lista zmian po audycie UX/UI

**Źródło:** audyt Marty Stachurzewskiej z 15 listopada 2026 r. Numery stron dotyczą PDF. P1 oznacza pierwszą kolejność prac, P2 drugą, P3 dopracowanie treści i oprawy. „W CSS” oznacza zmianę gotową w lokalnej paczce FTP w wersji 2.0.61. Użytkownik zgłosił wgranie 2.0.53 na dev. Aktywna wersja arkusza na dev i odbiór 2.0.61 pozostają do potwierdzenia.

## CSS — układ i wygląd

| Pilność | Widok | Zmiana | Stan |
|---|---|---|---|
| P1 | Nagłówek, home, stopka (s. 3, 5) | Zapewnić miejsce na logo, linki oraz koszyk z ikonami. Ustalić wspólną oś treści i stopki. | W CSS: od 992 px wspólna oś nagłówka, treści i stopki, maks. 1200 px z co najmniej 24 px marginesu. Koszyk ma osobną kolumnę. Na dev trzeba sprawdzić wyrównanie i sprawdzić, czy „Kontakt” mieści się obok koszyka. |
| P1 | Home, newsletter, stopka (s. 3, 6) | Wspólne marginesy 16–24 px oraz rytm pionowy. Jako punkt wyjścia przyjąć 64/96/128 px na desktopie i 40/56/72 px na telefonie. Zostawić pełnoszerokie tła tam, gdzie stanowią część kompozycji. | W CSS: wspólna skala sekcji 64/96/128 px na desktopie i 40/56/72 px na telefonie. Większy odstęp przy dużych ilustracjach, osobna rezerwa pod falami. Do odbioru na dev: odstępy między sekcjami, zwłaszcza koło newslettera i spotkań. |
| P1 | Home, „Poznaj”, opinie (s. 4) | Przywrócić przewagę H1 nad H2 na telefonie. Długie opinie i opisy wyrównać do lewej, poprawić interlinię i ograniczyć pogrubienie do wybranych fraz. | W CSS: parzyste rozmiary na telefonie. Przy 390 px: H1 36 px, H2 28 px, H3 22 px, tekst bazowy 16 px. Na dev sprawdzić łamanie tytułu hero i sekcji „Poznaj” przy 320, 390 i 430 px. Redakcja i pogrubienia akapitów pozostają do korekty wraz z treścią. |
| P1 | Menu, stopka, nagłówki, karty (s. 4) | Usunąć wymuszoną kapitalizację. Poprawić także etykiety zapisane wielkimi literami w panelu. | W CSS: wskazane nagłówki, etykiety Leo MegaMenu i linki bloków stopki. Karty i tekst źródłowy do weryfikacji. |
| P1 | Ceny i „#CzytamyPłomyczka” (s. 8) | Użyć ciemnej zieleni dla cen oraz dla tytułu na jasnym tle akcji. Sprawdzić kontrast przycisków, linków i fokusu. | W CSS: kolor cen i tytułu hero akcji. |
| P1 | Karta książki i pakietu (s. 6) | Zmniejszyć wysokość galerii i odstępy wokół niej na telefonie. | W CSS: główna okładka i wariant mobilnej galerii ograniczone wysokością, mniejsze odstępy i dopasowanie tytułu. Zmiana kolejności to zadanie szablonu. |
| P1 | Ilustracje i logo (s. 4–5) | Sprawdzić kadry hero, „Poznaj”, opinii, spotkań i stopki. Ilustracje skalować proporcjonalnie, logo pokazać z pełnym obrysem. | CSS odziedziczony z 2.0.52 usuwa maskowanie logo. Weryfikacja kadru i samego pliku na stagingu. |
| P2 | Przyciski i ikony (s. 5–6) | Ujednolicić przycisk główny, pomocniczy i link. Ustalić wspólne odstępy, promień, ikonę oraz stany hover i fokusu. Dostosować przycisk powrotu na górę i kontrolki karuzel do marki. | Do zrobienia. |
| P2 | Stopka (s. 7) | Skrócić odstępy między linkami, zachować wygodne pola dotykowe, rozważyć dwie kolumny na szerszych telefonach. | Po ustaleniu grup linków w panelu. |
| P2 | Blog, newsletter, spotkania (s. 3) | Pełnoszerokie tła bloga, newslettera i spotkań, ze wspólną osią treści i łagodnymi przejściami między kolorami. | W CSS: pełnoszerokie tła i przejścia. Na dev sprawdzić aktywne moduły, ilustracje i przejście ze spotkań do stopki. |

## Panel PrestaShop / App Page Builder — treść i konfiguracja

| Pilność | Widok | Zmiana |
|---|---|---|
| P1 | Oferta i koszyk (s. 8) | Uzgodnić ceny z właścicielką. Audyt widział 32,44 zł i 96,75 zł na testowej stronie oraz 39,90 zł i 119 zł w materiałach. Sprawdzić zgodność home, listy, produktu i koszyka. |
| P1 | Pakiet (s. 8) | Ustalić docelową zawartość. Zsynchronizować opis, produkty przypisane do pakietu i ilości. Audyt widział cztery książki w opisie i jedną w składzie. |
| P1 | Dane książek (s. 8, 10) | Usunąć demonstracyjne cechy odzieżowe. Dodać wiek, tematykę, liczbę stron, format i oprawę, jeśli dane są dostępne. Uzupełnić albo wyłączyć pusty moduł dostawy i zwrotów. |
| P1 | Menu (s. 9) | Uzgodnić strukturę: Książki, Poznaj Płomyczka, #CzytamyPłomyczka, Spotkania autorskie, O autorce i Kontakt. Sprawdzić, czy podstrona uzasadnia nazwę „O autorce”. |
| P1 | Ilustracje i znak (s. 4–5) | Podmienić pliki tam, gdzie prostokątne tło lub przycięcie tkwi w samym obrazie. Zachować tło będące częścią ilustracji. |
| P2 | Home, książki i blog (s. 6) | Sprawdzić, czy widżety umożliwiają ustawienie dwóch kart książek lub siatki oraz widoczne linki „Wszystkie książki” i „Wszystkie wpisy”. Na blogu włączyć czytelne sterowanie, jeśli widżet to obsługuje. |
| P2 | Menu, stopka i social (s. 6–9) | Przenieść „Do pobrania” do akcji i stopki. Kierować do opinii z home i kart książek. Ustalić miejsce bloga według częstotliwości publikacji. Pogrupować linki stopki i umieścić social w stopce lub menu. |
| P2 | Katalog (s. 7) | Przy pięciu pozycjach sprawdzić możliwość wyłączenia zbędnych filtrów, przełącznika siatka/lista i narzędzi szablonu. Zachować sortowanie tylko tam, gdzie pomaga. |
| P2 | Home i podstrony (s. 9–10) | Skrócić powtarzające się komunikaty o marce, usunąć duplikaty „Poznaj Płomyczka” na pierwszym ekranie, ujednolicić nazwy linków. Powiązać zapis do newslettera z korzyścią i jasno opisać sposób pobrania kolorowanki. |
| P3 | Blog i spotkania (s. 5, 10) | Przygotować zdjęcie autorki lub autentyczne zdjęcie ze spotkania. Zdjęcia zastępcze podmienić przed publikacją. W bloku spotkań zmieścić opis, korzyści i wyraźny kontakt. |

## Motyw i szablony modułów — HTML i zachowanie

| Pilność | Widok | Zmiana |
|---|---|---|
| P1 | Karta książki i pakietu (s. 6, 10) | W aktywnym szablonie produktu lub profilu szczegółów Leo wynieść tytuł i cenę przed galerię na telefonie, dać zakup blisko okładki, a opis i szczegóły niżej. Zachować jedno H1, jeden formularz zakupu i logiczny porządek fokusu. Sprawdzić zakup książki i pakietu. |
| P1 | Nagłówek i menu mobilne (s. 5, 7) | Jeśli po sprawdzeniu CSS 2.0.61 linki nadal zawijają się lub kolidują z koszykiem na węższym desktopie, przesunąć próg menu zwijanego w module Leo. W szablonie i skrypcie dopracować pierwsze renderowanie, zamknięcie, Esc, stan rozwinięcia i powrót fokusu. |
| P2 | Listing i karty książek (s. 7) | W szablonie listy dać pierwszeństwo pełnej siatce i wyróżnić pakiet. W miniaturze usunąć nieużywane bloki i puste miejsce po ocenach. CSS odpowiada za dwa wiersze tytułu, proporcje okładek i wyrównanie ceny oraz akcji. |
| P2 | Karuzele home (s. 6) | Jeżeli panel nie wystarcza, dodać linki do pełnych list w szablonie widżetu. Dla bloga dodać widoczną część następnej karty i dostępne sterowanie. |
| P2 | Moduły stopki i spotkań (s. 7, 10) | Jeśli obecny HTML nie daje się pogrupować w panelu, rozdzielić stopkę na sekcje tematyczne. W bloku spotkań przygotować układ zdjęcia i tekstu w dwóch kolumnach na komputerze i jednej na telefonie. |

## Odbiór pierwszego wdrożenia

Sprawdzić home, katalog, książkę, pakiet i stopkę przy 320, 375/390, 430, 768, 1024, 1199, 1280 i 1440 px. Dla nagłówka dodać 992, 1250, 1706, 1919 i 1920 px. Przy 390 i 1440 px ocenić rytm od hero do stopki oraz sprawdzić, czy fale nie wchodzą na tekst. Przy 1440 px porównać lewą krawędź logo, głównych bloków treści i stopki. Sprawdzić, czy „Kontakt” mieści się w pierwszym wierszu, a koszyk nie koliduje z menu. Sprawdzić menu od pierwszego renderowania, podczas przewijania i przy obsłudze klawiaturą, dostępność ceny i zakupu na telefonie oraz kompletność logo. Przejść od karty książki i pakietu do koszyka.

Wersja 2.0.61 jest w lokalnej paczce FTP, a lokalny .htaccess kieruje na nią adres plomyczek.css. Po potwierdzeniu arkusza na dev kolejny priorytet to odbiór nagłówka i mobilnej karty produktu. Zmiany w panelu i szablonach pozostają do zrobienia. Lokalny product.tpl przewiduje też alternatywny układ przez displayLeoProfileProduct, więc przed poprawką kolejności na karcie trzeba ustalić, z której wersji korzysta książka i pakiet.
