import { describe, expect, it } from 'vitest';
import {
  addDaysIso,
  buildReviewQueue,
  createInitialCard,
  getDueVocabIds,
  previewNextIntervalLabel,
  reviewSrsCard,
} from '../srs';

describe('SRS SM-2 Engine', () => {
  const today = '2026-11-27';

  it('schedules a new card properly across ratings', () => {
    const again = reviewSrsCard(undefined, 'hsk3-001', 'again', today);
    expect(again.intervalDays).toBe(0);
    expect(again.dueDate).toBe(today);
    expect(again.lapses).toBe(1);
    expect(again.status).toBe('learning');

    const good1 = reviewSrsCard(undefined, 'hsk3-001', 'good', today);
    expect(good1.intervalDays).toBe(1);
    expect(good1.dueDate).toBe('2026-11-28');
    expect(good1.status).toBe('review');

    const easy1 = reviewSrsCard(undefined, 'hsk3-001', 'easy', today);
    expect(easy1.intervalDays).toBe(4);
    expect(easy1.dueDate).toBe('2026-12-01');
  });

  it('promotes a card to mastered after sustained good reviews', () => {
    let card = reviewSrsCard(undefined, 'hsk3-002', 'good', today); // rep 1, int 1
    card = reviewSrsCard(card, 'hsk3-002', 'good', addDaysIso(today, 1)); // rep 2, int 4
    card = reviewSrsCard(card, 'hsk3-002', 'good', addDaysIso(today, 5)); // rep 3, int 10
    expect(card.status).toBe('review');
    card = reviewSrsCard(card, 'hsk3-002', 'good', addDaysIso(today, 15)); // rep 4, int 25
    expect(card.intervalDays).toBeGreaterThanOrEqual(14);
    expect(card.status).toBe('mastered');
  });

  it('never drops easeFactor below 1.3', () => {
    let card = createInitialCard('hsk3-003', today);
    for (let i = 0; i < 15; i++) {
      card = reviewSrsCard(card, 'hsk3-003', 'again', today);
    }
    expect(card.easeFactor).toBe(1.3);
  });

  it('builds a balanced review queue with due cards first and capped new cards', () => {
    const cards = {
      'hsk3-001': { ...createInitialCard('hsk3-001', today), dueDate: '2026-11-25', status: 'review' as const },
      'hsk3-002': { ...createInitialCard('hsk3-002', today), dueDate: '2026-12-05', status: 'review' as const },
      'hsk3-003': { ...createInitialCard('hsk3-003', today), dueDate: '2026-11-27', status: 'learning' as const },
    };
    const due = getDueVocabIds(cards, today);
    expect(due).toEqual(['hsk3-001', 'hsk3-003']);

    const { queue, newIds } = buildReviewQueue(
      ['hsk3-001', 'hsk3-002', 'hsk3-003', 'hsk3-004', 'hsk3-005', 'hsk3-006'],
      cards,
      { today, maxNewCards: 2, maxTotal: 10 }
    );
    expect(newIds).toEqual(['hsk3-004', 'hsk3-005']);
    expect(queue).toEqual(['hsk3-001', 'hsk3-003', 'hsk3-004', 'hsk3-005']);
  });

  it('formats Vietnamese next-interval preview labels', () => {
    expect(previewNextIntervalLabel(undefined, 'hsk3-001', 'again', today)).toBe('Ôn lại ngay');
    expect(previewNextIntervalLabel(undefined, 'hsk3-001', 'good', today)).toBe('1 ngày');
    expect(previewNextIntervalLabel(undefined, 'hsk3-001', 'easy', today)).toBe('4 ngày');
  });
});

