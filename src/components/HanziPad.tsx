import { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import { Eye, EyeOff, PenTool, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import { useLearning } from '../store/LearningProvider';
import { playFeedbackChime } from '../lib/speech';

interface HanziPadProps {
  char: string;
  size?: number;
  onComplete?: (mistakes: number) => void;
  compact?: boolean;
}

export function HanziPad({ char, size = 260, onComplete, compact = false }: HanziPadProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const { progress } = useLearning();

  const [mode, setMode] = useState<'animate' | 'quiz'>('animate');
  const [showOutline, setShowOutline] = useState(true);
  const [strokeStatus, setStrokeStatus] = useState<string>('Bấm "Xem nét" hoặc "Tập viết" để bắt đầu');
  const [quizDone, setQuizDone] = useState<{ mistakes: number } | null>(null);
  const [loadError, setLoadError] = useState(false);

  const isDark = progress.settings.theme === 'dark';

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !char) return;
    el.innerHTML = '';
    setQuizDone(null);
    setLoadError(false);
    setMode('animate');
    setStrokeStatus('Sẵn sàng · Bấm "Xem nét" hoặc "Tập viết"');

    let cancelled = false;

    const writer = HanziWriter.create(el, char, {
      width: size,
      height: size,
      padding: 16,
      showOutline,
      showCharacter: true,
      strokeAnimationSpeed: 1.0,
      delayBetweenStrokes: 240,
      strokeColor: isDark ? '#F5EFE6' : '#1F1C18',
      radicalColor: '#C83E32',
      outlineColor: isDark ? '#443E37' : '#DDD2C2',
      drawingColor: '#1E7A6D',
      highlightColor: '#C9821E',
      drawingWidth: 22,
      showHintAfterMisses: 2,
      highlightOnComplete: true,
      charDataLoader: async (character) => {
        try {
          const localRes = await fetch(`/hanzi-data/${encodeURIComponent(character)}.json`);
          if (localRes.ok) {
            return await localRes.json();
    try {
      const writer = HanziWriter.create(el, char, {
        width: size,
        height: size,
        padding: 16,
        showOutline,
        showCharacter: true,
        strokeAnimationSpeed: 1.0,
        delayBetweenStrokes: 240,
        strokeColor: isDark ? '#F5EFE6' : '#1F1C18',
        radicalColor: '#C83E32',
        outlineColor: isDark ? '#443E37' : '#DDD2C2',
        drawingColor: '#1E7A6D',
        highlightColor: '#C9821E',
        drawingWidth: 22,
        showHintAfterMisses: 2,
        highlightOnComplete: true,
        charDataLoader: async (character) => {
          try {
            const localRes = await fetch(`/hanzi-data/${encodeURIComponent(character)}.json`);
            const contentType = localRes.headers.get('content-type') ?? '';
            if (localRes.ok && !contentType.includes('text/html')) {
              return await localRes.json();
            }
          } catch {
            // fallback to CDN below
          }
        } catch {
          // fallback to CDN below
        }
        const cdnRes = await fetch(
          `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(character)}.json`
        );
        if (!cdnRes.ok) throw new Error('Character stroke data unavailable');
        return await cdnRes.json();
      },
      onLoadCharDataError: () => {
        if (!cancelled) setLoadError(true);
      },
    });
          const cdnRes = await fetch(
            `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(character)}.json`,
            { signal: AbortSignal.timeout(2500) }
          );
          if (!cdnRes.ok) throw new Error('Character stroke data unavailable');
          return await cdnRes.json();
        },
        onLoadCharDataError: () => {
          if (!cancelled) {
            setLoadError(true);
            setStrokeStatus('Chữ này dùng khung mẫu tham khảo (áp dụng quy tắc: ngang trước sổ sau, trên trước dưới sau).');
          }
        },
      });

    writerRef.current = writer;
      writerRef.current = writer;
    } catch {
      setLoadError(true);
    }

    return () => {
      cancelled = true;
      writerRef.current = null;
      el.innerHTML = '';
    };
  }, [char, size, isDark]);

  useEffect(() => {
    if (!writerRef.current) return;
    if (showOutline) writerRef.current.showOutline();
    else writerRef.current.hideOutline();
  }, [showOutline]);
    if (!writerRef.current || loadError) return;
    try {
      if (showOutline) writerRef.current.showOutline();
      else writerRef.current.hideOutline();
    } catch {
      // ignore if char data still loading
    }
  }, [showOutline, loadError]);

  const handleAnimate = () => {
    const w = writerRef.current;
    if (!w) return;
    if (!w || loadError) return;
    try {
      w.cancelQuiz();
    } catch {
      // ignore if not in quiz mode
    }
    setMode('animate');
    setQuizDone(null);
    setStrokeStatus('Đang mô phỏng thứ tự nét chuẩn...');
    w.showCharacter();
    w.animateCharacter({
      onComplete: () => setStrokeStatus('Đã xong hoạt hình! Chuyển sang "Tập viết" để thử tay nhé.'),
    });
  };

  const handleStartQuiz = () => {
    const w = writerRef.current;
    if (!w) return;
    if (!w || loadError) return;
    setMode('quiz');
    setQuizDone(null);
    setStrokeStatus('Kéo chuột / ngón tay theo đúng thứ tự từng nét...');
    w.hideCharacter();
    w.quiz({
      onCorrectStroke: (data) => {
        setStrokeStatus(`Chính xác nét ${data.strokeNum + 1}! Còn ${data.strokesRemaining} nét.`);
      },
      onMistake: (data) => {
        setStrokeStatus(`Nét ${data.strokeNum + 1} chưa đúng hướng — thử lại nhé (sai 2 lần sẽ gợi ý).`);
      },
      onComplete: (summary) => {
        setQuizDone({ mistakes: summary.totalMistakes });
        setStrokeStatus(
          summary.totalMistakes === 0
            ? 'Xuất sắc! Hoàn hảo không sai nét nào!'
            : `Hoàn thành chữ ${char} (lỗi: ${summary.totalMistakes}).`
        );
        playFeedbackChime('success', progress.settings.soundEffects);
        onComplete?.(summary.totalMistakes);
      },
    });
  };

  const handleReset = () => {
    const w = writerRef.current;
    if (!w) return;
    if (!w || loadError) return;
    if (mode === 'quiz') {
      handleStartQuiz();
    } else {
      w.showCharacter();
      setQuizDone(null);
      setStrokeStatus('Đã đặt lại khung tập viết.');
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative rounded-2xl border-2 border-[var(--border-strong)] mizige-grid overflow-hidden select-none touch-none shadow-inner"
        style={{ width: size, height: size }}
      >
        {loadError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
        {loadError && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-center bg-[var(--bg-elevated)]/90">
            <span className="font-hanzi text-7xl text-[var(--text-primary)]">{char}</span>
            <span className="mt-2 text-xs text-[var(--text-muted)]">
              Chữ này chưa có dữ liệu nét tự động
            <span className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
              Mẫu chữ tham chiếu trên ô Mễ Tự
            </span>
          </div>
        ) : (
          <div ref={containerRef} className="w-full h-full cursor-crosshair" />
        )}
        <div
          ref={containerRef}
          className={`w-full h-full ${loadError ? 'opacity-0 pointer-events-none' : 'cursor-crosshair'}`}
        />

        {quizDone && (
          <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[var(--accent-jade)] text-white px-2.5 py-1 text-xs font-semibold shadow">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Đã xong!</span>
          </div>
        )}
      </div>

      {!compact && (
        <p className="text-xs text-center text-[var(--text-secondary)] min-h-[1.25rem]">
          {strokeStatus}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleAnimate}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
            mode === 'animate'
              ? 'bg-[var(--accent-primary)] text-white shadow-sm'
              : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-primary-soft)]'
          }`}
        >
          <Play className="w-3.5 h-3.5" />
          <span>Xem nét</span>
        </button>
      {!loadError && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleAnimate}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              mode === 'animate'
                ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-primary-soft)]'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>Xem nét</span>
          </button>

        <button
          type="button"
          onClick={handleStartQuiz}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
            mode === 'quiz'
              ? 'bg-[var(--accent-jade)] text-white shadow-sm'
              : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-jade-soft)]'
          }`}
        >
          <PenTool className="w-3.5 h-3.5" />
          <span>Tập viết chấm nét</span>
        </button>
          <button
            type="button"
            onClick={handleStartQuiz}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              mode === 'quiz'
                ? 'bg-[var(--accent-jade)] text-white shadow-sm'
                : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-jade-soft)]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Tập viết chấm nét</span>
          </button>

        <button
          type="button"
          onClick={() => setShowOutline((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
          title={showOutline ? 'Ẩn nét mờ' : 'Hiện nét mờ'}
        >
          {showOutline ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{showOutline ? 'Nét mờ' : 'Tự nhớ'}</span>
        </button>
          <button
            type="button"
            onClick={() => setShowOutline((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
            title={showOutline ? 'Ẩn nét mờ' : 'Hiện nét mờ'}
          >
            {showOutline ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{showOutline ? 'Nét mờ' : 'Tự nhớ'}</span>
          </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
          title="Viết lại"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
            title="Viết lại"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

