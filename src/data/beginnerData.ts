export interface PinyinSoundItem {
  symbol: string;
  group: string;
  sampleChar: string; // Chinese character so zh-CN TTS speaks the exact syllable cleanly
  samplePinyin: string;
  viGuide: string;
}

export interface ToneRuleItem {
  tone: 1 | 2 | 3 | 4 | 5;
  nameVi: string;
  pitch: string;
  contourVi: string;
  exampleChar: string;
  examplePinyin: string;
  exampleVi: string;
}

export interface StrokeBasicItem {
  nameZh: string;
  nameVi: string;
  symbol: string;
  directionVi: string;
  sampleChar: string;
}

export interface RadicalBasicItem {
  radical: string;
  nameVi: string;
  meaningVi: string;
  examples: Array<{ zh: string; pinyin: string; vi: string }>;
}

export interface SurvivalPhrase {
  categoryVi: string;
  zh: string;
  pinyin: string;
  vi: string;
}

export const PINYIN_INITIALS: PinyinSoundItem[] = [
  { symbol: 'b', group: 'Âm hai môi', sampleChar: '波', samplePinyin: 'bō', viGuide: 'Giống "p" nhẹ không bật hơi (không rung như "b" Việt)' },
  { symbol: 'p', group: 'Âm hai môi', sampleChar: '坡', samplePinyin: 'pō', viGuide: 'Đọc "p" bật luồng hơi mạnh ra ngoài' },
  { symbol: 'm', group: 'Âm hai môi', sampleChar: '摸', samplePinyin: 'mō', viGuide: 'Giống âm "m" tiếng Việt' },
  { symbol: 'f', group: 'Âm môi răng', sampleChar: '佛', samplePinyin: 'fó', viGuide: 'Giống âm "ph" tiếng Việt' },
  { symbol: 'd', group: 'Đầu lưỡi giữa', sampleChar: '得', samplePinyin: 'dé', viGuide: 'Giống "t" nhẹ tiếng Việt, không bật hơi' },
  { symbol: 't', group: 'Đầu lưỡi giữa', sampleChar: '特', samplePinyin: 'tè', viGuide: 'Giống "th" bật hơi mạnh hơn một chút' },
  { symbol: 'n', group: 'Đầu lưỡi giữa', sampleChar: '呢', samplePinyin: 'ne', viGuide: 'Giống âm "n" tiếng Việt' },
  { symbol: 'l', group: 'Đầu lưỡi giữa', sampleChar: '乐', samplePinyin: 'lè', viGuide: 'Giống âm "l" tiếng Việt' },
  { symbol: 'g', group: 'Cuống lưỡi', sampleChar: '哥', samplePinyin: 'gē', viGuide: 'Giống âm "c/k" tiếng Việt, không bật hơi' },
  { symbol: 'k', group: 'Cuống lưỡi', sampleChar: '科', samplePinyin: 'kē', viGuide: 'Giống âm "kh" bật hơi mạnh từ cuống họng' },
  { symbol: 'h', group: 'Cuống lưỡi', sampleChar: '喝', samplePinyin: 'hē', viGuide: 'Giữa "h" và "kh" nhẹ' },
  { symbol: 'j', group: 'Mặt lưỡi', sampleChar: '鸡', samplePinyin: 'jī', viGuide: 'Giống "ch" nhẹ miệng dẹt, không bật hơi' },
  { symbol: 'q', group: 'Mặt lưỡi', sampleChar: '七', samplePinyin: 'qī', viGuide: 'Giống "ch" bật hơi mạnh, đầu lưỡi chạm răng dưới' },
  { symbol: 'x', group: 'Mặt lưỡi', sampleChar: '西', samplePinyin: 'xī', viGuide: 'Giống "x" nhẹ, miệng dẹt như đang mỉm cười' },
  { symbol: 'zh', group: 'Uốn lưỡi', sampleChar: '知', samplePinyin: 'zhī', viGuide: 'Cong đầu lưỡi lên vòm miệng, đọc "tr" không bật hơi' },
  { symbol: 'ch', group: 'Uốn lưỡi', sampleChar: '吃', samplePinyin: 'chī', viGuide: 'Cong lưỡi giống "zh" nhưng bật hơi mạnh' },
  { symbol: 'sh', group: 'Uốn lưỡi', sampleChar: '师', samplePinyin: 'shī', viGuide: 'Cong lưỡi đọc "s" nặng (như "s" miền Trung/Nam)' },
  { symbol: 'r', group: 'Uốn lưỡi', sampleChar: '日', samplePinyin: 'rì', viGuide: 'Cong lưỡi đọc gần như "gi/r" nhẹ, không rung mạnh' },
  { symbol: 'z', group: 'Đầu lưỡi thẳng', sampleChar: '资', samplePinyin: 'zī', viGuide: 'Đầu lưỡi thẳng chạm kẽ răng, đọc "ch/tr" dẹt không bật hơi' },
  { symbol: 'c', group: 'Đầu lưỡi thẳng', sampleChar: '次', samplePinyin: 'cì', viGuide: 'Đầu lưỡi thẳng, bật hơi mạnh như "x/tx"' },
  { symbol: 's', group: 'Đầu lưỡi thẳng', sampleChar: '思', samplePinyin: 'sī', viGuide: 'Giống âm "x" nhẹ, lưỡi đặt thẳng' },
];

