// The panel must open on phones whose Chrome is a few years old (Chrome 80, early 2020, and up).
// `||=`, `&&=` and `??=` need Chrome 85: one of them stops a whole script there, and the panel
// stayed on its loading placeholder for good.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'public');

test('page scripts avoid syntax newer than Chrome 80', () => {
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.js'))) {
    const lines = fs.readFileSync(path.join(dir, f), 'utf8').split('\n');
    lines.forEach((l, i) => assert.doesNotMatch(l, /\|\|=|&&=|\?\?=/, `${f}:${i + 1} uses logical assignment`));
  }
});
