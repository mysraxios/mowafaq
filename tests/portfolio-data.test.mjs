import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const sourceCsv = readFileSync(new URL('../src/data/volunteer-experience.csv', import.meta.url), 'utf8');
const publicCsv = readFileSync(new URL('../public/data/volunteer-experience.csv', import.meta.url), 'utf8');

test('preview source and downloadable CSV stay identical', () => {
  assert.equal(sourceCsv, publicCsv);
});

test('volunteer record carries the requested 2024–2026 period', () => {
  assert.match(sourceCsv, /,2024–2026,/);
  assert.match(sourceCsv, /Sudanese Red Crescent Society/);
});

test('four replaceable certificate placeholder images are present', () => {
  const files = readdirSync(new URL('../public/images/certificates/', import.meta.url));
  assert.equal(files.filter((name) => /^certificate-placeholder-0[1-4]\.svg$/.test(name)).length, 4);
});
