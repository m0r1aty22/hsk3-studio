import type { UnitMeta, VocabHskLevel } from '../types/curriculum';
import { UNITS as HSK3_UNITS } from './units';

const HSK1_UNITS: UnitMeta[] = [
  { id: 1, level: '1', stage: 1, stageLabel: 'Chặng 1 · Làm quen & Giao tiếp đầu đời', titleVi: 'Chào hỏi, Xưng hô & Tự giới thiệu', titleZh: '问候与自我介绍', pinyin: 'Wènhòu yǔ zìwǒ jièshào', subtitleVi: 'Những câu chào, đại từ nhân xưng và tên gọi cốt lõi nhất', icon: 'Users', color: '#1E7A6D', wordCount: 25 },
  { id: 2, level: '1', stage: 1, stageLabel: 'Chặng 1 · Làm quen & Giao tiếp đầu đời', titleVi: 'Số đếm, Tuổi tác & Thời gian cơ bản', titleZh: '数字、年龄与时间', pinyin: 'Shùzì, niánlíng yǔ shíjiān', subtitleVi: 'Đếm số, hỏi tuổi, ngày tháng năm và giờ giấc hằng ngày', icon: 'Clock', color: '#1E7A6D', wordCount: 25 },
  { id: 3, level: '1', stage: 1, stageLabel: 'Chặng 1 · Làm quen & Giao tiếp đầu đời', titleVi: 'Gia đình & Người thân yêu', titleZh: '家庭与亲人', pinyin: 'Jiātíng yǔ qīnrén', subtitleVi: 'Giới thiệu thành viên gia đình, bạn bè và thầy cô', icon: 'Heart', color: '#1E7A6D', wordCount: 25 },
  { id: 4, level: '1', stage: 2, stageLabel: 'Chặng 2 · Sinh hoạt thường ngày', titleVi: 'Ăn uống, Trái cây & Đồ uống', titleZh: '饮食与水果', pinyin: 'Yǐnshí yǔ shuǐguǒ', subtitleVi: 'Gọi món ăn, trà, nước, trái cây và nói sở thích ăn uống', icon: 'Utensils', color: '#258A7B', wordCount: 25 },
  { id: 5, level: '1', stage: 2, stageLabel: 'Chặng 2 · Sinh hoạt thường ngày', titleVi: 'Mua sắm, Giá cả & Đồ dùng', titleZh: '购物与日常用品', pinyin: 'Gòuwù yǔ rìcháng yòngpǐn', subtitleVi: 'Hỏi giá tiền, mua đồ, quần áo và đồ vật quen thuộc', icon: 'ShoppingBag', color: '#258A7B', wordCount: 25 },
  { id: 6, level: '1', stage: 2, stageLabel: 'Chặng 2 · Sinh hoạt thường ngày', titleVi: 'Nhà cửa, Vị trí & Phương hướng', titleZh: '家与方位', pinyin: 'Jiā yǔ fāngwèi', subtitleVi: 'Trên dưới trái phải, phòng ốc và mô tả vị trí đồ vật', icon: 'Home', color: '#258A7B', wordCount: 25 },
  { id: 7, level: '1', stage: 3, stageLabel: 'Chặng 3 · Học tập & Di chuyển', titleVi: 'Trường học, Lớp học & Tiếng Trung', titleZh: '学校与学习汉语', pinyin: 'Xuéxiào yǔ xuéxí Hànyǔ', subtitleVi: 'Đọc viết, nghe nói, sách vở và hoạt động trong lớp', icon: 'BookOpen', color: '#2B7A9E', wordCount: 25 },
  { id: 8, level: '1', stage: 3, stageLabel: 'Chặng 3 · Học tập & Di chuyển', titleVi: 'Đi lại, Phương tiện & Địa điểm', titleZh: '出行与交通', pinyin: 'Chūxíng yǔ jiāotōng', subtitleVi: 'Đi xe, tàu hỏa, máy bay, bệnh viện, cửa hàng, nhà ga', icon: 'Compass', color: '#2B7A9E', wordCount: 25 },
  { id: 9, level: '1', stage: 3, stageLabel: 'Chặng 3 · Học tập & Di chuyển', titleVi: 'Thời tiết, Mùa màng & Tự nhiên', titleZh: '天气与自然', pinyin: 'Tiānqì yǔ zìrán', subtitleVi: 'Nóng lạnh, mưa gió và thời tiết bốn mùa', icon: 'CloudSun', color: '#2B7A9E', wordCount: 25 },
  { id: 10, level: '1', stage: 4, stageLabel: 'Chặng 4 · Hoạt động & Tổng ôn HSK 1', titleVi: 'Công việc, Sở thích & Giải trí', titleZh: '工作与爱好', pinyin: 'Gōngzuò yǔ àihào', subtitleVi: 'Xem phim, nghe nhạc, đi chơi và nghề nghiệp cơ bản', icon: 'Music', color: '#1E7A6D', wordCount: 25 },
  { id: 11, level: '1', stage: 4, stageLabel: 'Chặng 4 · Hoạt động & Tổng ôn HSK 1', titleVi: 'Động từ & Tính từ thiết yếu', titleZh: '核心动词与形容词', pinyin: 'Héxīn dòngcí yǔ xíngróngcí', subtitleVi: 'Mở rộng khả năng diễn đạt hành động và trạng thái rõ ràng', icon: 'Zap', color: '#1E7A6D', wordCount: 25 },
  { id: 12, level: '1', stage: 4, stageLabel: 'Chặng 4 · Hoạt động & Tổng ôn HSK 1', titleVi: 'Tổng hợp & Sẵn sàng thi HSK 1', titleZh: '一级综合冲刺', pinyin: 'Yījí zōnghé chōngcì', subtitleVi: 'Hoàn thiện mảnh ghép cuối cùng của 300 từ HSK 1 chuẩn mới', icon: 'Award', color: '#1E7A6D', wordCount: 25 },
];

