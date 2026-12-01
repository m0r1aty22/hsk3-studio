import type { HskLevel, VocabHskLevel } from '../types/curriculum';
import type { LastStudyTarget, LearningSettings, SrsCardState, SrsStatus, UserProgress } from '../types/progress';
import { createDailyQuests, ensureTodayQuests } from './quests';
import { getTodayIso } from './srs';

export const STORAGE_KEY = 'hsk3_studio_progress_v1';
export const SCHEMA_VERSION = 2;

const VALID_LEVELS: HskLevel[] = ['0', '1', '2', '3', '4', '5', '6', '7-9'];
const VALID_VOCAB_LEVELS: VocabHskLevel[] = ['1', '2', '3', '4', '5', '6', '7-9'];
const VALID_SRS_STATUS = new Set<SrsStatus>(['new', 'learning', 'review', 'mastered']);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function safeNonNegInt(val: unknown, fallback: number = 0): number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0 ? Math.floor(val) : fallback;
}

function normalizeStringList(items: unknown, maxLen: number = 5000): string[] {
  if (!Array.isArray(items)) return [];
  const out = new Set<string>();
  for (const item of items) {
    if (typeof item === 'string') {
      const trimmed = item.trim();
      if (trimmed) out.add(trimmed);
      if (out.size >= maxLen) break;
    }
  }
  return Array.from(out);
}

function normalizeDailyGoalXp(val: unknown): 50 | 100 | 200 {
  if (val === 50 || val === 100 || val === 200) return val;
  if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
    if (val <= 75) return 50;
    if (val >= 150) return 200;
  }
  return 100;
}

function normalizeHistoryByDate(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!ISO_DATE_RE.test(k)) continue;
    if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
      out[k] = Math.floor(v);
    }
  }
  return out;
}

function normalizeSrsCards(raw: unknown, today: string): Record<string, SrsCardState> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, SrsCardState> = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!key.trim() || !val || typeof val !== 'object') continue;
    const c = val as Partial<SrsCardState>;
    const easeFactor =
      typeof c.easeFactor === 'number' && Number.isFinite(c.easeFactor)
        ? Math.min(3.5, Math.max(1.3, c.easeFactor))
        : 2.5;
    const intervalDays = safeNonNegInt(c.intervalDays, 0);
    const repetitions = safeNonNegInt(c.repetitions, 0);
    const lapses = safeNonNegInt(c.lapses, 0);
    const dueDate = typeof c.dueDate === 'string' && ISO_DATE_RE.test(c.dueDate) ? c.dueDate : today;
    const status: SrsStatus = c.status && VALID_SRS_STATUS.has(c.status) ? c.status : 'new';
    const lastReviewed =
      typeof c.lastReviewed === 'string' && ISO_DATE_RE.test(c.lastReviewed) ? c.lastReviewed : undefined;

    out[key] = {
      vocabId: typeof c.vocabId === 'string' && c.vocabId.trim() ? c.vocabId.trim() : key,
      easeFactor,
      intervalDays,
      repetitions,
      lapses,
      dueDate,
      ...(lastReviewed ? { lastReviewed } : {}),
      status,
    };
  }
  return out;
}

function normalizeLastStudyTarget(raw: unknown): LastStudyTarget | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const t = raw as Partial<LastStudyTarget>;
  if (!t.level || !VALID_VOCAB_LEVELS.includes(t.level)) return null;
  const unitId = safeNonNegInt(t.unitId, 0);
  if (unitId < 1) return null;
  const validTabs = ['vocab', 'grammar', 'dialogue', 'quiz'] as const;
  const tab = t.tab && (validTabs as readonly string[]).includes(t.tab) ? t.tab : undefined;
  const updatedAt = typeof t.updatedAt === 'string' && t.updatedAt ? t.updatedAt : new Date().toISOString();
  return { level: t.level, unitId, ...(tab ? { tab } : {}), updatedAt };
}

