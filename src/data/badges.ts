import type { BadgeDef } from '../types/progress';

export const BADGES: BadgeDef[] = [
  {
    id: 'first_step',
    titleVi: 'Khởi Hành Hán Ngữ',
    descriptionVi: 'Đạt 50 XP đầu tiên trên hành trình chinh phục HSK',
    icon: 'Sparkles',
    color: '#C83E32',
  },
  {
    id: 'placement_done',
    titleVi: 'Định Vị Năng Lực',
    descriptionVi: 'Hoàn thành bài Test Đầu Vào Thích Ứng xác định band HSK',
    icon: 'Compass',
    color: '#2B7A9E',
  },
  {
    id: 'streak_3',
    titleVi: 'Bền Bỉ 3 Ngày',
    descriptionVi: 'Duy trì chuỗi học liên tiếp 3 ngày không gián đoạn',
    icon: 'Flame',
    color: '#E26D2D',
  },
  {
    id: 'streak_7',
    titleVi: 'Tuần Lễ Kỷ Luật',
    descriptionVi: 'Duy trì chuỗi học 7 ngày liên tiếp (tặng kèm 1 Khiên bảo vệ)',
    icon: 'ShieldCheck',
    color: '#C9821E',
  },
  {
    id: 'vocab_50',
    titleVi: 'Tích Tiểu Thành Đại',
    descriptionVi: 'Đưa 50 từ HSK vào danh sách ôn tập SRS',
    icon: 'BookOpen',
    color: '#1E7A6D',
  },
  {
    id: 'vocab_200',
    titleVi: 'Kho Từ Phong Phú',
    descriptionVi: 'Ôn luyện ít nhất 200 từ vựng HSK',
    icon: 'Library',
    color: '#2B5EA7',
  },
  {
    id: 'vocab_1000',
    titleVi: 'Vạn Lý Khởi Hành',
    descriptionVi: 'Chạm mốc 1.000 từ vựng HSK trong hệ thống SRS',
    icon: 'Globe',
    color: '#9C2B39',
  },
  {
    id: 'master_100',
    titleVi: 'Trí Nhớ Vững Vàng',
    descriptionVi: 'Đạt trạng thái Đã thuộc (Mastered) với 100 từ HSK',
    icon: 'Brain',
    color: '#8A398F',
  },
  {
    id: 'hanzi_10',
    titleVi: 'Bút Pháp Khai Hoa',
    descriptionVi: 'Hoàn thành tập viết chấm nét 10 chữ Hán chuẩn thứ tự',
    icon: 'PenTool',
    color: '#C83E32',
  },
  {
    id: 'hanzi_50',
    titleVi: 'Thư Pháp Gia Nhí',
    descriptionVi: 'Hoàn thành tập viết chấm nét 50 chữ Hán',
    icon: 'Feather',
    color: '#B85A3A',
  },
  {
    id: 'unit_5',
    titleVi: 'Chinh Phục 5 Chủ Đề',
    descriptionVi: 'Hoàn thành bài kiểm tra 5 chủ đề/chặng học bất kỳ',
    icon: 'Flag',
    color: '#1E7A6D',
  },
  {
    id: 'unit_20',
    titleVi: 'Thông Suốt 20 Chủ Đề',
    descriptionVi: 'Hoàn thành trọn vẹn 20 chủ đề trên hành trình HSK',
    icon: 'Crown',
    color: '#C9821E',
  },
  {
    id: 'multi_level',
    titleVi: 'Vượt Cấp Hán Ngữ',
    descriptionVi: 'Hoàn thành chủ đề học ở ít nhất 2 bậc HSK khác nhau',
    icon: 'Layers',
    color: '#4F5D95',
  },
  {
    id: 'arcade_5',
    titleVi: 'Cao Thủ Phản Xạ',
    descriptionVi: 'Hoàn thành 5 lượt chơi tại Khu Luyện Tập & Mini-Game',
    icon: 'Gamepad2',
    color: '#3B6EA5',
  },
  {
    id: 'exam_pass',
    titleVi: 'Đỗ Chuẩn HSK',
    descriptionVi: 'Đạt từ 180/300 điểm trở lên trong một đề thi thử HSK',
    icon: 'Award',
    color: '#1E7A6D',
  },
  {
    id: 'exam_3_levels',
    titleVi: 'Bản Lĩnh Phòng Thi',
    descriptionVi: 'Vượt qua đề thi thử ở từ 3 bậc HSK khác nhau',
    icon: 'Trophy',
    color: '#C83E32',
  },
];

export interface RankTier {
  level: number;
  titleVi: string;
  titleZh: string;
  minXp: number;
}

export const RANK_TIERS: RankTier[] = [
  { level: 1, titleVi: 'Nhập Môn', titleZh: '入门', minXp: 0 },
  { level: 2, titleVi: 'Tầm Sư', titleZh: '寻师', minXp: 250 },
  { level: 3, titleVi: 'Tú Tài', titleZh: '秀才', minXp: 700 },
  { level: 4, titleVi: 'Cử Nhân', titleZh: '举人', minXp: 1500 },
  { level: 5, titleVi: 'Tiến Sĩ', titleZh: '进士', minXp: 3000 },
  { level: 6, titleVi: 'Trạng Nguyên', titleZh: '状元', minXp: 5500 },
  { level: 7, titleVi: 'Đại Học Sĩ', titleZh: '大学士', minXp: 10000 },
];

export function getRankForXp(xp: number): { current: RankTier; next: RankTier | null; progressPct: number } {
  let current = RANK_TIERS[0];
  let next: RankTier | null = RANK_TIERS[1];
  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (xp >= RANK_TIERS[i].minXp) {
      current = RANK_TIERS[i];
      next = RANK_TIERS[i + 1] ?? null;
    }
  }
  if (!next) {
    return { current, next: null, progressPct: 100 };
  }
  const span = next.minXp - current.minXp;
  const pct = Math.min(100, Math.max(0, Math.round(((xp - current.minXp) / span) * 100)));
  return { current, next, progressPct: pct };
}
