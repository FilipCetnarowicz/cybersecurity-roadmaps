# AdminPath · Roadmapa administratora IT

[Otwórz mapę](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/) · [Cloudflare](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#cloudflare) · [Lokalne CA (PKI)](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#pki) · [Biuro i współpraca](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#biuro) · [Szkolenia pracowników](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#pracownicy) · [Lista zbiorcza](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#lista) · [Poświadczenia online](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#certyfikaty) · [Mój plan](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#plan)

Polskojęzyczna mapa dla osoby, która samodzielnie odpowiada za IT w firmie liczącej około 50 osób. Zawiera 97 kart narzędzi i usług, zadania do portfolio oraz 25 ścieżek potwierdzania umiejętności online. Dane sprawdzano od 30 grudnia 2026 do 1 stycznia 2027 r.

## Jak korzystać

1. Otwórz **Plan na 12 tygodni**, by poznać proponowaną kolejność i dodać osiem narzędzi startowych.
2. Wybierz kategorię albo użyj klawisza `/` i wpisz nazwę programu, skrót lub kod egzaminu. Kliknięcie karty rozwija opis. Klawisz Esc zamyka okno lub zwija opis.
3. Wybierz **Lista zbiorcza** i **Wszystkie**, aby zobaczyć narzędzia ze wszystkich kategorii w jednej kolejności. Kliknij **Gwiazdki GitHub**, **Popularność**, **Uznanie w produkcji**, **Wartość w CV** lub **Nazwa**. Ponowne kliknięcie zmienia kierunek. Na telefonie służą do tego pole wyboru i przycisk ze strzałką. Wyszukiwanie i filtry zawężają listę. Widok **Mapa** zachowuje podział na grupy i osobne sortowanie w każdej z nich.
4. Użyj zakładki, aby zapisać narzędzie. Wykonaj zadanie, zachowaj zanonimizowany dowód i oznacz pozycję jako ukończoną. Możesz pobrać plan w formacie Markdown.

Plan i preferencje, w tym kolejność listy, są zapisywane lokalnie w przeglądarce. Nie synchronizują się między urządzeniami. Mapa nie wysyła ich do serwera. Przycisk **Kopiuj link** udostępnia adres karty, bez postępów użytkownika.

## [Cloudflare w małej firmie](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#cloudflare)

Wybierz **Cloudflare** w menu kategorii. Zobaczysz 15 usług, kalkulator dla Zero Trust i R2 oraz wskazówki do pracy z klientem. Są to usługi chmurowe poza OSS. Pomarańczowa etykieta pokazuje przykładowy limit lub koszt. Po rozwinięciu karty zobaczysz warunki, dokumentację i zadanie do portfolio. Oceny dotyczą funkcji danej usługi w jej kategorii. Ta sama usługa może pomóc w dwóch scenariuszach i jest liczona tylko raz.

| Scenariusz | Od czego zacząć |
| --- | --- |
| [Strona WWW](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#cloudflare/www) | Sprawdź DNS i DNSSEC, ochronę DDoS, CDN i TLS. Dobierz WAF oraz Turnstile do formularzy. Web Analytics mierzy wydajność u odbiorców. Dla nowych stron Cloudflare zaleca Workers, dla istniejących wdrożeń dostępny jest Pages. |
| [Praca zdalna](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#cloudflare/dostep) | Do portalu WWW połącz Tunnel z Access. Mesh pozwala komunikować się urządzeniom w obu kierunkach. Gateway filtruje ruch, DEX mierzy dostępność z laptopów pracowników. |
| [Poczta i SaaS](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#cloudflare/poczta) | Sprawdź rekordy pocztowe domeny. Email Routing przekazuje pocztę do istniejących skrzynek i wymaga własnych MX. CASB pokazuje zbiorcze wyniki przeglądu ustawień SaaS. |
| [Kopie i automatyzacja](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#cloudflare/kopie) | W R2 Standard przechowuj dodatkową zaszyfrowaną kopię. Workers może przekazać status wykonania zadania do systemu zgłoszeń. |

**Przykłady z kalkulatora** dotyczą nowych subskrypcji od 1.01.2027, przed podatkami. Wpisz liczbę zajętych miejsc, średnią z dziennych szczytów zajętości R2 w GB oraz miesięczne liczby operacji obu klas. Kalkulator działa lokalnie. Podane wartości służą wyłącznie symulacji i nie zmieniają planu Cloudflare.

- [Zero Trust Free](https://www.cloudflare.com/plans/zero-trust-services/) ma 50 miejsc. Tę samą tożsamość w Access i Gateway [liczysz raz](https://developers.cloudflare.com/cloudflare-one/team-and-resources/users/seat-management/). Po zajęciu ostatniego miejsca kolejna osoba nie zaloguje się. Przy zakupie 51 miejsc w Pay-as-you-go koszt wyniesie 51 × 7 USD, czyli 357 USD miesięcznie.
- [R2 Standard](https://developers.cloudflare.com/r2/pricing/) ma miesięczną pulę 10 GB-mies., 1 mln operacji A i 10 mln B. Przy 100 GB przez cały miesiąc i operacjach w puli szacunkowy koszt to 1,67 USD. Operacje ponad limit są rozliczane za każdy rozpoczęty milion. R2 wymaga aktywacji i nalicza opłaty za nadwyżki. Darmowa pula nie dotyczy klasy Infrequent Access.

**Obsługa klientów.** W modelu samoobsługowym klient zakłada konto i [przyznaje administratorowi odpowiednie role](https://developers.cloudflare.com/fundamentals/manage-members/manage/). [Regulamin Cloudflare, § 2.2.1](https://www.cloudflare.com/terms/) wymaga wyraźnej pisemnej zgody na rejestrację w imieniu osób trzecich lub odsprzedaż dostępu. Sprawdź też ograniczenia dotyczące przetwarzania danych kart kredytowych na witrynach korzystających z bezpłatnych usług i [warunki przetwarzania danych](https://www.cloudflare.com/cloudflare-customer-dpa/).

**Potwierdzenie umiejętności.** Dla tych usług nie potwierdzono ogólnodostępnego poświadczenia online. Wykorzystaj [materiały do nauki Cloudflare](https://developers.cloudflare.com/learning-paths/) i przygotuj zanonimizowane wyniki ćwiczeń. W CV opisz je w sekcji projektów.

## [Lokalne CA (PKI)](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#pki)

Własny urząd certyfikacji (CA) pozwala firmie wystawiać certyfikaty TLS na potrzeby usług wewnętrznych. Urządzeniom pracowników trzeba bezpiecznie przekazać publiczny certyfikat główny firmy. Przeglądarki na obcych urządzeniach domyślnie mu nie ufają. Obie karty znajdziesz w kategorii **Tożsamość i dostęp (IAM)** zgodnie z [taksonomią ECSO, slajd 10](https://thecyberhive.eu/sites/default/files/ecso-the-cyberhive-a-new-taxonomy.pdf#page=10).

- **[step-ca](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/step-ca)** to pierwszy wybór do HTTPS w intranecie. Klient ACME może automatycznie odnawiać certyfikaty usług. Zaplanuj [ochronę klucza głównego offline](https://smallstep.com/docs/step-ca/certificate-authority-server-production/) oraz czas ważności certyfikatów. Przy [domyślnym unieważnianiu](https://smallstep.com/docs/step-ca/revocation/) klient nadal może zaakceptować wydany certyfikat aż do jego wygaśnięcia.
- **[FreeIPA](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/freeipa)** sprawdzi się, gdy firma już korzysta z domeny Linux z wbudowanym urzędem Dogtag. Przećwicz [obsługę certyfikatów przez certmonger](https://freeipa.readthedocs.io/en/latest/workshop/6-cert-management.html). Zarządzanie wbudowanym CA w Red Hat IdM jest jednym z celów pokrewnego egzaminu [EX362](https://www.redhat.com/en/services/training/ex362-red-hat-certified-specialist-identity-management-exam).

Rozwiń **Trzy próby przed wdrożeniem produkcyjnym**. Udokumentuj, które urządzenia ufają usłudze, czy serwer po odnowieniu przedstawia nowy certyfikat i ile trwa odtworzenie testowego CA z kopii. W portfolio umieść zanonimizowane wyniki. Zachowaj klucze prywatne i kopie zapasowe poza materiałami do udostępnienia.

## [Biuro i współpraca](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#biuro)

W lewym menu wybierz **Biuro i współpraca**, aby zobaczyć wszystkie 22 karty biurowe, lub wybierz jedną z sześciu grup. Na telefonie otwórz **Kategorie**. Strzałka obok nagłówka zwija i rozwija grupy.

| Zastosowanie | Co można udostępnić pracownikom |
| --- | --- |
| [Poczta i kalendarz](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#biuro/poczta) | Thunderbird i Roundcube do istniejących skrzynek. Własny serwer z mailcow lub Postfix i Dovecot. Dodatkowo przekierowania przez Cloudflare Email Routing |
| [Pakiety biurowe](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#biuro/aplikacje) | LibreOffice i ONLYOFFICE Desktop Editors na komputerze, CryptPad do wspólnej edycji w przeglądarce |
| [Pliki i storage](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#biuro/pliki) | Nextcloud do udostępniania, openmediavault jako dysk sieciowy, Syncthing do synchronizacji i Paperless-ngx do archiwizacji skanów |
| [Czat i spotkania](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#biuro/komunikacja) | Jitsi Meet do wideokonferencji, Zulip lub Element z Synapse do rozmów zespołowych |
| [Projekty i wiedza](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#biuro/projekty) | Kanboard do zadań, OpenProject CE do harmonogramów i BookStack do procedur |
| [Narzędzia do pracy](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#biuro/narzedzia) | Microsoft PowerToys, PDF Arranger, draw.io Desktop i lokalny silnik Ollama |

**Zestaw biurowy dla 50 osób** zakłada, że firma ma już pocztę. Kliknij nazwę aplikacji, aby przejść do jej karty. Przycisk **Dodaj do planu** dopisuje brakujące narzędzia z zestawu i zachowuje wcześniejsze postępy. Koszt serwerów i utrzymania zależy od wybranej architektury. Wszystkie aplikacje z tego zestawu są bezpłatne i otwarte. Osobną usługę Cloudflare Email Routing ukrywa filtr OSS.

**Potwierdzenie umiejętności online** obejmuje dwie [ścieżki LibreOffice](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/libreoffice) i [szkolenie OpenProject](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/openproject). The Document Foundation ocenia doświadczenie we wdrożeniach lub prowadzeniu szkoleń. Uzgodnij wideorozmowę z komisją przed przystąpieniem do oceny. [Wymagania TDF](https://www.documentfoundation.org/media/tdf-certificationprerequisites-v3.pdf) podają bezpłatny udział w chwili publikacji i opisują dodatkową ścieżkę z mentoringiem. [OpenProject Certification](https://www.openproject.org/training-and-consulting/#certification) to trzygodzinne szkolenie z certyfikatem za 750 EUR od osoby.

## [Szkolenia dla pracowników](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#pracownicy)

Widok **Szkolenia pracowników** łączy dwie symulacje phishingu (OFFSEC) i platformę do nauki (TRN). Możesz go też otworzyć z kategorii **Szkolenia** lub **Testy zabezpieczeń**. Podział i oceny nawiązują do [taksonomii ECSO, slajdy 15 i 20](https://thecyberhive.eu/sites/default/files/ecso-the-cyberhive-a-new-taxonomy.pdf#page=20). Każdą kartę liczymy raz.

| Narzędzie | Kiedy warto je rozważyć | Co sprawdzić |
| --- | --- | --- |
| [OpenAEV CE](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/openaev) | Wspólne ćwiczenie dla pracowników, IT i kierownictwa | Kto podejmie decyzję po otrzymaniu zgłoszenia i kto zastąpi administratora |
| [Gophish](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/gophish) | Szkoleniowa symulacja phishingu przez e-mail | Stan utrzymania i dostępność poprawek. [Ostatnie wydanie](https://github.com/gophish/gophish/releases) pochodzi z 2022 r. |
| [Moodle + H5P](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/moodle) | Interaktywna lekcja po ćwiczeniu i szkolenie nowych pracowników | Czy pracownik umie wybrać bezpieczną reakcję i wie, gdzie zgłosić problem |

Wybierz jedno narzędzie do symulacji. Lekcję w Moodle możesz przygotować oddzielnie. Uzgodnij zakres ćwiczenia i zasady ochrony danych z firmą. Oceniaj zbiorcze wyniki, bez haseł i rankingów osób. Administrator może zdobyć bezpłatną odznakę online [Moodle Admin Basics](https://moodle.academy/course/search.php?search=Moodle%20Admin%20Basics).

## [PingCastle Community](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/pingcastle)

W grupie **Tożsamość i dostęp** znajdziesz kartę PingCastle z przykładem planu poprawy bezpieczeństwa Active Directory. Bezpłatna edycja służy do przeglądu własnych systemów. [Netwrix wymaga płatnej licencji do audytu innej organizacji](https://www.pingcastle.com/editions/). Ograniczenie widać też w pobranym planie.

## Wcześniejsze rozszerzenia katalogu

Kolejność poniżej odpowiada liczbie gwiazdek w dniu dodania kart. Aktualne wyniki sprawdzisz na [liście zbiorczej](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#lista). W każdej karcie znajdziesz zadanie do portfolio i wskazówki, jak udokumentować umiejętności.

| Narzędzie | Kategoria | Co można pokazać klientowi |
| --- | --- | --- |
| [Ollama](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/ollama) | Narzędzia do pracy | Porównanie streszczenia z oryginalnym protokołem spotkania |
| [scrcpy](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/scrcpy) | Obsługa IT | Procedura pomocy użytkownikowi telefonu z Androidem |
| [Microsoft PowerToys](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/powertoys) | Narzędzia do pracy | Profile stanowisk i kontrola dostępnych modułów |
| [RustDesk](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/rustdesk) | Obsługa IT | Obsługa zgłoszeń przez własny serwer OSS |
| [Uptime Kuma](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/uptime-kuma) | Monitoring | Czas wykrycia przerwy w działaniu firmowego portalu |
| [Syncthing](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/syncthing) | Pliki i storage | Rozwiązanie konfliktu wersji dokumentu z dwóch oddziałów |
| [Vaultwarden](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/vaultwarden) | Tożsamość i dostęp | Odtworzenie sejfu haseł i przegląd dostępu zespołu |
| [BorgBackup](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/borgbackup) | Kopie zapasowe | Protokół odtworzenia danych na innym serwerze |
| [Atomic Red Team](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/atomic-red-team) | Testy zabezpieczeń | Ocena skuteczności detekcji na podstawie raportu |
| [Purple Knight](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/purple-knight) | Tożsamość i dostęp | Plan realizacji zaleceń dla Active Directory |

## Odświeżanie gwiazdek GitHuba

W widoku listy kliknij **Odśwież gwiazdki**. Przeglądarka pobierze stan wszystkich 81 wskazanych repozytoriów, także gdy lista jest przefiltrowana. Przy każdej pozycji widać liczbę gwiazdek, a po rozwinięciu karty także odnośnik do źródła i datę odczytu. Nowe wartości zapisują się w tej przeglądarce. Odświeżenie nie zmienia ocen w skali 1–10.

- Bez internetu możesz korzystać z ostatnio pobranych wartości lub danych dołączonych do strony. Zwykłe otwarcie strony nie wysyła zapytań do API GitHuba.
- Przycisk korzysta z [wyszukiwania repozytoriów w publicznym API GitHuba](https://docs.github.com/en/rest/search/search#search-repositories) bez logowania. Pełny odczyt zwykle wymaga 9 zapytań. Brakujące pozycje przeglądarka sprawdza pojedynczo. GitHub stosuje [limity zapytań](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), więc ponowne odświeżenie może wymagać odczekania. Przy przerwanej aktualizacji zachowujemy poprzednie wartości dla brakujących odczytów. Następna próba zaczyna się od najstarszych danych.
- Dla każdego narzędzia z licznikiem wskazujemy jedno repozytorium. Dla Linuksa liczymy gwiazdki jądra, dla Proxmox VE kopii kodu panelu i API, dla Tailscale + Headscale serwera Headscale, a dla Postfix + Dovecot projektu Dovecot. Kopie kodu mogą mieć niewiele gwiazdek mimo popularności oprogramowania. Dla Cloudflare Tunnel liczymy wyłącznie gwiazdki otwartego klienta [cloudflared](https://github.com/cloudflare/cloudflared). Pozostałe usługi Cloudflare, Purple Knight i Veeam nie mają tu porównywalnych repozytoriów. Przy sortowaniu według gwiazdek brak danych oznaczamy kreską i umieszczamy na końcu w obu kierunkach.

## [Mapa nauki Zabbix Certified Specialist 8.0](https://filipcetnarowicz.github.io/cybersecurity-roadmaps/zabbix/zabbix-roadmapa.html)

Otwórz **Mapę nauki Zabbix ZCS** z karty Zabbixa lub z katalogu certyfikatów. Ścieżka obejmuje 10 etapów i 48 tematów, w tym 10 laboratoriów. Każdy temat ma zadanie, kryterium ukończenia i odnośnik do źródła. Program oparto na [kursie ZCS](https://www.zabbix.com/training_specialist#program). Autorski test z 10 pytaniami służy powtórce przed oficjalnym egzaminem.

- Zaznacz kwadrat przy temacie, aby go ukończyć. Kliknij nazwę, żeby wybrać **W trakcie** lub zapisać notatkę. **Kontynuuj** otwiera pierwszy rozpoczęty temat, a następnie pierwszy pozostały.
- Postęp, notatki i odpowiedzi zapisują się lokalnie w przeglądarce, niezależnie od ogólnego planu. W menu **Zapis postępu** pobierz kopię `zabbix-stan.json`. Na innym urządzeniu wybierz **Wczytaj plik postępu**. Wczytanie po potwierdzeniu zastępuje obecny stan.
- Do pracy lokalnej zapisz [zabbix-roadmapa.html](zabbix/zabbix-roadmapa.html) oraz swój plik stanu w jednym folderze `zabbix`. W przeglądarce z obsługą bezpośredniego zapisu możesz połączyć plik na czas sesji. Po odświeżeniu połącz go ponownie. [zabbix-stan.json](zabbix/zabbix-stan.json) w publicznym repozytorium jest pustym wzorem. Nie publikuj własnego pliku z notatkami.

## Co oznaczają dane

**Podział.** Źródłem jest prezentacja [ECSO / The Cyberhive Europe, A new Taxonomy for Cybersecurity solutions](https://thecyberhive.eu/sites/default/files/ecso-the-cyberhive-a-new-taxonomy.pdf#page=8), slajdy 7–20. Uwzględniono wszystkie 12 kategorii. Zgodnie z [zasadą ze slajdu 7](https://thecyberhive.eu/sites/default/files/ecso-the-cyberhive-a-new-taxonomy.pdf#page=7) poza ECSO pozostają **Fundamenty IT**, **Obsługa IT** i sześć grup obszaru **Biuro i współpraca**. Do biura przeniesiono Nextcloud, Syncthing, Postfix z Dovecotem, PowerToys i Ollamę. Ich identyfikatory i zapisane postępy pozostały bez zmian. Rspamd nadal służy wykrywaniu zagrożeń w poczcie, a RustDesk i scrcpy pomocy technicznej. Kolejność nauki, przypisania i oceny są autorskie. Główną funkcję narzędzia oceniamy w realiach małej firmy. Przykładowo Wazuh jest pokazany jako XDR w DnR, a pełni też funkcję SIEM z MON.

**Oceny 1–10.** Popularność odnosi się do rozpoznawalności i ekosystemu w grupie. Uznanie w produkcji uwzględnia dojrzałość, wsparcie i eksploatację. Wartość w CV dotyczy przydatności kompetencji dla jedynego administratora. To jakościowe wskazówki do porównań zbliżonych zastosowań, bez statystyki udziałów rynkowych lub badania ofert pracy. Lista zbiorcza sortuje według jednego kryterium naraz. Oceny zachowują kontekst kategorii. Gwiazdki pokazują zainteresowanie konkretnym repozytorium, a liczbę wdrożeń trudno z nich wywnioskować.

**Poświadczenia.** Katalog rozdziela 15 ścieżek certyfikacji, w tym dwie z oceną doświadczenia przez komisję, 4 kursy z zaświadczeniem i 6 bezpłatnych odznak. Oznaczenie „pokrewne” wskazuje inną edycję, środowisko lub szerszy zakres tematyczny niż konkretne narzędzie. Dla produktów bez potwierdzonego poświadczenia online przewidziano portfolio. Zawsze sprawdź warunki na stronie organizatora, w tym dostępność terminu zdalnego w Twoim kraju, język, wymagania sprzętowe, podatki i koszty obowiązkowych szkoleń.

**Koszty i licencje.** Filtr **Tylko bezpłatne oprogramowanie OSS** obejmuje 79 otwartych pozycji. Ukrywa usługi Cloudflare, Purple Knight, Veeam oraz PingCastle Community. Licencja PingCastle Community ogranicza wykorzystanie komercyjne. [Purple Knight Community](https://www.semperis.com/purple-knight/faq/) jest bezpłatny, ma zamknięty kod i oznaczenie **0 zł · poza OSS**. Przed pracą na rzecz klienta sprawdź warunki licencji Semperis dla konsultantów. Veeam w kategorii REC wymaga zakupu. Usługi Cloudflare mają bezpłatny zakres i podane na kartach warunki dopłat. W przypadku Ollama ocena dotyczy lokalnego silnika. Modele mają własne licencje. Koszt egzaminu i szkoleń jest odrębny. Dla Tailscale uwzględniono otwarty klient linuksowy z niezależnym serwerem Headscale. Netgate egzaminuje z pfSense Plus, a proponowane wdrożenie obejmuje wyłącznie CE. Przed ofertą dla klienta uwzględnij koszty utrzymania, zasady dystrybucji oraz licencje poszczególnych składników i rozszerzeń.

## Uruchomienie i aktualizacje

Gotowy [index.html](index.html) zawiera skrypty, czcionki, style i ikony. Można go pobrać i otworzyć offline w przeglądarce z włączonym JavaScriptem. Odnośniki do źródeł i odświeżanie gwiazdek wymagają połączenia z internetem. Źródła są w gałęzi `main`. GitHub Pages publikuje zawartość katalogu głównego gałęzi `gh-pages`.

- [src/data.js](src/data.js) zawiera grupy, opisy, metryki, wersje licencji i odnośniki do projektów.
- [src/cloudflare.js](src/cloudflare.js) zawiera usługi Cloudflare, scenariusze i kalkulator. Przy zmianie cen zaktualizuj stawki, teksty w przewodniku, przykłady i testy.
- [src/github.js](src/github.js) pobiera i zapisuje lokalnie liczby gwiazdek. W [src/data.js](src/data.js) podano wartości początkowe, z wyjątkiem klienta cloudflared w pliku z usługami Cloudflare.
- [src/credentials.js](src/credentials.js) zawiera poświadczenia, ceny i odnośniki organizatorów.
- [src/app.js](src/app.js) obsługuje interakcje i datę przeglądu danych. Szablon, ilustracja i style znajdują się w [src](src/).
- [build.mjs](build.mjs) sprawdza poprawność danych i składa obie strony. Wymaga Node.js 20+ i nie pobiera zależności.

Źródła osobnej mapy są w [zabbix](zabbix/). Treść etapów i testu zawiera [zabbix-dane.js](zabbix/zabbix-dane.js). Zachowaj identyfikatory tematów przy aktualizacjach, bo korzystają z nich zapisane stany.

Po zmianie źródeł wykonaj poniższe polecenia w katalogu repozytorium i dołącz zmienione pliki HTML do aktualizacji.

```sh
node --check src/app.js
node --check src/cloudflare.js
node --check src/github.js
node --test
node --check zabbix/zabbix-aplikacja.js
node build.mjs
python3 -m http.server 3000 --bind 127.0.0.1
```

Otwórz [stronę lokalną](http://127.0.0.1:3000/). Przed publikacją sprawdź sortowanie i odświeżanie na [liście zbiorczej](http://127.0.0.1:3000/#lista), wyszukiwanie, filtry, zapis i pobranie planu, widok mobilny oraz link do [przykładowej karty](http://127.0.0.1:3000/#karta/proxmox).

Sprawdź też [widok biurowy](http://127.0.0.1:3000/#biuro), jego sześć grup i dodawanie zestawu do istniejącego planu.

Po zatwierdzeniu zmian w `main` opublikuj sprawdzoną wersję z lokalnej gałęzi `main` poleceniem `git push origin main main:gh-pages`.

## Źródła i licencje

Warunki egzaminów i ceny pochodzą ze stron organizatorów dostępnych na kartach. Informacje techniczne, wersje i licencje można sprawdzić w odnośnikach do poszczególnych projektów. Znaki oraz nazwy produktów służą identyfikacji i należą do ich właścicieli. Projekt jest niezależny.

- [Inter](https://github.com/rsms/inter) z Fontsource Variable 5.2.8, [SIL OFL 1.1](licenses/Inter.txt).
- [Lucide](https://lucide.dev/) 0.545.0, [ISC i MIT](licenses/Lucide.txt). Wybrane symbole złożono w jeden plik SVG.
- [Dashboard Icons](https://github.com/homarr-labs/dashboard-icons), [Apache 2.0](licenses/Dashboard-Icons.txt). Ikony produktów podlegają również zasadom odpowiednich projektów.
- Pozostałe oznaczenia pochodzą z profili GitHub projektów intuitem, Samba, Shuffle, Coraza, OWASP ModSecurity, OpenTelemetry, OCSInventory-NG, DefectDojo, Sleuth Kit, OpenAEV, Juice Shop, WebGoat oraz CTFd. Użyto też ikon ze stron [Suricata](https://suricata.io/) i [Threat Dragon](https://www.threatdragon.com/) oraz logo [ClamAV](https://github.com/Cisco-Talos/clamav).
- Ikony Moodle, step-ca i [Cloudflare](https://github.com/homarr-labs/dashboard-icons/blob/main/svg/cloudflare.svg) pochodzą z Dashboard Icons. Inne oznaczenia pobrano ze stron [Gophish](https://getgophish.com/img/logo.min.svg), [PingCastle](https://www.pingcastle.com/assets/img/favicon.svg), [Atomic Red Team](https://www.atomicredteam.io/), [Purple Knight](https://www.semperis.com/purple-knight/) i [Microsoft PowerToys](https://github.com/microsoft/PowerToys/blob/main/src/settings-ui/Settings.UI/Assets/Settings/logo.png).
- Ikony biurowe pochodzą z Dashboard Icons i Lucide. [Ikona PDF Arranger](https://github.com/pdfarranger/pdfarranger/blob/main/data/icons/hicolor/scalable/apps/com.github.jeromerobert.pdfarranger.svg) pochodzi z projektu PDF Arranger i jest dołączona w oryginalnej postaci na [licencji GPL-3.0](licenses/PDF-Arranger.txt).
