// Własny układ nauki według programu ZCS. Identyfikatory są kluczami w zapisie postępów.
const syllabus = 'https://www.zabbix.com/training_specialist';
const exams = 'https://www.zabbix.com/exams';
const manual = 'https://www.zabbix.com/documentation/8.0/en/manual/';
const stages = [];
function stage(id, title, icon, goal, day) {
  stages.push({ id, title, icon, goal, day, topics: [] });
}
function topic(id, title, path, description, task, criterion, lab = false) {
  const stage = stages.at(-1);
  stage.topics.push({
    id,
    title,
    url: path.startsWith('https://') ? path : manual + path,
    description,
    task,
    criterion,
    lab,
    stage: stage.id,
  });
}
stage(
  'start',
  'Podstawy Zabbixa',
  'server',
  'Uruchom testowy monitoring i prześledź drogę pojedynczej wartości od urządzenia po ekran operatora.',
  1,
);
topic(
  'architektura',
  'Architektura systemu',
  'concepts',
  'Zabbix Server koordynuje zbieranie danych i wykrywa problemy. Baza przechowuje konfigurację oraz pomiary, a panel WWW pozwala nimi zarządzać.',
  'Narysuj środowisko małej firmy. Zaznacz serwer, bazę danych, interfejs WWW i dwie monitorowane maszyny. Pokaż, gdzie informacja staje się alarmem.',
  'Potrafisz wyjaśnić, co podczas awarii samego panelu WWW nadal może działać i gdzie sprawdzisz aktualność pomiarów.',
);
topic(
  'komponenty',
  'Agent, serwer i proxy',
  'concepts/proxy',
  'Agent odczytuje dane z hosta. Proxy może zbierać i buforować pomiary dla odległego oddziału. Za ocenę wyzwalaczy odpowiada serwer.',
  'Rozważ biuro i magazyn połączone niestabilnym łączem. Porównaj bezpośrednią komunikację z serwerem i użycie lokalnego proxy.',
  'Wskazujesz, które dane mogą dotrzeć po przywróceniu łącza, od czego zależy czas buforowania i dlaczego centrala może zobaczyć problem z opóźnieniem.',
);
topic(
  'panel',
  'Interfejs i nawigacja',
  'web_interface',
  'Rozróżnij widok bieżących problemów, ostatnich pomiarów i formularze konfiguracji. Nazwy sekcji zależą od języka interfejsu.',
  'Odszukaj Monitoring → Problems, Monitoring → Latest data i Data collection → Hosts. Ustaw filtr grupy oraz zakres czasu, po czym je wyczyść.',
  'Umiesz znaleźć ostatni odczyt, jego czas i definicję monitorowanego elementu bez zmiany konfiguracji.',
);
topic(
  'laboratorium',
  'Pierwsze laboratorium',
  'https://www.zabbix.com/download',
  'Do ćwiczeń przygotuj oddzielną instancję Zabbixa 8.0 LTS oraz jedną testową maszynę z Linuksem. Wystarczą maszyny wirtualne w sieci prywatnej.',
  'W oficjalnym selektorze wybierz wersję 8.0 oraz swój system i bazę. Postępuj według wygenerowanej instrukcji. Zmień początkowe hasło, ogranicz dostęp do panelu i sprawdź czas na obu maszynach.',
  'Logujesz się własnym kontem, serwer pracuje, a w Latest data widać aktualne dane samego Zabbixa. Zapisz wersję i prosty schemat laboratorium.',
  true,
);

