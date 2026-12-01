export interface ToneSyllable {
  text: string;
  tone: 1 | 2 | 3 | 4 | 5;
}

const VOWEL_TONE_MAP: Record<string, 1 | 2 | 3 | 4> = {
  ā: 1, á: 2, ǎ: 3, à: 4,
  ē: 1, é: 2, ě: 3, è: 4,
  ī: 1, í: 2, ǐ: 3, ì: 4,
  ō: 1, ó: 2, ǒ: 3, ò: 4,
  ū: 1, ú: 2, ǔ: 3, ù: 4,
  ǖ: 1, ǘ: 2, ǚ: 3, ǜ: 4,
  ń: 2, ň: 3, ǹ: 4, ḿ: 2,
  Ā: 1, Á: 2, Ǎ: 3, À: 4,
  Ē: 1, É: 2, Ě: 3, È: 4,
  Ī: 1, Í: 2, Ǐ: 3, Ì: 4,
  Ō: 1, Ó: 2, Ǒ: 3, Ò: 4,
  Ū: 1, Ú: 2, Ǔ: 3, Ù: 4,
  Ǖ: 1, Ǘ: 2, Ǚ: 3, Ǜ: 4,
  Ń: 2, Ň: 3, Ǹ: 4,
};

const TONE_BASE_CHAR: Record<string, string> = {
  ā: 'a', á: 'a', ǎ: 'a', à: 'a',
  ē: 'e', é: 'e', ě: 'e', è: 'e',
  ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
  ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
  ǖ: 'ü', ǘ: 'ü', ǚ: 'ü', ǜ: 'ü',
  ń: 'n', ň: 'n', ǹ: 'n', ḿ: 'm',
};

// All valid standalone Mandarin Pinyin syllables (lowercased, tone-stripped)
const VALID_BARE_SYLLABLES = (() => {
  const set = new Set<string>([
    'a', 'ai', 'an', 'ang', 'ao',
    'e', 'ei', 'en', 'eng', 'er',
    'o', 'ou',
    'yi', 'ya', 'yao', 'ye', 'you', 'yan', 'yin', 'yang', 'ying', 'yong',
    'wu', 'wa', 'wo', 'wai', 'wei', 'wan', 'wen', 'wang', 'weng',
    'yu', 'yue', 'yuan', 'yun',
    'm', 'n', 'ng', 'hm', 'hng',
  ]);
  const initials = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's'];
  const finals = [
    'a', 'ai', 'an', 'ang', 'ao',
    'e', 'ei', 'en', 'eng',
    'i', 'ia', 'ian', 'iang', 'iao', 'ie', 'in', 'ing', 'iong', 'iu',
    'o', 'ong', 'ou',
    'u', 'ua', 'uai', 'uan', 'uang', 'ui', 'un', 'uo',
    'ü', 'üe', 'üan', 'ün',
  ];
  for (const ini of initials) {
    for (const fin of finals) set.add(ini + fin);
    if ('jqx'.includes(ini)) {
      for (const ufin of ['u', 'ue', 'uan', 'un']) set.add(ini + ufin);
    }
  }
  for (const base of Array.from(set)) {
    set.add(base + 'r');
  }
  return set;
})();

function toBarePinyin(s: string): string {
  let out = '';
  for (const ch of s.toLowerCase()) {
    out += TONE_BASE_CHAR[ch] ?? (ch === 'v' ? 'ü' : ch);
  }
  return out;
}

function countToneMarks(s: string): number {
  let n = 0;
  for (const ch of s) {
    if (VOWEL_TONE_MAP[ch]) n += 1;
  }
  return n;
}

/**
 * Segments a single Pinyin word token (e.g. "Wǎnshang", "xuéxiào", "shí'èr", "piàoliang")
 * into individual Mandarin syllables while preserving original casing, apostrophes, and punctuation.
 */