const HSK2_UNITS: UnitMeta[] = [
  { id: 1, level: '2', stage: 1, stageLabel: 'Chặng 1 · Mở rộng giao tiếp', titleVi: 'Kế hoạch, Du lịch & Kỳ nghỉ', titleZh: '计划与旅游', pinyin: 'Jìhuà yǔ lǚyóu', subtitleVi: 'Chuẩn bị chuyến đi, đặt vé, hỏi lịch trình và trải nghiệm', icon: 'MapPin', color: '#2B7A9E', wordCount: 25 },
  { id: 2, level: '2', stage: 1, stageLabel: 'Chặng 1 · Mở rộng giao tiếp', titleVi: 'Sức khỏe, Nghỉ ngơi & Cơ thể', titleZh: '健康与休息', pinyin: 'Jiànkāng yǔ xiūxi', subtitleVi: 'Hỏi thăm sức khỏe, uống thuốc, vận động mỗi ngày', icon: 'Activity', color: '#2B7A9E', wordCount: 25 },
  { id: 3, level: '2', stage: 2, stageLabel: 'Chặng 2 · Đời sống & Tiện ích', titleVi: 'Nhà hàng, Món ngon & Mời khách', titleZh: '点菜与聚餐', pinyin: 'Diǎncài yǔ jùcān', subtitleVi: 'Gọi món phong phú, khen món ngon và tiếp đãi bạn bè', icon: 'Utensils', color: '#258A7B', wordCount: 25 },
  { id: 4, level: '2', stage: 2, stageLabel: 'Chặng 2 · Đời sống & Tiện ích', titleVi: 'So sánh, Chọn đồ & Màu sắc', titleZh: '比较与购物', pinyin: 'Bǐjiào yǔ gòuwù', subtitleVi: 'So sánh đắt rẻ, to nhỏ, màu sắc và chọn mua hợp ý', icon: 'ShoppingBag', color: '#258A7B', wordCount: 25 },
  { id: 5, level: '2', stage: 3, stageLabel: 'Chặng 3 · Học tập & Thể thao', titleVi: 'Thể thao, Sở thích & Cuối tuần', titleZh: '运动与周末', pinyin: 'Yùndòng yǔ zhōumò', subtitleVi: 'Bơi lội, chạy bộ, đá bóng và các hoạt động giải trí', icon: 'Music', color: '#3B6EA5', wordCount: 25 },
  { id: 6, level: '2', stage: 3, stageLabel: 'Chặng 3 · Học tập & Thể thao', titleVi: 'Công việc, Học hành & Mục tiêu', titleZh: '学习与工作日常', pinyin: 'Xuéxí yǔ gōngzuò rìcháng', subtitleVi: 'Thảo luận bài học, kiểm tra, đi làm và giờ giấc bận rộn', icon: 'Briefcase', color: '#3B6EA5', wordCount: 25 },
  { id: 7, level: '2', stage: 4, stageLabel: 'Chặng 4 · Bứt phá lên HSK 3', titleVi: 'Giúp đỡ, Hẹn gặp & Giao tiếp lịch sự', titleZh: '帮助与约会', pinyin: 'Bāngzhù yǔ yuēhuì', subtitleVi: 'Nhờ vả, nhận lời, từ chối khéo và diễn đạt cảm xúc', icon: 'MessageCircle', color: '#2B7A9E', wordCount: 25 },
  { id: 8, level: '2', stage: 4, stageLabel: 'Chặng 4 · Bứt phá lên HSK 3', titleVi: 'Tổng hợp & Về đích HSK 2', titleZh: '二级综合冲刺', pinyin: 'Èrjí zōnghé chōngcì', subtitleVi: 'Khép lại 500 từ tích lũy HSK 1–2, sẵn sàng bước vào HSK 3', icon: 'Award', color: '#2B7A9E', wordCount: 25 },
];

