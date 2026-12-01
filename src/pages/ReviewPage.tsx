import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  Brain,
  CheckCircle2,
  Compass,
  Keyboard,
  RefreshCw,
  RotateCw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { isVocabLevel, VOCAB_HSK_LEVELS } from '../data/levels';
import { getUnitsForLevel } from '../data/unitCatalog';
import type { VocabEntry, VocabHskLevel } from '../types/curriculum';
import type { ReviewMode, SrsRating } from '../types/progress';
import { useLearning } from '../store/LearningProvider';
import { loadVocabByIds, useLevelVocab } from '../lib/curriculumLoader';
import { buildReviewQueue, getDueVocabIds, previewNextIntervalLabel } from '../lib/srs';
import { AudioButton } from '../components/AudioButton';
import { TonePinyin } from '../components/TonePinyin';
import { playFeedbackChime, speakChinese } from '../lib/speech';

const MODES: Array<{ key: ReviewMode; label: string; desc: string }> = [
  { key: 'mixed', label: 'Luân phiên 4 kiểu', desc: 'Tự đổi góc nhìn để nhớ sâu nhất' },
  { key: 'hanzi-to-vi', label: 'Hán tự → Nghĩa', desc: 'Nhìn chữ Hán nhớ cách đọc & nghĩa' },
  { key: 'audio-to-hanzi', label: 'Nghe → Hán tự', desc: 'Rèn tai nghe phản xạ HSK' },
  { key: 'vi-to-hanzi', label: 'Việt → Hán tự', desc: 'Tự nhớ mặt chữ từ nghĩa Việt' },
  { key: 'cloze', label: 'Điền vào câu', desc: 'Nhớ từ trong ngữ cảnh câu ví dụ' },
];

type ReviewScope = 'level' | 'all_due' | 'bookmarks' | 'mistakes' | number;