stage(
  'metryki',
  'Hosty i metryki',
  'database',
  'Dodaj pierwszy serwer i zacznij zbierać wartości, które można jednoznacznie odczytać i porównać.',
  1,
);
topic(
  'hosty',
  'Hosty i grupy',
  'config/hosts/host',
  'Host reprezentuje monitorowany obiekt. Grupy pomagają go porządkować i określać dostęp. Nazwa techniczna może być inna niż nazwa wyświetlana.',
  'Utwórz grupę LAB/Serwery oraz host lab-linux. Ustaw interfejs agenta zgodny z adresem maszyny testowej. Sprawdź, czy host jest włączony.',
  'Odnajdujesz host po grupie, rozróżniasz jego nazwę techniczną, etykietę i adres interfejsu.',
);
topic(
  'elementy',
  'Elementy danych (items)',
  'config/items/item',
  'Element definiuje sposób pozyskania jednej wartości. Typ odpowiada metodzie pobierania, klucz identyfikuje pomiar na hoście, a typ informacji określa zapis.',
  'Na hoście testowym przygotuj pomiar czasu działania systemu z kluczem system.uptime. Ustaw typ danych numeryczny bez znaku i jednostkę uptime. Jeśli klucz pochodzi z szablonu, sprawdź go tam.',
  'Potrafisz przewidzieć zwracaną wartość i wskazać, dlaczego na jednym hoście nie można utworzyć drugiego elementu o identycznym kluczu.',
);
topic(
  'historia',
  'Historia i trendy',
  'config/items/history_and_trends',
  'Historia przechowuje poszczególne wartości. Trendy zawierają godzinne agregaty liczbowe, w tym minimum, maksimum, średnią i liczbę próbek.',
  'Zaplanuj retencję dla temperatury w serwerowni i tekstowego dziennika. Uzasadnij okres potrzebny do diagnozy awarii i do analizy rocznej.',
  'Wyjaśniasz, dlaczego z trendów nie odtworzysz pojedynczego pomiaru o 10.37 ani treści wpisu dziennika.',
);
topic(
  'interwaly',
  'Interwały i harmonogramy',
  'config/items/item/custom_intervals',
  'Interwał decyduje o częstości zbierania danych. Elastyczne interwały zmieniają częstotliwość w danym okresie, a harmonogram wskazuje konkretne momenty.',
  'Porównaj próbkowanie co 30 sekund i co 5 minut dla 50 komputerów. Zaproponuj częstsze odczyty w godzinach pracy.',
  'Dla jednej metryki na host wyliczasz odpowiednio 100 i 10 próbek na minutę oraz wskazujesz wpływ na czas wykrywania problemu.',
);
topic(
  'mapy-wartosci',
  'Jednostki i mapy wartości',
  'config/items/mapping',
  'Jednostki i odwzorowania wartości pomagają odczytać wyniki. Mapa może wyświetlać opis zamiast surowego kodu liczbowego.',
  'Dla przykładowego stanu usługi zaprojektuj mapę 0 → Niedostępna i 1 → Dostępna. Dla rozmiaru pamięci dobierz jednostkę B.',
  'Potrafisz wskazać, jaka wartość liczbowa trafia do wyrażenia wyzwalacza mimo opisowej etykiety w panelu.',
);
topic(
  'karta-hosta',
  'Karta serwera',
  'installation/guides/basic_config/item',
  'Zbierz konfigurację i oczekiwane wyniki w krótkiej karcie serwera. Przyda się osobie zastępującej administratora.',
  'Dla lab-linux przygotuj tabelę trzech pomiarów, np. czasu działania, wolnej pamięci i wykorzystania dysku. Wpisz źródło, jednostkę, interwał oraz długość historii.',
  'Każdy pomiar ma uzasadnienie biznesowe i sposób weryfikacji. Po uruchomieniu agenta w kolejnym etapie porównasz tabelę z wynikami.',
  true,
);

stage(
  'pomiary',
  'Zbieranie danych',
  'network',
  'Sprawdź działanie hosta i usługi z dwóch perspektyw. Ustal, kto nawiązuje połączenie.',
  2,
);
topic(
  'bez-agenta',
  'ICMP i porty TCP',
  'config/items/itemtypes/simple_checks',
  'Proste kontrole wykonuje serwer lub proxy. Odpowiedź na ping mówi o osiągalności adresu. Dostępność usługi sprawdzasz osobno.',
  'Na własnej maszynie laboratoryjnej skonfiguruj icmpping oraz net.tcp.service[tcp,,443] dla działającej usługi HTTPS. Dla ICMP sprawdź dostępność fping na serwerze lub proxy.',
  'Umiesz wyjaśnić sytuację, w której ICMP nie odpowiada, a serwis nadal obsługuje połączenia. Wiesz też, że sam port nie potwierdza poprawności treści strony.',
);
topic(
  'pasywny',
  'Agent pasywny',
  'concepts/agent/active_passive_protocol',
  'W trybie pasywnym serwer lub proxy prosi agenta o wartość. Standardowy port nasłuchu agenta to TCP 10050.',
  'Zainstaluj Zabbix Agent 2 na lab-linux. Ogranicz dozwolone źródła w parametrze Server do właściwego serwera lub proxy i włącz pomiar system.uptime.',
  'W Latest data widzisz kolejne odczyty. Umiesz wskazać adres inicjatora i odbiorcy połączenia oraz miejsce kontroli uprawnień.',
);
topic(
  'aktywny',
  'Agent aktywny',
  'concepts/agent2/agent2_params',
  'W trybie aktywnym agent pobiera listę kontroli i odsyła wyniki. Zwykle łączy się z serwerem lub proxy na TCP 10051.',
  'Sprawdź ServerActive i dopasuj Hostname do technicznej nazwy hosta. Dodaj osobny element aktywny, np. system.hostname. W razie problemu porównaj nazwy i dziennik agenta.',
  'Dostajesz wartość aktywnego elementu. Potrafisz odróżnić rolę ServerActive od Server i dobrać tryb dla hosta za NAT.',
);
topic(
  'lab-agent',
  'Monitoring Linuksa',
  'installation/guides/monitor_linux',
  'Dokończ kartę lab-linux. Porównanie pomiarów systemowych z panelem jest pierwszym testem jakości monitoringu.',
  'Zbierz trzy zaplanowane odczyty i porównaj je z wartościami na serwerze. W laboratorium zatrzymaj na chwilę tylko agenta. Obserwuj czas ostatniej próbki i wynik kontroli ICMP, po czym uruchom agenta ponownie.',
  'Potrafisz odróżnić niedostępność agenta od niedostępności hosta. Dołącz do notatki czas wykrycia i powrotu pomiarów.',
  true,
);