export const PINYIN_FINALS: PinyinSoundItem[] = [
  { symbol: 'a', group: 'Vận mẫu đơn', sampleChar: '阿', samplePinyin: 'ā', viGuide: 'Đọc như "a" mở rộng miệng' },
  { symbol: 'o', group: 'Vận mẫu đơn', sampleChar: '喔', samplePinyin: 'ō', viGuide: 'Đọc tròn môi như "ua/ô"' },
  { symbol: 'e', group: 'Vận mẫu đơn', sampleChar: '鹅', samplePinyin: 'é', viGuide: 'Đọc giữa "ơ" và "ưa"' },
  { symbol: 'i', group: 'Vận mẫu đơn', sampleChar: '衣', samplePinyin: 'yī', viGuide: 'Đọc "i" (sau z/c/s/zh/ch/sh/r đọc gần "ư")' },
  { symbol: 'u', group: 'Vận mẫu đơn', sampleChar: '乌', samplePinyin: 'wū', viGuide: 'Tròn môi đọc "u"' },
  { symbol: 'ü', group: 'Vận mẫu đơn', sampleChar: '鱼', samplePinyin: 'yú', viGuide: 'Miệng tròn như đọc "u" nhưng phát ra âm "uy/i"' },
  { symbol: 'ai', group: 'Vận mẫu kép', sampleChar: '爱', samplePinyin: 'ài', viGuide: 'Giống "ai" tiếng Việt' },
  { symbol: 'ei', group: 'Vận mẫu kép', sampleChar: '杯', samplePinyin: 'bēi', viGuide: 'Giống "ây" tiếng Việt' },
  { symbol: 'ao', group: 'Vận mẫu kép', sampleChar: '好', samplePinyin: 'hǎo', viGuide: 'Giống "ao" tiếng Việt' },
  { symbol: 'ou', group: 'Vận mẫu kép', sampleChar: '口', samplePinyin: 'kǒu', viGuide: 'Giống "âu" tròn môi' },
  { symbol: 'ia', group: 'Nhóm i-', sampleChar: '家', samplePinyin: 'jiā', viGuide: 'Đọc lướt nhanh "i-a"' },
  { symbol: 'ie', group: 'Nhóm i-', sampleChar: '姐', samplePinyin: 'jiě', viGuide: 'Đọc như "i-ê"' },
  { symbol: 'iao', group: 'Nhóm i-', sampleChar: '小', samplePinyin: 'xiǎo', viGuide: 'Đọc lướt "i-ao"' },
  { symbol: 'iu', group: 'Nhóm i-', sampleChar: '六', samplePinyin: 'liù', viGuide: 'Viết tắt của iou → đọc "i-âu"' },
  { symbol: 'ua', group: 'Nhóm u-', sampleChar: '花', samplePinyin: 'huā', viGuide: 'Đọc như "oa"' },
  { symbol: 'uo', group: 'Nhóm u-', sampleChar: '国', samplePinyin: 'guó', viGuide: 'Đọc như "ua/uô"' },
  { symbol: 'uai', group: 'Nhóm u-', sampleChar: '快', samplePinyin: 'kuài', viGuide: 'Đọc như "oai"' },
  { symbol: 'ui', group: 'Nhóm u-', sampleChar: '水', samplePinyin: 'shuǐ', viGuide: 'Viết tắt của uei → đọc "uây"' },
  { symbol: 'üe', group: 'Nhóm ü-', sampleChar: '月', samplePinyin: 'yuè', viGuide: 'Đọc "uy-ê" tròn môi' },
  { symbol: 'er', group: 'Âm cong lưỡi', sampleChar: '二', samplePinyin: 'èr', viGuide: 'Đọc "ơ" rồi cong đầu lưỡi lên' },
  { symbol: 'an', group: 'Vận mẫu mũi -n', sampleChar: '安', samplePinyin: 'ān', viGuide: 'Giống "an" tiếng Việt' },
  { symbol: 'en', group: 'Vận mẫu mũi -n', sampleChar: '门', samplePinyin: 'mén', viGuide: 'Giống "ân" tiếng Việt' },
  { symbol: 'in', group: 'Vận mẫu mũi -n', sampleChar: '心', samplePinyin: 'xīn', viGuide: 'Giống "in" tiếng Việt' },
  { symbol: 'un', group: 'Vận mẫu mũi -n', sampleChar: '春', samplePinyin: 'chūn', viGuide: 'Đọc "uân"' },
  { symbol: 'ün', group: 'Vận mẫu mũi -n', sampleChar: '云', samplePinyin: 'yún', viGuide: 'Đọc "uyn" tròn môi' },
  { symbol: 'ian', group: 'Vận mẫu mũi -n', sampleChar: '天', samplePinyin: 'tiān', viGuide: 'Đọc gần như "i-en" (không phải "i-an")' },
  { symbol: 'uan', group: 'Vận mẫu mũi -n', sampleChar: '玩', samplePinyin: 'wán', viGuide: 'Đọc như "oan"' },
  { symbol: 'üan', group: 'Vận mẫu mũi -n', sampleChar: '远', samplePinyin: 'yuǎn', viGuide: 'Đọc "uyên" tròn môi' },
  { symbol: 'ang', group: 'Vận mẫu mũi -ng', sampleChar: '方', samplePinyin: 'fāng', viGuide: 'Giống "ang" ngân cuống họng' },
  { symbol: 'eng', group: 'Vận mẫu mũi -ng', sampleChar: '风', samplePinyin: 'fēng', viGuide: 'Giống "âng" ngân sâu' },
  { symbol: 'ing', group: 'Vận mẫu mũi -ng', sampleChar: '明', samplePinyin: 'míng', viGuide: 'Giống "inh" ngân nhẹ' },
  { symbol: 'ong', group: 'Vận mẫu mũi -ng', sampleChar: '东', samplePinyin: 'dōng', viGuide: 'Giống "ung" tròn môi' },
  { symbol: 'iang', group: 'Vận mẫu mũi -ng', sampleChar: '想', samplePinyin: 'xiǎng', viGuide: 'Đọc lướt "i-ang"' },
  { symbol: 'uang', group: 'Vận mẫu mũi -ng', sampleChar: '黄', samplePinyin: 'huáng', viGuide: 'Đọc như "oang"' },
  { symbol: 'iong', group: 'Vận mẫu mũi -ng', sampleChar: '熊', samplePinyin: 'xióng', viGuide: 'Đọc "i-ung"' },
  { symbol: 'ueng', group: 'Vận mẫu mũi -ng', sampleChar: '翁', samplePinyin: 'wēng', viGuide: 'Đọc "uâng"' },
];

