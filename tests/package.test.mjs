import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const bytes = await readFile(new URL('../index.html', import.meta.url));
const html = bytes.toString('utf8');

test('standalone HTML and package identify the same release', async () => {
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url)));
  assert.ok(html.includes(`<title>VoltBench v${pkg.version} Wiring Trainer</title>`));
  assert.ok(html.includes(`version:'${pkg.version}'`));
});

test('both embedded application scripts parse', () => {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.equal(scripts.length, 2);
  for (const [, source] of scripts) new vm.Script(source);
});

test('no remotely loaded executable code, telemetry, or embedded binary assets', () => {
  assert.doesNotMatch(html, /<script\b[^>]*\bsrc\s*=/i);
  assert.doesNotMatch(html, /\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon)\s*\(/);
  assert.doesNotMatch(html, /data:(?:image|application|audio)\/[^;]+;base64,/i);
});
