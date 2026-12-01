import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Headphones,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { PLACEMENT_BANK } from '../data/placementBank';
import { getLevelMeta } from '../data/levels';
import type { PlacementResult } from '../types/progress';
import {
  computePlacementResult,
  startAdaptivePlacement,
  submitPlacementAnswer,
  type AdaptivePlacementSession,
  type SelfAssessmentPreset,
} from '../lib/placementEngine';
import { useLearning } from '../store/LearningProvider';
import { playFeedbackChime, speakChinese } from '../lib/speech';
import { AudioButton } from '../components/AudioButton';

export function PlacementTestPage() {
  const navigate = useNavigate();
  const { progress, setActiveLevel, recordPlacementResult, pushToast } = useLearning();

  const [preset, setPreset] = useState<SelfAssessmentPreset>('elementary');
  const [silentMode, setSilentMode] = useState(false);
  const [session, setSession] = useState<AdaptivePlacementSession | null>(null);
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [showReview, setShowReview] = useState(false);

  const currentQuestion =
    session && !session.finished ? session.roundQuestions[session.questionInRound] : null;

  // Auto-play audio on listening placement questions
  useEffect(() => {
    if (currentQuestion?.skill === 'listening' && currentQuestion.audioZh) {
      speakChinese(currentQuestion.audioZh, {
        rate: progress.settings.speechRate,
        voiceUri: progress.settings.preferredVoiceUri,
      });
    }
  }, [currentQuestion?.id, progress.settings.speechRate, progress.settings.preferredVoiceUri]);

  const handleStart = () => {
    const s = startAdaptivePlacement(PLACEMENT_BANK, preset, silentMode);
    setSession(s);
    setResult(null);
    setShowReview(false);
  };

  const handleChoose = (idx: number) => {
    if (!session || !currentQuestion) return;
    const ok = idx === currentQuestion.correctIndex;
    playFeedbackChime(ok ? 'success' : 'wrong', progress.settings.soundEffects);

    const next = submitPlacementAnswer(session, PLACEMENT_BANK, idx);
    setSession(next);

    if (next.finished) {
      const computed = computePlacementResult(next);
      setResult(computed);
      recordPlacementResult(computed, false);
      playFeedbackChime('levelup', progress.settings.soundEffects);
    }
  };

  useEffect(() => {
    if (!session || session.finished || !currentQuestion) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) handleChoose(idx);
      } else if (e.key.toLowerCase() === 'r' && currentQuestion.audioZh) {
        speakChinese(currentQuestion.audioZh, {
          rate: progress.settings.speechRate,
          voiceUri: progress.settings.preferredVoiceUri,
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [session, currentQuestion, progress.settings.speechRate, progress.settings.preferredVoiceUri]);

  const handleApplyRecommended = () => {
    if (!result) return;
    setActiveLevel(result.recommendedStartLevel);
    pushToast(
      `Đã thiết lập lộ trình sang ${getLevelMeta(result.recommendedStartLevel).shortLabel}!`,
      'Bạn vẫn có thể đổi sang bất kỳ bậc HSK nào bất cứ lúc nào.',
      'gold'
    );
    navigate('/');
  };

  // ---------------- 1. INTRO SCREEN ----------------
  if (!session) {
    const latest = progress.placementHistory[0];
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
        <section className="rounded-3xl card-surface p-6 sm:p-8 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] px-3.5 py-1 text-xs font-bold">
            <Compass className="w-4 h-4" />
            <span>Bài Test Đầu Vào Thích Ứng · HSK 0 → HSK 7–9</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
            Xác định chính xác Band HSK của bạn chỉ trong 5 phút
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Bài kiểm tra gồm <strong>15 câu hỏi thích ứng thông minh</strong> (tự tăng/giảm độ khó qua 7 bậc HSK 1 → 7–9 dựa trên từng câu trả lời) đánh giá đủ 3 kỹ năng: <strong>Từ vựng</strong>, <strong>Nghe hiểu</strong> và <strong>Ngữ pháp – Đọc hiểu</strong>.
          </p>

          <div className="space-y-3 pt-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
              1. Chọn điểm xuất phát gần nhất với bạn hiện tại
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(
                [
                  {
                    key: 'zero',
                    title: 'Mới bắt đầu / Biết rất ít',
                    sub: 'Đo từ HSK 1 · Nếu chưa biết gì bạn có thể vào thẳng HSK 0',
                  },
                  {
                    key: 'elementary',
                    title: 'Đã học sơ cấp (HSK 1–3)',
                    sub: 'Bắt đầu đo từ HSK 2 rồi tự mở rộng lên/xuống theo năng lực',
                  },
                  {
                    key: 'intermediate',
                    title: 'Trung cấp trở lên (HSK 4+)',
                    sub: 'Bắt đầu đo từ HSK 4, có thể vươn nhanh tới HSK 6 & 7–9',
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setPreset(item.key)}
                  className={`text-left p-4 rounded-2xl border-2 transition cursor-pointer ${
                    preset === item.key
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="text-sm font-extrabold text-[var(--text-primary)]">{item.title}</div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">{item.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[var(--bg-subtle)] cursor-pointer">
            <div className="flex items-center gap-3">
              {silentMode ? (
                <VolumeX className="w-5 h-5 text-[var(--accent-gold)] shrink-0" />
              ) : (
                <Headphones className="w-5 h-5 text-[var(--accent-jade)] shrink-0" />
              )}
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  Đang ở nơi yên tĩnh — Bỏ qua câu Nghe hiểu
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  Hệ thống tự thay câu Nghe bằng câu Từ vựng/Ngữ pháp cùng bậc để kết quả vẫn chuẩn xác.
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={silentMode}
              onChange={(e) => setSilentMode(e.target.checked)}
              className="w-5 h-5 accent-[var(--accent-primary)] shrink-0"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white px-6 py-3.5 text-sm font-extrabold shadow-sm transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Bắt đầu bài Test Đầu Vào (15 câu)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveLevel('0');
                navigate('/');
              }}
              className="rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-gold-soft)] text-[var(--text-primary)] px-5 py-3.5 text-xs font-bold border border-[var(--border-subtle)] cursor-pointer"
            >
              Mình chưa biết gì — Vào thẳng HSK 0 Nhập môn
            </button>
          </div>
        </section>

        {/* Previous Placement History */}
        {latest && (
          <section className="rounded-3xl card-surface p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                Lần kiểm tra đầu vào gần nhất ({latest.date})
              </h2>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]">
                Khuyến nghị: {getLevelMeta(latest.recommendedStartLevel).shortLabel}
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{latest.summaryVi}</p>
          </section>
        )}
      </div>
    );
  }

  // ---------------- 2. RESULT REPORT SCREEN ----------------
  if (result) {
    const recMeta = getLevelMeta(result.recommendedStartLevel);
    const estMeta = getLevelMeta(result.estimatedLevel);

    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
        <section className="rounded-3xl card-surface p-6 sm:p-8 text-center space-y-5">
          <div
            className="w-20 h-20 rounded-3xl mx-auto flex items-center justify-center text-white shadow-md"
            style={{ backgroundColor: recMeta.color }}
          >
            <Award className="w-11 h-11" />
          </div>

          <div className="space-y-1.5">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]">
              Hoàn thành đánh giá · Đúng {result.totalCorrect}/{result.totalQuestions} câu (+50 XP)
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
              Band hiện tại: <span style={{ color: estMeta.color }}>{estMeta.shortLabel}</span>
            </h1>
            <div className="text-sm sm:text-base font-bold text-[var(--text-secondary)]">
              Lộ trình khuyến nghị: <strong style={{ color: recMeta.color }}>{recMeta.shortLabel} — {recMeta.titleVi}</strong> · Ước lượng vốn từ ~{result.estimatedVocabCount.toLocaleString('vi-VN')} từ
            </div>
          </div>

          <p className="text-sm text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
            {result.summaryVi}
          </p>

          {/* 3 Skill Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto pt-2 text-left">
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
              <div className="text-xs font-bold text-[var(--text-muted)]">Từ vựng & Ngữ cảnh</div>
              <div className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                {result.skillScores.vocab}%
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div className="h-full bg-[var(--accent-primary)] rounded-full" style={{ width: `${result.skillScores.vocab}%` }} />
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
              <div className="text-xs font-bold text-[var(--text-muted)]">Nghe hiểu phản xạ</div>
              <div className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                {result.skillScores.listening !== null ? `${result.skillScores.listening}%` : 'Bỏ qua'}
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-jade)] rounded-full"
                  style={{ width: `${result.skillScores.listening ?? 0}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
              <div className="text-xs font-bold text-[var(--text-muted)]">Ngữ pháp & Đọc hiểu</div>
              <div className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                {result.skillScores.grammar}%
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div className="h-full bg-[var(--accent-gold)] rounded-full" style={{ width: `${result.skillScores.grammar}%` }} />
              </div>
            </div>
          </div>

          {/* Per-Band Matrix */}
          <div className="max-w-2xl mx-auto pt-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
              Phong độ theo từng bậc HSK đã kiểm tra
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {result.levelBreakdown.map((b) => {
                const ratio = b.total > 0 ? b.correct / b.total : 0;
                const badgeCls =
                  ratio >= 0.66
                    ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] border-[var(--accent-jade)]/30'
                    : ratio >= 0.34
                      ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border-[var(--accent-gold)]/30'
                      : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] border-[var(--accent-primary)]/30';
                return (
                  <div key={b.level} className={`px-3.5 py-2 rounded-2xl border text-xs font-bold ${badgeCls}`}>
                    HSK {b.level}: {b.correct}/{b.total} đúng
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={handleApplyRecommended}
              className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white px-6 py-3.5 text-sm font-extrabold shadow-sm cursor-pointer"
            >
              <span>Áp dụng lộ trình {recMeta.shortLabel} ngay</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowReview((v) => !v)}
              className="rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-primary)] px-5 py-3.5 text-sm font-bold cursor-pointer"
            >
              {showReview ? 'Ẩn chi tiết đáp án' : `Xem giải thích ${result.totalQuestions} câu`}
            </button>

            <button
              type="button"
              onClick={() => {
                setSession(null);
                setResult(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-secondary)] px-4 py-3.5 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Test lại</span>
            </button>
          </div>
        </section>

        {showReview && (
          <section className="rounded-3xl card-surface p-5 sm:p-6 space-y-3">
            <h2 className="text-base font-extrabold text-[var(--text-primary)]">
              Chi tiết từng câu đã làm ({session.answers.length} câu)
            </h2>
            {session.answers.map((ans, idx) => (
              <div
                key={`${ans.question.id}-${idx}`}
                className={`rounded-2xl border p-4 space-y-1 text-sm ${
                  ans.isCorrect
                    ? 'border-[var(--accent-jade)]/40 bg-[var(--accent-jade-soft)]/35'
                    : 'border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)]/35'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    {ans.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)]" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[var(--accent-primary)]" />
                    )}
                    <span>
                      Câu {idx + 1} · HSK {ans.question.level} ·{' '}
                      {ans.question.skill === 'vocab'
                        ? 'Từ vựng'
                        : ans.question.skill === 'listening'
                          ? 'Nghe hiểu'
                          : 'Ngữ pháp'}
                    </span>
                  </span>
                </div>
                <div className="font-medium text-[var(--text-primary)]">
                  {ans.question.promptZh ?? ans.question.audioZh ?? ans.question.promptVi}
                </div>
                <div className="text-xs text-[var(--text-secondary)]">
                  Đáp án đúng: <strong>{ans.question.options[ans.question.correctIndex]?.zh}</strong>
                  {ans.question.options[ans.question.correctIndex]?.vi
                    ? ` (${ans.question.options[ans.question.correctIndex]?.vi})`
                    : ''}
                  {' · '}
                  {ans.question.explanationVi}
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    );
  }

  // ---------------- 3. ACTIVE ADAPTIVE QUESTION ----------------
  const totalExpected = session.totalRounds * session.questionsPerRound;
  const currentNumber = session.answers.length + 1;
  const pct = Math.min(100, Math.round((session.answers.length / totalExpected) * 100));
  const prevAnswer = session.answers[session.answers.length - 1];

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-up">
    <div className="max-w-2xl mx-auto space-y-4 animate-fade-up">
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent-primary)] rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-xs font-extrabold text-[var(--text-secondary)] shrink-0">
          Câu {currentNumber} / {totalExpected}
        </span>
        <button
          type="button"
          onClick={() => setSession(null)}
          className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          Thoát
        </button>
      </div>

      {prevAnswer && (
        <div
          className={`rounded-2xl px-4 py-2.5 text-xs flex items-start gap-2 border ${
            prevAnswer.isCorrect
              ? 'bg-[var(--accent-jade-soft)]/70 border-[var(--accent-jade)]/30 text-[var(--text-primary)]'
              : 'bg-[var(--accent-primary-soft)]/70 border-[var(--accent-primary)]/30 text-[var(--text-primary)]'
          }`}
        >
          {prevAnswer.isCorrect ? (
            <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
          )}
          <div>
            <strong className={prevAnswer.isCorrect ? 'text-[var(--accent-jade)]' : 'text-[var(--accent-primary)]'}>
              Câu trước ({prevAnswer.isCorrect ? 'Chính xác' : 'Chưa đúng'}):{' '}
            </strong>
            <span>
              Đáp án <strong>{prevAnswer.question.options[prevAnswer.question.correctIndex]?.zh}</strong> — {prevAnswer.question.explanationVi}
            </span>
          </div>
        </div>
      )}

      {currentQuestion && (
        <div className="rounded-3xl card-surface p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
              Đang đo ngưỡng: HSK {currentQuestion.level}
            </span>
            <span className="text-xs font-bold text-[var(--text-muted)]">
              {currentQuestion.skill === 'vocab'
                ? 'Kỹ năng: Từ vựng'
                : currentQuestion.skill === 'listening'
                  ? 'Kỹ năng: Nghe hiểu'
                  : 'Kỹ năng: Ngữ pháp & Đọc'}
            </span>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-bold text-[var(--text-secondary)]">
              {currentQuestion.promptVi}
            </p>

            {currentQuestion.skill === 'listening' && currentQuestion.audioZh ? (
              <div className="rounded-2xl bg-[var(--bg-subtle)] p-6 text-center space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    speakChinese(currentQuestion.audioZh!, {
                      rate: progress.settings.speechRate,
                      voiceUri: progress.settings.preferredVoiceUri,
                    })
                  }
                  className="w-20 h-20 rounded-full bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] mx-auto flex items-center justify-center shadow-md cursor-pointer"
                >
                  <Volume2 className="w-9 h-9" />
                </button>
                <div className="flex justify-center">
                  <AudioButton text={currentQuestion.audioZh} slow variant="pill" label="Nghe chậm" />
                </div>
              </div>
            ) : (
              currentQuestion.promptZh && (
                <div className="rounded-2xl bg-[var(--bg-subtle)] p-5">
                  <div className="font-hanzi-sans text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-relaxed">
                    {currentQuestion.promptZh}
                  </div>
                  {currentQuestion.promptPinyin && progress.settings.showPinyin && (
                    <div className="mt-1 text-xs text-[var(--text-muted)]">
                      {currentQuestion.promptPinyin}
                    </div>
                  )}
                </div>
              )
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQuestion.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleChoose(idx)}
                className="text-left p-4 rounded-2xl border-2 border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-soft)]/50 transition cursor-pointer"
              >
                <div className="font-hanzi-sans text-base font-bold text-[var(--text-primary)]">
                  <span className="text-[var(--accent-primary)] mr-1.5">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  {opt.zh}
                </div>
                {opt.pinyin && progress.settings.showPinyin && (
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{opt.pinyin}</div>
                )}
                {opt.vi && <div className="text-xs text-[var(--text-secondary)] mt-0.5">{opt.vi}</div>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