export const TONE_RULES: ToneRuleItem[] = [
  {
    tone: 1,
    nameVi: 'Thanh 1 (Âm bình)',
    pitch: '55',
    contourVi: 'Cao, ngang và đều giọng — như hát một nốt cao giữ nguyên không hạ.',
    exampleChar: '妈',
    examplePinyin: 'mā',
    exampleVi: 'mẹ',
  },
  {
    tone: 2,
    nameVi: 'Thanh 2 (Dương bình)',
    pitch: '35',
    contourVi: 'Đi thẳng từ trung bình lên cao — gần giống dấu sắc/hỏi kéo lên khi ngạc nhiên "Hả?".',
    exampleChar: '麻',
    examplePinyin: 'má',
    exampleVi: 'cây gai / tê',
  },
  {
    tone: 3,
    nameVi: 'Thanh 3 (Thượng thanh)',
    pitch: '214',
    contourVi: 'Hạ xuống thấp nhất rồi vòng lên — trong câu nói tự nhiên thường chỉ đọc nửa trầm (21).',
    exampleChar: '马',
    examplePinyin: 'mǎ',
    exampleVi: 'con ngựa',
  },
  {
    tone: 4,
    nameVi: 'Thanh 4 (Khứ thanh)',
    pitch: '51',
    contourVi: 'Rơi mạnh, nhanh và dứt khoát từ đỉnh cao xuống đáy — như ra lệnh ngắn gọn.',
    exampleChar: '骂',
    examplePinyin: 'mà',
    exampleVi: 'mắng',
  },
  {
    tone: 5,
    nameVi: 'Thanh nhẹ (Khinh thanh)',
    pitch: '·',
    contourVi: 'Đọc rất nhẹ, ngắn và không dấu, độ cao tùy thuộc thanh đứng ngay trước nó.',
    exampleChar: '吗',
    examplePinyin: 'ma',
    exampleVi: 'trợ từ nghi vấn ("không?")',
  },
];

