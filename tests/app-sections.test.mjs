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

const json = (value) => JSON.parse(JSON.stringify(value));

test('the example month is 30 days with Sundays as rest days', () => {
  const { EXAMPLE_MONTH } = load('src/lib/example.ts');
  assert.equal(EXAMPLE_MONTH.length, 30);
  for (let day = 6; day < 30; day += 7) assert.equal(EXAMPLE_MONTH[day], 0, `day ${day + 1}`);
});

test('muscle balance adds up to the month and lists the app’s eleven regions', () => {
  const { EXAMPLE_MONTH, EXAMPLE_BALANCE, monthStats } = load('src/lib/example.ts');
  const stats = json(monthStats(EXAMPLE_MONTH));
  assert.deepEqual(stats, { sets: 388, days: 22 });
  assert.equal(EXAMPLE_BALANCE.reduce((sum, m) => sum + m.sets, 0), stats.sets);
  assert.deepEqual(
    json(EXAMPLE_BALANCE.map((m) => m.name)).sort(),
    ['Abs', 'Back', 'Biceps', 'Chest', 'Forearms', 'Glutes', 'Hamstrings', 'Quads', 'Shoulders', 'Traps', 'Triceps'],
  );
});

test('the home page runs its sections in numbered order', () => {
  const app = read('src/App.tsx');
  const order = ['Hero', 'Vision', 'Mission', 'Transformations', 'AppTour', 'Progress', 'Nutrition', 'DataPoints', 'Downloads'];
  const positions = order.map((name) => app.indexOf(`<${name} />`));
  assert.ok(positions.every((p) => p > 0), 'every section is rendered');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);

  const eyebrows = ['Vision', 'Mission', 'Transformations', 'AppTour', 'Progress', 'Nutrition', 'DataPoints', 'Downloads'].map(
    (name) => read(`src/components/${name}.tsx`).match(/eyebrow line">(\d\d) —/)[1],
  );
  assert.deepEqual(eyebrows, ['01', '02', '03', '04', '05', '06', '07', '08']);
});

test('the photo and voice meal estimate is marked as coming soon', () => {
  assert.match(read('src/components/Nutrition.tsx'), /Coming soon/);
});

test('the footer credits Sofign India and keeps the privacy link', () => {
  const footer = read('src/components/Footer.tsx');
  assert.match(footer, /Made by<\/span>\s*<a className="link" href="https:\/\/sofign\.com" target="_blank" rel="noopener">\s*<strong>Sofign India<\/strong>/);
  assert.match(footer, /href="\/privacy"/);
});

test('GSAP motion respects reduced motion and runs on every page', () => {
  assert.match(read('src/lib/motion.ts'), /prefers-reduced-motion: reduce/);
  assert.match(read('src/App.tsx'), /useScrollMotion\('home'\)/);
  for (const page of ['src/pages/AppPage.tsx', 'src/pages/PrivacyPage.tsx']) {
    assert.match(read(page), /useScrollMotion\('footer'\)/);
  }
});
