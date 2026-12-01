import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  Keyboard,
  Languages,
  MessageSquare,
  PenTool,
  Play,
  Plus,
  RefreshCw,
  Square,
  XCircle,
} from 'lucide-react';
import { getLevelMeta, isVocabLevel, makeUnitKey } from '../data/levels';
import { getUnitMeta, getUnitsForLevel } from '../data/unitCatalog';
import { getDialogueForUnit, getGrammarForUnit } from '../data/curriculumRegistry';
import type { VocabEntry, VocabHskLevel } from '../types/curriculum';
import { useLearning } from '../store/LearningProvider';
import { useLevelVocab } from '../lib/curriculumLoader';
import { AudioButton } from '../components/AudioButton';
import { TonePinyin } from '../components/TonePinyin';
import { VocabQuickModal } from '../components/VocabQuickModal';
import { playFeedbackChime, speakSequence, stopSpeaking } from '../lib/speech';
import { playFeedbackChime, speakChinese, speakSequence, stopSpeaking } from '../lib/speech';

type TabKey = 'vocab' | 'grammar' | 'dialogue' | 'quiz';
const VALID_TABS: TabKey[] = ['vocab', 'grammar', 'dialogue', 'quiz'];

export function UnitPage() {
  const { level: rawLevel, unitId: rawId } = useParams();
  const [searchParams] = useSearchParams();
  const level: VocabHskLevel = rawLevel && isVocabLevel(rawLevel) ? rawLevel : '3';
  const levelUnits = useMemo(() => getUnitsForLevel(level), [level]);
  const unitId = Math.min(levelUnits.length, Math.max(1, Number(rawId) || 1));
  const parsedId = Number(rawId);
  const unitId = Math.min(
    Math.max(1, levelUnits.length),
    Math.max(1, Number.isFinite(parsedId) ? Math.floor(parsedId) : 1)
  );

  // Normalize out-of-range or invalid URL params cleanly
  const needsRedirect =
    !rawLevel || !isVocabLevel(rawLevel) || String(unitId) !== String(rawId ?? '');

  const unit = useMemo(() => getUnitMeta(level, unitId), [level, unitId]);
  const levelMeta = getLevelMeta(level);
  const unitKey = makeUnitKey(level, unitId);

  const { vocab: levelVocab, loading } = useLevelVocab(level);
  const unitVocab = useMemo(
    () => levelVocab.filter((v) => v.unitId === unitId),
    [levelVocab, unitId]
  );
  const unitGrammar = useMemo(() => getGrammarForUnit(level, unitId), [level, unitId]);
  const dialogue = useMemo(() => getDialogueForUnit(level, unitId), [level, unitId]);

  const {
    progress,
    setActiveLevel,
    recordLastStudyTarget,
    recordVocabMistake,
    enrollVocabToSrs,
    toggleBookmark,
    recordDialogueCompleted,
    recordUnitQuizResult,
    pushToast,
  } = useLearning();

  const [tab, setTab] = useState<TabKey>('vocab');
  const initialTabParam = searchParams.get('tab') as TabKey | null;
  const [tab, setTab] = useState<TabKey>(
    initialTabParam && VALID_TABS.includes(initialTabParam) ? initialTabParam : 'vocab'
  );
  const [chunkIdx, setChunkIdx] = useState(0);
  const [selectedVocab, setSelectedVocab] = useState<VocabEntry | null>(null);

  const [showDlgPinyin, setShowDlgPinyin] = useState(true);
  const [showDlgVi, setShowDlgVi] = useState(true);
  const [playingLineIdx, setPlayingLineIdx] = useState(-1);
  const stopSeqRef = useRef<(() => void) | null>(null);
  const [dlgAnswers, setDlgAnswers] = useState<Record<number, number>>({});
  const [dlgSubmitted, setDlgSubmitted] = useState(false);

  const [quizSeed, setQuizSeed] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (progress.activeLevel !== level) setActiveLevel(level);
  }, [level]);
    if (!needsRedirect && progress.activeLevel !== level) {
      setActiveLevel(level);
    }
  }, [level, needsRedirect]);

  useEffect(() => {
    setTab('vocab');
    if (!needsRedirect) {
      recordLastStudyTarget(level, unitId, tab);
    }
  }, [level, unitId, tab, needsRedirect, recordLastStudyTarget]);

  useEffect(() => {
    const qTab = searchParams.get('tab') as TabKey | null;
    setTab(qTab && VALID_TABS.includes(qTab) ? qTab : 'vocab');
    setChunkIdx(0);
    setDlgAnswers({});
    setDlgSubmitted(false);
    setQuizSeed(0);
    setQuizAnswers({});
    setQuizSubmitted(false);
    stopSeqRef.current?.();
    setPlayingLineIdx(-1);
    window.scrollTo?.({ top: 0, behavior: 'smooth' });
  }, [level, unitId]);

  useEffect(() => {
    return () => {
      stopSeqRef.current?.();
      stopSpeaking();
    };
  }, []);

  const chunks = useMemo(() => {
    const size = unitVocab.length > 35 ? 10 : 9;
    const list: VocabEntry[][] = [];
    for (let i = 0; i < unitVocab.length; i += size) {
      list.push(unitVocab.slice(i, i + size));
    }
    return list;
  }, [unitVocab]);

  const activeChunk = chunks[chunkIdx] ?? [];

  // Sample across ALL words in unitVocab (prioritizing mistaken/unmastered words & rotating via quizSeed)
  // and guarantee distractors never duplicate simplified Hanzi or Vietnamese meaning
  const unitQuiz = useMemo(() => {
    if (unitVocab.length === 0) return [];
    const picked = unitVocab.slice(0, Math.min(10, unitVocab.length));
    const pool = levelVocab.length >= 4 ? levelVocab : unitVocab;
    const mistakeSet = new Set(progress.mistakeVocabIds);
    const ranked = unitVocab
      .map((v, origIdx) => {
        const isMistake = mistakeSet.has(v.id) ? 0 : 1;
        // Deterministic spread across the entire unit (words 1..N all get sampled across seeds)
        const hash = ((origIdx + 1) * 17 + quizSeed * 11 + unitId * 7) % 97;
        return { v, isMistake, hash };
      })
      .sort((a, b) => (a.isMistake !== b.isMistake ? a.isMistake - b.isMistake : a.hash - b.hash))
      .map((x) => x.v);

    const picked = ranked.slice(0, Math.min(10, ranked.length));
    const pool = levelVocab.length >= 8 ? levelVocab : unitVocab;

    return picked.map((target, idx) => {
      const distractors: VocabEntry[] = [];
      for (let i = 0; i < pool.length && distractors.length < 3; i++) {
        const cand = pool[(idx * 7 + i * 13 + unitId * 5) % pool.length];
        if (cand.id !== target.id && !distractors.some((d) => d.id === cand.id)) {
        const cand = pool[(idx * 7 + i * 13 + unitId * 5 + quizSeed * 19) % pool.length];
        if (
          cand.id !== target.id &&
          cand.simplified !== target.simplified &&
          cand.meaningVi !== target.meaningVi &&
          !distractors.some(
            (d) =>
              d.id === cand.id ||
              d.simplified === cand.simplified ||
              d.meaningVi === cand.meaningVi
          )
        ) {
          distractors.push(cand);
        }
      }
      const mode = idx % 3;
      const mode = (idx + quizSeed) % 3;
      const rawOptions = [target, ...distractors];
      const shift = (idx + unitId) % rawOptions.length;
      const shift = (idx + unitId + quizSeed) % rawOptions.length;
      const options = rawOptions.map((_, i) => rawOptions[(i + shift) % rawOptions.length]);
      const correctIndex = options.findIndex((o) => o.id === target.id);
      return { target, mode, options, correctIndex };
    });
  }, [unitVocab, levelVocab, unitId]);
    // Intentionally exclude mistakeVocabIds from deps so picking a wrong option mid-quiz doesn't reshuffle active questions!
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unitVocab, levelVocab, unitId, quizSeed]);

  const vocabLookupBySimp = useMemo(() => {
    const map = new Map<string, VocabEntry>();
    for (const v of unitVocab) map.set(v.simplified, v);
    for (const v of levelVocab) {
      if (!map.has(v.simplified)) map.set(v.simplified, v);
    }
    return map;
  }, [unitVocab, levelVocab]);

  const knownWordsSorted = useMemo(
    () => Array.from(vocabLookupBySimp.keys()).sort((a, b) => b.length - a.length),
    [vocabLookupBySimp]
  );

  const renderClickableChinese = (text: string) => {
    const nodes: React.ReactNode[] = [];
    let i = 0;
    while (i < text.length) {
      let matched: string | null = null;
      for (const word of knownWordsSorted) {
        if (word.length > 0 && text.startsWith(word, i)) {
          matched = word;
          break;
        }
      }
      if (matched) {
        const entry = vocabLookupBySimp.get(matched);
        const isCurrentUnit = entry?.unitId === unitId;
        nodes.push(
          <button
            key={`${i}-${matched}`}
            type="button"
            onClick={() => entry && setSelectedVocab(entry)}
            className={`inline font-hanzi-sans rounded px-0.5 transition cursor-pointer ${
              isCurrentUnit
                ? 'underline decoration-[var(--accent-primary)]/60 decoration-2 underline-offset-4 hover:bg-[var(--accent-primary-soft)] text-[var(--text-primary)]'
                : 'hover:bg-[var(--accent-jade-soft)] hover:text-[var(--accent-jade)]'
            }`}
            title={entry ? `${entry.pinyin} · ${entry.meaningVi}` : undefined}
          >
            {matched}
          </button>
        );
        i += matched.length;
      } else {
        nodes.push(<span key={i}>{text[i]}</span>);
        i += 1;
      }
    }
    return nodes;
  };

  const handlePlayAllDialogue = () => {
    if (!dialogue) return;
    if (playingLineIdx !== -1) {
      stopSeqRef.current?.();
      setPlayingLineIdx(-1);
      return;
    }
    stopSeqRef.current = speakSequence(
      dialogue.lines.map((l) => l.zh),
      {
        rate: progress.settings.speechRate,
        voiceUri: progress.settings.preferredVoiceUri,
        pauseMs: 550,
        onLineChange: setPlayingLineIdx,
        onDone: () => setPlayingLineIdx(-1),
      }
    );
  };

  const handleEnrollChunk = (entries: VocabEntry[]) => {
    const added = enrollVocabToSrs(entries.map((e) => e.id));
    if (added > 0) {
      pushToast(`Đã thêm ${added} từ vào bộ ôn tập SRS!`, 'Vào mục Ôn tập SRS để bắt đầu nhớ sâu.', 'success');
    } else {
      pushToast('Tất cả các từ trong cụm này đã có sẵn trong SRS rồi!', undefined, 'info');
    }
  };

  const handlePickQuizOption = (qIdx: number, oIdx: number) => {
    if (quizSubmitted || quizAnswers[qIdx] !== undefined) return;
    const q = unitQuiz[qIdx];
    if (!q) return;
    const isRight = oIdx === q.correctIndex;
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
    playFeedbackChime(isRight ? 'success' : 'wrong', progress.settings.soundEffects);
    if (!isRight) {
      recordVocabMistake([q.target.id]);
    }
  };

  const handleSubmitDialogueQuiz = () => {
    if (!dialogue) return;
    setDlgSubmitted(true);
    const correct = dialogue.comprehension.filter((q, i) => dlgAnswers[i] === q.correctIndex).length;
    recordDialogueCompleted(level, unitId);
    playFeedbackChime(correct >= 2 ? 'success' : 'wrong', progress.settings.soundEffects);
    pushToast(
      `Hoàn thành bài đọc (${correct}/${dialogue.comprehension.length} câu đúng)`,
      '+25 XP',
      correct >= 2 ? 'success' : 'info'
    );
  };

  const handleSubmitUnitQuiz = () => {
    if (unitQuiz.length === 0 || quizSubmitted) return;
    setQuizSubmitted(true);
    const correct = unitQuiz.filter((q, i) => quizAnswers[i] === q.correctIndex).length;
    const wrongIds = unitQuiz
      .filter((q, i) => quizAnswers[i] !== q.correctIndex)
      .map((q) => q.target.id);
    const correct = unitQuiz.length - wrongIds.length;
    const pct = Math.round((correct / unitQuiz.length) * 100);
    recordUnitQuizResult(level, unitId, pct);
    recordUnitQuizResult(level, unitId, pct, wrongIds);
    playFeedbackChime(pct >= 70 ? 'levelup' : 'wrong', progress.settings.soundEffects);
    pushToast(
      pct >= 70
        ? `Chúc mừng! Hoàn thành ${levelMeta.shortLabel} · Chặng ${unitId} (${pct}%)`
        : `Đạt ${pct}% — cần từ 70% để vượt qua Chặng ${unitId}`,
      pct >= 70 ? '+40 XP' : '+15 XP · Hãy ôn lại từ sai nhé!',
      pct >= 70 ? '+40 XP' : '+15 XP · Từ sai đã lưu vào Sổ tay Ôn lại!',
      pct >= 70 ? 'gold' : 'info'
    );
  };

  // Keyboard shortcuts for Unit Quiz: 1-4 picks option A-D on the next unanswered question, R plays audio, Enter submits
  useEffect(() => {
    if (tab !== 'quiz' || unitQuiz.length === 0 || selectedVocab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const nextUnansweredIdx = unitQuiz.findIndex((_, i) => quizAnswers[i] === undefined);
      if (['1', '2', '3', '4'].includes(e.key) && nextUnansweredIdx !== -1 && !quizSubmitted) {
        const optIdx = Number(e.key) - 1;
        if (optIdx < unitQuiz[nextUnansweredIdx].options.length) {
          e.preventDefault();
          handlePickQuizOption(nextUnansweredIdx, optIdx);
        }
      } else if (e.key.toLowerCase() === 'r') {
        const targetQ =
          nextUnansweredIdx !== -1 ? unitQuiz[nextUnansweredIdx] : unitQuiz[unitQuiz.length - 1];
        if (targetQ) {
          speakChinese(targetQ.target.simplified, {
            rate: progress.settings.speechRate,
            voiceUri: progress.settings.preferredVoiceUri,
          });
        }
      } else if (
        e.key === 'Enter' &&
        !quizSubmitted &&
        Object.keys(quizAnswers).length >= unitQuiz.length
      ) {
        e.preventDefault();
        handleSubmitUnitQuiz();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    tab,
    unitQuiz,
    quizAnswers,
    quizSubmitted,
    selectedVocab,
    progress.settings.speechRate,
    progress.settings.preferredVoiceUri,
  ]);

  if (needsRedirect) {
    return <Navigate to={`/unit/${level}/${unitId}`} replace />;
  }

  const wrongInCurrentQuiz = unitQuiz.filter(
    (q, i) => quizAnswers[i] !== undefined && quizAnswers[i] !== q.correctIndex
  );

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Unit Header */}
      <div className="rounded-3xl card-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại Lộ trình {levelMeta.shortLabel}</span>
          </Link>

          <div className="flex items-center gap-2">
            {unitId > 1 && (
              <Link
                to={`/unit/${level}/${unitId - 1}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Chặng {unitId - 1}</span>
              </Link>
            )}
            {unitId < levelUnits.length && (
              <Link
                to={`/unit/${level}/${unitId + 1}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <span>Chặng {unitId + 1}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold" style={{ color: levelMeta.color }}>
              {levelMeta.shortLabel} · {unit.stageLabel}
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              Chủ đề {unit.id}: {unit.titleVi}
            </h1>
            <div className="mt-1 flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
              <span className="font-hanzi text-base font-semibold text-[var(--text-primary)]">
                {unit.titleZh}
              </span>
              <span>·</span>
              <span>{unit.pinyin}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
            <button
              type="button"
              disabled={loading || unitVocab.length === 0}
              onClick={() => handleEnrollChunk(unitVocab)}
              className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent-jade)] disabled:opacity-50 hover:opacity-95 text-white px-4 py-2.5 text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm cả {unitVocab.length} từ vào SRS</span>
            </button>
            <Link
              to={`/review?level=${level}&unit=${unitId}`}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-primary-soft)] hover:text-[var(--accent-primary)] text-[var(--text-primary)] px-4 py-2.5 text-xs font-bold border border-[var(--border-subtle)] transition"
            >
              <span>Ôn SRS chặng này</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 4 Tabs */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[var(--bg-subtle)]">
          {(
            [
              { key: 'vocab', label: `Từ vựng (${unitVocab.length})`, icon: BookOpen },
              { key: 'grammar', label: `Ngữ pháp (${unitGrammar.length})`, icon: Languages },
              { key: 'dialogue', label: 'Hội thoại & Đọc', icon: MessageSquare },
              { key: 'quiz', label: 'Kiểm tra bài', icon: ClipboardCheck },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl card-surface animate-pulse" />
          ))}
        </div>
      )}

      {/* TAB 1: VOCABULARY */}
      {!loading && tab === 'vocab' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {chunks.map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setChunkIdx(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    chunkIdx === idx
                      ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                      : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Cụm {idx + 1} ({c.length} từ)
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleEnrollChunk(activeChunk)}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] hover:bg-[var(--accent-jade)] hover:text-white transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm cụm {chunkIdx + 1} vào SRS</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeChunk.map((v) => {
              const srs = progress.srsCards[v.id];
              const bookmarked = progress.bookmarks.includes(v.id);
              const isMistake = progress.mistakeVocabIds.includes(v.id);
              return (
                <div
                  key={v.id}
                  className="rounded-2xl card-surface p-5 flex flex-col justify-between gap-4 hover:border-[var(--border-strong)] transition"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className="font-hanzi text-3xl font-bold text-[var(--text-primary)]">
                            {v.simplified}
                          </span>
                          <TonePinyin
                            pinyin={v.pinyin}
                            numericPinyin={v.numericPinyin}
                            className="text-base"
                          />
                          {isMistake && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                              Hay sai
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                          <span className="px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] font-semibold text-[var(--text-secondary)]">
                            {v.pos}
                          </span>
                          <span>
                            Hán-Việt: <strong>{v.hanViet}</strong>
                          </span>
                          <span>
                            · Bộ <strong className="font-hanzi text-[var(--accent-primary)]">{v.radical}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <AudioButton text={v.simplified} size="sm" />
                        <AudioButton text={v.simplified} slow size="sm" variant="pill" />
                        <button
                          type="button"
                          onClick={() => toggleBookmark(v.id)}
                          className={`w-8 h-8 rounded-xl inline-flex items-center justify-center transition cursor-pointer ${
                            bookmarked
                              ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                              : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
                          title="Đánh dấu từ hay quên"
                        >
                          {bookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 text-base font-bold text-[var(--text-primary)]">
                      {v.meaningVi}
                    </div>

                    {v.usageNote && (
                      <p className="mt-2 text-xs text-[var(--accent-jade)] bg-[var(--accent-jade-soft)] rounded-xl px-3 py-1.5">
                        💡 {v.usageNote}
                      </p>
                    )}

                    {v.example && (
                      <div className="mt-3 rounded-xl bg-[var(--bg-subtle)] p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-hanzi-sans text-sm font-medium text-[var(--text-primary)]">
                            <div className="font-hanzi-sans text-sm sm:text-base font-medium text-[var(--text-primary)] leading-relaxed">
                              {v.example.zh}
                            </div>
                            {progress.settings.showPinyin && (
                              <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                              <div className="text-xs text-[var(--text-muted)] mt-0.5">
                                {v.example.pinyin}
                              </div>
                            )}
                            <div className="text-xs text-[var(--text-secondary)] mt-1">
                              {v.example.vi}
                            </div>
                          </div>
                          <AudioButton text={v.example.zh} size="sm" variant="pill" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => setSelectedVocab(v)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] cursor-pointer"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>Chi tiết & Tập viết</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const added = enrollVocabToSrs([v.id]);
                        if (added > 0) pushToast(`Đã đưa "${v.simplified}" vào sổ ôn SRS`, undefined, 'success');
                      }}
                      disabled={Boolean(srs)}
                      className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl transition cursor-pointer ${
                        srs?.status === 'mastered'
                          ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] cursor-default'
                          : srs
                            ? 'bg-[var(--bg-subtle)] text-[var(--text-muted)] cursor-default'
                            : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white'
                      }`}
                    >
                      {srs ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>
                        {srs?.status === 'mastered'
                          ? 'Đã thuộc'
                          : srs
                            ? 'Đang ôn SRS'
                            : 'Thêm SRS'}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: GRAMMAR */}
      {!loading && tab === 'grammar' && (
        <div className="space-y-5">
          {unitGrammar.map((g, idx) => (
            <article key={g.id} className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
              <div>
                <span className="text-xs font-bold text-[var(--accent-primary)]">
                  Điểm ngữ pháp {idx + 1} / {unitGrammar.length} · {levelMeta.shortLabel}
                </span>
                <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">
                  {g.title}
                </h2>
              </div>

              <div className="rounded-2xl bg-[var(--accent-primary-soft)] border border-[var(--accent-primary)]/20 px-4 py-3 font-bold text-sm sm:text-base text-[var(--accent-primary)]">
                {g.pattern}
              </div>

              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {g.explanationVi}
              </p>

              <div className="rounded-2xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/25 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                <AlertTriangle className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--accent-gold)]">Bẫy người Việt hay gặp: </strong>
                  {g.vietnamesePitfall}
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Ví dụ mẫu
                </div>
                {g.examples.map((ex, eIdx) => (
                  <div
                    key={eIdx}
                    className="rounded-2xl bg-[var(--bg-subtle)] p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="font-hanzi-sans text-base font-medium text-[var(--text-primary)]">
                        {renderClickableChinese(ex.zh)}
                      </div>
                      {progress.settings.showPinyin && (
                        <div className="text-xs text-[var(--text-muted)]">{ex.pinyin}</div>
                      )}
                      <div className="text-xs sm:text-sm text-[var(--text-secondary)]">{ex.vi}</div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <AudioButton text={ex.zh} size="sm" />
                      <AudioButton text={ex.zh} slow size="sm" variant="pill" />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TAB 3: INTERACTIVE DIALOGUE / READING */}
      {!loading && tab === 'dialogue' && dialogue && (
        <div className="space-y-6">
          <div className="rounded-3xl card-surface p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">
                  <span className="font-hanzi mr-2">{dialogue.titleZh}</span>
                  <span className="text-sm font-semibold text-[var(--text-secondary)]">
                    — {dialogue.titleVi}
                  </span>
                </h2>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Bối cảnh: {dialogue.settingVi} · Bấm lên từ HSK trong bài để tra nghĩa & lưu SRS ngay!
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayAllDialogue}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] text-white px-4 py-2 text-xs font-bold shadow-xs cursor-pointer"
                >
                  {playingLineIdx !== -1 ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{playingLineIdx !== -1 ? 'Dừng đọc' : 'Nghe toàn bài'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowDlgPinyin((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
                >
                  {showDlgPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>Pinyin</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowDlgVi((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
                >
                  {showDlgVi ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>Dịch Việt</span>
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {dialogue.lines.map((line, idx) => {
                const isActive = playingLineIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl p-4 border transition flex items-start justify-between gap-3 ${
                      isActive
                        ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-subtle)]/70 border-transparent'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <span className="inline-block text-[11px] font-extrabold uppercase tracking-wide text-[var(--accent-primary)]">
                        {line.speaker}
                      </span>
                      <div className="font-hanzi-sans text-lg font-medium text-[var(--text-primary)] leading-relaxed">
                        {renderClickableChinese(line.zh)}
                      </div>
                      {showDlgPinyin && (
                        <div className="text-xs text-[var(--text-muted)]">{line.pinyin}</div>
                      )}
                      {showDlgVi && (
                        <div className="text-sm text-[var(--text-secondary)]">{line.vi}</div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <AudioButton text={line.zh} size="sm" />
                      <AudioButton text={line.zh} slow size="sm" variant="pill" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                Câu hỏi đọc hiểu nhanh (3 câu)
              </h3>
              {progress.completedDialogues.includes(unitKey) && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-jade)]">
                  <CheckCircle2 className="w-4 h-4" /> Đã hoàn thành
                </span>
              )}
            </div>

            {dialogue.comprehension.map((q, qIdx) => (
              <div key={qIdx} className="space-y-2.5 pb-4 border-b border-[var(--border-subtle)] last:border-0">
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  Câu {qIdx + 1}: <span className="font-hanzi-sans">{q.questionZh}</span>
                  <div className="text-xs font-normal text-[var(--text-secondary)] mt-0.5">
                    {q.questionVi}
            {dialogue.comprehension.map((q, qIdx) => {
              const answeredThis = dlgAnswers[qIdx] !== undefined;
              return (
                <div key={qIdx} className="space-y-2.5 pb-4 border-b border-[var(--border-subtle)] last:border-0">
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    Câu {qIdx + 1}: <span className="font-hanzi-sans">{q.questionZh}</span>
                    <div className="text-xs font-normal text-[var(--text-secondary)] mt-0.5">
                      {q.questionVi}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const picked = dlgAnswers[qIdx] === oIdx;
                    const isRight = oIdx === q.correctIndex;
                    let cls =
                      'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
                    if (dlgSubmitted) {
                      if (isRight) cls = 'border-[var(--accent-jade)] bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] font-bold';
                      else if (picked) cls = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]';
                    } else if (picked) {
                      cls = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-bold';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={dlgSubmitted}
                        onClick={() => setDlgAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition cursor-pointer ${cls}`}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const picked = dlgAnswers[qIdx] === oIdx;
                      const isRight = oIdx === q.correctIndex;
                      let cls =
                        'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
                      if (answeredThis || dlgSubmitted) {
                        if (isRight) {
                          cls = 'border-[var(--accent-jade)] bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] font-bold';
                        } else if (picked) {
                          cls = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={answeredThis || dlgSubmitted}
                          onClick={() => {
                            setDlgAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                            playFeedbackChime(
                              oIdx === q.correctIndex ? 'success' : 'wrong',
                              progress.settings.soundEffects
                            );
                          }}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition cursor-pointer ${cls}`}
                        >
                          <strong className="mr-1.5">{String.fromCharCode(65 + oIdx)}.</strong>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {(answeredThis || dlgSubmitted) && (
                    <p className="text-xs text-[var(--text-secondary)] bg-[var(--bg-subtle)] rounded-xl px-3.5 py-2.5">
                      <strong
                        className={
                          dlgAnswers[qIdx] === q.correctIndex
                            ? 'text-[var(--accent-jade)]'
                            : 'text-[var(--accent-primary)]'
                        }
                      >
                        <strong className="mr-1.5">{String.fromCharCode(65 + oIdx)}.</strong>
                        {opt}
                      </button>
                    );
                  })}
                        {dlgAnswers[qIdx] === q.correctIndex ? '✓ Chính xác: ' : '✗ Giải thích: '}
                      </strong>
                      {q.explanationVi}
                    </p>
                  )}
                </div>
                {dlgSubmitted && (
                  <p className="text-xs text-[var(--text-secondary)] bg-[var(--bg-subtle)] rounded-xl px-3 py-2">
                    <strong>Giải thích:</strong> {q.explanationVi}
                  </p>
                )}
              </div>
            ))}
              );
            })}

            {!dlgSubmitted ? (
              <button
                type="button"
                disabled={Object.keys(dlgAnswers).length < dialogue.comprehension.length}
                onClick={handleSubmitDialogueQuiz}
                className="rounded-2xl bg-[var(--accent-primary)] disabled:opacity-40 text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
              >
                Kiểm tra đáp án (+25 XP)
                Hoàn thành bài đọc (+25 XP)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDlgAnswers({});
                  setDlgSubmitted(false);
                }}
                className="rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-primary)] px-4 py-2 text-xs font-bold cursor-pointer"
              >
                Làm lại câu hỏi đọc hiểu
              </button>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: UNIT CHECK QUIZ */}
      {!loading && tab === 'quiz' && (
        <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                Kiểm tra nhanh {levelMeta.shortLabel} · Chủ đề {unitId} ({unitQuiz.length} câu)
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Đạt từ 70% trở lên để đánh dấu hoàn thành chủ đề và nhận +40 XP.
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Chọn đáp án để xem giải thích tức thì · Đạt từ 70% để hoàn thành chủ đề (+40 XP).
              </p>
              <div className="mt-1.5 hidden sm:inline-flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                <Keyboard className="w-3.5 h-3.5" />
                <span>Phím tắt: <strong>1–4</strong> chọn A–D · <strong>R</strong> nghe phát âm · <strong>Enter</strong> nộp bài</span>
              </div>
            </div>
            {progress.unitQuizBestScores[unitKey] != null && (
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]">
                Điểm cao nhất: {progress.unitQuizBestScores[unitKey]}%
              </span>
            )}

            <div className="flex items-center gap-2">
              {progress.unitQuizBestScores[unitKey] != null && (
                <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]">
                  Điểm cao nhất: {progress.unitQuizBestScores[unitKey]}%
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setQuizSeed((s) => s + 1);
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-primary-soft)] px-3 py-1.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition cursor-pointer"
                title="Đổi sang nhóm từ khác trong chặng này"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Đổi bộ câu</span>
              </button>
            </div>
          </div>

          <div className="space-y-5">
            {unitQuiz.map((q, idx) => (
              <div key={q.target.id} className="rounded-2xl border border-[var(--border-subtle)] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-bold text-[var(--text-muted)]">
                    Câu {idx + 1} ·{' '}
                    {q.mode === 0
                      ? 'Chọn nghĩa tiếng Việt đúng'
                      : q.mode === 1
                        ? 'Chọn chữ Hán tương ứng'
                        : 'Nghe phát âm và chọn chữ Hán đúng'}
            {unitQuiz.map((q, idx) => {
              const answered = quizAnswers[idx] !== undefined;
              const userRight = quizAnswers[idx] === q.correctIndex;
              return (
                <div key={`${q.target.id}-${quizSeed}`} className="rounded-2xl border border-[var(--border-subtle)] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-bold text-[var(--text-muted)]">
                      Câu {idx + 1} ·{' '}
                      {q.mode === 0
                        ? 'Chọn nghĩa tiếng Việt đúng'
                        : q.mode === 1
                          ? 'Chọn chữ Hán tương ứng'
                          : 'Nghe phát âm và chọn chữ Hán đúng'}
                    </div>
                    <AudioButton text={q.target.simplified} size="sm" label={q.mode === 2 ? 'Nghe đề' : undefined} />
                  </div>
                  <AudioButton text={q.target.simplified} size="sm" label={q.mode === 2 ? 'Nghe đề' : undefined} />
                </div>

                {q.mode === 0 && (
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-hanzi text-2xl font-bold text-[var(--text-primary)]">
                      {q.target.simplified}
                    </span>
                    <TonePinyin pinyin={q.target.pinyin} numericPinyin={q.target.numericPinyin} />
                  </div>
                )}
                  {q.mode === 0 && (
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-hanzi text-2xl font-bold text-[var(--text-primary)]">
                        {q.target.simplified}
                      </span>
                      <TonePinyin pinyin={q.target.pinyin} numericPinyin={q.target.numericPinyin} />
                    </div>
                  )}

                {q.mode === 1 && (
                  <div className="text-base font-bold text-[var(--text-primary)]">
                    “{q.target.meaningVi}” <span className="text-xs font-normal text-[var(--text-muted)]">({q.target.pos})</span>
                  </div>
                )}
                  {q.mode === 1 && (
                    <div className="text-base font-bold text-[var(--text-primary)]">
                      “{q.target.meaningVi}” <span className="text-xs font-normal text-[var(--text-muted)]">({q.target.pos})</span>
                    </div>
                  )}

                {q.mode === 2 && (
                  <div className="text-xs text-[var(--text-secondary)]">
                    Bấm nút <strong>Nghe đề</strong> rồi chọn chữ Hán khớp với âm thanh.
                  {q.mode === 2 && (
                    <div className="text-xs text-[var(--text-secondary)]">
                      Bấm nút <strong>Nghe đề</strong> rồi chọn chữ Hán khớp với âm thanh.
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const picked = quizAnswers[idx] === oIdx;
                      const isRight = oIdx === q.correctIndex;
                      let cls =
                        'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
                      if (answered || quizSubmitted) {
                        if (isRight) {
                          cls = 'border-[var(--accent-jade)] bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] font-bold';
                        } else if (picked) {
                          cls = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold';
                        }
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={answered || quizSubmitted}
                          onClick={() => handlePickQuizOption(idx, oIdx)}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition cursor-pointer ${cls}`}
                        >
                          <strong className="mr-1.5 text-xs opacity-75">
                            {String.fromCharCode(65 + oIdx)}.
                          </strong>
                          {q.mode === 0 ? (
                            <span>{opt.meaningVi}</span>
                          ) : (
                            <span className="inline-flex items-baseline gap-2">
                              <span className="font-hanzi text-lg font-bold">{opt.simplified}</span>
                              {(answered || quizSubmitted) && (
                                <span className="text-xs opacity-80">{opt.pinyin}</span>
                              )}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const picked = quizAnswers[idx] === oIdx;
                    const isRight = oIdx === q.correctIndex;
                    let cls =
                      'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
                    if (quizSubmitted) {
                      if (isRight) cls = 'border-[var(--accent-jade)] bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] font-bold';
                      else if (picked) cls = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]';
                    } else if (picked) {
                      cls = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-bold';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [idx]: oIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition cursor-pointer ${cls}`}
                      >
                        {q.mode === 0 ? (
                          <span>{opt.meaningVi}</span>
                        ) : (
                          <span className="flex items-baseline gap-2">
                            <span className="font-hanzi text-lg font-bold">{opt.simplified}</span>
                            {quizSubmitted && <span className="text-xs opacity-80">{opt.pinyin}</span>}
                          </span>
                        )}
                      </button>
                    );
                  })}
                  {/* Instant Explanatory Feedback right after answering */}
                  {answered && (
                    <div
                      className={`rounded-xl px-3.5 py-2.5 text-xs space-y-1 border ${
                        userRight
                          ? 'bg-[var(--accent-jade-soft)]/55 border-[var(--accent-jade)]/25'
                          : 'bg-[var(--accent-primary-soft)]/55 border-[var(--accent-primary)]/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-bold flex items-center gap-1.5 text-[var(--text-primary)]">
                          {userRight ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-jade)]" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                          )}
                          <span className="font-hanzi text-base">{q.target.simplified}</span>
                          <span>({q.target.pinyin})</span>
                          <span className="text-[var(--text-muted)]">· Hán-Việt: {q.target.hanViet}</span>
                        </span>
                        <span className="font-bold text-[var(--text-primary)]">{q.target.meaningVi}</span>
                      </div>
                      {q.target.example && (
                        <div className="text-[var(--text-secondary)]">
                          Ví dụ: <span className="font-hanzi-sans font-medium text-[var(--text-primary)]">{q.target.example.zh}</span> — {q.target.example.vi}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!quizSubmitted ? (
              <button
                type="button"
                disabled={Object.keys(quizAnswers).length < unitQuiz.length}
                onClick={handleSubmitUnitQuiz}
                className="rounded-2xl bg-[var(--accent-primary)] disabled:opacity-40 text-white px-6 py-3 text-sm font-bold shadow-sm cursor-pointer"
              >
                Nộp bài kiểm tra ({Object.keys(quizAnswers).length}/{unitQuiz.length})
              </button>
            ) : (
              <>
                <div className="text-sm font-extrabold text-[var(--text-primary)]">
                  Kết quả:{' '}
                  <span className="text-[var(--accent-jade)]">
                    {unitQuiz.filter((q, i) => quizAnswers[i] === q.correctIndex).length}/{unitQuiz.length} câu đúng
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuizSeed((s) => s + 1);
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-primary)] px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  Làm lại
                  Làm lại (Đổi đề mới)
                </button>
                {wrongInCurrentQuiz.length > 0 && (
                  <Link
                    to="/review?scope=mistakes"
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] px-4 py-2 text-xs font-extrabold"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Ôn ngay {wrongInCurrentQuiz.length} từ vừa sai</span>
                  </Link>
                )}
                {unitId < levelUnits.length && (
                  <Link
                    to={`/unit/${level}/${unitId + 1}`}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[var(--accent-primary)] text-white px-4 py-2 text-xs font-bold"
                  >
                    <span>Sang Chặng {unitId + 1}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      )}

      <VocabQuickModal vocab={selectedVocab} onClose={() => setSelectedVocab(null)} />
    </div>
  );
}
