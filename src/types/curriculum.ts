export type HskLevel = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7-9';
export type VocabHskLevel = Exclude<HskLevel, '0'>;

export interface HskLevelMeta {
  id: HskLevel;
  shortLabel: string;
  titleVi: string;
  titleZh: string;
  cefr: string;
  newWordCount: number;
  cumulativeWordCount: number;
  descriptionVi: string;
  color: string;
  badgeBg: string;
}

export interface VocabExample {
  zh: string;
  pinyin: string;
  vi: string;
}

export interface VocabEntry {
  id: string;
  level?: VocabHskLevel;
  syllabusNo: number;
  officialHeadword: string;
  simplified: string;
  traditional: string;
  pinyin: string;
  numericPinyin: string;
  hanViet: string;
  pos: string;
  meaningVi: string;
  radical: string;
  classifiers?: string[];
  unitId: number;
  example?: VocabExample;
  usageNote?: string;
}

export interface SearchIndexEntry {
  id: string;
  level: VocabHskLevel;
  unitId: number;
  syllabusNo: number;
  simplified: string;
  traditional: string;
  pinyin: string;
  numericPinyin: string;
  hanViet: string;
  pos: string;
  meaningVi: string;
  radical: string;
}

export interface UnitMeta {
  id: number;
  level?: VocabHskLevel;
  stage: 1 | 2 | 3 | 4;
  stageLabel: string;
  titleVi: string;
  titleZh: string;
  pinyin: string;
  subtitleVi: string;
  icon: string;
  color: string;
  wordCount?: number;
}

export interface GrammarPoint {
  id: string;
  level?: VocabHskLevel;
  unitId: number;
  title: string;
  pattern: string;
  explanationVi: string;
  vietnamesePitfall: string;
  examples: VocabExample[];
}

export interface DialogueLine {
  speaker: string;
  zh: string;
  pinyin: string;
  vi: string;
}

export interface DialogueQuestion {
  questionZh: string;
  questionVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface DialogueLesson {
  id: string;
  level?: VocabHskLevel;
  unitId: number;
  titleZh: string;
  titleVi: string;
  settingVi: string;
  lines: DialogueLine[];
  comprehension: DialogueQuestion[];
}

export interface HanziIndexItem {
  char: string;
  vocabIds: string[];
  unitIds: number[];
  levels?: VocabHskLevel[];
  minLevel?: VocabHskLevel;
  radical: string;
  hasStrokeData: boolean;
}
