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
  assert.ok(!t.paid || (t.group === 'REC' && !t.oss));
  assert.ok(t.oss || t.paid || ['purple-knight', 'pingcastle'].includes(t.id));
  assert.equal(t.scores.length, 3);
  assert.ok(t.scores.every((x) => Number.isInteger(x) && x >= 1 && x <= 10));
  if (t.github) {
    assert.match(t.github, /^[\w.-]+\/[\w.-]+$/);
    assert.ok(Number.isSafeInteger(t.stars) && t.stars >= 0);
  } else assert.equal(t.stars, null);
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
  GITHUB: src('github.js'),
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

// Zabbix is a standalone page. Never embed a working learner's local state in the published file.
const zfile = (ext) => text('zabbix/zabbix-' + ext);
const zdata = zfile('dane.js');
const zapp = zfile('aplikacja.js');
const z = runInNewContext(zdata + '\n;({stages,topics,questions})');
const itemIds = new Set(z.topics.map((t) => t.id));
assert.equal(itemIds.size, z.topics.length);
assert.equal(new Set(z.stages.map((s) => s.id)).size, z.stages.length);
assert.ok(z.stages.every((s) => s.topics.filter((t) => t.lab).length === 1));
assert.equal(new Set(z.questions.map(([id]) => id)).size, z.questions.length);
for (const t of z.topics) https(t.url);
for (const [id, , choices, answer] of z.questions) assert.ok(itemIds.has(id) && choices[answer]);
const blank = JSON.parse(zfile('stan.json'));
assert.deepEqual(
  blank,
  { format: 'zabbix-zcs-8.0', version: 1, items: {}, quiz: {} },
  'Plik zabbix-stan.json w repozytorium musi pozostać pustym wzorem. Zachowaj osobisty zapis poza repozytorium.',
);
const zfields = {
  ...fields,
  STATE: JSON.stringify(blank),
  LOGO: read('assets/brands/zabbix.svg', 'base64'),
  FONTS: css.substring(0, css.indexOf(':root')),
  CSS: zfile('styl.css'),
  SPRITE: sprite + zfile('ikony.svg').match(/<svg[^>]*>([\s\S]+)<\/svg>/)[1],
  DATA: zdata,
  APP: zapp,
};
const zhtml = zfile('szablon.tpl')
  .replace(/@I:([a-z-]+)@/g, (_, name) => {
    assert.ok(zfields.SPRITE.includes('id="i-' + name + '"'));
    return '<svg class="ico" width="18" height="18" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  })
  .replace(/@([A-Z]+)@/g, (_, key) => {
    assert.ok(zfields[key], key);
    return zfields[key];
  });
writeFileSync('zabbix/zabbix-roadmapa.html', zhtml);
console.log(
  'Zabbix ZCS:',
  z.stages.length,
  'stages,',
  z.topics.length,
  'topics,',
  z.questions.length,
  'review questions.',
);
