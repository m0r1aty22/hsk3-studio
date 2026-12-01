import type { GrammarPoint } from '../types/curriculum';

export const GRAMMAR_POINTS: GrammarPoint[] = [
  // =========================================================================
  // UNIT 1: Gia đình, Con người & Quan hệ (家庭与人际关系)
  // =========================================================================
  {
    id: 'g-01-1',
    unitId: 1,
    title: 'Cấu trúc nhấn mạnh 是…的 (Thời gian, địa điểm, cách thức)',
    pattern: 'Chủ ngữ + 是 + [Thời gian / Địa điểm / Cách thức / Đối tượng] + Động từ (+ Tân ngữ) + 的',
    explanationVi:
      'Dùng khi sự việc đã xảy ra và cả hai người đều biết, nhưng muốn nhấn mạnh chi tiết về thời gian, nơi chốn, phương thức hoặc người thực hiện. Phủ định thêm 不 trước 是 (不是…的). Khi tân ngữ là danh từ chỉ người hoặc sự vật cụ thể, 的 thường đặt giữa động từ và tân ngữ (hoặc cuối câu).',
    vietnamesePitfall:
      'Người Việt hay dịch sát “là… của” hoặc quên chữ 的 ở cuối câu (nói nhầm “我是2000年出生” thiếu 的). Ngoài ra, không dùng 是…的 cho sự việc chưa xảy ra trong tương lai.',
    examples: [
      {
        zh: '我是在河内出生的，后来搬到了南方。',
        pinyin: 'Wǒ shì zài Hénèi chūshēng de, hòulái bāndào le nánfāng.',
        vi: 'Tôi sinh ra ở Hà Nội, sau đó chuyển vào miền Nam.',
      },
      {
        zh: '阿姨和叔叔是去年结婚的，现在夫妻关系非常好。',
        pinyin: 'Āyí hé shūshu shì qùnián jiéhūn de, xiànzài fūqī guānxi fēicháng hǎo.',
        vi: 'Cô và chú kết hôn vào năm ngoái, hiện giờ quan hệ vợ chồng rất tốt.',
      },
      {
        zh: '你爱人不是在这里认识你的吗？',
        pinyin: 'Nǐ àiren bú shì zài zhèlǐ rènshi nǐ de ma?',
        vi: 'Không phải chồng/vợ bạn quen bạn ở đây sao?',
      },
    ],
  },
  {
    id: 'g-01-2',
    unitId: 1,
    title: 'Động từ ly hợp (离合词): 结婚, 做客, 洗澡, 请假, 请客',
    pattern: 'Động tố + [了 / 过 / 着 / Số lượng / Định ngữ] + Tân tố (VD: 结了婚、结过一次婚、洗个澡)',
    explanationVi:
      'Động từ ly hợp có cấu tạo Động từ + Tân ngữ (ví dụ: 结婚 = kết + hôn, 做客 = làm + khách, 请假 = xin + nghỉ, 请客 = mời + khách, 洗澡 = tắm + gội). Bản thân chúng đã mang tân ngữ nên KHÔNG thể mang thêm tân ngữ trực tiếp phía sau, mà có thể tách đôi để chèn 了, 过, số lượng hoặc thời lượng vào giữa.',
    vietnamesePitfall:
      'Lỗi kinh điển của người Việt là nói “*我结婚他” (Tôi kết hôn với anh ấy) hay “*我请假三天” (Sai vì quên tách hoặc đặt sai vị trí). Phải nói “我跟他结婚” và “我请了三天假”.',
    examples: [
      {
        zh: '她姐姐去年结了婚，现在有一个可爱的孩子。',
        pinyin: 'Tā jiějie qùnián jié le hūn, xiànzài yǒu yí gè kě’ài de háizi.',
        vi: 'Chị gái cô ấy đã kết hôn năm ngoái, giờ có một đứa con rất đáng yêu.',
      },
      {
        zh: '周末咱们去邻居叔叔家做一次客吧。',
        pinyin: 'Zhōumò zánmen qù línjū shūshu jiā zuò yí cì kè ba.',
        vi: 'Cuối tuần chúng mình sang nhà chú hàng xóm chơi một chuyến nhé.',
      },
      {
        zh: '今天我请客，大家千万别客气！',
        pinyin: 'Jīntiān wǒ qǐngkè, dàjiā qiānwàn bié kèqi!',
        vi: 'Hôm nay tôi mời, mọi người đừng khách sáo nhé!',
      },
    ],
  },
  {
    id: 'g-01-3',
    unitId: 1,
    title: 'Đại từ 咱们 vs 我们 & Giới từ 对 (Quan tâm, đối xử với ai)',
    pattern: '咱们 (gồm cả người nghe)  |  Chủ ngữ + 对 + Đối tượng + 关心 / 照顾 / 很好',
    explanationVi:
      '咱们 (chúng mình / ta) luôn bao gồm cả người nói lẫn người nghe, tạo cảm giác gần gũi; còn 我们 (chúng tôi / chúng ta) dùng được trong cả hai trường hợp. Khi biểu thị thái độ hoặc tình cảm hướng tới ai, dùng giới từ 对 đặt trước đối tượng rồi mới đến động từ/tính từ (như 对老人很关心).',
    vietnamesePitfall:
      'Khi nói với người lạ hoặc trình bày về nhóm mình không bao gồm người nghe, không được dùng 咱们 (ví dụ khi giới thiệu với khách: phải nói “我们家有四口人”, không dùng 咱们家). Ngoài ra, hay đặt nhầm vị trí thành “*他关心对别人”.',
    examples: [
      {
        zh: '咱们都是好姐妹，有什么事别不好意思说。',
        pinyin: 'Zánmen dōu shì hǎo jiěmèi, yǒu shénme shì bié bù hǎoyìsi shuō.',
        vi: 'Chị em mình đều thân thiết cả, có chuyện gì đừng ngại nói nhé.',
      },
      {
        zh: '阿姨平时非常关心邻居家的老人，常去照顾他们。',
        pinyin: 'Āyí píngshí fēicháng guānxīn línjū jiā de lǎorén, cháng qù zhàogù tāmen.',
        vi: 'Cô ấy ngày thường rất quan tâm người lớn tuổi nhà hàng xóm, hay sang chăm sóc họ.',
      },
      {
        zh: '大人对孩子太关心，有时候孩子反而觉得有压力。',
        pinyin: 'Dàren duì háizi tài guānxīn, yǒu shíhou háizi fǎn’ér juéde yǒu yālì.',
        vi: 'Người lớn quan tâm con cái quá mức, đôi khi trẻ con ngược lại thấy áp lực.',
      },
    ],
  },

  // =========================================================================
  // UNIT 2: Ngoại hình, Tính cách & Cảm xúc (外貌、性格与情绪)
  // =========================================================================
  {
    id: 'g-02-1',
    unitId: 2,
    title: 'Câu so sánh 比 mở rộng (Mức độ & Chênh lệch cụ thể)',
    pattern: 'A + 比 + B + Tính từ + 一点儿 / 一些 / 多了 / 得多 / Số lượng cụ thể',
    explanationVi:
      'Để nói rõ A hơn B bao nhiêu, đặt thành phần chỉ mức độ hoặc số lượng NGAY SAU tính từ: 一点儿 / 一些 (hơn một chút), 多了 / 得多 (hơn rất nhiều), hoặc con số cụ thể (高五厘米, 瘦了三公斤). Phủ định dùng 没有 hoặc 不比.',
    vietnamesePitfall:
      'Tuyệt đối KHÔNG dùng 很, 非常, 真 trước tính từ trong câu chữ 比 (sai: “*他比我很高” hoặc “*比以前很瘦”). Phải dùng “高多了” hoặc thêm 更 (“他比我更高”).',
    examples: [
      {
        zh: '几个月不见，你比以前瘦多了，也看起来更年轻了。',
        pinyin: 'Jǐ gè yuè bú jiàn, nǐ bǐ yǐqián shòu duō le, yě kànqǐlái gèng niánqīng le.',
        vi: 'Mấy tháng không gặp, bạn gầy hơn trước nhiều rồi, trông cũng trẻ hơn nữa.',
      },
      {
        zh: '这个男生比那个男生矮一点儿，但是特别聪明。',
        pinyin: 'Zhège nánshēng bǐ nàge nánshēng ǎi yìdiǎnr, dànshì tèbié cōngmíng.',
        vi: 'Bạn nam này thấp hơn bạn nam kia một chút, nhưng cực kỳ thông minh.',
      },
      {
        zh: '妹妹比哥哥小三岁，性格却比哥哥安静得多。',
        pinyin: 'Mèimei bǐ gēge xiǎo sān suì, xìnggé què bǐ gēge ānjìng de duō.',
        vi: 'Em gái nhỏ hơn anh trai ba tuổi, nhưng tính cách lại trầm tĩnh hơn anh trai nhiều.',
      },
    ],
  },
  {
    id: 'g-02-2',
    unitId: 2,
    title: 'Lặp lại tính từ (AA的 / AABB) miêu tả sinh động',
    pattern: '1 âm tiết: AA的 (胖胖的、高高的)  |  2 âm tiết: AABB (安安静静、认认真真、开开心心)',
    explanationVi:
      'Lặp lại tính từ giúp tăng sắc thái miêu tả sinh động, dễ thương hoặc nhấn mạnh mức độ cao. Tính từ 1 âm tiết lặp thành AA + 的 (làm định ngữ/vị ngữ); tính từ 2 âm tiết (kiểu đẳng lập) lặp thành AABB, thường thêm 地 khi làm trạng ngữ trước động từ.',
    vietnamesePitfall:
      'Không được thêm phó từ chỉ mức độ như 很, 非常 trước tính từ đã lặp (sai: “*很胖胖的”, “*非常开开心心”). Đồng thời, không phải tính từ nào cũng lặp AABB được (ví dụ 可爱, 聪明 không lặp kiểu AABB).',
    examples: [
      {
        zh: '小狗胖胖的、圆圆的，大家都非常喜爱它。',
        pinyin: 'Xiǎogǒu pàngpàng de, yuányuán de, dàjiā dōu fēicháng xǐ’ài tā.',
        vi: 'Chú cún con mũm mĩm, tròn trịa, ai nấy đều vô cùng yêu quý nó.',
      },
      {
        zh: '同学们都在教室里安安静静地看书，认认真真地写作业。',
        pinyin: 'Tóngxuémen dōu zài jiàoshì lǐ ān’ān-jìngjìng de kànshū, rènrèn-zhēnzhēn de xiě zuòyè.',
        vi: 'Các bạn học đều đang đọc sách thật yên tĩnh và làm bài tập thật chăm chỉ trong lớp.',
      },
      {
        zh: '希望你每天都开开心心的，别总是那么着急。',
        pinyin: 'Xīwàng nǐ měitiān dōu kāikāi-xīnxīn de, bié zǒngshì nàme zháojí.',
        vi: 'Mong bạn ngày nào cũng vui vẻ thoải mái, đừng lúc nào cũng lo lắng sốt ruột như vậy.',
      },
    ],
  },
  {
    id: 'g-02-3',
    unitId: 2,
    title: 'Diễn đạt cảm xúc: 对…满意/放心 & 感到 + Cảm xúc',
    pattern: 'A + 对 + B + (很/非常/不太) + 满意 / 放心 / 热情  |  Chủ ngữ + 感到 + Tính từ cảm xúc',
    explanationVi:
      'Các tính từ/động từ tâm lý như 满意 (hài lòng), 放心 (yên tâm), 热情 (nhiệt tình) không mang tân ngữ trực tiếp, mà dùng giới từ 对 để dẫn đối tượng. Động từ 感到 (cảm thấy) thường mang sắc thái trang trọng, sâu sắc hơn 觉得 khi đi với danh từ/tính từ cảm xúc (满意, 难过, 害怕, 开心).',
    vietnamesePitfall:
      'Người Việt hay dịch trực tiếp “tôi hài lòng kết quả này” thành “*我满意这个结果” hoặc “*他热情我”. Phải thêm 对 phía trước đối tượng: “我对这个结果很满意”, “他对我很热情”.',
    examples: [
      {
        zh: '经理对小王认真的工作态度非常满意。',
        pinyin: 'Jīnglǐ duì Xiǎo Wáng rènzhēn de gōngzuò tàidù fēicháng mǎnyì.',
        vi: 'Giám đốc vô cùng hài lòng với thái độ làm việc nghiêm túc của Tiểu Vương.',
      },
      {
        zh: '看到女儿哭得那么难过，妈妈心里感到很担心。',
        pinyin: 'Kàndào nǚ’ér kū de nàme nánguò, māma xīnlǐ gǎndào hěn dānxīn.',
        vi: 'Thấy con gái khóc buồn bã như vậy, trong lòng mẹ cảm thấy rất lo lắng.',
      },
      {
        zh: '你别生气，也别害怕，这件事交给我，你尽管放心吧。',
        pinyin: 'Nǐ bié shēngqì, yě bié hàipà, zhè jiàn shì jiāo gěi wǒ, nǐ jǐnguǎn fàngxīn ba.',
        vi: 'Bạn đừng giận, cũng đừng sợ, chuyện này cứ giao cho tôi, bạn cứ yên tâm đi.',
      },
    ],
  },

  // =========================================================================
  // UNIT 3: Nhà cửa, Đồ dùng & Sinh hoạt (居家与日常生活)
  // =========================================================================
  {
    id: 'g-03-1',
    unitId: 3,
    title: 'Bổ ngữ kết quả (结果补语: V + 干净 / 好 / 完 / 坏)',
    pattern: 'Chủ ngữ + Động từ + Kết quả (干净/好/完/错/懂/坏) + (了) + Tân ngữ',
    explanationVi:
      'Bổ ngữ kết quả đứng sát ngay sau động từ để nói rõ hành động đã đạt tới kết quả gì: 打扫干净 (dọn sạch sẽ), 洗好 (giặt xong ổn thỏa), 刷完 (chải/cọ xong). Phủ định của hành động chưa đạt kết quả dùng 没(有), KHÔNG dùng 不 (trừ câu điều kiện).',
    vietnamesePitfall:
      'Người Việt hay chen tân ngữ vào giữa động từ và kết quả giống tiếng Việt (sai: “*打扫屋子干净” — dọn phòng sạch sẽ). Tiếng Trung bắt buộc động từ dính chặt bổ ngữ: “把屋子打扫干净” hoặc “打扫干净屋子”.',
    examples: [
      {
        zh: '妈妈已经把屋子打扫干净了，沙发上一点儿灰也没有。',
        pinyin: 'Māma yǐjīng bǎ wūzi dǎsǎo gānjìng le, shāfā shàng yìdiǎnr huī yě méiyǒu.',
        vi: 'Mẹ đã dọn phòng sạch sẽ rồi, trên ghế sofa không còn chút bụi nào.',
      },
      {
        zh: '这些脏盘子和碗我还没洗完，等会儿再放进冰箱吧。',
        pinyin: 'Zhèxiē zāng pánzi hé wǎn wǒ hái méi xǐwán, děng huìr zài fàngjìn bīngxiāng ba.',
        vi: 'Mấy cái đĩa và bát bẩn này tôi vẫn chưa rửa xong, lát nữa rồi hãy cất vào tủ lạnh nhé.',
      },
      {
        zh: '衣服用洗衣机洗好了，记得拿出去晾干。',
        pinyin: 'Yīfu yòng xǐyījī xǐhǎo le, jìde ná chūqù liànggān.',
        vi: 'Quần áo đã giặt xong bằng máy giặt rồi, nhớ mang ra phơi khô nhé.',
      },
    ],
  },
  {
    id: 'g-03-2',
    unitId: 3,
    title: 'Câu tồn hiện với 着 (Miêu tả vật/người đang có ở đâu)',
    pattern: 'Từ chỉ nơi chốn + Động từ + 着 + Số lượng (không xác định) + Danh từ',
    explanationVi:
      'Dùng để miêu tả tại một vị trí nào đó đang tồn tại, đặt, treo hoặc ngồi vật/người gì đó. Phía trước từ chỉ nơi chốn KHÔNG dùng 在, và danh từ phía sau thường là đối tượng chưa xác định (có số lượng như 一个, 几把, 很多).',
    vietnamesePitfall:
      'Lỗi phổ biến nhất là thêm 在 ở đầu câu (sai: “*在桌子上放着两个碗”). Trong câu tồn hiện, bỏ 在 đi, nói thẳng: “桌子上放着两个碗”.',
    examples: [
      {
        zh: '桌子上放着几个干净的盘子、勺子和一瓶水。',
        pinyin: 'Zhuōzi shàng fàngzhe jǐ gè gānjìng de pánzi, sháozi hé yì píng shuǐ.',
        vi: 'Trên bàn đang đặt mấy cái đĩa sạch, thìa và một chai nước.',
      },
      {
        zh: '卫生间里挂着两条毛巾，洗手台旁边摆着新牙刷。',
        pinyin: 'Wèishēngjiān lǐ guàzhe liǎng tiáo máojīn, xǐshǒutái pángbiān bǎizhe xīn yáshuā.',
        vi: 'Trong nhà vệ sinh treo hai chiếc khăn mặt, cạnh bồn rửa mặt bày bàn chải đánh răng mới.',
      },
      {
        zh: '小区门口停着一辆大车，可能是五层的新邻居在搬家。',
        pinyin: 'Xiǎoqū ménkǒu tíngzhe yí liàng dàchē, kěnéng shì wǔ céng de xīn línjū zài bānjiā.',
        vi: 'Cổng khu chung cư đang đỗ một chiếc xe tải lớn, có lẽ hàng xóm mới tầng năm đang chuyển nhà.',
      },
    ],
  },
  {
    id: 'g-03-3',
    unitId: 3,
    title: 'Bổ ngữ xu hướng đơn (趋向补语: 来 / 去 và 进/出/上/下/回 + 来/去)',
    pattern: 'Động từ + 来 (hướng về người nói) / 去 (rời xa người nói)  |  V + Tân ngữ nơi chốn + 来 / 去',
    explanationVi:
      '来 biểu thị hành động hướng lại gần người nói (拿来, 搬来, 上来), còn 去 biểu thị hướng ra xa người nói (拿去, 搬去, 下去). LƯU Ý QUAN TRỌNG: Nếu có tân ngữ chỉ NƠI CHỐN (như 屋子, 楼梯, 房子), bắt buộc đặt nơi chốn TRƯỚC 来/去 (VD: 搬进新房子去).',
    vietnamesePitfall:
      'Người Việt hay nói “*进来屋子” hoặc “*上去五层” theo thứ tự tiếng Việt. Phải đảo nơi chốn vào trước 来/去: “进屋子来”, “上五层去”. Nếu tân ngữ là đồ vật (椅子, 伞), có thể đặt trước hoặc sau 来/去 (搬来一把椅子 / 搬一把椅子来).',
    examples: [
      {
        zh: '电梯坏了，咱们只好走楼梯上六层去了。',
        pinyin: 'Diàntī huài le, zánmen zhǐhǎo zǒu lóutī shàng liù céng qù le.',
        vi: 'Thang máy hỏng rồi, chúng mình đành đi cầu thang bộ lên tầng sáu thôi.',
      },
      {
        zh: '外面快下雨了，你出门的时候记得带一把伞去。',
        pinyin: 'Wàimiàn kuài xiàyǔ le, nǐ chūmén de shíhou jìde dài yì bǎ sǎn qù.',
        vi: 'Bên ngoài sắp mưa rồi, lúc ra khỏi nhà bạn nhớ mang theo một chiếc ô đi nhé.',
      },
      {
        zh: '快帮我把这台新空调搬进屋子来吧。',
        pinyin: 'Kuài bāng wǒ bǎ zhè tái xīn kōngtiáo bānjìn wūzi lái ba.',
        vi: 'Mau giúp tôi khiêng chiếc điều hòa mới này vào trong phòng với.',
      },
    ],
  },

  // =========================================================================
  // UNIT 4: Ẩm thực, Hương vị & Bữa ăn (美食、味道与饮食)
  // =========================================================================
  {
    id: 'g-04-1',
    unitId: 4,
    title: 'Phân biệt 还是 (Hỏi lựa chọn) vs 或者 (Trần thuật lựa chọn)',
    pattern: 'Câu hỏi: A + 还是 + B？  |  Câu trần thuật: A + 或者 + B (+ 都行 / 都可以)',
    explanationVi:
      'Cả hai đều dịch là “hay là / hoặc là”, nhưng 还是 dùng trong câu HỎI lựa chọn (và câu có chứa nghi vấn gián tiếp như “我不知道吃A还是B”), còn 或者 chỉ dùng trong câu TRẦN THUẬT để đưa ra các khả năng lựa chọn.',
    vietnamesePitfall:
      'Người Việt thường dùng 还是 cho cả câu trần thuật (sai: “*明天我点外卖还是自己做饭都行”), hoặc dùng 或者 trong câu hỏi (sai: “*你喝啤酒或者饮料？”). Hãy nhớ quy tắc vàng: Hỏi = 还是, Kể = 或者.',
    examples: [
      {
        zh: '服务员，请问你们要点冰激凌还是蛋糕？',
        pinyin: 'Fúwùyuán, qǐngwèn nǐmen yào diǎn bīngjīlíng háishì dàngāo?',
        vi: 'Xin hỏi quý khách muốn gọi kem hay là bánh ngọt ạ?',
      },
      {
        zh: '我有点儿渴，给我来一瓶矿泉水或者冰饮料都可以。',
        pinyin: 'Wǒ yǒudiǎnr kě, gěi wǒ lái yì píng kuàngquánshuǐ huòzhě bīng yǐnliào dōu kěyǐ.',
        vi: 'Tôi hơi khát, cho tôi một chai nước khoáng hoặc đồ uống lạnh đều được.',
      },
      {
        zh: '今天太累了，我不知道是吃方便面还是叫外卖好。',
        pinyin: 'Jīntiān tài lèi le, wǒ bù zhīdào shì chī fāngbiànmiàn háishì jiào wàimài hǎo.',
        vi: 'Hôm nay mệt quá, tôi không biết nên ăn mì gói hay gọi đồ ăn giao tận nơi nữa.',
      },
    ],
  },
  {
    id: 'g-04-2',
    unitId: 4,
    title: 'Lặp lại động từ (VV / V一V / V了V) diễn tả thử, nhẹ nhàng',
    pattern: '1 âm tiết: VV / V一V / V了V (尝尝、尝一尝、尝了尝)  |  2 âm tiết: ABAB (休息休息、准备准备)',
    explanationVi:
      'Lặp động từ biểu thị hành động diễn ra trong thời gian ngắn, số lượng ít, mang sắc thái “thử làm xem sao” hoặc khiến lời đề nghị trở nên thân mật, nhẹ nhàng hơn. Lưu ý: động từ 2 âm tiết lặp kiểu ABAB (khác với tính từ lặp AABB!).',
    vietnamesePitfall:
      'Đừng nhầm công thức lặp động từ 2 âm tiết với tính từ: động từ 休息 lặp là 休息休息 (ABAB), KHÔNG phải “*休休息息”. Ngoài ra, không lặp động từ đang diễn ra với 正在 (sai: “*我正在尝尝菜”).',
    examples: [
      {
        zh: '这道鸡肉非常新鲜，你快用筷子尝尝味道怎么样！',
        pinyin: 'Zhè dào jīròu fēicháng xīnxiān, nǐ kuài yòng kuàizi chángchang wèidào zěnmeyàng!',
        vi: 'Món thịt gà này tươi lắm, bạn mau dùng đũa nếm thử xem vị thế nào đi!',
      },
      {
        zh: '请先看看菜单，想喝点儿什么啤酒或者饮料再告诉我。',
        pinyin: 'Qǐng xiān kànkan càidān, xiǎng hē diǎnr shénme píjiǔ huòzhě yǐnliào zài gàosu wǒ.',
        vi: 'Mời xem qua thực đơn trước, muốn uống chút bia hay đồ uống gì rồi báo tôi nhé.',
      },
      {
        zh: '我刚才尝了一口那个西瓜，又甜又凉，真好吃！',
        pinyin: 'Wǒ gāngcái cháng le yì kǒu nàge xīguā, yòu tián yòu liáng, zhēn hǎochī!',
        vi: 'Lúc nãy tôi nếm thử một miếng dưa hấu kia, vừa ngọt vừa mát, ngon thật đấy!',
      },
    ],
  },
  {
    id: 'g-04-3',
    unitId: 4,
    title: 'Nhấn mạnh phủ định: 一点儿也/都不… (Một chút cũng không)',
    pattern: 'Chủ ngữ + (对…) + 一点儿 + 也 / 都 + 不 / 没 + Tính từ / Động từ',
    explanationVi:
      'Cấu trúc nhấn mạnh mức độ phủ định hoàn toàn (“hoàn toàn không một chút nào”). Đi với tính từ hoặc động từ tâm lý dùng 不 (一点儿也不饿, 一点儿都不甜); đi với hành động đã xảy ra dùng 没 (一点儿酒也没喝).',
    vietnamesePitfall:
      'Người Việt hay lược mất 也 hoặc 都 (sai: “*这个蛋糕一点儿不甜”). Bắt buộc phải có 也 hoặc 都 đứng giữa 一点儿 và 不/没 để tạo sắc thái nhấn mạnh.',
    examples: [
      {
        zh: '我中午吃得很饱，现在一点儿也不饿。',
        pinyin: 'Wǒ zhōngwǔ chī de hěn bǎo, xiànzài yìdiǎnr yě bú è.',
        vi: 'Buổi trưa tôi ăn no lắm rồi, giờ không đói chút nào cả.',
      },
      {
        zh: '这杯饮料没放糖，喝起来一点儿都不甜。',
        pinyin: 'Zhè bēi yǐnliào méi fàng táng, hē qǐlái yìdiǎnr dōu bù tián.',
        vi: 'Ly đồ uống này không cho đường, uống vào chẳng ngọt chút nào.',
      },
      {
        zh: '因为要开车，所以今晚请客我一点儿酒也没喝。',
        pinyin: 'Yīnwèi yào kāichē, suǒyǐ jīnwǎn qǐngkè wǒ yìdiǎnr jiǔ yě méi hē.',
        vi: 'Vì phải lái xe nên tối nay mời khách tôi không uống một giọt rượu nào cả.',
      },
    ],
  },

  // =========================================================================
  // UNIT 5: Mua sắm, Thời trang & Tiền bạc (购物、穿着与消费)
  // =========================================================================
  {
    id: 'g-05-1',
    unitId: 5,
    title: 'Trợ từ động thái 着 (Trạng thái duy trì & Trang phục)',
    pattern: 'Chủ ngữ + Động từ + 着 (+ Tân ngữ)  |  Phủ định: 没 + V + 着',
    explanationVi:
      'Đứng ngay sau động từ để biểu thị trạng thái do hành động tạo ra đang tiếp tục duy trì (khác với 正在 chỉ hành động đang diễn tiến). Cực kỳ phổ biến khi tả cách ăn mặc (穿着衬衫, 戴着眼镜), cầm nắm (拿着雨衣) hoặc trạng thái mở/đóng (开着, 关着).',
    vietnamesePitfall:
      'Khi tả ai đó ĐANG MẶC bộ đồ nào trên người, phải dùng 穿着 chứ không nói “正在穿” (正在穿 nghĩa là đang xỏ tay áo vào). Ví dụ: “他穿着蓝衬衫” (Anh ấy đang mặc áo sơ mi xanh).',
    examples: [
      {
        zh: '她今天穿着一件黄色的裙子和一双白鞋，非常好看。',
        pinyin: 'Tā jīntiān chuānzhe yí jiàn huángsè de qúnzi hé yì shuāng bái xié, fēicháng hǎokàn.',
        vi: 'Hôm nay cô ấy mặc một chiếc váy màu vàng và đi một đôi giày trắng, rất đẹp.',
      },
      {
        zh: '外面下雨了，那个骑车的人穿着雨衣呢。',
        pinyin: 'Wàimiàn xiàyǔ le, nàge qíchē de rén chuānzhe yǔyī ne.',
        vi: 'Bên ngoài mưa rồi, người đi xe đạp kia đang mặc áo mưa kìa.',
      },
      {
        zh: '我钱包里总是放着一张银行卡和一张信用卡。',
        pinyin: 'Wǒ qiánbāo lǐ zǒngshì fàngzhe yì zhāng yínhángkǎ hé yì zhāng xìnyòngkǎ.',
        vi: 'Trong ví tôi lúc nào cũng để sẵn một thẻ ngân hàng và một thẻ tín dụng.',
      },
    ],
  },
  {
    id: 'g-05-2',
    unitId: 5,
    title: 'Câu phức nhượng bộ: 虽然…，但是 / 可是…',
    pattern: '虽然 + Mệnh đề 1，但是 / 可是 + Mệnh đề 2',
    explanationVi:
      'Diễn tả quan hệ tương phản, nhượng bộ (“Tuy rằng… nhưng mà…”). Chủ ngữ của vế 1 có thể đặt trước hoặc sau 虽然 (nếu hai vế cùng chủ ngữ thì đặt chủ ngữ trước 虽然 sẽ tự nhiên hơn). Trong khẩu ngữ thường dùng 可是 thay cho 但是.',
    vietnamesePitfall:
      'Trong tiếng Trung, 虽然 và 但是/可是 thường đi thành cặp chặt chẽ (khác tiếng Anh không dùng cả although lẫn but). Khi dịch sang tiếng Trung ở trình độ HSK 3, luôn nhớ giữ đủ cặp 虽然…但是/可是… để câu cân đối.',
    examples: [
      {
        zh: '这件大衣虽然有点儿贵，但是穿在身上非常合适。',
        pinyin: 'Zhè jiàn dàyī suīrán yǒudiǎnr guì, dànshì chuān zài shēnshàng fēicháng héshì.',
        vi: 'Chiếc áo khoác dài này tuy hơi đắt, nhưng mặc lên người vô cùng vừa vặn.',
      },
      {
        zh: '那双鞋虽然有点儿旧了，可是走起路来特别舒服。',
        pinyin: 'Nà shuāng xié suīrán yǒudiǎnr jiù le, kěshì zǒuqǐ lù lái tèbié shūfu.',
        vi: 'Đôi giày kia tuy hơi cũ rồi, nhưng đi bộ lại cực kỳ êm chân.',
      },
      {
        zh: '虽然这条短裤一共只要五十块五毛，但是质量很不错。',
        pinyin: 'Suīrán zhè tiáo duǎnkù yígòng zhǐyào wǔshí kuài wǔ máo, dànshì zhìliàng hěn búcuò.',
        vi: 'Tuy chiếc quần đùi này tổng cộng chỉ 50 tệ 5 hào, nhưng chất lượng rất ổn.',
      },
    ],
  },
  {
    id: 'g-05-3',
    unitId: 5,
    title: 'Phân biệt chiều hành động: 跟/向…借 (Mượn) vs 还给 (Trả)',
    pattern: 'Mượn của ai: A + 跟/向 + B + 借 + Vật  |  Cho ai mượn: A + 借给 + B + Vật  |  Trả cho ai: A + 把 + Vật + 还给 + B',
    explanationVi:
      'Chữ 借 trong tiếng Trung vừa có nghĩa là “mượn” vừa có nghĩa là “cho mượn”, tùy thuộc giới từ đi kèm: 跟/向 B 借 = mượn từ B; 借给 B = cho B mượn. Chữ 还 đọc là huán khi mang nghĩa “trả lại” (phân biệt với hái nghĩa là “vẫn còn”).',
    vietnamesePitfall:
      'Người Việt rất dễ nhầm “*我借你一本书” thành “tôi mượn bạn một cuốn sách” (thực ra câu này lại dễ hiểu thành cho mượn!). Muốn nói “tôi mượn của bạn”, hãy luôn dùng “我跟你借…” hoặc “我向你借…”. Và nhớ đọc 还 là huán khi đi với 给/钱/书.',
    examples: [
      {
        zh: '我忘带银行卡了，先跟你借两百块钱，明天就还给你。',
        pinyin: 'Wǒ wàng dài yínhángkǎ le, xiān gēn nǐ jiè liǎngbǎi kuài qián, míngtiān jiù huán gěi nǐ.',
        vi: 'Tôi quên mang thẻ ngân hàng rồi, cho tôi mượn tạm 200 tệ trước, mai tôi trả lại bạn ngay.',
      },
      {
        zh: '这件蓝色上衣尺码有点儿短，我回店里换一件大的吧。',
        pinyin: 'Zhè jiàn lánsè shàngyī chǐmǎ yǒudiǎnr duǎn, wǒ huí diàn lǐ huàn yí jiàn dà de ba.',
        vi: 'Chiếc áo màu xanh dương này cỡ hơi ngắn, tôi quay lại tiệm đổi chiếc lớn hơn vậy.',
      },
      {
        zh: '我已经收到你寄来的生日礼物了，非常谢谢你！',
        pinyin: 'Wǒ yǐjīng shōudào nǐ jìlái de shēngrì lǐwù le, fēicháng xièxie nǐ!',
        vi: 'Tôi đã nhận được quà sinh nhật bạn gửi tới rồi, cảm ơn bạn nhiều lắm!',
      },
    ],
  },

  // =========================================================================
  // UNIT 6: Giao thông, Đường đi & Phương hướng (交通、路线与方向)
  // =========================================================================
  {
    id: 'g-06-1',
    unitId: 6,
    title: 'Chỉ phương hướng với 向 / 往 và phó từ 一直',
    pattern: '一直 + 往/向 + Phương hướng (前/左/右/东/南…) + Động từ (走/开/骑)',
    explanationVi:
      '往 và 向 đều là giới từ chỉ phương hướng hành động (“về phía…”), đặt TRƯỚC động từ. Phó từ 一直 đặt trước 往/向 nghĩa là “đi thẳng một mạch không rẽ”; khi đặt trước động từ khác, 一直 còn có nghĩa là hành động kéo dài liên tục không gián đoạn.',
    vietnamesePitfall:
      'Người Việt hay đặt phương hướng sau động từ như tiếng Việt “đi thẳng về phía trước” (sai: “*走一直往前”). Tiếng Trung đặt trạng ngữ phương hướng TRƯỚC động từ: “一直往前走”.',
    examples: [
      {
        zh: '从这个路口一直向前走五百米，过马路就是高铁站。',
        pinyin: 'Cóng zhège lùkǒu yìzhí xiàng qián zǒu wǔbǎi mǐ, guò mǎlù jiùshì gāotiězhàn.',
        vi: 'Từ ngã tư này đi thẳng về phía trước 500 mét, băng qua đường là ga tàu cao tốc.',
      },
      {
        zh: '过了前面那个红绿灯向右拐，地图上显示就在这条街的路边。',
        pinyin: 'Guò le qiánmiàn nàge hóng-lǜdēng xiàng yòu guǎi, dìtú shàng xiǎnshì jiù zài zhè tiáo jiē de lùbiān.',
        vi: 'Qua đèn giao thông phía trước rẽ phải, trên bản đồ hiển thị là ngay ven con phố này.',
      },
      {
        zh: '司机提醒大家，汽车经过学校附近时一定要注意安全。',
        pinyin: 'Sījī tíxǐng dàjiā, qìchē jīngguò xuéxiào fùjìn shí yídìng yào zhùyì ānquán.',
        vi: 'Tài xế nhắc mọi người, khi ô tô đi qua khu vực gần trường học nhất định phải chú ý an toàn.',
      },
    ],
  },
  {
    id: 'g-06-2',
    unitId: 6,
    title: 'Biểu đạt khoảng cách với giới từ 离',
    pattern: 'Địa điểm A + 离 + Địa điểm B + 很远 / 很近 / Khoảng cách cụ thể',
    explanationVi:
      'Giới từ 离 dùng để nói khoảng cách không gian (cách bao xa) hoặc khoảng cách thời gian (còn cách mấy ngày nữa tới lễ/thi). Câu hỏi khoảng cách dùng “A 离 B 有多远？”.',
    vietnamesePitfall:
      'Tuyệt đối không dùng 有 một cách thừa thãi khi đã có 很远/很近 (sai: “*我家离车站有很近”). Chỉ dùng 有 khi hỏi “有多远” hoặc nói con số ước lượng “大概有两公里”.',
    examples: [
      {
        zh: '高铁站离我们住的地方很近，骑自行车十分钟就到了。',
        pinyin: 'Gāotiězhàn lí wǒmen zhù de dìfang hěn jìn, qí zìxíngchē shí fēnzhōng jiù dào le.',
        vi: 'Ga tàu cao tốc rất gần chỗ chúng tôi ở, đạp xe mười phút là tới.',
      },
      {
        zh: '请问，从这里离检票口大概还有多少米？',
        pinyin: 'Qǐngwèn, cóng zhèlǐ lí jiǎnpiàokǒu dàgài hái yǒu duōshao mǐ?',
        vi: 'Xin hỏi, từ đây cách cổng soát vé khoảng bao nhiêu mét nữa ạ?',
      },
      {
        zh: '离飞机起飞只剩半个小时了，可惜今天航班晚点了。',
        pinyin: 'Lí fēijī qǐfēi zhǐ shèng bàn gè xiǎoshí le, kěxī jīntiān hángbān wǎndiǎn le.',
        vi: 'Chỉ còn nửa tiếng nữa là máy bay cất cánh, tiếc là hôm nay chuyến bay bị trễ giờ.',
      },
    ],
  },
  {
    id: 'g-06-3',
    unitId: 6,
    title: 'Bổ ngữ xu hướng kép nghĩa đen (V + 过来 / 过去 / 进来 / 出去 / 上来 / 下去)',
    pattern: 'Động từ + [进/出/上/下/回/过/起] + [来/去]',
    explanationVi:
      'Bổ ngữ xu hướng kép ghép một hướng cụ thể (进 vào, 出 ra, 上 lên, 下 xuống, 回 về, 过 qua) với hướng so với người nói (来 lại gần, 去 ra xa). Nếu có tân ngữ chỉ nơi chốn, đặt nơi chốn kẹp GIỮA hai thành phần xu hướng: 走进车站去, 跑出路口来.',
    vietnamesePitfall:
      'Người Việt hay quên kẹp nơi chốn vào giữa và nói “*走进去车站” (sai!). Công thức đúng bắt buộc phải là “走进车站去” (Động từ + 进 + Nơi chốn + 去).',
    examples: [
      {
        zh: '前面有一辆汽车正朝我们这个方向开过来，快让开！',
        pinyin: 'Qiánmiàn yǒu yí liàng qìchē zhèng cháo wǒmen zhège fāngxiàng kāi guòlái, kuài ràngkāi!',
        vi: 'Phía trước có một chiếc ô tô đang lao về phía hướng chúng ta, mau tránh ra!',
      },
      {
        zh: '我们刚走进检票口去，就听见广播说列车快出发了。',
        pinyin: 'Wǒmen gāng zǒujìn jiǎnpiàokǒu qù, jiù tīngjiàn guǎngbō shuō lièchē kuài chūfā le.',
        vi: 'Chúng tôi vừa bước vào cổng soát vé thì nghe loa báo đoàn tàu sắp khởi hành.',
      },
      {
        zh: '她骑着自行车从路边慢慢骑过去了。',
        pinyin: 'Tā qízhe zìxíngchē cóng lùbiān mànmàn qí guòqù le.',
        vi: 'Cô ấy đạp xe đạp chầm chậm đi ngang qua từ ven đường.',
      },
    ],
  },

  // =========================================================================
  // UNIT 7: Du lịch, Danh thắng & Lưu trú (旅游、风景与住宿)
  // =========================================================================
  {
    id: 'g-07-1',
    unitId: 7,
    title: 'Trợ từ động thái 过 (Diễn tả trải nghiệm đã từng)',
    pattern: 'Khẳng định: S + V + 过 (+ O)  |  Phủ định: S + 没(有) + V + 过 (+ O)  |  Hỏi: …过吗 / …过没有？',
    explanationVi:
      '过 đặt ngay sau động từ để nhấn mạnh kinh nghiệm từng trải qua trong quá khứ (hiện tại hành động đã kết thúc, khác với 了 chỉ sự hoàn thành). Khác với 了 (phủ định phải bỏ 了), khi phủ định câu chữ 过 vẫn PHẢI GIỮ NGUYÊN chữ 过: 没去过, 没住过.',
    vietnamesePitfall:
      'Rất nhiều học viên bỏ 过 khi phủ định thành “*我没去北方” (câu này nghĩa là đợt đó không đi, khác với “chưa từng đi”). Muốn nói “chưa từng đi”, bắt buộc giữ 过: “我没去过北方”.',
    examples: [
      {
        zh: '我去过中国南方好几个有名的城市，但还没去过西北。',
        pinyin: 'Wǒ qùguo Zhōngguó nánfāng hǎojǐ gè yǒumíng de chéngshì, dàn hái méi qùguo xīběi.',
        vi: 'Tôi đã từng đi mấy thành phố nổi tiếng ở miền Nam Trung Quốc, nhưng chưa từng đến vùng Tây Bắc.',
      },
      {
        zh: '这家宾馆我以前住过两次，花园里的风景特别美。',
        pinyin: 'Zhè jiā bīnguǎn wǒ yǐqián zhùguo liǎng cì, huāyuán lǐ de fēngjǐng tèbié měi.',
        vi: 'Khách sạn này trước đây tôi từng ở hai lần, phong cảnh trong hoa viên cực kỳ đẹp.',
      },
      {
        zh: '你用这台新相机拍过风景照片吗？',
        pinyin: 'Nǐ yòng zhè tái xīn xiàngjī pāiguo fēngjǐng zhàopiàn ma?',
        vi: 'Bạn đã từng dùng chiếc máy ảnh mới này chụp ảnh phong cảnh chưa?',
      },
    ],
  },
  {
    id: 'g-07-2',
    unitId: 7,
    title: 'Số ước lượng với 多, 几 và 左右',
    pattern: 'Số tròn chục (10, 20…): Số + 多 + Lượng từ + N  |  Số lẻ 1–9: Số + Lượng từ + 多 + N  |  Số lượng + 左右',
    explanationVi:
      '多 dùng để ước lượng con số lớn hơn mốc đó một chút. Quy tắc vị trí cực quan trọng: với số 10, 20, 30… (hàng chục trở lên), 多 đứng TRƯỚC lượng từ (二十多个游客); với số 1–9 hoặc đơn vị nhỏ hơn 10, 多 đứng SAU lượng từ (三个多小时, 两公斤多). 左右 luôn đứng sau cụm số lượng.',
    vietnamesePitfall:
      'Người Việt hay đặt 多 sai vị trí, nói nhầm “*二十个多游客” hay “*三多小时”. Nhớ mẹo: số có số 0 ở cuối (10, 20, 100) thì 多 đứng trước lượng từ; số 1–9 thì 多 đứng sau lượng từ!',
    examples: [
      {
        zh: '假期的时候，这个有名的公园每天都有两千多个外地游客。',
        pinyin: 'Jiàqī de shíhou, zhège yǒumíng de gōngyuán měitiān dōu yǒu liǎngqiān duō gè wàidì yóukè.',
        vi: 'Vào dịp kỳ nghỉ, công viên nổi tiếng này mỗi ngày đều có hơn hai nghìn du khách từ nơi khác đến.',
      },
      {
        zh: '我的行李箱有二十多公斤，走了一个多小时才找到宾馆。',
        pinyin: 'Wǒ de xínglixiāng yǒu èrshí duō gōngjīn, zǒu le yí gè duō xiǎoshí cái zhǎodào bīnguǎn.',
        vi: 'Vali hành lý của tôi nặng hơn hai mươi cân, đi bộ hơn một tiếng mới tìm thấy khách sạn.',
      },
      {
        zh: '这次休假我大概打算在东北待一个星期左右。',
        pinyin: 'Zhè cì xiūjià wǒ dàgài dǎsuàn zài Dōngběi dāi yí gè xīngqī zuǒyòu.',
        vi: 'Kỳ nghỉ phép lần này tôi dự định ở vùng Đông Bắc khoảng một tuần.',
      },
    ],
  },
  {
    id: 'g-07-3',
    unitId: 7,
    title: 'Cách dùng 离开 (Rời khỏi) và 来自 (Đến từ)',
    pattern: 'Chủ ngữ + 离开 + Địa điểm / Người  |  Chủ ngữ + 来自 + Quốc gia / Địa phương',
    explanationVi:
      '离开 là động từ mang tân ngữ trực tiếp phía sau (离开家, 离开这座城市), KHÔNG dùng kèm 从 ở phía trước. 来自 là động từ mang nghĩa “đến từ / có nguồn gốc từ”, thường dùng trong giới thiệu xuất thân trang trọng hơn 是…人.',
    vietnamesePitfall:
      'Người Việt hay chịu ảnh hưởng tiếng Việt “rời khỏi từ nhà” mà nói thừa chữ 从: “*从河内离开” (sai!). Chỉ nói thẳng “离开河内”. Tương tự, sau 来自 không thêm 从 (“*从北方来自” là sai).',
    examples: [
      {
        zh: '离开宾馆之前，一定要检查护照和行李箱有没有落下。',
        pinyin: 'Líkāi bīnguǎn zhīqián, yídìng yào jiǎnchá hùzhào hé xínglixiāng yǒu méiyǒu làxià.',
        vi: 'Trước khi rời khách sạn, nhất định phải kiểm tra hộ chiếu và vali hành lý xem có để quên không.',
      },
      {
        zh: '我们旅行团里的游客分别来自东南、西南和北方不同的城市。',
        pinyin: 'Wǒmen lǚxíngtuán lǐ de yóukè fēnbié láizì dōngnán, xīnán hé běifāng bù tóng de chéngshì.',
        vi: 'Du khách trong đoàn du lịch của chúng tôi lần lượt đến từ các thành phố khác nhau ở Đông Nam, Tây Nam và miền Bắc.',
      },
      {
        zh: '听说这位摄影师来自西方国家，他拍的中国照片非常有名。',
        pinyin: 'Tīngshuō zhè wèi shèyǐngshī láizì xīfāng guójiā, tā pāi de Zhōngguó zhàopiàn fēicháng yǒumíng.',
        vi: 'Nghe nói nhiếp ảnh gia này đến từ nước phương Tây, những bức ảnh Trung Quốc ông ấy chụp rất nổi tiếng.',
      },
    ],
  },

  // =========================================================================
  // UNIT 8: Thời tiết, Thiên nhiên & Môi trường (天气、自然与环境)
  // =========================================================================
  {
    id: 'g-08-1',
    unitId: 8,
    title: 'Câu so sánh kém hơn: A 不如 B (+ Tính từ)',
    pattern: 'A + 不如 + B (+ Tính từ / Mệnh đề)  [= A không bằng B]',
    explanationVi:
      'Dùng để so sánh rằng A không bằng B về một mặt nào đó (tương đương A 没有 B 那么…). Có thể lược tính từ nếu ngữ cảnh đã rõ (như “坐汽车不如坐高铁” — đi ô tô không bằng đi tàu cao tốc).',
    vietnamesePitfall:
      'Không được đặt 不 như phủ định của tính từ đằng sau 不如 (sai: “*夏天不如秋天不凉快”). Trong câu A 不如 B + Adj, tính từ phía sau luôn ở dạng khẳng định hướng về phía B (秋天凉快).',
    examples: [
      {
        zh: '这里的夏天太热了，不如秋天那么凉快舒服。',
        pinyin: 'Zhèlǐ de xiàtiān tài rè le, bùrú qiūtiān nàme liángkuai shūfu.',
        vi: 'Mùa hè ở đây nóng quá, không mát mẻ dễ chịu bằng mùa thu.',
      },
      {
        zh: '在手机上看照片，不如亲自去动物园看看大熊猫。',
        pinyin: 'Zài shǒujī shàng kàn zhàopiàn, bùrú qīnzì qù dòngwùyuán kànkan dàxióngmāo.',
        vi: 'Xem ảnh trên điện thoại không bằng tự mình đến sở thú ngắm gấu trúc lớn.',
      },
      {
        zh: '那条河边的风景虽然不错，但是环境不如山上的草地好。',
        pinyin: 'Nà tiáo hébiān de fēngjǐng suīrán búcuò, dànshì huánjìng bùrú shānshàng de cǎodì hǎo.',
        vi: 'Phong cảnh ven con sông kia tuy không tệ, nhưng môi trường không đẹp bằng đồng cỏ trên núi.',
      },
    ],
  },
  {
    id: 'g-08-2',
    unitId: 8,
    title: 'Diễn tả biến đổi tăng tiến: 越来越 + Tính từ / Động từ tâm lý',
    pattern: 'Chủ ngữ + 越来越 + Tính từ / Động từ tâm lý (喜欢、习惯、了解…) + (了)',
    explanationVi:
      'Diễn tả mức độ của một trạng thái hoặc tình cảm ngày càng tăng lên theo thời gian (“càng ngày càng…”). Vì 越来越 bản thân đã chứa ý so sánh mức độ nên KHÔNG dùng chung với 很, 非常, 特别.',
    vietnamesePitfall:
      'Lỗi rất hay gặp: thêm 很 vào giữa (“*天气越来越很凉快” là sai hoàn toàn!). Cũng đừng nhầm 越来越 (chỉ có 1 vế) với 越…越… (có 2 vế nguyên nhân – kết quả song hành).',
    examples: [
      {
        zh: '秋天到了，刮起风来，天气一天比一天越来越凉快了。',
        pinyin: 'Qiūtiān dào le, guāqǐ fēng lái, tiānqì yì tiān bǐ yì tiān yuèláiyuè liángkuai le.',
        vi: 'Mùa thu tới rồi, gió nổi lên, thời tiết ngày càng mát mẻ hơn.',
      },
      {
        zh: '现在人们越来越关心大自然和动物的保护环境了。',
        pinyin: 'Xiànzài rénmen yuèláiyuè guānxīn dàzìrán hé dòngwù de bǎohù huánjìng le.',
        vi: 'Hiện nay con người ngày càng quan tâm đến thiên nhiên và môi trường bảo vệ động vật.',
        zh: '现在人们越来越关心大自然和环境保护了。',
        pinyin: 'Xiànzài rénmen yuèláiyuè guānxīn dàzìrán hé huánjìng bǎohù le.',
        vi: 'Hiện nay con người ngày càng quan tâm đến thiên nhiên và việc bảo vệ môi trường.',
      },
      {
        zh: '海边的树越长越高，草地上的羊和牛也越来越多了。',
        pinyin: 'Hǎibiān de shù yuè zhǎng yuè gāo, cǎodì shàng de yáng hé niú yě yuèláiyuè duō le.',
        vi: 'Cây ven biển càng mọc càng cao, cừu và bò trên đồng cỏ cũng ngày càng nhiều.',
      },
    ],
  },
  {
    id: 'g-08-3',
    unitId: 8,
    title: 'Diễn tả sự việc sắp xảy ra: 要…了 / 快要…了 / 就要…了',
    pattern: '(Thời gian cụ thể) + 就要 + V/Adj + 了  |  (Không có thời gian cụ thể) + 快要 / 快 + V/Adj + 了',
    explanationVi:
      'Cả 要…了, 快要…了 và 就要…了 đều nghĩa là “sắp… rồi”. Điểm phân biệt quan trọng trong đề thi HSK 3: khi trong câu có mốc thời gian cụ thể phía trước (như 下个月, 还有十分钟, 明天), BẮT BUỘC dùng 就要…了, không dùng 快要…了.',
    vietnamesePitfall:
      'Học viên hay nói “*下个月快要到春天了” (sai vì có mốc thời gian 下个月!). Có mốc thời gian cụ thể phải đổi sang 就要: “下个月就要到春天了”. Ngoài ra, đừng quên chữ 了 ở cuối câu.',
    examples: [
      {
        zh: '太阳快要下山了，月亮马上就要出来了，咱们早点儿下山吧。',
        pinyin: 'Tàiyáng kuàiyào xiàshān le, yuèliang mǎshàng jiùyào chūlái le, zánmen zǎodiǎnr xiàshān ba.',
        vi: 'Mặt trời sắp lặn rồi, trăng cũng sắp lên ngay thôi, chúng mình xuống núi sớm đi.',
      },
      {
        zh: '下个星期就要进入冬天了，早晚刮风会很冷。',
        pinyin: 'Xià gè xīngqī jiùyào jìnrù dōngtiān le, zǎowǎn guāfēng huì hěn lěng.',
        vi: 'Tuần sau là sắp bước vào mùa đông rồi, sáng tối nổi gió sẽ rất lạnh.',
      },
      {
        zh: '春天快到了，公园里的花马上就要开花了。',
        pinyin: 'Chūntiān kuài dào le, gōngyuán lǐ de huā mǎshàng jiùyào kāihuā le.',
        vi: 'Mùa xuân sắp tới rồi, hoa trong công viên sắp sửa nở rộ ngay thôi.',
      },
    ],
  },

  // =========================================================================
  // UNIT 9: Sức khỏe, Cơ thể & Chăm sóc (健康、身体与医疗)
  // =========================================================================
  {
    id: 'g-09-1',
    unitId: 9,
    title: 'Bổ ngữ thời lượng (时量补语: Hành động kéo dài bao lâu)',
    pattern: 'Không tân ngữ: V + 了 + Thời lượng  |  Có tân ngữ: V + 了 + Thời lượng + (的) + O  hoặc  V + O + V + 了 + Thời lượng',
    explanationVi:
      'Cho biết một hành động hoặc trạng thái diễn ra/duy trì trong bao lâu. Nếu động từ có tân ngữ danh từ thường (như 锻炼身体, 住院), đặt thời lượng giữa động từ và tân ngữ (住了三天院) hoặc lặp động từ (锻炼身体锻炼了一个小时). Nếu cuối câu có thêm 了 (VD: 住了三天院了), nghĩa là hành động ĐẾN NAY VẪN ĐANG TIẾP TỤC.',
    vietnamesePitfall:
      'Người Việt hay bê nguyên thứ tự tiếng Việt nói “*我住院三天” hoặc “*我等他半个小时” (khi tân ngữ là đại từ nhân xưng 他/你/我 thì mới đặt trước thời lượng: 等了他半个小时; còn danh từ thường hay động từ ly hợp phải tách: 住了三天院, 发了两天烧).',
    examples: [
      {
        zh: '爷爷因为发烧住院住了五天，明天终于可以出院了。',
        pinyin: 'Yéye yīnwèi fāshāo zhùyuàn zhù le wǔ tiān, míngtiān zhōngyú kěyǐ chūyuàn le.',
        vi: 'Ông nội bị sốt phải nằm viện năm ngày rồi, ngày mai cuối cùng cũng có thể xuất viện.',
      },
      {
        zh: '为了身体健康，我每天早上都坚持锻炼四十分钟。',
        pinyin: 'Wèile shēntǐ jiànkāng, wǒ měitiān zǎoshang dōu jiānchí duànliàn sìshí fēnzhōng.',
        vi: 'Để cơ thể khỏe mạnh, sáng nào tôi cũng kiên trì tập thể dục bốn mươi phút.',
      },
      {
        zh: '他感冒了一个星期了，到现在耳朵还有点儿不舒服。',
        pinyin: 'Tā gǎnmào le yí gè xīngqī le, dào xiànzài ěrduo hái yǒudiǎnr bù shūfu.',
        vi: 'Anh ấy bị cảm một tuần rồi (và vẫn đang cảm), đến giờ tai vẫn còn hơi khó chịu.',
      },
    ],
  },
  {
    id: 'g-09-2',
    unitId: 9,
    title: 'Động từ năng nguyện: 应该 (Nên), 必须 (Bắt buộc) & 得 děi (Phải)',
    pattern: 'Chủ ngữ + 应该 / 必须 / 得 (děi) + Động từ  |  Phủ định của 必须/得 là 不用 / 不必',
    explanationVi:
      '应该 (nên) dùng để khuyên nhủ dựa trên lẽ thường; 必须 (bắt buộc phải) có giọng điệu cứng rắn, quy định nghiêm ngặt; 得 (děi) là cách nói khẩu ngữ thân mật của “phải làm gì”. Đặc biệt chú ý: phủ định của 必须 và 得 là 不用 hoặc 不必 (không cần phải), KHÔNG dùng 不必须 hay 不得.',
    vietnamesePitfall:
      'Lỗi cực kỳ phổ biến: nói “*你不必须住院” hoặc đọc nhầm chữ 得 (děi) thành dé/de. Khi đứng ngay trước động từ mang nghĩa “phải làm gì”, 得 luôn đọc thanh 3 là děi, và dạng phủ định là 不用.',
    examples: [
      {
        zh: '你发烧这么厉害，必须马上去医院让医生检查一下。',
        pinyin: 'Nǐ fāshāo zhème lìhai, bìxū mǎshàng qù yīyuàn ràng yīshēng jiǎnchá yíxià.',
        vi: 'Bạn sốt cao thế này, bắt buộc phải đến bệnh viện ngay để bác sĩ khám qua một chút.',
      },
      {
        zh: '平时应该多锻炼身体、早睡早起，这样才不容易感冒。',
        pinyin: 'Píngshí yīnggāi duō duànliàn shēntǐ, zǎoshuì-zǎoqǐ, zhèyàng cái bù róngyì gǎnmào.',
        vi: 'Ngày thường nên tập thể dục nhiều, ngủ sớm dậy sớm, như vậy mới ít bị cảm.',
      },
      {
        zh: '医生说只是普通感冒，不用住院，在家多喝水、小心休息就行。',
        pinyin: 'Yīshēng shuō zhǐshì pǔtōng gǎnmào, búyòng zhùyuàn, zài jiā duō hēshuǐ, xiǎoxīn xiūxi jiù xíng.',
        vi: 'Bác sĩ bảo chỉ là cảm thông thường, không cần nhập viện, ở nhà uống nhiều nước và cẩn thận nghỉ ngơi là ổn.',
      },
    ],
  },
  {
    id: 'g-09-3',
    unitId: 9,
    title: 'Phân biệt âm đọc đa âm 长 (zhǎng vs cháng) và cấu trúc 长得 + Adj',
    pattern: '长 (zhǎng) 得 + Tính từ (miêu tả dung mạo, vóc dáng)  |  长 (cháng) = dài',
    explanationVi:
      'Chữ 长 có 2 âm đọc phổ biến trong HSK 3: đọc là zhǎng (động từ) nghĩa là mọc, lớn lên, phát triển, và kết hợp trong mẫu 长得 + Adj để tả ngoại hình tự nhiên (长得高, 长得可爱); đọc là cháng (tính từ) nghĩa là dài (长头发, 时间很长).',
    vietnamesePitfall:
      'Nhiều bạn nói “*她长很漂亮” (thiếu chữ 得) hoặc đọc nhầm “长得高” thành cháng de gāo. Khi miêu tả ngoại hình bẩm sinh, bắt buộc dùng 长得 (zhǎng de) + tính từ.',
    examples: [
      {
        zh: '几年没见，小弟弟长高了不少，身高已经快一米八了！',
        pinyin: 'Jǐ nián méi jiàn, xiǎo dìdi zhǎnggāo le bùshǎo, shēngāo yǐjīng kuài yì mǐ bā le!',
        vi: 'Mấy năm không gặp, cậu em trai cao lên nhiều lắm, chiều cao đã sắp 1m8 rồi!',
      },
      {
        zh: '那位女生留着长长的头发，脸蛋圆圆的，长得特别可爱。',
        pinyin: 'Nà wèi nǚshēng liúzhe chángcháng de tóufa, liǎndàn yuányuán de, zhǎng de tèbié kě’ài.',
        vi: 'Bạn nữ kia để mái tóc dài, khuôn mặt tròn tròn, trông vô cùng dễ thương.',
      },
      {
        zh: '小宝宝刚长出两颗小牙，笑起来嘴特别甜。',
        pinyin: 'Xiǎo bǎobao gāng zhǎngchū liǎng kē xiǎo yá, xiào qǐlái zuǐ tèbié tián.',
        vi: 'Em bé vừa mọc ra hai chiếc răng sữa nhỏ, cười lên cái miệng xinh xắn vô cùng.',
      },
    ],
  },

  // =========================================================================
  // UNIT 10: Giải trí, Thể thao & Nghệ thuật (娱乐、运动与爱好)
  // =========================================================================
  {
    id: 'g-10-1',
    unitId: 10,
    title: 'Bổ ngữ trạng thái (情态补语: V得 + Mức độ/Đánh giá)',
    pattern: 'Không tân ngữ: S + V + 得 + 很/非常/真 + Adj  |  Có tân ngữ: S + (V) + O + V + 得 + 很 + Adj',
    explanationVi:
      'Dùng để nhận xét, đánh giá kết quả hoặc mức độ thực hiện của một hành động (chạy nhanh, đánh giỏi, hát hay). CỰC KỲ LƯU Ý: Khi động từ có tân ngữ (打网球, 唱歌, 跳舞), KHÔNG được chen tân ngữ vào giữa V và 得; phải lặp lại động từ (打网球打得很好) hoặc đưa tân ngữ lên trước (网球打得很好).',
    vietnamesePitfall:
      'Lỗi sai số 1 của người Việt ở HSK 3 là nói “*他打羽毛球得很好” (chen tân ngữ trước 得). Luôn phải lặp động từ hoặc đảo tân ngữ: “他打羽毛球打得很好” / “他羽毛球打得很好”.',
    examples: [
      {
        zh: '那位运动员打网球打得非常棒，在比赛中得了不少分。',
        pinyin: 'Nà wèi yùndòngyuán dǎ wǎngqiú dǎ de fēicháng bàng, zài bǐsài zhōng dé le bùshǎo fēn.',
        vi: 'Vận động viên kia đánh quần vợt cực kỳ giỏi, đã ghi được khá nhiều điểm trong trận đấu.',
      },
      {
        zh: '晚会上大家表演得真精彩，尤其是那个音乐节目。',
        pinyin: 'Wǎnhuì shàng dàjiā biǎoyǎn de zhēn jīngcǎi, yóuqí shì nàge yīnyuè jiémù.',
        vi: 'Ở buổi dạ hội mọi người biểu diễn thật xuất sắc, đặc biệt là tiết mục âm nhạc kia.',
      },
      {
        zh: '他跳得很高，爬山也爬得比我们快得多。',
        pinyin: 'Tā tiào de hěn gāo, páshān yě pá de bǐ wǒmen kuài de duō.',
        vi: 'Anh ấy nhảy rất cao, leo núi cũng leo nhanh hơn chúng tôi nhiều.',
      },
    ],
  },
  {
    id: 'g-10-2',
    unitId: 10,
    title: 'Diễn tả hai hành động song song: 一边…，一边…',
    pattern: 'Chủ ngữ + 一边 + Động từ 1，一边 + Động từ 2',
    explanationVi:
      'Biểu thị cùng một chủ ngữ thực hiện đồng thời hai hành động trong cùng một lúc (“vừa… vừa…”). Trong khẩu ngữ có thể lược gọn 一 thành 边…边…. Động từ phải là những hành động có thể duy trì kéo dài cùng lúc.',
    vietnamesePitfall:
      'Đừng dùng 一边…一边… cho tính từ (sai: “*他一边高，一边聪明” — với tính từ phải dùng 又…又…: 又高又聪明). Ngoài ra, hai vế thường do CÙNG một chủ ngữ thực hiện.',
    examples: [
      {
        zh: '我平时喜欢一边听音乐，一边看有趣的故事书。',
        pinyin: 'Wǒ píngshí xǐhuan yìbiān tīng yīnyuè, yìbiān kàn yǒuqù de gùshishū.',
        vi: 'Ngày thường tôi thích vừa nghe nhạc, vừa đọc truyện hay.',
      },
      {
        zh: '同学们在体育馆里一边看羽毛球比赛，一边给运动员加油。',
        pinyin: 'Tóngxuémen zài tǐyùguǎn lǐ yìbiān kàn yǔmáoqiú bǐsài, yìbiān gěi yùndòngyuán jiāyóu.',
        vi: 'Các bạn học trong nhà thi đấu vừa xem trận cầu lông, vừa cổ vũ cho vận động viên.',
      },
      {
        zh: '周末咱们去球场一边打球，一边聊天儿吧。',
        pinyin: 'Zhōumò zánmen qù qiúchǎng yìbiān dǎqiú, yìbiān liáotiānr ba.',
        vi: 'Cuối tuần chúng mình ra sân bóng vừa chơi bóng, vừa trò chuyện nhé.',
      },
    ],
  },
  {
    id: 'g-10-3',
    unitId: 10,
    title: 'Diễn đạt hứng thú: 对…感兴趣 / 有兴趣',
    pattern: 'A + 对 + B + (很 / 非常 / 挺 / 不) + 感兴趣  |  A + 对 + B + 有(很大的)兴趣',
    explanationVi:
      'Mẫu câu chuẩn HSK 3 để nói thích thú, quan tâm đến lĩnh vực hoặc hoạt động nào đó. Chú ý sự khác nhau khi thêm phó từ mức độ: 感兴趣 đặt phó từ phía trước (很感兴趣, 不感兴趣); còn 有兴趣 thêm định ngữ trước 兴趣 (很有兴趣, 有浓厚的兴趣, 没什么兴趣).',
    vietnamesePitfall:
      'Tuyệt đối KHÔNG dùng 感兴趣 như ngoại động từ mang tân ngữ trực tiếp (sai: “*我感兴趣音乐” hoặc “*我感兴趣参加运动会”). Luôn phải có giới từ 对 dẫn đối tượng ra phía trước: “我对音乐很感兴趣”.',
    examples: [
      {
        zh: '妹妹从小就对画画特别感兴趣，长大后想当一名画家。',
        pinyin: 'Mèimei cóngxiǎo jiù duì huàhuà tèbié gǎn xìngqù, zhǎngdà hòu xiǎng dāng yì míng huàjiā.',
        vi: 'Em gái từ nhỏ đã cực kỳ hứng thú với vẽ tranh, lớn lên muốn làm họa sĩ.',
      },
      {
        zh: '你对参加今年学校的体育运动会感兴趣吗？',
        pinyin: 'Nǐ duì cānjiā jīnnián xuéxiào de tǐyù yùndònghuì gǎn xìngqù ma?',
        vi: 'Bạn có hứng thú tham gia đại hội thể thao của trường năm nay không?',
      },
      {
        zh: '弟弟对手机游戏很感兴趣，但对看晚会节目却不太感兴趣。',
        pinyin: 'Dìdi duì shǒujī yóuxì hěn gǎn xìngqù, dàn duì kàn wǎnhuì jiémù què bú tài gǎn xìngqù.',
        vi: 'Em trai rất mê trò chơi điện thoại, nhưng lại không mấy hứng thú với việc xem chương trình dạ hội.',
      },
    ],
  },
  // =========================================================================
  // UNIT 11: Học tập, Ngôn ngữ & Thi cử (学习、语言与考试)
  // =========================================================================
  {
    id: 'g-11-1',
    unitId: 11,
    title: 'Bổ ngữ khả năng (可能补语: V得/不 + Bổ ngữ kết quả/xu hướng)',
    pattern: 'Khẳng định: V + 得 + C (听得懂、写得完)  |  Phủ định: V + 不 + C (听不懂、记不住)  |  Hỏi: V得C + V不C？',
    explanationVi:
      'Chèn 得 (có thể đạt được) hoặc 不 (không thể đạt được) vào GIỮA động từ và bổ ngữ kết quả/xu hướng để diễn tả năng lực chủ quan hoặc điều kiện khách quan có cho phép đạt kết quả hay không. Trong thực tế, dạng phủ định (看不懂, 听不清楚, 买不起, 做不完) dùng thường xuyên hơn nhiều.',
    vietnamesePitfall:
      'Không được dùng thêm 能 trước bổ ngữ khả năng ở dạng phủ định (sai: “*我不能听懂” khi ý chỉ trình độ không nghe hiểu — nói tự nhiên phải là “我听不懂”; và TUYỆT ĐỐI không nói “*我不能听得懂”).',
    examples: [
      {
        zh: '黑板上的字写得太小了，坐在后排的同学根本看不清楚。',
        pinyin: 'Hēibǎn shàng de zì xiě de tài xiǎo le, zuò zài hòupái de tóngxué gēnběn kàn bu qīngchu.',
        vi: 'Chữ trên bảng đen viết nhỏ quá, các bạn ngồi dãy sau hoàn toàn không nhìn rõ được.',
      },
      {
        zh: '这篇外语课文的句子不难，我听得懂，也能看得明白。',
        pinyin: 'Zhè piān wàiyǔ kèwén de jùzi bù nán, wǒ tīng de dǒng, yě néng kàn de míngbai.',
        vi: 'Các câu trong bài khóa ngoại ngữ này không khó, tôi nghe hiểu được và cũng đọc hiểu rõ.',
      },
      {
        zh: '今天的数学作业太多了，我一个晚上肯定写不完。',
        pinyin: 'Jīntiān de shùxué zuòyè tài duō le, wǒ yí gè wǎnshang kěndìng xiě bu wán.',
        vi: 'Bài tập toán hôm nay nhiều quá, một buổi tối tôi chắc chắn không thể làm hết nổi.',
      },
    ],
  },
  {
    id: 'g-11-2',
    unitId: 11,
    title: 'Phân biệt 没 + V + C (Chưa làm xong) vs V + 不 + C (Không thể làm xong)',
    pattern: 'Thực tế chưa đạt: 没 + V + 完/懂/记住  |  Khả năng không đạt nổi: V + 不 + 完/懂/记住',
    explanationVi:
      'Hai cấu trúc này rất dễ lẫn trong đề thi HSK 3: “没复习完” tường thuật sự thật khách quan rằng đến lúc nói vẫn chưa ôn xong (nhưng vẫn có thể làm tiếp); còn “复习不完” nhấn mạnh đánh giá khả năng rằng không tài nào ôn xuể (quá nhiều/quá khó).',
    vietnamesePitfall:
      'Khi muốn kể “Hôm qua tôi chưa làm xong bài tập”, phải dùng bổ ngữ kết quả dạng phủ định “昨天我没写完作业”, KHÔNG nói “*昨天我写不完作业” (trừ khi nhấn mạnh sức không làm nổi).',
    examples: [
      {
        zh: '这些笔记我昨晚没复习完，所以今天早点儿来图书馆继续看。',
        pinyin: 'Zhèxiē bǐjì wǒ zuówǎn méi fùxí wán, suǒyǐ jīntiān zǎodiǎnr lái túshūguǎn jìxù kàn.',
        vi: 'Đống ghi chép này tối qua tôi chưa ôn xong, nên hôm nay đến thư viện sớm xem tiếp.',
      },
      {
        zh: '明天就要考试了，还有五十页课本，我肯定复习不完！',
        pinyin: 'Míngtiān jiùyào kǎoshì le, hái yǒu wǔshí yè kèběn, wǒ kěndìng fùxí bu wán!',
        vi: 'Ngày mai là thi rồi, vẫn còn năm mươi trang sách giáo khoa, tôi chắc chắn không ôn xuể!',
      },
      {
        zh: '刚才老师讲的那个练习题我没听懂，放学后去问问留学生朋友吧。',
        pinyin: 'Gāngcái lǎoshī jiǎng de nàge liànxítí wǒ méi tīngdǒng, fàngxué hòu qù wènwen liúxuéshēng péngyou ba.',
        vi: 'Bài luyện tập thầy vừa giảng lúc nãy tôi chưa nghe hiểu, tan học đi hỏi bạn du học sinh vậy.',
      },
    ],
  },
  {
    id: 'g-11-3',
    unitId: 11,
    title: 'Đại từ nghi vấn dùng phiếm chỉ (什么都 / 谁都 / 哪儿都 / 怎么都)',
    pattern: 'Từ nghi vấn (什么 / 谁 / 哪儿 / 什么时候 / 怎么) + 都 / 也 + Khẳng định / Phủ định',
    explanationVi:
      'Trong tiếng Trung, đại từ nghi vấn (谁, 什么, 哪儿, 怎么) khi kết hợp với 都 hoặc 也 không còn dùng để hỏi, mà mang nghĩa bao quát toàn bộ (“ai cũng…”, “cái gì cũng…”, “ở đâu cũng…”, “thế nào cũng…”). Câu này cuối câu dùng dấu chấm, không dùng dấu hỏi.',
    vietnamesePitfall:
      'Người Việt hay quên phó từ 都 hoặc 也 (sai: “*校园里哪儿很漂亮”). Bắt buộc phải có 都 (hoặc 也 trước phủ định) để biến từ nghi vấn thành nghĩa phiếm chỉ: “校园里哪儿都很漂亮”.',
    examples: [
      {
        zh: '这位校长非常和气，全年级不管哪个班级的学生谁都喜欢他。',
        pinyin: 'Zhè wèi xiàozhǎng fēicháng héqi, quán niánjí bùguǎn nǎge bānjí de xuésheng shéi dōu xǐhuan tā.',
        vi: 'Vị hiệu trưởng này vô cùng hòa nhã, học sinh toàn khối bất kể lớp nào ai cũng quý thầy.',
      },
      {
        zh: '这个学期的成绩出来以后，她什么都不想说，一个人回了宿舍。',
        pinyin: 'Zhège xuéqī de chéngjì chūlái yǐhòu, tā shénme dōu bù xiǎng shuō, yí gè rén huí le sùshè.',
        vi: 'Sau khi có kết quả học kỳ này, cô ấy chẳng muốn nói gì cả, một mình đi về ký túc xá.',
      },
      {
        zh: '只要认真练，外语不管在校园哪儿都能学好。',
        pinyin: 'Zhǐyào rènzhēn liàn, wàiyǔ bùguǎn zài xiàoyuán nǎr dōu néng xuéhǎo.',
        vi: 'Chỉ cần chăm chỉ luyện tập, ngoại ngữ dù ở bất cứ đâu trong khuôn viên trường cũng có thể học giỏi.',
      },
    ],
  },

  // =========================================================================
  // UNIT 12: Công việc, Nghề nghiệp & Công sở (工作、职业与职场)
  // =========================================================================
  {
    id: 'g-12-1',
    unitId: 12,
    title: 'Động từ năng nguyện giới hạn: 只能 (Đành phải/Chỉ có thể) vs 不用 (Không cần)',
    pattern: 'Chủ ngữ + 只能 + Động từ (bất đắc dĩ)  |  Chủ ngữ + 不用 + Động từ (không cần thiết)',
    explanationVi:
      '只能 diễn tả tình thế không còn lựa chọn nào khác, đành phải làm vậy (“chỉ đành / chỉ có thể”). 不用 diễn tả sự miễn trừ nhẹ nhàng (“không cần phải”, đồng nghĩa 不必), khác hẳn 不能 (không được phép / không có khả năng).',
    vietnamesePitfall:
      'Phân biệt kỹ 不能 và 不用 khi trả lời câu hỏi công sở: “今天必须开会吗？” — nếu không cần họp thì trả lời “不用开会” (không cần họp), KHÔNG nói “不能开会” (không thể/cấm họp).',
    examples: [
      {
        zh: '经理临时出差了，今天的会议只能改到明天下午再开。',
        pinyin: 'Jīnglǐ línshí chūchāi le, jīntiān de huìyì zhǐ néng gǎidào míngtiān xiàwǔ zài kāi.',
        vi: 'Giám đốc đi công tác đột xuất rồi, cuộc họp hôm nay chỉ đành dời sang chiều mai họp tiếp.',
      },
      {
        zh: '这份名单同事已经帮你整理好了，你不用再加班干了。',
        pinyin: 'Zhè fèn míngdān tóngshì yǐjīng bāng nǐ zhěnglǐ hǎo le, nǐ búyòng zài jiābān gàn le.',
        vi: 'Bản danh sách này đồng nghiệp đã sắp xếp giúp bạn rồi, bạn không cần tăng ca làm nữa đâu.',
      },
      {
        zh: '家里突然有急事，他工作日只能向办公室请两天假。',
        pinyin: 'Jiālǐ tūrán yǒu jíshì, tā gōngzuòrì zhǐ néng xiàng bàngōngshì qǐng liǎng tiān jià.',
        vi: 'Nhà đột nhiên có việc gấp, ngày làm việc anh ấy chỉ đành xin văn phòng nghỉ phép hai ngày.',
      },
    ],
  },
  {
    id: 'g-12-2',
    unitId: 12,
    title: 'Cấu trúc 用 + Công cụ/Phương pháp + V & Phân biệt 办法 vs 方法',
    pattern: 'Chủ ngữ + 用 + Phương pháp / Công cụ + Động từ (+ Tân ngữ)',
    explanationVi:
      'Giới từ 用 đặt trước công cụ hoặc cách thức rồi mới đến động từ chính. Về từ vựng: 办法 thiên về “cách xử lý một vấn đề/khó khăn cụ thể” (想办法, 没办法, 解决难题的办法), còn 方法 thiên về “phương pháp có hệ thống” để học tập hay làm việc (学习方法, 工作方法).',
    vietnamesePitfall:
      'Người Việt hay đặt “bằng cách gì” ở cuối câu (sai: “*我们解决这个难题用新办法”). Tiếng Trung luôn đặt cụm giới từ 用… TRƯỚC động từ chính: “我们用新办法解决这个难题”.',
    examples: [
      {
        zh: '我们用更科学的工作方法，提前完成了今年所有的任务。',
        pinyin: 'Wǒmen yòng gèng kēxué de gōngzuò fāngfǎ, tíqián wánchéng le jīnnián suǒyǒu de rènwu.',
        vi: 'Chúng tôi áp dụng phương pháp làm việc khoa học hơn, đã hoàn thành trước hạn toàn bộ nhiệm vụ năm nay.',
      },
      {
        zh: '遇到难题别灰心，大家一起开会，一定能想出解决的好办法。',
        pinyin: 'Yùdào nántí bié huīxīn, dàjiā yìqǐ kāihuì, yídìng néng xiǎngchū jiějué de hǎo bànfǎ.',
        vi: 'Gặp vấn đề hóc búa đừng nản lòng, mọi người họp cùng nhau, nhất định sẽ nghĩ ra cách giải quyết hay.',
      },
      {
        zh: '只要坚持努力、不断提高服务质量，公司就一定会有更好的机会。',
        pinyin: 'Zhǐyào jiānchí nǔlì, búduàn tígāo fúwù zhìliàng, gōngsī jiù yídìng huì yǒu gèng hǎo de jīhuì.',
        vi: 'Chỉ cần kiên trì nỗ lực, không ngừng nâng cao chất lượng dịch vụ, công ty nhất định sẽ có cơ hội tốt hơn.',
      },
    ],
  },
  {
    id: 'g-12-3',
    unitId: 12,
    title: 'Cấu trúc nhấn mạnh cực độ: 连…也 / 都… (Ngay cả… cũng…)',
    pattern: 'Chủ ngữ + 连 + [Đối tượng cực đoan] + 也 / 都 + Khẳng định / Phủ định',
    explanationVi:
      'Dùng để nêu một ví dụ cực đoan nhất nhằm nhấn mạnh mức độ nghiêm trọng hoặc đáng ngạc nhiên của sự việc (“ngay cả… cũng… / đến cả… cũng không…”). Có thể đưa chủ ngữ đặt sau 连 khi nhấn mạnh chính chủ ngữ đó (连经理都不知道).',
    vietnamesePitfall:
      'Bắt buộc phải có cặp 连…也 hoặc 连…都; rất nhiều bạn nhớ chữ 连 nhưng lại quên mất 也/都 ở phía sau (sai: “*他忙得连午饭没吃” → đúng: “他忙得连午饭都没吃”).',
    examples: [
      {
        zh: '这次的难题太复杂了，连最有经验的经理一时也想不出办法。',
        pinyin: 'Zhè cì de nántí tài fùzá le, lián zuì yǒu jīngyàn de jīnglǐ yìshí yě xiǎng bu chū bànfǎ.',
        vi: 'Vấn đề lần này quá phức tạp, ngay cả vị giám đốc giàu kinh nghiệm nhất nhất thời cũng không nghĩ ra cách.',
      },
      {
        zh: '这个工作日我忙极了，连喝一杯水的时间都没有。',
        pinyin: 'Zhège gōngzuòrì wǒ máng jí le, lián hē yì bēi shuǐ de shíjiān dōu méiyǒu.',
        vi: 'Ngày làm việc này tôi bận kinh khủng, ngay cả thời gian uống một cốc nước cũng không có.',
      },
      {
        zh: '会议结束以后，他连自己的笔记本电脑都忘在办公室里了。',
        pinyin: 'Huìyì jiéshù yǐhòu, tā lián zìjǐ de bǐjìběn diànnǎo dōu wàng zài bàngōngshì lǐ le.',
        vi: 'Sau khi cuộc họp kết thúc, anh ấy quên cả chiếc máy tính xách tay của mình trong văn phòng.',
      },
    ],
  },

  // =========================================================================
  // UNIT 13: Thời gian, Lịch trình & Kế hoạch (时间、安排与计划)
  // =========================================================================
  {
    id: 'g-13-1',
    unitId: 13,
    title: 'Phân biệt phó từ 才 (Muộn/Lâu/Ít) vs 就 (Sớm/Nhanh/Thuận lợi)',
    pattern: 'Chủ ngữ + [Thời gian / Số lượng] + 才 / 就 + Động từ',
    explanationVi:
      'Cặp phó từ trọng điểm số 1 của HSK 3! 就 nhấn mạnh người nói cảm thấy sự việc diễn ra SỚM, NHANH, DỄ DÀNG hoặc số lượng ÍT đã xong (được phép đi với 了 cuối câu). 才 nhấn mạnh sự việc diễn ra MUỘN, LÂU, KHÓ KHĂN hoặc phải chờ rất lâu mới xảy ra (cuối câu thường KHÔNG dùng 了).',
    vietnamesePitfall:
      'Sai lầm hay gặp nhất: thêm 了 vào cuối câu chữ 才 (sai: “*我等了半天，他十点才来了” → đúng: “他十点才来”). Còn với 就 thì dùng 了 tự nhiên: “他八点就来了”.',
    examples: [
      {
        zh: '平时他八点一刻就到公司了，今天怎么九点半才来？',
        pinyin: 'Píngshí tā bā diǎn yí kè jiù dào gōngsī le, jīntiān zěnme jiǔ diǎn bàn cái lái?',
        vi: 'Ngày thường 8 giờ 15 anh ấy đã tới công ty rồi, sao hôm nay 9 giờ rưỡi mới đến?',
      },
      {
        zh: '我在车站等了半天，公交车过了好久才慢慢开过来。',
        pinyin: 'Wǒ zài chēzhàn děng le bàntiān, gōngjiāochē guò le hǎojiǔ cái mànmàn kāi guòlái.',
        vi: 'Tôi đợi ở bến xe cả buổi, xe buýt qua rất lâu mới chầm chậm chạy tới.',
      },
      {
        zh: '听说后天马上就要放假了，大家心里早就开始打算周末去哪儿玩了。',
        pinyin: 'Tīngshuō hòutiān mǎshàng jiùyào fàngjià le, dàjiā xīnlǐ zǎo jiù kāishǐ dǎsuàn zhōumò qù nǎr wán le.',
        vi: 'Nghe nói ngày kia là sắp được nghỉ lễ ngay rồi, trong lòng mọi người đã sớm lên kế hoạch cuối tuần đi đâu chơi.',
      },
    ],
  },
  {
    id: 'g-13-2',
    unitId: 13,
    title: 'Phân biệt 刚 / 刚刚 (Phó từ) vs 刚才 (Danh từ thời gian)',
    pattern: '刚 / 刚刚: Chỉ đứng SAU chủ ngữ, TRƯỚC động từ  |  刚才: Đứng TRƯỚC hoặc SAU chủ ngữ, làm định ngữ được',
    explanationVi:
      '刚 / 刚刚 là PHÓ TỪ nghĩa là “vừa mới” (có thể chỉ vài giây hoặc vài tháng trước tùy góc nhìn người nói, VD: 刚毕业不久, 刚结婚一年). 刚才 là DANH TỪ chỉ thời gian, chỉ đúng khoảnh khắc “lúc nãy” (vài phút trước đây), có thể đứng đầu câu (刚才谁来了？), làm định ngữ (刚才那个人), và phủ định đặt trực tiếp sau nó (刚才没看见).',
    vietnamesePitfall:
      'Tuyệt đối KHÔNG đặt 刚 ở đầu câu trước chủ ngữ (sai: “*刚我回家”), KHÔNG nói “*刚那件事” và KHÔNG đặt 没 sau 刚 (“*我刚没去” là sai, phải nói “我刚才没去”).',
    examples: [
      {
        zh: '刚才谁给你打电话了？怎么打了半天？',
        pinyin: 'Gāngcái shéi gěi nǐ dǎ diànhuà le? Zěnme dǎ le bàntiān?',
        vi: 'Lúc nãy ai gọi điện cho bạn thế? Sao nói chuyện cả buổi vậy?',
      },
      {
        zh: '我刚刚从外地出差回来不久，还没习惯这里的天气。',
        pinyin: 'Wǒ gānggāng cóng wàidì chūchāi huílái bùjiǔ, hái méi xíguàn zhèlǐ de tiānqì.',
        vi: 'Tôi vừa mới đi công tác tỉnh ngoài về chưa lâu, vẫn chưa quen thời tiết ở đây.',
      },
      {
        zh: '他前年刚来北京的时候一句中文也不会说，后来慢慢就流利了。',
        pinyin: 'Tā qiánnián gāng lái Běijīng de shíhou yí jù Zhōngwén yě bú huì shuō, hòulái mànmàn jiù liúlì le.',
        vi: 'Năm kia lúc anh ấy vừa mới đến Bắc Kinh một câu tiếng Trung cũng không biết nói, sau này dần dần mới lưu loát.',
      },
    ],
  },
  {
    id: 'g-13-3',
    unitId: 13,
    title: 'Trình tự thời gian: 先…，再/然后…，最后… & 直到…才…',
    pattern: '先 + V1，再 / 然后 + V2，最后 + V3  |  直到 + Mốc thời gian/Sự việc + 才 + V',
    explanationVi:
      'Mẫu 先…再/然后…最后… sắp xếp các bước rõ ràng theo trình tự thời gian (dùng 再 cho kế hoạch chưa xảy ra, dùng 然后 cho cả quá khứ lẫn tương lai). Cấu trúc 直到…才… (“mãi cho đến tận… mới…”) nhấn mạnh sự việc kéo dài hoặc trì hoãn tới mốc muộn.',
    vietnamesePitfall:
      'Phân biệt 以前/以后 (có thể gắn sau một mốc thời gian hoặc động từ: 放假以前, 吃饭以后) với 后来 (chỉ dùng độc lập ở vế sau để kể chuyện ĐÃ XẢY RA trong quá khứ, không dùng cho tương lai).',
    examples: [
      {
        zh: '周末我打算先打扫屋子，然后去超市买菜，最后在家看一部电影。',
        pinyin: 'Zhōumò wǒ dǎsuàn xiān dǎsǎo wūzi, ránhòu qù chāoshì mǎicài, zuìhòu zài jiā kàn yí bù diànyǐng.',
        vi: 'Cuối tuần tôi định dọn phòng trước, sau đó đi siêu thị mua thức ăn, cuối cùng ở nhà xem một bộ phim.',
      },
      {
        zh: '前天晚上我一直复习，直到半夜十二点才睡觉。',
        pinyin: 'Qiántiān wǎnshang wǒ yìzhí fùxí, zhídào bànyè shí’èr diǎn cái shuìjiào.',
        vi: 'Tối hôm kia tôi ôn bài liên tục, mãi đến tận 12 giờ đêm mới đi ngủ.',
      },
      {
        zh: '以前我总是迟到，后来养成了早起的习惯，最近一次也没迟到过。',
        pinyin: 'Yǐqián wǒ zǒngshì chídào, hòulái yǎngchéng le zǎoqǐ de xíguàn, zuìjìn yí cì yě méi chídàoguo.',
        vi: 'Trước đây tôi lúc nào cũng đi muộn, sau này rèn được thói quen dậy sớm, dạo gần đây chưa trễ lần nào.',
      },
    ],
  },

  // =========================================================================
  // UNIT 14: Giao tiếp, Ứng xử & Lịch sự (交际、礼貌与沟通)
  // =========================================================================
  {
    id: 'g-14-1',
    unitId: 14,
    title: 'Động từ ly hợp tương tác: 跟 / 和 + Người + 见面 / 聊天儿',
    pattern: 'A + 跟 / 和 + B + 见面 / 聊天儿 / 对话  (Có thể chèn số lượng/thời lượng: 见了一次面、聊了一会儿天儿)',
    explanationVi:
      '见面 (gặp mặt) và 聊天儿 (trò chuyện) đều là động từ ly hợp có sẵn tân ngữ (面, 天儿), vì vậy KHÔNG bao giờ đặt tên người phía sau chúng. Muốn nói gặp ai hay trò chuyện với ai, BẮT BUỘC dùng giới từ 跟 hoặc 和 đưa người đó lên trước động từ.',
    vietnamesePitfall:
      'Hai lỗi sai kinh điển nhất trong giao tiếp của người Việt: “*我明天见面他” và “*我喜欢聊天儿朋友”. Sửa chuẩn thành: “我明天跟他见面” và “我喜欢和朋友聊天儿”.',
    examples: [
      {
        zh: '好久不见了，周末咱们找个安静的咖啡馆见一次面吧！',
        pinyin: 'Hǎojiǔ bú jiàn le, zhōumò zánmen zhǎo gè ānjìng de kāfēiguǎn jiàn yí cì miàn ba!',
        vi: 'Lâu lắm không gặp rồi, cuối tuần chúng mình tìm quán cà phê yên tĩnh gặp nhau một bữa nhé!',
      },
      {
        zh: '我和老朋友聊了两个小时天儿，互相了解了不少近况。',
        pinyin: 'Wǒ hé lǎo péngyou liáo le liǎng gè xiǎoshí tiānr, hùxiāng liǎojiě le bùshǎo jìnkuàng.',
        vi: 'Tôi và người bạn cũ trò chuyện suốt hai tiếng đồng hồ, hiểu thêm khá nhiều về tình hình gần đây của nhau.',
      },
      {
        zh: '你认得刚才跟你对话的那位老师吗？他看起来很面熟。',
        pinyin: 'Nǐ rènde gāngcái gēn nǐ duìhuà de nà wèi lǎoshī ma? Tā kànqǐlái hěn miànshú.',
        vi: 'Bạn có nhận ra vị thầy giáo vừa nói chuyện với bạn lúc nãy không? Thầy trông quen mặt lắm.',
      },
    ],
  },
  {
    id: 'g-14-2',
    unitId: 14,
    title: 'Phân biệt 又 (Đã lặp lại / Đồng thời) vs 再 (Sẽ lặp lại trong tương lai)',
    pattern: 'Đã xảy ra lại: 又 + V (+ 了)  |  Chưa xảy ra, sẽ làm lại: 再 + V  |  Vừa… vừa…: 又 + Adj1 + 又 + Adj2',
    explanationVi:
      'Cả 又 và 再 đều dịch là “lại / nữa”, nhưng ranh giới thời gian cực kỳ rõ ràng: 又 dùng cho hành động ĐÃ lặp lại rồi (hoặc lặp theo quy luật tất yếu ngày mai lại đến), còn 再 dùng cho hành động CHƯA xảy ra, sẽ làm lại trong tương lai (lời mời, kế hoạch, mệnh lệnh). Ngoài ra, 又…又… dùng để nối 2 tính chất song song.',
    vietnamesePitfall:
      'Người Việt hay nói “*明天我又来” khi hẹn lần sau đến lại (sai! Vì ngày mai là dự định chủ quan tương lai, phải dùng 再: “明天我再来”). Ngược lại, khi kể “Hôm qua gặp, hôm nay lại gặp rồi”, bắt buộc dùng 又: “今天又遇见他了”.',
    examples: [
      {
        zh: '真巧！昨天在图书馆刚遇见他，今天在街上又遇到了。',
        pinyin: 'Zhēn qiǎo! Zuótiān zài túshūguǎn gāng yùjiàn tā, jīntiān zài jiēshàng yòu yùdào le.',
        vi: 'Trùng hợp thật! Hôm qua vừa gặp anh ấy ở thư viện, hôm nay ngoài phố lại chạm mặt rồi.',
      },
      {
        zh: '今天时间不早了，咱们改天再约时间好好聊吧。',
        pinyin: 'Jīntiān shíjiān bù zǎo le, zánmen gǎitiān zài yuē shíjiān hǎohǎo liáo ba.',
        vi: 'Hôm nay muộn rồi, hôm khác chúng mình lại hẹn thời gian trò chuyện kỹ nhé.',
      },
      {
        zh: '糟糕，我又忘记回答王老师的邮件了，得马上回复！',
        pinyin: 'Zāogāo, wǒ yòu wàngjì huídá Wáng lǎoshī de yóujiàn le, děi mǎshàng huífù!',
        vi: 'Chết rồi, tôi lại quên trả lời email của thầy Vương rồi, phải hồi âm ngay mới được!',
      },
    ],
  },
  {
    id: 'g-14-3',
    unitId: 14,
    title: 'Hỏi cách xử lý 怎么办 vs Đánh giá 怎样 & Cấu trúc 受到 + Danh từ',
    pattern: '……，怎么办？ (Làm sao bây giờ?)  |  ……怎样？ (Như thế nào?)  |  受到 + 欢迎 / 帮助 / 影响',
    explanationVi:
      '怎么办 dùng để hỏi cách giải quyết khi gặp rắc rối hoặc tình huống khó xử. 怎样 là cách nói hơi trang trọng của 怎么样 (hỏi tình trạng, tính chất, cách thức). Động từ 受到 (“nhận được / chịu sự…”) thường đi với danh từ trừu tượng hai âm tiết như 欢迎 (hoan nghênh), 帮助 (giúp đỡ), 影响 (ảnh hưởng).',
    vietnamesePitfall:
      'Chú ý không dùng 受到 cho đồ vật cụ thể (sai: “*我受到你的礼物” — đồ vật cụ thể phải dùng 收到!). Ghi nhớ mẹo: 收到 = nhận đồ vật (thư, quà, tiền); 受到 = nhận tác động trừu tượng (hoan nghênh, giúp đỡ, ảnh hưởng).',
    examples: [
      {
        zh: '如果明天开会的时候经理不同意我们的方案，那怎么办？',
        pinyin: 'Rúguǒ míngtiān kāihuì de shíhou jīnglǐ bù tóngyì wǒmen de fāng’àn, nà zěnme bàn?',
        vi: 'Nếu lúc họp ngày mai giám đốc không đồng ý phương án của chúng ta thì biết làm sao bây giờ?',
      },
      {
        zh: '这位新老师讲课风趣幽默，在学校里非常受到大家的欢迎。',
        pinyin: 'Zhè wèi xīn lǎoshī jiǎngkè fēngqù yōumò, zài xuéxiào lǐ fēicháng shòudào dàjiā de huānyíng.',
        vi: 'Thầy giáo mới này giảng bài dí dỏm hài hước, rất được mọi người trong trường chào đón.',
      },
      {
        zh: '我非常愿意帮助你，相信只要注意沟通方式，无论怎样的问题都能解决。',
        pinyin: 'Wǒ fēicháng yuànyì bāngzhù nǐ, xiāngxìn zhǐyào zhùyì gōutōng fāngshì, wúlùn zěnyàng de wèntí dōu néng jiějué.',
        vi: 'Tôi rất sẵn lòng giúp bạn, tin rằng chỉ cần chú ý cách giao tiếp thì vấn đề thế nào cũng giải quyết được.',
      },
    ],
  },

  // =========================================================================
  // UNIT 15: Công nghệ, Truyền thông & Tin tức (科技、网络与信息)
  // =========================================================================
  {
    id: 'g-15-1',
    unitId: 15,
    title: 'Phủ định tuyệt đối: 一 + Lượng từ + (Danh từ) + 也/都 + 不/没 + V',
    pattern: 'Chủ ngữ + 一 + Lượng từ + (Danh từ) + 也 / 都 + 不 / 没 + Động từ',
    explanationVi:
      'Cấu trúc nhấn mạnh sự phủ định tuyệt đối (“một cái/người/lần… cũng không…”). Lượng từ đi sau 一 phải khớp với danh từ (一封邮件, 一张报纸, 一条新闻, 一个电话, 一声). Có thể đưa cả cụm “一 + Lượng từ + Danh từ” lên trước động từ như tân ngữ đảo.',
    vietnamesePitfall:
      'Người Việt hay dịch thẳng thứ tự tiếng Việt “tôi không nhận được một email nào” thành “*我没收到一封邮件” (câu này nghe rất gượng, chưa tự nhiên). Phải đảo lên trước và thêm 也/都: “我一封邮件也没收到”.',
    examples: [
      {
        zh: '我检查了半天邮箱，一封来自公司的新邮件也没收到。',
        pinyin: 'Wǒ jiǎnchá le bàntiān yóuxiāng, yì fēng láizì gōngsī de xīn yóujiàn yě méi shōudào.',
        vi: 'Tôi kiểm tra hộp thư cả buổi rồi, một bức email mới nào từ công ty cũng chẳng nhận được.',
      },
      {
        zh: '手机关机了一整天，我一个电话也没接，一条新闻也没看。',
        pinyin: 'Shǒujī guānjī le yì zhěng tiān, wǒ yí gè diànhuà yě méi jiē, yì tiáo xīnwén yě méi kàn.',
        vi: 'Điện thoại tắt nguồn suốt cả ngày, tôi một cuộc gọi cũng không nghe, một bản tin cũng không đọc.',
      },
      {
        zh: '耳机坏了以后，一点儿声音也听不见了。',
        pinyin: 'Ěrjī huài le yǐhòu, yìdiǎnr shēngyīn yě tīng bu jiàn le.',
        vi: 'Sau khi tai nghe bị hỏng, một chút âm thanh cũng không nghe thấy nữa.',
      },
    ],
  },
  {
    id: 'g-15-2',
    unitId: 15,
    title: 'Dẫn nguồn thông tin với 听说 (Nghe nói) và 关注 (Theo dõi/Quan tâm)',
    pattern: '听说 + Mệnh đề thông tin  |  Chủ ngữ + 关注 + Tin tức / Vấn đề / Tài khoản',
    explanationVi:
      '听说 đặt ở đầu câu (hoặc sau chủ ngữ) để giới thiệu thông tin gián tiếp nghe được từ người khác, báo chí hay mạng xã hội (“nghe nói rằng…”). Động từ 关注 trong thời đại số vừa nghĩa là “quan tâm theo dõi tin tức/vấn đề”, vừa nghĩa là “follow” một trang web hay tài khoản.',
    vietnamesePitfall:
      'Đừng dùng 听说 để nói “tôi nghe thấy tiếng ai đó” (nghe thấy âm thanh phải dùng 听见 / 听到!). 听说 chỉ dùng cho thông tin, tin đồn, tin tức truyền miệng hoặc đọc được.',
    examples: [
      {
        zh: '听说那个学习网站最近推出了很多免费的电子书和在线词典。',
        pinyin: 'Tīngshuō nàge xuéxí wǎngzhàn zuìjìn tuīchū le hěn duō miǎnfèi de diànzǐshū hé zàixiàn cídiǎn.',
        vi: 'Nghe nói trang web học tập kia gần đây ra mắt rất nhiều sách điện tử và từ điển trực tuyến miễn phí.',
      },
      {
        zh: '爷爷虽然不上网，但每天早上都看报纸，非常关注国内外的新闻。',
        pinyin: 'Yéye suīrán bú shàngwǎng, dàn měitiān zǎoshang dōu kàn bàozhǐ, fēicháng guānzhù guónèi-wài de xīnwén.',
        vi: 'Ông nội tuy không lên mạng, nhưng sáng nào cũng đọc báo, rất quan tâm tin tức trong và ngoài nước.',
      },
      {
        zh: '听说你换了新的手机号码，快发给我记在笔记本上吧。',
        pinyin: 'Tīngshuō nǐ huàn le xīn de shǒujī hàomǎ, kuài fā gěi wǒ jì zài bǐjìběn shàng ba.',
        vi: 'Nghe nói bạn đổi số điện thoại mới rồi, mau gửi cho tôi ghi vào sổ tay đi.',
      },
    ],
  },
  {
    id: 'g-15-3',
    unitId: 15,
    title: 'Bổ ngữ kết quả 着 (zháo) & Cặp động từ gửi/nhận 发给 – 接',
    pattern: 'V + 着 (zháo) = đạt được mục đích (找着、买着、睡着)  |  V + 不着 = không đạt được  |  发给 + Ai + Gì',
    explanationVi:
      'Khi đứng sau động từ như một bổ ngữ kết quả, chữ 着 đọc là zháo (khác với trợ từ zhe!), diễn tả hành động đã chạm tới mục tiêu (找着 = tìm thấy, 睡着 = ngủ thiếp đi, 接不着 = không bắt/đón được). Động từ 发 (gửi tin/email) kết hợp 给 để chỉ người nhận: 发给你一封信.',
    vietnamesePitfall:
      'Hay nhầm phát âm và cách dùng của 着 (zhe = trạng thái duy trì: 开着机) với 着 (zháo = kết quả đạt được: 找着字典了, 睡不着). Khi đứng sau 不 trong bổ ngữ khả năng (V不着), luôn đọc zháo!',
    examples: [
      {
        zh: '我的词典和字典找了半天都没找着，只好先在手机上查了。',
        pinyin: 'Wǒ de cídiǎn hé zìdiǎn zhǎo le bàntiān dōu méi zhǎozháo, zhǐhǎo xiān zài shǒujī shàng chá le.',
        vi: 'Từ điển của tôi tìm cả buổi chẳng thấy đâu, đành tra tạm trên điện thoại trước vậy.',
      },
      {
        zh: '电脑刚刚开机，我这就把整理好的资料发给你的邮箱。',
        pinyin: 'Diànnǎo gānggāng kāijī, wǒ zhè jiù bǎ zhěnglǐ hǎo de zīliào fā gěi nǐ de yóuxiāng.',
        vi: 'Máy tính vừa mới bật nguồn xong, tôi gửi ngay tài liệu đã tổng hợp vào hòm thư của bạn đây.',
      },
      {
        zh: '昨晚外面的声音太吵了，我戴着耳机也一直睡不着。',
        pinyin: 'Zuówǎn wàimiàn de shēngyīn tài chǎo le, wǒ dàizhe ěrjī yě yìzhí shuì bu zháo.',
        vi: 'Tối qua âm thanh bên ngoài ồn quá, tôi đeo tai nghe rồi mà mãi vẫn không ngủ được.',
      },
    ],
  },

  // =========================================================================
  // UNIT 16: Động từ hành động & Tương tác cốt lõi (核心动作与变化)
  // =========================================================================
  {
    id: 'g-16-1',
    unitId: 16,
    title: 'Câu chữ 把 (把字句: Xử lý, tác động làm thay đổi đối tượng)',
    pattern: 'Chủ ngữ + [Phủ định / Năng nguyện] + 把 + Tân ngữ xác định + Động từ + Thành phần khác (了/着/Bổ ngữ/Lặp V)',
    explanationVi:
      'Câu chữ 把 là ngữ pháp trụ cột nhất của HSK 3, dùng để nhấn mạnh chủ ngữ xử lý, di chuyển hoặc làm thay đổi trạng thái của một tân ngữ XÁC ĐỊNH. Có 3 quy tắc sống còn: (1) Tân ngữ sau 把 phải xác định (这/那/我的…); (2) Sau động từ KHÔNG được để trơ một âm tiết, phải có thêm 了, bổ ngữ kết quả/xu hướng hoặc nơi chốn (放在桌子上, 变成红色); (3) Phủ định 不/没 và năng nguyện 想/要/应该 phải đặt TRƯỚC 把.',
    vietnamesePitfall:
      'Hai lỗi sai mất điểm nhiều nhất trong bài thi viết HSK 3: (1) Quên thành phần sau động từ (“*我把书放” → sai, phải là “我把书放在桌子上”); (2) Đặt phủ định sau 把 (“*我把杯子没打破” → sai, phải là “我没把杯子打破”).',
    examples: [
      {
        zh: '请你把这几张照片放进信封里，别不小心弄丢了。',
        pinyin: 'Qǐng nǐ bǎ zhè jǐ zhāng zhàopiàn fàngjìn xìnfēng lǐ, bié bù xiǎoxīn nòngdiū le.',
        vi: 'Phiền bạn bỏ mấy tấm ảnh này vào trong phong bì, đừng vô ý làm mất nhé.',
      },
      {
        zh: '我们应该把工作和生活分开，这样效率才会更高。',
        pinyin: 'Wǒmen yīnggāi bǎ gōngzuò hé shēnghuó fēnkāi, zhèyàng xiàolǜ cái huì gèng gāo.',
        vi: 'Chúng ta nên tách bạch công việc và đời sống, như vậy hiệu suất mới cao hơn.',
      },
      {
        zh: '这几年的快速发展，已经把那个安静的小村子变成了一座现代化城市。',
        pinyin: 'Zhè jǐ nián de kuàisù fāzhǎn, yǐjīng bǎ nàge ānjìng de xiǎo cūnzi biànchéng le yí zuò xiàndàihuà chéngshì.',
        vi: 'Sự phát triển nhanh chóng vài năm nay đã biến ngôi làng nhỏ yên tĩnh đó thành một thành phố hiện đại.',
      },
    ],
  },
  {
    id: 'g-16-2',
    unitId: 16,
    title: 'Câu bị động chữ 被 (被字句)',
    pattern: 'Đối tượng chịu tác động + [Phủ định / Năng nguyện] + 被 (+ Tác nhân) + Động từ + Thành phần khác',
    explanationVi:
      'Diễn tả chủ ngữ chịu tác động từ bên ngoài (thường dùng khi kết quả ngoài ý muốn hoặc bất lợi, như bị mất, bị lấy đi, bị phát hiện). Tác nhân gây hành động sau 被 có thể lược bỏ nếu không rõ hoặc không cần nêu (nhưng với 叫/让 trong khẩu ngữ thì BẮT BUỘC có tác nhân). Giống câu chữ 把, sau động từ phải có thành phần khác và phó từ phủ định đặt TRƯỚC 被.',
    vietnamesePitfall:
      'Không dùng 被 một cách máy móc cho mọi câu có chữ “được/bị” trong tiếng Việt (ví dụ “tôi bị ốm” nói 我生病了, KHÔNG nói “*我被生病”). Ngoài ra, khi dùng 没/不 phủ định phải đặt TRƯỚC 被: “东西没被人拿走”.',
    examples: [
      {
        zh: '糟糕，我带出门的钱包不见了，是不是在地铁上被人偷走了？',
        pinyin: 'Zāogāo, wǒ dài chūmén de qiánbāo bújiàn le, shì bu shì zài dìtiě shàng bèi rén tōuzǒu le?',
        vi: 'Chết rồi, chiếc ví tôi mang ra ngoài biến mất rồi, có phải bị ai móc mất trên tàu điện ngầm không?',
      },
      {
        zh: '这个秘密藏了很久，最后还是被细心的同事发现了。',
        pinyin: 'Zhège mìmì cáng le hěn jiǔ, zuìhòu háishì bèi xìxīn de tóngshì fāxiàn le.',
        vi: 'Bí mật này giấu đã lâu lắm rồi, cuối cùng vẫn bị người đồng nghiệp tinh ý phát hiện ra.',
      },
      {
        zh: '那张画纸不小心被风吹到地上了，快捡起来吧。',
        pinyin: 'Nà zhāng huàzhǐ bù xiǎoxīn bèi fēng chuīdào dìshàng le, kuài jiǎn qǐlái ba.',
        vi: 'Tờ giấy vẽ kia vô tình bị gió thổi rơi xuống đất rồi, mau nhặt lên đi.',
      },
    ],
  },
  {
    id: 'g-16-3',
    unitId: 16,
    title: 'Bổ ngữ tần suất 遍 vs 次 & Nghĩa mở rộng của 起来 / 出来 / 下去',
    pattern: 'V + Số + 遍 (từ đầu đến cuối) / 次 (số lần chung)  |  V + 起来 (bắt đầu/đánh giá) / 出来 (nhận ra) / 下去 (tiếp tục)',
    explanationVi:
      '遍 nhấn mạnh quá trình trọn vẹn TỪ ĐẦU ĐẾN CUỐI (读一遍课文, 查两遍), còn 次 chỉ đếm số lần nói chung (去过三次). Nghĩa mở rộng của bổ ngữ xu hướng kép rất hay thi: 起来 (bắt đầu và tiếp diễn: 笑起来; hoặc đánh giá cảm giác: 看起来, 听起来), 出来 (tạo ra/nhận ra từ ẩn sang hiện: 看出来, 想出来), 下去 (tiếp tục làm việc đang làm: 坚持下去, 说下去).',
    vietnamesePitfall:
      'Đừng dùng 遍 cho các hành động không có quá trình đầu–cuối rõ rệt như 去, 来, 见面 (sai: “*我去过一遍北京” → phải là “我去过一次北京”). Với 课文, 电影, 歌, 查 thì dùng 遍 cực kỳ chuẩn!',
    examples: [
      {
        zh: '这篇课文我认真读了三遍，还查了两遍生词，现在完全懂了。',
        pinyin: 'Zhè piān kèwén wǒ rènzhēn dú le sān biàn, hái chá le liǎng biàn shēngcí, xiànzài wánquán dǒng le.',
        vi: 'Bài khóa này tôi đã đọc kỹ ba lượt từ đầu đến cuối, còn tra hai lượt từ mới, giờ hiểu hoàn toàn rồi.',
      },
      {
        zh: '他刚才试着用新办法做了一下，结果发现事情很快好起来了。',
        pinyin: 'Tā gāngcái shìzhe yòng xīn bànfǎ zuò le yíxià, jiéguǒ fāxiàn shìqing hěn kuài hǎo qǐlái le.',
        vi: 'Lúc nãy anh ấy thử làm theo cách mới, kết quả phát hiện mọi việc nhanh chóng khởi sắc lên.',
      },
      {
        zh: '发生这么大的变化，你一定看出来她心里其实很难过吧？',
        pinyin: 'Fāshēng zhème dà de biànhuà, nǐ yídìng kàn chūlái tā xīnlǐ qíshí hěn nánguò ba?',
        vi: 'Xảy ra thay đổi lớn như vậy, chắc bạn cũng nhìn ra được trong lòng cô ấy thực ra rất buồn đúng không?',
      },
    ],
  },

  // =========================================================================
  // UNIT 17: Miêu tả Trạng thái, Mức độ & Đánh giá (状态描写与程度评价)
  // =========================================================================
  {
    id: 'g-17-1',
    unitId: 17,
    title: 'Câu so sánh bằng: A 跟/和 B (+ 不) 一样 (+ Adj) & A 像 B 一样',
    pattern: 'A + 跟 / 和 + B + (不)一样 (+ Tính từ)  |  A + 像 + B + 一样 (+ Tính từ / Động từ)',
    explanationVi:
      'Dùng để so sánh sự giống nhau hoặc khác nhau giữa hai đối tượng. Khi thêm tính từ phía sau 一样 (VD: 一样大, 一样方便), nghĩa là giống nhau ở phương diện đó. Phủ định: A 跟 B 不一样 (+ Adj). Dùng 像…一样 khi muốn ví von “A giống như B vậy”.',
    vietnamesePitfall:
      'Không được nói “*A 一样 B” như thứ tự tiếng Việt “A giống B” (sai!). Phải đặt B sau 跟/和 rồi kết thúc bằng 一样: “A 跟 B 一样”. Nếu phủ định có tính từ, đặt 不 trước 一样 (“不一样大”), không đặt sau 一样.',
    examples: [
      {
        zh: '这两个箱子的大小看起来跟商店里卖的一样，但其实质量不同。',
        pinyin: 'Zhè liǎng gè xiāngzi de dàxiǎo kànqǐlái gēn shāngdiàn lǐ mài de yíyàng, dàn qíshí zhìliàng bù tóng.',
        vi: 'Kích cỡ hai chiếc vali này trông giống hệt loại bán ở cửa hàng, nhưng thực ra chất lượng lại khác nhau.',
      },
      {
        zh: '现在用手机买票和去窗口买不一样，手机买票方便多了。',
        pinyin: 'Xiànzài yòng shǒujī mǎipiào hé qù chuāngkǒu mǎi bù yíyàng, shǒujī mǎipiào fāngbiàn duō le.',
        vi: 'Bây giờ mua vé bằng điện thoại khác với ra quầy mua, mua bằng điện thoại tiện lợi hơn nhiều.',
      },
      {
        zh: '这个常用词的用法其实像你想象的一样简单，一点儿也不难。',
        pinyin: 'Zhège chángyòngcí de yòngfǎ qíshí xiàng nǐ xiǎngxiàng de yíyàng jiǎndān, yìdiǎnr yě bù nán.',
        vi: 'Cách dùng của từ thông dụng này thực ra đơn giản y như bạn tưởng tượng, chẳng khó chút nào.',
      },
    ],
  },
  {
    id: 'g-17-2',
    unitId: 17,
    title: 'Biểu đạt mức độ cao: Adj + 极了, 挺 + Adj + 的 & 特别',
    pattern: 'Tính từ / Động từ tâm lý + 极了  |  挺 + Tính từ + 的  |  特别 + Tính từ / Động từ tâm lý',
    explanationVi:
      'Ba cách diễn đạt mức độ cao cực kỳ tự nhiên trong tiếng Trung: 极了 đứng SAU tính từ biểu thị mức độ tột đỉnh (“vô cùng, cực kỳ”); 挺…的 mang sắc thái khẩu ngữ thân mật (“khá là, rất là…”); 特别 đứng trước tính từ/động từ tâm lý nghĩa là “đặc biệt, cực kỳ”.',
    vietnamesePitfall:
      'Chú ý vị trí ngược nhau: 挺 và 特别 đứng TRƯỚC tính từ, còn 极了 luôn đứng SAU tính từ và KHÔNG dùng chung với 很 (sai: “*很方便极了” → đúng: “方便极了”). Với 挺 + Adj, cuối cụm thường đi kèm chữ 的 (挺清楚的).',
    examples: [
      {
        zh: '这本工具书里的常见例句写得清楚极了，对复习特别有用。',
        pinyin: 'Zhè běn gōngjùshū lǐ de chángjiàn lìjù xiě de qīngchu jí le, duì fùxí tèbié yǒuyòng.',
        vi: 'Các câu ví dụ thường gặp trong cuốn sách tra cứu này viết rõ ràng vô cùng, cực kỳ hữu ích cho việc ôn tập.',
      },
      {
        zh: '这道题看起来挺复杂的，其实只要明白规律就挺容易的。',
        pinyin: 'Zhè dào tí kànqǐlái tǐng fùzá de, qíshí zhǐyào míngbai guīlǜ jiù tǐng róngyì de.',
        vi: 'Câu hỏi này trông khá phức tạp, thực ra chỉ cần hiểu quy luật thì rất dễ.',
      },
      {
        zh: '奇怪极了！刚才天气还挺好的，怎么突然下起大雨来了？',
        pinyin: 'Qíguài jí le! Gāngcái tiānqì hái tǐng hǎo de, zěnme tūrán xiàqǐ dàyǔ lái le?',
        vi: 'Lạ quá đi mất! Lúc nãy trời vẫn còn khá đẹp, sao bỗng nhiên đổ mưa to thế?',
      },
    ],
  },
  {
    id: 'g-17-3',
    unitId: 17,
    title: 'Ước lượng 差不多 & 差 + Số lượng + 就… & Phủ định một phần (不都 / 并不是)',
    pattern: '差不多 (+ Số lượng / Adj)  |  差 + Số lượng (+ 就…)  |  不都 + V (không phải tất cả đều) vs 都 + 不 + V (tất cả đều không)',
    explanationVi:
      '差不多 làm tính từ (gần giống nhau, xấp xỉ) hoặc phó từ đứng trước số lượng/động từ (khoảng chừng). 差 + số lượng chỉ sự thiếu hụt so với mốc (差五分钟八点 = 8 giờ kém 5). Đặc biệt chú ý vị trí 不 và 都: 不都 = phủ định MỘT PHẦN (“không phải tất cả đều…”), còn 都不 = phủ định TOÀN BỘ (“tất cả đều không…”).',
    vietnamesePitfall:
      'Rất nhiều học viên nhầm “都不” với “不都”! Ví dụ: “这些词不都常用” = Mấy từ này KHÔNG PHẢI TẤT CẢ đều hay dùng (có từ dùng, có từ không); còn “这些词都不常用” = Cả đám từ này ĐỀU KHÔNG hay dùng.',
    examples: [
      {
        zh: '我和他学中文的时间差不多，但他的口语比我流利得多。',
        pinyin: 'Wǒ hé tā xué Zhōngwén de shíjiān chàbuduō, dàn tā de kǒuyǔ bǐ wǒ liúlì de duō.',
        vi: 'Thời gian tôi và anh ấy học tiếng Trung xấp xỉ nhau, nhưng khẩu ngữ của anh ấy lưu loát hơn tôi nhiều.',
      },
      {
        zh: '差十分钟就到八点了，再不出门的话肯定不行。',
        pinyin: 'Chà shí fēnzhōng jiù dào bā diǎn le, zài bù chūmén dehuà kěndìng bùxíng.',
        vi: 'Chỉ còn mười phút nữa là tám giờ rồi, nếu không ra khỏi nhà ngay chắc chắn không kịp đâu.',
      },
      {
        zh: '网络上的好多信息并不都准确，我们一般要多查几个来源才行。',
        pinyin: 'Wǎngluò shàng de hǎoduō xìnxī bìng bù dōu zhǔnquè, wǒmen yìbān yào duō chá jǐ gè láiyuán cái xíng.',
        vi: 'Rất nhiều thông tin trên mạng không phải cái nào cũng chính xác, chúng ta thông thường phải kiểm tra nhiều nguồn mới được.',
      },
    ],
  },

  // =========================================================================
  // UNIT 18: Liên từ, Phó từ & Lập luận câu phức (连词、副词与逻辑表达)
  // =========================================================================
  {
    id: 'g-18-1',
    unitId: 18,
    title: 'Câu tăng tiến 不但…，而且… & Tương quan 越…越… / 更',
    pattern: '不但 + Vế 1，而且 + Vế 2  |  越 + A (Động từ/Adj)，越 + B (Adj/Động từ)',
    explanationVi:
      '不但…而且… (“không những… mà còn…”) nối hai vế tăng dần mức độ. Quy tắc vị trí chủ ngữ quan trọng: nếu 2 vế CÙNG chủ ngữ thì đặt chủ ngữ TRƯỚC 不但 (他不但聪明，而且努力); nếu KHÁC chủ ngữ thì đặt 不但 trước chủ ngữ 1 (不但他会，而且我也会). Cấu trúc 越 A 越 B diễn tả B biến đổi tỷ lệ thuận theo A (“càng A càng B”).',
    vietnamesePitfall:
      'Lỗi sai vị trí chủ ngữ trong 不但…而且… cực kỳ hay ra đề thi HSK 3: cùng một chủ ngữ mà đặt 不但 ra đầu câu (“*不但他会说中文，而且会写汉字”) là SAI ngữ pháp, phải đưa 他 lên trước 不但!',
    examples: [
      {
        zh: '这家饭馆不但菜做得好吃，而且价格更便宜，服务也热情。',
        pinyin: 'Zhè jiā fànguǎn búdàn cài zuò de hǎochī, érqiě jiàgé gèng piányi, fúwù yě rèqíng.',
        vi: 'Quán ăn này không những nấu ngon, mà giá cả còn rẻ hơn, phục vụ cũng nhiệt tình nữa.',
      },
      {
        zh: '汉语你越练习就越觉得有意思，口语也会说得更自然。',
        pinyin: 'Hànyǔ nǐ yuè liànxí jiù yuè juéde yǒuyìsi, kǒuyǔ yě huì shuō de gèng zìrán.',
        vi: 'Tiếng Trung bạn càng luyện tập sẽ càng thấy thú vị, nói chuyện cũng sẽ tự nhiên hơn.',
      },
      {
        zh: '外面的雨越下越大，看来我们只能等雨小一点儿然后再走了。',
        pinyin: 'Wàimiàn de yǔ yuè xià yuè dà, kànlái wǒmen zhǐ néng děng yǔ xiǎo yìdiǎnr ránhòu zài zǒu le.',
        vi: 'Mưa bên ngoài càng rơi càng to, xem ra chúng ta chỉ đành đợi mưa ngớt chút rồi mới đi thôi.',
      },
    ],
  },
  {
    id: 'g-18-2',
    unitId: 18,
    title: 'Câu điều kiện: 如果…(的话)，就… & Phân biệt 只要…就… vs 只有…才…',
    pattern: 'Giả thiết: 如果…(的话)，就…  |  Điều kiện ĐỦ: 只要…，就…  |  Điều kiện CẦN DUY NHẤT: 只有…，才…',
    explanationVi:
      '如果…(的话)，就… đưa ra giả thiết (“nếu như… thì…”). Hai cặp điều kiện hay thi nhất HSK 3: 只要…就… (“chỉ cần… là sẽ…”, nhấn mạnh điều kiện đủ, dễ đạt); 只有…才… (“chỉ có… thì mới…”, nhấn mạnh điều kiện duy nhất bắt buộc, thiếu nó thì không thể).',
    vietnamesePitfall:
      'Tuyệt đối KHÔNG ghép chéo cặp liên từ! Sai: “*只要努力，才成功” hoặc “*只有认真，就通过”. Nhớ ghép cố định như một cặp khóa: 只要 ↔ 就, 只有 ↔ 才!',
    examples: [
      {
        zh: '如果你明天有时间的话，就来参加我们的周末聚会吧。',
        pinyin: 'Rúguǒ nǐ míngtiān yǒu shíjiān dehuà, jiù lái cānjiā wǒmen de zhōumò jùhuì ba.',
        vi: 'Nếu ngày mai bạn có thời gian thì đến tham gia buổi tụ tập cuối tuần của chúng tôi nhé.',
      },
      {
        zh: '只要每天坚持复习半个小时，你的中文水平就会提高得很快。',
        pinyin: 'Zhǐyào měitiān jiānchí fùxí bàn gè xiǎoshí, nǐ de Zhōngwén shuǐpíng jiù huì tígāo de hěn kuài.',
        vi: 'Chỉ cần mỗi ngày kiên trì ôn tập nửa tiếng, trình độ tiếng Trung của bạn sẽ tiến bộ rất nhanh.',
      },
      {
        zh: '只有真正找到问题的原因，我们才能彻底解决这个难题。',
        pinyin: 'Zhǐyǒu zhēnzhèng zhǎodào wèntí de yuányīn, wǒmen cái néng chèdǐ jiějué zhège nántí.',
        vi: 'Chỉ có thực sự tìm ra nguyên nhân của vấn đề, chúng ta mới có thể giải quyết triệt để bài toán khó này.',
      },
    ],
  },
  {
    id: 'g-18-3',
    unitId: 18,
    title: 'Phân biệt phó từ tần suất: 常常 / 常 vs 总是 / 总 vs 一直',
    pattern: '常常 (thường xuyên, có ngoại lệ)  |  总是 (lúc nào cũng vậy, không đổi)  |  一直 (liên tục không ngừng)',
    explanationVi:
      '常常 / 常 diễn tả tần suất cao nhưng không phải lúc nào cũng vậy (phủ định là 不常). 总是 / 总 nhấn mạnh sự lặp lại hầu như không có ngoại lệ (“lúc nào cũng…”), hay dùng khi phàn nàn hoặc tả thói quen cố hữu. 一直 nhấn mạnh hành động hoặc trạng thái duy trì LIÊN TỤC suốt một quãng thời gian không bị ngắt quãng.',
    vietnamesePitfall:
      'Đừng dùng 一直 cho hành động lặp đi lặp lại có ngắt quãng (ví dụ “tôi thường xuyên đi ăn nhà hàng đó” phải nói “我常常去那家饭馆”, không nói “*我一直去那家饭馆” vì bạn không ngồi lì trong quán suốt ngày!).',
    examples: [
      {
        zh: '他平时常常去图书馆看书，可是最近因为太忙，几乎没时间去。',
        pinyin: 'Tā píngshí chángcháng qù túshūguǎn kànshū, kěshì zuìjìn yīnwèi tài máng, jīhū méi shíjiān qù.',
        vi: 'Ngày thường anh ấy hay đến thư viện đọc sách, nhưng dạo gần đây vì quá bận nên hầu như không có thời gian đi.',
      },
      {
        zh: '小弟弟总是忘记带钥匙，可每次妈妈也只是提醒他两句。',
        pinyin: 'Xiǎo dìdi zǒngshì wàngjì dài yàoshi, kě měi cì māma yě zhǐshì tíxǐng tā liǎng jù.',
        vi: 'Cậu em trai lúc nào cũng quên mang chìa khóa, nhưng mỗi lần như vậy mẹ cũng chỉ nhắc cậu ấy đôi câu.',
      },
      {
        zh: '从早上八点到现在，她一直在办公室里认真准备会议资料。',
        pinyin: 'Cóng zǎoshang bā diǎn dào xiànzài, tā yìzhí zài bàngōngshì lǐ rènzhēn zhǔnbèi huìyì zīliào.',
        vi: 'Từ tám giờ sáng đến giờ, cô ấy liên tục ở trong văn phòng nghiêm túc chuẩn bị tài liệu họp.',
      },
    ],
  },

  // =========================================================================
  // UNIT 19: Xã hội, Văn hóa & Đời sống hiện đại (社会、文化与生活观念)
  // =========================================================================
  {
    id: 'g-19-1',
    unitId: 19,
    title: 'Cấu trúc bao gồm & loại trừ: 除了…以外，还 / 也 / 都…',
    pattern: 'Bao gồm thêm: 除了 + A + (以外)，还 / 也 + B  |  Loại trừ A: 除了 + A + (以外)，都 + B',
    explanationVi:
      'Một trong những mẫu câu quan trọng nhất của HSK 3 với 2 sắc thái hoàn toàn khác nhau nhờ phó từ ở vế sau: đi với 还/也 nghĩa là “NGOÀI A RA, CÒN CÓ B” (tính cả A); đi với 都 nghĩa là “TRỪ A RA, TẤT CẢ ĐỀU…” (loại bỏ A khỏi nhóm). Chữ 以外 có thể lược gọn trong khẩu ngữ.',
    vietnamesePitfall:
      'Người Việt hay nhầm ý nghĩa giữa 还 và 都 ở vế sau! Ví dụ: “除了英语以外，他还学汉语” = Anh ấy học CẢ tiếng Anh lẫn tiếng Trung; còn “除了英语以外，其他语言他都不会” = Anh ấy CHỈ biết tiếng Anh, trừ tiếng Anh ra các ngôn ngữ khác đều không biết.',
    examples: [
      {
        zh: '除了春节以外，中国还有很多历史悠久、非常有意思的传统节日。',
        pinyin: 'Chúle Chūnjié yǐwài, Zhōngguó hái yǒu hěn duō lìshǐ yōujiǔ, fēicháng yǒuyìsi de chuántǒng jiérì.',
        vi: 'Ngoài Tết Nguyên đán ra, Trung Quốc còn có rất nhiều ngày lễ truyền thống lâu đời và thú vị.',
      },
      {
        zh: '除了小李以外，班里其他同学都去过那个有名的文化广场。',
        pinyin: 'Chúle Xiǎo Lǐ yǐwài, bān lǐ qítā tóngxué dōu qùguo nàge yǒumíng de wénhuà guǎngchǎng.',
        vi: 'Trừ Tiểu Lý ra, tất cả các bạn học khác trong lớp đều đã từng đến quảng trường văn hóa nổi tiếng đó.',
      },
      {
        zh: '除了学习语言以外，了解当地的文化和生活习惯也非常重要。',
        pinyin: 'Chúle xuéxí yǔyán yǐwài, liǎojiě dāngdì de wénhuà hé shēnghuó xíguàn yě fēicháng zhòngyào.',
        vi: 'Ngoài việc học ngôn ngữ ra, tìm hiểu văn hóa và thói quen sinh hoạt địa phương cũng vô cùng quan trọng.',
      },
    ],
  },
  {
    id: 'g-19-2',
    unitId: 19,
    title: 'Phạm vi số lượng & không gian: 以上 / 以下, 在…中 & 面前',
    pattern: 'Số lượng / Cấp độ + 以上 (từ… trở lên) / 以下 (từ… trở xuống)  |  在 + Danh từ + 中 (trong quá trình/phạm vi)',
    explanationVi:
      '以上 và 以下 luôn đứng SAU con số hoặc mốc phân cấp (十八岁以上, 五米以下, HSK三级以上) và thông thường bao gồm cả con số mốc đó. 在…中 dùng trong ngữ cảnh trừu tượng hoặc trang trọng (“trong đời sống”, “trong lịch sử”, “trong quá trình giao tiếp”). 面前 chỉ không gian ngay trước mặt ai hoặc trước một khó khăn.',
    vietnamesePitfall:
      'Người Việt hay đặt 以上/以下 trước con số như tiếng Việt “trên 10 năm” (sai: “*以上十年” → đúng: “十年以上”). Tương tự, “dưới 30 tuổi” phải là “三十岁以下”.',
    examples: [
      {
        zh: '这个博物馆规定，十二岁以下的小朋友必须由大人陪着一块儿参观。',
        pinyin: 'Zhège bówùguǎn guīdìng, shí’èr suì yǐxià de xiǎo péngyou bìxū yóu dàren péizhe yíkuàir cānguān.',
        vi: 'Bảo tàng này quy định trẻ em từ 12 tuổi trở xuống bắt buộc phải có người lớn đi cùng tham quan.',
      },
      {
        zh: '在日常生活和学习中，我们可以到处发现不同国家的文化特色。',
        pinyin: 'Zài rìcháng shēnghuó hé xuéxí zhōng, wǒmen kěyǐ dàochù fāxiàn bù tóng guójiā de wénhuà tèsè.',
        vi: 'Trong đời sống hằng ngày và học tập, chúng ta có thể bắt gặp khắp nơi nét đặc sắc văn hóa của các quốc gia khác nhau.',
      },
      {
        zh: '站在世界有名的古老建筑面前，我真正懂得了这段历史的价值。',
        pinyin: 'Zhàn zài shìjiè yǒumíng de gǔlǎo jiànzhù miànqián, wǒ zhēnzhèng dǒngde le zhè duàn lìshǐ de jiàzhí.',
        vi: 'Đứng trước công trình kiến trúc cổ nổi tiếng thế giới, tôi mới thực sự thấu hiểu giá trị của giai đoạn lịch sử này.',
      },
    ],
  },
  {
    id: 'g-19-3',
    unitId: 19,
    title: 'Phân biệt 别的 vs 其他 & Khẩu ngữ 一块儿 + V',
    pattern: '别的 (+ Danh từ)  |  其他 + Danh từ / Số lượng từ  |  跟 + Ai + 一块儿 + V',
    explanationVi:
      'Cả 别的 và 其他 đều nghĩa là “khác / những cái khác”. Khác biệt tinh tế: 别的 khẩu ngữ hơn, có thể đứng độc lập làm tân ngữ (没买别的), và KHÔNG thêm 的 nữa; 其他 hơi trang trọng hơn, dùng được cho cả người và vật, và có thể ghép trực tiếp với số lượng từ (其他三个城市, 其他人). 一块儿 đồng nghĩa với 一起 (“cùng nhau”), rất phổ biến ở miền Bắc Trung Quốc.',
    vietnamesePitfall:
      'Không được nói “*别的的书” (vì 别的 đã có 的 rồi) và không nói “*别的两个人” (trước số lượng từ bắt buộc dùng 其他: “其他两个人”).',
    examples: [
      {
        zh: '新年过节的时候，除了吃饺子以外，你们市里还有什么别的习俗吗？',
        pinyin: 'Xīnnián guòjié de shíhou, chúle chī jiǎozi yǐwài, nǐmen shì lǐ hái yǒu shénme biéde xísú ma?',
        vi: 'Vào dịp đón Tết năm mới, ngoài ăn bánh chẻo ra, ở thành phố bạn còn phong tục nào khác không?',
      },
      {
        zh: '这种学习方法对提高汉语水平很有帮助，其他几种方法你也可以试试。',
        pinyin: 'Zhè zhǒng xuéxí fāngfǎ duì tígāo Hànyǔ shuǐpíng hěn yǒu bāngzhù, qítā jǐ zhǒng fāngfǎ nǐ yě kěyǐ shìshi.',
        vi: 'Phương pháp học loại này rất giúp ích cho việc nâng cao trình độ tiếng Trung, mấy cách khác bạn cũng có thể thử xem.',
      },
      {
        zh: '中秋节晚上，我们全家人坐在院子中间一块儿吃月饼、看月亮。',
        pinyin: 'Zhōngqiūjié wǎnshang, wǒmen quánjiārén zuò zài yuànzi zhōngjiān yíkuàir chī yuèbǐng, kàn yuèliang.',
        vi: 'Tối Trung thu, cả gia đình chúng tôi ngồi giữa sân cùng nhau ăn bánh trung thu và ngắm trăng.',
      },
    ],
  },

  // =========================================================================
  // UNIT 20: Tư duy, Quyết định & Tổng ôn về đích (思考、决定与冲刺总复习)
  // =========================================================================
  {
    id: 'g-20-1',
    unitId: 20,
    title: 'Phân biệt 以为 (Tưởng nhầm) vs 认为 (Cho rằng / Nhận định) & 其实',
    pattern: 'Chủ ngữ + 以为 + Sự việc (thực tế KHÔNG đúng như vậy)  |  Chủ ngữ + 认为 + Quan điểm nghiêm túc',
    explanationVi:
      'Cặp từ dễ nhầm bậc nhất trong HSK 3! 以为 nghĩa là “tưởng rằng, cứ ngỡ rằng” — LUÔN hàm ý phán đoán đó sai hoặc trái với sự thật thực tế (thường kéo theo 其实 “thực ra thì…” ở vế sau). 认为 nghĩa là “cho rằng, nhận định” — bày tỏ quan điểm cá nhân sau khi suy xét nghiêm túc, không hàm ý đúng hay sai.',
    vietnamesePitfall:
      'Đừng dùng 以为 để nêu quan điểm của mình trong bài viết/thảo luận (sai: “*我以为学外语很重要” — nói vậy người bản xứ sẽ hiểu là bạn đã nhận ra nó KHÔNG quan trọng!). Nêu ý kiến nghiêm túc bắt buộc dùng 认为 hoặc 觉得.',
    examples: [
      {
        zh: '我原以为这次考试会非常难，其实只要认真复习，题目并不算太难。',
        pinyin: 'Wǒ yuán yǐwéi zhè cì kǎoshì huì fēicháng nán, qíshí zhǐyào rènzhēn fùxí, tímù bìng bú suàn tài nán.',
        vi: 'Ban đầu tôi cứ tưởng kỳ thi lần này sẽ cực kỳ khó, thực ra chỉ cần ôn kỹ thì đề cũng không quá khó.',
      },
      {
        zh: '很多人认为选对专业比选学校更重要，因为它会长期影响未来的工作。',
        pinyin: 'Hěn duō rén rènwéi xuǎnduì zhuānyè bǐ xuǎn xuéxiào gèng zhòngyào, yīnwèi tā huì chángqī yǐngxiǎng wèilái de gōngzuò.',
        vi: 'Nhiều người cho rằng chọn đúng chuyên ngành quan trọng hơn chọn trường, vì nó sẽ ảnh hưởng lâu dài tới công việc tương lai.',
      },
      {
        zh: '她刚才一直没说话，我还以为她生气了，其实她只是太累了。',
        pinyin: 'Tā gāngcái yìzhí méi shuōhuà, wǒ hái yǐwéi tā shēngqì le, qíshí tā zhǐshì tài lèi le.',
        vi: 'Lúc nãy cô ấy cứ im lặng mãi, tôi còn tưởng cô ấy giận rồi, hóa ra cô ấy chỉ mệt quá thôi.',
      },
    ],
  },
  {
    id: 'g-20-2',
    unitId: 20,
    title: 'Phân biệt giới từ 为了 vs 为 và 根据 vs 关于',
    pattern: '为了 + Mục đích，S + V  |  S + 为 + Đối tượng + V  |  根据 + Căn cứ，…  |  关于 + Chủ đề，…',
    explanationVi:
      '为了 chuyên dẫn MỤC ĐÍCH của hành động, thường đứng đầu câu (为了提高成绩，我每天练习). 为 (wèi) chủ yếu dẫn ĐỐI TƯỢNG phục vụ/cảm xúc, đứng giữa câu (为朋友高兴, 为客户服务). 根据 nghĩa là “dựa theo / căn cứ vào” (quy định, tình hình, nhu cầu), còn 关于 nghĩa là “về / liên quan đến” một chủ đề, dùng để giới thiệu đề tài hoặc làm định ngữ (关于…的问题).',
    vietnamesePitfall:
      'Chú ý: 关于 + N đặt đầu câu để mở chủ đề (关于这个决定，我有几点看法) hoặc làm định ngữ có 的 (关于环保的新闻), KHÔNG dùng 关于 sau chủ ngữ làm trạng ngữ (sai: “*我关于这件事很清楚” → dùng 对: “我对这件事很清楚”).',
    examples: [
      {
        zh: '为了做出最合适的选择，我们必须先了解所有有关的信息。',
        pinyin: 'Wèile zuòchū zuì héshì de xuǎnzé, wǒmen bìxū xiān liǎojiě suǒyǒu yǒuguān de xìnxī.',
        vi: 'Để đưa ra lựa chọn phù hợp nhất, chúng ta bắt buộc phải tìm hiểu trước mọi thông tin liên quan.',
      },
      {
        zh: '根据最新的调查结果，大家主要需要更方便、更省时的线上服务。',
        pinyin: 'Gēnjù zuìxīn de diàochá jiéguǒ, dàjiā zhǔyào xūyào gèng fāngbiàn, gèng shěngshí de xiànshàng fúwù.',
        vi: 'Căn cứ vào kết quả khảo sát mới nhất, mọi người chủ yếu cần dịch vụ trực tuyến tiện lợi và tiết kiệm thời gian hơn.',
      },
      {
        zh: '关于毕业以后的打算，父母一直很支持我，我也为自己的决定感到骄傲。',
        pinyin: 'Guānyú bìyè yǐhòu de dǎsuàn, fùmǔ yìzhí hěn zhīchí wǒ, wǒ yě wèi zìjǐ de juédìng gǎndào jiāo’ào.',
        vi: 'Về dự định sau khi tốt nghiệp, bố mẹ luôn rất ủng hộ tôi, tôi cũng thấy tự hào vì quyết định của mình.',
      },
    ],
  },
  {
    id: 'g-20-3',
    unitId: 20,
    title: 'Suy đoán 看来 / 好像 / 大概, Kết quả 终于 & Lời khuyên 最好',
    pattern: '看来 + Kết luận suy đoán  |  Chủ ngữ + 终于 + V + 了  |  Chủ ngữ + 最好 + Động từ (tốt nhất nên…)',
    explanationVi:
      '看来 (“xem ra / có vẻ như”) đưa ra nhận định dựa trên dấu hiệu vừa quan sát thấy; 好像 (hình như) và 大概 (đại khái/có lẽ) diễn tả sự ước đoán mềm mại. 终于 (“cuối cùng thì cũng…”) nhấn mạnh kết quả mong đợi đạt được sau thời gian dài nỗ lực. 最好 đưa ra lời khuyên chân thành, thiết thực (“tốt nhất là nên…”).',
    vietnamesePitfall:
      'Đừng nhầm 终于 (phó từ đứng TRƯỚC động từ, mang cảm xúc mừng rỡ/nhẹ nhõm khi kết quả mong đợi tới: “我终于通过了”) với 最后 (danh từ/từ nối trình tự trung tính: “最后他回家了”).',
    examples: [
      {
        zh: '经过半年多的努力，我终于顺利通过了汉语三级考试，真开心！',
        pinyin: 'Jīngguò bànnián duō de nǔlì, wǒ zhōngyú shùnlì tōngguò le Hànyǔ sān jí kǎoshì, zhēn kāixīn!',
        vi: 'Trải qua hơn nửa năm nỗ lực, tôi cuối cùng cũng thi đỗ suôn sẻ kỳ thi HSK cấp 3 rồi, vui quá!',
      },
      {
        zh: '看来今天大概会下雨，你出门的时候最好把雨衣或者伞带上。',
        pinyin: 'Kànlái jīntiān dàgài huì xiàyǔ, nǐ chūmén de shíhou zuìhǎo bǎ yǔyī huòzhě sǎn dàishàng.',
        vi: 'Xem ra hôm nay có lẽ sẽ mưa, lúc ra khỏi nhà bạn tốt nhất nên mang theo áo mưa hoặc ô.',
      },
      {
        zh: '这件事比较复杂，比如时间和预算问题，我们当然应该好好商量，最好今天一定定下来。',
        pinyin: 'Zhè jiàn shì bǐjiào fùzá, bǐrú shíjiān hé yùsuàn wèntí, wǒmen dāngrán yīnggāi hǎohǎo shāngliang, zuìhǎo jīntiān yídìng dìng xiàlái.',
        vi: 'Chuyện này khá phức tạp, ví dụ vấn đề thời gian và ngân sách, chúng ta đương nhiên nên bàn bạc kỹ, tốt nhất hôm nay nhất định chốt xong.',
      },
    ],
  },
];

export function getGrammarByUnit(unitId: number): GrammarPoint[] {
  return GRAMMAR_POINTS.filter((g) => g.unitId === unitId);
}
