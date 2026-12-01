import { useState } from 'react';
import { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck, Check, PenTool, Plus, X } from 'lucide-react';
import type { VocabEntry } from '../types/curriculum';
import { useLearning } from '../store/LearningProvider';
import { speakChinese } from '../lib/speech';
import { AudioButton } from './AudioButton';
import { TonePinyin } from './TonePinyin';
import { HanziPad } from './HanziPad';

interface VocabQuickModalProps {
  vocab: VocabEntry | null;
  onClose: () => void;
}

export function VocabQuickModal({ vocab, onClose }: VocabQuickModalProps) {
  const { progress, enrollVocabToSrs, toggleBookmark, markHanziMastered, pushToast } = useLearning();
  const [writingChar, setWritingChar] = useState<string | null>(null);

  useEffect(() => {
    setWritingChar(null);
  }, [vocab?.id]);

  useEffect(() => {
    if (!vocab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (
        e.key.toLowerCase() === 'r' &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        speakChinese(vocab.simplified, {
          rate: progress.settings.speechRate,
          voiceUri: progress.settings.preferredVoiceUri,
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [vocab, onClose, progress.settings.speechRate, progress.settings.preferredVoiceUri]);

  if (!vocab) return null;

  const isInSrs = Boolean(progress.srsCards[vocab.id]);
  const isBookmarked = progress.bookmarks.includes(vocab.id);
  const chars = Array.from(vocab.simplified.match(/[\u4e00-\u9fff]/g) ?? []);
  const lvLabel = `HSK ${vocab.level ?? '3'}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-up"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết từ vựng ${vocab.simplified}`}
    >
      <div
        className="w-full max-w-lg rounded-3xl card-surface p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
              <span className="rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] px-2.5 py-0.5">
                {lvLabel} · #{vocab.syllabusNo}
              </span>
              <span>Chặng {vocab.unitId}</span>
              <span>· {vocab.pos}</span>
            </div>
            <div className="mt-2 flex items-baseline gap-3 flex-wrap">
              <h3 className="font-hanzi text-4xl font-bold text-[var(--text-primary)]">
                {vocab.simplified}
              </h3>
              {vocab.traditional !== vocab.simplified && (
                <span className="font-hanzi text-lg text-[var(--text-muted)]">
                  (Phồn: {vocab.traditional})
                </span>
              )}
            </div>
            <div className="mt-1 flex items-center gap-2.5 flex-wrap">
              <TonePinyin pinyin={vocab.pinyin} numericPinyin={vocab.numericPinyin} forceShow className="text-base" />
              <span className="text-xs px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                Hán-Việt: <strong>{vocab.hanViet}</strong>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            title="Đóng (Esc)"
            className="p-2 rounded-xl bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 rounded-2xl bg-[var(--bg-subtle)] p-4">
          <div className="text-base font-bold text-[var(--text-primary)]">{vocab.meaningVi}</div>
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-[var(--text-secondary)]">
            <span>
              Bộ thủ: <strong className="font-hanzi text-sm text-[var(--accent-primary)]">{vocab.radical}</strong>
            </span>
            {vocab.classifiers && vocab.classifiers.length > 0 && (
              <span>
                Lượng từ: <strong className="font-hanzi text-sm">{vocab.classifiers.join(' / ')}</strong>
              </span>
            )}
          </div>
          {vocab.usageNote && (
            <p className="mt-2.5 text-xs text-[var(--accent-jade)] bg-[var(--accent-jade-soft)] rounded-xl px-3 py-2">
              💡 {vocab.usageNote}
            </p>
          )}
        </div>

        {vocab.example && (
          <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] p-4">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Ví dụ ngữ cảnh
              </span>
              <div className="flex items-center gap-1.5">
                <AudioButton text={vocab.example.zh} size="sm" label="Nghe câu" />
                <AudioButton text={vocab.example.zh} slow size="sm" variant="pill" />
              </div>
            </div>
            <p className="font-hanzi-sans text-lg font-medium text-[var(--text-primary)]">
              {vocab.example.zh}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{vocab.example.pinyin}</p>
            <p className="mt-1 text-sm text-[var(--text-primary)]">{vocab.example.vi}</p>
          </div>
        )}

        {writingChar && (
          <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] p-4 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                Tập viết chữ <strong className="font-hanzi text-base text-[var(--accent-primary)]">{writingChar}</strong>
              </span>
              <button
                type="button"
                onClick={() => setWritingChar(null)}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Thu gọn
              </button>
            </div>
            <HanziPad
              char={writingChar}
              size={220}
              onComplete={() => {
                markHanziMastered(writingChar);
                pushToast(`Đã hoàn thành tập viết chữ ${writingChar}!`, '+18 XP', 'success');
              }}
            />
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <AudioButton text={vocab.simplified} variant="primary" label="Nghe từ" />
          <AudioButton text={vocab.simplified} slow variant="pill" label="Chậm" />

          <button
            type="button"
            onClick={() => {
              const added = enrollVocabToSrs([vocab.id]);
              if (added > 0) pushToast(`Đã thêm "${vocab.simplified}" vào sổ ôn SRS!`, undefined, 'success');
            }}
            disabled={isInSrs}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              isInSrs
                ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] cursor-default'
                : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-jade)] hover:text-white'
            }`}
          >
            {isInSrs ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{isInSrs ? 'Đã có trong SRS' : 'Thêm vào SRS'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleBookmark(vocab.id)}
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold transition cursor-pointer ${
              isBookmarked
                ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
            <span>{isBookmarked ? 'Đã đánh dấu' : 'Từ khó'}</span>
          </button>

          {chars.length > 0 && (
            <div className="flex items-center gap-1 ml-auto flex-wrap">
              {chars.slice(0, 4).map((c, i) => (
                <button
                  key={`${c}-${i}`}
                  type="button"
                  onClick={() => setWritingChar(writingChar === c ? null : c)}
                  className={`inline-flex items-center gap-1 h-9 px-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    writingChar === c
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-primary-soft)]'
                  }`}
                  title={`Tập viết chữ ${c}`}
                >
                  <PenTool className="w-3 h-3" />
                  <span className="font-hanzi text-sm">{c}</span>
                  <span className="font-hanzi">{c}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
