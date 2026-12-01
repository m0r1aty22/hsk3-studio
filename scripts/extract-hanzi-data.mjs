import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataSrcDir = path.join(rootDir, 'node_modules', 'hanzi-writer-data');
const outDir = path.join(rootDir, 'public', 'hanzi-data');
const hanziIndexPath = path.join(rootDir, 'public', 'data', 'hanzi-index.json');

if (!fs.existsSync(hanziIndexPath)) {
  console.error('Missing public/data/hanzi-index.json — run build-hsk-corpus first.');
  process.exit(1);
}

const indexItems = JSON.parse(fs.readFileSync(hanziIndexPath, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });

// Ensure HSK 0 practice character 永 is always extracted too
const extraBeginnerChars = ['永', '一', '二', '三', '十', '人', '大', '口', '小', '中'];
const allChars = new Set(indexItems.map((h) => h.char));
for (const c of extraBeginnerChars) allChars.add(c);

let copied = 0;
let missing = 0;

for (const item of indexItems) {
  const char = item.char;
  const srcJson = path.join(dataSrcDir, `${char}.json`);
  const altSrcJson = path.join(dataSrcDir, 'data', `${char}.json`);
  const actualSrc = fs.existsSync(srcJson) ? srcJson : fs.existsSync(altSrcJson) ? altSrcJson : null;
  if (actualSrc) {
    fs.copyFileSync(actualSrc, path.join(outDir, `${char}.json`));
    item.hasStrokeData = true;
    copied += 1;
  } else {
    item.hasStrokeData = false;
    missing += 1;
  }
}

for (const char of extraBeginnerChars) {
  const dest = path.join(outDir, `${char}.json`);
  if (!fs.existsSync(dest)) {
    const srcJson = path.join(dataSrcDir, `${char}.json`);
    const altSrcJson = path.join(dataSrcDir, 'data', `${char}.json`);
    const actualSrc = fs.existsSync(srcJson) ? srcJson : fs.existsSync(altSrcJson) ? altSrcJson : null;
    if (actualSrc) fs.copyFileSync(actualSrc, dest);
  }
}

fs.writeFileSync(hanziIndexPath, JSON.stringify(indexItems), 'utf8');
console.log(`Extracted Hanzi stroke data: ${copied} chars copied, ${missing} missing. Total indexed: ${indexItems.length}`);
