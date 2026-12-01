import type { MockExam } from '../types/exam';

export const MOCK_EXAMS: MockExam[] = [
  {
    id: 'hsk3-mock-1',
    number: 1,
    titleVi: 'Đề chuẩn cơ bản',
    subtitleVi: 'Đời sống & Giao tiếp hằng ngày',
    difficultyVi: 'Trung bình',
    timeLimitMinutes: 35,
    passingScore: 180,
    questions: [
      // ==================== EXAM 1: LISTENING (15) ====================
      // Part 1: Listening True/False (6)
      {
        id: 'e1-l1',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '阿姨和叔叔刚搬进这个小区，他们对新房子非常满意。',
        audioPinyin: 'Āyí hé shūshu gāng bānjìn zhège xiǎoqū, tāmen duì xīn fángzi fēicháng mǎnyì.',
        statementZh: '阿姨和叔叔很喜欢他们的新房子。',
        statementPinyin: 'Āyí hé shūshu hěn xǐhuan tāmen de xīn fángzi.',
        correct: true,
        explanationVi:
          'Bài nghe nói cô và chú rất hài lòng (非常满意) với căn nhà mới trong khu dân cư (小区), đồng nghĩa với việc họ rất thích căn nhà mới.',
        relatedVocabIds: ['hsk3-001', 'hsk3-397', 'hsk3-267'],
      },
      {
        id: 'e1-l2',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '外面刮大风了，你出去的时候记得带一把伞，还要穿上那件蓝色的大衣。',
        audioPinyin:
          'Wàimiàn guā dà fēng le, nǐ chūqù de shíhou jìde dài yì bǎ sǎn, hái yào chuānshàng nà jiàn lánsè de dàyī.',
        statementZh: '今天外面的天气很好，没有风。',
        statementPinyin: 'Jīntiān wàimiàn de tiānqì hěn hǎo, méiyǒu fēng.',
        correct: false,
        explanationVi:
          'Bài nghe nói bên ngoài đang nổi gió lớn (刮大风了) và nhắc mang ô (伞), mặc áo khoác (大衣), trái ngược với câu nhận định "không có gió".',
        relatedVocabIds: ['hsk3-151', 'hsk3-320', 'hsk3-077'],
      },
      {
        id: 'e1-l3',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '冰箱里还有半个西瓜和两瓶饮料，你渴的话就自己拿吧。',
        audioPinyin:
          'Bīngxiāng lǐ hái yǒu bàn ge xīguā hé liǎng píng yǐnliào, nǐ kě de huà jiù zìjǐ ná ba.',
        statementZh: '冰箱里有吃的东西，也有喝的东西。',
        statementPinyin: 'Bīngxiāng lǐ yǒu chī de dōngxi, yě yǒu hē de dōngxi.',
        correct: true,
        explanationVi:
          'Trong tủ lạnh (冰箱) có nửa quả dưa hấu (西瓜 — đồ ăn) và hai chai đồ uống (饮料 — đồ uống), hoàn toàn khớp với nhận định.',
        relatedVocabIds: ['hsk3-036', 'hsk3-383', 'hsk3-438'],
      },
      {
        id: 'e1-l4',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '我昨天发烧感冒了，去医院检查了一下，医生说不用住院，回家多喝水就行。',
        audioPinyin:
          'Wǒ zuótiān fāshāo gǎnmào le, qù yīyuàn jiǎnchá le yíxià, yīshēng shuō búyòng zhùyuàn, huíjiā duō hē shuǐ jiù xíng.',
        statementZh: '医生让他必须住院休息几天。',
        statementPinyin: 'Yīshēng ràng tā bìxū zhùyuàn xiūxi jǐ tiān.',
        correct: false,
        explanationVi:
          'Bác sĩ nói không cần nhập viện (不用住院), chỉ cần về nhà uống nhiều nước là được (就行), khác với nhận định "bắt buộc phải nhập viện".',
        relatedVocabIds: ['hsk3-115', 'hsk3-139', 'hsk3-489'],
      },
      {
        id: 'e1-l5',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '这家饭馆的菜很新鲜，也不贵，周末我常常请同事来这儿吃饭。',
        audioPinyin:
          'Zhè jiā fànguǎn de cài hěn xīnxiān, yě bú guì, zhōumò wǒ chángcháng qǐng tóngshì lái zhèr chīfàn.',
        statementZh: '他周末经常和同事一起去这家饭馆。',
        statementPinyin: 'Tā zhōumò jīngcháng hé tóngshì yìqǐ qù zhè jiā fànguǎn.',
        correct: true,
        explanationVi:
          'Người nói cho biết cuối tuần (周末) thường xuyên (常常 = 经常) mời đồng nghiệp (同事) đến quán này ăn cơm vì đồ ăn tươi ngon (新鲜).',
        relatedVocabIds: ['hsk3-405', 'hsk3-486', 'hsk3-359'],
      },
      {
        id: 'e1-l6',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '这只小猫非常可爱，就是晚上总喜欢在沙发上跳来跳去，吵得我睡不着觉。',
        audioPinyin:
          'Zhè zhī xiǎomāo fēicháng kě\'ài, jiùshì wǎnshang zǒng xǐhuan zài shāfā shàng tiào lái tiào qù, chǎo de wǒ shuì bu zháo jiào.',
        statementZh: '小猫晚上非常安静，不会影响他睡觉。',
        statementPinyin: 'Xiǎomāo wǎnshang fēicháng ānjìng, búhuì yǐngxiǎng tā shuìjiào.',
        correct: false,
        explanationVi:
          'Chú mèo con rất dễ thương (可爱) nhưng buổi tối cứ thích nhảy qua nhảy lại (跳) trên ghế sofa (沙发), làm ồn đến mức không ngủ được, không hề yên tĩnh (安静).',
        relatedVocabIds: ['hsk3-233', 'hsk3-322', 'hsk3-004'],
      },

      // Part 2: Listening MCQ (9)
      {
        id: 'e1-l7',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '这双蓝色的鞋你穿着合适吗？',
            pinyin: 'Zhè shuāng lánsè de xié nǐ chuānzhe héshì ma?',
          },
          {
            speaker: '男',
            zh: '颜色挺好看的，就是有点儿小，我想换一双大一点儿的。',
            pinyin: 'Yánsè tǐng hǎokàn de, jiùshì yǒudiǎnr xiǎo, wǒ xiǎng huàn yì shuāng dà yìdiǎnr de.',
          },
        ],
        questionZh: '男的为什么想换鞋？',
        questionPinyin: 'Nán de wèishénme xiǎng huàn xié?',
        options: [
          { label: 'A', zh: '颜色不好看', pinyin: 'Yánsè bù hǎokàn' },
          { label: 'B', zh: '鞋有点儿小', pinyin: 'Xié yǒudiǎnr xiǎo' },
          { label: 'C', zh: '价格太贵了', pinyin: 'Jiàgé tài guì le' },
          { label: 'D', zh: '鞋太旧了', pinyin: 'Xié tài jiù le' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người nam khen màu sắc khá đẹp (挺好看), chỉ là hơi chật/nhỏ (有点儿小) nên muốn đổi (换) đôi lớn hơn một chút.',
        relatedVocabIds: ['hsk3-345', 'hsk3-401', 'hsk3-180'],
      },
      {
        id: 'e1-l8',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '我好饿啊，家里还有方便面吗？',
            pinyin: 'Wǒ hǎo è a, jiālǐ hái yǒu fāngbiànmiàn ma?',
          },
          {
            speaker: '女',
            zh: '别吃方便面了，咱们看看菜单，点个外卖吧。',
            pinyin: 'Bié chī fāngbiànmiàn le, zánmen kànkan càidān, diǎn ge wàimài ba.',
          },
          {
            speaker: '男',
            zh: '太好了，我想吃鸡肉饭。',
            pinyin: 'Tài hǎo le, wǒ xiǎng chī jīròufàn.',
          },
        ],
        questionZh: '他们打算怎么吃晚饭？',
        questionPinyin: 'Tāmen dǎsuàn zěnme chī wǎnfàn?',
        options: [
          { label: 'A', zh: '自己做饭', pinyin: 'Zìjǐ zuòfàn' },
          { label: 'B', zh: '吃方便面', pinyin: 'Chī fāngbiànmiàn' },
          { label: 'C', zh: '点外卖', pinyin: 'Diǎn wàimài' },
          { label: 'D', zh: '去饭馆请客', pinyin: 'Qù fànguǎn qǐngkè' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nữ khuyên đừng ăn mì ăn liền (方便面) nữa mà xem thực đơn (菜单) rồi gọi đồ giao tận nơi (外卖), người nam đồng ý ngay.',
        relatedVocabIds: ['hsk3-120', 'hsk3-045', 'hsk3-366'],
      },
      {
        id: 'e1-l9',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '听说咱们楼刚搬来一位新邻居，你知道他住几层吗？',
            pinyin: 'Tīngshuō zánmen lóu gāng bānlái yí wèi xīn línjū, nǐ zhīdào tā zhù jǐ céng ma?',
          },
          {
            speaker: '女',
            zh: '住在八层。好在咱们楼有电梯，不然搬家爬楼梯可太累了。',
            pinyin: 'Zhù zài bā céng. Hǎozài zánmen lóu yǒu diàntī, bùrán bānjiā pá lóutī kě tài lèi le.',
          },
        ],
        questionZh: '新邻居住在几层？',
        questionPinyin: 'Xīn línjū zhù zài jǐ céng?',
        options: [
          { label: 'A', zh: '八层', pinyin: 'Bā céng' },
          { label: 'B', zh: '六层', pinyin: 'Liù céng' },
          { label: 'C', zh: '三层', pinyin: 'Sān céng' },
          { label: 'D', zh: '十层', pinyin: 'Shí céng' },
        ],
        correctIndex: 0,
        explanationVi:
          'Người nữ nói rõ hàng xóm mới (新邻居) sống ở tầng 8 (住在八层) và may mắn tòa nhà có thang máy (电梯).',
        relatedVocabIds: ['hsk3-258', 'hsk3-049', 'hsk3-094'],
      },
      {
        id: 'e1-l10',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '好久不见，你怎么比以前瘦了这么多？',
            pinyin: 'Hǎojiǔ bújiàn, nǐ zěnme bǐ yǐqián shòu le zhème duō?',
          },
          {
            speaker: '男',
            zh: '以前太胖了，最近我每天晚上都去球场打羽毛球锻炼身体。',
            pinyin: 'Yǐqián tài pàng le, zuìjìn wǒ měitiān wǎnshang dōu qù qiúchǎng dǎ yǔmáoqiú duànliàn shēntǐ.',
          },
        ],
        questionZh: '男的最近为什么瘦了？',
        questionPinyin: 'Nán de zuìjìn wèishénme shòu le?',
        options: [
          { label: 'A', zh: '他感冒生病了', pinyin: 'Tā gǎnmào shēngbìng le' },
          { label: 'B', zh: '他工作太忙了', pinyin: 'Tā gōngzuò tài máng le' },
          { label: 'C', zh: '他每天少吃饭', pinyin: 'Tā měitiān shǎo chīfàn' },
          { label: 'D', zh: '他坚持打羽毛球锻炼', pinyin: 'Tā jiānchí dǎ yǔmáoqiú duànliàn' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người nam giải thích trước đây quá béo (胖) nên gần đây mỗi tối đều ra sân (球场) chơi cầu lông (羽毛球) để rèn luyện sức khỏe (锻炼), vì thế mới gầy đi (瘦).',
        relatedVocabIds: ['hsk3-339', 'hsk3-450', 'hsk3-108'],
      },
      {
        id: 'e1-l11',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '小丽下个月就要结婚了，咱们送她什么礼物好呢？',
            pinyin: 'Xiǎolì xià ge yuè jiù yào jiéhūn le, zánmen sòng tā shénme lǐwù hǎo ne?',
          },
          {
            speaker: '男',
            zh: '买一套漂亮的碗和盘子吧，很实用。我带信用卡了，下午咱们去看看。',
            pinyin: 'Mǎi yí tào piàoliang de wǎn hé pánzi ba, hěn shíyòng. Wǒ dài xìnyòngkǎ le, xiàwǔ zánmen qù kànkan.',
          },
        ],
        questionZh: '他们为什么要买礼物？',
        questionPinyin: 'Tāmen wèishénme yào mǎi lǐwù?',
        options: [
          { label: 'A', zh: '朋友要过生日', pinyin: 'Péngyou yào guò shēngrì' },
          { label: 'B', zh: '朋友下个月要结婚', pinyin: 'Péngyou xià ge yuè yào jiéhūn' },
          { label: 'C', zh: '邻居要搬新家', pinyin: 'Línjū yào bān xīnjiā' },
          { label: 'D', zh: '阿姨要出院了', pinyin: 'Āyí yào chūyuàn le' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người nữ nói Tiểu Lệ tháng sau sẽ kết hôn (结婚) nên hai người bàn mua quà tặng (礼物) là bộ bát đĩa.',
        relatedVocabIds: ['hsk3-209', 'hsk3-248', 'hsk3-407'],
      },
      {
        id: 'e1-l12',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '下午有客人来做客，咱们赶紧把屋子打扫干净吧。',
            pinyin: 'Xiàwǔ yǒu kèrén lái zuòkè, zánmen gǎnjǐn bǎ wūzi dǎsǎo gānjìng ba.',
          },
          {
            speaker: '男',
            zh: '没问题，我去打扫卫生间，再把脏衣服放进洗衣机里洗一下。',
            pinyin: 'Méi wèntí, wǒ qù dǎsǎo wèishēngjiān, zài bǎ zāng yīfu fàngjìn xǐyījī lǐ xǐ yíxià.',
          },
        ],
        questionZh: '下午家里有什么安排？',
        questionPinyin: 'Xiàwǔ jiālǐ yǒu shénme ānpái?',
        options: [
          { label: 'A', zh: '有客人来做客', pinyin: 'Yǒu kèrén lái zuòkè' },
          { label: 'B', zh: '有人来修洗衣机', pinyin: 'Yǒurén lái xiū xǐyījī' },
          { label: 'C', zh: '去商场买新衣服', pinyin: 'Qù shāngchǎng mǎi xīn yīfu' },
          { label: 'D', zh: '搬家到新小区', pinyin: 'Bānjiā dào xīn xiǎoqū' },
        ],
        correctIndex: 0,
        explanationVi:
          'Ngay câu đầu người nữ đã nói chiều nay có khách đến chơi nhà (有客人来做客) nên cần dọn dẹp phòng (打扫屋子) cho sạch sẽ.',
        relatedVocabIds: ['hsk3-237', 'hsk3-499', 'hsk3-071'],
      },
      {
        id: 'e1-l13',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '奶奶一个人在老家，我心里总是有点儿担心。',
            pinyin: 'Nǎinai yí ge rén zài lǎojiā, wǒ xīnlǐ zǒngshì yǒudiǎnr dānxīn.',
          },
          {
            speaker: '男',
            zh: '你放心吧，阿姨就住在奶奶附近，每天都过去照顾她。',
            pinyin: 'Nǐ fàngxīn ba, āyí jiù zhù zài nǎinai fùjìn, měitiān dōu guòqù zhàogù tā.',
          },
        ],
        questionZh: '女的现在在担心什么？',
        questionPinyin: 'Nǚ de xiànzài zài dānxīn shénme?',
        options: [
          { label: 'A', zh: '怕明天上班迟到', pinyin: 'Pà míngtiān shàngbān chídào' },
          { label: 'B', zh: '怕阿姨生病住院', pinyin: 'Pà āyí shēngbìng zhùyuàn' },
          { label: 'C', zh: '怕考试成绩不好', pinyin: 'Pà kǎoshì chéngjì bù hǎo' },
          { label: 'D', zh: '担心奶奶一个人在老家', pinyin: 'Dānxīn nǎinai yí ge rén zài lǎojiā' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người nữ nói bà nội ở quê một mình nên trong lòng (心里) luôn lo lắng (担心); người nam trấn an hãy yên tâm (放心) vì cô ở gần đó chăm sóc (照顾) bà hằng ngày.',
        relatedVocabIds: ['hsk3-079', 'hsk3-126', 'hsk3-471'],
      },
      {
        id: 'e1-l14',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '今年夏天真热啊，每天都得开着空调。',
            pinyin: 'Jīnnián xiàtiān zhēn rè a, měitiān dōu děi kāizhe kōngtiáo.',
          },
          {
            speaker: '女',
            zh: '是啊，我还是最喜欢秋天，天气凉快，适合去公园散步。',
            pinyin: 'Shì a, wǒ háishi zuì xǐhuan qiūtiān, tiānqì liángkuai, shìhé qù gōngyuán sànbù.',
          },
        ],
        questionZh: '女的最喜欢哪个季节？',
        questionPinyin: 'Nǚ de zuì xǐhuan nǎge jìjié?',
        options: [
          { label: 'A', zh: '春天', pinyin: 'Chūntiān' },
          { label: 'B', zh: '夏天', pinyin: 'Xiàtiān' },
          { label: 'C', zh: '秋天', pinyin: 'Qiūtiān' },
          { label: 'D', zh: '冬天', pinyin: 'Dōngtiān' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nữ nói thích mùa thu nhất (最喜欢秋天) vì thời tiết mát mẻ (凉快), hợp đi dạo công viên.',
        relatedVocabIds: ['hsk3-239', 'hsk3-310', 'hsk3-253'],
      },
      {
        id: 'e1-l15',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '请问，三斤香蕉和这个西瓜一共多少钱？',
            pinyin: 'Qǐngwèn, sān jīn xiāngjiāo hé zhège xīguā yígòng duōshao qián?',
          },
          {
            speaker: '女',
            zh: '香蕉十块五角，西瓜十八块，一共二十八块五角。',
            pinyin: 'Xiāngjiāo shí kuài wǔ jiǎo, xīguā shíbā kuài, yígòng èrshíbā kuài wǔ jiǎo.',
          },
          {
            speaker: '男',
            zh: '好的，我用手机付钱。',
            pinyin: 'Hǎo de, wǒ yòng shǒujī fùqián.',
          },
        ],
        questionZh: '男的一共要付多少钱？',
        questionPinyin: 'Nán de yígòng yào fù duōshao qián?',
        options: [
          { label: 'A', zh: '二十五块八角', pinyin: 'Èrshíwǔ kuài bā jiǎo' },
          { label: 'B', zh: '二十八块五角', pinyin: 'Èrshíbā kuài wǔ jiǎo' },
          { label: 'C', zh: '三十八块五角', pinyin: 'Sānshíbā kuài wǔ jiǎo' },
          { label: 'D', zh: '十八块五角', pinyin: 'Shíbā kuài wǔ jiǎo' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người bán hàng cộng lại: chuối (香蕉) 10 tệ 5 hào (角) + dưa hấu (西瓜) 18 tệ = tổng cộng (一共) 28 tệ 5 hào (二十八块五角).',
        relatedVocabIds: ['hsk3-391', 'hsk3-423', 'hsk3-204'],
      },

      // ==================== EXAM 1: READING (12) ====================
      // Part 1: Match Reply (4)
      {
        id: 'e1-r1',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '谢谢你帮我把这么重的箱子搬上楼！',
        promptPinyin: 'Xièxie nǐ bāng wǒ bǎ zhème zhòng de xiāngzi bānshàng lóu!',
        options: [
          { label: 'A', zh: '我昨天刚买了一个新箱子。', pinyin: 'Wǒ zuótiān gāng mǎi le yí ge xīn xiāngzi.' },
          { label: 'B', zh: '这个楼梯太脏了，该打扫了。', pinyin: 'Zhège lóutī tài zāng le, gāi dǎsǎo le.' },
          { label: 'C', zh: '别客气，咱们是邻居，互相帮助是应该的。', pinyin: 'Bié kèqi, zánmen shì línjū, hùxiāng bāngzhù shì yīnggāi de.' },
          { label: 'D', zh: '你住在哪一层的房间里？', pinyin: 'Nǐ zhù zài nǎ yì céng de fángjiān lǐ?' },
        ],
        correctIndex: 2,
        explanationVi:
          'Khi người khác cảm ơn vì đã giúp khuân vali (搬箱子) lên lầu, lời đáp lịch sự và phù hợp nhất là C: "Đừng khách sáo, chúng ta là hàng xóm (邻居), giúp đỡ (帮助) nhau là nên làm (应该)."',
        relatedVocabIds: ['hsk3-007', 'hsk3-393', 'hsk3-014'],
      },
      {
        id: 'e1-r2',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '你尝尝这个苹果，刚买的，特别甜！',
        promptPinyin: 'Nǐ chángchang zhège píngguǒ, gāng mǎi de, tèbié tián!',
        options: [
          { label: 'A', zh: '嗯，真新鲜，你在哪个超市买的？', pinyin: 'Ng, zhēn xīnxiān, nǐ zài nǎge chāoshì mǎi de?' },
          { label: 'B', zh: '我不喝啤酒，给我一杯水就行。', pinyin: 'Wǒ bù hē píjiǔ, gěi wǒ yì bēi shuǐ jiù xíng.' },
          { label: 'C', zh: '今天的菜一点儿也不咸。', pinyin: 'Jīntiān de cài yìdiǎnr yě bù xián.' },
          { label: 'D', zh: '超市晚上九点就关门了。', pinyin: 'Chāoshì wǎnshang jiǔ diǎn jiù guānmén le.' },
        ],
        correctIndex: 0,
        explanationVi:
          'Lời mời nếm thử (尝) táo mới mua rất ngọt (甜) sẽ khớp tự nhiên nhất với lời khen "Ừ, tươi thật (新鲜), bạn mua ở siêu thị nào thế?" (đáp án A).',
        relatedVocabIds: ['hsk3-053', 'hsk3-355', 'hsk3-405'],
      },
      {
        id: 'e1-r3',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '糟糕，我的牙刷忘带了，附近有商店吗？',
        promptPinyin: 'Zāogāo, wǒ de yáshuā wàng dài le, fùjìn yǒu shāngdiàn ma?',
        options: [
          { label: 'A', zh: '我每天早晚都刷牙。', pinyin: 'Wǒ měitiān zǎowǎn dōu shuāyá.' },
          { label: 'B', zh: '你的行李太重了，我来拿吧。', pinyin: 'Nǐ de xíngli tài zhòng le, wǒ lái ná ba.' },
          { label: 'C', zh: '这把伞是我刚在路边买的。', pinyin: 'Zhè bǎ sǎn shì wǒ gāng zài lùbiān mǎi de.' },
          { label: 'D', zh: '出了宾馆往右走一百米就有一家超市。', pinyin: 'Chū le bīnguǎn wǎng yòu zǒu yìbǎi mǐ jiù yǒu yì jiā chāoshì.' },
        ],
        correctIndex: 3,
        explanationVi:
          'Câu hỏi tìm cửa hàng ở gần đây (附近) vì quên mang bàn chải đánh răng (牙刷). Đáp án D chỉ đường trực tiếp: ra khỏi khách sạn (宾馆) rẽ phải đi 100 mét (米) là có siêu thị.',
        relatedVocabIds: ['hsk3-417', 'hsk3-133', 'hsk3-033'],
      },
      {
        id: 'e1-r4',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '这周末咱们去公园打网球怎么样？',
        promptPinyin: 'Zhè zhōumò zánmen qù gōngyuán dǎ wǎngqiú zěnmeyàng?',
        options: [
          { label: 'A', zh: '那场比赛我们班得了第一名。', pinyin: 'Nà chǎng bǐsài wǒmen bān dé le dì-yī míng.' },
          { label: 'B', zh: '好啊，我正想出去锻炼一下身体呢！', pinyin: 'Hǎo a, wǒ zhèng xiǎng chūqù duànliàn yíxià shēntǐ ne!' },
          { label: 'C', zh: '公园里的花都开了，真漂亮。', pinyin: 'Gōngyuán lǐ de huā dōu kāi le, zhēn piàoliang.' },
          { label: 'D', zh: '周末我一般不去图书馆看书。', pinyin: 'Zhōumò wǒ yìbān bú qù túshūguǎn kànshū.' },
        ],
        correctIndex: 1,
        explanationVi:
          'Trước lời rủ cuối tuần (周末) đi công viên đánh quần vợt (打网球), đáp án B hưởng ứng trực tiếp: "Được đấy, mình cũng đang muốn ra ngoài vận động (锻炼) một chút đây!"',
        relatedVocabIds: ['hsk3-372', 'hsk3-148', 'hsk3-108'],
      },

      // Part 2: Fill in the Blank (4)
      {
        id: 'e1-r5',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '今天中午吃得太___了，晚上我不想再吃蛋糕了。',
        promptPinyin: 'Jīntiān zhōngwǔ chī de tài ___ le, wǎnshang wǒ bù xiǎng zài chī dàngāo le.',
        options: [
          { label: 'A', zh: '饿', pinyin: 'è' },
          { label: 'B', zh: '饱', pinyin: 'bǎo' },
          { label: 'C', zh: '渴', pinyin: 'kě' },
          { label: 'D', zh: '甜', pinyin: 'tián' },
        ],
        correctIndex: 1,
        explanationVi:
          'Vế sau nói buổi tối không muốn ăn bánh ngọt (蛋糕) nữa, suy ra buổi trưa đã ăn quá no (吃得太饱了). 饿 = đói, 渴 = khát, 甜 = ngọt.',
        relatedVocabIds: ['hsk3-015', 'hsk3-080', 'hsk3-110'],
      },
      {
        id: 'e1-r6',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '图书馆里大家都非常___，没有人说话。',
        promptPinyin: 'Túshūguǎn lǐ dàjiā dōu fēicháng ___, méiyǒu rén shuōhuà.',
        options: [
          { label: 'A', zh: '安静', pinyin: 'ānjìng' },
          { label: 'B', zh: '安全', pinyin: 'ānquán' },
          { label: 'C', zh: '热情', pinyin: 'rèqíng' },
          { label: 'D', zh: '着急', pinyin: 'zháojí' },
        ],
        correctIndex: 0,
        explanationVi:
          'Trong thư viện (图书馆) không ai nói chuyện, nên tính từ phù hợp là 安静 (yên tĩnh). 安全 = an toàn, 热情 = nhiệt tình, 着急 = sốt ruột.',
        relatedVocabIds: ['hsk3-004', 'hsk3-363', 'hsk3-005'],
      },
      {
        id: 'e1-r7',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这件红色的___穿在你身上非常好看，大小也正好。',
        promptPinyin: 'Zhè jiàn hóngsè de ___ chuān zài nǐ shēnshang fēicháng hǎokàn, dàxiǎo yě zhènghǎo.',
        options: [
          { label: 'A', zh: '筷子', pinyin: 'kuàizi' },
          { label: 'B', zh: '勺子', pinyin: 'sháozi' },
          { label: 'C', zh: '盘子', pinyin: 'pánzi' },
          { label: 'D', zh: '裙子', pinyin: 'qúnzi' },
        ],
        correctIndex: 3,
        explanationVi:
          'Động từ 穿 (mặc) và cụm 大小正好 (kích cỡ vừa vặn) đi với trang phục nên chọn 裙子 (váy). 筷子 (đũa), 勺子 (thìa), 盘子 (đĩa) đều là đồ ăn uống.',
        relatedVocabIds: ['hsk3-312', 'hsk3-075', 'hsk3-241'],
      },
      {
        id: 'e1-r8',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '奶奶出院以后，爸爸每天都过去___她。',
        promptPinyin: 'Nǎinai chūyuàn yǐhòu, bàba měitiān dōu guòqù ___ tā.',
        options: [
          { label: 'A', zh: '害怕', pinyin: 'hàipà' },
          { label: 'B', zh: '生气', pinyin: 'shēngqì' },
          { label: 'C', zh: '照顾', pinyin: 'zhàogù' },
          { label: 'D', zh: '忘记', pinyin: 'wàngjì' },
        ],
        correctIndex: 2,
        explanationVi:
          'Sau khi bà nội xuất viện (出院), bố mỗi ngày đều sang chăm sóc (照顾) bà. 害怕 = sợ hãi, 生气 = tức giận, 忘记 = quên.',
        relatedVocabIds: ['hsk3-064', 'hsk3-471', 'hsk3-330'],
      },

      // Part 3: Reading Passages (4)
      {
        id: 'e1-r9',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '王叔叔和李阿姨是一对很热情的夫妻。他们特别喜欢做饭，每个周末都会买很多新鲜的蔬菜和水果，请朋友来家里做客。大家一边吃好吃的菜，一边聊天儿，每次都非常开心。',
        passagePinyin:
          'Wáng shūshu hé Lǐ āyí shì yí duì hěn rèqíng de fūqī. Tāmen tèbié xǐhuan zuòfàn, měi ge zhōumò dōu huì mǎi hěn duō xīnxiān de shūcài hé shuǐguǒ, qǐng péngyou lái jiālǐ zuòkè. Dàjiā yìbiān chī hǎochī de cài, yìbiān liáotiānr, měi cì dōu fēicháng kāixīn.',
        promptZh: '这对夫妻周末最喜欢做什么？',
        promptPinyin: 'Zhè duì fūqī zhōumò zuì xǐhuan zuò shénme?',
        options: [
          { label: 'A', zh: '请朋友来家里做客吃饭', pinyin: 'Qǐng péngyou lái jiālǐ zuòkè chīfàn' },
          { label: 'B', zh: '去外地城市旅游', pinyin: 'Qù wàidì chéngshì lǚyóu' },
          { label: 'C', zh: '在公园里打羽毛球', pinyin: 'Zài gōngyuán lǐ dǎ yǔmáoqiú' },
          { label: 'D', zh: '去饭馆点外卖吃', pinyin: 'Qù fànguǎn diǎn wàimài chī' },
        ],
        correctIndex: 0,
        explanationVi:
          'Đoạn văn nêu rõ đôi vợ chồng (夫妻) rất thích nấu ăn và cuối tuần nào cũng mua rau quả tươi (新鲜) mời bạn bè đến nhà làm khách (做客), vừa ăn vừa trò chuyện rất vui vẻ (开心).',
        relatedVocabIds: ['hsk3-131', 'hsk3-314', 'hsk3-229'],
      },
      {
        id: 'e1-r10',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '昨天下午，小刚去银行取钱的时候，发现自己的银行卡不见了。他特别着急，赶紧跑回家找了半天。最后，他打扫房间时在沙发下面找到了那张卡，这才放心了。',
        passagePinyin:
          'Zuótiān xiàwǔ, Xiǎogāng qù yínháng qǔqián de shíhou, fāxiàn zìjǐ de yínhángkǎ bújiàn le. Tā tèbié zháojí, gǎnjǐn pǎo huíjiā zhǎo le bàntiān. Zuìhòu, tā dǎsǎo fángjiān shí zài shāfā xiàmiàn zhǎodào le nà zhāng kǎ, zhè cái fàngxīn le.',
        promptZh: '小刚的银行卡最后是在哪儿找到的？',
        promptPinyin: 'Xiǎogāng de yínhángkǎ zuìhòu shì zài nǎr zhǎodào de?',
        options: [
          { label: 'A', zh: '银行门口', pinyin: 'Yínháng ménkǒu' },
          { label: 'B', zh: '冰箱上面', pinyin: 'Bīngxiāng shàngmiàn' },
          { label: 'C', zh: '沙发下面', pinyin: 'Shāfā xiàmiàn' },
          { label: 'D', zh: '大衣口袋里', pinyin: 'Dàyī kǒudài lǐ' },
        ],
        correctIndex: 2,
        explanationVi:
          'Câu cuối ghi rõ: khi dọn dẹp phòng (打扫房间), Tiểu Cương đã tìm thấy thẻ ngân hàng (银行卡) ở dưới ghế sofa (沙发下面), lúc đó mới yên tâm (放心).',
        relatedVocabIds: ['hsk3-437', 'hsk3-117', 'hsk3-469'],
      },
      {
        id: 'e1-r11',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '春天来了，天气暖和多了。花园里的树长出了新叶子，各种花也开始开花了。周末很多老人带着孩子来草地上玩游戏，还有不少年轻人拿着相机给花拍照。',
        passagePinyin:
          'Chūntiān lái le, tiānqì nuǎnhuo duō le. Huāyuán lǐ de shù zhǎngchū le xīn yèzi, gèzhǒng huā yě kāishǐ kāihuā le. Zhōumò hěn duō lǎorén dàizhe háizi lái cǎodì shàng wán yóuxì, hái yǒu bùshǎo niánqīng rén názhe xiàngjī gěi huā pāizhào.',
        promptZh: '根据短文，春天花园里怎么样？',
        promptPinyin: 'Gēnjù duǎnwén, chūntiān huāyuán lǐ zěnmeyàng?',
        options: [
          { label: 'A', zh: '天气很冷，几乎没有人', pinyin: 'Tiānqì hěn lěng, jīhū méiyǒu rén' },
          { label: 'B', zh: '花都开了，很多人来玩和拍照', pinyin: 'Huā dōu kāi le, hěn duō rén lái wán hé pāizhào' },
          { label: 'C', zh: '只有老人在草地上锻炼', pinyin: 'Zhǐyǒu lǎorén zài cǎodì shàng duànliàn' },
          { label: 'D', zh: '花园正在打扫，不能进去', pinyin: 'Huāyuán zhèngzài dǎsǎo, bù néng jìnqù' },
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn văn miêu tả mùa xuân (春天) hoa đã nở (开花), nhiều người già (老人) đưa trẻ nhỏ ra bãi cỏ (草地) chơi trò chơi (游戏) và nhiều bạn trẻ (年轻) mang máy ảnh chụp ảnh (拍照).',
        relatedVocabIds: ['hsk3-068', 'hsk3-226', 'hsk3-291'],
      },
      {
        id: 'e1-r12',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '想要保持身体健康，平时的生活习惯很重要。我们不要吃太多糖和冰激凌，那样对牙不好，每天早晚还要认真刷牙。另外，多喝矿泉水，少喝甜饮料，并且坚持锻炼身体，人就会更有精神。',
        passagePinyin:
          'Xiǎng yào bǎochí shēntǐ jiànkāng, píngshí de shēnghuó xíguàn hěn zhòngyào. Wǒmen búyào chī tài duō táng hé bīngjīlíng, nàyàng duì yá bù hǎo, měitiān zǎowǎn hái yào rènzhēn shuāyá. Lìngwài, duō hē kuàngquánshuǐ, shǎo hē tián yǐnliào, bìngqiě jiānchí duànliàn shēntǐ, rén jiù huì gèng yǒu jīngshen.',
        promptZh: '短文认为怎么才能保持健康？',
        promptPinyin: 'Duǎnwén rènwéi zěnme cáinéng bǎochí jiànkāng?',
        options: [
          { label: 'A', zh: '每天多吃冰激凌和糖', pinyin: 'Měitiān duō chī bīngjīlíng hé táng' },
          { label: 'B', zh: '多喝甜饮料，少喝水', pinyin: 'Duō hē tián yǐnliào, shǎo hē shuǐ' },
          { label: 'C', zh: '生病了马上住院检查', pinyin: 'Shēngbìng le mǎshàng zhùyuàn jiǎnchá' },
          { label: 'D', zh: '少吃甜食，认真刷牙，多锻炼', pinyin: 'Shǎo chī tiánshí, rènzhēn shuāyá, duō duànliàn' },
        ],
        correctIndex: 3,
        explanationVi:
          'Đoạn văn khuyên giữ sức khỏe (健康) bằng cách không ăn quá nhiều đường (糖) và kem (冰激凌), đánh răng kỹ (认真刷牙), uống nước khoáng (矿泉水) thay nước ngọt và chăm tập thể dục (锻炼).',
        relatedVocabIds: ['hsk3-201', 'hsk3-350', 'hsk3-242'],
      },

      // ==================== EXAM 1: WRITING (8) ====================
      // Part 1: Reorder (5)
      {
        id: 'e1-w1',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu chữ 把)',
        tokens: ['把', '洗得', '姐姐', '很干净', '脏盘子'],
        correctSentence: '姐姐把脏盘子洗得很干净。',
        pinyin: 'Jiějie bǎ zāng pánzi xǐ de hěn gānjìng.',
        explanationVi:
          'Cấu trúc câu chữ 把 kết hợp bổ ngữ trình độ 得: Chủ ngữ (姐姐) + 把 + Tân ngữ (脏盘子) + Động từ + 得 + Bổ ngữ (洗得很干净) = "Chị gái đã rửa mấy chiếc đĩa bẩn rất sạch sẽ."',
        relatedVocabIds: ['hsk3-006', 'hsk3-463', 'hsk3-292'],
      },
      {
        id: 'e1-w2',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (So sánh bằng 跟...一样)',
        tokens: ['一样甜', '冰激凌', '跟', '这家店的', '那家'],
        correctSentence: '这家店的冰激凌跟那家一样甜。',
        pinyin: 'Zhè jiā diàn de bīngjīlíng gēn nà jiā yíyàng tián.',
        explanationVi:
          'Cấu trúc so sánh bằng: A (这家店的冰激凌) + 跟 + B (那家) + 一样 + Tính từ (甜) = "Kem của tiệm này ngọt giống hệt tiệm kia."',
        relatedVocabIds: ['hsk3-035', 'hsk3-425', 'hsk3-355'],
      },
      {
        id: 'e1-w3',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 一边...一边...)',
        tokens: ['一边', '看比赛', '他', '喝饮料', '一边'],
        correctSentence: '他一边喝饮料，一边看比赛。',
        acceptedVariants: ['他一边看比赛，一边喝饮料。'],
        pinyin: 'Tā yìbiān hē yǐnliào, yìbiān kàn bǐsài.',
        explanationVi:
          'Cấu trúc diễn tả hai hành động diễn ra đồng thời: Chủ ngữ (他) + 一边 + V1 (喝饮料) + 一边 + V2 (看比赛) = "Anh ấy vừa uống đồ uống vừa xem trận đấu." (Hoán đổi thứ tự hai hành động vẫn đúng.)',
        relatedVocabIds: ['hsk3-433', 'hsk3-438', 'hsk3-024'],
      },
      {
        id: 'e1-w4',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu bị động chữ 被)',
        tokens: ['吃掉了', '桌上的', '小狗', '蛋糕', '被'],
        correctSentence: '桌上的蛋糕被小狗吃掉了。',
        pinyin: 'Zhuō shàng de dàngāo bèi xiǎogǒu chīdiào le.',
        explanationVi:
          'Cấu trúc câu bị động chữ 被: Đối tượng chịu tác động (桌上的蛋糕) + 被 + Tác nhân (小狗) + Động từ + Thành phần kết quả (吃掉了) = "Chiếc bánh ngọt trên bàn đã bị chú chó con ăn mất rồi."',
        relatedVocabIds: ['hsk3-019', 'hsk3-080'],
      },
      {
        id: 'e1-w5',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Trình tự 先...然后...)',
        tokens: ['先', '咱们', '打扫屋子', '再去超市', '然后'],
        correctSentence: '咱们先打扫屋子，然后再去超市。',
        pinyin: 'Zánmen xiān dǎsǎo wūzi, ránhòu zài qù chāoshì.',
        explanationVi:
          'Cấu trúc nối tiếp hành động: Chủ ngữ (咱们) + 先 + V1 (打扫屋子) + 然后 + V2 (再去超市) = "Chúng ta dọn phòng trước, sau đó rồi đi siêu thị."',
        relatedVocabIds: ['hsk3-462', 'hsk3-390', 'hsk3-313'],
      },

      // Part 2: Writing Cloze (3)
      {
        id: 'e1-w6',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '今天我',
        sentenceAfter: '，这顿饭我来付钱。',
        targetPinyin: 'qǐngkè',
        hintVi: 'mời khách / khao',
        correctHanzi: '请客',
        quickChoices: ['请假', '请客', '客人', '做客'],
        explanationVi:
          '请客 (qǐngkè) nghĩa là "mời khách, bao ăn/khao". Phân biệt với 请假 (xin nghỉ phép), 客人 (khách), 做客 (đến làm khách).',
        relatedVocabIds: ['hsk3-309'],
      },
      {
        id: 'e1-w7',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '外面下雨了，你出去的时候别忘了带',
        sentenceAfter: '。',
        targetPinyin: 'sǎn',
        hintVi: 'cái ô / dù',
        correctHanzi: '伞',
        quickChoices: ['山', '衫', '伞', '扇'],
        explanationVi:
          '伞 (sǎn) là "cái ô/dù", hình dạng chữ tượng hình giống chiếc ô mở ra. Trời mưa ra ngoài cần mang ô (带伞).',
        relatedVocabIds: ['hsk3-320', 'hsk3-078'],
      },
      {
        id: 'e1-w8',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '别',
        sentenceAfter: '，离电影开始还有半个小时呢。',
        targetPinyin: 'zháojí',
        hintVi: 'vội vàng, sốt ruột',
        correctHanzi: '着急',
        quickChoices: ['关心', '放心', '生气', '着急'],
        explanationVi:
          '着急 (zháojí) nghĩa là "sốt ruột, vội vàng". Còn nửa tiếng nữa phim mới chiếu nên khuyên "đừng vội" (别着急).',
        relatedVocabIds: ['hsk3-469'],
      },
    ],
  },
  {
    id: 'hsk3-mock-2',
    number: 2,
    titleVi: 'Đề chuẩn thực chiến',
    subtitleVi: 'Học tập, Công việc & Du lịch',
    difficultyVi: 'Chuẩn thi thật',
    timeLimitMinutes: 35,
    passingScore: 180,
    questions: [
      // ==================== EXAM 2: LISTENING (15) ====================
      // Part 1: Listening True/False (6)
      {
        id: 'e2-l1',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '去上海的高铁原本九点出发，因为天气原因晚点了半个小时。',
        audioPinyin: 'Qù Shànghǎi de gāotiě yuánběn jiǔ diǎn chūfā, yīnwèi tiānqì yuányīn wǎndiǎn le bàn ge xiǎoshí.',
        statementZh: '去上海的高铁九点准时出发了。',
        statementPinyin: 'Qù Shànghǎi de gāotiě jiǔ diǎn zhǔnshí chūfā le.',
        correct: false,
        explanationVi:
          'Bài nghe nói tàu cao tốc (高铁) đi Thượng Hải bị trễ chuyến (晚点) nửa tiếng do thời tiết, nên không khởi hành (出发) đúng 9 giờ.',
        relatedVocabIds: ['hsk3-144', 'hsk3-062', 'hsk3-370'],
      },
      {
        id: 'e2-l2',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '上课的时候我习惯把老师讲的重点句子记在笔记本上，下课再好好复习。',
        audioPinyin:
          'Shàngkè de shíhou wǒ xíguàn bǎ lǎoshī jiǎng de zhòngdiǎn jùzi jì zài bǐjìběn shàng, xiàkè zài hǎohāo fùxí.',
          'Shàngkè de shíhou wǒ xíguàn bǎ lǎoshī jiǎng de zhòngdiǎn jùzi jì zài bǐjìběn shàng, xiàkè zài hǎohǎo fùxí.',
        statementZh: '他有上课记笔记、下课复习的好习惯。',
        statementPinyin: 'Tā yǒu shàngkè jì bǐjì, xiàkè fùxí de hǎo xíguàn.',
        correct: true,
        explanationVi:
          'Người nói có thói quen (习惯) ghi chép các câu quan trọng (句子) thầy cô giảng (讲) vào sổ tay (笔记本), tan học lại ôn tập (复习) cẩn thận — hoàn toàn khớp.',
        relatedVocabIds: ['hsk3-385', 'hsk3-022', 'hsk3-134'],
      },
      {
        id: 'e2-l3',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '经理刚才说，今天下午三点的会议改在五楼的大办公室举行。',
        audioPinyin:
          'Jīnglǐ gāngcái shuō, jīntiān xiàwǔ sān diǎn de huìyì gǎi zài wǔ lóu de dà bàngōngshì jǔxíng.',
        statementZh: '下午的会议地点有了变化。',
        statementPinyin: 'Xiàwǔ de huìyì dìdiǎn yǒu le biànhuà.',
        correct: true,
        explanationVi:
          'Giám đốc (经理) vừa thông báo cuộc họp (会议) 3 giờ chiều đổi sang (改在) văn phòng lớn (办公室) tầng 5, tức là địa điểm (地点) đã thay đổi (变化).',
        relatedVocabIds: ['hsk3-218', 'hsk3-184', 'hsk3-012'],
      },
      {
        id: 'e2-l4',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '护照和手机我都放进箱子里了，咱们赶紧去检票吧，飞机快起飞了！',
        audioPinyin:
          'Hùzhào hé shǒujī wǒ dōu fàngjìn xiāngzi lǐ le, zánmen gǎnjǐn qù jiǎnpiào ba, fēijī kuài qǐfēi le!',
        statementZh: '他们这次打算坐船去旅游。',
        statementPinyin: 'Tāmen zhè cì dǎsuàn zuòchuán qù lǚyóu.',
        correct: false,
        explanationVi:
          'Họ chuẩn bị đi soát vé (检票) vì máy bay sắp cất cánh (飞机快起飞了), chứ không phải đi tàu thủy (坐船).',
        relatedVocabIds: ['hsk3-174', 'hsk3-200', 'hsk3-302'],
      },
      {
        id: 'e2-l5',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '我从图书馆借了这本书，还没看完一半，明天得去问问能不能多借几天，不能现在还。',
        audioPinyin:
          'Wǒ cóng túshūguǎn jiè le zhè běn shū, hái méi kànwán yíbàn, míngtiān děi qù wènwen néng bu néng duō jiè jǐ tiān, bù néng xiànzài huán.',
        statementZh: '他已经把从图书馆借的书看完了。',
        statementPinyin: 'Tā yǐjīng bǎ cóng túshūguǎn jiè de shū kànwán le.',
        correct: false,
        explanationVi:
          'Người nói mới đọc chưa hết một nửa (还没看完一半) nên chưa thể trả (还) sách đã mượn (借) từ thư viện (图书馆).',
        relatedVocabIds: ['hsk3-215', 'hsk3-363', 'hsk3-178'],
      },
      {
        id: 'e2-l6',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '这个网站上的新闻每天都有很多，而且还能看电子书，非常方便。',
        audioPinyin:
          'Zhège wǎngzhàn shàng de xīnwén měitiān dōu yǒu hěn duō, érqiě hái néng kàn diànzǐshū, fēicháng fāngbiàn.',
        statementZh: '她觉得这个网站很方便。',
        statementPinyin: 'Tā juéde zhège wǎngzhàn hěn fāngbiàn.',
        correct: true,
        explanationVi:
          'Người nói khen trang web (网站) này vừa có nhiều tin tức (新闻) mỗi ngày lại vừa xem được sách điện tử (电子书), rất tiện lợi (非常方便).',
        relatedVocabIds: ['hsk3-373', 'hsk3-404', 'hsk3-095'],
      },

      // Part 2: Listening MCQ (9)
      {
        id: 'e2-l7',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '请问，从这儿去火车站怎么走？我看地图没看明白。',
            pinyin: 'Qǐngwèn, cóng zhèr qù huǒchēzhàn zěnme zǒu? Wǒ kàn dìtú méi kàn míngbai.',
          },
          {
            speaker: '女',
            zh: '你沿着这条马路一直往前走，到第二个红绿灯路口往左转，走两百米就到了。',
            pinyin: 'Nǐ yánzhe zhè tiáo mǎlù yìzhí wǎng qián zǒu, dào dì-èr ge hóng-lǜdēng lùkǒu wǎng zuǒ zhuǎn, zǒu liǎngbǎi mǐ jiù dào le.',
          },
        ],
        questionZh: '男的要去哪儿？',
        questionPinyin: 'Nán de yào qù nǎr?',
        options: [
          { label: 'A', zh: '火车站', pinyin: 'Huǒchēzhàn' },
          { label: 'B', zh: '图书馆', pinyin: 'Túshūguǎn' },
          { label: 'C', zh: '动物园', pinyin: 'Dòngwùyuán' },
          { label: 'D', zh: '银行', pinyin: 'Yínháng' },
        ],
        correctIndex: 0,
        explanationVi:
          'Người nam hỏi đường đến ga tàu hỏa (火车站) vì xem bản đồ (地图) chưa rõ; người nữ chỉ đi thẳng theo đường lớn (马路) đến đèn giao thông (红绿灯) thứ hai rẽ trái.',
        relatedVocabIds: ['hsk3-092', 'hsk3-170', 'hsk3-263'],
      },
      {
        id: 'e2-l8',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '小王今天怎么没来办公室？是不是迟到了？',
            pinyin: 'Xiǎowáng jīntiān zěnme méi lái bàngōngshì? Shì bu shì chídào le?',
          },
          {
            speaker: '女',
            zh: '不是，他早上发烧感冒了，向经理请假了。不过他昨天已经把工作完成了，还发了邮件。',
            pinyin: 'Bú shì, tā zǎoshang fāshāo gǎnmào le, xiàng jīnglǐ qǐngjià le. Búguò tā zuótiān yǐjīng bǎ gōngzuò wánchéng le, hái fā le yóujiàn.',
          },
        ],
        questionZh: '关于小王，下面哪项是对的？',
        questionPinyin: 'Guānyú Xiǎowáng, xiàmiàn nǎ xiàng shì duì de?',
        options: [
          { label: 'A', zh: '他今天上班迟到了', pinyin: 'Tā jīntiān shàngbān chídào le' },
          { label: 'B', zh: '他正在五楼开会', pinyin: 'Tā zhèngzài wǔ lóu kāihuì' },
          { label: 'C', zh: '他还没完成工作', pinyin: 'Tā hái méi wánchéng gōngzuò' },
          { label: 'D', zh: '他因为生病请假了', pinyin: 'Tā yīnwèi shēngbìng qǐngjià le' },
        ],
        correctIndex: 3,
        explanationVi:
          'Tiểu Vương không phải đi muộn (迟到) mà là bị sốt cảm nên đã xin nghỉ phép (请假) với giám đốc, và đã hoàn thành (完成) công việc gửi email (邮件) từ hôm qua.',
        relatedVocabIds: ['hsk3-308', 'hsk3-368', 'hsk3-442'],
      },
      {
        id: 'e2-l9',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '你的汉语说得真流利！你来中国留学多长时间了？',
            pinyin: 'Nǐ de Hànyǔ shuō de zhēn liúlì! Nǐ lái Zhōngguó liúxué duō cháng shíjiān le?',
          },
          {
            speaker: '男',
            zh: '已经两个学期了。刚开始我觉得听力特别难，现在水平提高了不少。',
            pinyin: 'Yǐjīng liǎng ge xuéqī le. Gāng kāishǐ wǒ juéde tīnglì tèbié nán, xiànzài shuǐpíng tígāo le bùshǎo.',
          },
        ],
        questionZh: '男的在中国留学多长时间了？',
        questionPinyin: 'Nán de zài Zhōngguó liúxué duō cháng shíjiān le?',
        options: [
          { label: 'A', zh: '一个学期', pinyin: 'Yí ge xuéqī' },
          { label: 'B', zh: '两个学期', pinyin: 'Liǎng ge xuéqī' },
          { label: 'C', zh: '两年', pinyin: 'Liǎng nián' },
          { label: 'D', zh: '半个月', pinyin: 'Bàn ge yuè' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người nam trả lời đã du học (留学) ở Trung Quốc được hai học kỳ (两个学期) và trình độ (水平) đã nâng cao (提高) nhiều.',
        relatedVocabIds: ['hsk3-259', 'hsk3-415', 'hsk3-352'],
      },
      {
        id: 'e2-l10',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '这个假期你有什么打算？回北方老家吗？',
            pinyin: 'Zhège jiàqī nǐ yǒu shénme dǎsuàn? Huí běifāng lǎojiā ma?',
          },
          {
            speaker: '男',
            zh: '我一直在北方长大，这次假期我想去南方旅游，去看看杭州、苏州那些有名的城市。',
            pinyin: 'Wǒ yìzhí zài běifāng zhǎngdà, zhè cì jiàqī wǒ xiǎng qù nánfāng lǚyóu, qù kànkan Hángzhōu, Sūzhōu nàxiē yǒumíng de chéngshì.',
          },
        ],
        questionZh: '男的这个假期打算去哪儿？',
        questionPinyin: 'Nán de zhège jiàqī dǎsuàn qù nǎr?',
        options: [
          { label: 'A', zh: '留在学校复习', pinyin: 'Liú zài xuéxiào fùxí' },
          { label: 'B', zh: '去东北看雪', pinyin: 'Qù dōngběi kàn xuě' },
          { label: 'C', zh: '去南方城市旅游', pinyin: 'Qù nánfāng chéngshì lǚyóu' },
          { label: 'D', zh: '回北方老家', pinyin: 'Huí běifāng lǎojiā' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nam lớn lên ở miền Bắc (北方) nên kỳ nghỉ (假期) lần này muốn đi du lịch các thành phố nổi tiếng (有名) ở miền Nam (南方).',
        relatedVocabIds: ['hsk3-196', 'hsk3-276', 'hsk3-447'],
      },
      {
        id: 'e2-l11',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '我刚才给你打了三次电话，你怎么一直没接？',
            pinyin: 'Wǒ gāngcái gěi nǐ dǎ le sān cì diànhuà, nǐ zěnme yìzhí méi jiē?',
          },
          {
            speaker: '男',
            zh: '真对不起，刚才我们在开一个重要的会议，我把手机关机了，现在才刚刚开机。',
            pinyin: 'Zhēn duìbuqǐ, gāngcái wǒmen zài kāi yí ge zhòngyào de huìyì, wǒ bǎ shǒujī guānjī le, xiànzài cái gānggāng kāijī.',
          },
        ],
        questionZh: '男的刚才为什么没接电话？',
        questionPinyin: 'Nán de gāngcái wèishénme méi jiē diànhuà?',
        options: [
          { label: 'A', zh: '他在开会，把手机关机了', pinyin: 'Tā zài kāihuì, bǎ shǒujī guānjī le' },
          { label: 'B', zh: '他的手机在路上丢了', pinyin: 'Tā de shǒujī zài lùshang diū le' },
          { label: 'C', zh: '他忘记女的的号码了', pinyin: 'Tā wàngjì nǚ de de hàomǎ le' },
          { label: 'D', zh: '他正在卫生间洗澡', pinyin: 'Tā zhèngzài wèishēngjiān xǐzǎo' },
        ],
        correctIndex: 0,
        explanationVi:
          'Người nam xin lỗi vì vừa họp (开会) nên tắt máy (关机), bây giờ mới mở máy (开机) lại nên không nghe (接) điện thoại được.',
        relatedVocabIds: ['hsk3-206', 'hsk3-153', 'hsk3-228'],
      },
      {
        id: 'e2-l12',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '今天的数学作业是什么？我刚才没看清黑板上写的字。',
            pinyin: 'Jīntiān de shùxué zuòyè shì shénme? Wǒ gāngcái méi kànqīng hēibǎn shàng xiě de zì.',
          },
          {
            speaker: '男',
            zh: '老师让大家做课本第四十五页的练习，从第一题做到第五题。',
            pinyin: 'Lǎoshī ràng dàjiā zuò kèběn dì-sìshíwǔ yè de liànxí, cóng dì-yī tí zuò dào dì-wǔ tí.',
          },
        ],
        questionZh: '数学作业在课本的第几页？',
        questionPinyin: 'Shùxué zuòyè zài kèběn de dì-jǐ yè?',
        options: [
          { label: 'A', zh: '第十五页', pinyin: 'Dì-shíwǔ yè' },
          { label: 'B', zh: '第三十五页', pinyin: 'Dì-sānshíwǔ yè' },
          { label: 'C', zh: '第四十五页', pinyin: 'Dì-sìshíwǔ yè' },
          { label: 'D', zh: '第五十四页', pinyin: 'Dì-wǔshísì yè' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nam nhắc lại bài tập toán (数学作业) là phần bài tập (练习) ở trang 45 (第四十五页) trong sách giáo khoa (课本).',
        relatedVocabIds: ['hsk3-343', 'hsk3-236', 'hsk3-421'],
      },
      {
        id: 'e2-l13',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '运动会的名单出来了，我看见你的名字了，你参加什么项目？',
            pinyin: 'Yùndònghuì de míngdān chūlái le, wǒ kànjiàn nǐ de míngzi le, nǐ cānjiā shénme xiàngmù?',
          },
          {
            speaker: '男',
            zh: '我参加了羽毛球比赛，星期五下午在体育馆举行，到时候欢迎你来看！',
            pinyin: 'Wǒ cānjiā le yǔmáoqiú bǐsài, xīngqīwǔ xiàwǔ zài tǐyùguǎn jǔxíng, dào shíhou huānyíng nǐ lái kàn!',
          },
        ],
        questionZh: '男的要参加什么比赛？',
        questionPinyin: 'Nán de yào cānjiā shénme bǐsài?',
        options: [
          { label: 'A', zh: '网球比赛', pinyin: 'Wǎngqiú bǐsài' },
          { label: 'B', zh: '羽毛球比赛', pinyin: 'Yǔmáoqiú bǐsài' },
          { label: 'C', zh: '跑步比赛', pinyin: 'Pǎobù bǐsài' },
          { label: 'D', zh: '爬山比赛', pinyin: 'Páshān bǐsài' },
        ],
        correctIndex: 1,
        explanationVi:
          'Trong danh sách (名单) đại hội thể thao (运动会), người nam tham gia (参加) thi đấu cầu lông (羽毛球比赛) tại nhà thi đấu (体育馆).',
        relatedVocabIds: ['hsk3-460', 'hsk3-272', 'hsk3-354'],
      },
      {
        id: 'e2-l14',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '工作日早上路上汽车太多，总是堵车，所以我现在天天骑自行车上班。',
            pinyin: 'Gōngzuòrì zǎoshang lùshang qìchē tài duō, zǒngshì dǔchē, suǒyǐ wǒ xiànzài tiāntiān qí zìxíngchē shàngbān.',
          },
          {
            speaker: '女',
            zh: '骑车既环保又能锻炼身体，就是经过路口的时候一定要小心，注意安全。',
            pinyin: 'Qíchē jì huánbǎo yòu néng duànliàn shēntǐ, jiùshì jīngguò lùkǒu de shíhou yídìng yào xiǎoxīn, zhùyì ānquán.',
          },
        ],
        questionZh: '男的工作日怎么去上班？',
        questionPinyin: 'Nán de gōngzuòrì zěnme qù shàngbān?',
        options: [
          { label: 'A', zh: '坐高铁', pinyin: 'Zuò gāotiě' },
          { label: 'B', zh: '开汽车', pinyin: 'Kāi qìchē' },
          { label: 'C', zh: '走路去', pinyin: 'Zǒulù qù' },
          { label: 'D', zh: '骑自行车', pinyin: 'Qí zìxíngchē' },
        ],
        correctIndex: 3,
        explanationVi:
          'Vì ngày làm việc (工作日) quá nhiều ô tô (汽车) hay tắc đường nên người nam ngày nào cũng đạp xe đạp (骑自行车) đi làm.',
        relatedVocabIds: ['hsk3-149', 'hsk3-297', 'hsk3-491'],
      },
      {
        id: 'e2-l15',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '今天动物园的游客真多啊！咱们先去看什么动物？',
            pinyin: 'Jīntiān dòngwùyuán de yóukè zhēn duō a! Zánmen xiān qù kàn shénme dòngwù?',
          },
          {
            speaker: '男',
            zh: '先去看大熊猫吧！我带了新相机，趁着现在还没下雨，多拍几张照片。',
            pinyin: 'Xiān qù kàn dàxióngmāo ba! Wǒ dài le xīn xiàngjī, chènzhe xiànzài hái méi xiàyǔ, duō pāi jǐ zhāng zhàopiàn.',
          },
        ],
        questionZh: '他们现在在哪儿？',
        questionPinyin: 'Tāmen xiànzài zài nǎr?',
        options: [
          { label: 'A', zh: '在办公室', pinyin: 'Zài bàngōngshì' },
          { label: 'B', zh: '在高铁站', pinyin: 'Zài gāotiězhàn' },
          { label: 'C', zh: '在动物园', pinyin: 'Zài dòngwùyuán' },
          { label: 'D', zh: '在宾馆里', pinyin: 'Zài bīnguǎn lǐ' },
        ],
        correctIndex: 2,
        explanationVi:
          'Hai người đang ở sở thú (动物园), thấy rất đông du khách (游客) và định đi xem gấu trúc (大熊猫) rồi chụp ảnh (照片) bằng máy ảnh (相机) mới.',
        relatedVocabIds: ['hsk3-104', 'hsk3-443', 'hsk3-076'],
      },

      // ==================== EXAM 2: READING (12) ====================
      // Part 1: Match Reply (4)
      {
        id: 'e2-r1',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '请问，你的邮箱号码是多少？我把会议名单发给你。',
        promptPinyin: 'Qǐngwèn, nǐ de yóuxiāng hàomǎ shì duōshao? Wǒ bǎ huìyì míngdān fā gěi nǐ.',
        options: [
          { label: 'A', zh: '昨天的会议非常成功。', pinyin: 'Zuótiān de huìyì fēicháng chénggōng.' },
          { label: 'B', zh: '好的，我马上写下来发给你，谢谢！', pinyin: 'Hǎo de, wǒ mǎshàng xiě xiàlái fā gěi nǐ, xièxie!' },
          { label: 'C', zh: '我还没收到你的那封信。', pinyin: 'Wǒ hái méi shōudào nǐ de nà fēng xìn.' },
          { label: 'D', zh: '办公室里现在没有人。', pinyin: 'Bàngōngshì lǐ xiànzài méiyǒu rén.' },
        ],
        correctIndex: 1,
        explanationVi:
          'Đối phương hỏi địa chỉ hộp thư điện tử (邮箱号码) để gửi (发) danh sách họp (会议名单), đáp án B "Được, tôi lập tức (马上) viết ra gửi cho bạn, cảm ơn!" là phù hợp nhất.',
        relatedVocabIds: ['hsk3-445', 'hsk3-166', 'hsk3-266'],
      },
      {
        id: 'e2-r2',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '糟糕，我的词典不见了，怎么办啊？',
        promptPinyin: 'Zāogāo, wǒ de cídiǎn bújiàn le, zěnme bàn a?',
        options: [
          { label: 'A', zh: '这本词典一共五十块钱。', pinyin: 'Zhè běn cídiǎn yígòng wǔshí kuài qián.' },
          { label: 'B', zh: '我每天都用手机查新闻。', pinyin: 'Wǒ měitiān dōu yòng shǒujī chá xīnwén.' },
          { label: 'C', zh: '你今天放学以后去哪儿？', pinyin: 'Nǐ jīntiān fàngxué yǐhòu qù nǎr?' },
          { label: 'D', zh: '别急，我刚才好像在图书馆的桌子上看见了。', pinyin: 'Bié jí, wǒ gāngcái hǎoxiàng zài túshūguǎn de zhuōzi shàng kànjiàn le.' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người hỏi đang lo lắng vì từ điển (词典) bị mất tích (不见了) và hỏi phải làm sao (怎么办). Đáp án D an ủi "Đừng vội (别急), lúc nãy (刚才) mình hình như (好像) thấy ở trên bàn thư viện."',
        relatedVocabIds: ['hsk3-069', 'hsk3-039', 'hsk3-464'],
      },
      {
        id: 'e2-r3',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '下个星期放假，你打算去哪儿旅游？',
        promptPinyin: 'Xià ge xīngqī fàngjià, nǐ dǎsuàn qù nǎr lǚyóu?',
        options: [
          { label: 'A', zh: '我想去西南的几个城市看看，听说那儿非常美。', pinyin: 'Wǒ xiǎng qù xīnán de jǐ ge chéngshì kànkan, tīngshuō nàr fēicháng měi.' },
          { label: 'B', zh: '我们公司平时周末才休息。', pinyin: 'Wǒmen gōngsī píngshí zhōumò cái xiūxi.' },
          { label: 'C', zh: '去年夏天我去了东方的一座海边城市。', pinyin: 'Qùnián xiàtiān wǒ qù le dōngfāng de yí zuò hǎibiān chéngshì.' },
          { label: 'D', zh: '这趟高铁大概需要三个小时。', pinyin: 'Zhè tàng gāotiě dàgài xūyào sān ge xiǎoshí.' },
        ],
        correctIndex: 0,
        explanationVi:
          'Câu hỏi về dự định (打算) đi đâu du lịch vào kỳ nghỉ (放假) tuần sau. Đáp án A nêu rõ kế hoạch đi vài thành phố miền Tây Nam (西南) vì nghe nói (听说) ở đó rất đẹp.',
        relatedVocabIds: ['hsk3-125', 'hsk3-072', 'hsk3-384'],
      },
      {
        id: 'e2-r4',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '你来新公司工作一个月了，对这份工作满意吗？',
        promptPinyin: 'Nǐ lái xīn gōngsī gōngzuò yí ge yuè le, duì zhè fèn gōngzuò mǎnyì ma?',
        options: [
          { label: 'A', zh: '明天上午九点咱们开会。', pinyin: 'Míngtiān shàngwǔ jiǔ diǎn zánmen kāihuì.' },
          { label: 'B', zh: '我前年就在这家公司上班了。', pinyin: 'Wǒ qiánnián jiù zài zhè jiā gōngsī shàngbān le.' },
          { label: 'C', zh: '挺满意的，同事都很热情，而且离我家很近。', pinyin: 'Tǐng mǎnyì de, tóngshì dōu hěn rèqíng, érqiě lí wǒ jiā hěn jìn.' },
          { label: 'D', zh: '这份文件必须今天下午完成。', pinyin: 'Zhè fèn wénjiàn bìxū jīntiān xiàwǔ wánchéng.' },
        ],
        correctIndex: 2,
        explanationVi:
          'Câu hỏi mức độ hài lòng (满意) với công việc mới; đáp án C trả lời trực tiếp "Khá hài lòng (挺满意的), đồng nghiệp (同事) nhiệt tình (热情) lại còn gần nhà."',
        relatedVocabIds: ['hsk3-267', 'hsk3-358', 'hsk3-359'],
      },

      // Part 2: Fill in the Blank (4)
      {
        id: 'e2-r5',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '阅读课文遇到不懂的汉字时，你可以用手机___一下字典。',
        promptPinyin: 'Yuèdú kèwén yùdào bù dǒng de Hànzì shí, nǐ kěyǐ yòng shǒujī ___ yíxià zìdiǎn.',
        options: [
          { label: 'A', zh: '借', pinyin: 'jiè' },
          { label: 'B', zh: '骑', pinyin: 'qí' },
          { label: 'C', zh: '查', pinyin: 'chá' },
          { label: 'D', zh: '关', pinyin: 'guān' },
        ],
        correctIndex: 2,
        explanationVi:
          'Cụm cố định "tra từ điển" là 查字典 (chá zìdiǎn). 借 = mượn, 骑 = cưỡi/đạp xe, 关 = đóng/tắt.',
        relatedVocabIds: ['hsk3-050', 'hsk3-490', 'hsk3-453'],
      },
      {
        id: 'e2-r6',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这个学习机会很难得，你一定要___努力，不要放弃。',
        promptPinyin: 'Zhège xuéxí jīhuì hěn nándé, nǐ yídìng yào ___ nǔlì, búyào fàngqì.',
        options: [
          { label: 'A', zh: '坚持', pinyin: 'jiānchí' },
          { label: 'B', zh: '结束', pinyin: 'jiéshù' },
          { label: 'C', zh: '迟到', pinyin: 'chídào' },
          { label: 'D', zh: '离开', pinyin: 'líkāi' },
        ],
        correctIndex: 0,
        explanationVi:
          '坚持努力 (kiên trì nỗ lực) khớp nghĩa với vế sau 不要放弃 (đừng từ bỏ). 结束 = kết thúc, 迟到 = đến muộn, 离开 = rời khỏi.',
        relatedVocabIds: ['hsk3-189', 'hsk3-197', 'hsk3-286'],
      },
      {
        id: 'e2-r7',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '听完老师的解释，我终于___这个句子是什么意思了。',
        promptPinyin: 'Tīngwán lǎoshī de jiěshì, wǒ zhōngyú ___ zhège jùzi shì shénme yìsi le.',
        options: [
          { label: 'A', zh: '害怕', pinyin: 'hàipà' },
          { label: 'B', zh: '同意', pinyin: 'tóngyì' },
          { label: 'C', zh: '相信', pinyin: 'xiāngxìn' },
          { label: 'D', zh: '明白', pinyin: 'míngbai' },
        ],
        correctIndex: 3,
        explanationVi:
          'Nghe xong thầy cô giải thích thì cuối cùng (终于) đã hiểu (明白) ý nghĩa của câu (句子) này. 害怕 = sợ, 同意 = đồng ý, 相信 = tin tưởng.',
        relatedVocabIds: ['hsk3-483', 'hsk3-271', 'hsk3-223'],
      },
      {
        id: 'e2-r8',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '坐汽车去机场大概要一个小时，咱们最好早一点儿___。',
        promptPinyin: 'Zuò qìchē qù jīchǎng dàgài yào yí ge xiǎoshí, zánmen zuìhǎo zǎo yìdiǎnr ___.',
        options: [
          { label: 'A', zh: '表演', pinyin: 'biǎoyǎn' },
          { label: 'B', zh: '出发', pinyin: 'chūfā' },
          { label: 'C', zh: '变化', pinyin: 'biànhuà' },
          { label: 'D', zh: '聊天儿', pinyin: 'liáotiānr' },
        ],
        correctIndex: 1,
        explanationVi:
          'Đi ô tô ra sân bay mất khoảng (大概) một tiếng nên tốt nhất (最好) nên xuất phát (出发) sớm một chút.',
        relatedVocabIds: ['hsk3-073', 'hsk3-496', 'hsk3-062'],
      },

      // Part 3: Reading Passages (4)
      {
        id: 'e2-r9',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '玛丽是一名来中国一年的留学生。刚开始，她只会背课本上的课文，跟别人对话时还是听不懂。后来，她每天戴着耳机听中文新闻，读中文报纸，还经常跟中国同学聊天儿。现在，她的汉语水平提高得非常快。',
        passagePinyin:
          'Mǎlì shì yì míng lái Zhōngguó yì nián de liúxuéshēng. Gāng kāishǐ, tā zhǐ huì bèi kèběn shàng de kèwén, gēn biérén duìhuà shí háishi tīng bu dǒng. Hòulái, tā měitiān dàizhe ěrjī tīng Zhōngwén xīnwén, dú Zhōngwén bàozhǐ, hái jīngcháng gēn Zhōngguó tóngxué liáotiānr. Xiànzài, tā de Hànyǔ shuǐpíng tígāo de fēicháng kuài.',
        promptZh: '玛丽后来是用什么方法提高汉语水平的？',
        promptPinyin: 'Mǎlì hòulái shì yòng shénme fāngfǎ tígāo Hànyǔ shuǐpíng de?',
        options: [
          { label: 'A', zh: '每天只背课本上的课文', pinyin: 'Měitiān zhǐ bèi kèběn shàng de kèwén' },
          { label: 'B', zh: '多听新闻、读报纸、跟朋友聊天儿', pinyin: 'Duō tīng xīnwén, dú bàozhǐ, gēn péngyou liáotiānr' },
          { label: 'C', zh: '只做数学和外语作业', pinyin: 'Zhǐ zuò shùxué hé wàiyǔ zuòyè' },
          { label: 'D', zh: '每天去图书馆借电子书', pinyin: 'Měitiān qù túshūguǎn jiè diànzǐshū' },
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn văn nói ban đầu Mary chỉ học thuộc bài khóa (课文) nên không hiểu hội thoại (对话); sau đó cô đeo tai nghe (耳机) nghe tin tức, đọc báo (报纸) và trò chuyện (聊天儿) với bạn Trung Quốc nên tiến bộ rất nhanh.',
        relatedVocabIds: ['hsk3-260', 'hsk3-113', 'hsk3-016'],
      },
      {
        id: 'e2-r10',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '星期一早上，李经理坐高铁去北京出差，住在公司附近的一家宾馆里。这两天他非常忙，白天开会，晚上还要回同事的邮件。好在难题终于解决了，他星期三晚上就可以坐车回家了。',
        passagePinyin:
          'Xīngqīyī zǎoshang, Lǐ jīnglǐ zuò gāotiě qù Běijīng chūchāi, zhù zài gōngsī fùjìn de yì jiā bīnguǎn lǐ. Zhè liǎng tiān tā fēicháng máng, báitiān kāihuì, wǎnshang hái yào huí tóngshì de yóujiàn. Hǎozài nántí zhōngyú jiějué le, tā xīngqīsān wǎnshang jiù kěyǐ zuòchē huíjiā le.',
        promptZh: '李经理什么时候回家？',
        promptPinyin: 'Lǐ jīnglǐ shénme shíhou huíjiā?',
        options: [
          { label: 'A', zh: '星期一早上', pinyin: 'Xīngqīyī zǎoshang' },
          { label: 'B', zh: '星期二中午', pinyin: 'Xīngqī\'èr zhōngwǔ' },
          { label: 'C', zh: '星期三上午', pinyin: 'Xīngqīsān shàngwǔ' },
          { label: 'D', zh: '星期三晚上', pinyin: 'Xīngqīsān wǎnshang' },
        ],
        correctIndex: 3,
        explanationVi:
          'Câu cuối nêu rõ vấn đề khó (难题) cuối cùng đã được giải quyết (解决), tối thứ Tư (星期三晚上) Giám đốc Lý có thể đi xe về nhà.',
        relatedVocabIds: ['hsk3-218', 'hsk3-281', 'hsk3-213'],
      },
      {
        id: 'e2-r11',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '下周五晚上，学校要在校园里举办新年晚会。校长说，每个年级都要准备一个精彩的节目，可以是唱歌、跳舞，也可以是音乐表演。听说这个消息以后，我们班的男生和女生都非常高兴，放学后留下来认真练习。',
        passagePinyin:
          'Xià zhōuwǔ wǎnshang, xuéxiào yào zài xiàoyuán lǐ jǔbàn xīnnián wǎnhuì. Xiàozhǎng shuō, měi ge niánjí dōu yào zhǔnbèi yí ge jīngcǎi de jiémù, kěyǐ shì chànggē, tiàowǔ, yě kěyǐ shì yīnyuè biǎoyǎn. Tīngshuō zhège xiāoxi yǐhòu, wǒmen bān de nánshēng hé nǚshēng dōu fēicháng gāoxìng, fàngxué hòu liú xiàlái rènzhēn liànxí.',
        promptZh: '谁要为新年晚会准备节目？',
        promptPinyin: 'Shéi yào wèi xīnnián wǎnhuì zhǔnbèi jiémù?',
        options: [
          { label: 'A', zh: '学校每个年级的学生', pinyin: 'Xuéxiào měi ge niánjí de xuésheng' },
          { label: 'B', zh: '只有学校的校长和老师', pinyin: 'Zhǐyǒu xuéxiào de xiàozhǎng hé lǎoshī' },
          { label: 'C', zh: '只有初中的男生', pinyin: 'Zhǐyǒu chūzhōng de nánshēng' },
          { label: 'D', zh: '来学校做客的家长', pinyin: 'Lái xuéxiào zuòkè de jiāzhǎng' },
        ],
        correctIndex: 0,
        explanationVi:
          'Hiệu trưởng (校长) nói mỗi khối lớp (每个年级) đều cần chuẩn bị một tiết mục (节目) biểu diễn (表演) cho buổi dạ hội năm mới (新年晚会).',
        relatedVocabIds: ['hsk3-371', 'hsk3-400', 'hsk3-210'],
      },
      {
        id: 'e2-r12',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '这座海边的城市风景很美，环境也很干净，每年夏天都会迎来很多外地游客。大家在海边吹吹风、照照相，觉得特别舒服。不过，也有少数人把喝完的瓶子和纸乱扔在草地上。希望大家在玩得开心的同时，也一起保护这里的环境。',
        passagePinyin:
          'Zhè zuò hǎibiān de chéngshì fēngjǐng hěn měi, huánjìng yě hěn gānjìng, měinián xiàtiān dōu huì yínglái hěn duō wàidì yóukè. Dàjiā zài hǎibiān chuīchui fēng, zhàozhao xiàng, juéde tèbié shūfu. Búguò, yě yǒu shǎoshù rén bǎ hēwán de píngzi hé zhǐ luàn rēng zài cǎodì shàng. Xīwàng dàjiā zài wán de kāixīn de tóngshí, yě yìqǐ bǎohù zhèlǐ de huánjìng.',
        promptZh: '这段话主要想提醒游客什么？',
        promptPinyin: 'Zhè duàn huà zhǔyào xiǎng tíxǐng yóukè shénme?',
        options: [
          { label: 'A', zh: '夏天不要去海边旅游', pinyin: 'Xiàtiān búyào qù hǎibiān lǚyóu' },
          { label: 'B', zh: '旅游时别忘了带相机和行李', pinyin: 'Lǚyóu shí bié wàng le dài xiàngjī hé xíngli' },
          { label: 'C', zh: '玩得开心时也要注意保护环境', pinyin: 'Wán de kāixīn shí yě yào zhùyì bǎohù huánjìng' },
          { label: 'D', zh: '海边的风很大，小心感冒', pinyin: 'Hǎibiān de fēng hěn dà, xiǎoxīn gǎnmào' },
        ],
        correctIndex: 2,
        explanationVi:
          'Đoạn văn nhắc đến việc một số ít người vứt chai lọ (瓶子) và giấy (纸) bừa bãi lên bãi cỏ (草地), qua đó khuyên du khách (游客) cùng nhau bảo vệ môi trường (环境).',
        relatedVocabIds: ['hsk3-179', 'hsk3-296', 'hsk3-443'],
      },

      // ==================== EXAM 2: WRITING (8) ====================
      // Part 1: Reorder (5)
      {
        id: 'e2-w1',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 除了...以外，还...)',
        tokens: ['英语以外', '学了', '除了', '他还', '一门外语'],
        correctSentence: '除了英语以外，他还学了一门外语。',
        pinyin: 'Chúle Yīngyǔ yǐwài, tā hái xué le yì mén wàiyǔ.',
        explanationVi:
          'Cấu trúc bổ sung: 除了 + A + 以外，Chủ ngữ + 还 + Động từ + B = "Ngoài tiếng Anh ra, anh ấy còn học thêm một ngoại ngữ nữa."',
        relatedVocabIds: ['hsk3-066', 'hsk3-429', 'hsk3-367'],
      },
      {
        id: 'e2-w2',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu điều kiện 如果...就...)',
        tokens: ['明天高铁', '我们就', '如果', '坐汽车去', '晚点'],
        correctSentence: '如果明天高铁晚点，我们就坐汽车去。',
        pinyin: 'Rúguǒ míngtiān gāotiě wǎndiǎn, wǒmen jiù zuò qìchē qù.',
        explanationVi:
          'Cấu trúc giả thiết: 如果 + Mệnh đề điều kiện (明天高铁晚点)，Chủ ngữ + 就 + Kết quả (坐汽车去) = "Nếu ngày mai tàu cao tốc bị trễ, chúng tôi sẽ đi ô tô."',
        relatedVocabIds: ['hsk3-319', 'hsk3-144', 'hsk3-370'],
      },
      {
        id: 'e2-w3',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc tăng tiến 不但...而且...)',
        tokens: ['工作认真', '而且', '这位经理', '非常热情', '不但'],
        correctSentence: '这位经理不但工作认真，而且非常热情。',
        acceptedVariants: ['这位经理不但非常热情，而且工作认真。'],
        pinyin: 'Zhè wèi jīnglǐ búdàn gōngzuò rènzhēn, érqiě fēicháng rèqíng.',
        explanationVi:
          'Khi hai vế có cùng chủ ngữ (这位经理), chủ ngữ đặt trước 不但: Chủ ngữ + 不但 + Vế 1 + 而且 + Vế 2 = "Vị giám đốc này không những làm việc nghiêm túc mà còn vô cùng nhiệt tình."',
        relatedVocabIds: ['hsk3-038', 'hsk3-111', 'hsk3-317'],
      },
      {
        id: 'e2-w4',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 越...越...)',
        tokens: ['越用', '有用', '我', '越觉得', '这本词典'],
        correctSentence: '这本词典我越用越觉得有用。',
        acceptedVariants: ['我越用越觉得这本词典有用。', '我越用这本词典越觉得有用。'],
        pinyin: 'Zhè běn cídiǎn wǒ yuè yòng yuè juéde yǒuyòng.',
        explanationVi:
          'Cấu trúc 越 A 越 B diễn tả mức độ tăng dần theo nhau: "(Cuốn từ điển này) tôi càng dùng càng thấy hữu ích." Đưa chủ đề 这本词典 lên đầu câu hoặc đặt sau 越用 / 越觉得 đều đúng ngữ pháp.',
        relatedVocabIds: ['hsk3-069', 'hsk3-458', 'hsk3-448'],
      },
      {
        id: 'e2-w5',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu cầu khiến chữ 把)',
        tokens: ['把', '放在这里', '和行李', '请', '你的护照'],
        correctSentence: '请把你的护照和行李放在这里。',
        pinyin: 'Qǐng bǎ nǐ de hùzhào hé xíngli fàng zài zhèlǐ.',
        explanationVi:
          'Cấu trúc cầu khiến với 把 + 放在 + Vị trí: 请 + 把 + Tân ngữ (你的护照和行李) + 放在 + Nơi chốn (这里) = "Xin vui lòng đặt hộ chiếu và hành lý của bạn ở đây."',
        relatedVocabIds: ['hsk3-006', 'hsk3-174', 'hsk3-409'],
      },

      // Part 2: Writing Cloze (3)
      {
        id: 'e2-w6',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '因为早上路上堵车，我今天上班',
        sentenceAfter: '了十分钟。',
        targetPinyin: 'chídào',
        hintVi: 'đến muộn',
        correctHanzi: '迟到',
        quickChoices: ['迟到', '得到', '收到', '遇到'],
        explanationVi:
          '迟到 (chídào) là "đến muộn/đi trễ". Phân biệt với 得到 (đạt được), 收到 (nhận được), 遇到 (gặp phải).',
        relatedVocabIds: ['hsk3-061'],
      },
      {
        id: 'e2-w7',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '请大家安静一下，我们马上开始',
        sentenceAfter: '。',
        targetPinyin: 'kāihuì',
        hintVi: 'họp',
        correctHanzi: '开会',
        quickChoices: ['开机', '开花', '开会', '离开'],
        explanationVi:
          '开会 (kāihuì) là "họp". Phân biệt với 开机 (bật máy), 开花 (nở hoa), 离开 (rời đi).',
        relatedVocabIds: ['hsk3-227', 'hsk3-266'],
      },
      {
        id: 'e2-w8',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '出国旅游前，一定要仔细检查',
        sentenceAfter: '和机票带没带。',
        targetPinyin: 'hùzhào',
        hintVi: 'hộ chiếu',
        correctHanzi: '护照',
        quickChoices: ['照片', '拍照', '照相', '护照'],
        explanationVi:
          '护照 (hùzhào) là "hộ chiếu", giấy tờ bắt buộc khi đi nước ngoài. Phân biệt với 照片 (bức ảnh), 拍照/照相 (chụp ảnh).',
        relatedVocabIds: ['hsk3-174', 'hsk3-198'],
      },
    ],
  },
  {
    id: 'hsk3-mock-3',
    number: 3,
    titleVi: 'Đề nâng cao về đích',
    subtitleVi: 'Ngữ pháp phức hợp & Đọc hiểu sâu',
    difficultyVi: 'Nâng cao',
    timeLimitMinutes: 35,
    passingScore: 180,
    questions: [
      // ==================== EXAM 3: LISTENING (15) ====================
      // Part 1: Listening True/False (6)
      {
        id: 'e3-l1',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '我以为这道数学题很难，其实仔细看了一遍以后，发现用刚才学的方法做特别简单。',
        audioPinyin:
          'Wǒ yǐwéi zhè dào shùxué tí hěn nán, qíshí zǐxì kàn le yí biàn yǐhòu, fāxiàn yòng gāngcái xué de fāngfǎ zuò tèbié jiǎndān.',
        statementZh: '他最后还是没能把这道数学题做出来。',
        statementPinyin: 'Tā zuìhòu háishi méi néng bǎ zhè dào shùxué tí zuò chūlái.',
        correct: false,
        explanationVi:
          'Người nói tưởng lầm (以为) bài toán khó, nhưng thực ra (其实) xem kỹ lại một lượt (遍) thì phát hiện dùng phương pháp (方法) vừa học làm cực kỳ đơn giản (简单), chứ không phải không làm được.',
        relatedVocabIds: ['hsk3-430', 'hsk3-299', 'hsk3-199'],
      },
      {
        id: 'e3-l2',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '虽然大城市的生活很方便，机会也比较多，可是平时太累了，所以我更愿意回老家发展。',
        audioPinyin:
          'Suīrán dà chéngshì de shēnghuó hěn fāngbiàn, jīhuì yě bǐjiào duō, kěshì píngshí tài lèi le, suǒyǐ wǒ gèng yuànyì huí lǎojiā fāzhǎn.',
        statementZh: '比起大城市，他更想回老家发展。',
        statementPinyin: 'Bǐqǐ dà chéngshì, tā gèng xiǎng huí lǎojiā fāzhǎn.',
        correct: true,
        explanationVi:
          'Tuy thành phố lớn tiện lợi và nhiều cơ hội (机会), nhưng (可是) bình thường (平时) quá mệt nên người nói sẵn lòng/muốn (更愿意) về quê phát triển (发展) hơn — hoàn toàn khớp.',
        relatedVocabIds: ['hsk3-234', 'hsk3-457', 'hsk3-118'],
      },
      {
        id: 'e3-l3',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '根据天气预报，后天开始天气会突然变冷，老人和孩子一定要注意多穿点儿衣服。',
        audioPinyin:
          'Gēnjù tiānqì yùbào, hòutiān kāishǐ tiānqì huì tūrán biàn lěng, lǎorén hé háizi yídìng yào zhùyì duō chuān diǎnr yīfu.',
        statementZh: '后天天气会变冷，大家要注意多穿衣服。',
        statementPinyin: 'Hòutiān tiānqì huì biàn lěng, dàjiā yào zhùyì duō chuān yīfu.',
        correct: true,
        explanationVi:
          'Theo (根据) dự báo thời tiết, bắt đầu từ ngày kia (后天) trời sẽ đột nhiên (突然) trở lạnh, người già (老人) và trẻ nhỏ cần chú ý (注意) mặc thêm áo.',
        relatedVocabIds: ['hsk3-145', 'hsk3-173', 'hsk3-362'],
      },
      {
        id: 'e3-l4',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '这本书是关于中国古代历史的，我几乎每个周末都在图书馆读，现在已经读了一大半了。',
        audioPinyin:
          'Zhè běn shū shì guānyú Zhōngguó gǔdài lìshǐ de, wǒ jīhū měi ge zhōumò dōu zài túshūguǎn dú, xiànzài yǐjīng dú le yí dàbàn le.',
        statementZh: '这本书主要介绍现代音乐和体育。',
        statementPinyin: 'Zhè běn shū zhǔyào jièshào xiàndài yīnyuè hé tǐyù.',
        correct: false,
        explanationVi:
          'Cuốn sách viết về (关于) lịch sử (历史) cổ đại Trung Quốc, không phải giới thiệu âm nhạc (音乐) và thể thao (体育) hiện đại.',
        relatedVocabIds: ['hsk3-156', 'hsk3-249', 'hsk3-188'],
      },
      {
        id: 'e3-l5',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '我本来想买那件白色大衣，可惜我的号卖完了，最后只能选了一件差不多的蓝色的。',
        audioPinyin:
          'Wǒ běnlái xiǎng mǎi nà jiàn báisè dàyī, kěxī wǒ de hào màiwán le, zuìhòu zhǐ néng xuǎn le yí jiàn chàbuduō de lánsè de.',
        statementZh: '她最后买到了那件白色大衣。',
        statementPinyin: 'Tā zuìhòu mǎidào le nà jiàn báisè dàyī.',
        correct: false,
        explanationVi:
          'Cỡ áo khoác trắng của cô đã bán hết nên cuối cùng (最后) chỉ có thể (只能) chọn (选) một chiếc màu xanh na ná (差不多), chứ không mua được chiếc màu trắng.',
        relatedVocabIds: ['hsk3-477', 'hsk3-413', 'hsk3-052'],
      },
      {
        id: 'e3-l6',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '以前我总觉得学外语背单词最重要，后来才懂得，了解那个国家的文化同样重要。',
        audioPinyin:
          'Yǐqián wǒ zǒng juéde xué wàiyǔ bèi dāncí zuì zhòngyào, hòulái cái dǒngde, liǎojiě nàge guójiā de wénhuà tóngyàng zhòngyào.',
        statementZh: '他现在认为学习语言时了解文化也很重要。',
        statementPinyin: 'Tā xiànzài rènwéi xuéxí yǔyán shí liǎojiě wénhuà yě hěn zhòngyào.',
        correct: true,
        explanationVi:
          'Trước đây (以前) người nói chỉ coi trọng học từ mới, về sau (后来) mới hiểu ra (懂得) tìm hiểu văn hóa (文化) của đất nước đó cũng quan trọng không kém.',
        relatedVocabIds: ['hsk3-102', 'hsk3-378', 'hsk3-451'],
      },

      // Part 2: Listening MCQ (9)
      {
        id: 'e3-l7',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '咦，你怎么还在办公室？我以为你去外地休假了呢！',
            pinyin: 'Yí, nǐ zěnme hái zài bàngōngshì? Wǒ yǐwéi nǐ qù wàidì xiūjià le ne!',
          },
          {
            speaker: '男',
            zh: '本来是打算这周去的，可是经理让我先把这个工作完成，所以我下个星期才开始休假。',
            pinyin: 'Běnlái shì dǎsuàn zhè zhōu qù de, kěshì jīnglǐ ràng wǒ xiān bǎ zhège gōngzuò wánchéng, suǒyǐ wǒ xià ge xīngqī cái kāishǐ xiūjià.',
          },
        ],
        questionZh: '男的什么时候开始休假？',
        questionPinyin: 'Nán de shénme shíhou kāishǐ xiūjià?',
        options: [
          { label: 'A', zh: '前天', pinyin: 'Qiántiān' },
          { label: 'B', zh: '这个星期', pinyin: 'Zhège xīngqī' },
          { label: 'C', zh: '下个星期', pinyin: 'Xià ge xīngqī' },
          { label: 'D', zh: '下个月', pinyin: 'Xià ge yuè' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nữ tưởng lầm (以为) anh ấy đã đi nơi khác (外地) nghỉ phép (休假), nhưng vì phải hoàn thành việc trước nên tuần sau (下个星期) anh mới (才) bắt đầu nghỉ phép.',
        relatedVocabIds: ['hsk3-430', 'hsk3-411', 'hsk3-365'],
      },
      {
        id: 'e3-l8',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '你的声音听起来怎么有点儿奇怪，不舒服吗？',
            pinyin: 'Nǐ de shēngyīn tīng qǐlái zěnme yǒudiǎnr qíguài, bù shūfu ma?',
          },
          {
            speaker: '女',
            zh: '昨天晚上回家路上没带雨衣，被雨淋湿了，今天头有点儿疼。',
            pinyin: 'Zuótiān wǎnshang huíjiā lùshang méi dài yǔyī, bèi yǔ línshī le, jīntiān tóu yǒudiǎnr téng.',
          },
          {
            speaker: '男',
            zh: '看来你是感冒了，快回去吃药休息吧，别影响明天的考试。',
            pinyin: 'Kànlái nǐ shì gǎnmào le, kuài huíqù chīyào xiūxi ba, bié yǐngxiǎng míngtiān de kǎoshì.',
          },
        ],
        questionZh: '男的怎么发现女的可能生病了？',
        questionPinyin: 'Nán de zěnme fāxiàn nǚ de kěnéng shēngbìng le?',
        options: [
          { label: 'A', zh: '他听出女的声音有点儿奇怪', pinyin: 'Tā tīngchū nǚ de shēngyīn yǒudiǎnr qíguài' },
          { label: 'B', zh: '女的早上打电话向他请假了', pinyin: 'Nǚ de zǎoshang dǎ diànhuà xiàng tā qǐngjià le' },
          { label: 'C', zh: '他看见女的在医院排队检查', pinyin: 'Tā kànjiàn nǚ de zài yīyuàn páiduì jiǎnchá' },
          { label: 'D', zh: '同事发邮件告诉他的', pinyin: 'Tóngshì fā yóujiàn gàosu tā de' },
        ],
        correctIndex: 0,
        explanationVi:
          'Người nam nghe thấy giọng nói (声音) của người nữ hơi lạ (有点儿奇怪) nên hỏi thăm, sau khi nghe kể bị dính mưa không có áo mưa (雨衣) thì đoán có vẻ (看来) bị cảm rồi.',
        relatedVocabIds: ['hsk3-331', 'hsk3-298', 'hsk3-230'],
      },
      {
        id: 'e3-l9',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '最近有一个关于世界有名画家的电视节目，不但画非常美，背后的故事也很感人。',
            pinyin: 'Zuìjìn yǒu yí ge guānyú shìjiè yǒumíng huàjiā de diànshì jiémù, búdàn huà fēicháng měi, bèihòu de gùshi yě hěn gǎnrén.',
          },
          {
            speaker: '男',
            zh: '我对名人和历史故事特别感兴趣！今天晚上咱们一块儿看吧。',
            pinyin: 'Wǒ duì míngrén hé lìshǐ gùshi tèbié gǎn xìngqù! Jīntiān wǎnshang zánmen yíkuàir kàn ba.',
          },
        ],
        questionZh: '他们今天晚上打算做什么？',
        questionPinyin: 'Tāmen jīntiān wǎnshang dǎsuàn zuò shénme?',
        options: [
          { label: 'A', zh: '去拜访一位有名的画家', pinyin: 'Qù bàifǎng yí wèi yǒumíng de huàjiā' },
          { label: 'B', zh: '去图书馆借历史书', pinyin: 'Qù túshūguǎn jiè lìshǐ shū' },
          { label: 'C', zh: '去参加学校的音乐晚会', pinyin: 'Qù cānjiā xuéxiào de yīnyuè wǎnhuì' },
          { label: 'D', zh: '一块儿看关于画家的节目', pinyin: 'Yíkuàir kàn guānyú huàjiā de jiémù' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người nam rất hứng thú (感兴趣) với chuyện về danh nhân (名人) và họa sĩ (画家) nên rủ tối nay cùng nhau (一块儿) xem chương trình truyền hình đó.',
        relatedVocabIds: ['hsk3-176', 'hsk3-137', 'hsk3-424'],
      },
      {
        id: 'e3-l10',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '我前年出差来过这座城市，没想到才两年时间，变化这么大！',
            pinyin: 'Wǒ qiánnián chūchāi láiguo zhè zuò chéngshì, méi xiǎngdào cái liǎng nián shíjiān, biànhuà zhème dà!',
          },
          {
            speaker: '女',
            zh: '是啊，这两年市里建了好几个大公园，马路两边到处都种了树，环境比以前舒服多了。',
            pinyin: 'Shì a, zhè liǎng nián shì lǐ jiàn le hǎo jǐ ge dà gōngyuán, mǎlù liǎngbiān dàochù dōu zhòng le shù, huánjìng bǐ yǐqián shūfu duō le.',
          },
        ],
        questionZh: '男的上一次来这座城市是什么时候？',
        questionPinyin: 'Nán de shàng yí cì lái zhè zuò chéngshì shì shénme shíhou?',
        options: [
          { label: 'A', zh: '去年', pinyin: 'Qùnián' },
          { label: 'B', zh: '前年', pinyin: 'Qiánnián' },
          { label: 'C', zh: '后年', pinyin: 'Hòunián' },
          { label: 'D', zh: '半年前', pinyin: 'Bàn nián qián' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người nam nói rõ lần trước đến thành phố này là năm kia (前年), mới 2 năm mà thay đổi (变化) lớn quá, khắp nơi (到处) đều trồng cây.',
        relatedVocabIds: ['hsk3-305', 'hsk3-029', 'hsk3-082'],
      },
      {
        id: 'e3-l11',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '你决定去国外留学了，你父母同意你的选择吗？',
            pinyin: 'Nǐ juédìng qù guówài liúxué le, nǐ fùmǔ tóngyì nǐ de xuǎnzé ma?',
          },
          {
            speaker: '男',
            zh: '刚开始他们有点儿担心，怕我一个人不会照顾自己。后来我跟他们聊了很久，他们认为年轻人多出去看看很重要，现在已经同意了。',
            pinyin: 'Gāng kāishǐ tāmen yǒudiǎnr dānxīn, pà wǒ yí ge rén búhuì zhàogù zìjǐ. Hòulái wǒ gēn tāmen liáo le hěn jiǔ, tāmen rènwéi niánqīng rén duō chūqù kànkan hěn zhòngyào, xiànzài yǐjīng tóngyì le.',
          },
        ],
        questionZh: '关于男的出国留学的事，他父母现在怎么看？',
        questionPinyin: 'Guānyú nán de chūguó liúxué de shì, tā fùmǔ xiànzài zěnme kàn?',
        options: [
          { label: 'A', zh: '非常生气', pinyin: 'Fēicháng shēngqì' },
          { label: 'B', zh: '还是不同意', pinyin: 'Háishi bù tóngyì' },
          { label: 'C', zh: '已经同意了', pinyin: 'Yǐjīng tóngyì le' },
          { label: 'D', zh: '还没有决定', pinyin: 'Hái méiyǒu juédìng' },
        ],
        correctIndex: 2,
        explanationVi:
          'Ban đầu bố mẹ lo lắng, nhưng sau khi trò chuyện kỹ thì họ cho rằng (认为) người trẻ đi đây đi đó rất quan trọng (重要) và hiện đã đồng ý (同意) với lựa chọn (选择) của anh ấy.',
        relatedVocabIds: ['hsk3-224', 'hsk3-360', 'hsk3-414'],
      },
      {
        id: 'e3-l12',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '听说博物馆在招周末帮游客介绍历史的服务员，这份工作有什么要求？',
            pinyin: 'Tīngshuō bówùguǎn zài zhāo zhōumò bāng yóukè jièshào lìshǐ de fúwùyuán, zhè fèn gōngzuò yǒu shénme yāoqiú?',
          },
          {
            speaker: '男',
            zh: '除了年龄必须在十八岁以上以外，还要会说一门外语，口语水平不能太差。',
            pinyin: 'Chúle niánlíng bìxū zài shíbā suì yǐshàng yǐwài, hái yào huì shuō yì mén wàiyǔ, kǒuyǔ shuǐpíng bù néng tài chà.',
          },
        ],
        questionZh: '做这份工作必须满足什么要求？',
        questionPinyin: 'Zuò zhè fèn gōngzuò bìxū mǎnzú shénme yāoqiú?',
        options: [
          { label: 'A', zh: '十八岁以上并且会一门外语', pinyin: 'Shíbā suì yǐshàng bìngqiě huì yì mén wàiyǔ' },
          { label: 'B', zh: '必须是历史专业的大学生', pinyin: 'Bìxū shì lìshǐ zhuānyè de dàxuésheng' },
          { label: 'C', zh: '每天工作日都要去上班', pinyin: 'Měitiān gōngzuòrì dōu yào qù shàngbān' },
          { label: 'D', zh: '必须住在博物馆附近', pinyin: 'Bìxū zhù zài bówùguǎn fùjìn' },
        ],
        correctIndex: 0,
        explanationVi:
          'Người nam nêu hai yêu cầu (要求) bắt buộc (必须): từ 18 tuổi trở lên (十八岁以上) và biết nói một ngoại ngữ (外语) có trình độ (水平) khá.',
        relatedVocabIds: ['hsk3-420', 'hsk3-428', 'hsk3-025'],
      },
      {
        id: 'e3-l13',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '男',
            zh: '你收到国外朋友寄来的那封信了吗？',
            pinyin: 'Nǐ shōudào guówài péngyou jìlái de nà fēng xìn le ma?',
          },
          {
            speaker: '女',
            zh: '收到了，我刚才就放在桌子中间的。咦，奇怪，怎么突然不见了？不会丢了吧！',
            pinyin: 'Shōudào le, wǒ gāngcái jiù fàng zài zhuōzi zhōngjiān de. Yí, qíguài, zěnme tūrán bújiàn le? Búhuì diū le ba!',
          },
          {
            speaker: '男',
            zh: '哈哈，别急，刚才窗户刮风，那封信掉在桌子下面了，我帮你捡起来。',
            pinyin: 'Hāhā, bié jí, gāngcái chuānghu guāfēng, nà fēng xìn diào zài zhuōzi xiàmiàn le, wǒ bāng nǐ jiǎn qǐlái.',
          },
        ],
        questionZh: '那封信怎么了？',
        questionPinyin: 'Nà fēng xìn zěnme le?',
        options: [
          { label: 'A', zh: '还没有寄到家里', pinyin: 'Hái méiyǒu jìdào jiālǐ' },
          { label: 'B', zh: '被风刮掉在桌子下面了', pinyin: 'Bèi fēng guādiào zài zhuōzi xiàmiàn le' },
          { label: 'C', zh: '被别人不小心拿走了', pinyin: 'Bèi biérén bù xiǎoxīn názǒu le' },
          { label: 'D', zh: '女的忘记放进包里了', pinyin: 'Nǚ de wàngjì fàngjìn bāo lǐ le' },
        ],
        correctIndex: 1,
        explanationVi:
          'Bức thư (那封信) đã nhận được (收到), lúc nãy gió thổi từ cửa sổ làm rơi xuống dưới bàn (掉在桌子下面) chứ không phải bị mất (丢).',
        relatedVocabIds: ['hsk3-337', 'hsk3-130', 'hsk3-406'],
      },
      {
        id: 'e3-l14',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '听说你们老家过新年有很多有意思的习惯，能给我讲讲吗？',
            pinyin: 'Tīngshuō nǐmen lǎojiā guò xīnnián yǒu hěn duō yǒuyìsi de xíguàn, néng gěi wǒ jiǎngjiang ma?',
          },
          {
            speaker: '男',
            zh: '当然可以！不同地方过节的方式不太一样。我们那儿除夕全家一块儿吃大餐，过年还要去亲戚和老朋友家做客。',
            pinyin: 'Dāngrán kěyǐ! Bù tóng dìfang guòjié de fāngshì bú tài yíyàng. Wǒmen nàr chúxī quánjiā yíkuàir chī dàcān, guònián hái yào qù qīnqi hé lǎo péngyou jiā zuòkè.',
          },
        ],
        questionZh: '他们正在聊什么话题？',
        questionPinyin: 'Tāmen zhèngzài liáo shénme huàtí?',
        options: [
          { label: 'A', zh: '去哪个超市买节日礼物', pinyin: 'Qù nǎge chāoshì mǎi jiérì lǐwù' },
          { label: 'B', zh: '今年新年哪一天放假', pinyin: 'Jīnnián xīnnián nǎ yì tiān fàngjià' },
          { label: 'C', zh: '北方和南方的天气变化', pinyin: 'Běifāng hé nánfāng de tiānqì biànhuà' },
          { label: 'D', zh: '不同地方过新年的习惯', pinyin: 'Bù tóng dìfang guò xīnnián de xíguàn' },
        ],
        correctIndex: 3,
        explanationVi:
          'Hai người đang nói chuyện về phong tục/thói quen đón năm mới (过新年) ở những nơi khác nhau (不同地方过节).',
        relatedVocabIds: ['hsk3-403', 'hsk3-159', 'hsk3-041'],
      },
      {
        id: 'e3-l15',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          {
            speaker: '女',
            zh: '这道题我想了半天，还是没弄清楚到底该怎么算。',
            pinyin: 'Zhè dào tí wǒ xiǎng le bàntiān, háishi méi nòng qīngchu dàodǐ gāi zěnme suàn.',
          },
          {
            speaker: '男',
            zh: '别着急，咱们先看一遍课本上的例子，然后我一步一步讲给你听，肯定能解决。',
            pinyin: 'Bié zháojí, zánmen xiān kàn yí biàn kèběn shàng de lìzi, ránhòu wǒ yíbù yíbù jiǎng gěi nǐ tīng, kěndìng néng jiějué.',
          },
        ],
        questionZh: '女的现在遇到了什么困难？',
        questionPinyin: 'Nǚ de xiànzài yùdào le shénme kùnnan?',
        options: [
          { label: 'A', zh: '有一道题想了半天也没弄清楚', pinyin: 'Yǒu yí dào tí xiǎng le bàntiān yě méi nòng qīngchu' },
          { label: 'B', zh: '她把课本和笔记本忘在家里了', pinyin: 'Tā bǎ kèběn hé bǐjìběn wàng zài jiālǐ le' },
          { label: 'C', zh: '今天的作业太多写不完', pinyin: 'Jīntiān de zuòyè tài duō xiě bu wán' },
          { label: 'D', zh: '教室太吵听不清老师讲课', pinyin: 'Jiàoshì tài chǎo tīng bu qīng lǎoshī jiǎngkè' },
        ],
        correctIndex: 0,
        explanationVi:
          'Người nữ nói đã suy nghĩ rất lâu (想了半天) mà vẫn chưa hiểu rõ (没弄清楚) cách giải bài tập này; người nam đề nghị xem lại ví dụ trong sách giáo khoa rồi giải thích để giải quyết (解决).',
        relatedVocabIds: ['hsk3-013', 'hsk3-307', 'hsk3-213'],
      },

      // ==================== EXAM 3: READING (12) ====================
      // Part 1: Match Reply (4)
      {
        id: 'e3-r1',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '你怎么看起来有点儿难过？发生什么事了吗？',
        promptPinyin: 'Nǐ zěnme kàn qǐlái yǒudiǎnr nánguò? Fāshēng shénme shì le ma?',
        options: [
          { label: 'A', zh: '比赛下个星期才开始呢。', pinyin: 'Bǐsài xià ge xīngqī cái kāishǐ ne.' },
          { label: 'B', zh: '我刚才在球场遇见张老师了。', pinyin: 'Wǒ gāngcái zài qiúchǎng yùjiàn Zhāng lǎoshī le.' },
          { label: 'C', zh: '这双运动鞋穿起来很舒服。', pinyin: 'Zhè shuāng yùndòngxié chuān qǐlái hěn shūfu.' },
          { label: 'D', zh: '没什么大事，就是刚才比赛没得分，心里有点儿不舒服。', pinyin: 'Méi shénme dàshì, jiùshì gāngcái bǐsài méi défēn, xīnlǐ yǒudiǎnr bù shūfu.' },
        ],
        correctIndex: 3,
        explanationVi:
          'Câu hỏi quan tâm khi thấy bạn hơi buồn (难过) và hỏi có chuyện gì xảy ra (发生). Đáp án D giải thích lý do: vừa thi đấu không ghi được điểm (没得分) nên trong lòng (心里) hơi buồn.',
        relatedVocabIds: ['hsk3-277', 'hsk3-116', 'hsk3-085'],
      },
      {
        id: 'e3-r2',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '去邻市出差，咱们是坐高铁去，还是开车去比较好？',
        promptPinyin: 'Qù línshì chūchāi, zánmen shì zuò gāotiě qù, háishi kāichē qù bǐjiào hǎo?',
        options: [
          { label: 'A', zh: '坐高铁吧，不但时间短，而且路上不会堵车。', pinyin: 'Zuò gāotiě ba, búdàn shíjiān duǎn, érqiě lùshang búhuì dǔchē.' },
          { label: 'B', zh: '那位司机开车技术非常安全。', pinyin: 'Nà wèi sījī kāichē jìshù fēicháng ānquán.' },
          { label: 'C', zh: '我们大概后天晚上就能回来。', pinyin: 'Wǒmen dàgài hòutiān wǎnshang jiù néng huílái.' },
          { label: 'D', zh: '高铁站就在动物园的东边。', pinyin: 'Gāotiězhàn jiù zài dòngwùyuán de dōngbian.' },
        ],
        correctIndex: 0,
        explanationVi:
          'Trước câu hỏi lựa chọn giữa đi tàu cao tốc (高铁) hay lái ô tô cái nào tốt hơn (比较好), đáp án A chọn tàu cao tốc và đưa lý do thuyết phục bằng cấu trúc 不但...而且....',
        relatedVocabIds: ['hsk3-021', 'hsk3-038', 'hsk3-111'],
      },
      {
        id: 'e3-r3',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '听说你最近一直在关注那个新闻，后来怎么样了？',
        promptPinyin: 'Tīngshuō nǐ zuìjìn yìzhí zài guānzhù nàge xīnwén, hòulái zěnmeyàng le?',
        options: [
          { label: 'A', zh: '我每天早上都会看十分钟报纸。', pinyin: 'Wǒ měitiān zǎoshang dōu huì kàn shí fēnzhōng bàozhǐ.' },
          { label: 'B', zh: '这个网站的电子书种类特别多。', pinyin: 'Zhège wǎngzhàn de diànzǐshū zhǒnglèi tèbié duō.' },
          { label: 'C', zh: '放心吧，事情已经得到很好的解决了。', pinyin: 'Fàngxīn ba, shìqing yǐjīng dédào hěn hǎo de jiějué le.' },
          { label: 'D', zh: '我以前从来没听说过这件事。', pinyin: 'Wǒ yǐqián cónglái méi tīngshuō guo zhè jiàn shì.' },
        ],
        correctIndex: 2,
        explanationVi:
          'Hỏi diễn biến về sau (后来) của bản tin (新闻) mà người kia luôn theo dõi (关注). Đáp án C trả lời kết quả: "Yên tâm đi, sự việc đã được (得到) giải quyết (解决) ổn thỏa rồi."',
        relatedVocabIds: ['hsk3-157', 'hsk3-084', 'hsk3-171'],
      },
      {
        id: 'e3-r4',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '这两种办法看起来差不多，你认为选哪个更好？',
        promptPinyin: 'Zhè liǎng zhǒng bànfǎ kàn qǐlái chàbuduō, nǐ rènwéi xuǎn nǎge gèng hǎo?',
        options: [
          { label: 'A', zh: '这个难题确实一点儿也不容易。', pinyin: 'Zhège nántí quèshí yìdiǎnr yě bù róngyì.' },
          { label: 'B', zh: '我认为第一种更简单，也更省时间。', pinyin: 'Wǒ rènwéi dì-yī zhǒng gèng jiǎndān, yě gèng shěng shíjiān.' },
          { label: 'C', zh: '他们刚才已经讨论过其他问题了。', pinyin: 'Tāmen gāngcái yǐjīng tǎolùn guo qítā wèntí le.' },
          { label: 'D', zh: '不用担心，还有好多办法可以试。', pinyin: 'Búyòng dānxīn, hái yǒu hǎoduō bànfǎ kěyǐ shì.' },
        ],
        correctIndex: 1,
        explanationVi:
          'Câu hỏi xin ý kiến (你认为) nên chọn phương án nào trong hai loại cách làm (两种办法). Đáp án B đưa quan điểm rõ ràng: cách thứ nhất đơn giản (简单) và tiết kiệm thời gian hơn.',
        relatedVocabIds: ['hsk3-484', 'hsk3-011', 'hsk3-316'],
      },

      // Part 2: Fill in the Blank (4)
      {
        id: 'e3-r5',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '我本来___他今天不会来了，没想到他比我还早到。',
        promptPinyin: 'Wǒ běnlái ___ tā jīntiān búhuì lái le, méi xiǎngdào tā bǐ wǒ hái zǎo dào.',
        options: [
          { label: 'A', zh: '认为', pinyin: 'rènwéi' },
          { label: 'B', zh: '以为', pinyin: 'yǐwéi' },
          { label: 'C', zh: '相信', pinyin: 'xiāngxìn' },
          { label: 'D', zh: '懂得', pinyin: 'dǒngde' },
        ],
        correctIndex: 1,
        explanationVi:
          '以为 (yǐwéi) dùng cho suy đoán ban đầu khác với sự thật thực tế ("tưởng rằng... không ngờ..."). 认为 (rènwéi) diễn tả quan điểm/đánh giá nghiêm túc, không mang sắc thái "tưởng nhầm".',
        relatedVocabIds: ['hsk3-430', 'hsk3-316', 'hsk3-392'],
      },
      {
        id: 'e3-r6',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这次考试虽然有几道难题，___只要认真思考，还是能做出来的。',
        promptPinyin: 'Zhè cì kǎoshì suīrán yǒu jǐ dào nántí, ___ zhǐyào rènzhēn sīkǎo, háishi néng zuò chūlái de.',
        options: [
          { label: 'A', zh: '而且', pinyin: 'érqiě' },
          { label: 'B', zh: '或者', pinyin: 'huòzhě' },
          { label: 'C', zh: '然后', pinyin: 'ránhòu' },
          { label: 'D', zh: '可是', pinyin: 'kěshì' },
        ],
        correctIndex: 3,
        explanationVi:
          'Cặp liên từ chuyển ngoặt kinh điển trong HSK 3: 虽然...可是... (tuy rằng... nhưng mà...). 而且 = hơn nữa, 或者 = hoặc là, 然后 = sau đó.',
        relatedVocabIds: ['hsk3-234', 'hsk3-281', 'hsk3-479'],
      },
      {
        id: 'e3-r7',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '每个人对幸福的理解都___，没有完全一样的答案。',
        promptPinyin: 'Měi ge rén duì xìngfú de lǐjiě dōu ___, méiyǒu wánquán yíyàng de dá\'àn.',
        options: [
          { label: 'A', zh: '不同', pinyin: 'bù tóng' },
          { label: 'B', zh: '不行', pinyin: 'bùxíng' },
          { label: 'C', zh: '不久', pinyin: 'bùjiǔ' },
          { label: 'D', zh: '不见', pinyin: 'bújiàn' },
        ],
        correctIndex: 0,
        explanationVi:
          'Vế sau nói "không có đáp án hoàn toàn giống nhau (一样)", nên chỗ trống phải là 不同 (khác nhau). 不行 = không được, 不久 = không lâu sau, 不见 = không thấy/mất tích.',
        relatedVocabIds: ['hsk3-041', 'hsk3-425', 'hsk3-043'],
      },
      {
        id: 'e3-r8',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这篇新闻主要写了天气变化对动物生活的___。',
        promptPinyin: 'Zhè piān xīnwén zhǔyào xiě le tiānqì biànhuà duì dòngwù shēnghuó de ___.',
        options: [
          { label: 'A', zh: '关系', pinyin: 'guānxì' },
          { label: 'B', zh: '方向', pinyin: 'fāngxiàng' },
          { label: 'C', zh: '影响', pinyin: 'yǐngxiǎng' },
          { label: 'D', zh: '办法', pinyin: 'bànfǎ' },
        ],
        correctIndex: 2,
        explanationVi:
          'Cấu trúc cố định: A 对 B 的影响 = "ảnh hưởng của A đối với B" (ảnh hưởng của biến đổi thời tiết đối với đời sống động vật).',
        relatedVocabIds: ['hsk3-487', 'hsk3-440', 'hsk3-103'],
      },

      // Part 3: Reading Passages (4)
      {
        id: 'e3-r9',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '现在人们读书的方式越来越多了。有的人喜欢看电子书，因为用手机就能读，出门旅游时带着非常方便。也有人更喜欢用纸印的书，觉得拿在手里更有感觉，还可以用铅笔在上面写笔记。其实，这两种书各有好处，大家可以根据自己的需要去选择。',
        passagePinyin:
          'Xiànzài rénmen dúshū de fāngshì yuèláiyuè duō le. Yǒu de rén xǐhuan kàn diànzǐshū, yīnwèi yòng shǒujī jiù néng dú, chūmén lǚyóu shí dàizhe fēicháng fāngbiàn. Yě yǒu rén gèng xǐhuan yòng zhǐ yìn de shū, juéde ná zài shǒulǐ gèng yǒu gǎnjué, hái kěyǐ yòng qiānbǐ zài shàngmiàn xiě bǐjì. Qíshí, zhè liǎng zhǒng shū gè yǒu hǎochù, dàjiā kěyǐ gēnjù zìjǐ de xūyào qù xuǎnzé.',
        promptZh: '作者对电子书和纸书有什么看法？',
        promptPinyin: 'Zuòzhě duì diànzǐshū hé zhǐshū yǒu shénme kànfǎ?',
        options: [
          { label: 'A', zh: '电子书完全比纸书更好', pinyin: 'Diànzǐshū wánquán bǐ zhǐshū gèng hǎo' },
          { label: 'B', zh: '以后没有人会再买纸书了', pinyin: 'Yǐhòu méiyǒu rén huì zài mǎi zhǐshū le' },
          { label: 'C', zh: '两种书各有好处，根据需要选择', pinyin: 'Liǎng zhǒng shū gè yǒu hǎochù, gēnjù xūyào xuǎnzé' },
          { label: 'D', zh: '旅游时最好多带几本厚纸书', pinyin: 'Lǚyóu shí zuìhǎo duō dài jǐ běn hòu zhǐshū' },
        ],
        correctIndex: 2,
        explanationVi:
          'Câu cuối nêu rõ quan điểm của tác giả: hai loại sách (sách điện tử 电子书 và sách giấy 用纸印的书) mỗi loại đều có ưu điểm riêng, mọi người có thể căn cứ theo (根据) nhu cầu (需要) của mình mà lựa chọn (选择).',
        relatedVocabIds: ['hsk3-095', 'hsk3-412', 'hsk3-414'],
      },
      {
        id: 'e3-r10',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '小陈是一名年轻的网球运动员。为了提高自己的水平，不管冬天刮大风，还是夏天太阳很晒，他每天早上六点都准时起床去球场练习。虽然过程非常辛苦，但他一直坚持了下来。今年，他终于在全国比赛中得到了第一名。',
        passagePinyin:
          'Xiǎochén shì yì míng niánqīng de wǎngqiú yùndòngyuán. Wèile tígāo zìjǐ de shuǐpíng, bùguǎn dōngtiān guā dà fēng, háishi xiàtiān tàiyáng hěn shài, tā měitiān zǎoshang liù diǎn dōu zhǔnshí qǐchuáng qù qiúchǎng liànxí. Suīrán guòchéng fēicháng xīnkǔ, dàn tā yìzhí jiānchí le xiàlái. Jīnnián, tā zhōngyú zài quánguó bǐsài zhōng dédào le dì-yī míng.',
        promptZh: '这段话主要想告诉我们什么？',
        promptPinyin: 'Zhè duàn huà zhǔyào xiǎng gàosu wǒmen shénme?',
        options: [
          { label: 'A', zh: '一直坚持努力才能取得好成绩', pinyin: 'Yìzhí jiānchí nǔlì cáinéng qǔdé hǎo chéngjì' },
          { label: 'B', zh: '网球是最容易得分的体育运动', pinyin: 'Wǎngqiú shì zuì róngyì défēn de tǐyù yùndòng' },
          { label: 'C', zh: '冬天刮风时最好不要出门锻炼', pinyin: 'Dōngtiān guāfēng shí zuìhǎo búyào chūmén duànliàn' },
          { label: 'D', zh: '年轻运动员不需要每天早起', pinyin: 'Niánqīng yùndòngyuán bù xūyào měitiān zǎoqǐ' },
        ],
        correctIndex: 0,
        explanationVi:
          'Câu chuyện vận động viên (运动员) Tiểu Trần bất chấp nắng gió kiên trì (坚持) luyện tập hằng ngày và cuối cùng (终于) giành giải nhất cho thấy bài học: chỉ có kiên trì nỗ lực mới đạt kết quả tốt.',
        relatedVocabIds: ['hsk3-461', 'hsk3-376', 'hsk3-483'],
      },
      {
        id: 'e3-r11',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '学习一门外语，只是记住生词和语法还不够。语言和文化有着非常密切的关系，比如，同一个国家在不同节日里吃的食物、说的话，背后往往都有很长的历史。如果我们在学语言的同时多了解当地文化，跟当地人交流就会容易得多。',
        passagePinyin:
          'Xuéxí yì mén wàiyǔ, zhǐshì jìzhù shēngcí hé yǔfǎ hái bú gòu. Yǔyán hé wénhuà yǒuzhe fēicháng mìqiè de guānxì, bǐrú, tóng yí ge guójiā zài bù tóng jiérì lǐ chī de shíwù, shuō de huà, bèihòu wǎngwǎng dōu yǒu hěn cháng de lìshǐ. Rúguǒ wǒmen zài xué yǔyán de tóngshí duō liǎojiě dāngdì wénhuà, gēn dāngdì rén jiāoliú jiù huì róngyì de duō.',
        promptZh: '根据短文，学外语时除了单词和语法，还应该做什么？',
        promptPinyin: 'Gēnjù duǎnwén, xué wàiyǔ shí chúle dāncí hé yǔfǎ, hái yīnggāi zuò shénme?',
        options: [
          { label: 'A', zh: '多买几本厚词典放在家里', pinyin: 'Duō mǎi jǐ běn hòu cídiǎn fàng zài jiālǐ' },
          { label: 'B', zh: '每天只看关于体育的新闻', pinyin: 'Měitiān zhǐ kàn guānyú tǐyù de xīnwén' },
          { label: 'C', zh: '尽量不要和外地人说话', pinyin: 'Jǐnliàng búyào hé wàidì rén shuōhuà' },
          { label: 'D', zh: '多了解那个国家的历史和文化', pinyin: 'Duō liǎojiě nàge guójiā de lìshǐ hé wénhuà' },
        ],
        correctIndex: 3,
        explanationVi:
          'Đoạn văn chỉ ra ngôn ngữ (语言) và văn hóa (文化) có mối quan hệ (关系) mật thiết, ví dụ (比如) phong tục lễ hội (节日) đều gắn với lịch sử (历史), nên học ngoại ngữ cần tìm hiểu thêm văn hóa lịch sử nước đó.',
        relatedVocabIds: ['hsk3-451', 'hsk3-023', 'hsk3-211'],
      },
      {
        id: 'e3-r12',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '再好的朋友，平时在一起也可能会遇到不同意见。发生问题的时候，千万不要只顾着生气，也不要什么都不说。只要大家坐下来好好聊天儿，说出心里的想法，并且多关心和相信对方，朋友之间的关系往往会变得更好。',
        passagePinyin:
          'Zài hǎo de péngyou, píngshí zài yìqǐ yě kěnéng huì yùdào bù tóng yìjiàn. Fāshēng wèntí de shíhou, qiānwàn búyào zhǐ gùzhe shēngqì, yě búyào shénme dōu bù shuō. Zhǐyào dàjiā zuò xiàlái hǎohāo liáotiānr, shuōchū xīnlǐ de xiǎngfǎ, bìngqiě duō guānxīn hé xiāngxìn duìfāng, péngyou zhījiān de guānxì wǎngwǎng huì biànde gèng hǎo.',
          'Zài hǎo de péngyou, píngshí zài yìqǐ yě kěnéng huì yùdào bù tóng yìjiàn. Fāshēng wèntí de shíhou, qiānwàn búyào zhǐ gùzhe shēngqì, yě búyào shénme dōu bù shuō. Zhǐyào dàjiā zuò xiàlái hǎohǎo liáotiānr, shuōchū xīnlǐ de xiǎngfǎ, bìngqiě duō guānxīn hé xiāngxìn duìfāng, péngyou zhījiān de guānxì wǎngwǎng huì biànde gèng hǎo.',
        promptZh: '朋友之间有不同意见时，作者建议怎么做？',
        promptPinyin: 'Péngyou zhījiān yǒu bù tóng yìjiàn shí, zuòzhě jiànyì zěnme zuò?',
        options: [
          { label: 'A', zh: '什么都不说，分开一段时间', pinyin: 'Shénme dōu bù shuō, fēnkāi yí duàn shíjiān' },
          { label: 'B', zh: '好好聊天儿，多关心和相信对方', pinyin: 'Hǎohāo liáotiānr, duō guānxīn hé xiāngxìn duìfāng' },
          { label: 'B', zh: '好好聊天儿，多关心和相信对方', pinyin: 'Hǎohǎo liáotiānr, duō guānxīn hé xiāngxìn duìfāng' },
          { label: 'C', zh: '不用管，等以后自然会忘记', pinyin: 'Búyòng guǎn, děng yǐhòu zìrán huì wàngjì' },
          { label: 'D', zh: '请别的朋友过来帮忙决定', pinyin: 'Qǐng biéde péngyou guòlái bāngmáng juédìng' },
        ],
        correctIndex: 1,
        explanationVi:
          'Tác giả khuyên khi xảy ra (发生) bất đồng đừng chỉ tức giận (生气) hay im lặng, mà chỉ cần (只要) ngồi xuống trò chuyện (聊天儿), quan tâm (关心) và tin tưởng (相信) nhau thì quan hệ (关系) sẽ càng tốt hơn.',
        relatedVocabIds: ['hsk3-154', 'hsk3-155', 'hsk3-392'],
      },

      // ==================== EXAM 3: WRITING (8) ====================
      // Part 1: Reorder (5)
      {
        id: 'e3-w1',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Điều kiện cần 只有...才...)',
        tokens: ['这个难题', '才', '只有', '能解决', '找到办法'],
        correctSentence: '只有找到办法，才能解决这个难题。',
        pinyin: 'Zhǐyǒu zhǎodào bànfǎ, cái néng jiějué zhège nántí.',
        explanationVi:
          'Cấu trúc điều kiện duy nhất/cần thiết: 只有 + Điều kiện (找到办法)，才 + Kết quả (能解决这个难题) = "Chỉ có tìm ra cách làm thì mới có thể giải quyết vấn đề khó này."',
        relatedVocabIds: ['hsk3-480', 'hsk3-044', 'hsk3-281'],
      },
      {
        id: 'e3-w2',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Điều kiện đủ 只要...就...)',
        tokens: ['成绩', '只要', '会提高', '你认真复习', '就一定'],
        correctSentence: '只要你认真复习，成绩就一定会提高。',
        pinyin: 'Zhǐyào nǐ rènzhēn fùxí, chéngjì jiù yídìng huì tígāo.',
        explanationVi:
          'Cấu trúc điều kiện đủ: 只要 + Điều kiện (你认真复习)，Chủ ngữ (成绩) + 就 + Kết quả (一定会提高) = "Chỉ cần bạn ôn tập nghiêm túc thì thành tích nhất định sẽ nâng cao."',
        relatedVocabIds: ['hsk3-479', 'hsk3-059', 'hsk3-352'],
      },
      {
        id: 'e3-w3',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Mệnh đề mục đích 为了...)',
        tokens: ['留在这里', '为了了解', '他决定', '当地文化', '生活'],
        correctSentence: '为了了解当地文化，他决定留在这里生活。',
        pinyin: 'Wèile liǎojiě dāngdì wénhuà, tā juédìng liú zài zhèlǐ shēnghuó.',
        explanationVi:
          'Cấu trúc mục đích: 为了 + Mục đích (了解当地文化)，Chủ ngữ + Hành động (他决定留在这里生活) = "Để tìm hiểu văn hóa địa phương, anh ấy quyết định ở lại đây sinh sống."',
        relatedVocabIds: ['hsk3-376', 'hsk3-257', 'hsk3-329'],
      },
      {
        id: 'e3-w4',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu chữ 把 + 变成)',
        tokens: ['这座城市', '变成了', '一个', '把', '这十年的发展', '大花园'],
        correctSentence: '这十年的发展把这座城市变成了一个大花园。',
        pinyin: 'Zhè shí nián de fāzhǎn bǎ zhè zuò chéngshì biànchéng le yí ge dà huāyuán.',
        explanationVi:
          'Cấu trúc 把 A 变成了 B ("biến A thành B"): Chủ ngữ (这十年的发展) + 把 + A (这座城市) + 变成了 + B (一个大花园) = "Sự phát triển suốt mười năm qua đã biến thành phố này thành một khu vườn lớn."',
        relatedVocabIds: ['hsk3-118', 'hsk3-028', 'hsk3-175'],
      },
      {
        id: 'e3-w5',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 直到...才...)',
        tokens: ['才终于明白', '直到', '经理的', '会议结束', '他', '意思'],
        correctSentence: '他直到会议结束才终于明白经理的意思。',
        acceptedVariants: ['直到会议结束，他才终于明白经理的意思。'],
        pinyin: 'Tā zhídào huìyì jiéshù cái zhōngyú míngbai jīnglǐ de yìsi.',
        explanationVi:
          'Cấu trúc 直到 + Mốc thời gian/sự việc + 才 + Kết quả ("mãi đến khi... mới..."): "Mãi đến khi cuộc họp kết thúc, anh ấy mới rốt cuộc hiểu ra ý của giám đốc." Chủ ngữ 他 có thể đứng trước 直到 hoặc sau 会议结束.',
        relatedVocabIds: ['hsk3-474', 'hsk3-212', 'hsk3-271'],
      },

      // Part 2: Writing Cloze (3)
      {
        id: 'e3-w6',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '经过三个月的努力复习，我',
        sentenceAfter: '通过了HSK三级考试！',
        targetPinyin: 'zhōngyú',
        hintVi: 'cuối cùng cũng',
        correctHanzi: '终于',
        quickChoices: ['几乎', '终于', '突然', '大概'],
        explanationVi:
          '终于 (zhōngyú) diễn tả kết quả mong đợi cuối cùng đã đạt được sau một quá trình nỗ lực. Phân biệt với 几乎 (hầu như), 突然 (đột nhiên), 大概 (khoảng chừng).',
        relatedVocabIds: ['hsk3-483', 'hsk3-134'],
      },
      {
        id: 'e3-w7',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '晚上喝太多咖啡会',
        sentenceAfter: '睡觉，所以最好别喝。',
        targetPinyin: 'yǐngxiǎng',
        hintVi: 'ảnh hưởng',
        correctHanzi: '影响',
        quickChoices: ['相信', '发展', '影响', '变化'],
        explanationVi:
          '影响 (yǐngxiǎng) nghĩa là "ảnh hưởng". Uống quá nhiều cà phê buổi tối sẽ ảnh hưởng đến giấc ngủ (影响睡觉).',
        relatedVocabIds: ['hsk3-440', 'hsk3-496'],
      },
      {
        id: 'e3-w8',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '这篇新闻是',
        sentenceAfter: '保护环境的，写得非常清楚。',
        targetPinyin: 'guānyú',
        hintVi: 'về (liên quan đến)',
        correctHanzi: '关于',
        quickChoices: ['根据', '对于', '由于', '关于'],
        explanationVi:
          '关于 (guānyú) giới thiệu chủ đề/phạm vi ("về, liên quan đến"). Dùng trong cấu trúc 是关于...的 ("là về chủ đề bảo vệ môi trường").',
        relatedVocabIds: ['hsk3-156', 'hsk3-179', 'hsk3-307'],
      },
    ],
  },
];
