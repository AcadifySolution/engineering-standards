const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { checkDocument } = require('../scripts/check-links.cjs');

test('checks file links, encoded names, directories and GitHub heading anchors', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'standards-links-'));
  t.after(() => fs.rmSync(root, {recursive: true, force: true}));
  fs.mkdirSync(path.join(root, 'docs'));
  fs.writeFileSync(path.join(root, 'docs', 'README.md'), '# Getting Started\n## Repeated\n## Repeated\n');
  fs.writeFileSync(path.join(root, 'with spaces.md'), '# Hello, world!\n');
  fs.writeFileSync(path.join(root, '100%.md'), '# Percent\n');
  const source = path.join(root, 'README.md');
  fs.writeFileSync(source, '# Intro\n[ok](docs/#getting-started) [dupe](docs/README.md#repeated-1)\n[space](with%20spaces.md#hello-world) [percent](100%25.md) [self](#intro)\n');
  assert.deepEqual(checkDocument(source, root), []);
  fs.appendFileSync(source, '[missing](nope.md) [bad](docs/#absent)\n');
  const errors = checkDocument(source, root);
  assert.equal(errors.length, 2);
  assert.ok(errors.some((e) => e.includes('nope.md')));
  assert.ok(errors.some((e) => e.includes('#absent')));
});

test('supports reference links and ignores fenced and inline code, remote links and images', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'standards-links-'));
  t.after(() => fs.rmSync(root, {recursive: true, force: true}));
  const source = path.join(root, 'README.md');
  fs.writeFileSync(source, '# Local\n[reference][target]\n[target]: #local\n`[x](missing.md)`\n```md\n[bad](missing.md)\n```\n[web](https://example.org/foo)\n![image](missing.png)\n');
  assert.deepEqual(checkDocument(source, root), []);
});

test('reports missing normalized percent paths and ignores non-Markdown anchors', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'standards-links-'));
  t.after(() => fs.rmSync(root, {recursive: true, force: true}));
  fs.writeFileSync(path.join(root, 'plain.txt'), 'data');
  const source = path.join(root, 'README.md');
  fs.writeFileSync(source, '[bad](bad%ZZ.md) [text](plain.txt#fragment)');
  const errors = checkDocument(source, root);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /bad%25ZZ/);
});
