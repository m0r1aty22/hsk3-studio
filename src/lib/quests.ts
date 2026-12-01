import type { DailyQuest, DailyQuestState, QuestType, UserProgress } from '../types/progress';
import { addDaysIso, getTodayIso } from './srs';

const VALID_QUEST_TYPES = new Set<QuestType>([
  'review_srs',
  'write_hanzi',
  'practice_or_dialogue',
  'earn_xp',
]);

export function createDailyQuests(date: string = getTodayIso()): DailyQuestState {
  const quests: DailyQuest[] = [
    {
      id: `${date}-srs`,
      type: 'review_srs',
      titleVi: 'Ôn luyện 10 thẻ từ vựng SRS',
      target: 10,
      progress: 0,
      rewardXp: 30,
      claimed: false,
    },
    {
      id: `${date}-hanzi`,
      type: 'write_hanzi',
      titleVi: 'Tập viết chuẩn nét 3 chữ Hán',
      target: 3,
      progress: 0,
      rewardXp: 25,
      claimed: false,
    },
    {
      id: `${date}-practice`,
      type: 'practice_or_dialogue',
      titleVi: 'Hoàn thành 1 Mini-Game hoặc bài Hội thoại',
      target: 1,
      progress: 0,
      rewardXp: 35,
      claimed: false,
    },
  ];
  return { date, quests };
}

