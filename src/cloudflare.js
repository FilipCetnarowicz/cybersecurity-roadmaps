// Jedna karta na usługę. Każda zachowuje grupę odpowiadającą jej głównemu zastosowaniu.
const cfDocs = 'https://developers.cloudflare.com';
const cfFree = 'https://www.cloudflare.com/plans/free/';
const cfZero = 'https://www.cloudflare.com/plans/zero-trust-services/';
const cfSeats = cfDocs + '/cloudflare-one/team-and-resources/users/seat-management/';
const cfLimits = cfDocs + '/cloudflare-one/account-limits/';
const cfR2 = cfDocs + '/r2/pricing/';
const cfTerms = 'https://www.cloudflare.com/terms/';
const cfReview = '01.01.2027';
const cfPaths = {
  www: {
    title: 'Strona WWW',
    intro:
      'Zacznij od DNS. Jeśli masz już serwer, włącz proxy, sprawdź HTTPS i dobierz reguły WAF. Przy nowej stronie statycznej zacznij od Workers. Formularze możesz dodatkowo chronić przez Turnstile.',
    start: ['dns', 'cdn', 'waf', 'turnstile'],
  },
  dostep: {
    title: 'Praca zdalna',
    intro:
      'Do jednej aplikacji WWW połącz Tunnel z Access. Jeśli urządzenia mają komunikować się w obie strony, rozważ Mesh. Gateway filtruje ruch, a DEX pomaga wyjaśnić problemy z dostępem.',
    start: ['tunnel', 'access', 'gateway', 'dex'],
  },
  poczta: {
    title: 'Poczta i SaaS',
    intro:
      'Sprawdź rekordy pocztowe w DNS. Do przekierowań użyj osobnej domeny bez czynnej poczty. W usługach SaaS zweryfikuj, jakie błędy konfiguracji może wskazać CASB.',
    start: ['dns', 'email-routing', 'casb'],
  },
  kopie: {
    title: 'Kopie i automatyzacja',
    intro:
      'W R2 przechowuj dodatkową, zaszyfrowaną kopię danych. Przećwicz odtworzenie i oszacuj koszty retencji. Workers może przekazać powiadomienie o wykonaniu kopii do systemu zgłoszeń.',
    start: ['r2', 'workers'],
  },
};

// Cennik dla nowych subskrypcji Pay-as-you-go. Kwoty w USD, rozliczenie miesięczne.
// R2 zaokrągla jednostki w górę przed odjęciem bezpłatnej puli. Kwoty liczymy w 1/10000 USD.
function cloudflareCosts({ seats, storage, writes, reads }) {
  if (
    ![seats, writes, reads].every((v) => Number.isSafeInteger(v) && v >= 0) ||
    !Number.isFinite(storage) ||
    storage < 0
  )
    return null;
  const over = (usage, included, unit = 1) => Math.max(0, Math.ceil(usage / unit) - included);
  const zero = seats <= 50 ? 0 : seats * 7;
  const gb = over(storage, 10) * 185;
  const operations = over(writes, 1, 1e6) * 45000 + over(reads, 10, 1e6) * 3600;
  return {
    zero,
    storage: gb / 10000,
    operations: operations / 10000,
    r2: (gb + operations) / 10000,
    total: (zero * 10000 + gb + operations) / 10000,
  };
}

function cloudflareService({
  id,
  name,
  group,
  role,
  paths,
  scores,
  level = 2,
  limit,
  price,
  why,
  proof,
  page,
  refs,
  keywords = '',
}) {
  const fullUrl = (url) => (url.startsWith('/') ? cfDocs + url : url);
  const lessons = {
    dns: 'dns-best-practices/concepts/',
    waf: 'application-security/account-security/',
    cdn: 'application-security/account-security/',
    access: 'clientless-access/concepts/',
    tunnel: 'clientless-access/concepts/',
    workers: 'workers/concepts/',
    pages: 'workers/concepts/',
    r2: 'r2-intro/series/r2-1/',
  };
  if (lessons[id]) refs['Materiały do nauki'] = '/learning-paths/' + lessons[id];
  tool(
    group,
    'cloudflare-' + id,
    'Cloudflare ' + name,
    role,
    'Chmura poza OSS · ' + limit,
    scores,
    level,
    fullUrl(page),
    id === 'tunnel' ? 17172 : null,
    why,
    proof,
    Object.fromEntries(Object.entries(refs).map(([label, url]) => [label, fullUrl(url)])),
    { paths, limit, price, keywords },
  );
}

