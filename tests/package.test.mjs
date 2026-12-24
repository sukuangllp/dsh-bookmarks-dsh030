import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

test('DSH release compatibility preserves the installed identity', () => {
  const manifest = read('../package.json');
  assert.equal(manifest.name, 'dsh-bookmarks');
  for (const rc of [1, 2, 3, 4]) {
    assert.equal(manifest.dsh.compatibility.dshReleases[`0.3.0-rc.${rc}`], 'compatible');
  }
  const alpha = '0.4.0-alpha.1';
  assert.equal(manifest.dsh.compatibility.dshReleases[alpha], 'compatible');
  for (const [name, range] of Object.entries(manifest.peerDependencies)) {
    if (name.startsWith('@deepseek-ai/dsh-')) assert.ok(range.split(' || ').includes(`^${alpha}`), name);
  }
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml');
});

test('both short names are available through the DSH locale export', () => {
  const manifest = read('../package.json');
  assert.equal(manifest.exports['./locale/*.json'], './locale/*.json');
  assert.ok(manifest.files.includes('locale/*.json'));
  assert.equal(read('../locale/zh.json').meta.title, '收藏');
  assert.equal(read('../locale/en.json').meta.title, 'Bookmarks');
});