export function segmentPinyinWord(token: string): string[] {
  if (!token) return [];

  // Preserve leading/trailing punctuation attached to the word
  const match = token.match(/^([^A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜńňǹḿĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛŃŇǸ]*)([\s\S]*?)([^A-Za-z0-9āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜńňǹḿĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛŃŇǸ]*)$/);
  if (!match || !match[2]) return [token];
  const [, leadPunct, core, trailPunct] = match;

  // If numeric pinyin token (ends in 1-5), keep intact
  if (/^[a-züv]+[1-5]$/i.test(core)) {
    return [token];
  }

  // Split by explicit syllable separators (' ’ -) while keeping separator attached to next/prev piece cleanly
  const explicitParts = core.split(/(['’\-])/);
  const rawSyllables: string[] = [];

  for (let pIdx = 0; pIdx < explicitParts.length; pIdx++) {
    const piece = explicitParts[pIdx];
    if (!piece) continue;
    if (/^['’\-]$/.test(piece)) {
      if (rawSyllables.length > 0) {
        rawSyllables[rawSyllables.length - 1] += piece;
      }
      continue;
    }

    // DP / backtracking segmentation over valid Mandarin syllables (at most 1 tone mark per syllable)
    const memo = new Map<number, string[] | null>();
    const solve = (pos: number): string[] | null => {
      if (pos === piece.length) return [];
      if (memo.has(pos)) return memo.get(pos)!;

      const maxLen = Math.min(7, piece.length - pos);
      let best: string[] | null = null;

      for (let len = maxLen; len >= 1; len--) {
        const cand = piece.slice(pos, pos + len);
        if (countToneMarks(cand) > 1) continue;
        const bare = toBarePinyin(cand);
        if (!VALID_BARE_SYLLABLES.has(bare)) continue;

        // Avoid splitting "bàngōng" as "bàng" + "ōng" or "dàngāo" as "dàng" + "āo" when an apostrophe wasn't written:
        // In standard Pinyin, a zero-initial a/o/e syllable inside a compound uses an apostrophe; without one,
        // prefer consonant-initial next syllable (n + g...) over ng + vowel!
        const rem = piece.slice(pos + len);
        if (rem.length > 0 && bare.endsWith('ng') && /^[aāáǎàeēéěèoōóǒò]/i.test(rem)) {
          continue;
        }
        // Avoid eating 'r' as erhua when followed by a vowel (e.g. "àiren" = "ài" + "ren", NOT "àir" + "en")
        if (rem.length > 0 && bare.endsWith('r') && bare !== 'er' && /^[aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜ]/i.test(rem)) {
          continue;
        }

        const tail = solve(pos + len);
        if (tail !== null) {
          best = [cand, ...tail];
          break;
        }
      }

      memo.set(pos, best);
      return best;
    };

    const segmented = solve(0) ?? [piece];
    rawSyllables.push(...segmented);
  }

  if (rawSyllables.length === 0) return [token];
  rawSyllables[0] = leadPunct + rawSyllables[0];
  rawSyllables[rawSyllables.length - 1] = rawSyllables[rawSyllables.length - 1] + trailPunct;
  return rawSyllables;
}

export function detectSyllableTone(syllable: string): 1 | 2 | 3 | 4 | 5 {
  for (const ch of syllable) {
    if (VOWEL_TONE_MAP[ch]) return VOWEL_TONE_MAP[ch];
  }
  const digitMatch = syllable.match(/([1-5])$/);
  if (digitMatch) return Number(digitMatch[1]) as 1 | 2 | 3 | 4 | 5;
  return 5;
}

/**
 * Splits a pinyin string (and optional numeric pinyin) into colored syllable tokens.
 * Splits a pinyin string into words, each containing colored ToneSyllable tokens,
 * preserving word boundaries for typography while coloring every syllable accurately.
 */
export function parseToneSyllables(pinyin: string, numericPinyin?: string): ToneSyllable[] {
  const displayParts = pinyin.trim().split(/\s+/).filter(Boolean);
export function parseToneWords(pinyin: string, numericPinyin?: string): ToneSyllable[][] {
  const displayWords = pinyin.trim().split(/\s+/).filter(Boolean);
  if (displayWords.length === 0) return [];

  const numericParts = numericPinyin ? numericPinyin.trim().split(/\s+/).filter(Boolean) : [];
  const segmentedWords = displayWords.map((w) => segmentPinyinWord(w));
  const flatCount = segmentedWords.reduce((acc, w) => acc + w.length, 0);

  if (displayParts.length === numericParts.length && displayParts.length > 0) {
    return displayParts.map((part, idx) => {
      const m = numericParts[idx].match(/([1-5])$/);
      const tone = m ? (Number(m[1]) as 1 | 2 | 3 | 4 | 5) : detectSyllableTone(part);
      return { text: part, tone };
    });
  }
  let numCursor = 0;
  const useNumeric = numericParts.length === flatCount;

  return displayParts.map((part) => ({
    text: part,
    tone: detectSyllableTone(part),
  }));
  return segmentedWords.map((syls) =>
    syls.map((syl) => {
      let tone: 1 | 2 | 3 | 4 | 5;
      if (useNumeric) {
        const m = numericParts[numCursor]?.match(/([1-5])$/);
        tone = m ? (Number(m[1]) as 1 | 2 | 3 | 4 | 5) : detectSyllableTone(syl);
        numCursor += 1;
      } else {
        tone = detectSyllableTone(syl);
      }
      return { text: syl, tone };
    })
  );
}

/**
 * Splits a pinyin string (and optional numeric pinyin) into colored syllable tokens.
 */
export function parseToneSyllables(pinyin: string, numericPinyin?: string): ToneSyllable[] {
  return parseToneWords(pinyin, numericPinyin).flat();
}

export function normalizePinyin(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/g, 'u')
    .replace(/[1-5]/g, '')
    .replace(/[^a-z]/g, '');
}

export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function getToneColorVar(tone: 1 | 2 | 3 | 4 | 5): string {
  return `var(--tone-${tone})`;
}

