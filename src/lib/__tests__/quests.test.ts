import { describe, expect, it } from 'vitest';
import {
  createDailyQuests,
  evaluateNewBadges,
  incrementQuestProgress,
  updateStreakOnActivity,
} from '../quests';
import { createDefaultProgress } from '../storage';

describe('Streaks, Quests & Badges', () => {
  it('increments streak on consecutive days and awards a freeze at day 7', () => {
    const day6 = updateStreakOnActivity(
      { streak: 6, longestStreak: 6, streakFreezes: 0, lastActiveDate: '2026-11-26' },
      '2026-11-27'
    );
    expect(day6.streak).toBe(7);
    expect(day6.earnedFreeze).toBe(true);
    expect(day6.streakFreezes).toBe(1);
  });

  it('automatically consumes a streak freeze when missing exactly 1 day', () => {
    const res = updateStreakOnActivity(
      { streak: 5, longestStreak: 5, streakFreezes: 1, lastActiveDate: '2026-11-25' },
      '2026-11-27'
    );
    expect(res.usedFreeze).toBe(true);
    expect(res.streak).toBe(6);
    expect(res.streakFreezes).toBe(0);
  });

  it('resets streak when missing 2+ days even with a freeze', () => {
    const res = updateStreakOnActivity(
      { streak: 5, longestStreak: 5, streakFreezes: 2, lastActiveDate: '2026-11-23' },
      '2026-11-27'
    );
    expect(res.usedFreeze).toBe(false);
    expect(res.streak).toBe(1);
    expect(res.longestStreak).toBe(5);
  });

  it('rewards XP once when a daily quest finishes', () => {
    const q = createDailyQuests('2026-11-27');
    const step1 = incrementQuestProgress(q, 'write_hanzi', 2, '2026-11-27');
    expect(step1.newlyCompletedRewardXp).toBe(0);
    const step2 = incrementQuestProgress(step1.nextState, 'write_hanzi', 1, '2026-11-27');
    expect(step2.newlyCompletedRewardXp).toBe(25);
    const step3 = incrementQuestProgress(step2.nextState, 'write_hanzi', 1, '2026-11-27');
    expect(step3.newlyCompletedRewardXp).toBe(0);
  });

  it('unlocks milestone badges based on user progress', () => {
    const p = createDefaultProgress('2026-11-27');
    p.xp = 60;
    p.streak = 3;
    p.masteredHanzi = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
    const unlocked = evaluateNewBadges(p);
    expect(unlocked).toContain('first_step');
    expect(unlocked).toContain('streak_3');
    expect(unlocked).toContain('hanzi_10');
  });
});

