import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const bytes = await readFile(new URL('../index.html', import.meta.url));
const html = bytes.toString('utf8');

test('published application preserves the reviewed v3.9 source byte for byte', () => {
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    'd83099fc2aa89c941a0ae0fc7596e99947237176b612c7927cee883cd75d5757');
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
