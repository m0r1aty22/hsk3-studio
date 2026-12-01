import type { GrammarPoint } from '../types/curriculum';

export const EXTRA_GRAMMAR_POINTS: GrammarPoint[] = [
  // =========================================================================
  // HSK 1 — 24 ĐIỂM NGỮ PHÁP NỀN TẢNG (Units 1–12)
  // =========================================================================

  // Unit 1: Chào hỏi, Xưng hô & Tự giới thiệu
  {
    id: 'g1-01-1',
    level: '1',
    unitId: 1,
    title: 'Câu chữ 是 (Khẳng định & phủ định 不是)',
    pattern: 'Chủ ngữ + 是 / 不是 + Danh từ (hoặc Cụm danh từ)',
    explanationVi:
      'Động từ 是 (shì, “là”) dùng để nối chủ ngữ với danh từ chỉ nghề nghiệp, quốc tịch, thân phận hoặc tên gọi. Dạng phủ định thêm phó từ 不 trước 是 thành 不是 (bú shì — biến điệu thanh 2). Câu chữ 是 chỉ dùng để nối danh từ với danh từ, không dùng trước tính từ.',
    vietnamesePitfall:
      'Người Việt hay nói theo thói quen tiếng Anh/tiếng Việt như “*我是很高兴” hoặc “*今天是很热” (dùng 是 trước tính từ). Với tính từ, tiếng Trung KHÔNG dùng 是 mà dùng phó từ mức độ 很: “我很高兴”, “今天很热”.',
    examples: [
      {
        zh: '我是越南人，他是中国人。',
        pinyin: 'Wǒ shì Yuènánrén, tā shì Zhōngguórén.',
        vi: 'Tôi là người Việt Nam, anh ấy là người Trung Quốc.',
      },
      {
        zh: '她不是学生，她是我们的汉语老师。',
        pinyin: 'Tā bú shì xuésheng, tā shì wǒmen de Hànyǔ lǎoshī.',
        vi: 'Cô ấy không phải là học sinh, cô ấy là giáo viên tiếng Trung của chúng tôi.',
      },
      {
        zh: '这位是王先生，我的好朋友。',
        pinyin: 'Zhè wèi shì Wáng xiānsheng, wǒ de hǎo péngyou.',
        vi: 'Vị này là ông Vương, bạn thân của tôi.',
      },
    ],
  },
  {
    id: 'g1-01-2',
    level: '1',
    unitId: 1,
    title: 'Câu hỏi có–không với 吗 và câu hỏi rút gọn với 呢',
    pattern: 'Câu trần thuật + 吗？  |  Danh từ / Đại từ + 呢？',
    explanationVi:
      'Trợ từ nghi vấn 吗 (ma) đặt ở cuối câu trần thuật để biến câu đó thành câu hỏi đúng/sai mà không cần đảo trật tự từ. Trợ từ 呢 (ne) đặt sau danh từ hoặc đại từ để hỏi lại theo ngữ cảnh trước đó (“còn… thì sao?”) hoặc hỏi vị trí đồ vật/người (“…đâu rồi?”).',
    vietnamesePitfall:
      'Tuyệt đối KHÔNG thêm 吗 vào cuối câu đã có từ để hỏi như 什么, 谁, 哪儿, 几 (sai: “*你叫什么名字吗？”; đúng: “你叫什么名字？”). Khi dùng 呢 hỏi lại, cần có ngữ cảnh đi trước mới tự nhiên.',
    examples: [
      {
        zh: '你是汉语老师吗？',
        pinyin: 'Nǐ shì Hànyǔ lǎoshī ma?',
        vi: 'Bạn có phải là giáo viên tiếng Trung không?',
      },
      {
        zh: '我很好，谢谢！你呢？',
        pinyin: 'Wǒ hěn hǎo, xièxie! Nǐ ne?',
        vi: 'Tôi rất khỏe, cảm ơn! Còn bạn thì sao?',
      },
      {
        zh: '小李今天没来，他呢？',
        pinyin: 'Xiǎo Lǐ jīntiān méi lái, tā ne?',
        vi: 'Tiểu Lý hôm nay không đến, anh ấy đâu rồi nhỉ?',
      },
    ],
  },

  // Unit 2: Số đếm, Tuổi tác & Thời gian cơ bản
  {
    id: 'g1-02-1',
    level: '1',
    unitId: 2,
    title: 'Cách nói ngày tháng năm và giờ phút (年, 月, 号/日, 点, 分)',
    pattern: '[Năm]年 + [Tháng]月 + [Ngày]号/日 + 星期[Thứ] + [Buổi] + [Giờ]点 + [Phút]分',
    explanationVi:
      'Tiếng Trung sắp xếp thời gian theo nguyên tắc “từ lớn đến nhỏ”: Năm → Tháng → Ngày → Thứ → Buổi → Giờ → Phút. Năm đọc từng chữ số một (2026年 = 二零二六年). Trong khẩu ngữ dùng 号 (hào), văn viết dùng 日 (rì); Chủ nhật nói 星期天 hoặc 星期日; 30 phút nói 半 (bàn), 15 phút nói 一刻 (yí kè).',
    vietnamesePitfall:
      'Người Việt hay xếp ngược từ nhỏ đến lớn theo thói quen “8 giờ sáng ngày 5 tháng 10” thành “*八点五号十月”. Phải xếp ngược lại hoàn toàn: “十月五号上午八点”. Ngoài ra, thứ trong tiếng Trung bắt đầu từ Thứ Hai = 星期一 (không phải 星期二!).',
    examples: [
      {
        zh: '今天是二零二六年五月八号，星期五。',
        pinyin: 'Jīntiān shì èr líng èr liù nián wǔ yuè bā hào, xīngqīwǔ.',
        vi: 'Hôm nay là thứ Sáu, ngày 8 tháng 5 năm 2026.',
      },
      {
        zh: '现在是上午九点半，我们去上课吧。',
        pinyin: 'Xiànzài shì shàngwǔ jiǔ diǎn bàn, wǒmen qù shàngkè ba.',
        vi: 'Bây giờ là 9 giờ rưỡi sáng, chúng ta đi học thôi.',
      },
      {
        zh: '明天下午三点十分我们见面。',
        pinyin: 'Míngtiān xiàwǔ sān diǎn shí fēn wǒmen jiànmiàn.',
        vi: '3 giờ 10 phút chiều mai chúng ta gặp nhau nhé.',
      },
    ],
  },
  {
    id: 'g1-02-2',
    level: '1',
    unitId: 2,
    title: 'Số đếm, phân biệt 二 vs 两 và cách hỏi tuổi (几岁 / 多大)',
    pattern: '两 + Lượng từ + Danh từ  |  Chủ ngữ + 几岁(了) / 多大(了)？',
    explanationVi:
      'Cả 二 (èr) và 两 (liǎng) đều là số 2, nhưng đứng trước lượng từ hoặc trước 点 (2 giờ) phải dùng 两 (两个人, 两点), còn khi đếm số, nói số thứ tự, ngày tháng, số điện thoại dùng 二 (第二, 二月, 十二). Hỏi tuổi trẻ dưới 10 tuổi dùng 几岁, hỏi người lớn/bằng tuổi dùng 多大, hỏi người lớn tuổi lịch sự dùng 您多大年纪.',
    vietnamesePitfall:
      'Lỗi rất phổ biến là nói “*二个人” hoặc “*二点” (phải dùng 两: 两个人, 两点), hoặc ngược lại nói “*十二月” thành “*十两月”. Khi trả lời tuổi không dùng động từ 是 (“*我是二十岁” → sai, phải nói “我二十岁”).',
    examples: [
      {
        zh: '我今年二十二岁，我妹妹八岁了。',
        pinyin: 'Wǒ jīnnián èrshí’èr suì, wǒ mèimei bā suì le.',
        vi: 'Năm nay tôi 22 tuổi, em gái tôi 8 tuổi rồi.',
      },
      {
        zh: '桌子上只有两个苹果和两本书。',
        pinyin: 'Zhuōzi shàng zhǐ yǒu liǎng gè píngguǒ hé liǎng běn shū.',
        vi: 'Trên bàn chỉ có hai quả táo và hai quyển sách.',
      },
      {
        zh: '你女儿今年几岁了？她上小学了吗？',
        pinyin: 'Nǐ nǚ’ér jīnnián jǐ suì le? Tā shàng xiǎoxué le ma?',
        vi: 'Con gái bạn năm nay mấy tuổi rồi? Bé đi học tiểu học chưa?',
      },
    ],
  },

  // Unit 3: Gia đình & Người thân yêu
  {
    id: 'g1-03-1',
    level: '1',
    unitId: 3,
    title: 'Câu chữ 有 / 没有 (Biểu thị sở hữu & tồn tại)',
    pattern: 'Chủ ngữ + 有 / 没有 + Tân ngữ  |  Nơi chốn + 有 / 没有 + Danh từ',
    explanationVi:
      'Động từ 有 (yǒu, “có”) có hai nghĩa chính: (1) biểu thị sự sở hữu của người/vật (我家有四口人), (2) biểu thị sự tồn tại ở một địa điểm (教室里有很多学生). Phủ định của 有 LUÔN LÀ 没有 (méiyǒu) hoặc rút gọn 没, tuyệt đối không dùng 不有.',
    vietnamesePitfall:
      'Người mới học rất dễ ghép nhầm phủ định thành “*我不有哥哥” do quen dùng 不 cho mọi động từ. Hãy nhớ quy tắc vàng: phủ định của 有 chỉ có một dạng duy nhất là 没有 (我没有哥哥).',
    examples: [
      {
        zh: '我家有四口人：爸爸、妈妈、姐姐和我。',
        pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.',
        vi: 'Nhà tôi có bốn người: bố, mẹ, chị gái và tôi.',
      },
      {
        zh: '我没有弟弟，也没有妹妹。',
        pinyin: 'Wǒ méiyǒu dìdi, yě méiyǒu mèimei.',
        vi: 'Tôi không có em trai, cũng không có em gái.',
      },
      {
        zh: '学校里有很多学生和老师。',
        pinyin: 'Xuéxiào lǐ yǒu hěn duō xuésheng hé lǎoshī.',
        vi: 'Trong trường học có rất nhiều học sinh và giáo viên.',
      },
    ],
  },
  {
    id: 'g1-03-2',
    level: '1',
    unitId: 3,
    title: 'Trợ từ kết cấu 的 (Định ngữ sở hữu & mô tả)',
    pattern: 'Định ngữ (Người / Danh từ / Tính từ) + 的 + Trung tâm ngữ',
    explanationVi:
      'Trợ từ 的 (de) nối phần bổ nghĩa (định ngữ) đứng TRƯỚC với danh từ chính (trung tâm ngữ) đứng SAU. Nó biểu thị sở hữu (“của”: 我的书) hoặc đặc điểm (“rất ngon”: 很好吃的菜). Khi diễn đạt quan hệ thân thiết gần gũi (người thân, cơ quan, trường lớp), 的 thường có thể lược bỏ: 我妈妈, 我们学校.',
    vietnamesePitfall:
      'Ngược hoàn toàn với trật tự tiếng Việt! Tiếng Việt nói “sách của tôi” (Danh từ + của + Người), còn tiếng Trung bắt buộc đưa danh từ chính ra SAU CÙNG: “我的书” (không nói “*书的我”). Tương tự, “bạn tốt” là “好朋友”, không nói “*朋友好”.',
    examples: [
      {
        zh: '这是我爸爸的手机，那是妈妈的书。',
        pinyin: 'Zhè shì wǒ bàba de shǒujī, nà shì māma de shū.',
        vi: 'Đây là điện thoại của bố tôi, kia là sách của mẹ.',
      },
      {
        zh: '王老师是我非常喜欢的汉语老师。',
        pinyin: 'Wáng lǎoshī shì wǒ fēicháng xǐhuan de Hànyǔ lǎoshī.',
        vi: 'Cô Vương là giáo viên tiếng Trung mà tôi vô cùng yêu quý.',
      },
      {
        zh: '他们都是我们班的新同学。',
        pinyin: 'Tāmen dōu shì wǒmen bān de xīn tóngxué.',
        vi: 'Họ đều là những bạn học mới trong lớp chúng tôi.',
      },
    ],
  },

  // Unit 4: Ăn uống, Trái cây & Đồ uống
  {
    id: 'g1-04-1',
    level: '1',
    unitId: 4,
    title: 'Đại từ nghi vấn 什么, 谁, 哪 (Hỏi cái gì, ai, nào)',
    pattern: 'Chủ ngữ + Động từ + 什么 / 谁？  |  哪 + Lượng từ + Danh từ？',
    explanationVi:
      'Câu hỏi có đại từ nghi vấn trong tiếng Trung giữ NGUYÊN trật tự câu trần thuật — chỉ cần đặt 什么 (cái gì), 谁 (ai) hoặc 哪 + lượng từ (nào) vào đúng vị trí của thông tin cần hỏi. Khi trả lời, chỉ cần thay đúng đại từ nghi vấn bằng đáp án.',
    vietnamesePitfall:
      'Khi hỏi “người nước nào / quyển sách nào”, không được thiếu lượng từ hoặc dùng nhầm 哪 với 那 (thanh 3 vs thanh 4). Sai: “*你喜欢哪菜？”; đúng: “你喜欢哪个菜？” hoặc “你喜欢什么菜？”. Và nhớ không thêm 吗 ở cuối câu!',
    examples: [
      {
        zh: '中午你想吃什么菜？喝什么茶？',
        pinyin: 'Zhōngwǔ nǐ xiǎng chī shénme cài? Hē shénme chá?',
        vi: 'Buổi trưa bạn muốn ăn món gì? Uống trà gì?',
      },
      {
        zh: '那个做饭很好吃的人是谁？',
        pinyin: 'Nàge zuòfàn hěn hǎochī de rén shì shéi?',
        vi: 'Người nấu ăn rất ngon kia là ai vậy?',
      },
      {
        zh: '这两种水果，你更喜欢哪一种？',
        pinyin: 'Zhè liǎng zhǒng shuǐguǒ, nǐ gèng xǐhuan nǎ yì zhǒng?',
        vi: 'Trong hai loại trái cây này, bạn thích loại nào hơn?',
      },
    ],
  },
  {
    id: 'g1-04-2',
    level: '1',
    unitId: 4,
    title: 'Động từ năng nguyện 想 và 要 (Mong muốn & ý định)',
    pattern: 'Chủ ngữ + 想 / 要 + Động từ (+ Tân ngữ)  |  Phủ định: 不想 / 不要',
    explanationVi:
      '想 (xiǎng) biểu thị mong muốn, suy nghĩ muốn làm gì (nhẹ nhàng, lịch sự: 我想喝茶); phủ định là 不想. 要 (yào) biểu thị ý định rõ ràng, yêu cầu hoặc cần thứ gì (我要一杯咖啡, 我要去北京); phủ định ý định thường dùng 不想, còn 不要 thường mang nghĩa khuyên ngăn “đừng” hoặc từ chối trực tiếp “không lấy”.',
    vietnamesePitfall:
      'Khi từ chối lịch sự “tôi không muốn đi”, hãy dùng “我不想去” thay vì “*我不要去” (dễ nghe nặng nề như trẻ con dỗi hoặc mệnh lệnh). Ngoài ra, 想 đứng trước danh từ mang nghĩa “nhớ nhung” (我想妈妈 = tôi nhớ mẹ), muốn ăn/mua gì phải có động từ đi kèm (我想吃米饭).',
    examples: [
      {
        zh: '今天天气很冷，我想喝一杯热茶。',
        pinyin: 'Jīntiān tiānqì hěn lěng, wǒ xiǎng hē yì bēi rè chá.',
        vi: 'Hôm nay trời rất lạnh, tôi muốn uống một cốc trà nóng.',
      },
      {
        zh: '服务员，我要一碗米饭和两个包子。',
        pinyin: 'Fúwùyuán, wǒ yào yì wǎn mǐfàn hé liǎng gè bāozi.',
        vi: 'Phục vụ ơi, cho tôi một bát cơm và hai cái bánh bao.',
      },
      {
        zh: '我今天太累了，不想出去吃饭。',
        pinyin: 'Wǒ jīntiān tài lèi le, bù xiǎng chūqù chīfàn.',
        vi: 'Hôm nay tôi mệt quá rồi, không muốn ra ngoài ăn cơm.',
      },
    ],
  },

  // Unit 5: Mua sắm, Giá cả & Đồ dùng
  {
    id: 'g1-05-1',
    level: '1',
    unitId: 5,
    title: 'Hỏi số lượng & giá tiền với 几 vs 多少 và đơn vị tiền tệ (块/元)',
    pattern: '几 + Lượng từ + Danh từ？  |  多少 (+ Lượng từ) + Danh từ？  |  …多少钱？',
    explanationVi:
      '几 (jǐ, “mấy”) dùng khi dự đoán số lượng nhỏ (thường dưới 10) và BẮT BUỘC phải có lượng từ phía sau (几个人, 几本书). 多少 (duōshao, “bao nhiêu”) dùng cho mọi số lượng (đặc biệt trên 10 hoặc hỏi giá tiền), lượng từ phía sau có thể lược bỏ. Hỏi giá tiền nói 多少钱, đơn vị tiền Trung Quốc khẩu ngữ là 块 (kuài, tệ) và 毛 (máo, hào).',
    vietnamesePitfall:
      'Người Việt hay quên lượng từ sau 几 (nói nhầm “*你有几书？” thay vì “你有几本书？”) hoặc hỏi giá bằng “*几钱？” (sai — hỏi giá luôn phải nói “多少钱？”). Khi nói tiền lẻ như 15,5 tệ: “十五块五(毛)”.',
    examples: [
      {
        zh: '请问，这个杯子多少钱？',
        pinyin: 'Qǐngwèn, zhège bēizi duōshao qián?',
        vi: 'Xin hỏi, cái cốc này bao nhiêu tiền?',
      },
      {
        zh: '你想买几件衣服？这件八十块。',
        pinyin: 'Nǐ xiǎng mǎi jǐ jiàn yīfu? Zhè jiàn bāshí kuài.',
        vi: 'Bạn muốn mua mấy bộ quần áo? Bộ này 80 tệ.',
      },
      {
        zh: '你们学校一共有多少(个)学生？',
        pinyin: 'Nǐmen xuéxiào yígòng yǒu duōshao (gè) xuésheng?',
        vi: 'Trường các bạn tổng cộng có bao nhiêu học sinh?',
      },
    ],
  },
  {
    id: 'g1-05-2',
    level: '1',
    unitId: 5,
    title: 'Lượng từ cơ bản (个, 本, 杯, 块, 件) và đại từ chỉ thị 这 / 那',
    pattern: '这 / 那 + (Số từ) + Lượng từ + Danh từ',
    explanationVi:
      'Trong tiếng Trung, khi có số từ hoặc đại từ chỉ thị 这 (này), 那 (kia) đứng trước danh từ, BẮT BUỘC phải có lượng từ ở giữa. 个 (gè) là lượng từ thông dụng nhất (người, táo, cốc), nhưng nên tập dùng đúng lượng từ riêng: 本 (sách), 杯 (cốc/ly đồ uống), 件 (quần áo), 块 (tiền, miếng bánh).',
    vietnamesePitfall:
      'Người Việt thường bỏ quên lượng từ khi nói “người này / sách kia” kiểu “*这人”, “*那书” hoặc “*一朋友”. Bắt buộc phải chèn lượng từ: “这个人”, “那本书”, “一个朋友”. (Khi số lượng là 1 đi với 这/那, có thể lược 一: 这本书 = 这一本书).',
    examples: [
      {
        zh: '这本书很有意思，我想买一本。',
        pinyin: 'Zhè běn shū hěn yǒu yìsi, wǒ xiǎng mǎi yì běn.',
        vi: 'Quyển sách này rất thú vị, tôi muốn mua một quyển.',
      },
      {
        zh: '我要买那件蓝色的衣服和三个苹果。',
        pinyin: 'Wǒ yào mǎi nà jiàn lánsè de yīfu hé sān gè píngguǒ.',
        vi: 'Tôi muốn mua chiếc áo màu xanh lam kia và ba quả táo.',
      },
      {
        zh: '请给我两杯水和一块蛋糕。',
        pinyin: 'Qǐng gěi wǒ liǎng bēi shuǐ hé yí kuài dàngāo.',
        vi: 'Làm ơn cho tôi hai cốc nước và một miếng bánh ngọt.',
      },
    ],
  },

  // Unit 6: Nhà cửa, Vị trí & Phương hướng
  {
    id: 'g1-06-1',
    level: '1',
    unitId: 6,
    title: 'Động từ & giới từ 在 (Ở đâu & làm gì tại đâu)',
    pattern: 'Chủ ngữ + 在 + Nơi chốn  |  Chủ ngữ + 在 + Nơi chốn + Động từ (+ Tân ngữ)',
    explanationVi:
      '在 (zài) có hai chức năng then chốt: (1) làm động từ chính chỉ vị trí tồn tại (“ở đâu”: 我在家), (2) làm giới từ kết hợp nơi chốn tạo thành cụm trạng ngữ ĐỨNG TRƯỚC động từ để nói làm việc gì ở đâu (“我在家学习”). Phủ định là 不在.',
    vietnamesePitfall:
      'Sai lầm số 1 của người Việt ở HSK 1 là đặt “ở đâu” ra cuối câu theo tiếng Việt: “*我学习汉语在学校” hoặc “*他工作在医院”. Phải đưa cụm 在 + Nơi chốn lên TRƯỚC động từ: “我在学校学习汉语”, “他在医院工作”.',
    examples: [
      {
        zh: '小猫在椅子下面睡觉呢。',
        pinyin: 'Xiǎomāo zài yǐzi xiàmiàn shuìjiào ne.',
        vi: 'Chú mèo con đang ngủ ở dưới ghế đấy.',
      },
      {
        zh: '爸爸不在家，他在公司工作。',
        pinyin: 'Bàba bú zài jiā, tā zài gōngsī gōngzuò.',
        vi: 'Bố không có ở nhà, bố đang làm việc ở công ty.',
      },
      {
        zh: '我们明天在饭店一起吃晚饭吧。',
        pinyin: 'Wǒmen míngtiān zài fàndiàn yìqǐ chī wǎnfàn ba.',
        vi: 'Ngày mai chúng mình cùng ăn tối ở nhà hàng nhé.',
      },
    ],
  },
  {
    id: 'g1-06-2',
    level: '1',
    unitId: 6,
    title: 'Phương vị từ (上, 下, 里, 前面, 后面) và câu hỏi 哪儿 / 哪里',
    pattern: 'Danh từ + Phương vị từ (上 / 下 / 里 / 前面 / 后面)  |  Chủ ngữ + 在哪儿 / 在哪里？',
    explanationVi:
      'Phương vị từ chỉ vị trí không gian đứng SAU danh từ vật mốc (ngược với tiếng Việt): 桌子上 (trên bàn), 房间里 (trong phòng), 学校前面 (trước trường). Để hỏi vị trí dùng 哪儿 (nǎr, phổ biến miền Bắc) hoặc 哪里 (nǎlǐ, phổ biến miền Nam và văn viết).',
    vietnamesePitfall:
      'Người Việt rất hay đặt phương vị từ trước danh từ như “*在上面桌子” hay “*在里房间”. Quy tắc bất di bất dịch: Danh từ mốc đứng trước, phương vị từ đứng sau: “在桌子上(面)”, “在房间里”. Lưu ý không nói “*在家里边” thừa thãi với 家 — chỉ cần “在家”.',
    examples: [
      {
        zh: '请问，洗手间在哪里？在饭店后面吗？',
        pinyin: 'Qǐngwèn, xǐshǒujiān zài nǎlǐ? Zài fàndiàn hòumiàn ma?',
        vi: 'Xin hỏi, nhà vệ sinh ở đâu ạ? Có phải ở phía sau nhà hàng không?',
      },
      {
        zh: '电脑在桌子上，书包在桌子下面。',
        pinyin: 'Diànnǎo zài zhuōzi shàng, shūbāo zài zhuōzi xiàmiàn.',
        vi: 'Máy tính ở trên bàn, còn cặp sách ở dưới gầm bàn.',
      },
      {
        zh: '我家的前面有一个漂亮的公园。',
        pinyin: 'Wǒ jiā de qiánmiàn yǒu yí gè piàoliang de gōngyuán.',
        vi: 'Phía trước nhà tôi có một công viên rất đẹp.',
      },
    ],
  },

  // Unit 7: Trường học, Lớp học & Tiếng Trung
  {
    id: 'g1-07-1',
    level: '1',
    unitId: 7,
    title: 'Động từ năng nguyện 会 và 能 (Biết kỹ năng vs Có khả năng / Được phép)',
    pattern: 'Chủ ngữ + 会 / 不会 + Động từ  |  Chủ ngữ + 能 / 不能 + Động từ',
    explanationVi:
      '会 (huì) chỉ kỹ năng đạt được nhờ học tập hoặc rèn luyện (会说汉语, 会写汉字, 会开车). 能 (néng) chỉ năng lực thực tế, điều kiện khách quan cho phép hoặc sự xin phép lịch sự (我能坐这里吗？今天生病了，不能去上课).',
    vietnamesePitfall:
      'Tiếng Việt đều có thể dịch hai từ này là “có thể / biết”, nên người học dễ nói nhầm “*我能说一点儿汉语” khi muốn khoe kỹ năng đã học (nên nói “我会说一点儿汉语”), hoặc hỏi xin phép bằng “*我会进来吗？” (sai — phải dùng “我能进来吗？” hoặc “我可以进来吗？”).',
    examples: [
      {
        zh: '我会说汉语，也会写一点儿汉字。',
        pinyin: 'Wǒ huì shuō Hànyǔ, yě huì xiě yìdiǎnr Hànzì.',
        vi: 'Tôi biết nói tiếng Trung, cũng biết viết một chút chữ Hán.',
      },
      {
        zh: '请问，我能在这儿拍照吗？',
        pinyin: 'Qǐngwèn, wǒ néng zài zhèr pāizhào ma?',
        vi: 'Xin hỏi, tôi có thể chụp ảnh ở đây không?',
      },
      {
        zh: '明天我有很多工作，不能和你去看电影了。',
        pinyin: 'Míngtiān wǒ yǒu hěn duō gōngzuò, bù néng hé nǐ qù kàn diànyǐng le.',
        vi: 'Ngày mai tôi có nhiều việc, không thể đi xem phim cùng bạn được rồi.',
      },
    ],
  },
  {
    id: 'g1-07-2',
    level: '1',
    unitId: 7,
    title: 'Câu hỏi cách thức với 怎么 và hỏi nhận xét với 怎么样',
    pattern: 'Chủ ngữ + 怎么 + Động từ？  |  Chủ ngữ + 怎么样？',
    explanationVi:
      '怎么 (zěnme) đặt TRƯỚC động từ để hỏi cách thức làm việc gì (“làm như thế nào”: 这个字怎么读？) hoặc hỏi nguyên nhân (“sao lại…”: 你怎么不高兴？). 怎么样 (zěnmeyàng) thường đặt ở CUỐI câu để hỏi ý kiến, đánh giá tình trạng hoặc đưa ra đề nghị (“thế nào?”).',
    vietnamesePitfall:
      'Hai lỗi hay gặp: (1) đặt 怎么 ra cuối câu như tiếng Việt “*这个字写怎么？” (phải đặt trước động từ: “这个字怎么写？”); (2) dùng nhầm 怎么 thay cho 怎么样 khi hỏi cảm nhận (“*北京的天气怎么？” → phải nói “北京的天气怎么样？”).',
    examples: [
      {
        zh: '老师，请问这个汉字怎么读、怎么写？',
        pinyin: 'Lǎoshī, qǐngwèn zhège Hànzì zěnme dú, zěnme xiě?',
        vi: 'Thưa thầy, xin hỏi chữ Hán này đọc thế nào và viết thế nào ạ?',
      },
      {
        zh: '你觉得今天的汉语课怎么样？',
        pinyin: 'Nǐ juéde jīntiān de Hànyǔ kè zěnmeyàng?',
        vi: 'Bạn thấy buổi học tiếng Trung hôm nay thế nào?',
      },
      {
        zh: '我们明天一起去图书馆学习，怎么样？',
        pinyin: 'Wǒmen míngtiān yìqǐ qù túshūguǎn xuéxí, zěnmeyàng?',
        vi: 'Ngày mai chúng mình cùng đến thư viện học nhé, thấy sao?',
      },
    ],
  },

  // Unit 8: Đi lại, Phương tiện & Địa điểm
  {
    id: 'g1-08-1',
    level: '1',
    unitId: 8,
    title: 'Câu liên động (连动句: Đi đâu làm gì & đi bằng phương tiện gì)',
    pattern: 'Chủ ngữ + 去 / 来 + Địa điểm + Động từ  |  Chủ ngữ + 坐 / 开 / 走 + Phương tiện + 去 + Địa điểm',
    explanationVi:
      'Câu liên động có hai (hoặc hơn) cụm động từ nối tiếp nhau thuộc cùng một chủ ngữ, KHÔNG cần thêm liên từ nối. Động từ trước chỉ phương tiện (坐出租车, 坐飞机) hoặc hướng di chuyển (去商店, 来中国), động từ sau chỉ mục đích hành động (买东西, 学习汉语), xếp đúng theo trình tự thời gian.',
    vietnamesePitfall:
      'Người Việt hay dịch sát “đi Bắc Kinh bằng máy bay” thành “*去北京坐飞机” (đảo ngược trình tự). Trong tiếng Trung, phương tiện phải thực hiện TRƯỚC rồi mới tới đích: “坐飞机去北京”. Không chèn chữ “用” hoặc “和” vào giữa hai hành động liên tiếp này.',
    examples: [
      {
        zh: '我每天坐公共汽车去学校上课。',
        pinyin: 'Wǒ měitiān zuò gōnggòng qìchē qù xuéxiào shàngkè.',
        vi: 'Mỗi ngày tôi đi xe buýt đến trường học bài.',
      },
      {
        zh: '下午我跟朋友去商店买新衣服。',
        pinyin: 'Xiàwǔ wǒ gēn péngyou qù shāngdiàn mǎi xīn yīfu.',
        vi: 'Buổi chiều tôi cùng bạn đi cửa hàng mua quần áo mới.',
      },
      {
        zh: '下个月他要坐火车去上海看朋友。',
        pinyin: 'Xià gè yuè tā yào zuò huǒchē qù Shànghǎi kàn péngyou.',
        vi: 'Tháng sau anh ấy sẽ đi tàu hỏa tới Thượng Hải thăm bạn.',
      },
    ],
  },
  {
    id: 'g1-08-2',
    level: '1',
    unitId: 8,
    title: 'Cấu trúc nhấn mạnh 是…的 cơ bản (Thời gian, nơi chốn, phương tiện đã xảy ra)',
    pattern: 'Chủ ngữ + 是 + [Thời gian / Địa điểm / Phương tiện] + Động từ (+ Tân ngữ) + 的',
    explanationVi:
      'Khi sự việc đã xảy ra rồi và người nói muốn hỏi hoặc nhấn mạnh vào chi tiết “khi nào, ở đâu, đi bằng gì, cùng với ai”, ta kẹp thông tin cần nhấn mạnh vào giữa 是 và Động từ + 的. Trong câu khẳng định, 是 đôi khi được lược nhẹ, nhưng 的 ở cuối câu nhất định phải giữ.',
    vietnamesePitfall:
      'Người Việt thường quên chữ 的 ở cuối câu (“*我是坐飞机来” → thiếu 的, phải là “我是坐飞机来的”) hoặc dùng nhầm cấu trúc này cho tương lai (“*我明天是坐飞机去的” → sai, tương lai nói “我明天坐飞机去”).',
    examples: [
      {
        zh: '请问，你是怎么来北京的？——我是坐飞机来的。',
        pinyin: 'Qǐngwèn, nǐ shì zěnme lái Běijīng de? — Wǒ shì zuò fēijī lái de.',
        vi: 'Xin hỏi, bạn đến Bắc Kinh bằng cách nào vậy? — Tôi đi máy bay đến.',
      },
      {
        zh: '你是哪一年开始学习汉语的？',
        pinyin: 'Nǐ shì nǎ yì nián kāishǐ xuéxí Hànyǔ de?',
        vi: 'Bạn bắt đầu học tiếng Trung vào năm nào thế?',
      },
      {
        zh: '我不是一个人去的，是和同学一起去的。',
        pinyin: 'Wǒ bú shì yí gè rén qù de, shì hé tóngxué yìqǐ qù de.',
        vi: 'Tôi không phải đi một mình, mà là đi cùng bạn học.',
      },
    ],
  },

  // Unit 9: Thời tiết, Mùa màng & Tự nhiên
  {
    id: 'g1-09-1',
    level: '1',
    unitId: 9,
    title: 'Câu vị ngữ tính từ với 很 và cấu trúc cảm thán 太…了',
    pattern: 'Chủ ngữ + 很 / 非常 + Tính từ  |  Chủ ngữ + 太 + Tính từ + 了！',
    explanationVi:
      'Trong câu khẳng định dùng tính từ làm vị ngữ, tiếng Trung thường thêm 很 (hěn) trước tính từ để câu cân bằng tự nhiên (chức năng ngữ pháp làm giảm sắc thái so sánh chứ không nhất thiết mang nghĩa “rất” nặng). Cấu trúc 太 + Tính từ + 了 diễn tả cảm thán mức độ cao (“quá… rồi!”), còn phủ định 不太 + Tính từ (không có 了) nghĩa là “không… lắm”.',
    vietnamesePitfall:
      'Hai lỗi phổ biến: (1) bỏ trống 很 trong câu trần thuật (“今天热” nghe cụt và mang hàm ý so sánh với hôm qua, nên nói “今天很热”); (2) dùng phủ định “*今天不太热了” thừa 了 — dạng phủ định 不太 + Tính từ KHÔNG đi kèm 了 (“今天不太热”).',
    examples: [
      {
        zh: '今天的天气很好，不太冷也不太热。',
        pinyin: 'Jīntiān de tiānqì hěn hǎo, bú tài lěng yě bú tài rè.',
        vi: 'Thời tiết hôm nay rất đẹp, không quá lạnh cũng không quá nóng.',
      },
      {
        zh: '夏天河内的天气太热了！',
        pinyin: 'Xiàtiān Hénèi de tiānqì tài rè le!',
        vi: 'Thời tiết mùa hè ở Hà Nội nóng quá đi mất!',
      },
      {
        zh: '这件衣服太漂亮了，我很喜欢。',
        pinyin: 'Zhè jiàn yīfu tài piàoliang le, wǒ hěn xǐhuan.',
        vi: 'Chiếc áo này đẹp quá trời luôn, tôi thích lắm.',
      },
    ],
  },
  {
    id: 'g1-09-2',
    level: '1',
    unitId: 9,
    title: 'Động từ 会 biểu thị dự đoán tương lai và trợ từ 了 báo hiệu thay đổi',
    pattern: 'Chủ ngữ + 会 / 不会 + Động từ (+ 的)  |  Chủ ngữ + Động từ / Tính từ + 了',
    explanationVi:
      'Ngoài nghĩa “biết kỹ năng”, 会 (huì) còn dùng để dự đoán khả năng xảy ra trong tương lai (“sẽ”: 明天会下雨吗？). Trợ từ ngữ khí 了 đặt ở cuối câu báo hiệu một trạng thái mới xuất hiện hoặc tình huống đã thay đổi so với trước (下雨了 = trời đổ mưa rồi, 天气冷了 = trời trở lạnh rồi).',
    vietnamesePitfall:
      'Nhiều bạn nhầm 会 với 要 khi dự đoán thời tiết: thời tiết không có ý chí chủ quan nên dùng 会 (“明天会下雨”) tự nhiên hơn hẳn. Khi thấy trời bất chợt mưa, tiếng Trung nói “下雨了！” (có 了 để báo sự chuyển biến từ không mưa sang mưa).',
    examples: [
      {
        zh: '你看，天阴了，下午可能会下雨。',
        pinyin: 'Nǐ kàn, tiān yīn le, xiàwǔ kěnéng huì xiàyǔ.',
        vi: 'Bạn xem kìa, trời âm u rồi, buổi chiều có thể sẽ mưa đấy.',
      },
      {
        zh: '放心吧，明天不会下雨的。',
        pinyin: 'Fàngxīn ba, míngtiān bú huì xiàyǔ de.',
        vi: 'Yên tâm đi, ngày mai sẽ không mưa đâu.',
      },
      {
        zh: '九月到了，天气慢慢凉快了。',
        pinyin: 'Jiǔyuè dào le, tiānqì mànmàn liángkuai le.',
        vi: 'Tháng Chín đến rồi, thời tiết dần mát mẻ lên rồi.',
      },
    ],
  },

  // Unit 10: Công việc, Sở thích & Giải trí
  {
    id: 'g1-10-1',
    level: '1',
    unitId: 10,
    title: 'Hành động đang diễn ra với 在 / 正在…呢',
    pattern: 'Chủ ngữ + 在 / 正在 + Động từ (+ Tân ngữ) + (呢)  |  Phủ định: 没(在) + Động từ',
    explanationVi:
      'Đặt 在 (zài) hoặc 正在 (zhèngzài) trước động từ — có thể kết hợp thêm trợ từ 呢 (ne) ở cuối câu — để diễn tả hành động đang diễn ra ngay tại thời điểm nói (tương đương “đang… đấy”). Phủ định dùng 没(有) hoặc 没在, KHÔNG dùng 不在.',
    vietnamesePitfall:
      'Cẩn thận phân biệt phủ định của 在 (vị trí) là 不在 (“他不在家”), còn phủ định của 在 (đang làm gì) là 没(在) (“他没看电视” hoặc “他没在看电视”, không nói “*他不在看电视”). Ngoài ra, không dùng 在 với động từ trạng thái như 是, 有, 认识.',
    examples: [
      {
        zh: '你在做什么呢？——我在听音乐呢。',
        pinyin: 'Nǐ zài zuò shénme ne? — Wǒ zài tīng yīnyuè ne.',
        vi: 'Bạn đang làm gì thế? — Tôi đang nghe nhạc đây.',
      },
      {
        zh: '哥哥正在房间里看电影，别吵他。',
        pinyin: 'Gēge zhèngzài fángjiān lǐ kàn diànyǐng, bié chǎo tā.',
        vi: 'Anh trai đang xem phim trong phòng, đừng làm ồn anh ấy.',
      },
      {
        zh: '我没在玩手机，我在看汉语书呢。',
        pinyin: 'Wǒ méi zài wán shǒujī, wǒ zài kàn Hànyǔ shū ne.',
        vi: 'Tôi không có đang nghịch điện thoại đâu, tôi đang đọc sách tiếng Trung đấy.',
      },
    ],
  },
  {
    id: 'g1-10-2',
    level: '1',
    unitId: 10,
    title: 'Phó từ 也 (cũng) và 都 (đều) — Quy tắc vị trí & kết hợp',
    pattern: 'Chủ ngữ + 也 + (都) + Động từ / Tính từ  |  Chủ ngữ (số nhiều) + 都 + Động từ / Tính từ',
    explanationVi:
      'Phó từ 也 (“cũng”) và 都 (“đều”) LUÔN đứng sau chủ ngữ và đứng trước động từ/tính từ. 都 tổng quát hóa toàn bộ chủ ngữ số nhiều đứng trước nó (我们都喜欢看电影). Khi 也 và 都 cùng xuất hiện trong một câu, thứ tự cố định là 也 đứng trước 都: 也都.',
    vietnamesePitfall:
      'Người Việt hay đặt 也 ở cuối câu giống “too” tiếng Anh hoặc dịch “cả tôi và anh ấy đều…” sai trật tự thành “*都我们去” (đúng: “我们都去”) hoặc “*我们也去都” (đúng: “我们也都去”). Chú ý sự khác biệt giữa 都不 (tất cả đều không) và 不都 (không phải tất cả đều).',
    examples: [
      {
        zh: '我喜欢听音乐，我妹妹也很喜欢听音乐。',
        pinyin: 'Wǒ xǐhuan tīng yīnyuè, wǒ mèimei yě hěn xǐhuan tīng yīnyuè.',
        vi: 'Tôi thích nghe nhạc, em gái tôi cũng rất thích nghe nhạc.',
      },
      {
        zh: '我们班的同学都很爱学习汉语。',
        pinyin: 'Wǒmen bān de tóngxué dōu hěn ài xuéxí Hànyǔ.',
        vi: 'Các bạn học trong lớp chúng tôi đều rất ham học tiếng Trung.',
      },
      {
        zh: '周末爸爸妈妈也都在家休息。',
        pinyin: 'Zhōumò bàba māma yě dōu zài jiā xiūxi.',
        vi: 'Cuối tuần bố mẹ cũng đều ở nhà nghỉ ngơi.',
      },
    ],
  },

  // Unit 11: Động từ & Tính từ thiết yếu
  {
    id: 'g1-11-1',
    level: '1',
    unitId: 11,
    title: 'Câu hỏi chính phản (V不V / A不A) và trợ từ đề nghị 吧',
    pattern: 'Chủ ngữ + V不V / A不A (+ Tân ngữ)？  |  Câu đề nghị / phỏng đoán + 吧',
    explanationVi:
      'Câu hỏi chính phản ghép dạng khẳng định và phủ định lại với nhau (是不是, 去不去, 忙不忙, 有没有) để hỏi trực tiếp mà KHÔNG thêm 吗. Với động từ/tính từ 2 âm tiết, có thể lặp gọn âm tiết đầu (高不高兴, 喜不喜欢). Trợ từ 吧 (ba) đặt cuối câu biểu thị lời rủ rê, đề nghị nhẹ nhàng hoặc phỏng đoán.',
    vietnamesePitfall:
      'Hai lỗi thường gặp: (1) vừa dùng chính phản vừa thêm 吗 (“*你去不去吗？” → sai, bỏ 吗); (2) đưa phó từ 很 vào câu chính phản (“*你很忙不忙？” → sai, bỏ 很, chỉ nói “你忙不忙？”).',
    examples: [
      {
        zh: '明天你去不去医院看王老师？',
        pinyin: 'Míngtiān nǐ qù bú qù yīyuàn kàn Wáng lǎoshī?',
        vi: 'Ngày mai bạn có đi bệnh viện thăm thầy Vương không?',
      },
      {
        zh: '今天工作忙不忙？累的话早点儿休息吧。',
        pinyin: 'Jīntiān gōngzuò máng bu máng? Lèi de huà zǎodiǎnr xiūxi ba.',
        vi: 'Hôm nay công việc có bận không? Nếu mệt thì nghỉ ngơi sớm đi nhé.',
      },
      {
        zh: '外面冷，咱们喝点儿热茶吧！',
        pinyin: 'Wàimiàn lěng, zánmen hē diǎnr rè chá ba!',
        vi: 'Ngoài trời lạnh đấy, chúng mình uống chút trà nóng nhé!',
      },
    ],
  },
  {
    id: 'g1-11-2',
    level: '1',
    unitId: 11,
    title: 'Phân biệt hai phó từ phủ định 不 vs 没(有)',
    pattern: '不 + Động từ (hiện tại/tương lai/ý định) / Tính từ  |  没(有) + Động từ (quá khứ) / 有',
    explanationVi:
      '不 (bù) phủ định thói quen, sự thật hiện tại, ý định tương lai và tính từ (我不喝咖啡, 明天不去, 今天不冷). 没(有) (méi/méiyǒu) dùng để phủ định động từ 有 và phủ định hành động ĐÃ KHÔNG xảy ra trong quá khứ (我昨天没去看电影).',
    vietnamesePitfall:
      'Người Việt hay nói “*昨天我不去学校” để kể chuyện hôm qua (câu này chỉ đúng nếu muốn nhấn mạnh ý chí bướng bỉnh, còn kể sự thật đơn thuần phải dùng 没: “昨天我没去学校”). Ngoài ra, khi đã dùng 没 phủ định quá khứ thì KHÔNG thêm 了 sau động từ (“*我没吃了” → sai; đúng: “我没吃”).',
    examples: [
      {
        zh: '我平时不喝咖啡，但我昨天喝了一杯。',
        pinyin: 'Wǒ píngshí bù hē kāfēi, dàn wǒ zuótiān hē le yì bēi.',
        vi: 'Ngày thường tôi không uống cà phê, nhưng hôm qua tôi có uống một ly.',
      },
      {
        zh: '昨天晚上他太忙了，没给我打电话。',
        pinyin: 'Zuótiān wǎnshang tā tài máng le, méi gěi wǒ dǎ diànhuà.',
        vi: 'Tối hôm qua anh ấy bận quá nên không gọi điện cho tôi.',
      },
      {
        zh: '这件衣服不大也不小，非常合适。',
        pinyin: 'Zhè jiàn yīfu bú dà yě bù xiǎo, fēicháng héshì.',
        vi: 'Chiếc áo này không to cũng không nhỏ, vô cùng vừa vặn.',
      },
    ],
  },

  // Unit 12: Tổng hợp & Sẵn sàng thi HSK 1
  {
    id: 'g1-12-1',
    level: '1',
    unitId: 12,
    title: 'Trật tự câu chuẩn trong tiếng Trung (S + Thời gian + Nơi chốn + V + O)',
    pattern: 'Chủ ngữ + [Thời gian] + [在 + Nơi chốn] + [Cách thức / Cùng ai] + Động từ + Tân ngữ',
    explanationVi:
      'Trật tự câu khung chuẩn của tiếng Trung đặt mọi thành phần bổ sung (thời gian, địa điểm, đối tượng đi cùng, phương tiện) vào TRƯỚC động từ chính. Thời gian có thể đứng ngay trước hoặc sau chủ ngữ, nhưng địa điểm (在…) và đối tượng đi cùng (和/跟…) luôn đứng trước động từ.',
    vietnamesePitfall:
      'Đây là lỗi tổng hợp dễ mất điểm nhất trong bài sắp xếp câu HSK: người Việt hay giữ thứ tự tiếng Việt “Tôi ăn cơm với bạn ở nhà hàng lúc 7 giờ tối”. Trong tiếng Trung phải sắp đúng thứ tự: “我晚上七点跟朋友在饭店吃饭”.',
    examples: [
      {
        zh: '我每天早上七点在家吃早饭。',
        pinyin: 'Wǒ měitiān zǎoshang qī diǎn zài jiā chī zǎofàn.',
        vi: 'Mỗi sáng lúc 7 giờ tôi ăn sáng ở nhà.',
      },
      {
        zh: '星期天下午她和同学在图书馆看书。',
        pinyin: 'Xīngqītiān xiàwǔ tā hé tóngxué zài túshūguǎn kànshū.',
        vi: 'Chiều Chủ nhật cô ấy đọc sách ở thư viện cùng bạn học.',
      },
      {
        zh: '明天上午九点我们在学校门口见面。',
        pinyin: 'Míngtiān shàngwǔ jiǔ diǎn wǒmen zài xuéxiào ménkǒu jiànmiàn.',
        vi: '9 giờ sáng mai chúng ta gặp nhau ở cổng trường nhé.',
      },
    ],
  },
  {
    id: 'g1-12-2',
    level: '1',
    unitId: 12,
    title: 'Liên từ 和, giới từ 给 và câu mời lịch sự với 请',
    pattern: 'Danh từ A + 和 + Danh từ B  |  Chủ ngữ + 给 + Ai + Động từ  |  请 + Động từ',
    explanationVi:
      '和 (hé, “và”) chủ yếu dùng nối hai danh từ hoặc cụm danh từ (không dùng nối hai mệnh đề dài). 给 (gěi) vừa là động từ (“cho/đưa”: 给我一本书), vừa là giới từ đặt trước động từ (“làm gì cho ai”: 给我打电话). 请 (qǐng, “xin mời/làm ơn”) đặt đầu câu tạo sắc thái lịch sự.',
    vietnamesePitfall:
      'Người Việt hay dùng 和 để nối hai câu giống chữ “và” (“*我学习汉语，和我喜欢音乐” → không tự nhiên, bỏ 和 hoặc dùng 也). Ngoài ra, với giới từ 给 phải đặt TRƯỚC động từ: “我给妈妈打电话” (không nói “*我打电话给妈妈” ở trình độ chuẩn HSK 1).',
    examples: [
      {
        zh: '请坐！请问您想喝茶还是喝水？',
        pinyin: 'Qǐng zuò! Qǐngwèn nín xiǎng hē chá háishi hē shuǐ?',
        vi: 'Xin mời ngồi! Xin hỏi ngài muốn uống trà hay uống nước ạ?',
      },
      {
        zh: '爸爸给我买了一台新电脑。',
        pinyin: 'Bàba gěi wǒ mǎi le yì tái xīn diànnǎo.',
        vi: 'Bố đã mua cho tôi một chiếc máy tính mới.',
      },
      {
        zh: '苹果和西瓜都是我最爱吃的水果。',
        pinyin: 'Píngguǒ hé xīguā dōu shì wǒ zuì ài chī de shuǐguǒ.',
        vi: 'Táo và dưa hấu đều là những loại trái cây tôi thích ăn nhất.',
      },
    ],
  },

  // =========================================================================
  // HSK 2 — 20 ĐIỂM NGỮ PHÁP SƠ CẤP NÂNG CAO (Units 1–8)
  // =========================================================================

  // Unit 1: Kế hoạch, Du lịch & Kỳ nghỉ (3 điểm)
  {
    id: 'g2-01-1',
    level: '2',
    unitId: 1,
    title: 'Trợ từ động thái 过 (Kinh nghiệm đã từng trải qua)',
    pattern: 'Chủ ngữ + Động từ + 过 (+ Tân ngữ)  |  Phủ định: 没(有) + Động từ + 过',
    explanationVi:
      'Đặt 过 (guo, thanh nhẹ) ngay sau động từ để nhấn mạnh kinh nghiệm từng xảy ra trong quá khứ và hiện tại đã chấm dứt (“đã từng…”). Dạng phủ định dùng 没(有) + V + 过 (vẫn GIỮ chữ 过!). Câu hỏi có thể dùng cuối câu …过吗？ hoặc …过没有？.',
    vietnamesePitfall:
      'Hai lỗi rất hay gặp: (1) bỏ mất 过 khi phủ định (sai: “*我没去北京” khi muốn nói “chưa từng đến Bắc Kinh” — phải nói “我没去过北京”); (2) dùng nhầm 过 thay 了 cho việc mới xảy ra không mang tính trải nghiệm (chẳng hạn ăn cơm sáng hôm nay dùng 吃了, không dùng 吃过 trừ khi nói “từng ăn thử món này”).',
    examples: [
      {
        zh: '我去过两次北京，但还没去过上海。',
        pinyin: 'Wǒ qùguo liǎng cì Běijīng, dàn hái méi qùguo Shànghǎi.',
        vi: 'Tôi đã từng đi Bắc Kinh hai lần, nhưng vẫn chưa từng đi Thượng Hải.',
      },
      {
        zh: '你吃过正宗的北京烤鸭没有？',
        pinyin: 'Nǐ chīguo zhèngzōng de Běijīng kǎoyā méiyǒu?',
        vi: 'Bạn đã từng ăn vịt quay Bắc Kinh chính gốc chưa?',
      },
      {
        zh: '这部电影我以前看过，非常有意思。',
        pinyin: 'Zhè bù diànyǐng wǒ yǐqián kànguo, fēicháng yǒu yìsi.',
        vi: 'Bộ phim này trước đây tôi đã từng xem rồi, rất thú vị.',
      },
    ],
  },
  {
    id: 'g2-01-2',
    level: '2',
    unitId: 1,
    title: 'Cấu trúc sắp xảy ra 快要…了 / 要…了 / 就要…了',
    pattern: 'Chủ ngữ + 快(要) / 要 + V / A + 了  |  [Thời gian cụ thể] + Chủ ngữ + 就要 + V + 了',
    explanationVi:
      'Cả 快要…了, 快…了, 要…了 và 就要…了 đều biểu thị hành động hoặc trạng thái sắp xảy ra trong tương lai rất gần (“sắp… rồi”). Điểm phân biệt quan trọng: khi trong câu có mốc thời gian cụ thể (ví dụ 明天, 下个月, 还有十分钟), BẮT BUỘC dùng 就要…了 chứ không dùng 快要…了.',
    vietnamesePitfall:
      'Rất nhiều học viên nói “*明天快要放假了” hay “*下星期快要考试了”. Khi đã có từ chỉ thời gian cụ thể đứng trước (明天, 下星期, 八点), không được dùng 快/快要 mà phải đổi sang 就要: “明天就要放假了”.',
    examples: [
      {
        zh: '快要下雨了，我们赶紧回酒店吧！',
        pinyin: 'Kuàiyào xiàyǔ le, wǒmen gǎnjǐn huí jiǔdiàn ba!',
        vi: 'Trời sắp mưa rồi, chúng mình mau về khách sạn thôi!',
      },
      {
        zh: '下个月我就要去中国旅游了，真高兴！',
        pinyin: 'Xià gè yuè wǒ jiùyào qù Zhōngguó lǚyóu le, zhēn gāoxìng!',
        vi: 'Tháng sau tôi sắp được sang Trung Quốc du lịch rồi, vui quá!',
      },
      {
        zh: '火车还有五分钟就要开了，快上车吧。',
        pinyin: 'Huǒchē hái yǒu wǔ fēnzhōng jiùyào kāi le, kuài shàngchē ba.',
        vi: 'Chỉ còn năm phút nữa là tàu chạy rồi, mau lên tàu đi.',
      },
    ],
  },
  {
    id: 'g2-01-3',
    level: '2',
    unitId: 1,
    title: 'Giới từ chỉ khoảng cách 离 (离…近/远) và khoảng phạm vi 从…到…',
    pattern: 'A + 离 + B + 很近 / 很远 / [Số km]  |  从 + [Điểm đầu] + 到 + [Điểm cuối]',
    explanationVi:
      'Giới từ 离 (lí, “cách”) dùng để nói khoảng cách không gian hoặc thời gian giữa hai mốc A và B (我家离机场很远, 离放假还有三天). Cấu trúc 从…到… (“từ… đến…”) diễn tả điểm bắt đầu và điểm kết thúc cả về thời gian lẫn địa điểm.',
    vietnamesePitfall:
      'Người Việt hay nói “*我家很远从学校” hoặc “*从我家离学校很近” (trộn nhầm 从 và 离). Ghi nhớ: khi có tính từ 近/远 hoặc số đo khoảng cách, dùng “A 离 B + 远/近”; khi chỉ quãng đường di chuyển hoặc khung thời gian, dùng “从 A 到 B”.',
    examples: [
      {
        zh: '酒店离火车站不太远，坐出租车十分钟就到。',
        pinyin: 'Jiǔdiàn lí huǒchēzhàn bú tài yuǎn, zuò chūzūchē shí fēnzhōng jiù dào.',
        vi: 'Khách sạn cách ga tàu hỏa không xa lắm, đi taxi 10 phút là tới.',
      },
      {
        zh: '离春节还有两个星期，我已经买好机票了。',
        pinyin: 'Lí Chūnjié hái yǒu liǎng gè xīngqī, wǒ yǐjīng mǎihǎo jīpiào le.',
        vi: 'Còn hai tuần nữa là đến Tết Nguyên đán, tôi đã mua sẵn vé máy bay rồi.',
      },
      {
        zh: '从我家到飞机场大概需要一个小时。',
        pinyin: 'Cóng wǒ jiā dào fēijīchǎng dàgài xūyào yí gè xiǎoshí.',
        vi: 'Từ nhà tôi đến sân bay mất khoảng một tiếng đồng hồ.',
      },
    ],
  },

  // Unit 2: Sức khỏe, Nghỉ ngơi & Cơ thể (3 điểm)
  {
    id: 'g2-02-1',
    level: '2',
    unitId: 2,
    title: 'Câu cầu khiến phủ định với 别 và 不要 (Đừng…)',
    pattern: '别 / 不要 + Động từ (+ Tân ngữ) (+ 了)！',
    explanationVi:
      '别 (bié) và 不要 (búyào) đứng trước động từ (hoặc tính từ biểu cảm như 紧张, 客气) để khuyên ngăn hoặc cấm đoán ai làm việc gì (“đừng…”). 别 dùng tự nhiên, thân mật hơn trong giao tiếp hằng ngày; 不要 mang sắc thái trang trọng hoặc nghiêm nghị hơn. Thêm 了 ở cuối câu mang nghĩa “đừng làm nữa (dừng việc đang làm lại)”.',
    vietnamesePitfall:
      'Khi muốn khuyên ai “đừng lo lắng / đừng buồn”, không dùng 不 đứng một mình (sai: “*你不要紧张吗？” hoặc “*你不着急！”). Phải dùng 别/不要: “别着急！”, “不要担心！”.',
    examples: [
      {
        zh: '你感冒了，别喝冰水了，多喝点儿热水吧。',
        pinyin: 'Nǐ gǎnmào le, bié hē bīngshuǐ le, duō hē diǎnr rèshuǐ ba.',
        vi: 'Bạn bị cảm rồi, đừng uống nước đá nữa, uống thêm chút nước ấm đi.',
      },
      {
        zh: '医生说最近不要太累，每天都要按时吃药。',
        pinyin: 'Yīshēng shuō zuìjìn búyào tài lèi, měitiān dōu yào ànshí chīyào.',
        vi: 'Bác sĩ dặn dạo này đừng làm việc quá sức, ngày nào cũng phải uống thuốc đúng giờ.',
      },
      {
        zh: '别玩手机了，已经十一点多了，快睡觉吧！',
        pinyin: 'Bié wán shǒujī le, yǐjīng shíyī diǎn duō le, kuài shuìjiào ba!',
        vi: 'Đừng nghịch điện thoại nữa, hơn 11 giờ rồi, mau đi ngủ đi!',
      },
    ],
  },
  {
    id: 'g2-02-2',
    level: '2',
    unitId: 2,
    title: 'Câu phức nhân quả 因为…所以… (Bởi vì… cho nên…)',
    pattern: '因为 + [Nguyên nhân], 所以 + [Kết quả]',
    explanationVi:
      'Cặp liên từ 因为…所以… nối mệnh đề nguyên nhân với mệnh đề kết quả. Khác với tiếng Anh (không dùng đồng thời because và so), tiếng Trung RẤT THƯỜNG dùng trọn cặp 因为…所以… trong cùng một câu, hoặc chỉ dùng một trong hai vế tùy ngữ cảnh.',
    vietnamesePitfall:
      'Chú ý vị trí chủ ngữ khi cả hai vế cùng một chủ ngữ: chủ ngữ có thể đứng trước hoặc sau 因为 (“我因为生病，所以没来” hoặc “因为我生病，所以我没来”). Tuyệt đối không đặt 所以 ở đầu câu trước 因为 theo kiểu nói ngược tiếng Việt (“*所以我没去，因为下雨” → sai!).',
    examples: [
      {
        zh: '因为昨晚没睡好，所以我今天头有点儿疼。',
        pinyin: 'Yīnwèi zuówǎn méi shuìhǎo, suǒyǐ wǒ jīntiān tóu yǒudiǎnr téng.',
        vi: 'Vì tối qua ngủ không ngon giấc nên hôm nay tôi hơi đau đầu.',
      },
      {
        zh: '他因为每天坚持跑步，所以身体非常健康。',
        pinyin: 'Tā yīnwèi měitiān jiānchí pǎobù, suǒyǐ shēntǐ fēicháng jiànkāng.',
        vi: 'Bởi vì ngày nào anh ấy cũng kiên trì chạy bộ nên sức khỏe rất tốt.',
      },
      {
        zh: '今天外面风太大，所以我不想出去散步。',
        pinyin: 'Jīntiān wàimiàn fēng tài dà, suǒyǐ wǒ bù xiǎng chūqù sànbù.',
        vi: 'Hôm nay ngoài trời gió lớn quá, cho nên tôi không muốn ra ngoài đi dạo.',
      },
    ],
  },
  {
    id: 'g2-02-3',
    level: '2',
    unitId: 2,
    title: 'Phó từ tần suất 经常 / 总是 và cấu trúc khuyên nhủ 多 / 少 + Động từ',
    pattern: 'Chủ ngữ + 经常 / 总是 + Động từ  |  多 / 少 + Động từ (+ Tân ngữ)',
    explanationVi:
      '经常 (jīngcháng, “thường xuyên”) diễn tả tần suất cao một cách khách quan; 总是 (zǒngshì, “luôn luôn”) nhấn mạnh sự lặp lại không đổi (hay kèm sắc thái phàn nàn nhẹ). Hình dung từ 多 (“nhiều”) và 少 (“ít”) đặt TRƯỚC động từ biểu thị lời khuyên làm nhiều hơn hoặc ít đi một việc gì (多喝水, 少熬夜).',
    vietnamesePitfall:
      'Người Việt hay nói theo trật tự tiếng Việt “uống nước nhiều vào” thành “*喝水多” hoặc “*吃糖少”. Trong tiếng Trung, 多 và 少 làm trạng ngữ phải đứng TRƯỚC động từ: “多喝水”, “少吃糖”.',
    examples: [
      {
        zh: '医生让我多吃蔬菜和水果，少吃油腻的东西。',
        pinyin: 'Yīshēng ràng wǒ duō chī shūcài hé shuǐguǒ, shǎo chī yóunì de dōngxi.',
        vi: 'Bác sĩ bảo tôi ăn nhiều rau củ trái cây và ăn ít đồ dầu mỡ lại.',
      },
      {
        zh: '他工作太忙了，经常加班到晚上九点。',
        pinyin: 'Tā gōngzuò tài máng le, jīngcháng jiābān dào wǎnshang jiǔ diǎn.',
        vi: 'Anh ấy bận công việc quá, thường xuyên tăng ca đến 9 giờ tối.',
      },
      {
        zh: '你怎么总是忘记带雨伞呢？',
        pinyin: 'Nǐ zěnme zǒngshì wàngjì dài yǔsǎn ne?',
        vi: 'Sao bạn lúc nào cũng quên mang ô thế nhỉ?',
      },
    ],
  },

  // Unit 3: Nhà hàng, Món ngon & Mời khách (2 điểm)
  {
    id: 'g2-03-1',
    level: '2',
    unitId: 3,
    title: 'Trợ từ 了: Hoàn thành hành động (V+了) vs Biến đổi trạng thái (cuối câu 了)',
    pattern: 'Chủ ngữ + Động từ + 了 + [Số lượng / Định ngữ] + Tân ngữ  |  Câu trần thuật + 了',
    explanationVi:
      '了 có hai vị trí khác nghĩa nhau rõ rệt: (1) 了 động thái đặt ngay sau động từ (V+了) đánh dấu hành động đã hoàn tất (tân ngữ theo sau thường có số lượng hoặc định ngữ cụ thể: 点了三个菜); (2) 了 ngữ khí đặt cuối câu báo hiệu sự thay đổi tình huống hoặc cập nhật trạng thái mới (我吃饱了, 菜来了). Khi hành động đã xong và vẫn tiếp diễn đến hiện tại, có thể dùng song 了 (V+了…了).',
    vietnamesePitfall:
      'Lỗi rất hay gặp là nói cụt “*我吃了饭” rồi dừng (nghe như câu chưa xong — nếu kết thúc câu phải nói “我吃饭了” hoặc thêm số lượng “我吃了一碗饭”). Ngoài ra, tuyệt đối KHÔNG gắn 了 cho thói quen lặp lại hằng ngày (“*我每天喝了一杯茶” → sai, bỏ 了).',
    examples: [
      {
        zh: '我们点了四个菜和一盘饺子，够吃了吧？',
        pinyin: 'Wǒmen diǎn le sì gè cài hé yì pán jiǎozi, gòu chī le ba?',
        vi: 'Chúng mình đã gọi bốn món ăn và một đĩa sủi cảo, đủ ăn rồi nhỉ?',
      },
      {
        zh: '服务员，菜都已经上齐了，我们可以开动了。',
        pinyin: 'Fúwùyuán, cài dōu yǐjīng shàngqí le, wǒmen kěyǐ kāidòng le.',
        vi: 'Phục vụ ơi, món ăn đều lên đủ cả rồi, chúng mình bắt đầu ăn thôi.',
      },
      {
        zh: '我吃了饭就去咖啡店找你。',
        pinyin: 'Wǒ chī le fàn jiù qù kāfēidiàn zhǎo nǐ.',
        vi: 'Tôi ăn cơm xong sẽ sang quán cà phê tìm bạn ngay.',
      },
    ],
  },
  {
    id: 'g2-03-2',
    level: '2',
    unitId: 3,
    title: 'Lặp lại động từ (VV / V一V / ABAB) và bổ ngữ thời lượng cơ bản',
    pattern: 'VV / V一V / V了V (尝尝, 看一看)  |  Động từ + (了) + Thời lượng',
    explanationVi:
      'Lặp lại động từ (看看, 尝尝, 休息休息) tạo sắc thái nhẹ nhàng, ngắn gọn, thân mật (“thử… xem sao / một chút”). Động từ 1 âm tiết lặp thành AA / A一A / A了A (quá khứ); động từ 2 âm tiết lặp thành ABAB (không phải AABB!). Để nói hành động kéo dài bao lâu, đặt thời lượng SAU động từ (等了十分钟).',
    vietnamesePitfall:
      'Hai bẫy lớn: (1) lặp sai động từ 2 âm tiết kiểu tính từ (sai: “*休休息息” — động từ phải lặp ABAB: “休息休息”); (2) với động từ mang tân ngữ như 吃饭, 睡觉, 游泳, không nói “*我睡觉了八个小时”, mà phải tách hoặc lặp động từ: “我睡了八个小时觉” hoặc “我睡觉睡了八个小时”.',
    examples: [
      {
        zh: '这道鱼香肉丝特别好吃，你快尝尝吧！',
        pinyin: 'Zhè dào yúxiāng ròusī tèbié hǎochī, nǐ kuài chángchang ba!',
        vi: 'Món thịt xé xào vị cá này ngon cực kỳ, bạn mau nếm thử đi!',
      },
      {
        zh: '你先坐一会儿，看看菜单，想吃什么随便点。',
        pinyin: 'Nǐ xiān zuò yíhuìr, kànkan càidān, xiǎng chī shénme suíbiàn diǎn.',
        vi: 'Bạn cứ ngồi một lát, xem qua thực đơn đi, muốn ăn gì cứ gọi thoải mái.',
      },
      {
        zh: '这家餐厅生意真好，我们等了半个小时才坐下。',
        pinyin: 'Zhè jiā cāntīng shēngyi zhēn hǎo, wǒmen děng le bàn gè xiǎoshí cái zuòxia.',
        vi: 'Nhà hàng này làm ăn phát đạt thật, chúng tôi đợi nửa tiếng mới có chỗ ngồi.',
      },
    ],
  },

  // Unit 4: So sánh, Chọn đồ & Màu sắc (3 điểm)
  {
    id: 'g2-04-1',
    level: '2',
    unitId: 4,
    title: 'Câu so sánh hơn với 比 (Khẳng định, phủ định 没有 & mức độ chênh lệch)',
    pattern: 'A + 比 + B + Tính từ (+ 一点儿 / 得多 / Số cụ thể)  |  A + 没有 + B + (那么) + Tính từ',
    explanationVi:
      'Cấu trúc A 比 B + Tính từ dùng để so sánh hơn (“A … hơn B”). Muốn nhấn mạnh mức độ chênh lệch, đặt 一点儿 (một chút), 得多 / 多了 (nhiều lắm) hoặc con số cụ thể ở SAU tính từ. Phủ định thông dụng nhất là A 没有 B + Tính từ (“A không… bằng B”) hoặc A 不比 B + Tính từ (“A không hề… hơn B”).',
    vietnamesePitfall:
      'Lỗi kinh điển nhất HSK 2: thêm 很/非常 vào trước tính từ trong câu 比 (sai: “*这件比那件很贵”!). Trong câu 比 TUYỆT ĐỐI không dùng 很, 非常, 真 — muốn nói “đắt hơn nhiều” phải đặt 得多/多了 ở sau: “这件比那件贵得多”.',
    examples: [
      {
        zh: '这件红色的裙子比那件白色的贵五十块钱。',
        pinyin: 'Zhè jiàn hóngsè de qúnzi bǐ nà jiàn báisè de guì wǔshí kuài qián.',
        vi: 'Chiếc váy màu đỏ này đắt hơn chiếc màu trắng kia 50 tệ.',
      },
      {
        zh: '今天的西瓜比昨天甜得多，再买一个吧。',
        pinyin: 'Jīntiān de xīguā bǐ zuótiān tián de duō, zài mǎi yí gè ba.',
        vi: 'Dưa hấu hôm nay ngọt hơn hôm qua nhiều lắm, mua thêm một quả nữa đi.',
      },
      {
        zh: '那家店的东西没有这家便宜。',
        pinyin: 'Nà jiā diàn de dōngxi méiyǒu zhè jiā piányi.',
        vi: 'Đồ ở tiệm kia không rẻ bằng tiệm này.',
      },
    ],
  },
  {
    id: 'g2-04-2',
    level: '2',
    unitId: 4,
    title: 'Câu so sánh ngang bằng 跟 / 和…一样',
    pattern: 'A + 跟 / 和 + B + (不)一样 (+ Tính từ)',
    explanationVi:
      'Cấu trúc A 跟/和 B 一样 diễn tả A giống hệt B; nếu thêm tính từ phía sau (一样大, 一样高, 一样贵) thì so sánh ngang bằng về phương diện cụ thể đó. Phủ định thêm 不 trước 一样 thành 不一样 (“không giống nhau”).',
    vietnamesePitfall:
      'Người Việt hay đặt tính từ sai chỗ kiểu “*这双鞋大一样那双” hoặc quên 和/跟. Trật tự cố định là: A + 跟/和 + B + 一样 + Tính từ (“这双鞋和那双一样大”). Chú ý với câu phủ định có tính từ, thường chỉ nói “A 跟 B 不一样大” hoặc chuyển sang dùng 没有.',
    examples: [
      {
        zh: '这件蓝色衬衫的价格和那件白色的一样。',
        pinyin: 'Zhè jiàn lánsè chènshān de jiàgé hé nà jiàn báisè de yíyàng.',
        vi: 'Giá của chiếc sơ mi xanh lam này giống hệt chiếc màu trắng kia.',
      },
      {
        zh: '妹妹现在跟姐姐一样高了。',
        pinyin: 'Mèimei xiànzài gēn jiějie yíyàng gāo le.',
        vi: 'Em gái bây giờ đã cao bằng chị gái rồi.',
      },
      {
        zh: '这两个杯子的颜色看起来不一样。',
        pinyin: 'Zhè liǎng gè bēizi de yánsè kàn qǐlái bù yíyàng.',
        vi: 'Màu sắc của hai chiếc cốc này trông không giống nhau.',
      },
    ],
  },
  {
    id: 'g2-04-3',
    level: '2',
    unitId: 4,
    title: 'Cụm chữ 的 (的字短语) và phân biệt 有点儿 vs 一点儿',
    pattern: 'Tính từ / Đại từ / Động từ + 的 (lược danh từ)  |  有点儿 + A  vs  A + 一点儿',
    explanationVi:
      'Khi danh từ đã rõ trong ngữ cảnh, có thể lược bỏ danh từ và giữ lại phần định ngữ + 的 (红的 = cái màu đỏ, 新的 = cái mới, 我买的 = cái tôi mua). Phân biệt 有点儿 và 一点儿: 有点儿 đứng TRƯỚC tính từ (thường chê nhẹ, không vừa ý: 有点儿贵); 一点儿 đứng SAU tính từ (so sánh/mong muốn: 便宜一点儿) hoặc trước danh từ (一点儿水).',
    vietnamesePitfall:
      'Lỗi siêu kinh điển: trộn vị trí của 有点儿 và 一点儿 thành “*这件贵有点儿” (sai → “这件有点儿贵”) hoặc “*能有点儿便宜吗？” (sai → “能便宜一点儿吗？”). Ghi nhớ mẹo: “CÓ (有) đứng trước chê bai, MỘT (一) đứng sau đề nghị/so sánh”.',
    examples: [
      {
        zh: '我不喜欢黑色的，请给我拿一件蓝色的吧。',
        pinyin: 'Wǒ bù xǐhuan hēisè de, qǐng gěi wǒ ná yí jiàn lánsè de ba.',
        vi: 'Tôi không thích cái màu đen, làm ơn lấy cho tôi một chiếc màu xanh lam nhé.',
      },
      {
        zh: '这双鞋子有点儿小，有没有大一点儿的？',
        pinyin: 'Zhè shuāng xiézi yǒudiǎnr xiǎo, yǒu méiyǒu dà yìdiǎnr de?',
        vi: 'Đôi giày này hơi nhỏ một chút, có đôi nào lớn hơn chút không?',
      },
      {
        zh: '老板，这件衣服有点儿贵，能便宜一点儿吗？',
        pinyin: 'Lǎobǎn, zhè jiàn yīfu yǒudiǎnr guì, néng piányi yìdiǎnr ma?',
        vi: 'Ông chủ ơi, chiếc áo này hơi đắt, có thể bớt rẻ hơn chút không?',
      },
    ],
  },

  // Unit 5: Thể thao, Sở thích & Cuối tuần (3 điểm)
  {
    id: 'g2-05-1',
    level: '2',
    unitId: 5,
    title: 'Bổ ngữ trạng thái với 得 (Đánh giá trình độ, cách thức hành động)',
    pattern: 'Chủ ngữ + (Động từ + Tân ngữ) + Động từ + 得 + [Phó từ] + Tính từ',
    explanationVi:
      'Bổ ngữ trạng thái dùng trợ từ 得 (de) đứng sau động từ để miêu tả hoặc đánh giá mức độ, kết quả của động tác (跑得很快, 唱得很好听). Nếu động từ có mang tân ngữ (ví dụ 说汉语, 打篮球), BẮT BUỘC phải lặp lại động từ trước 得 (说汉语说得很流利) hoặc đưa tân ngữ lên trước chủ ngữ/động từ (他汉语说得很流利).',
    vietnamesePitfall:
      'Người Việt rất dễ dính lỗi “*他说汉语得很好” hoặc “*他打篮球得不错” (để tân ngữ chen vào giữa động từ và 得). Quy tắc sắt: chữ 得 PHẢI dính sát ngay sau động từ! Phải nói “他说汉语说得很好” hoặc gọn hơn là “他汉语说得很好”.',
    examples: [
      {
        zh: '他游泳游得非常快，比我快多了。',
        pinyin: 'Tā yóuyǒng yóu de fēicháng kuài, bǐ wǒ kuài duō le.',
        vi: 'Anh ấy bơi cực kỳ nhanh, nhanh hơn tôi nhiều lắm.',
      },
      {
        zh: '王兰唱歌唱得真好听，大家都鼓掌了。',
        pinyin: 'Wáng Lán chànggē chàng de zhēn hǎotīng, dàjiā dōu gǔzhǎng le.',
        vi: 'Vương Lan hát hay thật đấy, mọi người đều vỗ tay.',
      },
      {
        zh: '我今天起得太晚了，差点儿迟到。',
        pinyin: 'Wǒ jīntiān qǐ de tài wǎn le, chàdiǎnr chídào.',
        vi: 'Hôm nay tôi dậy muộn quá, suýt nữa thì đi trễ.',
      },
    ],
  },
  {
    id: 'g2-05-2',
    level: '2',
    unitId: 5,
    title: 'Tiếp diễn 正在…呢 và trợ từ trạng thái duy trì 着',
    pattern: 'Chủ ngữ + 正在 + V (+ O) + 呢  |  Chủ ngữ + V + 着 (+ O)  |  V1 + 着 + V2',
    explanationVi:
      '正在…呢 nhấn mạnh động tác ĐANG hoạt động tại thời điểm nói (正在踢足球呢). Còn trợ từ 着 (zhe) gắn sau động từ diễn tả trạng thái tĩnh đang duy trì sau khi động tác xảy ra (门开着 = cửa đang mở, 穿着红衣服 = đang mặc áo đỏ), hoặc hai động tác đồng thời V1着V2 (笑着说 = vừa cười vừa nói).',
    vietnamesePitfall:
      'Tiếng Việt cùng dịch là “đang”, nên học viên hay nói “*他正在穿一件红衣服” khi muốn tả trạng thái “anh ấy đang mặc áo đỏ” (nói vậy thành “đang loay hoay xỏ tay vào áo”!). Tả trạng thái mặc sẵn trên người phải dùng 着: “他穿着一件红衣服”.',
    examples: [
      {
        zh: '操场上很多学生正在踢足球呢。',
        pinyin: 'Cāochǎng shàng hěn duō xuésheng zhèngzài tī zúqiú ne.',
        vi: 'Trên sân vận động rất nhiều học sinh đang đá bóng đấy.',
      },
      {
        zh: '外面的门开着呢，你直接进来吧。',
        pinyin: 'Wàimiàn de mén kāizhe ne, nǐ zhíjiē jìnlái ba.',
        vi: 'Cửa ngoài đang mở đấy, bạn cứ vào thẳng đi.',
      },
      {
        zh: '周末我喜欢听着音乐喝咖啡，很放松。',
        pinyin: 'Zhōumò wǒ xǐhuan tīngzhe yīnyuè hē kāfēi, hěn fàngsōng.',
        vi: 'Cuối tuần tôi thích vừa nghe nhạc vừa uống cà phê, rất thư giãn.',
      },
    ],
  },
  {
    id: 'g2-05-3',
    level: '2',
    unitId: 5,
    title: 'Bổ ngữ động lượng 次 / 遍 và phân biệt 就 vs 才 (sớm/nhanh vs muộn/chậm)',
    pattern: 'Động từ + (了/过) + Số từ + 次 / 遍  |  Thời gian + 就 / 才 + Động từ',
    explanationVi:
      '次 (cì) chỉ số lần nói chung, còn 遍 (biàn) nhấn mạnh số lần thực hiện trọn vẹn từ đầu đến cuối (như đọc sách, nghe ghi âm, xem phim). Phó từ 就 (jiù) biểu thị sự việc xảy ra sớm, nhanh hoặc dễ dàng hơn dự kiến (thường đi với 了); 才 (cái) biểu thị muộn, chậm hoặc khó khăn hơn dự kiến (KHÔNG đi với 了 cuối câu).',
    vietnamesePitfall:
      'Hai lỗi thường xuyên mất điểm: (1) dùng 了 sau câu có 才 (“*他十点才来了” → sai! Bỏ 了: “他十点才来”); (2) đặt tân ngữ đại từ sai chỗ với 次/遍 (sai: “*我找过一次他” → đại từ nhân xưng đứng TRƯỚC động lượng: “我找过他一次”).',
    examples: [
      {
        zh: '这篇课文我读了三遍，现在记住了。',
        pinyin: 'Zhè piān kèwén wǒ dú le sān biàn, xiànzài jìzhù le.',
        vi: 'Bài khóa này tôi đã đọc trọn ba lượt rồi, giờ đã nhớ thuộc.',
      },
      {
        zh: '电影八点开始，他七点半就到了。',
        pinyin: 'Diànyǐng bā diǎn kāishǐ, tā qī diǎn bàn jiù dào le.',
        vi: 'Phim 8 giờ mới chiếu mà 7 giờ rưỡi anh ấy đã tới rồi.',
      },
      {
        zh: '昨天晚上他十一点半才回家，真辛苦。',
        pinyin: 'Zuótiān wǎnshang tā shíyī diǎn bàn cái huíjiā, zhēn xīnkǔ.',
        vi: 'Tối hôm qua tận 11 giờ rưỡi anh ấy mới về nhà, vất vả thật.',
      },
    ],
  },

  // Unit 6: Công việc, Học hành & Mục tiêu (2 điểm)
  {
    id: 'g2-06-1',
    level: '2',
    unitId: 6,
    title: 'Bổ ngữ kết quả cơ bản (完, 到, 见, 懂, 好, 错)',
    pattern: 'Chủ ngữ + Động từ + Bổ ngữ kết quả (完/到/见/懂/好/错) (+ 了) (+ Tân ngữ)',
    explanationVi:
      'Bổ ngữ kết quả ghép ngay sau động từ để nói rõ hành động đã đạt tới kết quả nào: 完 (xong: 做完), 到 (tới/đạt được: 找到, 买到), 见 (thấy/nghe thấy: 看见, 听见), 懂 (hiểu: 听懂, 看懂), 好 (ổn thỏa/xong xuôi: 准备好), 错 (nhầm: 写错). Phủ định dùng 没(有) + V + Kết quả (và bỏ 了).',
    vietnamesePitfall:
      'Người Việt hay nói rời kiểu “*我听但是不懂” hay “*我找书没有到” hoặc chèn tân ngữ vào giữa động từ và kết quả (“*我做作业完了” → sai! Phải nói “我做完作业了”). Đặc biệt phân biệt 看 (nhìn — hành động) vs 看见 (nhìn thấy — kết quả), 找 (tìm) vs 找到 (tìm thấy).',
    examples: [
      {
        zh: '今天的作业太多了，我还没做完呢。',
        pinyin: 'Jīntiān de zuòyè tài duō le, wǒ hái méi zuòwán ne.',
        vi: 'Bài tập hôm nay nhiều quá, tôi vẫn chưa làm xong nữa.',
      },
      {
        zh: '老师讲的语法我都听懂了，笔记也写好了。',
        pinyin: 'Lǎoshī jiǎng de yǔfǎ wǒ dōu tīngdǒng le, bǐjì yě xiěhǎo le.',
        vi: 'Ngữ pháp cô giáo giảng tôi đều nghe hiểu cả rồi, ghi chép cũng làm xong xuôi.',
      },
      {
        zh: '对不起，我刚才写错了一个汉字，马上改过来。',
        pinyin: 'Duìbuqǐ, wǒ gāngcái xiěcuò le yí gè Hànzì, mǎshàng gǎi guòlái.',
        vi: 'Xin lỗi, vừa nãy tôi viết nhầm một chữ Hán, tôi sửa lại ngay đây.',
      },
    ],
  },
  {
    id: 'g2-06-2',
    level: '2',
    unitId: 6,
    title: 'Câu phức chuyển ngoặt 虽然…但是… (Tuy… nhưng…)',
    pattern: '虽然 + [Sự thật / Nhượng bộ], 但是 / 可是 + [Kết quả trái ngược]',
    explanationVi:
      'Cặp liên từ 虽然…但是… (hoặc khẩu ngữ 虽然…可是…) thừa nhận một sự thật ở vế trước rồi lật sang một kết quả bất ngờ hoặc đối lập ở vế sau. Giống 因为…所以…, tiếng Trung dùng ĐỒNG THỜI cả 虽然 lẫn 但是 rất tự nhiên và chuẩn mực.',
    vietnamesePitfall:
      'Học viên quen ngữ pháp tiếng Anh hay bỏ mất vế 但是 hoặc quên đảo vị trí chủ ngữ khi hai vế có chủ ngữ khác nhau (khi chủ ngữ khác nhau, 虽然 phải đứng ĐẦU câu trước chủ ngữ 1: “虽然汉字很难，但是我喜欢学”). Không bao giờ kết hợp 虽然 với 所以!',
    examples: [
      {
        zh: '虽然汉语的声调有点儿难，但是非常有趣。',
        pinyin: 'Suīrán Hànyǔ de shēngdiào yǒudiǎnr nán, dànshì fēicháng yǒuqù.',
        vi: 'Tuy thanh điệu tiếng Trung hơi khó một chút, nhưng vô cùng thú vị.',
      },
      {
        zh: '他虽然每天工作很忙，可是从不忘记学习。',
        pinyin: 'Tā suīrán měitiān gōngzuò hěn máng, kěshì cóng bù wàngjì xuéxí.',
        vi: 'Anh ấy tuy mỗi ngày công việc rất bận, nhưng chưa bao giờ quên việc học.',
      },
      {
        zh: '这次考试虽然没拿满分，但已经比上次进步多了。',
        pinyin: 'Zhè cì kǎoshì suīrán méi ná mǎnfēn, dàn yǐjīng bǐ shàng cì jìnbù duō le.',
        vi: 'Kỳ thi lần này tuy chưa đạt điểm tuyệt đối, nhưng đã tiến bộ hơn lần trước nhiều rồi.',
      },
    ],
  },

  // Unit 7: Giúp đỡ, Hẹn gặp & Giao tiếp lịch sự (2 điểm)
  {
    id: 'g2-07-1',
    level: '2',
    unitId: 7,
    title: 'Câu kiêm ngữ với 让, 叫, 请 (Nhờ / Bảo / Mời ai làm gì)',
    pattern: 'Chủ ngữ + 让 / 叫 / 请 + Đối tượng + Động từ (+ Tân ngữ)',
    explanationVi:
      'Câu kiêm ngữ (兼语句) có đối tượng ở giữa vừa làm tân ngữ của động từ thứ nhất (让, 叫, 请) vừa làm chủ ngữ của động từ thứ hai. 请 (mời/nhờ) lịch sự nhất; 让 (bảo/nhờ/khiến) trung tính, dùng phổ biến nhất; 叫 (bảo/gọi) khẩu ngữ và sắc thái mạnh hơn (thường cấp trên/người lớn nói với người dưới).',
    vietnamesePitfall:
      'Tránh dịch “cô giáo bảo tôi…” theo kiểu dùng 说 (“*老师说我写作业” → sai! 说 không làm động từ sai khiến; phải dùng 让/叫: “老师让我写作业”). Nếu muốn phủ định “không cho phép ai làm gì”, đặt 不/没 trước 让: “妈妈不让我晚回家”.',
    examples: [
      {
        zh: '老师请大家明天早上八点准时到教室。',
        pinyin: 'Lǎoshī qǐng dàjiā míngtiān zǎoshang bā diǎn zhǔnshí dào jiàoshì.',
        vi: 'Cô giáo mời cả lớp 8 giờ sáng mai có mặt đúng giờ tại phòng học.',
      },
      {
        zh: '这件事让我非常感动，谢谢你的帮助！',
        pinyin: 'Zhè jiàn shì ràng wǒ fēicháng gǎndòng, xièxie nǐ de bāngzhù!',
        vi: 'Chuyện này khiến tôi vô cùng cảm động, cảm ơn sự giúp đỡ của bạn!',
      },
      {
        zh: '妈妈叫我下班以后顺便买点儿水果回家。',
        pinyin: 'Māma jiào wǒ xiàbān yǐhòu shùnbiàn mǎi diǎnr shuǐguǒ huíjiā.',
        vi: 'Mẹ bảo tôi tan làm xong tiện đường mua chút trái cây mang về nhà.',
      },
    ],
  },
  {
    id: 'g2-07-2',
    level: '2',
    unitId: 7,
    title: 'Phân biệt liên từ lựa chọn 还是 (câu hỏi) vs 或者 (câu trần thuật)',
    pattern: 'A + 还是 + B？（Câu hỏi lựa chọn）  |  A + 或者 + B。（Câu trần thuật）',
    explanationVi:
      'Cả 还是 (háishi) và 或者 (huòzhě) đều có nghĩa là “hay là / hoặc là”, nhưng phân công cực kỳ rạch ròi: 还是 dùng trong câu HỎI lựa chọn (hoặc câu tường thuật có mang ý phân vân chưa biết chọn gì như 我不知道去还是不去); còn 或者 chỉ dùng trong câu TRẦN THUẬT nêu các khả năng đều chấp nhận được.',
    vietnamesePitfall:
      'Tiếng Việt dùng chung chữ “hay / hoặc” cho cả hai loại câu, nên người học rất hay hỏi nhầm “*你喝茶或者咖啡？” (sai — câu hỏi phải dùng 还是: “你喝茶还是咖啡？”) hoặc trả lời “*星期六还是星期天都可以” (sai — câu khẳng định phải dùng 或者: “星期六或者星期天都可以”).',
    examples: [
      {
        zh: '咱们明天上午见面，还是下午见面？',
        pinyin: 'Zánmen míngtiān shàngwǔ jiànmiàn, háishi xiàwǔ jiànmiàn?',
        vi: 'Ngày mai chúng mình gặp nhau buổi sáng hay buổi chiều?',
      },
      {
        zh: '上午或者下午我都有空，看你的时间吧。',
        pinyin: 'Shàngwǔ huòzhě xiàwǔ wǒ dōu yǒukòng, kàn nǐ de shíjiān ba.',
        vi: 'Buổi sáng hoặc buổi chiều tôi đều rảnh, tùy theo lịch của bạn nhé.',
      },
      {
        zh: '我还没想好周末去爬山还是在家看电影。',
        pinyin: 'Wǒ hái méi xiǎnghǎo zhōumò qù páshān háishi zài jiā kàn diànyǐng.',
        vi: 'Tôi vẫn chưa nghĩ ra cuối tuần nên đi leo núi hay ở nhà xem phim.',
      },
    ],
  },

  // Unit 8: Tổng hợp & Về đích HSK 2 (2 điểm)
  {
    id: 'g2-08-1',
    level: '2',
    unitId: 8,
    title: 'Bổ ngữ xu hướng đơn giản (来 / 去) và giới từ phương hướng (往 / 向)',
    pattern: 'Động từ + 来 (hướng về người nói) / 去 (ra xa người nói)  |  往 / 向 + Phương hướng + Động từ',
    explanationVi:
      'Gắn 来 (lái) sau động từ chỉ hướng di chuyển TIẾN LẠI GẦN người nói (进来, 上来, 回来); gắn 去 (qù) chỉ hướng ĐI RA XA người nói (出去, 下去, 回去). Khi chỉ đường, dùng giới từ 往 (wǎng) hoặc 向 (xiàng) + phương hướng (左, 右, 前, 东) đứng TRƯỚC động từ (往前走, 向左拐).',
    vietnamesePitfall:
      'Lỗi trật tự khi có tân ngữ là ĐỊA ĐIỂM: địa điểm BẮT BUỘC đứng trước 来/去 (sai: “*他回来了家” → phải nói “他回家来了” hoặc “他回来了”). Khi chỉ đường, không đặt phương hướng sau động từ như tiếng Việt (“*走前面” → phải nói “往前走”).',
    examples: [
      {
        zh: '外面冷，你快进屋里来坐吧！',
        pinyin: 'Wàimiàn lěng, nǐ kuài jìn wūli lái zuò ba!',
        vi: 'Ngoài trời lạnh lắm, bạn mau vào trong nhà ngồi đi!',
      },
      {
        zh: '从这里一直往前走，到路口再往右拐就到了。',
        pinyin: 'Cóng zhèlǐ yìzhí wǎng qián zǒu, dào lùkǒu zài wǎng yòu guǎi jiù dào le.',
        vi: 'Từ đây đi thẳng về phía trước, tới ngã tư rồi rẽ phải là đến nơi.',
      },
      {
        zh: '楼上太吵了，我们下楼去散散步吧。',
        pinyin: 'Lóushàng tài chǎo le, wǒmen xiàlóu qù sànsanbù ba.',
        vi: 'Trên lầu ồn quá, chúng mình xuống lầu đi dạo chút đi.',
      },
    ],
  },
  {
    id: 'g2-08-2',
    level: '2',
    unitId: 8,
    title: 'Câu tồn hiện cơ bản và cấu trúc phủ định hoàn toàn 一…也/都 + 不/没',
    pattern: 'Nơi chốn + V + 着 + Danh từ (không xác định)  |  Chủ ngữ + 一 + Lượng từ (+ N) / 一点儿 + 也/都 + 不/没 + V/A',
    explanationVi:
      'Câu tồn hiện dùng cấu trúc “Nơi chốn + Động từ + 着 + Người/vật” để mô tả tại một vị trí có gì đang hiện diện (桌子上放着一本书, 墙上挂着一张画). Cấu trúc 一 + Lượng từ + 也/都 + 不/没 nhấn mạnh phủ định hoàn toàn (“một chút cũng không / một cái cũng không”).',
    vietnamesePitfall:
      'Trong câu tồn hiện, KHÔNG thêm 在 trước nơi chốn đầu câu (sai: “*在桌子上放着一本书” → bỏ 在: “桌子上放着一本书”). Trong cấu trúc 一…也不/没, phải có đủ bộ ba: 一(点儿/个) + 也/都 + 不/没, không được bỏ sót 也/都.',
    examples: [
      {
        zh: '桌子上放着一杯热咖啡和两本汉语词典。',
        pinyin: 'Zhuōzi shàng fàngzhe yì bēi rè kāfēi hé liǎng běn Hànyǔ cídiǎn.',
        vi: 'Trên bàn đang đặt một ly cà phê nóng và hai cuốn từ điển tiếng Trung.',
      },
      {
        zh: '今天太累了，我一点儿也不想出门。',
        pinyin: 'Jīntiān tài lèi le, wǒ yìdiǎnr yě bù xiǎng chūmén.',
        vi: 'Hôm nay mệt quá rồi, tôi một chút cũng không muốn ra khỏi nhà.',
      },
      {
        zh: '那个新来的同学很害羞，一句话都没说。',
        pinyin: 'Nàge xīn lái de tóngxué hěn hàixiū, yí jù huà dōu méi shuō.',
        vi: 'Bạn học mới đến kia rất nhút nhát, một câu cũng chẳng nói.',
      },
    ],
  },

  // =========================================================================
  // HSK 4 — 24 ĐIỂM NGỮ PHÁP TRUNG CẤP CỐT LÕI (Units 1–24)
  // =========================================================================

  {
    id: 'g4-01',
    level: '4',
    unitId: 1,
    title: 'Câu phức suy luận nhân quả 既然…，就… (Đã… thì…)',
    pattern: '既然 + [Sự thật đã biết / Tiền đề], (那 / 那么) + Chủ ngữ + 就 + [Kết luận / Đề nghị]',
    explanationVi:
      '既然 (jìrán) đưa ra một sự việc đã là sự thật hiển nhiên mà cả hai bên đều biết làm căn cứ, vế sau thường kết hợp 就 (hoặc 那就, 那么) để rút ra kết luận hợp lý, lời khuyên hoặc câu hỏi tu từ (“đã… rồi thì…”). Khác với 因为…所以… (giải thích nguyên nhân chưa biết), 既然…就… thiên về suy luận chủ quan dựa trên tiền đề đã rõ.',
    vietnamesePitfall:
      'Không được dùng 既然 để giải thích nguyên nhân khách quan thuần túy cho chuyện đã xảy ra (sai: “*既然昨天生病，所以我没来” — phải dùng 因为…所以…). 既然 đi cùng 就 / 那 / 何必, tuyệt đối KHÔNG ghép cặp với 所以.',
    examples: [
      {
        zh: '既然你已经决定辞职了，那就好好准备下一份工作吧。',
        pinyin: 'Jìrán nǐ yǐjīng juédìng cízhí le, nà jiù hǎohǎo zhǔnbèi xià yí fèn gōngzuò ba.',
        vi: 'Đã quyết định nghỉ việc rồi thì hãy chuẩn bị thật tốt cho công việc tiếp theo nhé.',
      },
      {
        zh: '既然大家都同意这个方案，咱们就按计划执行。',
        pinyin: 'Jìrán dàjiā dōu tóngyì zhège fāng’àn, zánmen jiù àn jìhuà zhíxíng.',
        vi: 'Mọi người đã đều đồng ý với phương án này rồi, vậy chúng ta cứ triển khai theo kế hoạch thôi.',
      },
      {
        zh: '你既然知道熬夜伤身体，为什么还不早点儿睡？',
        pinyin: 'Nǐ jìrán zhīdào áoyè shāng shēntǐ, wèishénme hái bù zǎodiǎnr shuì?',
        vi: 'Bạn đã biết thức khuya hại sức khỏe rồi, tại sao vẫn không ngủ sớm đi?',
      },
    ],
  },
  {
    id: 'g4-02',
    level: '4',
    unitId: 2,
    title: 'Câu giả thiết nhượng bộ 即使…，也… và phân biệt 即使 vs 虽然',
    pattern: '即使 + [Giả thiết / Tình huống cực đoan], (Chủ ngữ) + 也 + [Kết quả không đổi]',
    explanationVi:
      '即使 (jíshǐ, “cho dù / ngay cả khi”) giả định một tình huống cực đoan (chưa xảy ra hoặc coi như xảy ra) rồi khẳng định ở vế sau bằng 也 rằng kết quả vẫn không hề thay đổi. Điểm khác cốt lõi với 虽然: 虽然 nêu SỰ THẬT đã/đang tồn tại (đi với 但是/可是), còn 即使 nêu GIẢ THIẾT (đi với 也, KHÔNG đi với 但是).',
    vietnamesePitfall:
      'Lỗi cực kỳ phổ biến ở kỳ thi HSK 4 là ghép “*即使下雨，但是我也去” (sai! 即使 KHÔNG kết hợp với 但是, chỉ phối hợp với 也: “即使下雨，我也要去”). Ngoài ra, khi kể chuyện thực tế đã xảy ra (“Tuy hôm qua trời mưa…”), phải dùng 虽然, không dùng 即使.',
    examples: [
      {
        zh: '即使明天刮大风下大雨，比赛也会照常举行。',
        pinyin: 'Jíshǐ míngtiān guā dàfēng xià dàyǔ, bǐsài yě huì zhàocháng jǔxíng.',
        vi: 'Cho dù ngày mai gió to mưa lớn, cuộc thi vẫn sẽ diễn ra như thường lệ.',
      },
      {
        zh: '即使遇到再大的困难，我们也绝不轻言放弃。',
        pinyin: 'Jíshǐ yùdào zài dà de kùnnan, wǒmen yě jué bù qīngyán fàngqì.',
        vi: 'Ngay cả khi gặp khó khăn lớn đến đâu, chúng ta cũng tuyệt đối không dễ dàng bỏ cuộc.',
      },
      {
        zh: '虽然我只学了一年汉语，但即使看中文新闻也能懂个大概。',
        pinyin: 'Suīrán wǒ zhǐ xué le yì nián Hànyǔ, dàn jíshǐ kàn Zhōngwén xīnwén yě néng dǒng gè dàgài.',
        vi: 'Tuy tôi mới học tiếng Trung một năm, nhưng ngay cả đọc tin tức tiếng Hoa tôi cũng hiểu được đại khái.',
      },
    ],
  },
  {
    id: 'g4-03',
    level: '4',
    unitId: 3,
    title: 'Câu điều kiện không giới hạn 不管…，都 / 也…',
    pattern: '不管 + [Từ nghi vấn / A还是B / A不A / 多(么)+A], Chủ ngữ + 都 / 也 + …',
    explanationVi:
      '不管 (bùguǎn, “bất kể / mặc kệ”) diễn tả dù điều kiện có thay đổi ra sao thì kết quả ở vế sau vẫn luôn giữ nguyên. Vế sau 不管 BẮT BUỘC phải chứa yếu tố có tính lựa chọn hoặc bất định (như 谁, 什么, 怎么, 多难, A还是B, V不V), và vế sau phải có 都 hoặc 也 hô ứng.',
    vietnamesePitfall:
      'Cực kỳ chú ý: sau 不管 KHÔNG ĐƯỢC đặt một sự việc đơn lẻ cố định không có tính lựa chọn (sai: “*不管明天不下雨，我都去” → chỉ có 1 tình huống thì phải dùng 即使; muốn dùng 不管 phải thành cặp lựa chọn: “不管明天下不下雨，我都去”).',
    examples: [
      {
        zh: '不管工作多忙，他每天晚上都会抽时间陪孩子。',
        pinyin: 'Bùguǎn gōngzuò duō máng, tā měitiān wǎnshang dōu huì chōu shíjiān péi háizi.',
        vi: 'Bất kể công việc bận rộn thế nào, tối nào anh ấy cũng dành thời gian bên con.',
      },
      {
        zh: '不管你同意还是反对，这件事必须今天解决。',
        pinyin: 'Bùguǎn nǐ tóngyì háishi fǎnduì, zhè jiàn shì bìxū jīntiān jiějué.',
        vi: 'Bất kể bạn đồng ý hay phản đối, việc này nhất định phải giải quyết trong hôm nay.',
      },
      {
        zh: '不管遇到谁，她总是笑眯眯地主动打招呼。',
        pinyin: 'Bùguǎn yùdào shéi, tā zǒngshì xiàomīmī de zhǔdòng dǎ zhāohu.',
        vi: 'Bất kể gặp ai, cô ấy lúc nào cũng tươi cười chủ động chào hỏi.',
      },
    ],
  },
  {
    id: 'g4-04',
    level: '4',
    unitId: 4,
    title: 'Liên từ trang trọng 无论…，都 / 也… (So sánh với 不管)',
    pattern: '无论 + [Từ nghi vấn / Lựa chọn / 多么+A], …都 / 也 / 总…',
    explanationVi:
      '无论 (wúlùn, “vô luận / bất luận”) có cấu trúc và nghĩa tương đương 不管, nhưng mang sắc thái văn viết, trang trọng hơn (thường dùng trong phát biểu, báo chí, bài luận). Giống 不管, phía sau 无论 phải là mệnh đề có biến số/lựa chọn và vế sau hô ứng với 都, 也 hoặc 总.',
    vietnamesePitfall:
      'Không được nói “*无论怎么样，但是我都支持你” (thừa 但是) hoặc đặt tính từ đơn thuần không có 多/多么 (“*无论难，我都要试一试” → thiếu từ mức độ bất định, phải thêm 多/多么: “无论多难，我都要试一试”).',
    examples: [
      {
        zh: '无论在学习上还是在生活中，真诚都是最重要的品质。',
        pinyin: 'Wúlùn zài xuéxí shàng háishi zài shēnghuó zhōng, zhēnchéng dōu shì zuì zhòngyào de pǐnzhì.',
        vi: 'Bất luận trong học tập hay trong đời sống, sự chân thành đều là phẩm chất quan trọng nhất.',
      },
      {
        zh: '无论将来走到哪里，我都不会忘记家乡的味道。',
        pinyin: 'Wúlùn jiānglái zǒudào nǎlǐ, wǒ dōu bú huì wàngjì jiāxiāng de wèidào.',
        vi: 'Bất luận sau này đi đến phương trời nào, tôi cũng sẽ không quên hương vị quê hương.',
      },
      {
        zh: '无论情况多么复杂，我们都要保持冷静分析。',
        pinyin: 'Wúlùn qíngkuàng duōme fùzá, wǒmen dōu yào bǎochí lěngjìng fēnxī.',
        vi: 'Dù tình hình phức tạp đến đâu, chúng ta cũng phải giữ bình tĩnh để phân tích.',
      },
    ],
  },
  {
    id: 'g4-05',
    level: '4',
    unitId: 5,
    title: 'Câu tăng tiến 不仅…，而且… (Không những… mà còn…)',
    pattern: 'Chủ ngữ + 不仅…, 而且 / 还 / 也…  |  不仅 + S1…, 而且 + S2…',
    explanationVi:
      '不仅 (bùjǐn, tương đương 不但 nhưng văn viết, gãy gọn hơn) kết hợp với 而且 / 还 / 也 tạo câu phức tăng tiến: vế sau bổ sung tầng ý sâu hơn, mạnh hơn vế trước. Quy tắc vị trí chủ ngữ rất quan trọng: cùng 1 chủ ngữ thì Chủ ngữ đứng TRƯỚC 不仅; khác chủ ngữ thì 不仅 đứng TRƯỚC chủ ngữ 1.',
    vietnamesePitfall:
      'Rất nhiều thí sinh HSK 4 bị trừ điểm câu sắp xếp vì đặt sai vị trí chủ ngữ: khi 2 vế cùng nói về một người, phải nói “他不仅会说汉语，而且会说日语” (KHÔNG nói “*不仅他会说汉语，而且会说日语”). Chỉ đặt 不仅 trước chủ ngữ khi hai vế có hai chủ ngữ khác nhau (“不仅他喜欢，而且我也喜欢”).',
    examples: [
      {
        zh: '这家公司不仅薪水高，而且工作氛围也特别好。',
        pinyin: 'Zhè jiā gōngsī bùjǐn xīnshuǐ gāo, érqiě gōngzuò fēnwéi yě tèbié hǎo.',
        vi: 'Công ty này không những lương cao mà bầu không khí làm việc cũng rất tuyệt.',
      },
      {
        zh: '不仅年轻人喜欢网购，而且很多老年人也学会了用手机下单。',
        pinyin: 'Bùjǐn niánqīngrén xǐhuan wǎnggòu, érqiě hěn duō lǎoniánrén yě xuéhuì le yòng shǒujī xiàdān.',
        vi: 'Không chỉ giới trẻ thích mua sắm trực tuyến, mà rất nhiều người cao tuổi cũng đã học được cách đặt hàng qua điện thoại.',
      },
      {
        zh: '多读书不仅能增长知识，还能让我们看问题更全面。',
        pinyin: 'Duō dúshū bùjǐn néng zēngzhǎng zhīshi, hái néng ràng wǒmen kàn wèntí gèng quánmiàn.',
        vi: 'Đọc nhiều sách không những mở mang tri thức mà còn giúp ta nhìn nhận vấn đề toàn diện hơn.',
      },
    ],
  },
  {
    id: 'g4-06',
    level: '4',
    unitId: 6,
    title: 'Cấu trúc phân tích hai mặt 一方面…，另一方面…',
    pattern: '一方面 + [Khía cạnh / Lý do 1], 另一方面 + [Khía cạnh / Lý do 2]',
    explanationVi:
      'Cấu trúc này dùng để trình bày song song hai khía cạnh của cùng một sự việc (có thể là hai ưu điểm, hai nguyên nhân, hoặc hai mặt đối lập ưu–nhược). Trong văn nói/viết gọn, vế sau có thể rút thành 一方面…，一方面… (nếu cùng chiều) hoặc 一方面…，另一方面也/又….',
    vietnamesePitfall:
      'Tránh dịch “một mặt thì… mặt khác thì…” thành “*一面…另一面…” trong câu nghị luận HSK 4 (一面…一面… chỉ dùng cho hai động tác cùng xảy ra đồng thời như 一面走一面聊). Phân tích lý do, quan điểm phải dùng 一方面…，另一方面….',
    examples: [
      {
        zh: '住在大城市，一方面交通方便、机会多，另一方面生活压力也很大。',
        pinyin: 'Zhù zài dà chéngshì, yì fāngmiàn jiāotōng fāngbiàn, jīhuì duō, lìng yì fāngmiàn shēnghuó yālì yě hěn dà.',
        vi: 'Sống ở thành phố lớn, một mặt giao thông thuận tiện, nhiều cơ hội, mặt khác áp lực cuộc sống cũng rất lớn.',
      },
      {
        zh: '她拒绝这份邀请，一方面是因为时间冲突，另一方面是对这个领域不太熟悉。',
        pinyin: 'Tā jùjué zhè fèn yāoqǐng, yì fāngmiàn shì yīnwèi shíjiān chōngtū, lìng yì fāngmiàn shì duì zhège lǐngyù bú tài shúxi.',
        vi: 'Cô ấy từ chối lời mời này, một mặt vì trùng lịch, mặt khác vì chưa quá am hiểu lĩnh vực này.',
      },
      {
        zh: '使用智能手机一方面提高了工作效率，另一方面也占用了不少休息时间。',
        pinyin: 'Shǐyòng zhìnéng shǒujī yì fāngmiàn tígāo le gōngzuò xiàolǜ, lìng yì fāngmiàn yě zhànyòng le bùshǎo xiūxi shíjiān.',
        vi: 'Dùng điện thoại thông minh một mặt nâng cao hiệu suất công việc, mặt khác cũng chiếm dụng không ít thời gian nghỉ ngơi.',
      },
    ],
  },
  {
    id: 'g4-07',
    level: '4',
    unitId: 7,
    title: 'Giới từ 随着… (Cùng với sự biến đổi/phát triển của…)',
    pattern: '随着 + [Danh từ / Cụm động từ chỉ sự phát triển, thay đổi], Chủ ngữ + …',
    explanationVi:
      '随着 (suízhe, “cùng với / theo đà”) mở đầu trạng ngữ chỉ một quá trình biến đổi làm điều kiện dẫn tới sự thay đổi tương ứng ở vế chính. Danh từ sau 随着 thường là danh từ mang tính biến chuyển như 发展 (phát triển), 提高 (nâng cao), 增长 (tăng trưởng), 推移 (trôi qua của thời gian), 普及 (phổ cập).',
    vietnamesePitfall:
      'Lỗi rất hay gặp là đặt một danh từ tĩnh đơn lẻ sau 随着 kiểu dịch sát “cùng với bạn tôi” thành “*随着我的朋友，我去公园” (sai! Đi cùng người phải dùng 跟/和; 随着 chỉ đi với sự biến đổi theo thời gian: “随着时间的推移”, “随着经济的发展”).',
    examples: [
      {
        zh: '随着科技的发展，移动支付已经成为日常生活中不可缺少的一部分。',
        pinyin: 'Suízhe kējì de fāzhǎn, yídòng zhīfù yǐjīng chéngwéi rìcháng shēnghuó zhōng bùkě quēshǎo de yí bùfen.',
        vi: 'Cùng với sự phát triển của công nghệ, thanh toán di động đã trở thành phần không thể thiếu trong đời sống hằng ngày.',
      },
      {
        zh: '随着年龄的增长，我越来越理解父母当年的良苦用心。',
        pinyin: 'Suízhe niánlíng de zēngzhǎng, wǒ yuèláiyuè lǐjiě fùmǔ dāngnián de liángkǔ yòngxīn.',
        vi: 'Cùng với sự trưởng thành theo năm tháng, tôi ngày càng hiểu được tấm lòng lo xa của cha mẹ năm xưa.',
      },
      {
        zh: '随着人们环保意识的提高，越来越多人选择乘坐公共交通工具。',
        pinyin: 'Suízhe rénmen huánbǎo yìshí de tígāo, yuèláiyuè duō rén xuǎnzé chéngzuò gōnggòng jiāotōng gōngjù.',
        vi: 'Cùng với việc ý thức bảo vệ môi trường được nâng cao, ngày càng nhiều người chọn đi phương tiện công cộng.',
      },
    ],
  },
  {
    id: 'g4-08',
    level: '4',
    unitId: 8,
    title: 'Phân biệt giới từ căn cứ 按照 vs 根据 (Theo… / Dựa vào…)',
    pattern: '按照 + [Quy định / Kế hoạch / Yêu cầu / Tiêu chuẩn], …  |  根据 + [Tình hình / Số liệu / Kinh nghiệm], …',
    explanationVi:
      'Cả 按照 (ànzhào) và 根据 (gēnjù) đều nghĩa là “dựa theo / căn cứ vào”, nhưng sắc thái khác nhau rõ: 按照 nhấn mạnh sự TUÂN THỦ đúng khuôn mẫu, kế hoạch, yêu cầu, trình tự có sẵn (按照规定, 按照计划); còn 根据 nhấn mạnh lấy một sự thật, số liệu, tình huống làm CƠ SỞ để phân tích, suy đoán hoặc đưa ra quyết định linh hoạt (根据调查, 根据天气情况).',
    vietnamesePitfall:
      'Không dùng 按照 cho sự suy luận từ báo cáo hay khảo sát (sai: “*按照最新的天气预报，明天有雨” → phải dùng 根据: “根据最新的天气预报，明天有雨”). Ngược lại, nói “làm đúng theo hợp đồng/kế hoạch” thì 按照 tự nhiên và chính xác hơn.',
    examples: [
      {
        zh: '请大家按照公司的规定，在周五之前提交工作报告。',
        pinyin: 'Qǐng dàjiā ànzhào gōngsī de guīdìng, zài Zhōuwǔ zhīqián tíjiāo gōngzuò bàogào.',
        vi: 'Đề nghị mọi người tuân theo quy định công ty, nộp báo cáo công việc trước thứ Sáu.',
      },
      {
        zh: '根据最新的市场调查，消费者更看重产品的质量和服务。',
        pinyin: 'Gēnjù zuìxīn de shìchǎng diàochá, xiāofèizhě gèng kànzhòng chǎnpǐn de zhìliàng hé fúwù.',
        vi: 'Căn cứ theo khảo sát thị trường mới nhất, người tiêu dùng coi trọng chất lượng sản phẩm và dịch vụ hơn.',
      },
      {
        zh: '我们可以根据当天的天气情况，再决定要不要去爬山。',
        pinyin: 'Wǒmen kěyǐ gēnjù dàngtiān de tiānqì qíngkuàng, zài juédìng yào bu yào qù páshān.',
        vi: 'Chúng ta có thể căn cứ vào tình hình thời tiết hôm đó rồi mới quyết định có đi leo núi hay không.',
      },
    ],
  },
  {
    id: 'g4-09',
    level: '4',
    unitId: 9,
    title: 'Cấu trúc nêu góc nhìn 对…来说 (Đối với… mà nói)',
    pattern: '对 + [Người / Sự vật / Đối tượng] + 来说, Chủ ngữ + …',
    explanationVi:
      'Cấu trúc 对…来说 (duì… lái shuō, hoặc trang trọng hơn là 对于…来说) dùng để giới hạn phạm vi đánh giá đứng từ lập trường, góc độ của một người hay đối tượng cụ thể (“đối với… mà nói”). Thường đặt ở đầu câu (có thể có dấu phẩy) hoặc ngay sau chủ ngữ.',
    vietnamesePitfall:
      'Hai lỗi thường gặp: (1) quên chữ 来说 khiến câu mất cân đối (ví dụ “*对我，汉语声调很难” → tự nhiên nhất phải là “对我来说，汉语声调很难”); (2) dùng nhầm thành “*对于我来讲说” (thừa từ — chỉ dùng 来说 hoặc 来讲, không ghép cả hai).',
    examples: [
      {
        zh: '对初学汉语的越南学生来说，声调和语序是最需要练习的。',
        pinyin: 'Duì chūxué Hànyǔ de Yuènán xuésheng lái shuō, shēngdiào hé yǔxù shì zuì xūyào liànxí de.',
        vi: 'Đối với học viên Việt Nam mới học tiếng Trung mà nói, thanh điệu và trật tự câu là hai điều cần luyện nhiều nhất.',
      },
      {
        zh: '这份工作对我来说不仅是一份收入，更是一次宝贵的成长机会。',
        pinyin: 'Zhè fèn gōngzuò duì wǒ lái shuō bùjǐn shì yí fèn shōurù, gèng shì yí cì bǎoguì de chéngzhǎng jīhuì.',
        vi: 'Công việc này đối với tôi không chỉ là nguồn thu nhập, mà còn là cơ hội trưởng thành quý giá.',
      },
      {
        zh: '对于一家年轻的企业来说，赢得客户的信任至关重要。',
        pinyin: 'Duìyú yì jiā niánqīng de qǐyè lái shuō, yíngdé kèhù de xìnrèn zhìguān zhòngyào.',
        vi: 'Đối với một doanh nghiệp trẻ mà nói, việc giành được sự tin tưởng của khách hàng là vô cùng quan trọng.',
      },
    ],
  },
  {
    id: 'g4-10',
    level: '4',
    unitId: 10,
    title: 'Liên từ cảnh báo hậu quả 否则 và phòng tránh 以免',
    pattern: 'Mệnh đề 1 (Khuyên/Yêu cầu), 否则 + [Hậu quả xấu]  |  Mệnh đề 1 (Biện pháp), 以免 + [Điều cần tránh]',
    explanationVi:
      '否则 (fǒuzé, “nếu không thì”, trang trọng hơn 要不然) nêu ra kết cục xấu sẽ xảy ra nếu không thực hiện vế trước. 以免 (yǐmiǎn, “để tránh / kẻo”) thiên về mục đích phòng ngừa: làm việc ở vế 1 nhằm tránh tình huống bất lợi ở vế 2. Cả hai đều nối với kết quả KHÔNG mong muốn.',
    vietnamesePitfall:
      'Sau 以免 TUYỆT ĐỐI không lặp lại từ phủ định gây ngược nghĩa kiểu “*出门带把伞，以免不淋雨” (sai nghĩa thành “để tránh không bị ướt”!). Phải nói thẳng điều cần tránh ở dạng khẳng định: “出门带把伞，以免淋雨”.',
    examples: [
      {
        zh: '你必须提前半小时出发，否则肯定会赶不上高铁。',
        pinyin: 'Nǐ bìxū tíqián bàn xiǎoshí chūfā, fǒuzé kěndìng huì gǎnbushàng gāotiě.',
        vi: 'Bạn bắt buộc phải xuất phát sớm nửa tiếng, nếu không thì chắc chắn sẽ trễ tàu cao tốc.',
      },
      {
        zh: '重要文件请及时备份，以免电脑故障导致数据丢失。',
        pinyin: 'Zhòngyào wénjiàn qǐng jíshí bèifèn, yǐmiǎn diànnǎo gùzhàng dǎozhì shùjù diūshī.',
        vi: 'Tài liệu quan trọng xin hãy sao lưu kịp thời, để tránh máy tính gặp sự cố làm mất dữ liệu.',
      },
      {
        zh: '进考场前记得关闭手机，以免影响其他考生。',
        pinyin: 'Jìn kǎochǎng qián jìde guānbì shǒujī, yǐmiǎn yǐngxiǎng qítā kǎoshēng.',
        vi: 'Trước khi vào phòng thi nhớ tắt điện thoại, để tránh làm ảnh hưởng các thí sinh khác.',
      },
    ],
  },
  {
    id: 'g4-11',
    level: '4',
    unitId: 11,
    title: 'Phó từ dặn dò khẩn thiết 千万 (Nhất định / Tuyệt đối đừng)',
    pattern: '千万 + 要 / 得 + Động từ  |  千万 + 别 / 不要 / 不能 + Động từ',
    explanationVi:
      '千万 (qiānwàn) là phó từ dùng trong câu cầu khiến để nhấn mạnh lời căn dặn tha thiết, cảnh báo nghiêm túc (“nhất thiết phải…” hoặc “tuyệt đối đừng…”). Trong thực tế, 千万 đi với dạng phủ định (千万别, 千万不要, 千万不能) xuất hiện dày đặc nhất.',
    vietnamesePitfall:
      'Đừng nhầm 千万 với 一定: 一定 dùng được trong cả câu trần thuật khẳng định sự thật (“他一定来了”) lẫn câu cầu khiến; còn 千万 CHỈ dùng trong câu khuyên nhủ, dặn dò cho tương lai, tuyệt đối không kể quá khứ (sai: “*我昨天千万按时到了”).',
    examples: [
      {
        zh: '过马路的时候千万要小心，注意左右来车。',
        pinyin: 'Guò mǎlù de shíhou qiānwàn yào xiǎoxīn, zhùyì zuǒyòu láichē.',
        vi: 'Lúc qua đường nhất định phải cẩn thận, chú ý xe cộ hai bên.',
      },
      {
        zh: '这件事目前还是机密，你千万别告诉任何人。',
        pinyin: 'Zhè jiàn shì mùqián háishi jīmì, nǐ qiānwàn bié gàosu rènhé rén.',
        vi: 'Chuyện này hiện vẫn là bí mật, bạn tuyệt đối đừng kể cho bất kỳ ai nhé.',
      },
      {
        zh: '出国前千万不能忘记检查护照的有效期。',
        pinyin: 'Chūguó qián qiānwàn bù néng wàngjì jiǎnchá hùzhào de yǒuxiàoqī.',
        vi: 'Trước khi ra nước ngoài tuyệt đối không được quên kiểm tra hạn sử dụng hộ chiếu.',
      },
    ],
  },
  {
    id: 'g4-12',
    level: '4',
    unitId: 12,
    title: 'Phó từ biểu thị sự ngạc nhiên 居然 / 竟然 (Không ngờ lại…)',
    pattern: 'Chủ ngữ + 居然 / 竟然 + Động từ / Tính từ',
    explanationVi:
      '居然 (jūrán) và 竟然 (jìngrán) đặt trước vị ngữ để bày tỏ sự bất ngờ, ngạc nhiên vì kết quả trái hẳn với lẽ thường hoặc dự đoán ban đầu (“vậy mà lại / không ngờ lại”). 居然 mang sắc thái ngạc nhiên mạnh và hơi thiên khẩu ngữ hơn một chút; 竟然 hơi thiên văn viết nhưng trong HSK 4 phần lớn có thể thay thế cho nhau.',
    vietnamesePitfall:
      'Lưu ý rằng 居然/竟然 CHỈ dùng cho sự việc ĐÃ xảy ra hoặc ĐANG là sự thật gây bất ngờ (không dùng để dự đoán chuyện chưa xảy ra trong tương lai — sai: “*明天居然会下雨”). Ngoài ra, vị trí chuẩn của nó là sau chủ ngữ, trước động từ.',
    examples: [
      {
        zh: '这么难的一道数学题，他居然三分钟就解出来了！',
        pinyin: 'Zhème nán de yí dào shùxué tí, tā jūrán sān fēnzhōng jiù jiě chūlái le!',
        vi: 'Một bài toán khó như thế mà anh ấy không ngờ chỉ mất ba phút đã giải ra!',
      },
      {
        zh: '我们十几年没联系了，没想到居然在机场偶遇了。',
        pinyin: 'Wǒmen shí jǐ nián méi liánxì le, méi xiǎngdào jūrán zài jīchǎng ǒuyù le.',
        vi: 'Chúng tôi mười mấy năm không liên lạc, nào ngờ lại tình cờ gặp nhau ở sân bay.',
      },
      {
        zh: '平时最守时的张经理今天竟然迟到了半个小时。',
        pinyin: 'Píngshí zuì shǒushí de Zhāng jīnglǐ jīntiān jìngrán chídào le bàn gè xiǎoshí.',
        vi: 'Giám đốc Trương bình thường đúng giờ nhất mà hôm nay lại đi trễ tận nửa tiếng.',
      },
    ],
  },
  {
    id: 'g4-13',
    level: '4',
    unitId: 13,
    title: 'Câu hỏi tu từ nhấn mạnh với 难道 (Chẳng lẽ… sao?)',
    pattern: '难道 + [Mệnh đề khẳng định / phủ định] + (吗)？',
    explanationVi:
      '难道 (nándào, “chẳng lẽ”) biến câu thành câu hỏi tu từ nhằm khẳng định ngược lại cực mạnh, thường mang thái độ ngạc nhiên, nhắc nhở hoặc trách nhẹ: nếu trong câu có 不/没 (难道你不知道吗？) thì ý thật là khẳng định (“lẽ nào bạn lại không biết → chắc chắn bạn phải biết chứ!”); nếu trong câu là khẳng định (难道他忘了？) thì ý thật là phủ định/hoài nghi.',
    vietnamesePitfall:
      'Câu có 难道 thường kết thúc bằng 吗 hoặc 不成, nhưng TUYỆT ĐỐI không kết hợp 难道 với các từ nghi vấn như 什么, 谁, 怎么 trong cùng một mệnh đề (sai: “*难道你想去哪儿？”). Hãy kiểm tra kỹ cực tính khẳng định/phủ định để không hiểu ngược ý người nói!',
    examples: [
      {
        zh: '今天这么重要的会议，难道你忘记带资料了吗？',
        pinyin: 'Jīntiān zhème zhòngyào de huìyì, nándào nǐ wàngjì dài zīliào le ma?',
        vi: 'Cuộc họp quan trọng thế này hôm nay, chẳng lẽ bạn quên mang tài liệu sao?',
      },
      {
        zh: '大家都劝你休息，难道你不知道身体比工作更重要吗？',
        pinyin: 'Dàjiā dōu quàn nǐ xiūxi, nándào nǐ bù zhīdào shēntǐ bǐ gōngzuò gèng zhòngyào ma?',
        vi: 'Mọi người đều khuyên bạn nghỉ ngơi, lẽ nào bạn không biết sức khỏe quan trọng hơn công việc sao?',
      },
      {
        zh: '他刚才还在这儿，难道这么快就走了？',
        pinyin: 'Tā gāngcái hái zài zhèr, nándào zhème kuài jiù zǒu le?',
        vi: 'Anh ấy mới ở đây ban nãy mà, chẳng lẽ đã đi nhanh đến vậy sao?',
      },
    ],
  },
  {
    id: 'g4-14',
    level: '4',
    unitId: 14,
    title: 'Phó từ truy hỏi 究竟 vs 到底 (Rốt cuộc thì…)',
    pattern: 'Chủ ngữ + 究竟 / 到底 + [Từ nghi vấn / V不V]？  |  到底 + [Kết luận cuối cùng]',
    explanationVi:
      'Trong câu hỏi (có 什么, 为什么, 怎么, 还是, V不V), 究竟 (jiūjìng) và 到底 (dàodǐ) đều nhấn mạnh sự truy tìm chân tướng đến cùng (“rốt cuộc thì…”), trong đó 究竟 hơi trang trọng hơn còn 到底 giàu sắc thái khẩu ngữ sốt ruột hơn. Ngoài ra, 到底 còn dùng trong câu trần thuật mang nghĩa “cuối cùng cũng đã…” (经过努力，他到底成功了), còn 究竟 thì không.',
    vietnamesePitfall:
      'Hai lỗi thường thấy: (1) dùng 究竟/到底 trong câu hỏi có–không chỉ có chữ 吗 (sai: “*你到底去吗？” → phải đổi sang chính phản hoặc 还是: “你到底去不去？”); (2) khi câu hỏi có từ nghi vấn làm chủ ngữ (như 谁), phải đặt 到底/究竟 TRƯỚC chủ ngữ: “究竟是谁拿了钥匙？”.',
    examples: [
      {
        zh: '这件事究竟是怎么回事，你能详细解释一下吗？',
        pinyin: 'Zhè jiàn shì jiūjìng shì zěnme huí shì, nǐ néng xiángxì jiěshì yíxià ma?',
        vi: 'Chuyện này rốt cuộc là thế nào vậy, bạn có thể giải thích chi tiết một chút không?',
      },
      {
        zh: '你到底去不去参加周末的同学聚会？快给个准信吧！',
        pinyin: 'Nǐ dàodǐ qù bú qù cānjiā zhōumò de tóngxué jùhuì? Kuài gěi gè zhǔnxìn ba!',
        vi: 'Rốt cuộc bạn có đi họp lớp cuối tuần này không? Cho một câu chắc chắn nhanh đi!',
      },
      {
        zh: '经过半年坚持不懈的复习，她到底顺利通过了面试。',
        pinyin: 'Jīngguò bàn nián jiānchí bùxiè de fùxí, tā dàodǐ shùnlì tōngguò le miànshì.',
        pinyin: 'Jīngguò bàn nián jiānchí búxiè de fùxí, tā dàodǐ shùnlì tōngguò le miànshì.',
        vi: 'Trải qua nửa năm kiên trì ôn luyện không ngừng, rốt cuộc cô ấy cũng đã vượt qua vòng phỏng vấn suôn sẻ.',
      },
    ],
  },
  {
    id: 'g4-15',
    level: '4',
    unitId: 15,
    title: 'Phó từ mức độ nhẹ 稍微 (稍微…一点儿) và phân biệt 稍微 vs 略微',
    pattern: '稍微 + Tính từ / Động từ (+ 一点儿 / 一下儿)  |  略微 + Tính từ / Động từ (văn viết)',
    explanationVi:
      '稍微 (shāowēi, “hơi / một chút”) biểu thị mức độ nhẹ hoặc số lượng ít, thường phối hợp thêm 一点儿, 一些, 一下儿 ở cuối cụm từ để câu mềm mại tự nhiên (稍微大一点儿, 稍微等一下儿). 略微 (lüèwēi) đồng nghĩa với 稍微 nhưng mang sắc thái văn viết, trang trọng hơn (thường xuất hiện trong báo cáo, mô tả số liệu: 略微上升, 略微调整) và ít dùng trong câu cầu khiến khẩu ngữ.',
    vietnamesePitfall:
      'Lỗi hay gặp: (1) dùng 稍微 cùng với 很/非常/太 (sai: “*稍微很贵” — 稍微 đã là phó từ mức độ nhẹ rồi); (2) dùng 略微 để nhờ vả hằng ngày kiểu “*你略微等我一下” (nghe cứng nhắc; khẩu ngữ nhờ vả phải dùng 稍微: “你稍微等我一下”).',
    examples: [
      {
        zh: '这道菜味道不错，就是稍微咸了一点儿。',
        pinyin: 'Zhè dào cài wèidào búcuò, jiùshì shāowēi xián le yìdiǎnr.',
        vi: 'Món này hương vị khá ngon, chỉ là hơi mặn một chút thôi.',
      },
      {
        zh: '请你稍微等一下儿，我马上把文件打印出来。',
        pinyin: 'Qǐng nǐ shāowēi děng yíxiàr, wǒ mǎshàng bǎ wénjiàn dǎyìn chūlái.',
        vi: 'Phiền bạn đợi một lát nhé, tôi in tài liệu ra ngay đây.',
      },
      {
        zh: '与去年同期相比，本季度的销售额略微上升了百分之三。',
        pinyin: 'Yǔ qùnián tóngqī xiāngbǐ, běn jìdù de xiāoshòu’é lüèwēi shàngshēng le bǎifēnzhī sān.',
        vi: 'So với cùng kỳ năm ngoái, doanh số quý này tăng nhẹ 3%.',
      },
    ],
  },
  {
    id: 'g4-16',
    level: '4',
    unitId: 16,
    title: 'Phân biệt phó từ tần suất 往往 vs 常常',
    pattern: '往往 + [Quy luật đúc kết kèm điều kiện]  |  常常 + [Hành động lặp lại thường xuyên]',
    explanationVi:
      'Cả 往往 (wǎngwǎng) và 常常 (chángcháng) đều chỉ tần suất cao, nhưng khác biệt ngữ pháp cực kỳ sắc nét: 往往 là sự ĐÚC KẾT QUY LUẬT từ kinh nghiệm quá khứ và thường gắn với một điều kiện đi kèm (周末我往往在家看书), KHÔNG dùng cho tương lai hay câu cầu khiến. 常常 chỉ đơn thuần diễn tả việc xảy ra nhiều lần, dùng được cho quá khứ, hiện tại, tương lai lẫn lời khuyên.',
    vietnamesePitfall:
      'Cặp từ hay bị đánh lừa nhất trong đề thi HSK 4! Sai: “*以后请你往往来我家玩” (tương lai / lời mời → bắt buộc dùng 常常) và “*他不往往抽烟” (phủ định đứng trước phó từ → không nói 不往往, chỉ nói 不常 / 不常常; còn 往往不… thì được, ví dụ “他往往不吃早饭”).',
    examples: [
      {
        zh: '每到周末，他往往会一个人去郊外拍照。',
        pinyin: 'Měi dào zhōumò, tā wǎngwǎng huì yí gè rén qù jiāowài pāizhào.',
        vi: 'Cứ đến cuối tuần, anh ấy thường có thói quen đi ngoại ô chụp ảnh một mình.',
      },
      {
        zh: '越是急于求成的人，越往往容易犯低级错误。',
        pinyin: 'Yuè shì jíyú qiúchéng de rén, yuè wǎngwǎng róngyì fàn dījí cuòwù.',
        vi: 'Người càng nóng vội muốn thành công nhanh thì càng thường dễ mắc những lỗi sơ đẳng.',
      },
      {
        zh: '你以后有空要常常来找我喝茶聊天啊！',
        pinyin: 'Nǐ yǐhòu yǒukòng yào chángcháng lái zhǎo wǒ hēchá liáotiān a!',
        vi: 'Sau này rảnh rỗi bạn nhớ thường xuyên qua tìm tôi uống trà trò chuyện nhé!',
      },
    ],
  },
  {
    id: 'g4-17',
    level: '4',
    unitId: 17,
    title: 'Phó từ khẳng định 确实 vs 实在 (Quả thực vs Thật sự hết mức)',
    pattern: '确实 + Động từ / Tính từ  |  实在 + Tính từ / Động từ tâm lý (太…了)',
    explanationVi:
      '确实 (quèshí, “quả thực / đúng thật”) nhấn mạnh sự thật khách quan được kiểm chứng, đúng như lời nói hoặc nhận định. 实在 (shízài, “thật sự / quá đỗi”) ngoài nghĩa “đúng là” còn mang sắc thái cảm xúc mạnh, nhấn mạnh mức độ không chịu nổi hoặc sự bất đắc dĩ (实在太累了, 实在没办法, 实在不好意思).',
    vietnamesePitfall:
      'Khi muốn nói “thật sự hết cách rồi / thật ngại quá”, phải dùng 实在 (“实在没办法”, “实在不好意思”) chứ không dùng 确实 (nghe lạnh lùng, thiếu cảm xúc). Lưu ý 实在 còn làm tính từ khen người “chân chất, thật thà” (他这个人很实在), còn 确实 không có nghĩa đó.',
    examples: [
      {
        zh: '听完她的解释，我觉得这个方案确实比之前的合理得多。',
        pinyin: 'Tīngwán tā de jiěshì, wǒ juéde zhège fāng’àn quèshí bǐ zhīqián de hélǐ de duō.',
        vi: 'Nghe xong lời giải thích của cô ấy, tôi thấy phương án này quả thực hợp lý hơn bản trước nhiều.',
      },
      {
        zh: '不好意思，今天实在太忙了，我明天再给你回电话。',
        pinyin: 'Bù hǎoyìsi, jīntiān shízài tài máng le, wǒ míngtiān zài gěi nǐ huí diànhuà.',
        vi: 'Ngại quá, hôm nay thật sự bận quá trời luôn, ngày mai tôi gọi lại cho bạn nhé.',
      },
      {
        zh: '这个问题太复杂了，我实在想不出更好的办法。',
        pinyin: 'Zhège wèntí tài fùzá le, wǒ shízài xiǎngbuchū gèng hǎo de bànfǎ.',
        vi: 'Vấn đề này phức tạp quá, tôi thật sự không nghĩ ra cách nào hay hơn nữa.',
      },
    ],
  },
  {
    id: 'g4-18',
    level: '4',
    unitId: 18,
    title: 'Phân biệt điều kiện đủ 只要…，就… vs điều kiện duy nhất 只有…，才…',
    pattern: '只要 + [Điều kiện đủ], …就…  |  只有 + [Điều kiện cần & duy nhất], …才…',
    explanationVi:
      '只要…就… (“chỉ cần… là sẽ…”) biểu thị điều kiện ĐỦ — chỉ cần đáp ứng điều kiện đó là chắc chắn đạt kết quả (vẫn có thể có cách khác). 只有…才… (“chỉ có… mới…”) biểu thị điều kiện DUY NHẤT / CẦN THIẾT — thiếu điều kiện này thì tuyệt đối không đạt được kết quả.',
    vietnamesePitfall:
      'Bẫy kinh điển HSK 4 là ghép chéo cặp: tuyệt đối KHÔNG nói “*只要努力，才成功” hay “*只有坚持，就成功”! Hãy nhớ quy tắc đóng đinh: 只要 LUÔN đi với 就; 只有 LUÔN đi với 才.',
    examples: [
      {
        zh: '只要你每天坚持背二十个生词，半年后词汇量就会大增。',
        pinyin: 'Zhǐyào nǐ měitiān jiānchí bèi èrshí gè shēngcí, bàn nián hòu cíhuìliàng jiù huì dàzēng.',
        vi: 'Chỉ cần mỗi ngày bạn kiên trì học thuộc 20 từ mới, sau nửa năm vốn từ sẽ tăng vọt.',
      },
      {
        zh: '只有亲身经历过，你才能真正体会到其中的不容易。',
        pinyin: 'Zhǐyǒu qīnshēn jīnglìguo, nǐ cái néng zhēnzhèng tǐhuìdào qízhōng de bù róngyì.',
        vi: 'Chỉ có tự mình trải qua rồi, bạn mới thực sự thấu hiểu nỗi vất vả trong đó.',
      },
      {
        zh: '只要下雨，这条路就会堵车，所以咱们还是坐地铁吧。',
        pinyin: 'Zhǐyào xiàyǔ, zhè tiáo lù jiù huì dǔchē, suǒyǐ zánmen háishi zuò dìtiě ba.',
        vi: 'Cứ hễ trời mưa là con đường này lại tắc nghẽn, nên chúng mình cứ đi tàu điện ngầm thôi.',
      },
    ],
  },
  {
    id: 'g4-19',
    level: '4',
    unitId: 19,
    title: 'Phó từ & liên từ nhấn mạnh cực độ 甚至 (Thậm chí đến mức…)',
    pattern: '…，甚至 + (连) + [Ví dụ cực đoan] + 都 / 也 + …',
    explanationVi:
      '甚至 (shènzhì, “thậm chí”) nêu bật một ví dụ nổi bật hoặc cực đoan nhất để đẩy mức độ lập luận lên cao hơn vế trước. Nó có thể nối hai danh từ (大人、小孩，甚至老人都喜欢), hai cụm động từ, hoặc mở đầu vế câu tăng tiến (thường phối hợp cùng 连…都/也 để tăng sức nhấn mạnh).',
    vietnamesePitfall:
      'Khi đưa ví dụ nổi bật đứng trước động từ, nhớ phối hợp với 都 hoặc 也 (“他忙得甚至连午饭都没吃”, không nói cụt “*他忙得甚至没吃午饭” nếu có 连). Ngoài ra, vế sau 甚至 phải có mức độ CAO HƠN / CỰC ĐOAN HƠN vế trước, không đảo ngược logic.',
    examples: [
      {
        zh: '他工作起来非常投入，甚至连吃饭的时间都常常忘记。',
        pinyin: 'Tā gōngzuò qǐlái fēicháng tóurù, shènzhì lián chīfàn de shíjiān dōu chángcháng wàngjì.',
        vi: 'Anh ấy làm việc vô cùng nhập tâm, thậm chí đến giờ ăn cơm cũng thường xuyên quên.',
      },
      {
        zh: '这场音乐会非常精彩，甚至很多不懂音乐的人都听得入了迷。',
        pinyin: 'Zhè chǎng yīnyuèhuì fēicháng jīngcǎi, shènzhì hěn duō bù dǒng yīnyuè de rén dōu tīng de rù le mí.',
        vi: 'Buổi hòa nhạc này cực kỳ đặc sắc, thậm chí nhiều người không rành âm nhạc cũng nghe say mê.',
      },
      {
        zh: '冬天北方非常冷，有时候气温甚至会降到零下二十度。',
        pinyin: 'Dōngtiān běifāng fēicháng lěng, yǒushíhou qìwēn shènzhì huì jiàngdào língxià èrshí dù.',
        vi: 'Mùa đông miền Bắc vô cùng lạnh, có lúc nhiệt độ thậm chí hạ xuống âm 20 độ.',
      },
    ],
  },
  {
    id: 'g4-20',
    level: '4',
    unitId: 20,
    title: 'Cấu trúc kịp / không kịp thời gian 来得及 vs 来不及',
    pattern: '(还) + 来得及 (+ Động từ)  |  来不及 (+ Động từ / 了)',
    explanationVi:
      '来得及 (láidejí) nghĩa là “vẫn còn đủ thời gian để kịp làm việc gì”; 来不及 (láibují) nghĩa là “không còn đủ thời gian, không kịp làm nữa”. Cả hai có thể đứng một mình làm vị ngữ hoặc mang cụm động từ ngay phía sau (来不及吃早饭, 来得及赶上火车).',
    vietnamesePitfall:
      'Chú ý chữ 得 ở đây là dạng bổ ngữ khả năng (khẳng định 得, phủ định 不), nên KHÔNG BAO GIỜ nói “*不来得及” hay “*没来得及了” theo kiểu phủ định bên ngoài — phủ định trực tiếp là 来不及 (nếu kể việc quá khứ đã lỡ không kịp, nói “没来得及 + V”, ví dụ “刚才太匆忙，没来得及和大家道别”).',
    examples: [
      {
        zh: '现在离登机还有一个小时，我们去买杯咖啡还来得及。',
        pinyin: 'Xiànzài lí dēngjī hái yǒu yí gè xiǎoshí, wǒmen qù mǎi bēi kāfēi hái láidejí.',
        vi: 'Giờ vẫn còn một tiếng nữa mới lên máy bay, chúng mình đi mua ly cà phê vẫn còn kịp.',
      },
      {
        zh: '快八点了，再不出门就来不及吃早饭了！',
        pinyin: 'Kuài bā diǎn le, zài bù chūmén jiù láibují chī zǎofàn le!',
        vi: 'Sắp 8 giờ rồi, không ra khỏi nhà ngay là không kịp ăn sáng mất!',
      },
      {
        zh: '他走得太急了，我都没来得及把雨伞还给他。',
        pinyin: 'Tā zǒu de tài jí le, wǒ dōu méi láidejí bǎ yǔsǎn huángěi tā.',
        vi: 'Anh ấy đi vội quá, tôi còn chưa kịp trả lại cái ô cho anh ấy nữa.',
      },
    ],
  },
  {
    id: 'g4-21',
    level: '4',
    unitId: 21,
    title: 'Liên từ ngộ ra nguyên nhân 怪不得 / 难怪 (Thảo nào / Hèn chi)',
    pattern: '[Nguyên nhân mới biết], 怪不得 / 难怪 + [Hiện tượng khó hiểu trước đó]  |  怪不得 / 难怪 + [Hiện tượng], 原来 + [Nguyên nhân]',
    explanationVi:
      '怪不得 (guàibude, khẩu ngữ tự nhiên) và 难怪 (nánguài, hơi văn viết hơn chút) dùng khi người nói vừa biết nguyên nhân của một hiện tượng trước đó làm mình thắc mắc, liền vỡ lẽ “thảo nào! / hèn chi!”. Có thể đặt ở vế sau (nêu lý do trước) hoặc vế đầu (nêu hiện tượng trước rồi giải thích bằng 原来…).',
    vietnamesePitfall:
      'Người Việt hay dịch nhầm mặt chữ 怪不得 thành “không thể trách ai” rồi dùng sai ngữ cảnh (nếu muốn nói “không thể trách anh ấy” phải nói “怪不得他” hay “不能怪他” — còn làm liên từ đầu mệnh đề thì nó mang nghĩa “thảo nào / bảo sao”).',
    examples: [
      {
        zh: '原来今天是周末啊，怪不得路上这么安静，几乎没什么车。',
        pinyin: 'Yuánlái jīntiān shì zhōumò a, guàibude lùshang zhème ānjìng, jīhū méi shénme chē.',
        vi: 'Hóa ra hôm nay là cuối tuần à, thảo nào ngoài đường yên tĩnh thế, hầu như chẳng có xe cộ gì.',
      },
      {
        zh: '她从小就在中国长大，难怪汉语说得跟本地人一样标准。',
        pinyin: 'Tā cóngxiǎo jiù zài Zhōngguó zhǎngdà, nánguài Hànyǔ shuō de gēn běndìrén yíyàng biāozhǔn.',
        vi: 'Cô ấy lớn lên ở Trung Quốc từ nhỏ, hèn chi nói tiếng Trung chuẩn như người bản xứ.',
      },
      {
        zh: '怪不得你今天脸色不太好，原来昨晚通宵加班了。',
        pinyin: 'Guàibude nǐ jīntiān liǎnsè bú tài hǎo, yuánlái zuówǎn tōngxiāo jiābān le.',
        vi: 'Thảo nào hôm nay sắc mặt bạn trông không được tốt, hóa ra tối qua thức trắng tăng ca.',
      },
    ],
  },
  {
    id: 'g4-22',
    level: '4',
    unitId: 22,
    title: 'Cấu trúc nhấn mạnh cực độ 连…都 / 也… (Đến cả… cũng…)',
    pattern: 'Chủ ngữ + 连 + [Tân ngữ / Hành động nổi bật] + 都 / 也 + V/A  |  连 + [Chủ ngữ nổi bật] + 都 / 也 + V/A',
    explanationVi:
      'Cấu trúc 连…都/也… đưa ra một đối tượng đặc biệt (cực dễ, cực khó, cực thân quen hoặc cực nhỏ nhặt) để ngầm suy ra mọi đối tượng còn lại đều đương nhiên như vậy (“đến cả… mà cũng…”). Ví dụ: “连小孩都知道” ngụ ý người lớn càng chắc chắn biết; “连一分钱都没带” nhấn mạnh không có nổi một xu.',
    vietnamesePitfall:
      'Bắt buộc phải có 都 hoặc 也 đi kèm phía sau, KHÔNG được bỏ trống (“*他连汉字不认识” → sai; phải nói “他连汉字都不认识”). Khi nhấn mạnh tân ngữ, phải đưa tân ngữ vào giữa 连 và 都/也, đặt TRƯỚC động từ chính.',
    examples: [
      {
        zh: '这件事传得太快了，现在连隔壁部门的同事都知道了。',
        pinyin: 'Zhè jiàn shì chuán de tài kuài le, xiànzài lián gébì bùmén de tóngshì dōu zhīdào le.',
        vi: 'Chuyện này lan nhanh quá, giờ đến cả đồng nghiệp phòng bên cạnh cũng biết hết rồi.',
      },
      {
        zh: '他出门太匆忙，连手机和钥匙都忘在桌子上了。',
        pinyin: 'Tā chūmén tài cōngmáng, lián shǒujī hé yàoshi dōu wàng zài zhuōzi shàng le.',
        vi: 'Anh ấy ra ngoài vội vàng quá, đến cả điện thoại và chìa khóa cũng để quên trên bàn.',
      },
      {
        zh: '这道题这么简单，我居然连第一步都没想出来。',
        pinyin: 'Zhè dào tí zhème jiǎndān, wǒ jūrán lián dì yī bù dōu méi xiǎng chūlái.',
        vi: 'Câu hỏi này đơn giản thế mà tôi không ngờ đến bước đầu tiên cũng không nghĩ ra nổi.',
      },
    ],
  },
  {
    id: 'g4-23',
    level: '4',
    unitId: 23,
    title: 'Phân biệt 原来 vs 本来 (Hóa ra / Trước đây vs Vốn dĩ / Lẽ ra)',
    pattern: '原来 + [Sự thật vừa phát hiện / Trạng thái trước đây]  |  本来 + [Ban đầu / Lẽ ra phải thế]',
    explanationVi:
      'Cả 原来 (yuánlái) và 本来 (běnlái) đều có nghĩa “trước đây / ban đầu” (nhấn mạnh hiện tại đã đổi khác). Nhưng hai từ có hai nghĩa riêng hoàn toàn KHÔNG thay thế được cho nhau: (1) 原来 có nghĩa “hóa ra là…” khi vừa phát hiện sự thật bất ngờ; (2) 本来 có nghĩa “vốn dĩ / lẽ ra phải thế” theo lẽ thường (thường kèm 就: 本来就应该…).',
    vietnamesePitfall:
      'Cặp từ gây mất điểm nhiều nhất ở phần chọn từ điền chỗ trống HSK 4! Khi ngạc nhiên vỡ lẽ “Hóa ra là bạn à!” CHỈ dùng 原来 (“原来是你啊！”, KHÔNG nói “*本来是你啊！”). Còn nói “Chuyện này lẽ ra nên làm như vậy” CHỈ dùng 本来 (“这件事本来就应该这样做”).',
    examples: [
      {
        zh: '刚才我以为认错人了，走近一看，原来是你啊！',
        pinyin: 'Gāngcái wǒ yǐwéi rèncuò rén le, zǒujìn yí kàn, yuánlái shì nǐ a!',
        vi: 'Vừa nãy tôi tưởng nhận nhầm người, lại gần nhìn kỹ, hóa ra là bạn à!',
      },
      {
        zh: '我本来打算这个周末去旅游，结果临时要加班。',
        pinyin: 'Wǒ běnlái dǎsuàn zhège zhōumò qù lǚyóu, jiéguǒ línshí yào jiābān.',
        vi: 'Tôi vốn định cuối tuần này đi du lịch, kết quả lại phải tăng ca đột xuất.',
      },
      {
        zh: '按理说，这个错误本来是可以完全避免的。',
        pinyin: 'Ànlǐ shuō, zhège cuòwù běnlái shì kěyǐ wánquán bìmiǎn de.',
        vi: 'Theo lẽ thường thì sai sót này vốn dĩ có thể hoàn toàn tránh được.',
      },
    ],
  },
  {
    id: 'g4-24',
    level: '4',
    unitId: 24,
    title: 'Phân biệt giới từ 通过 vs 经过 (Thông qua phương tiện vs Trải qua quá trình)',
    pattern: '通过 + [Cách thức / Kênh / Người trung gian], …  |  经过 + [Quá trình / Thời gian / Địa điểm], …',
    explanationVi:
      '通过 (tōngguò) nhấn mạnh PHƯƠNG TIỆN, CON ĐƯỜNG hoặc người trung gian để đạt được mục tiêu (通过朋友介绍, 通过网络学习). 经过 (jīngguò) nhấn mạnh QUÁ TRÌNH trải nghiệm, khoảng thời gian hoặc tiến trình nỗ lực dẫn đến một kết quả (经过半年的努力, 经过认真讨论), đồng thời dùng làm động từ nghĩa là “đi ngang qua một địa điểm”.',
    vietnamesePitfall:
      'Người Việt hay nói nhầm “*通过三年的努力” hoặc “*经过朋友的介绍认识他”. Quy tắc phân biệt nhanh: đi với người trung gian/công cụ/kênh tiếp cận dùng 通过 (通过网络, 通过面试); đi với quãng thời gian/quá trình làm việc dùng 经过 (经过讨论, 经过调查). Ngoài ra, 经过 còn làm danh từ (“quá trình sự việc”: 事情的经过), 通过 thì không.',
    examples: [
      {
        zh: '我是通过一位老朋友的介绍，才认识现在的合作伙伴的。',
        pinyin: 'Wǒ shì tōngguò yí wèi lǎo péngyou de jièshào, cái rènshi xiànzài de hézuò huǒbàn de.',
        vi: 'Tôi quen được đối tác hiện tại là thông qua lời giới thiệu của một người bạn cũ.',
      },
      {
        zh: '经过三个多月的反复修改，新产品终于顺利上市了。',
        pinyin: 'Jīngguò sān gè duō yuè de fǎnfù xiūgǎi, xīn chǎnpǐn zhōngyú shùnlì shàngshì le.',
        vi: 'Trải qua hơn ba tháng chỉnh sửa nhiều lần, sản phẩm mới cuối cùng cũng ra mắt thuận lợi.',
      },
      {
        zh: '这趟公交车正好经过市中心医院，你在第三站下车就行。',
        pinyin: 'Zhè tàng gōngjiāochē zhènghǎo jīngguò shìzhōngxīn yīyuàn, nǐ zài dì sān zhàn xiàchē jiù xíng.',
        vi: 'Chuyến xe buýt này vừa hay đi ngang qua bệnh viện trung tâm thành phố, bạn xuống ở trạm thứ ba là được.',
      },
    ],
  },

  // =========================================================================
  // HSK 5 — 24 ĐIỂM NGỮ PHÁP TRUNG CAO CẤP (Units 1–24)
  // =========================================================================

  {
    id: 'g5-01',
    level: '5',
    unitId: 1,
    title: 'Cấu trúc so sánh lựa chọn 与其…，不如… (Thà… còn hơn…)',
    pattern: '与其 + [Phương án bị loại bỏ A], 不如 / 还不如 + [Phương án được chọn B]',
    explanationVi:
      '与其…，不如… (yǔqí… bùrú…) dùng để cân nhắc hai lựa chọn rồi dứt khoát bác bỏ phương án A (kém hiệu quả hơn) để khuyên chọn phương án B (tốt hơn). Lưu ý cực kỳ quan trọng về logic: phương án KHÔNG CHỌN đặt sau 与其, phương án ĐƯỢC CHỌN đặt sau 不如!',
    vietnamesePitfall:
      'Ngược thứ tự với câu tiếng Việt “Thà chọn B còn hơn A”! Người Việt cực kỳ dễ nói ngược ý thành “*与其在家休息，不如去加班” trong khi định khuyên ở nhà nghỉ. Luôn ghi nhớ: 与其 = “thay vì làm A (bỏ)”, 不如 = “chi bằng làm B (chọn)”.',
    examples: [
      {
        zh: '与其坐在这里盲目抱怨，不如立刻想办法把问题解决掉。',
        pinyin: 'Yǔqí zuò zài zhèlǐ mángmù bàoyuàn, bùrú lìkè xiǎng bànfǎ bǎ wèntí jiějuédiào.',
        vi: 'Thay vì ngồi đây than vãn mù quáng, chi bằng lập tức nghĩ cách giải quyết vấn đề đi.',
      },
      {
        zh: '假期景区人山人海，与其出去挤着受罪，还不如在家安静读几本书。',
        pinyin: 'Jiàqī jǐngqū rénshān-rénhǎi, yǔqí chūqù jǐzhe shòuzuì, hái bùrú zài jiā ānjìng dú jǐ běn shū.',
        vi: 'Kỳ nghỉ khu du lịch đông nghịt người, thay vì ra ngoài chen chúc khổ sở, chi bằng ở nhà đọc vài cuốn sách cho yên tĩnh.',
      },
      {
        zh: '与其花大价钱买不实用的装饰品，不如把钱投资在提升自己身上。',
        pinyin: 'Yǔqí huā dà jiàqián mǎi bù shíyòng de zhuāngshìpǐn, bùrú bǎ qián tóuzī zài tíshēng zìjǐ shēnshang.',
        vi: 'Thay vì bỏ nhiều tiền mua đồ trang trí không thiết thực, chi bằng đầu tư tiền vào việc nâng cao bản thân.',
      },
    ],
  },
  {
    id: 'g5-02',
    level: '5',
    unitId: 2,
    title: 'Cấu trúc lựa chọn kiên quyết 宁可…，也不… (Thà chịu… chứ nhất quyết không…)',
    pattern: 'Chủ ngữ + 宁可 + [Phương án chấp nhận thiệt thòi A], 也 + 不 / 决不 + [Phương án bị cự tuyệt B]',
    explanationVi:
      '宁可…，也不… (nìngkě… yě bù…, đồng nghĩa 宁愿…也不…) diễn tả sự lựa chọn đầy quyết tâm giữa hai điều đều không dễ dàng: thà chấp nhận phần thiệt thòi/vất vả A (sau 宁可) chứ nhất quyết KHÔNG chịu làm điều B (sau 也不). Khác với 与其…不如… (lựa chọn A ở sau), ở đây 宁可 ĐỨNG TRƯỚC phương án ĐƯỢC CHỌN!',
    vietnamesePitfall:
      'Rất dễ nhầm vị trí phương án được chọn giữa 与其…不如… và 宁可…也不…! Mẹo nhớ nhanh: 与其 (bỏ A) → 不如 (chọn B); 宁可 (chọn A — thà chịu A) → 也不 (tuyệt đối không B). Không ghép sai cặp thành “*宁可…不如…”.',
    examples: [
      {
        zh: '她宁可自己多加班熬夜，也不愿意给团队拖后腿。',
        pinyin: 'Tā nìngkě zìjǐ duō jiābān áoyè, yě bú yuànyì gěi tuánduì tuō hòutuǐ.',
        vi: 'Cô ấy thà tự mình tăng ca thức đêm, chứ không chịu làm vướng chân cả đội.',
      },
      {
        zh: '我宁可多花一点儿时间坐高铁，也不想在机场苦等晚点的航班。',
        pinyin: 'Wǒ nìngkě duō huā yìdiǎnr shíjiān zuò gāotiě, yě bù xiǎng zài jīchǎng kǔděng wǎndiǎn de hángbān.',
        vi: 'Tôi thà tốn thêm chút thời gian đi tàu cao tốc, chứ không muốn mòn mỏi đợi chuyến bay trễ ở sân bay.',
      },
      {
        zh: '做生意要讲诚信，宁可少赚一点儿钱，也不能欺骗消费者。',
        pinyin: 'Zuò shēngyi yào jiǎng chéngxìn, nìngkě shǎo zhuàn yìdiǎnr qián, yě bù néng qīpiàn xiāofèizhě.',
        vi: 'Kinh doanh phải giữ chữ tín, thà kiếm ít lời đi một chút, chứ tuyệt đối không được lừa dối người tiêu dùng.',
      },
    ],
  },
  {
    id: 'g5-03',
    level: '5',
    unitId: 3,
    title: 'Câu giả thiết nhượng bộ mạnh 哪怕…，也… (Cho dù… cũng…)',
    pattern: '哪怕 + [Giả thiết cực đoan / Tối thiểu], (Chủ ngữ) + 也 / 都 + [Kết quả không đổi]',
    explanationVi:
      '哪怕 (nǎpà, “cho dù / dù chỉ là”) là liên từ nhượng bộ tương tự 即使 nhưng giàu cảm xúc khẩu ngữ và sắc thái kiên quyết mạnh hơn. 哪怕 còn đặc biệt hay dùng với số lượng tối thiểu như 哪怕只有百分之一的希望 (dù chỉ còn 1% hy vọng), 哪怕是一分钟 (dù chỉ là một phút).',
    vietnamesePitfall:
      'Cũng giống 即使, vế sau 哪怕 chỉ kết hợp với 也 / 都 / 还, KHÔNG dùng 但是/可是 (“*哪怕失败，但是我也不后悔” → bỏ 但是: “哪怕失败，我也不后悔”). Đừng tách rời âm chữ 怕 hiểu nhầm là “sợ đâu” — 哪怕 là một liên từ cố định.',
    examples: [
      {
        zh: '哪怕只有百分之一的希望，我们也要付出百分之百的努力。',
        pinyin: 'Nǎpà zhǐ yǒu bǎifēnzhī yī de xīwàng, wǒmen yě yào fùchū bǎifēnzhī bǎi de nǔlì.',
        vi: 'Cho dù chỉ còn một phần trăm hy vọng, chúng ta cũng phải bỏ ra một trăm phần trăm nỗ lực.',
      },
      {
        zh: '出门在外，哪怕工作再忙，也别忘了常给家里打个电话。',
        pinyin: 'Chūmén zàiwài, nǎpà gōngzuò zài máng, yě bié wàng le cháng gěi jiālǐ dǎ gè diànhuà.',
        vi: 'Đi làm ăn xa nhà, dù công việc có bận rộn đến đâu cũng đừng quên thường xuyên gọi điện về cho gia đình.',
      },
      {
        zh: '我只想听听你的想法，哪怕只说几句也可以。',
        pinyin: 'Wǒ zhǐ xiǎng tīngting nǐ de xiǎngfǎ, nǎpà zhǐ shuō jǐ jù yě kěyǐ.',
        vi: 'Tôi chỉ muốn nghe suy nghĩ của bạn thôi, dù chỉ nói vài câu cũng được.',
      },
    ],
  },
  {
    id: 'g5-04',
    level: '5',
    unitId: 4,
    title: 'Câu suy luận lập luận trang trọng 既然…，那么… (Đã như vậy, thế thì…)',
    pattern: '既然 + [Tiền đề sự thật], 那么 + [Kết luận / Hành động tiếp theo / Phản vấn]',
    explanationVi:
      'So với 既然…就… mang tính khẩu ngữ gọn nhẹ ở HSK 4, cấu trúc 既然…，那么… (jìrán… nàme…) giúp ngắt nhịp mạch lạc giữa mệnh đề tiền đề dài và mệnh đề kết luận trang trọng, đặc biệt hiệu quả trong thuyết trình, đàm phán và viết luận HSK 5 (thường kết hợp thêm 就 hoặc 应该 ở vế sau).',
    vietnamesePitfall:
      'Không nhồi nhét thêm 所以 vào vế sau (sai: “*既然双方达成一致，那么所以我们签约吧”). Ngoài ra, 那么 đứng đầu mệnh đề sau trước chủ ngữ 2, còn 就 phải đứng sau chủ ngữ 2 (“既然你来了，那么咱们就一起吃顿饭吧”).',
    examples: [
      {
        zh: '既然双方都已经认可了合作条款，那么我们明天就可以正式签约。',
        pinyin: 'Jìrán shuāngfāng dōu yǐjīng rènkě le hézuò tiáokuǎn, nàme wǒmen míngtiān jiù kěyǐ zhèngshì qiānyuē.',
        vi: 'Hai bên đã đều tán thành các điều khoản hợp tác rồi, thế thì ngày mai chúng ta có thể ký hợp đồng chính thức.',
      },
      {
        zh: '既然目前的营销策略收效甚微，那么我们就必须及时调整方向。',
        pinyin: 'Jìrán mùqián de yíngxiāo cèlüè shōuxiào shènwēi, nàme wǒmen jiù bìxū jíshí tiáozhěng fāngxiàng.',
        vi: 'Đã thấy chiến lược tiếp thị hiện tại mang lại hiệu quả quá ít ỏi, thế thì chúng ta nhất thiết phải kịp thời điều chỉnh hướng đi.',
      },
      {
        zh: '既然你认为这项规定不够合理，那么你有什么更具体的改进建议吗？',
        pinyin: 'Jìrán nǐ rènwéi zhè xiàng guīdìng bú gòu hélǐ, nàme nǐ yǒu shénme gèng jùtǐ de gǎijìn jiànyì ma?',
        vi: 'Nếu bạn đã cho rằng quy định này chưa đủ hợp lý, vậy bạn có đề xuất cải tiến nào cụ thể hơn không?',
      },
    ],
  },
  {
    id: 'g5-05',
    level: '5',
    unitId: 5,
    title: 'Liên từ chuyển tiếp cấp độ 进而 và liên từ kết quả 从而',
    pattern: '[Bước 1], 进而 + [Bước 2 sâu hơn / cao hơn]  |  [Biện pháp / Nguyên nhân], 从而 + [Kết quả / Mục đích đạt được]',
    explanationVi:
      '进而 (jìn’ér, “từ đó tiến thêm một bước…”) dùng khi hành động ở vế 1 làm nền để tiếp tục tiến lên một hành động sâu hơn, rộng hơn ở vế 2. 从而 (cóng’ér, “nhờ vậy mà / từ đó dẫn tới…”) tập trung vào quan hệ nhân quả hoặc phương pháp → kết quả đạt được ở vế sau. Cả hai đều thuộc văn phong viết chuẩn mực HSK 5.',
    vietnamesePitfall:
      'Đừng dùng 进而 để nối kết quả thụ động hay hậu quả tiêu cực không phải bước tiến chủ động; ngược lại, 从而 có thể dẫn tới cả kết quả tích cực lẫn tiêu cực nhưng thiên về “kết quả của biện pháp trước đó”. Cả hai đều đứng ở đầu vế 2, KHÔNG đứng đầu câu 1.',
    examples: [
      {
        zh: '我们要先巩固基础知识，进而提升阅读和写作的综合能力。',
        pinyin: 'Wǒmen yào xiān gǒnggù jīchǔ zhīshi, jìn’ér tíshēng yuèdú hé xiězuò de zōnghé nénglì.',
        vi: 'Chúng ta cần củng cố kiến thức nền tảng trước, từ đó tiến tới nâng cao năng lực tổng hợp về đọc và viết.',
      },
      {
        zh: '这项新技术大幅降低了生产成本，从而显著增强了企业的市场竞争力。',
        pinyin: 'Zhè xiàng xīn jìshù dàfú jiàngdī le shēngchǎn chéngběn, cóng’ér xiǎnzhù zēngqiáng le qǐyè de shìchǎng jìngzhēnglì.',
        vi: 'Công nghệ mới này đã giảm mạnh chi phí sản xuất, nhờ đó tăng cường rõ rệt sức cạnh tranh thị trường của doanh nghiệp.',
      },
      {
        zh: '多与本地人交流能帮助你熟悉口语表达，进而更深入地了解当地文化。',
        pinyin: 'Duō yǔ běndìrén jiāoliú néng bāngzhù nǐ shúxi kǒuyǔ biǎodá, jìn’ér gèng shēnrù de liǎojiě dāngdì wénhuà.',
        vi: 'Giao lưu nhiều với người bản địa sẽ giúp bạn quen cách diễn đạt khẩu ngữ, tiến xa hơn là hiểu sâu sắc văn hóa địa phương.',
      },
    ],
  },
  {
    id: 'g5-06',
    level: '5',
    unitId: 6,
    title: 'Liên từ kết quả văn viết 因而 vs 因此 (Do đó / Vì thế)',
    pattern: '[Nguyên nhân], 因而 / 因此 + [Kết quả]  |  因为 / 由于…, 因而 / 因此…',
    explanationVi:
      'Cả 因而 (yīn’ér) và 因此 (yīncǐ) đều là liên từ văn viết biểu thị kết quả (“vì thế / do đó”), trang trọng hơn 所以. Điểm khác nhau tinh tế: 因而 thường nối trực tiếp hai phân câu trong cùng một câu (không tách bằng dấu chấm, thường dùng cùng 由于/因为), còn 因此 có thể đứng đầu câu mới sau dấu chấm để tổng kết cả một đoạn nguyên nhân dài phía trước.',
    vietnamesePitfall:
      'Tránh lặp thừa chữ như “*因为…，因此所以…” hoặc dùng 因而 mở đầu một đoạn văn mới sau dấu chấm (vị trí đầu câu mới hãy chọn 因此). Lưu ý trong văn nói đời thường, nói 因此/因而 quá nhiều sẽ hơi khô cứng — hãy ưu tiên 所以 khi trò chuyện thân mật.',
    examples: [
      {
        zh: '当地气候湿润、土壤肥沃，因而非常适合种植高品质茶叶。',
        pinyin: 'Dāngdì qìhòu shīrùn, tǔrǎng féiwò, yīn’ér fēicháng shìhé zhòngzhí gāo pǐnzhì cháyè.',
        vi: 'Khí hậu địa phương ẩm ướt, đất đai màu mỡ, do đó vô cùng thích hợp trồng trà chất lượng cao.',
      },
      {
        zh: '这款软件操作简便且完全免费。因此，一经推出便受到了广大用户的欢迎。',
        pinyin: 'Zhè kuǎn ruǎnjiàn cāozuò jiǎnbiàn qiě wánquán miǎnfèi. Yīncǐ, yì jīng tuīchū biàn shòudào le guǎngdà yònghù de huānyíng.',
        vi: 'Phần mềm này thao tác đơn giản lại hoàn toàn miễn phí. Vì thế, vừa ra mắt đã nhận được sự đón nhận của đông đảo người dùng.',
      },
      {
        zh: '由于近期原材料价格持续上涨，公司因此不得不微调产品售价。',
        pinyin: 'Yóuyú jìnqī yuáncáiliào jiàgé chíxù shàngzhǎng, gōngsī yīncǐ bùdébù wēitiáo chǎnpǐn shòujià.',
        vi: 'Do giá nguyên vật liệu gần đây liên tục tăng, vì vậy công ty đành phải điều chỉnh nhẹ giá bán sản phẩm.',
      },
    ],
  },
  {
    id: 'g5-07',
    level: '5',
    unitId: 7,
    title: 'Phó từ nghịch lý 反而 (Ngược lại / Trái lại còn…)',
    pattern: '[Tình huống / Kỳ vọng A], (Chủ ngữ) + 反而 + [Kết quả ngược hẳn kỳ vọng B]  |  不但没…, 反而…',
    explanationVi:
      '反而 (fǎn’ér) là phó từ biểu thị sự việc diễn biến HOÀN TOÀN TRÁI NGƯỢC với dự đoán thông thường hoặc mong đợi của người nói (“ngược lại còn / trái lại còn”). Cực kỳ hay kết hợp trong khuôn câu tăng tiến nghịch chiều: 不但没(有)…，反而… (“không những không…, mà ngược lại còn…”).',
    vietnamesePitfall:
      'Người Việt hay nhầm 反而 với 相反 (xiāngfǎn). 相反 là tính từ/liên từ so sánh hai thứ đối lập nhau (“他的看法跟我相反” hoặc “相反，我同意…” — có thể có dấu phẩy ngay sau 相反); còn 反而 là PHÓ TỪ phải dính liền trước vị ngữ, KHÔNG đứng riêng một mình và không có dấu phẩy ngay sau nó (sai: “*反而，他更忙了”).',
    examples: [
      {
        zh: '吃了这副药以后，他的咳嗽不但没减轻，反而比昨天更严重了。',
        pinyin: 'Chī le zhè fù yào yǐhòu, tā de késou búdàn méi jiǎnqīng, fǎn’ér bǐ zuótiān gèng yánzhòng le.',
        vi: 'Uống thang thuốc này xong, cơn ho của anh ấy không những không giảm mà ngược lại còn nặng hơn hôm qua.',
      },
      {
        zh: '本以为降价能吸引更多顾客，没想到销量反而下降了。',
        pinyin: 'Běn yǐwéi jiàngjià néng xīyǐn gèng duō gùkè, méi xiǎngdào xiāoliàng fǎn’ér xiàjiàng le.',
        vi: 'Vốn tưởng giảm giá sẽ thu hút thêm khách hàng, nào ngờ doanh số lại giảm xuống.',
      },
      {
        zh: '适当的压力不会压垮他，反而会激发他更大的潜能。',
        pinyin: 'Shìdàng de yālì bú huì yākuǎ tā, fǎn’ér huì jīfā tā gèng dà de qiánnéng.',
        vi: 'Áp lực vừa phải không những không đè bẹp được anh ấy, mà trái lại còn khơi dậy tiềm năng lớn hơn ở anh ấy.',
      },
    ],
  },
  {
    id: 'g5-08',
    level: '5',
    unitId: 8,
    title: 'Phân biệt bộ ba phó từ 居然 vs 竟然 vs 果然 (Ngoài dự đoán vs Đúng như dự đoán)',
    pattern: 'Chủ ngữ + 居然 / 竟然 + [Kết quả bất ngờ]  |  Chủ ngữ + 果然 + [Kết quả đúng như dự đoán]',
    explanationVi:
      'Đây là bộ ba phó từ cực hay bị kiểm tra chung ở HSK 5. 居然 và 竟然 đều biểu thị sự việc TRÁI HẲN dự đoán, gây ngạc nhiên (trong đó 居然 nhấn mạnh cảm giác không thể tin nổi, còn 竟然 thiên về sự việc ngoài ý muốn có phần tiếc nuối hoặc văn viết hơn). Ngược lại hoàn toàn, 果然 (guǒrán, “quả nhiên”) biểu thị sự việc xảy ra ĐÚNG NHƯ dự đoán hoặc lời đồn trước đó.',
    vietnamesePitfall:
      'Người Việt nhìn mặt chữ cùng đuôi 然 rất dễ chọn nhầm 果然 với 居然/竟然 trong bài đục lỗ HSK 5! Mẹo nhận diện 1 giây: thấy câu trước có lời dự báo/tin đồn (“听说…”, “天气预报说…”, “我早就猜到…”) → điền 果然; thấy câu trước bày tỏ sự khó tin hoặc điều kiện trái ngược (“没想到…”, “这么简单…”) → điền 居然/竟然.',
    examples: [
      {
        zh: '天气预报说下午会下雷阵雨，两点一过果然乌云密布、下起大雨来。',
        pinyin: 'Tiānqì yùbào shuō xiàwǔ huì xià léizhènyǔ, liǎng diǎn yí guò guǒrán wūyún mìbù, xiàqǐ dàyǔ lái.',
        vi: 'Dự báo thời tiết nói chiều có mưa rào kèm sấm sét, vừa qua 2 giờ quả nhiên mây đen kéo tới, đổ mưa như trút.',
      },
      {
        zh: '大家都以为这个冷门项目会失败，它居然在半年内实现了盈利。',
        pinyin: 'Dàjiā dōu yǐwéi zhège lěngmén xiàngmù huì shībài, tā jūrán zài bàn nián nèi shíxiàn le yínglì.',
        vi: 'Mọi người đều tưởng dự án ít người chú ý này sẽ thất bại, nào ngờ trong nửa năm nó đã có lãi.',
      },
      {
        zh: '如此严密的安保系统，竟然因为一个小小的密码漏洞被攻破了。',
        pinyin: 'Rúcǐ yánmì de ānbǎo xìtǒng, jìngrán yīnwèi yí gè xiǎoxiǎo de mìmǎ lòudòng bèi gōngpò le.',
        vi: 'Hệ thống bảo mật nghiêm ngặt đến vậy mà không ngờ lại bị xuyên thủng chỉ vì một lỗ hổng mật khẩu nhỏ.',
      },
    ],
  },
  {
    id: 'g5-09',
    level: '5',
    unitId: 9,
    title: 'Phó từ nhấn mạnh bản chất cốt lõi 毕竟 (Xét cho cùng / Dẫu sao cũng là…)',
    pattern: '[Kết luận / Lý do], 毕竟 + [Sự thật không thể chối cãi]  |  毕竟 + [Sự thật cốt lõi], [Kết luận / Cảm thông]',
    explanationVi:
      '毕竟 (bìjìng, “xét cho cùng / suy cho cùng / dẫu sao thì”) dùng để nêu bật một nguyên nhân hoặc bản chất căn bản nhất mà người nghe không thể bỏ qua — thường để giải thích, thông cảm cho một khuyết điểm (他毕竟还是个孩子) hoặc khẳng định tính tất yếu của một kết quả.',
    vietnamesePitfall:
      'Đừng dùng 毕竟 khi bạn chỉ đơn thuần muốn tóm tắt kết quả cuối cùng (“*努力三年，毕竟成功了” → sai! Muốn nói “cuối cùng cũng” hãy dùng 终于 hoặc 到底). 毕竟 luôn dẫn ra LÝ DO CỐT LÕI để lý giải hoặc biện hộ cho nhận định ở vế kia.',
    examples: [
      {
        zh: '别对他要求太苛刻了，他毕竟才刚毕业，缺乏实战经验很正常。',
        pinyin: 'Bié duì tā yāoqiú tài kēkè le, tā bìjìng cái gāng bìyè, quēfá shízhàn jīngyàn hěn zhèngcháng.',
        vi: 'Đừng đòi hỏi quá khắt khe với cậu ấy, dẫu sao cậu ấy cũng chỉ mới ra trường, thiếu kinh nghiệm thực chiến là bình thường.',
      },
      {
        zh: '虽然网上学习很方便，但毕竟缺乏面对面交流的真实氛围。',
        pinyin: 'Suīrán wǎngshàng xuéxí hěn fāngbiàn, dàn bìjìng quēfá miànduìmiàn jiāoliú de zhēnshí fēnwéi.',
        vi: 'Tuy học trực tuyến rất tiện lợi, nhưng xét cho cùng vẫn thiếu bầu không khí chân thực của việc giao lưu trực tiếp.',
      },
      {
        zh: '姜还是老的辣，王师傅毕竟在这个行业干了三十年。',
        pinyin: 'Jiāng háishi lǎo de là, Wáng shīfu bìjìng zài zhège hángyè gàn le sānshí nián.',
        vi: 'Gừng càng già càng cay, thầy Vương dẫu sao cũng đã làm trong ngành này suốt ba mươi năm rồi.',
      },
    ],
  },
  {
    id: 'g5-10',
    level: '5',
    unitId: 10,
    title: 'Từ diễn đạt khó tránh khỏi 难免 (Khó tránh khỏi / Không sao tránh khỏi)',
    pattern: 'Chủ ngữ + 难免 (+ 会 / 要) + [Tình huống bất lợi]  |  [Tình huống bất lợi] + 是难免的',
    explanationVi:
      '难免 (nánmiǎn, “khó tránh khỏi”) biểu thị trong hoàn cảnh nhất định, một sai sót, khó khăn hay cảm xúc tiêu cực nào đó rất dễ xảy ra theo lẽ tự nhiên, thường mang hàm ý thông cảm hoặc khuyên không nên quá khắt khe. Có thể làm trạng ngữ trước động từ (难免出错) hoặc làm vị ngữ cuối câu (出错是难免的).',
    vietnamesePitfall:
      'Cẩn thận với phủ định kép gây hiểu lầm: bản thân 难免 ĐÃ mang nghĩa “khó mà tránh được” rồi, nên thông thường theo sau là tình huống bất lợi dạng khẳng định (“刚开始难免紧张” — không cần thêm 不, dù văn viết cao cấp có dạng 难免不 nhưng HSK 5 chuẩn nên dùng thẳng 难免 + V/A). Không dùng 难免 cho chuyện tốt lành (sai: “*努力学习难免考满分”).',
    examples: [
      {
        zh: '初次上台做全中文演讲，心里难免会有些紧张。',
        pinyin: 'Chūcì shàngtái zuò quán Zhōngwén yǎnjiǎng, xīnlǐ nánmiǎn huì yǒuxiē jǐnzhāng.',
        vi: 'Lần đầu lên sân khấu thuyết trình hoàn toàn bằng tiếng Trung, trong lòng khó tránh khỏi hơi hồi hộp.',
      },
      {
        zh: '人在成长的过程中，遇到挫折和走弯路都是难免的。',
        pinyin: 'Rén zài chéngzhǎng de guòchéng zhōng, yùdào cuòzhé hé zǒu wānlù dōu shì nánmiǎn de.',
        vi: 'Con người trong quá trình trưởng thành, gặp trắc trở hay đi đường vòng đều là điều khó tránh khỏi.',
      },
      {
        zh: '两家公司理念不同，合作中难免产生一些分歧。',
        pinyin: 'Liǎng jiā gōngsī lǐniàn bùtóng, hézuò zhōng nánmiǎn chǎnshēng yìxiē fēnqí.',
        vi: 'Hai công ty có triết lý khác nhau, trong quá trình hợp tác khó tránh khỏi nảy sinh vài bất đồng.',
      },
    ],
  },
  {
    id: 'g5-11',
    level: '5',
    unitId: 11,
    title: 'Phó từ phủ định uyển chuyển 未必 (Chưa chắc đã…)',
    pattern: 'Chủ ngữ + 未必 + Động từ / Tính từ / 能 / 会…',
    explanationVi:
      '未必 (wèibì, đồng nghĩa 不一定 nhưng trang trọng, sắc sảo hơn) dùng để bác bỏ một nhận định có vẻ hiển nhiên theo cách uyển chuyển, khách quan (“chưa chắc đã… / không hẳn là…”). Đặc biệt hiệu quả trong viết nghị luận khi bạn muốn phản biện mềm mại mà vẫn đầy sức thuyết phục.',
    vietnamesePitfall:
      'Vì 未必 đã mang sẵn nghĩa phủ định (“chưa tất nhiên”), KHÔNG đặt 不 trước 未必 (sai: “*不未必”). Tuy nhiên, có thể đặt 不 SAU 未必 tạo nghĩa phủ định kép mang sắc thái khẳng định nhẹ (“他未必不知道” = chưa chắc anh ấy không biết → nhiều khả năng anh ấy biết đấy).',
    examples: [
      {
        zh: '价格最贵的商品，质量未必就是最好的。',
        pinyin: 'Jiàgé zuì guì de shāngpǐn, zhìliàng wèibì jiùshì zuì hǎo de.',
        vi: 'Món hàng đắt tiền nhất chưa chắc đã có chất lượng tốt nhất.',
      },
      {
        zh: '学历高固然是优势，但未必能保证在职场上一帆风顺。',
        pinyin: 'Xuélì gāo gùrán shì yōushì, dàn wèibì néng bǎozhèng zài zhíchǎng shàng yìfān-fēngshùn.',
        vi: 'Học vấn cao dĩ nhiên là lợi thế, nhưng chưa chắc đã đảm bảo thuận buồm xuôi gió nơi công sở.',
      },
      {
        zh: '你别小看他，这件事他心里未必不清楚。',
        pinyin: 'Nǐ bié xiǎokàn tā, zhè jiàn shì tā xīnlǐ wèibì bù qīngchu.',
        vi: 'Bạn đừng coi thường anh ấy, chuyện này trong lòng anh ấy chưa chắc là không rõ đâu.',
      },
    ],
  },
  {
    id: 'g5-12',
    level: '5',
    unitId: 12,
    title: 'Phó từ cường điệu 简直 (Quả thực đúng là / Gần như là…)',
    pattern: 'Chủ ngữ + 简直 + (太 / 像 / 不敢 / 没法) + Động từ / Tính từ / Cụm cố định',
    explanationVi:
      '简直 (jiǎnzhí) là phó từ mang sắc thái khoa trương, biểu thị mức độ đã đạt gần như hoàn toàn hoặc cực điểm (“quả thực là / cứ như thể là / thực sự chẳng khác nào…”). Rất hay đi cùng 太…了, 像…一样, 令人难以置信, 无法想象 để tăng mạnh sức biểu cảm.',
    vietnamesePitfall:
      'Không dùng 简直 cho những sự thật khô khan bình thường không mang ý cảm thán/cường điệu (sai: “*他简直是越南人” hay “*今天简直星期五”). 简直 luôn đi cùng tính từ/vị ngữ có thể phóng đại mức độ hoặc so sánh ví von (“他汉语说得简直跟北京人一样”).',
    examples: [
      {
        zh: '这里的风景美极了，简直就像一幅流动的山水画。',
        pinyin: 'Zhèlǐ de fēngjǐng měijíle, jiǎnzhí jiù xiàng yì fú liúdòng de shānshuǐhuà.',
        vi: 'Phong cảnh nơi đây đẹp tuyệt vời, quả thực hệt như một bức tranh thủy mặc sống động.',
      },
      {
        zh: '我简直不敢相信自己的眼睛，他一年之内竟然瘦了二十公斤！',
        pinyin: 'Wǒ jiǎnzhí bù gǎn xiāngxìn zìjǐ de yǎnjing, tā yì nián zhīnèi jìngrán shòu le èrshí gōngjīn!',
        vi: 'Tôi quả thực không dám tin vào mắt mình, trong vòng một năm anh ấy vậy mà giảm hẳn 20 cân!',
      },
      {
        zh: '那几天忙得脚不沾地，简直连喘口气的时间都没有。',
        pinyin: 'Nà jǐ tiān máng de jiǎo bù zhāndì, jiǎnzhí lián chuǎn kǒu qì de shíjiān dōu méiyǒu.',
        vi: 'Mấy ngày đó bận tối mắt tối mũi, quả thực đến thời gian thở một hơi cũng chẳng có.',
      },
    ],
  },
  {
    id: 'g5-13',
    level: '5',
    unitId: 13,
    title: 'Phó từ may mắn 幸亏 vs 多亏 (May mà / Nhờ có…)',
    pattern: '幸亏 + [Mệnh đề / Sự việc may mắn], (不然 / 否则 / 才) + …  |  多亏 + (了) + [Người / Sự việc], (才) + …',
    explanationVi:
      'Cả 幸亏 (xìngkuī) và 多亏 (duōkuī) đều diễn tả nhờ có một yếu tố thuận lợi mà tránh được rắc rối hoặc đạt được kết quả tốt (“may mà / nhờ có”). Khác biệt cốt lõi: 幸亏 thiên về sự MAY MẮN khách quan (và theo sau thường là một mệnh đề hoàn chỉnh); 多亏 nhấn mạnh lòng BIẾT ƠN đối với sự giúp đỡ của ai/điều gì, và có thể mang trực tiếp danh từ/đại từ (多亏了你, 多亏大家的帮忙).',
    vietnamesePitfall:
      'Sai lầm hay gặp là đặt trực tiếp danh từ ngắn sau 幸亏 (sai: “*幸亏你，我才赶上车” → phải dùng 多亏: “多亏了你，我才赶上车”; nếu muốn dùng 幸亏 thì phải thêm động từ thành mệnh đề: “幸亏你提醒了我，我才赶上车”).',
    examples: [
      {
        zh: '幸亏出门前看了一眼天气预报带了伞，不然今天肯定被淋成落汤鸡。',
        pinyin: 'Xìngkuī chūmén qián kàn le yì yǎn tiānqì yùbào dài le sǎn, bùrán jīntiān kěndìng bèi lín chéng luòtāngjī.',
        vi: 'May mà trước khi ra khỏi nhà liếc xem dự báo thời tiết nên mang theo ô, không thì hôm nay chắc chắn ướt như chuột lột.',
      },
      {
        zh: '这次项目能如期上线，多亏了技术团队连夜加班抢修漏洞。',
        pinyin: 'Zhè cì xiàngmù néng rúqī shàngxiàn, duōkuī le jìshù tuánduì liányè jiābān qiǎngxiū lòudòng.',
        vi: 'Dự án lần này có thể ra mắt đúng hạn là nhờ có đội kỹ thuật thức trắng đêm khắc phục lỗi.',
      },
      {
        zh: '刚才手机掉在出租车上了，多亏司机师傅主动联系我送了回来。',
        pinyin: 'Gāngcái shǒujī diào zài chūzūchē shàng le, duōkuī sījī shīfu zhǔdòng liánxì wǒ sòng le huílái.',
        vi: 'Vừa nãy điện thoại rơi trên taxi, may nhờ bác tài xế chủ động liên hệ mang trả lại cho tôi.',
      },
    ],
  },
  {
    id: 'g5-14',
    level: '5',
    unitId: 14,
    title: 'Giới từ nắm bắt thời cơ 趁(着) (Nhân lúc / Tranh thủ lúc…)',
    pattern: '趁(着) + [Thời gian / Hoàn cảnh thuận lợi nhất thời], Chủ ngữ + [Hành động tranh thủ]',
    explanationVi:
      '趁 (chèn) hoặc 趁着 (chènzhe) đứng trước một khoảng thời gian hoặc điều kiện thuận lợi ngắn ngủi để nhấn mạnh cần tranh thủ nắm bắt ngay trước khi cơ hội qua đi (“nhân lúc / tranh thủ lúc…”). Rất hay đi với các cụm cố định như 趁热 (nhân lúc còn nóng), 趁年轻 (nhân lúc còn trẻ), 趁早 (tranh thủ sớm), 趁机 (nhân cơ hội).',
    vietnamesePitfall:
      'Chú ý phía sau 趁(着) phải là một điều kiện/thời điểm có tính TẠM THỜI sẽ sớm trôi qua (như 天没黑, 大家都在, 打折), không dùng cho trạng thái cố định vĩnh viễn. Khi phía sau là tính từ 1 âm tiết như 热, 早 thì dùng 趁 (趁热吃), không thêm 着 (“*趁着热吃” không tự nhiên).',
    examples: [
      {
        zh: '饺子刚出锅，大家快趁热吃吧，凉了就不好吃了。',
        pinyin: 'Jiǎozi gāng chūguō, dàjiā kuài chènrè chī ba, liáng le jiù bù hǎochī le.',
        vi: 'Sủi cảo vừa mới ra nồi, mọi người mau ăn nhân lúc còn nóng đi, nguội đi sẽ không ngon nữa.',
      },
      {
        zh: '趁着现在年轻精力充沛，应该多学几项能安身立命的技能。',
        pinyin: 'Chènzhe xiànzài niánqīng jīnglì chōngpèi, yīnggāi duō xué jǐ xiàng néng ānshēn-lìmìng de jìnéng.',
        vi: 'Nhân lúc còn trẻ trung tràn đầy năng lượng, nên học thêm vài kỹ năng vững chắc cho tương lai.',
      },
      {
        zh: '趁着国庆假期有时间，我打算回老家好好陪陪外公外婆。',
        pinyin: 'Chènzhe Guóqìng jiàqī yǒu shíjiān, wǒ dǎsuàn huí lǎojiā hǎohǎo péipei wàigōng wàipó.',
        vi: 'Tranh thủ kỳ nghỉ Quốc khánh có thời gian, tôi định về quê chơi thật lâu với ông bà ngoại.',
      },
    ],
  },
  {
    id: 'g5-15',
    level: '5',
    unitId: 15,
    title: 'Giới từ chỉ căn cứ / năng lực 凭(着) (Dựa vào / Bằng vào…)',
    pattern: '凭(着) + [Năng lực / Chứng từ / Cảm giác / Kinh nghiệm], Chủ ngữ + …',
    explanationVi:
      '凭 (píng) hoặc 凭着 (píngzhe) có hai ứng dụng siêu thực tế ở HSK 5: (1) dựa vào giấy tờ, chứng cứ hợp lệ để làm thủ tục (凭身份证入场, 凭小票退换); (2) bằng vào bản lĩnh, thực lực, ý chí hoặc trực giác để đạt kết quả (凭自己的努力, 凭经验判断).',
    vietnamesePitfall:
      'Đừng nhầm 凭 với 根据/按照 trong quy định thủ tục: “vào cổng bằng vé/CCCD” tiếng Trung dùng chuẩn là 凭 (凭票入场, 凭学生证打折), không dùng 根据票. Ngoài ra, câu hỏi phản vấn “凭什么…？” mang nghĩa khẩu ngữ sắc bén “Dựa vào đâu mà…?”.',
    examples: [
      {
        zh: '请各位观众凭电子门票和身份证有序检票入场。',
        pinyin: 'Qǐng gèwèi guānzhòng píng diànzǐ ménpiào hé shēnfènzhèng yǒuxù jiǎnpiào rùchǎng.',
        vi: 'Xin mời quý khán giả xuất trình vé điện tử và căn cước công dân để soát vé vào cửa trật tự.',
      },
      {
        zh: '她不靠任何关系，完全凭着过硬的专业实力赢得了客户认可。',
        pinyin: 'Tā bú kào rènhé guānxi, wánquán píngzhe guòyìng de zhuānyè shílì yíngdé le kèhù rènkě.',
        vi: 'Cô ấy không dựa vào bất kỳ mối quan hệ nào, hoàn toàn bằng thực lực chuyên môn vững vàng để chinh phục khách hàng.',
      },
      {
        zh: '做重大决策不能只凭直觉，必须有详实的数据作为支撑。',
        pinyin: 'Zuò zhòngdà juécè bù néng zhǐ píng zhíjué, bìxū yǒu xiángshí de shùjù zuòwéi zhīchēng.',
        vi: 'Ra quyết định quan trọng không thể chỉ dựa vào trực giác, mà bắt buộc phải có số liệu xác thực làm cơ sở.',
      },
    ],
  },
  {
    id: 'g5-16',
    level: '5',
    unitId: 16,
    title: 'Giới từ chuyển đề tài 至于 (Còn về phần / Còn đối với…)',
    pattern: '[Chủ đề 1 đã nêu]。至于 + [Chủ đề 2 liên quan], [Nhận định / Ý kiến]',
    explanationVi:
      '至于 (zhìyú, “còn về phần…”) đặt ở đầu câu thứ hai (sau khi đã nói xong chuyện chính ở câu trước) để chuyển sang một khía cạnh phụ, một chi tiết khác liên quan nhằm bổ sung hoặc nêu thái độ trung lập (“còn chuyện… thì tính sau / tôi không rõ”). Ngoài ra, 不至于 còn mang nghĩa “không đến nỗi mức ấy đâu”.',
    vietnamesePitfall:
      'Tuyệt đối KHÔNG dùng 至于 ở ngay câu mở đầu đoạn văn khi chưa có chủ đề nào đi trước (sai: mở đầu bài viết bằng “*至于学习汉语，我觉得…” — phải dùng 关于!). 至于 luôn mang chức năng CHUYỂN TIẾP từ vấn đề A sang vấn đề B.',
    examples: [
      {
        zh: '我只能负责把策划案写好，至于领导批不批准，我就决定不了了。',
        pinyin: 'Wǒ zhǐ néng fùzé bǎ cèhuà’àn xiěhǎo, zhìyú lǐngdǎo pī bu pīzhǔn, wǒ jiù juédìng bùliǎo le.',
        vi: 'Tôi chỉ có thể phụ trách viết tốt bản kế hoạch, còn về việc lãnh đạo có duyệt hay không thì tôi không quyết được.',
      },
      {
        zh: '机票和酒店我都预订好了；至于当地的行程，咱们见面再商量。',
        pinyin: 'Jīpiào hé jiǔdiàn wǒ dōu yùdìng hǎo le; zhìyú dāngdì de xíngchéng, zánmen jiànmiàn zài shāngliang.',
        vi: 'Vé máy bay và khách sạn tôi đều đặt xong rồi; còn về lịch trình ở đó, gặp mặt chúng mình bàn tiếp nhé.',
      },
      {
        zh: '这次只是小失误，稍微修改一下就行，还不至于影响整体进度。',
        pinyin: 'Zhè cì zhǐshì xiǎo shīwù, shāowēi xiūgǎi yíxià jiù xíng, hái bú zhìyú yǐngxiǎng zhěngtǐ jìndù.',
        vi: 'Lần này chỉ là sơ suất nhỏ, sửa nhẹ một chút là xong, vẫn chưa đến nỗi ảnh hưởng tiến độ chung đâu.',
      },
    ],
  },
  {
    id: 'g5-17',
    level: '5',
    unitId: 17,
    title: 'Liên từ mục đích tích cực 以便 (Để tiện cho / Nhằm giúp…)',
    pattern: '[Biện pháp / Hành động chủ động], 以便 + [Mục đích thuận lợi muốn đạt được]',
    explanationVi:
      '以便 (yǐbiàn, “để tiện cho / nhằm để”) là liên từ văn viết đặt ở đầu vế 2, nối hành động/biện pháp ở vế 1 với mục đích tích cực, thuận lợi ở vế 2. Cấu trúc này tương phản đối xứng với 以免 (vế 2 là điều xấu cần tránh) và khác với 为了 ở chỗ 为了 đặt ĐẦU câu nêu mục đích trước, còn 以便 luôn đặt Ở VẾ SAU.',
    vietnamesePitfall:
      'Lỗi trật tự kinh điển: đặt 以便 lên đầu câu giống 为了 (sai: “*以便提高效率，我们改用新系统” → đầu câu phải dùng 为了; muốn dùng 以便 phải đưa biện pháp lên trước: “我们改用新系统，以便提高效率”). Không dùng 以便 cho kết quả tiêu cực!',
    examples: [
      {
        zh: '请把您的联系方式留在表格底部，以便工作人员第一时间通知您。',
        pinyin: 'Qǐng bǎ nín de liánxì fāngshì liú zài biǎogé dǐbù, yǐbiàn gōngzuò rényuán dì yī shíjiān tōngzhī nín.',
        vi: 'Xin vui lòng để lại thông tin liên hệ ở cuối biểu mẫu để nhân viên tiện thông báo cho quý khách sớm nhất.',
      },
      {
        zh: '我把所有资料按年份分类整理好了，以便以后随时查阅。',
        pinyin: 'Wǒ bǎ suǒyǒu zīliào àn niánfèn fēnlèi zhěnglǐ hǎo le, yǐbiàn yǐhòu suíshí cháyuè.',
        vi: 'Tôi đã phân loại sắp xếp toàn bộ tài liệu theo năm sẵn rồi, để sau này tiện tra cứu bất cứ lúc nào.',
      },
      {
        zh: '出发前请提前下载离线地图，以便在山区没有信号时也能顺利导航。',
        pinyin: 'Chūfā qián qǐng tíqián xiàzǎi líxiàn dìtú, yǐbiàn zài shānqū méiyǒu xìnhào shí yě néng shùnlì dǎoháng.',
        vi: 'Trước khi xuất phát hãy tải sẵn bản đồ ngoại tuyến để ngay cả khi vào vùng núi mất sóng vẫn định vị thuận lợi.',
      },
    ],
  },
  {
    id: 'g5-18',
    level: '5',
    unitId: 18,
    title: 'Liên từ hậu quả nghiêm trọng 以致 / 以至于 (Đến nỗi mà…)',
    pattern: '[Nguyên nhân / Tình trạng kéo dài], 以致 / 以至于 + [Hậu quả xấu / Kết quả cực đoan]',
    explanationVi:
      '以致 (yǐzhì) và 以至于 (yǐzhìyú) đứng đầu vế 2 để dẫn ra hậu quả sinh ra từ nguyên nhân vế 1 (“dẫn đến / đến nỗi mà”). Khác biệt sắc thái: 以致 gần như LUÔN dẫn tới hậu quả TIÊU CỰC, không mong muốn (như thất bại, sai lầm, tổn thất); 以至于 nhấn mạnh mức độ cao tột đỉnh dẫn tới kết quả khó tin (đa phần tiêu cực nhưng thỉnh thoảng dùng được cho trạng thái trung tính/cực độ).',
    vietnamesePitfall:
      'Không nhầm lẫn cặp đồng âm HSK 5: 以致 (hậu quả tiêu cực — bộ 至) vs 一致 (nhất trí, đồng lòng — 意见一致)! Ngoài ra, KHÔNG dùng 以致 cho kết quả vui vẻ tốt đẹp (sai: “*他努力学习，以致考上了名牌大学” → phải dùng 从而 hoặc 因此).',
    examples: [
      {
        zh: '他长期沉迷熬夜加班、忽视体检，以致年纪轻轻就查出了胃病。',
        pinyin: 'Tā chángqī chénmí áoyè jiābān, hūshì tǐjiǎn, yǐzhì niánjì qīngqīng jiù cháchū le wèibìng.',
        vi: 'Anh ấy lâu ngày ham thức khuya tăng ca, lơ là khám sức khỏe, dẫn đến còn trẻ đã phát hiện mắc bệnh dạ dày.',
      },
      {
        zh: '由于前期沟通不够充分，以致双方在交付阶段产生了严重误解。',
        pinyin: 'Yóuyú qiánqī gōutōng bú gòu chōngfèn, yǐzhì shuāngfāng zài jiāofù jiēduàn chǎnshēng le yánzhòng wùjiě.',
        vi: 'Do giai đoạn đầu trao đổi chưa đủ kỹ càng, dẫn đến hai bên nảy sinh hiểu lầm nghiêm trọng ở khâu bàn giao.',
      },
      {
        zh: '这座古镇变化太大了，以至于阔别十年的老居民回来都差点儿认不出路。',
        pinyin: 'Zhè zuò gǔzhèn biànhuà tài dà le, yǐzhìyú kuòbié shí nián de lǎo jūmín huílái dōu chàdiǎnr rènbuchū lù.',
        vi: 'Cổ trấn này thay đổi quá lớn, đến nỗi những cư dân cũ xa quê mười năm trở về suýt nữa không nhận ra đường.',
      },
    ],
  },
  {
    id: 'g5-19',
    level: '5',
    unitId: 19,
    title: 'Cấu trúc bao quát toàn bộ 凡是…，都… (Phàm là… thì đều…)',
    pattern: '凡是 + [Phạm vi đối tượng / Điều kiện chung], (一切 / 统统) + 都 + [Đặc điểm / Quy định áp dụng]',
    explanationVi:
      '凡是 (fánshì, “phàm là / hễ cứ là”) mở đầu vế câu nhằm gom trọn MỌI đối tượng thuộc một phạm vi nhất định mà không có ngoại lệ, phía sau luôn hô ứng với phó từ tổng quát 都 (hoặc 一律, 统统). Đây là cấu trúc cực kỳ đắc dụng trong thông báo, quy chế, quy định và bài nghị luận.',
    vietnamesePitfall:
      'Hai lỗi thường gặp: (1) quên chữ 都 ở vế sau (“*凡是会员享受八折优惠” → thiếu sự hô ứng, phải thêm 都 hoặc 一律: “凡是会员都享受八折优惠”); (2) dùng 凡是 trước một cá thể duy nhất (“*凡是小王都喜欢运动” → sai! Sau 凡是 phải là một tập hợp/phạm vi chung).',
    examples: [
      {
        zh: '凡是在本店消费满三百元的顾客，都可以免费获赠一份纪念品。',
        pinyin: 'Fánshì zài běn diàn xiāofèi mǎn sānbǎi yuán de gùkè, dōu kěyǐ miǎnfèi huòzèng yí fèn jìniànpǐn.',
        vi: 'Phàm là khách hàng chi tiêu đủ 300 tệ tại cửa hàng đều có thể nhận miễn phí một phần quà lưu niệm.',
      },
      {
        zh: '凡是读过这本小说的人，无一不被作者细腻的笔触深深打动。',
        pinyin: 'Fánshì dúguo zhè běn xiǎoshuō de rén, wúyī bú bèi zuòzhě xìnì de bǐchù shēnshēn dǎdòng.',
        vi: 'Phàm là người từng đọc cuốn tiểu thuyết này, không một ai không bị ngòi bút tinh tế của tác giả làm rung động sâu sắc.',
      },
      {
        zh: '凡是涉及个人隐私的数据，平台都必须严格加密保护。',
        pinyin: 'Fánshì shèjí gèrén yǐnsī de shùjù, píngtái dōu bìxū yángé jiāmì bǎohù.',
        vi: 'Phàm là dữ liệu liên quan đến quyền riêng tư cá nhân, nền tảng đều phải mã hóa bảo vệ nghiêm ngặt.',
      },
    ],
  },
  {
    id: 'g5-20',
    level: '5',
    unitId: 20,
    title: 'Liên từ điều kiện giả định sắc nét 一旦…，就… (Một khi đã… thì sẽ…)',
    pattern: '一旦 + [Tình huống giả thiết xảy ra đột ngột / bước ngoặt], (Chủ ngữ) + 就 / 便 + [Hệ quả tức thì / khó đảo ngược]',
    explanationVi:
      '一旦 (yídàn, “một khi”) giả định một thời điểm hay sự kiện bước ngoặt nào đó xảy ra (thường là điều chưa xảy ra hoặc không dễ xảy ra, nhưng một khi xảy ra sẽ tạo hệ quả lớn hoặc khó vãn hồi), vế sau hô ứng chặt với 就 hoặc 便.',
    vietnamesePitfall:
      'Chú ý 一旦 chủ yếu dùng cho giả thiết TƯƠNG LAI hoặc quy luật chung, KHÔNG dùng để kể lại một mốc thời gian bình thường trong quá khứ (“*昨天我一旦回家就做饭” → sai! Kể chuỗi hành động bình thường dùng 一…就…: “昨天我一回家就做饭”).',
    examples: [
      {
        zh: '信任的建立需要几年时间，但一旦失去，往往很难再挽回。',
        pinyin: 'Xìnrèn de jiànlì xūyào jǐ nián shíjiān, dàn yídàn shīqù, wǎngwǎng hěn nán zài wǎnhuí.',
        vi: 'Xây dựng niềm tin cần mất nhiều năm, nhưng một khi đã đánh mất thì thường rất khó vãn hồi.',
      },
      {
        zh: '一旦错过这次春季校招，就得再等整整一年才有类似岗位。',
        pinyin: 'Yídàn cuòguò zhè cì chūnjì xiàozhāo, jiù děi zài děng zhěngzhěng yì nián cái yǒu lèisì gǎngwèi.',
        vi: 'Một khi bỏ lỡ đợt tuyển dụng sinh viên mùa xuân lần này, sẽ phải đợi thêm trọn một năm nữa mới có vị trí tương tự.',
      },
      {
        zh: '你一旦下定决心创业，就要做好面对各种未知挑战的心理准备。',
        pinyin: 'Nǐ yídàn xiàdìng juéxīn chuàngyè, jiù yào zuòhǎo miànduì gèzhǒng wèizhī tiǎozhàn de xīnlǐ zhǔnbèi.',
        vi: 'Một khi bạn đã hạ quyết tâm khởi nghiệp thì phải chuẩn bị sẵn tâm lý đối mặt đủ mọi thử thách khó lường.',
      },
    ],
  },
  {
    id: 'g5-21',
    level: '5',
    unitId: 21,
    title: 'Cấu trúc nhấn mạnh ý chí 无论如何 (Dù thế nào đi nữa / Bằng mọi giá)',
    pattern: '无论如何，Chủ ngữ + 也 / 都 + 要 / 不能 / 得…  |  Chủ ngữ + 无论如何 + 也 / 都 + …',
    explanationVi:
      '无论如何 (wúlùn rúhé, “bất luận thế nào / dù ra sao đi nữa”) là cụm cố định trang trọng dùng để khẳng định thái độ, ý chí không đổi trong mọi hoàn cảnh, hoặc nhấn mạnh nỗ lực hết sức mà vẫn không thành (我无论如何也想不起来). Vế theo sau thường có 也 hoặc 都 hô ứng.',
    vietnamesePitfall:
      'Nhớ rằng 无论如何 là một cụm hoàn chỉnh rồi nên KHÔNG chèn thêm từ nghi vấn khác phía sau (sai: “*无论如何怎么努力都行” → dư thừa, chỉ nói “无论怎么努力都行” hoặc “无论如何都要努力”). Thường đi kèm 要/得/必须 (khẳng định quyết tâm) hoặc 也+phủ định (bất lực).',
    examples: [
      {
        zh: '这次家庭聚会非常重要，无论如何你明天晚上都一定要抽空回来。',
        pinyin: 'Zhè cì jiātíng jùhuì fēicháng zhòngyào, wúlùn rúhé nǐ míngtiān wǎnshang dōu yídìng yào chōukòng huílái.',
        vi: 'Buổi sum họp gia đình lần này rất quan trọng, dù thế nào đi nữa tối mai bạn cũng nhất định phải thu xếp về.',
      },
      {
        zh: '这个人的名字就在嘴边，可我无论如何也想不起来了。',
        pinyin: 'Zhège rén de míngzi jiù zài zuǐbiān, kě wǒ wúlùn rúhé yě xiǎngbuqǐlái le.',
        vi: 'Tên của người này cứ lởn vởn ngay đầu lưỡi, thế mà tôi nghĩ kiểu gì cũng không nhớ nổi.',
      },
      {
        zh: '无论如何，我们都应该先向客户真诚道歉，再商讨补偿方案。',
        pinyin: 'Wúlùn rúhé, wǒmen dōu yīnggāi xiān xiàng kèhù zhēnchéng dàoqiàn, zài shāngtǎo bǔcháng fāng’àn.',
        vi: 'Dù sao đi nữa, chúng ta đều nên chân thành xin lỗi khách hàng trước, rồi mới bàn phương án bồi thường.',
      },
    ],
  },
  {
    id: 'g5-22',
    level: '5',
    unitId: 22,
    title: 'Cấu trúc khẩu ngữ phàn nàn 动不动就… (Hở một tí là / Động một tí là…)',
    pattern: 'Chủ ngữ + 动不动 + 就 + [Hành động / Phản ứng tiêu cực hay lặp lại]',
    explanationVi:
      '动不动就… (dòngbudòng jiù…) là cấu trúc khẩu ngữ cực kỳ sinh động diễn tả một hành vi dễ dàng xảy ra với tần suất dày đặc mà không cần lý do chính đáng, luôn mang sắc thái phàn nàn, chê trách nhẹ hoặc ngán ngẩm (“hở tí là… / hơi chút là…”).',
    vietnamesePitfall:
      'Tuyệt đối KHÔNG dùng 动不动就 cho hành động tốt đẹp đáng khen (sai: “*他动不动就帮助别人” — nghe như đang mỉa mai châm biếm!). Phía sau 动不动 gần như luôn đi với chữ 就 và một hành vi bất mãn (发脾气, 迟到, 哭, 辞职, 断网).',
    examples: [
      {
        zh: '他脾气太急躁了，遇到一点儿小事动不动就冲别人发火。',
        pinyin: 'Tā píqi tài jízào le, yùdào yìdiǎnr xiǎoshì dòngbudòng jiù chòng biérén fāhuǒ.',
        vi: 'Tính anh ấy nóng nảy quá, gặp chuyện cỏn con thôi mà hở một tí là nổi cáu với người khác.',
      },
      {
        zh: '这台老电脑早就该换了，最近动不动就死机重启。',
        pinyin: 'Zhè tái lǎo diànnǎo zǎo jiù gāi huàn le, zuìjìn dòngbudòng jiù sǐjī chóngqǐ.',
        vi: 'Cái máy tính cũ này đáng lẽ phải thay từ lâu rồi, dạo này cứ hở tí là đơ màn hình rồi khởi động lại.',
      },
      {
        zh: '年轻人遇到挫折要学会沟通，别动不动就提辞职。',
        pinyin: 'Niánqīngrén yùdào cuòzhé yào xuéhuì gōutōng, bié dòngbudòng jiù tí cízhí.',
        vi: 'Người trẻ gặp trắc trở cần học cách trao đổi, đừng hơi một chút là đòi nghỉ việc.',
      },
    ],
  },
  {
    id: 'g5-23',
    level: '5',
    unitId: 23,
    title: 'Cấu trúc khẳng định tuyệt đối 非…不可 (Nhất định phải… bằng được)',
    pattern: 'Chủ ngữ + 非 + Động từ / Mệnh đề + 不可',
    explanationVi:
      '非…不可 (fēi… bùkě, nghĩa gốc “không làm thế thì không được”) dùng hai lớp phủ định để biểu thị quyết tâm sắt đá, ý chí kiên quyết (“nhất định phải… cho bằng được”) hoặc sự tất yếu khách quan không tránh khỏi (“chắc chắn sẽ…”). Trong khẩu ngữ có thể rút thành 非…不行.',
    vietnamesePitfall:
      'Hai lỗi thường gặp: (1) quên mất chữ 不可 ở cuối câu (chỉ nói “*他非去” nghe cụt và thiếu tự nhiên — phải đóng khung đủ “他非去不可”); (2) lồng thêm 不 vào giữa gây rối nghĩa (“*我非不去不可” thực chất là phủ định 3 lần = “nhất quyết không đi bằng được”, rất dễ dùng nhầm nếu không cẩn thận).',
    examples: [
      {
        zh: '这个问题困扰团队好几天了，今天我非把它彻底弄明白不可！',
        pinyin: 'Zhège wèntí kùnrǎo tuánduì hǎo jǐ tiān le, jīntiān wǒ fēi bǎ tā chèdǐ nòng míngbai bùkě!',
        vi: 'Vấn đề này làm khó cả nhóm mấy hôm nay rồi, hôm nay tôi nhất định phải làm rõ ngọn ngành nó cho bằng được!',
      },
      {
        zh: '外面下着暴雪，你穿这么薄出门，非冻感冒不可。',
        pinyin: 'Wàimiàn xiàzhe bàoxuě, nǐ chuān zhème báo chūmén, fēi dòng gǎnmào bùkě.',
        vi: 'Ngoài trời tuyết rơi dữ dội thế kia, bạn mặc mỏng tang ra đường thì chắc chắn kiểu gì cũng bị cảm lạnh.',
      },
      {
        zh: '要想在竞争激烈的行业里站稳脚跟，非持续学习不可。',
        pinyin: 'Yào xiǎng zài jìngzhēng jīliè de hángyè lǐ zhànwěn jiǎogēn, fēi chíxù xuéxí bùkě.',
        vi: 'Muốn đứng vững trong một ngành cạnh tranh khốc liệt thì nhất thiết phải học hỏi không ngừng.',
      },
    ],
  },
  {
    id: 'g5-24',
    level: '5',
    unitId: 24,
    title: 'Thành ngữ tổng kết nghị luận 归根结底 (Suy cho cùng / Quy về gốc rễ)',
    pattern: '归根结底，[Bản chất cốt lõi / Nguyên nhân gốc rễ]  |  Chủ ngữ + 归根结底 + (还是 / 就是) + …',
    explanationVi:
      '归根结底 (guīgēn-jiédǐ, Hán-Việt: “quy căn kết để”) dùng trong văn nghị luận, bình luận hoặc phát biểu để gạt bỏ mọi hiện tượng bề nổi, chỉ thẳng vào bản chất gốc rễ hoặc nguyên nhân sâu xa nhất của một vấn đề (“suy cho cùng thì…”). Cực kỳ ăn điểm ở phần viết luận HSK 5.',
    vietnamesePitfall:
      'Lưu ý viết đúng chữ 结底 (không viết nhầm thành “*归根接底” hay “*归跟结底”). 归根结底 dùng để ĐÚC KẾT BẢN CHẤT sau khi đã phân tích các biểu hiện phía trước, không dùng ở câu đầu tiên khi chưa có bối cảnh thảo luận.',
    examples: [
      {
        zh: '看似复杂的沟通矛盾，归根结底还是因为双方缺乏基本的互信。',
        pinyin: 'Kànsì fùzá de gōutōng máodùn, guīgēn-jiédǐ háishi yīnwèi shuāngfāng quēfá jīběn de hùxìn.',
        vi: 'Những mâu thuẫn giao tiếp tưởng chừng phức tạp ấy, suy cho cùng vẫn là vì hai bên thiếu sự tin tưởng cơ bản lẫn nhau.',
      },
      {
        zh: '一家企业能否走得长远，归根结底取决于它能否真正为用户创造价值。',
        pinyin: 'Yì jiā qǐyè néngfǒu zǒu de chángyuǎn, guīgēn-jiédǐ qǔjuéyú tā néngfǒu zhēnzhèng wèi yònghù chuàngzào jiàzhí.',
        vi: 'Một doanh nghiệp có thể đi được đường dài hay không, suy cho cùng phụ thuộc vào việc nó có thực sự tạo ra giá trị cho người dùng không.',
      },
      {
        zh: '归根结底，语言学习没有捷径，唯有日积月累的输入与输出。',
        pinyin: 'Guīgēn-jiédǐ, yǔyán xuéxí méiyǒu jiéjìng, wéiyǒu rìjī-yuèlěi de shūrù yǔ shūchū.',
        vi: 'Suy cho cùng, học ngoại ngữ chẳng có đường tắt nào cả, chỉ có sự tích lũy nạp vào và thực hành từng ngày.',
      },
    ],
  },

  // =========================================================================
  // HSK 6 — 20 ĐIỂM NGỮ PHÁP CAO CẤP & VĂN VIẾT HỌC THUẬT (Units 1–20)
  // =========================================================================

  {
    id: 'g6-01',
    level: '6',
    unitId: 1,
    title: 'Câu nhượng bộ văn viết 固然…，但 / 可是… (Dĩ nhiên là… nhưng…)',
    pattern: '[Chủ đề] + 固然 + [Mặt thừa nhận A], 但 / 可是 / 然而 + [Trọng tâm lập luận B]',
    explanationVi:
      '固然 (gùrán, Hán-Việt: “cố nhiên”) là liên từ văn viết tinh tế hơn 虽然: nó khẳng định thẳng thắn một mặt đúng/tốt không thể phủ nhận ở vế 1, rồi khéo léo chuyển trọng tâm sang mặt quan trọng hơn hoặc hạn chế cần chú ý ở vế 2 (thường kết hợp 但, 可是, 然而). Dùng cực kỳ đắt giá trong bài tóm tắt và nghị luận HSK 6.',
    vietnamesePitfall:
      'Cẩn thận vị trí của 固然: khác với 虽然 (có thể đứng trước chủ ngữ đầu câu), 固然 thông thường ĐỨNG SAU CHỦ NGỮ của vế 1 (“金钱固然重要，但健康更宝贵”; hạn chế nói “*固然金钱重要…”). Và nhớ vế 1 phải là điều ĐƯỢC THỪA NHẬN có lý chứ không phải giả thiết chưa xảy ra.',
    examples: [
      {
        zh: '天赋固然能让起步更快，但决定最终高度的往往是持续的自律。',
        pinyin: 'Tiānfù gùrán néng ràng qǐbù gèng kuài, dàn juédìng zuìzhōng gāodù de wǎngwǎng shì chíxù de zìlǜ.',
        vi: 'Thiên phú dĩ nhiên giúp khởi đầu nhanh hơn, nhưng thứ quyết định tầm cao cuối cùng thường là tính kỷ luật bền bỉ.',
      },
      {
        zh: '人工智能固然大幅提升了生产效率，然而它带来的伦理问题同样不容忽视。',
        pinyin: 'Réngōng zhìnéng gùrán dàfú tíshēng le shēngchǎn xiàolǜ, rán’ér tā dàilái de lúnlǐ wèntí tóngyàng bùróng hūshì.',
        vi: 'Trí tuệ nhân tạo cố nhiên nâng cao vượt bậc hiệu suất sản xuất, tuy nhiên những vấn đề đạo đức nó kéo theo cũng không thể xem nhẹ.',
      },
      {
        zh: '这个方案短期内固然可以压缩成本，可从长远来看却存在安全隐患。',
        pinyin: 'Zhège fāng’àn duǎnqī nèi gùrán kěyǐ yāsuō chéngběn, kě cóng chángyuǎn lái kàn què cúnzài ānquán yǐnhuàn.',
        vi: 'Phương án này trong ngắn hạn dĩ nhiên có thể cắt giảm chi phí, nhưng xét về lâu dài lại tiềm ẩn rủi ro an toàn.',
      },
    ],
  },
  {
    id: 'g6-02',
    level: '6',
    unitId: 2,
    title: 'Câu phản vấn trang trọng 岂不是 / 岂能 / 岂不 (Chẳng phải là… sao?)',
    pattern: '岂不是 + [Mệnh đề] + (吗)？  |  岂能 + [Động từ / Mệnh đề]？  |  岂不 + Tính từ / Động từ？',
    explanationVi:
      'Phó từ văn ngôn 岂 (qǐ, tương đương 难道 nhưng trang trọng, hùng hồn hơn hẳn) kết hợp thành ba mẫu phản vấn cao cấp: 岂不是…(吗) (“chẳng phải là… sao?” → khẳng định mạnh), 岂能… (“lẽ nào có thể / sao có thể…?” → phủ định tuyệt đối), 岂不更好/岂不可惜 (“chẳng phải càng tốt / càng đáng tiếc sao?”).',
    vietnamesePitfall:
      'Rất dễ nhầm cực tính nghĩa của 岂能 và 岂不是: “岂能轻易放弃？” = tuyệt đối KHÔNG thể dễ dàng bỏ cuộc (phủ định!); còn “这样做岂不是自欺欺人？” = làm thế CHẮC CHẮN là tự lừa dối mình (khẳng định!). Tuyệt đối không dùng 岂 trong câu hỏi lấy thông tin bình thường.',
    examples: [
      {
        zh: '如果连基本的安全标准都放松了，那岂不是拿消费者的生命开玩笑吗？',
        pinyin: 'Rúguǒ lián jīběn de ānquán biāozhǔn dōu fàngsōng le, nà qǐbúshì ná xiāofèizhě de shēngmìng kāi wánxiào ma?',
        vi: 'Nếu đến cả tiêu chuẩn an toàn cơ bản cũng nới lỏng, thế chẳng phải là mang tính mạng người tiêu dùng ra đùa giỡn sao?',
      },
      {
        zh: '面对如此难得的改革机遇，我们岂能坐视不管、白白错失？',
        pinyin: 'Miànduì rúcǐ nándé de gǎigé jīyù, wǒmen qǐnéng zuòshì bùguǎn, báibái cuòshī?',
        vi: 'Trước cơ hội cải cách hiếm có đến vậy, chúng ta sao có thể khoanh tay đứng nhìn để vuột mất uổng phí?',
      },
      {
        zh: '若是能把旧厂房改造成社区图书馆，岂不是一举两得的美事？',
        pinyin: 'Ruòshì néng bǎ jiù chǎngfáng gǎizào chéng shèqū túshūguǎn, qǐbúshì yìjǔ-liǎngdé de měishì?',
        vi: 'Nếu có thể cải tạo khu nhà xưởng cũ thành thư viện cộng đồng, chẳng phải là chuyện tốt một công đôi việc sao?',
      },
    ],
  },
  {
    id: 'g6-03',
    level: '6',
    unitId: 3,
    title: 'Liên từ tăng tiến phản vấn 何况 / 更何况 (Huống chi / Huống hồ là…)',
    pattern: '[Sự thật / Lý do hiển nhiên 1], (更)何况 + [Trường hợp còn rõ rệt hơn 2] (+ 呢)？',
    explanationVi:
      '何况 (hékuàng) hoặc nhấn mạnh hơn là 更何况 (gèng hékuàng, “huống chi / huống hồ”) dùng giọng phản vấn đẩy lập luận lên một nấc cao hơn, thường đi kèm trợ từ 呢 ở cuối câu (hoặc dấu chấm than/hỏi). Có hai cách dùng: (1) so sánh đối chiếu (“người lớn còn sợ, huống hồ trẻ con”), (2) bổ sung thêm lý do mạnh hơn nữa (“bản thân đã mệt, huống chi trời còn mưa to”).',
    vietnamesePitfall:
      'Lỗi phổ biến là xếp ngược mức độ mạnh–yếu giữa hai vế (sai: “*小孩都搬不动，何况大人呢？” — ngược logic!). Vế sau 何况 phải là trường hợp DỄ suy ra hơn nữa từ tiền đề vế trước (“大人都搬不动，更何况小孩呢？”).',
    examples: [
      {
        zh: '这么复杂的专业文献，连母语者读起来都费劲，更何况我们这些留学生呢？',
        pinyin: 'Zhème fùzá de zhuānyè wénxiàn, lián mǔyǔzhě dú qǐlái dōu fèijìn, gèng hékuàng wǒmen zhèxiē liúxuéshēng ne?',
        vi: 'Tài liệu chuyên ngành phức tạp thế này, ngay cả người bản ngữ đọc cũng thấy chật vật, huống chi du học sinh chúng ta?',
      },
      {
        zh: '我本来就对那个项目没兴趣，何况目前的报价也远远低于市场水平。',
        pinyin: 'Wǒ běnlái jiù duì nàge xiàngmù méi xìngqù, hékuàng mùqián de bàojià yě yuǎnyuǎn dīyú shìchǎng shuǐpíng.',
        vi: 'Tôi vốn đã chẳng hứng thú với dự án đó, huống hồ mức báo giá hiện tại còn thấp hơn rất xa mặt bằng thị trường.',
      },
      {
        zh: '平时上班路上都要堵半小时，更何况今天还是暴雨天。',
        pinyin: 'Píngshí shàngbān lùshang dōu yào dǔ bàn xiǎoshí, gèng hékuàng jīntiān háishi bàoyǔtiān.',
        vi: 'Ngày thường đi làm trên đường đã kẹt xe nửa tiếng rồi, huống chi hôm nay lại còn mưa bão.',
      },
    ],
  },
  {
    id: 'g6-04',
    level: '6',
    unitId: 4,
    title: 'Phó từ quy gọn bản chất 无非(是) (Chẳng qua chỉ là…)',
    pattern: 'Chủ ngữ + 无非(是) + [Nguyên nhân / Mục đích đơn giản] + (罢了 / 而已)',
    explanationVi:
      '无非 (wúfēi, thường kèm 是 thành 无非是, nghĩa Hán-Việt: “vô phi”) dùng để vạch trần hoặc thu gọn bản chất một sự việc tưởng phức tạp về đúng một vài điểm đơn giản (“chẳng qua cũng chỉ là / không ngoài…”). Thường kết hợp 罢了 hoặc 而已 ở cuối câu để nhấn mạnh sắc thái xem nhẹ hoặc chỉ rõ động cơ thật.',
    vietnamesePitfall:
      'Vì 无非 bản thân đã chứa nghĩa “không ngoài / chỉ là”, KHÔNG dùng chung với 只是 hoặc 只不过 gây trùng lặp (sai: “*他无非只是想省钱” → bỏ 只: “他无非是想省点儿钱罢了”).',
    examples: [
      {
        zh: '她绕这么大一个圈子，无非是想试探一下我们的底价而已。',
        pinyin: 'Tā rào zhème dà yí gè quānzi, wúfēi shì xiǎng shìtàn yíxià wǒmen de dǐjià éryǐ.',
        vi: 'Cô ấy đi vòng vo lớn như thế chẳng qua cũng chỉ là muốn thăm dò giá sàn của chúng ta mà thôi.',
      },
      {
        zh: '大家在职场打拼，追求的无非是一份体面的收入和自我价值的实现。',
        pinyin: 'Dàjiā zài zhíchǎng dǎpīn, zhuīqiú de wúfēi shì yí fèn tǐmiàn de shōurù hé zìwǒ jiàzhí de shíxiàn.',
        vi: 'Mọi người bươn chải nơi công sở, điều theo đuổi chẳng qua cũng chỉ là mức thu nhập xứng đáng và khẳng định giá trị bản thân.',
      },
      {
        zh: '解决这类争端的方法无非两种：要么协商调解，要么诉诸法律。',
        pinyin: 'Jiějué zhè lèi zhēngduān de fāngfǎ wúfēi liǎng zhǒng: yàome xiéshāng tiáojiě, yàome sùzhū fǎlǜ.',
        vi: 'Cách giải quyết loại tranh chấp này không ngoài hai phương án: hoặc thương lượng hòa giải, hoặc đưa ra pháp luật.',
      },
    ],
  },
  {
    id: 'g6-05',
    level: '6',
    unitId: 5,
    title: 'Phó từ suy đoán nghi vấn 莫非 (Chẳng lẽ nào lại…?)',
    pattern: '莫非 + [Giả thuyết suy đoán] + (不成 / 吗)？',
    explanationVi:
      '莫非 (mòfēi, “chẳng lẽ / hay là lại…”) biểu thị sự phỏng đoán nghi hoặc, thiên về cảm giác ngạc nhiên khi cố giải thích một hiện tượng kỳ lạ vừa thấy. Khác với 难道 (dùng để chất vấn/phản bác khi đã biết rõ sự thật), 莫非 mang nét suy đoán thực sự hơn và thường phối hợp nhẹ nhàng với 不成 ở cuối câu.',
    vietnamesePitfall:
      'Phân biệt sắc thái 难道 vs 莫非: khi trách móc hoặc khẳng định chắc nịch (“Chẳng lẽ bạn không biết hôm nay là sinh nhật mẹ sao?”) phải dùng 难道; khi tự suy đoán một tình huống bất ngờ (“Gọi mãi không nghe máy, chẳng lẽ cậu ấy đổi số rồi sao?”) dùng 莫非 mới chuẩn xác và tinh tế.',
    examples: [
      {
        zh: '会议都开始二十分钟了，陈总监还没露面，莫非路上遇到堵车了？',
        pinyin: 'Huìyì dōu kāishǐ èrshí fēnzhōng le, Chén zǒngjiān hái méi lòumiàn, mòfēi lùshang yùdào dǔchē le?',
        vi: 'Cuộc họp đã bắt đầu 20 phút rồi mà Giám đốc Trần vẫn chưa xuất hiện, chẳng lẽ gặp kẹt xe trên đường rồi sao?',
      },
      {
        zh: '这封信没有署名，字迹却如此熟悉，莫非是那位老同学寄来的不成？',
        pinyin: 'Zhè fēng xìn méiyǒu shǔmíng, zìjì què rúcǐ shúxi, mòfēi shì nà wèi lǎo tóngxué jìlái de bùchéng?',
        vi: 'Bức thư này không ký tên nhưng nét chữ lại quen thuộc đến thế, chẳng lẽ là người bạn học cũ kia gửi tới hay sao?',
      },
      {
        zh: '平日里最热闹的商业街今天空无一人，莫非临时实行交通管制了？',
        pinyin: 'Píngrì lǐ zuì rènào de shāngyèjiē jīntiān kōngwú-yìrén, mòfēi línshí shíxíng jiāotōng guǎnzhì le?',
        vi: 'Con phố thương mại ngày thường đông đúc nhất mà hôm nay vắng tanh không một bóng người, hay là đang tạm thời phong tỏa giao thông?',
      },
    ],
  },
  {
    id: 'g6-06',
    level: '6',
    unitId: 6,
    title: 'Cấu trúc định danh chính xác 与其说…，不如说… (Thay vì nói là…, chi bằng nói là…)',
    pattern: '与其说 + [Cách gọi / Định nghĩa chưa chuẩn A], (还 / 倒)不如说 + [Cách gọi chính xác hơn B]',
    explanationVi:
      'Phát triển từ 与其…不如… (lựa chọn hành động), mẫu 与其说…，不如说… (yǔqí shuō… bùrú shuō…) là vũ khí lập luận bậc cao ở HSK 6 để điều chỉnh góc nhìn hoặc tái định nghĩa bản chất một sự vật/hiện tượng: cách gọi A chưa thật chính xác, nói là B mới sát bản chất hơn.',
    vietnamesePitfall:
      'Vế sau 不如说 PHẢI là góc nhìn tinh tế, sâu sắc và chuẩn xác hơn vế trước, và cả hai vế nên có cấu trúc ngữ pháp song song (cùng là mệnh đề 是… hoặc cùng là cụm danh từ/động từ) để câu văn đạt độ cân đối của văn viết HSK 6.',
    examples: [
      {
        zh: '与其说这是一部科幻大片，倒不如说它是一封写给人类情感的情书。',
        pinyin: 'Yǔqí shuō zhè shì yí bù kēhuàn dàpiàn, dào bùrú shuō tā shì yì fēng xiěgěi rénlèi qínggǎn de qíngshū.',
        vi: 'Thay vì gọi đây là một bom tấn khoa học viễn tưởng, chi bằng nói nó là một bức thư tình gửi tới cảm xúc nhân loại.',
      },
      {
        zh: '他能取得今天的成就，与其说是运气好，不如说是十年如一日坚持的结果。',
        pinyin: 'Tā néng qǔdé jīntiān de chéngjiù, yǔqí shuō shì yùnqi hǎo, bùrú shuō shì shí nián rú yírì jiānchí de jiéguǒ.',
        vi: 'Thành tựu hôm nay anh ấy có được, thay vì nói là nhờ may mắn, chi bằng nói đó là trái ngọt của mười năm bền bỉ như một.',
      },
      {
        zh: '在信息爆炸的时代，人们面临的与其说是知识匮乏，不如说是注意力分散。',
        pinyin: 'Zài xìnxī bàozhà de shídài, rénmen miànlín de yǔqí shuō shì zhīshi kuìfá, bùrú shuō shì zhùyìlì fēnsàn.',
        vi: 'Trong kỷ nguyên bùng nổ thông tin, điều con người đối mặt thay vì nói là thiếu hụt tri thức, chi bằng nói là sự phân tán chú ý.',
      },
    ],
  },
  {
    id: 'g6-07',
    level: '6',
    unitId: 7,
    title: 'Câu so sánh tăng tiến mạnh 尚且…，何况… (Đến… còn…, huống chi là…)',
    pattern: '[Đối tượng tiêu biểu A] + 尚且 + [Trạng thái/Hành động], (更)何况 + [Đối tượng B] + (呢)？',
    explanationVi:
      '尚且…，何况… (shàngqiě… hékuàng…) là khuôn câu đối chiếu kinh điển của văn viết HSK 6, sắc bén hơn hẳn 连…都…: vế 1 đặt 尚且 (“còn / hãy còn”) sau chủ ngữ A (trường hợp nổi trội/cao cấp hơn), rồi vế 2 dùng (更)何况推 suy mạnh sang đối tượng B bằng giọng phản vấn.',
    vietnamesePitfall:
      'Nhớ vị trí của 尚且: nó là PHÓ TỪ đứng SAU chủ ngữ A và TRƯỚC vị ngữ (“专业人士尚且难免失误，更何况初学者呢？”). Tránh đặt 尚且 ở đầu câu trước chủ ngữ như liên từ, và nhớ giữ dấu hỏi (?) hoặc chấm than (!) cuối câu cho hợp ngữ khí phản vấn.',
    examples: [
      {
        zh: '经验丰富的老专家尚且反复核对数据，何况我们这些初出茅庐的新人呢？',
        pinyin: 'Jīngyàn fēngfù de lǎo zhuānjiā shàngqiě fǎnfù héduì shùjù, hékuàng wǒmen zhèxiē chūchū-máolú de xīnrén ne?',
        vi: 'Các chuyên gia lão luyện giàu kinh nghiệm còn rà soát số liệu hết lần này tới lần khác, huống hồ những người mới chập chững như chúng ta?',
      },
      {
        zh: '机器长期超负荷运转尚且需要停机保养，更何况是血肉之躯的人呢？',
        pinyin: 'Jīqì chángqī chāofùhè yùnzhuǎn shàngqiě xūyào tíngjī bǎoyǎng, gèng hékuàng shì xuèròu-zhīqū de rén ne?',
        vi: 'Máy móc vận hành quá tải lâu ngày còn cần dừng lại bảo dưỡng, huống chi con người bằng xương bằng thịt?',
      },
      {
        zh: '古人条件艰苦尚且凿壁偷光、勤学不辍，何况身处资源丰富的现代社会？',
        pinyin: 'Gǔrén tiáojiàn jiānkǔ shàngqiě záobì-tōuguāng, qínxué-búchuò, hékuàng shēnchǔ zīyuán fēngfù de xiàndài shèhuì?',
        vi: 'Người xưa điều kiện gian khổ còn đục vách mượn ánh sáng mà chăm chỉ học hành không ngơi, huống hồ chúng ta đang sống giữa xã hội hiện đại dồi dào tài nguyên?',
      },
    ],
  },
  {
    id: 'g6-08',
    level: '6',
    unitId: 8,
    title: 'Liên từ nhượng bộ giả thiết văn viết 纵然 / 纵使 (Cho dù có…)',
    pattern: '纵然 / 纵使 + [Giả thiết cực đoan], (Chủ ngữ) + 也 / 仍然 / 依然 + [Thái độ / Kết quả bất biến]',
    explanationVi:
      '纵然 (zòngrán) và 纵使 (zòngshǐ) là phiên bản văn viết trang trọng, giàu âm hưởng văn chương của 即使 / 哪怕 (“dẫu rằng / cho dù có…”). Thường phối hợp cùng 也, 仍然, 依然 hoặc 亦 ở vế sau để thể hiện khí phách kiên định hoặc lập luận chặt chẽ.',
    vietnamesePitfall:
      'Giống các liên từ nhượng bộ giả thiết khác (即使, 哪怕), 纵然/纵使 TUYỆT ĐỐI không ghép với 但是 (sai: “*纵然前路坎坷，但是我们也要前行” → bỏ 但是, chỉ dùng 也/依然). Đồng thời tránh lạm dụng 纵然 trong hội thoại đi chợ hay nhắn tin đời thường vì sắc thái quá trang trọng.',
    examples: [
      {
        zh: '纵然前路充满未知与荆棘，真正的开拓者也依然会义无反顾地走下去。',
        pinyin: 'Zòngrán qiánlù chōngmǎn wèizhī yǔ jīngjí, zhēnzhèng de kāituòzhě yě yīrán huì yìwú-fǎngù de zǒu xiàqù.',
        vi: 'Dẫu cho con đường phía trước đầy rẫy bất định và chông gai, những người tiên phong đích thực vẫn sẽ vững bước không ngoảnh đầu.',
      },
      {
        zh: '纵使你掌握了最先进的算法，如果缺乏高质量的数据，模型也难以奏效。',
        pinyin: 'Zòngshǐ nǐ zhǎngwò le zuì xiānjìn de suànfǎ, rúguǒ quēfá gāo zhìliàng de shùjù, móxíng yě nányǐ zòuxiào.',
        vi: 'Cho dù bạn có nắm trong tay thuật toán tân tiến nhất, nếu thiếu dữ liệu chất lượng cao thì mô hình cũng khó phát huy hiệu quả.',
      },
      {
        zh: '岁月流逝，纵然容颜会渐渐老去，那段并肩奋斗的青春记忆却永不褪色。',
        pinyin: 'Suìyuè liúshì, zòngrán róngyán huì jiànjiàn lǎoqù, nà duàn bìngjiān fèndòu de qīngchūn jìyì què yǒng bù tuìsè.',
        vi: 'Năm tháng trôi qua, dẫu dung nhan có dần phai tàn theo tuổi tác, ký ức thanh xuân kề vai sát cánh phấn đấu ấy vẫn chẳng bao giờ phai nhạt.',
      },
    ],
  },
  {
    id: 'g6-09',
    level: '6',
    unitId: 9,
    title: 'Liên từ giả thiết văn viết 倘若 / 假使 (Giả sử nếu như…)',
    pattern: '倘若 / 假使 + [Giả thuyết trang trọng], (那么 / 则) + [Hệ quả suy diễn]',
    explanationVi:
      '倘若 (tǎngruò) và 假使 (jiǎshǐ) là những liên từ điều kiện giả thiết thuộc lớp văn viết học thuật và bình luận (tương đương 如果 / 要是 nhưng nghiêm túc, sắc sảo hơn). Chúng thường mở đầu những giả định phân tích chính sách, kịch bản rủi ro hoặc luận điểm phản chứng, vế sau hay phối hợp 就, 便, 则 hoặc 那么.',
    vietnamesePitfall:
      'Tránh ghép cùng lúc hai liên từ giả thiết cạnh nhau gây thừa từ (sai: “*倘若如果明天停电…”). Ngoài ra, 倘若/假使 mang màu sắc trang trọng nên vế sau cũng nên giữ văn phong đồng đều (dùng 便, 则, 必将 thay vì khẩu ngữ suồng sã kiểu 那就完蛋啦).',
    examples: [
      {
        zh: '倘若长期忽视生态保护，人类最终必将为此付出沉重的代价。',
        pinyin: 'Tǎngruò chángqī hūshì shēngtài bǎohù, rénlèi zuìzhōng bìjiāng wèicǐ fùchū chénzhòng de dàijià.',
        vi: 'Giả như cứ lơ là bảo vệ sinh thái trong thời gian dài, loài người rốt cuộc chắc chắn sẽ phải trả giá đắt cho điều đó.',
      },
      {
        zh: '假使当初没有那次大胆的技术转型，这家老牌工厂恐怕早已退出市场。',
        pinyin: 'Jiǎshǐ dāngchū méiyǒu nà cì dàdǎn de jìshù zhuǎnxíng, zhè jiā lǎopái gōngchǎng kǒngpà zǎoyǐ tuìchū shìchǎng.',
        vi: 'Giả sử thuở ban đầu không có cú chuyển đổi công nghệ táo bạo ấy, nhà máy lâu đời này e rằng đã sớm rút khỏi thị trường.',
      },
      {
        zh: '倘若您在阅读合同条款时发现任何疑义，请务必在签字前及时提出。',
        pinyin: 'Tǎngruò nín zài yuèdú hétong tiáokuǎn shí fāxiàn rènhé yíyì, qǐng wùbì zài qiānzì qián jíshí tíchū.',
        vi: 'Nếu trong lúc đọc các điều khoản hợp đồng quý khách phát hiện bất kỳ điểm nào còn băn khoăn, xin nhất định nêu ra kịp thời trước khi ký.',
      },
    ],
  },
  {
    id: 'g6-10',
    level: '6',
    unitId: 10,
    title: 'Phó từ loại trừ duy nhất 唯独 (Duy chỉ có / Riêng chỉ có…)',
    pattern: '[Tình hình chung của số đông], 唯独 + [Đối tượng ngoại lệ duy nhất] + [Trạng thái khác biệt]',
    explanationVi:
      '唯独 (wéidú, Hán-Việt: “duy độc”) dùng để tách riêng một đối tượng/khía cạnh duy nhất ra khỏi số đông đã nhắc ở vế trước nhằm tạo đối lập nổi bật (“duy chỉ có… là khác biệt”). Nó có thể đứng trước chủ ngữ vế 2 (唯独他没来) hoặc trước tân ngữ/vị ngữ (什么都爱吃，唯独不吃香菜).',
    vietnamesePitfall:
      'Đừng nhầm 唯独 với 只有: 只有 chỉ số lượng ít hay điều kiện cần (“只有努力才能成功”), còn 唯独 LUÔN đòi hỏi có sự ĐỐI CHIẾU với tập hợp chung đi kèm (ngầm hoặc tường minh: “ai cũng… duy chỉ có A…”). Không dùng 唯独 ghép cặp với 才 trong câu điều kiện (“*唯独努力才能成功” → sai!).',
    examples: [
      {
        zh: '这次团建全公司几乎都报名参加了，唯独老赵因为家里有事请了假。',
        pinyin: 'Zhè cì tuánjiàn quán gōngsī jīhū dōu bàomíng cānjiā le, wéidú Lǎo Zhào yīnwèi jiālǐ yǒushì qǐng le jià.',
        vi: 'Đợt dã ngoại tập thể lần này hầu như cả công ty đều đăng ký tham gia, duy chỉ có anh Triệu xin nghỉ vì nhà có việc.',
      },
      {
        zh: '他精通多门外语，唯独对音乐和绘画一窍不通。',
        pinyin: 'Tā jīngtōng duō mén wàiyǔ, wéidú duì yīnyuè hé huìhuà yíqiào-bùtōng.',
        vi: 'Anh ấy tinh thông nhiều ngoại ngữ, riêng chỉ có âm nhạc và hội họa là mù tịt.',
      },
      {
        zh: '屋里陈设样样俱全，唯独缺少一点儿让人放松的烟火气。',
        pinyin: 'Wūli chénshè yàngyàng-jùquán, wéidú quēshǎo yìdiǎnr ràng rén fàngsōng de yānhuǒqì.',
        vi: 'Bài trí trong phòng thứ gì cũng đầy đủ, duy chỉ thiếu một chút hơi thở đời thường khiến người ta thấy dễ chịu.',
      },
    ],
  },
  {
    id: 'g6-11',
    level: '6',
    unitId: 11,
    title: 'Phó từ quyết định dứt khoát 索性 (Thôi thì dứt khoát / Tiện thể làm luôn…)',
    pattern: '[Tình huống đã lỡ / Khó xử], Chủ ngữ + 索性 + [Quyết định dứt khoát đi tới cùng]',
    explanationVi:
      '索性 (suǒxìng) là phó từ diễn tả khi tình hình đã lỡ dở, bất tiện hoặc suy đi tính lại không xong, người nói bèn thôi không chần chừ nữa mà dứt khoát đưa ra một quyết định thẳng tay, triệt để luôn (“thôi thì dứt khoát… luôn cho xong”).',
    vietnamesePitfall:
      'Chú ý 索性 CHỈ làm phó từ đặt trước động từ (không làm tính từ mô tả tính cách như 干脆!). Sai: “*他说话很索性” (phải dùng 干脆: “他说话很干脆”). Ngoài ra, trước 索性 luôn phải có bối cảnh bất đắc dĩ hoặc lưỡng lự dẫn tới quyết định đó.',
    examples: [
      {
        zh: '既然高铁晚点了两个小时，我索性在候车室里把这周的报告写完。',
        pinyin: 'Jìrán gāotiě wǎndiǎn le liǎng gè xiǎoshí, wǒ suǒxìng zài hòuchēshì lǐ bǎ zhè zhōu de bàogào xiěwán.',
        vi: 'Tàu cao tốc đã trễ hai tiếng rồi, tôi thôi thì dứt khoát ngồi ngay phòng chờ viết xong báo cáo tuần này luôn.',
      },
      {
        zh: '他修这台旧打印机折腾了一上午也没修好，索性直接买了一台新的。',
        pinyin: 'Tā xiū zhè tái jiù dǎyìnjī zhēteng le yí shàngwǔ yě méi xiūhǎo, suǒxìng zhíjiē mǎi le yì tái xīn de.',
        vi: 'Anh ấy loay hoay sửa cái máy in cũ suốt cả buổi sáng mà không được, bèn dứt khoát mua thẳng một cái mới.',
      },
      {
        zh: '外面雨越下越大，咱们索性取消下午的户外活动，改在室内开座谈会吧。',
        pinyin: 'Wàimiàn yǔ yuè xià yuè dà, zánmen suǒxìng qǔxiāo xiàwǔ de hùwài huódòng, gǎi zài shìnèi kāi zuòtánhuì ba.',
        vi: 'Ngoài trời mưa càng lúc càng to, chúng mình thôi thì hủy luôn hoạt động ngoài trời buổi chiều, chuyển sang tọa đàm trong nhà đi.',
      },
    ],
  },
  {
    id: 'g6-12',
    level: '6',
    unitId: 12,
    title: 'Phó từ & tính từ 干脆 (Dứt khoát luôn đi / Thẳng thắn gọn gàng — so sánh với 索性)',
    pattern: '[Tình huống rườm rà], 干脆 + [Đề nghị / Quyết định gọn lẹ]  |  Chủ ngữ + (很)干脆 (tính từ)',
    explanationVi:
      '干脆 (gāncuì) có hai từ loại quan trọng ở HSK 6: (1) làm PHÓ TỪ tương tự 索性 (“thôi dứt khoát làm luôn đi”), nhưng thiên về khẩu ngữ và dùng rất hay trong câu ĐỀ NGHỊ/KHUYÊN NHỦ (“干脆别去了吧”); (2) làm TÍNH TỪ khen cách ăn nói, xử sự thẳng thắn, dứt khoát, không rườm rà vòng vo (说话很干脆, 办事干脆利落).',
    vietnamesePitfall:
      'Đề HSK 6 rất hay bẫy phân biệt 索性 vs 干脆: nếu cần một tính từ đứng sau 很/太/真 (“他的回答很___”), chỉ được chọn 干脆; nếu làm phó từ trong câu kể văn viết nhẹ nhàng về sự thuận đà bất đắc dĩ, 索性 mềm mại hơn, còn đưa lời đề nghị mạnh dạn thẳng thắn thì 干脆 rất tự nhiên.',
    examples: [
      {
        zh: '老王办事一向干脆利落，从不拖泥带水。',
        pinyin: 'Lǎo Wáng bànshì yíxiàng gāncuì lìluo, cóng bù tuōní-dàishuǐ.',
        vi: 'Anh Vương làm việc xưa nay dứt khoát gọn gàng, chưa bao giờ dây dưa rườm rà.',
      },
      {
        zh: '改来改去越改越乱，干脆推倒重来，重新设计一套方案吧！',
        pinyin: 'Gǎilái-gǎiqù yuè gǎi yuè luàn, gāncuì tuīdǎo chónglái, chóngxīn shèjì yí tào fāng’àn ba!',
        vi: 'Sửa đi sửa lại càng sửa càng rối, thôi dứt khoát đập đi làm lại, thiết kế hẳn một bộ phương án mới đi!',
      },
      {
        zh: '既然你对这件事心存顾虑，干脆当面跟经理把话说开。',
        pinyin: 'Jìrán nǐ duì zhè jiàn shì xīncún gùlǜ, gāncuì dāngmiàn gēn jīnglǐ bǎ huà shuōkāi.',
        vi: 'Nếu bạn đã còn băn khoăn về chuyện này, chi bằng thẳng thắn nói rõ hết trước mặt giám đốc đi.',
      },
    ],
  },
  {
    id: 'g6-13',
    level: '6',
    unitId: 13,
    title: 'Phó từ tạm chấp nhận 姑且 (Tạm thời cứ / Tạm coi như…)',
    pattern: 'Chủ ngữ + 姑且 + [Động từ / Giả định tạm thời], (以后 / 等…再…)',
    explanationVi:
      '姑且 (gūqiě, Hán-Việt: “cô thả”) biểu thị sự nhượng bộ tạm thời khi chưa có điều kiện kiểm chứng hoặc giải quyết triệt để (“tạm thời cứ… đã / tạm coi như… rồi tính sau”). Rất hay kết hợp với các động từ như 姑且相信, 姑且听之, 姑且认为, 姑且不论, 姑且试一试.',
    vietnamesePitfall:
      'Khác với 暂时 (tạm thời — chỉ khoảng thời gian ngắn thuần túy, như “我暂时住在朋友家”), 姑且 mang sắc thái TÂM LÝ NHƯỢNG BỘ hoặc GIẢ ĐỊNH TẠM để tiếp tục lập luận. Không dùng 姑且 chỉ trạng thái cư trú hay thời tiết thuần túy (sai: “*明天姑且下雨”).',
    examples: [
      {
        zh: '虽然你的理由听起来有些牵强，我姑且先相信你这一次。',
        pinyin: 'Suīrán nǐ de lǐyóu tīng qǐlái yǒuxiē qiānqiǎng, wǒ gūqiě xiān xiāngxìn nǐ zhè yí cì.',
        vi: 'Tuy lý do của bạn nghe có phần khiên cưỡng, tôi tạm thời cứ tin bạn lần này trước vậy.',
      },
      {
        zh: '在没有确凿证据之前，我们姑且把这种说法当作一种假设来看待。',
        pinyin: 'Zài méiyǒu quèzáo zhèngjù zhīqián, wǒmen gūqiě bǎ zhè zhǒng shuōfǎ dàngzuò yì zhǒng jiǎshè lái kàndài.',
        vi: 'Khi chưa có bằng chứng xác thực, chúng ta tạm coi cách nói này như một giả thuyết để xem xét.',
      },
      {
        zh: '时间紧迫，这个问题我们姑且先搁置一边，等核心任务完成后再详细讨论。',
        pinyin: 'Shíjiān jǐnpò, zhège wèntí wǒmen gūqiě xiān gēzhì yìbiān, děng héxīn rènwu wánchéng hòu zài xiángxì tǎolùn.',
        vi: 'Thời gian gấp rút, vấn đề này chúng ta tạm gác sang một bên đã, đợi hoàn thành nhiệm vụ trọng tâm rồi thảo luận kỹ sau.',
      },
    ],
  },
  {
    id: 'g6-14',
    level: '6',
    unitId: 14,
    title: 'Phân biệt sắc thái 难免 vs 未免 (Khó tránh khỏi vs Có phần hơi quá)',
    pattern: '难免 + [Điều bất lợi tự nhiên khó tránh]  |  未免 + 太 / 有些 / 过于 + [Tính từ đánh giá không tán thành]',
    explanationVi:
      'Cặp từ “song sinh” chuyên gây bẫy bậc nhất đề thi HSK 6! 难免 (nánmiǎn) = “khó tránh khỏi” (khách quan, mang ý thông cảm cho điều tự nhiên xảy ra). 未免 (wèimiǎn) = “có phần hơi… / không khỏi quá…” (chủ quan, bày tỏ thái độ KHÔNG TÁN THÀNH nhẹ nhàng, chê điều gì đó hơi thái quá hoặc không hợp tình hợp lý), cực hay đi với 太, 过于, 有些, 显得.',
    vietnamesePitfall:
      'Bẫy kinh điển HSK 6: thấy câu “你这样指责他，___太苛刻了吧” → người nói đang chê thái độ quá khắt khe (chủ quan bất mãn) nên BẮT BUỘC điền 未免, tuyệt đối KHÔNG điền 难免! Mẹo 3 giây: có “太 / 过于 / 有些 + Tính từ chê bai” phía sau → 95% là 未免.',
    examples: [
      {
        zh: '仅仅因为一次小失误就否定他的全部努力，这种做法未免过于武断了。',
        pinyin: 'Jǐnjǐn yīnwèi yí cì xiǎo shīwù jiù fǒudìng tā de quánbù nǔlì, zhè zhǒng zuòfǎ wèimiǎn guòyú wǔduàn le.',
        vi: 'Chỉ vì một sơ suất nhỏ mà phủ định sạch trơn mọi nỗ lực của anh ấy, cách làm này có phần hơi võ đoán quá rồi.',
      },
      {
        zh: '才学了两个月就想裸考通过六级，你的想法未免太天真了些。',
        pinyin: 'Cái xué le liǎng gè yuè jiù xiǎng luǒkǎo tōngguò liùjí, nǐ de xiǎngfǎ wèimiǎn tài tiānzhēn le xiē.',
        vi: 'Mới học có hai tháng mà đã muốn đi thi không ôn để đỗ HSK 6, suy nghĩ của bạn hơi ngây thơ quá đấy.',
      },
      {
        zh: '长途飞行难免感到疲惫，但把情绪发泄在空乘身上未免有失风度。',
        pinyin: 'Chángtú fēixíng nánmiǎn gǎndào píbèi, dàn bǎ qíngxù fāxiè zài kōngchéng shēnshang wèimiǎn yǒushī fēngdù.',
        vi: 'Bay đường dài khó tránh khỏi thấy mệt mỏi, nhưng trút bực dọc lên tiếp viên hàng không thì thật có phần kém lịch sự.',
      },
    ],
  },
  {
    id: 'g6-15',
    level: '6',
    unitId: 15,
    title: 'Phân biệt chuyên sâu & sửa lỗi 语病: 进而 vs 从而',
    pattern: '[Chủ ngữ S] + [Hành động 1], 进而 + [Hành động 2 cùng chủ ngữ, tầng sâu hơn]  |  [Mệnh đề nguyên nhân/biện pháp], 从而 + [Hệ quả (có thể đổi chủ ngữ)]',
    explanationVi:
      'Ở trình độ HSK 6 (đặc biệt phần tìm câu sai 语病 và điền từ đọc hiểu), cần nắm ranh giới cú pháp giữa 进而 và 从而: (1) 进而 đòi hỏi quan hệ TIẾN TẦNG CHỦ ĐỘNG (bước 1 → bước 2 sâu/rộng hơn) và hai vế thường có CÙNG chủ thể hành động; (2) 从而 biểu thị quan hệ PHƯƠNG TIỆN/NGUYÊN NHÂN → KẾT QUẢ tự nhiên phát sinh, cho phép đổi chủ ngữ ở vế sau hoặc nối sang hiệu ứng khách quan (从而引发, 从而避免).',
    vietnamesePitfall:
      'Câu sai điển hình trong HSK 6: “*由于暴雨冲毁了桥梁，进而造成交通中断” (sai vì thiên tai → hậu quả khách quan không phải bước tiến chủ động; phải dùng 从而 hoặc 导致!). Ngược lại, chuỗi mục tiêu chủ động “Trước tiên chiếm lĩnh thị trường nội địa, tiến tới mở rộng ra quốc tế” phải chọn 进而.',
    examples: [
      {
        zh: '研究人员先在实验室验证了该理论，进而将其推广到了大规模临床应用。',
        pinyin: 'Yánjiū rényuán xiān zài shíyànshì yànzhèng le gāi lǐlùn, jìn’ér jiāng qí tuīguǎng dào le dà guīmó línchuáng yìngyòng.',
        vi: 'Các nhà nghiên cứu trước hết kiểm chứng lý thuyết đó trong phòng thí nghiệm, rồi tiến thêm một bước mở rộng sang ứng dụng lâm sàng quy mô lớn.',
      },
      {
        zh: '新规简化了审批流程，从而有效缩短了中小企业的融资周期。',
        pinyin: 'Xīnguī jiǎnhuà le shěnpī liúchéng, cóng’ér yǒuxiào suōduǎn le zhōng-xiǎo qǐyè de róngzī zhōuqī.',
        vi: 'Quy định mới đã tinh giản quy trình phê duyệt, nhờ đó rút ngắn hiệu quả chu kỳ gọi vốn của các doanh nghiệp vừa và nhỏ.',
      },
      {
        zh: '精准的数据分析帮助平台洞察了用户需求，从而优化了推荐算法，进而带动了整体留存率的攀升。',
        pinyin: 'Jīngzhǔn de shùjù fēnxī bāngzhù píngtái dòngchá le yònghù xūqiú, cóng’ér yōuhuà le tuījiàn suànfǎ, jìn’ér dàidòng le zhěngtǐ liúcúnlǜ de pānshēng.',
        vi: 'Phân tích dữ liệu chuẩn xác giúp nền tảng thấu hiểu nhu cầu người dùng, từ đó tối ưu thuật toán gợi ý, tiến tới thúc đẩy tỷ lệ giữ chân chung tăng vọt.',
      },
    ],
  },
  {
    id: 'g6-16',
    level: '6',
    unitId: 16,
    title: 'Phân biệt văn phong phòng tránh 以免 vs 省得',
    pattern: '[Biện pháp trang trọng], 以免 + [Hậu quả tiêu cực cần tránh]  |  [Lời nhắc khẩu ngữ], 省得 + [Phiền phức đỡ phải chịu]',
    explanationVi:
      'Cả 以免 (yǐmiǎn) và 省得 (shěngde) đều nối biện pháp với tình huống bất lợi muốn tránh né. Điểm phân hóa rõ ở HSK 6 là ngữ vực và sắc thái: 以免 thuộc VĂN VIẾT trang trọng, dùng trong thông báo, hướng dẫn, hợp đồng cho hậu quả nghiêm trọng hoặc khách quan; 省得 thuộc KHẨU NGỮ thân mật (“đỡ phải / khỏi phải…”), chuyên dùng cho các rắc rối, phiền hà thường nhật và theo sau thường có chủ ngữ mới (省得妈妈担心).',
    vietnamesePitfall:
      'Không đưa 省得 vào văn bản pháp quy hay báo cáo học thuật (“*请妥善保管密码，省得造成财产损失” → lạc giọng! Phải dùng 以免). Cả hai đều tuyệt đối không thêm từ phủ định thừa làm đảo ngược nghĩa (nói “早点出发，省得迟到”, không nói “*省得不迟到”).',
    examples: [
      {
        zh: '实验操作期间必须全程佩戴防护眼镜，以免化学试剂溅入眼内。',
        pinyin: 'Shíyàn cāozuò qījiān bìxū quánchéng pèidài fánghù yǎnjìng, yǐmiǎn huàxué shìjì jiànrù yǎnnèi.',
        vi: 'Trong suốt quá trình thao tác thí nghiệm bắt buộc phải đeo kính bảo hộ để tránh hóa chất bắn vào mắt.',
      },
      {
        zh: '到了酒店记得马上给家里发个微信报平安，省得爸爸妈妈一直惦记。',
        pinyin: 'Dào le jiǔdiàn jìde mǎshàng gěi jiālǐ fā gè Wēixìn bào píng’ān, shěngde bàba māma yìzhí diànjì.',
        vi: 'Đến khách sạn nhớ nhắn WeChat báo bình an về nhà ngay nhé, đỡ cho bố mẹ cứ thấp thỏm lo lắng mãi.',
      },
      {
        zh: '我把明天要穿的衣服和文件今晚全收拾好了，省得明早手忙脚乱。',
        pinyin: 'Wǒ bǎ míngtiān yào chuān de yīfu hé wénjiàn jīnwǎn quán shōushi hǎo le, shěngde míngzǎo shǒumáng-jiǎoluàn.',
        vi: 'Tôi đã soạn sẵn hết quần áo và hồ sơ cho ngày mai ngay tối nay rồi, khỏi phải sáng mai cuống cuồng rối tung lên.',
      },
    ],
  },
  {
    id: 'g6-17',
    level: '6',
    unitId: 17,
    title: 'Hậu tố thời điểm trang trọng …之际 vs …之余',
    pattern: '(在) + [Sự kiện / Thời khắc quan trọng] + 之际, …  |  (在) + [Hoạt động chính] + 之余, …',
    explanationVi:
      '之际 (zhījì, “vào dịp / đúng lúc / nhân thời khắc…”) gắn sau cụm danh từ/động từ trang trọng để đánh dấu một cột mốc thời gian lớn (新年来临之际, 毕业之际, 危难之际). 之余 (zhīyú, “ngoài thời gian / sau khi kết thúc…”) gắn sau công việc chính để nói về hoạt động phụ hoặc cảm xúc dư âm đọng lại sau đó (工作之余, 学习之余, 惊喜之余).',
    vietnamesePitfall:
      'Cẩn thận phân biệt nghĩa của hai hậu tố dễ nhầm này: 之际 = ĐÚNG LÚC sự kiện đang diễn ra/sắp đến; 之余 = NGOÀI GIỜ / SAU LÚC làm việc chính. Không dùng 之际 cho việc vụn vặt hằng ngày (sai: “*吃饭之际” → nghe buồn cười; dùng cho sự kiện trang trọng như “建校百年之际”).',
    examples: [
      {
        zh: '值此新春佳节来临之际，谨祝各位同仁身体健康、万事顺遂。',
        pinyin: 'Zhícǐ xīnchūn jiājié láilín zhījì, jǐn zhù gèwèi tóngrén shēntǐ jiànkāng, wànshì shùnsuì.',
        vi: 'Nhân dịp Xuân mới đang về, xin trân trọng chúc toàn thể đồng nghiệp sức khỏe dồi dào, vạn sự hanh thông.',
      },
      {
        zh: '他在繁忙的科研工作之余，坚持每天练习半小时书法以修身养性。',
        pinyin: 'Tā zài fánmáng de kēyán gōngzuò zhīyú, jiānchí měitiān liànxí bàn xiǎoshí shūfǎ yǐ xiūshēn-yǎngxìng.',
        vi: 'Ngoài những giờ nghiên cứu khoa học bận rộn, ông vẫn kiên trì luyện thư pháp nửa tiếng mỗi ngày để rèn tâm dưỡng tính.',
      },
      {
        zh: '正值企业转型升级的关键之际，管理层更应广泛听取一线员工的声音。',
        pinyin: 'Zhèngzhí qǐyè zhuǎnxíng shēngjí de guānjiàn zhījì, guǎnlǐcéng gèng yīng guǎngfàn tīngqǔ yíxiàn yuángōng de shēngyīn.',
        vi: 'Đúng vào thời khắc then chốt doanh nghiệp chuyển đổi và nâng cấp, ban lãnh đạo càng nên lắng nghe rộng rãi tiếng nói từ nhân viên tuyến đầu.',
      },
    ],
  },
  {
    id: 'g6-18',
    level: '6',
    unitId: 18,
    title: 'Phân biệt cấu trúc nêu góc nhìn 就 / 对…而言 vs 对…来说',
    pattern: '就 / 对(于) + [Đối tượng / Phạm vi] + 而言, …  |  对 + [Người / Vật] + 来说, …',
    explanationVi:
      'Cả …而言 (éryán) và …来说 (láishuō) đều nêu góc độ đánh giá (“đối với… mà nói / xét riêng về mặt…”). Điểm nâng cấp ở HSK 6: 而言 thuộc văn viết trang trọng, súc tích, và đặc biệt có thể kết hợp với giới từ 就 (“就整体效果而言” = xét riêng về hiệu quả tổng thể, “就目前情况而言” = xét theo tình hình hiện tại), trong khi 来说 thiên về khẩu ngữ và KHÔNG kết hợp với 就.',
    vietnamesePitfall:
      'Tránh lỗi lắp sai giới từ: KHÔNG nói “*就目前情况来说” thiếu tự nhiên bằng “就目前情况而言”, và cũng tránh lặp chữ thành “*就这个问题而言来说”. Trong bài viết học thuật HSK 6, thay 对…来说 bằng 对/就…而言 giúp nâng hẳn đẳng cấp văn phong.',
    examples: [
      {
        zh: '就目前的临床试验结果而言，这款新药的安全性已经得到了充分验证。',
        pinyin: 'Jiù mùqián de línchuáng shìyàn jiéguǒ éryán, zhè kuǎn xīnyào de ānquánxìng yǐjīng dédào le chōngfèn yànzhèng.',
        vi: 'Xét riêng theo kết quả thử nghiệm lâm sàng hiện tại, độ an toàn của loại thuốc mới này đã được kiểm chứng đầy đủ.',
      },
      {
        zh: '对一座历史文化名城而言，如何在现代化建设中留住古韵是一大课题。',
        pinyin: 'Duì yí zuò lìshǐ wénhuà míngchéng éryán, rúhé zài xiàndàihuà jiànshè zhōng liúzhù gǔyùn shì yí dà kètí.',
        vi: 'Đối với một danh thành lịch sử văn hóa mà nói, làm sao giữ lại nét cổ kính giữa quá trình hiện đại hóa là một bài toán lớn.',
      },
      {
        zh: '相对短期营收而言，投资人更看重团队在核心技术上的长期护城河。',
        pinyin: 'Xiāngduì duǎnqī yíngshōu éryán, tóuzīrén gèng kànzhòng tuánduì zài héxīn jìshù shàng de chángqī hùchénghé.',
        vi: 'So với doanh thu ngắn hạn mà nói, các nhà đầu tư coi trọng lợi thế cạnh tranh dài hạn về công nghệ cốt lõi của đội ngũ hơn.',
      },
    ],
  },
  {
    id: 'g6-19',
    level: '6',
    unitId: 19,
    title: 'Động từ văn viết 得以 (Nhờ đó mà có thể / Được dịp…)',
    pattern: '[Điều kiện thuận lợi / Nỗ lực], Chủ ngữ + 得以 + [Động từ 2 âm tiết mang nghĩa tích cực]',
    explanationVi:
      '得以 (déyǐ, Hán-Việt: “đắc dĩ” — nhưng NGHĨA KHÁC HẲN “bất đắc dĩ”!) là động từ năng nguyện văn viết có nghĩa “nhờ vào điều kiện thuận lợi trước đó mà có thể / được thực hiện” (ví dụ: 得以解决, 得以保存, 得以实现, 得以顺利推进). Động từ theo sau 得以 thường là động từ song âm tiết trang trọng.',
    vietnamesePitfall:
      'Bẫy âm Hán-Việt cực nguy hiểm cho người Việt: nghe “đắc dĩ” dễ liên tưởng nhầm sang “bất đắc dĩ / miễn cưỡng”! Thực tế 得以 luôn mang sắc thái TÍCH CỰC (“nhờ thế mà làm được điều tốt đẹp”). Ngoài ra, 得以 KHÔNG dùng dạng phủ định “*不得以” (muốn nói bất đắc dĩ phải là 不得已 — chữ 已 khác chữ 以!).',
    examples: [
      {
        zh: '在多方专家的共同努力下，这项濒临失传的传统技艺终于得以完整保存。',
        pinyin: 'Zài duōfāng zhuānjiā de gòngtóng nǔlì xià, zhè xiàng bīnlín shīchuán de chuántǒng jìyì zhōngyú déyǐ wánzhěng bǎocún.',
        vi: 'Dưới sự chung tay nỗ lực của các chuyên gia nhiều phía, nghề thủ công truyền thống bên bờ thất truyền này cuối cùng đã được bảo tồn trọn vẹn.',
      },
      {
        zh: '经过连续三轮深入磋商，困扰两家企业多年的专利纠纷终于得以妥善解决。',
        pinyin: 'Jīngguò liánxù sān lún shēnrù cuōshāng, kùnrǎo liǎng jiā qǐyè duō nián de zhuānlì jiūfēn zhōngyú déyǐ tuǒshàn jiějué.',
        vi: 'Sau ba vòng đàm phán sâu liên tiếp, tranh chấp bằng sáng chế gây rắc rối suốt nhiều năm cho hai doanh nghiệp cuối cùng đã được giải quyết thỏa đáng.',
      },
      {
        zh: '得益于远程办公工具的普及，许多职场人得以在工作与家庭之间找到新的平衡。',
        pinyin: 'Déyìyú yuǎnchéng bàngōng gōngjù de pǔjí, xǔduō zhíchǎngrén déyǐ zài gōngzuò yǔ jiātíng zhījiān zhǎodào xīn de pínghéng.',
        vi: 'Nhờ sự phổ biến của các công cụ làm việc từ xa, nhiều nhân sự công sở đã có thể tìm thấy sự cân bằng mới giữa công việc và gia đình.',
      },
    ],
  },
  {
    id: 'g6-20',
    level: '6',
    unitId: 20,
    title: 'Giới từ nêu căn cứ khách quan 鉴于 (Xét thấy / Căn cứ vào thực tế…)',
    pattern: '鉴于 + [Thực trạng / Tình hình khách quan / Tiền lệ], [Quyết định / Biện pháp ứng phó]',
    explanationVi:
      '鉴于 (jiànyú, Hán-Việt: “giám ư”) đứng đầu câu trong văn bản hành chính, thông cáo, nghị luận chính sách để dẫn ra một tình hình thực tế hoặc bài học kinh nghiệm làm căn cứ trực tiếp cho quyết định, kiến nghị hoặc biện pháp ở vế sau (“xét thấy rằng / trước tình hình…”).',
    vietnamesePitfall:
      'Phân biệt 鉴于 với 由于: 由于 đơn thuần giải thích nguyên nhân dẫn đến kết quả đã xảy ra (“由于下雪，航班取消了”), còn 鉴于 nhấn mạnh việc CHỦ ĐỘNG XEM XÉT tình hình để đưa ra quyết định/chính sách ứng phó (“鉴于极端天气频发，组委会决定延期举办”). Không dùng 鉴于 cho kết quả vô ý ngoài ý muốn.',
    examples: [
      {
        zh: '鉴于台风即将登陆，市气象部门已发布最高级别的防汛应急预警。',
        pinyin: 'Jiànyú táifēng jíjiāng dēnglù, shì qìxiàng bùmén yǐ fābù zuìgāo jíbié de fángxùn yìngjí yùjǐng.',
        vi: 'Xét thấy bão sắp đổ bộ, cơ quan khí tượng thành phố đã ban hành cảnh báo ứng phó lũ lụt khẩn cấp mức cao nhất.',
      },
      {
        zh: '鉴于该系统近期频繁出现卡顿，技术部决定本周末进行全面升级维护。',
        pinyin: 'Jiànyú gāi xìtǒng jìnqī pínfán chūxiàn kǎdùn, jìshùbù juédìng běn zhōumò jìnxíng quánmiàn shēngjí wéihù.',
        vi: 'Trước tình hình hệ thống gần đây thường xuyên giật lag, phòng kỹ thuật quyết định tiến hành nâng cấp bảo trì toàn diện vào cuối tuần này.',
      },
      {
        zh: '鉴于以往几次合作都非常愉快，我们决定优先将新项目交由贵公司承接。',
        pinyin: 'Jiànyú yǐwǎng jǐ cì hézuò dōu fēicháng yúkuài, wǒmen juédìng yōuxiān jiāng xīn xiàngmù jiāoyóu guì gōngsī chéngjiē.',
        vi: 'Xét thấy mấy lần hợp tác trước đây đều vô cùng tốt đẹp, chúng tôi quyết định ưu tiên giao dự án mới cho quý công ty đảm nhận.',
      },
    ],
  },

  // =========================================================================
  // HSK 7-9 — 20 ĐIỂM NGỮ PHÁP HỌC THUẬT & VĂN VIẾT CAO CẤP (Units 1–20)
  // =========================================================================

  {
    id: 'g79-01',
    level: '7-9',
    unitId: 1,
    title: 'Câu nhượng bộ nghị luận cao cấp 诚然…，然而… (Quả thực là…, tuy nhiên…)',
    pattern: '诚然，[Luận điểm thừa nhận A]；然而 / 但是 + [Luận điểm phản biện cốt lõi B]',
    explanationVi:
      '诚然 (chéngrán, Hán-Việt: “thành nhiên”) là liên từ nhượng bộ bậc cao nhất trong tiếng Trung học thuật (trang trọng hơn cả 虽然 lẫn 固然). Nó thừa nhận thẳng thắn tính xác đáng của một góc nhìn ở vế trước, sau đó dùng 然而 / 但是 / 殊不知 lật ngược vấn đề sang luận điểm sâu sắc hơn, tạo độ điềm tĩnh và khách quan cho bài bình luận, luận văn HSK 7–9.',
    vietnamesePitfall:
      'Khác với 固然 (thường đặt sau chủ ngữ), 诚然 RẤT HAY đứng riêng đầu câu kèm dấu phẩy (“诚然，高速增长带来了红利，然而…”). Đừng kết hợp 诚然 với khẩu ngữ nhẹ tênh kiểu 可是…吧 ở vế sau vì sẽ phá vỡ tính đồng nhất học thuật của toàn câu.',
    examples: [
      {
        zh: '诚然，数字化阅读极大拓宽了获取信息的渠道，然而深度思考的能力却在碎片化浏览中悄然流失。',
        pinyin: 'Chéngrán, shùzìhuà yuèdú jídà tuòkuān le huòqǔ xìnxī de qúdào, rán’ér shēndù sīkǎo de nénglì què zài suìpiànhuà liúlǎn zhōng qiǎorán liúshī.',
        vi: 'Quả thực, việc đọc kỹ thuật số đã mở rộng vượt bậc các kênh tiếp cận thông tin, tuy nhiên năng lực tư duy sâu lại đang âm thầm mai một giữa thói quen lướt đọc manh mún.',
      },
      {
        zh: '这项政策在短期内诚然能提振消费信心，然而若缺乏结构性改革配套，其边际效应恐将迅速递减。',
        pinyin: 'Zhè xiàng zhèngcè zài duǎnqī nèi chéngrán néng tízhèn xiāofèi xìnxīn, rán’ér ruò quēfá jiégòuxìng gǎigé pèitào, qí biānjì xiàoyìng kǒng jiāng xùnsù dìjiǎn.',
        vi: 'Chính sách này trong ngắn hạn quả thực có thể vực dậy niềm tin tiêu dùng, tuy nhiên nếu thiếu cải cách cơ cấu đồng bộ, hiệu ứng biên của nó e sẽ suy giảm nhanh chóng.',
      },
      {
        zh: '诚然，标准化考试在选拔效率上具有无可替代的优势，然而它难以全面衡量一个人的创造力。',
        pinyin: 'Chéngrán, biāozhǔnhuà kǎoshì zài xuǎnbá xiàolǜ shàng jùyǒu wúkě tìdài de yōushì, rán’ér tā nányǐ quánmiàn héngliáng yí gè rén de chuàngzàolì.',
        vi: 'Thật vậy, thi cử chuẩn hóa có ưu thế không thể thay thế về hiệu suất sàng lọc, tuy nhiên nó khó đo lường toàn diện sức sáng tạo của một con người.',
      },
    ],
  },
  {
    id: 'g79-02',
    level: '7-9',
    unitId: 2,
    title: 'Động từ chuyển ngoặt phản tỉnh 殊不知 (Nào ngờ đâu / Mà đâu có biết rằng…)',
    pattern: '[Nhận thức sai lầm / Hành vi tưởng là đúng của ai đó], 殊不知 + [Sự thật ngược lại hoặc hệ lụy sâu xa]',
    explanationVi:
      '殊不知 (shūbùzhī, nghĩa gốc văn ngôn: “hoàn toàn không hay biết”) dùng ở đầu vế 2 để đột ngột vạch trần một sự thật trái ngược hoặc cái giá ẩn sau nhận thức sai lầm ở vế 1. Đây là một trong những điểm nhấn lập luận sắc bén nhất trong xã luận, bài nghị luận và diễn văn HSK 7–9.',
    vietnamesePitfall:
      'Vế trước 殊不知 PHẢI mô tả quan niệm phổ biến/hành vi chủ quan của ai đó (“许多人以为…”, “他自以为…”), rồi 殊不知 mới mở ra sự thật khiến họ ngỡ ngàng. Không dùng 殊不知 để kể hai sự kiện nối tiếp thông thường không có độ tương phản nhận thức.',
    examples: [
      {
        zh: '不少家长一味给孩子报满各种补习班，殊不知过度透支精力反而会扼杀他们的求知欲。',
        pinyin: 'Bùshǎo jiāzhǎng yíwèi gěi háizi bàomǎn gèzhǒng bǔxíbān, shūbùzhī guòdù tòuzhī jīnglì fǎn’ér huì èshā tāmen de qiúzhīyù.',
        vi: 'Không ít phụ huynh cứ một mực đăng ký kín lịch học thêm cho con, nào đâu hay việc vắt kiệt sức lực quá mức lại bóp nghẹt niềm ham học hỏi của trẻ.',
      },
      {
        zh: '他自以为通过低价倾销就能迅速垄断市场，殊不知这一做法早已埋下了品牌贬值的隐患。',
        pinyin: 'Tā zìyǐwéi tōngguò dījià qīngxiāo jiù néng xùnsù lǒngduàn shìchǎng, shūbùzhī zhè yí zuòfǎ zǎoyǐ máixià le pǐnpái biǎnzhí de yǐnhuàn.',
        vi: 'Ông ta cứ tưởng bán phá giá sẽ nhanh chóng độc chiếm thị trường, nào ngờ cách làm này đã sớm gieo mầm họa làm giảm giá trị thương hiệu.',
      },
      {
        zh: '人们常常羡慕那些一夜成名的创业故事，殊不知光鲜背后往往凝聚着数年无人问津的沉淀。',
        pinyin: 'Rénmen chángcháng xiànmù nàxiē yíyè-chéngmíng de chuàngyè gùshi, shūbùzhī guāngxiān bèihòu wǎngwǎng níngjùzhe shù nián wúrén-wènjīn de chéndiàn.',
        vi: 'Người ta thường ngưỡng mộ những câu chuyện khởi nghiệp nổi danh sau một đêm, mà đâu biết đằng sau ánh hào quang ấy thường là nhiều năm trời tích lũy lặng lẽ không ai đoái hoài.',
      },
    ],
  },
  {
    id: 'g79-03',
    level: '7-9',
    unitId: 3,
    title: 'Phó từ văn viết chỉ tần suất / quy mô cực đoan 动辄 (Hễ cứ / Động chút là tới mức…)',
    pattern: 'Chủ ngữ + 动辄 + [Số lượng / Quy mô lớn gây giật mình hoặc hành vi cực đoan]',
    explanationVi:
      '动辄 (dòngzhé) là phiên bản văn viết cao cấp, hàm súc của 动不动就 nhưng có phạm vi biểu đạt rộng hơn: ngoài nghĩa “hở một tí là (làm hành động tiêu cực)” (动辄得咎, 动辄指责), 动辄 CỰC KỲ HAY đi trước con số khổng lồ để nhấn mạnh mức độ cao đáng kinh ngạc (“hễ nói đến là đã lên tới hàng trăm, hàng triệu…”: 动辄上百万, 动辄耗时数年).',
    vietnamesePitfall:
      'Lưu ý 动辄 bản thân chữ 辄 đã bao hàm nghĩa của 就 rồi, nên TUYỆT ĐỐI KHÔNG chèn thêm 就 ngay sau nó (sai: “*动辄就上万元” → bỏ 就: “动辄上万元” hoặc “动辄高达数万元”). Ngoài ra, tránh dùng 动辄 với con số nhỏ bé bình thường.',
    examples: [
      {
        zh: '如今一部顶级特效大片的制作成本动辄高达数亿元，回收周期越来越长。',
        pinyin: 'Rújīn yí bù dǐngjí tèxiào dàpiàn de zhìzuò chéngběn dòngzhé gāodá shùyì yuán, huíshōu zhōuqī yuèláiyuè cháng.',
        vi: 'Ngày nay chi phí sản xuất một bộ phim bom tấn kỹ xảo đỉnh cao hễ làm là lên tới hàng trăm triệu tệ, chu kỳ thu hồi vốn ngày càng kéo dài.',
      },
      {
        zh: '学术讨论应当以理服人，切忌动辄给不同观点贴上情绪化的标签。',
        pinyin: 'Xuéshù tǎolùn yīngdāng yǐlǐ-fúrén, qièjì dòngzhé gěi bùtóng guāndiǎn tiēshàng qíngxùhuà de biāoqiān.',
        vi: 'Tranh luận học thuật cần lấy lý lẽ thuyết phục người khác, tối kỵ việc hơi một chút là dán nhãn cảm tính lên quan điểm trái chiều.',
      },
      {
        zh: '过去跨国寄送一份纸质公文动辄耗时半月，而今通过加密网络几秒即可送达。',
        pinyin: 'Guòqù kuàguó jìsòng yí fèn zhǐzhì gōngwén dòngzhé hàoshí bànyuè, érjīn tōngguò jiāmì wǎngluò jǐ miǎo jíkě sòngdá.',
        vi: 'Trước kia gửi một văn bản giấy xuyên quốc gia động chút là mất nửa tháng trời, còn nay qua mạng mã hóa chỉ vài giây đã tới nơi.',
      },
    ],
  },
  {
    id: 'g79-04',
    level: '7-9',
    unitId: 4,
    title: 'Liên từ lựa chọn văn ngôn 抑或 (Hoặc là / Hay là…)',
    pattern: 'A，抑或(是) B（Dùng được trong cả câu trần thuật lẫn câu hỏi tu từ/nghi vấn trang trọng）',
    explanationVi:
      '抑或 (yìhuò, Hán-Việt: “ức hoặc”) là liên từ lựa chọn mang đậm hơi thở văn viết bác học và văn chương — ưu điểm vượt trội là nó có thể dùng thay thế trang trọng cho CẢ 或者 (câu trần thuật nêu hai khả năng) LẪN 还是 (câu hỏi suy tư sâu sắc, tu từ).',
    vietnamesePitfall:
      'Tránh đưa 抑或 vào câu hỏi đời thường vụn vặt (“*你今天吃米饭抑或面条？” nghe cực kỳ kệch cỡm!). 抑或 chỉ tỏa sáng khi nối hai khái niệm trừu tượng, hai giả thuyết học thuật hoặc hai lựa chọn có tầm vóc tư tưởng.',
    examples: [
      {
        zh: '技术进步究竟会解放人类双手，抑或会在无形中加剧社会分化，仍需持续观察。',
        pinyin: 'Jìshù jìnbù jiūjìng huì jiěfàng rénlèi shuāngshǒu, yìhuò huì zài wúxíng zhōng jiājù shèhuì fēnhuà, réng xū chíxù guānchá.',
        vi: 'Tiến bộ công nghệ rốt cuộc sẽ giải phóng đôi tay con người hay sẽ vô hình trung làm gia tăng phân hóa xã hội, điều đó vẫn cần tiếp tục quan sát.',
      },
      {
        zh: '无论是传统纸媒，抑或新兴的短视频平台，内容公信力始终是立足之本。',
        pinyin: 'Wúlùn shì chuántǒng zhǐméi, yìhuò xīnxīng de duǎnshìpín píngtái, nèiróng gōngxìnlì shǐzhōng shì lìzú zhī běn.',
        vi: 'Bất kể là báo giấy truyền thống hay các nền tảng video ngắn mới nổi, uy tín nội dung trước sau vẫn là nền tảng sinh tồn.',
      },
      {
        zh: '面对突如其来的变局，是固守旧规以求自保，抑或顺势而为寻求突破？',
        pinyin: 'Miànduì tūrúqílái de biànjú, shì gùshǒu jiùguī yǐ qiú zìbǎo, yìhuò shùnshì-érwéi xúnqiú tūpò?',
        vi: 'Đối diện biến cục ập tới bất ngờ, nên cố thủ lề lối cũ để tự vệ, hay thuận theo thời thế để tìm bước đột phá?',
      },
    ],
  },
  {
    id: 'g79-05',
    level: '7-9',
    unitId: 5,
    title: 'Động từ biểu thị nỗi lo âu tột độ 唯恐 (Chỉ sợ rằng / E rằng…)',
    pattern: '[Hành động thận trọng / vội vã], 唯恐 + [Tình huống xấu nhất có thể xảy ra]',
    explanationVi:
      '唯恐 (wéikǒng, Hán-Việt: “duy khủng”, còn viết 惟恐) mang nghĩa “chỉ sợ rằng / nơm nớp lo sợ rằng” — mức độ lo âu tập trung và trang trọng hơn hẳn 生怕 / 只怕. Cực kỳ hay đứng đầu vế 2 để giải thích động cơ tâm lý đằng sau hành động cẩn trọng, dè dặt hoặc nóng vội ở vế 1 (ví dụ cụm cố định: 唯恐天下不乱, 唯恐不及).',
    vietnamesePitfall:
      'Giống 以免, cẩn thận cực tính phủ định sau 唯恐: “唯恐错过机会” = chỉ sợ bỏ lỡ cơ hội; “唯恐他不答应” = chỉ sợ anh ấy KHÔNG đồng ý. Hãy xác định rõ điều mình SỢ xảy ra rồi diễn đạt thẳng sau 唯恐, tránh lồng phủ định thừa làm đảo nghĩa.',
    examples: [
      {
        zh: '他在发言稿上反复斟酌每一个措辞，唯恐因表达失当而引发不必要的误解。',
        pinyin: 'Tā zài fāyángǎo shàng fǎnfù zhēnzhuó měi yí gè cuòcí, wéikǒng yīn biǎodá shīdàng ér yǐnfā bú bìyào de wùjiě.',
        vi: 'Ông ấy cân nhắc đi cân nhắc lại từng câu chữ trong bài phát biểu, chỉ sợ diễn đạt thiếu chuẩn xác gây ra hiểu lầm không đáng có.',
      },
      {
        zh: '面对激烈的行业洗牌，许多企业纷纷重金押注人工智能，唯恐在下一轮竞争中掉队。',
        pinyin: 'Miànduì jīliè de hángyè xǐpái, xǔduō qǐyè fēnfēn zhòngjīn yāzhù réngōng zhìnéng, wéikǒng zài xià yì lún jìngzhēng zhōng diàoduì.',
        vi: 'Trước làn sóng thanh lọc khốc liệt của ngành, nhiều doanh nghiệp đồng loạt đổ vốn lớn vào trí tuệ nhân tạo, chỉ sợ bị tụt lại phía sau trong vòng cạnh tranh kế tiếp.',
      },
      {
        zh: '母亲把行李箱塞得满满当当，唯恐女儿独自在异国他乡吃不好、穿不暖。',
        pinyin: 'Mǔqīn bǎ xínglixiāng sāi de mǎnmǎn-dāngdāng, wéikǒng nǚ’ér dúzì zài yìguó-tāxiāng chībuhǎo, chuānbunuǎn.',
        vi: 'Người mẹ nhét đầy ắp chiếc vali, chỉ sợ con gái một mình nơi đất khách quê người ăn chẳng ngon, mặc không đủ ấm.',
      },
    ],
  },
  {
    id: 'g79-06',
    level: '7-9',
    unitId: 6,
    title: 'Thành ngữ khẳng định tuyệt đối 毋庸置疑 (Không còn nghi ngờ gì nữa)',
    pattern: '毋庸置疑，[Khẳng định chắc chắn]  |  [Mệnh đề] + 是毋庸置疑的  |  毋庸置疑的 + Danh từ',
    explanationVi:
      '毋庸置疑 (wúyōng-zhìyí, Hán-Việt: “vô dung trí nghi” — không cần đặt nghi vấn) là thành ngữ văn viết chuẩn mực bậc cao, thay thế đắt giá cho 毫无疑问 ở trình độ HSK 7–9. Nó có thể mở đầu câu làm thành phần độc lập, làm vị ngữ cuối câu (…是毋庸置疑的) hoặc làm định ngữ (毋庸置疑的事实).',
    vietnamesePitfall:
      'Chú ý chính tả và phát âm cực dễ sai: chữ đầu là 毋 (wú — bên trong một nét phẩy nối xuyên, KHÔNG phải 母 mǔ “mẹ”!), chữ thứ hai là 庸 (yōng). Không viết nhầm thành “*母庸置疑” hay “*无庸致疑”.',
    examples: [
      {
        zh: '毋庸置疑，绿色能源转型已成为全球经济可持续发展的必然趋势。',
        pinyin: 'Wúyōng-zhìyí, lǜsè néngyuán zhuǎnxíng yǐ chéngwéi quánqiú jīngjì kěchíxù fāzhǎn de bìrán qūshì.',
        vi: 'Không còn nghi ngờ gì nữa, chuyển dịch năng lượng xanh đã trở thành xu thế tất yếu cho phát triển kinh tế bền vững toàn cầu.',
      },
      {
        zh: '他在基础物理学领域所做出的奠基性贡献是毋庸置疑的。',
        pinyin: 'Tā zài jīchǔ wùlǐxué lǐngyù suǒ zuòchū de diànjīxìng gòngxiàn shì wúyōng-zhìyí de.',
        vi: 'Những đóng góp mang tính nền móng của ông trong lĩnh vực vật lý cơ bản là điều không thể nghi ngờ.',
      },
      {
        zh: '海量考古实证以毋庸置疑的事实，还原了古代海上丝绸之路的繁华景象。',
        pinyin: 'Hǎiliàng kǎogǔ shízhèng yǐ wúyōng-zhìyí de shìshí, huányuán le gǔdài Hǎishàng Sīchóu zhī Lù de fánhuá jǐngxiàng.',
        vi: 'Khối bằng chứng khảo cổ đồ sộ bằng những sự thật không thể chối cãi đã tái hiện khung cảnh phồn hoa của Con đường Tơ lụa trên biển cổ đại.',
      },
    ],
  },
  {
    id: 'g79-07',
    level: '7-9',
    unitId: 7,
    title: 'Phân biệt thành ngữ số lượng lớn 不可胜数 vs 不胜枚举',
    pattern: '[Sự vật cụ thể số lượng khổng lồ] + 不可胜数  |  [Ví dụ / Trường hợp tương tự] + 不胜枚举',
    explanationVi:
      'Cả hai thành ngữ đều dùng chữ 胜 (shēng — thanh 1 trong nghĩa “xuể / hết”, lưu ý phát âm!) để diễn tả số lượng quá nhiều không kể hết. Nhưng đối tượng sử dụng tách bạch rõ: 不可胜数 (bùkě-shēngshǔ, “không đếm xuể”) nhấn mạnh SỐ LƯỢNG VẬT THỂ/TÁC PHẨM/NGƯỜI cực kỳ đông đảo; còn 不胜枚举 (bùshēng-méijǔ, “không kể xiết ví dụ”) dùng riêng cho CÁC TRƯỜNG HỢP, VÍ DỤ, HIỆN TƯỢNG tương đồng (chữ 枚举 = liệt kê từng ví dụ).',
    vietnamesePitfall:
      'Hai bẫy lớn ở kỳ thi cao cấp: (1) đọc sai thanh điệu chữ 胜 thành thanh 4 (shèng) thay vì thanh 1 (shēng) trong hai thành ngữ này; (2) dùng nhầm 不胜枚举 để tả số lượng vật lý đơn thuần (“*天上的星星不胜枚举” → sai! Sao trên trời phải dùng 不可胜数 hoặc 数不胜数; chuyện/ví dụ trong lịch sử mới dùng 不胜枚举).',
    examples: [
      {
        zh: '历史上因骄傲轻敌而痛失好局的战例不胜枚举，足以令后人引以为戒。',
        pinyin: 'Lìshǐ shàng yīn jiāo’ào qīngdí ér tòngshī hǎojú de zhànlì bùshēng-méijǔ, zúyǐ lìng hòurén yǐnyǐwéijiè.',
        vi: 'Trong lịch sử, những trận đánh để vuột thế thắng chỉ vì kiêu ngạo khinh địch nhiều không kể xiết, đủ để người đời sau lấy làm gương răn.',
      },
      {
        zh: '这座百年博物馆馆藏珍品不可胜数，仅青铜器便涵盖商周至汉唐多个朝代。',
        pinyin: 'Zhè zuò bǎinián bówùguǎn guǎncáng zhēnpǐn bùkě-shēngshǔ, jǐn qīngtóngqì biàn hángài Shāng-Zhōu zhì Hàn-Táng duō gè cháodài.',
        vi: 'Bảo tàng trăm năm tuổi này lưu giữ nhiều bảo vật đếm không xuể, riêng đồ đồng xanh đã bao quát nhiều triều đại từ Thương–Chu tới Hán–Đường.',
      },
      {
        zh: '类似因算法偏见引发的隐私争议近年来不胜枚举，亟待通过立法予以规范。',
        pinyin: 'Lèisì yīn suànfǎ piānjiàn yǐnfā de yǐnsī zhēngyì jìnniánlái bùshēng-méijǔ, jídài tōngguò lìfǎ yǔyǐ guīfàn.',
        vi: 'Những tranh cãi quyền riêng tư tương tự bắt nguồn từ thiên kiến thuật toán những năm gần đây nhiều không kể xiết, đang rất cần được quy phạm hóa bằng luật.',
      },
    ],
  },
  {
    id: 'g79-08',
    level: '7-9',
    unitId: 8,
    title: 'Cấu trúc nhân quả học thuật 之所以…，是因为 / 在于 / 归根结底在于…',
    pattern: '[Chủ thể] + 之所以 + [Kết quả / Hiện tượng đã rõ], 是因为 / 在于 / 正是因为 + [Nguyên nhân sâu xa]',
    explanationVi:
      'Cấu trúc đảo trật tự nhân quả 之所以…，是因为… (zhī suǒyǐ… shì yīnwèi…) đưa KẾT QUẢ lên trước để thu hút sự chú ý, rồi mới đi sâu mổ xẻ NGUYÊN NHÂN ở vế sau. Ở trình độ HSK 7–9, vế sau thường nâng cấp từ 是因为 thành 在于 (nằm ở cốt lõi…), 正是因为 (chính là bởi vì…) hoặc 很大程度上归因于 (phần lớn bắt nguồn từ…) để tăng chiều sâu học thuật.',
    vietnamesePitfall:
      'Ba lỗi thường gặp trong bài viết cao cấp: (1) chèn nhầm 所以 vào vế sau (sai: “*之所以失败，所以是因为…”); (2) để khuyết vế giải thích mà không có 是因为 / 在于 / 是由于 khiến câu đứt gãy; (3) nhầm lẫn vị trí chủ ngữ — chủ ngữ của vế kết quả nên đứng TRƯỚC 之所以 (“该理论之所以影响深远，在于…”).',
    examples: [
      {
        zh: '这部经典著作之所以历经数百年仍常读常新，关键在于它触及了人性中永恒的困境。',
        pinyin: 'Zhè bù jīngdiǎn zhùzuò zhī suǒyǐ lìjīng shùbǎi nián réng chángdú-chángxīn, guānjiàn zàiyú tā chùjí le rénxìng zhōng yǒnghéng de kùnjìng.',
        vi: 'Tác phẩm kinh điển này sở dĩ trải qua hàng trăm năm vẫn càng đọc càng mới, cốt lõi nằm ở chỗ nó chạm tới những nan đề vĩnh cửu của nhân tính.',
      },
      {
        zh: '跨学科研究之所以在当代科研中日益受宠，正是因为复杂现实问题往往超越单一学科边界。',
        pinyin: 'Kuàxuékē yánjiū zhī suǒyǐ zài dāngdài kēyán zhōng rìyì shòuchǒng, zhèngshì yīnwèi fùzá xiànshí wèntí wǎngwǎng chāoyuè dānyī xuékē biānjiè.',
        vi: 'Nghiên cứu liên ngành sở dĩ ngày càng được trọng dụng trong khoa học đương đại chính là bởi các vấn đề thực tiễn phức tạp thường vượt khỏi ranh giới một chuyên ngành đơn lẻ.',
      },
      {
        zh: '这座港口城市之所以能在短短二十年间跃居区域枢纽，很大程度上归功于前瞻性的基建布局。',
        pinyin: 'Zhè zuò gǎngkǒu chéngshì zhī suǒyǐ néng zài duǎnduǎn èrshí nián jiān yuèjū qūyù shūniǔ, hěn dà chéngdù shàng guīgōngyú qiánzhānxìng de jījiàn bùjú.',
        vi: 'Thành phố cảng này sở dĩ có thể vươn lên thành đầu mối khu vực chỉ trong vỏn vẹn hai mươi năm, phần lớn nhờ vào quy hoạch hạ tầng có tầm nhìn đi trước.',
      },
    ],
  },
  {
    id: 'g79-09',
    level: '7-9',
    unitId: 9,
    title: 'Cấu trúc lựa chọn văn ngôn 与其…，毋宁… (Thà… còn hơn là…)',
    pattern: '与其 + [Phương án bị loại bỏ A], 毋宁 + [Phương án được ưu tiên chọn B]',
    explanationVi:
      '与其…，毋宁… (yǔqí… wúnìng…) là hình thức văn ngôn cao nhã, sắc sảo nhất của 与其…不如… (cũng có dạng 与其说…，毋宁说…). Giống như 与其…不如…, phương án KHÔNG CHỌN đứng sau 与其, còn phương án ĐƯỢC CHỌN / ĐỀ CAO đứng sau 毋宁 (“chi bằng / thà là chọn B”).',
    vietnamesePitfall:
      'Người Việt hay gặp hai lỗi: (1) viết sai chữ 毋 thành 母 và đọc nhầm thanh điệu 毋宁 là wúnìng (宁 ở đây thanh 4 nìng nghĩa là “thà”, KHÔNG phải thanh 2 níng “yên bình”); (2) đảo ngược hai vế A và B do quen lối dịch “thà B còn hơn A”.',
    examples: [
      {
        zh: '面对难以预见的市场周期，与其盲目扩张摊大饼，毋宁深耕细分领域筑牢根基。',
        pinyin: 'Miànduì nányǐ yùjiàn de shìchǎng zhōuqī, yǔqí mángmù kuòzhāng tāndàbǐng, wúnìng shēngēng xìfēn lǐngyù zhùláo gēnjī.',
        vi: 'Trước chu kỳ thị trường khó lường, thay vì mở rộng dàn trải mù quáng, chi bằng đào sâu phân khúc ngách để củng cố nền tảng vững chắc.',
      },
      {
        zh: '与其说这场辩论是在争夺话语权，毋宁说它折射出了两代人价值取向的深层碰撞。',
        pinyin: 'Yǔqí shuō zhè chǎng biànlùn shì zài zhēngduó huàyǔquán, wúnìng shuō tā zhéshè chū le liǎng dài rén jiàzhí qǔxiàng de shēncéng pèngzhuàng.',
        vi: 'Thay vì nói cuộc tranh luận này nhằm giành quyền phát ngôn, chi bằng nói nó phản chiếu sự va chạm sâu sắc trong hệ giá trị của hai thế hệ.',
      },
      {
        zh: '治学之道，与其贪多求快、浅尝辄止，毋宁精读几部传世典籍、融会贯通。',
        pinyin: 'Zhìxué zhī dào, yǔqí tānduō-qiúkuài, qiǎncháng-zhézhǐ, wúnìng jīngdú jǐ bù chuánshì diǎnjí, rónghuì-guàntōng.',
        vi: 'Đạo học thuật, thay vì tham nhiều chuộng nhanh, nếm qua rồi bỏ, thà đọc thật tinh vài bộ kinh điển lưu truyền hậu thế để dung hội thông suốt.',
      },
    ],
  },
  {
    id: 'g79-10',
    level: '7-9',
    unitId: 10,
    title: 'Liên từ giả thiết phản thực tế 倘使 / 若非 (Giả sử như / Nếu không nhờ có…)',
    pattern: '倘使 + [Giả thiết trang trọng], 则 / 便 / 恐…  |  若非 + [Yếu tố then chốt đã xảy ra], [Kết cục trái ngược đã xảy ra]',
    explanationVi:
      '倘使 (tǎngshǐ) là liên từ giả thiết cổ điển mang sắc thái trang nghiêm hơn cả 倘若/假使; còn 若非 (ruòfēi, Hán-Việt: “nhược phi”, nghĩa là “nếu không phải vì / nếu không nhờ có…”) cực kỳ sắc bén trong lập luận phản thực tế (counterfactual), dùng để nêu bật vai trò quyết định của một yếu tố đã ngăn chặn thảm họa hoặc tạo nên kỳ tích.',
    vietnamesePitfall:
      'Vì chữ 非 trong 若非 ĐÃ mang nghĩa phủ định (“nếu không”), tuyệt đối KHÔNG thêm 不/没有 lặp phủ định phía sau làm sai ngược nghĩa (sai: “*若非没有你的及时援助” → thừa 没有! Phải viết gọn sắc bén: “若非你的及时援助” hoặc “若非你及时伸出援手”).',
    examples: [
      {
        zh: '若非当年几位老学者冒着风险抢救下这批古籍，如今我们恐已无缘得见其真容。',
        pinyin: 'Ruòfēi dāngnián jǐ wèi lǎo xuézhě màozhe fēngxiǎn qiǎngjiù xià zhè pī gǔjí, rújīn wǒmen kǒng yǐ wúyuán déjiàn qí zhēnróng.',
        vi: 'Nếu không nhờ vài vị học giả lão thành năm xưa bất chấp hiểm nguy cứu giữ lô cổ tịch này, ngày nay chúng ta e đã chẳng còn duyên chiêm ngưỡng nguyên bản.',
      },
      {
        zh: '倘使各国在气候治理上继续各自为政、互相推诿，全球升温失控的危机终将波及每一个角落。',
        pinyin: 'Tǎngshǐ gèguó zài qìhòu zhìlǐ shàng jìxù gèzì-wéizhèng, hùxiāng tuīwěi, quánqiú shēngwēn shīkòng de wēijī zhōngjiāng bōjí měi yí gè jiǎoluò.',
        vi: 'Giả như các quốc gia tiếp tục mạnh ai nấy làm và đùn đẩy trách nhiệm trong quản trị khí hậu, khủng hoảng nóng lên toàn cầu mất kiểm soát rốt cuộc sẽ lan tới mọi ngóc ngách.',
      },
      {
        zh: '若非亲眼目睹了极端高原环境下的施工现场，外人很难想象这条铁路修建得有多么艰辛。',
        pinyin: 'Ruòfēi qīnyǎn mùdǔ le jíduān gāoyuán huánjìng xià de shīgōng xiànchǎng, wàirén hěn nán xiǎngxiàng zhè tiáo tiělù xiūjiàn de yǒu duōme jiānxīn.',
        vi: 'Nếu không tận mắt chứng kiến công trường thi công giữa môi trường cao nguyên khắc nghiệt, người ngoài khó lòng hình dung tuyến đường sắt này gian khổ đến nhường nào.',
      },
    ],
  },
  {
    id: 'g79-11',
    level: '7-9',
    unitId: 11,
    title: 'Cấu trúc toàn xưng cổ điển 凡…，皆… (Phàm là…, thảy đều…)',
    pattern: '凡 + [Đối tượng / Điều kiện bao quát], 皆 / 均 + [Quy luật / Đặc tính không ngoại lệ]',
    explanationVi:
      '凡…，皆… (fán… jiē…) là cấu trúc toàn xưng văn ngôn súc tích, uy nghiêm, nâng cấp trực tiếp từ 凡是…都… của HSK 5. Chữ 凡 gọn nhẹ mở đầu mệnh đề điều kiện hoặc phạm vi đối tượng, chữ 皆 (hoặc 均, 莫不) ở vế sau khẳng định tính phổ quát tuyệt đối. Cực kỳ ấn tượng trong văn nghị luận, tuyên ngôn, triết lý và châm ngôn.',
    vietnamesePitfall:
      'Khi dùng 凡…皆…, hãy giữ tiết tấu câu cô đọng, ưu tiên từ song âm tiết hoặc cấu trúc bốn chữ đối xứng thay vì pha trộn khẩu ngữ dài dòng (sai phong cách: “*凡是昨天来玩儿的朋友，皆吃得挺开心” — hãy dùng 凡是…都… cho văn nói, và giữ 凡…皆… cho câu khái quát súc tích).',
    examples: [
      {
        zh: '凡事预则立，不预则废；凡大型工程，皆须经过严谨的前期可行性论证。',
        pinyin: 'Fánshì yù zé lì, bú yù zé fèi; fán dàxíng gōngchéng, jiē xū jīngguò yánjǐn de qiánqī kěxíngxìng lùnzhèng.',
        vi: 'Phàm việc gì có chuẩn bị trước thì thành, không chuẩn bị thì hỏng; phàm là công trình quy mô lớn thảy đều phải trải qua bước thẩm định tính khả thi nghiêm ngặt từ sớm.',
      },
      {
        zh: '凡经授权公开的科研数据集，皆可由高校及公益研究机构按规范免费调用。',
        pinyin: 'Fán jīng shòuquán gōngkāi de kēyán shùjùjí, jiē kě yóu gāoxiào jí gōngyì yánjiū jīgòu àn guīfàn miǎnfèi diàoyòng.',
        vi: 'Phàm là các bộ dữ liệu khoa học đã được cấp phép công khai, các trường đại học và viện nghiên cứu phi lợi nhuận thảy đều có thể khai thác miễn phí theo quy chuẩn.',
      },
      {
        zh: '纵观中外艺术史，凡能跨越时代流传至今的佳作，皆蕴含着真挚的人文关怀。',
        pinyin: 'Zòngguān Zhōng-Wài yìshùshǐ, fán néng kuàyuè shídài liúchuán zhìjīn de jiāzuò, jiē yùnhánzhe zhēnzhì de rénwén guānhuái.',
        vi: 'Nhìn suốt lịch sử nghệ thuật Đông Tây, phàm là tuyệt tác vượt qua thời đại lưu truyền đến nay thảy đều hàm chứa tinh thần nhân văn chân thành.',
      },
    ],
  },
  {
    id: 'g79-12',
    level: '7-9',
    unitId: 12,
    title: 'Phó từ mức độ trang trọng 颇有 / 颇为 (Khá là / Hết sức có…)',
    pattern: 'Chủ ngữ + 颇有 + [Danh từ trừu tượng: 见地 / 建树 / 成效 / 渊源]  |  Chủ ngữ + 颇为 + [Tính từ / Động từ tâm lý 2 âm tiết]',
    explanationVi:
      '颇 (pō, Hán-Việt: “phả” — rất, khá là) là phó từ mức độ mang sắc thái văn nhã, học thuật, giúp bài viết thoát khỏi lối lặp 很 / 非常 đơn điệu. Hai tổ hợp tần suất cao nhất là: 颇有 + Danh từ trừu tượng (颇有建树 = có nhiều thành tựu, 颇有微词 = có nhiều lời phàn nàn kín đáo, 颇有见地 = có kiến giải sâu sắc) và 颇为 + Tính từ/Trạng thái 2 âm tiết (颇为棘手, 颇为罕见, 颇为赞赏).',
    vietnamesePitfall:
      'Người học hay mắc hai lỗi: (1) dùng 颇为 trước tính từ 1 âm tiết khẩu ngữ (sai: “*今天颇为冷” hoặc “*这菜颇为好” → 颇为 đi với tính từ/cụm văn viết từ 2 âm tiết trở lên như 颇为严峻, 颇为妥当); (2) ghép thêm 很 vào cùng 颇 (“*颇为很重要” → thừa từ).',
    examples: [
      {
        zh: '这位青年学者虽然年仅三十，但在计算语言学领域已颇有建树。',
        pinyin: 'Zhè wèi qīngnián xuézhě suīrán niánjǐn sānshí, dàn zài jìsuàn yǔyánxué lǐngyù yǐ pōyǒu jiànshù.',
        vi: 'Vị học giả trẻ này tuy mới ba mươi tuổi nhưng đã có nhiều thành tựu đáng kể trong lĩnh vực ngôn ngữ học tính toán.',
      },
      {
        zh: '这项跨境税务协调案涉及多国法律冲突，处理起来颇为棘手。',
        pinyin: 'Zhè xiàng kuàjìng shuìwù xiétiáo’àn shèjí duōguó fǎlǜ chōngtū, chǔlǐ qǐlái pōwéi jíshǒu.',
        vi: 'Hồ sơ điều phối thuế xuyên biên giới này liên quan đến xung đột pháp luật nhiều nước, xử lý tương đối hóc búa.',
      },
      {
        zh: '评审委员会对该团队提出的低碳建筑设计方案颇为赞赏。',
        pinyin: 'Píngshěn wěiyuánhuì duì gāi tuánduì tíchū de dītàn jiànzhù shèjì fāng’àn pōwéi zànshǎng.',
        vi: 'Hội đồng thẩm định hết sức tán thưởng phương án thiết kế kiến trúc phát thải thấp do nhóm đề xuất.',
      },
    ],
  },
  {
    id: 'g79-13',
    level: '7-9',
    unitId: 13,
    title: 'Động từ chỉ tính cấp bách học thuật 亟待 / 亟须 (Đang rất cần được / Cấp thiết phải…)',
    pattern: '[Vấn đề / Hiện trạng] + 亟待 + [Động từ bị động ngầm: 解决 / 完善 / 突破]  |  [Chủ thể hành động] + 亟须 + [Động từ chủ động]',
    explanationVi:
      'Cả 亟待 (jídài, “cấp thiết chờ được…”) và 亟须 (jíxū, “cấp thiết cần phải…”) đều biểu thị yêu cầu khẩn cấp trong bài báo cáo, bình luận thời sự và kiến nghị chính sách. Phân biệt cú pháp cực tinh tế ở HSK 7–9: 亟待 đi với chủ ngữ là VẤN ĐỀ/ĐỐI TƯỢNG CẦN ĐƯỢC XỬ LÝ (问题亟待解决, 制度亟待完善); còn 亟须 đi với chủ ngữ là CHỦ THỂ THỰC HIỆN HÀNH ĐỘNG (企业亟须转型, 我们亟须建立机制).',
    vietnamesePitfall:
      'Chú ý chữ 亟 đọc là jí (thanh 2 — nghĩa “cấp bách”, KHÔNG đọc qì trong cặp từ này!). Sai lầm cú pháp kinh điển là trộn chủ thể và đối tượng: nói “*我们亟待解决这个问题” là sai vì 亟待 mang nghĩa thụ động “chờ được…”; phải đổi chủ ngữ thành “这个问题亟待解决” hoặc đổi động từ thành “我们亟须解决这个问题”.',
    examples: [
      {
        zh: '在生成式人工智能迅猛普及的当下，版权归属与内容溯源机制亟待完善。',
        pinyin: 'Zài shēngchéngshì réngōng zhìnéng xùnměng pǔjí de dāngxià, bǎnquán guīshǔ yǔ nèiróng sùyuán jīzhì jídài wánshàn.',
        vi: 'Trong bối cảnh trí tuệ nhân tạo tạo sinh phổ cập thần tốc hiện nay, cơ chế xác định bản quyền và truy xuất nguồn gốc nội dung đang rất cần được hoàn thiện.',
      },
      {
        zh: '面对人口老龄化加速的现实，城市公共基础设施亟须进行系统性的适老化改造。',
        pinyin: 'Miànduì rénkǒu lǎolínghuà jiāsù de xiànshí, chéngshì gōnggòng jīchǔ shèshī jíxū jìnxíng xìtǒngxìng de shìlǎohuà gǎizào.',
        vi: 'Trước thực tế già hóa dân số tăng nhanh, hạ tầng công cộng đô thị cấp thiết phải tiến hành cải tạo thân thiện với người cao tuổi một cách hệ thống.',
      },
      {
        zh: '制约新能源汽车冬季续航能力的电池低温瓶颈，仍是业界亟待攻克的核心课题。',
        pinyin: 'Zhìyuē xīn néngyuán qìchē dōngjì xùháng nénglì de diànchí dīwēn píngjǐng, réng shì yèjiè jídài gōngkè de héxīn kètí.',
        vi: 'Nút thắt pin ở nhiệt độ thấp kìm hãm quãng đường di chuyển mùa đông của xe năng lượng mới vẫn là bài toán cốt lõi toàn ngành đang cấp bách cần chinh phục.',
      },
    ],
  },
  {
    id: 'g79-14',
    level: '7-9',
    unitId: 14,
    title: 'Động từ nêu tôn chỉ mục đích 旨在 (Nhằm mục đích / Hướng tới việc…)',
    pattern: '[Chính sách / Dự án / Nghiên cứu / Hội nghị] + 旨在 + [Mục tiêu trọng tâm ở dạng cụm động từ trang trọng]',
    explanationVi:
      '旨在 (zhǐzài, Hán-Việt: “chỉ tại” — tôn chỉ nằm ở…) là động từ văn viết cực kỳ phổ biến trong tóm tắt luận văn (abstract), thông cáo báo chí và văn bản pháp quy để giới thiệu ngắn gọn mục tiêu cốt lõi của một đề án, đạo luật, hội thảo hay công trình nghiên cứu (“nhằm mục đích…”).',
    vietnamesePitfall:
      'Chú ý chủ ngữ của 旨在 thường là VẬT/VIỆC (như 本文, 本次峰会, 该项法案, 这项改革), hiếm khi dùng trực tiếp cho cá nhân đời thường (sai: “*我今天去超市旨在买苹果” → quá nặng nề!). Ngoài ra, không lặp thêm 为了 sau 旨在 (sai: “*旨在为了促进交流” → bỏ 为了: “旨在促进交流”).',
    examples: [
      {
        zh: '本文旨在通过大规模语料库分析，探讨越南学习者在汉语补语习得中的迁移规律。',
        pinyin: 'Běnwén zhǐzài tōngguò dà guīmó yǔliàokù fēnxī, tàntǎo Yuènán xuéxízhě zài Hànyǔ bǔyǔ xídé zhōng de qiānyí guīlǜ.',
        vi: 'Bài viết này nhằm mục đích thông qua phân tích kho ngữ liệu quy mô lớn để khảo sát quy luật chuyển di của người học Việt Nam khi thụ đắc bổ ngữ tiếng Trung.',
      },
      {
        zh: '新出台的《中小企业扶持条例》旨在降低市场准入门槛、激发民间创新活力。',
        pinyin: 'Xīn chūtái de “Zhōng-Xiǎo Qǐyè Fúchí Tiáolì” zhǐzài jiàngdī shìchǎng zhǔnrù ménkǎn, jīfā mínjiān chuàngxīn huólì.',
        vi: '“Điều lệ hỗ trợ doanh nghiệp vừa và nhỏ” mới ban hành nhằm hạ thấp rào cản gia nhập thị trường và khơi dậy sức sống sáng tạo tư nhân.',
      },
      {
        zh: '本次国际青年论坛旨在搭建跨文化对话平台，推动各方在气候与教育议题上的务实合作。',
        pinyin: 'Běncì guójì qīngnián lùntán zhǐzài dājiàn kuàwénhuà duìhuà píngtái, tuīdòng gèfāng zài qìhòu yǔ jiàoyù yìtí shàng de wùshí hézuò.',
        vi: 'Diễn đàn thanh niên quốc tế lần này hướng tới dựng xây cầu nối đối thoại liên văn hóa, thúc đẩy hợp tác thực chất giữa các bên trong các chủ đề khí hậu và giáo dục.',
      },
    ],
  },
  {
    id: 'g79-15',
    level: '7-9',
    unitId: 15,
    title: 'Liên từ dẫn chiếu đồng tình 诚如 (Quả đúng như lời… / Thật như…)',
    pattern: '诚如 + [Tác giả / Chuyên gia / Tục ngữ] + 所言 / 指出 / 所说, [Luận điểm dẫn chứng]',
    explanationVi:
      '诚如 (chéngrú, Hán-Việt: “thành như”) mở đầu câu trích dẫn để bày tỏ sự tán đồng trân trọng với nhận định của một học giả, danh nhân, báo cáo uy tín hoặc câu châm ngôn đi trước (“quả đúng như… đã nói / thật đúng như…”), đặc biệt hay kết hợp cấu trúc văn ngôn 所言, 所说, 所料, 所指出.',
    vietnamesePitfall:
      'Phân biệt sắc thái với 正如: 正如 trung tính dùng rộng rãi hơn, còn 诚如 giàu sắc thái HỌC THUẬT và THỪA NHẬN CHÂN THÀNH (thường dùng khi chuyển mạch lập luận đồng tình trước, rồi có thể tiếp nối mở rộng hoặc thậm chí đối thoại bổ sung ý của riêng mình). Tránh quên trợ từ 所 khi đi với 言/说 (“诚如古人所言”, không nói “*诚如古人言”).',
    examples: [
      {
        zh: '诚如前文所述，单靠行政命令很难从根本上扭转市场资源的错配格局。',
        pinyin: 'Chéngrú qiánwén suǒshù, dānkào xíngzhèng mìnglìng hěn nán cóng gēnběn shàng niǔzhuǎn shìchǎng zīyuán de cuòpèi géjú.',
        vi: 'Quả đúng như phần trên đã trình bày, chỉ dựa vào mệnh lệnh hành chính rất khó xoay chuyển tận gốc tình trạng phân bổ lệch lạc nguồn lực thị trường.',
      },
      {
        zh: '诚如鲁迅先生所言，世上本没有路，走的人多了，也便成了路。',
        pinyin: 'Chéngrú Lǔ Xùn xiānsheng suǒyán, shìshàng běn méiyǒu lù, zǒu de rén duō le, yě biàn chéng le lù.',
        vi: 'Quả đúng như tiên sinh Lỗ Tấn từng nói, trên đời vốn làm gì có đường, người ta đi mãi thì thành đường thôi.',
      },
      {
        zh: '诚如多位经济学家所预料的那样，利率政策微调后，资本流向迅速出现了分化。',
        pinyin: 'Chéngrú duō wèi jīngjìxuéjiā suǒ yùliào de nàyàng, lìlǜ zhèngcè wēitiáo hòu, zīběn liúxiàng xùnsù chūxiàn le fēnhuà.',
        vi: 'Thật đúng như dự đoán của nhiều nhà kinh tế học, sau khi chính sách lãi suất được điều chỉnh nhẹ, dòng vốn lập tức xuất hiện sự phân hóa.',
      },
    ],
  },
  {
    id: 'g79-16',
    level: '7-9',
    unitId: 16,
    title: 'Thành ngữ bao quát tuyệt đối 概莫能外 (Không một ai / điều gì ngoại lệ)',
    pattern: '[Quy luật / Tác động chung], [Liệt kê các đối tượng] + 概莫能外  |  凡…, 概莫能外',
    explanationVi:
      '概莫能外 (gài-mò-néng-wài, Hán-Việt: “khái mạc năng ngoại” — thảy đều không thể nằm ngoài) là thành ngữ văn viết mạnh mẽ dùng ở cuối câu hoặc mệnh đề sau khi nêu một quy luật chung hay liệt kê nhiều tầng lớp/lĩnh vực, khẳng định KHÔNG CÓ BẤT KỲ NGOẠI LỆ NÀO thoát khỏi quy luật hay tác động đó.',
    vietnamesePitfall:
      'Nhớ rằng 概莫能外 bản thân ĐÃ chứa nghĩa “tất cả đều không ngoại lệ”, nên KHÔNG đi kèm 都 hay 无一 ở ngay trước nó để tránh thừa nghĩa nặng nề (sai: “*大家全都概莫能外” → chỉ cần “从巨头到初创公司，概莫能外”). Nó chủ yếu làm VỊ NGỮ độc lập, không làm định ngữ trước danh từ.',
    examples: [
      {
        zh: '法律面前人人平等，无论职位高低、资历深浅，触碰红线者概莫能外。',
        pinyin: 'Fǎlǜ miànqián rénrén píngděng, wúlùn zhíwèi gāodī, zīlì shēnqiǎn, chùpèng hóngxiànzhě gàimò-néngwài.',
        vi: 'Trước pháp luật mọi người đều bình đẳng, bất kể chức vụ cao thấp hay thâm niên dày mỏng, hễ chạm vào lằn ranh đỏ đều không một ai ngoại lệ.',
      },
      {
        zh: '全球供应链重组带来的连锁冲击波及各行各业，传统制造业与高科技企业概莫能外。',
        pinyin: 'Quánqiú gōngyìngliàn chóngzǔ dàilái de liánsuǒ chōngjī bōjí gèháng-gèyè, chuántǒng zhìzàoyè yǔ gāokējì qǐyè gàimò-néngwài.',
        vi: 'Làn sóng tác động dây chuyền từ tái cấu trúc chuỗi cung ứng toàn cầu lan tới mọi ngành nghề, từ sản xuất truyền thống tới doanh nghiệp công nghệ cao không một lĩnh vực nào đứng ngoài cuộc.',
      },
      {
        zh: '任何生命体系都要遵循新陈代谢的自然规律，小到细胞，大到文明演进，概莫能外。',
        pinyin: 'Rènhé shēngmìng tǐxì dōu yào zūnxún xīnchén-dàixiè de zìrán guīlǜ, xiǎo dào xìbāo, dà dào wénmíng yǎnjìn, gàimò-néngwài.',
        vi: 'Mọi hệ thống sự sống đều phải tuân theo quy luật tự nhiên của sự trao đổi chất và đổi mới, nhỏ từ tế bào đến lớn như tiến trình văn minh, không gì nằm ngoài quy luật ấy.',
      },
    ],
  },
  {
    id: 'g79-17',
    level: '7-9',
    unitId: 17,
    title: 'Phó từ dự báo tất yếu 势必 (Tất yếu sẽ / Chắc chắn sẽ dẫn tới…)',
    pattern: '[Xu hướng / Hành động mạnh], (Chủ ngữ) + 势必 + (会 / 导致 / 引发 / 带来) + [Hệ quả tất yếu]',
    explanationVi:
      '势必 (shìbì, Hán-Việt: “thế tất” — theo thế phát triển thì tất nhiên phải vậy) là phó từ văn viết dự báo một hệ quả KHÓ TRÁNH KHỎI nảy sinh từ xu thế khách quan hiện tại (“tất yếu sẽ / ắt sẽ”). Có thể dẫn ra hệ quả tích cực lẫn tiêu cực (nhưng đặc biệt hay dùng trong phân tích tác động kinh tế, xã hội, chính sách).',
    vietnamesePitfall:
      'Đừng dùng 势必 cho sự việc ĐÃ xảy ra trong quá khứ (sai: “*他昨天势必迟到了” — đoán quá khứ dùng 肯定/必然) hoặc cho lời hứa chủ quan của cá nhân (“*明天我势必准时到” → phải dùng 一定/务必). 势必 chỉ dùng để SUY ĐOÁN HỆ QUẢ KHÁCH QUAN trong tương lai theo logic nhân–quả.',
    examples: [
      {
        zh: '如果一味压低研发投入而只追逐短期利润，企业的核心竞争力势必逐步衰退。',
        pinyin: 'Rúguǒ yíwèi yādī yánfā tóurù ér zhǐ zhuīzhú duǎnqī lìrùn, qǐyè de héxīn jìngzhēnglì shìbì zhúbù shuāituì.',
        vi: 'Nếu cứ một mực cắt giảm đầu tư nghiên cứu mà chỉ chạy theo lợi nhuận ngắn hạn, năng lực cạnh tranh cốt lõi của doanh nghiệp tất yếu sẽ dần suy thoái.',
      },
      {
        zh: '跨境高铁全线贯通后，沿线城市的商贸往来与文旅融合势必迎来新一轮爆发期。',
        pinyin: 'Kuàjìng gāotiě quánxiàn guàntōng hòu, yánxiàn chéngshì de shāngmào wǎnglái yǔ wénlǚ rónghé shìbì yínglái xīn yì lún bàofāqī.',
        vi: 'Sau khi tuyến đường sắt cao tốc xuyên biên giới thông suốt toàn tuyến, giao thương và du lịch văn hóa dọc các đô thị ven tuyến chắc chắn sẽ đón đợt bùng nổ mới.',
      },
      {
        zh: '在缺乏有效监管的前提下仓促放开市场，势必引发恶性价格战与服务滑坡。',
        pinyin: 'Zài quēfá yǒuxiào jiānguǎn de qiántí xià cāngcù fàngkāi shìchǎng, shìbì yǐnfā èxìng jiàgézhàn yǔ fúwù huápō.',
        vi: 'Vội vàng mở cửa thị trường trong điều kiện thiếu cơ chế giám sát hữu hiệu tất yếu sẽ châm ngòi cho cuộc chiến phá giá tiêu cực và sự tụt dốc chất lượng dịch vụ.',
      },
    ],
  },
  {
    id: 'g79-18',
    level: '7-9',
    unitId: 18,
    title: 'Phủ định kép tinh tế văn viết 难免不 / 无不 (Khó tránh khỏi việc… / Không ai là không…)',
    pattern: 'Chủ ngữ + 难免不 + [V/A tiêu cực]  |  [Tập hợp] + 无不 + [Động từ / Cụm đánh giá] (Khẳng định tuyệt đối)',
    explanationVi:
      'Ở cấp độ HSK 7–9, cần phân biệt sắc nét hai cấu trúc phủ định kép văn viết dễ gây rối logic: (1) 无不 (wúbù = 没有一个不, “không một ai/điều gì là không…”) là phủ định kép TẠO NGHĨA KHẲNG ĐỊNH TUYỆT ĐỐI (无不赞叹 = tất cả đều trầm trồ khen ngợi); (2) 难免不 (nánmiǎn bù) là ngoại lệ đặc biệt trong tiếng Trung hiện đại — chữ 不 ở đây là “phủ định dư thừa nhấn mạnh ngữ khí” (羡余否定), nên 难免不 + V có CÙNG NGHĨA với 难免 + V (“khó tránh khỏi xảy ra V”, KHÔNG phải đảo ngược thành tránh được!).',
    vietnamesePitfall:
      'Cực kỳ dễ hiểu ngược 180 độ khi đọc báo/thi HSK 7–9! Câu “长此以往，难免不生出怨言” nghĩa là “lâu dần khó tránh khỏi nảy sinh lời oán thán” (= 难免生出怨言), CHỨ KHÔNG PHẢI “khó tránh việc không oán thán”! Tương tự cần nhận diện các cụm phủ định dư thừa quen thuộc như 好不热闹 (= rất náo nhiệt), 差点儿没赶上 (= suýt lỡ, thực tế kịp).',
    examples: [
      {
        zh: '聆听了这位老音乐家的告别演出，全场观众无不为之动容、起立鼓掌。',
        pinyin: 'Língtīng le zhè wèi lǎo yīnyuèjiā de gàobié yǎnchū, quánchǎng guānzhòng wúbù wèizhī dòngróng, qǐlì gǔzhǎng.',
        vi: 'Lắng nghe buổi diễn giã từ sân khấu của vị nhạc sĩ lão thành, toàn bộ khán giả trong khán phòng không một ai là không xúc động, tất cả cùng đứng dậy vỗ tay.',
      },
      {
        zh: '两地风俗习惯迥异，初来乍到时在细节上难免不闹出些许笑话。',
        pinyin: 'Liǎngdì fēngsú xíguàn jiǒngyì, chūlái-zhàdào shí zài xìjié shàng nánmiǎn bù nàochū xiēxǔ xiàohua.',
        pinyin: 'Liǎngdì fēngsú xíguàn jiǒngyì, chūlái-zhàdào shí zài xìjié shàng nánmiǎn bú nàochū xiēxǔ xiàohua.',
        vi: 'Phong tục tập quán hai nơi khác biệt một trời một vực, lúc mới chân ướt chân ráo đến khó tránh khỏi gây ra vài chuyện dở khóc dở cười ở tiểu tiết.',
      },
      {
        zh: '回顾百年科技史，每一项颠覆性发明的诞生无不伴随着质疑与阵痛。',
        pinyin: 'Huígù bǎinián kējìshǐ, měi yí xiàng diānfùxìng fāmíng de dànshēng wúbù bànsuízhe zhìyí yǔ zhèntòng.',
        vi: 'Nhìn lại lịch sử khoa học công nghệ trăm năm qua, sự ra đời của mọi phát minh mang tính đột phá không một lần nào là không đi kèm hoài nghi và thử thách đau đớn.',
      },
    ],
  },
  {
    id: 'g79-19',
    level: '7-9',
    unitId: 19,
    title: 'Cấu trúc tạm gác luận điểm 姑且不论 (Tạm chưa bàn đến…)',
    pattern: '[Khía cạnh phụ / Chưa ngã ngũ] + 姑且不论，(单就 / 仅从…) + [Trọng tâm lập luận chính]…',
    explanationVi:
      '姑且不论 (gūqiě búlùn, đồng nghĩa 暂且不说 nhưng sắc thái học thuật cao hơn) dùng để chủ động gác một khía cạnh gây tranh cãi hoặc thứ yếu sang một bên nhằm tập trung hỏa lực vào luận điểm cốt lõi, thuyết phục nhất ở vế sau. Thường đứng ngay sau cụm danh từ/mệnh đề cần gác lại, hoặc mở đầu câu trước mệnh đề đó.',
    vietnamesePitfall:
      'Đừng dùng 姑且不论 xong rồi vế sau lại quên chuyển trọng tâm hoặc lan man quay lại bàn chính thứ vừa gác! Vế sau 姑且不论 nên dùng các từ khóa khóa tiêu điểm như 仅就…而言, 单看…, 光是…就已经… để tạo lực tương phản lập luận cực mạnh.',
    examples: [
      {
        zh: '这部影片的票房成败姑且不论，仅就其在东方美学视觉上的大胆探索而言，就已极具价值。',
        pinyin: 'Zhè bù yǐngpiàn de piàofáng chéngbài gūqiě búlùn, jǐn jiù qí zài Dōngfāng měixué shìjué shàng de dàdǎn tànsuǒ éryán, jiù yǐ jíjù jiàzhí.',
        vi: 'Tạm chưa bàn đến thắng thua phòng vé của bộ phim này, chỉ riêng sự tìm tòi táo bạo của nó về thị giác mỹ học phương Đông thôi đã vô cùng đáng giá.',
      },
      {
        zh: '姑且不论该提案在财政预算上是否可行，光是冗长的跨部门审批流程就足以让它寸步难行。',
        pinyin: 'Gūqiě búlùn gāi tí’àn zài cáizhèng yùsuàn shàng shìfǒu kěxíng, guāngshì rǒngcháng de kuàbùmén shěnpī liúchéng jiù zúyǐ ràng tā cùnbù-nánxíng.',
        vi: 'Tạm gác chuyện đề xuất đó có khả thi về ngân sách hay không, chỉ riêng quy trình phê duyệt liên bộ rườm rà cũng đủ khiến nó tắc nghẽn không nhúc nhích nổi.',
      },
      {
        zh: '外界对他的个人风格褒贬不一，这些争议姑且不论，他在危机时刻展现出的决断力确有过人之处。',
        pinyin: 'Wàijiè duì tā de gèrén fēnggé bāobiǎn-bùyī, zhèxiē zhēngyì gūqiě búlùn, tā zài wēijī shíkè zhǎnxiàn chū de juéduànlì què yǒu guòrén zhī chù.',
        vi: 'Dư luận khen chê trái chiều về phong cách cá nhân của ông ấy, tạm chưa bàn tới những tranh cãi đó, sự quyết đoán ông thể hiện vào thời khắc khủng hoảng quả thực hơn người.',
      },
    ],
  },
  {
    id: 'g79-20',
    level: '7-9',
    unitId: 20,
    title: 'Thành ngữ đúc kết nghị luận 归根到底 vs 一言以蔽之 (Suy đến cùng vs Tóm gọn trong một câu)',
    pattern: '归根到底，[Nguyên nhân / Bản chất cốt lõi]  |  一言以蔽之，[Tóm lược ngắn gọn súc tích bằng một cụm/câu]',
    explanationVi:
      'Hai thành ngữ chốt luận đỉnh cao của HSK 7–9 mang hai chức năng đúc kết khác nhau rõ rệt: 归根到底 (guīgēn-dàodǐ, đồng nghĩa 归根结底) đào sâu xuống NGUYÊN NHÂN/BẢN CHẤT CUỐI CÙNG chi phối sự việc; còn 一言以蔽之 (yìyán-yǐbìzhī, xuất xứ 《论语》 — “dùng một lời để bao quát hết”) chuyên dùng để CÔ ĐỌNG toàn bộ bài phân tích dài dòng thành MỘT CỤM TỪ hoặc MỘT CÂU CHÂM NGÔN duy nhất.',
    vietnamesePitfall:
      'Đừng dùng 一言以蔽之 rồi sau đó lại viết tiếp một đoạn giải thích lê thê 3–4 câu (tự mâu thuẫn với nghĩa “tóm gọn bằng một câu”!). Sau 一言以蔽之 phải là một cụm từ hoặc mệnh đề cực kỳ ngắn gọn, sắc bén, giàu sức khái quát (ví dụ “一言以蔽之，就是‘求真务实’四个字”).',
    examples: [
      {
        zh: '无论是商业模式创新还是组织架构调整，归根到底都要服务于用户体验的持续改善。',
        pinyin: 'Wúlùn shì shāngyè móshì chuàngxīn háishi zǔzhī jiàgòu tiáozhěng, guīgēn-dàodǐ dōu yào fúwùyú yònghù tǐyàn de chíxù gǎishàn.',
        vi: 'Bất kể là đổi mới mô hình kinh doanh hay tái cơ cấu tổ chức, suy đến tận cùng đều phải phục vụ cho việc cải thiện bền vững trải nghiệm người dùng.',
      },
      {
        zh: '整份长达百页的年度战略报告，一言以蔽之，就是“稳健扩张、技术驱动”。',
        pinyin: 'Zhěng fèn chángdá bǎi yè de niándù zhànlüè bàogào, yìyán-yǐbìzhī, jiùshì “wěnjiàn kuòzhāng, jìshù qūdòng”.',
        vi: 'Cả bản báo cáo chiến lược thường niên dài cả trăm trang, tóm gọn trong một câu chính là “mở rộng vững chắc, công nghệ dẫn dắt”.',
      },
      {
        zh: '这场关于教育本质的漫长讨论，归根到底是在追问我们要培养怎样的人；一言以蔽之，立德树人而已。',
        pinyin: 'Zhè chǎng guānyú jiàoyù běnzhì de màncháng tǎolùn, guīgēn-dàodǐ shì zài zhuīwèn wǒmen yào péiyǎng zěnyàng de rén; yìyán-yǐbìzhī, lìdé-shùrén éryǐ.',
        vi: 'Cuộc thảo luận dài hơi về bản chất giáo dục này suy cho cùng là đặt câu hỏi ta muốn đào tạo con người thế nào; nói gọn trong một câu, chỉ là lập đức trồng người mà thôi.',
      },
    ],
  },
];
