import { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, BookMarked, Check, PenTool, Plus, Search } from 'lucide-react';
import { getLevelMeta, VOCAB_HSK_LEVELS } from '../data/levels';
import type { SearchIndexEntry, VocabEntry, VocabHskLevel } from '../types/curriculum';
import { useLearning } from '../store/LearningProvider';
import { loadLevelVocab, useSearchIndex } from '../lib/curriculumLoader';
import { normalizePinyin, normalizeVietnamese } from '../lib/pinyin';
import { AudioButton } from '../components/AudioButton';
import { TonePinyin } from '../components/TonePinyin';
import { VocabQuickModal } from '../components/VocabQuickModal';

type StatusFilter = 'all' | 'new' | 'learning' | 'mastered' | 'bookmarked';
type StatusFilter = 'all' | 'new' | 'learning' | 'mastered' | 'bookmarked' | 'mistakes';

export function DictionaryPage() {
  const { progress, enrollVocabToSrs, toggleBookmark, pushToast } = useLearning();
  const { entries: allEntries, loading } = useSearchIndex();

  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<VocabHskLevel | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [visibleCount, setVisibleCount] = useState(40);
  const [selectedVocab, setSelectedVocab] = useState<VocabEntry | null>(null);

  const filtered = useMemo(() => {
    const raw = query.trim();
    const normPy = normalizePinyin(raw);
    const normVi = normalizeVietnamese(raw);

    return allEntries.filter((v) => {
      if (levelFilter !== 'all' && v.level !== levelFilter) return false;

      const card = progress.srsCards[v.id];
      if (statusFilter === 'new' && card) return false;
      if (statusFilter === 'learning' && (!card || card.status === 'mastered')) return false;
      if (statusFilter === 'mastered' && card?.status !== 'mastered') return false;
      if (statusFilter === 'bookmarked' && !progress.bookmarks.includes(v.id)) return false;
      if (statusFilter === 'mistakes' && !progress.mistakeVocabIds.includes(v.id)) return false;

      if (!raw) return true;
      if (v.simplified.includes(raw) || v.traditional.includes(raw) || v.radical.includes(raw)) {
        return true;
      }
      if (normPy && normalizePinyin(v.pinyin).includes(normPy)) return true;
      if (
        normVi &&
        (normalizeVietnamese(v.meaningVi).includes(normVi) ||
          normalizeVietnamese(v.hanViet).includes(normVi))
      ) {
        return true;
      }
      return false;
    });
  }, [allEntries, query, levelFilter, statusFilter, progress.srsCards, progress.bookmarks]);
  }, [allEntries, query, levelFilter, statusFilter, progress.srsCards, progress.bookmarks, progress.mistakeVocabIds]);

  const shown = filtered.slice(0, visibleCount);

  const openDetail = async (entry: SearchIndexEntry) => {
    // Open immediately with search entry, then enrich with full VocabEntry (including example if present)
    setSelectedVocab({ ...entry, officialHeadword: entry.simplified });
    try {
      const levelList = await loadLevelVocab(entry.level);
      const full = levelList.find((item) => item.id === entry.id);
      if (full) setSelectedVocab(full);
    } catch {
      // keep search entry fallback
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-extrabold text-[var(--text-primary)] flex items-center gap-2.5">
              <BookMarked className="w-6 h-6 text-[var(--accent-primary)]" />
              <span>Từ điển Toàn diện 11.000 từ HSK 1 → HSK 9</span>
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Tìm tức thì theo Chữ Hán, Pinyin không dấu (vd: <code>nihao</code>, <code>anquan</code>), âm Hán-Việt hoặc nghĩa tiếng Việt.
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
            {loading
              ? 'Đang tải 11.000 từ...'
              : `Hiển thị ${filtered.length.toLocaleString('vi-VN')} / ${allEntries.length.toLocaleString('vi-VN')} từ`}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(40);
              }}
              placeholder="Gõ Hán tự, Pinyin (vd: anquan), Hán-Việt hoặc nghĩa Việt..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={levelFilter}
              onChange={(e) => {
                setLevelFilter(e.target.value as VocabHskLevel | 'all');
                setVisibleCount(40);
              }}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)]"
            >
              <option value="all">Tất cả 7 bậc (11.000 từ)</option>
              {VOCAB_HSK_LEVELS.map((lv) => {
                const m = getLevelMeta(lv);
                return (
                  <option key={lv} value={lv}>
                    {m.shortLabel} ({m.newWordCount.toLocaleString('vi-VN')} từ)
                  </option>
                );
              })}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as StatusFilter);
                setVisibleCount(40);
              }}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)]"
            >
              <option value="all">Mọi trạng thái</option>
              <option value="new">Chưa đưa vào SRS</option>
              <option value="learning">Đang ôn tập</option>
              <option value="mastered">Đã thuộc vững</option>
              <option value="bookmarked">Từ hay quên ({progress.bookmarks.length})</option>
              <option value="mistakes">Từ hay sai ({progress.mistakeVocabIds.length})</option>
              <option value="bookmarked">Từ đánh dấu ({progress.bookmarks.length})</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-24 rounded-2xl card-surface animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {shown.map((v) => {
            const card = progress.srsCards[v.id];
            const bookmarked = progress.bookmarks.includes(v.id);
            const meta = getLevelMeta(v.level);
            return (
              <div
                key={v.id}
                onClick={() => openDetail(v)}
                className="rounded-2xl card-interactive p-4 flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-hanzi text-2xl font-bold text-[var(--text-primary)]">
                      {v.simplified}
                    </span>
                    <TonePinyin pinyin={v.pinyin} numericPinyin={v.numericPinyin} className="text-sm" />
                    <span
                      className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: meta.badgeBg, color: meta.color }}
                    >
                      {meta.shortLabel}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                    {v.meaningVi}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {v.pos} · Hán-Việt: <strong>{v.hanViet}</strong>
                  </div>
                </div>

                <div
                  className="flex items-center gap-1.5 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <AudioButton text={v.simplified} size="sm" />
                  <button
                    type="button"
                    onClick={() => toggleBookmark(v.id)}
                    className={`w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer ${
                      bookmarked
                        ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                    }`}
                    title="Đánh dấu từ khó"
                  >
                    {bookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const added = enrollVocabToSrs([v.id]);
                      if (added > 0) pushToast(`Đã thêm "${v.simplified}" vào SRS`, undefined, 'success');
                    }}
                    disabled={Boolean(card)}
                    className={`w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer ${
                      card
                        ? 'bg-[var(--accent-jade-soft)] text-[var(--accent-jade)] cursor-default'
                        : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white'
                    }`}
                    title={card ? 'Đã có trong SRS' : 'Thêm vào SRS'}
                  >
                    {card ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => openDetail(v)}
                    className="w-8 h-8 rounded-xl bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] flex items-center justify-center cursor-pointer"
                    title="Xem chi tiết & Tập viết"
                  >
                    <PenTool className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="rounded-3xl card-surface p-10 text-center text-sm text-[var(--text-muted)]">
          Không tìm thấy từ vựng nào khớp với bộ lọc hiện tại.
        </div>
      )}

      {!loading && visibleCount < filtered.length && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + 60)}
            className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] px-6 py-2.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
          >
            Hiển thị thêm ({(filtered.length - visibleCount).toLocaleString('vi-VN')} từ còn lại)
          </button>
        </div>
      )}

      <VocabQuickModal vocab={selectedVocab} onClose={() => setSelectedVocab(null)} />
    </div>
  );
}
