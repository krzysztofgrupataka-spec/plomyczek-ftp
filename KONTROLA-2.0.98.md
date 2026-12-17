# Kontrola poprawek 2.0.98 — 18.11.2026

Zmiany przygotowane lokalnie w paczce FTP. Nie zostały wysłane na serwer.

## Zmiany

- Przywrócono social media w nagłówku. Wykorzystano dostarczone przez właściciela SVG, bez zmiany rysunku i kolorów, jako `icons/social-facebook.svg` i `icons/social-instagram.svg`.
- Usunięto skrypt przenoszący moduł social media do stopki. Ukryto dodatkowy natywny moduł stopki, gdy występują już odsyłacze w stopce autorskiej.
- Na telefonie przenoszone są rzeczywiste węzły tytułu, ceny i formularza zakupu przed galerię. Formularz nie jest kopiowany. Produkty wymagające personalizacji zachowują formularz w jego pierwotnym miejscu.
- Informacyjną zawartość pakietu przesunięto pod zakup na desktopie, a pod galerię i opis wprowadzający na telefonie.
- Zastąpiono niedziałające zagnieżdżone selektory `:has()` jawnie tworzonym kontenerem mobilnym. Przy zmianie szerokości przywracane są pozycje elementów na desktopie.
- Stopka używa dwóch kolumn grup linków na telefonie i trzech na tablecie, bez dużych marginesów między linkami. Pola dotykowe mają co najmniej 44 px wysokości.
- Dodano widoczne przyciski karuzel i licznik aktualnych elementów. Kontrolki znikają, jeśli wszystkie elementy są widoczne.
- Dodano brakujący H1 sklepu, wyłączono automatyczne rozpoczynanie każdego słowa tytułu wielką literą i rozwinięto skrócone tytuły z istniejących opisów zdjęć.
- Wymuszono 68 px dla H1 podstron na desktopie, również przy nadpisaniach motywu. Na telefonach pozostawiono mniejszy rozmiar.
- Wyłączono pionowe centrowanie galerii względem długiego opisu pakietu.

## Weryfikacja

Lokalny podgląd z HTML pobranym ze strony deweloperskiej i nowymi plikami CSS/JS: strona główna, sklep, książka i pakiet, przy szerokościach 320, 375, 390, 430, 768, 1024, 1199, 1280 i 1440 px. W 36 kombinacjach nie wykryto poziomego przepełnienia dokumentu. Sprawdzono obecność dwóch odsyłaczy społecznościowych w nagłówku.

Przed końcowymi kosmetycznymi korektami stopki i desktopu: dolna krawędź przycisku zakupu przy 390 px wynosiła około 339 px dla książki i 503 px dla pakietu. Przy 320 px odpowiednio około 437 i 586 px. Zakup pozostaje przed galerią.

Sprawdzono przejście z układu mobilnego do desktopu i odtworzenie oryginalnych węzłów. Potwierdzono H1 68 px przy 1280 px. Strzałka karuzeli zmieniła licznik z „1 z 4” na „2 z 4”. Menu otwiera się z fokusem na przycisku zamknięcia; Escape zamyka panel i przywraca fokus wyzwalaczowi. `node --check js/plomyczek.js` przechodzi.

Nie wykonywano zakupu ani wysyłania formularzy. Lokalny podgląd nie zastępuje kontroli po przesłaniu paczki, zwłaszcza AJAX produktu, odświeżania koszyka i pierwszego ładowania menu przy wolnym połączeniu.

## Do przesłania

- `css/plomyczek.css`
- `css/plomyczek-v2.0.98.css`
- `css/.htaccess`
- `js/plomyczek.js`
- `icons/social-facebook.svg`
- `icons/social-instagram.svg`

## Treści wymagające redakcji w panelu

Na stronie bloga pozostają dane demonstracyjne, m.in. „Admin Local” i „Sub Category 1” oraz przykładowe wpisy. Nie usuwano ich przez CSS ani nie zmieniano danych w bazie. Wymagają zastąpienia treścią wydawnictwa przed publikacją.
