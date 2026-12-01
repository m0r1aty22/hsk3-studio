import type { DialogueLesson } from '../types/curriculum';

export const DIALOGUES: DialogueLesson[] = [
  // =========================================================================
  // UNIT 1: Gia đình, Con người & Quan hệ (家庭与人际关系)
  // =========================================================================
  {
    id: 'dlg-01',
    unitId: 1,
    titleZh: '去邻居家做客',
    titleVi: 'Sang nhà hàng xóm chơi',
    settingVi: 'Chiều cuối tuần, Tiểu Linh rủ Minh sang thăm vợ chồng cô chú hàng xóm mới chuyển đến.',
    lines: [
      {
        speaker: 'Tiểu Linh (小玲)',
        zh: '阿明，一会儿咱们去楼下王阿姨和李叔叔家做客吧，他们上周刚搬来当咱们的邻居。',
        pinyin: 'Ā Míng, yíhuìr zánmen qù lóuxià Wáng āyí hé Lǐ shūshu jiā zuòkè ba, tāmen shàngzhōu gāng bānlái dāng zánmen de línjū.',
        vi: 'Minh ơi, lát nữa chúng mình xuống nhà cô Vương và chú Lý ở tầng dưới chơi nhé, tuần trước hai bác vừa mới chuyển tới làm hàng xóm của tụi mình đấy.',
      },
      {
        speaker: 'Minh (阿明)',
        zh: '好啊！我听说这对夫妻平时特别热情，而且他们家还养了一只很可爱的小猫。',
        pinyin: 'Hǎo a! Wǒ tīngshuō zhè duì fūqī píngshí tèbié rèqíng, érqiě tāmen jiā hái yǎng le yì zhī hěn kě’ài de xiǎomāo.',
        vi: 'Được thôi! Mình nghe nói đôi vợ chồng bác ấy ngày thường rất nhiệt tình, lại còn nuôi một chú mèo con rất đáng yêu nữa.',
      },
      {
        speaker: 'Tiểu Linh (小玲)',
        zh: '对，阿姨和叔叔结婚三十多年了，夫妻关系一直特别好，互相非常关心。',
        pinyin: 'Duì, āyí hé shūshu jiéhūn sānshí duō nián le, fūqī guānxi yìzhí tèbié hǎo, hùxiāng fēicháng guānxīn.',
        vi: 'Đúng rồi, cô chú kết hôn hơn ba mươi năm rồi, tình cảm vợ chồng lúc nào cũng rất tốt, quan tâm nhau lắm.',
      },
      {
        speaker: 'Minh (阿明)',
        zh: '对了，我前天在电梯里遇见一位年轻女生，听说她是阿姨的女儿？',
        pinyin: 'Duìle, wǒ qiántiān zài diàntī lǐ yùjiàn yí wèi niánqīng nǚshēng, tīngshuō tā shì āyí de nǚ’ér?',
        vi: 'À đúng rồi, hôm kia mình gặp một bạn nữ trẻ trong thang máy, nghe nói chị ấy là con gái cô Vương phải không?',
      },
      {
        speaker: 'Tiểu Linh (小玲)',
        zh: '是的，阿姨家有一对姐妹，都在北京出生。姐姐已经结婚了，现在常和爱人回来照顾两位老人。',
        pinyin: 'Shì de, āyí jiā yǒu yí duì jiěmèi, dōu zài Běijīng chūshēng. Jiějie yǐjīng jiéhūn le, xiànzài cháng hé àiren huílái zhàogù liǎng wèi lǎorén.',
        vi: 'Phải đấy, nhà cô có hai chị em gái, đều sinh ra ở Bắc Kinh. Chị gái kết hôn rồi, giờ hay cùng chồng về chăm sóc hai bác.',
      },
      {
        speaker: 'Minh (阿明)',
        zh: '咱们第一次当客人去别人家做客，买点儿新鲜水果带过去吧，别空着手去。',
        pinyin: 'Zánmen dì-yī cì dāng kèrén qù biérén jiā zuòkè, mǎi diǎnr xīnxiān shuǐguǒ dài guòqù ba, bié kōngzhe shǒu qù.',
        vi: 'Tụi mình lần đầu làm khách sang nhà người ta chơi, mua ít hoa quả tươi mang sang nhé, đừng đi tay không.',
      },
      {
        speaker: 'Tiểu Linh (小玲)',
        zh: '你想得真周到！大人们肯定会很开心，咱们顺便还可以问问阿姨怎么养小猫。',
        pinyin: 'Nǐ xiǎng de zhēn zhōudào! Dàrenmen kěndìng huì hěn kāixīn, zánmen shùnbiàn hái kěyǐ wènwen āyí zěnme yǎng xiǎomāo.',
        vi: 'Bạn nghĩ chu đáo thật đấy! Người lớn chắc chắn sẽ rất vui, tiện thể mình còn hỏi cô cách nuôi mèo con nữa.',
      },
    ],
    comprehension: [
      {
        questionZh: '王阿姨和李叔叔是什么时候搬来当邻居的？',
        questionVi: 'Cô Vương và chú Lý chuyển tới làm hàng xóm từ khi nào?',
        options: [
          '去年刚搬来 (Mới chuyển đến năm ngoái)',
          '上周刚搬来 (Mới chuyển đến tuần trước)',
          '前天刚搬来 (Mới chuyển đến hôm kia)',
          '三十年前搬来 (Chuyển đến 30 năm trước)',
        ],
        correctIndex: 1,
        explanationVi: 'Ở lời thoại đầu tiên, Tiểu Linh nói rõ: “他们上周刚搬来当咱们的邻居” (Tuần trước họ vừa chuyển tới làm hàng xóm của chúng mình).',
      },
      {
        questionZh: '关于王阿姨的两个女儿，下面哪项是正确的？',
        questionVi: 'Về hai người con gái của cô Vương, điều nào sau đây đúng?',
        options: [
          '两姐妹都在北京出生，姐姐已经结婚了 (Hai chị em đều sinh ở Bắc Kinh, chị gái đã kết hôn)',
          '两姐妹现在都不在父母身边，很少回家 (Cả hai chị em đều ít khi về thăm bố mẹ)',
          '只有妹妹结婚了，姐姐还单身 (Chỉ có em gái kết hôn, chị gái vẫn độc thân)',
          '他们家是一对双胞胎男生 (Nhà bác ấy có hai anh em trai sinh đôi)',
        ],
        correctIndex: 0,
        explanationVi: 'Tiểu Linh cho biết: “阿姨家有一对姐妹，都在北京出生。姐姐已经结婚了，现在常和爱人回来照顾两位老人.”',
      },
      {
        questionZh: '阿明建议去邻居阿姨家做客时带什么？',
        questionVi: 'Minh đề nghị mang theo thứ gì khi sang nhà cô hàng xóm chơi?',
        options: [
          '一只可爱的小猫 (Một chú mèo con đáng yêu)',
          '一份蛋糕和饮料 (Một chiếc bánh ngọt và đồ uống)',
          '一些新鲜的水果 (Một ít hoa quả tươi)',
          '什么都不用带 (Không cần mang theo gì cả)',
        ],
        correctIndex: 2,
        explanationVi: 'Minh đề nghị: “买点儿新鲜水果带过去吧，别空着手去” (Mua chút hoa quả tươi mang sang, đừng đi tay không).',
      },
    ],
  },

  // =========================================================================
  // UNIT 2: Ngoại hình, Tính cách & Cảm xúc (外貌、性格与情绪)
  // =========================================================================
  {
    id: 'dlg-02',
    unitId: 2,
    titleZh: '新来的室友怎么样？',
    titleVi: 'Bạn cùng phòng mới thế nào?',
    settingVi: 'Lan và Tiểu Mỹ đang ngồi trò chuyện ở căng tin về bạn cùng phòng mới chuyển vào ký túc xá.',
    lines: [
      {
        speaker: 'Tiểu Mỹ (小美)',
        zh: '阿兰，听说你们宿舍新搬来一位室友，你对她满意吗？',
        pinyin: 'Ā Lán, tīngshuō nǐmen sùshè xīn bānlái yí wèi shìyǒu, nǐ duì tā mǎnyì ma?',
        vi: 'Lan ơi, nghe nói ký túc xá cậu mới có bạn cùng phòng chuyển vào, cậu có hài lòng với bạn ấy không?',
      },
      {
        speaker: 'Lan (阿兰)',
        zh: '太满意了！她看起来特别年轻可爱，个子比我矮一点儿，瘦瘦的，笑起来很好看。',
        pinyin: 'Tài mǎnyì le! Tā kànqǐlái tèbié niánqīng kě’ài, gèzi bǐ wǒ ǎi yìdiǎnr, shòushòu de, xiào qǐlái hěn hǎokàn.',
        vi: 'Quá hài lòng luôn! Bạn ấy trông rất trẻ trung dễ thương, thấp hơn mình một chút, dáng gầy gầy, cười lên xinh lắm.',
      },
      {
        speaker: 'Tiểu Mỹ (小美)',
        zh: '性格呢？我以前还担心你会遇到一个太吵或者容易生气的室友呢。',
        pinyin: 'Xìnggé ne? Wǒ yǐqián hái dānxīn nǐ huì yùdào yí gè tài chǎo huòzhě róngyì shēngqì de shìyǒu ne.',
        vi: 'Còn tính cách thì sao? Trước mình còn lo cậu gặp phải bạn cùng phòng quá ồn ào hoặc dễ nổi nóng cơ.',
      },
      {
        speaker: 'Lan (阿兰)',
        zh: '放心吧！她平时在宿舍里安安静静的，学习也特别认真，还非常聪明。',
        pinyin: 'Fàngxīn ba! Tā píngshí zài sùshè lǐ ān’ān-jìngjìng de, xuéxí yě tèbié rènzhēn, hái fēicháng cōngmíng.',
        vi: 'Yên tâm đi! Bạn ấy ngày thường ở phòng rất yên tĩnh, học hành cực kỳ nghiêm túc, lại còn rất thông minh nữa.',
      },
      {
        speaker: 'Tiểu Mỹ (小美)',
        zh: '听起来真不错！不过她刚离开家，第一天晚上心里有没有感到害怕或者难过？',
        pinyin: 'Tīng qǐlái zhēn búcuò! Búguò tā gāng líkāi jiā, dì-yī tiān wǎnshang xīnlǐ yǒu méiyǒu gǎndào hàipà huòzhě nánguò?',
        vi: 'Nghe thích thật! Nhưng bạn ấy mới xa nhà, tối đầu tiên trong lòng có thấy sợ hãi hay buồn bã không?',
      },
      {
        speaker: 'Lan (阿兰)',
        zh: '第一晚有点儿想家，差点儿哭了。我热情地请她吃零食聊天儿，她很快就开心起来了。',
        pinyin: 'Dì-yī wǎn yǒudiǎnr xiǎngjiā, chàdiǎnr kū le. Wǒ rèqíng de qǐng tā chī língshí liáotiānr, tā hěn kuài jiù kāixīn qǐlái le.',
        vi: 'Tối đầu hơi nhớ nhà, suýt nữa thì khóc. Mình nhiệt tình mời bạn ấy ăn đồ ăn vặt và trò chuyện, lát sau bạn ấy vui vẻ trở lại ngay.',
      },
      {
        speaker: 'Tiểu Mỹ (小美)',
        zh: '有你这么热心的室友，她家里人知道了一定特别放心，不用着急了！',
        pinyin: 'Yǒu nǐ zhème rèxīn de shìyǒu, tā jiālǐrén zhīdào le yídìng tèbié fàngxīn, búyòng zháojí le!',
        vi: 'Có người bạn cùng phòng nhiệt tình như cậu, người nhà bạn ấy biết được chắc chắn yên tâm lắm, chẳng phải lo sốt ruột nữa đâu!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿兰的新室友长得怎么样？',
        questionVi: 'Bạn cùng phòng mới của Lan có ngoại hình như thế nào?',
        options: [
          '比阿兰高，有点儿胖 (Cao hơn Lan, hơi mũm mĩm)',
          '比阿兰矮一点儿，瘦瘦的，很可爱 (Thấp hơn Lan một chút, gầy và rất dễ thương)',
          '个子很高，看起来非常严肃 (Rất cao, trông rất nghiêm nghị)',
          '头发很短，长得不太好看 (Tóc rất ngắn, trông không đẹp lắm)',
        ],
        correctIndex: 1,
        explanationVi: 'Lan miêu tả: “她看起来特别年轻可爱，个子比我矮一点儿，瘦瘦的，笑起来很好看.”',
      },
      {
        questionZh: '小美以前担心什么？',
        questionVi: 'Trước đây Tiểu Mỹ lo lắng điều gì?',
        options: [
          '担心宿舍离教学楼太远 (Lo ký túc xá quá xa khu giảng đường)',
          '担心阿兰和室友学习成绩不好 (Lo Lan và bạn cùng phòng học kém)',
          '担心新室友太吵或容易生气 (Lo bạn cùng phòng mới quá ồn ào hoặc hay cáu giận)',
          '担心新室友不想跟大家聊天儿 (Lo bạn mới không muốn nói chuyện với mọi người)',
        ],
        correctIndex: 2,
        explanationVi: 'Tiểu Mỹ nói: “我以前还担心你会遇到一个太吵或者容易生气的室友呢.”',
      },
      {
        questionZh: '新室友第一晚想家时，阿兰是怎么做的？',
        questionVi: 'Tối đầu tiên khi bạn cùng phòng mới nhớ nhà, Lan đã làm gì?',
        options: [
          '帮她给家里人打电话 (Gọi điện cho người nhà giúp bạn ấy)',
          '带她出去散步买衣服 (Đưa bạn ấy ra ngoài dạo phố mua quần áo)',
          '安安静静地自己看书 (Yên lặng tự đọc sách)',
          '热情地请她吃零食并陪她聊天儿 (Nhiệt tình mời bạn ấy ăn vặt và trò chuyện cùng)',
        ],
        correctIndex: 3,
        explanationVi: 'Lan kể lại: “我热情地请她吃零食聊天儿，她很快就开心起来了.”',
      },
    ],
  },

  // =========================================================================
  // UNIT 3: Nhà cửa, Đồ dùng & Sinh hoạt (居家与日常生活)
  // =========================================================================
  {
    id: 'dlg-03',
    unitId: 3,
    titleZh: '搬进新小区',
    titleVi: 'Chuyển vào khu chung cư mới',
    settingVi: 'Nam và vợ (Thảo) vừa chuyển đồ vào căn hộ mới thuê ở tầng 8 và đang cùng nhau dọn dẹp.',
    lines: [
      {
        speaker: 'Nam (阿南)',
        zh: '终于搬家搬完了！幸好这个小区有电梯，不然把沙发和冰箱搬上八层楼梯可要累坏了。',
        pinyin: 'Zhōngyú bānjiā bānwán le! Xìnghǎo zhège xiǎoqū yǒu diàntī, bùrán bǎ shāfā hé bīngxiāng bānshàng bā céng lóutī kě yào lèihuài le.',
        vi: 'Cuối cùng cũng chuyển nhà xong rồi! May mà khu chung cư này có thang máy, không thì khiêng sofa với tủ lạnh lên 8 tầng cầu thang bộ chắc kiệt sức mất.',
      },
      {
        speaker: 'Thảo (阿草)',
        zh: '是啊，这间新房子真亮堂，就是刚搬进来，屋子地上还有点儿脏，咱们一起打扫打扫吧。',
        pinyin: 'Shì a, zhè jiān xīn fángzi zhēn liàngtang, jiùshì gāng bānjìnlái, wūzi dìshàng hái yǒudiǎnr zāng, zánmen yìqǐ dǎsǎo dǎsǎo ba.',
        vi: 'Đúng đấy, căn nhà mới này sáng sủa thật, chỉ là mới dọn vào nên nền phòng còn hơi bẩn, mình cùng nhau quét dọn nhé.',
      },
      {
        speaker: 'Nam (阿南)',
        zh: '好，我先把地扫干净，顺便把空调和灯都打开试试，看看电通了没有。',
        pinyin: 'Hǎo, wǒ xiān bǎ dì sǎo gānjìng, shùnbiàn bǎ kōngtiáo hé dēng dōu dǎkāi shìshi, kànkan diàn tōng le méiyǒu.',
        vi: 'Được, anh quét sạch sàn trước, tiện thể bật thử cả điều hòa lẫn đèn xem có điện chưa.',
      },
      {
        speaker: 'Thảo (阿草)',
        zh: '那我去厨房把碗、盘子和勺子刷干净，再把刚买的瓶子和纸整理好。',
        pinyin: 'Nà wǒ qù chúfáng bǎ wǎn, pánzi hé sháozi shuā gānjìng, zài bǎ gāng mǎi de píngzi hé zhǐ zhěnglǐ hǎo.',
        vi: 'Vậy em vào bếp cọ sạch bát, đĩa và thìa, rồi sắp xếp gọn gàng mấy cái chai và giấy ăn mới mua.',
      },
      {
        speaker: 'Nam (阿南)',
        zh: '对了，洗衣机放在卫生间旁边很合适，就是牙刷和毛巾我刚才放进哪个箱子里去了？',
        pinyin: 'Duìle, xǐyījī fàng zài wèishēngjiān pángbiān hěn héshì, jiùshì yáshuā hé máojīn wǒ gāngcái fàngjìn nǎge xiāngzi lǐ qù le?',
        vi: 'À đúng rồi, máy giặt đặt cạnh nhà vệ sinh vừa vặn lắm, mỗi tội bàn chải đánh răng với khăn mặt lúc nãy anh bỏ vào thùng nào rồi nhỉ?',
      },
      {
        speaker: 'Thảo (阿草)',
        zh: '就在门口那把伞旁边的蓝色箱子里！一会儿干完活儿，咱们好好洗个澡，再点外卖庆祝一下！',
        pinyin: 'Jiù zài ménkǒu nà bǎ sǎn pángbiān de lánsè xiāngzi lǐ! Yíhuìr gànwán huór, zánmen hǎohǎo xǐ gè zǎo, zài diǎn wàimài qìngzhù yíxià!',
        vi: 'Ở ngay trong thùng màu xanh cạnh chiếc ô chỗ cửa ra vào ấy! Lát làm xong việc, hai vợ chồng tắm rửa sạch sẽ rồi gọi đồ ăn về ăn mừng một bữa!',
      },
    ],
    comprehension: [
      {
        questionZh: '他们的新房子住在几层？',
        questionVi: 'Căn nhà mới của họ nằm ở tầng mấy?',
        options: [
          '五层 (Tầng 5)',
          '六层 (Tầng 6)',
          '八层 (Tầng 8)',
          '十层 (Tầng 10)',
        ],
        correctIndex: 2,
        explanationVi: 'Nam nói: “不然把沙发和冰箱搬上八层楼梯可要累坏了” → căn hộ nằm ở tầng 8.',
      },
      {
        questionZh: '阿草打算先做什么家务？',
        questionVi: 'Thảo dự định làm việc nhà gì trước?',
        options: [
          '扫地并检查空调和电灯 (Quét nhà và kiểm tra điều hòa, đèn điện)',
          '去厨房刷碗、盘子和勺子，整理东西 (Vào bếp rửa bát, đĩa, thìa và sắp xếp đồ)',
          '去小区门口买新的牙刷和毛巾 (Xuống cổng khu chung cư mua bàn chải và khăn mới)',
          '把洗衣机搬到卫生间里面 (Khiêng máy giặt vào trong nhà vệ sinh)',
        ],
        correctIndex: 1,
        explanationVi: 'Thảo nói: “那我去厨房把碗、盘子和勺子刷干净，再把刚买的瓶子和纸整理好.”',
      },
      {
        questionZh: '牙刷和毛巾现在放在哪儿？',
        questionVi: 'Bàn chải đánh răng và khăn mặt hiện đang để ở đâu?',
        options: [
          '门口雨伞旁边的蓝色箱子里 (Trong thùng màu xanh cạnh chiếc ô ở cửa)',
          '卫生间里面的洗手台上 (Trên bồn rửa mặt trong nhà vệ sinh)',
          '客厅沙发旁边的冰箱上面 (Trên nóc tủ lạnh cạnh ghế sofa phòng khách)',
          '忘记搬过来了，还在旧房子里 (Quên chưa chuyển sang, vẫn ở nhà cũ)',
        ],
        correctIndex: 0,
        explanationVi: 'Thảo trả lời rõ ràng: “就在门口那把伞旁边的蓝色箱子里！”',
      },
    ],
  },

  // =========================================================================
  // UNIT 4: Ẩm thực, Hương vị & Bữa ăn (美食、味道与饮食)
  // =========================================================================
  {
    id: 'dlg-04',
    unitId: 4,
    titleZh: '今晚我请客',
    titleVi: 'Tối nay tôi mời',
    settingVi: 'Hùng mời bạn thân là Tiểu Hoa đi ăn nhà hàng sau khi nhận tháng lương đầu tiên.',
    lines: [
      {
        speaker: 'Hùng (阿雄)',
        zh: '小华，走了一下午路，你肯定又饿又渴了吧？今晚我请客，你随便看菜单点！',
        pinyin: 'Xiǎo Huá, zǒu le yí xiàwǔ lù, nǐ kěndìng yòu è yòu kě le ba? Jīnwǎn wǒ qǐngkè, nǐ suíbiàn kàn càidān diǎn!',
        vi: 'Tiểu Hoa ơi, đi bộ cả buổi chiều chắc cậu vừa đói vừa khát rồi nhỉ? Tối nay mình mời, cậu cứ xem thực đơn gọi thoải mái đi!',
      },
      {
        speaker: 'Tiểu Hoa (小华)',
        zh: '太客气了！听说这家店的烤鸡特别新鲜，咱们点半只鸡，再点两个青菜尝尝怎么样？',
        pinyin: 'Tài kèqi le! Tīngshuō zhè jiā diàn de kǎojī tèbié xīnxiān, zánmen diǎn bàn zhī jī, zài diǎn liǎng gè qīngcài chángchang zěnmeyàng?',
        vi: 'Khách sáo quá! Nghe nói món gà nướng quán này tươi ngon lắm, tụi mình gọi nửa con gà với thêm hai đĩa rau xanh nếm thử nhé?',
      },
      {
        speaker: 'Hùng (阿雄)',
        zh: '没问题！饮料方面，你想喝冰啤酒还是果汁？或者来两瓶矿泉水？',
        pinyin: 'Méi wèntí! Yǐnliào fāngmiàn, nǐ xiǎng hē bīng píjiǔ háishì guǒzhī? Huòzhě lái liǎng píng kuàngquánshuǐ?',
        vi: 'Không thành vấn đề! Còn đồ uống, cậu muốn uống bia lạnh hay nước ép? Hay gọi hai chai nước khoáng?',
      },
      {
        speaker: 'Tiểu Hoa (小华)',
        zh: '我最近不喝酒，给我来一瓶少糖的冰饮料就行。对了，服务员，请帮我们拿两双筷子。',
        pinyin: 'Wǒ zuìjìn bù hējiǔ, gěi wǒ lái yì píng shǎo táng de bīng yǐnliào jiù xíng. Duìle, fúwùyuán, qǐng bāng wǒmen ná liǎng shuāng kuàizi.',
        vi: 'Dạo này mình không uống rượu bia, cho mình một chai đồ uống lạnh ít đường là được. À phục vụ ơi, lấy giúp chúng tôi hai đôi đũa nhé.',
      },
      {
        speaker: 'Hùng (阿雄)',
        zh: '我刚尝了一口烤鸡，外皮脆脆的，一点儿也不油腻！快多吃点儿，别老吃方便面或者点外卖了。',
        pinyin: 'Wǒ gāng cháng le yì kǒu kǎojī, wàipí cuìcuì de, yìdiǎnr yě bù yóunì! Kuài duō chī diǎnr, bié lǎo chī fāngbiànmiàn huòzhě diǎn wàimài le.',
        vi: 'Mình vừa thử một miếng gà nướng, da giòn rụm, chẳng ngấy chút nào! Mau ăn nhiều vào, đừng suốt ngày ăn mì gói hay đặt đồ giao tận nơi nữa.',
      },
      {
        speaker: 'Tiểu Hoa (小华)',
        zh: '哇，真的吃得很饱了！不过饭后甜点我还吃得下，咱们分一块小蛋糕还是冰激凌？',
        pinyin: 'Wa, zhēn de chī de hěn bǎo le! Búguò fànhòu tiándiǎn wǒ hái chī de xià, zánmen fēn yí kuài xiǎo dàngāo háishì bīngjīlíng?',
        vi: 'Chà, ăn no thật sự luôn! Nhưng món tráng miệng sau bữa mình vẫn ăn nổi đấy, mình chia nhau một miếng bánh ngọt nhỏ hay kem nhé?',
      },
      {
        speaker: 'Hùng (阿雄)',
        zh: '吃西瓜和香蕉吧，店里送的水果又甜又凉，比蛋糕健康多了！',
        pinyin: 'Chī xīguā hé xiāngjiāo ba, diàn lǐ sòng de shuǐguǒ yòu tián yòu liáng, bǐ dàngāo jiànkāng duō le!',
        vi: 'Ăn dưa hấu với chuối đi, hoa quả quán tặng vừa ngọt vừa mát, tốt cho sức khỏe hơn bánh ngọt nhiều!',
      },
    ],
    comprehension: [
      {
        questionZh: '小华最后决定喝什么？',
        questionVi: 'Cuối cùng Tiểu Hoa quyết định uống gì?',
        options: [
          '一杯冰啤酒 (Một cốc bia lạnh)',
          '一瓶少糖的冰饮料 (Một chai đồ uống lạnh ít đường)',
          '两瓶矿泉水 (Hai chai nước khoáng)',
          '一杯热茶 (Một tách trà nóng)',
        ],
        correctIndex: 1,
        explanationVi: 'Tiểu Hoa nói: “我最近不喝酒，给我来一瓶少糖的冰饮料就行.”',
      },
      {
        questionZh: '阿雄觉得这家店的烤鸡味道怎么样？',
        questionVi: 'Hùng thấy vị món gà nướng ở quán này thế nào?',
        options: [
          '有点儿太甜了 (Hơi bị ngọt quá)',
          '不太新鲜，味道一般 (Không tươi lắm, vị bình thường)',
          '外皮脆脆的，一点儿也不油腻 (Da giòn rụm, không hề bị ngấy)',
          '太辣了，吃不下 (Cay quá, không ăn nổi)',
        ],
        correctIndex: 2,
        explanationVi: 'Hùng nhận xét: “我刚尝了一口烤鸡，外皮脆脆的，一点儿也不油腻！”',
      },
      {
        questionZh: '关于饭后甜点，阿雄建议吃什么？',
        questionVi: 'Về món tráng miệng sau bữa ăn, Hùng gợi ý ăn gì?',
        options: [
          '再点一碗方便面 (Gọi thêm một bát mì gói)',
          '每人一个冰激凌 (Mỗi người một cây kem)',
          '一块巧克力蛋糕 (Một miếng bánh sô-cô-la)',
          '店里送的西瓜和香蕉 (Dưa hấu và chuối do quán tặng)',
        ],
        correctIndex: 3,
        explanationVi: 'Hùng nói ở câu cuối: “吃西瓜和香蕉吧，店里送的水果又甜又凉，比蛋糕健康多了！”',
      },
    ],
  },

  // =========================================================================
  // UNIT 5: Mua sắm, Thời trang & Tiền bạc (购物、穿着与消费)
  // =========================================================================
  {
    id: 'dlg-05',
    unitId: 5,
    titleZh: '给妈妈挑生日礼物',
    titleVi: 'Chọn quà sinh nhật cho mẹ',
    settingVi: 'Vy đi trung tâm thương mại cùng chị nhân viên bán hàng để chọn trang phục tặng sinh nhật mẹ.',
    lines: [
      {
        speaker: 'Nhân viên (店员)',
        zh: '欢迎光临！请问您想买点儿什么？今天店里新到了不少秋季大衣和衬衫。',
        pinyin: 'Huānyíng guānglín! Qǐngwèn nín xiǎng mǎi diǎnr shénme? Jīntiān diàn lǐ xīn dào le bùshǎo qiūjì dàyī hé chènshān.',
        vi: 'Chào mừng quý khách! Xin hỏi chị muốn mua gì ạ? Hôm nay cửa hàng mới về khá nhiều áo khoác dài và áo sơ mi thu.',
      },
      {
        speaker: 'Vy (阿薇)',
        zh: '我想给妈妈挑一件生日礼物。她平时很喜欢穿裙子和颜色浅一点儿的上衣。',
        pinyin: 'Wǒ xiǎng gěi māma tiāo yí jiàn shēngrì lǐwù. Tā píngshí hěn xǐhuan chuān qúnzi hé yánsè qiǎn yìdiǎnr de shàngyī.',
        vi: 'Mình muốn chọn một món quà sinh nhật cho mẹ. Mẹ mình ngày thường rất thích mặc váy và áo màu nhạt một chút.',
      },
      {
        speaker: 'Nhân viên (店员)',
        zh: '您看这件蓝色的长袖衬衫怎么样？旁边还有一条淡黄色的裙子，配起来穿特别大方。',
        pinyin: 'Nín kàn zhè jiàn lánsè de chángxiù chènshān zěnmeyàng? Pángbiān hái yǒu yì tiáo dànhuángsè de qúnzi, pèi qǐlái chuān tèbié dàfang.',
        vi: 'Chị xem chiếc áo sơ mi dài tay màu xanh dương này thế nào? Bên cạnh còn có chiếc chân váy màu vàng nhạt, phối cùng nhau mặc lên rất thanh lịch.',
      },
      {
        speaker: 'Vy (阿薇)',
        zh: '这件蓝衬衫样式真不错，不过袖子是不是有点儿短？能帮我换大一号的吗？',
        pinyin: 'Zhè jiàn lán chènshān yàngshì zhēn búcuò, búguò xiùzi shì bu shì yǒudiǎnr duǎn? Néng bāng wǒ huàn dà yí hào de ma?',
        vi: 'Kiểu áo sơ mi xanh này đẹp thật, nhưng tay áo có hơi ngắn không nhỉ? Chị đổi giúp em cỡ lớn hơn một số được không?',
      },
      {
        speaker: 'Nhân viên (店员)',
        zh: '没问题，我给您拿中号的。另外您看这双软底鞋也很合适，妈妈走路不会累脚。',
        pinyin: 'Méi wèntí, wǒ gěi nín ná zhōnghào de. Lìngwài nín kàn zhè shuāng ruǎndǐ xié yě hěn héshì, māma zǒulù bú huì lèijiǎo.',
        vi: 'Không vấn đề gì, em lấy cỡ M cho chị ngay. Ngoài ra chị xem đôi giày đế mềm này cũng rất hợp, mẹ đi bộ sẽ không bị mỏi chân.',
      },
      {
        speaker: 'Vy (阿薇)',
        zh: '好，那衬衫和鞋我都要了！请问一共多少钱？可以刷信用卡或者银行卡吗？',
        pinyin: 'Hǎo, nà chènshān hé xié wǒ dōu yào le! Qǐngwèn yígòng duōshao qián? Kěyǐ shuā xìnyòngkǎ huòzhě yínhángkǎ ma?',
        vi: 'Được, vậy mình lấy cả áo sơ mi lẫn giày nhé! Tổng cộng bao nhiêu tiền vậy? Có quẹt thẻ tín dụng hoặc thẻ ngân hàng được không?',
      },
      {
        speaker: 'Nhân viên (店员)',
        zh: '一共三百六十块五毛，银行卡、信用卡和手机扫码我们都收。要是尺码不合适，七天内拿小票都可以来换。',
        pinyin: 'Yígòng sānbǎi liùshí kuài wǔ máo, yínhángkǎ, xìnyòngkǎ hé shǒujī sǎomǎ wǒmen dōu shōu. Yàoshi chǐmǎ bù héshì, qī tiān nèi ná xiǎopiào dōu kěyǐ lái huàn.',
        vi: 'Tổng cộng 360 tệ 5 hào ạ, thẻ ngân hàng, thẻ tín dụng hay quét mã điện thoại bên em đều nhận. Nếu cỡ không vừa, trong vòng 7 ngày mang hóa đơn tới đều đổi được ạ.',
      },
    ],
    comprehension: [
      {
        questionZh: '阿薇来商店主要是为了买什么？',
        questionVi: 'Vy đến cửa hàng chủ yếu để mua gì?',
        options: [
          '给自己买一条短裤和雨衣 (Mua cho bản thân một chiếc quần đùi và áo mưa)',
          '给妈妈买生日礼物 (Mua quà sinh nhật cho mẹ)',
          '把昨天买的旧大衣拿来退换 (Mang chiếc áo khoác cũ mua hôm qua ra đổi trả)',
          '去银行办一张新的信用卡 (Ra ngân hàng làm một chiếc thẻ tín dụng mới)',
        ],
        correctIndex: 1,
        explanationVi: 'Vy nói ngay ở lượt thứ hai: “我想给妈妈挑一件生日礼物.”',
      },
      {
        questionZh: '阿薇最后一共买了哪两样东西？',
        questionVi: 'Cuối cùng Vy đã mua tổng cộng hai món đồ nào?',
        options: [
          '蓝色衬衫和软底鞋 (Áo sơ mi xanh dương và đôi giày đế mềm)',
          '淡黄色裙子和秋季大衣 (Váy màu vàng nhạt và áo khoác thu)',
          '两件不同颜色的衬衫 (Hai chiếc áo sơ mi khác màu)',
          '一双鞋和一条裙子 (Một đôi giày và một chiếc váy)',
        ],
        correctIndex: 0,
        explanationVi: 'Vy chốt đơn: “好，那衬衫和鞋我都要了！” (Được, vậy tôi lấy cả áo sơ mi và giày!).',
      },
      {
        questionZh: '如果妈妈试穿后觉得尺码不合适，怎么办？',
        questionVi: 'Nếu mẹ thử mặc xong thấy cỡ không vừa thì phải làm sao?',
        options: [
          '只能送给别人，不能退换 (Chỉ đành tặng người khác, không đổi trả được)',
          '必须当天下午就回来换 (Bắt buộc phải quay lại đổi ngay chiều hôm đó)',
          '七天以内凭小票都可以回店里换 (Trong vòng 7 ngày mang hóa đơn quay lại cửa hàng đều đổi được)',
          '要多付五十块才能换大一号 (Phải trả thêm 50 tệ mới được đổi cỡ lớn hơn)',
        ],
        correctIndex: 2,
        explanationVi: 'Nhân viên bán hàng dặn: “要是尺码不合适，七天内拿小票都可以来换.”',
      },
    ],
  },

  // =========================================================================
  // UNIT 6: Giao thông, Đường đi & Phương hướng (交通、路线与方向)
  // =========================================================================
  {
    id: 'dlg-06',
    unitId: 6,
    titleZh: '问路去高铁站',
    titleVi: 'Hỏi đường ra ga tàu cao tốc',
    settingVi: 'Tuấn đang đứng ở góc phố xem bản đồ vì sắp trễ giờ tàu cao tốc, liền hỏi đường bác tài xế đậu xe ven đường.',
    lines: [
      {
        speaker: 'Tuấn (阿俊)',
        zh: '师傅您好！请问这附近的高铁站怎么走？我看手机地图，方向有点儿搞不清了。',
        pinyin: 'Shīfu nín hǎo! Qǐngwèn zhè fùjìn de gāotiězhàn zěnme zǒu? Wǒ kàn shǒujī dìtú, fāngxiàng yǒudiǎnr gǎo bu qīng le.',
        vi: 'Chào bác tài ạ! Xin hỏi ga tàu cao tốc gần đây đi đường nào ạ? Cháu xem bản đồ điện thoại mà hơi bị loạn phương hướng rồi.',
      },
      {
        speaker: 'Bác tài xế (司机)',
        zh: '不远！从前面这个路口一直向前走三百米，过了红绿灯再过一条大马路就到了。',
        pinyin: 'Bù yuǎn! Cóng qiánmiàn zhège lùkǒu yìzhí xiàng qián zǒu sānbǎi mǐ, guò le hóng-lǜdēng zài guò yì tiáo dà mǎlù jiù dào le.',
        vi: 'Không xa đâu! Từ ngã tư phía trước đi thẳng 300 mét, qua đèn đỏ rồi băng qua một con đường lớn là tới.',
      },
      {
        speaker: 'Tuấn (阿俊)',
        zh: '太好了！那走过去大概需要几分钟？我那趟车还有半个小时就要出发了。',
        pinyin: 'Tài hǎo le! Nà zǒu guòqù dàgài xūyào jǐ fēnzhōng? Wǒ nà tàng chē hái yǒu bàn gè xiǎoshí jiùyào chūfā le.',
        vi: 'May quá! Thế đi bộ sang đó chắc mất mấy phút ạ? Chuyến tàu của cháu chỉ còn nửa tiếng nữa là khởi hành rồi.',
      },
      {
        speaker: 'Bác tài xế (司机)',
        zh: '走路大概要十分钟，不过进站还要排队检票。我看你拎着行李，要不要坐汽车过去？或者路边有共享自行车可以骑。',
        pinyin: 'Zǒulù dàgài yào shí fēnzhōng, búguò jìnzhàn hái yào páiduì jiǎnpiào. Wǒ kàn nǐ līnzhe xíngli, yào bu yào zuò qìchē guòqù? Huòzhě lùbiān yǒu gòngxiǎng zìxíngchē kěyǐ qí.',
        vi: 'Đi bộ chắc mất mười phút, nhưng vào ga còn phải xếp hàng soát vé nữa. Chú thấy cháu xách hành lý, có muốn bắt xe đi qua không? Hoặc ven đường có xe đạp dùng chung đi được đấy.',
      },
      {
        speaker: 'Tuấn (阿俊)',
        zh: '我带着箱子不太方便骑自行车，现在这条街堵车吗？',
        pinyin: 'Wǒ dàizhe xiāngzi bú tài fāngbiàn qí zìxíngchē, xiànzài zhè tiáo jiē dǔchē ma?',
        vi: 'Cháu mang theo vali nên đạp xe đạp không tiện lắm, giờ phố này có tắc đường không chú?',
      },
      {
        speaker: 'Bác tài xế (司机)',
        zh: '现在不堵，开车经过两个路口只要三分钟！上车吧，放心，高铁很少像飞机那样晚点，咱们肯定赶得上！',
        pinyin: 'Xiànzài bù dǔ, kāichē jīngguò liǎng gè lùkǒu zhǐyào sān fēnzhōng! Shàngchē ba, fàngxīn, gāotiě hěn shǎo xiàng fēijī nàyàng wǎndiǎn, zánmen kěndìng gǎn de shàng!',
        vi: 'Giờ không tắc đâu, lái xe qua hai ngã tư chỉ mất ba phút! Lên xe đi cháu, yên tâm, tàu cao tốc hiếm khi trễ giờ như máy bay, chúng ta chắc chắn kịp!',
      },
      {
        speaker: 'Tuấn (阿俊)',
        zh: '太感谢师傅了！麻烦您开慢一点儿，安全第一！',
        pinyin: 'Tài gǎnxiè shīfu le! Máfan nín kāi màn yìdiǎnr, ānquán dì-yī!',
        vi: 'Cảm ơn bác tài nhiều lắm ạ! Phiền bác cứ lái chậm một chút thôi, an toàn là trên hết ạ!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿俊为什么要向司机问路？',
        questionVi: 'Tại sao Tuấn lại hỏi đường bác tài xế?',
        options: [
          '他的手机没电关机了 (Điện thoại anh ấy hết pin tắt nguồn)',
          '他看地图把方向搞不清了，而且快到高铁出发时间了 (Anh ấy xem bản đồ bị loạn hướng mà sắp đến giờ tàu chạy)',
          '他坐错了公交车，不知道这是哪条街 (Anh ấy đi nhầm xe buýt, không biết đây là phố nào)',
          '他想租一辆自行车去坐船 (Anh ấy muốn thuê xe đạp để ra bến thuyền)',
        ],
        correctIndex: 1,
        explanationVi: 'Tuấn nói: “我看手机地图，方向有点儿搞不清了” và chuyến tàu cao tốc chỉ còn 30 phút nữa sẽ khởi hành.',
      },
      {
        questionZh: '阿俊为什么不选择骑路边的共享自行车？',
        questionVi: 'Tại sao Tuấn không chọn đi xe đạp dùng chung ở ven đường?',
        options: [
          '因为他不会骑自行车 (Vì anh ấy không biết đi xe đạp)',
          '因为那条街上车太多，不安全 (Vì phố đó quá đông xe, không an toàn)',
          '因为他带着行李箱，骑车不方便 (Vì anh ấy mang theo vali hành lý, đạp xe không tiện)',
          '因为车胎坏了，骑不了 (Vì lốp xe hỏng, không đạp được)',
        ],
        correctIndex: 2,
        explanationVi: 'Tuấn giải thích: “我带着箱子不太方便骑自行车.”',
      },
      {
        questionZh: '开车从这里到高铁站大概需要多长时间？',
        questionVi: 'Lái xe từ đây ra ga tàu cao tốc mất khoảng bao lâu?',
        options: [
          '三分钟 (Khoảng 3 phút)',
          '十分钟 (Khoảng 10 phút)',
          '半个小时 (Nửa tiếng)',
          '二十分钟 (Hai mươi phút)',
        ],
        correctIndex: 0,
        explanationVi: 'Bác tài xế bảo: “现在不堵，开车经过两个路口只要三分钟！” (10 phút là đi bộ).',
      },
    ],
  },

  // =========================================================================
  // UNIT 7: Du lịch, Danh thắng & Lưu trú (旅游、风景与住宿)
  // =========================================================================
  {
    id: 'dlg-07',
    unitId: 7,
    titleZh: '难忘的假期旅行',
    titleVi: 'Chuyến du lịch kỳ nghỉ khó quên',
    settingVi: 'Trong phòng làm việc, Mai hỏi thăm đồng nghiệp Lâm vừa kết thúc kỳ nghỉ phép đi du lịch về.',
    lines: [
      {
        speaker: 'Mai (阿梅)',
        zh: '小林，你终于休假回来了！听说你这次假期去了北方好几个有名的城市？',
        pinyin: 'Xiǎo Lín, nǐ zhōngyú xiūjià huílái le! Tīngshuō nǐ zhè cì jiàqī qù le běifāng hǎojǐ gè yǒumíng de chéngshì?',
        vi: 'Tiểu Lâm, cậu cuối cùng cũng nghỉ phép về rồi! Nghe nói kỳ nghỉ lần này cậu đi mấy thành phố nổi tiếng ở miền Bắc à?',
      },
      {
        speaker: 'Lâm (小林)',
        zh: '对呀！我先去了北京，后来又坐高铁往东北走了一圈。以前我只在南方生活，还是第一次去北方旅游呢。',
        pinyin: 'Duì ya! Wǒ xiān qù le Běijīng, hòulái yòu zuò gāotiě wǎng Dōngběi zǒu le yì quān. Yǐqián wǒ zhǐ zài nánfāng shēnghuó, háishì dì-yī cì qù běifāng lǚyóu ne.',
        vi: 'Đúng rồi! Mình đi Bắc Kinh trước, sau đó đi tàu cao tốc vòng lên Đông Bắc một chuyến. Trước đây mình chỉ sống ở miền Nam, đây mới là lần đầu du lịch miền Bắc đấy.',
      },
      {
        speaker: 'Mai (阿梅)',
        zh: '真羡慕你！那边的宾馆好订吗？我听说热门公园里的外地游客特别多。',
        pinyin: 'Zhēn xiànmù nǐ! Nàbiān de bīnguǎn hǎodìng ma? Wǒ tīngshuō rèmén gōngyuán lǐ de wàidì yóukè tèbié duō.',
        vi: 'Ghen tị với cậu quá! Khách sạn ngoài đó có dễ đặt không? Mình nghe bảo du khách nơi khác đến các công viên nổi tiếng đông lắm.',
      },
      {
        speaker: 'Lâm (小林)',
        zh: '因为我提前一个月订了宾馆，房间窗户外面就是一座漂亮的花园，安静又舒服。我还认识了两位来自西方国家的游客！',
        pinyin: 'Yīnwèi wǒ tíqián yí gè yuè dìng le bīnguǎn, fángjiān chuānghu wàimiàn jiùshì yí zuò piàoliang de huāyuán, ānjìng yòu shūfu. Wǒ hái rènshi le liǎng wèi láizì xīfāng guójiā de yóukè!',
        vi: 'Nhờ mình đặt khách sạn trước một tháng nên ngoài cửa sổ phòng là cả một khu hoa viên tuyệt đẹp, vừa yên tĩnh vừa dễ chịu. Mình còn làm quen được hai vị khách đến từ nước phương Tây nữa!',
      },
      {
        speaker: 'Mai (阿梅)',
        zh: '哇，你带新买的相机去照相了吧？快给我看看你拍的风景照片！',
        pinyin: 'Wa, nǐ dài xīn mǎi de xiàngjī qù zhàoxiàng le ba? Kuài gěi wǒ kànkan nǐ pāi de fēngjǐng zhàopiàn!',
        vi: 'Chà, cậu có mang chiếc máy ảnh mới mua đi chụp hình không? Mau cho mình xem mấy bức ảnh phong cảnh cậu chụp đi!',
      },
      {
        speaker: 'Lâm (小林)',
        zh: '拍了三百多张呢！可惜离开最后那座城市的时候太赶了，差点儿把装着护照的小包落在宾馆里，幸好前台及时提醒我。',
        pinyin: 'Pāi le sānbǎi duō zhāng ne! Kěxī líkāi zuìhòu nà zuò chéngshì de shíhou tài gǎn le, chàdiǎnr bǎ zhuāngzhe hùzhào de xiǎobāo là zài bīnguǎn lǐ, xìnghǎo qiántái jíshí tíxǐng wǒ.',
        vi: 'Chụp hơn 300 tấm lận! Tiếc là lúc rời thành phố cuối cùng vội quá, suýt nữa bỏ quên túi nhỏ đựng hộ chiếu ở khách sạn, may mà lễ tân nhắc kịp.',
      },
      {
        speaker: 'Mai (阿梅)',
        zh: '哈哈，出门旅游护照和行李箱最重要！下次休假我打算去西南看看，到时候找你借相机拍照！',
        pinyin: 'Hāhā, chūmén lǚyóu hùzhào hé xínglixiāng zuì zhòngyào! Xià cì xiūjià wǒ dǎsuàn qù xīnán kànkan, dào shíhou zhǎo nǐ jiè xiàngjī pāizhào!',
        vi: 'Haha, ra ngoài du lịch hộ chiếu và vali hành lý là quan trọng nhất đấy! Kỳ nghỉ sau mình định đi vùng Tây Nam tham quan, lúc đó sang mượn máy ảnh cậu chụp hình nhé!',
      },
    ],
    comprehension: [
      {
        questionZh: '关于小林，下面哪一项符合对话内容？',
        questionVi: 'Về Tiểu Lâm, thông tin nào dưới đây đúng với bài hội thoại?',
        options: [
          '他以前经常去北方和东北旅游 (Trước đây anh ấy thường xuyên du lịch miền Bắc và Đông Bắc)',
          '他以前一直在南方生活，这次是第一次去北方旅游 (Trước đây anh ấy chỉ sống ở miền Nam, đây là lần đầu du lịch miền Bắc)',
          '他是临时决定去旅游的，没有提前订宾馆 (Anh ấy quyết định đột xuất, không đặt khách sạn trước)',
          '他这次去了西南和东南两个地区 (Lần này anh ấy đi vùng Tây Nam và Đông Nam)',
        ],
        correctIndex: 1,
        explanationVi: 'Tiểu Lâm kể: “以前我只在南方生活，还是第一次去北方旅游呢.”',
      },
      {
        questionZh: '小林离开最后那座城市时差点儿发生了什么事？',
        questionVi: 'Lúc rời thành phố cuối cùng, Tiểu Lâm suýt gặp chuyện gì?',
        options: [
          '行李箱在高铁站弄丢了 (Làm mất vali hành lý ở ga tàu cao tốc)',
          '新买的相机掉在公园里摔坏了 (Làm rơi hỏng máy ảnh mới ở công viên)',
          '差点儿把装着护照的小包落在宾馆里 (Suýt bỏ quên chiếc túi đựng hộ chiếu ở khách sạn)',
          '忘了带车票，没赶上高铁 (Quên mang vé tàu, lỡ chuyến tàu cao tốc)',
        ],
        correctIndex: 2,
        explanationVi: 'Lâm nói: “差点儿把装着护照的小包落在宾馆里，幸好前台及时提醒我.”',
      },
      {
        questionZh: '阿梅下次休假有什么打算？',
        questionVi: 'Kỳ nghỉ phép tiếp theo Mai có dự định gì?',
        options: [
          '去西南旅游，并向小林借相机拍照 (Đi du lịch vùng Tây Nam và mượn máy ảnh của Lâm để chụp hình)',
          '和西方游客一起去北京逛花园 (Cùng du khách phương Tây đi thăm hoa viên ở Bắc Kinh)',
          '留在家里休息，不出门旅游 (Ở nhà nghỉ ngơi, không đi du lịch)',
          '去东北住那家有花园的宾馆 (Đi Đông Bắc ở khách sạn có hoa viên đó)',
        ],
        correctIndex: 0,
        explanationVi: 'Mai nói ở lượt cuối: “下次休假我打算去西南看看，到时候找你借相机拍照！”',
      },
    ],
  },

  // =========================================================================
  // UNIT 8: Thời tiết, Thiên nhiên & Môi trường (天气、自然与环境)
  // =========================================================================
  {
    id: 'dlg-08',
    unitId: 8,
    titleZh: '你最喜欢哪个季节？',
    titleVi: 'Bạn thích mùa nào nhất?',
    settingVi: 'Chiều cuối thu mát mẻ, Đức và Linh cùng đi dạo trong công viên ven sông ngắm cây cối.',
    lines: [
      {
        speaker: 'Đức (阿德)',
        zh: '今天风轻轻地刮着，太阳也不晒，天气真是越来越凉快了！',
        pinyin: 'Jīntiān fēng qīngqīng de guāzhe, tàiyáng yě bú shài, tiānqì zhēn shì yuèláiyuè liángkuai le!',
        vi: 'Hôm nay gió thổi nhẹ nhẹ, nắng cũng không gắt, thời tiết đúng là càng ngày càng mát mẻ!',
      },
      {
        speaker: 'Linh (阿玲)',
        zh: '是啊，一年四季里，我觉得夏天不如秋天舒服。夏天太热了，冬天又太冷，秋天刚刚好。',
        pinyin: 'Shì a, yì nián sìjì lǐ, wǒ juéde xiàtiān bùrú qiūtiān shūfu. Xiàtiān tài rè le, dōngtiān yòu tài lěng, qiūtiān gānggāng hǎo.',
        vi: 'Đúng vậy, trong bốn mùa một năm, mình thấy mùa hè không dễ chịu bằng mùa thu. Mùa hè nóng quá, mùa đông lại lạnh quá, mùa thu vừa khéo nhất.',
      },
      {
        speaker: 'Đức (阿德)',
        zh: '我倒是最喜欢春天！春天一到，树绿了，花也开花了，连草地都看起来特别有生机。',
        pinyin: 'Wǒ dàoshì zuì xǐhuan chūntiān! Chūntiān yí dào, shù lǜ le, huā yě kāihuā le, lián cǎodì dōu kànqǐlái tèbié yǒu shēngjī.',
        vi: 'Mình thì lại thích nhất mùa xuân! Mùa xuân vừa sang, cây cối xanh tươi, hoa cũng nở rộ, ngay cả bãi cỏ trông cũng tràn đầy sức sống.',
      },
      {
        speaker: 'Linh (阿玲)',
        zh: '你看前面那条河和远处的山，这几年这里的自然环境保护得越来越好了。',
        pinyin: 'Nǐ kàn qiánmiàn nà tiáo hé hé yuǎnchù de shān, zhè jǐ nián zhèlǐ de zìrán huánjìng bǎohù de yuèláiyuè hǎo le.',
        vi: 'Cậu nhìn con sông phía trước và ngọn núi đằng xa kìa, mấy năm nay môi trường tự nhiên ở đây được bảo vệ ngày càng tốt hơn.',
      },
      {
        speaker: 'Đức (阿德)',
        zh: '对了，周末你不是想去动物园看大熊猫吗？或者咱们去郊外的大草原看牛、羊和马？',
        pinyin: 'Duìle, zhōumò nǐ bú shì xiǎng qù dòngwùyuán kàn dàxióngmāo ma? Huòzhě zánmen qù jiāowài de dà cǎoyuán kàn niú, yáng hé mǎ?',
        vi: 'À đúng rồi, cuối tuần chẳng phải cậu muốn đi sở thú xem gấu trúc lớn sao? Hay tụi mình ra thảo nguyên ngoại ô ngắm bò, cừu với ngựa?',
      },
      {
        speaker: 'Linh (阿玲)',
        zh: '动物园的大熊猫我早就想看了！而且听说天气预报说明天海边要刮大风，去市内动物园更合适。',
        pinyin: 'Dòngwùyuán de dàxióngmāo wǒ zǎo jiù xiǎng kàn le! Érqiě tīngshuō tiānqì yùbào shuō míngtiān hǎibiān yào guā dàfēng, qù shìnèi dòngwùyuán gèng héshì.',
        vi: 'Gấu trúc lớn ở sở thú mình muốn ngắm từ lâu rồi! Hơn nữa nghe dự báo thời tiết bảo mai ven biển có gió lớn, đi sở thú trong thành phố hợp lý hơn.',
      },
      {
        speaker: 'Đức (阿德)',
        zh: '行！你看天快要黑了，月亮都出来了，咱们早点儿回去休息，周六一早出发！',
        pinyin: 'Xíng! Nǐ kàn tiān kuàiyào hēi le, yuèliang dōu chūlái le, zánmen zǎodiǎnr huíqù xiūxi, zhōuliù yìzǎo chūfā!',
        vi: 'Chốt nhé! Cậu nhìn trời sắp tối rồi, trăng cũng lên rồi kìa, chúng mình về sớm nghỉ ngơi, sáng sớm thứ Bảy xuất phát!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿玲和阿德分别最喜欢哪个季节？',
        questionVi: 'Linh và Đức lần lượt thích mùa nào nhất?',
        options: [
          '阿玲喜欢夏天，阿德喜欢冬天 (Linh thích mùa hè, Đức thích mùa đông)',
          '阿玲喜欢春天，阿德喜欢秋天 (Linh thích mùa xuân, Đức thích mùa thu)',
          '阿玲喜欢秋天，阿德喜欢春天 (Linh thích mùa thu, Đức thích mùa xuân)',
          '他们俩都最喜欢凉快的冬天 (Cả hai đều thích mùa đông mát lạnh)',
        ],
        correctIndex: 2,
        explanationVi: 'Linh nói “秋天刚刚好” (thích mùa thu), còn Đức nói “我倒是最喜欢春天！” (thích nhất mùa xuân).',
      },
      {
        questionZh: '他们周末最后决定去哪里玩？',
        questionVi: 'Cuối tuần họ quyết định đi chơi ở đâu?',
        options: [
          '去郊外大草原看牛、羊和马 (Ra thảo nguyên ngoại ô ngắm bò, cừu, ngựa)',
          '去海边吹风看太阳 (Ra biển hóng gió ngắm mặt trời)',
          '去山顶爬山看月亮 (Lên đỉnh núi leo núi ngắm trăng)',
          '去市内动物园看大熊猫 (Đi sở thú trong thành phố xem gấu trúc lớn)',
        ],
        correctIndex: 3,
        explanationVi: 'Linh đề nghị đi sở thú xem gấu trúc lớn vì ven biển mai có gió lớn, và Đức đồng ý (“行！…周六一早出发！”).',
      },
      {
        questionZh: '这段对话大概发生在一天中的什么时候？',
        questionVi: 'Cuộc hội thoại này có thể diễn ra vào thời điểm nào trong ngày?',
        options: [
          '傍晚天快黑的时候 (Chiều tối lúc trời sắp sẩm tối)',
          '大清早太阳刚升起时 (Sáng sớm lúc mặt trời vừa mọc)',
          '中午太阳最晒的时候 (Buổi trưa lúc nắng gắt nhất)',
          '半夜十二点左右 (Khoảng nửa đêm 12 giờ)',
        ],
        correctIndex: 0,
        explanationVi: 'Ở câu cuối, Đức nói: “你看天快要黑了，月亮都出来了” (Cậu nhìn trời sắp tối rồi, trăng cũng lên rồi kìa).',
      },
    ],
  },

  // =========================================================================
  // UNIT 9: Sức khỏe, Cơ thể & Chăm sóc (健康、身体与医疗)
  // =========================================================================
  {
    id: 'dlg-09',
    unitId: 9,
    titleZh: '在医院看感冒',
    titleVi: 'Đi khám cảm cúm ở bệnh viện',
    settingVi: 'Hải bị cảm sốt hai ngày nên đến phòng khám để bác sĩ kiểm tra sức khỏe.',
    lines: [
      {
        speaker: 'Bác sĩ (医生)',
        zh: '你好，请坐。哪里不舒服？看你脸色有点儿红，是不是发烧了？',
        pinyin: 'Nǐ hǎo, qǐng zuò. Nǎlǐ bù shūfu? Kàn nǐ liǎnsè yǒudiǎnr hóng, shì bu shì fāshāo le?',
        vi: 'Chào anh, mời ngồi. Anh thấy khó chịu ở đâu? Trông sắc mặt anh hơi đỏ, có phải bị sốt rồi không?',
      },
      {
        speaker: 'Hải (阿海)',
        zh: '医生您好，我前天淋了雨，昨天开始感冒、发烧，现在嘴里发苦，腿和脚都觉得没力气。',
        pinyin: 'Yīshēng nín hǎo, wǒ qiántiān lín le yǔ, zuótiān kāishǐ gǎnmào, fāshāo, xiànzài zuǐ lǐ fākǔ, tuǐ hé jiǎo dōu juéde méi lìqi.',
        vi: 'Chào bác sĩ ạ, hôm kia tôi bị dính mưa, từ hôm qua bắt đầu cảm cúm, sốt, giờ miệng đắng ngắt, chân tay đều thấy rã rời không có sức.',
      },
      {
        speaker: 'Bác sĩ (医生)',
        zh: '来，张开嘴说“啊”，我帮你检查一下喉咙和耳朵。体温三十八度五，确实发烧了。',
        pinyin: 'Lái, zhāngkāi zuǐ shuō “ā”, wǒ bāng nǐ jiǎnchá yíxià hóulóng hé ěrduo. Tǐwēn sānshíbā dù wǔ, quèshí fāshāo le.',
        vi: 'Nào, há miệng nói “a”, tôi kiểm tra họng và tai cho anh chút nhé. Nhiệt độ 38,5 độ, đúng là sốt rồi.',
      },
      {
        speaker: 'Hải (阿海)',
        zh: '严不严重啊？我一个人住在外面，身边没有家人照顾，应该不用住院吧？',
        pinyin: 'Yán bu yánzhòng a? Wǒ yí gè rén zhù zài wàimiàn, shēnbiān méiyǒu jiārén zhàogù, yīnggāi búyòng zhùyuàn ba?',
        vi: 'Có nghiêm trọng không bác sĩ? Tôi sống một mình ở ngoài, bên cạnh không có người nhà chăm sóc, chắc không cần nhập viện đâu bác sĩ nhỉ?',
      },
      {
        speaker: 'Bác sĩ (医生)',
        zh: '放心，只是普通感冒，不用住院。我给你开三天药，回去必须按时吃药，多喝温水。',
        pinyin: 'Fàngxīn, zhǐshì pǔtōng gǎnmào, búyòng zhùyuàn. Wǒ gěi nǐ kāi sān tiān yào, huíqù bìxū ànshí chīyào, duō hē wēnshuǐ.',
        vi: 'Yên tâm, chỉ là cảm thường thôi, không cần nhập viện. Tôi kê cho anh ba ngày thuốc, về nhà bắt buộc uống thuốc đúng giờ và uống nhiều nước ấm.',
      },
      {
        speaker: 'Hải (阿海)',
        zh: '好的，最近还有一颗牙有点儿疼，我本来还想这几天继续去跑步锻炼呢。',
        pinyin: 'Hǎo de, zuìjìn hái yǒu yì kē yá yǒudiǎnr téng, wǒ běnlái hái xiǎng zhè jǐ tiān jìxù qù pǎobù duànliàn ne.',
        vi: 'Vâng ạ, dạo này tôi còn bị đau một chiếc răng nữa, vốn dĩ mấy hôm nay tôi vẫn định chạy bộ tập thể dục tiếp cơ.',
      },
      {
        speaker: 'Bác sĩ (医生)',
        zh: '生病期间可要小心，千万别剧烈锻炼，得好好休息几天！等身体恢复健康了再慢慢锻炼，牙疼也早点儿去挂牙科看看。',
        pinyin: 'Shēngbìng qījiān kě yào xiǎoxīn, qiānwàn bié jùliè duànliàn, děi hǎohǎo xiūxi jǐ tiān! Děng shēntǐ huīfù jiànkāng le zài mànmàn duànliàn, yáténg yě zǎodiǎnr qù guà yákē kànkan.',
        vi: 'Trong lúc ốm phải cẩn thận đấy, tuyệt đối đừng tập luyện mạnh, phải nghỉ ngơi vài ngày cho khỏe hẳn! Đợi cơ thể hồi phục sức khỏe rồi hãy tập từ từ, còn đau răng cũng sớm đăng ký khoa răng đi khám nhé.',
      },
    ],
    comprehension: [
      {
        questionZh: '阿海为什么会感冒发烧？',
        questionVi: 'Tại sao Hải bị cảm cúm và sốt?',
        options: [
          '因为前天淋了雨 (Vì hôm kia bị dính mưa)',
          '因为跑步锻炼太累了 (Vì chạy bộ tập thể dục quá sức)',
          '因为吃了太多冰激凌 (Vì ăn quá nhiều kem)',
          '因为熬夜工作了好几天 (Vì thức đêm làm việc nhiều ngày liền)',
        ],
        correctIndex: 0,
        explanationVi: 'Hải nói rõ với bác sĩ: “我前天淋了雨，昨天开始感冒、发烧.”',
      },
      {
        questionZh: '医生检查完后认为阿海的病情怎么样？',
        questionVi: 'Sau khi khám xong, bác sĩ đánh giá tình trạng của Hải thế nào?',
        options: [
          '非常严重，必须马上住院观察三天 (Rất nghiêm trọng, phải nhập viện theo dõi 3 ngày)',
          '只是普通感冒，不用住院，按时吃三天药就行 (Chỉ là cảm thông thường, không cần nhập viện, uống thuốc 3 ngày đúng giờ là ổn)',
          '不是感冒，只是牙疼引起的发烧 (Không phải cảm, chỉ là sốt do đau răng)',
          '完全健康，不用吃药也不用休息 (Hoàn toàn khỏe mạnh, không cần uống thuốc hay nghỉ ngơi)',
        ],
        correctIndex: 1,
        explanationVi: 'Bác sĩ kết luận: “放心，只是普通感冒，不用住院。我给你开三天药，回去必须按时吃药.”',
      },
      {
        questionZh: '关于锻炼身体，医生给了什么建议？',
        questionVi: 'Về việc tập thể dục, bác sĩ đã đưa ra lời khuyên gì?',
        options: [
          '每天坚持跑步发汗好得更快 (Mỗi ngày kiên trì chạy bộ ra mồ hôi sẽ nhanh khỏi hơn)',
          '以后不要再跑步锻炼了 (Sau này không nên chạy bộ tập thể dục nữa)',
          '生病期间别剧烈锻炼，等恢复健康后再慢慢锻炼 (Đang ốm đừng tập mạnh, đợi khỏe hẳn rồi tập từ từ)',
          '先去治好牙疼，第二天就能跑步 (Chữa khỏi đau răng trước, hôm sau là chạy được ngay)',
        ],
        correctIndex: 2,
        explanationVi: 'Bác sĩ dặn: “生病期间可要小心，千万别剧烈锻炼，得好好休息几天！等身体恢复健康了再慢慢锻炼.”',
      },
    ],
  },

  // =========================================================================
  // UNIT 10: Giải trí, Thể thao & Nghệ thuật (娱乐、运动与爱好)
  // =========================================================================
  {
    id: 'dlg-10',
    unitId: 10,
    titleZh: '报名参加学校运动会',
    titleVi: 'Đăng ký tham gia đại hội thể thao trường',
    settingVi: 'Ngoài sân bóng của trường, Phong và Hà trao đổi về việc đăng ký thi đấu đại hội thể thao và xem đêm văn nghệ.',
    lines: [
      {
        speaker: 'Phong (阿峰)',
        zh: '小河，下个月学校的秋季运动会就要开始了，你报名参加哪个比赛项目了？',
        pinyin: 'Xiǎo Hé, xià gè yuè xuéxiào de qiūjì yùndònghuì jiùyào kāishǐ le, nǐ bàomíng cānjiā nǎge bǐsài xiàngmù le?',
        vi: 'Tiểu Hà ơi, tháng sau đại hội thể thao mùa thu của trường sắp khai mạc rồi, cậu đăng ký tham gia nội dung thi đấu nào thế?',
      },
      {
        speaker: 'Hà (小河)',
        zh: '我对羽毛球最感兴趣，所以报了单打比赛！这几天放学后我都去体育馆的球场练习。',
        pinyin: 'Wǒ duì yǔmáoqiú zuì gǎn xìngqù, suǒyǐ bào le dāndǎ bǐsài! Zhè jǐ tiān fàngxué hòu wǒ dōu qù tǐyùguǎn de qiúchǎng liànxí.',
        vi: 'Mình hứng thú với cầu lông nhất, nên đã đăng ký thi đấu đơn rồi! Mấy hôm nay tan học mình đều ra sân ở nhà thi đấu luyện tập.',
      },
      {
        speaker: 'Phong (阿峰)',
        zh: '你打羽毛球打得那么好，上学期还得了不少分呢！我报了网球和跳高，不过最近跳得还不够高。',
        pinyin: 'Nǐ dǎ yǔmáoqiú dǎ de nàme hǎo, shàng xuéqī hái dé le bùshǎo fēn ne! Wǒ bào le wǎngqiú hé tiàogāo, búguò zuìjìn tiào de hái bú gòu gāo.',
        vi: 'Cậu đánh cầu lông giỏi thế cơ mà, học kỳ trước còn ghi được bao nhiêu điểm nữa! Mình đăng ký quần vợt với nhảy cao, nhưng dạo này nhảy vẫn chưa đủ cao.',
      },
      {
        speaker: 'Hà (小河)',
        zh: '别担心，体育老师说你很有当运动员的潜力，多练两周肯定能突破！对了，运动会结束后还有闭幕晚会，你去看吗？',
        pinyin: 'Bié dānxīn, tǐyù lǎoshī shuō nǐ hěn yǒu dāng yùndòngyuán de qiánlì, duō liàn liǎng zhōu kěndìng néng tūpò! Duìle, yùndònghuì jiéshù hòu hái yǒu bìmù wǎnhuì, nǐ qù kàn ma?',
        vi: 'Đừng lo, thầy thể dục bảo cậu có tố chất vận động viên lắm, tập thêm hai tuần chắc chắn bứt phá được! À mà sau đại hội còn có đêm dạ hội bế mạc, cậu có đi xem không?',
      },
      {
        speaker: 'Phong (阿峰)',
        zh: '当然去！听说音乐社团准备了一个非常精彩的表演节目，还有现场互动游戏呢。',
        pinyin: 'Dāngrán qù! Tīngshuō yīnyuè shètuán zhǔnbèi le yí gè fēicháng jīngcǎi de biǎoyǎn jiémù, hái yǒu xiànchǎng hùdòng yóuxì ne.',
        vi: 'Đương nhiên là đi rồi! Nghe nói câu lạc bộ âm nhạc chuẩn bị một tiết mục biểu diễn cực kỳ hoành tráng, lại còn có trò chơi tương tác trực tiếp nữa.',
      },
      {
        speaker: 'Hà (小河)',
        zh: '我妹妹对体育比赛不怎么感兴趣，她只喜欢一边听音乐一边画画，梦想长大当画家，晚会我带她一块儿去！',
        pinyin: 'Wǒ mèimei duì tǐyù bǐsài bù zěnme gǎn xìngqù, tā zhǐ xǐhuan yìbiān tīng yīnyuè yìbiān huàhuà, mèngxiǎng zhǎngdà dāng huàjiā, wǎnhuì wǒ dài tā yíkuàir qù!',
        vi: 'Em gái mình chẳng mấy hứng thú với thi đấu thể thao, nó chỉ thích vừa nghe nhạc vừa vẽ tranh, mơ lớn lên làm họa sĩ, đêm dạ hội mình dẫn nó đi cùng!',
      },
      {
        speaker: 'Phong (阿峰)',
        zh: '太好了！等比赛全部结束，周末咱们再约几个同学一起去爬山放松一下吧！',
        pinyin: 'Tài hǎo le! Děng bǐsài quánbù jiéshù, zhōumò zánmen zài yuē jǐ gè tóngxué yìqǐ qù páshān fàngsōng yíxià ba!',
        vi: 'Tuyệt vời! Đợi thi đấu kết thúc hết, cuối tuần tụi mình rủ thêm vài bạn trong lớp đi leo núi thư giãn một bữa nhé!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿峰报名参加了运动会的哪两个项目？',
        questionVi: 'Phong đã đăng ký tham gia hai môn nào của đại hội thể thao?',
        options: [
          '羽毛球和跳高 (Cầu lông và nhảy cao)',
          '网球和跳高 (Quần vợt và nhảy cao)',
          '羽毛球和网球 (Cầu lông và quần vợt)',
          '跑步和爬山 (Chạy bộ và leo núi)',
        ],
        correctIndex: 1,
        explanationVi: 'Phong nói rõ: “我报了网球和跳高” (Tiểu Hà mới là người đăng ký cầu lông).',
      },
      {
        questionZh: '关于小河的妹妹，下面哪一项是对的？',
        questionVi: 'Về em gái của Tiểu Hà, câu nào dưới đây là đúng?',
        options: [
          '她对体育比赛非常感兴趣 (Cô bé rất hứng thú với thi đấu thể thao)',
          '她是音乐社团的表演者 (Cô bé là người biểu diễn của câu lạc bộ âm nhạc)',
          '她喜欢一边听音乐一边画画，梦想当画家 (Cô bé thích vừa nghe nhạc vừa vẽ tranh, mơ làm họa sĩ)',
          '她报名参加了羽毛球单打比赛 (Cô bé đăng ký thi đơn môn cầu lông)',
        ],
        correctIndex: 2,
        explanationVi: 'Hà kể: “我妹妹对体育比赛不怎么感兴趣，她只喜欢一边听音乐一边画画，梦想长大当画家.”',
      },
      {
        questionZh: '比赛全部结束后，阿峰提议周末去做什么？',
        questionVi: 'Sau khi thi đấu kết thúc toàn bộ, Phong đề xuất cuối tuần đi làm gì?',
        options: [
          '去体育馆打网球 (Đến nhà thi đấu đánh quần vợt)',
          '在家听音乐、讲故事 (Ở nhà nghe nhạc, kể chuyện)',
          '参加晚会的互动游戏 (Tham gia trò chơi tương tác của đêm dạ hội)',
          '约几个同学一起去爬山放松 (Rủ mấy bạn học cùng đi leo núi thư giãn)',
        ],
        correctIndex: 3,
        explanationVi: 'Ở câu cuối, Phong rủ: “等比赛全部结束，周末咱们再约几个同学一起去爬山放松一下吧！”',
      },
    ],
  },
  // =========================================================================
  // UNIT 11: Học tập, Ngôn ngữ & Thi cử (学习、语言与考试)
  // =========================================================================
  {
    id: 'dlg-11',
    unitId: 11,
    titleZh: '在图书馆准备期末考试',
    titleVi: 'Ôn thi cuối kỳ ở thư viện',
    settingVi: 'Trong thư viện đại học, Minh và du học sinh người Trung Quốc tên Trần Hạo đang cùng ôn tập cho kỳ thi cuối kỳ.',
    lines: [
      {
        speaker: 'Minh (阿明)',
        zh: '陈浩，这学期快结束了，你们班级的同学最近都在忙着复习吧？',
        pinyin: 'Chén Hào, zhè xuéqī kuài jiéshù le, nǐmen bānjí de tóngxué zuìjìn dōu zài mángzhe fùxí ba?',
        vi: 'Trần Hạo ơi, học kỳ này sắp kết thúc rồi, các bạn trong lớp cậu dạo này đều đang bận ôn thi nhỉ?',
      },
      {
        speaker: 'Trần Hạo (陈浩)',
        zh: '对啊，每天放学后校园里的图书馆都坐满了人。你今天带了这么多课本和笔记，打算复习哪门课？',
        pinyin: 'Duì a, měitiān fàngxué hòu xiàoyuán lǐ de túshūguǎn dōu zuòmǎn le rén. Nǐ jīntiān dài le zhème duō kèběn hé bǐjì, dǎsuàn fùxí nǎ mén kè?',
        vi: 'Đúng thế, mỗi ngày tan học thư viện trong khuôn viên trường đều kín chỗ. Hôm nay cậu mang nhiều sách giáo khoa với vở ghi chép thế, định ôn môn nào đấy?',
      },
      {
        speaker: 'Minh (阿明)',
        zh: '上午先复习数学，下午专门练外语。刚才我翻到课文第三十八页，有好几个长句子我还是看不懂。',
        pinyin: 'Shàngwǔ xiān fùxí shùxué, xiàwǔ zhuānmén liàn wàiyǔ. Gāngcái wǒ fāndào kèwén dì-sānshíbā yè, yǒu hǎojǐ gè cháng jùzi wǒ háishì kàn bu dǒng.',
        vi: 'Buổi sáng ôn Toán trước, buổi chiều chuyên luyện ngoại ngữ. Lúc nãy mình lật tới trang 38 bài khóa, có mấy câu dài mình vẫn chưa đọc hiểu nổi.',
      },
      {
        speaker: 'Trần Hạo (陈浩)',
        zh: '拿给我看看！用铅笔把不懂的句子画出来，我按老师在黑板上讲的顺序给你再讲一遍。',
        pinyin: 'Ná gěi wǒ kànkan! Yòng qiānbǐ bǎ bù dǒng de jùzi huà chūlái, wǒ àn lǎoshī zài hēibǎn shàng jiǎng de shùnxù gěi nǐ zài jiǎng yí biàn.',
        vi: 'Đưa mình xem nào! Lấy bút chì gạch chân mấy câu chưa hiểu ra, mình giảng lại một lượt theo đúng trình tự thầy viết trên bảng đen cho cậu.',
      },
      {
        speaker: 'Minh (阿明)',
        zh: '太好了！你讲得这么清楚，我一下就记住了。对了，你作为留学生，平时是怎么练口语和提高成绩的？',
        pinyin: 'Tài hǎo le! Nǐ jiǎng de zhème qīngchu, wǒ yíxià jiù jìzhù le. Duìle, nǐ zuòwéi liúxuéshēng, píngshí shì zěnme liàn kǒuyǔ hé tígāo chéngjì de?',
        vi: 'Hay quá! Cậu giảng rõ ràng thế này mình nhớ ra ngay. À đúng rồi, là du học sinh, ngày thường cậu luyện nói và nâng cao điểm số bằng cách nào thế?',
      },
      {
        speaker: 'Trần Hạo (陈浩)',
        zh: '其实没什么秘诀，除了认真完成老师布置的作业和练习以外，多读课文、多跟不同年级的同学交流最有用。',
        pinyin: 'Qíshí méi shénme mìjué, chúle rènzhēn wánchéng lǎoshī bùzhì de zuòyè hé liànxí yǐwài, duō dú kèwén, duō gēn bù tóng niánjí de tóngxué jiāoliú zuì yǒuyòng.',
        vi: 'Thực ra chẳng có bí quyết gì đâu, ngoài việc làm kỹ bài tập và bài luyện thầy giao, đọc nhiều bài khóa và giao tiếp nhiều với các bạn khóa trên khóa dưới là hữu ích nhất.',
      },
      {
        speaker: 'Minh (阿明)',
        zh: '我从初中开始就羡慕能出国留学的人，希望我这学期外语能考出好成绩，明年也能去中国留学！',
        pinyin: 'Wǒ cóng chūzhōng kāishǐ jiù xiànmù néng chūguó liúxué de rén, xīwàng wǒ zhè xuéqī wàiyǔ néng kǎochū hǎo chéngjì, míngnián yě néng qù Zhōngguó liúxué!',
        vi: 'Từ hồi cấp hai mình đã ngưỡng mộ những người được đi du học rồi, mong học kỳ này môn ngoại ngữ mình thi đạt điểm cao để năm sau cũng sang Trung Quốc du học được!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿明在复习外语课文第三十八页时遇到了什么问题？',
        questionVi: 'Minh gặp vấn đề gì khi ôn trang 38 của bài khóa ngoại ngữ?',
        options: [
          '忘记带铅笔和笔记本了 (Quên mang bút chì và vở ghi chép)',
          '有好几个长句子看不懂 (Có mấy câu dài vẫn chưa đọc hiểu được)',
          '数学作业太多，写不完 (Bài tập toán quá nhiều, làm không xuể)',
          '找不到图书馆的座位 (Không tìm thấy chỗ ngồi trong thư viện)',
        ],
        correctIndex: 1,
        explanationVi: 'Minh nói: “刚才我翻到课文第三十八页，有好几个长句子我还是看不懂.”',
      },
      {
        questionZh: '陈浩觉得提高外语口语和成绩最有用的是什么？',
        questionVi: 'Trần Hạo cho rằng cách nào hữu ích nhất để nâng cao khẩu ngữ và thành tích ngoại ngữ?',
        options: [
          '只在宿舍里自己背黑板上的笔记 (Chỉ ở trong ký túc xá tự học thuộc ghi chép trên bảng)',
          '每天只复习数学，不用写外语作业 (Mỗi ngày chỉ ôn Toán, không cần làm bài tập ngoại ngữ)',
          '完成作业练习之余，多读课文、多跟同学交流 (Ngoài làm bài tập luyện tập, đọc nhiều bài khóa và giao tiếp nhiều với bạn học)',
          '找校长请假回家自学 (Xin hiệu trưởng nghỉ học về nhà tự ôn)',
        ],
        correctIndex: 2,
        explanationVi: 'Trần Hạo chia sẻ: “除了认真完成老师布置的作业和练习以外，多读课文、多跟不同年级的同学交流最有用.”',
      },
      {
        questionZh: '阿明有什么愿望？',
        questionVi: 'Minh có mong ước gì?',
        options: [
          '这学期外语考出好成绩，明年去中国留学 (Học kỳ này thi ngoại ngữ điểm cao, năm sau sang Trung Quốc du học)',
          '毕业以后回初中当数学老师 (Sau khi tốt nghiệp quay lại trường cấp hai làm giáo viên Toán)',
          '下周就能当上班级里的新班长 (Tuần sau trở thành lớp trưởng mới của lớp)',
          '去学校图书馆当图书管理员 (Vào thư viện trường làm thủ thư)',
        ],
        correctIndex: 0,
        explanationVi: 'Minh bày tỏ ở câu cuối: “希望我这学期外语能考出好成绩，明年也能去中国留学！”',
      },
    ],
  },

  // =========================================================================
  // UNIT 12: Công việc, Nghề nghiệp & Công sở (工作、职业与职场)
  // =========================================================================
  {
    id: 'dlg-12',
    unitId: 12,
    titleZh: '办公室里的项目讨论',
    titleVi: 'Thảo luận dự án trong văn phòng',
    settingVi: 'Chiều ngày làm việc tại văn phòng công ty, trưởng nhóm Quân và đồng nghiệp Nhung trao đổi về tiến độ dự án và cuộc họp với giám đốc.',
    lines: [
      {
        speaker: 'Quân (阿军)',
        zh: '小绒，咱们下午三点的部门会议马上就要开始了，参会同事的名单你都核对好了吗？',
        pinyin: 'Xiǎo Róng, zánmen xiàwǔ sān diǎn de bùmén huìyì mǎshàng jiùyào kāishǐ le, cānhuì tóngshì de míngdān nǐ dōu héduì hǎo le ma?',
        vi: 'Nhung ơi, cuộc họp phòng ban lúc 3 giờ chiều sắp bắt đầu rồi, danh sách đồng nghiệp tham dự em kiểm tra đối chiếu xong hết chưa?',
      },
      {
        speaker: 'Nhung (小绒)',
        zh: '都核对好了！只是小张今天发烧，上午向经理请假了，另外两位负责客户服务的同事已经到会议室了。',
        pinyin: 'Dōu héduì hǎo le! Zhǐshì Xiǎo Zhāng jīntiān fāshāo, shàngwǔ xiàng jīnglǐ qǐngjià le, lìngwài liǎng wèi fùzé kèhù fúwù de tóngshì yǐjīng dào huìyìshì le.',
        vi: 'Em đối chiếu xong hết rồi ạ! Chỉ có Tiểu Trương hôm nay bị sốt nên sáng đã xin giám đốc nghỉ phép, hai đồng nghiệp phụ trách chăm sóc khách hàng đã vào phòng họp rồi.',
      },
      {
        speaker: 'Quân (阿军)',
        zh: '好，那小张那部分工作这个工作日我们只能先分担着办。对了，上次客户提出的那个难题找到解决办法了吗？',
        pinyin: 'Hǎo, nà Xiǎo Zhāng nà bùfen gōngzuò zhège gōngzuòrì wǒmen zhǐ néng xiān fēndānzhe bàn. Duìle, shàng cì kèhù tíchū de nàge nántí zhǎodào jiějué bànfǎ le ma?',
        vi: 'Được, vậy phần việc của Tiểu Trương ngày làm việc hôm nay tụi mình đành san sẻ làm trước vậy. À, vấn đề khó khách hàng nêu lần trước tìm được cách giải quyết chưa?',
      },
      {
        speaker: 'Nhung (小绒)',
        zh: '我们换了一种新的工作方法，试了两次，现在已经彻底解决了！经理要求的质量标准我们也全部达到了。',
        pinyin: 'Wǒmen huàn le yì zhǒng xīn de gōngzuò fāngfǎ, shì le liǎng cì, xiànzài yǐjīng chèdǐ jiějué le! Jīnglǐ yāoqiú de zhìliàng biāozhǔn wǒmen yě quánbù dádào le.',
        vi: 'Tụi em đổi sang một phương pháp làm việc mới, thử hai lần, giờ đã giải quyết triệt để rồi ạ! Tiêu chuẩn chất lượng giám đốc yêu cầu tụi em cũng đạt đủ hết rồi.',
      },
      {
        speaker: 'Quân (阿军)',
        zh: '干得真漂亮！大家这段时间这么努力，连周末都在坚持优化方案，效率提高了不少。',
        pinyin: 'Gàn de zhēn piàoliang! Dàjiā zhè duàn shíjiān zhème nǔlì, lián zhōumò dōu zài jiānchí yōuhuà fāng’àn, xiàolǜ tígāo le bùshǎo.',
        vi: 'Làm tốt lắm! Thời gian này mọi người nỗ lực thế, ngay cả cuối tuần cũng kiên trì tối ưu phương án, hiệu suất tăng lên rõ rệt.',
      },
      {
        speaker: 'Nhung (小绒)',
        zh: '这次项目对我们团队来说是一次非常难得的机会，只要顺利完成，客户肯定会更信任我们。',
        pinyin: 'Zhè cì xiàngmù duì wǒmen tuánduì lái shuō shì yí cì fēicháng nándé de jīhuì, zhǐyào shùnlì wánchéng, kèhù kěndìng huì gèng xìnrèn wǒmen.',
        vi: 'Dự án lần này với nhóm mình là một cơ hội cực kỳ quý giá, chỉ cần hoàn thành suôn sẻ thì khách hàng chắc chắn sẽ tin tưởng mình hơn.',
      },
      {
        speaker: 'Quân (阿军)',
        zh: '走吧，咱们先去开会。等会议结束以后，我跟经理说一下，明天大家不用加班，早点儿下班好好休息！',
        pinyin: 'Zǒu ba, zánmen xiān qù kāihuì. Děng huìyì jiéshù yǐhòu, wǒ gēn jīnglǐ shuō yíxià, míngtiān dàjiā búyòng jiābān, zǎodiǎnr xiàbān hǎohǎo xiūxi!',
        vi: 'Đi thôi, mình vào họp trước đã. Đợi họp xong anh sẽ báo với giám đốc để ngày mai mọi người không cần tăng ca, tan làm sớm nghỉ ngơi cho khỏe!',
      },
    ],
    comprehension: [
      {
        questionZh: '小张为什么不能参加下午三点的会议？',
        questionVi: 'Tại sao Tiểu Trương không thể tham dự cuộc họp lúc 3 giờ chiều?',
        options: [
          '他出差去外地见客户了 (Anh ấy đi công tác tỉnh ngoài gặp khách hàng)',
          '他发烧了，上午向经理请了假 (Anh ấy bị sốt, buổi sáng đã xin giám đốc nghỉ phép)',
          '他忘记了开会时间，迟到了 (Anh ấy quên giờ họp nên bị đến muộn)',
          '他正在办公室整理参会名单 (Anh ấy đang ở văn phòng sắp xếp danh sách họp)',
        ],
        correctIndex: 1,
        explanationVi: 'Nhung báo cáo: “只是小张今天发烧，上午向经理请假了.”',
      },
      {
        questionZh: '上次客户提出的难题现在情况怎么样了？',
        questionVi: 'Vấn đề khó mà khách hàng nêu ra lần trước hiện giờ ra sao rồi?',
        options: [
          '还没想出办法，需要开会继续讨论 (Vẫn chưa nghĩ ra cách, cần họp bàn tiếp)',
          '只能等小张回来以后再解决 (Chỉ đành đợi Tiểu Trương quay lại mới giải quyết)',
          '换了新的工作方法，已经彻底解决了 (Đã đổi phương pháp làm việc mới và giải quyết triệt để rồi)',
          '没有达到经理要求的质量标准 (Chưa đạt được tiêu chuẩn chất lượng giám đốc yêu cầu)',
        ],
        correctIndex: 2,
        explanationVi: 'Nhung nói rõ: “我们换了一种新的工作方法，试了两次，现在已经彻底解决了！经理要求的质量标准我们也全部达到了.”',
      },
      {
        questionZh: '会议结束后，阿军打算跟经理说什么？',
        questionVi: 'Sau khi cuộc họp kết thúc, Quân định nói gì với giám đốc?',
        options: [
          '申请增加项目团队的人数 (Xin tăng thêm nhân sự cho nhóm dự án)',
          '要求给小张多放三天病假 (Đề nghị cho Tiểu Trương nghỉ ốm thêm 3 ngày)',
          '把下周的会议取消 (Hủy cuộc họp tuần tới)',
          '让团队明天不用加班，早点儿下班休息 (Để cả nhóm ngày mai không cần tăng ca, tan làm sớm nghỉ ngơi)',
        ],
        correctIndex: 3,
        explanationVi: 'Quân nói ở câu cuối: “等会议结束以后，我跟经理说一下，明天大家不用加班，早点儿下班好好休息！”',
      },
    ],
  },

  // =========================================================================
  // UNIT 13: Thời gian, Lịch trình & Kế hoạch (时间、安排与计划)
  // =========================================================================
  {
    id: 'dlg-13',
    unitId: 13,
    titleZh: '周末和放假安排',
    titleVi: 'Kế hoạch cuối tuần và kỳ nghỉ lễ',
    settingVi: 'Chiều thứ Sáu ở quán cà phê, Huy đợi Trang tới để bàn lịch trình cuối tuần và kỳ nghỉ lễ sắp tới.',
    lines: [
      {
        speaker: 'Trang (阿庄)',
        zh: '真不好意思，阿辉！我刚才在路上堵车了，让你等了半天，我又迟到了！',
        pinyin: 'Zhēn bù hǎoyìsi, Ā Huī! Wǒ gāngcái zài lùshàng dǔchē le, ràng nǐ děng le bàntiān, wǒ yòu chídào le!',
        vi: 'Thật ngại quá Huy ơi! Lúc nãy trên đường mình bị kẹt xe, để cậu đợi cả buổi, mình lại đến muộn rồi!',
      },
      {
        speaker: 'Huy (阿辉)',
        zh: '没关系，我也刚刚到不久！平时五点一刻路上就开始堵车，我今天提前出门才没迟到。',
        pinyin: 'Méi guānxi, wǒ yě gānggāng dào bùjiǔ! Píngshí wǔ diǎn yí kè lùshàng jiù kāishǐ dǔchē, wǒ jīntiān tíqián chūmén cái méi chídào.',
        vi: 'Không sao đâu, mình cũng vừa mới tới chưa lâu! Ngày thường 5 giờ 15 đường đã bắt đầu kẹt rồi, hôm nay mình ra sớm mới không bị muộn đấy.',
      },
      {
        speaker: 'Trang (阿庄)',
        zh: '好久没这样轻松坐下来喝杯茶了！最近加班太多，前天晚上我直到十一点才回到家。',
        pinyin: 'Hǎojiǔ méi zhèyàng qīngsōng zuò xiàlái hē bēi chá le! Zuìjìn jiābān tài duō, qiántiān wǎnshang wǒ zhídào shíyī diǎn cái huídào jiā.',
        vi: 'Lâu lắm rồi mới được ngồi thư thả uống tách trà thế này! Dạo gần đây tăng ca nhiều quá, tối hôm kia mãi đến 11 giờ mình mới về đến nhà.',
      },
      {
        speaker: 'Huy (阿辉)',
        zh: '你可得注意休息！对了，后天马上就要放假三天了，你这个周末有什么打算？',
        pinyin: 'Nǐ kě děi zhùyì xiūxi! Duìle, hòutiān mǎshàng jiùyào fàngjià sān tiān le, nǐ zhège zhōumò yǒu shénme dǎsuàn?',
        vi: 'Cậu phải chú ý nghỉ ngơi đấy! À mà ngày kia sắp được nghỉ lễ ba ngày ngay rồi, cuối tuần này cậu có dự định gì không?',
      },
      {
        speaker: 'Trang (阿庄)',
        zh: '我打算先睡个懒觉，然后把屋子整理整理，最后回老家看望父母。前年和去年我都忙着工作，已经很久没陪他们了。',
        pinyin: 'Wǒ dǎsuàn xiān shuì gè lǎnjiào, ránhòu bǎ wūzi zhěnglǐ zhěnglǐ, zuìhòu huí lǎojiā kànwàng fùmǔ. Qiánnián hé qùnián wǒ dōu mángzhe gōngzuò, yǐjīng hěn jiǔ méi péi tāmen le.',
        vi: 'Mình định ngủ nướng một giấc trước, sau đó dọn dẹp lại phòng, cuối cùng về quê thăm bố mẹ. Năm kia với năm ngoái mình đều mải làm việc, lâu lắm rồi chưa ở bên bố mẹ.',
      },
      {
        speaker: 'Huy (阿辉)',
        zh: '真好！我以前也不太习惯早早做计划，后来发现提前安排好时间，假期过得才充实。',
        pinyin: 'Zhēn hǎo! Wǒ yǐqián yě bú tài xíguàn zǎozǎo zuò jìhuà, hòulái fāxiàn tíqián ānpái hǎo shíjiān, jiàqī guò de cái chōngshí.',
        vi: 'Tuyệt quá! Trước đây mình cũng không quen lên kế hoạch sớm, sau này mới thấy sắp xếp thời gian trước thì kỳ nghỉ mới trọn vẹn.',
      },
      {
        speaker: 'Trang (阿庄)',
        zh: '没错！等以后咱们有长假了，比如明年或者后年，一定约上老朋友们一起出国玩一趟！',
        pinyin: 'Méicuò! Děng yǐhòu zánmen yǒu chángjià le, bǐrú míngnián huòzhě hòunián, yídìng yuēshàng lǎo péngyoumen yìqǐ chūguó wán yí tàng!',
        vi: 'Chuẩn luôn! Đợi sau này tụi mình có kỳ nghỉ dài, ví dụ sang năm hoặc năm sau nữa, nhất định rủ hội bạn cũ đi du lịch nước ngoài một chuyến!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿庄今天为什么迟到了？',
        questionVi: 'Tại sao hôm nay Trang bị đến muộn?',
        options: [
          '她在路上遇到了堵车 (Cô ấy bị kẹt xe trên đường)',
          '她在公司临时加班 (Cô ấy phải tăng ca đột xuất ở công ty)',
          '她记错了约会的时间 (Cô ấy nhớ nhầm giờ hẹn)',
          '她刚才回家拿东西去了 (Lúc nãy cô ấy quay về nhà lấy đồ)',
        ],
        correctIndex: 0,
        explanationVi: 'Trang xin lỗi ngay câu đầu: “我刚才在路上堵车了，让你等了半天，我又迟到了！”',
      },
      {
        questionZh: '阿庄前天晚上几点才回到家？',
        questionVi: 'Tối hôm kia mấy giờ Trang mới về đến nhà?',
        options: [
          '五点一刻 (5 giờ 15 phút)',
          '九点半 (9 giờ rưỡi)',
          '十一点 (11 giờ đêm)',
          '十二点 (12 giờ đêm)',
        ],
        correctIndex: 2,
        explanationVi: 'Trang than thở: “前天晚上我直到十一点才回到家.”',
      },
      {
        questionZh: '后天放假三天，阿庄的计划顺序是怎样的？',
        questionVi: 'Ngày kia nghỉ lễ ba ngày, thứ tự kế hoạch của Trang là gì?',
        options: [
          '先回老家，然后睡懒觉，最后出国玩 (Về quê trước, sau đó ngủ nướng, cuối cùng đi nước ngoài)',
          '先睡懒觉，然后整理屋子，最后回老家看父母 (Ngủ nướng trước, sau đó dọn phòng, cuối cùng về quê thăm bố mẹ)',
          '先加班工作，然后去喝茶，最后整理屋子 (Tăng ca trước, sau đó đi uống trà, cuối cùng dọn phòng)',
          '先去机场，然后接老朋友，最后去旅游 (Ra sân bay trước, sau đó đón bạn cũ, cuối cùng đi du lịch)',
        ],
        correctIndex: 1,
        explanationVi: 'Trang trình bày theo cấu trúc 先…然后…最后…: “我打算先睡个懒觉，然后把屋子整理整理，最后回老家看望父母.”',
      },
    ],
  },

  // =========================================================================
  // UNIT 14: Giao tiếp, Ứng xử & Lịch sự (交际、礼貌与沟通)
  // =========================================================================
  {
    id: 'dlg-14',
    unitId: 14,
    titleZh: '偶遇大学老同学',
    titleVi: 'Tình cờ gặp lại bạn cũ thời đại học',
    settingVi: 'Tình cờ chạm mặt nhau trong một hiệu sách lớn, Bình và Yến vui mừng trò chuyện và hẹn ngày tụ họp.',
    lines: [
      {
        speaker: 'Bình (阿平)',
        zh: '咦，你不是大学同学小燕吗？真没想到会在这里遇见你！你还认得我吗？',
        pinyin: 'Yí, nǐ bú shì dàxué tóngxué Xiǎo Yàn ma? Zhēn méi xiǎngdào huì zài zhèlǐ yùjiàn nǐ! Nǐ hái rènde wǒ ma?',
        vi: 'Ơ, chẳng phải bạn học đại học Tiểu Yến đấy sao? Không ngờ lại gặp cậu ở đây! Cậu còn nhận ra mình không?',
      },
      {
        speaker: 'Yến (小燕)',
        zh: '阿平！我怎么会忘记你呢？毕业以后一直没机会见面，你这些年过得怎样？',
        pinyin: 'Ā Píng! Wǒ zěnme huì wàngjì nǐ ne? Bìyè yǐhòu yìzhí méi jīhuì jiànmiàn, nǐ zhèxiē nián guò de zěnyàng?',
        vi: 'Bình ơi! Làm sao mình quên cậu được chứ? Từ hồi tốt nghiệp đến giờ chẳng có dịp gặp mặt, mấy năm nay cậu sống thế nào?',
      },
      {
        speaker: 'Bình (阿平)',
        zh: '挺好的，我现在在一家外贸公司工作。刚才听你跟店员对话，感觉你中文说得比以前更地道了！',
        pinyin: 'Tǐng hǎo de, wǒ xiànzài zài yì jiā wàimào gōngsī gōngzuò. Gāngcái tīng nǐ gēn diànyuán duìhuà, gǎnjué nǐ Zhōngwén shuō de bǐ yǐqián gèng dìdao le!',
        vi: 'Khá ổn cậu ạ, giờ mình làm ở một công ty ngoại thương. Lúc nãy nghe cậu nói chuyện với nhân viên hiệu sách, thấy tiếng Trung cậu nói tự nhiên hơn xưa nhiều!',
      },
      {
        speaker: 'Yến (小燕)',
        zh: '哈哈，过奖了！其实我刚进现在的公司时也很紧张，遇到听不懂的词都不知道怎么办，幸好新同事都非常欢迎我，给了我很多帮助。',
        pinyin: 'Hāhā, guòjiǎng le! Qíshí wǒ gāng jìn xiànzài de gōngsī shí yě hěn jǐnzhāng, yùdào tīng bu dǒng de cí dōu bù zhīdào zěnme bàn, xìnghǎo xīn tóngshì dōu fēicháng huānyíng wǒ, gěi le wǒ hěn duō bāngzhù.',
        vi: 'Haha, cậu khen quá lời rồi! Thực ra hồi mới vào công ty hiện tại mình cũng căng thẳng lắm, gặp từ nghe không hiểu chẳng biết làm sao, may mà đồng nghiệp mới ai cũng chào đón và giúp mình rất nhiều.',
      },
      {
        speaker: 'Bình (阿平)',
        zh: '你性格这么真诚，到哪儿都会受到大家欢迎的！对了，你对现在的行业了解得多吗？我最近想换方向，正想找人聊聊呢。',
        pinyin: 'Nǐ xìnggé zhème zhēnchéng, dào nǎr dōu huì shòudào dàjiā huānyíng de! Duìle, nǐ duì xiànzài de hángyè liǎojiě de duō ma? Wǒ zuìjìn xiǎng huàn fāngxiàng, zhèng xiǎng zhǎo rén liáoliao ne.',
        vi: 'Tính cậu chân thành thế, đi đâu cũng sẽ được mọi người yêu quý thôi! À, cậu có am hiểu nhiều về ngành hiện tại không? Dạo này mình đang muốn chuyển hướng, đúng lúc muốn tìm người trò chuyện tham khảo.',
      },
      {
        speaker: 'Yến (小燕)',
        zh: '我非常愿意回答你的问题！正好前面有家茶馆，如果你现在有空，咱们过去坐下来好好聊天儿吧，你同意吗？',
        pinyin: 'Wǒ fēicháng yuànyì huídá nǐ de wèntí! Zhènghǎo qiánmiàn yǒu jiā cháguǎn, rúguǒ nǐ xiànzài yǒukòng, zánmen guòqù zuò xiàlái hǎohǎo liáotiānr ba, nǐ tóngyì ma?',
        vi: 'Mình rất sẵn lòng giải đáp cho cậu! Vừa khéo phía trước có một quán trà, nếu giờ cậu rảnh thì mình sang đó ngồi trò chuyện kỹ nhé, cậu đồng ý không?',
      },
      {
        speaker: 'Bình (阿平)',
        zh: '求之不得！不过你刚才差点儿把雨伞忘在柜台上了，注意拿着呀！我相信咱们今天一定能聊得很开心！',
        pinyin: 'Qiúzhī-bùdé! Búguò nǐ gāngcái chàdiǎnr bǎ yǔsǎn wàng zài guìtái shàng le, zhùyì názhe ya! Wǒ xiāngxìn zánmen jīntiān yídìng néng liáo de hěn kāixīn!',
        vi: 'Còn gì bằng nữa! Mà lúc nãy cậu suýt để quên ô trên quầy thu ngân kìa, nhớ cầm theo nhé! Mình tin hôm nay tụi mình chắc chắn sẽ trò chuyện vui lắm đây!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿平和小燕是什么关系？',
        questionVi: 'Bình và Yến có mối quan hệ gì với nhau?',
        options: [
          '现在是同一家外贸公司的同事 (Hiện là đồng nghiệp cùng công ty ngoại thương)',
          '很久没见面的大学老同学 (Bạn học cũ thời đại học lâu ngày không gặp)',
          '刚认识的书店店员和顾客 (Nhân viên hiệu sách và khách hàng mới quen)',
          '住在同一个小区的邻居 (Hàng xóm ở cùng một khu chung cư)',
        ],
        correctIndex: 1,
        explanationVi: 'Bình hỏi ngay câu đầu: “你不是大学同学小燕吗？” và Yến đáp: “毕业以后一直没机会见面.”',
      },
      {
        questionZh: '小燕刚进现在公司时遇到了什么困难，后来怎么解决的？',
        questionVi: 'Khi mới vào công ty hiện tại, Yến gặp khó khăn gì và sau đó giải quyết ra sao?',
        options: [
          '同事不太热情，她只好自己学 (Đồng nghiệp không nhiệt tình nên cô phải tự học)',
          '遇到听不懂的词很紧张，但得到了新同事很多帮助 (Gặp từ nghe không hiểu rất căng thẳng, nhưng được đồng nghiệp mới giúp đỡ nhiều)',
          '每天都要加班，没有时间聊天儿 (Ngày nào cũng tăng ca, không có thời gian trò chuyện)',
          '因为忘记带伞感冒请假了 (Vì quên mang ô nên bị cảm phải xin nghỉ phép)',
        ],
        correctIndex: 1,
        explanationVi: 'Yến kể: “遇到听不懂的词都不知道怎么办，幸好新同事都非常欢迎我，给了我很多帮助.”',
      },
      {
        questionZh: '接下来他们打算去哪里做什么？',
        questionVi: 'Tiếp theo hai người dự định đi đâu làm gì?',
        options: [
          '去书店二楼买外语词典 (Lên tầng hai hiệu sách mua từ điển ngoại ngữ)',
          '去外贸公司参观办公室 (Đến công ty ngoại thương tham quan văn phòng)',
          '改天再约时间见面 (Hôm khác mới hẹn thời gian gặp lại)',
          '去前面的茶馆坐下来聊天儿 (Sang quán trà phía trước ngồi trò chuyện)',
        ],
        correctIndex: 3,
        explanationVi: 'Yến đề nghị: “正好前面有家茶馆…咱们过去坐下来好好聊天儿吧”, và Bình vui vẻ đồng ý (“求之不得！”).',
      },
    ],
  },

  // =========================================================================
  // UNIT 15: Công nghệ, Truyền thông & Tin tức (科技、网络与信息)
  // =========================================================================
  {
    id: 'dlg-15',
    unitId: 15,
    titleZh: '手机关机以后',
    titleVi: 'Sau khi điện thoại tắt nguồn',
    settingVi: 'Buổi sáng tại ký túc xá, Khoa hỏi An tại sao tối qua gọi điện không được và trao đổi về cách đọc tin tức, tra từ điển số.',
    lines: [
      {
        speaker: 'Khoa (阿科)',
        zh: '小安，昨晚我给你打了三个电话，你怎么一个也没接啊？号码没错吧？',
        pinyin: 'Xiǎo Ān, zuówǎn wǒ gěi nǐ dǎ le sān gè diànhuà, nǐ zěnme yí gè yě méi jiē a? Hàomǎ méi cuò ba?',
        vi: 'An ơi, tối qua mình gọi cho cậu ba cuộc điện thoại, sao cậu không nghe cuộc nào thế? Đâu có nhầm số đâu nhỉ?',
      },
      {
        speaker: 'An (小安)',
        zh: '对不起！昨晚我在准备报告，怕被消息打扰，就把手机关机了，刚刚才开机呢！你找我有急事吗？',
        pinyin: 'Duìbuqǐ! Zuówǎn wǒ zài zhǔnbèi bàogào, pà bèi xiāoxi dǎrǎo, jiù bǎ shǒujī guānjī le, gānggāng cái kāijī ne! Nǐ zhǎo wǒ yǒu jíshì ma?',
        vi: 'Xin lỗi nhé! Tối qua mình làm báo cáo, sợ bị tin nhắn làm phiền nên tắt nguồn điện thoại, vừa mới bật lại xong! Cậu tìm mình có việc gấp à?',
      },
      {
        speaker: 'Khoa (阿科)',
        zh: '我给你邮箱发了一封邮件，里面有个非常棒的科技新闻网站链接，你一直很关注这方面的新闻，我就赶紧发给你了。',
        pinyin: 'Wǒ gěi nǐ yóuxiāng fā le yì fēng yóujiàn, lǐmiàn yǒu gè fēicháng bàng de kējì xīnwén wǎngzhàn liànjiē, nǐ yìzhí hěn guānzhù zhè fāngmiàn de xīnwén, wǒ jiù gǎnjǐn fā gěi nǐ le.',
        vi: 'Mình gửi vào hòm thư cậu một bức email, trong đó có đường dẫn trang web tin tức công nghệ cực hay, thấy cậu lúc nào cũng quan tâm tin mảng này nên mình gửi ngay.',
      },
      {
        speaker: 'An (小安)',
        zh: '太感谢了！我这就打开笔记本电脑查收邮件。听说那个网站上还有免费的电子书和语音朗读？',
        pinyin: 'Tài gǎnxiè le! Wǒ zhè jiù dǎkāi bǐjìběn diànnǎo cháshōu yóujiàn. Tīngshuō nàge wǎngzhàn shàng hái yǒu miǎnfèi de diànzǐshū hé yǔyīn lǎngdú?',
        vi: 'Cảm ơn nhiều nhé! Mình mở máy tính xách tay kiểm tra email ngay đây. Nghe nói trên trang web đó còn có cả sách điện tử miễn phí và phần đọc âm thanh phải không?',
      },
      {
        speaker: 'Khoa (阿科)',
        zh: '没错！播音员的声音特别清楚，坐地铁的时候戴着耳机听，比捧着纸质报纸方便多了！',
        pinyin: 'Méicuò! Bōyīnyuán de shēngyīn tèbié qīngchu, zuò dìtiě de shíhou dàizhe ěrjī tīng, bǐ pěngzhe zhǐzhì bàozhǐ fāngbiàn duō le!',
        vi: 'Chuẩn luôn! Giọng phát thanh viên rõ ràng lắm, lúc đi tàu điện ngầm đeo tai nghe lên nghe tiện hơn ôm tờ báo giấy nhiều!',
      },
      {
        speaker: 'An (小安)',
        zh: '对了，看中文新闻遇到生词，我以前总要翻厚厚的字典和词典，现在直接在网页上一点就能查到。',
        pinyin: 'Duìle, kàn Zhōngwén xīnwén yùdào shēngcí, wǒ yǐqián zǒng yào fān hòuhòu de zìdiǎn hé cídiǎn, xiànzài zhíjiē zài wǎngyè shàng yì diǎn jiù néng chádào.',
        vi: 'Đúng rồi, đọc tin tiếng Trung gặp từ mới, trước đây mình toàn phải lật quyển tự điển với từ điển dày cộp, giờ bấm thẳng trên trang web là tra ra ngay.',
      },
      {
        speaker: 'Khoa (阿科)',
        zh: '是啊，科技让学习轻松多了。不过记住，以后忙完了可别忘了开机，免得朋友一封信也寄不到、一个电话也打不通！',
        pinyin: 'Shì a, kējì ràng xuéxí qīngsōng duō le. Búguò jìzhù, yǐhòu mángwán le kě bié wàng le kāijī, miǎnde péngyou yì fēng xìn yě jì bu dào, yí gè diànhuà yě dǎ bu tōng!',
        vi: 'Đúng vậy, công nghệ giúp việc học nhẹ nhàng hơn hẳn. Nhưng nhớ nhé, sau này làm xong việc đừng quên bật nguồn điện thoại, kẻo bạn bè gửi thư không tới, gọi điện chẳng thông!',
      },
    ],
    comprehension: [
      {
        questionZh: '小安昨晚为什么一个电话也没接？',
        questionVi: 'Tại sao tối qua An không nghe cuộc điện thoại nào cả?',
        options: [
          '他把手机弄丢了 (Anh ấy làm mất điện thoại)',
          '他在准备报告，怕被打扰就把手机关机了 (Anh ấy đang làm báo cáo, sợ bị làm phiền nên đã tắt nguồn)',
          '他的耳机坏了，听不见声音 (Tai nghe của anh ấy hỏng, không nghe thấy tiếng)',
          '他换了新的手机号码，没告诉阿科 (Anh ấy đổi số điện thoại mới mà chưa báo Khoa)',
        ],
        correctIndex: 1,
        explanationVi: 'An giải thích: “昨晚我在准备报告，怕被消息打扰，就把手机关机了，刚刚才开机呢！”',
      },
      {
        questionZh: '阿科给小安的邮箱发了什么内容？',
        questionVi: 'Khoa đã gửi nội dung gì vào hòm thư của An?',
        options: [
          '一份纸质报纸的扫描件 (Bản quét của một tờ báo giấy)',
          '一本厚厚的在线词典 (Một cuốn từ điển trực tuyến dày)',
          '一个科技新闻网站的链接 (Đường dẫn một trang web tin tức công nghệ)',
          '今晚会议的时间通知 (Thông báo thời gian cuộc họp tối nay)',
        ],
        correctIndex: 2,
        explanationVi: 'Khoa nói: “我给你邮箱发了一封邮件，里面有个非常棒的科技新闻网站链接.”',
      },
      {
        questionZh: '小安现在看中文新闻遇到生词时怎么查？',
        questionVi: 'Hiện nay khi đọc tin tiếng Trung gặp từ mới, An tra cứu bằng cách nào?',
        options: [
          '直接在网页上点击查询 (Bấm tra trực tiếp ngay trên trang web)',
          '翻桌子上厚厚的纸质字典 (Lật cuốn tự điển giấy dày trên bàn)',
          '打电话问留学朋友 (Gọi điện hỏi bạn du học sinh)',
          '跳过生词，完全不查 (Bỏ qua từ mới, không tra nữa)',
        ],
        correctIndex: 0,
        explanationVi: 'An kể: “现在直接在网页上一点就能查到” (Trước đây mới phải lật tự điển dày).',
      },
    ],
  },

  // =========================================================================
  // UNIT 16: Động từ hành động & Tương tác cốt lõi (核心动作与变化)
  // =========================================================================
  {
    id: 'dlg-16',
    unitId: 16,
    titleZh: '不见了的笔记本',
    titleVi: 'Cuốn sổ tay biến mất',
    settingVi: 'Trong phòng tự học, Thảo hốt hoảng đi tìm cuốn sổ tay ghi từ vựng bị lạc và nhờ Đạt giúp kiểm tra lại.',
    lines: [
      {
        speaker: 'Thảo (阿草)',
        zh: '阿达，大事不好了！我带过来的那本复习笔记不见了，里面还夹着两张重要的准考证呢！',
        pinyin: 'Ā Dá, dàshì bù hǎo le! Wǒ dài guòlái de nà běn fùxí bǐjì bújiàn le, lǐmiàn hái jiāzhe liǎng zhāng zhòngyào de zhǔnkǎozhèng ne!',
        vi: 'Đạt ơi, gay go to rồi! Cuốn sổ ôn thi mình mang theo biến mất rồi, bên trong còn kẹp hai tờ giấy báo dự thi quan trọng nữa!',
      },
      {
        speaker: 'Đạt (阿达)',
        zh: '你别急，先想想刚才发生了什么事。你是不是把本子放在书包外面，不小心丢在楼下咖啡厅了？',
        pinyin: 'Nǐ bié jí, xiān xiǎngxiang gāngcái fāshēng le shénme shì. Nǐ shì bu shì bǎ běnzi fàng zài shūbāo wàimiàn, bù xiǎoxīn diū zài lóuxià kāfēitīng le?',
        vi: 'Cậu đừng cuống, nhớ lại xem lúc nãy có chuyện gì xảy ra đã. Có phải cậu để sổ ngoài balô rồi vô ý đánh rơi ở quán cà phê tầng dưới không?',
      },
      {
        speaker: 'Thảo (阿草)',
        zh: '书包里里外外我都查了两遍，确实不在！不会是被别人错拿走了吧？',
        pinyin: 'Shūbāo lǐlǐ-wàiwài wǒ dōu chá le liǎng biàn, quèshí bú zài! Bú huì shì bèi biérén cuò názǒu le ba?',
        vi: 'Trong ngoài balô mình đều kiểm tra hai lượt từ đầu đến cuối rồi, đúng là không có! Không lẽ bị người khác cầm nhầm mất rồi sao?',
      },
      {
        speaker: 'Đạt (阿达)',
        zh: '别瞎猜，咱们分开行动：你去服务台查一下失物登记，我下楼顺着刚才走过的路再试着找一遍！',
        pinyin: 'Bié xiācāi, zánmen fēnkāi xíngdòng: nǐ qù fúwùtái chá yíxià shīwù dēngjì, wǒ xiàlóu shùnzhe gāngcái zǒuguo de lù zài shìzhe zhǎo yí biàn!',
        vi: 'Đừng đoán bừa, tụi mình chia nhau đi tìm: cậu ra quầy dịch vụ kiểm tra sổ đồ thất lạc, mình xuống tầng đi dọc theo đường lúc nãy tìm lại một lượt xem sao!',
      },
      {
        speaker: 'Thảo (阿草)',
        zh: '等等！你看那边的借书桌，刚才我把复习资料和课本分开的时候，好像顺手把笔记本放在那台打印机旁边了！',
        pinyin: 'Děngděng! Nǐ kàn nàbiān de jièshūzhuō, gāngcái wǒ bǎ fùxí zīliào hé kèběn fēnkāi de shíhou, hǎoxiàng shùnshǒu bǎ bǐjìběn fàng zài nà tái dǎyìnjī pángbiān le!',
        vi: 'Khoan đã! Cậu nhìn bàn mượn sách đằng kia kìa, lúc nãy khi tách tài liệu ôn tập với sách giáo khoa ra, hình như mình tiện tay đặt sổ ngay cạnh máy in đó rồi!',
      },
      {
        speaker: 'Đạt (阿达)',
        zh: '哈哈，真的在那里！我就说没丢嘛，你看被管理员好心收起来放进篮子里了。',
        pinyin: 'Hāhā, zhēn de zài nàlǐ! Wǒ jiù shuō méi diū ma, nǐ kàn bèi guǎnlǐyuán hǎoxīn shōu qǐlái fàngjìn lánzi lǐ le.',
        vi: 'Haha, đúng là ở đó thật! Mình đã bảo không mất được mà, cậu xem còn được bác quản lý tốt bụng cất gọn vào trong giỏ nữa kìa.',
      },
      {
        speaker: 'Thảo (阿草)',
        zh: '虚惊一场！真是太感谢你了，不然我今天的心情都要变成阴天了。我得马上把准考证放进包里拉好拉链！',
        pinyin: 'Xūjīng-yìchǎng! Zhēn shì tài gǎnxiè nǐ le, bùrán wǒ jīntiān de xīnqíng dōu yào biànchéng yīntiān le. Wǒ děi mǎshàng bǎ zhǔnkǎozhèng fàngjìn bāo lǐ lāhǎo lāliàn!',
        vi: 'Hú vía một phen! Cảm ơn cậu nhiều lắm, không thì tâm trạng hôm nay của mình chắc biến thành trời âm u mất. Mình phải cất ngay giấy báo dự thi vào túi kéo khóa lại mới được!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿草为什么这么着急寻找那本笔记本？',
        questionVi: 'Tại sao Thảo lại sốt ruột tìm cuốn sổ tay đó đến vậy?',
        options: [
          '那是她从图书馆借来的贵重书 (Đó là cuốn sách đắt tiền cô mượn ở thư viện)',
          '里面夹着两张重要的准考证 (Bên trong có kẹp hai tờ giấy báo dự thi quan trọng)',
          '里面夹着她的信用卡和护照 (Bên trong có kẹp thẻ tín dụng và hộ chiếu)',
          '那是朋友送给她的生日礼物 (Đó là món quà sinh nhật bạn tặng)',
        ],
        correctIndex: 1,
        explanationVi: 'Thảo nói ngay đầu bài: “我带过来的那本复习笔记不见了，里面还夹着两张重要的准考证呢！”',
      },
      {
        questionZh: '笔记本最后是在哪里发现的？',
        questionVi: 'Cuối cùng cuốn sổ tay được phát hiện ở đâu?',
        options: [
          '楼下咖啡厅的沙发下面 (Dưới ghế sofa quán cà phê tầng dưới)',
          '被别人错拿走，放在教室里 (Bị người khác cầm nhầm, để trong lớp học)',
          '借书桌打印机旁边的篮子里，被管理员收起来了 (Trong giỏ cạnh máy in ở bàn mượn sách, được bác quản lý cất giúp)',
          '就在阿草自己书包的最里面 (Ngay tận sâu bên trong balô của Thảo)',
        ],
        correctIndex: 2,
        explanationVi: 'Thảo nhớ ra mình để cạnh máy in ở bàn mượn sách, và Đạt xác nhận: “被管理员好心收起来放进篮子里了.”',
      },
      {
        questionZh: '阿草说“心情都要变成阴天了”是什么意思？',
        questionVi: 'Câu nói “tâm trạng sắp biến thành trời âm u rồi” của Thảo có ý nghĩa gì?',
        options: [
          '外面突然刮风下雨了 (Bên ngoài trời đột nhiên nổi gió đổ mưa)',
          '如果找不到，她会非常难过、心情很差 (Nếu không tìm thấy, cô ấy sẽ rất buồn và tâm trạng rất tệ)',
          '她打算明天阴天再去考试 (Cô ấy định đợi hôm sau trời râm mát mới đi thi)',
          '打印机坏了，纸张印得很黑 (Máy in hỏng, giấy in ra đen sì)',
        ],
        correctIndex: 1,
        explanationVi: 'Đây là cách ví von sinh động trong khẩu ngữ tiếng Trung: “心情变成阴天” chỉ tâm trạng trở nên u ám, buồn bã, tệ hại.',
      },
    ],
  },

  // =========================================================================
  // UNIT 17: Miêu tả Trạng thái, Mức độ & Đánh giá (状态描写与程度评价)
  // =========================================================================
  {
    id: 'dlg-17',
    unitId: 17,
    titleZh: '挑选学习软件',
    titleVi: 'Chọn ứng dụng học tiếng Trung',
    settingVi: 'Hai người bạn Việt Nam là Bảo và Nhi đang so sánh hai ứng dụng học tiếng Trung để chuẩn bị thi HSK 3.0.',
    lines: [
      {
        speaker: 'Bảo (阿宝)',
        zh: '小妮，你最近用的那个汉语学习软件怎么样？我下载了两个，功能看起来差不多，真不知道选哪个好。',
        pinyin: 'Xiǎo Nī, nǐ zuìjìn yòng de nàge Hànyǔ xuéxí ruǎnjiàn zěnmeyàng? Wǒ xiàzǎi le liǎng gè, gōngnéng kànqǐlái chàbuduō, zhēn bù zhīdào xuǎn nǎge hǎo.',
        vi: 'Nhi ơi, ứng dụng học tiếng Trung dạo này cậu dùng thế nào? Mình tải hai cái mà thấy tính năng xấp xỉ nhau, chẳng biết chọn cái nào nữa.',
      },
      {
        speaker: 'Nhi (小妮)',
        zh: '其实它们表面上像一样，但用起来体验完全不同！我现在用的这个界面简单极了，而且查常用词特别方便。',
        pinyin: 'Qíshí tāmen biǎomiàn shàng xiàng yíyàng, dàn yòng qǐlái tǐyàn wánquán bù tóng! Wǒ xiànzài yòng de zhège jièmiàn jiǎndān jí le, érqiě chá chángyòngcí tèbié fāngbiàn.',
        zh: '其实它们表面上看起来一样，但用起来体验完全不同！我现在用的这个界面简单极了，而且查常用词特别方便。',
        pinyin: 'Qíshí tāmen biǎomiàn shàng kànqǐlái yíyàng, dàn yòng qǐlái tǐyàn wánquán bù tóng! Wǒ xiànzài yòng de zhège jièmiàn jiǎndān jí le, érqiě chá chángyòngcí tèbié fāngbiàn.',
        vi: 'Thực ra bề ngoài chúng trông giống nhau nhưng dùng rồi mới thấy trải nghiệm khác hẳn! Cái mình đang dùng giao diện cực kỳ đơn giản, lại tra từ thông dụng tiện vô cùng.',
      },
      {
        speaker: 'Bảo (阿宝)',
        zh: '真的吗？另一个软件我也试了一下，虽然题库挺多的，但广告突然跳出来，用着真让人觉得奇怪又不舒服。',
        pinyin: 'Zhēn de ma? Lìng yí gè ruǎnjiàn wǒ yě shì le yíxià, suīrán tíkù tǐng duō de, dàn guǎnggào tūrán tiào chūlái, yòngzhe zhēn ràng rén juéde qíguài yòu bù shūfu.',
        vi: 'Thật à? Phần mềm kia mình cũng thử qua rồi, tuy kho đề khá nhiều nhưng quảng cáo cứ đột ngột nhảy ra, dùng thấy kỳ cục và khó chịu lắm.',
      },
      {
        speaker: 'Nhi (小妮)',
        zh: '对呀，免费软件一般都会有好多广告，但是我推荐的这款一点儿广告也没有，语法解释也写得挺清楚的。',
        pinyin: 'Duì ya, miǎnfèi ruǎnjiàn yìbān dōu huì yǒu hǎoduō guǎnggào, dànshì wǒ tuījiàn de zhè kuǎn yìdiǎnr guǎnggào yě méiyǒu, yǔfǎ jiěshì yě xiě de tǐng qīngchu de.',
        vi: 'Đúng thế, app miễn phí thường có rất nhiều quảng cáo, nhưng bản mình giới thiệu không có chút quảng cáo nào luôn, giải thích ngữ pháp viết cũng rất rõ ràng.',
      },
      {
        speaker: 'Bảo (阿宝)',
        zh: '它里面的例句难不难？我现在对很多常见语法还不太明白，太难的话肯定不行。',
        pinyin: 'Tā lǐmiàn de lìjù nán bu nán? Wǒ xiànzài duì hěn duō chángjiàn yǔfǎ hái bú tài míngbai, tài nán dehuà kěndìng bùxíng.',
        vi: 'Câu ví dụ bên trong có khó không? Hiện giờ nhiều mẫu ngữ pháp hay gặp mình vẫn chưa hiểu rõ lắm, khó quá thì chắc chắn không ổn đâu.',
      },
      {
        speaker: 'Nhi (小妮)',
        zh: '放心，它把难度分得很细，例句都跟日常生活一样容易理解，对准备三级考试特别有用！',
        pinyin: 'Fàngxīn, tā bǎ nándù fēn de hěn xì, lìjù dōu gēn rìcháng shēnghuó yíyàng róngyì lǐjiě, duì zhǔnbèi sān jí kǎoshì tèbié yǒuyòng!',
        vi: 'Yên tâm, app chia độ khó chi tiết lắm, câu ví dụ dễ hiểu y như giao tiếp đời thường, cực kỳ hữu ích cho việc ôn thi HSK 3!',
      },
      {
        speaker: 'Bảo (阿宝)',
        zh: '行！听你这么一说我就彻底明白了，我差一点儿就选错了，马上跟你用同一个软件！',
        pinyin: 'Xíng! Tīng nǐ zhème yì shuō wǒ jiù chèdǐ míngbai le, wǒ chà yìdiǎnr jiù xuǎncuò le, mǎshàng gēn nǐ yòng tóng yí gè ruǎnjiàn!',
        vi: 'Chốt luôn! Nghe cậu nói xong mình hiểu rõ rồi, suýt chút nữa thì chọn nhầm, mình dùng cùng app với cậu ngay đây!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿宝为什么不喜欢另一个学习软件？',
        questionVi: 'Tại sao Bảo không thích phần mềm học tập kia?',
        options: [
          '题库里的题目太少了 (Số câu hỏi trong kho đề quá ít)',
          '广告总是突然跳出来，让人不舒服 (Quảng cáo cứ bất ngờ bật ra khiến người dùng khó chịu)',
          '价格太贵，需要信用卡付款 (Giá quá đắt, bắt trả bằng thẻ tín dụng)',
          '不能在手机上下载安装 (Không thể tải và cài trên điện thoại)',
        ],
        correctIndex: 1,
        explanationVi: 'Bảo nhận xét: “虽然题库挺多的，但广告突然跳出来，用着真让人觉得奇怪又不舒服.”',
      },
      {
        questionZh: '小妮推荐的这款软件有哪些优点？',
        questionVi: 'Phần mềm Nhi giới thiệu có những ưu điểm nào?',
        options: [
          '界面简单、无广告、查常用词方便、语法清楚 (Giao diện đơn giản, không quảng cáo, tra từ thông dụng tiện, giải thích ngữ pháp rõ ràng)',
          '可以一边玩游戏一边看电影 (Có thể vừa chơi game vừa xem phim)',
          '只有最高级的难题，没有简单例句 (Chỉ có đề khó cấp cao nhất, không có ví dụ đơn giản)',
          '不需要网络也能联系老师上课 (Không cần mạng vẫn gọi thầy học trực tiếp được)',
        ],
        correctIndex: 0,
        explanationVi: 'Nhi liệt kê: giao diện cực đơn giản (界面简单极了), tra từ tiện (查常用词特别方便), không quảng cáo (一点儿广告也没有), ngữ pháp rõ ràng (语法解释写得挺清楚的).',
      },
      {
        questionZh: '对话最后，阿宝做出了什么决定？',
        questionVi: 'Cuối cuộc trò chuyện, Bảo đã đưa ra quyết định gì?',
        options: [
          '两个软件都不用，只看纸质课本 (Không dùng cả hai app, chỉ đọc sách giấy)',
          '同时使用两个软件对比效果 (Dùng song song cả hai phần mềm để so sánh)',
          '决定和小妮用同一个学习软件 (Quyết định dùng cùng một ứng dụng học tập với Nhi)',
          '暂时不考三级了，明年再准备 (Tạm thời không thi HSK 3 nữa, sang năm mới ôn)',
        ],
        correctIndex: 2,
        explanationVi: 'Bảo chốt: “行！…马上跟你用同一个软件！”',
      },
    ],
  },

  // =========================================================================
  // UNIT 18: Liên từ, Phó từ & Lập luận câu phức (连词、副词与逻辑表达)
  // =========================================================================
  {
    id: 'dlg-18',
    unitId: 18,
    titleZh: '坚持学汉语的秘诀',
    titleVi: 'Bí quyết kiên trì học tiếng Trung',
    settingVi: 'Trong buổi sinh hoạt câu lạc bộ tiếng Trung, Kiên hỏi chị khóa trên Phương về cách học ngữ pháp câu phức và duy trì thói quen mỗi ngày.',
    lines: [
      {
        speaker: 'Kiên (阿坚)',
        zh: '芳姐，我一直很佩服你！你不但汉语说得非常流利，而且还能看懂中文小说，你平时是怎么学的呀？',
        pinyin: 'Fāng jiě, wǒ yìzhí hěn pèifú nǐ! Nǐ búdàn Hànyǔ shuō de fēicháng liúlì, érqiě hái néng kàndǒng Zhōngwén xiǎoshuō, nǐ píngshí shì zěnme xué de ya?',
        vi: 'Chị Phương ơi, em luôn rất nể chị! Chị không những nói tiếng Trung cực kỳ trôi chảy, mà còn đọc hiểu cả tiểu thuyết tiếng Trung nữa, ngày thường chị học cách nào thế ạ?',
      },
      {
        speaker: 'Phương (芳姐)',
        zh: '其实我刚开始学的时候也觉得很难，可是后来我发现，只要方法对了，汉语就会越学越有意思！',
        pinyin: 'Qíshí wǒ gāng kāishǐ xué de shíhou yě juéde hěn nán, kěshì hòulái wǒ fāxiàn, zhǐyào fāngfǎ duì le, Hànyǔ jiù huì yuè xué yuè yǒuyìsi!',
        vi: 'Thực ra hồi mới bắt đầu học chị cũng thấy khó lắm, nhưng sau này chị phát hiện chỉ cần đúng phương pháp thì tiếng Trung càng học càng thấy thú vị!',
      },
      {
        speaker: 'Kiên (阿坚)',
        zh: '可我总是背完生词过两天就忘，如果每天工作太忙的话，几乎连半个小时复习时间都挤不出来，怎么办？',
        pinyin: 'Kě wǒ zǒngshì bèiwán shēngcí guò liǎng tiān jiù wàng, rúguǒ měitiān gōngzuò tài máng dehuà, jīhū lián bàn gè xiǎoshí fùxí shíjiān dōu jǐ bu chūlái, zěnme bàn?',
        vi: 'Nhưng em lúc nào cũng học xong từ mới qua hai hôm là quên, nếu ngày nào việc bận quá thì hầu như ngay cả nửa tiếng ôn bài cũng không thu xếp nổi, phải làm sao ạ?',
      },
      {
        speaker: 'Phương (芳姐)',
        zh: '不用一次背很多！你可以利用碎片时间，比如坐车的时候一边听录音，一边小声跟读，或者用卡片复习十个词。',
        pinyin: 'Búyòng yí cì bèi hěn duō! Nǐ kěyǐ lìyòng suìpiàn shíjiān, bǐrú zuòchē de shíhou yìbiān tīng lùyīn, yìbiān xiǎoshēng gēndú, huòzhě yòng kǎpiàn fùxí shí gè cí.',
        vi: 'Không cần học một lúc quá nhiều đâu! Em có thể tận dụng thời gian rảnh vụn vặt, ví dụ lúc đi xe vừa nghe băng vừa nhẩm đọc theo, hoặc dùng thẻ ôn mười từ.',
      },
      {
        speaker: 'Kiên (阿坚)',
        zh: '那语法呢？像“只要”和“只有”，我常常把它们弄混，写句子的时候总觉得不顺。',
        pinyin: 'Nà yǔfǎ ne? Xiàng “zhǐyào” hé “zhǐyǒu”, wǒ chángcháng bǎ tāmen nònghùn, xiě jùzi de shíhou zǒng juéde bú shùn.',
        vi: 'Còn ngữ pháp thì sao ạ? Như “只要” và “只有”, em hay bị nhầm lẫn chúng với nhau, lúc đặt câu cứ thấy không xuôi.',
      },
      {
        speaker: 'Phương (芳姐)',
        zh: '学习语法不能只是死记公式，只有多造跟自己生活有关的句子，才能真正掌握！先记住典型例句，然后试着自己替换词语。',
        pinyin: 'Xuéxí yǔfǎ bù néng zhǐshì sǐjì gōngshì, zhǐyǒu duō zào gēn zìjǐ shēnghuó yǒuguān de jùzi, cái néng zhēnzhèng zhǎngwò! Xiān jìzhù diǎnxíng lìjù, ránhòu shìzhe zìjǐ tìhuàn cíyǔ.',
        vi: 'Học ngữ pháp không thể chỉ học vẹt công thức, chỉ có tự đặt thật nhiều câu gắn với đời sống của mình thì mới thực sự làm chủ được! Em nhớ kỹ câu mẫu tiêu biểu trước, sau đó tự thử thay từ vào.',
      },
      {
        speaker: 'Kiên (阿坚)',
        zh: '听您这么一讲，我心里更有信心了！看来以后不能偷懒，只能每天踏踏实实坚持练习了！',
        pinyin: 'Tīng nín zhème yì jiǎng, wǒ xīnlǐ gèng yǒu xìnxīn le! Kànlái yǐhòu bù néng tōulǎn, zhǐ néng měitiān tātā-shíshí jiānchí liànxí le!',
        vi: 'Nghe chị chỉ dẫn thế này trong lòng em tự tin hơn hẳn! Xem ra sau này không được lười biếng, chỉ có cách kiên trì luyện tập chắc chắn mỗi ngày thôi!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿坚在学习汉语时遇到了什么困扰？',
        questionVi: 'Kiên gặp rắc rối gì khi học tiếng Trung?',
        options: [
          '找不到合适的中文小说看 (Không tìm được tiểu thuyết tiếng Trung phù hợp)',
          '总是背完生词很快就忘，工作忙时几乎没时间复习，而且常混淆语法 (Học từ mới hay quên, bận việc hầu như không có thời gian ôn và hay nhầm ngữ pháp)',
          '不敢在俱乐部里跟别人说话 (Không dám nói chuyện với người khác ở câu lạc bộ)',
          '不知道去哪里下载录音材料 (Không biết tải tài liệu âm thanh ở đâu)',
        ],
        correctIndex: 1,
        explanationVi: 'Kiên nêu rõ: hay quên từ mới sau hai ngày, bận việc không có nửa tiếng ôn, và thường nhầm các cặp ngữ pháp như 只要/只有.',
      },
      {
        questionZh: '对于工作忙、时间少的情况，芳姐给了什么建议？',
        questionVi: 'Với tình huống bận rộn, ít thời gian, chị Phương đã khuyên thế nào?',
        options: [
          '辞掉工作，每天在家学五个小时 (Nghỉ việc để ở nhà học 5 tiếng mỗi ngày)',
          '周末一次性背完两百个生词 (Cuối tuần học thuộc một lần 200 từ mới)',
          '利用坐车等碎片时间，一边听录音一边跟读或用卡片复习 (Tận dụng thời gian vụn lúc đi xe để vừa nghe vừa đọc theo hoặc ôn bằng thẻ)',
          '先把生词放一放，只练听力就行 (Tạm gác từ mới lại, chỉ cần luyện nghe)',
        ],
        correctIndex: 2,
        explanationVi: 'Chị Phương khuyên: “你可以利用碎片时间，比如坐车的时候一边听录音，一边小声跟读，或者用卡片复习十个词.”',
      },
      {
        questionZh: '芳姐认为怎样才能真正掌握语法？',
        questionVi: 'Chị Phương cho rằng làm thế nào mới thực sự nắm vững ngữ pháp?',
        options: [
          '把所有语法公式抄写十遍 (Chép lại toàn bộ công thức ngữ pháp mười lần)',
          '只看视频课，不用自己造句 (Chỉ xem video bài giảng, không cần tự đặt câu)',
          '每天只读一篇长篇中文小说 (Mỗi ngày chỉ đọc một cuốn tiểu thuyết dài)',
          '先记典型例句，再多造与自己生活有关的句子并替换词语 (Nhớ câu mẫu tiêu biểu trước, đặt nhiều câu gắn với đời sống và thay từ luyện tập)',
        ],
        correctIndex: 3,
        explanationVi: 'Chị Phương nhấn mạnh bằng mẫu 只有…才…: “只有多造跟自己生活有关的句子，才能真正掌握！先记住典型例句，然后试着自己替换词语.”',
      },
    ],
  },

  // =========================================================================
  // UNIT 19: Xã hội, Văn hóa & Đời sống hiện đại (社会、文化与生活观念)
  // =========================================================================
  {
    id: 'dlg-19',
    unitId: 19,
    titleZh: '聊一聊新年和传统文化',
    titleVi: 'Trò chuyện về Tết năm mới và văn hóa truyền thống',
    settingVi: 'Trong buổi giao lưu văn hóa quốc tế, sinh viên Việt Nam tên Quang và bạn người Trung Quốc tên Chu Minh chia sẻ phong tục đón Tết của hai nước.',
    lines: [
      {
        speaker: 'Chu Minh (周明)',
        zh: '阿光，下个月就要过新年了！听说在你们国家，春节也是全年最重要的传统节日，对吗？',
        pinyin: 'Ā Guāng, xià gè yuè jiùyào guò xīnnián le! Tīngshuō zài nǐmen guójiā, Chūnjié yě shì quánnián zuì zhòngyào de chuántǒng jiérì, duì ma?',
        vi: 'Quang ơi, tháng sau là sắp đón năm mới rồi! Nghe nói ở đất nước cậu, Tết Nguyên đán cũng là ngày lễ truyền thống quan trọng nhất năm phải không?',
      },
      {
        speaker: 'Quang (阿光)',
        zh: '没错！我们两国的文化在历史上有很多相似的地方。新年快到的时候，我们市里到处都挂着红灯笼，摆满了桃花和金橘。',
        pinyin: 'Méicuò! Wǒmen liǎng guó de wénhuà zài lìshǐ shàng yǒu hěn duō xiāngsì de dìfang. Xīnnián kuài dào de shíhou, wǒmen shì lǐ dàochù dōu guàzhe hóng dēnglong, bǎimǎn le táohuā hé jīnjú.',
        vi: 'Đúng vậy! Văn hóa hai nước chúng ta trong lịch sử có rất nhiều điểm tương đồng. Khi Tết sắp tới, khắp nơi trong thành phố tụi mình đều treo đèn lồng đỏ, bày đầy hoa đào và quất cảnh.',
      },
      {
        speaker: 'Chu Minh (周明)',
        zh: '真热闹！除了贴春联、给小朋友发红包以外，你们过节一般还会吃什么特别的传统食物？',
        pinyin: 'Zhēn rènao! Chúle tiē chūnlián, gěi xiǎo péngyou fā hóngbāo yǐwài, nǐmen guòjié yìbān hái huì chī shénme tèbié de chuántǒng shíwù?',
        vi: 'Náo nhiệt thật đấy! Ngoài dán câu đối, lì xì cho trẻ nhỏ ra, lúc ăn Tết bên cậu thường còn ăn món truyền thống đặc biệt gì nữa?',
      },
      {
        speaker: 'Quang (阿光)',
        zh: '我们家每年都会全家人坐在一块儿包方形的粽子！老人和孩子围在桌子中间聊天儿，那种团圆的生活氛围特别温暖。',
        pinyin: 'Wǒmen jiā měinián dōu huì quánjiārén zuò zài yíkuàir bāo fāngxíng de zòngzi! Lǎorén hé háizi wéi zài zhuōzi zhōngjiān liáotiānr, nà zhǒng tuányuán de shēnghuó fēnwéi tèbié wēnnuǎn.',
        vi: 'Nhà mình năm nào cả gia đình cũng quây quần cùng nhau gói bánh chưng hình vuông! Người lớn tuổi và trẻ nhỏ ngồi quanh bàn trò chuyện, bầu không khí sum vầy đó ấm áp vô cùng.',
      },
      {
        speaker: 'Chu Minh (周明)',
        zh: '太有意思了！我们北方过年主要吃饺子，其他地区像南方也有吃年糕的习俗。我觉得每种节日美食背后，都有一段动人的历史故事。',
        pinyin: 'Tài yǒuyìsi le! Wǒmen běifāng guònián zhǔyào chī jiǎozi, qítā dìqū xiàng nánfāng yě yǒu chī niángāo de xísú. Wǒ juéde měi zhǒng jiérì měishí bèihòu, dōu yǒu yí duàn dòngrén de lìshǐ gùshi.',
        vi: 'Thú vị quá! Miền Bắc bên mình ăn Tết chủ yếu ăn bánh chẻo, các vùng khác như miền Nam cũng có tục ăn bánh tổ (niên cao). Mình thấy đằng sau mỗi món ngon ngày lễ đều có một câu chuyện lịch sử đầy cảm xúc.',
      },
      {
        speaker: 'Quang (阿光)',
        zh: '说得真好！以前我只学语言，很少了解别的国家的习俗；现在语言水平提高了，才真正懂得文化交流多么迷人。',
        pinyin: 'Shuō de zhēn hǎo! Yǐqián wǒ zhǐ xué yǔyán, hěn shǎo liǎojiě biéde guójiā de xísú; xiànzài yǔyán shuǐpíng tígāo le, cái zhēnzhèng dǒngde wénhuà jiāoliú duōme mírén.',
        vi: 'Cậu nói hay quá! Trước đây mình chỉ học ngôn ngữ, ít tìm hiểu phong tục nước khác; giờ trình độ ngoại ngữ khá hơn mới thực sự hiểu giao lưu văn hóa cuốn hút đến nhường nào.',
      },
      {
        speaker: 'Chu Minh (周明)',
        zh: '世界这么大，不同文化摆在我们面前，等着我们去发现！今年春节如果你不回国，就来我家跟我们一块儿过节吧！',
        pinyin: 'Shìjiè zhème dà, bù tóng wénhuà bǎi zài wǒmen miànqián, děngzhe wǒmen qù fāxiàn! Jīnnián Chūnjié rúguǒ nǐ bù huíguó, jiù lái wǒ jiā gēn wǒmen yíkuàir guòjié ba!',
        vi: 'Thế giới rộng lớn thế này, biết bao nền văn hóa khác nhau đang mở ra trước mắt chờ tụi mình khám phá! Tết năm nay nếu cậu không về nước thì sang nhà mình đón Tết cùng gia đình mình nhé!',
      },
    ],
    comprehension: [
      {
        questionZh: '新年快到时，阿光家乡的城市里有什么景象？',
        questionVi: 'Khi Tết sắp đến, thành phố quê hương của Quang có khung cảnh thế nào?',
        options: [
          '到处下大雪，大家都待在家里 (Khắp nơi tuyết rơi dày, ai cũng ở trong nhà)',
          '到处挂着红灯笼，摆满了桃花和金橘 (Khắp nơi treo đèn lồng đỏ, bày đầy hoa đào và quất cảnh)',
          '所有商店都关门放假一个月 (Mọi cửa hàng đều đóng cửa nghỉ một tháng)',
          '大家都在广场上举行运动会 (Mọi người đều tổ chức đại hội thể thao ngoài quảng trường)',
        ],
        correctIndex: 1,
        explanationVi: 'Quang miêu tả: “新年快到的时候，我们市里到处都挂着红灯笼，摆满了桃花和金橘.”',
      },
      {
        questionZh: '周明家乡和中国南方过年分别有哪些饮食习俗？',
        questionVi: 'Quê Chu Minh (miền Bắc) và miền Nam Trung Quốc có phong tục ẩm thực ngày Tết gì?',
        options: [
          '北方吃方形粽子，南方吃烤鸡 (Miền Bắc ăn bánh chưng vuông, miền Nam ăn gà nướng)',
          '北方和南方都只吃方便面 (Cả miền Bắc và miền Nam đều chỉ ăn mì gói)',
          '北方主要吃饺子，南方有吃年糕的习俗 (Miền Bắc chủ yếu ăn bánh chẻo, miền Nam có tục ăn bánh tổ)',
          '北方吃月饼，南方吃蛋糕 (Miền Bắc ăn bánh trung thu, miền Nam ăn bánh ngọt)',
        ],
        correctIndex: 2,
        explanationVi: 'Chu Minh nói: “我们北方过年主要吃饺子，其他地区像南方也有吃年糕的习俗.”',
      },
      {
        questionZh: '对话最后，周明向阿光发出了什么邀请？',
        questionVi: 'Cuối bài hội thoại, Chu Minh đã gửi lời mời gì tới Quang?',
        options: [
          '如果今年春节不回国，就来周明家一块儿过节 (Nếu Tết năm nay không về nước thì sang nhà Chu Minh đón Tết cùng)',
          '一起去图书馆查关于历史的资料 (Cùng đi thư viện tra tài liệu về lịch sử)',
          '下周一起去别的国家旅游 (Tuần sau cùng nhau đi du lịch nước khác)',
          '一块儿报名参加汉语水平考试 (Cùng đăng ký thi đánh giá năng lực tiếng Trung)',
        ],
        correctIndex: 0,
        explanationVi: 'Chu Minh mời ở câu cuối: “今年春节如果你不回国，就来我家跟我们一块儿过节吧！”',
      },
    ],
  },

  // =========================================================================
  // UNIT 20: Tư duy, Quyết định & Tổng ôn về đích (思考、决定与冲刺总复习)
  // =========================================================================
  {
    id: 'dlg-20',
    unitId: 20,
    titleZh: '毕业前的选择与冲刺',
    titleVi: 'Lựa chọn trước tốt nghiệp và chặng nước rút',
    settingVi: 'Trước kỳ thi HSK 3 và đợt tốt nghiệp, Thu trao đổi với anh cố vấn học tập Minh Vũ về việc chọn việc làm hay học tiếp.',
    lines: [
      {
        speaker: 'Thu (阿秋)',
        zh: '明宇哥，关于毕业以后的选择，我最近想了好久，一直拿不定主意，想听听你的看法。',
        pinyin: 'Míngyǔ gē, guānyú bìyè yǐhòu de xuǎnzé, wǒ zuìjìn xiǎng le hǎojiǔ, yìzhí ná bu dìng zhǔyi, xiǎng tīngting nǐ de kànfǎ.',
        vi: 'Anh Minh Vũ ơi, về lựa chọn sau khi tốt nghiệp, dạo này em suy nghĩ lâu lắm rồi mà mãi chưa quyết định được, muốn nghe ý kiến của anh ạ.',
      },
      {
        speaker: 'Minh Vũ (明宇)',
        zh: '你现在主要面临哪两个方向？是先找工作积累经验，还是继续申请去中国读研究生？',
        pinyin: 'Nǐ xiànzài zhǔyào miànlín nǎ liǎng gè fāngxiàng? Shì xiān zhǎo gōngzuò jīlěi jīngyàn, háishì jìxù shēnqǐng qù Zhōngguó dú yánjiūshēng?',
        vi: 'Hiện tại em chủ yếu đang phân vân giữa hai hướng nào? Đi làm trước tích lũy kinh nghiệm hay tiếp tục nộp hồ sơ sang Trung Quốc học thạc sĩ?',
      },
      {
        speaker: 'Thu (阿秋)',
        zh: '对！我原以为出国读研手续大概很简单，其实查了有关资料才发现，除了成绩以外，还得尽快拿到汉语三级以上的证书。',
        pinyin: 'Duì! Wǒ yuán yǐwéi chūguó dúyán shǒuxù dàgài hěn jiǎndān, qíshí chá le yǒuguān zīliào cái fāxiàn, chúle chéngjì yǐwài, hái děi jǐnkuài nádào Hànyǔ sān jí yǐshàng de zhèngshū.',
        vi: 'Đúng ạ! Ban đầu em cứ tưởng thủ tục đi học thạc sĩ nước ngoài chắc đơn giản, thực ra tra tài liệu liên quan mới biết ngoài bảng điểm ra còn phải sớm lấy chứng chỉ HSK cấp 3 trở lên.',
      },
      {
        speaker: 'Minh Vũ (明宇)',
        zh: '我当然支持你追求更高的目标！但我认为，做决定之前最好根据自己的兴趣和实际需要来选，别盲目受别人的影响。',
        pinyin: 'Wǒ dāngrán zhīchí nǐ zhuīqiú gèng gāo de mùbiāo! Dàn wǒ rènwéi, zuò juédìng zhīqián zuìhǎo gēnjù zìjǐ de xìngqù hé shíjì xūyào lái xuǎn, bié mángmù shòu biérén de yǐngxiǎng.',
        vi: 'Anh đương nhiên ủng hộ em theo đuổi mục tiêu cao hơn! Nhưng anh cho rằng trước khi ra quyết định tốt nhất nên chọn dựa theo sở thích và nhu cầu thực tế của mình, đừng mù quáng chịu ảnh hưởng từ người khác.',
      },
      {
        speaker: 'Thu (阿秋)',
        zh: '为了把中文真正用到工作中，我其实比较想去贸易或者文化交流领域发展，比如一边工作，一边继续提高中文水平。',
        pinyin: 'Wèile bǎ Zhōngwén zhēnzhèng yòngdào gōngzuò zhōng, wǒ qíshí bǐjiào xiǎng qù màoyì huòzhě wénhuà jiāoliú lǐngyù fāzhǎn, bǐrú yìbiān gōngzuò, yìbiān jìxù tígāo Zhōngwén shuǐpíng.',
        vi: 'Để thực sự ứng dụng tiếng Trung vào công việc, thực ra em khá muốn phát triển trong lĩnh vực thương mại hoặc giao lưu văn hóa, ví dụ vừa đi làm vừa nâng cao trình độ tiếng Trung tiếp.',
      },
      {
        speaker: 'Minh Vũ (明宇)',
        zh: '看来你心里其实早就有了答案！不管最后选哪条路，眼下最重要的事就是把这次的三级考试考好，必须全力以赴！',
        pinyin: 'Kànlái nǐ xīnlǐ qíshí zǎo jiù yǒu le dá’àn! Bùguǎn zuìhòu xuǎn nǎ tiáo lù, yǎnxià zuì zhòngyào de shì jiùshì bǎ zhè cì de sān jí kǎoshì kǎohǎo, bìxū quánlì-yǐfù!',
        vi: 'Xem ra trong lòng em thực ra đã có câu trả lời từ sớm rồi! Dù cuối cùng chọn con đường nào, việc quan trọng nhất trước mắt vẫn là thi thật tốt kỳ thi HSK 3 lần này, bắt buộc phải dốc toàn lực nhé!',
      },
      {
        speaker: 'Thu (阿秋)',
        zh: '您说得太对了！经过这段时间的系统总复习，我好像终于找到做题的感觉了，这次考试我一定不会让您和自己失望的！',
        pinyin: 'Nín shuō de tài duì le! Jīngguò zhè duàn shíjiān de xìtǒng zǒngfùxí, wǒ hǎoxiàng zhōngyú zhǎodào zuòtí de gǎnjué le, zhè cì kǎoshì wǒ yídìng bú huì ràng nín hé zìjǐ shīwàng de!',
        vi: 'Anh nói chí lý quá! Trải qua đợt tổng ôn hệ thống thời gian này, em hình như cuối cùng cũng tìm được cảm giác làm bài rồi, kỳ thi lần này em nhất định sẽ không làm anh và bản thân thất vọng đâu!',
      },
    ],
    comprehension: [
      {
        questionZh: '阿秋原本对出国读研有什么误解（以为）？',
        questionVi: 'Ban đầu Thu từng hiểu nhầm điều gì về việc đi nước ngoài học thạc sĩ?',
        options: [
          '她原以为出国读研完全不需要钱 (Cô ấy cứ tưởng đi du học thạc sĩ hoàn toàn không tốn tiền)',
          '她原以为出国读研手续很简单，其实还需要汉语三级以上证书 (Cô ấy cứ tưởng thủ tục đơn giản, thực ra còn cần chứng chỉ HSK 3 trở lên)',
          '她原以为去中国只能学数学专业 (Cô ấy cứ tưởng sang Trung Quốc chỉ học được ngành Toán)',
          '她原以为明宇哥不会支持她 (Cô ấy cứ tưởng anh Minh Vũ sẽ không ủng hộ mình)',
        ],
        correctIndex: 1,
        explanationVi: 'Thu dùng cấu trúc 以为…其实…: “我原以为出国读研手续大概很简单，其实查了有关资料才发现，除了成绩以外，还得尽快拿到汉语三级以上的证书.”',
      },
      {
        questionZh: '明宇哥建议阿秋做决定之前应该怎样选择？',
        questionVi: 'Anh Minh Vũ khuyên Thu nên dựa vào đâu để lựa chọn trước khi ra quyết định?',
        options: [
          '完全听从周围朋友的意见 (Nghe hoàn toàn theo ý kiến của bạn bè xung quanh)',
          '放弃学习中文，直接找一份轻松的工作 (Bỏ học tiếng Trung, tìm luôn một công việc nhẹ nhàng)',
          '根据自己的兴趣和实际需要来选，别盲目受别人影响 (Dựa theo sở thích và nhu cầu thực tế của bản thân, không mù quáng chịu ảnh hưởng từ người khác)',
          '先休息一年，什么都不做 (Nghỉ ngơi một năm trước, không làm gì cả)',
        ],
        correctIndex: 2,
        explanationVi: 'Anh Minh Vũ khuyên: “做决定之前最好根据自己的兴趣和实际需要来选，别盲目受别人的影响.”',
      },
      {
        questionZh: '明宇哥认为阿秋眼下最重要的是做什么？',
        questionVi: 'Anh Minh Vũ cho rằng việc quan trọng nhất trước mắt của Thu là làm gì?',
        options: [
          '马上去外贸公司面试 (Lập tức đi phỏng vấn ở công ty ngoại thương)',
          '先把出国机票和宾馆订好 (Đặt trước vé máy bay và khách sạn nước ngoài)',
          '多去参加校园里的社交晚会 (Tham gia thật nhiều buổi dạ hội giao lưu trong trường)',
          '全力以赴把这次汉语三级考试考好 (Dốc toàn lực thi thật tốt kỳ thi HSK 3 lần này)',
        ],
        correctIndex: 3,
        explanationVi: 'Anh Minh Vũ nhấn mạnh: “眼下最重要的事就是把这次的三级考试考好，必须全力以赴！”',
      },
    ],
  },
];

export function getDialogueByUnit(unitId: number): DialogueLesson | undefined {
  return DIALOGUES.find((d) => d.unitId === unitId);
}
