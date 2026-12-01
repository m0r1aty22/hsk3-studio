import type { VocabHskLevel } from './curriculum';

export type ExamSectionType = 'listening' | 'reading' | 'writing';

export interface ListeningTrueFalseQuestion {
  id: string;
  kind: 'listening_tf';
  section: 'listening';
  audioScriptZh: string;
  audioPinyin: string;
  statementZh: string;
  statementPinyin: string;
  correct: boolean;
  explanationVi: string;
  relatedVocabIds: string[];
}

export interface ListeningMcqQuestion {
  id: string;
  kind: 'listening_mcq';
  section: 'listening';
  dialogueLines: Array<{ speaker: string; zh: string; pinyin: string }>;
  questionZh: string;
  questionPinyin: string;
  options: Array<{ label: string; zh: string; pinyin: string }>;
  correctIndex: number;
  explanationVi: string;
  relatedVocabIds: string[];
}

export interface ReadingMcqQuestion {
  id: string;
  kind: 'reading_mcq';
  section: 'reading';
  subType: 'match_reply' | 'fill_blank' | 'passage';
  passageZh?: string;
  passagePinyin?: string;
  promptZh: string;
  promptPinyin: string;
  options: Array<{ label: string; zh: string; pinyin: string }>;
  correctIndex: number;
  explanationVi: string;
  relatedVocabIds: string[];
}

export interface WritingReorderQuestion {
  id: string;
  kind: 'writing_reorder';
  section: 'writing';
  promptVi: string;
  tokens: string[];
  correctSentence: string;
  acceptedVariants?: string[];
  pinyin: string;
  explanationVi: string;
  relatedVocabIds: string[];
}

export interface WritingClozeQuestion {
  id: string;
  kind: 'writing_cloze';
  section: 'writing';
  sentenceBefore: string;
  sentenceAfter: string;
  targetPinyin: string;
  hintVi: string;
  correctHanzi: string;
  quickChoices: string[];
  explanationVi: string;
  relatedVocabIds: string[];
}

export type ExamQuestion =
  | ListeningTrueFalseQuestion
  | ListeningMcqQuestion
  | ReadingMcqQuestion
  | WritingReorderQuestion
  | WritingClozeQuestion;

export interface MockExam {
  id: string;
  level?: VocabHskLevel;
  number: number;
  titleVi: string;
  subtitleVi: string;
  difficultyVi: string;
  timeLimitMinutes: number;
  passingScore: number;
  questions: ExamQuestion[];
}

export interface ExamGradingResult {
  listeningCorrect: number;
  listeningTotal: number;
  listeningScore: number;
  readingCorrect: number;
  readingTotal: number;
  readingScore: number;
  writingCorrect: number;
  writingTotal: number;
  writingScore: number;
  totalScore: number;
  passed: boolean;
  questionResults: Record<string, { isCorrect: boolean; userAnswer: string; expectedAnswer: string }>;
  wrongVocabIds: string[];
}
