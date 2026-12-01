import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_VOCAB as HSK3_CURATED } from '../src/data/vocab/index.ts';
import { UNITS as HSK3_UNITS } from '../src/data/units.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const corpusDir =
  'C:/Users/Thaituann/.gemini/antigravity/brain/4c338986-6a0e-4985-8cd6-812fc35766b1/scratch/corpus';

const overridesPath = path.join(rootDir, 'scripts', 'vi-overrides.json');
const overrides: Record<string, { meaningVi: string; hanViet?: string; pos?: string }> = fs.existsSync(
  overridesPath
)
  ? JSON.parse(fs.readFileSync(overridesPath, 'utf8'))
  : {};

// Optional curated HSK 1 & HSK 2 modules (loaded if present)
async function loadOptionalCurated(relPath: string): Promise<any[] | null> {
  const full = path.join(rootDir, relPath);
  if (!fs.existsSync(full)) return null;
  const mod = await import(`file://${full.replace(/\\/g, '/')}`);
  return mod.default || Object.values(mod)[0] || null;
}

const POS_MAP: Record<string, string> = {
  名: 'Danh từ',
  动: 'Động từ',
  形: 'Tính từ',
  副: 'Phó từ',
  代: 'Đại từ',
  数: 'Số từ',
  量: 'Lượng từ',
  数量: 'Số lượng từ',
  介: 'Giới từ',
  连: 'Liên từ',
  助: 'Trợ từ',
  叹: 'Thán từ',
  拟声: 'Từ tượng thanh',
  前缀: 'Tiền tố',
  后缀: 'Hậu tố',
  成语: 'Thành ngữ',
};

function translatePos(posZh: string): string {
  if (!posZh || !posZh.trim()) return 'Cụm từ';
  const cleaned = posZh.replace(/[（）()]/g, '').trim();
  const parts = cleaned
    .split(/[、,，/]+/)
    .map((p) => POS_MAP[p.trim()] || p.trim())
    .filter(Boolean);
  return Array.from(new Set(parts)).join(' · ') || 'Cụm từ';
}

const TONE_MAP: Record<string, [string, string]> = {
  ā: ['a', '1'], á: ['a', '2'], ǎ: ['a', '3'], à: ['a', '4'],
  ē: ['e', '1'], é: ['e', '2'], ě: ['e', '3'], è: ['e', '4'],
  ī: ['i', '1'], í: ['i', '2'], ǐ: ['i', '3'], ì: ['i', '4'],
  ō: ['o', '1'], ó: ['o', '2'], ǒ: ['o', '3'], ò: ['o', '4'],
  ū: ['u', '1'], ú: ['u', '2'], ǔ: ['u', '3'], ù: ['u', '4'],
  ǖ: ['v', '1'], ǘ: ['v', '2'], ǚ: ['v', '3'], ǜ: ['v', '4'],
  ü: ['v', ''],
  Ā: ['a', '1'], Á: ['a', '2'], Ǎ: ['a', '3'], À: ['a', '4'],
  Ē: ['e', '1'], É: ['e', '2'], Ě: ['e', '3'], È: ['e', '4'],
  Ī: ['i', '1'], Í: ['i', '2'], Ǐ: ['i', '3'], Ì: ['i', '4'],
  Ō: ['o', '1'], Ó: ['o', '2'], Ǒ: ['o', '3'], Ò: ['o', '4'],
  Ū: ['u', '1'], Ú: ['u', '2'], Ǔ: ['u', '3'], Ù: ['u', '4'],
};

const VALID_INITIALS = [
  'zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l',
  'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w',
];
const VALID_FINALS = new Set([
  'a', 'o', 'e', 'i', 'u', 'v', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'er',
  'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing', 'iong',
  'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng',
  've', 'van', 'vn', 'ue', 'uan', 'un', 'r', 'ng', 'm', 'n',
]);

function stripToneMarks(s: string): { base: string; tone: string } {
  let tone = '5';
  let base = '';
  for (const ch of s) {
    if (TONE_MAP[ch]) {
      base += TONE_MAP[ch][0];
      if (TONE_MAP[ch][1]) tone = TONE_MAP[ch][1];
    } else {
      base += ch.toLowerCase();
    }
  }
  return { base, tone };
}

