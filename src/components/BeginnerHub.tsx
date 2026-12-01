import { useState } from 'react';
import { ArrowRight, BookOpen, Compass, MessageSquare, PenTool, Sparkles, Volume2 } from 'lucide-react';
import {
  BASIC_STROKES,
  ESSENTIAL_RADICALS,
  PINYIN_FINALS,
  PINYIN_INITIALS,
  STROKE_ORDER_RULES,
  SURVIVAL_PHRASES,
  TONE_RULES,
  TONE_SANDHI_RULES,
} from '../data/beginnerData';
import { useLearning } from '../store/LearningProvider';
import { speakChinese } from '../lib/speech';
import { AudioButton } from './AudioButton';
import { HanziPad } from './HanziPad';
import { getToneColorVar } from '../lib/pinyin';

type BeginnerTab = 'pinyin' | 'tones' | 'strokes' | 'radicals' | 'survival';

export function BeginnerHub() {
  const { progress, setActiveLevel, addXp, markHanziMastered, pushToast } = useLearning();
  const [tab, setTab] = useState<BeginnerTab>('pinyin');
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [practiceChar, setPracticeChar] = useState<string>('永');

  const playChar = (char: string, label: string) => {
    setActiveSound(label);
    speakChinese(char, {
      rate: Math.min(0.9, progress.settings.speechRate),
      voiceUri: progress.settings.preferredVoiceUri,
      onEnd: () => setActiveSound(null),
      onError: () => setActiveSound(null),
    });
  };

  const practiceSampleChars = ['永', '一', '二', '三', '十', '人', '大', '口', '小', '中'];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Intro Hero */}
      <section className="rounded-3xl card-surface p-6 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] px-3 py-1 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HSK 0 · Dành cho người bắt đầu từ con số 0</span>
            </span>
            <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
              Nhập môn Tiếng Trung: Pinyin · Thanh điệu · Bút thuận · Bộ thủ
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
              Bấm vào bất kỳ âm Pinyin, thanh điệu hay câu mẫu nào để nghe phát âm chuẩn ngay lập tức. Chỉ cần 3–5 ngày nắm vững phần này là bạn tự tin bước vào HSK 1!
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveLevel('1');
              addXp(15);
              pushToast('Đã chuyển sang lộ trình HSK 1 (300 từ)!', 'Chúc bạn khởi đầu thật hứng khởi!', 'success');
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent-jade)] hover:opacity-95 text-white px-5 py-3 text-sm font-bold shadow-xs transition cursor-pointer shrink-0 self-start lg:self-center"
          >
            <span>Sẵn sàng lên HSK 1</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Tabs */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-2 p-1.5 rounded-2xl bg-[var(--bg-subtle)]">
          {(
            [
              { key: 'pinyin', label: '1. Bảng Pinyin', icon: Volume2 },
              { key: 'tones', label: '2. 4 Thanh điệu', icon: Sparkles },
              { key: 'strokes', label: '3. 8 Nét cơ bản', icon: PenTool },
              { key: 'radicals', label: '4. 40 Bộ thủ', icon: Compass },
              { key: 'survival', label: '5. 30 Câu sinh tồn', icon: MessageSquare },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                  tab === t.key
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: INTERACTIVE PINYIN */}
      {tab === 'pinyin' && (
        <div className="space-y-6">
          <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
                21 Thanh mẫu (Phụ âm đầu) — Bấm từng ô để nghe chuẩn
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Chú ý các cặp bật hơi / không bật hơi: b–p, d–t, g–k, j–q, zh–ch, z–c.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {PINYIN_INITIALS.map((item) => {
                const playing = activeSound === `init-${item.symbol}`;
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => playChar(item.sampleChar, `init-${item.symbol}`)}
                    className={`text-left rounded-2xl p-3.5 border transition cursor-pointer ${
                      playing
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-extrabold text-[var(--accent-primary)]">
                        {item.symbol}
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-muted)]">
                        {item.samplePinyin} ({item.sampleChar})
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] font-bold text-[var(--accent-jade)]">
                      {item.group}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)] leading-snug">
                      {item.viGuide}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
                36 Vận mẫu (Vần) — Bấm từng ô để nghe mẫu
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Đặc biệt lưu ý âm tròn môi <strong>ü</strong> (như “鱼 yú”) và vần mũi <strong>-n</strong> vs <strong>-ng</strong>.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {PINYIN_FINALS.map((item) => {
                const playing = activeSound === `fin-${item.symbol}`;
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => playChar(item.sampleChar, `fin-${item.symbol}`)}
                    className={`text-left rounded-2xl p-3 border transition cursor-pointer ${
                      playing
                        ? 'border-[var(--accent-jade)] bg-[var(--accent-jade-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-lg font-extrabold text-[var(--text-primary)]">
                        {item.symbol}
                      </span>
                      <span className="font-hanzi text-xs text-[var(--text-muted)]">
                        {item.sampleChar}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-[var(--text-secondary)] leading-snug">
                      {item.viGuide}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 4 TONES & SANDHI */}
      {tab === 'tones' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {TONE_RULES.map((t) => (
              <div
                key={t.tone}
                className="rounded-3xl card-surface p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-extrabold uppercase tracking-wide"
                      style={{ color: getToneColorVar(t.tone) }}
                    >
                      {t.nameVi}
                    </span>
                    <span className="text-xs font-mono font-bold text-[var(--text-muted)]">
                      {t.pitch}
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="font-hanzi text-4xl font-bold text-[var(--text-primary)]">
                      {t.exampleChar}
                    </span>
                    <span
                      className="text-xl font-extrabold"
                      style={{ color: getToneColorVar(t.tone) }}
                    >
                      {t.examplePinyin}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-secondary)] mt-1">
                    Nghĩa: {t.exampleVi}
                  </div>
                  <p className="mt-2.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {t.contourVi}
                  </p>
                </div>
                <AudioButton text={t.exampleChar} label="Nghe thanh này" size="sm" />
              </div>
            ))}
          </div>

          <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
              3 Quy tắc Biến điệu bắt buộc biết (Đọc tự nhiên như người bản xứ)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TONE_SANDHI_RULES.map((r) => (
                <div key={r.titleVi} className="rounded-2xl bg-[var(--bg-subtle)] p-4 space-y-2">
                  <div className="text-sm font-extrabold text-[var(--text-primary)]">{r.titleVi}</div>
                  <div className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] inline-block">
                    {r.formula}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <div className="font-hanzi text-lg font-bold text-[var(--text-primary)]">
                        {r.exampleZh}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        Viết: {r.writtenPinyin} → Đọc: <strong className="text-[var(--accent-jade)]">{r.spokenPinyin}</strong>
                      </div>
                    </div>
                    <AudioButton text={r.exampleZh.split('/')[0].trim()} size="sm" />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{r.vi}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 8 STROKES & LIVE PRACTICE */}
      {tab === 'strokes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
              <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
                8 Nét Cơ Bản (“Vĩnh Tự Bát Pháp” · 永字八法)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {BASIC_STROKES.map((s) => (
                  <button
                    key={s.nameVi}
                    type="button"
                    onClick={() => setPracticeChar(s.sampleChar)}
                    className={`rounded-2xl p-3.5 border text-left transition cursor-pointer ${
                      practiceChar === s.sampleChar
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="font-hanzi text-3xl font-bold text-[var(--accent-primary)]">
                      {s.symbol}
                    </div>
                    <div className="mt-1 text-xs font-extrabold text-[var(--text-primary)]">
                      {s.nameVi}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">{s.nameZh}</div>
                    <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                      {s.directionVi}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-3">
              <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                7 Quy tắc Vàng về Thứ tự Nét (Bút thuận)
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                {STROKE_ORDER_RULES.map((rule) => (
                  <li key={rule} className="rounded-xl bg-[var(--bg-subtle)] px-3.5 py-2.5 font-medium">
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl card-surface p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                Tập viết thử ngay
              </h3>
              <AudioButton text={practiceChar} size="sm" label={`Nghe "${practiceChar}"`} />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {practiceSampleChars.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setPracticeChar(ch)}
                  className={`w-10 h-10 rounded-xl font-hanzi text-xl font-bold cursor-pointer transition ${
                    practiceChar === ch
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-primary-soft)]'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>

            <div className="flex justify-center pt-1">
              <HanziPad
                char={practiceChar}
                size={250}
                onComplete={() => {
                  markHanziMastered(practiceChar);
                  pushToast(`Tập viết chuẩn nét chữ "${practiceChar}"!`, '+18 XP', 'success');
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 40 ESSENTIAL RADICALS */}
      {tab === 'radicals' && (
        <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
              40 Bộ thủ quyền lực nhất — Chìa khóa đoán nghĩa 11.000 chữ Hán
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Hơn 80% chữ Hán hiện đại là chữ Hình Thanh (1 nửa là Bộ thủ gợi ý nghĩa). Nhớ 40 bộ thủ này giúp tốc độ học từ tăng gấp 3 lần!
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ESSENTIAL_RADICALS.map((r) => (
              <div
                key={r.radical}
                className="rounded-2xl bg-[var(--bg-subtle)]/75 border border-[var(--border-subtle)] p-4 space-y-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-hanzi text-2xl font-bold flex items-center justify-center shrink-0">
                    {r.radical}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[var(--text-primary)]">{r.nameVi}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{r.meaningVi}</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {r.examples.map((ex) => (
                    <button
                      key={ex.zh}
                      type="button"
                      onClick={() => playChar(ex.zh, `rad-${ex.zh}`)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs cursor-pointer"
                      title={`Nghe ${ex.zh} (${ex.pinyin})`}
                    >
                      <span className="font-hanzi font-bold text-sm text-[var(--text-primary)]">{ex.zh}</span>
                      <span className="text-[11px] text-[var(--text-muted)]">{ex.vi}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: 30 SURVIVAL PHRASES */}
      {tab === 'survival' && (
        <div className="rounded-3xl card-surface p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
                30 Câu Giao tiếp Sinh tồn Đầu đời
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Học thuộc và bấm nghe nhại theo mỗi ngày để có thể giao tiếp ngay những tình huống căn bản nhất.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-jade)]">
              <BookOpen className="w-4 h-4" /> 30 mẫu câu thiết yếu
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SURVIVAL_PHRASES.map((p, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[var(--bg-subtle)]/80 border border-[var(--border-subtle)] p-4 flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                    {p.categoryVi}
                  </span>
                  <div className="font-hanzi-sans text-lg font-bold text-[var(--text-primary)]">
                    {p.zh}
                  </div>
                  <div className="text-xs font-medium text-[var(--text-muted)]">{p.pinyin}</div>
                  <div className="text-sm text-[var(--text-secondary)]">{p.vi}</div>
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <AudioButton text={p.zh} size="sm" />
                  <AudioButton text={p.zh} slow size="sm" variant="pill" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

