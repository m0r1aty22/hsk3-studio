import type { HskLevel, VocabHskLevel } from './curriculum';

export type SrsStatus = 'new' | 'learning' | 'review' | 'mastered';
export type SrsRating = 'again' | 'hard' | 'good' | 'easy';
export type ReviewMode = 'mixed' | 'hanzi-to-vi' | 'audio-to-hanzi' | 'vi-to-hanzi' | 'cloze';

export interface SrsCardState {
  vocabId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  dueDate: string; // YYYY-MM-DD
  lastReviewed?: string;
  status: SrsStatus;
}

export type QuestType = 'review_srs' | 'write_hanzi' | 'practice_or_dialogue' | 'earn_xp';

export interface DailyQuest {
  id: string;
  type: QuestType;
  titleVi: string;
  target: number;
  progress: number;
  rewardXp: number;
  claimed: boolean;
}

export interface DailyQuestState {
  date: string; // YYYY-MM-DD
  quests: DailyQuest[];
}

export interface ExamAttemptSummary {
  id: string;
  examId: string;
  examLevel?: VocabHskLevel;
  examTitle: string;
  date: string;
  listeningScore: number;
  readingScore: number;
  writingScore: number;
  totalScore: number;
  passed: boolean;
  durationSec: number;
  wrongVocabIds: string[];
}

export type PlacementSkill = 'vocab' | 'listening' | 'grammar';

export interface PlacementQuestion {
  id: string;
  level: VocabHskLevel;
  skill: PlacementSkill;
  promptVi: string;
  promptZh?: string;
  promptPinyin?: string;
  audioZh?: string;
  options: Array<{ zh: string; pinyin?: string; vi?: string }>;
  correctIndex: number;
  explanationVi: string;
}

export interface PlacementLevelStat {
  level: VocabHskLevel;
  correct: number;
  total: number;
}

export interface PlacementResult {
  id: string;
  date: string;
  estimatedLevel: HskLevel;
  recommendedStartLevel: HskLevel;
  estimatedVocabCount: number;
  totalCorrect: number;
  totalQuestions: number;
  silentMode: boolean;
  skillScores: {
    vocab: number; // 0..100
    listening: number | null; // null if skipped in silent mode
    grammar: number; // 0..100
  };
  levelBreakdown: PlacementLevelStat[];
  summaryVi: string;
}

export interface LastStudyTarget {
  level: VocabHskLevel;
  unitId: number;
  tab?: 'vocab' | 'grammar' | 'dialogue' | 'quiz';
  updatedAt: string;
}

export interface LearningSettings {
  theme: 'light' | 'dark';
  showPinyin: boolean;
  toneColors: boolean;
  speechRate: number; // 0.75 | 0.9 | 1.0 | 1.15
  preferredVoiceUri: string;
  soundEffects: boolean;
  dailyNewCardLimit: number;
}

export interface UserProgress {
  version: number;
  activeLevel: HskLevel;
  xp: number;
  streak: number;
  longestStreak: number;
  streakFreezes: number;
  lastActiveDate: string | null;
  dailyGoalXp: 50 | 100 | 200;
  historyByDate: Record<string, number>; // YYYY-MM-DD -> XP earned
  srsCards: Record<string, SrsCardState>;
  masteredHanzi: string[];
  completedUnits: string[]; // format: `${level}-${unitId}`, e.g. "3-1", "1-4"
  unitQuizBestScores: Record<string, number>; // key: `${level}-${unitId}`
  completedDialogues: string[]; // format: `${level}-${unitId}`
  bookmarks: string[];
  mistakeVocabIds: string[];
  lastStudyTarget: LastStudyTarget | null;
  dailyQuests: DailyQuestState;
  unlockedBadges: string[];
  examHistory: ExamAttemptSummary[];
  placementHistory: PlacementResult[];
  gamesPlayed: number;
  bestMatchSeconds: number | null;
  settings: LearningSettings;
}

export interface BadgeDef {
  id: string;
  titleVi: string;
  descriptionVi: string;
  icon: string;
  color: string;
}
