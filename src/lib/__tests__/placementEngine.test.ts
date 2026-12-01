import { describe, expect, it } from 'vitest';
import type { PlacementQuestion } from '../../types/progress';
import type { VocabHskLevel } from '../../types/curriculum';
import { VOCAB_HSK_LEVELS } from '../../data/levels';
import {
  computePlacementResult,
  startAdaptivePlacement,
  submitPlacementAnswer,
} from '../placementEngine';

function buildMockBank(): PlacementQuestion[] {
  const bank: PlacementQuestion[] = [];
  for (const lv of VOCAB_HSK_LEVELS) {
    const skills: Array<PlacementQuestion['skill']> = [
      'vocab', 'vocab', 'vocab', 'vocab',
      'listening', 'listening', 'listening',
      'grammar', 'grammar', 'grammar',
    ];
    skills.forEach((skill, idx) => {
      bank.push({
        id: `mock-${lv}-${idx}`,
        level: lv as VocabHskLevel,
        skill,
        promptVi: `Prompt ${lv} ${skill} ${idx}`,
        options: [
          { zh: '对' },
          { zh: '错1' },
          { zh: '错2' },
          { zh: '错3' },
        ],
        correctIndex: 0,
        explanationVi: 'Giải thích mẫu',
      });
    });
  }
  return bank;
}

describe('Adaptive Placement Engine', () => {
  const bank = buildMockBank();

  it('places a complete beginner answering wrongly at HSK 0', () => {
    let session = startAdaptivePlacement(bank, 'zero', false);
    expect(session.currentBandIndex).toBe(0); // HSK 1

    while (!session.finished) {
      session = submitPlacementAnswer(session, bank, 1); // always wrong
    }
    const result = computePlacementResult(session, '2026-11-28');
    expect(result.estimatedLevel).toBe('0');
    expect(result.recommendedStartLevel).toBe('0');
    expect(result.totalCorrect).toBe(0);
    expect(result.totalQuestions).toBe(15);
  });

  it('climbs rapidly to HSK 7-9 when answering every question correctly', () => {
    let session = startAdaptivePlacement(bank, 'intermediate', false);
    expect(session.currentBandIndex).toBe(3); // HSK 4

    while (!session.finished) {
      session = submitPlacementAnswer(session, bank, 0); // always correct
    }
    const result = computePlacementResult(session, '2026-11-28');
    expect(result.estimatedLevel).toBe('7-9');
    expect(result.recommendedStartLevel).toBe('7-9');
    expect(result.skillScores.vocab).toBe(100);
    expect(result.skillScores.listening).toBe(100);
    expect(result.skillScores.grammar).toBe(100);
  });

  it('skips all listening questions cleanly in silent mode', () => {
    let session = startAdaptivePlacement(bank, 'elementary', true);
    while (!session.finished) {
      const q = session.roundQuestions[session.questionInRound];
      expect(q.skill).not.toBe('listening');
      session = submitPlacementAnswer(session, bank, 0);
    }
    const result = computePlacementResult(session, '2026-11-28');
    expect(result.silentMode).toBe(true);
    expect(result.skillScores.listening).toBeNull();
  });

  it('pinpoints an intermediate learner who passes HSK 1-3 and misses HSK 4+', () => {
    let session = startAdaptivePlacement(bank, 'elementary', false);
    while (!session.finished) {
      const q = session.roundQuestions[session.questionInRound];
      const knowsIt = ['1', '2', '3'].includes(q.level);
      session = submitPlacementAnswer(session, bank, knowsIt ? 0 : 2);
    }
    const result = computePlacementResult(session, '2026-11-28');
    expect(result.estimatedLevel).toBe('3');
    expect(result.recommendedStartLevel).toBe('4');
    expect(result.estimatedVocabCount).toBeGreaterThanOrEqual(1000);
  });
});
