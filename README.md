# Płomyczek – PrestaShop

Prywatne repozytorium frontu [sklepu dev2](https://dev2.grupataka.pl/plomyczek/). Stan na 17 grudnia 2026. Zawiera pliki FTP, wybrane fragmenty HTML z panelu i [kontekst rozmowy](kontekst/ROZMOWA.md). Pełny sklep wymaga osobnej instalacji PrestaShop, motywu, modułów i bazy. Repo nie zawiera sesji ani haseł.

## Powrót na drugim komputerze

Zaloguj się do GitHuba kontem z dostępem do repozytorium. W GitHub Desktop wybierz File → Clone repository lub wykonaj w terminalu

    git clone https://github.com/krzysztofgrupataka-spec/plomyczek-ftp.git

Otwórz sklonowany folder w Codex i rozpocznij rozmowę od „Przeczytaj AGENTS.md i kontekst/ROZMOWA.md. Sprawdź aktualny stan dev2 i kontynuuj pracę nad Płomyczkiem”. Git przenosi podsumowanie ustaleń, nie historię interfejsu czatu. Przy zmianie komputera wypchnij commity, na drugim wykonaj git pull --ff-only.

## Wdrożenie ręczne

| Lokalnie | Na dev2 pod /plomyczek/ |
|---|---|
| css/plomyczek-v2.0.190.css i css/.htaccess | img/cms/plomyczek/css/ |
| js/plomyczek.js | img/cms/plomyczek/js/ |
| fonts, icons, images, downloads | odpowiednie podfoldery img/cms/plomyczek/ |
| kontekst/grafiki-cms | wybrane grafiki bezpośrednio w img/cms/ |
| SEKCJA-*.html | wybrane bloki HTML panelu Ap PageBuilder po porównaniu z bieżącą wersją |

Nie wysyłaj całego repo na FTP. Folder .git, dokumentacja, kopie, wizualizacje i archiwa pozostają lokalnie. Git push nie publikuje zmian w sklepie. Nie używaj starego CZYTAMY-FTP.zip, zawiera wcześniejszy CSS. Pliki PLAN-AUDYT i KONTROLA są historyczne.
