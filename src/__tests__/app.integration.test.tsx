import { describe, expect, it, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LearningProvider } from '../store/LearningProvider';
import { Layout } from '../components/Layout';
import { DashboardPage } from '../pages/DashboardPage';
import { PlacementTestPage } from '../pages/PlacementTestPage';
import { UnitPage } from '../pages/UnitPage';
import { ReviewPage } from '../pages/ReviewPage';
import { HanziStudioPage } from '../pages/HanziStudioPage';
import { PracticePage } from '../pages/PracticePage';
import { ExamRoomPage } from '../pages/ExamRoomPage';
import { DictionaryPage } from '../pages/DictionaryPage';
import { SettingsPage } from '../pages/SettingsPage';
import { ALL_VOCAB as HSK3_VOCAB } from '../data/vocab';
import { __seedCurriculumCacheForTest } from '../lib/curriculumLoader';
import type { HanziIndexItem, SearchIndexEntry, VocabEntry } from '../types/curriculum';

vi.mock('hanzi-writer', () => ({
  default: {
    create: vi.fn(() => ({
      showOutline: vi.fn(),
      hideOutline: vi.fn(),
      showCharacter: vi.fn(),
      hideCharacter: vi.fn(),
      animateCharacter: vi.fn(),
      quiz: vi.fn(),
      cancelQuiz: vi.fn(),
    })),
  },
}));

const MOCK_HSK1: VocabEntry[] = Array.from({ length: 25 }, (_, i) => ({
  id: `hsk1-${String(i + 1).padStart(3, '0')}`,
  level: '1',
  syllabusNo: i + 1,
  officialHeadword: i === 0 ? '你好' : `词${i}`,
  simplified: i === 0 ? '你好' : `词${i}`,
  traditional: i === 0 ? '你好' : `詞${i}`,
  pinyin: i === 0 ? 'nǐ hǎo' : 'cí',
  numericPinyin: i === 0 ? 'ni3 hao3' : 'ci2',
  hanViet: i === 0 ? 'Nhĩ hảo' : 'Từ',
  pos: 'Động từ',
  meaningVi: i === 0 ? 'Xin chào' : `Từ mẫu ${i}`,
  radical: '亻',
  unitId: 1,
  example: { zh: '你好，很高兴认识你。', pinyin: 'Nǐ hǎo, hěn gāoxìng rènshi nǐ.', vi: 'Xin chào, rất vui được quen bạn.' },
}));

const MOCK_SEARCH_INDEX: SearchIndexEntry[] = [
  {
    id: 'hsk1-001',
    level: '1',
    unitId: 1,
    syllabusNo: 1,
    simplified: '你好',
    traditional: '你好',
    pinyin: 'nǐ hǎo',
    numericPinyin: 'ni3 hao3',
    hanViet: 'Nhĩ hảo',
    pos: 'Cụm từ',
    meaningVi: 'Xin chào',
    radical: '亻',
  },
  ...HSK3_VOCAB.slice(0, 40).map((v) => ({
    id: v.id,
    level: '3' as const,
    unitId: v.unitId,
    syllabusNo: v.syllabusNo,
    simplified: v.simplified,
    traditional: v.traditional,
    pinyin: v.pinyin,
    numericPinyin: v.numericPinyin,
    hanViet: v.hanViet,
    pos: v.pos,
    meaningVi: v.meaningVi,
    radical: v.radical,
  })),
];

const MOCK_HANZI_INDEX: HanziIndexItem[] = [
  { char: '你', vocabIds: ['hsk1-001'], unitIds: [1], levels: ['1'], minLevel: '1', radical: '亻', hasStrokeData: true },
  { char: '安', vocabIds: ['hsk3-004', 'hsk3-005'], unitIds: [2, 6], levels: ['3'], minLevel: '3', radical: '宀', hasStrokeData: true },
];

