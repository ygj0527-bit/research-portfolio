import { readFileSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../yeongijeong_bilab_portfolio.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const executable = scripts.filter(([, attrs]) => !/\btype\s*=\s*["']application\/json/i.test(attrs)).map(([, , body]) => body);
test('HTML contains an accessible title and a script', () => {
  assert.match(html, /<title>[^<]+<\/title>/i);
  assert.ok(executable.length > 0);
});
test('Inline JavaScript parses without syntax errors', () => {
  for (const source of executable) new Script(source);
});
test('Embedded portfolio data parses and project identifiers are unique', () => {
  const embedded = scripts.find(([,attrs]) => /\bid=["']portfolio-data["']/i.test(attrs));
  assert.ok(embedded);
  const data = JSON.parse(embedded[2]);
  assert.equal(typeof data.name, 'string');
  assert.ok(data.projects.length > 0);
  const ids = data.projects.map(p => p.id);
  assert.ok(ids.every(id => typeof id === 'string' && id.length > 0));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(Array.isArray(data.notes));
});