export function ensureTodayQuests(state: DailyQuestState, today: string = getTodayIso()): DailyQuestState {
  if (state.date === today) return state;
  return createDailyQuests(today);
export function ensureTodayQuests(
  state: DailyQuestState | unknown,
  today: string = getTodayIso()
): DailyQuestState {
  if (!state || typeof state !== 'object') return createDailyQuests(today);
  const candidate = state as Partial<DailyQuestState>;
  if (candidate.date !== today || !Array.isArray(candidate.quests) || candidate.quests.length === 0) {
    return createDailyQuests(today);
  }

  const sanitized: DailyQuest[] = [];
  for (const rawQ of candidate.quests) {
    if (!rawQ || typeof rawQ !== 'object') continue;
    const q = rawQ as Partial<DailyQuest>;
    if (!q.type || !VALID_QUEST_TYPES.has(q.type)) continue;
    const target = typeof q.target === 'number' && Number.isFinite(q.target) && q.target > 0 ? Math.floor(q.target) : 1;
    const progress =
      typeof q.progress === 'number' && Number.isFinite(q.progress) && q.progress >= 0
        ? Math.min(target, Math.floor(q.progress))
        : 0;
    const rewardXp =
      typeof q.rewardXp === 'number' && Number.isFinite(q.rewardXp) && q.rewardXp >= 0
        ? Math.floor(q.rewardXp)
        : 25;
    sanitized.push({
      id: typeof q.id === 'string' && q.id ? q.id : `${today}-${q.type}`,
      type: q.type,
      titleVi: typeof q.titleVi === 'string' && q.titleVi ? q.titleVi : 'Nhiệm vụ học tập',
      target,
      progress,
      rewardXp,
      claimed: Boolean(q.claimed),
    });
  }

  return sanitized.length > 0 ? { date: today, quests: sanitized } : createDailyQuests(today);
}

export function incrementQuestProgress(
  questState: DailyQuestState,
  type: QuestType,
  amount: number = 1,
  today: string = getTodayIso()
): { nextState: DailyQuestState; newlyCompletedRewardXp: number } {
  const base = ensureTodayQuests(questState, today);
  const safeAmount = Number.isFinite(amount) && amount > 0 ? Math.floor(amount) : 0;
  let newlyCompletedRewardXp = 0;

  const quests = base.quests.map((q) => {
    if (q.type !== type || q.claimed) return q;
    const nextProgress = Math.min(q.target, q.progress + amount);
    if (q.type !== type || q.claimed || safeAmount === 0) return q;
    const nextProgress = Math.min(q.target, q.progress + safeAmount);
    if (nextProgress >= q.target && !q.claimed) {
      newlyCompletedRewardXp += q.rewardXp;
      return { ...q, progress: nextProgress, claimed: true };
    }
    return { ...q, progress: nextProgress };
  });

  return {
    nextState: { date: base.date, quests },
    newlyCompletedRewardXp,
  };
}

export function computeDaysBetween(fromIso: string, toIso: string): number {
  if (typeof fromIso !== 'string' || typeof toIso !== 'string') return 0;
  const [y1, m1, d1] = fromIso.split('-').map(Number);
  const [y2, m2, d2] = toIso.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  const t1 = Date.UTC(y1, (m1 || 1) - 1, d1 || 1);
  const t2 = Date.UTC(y2, (m2 || 1) - 1, d2 || 1);
  if (!Number.isFinite(t1) || !Number.isFinite(t2)) return 0;
  return Math.round((t2 - t1) / (24 * 60 * 60 * 1000));
}

export function updateStreakOnActivity(
  prev: Pick<UserProgress, 'streak' | 'longestStreak' | 'streakFreezes' | 'lastActiveDate'>,
  today: string = getTodayIso()
): {
  streak: number;
  longestStreak: number;
  streakFreezes: number;
  lastActiveDate: string;
  usedFreeze: boolean;
  earnedFreeze: boolean;
} {
  let { streak, longestStreak, streakFreezes, lastActiveDate } = prev;
  let streak = Number.isFinite(prev.streak) && prev.streak >= 0 ? Math.floor(prev.streak) : 0;
  let longestStreak =
    Number.isFinite(prev.longestStreak) && prev.longestStreak >= 0 ? Math.floor(prev.longestStreak) : 0;
  let streakFreezes =
    Number.isFinite(prev.streakFreezes) && prev.streakFreezes >= 0 ? Math.floor(prev.streakFreezes) : 0;
  const lastActiveDate =
    typeof prev.lastActiveDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(prev.lastActiveDate)
      ? prev.lastActiveDate
      : null;

  let usedFreeze = false;
  let earnedFreeze = false;

  if (!lastActiveDate) {
    streak = 1;
  } else if (lastActiveDate === today) {
    // Already counted today
    if (streak <= 0) streak = 1;
  } else {
    const gap = computeDaysBetween(lastActiveDate, today);
    if (gap === 1) {
      streak += 1;
    } else if (gap === 2 && streakFreezes > 0) {
      streakFreezes -= 1;
      streak += 1;
      usedFreeze = true;
    } else if (gap > 1) {
    } else if (gap > 1 || gap < 0) {
      streak = 1;
    }
  }

  if (lastActiveDate !== today && streak > 0 && streak % 7 === 0 && streakFreezes < 2) {
    streakFreezes += 1;
    earnedFreeze = true;
  }

  longestStreak = Math.max(longestStreak, streak);

  return {
    streak,
    longestStreak,
    streakFreezes,
    lastActiveDate: today,
    usedFreeze,
    earnedFreeze,
  };
}

export function evaluateNewBadges(progress: UserProgress): string[] {
  const owned = new Set(progress.unlockedBadges);
  const earned: string[] = [];
  const add = (id: string, condition: boolean) => {
    if (condition && !owned.has(id)) earned.push(id);
  };

  const srsValues = Object.values(progress.srsCards);
  const masteredCount = srsValues.filter((c) => c.status === 'mastered').length;

  const distinctUnitLevels = new Set(
    progress.completedUnits.map((k) => {
      const idx = k.lastIndexOf('-');
      return idx > 0 ? k.slice(0, idx) : '3';
    })
  );

  const passedExamLevels = new Set(
    progress.examHistory.filter((e) => e.passed).map((e) => e.examLevel ?? '3')
  );

  add('first_step', progress.xp >= 50);
  add('placement_done', progress.placementHistory.length >= 1);
  add('streak_3', progress.streak >= 3);
  add('streak_7', progress.streak >= 7);
  add('vocab_50', srsValues.length >= 50);
  add('vocab_200', srsValues.length >= 200);
  add('vocab_1000', srsValues.length >= 1000);
  add('master_100', masteredCount >= 100);
  add('hanzi_10', progress.masteredHanzi.length >= 10);
  add('hanzi_50', progress.masteredHanzi.length >= 50);
  add('unit_5', progress.completedUnits.length >= 5);
  add('unit_20', progress.completedUnits.length >= 20);
  add('multi_level', distinctUnitLevels.size >= 2);
  add('arcade_5', progress.gamesPlayed >= 5);
  add('exam_pass', progress.examHistory.some((e) => e.passed));
  add('exam_3_levels', passedExamLevels.size >= 3);

  return earned;
}

export function getLast7DaysHistory(
  historyByDate: Record<string, number>,
  today: string = getTodayIso()
): Array<{ date: string; label: string; xp: number; isToday: boolean }> {
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const result = [];
  for (let offset = -6; offset <= 0; offset++) {
    const iso = addDaysIso(today, offset);
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const rawXp = historyByDate?.[iso];
    const xp = typeof rawXp === 'number' && Number.isFinite(rawXp) && rawXp > 0 ? Math.floor(rawXp) : 0;
    result.push({
      date: iso,
      label: dayNames[dt.getDay()],
      xp: historyByDate[iso] ?? 0,
      xp,
      isToday: offset === 0,
    });
  }
  return result;
}