stage(
  'problemy',
  'Wykrywanie problemów',
  'activity',
  'Zamień serię wartości w jedno użyteczne zgłoszenie i ogranicz liczbę fałszywych alarmów.',
  2,
);
topic(
  'wyzwalacze',
  'Wyzwalacze (triggers)',
  'config/triggers/trigger',
  'Wyzwalacz oblicza wartość logiczną wyrażenia. Stan PROBLEM może wygenerować zdarzenie, na które zareaguje oddzielnie skonfigurowana akcja.',
  'Utwórz wyzwalacz dla kontrolnej usługi TCP. Skorzystaj z konstruktora i sprawdź, czy ostatnia wartość wynosi 0. Nazwij alarm tak, by wskazywał usługę i host.',
  'Umiesz przejść od błędu usługi przez wartość elementu i stan wyzwalacza do zdarzenia w Problems.',
);
topic(
  'funkcje',
  'Funkcje i okna czasu',
  'config/triggers/expression/history',
  'last() zwraca ostatnią próbkę, min() i max() wartości skrajne, a avg() średnią. Okno czasu i liczba ostatnich próbek opisują różne zakresy.',
  'Dla serii wartości 1, 0, 0 porównaj last(), max() i min() z trzech próbek. Zastanów się, jak potwierdzić niedostępność przez trzy kolejne pomiary binarne.',
  'Wyjaśniasz, kiedy max(...,#3)=0 ma sens, jak wpłynie na to zbyt mało próbek i dlaczego brak danych trzeba ocenić osobno.',
);
topic(
  'powrot',
  'Powrót do normy',
  'config/triggers/expression',
  'Histereza rozdziela próg wykrycia od progu powrotu. Dodatkowe wyrażenie odzyskiwania jest sprawdzane, gdy wyrażenie problemu jest już fałszywe.',
  'Dla wykorzystania dysku ustaw problem powyżej 90% i powrót poniżej 85%. Rozpisz kolejne stany dla 88%, 92%, 89%, 84%.',
  'Otrzymujesz kolejno OK, PROBLEM, PROBLEM, OK i potrafisz wyjaśnić, dlaczego stan przy 89% zależy od poprzedniego wyniku.',
);
topic(
  'priorytety',
  'Priorytety i tagi',
  'events/tagging',
  'Poziom ważności określa wpływ problemu. Tagi opisują kontekst zdarzenia i pozwalają filtrować je w widokach i akcjach.',
  'Zaprojektuj priorytety dla awarii drukarki i systemu zamówień. Dodaj tagi service i team, po czym ustaw filtr problemów dla wybranej usługi.',
  'Zespół może rozpoznać właściciela zdarzenia. Wiesz, dlaczego dwa podobne błędy techniczne mogą mieć różną ważność.',
);
topic(
  'zaleznosci',
  'Zależności alarmów',
  'config/triggers/best_practices/dependencies',
  'Gdy wyzwalacz nadrzędny jest w stanie PROBLEM, zależny wyzwalacz może nie zmienić stanu. Kolejność wykrycia ma znaczenie.',
  'Narysuj zależność między alarmem niedostępności bramy oddziału i alarmami jego urządzeń. Rozważ też przypadek, w którym urządzenie zepsuło się wcześniej.',
  'Potrafisz uzasadnić kierunek zależności, wskazać ryzyko ukrycia niezależnej awarii i wyjaśnić wpływ opóźnienia pomiarów.',
);
topic(
  'lab-awaria',
  'Symulacja awarii',
  'config/triggers/trigger_examples',
  'Przeprowadź kontrolowaną próbę na testowej usłudze, z dala od infrastruktury firmowej.',
  'Włącz wykrywanie awarii po kilku nieudanych próbach. Zatrzymaj usługę na jedną próbkę, przywróć ją, a po ustabilizowaniu wykonaj dłuższą przerwę. Zapisz czasy początku, wykrycia i ustąpienia.',
  'Krótka przerwa nie generuje zbędnego zgłoszenia. Dłuższa powoduje jeden problem z udokumentowanym powrotem do OK.',
  true,
);