function normalizeSettings(raw: unknown, def: LearningSettings): LearningSettings {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ...def };
  const s = raw as Partial<LearningSettings>;
  const theme = s.theme === 'dark' || s.theme === 'light' ? s.theme : def.theme;
  const speechRate =
    typeof s.speechRate === 'number' && Number.isFinite(s.speechRate)
      ? Math.min(1.5, Math.max(0.5, s.speechRate))
      : def.speechRate;
  const dailyNewCardLimit =
    typeof s.dailyNewCardLimit === 'number' && Number.isFinite(s.dailyNewCardLimit)
      ? Math.min(100, Math.max(3, Math.round(s.dailyNewCardLimit)))
      : def.dailyNewCardLimit;

  return {
    theme,
    showPinyin: typeof s.showPinyin === 'boolean' ? s.showPinyin : def.showPinyin,
    toneColors: typeof s.toneColors === 'boolean' ? s.toneColors : def.toneColors,
    speechRate,
    preferredVoiceUri: typeof s.preferredVoiceUri === 'string' ? s.preferredVoiceUri : def.preferredVoiceUri,
    soundEffects: typeof s.soundEffects === 'boolean' ? s.soundEffects : def.soundEffects,
    dailyNewCardLimit,
  };
}

export function createDefaultProgress(today: string = getTodayIso()): UserProgress {
  return {
    version: SCHEMA_VERSION,
    activeLevel: '1', // New learners start on HSK 1 with prominent Level Switcher & Placement Test
    xp: 0,
    streak: 0,
    longestStreak: 0,
    streakFreezes: 1,
    lastActiveDate: null,
    dailyGoalXp: 100,
    historyByDate: {},
    srsCards: {},
    masteredHanzi: [],
    completedUnits: [],
    unitQuizBestScores: {},
    completedDialogues: [],
    bookmarks: [],
    mistakeVocabIds: [],
    lastStudyTarget: null,
    dailyQuests: createDailyQuests(today),
    unlockedBadges: [],
    examHistory: [],
    placementHistory: [],
    gamesPlayed: 0,
    bestMatchSeconds: null,
    settings: {
      theme: 'light',
      showPinyin: true,
      toneColors: true,
      speechRate: 0.95,
      preferredVoiceUri: '',
      soundEffects: true,
      dailyNewCardLimit: 12,
    },
  };
}

function normalizeUnitKeys(items: unknown): string[] {
  if (!Array.isArray(items)) return [];
  const out = new Set<string>();
  for (const item of items) {
    if (typeof item === 'number' && Number.isFinite(item) && item >= 1) {
      out.add(`3-${Math.floor(item)}`);
    } else if (typeof item === 'string' && item.trim()) {
      const s = item.trim();
      out.add(s.includes('-') ? s : `3-${s}`);
    }
  }
  return Array.from(out);
}

function normalizeUnitScoreMap(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v !== 'number' || !Number.isFinite(v)) continue;
    const clamped = Math.min(100, Math.max(0, Math.round(v)));
    const key = k.includes('-') ? k : `3-${k}`;
    out[key] = Math.max(out[key] ?? 0, clamped);
  }
  return out;
}

