import type { HskLevel, VocabHskLevel } from '../types/curriculum';
import type { PlacementLevelStat, PlacementQuestion, PlacementResult } from '../types/progress';
import { VOCAB_HSK_LEVELS } from '../data/levels';
import { getTodayIso } from './srs';

export type SelfAssessmentPreset = 'zero' | 'elementary' | 'intermediate';

export interface PlacementAnswerRecord {
  question: PlacementQuestion;
  chosenIndex: number;
  isCorrect: boolean;
}

export interface AdaptivePlacementSession {
  totalRounds: number;
  questionsPerRound: number;
  silentMode: boolean;
  currentRound: number; // 0-based
  currentBandIndex: number; // 0..6 maps to VOCAB_HSK_LEVELS
  roundQuestions: PlacementQuestion[];
  questionInRound: number; // 0..2
  usedQuestionIds: string[];
  answers: PlacementAnswerRecord[];
  finished: boolean;
}

const BAND_CUMULATIVE_VOCAB: Record<VocabHskLevel, number> = {
  '1': 300,
  '2': 500,
  '3': 1000,
  '4': 2000,
  '5': 3600,
  '6': 5400,
  '7-9': 11000,
};

export function pickRoundQuestions(
  bank: PlacementQuestion[],
  level: VocabHskLevel,
  usedIds: Set<string>,
  silentMode: boolean
): PlacementQuestion[] {
  const targetIdx = VOCAB_HSK_LEVELS.indexOf(level);
  const bandOrder: VocabHskLevel[] = [level];
  for (let d = 1; d < VOCAB_HSK_LEVELS.length; d++) {
    if (targetIdx + d < VOCAB_HSK_LEVELS.length) bandOrder.push(VOCAB_HSK_LEVELS[targetIdx + d]);
    if (targetIdx - d >= 0) bandOrder.push(VOCAB_HSK_LEVELS[targetIdx - d]);
  }

  const picked: PlacementQuestion[] = [];
  const desiredSkills: Array<PlacementQuestion['skill']> = silentMode
    ? ['vocab', 'grammar', 'vocab']
    : ['vocab', 'listening', 'grammar'];

  for (const desired of desiredSkills) {
    for (const lv of bandOrder) {
      const found = bank.find(
        (q) =>
          q.level === lv &&
          q.skill === desired &&
          !usedIds.has(q.id) &&
          !picked.includes(q)
      );
      if (found) {
        picked.push(found);
        break;
      }
    }
  }

  // Fallback fill if any skill slot remained empty
  if (picked.length < 3) {
    for (const lv of bandOrder) {
      for (const q of bank) {
        if (picked.length >= 3) break;
        if (q.level !== lv || usedIds.has(q.id) || picked.includes(q)) continue;
        if (silentMode && q.skill === 'listening') continue;
        picked.push(q);
      }
      if (picked.length >= 3) break;
    }
  }

  return picked.slice(0, 3);
}

export function startAdaptivePlacement(
  bank: PlacementQuestion[],
  preset: SelfAssessmentPreset,
  silentMode: boolean
): AdaptivePlacementSession {
  const startBandIndex = preset === 'zero' ? 0 : preset === 'elementary' ? 1 : 3;
  const startLevel = VOCAB_HSK_LEVELS[startBandIndex];
  const roundQuestions = pickRoundQuestions(bank, startLevel, new Set(), silentMode);

  return {
    totalRounds: 5,
    questionsPerRound: 3,
    silentMode,
    currentRound: 0,
    currentBandIndex: startBandIndex,
    roundQuestions,
    questionInRound: 0,
    usedQuestionIds: roundQuestions.map((q) => q.id),
    answers: [],
    finished: roundQuestions.length === 0,
  };
}

