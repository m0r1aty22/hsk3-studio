import type { DialogueLesson, GrammarPoint, VocabHskLevel } from '../types/curriculum';
import type { MockExam } from '../types/exam';
import { GRAMMAR_POINTS as HSK3_GRAMMAR } from './grammar';
import { EXTRA_GRAMMAR_POINTS } from './grammarLevels';
import { DIALOGUES as HSK3_DIALOGUES } from './dialogues';
import { EXTRA_DIALOGUES } from './dialoguesLevels';
import { MOCK_EXAMS as HSK3_EXAMS } from './exams';
import { EXTRA_MOCK_EXAMS } from './examsLevels';

export const ALL_GRAMMAR_POINTS: GrammarPoint[] = [
  ...EXTRA_GRAMMAR_POINTS.filter((g) => g.level === '1' || g.level === '2'),
  ...HSK3_GRAMMAR.map((g) => ({ ...g, level: '3' as VocabHskLevel })),
  ...EXTRA_GRAMMAR_POINTS.filter((g) => g.level !== '1' && g.level !== '2'),
];

export const ALL_DIALOGUES: DialogueLesson[] = [
  ...EXTRA_DIALOGUES.filter((d) => d.level === '1' || d.level === '2'),
  ...HSK3_DIALOGUES.map((d) => ({ ...d, level: '3' as VocabHskLevel })),
  ...EXTRA_DIALOGUES.filter((d) => d.level !== '1' && d.level !== '2'),
];

export const ALL_MOCK_EXAMS: MockExam[] = [
  ...EXTRA_MOCK_EXAMS.filter((e) => e.level === '1' || e.level === '2'),
  ...HSK3_EXAMS.map((e) => ({ ...e, level: '3' as VocabHskLevel })),
  ...EXTRA_MOCK_EXAMS.filter((e) => e.level !== '1' && e.level !== '2'),
];

export function getGrammarForLevel(level: VocabHskLevel): GrammarPoint[] {
  return ALL_GRAMMAR_POINTS.filter((g) => (g.level ?? '3') === level);
}

export function getGrammarForUnit(level: VocabHskLevel, unitId: number): GrammarPoint[] {
  const levelPoints = getGrammarForLevel(level);
  const direct = levelPoints.filter((g) => g.unitId === unitId);
  if (direct.length > 0) return direct;
  if (levelPoints.length === 0) return [];
  // For high levels (4..7-9) where units outnumber grammar points, pick 2 rotating focused points
  const start = ((unitId - 1) * 2) % levelPoints.length;
  return [levelPoints[start], levelPoints[(start + 1) % levelPoints.length]];
}

export function getDialoguesForLevel(level: VocabHskLevel): DialogueLesson[] {
  return ALL_DIALOGUES.filter((d) => (d.level ?? '3') === level);
}

export function getDialogueForUnit(level: VocabHskLevel, unitId: number): DialogueLesson | undefined {
  const list = getDialoguesForLevel(level);
  const direct = list.find((d) => d.unitId === unitId);
  if (direct) return direct;
  if (list.length === 0) return undefined;
  return list[(unitId - 1) % list.length];
}

export function getExamsForLevel(level: VocabHskLevel): MockExam[] {
  return ALL_MOCK_EXAMS.filter((e) => (e.level ?? '3') === level);
}