export function mergeWithDefaults(raw: unknown, today: string = getTodayIso()): UserProgress {
  const def = createDefaultProgress(today);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return def;
  const obj = raw as Partial<UserProgress> & { version?: number };

  const xp = safeNonNegInt(obj.xp, 0);
  const srsCards = normalizeSrsCards(obj.srsCards, today);
  const completedUnits = normalizeUnitKeys(obj.completedUnits);

  // Detect v1 migration: existing HSK 3 learners keep activeLevel = '3' smoothly
  const isLegacyV1 = typeof obj.version !== 'number' || obj.version < 2;
  const hasLegacyActivity =
    xp > 0 || Object.keys(srsCards).length > 0 || completedUnits.length > 0;

  let activeLevel: HskLevel = def.activeLevel;
  if (obj.activeLevel && VALID_LEVELS.includes(obj.activeLevel)) {
    activeLevel = obj.activeLevel;
  } else if (isLegacyV1 && hasLegacyActivity) {
    activeLevel = '3';
  }

  const streak = safeNonNegInt(obj.streak, 0);
  const longestStreak = Math.max(streak, safeNonNegInt(obj.longestStreak, 0));
  const streakFreezes = Math.min(5, safeNonNegInt(obj.streakFreezes, def.streakFreezes));
  const lastActiveDate =
    typeof obj.lastActiveDate === 'string' && ISO_DATE_RE.test(obj.lastActiveDate)
      ? obj.lastActiveDate
      : null;

  const examHistory = Array.isArray(obj.examHistory)
    ? obj.examHistory.filter((e) => Boolean(e && typeof e === 'object' && typeof e.examId === 'string'))
    : [];
  const placementHistory = Array.isArray(obj.placementHistory)
    ? obj.placementHistory.filter((p) => Boolean(p && typeof p === 'object' && typeof p.id === 'string'))
    : [];

  // Seed mistakeVocabIds from existing SRS cards with lapses > 0 if migrating an older profile
  const rawMistakes = normalizeStringList(obj.mistakeVocabIds, 200);
  const mistakeVocabIds =
    rawMistakes.length > 0 || Array.isArray(obj.mistakeVocabIds)
      ? rawMistakes
      : Object.values(srsCards)
        .filter((c) => c.lapses > 0 && c.status !== 'mastered')
        .map((c) => c.vocabId)
        .slice(0, 200);

  return {
    version: SCHEMA_VERSION,
    activeLevel,
    xp,
    streak,
    longestStreak,
    streakFreezes,
    lastActiveDate,
    dailyGoalXp: normalizeDailyGoalXp(obj.dailyGoalXp),
    historyByDate: normalizeHistoryByDate(obj.historyByDate),
    srsCards,
    masteredHanzi: normalizeStringList(obj.masteredHanzi, 5000),
    completedUnits,
    unitQuizBestScores: normalizeUnitScoreMap(obj.unitQuizBestScores),
    completedDialogues: normalizeUnitKeys(obj.completedDialogues),
    bookmarks: normalizeStringList(obj.bookmarks, 2000),
    mistakeVocabIds,
    lastStudyTarget: normalizeLastStudyTarget(obj.lastStudyTarget),
    dailyQuests: ensureTodayQuests(obj.dailyQuests, today),
    unlockedBadges: normalizeStringList(obj.unlockedBadges, 200),
    examHistory,
    placementHistory,
    gamesPlayed: safeNonNegInt(obj.gamesPlayed, 0),
    bestMatchSeconds:
      typeof obj.bestMatchSeconds === 'number' &&
        Number.isFinite(obj.bestMatchSeconds) &&
        obj.bestMatchSeconds >= 0
        ? Math.round(obj.bestMatchSeconds)
        : null,
    settings: normalizeSettings(obj.settings, def.settings),
  };
}

export function loadProgress(today: string = getTodayIso()): UserProgress {
  if (typeof window === 'undefined') return createDefaultProgress(today);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress(today);
    return mergeWithDefaults(JSON.parse(raw), today);
  } catch {
    return createDefaultProgress(today);
  }
}

export function saveProgress(progress: UserProgress): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function exportProgressJson(progress: UserProgress): string {
  return JSON.stringify(
    {
      app: 'hsk-studio',
      legacyApp: 'hsk3-studio',
      exportedAt: new Date().toISOString(),
      data: progress,
    },
    null,
    2
  );
}

export function parseImportedProgressJson(
  jsonText: string,
  today: string = getTodayIso()
): { ok: true; progress: UserProgress } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonText);
    const candidate =
      parsed &&
        typeof parsed === 'object' &&
        !Array.isArray(parsed) &&
        (parsed.app === 'hsk-studio' || parsed.app === 'hsk3-studio') &&
        parsed.data
        ? parsed.data
        : parsed;
    if (
      !candidate ||
      typeof candidate !== 'object' ||
      Array.isArray(candidate) ||
      typeof candidate.xp !== 'number' ||
      !Number.isFinite(candidate.xp) ||
      candidate.xp < 0
    ) {
      return { ok: false, error: 'Tệp JSON không đúng định dạng sao lưu của HSK Studio.' };
    }
    return { ok: true, progress: mergeWithDefaults(candidate, today) };
  } catch {
    return { ok: false, error: 'Không thể đọc tệp JSON. Vui lòng kiểm tra lại tệp sao lưu.' };
  }
}
