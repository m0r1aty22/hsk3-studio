import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  Flame,
  Gamepad2,
  GraduationCap,
  PenTool,
  PlayCircle,
  Shield,
  Sparkles,
  Target,
} from 'lucide-react';
import { getLevelMeta, HSK_LEVELS, isVocabLevel, makeUnitKey } from '../data/levels';
import { getUnitsForLevel } from '../data/unitCatalog';
import { getUnitMeta, getUnitsForLevel } from '../data/unitCatalog';
import { BADGES, getRankForXp } from '../data/badges';
import { useLearning } from '../store/LearningProvider';
import { getDueVocabIds } from '../lib/srs';
import { getLast7DaysHistory } from '../lib/quests';
import { prefetchAdjacentLevel, useLevelVocab } from '../lib/curriculumLoader';
import { BeginnerHub } from '../components/BeginnerHub';

export function DashboardPage() {
  const { progress, todayXp, setActiveLevel } = useLearning();
  const activeLevel = progress.activeLevel;
  const activeMeta = getLevelMeta(activeLevel);
  const vocabLevel = isVocabLevel(activeLevel) ? activeLevel : null;

  const { vocab: levelVocab, loading: levelLoading } = useLevelVocab(vocabLevel);
  const units = useMemo(() => (vocabLevel ? getUnitsForLevel(vocabLevel) : []), [vocabLevel]);

  useEffect(() => {
    if (vocabLevel) prefetchAdjacentLevel(vocabLevel);
  }, [vocabLevel]);

  const dueIds = getDueVocabIds(progress.srsCards);
  const srsValues = Object.values(progress.srsCards);
  const totalStudiedAll = srsValues.length;
  const masteredAll = srsValues.filter((c) => c.status === 'mastered').length;
  const mistakeCount = progress.mistakeVocabIds.length;

  const levelStudied = useMemo(
    () => levelVocab.filter((v) => Boolean(progress.srsCards[v.id])).length,
    [levelVocab, progress.srsCards]
  );

  const levelMastered = useMemo(
    () => levelVocab.filter((v) => progress.srsCards[v.id]?.status === 'mastered').length,
    [levelVocab, progress.srsCards]
  );

  const levelCompletedUnits = useMemo(
    () =>
      vocabLevel
        ? units.filter((u) => progress.completedUnits.includes(makeUnitKey(vocabLevel, u.id))).length
        : 0,
    [vocabLevel, units, progress.completedUnits]
  );

  const nextUnit = useMemo(() => {
    if (!vocabLevel || units.length === 0) return null;
    return (
      units.find((u) => !progress.completedUnits.includes(makeUnitKey(vocabLevel, u.id))) ??
      units[units.length - 1]
    );
  }, [vocabLevel, units, progress.completedUnits]);

  const dailyPct = Math.min(100, Math.round((todayXp / progress.dailyGoalXp) * 100));
  const continueTarget = useMemo(() => {
    const last = progress.lastStudyTarget;
    if (last && isVocabLevel(last.level)) {
      const lvUnits = getUnitsForLevel(last.level);
      const validUnitId = Math.min(lvUnits.length, Math.max(1, last.unitId));
      const meta = getUnitMeta(last.level, validUnitId);
      const lvMeta = getLevelMeta(last.level);
      const tabSuffix = last.tab && last.tab !== 'vocab' ? `?tab=${last.tab}` : '';
      return {
        to: `/unit/${last.level}/${validUnitId}${tabSuffix}`,
        label: `Học tiếp ngay: ${lvMeta.shortLabel} · Chặng ${validUnitId} (${meta.titleVi})`,
        isResume: true,
        sameLevelUnitId: last.level === vocabLevel ? validUnitId : null,
      };
    }
    if (vocabLevel && nextUnit) {
      return {
        to: `/unit/${vocabLevel}/${nextUnit.id}`,
        label: `Học tiếp ngay · Chặng ${nextUnit.id}: ${nextUnit.titleVi}`,
        isResume: false,
        sameLevelUnitId: nextUnit.id,
      };
    }
    return null;
  }, [progress.lastStudyTarget, vocabLevel, nextUnit]);

  const safeGoal = progress.dailyGoalXp > 0 ? progress.dailyGoalXp : 100;
  const dailyPct = Math.min(100, Math.round((todayXp / safeGoal) * 100));
  const levelWordTotal = Math.max(1, activeMeta.newWordCount || levelVocab.length || 1);
  const levelStudiedPct = Math.min(100, Math.round((levelStudied / levelWordTotal) * 100));
  const levelMasteredPct = Math.min(100, Math.round((levelMastered / levelWordTotal) * 100));

  const rank = getRankForXp(progress.xp);
  const last7 = getLast7DaysHistory(progress.historyByDate);
  const maxBarXp = Math.max(progress.dailyGoalXp, ...last7.map((d) => d.xp), 50);
  const maxBarXp = Math.max(safeGoal, ...last7.map((d) => d.xp), 50);
  const latestPlacement = progress.placementHistory[0];
  const isNewLearner =
    progress.xp === 0 && totalStudiedAll === 0 && progress.placementHistory.length === 0;

  const bestExamScore =
    progress.examHistory.length > 0
      ? Math.max(...progress.examHistory.map((e) => e.totalScore))
      : null;

  const stages = [1, 2, 3, 4] as const;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 1. 8-Level Selector Bar + Placement Test Strip */}
      <section className="rounded-3xl card-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-extrabold text-[var(--text-primary)] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--accent-primary)]" />
              <span>Chọn trình độ HSK của bạn (Không giới hạn — đổi bậc bất cứ lúc nào)</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Trọn bộ 11.000 mục từ chính thức CLEC 2025–2026 từ Nhập môn Pinyin (HSK 0) đến Cao cấp (HSK 7–9).
            </p>
          </div>

          <Link
            to="/placement"
            className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white px-4 py-2.5 text-xs font-extrabold shadow-xs transition shrink-0 self-start md:self-center"
          >
            <Target className="w-4 h-4" />
            <span>
              {latestPlacement
                ? `Band: ${getLevelMeta(latestPlacement.estimatedLevel).shortLabel} · Test lại`
                : 'Test Đầu Vào (5 phút)'}
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {HSK_LEVELS.map((lv) => {
            const active = lv.id === activeLevel;
            return (
              <button
                key={lv.id}
                type="button"
                onClick={() => setActiveLevel(lv.id)}
                className={`rounded-2xl py-2.5 px-2 text-center border-2 transition cursor-pointer ${
                  active
                    ? 'shadow-sm scale-[1.02]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/65 hover:border-[var(--border-strong)]'
                }`}
                style={
                  active
                    ? {
                        borderColor: lv.color,
                        backgroundColor: lv.badgeBg,
                      }
                    : undefined
                }
              >
                <div
                  className="text-xs sm:text-sm font-extrabold"
                  style={{ color: active ? lv.color : 'var(--text-primary)' }}
                >
                  {lv.shortLabel}
                </div>
                <div className="text-[10px] font-semibold text-[var(--text-muted)] truncate mt-0.5">
                  {lv.newWordCount > 0 ? `${lv.newWordCount} từ` : 'Nhập môn'}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. If HSK 0 -> Render Dedicated Beginner Hub */}
      {activeLevel === '0' ? (
        <BeginnerHub />
      ) : (
        <>
          {/* Level Hero Banner */}
          <section className="relative overflow-hidden rounded-3xl card-surface p-6 sm:p-8">
            <div
              className="absolute -right-8 -top-10 font-hanzi text-[170px] leading-none opacity-[0.05] select-none pointer-events-none"
              style={{ color: activeMeta.color }}
            >
              学
            </div>

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold"
                  style={{ backgroundColor: activeMeta.badgeBg, color: activeMeta.color }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {activeMeta.shortLabel} · {activeMeta.titleZh} · Chuẩn {activeMeta.cefr}
                  </span>
              <div className="lg:col-span-8 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold"
                    style={{ backgroundColor: activeMeta.badgeBg, color: activeMeta.color }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {activeMeta.shortLabel} · {activeMeta.titleZh} · Chuẩn {activeMeta.cefr}
                    </span>
                  </div>
                  {continueTarget?.isResume && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] px-2.5 py-1 text-[11px] font-bold">
                      <PlayCircle className="w-3.5 h-3.5" />
                      Đang học dở
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {activeMeta.shortLabel}: {activeMeta.titleVi}
                </h1>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
                  {activeMeta.descriptionVi}
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  {vocabLevel && nextUnit && (
                {/* Level Mastery Progress Bar */}
                <div className="max-w-xl rounded-2xl bg-[var(--bg-subtle)]/80 border border-[var(--border-subtle)] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--text-secondary)]">
                      Tiến độ làm chủ {activeMeta.shortLabel} ({levelCompletedUnits}/{units.length} chặng)
                    </span>
                    <span style={{ color: activeMeta.color }}>
                      {levelStudied}/{activeMeta.newWordCount.toLocaleString('vi-VN')} từ ({levelStudiedPct}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[var(--border-subtle)] overflow-hidden flex">
                    <div
                      className="h-full transition-all duration-500"
                      style={{
                        width: `${levelMasteredPct}%`,
                        backgroundColor: 'var(--accent-jade)',
                      }}
                      title={`Thuộc vững: ${levelMastered} từ`}
                    />
                    <div
                      className="h-full transition-all duration-500 opacity-75"
                      style={{
                        width: `${Math.max(0, levelStudiedPct - levelMasteredPct)}%`,
                        backgroundColor: activeMeta.color,
                      }}
                      title={`Đang ôn SRS: ${Math.max(0, levelStudied - levelMastered)} từ`}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[var(--text-muted)]">
                    <span>Thuộc vững: {levelMastered} từ · Đang ôn: {Math.max(0, levelStudied - levelMastered)} từ</span>
                    <span>Viết nét chuẩn: {progress.masteredHanzi.length} chữ Hán</span>
                  </div>
                </div>

                {/* Primary Hero CTAs */}
                <div className="pt-1 flex flex-wrap gap-2.5">
                  {continueTarget && (
                    <Link
                      to={`/unit/${vocabLevel}/${nextUnit.id}`}
                      className="inline-flex items-center gap-2 rounded-2xl text-white px-5 py-3 text-sm font-bold shadow-sm transition hover:opacity-95"
                      to={continueTarget.to}
                      className="inline-flex items-center gap-2 rounded-2xl text-white px-5 py-3 text-sm font-extrabold shadow-sm transition hover:opacity-95"
                      style={{ backgroundColor: activeMeta.color }}
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Học Chặng {nextUnit.id}: {nextUnit.titleVi}</span>
                      <ArrowRight className="w-4 h-4" />
                      <PlayCircle className="w-4 h-4 shrink-0" />
                      <span>{continueTarget.label}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </Link>
                  )}

                  {vocabLevel &&
                    nextUnit &&
                    continueTarget?.sameLevelUnitId !== nextUnit.id && (
                      <Link
                        to={`/unit/${vocabLevel}/${nextUnit.id}`}
                        className="inline-flex items-center gap-2 rounded-2xl bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] px-4 py-3 text-xs sm:text-sm font-bold border border-[var(--border-subtle)] transition"
                      >
                        <BookOpen className="w-4 h-4 text-[var(--accent-primary)]" />
                        <span>Chặng {nextUnit.id}: {nextUnit.titleVi}</span>
                      </Link>
                    )}

                  <Link
                    to={`/review?level=${vocabLevel ?? '1'}`}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-jade-soft)] hover:text-[var(--accent-jade)] text-[var(--text-primary)] px-5 py-3 text-sm font-bold border border-[var(--border-subtle)] transition"
                    className="inline-flex items-center gap-2 rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-jade-soft)] hover:text-[var(--accent-jade)] text-[var(--text-primary)] px-4 py-3 text-xs sm:text-sm font-bold border border-[var(--border-subtle)] transition"
                  >
                    <Brain className="w-4 h-4" />
                    <span>
                      {dueIds.length > 0
                        ? `Ôn ${dueIds.length} thẻ SRS đến hạn`
                        : `Ôn thẻ SRS ${activeMeta.shortLabel}`}
                    </span>
                  </Link>

                  {mistakeCount > 0 && (
                    <Link
                      to="/review?scope=mistakes"
                      className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent-primary-soft)] hover:bg-[var(--accent-primary)] hover:text-white text-[var(--accent-primary)] px-4 py-3 text-xs sm:text-sm font-extrabold border border-[var(--accent-primary)]/30 transition"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Ôn lại {mistakeCount} từ hay sai</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Daily Goal Ring Card */}
              <div className="lg:col-span-4">
                <div className="rounded-2xl bg-[var(--bg-subtle)] p-5 flex items-center gap-5 border border-[var(--border-subtle)]">
                  <div className="relative w-24 h-24 shrink-0">
                    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        fill="none"
                        stroke="var(--border-strong)"
                        strokeWidth="8"
                        opacity="0.4"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        fill="none"
                        stroke="var(--accent-jade)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 40}
                        strokeDashoffset={2 * Math.PI * 40 * (1 - dailyPct / 100)}
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-extrabold text-[var(--text-primary)]">{dailyPct}%</span>
                      <span className="text-[10px] font-semibold text-[var(--text-muted)]">Hôm nay</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      {rank.current.titleVi} · {progress.xp} XP
                    </div>
                    <div className="text-lg font-extrabold text-[var(--text-primary)]">
                      {todayXp}{' '}
                      <span className="text-xs font-semibold text-[var(--text-muted)]">
                        / {progress.dailyGoalXp} XP
                        / {safeGoal} XP
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1 font-bold text-[var(--accent-gold)]">
                        <Flame className="w-3.5 h-3.5 fill-current" />
                        {progress.streak} ngày
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1" title="Khiên bảo vệ chuỗi">
                        <Shield className="w-3.5 h-3.5 text-[var(--accent-jade)]" />
                        {progress.streakFreezes} khiên
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {isNewLearner && (
              <div className="relative mt-5 pt-4 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[var(--bg-subtle)]/70 p-3.5 text-xs">
                  <div className="font-extrabold text-[var(--accent-primary)]">Bước 1 · Chọn đúng điểm xuất phát</div>
                  <p className="mt-1 text-[var(--text-secondary)]">
                    Làm <strong>bài kiểm tra năng lực thích ứng</strong> để đo Band hoặc bấm <strong>HSK 0</strong> nếu bạn mới học phát âm Pinyin.
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--bg-subtle)]/70 p-3.5 text-xs">
                  <div className="font-extrabold text-[var(--accent-jade)]">Bước 2 · Học sâu từng chặng</div>
                  <p className="mt-1 text-[var(--text-secondary)]">
                    Mỗi chặng tích hợp 4 phần: <strong>Từ vựng</strong> có Hán-Việt, <strong>Ngữ pháp</strong> tránh bẫy sai, <strong>Hội thoại</strong> và <strong>Quiz</strong>.
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--bg-subtle)]/70 p-3.5 text-xs">
                  <div className="font-extrabold text-[var(--accent-gold)]">Bước 3 · Nhớ lâu không quên</div>
                  <p className="mt-1 text-[var(--text-secondary)]">
                    Từ làm sai trong Quiz/Thi thử tự vào <strong>Ôn lại từ hay sai</strong> & lịch lặp lại ngắt quãng SM-2 hằng ngày.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Smart Mistake Queue Callout when learner has weak words */}
          {mistakeCount > 0 && (
            <section className="rounded-3xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary-soft)]/75 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[var(--accent-primary)] text-white flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)]">
                    Sổ tay Ôn lại từ hay sai ({mistakeCount} từ cần củng cố)
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Tổng hợp các từ bạn vừa nhầm ở Quiz, Mini-Game, Thi thử hoặc bấm “Quên” trong SRS. Trả lời đúng vững để tự động xóa khỏi danh sách!
                  </p>
                </div>
              </div>
              <Link
                to="/review?scope=mistakes"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white px-5 py-2.5 text-xs font-extrabold shadow-xs shrink-0 transition"
              >
                <span>Ôn ngay {mistakeCount} từ hay sai</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </section>
          )}

          {/* Quick Metrics Row */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl card-surface p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                <span>Từ vựng {activeMeta.shortLabel}</span>
                <BookOpen className="w-4 h-4" style={{ color: activeMeta.color }} />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-[var(--text-primary)]">
                {levelStudied}
                <span className="text-sm font-semibold text-[var(--text-muted)]">
                  {' '}
                  / {activeMeta.newWordCount.toLocaleString('vi-VN')}
                </span>
              </div>
              <div className="mt-1 text-xs text-[var(--accent-jade)] font-semibold">
                Tổng toàn web: {totalStudiedAll} từ ({masteredAll} thuộc vững)
              </div>
            </div>

            <div className="rounded-2xl card-surface p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                <span>Tập viết Chữ Hán</span>
                <PenTool className="w-4 h-4 text-[var(--accent-jade)]" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-[var(--text-primary)]">
                {progress.masteredHanzi.length}
                <span className="text-sm font-semibold text-[var(--text-muted)]"> / 3.088</span>
              </div>
              <Link to="/hanzi" className="mt-1 inline-block text-xs font-semibold text-[var(--accent-primary)] hover:underline">
                Mở phòng tập viết →
              </Link>
            </div>

            <div className="rounded-2xl card-surface p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                <span>Chặng {activeMeta.shortLabel} xong</span>
                <Target className="w-4 h-4 text-[var(--accent-gold)]" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-[var(--text-primary)]">
                {levelCompletedUnits}
                <span className="text-sm font-semibold text-[var(--text-muted)]"> / {units.length}</span>
              </div>
              <div className="mt-1 text-xs text-[var(--text-secondary)]">
                Tổng đã vượt: {progress.completedUnits.length} chặng
              </div>
            </div>

            <div className="rounded-2xl card-surface p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                <span>Thi thử cao nhất</span>
                <GraduationCap className="w-4 h-4 text-[var(--accent-primary)]" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-[var(--text-primary)]">
                {bestExamScore !== null ? bestExamScore : '—'}
                <span className="text-sm font-semibold text-[var(--text-muted)]"> / 300</span>
              </div>
              <Link to="/exam" className="mt-1 inline-block text-xs font-semibold text-[var(--accent-primary)] hover:underline">
                9 đề thi HSK 1 → 9 →
              </Link>
            </div>
          </section>

          {/* Daily Quests + 7-Day Activity */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-3xl card-surface p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                    Nhiệm vụ hôm nay
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    Hoàn thành mục tiêu nhỏ để cộng thưởng XP & duy trì chuỗi ngày học
                  </p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                  {progress.dailyQuests.quests.filter((q) => q.claimed).length}/3 hoàn thành
                  {progress.dailyQuests.quests.filter((q) => q.claimed).length}/{progress.dailyQuests.quests.length} hoàn thành
                </span>
              </div>

              <div className="space-y-3">
                {progress.dailyQuests.quests.map((q) => {
                  const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
                  const pct = Math.min(100, Math.round((q.progress / Math.max(1, q.target)) * 100));
                  const linkTo =
                    q.type === 'review_srs'
                      ? '/review'
                      : q.type === 'write_hanzi'
                        ? '/hanzi'
                        : '/practice';
                  return (
                    <Link
                      key={q.id}
                      to={linkTo}
                      className="block rounded-2xl bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] border border-transparent p-3.5 transition"
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-semibold text-[var(--text-primary)] flex items-center gap-2">
                          {q.claimed ? (
                            <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0" />
                          ) : (
                            <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] shrink-0" />
                          )}
                          <span className={q.claimed ? 'line-through text-[var(--text-muted)]' : ''}>
                            {q.titleVi}
                          </span>
                        </span>
                        <span className="text-xs font-bold text-[var(--accent-gold)] shrink-0">
                          +{q.rewardXp} XP
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex-1 h-2 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: q.claimed ? 'var(--accent-jade)' : 'var(--accent-primary)',
                            }}
                          />
                        </div>
                        <span className="text-xs font-bold text-[var(--text-secondary)] w-10 text-right">
                          {q.progress}/{q.target}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="rounded-3xl card-surface p-5 flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                    Nhịp học 7 ngày gần nhất
                  </h2>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    Kỷ lục: {progress.longestStreak} ngày
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
                  {last7.map((d) => {
                    const heightPct = Math.max(8, Math.round((d.xp / maxBarXp) * 100));
                    const hitGoal = d.xp >= progress.dailyGoalXp;
                    const hitGoal = d.xp >= safeGoal;
                    return (
                      <div key={d.date} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <span className="text-[10px] font-bold text-[var(--text-muted)]">
                          {d.xp > 0 ? d.xp : ''}
                        </span>
                        <div className="w-full max-w-[28px] h-16 flex items-end rounded-lg bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className="w-full rounded-t-lg transition-all duration-300"
                            style={{
                              height: `${d.xp > 0 ? heightPct : 0}%`,
                              backgroundColor: hitGoal
                                ? 'var(--accent-jade)'
                                : d.isToday
                                  ? 'var(--accent-primary)'
                                  : 'var(--accent-gold)',
                            }}
                          />
                        </div>
                        <span
                          className={`text-[11px] font-bold ${
                            d.isToday ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {d.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link to="/practice" className="rounded-2xl card-interactive p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--text-primary)] truncate">Mini-Game</div>
                    <div className="text-[11px] text-[var(--text-muted)]">5 chế độ · {activeMeta.shortLabel}</div>
                  </div>
                </Link>

                <Link to="/settings" className="rounded-2xl card-interactive p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--text-primary)] truncate">Huy hiệu</div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {progress.unlockedBadges.length}/{BADGES.length} đã mở
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </section>

          {/* Learning Path for Active Level */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                  Lộ trình {units.length} Chủ đề / Chặng — {activeMeta.shortLabel}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Mở khóa tự do mọi chủ đề hoặc chuyển sang bậc HSK khác ở thanh trên cùng bất cứ lúc nào.
                </p>
              </div>
              <Link
                to="/dictionary"
                className="text-xs font-bold text-[var(--accent-primary)] hover:underline"
              >
                Tra cứu toàn bộ 11.000 từ HSK 1–9 →
              </Link>
            </div>

            {levelLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-44 rounded-2xl card-surface animate-pulse p-5" />
                ))}
              </div>
            ) : (
              stages.map((stageNum) => {
                const stageUnits = units.filter((u) => u.stage === stageNum);
                if (stageUnits.length === 0) return null;
                return (
                  <div key={stageNum} className="space-y-3">
                    <div className="flex items-center gap-2.5">
                      <span className="h-6 px-3 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-secondary)] inline-flex items-center">
                        {stageUnits[0].stageLabel}
                      </span>
                      <div className="flex-1 h-px bg-[var(--border-subtle)]" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {stageUnits.map((unit) => {
                        const unitVocab = levelVocab.filter((v) => v.unitId === unit.id);
                        const wordCount = unitVocab.length || unit.wordCount || 25;
                        const studied = unitVocab.filter((v) => Boolean(progress.srsCards[v.id])).length;
                        const pct = wordCount ? Math.round((studied / wordCount) * 100) : 0;
                        const uKey = vocabLevel ? makeUnitKey(vocabLevel, unit.id) : `3-${unit.id}`;
                        const isCompleted = progress.completedUnits.includes(uKey);
                        const isLastVisited = continueTarget?.sameLevelUnitId === unit.id && continueTarget.isResume;
                        const isRecommended = nextUnit?.id === unit.id;
                        const bestQuiz = progress.unitQuizBestScores[uKey];

                        return (
                          <Link
                            key={unit.id}
                            to={`/unit/${vocabLevel ?? '1'}/${unit.id}`}
                            className={`group rounded-2xl card-interactive p-5 flex flex-col justify-between relative ${
                              isRecommended ? 'ring-2 ring-[var(--accent-primary)]/40' : ''
                              isLastVisited || isRecommended ? 'ring-2 ring-[var(--accent-primary)]/40' : ''
                            }`}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <span
                                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-white font-extrabold text-sm shadow-xs"
                                  style={{ backgroundColor: unit.color }}
                                >
                                  {String(unit.id).padStart(2, '0')}
                                </span>

                                <div className="flex items-center gap-1.5">
                                  {isRecommended && !isCompleted && (
                                <div className="flex items-center gap-1.5 flex-wrap justify-end">
                                  {isLastVisited && (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                                      Vừa học
                                    </span>
                                  )}
                                  {isRecommended && !isCompleted && !isLastVisited && (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                                      Tiếp theo
                                    </span>
                                  )}
                                  {isCompleted && (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]">
                                      <CheckCircle2 className="w-3 h-3" />
                                      Đạt {bestQuiz ?? 100}%
                                    </span>
                                  )}
                                </div>
                              </div>

                              <h3 className="mt-3 text-base font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition">
                                {unit.titleVi}
                              </h3>
                              <div className="font-hanzi text-sm text-[var(--text-muted)] mt-0.5">
                                {unit.titleZh}
                              </div>
                              <p className="mt-2 text-xs text-[var(--text-secondary)] line-clamp-2">
                                {unit.subtitleVi}
                              </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">
                              <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
                                <span>{wordCount} từ · Ngữ pháp · Đọc · Quiz</span>
                                <span className="text-[var(--text-primary)] font-bold">
                                  {studied}/{wordCount}
                                </span>
                              </div>
                              <div className="h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-300"
                                  style={{
                                    width: `${pct}%`,
                                    backgroundColor: isCompleted ? 'var(--accent-jade)' : unit.color,
                                  }}
                                />
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </section>
        </>
      )}
    </div>
  );
}