export function submitPlacementAnswer(
  session: AdaptivePlacementSession,
  bank: PlacementQuestion[],
  chosenIndex: number
): AdaptivePlacementSession {
  if (session.finished) return session;
  const currentQ = session.roundQuestions[session.questionInRound];
  if (!currentQ) return { ...session, finished: true };

  const record: PlacementAnswerRecord = {
    question: currentQ,
    chosenIndex,
    isCorrect: chosenIndex === currentQ.correctIndex,
  };
  const nextAnswers = [...session.answers, record];
  const nextQInRound = session.questionInRound + 1;

  // Still inside current round
  if (nextQInRound < session.roundQuestions.length) {
    return {
      ...session,
      answers: nextAnswers,
      questionInRound: nextQInRound,
    };
  }

  // Round completed -> evaluate staircase step
  const nextRound = session.currentRound + 1;
  if (nextRound >= session.totalRounds) {
    return {
      ...session,
      answers: nextAnswers,
      currentRound: nextRound,
      finished: true,
    };
  }

  const roundSlice = nextAnswers.slice(-session.roundQuestions.length);
  const roundCorrect = roundSlice.filter((a) => a.isCorrect).length;
  let nextBandIndex = session.currentBandIndex;

  if (roundCorrect === session.roundQuestions.length) {
    // Perfect round -> climb faster on early rounds so strong users reach HSK 6/7-9 smoothly
    const jump = session.currentRound === 0 && nextBandIndex <= 4 ? 2 : 1;
    nextBandIndex = Math.min(VOCAB_HSK_LEVELS.length - 1, nextBandIndex + jump);
  } else if (roundCorrect >= 2) {
    // Solid pass -> test upper edge
    nextBandIndex = Math.min(VOCAB_HSK_LEVELS.length - 1, nextBandIndex + 1);
  } else {
    // Struggled -> step down to pinpoint solid floor
    nextBandIndex = Math.max(0, nextBandIndex - 1);
  }

  const usedSet = new Set(session.usedQuestionIds);
  let nextQuestions = pickRoundQuestions(
    bank,
    VOCAB_HSK_LEVELS[nextBandIndex],
    usedSet,
    session.silentMode
  );

  // If the target band ran out of unused questions, try adjacent bands
  if (nextQuestions.length === 0) {
    for (const delta of [1, -1, 2, -2]) {
      const alt = nextBandIndex + delta;
      if (alt >= 0 && alt < VOCAB_HSK_LEVELS.length) {
        const cand = pickRoundQuestions(bank, VOCAB_HSK_LEVELS[alt], usedSet, session.silentMode);
        if (cand.length > 0) {
          nextBandIndex = alt;
          nextQuestions = cand;
          break;
        }
      }
    }
  }

  if (nextQuestions.length === 0) {
    return {
      ...session,
      answers: nextAnswers,
      currentRound: nextRound,
      finished: true,
    };
  }

  return {
    ...session,
    answers: nextAnswers,
    currentRound: nextRound,
    currentBandIndex: nextBandIndex,
    roundQuestions: nextQuestions,
    questionInRound: 0,
    usedQuestionIds: [...session.usedQuestionIds, ...nextQuestions.map((q) => q.id)],
    finished: false,
  };
}

