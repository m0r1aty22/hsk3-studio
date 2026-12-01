import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const tsxCli = path.join(rootDir, 'node_modules', 'tsx', 'dist', 'cli.mjs');

const checkScript = `
import fs from 'node:fs';
import path from 'node:path';
import { ALL_GRAMMAR_POINTS, ALL_DIALOGUES, ALL_MOCK_EXAMS } from './src/data/curriculumRegistry.ts';
import { PLACEMENT_BANK } from './src/data/placementBank.ts';
import { UNIT_CATALOG } from './src/data/unitCatalog.ts';

const errors = [];
const expectedCounts = {
  '1': 300,
  '2': 200,
  '3': 500,
  '4': 1000,
  '5': 1600,
  '6': 1800,
  '7-9': 5600,
};

let totalVocab = 0;
for (const [lv, expected] of Object.entries(expectedCounts)) {
  const fp = path.join(process.cwd(), 'public', 'data', 'vocab', 'hsk-' + lv + '.json');
  if (!fs.existsSync(fp)) {
    errors.push('Missing vocab JSON: ' + fp);
    continue;
  }
  const list = JSON.parse(fs.readFileSync(fp, 'utf8'));
  totalVocab += list.length;
  if (list.length !== expected) {
    errors.push('HSK ' + lv + ': expected ' + expected + ' entries, got ' + list.length);
  }
  const missingVi = list.filter((v) => !v.meaningVi || !v.meaningVi.trim()).length;
  if (missingVi > 0) errors.push('HSK ' + lv + ' has ' + missingVi + ' entries missing meaningVi');
  if (['1', '2', '3'].includes(lv)) {
    const missingEx = list.filter((v) => !v.example?.zh || !v.example?.vi).length;
    if (missingEx > 0) errors.push('HSK ' + lv + ' has ' + missingEx + ' entries missing example sentence');
  }
}

const searchIndex = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'public', 'data', 'search-index.json'), 'utf8')
);
if (searchIndex.length !== 11000) errors.push('search-index.json expected 11000, got ' + searchIndex.length);

const hanziIndex = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'public', 'data', 'hanzi-index.json'), 'utf8')
);
if (hanziIndex.length < 2500) errors.push('hanzi-index.json too small: ' + hanziIndex.length);

if (ALL_GRAMMAR_POINTS.length !== 192) errors.push('Expected 192 grammar points, got ' + ALL_GRAMMAR_POINTS.length);
if (ALL_DIALOGUES.length !== 70) errors.push('Expected 70 dialogues/readings, got ' + ALL_DIALOGUES.length);
if (ALL_MOCK_EXAMS.length !== 9) errors.push('Expected 9 mock exams, got ' + ALL_MOCK_EXAMS.length);
if (PLACEMENT_BANK.length !== 70) errors.push('Expected 70 placement questions, got ' + PLACEMENT_BANK.length);

const totalUnits = Object.values(UNIT_CATALOG).reduce((acc, u) => acc + u.length, 0);

console.log('=== HSK Studio (HSK 0 -> 7-9) Validation ===');
console.log('Total vocab entries:', totalVocab);
console.log('Total units across 7 levels:', totalUnits);
console.log('Grammar points:', ALL_GRAMMAR_POINTS.length);
console.log('Dialogues / Readings:', ALL_DIALOGUES.length);
console.log('Mock exams:', ALL_MOCK_EXAMS.length, '(' + ALL_MOCK_EXAMS.map((e) => 'HSK' + e.level + ':' + e.questions.length).join(', ') + ')');
console.log('Placement Test Bank:', PLACEMENT_BANK.length, 'questions');
console.log('Unique Hanzi indexed:', hanziIndex.length, '(with local strokes:', hanziIndex.filter((h) => h.hasStrokeData).length + ')');

if (errors.length > 0) {
  console.error('VALIDATION FAILED:');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}
console.log('ALL MULTI-LEVEL CHECKS PASSED!');
`;

const tmpFile = path.join(rootDir, '.tmp-validate.mts');
fs.writeFileSync(tmpFile, checkScript, 'utf8');
try {
  execSync('npx tsx .tmp-validate.mts', { cwd: rootDir, stdio: 'inherit' });
} finally {
  if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
}
execFileSync(process.execPath, [tsxCli, path.join(__dirname, 'check-curriculum.mts')], {
  cwd: rootDir,
  stdio: 'inherit',
});