export const TONE_SANDHI_RULES = [
  {
    titleVi: '1. Biến điệu hai Thanh 3 đi liền nhau',
    formula: 'Thanh 3 + Thanh 3 → Thanh 2 + Thanh 3',
    exampleZh: '你好',
    writtenPinyin: 'nǐ hǎo',
    spokenPinyin: 'ní hǎo',
    vi: 'Xin chào (viết vẫn giữ nǐ hǎo nhưng miệng đọc ní hǎo)',
  },
  {
    titleVi: '2. Biến điệu chữ 不 (bù — không)',
    formula: '不 + Thanh 4 → bú + Thanh 4',
    exampleZh: '不是 / 不对',
    writtenPinyin: 'bù shì / bù duì',
    spokenPinyin: 'bú shì / bú duì',
    vi: 'Không phải / Không đúng (trước thanh 1, 2, 3 vẫn đọc bù)',
  },
  {
    titleVi: '3. Biến điệu chữ 一 (yī — một)',
    formula: '一 + Thanh 4 → yí · 一 + Thanh 1/2/3 → yì',
    exampleZh: '一个 / 一起',
    writtenPinyin: 'yī gè / yī qǐ',
    spokenPinyin: 'yí gè / yì qǐ',
    vi: 'Một cái / Cùng nhau (đếm số 1-2-3 vẫn đọc yī)',
  },
];

export const BASIC_STROKES: StrokeBasicItem[] = [
  { nameZh: '横 (héng)', nameVi: 'Nét Ngang', symbol: '一', directionVi: 'Kéo thẳng từ trái sang phải', sampleChar: '三' },
  { nameZh: '竖 (shù)', nameVi: 'Nét Sổ', symbol: '丨', directionVi: 'Kéo thẳng từ trên xuống dưới', sampleChar: '十' },
  { nameZh: '撇 (piě)', nameVi: 'Nét Phẩy', symbol: '丿', directionVi: 'Kéo cong từ trên phải xuống dưới trái', sampleChar: '人' },
  { nameZh: '捺 (nà)', nameVi: 'Nét Mác', symbol: '㇏', directionVi: 'Kéo từ trên trái xuống dưới phải, nhấn nhẹ cuối nét', sampleChar: '大' },
  { nameZh: '点 (diǎn)', nameVi: 'Nét Chấm', symbol: '丶', directionVi: 'Chấm ngắn từ trên xuống dưới phải', sampleChar: '六' },
  { nameZh: '提 (tí)', nameVi: 'Nét Hất', symbol: '㇀', directionVi: 'Hất nhanh từ dưới trái lên trên phải', sampleChar: '我' },
  { nameZh: '折 (zhé)', nameVi: 'Nét Gập', symbol: '𠃍', directionVi: 'Gập góc liền mạch không nhấc bút', sampleChar: '口' },
  { nameZh: '钩 (gōu)', nameVi: 'Nét Móc', symbol: '亅', directionVi: 'Móc nhẹ ở cuối nét sổ/ngang', sampleChar: '小' },
];

export const STROKE_ORDER_RULES = [
  '1. Ngang trước, Sổ sau (十, 干)',
  '2. Phẩy trước, Mác sau (人, 八, 大)',
  '3. Trên trước, Dưới sau (三, 二)',
  '4. Trái trước, Phải sau (好, 明)',
  '5. Ngoài trước, Trong sau (月, 问)',
  '6. Vào trước, Đóng sau (回, 国 — nét đáy đóng cuối cùng)',
  '7. Giữa trước, Hai bên sau (小, 水, 永)',
];

