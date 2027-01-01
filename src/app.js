const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const escapeHTML = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const icon = (name, size = 18) =>
  `<svg aria-hidden="true" class="i" width="${size}" height="${size}"><use href="#i-${name}"/></svg>`;
const link = (text, url) =>
  `<a href="${url}" rel="noopener noreferrer" target="_blank">${text} ${icon('arrow-up-right', 14)}</a>`;
const links = (refs) =>
  Object.entries(refs)
    .map(([label, url]) => link(label, url))
    .join('');
const repository = 'https://github.com/FilipCetnarowicz/cybersecurity-roadmaps';
const stamp = '30.12.2026–01.01.2027';
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('ł', 'l');
const byID = (id) => tools.find((t) => t.id === id);
// Skróty tematyczne zachowują grupę ECSO i oceny każdego narzędzia.
const staff = {
  id: 'pracownicy',
  title: 'Szkolenia pracowników',
  short: 'Szkolenia',
  icon: 'clipboard-check',
  simulations: ['gophish', 'openaev'],
  matches: (t) => t.id === 'moodle' || staff.simulations.includes(t.id),
};
const pki = {
  id: 'pki',
  title: 'Lokalne CA (PKI)',
  short: 'Lokalne CA',
  icon: 'badge-check',
  matches: (t) => t.id === 'step-ca' || t.id === 'freeipa',
};
const cloudflare = { id: 'cloudflare', title: 'Cloudflare', icon: 'cloud', matches: (t) => !!t.cloud };
const topics = [staff, pki, cloudflare];
const sections = [office, ...topics, ...groups];
const group = (id) => sections.find((g) => g.id === id);
const officeIDs = new Set(officeGroups.map((g) => g.id));
const inOffice = (t) => officeIDs.has(t.group);
function inCategory(t) {
  if (category === office.id) return inOffice(t);
  if (category === 'cloudflare' && cfPath) return t.cloud?.paths.includes(cfPath);
  const topic = topics.find((s) => s.id === category);
  if (topic) return topic.matches(t);
  return !category || category === t.group;
}
const officeAliases = {
  thunderbird: 'mozilla klient poczty imap kalendarze',
  roundcube: 'webmail poczta przez przeglądarkę klient poczty imap',
  mailcow: 'sogo webmail poczta firmowa serwer kalendarze grupowe',
  libreoffice: 'libre office word excel powerpoint odt ods odf dokumenty',
  onlyoffice: 'only office word excel powerpoint dokumenty ooxml',
  cryptpad: 'edytor online formularze współdzielenie dokumenty',
  nextcloud: 'chmura dysk sieciowy webdav drive synchronizacja next cloud',
  openmediavault: 'omv open media vault dysk sieciowy udziały samba',
  syncthing: 'sync folder offline',
  'paperless-ngx': 'papier skany faktury digitalizacja dms',
  jitsi: 'wideo wideokonferencje wideorozmowy',
  element: 'komunikator matrix synapse',
  bookstack: 'wiki intranet baza wiedzy',
  openproject: 'open project gantt planowanie',
  kanboard: 'kanban tablica',
  pdfarranger: 'pdf arranger łączenie pdfów',
  drawio: 'draw io diagrams.net schematy diagram',
};
const types = {
  exam: 'Egzamin online',
  course: 'Kurs z zaświadczeniem',
  badge: 'Odznaka online',
  lab: 'Portfolio',
};
const typeIcon = { exam: 'award', course: 'graduation-cap', badge: 'badge-check', lab: 'folder-open' };
const credentialLabel = (c) => (c.tool === 'libreoffice' ? 'Rozmowa online' : types[c.type]);
const levels = ['', 'Podstawy', 'Rozszerzenie', 'Specjalizacja'];
const metrics = [
  ['chart-no-axes-column', 'Popularność', 'blue'],
  ['shield-check', 'Uznanie w produkcji', 'teal'],
  ['briefcase-business', 'Wartość w CV', 'purple'],
];
const navs = [
  ['mapa', 'map', 'Roadmapa'],
  ['certyfikaty', 'award', 'Certyfikaty'],
  ['plan', 'bookmark', 'Mój plan'],
];
const stored = (key, defaultValue) => {
  try {
    return JSON.parse(localStorage.getItem('adminpath-' + key)) ?? defaultValue;
  } catch {
    return defaultValue;
  }
};
const persist = (key, data) => {
  try {
    localStorage.setItem('adminpath-' + key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
};
const stars = githubStars(stored, persist);
const starNumber = new Intl.NumberFormat('pl-PL', { useGrouping: 'always' });
const nameOrder = new Intl.Collator('pl', { sensitivity: 'base', numeric: true });
const listFields = [
  ['stars', 'star', 'Gwiazdki GitHub', 'gold'],
  ...metrics.map(([i, label, color], index) => [String(index + 1), i, label, color]),
  ['name', null, 'Nazwa', ''],
];
const preference = stored('list-order', {});
let order = listFields.some(([key]) => key === preference.key) ? preference.key : 'stars',
  ascending = preference.ascending === true;
function compareTools(a, b, key, asc) {
  const tie = nameOrder.compare(a.name, b.name);
  if (key === 'name') return asc ? tie : -tie;
  const value = (t) => (key === 'stars' ? stars.count(t) : t.scores[Number(key) - 1]);
  const x = value(a),
    y = value(b);
  if (x == null || y == null) return Number(x == null) - Number(y == null) || tie;
  return (asc ? x - y : y - x) || tie;
}
function sortList(key, focus) {
  ascending = order === key ? !ascending : key === 'name';
  order = key;
  persist('list-order', { key: order, ascending });
  results();
  $(focus)?.focus({ preventScroll: true });
}
function sortBar() {
  const direction = ascending ? 'rosnąco' : 'malejąco';
  const arrow =
    '<span class="sort-arrow ' + (ascending ? '' : 'down') + '">' + icon('arrow-up', 15) + '</span>';
  const buttons = listFields
    .map(([key, i, label, color]) => {
      const active = order === key;
      const hint =
        (active ? 'Teraz ' + direction + '. ' : '') +
        'Sortuj ' +
        ((active ? !ascending : key === 'name') ? 'rosnąco' : 'malejąco');
      return `<button class="${color}" data-order="${key}" aria-pressed="${active}" aria-label="${label} · ${hint}" title="${hint}">${i ? icon(i, 16) : ''}${label}${active ? arrow : ''}</button>`;
    })
    .join('');
  return `<div class="sort-bar" role="group" aria-label="Sortowanie listy zbiorczej"><span class="sort-caption">Sortuj</span>
    <div class="sort-buttons">${buttons}</div>
    <select aria-label="Sortuj listę według" id="list-field">${listFields.map(([key, , label]) => `<option value="${key}" ${key === order ? 'selected' : ''}>${label}</option>`).join('')}</select>
    <button class="control" data-direction aria-label="Teraz ${direction}. Sortuj ${ascending ? 'malejąco' : 'rosnąco'}">${arrow} ${direction}</button>
    <button class="sort-help" data-method aria-label="Jak czytać oceny?" title="Jak czytać oceny?">${icon('info', 17)}</button></div>`;
}
function starValue(t) {
  const value = stars.count(t);
  const title = t.github
    ? t.github + ' · ' + stars.date(t.github)
    : 'Brak porównywalnego repozytorium na GitHubie';
  return `<span class="star-value ${value == null ? 'missing' : ''}" title="${title}" aria-label="Gwiazdki GitHub · ${value ?? 'brak danych'} · ${title}">${icon('star', 16)}${value == null ? '—' : starNumber.format(value)}</span>`;
}
function starDetail(t) {
  if (!t.github) return '<p class="signal">Brak porównywalnego publicznego repozytorium na GitHubie.</p>';
  const source = link(t.github, 'https://github.com/' + t.github);
  const scope = {
    'cloudflare-tunnel': 'Otwarty łącznik cloudflared. Licznik dotyczy tylko klienta.',
    tux: 'Jądro Linux',
    proxmox: 'Kopia kodu panelu i API',
    'proxmox-backup-server': 'Kopia kodu serwera i klienta',
    freeipa: 'Kopia repozytorium FreeIPA',
    samba: 'Kopia repozytorium Samba',
    wireguard: 'Kopia kodu wireguard-tools',
    postgresql: 'Kopia repozytorium PostgreSQL',
    tailscale: 'Serwer Headscale',
    rustdesk: 'Klient RustDesk',
    postfix: 'Serwer Dovecot',
    thunderbird: 'Repozytorium klienta na komputery',
    libreoffice: 'Kopia kodu pakietu LibreOffice',
    element: 'Klient Element Web',
    mailcow: 'Zestaw mailcow-dockerized',
    drawio: 'Aplikacja draw.io Desktop',
  }[t.id];
  return `<p class="signal">${starValue(t)} ${source} · ${stars.date(t.github)}${scope ? '<br>' + scope : ''}</p>`;
}
function combinedList(items) {
  const title = category ? group(category).title : view === 'plan' ? 'Mój plan' : 'Wszystkie kategorie';
  const rows = items
    .sort((a, b) => compareTools(a, b, order, ascending))
    .map(
      (t) =>
        `<div class="row ${group(t.group).color}">${card(t)}${t.id === expanded ? details(t) : ''}</div>`,
    )
    .join('');
  return `${sortBar()}<section class="board list" aria-label="Lista zbiorcza" data-sorted="${order}">
    <div class="list-header"><h2>${title} <span>${items.length}</span></h2>
      <span id="star-update" role="status">${stars.status()}</span>
      <button class="control" data-refresh-stars ${stars.busy ? 'disabled' : ''} title="Pobierz liczby gwiazdek dla wszystkich repozytoriów (${stars.size})">${icon('github', 17)}Odśwież gwiazdki</button>
    </div>${rows}</section>`;
}
async function refreshStars() {
  if (stars.busy) return;
  await stars.refresh(() => {
    const status = $('#star-update');
    if (!status) return;
    status.textContent = stars.status();
    $('[data-refresh-stars]').disabled = true;
  });
  if (view === 'certyfikaty') return;
  // Podczas pobierania można nadal zmieniać filtry i czytać karty. Zachowaj widoczną pozycję.
  const anchor = $$('.tool, .details').find((el) => {
    const rect = el.getBoundingClientRect();
    return rect.top < 0 && rect.bottom > 0;
  });
  const top = anchor?.getBoundingClientRect().top;
  const focus = document.activeElement;
  const activeId = focus?.closest('.tool')?.id;
  results();
  if (anchor) window.scrollBy(0, document.getElementById(anchor.id).getBoundingClientRect().top - top);
  if (activeId)
    document
      .getElementById(activeId)
      ?.querySelector(focus.matches('.save') ? '.save' : '.tool-face')
      ?.focus({ preventScroll: true });
}

const filters = () => ({ type: '', level: '', cost: '', direct: false, software: false, done: '', sort: '' });
const current = () => navs.find((n) => n[0] === location.hash.slice(1))?.[0] || 'mapa';
const restoredIDs = (key) => {
  const values = stored(key, []);
  return new Set(Array.isArray(values) ? values.filter(byID) : []);
};
const saved = restoredIDs('saved'),
  done = restoredIDs('done');
let view = current(),
  category = '',
  cfPath = '',
  officeExpanded = true,
  q = '',
  f = filters(),
  mode = stored('mode', 'map') === 'list' ? 'list' : 'map',
  expanded = '',
  lastFocus = null,
  toastTimer;
const modal = $('#modal');
const diagram = () => mode === 'map' && view !== 'certyfikaty';
const courseList = (id) => credentials.filter((c) => c.tool === id);
const amount = (n, one, few, many) =>
  n + ' ' + (n === 1 ? one : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? few : many);
const toolCount = (n) => amount(n, 'narzędzie', 'narzędzia', 'narzędzi');
const examCount = (n) => amount(n, 'certyfikacja', 'certyfikacje', 'certyfikacji');
const isNarrow = matchMedia('(max-width: 720px)');
const baseList = () =>
  view === 'certyfikaty' ? credentials : view === 'plan' ? tools.filter((t) => saved.has(t.id)) : tools;
const ofTool = (row) => (row.tool ? byID(row.tool) : row);
function matches(c) {
  return (
    (!f.direct || !c.related) &&
    (!f.type || f.type === c.type) &&
    (!f.cost || (f.cost === 'free') === (c.price === '0 zł'))
  );
}
function filtered() {
  const tokens = normalize(q.trim()).split(/\s+/);
  return baseList().filter((row) => {
    const t = ofTool(row),
      g = group(t.group),
      cs = row.tool ? [row] : courseList(t.id);
    if (
      !inCategory(t) ||
      (f.level && Number(f.level) !== t.level) ||
      (f.software && !t.oss) ||
      (f.done && (f.done === 'yes') !== done.has(t.id))
    )
      return false;
    if (f.type === 'lab') {
      if (cs.length || f.cost) return false;
    } else if ((f.direct || f.type || f.cost) && !cs.some(matches)) return false;
    const hay = normalize(
      [
        t.name,
        t.id,
        t.role,
        t.license,
        t.cloud ? 'cloud flare chmura cf ' + t.cloud.keywords : '',
        g.en || g.keywords,
        g.id,
        g.title,
        g.office ? 'biuro biurowe współpraca ' + (officeAliases[t.id] || '') : '',
        ...cs.flatMap((c) => [c.name, c.issuer]),
        t.id === 'openvas' ? 'greenbone gvm' : '',
        t.id === 'purple-knight' ? 'semperis purpleknight active directory entra id okta ispm' : '',
        t.id === 'pingcastle' ? 'ping castle netwrix active directory domena ispm' : '',
        staff.matches(t)
          ? 'szkolenia szkolenie dla pracowników pracownicy świadomość security awareness'
          : '',
        pki.matches(t)
          ? 'pki ca lokalne lokalny prywatne własny urząd centrum certyfikacji certyfikaty certyfikatów tls x509 x.509 certificate authority'
          : '',
        t.id === 'step-ca' ? 'smallstep stepca step ca acme https' : '',
        t.id === 'freeipa' ? 'free ipa dogtag certmonger katalog użytkowników linux red hat idm' : '',
        staff.simulations.includes(t.id)
          ? 'kampanie kampania kampanii phishingowe phishingowa phishingowych symulacja symulacje phishingu phishing e-mail'
          : '',
        t.id === 'moodle' ? 'lms e-learning quiz h5p' : '',
        t.id === 'atomic-red-team' ? 'atomicredteam mitre att&ck red canary' : '',
        t.id === 'borgbackup' ? 'borg backup archiwa' : '',
        t.id === 'vaultwarden' ? 'bitwarden' : '',
        t.id === 'powertoys' ? 'windows power toys' : '',
        t.id === 'rustdesk' ? 'pulpit zdalny pomoc zdalna' : '',
        t.id === 'uptime-kuma' ? 'uptimekuma' : '',
        t.id === 'ollama' ? 'llm sztuczna inteligencja' : '',
        t.id === 'veeam' ? 'backup' : '',
        t.id === 'tux' ? 'debian' : '',
        t.id === 'proxmox' ? 'pve' : '',
        t.id === 'proxmox-backup-server' ? 'pbs backup' : '',
        t.id === 'openaev' ? 'openbas' : '',
        t.id === 'wazuh' ? 'monitoring logi' : '',
      ].join(' '),
    );
    // Wyszukiwanie „step” nie powinno zwracać całej kategorii „dostęp”.
    return tokens.every((token) => {
      if (token === 'cf') return !!t.cloud;
      if (token === 'ca') return pki.matches(t);
      if (token === 'step') return /\bstep/.test(hay);
      return hay.includes(token);
    });
  });
}
function toast(text) {
  const el = $('#status');
  el.textContent = text;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 2700);
}
function header() {
  $('#nav').innerHTML = navs
    .map(
      ([id, i, name]) =>
        `<a href="#${id}" data-nav="${id}" ${view === id ? 'aria-current="page"' : ''}>${icon(i)}${name}${id === 'plan' && saved.size ? `<span class="counter">${saved.size}</span>` : ''}</a>`,
    )
    .join('');
  const dark = document.documentElement.classList.contains('dark');
  $('#actions').innerHTML =
    `<a href="${repository}" target="_blank" rel="noopener" title="Repozytorium na GitHubie" aria-label="Repozytorium na GitHubie">${icon('github', 21)}</a><span></span><button data-theme aria-label="Włącz tryb ${dark ? 'jasny' : 'ciemny'}" title="Tryb ${dark ? 'jasny' : 'ciemny'}">${icon(dark ? 'sun' : 'moon', 20)}</button>`;
  const [title, subtitle] = {
    mapa: [
      'Roadmapa administratora IT',
      'Open source, usługi chmurowe i certyfikaty online dla administratora małej firmy.',
    ],
    certyfikaty: [
      'Certyfikaty online',
      'Porównaj egzaminy, kursy z zaświadczeniem i odznaki dostępne z domu.',
    ],
    plan: ['Mój plan', 'Zapisane narzędzia i postępy są przechowywane w tej przeglądarce.'],
  }[view];
  document.title = title + ' · AdminPath';
  const completed = [...saved].filter((id) => done.has(id)).length;
  const stats =
    view === 'mapa'
      ? [
          ['box', toolCount(tools.length)],
          ['layers', '12 kategorii ECSO'],
          ['award', examCount(credentials.filter((c) => c.type === 'exam').length) + ' online'],
        ]
      : view === 'plan'
        ? [
            ['bookmark', toolCount(saved.size)],
            ['circle-check', completed + ' z ' + saved.size + ' ukończonych'],
          ]
        : [
            ['award', examCount(credentials.filter((c) => c.type === 'exam').length)],
            ['graduation-cap', credentials.filter((c) => c.type === 'course').length + ' kursy'],
            ['badge-check', credentials.filter((c) => c.type === 'badge').length + ' bezpłatnych odznak'],
          ];
  $('#heading').innerHTML =
    `<h1>${title}</h1><p>${subtitle}</p><div class="stats ${view}">${stats.map(([i, s]) => `<span>${icon(i, 17)}${s}</span>`).join('')}${view === 'mapa' ? '<button data-start>Plan na 12 tygodni ' + icon('arrow-right', 15) + '</button>' : ''}</div>`;
  $('#special').innerHTML =
    view === 'certyfikaty'
      ? `<div class="banner"><span>${icon('route', 22)}<b>Proponowana kolejność</b></span> <div>LFCS ${icon('arrow-right', 16)} Zabbix ZCS ${icon('arrow-right', 16)} Ansible EX294</div><button data-start>Dlaczego ta kolejność? ${icon('chevron-right', 16)}</button></div>`
      : view === 'plan' && saved.size
        ? `<div class="banner progress"><span>${icon('circle-check', 21)}<b>Postęp ${Math.round((completed * 100) / saved.size)}%</b></span><progress max="${saved.size}" value="${completed}"></progress><button data-export>${icon('download', 16)} Pobierz plan</button></div>`
        : '';
}
function categories() {
  const counts = baseList().reduce((n, r) => {
    const k = ofTool(r).group;
    n[k] = (n[k] || 0) + 1;
    return n;
  }, {});
  function cat(id, i, name, n) {
    return `<button data-cat="${id}" aria-pressed="${category === id}" ${!n && id ? 'disabled' : ''}>${icon(i, 17)}<span>${name}</span><small>${n}</small></button>`;
  }
  const rows = (arr) => arr.map((g) => cat(g.id, g.icon, g.title, counts[g.id] || 0)).join('');
  const officeCount = baseList().filter((r) => inOffice(ofTool(r))).length;
  const officeMenu = officeCount
    ? `<div class="office-menu">
    <div class="office-title">${cat(office.id, office.icon, office.title, officeCount)}
      <button data-fold-office aria-label="Kategorie biurowe" aria-expanded="${officeExpanded}">${icon('chevron-down', 16)}</button>
    </div>
    <div class="office-rows" ${officeExpanded ? '' : 'hidden'}>${rows(officeGroups)}</div>
  </div>`
    : '';
  return `<div class="cat-title">Kategorie</div>${cat('', 'layout-grid', 'Wszystkie', baseList().length)}
 ${view === 'mapa' ? topics.map((t) => cat(t.id, t.icon, t.title, tools.filter(t.matches).length)).join('') : ''}
 ${rows(groups.filter((g) => !g.page && !g.office))}
 ${officeMenu}
 <div class="rule"></div><div class="cat-source">${link('ECSO / Cyberhive', taxonomy)}</div>
 ${rows(groups.filter((g) => g.page))}`;
}
function bar() {
  const num = Object.values(f).filter(Boolean).length;
  $('#bar').innerHTML =
    `<label class="query">${icon('search', 19)}<input type="search" id="query" aria-label="Wyszukaj narzędzie lub certyfikat" autocomplete="off" placeholder="Szukaj narzędzia lub certyfikatu…" value="${escapeHTML(q)}"><kbd>/</kbd></label>
 <button class="control mobile-cats" data-cats>${icon('layers')} ${category === office.id ? 'Biuro' : category ? group(category).short || group(category).title : 'Kategorie'}</button>
 <button class="control filter ${num ? 'has-filter' : ''}" data-filter>${icon('sliders-horizontal', 17)} Filtry${num ? ` <span class="counter">${num}</span>` : ''}</button>
 ${view !== 'certyfikaty' ? `<div class="seg" role="group" aria-label="Widok"><button data-mode="map" aria-label="Mapa" title="Widok mapy" aria-pressed="${mode === 'map'}">${icon('network', 17)}Mapa</button><button data-mode="list" aria-label="Lista zbiorcza" title="Lista zbiorcza z sortowaniem i gwiazdkami GitHuba" aria-pressed="${mode === 'list'}">${icon('list', 18)}Lista<span class="full-label">zbiorcza</span></button></div>` : '<button class="control" data-method>' + icon('info', 17) + ' O danych</button>'}`;
}
function legend() {
  return `<div class="legend">${metrics.map(([i, s, c]) => `<span class="${c}">${icon(i, 17)} ${s}</span>`).join('')}<button data-method aria-label="Jak czytać oceny?">${icon('info', 16)}<span>Jak czytać oceny?</span></button></div>`;
}
function score(t) {
  return `<span class="scores">${metrics.map(([i, n, c], idx) => `<span aria-label="${n} ${t.scores[idx]} na 10" title="${n} · ${t.scores[idx]}/10" class="${c}" data-metric="${idx + 1}">${icon(i, 17)}${t.scores[idx]}</span>`).join('')}</span>`;
}
function badge(type, label = types[type]) {
  return `<span class="badge type-${type}">${icon(typeIcon[type], 15)}${label}</span>`;
}
const logo = (t) =>
  `<img class="logo logo-${t.id}" width="40" height="40" alt="" src="${brands[t.cloud ? 'cloudflare' : t.id]}">`;
function bookmark(t) {
  const on = saved.has(t.id),
    label = on ? 'Usuń z planu' : 'Dodaj do planu';
  return `<button class="save" data-save="${t.id}" aria-pressed="${on}" aria-label="${label} · ${t.name}" title="${label}">${icon('bookmark', 19)}</button>`;
}
function licenseTag(t) {
  if (t.cloud) return `<span class="non-oss cf-tag" title="Usługa chmurowa poza OSS">${t.cloud.limit}</span>`;
  if (t.paid) return '<span class="paid">Płatne</span>';
  if (t.id === 'pingcastle') return '<span class="non-oss">Tylko wewnętrznie</span>';
  return t.oss ? '' : '<span class="non-oss">0 zł · poza OSS</span>';
}
function card(t) {
  const cs = courseList(t.id),
    top = cs.find(matches) || cs[0],
    type = top?.type || 'lab',
    open = expanded === t.id;
  const desc = top?.related
    ? type === 'badge'
      ? 'Odznaka pokrewna'
      : 'Egzamin pokrewny'
    : type === 'course'
      ? 'Kurs online'
      : top
        ? credentialLabel(top)
        : types.lab;
  return `<article id="card-${t.id}" class="tool ${open ? 'open' : ''} ${done.has(t.id) ? 'complete' : ''}">
 <button data-tool="${t.id}" class="tool-face" aria-expanded="${open}" ${open ? 'aria-controls="details"' : ''}>
 <span class="tool-main">${logo(t)}<span class="name"><strong>${t.name}</strong><span>${diagram() ? '' : group(t.group).title + ' · '}${t.role}</span></span></span>
 <span class="badges">${licenseTag(t)}${badge(type, desc)}${done.has(t.id) ? '<span class="finished" title="Ukończone" aria-label="Ukończone">' + icon('circle-check', 16) + '</span>' : ''}</span>
 <span class="tool-foot">${diagram() ? '' : starValue(t)}${score(t)}<span class="chev">${icon('chevron-down', 18)}</span></span></button>${bookmark(t)}</article>`;
}
function studyLink(t) {
  if (t.id !== 'zabbix') return '';
  const base =
    location.protocol === 'file:' ? 'https://filipcetnarowicz.github.io/cybersecurity-roadmaps/' : './';
  return `<a class="study-link primary" href="${base}zabbix/zabbix-roadmapa.html">${icon('route', 18)}Mapa nauki Zabbix ZCS${icon('arrow-right', 17)}</a>`;
}
function credentialRow(c, standalone = false) {
  const t = byID(c.tool);
  return `<article class="credential ${standalone ? 'standalone' : ''}">
 ${standalone ? `<div class="cert-label">${logo(t)}<span>${t.name} ${licenseTag(t)}</span>${bookmark(t)}</div>` : ''}
 <div class="mini">${badge(c.type, credentialLabel(c))}${c.related ? '<span class="related">Pokrewne</span>' : ''}<span>${c.issuer}</span></div>
 <h4>${c.name}</h4>
 <div class="conditions"><b>${icon('tag', 15)}${c.price}</b><span>${icon('clock', 15)}${c.format}</span></div>
 <p>${c.info}</p>${standalone ? studyLink(t) : ''}<div class="links">${link('Program i zapisy', c.url)}${links(c.more)}</div></article>`;
}
function details(t) {
  const cs = courseList(t.id),
    g = group(t.group);
  return `<section class="details" id="details" aria-label="Szczegóły · ${t.name}">
 <div class="detail-title"><div>${logo(t)}<h3>${t.name}</h3>${licenseTag(t)}</div><button data-close-card aria-label="Zwiń opis">${icon('x', 20)}</button></div>
 <div class="meta">${g.title} · ${levels[t.level]} · ${t.cloud ? 'Usługa chmurowa poza OSS' : t.oss ? 'Bezpłatne OSS · ' + t.license : t.license}</div>
 ${studyLink(t)}
 <div class="detail-body"><div><h4>Rola w firmie</h4><p>${t.why}</p>
 <div class="breakdown">${metrics.map(([i, s, c], k) => `<div class="${c}">${icon(i, 16)}${s}<b>${t.scores[k]}/10</b></div>`).join('')}</div>
 ${starDetail(t)}
 <div class="links">${link('Strona projektu', t.url)}${links(t.refs)}</div>
 <div class="proof"><h4>${icon('folder-open', 17)} Zadanie do portfolio</h4><p>${t.proof}</p></div>
 </div><div>${cloudOffer(t)}<h4>Jak potwierdzić umiejętności?</h4>
 ${cs.some((c) => c.related) && !cs.some((c) => !c.related) ? '<p>To ścieżka pokrewna. Nie potwierdzono odrębnego poświadczenia online dla tej edycji. W CV wpisz dokładną nazwę programu.</p>' : ''}
 ${cs.length ? cs.map((c) => credentialRow(c)).join('') : '<p>Nie potwierdzono ' + (t.cloud ? 'ogólnodostępnego poświadczenia online dla tej usługi. ' : 'poświadczenia online dla tej edycji. ') + (extra[t.id] || 'Pokaż opis wdrożenia i rezultat zadania z portfolio. W CV umieść je w sekcji projektów.') + '</p>'}
 </div></div>
 <div class="detail-bottom"><button class="control" data-save="${t.id}">${icon('bookmark', 16)}${saved.has(t.id) ? 'Usuń z planu' : 'Dodaj do planu'}</button>
 <button class="primary" data-done="${t.id}">${icon('check', 16)}${done.has(t.id) ? 'Cofnij ukończenie' : 'Oznacz jako ukończone'}</button>
 <button class="control" data-share="${t.id}">${icon('link', 16)} Kopiuj link</button>
 <button class="collapse" data-close-card>Zwiń ${icon('chevron-down', 16)}</button></div></section>`;
}
function officeGuide() {
  if (view !== 'mapa' || category !== office.id || q.trim() || f.type || f.cost || f.level || f.direct)
    return '';
  const remaining = officePack.filter((id) => !saved.has(id)).length;
  const links = officePack
    .map((id) => {
      const t = byID(id);
      return `<button data-jump="${id}" title="Przejdź do karty · ${t.name}">${logo(t)}<span>${t.name}</span>${icon('chevron-right', 14)}</button>`;
    })
    .join('');
  return `<section class="office-guide" aria-labelledby="office-heading">
    <div><h2 id="office-heading">Zestaw biurowy dla 50 osób</h2>
    <p>Jeśli firma ma już skrzynki pocztowe, zacznij od tych sześciu aplikacji. Thunderbird łączy się z obecną pocztą. Dla usług zespołowych zaplanuj własny serwer.</p></div>
    <div class="office-shortcuts">${links}</div>
    ${remaining ? `<button class="control" data-office-pack>${icon('bookmark', 16)} Dodaj do planu (${remaining})</button>` : `<a href="#plan" data-nav="plan">${icon('circle-check', 17)} Zestaw w planie ${icon('arrow-right', 16)}</a>`}
  </section>`;
}
const cfUsage = { seats: 50, storage: 10, writes: 0, reads: 0 };
const cfUsd = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function cfPriceResult() {
  const quote = cloudflareCosts(cfUsage);
  if (!quote) return '<span>Wpisz poprawne wartości w polach kalkulatora.</span>';
  return `<strong>${cfUsd.format(quote.total)} USD</strong><span>Zero Trust ${cfUsd.format(quote.zero)} · R2 ${cfUsd.format(quote.r2)}</span>`;
}
function cfSeatMessage() {
  const n = cfUsage.seats;
  if (!Number.isInteger(n)) return 'Wpisz liczbę osób od 0 do 10 000.';
  if (n > 50)
    return `Free zablokuje logowanie kolejnych osób. Symulacja zakłada świadome przejście na Pay-as-you-go dla całego zespołu (${n} × 7 USD). Cloudflare nie włączy tego planu automatycznie.`;
  return n === 50
    ? '50 z 50 miejsc Free. Ta sama osoba w Access i Gateway zajmuje jedno miejsce. Dodatkowy konsultant logujący się do Access potrzebuje kolejnego.'
    : `Wykorzystanie puli Free wynosi ${n} z 50 miejsc. Tę samą tożsamość w Access i Gateway policz tylko raz.`;
}
function cfInput(key, label, max, step = 1) {
  return `<label>${label}<input type="number" inputmode="${step === 1 ? 'numeric' : 'decimal'}" data-usage="${key}" min="0" max="${max}" step="${step}" required value="${cfUsage[key] ?? ''}"></label>`;
}
function cfGuide(items) {
  if (view !== 'mapa' || category !== 'cloudflare') return '';
  const path = cfPaths[cfPath];
  const choices = [['', 'Wszystkie'], ...Object.entries(cfPaths).map(([id, p]) => [id, p.title])];
  const links = (path?.start || ['dns', 'waf', 'access', 'tunnel', 'r2'])
    .map((id) => items.find((t) => t.id === 'cloudflare-' + id))
    .filter(Boolean)
    .map(
      (t) =>
        `<button data-jump="${t.id}">${t.name.replace(/^Cloudflare /, '')} ${icon('arrow-right', 14)}</button>`,
    )
    .join('');
  return `<section class="topic-guide cf-guide" aria-labelledby="cf-heading">
    <div class="cf-title"><img src="${brands.cloudflare}" width="42" height="24" alt=""><h2 id="cf-heading">Cloudflare w małej firmie</h2><span>Chmura poza OSS</span></div>
    <div class="cf-tabs" role="group" aria-label="Zastosowanie usług Cloudflare">${choices.map(([id, label]) => `<button data-cf-path="${id}" aria-pressed="${cfPath === id}">${label}</button>`).join('')}</div>
    <p>${path?.intro || 'Do ochrony strony zacznij od DNS i WAF. Do zdalnego dostępu do portalu pracowników połącz Access z Tunnel. Jeśli potrzebujesz drugiej lokalizacji na kopie, sprawdź koszt R2.'}</p>
    ${links ? `<div class="cf-shortcuts">Przejdź do karty ${links}</div>` : ''}
    <div class="cf-budget">
      <div class="cf-fields">
        <h3>${icon('tag', 17)} Koszt miesięczny<small>Zero Trust + R2 Standard</small></h3>
        ${cfInput('seats', 'Osoby w Zero Trust', 10000)}
        ${cfInput('storage', 'R2 · GB-mies.', 1000000, 'any')}
        <output id="cf-price" aria-label="Szacowany koszt miesięczny" aria-live="polite">${cfPriceResult()}</output>
      </div>
      <p id="cf-seats" aria-live="polite">${cfSeatMessage()}</p>
      <details id="cf-rates"${$('#cf-rates')?.open ? ' open' : ''}><summary>Stawki i liczba operacji R2</summary>
        <div class="cf-requests">${cfInput('writes', 'Operacje A / mies. (np. zapis)', 10000000000)}${cfInput('reads', 'Operacje B / mies. (np. odczyt)', 10000000000)}</div>
        <p>Wpisz liczbę operacji w sztukach. R2 Standard daje miesięcznie 10 GB-mies., 1 mln A i 10 mln B bez opłat. Powyżej limitu płacisz za rozpoczęte jednostki po 0,0185 USD za GB-mies., 4,50 USD za mln A i 0,36 USD za mln B. Transfer wychodzący z R2 jest darmowy. Średnią z dziennych szczytów zajętości policz ze wszystkimi wersjami kopii.</p>
        <p>Symulacja dla nowych subskrypcji od 1.01.2027, do 100 tys. zasobników R2. Wcześniejsze subskrypcje bez przerwy w usłudze zachowują stawkę 0,015 USD za GB-mies. do zmiany 15.03.2027. Ceny przed podatkami, bez domeny, serwerów i dodatków. Pula 50 osób obejmuje łącznie Access i Gateway. Przy 51 osobach plan za 7 USD za miejsce kosztuje 357 USD miesięcznie. Wpisz 0, jeśli nie używasz danej usługi.</p>
        <div class="links">${link('Cennik Zero Trust', cfZero)}${link('Liczenie miejsc', cfSeats)}${link('Cennik R2', cfR2)}</div>
      </details>
    </div>
    <details id="cf-client"${$('#cf-client')?.open ? ' open' : ''}><summary>Wdrożenie u klienta i ograniczenia planu Free</summary>
      <p><b>Konto klienta.</b> Poproś, aby klient sam założył konto, zachował dostęp właściciela i nadał Ci minimalne uprawnienia. Włączcie MFA. Rozliczaj pracę wdrożeniową. Bez wyraźnej pisemnej zgody Cloudflare warunki samoobsługowe wykluczają zakładanie kont w imieniu osób trzecich i odsprzedaż dostępu.</p>
      <p><b>Dane i ciągłość pracy.</b> Nie zbieraj ani nie przetwarzaj danych kart kredytowych na witrynach korzystających z usług Free. Uzgodnij zakres danych, warunki powierzenia i procedurę awaryjną. Zero Trust Free nie obejmuje gwarancji dostępności SLA. Przećwicz niezależny dostęp awaryjny do systemów krytycznych.</p>
      <div class="links">${link('Regulamin § 2.2.1', cfTerms)}${link('Nadawanie uprawnień', cfDocs + '/fundamentals/manage-members/manage/')}${link('Przetwarzanie danych', 'https://www.cloudflare.com/cloudflare-customer-dpa/')}</div>
    </details>
  </section>`;
}
function cloudOffer(t) {
  if (!t.cloud) return '';
  return `<div class="cf-offer"><h4>${icon('tag', 16)} Koszt i limity · ${cfReview}</h4>
    <p>${t.cloud.price}</p>
    ${category === 'cloudflare' ? '<button data-budget>Przejdź do kalkulatora ' + icon('arrow-up', 15) + '</button>' : '<a href="#cloudflare">Cloudflare · kalkulator i warunki dla firm ' + icon('arrow-right', 15) + '</a>'}
    </div>`;
}
function pkiGuide(items) {
  if (view !== 'mapa') return '';
  if (category === 'IAM')
    return `<a class="staff-link" href="#pki">${icon(pki.icon)} Lokalne centrum certyfikacji · step-ca i FreeIPA ${icon('arrow-right', 16)}</a>`;
  if (category !== pki.id) return '';
  const choices = [
    [
      'step-ca',
      'Chcę włączyć HTTPS w intranecie',
      'Zacznij tutaj, gdy potrzebujesz certyfikatów dla usług takich jak Nextcloud czy Zabbix. Protokół ACME pozwala zautomatyzować ich odnawianie.',
    ],
    [
      'freeipa',
      'Zarządzam już kontami w FreeIPA',
      'Jeśli w domenie działa wbudowany urząd Dogtag, użyj go do wystawiania certyfikatów hostom i usługom. Na Linuksie odnawianie możesz powierzyć usłudze certmonger.',
    ],
  ].filter(([id]) => items.some((t) => t.id === id));
  return `<section class="topic-guide pki-guide" aria-labelledby="pki-heading">
    <h2 id="pki-heading">Lokalne centrum certyfikacji dla małej firmy</h2>
    <p>Urząd certyfikacji (CA) to część infrastruktury klucza publicznego (PKI). Wystawia certyfikaty, dzięki którym przeglądarka może rozpoznać firmowy serwer. Na służbowych urządzeniach dodaj do zaufanych wyłącznie publiczny certyfikat główny firmy. Klucza prywatnego CA nigdy nie rozsyłaj.</p>
    <div class="pki-choices">${choices
      .map(
        ([id, title, text]) => `<div>
      <button data-jump="${id}">${logo(byID(id))}<span><b>${title}</b><span>${byID(id).name} ${icon('arrow-right', 15)}</span></span></button>
      <p>${text}</p></div>`,
      )
      .join('')}</div>
    <details${$('.pki-guide details')?.open ? ' open' : ''}><summary>Trzy próby przed wdrożeniem produkcyjnym</summary>
    <ol>
      <li><b>Zaufanie</b><p>Sprawdź nazwę serwera i łańcuch certyfikatów. Firmowy laptop powinien ufać usłudze. Urządzenie bez certyfikatu głównego firmy powinno wyświetlić ostrzeżenie.</p></li>
      <li><b>Odnowienie</b><p>Sprawdź, czy po odnowieniu serwer rzeczywiście pokazuje nowy certyfikat. Przetestuj alarm o zbliżającym się terminie ważności.</p></li>
      <li><b>Awaria</b><p>Odtwórz testowy urząd z chronionej kopii w odizolowanym środowisku. Zmierz czas przywrócenia usługi i przygotuj instrukcję dla zastępcy.</p></li>
    </ol>
    <p><b>Ważne przy step-ca.</b> Domyślne unieważnienie blokuje odnowienie danego certyfikatu. Klient może nadal go zaakceptować aż do wygaśnięcia. Dobierz czas ważności do ryzyka i sprawdź, kto może uzyskać kolejny certyfikat.</p></details>
  </section>`;
}
function staffGuide() {
  if (view !== 'mapa') return '';
  if (category === 'TRN' || category === 'OFFSEC')
    return `<a class="staff-link" href="#pracownicy">${icon(staff.icon)} Szkolenia pracowników i symulacje phishingu ${icon('arrow-right', 16)}</a>`;
  if (category !== staff.id) return '';
  return `<section class="topic-guide staff-guide" aria-labelledby="staff-heading">
    <h2 id="staff-heading">Jak nauczyć 50 osób rozpoznawać i zgłaszać phishing?</h2>
    <ol>
      <li><b>Wybierz jedną symulację</b><p>W OpenAEV CE przećwiczysz zgłoszenie i reakcję IT. Gophish skupia się na e-mailach. Sprawdź dostępność poprawek do Gophish, bo ostatnie wydanie pochodzi z 2022 r.</p></li>
      <li><b>Omów decyzje z zespołem</b><p>W Moodle z H5P pokaż, jak potwierdzić zmianę rachunku, dzwoniąc na znany wcześniej numer dostawcy. Wyjaśnij, gdzie zgłosić wątpliwości.</p></li>
      <li><b>Wróć do tematu po miesiącu</b><p>Porównaj odsetek zgłoszeń i czas odpowiedzi IT. Przekaż pracownikom, co udało się poprawić.</p></li>
    </ol>
    <details><summary>Przykładowy wynik i zasady prywatności</summary>
    <p>W fikcyjnej firmie przy pierwszym ćwiczeniu 12 z 50 osób zgłosiło problem, a przy kolejnym 21 z 50. To wzrost z 24% do 42%, czyli o 18 punktów procentowych. Samo ukończenie quizu nie mierzy gotowości do zgłoszenia.</p>
    <p>Uzgodnij zakres ćwiczenia z kierownictwem i osobą odpowiedzialną za ochronę danych. Nie zbieraj haseł. Pokazuj wyniki całej firmy bez nazwisk i rankingu pracowników.</p></details>
  </section>`;
}
function toolGroup(g, ts) {
  const per = isNarrow.matches ? 1 : 3;
  if (f.sort) ts.sort((a, b) => compareTools(a, b, f.sort, false));
  let rows = '';
  for (let i = 0; i < ts.length; ) {
    const n = per === 3 && ts.length - i === 4 ? 2 : per;
    const row = ts.slice(i, i + n),
      active = row.find((t) => t.id === expanded);
    rows += `<div class="row n${row.length}">${row.map(card).join('')}</div>${active ? details(active) : ''}`;
    i += n;
  }
  const source = g.page ? `<small>${g.id}</small>` : '';
  return `<section class="group ${g.color}" id="group-${g.id}"><h2><span>${icon(g.icon, 19)}${g.title}${source}</span></h2>
 ${category === g.id || category === office.id ? `<div class="intro-group">${g.intro} ${g.page ? link(g.en, taxonomy + '#page=' + g.page) : ''}</div>` : ''}
 ${g.id === 'DSP' && !category && view === 'mapa' && ts.some(cloudflare.matches) ? '<div class="intro-group"><a href="#cloudflare">Cloudflare dla firmy · limity i kalkulator kosztów ' + icon('arrow-right', 15) + '</a></div>' : ''}
 ${g.id === 'TRN' && !category && view === 'mapa' ? '<div class="intro-group"><a href="#pracownicy">Szkolenia pracowników i symulacje phishingu ' + icon('arrow-right', 15) + '</a></div>' : ''}
 ${g.id === 'IAM' && !category && view === 'mapa' && ts.some(pki.matches) ? '<div class="intro-group"><a href="#pki">Jak wybrać lokalny urząd certyfikacji? ' + icon('arrow-right', 15) + '</a></div>' : ''}
 <div class="branches">${rows}</div></section>`;
}
function results() {
  const items = filtered(),
    empty = view === 'plan' && !saved.size,
    isCert = view === 'certyfikaty';
  const any = category || q.trim() || Object.values(f).some(Boolean);
  $('#active').innerHTML = any
    ? `<span>${category ? group(category).title + ' · ' : ''}Wyniki (${items.length})</span><button data-clear>Wyczyść ${icon('x', 15)}</button>`
    : '';
  $('#count').textContent = 'Liczba wyników: ' + items.length;
  if (!items.length && category === 'cloudflare') {
    $('#results').innerHTML =
      cfGuide(items) +
      `<div class="blank"><h2>Brak pasujących usług</h2><p>${f.software ? 'Cloudflare to usługi chmurowe poza OSS, także z otwartym łącznikiem cloudflared. Wyłącz filtr OSS, by zobaczyć karty.' : 'Sprawdź wyszukiwanie i filtry. Dla kart Cloudflare dostępne są zadania do portfolio.'}</p><button class="primary" data-reset-cloud>Wyczyść filtry i wyszukiwanie</button></div>`;
    return;
  }
  if (!items.length) {
    $('#results').innerHTML =
      (category === 'TRN' || category === 'OFFSEC' ? staffGuide() : '') +
      `<div class="blank">${icon(empty ? 'bookmark' : 'search', 32)}<h2>${empty ? 'Zbuduj własny plan' : 'Brak wyników'}</h2><p>${empty ? 'Zapisuj wybrane narzędzia ikoną zakładki lub zacznij od zestawu dla małej firmy.' : 'Zmień zapytanie lub usuń wybrane filtry.'}</p><button class="primary" ${empty ? 'data-pack' : 'data-clear'}>${empty ? 'Dodaj zestaw startowy (8)' : 'Wyczyść wyszukiwanie i filtry'}</button>
  ${empty ? '<p>Linux, Proxmox VE, NetBox, Proxmox Backup Server, pfSense CE, Zabbix, Ansible i GLPI</p>' : ''}</div>`;
    return;
  }
  if (isCert) {
    $('#results').innerHTML =
      '<p class="fineprint">Podane ceny dotyczą potwierdzenia umiejętności. „Pokrewne” oznacza szerszy temat lub inną edycję produktu. Zakładka zapisuje narzędzie wraz z jego ścieżkami.</p><div class="catalog">' +
      items.map((c) => credentialRow(c, true)).join('') +
      '</div>';
    return;
  }
  const guide = officeGuide() + staffGuide() + pkiGuide(items) + cfGuide(items);
  if (!diagram()) {
    $('#results').innerHTML = guide + combinedList(items);
    return;
  }
  // Oddzielamy zastosowania biurowe od ścieżki administratora również na pełnej mapie.
  const tree = (sections) => {
    const body = sections
      .map((g) => {
        const ts = items.filter((t) => g.id === t.group);
        return ts.length ? toolGroup(g, ts) : '';
      })
      .join('');
    return body ? '<div class="board tree">' + body + '</div>' : '';
  };
  const adminTree = tree(groups.filter((g) => !g.office));
  const officeTree = tree(officeGroups);
  const divider =
    adminTree && officeTree
      ? `<div class="office-divider">
    <h2>${icon(office.icon, 20)} ${office.title}</h2>
    ${view === 'mapa' ? '<a href="#biuro">Zobacz zestaw biurowy ' + icon('arrow-right', 16) + '</a>' : ''}
  </div>`
      : '';
  $('#results').innerHTML = guide + legend() + adminTree + divider + officeTree;
}
function render() {
  header();
  $('#categories').innerHTML = categories();
  bar();
  results();
  $('.layout').classList.toggle('empty-plan', view === 'plan' && !saved.size);
  $('.end').innerHTML =
    view === 'plan'
      ? ''
      : '<button data-start>' +
        icon('route', 17) +
        ' Od czego zacząć?</button><button data-method>' +
        icon('info', 17) +
        ' Metodyka i źródła</button>';
}
function dialog(title, content) {
  lastFocus = document.activeElement;
  modal.innerHTML = `<div class="modal-header"><h2 id="modalName">${title}</h2><button aria-label="Zamknij" data-close>${icon('x', 21)}</button></div><div class="modal-body">${content}</div>`;
  modal.showModal();
  modal.scrollTop = 0;
}
function filterDialog() {
  const select = (key, label, options, first = 'Wszystkie') =>
    `<label class="field">${label}<select name="${key}"><option value="">${first}</option>${Object.entries(
      options,
    )
      .map(([v, s]) => `<option value="${v}" ${f[key] === v ? 'selected' : ''}>${s}</option>`)
      .join('')}</select></label>`;
  const available = { ...types, exam: 'Egzamin lub rozmowa online' };
  if (view === 'certyfikaty') delete available.lab;
  dialog(
    'Filtry',
    `<form id="filters">
 ${select('type', 'Sposób potwierdzenia', available)}
 ${select('cost', 'Koszt poświadczenia online', { free: 'Bezpłatne', paid: 'Płatne' }, 'Dowolny')}
 ${select('level', 'Etap nauki', { 1: 'Podstawy', 2: 'Rozszerzenie', 3: 'Specjalizacja' })}
 ${diagram() ? select('sort', 'Kolejność w kategorii', Object.fromEntries([...metrics.map((m, i) => [i + 1, m[1] + ' · malejąco']), ['stars', 'Gwiazdki GitHub · malejąco']]), 'Sugerowana kolejność nauki') : ''}
 ${view === 'plan' ? select('done', 'Status zadania', { yes: 'Ukończone', no: 'Do zrobienia' }) : ''}
 <label class="checkbox"><input type="checkbox" name="direct" ${f.direct ? 'checked' : ''}>Tylko poświadczenia bezpośrednio związane z narzędziem</label>
 <label class="checkbox"><input type="checkbox" name="software" ${f.software ? 'checked' : ''}>Tylko bezpłatne oprogramowanie OSS</label>
 <p class="hint">Filtr OSS ukrywa usługi Cloudflare, płatny backup Veeam, zamknięty Purple Knight oraz PingCastle Community, który jest bezpłatny tylko na własne potrzeby. Kursy i egzaminy rozlicza się osobno.</p>
 <div class="modal-foot"><button type="button" class="control" data-reset>Resetuj</button><button class="primary" type="submit">Zastosuj filtry</button></div></form>`,
  );
  const form = $('#filters');
  function handle() {
    form.cost.disabled = form.direct.disabled = form.type.value === 'lab';
    if (form.cost.disabled) {
      form.cost.value = '';
      form.direct.checked = false;
    }
  }
  form.type.onchange = handle;
  handle();
  form.onsubmit = (e) => {
    e.preventDefault();
    f = {
      ...filters(),
      ...Object.fromEntries(new FormData(form)),
      direct: form.direct.checked,
      software: form.software.checked,
    };
    modal.close();
    expanded = '';
    bar();
    results();
    $('[data-filter]').focus({ preventScroll: true });
  };
}
function method() {
  dialog(
    'Jak czytać mapę?',
    `<p>Mapa pomaga wybrać narzędzia do obsługi firmy zatrudniającej około 50 osób. Kolejność grup to propozycja nauki. Rozgałęzienia pokazują narzędzia z danego obszaru. Wybierz te, których potrzebuje klient.</p>
 <h3>Trzy niezależne oceny od 1 do 10</h3>
 <p>To oceny autorskie, bez pomiaru udziału w rynku ani badania ofert pracy. Na mapie porównujesz narzędzia wewnątrz kategorii. Lista zbiorcza pozwala posortować wszystkie wyniki według jednego kryterium. Oceny nadal odnoszą się do zastosowań w danej kategorii.</p>
 ${['Rozpoznawalność w danym obszarze, społeczność, dokumentacja i dostępność integracji.', 'Dojrzałość rozwiązania, utrzymanie wydań, ekosystem wsparcia i możliwość bezpiecznej eksploatacji. W grupie TRN oceniamy zastosowanie szkoleniowe.', 'Przydatność umiejętności w rekrutacji samodzielnego administratora, częstotliwość zadań i możliwość pokazania mierzalnego efektu. Oceniamy umiejętność, niezależnie od prestiżu dyplomu.'].map((d, i) => `<h4 class="${metrics[i][2]}">${icon(metrics[i][0], 18)}${metrics[i][1]}</h4><p>${d}</p>`).join('')}
 <p><b>1–3</b> niszowe zastosowanie · <b>4–6</b> zależne od środowiska · <b>7–8</b> mocna pozycja · <b>9–10</b> czołówka grupy.</p>
 <h3>Gwiazdki GitHuba</h3>
 <p>Gwiazdki pokazują zainteresowanie repozytorium. Liczba wdrożeń i ocena popularności w kategorii to odrębne informacje. Każda karta wskazuje źródło i datę odczytu. Dla zestawów liczymy jedno repozytorium, np. Headscale lub Dovecot. Kopie kodu na GitHubie, np. panel Proxmox VE, mogą mieć mniej gwiazdek. Kreska oznacza brak danych.</p>
 <p>W widoku listy wybierz „Odśwież gwiazdki”. Przeglądarka pobierze dane z publicznego API GitHuba i zapamięta je lokalnie. Jeśli GitHub ograniczy liczbę zapytań lub połączenie zostanie przerwane, przy brakujących odczytach pozostaną poprzednie wartości.</p>
 <h3>Poświadczenia i opłaty</h3>
 ${['Certyfikacja z egzaminem zdalnym. Przy LibreOffice komisja ocenia portfolio i prowadzi rozmowę online w uzgodnionym terminie.', 'Dokument ukończenia kursu online.', 'Odznaka za naukę online.', 'Nie potwierdzono poświadczenia online dla tej edycji. Karta zawiera zadanie pokazujące umiejętności.'].map((s, i) => `<p>${badge(Object.keys(types)[i])} ${s}</p>`).join('')}
 <p>Karta pokazuje jeden typ skrótowo. Rozwiń opis, aby zobaczyć wszystkie opcje. Poświadczenie pokrewne dotyczy innej edycji lub szerszej kompetencji. Brak potwierdzenia nie przesądza o braku ofert.</p>
 <p>Usługi Cloudflare są poza OSS, także przy zerowym koszcie w ramach limitu. Zakres planów i opłaty opisano w kartach. Purple Knight Community ma zamknięty kod i jest bezpłatny. PingCastle Community udostępnia kod, ale bezpłatna licencja obejmuje audyt własnej organizacji. Audyt klienta wymaga osobnej płatnej licencji. Veeam to płatny backup. Serwer, wsparcie, praca i egzaminy mogą kosztować. Przed zakupem sprawdź wersję egzaminu, cenę z VAT, język, wymagania sprzętowe i zdalne terminy w Polsce.</p>
 <h3>Taksonomia i źródła</h3>
 <p>„Szkolenia pracowników” łączą symulacje phishingu z testów zabezpieczeń (OFFSEC) i naukę w ramach szkoleń (TRN). Widok „Lokalne CA (PKI)” pokazuje narzędzia z kategorii ${link('Tożsamość i dostęp (IAM)', taxonomy + '#page=10')}. Każde narzędzie liczymy raz.</p>
 <p>${link('ECSO / The Cyberhive Europe', taxonomy + '#page=7')} wyłącza z taksonomii rozwiązania, których głównym celem jest ogólna obsługa IT lub praca w aplikacji (slajd 7). Dlatego Fundamenty IT, Obsługa IT oraz sześć grup w sekcji Biuro i współpraca są dodatkiem do 12 kategorii bezpieczeństwa. O przypisaniu decyduje główne zastosowanie. Przykładowo poczta należy do biura, a filtrowanie spamu do detekcji i reakcji.</p>
 <p>W każdej karcie znajdziesz stronę projektu, a przy poświadczeniu ofertę organizatora. Dane i ceny zebrano ${stamp}. Dostępność może się zmienić. ${link('Źródła i licencje', repository + '#źródła-i-licencje')}</p>`,
  );
}
function start() {
  dialog(
    'Od czego zacząć?',
    `<p>Wybierz po jednym rozwiązaniu do każdej potrzeby. Orientacyjny plan na 12 tygodni zakłada, że znasz podstawy sieci i możesz regularnie ćwiczyć. Terminy egzaminów dobierz po próbnych zadaniach.</p>
 <h3>01 · System i sieć · tygodnie 1–3</h3><p>Postaw serwer Linux, przygotuj podział sieci w pfSense CE i udokumentuj adresację w NetBox. Zacznij od <b>LFCS</b>, bo praktyczny egzamin sprawdza działania wspólne dla wielu usług.</p>
 <h3>02 · Ciągłość pracy · tygodnie 4–6</h3><p>Uruchom aplikację w Proxmox VE i odtwórz ją z PBS na oddzielnym hoście. Pokaż właścicielowi firmy, ile danych może utracić (RPO) i jak długo poczeka na powrót usługi (RTO). Ustal też sposób zarządzania kontami i MFA.</p>
 <h3>03 · Monitoring · tygodnie 7–9</h3><p>Połącz Zabbix ze zgłoszeniami GLPI. Dopilnuj, by brak kopii skutkował przypisanym zadaniem. <b>ZCS</b> potwierdzi znajomość narzędzia w codziennej obsłudze.</p>
 <h3>04 · Powtarzalność · tygodnie 10–12</h3><p>Użyj Ansible do ujednolicenia konfiguracji. Zapisz wynik testu na dwóch hostach, schemat zmiany i plan odwrotu. <b>EX294</b> warto zdawać po nabraniu praktyki. To egzamin w środowisku Red Hat.</p>
 <p>Przy ograniczonym budżecie zacznij od darmowych odznak i portfolio. Zanonimizuj diagramy, dzienniki i raporty. Nie publikuj haseł, danych osobowych ani konfiguracji klientów.</p>
 <div class="modal-foot"><button class="primary" data-pack>${icon('bookmark', 16)} Dodaj 8 narzędzi do planu</button></div>`,
  );
}
function exportPlan() {
  const lines = ['# Mój plan administratora IT', '', stamp, ''];
  for (const g of groups) {
    const ts = tools.filter((t) => saved.has(t.id) && t.group === g.id);
    if (!ts.length) continue;
    lines.push('## ' + g.title, '');
    for (const t of ts) {
      lines.push(`- [${done.has(t.id) ? 'x' : ' '}] [${t.name}](${t.url}) — ${t.license}`, '  - ' + t.proof);
      if (t.cloud)
        lines.push(
          '  - Koszt i limity (' + cfReview + ') · ' + t.cloud.price,
          '  - ' +
            Object.entries(t.refs)
              .map(([label, url]) => '[' + label + '](' + url + ')')
              .join(' · '),
        );
      for (const c of courseList(t.id))
        lines.push(
          '  - [' +
            c.name +
            '](' +
            c.url +
            ') · ' +
            credentialLabel(c) +
            ' · ' +
            c.price +
            (c.related ? ' · pokrewne' : ''),
        );
    }
    lines.push('');
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' }));
  a.download = 'adminpath-plan.md';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function clear() {
  category = '';
  cfPath = '';
  f = filters();
  expanded = '';
  q = '';
}
function mapRoute() {
  if (category === 'cloudflare' && cfPath) return '#cloudflare/' + cfPath;
  if (category === office.id) return '#biuro';
  if (officeIDs.has(category)) return '#biuro/' + category;
  if (topics.some((s) => s.id === category)) return '#' + category;
  return mode === 'list' ? '#lista' : '#mapa';
}
function change(page) {
  clear();
  view = page;
  const route = page === 'mapa' && mode === 'list' ? '#lista' : '#' + page;
  if (location.hash !== route) history.pushState(null, '', route);
  render();
  window.scrollTo(0, 0);
}
function persistPlan() {
  const ok = persist('saved', [...saved]) && persist('done', [...done]);
  if (!ok) toast('Przeglądarka zablokowała zapis. Plan działa tylko do zamknięcia strony.');
  return ok;
}
function setExpanded(id) {
  if (!id) return;
  expanded = expanded === id ? '' : id;
  results();
  const b = $('[data-tool="' + id + '"]');
  if (!b) return;
  if (view === 'mapa' && location.hash.startsWith('#karta/'))
    history.replaceState(null, '', expanded ? '#karta/' + expanded : diagram() ? '#mapa' : '#lista');
  b.focus({ preventScroll: true });
  if (
    b.getBoundingClientRect().top < 0 ||
    (expanded && $('#details').getBoundingClientRect().top > innerHeight - 200)
  )
    b.scrollIntoView({ block: 'start' });
}
document.addEventListener('change', (e) => {
  if (e.target.id === 'list-field') sortList(e.target.value, '#list-field');
});
document.addEventListener('input', (e) => {
  if (e.target.hasAttribute('data-usage')) {
    const field = e.target;
    cfUsage[field.dataset.usage] = field.validity.valid ? field.valueAsNumber : null;
    $('#cf-price').innerHTML = cfPriceResult();
    $('#cf-seats').textContent = cfSeatMessage();
  }
  if (e.target.id === 'query') {
    q = e.target.value;
    expanded = '';
    results();
  }
});
document.addEventListener('click', (event) => {
  const target = event.target.closest('button,a[data-nav]');
  if (!target || target.disabled) return;
  const d = target.dataset;
  if ('nav' in d) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    change(d.nav);
  } else if ('theme' in d) {
    const dark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('adminpath-theme', dark ? 'dark' : 'light');
    } catch {}
    header();
    $('[data-theme]').focus({ preventScroll: true });
  } else if ('foldOffice' in d) {
    officeExpanded = !officeExpanded;
    for (const button of $$('[data-fold-office]')) {
      button.setAttribute('aria-expanded', String(officeExpanded));
      button.closest('.office-menu').querySelector('.office-rows').hidden = !officeExpanded;
    }
  } else if ('budget' in d) {
    $('.cf-budget').scrollIntoView({ block: 'center' });
    $('[data-usage=seats]').focus({ preventScroll: true });
  } else if ('resetCloud' in d) {
    q = '';
    f = filters();
    render();
    $('#query').focus();
  } else if ('cfPath' in d) {
    cfPath = d.cfPath;
    expanded = '';
    history.replaceState(null, '', mapRoute());
    results();
    $('[data-cf-path="' + cfPath + '"]').focus({ preventScroll: true });
  } else if ('jump' in d) {
    if (expanded !== d.jump) setExpanded(d.jump);
    const card = $('#card-' + d.jump);
    card.scrollIntoView({ block: 'start' });
    card.querySelector('[data-tool]').focus({ preventScroll: true });
  } else if ('officePack' in d) {
    for (const id of officePack) saved.add(id);
    if (persistPlan()) toast('Zestaw biurowy jest w Twoim planie');
    change('plan');
  } else if ('tool' in d) setExpanded(d.tool);
  else if ('closeCard' in d) setExpanded(expanded);
  else if ('cat' in d) {
    if (modal.open) modal.close();
    category = d.cat;
    cfPath = '';
    if (category === office.id) officeExpanded = true;
    expanded = '';
    if (view === 'mapa') history.replaceState(null, '', mapRoute());
    render();
    if ($('.layout').getBoundingClientRect().top < 0) $('.layout').scrollIntoView();
    if (window.innerWidth > 1060)
      $('#categories [data-cat="' + category + '"]').focus({ preventScroll: true });
  } else if ('order' in d) sortList(d.order, '[data-order="' + d.order + '"]');
  else if ('direction' in d) sortList(order, '[data-direction]');
  else if ('refreshStars' in d) refreshStars();
  else if ('mode' in d) {
    mode = d.mode;
    if (mode === 'list') f.sort = '';
    if (view === 'mapa' && !location.hash.startsWith('#karta/')) history.replaceState(null, '', mapRoute());
    persist('mode', mode);
    bar();
    results();
    $('[data-mode="' + mode + '"]').focus({ preventScroll: true });
  } else if ('save' in d || 'done' in d) {
    const id = d.save || d.done,
      isSave = 'save' in d,
      wasSaved = saved.has(id);
    if (isSave) {
      if (wasSaved) {
        saved.delete(id);
        done.delete(id);
        if (view === 'plan') {
          if (id === expanded) expanded = '';
          if (!saved.size) clear();
        }
      } else saved.add(id);
    } else {
      saved.add(id);
      if (done.has(id)) done.delete(id);
      else done.add(id);
    }
    const message = isSave
      ? wasSaved
        ? 'Usunięto z planu'
        : 'Dodano do planu'
      : done.has(id)
        ? 'Zapisano ukończenie'
        : 'Cofnięto ukończenie';
    if (persistPlan()) toast(byID(id).name + ' · ' + message);
    const selector = '[data-' + (isSave ? 'save' : 'done') + '="' + id + '"]',
      pos = $$(selector).indexOf(target),
      y = target.getBoundingClientRect().top;
    render();
    const b = $$(selector)[pos];
    if (b) {
      b.focus({ preventScroll: true });
      window.scrollBy(0, b.getBoundingClientRect().top - y);
    }
  } else if ('share' in d) {
    const url = 'https://filipcetnarowicz.github.io/cybersecurity-roadmaps/#karta/' + d.share;
    const showLink = () => dialog('Link do karty', link(escapeHTML(url), url));
    if (!navigator.clipboard) showLink();
    else navigator.clipboard.writeText(url).then(() => toast('Skopiowano link do karty'), showLink);
  } else if ('filter' in d) filterDialog();
  else if ('cats' in d) dialog('Wybierz kategorię', '<div class="mobile-list">' + categories() + '</div>');
  else if ('reset' in d) {
    f = filters();
    modal.close();
    bar();
    results();
  } else if ('clear' in d) {
    clear();
    if (view === 'mapa') history.replaceState(null, '', mapRoute());
    render();
  } else if ('method' in d) method();
  else if ('start' in d) start();
  else if ('export' in d) exportPlan();
  else if ('pack' in d) {
    if (modal.open) modal.close();
    for (const id of [
      'tux',
      'proxmox',
      'netbox',
      'proxmox-backup-server',
      'pfsense',
      'zabbix',
      'ansible',
      'glpi',
    ])
      saved.add(id);
    if (persistPlan()) toast('Zestaw startowy jest w Twoim planie');
    change('plan');
  } else if ('close' in d) modal.close();
  else if (target.id === 'up') window.scrollTo(0, 0);
});
modal.addEventListener('click', (e) => {
  if (e.target === modal && e.clientX !== 0) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  }
});
modal.addEventListener('close', () => {
  if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
});
document.addEventListener('keydown', (e) => {
  if (modal.open) return;
  if (e.key === 'Escape' && expanded && e.target.id !== 'query') setExpanded(expanded);
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT' && !$('.empty-plan')) {
    e.preventDefault();
    $('#query').focus();
  }
});
isNarrow.addEventListener('change', results);
function restorePage() {
  clear();
  view = current();
  if (location.hash === '#lista') mode = 'list';
  else if (location.hash === '#mapa') mode = 'map';
  else if (topics.some((s) => '#' + s.id === location.hash)) category = location.hash.slice(1);
  else if (
    location.hash.startsWith('#cloudflare/') &&
    Object.hasOwn(cfPaths, location.hash.slice('#cloudflare/'.length))
  ) {
    category = 'cloudflare';
    cfPath = location.hash.slice('#cloudflare/'.length);
  } else if (location.hash === '#biuro') category = office.id;
  else if (location.hash.startsWith('#biuro/') && officeIDs.has(location.hash.slice(7)))
    category = location.hash.slice(7);
  if (category === office.id || officeIDs.has(category)) officeExpanded = true;
  const deep = location.hash.startsWith('#karta/') && byID(location.hash.slice(7));
  if (deep) expanded = deep.id;
  render();
  if (deep) $('#card-' + deep.id).scrollIntoView({ block: 'start' });
  else if (category) $('.layout').scrollIntoView({ block: 'start' });
  else window.scrollTo(0, 0);
}
window.addEventListener('hashchange', restorePage);
window.addEventListener(
  'scroll',
  () => {
    $('#up').hidden = window.scrollY < 700;
  },
  { passive: true },
);
$('#footer').innerHTML =
  '<span>AdminPath · Dane z ' +
  stamp +
  '</span><span>' +
  link('ECSO / Cyberhive', taxonomy) +
  link('GitHub', repository) +
  '</span>';
$('#up').innerHTML = icon('arrow-up');
restorePage();
