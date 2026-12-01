import fs from 'node:fs';
import path from 'node:path';
import { ALL_GRAMMAR_POINTS, ALL_DIALOGUES, ALL_MOCK_EXAMS } from '../src/data/curriculumRegistry.ts';
import { PLACEMENT_BANK } from '../src/data/placementBank.ts';
import { UNIT_CATALOG } from '../src/data/unitCatalog.ts';
import { ALL_VOCAB as HSK3_TS_VOCAB } from '../src/data/vocab/index.ts';
import { BASIC_STROKES } from '../src/data/beginnerData.ts';

const errors: string[] = [];
const expectedCounts: Record<string, number> = {
  '1': 300,
  '2': 200,
  '3': 500,
  '4': 1000,
  '5': 1600,
  '6': 1800,
  '7-9': 5600,
};

const VALID_RADICALS = new Set([
  '一','丨','丶','丿','乙','乛','乚','亅',
  '二','亠','人','亻','儿','入','八','丷','冂','冖','冫','几','凵','刀','刂','力','勹','匕','匚','匸','十','卜','卩','厂','厶','又','讠','阝','廴',
  '口','囗','土','士','夂','夊','夕','大','女','子','宀','寸','小','⺌','尢','尸','屮','山','巛','川','工','己','巳','巾','干','幺','广','廾','弋','弓','彐','彑','彡','彳','忄','扌','氵','犭','艹','辶','门','飞','马','纟','丬','饣',
  '心','戈','户','手','支','攴','攵','文','斗','斤','方','无','日','曰','月','木','欠','止','歹','殳','毋','母','比','毛','氏','气','水','氺','火','灬','爪','爫','父','爻','爿','片','牙','牛','牜','犬','王','玉','韦','车','贝','见','风','长','钅','鸟',
  '玄','瓜','瓦','甘','生','用','田','疋','疒','癶','白','皮','皿','目','矛','矢','石','示','礻','禸','禾','穴','立','衤','罒','龙','业',
  '竹','米','糸','糹','缶','网','羊','羽','老','耂','而','耒','耳','聿','肉','臣','自','至','臼','舌','舛','舟','艮','色','虍','虫','血','行','衣','襾','覀','西','页','齐',
  '角','言','谷','豆','豕','豸','贝','赤','走','足','身','辛','辰','邑','酉','采','里','麦','卤','龟',
  '金','阜','隶','隹','雨','青','非','齿','黾','鱼','鹿',
  '面','革','韭','音','食','首','香','骨','鬼',
  '高','髟','鬯','鬲','麻','黄','黍','黑','黹','鼎','鼓','鼠','鼻','龠'
]);

let totalVocab = 0;
const seenVocabIds = new Set<string>();
const vocabById = new Map<string, any>();

for (const [lv, expected] of Object.entries(expectedCounts)) {
  const fp = path.join(process.cwd(), 'public', 'data', 'vocab', `hsk-${lv}.json`);
  if (!fs.existsSync(fp)) {
    errors.push(`Missing vocab JSON: ${fp}`);
    continue;
  }
  const list = JSON.parse(fs.readFileSync(fp, 'utf8'));
  totalVocab += list.length;
  if (list.length !== expected) {
    errors.push(`HSK ${lv}: expected ${expected} entries, got ${list.length}`);
  }

  for (const v of list) {
    if (seenVocabIds.has(v.id)) errors.push(`Duplicate vocab id: ${v.id}`);
    seenVocabIds.add(v.id);
    vocabById.set(v.id, v);

    if (!v.meaningVi || !v.meaningVi.trim()) errors.push(`${v.id}: missing meaningVi`);
    if (!v.pinyin || !v.pinyin.trim()) errors.push(`${v.id}: missing pinyin`);
    if (!v.radical || !VALID_RADICALS.has(v.radical)) {
      errors.push(`${v.id} (${v.simplified}): invalid radical "${v.radical}"`);
    }
    if (/\b[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*ng\s+[uūúǔùoōóǒòiīíǐìüǖǘǚǜ]/i.test(v.pinyin)) {
      errors.push(`${v.id} (${v.simplified}): broken ng Pinyin split "${v.pinyin}"`);
    }
    if (v.pinyin === 'g' || v.pinyin.startsWith('u ')) {
      errors.push(`${v.id} (${v.simplified}): dropped leading accent "${v.pinyin}"`);
    }
    if (/\bLT:|[\u3400-\u9fff]\|[\u3400-\u9fff]|\[[a-z0-9\s:]+\]|^Biến thể |^Xem\s+[\u3400-\u9fff]|đọc là\s*$|phiên âm.*Đài Loan|phát âm.*Đài Loan|âm Đài Loan/i.test(v.meaningVi)) {
      errors.push(`${v.id} (${v.simplified}): unsanitized CVDICT artifact in "${v.meaningVi}"`);
    }
    const openParens = (v.meaningVi.match(/\(/g) ?? []).length;
    const closeParens = (v.meaningVi.match(/\)/g) ?? []).length;
    if (openParens !== closeParens) {
      errors.push(`${v.id} (${v.simplified}): unbalanced parentheses in "${v.meaningVi}"`);
    }
    if (/^Họ(?:\s|;|,|$)/i.test(v.meaningVi) && !['姓', '氏', '姓名', '姓氏', '他们', '她们', '它们'].includes(v.simplified)) {
      errors.push(`${v.id} (${v.simplified}): surname-only trap in "${v.meaningVi}"`);
    }
    if (['1', '2', '3'].includes(lv) && (!v.example?.zh || !v.example?.vi)) {
      errors.push(`${v.id}: missing example sentence`);
    }
  }
}

// Verify HSK 3 TS <-> JSON sync
if (HSK3_TS_VOCAB.length !== 500) {
  errors.push(`HSK 3 TS vocab expected 500, got ${HSK3_TS_VOCAB.length}`);
}
for (const tsItem of HSK3_TS_VOCAB) {
  const jsonItem = vocabById.get(tsItem.id);
  if (!jsonItem || jsonItem.pinyin !== tsItem.pinyin || jsonItem.traditional !== tsItem.traditional || jsonItem.radical !== tsItem.radical) {
    errors.push(`HSK 3 TS/JSON out of sync on ${tsItem.id}`);
  }
}

const searchIndex = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'public', 'data', 'search-index.json'), 'utf8')
);
if (searchIndex.length !== 11000) errors.push(`search-index.json expected 11000, got ${searchIndex.length}`);

