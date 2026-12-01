import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { HskLevel, VocabHskLevel } from '../types/curriculum';
import type {
  ExamAttemptSummary,
  LastStudyTarget,
  LearningSettings,
  PlacementResult,
  QuestType,
  SrsRating,
  UserProgress,
} from '../types/progress';
import { BADGES, getRankForXp } from '../data/badges';
import { makeUnitKey } from '../data/levels';
import { createInitialCard, getTodayIso, reviewSrsCard } from '../lib/srs';
import {
  ensureTodayQuests,
  evaluateNewBadges,
  incrementQuestProgress,
  updateStreakOnActivity,
} from '../lib/quests';
import {
  createDefaultProgress,
  exportProgressJson,
  loadProgress,
  parseImportedProgressJson,
  saveProgress,
} from '../lib/storage';
import { playFeedbackChime } from '../lib/speech';

export interface ToastNotice {
  id: string;
  title: string;
  subtitle?: string;
  tone: 'info' | 'success' | 'gold';
}

function mergeMistakeIds(existing: string[], incoming: string[], maxItems: number = 200): string[] {
  const cleanIncoming = incoming.map((s) => s.trim()).filter(Boolean);
  if (cleanIncoming.length === 0) return existing;
  const incomingSet = new Set(cleanIncoming);
  return [...Array.from(incomingSet), ...existing.filter((id) => !incomingSet.has(id))].slice(0, maxItems);
}

interface LearningContextValue {
  progress: UserProgress;
  todayXp: number;
  toasts: ToastNotice[];
  dismissToast: (id: string) => void;
  pushToast: (title: string, subtitle?: string, tone?: ToastNotice['tone']) => void;
  setActiveLevel: (level: HskLevel) => void;
  recordLastStudyTarget: (
    level: VocabHskLevel,
    unitId: number,
    tab?: LastStudyTarget['tab']
  ) => void;
  recordVocabMistake: (vocabIds: string[]) => void;
  clearMistakeVocab: (vocabId?: string) => void;
  recordPlacementResult: (result: PlacementResult, applyLevel?: boolean) => void;
  addXp: (amount: number, questType?: QuestType, questIncrement?: number) => void;
  enrollVocabToSrs: (vocabIds: string[]) => number;
  rateVocabCard: (vocabId: string, rating: SrsRating) => void;
  toggleBookmark: (vocabId: string) => void;
  markHanziMastered: (char: string) => void;
  recordDialogueCompleted: (level: VocabHskLevel, unitId: number) => void;
  recordUnitQuizResult: (level: VocabHskLevel, unitId: number, scorePct: number) => void;
  recordPracticeGame: (xpEarned: number, matchSeconds?: number) => void;
  recordUnitQuizResult: (
    level: VocabHskLevel,
    unitId: number,
    scorePct: number,
    wrongVocabIds?: string[]
  ) => void;
  recordPracticeGame: (xpEarned: number, matchSeconds?: number, wrongVocabIds?: string[]) => void;
  recordExamAttempt: (attempt: ExamAttemptSummary) => void;
  updateSettings: (patch: Partial<LearningSettings>) => void;
  setDailyGoalXp: (goal: 50 | 100 | 200) => void;
  exportBackup: () => string;
  importBackup: (jsonText: string) => { ok: true } | { ok: false; error: string };
  resetAllProgress: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [toasts, setToasts] = useState<ToastNotice[]>([]);
  const timersRef = useRef<Set<number>>(new Set());

