import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Award,
  BookMarked,
  Brain,
  ChevronDown,
  Compass,
  Eye,
  EyeOff,
  Flame,
  Gamepad2,
  GraduationCap,
  Moon,
  Palette,
  PenTool,
  Settings,
  Shield,
  Sun,
  Target,
  X,
} from 'lucide-react';
import { useLearning } from '../store/LearningProvider';
import { getDueVocabIds } from '../lib/srs';
import { getRankForXp } from '../data/badges';
import { getLevelMeta, HSK_LEVELS } from '../data/levels';
import type { HskLevel } from '../types/curriculum';

const NAV_ITEMS = [
  { to: '/', label: 'Lộ trình', icon: Compass, end: true },
  { to: '/placement', label: 'Test đầu vào', icon: Target, end: false },
  { to: '/review', label: 'Ôn tập SRS', icon: Brain, end: false },
  { to: '/hanzi', label: 'Tập viết', icon: PenTool, end: false },
  { to: '/practice', label: 'Mini-Game', icon: Gamepad2, end: false },
  { to: '/exam', label: 'Thi thử', icon: GraduationCap, end: false },
  { to: '/dictionary', label: 'Từ điển 11k', icon: BookMarked, end: false },
  { to: '/settings', label: 'Cài đặt', icon: Settings, end: false },
];

