import { describe, expect, it } from 'vitest';
import type { MockExam } from '../../types/exam';
import { gradeMockExam, normalizeChineseAnswer } from '../examScorer';

const SAMPLE_EXAM: MockExam = {
  id: 'test-1',
  number: 1,
  titleVi: 'Đề kiểm thử',
  subtitleVi: 'Mẫu',
  difficultyVi: 'Chuẩn',
  timeLimitMinutes: 30,
  passingScore: 180,
  questions: [
    {
      id: 'q1',
      kind: 'listening_tf',
      section: 'listening',
      audioScriptZh: '我明天去北京出差。',
      audioPinyin: 'Wǒ míngtiān qù Běijīng chūchāi.',
      statementZh: '他明天去北京。',
      statementPinyin: 'Tā míngtiān qù Běijīng.',
      correct: true,
      explanationVi: 'Khớp nội dung.',
      relatedVocabIds: ['hsk3-001'],
    },
    {
      id: 'q2',
      kind: 'reading_mcq',
      section: 'reading',
      subType: 'fill_blank',
      promptZh: '房间里很___。',
      promptPinyin: 'Fángjiān lǐ hěn ___.',
      options: [
        { label: 'A', zh: '安静', pinyin: 'ānjìng' },
        { label: 'B', zh: '阿姨', pinyin: 'āyí' },
      ],
      correctIndex: 0,
      explanationVi: 'Chọn 安静.',
      relatedVocabIds: ['hsk3-004'],
    },
    {
      id: 'q3',
      kind: 'writing_reorder',
      section: 'writing',
      promptVi: 'Sắp xếp thành câu đúng',
      tokens: ['把', '他', '关上了', '窗户'],
      correctSentence: '他把窗户关上了',
      pinyin: 'Tā bǎ chuānghu guānshàng le.',
      explanationVi: 'Câu chữ 把.',
      relatedVocabIds: ['hsk3-010'],
    },
    {
      id: 'q4',
      kind: 'writing_cloze',
      section: 'writing',
      sentenceBefore: '这里非常',
      sentenceAfter: '，适合看书。',
      targetPinyin: 'ānjìng',
      hintVi: 'yên tĩnh',
      correctHanzi: '安静',
      quickChoices: ['安静', '安全', '安排'],
      explanationVi: '安静 = yên tĩnh.',
      relatedVocabIds: ['hsk3-004'],
    },
  ],
};

describe('Exam Scorer', () => {
  it('normalizes Chinese punctuation and whitespace', () => {
    expect(normalizeChineseAnswer(' 他把窗户关上了。 ')).toBe('他把窗户关上了');
  });

  it('scores a perfect attempt as 300 and passed', () => {
    const res = gradeMockExam(SAMPLE_EXAM, {
      q1: 'true',
      q2: '0',
      q3: '他把窗户关上了。',
      q4: '安静',
    });
    expect(res.listeningScore).toBe(100);
    expect(res.readingScore).toBe(100);
    expect(res.writingScore).toBe(100);
    expect(res.totalScore).toBe(300);
    expect(res.passed).toBe(true);
    expect(res.wrongVocabIds).toEqual([]);
  });

  it('collects related vocab IDs for incorrect answers', () => {
    const res = gradeMockExam(SAMPLE_EXAM, {
      q1: 'false',
      q2: '1',
      q3: '窗户把他关上了',
      q4: '安全',
    });
    expect(res.totalScore).toBe(0);
    expect(res.passed).toBe(false);
    expect(res.wrongVocabIds).toEqual(expect.arrayContaining(['hsk3-001', 'hsk3-004', 'hsk3-010']));
  });
});