const hanziIndex = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'public', 'data', 'hanzi-index.json'), 'utf8')
);
if (hanziIndex.length < 2500) errors.push(`hanzi-index.json too small: ${hanziIndex.length}`);

for (const h of hanziIndex) {
  if (!h.radical || !VALID_RADICALS.has(h.radical)) {
    errors.push(`hanzi-index ${h.char}: invalid radical "${h.radical}"`);
  }
  if (h.hasStrokeData) {
    const strokeFile = path.join(process.cwd(), 'public', 'hanzi-data', `${h.char}.json`);
    if (!fs.existsSync(strokeFile)) {
      errors.push(`Missing local stroke JSON for indexed Hanzi: ${h.char}`);
    }
  }
}
for (const bs of BASIC_STROKES) {
  const strokeFile = path.join(process.cwd(), 'public', 'hanzi-data', `${bs.sampleChar}.json`);
  if (!fs.existsSync(strokeFile)) {
    errors.push(`Missing local stroke JSON for beginner stroke example: ${bs.sampleChar}`);
  }
}

if (ALL_GRAMMAR_POINTS.length !== 192) errors.push(`Expected 192 grammar points, got ${ALL_GRAMMAR_POINTS.length}`);
if (ALL_DIALOGUES.length !== 70) errors.push(`Expected 70 dialogues/readings, got ${ALL_DIALOGUES.length}`);
if (ALL_MOCK_EXAMS.length !== 9) errors.push(`Expected 9 mock exams, got ${ALL_MOCK_EXAMS.length}`);
if (PLACEMENT_BANK.length !== 70) errors.push(`Expected 70 placement questions, got ${PLACEMENT_BANK.length}`);

for (const d of ALL_DIALOGUES) {
  d.comprehension.forEach((q, idx) => {
    if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
      errors.push(`Dialogue ${d.id} Q${idx}: invalid correctIndex ${q.correctIndex}`);
    }
    if (new Set(q.options).size !== q.options.length) {
      errors.push(`Dialogue ${d.id} Q${idx}: duplicate options`);
    }
  });
}

for (const ex of ALL_MOCK_EXAMS) {
  for (const q of ex.questions) {
    if (!q.explanationVi.trim()) errors.push(`Exam ${ex.id}:${q.id}: missing explanationVi`);
    if ('options' in q && 'correctIndex' in q) {
      if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
        errors.push(`Exam ${ex.id}:${q.id}: invalid correctIndex`);
      }
    }
  }
}

for (const q of PLACEMENT_BANK) {
  if (q.options.length !== 4 || q.correctIndex < 0 || q.correctIndex >= 4) {
    errors.push(`Placement ${q.id}: invalid options/correctIndex`);
  }
}

const totalUnits = Object.values(UNIT_CATALOG).reduce((acc, u) => acc + u.length, 0);

console.log('=== HSK Studio (HSK 0 -> 7-9) Validation ===');
console.log('Total vocab entries:', totalVocab);
console.log('Total units across 7 levels:', totalUnits);
console.log('Grammar points:', ALL_GRAMMAR_POINTS.length);
console.log('Dialogues / Readings:', ALL_DIALOGUES.length);
console.log(
  'Mock exams:',
  ALL_MOCK_EXAMS.length,
  '(' + ALL_MOCK_EXAMS.map((e) => 'HSK' + e.level + ':' + e.questions.length).join(', ') + ')'
);
console.log('Placement Test Bank:', PLACEMENT_BANK.length, 'questions');
console.log(
  'Unique Hanzi indexed:',
  hanziIndex.length,
  '(with local strokes:',
  hanziIndex.filter((h: any) => h.hasStrokeData).length + ')'
);

if (errors.length > 0) {
  console.error(`VALIDATION FAILED (${errors.length} errors):`);
  errors.slice(0, 40).forEach((e) => console.error(' -', e));
  process.exit(1);
}
console.log('ALL MULTI-LEVEL & CURRICULUM INTEGRITY CHECKS PASSED!');