stage(
  'standard',
  'Szablony i odkrywanie',
  'layers',
  'Przygotuj konfigurację, którą bezpiecznie zastosujesz do kolejnych serwerów.',
  2,
);
topic(
  'szablony',
  'Szablony i dziedziczenie',
  'config/templates/linking',
  'Szablon przenosi elementy, wyzwalacze i reguły na hosty. Odłączenie szablonu i odłączenie z usunięciem powiązanych obiektów mają różne skutki.',
  'Przejrzyj wbudowany szablon Linux. Na osobnym hoście testowym sprawdź, które elementy pochodzą z szablonu, a które są lokalne. Przed zmianami wykonaj eksport.',
  'Wskazujesz źródło definicji elementu oraz potrafisz przewidzieć skutek zmiany szablonu dla wszystkich powiązanych hostów.',
);
topic(
  'makra',
  'Makra użytkownika',
  'config/macros/user_macros',
  'Makra pozwalają używać jednej konfiguracji z różnymi progami. Wartość na hoście może zastąpić domyślną wartość z szablonu.',
  'W testowym szablonie ustaw makro {$DISK.LIMIT} na 90 i użyj go w wyzwalaczu. Na jednym hoście nadpisz wartość na 85.',
  'Potrafisz pokazać wartości skuteczne na dwóch hostach i przywrócić dziedziczenie bez modyfikowania reszty urządzeń.',
);
topic(
  'masowe',
  'Zmiany masowe',
  'config/hosts/hostupdate',
  'Masowa aktualizacja przyspiesza obsługę wielu hostów, ale źle dobrana operacja może zastąpić istniejące powiązania.',
  'Odfiltruj tylko dwa testowe hosty. Zanotuj stan początkowy i dodaj wspólny tag przy zachowaniu istniejących danych. Sprawdź wynik na obu hostach.',
  'Umiesz wskazać różnicę między dodaniem, zastąpieniem i usunięciem oraz cofnąć swoją zmianę.',
);
topic(
  'lld',
  'Odkrywanie LLD',
  'discovery/low_level_discovery',
  'Low-level discovery wykrywa zasoby jednego hosta, np. systemy plików. Prototypy definiują obiekty tworzone dla każdego odkrytego zasobu.',
  'Znajdź w szablonie regułę LLD dla systemów plików. Prześledź filtr, makro {#FSNAME} i prototyp elementu aż do pojedynczej metryki.',
  'Odróżniasz regułę wykrywania zasobów od wykrywania nowych hostów w sieci. Wiesz, co decyduje o usunięciu utraconych zasobów.',
);
topic(
  'filtry-lld',
  'Filtry i prototypy',
  'discovery/low_level_discovery/notes',
  'Filtry ograniczają obiekty powstające z reguł LLD. Bez przeglądu wyjątków łatwo wytworzyć zbędne metryki lub pominąć istotny zasób.',
  'Na kopii szablonu przetestuj wyłączenie tymczasowego systemu plików. Udokumentuj trzy ścieżki, które mają zostać, i jedną, którą filtr ma pominąć.',
  'Sprawdzasz faktyczny wynik odkrywania i uzasadniasz czas przechowania obiektów, których reguła już nie wykrywa.',
);
topic(
  'lab-szablon',
  'Własny szablon',
  'installation/guides/basic_config/template',
  'Zbuduj mały szablon bazowy dla serwerów w dwóch działach firmy.',
  'Dodaj dwa pomiary, próg z makra, alarm i opis reakcji. Podepnij szablon do testowych hostów bez kolizji kluczy. Zmień próg tylko na jednym z nich.',
  'Oba hosty zbierają dane. Pokazujesz dziedziczenie, lokalny wyjątek i plan bezpiecznego odłączenia szablonu.',
  true,
);