export const ESSENTIAL_RADICALS: RadicalBasicItem[] = [
  { radical: '亻', nameVi: 'Nhân đứng', meaningVi: 'Con người, hành động của người', examples: [{ zh: '你', pinyin: 'nǐ', vi: 'bạn' }, { zh: '他', pinyin: 'tā', vi: 'anh ấy' }, { zh: '休', pinyin: 'xiū', vi: 'nghỉ ngơi' }] },
  { radical: '口', nameVi: 'Bộ Khẩu', meaningVi: 'Miệng, ăn uống, nói năng', examples: [{ zh: '吃', pinyin: 'chī', vi: 'ăn' }, { zh: '喝', pinyin: 'hē', vi: 'uống' }, { zh: '叫', pinyin: 'jiào', vi: 'gọi' }] },
  { radical: '女', nameVi: 'Bộ Nữ', meaningVi: 'Phụ nữ, gia đình, sự tốt đẹp', examples: [{ zh: '妈', pinyin: 'mā', vi: 'mẹ' }, { zh: '姐', pinyin: 'jiě', vi: 'chị gái' }, { zh: '好', pinyin: 'hǎo', vi: 'tốt' }] },
  { radical: '氵', nameVi: 'Ba chấm thủy', meaningVi: 'Nước, chất lỏng, sông biển', examples: [{ zh: '河', pinyin: 'hé', vi: 'sông' }, { zh: '海', pinyin: 'hǎi', vi: 'biển' }, { zh: '洗', pinyin: 'xǐ', vi: 'rửa/giặt' }] },
  { radical: '火', nameVi: 'Bộ Hỏa', meaningVi: 'Lửa, nóng, nấu nướng', examples: [{ zh: '热', pinyin: 'rè', vi: 'nóng' }, { zh: '灯', pinyin: 'dēng', vi: 'đèn' }, { zh: '烧', pinyin: 'shāo', vi: 'đốt/sốt' }] },
  { radical: '木', nameVi: 'Bộ Mộc', meaningVi: 'Cây cối, đồ gỗ', examples: [{ zh: '树', pinyin: 'shù', vi: 'cây' }, { zh: '桌', pinyin: 'zhuō', vi: 'cái bàn' }, { zh: '杯', pinyin: 'bēi', vi: 'cái cốc' }] },
  { radical: '艹', nameVi: 'Thảo đầu', meaningVi: 'Cỏ, hoa, rau củ, thực vật', examples: [{ zh: '花', pinyin: 'huā', vi: 'hoa' }, { zh: '茶', pinyin: 'chá', vi: 'trà' }, { zh: '菜', pinyin: 'cài', vi: 'rau/món ăn' }] },
  { radical: '扌', nameVi: 'Tài gảy (Thủ)', meaningVi: 'Bàn tay, động tác dùng tay', examples: [{ zh: '打', pinyin: 'dǎ', vi: 'đánh/gọi' }, { zh: '找', pinyin: 'zhǎo', vi: 'tìm' }, { zh: '把', pinyin: 'bǎ', vi: 'cầm/nắm' }] },
  { radical: '讠', nameVi: 'Bộ Ngôn', meaningVi: 'Lời nói, ngôn ngữ, hỏi đáp', examples: [{ zh: '说', pinyin: 'shuō', vi: 'nói' }, { zh: '话', pinyin: 'huà', vi: 'lời nói' }, { zh: '请', pinyin: 'qǐng', vi: 'mời' }] },
  { radical: '忄', nameVi: 'Tâm đứng', meaningVi: 'Tâm trạng, cảm xúc, suy nghĩ', examples: [{ zh: '忙', pinyin: 'máng', vi: 'bận' }, { zh: '快', pinyin: 'kuài', vi: 'nhanh/vui' }, { zh: '怕', pinyin: 'pà', vi: 'sợ' }] },
  { radical: '心', nameVi: 'Bộ Tâm', meaningVi: 'Trái tim, tình cảm, ý chí', examples: [{ zh: '想', pinyin: 'xiǎng', vi: 'nghĩ/nhớ' }, { zh: '忘', pinyin: 'wàng', vi: 'quên' }, { zh: '您', pinyin: 'nín', vi: 'ngài' }] },
  { radical: '日', nameVi: 'Bộ Nhật', meaningVi: 'Mặt trời, thời gian, ánh sáng', examples: [{ zh: '明', pinyin: 'míng', vi: 'sáng/mai' }, { zh: '早', pinyin: 'zǎo', vi: 'sớm' }, { zh: '时', pinyin: 'shí', vi: 'giờ' }] },
  { radical: '月', nameVi: 'Bộ Nguyệt / Nhục', meaningVi: 'Mặt trăng hoặc bộ phận cơ thể', examples: [{ zh: '期', pinyin: 'qī', vi: 'kỳ/tuần' }, { zh: '脚', pinyin: 'jiǎo', vi: 'chân' }, { zh: '胖', pinyin: 'pàng', vi: 'béo' }] },
  { radical: '土', nameVi: 'Bộ Thổ', meaningVi: 'Đất đai, địa điểm, xây dựng', examples: [{ zh: '地', pinyin: 'dì', vi: 'đất' }, { zh: '坐', pinyin: 'zuò', vi: 'ngồi' }, { zh: '城', pinyin: 'chéng', vi: 'thành phố' }] },
  { radical: '钅', nameVi: 'Bộ Kim', meaningVi: 'Kim loại, tiền bạc', examples: [{ zh: '钱', pinyin: 'qián', vi: 'tiền' }, { zh: '银', pinyin: 'yín', vi: 'bạc' }, { zh: '钟', pinyin: 'zhōng', vi: 'đồng hồ' }] },
  { radical: '宀', nameVi: 'Miên (Mái nhà)', meaningVi: 'Nhà cửa, không gian bên trong', examples: [{ zh: '家', pinyin: 'jiā', vi: 'nhà' }, { zh: '安', pinyin: 'ān', vi: 'yên ổn' }, { zh: '客', pinyin: 'kè', vi: 'khách' }] },
  { radical: '辶', nameVi: 'Quai xước', meaningVi: 'Đi lại, di chuyển, khoảng cách', examples: [{ zh: '远', pinyin: 'yuǎn', vi: 'xa' }, { zh: '近', pinyin: 'jìn', vi: 'gần' }, { zh: '送', pinyin: 'sòng', vi: 'tiễn/tặng' }] },
  { radical: '足', nameVi: 'Bộ Túc', meaningVi: 'Bàn chân, chạy nhảy, đường đi', examples: [{ zh: '跑', pinyin: 'pǎo', vi: 'chạy' }, { zh: '路', pinyin: 'lù', vi: 'con đường' }, { zh: '跳', pinyin: 'tiào', vi: 'nhảy' }] },
  { radical: '目', nameVi: 'Bộ Mục', meaningVi: 'Đôi mắt, nhìn ngắm, ngủ', examples: [{ zh: '看', pinyin: 'kàn', vi: 'nhìn' }, { zh: '睡', pinyin: 'shuì', vi: 'ngủ' }, { zh: '眼', pinyin: 'yǎn', vi: 'mắt' }] },
  { radical: '饣', nameVi: 'Bộ Thực', meaningVi: 'Đồ ăn, đói no, bữa cơm', examples: [{ zh: '饭', pinyin: 'fàn', vi: 'cơm' }, { zh: '饿', pinyin: 'è', vi: 'đói' }, { zh: '饱', pinyin: 'bǎo', vi: 'no' }] },
  { radical: '衤', nameVi: 'Bộ Y', meaningVi: 'Quần áo, vải vóc', examples: [{ zh: '衬', pinyin: 'chèn', vi: 'áo sơ mi' }, { zh: '裙', pinyin: 'qún', vi: 'váy' }, { zh: '裤', pinyin: 'kù', vi: 'quần' }] },
  { radical: '车', nameVi: 'Bộ Xa', meaningVi: 'Xe cộ, vận chuyển', examples: [{ zh: '辆', pinyin: 'liàng', vi: 'chiếc (xe)' }, { zh: '轻', pinyin: 'qīng', vi: 'nhẹ' }, { zh: '较', pinyin: 'jiào', vi: 'so sánh' }] },
  { radical: '雨', nameVi: 'Bộ Vũ', meaningVi: 'Mưa, tuyết, hiện tượng thời tiết', examples: [{ zh: '雪', pinyin: 'xuě', vi: 'tuyết' }, { zh: '云', pinyin: 'yún', vi: 'mây' }, { zh: '电', pinyin: 'diàn', vi: 'điện' }] },
  { radical: '疒', nameVi: 'Bộ Nạch', meaningVi: 'Bệnh tật, đau ốm', examples: [{ zh: '病', pinyin: 'bìng', vi: 'bệnh' }, { zh: '疼', pinyin: 'téng', vi: 'đau' }, { zh: '瘦', pinyin: 'shòu', vi: 'gầy' }] },
  { radical: '犭', nameVi: 'Khuyển đứng', meaningVi: 'Động vật bốn chân', examples: [{ zh: '猫', pinyin: 'māo', vi: 'mèo' }, { zh: '狗', pinyin: 'gǒu', vi: 'chó' }, { zh: '猪', pinyin: 'zhū', vi: 'lợn' }] },
  { radical: '纟', nameVi: 'Mịch (Sợi tơ)', meaningVi: 'Sợi chỉ, màu sắc, kết nối', examples: [{ zh: '红', pinyin: 'hóng', vi: 'đỏ' }, { zh: '绿', pinyin: 'lǜ', vi: 'xanh lá' }, { zh: '给', pinyin: 'gěi', vi: 'cho' }] },
  { radical: '竹', nameVi: 'Bộ Trúc', meaningVi: 'Tre trúc, bút, đồ đan lát', examples: [{ zh: '笔', pinyin: 'bǐ', vi: 'cây bút' }, { zh: '筷', pinyin: 'kuài', vi: 'đũa' }, { zh: '笑', pinyin: 'xiào', vi: 'cười' }] },
  { radical: '贝', nameVi: 'Bộ Bối', meaningVi: 'Vỏ sò cổ → tiền bạc, giá trị', examples: [{ zh: '买', pinyin: 'mǎi', vi: 'mua' }, { zh: '贵', pinyin: 'guì', vi: 'đắt' }, { zh: '费', pinyin: 'fèi', vi: 'chi phí' }] },
  { radical: '门', nameVi: 'Bộ Môn', meaningVi: 'Cánh cửa, không gian', examples: [{ zh: '问', pinyin: 'wèn', vi: 'hỏi' }, { zh: '间', pinyin: 'jiān', vi: 'gian phòng' }, { zh: '闻', pinyin: 'wén', vi: 'nghe/tin' }] },
  { radical: '山', nameVi: 'Bộ Sơn', meaningVi: 'Núi non, địa hình', examples: [{ zh: '岁', pinyin: 'suì', vi: 'tuổi' }, { zh: '岛', pinyin: 'dǎo', vi: 'hòn đảo' }, { zh: '岸', pinyin: 'àn', vi: 'bờ' }] },
  { radical: '广', nameVi: 'Bộ Nghiễm', meaningVi: 'Mái hiên, cửa tiệm, không gian rộng', examples: [{ zh: '店', pinyin: 'diàn', vi: 'cửa hàng' }, { zh: '床', pinyin: 'chuáng', vi: 'giường' }, { zh: '座', pinyin: 'zuò', vi: 'chỗ ngồi' }] },
  { radical: '阝', nameVi: 'Phụ / Ấp', meaningVi: 'Bên trái: gò đồi · Bên phải: vùng đất', examples: [{ zh: '院', pinyin: 'yuàn', vi: 'viện/sân' }, { zh: '阳', pinyin: 'yáng', vi: 'mặt trời' }, { zh: '都', pinyin: 'dōu', vi: 'đều/đô thị' }] },
  { radical: '力', nameVi: 'Bộ Lực', meaningVi: 'Sức mạnh, nỗ lực, hành động', examples: [{ zh: '办', pinyin: 'bàn', vi: 'làm/xử lý' }, { zh: '努', pinyin: 'nǔ', vi: 'nỗ lực' }, { zh: '动', pinyin: 'dòng', vi: 'chuyển động' }] },
  { radical: '刀', nameVi: 'Bộ Đao (刂)', meaningVi: 'Con dao, cắt, chia tách', examples: [{ zh: '分', pinyin: 'fēn', vi: 'chia/phút' }, { zh: '到', pinyin: 'dào', vi: 'đến' }, { zh: '别', pinyin: 'bié', vi: 'đừng/khác' }] },
  { radical: '王', nameVi: 'Bộ Ngọc (Vương)', meaningVi: 'Ngọc quý, sự đẹp đẽ', examples: [{ zh: '玩', pinyin: 'wán', vi: 'chơi' }, { zh: '现', pinyin: 'xiàn', vi: 'hiện tại' }, { zh: '班', pinyin: 'bān', vi: 'lớp/ca làm' }] },
  { radical: '石', nameVi: 'Bộ Thạch', meaningVi: 'Đá, cứng rắn', examples: [{ zh: '碗', pinyin: 'wǎn', vi: 'cái bát' }, { zh: '破', pinyin: 'pò', vi: 'vỡ' }, { zh: '研', pinyin: 'yán', vi: 'nghiên cứu' }] },
  { radical: '禾', nameVi: 'Bộ Hòa', meaningVi: 'Lúa mạ, mùa màng, nông nghiệp', examples: [{ zh: '秋', pinyin: 'qiū', vi: 'mùa thu' }, { zh: '种', pinyin: 'zhǒng', vi: 'loại/trồng' }, { zh: '科', pinyin: 'kē', vi: 'khoa học' }] },
  { radical: '米', nameVi: 'Bộ Mễ', meaningVi: 'Gạo, ngũ cốc, thức ăn ngọt', examples: [{ zh: '糖', pinyin: 'táng', vi: 'đường/kẹo' }, { zh: '粉', pinyin: 'fěn', vi: 'bột/hồng' }, { zh: '糕', pinyin: 'gāo', vi: 'bánh ngọt' }] },
  { radical: '耳', nameVi: 'Bộ Nhĩ', meaningVi: 'Đôi tai, lắng nghe', examples: [{ zh: '听', pinyin: 'tīng', vi: 'nghe' }, { zh: '联', pinyin: 'lián', vi: 'liên hệ' }, { zh: '职', pinyin: 'zhí', vi: 'nghề nghiệp' }] },
  { radical: '马', nameVi: 'Bộ Mã', meaningVi: 'Con ngựa, chạy nhanh, thi cử', examples: [{ zh: '骑', pinyin: 'qí', vi: 'cưỡi/đạp xe' }, { zh: '验', pinyin: 'yàn', vi: 'kiểm nghiệm' }, { zh: '驾', pinyin: 'jià', vi: 'lái xe' }] },
];

