import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, PenTool, Search } from 'lucide-react';
import { isVocabLevel, VOCAB_HSK_LEVELS } from '../data/levels';
import type { VocabEntry, VocabHskLevel } from '../types/curriculum';
import { useLearning } from '../store/LearningProvider';
import { loadVocabByIds, useHanziIndex } from '../lib/curriculumLoader';
import {
  getAvailableCachedVocab,
  getCachedVocabByIds,
  loadSearchIndex,
  loadVocabByIds,
  useHanziIndex,
} from '../lib/curriculumLoader';
import { HanziPad } from '../components/HanziPad';
import { AudioButton } from '../components/AudioButton';
import { TonePinyin } from '../components/TonePinyin';

export function HanziStudioPage() {
  const { progress, markHanziMastered, pushToast } = useLearning();
  const { items: hanziIndex, loading } = useHanziIndex();

  const initialLevel: VocabHskLevel | 'all' = isVocabLevel(progress.activeLevel)
    ? progress.activeLevel
    : '1';

  const [levelFilter, setLevelFilter] = useState<VocabHskLevel | 'all' | 'todo'>(initialLevel);
  const [query, setQuery] = useState('');
  const [visibleChars, setVisibleChars] = useState(84);
  const [selectedChar, setSelectedChar] = useState<string>('你');
  const [relatedVocab, setRelatedVocab] = useState<VocabEntry[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim();
    return hanziIndex.filter((item) => {
      if (q) {
        return item.char.includes(q) || item.radical.includes(q);
      }
      if (levelFilter === 'todo' && progress.masteredHanzi.includes(item.char)) return false;
      if (
        levelFilter !== 'all' &&
        levelFilter !== 'todo' &&
        !(item.levels ?? ['3']).includes(levelFilter)
      ) {
        return false;
      }
      return true;
    });
  }, [hanziIndex, levelFilter, query, progress.masteredHanzi]);

  const activeItem =
    filtered.find((h) => h.char === selectedChar) ??
    filtered[0] ??
    hanziIndex.find((h) => h.char === selectedChar) ??
    hanziIndex[0];

  const activeIdx = activeItem ? filtered.findIndex((h) => h.char === activeItem.char) : -1;
  const isMastered = activeItem ? progress.masteredHanzi.includes(activeItem.char) : false;

  useEffect(() => {
    if (!activeItem) {
      setRelatedVocab([]);
      return;
    }
    const targetIds = activeItem.vocabIds.slice(0, 8);
    const syncMap = getCachedVocabByIds(targetIds);
    if (syncMap) {
      setRelatedVocab(targetIds.map((id) => syncMap[id]).filter(Boolean));
      return;
    }
    // Show any already-cached compounds (e.g. static HSK 3) immediately with 0ms delay
    const immediate = getAvailableCachedVocab(targetIds);
    if (immediate.length > 0) {
      setRelatedVocab(immediate);
    }
    let cancelled = false;
    loadVocabByIds(activeItem.vocabIds.slice(0, 8)).then((map) => {
      if (!cancelled) {
        setRelatedVocab(activeItem.vocabIds.map((id) => map[id]).filter(Boolean));
      }
    });
    loadSearchIndex()
      .then((entries) => {
        if (cancelled) return;
        const idSet = new Set(targetIds);
        const map = new Map<string, VocabEntry>();
        for (const e of entries) {
          if (idSet.has(e.id)) map.set(e.id, e as VocabEntry);
        }
        const resolved = targetIds.map((id) => map.get(id)).filter((v): v is VocabEntry => Boolean(v));
        if (resolved.length > 0) {
          setRelatedVocab(resolved);
        } else {
          return loadVocabByIds(targetIds).then((vMap) => {
            if (!cancelled) setRelatedVocab(targetIds.map((id) => vMap[id]).filter(Boolean));
          });
        }
      })
      .catch(() => {
        loadVocabByIds(targetIds).then((vMap) => {
          if (!cancelled) setRelatedVocab(targetIds.map((id) => vMap[id]).filter(Boolean));
        });
      });
    return () => {
      cancelled = true;
    };
  }, [activeItem?.char]);
  }, [activeItem?.char, activeItem?.vocabIds.length]);

  const goStep = (delta: number) => {
    if (filtered.length === 0) return;
    const base = activeIdx >= 0 ? activeIdx : 0;
    const nextIdx = (base + delta + filtered.length) % filtered.length;
    setSelectedChar(filtered[nextIdx].char);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') goStep(-1);
      else if (e.key === 'ArrowRight') goStep(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtered, activeIdx]);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="rounded-3xl card-surface p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--text-primary)] flex items-center gap-2.5">
            <PenTool className="w-6 h-6 text-[var(--accent-primary)]" />
            <span>Phòng Tập Viết Chữ Hán (HSK 1 → HSK 9)</span>
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Luyện chuẩn thứ tự nét trên ô Mễ Tự (米字格) cho toàn bộ hơn 3.000 chữ Hán trong chương trình HSK 3.0.
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--accent-jade-soft)] px-4 py-2.5 text-center shrink-0">
          <div className="text-xs font-semibold text-[var(--accent-jade)]">Đã hoàn thành nét</div>
          <div className="text-xl font-extrabold text-[var(--accent-jade)]">
            {progress.masteredHanzi.length} / {hanziIndex.length || 3088} chữ
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Character Picker */}
        <div className="lg:col-span-5 rounded-3xl card-surface p-4 sm:p-5 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleChars(84);
              }}
              placeholder="Tìm chữ Hán hoặc bộ thủ (vd: 安, 水, 亻)..."
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setLevelFilter('all');
                setVisibleChars(84);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                levelFilter === 'all'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              Tất cả ({hanziIndex.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setLevelFilter('todo');
                setVisibleChars(84);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                levelFilter === 'todo'
                  ? 'bg-[var(--accent-gold)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              Chưa tập
            </button>
            {VOCAB_HSK_LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => {
                  setLevelFilter(lv);
                  setVisibleChars(84);
                }}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  levelFilter === lv
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                HSK {lv}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="py-12 text-center text-xs text-[var(--text-muted)]">
              Đang tải danh mục chữ Hán...
            </div>
          ) : (
            <>
              <div className="grid grid-cols-6 sm:grid-cols-7 gap-2 max-h-[420px] overflow-y-auto pr-1">
                {filtered.slice(0, visibleChars).map((h) => {
                  const active = activeItem?.char === h.char;
                  const done = progress.masteredHanzi.includes(h.char);
                  return (
                    <button
                      key={h.char}
                      type="button"
                      onClick={() => setSelectedChar(h.char)}
                      className={`relative aspect-square rounded-xl font-hanzi text-2xl font-bold flex items-center justify-center border transition cursor-pointer ${
                        active
                          ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)] shadow-sm scale-105'
                          : done
                            ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] border-[var(--accent-jade)]/30'
                            : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-transparent hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {h.char}
                      {done && !active && (
                        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[var(--accent-jade)]" />
                      )}
                    </button>
                  );
                })}
                {filtered.length === 0 && (
                  <div className="col-span-full py-10 text-center text-xs text-[var(--text-muted)]">
                    Không tìm thấy chữ Hán phù hợp.
                  </div>
                )}
              </div>

              {visibleChars < filtered.length && (
                <button
                  type="button"
                  onClick={() => setVisibleChars((n) => n + 84)}
                  className="w-full py-2 rounded-xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-primary-soft)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
                >
                  Hiển thị thêm ({filtered.length - visibleChars} chữ còn lại)
                </button>
              )}
            </>
          )}
        </div>

        {/* Right: Active Writing Canvas & Word Compounds */}
        {activeItem && (
          <div className="lg:col-span-7 rounded-3xl card-surface p-5 sm:p-7 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-hanzi text-4xl font-bold text-[var(--text-primary)]">
                  {activeItem.char}
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                      HSK {activeItem.minLevel ?? '3'}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                      Bộ thủ: <strong className="font-hanzi text-[var(--accent-primary)]">{activeItem.radical}</strong>
                      Bộ thủ: <strong className="font-hanzi text-sm text-[var(--accent-primary)]">{activeItem.radical}</strong>
                    </span>
                    {isMastered && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-jade)]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã thành thạo nét
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    Xuất hiện trong: {(activeItem.levels ?? ['3']).map((l) => `HSK ${l}`).join(' · ')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <AudioButton text={activeItem.char} size="sm" />
                <button
                  type="button"
                  onClick={() => goStep(-1)}
                  className="w-9 h-9 rounded-xl bg-[var(--bg-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Chữ trước"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goStep(1)}
                  className="w-9 h-9 rounded-xl bg-[var(--bg-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Chữ tiếp theo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex justify-center py-2">
              <HanziPad
                char={activeItem.char}
                size={270}
                onComplete={(mistakes) => {
                  markHanziMastered(activeItem.char);
                  pushToast(
                    `Hoàn thành tập viết chữ “${activeItem.char}”!`,
                    mistakes === 0 ? 'Không sai nét nào · +18 XP' : `Sai ${mistakes} nét · +18 XP`,
                    'success'
                  );
                }}
              />
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)]">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                Từ ghép HSK chứa chữ “{activeItem.char}” ({relatedVocab.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {relatedVocab.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-2xl bg-[var(--bg-subtle)] p-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-hanzi text-lg font-bold text-[var(--text-primary)]">
                          {v.simplified}
                        </span>
                        <TonePinyin pinyin={v.pinyin} numericPinyin={v.numericPinyin} className="text-xs" />
                        <span className="text-[10px] font-bold text-[var(--text-muted)]">
                          HSK {v.level ?? '3'}
                        </span>
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] truncate">
                        {v.meaningVi} · <span className="text-[var(--text-muted)]">{v.hanViet}</span>
                      </div>
                    </div>
                    <AudioButton text={v.simplified} size="sm" variant="pill" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