cloudflareService({
  id: 'dns',
  name: 'DNS',
  group: 'IT',
  role: 'Domena, DNS i DNSSEC',
  paths: ['www', 'poczta'],
  scores: [10, 10, 9],
  level: 1,
  limit: 'Free · 200 rekordów',
  price:
    'Nowa strefa Free mieści 200 rekordów. Strefy utworzone przed 1 września 2024 r. mają limit 1 000. DNSSEC jest dostępny bez dopłaty. Rejestrację i odnawianie domeny opłacasz osobno. Opcjonalny Cloudflare Registrar wymaga korzystania z DNS Cloudflare. Przed przeniesieniem domeny sprawdź obsługę jej końcówki.',
  why: 'Cloudflare odpowiada na publiczne zapytania o domenę firmy. Przed zmianą serwerów nazw porównaj wszystkie rekordy, zwłaszcza MX, SPF, DKIM i DMARC. Host poczty pozostaw w trybie DNS only. Zaplanuj migrację DNSSEC z uwzględnieniem rekordu DS u rejestratora.',
  proof:
    'W domenie testowej sprawdź stronę, dostarczanie poczty i poprawność DNSSEC przed zmianą i po niej. Dołącz porównanie stref i plan powrotu do poprzedniego operatora.',
  page: '/dns/',
  refs: {
    'Limity rekordów': '/dns/manage-dns-records/#dns-records-quota',
    'Migracja i DNSSEC': '/dns/dnssec/',
    'Tryby proxy': '/dns/proxy-status/',
    'Koszt domeny': 'https://www.cloudflare.com/domains/',
    'Ograniczenia rejestratora': '/registrar/get-started/register-domain/',
  },
  keywords: 'strefa registrar nameserver mx spf dkim dmarc',
});
cloudflareService({
  id: 'cdn',
  name: 'CDN',
  group: 'DSP',
  role: 'Ochrona DDoS i HTTPS',
  paths: ['www'],
  scores: [10, 10, 9],
  level: 1,
  limit: 'Free · CDN i TLS',
  price:
    'Free obejmuje CDN, ochronę DDoS dla ruchu przez proxy i Universal SSL. W standardowej pełnej strefie certyfikat obejmuje domenę główną i pierwszy poziom subdomen. Hosting serwera źródłowego rozliczasz osobno.',
  why: 'Proxy obsługuje ruch do strony firmy i buforuje pliki statyczne. Certyfikat widoczny w przeglądarce chroni odcinek do Cloudflare. Dla połączeń HTTPS z serwerem firmy ustaw Full (strict) i zapewnij ważny certyfikat po jego stronie. Wymuś HTTPS i sprawdź, czy treści prywatne pozostają poza pamięcią podręczną.',
  proof:
    'Pokaż schemat obu połączeń TLS, przekierowanie HTTP do HTTPS i wyniki dla pliku statycznego oraz strony po zalogowaniu. Zapisz procedurę odświeżenia pliku po publikacji.',
  page: '/cache/',
  refs: {
    'Zakres Free': cfFree,
    'Universal SSL': '/ssl/edge-certificates/universal-ssl/',
    'Full (strict)': '/ssl/origin-configuration/ssl-modes/full-strict/',
    'Ochrona DDoS': '/ddos-protection/',
  },
  keywords: 'reverse proxy ddos certyfikat universal ssl tls https cache',
});
cloudflareService({
  id: 'waf',
  name: 'WAF',
  group: 'DSP',
  role: 'Zapora aplikacji WWW',
  paths: ['www'],
  scores: [10, 9, 9],
  level: 1,
  limit: 'Free · 5 reguł',
  price:
    'Na strefę Free przypada 5 własnych reguł oraz 1 reguła ograniczania liczby żądań. Z gotowych zestawów dostępny jest tylko Free Managed Ruleset. Pełne zestawy zarządzane wymagają wyższego planu.',
  why: 'Filtruje żądania WWW przechodzące przez proxy Cloudflare. Przydaje się przed witryną firmy lub portalem klienta. Na stronach objętych Free nie wolno zbierać ani przetwarzać danych kart kredytowych. Zaplanuj aktualizacje aplikacji i kontrolę dostępu do serwera źródłowego.',
  proof:
    'Na testowej stronie ustal, które formularze muszą działać po zmianie. Porównaj liczbę poprawnych zgłoszeń przed włączeniem reguły i po nim. Opisz obsługę błędnej blokady i sposób cofnięcia zmiany.',
  page: '/waf/',
  refs: {
    'Reguły własne': '/waf/custom-rules/',
    'Limity żądań': '/waf/rate-limiting-rules/',
    'Warunki Free': cfTerms,
  },
  keywords: 'firewall web application firewall rate limiting wordpress',
});
cloudflareService({
  id: 'turnstile',
  name: 'Turnstile',
  group: 'DSP',
  role: 'Formularze i ochrona przed botami',
  paths: ['www'],
  scores: [8, 9, 7],
  limit: 'Free · 20 widżetów',
  price:
    'Free obejmuje 20 widżetów na konto, po 10 nazw hostów na widżet. Liczba weryfikacji jest nieograniczona. Strona może działać bez proxy Cloudflare.',
  why: 'Ogranicza spam w formularzu kontaktowym lub przy rejestracji. Po stronie serwera aplikacji trzeba sprawdzić token w Siteverify. Klucz tajny pozostaje na serwerze. Uwzględnij dostępność formularza i działanie w razie awarii dostawcy.',
  proof:
    'Na stronie testowej przejdź proces wysłania zgłoszenia i obsługi wygasłej weryfikacji. Zapisz wynik z perspektywy użytkownika klawiatury oraz procedurę kontaktu w razie niedostępności formularza.',
  page: '/turnstile/plans/',
  refs: { 'Weryfikacja serwerowa': '/turnstile/get-started/server-side-validation/' },
  keywords: 'captcha antyspam boty recaptcha',
});
cloudflareService({
  id: 'pages',
  name: 'Pages',
  group: 'IT',
  role: 'Hosting statycznej witryny',
  paths: ['www'],
  scores: [8, 8, 7],
  limit: 'Free · 500/mies.',
  price:
    'Free pozwala na 500 kompilacji miesięcznie, jedną naraz. Maksymalny rozmiar pojedynczego pliku wynosi 25 MiB. Wywołania Pages Functions zużywają wspólny limit Workers.',
  why: 'Pozwala utrzymywać stronę informacyjną, dokumentację publiczną lub katalog usług z repozytorium Git. Przydaje się przy przejmowaniu istniejących wdrożeń. Do nowych stron Cloudflare zaleca dziś Workers z obsługą plików statycznych.',
  proof:
    'Opublikuj przykładową stronę bez danych klienta. Pokaż zatwierdzanie podglądu zmian, podpięcie domeny i powrót do poprzedniej wersji po błędnej publikacji.',
  page: '/pages/',
  refs: {
    'Limity Pages': '/pages/platform/limits/',
    'Funkcje i koszty': '/pages/functions/pricing/',
    'Migracja do Workers': '/workers/static-assets/migration-guides/migrate-from-pages/',
  },
  keywords: 'statyczny html git github hosting',
});
cloudflareService({
  id: 'workers',
  name: 'Workers',
  group: 'OPS',
  role: 'Hosting i integracje przez API',
  paths: ['www', 'kopie'],
  scores: [9, 9, 8],
  limit: 'Free · 100 tys./dzień',
  price:
    'Free obejmuje 100 000 wywołań dziennie na konto i 10 ms czasu CPU na wywołanie HTTP. Żądania obsługiwane wyłącznie jako zasoby statyczne są bezpłatne bez limitu liczby żądań. Workers Paid zaczyna się od 5 USD miesięcznie za konto, z możliwymi dopłatami.',
  why: 'Możesz opublikować stronę lub połączyć systemy przez niewielką funkcję. Przykładowo funkcja może odebrać powiadomienie o kopii i przesłać status do systemu zgłoszeń. Nie przesyłaj zawartości kopii. Oddziel sekrety od kodu i monitoruj wspólny limit z Pages Functions.',
  proof:
    'Na fikcyjnych danych zaprezentuj przepływ powiadomienia i obsługę ponownego dostarczenia. Policz wywołania w dniu największego ruchu, sprawdź alarm i opisz sposób pracy po wyczerpaniu limitu.',
  page: '/workers/',
  refs: {
    Cennik: '/workers/platform/pricing/',
    Limity: '/workers/platform/limits/',
    'Strony statyczne': '/workers/static-assets/',
  },
  keywords: 'funkcje serverless api webhook automatyzacja hosting cron static assets',
});
cloudflareService({
  id: 'web-analytics',
  name: 'Web Analytics',
  group: 'MON',
  role: 'Wydajność strony u odbiorców',
  paths: ['www'],
  scores: [7, 8, 6],
  limit: 'Free · 10 bez proxy',
  price:
    'Bezpłatnie dla maksymalnie 10 witryn poza proxy Cloudflare. Dla witryn za proxy nie ma limitu liczby stron. Plan Free nie udostępnia własnych reguł wstrzykiwania skryptu.',
  why: 'Mierzy szybkość strony w przeglądarkach użytkowników. Zestaw dane z aktywnym monitoringiem dostępności w Zabbix lub Uptime Kuma. Brak odwiedzin sam w sobie nie pozwala stwierdzić awarii.',
  proof:
    'Porównaj wydajność strony przed zmniejszeniem obrazów i po nim. Pokaż osobno wyniki mobilne, liczebność próby oraz działanie niezależnego monitora dostępności.',
  page: 'https://www.cloudflare.com/web-analytics/',
  refs: { Limity: '/web-analytics/limits/', Uruchomienie: '/web-analytics/get-started/' },
  keywords: 'wydajność web vitals rum analityka www',
});
cloudflareService({
  id: 'access',
  name: 'Access',
  group: 'IAM',
  role: 'Logowanie do aplikacji firmowych',
  paths: ['dostep'],
  scores: [9, 9, 9],
  level: 1,
  limit: 'Free · 50 miejsc',
  price:
    'Zero Trust Free obejmuje do 50 zajętych miejsc łącznie z Gateway. Ta sama tożsamość zużywa jedno miejsce przy wielu aplikacjach. Po wyczerpaniu puli nowe osoby nie zalogują się. Plan Pay-as-you-go kosztuje 7 USD za każde zakupione miejsce miesięcznie.',
  why: 'Kontroluje, kto może otworzyć konkretną aplikację, np. firmowy portal za Cloudflare Tunnel. Można wykorzystać Keycloak i MFA. Zaplanuj odebranie uprawnień, unieważnienie sesji oraz zwolnienie miejsca. Domyślnie brak aktywności nie zwalnia miejsca.',
  proof:
    'W środowisku testowym pokaż dostęp uprawnionej grupy, odmowę dla osoby spoza niej oraz odebranie dostępu po zakończeniu współpracy. Zapisz liczbę zajętych miejsc przed zmianą i po niej.',
  page: '/cloudflare-one/access-controls/',
  refs: {
    'Cennik Zero Trust': cfZero,
    'Liczenie miejsc': cfSeats,
    'Aplikacja WWW': '/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/',
    'Integracja z Keycloak': '/cloudflare-one/integrations/identity-providers/keycloak/',
  },
  keywords: 'zero trust ztna sso mfa logowanie',
});
cloudflareService({
  id: 'tunnel',
  name: 'Tunnel',
  group: 'DSP',
  role: 'Łącznik cloudflared do WWW',
  paths: ['dostep'],
  scores: [9, 9, 9],
  level: 1,
  limit: 'Free · 1 000 tuneli',
  price:
    'Tunnel jest dostępny na wszystkich planach. Domyślny limit to 1 000 tuneli na konto. Otwarty łącznik cloudflared ma licencję Apache-2.0. Usługa wymaga chmury Cloudflare. Jeżeli chronisz aplikację przez Access, obowiązuje jego pula miejsc.',
  why: 'Łącznik zestawia połączenie wychodzące do Cloudflare, więc serwer WWW może działać bez publicznego adresu IP. Sam tunel nie nadaje uprawnień. Dla zasobów wewnętrznych przygotuj reguły Access przed publikacją. Do prywatnej łączności dwukierunkowej rozważ Mesh.',
  proof:
    'Na testowym portalu zinwentaryzuj połączenia, potwierdź wymóg logowania i sprawdź zachowanie po zatrzymaniu jednej repliki łącznika. Udokumentuj lokalną ścieżkę awaryjną bez tokenów i danych klientów.',
  page: '/tunnel/',
  refs: {
    'Limity łącznika': cfLimits,
    'Tunnel czy Mesh': '/cloudflare-one/networks/connectors/choose-a-connector/',
    'Ochrona przez Access': '/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/',
  },
  keywords: 'cloudflared zero trust argo tunel reverse proxy cgnat',
});
cloudflareService({
  id: 'gateway',
  name: 'Gateway',
  group: 'DSP',
  role: 'Filtr DNS i ruchu WWW',
  paths: ['dostep'],
  scores: [8, 9, 8],
  limit: 'Free · 3 lokalizacje',
  price:
    'Zero Trust Free obejmuje do 3 lokalizacji dla filtrowania DNS. Urządzenia powiązane z użytkownikiem korzystają ze wspólnej puli 50 miejsc z Access. Standardowe przechowywanie logów w Free trwa do 24 godzin i zależy od ich rodzaju.',
  why: 'Filtruje domeny według kategorii, np. związane z phishingiem. Dla laptopów poza biurem służy Cloudflare One Client (WARP). Zacznij od DNS i sprawdź wewnętrzne nazwy w sieci firmy. Inspekcja HTTPS wymaga odrębnej oceny prywatności i dystrybucji certyfikatu.',
  proof:
    'W pilotażu porównaj rozwiązywanie nazw służbowych w biurze i poza nim. Zapisz decyzję reguły na bezpiecznej domenie testowej, procedurę zgłoszenia błędnej blokady i czas obsługi wyjątku.',
  page: '/cloudflare-one/traffic-controls/dns-policies/',
  refs: {
    'Cennik i lokalizacje': cfZero,
    'Wspólne miejsca': cfSeats,
    'Cloudflare One Client': '/cloudflare-one/team-and-resources/devices/cloudflare-one-client/',
  },
  keywords: 'zero trust warp swg secure web gateway dns filtering one client',
});
cloudflareService({
  id: 'mesh',
  name: 'Mesh',
  group: 'DSP',
  role: 'Sieć prywatna między urządzeniami',
  paths: ['dostep'],
  scores: [6, 7, 7],
  limit: 'Free · 50 węzłów',
  price:
    'Bezpłatnie do 50 węzłów Mesh i 50 użytkowników. Węzły i użytkownicy to osobne limity. Miejsca osób są współdzielone w ramach organizacji Zero Trust. Maszyny, na których uruchamiasz węzły, utrzymujesz we własnym zakresie.',
  why: 'Umożliwia dwukierunkową łączność między urządzeniami i oddziałami. Węzeł na Linuksie może udostępnić wybrane podsieci urządzeniom z Cloudflare One Client. Rozważ, jeśli firma już korzysta z Cloudflare One. Porównaj z NetBird pod względem zależności od dostawcy i łatwości odłączenia użytkownika.',
  proof:
    'Zbuduj małą sieć testową dla dwóch urządzeń. Przygotuj tabelę dozwolonych połączeń, zweryfikuj izolację grup i opisz sposób bezpiecznego wycofania jednego urządzenia.',
  page: '/mesh/',
  refs: {
    'Limit Free': 'https://blog.cloudflare.com/mesh/',
    'Limity konta': cfLimits,
    'Dobór łącznika': '/cloudflare-one/networks/connectors/choose-a-connector/',
  },
  keywords: 'zero trust warp connector vpn sieć prywatna site to site one client',
});
cloudflareService({
  id: 'dex',
  name: 'DEX',
  group: 'MON',
  role: 'Testy z urządzeń pracowników',
  paths: ['dostep'],
  scores: [6, 8, 7],
  limit: 'Free · 10 testów',
  price:
    'Zero Trust Free obejmuje 10 testów syntetycznych na konto. Testy wymagają włączonego Cloudflare One Client i korzystają z istniejącego wdrożenia Zero Trust. Uwzględnij limit miejsc użytkowników.',
  why: 'Digital Experience Monitoring pomaga rozróżnić problem z firmową aplikacją od problemu z łączem konkretnego pracownika. Uzupełnia monitoring serwerów o pomiary z końcowego urządzenia. Ustal, kto ma dostęp do danych o urządzeniach i jak długo są potrzebne.',
  proof:
    'Porównaj wynik testu HTTP z firmowego laptopa z pomiarem w Zabbix. Pokaż, jak odróżniasz brak pomiaru po wyłączeniu klienta od awarii aplikacji.',
  page: '/cloudflare-one/insights/dex/',
  refs: {
    'Testy syntetyczne': '/cloudflare-one/insights/dex/tests/',
    'Limity DEX': cfLimits,
    'Plan Zero Trust': cfZero,
  },
  keywords: 'zero trust digital experience monitoring wydajność one client warp',
});
cloudflareService({
  id: 'casb',
  name: 'CASB',
  group: 'VULN',
  role: 'Przegląd konfiguracji SaaS',
  paths: ['poczta'],
  scores: [6, 7, 7],
  level: 3,
  limit: 'Free · 2 integracje',
  price:
    'Zero Trust Free pozwala na 2 integracje tylko do odczytu. Widać podsumowania problemów. Szczegóły pojedynczego przypadku wymagają planu Enterprise. Sprawdź wymagania i koszty konta w podłączanej usłudze.',
  why: 'Cloud Access Security Broker pozwala zauważyć ryzykowne ustawienia udostępniania lub kont w obsługiwanych usługach SaaS. Sprawdza się jako wstępny przegląd. W Free zaplanuj czas na samodzielną weryfikację ustaleń w panelu danej usługi.',
  proof:
    'W kontrolowanym środowisku testowym udokumentuj zgodę na integrację, minimalne uprawnienia i porównanie wyniku zbiorczego z ustawieniami źródłowymi. Zakończ próbę odebraniem dostępu integracji.',
  page: '/cloudflare-one/cloud-and-saas-findings/',
  refs: {
    'Zakres Free': cfZero,
    'Interpretacja wyników': '/cloudflare-one/cloud-and-saas-findings/manage-findings/',
  },
  keywords: 'zero trust cloud access security broker saas cloud posture audyt',
});
cloudflareService({
  id: 'email-routing',
  name: 'Email Routing',
  group: 'poczta',
  role: 'Aliasy i przekazywanie poczty',
  paths: ['poczta'],
  scores: [7, 8, 7],
  limit: 'Free · 200 reguł',
  price:
    'Przychodzące przekierowania w Workers Free są bezpłatne bez miesięcznego limitu wiadomości. Obowiązuje 200 reguł na domenę, 200 adresów docelowych na konto oraz maksymalnie 25 MiB na wiadomość. Obsługa przez funkcję Worker zużywa jej limit.',
  why: 'Przekazuje wiadomości z aliasów, np. kontakt@, do zweryfikowanych skrzynek. Nie zapewnia skrzynki IMAP ani pełnej wysyłki jako alias. Wymaga rekordów MX Cloudflare. Jeśli firma ma już operatora poczty, użyj osobnej domeny albo wydzielonej subdomeny z odrębnymi rekordami MX.',
  proof:
    'Na domenie testowej potwierdź dostarczenie z zewnętrznej skrzynki, sprawdź adres nadawcy odpowiedzi i przygotuj procedurę zmiany odbiorcy po odejściu pracownika. Nie używaj prywatnych skrzynek do poczty firmy.',
  page: '/email-service/get-started/route-emails/',
  refs: {
    'Koszt przekierowań': '/email-service/platform/pricing/',
    'Limity poczty': '/email-service/platform/limits/',
    Reguły: '/email-service/configuration/email-routing-addresses/',
  },
  keywords: 'aliasy email routing przekierowanie poczta mx',
});
cloudflareService({
  id: 'r2',
  name: 'R2 Standard',
  group: 'REC',
  role: 'Magazyn S3 na kopię poza firmą',
  paths: ['kopie'],
  scores: [8, 9, 8],
  limit: '10 GB · potem płatne',
  price:
    'Co miesiąc w Standard bez opłat jest 10 GB-mies., 1 mln operacji klasy A i 10 mln klasy B. Powyżej limitu dla nowych subskrypcji od 1.01.2027 stawki wynoszą 0,0185 USD za GB-mies., 4,50 USD za mln A i 0,36 USD za mln B. Transfer wychodzący z R2 jest bezpłatny. Plan wymaga aktywacji i nalicza opłaty za nadwyżki.',
  why: 'R2 to magazyn obiektów zgodny z częścią API S3. Potrzebujesz osobnego programu do kopii. Szyfruj dane przed wysłaniem, rozdziel uprawnienia i przećwicz odzyskiwanie klucza. Dopasuj blokady usuwania do rotacji kopii. Dla danych klienta zweryfikuj lokalizację i warunki przetwarzania.',
  proof:
    'Przygotuj dodatkową kopię fikcyjnych danych poza firmą. Odtwórz pliki na innym hoście, sprawdź ich zgodność i czas powrotu do pracy. Policz miesięczny koszt wszystkich wersji, operacji i prób odtwarzania.',
  page: '/r2/get-started/',
  refs: {
    'Cennik R2': cfR2,
    'Zgodność z S3': '/r2/api/s3/api/',
    'Blokady usuwania': '/r2/buckets/bucket-locks/',
    'Lokalizacja danych': '/r2/reference/data-location/',
  },
  keywords: 'backup s3 storage offsite magazyn obiektowy bucket locks retencja kopie',
});