export const SURVIVAL_PHRASES: SurvivalPhrase[] = [
  { categoryVi: 'Chào hỏi', zh: '你好！', pinyin: 'Nǐ hǎo!', vi: 'Xin chào!' },
  { categoryVi: 'Chào hỏi', zh: '您好！请问您贵姓？', pinyin: 'Nín hǎo! Qǐngwèn nín guìxìng?', vi: 'Xin chào ngài! Xin hỏi quý danh của ngài?' },
  { categoryVi: 'Chào hỏi', zh: '早上好！', pinyin: 'Zǎoshang hǎo!', vi: 'Chào buổi sáng!' },
  { categoryVi: 'Chào hỏi', zh: '晚上好！', pinyin: 'Wǎnshang hǎo!', vi: 'Chào buổi tối!' },
  { categoryVi: 'Chào hỏi', zh: '再见！明天见！', pinyin: 'Zàijiàn! Míngtiān jiàn!', vi: 'Tạm biệt! Hẹn gặp ngày mai!' },
  { categoryVi: 'Giới thiệu', zh: '我叫小明，我是越南人。', pinyin: 'Wǒ jiào Xiǎomíng, wǒ shì Yuènán rén.', vi: 'Mình tên Tiểu Minh, mình là người Việt Nam.' },
  { categoryVi: 'Giới thiệu', zh: '很高兴认识你！', pinyin: 'Hěn gāoxìng rènshi nǐ!', vi: 'Rất vui được làm quen với bạn!' },
  { categoryVi: 'Giới thiệu', zh: '我在学习汉语。', pinyin: 'Wǒ zài xuéxí Hànyǔ.', vi: 'Mình đang học tiếng Trung.' },
  { categoryVi: 'Lịch sự', zh: '谢谢你！', pinyin: 'Xièxie nǐ!', vi: 'Cảm ơn bạn!' },
  { categoryVi: 'Lịch sự', zh: '不客气！', pinyin: 'Bú kèqi!', vi: 'Không có gì!' },
  { categoryVi: 'Lịch sự', zh: '对不起！', pinyin: 'Duìbuqǐ!', vi: 'Xin lỗi!' },
  { categoryVi: 'Lịch sự', zh: '没关系！', pinyin: 'Méi guānxi!', vi: 'Không sao đâu!' },
  { categoryVi: 'Lịch sự', zh: '请等一下。', pinyin: 'Qǐng děng yíxià.', vi: 'Xin vui lòng đợi một chút.' },
  { categoryVi: 'Học tập', zh: '我听不懂，请再说一遍。', pinyin: 'Wǒ tīng bù dǒng, qǐng zài shuō yí biàn.', vi: 'Mình nghe không hiểu, làm ơn nói lại lần nữa.' },
  { categoryVi: 'Học tập', zh: '请说慢一点儿。', pinyin: 'Qǐng shuō màn yìdiǎnr.', vi: 'Làm ơn nói chậm lại một chút.' },
  { categoryVi: 'Học tập', zh: '这个用汉语怎么说？', pinyin: 'Zhège yòng Hànyǔ zěnme shuō?', vi: 'Cái này nói bằng tiếng Trung như thế nào?' },
  { categoryVi: 'Học tập', zh: '这是什么意思？', pinyin: 'Zhè shì shénme yìsi?', vi: 'Cái này có nghĩa là gì?' },
  { categoryVi: 'Ăn uống', zh: '我想喝一杯冰奶茶。', pinyin: 'Wǒ xiǎng hē yì bēi bīng nǎichá.', vi: 'Mình muốn uống một cốc trà sữa đá.' },
  { categoryVi: 'Ăn uống', zh: '请给我菜单。', pinyin: 'Qǐng gěi wǒ càidān.', vi: 'Làm ơn cho tôi xem thực đơn.' },
  { categoryVi: 'Ăn uống', zh: '不要太辣。', pinyin: 'Bú yào tài là.', vi: 'Đừng cay quá nhé.' },
  { categoryVi: 'Ăn uống', zh: '服务员，买单！', pinyin: 'Fúwùyuán, mǎidān!', vi: 'Phục vụ ơi, tính tiền!' },
  { categoryVi: 'Mua sắm', zh: '这个多少钱？', pinyin: 'Zhège duōshao qián?', vi: 'Cái này bao nhiêu tiền?' },
  { categoryVi: 'Mua sắm', zh: '太贵了，可以便宜一点儿吗？', pinyin: 'Tài guì le, kěyǐ piányi yìdiǎnr ma?', vi: 'Đắt quá, bớt một chút được không?' },
  { categoryVi: 'Mua sắm', zh: '我要这个。', pinyin: 'Wǒ yào zhège.', vi: 'Tôi lấy cái này.' },
  { categoryVi: 'Mua sắm', zh: '可以用手机支付吗？', pinyin: 'Kěyǐ yòng shǒujī zhīfù ma?', vi: 'Có thể thanh toán bằng điện thoại không?' },
  { categoryVi: 'Hỏi đường', zh: '请问，洗手间在哪里？', pinyin: 'Qǐngwèn, xǐshǒujiān zài nǎlǐ?', vi: 'Xin hỏi nhà vệ sinh ở đâu ạ?' },
  { categoryVi: 'Hỏi đường', zh: '请问，地铁站怎么走？', pinyin: 'Qǐngwèn, dìtiězhàn zěnme zǒu?', vi: 'Xin hỏi đi ra ga tàu điện ngầm như thế nào?' },
  { categoryVi: 'Hỏi đường', zh: '离这里远吗？', pinyin: 'Lí zhèlǐ yuǎn ma?', vi: 'Cách đây có xa không?' },
  { categoryVi: 'Thời gian', zh: '现在几点了？', pinyin: 'Xiànzài jǐ diǎn le?', vi: 'Bây giờ là mấy giờ rồi?' },
  { categoryVi: 'Khẩn cấp', zh: '请问，你能帮我一下吗？', pinyin: 'Qǐngwèn, nǐ néng bāng wǒ yíxià ma?', vi: 'Xin hỏi, bạn có thể giúp tôi một chút được không?' },
];

