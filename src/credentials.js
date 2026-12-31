// Jedna pozycja = jedno poświadczenie. "related" oznacza inny produkt, edycję lub szerszą dziedzinę.
const credentials = [];
const LF = 'https://training.linuxfoundation.org/',
  LPI = 'https://www.lpi.org/our-certifications/',
  RH = 'https://www.redhat.com/en/services/training/';
const remoteRH = {
  'Tryb Remote Exam': 'https://www.redhat.com/en/services/training-and-certification/faq',
  'Egzaminy z domu': 'https://www.redhat.com/en/blog/red-hat-certification-remote-exams-now-available',
};
const lpiInfo = {
  'Ceny LPI': LPI + 'exam-pricing/',
  OnVUE: 'https://www.pearsonvue.com/us/en/lpi/onvue.html',
};
function credential(tool, type, issuer, name, price, format, info, url, more = {}, related = false) {
  credentials.push({ tool, type, issuer, name, price, format, info, url, more, related });
}
credential(
  'tux',
  'exam',
  'Linux Foundation',
  'Linux Foundation Certified System Administrator (LFCS)',
  '445 USD',
  'Praktyczny · 2 godz.',
  'Pierwszy wybór dla samodzielnego administratora. Rozwiązujesz zadania w terminalu pod zdalnym nadzorem. Przećwicz usługi, dyski, sieć i uprawnienia. Certyfikat jest ważny 2 lata.',
  LF + 'certification/linux-foundation-certified-sysadmin-lfcs/',
);
credential(
  'zabbix',
  'exam',
  'Zabbix',
  'Zabbix Certified Specialist (ZCS)',
  '1 850 EUR + VAT',
  'Kurs online i test · 3 dni',
  'Wybierz sesję Online z egzaminem. Bez wymagań wstępnych. Test obejmuje 50 pytań w 60 minut. Podana cena dotyczy kursu organizowanego przez Zabbix. Sam egzamin kosztuje 450 EUR, ale przed takim zakupem potwierdź dostępność zdalnego terminu.',
  'https://www.zabbix.com/training_specialist',
  { 'Warunki i ceny egzaminów': 'https://www.zabbix.com/exams' },
);
credential(
  'ansible',
  'exam',
  'Red Hat',
  'Red Hat Certified Advanced System Administrator in Ansible (EX294)',
  'Cena regionalna',
  'Praktyczny · Remote Exam',
  'Zadania z automatyzacji na platformie Red Hat. Potrzebujesz umiejętności na poziomie EX200 i praktyki z playbookami. Wybierz Remote Exam i wykonaj test sprzętu z LiveUSB. Sam EX294 nie daje pełnego tytułu RHCE in Ansible.',
  RH + 'ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux',
  remoteRH,
  true,
);
credential(
  'proxmox',
  'course',
  'Proxmox',
  'Proxmox VE Deployment and Management',
  'Cena wg terminu',
  'Na żywo · 14 godz.',
  'W katalogu wybierz termin wirtualny prowadzony przez Proxmox lub autoryzowanego partnera. Otrzymasz Certificate of Completion. W CV wpisz ukończenie szkolenia i dodaj wynik próby odtworzenia VM. Kolejny kurs to Clustering and Shared Storage.',
  'https://www.proxmox.com/en/services/training-courses/training',
  { 'Terminy i ceny': 'https://www.proxmox.com/en/services/training-courses/course-catalog' },
);
credential(
  'pfsense',
  'exam',
  'Netgate',
  'pfSense Plus Fundamentals and Practical Application',
  '149 USD',
  'Test i laboratoria · po angielsku',
  'Dotyczy edycji Plus. Wiedza sieciowa przyda się w CE, ale dokument nie potwierdza certyfikacji CE. Lekcje są bezpłatne. Następnie zdajesz test 90 pytań w 60 minut i 9 zadań laboratoryjnych przez dwa dni w godzinach US Central. Wszystko online.',
  'https://www.netgate.com/training/pfsense-fundamentals-and-advanced-application',
  {
    'Cena i terminy':
      'https://shop.netgate.com/collections/training/products/pfsense-plus-fundamentals-and-practical-application-certification',
  },
  true,
);
credential(
  'veeam',
  'exam',
  'Veeam',
  'Veeam Certified Engineer+ (VMCE+)',
  'Pakiet i egzamin płatne',
  'eLearning i nadzorowany egzamin',
  'Wymagany jest pakiet szkoleń VMCE+. Wybierz eLearning i sprawdź dostępność OnVUE dla swojego regionu przed zakupem. Poprzedni program VMCE wycofano. To ścieżka dla firm korzystających z komercyjnego backupu.',
  'https://www.veeam.com/support/training/vmce-certification.html',
  {
    'Szkolenie i wymogi': 'https://www.veeam.com/support/training/vmce-training-faq.html',
    'Pakiet eLearning': 'https://www.veeam.com/support/training/veeam-university-pro.html',
    'OnVUE dla Veeam': 'https://www.pearsonvue.com/us/en/veeam/onvue.html',
  },
);
credential(
  'keycloak',
  'course',
  'Linux Foundation',
  'Designing Secure Microservices with Keycloak (LFWS305)',
  '995 USD',
  'Warsztat na żywo · 1 dzień',
  'Wybierz Live Online (Virtual). Przygotuj znajomość terminala, kontenerów, Kubernetes i Helm. Program dotyczy OAuth 2.0, OIDC i SSO. Otrzymasz zaświadczenie ukończenia oraz odznakę Linux Foundation.',
  LF + 'training/designing-secure-microservices-with-keycloak-lfws305/',
);
credential(
  'prometheus',
  'exam',
  'CNCF / Linux Foundation',
  'Prometheus Certified Associate (PCA)',
  '250 USD',
  'Test pod nadzorem · 90 min',
  'Bez wymagań formalnych. Sprawdza metryki, zbieranie danych, PromQL i alerty. Dobry drugi kierunek po Zabbixie, jeśli utrzymujesz własne aplikacje.',
  LF + 'certification/prometheus-certified-associate/',
);
credential(
  'freeipa',
  'exam',
  'Red Hat',
  'Red Hat Certified Specialist in Identity Management (EX362)',
  'Cena regionalna',
  'Praktyczny · Remote Exam',
  'Egzamin dotyczy systemu Red Hat IdM opartego na FreeIPA. Obejmuje m.in. zarządzanie wbudowanym urzędem certyfikacji. Zalecany poziom RHCSA lub równoważne doświadczenie. Wybierz termin Remote Exam i sprawdź sprzęt przed rejestracją.',
  RH + 'ex362-red-hat-certified-specialist-identity-management-exam',
  remoteRH,
  true,
);
credential(
  'tux',
  'exam',
  'Linux Professional Institute',
  'Linux Essentials (010)',
  'Cena wg kraju',
  'OnVUE · 60 min',
  'Na początek, jeśli dopiero poznajesz system. 40 pytań z podstaw Linuksa, licencji i wiersza poleceń. Przy praktyce w utrzymaniu serwerów przejdź wprost do LFCS lub LPIC-1.',
  LPI + 'linux-essentials-overview/',
  lpiInfo,
);
credential(
  'tux',
  'exam',
  'Linux Professional Institute',
  'LPIC-1 (101 i 102)',
  '2 opłaty wg kraju',
  'OnVUE · 2 × 90 min',
  'Dwa egzaminy teoretyczne po 60 pytań. Wybierz tę ścieżkę, jeżeli planujesz dojść do LPIC-2 i certyfikacji dotyczącej Samby. Oba terminy można odbyć z domu.',
  LPI + 'lpic-1-overview/',
  lpiInfo,
);
credential(
  'tux',
  'exam',
  'Linux Professional Institute',
  'LPIC-2 (201 i 202)',
  '2 opłaty wg kraju',
  'OnVUE · 2 × 90 min',
  'Zaawansowana administracja serwerami i usługami sieciowymi. Do uzyskania tytułu wymagane jest aktywne LPIC-1. Przed zakupem sprawdź język sesji online.',
  LPI + 'lpic-2-overview/',
  lpiInfo,
);
credential(
  'samba',
  'exam',
  'Linux Professional Institute',
  'LPIC-3 Mixed Environments (300)',
  'Cena wg kraju',
  'OnVUE · 90 min',
  'Wymagane aktywne LPIC-2. Zakres obejmuje Sambę, integrację domenową i udziały. Wybierz egzamin online wskazany na stronie programu 300, po angielsku lub japońsku.',
  LPI + 'lpic-3-300-overview/',
  lpiInfo,
  true,
);
credential(
  'opentelemetry',
  'exam',
  'CNCF / Linux Foundation',
  'OpenTelemetry Certified Associate (OTCA)',
  '250 USD',
  'Test pod nadzorem · 90 min',
  'Bez wymagań formalnych. Sprawdza znajomość sygnałów, instrumentacji i konfiguracji Collectora. Warto, jeśli diagnozujesz problemy wielu powiązanych usług.',
  LF + 'certification/opentelemetry-certified-associate-otca/',
);
credential(
  'kubernetes',
  'exam',
  'CNCF / Linux Foundation',
  'Certified Kubernetes Administrator (CKA)',
  '445 USD',
  'Praktyczny · 2 godz.',
  'Nadzorowane zadania w terminalu dotyczące utrzymania klastra. Zainwestuj po zdobyciu doświadczenia z siecią, kontenerami i trwałymi danymi. Dla małego biura to specjalizacja opcjonalna.',
  LF + 'certification/certified-kubernetes-administrator-cka/',
);
credential(
  'autopsy',
  'course',
  'Sleuth Kit Labs',
  'Autopsy Basics and Hands On',
  'Cena u organizatora',
  'Kurs online · 8 godz.',
  'Wybierz wariant Online. Dla osób znających podstawy informatyki śledczej. Obejmuje wykłady wideo i ćwiczenia. Dokument potwierdza ukończenie kursu.',
  'https://www.autopsy.com/training/',
);
credential(
  'tux',
  'badge',
  'Linux Foundation',
  'Introduction to Linux (LFS101)',
  '0 zł',
  'Samodzielnie · 60 godz.',
  'Bezpłatne przygotowanie do pracy w systemie Linux. Po ćwiczeniach stwórz własną instrukcję obsługi serwera. Odznaka dokumentuje naukę, a LFCS osobno weryfikuje umiejętności.',
  LF + 'training/introduction-to-linux/',
);
credential(
  'threat-dragon',
  'badge',
  'Linux Foundation / OpenSSF',
  'Developing Secure Software (LFD121)',
  '0 zł',
  'Samodzielnie · 16–20 godz.',
  'Kurs z testem końcowym obejmuje m.in. projektowanie zabezpieczeń i modelowanie zagrożeń. Odznaka dotyczy dziedziny. Dodaj do niej model opracowany w Threat Dragon.',
  LF + 'training/developing-secure-software-lfd121/',
  {},
  true,
);
credential(
  'opentelemetry',
  'badge',
  'Linux Foundation',
  'Getting Started with OpenTelemetry (LFS148)',
  '0 zł',
  'Samodzielnie · 8–10 godz.',
  'Wstęp do obserwowalności aplikacji i standardu OpenTelemetry. Dobry sposób na ocenę przydatności technologii przed zakupem egzaminu OTCA.',
  LF + 'training/getting-started-with-opentelemetry-lfs148/',
);
credential(
  'moodle',
  'badge',
  'Moodle Academy',
  'Moodle Admin Basics',
  '0 zł',
  'Online · we własnym tempie',
  'Po ukończeniu wszystkich kursów programu otrzymasz bezpłatną odznakę za podstawy administracji Moodle. Program obejmuje m.in. konta, kursy i raporty. Opcjonalne zaświadczenie jest płatne. Odznaka dotyczy administratora platformy, a wyniki quizu pracowników dokumentujesz osobno.',
  'https://moodle.academy/course/view.php?id=60',
  { 'Opis programu i odznaki': 'https://moodle.academy/course/search.php?search=Moodle%20Admin%20Basics' },
);
credential(
  'juice-shop',
  'badge',
  'Linux Foundation',
  'Understanding the OWASP Top 10 Security Threats (SKF100)',
  '0 zł',
  'Samodzielnie · 12 godz.',
  'Kurs omawia ryzyko w aplikacjach WWW. To odznaka z zakresu bezpieczeństwa aplikacji. Wykorzystaj ją jako przygotowanie do prowadzenia zajęć dla zespołu.',
  LF + 'training/owasp-top-ten-security-threats-skf100/',
  {},
  true,
);
credential(
  'ciso-assistant',
  'badge',
  'Linux Foundation',
  'Cybersecurity Essentials (LFC108)',
  '0 zł',
  'Samodzielnie · 1 godz.',
  'Podstawy higieny cyfrowej do wykorzystania w szkoleniu wstępnym pracowników. To odznaka ogólna. Kompetencje GRC i obsługę CISO Assistant pokaż oddzielnie na przykładzie rejestru ryzyk.',
  LF + 'training/cybersecurity-essentials-lfc108/',
  {},
  true,
);
const tdf = 'https://www.documentfoundation.org/';
const libreInfo = {
  'Wymagania i opłaty (PDF)': tdf + 'media/tdf-certificationprerequisites-v3.pdf',
  'Tryb rozmowy': tdf + 'certification-qna/',
};
credential(
  'libreoffice',
  'exam',
  'The Document Foundation',
  'LibreOffice Certified Migration Professional',
  '0 zł',
  'Ocena portfolio i wideorozmowa po uzgodnieniu',
  'Dla osób prowadzących migracje. Przedstaw plan wdrożenia, testy zgodności i wyniki pilotażu. Komisja zatwierdza zgłoszenie i ocenia doświadczenie po angielsku. Poproś o sesję zdalną i potwierdź termin. Ścieżka dla osób bez wymaganej praktyki obejmuje co najmniej sześć miesięcy mentoringu. Dokument wymagań podaje obecnie brak opłat. Sprawdź warunki przy zgłoszeniu.',
  tdf + 'certification-program/',
  libreInfo,
);
credential(
  'libreoffice',
  'exam',
  'The Document Foundation',
  'LibreOffice Certified Professional Trainer',
  '0 zł',
  'Ocena portfolio i wideorozmowa po uzgodnieniu',
  'Dla trenerów prowadzących zajęcia grupowe. Przygotuj program, ćwiczenia i dowody przeprowadzonych szkoleń. Komisja zatwierdza zgłoszenie. Uzgodnij ocenę online w języku angielskim. Bez wymaganej praktyki przewidziano co najmniej sześć miesięcy mentoringu. Dokument wymagań podaje obecnie brak opłat. Potwierdź je przy zgłoszeniu.',
  tdf + 'certification-program/',
  libreInfo,
);
credential(
  'openproject',
  'course',
  'OpenProject GmbH',
  'OpenProject Certification',
  '750 EUR / os.',
  'Wideokonferencja · 3 godz.',
  'Szkolenie z certyfikatem potwierdzającym znajomość OpenProject. Organizator wymaga podstawowej praktyki. Sesja obejmuje konfigurację projektów, uprawnienia i pracę z modułami. Producent nie wymienia osobnego egzaminu. Opłata dotyczy szkolenia, a edycja Community jest bezpłatna.',
  'https://www.openproject.org/training-and-consulting/#certification',
);
const extra = {
  'step-ca':
    'W CV opisz projekt prywatnej infrastruktury klucza publicznego (PKI). Pokaż, jak szybko wykrywasz nieudane odnowienie i ile trwa przywrócenie usługi. Dołącz schemat zaufania i protokół testów bez kluczy prywatnych.',
  gophish:
    'Pokaż zanonimizowane podsumowanie ćwiczenia i sposób oceny efektów szkolenia. Dołącz uzasadnienie decyzji, czy stan utrzymania projektu pozwala na użycie go w firmie.',
  openaev:
    'Filigran Academy udostępnia ścieżkę OpenAEV 101 online. W CV opisz zakres ćwiczenia, za który odpowiadasz, oraz usprawnienia w obsłudze zgłoszeń.',
  pingcastle:
    'Pokaż, jak przełożyć wyniki przeglądu na decyzje o priorytetach. Do portfolio dołącz przykładowy raport bez nazw rzeczywistych domen, kont i klientów.',
  'atomic-red-team':
    'W CV opisz zakres oceny skuteczności detekcji. Jeśli odpowiadałeś za analizę raportu, wskaż poprawione reguły monitoringu i skrócenie czasu obsługi zgłoszeń.',
  borgbackup:
    'Pokaż protokół odtworzenia z datą i wynikiem próby. Dołącz dowód, że zastępca potrafi odzyskać dane na podstawie instrukcji bez ujawniania klucza.',
  'purple-knight':
    'Semperis i Hack The Box oferują ćwiczenie online Purple Knight w serii Sherlock. W CV możesz opisać je jako ukończone laboratorium i pokazać plan naprawczy.',
  ollama:
    'W portfolio rozdziel obsługę silnika, wybór licencji modelu i ocenę jakości odpowiedzi. Pokaż, które zadania można wykonać lokalnie i kiedy potrzebna jest weryfikacja przez człowieka.',
  scrcpy:
    'Dołącz do portfolio instrukcję dla pracownika i listę czynności zamykających sesję serwisową na telefonie.',
  powertoys:
    'Pokaż na koncie testowym, jak ograniczyć dostęp do wybranych funkcji. Opisz różnice między ustawieniem użytkownika a zasadą wymuszoną przez administratora.',
  rustdesk:
    'W CV wskaż wersję Server OSS. Do portfolio dołącz diagram połączeń, opis aktualizacji i warunki, w których pracownik może odmówić pomocy zdalnej.',
  'uptime-kuma':
    'Pokaż przykładową stronę statusu i oś czasu awarii. Wyjaśnij, jak odróżniasz awarię monitorowanej usługi od przerwy w działaniu samego monitoringu.',
  syncthing:
    'Opisz odłączenie utraconego urządzenia oraz odzyskanie pliku. Zaznacz, że usunięcie dostępu nie kasuje istniejących lokalnych kopii.',
  vaultwarden:
    'Dołącz protokół odtworzenia i zestawienie uprawnień do fikcyjnych kolekcji. W CV użyj nazwy Vaultwarden, żeby było jasne, który serwer utrzymywałeś.',
  netbox:
    'NetBox Labs oferuje bezpłatne wprowadzenie na żądanie i zajęcia wirtualne. W opisie tych zajęć nie potwierdzono egzaminu ani poświadczenia.',
  wazuh:
    'Wazuh oferuje czterodniowy kurs online z laboratorium (Essential od 1 800 USD). Publiczna oferta nie potwierdza egzaminu ani rodzaju dokumentu końcowego. Przed zakupem poproś o pisemne potwierdzenie.',
  glpi: 'W ofercie GLPI są kursy online. Przed zapisaniem się sprawdź język i poproś o warunki otrzymania dokumentu końcowego.',
  velociraptor:
    'Projekt udostępnia materiały treningowe i nagrania online. Potwierdzeniem umiejętności może być zanonimizowany raport ze szkoleniowego zbioru danych.',
  'proxmox-backup-server':
    'Kurs Proxmox VE obejmuje tematy kopii, ale jego zaświadczenie dotyczy VE. Dla PBS zachowaj oddzielny protokół odtworzenia.',
  tailscale:
    'W portfolio wyraźnie wymień klienta Tailscale i własny serwer Headscale. Taki projekt ma inny zakres niż obsługa zarządzanej usługi Tailscale.',
  authentik:
    'Zademonstruj przepływ logowania i odzyskania konta w otwartym wydaniu. Kurs z innego dostawcy tożsamości nie jest certyfikatem authentik.',
};
