# AdminPath · Roadmapa administratora IT

[Otwórz mapę](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/) · [Poświadczenia online](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#certyfikaty) · [Mój plan](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#plan)

Polskojęzyczna mapa dla osoby, która samodzielnie odpowiada za IT w firmie liczącej około 50 osób. Zawiera 52 narzędzia i zestawy, zadania do portfolio oraz 21 ścieżek potwierdzania umiejętności online. Stan przeglądu ofert to 30.12.2026.

## Jak korzystać

1. Otwórz **Plan na 12 tygodni**, by poznać proponowaną kolejność i dodać osiem narzędzi startowych.
2. Wybierz kategorię albo użyj klawisza `/` i wpisz nazwę programu, skrót lub kod egzaminu. Kliknięcie karty rozwija opis. Klawisz Esc zamyka okno lub zwija opis.
3. Porównuj rozwiązania w ramach tej samej kategorii. W filtrach możesz posortować narzędzia wewnątrz każdej grupy. Widok listy ułatwia porównanie wielu wyników.
4. Użyj zakładki, aby zapisać narzędzie. Wykonaj zadanie, zachowaj zanonimizowany dowód i oznacz pozycję jako ukończoną. Możesz pobrać plan w formacie Markdown.

Plan i preferencje są zapisywane lokalnie w przeglądarce. Nie synchronizują się między urządzeniami. Mapa nie wysyła ich do serwera. Przycisk **Kopiuj link** udostępnia adres karty, bez postępów użytkownika.

## [Mapa nauki Zabbix Certified Specialist 8.0](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/zabbix/zabbix-roadmapa.html)

Otwórz **Mapę nauki Zabbix ZCS** z karty Zabbixa lub z katalogu certyfikatów. Ścieżka obejmuje 10 etapów i 48 tematów, w tym 10 laboratoriów. Każdy temat ma zadanie, kryterium ukończenia i odnośnik do źródła. Program oparto na [kursie ZCS](https://www.zabbix.com/training_specialist#program). Autorski test z 10 pytaniami służy powtórce przed oficjalnym egzaminem.

- Zaznacz kwadrat przy temacie, aby go ukończyć. Kliknij nazwę, żeby wybrać **W trakcie** lub zapisać notatkę. **Kontynuuj** otwiera pierwszy rozpoczęty temat, a następnie pierwszy pozostały.
- Postęp, notatki i odpowiedzi zapisują się lokalnie w przeglądarce, niezależnie od ogólnego planu. W menu **Zapis postępu** pobierz kopię `zabbix-stan.json`. Na innym urządzeniu wybierz **Wczytaj plik postępu**. Wczytanie po potwierdzeniu zastępuje obecny stan.
- Do pracy lokalnej zapisz [zabbix-roadmapa.html](zabbix/zabbix-roadmapa.html) oraz swój plik stanu w jednym folderze `zabbix`. W przeglądarce z obsługą bezpośredniego zapisu możesz połączyć plik na czas sesji. Po odświeżeniu połącz go ponownie. [zabbix-stan.json](zabbix/zabbix-stan.json) w publicznym repozytorium jest pustym wzorem. Nie publikuj własnego pliku z notatkami.

## Co oznaczają dane

**Podział.** Źródłem jest prezentacja [ECSO / The Cyberhive Europe, A new Taxonomy for Cybersecurity solutions](https://thecyberhive.eu/sites/default/files/ecso-the-cyberhive-a-new-taxonomy.pdf#page=8), slajdy 7–20. Uwzględniono wszystkie 12 kategorii. ECSO wyłącza ogólną infrastrukturę, dlatego **Fundamenty IT** i **Usługi firmowe** stanowią dwa osobne dodatki. Kolejność nauki, przypisania i oceny są autorskie. Główną funkcję narzędzia oceniamy w realiach małej firmy. Przykładowo Wazuh jest pokazany jako XDR w DnR, a pełni też funkcję SIEM z MON.

**Oceny 1–10.** Popularność odnosi się do rozpoznawalności i ekosystemu w grupie. Uznanie w produkcji uwzględnia dojrzałość, wsparcie i eksploatację. Wartość w CV dotyczy przydatności kompetencji dla jedynego administratora. To jakościowe wskazówki do porównań zbliżonych zastosowań, bez statystyki udziałów rynkowych lub badania ofert pracy. Nie ma łącznego rankingu między grupami. Gwiazdki wskazanych repozytoriów są osobnym, przybliżonym sygnałem zainteresowania społeczności. Liczby mogą się zmieniać.

**Poświadczenia.** Katalog rozdziela 13 ścieżek egzaminacyjnych, 3 kursy z zaświadczeniem i 5 bezpłatnych odznak. Oznaczenie „pokrewne” wskazuje inną edycję, środowisko lub szerszy zakres tematyczny niż konkretne narzędzie. Dla produktów bez potwierdzonego poświadczenia online przewidziano portfolio. Zawsze sprawdź warunki na stronie organizatora, w tym dostępność terminu zdalnego w Twoim kraju, język, wymagania sprzętowe, podatki i koszty obowiązkowych szkoleń.

**Koszty.** Oprogramowanie to wskazane, bezpłatne wydania open source do samodzielnego wdrożenia. Jedyny płatny produkt to Veeam w kategorii REC. Koszt egzaminu i szkoleń jest odrębny. Dla Tailscale uwzględniono otwarty klient linuksowy z niezależnym serwerem Headscale. Netgate egzaminuje z pfSense Plus, a proponowane wdrożenie obejmuje wyłącznie CE. Przed ofertą dla klienta uwzględnij koszty utrzymania, zasady dystrybucji oraz licencje poszczególnych składników i rozszerzeń.

## Uruchomienie i aktualizacje

Gotowy [index.html](index.html) zawiera skrypty, czcionki, style i ikony. Można go pobrać i otworzyć offline w przeglądarce z włączonym JavaScriptem. Odnośniki do źródeł wymagają połączenia z internetem. Źródła są w gałęzi `main`. GitHub Pages publikuje zawartość katalogu głównego gałęzi `gh-pages`.

- [src/data.js](src/data.js) zawiera grupy, opisy, metryki, wersje licencji i odnośniki do projektów.
- [src/credentials.js](src/credentials.js) zawiera poświadczenia, ceny i odnośniki organizatorów.
- [src/app.js](src/app.js) obsługuje interakcje i datę przeglądu danych. Szablon, ilustracja i style znajdują się w [src](src/).
- [build.mjs](build.mjs) sprawdza poprawność danych i składa obie strony. Wymaga Node.js 20+ i nie pobiera zależności.

Źródła osobnej mapy są w [zabbix](zabbix/). Treść etapów i testu zawiera [zabbix-dane.js](zabbix/zabbix-dane.js). Zachowaj identyfikatory tematów przy aktualizacjach, bo korzystają z nich zapisane stany.

Po zmianie źródeł wykonaj poniższe polecenia w katalogu repozytorium i dołącz zmienione pliki HTML do aktualizacji.

```sh
node --check src/app.js
node --check zabbix/zabbix-aplikacja.js
node build.mjs
python3 -m http.server 3000 --bind 127.0.0.1
```

Otwórz [stronę lokalną](http://127.0.0.1:3000/). Przed publikacją sprawdź wyszukiwanie, filtry, zapis i pobranie planu, widok mobilny oraz link do [przykładowej karty](http://127.0.0.1:3000/#karta/proxmox).

Po zatwierdzeniu zmian w `main` opublikuj sprawdzoną wersję z lokalnej gałęzi `main` poleceniem `git push origin main main:gh-pages`.

## Źródła i licencje

Warunki egzaminów i ceny pochodzą ze stron organizatorów dostępnych na kartach. Informacje techniczne, wersje i licencje można sprawdzić w odnośnikach do poszczególnych projektów. Znaki oraz nazwy produktów służą identyfikacji i należą do ich właścicieli. Projekt jest niezależny.

- [Inter](https://github.com/rsms/inter) z Fontsource Variable 5.2.8, [SIL OFL 1.1](licenses/Inter.txt).
- [Lucide](https://lucide.dev/) 0.545.0, [ISC i MIT](licenses/Lucide.txt). Wybrane symbole złożono w jeden plik SVG.
- [Dashboard Icons](https://github.com/homarr-labs/dashboard-icons), [Apache 2.0](licenses/Dashboard-Icons.txt). Ikony produktów podlegają również zasadom odpowiednich projektów.
- Pozostałe oznaczenia pochodzą z profili GitHub projektów intuitem, Samba, Shuffle, Coraza, OWASP ModSecurity, OpenTelemetry, OCSInventory-NG, DefectDojo, Sleuth Kit, OpenAEV, Juice Shop, WebGoat oraz CTFd. Użyto też ikon ze stron [Suricata](https://suricata.io/) i [Threat Dragon](https://www.threatdragon.com/) oraz logo [ClamAV](https://github.com/Cisco-Talos/clamav).
