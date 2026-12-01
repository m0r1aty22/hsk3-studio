import type { PlacementQuestion } from '../types/progress';

/**
 * 70-question Adaptive Placement Test Bank covering all 7 HSK vocabulary bands:
 * '1', '2', '3', '4', '5', '6', '7-9' (10 questions/level: 4 vocab, 3 listening, 3 grammar).
 */
export const PLACEMENT_BANK: PlacementQuestion[] = [
  // =========================================================================
  // HSK 1 (A1 — 300 từ cốt lõi & ngữ pháp nền tảng)
  // =========================================================================
  {
    id: 'pl-1-01',
    level: '1',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '明天上午九点，我要去医院____医生。',
    promptPinyin: 'Míngtiān shàngwǔ jiǔ diǎn, wǒ yào qù yīyuàn ____ yīshēng.',
    options: [
      { zh: '看', pinyin: 'kàn' },
      { zh: '喝', pinyin: 'hē' },
      { zh: '住', pinyin: 'zhù' },
      { zh: '坐', pinyin: 'zuò' },
    ],
    correctIndex: 0,
    explanationVi:
      'Trong tiếng Trung, “đi khám bác sĩ” dùng cụm cố định 看医生 (kàn yīshēng).',
  },
  {
    id: 'pl-1-02',
    level: '1',
    skill: 'vocab',
    promptVi: 'Chọn lượng từ đúng điền vào chỗ trống:',
    promptZh: '桌子上有三____汉语书。',
    promptPinyin: 'Zhuōzi shàng yǒu sān ____ Hànyǔ shū.',
    options: [
      { zh: '杯', pinyin: 'bēi' },
      { zh: '本', pinyin: 'běn' },
      { zh: '岁', pinyin: 'suì' },
      { zh: '块', pinyin: 'kuài' },
    ],
    correctIndex: 1,
    explanationVi:
      'Lượng từ chuyên dùng cho sách vở là 本 (běn): 三本汉语书 (ba quyển sách tiếng Hán).',
  },
  {
    id: 'pl-1-03',
    level: '1',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '今天的____很冷，我们不出去了。',
    promptPinyin: 'Jīntiān de ____ hěn lěng, wǒmen bù chūqù le.',
    options: [
      { zh: '水果', pinyin: 'shuǐguǒ' },
      { zh: '名字', pinyin: 'míngzi' },
      { zh: '天气', pinyin: 'tiānqì' },
      { zh: '电脑', pinyin: 'diànnǎo' },
    ],
    correctIndex: 2,
    explanationVi:
      '天气 (tiānqì) nghĩa là “thời tiết”, phù hợp nhất với tính từ 很冷 (rất lạnh).',
  },
  {
    id: 'pl-1-04',
    level: '1',
    skill: 'vocab',
    promptVi: 'Chọn từ tiếng Trung có nghĩa là “buổi tối” để hoàn thành câu:',
    promptZh: '我每天____十点睡觉。',
    promptPinyin: 'Wǒ měitiān ____ shí diǎn shuìjiào.',
    options: [
      { zh: '上午', pinyin: 'shàngwǔ' },
      { zh: '中午', pinyin: 'zhōngwǔ' },
      { zh: '下午', pinyin: 'xiàwǔ' },
      { zh: '晚上', pinyin: 'wǎnshang' },
    ],
    correctIndex: 3,
    explanationVi:
      '晚上 (wǎnshang) nghĩa là “buổi tối”, khớp với hành động 睡觉 (đi ngủ lúc 10 giờ).',
  },
  {
    id: 'pl-1-05',
    level: '1',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và chọn việc người nói muốn làm:',
    audioZh: '今天天气很好，我想和朋友一起去商店买水果。',
    options: [
      { zh: '在家看电视', pinyin: 'zài jiā kàn diànshì', vi: 'Ở nhà xem TV' },
      { zh: '去商店买水果', pinyin: 'qù shāngdiàn mǎi shuǐguǒ', vi: 'Đi cửa hàng mua hoa quả' },
      { zh: '去学校学汉语', pinyin: 'qù xuéxiào xué Hànyǔ', vi: 'Đi trường học tiếng Hán' },
      { zh: '去饭馆吃饭', pinyin: 'qù fànguǎn chīfàn', vi: 'Đi nhà hàng ăn cơm' },
    ],
    correctIndex: 1,
    explanationVi:
      'Người nói cho biết: “我想和朋友一起去商店买水果” (Tôi muốn cùng bạn đi cửa hàng mua hoa quả).',
  },
  {
    id: 'pl-1-06',
    level: '1',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết người nói có mấy người con:',
    audioZh: '我有两个孩子，大儿子今年十岁，小女儿六岁。',
    options: [
      { zh: '一个', pinyin: 'yí gè', vi: 'Một người con' },
      { zh: '三个', pinyin: 'sān gè', vi: 'Ba người con' },
      { zh: '两个', pinyin: 'liǎng gè', vi: 'Hai người con' },
      { zh: '四个', pinyin: 'sì gè', vi: 'Bốn người con' },
    ],
    correctIndex: 2,
    explanationVi:
      'Câu nói nêu rõ “我有两个孩子” (Tôi có hai người con: một con trai lớn 10 tuổi và một con gái nhỏ 6 tuổi).',
  },
  {
    id: 'pl-1-07',
    level: '1',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết người nói đi ga tàu hỏa bằng phương tiện gì:',
    audioZh: '明天下午三点，我坐出租车去火车站。',
    options: [
      { zh: '出租车', pinyin: 'chūzūchē', vi: 'Xe taxi' },
      { zh: '飞机', pinyin: 'fēijī', vi: 'Máy bay' },
      { zh: '自行车', pinyin: 'zìxíngchē', vi: 'Xe đạp' },
      { zh: '火车', pinyin: 'huǒchē', vi: 'Tàu hỏa' },
    ],
    correctIndex: 0,
    explanationVi:
      'Người nói cho biết “坐出租车去火车站” — đi bằng xe taxi (出租车) đến ga tàu hỏa.',
  },
  {
    id: 'pl-1-08',
    level: '1',
    skill: 'grammar',
    promptVi: 'Chọn động từ đúng ngữ pháp để hỏi vị trí của ai đó:',
    promptZh: '请问，王老师____教室里吗？',
    promptPinyin: 'Qǐngwèn, Wáng lǎoshī ____ jiàoshì lǐ ma?',
    options: [
      { zh: '是', pinyin: 'shì' },
      { zh: '有', pinyin: 'yǒu' },
      { zh: '的', pinyin: 'de' },
      { zh: '在', pinyin: 'zài' },
    ],
    correctIndex: 3,
    explanationVi:
      'Biểu thị người hoặc vật ở một địa điểm dùng động từ 在 (zài) theo cấu trúc: Chủ ngữ + 在 + Địa điểm.',
  },
  {
    id: 'pl-1-09',
    level: '1',
    skill: 'grammar',
    promptVi: 'Chọn trợ từ nghi vấn đúng để đặt câu hỏi Có/Không:',
    promptZh: '你是越南人____？',
    promptPinyin: 'Nǐ shì Yuènán rén ____?',
    options: [
      { zh: '的', pinyin: 'de' },
      { zh: '吗', pinyin: 'ma' },
      { zh: '什么', pinyin: 'shénme' },
      { zh: '谁', pinyin: 'shéi' },
    ],
    correctIndex: 1,
    explanationVi:
      'Trợ từ ngữ khí 吗 (ma) đặt ở cuối câu trần thuật để tạo thành câu hỏi xác nhận Có/Không (“Bạn là người Việt Nam phải không?”).',
  },
  {
    id: 'pl-1-10',
    level: '1',
    skill: 'grammar',
    promptVi: 'Chọn dạng phủ định đúng ngữ pháp của động từ 有:',
    promptZh: '对不起，我今天____时间去喝茶。',
    promptPinyin: 'Duìbuqǐ, wǒ jīntiān ____ shíjiān qù hē chá.',
    options: [
      { zh: '不有', pinyin: 'bù yǒu' },
      { zh: '不是', pinyin: 'bú shì' },
      { zh: '没有', pinyin: 'méiyǒu' },
      { zh: '不在', pinyin: 'bú zài' },
    ],
    correctIndex: 2,
    explanationVi:
      'Trong tiếng Trung, dạng phủ định của 有 (có) luôn là 没有 (méiyǒu), tuyệt đối không dùng 不有.',
  },

  // =========================================================================
  // HSK 2 (A2- — 500 từ tích lũy & ngữ pháp giao tiếp hằng ngày)
  // =========================================================================
  {
    id: 'pl-2-01',
    level: '2',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '这件红色的衣服太贵了，能不能____一点儿？',
    promptPinyin: 'Zhè jiàn hóngsè de yīfu tài guì le, néng bù néng ____ yìdiǎnr?',
    options: [
      { zh: '远', pinyin: 'yuǎn' },
      { zh: '快', pinyin: 'kuài' },
      { zh: '便宜', pinyin: 'piányi' },
      { zh: '清楚', pinyin: 'qīngchu' },
    ],
    correctIndex: 2,
    explanationVi:
      '便宜 (piányi — rẻ) trái nghĩa với 贵 (đắt), phù hợp ngữ cảnh mặc cả giá khi mua quần áo.',
  },
  {
    id: 'pl-2-02',
    level: '2',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '下个月我和朋友____去北京旅游。',
    promptPinyin: 'Xià ge yuè wǒ hé péngyou ____ qù Běijīng lǚyóu.',
    options: [
      { zh: '准备', pinyin: 'zhǔnbèi' },
      { zh: '介绍', pinyin: 'jièshào' },
      { zh: '帮助', pinyin: 'bāngzhù' },
      { zh: '休息', pinyin: 'xiūxi' },
    ],
    correctIndex: 0,
    explanationVi:
      '准备 (zhǔnbèi) mang nghĩa “dự định / chuẩn bị” thực hiện một kế hoạch trong tương lai gần.',
  },
  {
    id: 'pl-2-03',
    level: '2',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '小王昨天____了，今天不能来公司上班。',
    promptPinyin: 'Xiǎo Wáng zuótiān ____ le, jīntiān bù néng lái gōngsī shàngbān.',
    options: [
      { zh: '唱歌', pinyin: 'chànggē' },
      { zh: '跑步', pinyin: 'pǎobù' },
      { zh: '游泳', pinyin: 'yóuyǒng' },
      { zh: '生病', pinyin: 'shēngbìng' },
    ],
    correctIndex: 3,
    explanationVi:
      '生病 (shēngbìng — bị ốm/bệnh) giải thích nguyên nhân hôm nay Tiểu Vương không thể đến công ty làm việc.',
  },
  {
    id: 'pl-2-04',
    level: '2',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '谢谢你经常____我学习汉语。',
    promptPinyin: 'Xièxie nǐ jīngcháng ____ wǒ xuéxí Hànyǔ.',
    options: [
      { zh: '告诉', pinyin: 'gàosu' },
      { zh: '帮助', pinyin: 'bāngzhù' },
      { zh: '希望', pinyin: 'xīwàng' },
      { zh: '等待', pinyin: 'děngdài' },
    ],
    correctIndex: 1,
    explanationVi:
      '帮助 (bāngzhù — giúp đỡ) dùng trong cấu trúc 帮助 + Ai + Làm gì (“giúp tôi học tiếng Hán”).',
  },
  {
    id: 'pl-2-05',
    level: '2',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết cuộc họp bắt đầu lúc mấy giờ:',
    audioZh: '现在已经八点半了，我们九点开始开会，大家快一点儿吧。',
    options: [
      { zh: '九点', pinyin: 'jiǔ diǎn', vi: '9 giờ' },
      { zh: '八点半', pinyin: 'bā diǎn bàn', vi: '8 giờ rưỡi' },
      { zh: '九点半', pinyin: 'jiǔ diǎn bàn', vi: '9 giờ rưỡi' },
      { zh: '八点', pinyin: 'bā diǎn', vi: '8 giờ' },
    ],
    correctIndex: 0,
    explanationVi:
      'Hiện tại đã 8 giờ rưỡi (八点半), còn cuộc họp bắt đầu lúc 9 giờ (九点开始开会).',
  },
  {
    id: 'pl-2-06',
    level: '2',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết người nói nhận xét quán mì mới thế nào:',
    audioZh: '学校旁边新开了一家面馆，那里的面条很好吃，而且也不贵。',
    options: [
      { zh: '又贵又不好吃', pinyin: 'yòu guì yòu bù hǎochī', vi: 'Vừa đắt vừa không ngon' },
      { zh: '离学校非常远', pinyin: 'lí xuéxiào fēicháng yuǎn', vi: 'Cách trường rất xa' },
      { zh: '只卖米饭', pinyin: 'zhǐ mài mǐfàn', vi: 'Chỉ bán cơm' },
      { zh: '好吃又不贵', pinyin: 'hǎochī yòu bú guì', vi: 'Vừa ngon vừa không đắt' },
    ],
    correctIndex: 3,
    explanationVi:
      'Người nói khen quán mì mới mở cạnh trường có mì rất ngon (很好吃) mà lại không đắt (也不贵).',
  },
  {
    id: 'pl-2-07',
    level: '2',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết vì sao người nói không đi đá bóng:',
    audioZh: '今天下午我想去踢足球，但是外面下雨了，所以我就在家看书。',
    options: [
      { zh: '他生病了', pinyin: 'tā shēngbìng le', vi: 'Anh ấy bị ốm' },
      { zh: '他要准备考试', pinyin: 'tā yào zhǔnbèi kǎoshì', vi: 'Anh ấy phải ôn thi' },
      { zh: '外面下雨了', pinyin: 'wàimiàn xiàyǔ le', vi: 'Bên ngoài trời mưa' },
      { zh: '朋友没有时间', pinyin: 'péngyou méiyǒu shíjiān', vi: 'Bạn không có thời gian' },
    ],
    correctIndex: 2,
    explanationVi:
      'Người nói cho biết vì bên ngoài trời mưa (外面下雨了) nên anh ấy ở nhà đọc sách thay vì đi đá bóng.',
  },
  {
    id: 'pl-2-08',
    level: '2',
    skill: 'grammar',
    promptVi: 'Chọn cách diễn đạt đúng ngữ pháp trong câu so sánh chữ 比:',
    promptZh: '今天的天气比昨天____。',
    promptPinyin: 'Jīntiān de tiānqì bǐ zuótiān ____.',
    options: [
      { zh: '很热', pinyin: 'hěn rè' },
      { zh: '热得多', pinyin: 'rè de duō' },
      { zh: '非常热', pinyin: 'fēicháng rè' },
      { zh: '真热', pinyin: 'zhēn rè' },
    ],
    correctIndex: 1,
    explanationVi:
      'Trong câu so sánh chữ 比 không dùng 很/非常/真 trước tính từ; muốn nhấn mạnh mức độ chênh lệch lớn phải đặt bổ ngữ sau tính từ như 热得多 hoặc 热多了.',
  },
  {
    id: 'pl-2-09',
    level: '2',
    skill: 'grammar',
    promptVi: 'Chọn trợ từ động thái đúng để diễn tả trải nghiệm “đã từng”:',
    promptZh: '我以前去____两次北京，非常喜欢那里。',
    promptPinyin: 'Wǒ yǐqián qù ____ liǎng cì Běijīng, fēicháng xǐhuan nàlǐ.',
    options: [
      { zh: '着', pinyin: 'zhe' },
      { zh: '得', pinyin: 'de' },
      { zh: '的', pinyin: 'de' },
      { zh: '过', pinyin: 'guo' },
    ],
    correctIndex: 3,
    explanationVi:
      'Trợ từ động thái 过 (guo) đặt sau động từ biểu thị từng có trải nghiệm trong quá khứ (“đã từng đi Bắc Kinh hai lần”).',
  },
  {
    id: 'pl-2-10',
    level: '2',
    skill: 'grammar',
    promptVi: 'Chọn trợ từ kết cấu đúng để dẫn ra bổ ngữ đánh giá mức độ/trình độ:',
    promptZh: '他写汉字写____非常漂亮。',
    promptPinyin: 'Tā xiě Hànzì xiě ____ fēicháng piàoliang.',
    options: [
      { zh: '得', pinyin: 'de' },
      { zh: '的', pinyin: 'de' },
      { zh: '地', pinyin: 'de' },
      { zh: '了', pinyin: 'le' },
    ],
    correctIndex: 0,
    explanationVi:
      'Dùng trợ từ 得 (de) ngay sau động từ để nối với bổ ngữ trạng thái/trình độ (写得非常漂亮 — viết rất đẹp).',
  },

  // =========================================================================
  // HSK 3 (A2–B1 — 1.000 từ tích lũy; 把, 被, 不但…而且, 越…越…, 除了…以外)
  // =========================================================================
  {
    id: 'pl-3-01',
    level: '3',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '刚到新城市工作时，我花了一个多月才慢慢____这里的生活。',
    options: [
      { zh: '照顾' },
      { zh: '习惯' },
      { zh: '担心' },
      { zh: '决定' },
    ],
    correctIndex: 1,
    explanationVi:
      '习惯 (quen với) khi làm động từ có thể mang trực tiếp tân ngữ 这里的生活 (“mất hơn một tháng mới dần quen với cuộc sống nơi đây”).',
  },
  {
    id: 'pl-3-02',
    level: '3',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '虽然每天工作很忙，但爷爷还是坚持早上到公园____身体。',
    options: [
      { zh: '检查' },
      { zh: '关心' },
      { zh: '提高' },
      { zh: '锻炼' },
    ],
    correctIndex: 3,
    explanationVi:
      '锻炼身体 (rèn luyện thân thể / tập thể dục) là kết hợp động-tân cố định rất phổ biến ở HSK 3.',
  },
  {
    id: 'pl-3-03',
    level: '3',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '这个小区的____很安静，周围还有公园和超市，住起来非常方便。',
    options: [
      { zh: '环境' },
      { zh: '成绩' },
      { zh: '爱好' },
      { zh: '办法' },
    ],
    correctIndex: 0,
    explanationVi:
      '环境 (môi trường sống / khung cảnh xung quanh) phù hợp nhất với miêu tả khu dân cư yên tĩnh, tiện nghi.',
  },
  {
    id: 'pl-3-04',
    level: '3',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '最近他每天晚上睡得很晚，白天的学习也受到了____。',
    options: [
      { zh: '欢迎' },
      { zh: '满意' },
      { zh: '影响' },
      { zh: '热情' },
    ],
    correctIndex: 2,
    explanationVi:
      '受到影响 (chịu ảnh hưởng) diễn tả chính xác hệ quả của việc ngủ muộn đối với việc học ban ngày.',
  },
  {
    id: 'pl-3-05',
    level: '3',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết người nói đánh giá căn nhà mới thế nào:',
    audioZh: '我们刚搬进这个小区，新房子虽然离地铁站有点儿远，但又大又亮，全家人都非常满意。',
    options: [
      { zh: '房子太小了，住不下', vi: 'Nhà quá nhỏ, không ở đủ' },
      { zh: '离地铁站非常近', vi: 'Rất gần ga tàu điện ngầm' },
      { zh: '家人不太喜欢新房子', vi: 'Gia đình không thích nhà mới lắm' },
      { zh: '虽然有点儿远，但全家很满意', vi: 'Tuy hơi xa nhưng cả nhà rất hài lòng' },
    ],
    correctIndex: 3,
    explanationVi:
      'Bài nghe nói nhà mới tuy hơi xa ga tàu điện ngầm (离地铁站有点儿远) nhưng rộng và sáng (又大又亮), cả nhà đều rất hài lòng (非常满意).',
  },
  {
    id: 'pl-3-06',
    level: '3',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết nguyên nhân người nói đến muộn:',
    audioZh: '真不好意思，我出门的时候忘带手机了，半路又跑回家去拿，结果迟到了十分钟。',
    options: [
      { zh: '路上堵车太严重了', vi: 'Trên đường tắc xe quá nặng' },
      { zh: '忘带手机，回家去拿了', vi: 'Quên mang điện thoại nên quay về lấy' },
      { zh: '早上起床起晚了', vi: 'Buổi sáng ngủ dậy muộn' },
      { zh: '记错了见面的时间', vi: 'Nhớ nhầm thời gian hẹn gặp' },
    ],
    correctIndex: 1,
    explanationVi:
      'Người nói giải thích vì lúc ra khỏi nhà quên mang điện thoại (忘带手机了), đi nửa đường phải chạy về lấy nên đến muộn 10 phút.',
  },
  {
    id: 'pl-3-07',
    level: '3',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết người nói dự định làm gì sau giờ học:',
    audioZh: '我上个月从图书馆借了三本历史书，明天就到期了，下课后我得赶紧去还。',
    options: [
      { zh: '明天再去借三本新书', vi: 'Ngày mai đi mượn thêm ba cuốn sách mới' },
      { zh: '把书送给同班同学', vi: 'Tặng sách cho bạn cùng lớp' },
      { zh: '下课后尽快还给图书馆', vi: 'Tan học tranh thủ mang sách trả thư viện' },
      { zh: '再放家里看一个月', vi: 'Để ở nhà đọc thêm một tháng nữa' },
    ],
    correctIndex: 2,
    explanationVi:
      'Ba cuốn sách lịch sử mượn tháng trước ngày mai hết hạn (明天就到期了), nên tan học người nói phải tranh thủ đi trả (赶紧去还).',
  },
  {
    id: 'pl-3-08',
    level: '3',
    skill: 'grammar',
    promptVi: 'Chọn câu chữ 把 đúng ngữ pháp để diễn đạt ý “Hãy đặt quyển từ điển đó lên trên bàn”:',
    promptZh: '关键词：把 / 那本词典 / 放 / 桌子上',
    options: [
      { zh: '请把那本词典放在桌子上。' },
      { zh: '请把那本词典放桌子。' },
      { zh: '请放在那本词典桌子上。' },
      { zh: '请把放那本词典在桌子上。' },
    ],
    correctIndex: 0,
    explanationVi:
      'Câu chữ 把 theo cấu trúc: 主语 + 把 + Tân ngữ + Động từ + Thành phần bổ sung (ở đây là bổ ngữ kết quả 在桌子上). Động từ 放 phải đứng sau tân ngữ và có bổ ngữ đi kèm.',
  },
  {
    id: 'pl-3-09',
    level: '3',
    skill: 'grammar',
    promptVi: 'Chọn cặp liên từ phù hợp để diễn tả quan hệ tăng tiến “không những… mà còn…”:',
    promptZh: '这家餐厅的菜____味道很好，____价格也非常合理。',
    options: [
      { zh: '虽然……但是……' },
      { zh: '因为……所以……' },
      { zh: '不但……而且……' },
      { zh: '如果……就……' },
    ],
    correctIndex: 2,
    explanationVi:
      'Hai vế cùng bổ sung ưu điểm tích cực (mùi vị ngon + giá cả hợp lý), nên dùng cặp liên từ tăng tiến 不但……而且…….',
  },
  {
    id: 'pl-3-10',
    level: '3',
    skill: 'grammar',
    promptVi: 'Chọn cấu trúc đúng diễn tả sự biến đổi tăng tiến (“càng… càng…”):',
    promptZh: '雨____，我们还是先在店里等一会儿再走吧。',
    options: [
      { zh: '下得大越来越' },
      { zh: '越下越大' },
      { zh: '一边下，一边大' },
      { zh: '越下得越大' },
    ],
    correctIndex: 1,
    explanationVi:
      'Cấu trúc 越 + Động từ + 越 + Tính từ (越下越大 — mưa càng rơi càng to). Không chèn thêm 得 vào giữa cấu trúc 越……越…….',
  },

  // =========================================================================
  // HSK 4 (B1–B2 — 2.000 từ; 既然…就, 即使…也, 不管…都, 随着, 以免)
  // =========================================================================
  {
    id: 'pl-4-01',
    level: '4',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '他工作一向非常认真负责，同事们对他的工作____都评价很高。',
    options: [
      { zh: '气氛' },
      { zh: '风景' },
      { zh: '礼貌' },
      { zh: '态度' },
    ],
    correctIndex: 3,
    explanationVi:
      '工作态度 (thái độ làm việc) kết hợp tự nhiên với nhận xét 认真负责 (nghiêm túc, có trách nhiệm).',
  },
  {
    id: 'pl-4-02',
    level: '4',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '换了一份节奏更快的工作后，她用了两个月才完全____新的环境。',
    options: [
      { zh: '鼓励' },
      { zh: '批评' },
      { zh: '适应' },
      { zh: '商量' },
    ],
    correctIndex: 2,
    explanationVi:
      '适应 (thích nghi / thích ứng) kết hợp trực tiếp với 新的环境 (môi trường mới).',
  },
  {
    id: 'pl-4-03',
    level: '4',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '学好一门外语不能只靠几天努力，而是需要平时慢慢____。',
    options: [
      { zh: '放弃' },
      { zh: '积累' },
      { zh: '浪费' },
      { zh: '拒绝' },
    ],
    correctIndex: 1,
    explanationVi:
      '积累 (tích lũy) mang nghĩa góp nhặt dần qua thời gian, khớp ngữ cảnh học tốt một ngoại ngữ.',
  },
  {
    id: 'pl-4-04',
    level: '4',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '合理安排工作顺序，可以大大提高我们的工作____。',
    options: [
      { zh: '效率' },
      { zh: '幽默' },
      { zh: '脾气' },
      { zh: '距离' },
    ],
    correctIndex: 0,
    explanationVi:
      '提高工作效率 (nâng cao hiệu suất làm việc) là cụm kết hợp rất tiêu biểu của trình độ HSK 4.',
  },
  {
    id: 'pl-4-05',
    level: '4',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết người nói muốn nhắc nhở điều gì:',
    audioZh: '现在很多年轻人工作压力太大，常常为了加班连晚饭都不吃。其实工作虽然重要，但身体健康才是第一位的，别等生病了才后悔。',
    options: [
      { zh: '年轻人应该多加班提高收入' },
      { zh: '不吃晚饭有助于保持身材' },
      { zh: '不能因为工作忽略身体健康' },
      { zh: '压力大时应该立刻辞职' },
    ],
    correctIndex: 2,
    explanationVi:
      'Người nói nhấn mạnh công việc tuy quan trọng nhưng sức khỏe mới là số một (身体健康才是第一位的), không nên vì tăng ca mà bỏ bữa, xem nhẹ sức khỏe.',
  },
  {
    id: 'pl-4-06',
    level: '4',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết kết quả buổi phỏng vấn của người nói:',
    audioZh: '这次面试比我想象的顺利得多，经理对我的工作经验非常感兴趣，让我下周一就去办入职手续。',
    options: [
      { zh: '他通过了面试，下周入职' },
      { zh: '经理认为他缺少工作经验' },
      { zh: '下周一他还要再面试一次' },
      { zh: '他对这次面试结果不太满意' },
    ],
    correctIndex: 0,
    explanationVi:
      'Buổi phỏng vấn thuận lợi hơn dự kiến (顺利得多), giám đốc rất quan tâm kinh nghiệm của anh ấy và hẹn thứ Hai tuần sau đi làm thủ tục nhận việc (办入职手续).',
  },
  {
    id: 'pl-4-07',
    level: '4',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết họ đã quyết định làm gì vào cuối tuần:',
    audioZh: '天气预报说周六会下大雨，原本计划好的爬山只能取消了。我们商量了一下，决定改去参观市中心的新博物馆。',
    options: [
      { zh: '按原计划周六去爬山' },
      { zh: '待在家里看天气预报' },
      { zh: '推迟到下个月再去爬山' },
      { zh: '改去参观新的博物馆' },
    ],
    correctIndex: 3,
    explanationVi:
      'Do dự báo thứ Bảy mưa lớn nên hủy lịch leo núi (取消爬山), sau khi bàn bạc họ chuyển sang đi tham quan bảo tàng mới ở trung tâm thành phố.',
  },
  {
    id: 'pl-4-08',
    level: '4',
    skill: 'grammar',
    promptVi: 'Chọn cặp liên từ suy luận dựa trên tiền đề đã rõ (“đã… thì…”):',
    promptZh: '____你已经答应了帮他这个忙，____应该认真把事情做好。',
    options: [
      { zh: '即使……也……' },
      { zh: '既然……就……' },
      { zh: '不仅……而且……' },
      { zh: '不管……都……' },
    ],
    correctIndex: 1,
    explanationVi:
      '既然……就…… dùng khi vế trước nêu một sự thật đã xác định (“đã nhận lời giúp rồi thì nên làm cho đàng hoàng”), khác với 即使 (giả thiết).',
  },
  {
    id: 'pl-4-09',
    level: '4',
    skill: 'grammar',
    promptVi: 'Chọn giới từ thích hợp diễn tả sự biến đổi song hành (“cùng với / theo đà…”):',
    promptZh: '____互联网的发展，越来越多的人习惯在网上购物了。',
    options: [
      { zh: '随着' },
      { zh: '以免' },
      { zh: '关于' },
      { zh: '按照' },
    ],
    correctIndex: 0,
    explanationVi:
      '随着 + [Quá trình phát triển/biến đổi] + [Kết quả kéo theo] (“Cùng với sự phát triển của Internet, ngày càng nhiều người quen mua sắm trực tuyến”).',
  },
  {
    id: 'pl-4-10',
    level: '4',
    skill: 'grammar',
    promptVi: 'Chọn liên từ phù hợp mang nghĩa “để tránh / kẻo”:',
    promptZh: '出门前请把重要文件再检查一遍，____到了机场才发现忘带。',
    options: [
      { zh: '因此' },
      { zh: '于是' },
      { zh: '竟然' },
      { zh: '以免' },
    ],
    correctIndex: 3,
    explanationVi:
      '以免 (để tránh / kẻo) đặt đầu vế sau nhằm phòng tránh một tình huống bất lợi (“kiểm tra kỹ giấy tờ kẻo ra tới sân bay mới phát hiện quên mang”).',
  },

  // =========================================================================
  // HSK 5 (B2 — 3.600 từ; 宁可…也不, 与其…不如, 哪怕, 进而, 从而)
  // =========================================================================
  {
    id: 'pl-5-01',
    level: '5',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '面对激烈的市场竞争，企业必须不断创新，才能顺应行业发展的____。',
    options: [
      { zh: '趋势' },
      { zh: '装饰' },
      { zh: '姿势' },
      { zh: '仪式' },
    ],
    correctIndex: 0,
    explanationVi:
      '趋势 (xu thế / xu hướng phát triển) là từ vựng cốt lõi HSK 5, kết hợp chuẩn với 顺应……的趋势 (thuận theo xu thế).',
  },
  {
    id: 'pl-5-02',
    level: '5',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '他在方案设计上经验丰富，但在细节执行方面有时会有所____，需要团队协助把关。',
    options: [
      { zh: '珍惜' },
      { zh: '佩服' },
      { zh: '忽略' },
      { zh: '模仿' },
    ],
    correctIndex: 2,
    explanationVi:
      '忽略 (bỏ sót / lơ là) phù hợp với ý đôi khi bỏ sót chi tiết thực thi nên cần đồng đội kiểm soát giúp.',
  },
  {
    id: 'pl-5-03',
    level: '5',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '做重大职业选择时，我们不能只看眼前的薪资，还应全面____长远的发展空间。',
    options: [
      { zh: '安慰' },
      { zh: '抱怨' },
      { zh: '维持' },
      { zh: '衡量' },
    ],
    correctIndex: 3,
    explanationVi:
      '衡量 (cân nhắc / đánh giá toàn diện) khớp với ngữ cảnh cân đo giữa mức lương trước mắt và triển vọng lâu dài.',
  },
  {
    id: 'pl-5-04',
    level: '5',
    skill: 'vocab',
    promptVi: 'Chọn từ thích hợp điền vào chỗ trống:',
    promptZh: '适当进行户外运动，不仅能增强体质，还能有效____长期伏案工作带来的焦虑。',
    options: [
      { zh: '促进' },
      { zh: '缓解' },
      { zh: '鼓励' },
      { zh: '导致' },
    ],
    correctIndex: 1,
    explanationVi:
      '缓解 (làm dịu bớt / giảm nhẹ) thường đi với danh từ chỉ áp lực, căng thẳng, lo âu (缓解焦虑 / 缓解压力).',
  },
  {
    id: 'pl-5-05',
    level: '5',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và xác định quan điểm cốt lõi của người nói:',
    audioZh: '很多人买东西时容易被折扣吸引，结果买回一大堆根本用不上的商品。与其贪图一时便宜，不如先想清楚自己真正需要什么。',
    options: [
      { zh: '打折商品的质量普遍很差' },
      { zh: '消费前应理性考虑实际需求' },
      { zh: '商家不应该举办任何促销活动' },
      { zh: '买得越多省下来的钱就越多' },
    ],
    correctIndex: 1,
    explanationVi:
      'Người nói dùng cấu trúc 与其……不如…… khuyên không nên ham rẻ nhất thời (贪图一时便宜), mà hãy suy xét lý trí xem mình thực sự cần gì.',
  },
  {
    id: 'pl-5-06',
    level: '5',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết chính sách mới của công ty là gì:',
    audioZh: '为了兼顾员工的工作与生活，公司从本季度开始试行弹性打卡制度，只要每天保证八小时高效工作，上下班时间可以灵活调整。',
    options: [
      { zh: '要求员工每天增加加班时长' },
      { zh: '取消了全年的考勤和打卡要求' },
      { zh: '强制全体员工改为居家办公' },
      { zh: '实行弹性上下班时间，但仍需满八小时' },
    ],
    correctIndex: 3,
    explanationVi:
      'Công ty thí điểm chế độ chấm công linh hoạt (弹性打卡制度): nhân viên có thể linh hoạt điều chỉnh giờ đi làm/tan làm miễn đảm bảo đủ 8 tiếng làm việc hiệu quả.',
  },
  {
    id: 'pl-5-07',
    level: '5',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết người nói đánh giá bản đề xuất thế nào:',
    audioZh: '这份提案的创意确实令人眼前一亮，但预算控制方面考虑得不够周全，如果直接实施，后期很可能面临资金缺口。',
    options: [
      { zh: '创意出色，但预算规划存在隐患' },
      { zh: '创意平淡，必须彻底推翻重写' },
      { zh: '预算非常充足，可以马上执行' },
      { zh: '已经实施完成，而且效果显著' },
    ],
    correctIndex: 0,
    explanationVi:
      'Người nói khen ý tưởng sáng tạo rất ấn tượng (令人眼前一亮), nhưng khâu kiểm soát ngân sách chưa chu toàn (考虑得不够周全), dễ dẫn tới thiếu hụt vốn về sau.',
  },
  {
    id: 'pl-5-08',
    level: '5',
    skill: 'grammar',
    promptVi: 'Chọn cặp liên từ biểu thị sự lựa chọn kiên quyết (“thà… chứ nhất quyết không…”):',
    promptZh: '为了守住产品口碑，这位匠人____多花一倍的时间手工打磨，____降低质量标准。',
    options: [
      { zh: '既然……也……' },
      { zh: '无论……还是……' },
      { zh: '宁可……也不……' },
      { zh: '尽管……却……' },
    ],
    correctIndex: 2,
    explanationVi:
      '宁可 A，也不 B biểu thị thà chấp nhận phương án vất vả hơn (tốn gấp đôi thời gian) chứ kiên quyết không chấp nhận B (hạ chuẩn chất lượng).',
  },
  {
    id: 'pl-5-09',
    level: '5',
    skill: 'grammar',
    promptVi: 'Chọn liên từ thích hợp nối biện pháp ở vế trước với kết quả đạt được ở vế sau:',
    promptZh: '学校优化了线上课程的互动环节，____显著提升了学生的课堂参与度。',
    options: [
      { zh: '反而' },
      { zh: '否则' },
      { zh: '何况' },
      { zh: '从而' },
    ],
    correctIndex: 3,
    explanationVi:
      '从而 (từ đó / nhờ vậy mà) đứng đầu vế sau để nêu kết quả tích cực đạt được trực tiếp từ hành động ở vế trước.',
  },
  {
    id: 'pl-5-10',
    level: '5',
    skill: 'grammar',
    promptVi: 'Chọn cặp liên từ diễn tả sự so sánh để chọn cách làm tốt hơn (“thay vì… chi bằng…”):',
    promptZh: '遇到难题时，____独自焦虑地原地踏步，____主动向有经验的前辈请教。',
    options: [
      { zh: '不仅……而且……' },
      { zh: '与其……不如……' },
      { zh: '哪怕……也……' },
      { zh: '既然……就……' },
    ],
    correctIndex: 1,
    explanationVi:
      '与其 A，不如 B mang nghĩa “thay vì làm A (tự lo âu giậm chân tại chỗ), chi bằng làm B (chủ động thỉnh giáo tiền bối có kinh nghiệm)”.',
  },

  // =========================================================================
  // HSK 6 (C1 — 5.400 từ; 岂不是, 何况, 固然, 以致, 无非 & thành ngữ văn viết)
  // =========================================================================
  {
    id: 'pl-6-01',
    level: '6',
    skill: 'vocab',
    promptVi: 'Chọn thành ngữ phù hợp nhất điền vào chỗ trống:',
    promptZh: '家庭教育与学校教育并非彼此孤立，而是____、缺一不可的有机整体。',
    options: [
      { zh: '画蛇添足' },
      { zh: '半途而废' },
      { zh: '相辅相成' },
      { zh: '自相矛盾' },
    ],
    correctIndex: 2,
    explanationVi:
      '相辅相成 (hỗ trợ và bổ sung cho nhau để cùng hoàn thiện) tương ứng chặt chẽ với 并非彼此孤立 và 缺一不可.',
  },
  {
    id: 'pl-6-02',
    level: '6',
    skill: 'vocab',
    promptVi: 'Chọn động từ văn viết chuẩn xác nhất điền vào chỗ trống:',
    promptZh: '面对日趋严峻的生态退化问题，采取切实可行的措施加以____已刻不容缓。',
    options: [
      { zh: '衍生' },
      { zh: '遏制' },
      { zh: '揣测' },
      { zh: '敷衍' },
    ],
    correctIndex: 1,
    explanationVi:
      '遏制 (kiềm chế / chặn đứng đà diễn biến xấu) là động từ văn viết HSK 6 chuyên dùng với các vấn đề tiêu cực như 生态退化 (suy thoái sinh thái).',
  },
  {
    id: 'pl-6-03',
    level: '6',
    skill: 'vocab',
    promptVi: 'Chọn thành ngữ phù hợp nhất với ngữ cảnh của câu:',
    promptZh: '好的文化熏陶往往是____的，它不会立竿见影，却会在不知不觉中塑造人的品格。',
    options: [
      { zh: '潜移默化' },
      { zh: '迫在眉睫' },
      { zh: '一蹴而就' },
      { zh: '弄巧成拙' },
    ],
    correctIndex: 0,
    explanationVi:
      '潜移默化 (tác động âm thầm, mưa dầm thấm lâu) khớp hoàn toàn với cụm 在不知不觉中塑造人的品格 (âm thầm hun đúc nhân cách).',
  },
  {
    id: 'pl-6-04',
    level: '6',
    skill: 'vocab',
    promptVi: 'Chọn từ văn viết chính xác nhất điền vào chỗ trống:',
    promptZh: '我们在继承传统技艺的同时，也要敢于____那些早已不合时宜的陈旧观念。',
    options: [
      { zh: '捍卫' },
      { zh: '维系' },
      { zh: '炫耀' },
      { zh: '摒弃' },
    ],
    correctIndex: 3,
    explanationVi:
      '摒弃 (loại bỏ / gạt bỏ dứt khoát) tạo thế đối lập chuẩn xác với 继承 (kế thừa) khi đi cùng 陈旧观念 (quan niệm lỗi thời).',
  },
  {
    id: 'pl-6-05',
    level: '6',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và chọn nhận định phản ánh đúng nhất ý của người nói:',
    audioZh: '这项技术固然大幅降低了生产成本，但若缺乏相应的行业规范与伦理约束，长远来看反而可能引发难以估量的社会风险。',
    options: [
      { zh: '降低成本的同时，必须配套规范与伦理约束' },
      { zh: '由于社会风险过高，应立即全面禁止该技术' },
      { zh: '目前行业规范已经十分完善，无需额外担忧' },
      { zh: '该技术未能有效降低企业的生产成本' },
    ],
    correctIndex: 0,
    explanationVi:
      'Cấu trúc 固然……但…… thừa nhận lợi ích giảm chi phí sản xuất, đồng thời cảnh báo cần có quy chuẩn ngành và ràng buộc đạo đức để tránh rủi ro xã hội lâu dài.',
  },
  {
    id: 'pl-6-06',
    level: '6',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết người nói đang phê phán hiện tượng nào:',
    audioZh: '如今不少自媒体为了博取眼球，动不动就把捕风捉影的传闻包装成独家猛料，长此以往，只会透支公众对信息平台的信任。',
    options: [
      { zh: '传统纸媒更新速度过于缓慢' },
      { zh: '公众缺乏筛选网络信息的能力' },
      { zh: '部分自媒体为流量传播不实传闻，消耗公信力' },
      { zh: '独家新闻报道的采编成本居高不下' },
    ],
    correctIndex: 2,
    explanationVi:
      'Người nói phê phán nhiều kênh tự truyền thông (自媒体) vì câu view (博取眼球) mà thổi phồng tin đồn vô căn cứ (捕风捉影的传闻), làm cạn kiệt niềm tin của công chúng.',
  },
  {
    id: 'pl-6-07',
    level: '6',
    skill: 'listening',
    promptVi: 'Nghe đoạn âm thanh và cho biết hàm ý của người nói trong cuộc họp dự án:',
    audioZh: '连经验最丰富的核心团队都在这个环节反复调试了半个月，何况我们临时抽调来的新人？进度表恐怕得重新评估。',
    options: [
      { zh: '新人的适应速度明显快于核心团队' },
      { zh: '新人更难迅速攻克该环节，需调整工期预期' },
      { zh: '半个月内项目已经顺利完成并交付' },
      { zh: '核心团队无需参与后续的调试工作' },
    ],
    correctIndex: 1,
    explanationVi:
      'Cấu trúc 连……都……，何况…… nhấn mạnh ngay cả nhóm nòng cốt giàu kinh nghiệm còn mất nửa tháng hiệu chỉnh, huống chi nhân sự mới — hàm ý cần đánh giá lại tiến độ.',
  },
  {
    id: 'pl-6-08',
    level: '6',
    skill: 'grammar',
    promptVi: 'Chọn liên từ biểu thị nguyên nhân dẫn đến hậu quả tiêu cực:',
    promptZh: '前期市场调研严重不足，____新产品上市后销量惨淡，不得不提前下架。',
    options: [
      { zh: '固然' },
      { zh: '无非' },
      { zh: '何况' },
      { zh: '以致' },
    ],
    correctIndex: 3,
    explanationVi:
      '以致 (đến nỗi / dẫn tới hậu quả) dùng ở đầu vế sau để chỉ kết quả xấu, bất lợi (doanh số ảm đạm, buộc phải gỡ sản phẩm sớm).',
  },
  {
    id: 'pl-6-09',
    level: '6',
    skill: 'grammar',
    promptVi: 'Chọn phó từ phản vấn phù hợp để nhấn mạnh sự vô lý (“chẳng phải là… sao”):',
    promptZh: '明知方案存在明显漏洞却隐瞒不报，一旦出事，之前的全部心血____白费了？',
    options: [
      { zh: '未免' },
      { zh: '岂不是' },
      { zh: '姑且' },
      { zh: '固然' },
    ],
    correctIndex: 1,
    explanationVi:
      '岂不是 (chẳng phải là… sao?) tạo câu hỏi tu từ sắc bén nhấn mạnh hệ quả tất yếu nếu xảy ra sự cố thì mọi công sức đều đổ sông đổ bể.',
  },
  {
    id: 'pl-6-10',
    level: '6',
    skill: 'grammar',
    promptVi: 'Chọn phó từ mang nghĩa “chẳng qua chỉ là / không ngoài…”:',
    promptZh: '他绕了半天弯子，归根结底____是想让我们在合同价格上再做些让步。',
    options: [
      { zh: '无非' },
      { zh: '以致' },
      { zh: '尚且' },
      { zh: '免得' },
    ],
    correctIndex: 0,
    explanationVi:
      '无非 (chẳng qua chỉ là / không ngoài…) thường kết hợp với 是 để chỉ ra bản chất đơn giản phía sau lời nói vòng vo.',
  },

  // =========================================================================
  // HSK 7–9 (C1+–C2 — 11.000 từ; 诚然, 殊不知, 动辄, 抑或, 唯恐 & văn ngôn)
  // =========================================================================
  {
    id: 'pl-79-01',
    level: '7-9',
    skill: 'vocab',
    promptVi: 'Chọn thành ngữ diễn đạt chính xác nhất ý “hành động trái ngược với mục tiêu ban đầu”:',
    promptZh: '若只追求短期数据飙升而放任内容低俗化，看似扩大了声量，实则与品牌高端化的初衷____。',
    options: [
      { zh: '相得益彰' },
      { zh: '南辕北辙' },
      { zh: '水到渠成' },
      { zh: '蔚然成风' },
    ],
    correctIndex: 1,
    explanationVi:
      '南辕北辙 (muốn đi về Nam nhưng đánh xe sang Bắc) chỉ cách làm đi ngược hoàn toàn với mục tiêu ban đầu (初衷).',
  },
  {
    id: 'pl-79-02',
    level: '7-9',
    skill: 'vocab',
    promptVi: 'Chọn thành ngữ cao cấp phù hợp nhất với văn phong học thuật của câu:',
    promptZh: '这篇评论对制度弊端的剖析____，寥寥数语便直指问题要害，令人叹服。',
    options: [
      { zh: '鞭辟入里' },
      { zh: '语焉不详' },
      { zh: '泛泛而谈' },
      { zh: '浮光掠影' },
    ],
    correctIndex: 0,
    explanationVi:
      '鞭辟入里 (phân tích thấu đáo, sắc bén đi sâu vào cốt lõi) khớp hoàn toàn với 直指问题要害 (chỉ thẳng chỗ trọng yếu). Ba phương án còn lại đều mang nghĩa hời hợt, sơ sài.',
  },
  {
    id: 'pl-79-03',
    level: '7-9',
    skill: 'vocab',
    promptVi: 'Chọn từ văn viết cao cấp mang nghĩa “kìm hãm / cản trở lẫn nhau”:',
    promptZh: '跨部门协作若缺乏清晰的权责边界，极易陷入彼此____、推诿扯皮的困境。',
    options: [
      { zh: '擘画' },
      { zh: '恪守' },
      { zh: '掣肘' },
      { zh: '砥砺' },
    ],
    correctIndex: 2,
    explanationVi:
      '掣肘 (kìm chân / gây cản trở lẫn nhau) song hành cùng 推诿扯皮 (đùn đẩy trách nhiệm), mô tả chuẩn xác bế tắc khi ranh giới quyền-trách nhiệm mơ hồ.',
  },
  {
    id: 'pl-79-04',
    level: '7-9',
    skill: 'vocab',
    promptVi: 'Chọn thành ngữ diễn tả chính xác nhất ý “chữa cháy trước mắt nhưng rước họa lớn về sau”:',
    promptZh: '靠透支未来信用来填补眼前的财务窟窿，无异于____，终将酿成更大的危机。',
    options: [
      { zh: '未雨绸缪' },
      { zh: '曲突徙薪' },
      { zh: '集腋成裘' },
      { zh: '饮鸩止渴' },
    ],
    correctIndex: 3,
    explanationVi:
      '饮鸩止渴 (uống rượu độc giải khát) chỉ cách xử lý khó khăn trước mắt bằng biện pháp gây hậu họa nghiêm trọng về lâu dài.',
  },
  {
    id: 'pl-79-05',
    level: '7-9',
    skill: 'listening',
    promptVi: 'Nghe đoạn bình luận học thuật và xác định luận điểm trọng tâm của diễn giả:',
    audioZh: '诚然，人工智能在信息检索与文本生成上的效率远超人类，殊不知，真正赋予学术研究以生命力的，恰恰是学者基于现实关切提出原创问题的洞察力。',
    options: [
      { zh: '人工智能在信息检索效率方面仍落后于人类' },
      { zh: '学术界应当全面排斥人工智能辅助工具' },
      { zh: '文本生成能力已成为衡量学术价值的唯一标准' },
      { zh: '尽管AI效率惊人，提出原创问题的洞察力仍是学术核心' },
    ],
    correctIndex: 3,
    explanationVi:
      'Cấu trúc 诚然……殊不知…… chuyển trọng tâm sang vế sau: dù AI vượt trội về hiệu suất tra cứu và tạo văn bản, sức sống cốt lõi của nghiên cứu vẫn nằm ở năng lực đặt câu hỏi nguyên bản của học giả.',
  },
  {
    id: 'pl-79-06',
    level: '7-9',
    skill: 'listening',
    promptVi: 'Nghe đoạn phát biểu và cho biết thái độ của diễn giả trước xu hướng đầu tư được nêu:',
    audioZh: '当下部分资本动辄豪掷数亿追逐尚未验证商业模式的概念项目，唯恐错失风口，却忽视了底层技术沉淀本就需要耐得住寂寞。',
    options: [
      { zh: '担忧资本过于浮躁，忽视技术长期沉淀' },
      { zh: '赞赏资本果断出手，迅速抢占行业先机' },
      { zh: '认为商业模式验证比底层技术更加重要' },
      { zh: '主张企业减少一切前期研发资金投入' },
    ],
    correctIndex: 0,
    explanationVi:
      'Diễn giả dùng 动辄 (động một chút là…) và 唯恐 (chỉ sợ…) để phê phán tâm lý nóng vội của dòng vốn chạy theo dự án khái niệm mà bỏ qua sự tích lũy công nghệ nền tảng.',
  },
  {
    id: 'pl-79-07',
    level: '7-9',
    skill: 'listening',
    promptVi: 'Nghe đoạn phân tích quy hoạch đô thị và chọn cách hiểu chính xác nhất:',
    audioZh: '城市更新绝非推倒重来式的千城一面，抑或对旧建筑的僵化封存，而是在赓续历史文脉与回应现代生活需求之间寻得精妙平衡。',
    options: [
      { zh: '城市更新应当把历史建筑完全冻结封存' },
      { zh: '城市更新需兼顾历史文脉传承与现代生活功能' },
      { zh: '推倒旧城统一重建是最具效率的更新路径' },
      { zh: '现代生活需求与历史文化保护天然无法兼容' },
    ],
    correctIndex: 1,
    explanationVi:
      'Cấu trúc 绝非 A，抑或 B，而是 C bác bỏ hai thái cực (đập bỏ xây đồng loạt hoặc đóng băng cứng nhắc), nhấn mạnh sự cân bằng giữa tiếp nối mạch văn hóa lịch sử (赓续历史文脉) và đáp ứng đời sống hiện đại.',
  },
  {
    id: 'pl-79-08',
    level: '7-9',
    skill: 'grammar',
    promptVi: 'Chọn cặp hư từ văn viết cao cấp diễn tả sự thừa nhận rồi lật ngược góc nhìn (“đúng là… nhưng đâu ngờ…”):',
    promptZh: '____严苛的量化考核短期内看似提升了产出，____长此以往却会扼杀团队的探索意愿。',
    options: [
      { zh: '动辄……唯恐……' },
      { zh: '抑或……从而……' },
      { zh: '诚然……殊不知……' },
      { zh: '岂止……无非……' },
    ],
    correctIndex: 2,
    explanationVi:
      '诚然 thừa nhận sự thật bề mặt ở vế trước, còn 殊不知 (nào hay / đâu biết rằng) tạo bước ngoặt chỉ ra mặt trái sâu xa bị bỏ quên ở vế sau.',
  },
  {
    id: 'pl-79-09',
    level: '7-9',
    skill: 'grammar',
    promptVi: 'Chọn liên từ văn ngôn trang trọng biểu thị quan hệ lựa chọn (“hay là / hoặc là”):',
    promptZh: '这项政策究竟是推动结构转型的契机，____只是缓解周期波动的权宜之计，仍有待时间检验。',
    options: [
      { zh: '抑或' },
      { zh: '动辄' },
      { zh: '唯恐' },
      { zh: '以致' },
    ],
    correctIndex: 0,
    explanationVi:
      '抑或 (hay là / hoặc là) là liên từ lựa chọn mang sắc thái học thuật, thường đi trong khung 究竟是……抑或…….',
  },
  {
    id: 'pl-79-10',
    level: '7-9',
    skill: 'grammar',
    promptVi: 'Chọn hư từ văn ngôn dùng để biểu thị mục đích (“nhằm / để”) trong văn nghị luận học thuật:',
    promptZh: '治学者当博览群书、深思慎取，____求真知，切忌人云亦云。',
    options: [
      { zh: '其' },
      { zh: '于' },
      { zh: '以' },
      { zh: '之' },
    ],
    correctIndex: 2,
    explanationVi:
      'Hư từ văn ngôn 以 đứng trước động từ (以求真知 — nhằm tìm cầu tri thức chân thực) biểu thị mục đích, rất phổ biến trong văn nghị luận HSK 7–9.',
  },
];
