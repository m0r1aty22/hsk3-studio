import { describe, expect, it } from 'vitest';
import {
  createDefaultProgress,
  exportProgressJson,
  mergeWithDefaults,
  parseImportedProgressJson,
} from '../storage';

describe('Storage, Migration v1->v2 & Backup JSON', () => {
  it('defaults new users to activeLevel 1 and schema version 2', () => {
    const fresh = createDefaultProgress('2026-11-28');
    expect(fresh.version).toBe(2);
    expect(fresh.activeLevel).toBe('1');
    expect(fresh.placementHistory).toEqual([]);
  });

  it('migrates legacy v1 HSK 3 progress cleanly without data loss', () => {
    const legacyV1 = {
      version: 1,
      xp: 350,
      streak: 6,
      completedUnits: [1, 2, 5],
      unitQuizBestScores: { 1: 90, 2: 80 },
      completedDialogues: [1],
      bookmarks: ['hsk3-001'],
      srsCards: {
        'hsk3-001': {
          vocabId: 'hsk3-001',
          easeFactor: 2.5,
          intervalDays: 4,
          repetitions: 2,
          lapses: 0,
          dueDate: '2026-12-01',
          status: 'review',
        },
      },
    };
    const migrated = mergeWithDefaults(legacyV1, '2026-11-28');
    expect(migrated.version).toBe(2);
    expect(migrated.activeLevel).toBe('3'); // Preserves HSK 3 for existing learners
    expect(migrated.xp).toBe(350);
    expect(migrated.completedUnits).toEqual(['3-1', '3-2', '3-5']);
    expect(migrated.unitQuizBestScores).toEqual({ '3-1': 90, '3-2': 80 });
    expect(migrated.completedDialogues).toEqual(['3-1']);
    expect(migrated.srsCards['hsk3-001']).toBeTruthy();
  });

  it('round-trips exported backup cleanly (v1 & v2 envelopes)', () => {
    const initial = createDefaultProgress('2026-11-28');
    initial.activeLevel = '4';
    initial.xp = 420;
    initial.streak = 9;
    initial.bookmarks = ['hsk3-001', 'hsk4-0015'];

    const json = exportProgressJson(initial);
    const parsed = parseImportedProgressJson(json, '2026-11-28');
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.progress.activeLevel).toBe('4');
      expect(parsed.progress.xp).toBe(420);
      expect(parsed.progress.streak).toBe(9);
      expect(parsed.progress.bookmarks).toEqual(['hsk3-001', 'hsk4-0015']);
    }
  });

  it('rejects malformed or unrelated JSON safely', () => {
    expect(parseImportedProgressJson('not json').ok).toBe(false);
    expect(parseImportedProgressJson('{"foo": "bar"}').ok).toBe(false);
    expect(parseImportedProgressJson('{"xp": null}').ok).toBe(false);
    expect(parseImportedProgressJson('[]').ok).toBe(false);
  });

  it('sanitizes corrupted NaN, zero dailyGoalXp, broken quests, and invalid SRS cards without crashing', () => {
    const corrupted = {
      version: 2,
      activeLevel: 'invalid-level',
      xp: Number.NaN,
      streak: -12,
      longestStreak: Number.POSITIVE_INFINITY,
      dailyGoalXp: 0,
      lastStudyTarget: { level: '3', unitId: -5, tab: 'vocab' },
      mistakeVocabIds: ['hsk3-001', 'hsk3-001', '', 42],
      dailyQuests: { date: '2026-11-28', quests: null },
      srsCards: {
        'hsk3-001': {
          vocabId: 'hsk3-001',
          easeFactor: Number.NaN,
          intervalDays: -3,
          repetitions: -1,
          lapses: Number.NaN,
          dueDate: '',
          status: 'unknown-status',
        },
      },
      settings: {
        speechRate: 99,
        theme: 'neon',
      },
    };

    const safe = mergeWithDefaults(corrupted, '2026-11-28');
    expect(safe.activeLevel).toBe('1');
    expect(safe.xp).toBe(0);
    expect(safe.streak).toBe(0);
    expect(safe.longestStreak).toBe(0);
    expect(safe.dailyGoalXp).toBeGreaterThanOrEqual(10);
    expect(safe.lastStudyTarget).toBeNull();
    expect(safe.mistakeVocabIds).toEqual(['hsk3-001']);
    expect(Array.isArray(safe.dailyQuests.quests)).toBe(true);
    expect(safe.dailyQuests.quests.length).toBeGreaterThan(0);
    expect(safe.srsCards['hsk3-001'].easeFactor).toBe(2.5);
    expect(safe.srsCards['hsk3-001'].intervalDays).toBe(0);
    expect(safe.srsCards['hsk3-001'].dueDate).toBe('2026-11-28');
    expect(safe.srsCards['hsk3-001'].status).toBe('new');
    expect(safe.settings.speechRate).toBeLessThanOrEqual(1.5);
    expect(safe.settings.theme).toBe('light');
  });
});
