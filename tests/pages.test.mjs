import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import ts from 'typescript';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path) => readFileSync(resolve(root, path), 'utf8');

function load(path) {
  const exports = {};
  const code = ts.transpileModule(read(path), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  vm.runInNewContext(code, { exports });
  return exports;
}

const { parseMarkdown, parseInline, placeholders, inlineText } = load('src/lib/markdown.ts');
const json = (value) => JSON.parse(JSON.stringify(value));

test('assetlinks.json declares the FourSets app for App Links', () => {
  const links = JSON.parse(read('public/.well-known/assetlinks.json'));
  assert.equal(links.length, 1);
  const [link] = links;
  assert.deepEqual(link.relation, ['delegate_permission/common.handle_all_urls']);
  assert.equal(link.target.namespace, 'android_app');
  assert.equal(link.target.package_name, 'com.foursets.app');
  // The release key (website APK) and the debug key (local test installs).
  assert.deepEqual(link.target.sha256_cert_fingerprints.map((f) => f.slice(0, 11)), [
    '64:AB:7C:27',
    'E3:B8:BC:F0',
  ]);
  for (const fp of link.target.sha256_cert_fingerprints) {
    assert.match(fp, /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/, `fingerprint ${fp}`);
  }
});

test('Cloudflare serves assetlinks.json as JSON and rewrites /app/* to /app', () => {
  const headers = read('public/_headers');
  assert.match(headers, /^\/\.well-known\/assetlinks\.json\n\s+Content-Type: application\/json$/m);
  const redirects = read('public/_redirects')
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#'));
  assert.deepEqual(redirects.map((l) => l.trim().split(/\s+/)), [['/app/*', '/app', '200']]);
});

test('inline parsing keeps bold text and [placeholders]', () => {
  assert.deepEqual(json(parseInline('**Contact:** [contact email] today')), [
    { kind: 'strong', text: 'Contact:' },
    { kind: 'text', text: ' ' },
    { kind: 'placeholder', text: '[contact email]' },
    { kind: 'text', text: ' today' },
  ]);
});

test('lists join indented continuation lines', () => {
  const blocks = json(parseMarkdown('- one\n  more\n- two\n\nAfter.'));
  assert.equal(blocks[0].type, 'ul');
  assert.deepEqual(blocks[0].items.map(inlineText), ['one more', 'two']);
  assert.equal(inlineText(blocks[1].inline), 'After.');
});

test('the privacy policy parses with its draft note and every placeholder', () => {
  const blocks = json(parseMarkdown(read('src/content/privacy.md')));
  assert.deepEqual(blocks[0], { type: 'h1', text: 'FourSets privacy policy' });
  assert.equal(blocks[1].type, 'quote');
  assert.ok(inlineText(blocks[1].inline).startsWith('Draft for review'));

  // Effective date and contact stay separate lines.
  assert.equal(inlineText(blocks[2].inline), 'Effective date: [date]');
  assert.equal(inlineText(blocks[3].inline), 'Contact: [contact email or address]');

  assert.deepEqual(json(placeholders(blocks)), [
    '[date]',
    '[contact email or address]',
    '[or the minimum age in your region]',
  ]);
  assert.ok(blocks.filter((b) => b.type === 'h2').length >= 8);
});

test('the policy copy still starts and reads like docs/PRIVACY.md', () => {
  // src/content/privacy.md is copied verbatim from docs/PRIVACY.md in the app repo;
  // the page drops only the draft note. Guard against edits to the copy itself.
  const md = read('src/content/privacy.md');
  assert.match(md, /^# FourSets privacy policy\n/);
  assert.match(md, /Google Play requires a privacy policy URL for apps that use Health Connect\./);
});
