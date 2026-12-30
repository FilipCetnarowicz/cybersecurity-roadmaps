const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const icon = (name, size = 18) =>
  `<svg class="ico" width="${size}" height="${size}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const escapeText = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const external = (label, url) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon('arrow-up-right', 16)}</a>`;
const clean = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('ł', 'l');
const pad = (n) => String(n).padStart(2, '0');
const lookup = (id) => topics.find((t) => t.id === id);
const parent = (t) => stages.find((s) => s.id === t.stage);
const statuses = { todo: 'Do zrobienia', doing: 'W trakcie', done: 'Ukończone' };
const key = 'zabbix-zcs-8.0-stan-v1',
  filename = 'zabbix-stan.json';
const dialog = $('#dialog');
const canLink =
  typeof window.showOpenFilePicker === 'function' && typeof window.showSaveFilePicker === 'function';
const emptyState = () => JSON.parse(JSON.stringify(initial));
let writeVersion = 0;
let state = emptyState(),
  view = 'map',
  active = '',
  toastID,
  auto = true,
  fileRef = null,
  writeChain = Promise.resolve(),
  pendingSave = 0,
  invalidLocal = false;
const record = (t) => state.items[t.id] || { status: 'todo', note: '' };
const completed = (ts) => ts.filter((t) => record(t).status === 'done').length;
const unanswered = () => questions.findIndex(([id]) => state.quiz[id] === undefined);
const points = () => questions.filter(([id, , , answer]) => state.quiz[id] === answer).length;
function validate(input) {
  const object = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
  if (
    !object(input) ||
    input.format !== initial.format ||
    input.version !== initial.version ||
    !object(input.items) ||
    !object(input.quiz)
  )
    throw Error('To nie jest zapis Zabbix ZCS 8.0 w obsługiwanej wersji.');
  const data = emptyState();
  for (const [id, value] of Object.entries(input.items)) {
    if (
      !lookup(id) ||
      !object(value) ||
      !Object.hasOwn(statuses, value.status) ||
      typeof value.status !== 'string' ||
      typeof value.note !== 'string' ||
      value.note.length > 3000
    )
      throw Error('Zapis ma nieznany temat lub błędną notatkę.');
    data.items[id] = { status: value.status, note: value.note };
  }
  for (const [id, choice] of Object.entries(input.quiz)) {
    const q = questions.find((row) => row[0] === id);
    if (!q || !Number.isInteger(choice) || choice < 0 || choice >= q[2].length)
      throw Error('Niepoprawny zapis odpowiedzi testu.');
    data.quiz[id] = choice;
  }
  return data;
}
try {
  const saved = localStorage.getItem(key);
  if (saved) state = validate(JSON.parse(saved));
  view = localStorage.getItem('zabbix-widok') === 'list' ? 'list' : 'map';
} catch {
  auto = false;
  invalidLocal = true;
}
function toast(text) {
  const element = $('#toast');
  element.textContent = text;
  element.classList.add('visible');
  clearTimeout(toastID);
  toastID = setTimeout(() => element.classList.remove('visible'), 2700);
}
function displaySave() {
  const msg = fileRef
    ? pendingSave
      ? 'Zapisywanie pliku…'
      : auto
        ? 'Zapis w pliku i przeglądarce'
        : 'Zapis tylko w pliku'
    : auto
      ? 'Zapis w przeglądarce'
      : 'Brak zapisu lokalnego';
  $('#local').innerHTML = icon(fileRef ? 'file-json' : auto ? 'check-check' : 'shield-alert', 15) + msg;
  $('#local').classList.toggle('warn', !auto);
}
function json() {
  return JSON.stringify(state, null, 2) + '\n';
}
function scheduleWrite() {
  const target = fileRef;
  if (!target) return;
  // Combine changes queued while the previous write was still in progress.
  const version = ++writeVersion;
  pendingSave++;
  displaySave();
  writeChain = writeChain
    .then(async () => {
      if (fileRef !== target || version !== writeVersion) return;
      const output = await target.createWritable();
      await output.write(json());
      await output.close();
    })
    .catch(() => {
      if (fileRef !== target) return;
      fileRef = null;
      const message = 'Zapis do pliku nie powiódł się. Pobierz kopię z menu zapisu.';
      if (dialog.open && $('[data-disconnect]')) fileError(Error(message));
      else if (dialog.open && $('#noteSave')) $('#noteSave').textContent = message;
      else toast(message);
    })
    .finally(() => {
      pendingSave--;
      displaySave();
    });
}
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    auto = true;
  } catch {
    auto = false;
  }
  invalidLocal = false;
  if (fileRef) scheduleWrite();
  displaySave();
}
function updateRecord(t, patch) {
  const next = { ...record(t), ...patch };
  if (next.status === 'todo' && !next.note) delete state.items[t.id];
  else state.items[t.id] = next;
  persist();
}
function setStatus(t, status) {
  updateRecord(t, { status });
  const button = document.activeElement,
    origin = button?.closest('.leaf')?.dataset.id;
  if (['todo', 'doing', 'done', 'left'].includes($('#filter').value)) render();
  else refresh();
  if (origin && !button.isConnected) $('[data-id="' + origin + '"] input')?.focus({ preventScroll: true });
}
function syncTheme() {
  const dark = document.documentElement.classList.contains('dark');
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon', 20);
  $('#theme').setAttribute('aria-label', dark ? 'Włącz tryb jasny' : 'Włącz tryb ciemny');
}
function selectedTopics() {
  const filter = $('#filter').value,
    terms = clean($('#search').value.trim()).split(/\s+/);
  return topics.filter((t) => {
    const r = record(t);
    const passed =
      filter === 'all' ||
      filter === r.status ||
      (filter === 'lab' && t.lab) ||
      (filter === 'notes' && r.note.trim()) ||
      (filter === 'left' && r.status !== 'done');
    const text = clean(
      [t.title, t.id, t.description, t.task, parent(t).title, r.note, t.lab ? 'laboratorium' : ''].join(' '),
    );
    return passed && terms.every((word) => text.includes(word));
  });
}
function leaf(t) {
  return `<div class="leaf ${t.lab ? 'lab' : ''}" data-id="${t.id}">
  <label class="tick"><input type="checkbox" aria-label="Ukończono · ${t.title}" data-check="${t.id}"><span>${icon('check', 15)}</span></label>
  <button class="open-topic" data-topic="${t.id}" aria-haspopup="dialog">${t.lab ? icon('flask-conical', 17) : ''}<span>${t.title}</span><i class="note-flag" hidden>${icon('notebook-pen', 14)}</i>${icon('chevron-right', 16)}</button></div>`;
}
function stageRow(stage, ts) {
  const n = stages.indexOf(stage) + 1;
  const mid = `<button class="hub" data-stage="${stage.id}" aria-haspopup="dialog"><span class="over">Etap ${pad(n)} <small></small></span><strong>${icon(stage.icon, 21)}${stage.title}</strong></button>`;
  const split = Math.ceil(ts.length / 2);
  return `<section class="stage ${n % 2 ? 'odd' : 'even'}" aria-label="Etap ${n}. ${stage.title}" id="etap-${stage.id}">
 ${mid}
 <div class="side left">${ts.slice(0, split).map(leaf).join('')}</div>
 <div class="side right">${ts.slice(split).map(leaf).join('')}</div></section>`;
}
function render() {
  const all = selectedTopics(),
    filtering = $('#search').value.trim() || $('#filter').value !== 'all';
  $('#mapa').className = view;
  $$('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  $('#results').innerHTML = filtering
    ? `<span>Liczba wyników <b>${all.length}</b> z ${topics.length}</span><button data-clear>Wyczyść ${icon('x', 15)}</button>`
    : '';
  let body = '';
  for (const stage of stages) {
    const ts = all.filter((t) => t.stage === stage.id);
    if (ts.length) body += stageRow(stage, ts);
  }
  const top = filtering ? '' : '<div class="start">' + icon('flag', 14) + ' START</div>';
  const end = filtering
    ? ''
    : `<div class="finish"><button data-test class="final">${icon('award', 26)}<span><b>Sprawdź się przed ZCS</b><small id="score"></small></span>${icon('arrow-right', 19)}</button>
 <button data-exam class="exam-link">Egzamin online ${icon('arrow-up-right', 16)}</button></div>`;
  $('#path').innerHTML = body
    ? top + body + end
    : `<div class="empty">${icon('search', 30)}<h2>Brak pasujących tematów</h2><button class="control" data-clear>Wyczyść filtry</button></div>`;
  refresh();
  connect();
}
function nextTopic(ts = topics) {
  return ts.find((t) => record(t).status === 'doing') || ts.find((t) => record(t).status !== 'done');
}
function refresh() {
  const n = completed(topics),
    percent = Math.round((n * 100) / topics.length);
  const busy = topics.filter((t) => record(t).status === 'doing').length;
  $('.doing-key').hidden = !busy;
  $('#amount').textContent = n + ' / ' + topics.length + ' tematów';
  $('#percent').textContent = percent + '%';
  $('progress').max = topics.length;
  $('progress').value = n;
  $('#finished').textContent =
    stages.filter((s) => completed(s.topics) === s.topics.length).length +
    ' / ' +
    stages.length +
    ' etapów' +
    (busy ? ' · ' + busy + ' w trakcie' : '');
  displaySave();
  $('#resume').innerHTML =
    (n === topics.length ? 'Sprawdź wiedzę' : n || busy ? 'Kontynuuj' : 'Rozpocznij') +
    icon('arrow-right', 17);
  $$('.leaf').forEach((el) => {
    const t = lookup(el.dataset.id),
      data = record(t),
      input = el.querySelector('input');
    el.dataset.status = data.status;
    input.checked = data.status === 'done';
    input.indeterminate = data.status === 'doing';
    el.querySelector('.note-flag').hidden = !data.note.trim();
    el.querySelector('button').setAttribute(
      'aria-label',
      t.title + ' · ' + statuses[data.status] + (t.lab ? ' · Laboratorium' : ''),
    );
  });
  $$('.hub').forEach((el) => {
    const s = stages.find((stage) => stage.id === el.dataset.stage);
    const count = completed(s.topics);
    el.classList.toggle('complete', count === s.topics.length);
    el.querySelector('small').innerHTML =
      count === s.topics.length ? icon('check', 14) + ' Gotowe' : count + ' / ' + s.topics.length;
  });
  if ($('#score'))
    $('#score').textContent =
      unanswered() < 0
        ? 'Twój wynik · ' + points() + ' / ' + questions.length
        : 'Test powtórkowy · ' + questions.length + ' pytań';
  requestAnimationFrame(connect);
}
function connect() {
  const svg = $('#wires'),
    base = $('#mapa').getBoundingClientRect();
  if (view === 'list' || !base.width || !base.height) {
    svg.innerHTML = '';
    return;
  }
  const narrow = window.matchMedia('(max-width:760px)').matches;
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return {
      x: r.x - base.x + r.width / 2,
      y: r.y - base.y + r.height / 2,
      l: r.left - base.left,
      r: r.right - base.left,
      b: r.bottom - base.top,
      t: r.top - base.top,
    };
  };
  const path = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  let html = '';
  const heads = $$('#path .start,#path .hub,#path .final').map(box);
  heads.forEach((current, i) => {
    if (i === 0) return;
    const prev = heads[i - 1],
      mid = (prev.b + current.t) / 2;
    if (narrow && current.t - prev.b > 50) {
      const x = 12;
      html += path(
        `M${prev.x} ${prev.b} V${prev.b + 10} Q${prev.x} ${prev.b + 18} ${prev.x - 8} ${prev.b + 18} H${x + 8} Q${x} ${prev.b + 18} ${x} ${prev.b + 26} V${current.t - 21} Q${x} ${current.t - 11} ${x + 10} ${current.t - 11} H${current.x - 8} Q${current.x} ${current.t - 11} ${current.x} ${current.t - 3} V${current.t}`,
        'spine',
      );
    } else {
      html += path(
        `M${prev.x} ${prev.b} C${prev.x} ${mid + 12},${current.x} ${mid - 12},${current.x} ${current.t - 4}`,
        'spine',
      );
      html += path(`M${current.x - 4.5} ${current.t - 9}l4.5 5 4.5-5`, 'spine');
    }
  });
  $$('.stage').forEach((section) => {
    const center = box(section.querySelector('.hub'));
    section.querySelectorAll('.leaf').forEach((el) => {
      const target = box(el);
      if (narrow) {
        html += path(`M12 ${target.y}H${target.l}`, 'branch');
        return;
      }
      const right = target.x > center.x,
        x1 = right ? center.r : center.l,
        x2 = right ? target.l : target.r,
        delta = x2 - x1;
      html += path(
        `M${x1} ${center.y} C${x1 + delta * 0.47} ${center.y},${x2 - delta * 0.53} ${target.y},${x2} ${target.y}`,
        'branch',
      );
    });
  });
  if (narrow) {
    const last = $$('.stage').at(-1);
    if (last && !$('.final')) {
      const a = box(last.querySelector('.hub')),
        b = box([...last.querySelectorAll('.leaf')].at(-1));
      html += path(`M${a.x} ${a.b}v18H12V${b.y}`, 'spine');
    }
  }
  svg.innerHTML = html;
}
function show(title, inner, options = {}) {
  const wasOpen = dialog.open;
  dialog.className = options.type || 'small';
  dialog.innerHTML = `<div class="modal-top"><span id="modal-heading">${title}</span><button data-close class="square" aria-label="Zamknij">${icon('x', 20)}</button></div>${inner}`;
  if (!wasOpen) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('[data-close]').focus({ preventScroll: true });
}
function openStage(s) {
  const next = nextTopic(s.topics);
  show(
    'Etap ' + pad(stages.indexOf(s) + 1) + ' / ' + stages.length,
    `<div class="body">
 <h2>${s.title}</h2><p>${s.goal}</p>
 <div class="row-info">Ukończone tematy <b>${completed(s.topics)} / ${s.topics.length}</b></div>
 <div class="overview">${s.topics.map((t) => `<button data-topic="${t.id}">${icon({ todo: 'circle', doing: 'circle-dashed', done: 'circle-check' }[record(t).status], 17)}${t.title}${icon('chevron-right', 16)}</button>`).join('')}</div>
 <p class="fine">Zakres kursu · dzień ${s.day} · ${external('Program ZCS', syllabus + '#program')}</p>
 ${next ? `<button class="primary wide" data-topic="${next.id}">Przejdź do tematu ${icon('arrow-right')}</button>` : ''}</div>`,
  );
}
function openTopic(t, locate = false) {
  active = t.id;
  if (locate) {
    if (!$('[data-id="' + t.id + '"]')) clearFilters();
    $('[data-id="' + t.id + '"]').scrollIntoView({ block: 'center' });
  }
  const s = parent(t),
    number = topics.indexOf(t) + 1,
    r = record(t);
  show(
    'Etap ' + pad(stages.indexOf(s) + 1) + ' · ' + s.title,
    `<div class="body">
 <div class="label ${t.lab ? 'violet' : ''}">${icon(t.lab ? 'flask-conical' : 'book-open', 15)}${t.lab ? 'Laboratorium' : 'Temat'} · ${pad(number)} / ${topics.length}</div>
 <h2>${t.title}</h2>
 <p>${t.description}</p>
 <h3>${icon('target')} Zadanie</h3><p>${t.task}</p>
 <div class="pass"><h3>${icon('circle-check')} Kiedy odhaczyć?</h3><p>${t.criterion}</p></div>
 <div class="doc">${external(t.id === 'laboratorium' ? 'Pobierz Zabbix 8.0' : 'Dokumentacja Zabbix 8.0', t.url)}</div>
 <label for="notes" class="notelabel">${icon('notebook-pen', 17)} Moje notatki</label>
 <textarea id="notes" maxlength="3000" rows="3" placeholder="Zapisz wnioski z ćwiczenia. Pomiń hasła i dane klientów."></textarea>
 <small id="noteSave"></small>
 </div>
 <div class="drawer-foot">
 <div class="status-pick" role="group" aria-label="Stan tematu">
 ${Object.entries(statuses)
   .map(
     ([v, label]) =>
       `<button aria-pressed="${v === r.status}" data-status="${v}">${icon({ todo: 'circle', doing: 'circle-dashed', done: 'circle-check' }[v], 16)}${label}</button>`,
   )
   .join('')}
 </div>
 <div class="nextprev"><button class="control" data-prev ${number === 1 ? 'disabled' : ''}>${icon('chevron-left', 16)} Poprzedni</button><button class="primary" data-next>${number === topics.length ? 'Przejdź do testu' : 'Następny temat'} ${icon('arrow-right', 16)}</button></div>
 </div>`,
    { type: 'drawer' },
  );
  $('#notes').value = r.note;
  $('#notes').addEventListener('input', (e) => {
    updateRecord(t, { note: e.target.value });
    $('#noteSave').textContent = auto
      ? 'Notatka zapisana w przeglądarce'
      : 'Pobierz plik, aby zachować notatkę';
    if ($('#filter').value === 'notes' || $('#search').value) render();
    else refresh();
  });
}
function exam() {
  show(
    'Certyfikacja online',
    `<div class="body"><h2>Zabbix Certified Specialist</h2>
 <p>Wersja 8.0 · bez formalnych wymagań wstępnych. Egzamin obejmuje architekturę, użytkowanie i konfigurację Zabbixa.</p>
 <div class="figures"><div><b>50</b>pytań</div><div><b>60 min</b>na test</div><div><b>80%</b>próg zaliczenia</div></div>
 <h3>Kurs online z egzaminem</h3><p>Wybierz sesję oznaczoną „Online”. Trzydniowe szkolenie organizowane przez Zabbix kosztuje według cennika 1 850 EUR bez VAT. Partnerzy mogą stosować własne ceny.</p>
 <div class="doc">${external('Program i zapisy na kurs', syllabus)}</div>
 <h3>Sam egzamin</h3><p>Cena katalogowa to 450 EUR. Przed zakupem samego egzaminu potwierdź u organizatora termin zdalny, wersję, język i cenę z podatkiem.</p>
 <div class="doc">${external('Zasady i ceny egzaminów', exams)} ${external('FAQ i próg zaliczenia', 'https://www.zabbix.com/training#faq')}</div>
 <p class="fine">Oferty sprawdzono 30.12.2026. Ukończenie tej roadmapy lub testu powtórkowego nie przyznaje certyfikatu ZCS.</p>
 <button data-test class="primary wide">Test powtórkowy ${icon('arrow-right')}</button></div>`,
  );
}
function quiz(index = unanswered()) {
  if (index === -1) {
    const missed = questions.filter(([id, , , a]) => state.quiz[id] !== a);
    show(
      'Podsumowanie testu',
      `<div class="body"><div class="label">${icon('award')} Powtórka ZCS</div><h2>${points()} / ${questions.length} poprawnych odpowiedzi</h2>
   <p>${missed.length ? 'Wróć do poniższych tematów i przejrzyj wyjaśnienia.' : 'Wszystkie odpowiedzi są poprawne. Powtórz ćwiczenia praktyczne przed egzaminem.'}</p>
   <div class="overview">${missed.map(([id]) => `<button data-topic="${id}" data-locate>${icon('book-open', 17)}${lookup(id).title}${icon('chevron-right', 16)}</button>`).join('')}</div>
   <p class="fine">To autorski test. Wynik nie stanowi oceny gotowości do oficjalnego egzaminu. Postęp tematów jest liczony oddzielnie.</p>
   <div class="buttons"><button class="control" data-q="0">Przejrzyj odpowiedzi</button><button class="primary" data-retry>Powtórz test</button></div><button class="textlink" data-exam>Informacje o egzaminie ${icon('arrow-right', 16)}</button></div>`,
    );
    return;
  }
  const [id, title, choices, correct, feedback] = questions[index],
    value = state.quiz[id],
    answered = value !== undefined;
  show(
    'Test powtórkowy · ' + (index + 1) + ' / ' + questions.length,
    `<div class="body quiz">
 <div class="label">Autorskie pytania · ZCS</div><h2>${title}</h2>
 <div class="answers">${choices.map((choice, j) => `<button data-answer="${j}" data-index="${index}" ${answered ? 'disabled' : ''} class="${answered ? (j === correct ? 'yes' : j === value ? 'wrong' : '') : ''}"><b>${'ABC'[j]}</b>${choice}${answered && j === value ? ' <small>Twój wybór</small>' : ''}</button>`).join('')}</div>
 ${answered ? `<div class="pass"><h3>${value === correct ? 'Dobra odpowiedź' : 'Poprawna odpowiedź to ' + 'ABC'[correct]}</h3><p>${feedback}</p></div>` : '<p class="fine">Wybierz jedną odpowiedź. Wynik zapisuje się po każdym pytaniu.</p>'}
 <div class="nextprev"><button ${index === 0 ? 'disabled' : ''} class="control" data-q="${index - 1}">Wstecz</button><button class="primary" ${answered ? '' : 'disabled'} data-q="${index === questions.length - 1 ? -1 : index + 1}">${index === questions.length - 1 ? 'Wynik' : 'Dalej'} ${icon('arrow-right', 17)}</button></div></div>`,
  );
}
function help() {
  show(
    'Jak korzystać z mapy?',
    `<div class="body">
 <h2>Od konfiguracji po egzamin</h2>
 <p>Środek mapy pokazuje 10 etapów nauki. W każdym etapie zacznij od tematów po lewej, a potem przejdź do prawej kolumny. Na telefonie tematy są ułożone jeden pod drugim.</p>
 <h3>${icon('square-check-big')} Odhaczaj umiejętności</h3>
 <p>Kliknij nazwę, żeby otworzyć zadanie i dokumentację. Zaznacz „W trakcie” przy rozpoczętej pracy. Kwadrat przy nazwie pozwala szybko ukończyć temat lub cofnąć zaznaczenie.</p>
 <h3>${icon('flask-conical')} Wykonaj 10 laboratoriów</h3>
 <p>Używaj odizolowanych maszyn i danych testowych. Fioletowe tematy kończą etap praktycznym sprawdzianem. Na końcu czeka krótki test z wyjaśnieniami.</p>
 <h3>${icon('save')} Zachowaj postęp</h3>
 <p>Stan i notatki zapisują się lokalnie, jeśli przeglądarka na to pozwala. Menu „Zapis postępu” pozwala pobrać i wczytać plik zabbix-stan.json. Zmiany na mapie ogólnej i w tej ścieżce są niezależne.</p>
 <p class="fine">Podział na etapy oraz ćwiczenia są autorskie. Źródłem tematów jest ${external('program kursu ZCS 8.0', syllabus + '#program')}. Kontrole bez agenta z pierwszego dnia umieszczono przy konfiguracji agenta.</p>
 <div class="buttons"><button class="control" data-exam>Egzamin ZCS</button><button class="primary" data-test>Test powtórkowy</button></div></div>`,
  );
}
function manage() {
  show(
    'Zapis postępu',
    `<div class="body">
 <h2>${completed(topics)} z ${topics.length} tematów ukończonych</h2>
 <p>${auto ? 'Postęp, notatki i odpowiedzi zapisują się automatycznie w tej przeglądarce.' : 'Zapis w przeglądarce jest niedostępny. Pobierz plik przed zamknięciem strony.'} Twoje dane nie trafiają do publicznego repozytorium.</p>
 <div class="file-actions">
 <button class="control" data-download>${icon('download')} Pobierz zabbix-stan.json</button>
 <button class="control" data-load>${icon('upload')} Wczytaj plik postępu</button>
 </div>
 ${
   canLink
     ? `<h3>${icon('folder-sync')} Zapis bezpośrednio do pliku</h3>
 <p>${fileRef ? 'Połączony plik · ' + escapeText(fileRef.name) : 'Możesz połączyć istniejący plik zabbix-stan.json lub utworzyć go obok HTML w lokalnym folderze zabbix. Połączenie działa do zamknięcia lub odświeżenia karty.'}</p>
 <div class="buttons">${fileRef ? '<button class="control" data-disconnect>Odłącz plik</button>' : '<button class="control" data-connect>Połącz istniejący</button><button class="control" data-create>Utwórz plik</button>'}</div>`
     : '<p class="fine">Aby przechować kopię obok strony, zapisz pobrany plik w folderze zabbix. W przeglądarkach z dostępem do systemu plików możesz również włączyć bezpośredni zapis.</p>'
 }
 <p class="fine">Przenosząc się na inne urządzenie, wczytaj swoją ostatnią kopię. Plik w repozytorium to pusty wzór. Nie publikuj pliku zawierającego prywatne notatki.</p>
 <button class="danger" data-reset>${icon('rotate-ccw', 16)} Wyzeruj postęp</button>
 </div>`,
  );
}
function download() {
  const url = URL.createObjectURL(new Blob([json()], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function confirmAction(title, text, label, action, risky = false) {
  show(
    title,
    `<div class="body"><p>${escapeText(text)}</p><div class="buttons"><button class="control" data-manage>Anuluj</button><button class="primary ${risky ? 'red' : ''}" id="confirm">${label}</button></div></div>`,
  );
  $('#confirm').onclick = action;
}
function fileError(error) {
  if (error.name === 'AbortError') return;
  show(
    'Nie udało się odczytać lub zapisać pliku',
    `<div class="body"><p>${escapeText(error.message)}</p><p>Bieżący postęp pozostaje dostępny na tej stronie.</p><button class="control wide" data-manage>Wróć do zapisu</button></div>`,
  );
}
async function load(file, handle = null) {
  if (!file || file.size > 2 * 1024 * 1024) throw Error('Wybierz zapis JSON mniejszy niż 2 MB.');
  let input;
  try {
    input = JSON.parse(await file.text());
  } catch {
    throw Error('Nie można odczytać danych JSON. Wybierz poprawny plik zabbix-stan.json.');
  }
  const next = validate(input);
  const size = Object.values(next.items).filter((r) => r.status === 'done').length;
  confirmAction(
    handle ? 'Połączyć i wczytać plik?' : 'Wczytać postęp?',
    `Plik ${file.name} zawiera ${size} ukończonych tematów, ${Object.values(next.items).filter((r) => r.note).length} notatek i ${Object.keys(next.quiz).length} odpowiedzi. Zastąpi obecny stan tej roadmapy w przeglądarce. ${handle ? 'Dalsze zmiany będą zapisywane też do wskazanego pliku.' : fileRef ? 'Dotychczasowy plik zostanie odłączony.' : ''}`,
    'Wczytaj',
    async () => {
      try {
        if (handle && (await handle.requestPermission({ mode: 'readwrite' })) !== 'granted')
          throw Error('Brak dostępu do zapisu w tym pliku.');
        fileRef = null;
        state = next;
        persist();
        fileRef = handle;
        dialog.close();
        clearFilters();
        toast('Wczytano stan roadmapy.');
      } catch (error) {
        fileError(error);
      }
    },
  );
}
async function pickFile(create) {
  const opts = { types: [{ description: 'Stan Zabbix ZCS', accept: { 'application/json': ['.json'] } }] };
  try {
    if (create) {
      const file = await window.showSaveFilePicker({ ...opts, suggestedName: filename });
      fileRef = file;
      scheduleWrite();
      manage();
    } else {
      const [file] = await window.showOpenFilePicker({ ...opts, multiple: false });
      await load(await file.getFile(), file);
    }
  } catch (error) {
    fileError(error);
  }
}
function clearFilters() {
  $('#search').value = '';
  $('#filter').value = 'all';
  render();
}
$('#manage').onclick = manage;
$('#help').onclick = help;
$('#theme').onclick = () => {
  const dark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('adminpath-theme', dark ? 'dark' : 'light');
  } catch {}
  syncTheme();
};
$('#resume').onclick = () => {
  const t = nextTopic();
  if (t) openTopic(t, true);
  else quiz();
};
$('#search').oninput = render;
$('#filter').onchange = render;
$('#upload').onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (file)
    try {
      await load(file);
    } catch (error) {
      fileError(error);
    }
};
$('#mapa').addEventListener('change', (e) => {
  const id = e.target.dataset.check;
  if (id) setStatus(lookup(id), e.target.checked ? 'done' : 'todo');
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.view) {
    view = d.view;
    try {
      localStorage.setItem('zabbix-widok', view);
    } catch {}
    render();
  } else if (d.stage) openStage(stages.find((s) => s.id === d.stage));
  else if (d.topic) openTopic(lookup(d.topic), 'locate' in d);
  else if (d.status) {
    setStatus(lookup(active), d.status);
    $$('.status-pick button').forEach((el) =>
      el.setAttribute('aria-pressed', String(el.dataset.status === d.status)),
    );
  } else if ('prev' in d || 'next' in d) {
    const next = topics[topics.indexOf(lookup(active)) + ('next' in d ? 1 : -1)];
    if (next) openTopic(next, true);
    else quiz();
  } else if ('close' in d) dialog.close();
  else if ('clear' in d) clearFilters();
  else if ('exam' in d) exam();
  else if ('test' in d) quiz();
  else if ('answer' in d) {
    const i = +d.index;
    state.quiz[questions[i][0]] = +d.answer;
    persist();
    refresh();
    quiz(i);
  } else if ('q' in d) quiz(+d.q);
  else if ('retry' in d) {
    state.quiz = {};
    persist();
    refresh();
    quiz(0);
  } else if ('manage' in d) manage();
  else if ('download' in d) download();
  else if ('load' in d) $('#upload').click();
  else if ('connect' in d || 'create' in d) pickFile('create' in d);
  else if ('disconnect' in d) {
    writeChain.then(() => {
      fileRef = null;
      displaySave();
      manage();
    });
  } else if ('reset' in d)
    confirmAction(
      'Wyzerować postęp Zabbixa?',
      'Usuniesz lokalne zaznaczenia, notatki i wynik testu. Połączony plik zostanie odłączony i zachowa ostatni zapis. Możesz najpierw pobrać kopię.',
      'Wyzeruj',
      async () => {
        await writeChain;
        fileRef = null;
        state = emptyState();
        persist();
        dialog.close();
        clearFilters();
        toast('Wyzerowano postęp Zabbixa.');
      },
      true,
    );
});
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
window.addEventListener('keydown', (e) => {
  if (!dialog.open && e.key === '/' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
    e.preventDefault();
    $('#search').focus();
  }
});
$('#up').onclick = () => window.scrollTo(0, 0);
window.addEventListener(
  'scroll',
  () => {
    $('#up').hidden = scrollY < 650;
  },
  { passive: true },
);
window.addEventListener('beforeunload', (event) => {
  if (pendingSave) {
    event.preventDefault();
    event.returnValue = '';
  }
});
if (location.protocol === 'file:')
  $$('[data-home]').forEach(
    (a) => (a.href = 'https://filipcetnarowicz.github.io/cybersecurity-roadmaps/' + a.hash),
  );
syncTheme();
render();
new ResizeObserver(connect).observe($('#path'));
document.fonts.ready.then(connect);
if (invalidLocal) toast('Nie udało się wczytać lokalnego zapisu. Możesz użyć pliku JSON.');