const HSK4_THEMES = [
  ['Khởi đầu Trung cấp (A–B)', '四级启航'],
  ['Hành động & Biểu đạt (B)', '动作表达'],
  ['Đời sống & Công việc (B–C)', '生活与职场'],
  ['Giao tiếp & Thái độ (C)', '沟通与态度'],
  ['Tư duy & Phương pháp (C–D)', '思维与方法'],
  ['Cảm nhận & Đánh giá (D)', '感受与评价'],
  ['Phát triển & Biến đổi (D–F)', '发展与变化'],
  ['Cảm xúc & Quan hệ (F–G)', '情绪与关系'],
  ['Quản lý & Trách nhiệm (G)', '管理与责任'],
  ['Học thuật & Trải nghiệm (G–H)', '学习与经历'],
  ['Kế hoạch & Giao dịch (H–J)', '计划与交易'],
  ['Giải thích & Kết nối (J)', '解释与联系'],
  ['Tổ chức & Thực hiện (J–K)', '组织与实施'],
  ['Tầm nhìn & Thảo luận (K–L)', '视野与讨论'],
  ['Lý do & Kết quả (L–M)', '原因与结果'],
  ['Cơ hội & Thử thách (M–P)', '机会与挑战'],
  ['Thái độ & Phẩm chất (P–Q)', '品质与态度'],
  ['Tình huống & Ứng phó (Q–R)', '情况与应对'],
  ['Xã hội & Truyền thông (R–S)', '社会与传播'],
  ['Khoa học & Đời sống (S–T)', '科技与生活'],
  ['Văn hóa & Tập quán (T–W)', '文化与习惯'],
  ['Hoàn thiện & Nâng cao (W–X)', '完善与提升'],
  ['Chứng minh & Trình bày (X–Y)', '证明与表达'],
  ['Nguyên tắc & Mục tiêu (Y–Z)', '原则与目标'],
  ['Tổng ôn Chặng cuối HSK 4', '四级总冲刺'],
];

function buildStructuredUnits(
  level: VocabHskLevel,
  count: number,
  wordsPerUnit: number,
  color: string,
  customTitles?: string[][]
): UnitMeta[] {
  const stageLabels: Record<1 | 2 | 3 | 4, string> = {
    1: `Chặng 1 · Nền tảng HSK ${level}`,
    2: `Chặng 2 · Mở rộng HSK ${level}`,
    3: `Chặng 3 · Chuyên sâu HSK ${level}`,
    4: `Chặng 4 · Tăng tốc & Về đích HSK ${level}`,
  };
  const out: UnitMeta[] = [];
  for (let i = 1; i <= count; i++) {
    const stage = (Math.min(4, Math.floor(((i - 1) / count) * 4) + 1) as 1 | 2 | 3 | 4);
    const custom = customTitles?.[i - 1];
    out.push({
      id: i,
      level,
      stage,
      stageLabel: stageLabels[stage],
      titleVi: custom ? custom[0] : `Chặng ${i} · HSK ${level} (${wordsPerUnit} từ)`,
      titleZh: custom ? custom[1] : `第${i}单元`,
      pinyin: `Dì ${i} dānyuán`,
      subtitleVi: `Học theo cụm 10 từ dễ nhớ, tích hợp âm Hán-Việt, SRS và kiểm tra nhanh`,
      icon: stage === 4 ? 'Award' : 'BookOpen',
      color,
      wordCount: wordsPerUnit,
    });
  }
  return out;
}

export const UNIT_CATALOG: Record<VocabHskLevel, UnitMeta[]> = {
  '1': HSK1_UNITS,
  '2': HSK2_UNITS,
  '3': HSK3_UNITS.map((u) => ({ ...u, level: '3' })),
  '4': buildStructuredUnits('4', 25, 40, '#C9821E', HSK4_THEMES),
  '5': buildStructuredUnits('5', 32, 50, '#8A398F'),
  '6': buildStructuredUnits('6', 36, 50, '#4F5D95'),
  '7-9': buildStructuredUnits('7-9', 56, 100, '#9C2B39'),
};

export function getUnitsForLevel(level: VocabHskLevel): UnitMeta[] {
  return UNIT_CATALOG[level] ?? UNIT_CATALOG['1'];
}

export function getUnitMeta(level: VocabHskLevel, unitId: number): UnitMeta {
  const list = getUnitsForLevel(level);
  return list.find((u) => u.id === unitId) ?? list[0];
}