function splitSyllables(rawPinyin: string): { display: string; numeric: string } {
  // Handle slashes or variants like "shéi/shuí" -> take first reading for tone coloring, keep clean display
  const primary = rawPinyin.split(/[｜|]/)[0].trim();
  const rawTokens = primary.replace(/[（）()]/g, ' ').replace(/[-’']/g, ' ').split(/\s+/).filter(Boolean);

  const dispOut: string[] = [];
  const numOut: string[] = [];

  for (const tok of rawTokens) {
    // If token already looks single-syllable or has slash like "shéi/shuí", segment greedily
    const cleanTok = tok.split('/')[0];
    const chars = Array.from(cleanTok);
    let i = 0;
    while (i < chars.length) {
      if (!/[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/.test(chars[i])) {
        i++;
        continue;
      }
      // Greedy longest valid Mandarin syllable
      let bestLen = 1;
      for (let len = Math.min(7, chars.length - i); len >= 1; len--) {
        const sub = chars.slice(i, i + len).join('');
        const { base } = stripToneMarks(sub);
        let init = '';
        for (const cand of VALID_INITIALS) {
          if (base.startsWith(cand)) {
            init = cand;
            break;
          }
        }
        const fin = base.slice(init.length);
        if (VALID_FINALS.has(fin) || (init === '' && VALID_FINALS.has(base))) {
          // Avoid splitting 'n'/'g' away from next vowel if next char is vowel (e.g. an+an -> a+nan vs an+an)
          if (len > 1 && (base.endsWith('n') || base.endsWith('g')) && i + len < chars.length) {
            const nextCh = stripToneMarks(chars[i + len]).base;
            if ('aeiouv'.includes(nextCh)) {
              // check if shortening by 1 leaves valid syllable
              const shorter = stripToneMarks(chars.slice(i, i + len - 1).join('')).base;
              let sInit = '';
              for (const cand of VALID_INITIALS) {
                if (shorter.startsWith(cand)) { sInit = cand; break; }
              }
              const sFin = shorter.slice(sInit.length);
              if (sFin && VALID_FINALS.has(sFin) && !(base.endsWith('ng') && nextCh !== 'g')) {
                continue;
              }
            }
          }
          bestLen = len;
          break;
        }
      }
      const syl = chars.slice(i, i + bestLen).join('');
      const { base, tone } = stripToneMarks(syl);
      // Merge trailing erhua 'r' into previous syllable if standalone 'r'
      if (base === 'r' && dispOut.length > 0) {
        dispOut[dispOut.length - 1] += 'r';
        numOut[numOut.length - 1] = numOut[numOut.length - 1].replace(/([1-5])$/, 'r$1');
      } else {
        dispOut.push(syl);
        numOut.push(`${base}${tone}`);
      }
      i += bestLen;
    }
  }

  return {
    display: dispOut.join(' ') || rawPinyin,
    numeric: numOut.join(' ') || stripToneMarks(rawPinyin).base + '5',
  };
}

// 1. Load Han-Viet CSV
const hanVietByCharPy = new Map<string, string>();
const hanVietByChar = new Map<string, string>();
const hvLines = fs.readFileSync(path.join(corpusDir, 'hanviet.csv'), 'utf8').split(/\r?\n/);
for (let i = 1; i < hvLines.length; i++) {
  const line = hvLines[i].trim();
  if (!line) continue;
  const m = line.match(/^([^,]),"?\[([^\]]*)\]"?,([a-z0-9]+)/i);
  if (!m) continue;
  const [, ch, hvList, py] = m;
  const readings = hvList
    .split(',')
    .map((s) => s.replace(/['"\s]/g, '').trim())
    .filter(Boolean);
  if (readings.length === 0) continue;
  const normPy = py.toLowerCase().replace('u:', 'v');
  if (!hanVietByCharPy.has(`${ch}|${normPy}`)) {
    hanVietByCharPy.set(`${ch}|${normPy}`, readings[0]);
  }
  if (!hanVietByChar.has(ch)) {
    hanVietByChar.set(ch, readings[0]);
  }
}

function lookupHanViet(simplified: string, traditional: string, numericPinyin: string): string {
  const simpChars = Array.from(simplified).filter((c) => /[\u4e00-\u9fff]/.test(c));
  const tradChars = Array.from(traditional).filter((c) => /[\u4e00-\u9fff]/.test(c));
  const pys = numericPinyin.split(/\s+/).map((p) => p.replace(/r([1-5])$/, '$1'));
  const out: string[] = [];
  for (let i = 0; i < simpChars.length; i++) {
    const s = simpChars[i];
    const t = tradChars[i] || s;
    const py = pys[i] || '';
    const pyNoTone = py.replace(/[1-5]$/, '');
    const hv =
      hanVietByCharPy.get(`${t}|${py}`) ||
      hanVietByCharPy.get(`${s}|${py}`) ||
      hanVietByChar.get(t) ||
      hanVietByChar.get(s) ||
      hanVietByCharPy.get(`${t}|${pyNoTone}1`) ||
      '';
    if (hv) out.push(hv);
  }
  if (out.length === 0) return '—';
  const joined = out.join(' ');
  return joined.charAt(0).toUpperCase() + joined.slice(1);
}

// 2. Load CVDICT.u8
interface CvEntry {
  trad: string;
  simp: string;
  pyNorm: string;
  meanings: string[];
  isSurname: boolean;
}
const cvBySimp = new Map<string, CvEntry[]>();
const cvLines = fs.readFileSync(path.join(corpusDir, 'CVDICT.u8'), 'utf8').split(/\r?\n/);
const LINE_RE = /^(\S+)\s+(\S+)\s+\[([^\]]+)\]\s+\/(.+)\/\s*$/;
for (const line of cvLines) {
  if (!line || line.startsWith('#')) continue;
  const m = line.match(LINE_RE);
  if (!m) continue;
  const [, trad, simp, pyRaw, defsRaw] = m;
  const pyNorm = pyRaw
    .toLowerCase()
    .replace(/u:/g, 'v')
    .replace(/\s+/g, '');
  const rawDefs = defsRaw
    .split('/')
    .map((d) => d.trim())
    .filter(Boolean);
  const isSurname = rawDefs.every((d) => /^(họ\s|tên họ)/i.test(d));
  const cleanedDefs = rawDefs
    .filter((d) => !/^(CL:|Lượng từ:|biến thể của|xem\s+[\u4e00-\u9fff]|họ\s+[A-Z])/i.test(d))
    .map((d) =>
      d
        .replace(/\(CL:[^)]+\)/gi, '')
        .replace(/\[[^\]]+\]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .filter((d) => d.length > 0);

  const entry: CvEntry = {
    trad,
    simp,
    pyNorm,
    meanings: cleanedDefs.length > 0 ? cleanedDefs : rawDefs,
    isSurname,
  };
  if (!cvBySimp.has(simp)) cvBySimp.set(simp, []);
  cvBySimp.get(simp)!.push(entry);
}

function pickCvMeaning(simp: string, numericPy: string): { meaningVi: string; trad?: string } | null {
  const candidatesKeys = [
    simp,
    simp.replace(/[（(][^）)]*[）)]/g, ''),
    simp.replace(/[（()）]/g, ''),
    simp.endsWith('儿') && simp.length > 1 ? simp.slice(0, -1) : '',
    simp.replace(/[…\.]+/g, ''),
  ].filter(Boolean);

  const targetPyFull = numericPy.toLowerCase().replace(/\s+/g, '').replace(/r([1-5])/g, '$1');
  const targetPyNoTone = targetPyFull.replace(/[1-5]/g, '');

  for (const key of candidatesKeys) {
    const list = cvBySimp.get(key);
    if (!list || list.length === 0) continue;
    const nonSurnames = list.filter((e) => !e.isSurname);
    const pool = nonSurnames.length > 0 ? nonSurnames : list;

    const exact =
      pool.find((e) => e.pyNorm === targetPyFull) ||
      pool.find((e) => e.pyNorm.replace(/[1-5]/g, '') === targetPyNoTone) ||
      pool[0];

    if (exact && exact.meanings.length > 0) {
      const top = exact.meanings.slice(0, 3).join('; ');
      const trimmed = top.length > 120 ? exact.meanings.slice(0, 2).join('; ') : top;
      const finalStr = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
      return { meaningVi: finalStr, trad: exact.trad };
    }
  }
  return null;
}

// 3. Load drkameleon metadata across all 7 bands
const drkMap = new Map<string, { traditional: string; radical: string; classifiers: string[]; numeric?: string; pinyin?: string }>();
for (let n = 1; n <= 7; n++) {
  const arr = JSON.parse(fs.readFileSync(path.join(corpusDir, `drk-${n}.min.json`), 'utf8'));
  for (const item of arr) {
    const f = item.f?.[0];
    if (!item.s) continue;
    if (!drkMap.has(item.s)) {
      drkMap.set(item.s, {
        traditional: f?.t || item.s,
        radical: item.r || item.s[0],
        classifiers: f?.c || [],
        numeric: f?.i?.n,
        pinyin: f?.i?.y,
      });
    }
  }
}

// Unit counts per level
const LEVEL_CONFIG: Array<{
  level: '1' | '2' | '3' | '4' | '5' | '6' | '7-9';
  idPrefix: string;
  unitSize: number;
  color: string;
}> = [
  { level: '1', idPrefix: 'hsk1', unitSize: 25, color: '#1E7A6D' },
  { level: '2', idPrefix: 'hsk2', unitSize: 25, color: '#2B7A9E' },
  { level: '3', idPrefix: 'hsk3', unitSize: 25, color: '#C83E32' },
  { level: '4', idPrefix: 'hsk4', unitSize: 40, color: '#C9821E' },
  { level: '5', idPrefix: 'hsk5', unitSize: 50, color: '#8A398F' },
  { level: '6', idPrefix: 'hsk6', unitSize: 50, color: '#4F5D95' },
  { level: '7-9', idPrefix: 'hsk79', unitSize: 100, color: '#9C2B39' },
];

const hsk1Curated = await loadOptionalCurated('src/data/vocab-curated/hsk1.ts');
const hsk2Curated = await loadOptionalCurated('src/data/vocab-curated/hsk2.ts');

const outVocabDir = path.join(rootDir, 'public', 'data', 'vocab');
fs.mkdirSync(outVocabDir, { recursive: true });

const allSearchEntries: any[] = [];
const hanziMap = new Map<
  string,
  { char: string; vocabIds: Set<string>; unitIds: Set<number>; levels: Set<string>; minLevel: string; radical: string }
>();
const unmatched: Array<{ id: string; level: string; simplified: string; officialHeadword: string; pinyin: string; posZh: string }> = [];

const levelUnitCounts: Record<string, Array<{ unitId: number; count: number; sampleWords: string[] }>> = {};

for (const cfg of LEVEL_CONFIG) {
  let entries: any[] = [];

  if (cfg.level === '3') {
    entries = HSK3_CURATED.map((v) => ({ ...v, level: '3' }));
  } else if (cfg.level === '1' && hsk1Curated && hsk1Curated.length === 300) {
    entries = hsk1Curated.map((v) => ({ ...v, level: '1' }));
  } else if (cfg.level === '2' && hsk2Curated && hsk2Curated.length === 200) {
    entries = hsk2Curated.map((v) => ({ ...v, level: '2' }));
  } else {
    const raw = JSON.parse(fs.readFileSync(path.join(corpusDir, `hsk-${cfg.level}.json`), 'utf8'));
    const padLen = raw.length >= 1000 ? 4 : 3;

    entries = raw.map((o: any, idx: number) => {
      const syllabusNo = idx + 1;
      const id = `${cfg.idPrefix}-${String(syllabusNo).padStart(padLen, '0')}`;
      const unitId = Math.floor(idx / cfg.unitSize) + 1;
      const cleanSimp = o.hanzi.replace(/[（(][^）)]*[）)]/g, '').trim() || o.hanzi;
      const drk = drkMap.get(o.hanzi) || drkMap.get(cleanSimp);

      // Always trust official CLEC pinyin
      const seg = splitSyllables(o.pinyin);
      const ov = overrides[id] || overrides[o.entry] || overrides[o.hanzi];
      const cv = pickCvMeaning(o.hanzi, seg.numeric);

      const traditional = cv?.trad || drk?.traditional || o.hanzi;
      const radical = drk?.radical || o.hanzi.match(/[\u4e00-\u9fff]/)?.[0] || o.hanzi[0];
      const hanViet = ov?.hanViet || lookupHanViet(o.hanzi, traditional, seg.numeric);
      const meaningVi = ov?.meaningVi || cv?.meaningVi || '';

      if (!meaningVi) {
        unmatched.push({
          id,
          level: cfg.level,
          simplified: o.hanzi,
          officialHeadword: o.entry,
          pinyin: seg.display,
          posZh: o.part_of_speech || '',
        });
      }

      const entry: any = {
        id,
        level: cfg.level,
        syllabusNo,
        officialHeadword: o.entry,
        simplified: o.hanzi,
        traditional,
        pinyin: seg.display,
        numericPinyin: seg.numeric,
        hanViet,
        pos: ov?.pos || translatePos(o.part_of_speech || ''),
        meaningVi: meaningVi || hanViet,
        radical,
        unitId,
      };
      if (drk?.classifiers && drk.classifiers.length > 0) {
        entry.classifiers = drk.classifiers;
      }
      return entry;
    });
  }

  // Write per-level JSON
  fs.writeFileSync(path.join(outVocabDir, `hsk-${cfg.level}.json`), JSON.stringify(entries), 'utf8');

  // Record unit counts
  const uMap = new Map<number, { count: number; samples: string[] }>();
  for (const e of entries) {
    if (!uMap.has(e.unitId)) uMap.set(e.unitId, { count: 0, samples: [] });
    const rec = uMap.get(e.unitId)!;
    rec.count += 1;
    if (rec.samples.length < 4) rec.samples.push(e.simplified);

    // Search index
    allSearchEntries.push({
      id: e.id,
      level: cfg.level,
      unitId: e.unitId,
      syllabusNo: e.syllabusNo,
      simplified: e.simplified,
      traditional: e.traditional,
      pinyin: e.pinyin,
      numericPinyin: e.numericPinyin,
      hanViet: e.hanViet,
      pos: e.pos,
      meaningVi: e.meaningVi,
      radical: e.radical,
    });

    // Hanzi index
    const chars = e.simplified.match(/[\u4e00-\u9fff]/g) || [];
    for (const ch of chars) {
      if (!hanziMap.has(ch)) {
        hanziMap.set(ch, {
          char: ch,
          vocabIds: new Set(),
          unitIds: new Set(),
          levels: new Set(),
          minLevel: cfg.level,
          radical: e.radical,
        });
      }
      const h = hanziMap.get(ch)!;
      if (h.vocabIds.size < 12) h.vocabIds.add(e.id);
      h.unitIds.add(e.unitId);
      h.levels.add(cfg.level);
    }
  }
  levelUnitCounts[cfg.level] = Array.from(uMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([unitId, r]) => ({ unitId, count: r.count, sampleWords: r.samples }));

  console.log(`Level HSK ${cfg.level}: ${entries.length} entries, ${uMap.size} units`);
}

fs.writeFileSync(path.join(rootDir, 'public', 'data', 'search-index.json'), JSON.stringify(allSearchEntries), 'utf8');

const hanziList = Array.from(hanziMap.values()).map((h) => ({
  char: h.char,
  vocabIds: Array.from(h.vocabIds),
  unitIds: Array.from(h.unitIds).sort((a, b) => a - b),
  levels: Array.from(h.levels),
  minLevel: h.minLevel,
  radical: h.radical,
  hasStrokeData: true,
}));
fs.writeFileSync(path.join(rootDir, 'public', 'data', 'hanzi-index.json'), JSON.stringify(hanziList), 'utf8');

fs.writeFileSync(path.join(corpusDir, 'unmatched.json'), JSON.stringify(unmatched, null, 2), 'utf8');
fs.writeFileSync(path.join(corpusDir, 'unit-stats.json'), JSON.stringify(levelUnitCounts, null, 2), 'utf8');

console.log('=== SUMMARY ===');
console.log('Total vocab entries:', allSearchEntries.length);
console.log('Total unique Hanzi:', hanziList.length);
console.log('Unmatched in CVDICT:', unmatched.length);
if (unmatched.length > 0) {
  console.log('Sample unmatched:', unmatched.slice(0, 15).map((u) => `${u.id}:${u.simplified}(${u.pinyin})`).join(', '));
}

