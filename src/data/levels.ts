import type { HskLevel, HskLevelMeta, VocabHskLevel } from '../types/curriculum';

export const HSK_LEVELS: HskLevelMeta[] = [
  {
    id: '0',
    shortLabel: 'HSK 0',
    titleVi: 'Nhập môn từ số 0',
    titleZh: '零基础入门',
    cefr: 'Pre-A1',
    newWordCount: 0,
    cumulativeWordCount: 0,
    descriptionVi: 'Bảng Pinyin bấm đọc, 4 thanh điệu + biến điệu, 8 nét cơ bản, 40 bộ thủ & 30 câu sinh tồn',
    color: '#8C6239',
    badgeBg: 'rgba(140, 98, 57, 0.14)',
  },
  {
    id: '1',
    shortLabel: 'HSK 1',
    titleVi: 'Sơ cấp 1 · Khởi đầu',
    titleZh: '一级 · 初级入门',
    cefr: 'A1',
    newWordCount: 300,
    cumulativeWordCount: 300,
    descriptionVi: '300 từ cốt lõi, 12 chủ đề đời sống, 24 ngữ pháp nền tảng & hội thoại giao tiếp căn bản',
    color: '#1E7A6D',
    badgeBg: 'rgba(30, 122, 109, 0.14)',
  },
  {
    id: '2',
    shortLabel: 'HSK 2',
    titleVi: 'Sơ cấp 2 · Giao tiếp',
    titleZh: '二级 · 日常交流',
    cefr: 'A2-',
    newWordCount: 200,
    cumulativeWordCount: 500,
    descriptionVi: '200 từ mới (tích lũy 500), 8 chủ đề thực tế, 20 điểm ngữ pháp & hội thoại thường ngày',
    color: '#2B7A9E',
    badgeBg: 'rgba(43, 122, 158, 0.14)',
  },
  {
    id: '3',
    shortLabel: 'HSK 3',
    titleVi: 'Sơ-Trung cấp · Vững nền',
    titleZh: '三级 · 进阶核心',
    cefr: 'A2–B1',
    newWordCount: 500,
    cumulativeWordCount: 1000,
    descriptionVi: '500 từ mới (tích lũy 1.000), 20 chủ đề toàn diện, 60 ngữ pháp, 20 hội thoại & 3 đề thi thử',
    color: '#C83E32',
    badgeBg: 'rgba(200, 62, 50, 0.14)',
  },
  {
    id: '4',
    shortLabel: 'HSK 4',
    titleVi: 'Trung cấp 1 · Tự tin',
    titleZh: '四级 · 中级进阶',
    cefr: 'B1–B2',
    newWordCount: 1000,
    cumulativeWordCount: 2000,
    descriptionVi: '1.000 từ mới (tích lũy 2.000), 25 chặng học thuật & công sở, 24 ngữ pháp & 10 bài đọc',
    color: '#C9821E',
    badgeBg: 'rgba(201, 130, 30, 0.14)',
  },
  {
    id: '5',
    shortLabel: 'HSK 5',
    titleVi: 'Trung cấp 2 · Lưu loát',
    titleZh: '五级 · 中高级流利',
    cefr: 'B2',
    newWordCount: 1600,
    cumulativeWordCount: 3600,
    descriptionVi: '1.600 từ mới (tích lũy 3.600), 32 chặng đọc báo chí, thảo luận xã hội & 24 ngữ pháp nâng cao',
    color: '#8A398F',
    badgeBg: 'rgba(138, 57, 143, 0.14)',
  },
  {
    id: '6',
    shortLabel: 'HSK 6',
    titleVi: 'Trung-Cao cấp · Chuyên sâu',
    titleZh: '六级 · 高级精读',
    cefr: 'C1',
    newWordCount: 1800,
    cumulativeWordCount: 5400,
    descriptionVi: '1.800 từ mới (tích lũy 5.400), 36 chặng văn viết, thành ngữ & tư duy phản biện',
    color: '#4F5D95',
    badgeBg: 'rgba(79, 93, 149, 0.14)',
  },
  {
    id: '7-9',
    shortLabel: 'HSK 7–9',
    titleVi: 'Cao cấp · Học giả',
    titleZh: '七至九级 · 学术精通',
    cefr: 'C1+–C2',
    newWordCount: 5600,
    cumulativeWordCount: 11000,
    descriptionVi: '5.600 từ cao cấp (tích lũy trọn 11.000 từ CLEC), 56 chuyên đề học thuật, thành ngữ & dịch thuật',
    color: '#9C2B39',
    badgeBg: 'rgba(156, 43, 57, 0.14)',
  },
];

export const VOCAB_HSK_LEVELS: VocabHskLevel[] = ['1', '2', '3', '4', '5', '6', '7-9'];

export function getLevelMeta(level: HskLevel): HskLevelMeta {
  return HSK_LEVELS.find((l) => l.id === level) ?? HSK_LEVELS[1];
}

export function isVocabLevel(level: string): level is VocabHskLevel {
  return (VOCAB_HSK_LEVELS as string[]).includes(level);
}

export function makeUnitKey(level: VocabHskLevel, unitId: number): string {
  return `${level}-${unitId}`;
}

export function getLevelFromVocabId(vocabId: string): VocabHskLevel {
  if (vocabId.startsWith('hsk1-')) return '1';
  if (vocabId.startsWith('hsk2-')) return '2';
  if (vocabId.startsWith('hsk3-')) return '3';
  if (vocabId.startsWith('hsk4-')) return '4';
  if (vocabId.startsWith('hsk5-')) return '5';
  if (vocabId.startsWith('hsk6-')) return '6';
  if (vocabId.startsWith('hsk79-')) return '7-9';
  return '3';
}

