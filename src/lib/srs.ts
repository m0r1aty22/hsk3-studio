import type { SrsCardState, SrsRating } from '../types/progress';

export function getTodayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return getTodayIso(dt);
}

export function createInitialCard(vocabId: string, today: string = getTodayIso()): SrsCardState {
  return {
    vocabId,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    lapses: 0,
    dueDate: today,
    status: 'new',
  };
}

/**
 * Modified SM-2 scheduler optimized for HSK vocabulary retention.
 */
export function reviewSrsCard(
  card: SrsCardState | undefined,
  vocabId: string,
  rating: SrsRating,
  today: string = getTodayIso()
): SrsCardState {
  const prev = card ?? createInitialCard(vocabId, today);
  let { easeFactor, intervalDays, repetitions, lapses } = prev;

  if (rating === 'again') {
    repetitions = 0;
    intervalDays = 0;
    lapses += 1;
    easeFactor = Math.max(1.3, +(easeFactor - 0.2).toFixed(2));
  } else if (rating === 'hard') {
    if (repetitions === 0) {
      intervalDays = 1;
      repetitions = 1;
    } else {
      intervalDays = Math.max(1, Math.round(intervalDays * 1.2));
      repetitions += 1;
    }
    easeFactor = Math.max(1.3, +(easeFactor - 0.15).toFixed(2));
  } else if (rating === 'good') {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 4;
    } else {
      intervalDays = Math.max(2, Math.round(intervalDays * easeFactor));
    }
    repetitions += 1;
  } else {
    // easy
    if (repetitions === 0) {
      intervalDays = 4;
    } else if (repetitions === 1) {
      intervalDays = 7;
    } else {
      intervalDays = Math.max(4, Math.round(intervalDays * easeFactor * 1.3));
    }
    repetitions += 1;
    easeFactor = Math.min(3.0, +(easeFactor + 0.15).toFixed(2));
  }

  let status: SrsCardState['status'] = 'learning';
  if (intervalDays >= 14 && repetitions >= 3) {
    status = 'mastered';
  } else if (intervalDays >= 1) {
    status = 'review';
  }

  return {
    vocabId,
    easeFactor,
    intervalDays,
    repetitions,
    lapses,
    dueDate: addDaysIso(today, intervalDays),
    lastReviewed: today,
    status,
  };
}

export function previewNextIntervalLabel(
  card: SrsCardState | undefined,
  vocabId: string,
  rating: SrsRating,
  today: string = getTodayIso()
): string {
  const next = reviewSrsCard(card, vocabId, rating, today);
  if (next.intervalDays === 0) return 'Ôn lại ngay';
  if (next.intervalDays === 1) return '1 ngày';
  if (next.intervalDays < 30) return `${next.intervalDays} ngày`;
  const months = Math.round(next.intervalDays / 30);
  return `~${months} tháng`;
}

export function getDueVocabIds(
  srsCards: Record<string, SrsCardState>,
  today: string = getTodayIso()
): string[] {
  return Object.values(srsCards)
    .filter((c) => c.dueDate <= today)
    .sort((a, b) => {
      if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      return a.intervalDays - b.intervalDays;
    })
    .map((c) => c.vocabId);
}

export function buildReviewQueue(
  allVocabIds: string[],
  srsCards: Record<string, SrsCardState>,
  options: {
    today?: string;
    filterIds?: string[];
    maxNewCards?: number;
    maxTotal?: number;
  } = {}
): { dueIds: string[]; newIds: string[]; queue: string[] } {
  const today = options.today ?? getTodayIso();
  const maxNew = options.maxNewCards ?? 10;
  const maxTotal = options.maxTotal ?? 30;
  const allowed = options.filterIds ? new Set(options.filterIds) : null;

  const dueIds = getDueVocabIds(srsCards, today).filter((id) => !allowed || allowed.has(id));
  const newIds = allVocabIds
    .filter((id) => !srsCards[id] && (!allowed || allowed.has(id)))
    .slice(0, maxNew);

  const combined = [...dueIds, ...newIds].slice(0, maxTotal);
  return {
    dueIds,
    newIds,
    queue: combined,
  };
}

