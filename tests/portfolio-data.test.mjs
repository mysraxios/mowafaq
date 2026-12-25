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

test('real cleaned certificate and training scans replace temporary artwork', () => {
  const files = readdirSync(new URL('../public/images/certificates/', import.meta.url));
  assert.equal(files.filter((name) => name.endsWith('.jpg')).length, 9);
  assert.ok(files.includes('06-university-degree-certificate.jpg'));
  assert.ok(files.includes('08-secondary-school-certificate.jpg'));
});

test('portfolio uses the corrected Arabic and English full name', () => {
  const app = readFileSync(new URL('../src/main.jsx', import.meta.url), 'utf8');
  assert.match(app, /موفق زين العابدين عبدالرحمن الملك/);
  assert.match(app, /Mowafaq Zain Al-Abideen Abdulrahman Al-Malik/);
});

test('automatic sliders are configured to pause for pointer, focus and reduced motion', () => {
  const app = readFileSync(new URL('../src/main.jsx', import.meta.url), 'utf8');
  const styles = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(app, /setInterval/);
  assert.match(app, /onMouseEnter/);
  assert.match(app, /onFocus/);
  assert.match(styles, /prefers-reduced-motion: reduce/);
});