function renderRoute(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <LearningProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/placement" element={<PlacementTestPage />} />
            <Route path="/unit/:level/:unitId" element={<UnitPage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="/hanzi" element={<HanziStudioPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/exam" element={<ExamRoomPage />} />
            <Route path="/dictionary" element={<DictionaryPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Layout>
      </LearningProvider>
    </MemoryRouter>
  );
}

describe('HSK Studio Multi-Level End-to-End UI Integration', () => {
  beforeEach(() => {
    cleanup();
    window.localStorage.clear();
    window.scrollTo = vi.fn();
    __seedCurriculumCacheForTest({
      levels: { '1': MOCK_HSK1 },
      searchIndex: MOCK_SEARCH_INDEX,
      hanziIndex: MOCK_HANZI_INDEX,
    });
  });

  it('defaults to HSK 1 Dashboard, switches to HSK 0 Beginner Hub & HSK 3, and toggles Dark Mode', () => {
    renderRoute('/');
    expect(screen.getByText(/Chọn trình độ HSK của bạn/i)).toBeTruthy();
    expect(screen.getByText(/HSK 1: Sơ cấp 1/i)).toBeTruthy();
    expect(screen.getByText(/Test Đầu Vào \(5 phút\)/i)).toBeTruthy();

    // Switch to HSK 0 Beginner Hub
    fireEvent.click(screen.getByRole('button', { name: /HSK 0/i }));
    expect(screen.getByText(/Nhập môn Tiếng Trung: Pinyin/i)).toBeTruthy();
    expect(screen.getByText(/21 Thanh mẫu/i)).toBeTruthy();

    // Switch to HSK 3
    fireEvent.click(screen.getByRole('button', { name: /HSK 3/i }));
    expect(screen.getByText(/HSK 3: Sơ-Trung cấp/i)).toBeTruthy();

    // Dark Mode toggle
    const themeBtn = screen.getByLabelText(/Chuyển chế độ Sáng\/Tối/i);
    fireEvent.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('completes the 15-question Adaptive Placement Test in silent mode and shows Band Report', () => {
    renderRoute('/placement');
    expect(screen.getByText(/Xác định chính xác Band HSK của bạn/i)).toBeTruthy();

    // Enable silent mode
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu bài Test Đầu Vào/i }));

    for (let i = 0; i < 15; i++) {
      expect(screen.getByText(new RegExp(`Câu ${i + 1} / 15`))).toBeTruthy();
      const optionA = screen.getByRole('button', { name: /^A\./i });
      fireEvent.click(optionA);
    }

    expect(screen.getByText(/Band hiện tại:/i)).toBeTruthy();
    expect(screen.getByText(/Áp dụng lộ trình/i)).toBeTruthy();
  });

  it('allows studying HSK 3 Unit 1 across all 4 tabs and enrolling words into SRS', () => {
    renderRoute('/unit/3/1');
    expect(screen.getByText(/Chủ đề 1: Gia đình, Con người & Quan hệ/i)).toBeTruthy();
    expect(screen.getByText('阿姨')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Thêm cụm 1 vào SRS/i }));
    expect(screen.getByText(/Đã thêm \d+ từ vào bộ ôn tập SRS/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Ngữ pháp \(3\)/i }));
    expect(screen.getByText(/Điểm ngữ pháp 1 \/ 3/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Hội thoại & Đọc/i }));
    expect(screen.getByText(/Câu hỏi đọc hiểu nhanh \(3 câu\)/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Kiểm tra bài/i }));
    expect(screen.getByText(/Kiểm tra nhanh HSK 3 · Chủ đề 1/i)).toBeTruthy();
  });

  it('runs a full SRS flashcard flip and rating flow on HSK 3', async () => {
    renderRoute('/review?level=3&unit=1');
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu phiên ôn ngay/i }));
    const revealBtn = await screen.findByRole('button', { name: /Lật xem đáp án/i });
    fireEvent.click(revealBtn);
    fireEvent.click(screen.getByRole('button', { name: /3 · Nhớ tốt/i }));
    expect(screen.getByText(/^2 \/ /)).toBeTruthy();
  });

  it('filters multi-level Hanzi Studio characters cleanly', () => {
    renderRoute('/hanzi');
    expect(screen.getByText(/Phòng Tập Viết Chữ Hán \(HSK 1 → HSK 9\)/i)).toBeTruthy();
    const searchInput = screen.getByPlaceholderText(/Tìm chữ Hán hoặc bộ thủ/i);
    fireEvent.change(searchInput, { target: { value: '安' } });
    expect(screen.getByText(/Từ ghép HSK chứa chữ “安”/i)).toBeTruthy();
  });

  it('switches across all 5 Practice Arcade modes on any HSK level', () => {
    renderRoute('/practice');
    expect(screen.getByText(/Khu Luyện Tập & Mini-Game/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Nghe phản xạ/i }));
    expect(screen.getByText(/Câu 1 \/ 10/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Xếp câu ngữ pháp/i }));
    expect(screen.getByText(/Luyện Viết Phần 1/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Điền chữ Hán/i }));
    expect(screen.getByText(/Luyện Viết Phần 2/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Luyện nói HSKK/i }));
    expect(screen.getByText(/Luyện nói nhại giọng/i)).toBeTruthy();
  });

  it('displays 9 multi-level Mock Exams, runs an exam, and grades out of 300', () => {
    renderRoute('/exam');
    expect(screen.getByText(/Phòng Thi Thử HSK Toàn Diện/i)).toBeTruthy();
    expect(screen.getByText(/Tất cả \(9 đề\)/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu làm đề HSK 1 #1/i }));
    expect(screen.getByText(/^Nghe · Câu 1$/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /II\. Đọc/i }));
    expect(screen.getByText(/^Đọc · Câu 1$/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /III\. Viết/i }));
    expect(screen.getByText(/^Viết · Câu 1$/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Nộp bài & Chấm điểm/i }));
    expect(screen.getByText(/\/ 300 điểm/i)).toBeTruthy();
  });

  it('searches the multi-level Dictionary by toneless Pinyin & accentless Vietnamese and renders Settings', () => {
    renderRoute('/dictionary');
    const input = screen.getByPlaceholderText(/Gõ Hán tự, Pinyin/i);
    fireEvent.change(input, { target: { value: 'nihao' } });
    expect(screen.getByText('你好')).toBeTruthy();

    fireEvent.change(input, { target: { value: 'an tinh' } });
    expect(screen.getByText('安静')).toBeTruthy();

    cleanup();
    renderRoute('/settings');
    expect(screen.getByText(/Bộ sưu tập Huy hiệu \(0\/16\)/i)).toBeTruthy();
    expect(screen.getByText(/Xuất file sao lưu JSON/i)).toBeTruthy();
  });

  it('tracks lastStudyTarget for Continue Learning CTA and routes out-of-range unit URLs safely', () => {
    renderRoute('/unit/3/999');
    expect(screen.getByText(/Chủ đề 20:/i)).toBeTruthy();

    cleanup();
    renderRoute('/');
    expect(screen.getByText(/Học tiếp ngay: HSK 3 · Chặng 20/i)).toBeTruthy();
  });

  it('gives instant Unit Quiz feedback, queues wrong words into Mistakes, and supports Space/1-4 SRS shortcuts', async () => {
    renderRoute('/unit/3/1');
    fireEvent.click(screen.getByText(/Kiểm tra bài/i));
    expect(screen.getByText(/Nộp bài kiểm tra \(0\/10\)/i)).toBeTruthy();

    // Answer the first 4 questions via keyboard shortcuts 1, 2, 3, 4
    fireEvent.keyDown(window, { key: '1' });
    fireEvent.keyDown(window, { key: '2' });
    fireEvent.keyDown(window, { key: '3' });
    fireEvent.keyDown(window, { key: '4' });

    // Instant explanatory feedback appears right away BEFORE submitting the full quiz
    expect(screen.getByText(/Nộp bài kiểm tra \(4\/10\)/i)).toBeTruthy();
    expect(screen.getAllByText(/Hán-Việt:/i).length).toBeGreaterThanOrEqual(4);

    // Reset localStorage so we record exactly 1 mistake via SRS keyboard shortcut (' ' -> '1')
    cleanup();
    window.localStorage.clear();
    renderRoute('/review?level=3&unit=1');
    fireEvent.click(screen.getByText(/Bắt đầu phiên ôn ngay/i));
    await screen.findByText(/Lật xem đáp án \(Space\)/i);

    // Press Space to flip card, then press '1' (1 · Quên) to record a mistake
    fireEvent.keyDown(window, { key: ' ' });
    expect(screen.getByText(/1 · Quên/i)).toBeTruthy();
    fireEvent.keyDown(window, { key: '1' });

    // Open Mistakes review scope (?scope=mistakes) and graduate that 1 card with Space + '4' (4 · Rất dễ)
    cleanup();
    renderRoute('/review?scope=mistakes');
    expect(screen.getByText(/Ôn lại từ hay sai \(1\)/i)).toBeTruthy();
    fireEvent.click(screen.getByText(/Bắt đầu phiên ôn ngay/i));
    await screen.findByText(/Lật xem đáp án \(Space\)/i);
    fireEvent.keyDown(window, { key: ' ' });
    fireEvent.keyDown(window, { key: '4' });
    expect(screen.getByText(/Hoàn thành phiên ôn SRS!/i)).toBeTruthy();
  });
});