export function ReviewPage() {
  const { progress, rateVocabCard } = useLearning();
  const { progress, rateVocabCard, toggleBookmark, clearMistakeVocab } = useLearning();
  const [searchParams] = useSearchParams();

  const paramLevel = searchParams.get('level');
  const paramScope = searchParams.get('scope');
  const paramUnit = Number(searchParams.get('unit'));
  const defaultLevel: VocabHskLevel =
    paramLevel && isVocabLevel(paramLevel)
      ? paramLevel
      : isVocabLevel(progress.activeLevel)
        ? progress.activeLevel
        : '1';

  const initialScope: ReviewScope =
    paramScope === 'mistakes' || paramScope === 'bookmarks' || paramScope === 'all_due'
      ? paramScope
      : paramUnit >= 1
        ? paramUnit
        : 'level';

  const [selectedLevel, setSelectedLevel] = useState<VocabHskLevel>(defaultLevel);
  const [scope, setScope] = useState<'level' | 'all_due' | 'bookmarks' | number>(
    paramUnit >= 1 ? paramUnit : 'level'
  );
  const [scope, setScope] = useState<ReviewScope>(initialScope);
  const [mode, setMode] = useState<ReviewMode>('mixed');
  const [sessionQueue, setSessionQueue] = useState<string[]>([]);
  const [sessionVocabMap, setSessionVocabMap] = useState<Record<string, VocabEntry>>({});
  const [sessionStarted, setSessionStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  useEffect(() => {
    const s = searchParams.get('scope');
    const u = Number(searchParams.get('unit'));
    const lv = searchParams.get('level');
    if (lv && isVocabLevel(lv)) setSelectedLevel(lv);
    if (s === 'mistakes' || s === 'bookmarks' || s === 'all_due') {
      setScope(s);
      setSessionStarted(false);
    } else if (u >= 1) {
      setScope(u);
      setSessionStarted(false);
    }
  }, [searchParams]);

  const { vocab: levelVocab, loading } = useLevelVocab(selectedLevel);
  const levelUnits = useMemo(() => getUnitsForLevel(selectedLevel), [selectedLevel]);

  const stats = useMemo(() => {
    const cards = Object.values(progress.srsCards);
    return {
      due: getDueVocabIds(progress.srsCards).length,
      learning: cards.filter((c) => c.status === 'learning' || c.status === 'review').length,
      mastered: cards.filter((c) => c.status === 'mastered').length,
      mistakes: progress.mistakeVocabIds.length,
      levelTotal: levelVocab.length,
    };
  }, [progress.srsCards, levelVocab.length]);
  }, [progress.srsCards, progress.mistakeVocabIds.length, levelVocab.length]);

  const previewQueue = useMemo(() => {
    if (scope === 'all_due') {
      const due = getDueVocabIds(progress.srsCards);
      return { dueIds: due, newIds: [] as string[], queue: due.slice(0, 30) };
    }
    if (scope === 'mistakes') {
      const list = progress.mistakeVocabIds.slice(0, 30);
      const due = list.filter((id) => Boolean(progress.srsCards[id]));
      const fresh = list.filter((id) => !progress.srsCards[id]);
      return { dueIds: due, newIds: fresh, queue: list };
    }
    if (scope === 'bookmarks') {
      return buildReviewQueue(progress.bookmarks, progress.srsCards, {
        filterIds: progress.bookmarks,
        maxNewCards: 20,
        maxTotal: 25,
        maxNewCards: 25,
        maxTotal: 30,
      });
    }
    const filterIds =
      typeof scope === 'number'
        ? levelVocab.filter((v) => v.unitId === scope).map((v) => v.id)
        : levelVocab.map((v) => v.id);
    return buildReviewQueue(
      levelVocab.map((v) => v.id),
      progress.srsCards,
      {
        filterIds,
        maxNewCards: progress.settings.dailyNewCardLimit,
        maxTotal: 25,
      }
    );
  }, [scope, levelVocab, progress.srsCards, progress.bookmarks, progress.settings.dailyNewCardLimit]);
  }, [
    scope,
    levelVocab,
    progress.srsCards,
    progress.bookmarks,
    progress.mistakeVocabIds,
    progress.settings.dailyNewCardLimit,
  ]);

  const currentVocabId = sessionQueue[currentIndex];
  const currentVocab = currentVocabId ? sessionVocabMap[currentVocabId] ?? null : null;
  const currentCard = currentVocabId ? progress.srsCards[currentVocabId] : undefined;
  const isCurrentBookmarked = currentVocabId ? progress.bookmarks.includes(currentVocabId) : false;

  const effectiveMode: Exclude<ReviewMode, 'mixed'> = useMemo(() => {
    let raw: Exclude<ReviewMode, 'mixed'>;
    if (mode !== 'mixed') {
      raw = mode;
    } else {
      const cycle: Array<Exclude<ReviewMode, 'mixed'>> = [
        'hanzi-to-vi',
        'audio-to-hanzi',
        'vi-to-hanzi',
        'cloze',
      ];
      raw = cycle[currentIndex % cycle.length];
    }
    // Gracefully fall back if advanced vocab entry doesn't have an inline example
    if (raw === 'cloze' && (!currentVocab?.example || !currentVocab.example.zh.includes(currentVocab.simplified))) {
      return 'vi-to-hanzi';
    }
    return raw;
  }, [mode, currentIndex, currentVocab]);

  const startSession = async () => {
    const q = previewQueue.queue;
    if (q.length === 0) return;
    const loaded = await loadVocabByIds(q);
    // Merge current levelVocab synchronously too for speed
    const map: Record<string, VocabEntry> = { ...loaded };
    for (const v of levelVocab) map[v.id] = v;
    const validQ = q.filter((id) => Boolean(map[id]));
    if (validQ.length === 0) return;

    setSessionVocabMap(map);
    setSessionQueue(validQ);
    setCurrentIndex(0);
    setReviewedCount(0);
    setRevealed(false);
    setSessionStarted(true);
  };

  useEffect(() => {
    if (sessionStarted && currentVocab && effectiveMode === 'audio-to-hanzi' && !revealed) {
      speakChinese(currentVocab.simplified, {
        rate: progress.settings.speechRate,
        voiceUri: progress.settings.preferredVoiceUri,
      });
    }
  }, [
    sessionStarted,
    currentVocab,
    effectiveMode,
    revealed,
    progress.settings.speechRate,
    progress.settings.preferredVoiceUri,
  ]);

  const handleRate = (rating: SrsRating) => {
    if (!currentVocab) return;
    rateVocabCard(currentVocab.id, rating);
    playFeedbackChime(rating === 'again' ? 'wrong' : 'success', progress.settings.soundEffects);
    setReviewedCount((c) => c + 1);
    if (rating === 'again') {
      setSessionQueue((prev) => [...prev, currentVocab.id]);
    }
    setRevealed(false);
    setCurrentIndex((i) => i + 1);
  };

  useEffect(() => {
    if (!sessionStarted || !currentVocab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
      if (e.code === 'Space' || e.key === ' ' || (!revealed && e.key === 'Enter')) {
        e.preventDefault();
        setRevealed(true);
      } else if (e.key.toLowerCase() === 'r') {
        speakChinese(currentVocab.simplified, {
          rate: progress.settings.speechRate,
          voiceUri: progress.settings.preferredVoiceUri,
        });
      } else if (e.key.toLowerCase() === 'b') {
        toggleBookmark(currentVocab.id);
      } else if (revealed) {
        if (e.key === '1') handleRate('again');
        else if (e.key === '2') handleRate('hard');
        else if (e.key === '3') handleRate('good');
        else if (e.key === '4') handleRate('easy');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sessionStarted, currentVocab, revealed, progress.settings.speechRate, progress.settings.preferredVoiceUri]);
  }, [
    sessionStarted,
    currentVocab,
    revealed,
    progress.settings.speechRate,
    progress.settings.preferredVoiceUri,
    toggleBookmark,
  ]);

  const sessionDone = sessionStarted && currentIndex >= sessionQueue.length;
  const needsLevelLoad = scope === 'level' || typeof scope === 'number';

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header & Stats */}
      <div className="rounded-3xl card-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-[var(--text-primary)] flex items-center gap-2.5">
              <Brain className="w-6 h-6 text-[var(--accent-primary)]" />
              <span>Ôn tập Thông minh SRS (HSK 1 → HSK 9)</span>
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Thuật toán SM-2 nhắc đúng thời điểm sắp quên cho toàn bộ 11.000 từ mọi bậc HSK.
              Thuật toán SM-2 nhắc đúng thời điểm sắp quên và tự động gom các từ hay nhầm để bạn bứt phá nhanh.
            </p>
          </div>
          {sessionStarted && !sessionDone && (
            <button
              type="button"
              onClick={() => setSessionStarted(false)}
              className="text-xs font-bold px-3.5 py-2 rounded-xl bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Thoát phiên ôn
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl bg-[var(--accent-primary-soft)] p-3.5">
            <div className="text-xs font-semibold text-[var(--accent-primary)]">Đến hạn hôm nay</div>
            <div className="mt-1 text-2xl font-extrabold text-[var(--accent-primary)]">{stats.due}</div>
          </div>
          <div className="rounded-2xl bg-[var(--accent-gold-soft)] p-3.5">
            <div className="text-xs font-semibold text-[var(--accent-gold)]">Đang ghi nhớ</div>
            <div className="mt-1 text-2xl font-extrabold text-[var(--accent-gold)]">{stats.learning}</div>
            <div className="text-xs font-semibold text-[var(--accent-gold)]">Từ hay sai cần ôn</div>
            <div className="mt-1 text-2xl font-extrabold text-[var(--accent-gold)]">{stats.mistakes}</div>
          </div>
          <div className="rounded-2xl bg-[var(--accent-jade-soft)] p-3.5">
            <div className="text-xs font-semibold text-[var(--accent-jade)]">Đã thuộc vững</div>
            <div className="mt-1 text-2xl font-extrabold text-[var(--accent-jade)]">{stats.mastered}</div>
          </div>
          <div className="rounded-2xl bg-[var(--bg-subtle)] p-3.5">
            <div className="text-xs font-semibold text-[var(--text-muted)]">Từ vựng HSK {selectedLevel}</div>
            <div className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
              {loading ? '...' : stats.levelTotal.toLocaleString('vi-VN')}
            </div>
          </div>
        </div>
      </div>

      {/* SETUP VIEW */}
      {!sessionStarted && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-3xl card-surface p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                1. Chọn bậc HSK & Phạm vi ôn tập
              </h2>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {VOCAB_HSK_LEVELS.map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => {
                      setSelectedLevel(lv);
                      setScope('level');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                      selectedLevel === lv && scope !== 'all_due' && scope !== 'bookmarks'
                      selectedLevel === lv && (scope === 'level' || typeof scope === 'number')
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    HSK {lv}
                  </button>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setScope('mistakes')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    scope === 'mistakes'
                      ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                      : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] hover:opacity-90'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Ôn lại từ hay sai ({progress.mistakeVocabIds.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setScope('all_due')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    scope === 'all_due'
                      ? 'bg-[var(--accent-jade)] text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  Tất cả thẻ đến hạn mọi bậc ({stats.due})
                  Tất cả đến hạn ({stats.due})
                </button>
                <button
                  type="button"
                  onClick={() => setScope('bookmarks')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    scope === 'bookmarks'
                      ? 'bg-[var(--accent-gold)] text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Từ hay quên ({progress.bookmarks.length})</span>
                  <span>Đã đánh dấu ({progress.bookmarks.length})</span>
                </button>
                <select
                  value={typeof scope === 'number' ? scope : ''}
                  onChange={(e) => setScope(e.target.value ? Number(e.target.value) : 'level')}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                >
                  <option value="">-- Hoặc lọc theo Chặng HSK {selectedLevel} --</option>
                  {levelUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      Chặng {u.id}: {u.titleVi}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                2. Chọn kiểu thẻ tương tác
              </h2>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MODES.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setMode(m.key)}
                    className={`text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                      mode === m.key
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="text-sm font-bold text-[var(--text-primary)]">{m.label}</div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">{m.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl card-surface p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-jade)] bg-[var(--accent-jade-soft)] px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sẵn sàng cho phiên ôn này</span>
                <span>
                  {scope === 'mistakes'
                    ? 'Chế độ củng cố từ hay sai'
                    : scope === 'bookmarks'
                      ? 'Chế độ ôn từ đã đánh dấu'
                      : 'Sẵn sàng cho phiên ôn này'}
                </span>
              </div>
              <div className="text-3xl font-extrabold text-[var(--text-primary)]">
                {loading ? 'Đang tải...' : `${previewQueue.queue.length} thẻ`}
                {needsLevelLoad && loading ? 'Đang tải...' : `${previewQueue.queue.length} thẻ`}
              </div>
              <p className="text-sm text-[var(--text-secondary)]">
                Bao gồm <strong>{previewQueue.dueIds.length} thẻ đến hạn</strong> và{' '}
                <strong>{previewQueue.newIds.length} từ mới</strong> (tối đa {progress.settings.dailyNewCardLimit} từ mới/phiên).
                {scope === 'mistakes' ? (
                  <>
                    Gồm <strong>{previewQueue.queue.length} từ</strong> bạn từng làm sai. Bấm <strong>Rất dễ (4)</strong> hoặc nhớ tốt 2 lần để từ tự động tốt nghiệp khỏi sổ sai!
                  </>
                ) : (
                  <>
                    Bao gồm <strong>{previewQueue.dueIds.length} thẻ đến hạn</strong> và{' '}
                    <strong>{previewQueue.newIds.length} từ mới</strong> (tối đa {progress.settings.dailyNewCardLimit} từ mới/phiên).
                  </>
                )}
              </p>

              {scope === 'mistakes' && progress.mistakeVocabIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => clearMistakeVocab()}
                  className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent-primary)] underline cursor-pointer"
                >
                  Xóa sạch danh sách từ hay sai
                </button>
              )}

              <div className="rounded-2xl bg-[var(--bg-subtle)] p-3.5 text-xs text-[var(--text-secondary)] space-y-1">
                <div className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Keyboard className="w-3.5 h-3.5" /> Phím tắt ôn siêu tốc:
                </div>
                <div>• <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono">Space</kbd> Lật xem đáp án</div>
                <div>• <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono">Space</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono">Enter</kbd> Lật xem đáp án</div>
                <div>• <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono">1 2 3 4</kbd> Chấm Quên / Khó / Nhớ / Dễ</div>
                <div>• <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono">R</kbd> Nghe lại phát âm</div>
                <div>• <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono">R</kbd> Nghe lại · <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono">B</kbd> Đánh dấu từ khó</div>
              </div>
            </div>

            {previewQueue.queue.length > 0 ? (
              <button
                type="button"
                disabled={loading}
                disabled={needsLevelLoad && loading}
                onClick={startSession}
                className="w-full rounded-2xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white py-3.5 text-sm font-extrabold shadow-sm transition cursor-pointer"
              >
                Bắt đầu phiên ôn ngay ({previewQueue.queue.length} thẻ)
              </button>
            ) : (
              <div className="rounded-2xl bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] p-4 text-xs font-bold text-center">
                Tuyệt vời! Hiện không có thẻ trống trong phạm vi này. Hãy chọn bậc HSK khác hoặc thêm từ mới từ lộ trình nhé!
              <div className="rounded-2xl bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] p-4 text-xs space-y-2.5 text-center">
                <div className="font-bold">
                  {scope === 'mistakes'
                    ? 'Tuyệt vời! Bạn hiện không có từ nào nằm trong danh sách hay sai.'
                    : scope === 'bookmarks'
                      ? 'Bạn chưa đánh dấu từ khó nào. Bấm biểu tượng Dấu trang trên thẻ từ để lưu vào đây!'
                      : 'Hiện không có thẻ đến hạn trong phạm vi này.'}
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setScope('level')}
                    className="px-3 py-1.5 rounded-xl bg-[var(--accent-jade)] text-white font-bold cursor-pointer"
                  >
                    Ôn theo HSK {selectedLevel}
                  </button>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold"
                  >
                    <Compass className="w-3.5 h-3.5" /> Về Lộ trình
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ACTIVE FLASHCARD SESSION */}
      {sessionStarted && !sessionDone && currentVocab && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent-jade)] rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, Math.round((currentIndex / sessionQueue.length) * 100))}%`,
                }}
              />
            </div>
            <span className="text-xs font-bold text-[var(--text-secondary)]">
              {currentIndex + 1} / {sessionQueue.length}
            </span>
            <button
              type="button"
              onClick={() => toggleBookmark(currentVocab.id)}
              className={`p-1.5 rounded-xl transition cursor-pointer ${
                isCurrentBookmarked
                  ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
              title="Đánh dấu từ khó (B)"
            >
              {isCurrentBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>
          </div>

          <div
            onClick={() => !revealed && setRevealed(true)}
            className={`rounded-3xl card-surface p-6 sm:p-10 min-h-[340px] flex flex-col items-center justify-center text-center transition ${
              !revealed ? 'cursor-pointer hover:border-[var(--border-strong)]' : ''
            }`}
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                HSK {currentVocab.level ?? selectedLevel}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                {effectiveMode === 'hanzi-to-vi' && 'Hán tự → Nghĩa'}
                {effectiveMode === 'audio-to-hanzi' && 'Nghe → Hán tự'}
                {effectiveMode === 'vi-to-hanzi' && 'Nghĩa Việt → Hán tự'}
                {effectiveMode === 'cloze' && 'Điền vào câu'}
              </span>
            </div>

            {!revealed && (
              <div className="space-y-4 w-full">
                {effectiveMode === 'hanzi-to-vi' && (
                  <>
                    <div className="font-hanzi text-6xl sm:text-7xl font-bold text-[var(--text-primary)]">
                      {currentVocab.simplified}
                    </div>
                    <div className="flex justify-center gap-2 pt-2">
                      <AudioButton text={currentVocab.simplified} label="Nghe" />
                      <AudioButton text={currentVocab.simplified} slow variant="pill" label="Chậm" />
                    </div>
                  </>
                )}

                {effectiveMode === 'audio-to-hanzi' && (
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakChinese(currentVocab.simplified, {
                          rate: progress.settings.speechRate,
                          voiceUri: progress.settings.preferredVoiceUri,
                        });
                      }}
                      className="w-24 h-24 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white mx-auto flex items-center justify-center transition shadow-sm cursor-pointer"
                    >
                      <Volume2 className="w-10 h-10" />
                    </button>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Nghe và hình dung chữ Hán + nghĩa tiếng Việt ({currentVocab.pos})
                    </p>
                  </div>
                )}

                {effectiveMode === 'vi-to-hanzi' && (
                  <div className="space-y-2">
                    <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                      {currentVocab.meaningVi}
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-muted)]">
                      {currentVocab.pos} · Hán-Việt gợi ý: {currentVocab.hanViet}
                    </div>
                  </div>
                )}

                {effectiveMode === 'cloze' && currentVocab.example && (
                  <div className="space-y-3">
                    <div className="font-hanzi-sans text-2xl sm:text-3xl font-medium text-[var(--text-primary)] leading-relaxed">
                      {currentVocab.example.zh.replaceAll(currentVocab.simplified, '（ ____ ）')}
                    </div>
                    <div className="text-sm text-[var(--text-secondary)]">
                      {currentVocab.example.vi}
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-primary-soft)] hover:text-[var(--accent-primary)] px-6 py-2.5 text-sm font-bold text-[var(--text-primary)] transition cursor-pointer"
                  >
                    <RotateCw className="w-4 h-4" />
                    <span>Lật xem đáp án (Space)</span>
                  </button>
                </div>
              </div>
            )}

            {revealed && (
              <div className="space-y-4 w-full animate-fade-up">
                <div className="font-hanzi text-5xl sm:text-6xl font-bold text-[var(--text-primary)]">
                  {currentVocab.simplified}
                </div>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <TonePinyin
                    pinyin={currentVocab.pinyin}
                    numericPinyin={currentVocab.numericPinyin}
                    forceShow
                    className="text-xl"
                  />
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                    Hán-Việt: {currentVocab.hanViet}
                  </span>
                  <AudioButton text={currentVocab.simplified} size="sm" />
                </div>

                <div className="text-xl font-extrabold text-[var(--accent-primary)]">
                  {currentVocab.meaningVi}
                </div>

                {currentVocab.usageNote && (
                  <p className="text-xs text-[var(--accent-jade)] bg-[var(--accent-jade-soft)] rounded-xl px-3.5 py-2 max-w-lg mx-auto">
                    💡 {currentVocab.usageNote}
                  </p>
                )}

                {currentVocab.example && (
                  <div className="rounded-2xl bg-[var(--bg-subtle)] p-4 text-left max-w-lg mx-auto">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-hanzi-sans text-base font-medium text-[var(--text-primary)]">
                          {currentVocab.example.zh}
                        </div>
                        <div className="text-xs text-[var(--text-muted)] mt-0.5">
                          {currentVocab.example.pinyin}
                        </div>
                        <div className="text-sm text-[var(--text-secondary)] mt-1">
                          {currentVocab.example.vi}
                        </div>
                      </div>
                      <AudioButton text={currentVocab.example.zh} size="sm" variant="pill" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {revealed && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 animate-fade-up">
              {(
                [
                  { rating: 'again', label: '1 · Quên', color: 'border-[#D14334] text-[#D14334] hover:bg-[#D14334] hover:text-white' },
                  { rating: 'hard', label: '2 · Khó', color: 'border-[#C9821E] text-[#C9821E] hover:bg-[#C9821E] hover:text-white' },
                  { rating: 'good', label: '3 · Nhớ tốt', color: 'border-[#1E7A6D] text-[#1E7A6D] hover:bg-[#1E7A6D] hover:text-white' },
                  { rating: 'easy', label: '4 · Rất dễ', color: 'border-[#2B5EA7] text-[#2B5EA7] hover:bg-[#2B5EA7] hover:text-white' },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.rating}
                  type="button"
                  onClick={() => handleRate(btn.rating)}
                  className={`rounded-2xl border-2 bg-[var(--bg-surface)] py-3 px-3 flex flex-col items-center gap-0.5 transition cursor-pointer ${btn.color}`}
                >
                  <span className="text-sm font-extrabold">{btn.label}</span>
                  <span className="text-[11px] opacity-80">
                    {previewNextIntervalLabel(currentCard, currentVocab.id, btn.rating)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {sessionDone && (
        <div className="max-w-lg mx-auto rounded-3xl card-surface p-8 text-center space-y-4 animate-fade-up">
          <div className="w-16 h-16 rounded-full bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
            Hoàn thành phiên ôn SRS!
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Bạn vừa ôn xong <strong>{reviewedCount} lượt thẻ</strong>. Hệ thống đã tự động lên lịch nhắc lại tối ưu!
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setSessionStarted(false)}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[var(--accent-primary)] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Ôn thêm phiên nữa</span>
            </button>
            <Link
              to="/"
              className="rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-primary)] px-5 py-2.5 text-sm font-bold"
            >
              Về Lộ trình
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
