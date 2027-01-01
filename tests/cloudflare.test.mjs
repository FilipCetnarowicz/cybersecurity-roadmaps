import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const { tools, cfPaths, cloudflareCosts } = runInNewContext(
  read('src/data.js') + '\n' + read('src/cloudflare.js') + '\n;({tools,cfPaths,cloudflareCosts})',
);
const quote = (values) => cloudflareCosts({ seats: 50, storage: 10, writes: 1e6, reads: 10e6, ...values });

test('Zero Trust ma wspólny bezpłatny limit, plan płatny obejmuje wszystkie miejsca', () => {
  for (const seats of [0, 1, 49, 50]) assert.equal(quote({ seats }).total, 0);
  assert.equal(quote({ seats: 51 }).zero, 357);
  assert.equal(quote({ seats: 60 }).total, 420);
});
test('R2 Standard nalicza opłaty za rozpoczęte jednostki po wyczerpaniu każdej puli', () => {
  assert.equal(quote({ storage: 10.01 }).storage, 0.0185);
  assert.equal(quote({ storage: 100 }).r2, 1.665);
  assert.equal(quote({ storage: 1010 }).total, 18.5);
  assert.equal(quote({ writes: 1000001 }).operations, 4.5);
  assert.equal(quote({ reads: 10000001 }).operations, 0.36);
  assert.equal(quote({ reads: 11000001 }).operations, 0.72);
  assert.equal(quote({ seats: 51, storage: 100, writes: 2000000, reads: 10000001 }).total, 363.525);
});
test('Kalkulator nie podaje ceny przy pustych polach ani błędnych liczbach', () => {
  for (const field of ['seats', 'storage', 'writes', 'reads'])
    for (const value of [null, NaN, Infinity, -1, '']) assert.equal(quote({ [field]: value }), null);
  for (const field of ['seats', 'writes', 'reads']) assert.equal(quote({ [field]: 0.5 }), null);
});
test('Chmura ma źródła i limity, a filtr OSS pomija także usługę Tunnel z otwartym klientem', () => {
  const services = tools.filter((t) => t.id.startsWith('cloudflare-'));
  assert.ok(services.length);
  for (const t of services) {
    assert.ok(!t.oss && t.cloud.price && t.cloud.limit && t.proof && Object.keys(t.refs).length, t.id);
    assert.ok(t.cloud.paths.length && t.cloud.paths.every((p) => Object.hasOwn(cfPaths, p)), t.id);
    if (t.id === 'cloudflare-tunnel') assert.equal(t.github, 'cloudflare/cloudflared');
    else assert.equal(t.github, null);
  }
  for (const [path, { start }] of Object.entries(cfPaths))
    for (const id of start)
      assert.ok(
        services.some((t) => t.id === 'cloudflare-' + id && t.cloud.paths.includes(path)),
        id,
      );
});