export function computePlacementResult(
  session: AdaptivePlacementSession,
  today: string = getTodayIso()
): PlacementResult {
  const byLevel = new Map<VocabHskLevel, { correct: number; total: number }>();
  for (const lv of VOCAB_HSK_LEVELS) {
    byLevel.set(lv, { correct: 0, total: 0 });
  }

  const skillCounts = {
    vocab: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
  };

  for (const a of session.answers) {
    const lvRec = byLevel.get(a.question.level)!;
    lvRec.total += 1;
    if (a.isCorrect) lvRec.correct += 1;

    const sk = skillCounts[a.question.skill];
    sk.total += 1;
    if (a.isCorrect) sk.correct += 1;
  }

  const levelBreakdown: PlacementLevelStat[] = VOCAB_HSK_LEVELS.map((lv) => ({
    level: lv,
    correct: byLevel.get(lv)!.correct,
    total: byLevel.get(lv)!.total,
  })).filter((s) => s.total > 0);

  // Determine highest mastered band (>= 65% accuracy on that band, or >= 2/3)
  let highestSolidIndex = -1;
  let highestAttemptedGoodIndex = -1;

  VOCAB_HSK_LEVELS.forEach((lv, idx) => {
    const stat = byLevel.get(lv)!;
    if (stat.total === 0) return;
    const ratio = stat.correct / stat.total;
    if (ratio >= 0.66) {
      highestSolidIndex = idx;
    } else if (ratio >= 0.34) {
      highestAttemptedGoodIndex = Math.max(highestAttemptedGoodIndex, idx);
    }
  });

  const totalCorrect = session.answers.filter((a) => a.isCorrect).length;
  const totalQuestions = session.answers.length;

  let estimatedLevel: HskLevel = '0';
  let recommendedStartLevel: HskLevel = '0';
  let estimatedVocabCount = 0;

  if (highestSolidIndex === -1) {
    // Struggled even on lowest tested band
    const hsk1 = byLevel.get('1')!;
    if (hsk1.total > 0 && hsk1.correct === 0 && totalCorrect <= 2) {
      estimatedLevel = '0';
      recommendedStartLevel = '0';
      estimatedVocabCount = 30;
    } else {
      estimatedLevel = '0';
      recommendedStartLevel = '1';
      estimatedVocabCount = Math.min(220, Math.max(60, totalCorrect * 25));
    }
  } else {
    const solidLv = VOCAB_HSK_LEVELS[highestSolidIndex];
    estimatedLevel = solidLv;
    const nextIdx = Math.min(VOCAB_HSK_LEVELS.length - 1, highestSolidIndex + 1);
    const solidStat = byLevel.get(solidLv)!;
    const solidRatio = solidStat.correct / Math.max(1, solidStat.total);

    if (solidLv === '7-9') {
      recommendedStartLevel = '7-9';
    } else if (solidRatio >= 0.75) {
      recommendedStartLevel = VOCAB_HSK_LEVELS[nextIdx];
    } else {
      // Passed border of this band -> strengthen it first or step up gently
      recommendedStartLevel = highestAttemptedGoodIndex > highestSolidIndex
        ? VOCAB_HSK_LEVELS[nextIdx]
        : solidLv;
    }

    const baseVocab = BAND_CUMULATIVE_VOCAB[solidLv];
    const nextVocab = BAND_CUMULATIVE_VOCAB[VOCAB_HSK_LEVELS[nextIdx]];
    const nextStat = byLevel.get(VOCAB_HSK_LEVELS[nextIdx])!;
    const bonusRatio =
      nextIdx > highestSolidIndex && nextStat.total > 0
        ? (nextStat.correct / nextStat.total) * 0.6
        : 0.15;
    estimatedVocabCount = Math.round(baseVocab + (nextVocab - baseVocab) * bonusRatio);
  }

  const pct = (c: number, t: number) => (t > 0 ? Math.round((c / t) * 100) : 0);
  const skillScores = {
    vocab: pct(skillCounts.vocab.correct, skillCounts.vocab.total),
    listening:
      skillCounts.listening.total > 0
        ? pct(skillCounts.listening.correct, skillCounts.listening.total)
        : null,
    grammar: pct(skillCounts.grammar.correct, skillCounts.grammar.total),
  };

  let summaryVi = '';
  if (recommendedStartLevel === '0') {
    summaryVi =
      'Bạn đang ở vạch xuất phát — rất lý tưởng để dành 3–5 ngày làm quen Pinyin, 4 thanh điệu và nét cơ bản tại HSK 0 trước khi vào HSK 1!';
  } else if (estimatedLevel === recommendedStartLevel) {
    summaryVi = `Năng lực hiện tại của bạn đang ở vùng HSK ${estimatedLevel} (ước lượng ~${estimatedVocabCount.toLocaleString('vi-VN')} từ). Hãy củng cố thật chắc bậc HSK ${recommendedStartLevel} để bứt phá lên bậc tiếp theo!`;
  } else {
    summaryVi = `Bạn đã nắm khá vững nền tảng HSK ${estimatedLevel} (ước lượng ~${estimatedVocabCount.toLocaleString('vi-VN')} từ). Lộ trình phù hợp nhất để phát triển tiếp là bắt đầu ngay từ HSK ${recommendedStartLevel}!`;
  }

  return {
    id: `pl-${Date.now()}`,
    date: today,
    estimatedLevel,
    recommendedStartLevel,
    estimatedVocabCount,
    totalCorrect,
    totalQuestions,
    silentMode: session.silentMode,
    skillScores,
    levelBreakdown,
    summaryVi,
  };
}
