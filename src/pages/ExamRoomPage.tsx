import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Headphones,
  PenTool,
  Play,
  Plus,
  RotateCcw,
  Square,
  XCircle,
} from 'lucide-react';
import { ALL_MOCK_EXAMS } from '../data/curriculumRegistry';
import { getLevelMeta, VOCAB_HSK_LEVELS } from '../data/levels';
import type { VocabHskLevel } from '../types/curriculum';
import type { ExamGradingResult, ExamQuestion, ExamSectionType, MockExam } from '../types/exam';
import { gradeMockExam } from '../lib/examScorer';
import { useLearning } from '../store/LearningProvider';
import { playFeedbackChime, speakChinese, speakSequence, stopSpeaking } from '../lib/speech';
import { getTodayIso } from '../lib/srs';

export function ExamRoomPage() {
  const { progress, recordExamAttempt, enrollVocabToSrs, pushToast } = useLearning();

  const [levelFilter, setLevelFilter] = useState<VocabHskLevel | 'all'>('all');
  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [section, setSection] = useState<ExamSectionType>('listening');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAtMs, setStartedAtMs] = useState(0);
  const [result, setResult] = useState<ExamGradingResult | null>(null);
  const [playingQId, setPlayingQId] = useState<string | null>(null);
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});
  const [strictMode, setStrictMode] = useState(false);
  const stopAudioRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopAudioRef.current?.();
      stopSpeaking();
    };
  }, []);

  const submitExamRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!activeExam || result) return;
    if (secondsLeft <= 0) {
      handleSubmitExam();
      return;
    }
    const t = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    const t = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(t);
          window.setTimeout(() => submitExamRef.current(), 0);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [activeExam, result, secondsLeft]);
  }, [activeExam, result]);

  const startExam = (exam: MockExam) => {
    stopAudioRef.current?.();
    setActiveExam(exam);
    setSection('listening');
    setAnswers({});
    setResult(null);
    setPlayCounts({});
    setPlayingQId(null);
    setSecondsLeft(exam.timeLimitMinutes * 60);
    setStartedAtMs(Date.now());
  };

  const handleSubmitExam = () => {
    if (!activeExam || result) return;
    stopAudioRef.current?.();
    stopSpeaking();
    setPlayingQId(null);
    const graded = gradeMockExam(activeExam, answers);
    setResult(graded);
    const durationSec = Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));
    recordExamAttempt({
      id: `${activeExam.id}-${Date.now()}`,
      examId: activeExam.id,
      examLevel: activeExam.level ?? '3',
      examTitle: activeExam.titleVi,
      date: getTodayIso(),
      listeningScore: graded.listeningScore,
      readingScore: graded.readingScore,
      writingScore: graded.writingScore,
      totalScore: graded.totalScore,
      passed: graded.passed,
      durationSec,
      wrongVocabIds: graded.wrongVocabIds,
    });
    playFeedbackChime(graded.passed ? 'levelup' : 'wrong', progress.settings.soundEffects);
  };
  submitExamRef.current = handleSubmitExam;

  const playListeningQuestion = (q: ExamQuestion) => {
    if (q.section !== 'listening') return;
    if (playingQId === q.id) {
      stopAudioRef.current?.();
      setPlayingQId(null);
      return;
    }
    const used = playCounts[q.id] ?? 0;
    if (strictMode && used >= 2) {
      pushToast('Chế độ thi thật chỉ cho phép nghe tối đa 2 lần mỗi câu.', undefined, 'info');
      return;
    }
    stopAudioRef.current?.();
    setPlayingQId(q.id);
    setPlayCounts((prev) => ({ ...prev, [q.id]: used + 1 }));

    if (q.kind === 'listening_tf') {
      speakChinese(q.audioScriptZh, {
        rate: progress.settings.speechRate,
        voiceUri: progress.settings.preferredVoiceUri,
        onEnd: () => setPlayingQId(null),
        onError: () => setPlayingQId(null),
      });
    } else if (q.kind === 'listening_mcq') {
      const lines = [...q.dialogueLines.map((l) => l.zh), q.questionZh];
      stopAudioRef.current = speakSequence(lines, {
        rate: progress.settings.speechRate,
        voiceUri: progress.settings.preferredVoiceUri,
        pauseMs: 500,
        onDone: () => setPlayingQId(null),
      });
    }
  };

  const sectionQuestions = useMemo(() => {
    if (!activeExam) return [];
    return activeExam.questions.filter((q) => q.section === section);
  }, [activeExam, section]);

  const answeredCount = activeExam
    ? activeExam.questions.filter((q) => Boolean((answers[q.id] ?? '').trim())).length
    : 0;

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const visibleExams = useMemo(() => {
    if (levelFilter === 'all') return ALL_MOCK_EXAMS;
    return ALL_MOCK_EXAMS.filter((e) => (e.level ?? '3') === levelFilter);
  }, [levelFilter]);

  // ---------------- LOBBY VIEW ----------------
  if (!activeExam) {
    return (
      <div className="space-y-6 animate-fade-up">
        <div className="rounded-3xl card-surface p-6 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-[var(--text-primary)] flex items-center gap-2.5">
                <GraduationCap className="w-6 h-6 text-[var(--accent-primary)]" />
                <span>Phòng Thi Thử HSK Toàn Diện (HSK 1 → HSK 9)</span>
              </h1>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                <strong>{ALL_MOCK_EXAMS.length} bộ đề thi chuẩn</strong> phủ đều 7 bậc thi (Nghe – Đọc – Viết), chấm điểm quy đổi thang 300 (Đạt ≥ 180/300).
              </p>
            </div>

            <label className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[var(--bg-subtle)] text-xs font-bold text-[var(--text-primary)] cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={strictMode}
                onChange={(e) => setStrictMode(e.target.checked)}
                className="accent-[var(--accent-primary)] w-4 h-4"
              />
              <span>Chế độ thi thật (nghe tối đa 2 lần)</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setLevelFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                levelFilter === 'all'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              Tất cả ({ALL_MOCK_EXAMS.length} đề)
            </button>
            {VOCAB_HSK_LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevelFilter(lv)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  levelFilter === lv
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                HSK {lv}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleExams.map((exam) => {
            const lv = exam.level ?? '3';
            const meta = getLevelMeta(lv);
            const best = progress.examHistory
              .filter((h) => h.examId === exam.id)
              .sort((a, b) => b.totalScore - a.totalScore)[0];
            const lCount = exam.questions.filter((q) => q.section === 'listening').length;
            const rCount = exam.questions.filter((q) => q.section === 'reading').length;
            const wCount = exam.questions.filter((q) => q.section === 'writing').length;

            return (
              <div key={exam.id} className="rounded-3xl card-interactive p-6 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className="text-xs font-extrabold px-3 py-1 rounded-full"
                      style={{ backgroundColor: meta.badgeBg, color: meta.color }}
                    >
                      {meta.shortLabel} · Đề {exam.number}
                    </span>
                    {best && (
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          best.passed
                            ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]'
                            : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                        }`}
                      >
                        Cao nhất: {best.totalScore}/300
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-lg font-extrabold text-[var(--text-primary)]">
                    {exam.titleVi}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{exam.subtitleVi}</p>

                  <div className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
                    <div className="flex items-center gap-2">
                      <Headphones className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                      <span>Nghe hiểu: {lCount} câu (100 điểm)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-[var(--accent-jade)]" />
                      <span>Đọc hiểu: {rCount} câu (100 điểm)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <PenTool className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                      <span>Viết câu & Hán tự: {wCount} câu (100 điểm)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                      <span>Thời gian: {exam.timeLimitMinutes} phút · {exam.difficultyVi}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => startExam(exam)}
                  className="w-full rounded-2xl text-white py-3 text-sm font-bold shadow-xs transition cursor-pointer hover:opacity-95"
                  style={{ backgroundColor: meta.color }}
                >
                  Bắt đầu làm đề {meta.shortLabel} #{exam.number}
                </button>
              </div>
            );
          })}
        </div>

        {progress.examHistory.length > 0 && (
          <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-extrabold text-[var(--text-primary)]">
              Lịch sử thi thử gần đây
            </h2>
            <div className="space-y-2.5">
              {progress.examHistory.slice(0, 10).map((h) => (
                <div
                  key={h.id}
                  className="rounded-2xl bg-[var(--bg-subtle)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
                >
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      <span className="text-[var(--accent-primary)] mr-1.5">
                        [HSK {h.examLevel ?? '3'}]
                      </span>
                      {h.examTitle}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {h.date} · {Math.ceil(h.durationSec / 60)} phút · Nghe {h.listeningScore} · Đọc {h.readingScore} · Viết {h.writingScore}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-extrabold text-[var(--text-primary)]">
                      {h.totalScore}/300
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        h.passed
                          ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]'
                          : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                      }`}
                    >
                      {h.passed ? 'ĐẠT' : 'Chưa đạt'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---------------- RESULT VIEW ----------------
  if (result) {
    return (
      <div className="space-y-6 animate-fade-up">
        <div className="rounded-3xl card-surface p-6 sm:p-8 text-center space-y-5">
          <div
            className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center ${
              result.passed
                ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]'
                : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
            }`}
          >
            <Award className="w-11 h-11" />
          </div>

          <div>
            <span
              className={`inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                result.passed
                  ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]'
                  : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
              }`}
            >
              {result.passed ? `Chúc mừng · Đạt chuẩn HSK ${activeExam.level ?? '3'}!` : 'Cần ôn thêm · Chuẩn đạt là 180/300'}
            </span>
            <h1 className="mt-2 text-4xl font-extrabold text-[var(--text-primary)]">
              {result.totalScore} <span className="text-lg text-[var(--text-muted)]">/ 300 điểm</span>
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{activeExam.titleVi}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
              <div className="text-xs font-bold text-[var(--text-muted)]">Nghe hiểu</div>
              <div className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                {result.listeningScore}/100
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Đúng {result.listeningCorrect}/{result.listeningTotal} câu
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
              <div className="text-xs font-bold text-[var(--text-muted)]">Đọc hiểu</div>
              <div className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                {result.readingScore}/100
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Đúng {result.readingCorrect}/{result.readingTotal} câu
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
              <div className="text-xs font-bold text-[var(--text-muted)]">Viết</div>
              <div className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                {result.writingScore}/100
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Đúng {result.writingCorrect}/{result.writingTotal} câu
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {result.wrongVocabIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const added = enrollVocabToSrs(result.wrongVocabIds);
                  pushToast(
                    added > 0
                      ? `Đã lưu ${added} từ liên quan đến câu sai vào SRS!`
                      : 'Tất cả từ sai đã có sẵn trong sổ SRS để ôn lại.',
                    undefined,
                    'success'
                  );
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent-jade)] text-white px-5 py-3 text-sm font-bold shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Lưu {result.wrongVocabIds.length} từ sai vào SRS</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => startExam(activeExam)}
              className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent-primary)] text-white px-5 py-3 text-sm font-bold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Thi lại đề này</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveExam(null)}
              className="rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-primary)] px-5 py-3 text-sm font-bold cursor-pointer"
            >
              Về danh sách đề
            </button>
          </div>
        </div>

        <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
            Chi tiết đáp án & Giải thích từng câu ({activeExam.questions.length} câu)
          </h2>
          <div className="space-y-3">
            {activeExam.questions.map((q, idx) => {
              const qr = result.questionResults[q.id];
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border p-4 space-y-1.5 ${
                    qr.isCorrect
                      ? 'border-[var(--accent-jade)]/40 bg-[var(--accent-jade-soft)]/40'
                      : 'border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="flex items-center gap-1.5">
                      {qr.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)]" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[var(--accent-primary)]" />
                      )}
                      <span>
                        Câu {idx + 1} · {q.section === 'listening' ? 'Nghe' : q.section === 'reading' ? 'Đọc' : 'Viết'}
                      </span>
                    </span>
                    <span className={qr.isCorrect ? 'text-[var(--accent-jade)]' : 'text-[var(--accent-primary)]'}>
                      {qr.isCorrect ? 'Đúng' : 'Sai'}
                    </span>
                  </div>

                  {q.kind === 'listening_tf' && (
                    <div className="text-sm text-[var(--text-primary)]">
                      <div><strong>Băng nghe:</strong> {q.audioScriptZh}</div>
                      <div><strong>Nhận định:</strong> {q.statementZh} → Đáp án: <strong>{q.correct ? 'Đúng' : 'Sai'}</strong></div>
                    </div>
                  )}
                  {q.kind === 'listening_mcq' && (
                    <div className="text-sm text-[var(--text-primary)]">
                      <div>{q.dialogueLines.map((l) => `${l.speaker}: ${l.zh}`).join(' / ')}</div>
                      <div><strong>Hỏi:</strong> {q.questionZh} → <strong>{q.options[q.correctIndex]?.label}. {q.options[q.correctIndex]?.zh}</strong></div>
                    </div>
                  )}
                  {q.kind === 'reading_mcq' && (
                    <div className="text-sm text-[var(--text-primary)]">
                      <div>{q.promptZh} → Đáp án: <strong>{q.options[q.correctIndex]?.label}. {q.options[q.correctIndex]?.zh}</strong></div>
                    </div>
                  )}
                  {q.kind === 'writing_reorder' && (
                    <div className="text-sm text-[var(--text-primary)]">
                      <div>Bạn ghép: <span className="font-hanzi-sans">{qr.userAnswer || '(Bỏ trống)'}</span></div>
                      <div>Đáp án chuẩn: <strong className="font-hanzi-sans">{q.correctSentence}</strong> ({q.pinyin})</div>
                    </div>
                  )}
                  {q.kind === 'writing_cloze' && (
                    <div className="text-sm text-[var(--text-primary)]">
                      <div>
                        Câu đúng: <strong className="font-hanzi-sans">{q.sentenceBefore}[{q.correctHanzi}]{q.sentenceAfter}</strong> · Bạn điền: {qr.userAnswer || '(Bỏ trống)'}
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong>Giải thích:</strong> {q.explanationVi}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ---------------- ACTIVE EXAM SCREEN ----------------
  return (
    <div className="space-y-5 animate-fade-up">
      <div className="sticky top-14 z-10 rounded-2xl card-surface p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-sm font-extrabold ${
              secondsLeft < 300
                ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                : 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatClock(secondsLeft)}
          </span>
          <span className="text-xs font-bold text-[var(--text-secondary)]">
            HSK {activeExam.level ?? '3'} · Đã làm {answeredCount}/{activeExam.questions.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {(['listening', 'reading', 'writing'] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setSection(sec)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                section === sec
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {sec === 'listening' ? 'I. Nghe' : sec === 'reading' ? 'II. Đọc' : 'III. Viết'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              stopAudioRef.current?.();
              setActiveExam(null);
            }}
            className="px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            Thoát
          </button>
          <button
            type="button"
            onClick={handleSubmitExam}
            className="px-4 py-1.5 rounded-xl bg-[var(--accent-jade)] text-white text-xs font-extrabold cursor-pointer"
          >
            Nộp bài & Chấm điểm
          </button>
        </div>
      </div>

      {/* Question Navigator Strip */}
      <div className="rounded-2xl card-surface px-4 py-3 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-[var(--text-muted)] mr-1.5">
          Câu hỏi phần này:
        </span>
        {sectionQuestions.map((q, idx) => {
          const done = Boolean((answers[q.id] ?? '').trim());
          return (
            <a
              key={q.id}
              href={`#exam-q-${q.id}`}
              className={`w-7 h-7 rounded-lg text-xs font-bold inline-flex items-center justify-center transition ${
                done
                  ? 'bg-[var(--accent-jade)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border hover:border-[var(--accent-primary)]'
              }`}
            >
              {idx + 1}
            </a>
          );
        })}
      </div>

      <div className="space-y-4">
        {sectionQuestions.map((q, localIdx) => {
          const val = answers[q.id] ?? '';
          return (
            <div key={q.id} id={`exam-q-${q.id}`} className="scroll-mt-32 rounded-3xl card-surface p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wide text-[var(--accent-primary)]">
                  {q.section === 'listening'
                    ? `Nghe · Câu ${localIdx + 1}`
                    : q.section === 'reading'
                      ? `Đọc · Câu ${localIdx + 1}`
                      : `Viết · Câu ${localIdx + 1}`}
                </span>
                {val && <span className="text-[11px] font-bold text-[var(--accent-jade)]">✓ Đã chọn</span>}
              </div>

              {q.kind === 'listening_tf' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => playListeningQuestion(q)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] text-white px-4 py-2 text-xs font-bold cursor-pointer"
                    >
                      {playingQId === q.id ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{playingQId === q.id ? 'Đang phát...' : 'Phát băng nghe'}</span>
                    </button>
                    <span className="text-xs text-[var(--text-muted)]">
                      Đã nghe {playCounts[q.id] ?? 0} lần {strictMode ? '/ 2' : ''}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
                    <div className="text-xs text-[var(--text-muted)] mb-1">Nhận định Đúng / Sai:</div>
                    <div className="font-hanzi-sans text-lg font-bold text-[var(--text-primary)]">{q.statementZh}</div>
                    {progress.settings.showPinyin && !strictMode && (
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">{q.statementPinyin}</div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { k: 'true', label: '✓ Đúng (对)' },
                      { k: 'false', label: '✕ Sai (错)' },
                    ].map((opt) => (
                      <button
                        key={opt.k}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.k }))}
                        className={`py-3 px-4 rounded-2xl border-2 text-sm font-bold transition cursor-pointer ${
                          val === opt.k
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q.kind === 'listening_mcq' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => playListeningQuestion(q)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] text-white px-4 py-2 text-xs font-bold cursor-pointer"
                    >
                      {playingQId === q.id ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{playingQId === q.id ? 'Đang phát hội thoại...' : 'Phát hội thoại & câu hỏi'}</span>
                    </button>
                    <span className="text-xs text-[var(--text-muted)]">
                      Đã nghe {playCounts[q.id] ?? 0} lần {strictMode ? '/ 2' : ''}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, idx) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: String(idx) }))}
                        className={`text-left p-3.5 rounded-2xl border-2 transition cursor-pointer ${
                          val === String(idx)
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <div className="font-hanzi-sans text-base font-bold text-[var(--text-primary)]">
                          <span className="text-[var(--accent-primary)] mr-1.5">{opt.label}.</span>
                          {opt.zh}
                        </div>
                        {progress.settings.showPinyin && !strictMode && (
                          <div className="text-xs text-[var(--text-muted)] mt-0.5">{opt.pinyin}</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q.kind === 'reading_mcq' && (
                <div className="space-y-3">
                  {q.passageZh && (
                    <div className="rounded-2xl bg-[var(--bg-subtle)] p-4 space-y-1">
                      <div className="font-hanzi-sans text-base leading-relaxed text-[var(--text-primary)]">
                        {q.passageZh}
                      </div>
                      {progress.settings.showPinyin && !strictMode && q.passagePinyin && (
                        <div className="text-xs text-[var(--text-muted)]">{q.passagePinyin}</div>
                      )}
                    </div>
                  )}
                  <div className="font-hanzi-sans text-lg font-bold text-[var(--text-primary)]">{q.promptZh}</div>
                  {progress.settings.showPinyin && !strictMode && (
                    <div className="text-xs text-[var(--text-muted)]">{q.promptPinyin}</div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, idx) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: String(idx) }))}
                        className={`text-left p-3.5 rounded-2xl border-2 transition cursor-pointer ${
                          val === String(idx)
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <div className="font-hanzi-sans text-base font-bold text-[var(--text-primary)]">
                          <span className="text-[var(--accent-primary)] mr-1.5">{opt.label}.</span>
                          {opt.zh}
                        </div>
                        {progress.settings.showPinyin && !strictMode && (
                          <div className="text-xs text-[var(--text-muted)] mt-0.5">{opt.pinyin}</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q.kind === 'writing_reorder' && (
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[var(--text-secondary)]">{q.promptVi}</div>
                  <div className="flex flex-wrap gap-2">
                    {q.tokens.map((tok, i) => (
                      <button
                        key={`${tok}-${i}`}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: (p[q.id] ?? '') + tok }))}
                        className="px-3.5 py-2 rounded-xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-primary-soft)] border border-[var(--border-subtle)] font-hanzi-sans text-base font-bold text-[var(--text-primary)] cursor-pointer"
                      >
                        {tok}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                      placeholder="Bấm từng từ ở trên hoặc tự gõ câu tiếng Trung hoàn chỉnh..."
                      className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] font-hanzi-sans text-base text-[var(--text-primary)]"
                    />
                    {val && (
                      <button
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: '' }))}
                        className="px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-bold text-[var(--text-muted)] cursor-pointer"
                      >
                        Xóa
                      </button>
                    )}
                  </div>
                </div>
              )}

              {q.kind === 'writing_cloze' && (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-[var(--bg-subtle)] p-4">
                    <div className="font-hanzi-sans text-lg font-bold text-[var(--text-primary)]">
                      {q.sentenceBefore}
                      <span className="inline-block mx-1 px-2.5 py-0.5 rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                        {val || q.targetPinyin}
                      </span>
                      {q.sentenceAfter}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-1">
                      Pinyin: <strong>{q.targetPinyin}</strong> · Gợi ý: {q.hintVi}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                      placeholder="Gõ chữ Hán hoặc chọn nhanh..."
                      className="w-56 px-3.5 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] font-hanzi-sans text-base text-[var(--text-primary)]"
                    />
                    {q.quickChoices.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: ch }))}
                        className={`px-3.5 py-2 rounded-xl border font-hanzi text-lg font-bold cursor-pointer ${
                          val === ch
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                        }`}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-2">
        {section !== 'listening' ? (
          <button
            type="button"
            onClick={() => setSection(section === 'writing' ? 'reading' : 'listening')}
            className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-bold text-[var(--text-primary)] cursor-pointer"
          >
            ← Phần trước
          </button>
        ) : (
          <div />
        )}

        {section !== 'writing' ? (
          <button
            type="button"
            onClick={() => setSection(section === 'listening' ? 'reading' : 'writing')}
            className="rounded-2xl bg-[var(--accent-primary)] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
          >
            Sang phần tiếp theo →
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmitExam}
            className="rounded-2xl bg-[var(--accent-jade)] text-white px-6 py-3 text-sm font-extrabold shadow-sm cursor-pointer"
          >
            Hoàn thành & Chấm điểm ({answeredCount}/{activeExam.questions.length})
          </button>
        )}
      </div>
    </div>
  );
}
