import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Download,
  Lock,
  Settings,
  Target,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { BADGES } from '../data/badges';
import { getLevelMeta, HSK_LEVELS } from '../data/levels';
import { useLearning } from '../store/LearningProvider';
import { getChineseVoices, speakChinese, type ChineseVoiceInfo } from '../lib/speech';

export function SettingsPage() {
  const {
    progress,
    setActiveLevel,
    updateSettings,
    setDailyGoalXp,
    exportBackup,
    importBackup,
    resetAllProgress,
    pushToast,
  } = useLearning();

  const [voices, setVoices] = useState<ChineseVoiceInfo[]>([]);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const load = () => setVoices(getChineseVoices());
    load();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }, []);

  const handleDownloadBackup = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hsk-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Đã tải xuống tệp sao lưu JSON!', undefined, 'success');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    const text = await file.text();
    const res = importBackup(text);
    if (!res.ok) setImportError(res.error);
    e.target.value = '';
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="rounded-3xl card-surface p-5 sm:p-6">
        <h1 className="text-2xl font-extrabold text-[var(--text-primary)] flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-[var(--accent-primary)]" />
          <span>Cài đặt Học tập, Trình độ & Sao lưu</span>
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Tùy chỉnh bậc HSK mục tiêu, nhịp độ học hằng ngày, giọng đọc tiếng Trung và sao lưu dữ liệu an toàn.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Level, Daily Goal & Display */}
        <section className="rounded-3xl card-surface p-5 sm:p-6 space-y-5">
          <h2 className="text-base font-extrabold text-[var(--text-primary)]">
            Trình độ & Nhịp độ học tập
          </h2>

          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)] mb-2">
              <span>Bậc HSK đang theo học</span>
              <Link to="/placement" className="text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1">
                <Target className="w-3.5 h-3.5" /> Test đầu vào
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {HSK_LEVELS.map((lv) => (
                <button
                  key={lv.id}
                  type="button"
                  onClick={() => setActiveLevel(lv.id)}
                  className={`py-2 px-2 rounded-xl border-2 text-xs font-extrabold transition cursor-pointer ${
                    progress.activeLevel === lv.id
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  {lv.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-[var(--text-secondary)] mb-2">
              Mục tiêu XP hằng ngày
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { xp: 50, label: 'Nhẹ nhàng', sub: '~10 phút' },
                  { xp: 100, label: 'Đều đặn', sub: '~15 phút' },
                  { xp: 200, label: 'Bứt phá', sub: '~30 phút' },
                ] as const
              ).map((g) => (
                <button
                  key={g.xp}
                  type="button"
                  onClick={() => setDailyGoalXp(g.xp)}
                  className={`p-3 rounded-2xl border-2 text-center transition cursor-pointer ${
                    progress.dailyGoalXp === g.xp
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="text-sm font-extrabold text-[var(--text-primary)]">{g.xp} XP</div>
                  <div className="text-[11px] text-[var(--text-secondary)]">{g.label} · {g.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)] mb-1.5">
              <span>Giới hạn từ mới mỗi phiên SRS</span>
              <span className="text-[var(--accent-primary)]">{progress.settings.dailyNewCardLimit} từ</span>
            </div>
            <input
              type="range"
              min={5}
              max={25}
              value={progress.settings.dailyNewCardLimit}
              onChange={(e) => updateSettings({ dailyNewCardLimit: Number(e.target.value) })}
              className="w-full accent-[var(--accent-primary)]"
            />
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            {[
              {
                key: 'showPinyin' as const,
                label: 'Hiển thị Pinyin mặc định',
                desc: 'Tắt để tự thử thách khả năng nhận mặt chữ Hán thuần túy',
              },
              {
                key: 'toneColors' as const,
                label: 'Tô màu 4 thanh điệu Pinyin',
                desc: 'Thanh 1 đỏ · Thanh 2 xanh ngọc · Thanh 3 lam chàm · Thanh 4 tím mận',
              },
              {
                key: 'soundEffects' as const,
                label: 'Âm thanh phản hồi nhẹ nhàng',
                desc: 'Phát tiếng chuông nhỏ khi trả lời đúng hoặc mở khóa huy hiệu',
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-[var(--bg-subtle)] cursor-pointer"
              >
                <div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">{item.label}</div>
                  <div className="text-xs text-[var(--text-muted)]">{item.desc}</div>
                </div>
                <input
                  type="checkbox"
                  checked={progress.settings[item.key]}
                  onChange={(e) => updateSettings({ [item.key]: e.target.checked })}
                  className="w-5 h-5 accent-[var(--accent-primary)] shrink-0"
                />
              </label>
            ))}
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] p-3.5 flex flex-wrap gap-3 text-xs font-bold">
            <span style={{ color: 'var(--tone-1)' }}>Thanh 1: mā</span>
            <span style={{ color: 'var(--tone-2)' }}>Thanh 2: má</span>
            <span style={{ color: 'var(--tone-3)' }}>Thanh 3: mǎ</span>
            <span style={{ color: 'var(--tone-4)' }}>Thanh 4: mà</span>
            <span style={{ color: 'var(--tone-5)' }}>Thanh nhẹ: ma</span>
          </div>
        </section>

        {/* Speech & Backup */}
        <section className="rounded-3xl card-surface p-5 sm:p-6 space-y-5">
          <h2 className="text-base font-extrabold text-[var(--text-primary)]">
            Giọng đọc tiếng Trung (Web Speech zh-CN)
          </h2>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1.5">
                Giọng đọc hệ thống
              </label>
              <select
                value={progress.settings.preferredVoiceUri}
                onChange={(e) => updateSettings({ preferredVoiceUri: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)]"
              >
                <option value="">Tự động chọn giọng chuẩn nhất ({voices[0]?.name ?? 'Mặc định trình duyệt'})</option>
                {voices.map((v) => (
                  <option key={v.uri} value={v.uri}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              {voices.length === 0 && (
                <p className="mt-1.5 text-xs text-[var(--accent-gold)]">
                  Trình duyệt chưa báo giọng <code>zh-CN</code> riêng. Trên Windows/Edge hoặc Chrome, hãy cài gói <em>Chinese (Simplified)</em> trong Settings → Speech để nghe tự nhiên nhất.
                </p>
              )}
            </div>

            <div>
              <div className="text-xs font-bold text-[var(--text-secondary)] mb-1.5">
                Tốc độ đọc mặc định
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[0.75, 0.9, 1.0, 1.15].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => updateSettings({ speechRate: r })}
                    className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      progress.settings.speechRate === r
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                speakChinese('你好！欢迎来到HSK学习工作室，让我们一起加油吧！', {
                  rate: progress.settings.speechRate,
                  voiceUri: progress.settings.preferredVoiceUri,
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white px-4 py-2 text-xs font-bold transition cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Nghe thử câu mẫu tiếng Trung</span>
            </button>
          </div>

          {/* Placement History */}
          {progress.placementHistory.length > 0 && (
            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
              <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                Lịch sử Test Đầu Vào ({progress.placementHistory.length})
              </h3>
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {progress.placementHistory.slice(0, 5).map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl bg-[var(--bg-subtle)] px-3 py-2 flex items-center justify-between text-xs"
                  >
                    <span className="font-bold text-[var(--text-primary)]">
                      {p.date} · Band {getLevelMeta(p.estimatedLevel).shortLabel} → Học {getLevelMeta(p.recommendedStartLevel).shortLabel}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {p.totalCorrect}/{p.totalQuestions} đúng
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Backup & Restore */}
          <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
            <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
              Sao lưu & Khôi phục dữ liệu (Tương thích v1 & v2)
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Toàn bộ tiến độ mọi bậc HSK được lưu tự động trên trình duyệt này. Xuất file JSON định kỳ để sao lưu an toàn.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-jade)] text-white px-4 py-2.5 text-xs font-bold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Xuất file sao lưu JSON</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[var(--text-primary)] px-4 py-2.5 text-xs font-bold cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Nhập từ file JSON</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>
            {importError && (
              <p className="text-xs font-semibold text-[var(--accent-primary)]">{importError}</p>
            )}

            <div className="pt-3 border-t border-[var(--border-subtle)]">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--accent-primary)] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Đặt lại toàn bộ tiến độ</span>
                </button>
              ) : (
                <div className="rounded-2xl bg-[var(--accent-primary-soft)] p-3.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[var(--accent-primary)]">
                    Bạn chắc chắn muốn xóa toàn bộ XP, Streak & SRS?
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] text-xs font-bold cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetAllProgress();
                        setConfirmReset(false);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-bold cursor-pointer"
                    >
                      Xác nhận xóa
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* 16 Badges Showcase */}
      <section className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[var(--text-primary)] flex items-center gap-2">
            <Award className="w-5 h-5 text-[var(--accent-gold)]" />
            <span>Bộ sưu tập Huy hiệu ({progress.unlockedBadges.length}/{BADGES.length})</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BADGES.map((b) => {
            const unlocked = progress.unlockedBadges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-2xl p-4 border flex items-start gap-3 transition ${
                  unlocked
                    ? 'border-[var(--accent-gold)]/50 bg-[var(--accent-gold-soft)]/50'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 opacity-65'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white"
                  style={{ backgroundColor: unlocked ? b.color : 'var(--text-muted)' }}
                >
                  {unlocked ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-[var(--text-primary)]">{b.titleVi}</div>
                  <div className="text-xs text-[var(--text-secondary)] mt-0.5">{b.descriptionVi}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