stage(
  'transformacje',
  'Przetwarzanie danych',
  'workflow',
  'Uzyskaj kilka użytecznych metryk z jednego odczytu i sprawdź, jak reagują na błędne dane.',
  2,
);
topic(
  'preprocessing',
  'Preprocessing',
  'config/items/preprocessing',
  'Kroki przetwarzania wstępnego wykonują się kolejno przed zapisem. Mogą wyodrębnić liczbę z odpowiedzi JSON lub przeliczyć jednostkę.',
  'W teście przetwarzania podaj {"sizeKiB":16}. Zastosuj JSONPath $.sizeKiB i mnożnik 1024. Powtórz próbę z brakującym polem.',
  'Poprawny wynik to 16 384 B. Umiesz zdecydować, kiedy odrzucić wartość, a kiedy oznaczyć błąd zamiast zapisać fałszywe zero.',
);
topic(
  'zalezne',
  'Elementy zależne',
  'config/items/itemtypes/dependent_items',
  'Pojedynczy element główny może zasilać wiele elementów zależnych. Są przetwarzane po otrzymaniu wartości nadrzędnej.',
  'Z odpowiedzi {"ok":1,"jobs":7} zaplanuj dwa elementy zależne z osobnymi ścieżkami JSONPath. Oceń, czy potrzebujesz przechowywać cały dokument.',
  'Wyjaśniasz częstotliwość aktualizacji obu metryk i wpływ braku nowych danych elementu głównego.',
);
topic(
  'obliczenia',
  'Obliczenia i agregacje',
  'config/items/itemtypes/calculated',
  'Element obliczeniowy używa wyrażenia i własnego harmonogramu. Może wyliczać procent albo agregować istniejące dane wielu hostów.',
  'Zaprojektuj obliczenie procentu wolnej przestrzeni z wolnych i wszystkich bajtów. Wskaż zachowanie przy braku danych lub zerowym mianowniku. Porównaj z agregacją wielu hostów.',
  'Dla 25 GiB ze 100 GiB otrzymujesz 25%. Wiesz, kiedy zmieni się wynik i czym ta metoda różni się od elementu zależnego.',
);
topic(
  'lab-json',
  'Dane z kopii zapasowej',
  'config/items/preprocessing/testing',
  'Załóż, że system kopii oddaje jeden dokument JSON ze stanem zadania i wiekiem ostatniego sukcesu w sekundach.',
  'Na próbkach {"success":1,"age":3600} i {"success":0,"age":93600} sprawdź wydobywanie pól, przelicz wiek na godziny i dobierz alarm dla kopii starszej niż 24 godziny. Osobno uwzględnij brak odpowiedzi.',
  'Rozróżniasz świeżą kopię, przeterminowaną kopię oraz brak telemetrii. Potrafisz przedstawić tę różnicę właścicielowi firmy.',
  true,
);

stage(
  'uslugi',
  'Monitoring usług',
  'globe',
  'Dobierz odpowiednią metodę do aplikacji WWW, sprzętu sieciowego i dzienników systemu.',
  2,
);
topic(
  'http',
  'HTTP agent i WWW',
  'config/items/itemtypes/http',
  'HTTP agent pobiera odpowiedź z adresu usługi z perspektywy serwera lub proxy. Scenariusz WWW nadaje się do sekwencji kilku kroków.',
  'Użyj własnego testowego endpointu stanu. Ustal oczekiwany kod HTTP, limit czasu, weryfikację TLS i niezbędne pole odpowiedzi. Porównaj z prostą kontrolą portu.',
  'Potrafisz rozpoznać sytuację, w której port odpowiada i kod to 200, ale stan aplikacji w treści wskazuje awarię.',
);
topic(
  'snmp',
  'Urządzenia i SNMP',
  'config/items/itemtypes/snmp',
  'SNMP pozwala pobierać wartości z urządzeń sieciowych. OID wskazuje obiekt, a indeks konkretne wystąpienie, np. port przełącznika.',
  'Dla własnego przełącznika laboratoryjnego lub symulatora przygotuj interfejs SNMP i profil tylko do odczytu. Jeśli sprzęt pozwala, wybierz SNMPv3 z uwierzytelnianiem i szyfrowaniem. Zestaw stan portu i jego licznik ruchu.',
  'Odróżniasz licznik narastający od bieżącej przepływności. Umiesz powiązać odczyt z konkretnym portem bez zapisywania poświadczeń w notatkach.',
);
topic(
  'logi',
  'Dzienniki i rotacja',
  'config/items/itemtypes/zabbix_agent/log_items',
  'Aktywne elementy log[] i logrt[] zbierają pasujące wpisy. Drugi wariant obsługuje rotację plików. Agent musi mieć prawo do odczytu.',
  'Utwórz dziennik testowy z kilkoma wpisami INFO i ERROR. Skonfiguruj filtr ERROR i sprawdź zachowanie po rotacji. Pracuj wyłącznie na danych syntetycznych.',
  'Widzisz oczekiwane wpisy i potrafisz odróżnić brak pasujących linii od błędu dostępu do pliku.',
);
topic(
  'lab-www',
  'Stan firmowego portalu',
  'web_monitoring',
  'Portal pracowniczy powinien prawidłowo wyświetlać treść także wtedy, gdy serwer WWW odpowiada bez błędów sieciowych.',
  'Zbuduj kontrolę testowej strony z oczekiwanym tekstem i limitem czasu. Podmień treść na komunikat konserwacyjny zwracający 200, po czym przywróć właściwą stronę.',
  'Pokazujesz różnicę między działającym portem a poprawnym działaniem portalu. Zapisujesz czas oraz powód wykrycia błędu.',
  true,
);

