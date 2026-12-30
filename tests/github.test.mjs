import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../src/github.js', import.meta.url), 'utf8');
const tools = [
  { github: 'example/a', stars: 17 },
  { github: 'example/b', stars: 12 },
  { github: 'example/c', stars: 8 },
  { github: null, stars: null },
];
const reply = (count, options = {}) => Response.json({ stargazers_count: count }, options);
function app(fetch, storage = new Map(), online = true) {
  const create = runInNewContext(source + '\ngithubStars', {
    tools,
    fetch,
    starSnapshot: '01.01.2026',
    navigator: { onLine: online },
    setTimeout,
    clearTimeout,
    AbortController,
  });
  return create(
    (key, fallback) => storage.get(key) ?? fallback,
    (key, value) => Boolean(storage.set(key, structuredClone(value))),
  );
}
const noop = () => {};

test('Offline działa wbudowany zestaw, bez zapytań i bez zastępowania braków zerem', async () => {
  let calls = 0;
  const stars = app(
    () => {
      calls++;
    },
    new Map(),
    false,
  );
  assert.equal(stars.size, 3);
  assert.equal(calls, 0);
  await stars.refresh(noop);
  assert.equal(calls, 0);
  assert.deepEqual(tools.map(stars.count), [17, 12, 8, null]);
  assert.match(stars.status(), /Brak połączenia/);
});

test('Po wyczerpaniu limitu zachowuje ostatni odczyt i wznawia od najstarszych danych', async () => {
  const cache = new Map();
  const requests = [];
  const stars = app(async (url, opts) => {
    requests.push([url, opts.credentials]);
    return reply(0, { headers: { 'x-ratelimit-remaining': '0' } });
  }, cache);
  await stars.refresh(noop);
  assert.deepEqual(requests, [['https://api.github.com/repos/example/a', 'omit']]);
  assert.match(stars.status(), /ograniczył dostęp/);
  const resumed = app(async (url) => {
    requests.push(url);
    return reply(0, { status: 429 });
  }, cache);
  assert.deepEqual(tools.map(resumed.count), [0, 12, 8, null]);
  await resumed.refresh(noop);
  assert.equal(requests[1], 'https://api.github.com/repos/example/b');
  assert.equal(requests.length, 2);
});

test('Błędna liczba i brak repozytorium w API nie usuwają poprzednich wartości', async () => {
  const results = [reply('17'), reply(1, { status: 404 }), reply(35127)];
  const stars = app(async () => results.shift());
  await stars.refresh(noop);
  assert.deepEqual(tools.map(stars.count), [17, 12, 35127, null]);
  assert.match(stars.status(), /1 z 3/);
});

test('Powtórne kliknięcie podczas odświeżania nie uruchamia drugiej serii', async () => {
  let calls = 0;
  const stars = app(async () => reply(++calls));
  await Promise.all([stars.refresh(noop), stars.refresh(noop)]);
  assert.equal(calls, 3);
  assert.equal(stars.busy, false);
  assert.deepEqual(tools.map(stars.count), [1, 2, 3, null]);
});
