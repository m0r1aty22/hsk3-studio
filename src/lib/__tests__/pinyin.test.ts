import { describe, expect, it } from 'vitest';
import {
  detectSyllableTone,
  normalizePinyin,
  normalizeVietnamese,
  parseToneSyllables,
  parseToneWords,
  segmentPinyinWord,
} from '../pinyin';

describe('Pinyin & Search Normalization', () => {
  it('detects tones 1 through 5 accurately', () => {
    expect(detectSyllableTone('mā')).toBe(1);
    expect(detectSyllableTone('yí')).toBe(2);
    expect(detectSyllableTone('ǎi')).toBe(3);
    expect(detectSyllableTone('ài')).toBe(4);
    expect(detectSyllableTone('ren')).toBe(5);
    expect(detectSyllableTone('lǜ')).toBe(4);
  });

  it('splits multi-syllable words with numeric tone hints', () => {
    const parsed = parseToneSyllables('ā yí', 'a1 yi2');
    expect(parsed).toEqual([
      { text: 'ā', tone: 1 },
      { text: 'yí', tone: 2 },
    ]);

    const neutral = parseToneSyllables('ài ren', 'ai4 ren5');
    expect(neutral).toEqual([
      { text: 'ài', tone: 4 },
      { text: 'ren', tone: 5 },
    ]);
  });

  it('segments concatenated multi-syllable words and apostrophes accurately per syllable', () => {
    expect(segmentPinyinWord('Wǎnshang')).toEqual(['Wǎn', 'shang']);
    expect(segmentPinyinWord('xuéxiào')).toEqual(['xué', 'xiào']);
    expect(segmentPinyinWord('bàngōngshì')).toEqual(['bàn', 'gōng', 'shì']);
    expect(segmentPinyinWord('àiren')).toEqual(['ài', 'ren']);
    expect(segmentPinyinWord('shí’èr')).toEqual(['shí’', 'èr']);

    expect(parseToneSyllables('Wǎnshang hǎo!')).toEqual([
      { text: 'Wǎn', tone: 3 },
      { text: 'shang', tone: 5 },
      { text: 'hǎo!', tone: 3 },
    ]);

    const words = parseToneWords('shí’èr gè', 'shi2 er4 ge4');
    expect(words).toHaveLength(2);
    expect(words[0]).toEqual([
      { text: 'shí’', tone: 2 },
      { text: 'èr', tone: 4 },
    ]);
    expect(words[1]).toEqual([{ text: 'gè', tone: 4 }]);
  });

  it('normalizes pinyin and Vietnamese accents for fast search', () => {
    expect(normalizePinyin('ā yí')).toBe('ayi');
    expect(normalizePinyin('lǚyóu')).toBe('luyou');
    expect(normalizeVietnamese('Cô, dì, bác gái')).toBe('co, di, bac gai');
    expect(normalizeVietnamese('Đường phố')).toBe('duong pho');
  });
});