stage(
  'dostep',
  'Dostęp i utrzymanie',
  'shield-check',
  'Rozdziel uprawnienia, uporządkuj informacje o sprzęcie i zaplanuj prace techniczne.',
  3,
);
topic(
  'uprawnienia',
  'Grupy i role użytkowników',
  'config/users_and_usergroups/permissions',
  'Grupy użytkowników określają dostęp do grup hostów. Role ograniczają dostępne elementy interfejsu i czynności, które wolno wykonać.',
  'Utwórz konto obserwatora helpdesku z odczytem grupy LAB/Serwery. W osobnej sesji sprawdź widoczność hostów, możliwość edycji i dostęp do ekranów administracyjnych.',
  'Konto widzi wyłącznie przewidziane zasoby. Wyjaśniasz różnicę między brakiem dostępu do hosta a ograniczeniem roli.',
);
topic(
  'inwentarz',
  'Inwentarz hostów',
  'config/hosts/inventory',
  'Inventory opisuje sprzęt i oprogramowanie. Pola mogą być uzupełniane ręcznie lub automatycznie przez wartości odpowiednich elementów.',
  'Włącz automatyczny inwentarz na hoście testowym. Wskaż element z wersją systemu oraz powiązane pole. Dane organizacyjne, np. lokalizację, wpisz oddzielnie.',
  'Po kolejnym pomiarze widzisz aktualną wartość. Potrafisz odróżnić dane deklarowane ręcznie od odkrywanych automatycznie.',
);
topic(
  'utrzymanie',
  'Okna serwisowe',
  'events/maintenance',
  'Konserwacja może odbywać się z gromadzeniem danych lub bez niego. Zachowanie powiadomień zależy także od warunków akcji i sposobu obsługi stłumionych problemów.',
  'Zaplanuj 15-minutowe okno dla jednej maszyny z dalszym zbieraniem metryk. Zdefiniuj aktywny okres i sprawdź, czy akcja wstrzymuje operacje dla stłumionych problemów.',
  'Rozróżniasz brak próbek, stłumiony problem i brak powiadomienia. Potrafisz sprawdzić, czy okno faktycznie obowiązuje.',
);
topic(
  'lab-przeglad',
  'Przegląd przed zmianą',
  'web_interface/frontend_sections/reports/audit_log',
  'Przygotuj aktualizację tak, żeby inny administrator mógł przejąć pracę w trakcie okna serwisowego.',
  'Przygotuj zgłoszenie ze wskazaniem hosta, właściciela, okna, planu powrotu i warunku zakończenia. Po zmianie odszukaj wpis w dzienniku audytu i sprawdź nowe odczyty.',
  'Zastępca potrafi wskazać autora i zakres zmiany, potwierdzić działanie monitoringu i zakończenie konserwacji.',
  true,
);