const MOBILE_NAV_ITEMS = [
  { to: '/', label: 'Lộ trình', icon: Compass, end: true },
  { to: '/review', label: 'Ôn SRS', icon: Brain, end: false },
  { to: '/hanzi', label: 'Tập viết', icon: PenTool, end: false },
  { to: '/practice', label: 'Game', icon: Gamepad2, end: false },
  { to: '/exam', label: 'Thi thử', icon: GraduationCap, end: false },
  { to: '/dictionary', label: 'Từ điển', icon: BookMarked, end: false },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { progress, todayXp, toasts, dismissToast, updateSettings, setActiveLevel } = useLearning();
  const [levelMenuOpen, setLevelMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const dueCount = getDueVocabIds(progress.srsCards).length;
  const dailyPct = Math.min(100, Math.round((todayXp / progress.dailyGoalXp) * 100));
  const mistakeCount = progress.mistakeVocabIds.length;
  const reviewAlertCount = dueCount + mistakeCount;
  const safeGoal = progress.dailyGoalXp > 0 ? progress.dailyGoalXp : 100;
  const dailyPct = Math.min(100, Math.round((todayXp / safeGoal) * 100));
  const rank = getRankForXp(progress.xp);
  const activeMeta = getLevelMeta(progress.activeLevel);
  const isDark = progress.settings.theme === 'dark';

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setLevelMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleSelectLevel = (lv: HskLevel) => {
    setActiveLevel(lv);
    setLevelMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-page)] bg-paper-pattern">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] z-30">
        <div className="px-5 py-5 border-b border-[var(--border-subtle)]">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent-primary)] text-white flex items-center justify-center font-hanzi text-xl font-bold shadow-sm group-hover:scale-105 transition">
              汉
            </div>
            <div>
              <div className="font-extrabold text-base tracking-tight text-[var(--text-primary)] leading-tight">
                HSK Studio
              </div>
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                HSK 0 → 9 · 11.000 từ CLEC
              </div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </span>
                {item.to === '/review' && dueCount > 0 && (
                {item.to === '/review' && reviewAlertCount > 0 && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--accent-primary)] text-white">
                    {dueCount > 99 ? '99+' : dueCount}
                    {reviewAlertCount > 99 ? '99+' : reviewAlertCount}
                  </span>
                )}
                {item.to === '/placement' && progress.placementHistory.length === 0 && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]">
                    Mới
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Rank Footer */}
        <div className="p-4 border-t border-[var(--border-subtle)]">
          <div className="rounded-2xl bg-[var(--bg-subtle)] p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[var(--accent-gold)]" />
                <span className="text-xs font-bold text-[var(--text-primary)]">
                  {rank.current.titleVi}
                </span>
              </div>
              <span className="font-hanzi text-xs font-semibold text-[var(--accent-primary)]">
                {rank.current.titleZh}
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--accent-gold)] transition-all duration-300"
                style={{ width: `${rank.progressPct}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span>{progress.xp} XP</span>
              <span>{rank.next ? `Còn ${rank.next.minXp - progress.xp} XP` : 'Cấp tối đa'}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-20 backdrop-blur-md bg-[var(--bg-page)]/92 border-b border-[var(--border-subtle)]">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
            {/* Left: Mobile Logo + Global Level Switcher */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Link to="/" className="flex lg:hidden items-center gap-1.5 shrink-0">
                <div className="w-8 h-8 rounded-xl bg-[var(--accent-primary)] text-white flex items-center justify-center font-hanzi text-base font-bold">
                  汉
                </div>
              </Link>

              {/* Level Switcher Popover */}
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setLevelMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-3 rounded-xl border font-extrabold text-xs transition cursor-pointer shadow-2xs"
                  style={{
                    backgroundColor: activeMeta.badgeBg,
                    borderColor: activeMeta.color,
                    color: activeMeta.color,
                  }}
                  aria-label="Chọn bậc HSK"
                >
                  <span>{activeMeta.shortLabel}</span>
                  <span className="hidden md:inline font-semibold opacity-80">
                    · {activeMeta.cefr}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {levelMenuOpen && (
                  <div className="absolute left-0 mt-2 w-80 sm:w-96 rounded-3xl card-surface p-3.5 shadow-xl z-50 animate-fade-up">
                    <div className="flex items-center justify-between px-1 pb-2.5 border-b border-[var(--border-subtle)]">
                      <span className="text-xs font-extrabold text-[var(--text-primary)]">
                        Chọn trình độ học (HSK 0 → 9)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setLevelMenuOpen(false);
                          navigate('/placement');
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--accent-primary)] hover:underline cursor-pointer"
                      >
                        <Target className="w-3.5 h-3.5" />
                        <span>Test đầu vào</span>
                      </button>
                    </div>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {HSK_LEVELS.map((lv) => {
                        const selected = lv.id === progress.activeLevel;
                        return (
                          <button
                            key={lv.id}
                            type="button"
                            onClick={() => handleSelectLevel(lv.id)}
                            className={`text-left p-2.5 rounded-2xl border transition cursor-pointer ${
                              selected
                                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 hover:border-[var(--border-strong)]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className="text-xs font-extrabold"
                                style={{ color: lv.color }}
                              >
                                {lv.shortLabel}
                              </span>
                              <span className="text-[10px] font-bold text-[var(--text-muted)]">
                                {lv.newWordCount > 0 ? `${lv.newWordCount} từ` : 'Nhập môn'}
                              </span>
                            </div>
                            <div className="text-[11px] font-semibold text-[var(--text-primary)] truncate mt-0.5">
                              {lv.titleVi}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Streak & Daily XP */}
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] text-xs font-bold"
                title={`Chuỗi ${progress.streak} ngày · ${progress.streakFreezes} Khiên bảo vệ`}
              >
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span>{progress.streak}</span>
                {progress.streakFreezes > 0 && (
                  <span className="hidden sm:inline-flex items-center gap-0.5 pl-1 border-l border-[var(--accent-gold)]/30">
                    <Shield className="w-3 h-3" />
                    {progress.streakFreezes}
                  </span>
                )}
              </div>

              <div
                className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)]"
                title="Mục tiêu XP hôm nay"
              >
                <span className="text-[var(--accent-jade)] font-bold">
                  {todayXp}/{progress.dailyGoalXp} XP
                </span>
                <div className="w-12 h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent-jade)] rounded-full transition-all"
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Quick Study Toggles */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => updateSettings({ showPinyin: !progress.settings.showPinyin })}
                className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  progress.settings.showPinyin
                    ? 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                    : 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)]/30 text-[var(--accent-primary)]'
                }`}
                title="Bật/Tắt hiển thị Pinyin toàn cục"
              >
                {progress.settings.showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">Pinyin</span>
              </button>

              <button
                type="button"
                onClick={() => updateSettings({ toneColors: !progress.settings.toneColors })}
                className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  progress.settings.toneColors
                    ? 'bg-[var(--accent-jade-soft)] border-[var(--accent-jade)]/30 text-[var(--accent-jade)]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                }`}
                title="Tô màu 4 thanh điệu Pinyin"
              >
                <Palette className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">Màu thanh</span>
              </button>

              <button
                type="button"
                onClick={() => updateSettings({ theme: isDark ? 'light' : 'dark' })}
                className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
                aria-label="Chuyển chế độ Sáng/Tối"
                title={isDark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <Link
                to="/placement"
                className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] transition"
                aria-label="Test đầu vào"
                title="Test đầu vào xác định trình độ"
              >
                <Target className="w-4 h-4" />
              </Link>

              <Link
                to="/settings"
                className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition"
                aria-label="Cài đặt & Sao lưu"
                title="Cài đặt & Sao lưu"
              >
                <Settings className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </header>

        {/* Page Container */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--bg-surface)]/95 backdrop-blur-md border-t border-[var(--border-subtle)] px-1 py-1.5">
        <div className="grid grid-cols-6 gap-0.5">
          {MOBILE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold transition ${
                    isActive
                      ? 'text-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                      : 'text-[var(--text-muted)]'
                  }`
                }
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="truncate max-w-full px-0.5">{item.label}</span>
                {item.to === '/review' && dueCount > 0 && (
                {item.to === '/review' && reviewAlertCount > 0 && (
                  <span className="absolute top-0.5 right-1.5 min-w-4 h-4 px-1 rounded-full bg-[var(--accent-primary)] text-white text-[9px] flex items-center justify-center font-bold">
                    {dueCount > 99 ? '99+' : dueCount}
                    {reviewAlertCount > 99 ? '99+' : reviewAlertCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Toast Stack */}
      {toasts.length > 0 && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)]">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`rounded-2xl p-3.5 shadow-lg border flex items-start justify-between gap-3 animate-fade-up ${
                t.tone === 'gold'
                  ? 'bg-[var(--bg-surface)] border-[var(--accent-gold)]'
                  : t.tone === 'success'
                    ? 'bg-[var(--bg-surface)] border-[var(--accent-jade)]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-strong)]'
              }`}
            >
              <div className="text-xs">
                <div className="font-bold text-[var(--text-primary)]">{t.title}</div>
                {t.subtitle && <div className="mt-0.5 text-[var(--text-secondary)]">{t.subtitle}</div>}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
