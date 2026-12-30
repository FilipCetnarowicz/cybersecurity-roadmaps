// Rebuild the portable HTML without dependencies, network requests or a server.
import { readFileSync as read, writeFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
const text = (path) => read(path, 'utf8');
const src = (file) => text('src/' + file);
const data = src('data.js'),
  credentials = src('credentials.js');
const { tools, groups, certs } = runInNewContext(
  data + '\n' + credentials + '\n;({tools,groups,certs:credentials})',
);
const ids = new Set(tools.map((t) => t.id));
assert.equal(ids.size, tools.length);
assert.equal(groups.filter((g) => g.page).length, 12);
const https = (url) => assert.ok(new URL(url).protocol === 'https:', url);
for (const t of tools) {
  assert.ok(groups.some((g) => g.id === t.group));
  assert.ok(!t.paid || t.group === 'REC');
  assert.equal(t.scores.length, 3);
  assert.ok(t.scores.every((x) => Number.isInteger(x) && x >= 1 && x <= 10));
  https(t.url);
  Object.values(t.refs).forEach(https);
}
for (const c of certs) {
  assert.ok(ids.has(c.tool));
  assert.ok(['course', 'exam', 'badge'].includes(c.type));
  https(c.url);
  Object.values(c.more).forEach(https);
}
const brands = {};
for (const file of readdirSync('assets/brands')) {
  const [id, ext] = file.split('.');
  if (!ids.has(id)) continue;
  const mime = { svg: 'svg+xml', png: 'png', ico: 'x-icon', jpg: 'jpeg' }[ext];
  assert.ok(mime);
  brands[id] = 'data:image/' + mime + ';base64,' + read('assets/brands/' + file, 'base64');
}
for (const id of ids) assert.ok(brands[id], id);
const sprite = text('assets/icons.svg').match(/<svg[^>]*>([\s\S]+)<\/svg>/)[1];
const css = src('style.css').replace(/@@(latin(?:-ext)?)@@/g, (_, name) =>
  read('assets/fonts/' + name + '.woff2', 'base64'),
);
const fields = {
  DATA: data,
  CREDENTIALS: credentials,
  APP: src('app.js'),
  CSS: css,
  HERO: src('hero.svg'),
  MARK: read('src/mark.svg', 'base64'),
  BRANDS: JSON.stringify(brands),
  SPRITE: sprite,
  LICENSES: readdirSync('licenses')
    .sort()
    .map((file) => text('licenses/' + file))
    .join('\n')
    .replaceAll('--', '- -'),
};
const html = src('template.html').replace(/@([A-Z]+)@/g, (_, key) => {
  assert.ok(fields[key], key);
  return fields[key];
});
writeFileSync('index.html', html);
console.log(
  tools.length +
    ' tools, ' +
    certs.length +
    ' credentials, ' +
    groups.length +
    ' groups, ' +
    Buffer.byteLength(html) +
    ' bytes',
);