stage(
  'alarmy',
  'Powiadomienia',
  'bell-ring',
  'Przekaż alarm właściwej osobie, sprawdź eskalację i zamknij obieg informacji.',
  3,
);
topic(
  'kanaly',
  'Kanały i odbiorcy',
  'config/notifications/media',
  'Typ medium definiuje sposób wysyłki. Medium w profilu użytkownika określa odbiorcę, aktywne godziny i poziomy ważności.',
  'Skonfiguruj laboratoryjny odbiornik poczty i testowego adresata. Potwierdź działanie typu medium oraz sprawdź uprawnienia odbiorcy do danego hosta.',
  'Umiesz wyjaśnić, dlaczego poprawny test kanału nie gwarantuje dostarczenia wiadomości konkretnej osobie.',
);
topic(
  'akcje',
  'Warunki i operacje akcji',
  'config/notifications/action',
  'Akcja wybiera zdarzenia na podstawie warunków, a operacje określają dalsze kroki. Treść powinna pomagać w podjęciu decyzji.',
  'Ogranicz akcję do grupy laboratoryjnej i odpowiedniej ważności. Umieść w treści nazwę hosta, usługę, czas i odnośnik do procedury. Dodaj osobną informację o powrocie do normy.',
  'Wiesz, która reguła odpowiada za wysłanie wiadomości oraz gdzie odnaleźć wynik operacji w Action log.',
);
topic(
  'eskalacja',
  'Eskalacja i potwierdzanie',
  'config/notifications/action/escalations',
  'Kroki eskalacji pozwalają rozłożyć operacje w czasie. Potwierdzenie oznacza podjęcie obsługi. Nadal potrzebna jest jednoznaczna reguła zakończenia problemu.',
  'Powiadom testowego dyżurnego natychmiast. Następną operację skieruj do zastępcy po 10 minutach tylko przy braku potwierdzenia. Rozpatrz wariant wcześniejszej naprawy.',
  'Potrafisz przewidzieć kolejność wysyłek dla awarii potwierdzonej i niepotwierdzonej oraz odróżniasz potwierdzenie od rozwiązania.',
);
topic(
  'lab-alarm',
  'Próba alarmowa',
  'web_interface/frontend_sections/reports/action_log',
  'Połącz detekcję, eskalację i wiadomość o rozwiązaniu w jeden przebieg dla testowego portalu.',
  'Wykonaj dwie próby z fikcyjnymi adresami. W pierwszej potwierdź problem przed eskalacją, w drugiej pozostaw go niepotwierdzonym. Przywróć usługę i porównaj Action log.',
  'Masz oś czasu obu prób, listę odbiorców i wyjaśnienie każdej wiadomości. Użytkownicy produkcyjni nie otrzymali testów.',
  true,
);

stage(
  'operacje',
  'Raporty i diagnostyka',
  'chart-line',
  'Zbuduj widoki dla firmy, sprawdź działanie monitoringu i zbierz materiały do portfolio.',
  3,
);
topic(
  'wykresy',
  'Wykresy i mapy sieci',
  'config/visualization/maps',
  'Wykres pokazuje przebieg pomiaru, a mapa relację między usługami i urządzeniami. Sama linia na mapie nie definiuje zależności wyzwalaczy.',
  'Umieść router, przełącznik i serwer na mapie biura. Dodaj wskaźnik stanu połączenia i przygotuj wykres czasu odpowiedzi usługi w ostatniej dobie.',
  'Operator potrafi wskazać dotkniętą usługę i przejść do danych źródłowych. Rozróżniasz wizualizację od mechanizmu wykrywania.',
);
topic(
  'pulpit',
  'Pulpity operatora',
  'config/visualization/dashboard',
  'Dashboard łączy widżety o wspólnym kontekście. Dobry pulpit pozwala szybko rozpoznać, czy firma może pracować i czy kopie są aktualne.',
  'Ułóż widok problemów, czasu odpowiedzi portalu i wieku ostatniej kopii. Ustaw zakres czasu, filtr grupy oraz uprawnienia odbiorcy i sprawdź widok jego kontem.',
  'Na jednym ekranie widzisz bieżący stan, wiek danych i punkt wyjścia do diagnozy. Obserwator nie widzi obcych zasobów.',
);
topic(
  'raport',
  'Raport dostępności',
  'web_interface/frontend_sections/reports/availability',
  'Raport dostępności pokazuje udział czasu w poszczególnych stanach wyzwalacza. Wynik zależy od jego definicji, okresu i zakresu analizy.',
  'Przygotuj raport dla testowej usługi za ostatni tydzień. Porównaj okresy problemów z dziennikiem zmian. Wypisz ograniczenia interpretacji dla właściciela firmy.',
  'Odróżniasz czas alarmu od rzeczywistego wpływu na użytkownika i od formalnego SLA. Podajesz okres i źródło swojej liczby.',
);
topic(
  'eksport',
  'Eksport i import konfiguracji',
  'config/xml_export_import',
  'Eksport pozwala przenosić wybrane obiekty i wersjonować zmiany. Pełne odtworzenie instancji wymaga również kopii bazy i odpowiednich plików.',
  'Wyeksportuj własny szablon do YAML. Obejrzyj różnice przed importem do oddzielnego laboratorium. Sprawdź opcje tworzenia, aktualizacji i usuwania brakujących obiektów.',
  'Po imporcie pomiary działają. Potrafisz wskazać, czego plik nie zawiera, i usunąć dane wrażliwe przed dodaniem go do portfolio.',
);
topic(
  'kolejka',
  'Kolejka i opóźnienia',
  'config/items/queue',
  'Queue przedstawia opóźnione kontrole z harmonogramem. Nie obejmuje wszystkich typów elementów ani wszystkich przypadków niedostępności interfejsu.',
  'Przejrzyj kolejkę według typu i proxy. Porównaj najstarsze opóźnienia z czasem ostatniego odczytu, dostępnością hostów i obciążeniem procesów zbierających.',
  'Potrafisz wyjaśnić, dlaczego pusta kolejka nie dowodzi kompletności monitoringu i od czego zacząć diagnozę narastających opóźnień.',
);
topic(
  'portfolio',
  'Projekt do portfolio',
  'config/templates',
  'Przygotuj małe wdrożenie demonstracyjne dla biura z 50 użytkownikami. Pokaż, jakie decyzje można podjąć na podstawie alarmów.',
  'Zbierz schemat, zanonimizowany szablon, pulpit i protokół testu awarii portalu lub braku kopii. Podaj czas wykrycia, odbiorcę, sposób przywrócenia oraz wynik ponownej próby.',
  'Osoba spoza projektu potrafi po dokumentacji odtworzyć działanie alarmu. W portfolio nie ma adresów klientów, sekretów ani rzeczywistych danych osobowych.',
  true,
);

