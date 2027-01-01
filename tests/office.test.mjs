import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const { tools, groups, officePack, officeGroups } = runInNewContext(
  read('src/data.js') + '\n' + read('src/cloudflare.js') + '\n;({tools,groups,officePack,officeGroups})',
);
const byID = new Map(tools.map((t) => [t.id, t]));

test('Dotychczasowe zakładki i linki do kart zachowują identyfikatory po zmianie działu', () => {
  for (const [id, group] of Object.entries({
    postfix: 'poczta',
    nextcloud: 'pliki',
    syncthing: 'pliki',
    powertoys: 'narzedzia',
    ollama: 'narzedzia',
    rspamd: 'DnR',
    rustdesk: 'OPS',
    scrcpy: 'OPS',
    'proxmox-backup-server': 'REC',
  })) {
    assert.equal(byID.get(id)?.group, group, id);
  }
});

test('Każda grupa biurowa ma reprezentanta w zestawie, poza 12 kategoriami ECSO', () => {
  assert.equal(groups.filter((g) => g.page).length, 12);
  for (const g of officeGroups) {
    assert.equal(g.page, 0, g.id);
    const recommended = officePack.filter((id) => byID.get(id)?.group === g.id);
    assert.equal(recommended.length, 1, g.id);
    assert.ok(byID.get(recommended[0]).oss, g.id);
  }
});

test('Odnośniki do kategorii biurowych i kart w README mają odpowiedniki na mapie', () => {
  const links = [...read('README.md').matchAll(/#(biuro|karta)\/([\w-]+)/g)];
  const categories = new Set(officeGroups.map((g) => g.id));
  for (const [, section, id] of links) {
    assert.ok(section === 'biuro' ? categories.has(id) : byID.has(id), id);
  }
  for (const id of categories) {
    assert.ok(
      links.some(([, section, target]) => section === 'biuro' && target === id),
      id,
    );
  }
});
