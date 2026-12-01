import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Gamepad2,
  Headphones,
  Mic,
  MicOff,
  PenLine,
  Puzzle,
  RefreshCw,
  Shuffle,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { isVocabLevel, VOCAB_HSK_LEVELS } from '../data/levels';
import { getUnitsForLevel } from '../data/unitCatalog';
import { ALL_DIALOGUES, ALL_MOCK_EXAMS } from '../data/curriculumRegistry';
import type { VocabEntry, VocabHskLevel } from '../types/curriculum';
import type { WritingReorderQuestion } from '../types/exam';
import { useLearning } from '../store/LearningProvider';
import { useLevelVocab } from '../lib/curriculumLoader';
import { AudioButton } from '../components/AudioButton';
import { TonePinyin } from '../components/TonePinyin';
import {
  isSpeechRecognitionSupported,
  listenChineseOnce,
  playFeedbackChime,
  scorePronunciationMatch,
  speakChinese,
} from '../lib/speech';
import { normalizeChineseAnswer } from '../lib/examScorer';

type GameMode = 'match' | 'audio' | 'reorder' | 'cloze' | 'shadowing';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function PracticePage() {
  const { progress, recordPracticeGame, pushToast } = useLearning();
  const { progress, recordPracticeGame, recordVocabMistake, pushToast } = useLearning();
  const initialLevel: VocabHskLevel = isVocabLevel(progress.activeLevel)
    ? progress.activeLevel
    : '1';

  const [gameMode, setGameMode] = useState<GameMode>('match');
  const [practiceLevel, setPracticeLevel] = useState<VocabHskLevel>(initialLevel);
  const [unitScope, setUnitScope] = useState<number | 'all'>('all');

  const { vocab: levelVocab, loading } = useLevelVocab(practiceLevel);
  const levelUnits = useMemo(() => getUnitsForLevel(practiceLevel), [practiceLevel]);

  const vocabPool = useMemo(() => {
    if (unitScope === 'all') return levelVocab;
    const byUnit = levelVocab.filter((v) => v.unitId === unitScope);
    return byUnit.length >= 6 ? byUnit : levelVocab;
  }, [levelVocab, unitScope]);

  // ---------------- 1. MATCH PAIRS ----------------
  interface MatchTile {
    key: string;
    vocabId: string;
    side: 'zh' | 'vi';
    text: string;
    sub?: string;
  }

  const [matchTiles, setMatchTiles] = useState<MatchTile[]>([]);
  const [selectedTile, setSelectedTile] = useState<MatchTile | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const [matchCombo, setMatchCombo] = useState(0);
  const [matchElapsed, setMatchElapsed] = useState(0);
  const [matchDone, setMatchDone] = useState(false);

  const initMatchGame = () => {
    if (vocabPool.length < 6) return;
    const chosen = shuffleArray(vocabPool).slice(0, 6);
    const tiles: MatchTile[] = shuffleArray([
      ...chosen.map((v) => ({
        key: `zh-${v.id}`,
        vocabId: v.id,
        side: 'zh' as const,
        text: v.simplified,
        sub: v.pinyin,
      })),
      ...chosen.map((v) => ({
        key: `vi-${v.id}`,
        vocabId: v.id,
        side: 'vi' as const,
        text: v.meaningVi,
      })),
    ]);
    setMatchTiles(tiles);
    setSelectedTile(null);
    setMatchedIds([]);
    setWrongPair([]);
    setMatchCombo(0);
    setMatchElapsed(0);
    setMatchDone(false);
  };

  useEffect(() => {
    if (gameMode === 'match' && vocabPool.length >= 6) initMatchGame();
  }, [gameMode, vocabPool]);

  useEffect(() => {
    if (gameMode !== 'match' || matchDone || matchTiles.length === 0) return;
    const t = window.setInterval(() => setMatchElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [gameMode, matchDone, matchTiles.length]);

  const handleTileClick = (tile: MatchTile) => {
    if (matchedIds.includes(tile.vocabId) || wrongPair.length > 0) return;
    if (tile.side === 'zh') {
      speakChinese(tile.text, {
        rate: progress.settings.speechRate,
        voiceUri: progress.settings.preferredVoiceUri,
      });
    }
    if (!selectedTile) {
      setSelectedTile(tile);
      return;
    }
    if (selectedTile.key === tile.key) {
      setSelectedTile(null);
      return;
    }
    if (selectedTile.vocabId === tile.vocabId && selectedTile.side !== tile.side) {
      const nextMatched = [...matchedIds, tile.vocabId];
      setMatchedIds(nextMatched);
      setMatchCombo((c) => c + 1);
      setSelectedTile(null);
      playFeedbackChime('success', progress.settings.soundEffects);
      if (nextMatched.length === matchTiles.length / 2) {
        setMatchDone(true);
        const xp = Math.max(20, 40 - Math.floor(matchElapsed / 5));
        recordPracticeGame(xp, matchElapsed);
        pushToast(`Hoàn thành Ghép cặp trong ${matchElapsed} giây!`, `+${xp} XP`, 'gold');
      }
    } else {
      setWrongPair([selectedTile.key, tile.key]);
      setMatchCombo(0);
      recordVocabMistake([selectedTile.vocabId, tile.vocabId]);
      playFeedbackChime('wrong', progress.settings.soundEffects);
      window.setTimeout(() => {
        setWrongPair([]);
        setSelectedTile(null);
      }, 480);
    }
  };

  // ---------------- 2. AUDIO BLITZ ----------------
  interface BlitzRound {
    target: VocabEntry;
    options: VocabEntry[];
  }
  const [blitzRounds, setBlitzRounds] = useState<BlitzRound[]>([]);
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzCombo, setBlitzCombo] = useState(0);
  const [blitzPicked, setBlitzPicked] = useState<string | null>(null);

  const initAudioBlitz = () => {
    if (vocabPool.length < 4) return;
    const picked = shuffleArray(vocabPool).slice(0, 10);
    const rounds = picked.map((target) => {
      const distractors = shuffleArray(levelVocab.filter((v) => v.id !== target.id)).slice(0, 3);
      return {
        target,
        options: shuffleArray([target, ...distractors]),
      };
    });
    setBlitzRounds(rounds);
    setBlitzIdx(0);
    setBlitzScore(0);
    setBlitzCombo(0);
    setBlitzPicked(null);
  };

  useEffect(() => {
    if (gameMode === 'audio' && vocabPool.length >= 4) initAudioBlitz();
  }, [gameMode, vocabPool]);

  const currentBlitz = blitzRounds[blitzIdx];

  useEffect(() => {
    if (gameMode === 'audio' && currentBlitz && !blitzPicked) {
      speakChinese(currentBlitz.target.simplified, {
        rate: progress.settings.speechRate,
        voiceUri: progress.settings.preferredVoiceUri,
      });
    }
  }, [gameMode, currentBlitz, blitzPicked, progress.settings.speechRate, progress.settings.preferredVoiceUri]);

  const handleBlitzPick = (id: string) => {
    if (!currentBlitz || blitzPicked) return;
    setBlitzPicked(id);
    const ok = id === currentBlitz.target.id;
    if (ok) {
      setBlitzScore((s) => s + 1);
      setBlitzCombo((c) => c + 1);
      playFeedbackChime('success', progress.settings.soundEffects);
    } else {
      setBlitzCombo(0);
      recordVocabMistake([currentBlitz.target.id]);
      playFeedbackChime('wrong', progress.settings.soundEffects);
    }
  };

  const nextBlitz = () => {
    if (blitzIdx + 1 >= blitzRounds.length) {
      const xp = 15 + blitzScore * 3;
      recordPracticeGame(xp);
      pushToast(`Xong Nghe phản xạ: ${blitzScore}/${blitzRounds.length} câu đúng!`, `+${xp} XP`, 'gold');
    }
    setBlitzPicked(null);
    setBlitzIdx((i) => i + 1);
  };

  // ---------------- 3. SENTENCE BUILDER ----------------
  const levelReorderBank = useMemo(() => {
    const exact = ALL_MOCK_EXAMS.filter((e) => (e.level ?? '3') === practiceLevel).flatMap((ex) =>
      ex.questions.filter((q): q is WritingReorderQuestion => q.kind === 'writing_reorder')
    );
    if (exact.length >= 3) return exact;
    return ALL_MOCK_EXAMS.flatMap((ex) =>
      ex.questions.filter((q): q is WritingReorderQuestion => q.kind === 'writing_reorder')
    );
  }, [practiceLevel]);

  const [reorderList, setReorderList] = useState<WritingReorderQuestion[]>([]);
  const [reorderIdx, setReorderIdx] = useState(0);
  const [chosenTokenIndices, setChosenTokenIndices] = useState<number[]>([]);
  const [reorderResult, setReorderResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [reorderScore, setReorderScore] = useState(0);

  const initReorder = () => {
    setReorderList(shuffleArray(levelReorderBank).slice(0, Math.min(6, levelReorderBank.length)));
    setReorderIdx(0);
    setChosenTokenIndices([]);
    setReorderResult('idle');
    setReorderScore(0);
  };

  useEffect(() => {
    if (gameMode === 'reorder') initReorder();
  }, [gameMode, levelReorderBank]);

  const activeReorder = reorderList[reorderIdx];

  const checkReorder = () => {
    if (!activeReorder) return;
    const built = chosenTokenIndices.map((i) => activeReorder.tokens[i]).join('');
    const valid = [activeReorder.correctSentence, ...(activeReorder.acceptedVariants ?? [])].map(
      normalizeChineseAnswer
    );
    const ok = valid.includes(normalizeChineseAnswer(built));
    setReorderResult(ok ? 'correct' : 'wrong');
    if (ok) {
      setReorderScore((s) => s + 1);
      playFeedbackChime('success', progress.settings.soundEffects);
    } else {
      if (activeReorder.relatedVocabIds?.length) {
        recordVocabMistake(activeReorder.relatedVocabIds);
      }
      playFeedbackChime('wrong', progress.settings.soundEffects);
    }
  };

  const nextReorder = () => {
    if (reorderIdx + 1 >= reorderList.length) {
      const xp = 15 + reorderScore * 5;
      recordPracticeGame(xp);
      pushToast(`Hoàn thành Xếp câu: ${reorderScore}/${reorderList.length} câu đúng!`, `+${xp} XP`, 'gold');
    }
    setChosenTokenIndices([]);
    setReorderResult('idle');
    setReorderIdx((i) => i + 1);
  };

  // ---------------- 4. HANZI CLOZE / PINYIN-TO-HANZI ----------------
  const [clozeList, setClozeList] = useState<Array<{ target: VocabEntry; options: VocabEntry[] }>>([]);
  const [clozeIdx, setClozeIdx] = useState(0);
  const [clozePicked, setClozePicked] = useState<string | null>(null);
  const [clozeScore, setClozeScore] = useState(0);

  const initCloze = () => {
    if (vocabPool.length < 4) return;
    const withEx = vocabPool.filter((v) => v.example && v.example.zh.includes(v.simplified));
    const chosen = shuffleArray(withEx.length >= 6 ? withEx : vocabPool).slice(0, 8);
    setClozeList(
      chosen.map((target) => {
        const sameLen = levelVocab.filter(
          (v) => v.id !== target.id && v.simplified.length === target.simplified.length
        );
        const distractors = shuffleArray(
          sameLen.length >= 3 ? sameLen : levelVocab.filter((v) => v.id !== target.id)
        ).slice(0, 3);
        return { target, options: shuffleArray([target, ...distractors]) };
      })
    );
    setClozeIdx(0);
    setClozePicked(null);
    setClozeScore(0);
  };

  useEffect(() => {
    if (gameMode === 'cloze' && vocabPool.length >= 4) initCloze();
  }, [gameMode, vocabPool]);

  const activeCloze = clozeList[clozeIdx];

  const handleClozePick = (id: string) => {
    if (!activeCloze || clozePicked) return;
    setClozePicked(id);
    const ok = id === activeCloze.target.id;
    if (ok) {
      setClozeScore((s) => s + 1);
      playFeedbackChime('success', progress.settings.soundEffects);
    } else {
      recordVocabMistake([activeCloze.target.id]);
      playFeedbackChime('wrong', progress.settings.soundEffects);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (gameMode === 'audio' && currentBlitz && blitzIdx < blitzRounds.length) {
        if (!blitzPicked && ['1', '2', '3', '4'].includes(e.key)) {
          const opt = currentBlitz.options[Number(e.key) - 1];
          if (opt) handleBlitzPick(opt.id);
        } else if (blitzPicked && e.key === 'Enter') {
          e.preventDefault();
          nextBlitz();
        } else if (e.key.toLowerCase() === 'r') {
          speakChinese(currentBlitz.target.simplified, {
            rate: progress.settings.speechRate,
            voiceUri: progress.settings.preferredVoiceUri,
          });
        }
      } else if (gameMode === 'cloze' && activeCloze && clozeIdx < clozeList.length) {
        if (!clozePicked && ['1', '2', '3', '4'].includes(e.key)) {
          const opt = activeCloze.options[Number(e.key) - 1];
          if (opt) handleClozePick(opt.id);
        } else if (clozePicked && e.key === 'Enter') {
          e.preventDefault();
          nextCloze();
        } else if (e.key.toLowerCase() === 'r') {
          speakChinese(activeCloze.target.example?.zh ?? activeCloze.target.simplified, {
            rate: progress.settings.speechRate,
            voiceUri: progress.settings.preferredVoiceUri,
          });
        }
      } else if (gameMode === 'reorder' && activeReorder && reorderIdx < reorderList.length) {
        if (reorderResult !== 'idle' && e.key === 'Enter') {
          e.preventDefault();
          nextReorder();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    gameMode,
    currentBlitz,
    blitzIdx,
    blitzRounds.length,
    blitzPicked,
    activeCloze,
    clozeIdx,
    clozeList.length,
    clozePicked,
    activeReorder,
    reorderIdx,
    reorderList.length,
    reorderResult,
    progress.settings.speechRate,
    progress.settings.preferredVoiceUri,
  ]);

  const nextCloze = () => {
    if (clozeIdx + 1 >= clozeList.length) {
      const xp = 15 + clozeScore * 4;
      recordPracticeGame(xp);
      pushToast(`Hoàn thành Điền chữ Hán: ${clozeScore}/${clozeList.length} câu đúng!`, `+${xp} XP`, 'gold');
    }
    setClozePicked(null);
    setClozeIdx((i) => i + 1);
  };

  // ---------------- 5. SHADOWING (HSKK BOOSTER) ----------------
  const shadowingSentences = useMemo(() => {
    const levelDlgs = ALL_DIALOGUES.filter((d) => (d.level ?? '3') === practiceLevel);
    const src = levelDlgs.length > 0 ? levelDlgs : ALL_DIALOGUES;
    return src.flatMap((d) => d.lines.slice(0, 3));
  }, [practiceLevel]);

  const [shadowIdx, setShadowIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [speechErr, setSpeechErr] = useState('');
  const [matchPct, setMatchPct] = useState<number | null>(null);
  const stopListenRef = useRef<(() => void) | null>(null);
  const recSupported = isSpeechRecognitionSupported();

  const currentShadow = shadowingSentences[shadowIdx % shadowingSentences.length];

  const toggleMic = () => {
    if (listening) {
      stopListenRef.current?.();
      setListening(false);
      return;
    }
    setSpokenText('');
    setSpeechErr('');
    setMatchPct(null);
    setListening(true);
    stopListenRef.current = listenChineseOnce({
      onResult: (transcript) => {
        setSpokenText(transcript);
        const pct = scorePronunciationMatch(currentShadow.zh, transcript);
        setMatchPct(pct);
        if (pct >= 70) {
          recordPracticeGame(20);
          playFeedbackChime('success', progress.settings.soundEffects);
          pushToast(`Phát âm rất tốt (${pct}% khớp)!`, '+20 XP', 'success');
        }
      },
      onError: (msg) => setSpeechErr(msg),
      onEnd: () => setListening(false),
    });
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header & Level + Mode Picker */}
      <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[var(--text-primary)] flex items-center gap-2.5">
              <Gamepad2 className="w-6 h-6 text-[var(--accent-primary)]" />
              <span>Khu Luyện Tập & Mini-Game (HSK 1 → 9)</span>
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Chọn đúng bậc HSK bạn muốn luyện phản xạ từ vựng, nghe, sắp xếp câu và nói HSKK mỗi ngày.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
            <select
              value={practiceLevel}
              onChange={(e) => {
                setPracticeLevel(e.target.value as VocabHskLevel);
                setUnitScope('all');
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-[var(--accent-primary-soft)] border border-[var(--accent-primary)]/30 text-[var(--accent-primary)]"
            >
              {VOCAB_HSK_LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  Bậc HSK {lv}
                </option>
              ))}
            </select>

            <select
              value={unitScope}
              onChange={(e) => setUnitScope(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
            >
              <option value="all">Toàn bộ HSK {practiceLevel}</option>
              {levelUnits.map((u) => (
                <option key={u.id} value={u.id}>
                  Chặng {u.id}: {u.titleVi}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {(
            [
              { key: 'match', label: 'Ghép cặp tốc độ', icon: Puzzle },
              { key: 'audio', label: 'Nghe phản xạ', icon: Headphones },
              { key: 'reorder', label: 'Xếp câu ngữ pháp', icon: Shuffle },
              { key: 'cloze', label: 'Điền chữ Hán', icon: PenLine },
              { key: 'shadowing', label: 'Luyện nói HSKK', icon: Mic },
            ] as const
          ).map((m) => {
            const Icon = m.icon;
            const active = gameMode === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setGameMode(m.key)}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {loading && gameMode !== 'reorder' && gameMode !== 'shadowing' && (
        <div className="rounded-3xl card-surface p-12 text-center text-sm text-[var(--text-muted)]">
          Đang tải bộ từ HSK {practiceLevel}...
        </div>
      )}

      {/* 1. MATCH PAIRS */}
      {!loading && gameMode === 'match' && (
        <div className="rounded-3xl card-surface p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                <Timer className="w-4 h-4 text-[var(--accent-primary)]" /> {matchElapsed}s
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                <Sparkles className="w-4 h-4" /> Combo x{matchCombo}
              </span>
              {progress.bestMatchSeconds != null && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]">
                  <Trophy className="w-4 h-4" /> Kỷ lục: {progress.bestMatchSeconds}s
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={initMatchGame}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-subtle)] text-xs font-bold text-[var(--text-primary)] hover:bg-[var(--accent-primary-soft)] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Bàn mới
            </button>
          </div>

          {matchDone ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-14 h-14 text-[var(--accent-jade)] mx-auto" />
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
                Tuyệt vời! Hoàn thành trong {matchElapsed} giây!
              </h2>
              <button
                type="button"
                onClick={initMatchGame}
                className="rounded-2xl bg-[var(--accent-primary)] text-white px-6 py-3 text-sm font-bold cursor-pointer"
              >
                Chơi ván tiếp theo
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {matchTiles.map((tile) => {
                const isMatched = matchedIds.includes(tile.vocabId);
                const isSelected = selectedTile?.key === tile.key;
                const isWrong = wrongPair.includes(tile.key);
                return (
                  <button
                    key={tile.key}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleTileClick(tile)}
                    className={`min-h-[96px] p-3.5 rounded-2xl border-2 flex flex-col items-center justify-center text-center transition cursor-pointer ${
                      isMatched
                        ? 'opacity-25 scale-95 border-[var(--accent-jade)] bg-[var(--accent-jade-soft)] cursor-default'
                        : isWrong
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                          : isSelected
                            ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] scale-[1.02] shadow-sm'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className={
                        tile.side === 'zh'
                          ? 'font-hanzi text-2xl font-bold text-[var(--text-primary)]'
                          : 'text-xs sm:text-sm font-bold text-[var(--text-primary)] line-clamp-3'
                      }
                    >
                      {tile.text}
                    </span>
                    {tile.sub && progress.settings.showPinyin && (
                      <span className="mt-1 text-[11px] font-medium text-[var(--text-muted)]">
                        {tile.sub}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 2. AUDIO BLITZ */}
      {!loading && gameMode === 'audio' && (
        <div className="max-w-2xl mx-auto rounded-3xl card-surface p-6 sm:p-8 space-y-6">
          {blitzIdx >= blitzRounds.length ? (
            <div className="py-6 text-center space-y-4">
              <Trophy className="w-14 h-14 text-[var(--accent-gold)] mx-auto" />
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
                Hoàn thành Nghe phản xạ: {blitzScore}/{blitzRounds.length} câu đúng!
              </h2>
              <button
                type="button"
                onClick={initAudioBlitz}
                className="rounded-2xl bg-[var(--accent-primary)] text-white px-6 py-3 text-sm font-bold cursor-pointer"
              >
                Luyện vòng nghe mới
              </button>
            </div>
          ) : (
            currentBlitz && (
              <>
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
                  <span>Câu {blitzIdx + 1} / {blitzRounds.length} · HSK {practiceLevel}</span>
                  <span className="text-[var(--accent-gold)]">Combo x{blitzCombo} · Đúng {blitzScore}</span>
                </div>

                <div className="text-center space-y-3 py-4">
                  <button
                    type="button"
                    onClick={() =>
                      speakChinese(currentBlitz.target.simplified, {
                        rate: progress.settings.speechRate,
                        voiceUri: progress.settings.preferredVoiceUri,
                      })
                    }
                    className="w-24 h-24 rounded-full bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] mx-auto flex items-center justify-center shadow-md transition cursor-pointer"
                  >
                    <Volume2 className="w-10 h-10" />
                  </button>
                  <div className="flex justify-center gap-2">
                    <AudioButton text={currentBlitz.target.simplified} slow variant="pill" label="Nghe chậm" />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Nghe âm thanh tiếng Trung rồi chọn đúng từ tương ứng bên dưới
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentBlitz.options.map((opt) => {
                    const isRight = opt.id === currentBlitz.target.id;
                    const isPicked = blitzPicked === opt.id;
                    let cls =
                      'border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]';
                    if (blitzPicked) {
                      if (isRight) cls = 'border-[var(--accent-jade)] bg-[var(--accent-jade-soft)]';
                      else if (isPicked) cls = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(blitzPicked)}
                        onClick={() => handleBlitzPick(opt.id)}
                        className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer ${cls}`}
                      >
                        <div className="font-hanzi text-2xl font-bold text-[var(--text-primary)]">
                          {opt.simplified}
                        </div>
                        <div className="text-xs font-semibold text-[var(--text-secondary)] mt-1 line-clamp-2">
                          {opt.meaningVi}
                        </div>
                        {blitzPicked && (
                          <div className="mt-1">
                            <TonePinyin pinyin={opt.pinyin} numericPinyin={opt.numericPinyin} forceShow className="text-xs" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {blitzPicked && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={nextBlitz}
                      className="rounded-2xl bg-[var(--accent-primary)] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
                    >
                      {blitzIdx + 1 >= blitzRounds.length ? 'Xem tổng kết' : 'Câu tiếp theo →'}
                    </button>
                  </div>
                )}
              </>
            )
          )}
        </div>
      )}

      {/* 3. SENTENCE BUILDER */}
      {gameMode === 'reorder' && (
        <div className="max-w-2xl mx-auto rounded-3xl card-surface p-6 sm:p-8 space-y-5">
          {reorderIdx >= reorderList.length ? (
            <div className="py-6 text-center space-y-4">
              <Trophy className="w-14 h-14 text-[var(--accent-gold)] mx-auto" />
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
                Hoàn thành Xếp câu: {reorderScore}/{reorderList.length} câu chuẩn ngữ pháp!
              </h2>
              <button
                type="button"
                onClick={initReorder}
                className="rounded-2xl bg-[var(--accent-primary)] text-white px-6 py-3 text-sm font-bold cursor-pointer"
              >
                Luyện bộ câu mới
              </button>
            </div>
          ) : (
            activeReorder && (
              <>
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
                  <span>Câu {reorderIdx + 1} / {reorderList.length} · Luyện Viết Phần 1 HSK {practiceLevel}</span>
                  <span className="text-[var(--accent-jade)]">Đúng {reorderScore}</span>
                </div>

                <div className="text-sm font-bold text-[var(--text-secondary)]">
                  {activeReorder.promptVi}
                </div>

                <div className="min-h-[76px] rounded-2xl border-2 border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/60 p-3 flex flex-wrap gap-2 items-center">
                  {chosenTokenIndices.length === 0 && (
                    <span className="text-xs text-[var(--text-muted)] px-2">
                      Bấm lần lượt các mảnh từ bên dưới để ghép thành câu đúng...
                    </span>
                  )}
                  {chosenTokenIndices.map((tIdx, pos) => (
                    <button
                      key={`${tIdx}-${pos}`}
                      type="button"
                      disabled={reorderResult !== 'idle'}
                      onClick={() =>
                        setChosenTokenIndices((prev) => prev.filter((_, i) => i !== pos))
                      }
                      className="px-3.5 py-2 rounded-xl bg-[var(--accent-primary)] text-white font-hanzi-sans text-base font-bold shadow-xs cursor-pointer"
                    >
                      {activeReorder.tokens[tIdx]}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeReorder.tokens.map((tok, idx) => {
                    const used = chosenTokenIndices.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={used || reorderResult !== 'idle'}
                        onClick={() => setChosenTokenIndices((prev) => [...prev, idx])}
                        className={`px-4 py-2.5 rounded-xl border font-hanzi-sans text-base font-semibold transition cursor-pointer ${
                          used
                            ? 'opacity-30 border-transparent bg-[var(--bg-subtle)] cursor-default'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] text-[var(--text-primary)]'
                        }`}
                      >
                        {tok}
                      </button>
                    );
                  })}
                </div>

                {reorderResult !== 'idle' && (
                  <div
                    className={`rounded-2xl p-4 space-y-1.5 text-sm ${
                      reorderResult === 'correct'
                        ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]'
                        : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    }`}
                  >
                    <div className="font-extrabold flex items-center gap-2">
                      {reorderResult === 'correct' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                      <span>{reorderResult === 'correct' ? 'Chính xác tuyệt đối!' : 'Chưa đúng trật tự câu'}</span>
                    </div>
                    <div className="font-hanzi-sans text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <span>{activeReorder.correctSentence}</span>
                      <AudioButton text={activeReorder.correctSentence} size="sm" />
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">{activeReorder.pinyin}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{activeReorder.explanationVi}</div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setChosenTokenIndices([])}
                    disabled={reorderResult !== 'idle' || chosenTokenIndices.length === 0}
                    className="text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
                  >
                    Xóa chọn lại
                  </button>

                  {reorderResult === 'idle' ? (
                    <button
                      type="button"
                      disabled={chosenTokenIndices.length < activeReorder.tokens.length}
                      onClick={checkReorder}
                      className="rounded-2xl bg-[var(--accent-primary)] disabled:opacity-40 text-white px-6 py-2.5 text-sm font-bold cursor-pointer"
                    >
                      Kiểm tra câu
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={nextReorder}
                      className="rounded-2xl bg-[var(--accent-jade)] text-white px-6 py-2.5 text-sm font-bold cursor-pointer"
                    >
                      {reorderIdx + 1 >= reorderList.length ? 'Xem tổng kết' : 'Câu tiếp theo →'}
                    </button>
                  )}
                </div>
              </>
            )
          )}
        </div>
      )}

      {/* 4. HANZI CLOZE */}
      {!loading && gameMode === 'cloze' && (
        <div className="max-w-2xl mx-auto rounded-3xl card-surface p-6 sm:p-8 space-y-5">
          {clozeIdx >= clozeList.length ? (
            <div className="py-6 text-center space-y-4">
              <Trophy className="w-14 h-14 text-[var(--accent-gold)] mx-auto" />
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
                Hoàn thành Điền chữ Hán: {clozeScore}/{clozeList.length} câu đúng!
              </h2>
              <button
                type="button"
                onClick={initCloze}
                className="rounded-2xl bg-[var(--accent-primary)] text-white px-6 py-3 text-sm font-bold cursor-pointer"
              >
                Luyện bộ câu mới
              </button>
            </div>
          ) : (
            activeCloze && (
              <>
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
                  <span>Câu {clozeIdx + 1} / {clozeList.length} · Luyện Viết Phần 2 HSK {practiceLevel}</span>
                  <span className="text-[var(--accent-jade)]">Đúng {clozeScore}</span>
                </div>

                <div className="rounded-2xl bg-[var(--bg-subtle)] p-5 space-y-2 text-center">
                  {activeCloze.target.example && activeCloze.target.example.zh.includes(activeCloze.target.simplified) ? (
                    <>
                      <div className="font-hanzi-sans text-2xl font-bold text-[var(--text-primary)] leading-relaxed">
                        {activeCloze.target.example.zh.replaceAll(
                          activeCloze.target.simplified,
                          `（ ${activeCloze.target.pinyin} ）`
                        )}
                      </div>
                      <div className="text-sm text-[var(--text-secondary)]">
                        {activeCloze.target.example.vi}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-2xl font-extrabold text-[var(--accent-primary)]">
                        {activeCloze.target.pinyin}
                      </div>
                      <div className="text-base font-bold text-[var(--text-primary)]">
                        {activeCloze.target.meaningVi}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        Hán-Việt: {activeCloze.target.hanViet} · {activeCloze.target.pos}
                      </div>
                    </>
                  )}
                  <div className="text-xs font-semibold text-[var(--accent-primary)]">
                    Chọn đúng chữ Hán tương ứng: “{activeCloze.target.meaningVi}”
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {activeCloze.options.map((opt) => {
                    const isRight = opt.id === activeCloze.target.id;
                    const isPicked = clozePicked === opt.id;
                    let cls =
                      'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]';
                    if (clozePicked) {
                      if (isRight) cls = 'border-[var(--accent-jade)] bg-[var(--accent-jade-soft)]';
                      else if (isPicked) cls = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(clozePicked)}
                        onClick={() => handleClozePick(opt.id)}
                        className={`p-4 rounded-2xl border-2 text-center transition cursor-pointer ${cls}`}
                      >
                        <div className="font-hanzi text-3xl font-bold text-[var(--text-primary)]">
                          {opt.simplified}
                        </div>
                        {clozePicked && (
                          <div className="mt-1 text-xs text-[var(--text-secondary)]">
                            {opt.pinyin} · {opt.meaningVi}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {clozePicked && (
                  <div className="flex items-center justify-between pt-2">
                    <AudioButton
                      text={activeCloze.target.example?.zh ?? activeCloze.target.simplified}
                      label="Nghe phát âm"
                    />
                    <button
                      type="button"
                      onClick={nextCloze}
                      className="rounded-2xl bg-[var(--accent-primary)] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
                    >
                      {clozeIdx + 1 >= clozeList.length ? 'Xem tổng kết' : 'Câu tiếp theo →'}
                    </button>
                  </div>
                )}
              </>
            )
          )}
        </div>
      )}

      {/* 5. SHADOWING / HSKK SPEAKING */}
      {gameMode === 'shadowing' && currentShadow && (
        <div className="max-w-2xl mx-auto rounded-3xl card-surface p-6 sm:p-8 space-y-5 text-center">
          <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent-jade-soft)] text-[var(--accent-jade)]">
            Luyện nói nhại giọng · HSK {practiceLevel} (Bổ trợ HSKK)
          </span>

          <div className="space-y-2 py-3">
            <div className="font-hanzi-sans text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-relaxed">
              {currentShadow.zh}
            </div>
            <TonePinyin pinyin={currentShadow.pinyin} className="text-base justify-center" />
            <div className="text-sm text-[var(--text-secondary)]">{currentShadow.vi}</div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <AudioButton text={currentShadow.zh} size="lg" variant="primary" label="Nghe mẫu (1.0x)" />
            <AudioButton text={currentShadow.zh} slow size="lg" variant="pill" label="Nghe chậm (0.68x)" />
          </div>

          <div className="pt-2">
            {recSupported ? (
              <button
                type="button"
                onClick={toggleMic}
                className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold transition cursor-pointer ${
                  listening
                    ? 'bg-[var(--accent-primary)] text-white animate-pulse-ring'
                    : 'bg-[var(--accent-jade)] text-white hover:opacity-95'
                }`}
              >
                {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                <span>{listening ? 'Đang nghe... (bấm để dừng)' : 'Bấm Micro để đọc lại câu này'}</span>
              </button>
            ) : (
              <div className="rounded-2xl bg-[var(--bg-subtle)] p-4 text-xs text-[var(--text-secondary)]">
                Trình duyệt hiện tại không hỗ trợ nhận diện giọng nói. Hãy dùng chế độ <strong>Nghe chậm & Nhại theo</strong> nhé!
              </div>
            )}
          </div>

          {speechErr && (
            <div className="rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold">
              {speechErr}
            </div>
          )}

          {spokenText && (
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-4 space-y-1.5 text-left">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[var(--text-muted)]">Hệ thống nghe được:</span>
                <span
                  className={
                    (matchPct ?? 0) >= 70 ? 'text-[var(--accent-jade)]' : 'text-[var(--accent-gold)]'
                  }
                >
                  Độ khớp: {matchPct}%
                </span>
              </div>
              <div className="font-hanzi-sans text-lg font-bold text-[var(--text-primary)]">
                {spokenText}
              </div>
            </div>
          )}

          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setShadowIdx((i) => i + 1);
                setSpokenText('');
                setMatchPct(null);
                setSpeechErr('');
              }}
              className="rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-primary-soft)] text-[var(--text-primary)] px-5 py-2.5 text-xs font-bold cursor-pointer"
            >
              Chuyển sang câu khác →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