  const scheduleTimer = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, delayMs);
    timersRef.current.add(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.settings.theme]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, subtitle?: string, tone: ToastNotice['tone'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, subtitle, tone }]);
      window.setTimeout(() => {
      scheduleTimer(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
    [scheduleTimer]
  );

  const mutateWithRewards = useCallback(
    (
      updater: (prev: UserProgress, today: string) => {
        next: UserProgress;
        xpDelta?: number;
        questType?: QuestType;
        questIncrement?: number;
      }
    ) => {
      const today = getTodayIso();
      const pendingNotices: Array<{
        title: string;
        subtitle?: string;
        tone: ToastNotice['tone'];
        sound?: 'success' | 'levelup';
      }> = [];

      setProgress((prev) => {
        const syncedPrev: UserProgress = {
          ...prev,
          dailyQuests: ensureTodayQuests(prev.dailyQuests, today),
        };
        const { next: draft, xpDelta = 0, questType, questIncrement = 1 } = updater(syncedPrev, today);

        let totalXpDelta = xpDelta;
        let nextQuests = draft.dailyQuests;

        if (questType) {
          const qRes = incrementQuestProgress(draft.dailyQuests, questType, questIncrement, today);
          nextQuests = qRes.nextState;
          if (qRes.newlyCompletedRewardXp > 0) {
            totalXpDelta += qRes.newlyCompletedRewardXp;
            pendingNotices.push({
              title: `Hoàn thành nhiệm vụ ngày (+${qRes.newlyCompletedRewardXp} XP)`,
              subtitle: 'Tiếp tục giữ nhịp học rất tốt!',
              tone: 'gold',
              sound: 'levelup',
            });
          }
        }

        let updated: UserProgress = {
          ...draft,
          dailyQuests: nextQuests,
        };

        if (totalXpDelta > 0) {
          const prevRank = getRankForXp(syncedPrev.xp).current.level;
          const streakRes = updateStreakOnActivity(updated, today);
          const prevTodayXp = updated.historyByDate[today] ?? 0;
          const newXp = updated.xp + totalXpDelta;
          const nextRank = getRankForXp(newXp).current;

          updated = {
            ...updated,
            xp: newXp,
            streak: streakRes.streak,
            longestStreak: streakRes.longestStreak,
            streakFreezes: streakRes.streakFreezes,
            lastActiveDate: streakRes.lastActiveDate,
            historyByDate: {
              ...updated.historyByDate,
              [today]: prevTodayXp + totalXpDelta,
            },
          };

          if (streakRes.usedFreeze) {
            pendingNotices.push({
              title: 'Khiên bảo vệ Streak đã kích hoạt!',
              subtitle: `Chuỗi ${streakRes.streak} ngày của bạn đã được giữ nguyên.`,
              tone: 'gold',
            });
          }
          if (streakRes.earnedFreeze) {
            pendingNotices.push({
              title: 'Nhận thêm 1 Khiên bảo vệ Streak!',
              subtitle: `Chúc mừng cột mốc ${streakRes.streak} ngày học liên tiếp.`,
              tone: 'gold',
              sound: 'levelup',
            });
          }
          if (nextRank.level > prevRank) {
            pendingNotices.push({
              title: `Thăng cấp: ${nextRank.titleVi} (${nextRank.titleZh})!`,
              subtitle: `Bạn đã đạt ${newXp} XP trên hành trình HSK Studio.`,
              tone: 'gold',
              sound: 'levelup',
            });
          }
        }

        const newBadges = evaluateNewBadges(updated);
        if (newBadges.length > 0) {
          updated = {
            ...updated,
            unlockedBadges: [...updated.unlockedBadges, ...newBadges],
          };
          newBadges.forEach((bid) => {
            const def = BADGES.find((b) => b.id === bid);
            if (def) {
              pendingNotices.push({
                title: `Mở khóa huy hiệu: ${def.titleVi}`,
                subtitle: def.descriptionVi,
                tone: 'gold',
                sound: 'levelup',
              });
            }
          });
        }

        return updated;
      });

      window.setTimeout(() => {
        pendingNotices.forEach((n) => {
          pushToast(n.title, n.subtitle, n.tone);
          if (n.sound) playFeedbackChime(n.sound, progress.settings.soundEffects);
        });
      }, 0);
      if (pendingNotices.length > 0) {
        scheduleTimer(() => {
          pendingNotices.forEach((n) => {
            pushToast(n.title, n.subtitle, n.tone);
            if (n.sound) playFeedbackChime(n.sound, progress.settings.soundEffects);
          });
        }, 0);
      }
    },
    [progress.settings.soundEffects, pushToast]
    [progress.settings.soundEffects, pushToast, scheduleTimer]
  );

  const setActiveLevel = useCallback((level: HskLevel) => {
    setProgress((prev) => ({ ...prev, activeLevel: level }));
  }, []);

  const recordLastStudyTarget = useCallback(
    (level: VocabHskLevel, unitId: number, tab?: LastStudyTarget['tab']) => {
      setProgress((prev) => {
        const cur = prev.lastStudyTarget;
        if (cur && cur.level === level && cur.unitId === unitId && cur.tab === tab) {
          return prev;
        }
        return {
          ...prev,
          lastStudyTarget: {
            level,
            unitId,
            ...(tab ? { tab } : {}),
            updatedAt: new Date().toISOString(),
          },
        };
      });
    },
    []
  );

  const recordVocabMistake = useCallback((vocabIds: string[]) => {
    if (!vocabIds.length) return;
    setProgress((prev) => ({
      ...prev,
      mistakeVocabIds: mergeMistakeIds(prev.mistakeVocabIds, vocabIds),
    }));
  }, []);

  const clearMistakeVocab = useCallback((vocabId?: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakeVocabIds: vocabId ? prev.mistakeVocabIds.filter((id) => id !== vocabId) : [],
    }));
  }, []);

  const recordPlacementResult = useCallback(
    (result: PlacementResult, applyLevel: boolean = false) => {
      mutateWithRewards((prev) => ({
        next: {
          ...prev,
          activeLevel: applyLevel ? result.recommendedStartLevel : prev.activeLevel,
          placementHistory: [result, ...prev.placementHistory].slice(0, 15),
        },
        xpDelta: 50,
      }));
    },
    [mutateWithRewards]
  );

  const addXp = useCallback(
    (amount: number, questType?: QuestType, questIncrement: number = 1) => {
      mutateWithRewards((prev) => ({
        next: prev,
        xpDelta: amount,
        questType,
        questIncrement,
      }));
    },
    [mutateWithRewards]
  );

  const enrollVocabToSrs = useCallback(
    (vocabIds: string[]) => {
      const today = getTodayIso();
      const addedCount = vocabIds.filter((id) => !progress.srsCards[id]).length;
      if (addedCount === 0) return 0;
      mutateWithRewards((prev) => {
        const nextCards = { ...prev.srsCards };
        let actualAdded = 0;
        for (const id of vocabIds) {
          if (!nextCards[id]) {
            nextCards[id] = createInitialCard(id, today);
            actualAdded += 1;
          }
        }
        return {
          next: { ...prev, srsCards: nextCards },
          xpDelta: actualAdded > 0 ? Math.min(25, actualAdded * 3) : 0,
        };
      });
      return addedCount;
    },
    [mutateWithRewards, progress.srsCards]
  );

  const rateVocabCard = useCallback(
    (vocabId: string, rating: SrsRating) => {
      const xpByRating: Record<SrsRating, number> = {
        again: 3,
        hard: 6,
        good: 10,
        easy: 12,
      };
      mutateWithRewards((prev, today) => {
        const updatedCard = reviewSrsCard(prev.srsCards[vocabId], vocabId, rating, today);
        let nextMistakes = prev.mistakeVocabIds;
        if (rating === 'again') {
          nextMistakes = mergeMistakeIds(prev.mistakeVocabIds, [vocabId]);
        } else if (rating === 'easy' || (rating === 'good' && updatedCard.repetitions >= 2)) {
          nextMistakes = prev.mistakeVocabIds.filter((id) => id !== vocabId);
        }
        return {
          next: {
            ...prev,
            mistakeVocabIds: nextMistakes,
            srsCards: {
              ...prev.srsCards,
              [vocabId]: updatedCard,
            },
          },
          xpDelta: xpByRating[rating],
          questType: 'review_srs',
          questIncrement: 1,
        };
      });
    },
    [mutateWithRewards]
  );

  const toggleBookmark = useCallback((vocabId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(vocabId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== vocabId)
          : [...prev.bookmarks, vocabId],
      };
    });
  }, []);

  const markHanziMastered = useCallback(
    (char: string) => {
      mutateWithRewards((prev) => {
        const already = prev.masteredHanzi.includes(char);
        return {
          next: {
            ...prev,
            masteredHanzi: already ? prev.masteredHanzi : [...prev.masteredHanzi, char],
          },
          xpDelta: already ? 8 : 18,
          questType: 'write_hanzi',
          questIncrement: 1,
        };
      });
    },
    [mutateWithRewards]
  );

  const recordDialogueCompleted = useCallback(
    (level: VocabHskLevel, unitId: number) => {
      const key = makeUnitKey(level, unitId);
      mutateWithRewards((prev) => {
        const already = prev.completedDialogues.includes(key);
        return {
          next: {
            ...prev,
            completedDialogues: already ? prev.completedDialogues : [...prev.completedDialogues, key],
          },
          xpDelta: already ? 10 : 25,
          questType: 'practice_or_dialogue',
          questIncrement: 1,
        };
      });
    },
    [mutateWithRewards]
  );

  const recordUnitQuizResult = useCallback(
    (level: VocabHskLevel, unitId: number, scorePct: number) => {
    (level: VocabHskLevel, unitId: number, scorePct: number, wrongVocabIds: string[] = []) => {
      const key = makeUnitKey(level, unitId);
      mutateWithRewards((prev) => {
        const prevBest = prev.unitQuizBestScores[key] ?? 0;
        const passed = scorePct >= 70;
        const completedUnits =
          passed && !prev.completedUnits.includes(key)
            ? [...prev.completedUnits, key]
            : prev.completedUnits;
        return {
          next: {
            ...prev,
            completedUnits,
            mistakeVocabIds: mergeMistakeIds(prev.mistakeVocabIds, wrongVocabIds),
            unitQuizBestScores: {
              ...prev.unitQuizBestScores,
              [key]: Math.max(prevBest, scorePct),
            },
          },
          xpDelta: passed ? 40 : 15,
          questType: 'practice_or_dialogue',
          questIncrement: 1,
        };
      });
    },
    [mutateWithRewards]
  );

  const recordPracticeGame = useCallback(
    (xpEarned: number, matchSeconds?: number) => {
    (xpEarned: number, matchSeconds?: number, wrongVocabIds: string[] = []) => {
      mutateWithRewards((prev) => ({
        next: {
          ...prev,
          gamesPlayed: prev.gamesPlayed + 1,
          mistakeVocabIds: mergeMistakeIds(prev.mistakeVocabIds, wrongVocabIds),
          bestMatchSeconds:
            matchSeconds != null
              ? prev.bestMatchSeconds == null
                ? matchSeconds
                : Math.min(prev.bestMatchSeconds, matchSeconds)
              : prev.bestMatchSeconds,
        },
        xpDelta: xpEarned,
        questType: 'practice_or_dialogue',
        questIncrement: 1,
      }));
    },
    [mutateWithRewards]
  );

  const recordExamAttempt = useCallback(
    (attempt: ExamAttemptSummary) => {
      mutateWithRewards((prev) => ({
        next: {
          ...prev,
          mistakeVocabIds: mergeMistakeIds(prev.mistakeVocabIds, attempt.wrongVocabIds ?? []),
          examHistory: [attempt, ...prev.examHistory].slice(0, 30),
        },
        xpDelta: attempt.passed ? 90 : 45,
        questType: 'practice_or_dialogue',
        questIncrement: 1,
      }));
    },
    [mutateWithRewards]
  );

  const updateSettings = useCallback((patch: Partial<LearningSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const setDailyGoalXp = useCallback((goal: 50 | 100 | 200) => {
    setProgress((prev) => ({ ...prev, dailyGoalXp: goal }));
  }, []);

  const exportBackup = useCallback(() => exportProgressJson(progress), [progress]);

  const importBackup = useCallback(
    (jsonText: string) => {
      const res = parseImportedProgressJson(jsonText);
      if (res.ok) {
        setProgress(res.progress);
        pushToast(
          'Đã khôi phục dữ liệu học tập!',
          `Tổng ${res.progress.xp} XP · Chuỗi ${res.progress.streak} ngày`,
          'success'
        );
        return { ok: true as const };
      }
      return res;
    },
    [pushToast]
  );

  const resetAllProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
    pushToast('Đã đặt lại toàn bộ tiến độ học tập', undefined, 'info');
  }, [pushToast]);

  const todayXp = progress.historyByDate[getTodayIso()] ?? 0;

  const value = useMemo<LearningContextValue>(
    () => ({
      progress,
      todayXp,
      toasts,
      dismissToast,
      pushToast,
      setActiveLevel,
      recordLastStudyTarget,
      recordVocabMistake,
      clearMistakeVocab,
      recordPlacementResult,
      addXp,
      enrollVocabToSrs,
      rateVocabCard,
      toggleBookmark,
      markHanziMastered,
      recordDialogueCompleted,
      recordUnitQuizResult,
      recordPracticeGame,
      recordExamAttempt,
      updateSettings,
      setDailyGoalXp,
      exportBackup,
      importBackup,
      resetAllProgress,
    }),
    [
      progress,
      todayXp,
      toasts,
      dismissToast,
      pushToast,
      setActiveLevel,
      recordLastStudyTarget,
      recordVocabMistake,
      clearMistakeVocab,
      recordPlacementResult,
      addXp,
      enrollVocabToSrs,
      rateVocabCard,
      toggleBookmark,
      markHanziMastered,
      recordDialogueCompleted,
      recordUnitQuizResult,
      recordPracticeGame,
      recordExamAttempt,
      updateSettings,
      setDailyGoalXp,
      exportBackup,
      importBackup,
      resetAllProgress,
    ]
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used within LearningProvider');
  return ctx;
}
