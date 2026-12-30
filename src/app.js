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
const stamp = '30.12.2026';
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('ł', 'l');
const byID = (id) => tools.find((t) => t.id === id);
const group = (id) => groups.find((g) => g.id === id);
const types = {
  exam: 'Egzamin online',
  course: 'Kurs z zaświadczeniem',
  badge: 'Odznaka online',
  lab: 'Portfolio',
};
const typeIcon = { exam: 'award', course: 'graduation-cap', badge: 'badge-check', lab: 'folder-open' };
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
      (category && category !== g.id) ||
      (f.level && Number(f.level) !== t.level) ||
      (f.software && t.paid) ||
      (f.done && (f.done === 'yes') !== done.has(t.id))
    )
      return false;
    if (f.type === 'lab') {
      if (cs.length || f.cost) return false;
    } else if ((f.direct || f.type || f.cost) && !cs.some(matches)) return false;
    const hay = normalize(
      [
        t.name,
        t.role,
        t.license,
        g.en,
        g.id,
        g.title,
        ...cs.flatMap((c) => [c.name, c.issuer]),
        t.id === 'openvas' ? 'greenbone gvm' : '',
        t.id === 'veeam' ? 'backup' : '',
        t.id === 'tux' ? 'debian' : '',
        t.id === 'proxmox' ? 'pve' : '',
        t.id === 'proxmox-backup-server' ? 'pbs backup' : '',
        t.id === 'openaev' ? 'openbas' : '',
        t.id === 'wazuh' ? 'monitoring logi' : '',
      ].join(' '),
    );
    return tokens.every((token) => hay.includes(token));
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
      'Narzędzia open source i certyfikaty online dla administratora firmy do 50 osób.',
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
  return `<div class="cat-title">Kategorie</div>${cat('', 'layout-grid', 'Wszystkie', baseList().length)}
 ${rows(groups.filter((g) => !g.page))}
 <div class="rule"></div><div class="cat-source">${link('ECSO / Cyberhive', taxonomy)}</div>
 ${rows(groups.filter((g) => g.page))}`;
}
function bar() {
  const num = Object.values(f).filter(Boolean).length;
  $('#bar').innerHTML =
    `<label class="query">${icon('search', 19)}<input type="search" id="query" aria-label="Wyszukaj narzędzie lub certyfikat" autocomplete="off" placeholder="Szukaj narzędzia lub certyfikatu…" value="${escapeHTML(q)}"><kbd>/</kbd></label>
 <button class="control mobile-cats" data-cats>${icon('layers')} ${category ? group(category).title : 'Kategorie'}</button>
 <button class="control filter ${num ? 'has-filter' : ''}" data-filter>${icon('sliders-horizontal', 17)} Filtry${num ? ` <span class="counter">${num}</span>` : ''}</button>
 ${view !== 'certyfikaty' ? `<div class="seg" role="group" aria-label="Widok"><button data-mode="map" title="Widok mapy" aria-pressed="${mode === 'map'}">${icon('network', 17)}Mapa</button><button data-mode="list" title="Widok listy" aria-pressed="${mode === 'list'}">${icon('list', 18)}Lista</button></div>` : '<button class="control" data-method>' + icon('info', 17) + ' O danych</button>'}`;
}
function legend() {
  return `<div class="legend">${metrics.map(([i, s, c]) => `<span class="${c}">${icon(i, 17)} ${s}</span>`).join('')}<button data-method aria-label="Jak czytać oceny?">${icon('info', 16)}<span>Jak czytać oceny?</span></button></div>`;
}
function score(t) {
  return `<span class="scores">${metrics.map(([i, n, c], idx) => `<span aria-label="${n} ${t.scores[idx]} na 10" title="${n} · ${t.scores[idx]}/10" class="${c}">${icon(i, 17)}${t.scores[idx]}</span>`).join('')}</span>`;
}
function badge(type, label = types[type]) {
  return `<span class="badge type-${type}">${icon(typeIcon[type], 15)}${label}</span>`;
}
const logo = (t) => `<img class="logo logo-${t.id}" width="40" height="40" alt="" src="${brands[t.id]}">`;
function bookmark(t) {
  const on = saved.has(t.id),
    label = on ? 'Usuń z planu' : 'Dodaj do planu';
  return `<button class="save" data-save="${t.id}" aria-pressed="${on}" aria-label="${label} · ${t.name}" title="${label}">${icon('bookmark', 19)}</button>`;
}
const priceTag = (t) => (t.paid ? '<span class="paid">Płatne</span>' : '');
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
      : types[type];
  return `<article id="card-${t.id}" class="tool ${open ? 'open' : ''} ${done.has(t.id) ? 'complete' : ''}">
 <button data-tool="${t.id}" class="tool-face" aria-expanded="${open}" ${open ? 'aria-controls="details"' : ''}>
 <span class="tool-main">${logo(t)}<span class="name"><strong>${t.name}</strong><span>${t.role}</span></span></span>
 <span class="badges">${priceTag(t)}${badge(type, desc)}${done.has(t.id) ? '<span class="finished" title="Ukończone" aria-label="Ukończone">' + icon('circle-check', 16) + '</span>' : ''}</span>
 <span class="tool-foot">${score(t)}<span class="chev">${icon('chevron-down', 18)}</span></span></button>${bookmark(t)}</article>`;
}
function studyLink(t) {
  if (t.id !== 'zabbix') return '';
  const base = location.protocol === 'file:' ? 'https://filipcetnarowicz.github.io/cybersecurity-roadmaps/' : './';
  return `<a class="study-link primary" href="${base}zabbix/zabbix-roadmapa.html">${icon('route', 18)}Mapa nauki Zabbix ZCS${icon('arrow-right', 17)}</a>`;
}
function credentialRow(c, standalone = false) {
  const t = byID(c.tool);
  return `<article class="credential ${standalone ? 'standalone' : ''}">
 ${standalone ? `<div class="cert-label">${logo(t)}<span>${t.name} ${priceTag(t)}</span>${bookmark(t)}</div>` : ''}
 <div class="mini">${badge(c.type)}${c.related ? '<span class="related">Pokrewne</span>' : ''}<span>${c.issuer}</span></div>
 <h4>${c.name}</h4>
 <div class="conditions"><b>${icon('tag', 15)}${c.price}</b><span>${icon('clock', 15)}${c.format}</span></div>
 <p>${c.info}</p>${standalone ? studyLink(t) : ''}<div class="links">${link('Program i zapisy', c.url)}${links(c.more)}</div></article>`;
}
function details(t) {
  const cs = courseList(t.id),
    g = group(t.group);
  return `<section class="details" id="details" aria-label="Szczegóły · ${t.name}">
 <div class="detail-title"><div>${logo(t)}<h3>${t.name}</h3>${priceTag(t)}</div><button data-close-card aria-label="Zwiń opis">${icon('x', 20)}</button></div>
 <div class="meta">${g.title} · ${levels[t.level]} · ${t.paid ? 'Licencja komercyjna' : 'Bezpłatne OSS · ' + t.license}</div>
 ${studyLink(t)}
 <div class="detail-body"><div><h4>Rola w firmie</h4><p>${t.why}</p>
 <div class="breakdown">${metrics.map(([i, s, c], k) => `<div class="${c}">${icon(i, 16)}${s}<b>${t.scores[k]}/10</b></div>`).join('')}</div>
 ${t.stars ? `<p class="signal">${icon('star', 15)} ${t.stars < 1 ? t.stars * 1000 : t.stars.toLocaleString('pl-PL') + ' tys.'} gwiazdek repozytorium${t.id === 'tailscale' ? ' Headscale' : ''} na GitHubie</p>` : ''}
 <div class="links">${link('Strona projektu', t.url)}${links(t.refs)}</div>
 <div class="proof"><h4>${icon('folder-open', 17)} Zadanie do portfolio</h4><p>${t.proof}</p></div>
 </div><div><h4>Jak potwierdzić umiejętności?</h4>
 ${cs.some((c) => c.related) && !cs.some((c) => !c.related) ? '<p>To ścieżka pokrewna. Nie potwierdzono odrębnego poświadczenia online dla tej edycji. W CV wpisz dokładną nazwę programu.</p>' : ''}
 ${cs.length ? cs.map((c) => credentialRow(c)).join('') : '<p>Nie potwierdzono poświadczenia online dla tej edycji. ' + (extra[t.id] || 'Pokaż opis wdrożenia i rezultat zadania z portfolio. W CV umieść je w sekcji projektów.') + '</p>'}
 </div></div>
 <div class="detail-bottom"><button class="control" data-save="${t.id}">${icon('bookmark', 16)}${saved.has(t.id) ? 'Usuń z planu' : 'Dodaj do planu'}</button>
 <button class="primary" data-done="${t.id}">${icon('check', 16)}${done.has(t.id) ? 'Cofnij ukończenie' : 'Oznacz jako ukończone'}</button>
 <button class="control" data-share="${t.id}">${icon('link', 16)} Kopiuj link</button>
 <button class="collapse" data-close-card>Zwiń ${icon('chevron-down', 16)}</button></div></section>`;
}
function toolGroup(g, ts) {
  const tree = diagram(),
    per = tree && !isNarrow.matches ? 3 : 1;
  if (f.sort) ts.sort((a, b) => b.scores[Number(f.sort) - 1] - a.scores[Number(f.sort) - 1]);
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
 ${category ? `<div class="intro-group">${g.intro} ${g.page ? link(g.en, taxonomy + '#page=' + g.page) : ''}</div>` : ''}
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
  if (!items.length) {
    $('#results').innerHTML =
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
  const body = groups
    .map((g) => {
      const ts = items.filter((t) => g.id === t.group);
      return ts.length ? toolGroup(g, ts) : '';
    })
    .join('');
  $('#results').innerHTML =
    legend() + '<div class="board ' + (diagram() ? 'tree' : 'list') + '">' + body + '</div>';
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
  const available = { ...types };
  if (view === 'certyfikaty') delete available.lab;
  dialog(
    'Filtry',
    `<form id="filters">
 ${select('type', 'Sposób potwierdzenia', available)}
 ${select('cost', 'Koszt poświadczenia online', { free: 'Bezpłatne', paid: 'Płatne' }, 'Dowolny')}
 ${select('level', 'Etap nauki', { 1: 'Podstawy', 2: 'Rozszerzenie', 3: 'Specjalizacja' })}
 ${view !== 'certyfikaty' ? select('sort', 'Kolejność w kategorii', Object.fromEntries(metrics.map((m, i) => [i + 1, m[1] + ' · malejąco'])), 'Sugerowana kolejność nauki') : ''}
 ${view === 'plan' ? select('done', 'Status zadania', { yes: 'Ukończone', no: 'Do zrobienia' }) : ''}
 <label class="checkbox"><input type="checkbox" name="direct" ${f.direct ? 'checked' : ''}>Tylko poświadczenia bezpośrednio związane z narzędziem</label>
 <label class="checkbox"><input type="checkbox" name="software" ${f.software ? 'checked' : ''}>Tylko bezpłatne oprogramowanie OSS</label>
 <p class="hint">Koszt kursu lub egzaminu jest niezależny od licencji programu. Tylko w kopiach zapasowych jest płatne oprogramowanie.</p>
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
 <p>To oceny autorskie, bez pomiaru udziału w rynku ani badania ofert pracy. Porównuj rozwiązania w obrębie jednej grupy i podobnego zastosowania. Wyników nie sumujemy.</p>
 ${['Rozpoznawalność w danym obszarze, społeczność, dokumentacja i dostępność integracji. Gwiazdki GitHub to osobny sygnał zainteresowania kodem. Nie przeliczamy ich na wdrożenia. Podano przybliżenia dla wskazanych repozytoriów, z pominięciem wybranych luster.', 'Dojrzałość rozwiązania, utrzymanie wydań, ekosystem wsparcia i możliwość bezpiecznej eksploatacji. W grupie TRN oceniamy zastosowanie szkoleniowe.', 'Przydatność umiejętności w rekrutacji samodzielnego administratora, częstotliwość zadań i możliwość pokazania mierzalnego efektu. Oceniamy umiejętność, niezależnie od prestiżu dyplomu.'].map((d, i) => `<h4 class="${metrics[i][2]}">${icon(metrics[i][0], 18)}${metrics[i][1]}</h4><p>${d}</p>`).join('')}
 <p><b>1–3</b> niszowe zastosowanie · <b>4–6</b> zależne od środowiska · <b>7–8</b> mocna pozycja · <b>9–10</b> czołówka grupy. Sortowanie działa osobno dla każdej grupy.</p>
 <h3>Poświadczenia i opłaty</h3>
 ${['Certyfikacja z egzaminem zdalnym. Praktyka i testy są opisane osobno.', 'Dokument ukończenia kursu online.', 'Odznaka za naukę online.', 'Nie potwierdzono poświadczenia online dla tej edycji. Karta zawiera zadanie pokazujące umiejętności.'].map((s, i) => `<p>${badge(Object.keys(types)[i])} ${s}</p>`).join('')}
 <p>Karta pokazuje jeden typ skrótowo. Rozwiń opis, aby zobaczyć wszystkie opcje. Poświadczenie pokrewne dotyczy innej edycji lub szerszej kompetencji. Brak potwierdzenia nie przesądza o braku ofert.</p>
 <p>Bezpłatność dotyczy wskazanego wydania oprogramowania. Serwer, wsparcie, praca i egzaminy mogą kosztować. Wyjątkiem jest wyraźnie oznaczony płatny backup Veeam. Przed zakupem sprawdź wersję egzaminu, cenę z VAT, język, wymagania sprzętowe i zdalne terminy w Polsce.</p>
 <h3>Taksonomia i źródła</h3>
 <p>${link('ECSO / The Cyberhive Europe', taxonomy + '#page=8')} definiuje 12 funkcjonalnych kategorii bezpieczeństwa (slajdy 8–20). Fundamenty IT i Usługi firmowe to dwa dodatki spoza taksonomii. Przypisania i oceny są niezależną interpretacją według głównego zastosowania w tej firmie.</p>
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
      for (const c of courseList(t.id))
        lines.push(
          '  - [' +
            c.name +
            '](' +
            c.url +
            ') · ' +
            types[c.type] +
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
  f = filters();
  expanded = '';
  q = '';
}
function change(page) {
  clear();
  view = page;
  if (location.hash !== '#' + page) history.pushState(null, '', '#' + page);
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
    history.replaceState(null, '', expanded ? '#karta/' + expanded : '#mapa');
  b.focus({ preventScroll: true });
  if (
    b.getBoundingClientRect().top < 0 ||
    (expanded && $('#details').getBoundingClientRect().top > innerHeight - 200)
  )
    b.scrollIntoView({ block: 'start' });
}
document.addEventListener('input', (e) => {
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
  } else if ('tool' in d) setExpanded(d.tool);
  else if ('closeCard' in d) setExpanded(expanded);
  else if ('cat' in d) {
    if (modal.open) modal.close();
    category = d.cat;
    expanded = '';
    render();
    if ($('.layout').getBoundingClientRect().top < 0) $('.layout').scrollIntoView();
    if (window.innerWidth > 1060)
      $('#categories [data-cat="' + category + '"]').focus({ preventScroll: true });
  } else if ('mode' in d) {
    mode = d.mode;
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
  const deep = location.hash.startsWith('#karta/') && byID(location.hash.slice(7));
  if (deep) expanded = deep.id;
  render();
  if (deep) $('#card-' + deep.id).scrollIntoView({ block: 'start' });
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