const topics = stages.flatMap((s) => s.topics);
const questions = [
  [
    'architektura',
    'Który komponent standardowo ocenia wyrażenia wyzwalaczy?',
    ['Zabbix proxy', 'Zabbix server', 'Interfejs WWW'],
    1,
    'Proxy zbiera pomiary. Wyrażenia wyzwalaczy ocenia serwer.',
  ],
  [
    'historia',
    'Chcesz sprawdzić dokładną próbkę z wtorku z godziny 10.37. Co jest potrzebne?',
    ['Zachowana historia', 'Same trendy', 'Mapa wartości'],
    0,
    'Trendy przechowują agregaty godzinne. Do pojedynczej próbki potrzebna jest historia.',
  ],
  [
    'aktywny',
    'Kto inicjuje połączenie w aktywnym trybie agenta?',
    ['Panel WWW', 'Serwer bazy danych', 'Agent'],
    2,
    'Agent pobiera listę kontroli i przekazuje wyniki do serwera lub proxy.',
  ],
  [
    'powrot',
    'Próg problemu to ponad 90%, a powrót następuje poniżej 85%. Co po spadku z 94% do 88%?',
    ['Nastąpi powrót do OK', 'Problem pozostanie otwarty', 'Wyzwalacz zostanie wyłączony'],
    1,
    'Warunek problemu przestał być prawdziwy, ale osobny warunek powrotu wciąż nie jest spełniony.',
  ],
  [
    'lld',
    'Jak automatycznie tworzyć elementy dla systemów plików wykrytych na jednym hoście?',
    ['Za pomocą LLD i prototypów', 'Przez dodanie użytkownika do roli', 'Przez zmianę etykiet na mapie'],
    0,
    'LLD przekazuje dane odkrytych zasobów do prototypów, z których powstają elementy.',
  ],
  [
    'zalezne',
    'Jedno żądanie zwraca JSON z sześcioma polami. Jak ograniczyć liczbę żądań?',
    ['Sześć osobnych zapytań HTTP', 'Sześć wykresów', 'Element główny i sześć zależnych'],
    2,
    'Elementy zależne wyodrębniają swoje wartości z jednej odpowiedzi.',
  ],
  [
    'http',
    'Serwis zwraca status 200 także na stronie błędu. Co wykryje ten problem?',
    ['Tylko test portu', 'Sprawdzenie spodziewanej treści', 'Sam ping ICMP'],
    1,
    'Kod 200 i otwarty port nie przesądzają o poprawności treści.',
  ],
  [
    'uprawnienia',
    'Operator ma dostęp do menu monitoringu, lecz nie widzi grupy serwerów. Co sprawdzisz najpierw?',
    ['Uprawnienia grup użytkownika do grupy hostów', 'Format wykresu', 'Retencję trendów'],
    0,
    'Dostęp do funkcji panelu i uprawnienia do zasobów to dwie różne kwestie.',
  ],
  [
    'eskalacja',
    'Zastępca ma otrzymać wiadomość tylko wtedy, gdy dyżurny jeszcze nie potwierdził problemu. Co skonfigurujesz?',
    ['Nową mapę wartości', 'Inny okres retencji', 'Późniejszy krok operacji z warunkiem braku potwierdzenia'],
    2,
    'Krok eskalacji określa czas, a warunek operacji sprawdza potwierdzenie.',
  ],
  [
    'kolejka',
    'Kolejka jest pusta. Jaki wniosek jest uzasadniony?',
    ['Każdy host odpowiada', 'Brak widocznych opóźnień w zakresie kolejki', 'Wszystkie powiadomienia doszły'],
    1,
    'Kolejka nie obejmuje wszystkich źródeł danych. Dostępność i dostarczenie powiadomień sprawdzasz oddzielnie.',
  ],
];
