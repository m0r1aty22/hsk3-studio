import type { MockExam } from '../types/exam';

export const EXTRA_MOCK_EXAMS: MockExam[] = [
  // ============================================================================
  // HSK 1 MOCK EXAM (25 questions: 10 Listening [5 TF + 5 MCQ], 10 Reading [4 match + 3 fill + 3 passage], 5 Writing [3 reorder + 2 cloze])
  // ============================================================================
  {
    id: 'hsk1-mock-1',
    level: '1',
    number: 1,
    titleVi: 'Đề chuẩn HSK 1 · Khởi đầu',
    subtitleVi: 'Chào hỏi, gia đình, thời gian & mua sắm cơ bản',
    difficultyVi: 'Sơ cấp 1 (A1)',
    timeLimitMinutes: 25,
    passingScore: 180,
    questions: [
      // ==================== HSK 1: LISTENING (10) ====================
      // Part 1: Listening True/False (5)
      {
        id: 'h1-l1',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '我叫李明，我是大学生，今年二十岁。',
        audioPinyin: 'Wǒ jiào Lǐ Míng, wǒ shì dàxuéshēng, jīnnián èrshí suì.',
        statementZh: '李明今年二十岁，是学生。',
        statementPinyin: 'Lǐ Míng jīnnián èrshí suì, shì xuésheng.',
        correct: true,
        explanationVi:
          'Bài nghe nói Lý Minh (李明) là sinh viên đại học (大学生), năm nay 20 tuổi (二十岁), hoàn toàn khớp với câu nhận định.',
        relatedVocabIds: ['hsk1-028', 'hsk1-027', 'hsk1-093'],
      },
      {
        id: 'h1-l2',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '今天天气很冷，我不想去外面吃饭，我们在家吃面条儿吧。',
        audioPinyin: 'Jīntiān tiānqì hěn lěng, wǒ bù xiǎng qù wàimiàn chīfàn, wǒmen zài jiā chī miàntiáor ba.',
        statementZh: '今天天气很热，他们要去饭馆吃饭。',
        statementPinyin: 'Jīntiān tiānqì hěn rè, tāmen yào qù fànguǎn chīfàn.',
        correct: false,
        explanationVi:
          'Bài nghe nói hôm nay trời rất lạnh (很冷) và muốn ở nhà ăn mì (在家吃面条儿), trái ngược với nhận định "trời rất nóng" và "đi nhà hàng".',
        relatedVocabIds: ['hsk1-127', 'hsk1-094', 'hsk1-203'],
      },
      {
        id: 'h1-l3',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '妈妈每天早上都喝一杯牛奶，吃一个鸡蛋。',
        audioPinyin: 'Māma měitiān zǎoshang dōu hē yì bēi niúnǎi, chī yí ge jīdàn.',
        statementZh: '妈妈早上喝牛奶。',
        statementPinyin: 'Māma zǎoshang hē niúnǎi.',
        correct: true,
        explanationVi:
          'Mỗi sáng mẹ đều uống một cốc sữa (喝一杯牛奶) và ăn một quả trứng, khớp với nhận định "buổi sáng mẹ uống sữa".',
        relatedVocabIds: ['hsk1-084', 'hsk1-114', 'hsk1-151'],
      },
      {
        id: 'h1-l4',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '我现在在超市买水果，苹果和香蕉都很便宜。',
        audioPinyin: 'Wǒ xiànzài zài chāoshì mǎi shuǐguǒ, píngguǒ hé xiāngjiāo dōu hěn piányi.',
        statementZh: '超市里的水果很贵。',
        statementPinyin: 'Chāoshì lǐ de shuǐguǒ hěn guì.',
        correct: false,
        explanationVi:
          'Bài nghe nói táo và chuối ở siêu thị đều rất rẻ (很便宜), trái ngược với câu nhận định "rất đắt" (很贵).',
        relatedVocabIds: ['hsk1-019', 'hsk1-157', 'hsk1-159'],
      },
      {
        id: 'h1-l5',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '晚上八点半，爸爸喜欢坐在家里看电视。',
        audioPinyin: 'Wǎnshang bā diǎn bàn, bàba xǐhuan zuò zài jiālǐ kàn diànshì.',
        statementZh: '爸爸晚上八点半常常看电视。',
        statementPinyin: 'Bàba wǎnshang bā diǎn bàn chángcháng kàn diànshì.',
        correct: true,
        explanationVi:
          'Lúc 8 giờ rưỡi tối (晚上八点半), bố thích ngồi ở nhà xem tivi (看电视), phù hợp với nội dung câu nhận định.',
        relatedVocabIds: ['hsk1-003', 'hsk1-037', 'hsk1-217'],
      },

      // Part 2: Listening MCQ (5)
      {
        id: 'h1-l6',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '请问，今天是星期几？', pinyin: 'Qǐngwèn, jīntiān shì xīngqī jǐ?' },
          { speaker: '男', zh: '今天星期四，明天我们没有课。', pinyin: 'Jīntiān xīngqīsì, míngtiān wǒmen méiyǒu kè.' },
        ],
        questionZh: '明天是星期几？',
        questionPinyin: 'Míngtiān shì xīngqī jǐ?',
        options: [
          { label: 'A', zh: '星期三', pinyin: 'Xīngqīsān' },
          { label: 'B', zh: '星期四', pinyin: 'Xīngqīsì' },
          { label: 'C', zh: '星期五', pinyin: 'Xīngqīwǔ' },
          { label: 'D', zh: '星期六', pinyin: 'Xīngqīliù' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nam nói hôm nay là thứ Năm (星期四), suy ra ngày mai (明天) là thứ Sáu (星期五).',
        relatedVocabIds: ['hsk1-094', 'hsk1-122', 'hsk1-129'],
      },
      {
        id: 'h1-l7',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '你去哪儿？去学校吗？', pinyin: 'Nǐ qù nǎr? Qù xuéxiào ma?' },
          { speaker: '女', zh: '不去学校，我去超市买点儿水果和牛奶。', pinyin: 'Bú qù xuéxiào, wǒ qù chāoshì mǎi diǎnr shuǐguǒ hé niúnǎi.' },
        ],
        questionZh: '女的要去哪儿？',
        questionPinyin: 'Nǚ de yào qù nǎr?',
        options: [
          { label: 'A', zh: '超市', pinyin: 'Chāoshì' },
          { label: 'B', zh: '学校', pinyin: 'Xuéxiào' },
          { label: 'C', zh: '医院', pinyin: 'Yīyuàn' },
          { label: 'D', zh: '家', pinyin: 'Jiā' },
        ],
        correctIndex: 0,
        explanationVi:
          'Người nữ trả lời không đi trường học (不去学校) mà đi siêu thị (去超市) mua hoa quả và sữa.',
        relatedVocabIds: ['hsk1-019', 'hsk1-134', 'hsk1-151'],
      },
      {
        id: 'h1-l8',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '这件衣服多少钱？', pinyin: 'Zhè jiàn yīfu duōshao qián?' },
          { speaker: '男', zh: '八十块，很便宜，也很好看。', pinyin: 'Bāshí kuài, hěn piányi, yě hěn hǎokàn.' },
        ],
        questionZh: '这件衣服多少钱？',
        questionPinyin: 'Zhè jiàn yīfu duōshao qián?',
        options: [
          { label: 'A', zh: '十八块', pinyin: 'Shíbā kuài' },
          { label: 'B', zh: '八十块', pinyin: 'Bāshí kuài' },
          { label: 'C', zh: '八块', pinyin: 'Bā kuài' },
          { label: 'D', zh: '九十块', pinyin: 'Jiǔshí kuài' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người bán hàng trả lời rõ giá chiếc áo là 80 tệ (八十块). Lưu ý phân biệt 十八 (18) và 八十 (80).',
        relatedVocabIds: ['hsk1-047', 'hsk1-073', 'hsk1-157'],
      },
      {
        id: 'h1-l9',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '上午几点下课？', pinyin: 'Shàngwǔ jǐ diǎn xiàkè?' },
          { speaker: '女', zh: '十一点半下课，下课以后我们一起去吃饭吧。', pinyin: 'Shíyī diǎn bàn xiàkè, xiàkè yǐhòu wǒmen yìqǐ qù chīfàn ba.' },
        ],
        questionZh: '他们上午几点下课？',
        questionPinyin: 'Tāmen shàngwǔ jǐ diǎn xiàkè?',
        options: [
          { label: 'A', zh: '十点半', pinyin: 'Shí diǎn bàn' },
          { label: 'B', zh: '十一点', pinyin: 'Shíyī diǎn' },
          { label: 'C', zh: '十二点半', pinyin: 'Shí\'èr diǎn bàn' },
          { label: 'D', zh: '十一点半', pinyin: 'Shíyī diǎn bàn' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người nữ nói 11 giờ 30 tan học (十一点半下课), đáp án đúng là D.',
        relatedVocabIds: ['hsk1-178', 'hsk1-203', 'hsk1-222'],
      },
      {
        id: 'h1-l10',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '那是你的同学吗？', pinyin: 'Nà shì nǐ de tóngxué ma?' },
          { speaker: '男', zh: '不是，那是我的汉语老师，她姓王。', pinyin: 'Bú shì, nà shì wǒ de Hànyǔ lǎoshī, tā xìng Wáng.' },
        ],
        questionZh: '那个人是谁？',
        questionPinyin: 'Nàge rén shì shéi?',
        options: [
          { label: 'A', zh: '男的的同学', pinyin: 'Nán de de tóngxué' },
          { label: 'B', zh: '男的的汉语老师', pinyin: 'Nán de de Hànyǔ lǎoshī' },
          { label: 'C', zh: '男的的妈妈', pinyin: 'Nán de de māma' },
          { label: 'D', zh: '男的的朋友', pinyin: 'Nán de de péngyou' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người nam phủ nhận không phải bạn cùng lớp mà là giáo viên tiếng Hán của anh ấy (我的汉语老师), họ Vương.',
        relatedVocabIds: ['hsk1-069', 'hsk1-107', 'hsk1-138'],
      },

      // ==================== HSK 1: READING (10) ====================
      // Part 1: Match Reply (4)
      {
        id: 'h1-r1',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '对不起，我来晚了！',
        promptPinyin: 'Duìbuqǐ, wǒ lái wǎn le!',
        options: [
          { label: 'A', zh: '没关系，请坐吧。', pinyin: 'Méi guānxi, qǐng zuò ba.' },
          { label: 'B', zh: '我叫大卫。', pinyin: 'Wǒ jiào Dàwèi.' },
          { label: 'C', zh: '今天星期二。', pinyin: 'Jīntiān xīngqī\'èr.' },
          { label: 'D', zh: '水果很好吃。', pinyin: 'Shuǐguǒ hěn hǎochī.' },
        ],
        correctIndex: 0,
        explanationVi:
          'Khi ai đó xin lỗi (对不起), câu đáp lịch sự và chuẩn nhất trong tiếng Trung là 没关系 (không sao đâu).',
        relatedVocabIds: ['hsk1-045', 'hsk1-120'],
      },
      {
        id: 'h1-r2',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '请问，你喝茶还是喝水？',
        promptPinyin: 'Qǐngwèn, nǐ hē chá háishi hē shuǐ?',
        options: [
          { label: 'A', zh: '我现在不去超市。', pinyin: 'Wǒ xiànzài bú qù chāoshì.' },
          { label: 'B', zh: '我喝一杯热茶，谢谢。', pinyin: 'Wǒ hē yì bēi rè chá, xièxie.' },
          { label: 'C', zh: '明天下午三点。', pinyin: 'Míngtiān xiàwǔ sān diǎn.' },
          { label: 'D', zh: '他是我哥哥。', pinyin: 'Tā shì wǒ gēge.' },
        ],
        correctIndex: 1,
        explanationVi:
          'Câu hỏi lựa chọn 还是 (hay là) hỏi muốn uống trà hay nước; đáp án B trả lời trực tiếp "Tôi uống một cốc trà nóng, cảm ơn."',
        relatedVocabIds: ['hsk1-166', 'hsk1-241'],
      },
      {
        id: 'h1-r3',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '你女儿今年几岁了？',
        promptPinyin: 'Nǐ nǚ\'ér jīnnián jǐ suì le?',
        options: [
          { label: 'A', zh: '她在看电视呢。', pinyin: 'Tā zài kàn diànshì ne.' },
          { label: 'B', zh: '这本书二十块。', pinyin: 'Zhè běn shū èrshí kuài.' },
          { label: 'C', zh: '她今年六岁了。', pinyin: 'Tā jīnnián liù suì le.' },
          { label: 'D', zh: '她喜欢吃苹果。', pinyin: 'Tā xǐhuan chī píngguǒ.' },
        ],
        correctIndex: 2,
        explanationVi:
          'Câu hỏi 几岁了 (mấy tuổi rồi) hỏi tuổi của con gái, đáp án C trả lời chính xác "Năm nay cháu 6 tuổi rồi."',
        relatedVocabIds: ['hsk1-093', 'hsk1-153'],
      },
      {
        id: 'h1-r4',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '谢谢你给我买咖啡！',
        promptPinyin: 'Xièxie nǐ gěi wǒ mǎi kāfēi!',
        options: [
          { label: 'A', zh: '早上好！', pinyin: 'Zǎoshang hǎo!' },
          { label: 'B', zh: '我想去北京。', pinyin: 'Wǒ xiǎng qù Běijīng.' },
          { label: 'C', zh: '现在五点十分。', pinyin: 'Xiànzài wǔ diǎn shí fēn.' },
          { label: 'D', zh: '不客气，你快喝吧。', pinyin: 'Bú kèqi, nǐ kuài hē ba.' },
        ],
        correctIndex: 3,
        explanationVi:
          'Đáp lại lời cảm ơn (谢谢) là 不客气 (đừng khách sáo), câu D khớp hoàn hảo.',
        relatedVocabIds: ['hsk1-014', 'hsk1-241'],
      },

      // Part 2: Fill in the Blank (3)
      {
        id: 'h1-r5',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '我___学习汉语，汉语很有意思。',
        promptPinyin: 'Wǒ ___ xuéxí Hànyǔ, Hànyǔ hěn yǒuyìsi.',
        options: [
          { label: 'A', zh: '喜欢', pinyin: 'xǐhuan' },
          { label: 'B', zh: '睡觉', pinyin: 'shuìjiào' },
          { label: 'C', zh: '天气', pinyin: 'tiānqì' },
          { label: 'D', zh: '桌子', pinyin: 'zhuōzi' },
        ],
        correctIndex: 0,
        explanationVi:
          'Động từ 喜欢 (thích) đứng trước cụm động từ 学习汉语 tạo nghĩa "Tôi thích học tiếng Hán".',
        relatedVocabIds: ['hsk1-069', 'hsk1-225', 'hsk1-249'],
      },
      {
        id: 'h1-r6',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '请问，洗手间在___？',
        promptPinyin: 'Qǐngwèn, xǐshǒujiān zài ___?',
        options: [
          { label: 'A', zh: '什么', pinyin: 'shénme' },
          { label: 'B', zh: '多少', pinyin: 'duōshao' },
          { label: 'C', zh: '哪里', pinyin: 'nǎlǐ' },
          { label: 'D', zh: '谁', pinyin: 'shéi' },
        ],
        correctIndex: 2,
        explanationVi:
          'Hỏi vị trí với động từ 在 dùng đại từ nghi vấn 哪里 (ở đâu). 什么 = cái gì, 多少 = bao nhiêu, 谁 = ai.',
        relatedVocabIds: ['hsk1-133', 'hsk1-166'],
      },
      {
        id: 'h1-r7',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '今天外面的天气有点儿___，你多穿点儿衣服。',
        promptPinyin: 'Jīntiān wàimiàn de tiānqì yǒudiǎnr ___, nǐ duō chuān diǎnr yīfu.',
        options: [
          { label: 'A', zh: '热', pinyin: 'rè' },
          { label: 'B', zh: '冷', pinyin: 'lěng' },
          { label: 'C', zh: '大', pinyin: 'dà' },
          { label: 'D', zh: '少', pinyin: 'shǎo' },
        ],
        correctIndex: 1,
        explanationVi:
          'Vế sau khuyên "mặc thêm chút quần áo" (多穿点儿衣服) nên thời tiết bên ngoài hơi lạnh (有点儿冷).',
        relatedVocabIds: ['hsk1-265', 'hsk1-094', 'hsk1-208'],
      },

      // Part 3: Reading Passages (3)
      {
        id: 'h1-r8',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '我家有四口人：爸爸、妈妈、姐姐和我。爸爸是医生，妈妈是老师。姐姐今年二十二岁，她在北京工作。我是学生，每天早上七点去学校读书。',
        passagePinyin:
          'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ. Bàba shì yīshēng, māma shì lǎoshī. Jiějie jīnnián èrshí\'èr suì, tā zài Běijīng gōngzuò. Wǒ shì xuésheng, měitiān zǎoshang qī diǎn qù xuéxiào dúshū.',
        promptZh: '说话人的姐姐在哪里工作？',
        promptPinyin: 'Shuōhuàrén de jiějie zài nǎlǐ gōngzuò?',
        options: [
          { label: 'A', zh: '学校', pinyin: 'Xuéxiào' },
          { label: 'B', zh: '医院', pinyin: 'Yīyuàn' },
          { label: 'C', zh: '北京', pinyin: 'Běijīng' },
          { label: 'D', zh: '超市', pinyin: 'Chāoshì' },
        ],
        correctIndex: 2,
        explanationVi:
          'Đoạn văn viết rõ: 姐姐今年二十二岁，她在北京工作 (Chị gái năm nay 22 tuổi, chị làm việc ở Bắc Kinh).',
        relatedVocabIds: ['hsk1-003', 'hsk1-043', 'hsk1-063'],
      },
      {
        id: 'h1-r9',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '星期天上午，小王和朋友一起去水果店。小王买了五个苹果，朋友买了很多香蕉。下午他们回到小王家，一边吃水果，一边看电视，非常高兴。',
        passagePinyin:
          'Xīngqītiān shàngwǔ, Xiǎo Wáng hé péngyou yìqǐ qù shuǐguǒdiàn. Xiǎo Wáng mǎi le wǔ ge píngguǒ, péngyou mǎi le hěn duō xiāngjiāo. Xiàwǔ tāmen huídào Xiǎo Wáng jiā, yìbiān chī shuǐguǒ, yìbiān kàn diànshì, fēicháng gāoxìng.',
        promptZh: '星期天下午他们做什么了？',
        promptPinyin: 'Xīngqītiān xiàwǔ tāmen zuò shénme le?',
        options: [
          { label: 'A', zh: '在家吃水果、看电视', pinyin: 'Zài jiā chī shuǐguǒ, kàn diànshì' },
          { label: 'B', zh: '去学校上课', pinyin: 'Qù xuéxiào shàngkè' },
          { label: 'C', zh: '去医院看医生', pinyin: 'Qù yīyuàn kàn yīshēng' },
          { label: 'D', zh: '在商店买衣服', pinyin: 'Zài shāngdiàn mǎi yīfu' },
        ],
        correctIndex: 0,
        explanationVi:
          'Buổi chiều (下午) họ về nhà Tiểu Vương (回到小王家) vừa ăn hoa quả vừa xem tivi (吃水果、看电视).',
        relatedVocabIds: ['hsk1-245', 'hsk1-037', 'hsk1-053'],
      },
      {
        id: 'h1-r10',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '今天白天很热，但是晚上凉快多了。下班以后，我不想坐公交车，走路回家只用了十五分钟。回到家后，我先喝了一杯水，然后开始做晚饭。',
        passagePinyin:
          'Jīntiān báitiān hěn rè, dànshì wǎnshang liángkuai duō le. Xiàbān yǐhòu, wǒ bù xiǎng zuò gōngjiāochē, zǒulù huíjiā zhǐ yòng le shíwǔ fēnzhōng. Huídào jiā hòu, wǒ xiān hē le yì bēi shuǐ, ránhòu kāishǐ zuò wǎnfàn.',
        promptZh: '他今天是怎么回家的？',
        promptPinyin: 'Tā jīntiān shì zěnme huíjiā de?',
        options: [
          { label: 'A', zh: '坐公交车', pinyin: 'Zuò gōngjiāochē' },
          { label: 'B', zh: '坐出租车', pinyin: 'Zuò chūzūchē' },
          { label: 'C', zh: '开车', pinyin: 'Kāichē' },
          { label: 'D', zh: '走路', pinyin: 'Zǒulù' },
        ],
        correctIndex: 3,
        explanationVi:
          'Đoạn văn nói người viết không muốn đi xe buýt (不想坐公交车), đi bộ về nhà (走路回家) chỉ mất 15 phút.',
        relatedVocabIds: ['hsk1-005', 'hsk1-056', 'hsk1-094'],
      },

      // ==================== HSK 1: WRITING (5) ====================
      // Part 1: Reorder (3)
      {
        id: 'h1-w1',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Thời gian + Địa điểm + Hành động)',
        tokens: ['去学校', '明天', '读书', '我'],
        correctSentence: '我明天去学校读书。',
        acceptedVariants: ['明天我去学校读书。'],
        pinyin: 'Wǒ míngtiān qù xuéxiào dúshū.',
        explanationVi:
          'Trạng ngữ chỉ thời gian 明天 đặt sau chủ ngữ 我 (hoặc đầu câu), tiếp theo là 去 + địa điểm (学校) + mục đích (读书): "Ngày mai tôi đi trường đọc sách/học bài."',
        relatedVocabIds: ['hsk1-043', 'hsk1-129', 'hsk1-250'],
      },
      {
        id: 'h1-w2',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Trạng ngữ nơi chốn với 在)',
        tokens: ['买水果', '妈妈', '在超市'],
        correctSentence: '妈妈在超市买水果。',
        pinyin: 'Māma zài chāoshì mǎi shuǐguǒ.',
        explanationVi:
          'Trong tiếng Trung, cụm 在 + địa điểm (在超市) luôn đứng TRƯỚC động từ (买水果): "Mẹ mua hoa quả ở siêu thị."',
        relatedVocabIds: ['hsk1-019', 'hsk1-114', 'hsk1-193'],
      },
      {
        id: 'h1-w3',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu vị ngữ tính từ)',
        tokens: ['很好看', '衣服', '这件'],
        correctSentence: '这件衣服很好看。',
        pinyin: 'Zhè jiàn yīfu hěn hǎokàn.',
        explanationVi:
          'Cấu trúc: Đại từ chỉ thị + Lượng từ + Danh từ (这件衣服) + 很 + Tính từ (很好看) = "Chiếc áo này rất đẹp."',
        relatedVocabIds: ['hsk1-073', 'hsk1-255'],
      },

      // Part 2: Writing Cloze (2)
      {
        id: 'h1-w4',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '她是我的好',
        sentenceAfter: '，我们常一起学习。',
        targetPinyin: 'péngyou',
        hintVi: 'bạn bè',
        correctHanzi: '朋友',
        quickChoices: ['朋友', '同学', '老师', '女儿'],
        explanationVi:
          '朋友 (péngyou) nghĩa là "bạn bè". 好朋友 = bạn thân.',
        relatedVocabIds: ['hsk1-156', 'hsk1-222', 'hsk1-249'],
      },
      {
        id: 'h1-w5',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '我想去商店买一点儿',
        sentenceAfter: '和牛奶。',
        targetPinyin: 'shuǐguǒ',
        hintVi: 'hoa quả, trái cây',
        correctHanzi: '水果',
        quickChoices: ['水杯', '水果', '果汁', '米饭'],
        explanationVi:
          '水果 (shuǐguǒ) là "hoa quả/trái cây". Phân biệt với 水杯 (cốc nước) và 果汁 (nước ép).',
        relatedVocabIds: ['hsk1-193', 'hsk1-261', 'hsk1-151'],
      },
    ],
  },

  // ============================================================================
  // HSK 2 MOCK EXAM (30 questions: 12 Listening [6 TF + 6 MCQ], 12 Reading [4 match + 4 fill + 4 passage], 6 Writing [4 reorder + 2 cloze])
  // ============================================================================
  {
    id: 'hsk2-mock-1',
    level: '2',
    number: 1,
    titleVi: 'Đề chuẩn HSK 2 · Giao tiếp hằng ngày',
    subtitleVi: 'Sở thích, hỏi đường, sức khỏe & kế hoạch cuối tuần',
    difficultyVi: 'Sơ cấp 2 (A2-)',
    timeLimitMinutes: 30,
    passingScore: 180,
    questions: [
      // ==================== HSK 2: LISTENING (12) ====================
      // Part 1: Listening True/False (6)
      {
        id: 'h2-l1',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '我从小就喜欢踢足球，现在每个星期六还和朋友们一起去踢球。',
        audioPinyin: 'Wǒ cóngxiǎo jiù xǐhuan tī zúqiú, xiànzài měi ge xīngqīliù hái hé péngyoumen yìqǐ qù tīqiú.',
        statementZh: '他现在不喜欢踢足球了。',
        statementPinyin: 'Tā xiànzài bù xǐhuan tī zúqiú le.',
        correct: false,
        explanationVi:
          'Bài nghe nói anh ấy từ nhỏ (从小) đã thích đá bóng và hiện tại mỗi thứ Bảy vẫn đi đá cùng bạn bè, trái ngược với nhận định "không thích nữa".',
        relatedVocabIds: ['hsk2-025', 'hsk2-173', 'hsk2-197'],
      },
      {
        id: 'h2-l2',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '我家离公司不太远，每天骑自行车只要十五分钟就到了。',
        audioPinyin: 'Wǒ jiā lí gōngsī bú tài yuǎn, měitiān qí zìxíngchē zhǐyào shíwǔ fēnzhōng jiù dào le.',
        statementZh: '他家离公司比较近。',
        statementPinyin: 'Tā jiā lí gōngsī bǐjiào jìn.',
        correct: true,
        explanationVi:
          'Nhà cách công ty không quá xa (离公司不太远), đạp xe chỉ mất 15 phút, đồng nghĩa với "tương đối gần" (比较近).',
        relatedVocabIds: ['hsk2-009', 'hsk2-071'],
      },
      {
        id: 'h2-l3',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '不好意思，路上车太多了，我可能要晚十分钟才能到咖啡馆。',
        audioPinyin: 'Bùhǎoyìsi, lùshang chē tài duō le, wǒ kěnéng yào wǎn shí fēnzhōng cáinéng dào kāfēiguǎn.',
        statementZh: '因为路上堵车，他会迟到一会儿。',
        statementPinyin: 'Yīnwèi lùshang dǔchē, tā huì chídào yíhuìr.',
        correct: true,
        explanationVi:
          'Người nói xin lỗi (不好意思) vì trên đường quá đông xe (路上车太多) nên có thể đến quán cà phê muộn 10 phút, khớp với nhận định.',
        relatedVocabIds: ['hsk2-013', 'hsk2-171', 'hsk2-077'],
      },
      {
        id: 'h2-l4',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '下个月我要去北京旅游，听说那里有很多好玩儿的地方，我已经买好机票了。',
        audioPinyin: 'Xià ge yuè wǒ yào qù Běijīng lǚyóu, tīngshuō nàlǐ yǒu hěn duō hǎowánr de dìfang, wǒ yǐjīng mǎihǎo jīpiào le.',
        statementZh: '他还没有买去北京的机票。',
        statementPinyin: 'Tā hái méiyǒu mǎi qù Běijīng de jīpiào.',
        correct: false,
        explanationVi:
          'Bài nghe nói rõ "tôi đã mua xong vé máy bay rồi" (我已经买好机票了), trái ngược với nhận định "vẫn chưa mua".',
        relatedVocabIds: ['hsk2-064', 'hsk2-094', 'hsk2-172'],
      },
      {
        id: 'h2-l5',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '今天奶奶觉得头有点儿疼，爸爸已经去旁边那家药店给她买药了。',
        audioPinyin: 'Jīntiān nǎinai juéde tóu yǒudiǎnr téng, bàba yǐjīng qù pángbiān nà jiā yàodiàn gěi tā mǎi yào le.',
        statementZh: '爸爸去药店给奶奶买药了。',
        statementPinyin: 'Bàba qù yàodiàn gěi nǎinai mǎi yào le.',
        correct: true,
        explanationVi:
          'Bà nội hôm nay thấy hơi đau đầu (头有点儿疼), bố đã sang hiệu thuốc bên cạnh (旁边的药店) mua thuốc cho bà, đúng với câu nhận định.',
        relatedVocabIds: ['hsk2-109', 'hsk2-113', 'hsk2-169'],
      },
      {
        id: 'h2-l6',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '这件白色的衣服比那件黑色的贵一百块，不过我觉得白色的更好看。',
        audioPinyin: 'Zhè jiàn báisè de yīfu bǐ nà jiàn hēisè de guì yìbǎi kuài, búguò wǒ juéde báisè de gèng hǎokàn.',
        statementZh: '黑色的衣服比白色的贵。',
        statementPinyin: 'Hēisè de yīfu bǐ báisè de guì.',
        correct: false,
        explanationVi:
          'Bài nghe nói áo màu trắng đắt hơn áo màu đen 100 tệ (白色的比黑色的贵一百块), nhận định đã đảo ngược chủ thể so sánh.',
        relatedVocabIds: ['hsk2-003', 'hsk2-053'],
      },

      // Part 2: Listening MCQ (6)
      {
        id: 'h2-l7',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '你最喜欢的运动是什么？', pinyin: 'Nǐ zuì xǐhuan de yùndòng shì shénme?' },
          { speaker: '男', zh: '我以前常跑步，现在我最喜欢游泳，对身体特别好。', pinyin: 'Wǒ yǐqián cháng pǎobù, xiànzài wǒ zuì xǐhuan yóuyǒng, duì shēntǐ tèbié hǎo.' },
        ],
        questionZh: '男的现在最喜欢什么运动？',
        questionPinyin: 'Nán de xiànzài zuì xǐhuan shénme yùndòng?',
        options: [
          { label: 'A', zh: '跑步', pinyin: 'Pǎobù' },
          { label: 'B', zh: '游泳', pinyin: 'Yóuyǒng' },
          { label: 'C', zh: '踢足球', pinyin: 'Tī zúqiú' },
          { label: 'D', zh: '打篮球', pinyin: 'Dǎ lánqiú' },
        ],
        correctIndex: 1,
        explanationVi:
          'Trước đây người nam hay chạy bộ (跑步), nhưng HIỆN TẠI (现在) anh ấy thích nhất là bơi lội (游泳).',
        relatedVocabIds: ['hsk2-115', 'hsk2-129', 'hsk2-178'],
      },
      {
        id: 'h2-l8',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '请问，您能帮我介绍一下这本书吗？', pinyin: 'Qǐngwèn, nín néng bāng wǒ jièshào yíxià zhè běn shū ma?' },
          { speaker: '女', zh: '当然可以，这是写中国历史的，内容很清楚，不难懂。', pinyin: 'Dāngrán kěyǐ, zhè shì xiě Zhōngguó lìshǐ de, nèiróng hěn qīngchu, bù nán dǒng.' },
        ],
        questionZh: '这本书怎么样？',
        questionPinyin: 'Zhè běn shū zěnmeyàng?',
        options: [
          { label: 'A', zh: '很难懂', pinyin: 'Hěn nán dǒng' },
          { label: 'B', zh: '写得太慢', pinyin: 'Xiě de tài màn' },
          { label: 'C', zh: '内容清楚，不难懂', pinyin: 'Nèiróng qīngchu, bù nán dǒng' },
          { label: 'D', zh: '很贵，不便宜', pinyin: 'Hěn guì, bù piányi' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nữ giới thiệu sách viết về lịch sử Trung Quốc, nội dung rõ ràng và không khó hiểu (内容很清楚，不难懂).',
        relatedVocabIds: ['hsk2-069', 'hsk2-005'],
      },
      {
        id: 'h2-l9',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '明天就要汉语考试了，你准备好了吗？', pinyin: 'Míngtiān jiù yào Hànyǔ kǎoshì le, nǐ zhǔnbèi hǎo le ma?' },
          { speaker: '男', zh: '生词我都记住了，就是写汉字还有一点儿慢。', pinyin: 'Shēngcí wǒ dōu jìzhù le, jiùshì xiě Hànzì hái yǒu yìdiǎnr màn.' },
        ],
        questionZh: '男的对明天的考试有什么担心？',
        questionPinyin: 'Nán de duì míngtiān de kǎoshì yǒu shénme dānxīn?',
        options: [
          { label: 'A', zh: '生词没记住', pinyin: 'Shēngcí méi jìzhù' },
          { label: 'B', zh: '不知道考试时间', pinyin: 'Bù zhīdào kǎoshì shíjiān' },
          { label: 'C', zh: '听力听不懂', pinyin: 'Tīnglì tīng bu dǒng' },
          { label: 'D', zh: '写汉字有点儿慢', pinyin: 'Xiě Hànzì yǒudiǎnr màn' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người nam đã thuộc hết từ mới (生词我都记住了), chỉ lo viết chữ Hán còn hơi chậm (写汉字还有一点儿慢).',
        relatedVocabIds: ['hsk2-081', 'hsk2-193'],
      },
      {
        id: 'h2-l10',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '花店门口怎么这么多人？', pinyin: 'Huādiàn ménkǒu zěnme zhème duō rén?' },
          { speaker: '女', zh: '今天是母亲节，大家都在买花送给妈妈呢！', pinyin: 'Jīntiān shì Mǔqīnjié, dàjiā dōu zài mǎi huā sònggěi māma ne!' },
        ],
        questionZh: '大家为什么去花店？',
        questionPinyin: 'Dàjiā wèishénme qù huādiàn?',
        options: [
          { label: 'A', zh: '买花送给妈妈', pinyin: 'Mǎi huā sònggěi māma' },
          { label: 'B', zh: '在花店里喝咖啡', pinyin: 'Zài huādiàn lǐ hē kāfēi' },
          { label: 'C', zh: '看那里的花便宜', pinyin: 'Kàn nàlǐ de huā piányi' },
          { label: 'D', zh: '过年买新衣服', pinyin: 'Guònián mǎi xīn yīfu' },
        ],
        correctIndex: 0,
        explanationVi:
          'Hôm nay là Ngày của Mẹ (母亲节), mọi người đều đang mua hoa tặng mẹ (买花送给妈妈).',
        relatedVocabIds: ['hsk2-154', 'hsk2-101', 'hsk2-188'],
      },
      {
        id: 'h2-l11',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '大卫，你妻子什么时候从上海回来？', pinyin: 'Dàwèi, nǐ qīzi shénme shíhou cóng Shànghǎi huílai?' },
          { speaker: '男', zh: '她后天晚上坐火车回来，我去火车站接她。', pinyin: 'Tā hòutiān wǎnshang zuò huǒchē huílai, wǒ qù huǒchēzhàn jiē tā.' },
        ],
        questionZh: '大卫的妻子怎么回来？',
        questionPinyin: 'Dàwèi de qīzi zěnme huílai?',
        options: [
          { label: 'A', zh: '坐飞机', pinyin: 'Zuò fēijī' },
          { label: 'B', zh: '坐火车', pinyin: 'Zuò huǒchē' },
          { label: 'C', zh: '坐公共汽车', pinyin: 'Zuò gōnggòng qìchē' },
          { label: 'D', zh: '自己开车', pinyin: 'Zìjǐ kāichē' },
        ],
        correctIndex: 1,
        explanationVi:
          'Đại Vệ nói tối ngày kia vợ anh ấy sẽ đi tàu hỏa về (坐火车回来) và anh sẽ ra ga đón.',
        relatedVocabIds: ['hsk2-015', 'hsk2-061', 'hsk2-117'],
      },
      {
        id: 'h2-l12',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '房间里有点儿热，你能把窗户打开吗？', pinyin: 'Fángjiān lǐ yǒudiǎnr rè, nǐ néng bǎ chuānghu dǎkāi ma?' },
          { speaker: '女', zh: '好的，我马上打开，再给你拿一杯冰水吧。', pinyin: 'Hǎo de, wǒ mǎshàng dǎkāi, zài gěi nǐ ná yì bēi bīngshuǐ ba.' },
        ],
        questionZh: '男的让女的做什么？',
        questionPinyin: 'Nán de ràng nǚ de zuò shénme?',
        options: [
          { label: 'A', zh: '关上门', pinyin: 'Guānshàng mén' },
          { label: 'B', zh: '买一杯热咖啡', pinyin: 'Mǎi yì bēi rè kāfēi' },
          { label: 'C', zh: '打开窗户', pinyin: 'Dǎkāi chuānghu' },
          { label: 'D', zh: '出去散步', pinyin: 'Chūqù sànbù' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nam thấy trong phòng hơi nóng nên nhờ người nữ mở cửa sổ (把窗户打开).',
        relatedVocabIds: ['hsk2-029', 'hsk2-027'],
      },

      // ==================== HSK 2: READING (12) ====================
      // Part 1: Match Reply (4)
      {
        id: 'h2-r1',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '请问，从这儿到地铁站怎么走？',
        promptPinyin: 'Qǐngwèn, cóng zhèr dào dìtiězhàn zěnme zǒu?',
        options: [
          { label: 'A', zh: '往前走五分钟，在银行旁边。', pinyin: 'Wǎng qián zǒu wǔ fēnzhōng, zài yínháng pángbiān.' },
          { label: 'B', zh: '我每天都坐地铁上班。', pinyin: 'Wǒ měitiān dōu zuò dìtiě shàngbān.' },
          { label: 'C', zh: '这张地铁票只要三块钱。', pinyin: 'Zhè zhāng dìtiěpiào zhǐyào sān kuài qián.' },
          { label: 'D', zh: '地铁站晚上十一点关门。', pinyin: 'Dìtiězhàn wǎnshang shíyī diǎn guānmén.' },
        ],
        correctIndex: 0,
        explanationVi:
          'Câu hỏi chỉ đường đến ga tàu điện ngầm (怎么走); đáp án A chỉ hướng và vị trí trực tiếp: "Đi thẳng 5 phút, ở bên cạnh ngân hàng."',
        relatedVocabIds: ['hsk2-035', 'hsk2-113'],
      },
      {
        id: 'h2-r2',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '祝你生日快乐，这是送给你的礼物！',
        promptPinyin: 'Zhù nǐ shēngrì kuàilè, zhè shì sònggěi nǐ de lǐwù!',
        options: [
          { label: 'A', zh: '你的生日是几月几号？', pinyin: 'Nǐ de shēngrì shì jǐ yuè jǐ hào?' },
          { label: 'B', zh: '谢谢你！你真客气，快请进吧。', pinyin: 'Xièxie nǐ! Nǐ zhēn kèqi, kuài qǐng jìn ba.' },
          { label: 'C', zh: '我昨天忘了买蛋糕。', pinyin: 'Wǒ zuótiān wàng le mǎi dàngāo.' },
          { label: 'D', zh: '过年的时候我们都回家。', pinyin: 'Guònián de shíhou wǒmen dōu huíjiā.' },
        ],
        correctIndex: 1,
        explanationVi:
          'Nhận lời chúc mừng sinh nhật (生日快乐) và quà tặng (礼物), câu đáp B cảm ơn và mời vào nhà là tự nhiên nhất.',
        relatedVocabIds: ['hsk2-085', 'hsk2-130'],
      },
      {
        id: 'h2-r3',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '老师刚才说的话，你听懂了吗？',
        promptPinyin: 'Lǎoshī gāngcái shuō de huà, nǐ tīngdǒng le ma?',
        options: [
          { label: 'A', zh: '老师明天不上这门课。', pinyin: 'Lǎoshī míngtiān bú shàng zhè mén kè.' },
          { label: 'B', zh: '我把书放在桌子上了。', pinyin: 'Wǒ bǎ shū fàng zài zhuōzi shàng le.' },
          { label: 'C', zh: '差不多都懂了，只有一个词不太明白。', pinyin: 'Chàbuduō dōu dǒng le, zhǐ yǒu yí ge cí bú tài míngbai.' },
          { label: 'D', zh: '我们班有二十位同学。', pinyin: 'Wǒmen bān yǒu èrshí wèi tóngxué.' },
        ],
        correctIndex: 2,
        explanationVi:
          'Câu hỏi xác nhận có nghe hiểu (听懂了吗) lời thầy vừa nói hay không; đáp án C trả lời trực tiếp mức độ hiểu.',
        relatedVocabIds: ['hsk2-022', 'hsk2-037'],
      },
      {
        id: 'h2-r4',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '你出国以后，记得常常给我发微信啊！',
        promptPinyin: 'Nǐ chūguó yǐhòu, jìde chángcháng gěi wǒ fā Wēixìn a!',
        options: [
          { label: 'A', zh: '我下星期二早上的飞机。', pinyin: 'Wǒ xià xīngqī\'èr zǎoshang de fēijī.' },
          { label: 'B', zh: '那个国家的风景非常美。', pinyin: 'Nàge guójiā de fēngjǐng fēicháng měi.' },
          { label: 'C', zh: '我的手机已经没电了。', pinyin: 'Wǒ de shǒujī yǐjīng méi diàn le.' },
          { label: 'D', zh: '放心吧，到了那边我马上联系你。', pinyin: 'Fàngxīn ba, dào le nàbiān wǒ mǎshàng liánxì nǐ.' },
        ],
        correctIndex: 3,
        explanationVi:
          'Trước lời dặn nhớ thường xuyên nhắn WeChat sau khi ra nước ngoài (出国以后记得发微信), câu D hứa sẽ liên lạc ngay khi đến nơi.',
        relatedVocabIds: ['hsk2-017', 'hsk2-065'],
      },

      // Part 2: Fill in the Blank (4)
      {
        id: 'h2-r5',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '请在这张表上写下您的___和手机号码。',
        promptPinyin: 'Qǐng zài zhè zhāng biǎo shàng xiěxià nín de ___ hé shǒujī hàomǎ.',
        options: [
          { label: 'A', zh: '姓名', pinyin: 'xìngmíng' },
          { label: 'B', zh: '爱好', pinyin: 'àihào' },
          { label: 'C', zh: '颜色', pinyin: 'yánsè' },
          { label: 'D', zh: '天气', pinyin: 'tiānqì' },
        ],
        correctIndex: 0,
        explanationVi:
          'Khi điền biểu mẫu cùng số điện thoại (手机号码), danh từ trang trọng chỉ họ tên là 姓名 (xìngmíng).',
        relatedVocabIds: ['hsk2-165', 'hsk2-104'],
      },
      {
        id: 'h2-r6',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '哥哥今年二十岁，他___弟弟高十厘米。',
        promptPinyin: 'Gēge jīnnián èrshí suì, tā ___ dìdi gāo shí límǐ.',
        options: [
          { label: 'A', zh: '跟', pinyin: 'gēn' },
          { label: 'B', zh: '比', pinyin: 'bǐ' },
          { label: 'C', zh: '离', pinyin: 'lí' },
          { label: 'D', zh: '向', pinyin: 'xiàng' },
        ],
        correctIndex: 1,
        explanationVi:
          'Cấu trúc so sánh hơn có số lượng chênh lệch cụ thể: A + 比 + B + Tính từ + Số lượng (他比弟弟高十厘米 = anh cao hơn em 10 cm).',
        relatedVocabIds: ['hsk2-009', 'hsk2-041'],
      },
      {
        id: 'h2-r7',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '请你走___一点儿，我脚有点儿疼，跟不上你。',
        promptPinyin: 'Qǐng nǐ zǒu ___ yìdiǎnr, wǒ jiǎo yǒudiǎnr téng, gēn bu shàng nǐ.',
        options: [
          { label: 'A', zh: '快', pinyin: 'kuài' },
          { label: 'B', zh: '高', pinyin: 'gāo' },
          { label: 'C', zh: '慢', pinyin: 'màn' },
          { label: 'D', zh: '远', pinyin: 'yuǎn' },
        ],
        correctIndex: 2,
        explanationVi:
          'Chân hơi đau không theo kịp (跟不上) nên đề nghị đối phương đi chậm lại một chút (走慢一点儿).',
        relatedVocabIds: ['hsk2-036', 'hsk2-045'],
      },
      {
        id: 'h2-r8',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这位新来的同学非常热情，大家都很愿意___他一起玩儿。',
        promptPinyin: 'Zhè wèi xīnlái de tóngxué fēicháng rèqíng, dàjiā dōu hěn yuànyì ___ tā yìqǐ wánr.',
        options: [
          { label: 'A', zh: '从', pinyin: 'cóng' },
          { label: 'B', zh: '在', pinyin: 'zài' },
          { label: 'C', zh: '到', pinyin: 'dào' },
          { label: 'D', zh: '跟', pinyin: 'gēn' },
        ],
        correctIndex: 3,
        explanationVi:
          'Cấu trúc 跟 + ai đó + 一起 + Động từ (cùng ai đó làm gì): 跟他一起玩儿 (chơi cùng bạn ấy).',
        relatedVocabIds: ['hsk2-173', 'hsk2-045'],
      },

      // Part 3: Reading Passages (4)
      {
        id: 'h2-r9',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '小李的爱好很多，他喜欢看书、听音乐，也喜欢做中国菜。每个周末，如果天气好，他就去公园里跑步；如果下雨，他就在家里听着音乐做饭，过得非常快乐。',
        passagePinyin:
          'Xiǎo Lǐ de àihào hěn duō, tā xǐhuan kànshū, tīng yīnyuè, yě xǐhuan zuò Zhōngguócài. Měi ge zhōumò, rúguǒ tiānqì hǎo, tā jiù qù gōngyuán lǐ pǎobù; rúguǒ xiàyǔ, tā jiù zài jiālǐ tīngzhe yīnyuè zuòfàn, guò de fēicháng kuàilè.',
        promptZh: '周末下雨的时候，小李会做什么？',
        promptPinyin: 'Zhōumò xiàyǔ de shíhou, Xiǎo Lǐ huì zuò shénme?',
        options: [
          { label: 'A', zh: '去公园跑步', pinyin: 'Qù gōngyuán pǎobù' },
          { label: 'B', zh: '在家听音乐、做饭', pinyin: 'Zài jiā tīng yīnyuè, zuòfàn' },
          { label: 'C', zh: '去咖啡馆看书', pinyin: 'Qù kāfēiguǎn kànshū' },
          { label: 'D', zh: '和朋友去踢足球', pinyin: 'Hé péngyou qù tī zúqiú' },
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn văn viết rõ: 如果下雨，他就在家里听着音乐做饭 (Nếu trời mưa, anh ấy ở nhà vừa nghe nhạc vừa nấu ăn).',
        relatedVocabIds: ['hsk2-002', 'hsk2-085', 'hsk2-115'],
      },
      {
        id: 'h2-r10',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '快要过年了，商店里比平时热闹多了。昨天妈妈带我去买新衣服，我们逛了两个小时，买了一件红色的毛衣和一双黑色的鞋。虽然很累，但是我们都很开心。',
        passagePinyin:
          'Kuàiyào guònián le, shāngdiàn lǐ bǐ píngshí rènao duō le. Zuótiān māma dài wǒ qù mǎi xīn yīfu, wǒmen guàng le liǎng ge xiǎoshí, mǎi le yí jiàn hóngsè de máoyī hé yì shuāng hēisè de xié. Suīrán hěn lèi, dànshì wǒmen dōu hěn kāixīn.',
        promptZh: '昨天他们一共逛了多长时间？',
        promptPinyin: 'Zuótiān tāmen yígòng guàng le duō cháng shíjiān?',
        options: [
          { label: 'A', zh: '半个小时', pinyin: 'Bàn ge xiǎoshí' },
          { label: 'B', zh: '一个小时', pinyin: 'Yí ge xiǎoshí' },
          { label: 'C', zh: '两个小时', pinyin: 'Liǎng ge xiǎoshí' },
          { label: 'D', zh: '三个小时', pinyin: 'Sān ge xiǎoshí' },
        ],
        correctIndex: 2,
        explanationVi:
          'Trong đoạn văn nêu trực tiếp: 我们逛了两个小时 (chúng tôi đã đi dạo/mua sắm 2 tiếng đồng hồ).',
        relatedVocabIds: ['hsk2-031', 'hsk2-049', 'hsk2-053'],
      },
      {
        id: 'h2-r11',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '王先生以前很少运动，工作又忙，经常觉得身体不舒服。从今年春天开始，他每天下班以后都走半个小时的路，晚上也早早地上床睡觉。现在他不仅瘦了一点儿，而且每天都很有精神。',
        passagePinyin:
          'Wáng xiānsheng yǐqián hěn shǎo yùndòng, gōngzuò yòu máng, jīngcháng juéde shēntǐ bù shūfu. Cóng jīnnián chūntiān kāishǐ, tā měitiān xiàbān yǐhòu dōu zǒu bàn ge xiǎoshí de lù, wǎnshang yě zǎozǎo de shàngchuáng shuìjiào. Xiànzài tā bùjǐn shòu le yìdiǎnr, érqiě měitiān dōu hěn yǒu jīngshen.',
        promptZh: '王先生现在怎么样了？',
        promptPinyin: 'Wáng xiānsheng xiànzài zěnmeyàng le?',
        options: [
          { label: 'A', zh: '瘦了一点儿，更有精神了', pinyin: 'Shòu le yìdiǎnr, gèng yǒu jīngshen le' },
          { label: 'B', zh: '经常觉得身体不舒服', pinyin: 'Jīngcháng juéde shēntǐ bù shūfu' },
          { label: 'C', zh: '工作比以前更忙了', pinyin: 'Gōngzuò bǐ yǐqián gèng máng le' },
          { label: 'D', zh: '晚上常常睡不着觉', pinyin: 'Wǎnshang chángcháng shuì bu zháo jiào' },
        ],
        correctIndex: 0,
        explanationVi:
          'Câu cuối cho biết nhờ đi bộ và ngủ sớm, hiện tại ông Vương không những gầy đi một chút (瘦了一点儿) mà mỗi ngày đều rất phấn chấn (很有精神).',
        relatedVocabIds: ['hsk2-074', 'hsk2-078', 'hsk2-129'],
      },
      {
        id: 'h2-r12',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '新来的留学生安娜来自法国，她来中国已经半年了。刚来的时候，她一句话也听不懂，买东西的时候经常不好意思开口。后来中国同学热情地帮助她练习口语，现在她已经能用汉语和大家聊天儿了。',
        passagePinyin:
          'Xīnlái de liúxuéshēng Ānnà láizì Fǎguó, tā lái Zhōngguó yǐjīng bànnián le. Gāng lái de shíhou, tā yí jù huà yě tīng bu dǒng, mǎi dōngxi de shíhou jīngcháng bùhǎoyìsi kāikǒu. Hòulái Zhōngguó tóngxué rèqíng de bāngzhù tā liànxí kǒuyǔ, xiànzài tā yǐjīng néng yòng Hànyǔ hé dàjiā liáotiānr le.',
        promptZh: '关于安娜，下面哪句话是对的？',
        promptPinyin: 'Guānyú Ānnà, xiàmiàn nǎ jù huà shì duì de?',
        options: [
          { label: 'A', zh: '她来中国已经两年了', pinyin: 'Tā lái Zhōngguó yǐjīng liǎng nián le' },
          { label: 'B', zh: '她刚来时汉语就说得很好', pinyin: 'Tā gāng lái shí Hànyǔ jiù shuō de hěn hǎo' },
          { label: 'C', zh: '她不太喜欢和中国同学说话', pinyin: 'Tā bú tài xǐhuan hé Zhōngguó tóngxué shuōhuà' },
          { label: 'D', zh: '现在她能用汉语和大家聊天儿了', pinyin: 'Xiànzài tā néng yòng Hànyǔ hé dàjiā liáotiānr le' },
        ],
        correctIndex: 3,
        explanationVi:
          'Anna mới sang Trung Quốc được nửa năm (半年), ban đầu nghe không hiểu câu nào, nhờ bạn Trung Quốc giúp luyện nói nên hiện giờ đã có thể trò chuyện bằng tiếng Hán (đáp án D).',
        relatedVocabIds: ['hsk2-013', 'hsk2-074', 'hsk2-159'],
      },

      // ==================== HSK 2: WRITING (6) ====================
      // Part 1: Reorder (4)
      {
        id: 'h2-w1',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu so sánh chữ 比)',
        tokens: ['比', '冷得多', '今天的天气', '昨天'],
        correctSentence: '今天的天气比昨天冷得多。',
        pinyin: 'Jīntiān de tiānqì bǐ zuótiān lěng de duō.',
        explanationVi:
          'Cấu trúc so sánh hơn mức độ lớn: A (今天的天气) + 比 + B (昨天) + Tính từ + 得多 (冷得多) = "Thời tiết hôm nay lạnh hơn hôm qua nhiều."',
        relatedVocabIds: ['hsk2-009', 'hsk2-032'],
      },
      {
        id: 'h2-w2',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Khoảng cách với 离)',
        tokens: ['很近', '我家', '学校', '离'],
        correctSentence: '我家离学校很近。',
        acceptedVariants: ['学校离我家很近。'],
        pinyin: 'Wǒ jiā lí xuéxiào hěn jìn.',
        explanationVi:
          'Cấu trúc biểu thị khoảng cách: A (我家) + 离 + B (学校) + 很近/很远 = "Nhà tôi cách trường rất gần."',
        relatedVocabIds: ['hsk2-071', 'hsk2-089'],
      },
      {
        id: 'h2-w3',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Mối quan hệ nhân quả 因为...所以...)',
        tokens: ['下雨了', '因为', '在家看书', '所以我'],
        correctSentence: '因为下雨了，所以我在家看书。',
        pinyin: 'Yīnwèi xiàyǔ le, suǒyǐ wǒ zài jiā kànshū.',
        explanationVi:
          'Cấu trúc nhân quả: 因为 + Nguyên nhân (下雨了), 所以 + Kết quả (我在家看书) = "Vì trời mưa rồi nên tôi ở nhà đọc sách."',
        relatedVocabIds: ['hsk2-139', 'hsk2-176'],
      },
      {
        id: 'h2-w4',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Trạng ngữ cách thức với 地)',
        tokens: ['认真地', '准备考试', '同学们', '正在'],
        correctSentence: '同学们正在认真地准备考试。',
        pinyin: 'Tóngxuémen zhèngzài rènzhēn de zhǔnbèi kǎoshì.',
        explanationVi:
          'Trật tự câu: Chủ ngữ (同学们) + Phó từ tiếp diễn (正在) + Trạng ngữ cách thức (认真地) + Vị ngữ (准备考试) = "Các bạn học sinh đang chăm chú chuẩn bị thi."',
        relatedVocabIds: ['hsk2-081', 'hsk2-193'],
      },

      // Part 2: Writing Cloze (2)
      {
        id: 'h2-w5',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '下星期一有汉语',
        sentenceAfter: '，我们每天晚上都在复习。',
        targetPinyin: 'kǎoshì',
        hintVi: 'kỳ thi, bài kiểm tra',
        correctHanzi: '考试',
        quickChoices: ['考试', '教室', '开始', '故事'],
        explanationVi:
          '考试 (kǎoshì) là "kỳ thi/kiểm tra". Phân biệt với 教室 (phòng học), 开始 (bắt đầu) và 故事 (câu chuyện).',
        relatedVocabIds: ['hsk2-081', 'hsk2-080'],
      },
      {
        id: 'h2-w6',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '我已经',
        sentenceAfter: '好了出国要用的东西。',
        targetPinyin: 'zhǔnbèi',
        hintVi: 'chuẩn bị',
        correctHanzi: '准备',
        quickChoices: ['介绍', '准备', '记得', '帮助'],
        explanationVi:
          '准备 (zhǔnbèi) nghĩa là "chuẩn bị", kết hợp bổ ngữ kết quả 好 tạo thành 准备好 (chuẩn bị xong).',
        relatedVocabIds: ['hsk2-193', 'hsk2-017', 'hsk2-172'],
      },
    ],
  },

  // ============================================================================
  // HSK 4 MOCK EXAM (35 questions: 15 Listening [6 TF + 9 MCQ], 12 Reading [4 match + 4 fill + 4 passage], 8 Writing [5 reorder + 3 cloze])
  // ============================================================================
  {
    id: 'hsk4-mock-1',
    level: '4',
    number: 1,
    titleVi: 'Đề chuẩn HSK 4 · Học thuật & Công sở',
    subtitleVi: 'Kỹ năng làm việc, môi trường, thói quen & quan điểm cá nhân',
    difficultyVi: 'Trung cấp 1 (B1–B2)',
    timeLimitMinutes: 40,
    passingScore: 180,
    questions: [
      // ==================== HSK 4: LISTENING (15) ====================
      // Part 1: Listening True/False (6)
      {
        id: 'h4-l1',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '刚搬到这座城市的时候，我对气候和饮食都不太习惯，但过了半年就完全适应了。',
        audioPinyin: 'Gāng bāndào zhè zuò chéngshì de shíhou, wǒ duì qìhòu hé yǐnshí dōu bú tài xíguàn, dàn guò le bànnián jiù wánquán shìyìng le.',
        statementZh: '他现在已经适应了新城市的生活。',
        statementPinyin: 'Tā xiànzài yǐjīng shìyìng le xīn chéngshì de shēnghuó.',
        correct: true,
        explanationVi:
          'Mới chuyển đến thì chưa quen khí hậu và ăn uống, nhưng sau nửa năm đã hoàn toàn thích nghi (完全适应了), khớp với nhận định.',
        relatedVocabIds: ['hsk4-0571', 'hsk4-0676', 'hsk4-0762'],
      },
      {
        id: 'h4-l2',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '为了减少塑料袋的使用，这家超市鼓励顾客自己带环保袋来购物。',
        audioPinyin: 'Wèile jiǎnshǎo sùliàodài de shǐyòng, zhè jiā chāoshì gǔlì gùkè zìjǐ dài huánbǎodài lái gòuwù.',
        statementZh: '这家超市每天免费送给顾客很多塑料袋。',
        statementPinyin: 'Zhè jiā chāoshì měitiān miǎnfèi sònggěi gùkè hěn duō sùliàodài.',
        correct: false,
        explanationVi:
          'Siêu thị muốn giảm thiểu túi nilon (减少塑料袋的使用) và khuyến khích (鼓励) khách tự mang túi thân thiện môi trường, trái ngược với câu nhận định.',
        relatedVocabIds: ['hsk4-0262', 'hsk4-0265', 'hsk4-0266'],
      },
      {
        id: 'h4-l3',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '这次小组讨论的时间从明天上午九点推迟到了下午两点，请大家注意查看通知。',
        audioPinyin: 'Zhè cì xiǎozǔ tǎolùn de shíjiān cóng míngtiān shàngwǔ jiǔ diǎn tuīchí dào le xiàwǔ liǎng diǎn, qǐng dàjiā zhùyì chákàn tōngzhī.',
        statementZh: '小组讨论改到了明天下午举行。',
        statementPinyin: 'Xiǎozǔ tǎolùn gǎidào le míngtiān xiàwǔ jǔxíng.',
        correct: true,
        explanationVi:
          'Buổi thảo luận nhóm (小组讨论) bị lùi từ 9h sáng sang 2h chiều ngày mai (推迟到了下午两点), hoàn toàn đúng với nhận định.',
        relatedVocabIds: ['hsk4-0067', 'hsk4-0412', 'hsk4-0723'],
      },
      {
        id: 'h4-l4',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '虽然那场京剧演出票价不便宜，但演员们的表演非常精彩，我觉得非常值得一看。',
        audioPinyin: 'Suīrán nà chǎng Jīngjù yǎnchū piàojià bù piányi, dàn yǎnyuánmen de biǎoyǎn fēicháng jīngcǎi, wǒ juéde fēicháng zhíde yí kàn.',
        statementZh: '他觉得花钱看那场京剧不值得。',
        statementPinyin: 'Tā juéde huāqián kàn nà chǎng Jīngjù bù zhíde.',
        correct: false,
        explanationVi:
          'Người nói nhận xét dù giá vé Kinh kịch (京剧) không rẻ nhưng diễn xuất xuất sắc nên rất đáng xem (非常值得一看), ngược với nhận định "không đáng".',
        relatedVocabIds: ['hsk4-0044', 'hsk4-0395', 'hsk4-0397'],
      },
      {
        id: 'h4-l5',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '天气预报说明天气温会突然下降十度左右，出门前一定要记得多加衣服。',
        audioPinyin: 'Tiānqì yùbào shuō míngtiān qìwēn huì tūrán xiàjiàng shí dù zuǒyòu, chūmén qián yídìng yào jìde duō jiā yīfu.',
        statementZh: '明天天气会变冷很多。',
        statementPinyin: 'Míngtiān tiānqì huì biàn lěng hěn duō.',
        correct: true,
        explanationVi:
          'Dự báo nhiệt độ ngày mai giảm đột ngột khoảng 10 độ (气温突然下降十度左右), đồng nghĩa trời sẽ trở lạnh hơn nhiều.',
        relatedVocabIds: ['hsk4-0573', 'hsk4-0700', 'hsk4-0793'],
      },
      {
        id: 'h4-l6',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '王教授不仅学术水平很高，而且平时对学生非常耐心，从不轻易批评大家。',
        audioPinyin: 'Wáng jiàoshòu bùjǐn xuéshù shuǐpíng hěn gāo, érqiě píngshí duì xuésheng fēicháng nàixīn, cóng bù qīngyì pīpíng dàjiā.',
        statementZh: '王教授经常严厉地批评学生。',
        statementPinyin: 'Wáng jiàoshòu jīngcháng yánlì de pīpíng xuésheng.',
        correct: false,
        explanationVi:
          'Giáo sư Vương rất kiên nhẫn (耐心) và chưa bao giờ tùy tiện phê bình sinh viên (从不轻易批评), trái ngược hoàn toàn với nhận định.',
        relatedVocabIds: ['hsk4-0055', 'hsk4-0375', 'hsk4-0521'],
      },

      // Part 2: Listening MCQ (9)
      {
        id: 'h4-l7',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '小张，你最近怎么天天往健身房跑？', pinyin: 'Xiǎo Zhāng, nǐ zuìjìn zěnme tiāntiān wǎng jiànshēnfáng pǎo?' },
          { speaker: '男', zh: '工作压力太大了，下班后去锻炼一个小时，既能放松心情，又能保持精力。', pinyin: 'Gōngzuò yālì tài dà le, xiàbān hòu qù duànliàn yí ge xiǎoshí, jì néng fàngsōng xīnqíng, yòu néng bǎochí jīnglì.' },
        ],
        questionZh: '男的为什么经常去健身房？',
        questionPinyin: 'Nán de wèishénme jīngcháng qù jiànshēnfáng?',
        options: [
          { label: 'A', zh: '为了参加比赛', pinyin: 'Wèile cānjiā bǐsài' },
          { label: 'B', zh: '为了减轻压力、保持精力', pinyin: 'Wèile jiǎnqīng yālì, bǎochí jīnglì' },
          { label: 'C', zh: '因为朋友在那儿工作', pinyin: 'Yīnwèi péngyou zài nàr gōngzuò' },
          { label: 'D', zh: '因为公司要求锻炼', pinyin: 'Yīnwèi gōngsī yāoqiú duànliàn' },
        ],
        correctIndex: 1,
        explanationVi:
          'Tiểu Trương cho biết áp lực công việc quá lớn (压力太大), đi phòng tập gym (健身房) vừa giúp thư giãn tinh thần (放松心情) vừa giữ được sức lực (保持精力).',
        relatedVocabIds: ['hsk4-0353', 'hsk4-0198', 'hsk4-0350'],
      },
      {
        id: 'h4-l8',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '不好意思，我刚才输入了三次密码，结果银行卡被锁住了。', pinyin: 'Bùhǎoyìsi, wǒ gāngcái shūrù le sān cì mìmǎ, jiéguǒ yínhángkǎ bèi suǒzhù le.' },
          { speaker: '女', zh: '别着急，您带着身份证到二号窗口，工作人员会帮您重新设置密码。', pinyin: 'Bié zháojí, nín dàizhe shēnfènzhèng dào èr hào chuāngkǒu, gōngzuò rényuán huì bāng nín chóngxīn shèzhì mìmǎ.' },
        ],
        questionZh: '男的现在需要做什么？',
        questionPinyin: 'Nán de xiànzài xūyào zuò shénme?',
        options: [
          { label: 'A', zh: '带身份证去二号窗口办理', pinyin: 'Dài shēnfènzhèng qù èr hào chuāngkǒu bànlǐ' },
          { label: 'B', zh: '再输入一次密码', pinyin: 'Zài shūrù yí cì mìmǎ' },
          { label: 'C', zh: '办一张新的银行卡', pinyin: 'Bàn yì zhāng xīn de yínhángkǎ' },
          { label: 'D', zh: '回家打电话挂失', pinyin: 'Huíjiā dǎ diànhuà guàshī' },
        ],
        correctIndex: 0,
        explanationVi:
          'Nhân viên hướng dẫn mang thẻ căn cước đến quầy số 2 (带着身份证到二号窗口) để đặt lại mật khẩu (重新设置密码).',
        relatedVocabIds: ['hsk4-0643', 'hsk4-0011', 'hsk4-0087'],
      },
      {
        id: 'h4-l9',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '你大学学的是计算机专业，怎么毕业后去做市场营销了？', pinyin: 'Nǐ dàxué xué de shì jìsuànjī zhuānyè, zěnme bìyè hòu qù zuò shìchǎng yíngxiāo le?' },
          { speaker: '男', zh: '我后来发现自己更擅长跟人交流，不过懂技术对分析产品也很有帮助。', pinyin: 'Wǒ hòulái fāxiàn zìjǐ gèng shàncháng gēn rén jiāoliú, búguò dǒng jìshù duì fēnxī chǎnpǐn yě hěn yǒu bāngzhù.' },
        ],
        questionZh: '男的为什么选择了市场营销工作？',
        questionPinyin: 'Nán de wèishénme xuǎnzé le shìchǎng yíngxiāo gōngzuò?',
        options: [
          { label: 'A', zh: '计算机专业不好找工作', pinyin: 'Jìsuànjī zhuānyè bù hǎo zhǎo gōngzuò' },
          { label: 'B', zh: '家人建议他换行业', pinyin: 'Jiārén jiànyì tā huàn hángyè' },
          { label: 'C', zh: '他更擅长与人沟通交流', pinyin: 'Tā gèng shàncháng yǔ rén gōutōng jiāoliú' },
          { label: 'D', zh: '市场营销工资高两倍', pinyin: 'Shìchǎng yíngxiāo gōngzī gāo liǎng bèi' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nam giải thích về sau phát hiện bản thân giỏi giao tiếp với mọi người hơn (更擅长跟人交流), đồng thời nền tảng kỹ thuật (技术) cũng hỗ trợ phân tích sản phẩm.',
        relatedVocabIds: ['hsk4-0029', 'hsk4-0047', 'hsk4-0331'],
      },
      {
        id: 'h4-l10',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '周末的郊游活动你安排好了吗？大巴车订了吗？', pinyin: 'Zhōumò de jiāoyóu huódòng nǐ ānpái hǎo le ma? Dàbāchē dìng le ma?' },
          { speaker: '女', zh: '车和午饭都安排妥当了，就是有两位同事临时出差，参加人数少了一点儿。', pinyin: 'Chē hé wǔfàn dōu ānpái tuǒdang le, jiùshì yǒu liǎng wèi tóngshì línshí chūchāi, cānjiā rénshù shǎo le yìdiǎnr.' },
        ],
        questionZh: '关于周末的活动，可以知道什么？',
        questionPinyin: 'Guānyú zhōumò de huódòng, kěyǐ zhīdào shénme?',
        options: [
          { label: 'A', zh: '大巴车还没有订好', pinyin: 'Dàbāchē hái méiyǒu dìnghǎo' },
          { label: 'B', zh: '活动已经取消了', pinyin: 'Huódòng yǐjīng qǔxiāo le' },
          { label: 'C', zh: '午饭需要大家自己带', pinyin: 'Wǔfàn xūyào dàjiā zìjǐ dài' },
          { label: 'D', zh: '车辆和午饭都已安排好', pinyin: 'Chēliàng hé wǔfàn dōu yǐ ānpái hǎo' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người nữ nói rõ xe và bữa trưa đều đã sắp xếp ổn thỏa (车和午饭都安排妥当了), chỉ ít đi 2 đồng nghiệp đi công tác đột xuất.',
        relatedVocabIds: ['hsk4-0005', 'hsk4-0088', 'hsk4-0123'],
      },
      {
        id: 'h4-l11',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '这份报告的内容挺详细的，不过最后一部分的数据好像有点儿旧。', pinyin: 'Zhè fèn bàogào de nèiróng tǐng xiángxì de, búguò zuìhòu yí bùfen de shùjù hǎoxiàng yǒudiǎnr jiù.' },
          { speaker: '男', zh: '谢谢提醒！我马上查看一下今年的最新统计，下午四点前发给您修改版。', pinyin: 'Xièxie tíxǐng! Wǒ mǎshàng chákàn yíxià jīnnián de zuìxīn tǒngjì, xiàwǔ sì diǎn qián fāgěi nín xiūgǎibǎn.' },
        ],
        questionZh: '女的对这份报告提出了什么意见？',
        questionPinyin: 'Nǚ de duì zhè fèn bàogào tíchū le shénme yìjiàn?',
        options: [
          { label: 'A', zh: '内容写得太简单了', pinyin: 'Nèiróng xiě de tài jiǎndān le' },
          { label: 'B', zh: '最后部分的数据不够新', pinyin: 'Zuìhòu bùfen de shùjù búgòu xīn' },
          { label: 'C', zh: '报告交得太晚了', pinyin: 'Bàogào jiāo de tài wǎn le' },
          { label: 'D', zh: '标题需要重新修改', pinyin: 'Biāotí xūyào chóngxīn xiūgǎi' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người nữ khen nội dung chi tiết nhưng góp ý số liệu ở phần cuối có vẻ hơi cũ (最后一部分的数据好像有点儿旧).',
        relatedVocabIds: ['hsk4-0046', 'hsk4-0047', 'hsk4-0052'],
      },
      {
        id: 'h4-l12',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '你不是答应帮妹妹辅导数学吗？怎么还在这儿看电影？', pinyin: 'Nǐ búshì dāying bāng mèimei fǔdǎo shùxué ma? Zěnme hái zài zhèr kàn diànyǐng?' },
          { speaker: '女', zh: '我可没忘！她今天下午去同学家排练节目了，说好晚上七点再开始。', pinyin: 'Wǒ kě méi wàng! Tā jīntiān xiàwǔ qù tóngxué jiā páiliàn jiémù le, shuōhǎo wǎnshang qī diǎn zài kāishǐ.' },
        ],
        questionZh: '女的为什么现在还没辅导妹妹？',
        questionPinyin: 'Nǚ de wèishénme xiànzài hái méi fǔdǎo mèimei?',
        options: [
          { label: 'A', zh: '妹妹晚上七点才回来学', pinyin: 'Mèimei wǎnshang qī diǎn cái huílai xué' },
          { label: 'B', zh: '她把这件事忘了', pinyin: 'Tā bǎ zhè jiàn shì wàng le' },
          { label: 'C', zh: '妹妹不想学数学了', pinyin: 'Mèimei bù xiǎng xué shùxué le' },
          { label: 'D', zh: '她想先看完两部电影', pinyin: 'Tā xiǎng xiān kànwán liǎng bù diànyǐng' },
        ],
        correctIndex: 0,
        explanationVi:
          'Em gái chiều nay sang nhà bạn tập tiết mục, hai chị em đã hẹn 7 giờ tối mới bắt đầu học (说好晚上七点再开始).',
        relatedVocabIds: ['hsk4-0111', 'hsk4-0112'],
      },
      {
        id: 'h4-l13',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '这支篮球队今年进步真快，居然拿了全市第一名！', pinyin: 'Zhè zhī lánqiúduì jīnnián jìnbù zhēn kuài, jūrán ná le quánshì dì-yī míng!' },
          { speaker: '男', zh: '是啊，队员们每天坚持训练三个小时，而且彼此配合得越来越默契。', pinyin: 'Shì a, duìyuánmen měitiān jiānchí xùnliàn sān ge xiǎoshí, érqiě bǐcǐ pèihé de yuèláiyuè mòqì.' },
        ],
        questionZh: '这支篮球队为什么进步这么快？',
        questionPinyin: 'Zhè zhī lánqiúduì wèishénme jìnbù zhème kuài?',
        options: [
          { label: 'A', zh: '换了外国教练', pinyin: 'Huàn le wàiguó jiàoliàn' },
          { label: 'B', zh: '对手实力太弱', pinyin: 'Duìshǒu shílì tài ruò' },
          { label: 'C', zh: '坚持刻苦训练并且配合默契', pinyin: 'Jiānchí kèkǔ xùnliàn bìngqiě pèihé mòqì' },
          { label: 'D', zh: '队员身材都很高大', pinyin: 'Duìyuán shēncái dōu hěn gāodà' },
        ],
        correctIndex: 2,
        explanationVi:
          'Các cầu thủ (队员) kiên trì tập luyện 3 tiếng mỗi ngày (坚持训练) và phối hợp ăn ý (配合默契).',
        relatedVocabIds: ['hsk4-0040', 'hsk4-0177', 'hsk4-0591'],
      },
      {
        id: 'h4-l14',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '我发现那家新开的餐厅不仅菜做得地道，服务员态度也特别友好。', pinyin: 'Wǒ fāxiàn nà jiā xīnkāi de cāntīng bùjǐn cài zuò de dìdao, fúwùyuán tàidù yě tèbié yǒuhǎo.' },
          { speaker: '女', zh: '缺点就是周末排队太久了，上次我等了快五十分钟才有位子。', pinyin: 'Quēdiǎn jiùshì zhōumò páiduì tài jiǔ le, shàngcì wǒ děng le kuài wǔshí fēnzhōng cái yǒu wèizi.' },
        ],
        questionZh: '女的认为这家餐厅有什么缺点？',
        questionPinyin: 'Nǚ de rènwéi zhè jiā cāntīng yǒu shénme quēdiǎn?',
        options: [
          { label: 'A', zh: '菜的味道不够地道', pinyin: 'Cài de wèidào búgòu dìdao' },
          { label: 'B', zh: '服务员态度不友好', pinyin: 'Fúwùyuán tàidù bù yǒuhǎo' },
          { label: 'C', zh: '价格比别家贵很多', pinyin: 'Jiàgé bǐ biéjiā guì hěn duō' },
          { label: 'D', zh: '周末需要排队等很久', pinyin: 'Zhōumò xūyào páiduì děng hěn jiǔ' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người nữ nêu rõ nhược điểm (缺点) là cuối tuần phải xếp hàng chờ quá lâu (周末排队太久了).',
        relatedVocabIds: ['hsk4-0055', 'hsk4-0064', 'hsk4-0408'],
      },
      {
        id: 'h4-l15',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '你别开玩笑了，真的要辞掉现在的工作去创业吗？', pinyin: 'Nǐ bié kāi wánxiào le, zhēnde yào cídiào xiànzài de gōngzuò qù chuàngyè ma?' },
          { speaker: '男', zh: '我是认真的。这个想法我准备了两年，资金和团队都已经落实了。', pinyin: 'Wǒ shì rènzhēn de. Zhège xiǎngfǎ wǒ zhǔnbèi le liǎng nián, zījīn hé tuánduì dōu yǐjīng luòshí le.' },
        ],
        questionZh: '关于男的创业的事，下面哪项正确？',
        questionPinyin: 'Guānyú nán de chuàngyè de shì, xiàmiàn nǎ xiàng zhèngquè?',
        options: [
          { label: 'A', zh: '他只是在跟女的开玩笑', pinyin: 'Tā zhǐshì zài gēn nǚ de kāi wánxiào' },
          { label: 'B', zh: '他已经认真筹备了两年', pinyin: 'Tā yǐjīng rènzhēn chóubèi le liǎng nián' },
          { label: 'C', zh: '他还没有找到合作伙伴', pinyin: 'Tā hái méiyǒu zhǎodào hézuò huǒbàn' },
          { label: 'D', zh: '他打算继续留在原公司', pinyin: 'Tā dǎsuàn jìxù liúzài yuán gōngsī' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người nam khẳng định mình nghiêm túc (认真的), đã chuẩn bị ý tưởng suốt 2 năm, nguồn vốn và đội ngũ đều đã sẵn sàng.',
        relatedVocabIds: ['hsk4-0419', 'hsk4-0809', 'hsk4-0936'],
      },

      // ==================== HSK 4: READING (12) ====================
      // Part 1: Match Reply (4)
      {
        id: 'h4-r1',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '虽然这次比赛没拿到第一名，但你们已经发挥得非常出色了！',
        promptPinyin: 'Suīrán zhè cì bǐsài méi nádào dì-yī míng, dàn nǐmen yǐjīng fāhuī de fēicháng chūsè le!',
        options: [
          { label: 'A', zh: '谢谢您的鼓励，下次我们一定会做得更好。', pinyin: 'Xièxie nín de gǔlì, xiàcì wǒmen yídìng huì zuò de gèng hǎo.' },
          { label: 'B', zh: '比赛场地在市中心的体育馆。', pinyin: 'Bǐsài chǎngdì zài shìzhōngxīn de tǐyùguǎn.' },
          { label: 'C', zh: '学费必须在月底前交齐。', pinyin: 'Xuéfèi bìxū zài yuèdǐ qián jiāoqí.' },
          { label: 'D', zh: '我们昨天刚买了一批食品。', pinyin: 'Wǒmen zuótiān gāng mǎi le yì pī shípǐn.' },
        ],
        correctIndex: 0,
        explanationVi:
          'Trước lời động viên sau khi thi đấu, đáp án A cảm ơn sự khích lệ (鼓励) và hứa lần sau sẽ làm tốt hơn là phù hợp ngữ cảnh nhất.',
        relatedVocabIds: ['hsk4-0265', 'hsk4-0164'],
      },
      {
        id: 'h4-r2',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '请问，机场安检出口在哪个方向？我怕来不及登机。',
        promptPinyin: 'Qǐngwèn, jīchǎng ānjiǎn chūkǒu zài nǎge fāngxiàng? Wǒ pà láibují dēngjī.',
        options: [
          { label: 'A', zh: '今天的气温比昨天高了三度。', pinyin: 'Jīntiān de qìwēn bǐ zuótiān gāo le sān dù.' },
          { label: 'B', zh: '您直走五十米左转就能看到指示牌。', pinyin: 'Nín zhízǒu wǔshí mǐ zuǒzhuǎn jiù néng kàndào zhǐshìpái.' },
          { label: 'C', zh: '飞机上可以免费喝饮料。', pinyin: 'Fēijī shàng kěyǐ miǎnfèi hē yǐnliào.' },
          { label: 'D', zh: '这个行李箱的优点是很轻便。', pinyin: 'Zhège xínglixiāng de yōudiǎn shì hěn qīngbiàn.' },
        ],
        correctIndex: 1,
        explanationVi:
          'Hành khách hỏi hướng lối ra kiểm tra an ninh (安检出口) vì sợ trễ chuyến bay; câu B chỉ đường rõ ràng "đi thẳng 50m rẽ trái sẽ thấy biển chỉ dẫn".',
        relatedVocabIds: ['hsk4-0450', 'hsk4-0004', 'hsk4-0089'],
      },
      {
        id: 'h4-r3',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '你为什么决定选经济学作为自己的研究生专业？',
        promptPinyin: 'Nǐ wèishénme juédìng xuǎn jīngjìxué zuòwéi zìjǐ de yánjiūshēng zhuānyè?',
        options: [
          { label: 'A', zh: '图书馆晚上十点以后就不开放了。', pinyin: 'Túshūguǎn wǎnshang shí diǎn yǐhòu jiù bù kāifàng le.' },
          { label: 'B', zh: '我把课本忘在教室的抽屉里了。', pinyin: 'Wǒ bǎ kèběn wàng zài jiàoshì de chōuti lǐ le.' },
          { label: 'C', zh: '因为我对社会经济现象一直很感兴趣，想深入研究。', pinyin: 'Yīnwèi wǒ duì shèhuì jīngjì xiànxiàng yìzhí hěn gǎn xìngqù, xiǎng shēnrù yánjiū.' },
          { label: 'D', zh: '那位歌手的新专辑非常受欢迎。', pinyin: 'Nà wèi gēshǒu de xīn zhuānjí fēicháng shòu huānyíng.' },
        ],
        correctIndex: 2,
        explanationVi:
          'Câu hỏi "Tại sao bạn chọn ngành Kinh tế học làm chuyên ngành cao học?" được giải đáp trực tiếp bằng câu C nêu lý do hứng thú với các hiện tượng kinh tế xã hội.',
        relatedVocabIds: ['hsk4-0847', 'hsk4-0396', 'hsk4-0639'],
      },
      {
        id: 'h4-r4',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '刚才会上你提出的那个方案，大家都觉得很有创意！',
        promptPinyin: 'Gāngcái huì shàng nǐ tíchū de nàge fāng\'àn, dàjiā dōu juéde hěn yǒu chuàngyì!',
        options: [
          { label: 'A', zh: '明天上午九点在三楼开会。', pinyin: 'Míngtiān shàngwǔ jiǔ diǎn zài sān lóu kāihuì.' },
          { label: 'B', zh: '我的皮肤对阳光比较敏感。', pinyin: 'Wǒ de pífū duì yángguāng bǐjiào mǐngǎn.' },
          { label: 'C', zh: '这次旅行留下了美好的回忆。', pinyin: 'Zhè cì lǚxíng liúxià le měihǎo de huíyì.' },
          { label: 'D', zh: '其实还有不少细节需要完善，欢迎多提建议。', pinyin: 'Qíshí hái yǒu bùshǎo xìjié xūyào wánshàn, huānyíng duō tí jiànyì.' },
        ],
        correctIndex: 3,
        explanationVi:
          'Trước lời khen phương án vừa đề xuất (提出) rất sáng tạo, câu D đáp lại khiêm tốn kiểu công sở: "Thực ra còn nhiều chi tiết cần hoàn thiện, mong mọi người góp ý thêm."',
        relatedVocabIds: ['hsk4-0354', 'hsk4-0727'],
      },

      // Part 2: Fill in the Blank (4)
      {
        id: 'h4-r5',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '尽管遇到了不少困难，他___没有放弃自己的理想。',
        promptPinyin: 'Jǐnguǎn yùdào le bùshǎo kùnnan, tā ___ méiyǒu fàngqì zìjǐ de lǐxiǎng.',
        options: [
          { label: 'A', zh: '仍然', pinyin: 'réngrán' },
          { label: 'B', zh: '首先', pinyin: 'shǒuxiān' },
          { label: 'C', zh: '要是', pinyin: 'yàoshi' },
          { label: 'D', zh: '刚才', pinyin: 'gāngcái' },
        ],
        correctIndex: 0,
        explanationVi:
          'Cặp cấu trúc nhượng bộ 尽管...仍然... (mặc dù... nhưng vẫn...): "Mặc dù gặp không ít khó khăn, anh ấy vẫn không từ bỏ lý tưởng (理想)."',
        relatedVocabIds: ['hsk4-0197', 'hsk4-0389', 'hsk4-0446'],
      },
      {
        id: 'h4-r6',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '经过半年___练习，她的普通话发音标准多了。',
        promptPinyin: 'Jīngguò bànnián ___ liànxí, tā de Pǔtōnghuà fāyīn biāozhǔn duō le.',
        options: [
          { label: 'A', zh: '远离', pinyin: 'yuǎnlí' },
          { label: 'B', zh: '不断', pinyin: 'búduàn' },
          { label: 'C', zh: '下降', pinyin: 'xiàjiàng' },
          { label: 'D', zh: '干杯', pinyin: 'gānbēi' },
        ],
        correctIndex: 1,
        explanationVi:
          'Phó từ/tính từ 不断 (không ngừng, liên tục) bổ nghĩa cho 练习 (luyện tập): "Qua nửa năm luyện tập không ngừng".',
        relatedVocabIds: ['hsk4-0563', 'hsk4-0032', 'hsk4-0045'],
      },
      {
        id: 'h4-r7',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这部纪录片从多个角度介绍了保护___的重要性，非常值得观看。',
        promptPinyin: 'Zhè bù jìlùpiàn cóng duō ge jiǎodù jièshào le bǎohù ___ de zhòngyàoxìng, fēicháng zhíde guānkàn.',
        options: [
          { label: 'A', zh: '密码', pinyin: 'mìmǎ' },
          { label: 'B', zh: '学费', pinyin: 'xuéfèi' },
          { label: 'C', zh: '地球', pinyin: 'dìqiú' },
          { label: 'D', zh: '袋子', pinyin: 'dàizi' },
        ],
        correctIndex: 2,
        explanationVi:
          'Cụm động-tân hợp nghĩa là 保护地球 (bảo vệ Trái Đất). Các danh từ 密码 (mật khẩu), 学费 (học phí), 袋子 (túi) không khớp ngữ cảnh phim tài liệu môi trường.',
        relatedVocabIds: ['hsk4-0014', 'hsk4-0155', 'hsk4-0270'],
      },
      {
        id: 'h4-r8',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这款新软件最大的___就是操作简单，连老年人也能很快学会。',
        promptPinyin: 'Zhè kuǎn xīn ruǎnjiàn zuìdà de ___ jiùshì cāozuò jiǎndān, lián lǎoniánrén yě néng hěn kuài xuéhuì.',
        options: [
          { label: 'A', zh: '回忆', pinyin: 'huíyì' },
          { label: 'B', zh: '食品', pinyin: 'shípǐn' },
          { label: 'C', zh: '皮肤', pinyin: 'pífū' },
          { label: 'D', zh: '优点', pinyin: 'yōudiǎn' },
        ],
        correctIndex: 3,
        explanationVi:
          'Vế sau giải thích "thao tác đơn giản, đến cả người cao tuổi cũng học rất nhanh" → đây chính là ưu điểm (优点) lớn nhất của phần mềm.',
        relatedVocabIds: ['hsk4-0408', 'hsk4-0457', 'hsk4-0881'],
      },

      // Part 3: Reading Passages (4)
      {
        id: 'h4-r9',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '近年来，越来越多的人开始关注“绿色出行”。在短距离出行时，不少人会优先选择步行、骑共享单车或者乘坐地铁，而不是开私家车。这样做不仅能够减少交通拥堵和空气污染，还能帮助上班族增加日常运动量，可谓一举两得。',
        passagePinyin:
          'Jìnniánlái, yuèláiyuè duō de rén kāishǐ guānzhù "lǜsè chūxíng". Zài duǎnjùlí chūxíng shí, bùshǎo rén huì yōuxiān xuǎnzé bùxíng, qí gòngxiǎng dānchē huòzhě chéngzuò dìtiě, ér búshì kāi sījiāchē. Zhèyàng zuò bùjǐn nénggòu jiǎnshǎo jiāotōng yōngdǔ hé kōngqì wūrǎn, hái néng bāngzhù shàngbānzú zēngjiā rìcháng yùndòngliàng, kěwèi yìjǔ-liǎngdé.',
        promptZh: '根据短文，“绿色出行”有什么好处？',
        promptPinyin: 'Gēnjù duǎnwén, "lǜsè chūxíng" yǒu shénme hǎochù?',
        options: [
          { label: 'A', zh: '减少污染并增加日常运动量', pinyin: 'Jiǎnshǎo wūrǎn bìng zēngjiā rìcháng yùndòngliàng' },
          { label: 'B', zh: '让私家车的价格大幅下降', pinyin: 'Ràng sījiāchē de jiàgé dàfú xiàjiàng' },
          { label: 'C', zh: '只适合长途出差的人使用', pinyin: 'Zhǐ shìhé chángtú chūchāi de rén shǐyòng' },
          { label: 'D', zh: '可以完全替代所有公共交通', pinyin: 'Kěyǐ wánquán tìdài suǒyǒu gōnggòng jiāotōng' },
        ],
        correctIndex: 0,
        explanationVi:
          'Đoạn văn nêu rõ hai lợi ích của "di chuyển xanh" (绿色出行): vừa giảm ùn tắc và ô nhiễm không khí (减少交通拥堵和空气污染), vừa giúp dân văn phòng tăng vận động hằng ngày (增加日常运动量).',
        relatedVocabIds: ['hsk4-0055', 'hsk4-0083', 'hsk4-0091'],
      },
      {
        id: 'h4-r10',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '很多人认为记忆力会随着年龄增长而自然下降，但心理学研究表明，真正影响记忆的往往不是年龄，而是缺乏合理的用脑习惯。坚持阅读、学习一门外语或者培养新的技能，都能不断刺激大脑，让思维保持活跃。',
        passagePinyin:
          'Hěn duō rén rènwéi jìyìlì huì suízhe niánlíng zēngzhǎng ér zìrán xiàjiàng, dàn xīnlǐxué yánjiū biǎomíng, zhēnzhèng yǐngxiǎng jìyì de wǎngwǎng búshì niánlíng, ér shì quēfá hélǐ de yòngnǎo xíguàn. Jiānchí yuèdú, xuéxí yì mén wàiyǔ huòzhě péiyǎng xīn de jìnéng, dōu néng búduàn cìjī dànǎo, ràng sīwéi bǎochí huóyuè.',
        promptZh: '这段话主要想告诉我们什么？',
        promptPinyin: 'Zhè duàn huà zhǔyào xiǎng gàosu wǒmen shénme?',
        options: [
          { label: 'A', zh: '年龄越大记忆力一定会越差', pinyin: 'Niánlíng yuè dà jìyìlì yídìng huì yuè chà' },
          { label: 'B', zh: '良好的用脑习惯有助于保持活跃思维', pinyin: 'Liánghǎo de yòngnǎo xíguàn yǒuzhùyú bǎochí huóyuè sīwéi' },
          { label: 'C', zh: '学外语比阅读书本更难坚持', pinyin: 'Xué wàiyǔ bǐ yuèdú shūběn gèng nán jiānchí' },
          { label: 'D', zh: '老年人不需要学习新的技能', pinyin: 'Lǎoniánrén bù xūyào xuéxí xīn de jìnéng' },
        ],
        correctIndex: 1,
        explanationVi:
          'Ý chính của đoạn văn nhấn mạnh: yếu tố thực sự ảnh hưởng đến trí nhớ là thói quen sử dụng não bộ (用脑习惯); duy trì đọc sách, học ngoại ngữ hay kỹ năng mới giúp tư duy luôn linh hoạt.',
        relatedVocabIds: ['hsk4-0045', 'hsk4-0536', 'hsk4-0710'],
      },
      {
        id: 'h4-r11',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '在现代社会，网络购物给人们带来了极大的方便，足不出户就能买到世界各地的商品。然而，由于看不到实物，消费者有时会遇到尺寸不合适或质量与图片不符的情况。因此，下单前认真查看商品评价和退换货规定显得尤为重要。',
        passagePinyin:
          'Zài xiàndài shèhuì, wǎngluò gòuwù gěi rénmen dàilái le jídà de fāngbiàn, zúbùchūhù jiù néng mǎidào shìjiè gèdì de shāngpǐn. Rán\'ér, yóuyú kàn bu dào shíwù, xiāofèizhě yǒushí huì yùdào chǐcùn bù héshì huò zhìliàng yǔ túpiàn bùfú de qíngkuàng. Yīncǐ, xiàdān qián rènzhēn chákàn shāngpǐn píngjià hé tuìhuànhuò guīdìng xiǎnde yóuwéi zhòngyào.',
        promptZh: '作者建议网购时下单前应该怎么做？',
        promptPinyin: 'Zuòzhě jiànyì wǎnggòu shí xiàdān qián yīnggāi zěnme zuò?',
        options: [
          { label: 'A', zh: '尽量只买最贵的商品', pinyin: 'Jǐnliàng zhǐ mǎi zuì guì de shāngpǐn' },
          { label: 'B', zh: '不要在网上买任何东西', pinyin: 'Búyào zài wǎngshang mǎi rènhé dōngxi' },
          { label: 'C', zh: '仔细查看商品评价和退换货规则', pinyin: 'Zǐxì chákàn shāngpǐn píngjià hé tuìhuànhuò guīzé' },
          { label: 'D', zh: '只看商品图片就可以直接付款', pinyin: 'Zhǐ kàn shāngpǐn túpiàn jiù kěyǐ zhíjiē fùkuǎn' },
        ],
        correctIndex: 2,
        explanationVi:
          'Câu kết luận (因此...) khuyến nghị trước khi đặt hàng (下单前) cần xem kỹ đánh giá sản phẩm (商品评价) và quy định đổi trả (退换货规定).',
        relatedVocabIds: ['hsk4-0067', 'hsk4-0245', 'hsk4-0262'],
      },
      {
        id: 'h4-r12',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '有效的时间管理并不是把每一分钟都排得满满的，而是学会分清事情的轻重缓急。每天早上花十分钟列出三件最重要的任务，集中精力先把它们完成，剩下的琐事再安排在碎片时间处理，这样既能提高效率，也能减少焦虑感。',
        passagePinyin:
          'Yǒuxiào de shíjiān guǎnlǐ bìng búshì bǎ měi yì fēnzhōng dōu pái de mǎnmǎn de, ér shì xuéhuì fēnqīng shìqing de qīngzhòng-huǎnjí. Měitiān zǎoshang huā shí fēnzhōng lièchū sān jiàn zuì zhòngyào de rènwu, jízhōng jīnglì xiān bǎ tāmen wánchéng, shèngxià de suǒshì zài ānpái zài suìpiàn shíjiān chǔlǐ, zhèyàng jì néng tígāo xiàolǜ, yě néng jiǎnshǎo jiāolǜgǎn.',
        promptZh: '根据短文，有效的时间管理关键在于什么？',
        promptPinyin: 'Gēnjù duǎnwén, yǒuxiào de shíjiān guǎnlǐ guānjiàn zàiyú shénme?',
        options: [
          { label: 'A', zh: '把每一分钟都安排得非常满', pinyin: 'Bǎ měi yì fēnzhōng dōu ānpái de fēicháng mǎn' },
          { label: 'B', zh: '每天工作超过十二个小时', pinyin: 'Měitiān gōngzuò chāoguò shí\'èr ge xiǎoshí' },
          { label: 'C', zh: '先把简单的小事全部做完', pinyin: 'Xiān bǎ jiǎndān de xiǎoshì quánbù zuòwán' },
          { label: 'D', zh: '分清轻重缓急，优先完成重要任务', pinyin: 'Fēnqīng qīngzhòng-huǎnjí, yōuxiān wánchéng zhòngyào rènwu' },
        ],
        correctIndex: 3,
        explanationVi:
          'Đoạn văn dùng cấu trúc 并不是...而是... khẳng định quản lý thời gian hiệu quả nằm ở việc phân biệt nặng nhẹ gấp gáp (分清轻重缓急) và ưu tiên làm 3 việc quan trọng nhất trước.',
        relatedVocabIds: ['hsk4-0005', 'hsk4-0269', 'hsk4-0273'],
      },

      // ==================== HSK 4: WRITING (8) ====================
      // Part 1: Reorder (5)
      {
        id: 'h4-w1',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 不仅...而且...)',
        tokens: ['而且', '这门技术', '效率很高', '不仅', '成本低'],
        correctSentence: '这门技术不仅成本低，而且效率很高。',
        acceptedVariants: ['这门技术不仅效率很高，而且成本低。'],
        pinyin: 'Zhè mén jìshù bùjǐn chéngběn dī, érqiě xiàolǜ hěn gāo.',
        explanationVi:
          'Cấu trúc tăng tiến: Chủ ngữ (这门技术) + 不仅 + A (成本低) + 而且 + B (效率很高) = "Công nghệ này không những chi phí thấp mà hiệu suất còn rất cao."',
        relatedVocabIds: ['hsk4-0055', 'hsk4-0331'],
      },
      {
        id: 'h4-w2',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 无论...都...)',
        tokens: ['都', '遇到什么困难', '不要轻易放弃', '无论', '我们'],
        correctSentence: '无论遇到什么困难，我们都不要轻易放弃。',
        acceptedVariants: ['我们无论遇到什么困难，都不要轻易放弃。'],
        pinyin: 'Wúlùn yùdào shénme kùnnan, wǒmen dōu búyào qīngyì fàngqì.',
        explanationVi:
          'Cấu trúc điều kiện vô điều kiện: 无论 + điều kiện bất định (遇到什么困难), Chủ ngữ (我们) + 都 + kết quả (不要轻易放弃).',
        relatedVocabIds: ['hsk4-0197', 'hsk4-0446', 'hsk4-0784'],
      },
      {
        id: 'h4-w3',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu mục đích với 为了)',
        tokens: ['保护地球', '都应该', '为了', '减少塑料使用', '每个人'],
        correctSentence: '为了保护地球，每个人都应该减少塑料使用。',
        pinyin: 'Wèile bǎohù dìqiú, měi ge rén dōu yīnggāi jiǎnshǎo sùliào shǐyòng.',
        explanationVi:
          'Mệnh đề mục đích 为了 + mục tiêu (保护地球) đặt đầu câu, tiếp theo là Chủ ngữ (每个人) + Động từ năng nguyện (应该) + Vị ngữ (减少塑料使用).',
        relatedVocabIds: ['hsk4-0014', 'hsk4-0155', 'hsk4-0351'],
      },
      {
        id: 'h4-w4',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 对...印象)',
        tokens: ['留下了', '这次旅行', '深刻的印象', '给他'],
        correctSentence: '这次旅行给他留下了深刻的印象。',
        pinyin: 'Zhè cì lǚxíng gěi tā liúxià le shēnkè de yìnxiàng.',
        explanationVi:
          'Cụm cố định: A + 给 + B + 留下(了) + 深刻的印象 = "Chuyến du lịch này đã để lại cho anh ấy ấn tượng sâu sắc."',
        relatedVocabIds: ['hsk4-0485', 'hsk4-0490', 'hsk4-0873'],
      },
      {
        id: 'h4-w5',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu giả thiết với 要是)',
        tokens: ['早点出发', '就不会迟到', '你', '今天', '要是'],
        correctSentence: '要是你今天早点出发，就不会迟到。',
        acceptedVariants: ['你今天要是早点出发，就不会迟到。'],
        pinyin: 'Yàoshi nǐ jīntiān zǎodiǎn chūfā, jiù búhuì chídào.',
        explanationVi:
          'Cấu trúc giả thiết khẩu ngữ & trung cấp: 要是 + điều kiện (你今天早点出发), 就 + kết quả (不会迟到).',
        relatedVocabIds: ['hsk4-0859', 'hsk4-0085'],
      },

      // Part 2: Writing Cloze (3)
      {
        id: 'h4-w6',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '学习语言没有捷径，最重要的是每天',
        sentenceAfter: '练习。',
        targetPinyin: 'jiānchí',
        hintVi: 'kiên trì',
        correctHanzi: '坚持',
        quickChoices: ['坚持', '支持', '保持', '主持'],
        explanationVi:
          '坚持 (jiānchí) = kiên trì làm việc gì liên tục. Phân biệt với 支持 (ủng hộ), 保持 (duy trì trạng thái), 主持 (chủ trì/dẫn chương trình).',
        relatedVocabIds: ['hsk4-0086'],
      },
      {
        id: 'h4-w7',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '这部电影讲的故事非常感人，很',
        sentenceAfter: '推荐给朋友。',
        targetPinyin: 'zhíde',
        hintVi: 'đáng, xứng đáng',
        correctHanzi: '值得',
        quickChoices: ['获得', '值得', '觉得', '记得'],
        explanationVi:
          '值得 (zhíde) = đáng (để làm gì), đi trước động từ 推荐 tạo cụm 值得推荐 (đáng để giới thiệu).',
        relatedVocabIds: ['hsk4-0947', 'hsk4-0230'],
      },
      {
        id: 'h4-w8',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '换了新工作环境以后，他很快就',
        sentenceAfter: '了那里的节奏。',
        targetPinyin: 'shìyìng',
        hintVi: 'thích nghi, thích ứng',
        correctHanzi: '适应',
        quickChoices: ['合适', '答应', '适应', '供应'],
        explanationVi:
          '适应 (shìyìng) là động từ mang tân ngữ "thích nghi với (môi trường/nhịp sống)". Lưu ý 合适 là tính từ không mang tân ngữ trực tiếp.',
        relatedVocabIds: ['hsk4-0676'],
      },
    ],
  },

  // ============================================================================
  // HSK 5 MOCK EXAM (35 questions: 15 Listening [6 TF + 9 MCQ], 12 Reading [4 match + 4 fill + 4 passage], 8 Writing [5 reorder + 3 cloze])
  // ============================================================================
  {
    id: 'hsk5-mock-1',
    level: '5',
    number: 1,
    titleVi: 'Đề chuẩn HSK 5 · Thảo luận & Báo chí',
    subtitleVi: 'Kinh tế số, văn hóa đô thị, giáo dục & đời sống hiện đại',
    difficultyVi: 'Trung cấp 2 (B2)',
    timeLimitMinutes: 45,
    passingScore: 180,
    questions: [
      // ==================== HSK 5: LISTENING (15) ====================
      // Part 1: Listening True/False (6)
      {
        id: 'h5-l1',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '随着电商行业的迅速发展，许多偏远地区的农产品也能通过直播销往全国各地。',
        audioPinyin: 'Suízhe diànshāng hángyè de xùnsù fāzhǎn, xǔduō piānyuǎn dìqū de nóngchǎnpǐn yě néng tōngguò zhíbō xiāowǎng quánguó gèdì.',
        statementZh: '电商和直播帮助偏远地区卖出了更多农产品。',
        statementPinyin: 'Diànshāng hé zhíbō bāngzhù piānyuǎn dìqū màichū le gèng duō nóngchǎnpǐn.',
        correct: true,
        explanationVi:
          'Sự phát triển nhanh của thương mại điện tử (电商) giúp nông sản vùng sâu vùng xa bán đi khắp cả nước qua livestream (直播), hoàn toàn khớp với nhận định.',
        relatedVocabIds: ['hsk5-0106', 'hsk5-0272', 'hsk5-0281'],
      },
      {
        id: 'h5-l2',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '老北京的胡同不仅承载着几代人的生活记忆，如今也成了许多游客感受城市文化的好去处。',
        audioPinyin: 'Lǎo Běijīng de hútòng bùjǐn chéngzàizhe jǐ dài rén de shēnghuó jìyì, rújīn yě chéng le xǔduō yóukè gǎnshòu chéngshì wénhuà de hǎo qùchù.',
        statementZh: '现在的游客对北京胡同几乎没有什么兴趣。',
        statementPinyin: 'Xiànzài de yóukè duì Běijīng hútòng jīhū méiyǒu shénme xìngqù.',
        correct: false,
        explanationVi:
          'Ngõ cổ Bắc Kinh (胡同) hiện nay đã trở thành điểm đến lý tưởng để nhiều du khách cảm nhận văn hóa đô thị, trái ngược với nhận định "hầu như không hứng thú".',
        relatedVocabIds: ['hsk5-0491', 'hsk5-0549', 'hsk5-0935'],
      },
      {
        id: 'h5-l3',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '由于对海鲜严重过敏，林女士每次点菜前都会再三向服务员确认菜品原料。',
        audioPinyin: 'Yóuyú duì hǎixiān yánzhòng guòmǐn, Lín nǚshì měi cì diǎncài qián dōu huì zàisān xiàng fúwùyuán quèrèn càipǐn yuánliào.',
        statementZh: '林女士不能吃海鲜。',
        statementPinyin: 'Lín nǚshì bù néng chī hǎixiān.',
        correct: true,
        explanationVi:
          'Cô Lâm bị dị ứng nghiêm trọng với hải sản (对海鲜严重过敏) nên luôn xác nhận kỹ nguyên liệu trước khi gọi món, suy ra cô không thể ăn hải sản.',
        relatedVocabIds: ['hsk5-0456', 'hsk5-0462', 'hsk5-0908'],
      },
      {
        id: 'h5-l4',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '虽然他在那场国际演讲中准备了厚厚的稿子，但正式上台时几乎全程脱稿，赢得了热烈掌声。',
        audioPinyin: 'Suīrán tā zài nà chǎng guójì yǎnjiǎng zhōng zhǔnbèi le hòuhòu de gǎozi, dàn zhèngshì shàngtái shí jīhū quánchéng tuōgǎo, yíngdé le rèliè zhǎngshēng.',
        statementZh: '演讲时他一直低头照着稿子念。',
        statementPinyin: 'Yǎnjiǎng shí tā yìzhí dītóu zhàozhe gǎozi niàn.',
        correct: false,
        explanationVi:
          'Bài nghe nói khi lên sân khấu anh ấy hầu như nói không cần nhìn bản thảo (几乎全程脱稿), trái ngược với "cúi đầu đọc theo bản thảo".',
        relatedVocabIds: ['hsk5-0266', 'hsk5-0915', 'hsk5-1331'],
      },
      {
        id: 'h5-l5',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '为了让垃圾分类真正落到实处，社区不仅更换了分类垃圾桶，还安排志愿者在高峰时段引导居民。',
        audioPinyin: 'Wèile ràng lājī fēnlèi zhēnzhèng luòdào shíchù, shèqū bùjǐn gēnghuàn le fēnlèi lājītǒng, hái ānpái zhìyuànzhě zài gāofēng shíduàn yǐndǎo jūmín.',
        statementZh: '社区采取了多种办法来推进垃圾分类。',
        statementPinyin: 'Shèqū cǎiqǔ le duōzhǒng bànfǎ lái tuījìn lājī fēnlèi.',
        correct: true,
        explanationVi:
          'Khu dân cư (社区) vừa đổi thùng rác phân loại vừa bố trí tình nguyện viên hướng dẫn giờ cao điểm — hoàn toàn khớp với "áp dụng nhiều biện pháp thúc đẩy phân loại rác (垃圾分类)".',
        relatedVocabIds: ['hsk5-1517', 'hsk5-0086', 'hsk5-0351'],
      },
      {
        id: 'h5-l6',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '这份科研成果的发表并不是某个人的功劳，而是整个团队历时三年共同努力的结晶。',
        audioPinyin: 'Zhè fèn kēyán chéngguǒ de fābiǎo bìng búshì mǒu ge rén de gōngláo, ér shì zhěnggè tuánduì lìshí sān nián gòngtóng nǔlì de jiéjīng.',
        statementZh: '这项科研成果是他一个人独立完成的。',
        statementPinyin: 'Zhè xiàng kēyán chéngguǒ shì tā yí ge rén dúlì wánchéng de.',
        correct: false,
        explanationVi:
          'Thành quả nghiên cứu công bố (发表) không phải công lao của một cá nhân mà là kết tinh nỗ lực chung suốt 3 năm của cả nhóm (整个团队共同努力), ngược với nhận định.',
        relatedVocabIds: ['hsk5-0140', 'hsk5-0295', 'hsk5-0316'],
      },

      // Part 2: Listening MCQ (9)
      {
        id: 'h5-l7',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '明天的行业峰会您会亲自出席吗？主办方已经把您的名字印在议程上了。', pinyin: 'Míngtiān de hángyè fēnghuì nín huì qīnzì chūxí ma? Zhǔbànfāng yǐjīng bǎ nín de míngzi yìn zài yìchéng shàng le.' },
          { speaker: '女', zh: '上午的开幕式我一定出席，不过下午要接待海外客户，得由副总代表我主持圆桌讨论。', pinyin: 'Shàngwǔ de kāimùshì wǒ yídìng chūxí, búguò xiàwǔ yào jiēdài hǎiwài kèhù, děi yóu fùzǒng dàibiǎo wǒ zhǔchí yuánzhuō tǎolùn.' },
        ],
        questionZh: '女的明天下午打算做什么？',
        questionPinyin: 'Nǚ de míngtiān xiàwǔ dǎsuàn zuò shénme?',
        options: [
          { label: 'A', zh: '主持圆桌讨论', pinyin: 'Zhǔchí yuánzhuō tǎolùn' },
          { label: 'B', zh: '接待海外客户', pinyin: 'Jiēdài hǎiwài kèhù' },
          { label: 'C', zh: '参加峰会开幕式', pinyin: 'Cānjiā fēnghuì kāimùshì' },
          { label: 'D', zh: '和主办方修改议程', pinyin: 'Hé zhǔbànfāng xiūgǎi yìchéng' },
        ],
        correctIndex: 1,
        explanationVi:
          'Buổi sáng bà chắc chắn tham dự (出席) lễ khai mạc, nhưng buổi chiều phải tiếp đón khách hàng nước ngoài (接待海外客户), giao phó giám đốc chủ trì (主持) bàn tròn.',
        relatedVocabIds: ['hsk5-0652', 'hsk5-0176', 'hsk5-0234'],
      },
      {
        id: 'h5-l8',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '最近公司推出几项弹性办公措施，你觉得效果怎么样？', pinyin: 'Zuìjìn gōngsī tuīchū jǐ xiàng tánxìng bàngōng cuòshī, nǐ juéde xiàoguǒ zěnmeyàng?' },
          { speaker: '男', zh: '反响特别好！大家少花了不少通勤时间，工作与生活更容易找到平衡，离职率也降下来了。', pinyin: 'Fǎnxiǎng tèbié hǎo! Dàjiā shǎo huā le bùshǎo tōngqín shíjiān, gōngzuò yǔ shēnghuó gèng róngyì zhǎodào pínghéng, lízhílǜ yě jiàngxiàlai le.' },
        ],
        questionZh: '根据对话，弹性办公措施带来了什么变化？',
        questionPinyin: 'Gēnjù duìhuà, tánxìng bàngōng cuòshī dàilái le shénme biànhuà?',
        options: [
          { label: 'A', zh: '员工更容易平衡工作与生活', pinyin: 'Yuángōng gèng róngyì pínghéng gōngzuò yǔ shēnghuó' },
          { label: 'B', zh: '公司的离职率明显升高了', pinyin: 'Gōngsī de lízhílǜ míngxiǎn shēnggāo le' },
          { label: 'C', zh: '员工通勤时间变长了', pinyin: 'Yuángōng tōngqín shíjiān biàn cháng le' },
          { label: 'D', zh: '大部分人对措施不满意', pinyin: 'Dàbùfen rén duì cuòshī bù mǎnyì' },
        ],
        correctIndex: 0,
        explanationVi:
          'Các biện pháp (措施) làm việc linh hoạt giúp tiết kiệm thời gian đi lại, dễ cân bằng (平衡) công việc và cuộc sống hơn, tỷ lệ nghỉ việc giảm xuống.',
        relatedVocabIds: ['hsk5-0211', 'hsk5-0700', 'hsk5-0841'],
      },
      {
        id: 'h5-l9',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '今年高校毕业生就业形势竞争这么激烈，你表弟找到心仪的工作了吗？', pinyin: 'Jīnnián gāoxiào bìyèshēng jiùyè xíngshì jìngzhēng zhème jīliè, nǐ biǎodì zhǎodào xīnyí de gōngzuò le ma?' },
          { speaker: '女', zh: '他大三起就去新能源企业实习，积累了不少实操经验，上个月就已经拿到两家公司的录用通知了。', pinyin: 'Tā dàsān qǐ jiù qù xīn néngyuán qǐyè shíxí, jīlěi le bùshǎo shícāo jīngyàn, shàng ge yuè jiù yǐjīng nádào liǎng jiā gōngsī de lùyòng tōngzhī le.' },
        ],
        questionZh: '表弟为什么能顺利拿到录用通知？',
        questionPinyin: 'Biǎodì wèishénme néng shùnlì nádào lùyòng tōngzhī?',
        options: [
          { label: 'A', zh: '因为家人替他介绍了工作', pinyin: 'Yīnwèi jiārén tì tā jièshào le gōngzuò' },
          { label: 'B', zh: '因为今年就业市场没什么竞争', pinyin: 'Yīnwèi jīnnián jiùyè shìchǎng méi shénme jìngzhēng' },
          { label: 'C', zh: '因为提前实习积累了实践经验', pinyin: 'Yīnwèi tíqián shíxí jīlěi le shíjiàn jīngyàn' },
          { label: 'D', zh: '因为他同时学了三个专业', pinyin: 'Yīnwèi tā tóngshí xué le sān ge zhuānyè' },
        ],
        correctIndex: 2,
        explanationVi:
          'Em họ đi thực tập ở doanh nghiệp năng lượng mới từ năm ba đại học, tích lũy nhiều kinh nghiệm thực tế nên đã sớm nhận 2 thư tuyển dụng (录用通知).',
        relatedVocabIds: ['hsk5-0521', 'hsk5-0631', 'hsk5-0856'],
      },
      {
        id: 'h5-l10',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '你不是一直想换一辆新能源汽车吗？昨天去试驾感觉如何？', pinyin: 'Nǐ búshì yìzhí xiǎng huàn yí liàng xīn néngyuán qìchē ma? Zuótiān qù shìjià gǎnjué rúhé?' },
          { speaker: '男', zh: '智能驾驶辅助系统确实很省心，静音效果也不错，唯一让我犹豫的是长途充电是否方便。', pinyin: 'Zhìnéng jiàshǐ fǔzhù xìtǒng quèshí hěn shěngxīn, jìngyīn xiàoguǒ yě búcuò, wéiyī ràng wǒ yóuyù de shì chángtú chōngdiàn shìfǒu fāngbiàn.' },
        ],
        questionZh: '男的对这款车最顾虑的是什么？',
        questionPinyin: 'Nán de duì zhè kuǎn chē zuì gùlǜ de shì shénme?',
        options: [
          { label: 'A', zh: '车内噪音太大', pinyin: 'Chēnèi zàoyīn tài dà' },
          { label: 'B', zh: '驾驶系统不够智能', pinyin: 'Jiàshǐ xìtǒng búgòu zhìnéng' },
          { label: 'C', zh: '外观形状不好看', pinyin: 'Wàiguān xíngzhuàng bù hǎokàn' },
          { label: 'D', zh: '跑长途时充电是否方便', pinyin: 'Pǎo chángtú shí chōngdiàn shìfǒu fāngbiàn' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người nam khen hệ thống hỗ trợ lái (驾驶) và độ yên tĩnh, điều duy nhất (唯一) khiến anh do dự là sạc điện khi đi đường dài có tiện không.',
        relatedVocabIds: ['hsk5-0114', 'hsk5-0159', 'hsk5-0561'],
      },
      {
        id: 'h5-l11',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '同样是卖咖啡，街角那家小店价格不算低，可每天早上还是排长队，秘诀是什么？', pinyin: 'Tóngyàng shì mài kāfēi, jiējiǎo nà jiā xiǎodiàn jiàgé búsuàn dī, kě měitiān zǎoshang háishi pái chángduì, mìjué shì shénme?' },
          { speaker: '女', zh: '老板一直坚持选用优质咖啡豆，而且每季都会研发两款结合本地水果的特调，口碑就这么做起来了。', pinyin: 'Lǎobǎn yìzhí jiānchí xuǎnyòng yōuzhì kāfēidòu, érqiě měi jì dōu huì yánfā liǎng kuǎn jiéhé běndì shuǐguǒ de tètiáo, kǒubēi jiù zhème zuò qǐlái le.' },
        ],
        questionZh: '这家咖啡店受欢迎的原因是什么？',
        questionPinyin: 'Zhè jiā kāfēidiàn shòu huānyíng de yuányīn shì shénme?',
        options: [
          { label: 'A', zh: '原料优质且不断创新口味', pinyin: 'Yuánliào yōuzhì qiě búduàn chuàngxīn kǒuwèi' },
          { label: 'B', zh: '价格比其他咖啡店便宜一半', pinyin: 'Jiàgé bǐ qítā kāfēidiàn piányi yíbàn' },
          { label: 'C', zh: '店面非常宽敞高大', pinyin: 'Diànmiàn fēicháng kuānchang gāodà' },
          { label: 'D', zh: '只在晚上营业', pinyin: 'Zhǐ zài wǎnshang yíngyè' },
        ],
        correctIndex: 0,
        explanationVi:
          'Quán cà phê đông khách nhờ chọn hạt cà phê chất lượng cao (优质) và mỗi mùa đều sáng tạo món pha chế đặc biệt cùng trái cây địa phương.',
        relatedVocabIds: ['hsk5-0041', 'hsk5-0190', 'hsk5-0602'],
      },
      {
        id: 'h5-l12',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '刚搬进研究生宿舍，你跟室友相处得怎么样？', pinyin: 'Gāng bānjìn yánjiūshēng sùshè, nǐ gēn shìyǒu xiāngchǔ de zěnmeyàng?' },
          { speaker: '男', zh: '挺融洽的。我们一进来就约定好晚上十一点半熄灯，各自戴耳机听歌，互不打扰。', pinyin: 'Tǐng róngqià de. Wǒmen yì jìnlai jiù yuēdìng hǎo wǎnshang shíyī diǎn bàn xīdēng, gèzì dài ěrjī tīnggē, hù bù dǎrǎo.' },
          { speaker: '男', zh: '挺融洽的。我们一进来就约定好晚上十一点半熄灯，各自戴耳机听歌，互不打扰。', pinyin: 'Tǐng róngqià de. Wǒmen yí jìnlai jiù yuēdìng hǎo wǎnshang shíyī diǎn bàn xīdēng, gèzì dài ěrjī tīnggē, hù bù dǎrǎo.' },
        ],
        questionZh: '男的为什么和室友相处得很融洽？',
        questionPinyin: 'Nán de wèishénme hé shìyǒu xiāngchǔ de hěn róngqià?',
        options: [
          { label: 'A', zh: '他们原本就是高中同学', pinyin: 'Tāmen yuánběn jiùshì gāozhōng tóngxué' },
          { label: 'B', zh: '他们事先约定了作息和规矩', pinyin: 'Tāmen shìxiān yuēdìng le zuòxī hé guīju' },
          { label: 'C', zh: '他们平时很少回宿舍住', pinyin: 'Tāmen píngshí hěn shǎo huí sùshè zhù' },
          { label: 'D', zh: '宿舍每个人都有独立房间', pinyin: 'Sùshè měi ge rén dōu yǒu dúlì fángjiān' },
        ],
        correctIndex: 1,
        explanationVi:
          'Ngay khi dọn vào ký túc xá (宿舍), họ đã giao ước trước (约定好) 11h30 tắt đèn và đeo tai nghe để không làm phiền nhau.',
        relatedVocabIds: ['hsk5-0402', 'hsk5-1038', 'hsk5-1086'],
      },
      {
        id: 'h5-l13',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '你看新闻了吗？这栋百年老建筑的玻璃幕墙改造方案引起了不少争议。', pinyin: 'Nǐ kàn xīnwén le ma? Zhè dòng bǎinián lǎo jiànzhù de bōli mùqiáng gǎizào fāng\'àn yǐnqǐ le bùshǎo zhēngyì.' },
          { speaker: '女', zh: '我觉得改造应该尊重原有风貌，如果全换成现代玻璃，就失去了它作为城市历史象征的意义。', pinyin: 'Wǒ juéde gǎizào yīnggāi zūnzhòng yuányǒu fēngmào, rúguǒ quán huànchéng xiàndài bōli, jiù shīqù le tā zuòwéi chéngshì lìshǐ xiàngzhēng de yìyì.' },
        ],
        questionZh: '女的对老建筑改造方案持什么态度？',
        questionPinyin: 'Nǚ de duì lǎo jiànzhù gǎizào fāng\'àn chí shénme tàidù?',
        options: [
          { label: 'A', zh: '完全支持全玻璃设计', pinyin: 'Wánquán zhīchí quán bōli shèjì' },
          { label: 'B', zh: '建议直接拆除重建', pinyin: 'Jiànyì zhíjiē chāichú chóngjiàn' },
          { label: 'C', zh: '希望保留其原有历史风貌', pinyin: 'Xīwàng bǎoliú qí yuányǒu lìshǐ fēngmào' },
          { label: 'D', zh: '认为改造费用太高', pinyin: 'Rènwéi gǎizào fèiyòng tài gāo' },
        ],
        correctIndex: 2,
        explanationVi:
          'Người nữ cho rằng việc cải tạo cần tôn trọng diện mạo vốn có, nếu thay toàn bộ bằng kính (玻璃) sẽ mất đi ý nghĩa biểu tượng (象征) lịch sử của thành phố.',
        relatedVocabIds: ['hsk5-0027', 'hsk5-0071', 'hsk5-0339'],
      },
      {
        id: 'h5-l14',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '老师，我把这本管理学理论书背得滚瓜烂熟，可一到案例分析还是不知道怎么下笔。', pinyin: 'Lǎoshī, wǒ bǎ zhè běn guǎnlǐxué lǐlùnshū bèi de gǔnguālànshú, kě yí dào ànlì fēnxī háishi bù zhīdào zěnme xiàbǐ.' },
          { speaker: '男', zh: '光记概念远远不够，你得试着用理论去解释真实企业的成败，在实践里把知识用活。', pinyin: 'Guāng jì gàiniàn yuǎnyuǎn búgòu, nǐ děi shìzhe yòng lǐlùn qù jiěshì zhēnshí qǐyè de chéngbài, zài shíjiàn lǐ bǎ zhīshi yònghuó.' },
        ],
        questionZh: '老师给女的提了什么建议？',
        questionPinyin: 'Lǎoshī gěi nǚ de tí le shénme jiànyì?',
        options: [
          { label: 'A', zh: '多背几本管理学教材', pinyin: 'Duō bèi jǐ běn guǎnlǐxué jiàocái' },
          { label: 'B', zh: '放弃案例分析题', pinyin: 'Fàngqì ànlì fēnxītí' },
          { label: 'C', zh: '先去考一个证书', pinyin: 'Xiān qù kǎo yí ge zhèngshū' },
          { label: 'D', zh: '把理论和真实企业实践结合起来', pinyin: 'Bǎ lǐlùn hé zhēnshí qǐyè shíjiàn jiéhé qǐlái' },
        ],
        correctIndex: 3,
        explanationVi:
          'Thầy khuyên chỉ học thuộc khái niệm là chưa đủ, cần vận dụng lý thuyết (理论) để phân tích thành bại của doanh nghiệp thực tế.',
        relatedVocabIds: ['hsk5-0355', 'hsk5-0383', 'hsk5-0602'],
      },
      {
        id: 'h5-l15',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '今年夏天这条旅游线路的酒店房价怎么涨了这么多？', pinyin: 'Jīnnián xiàtiān zhè tiáo lǚyóu xiànlù de jiǔdiàn fángjià zěnme zhǎng le zhème duō?' },
          { speaker: '女', zh: '一部热播剧把当地的古镇带火了，暑假游客量翻了一番，供不应求，价格自然就涨上去了。', pinyin: 'Yí bù rèbōjù bǎ dāngdì de gǔzhèn dàihuǒ le, shǔjià yóukèliàng fān le yì fān, gōngbùyìngqiú, jiàgé zìrán jiù zhǎng shàngqù le.' },
        ],
        questionZh: '当地酒店涨价的主要原因是什么？',
        questionPinyin: 'Dāngdì jiǔdiàn zhǎngjià de zhǔyào yuányīn shì shénme?',
        options: [
          { label: 'A', zh: '酒店刚刚重新装修', pinyin: 'Jiǔdiàn gānggāng chóngxīn zhuāngxiū' },
          { label: 'B', zh: '热播剧带动游客暴增，供不应求', pinyin: 'Rèbōjù dàidòng yóukè bàozēng, gōngbùyìngqiú' },
          { label: 'C', zh: '当地交通路线封闭维修', pinyin: 'Dāngdì jiāotōng lùxiàn fēngbì wéixiū' },
          { label: 'D', zh: '政府统一上调了税率', pinyin: 'Zhèngfǔ tǒngyī shàngtiáo le shuìlǜ' },
        ],
        correctIndex: 1,
        explanationVi:
          'Một bộ phim ăn khách (热播剧) làm thị trấn cổ nổi tiếng, lượng du khách nghỉ hè tăng gấp đôi khiến cung không đủ cầu, giá phòng vì thế tăng vọt (涨).',
        relatedVocabIds: ['hsk5-0235', 'hsk5-0245', 'hsk5-1241'],
      },

      // ==================== HSK 5: READING (12) ====================
      // Part 1: Match Reply (4)
      {
        id: 'h5-r1',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '我们团队开发的新产品终于通过全部测试，下个月就能正式上线了！',
        promptPinyin: 'Wǒmen tuánduì kāifā de xīn chǎnpǐn zhōngyú tōngguò quánbù cèshì, xià ge yuè jiù néng zhèngshì shàngxiàn le!',
        options: [
          { label: 'A', zh: '太棒了！这半年的辛苦付出终于有了丰硕的成就。', pinyin: 'Tài bàng le! Zhè bànnián de xīnkǔ fùchū zhōngyú yǒu le fēngshuò de chéngjiù.' },
          { label: 'B', zh: '请问这双手套是用什么材料做的？', pinyin: 'Qǐngwèn zhè shuāng shǒutào shì yòng shénme cáiliào zuò de?' },
          { label: 'C', zh: '当年那场大雨淹了不少街道。', pinyin: 'Dāngnián nà chǎng dàyǔ yān le bùshǎo jiēdào.' },
          { label: 'D', zh: '宿舍楼下的大门十点半锁。', pinyin: 'Sùshèlóu xià de dàmén shí diǎn bàn suǒ.' },
        ],
        correctIndex: 0,
        explanationVi:
          'Trước tin vui sản phẩm mới (新产品) vượt qua toàn bộ kiểm thử và sắp ra mắt, đáp án A chúc mừng thành tựu (成就) sau nửa năm nỗ lực là phù hợp nhất.',
        relatedVocabIds: ['hsk5-0096', 'hsk5-0106', 'hsk5-0141'],
      },
      {
        id: 'h5-r2',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '你怎么看待人工智能对未来就业市场产生的影响？',
        promptPinyin: 'Nǐ zěnme kàndài réngōng zhìnéng duì wèilái jiùyè shìchǎng chǎnshēng de yǐngxiǎng?',
        options: [
          { label: 'A', zh: '我昨天悄悄把电脑系统升级了。', pinyin: 'Wǒ zuótiān qiāoqiāo bǎ diànnǎo xìtǒng shēngjí le.' },
          { label: 'B', zh: '它既会替代部分重复岗位，也会催生全新的职业方向。', pinyin: 'Tā jì huì tìdài bùfen chóngfù gǎngwèi, yě huì cuīshēng quánxīn de zhíyè fāngxiàng.' },
          { label: 'C', zh: '这座博物馆的建筑形状很独特。', pinyin: 'Zhè zuò bówùguǎn de jiànzhù xíngzhuàng hěn dútè.' },
          { label: 'D', zh: '我对花粉和海鲜都没有过敏反应。', pinyin: 'Wǒ duì huāfěn hé hǎixiān dōu méiyǒu guòmǐn fǎnyìng.' },
        ],
        correctIndex: 1,
        explanationVi:
          'Câu hỏi quan điểm về tác động của AI lên thị trường việc làm (就业市场); câu B phân tích hai mặt cân bằng (vừa thay thế công việc lặp lại, vừa tạo nghề mới).',
        relatedVocabIds: ['hsk5-0164', 'hsk5-0631', 'hsk5-0903'],
      },
      {
        id: 'h5-r3',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '读完这本深度报道集，你对现代新闻写作是不是有了新的理解？',
        promptPinyin: 'Dúwán zhè běn shēndù bàodàojí, nǐ duì xiàndài xīnwén xiězuò shìbushì yǒu le xīn de lǐjiě?',
        options: [
          { label: 'A', zh: '龙在中国传统文化里象征着吉祥。', pinyin: 'Lóng zài Zhōngguó chuántǒng wénhuà lǐ xiàngzhēngzhe jíxiáng.' },
          { label: 'B', zh: '下周二的演讲比赛推迟到周五了。', pinyin: 'Xià zhōu\'èr de yǎnjiǎng bǐsài tuīchí dào zhōuwǔ le.' },
          { label: 'C', zh: '确实，好的报道不仅要准确描述事实，更要挖掘背后的社会原因。', pinyin: 'Quèshí, hǎo de bàodào bùjǐn yào zhǔnquè miáoshù shìshí, gèng yào wājué bèihòu de shèhuì yuányīn.' },
          { label: 'D', zh: '这款玻璃杯保温效果出乎意料。', pinyin: 'Zhè kuǎn bōlibēi bǎowēn xiàoguǒ chūhūyìliào.' },
        ],
        correctIndex: 2,
        explanationVi:
          'Câu hỏi về nhận thức mới đối với báo chí chuyên sâu (深度报道); câu C trả lời sát chủ đề: bài báo hay không chỉ mô tả (描述) chính xác sự thật mà còn đào sâu nguyên nhân xã hội.',
        relatedVocabIds: ['hsk5-0031', 'hsk5-0037', 'hsk5-0771'],
      },
      {
        id: 'h5-r4',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '最近总觉得注意力很难集中，刷手机一刷就是两个小时，有什么办法改善吗？',
        promptPinyin: 'Zuìjìn zǒng juéde zhùyìlì hěn nán jízhōng, shuā shǒujī yì shuā jiùshì liǎng ge xiǎoshí, yǒu shénme bànfǎ gǎishàn ma?',
        options: [
          { label: 'A', zh: '我这台手机已经用了将近四年。', pinyin: 'Wǒ zhè tái shǒujī yǐjīng yòng le jiāngjìn sì nián.' },
          { label: 'B', zh: '电商促销期间快递速度会慢一些。', pinyin: 'Diànshāng cùxiāo qījiān kuàidì sùdù huì màn yìxiē.' },
          { label: 'C', zh: '那个时期的建筑风格非常高大宏伟。', pinyin: 'Nàge shíqī de jiànzhù fēnggé fēicháng gāodà hóngwěi.' },
          { label: 'D', zh: '不妨给自己设个专注时段，把非必要的消息提醒先关掉。', pinyin: 'Bùfáng gěi zìjǐ shè ge zhuānzhù shíduàn, bǎ fēibìyào de xiāoxi tíxǐng xiān guāndiào.' },
        ],
        correctIndex: 3,
        explanationVi:
          'Đáp lại lời nhờ tư vấn cách cải thiện mất tập trung do lướt điện thoại, câu D đưa ra lời khuyên cụ thể với 不妨 (chi bằng thử...).',
        relatedVocabIds: ['hsk5-0055', 'hsk5-0378', 'hsk5-0537'],
      },

      // Part 2: Fill in the Blank (4)
      {
        id: 'h5-r5',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这部作品细腻地___了普通家庭在时代变迁中的喜怒哀乐。',
        promptPinyin: 'Zhè bù zuòpǐn xìnì de ___ le pǔtōng jiātíng zài shídài biànqiān zhōng de xǐnù-āilè.',
        options: [
          { label: 'A', zh: '描述', pinyin: 'miáoshù' },
          { label: 'B', zh: '燃烧', pinyin: 'ránshāo' },
          { label: 'C', zh: '驾驶', pinyin: 'jiàshǐ' },
          { label: 'D', zh: '接待', pinyin: 'jiēdài' },
        ],
        correctIndex: 0,
        explanationVi:
          'Động từ 描述 (miêu tả, khắc họa) đi cùng trạng ngữ 细腻地 (tinh tế) rất chuẩn trong ngữ cảnh phê bình tác phẩm văn học/điện ảnh.',
        relatedVocabIds: ['hsk5-0771', 'hsk5-1012'],
      },
      {
        id: 'h5-r6',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '直到亲身经历过那次失败，他才真正___到团队沟通的重要性。',
        promptPinyin: 'Zhídào qīnshēn jīnglì guo nà cì shībài, tā cái zhēnzhèng ___ dào tuánduì gōutōng de zhòngyàoxìng.',
        options: [
          { label: 'A', zh: '象征', pinyin: 'xiàngzhēng' },
          { label: 'B', zh: '意识', pinyin: 'yìshí' },
          { label: 'C', zh: '构成', pinyin: 'gòuchéng' },
          { label: 'D', zh: '发表', pinyin: 'fābiǎo' },
        ],
        correctIndex: 1,
        explanationVi:
          'Cụm cố định 意识到 (nhận thức ra, ý thức được) kết hợp với 重要性 tạo nghĩa "mãi đến khi trải qua thất bại mới thực sự ý thức được tầm quan trọng...".',
        relatedVocabIds: ['hsk5-0420', 'hsk5-1157', 'hsk5-1366'],
      },
      {
        id: 'h5-r7',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '为了缓解交通拥堵，市政府出台了一系列鼓励公共交通出行的___。',
        promptPinyin: 'Wèile huǎnjiě jiāotōng yōngdǔ, shìzhèngfǔ chūtái le yí xìliè gǔlì gōnggòng jiāotōng chūxíng de ___.',
        options: [
          { label: 'A', zh: '形状', pinyin: 'xíngzhuàng' },
          { label: 'B', zh: '时期', pinyin: 'shíqī' },
          { label: 'C', zh: '措施', pinyin: 'cuòshī' },
          { label: 'D', zh: '宿舍', pinyin: 'sùshè' },
        ],
        correctIndex: 2,
        explanationVi:
          'Động từ 出台 (ban hành) kết hợp rất phổ biến với 措施 (biện pháp) hoặc 政策 (chính sách).',
        relatedVocabIds: ['hsk5-0211', 'hsk5-0503', 'hsk5-1494'],
      },
      {
        id: 'h5-r8',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '一款真正优秀的设计，往往在实用性与美感之间取得了恰到好处的___。',
        promptPinyin: 'Yì kuǎn zhēnzhèng yōuxiù de shèjì, wǎngwǎng zài shíyòngxìng yǔ měigǎn zhījiān qǔdé le qiàdào-hǎochù de ___.',
        options: [
          { label: 'A', zh: '过敏', pinyin: 'guòmǐn' },
          { label: 'B', zh: '成就', pinyin: 'chéngjiù' },
          { label: 'C', zh: '约定', pinyin: 'yuēdìng' },
          { label: 'D', zh: '平衡', pinyin: 'pínghéng' },
        ],
        correctIndex: 3,
        explanationVi:
          'Cụm cố định 在 A 与 B 之间取得平衡 (đạt được sự cân bằng giữa A và B): giữa tính thực dụng và thẩm mỹ.',
        relatedVocabIds: ['hsk5-0841', 'hsk5-0973', 'hsk5-1024'],
      },

      // Part 3: Reading Passages (4)
      {
        id: 'h5-r9',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '过去，人们习惯于阅读纸质书籍和深度长文；而如今，短视频与碎片化资讯占据了大量业余时间。碎片化阅读虽然能让人快速获取热点信息，但如果长期只依赖这种方式，思考容易停留在表面，缺乏系统性的知识框架。因此，每天抽出半小时进行深度阅读显得格外珍贵。',
        passagePinyin:
          'Guòqù, rénmen xíguànyú yuèdú zhǐzhì shūjí hé shēndù chángwén; ér rújīn, duǎnshìpín yǔ suìpiànhuà zīxùn zhànjù le dàliàng yèyú shíjiān. Suìpiànhuà yuèdú suīrán néng ràng rén kuàisù huòqǔ rèdiǎn xìnxī, dàn rúguǒ chángqī zhǐ yīlài zhè zhǒng fāngshì, sīkǎo róngyì tíngliú zài biǎomiàn, quēfá xìtǒngxìng de zhīshi kuàngjià. Yīncǐ, měitiān chōuchū bàn xiǎoshí jìnxíng shēndù yuèdú xiǎnde géwài zhēnguì.',
        promptZh: '作者认为长期只靠碎片化阅读会带来什么问题？',
        promptPinyin: 'Zuòzhě rènwéi chángqī zhǐ kào suìpiànhuà yuèdú huì dàilái shénme wèntí?',
        options: [
          { label: 'A', zh: '思考流于表面，难以形成系统知识', pinyin: 'Sīkǎo liúyú biǎomiàn, nányǐ xíngchéng xìtǒng zhīshi' },
          { label: 'B', zh: '无法及时了解社会热点新闻', pinyin: 'Wúfǎ jíshí liǎojiě shèhuì rèdiǎn xīnwén' },
          { label: 'C', zh: '导致纸质书籍彻底消失', pinyin: 'Dǎozhì zhǐzhì shūjí chèdǐ xiāoshī' },
          { label: 'D', zh: '让人每天多花很多阅读费用', pinyin: 'Ràng rén měitiān duō huā hěn duō yuèdú fèiyòng' },
        ],
        correctIndex: 0,
        explanationVi:
          'Đoạn văn chỉ rõ nếu lâu dài chỉ dựa vào đọc phân mảnh (碎片化阅读), tư duy dễ dừng ở bề mặt (停留在表面) và thiếu khung kiến thức hệ thống (缺乏系统性的知识框架).',
        relatedVocabIds: ['hsk5-0063', 'hsk5-0111', 'hsk5-0397'],
      },
      {
        id: 'h5-r10',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '“城市更新”并非简单地把老旧街区全部推倒重来，而是在保留历史脉络的基础上注入现代功能。不少城市将废弃的老厂房改造成创意园区、美术馆和社区书房，既守护了市民的集体记忆，又为周边带来了新的消费活力，体现了人文与发展的有机融合。',
        passagePinyin:
          '"Chéngshì gēngxīn" bìngfēi jiǎndān de bǎ lǎojiù jiēqū quánbù tuīdǎo chónglái, ér shì zài bǎoliú lìshǐ màiluò de jīchǔ shàng zhùrù xiàndài gōngnéng. Bùshǎo chéngshì jiāng fèiqì de lǎo chǎngfáng gǎizàochéng chuàngyì yuánqū, měishùguǎn hé shèqū shūfáng, jì shǒuhù le shìmín de jítǐ jìyì, yòu wèi zhōubiān dàilái le xīn de xiāofèi huólì, tǐxiàn le rénwén yǔ fāzhǎn de yǒujī rónghé.',
        promptZh: '把老厂房改造成创意园区体现了什么理念？',
        promptPinyin: 'Bǎ lǎo chǎngfáng gǎizàochéng chuàngyì yuánqū tǐxiàn le shénme lǐniàn?',
        options: [
          { label: 'A', zh: '老旧建筑应该尽快全部拆除', pinyin: 'Lǎojiù jiànzhù yīnggāi jǐnkuài quánbù chāichú' },
          { label: 'B', zh: '在传承历史记忆的同时赋予现代活力', pinyin: 'Zài chuánchéng lìshǐ jìyì de tóngshí fùyǔ xiàndài huólì' },
          { label: 'C', zh: '城市发展只需要重视商业利益', pinyin: 'Chéngshì fāzhǎn zhǐ xūyào zhòngshì shāngyè lìyì' },
          { label: 'D', zh: '美术馆只能建在偏远的工业区', pinyin: 'Měishùguǎn zhǐnéng jiàn zài piānyuǎn de gōngyèqū' },
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn văn nêu rõ bản chất "tái thiết đô thị" (城市更新) là giữ mạch lịch sử và ký ức tập thể đồng thời thổi luồng sinh khí, công năng hiện đại — thể hiện (体现) sự kết hợp hài hòa giữa nhân văn và phát triển.',
        relatedVocabIds: ['hsk5-0027', 'hsk5-0406', 'hsk5-0411'],
      },
      {
        id: 'h5-r11',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '一项针对职场人士的调查显示，超过六成受访者表示自己曾经历过“职业倦怠”。专家指出，造成倦怠的根源未必是工作量本身，而常常源于长期缺乏正向反馈与成长空间。学会设立阶段性小目标、定期复盘成就，并培养工作之外的兴趣爱好，都能有效缓解这种心理疲劳。',
        passagePinyin:
          'Yí xiàng zhēnduì zhíchǎng rénshì de diàochá xiǎnshì, chāoguò liùchéng shòufǎngzhě biǎoshì zìjǐ céng jīnglì guo "zhíyè juàndài". Zhuānjiā zhǐchū, zàochéng juàndài de gēnyuán wèibì shì gōngzuòliàng běnshēn, ér chángcháng yuányú chángqī quēfá zhèngxiàng fǎnkuì yǔ chéngzhǎng kōngjiān. Xuéhuì shèlì jiēduànxìng xiǎo mùbiāo, dìngqī fùpán chéngjiù, bìng péiyǎng gōngzuò zhīwài de xìngqù àihào, dōu néng yǒuxiào huǎnjiě zhè zhǒng xīnlǐ píláo.',
        promptZh: '根据专家观点，“职业倦怠”常常是由什么引起的？',
        promptPinyin: 'Gēnjù zhuānjiā guāndiǎn, "zhíyè juàndài" chángcháng shì yóu shénme yǐnqǐ de?',
        options: [
          { label: 'A', zh: '公司人数规模太小', pinyin: 'Gōngsī rénshù guīmó tài xiǎo' },
          { label: 'B', zh: '员工业余爱好过于丰富', pinyin: 'Yuángōng yèyú àihào guòyú fēngfù' },
          { label: 'C', zh: '长期缺少正向反馈和成长空间', pinyin: 'Chángqī quēshǎo zhèngxiàng fǎnkuì hé chéngzhǎng kōngjiān' },
          { label: 'D', zh: '每天工作时间不够长', pinyin: 'Měitiān gōngzuò shíjiān búgòu cháng' },
        ],
        correctIndex: 2,
        explanationVi:
          'Chuyên gia chỉ ra gốc rễ gây kiệt sức nghề nghiệp (职业倦怠) thường đến từ việc lâu dài thiếu phản hồi tích cực và không gian phát triển (缺乏正向反馈与成长空间).',
        relatedVocabIds: ['hsk5-0098', 'hsk5-0111', 'hsk5-0141'],
      },
      {
        id: 'h5-r12',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '在跨文化交流中，语言障碍往往只是最表层的挑战，更微妙的差异隐藏在表达习惯与礼仪细节里。例如，有些文化推崇直截了当的沟通方式，而另一些文化则倾向于委婉含蓄地表达不同意见。如果缺乏跨文化意识，就很容易把对方的礼貌误解为冷淡，或者把坦率当成不尊重。',
        passagePinyin:
          'Zài kuàwénhuà jiāoliú zhōng, yǔyán zhàng\'ài wǎngwǎng zhǐshì zuì biǎocéng de tiǎozhàn, gèng wēimiào de chāyì yǐncáng zài biǎodá xíguàn yǔ lǐyí xìjié lǐ. Lìrú, yǒuxiē wénhuà tuīchóng zhíjié-liǎodàng de gōutōng fāngshì, ér lìng yìxiē wénhuà zé qīngxiàngyú wěiwǎn hánxù de biǎodá bùtóng yìjiàn. Rúguǒ quēfá kuàwénhuà yìshí, jiù hěn róngyì bǎ duìfāng de lǐmào wùjiě wéi lěngdàn, huòzhě bǎ tǎnshuài dàngchéng bù zūnzhòng.',
        promptZh: '这段话最适合用来说明以下哪个观点？',
        promptPinyin: 'Zhè duàn huà zuì shìhé yònglái shuōmíng yǐxià nǎge guāndiǎn?',
        options: [
          { label: 'A', zh: '学好外语就能避免一切误解', pinyin: 'Xuéhǎo wàiyǔ jiù néng bìmiǎn yíqiè wùjiě' },
          { label: 'B', zh: '所有文化都喜欢直截了当的表达', pinyin: 'Suǒyǒu wénhuà dōu xǐhuan zhíjié-liǎodàng de biǎodá' },
          { label: 'C', zh: '跨文化交流时不必在意礼仪细节', pinyin: 'Kuàwénhuà jiāoliú shí búbì zàiyì lǐyí xìjié' },
          { label: 'D', zh: '理解文化表达差异有助于减少沟通误解', pinyin: 'Lǐjiě wénhuà biǎodá chāyì yǒuzhùyú jiǎnshǎo gōutōng wùjiě' },
        ],
        correctIndex: 3,
        explanationVi:
          'Đoạn văn chỉ ra rào cản ngôn ngữ mới chỉ là lớp bề mặt; cần có ý thức liên văn hóa (跨文化意识) để hiểu sự khác biệt giữa cách nói thẳng thắn và uyển chuyển, qua đó tránh hiểu lầm.',
        relatedVocabIds: ['hsk5-1414', 'hsk5-0062', 'hsk5-0251'],
      },

      // ==================== HSK 5: WRITING (8) ====================
      // Part 1: Reorder (5)
      {
        id: 'h5-w1',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 与其...不如...)',
        tokens: ['不如', '踏踏实实行动', '抱怨环境', '与其'],
        correctSentence: '与其抱怨环境，不如踏踏实实行动。',
        pinyin: 'Yǔqí bàoyuàn huánjìng, bùrú tātashíshí xíngdòng.',
        explanationVi:
          'Cấu trúc so sánh chọn lựa: 与其 + A (bỏ qua: 抱怨环境), 不如 + B (chọn: 踏踏实实行动) = "Thà bắt tay hành động nghiêm túc còn hơn là phàn nàn hoàn cảnh."',
        relatedVocabIds: ['hsk5-0035', 'hsk5-1021', 'hsk5-1288'],
      },
      {
        id: 'h5-w2',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 随着...)',
        tokens: ['迅速发展', '人们的生活方式', '电商行业的', '发生了很大变化', '随着'],
        correctSentence: '随着电商行业的迅速发展，人们的生活方式发生了很大变化。',
        pinyin: 'Suízhe diànshāng hángyè de xùnsù fāzhǎn, rénmen de shēnghuó fāngshì fāshēng le hěn dà biànhuà.',
        explanationVi:
          'Cấu trúc điều kiện song hành: 随着 + cụm danh từ biến đổi (电商行业的迅速发展), mệnh đề kết quả (人们的生活方式发生了很大变化).',
        relatedVocabIds: ['hsk5-0281', 'hsk5-0468', 'hsk5-1319'],
      },
      {
        id: 'h5-w3',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 不仅没有...反而...)',
        tokens: ['这次失败', '让他', '更加成熟', '不仅没有', '打倒他', '反而'],
        correctSentence: '这次失败不仅没有打倒他，反而让他更加成熟。',
        pinyin: 'Zhè cì shībài bùjǐn méiyǒu dǎdǎo tā, fǎn\'ér ràng tā gèngjiā chéngshú.',
        explanationVi:
          'Cấu trúc chuyển ngoặt đối lập mạnh: Chủ ngữ (这次失败) + 不仅没有 + A (打倒他), 反而 + B (让他更加成熟) = "Thất bại này không những không quật ngã anh ấy mà trái lại còn khiến anh chín chắn hơn."',
        relatedVocabIds: ['hsk5-0148', 'hsk5-0331'],
      },
      {
        id: 'h5-w4',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 既...又...)',
        tokens: ['注重理论学习', '大学教育', '实践能力', '既要', '又要培养'],
        correctSentence: '大学教育既要注重理论学习，又要培养实践能力。',
        pinyin: 'Dàxué jiàoyù jì yào zhùzhòng lǐlùn xuéxí, yòu yào péiyǎng shíjiàn nénglì.',
        explanationVi:
          'Cấu trúc song hành 既要...又要...: "Giáo dục đại học vừa cần chú trọng học lý thuyết, vừa cần bồi dưỡng năng lực thực hành."',
        relatedVocabIds: ['hsk5-0701', 'hsk5-0818', 'hsk5-1013'],
      },
      {
        id: 'h5-w5',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 对...来说)',
        tokens: ['优质的服务', '赢得口碑的关键', '是', '对一家企业来说'],
        correctSentence: '对一家企业来说，优质的服务是赢得口碑的关键。',
        pinyin: 'Duì yì jiā qǐyè láishuō, yōuzhì de fúwù shì yíngdé kǒubēi de guānjiàn.',
        explanationVi:
          'Cấu trúc nêu góc độ đối tượng: 对 + danh từ + 来说 (对一家企业来说), Chủ ngữ (优质的服务) + 是 + Vị ngữ (赢得口碑的关键).',
        relatedVocabIds: ['hsk5-0856', 'hsk5-1401'],
      },

      // Part 2: Writing Cloze (3)
      {
        id: 'h5-w6',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '细节往往最能',
        sentenceAfter: '一个人的专业素养。',
        targetPinyin: 'tǐxiàn',
        hintVi: 'thể hiện, phản ánh',
        correctHanzi: '体现',
        quickChoices: ['体现', '实现', '发现', '表现'],
        explanationVi:
          '体现 (tǐxiàn) = thể hiện ra (một phẩm chất/tinh thần/giá trị trừu tượng thông qua chi tiết cụ thể). 表现 thường nhấn mạnh thái độ/màn trình diễn bên ngoài.',
        relatedVocabIds: ['hsk5-1121', 'hsk5-0400', 'hsk5-1227'],
      },
      {
        id: 'h5-w7',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '面对突发状况，管理部门迅速采取了有效的应对',
        sentenceAfter: '。',
        targetPinyin: 'cuòshī',
        hintVi: 'biện pháp',
        correctHanzi: '措施',
        quickChoices: ['设施', '措施', '实施', '施工'],
        explanationVi:
          '采取措施 (cǎiqǔ cuòshī) là cụm kết hợp kinh điển nghĩa là "áp dụng biện pháp". 设施 = cơ sở vật chất, 实施 = thi hành.',
        relatedVocabIds: ['hsk5-0211', 'hsk5-0086', 'hsk5-1319'],
      },
      {
        id: 'h5-w8',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '白鸽在许多文化中都',
        sentenceAfter: '着和平与希望。',
        targetPinyin: 'xiàngzhēng',
        hintVi: 'tượng trưng cho',
        correctHanzi: '象征',
        quickChoices: ['特征', '印象', '象征', '现象'],
        explanationVi:
          '象征 (xiàngzhēng) là động từ/danh từ "tượng trưng cho". 特征 (đặc trưng) và 现象 (hiện tượng) là danh từ, không dùng với 着.',
        relatedVocabIds: ['hsk5-1261', 'hsk5-0012'],
      },
    ],
  },

  // ============================================================================
  // HSK 6 MOCK EXAM (35 questions: 15 Listening [6 TF + 9 MCQ], 12 Reading [4 match + 4 fill + 4 passage], 8 Writing [5 reorder + 3 cloze])
  // ============================================================================
  {
    id: 'hsk6-mock-1',
    level: '6',
    number: 1,
    titleVi: 'Đề chuẩn HSK 6 · Đọc sâu & Nghị luận',
    subtitleVi: 'Phân tích xã hội, di sản văn hóa, khoa học & tư duy phản biện',
    difficultyVi: 'Trung-Cao cấp (C1)',
    timeLimitMinutes: 50,
    passingScore: 180,
    questions: [
      // ==================== HSK 6: LISTENING (15) ====================
      // Part 1: Listening True/False (6)
      {
        id: 'h6-l1',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '非物质文化遗产的传承不能只靠博物馆里的静态陈列，更需要将其自然融入当代人的日常生活。',
        audioPinyin: 'Fēiwùzhì wénhuà yíchǎn de chuánchéng bù néng zhǐ kào bówùguǎn lǐ de jìngtài chénliè, gèng xūyào jiāng qí zìrán róngrù dāngdàirén de rìcháng shēnghuó.',
        statementZh: '说话人认为非遗传承应当贴近现代人的日常生活。',
        statementPinyin: 'Shuōhuàrén rènwéi fēiyí chuánchéng yīngdāng tiējìn xiàndàirén de rìcháng shēnghuó.',
        correct: true,
        explanationVi:
          'Bài nghe nhấn mạnh việc kế thừa di sản văn hóa phi vật thể (传承) không thể chỉ trưng bày tĩnh trong bảo tàng mà cần hòa nhập tự nhiên vào đời sống đương đại.',
        relatedVocabIds: ['hsk6-0201', 'hsk6-0269', 'hsk6-1116'],
      },
      {
        id: 'h6-l2',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '在签署长期投资协议之前，法务团队对潜在风险进行了全面评估，最终决定暂缓该项目落地。',
        audioPinyin: 'Zài qiānshǔ chángqī tóuzī xiéyì zhīqián, fǎwù tuánduì duì qiánzài fēngxiǎn jìnxíng le quánmiàn pínggū, zuìzhōng juédìng zànhuǎn gāi xiàngmù luòdì.',
        statementZh: '经过评估后，公司已经正式启动了这个投资项目。',
        statementPinyin: 'Jīngguò pínggū hòu, gōngsī yǐjīng zhèngshì qǐdòng le zhège tóuzī xiàngmù.',
        correct: false,
        explanationVi:
          'Sau khi đánh giá (评估) rủi ro tiềm ẩn, đội pháp chế quyết định tạm hoãn triển khai dự án (暂缓该项目落地), trái ngược với nhận định "đã chính thức khởi động".',
        relatedVocabIds: ['hsk6-0881', 'hsk6-1001', 'hsk6-1020'],
      },
      {
        id: 'h6-l3',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '新修订的食品安全法规对虚假宣传加大了处罚幅度，旨在更有效地保障消费者权益。',
        audioPinyin: 'Xīn xiūdìng de shípǐn ānquán fǎguī duì xūjiǎ xuānchuán jiādà le chǔfá fúdù, zhǐzài gèng yǒuxiào de bǎozhàng xiāofèizhě quányì.',
        statementZh: '新法规对虚假宣传的处罚比以往更严格。',
        statementPinyin: 'Xīn fǎguī duì xūjiǎ xuānchuán de chǔfá bǐ yǐwǎng gèng yángé.',
        correct: true,
        explanationVi:
          'Quy định an toàn thực phẩm mới sửa đổi (修订的法规) đã tăng mức xử phạt (加大处罚幅度) đối với quảng cáo gian dối, nghĩa là nghiêm khắc hơn trước đây (以往).',
        relatedVocabIds: ['hsk6-0026', 'hsk6-0197', 'hsk6-0361'],
      },
      {
        id: 'h6-l4',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '尽管这款高端智能手表的售价相当昂贵，但凭借精准的健康监测功能，上市首月成交量仍远超预期。',
        audioPinyin: 'Jǐnguǎn zhè kuǎn gāoduān zhìnéng shǒubiǎo de shòujià xiāngdāng ángguì, dàn píngjiè jīngzhǔn de jiànkāng jiāncè gōngnéng, shàngshì shǒuyuè chéngjiāoliàng réng yuǎnchāo yùqī.',
        statementZh: '因为价格昂贵，这款手表上市后销量很惨淡。',
        statementPinyin: 'Yīnwèi jiàgé ángguì, zhè kuǎn shǒubiǎo shàngshì hòu xiāoliàng hěn cǎndàn.',
        correct: false,
        explanationVi:
          'Dù giá khá đắt đỏ (昂贵), nhờ chức năng theo dõi sức khỏe chuẩn xác (精准) nên lượng giao dịch (成交量) tháng đầu vẫn vượt xa kỳ vọng, trái ngược với "doanh số ảm đạm".',
        relatedVocabIds: ['hsk6-0005', 'hsk6-0161', 'hsk6-0433'],
      },
      {
        id: 'h6-l5',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '这部纪录片避开了宏大叙事的套路，转而从普通手艺人的日常切入，反而让观众产生了更浓厚的共鸣。',
        audioPinyin: 'Zhè bù jìlùpiàn bìkāi le hóngdà xùshì de tàolù, zhuǎn\'ér cóng pǔtōng shǒuyìrén de rìcháng qiērù, fǎn\'ér ràng guānzhòng chǎnshēng le gèng nónghòu de gòngmíng.',
        statementZh: '这部纪录片聚焦普通手艺人，赢得了观众的强烈共鸣。',
        statementPinyin: 'Zhè bù jìlùpiàn jùjiāo pǔtōng shǒuyìrén, yíngdé le guānzhòng de qiángliè gòngmíng.',
        correct: true,
        explanationVi:
          'Phim tài liệu tránh lối kể chuyện vĩ mô quen thuộc, đi từ đời thường của nghệ nhân bình dị, nhờ đó tạo sự đồng cảm sâu đậm (浓厚的共鸣), đúng với nhận định.',
        relatedVocabIds: ['hsk6-0282', 'hsk6-0550', 'hsk6-0961'],
      },
      {
        id: 'h6-l6',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '面对突如其来的台风灾害，沿海多个渔村迅速启动邻里互助机制，成功在狂风登陆前转移了全部留守老人。',
        audioPinyin: 'Miànduì tūrúqílái de táifēng zāihài, yánhǎi duō ge yúcūn xùnsù qǐdòng línlǐ hùzhù jīzhì, chénggōng zài kuángfēng dēnglù qián zhuǎnyí le quánbù liúshǒu lǎorén.',
        statementZh: '台风登陆以后，村民们才开始转移老人。',
        statementPinyin: 'Táifēng dēnglù yǐhòu, cūnmínmen cái kāishǐ zhuǎnyí lǎorén.',
        correct: false,
        explanationVi:
          'Các làng chài đã kích hoạt cơ chế tương trợ (互助) và di dời xong toàn bộ người già TRƯỚC khi gió bão đổ bộ (狂风登陆前), không phải sau khi đổ bộ.',
        relatedVocabIds: ['hsk6-0561', 'hsk6-0614', 'hsk6-1020'],
      },

      // Part 2: Listening MCQ (9)
      {
        id: 'h6-l7',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '这次去江南古村考察，我发现当地的特色民宿发展得特别成熟，几乎家家爆满。', pinyin: 'Zhè cì qù Jiāngnán gǔcūn kǎochá, wǒ fāxiàn dāngdì de tèsè mínsù fāzhǎn de tèbié chéngshú, jīhū jiājiā bàomǎn.' },
          { speaker: '女', zh: '确实，不过我在调研中也注意到，部分民宿盲目追求网红视觉效果，却忽略了隔音和卫生等基本体验，长远来看恐难留住回头客。', pinyin: 'Quèshí, búguò wǒ zài diàoyán zhōng yě zhùyì dào, bùfen mínsù mángmù zhuīqiú wǎnghóng shìjué xiàoguǒ, què hūlüè le géyīn hé wèishēng děng jīběn tǐyàn, chángyuǎn láikàn kǒng nán liúzhù huítóukè.' },
        ],
        questionZh: '女的对当地部分民宿提出了什么担忧？',
        questionPinyin: 'Nǚ de duì dāngdì bùfen mínsù tíchū le shénme dānyōu?',
        options: [
          { label: 'A', zh: '客流量太少，难以盈利', pinyin: 'Kèliúliàng tài shǎo, nányǐ yínglì' },
          { label: 'B', zh: '过度注重视觉包装而忽视基础体验', pinyin: 'Guòdù zhùzhòng shìjué bāozhuāng ér hūshì jīchǔ tǐyàn' },
          { label: 'C', zh: '古村交通不便，游人无法到达', pinyin: 'Gǔcūn jiāotōng búbiàn, yóurén wúfǎ dàodá' },
          { label: 'D', zh: '房价定得太低，导致恶性竞争', pinyin: 'Fángjià dìng de tài dī, dǎozhì èxìng jìngzhēng' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người nữ lo ngại một số homestay (民宿) chạy theo hiệu ứng thị giác (视觉效果) kiểu mạng xã hội mà bỏ qua trải nghiệm cơ bản như cách âm và vệ sinh, khó giữ khách quay lại.',
        relatedVocabIds: ['hsk6-0264', 'hsk6-0557', 'hsk6-0587'],
      },
      {
        id: 'h6-l8',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '您刚才在专题讲座里提到，数字货币的普及将深刻改变跨境结算格局，能具体说说吗？', pinyin: 'Nín gāngcái zài zhuāntí jiǎngzuò lǐ tídào, shùzì huòbì de pǔjí jiāng shēnkè gǎibiàn kuàjìng jiésuàn géjú, néng jùtǐ shuōshuo ma?' },
          { speaker: '男', zh: '以往跨国转账往往需要经过多层中介银行，耗时数日且手续费不菲；而借助分布式账本技术，结算周期可大幅缩短，透明度也显著提升。', pinyin: 'Yǐwǎng kuàguó zhuǎnzhàng wǎngwǎng xūyào jīngguò duōcéng zhōngjiè yínháng, hàoshí shùrì qiě shǒuxùfèi bùfěi; ér jièzhù fēnbùshì zhàngběn jìshù, jiésuàn zhōuqī kě dàfú suōduǎn, tòumíngdù yě xiǎnzhù tíshēng.' },
        ],
        questionZh: '与以往相比，新技术在跨境结算方面有什么优势？',
        questionPinyin: 'Yǔ yǐwǎng xiāngbǐ, xīn jìshù zài kuàjìng jiésuàn fāngmiàn yǒu shénme yōushì?',
        options: [
          { label: 'A', zh: '缩短结算周期并提高透明度', pinyin: 'Suōduǎn jiésuàn zhōuqī bìng tígāo tòumíngdù' },
          { label: 'B', zh: '增加中介银行的审批环节', pinyin: 'Zēngjiā zhōngjiè yínháng de shěnpī huánjié' },
          { label: 'C', zh: '完全取消所有金融监管法规', pinyin: 'Wánquán qǔxiāo suǒyǒu jīnróng jiānguǎn fǎguī' },
          { label: 'D', zh: '仅适用于个人小额旅游消费', pinyin: 'Jǐn shìyòngyú gèrén xiǎo\'é lǚyóu xiāofèi' },
        ],
        correctIndex: 0,
        explanationVi:
          'So với trước đây (以往) phải qua nhiều ngân hàng trung gian tốn thời gian và phí cao, công nghệ mới rút ngắn chu kỳ thanh toán (缩短结算周期) và tăng tính minh bạch (提升透明度).',
        relatedVocabIds: ['hsk6-0249', 'hsk6-0601', 'hsk6-0699'],
      },
      {
        id: 'h6-l9',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '老陈，你这部反映海洋生态保护的剧本终于入选国家艺术基金资助名单了，恭喜啊！', pinyin: 'Lǎo Chén, nǐ zhè bù fǎnyìng hǎiyáng shēngtài bǎohù de jùběn zhōngyú rùxuǎn guójiā yìshù jījīn zīzhù míngdān le, gōngxǐ a!' },
          { speaker: '女', zh: '谢谢！其实这个题材比较冷门，起初连我自己都没底，好在几位海洋学者给予了极大鼓舞，还带我出海采风了两次。', pinyin: 'Xièxie! Qíshí zhège tícái bǐjiào lěngmén, qǐchū lián wǒ zìjǐ dōu méi dǐ, hǎozài jǐ wèi hǎiyáng xuézhě jǐyǔ le jídà gǔwǔ, hái dài wǒ chūhǎi cǎifēng le liǎng cì.' },
        ],
        questionZh: '关于这部入选的剧本，下面哪项符合对话内容？',
        questionPinyin: 'Guānyú zhè bù rùxuǎn de jùběn, xiàmiàn nǎ xiàng fúhé duìhuà nèiróng?',
        options: [
          { label: 'A', zh: '它的题材在市场上非常热门', pinyin: 'Tā de tícái zài shìchǎng shàng fēicháng rèmén' },
          { label: 'B', zh: '作者全程在书房闭门创作', pinyin: 'Zuòzhě quánchéng zài shūfáng bìmén chuàngzuò' },
          { label: 'C', zh: '创作过程中获得了海洋学者的支持', pinyin: 'Chuàngzuò guòchéng zhōng huòdé le hǎiyáng xuézhě de zhīchí' },
          { label: 'D', zh: '该项目最终未能通过评审', pinyin: 'Gāi xiàngmù zuìzhōng wèinéng tōngguò píngshěn' },
        ],
        correctIndex: 2,
        explanationVi:
          'Đề tài (题材) ban đầu khá kén người xem nhưng tác giả được các học giả hải dương khích lệ (鼓舞) và đưa ra biển thực tế 2 lần nên kịch bản đã trúng tuyển (入选).',
        relatedVocabIds: ['hsk6-0282', 'hsk6-0446', 'hsk6-0481'],
      },
      {
        id: 'h6-l10',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '听说总部打算把那批建于上世纪七十年代的旧仓库全部拆除，改建成商业综合体？', pinyin: 'Tīngshuō zǒngbù dǎsuàn bǎ nà pī jiànyú shàng shìjì qīshí niándài de jiù cāngkù quánbù chāichú, gǎijiànchéng shāngyè zōnghéti?' },
          { speaker: '男', zh: '原本确实有这个设想，但市规划局实地勘察后认为红砖墙壁保存完好，具有工业建筑价值，因此改成了保留外立面、改造内部空间的方案。', pinyin: 'Yuánběn quèshí yǒu zhège shèxiǎng, dàn shì guīhuàjú shídì kānchá hòu rènwéi hóngzhuān qiángbì bǎocún wánhǎo, jùyǒu gōngyè jiànzhù jiàzhí, yīncǐ gǎichéng le bǎoliú wàilìmiàn, gǎizào nèibù kōngjiān de fāng\'àn.' },
        ],
        questionZh: '旧仓库最终将如何处理？',
        questionPinyin: 'Jiù cāngkù zuìzhōng jiāng rúhé chǔlǐ?',
        options: [
          { label: 'A', zh: '全部推倒重建为写字楼', pinyin: 'Quánbù tuīdǎo chóngjiàn wéi xiězìlóu' },
          { label: 'B', zh: '原封不动地继续当作仓库', pinyin: 'Yuánfēng-búdòng de jìxù dàngzuò cāngkù' },
          { label: 'C', zh: '暂时闲置等待明年表决', pinyin: 'Zànshí xiánzhì děngdài míngnián biǎojué' },
          { label: 'D', zh: '保留原有外墙并改造内部空间', pinyin: 'Bǎoliú yuányǒu wàiqiáng bìng gǎizào nèibù kōngjiān' },
        ],
        correctIndex: 3,
        explanationVi:
          'Dự kiến ban đầu (设想) là tháo dỡ (拆除), nhưng vì tường gạch đỏ (墙壁) còn nguyên vẹn và có giá trị kiến trúc nên phương án cuối là giữ lại mặt ngoài và cải tạo không gian bên trong.',
        relatedVocabIds: ['hsk6-0109', 'hsk6-0121', 'hsk6-0415'],
      },
      {
        id: 'h6-l11',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '你刚才在评审会上夸奖了林夕的方案，可后来又暗示她核心假设过于乐观，她好像有点儿困惑。', pinyin: 'Nǐ gāngcái zài píngshěnhuì shàng kuājiǎng le Lín Xī de fāng\'àn, kě hòulái yòu ànshì tā héxīn jiǎshè guòyú lèguān, tā hǎoxiàng yǒudiǎnr kùnhuò.' },
          { speaker: '女', zh: '我不想在众人面前直接否定她的心血，打算散会后单独找她逐条剖析数据，帮她把漏洞补齐。', pinyin: 'Wǒ bù xiǎng zài zhòngrén miànqián zhíjiē fǒudìng tā de xīnxuè, dǎsuàn sànhuì hòu dāndú zhǎo tā zhútiáo pōuxī shùjù, bāng tā bǎ lòudòng bǔqí.' },
        ],
        questionZh: '女的为什么不在会上直接指出所有漏洞？',
        questionPinyin: 'Nǚ de wèishénme bú zài huì shàng zhíjiē zhǐchū suǒyǒu lòudòng?',
        options: [
          { label: 'A', zh: '想照顾林夕的面子，会后再单独帮她完善', pinyin: 'Xiǎng zhàogù Lín Xī de miànzi, huìhòu zài dāndú bāng tā wánshàn' },
          { label: 'B', zh: '她自己也没看懂方案中的数据', pinyin: 'Tā zìjǐ yě méi kàndǒng fāng\'àn zhōng de shùjù' },
          { label: 'C', zh: '会议时间不够，没来得及发言', pinyin: 'Huìyì shíjiān búgòu, méi láidejí fāyán' },
          { label: 'D', zh: '她认为那些漏洞完全无关紧要', pinyin: 'Tā rènwéi nàxiē lòudòng wánquán wúguān-jǐnyào' },
        ],
        correctIndex: 0,
        explanationVi:
          'Người nữ khen ngợi (夸奖) và chỉ hàm ý nhắc nhở (暗示) trong cuộc họp vì không muốn phủ nhận thẳng tâm huyết của đồng nghiệp trước đám đông, dự định gặp riêng sau cuộc họp để giúp vá lỗ hổng.',
        relatedVocabIds: ['hsk6-0004', 'hsk6-0542', 'hsk6-0638'],
      },
      {
        id: 'h6-l12',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '这支海洋科考队在深海海域发现了一种前所未见的发光生物，据说开创了深海生态研究的新方向。', pinyin: 'Zhè zhī hǎiyáng kēkǎoduì zài shēnhǎi hǎiyù fāxiàn le yì zhǒng qiánsuǒwèijiàn de fāguāng shēngwù, jùshuō kāichuàng le shēnhǎi shēngtài yánjiū de xīn fāngxiàng.' },
          { speaker: '男', zh: '最难得的是，他们在极端高压环境下完成了原地采样，避免了把生物带回海面后因减压死亡的难题。', pinyin: 'Zuì nándé de shì, tāmen zài jíduān gāoyā huánjìng xià wánchéng le yuándì cǎiyàng, bìmiǎn le bǎ shēngwù dàihuí hǎimiàn hòu yīn jiǎnyā sǐwáng de nántí.' },
        ],
        questionZh: '男的认为这次深海科考最难得之处在于什么？',
        questionPinyin: 'Nán de rènwéi zhè cì shēnhǎi kēkǎo zuì nándé zhī chù zàiyú shénme?',
        options: [
          { label: 'A', zh: '发现过程只用了不到一天时间', pinyin: 'Fāxiàn guòchéng zhǐ yòng le búdào yì tiān shíjiān' },
          { label: 'B', zh: '在深海高压下原地采样，避免了生物减压死亡', pinyin: 'Zài shēnhǎi gāoyā xià yuándì cǎiyàng, bìmiǎn le shēngwù jiǎnyā sǐwáng' },
          { label: 'C', zh: '科考经费比以往节省了一半', pinyin: 'Kēkǎo jīngfèi bǐ yǐwǎng jiéshěng le yíbàn' },
          { label: 'D', zh: '拍摄了大量高清海底风景照', pinyin: 'Pāishè le dàliàng gāoqīng hǎidǐ fēngjǐngzhào' },
        ],
        correctIndex: 1,
        explanationVi:
          'Điểm đáng quý nhất (最难得的是) là lấy mẫu tại chỗ dưới áp suất cực lớn ở vùng biển sâu (海域), tránh việc sinh vật chết (死亡) do giảm áp khi đưa lên mặt nước.',
        relatedVocabIds: ['hsk6-0354', 'hsk6-0520', 'hsk6-0521'],
      },
      {
        id: 'h6-l13',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '这场户外音乐节原定七点开演，可刚才突然打雷下起阵雨，观众情绪都挺焦躁的。', pinyin: 'Zhè chǎng hùwài yīnyuèjié yuándìng qī diǎn kāiyǎn, kě gāngcái tūrán dǎléi xiàqǐ zhènyǔ, guānzhòng qíngxù dōu tǐng jiāozào de.' },
          { speaker: '女', zh: '主办方反应倒是很及时，不仅免费发放了雨衣和热姜茶，还请乐队先在雨棚下即兴弹唱，现场气氛一下就缓和了。', pinyin: 'Zhǔbànfāng fǎnyìng dàoshì hěn jíshí, bùjǐn miǎnfèi fāfàng le yǔyī hé rè jiāngchá, hái qǐng yuèduì xiān zài yǔpéng xià jíxìng tánchàng, xiànchǎng qìfēn yíxià jiù huǎnhé le.' },
        ],
        questionZh: '面对突发阵雨，主办方采取了什么应对方式？',
        questionPinyin: 'Miànduì tūfā zhènyǔ, zhǔbànfāng cǎiqǔ le shénme yìngduì fāngshì?',
        options: [
          { label: 'A', zh: '宣布音乐节直接取消并退票', pinyin: 'Xuānbù yīnyuèjié zhíjiē qǔxiāo bìng tuìpiào' },
          { label: 'B', zh: '要求所有观众在原地耐心干等', pinyin: 'Yāoqiú suǒyǒu guānzhòng zài yuándì nàixīn gānděng' },
          { label: 'C', zh: '发雨衣姜茶并安排乐队雨棚下即兴演出', pinyin: 'Fā yǔyī jiāngchá bìng ānpái yuèduì yǔpéng xià jíxìng yǎnchū' },
          { label: 'D', zh: '把演出临时改到室内体育馆', pinyin: 'Bǎ yǎnchū línshí gǎidào shìnèi tǐyùguǎn' },
        ],
        correctIndex: 2,
        explanationVi:
          'Khi bất ngờ sấm chớp (打雷) và mưa rào (阵雨), ban tổ chức phản ứng kịp thời (倒是) bằng cách phát áo mưa, trà gừng nóng và cho ban nhạc hát ngẫu hứng dưới mái che.',
        relatedVocabIds: ['hsk6-0241', 'hsk6-0281', 'hsk6-0353'],
      },
      {
        id: 'h6-l14',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '我们部门一向规定周五必须提交周报，无一例外，怎么这周听说可以豁免？', pinyin: 'Wǒmen bùmén yíxiàng guīdìng zhōuwǔ bìxū tíjiāo zhōubào, wúyī-lìwài, zěnme zhè zhōu tīngshuō kěyǐ huòmiǎn?' },
          { speaker: '男', zh: '不是豁免，而是公司上线了新的协作系统，项目进度实时同步，管理层决定把形式化的周报精简成月度复盘，减轻大家的文书负担。', pinyin: 'Búshì huòmiǎn, ér shì gōngsī shàngxiàn le xīn de xiézuò xìtǒng, xiàngmù jìndù shíshí tóngbù, guǎnlǐcéng juédìng bǎ xíngshìhuà de zhōubào jīngjiǎn chéng yuèdù fùpán, jiǎnqīng dàjiā de wénshū fùdān.' },
        ],
        questionZh: '公司为什么不再要求提交周报？',
        questionPinyin: 'Gōngsī wèishénme búzài yāoqiú tíjiāo zhōubào?',
        options: [
          { label: 'A', zh: '因为本周项目任务全部暂停', pinyin: 'Yīnwèi běnzhōu xiàngmù rènwu quánbù zàntíng' },
          { label: 'B', zh: '因为员工普遍拒绝按时交周报', pinyin: 'Yīnwèi yuángōng pǔbiàn jùjué ànshí jiāo zhōubào' },
          { label: 'C', zh: '因为部门即将解散重组', pinyin: 'Yīnwèi bùmén jíjiāng jiěsàn chóngzǔ' },
          { label: 'D', zh: '新系统已实时同步进度，改做月度复盘以减负', pinyin: 'Xīn xìtǒng yǐ shíshí tóngbù jìndù, gǎizuò yuèdù fùpán yǐ jiǎnfù' },
        ],
        correctIndex: 3,
        explanationVi:
          'Hệ thống cộng tác mới đã đồng bộ tiến độ theo thời gian thực, nên ban quản lý tinh giản báo cáo tuần mang tính hình thức thành tổng kết tháng để giảm gánh nặng giấy tờ.',
        relatedVocabIds: ['hsk6-0708', 'hsk6-0841', 'hsk6-1189'],
      },
      {
        id: 'h6-l15',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '马拉松跑到三十五公里时，我肩膀酸痛、双腿像灌了铅一样，差点就放弃了。', pinyin: 'Mǎlāsōng pǎodào sānshíwǔ gōnglǐ shí, wǒ jiānbǎng suāntòng, shuāngtuǐ xiàng guàn le qiān yíyàng, chàdiǎn jiù fàngqì le.' },
          { speaker: '女', zh: '那是跑者常说的“撞墙期”。你能调整呼吸撑到终点，说明意志力和体能分配都上了一个新台阶。', pinyin: 'Nà shì pǎozhě cháng shuō de "zhuàngqiángqī". Nǐ néng tiáozhěng hūxī chēngdào zhōngdiǎn, shuōmíng yìzhìlì hé tǐnéng fēnpèi dōu shàng le yí ge xīn táijiē.' },
        ],
        questionZh: '男的最后完成了马拉松比赛吗？',
        questionPinyin: 'Nán de zuìhòu wánchéng le mǎlāsōng bǐsài ma?',
        options: [
          { label: 'A', zh: '在三十五公里处选择了退赛', pinyin: 'Zài sānshíwǔ gōnglǐ chù xuǎnzé le tuìsài' },
          { label: 'B', zh: '克服了“撞墙期”并坚持跑到了终点', pinyin: 'Kèfú le "zhuàngqiángqī" bìng jiānchí pǎodào le zhōngdiǎn' },
          { label: 'C', zh: '因肩膀受伤被送去医院', pinyin: 'Yīn jiānbǎng shòushāng bèi sòngqù yīyuàn' },
          { label: 'D', zh: '打破了当地马拉松纪录', pinyin: 'Dǎpò le dāngdì mǎlāsōng jìlù' },
        ],
        correctIndex: 1,
        explanationVi:
          'Người nam suýt bỏ cuộc (差点放弃) ở km 35 do đau vai (肩膀) và mỏi chân, nhưng người nữ xác nhận anh đã điều chỉnh nhịp thở và kiên trì tới đích (撑到终点).',
        relatedVocabIds: ['hsk6-0641', 'hsk6-1721'],
      },

      // ==================== HSK 6: READING (12) ====================
      // Part 1: Match Reply (4)
      {
        id: 'h6-r1',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '这项改革方案虽然在短期内会增加运营成本，但从长远看能彻底打通供应链瓶颈，您觉得值得推进吗？',
        promptPinyin: 'Zhè xiàng gǎigé fāng\'àn suīrán zài duǎnqī nèi huì zēngjiā yùnyíng chéngběn, dàn cóng chángyuǎn kàn néng chèdǐ dǎtōng gōngyìngliàn píngjǐng, nín juéde zhíde tuījìn ma?',
        options: [
          { label: 'A', zh: '值得，但建议先选一个区域做小范围试点，评估效果后再全面推广。', pinyin: 'Zhíde, dàn jiànyì xiān xuǎn yí ge qūyù zuò xiǎofànwéi shìdiǎn, pínggū xiàoguǒ hòu zài quánmiàn tuīguǎng.' },
          { label: 'B', zh: '这条项链的材质在阳光下格外闪亮。', pinyin: 'Zhè tiáo xiàngliàn de cáizhì zài yángguāng xià géwài shǎnliàng.' },
          { label: 'C', zh: '刚才那首小提琴曲的旋律十分动听。', pinyin: 'Gāngcái nà shǒu xiǎotíqínqǔ de xuánlǜ shífēn dòngtīng.' },
          { label: 'D', zh: '天气闷热，我穿件薄背心就足够了。', pinyin: 'Tiānqì mēnrè, wǒ chuān jiàn báo bèixīn jiù zúgòu le.' },
        ],
        correctIndex: 0,
        explanationVi:
          'Trước câu hỏi chiến lược về việc có nên thúc đẩy phương án cải cách hay không, câu A trả lời chín chắn: "Đáng, nhưng nên thí điểm phạm vi nhỏ rồi đánh giá (评估) trước khi nhân rộng."',
        relatedVocabIds: ['hsk6-0464', 'hsk6-1001', 'hsk6-1637'],
      },
      {
        id: 'h6-r2',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '如今不少年轻人热衷于在社交媒体上打卡小众博物馆，您认为这种风潮背后的动因是什么？',
        promptPinyin: 'Rújīn bùshǎo niánqīngrén rèzhōngyú zài shèjiāo méitǐ shàng dǎkǎ xiǎozhòng bówùguǎn, nín rènwéi zhè zhǒng fēngcháo bèihòu de dòngyīn shì shénme?',
        options: [
          { label: 'A', zh: '河岸边的柳树已经抽出嫩芽了。', pinyin: 'Hé\'àn biān de liǔshù yǐjīng chōuchū nènyá le.' },
          { label: 'B', zh: '既反映了大家对深度文化体验的渴求，也与策展方式日益互动化密不可分。', pinyin: 'Jì fǎnyìng le dàjiā duì shēndù wénhuà tǐyàn de kěqiú, yě yǔ cèzhǎn fāngshì rìyì hùdònghuà mìbùkěfēn.' },
          { label: 'C', zh: '这批物体需要轻拿轻放，防止磕碰。', pinyin: 'Zhè pī wùtǐ xūyào qīngná-qīngfàng, fángzhǐ kēpèng.' },
          { label: 'D', zh: '我被蚊子咬了一口，胳膊有点儿痒。', pinyin: 'Wǒ bèi wénzi yǎo le yì kǒu, gēbo yǒudiǎnr yǎng.' },
        ],
        correctIndex: 1,
        explanationVi:
          'Câu B phân tích đúng hai nguyên nhân của xu hướng check-in bảo tàng ngách: nhu cầu trải nghiệm văn hóa sâu và cách trưng bày ngày càng tăng tính tương tác.',
        relatedVocabIds: ['hsk6-0240', 'hsk6-1112'],
      },
      {
        id: 'h6-r3',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '这起知识产权纠纷的典型案例已经公布，对我们起草合同时有什么警示意义？',
        promptPinyin: 'Zhè qǐ zhīshichǎnquán jiūfēn de diǎnxíng ànlì yǐjīng gōngbù, duì wǒmen qǐcǎo hétong shí yǒu shénme jǐngshì yìyì?',
        options: [
          { label: 'A', zh: '这片海域冬季风浪较大，不宜垂钓。', pinyin: 'Zhè piàn hǎiyù dōngjì fēnglàng jiàodà, bùyí chuídiào.' },
          { label: 'B', zh: '他跑过终点线时赢得了全场欢呼。', pinyin: 'Tā pǎoguò zhōngdiǎnxiàn shí yíngdé le quánchǎng huānhū.' },
          { label: 'C', zh: '必须在条款中精准界定权属边界和违约责任，切忌含糊其辞。', pinyin: 'Bìxū zài tiáokuǎn zhōng jīngzhǔn jièdìng quánshǔ biānjiè hé wéiyuē zérèn, qièjì hánhú-qící.' },
          { label: 'D', zh: '今年的秋收割稻效率比去年高得多。', pinyin: 'Jīnnián de qiūshōu gēdào xiàolǜ bǐ qùnián gāo de duō.' },
        ],
        correctIndex: 2,
        explanationVi:
          'Từ án lệ tranh chấp sở hữu trí tuệ (案例), bài học cảnh báo khi soạn hợp đồng là phải xác định chính xác (精准) ranh giới quyền sở hữu và trách nhiệm vi phạm (đáp án C).',
        relatedVocabIds: ['hsk6-0002', 'hsk6-0299', 'hsk6-0721'],
      },
      {
        id: 'h6-r4',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '团队接连加班两周才攻克技术难关，可客户临时提出大幅更改需求，大家士气都很低落。',
        promptPinyin: 'Tuánduì jiēlián jiābān liǎng zhōu cái gōngkè jìshù nánguān, kě kèhù línshí tíchū dàfú gēnggǎi xūqiú, dàjiā shìqì dōu hěn dīluò.',
        options: [
          { label: 'A', zh: '这座古桥的石阶被游人磨得十分光滑。', pinyin: 'Zhè zuò gǔqiáo de shíjiē bèi yóurén mó de shífēn guānghuá.' },
          { label: 'B', zh: '自然灾害预警系统昨晚刚完成升级。', pinyin: 'Zìrán zāihài yùjǐng xìtǒng zuówǎn gāng wánchéng shēngjí.' },
          { label: 'C', zh: '那家老字号茶馆的茶香十分浓厚。', pinyin: 'Nà jiā lǎozìhào cháguǎn de cháxiāng shífēn nónghòu.' },
          { label: 'D', zh: '当务之急是先肯定团队的前期成果，同时与客户重新协商交付周期和预算。', pinyin: 'Dāngwùzhījí shì xiān kěndìng tuánduì de qiánqī chéngguǒ, tóngshí yǔ kèhù chóngxīn xiéshāng jiāofù zhōuqī hé yùsuàn.' },
        ],
        correctIndex: 3,
        explanationVi:
          'Trước tình huống khủng hoảng tinh thần khi khách hàng đổi yêu cầu đột ngột, câu D đưa giải pháp quản trị thực tế: ghi nhận thành quả nhóm trước và đàm phán lại tiến độ, ngân sách.',
        relatedVocabIds: ['hsk6-0249', 'hsk6-0683', 'hsk6-1037'],
      },

      // Part 2: Fill in the Blank (4)
      {
        id: 'h6-r5',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '在缺乏充分实验证据的情况下，任何关于新药疗效的___都应当保持审慎。',
        promptPinyin: 'Zài quēfá chōngfèn shíyàn zhèngjù de qíngkuàng xià, rènhé guānyú xīnyào liáoxiào de ___ dōu yīngdāng bǎochí shěnshèn.',
        options: [
          { label: 'A', zh: '评估', pinyin: 'pínggū' },
          { label: 'B', zh: '拆除', pinyin: 'chāichú' },
          { label: 'C', zh: '打雷', pinyin: 'dǎléi' },
          { label: 'D', zh: '夸奖', pinyin: 'kuājiǎng' },
        ],
        correctIndex: 0,
        explanationVi:
          'Danh từ 评估 (sự đánh giá khoa học) kết hợp tự nhiên với 疗效 (hiệu quả điều trị) và 保持审慎 (giữ thái độ thận trọng).',
        relatedVocabIds: ['hsk6-1001', 'hsk6-1519'],
      },
      {
        id: 'h6-r6',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这位年轻导演凭借独特的叙事风格，___了国内科幻微电影的崭新局面。',
        promptPinyin: 'Zhè wèi niánqīng dǎoyǎn píngjiè dútè de xùshì fēnggé, ___ le guónèi kēhuàn wēidiànyǐng de zhǎnxīn júmiàn.',
        options: [
          { label: 'A', zh: '暗示', pinyin: 'ànshì' },
          { label: 'B', zh: '开创', pinyin: 'kāichuàng' },
          { label: 'C', zh: '修订', pinyin: 'xiūdìng' },
          { label: 'D', zh: '成交', pinyin: 'chéngjiāo' },
        ],
        correctIndex: 1,
        explanationVi:
          'Cụm cố định văn viết trang trọng 开创...局面 (mở ra một cục diện mới). 暗示 = ám chỉ, 修订 = tu chỉnh văn bản, 成交 = chốt giao dịch.',
        relatedVocabIds: ['hsk6-0744', 'hsk6-0761', 'hsk6-0780'],
      },
      {
        id: 'h6-r7',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '公共___的行使必须受到透明制度的约束，才能确保决策公正。',
        promptPinyin: 'Gōnggòng ___ de xíngshǐ bìxū shòudào tòumíng zhìdù de yuēshù, cáinéng quèbǎo juécè gōngzhèng.',
        options: [
          { label: 'A', zh: '题材', pinyin: 'tícái' },
          { label: 'B', zh: '物体', pinyin: 'wùtǐ' },
          { label: 'C', zh: '权力', pinyin: 'quánlì' },
          { label: 'D', zh: '幅度', pinyin: 'fúdù' },
        ],
        correctIndex: 2,
        explanationVi:
          'Cụm thuật ngữ hành chính-xã hội chuẩn: 公共权力的行使 (việc thực thi quyền lực công) chịu sự ràng buộc của cơ chế minh bạch.',
        relatedVocabIds: ['hsk6-0097', 'hsk6-0466', 'hsk6-0755'],
      },
      {
        id: 'h6-r8',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '相比___依赖人工巡检的模式，如今的无人机监测不仅省力，而且定位更加精准。',
        promptPinyin: 'Xiāngbǐ ___ yīlài réngōng xúnjiǎn de móshì, rújīn de wúrénjī jiāncè bùjǐn shěnglì, érqiě dìngwèi gèngjiā jīngzhǔn.',
        options: [
          { label: 'A', zh: '例外', pinyin: 'lìwài' },
          { label: 'B', zh: '落地', pinyin: 'luòdì' },
          { label: 'C', zh: '不成', pinyin: 'bùchéng' },
          { label: 'D', zh: '以往', pinyin: 'yǐwǎng' },
        ],
        correctIndex: 3,
        explanationVi:
          'Từ chỉ thời gian đối chiếu quá khứ–hiện tại: 相比以往...如今... (so với mô hình trước đây... ngày nay...).',
        relatedVocabIds: ['hsk6-0313', 'hsk6-0642', 'hsk6-0721'],
      },

      // Part 3: Reading Passages (4)
      {
        id: 'h6-r9',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '在算法推荐高度发达的今天，用户似乎拥有了前所未有的信息选择权，却也在不知不觉中陷入了“信息茧房”。平台为了延长停留时长，倾向于不断推送符合用户既有偏好的内容，久而久之，人们听到的往往只是自己观点的回声，对异质思想的包容度悄然下降。打破这一困境，既需要平台优化推荐机制，更有赖于个体主动拓宽阅读边界。',
        passagePinyin:
          'Zài suànfǎ tuījiàn gāodù fādá de jīntiān, yònghù sìhū yōngyǒu le qiánsuǒwèiyǒu de xìnxī xuǎnzéquán, què yě zài bùzhī-bùjué zhōng xiànrù le "xìnxī jiǎnfáng". Píngtái wèile yáncháng tíngliú shícháng, qīngxiàngyú búduàn tuīsòng fúhé yònghù jìyǒu piānhào de nèiróng, jiǔ\'érjiǔzhī, rénmen tīngdào de wǎngwǎng zhǐshì zìjǐ guāndiǎn de huíshēng, duì yìzhì sīxiǎng de bāoróngdù qiǎorán xiàjiàng. Dǎpò zhè yí kùnjìng, jì xūyào píngtái yōuhuà tuījiàn jīzhì, gèng yǒulàiyú gètǐ zhǔdòng tuòkuān yuèdú biānjiè.',
        promptZh: '根据短文，“信息茧房”带来的主要隐忧是什么？',
        promptPinyin: 'Gēnjù duǎnwén, "xìnxī jiǎnfáng" dàilái de zhǔyào yǐnyōu shì shénme?',
        options: [
          { label: 'A', zh: '人们视野趋于封闭，对不同观点的包容度降低', pinyin: 'Rénmen shìyě qūyú fēngbì, duì bùtóng guāndiǎn de bāoróngdù jiàngdī' },
          { label: 'B', zh: '网络平台上可获取的资讯总量太少', pinyin: 'Wǎngluò píngtái shàng kě huòqǔ de zīxùn zǒngliàng tài shǎo' },
          { label: 'C', zh: '用户每天花在手机上的时间大幅减少', pinyin: 'Yònghù měitiān huā zài shǒujī shàng de shíjiān dàfú jiǎnshǎo' },
          { label: 'D', zh: '算法推荐技术已经完全无法识别用户偏好', pinyin: 'Suànfǎ tuījiàn jìshù yǐjīng wánquán wúfǎ shíbié yònghù piānhào' },
        ],
        correctIndex: 0,
        explanationVi:
          'Đoạn văn phân tích "kén thông tin" (信息茧房) khiến người dùng lâu dần chỉ nghe thấy tiếng vọng quan điểm của chính mình và giảm lòng bao dung với tư tưởng khác biệt (对异质思想的包容度悄然下降).',
        relatedVocabIds: ['hsk6-0391', 'hsk6-0445', 'hsk6-0614'],
      },
      {
        id: 'h6-r10',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '经济学中有一个耐人寻味的现象，叫做“沉没成本效应”：人们在决定是否继续做一件事时，往往不是评估未来的收益，而是不甘心放弃已经投入的时间、金钱或精力。例如，明知一部电影索然无味，却因为花了票钱而硬着头皮看完，结果既损失了票价，又搭进了两小时宝贵时光。真正理性的决策者，懂得及时止损。',
        passagePinyin:
          'Jīngjìxué zhōng yǒu yí ge nàirén-xúnwèi de xiànxiàng, jiàozuò "chénmò chéngběn xiàoyìng": rénmen zài juédìng shìfǒu jìxù zuò yí jiàn shì shí, wǎngwǎng búshì pínggū wèilái de shōuyì, ér shì bù gānxīn fàngqì yǐjīng tóurù de shíjiān, jīnqián huò jīnglì. Lìrú, míngzhī yí bù diànyǐng suǒrán-wúwèi, què yīnwèi huā le piàoqián ér yìngzhe tóupí kànwán, jiéguǒ jì sǔnshī le piàojià, yòu dājìn le liǎng xiǎoshí bǎoguì shíguāng. Zhēnzhèng lǐxìng de juécèzhě, dǒngde jíshí zhǐsǔn.',
        promptZh: '作者举看电影的例子是为了说明什么？',
        promptPinyin: 'Zuòzhě jǔ kàn diànyǐng de lìzi shì wèile shuōmíng shénme?',
        options: [
          { label: 'A', zh: '现在的电影票价普遍过于昂贵', pinyin: 'Xiànzài de diànyǐng piàojià pǔbiàn guòyú ángguì' },
          { label: 'B', zh: '执着于已付出的沉没成本会导致更大的损失', pinyin: 'Zhízhuó yú yǐ fùchū de chénmò chéngběn huì dǎozhì gèng dà de sǔnshī' },
          { label: 'C', zh: '看任何电影都应该坚持看到最后', pinyin: 'Kàn rènhé diànyǐng dōu yīnggāi jiānchí kàndào zuìhòu' },
          { label: 'D', zh: '未来收益比时间管理更难预测', pinyin: 'Wèilái shōuyì bǐ shíjiān guǎnlǐ gèng nán yùcè' },
        ],
        correctIndex: 1,
        explanationVi:
          'Ví dụ ráng xem hết bộ phim nhạt nhẽo chỉ vì tiếc tiền vé minh họa rõ "hiệu ứng chi phí chìm" (沉没成本效应): không chịu cắt lỗ kịp thời (及时止损) sẽ mất cả tiền lẫn thời gian.',
        relatedVocabIds: ['hsk6-0682', 'hsk6-0702', 'hsk6-0755'],
      },
      {
        id: 'h6-r11',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '传统手工艺想要在现代消费市场重焕生机，既不可固步自封，也不能为了迎合潮流而丢掉灵魂。一些老字号品牌通过与当代设计师跨界合作，将精妙的传统纹样和榫卯技艺融入实用家居与文创产品中，既保留了工艺本身的温度，又精准契合了年轻群体的审美需求，为非遗“活态传承”提供了颇具启发性的样本。',
        passagePinyin:
          'Chuántǒng shǒugōngyì xiǎng yào zài xiàndài xiāofèi shìchǎng chónghuàn shēngjī, jì bùkě gùbù-zìfēng, yě bùnéng wèile yínghé cháoliú ér diūdiào línghún. Yìxiē lǎozìhào pǐnpái tōngguò yǔ dāngdài shèjìshī kuàjiè hézuò, jiāng jīngmiào de chuántǒng wényàng hé sǔnmǎo jìyì róngrù shíyòng jiājū yǔ wénchuàng chǎnpǐn zhōng, jì bǎoliú le gōngyì běnshēn de wēndù, yòu jīngzhǔn qìhé le niánqīng qúntǐ de shěnměi xūqiú, wèi fēiyí "huótài chuánchéng" tígōng le pōjù qǐfāxìng de yàngběn.',
        promptZh: '根据短文，老字号品牌成功吸引年轻消费者的关键在于什么？',
        promptPinyin: 'Gēnjù duǎnwén, lǎozìhào pǐnpái chénggōng xīyǐn niánqīng xiāofèizhě de guānjiàn zàiyú shénme?',
        options: [
          { label: 'A', zh: '彻底放弃传统技艺，改为工业批量生产', pinyin: 'Chèdǐ fàngqì chuántǒng jìyì, gǎiwéi gōngyè pīliàng shēngchǎn' },
          { label: 'B', zh: '大幅降价并减少文创产品的研发', pinyin: 'Dàfú jiàngjià bìng jiǎnshǎo wénchuàng chǎnpǐn de yánfā' },
          { label: 'C', zh: '坚守工艺内核的同时与现代审美和实用需求结合', pinyin: 'Jiānshǒu gōngyì nèihé de tóngshí yǔ xiàndài shěnměi hé shíyòng xūqiú jiéhé' },
          { label: 'D', zh: '只在历史景区内开设线下门店', pinyin: 'Zhǐ zài lìshǐ jǐngqū nèi kāishè xiànxià méndiàn' },
        ],
        correctIndex: 2,
        explanationVi:
          'Các thương hiệu lâu đời thành công nhờ vừa giữ hồn cốt thủ công tinh xảo (保留工艺温度), vừa kết hợp nhà thiết kế đương đại để đáp ứng chuẩn xác (精准) thị hiếu và tính thực dụng của giới trẻ.',
        relatedVocabIds: ['hsk6-0046', 'hsk6-0143', 'hsk6-0201'],
      },
      {
        id: 'h6-r12',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '城市湿地素有“城市之肾”的美誉。它不仅能够蓄水防洪、调节局地小气候，还为众多候鸟与水生植物提供了栖息家园。然而在快速城镇化进程中，部分地区一度因盲目填湖造地而导致生态退化，汛期内涝频发。事实证明，唯有尊重自然规律、守住生态红线，城市发展才能真正行稳致远。',
        passagePinyin:
          'Chéngshì shīdì sùyǒu "chéngshì zhī shèn" de měiyù. Tā bùjǐn nénggòu xùshuǐ fánghóng, tiáojié júdì xiǎoqìhòu, hái wèi zhòngduō hòuniǎo yǔ shuǐshēng zhíwù tígōng le qīxī jiāyuán. Rán\'ér zài kuàisù chéngzhènhuà jìnchéng zhōng, bùfen dìqū yídù yīn mángmù tiánhú zàodì ér dǎozhì shēngtài tuìhuà, xùnqī nèilào pínfā. Shìshí zhèngmíng, wéiyǒu zūnzhòng zìrán guīlǜ, shǒuzhù shēngtài hóngxiàn, chéngshì fāzhǎn cáinéng zhēnzhèng xíngwěn-zhìyuǎn.',
        promptZh: '以下哪项最能概括这段文字的核心主旨？',
        promptPinyin: 'Yǐxià nǎ xiàng zuì néng gàikuò zhè duàn wénzì de héxīn zhǔzhǐ?',
        options: [
          { label: 'A', zh: '候鸟迁徙路线正在逐年北移', pinyin: 'Hòuniǎo qiānxǐ lùxiàn zhèngzài zhúnián běiyí' },
          { label: 'B', zh: '填湖造地是推动城镇化的最佳途径', pinyin: 'Tiánhú zàodì shì tuīdòng chéngzhènhuà de zuìjiā tújìng' },
          { label: 'C', zh: '城市内涝只与降水量异常有关', pinyin: 'Chéngshì nèilào zhǐ yǔ jiàngshuǐliàng yìcháng yǒuguān' },
          { label: 'D', zh: '城市发展必须保护湿地并遵循生态规律', pinyin: 'Chéngshì fāzhǎn bìxū bǎohù shīdì bìng zūnxún shēngtài guīlǜ' },
        ],
        correctIndex: 3,
        explanationVi:
          'Câu kết luận (事实证明，唯有...才能...) khái quát rõ chủ chỉ: phát triển đô thị chỉ có thể bền vững khi tôn trọng quy luật tự nhiên và bảo vệ ranh giới sinh thái vùng đất ngập nước.',
        relatedVocabIds: ['hsk6-0097', 'hsk6-0168', 'hsk6-0542'],
      },

      // ==================== HSK 6: WRITING (8) ====================
      // Part 1: Reorder (5)
      {
        id: 'h6-w1',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 唯有...才能...)',
        tokens: ['赢得长久信赖', '坚持品质创新', '企业', '唯有', '才能'],
        correctSentence: '企业唯有坚持品质创新，才能赢得长久信赖。',
        acceptedVariants: ['唯有坚持品质创新，企业才能赢得长久信赖。'],
        pinyin: 'Qǐyè wéiyǒu jiānchí pǐnzhì chuàngxīn, cáinéng yíngdé chángjiǔ xìnlài.',
        explanationVi:
          'Cấu trúc điều kiện duy nhất văn viết: 唯有 + điều kiện (坚持品质创新), 才能 + kết quả (赢得长久信赖).',
        relatedVocabIds: ['hsk6-0097', 'hsk6-1473'],
      },
      {
        id: 'h6-w2',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 之所以...是因为...)',
        tokens: ['这个项目', '是因为', '前期评估足够精准', '顺利落地', '之所以能'],
        correctSentence: '这个项目之所以能顺利落地，是因为前期评估足够精准。',
        pinyin: 'Zhège xiàngmù zhīsuǒyǐ néng shùnlì luòdì, shì yīnwèi qiánqī pínggū zúgòu jīngzhǔn.',
        explanationVi:
          'Cấu trúc giải thích nguyên nhân đảo ngược: Chủ ngữ (这个项目) + 之所以 + Kết quả (能顺利落地), 是因为 + Nguyên nhân (前期评估足够精准).',
        relatedVocabIds: ['hsk6-1699', 'hsk6-0721', 'hsk6-0881'],
      },
      {
        id: 'h6-w3',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Mệnh đề lý do văn viết 鉴于...)',
        tokens: ['决定', '原定计划', '暂时推迟', '客观条件变化', '鉴于', '委员会'],
        correctSentence: '鉴于客观条件变化，委员会决定暂时推迟原定计划。',
        pinyin: 'Jiànyú kèguān tiáojiàn biànhuà, wěiyuánhuì juédìng zànshí tuīchí yuándìng jìhuà.',
        explanationVi:
          'Liên từ trang trọng 鉴于 (xét thấy, căn cứ vào) dẫn đầu mệnh đề nguyên nhân (鉴于客观条件变化), sau đó là mệnh đề quyết định (委员会决定暂时推迟原定计划).',
        relatedVocabIds: ['hsk6-0567', 'hsk6-1606'],
      },
      {
        id: 'h6-w4',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 既不...也不...)',
        tokens: ['脱离现实', '文化传承', '固步自封', '既不能', '也不能'],
        correctSentence: '文化传承既不能固步自封，也不能脱离现实。',
        acceptedVariants: ['文化传承既不能脱离现实，也不能固步自封。'],
        pinyin: 'Wénhuà chuánchéng jì bùnéng gùbù-zìfēng, yě bùnéng tuōlí xiànshí.',
        explanationVi:
          'Cấu trúc phủ định song song 既不能...也不能...: "Kế thừa văn hóa vừa không thể bảo thủ khép kín, vừa không thể tách rời thực tế."',
        relatedVocabIds: ['hsk6-0201'],
      },
      {
        id: 'h6-w5',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc 倘若...就难免...)',
        tokens: ['脱离市场规律', '陷入困境', '盲目投资', '倘若', '就难免'],
        correctSentence: '倘若脱离市场规律盲目投资，就难免陷入困境。',
        pinyin: 'Tǎngruò tuōlí shìchǎng guīlǜ mángmù tóuzī, jiù nánmiǎn xiànrù kùnjìng.',
        explanationVi:
          'Liên từ giả thiết văn viết 倘若 (nếu như) kết hợp 就难免 (thì khó tránh khỏi): "Nếu đầu tư mù quáng tách rời quy luật thị trường thì khó tránh rơi vào bế tắc."',
        relatedVocabIds: ['hsk6-0946', 'hsk6-1321', 'hsk6-1431'],
      },

      // Part 2: Writing Cloze (3)
      {
        id: 'h6-w6',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '这门古老的剪纸艺术在家族中已经',
        sentenceAfter: '了整整五代人。',
        targetPinyin: 'chuánchéng',
        hintVi: 'truyền thừa, kế thừa',
        correctHanzi: '传承',
        quickChoices: ['传承', '传播', '承担', '承认'],
        explanationVi:
          '传承 (chuánchéng) = truyền nối và kế thừa qua nhiều thế hệ (di sản, nghệ thuật). 传播 = lan truyền rộng rãi, 承担 = gánh vác.',
        relatedVocabIds: ['hsk6-0201', 'hsk6-1728'],
      },
      {
        id: 'h6-w7',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '在启动重大基础设施建设前，必须先完成环境影响',
        sentenceAfter: '。',
        targetPinyin: 'pínggū',
        hintVi: 'đánh giá, thẩm định',
        correctHanzi: '评估',
        quickChoices: ['评论', '评估', '评价', '估计'],
        explanationVi:
          '环境影响评估 (đánh giá tác động môi trường) là cụm thuật ngữ chuẩn. 评估 nhấn mạnh việc đo lường, thẩm định hệ thống dựa trên tiêu chuẩn/dữ liệu.',
        relatedVocabIds: ['hsk6-1001', 'hsk6-1020'],
      },
      {
        id: 'h6-w8',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '凭借大数据分析，气象部门对局地强降雨的预报越来越',
        sentenceAfter: '。',
        targetPinyin: 'jīngzhǔn',
        hintVi: 'chính xác cao, chuẩn xác',
        correctHanzi: '精准',
        quickChoices: ['精彩', '精心', '精准', '精致'],
        explanationVi:
          '精准 (jīngzhǔn) = tinh xác, chuẩn xác đến từng chi tiết (thường dùng cho dự báo, định vị, dữ liệu). 精致 = tinh xảo (đồ vật).',
        relatedVocabIds: ['hsk6-0721', 'hsk6-0741'],
      },
    ],
  },

  // ============================================================================
  // HSK 7-9 MOCK EXAM (35 questions: 15 Listening [6 TF + 9 MCQ], 12 Reading [4 match + 4 fill + 4 passage], 8 Writing [5 reorder + 3 cloze])
  // ============================================================================
  {
    id: 'hsk79-mock-1',
    level: '7-9',
    number: 1,
    titleVi: 'Đề chuẩn HSK 7–9 · Học thuật & Biên dịch',
    subtitleVi: 'Diễn ngôn học thuật, pháp lý, kinh tế vĩ mô & thành ngữ điển cố',
    difficultyVi: 'Cao cấp (C1+–C2)',
    timeLimitMinutes: 55,
    passingScore: 180,
    questions: [
      // ==================== HSK 7-9: LISTENING (15) ====================
      // Part 1: Listening True/False (6)
      {
        id: 'h79-l1',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '学术创新与严谨规范并非彼此对立，而是相辅相成的关系：缺乏规范的创新容易沦为空谈，而毫无创新的规范则会束缚潜能。',
        audioPinyin: 'Xuéshù chuàngxīn yǔ yánjǐn guīfàn bìngfēi bǐcǐ duìlì, ér shì xiāngfǔ-xiāngchéng de guānxi: quēfá guīfàn de chuàngxīn róngyì lúnwéi kōngtán, ér háowú chuàngxīn de guīfàn zé huì shùfù qiánnéng.',
        statementZh: '说话人认为学术创新和规范应当互相促进、缺一不可。',
        statementPinyin: 'Shuōhuàrén rènwéi xuéshù chuàngxīn hé guīfàn yīngdāng hùxiāng cùjìn, quēyī-bùkě.',
        correct: true,
        explanationVi:
          'Thành ngữ 相辅相成 (tương phụ tương thành) diễn tả hai mặt hỗ trợ bổ sung lẫn nhau; đoạn nghe khẳng định sáng tạo học thuật và quy chuẩn chặt chẽ không đối lập mà bổ trợ nhau.',
        relatedVocabIds: ['hsk79-4465', 'hsk79-0267', 'hsk79-3225'],
      },
      {
        id: 'h79-l2',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '针对市场上流传的并购谣言，该上市公司连夜发布公告予以澄清，称目前各项业务运作一切正常。',
        audioPinyin: 'Zhēnduì shìchǎng shàng liúchuán de bìnggòu yáoyán, gāi shàngshì gōngsī liányè fābù gōnggào yǔyǐ chéngqīng, chēng mùqián gèxiàng yèwù yùnzuò yíqiè zhèngcháng.',
        statementZh: '这家上市公司已经证实了并购传闻属实。',
        statementPinyin: 'Zhè jiā shàngshì gōngsī yǐjīng zhèngshí le bìnggòu chuánwén shǔshí.',
        correct: false,
        explanationVi:
          'Công ty niêm yết ra thông báo ngay trong đêm để bác bỏ/làm rõ (予以澄清) tin đồn sáp nhập và khẳng định vận hành (运作) bình thường, trái ngược với "xác nhận tin đồn đúng sự thật".',
        relatedVocabIds: ['hsk79-0268', 'hsk79-0497', 'hsk79-0627'],
      },
      {
        id: 'h79-l3',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '这座新落成的古籍文献馆在采光与温湿度控制上可谓别具匠心，既充分引入了自然光，又避免紫外线对珍贵纸张造成损害。',
        audioPinyin: 'Zhè zuò xīn luòchéng de gǔjí wénxiànguǎn zài cǎiguāng yǔ wēnshīdù kòngzhì shàng kěwèi biéjù-jiàngxīn, jì chōngfèn yǐnrù le zìránguāng, yòu bìmiǎn zǐwàixiàn duì zhēnguì zhǐzhāng zàochéng sǔnhài.',
        statementZh: '这座文献馆的建筑设计既巧妙又兼顾了古籍保护。',
        statementPinyin: 'Zhè zuò wénxiànguǎn de jiànzhù shèjì jì qiǎomiào yòu jiāngù le gǔjí bǎohù.',
        correct: true,
        explanationVi:
          'Thành ngữ 别具匠心 (độc đáo, khéo léo tinh tế trong thiết kế) khen cách lấy sáng và kiểm soát ẩm vừa tận dụng ánh sáng tự nhiên vừa bảo vệ giấy cổ khỏi tia cực tím.',
        relatedVocabIds: ['hsk79-0249', 'hsk79-1441', 'hsk79-1954'],
      },
      {
        id: 'h79-l4',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '审计机构在复核该基金年度财务报表时，并未发现违规挪用资金的迹象，但建议其进一步细化披露流程。',
        audioPinyin: 'Shěnjì jīgòu zài fùhé gāi jījīn niándù cáiwù bàobiǎo shí, bìngwèi fāxiàn wéiguī nuóyòng zījīn de jìxiàng, dàn jiànyì qí jìnyíbù xìhuà pīlù liúchéng.',
        statementZh: '审计结果显示该基金存在严重的资金挪用行为。',
        statementPinyin: 'Shěnjì jiéguǒ xiǎnshì gāi jījīn cúnzài yánzhòng de zījīn nuóyòng xíngwéi.',
        correct: false,
        explanationVi:
          'Cơ quan kiểm toán (审计机构) KHÔNG hề phát hiện dấu hiệu chiếm dụng vốn trái quy định (并未发现...迹象), chỉ khuyến nghị chi tiết hóa quy trình công bố thông tin.',
        relatedVocabIds: ['hsk79-1915', 'hsk79-3052', 'hsk79-3597'],
      },
      {
        id: 'h79-l5',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '在缺乏基本法律共识的前提下贸然展开高阶法理辩论，往往如同对牛弹琴，双方各说各话，难以达成实质进展。',
        audioPinyin: 'Zài quēfá jīběn fǎlǜ gòngshí de qiántí xià màorán zhǎnkāi gāojiē fǎlǐ biànlùn, wǎngwǎng rútóng duìniú-tánqín, shuāngfāng gèshuō-gèhuà, nányǐ dáchéng shízhì jìnzhǎn.',
        statementZh: '没有基本共识时急于进行深入辩论，通常收效甚微。',
        statementPinyin: 'Méiyǒu jīběn gòngshí shí jíyú jìnxíng shēnrù biànlùn, tōngcháng shōuxiào-shènwēi.',
        correct: true,
        explanationVi:
          'Thành ngữ 对牛弹琴 (đàn gảy tai trâu) ví việc tranh luận pháp lý chuyên sâu khi chưa có nhận thức chung tối thiểu là vô ích, khó đạt tiến triển thực chất (收效甚微).',
        relatedVocabIds: ['hsk79-0993', 'hsk79-0222', 'hsk79-1414'],
      },
      {
        id: 'h79-l6',
        kind: 'listening_tf',
        section: 'listening',
        audioScriptZh: '面对高强度的数据核查工作，这位年轻研究员宁可多花两天反复交叉验证，也绝不为了抢先投稿而放低学术标准。',
        audioPinyin: 'Miànduì gāoqiángdù de shùjù héchá gōngzuò, zhè wèi niánqīng yánjiūyuán nìngkě duō huā liǎng tiān fǎnfù jiāochā yànzhèng, yě juébù wèile qiǎngxiān tóugǎo ér fàngdī xuéshù biāozhǔn.',
        statementZh: '为了尽快发表论文，研究员省略了部分数据核查步骤。',
        statementPinyin: 'Wèile jǐnkuài fābiǎo lùnwén, yánjiūyuán shěnglüè le bùfen shùjù héchá bùzhòu.',
        correct: false,
        explanationVi:
          'Cấu trúc 宁可...也绝不... khẳng định nghiên cứu viên thà tốn thêm 2 ngày kiểm chứng chéo chứ tuyệt đối không hạ chuẩn học thuật để gửi bài sớm.',
        relatedVocabIds: ['hsk79-1622', 'hsk79-2025', 'hsk79-2977'],
      },

      // Part 2: Listening MCQ (9)
      {
        id: 'h79-l7',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '刚才的听证会上，控辩双方围绕电子证据的合法性针锋相对，火药味十足啊。', pinyin: 'Gāngcái de tīngzhènghuì shàng, kòngbiàn shuāngfāng wéirào diànzǐ zhèngjù de héfǎxìng zhēnfēng-xiāngduì, huǒyàowèi shízú a.' },
          { speaker: '女', zh: '毕竟这关系到新修订的司法解释如何适用。正因为双方都摆出了详实的判例，法官才能更客观地厘清举证边界。', pinyin: 'Bìjìng zhè guānxidào xīn xiūdìng de sīfǎ jiěshì rúhé shìyòng. Zhèng yīnwèi shuāngfāng dōu bǎichū le xiángshí de pànlì, fǎguān cáinéng gèng kèguān de líqīng jǔzhèng biānjiè.' },
        ],
        questionZh: '女的对刚才听证会上的激烈交锋持什么看法？',
        questionPinyin: 'Nǚ de duì gāngcái tīngzhènghuì shàng de jīliè jiāofēng chí shénme kànfǎ?',
        options: [
          { label: 'A', zh: '认为双方情绪过于失控，毫无意义', pinyin: 'Rènwéi shuāngfāng qíngxù guòyú shīkòng, háowú yìyì' },
          { label: 'B', zh: '认为充分质证有助于法官明确适用边界', pinyin: 'Rènwéi chōngfèn zhìzhèng yǒuzhùyú fǎguān míngquè shìyòng biānjiè' },
          { label: 'C', zh: '认为电子证据不具备任何司法效力', pinyin: 'Rènwéi diànzǐ zhèngjù bújùbèi rènhé sīfǎ xiàolì' },
          { label: 'D', zh: '认为应当取消听证会的辩论环节', pinyin: 'Rènwéi yīngdāng qǔxiāo tīngzhènghuì de biànlùn huánjié' },
        ],
        correctIndex: 1,
        explanationVi:
          'Dù hai bên đối đáp gay gắt (针锋相对), người nữ đánh giá tích cực: chính nhờ đôi bên đưa ra án lệ cụ thể mà thẩm phán mới có thể làm sáng tỏ ranh giới chứng minh theo giải thích tư pháp (司法解释) mới.',
        relatedVocabIds: ['hsk79-5209', 'hsk79-0198', 'hsk79-2027'],
      },
      {
        id: 'h79-l8',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '这款国产大客机在高原机场完成了全部试飞验证，听说研制初期连关键部件都要从零摸索？', pinyin: 'Zhè kuǎn guóchǎn dà kèjī zài gāoyuán jīchǎng wánchéng le quánbù shìfēi yànzhèng, tīngshuō yánzhì chūqī lián guānjiàn bùjiàn dōu yào cóng líng mōsuǒ?' },
          { speaker: '男', zh: '是的，高海拔空气稀薄对发动机马力和航电系统都是严峻考验。团队硬是靠上千次风洞实验和实地调试，才把核心技术牢牢掌握在自己手里。', pinyin: 'Shì de, gāohǎibá kōngqì xībó duì fādòngjī mǎlì hé hángdiàn xìtǒng dōu shì yánjùn kǎoyàn. Tuánduì yìngshì kào shàngqiān cì fēngdòng shíyàn hé shídì tiáoshì, cái bǎ héxīn jìshù láoláo zhǎngwò zài zìjǐ shǒulǐ.' },
        ],
        questionZh: '研制团队是如何攻克高原试飞难题的？',
        questionPinyin: 'Yánzhì tuánduì shì rúhé gōngkè gāoyuán shìfēi nántí de?',
        options: [
          { label: 'A', zh: '通过大量风洞实验和实地调试自主攻关', pinyin: 'Tōngguò dàliàng fēngdòng shíyàn hé shídì tiáoshì zìzhǔ gōngguān' },
          { label: 'B', zh: '直接采购国外成熟发动机替代', pinyin: 'Zhíjiē cǎigòu guówài chéngshú fādòngjī tìdài' },
          { label: 'C', zh: '降低客机在高海拔地区的飞行标准', pinyin: 'Jiàngdī kèjī zài gāohǎibá dìqū de fēixíng biāozhǔn' },
          { label: 'D', zh: '缩短航程以避开高原机场', pinyin: 'Suōduǎn hángchéng yǐ bìkāi gāoyuán jīchǎng' },
        ],
        correctIndex: 0,
        explanationVi:
          'Để máy bay chở khách (客机) vượt thử thách về công suất động cơ (马力) ở cao nguyên, đội ngũ đã mày mò từ đầu (摸索) bằng hàng nghìn thí nghiệm hầm gió và hiệu chỉnh thực địa.',
        relatedVocabIds: ['hsk79-0333', 'hsk79-1377', 'hsk79-1381'],
      },
      {
        id: 'h79-l9',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '咱们山区靠特色生态旅游脱贫致富后，最近不少邻县纷纷派干部前来取经，您怎么看？', pinyin: 'Zánmen shānqū kào tèsè shēngtài lǚyóu tuōpín zhìfù hòu, zuìjìn bùshǎo línxiàn fēnfēn pài gànbù qiánlái qǔjīng, nín zěnme kàn?' },
          { speaker: '女', zh: '经验交流当然值得欢迎，但我总提醒他们切忌生搬硬套。每个县的资源禀赋迥异，唯有因地制宜，才能避免同质化竞争。', pinyin: 'Jīngyàn jiāoliú dāngrán zhíde huānyíng, dàn wǒ zǒng tíxǐng tāmen qièjì shēngbān-yìngtào. Měi ge xiàn de zīyuán bǐngfù jiǒngyì, wéiyǒu yīndì-zhìyí, cáinéng bìmiǎn tóngzhìhuà jìngzhēng.' },
        ],
        questionZh: '女的提醒前来取经的邻县干部要注意什么？',
        questionPinyin: 'Nǚ de tíxǐng qiánlái qǔjīng de línxiàn gànbù yào zhùyì shénme?',
        options: [
          { label: 'A', zh: '原封不动复制本县的旅游模式', pinyin: 'Yuánfēng-búdòng fùzhì běnxiàn de lǚyóu móshì' },
          { label: 'B', zh: '先大幅提高景区门票价格', pinyin: 'Xiān dàfú tígāo jǐngqū ménpiào jiàgé' },
          { label: 'C', zh: '结合自身资源特色，切忌生搬硬套', pinyin: 'Jiéhé zìshēn zīyuán tèsè, qièjì shēngbān-yìngtào' },
          { label: 'D', zh: '放弃生态旅游，转而发展重工业', pinyin: 'Fàngqì shēngtài lǚyóu, zhuǎn\'ér fāzhǎn zhònggōngyè' },
        ],
        correctIndex: 2,
        explanationVi:
          'Trước việc các huyện lân cận đến học hỏi kinh nghiệm (取经) làm giàu (致富), người nữ khuyên tuyệt đối tránh sao chép máy móc (切忌生搬硬套), cần tùy địa phương mà vận dụng (因地制宜).',
        relatedVocabIds: ['hsk79-4906', 'hsk79-1298', 'hsk79-3273'],
      },
      {
        id: 'h79-l10',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '老林退休前在急诊科坚守了三十多年，救死扶伤无数，如今退下来反而闲不住，又跑去社区做急救培训了。', pinyin: 'Lǎo Lín tuìxiū qián zài jízhěnkē jiānshǒu le sānshí duō nián, jiùsǐ-fúshāng wúshù, rújīn tuìxiàlai fǎn\'ér xián bu zhù, yòu pǎoqù shèqū zuò jíjiù péixùn le.' },
          { speaker: '男', zh: '他说临床精力虽不如年轻时旺盛，但把黄金四分钟的急救知识普及给普通居民，其实是在用另一种方式延续医者使命。', pinyin: 'Tā shuō línchuáng jīnglì suī bùrú niánqīng shí wàngshèng, dàn bǎ huángjīn sì fēnzhōng de jíjiù zhīshi pǔjí gěi pǔtōng jūmín, qíshí shì zài yòng lìng yì zhǒng fāngshì yánxù yīzhě shǐmìng.' },
        ],
        questionZh: '老林退休后为什么去社区做急救培训？',
        questionPinyin: 'Lǎo Lín tuìxiū hòu wèishénme qù shèqū zuò jíjiù péixùn?',
        options: [
          { label: 'A', zh: '为了赚取高额的培训报酬', pinyin: 'Wèile zhuànqǔ gāo\'é de péixùn bàochou' },
          { label: 'B', zh: '受医院委派完成年度考核任务', pinyin: 'Shòu yīyuàn wěipài wánchéng niándù kǎohé rènwu' },
          { label: 'C', zh: '因为不适应退休后的清闲生活，只好打发时间', pinyin: 'Yīnwèi bú shìyìng tuìxiū hòu de qīngxián shēnghuó, zhǐhǎo dǎfa shíjiān' },
          { label: 'D', zh: '希望借普及急救知识延续救死扶伤的使命', pinyin: 'Xīwàng jiè pǔjí jíjiù zhīshi yánxù jiùsǐ-fúshāng de shǐmìng' },
        ],
        correctIndex: 3,
        explanationVi:
          'Dù sức lực không còn dồi dào (旺盛) như thời trẻ để trực cấp cứu, bác sĩ Lâm muốn tiếp nối sứ mệnh cứu người (救死扶伤) bằng cách phổ cập kiến thức sơ cứu cho cộng đồng.',
        relatedVocabIds: ['hsk79-2233', 'hsk79-1967', 'hsk79-2620'],
      },
      {
        id: 'h79-l11',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '那家百年家族企业怎么短短五年间就分崩离析、彻底解体了？当年在业内可是风光无限。', pinyin: 'Nà jiā bǎinián jiāzú qǐyè zěnme duǎnduǎn wǔ nián jiān jiù fēnbēng-líxī, chèdǐ jiětǐ le? Dāngnián zài yènèi kěshì fēngguāng-wúxiàn.' },
          { speaker: '女', zh: '冰冻三尺非一日之寒。管理层长期压制年轻团队的革新呼声，对数字化转型漠然置之，等到市场格局剧变时已积重难返。', pinyin: 'Bīngdòng sānchǐ fēi yírì zhī hán. Guǎnlǐcéng chángqī yāzhì niánqīng tuánduì de géxīn hūshēng, duì shùzìhuà zhuǎnxíng mòrán-zhìzhī, děngdào shìchǎng géjú jùbiàn shí yǐ jīzhòng-nánfǎn.' },
        ],
        questionZh: '女的认为那家家族企业解体的深层原因是什么？',
        questionPinyin: 'Nǚ de rènwéi nà jiā jiāzú qǐyè jiětǐ de shēncéng yuányīn shì shénme?',
        options: [
          { label: 'A', zh: '长期压制创新并错失数字化转型契机', pinyin: 'Chángqī yāzhì chuàngxīn bìng cuòshī shùzìhuà zhuǎnxíng qìjī' },
          { label: 'B', zh: '遭遇了一次突发性的自然灾害', pinyin: 'Zāoyù le yí cì tūfāxìng de zìrán zāihài' },
          { label: 'C', zh: '过于激进地推进了多元化扩张', pinyin: 'Guòyú jījìn de tuījìn le duōyuánhuà kuòzhāng' },
          { label: 'D', zh: '核心高管全部被竞争对手挖走', pinyin: 'Héxīn gāoguǎn quánbù bèi jìngzhēng duìshǒu wāzǒu' },
        ],
        correctIndex: 0,
        explanationVi:
          'Người nữ dùng tục ngữ 冰冻三尺非一日之寒 giải thích nguyên nhân sâu xa dẫn tới tan rã (解体): ban lãnh đạo lâu dài chèn ép (压制) tiếng nói đổi mới và thờ ơ với chuyển đổi số.',
        relatedVocabIds: ['hsk79-1342', 'hsk79-1346', 'hsk79-1697'],
      },
      {
        id: 'h79-l12',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '这次去川西做田野调查，一路山路颠簸，好几次差点遇上塌方，你居然还坚持录完了四十位老人的口述史。', pinyin: 'Zhè cì qù Chuānxī zuò tiányě diàochá, yílù shānlù diānbǒ, hǎojǐ cì chàdiǎn yùshàng tāfāng, nǐ jūrán hái jiānchí lùwán le sìshí wèi lǎorén de kǒushùshǐ.' },
          { speaker: '男', zh: '很多地方方言和歌谣再不抢救性记录，过不了十年就会彻底被时代遗忘。比起这份文化紧迫感，路途辛苦实在算不了什么。', pinyin: 'Hěn duō dìfang fāngyán hé gēyáo zài bù qiǎngjiùxìng jìlù, guòbuliǎo shí nián jiù huì chèdǐ bèi shídài yíwàng. Bǐqǐ zhè fèn wénhuà jǐnpògǎn, lùtú xīnkǔ shízài suànbuliǎo shénme.' },
        ],
        questionZh: '是什么支撑男的克服艰苦路途完成调查的？',
        questionPinyin: 'Shì shénme zhīchēng nán de kèfú jiānkǔ lùtú wánchéng diàochá de?',
        options: [
          { label: 'A', zh: '丰厚的科研项目奖金', pinyin: 'Fēnghòu de kēyán xiàngmù jiǎngjīn' },
          { label: 'B', zh: '抢救濒危方言与口述文化的紧迫使命感', pinyin: 'Qiǎngjiù bīnwēi fāngyán yǔ kǒushù wénhuà de jǐnpò shǐmìnggǎn' },
          { label: 'C', zh: '对川西高原自然风光的浓厚兴趣', pinyin: 'Duì Chuānxī gāoyuán zìrán fēngguāng de nónghòu xìngqù' },
          { label: 'D', zh: '必须按期交付博士毕业论文的压力', pinyin: 'Bìxū ànqī jiāofù bóshì bìyè lùnwén de yālì' },
        ],
        correctIndex: 1,
        explanationVi:
          'Bất chấp đường núi xóc nảy (颠簸), động lực của người nam là nỗi cấp bách văn hóa: nếu không kịp ghi âm cứu vãn, nhiều phương ngữ và dân ca sẽ bị thời đại lãng quên (遗忘).',
        relatedVocabIds: ['hsk79-0258', 'hsk79-0869', 'hsk79-1337'],
      },
      {
        id: 'h79-l13',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '这篇社论的标题设计得格外醒目，可我通篇读下来，总觉得论据略显单薄，情绪化话语偏多。', pinyin: 'Zhè piān shèlùn de biāotí shèjì de géwài xǐngmù, kě wǒ tōngpiān dúxiàlai, zǒng juéde lùnjù lüèxiǎn dānbó, qíngxùhuà huàyǔ piānduō.' },
          { speaker: '女', zh: '同感。真正有力量的公共评论不靠耸人听闻的措辞博取眼球，而应凭借扎实的数据与克制的逻辑以理服人。', pinyin: 'Tónggǎn. Zhēnzhèng yǒu lìliang de gōnggòng pínglùn bú kào sǒngrén-tīngwén de cuòcí bóqǔ yǎnqiú, ér yīng píngjiè zhāshí de shùjù yǔ kèzhì de luóji yǐlǐ-fúrén.' },
        ],
        questionZh: '两位说话人对这篇社论的共同评价是什么？',
        questionPinyin: 'Liǎng wèi shuōhuàrén duì zhè piān shèlùn de gòngtóng píngjià shì shénme?',
        options: [
          { label: 'A', zh: '数据翔实，逻辑严密', pinyin: 'Shùjù xiángshí, luóji yánmì' },
          { label: 'B', zh: '标题平淡，难以吸引读者', pinyin: 'Biāotí píngdàn, nányǐ xīyǐn dúzhě' },
          { label: 'C', zh: '标题虽醒目，但论证单薄且偏情绪化', pinyin: 'Biāotí suī xǐngmù, dàn lùnzhèng dānbó qiě piān qíngxùhuà' },
          { label: 'D', zh: '立场客观中立，极具说服力', pinyin: 'Lìchǎng kèguān zhōnglì, jíjù shuōfúlì' },
        ],
        correctIndex: 2,
        explanationVi:
          'Cả hai đều đồng tình (同感) bài xã luận có tiêu đề bắt mắt (醒目) nhưng luận cứ mỏng và ngôn từ (话语) hơi cảm tính, thiếu sức thuyết phục bằng lý lẽ.',
        relatedVocabIds: ['hsk79-0763', 'hsk79-1737', 'hsk79-2363'],
      },
      {
        id: 'h79-l14',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '女', zh: '小周平时好胜心极强，上次项目复盘被指出疏漏后，一连几天都闷闷不乐，我担心他会钻牛角尖。', pinyin: 'Xiǎo Zhōu píngshí hàoshèngxīn jíqiáng, shàngcì xiàngmù fùpán bèi zhǐchū shūlòu hòu, yìlián jǐ tiān dōu mènmèn-búlè, wǒ dānxīn tā huì zuān niújiǎojiān.' },
          { speaker: '男', zh: '好胜本身未必是坏事，关键在于引导他把争强好胜的劲头转化为自我迭代的动力，而不是执念于一时输赢。', pinyin: 'Hàoshèng běnshēn wèibì shì huàishì, guānjiàn zàiyú yǐndǎo tā bǎ zhēngqiáng-hàoshèng de jìntóu zhuǎnhuà wéi zìwǒ diédài de dònglì, ér búshì zhíniàn yú yìshí shūyíng.' },
        ],
        questionZh: '男的建议如何看待和引导小周的好胜心？',
        questionPinyin: 'Nán de jiànyì rúhé kàndài hé yǐndǎo Xiǎo Zhōu de hàoshèngxīn?',
        options: [
          { label: 'A', zh: '严厉批评以彻底消除他的好胜心', pinyin: 'Yánlì pīpíng yǐ chèdǐ xiāochú tā de hàoshèngxīn' },
          { label: 'B', zh: '今后复盘时不再指出他的工作疏漏', pinyin: 'Jīnhòu fùpán shí búzài zhǐchū tā de gōngzuò shūlòu' },
          { label: 'C', zh: '把他调离压力较大的核心项目组', pinyin: 'Bǎ tā diàolí yālì jiàodà de héxīn xiàngmùzǔ' },
          { label: 'D', zh: '引导他将好胜心转化为自我提升的动力', pinyin: 'Yǐndǎo tā jiāng hàoshèngxīn zhuǎnhuà wéi zìwǒ tíshēng de dònglì' },
        ],
        correctIndex: 3,
        explanationVi:
          'Người nam cho rằng tính hiếu thắng (好胜) không hẳn xấu; mấu chốt là định hướng chuyển hóa nó thành động lực tự hoàn thiện bản thân thay vì cố chấp chuyện thắng thua nhất thời.',
        relatedVocabIds: ['hsk79-1613', 'hsk79-2150', 'hsk79-4866'],
      },
      {
        id: 'h79-l15',
        kind: 'listening_mcq',
        section: 'listening',
        dialogueLines: [
          { speaker: '男', zh: '以前大家总觉得高端有机农产品只能走高价小众路线，没想到这家合作社通过直采直销，居然做到了平价供应。', pinyin: 'Yǐqián dàjiā zǒng juéde gāoduān yǒujī nóngchǎnpǐn zhǐnéng zǒu gāojià xiǎozhòng lùxiàn, méixiǎngdào zhè jiā hézuòshè tōngguò zhícǎi zhíxiāo, jūrán zuòdào le píngjià gōngyìng.' },
          { speaker: '女', zh: '他们不仅砍掉了中间加价环节，还用冷链把损耗率压到百分之三以下，农户增收了，市民菜篮子也实惠了。', pinyin: 'Tāmen bùjǐn kǎndiào le zhōngjiān jiājià huánjié, hái yòng lěngliàn bǎ sǔnhàolǜ yādào bǎifēnzhī sān yǐxià, nónghù zēngshōu le, shìmín càilánzi yě shíhuì le.' },
        ],
        questionZh: '这家合作社能够实现平价供应有机农产品的原因是什么？',
        questionPinyin: 'Zhè jiā hézuòshè nénggòu shíxiàn píngjià gōngyìng yǒujī nóngchǎnpǐn de yuányīn shì shénme?',
        options: [
          { label: 'A', zh: '依靠长期政府财政补贴维持低价', pinyin: 'Yīkào chángqī zhèngfǔ cáizhèng bǔtiē wéichí dījià' },
          { label: 'B', zh: '减少中间环节并依托冷链大幅降低损耗', pinyin: 'Jiǎnshǎo zhōngjiān huánjié bìng yītuō lěngliàn dàfú jiàngdī sǔnhào' },
          { label: 'C', zh: '降低了有机种植的检验标准', pinyin: 'Jiàngdī le yǒujī zhòngzhí de jiǎnyàn biāozhǔn' },
          { label: 'D', zh: '压低了合作农户的收购价格', pinyin: 'Yādī le hézuò nónghù de shōugòu jiàgé' },
        ],
        correctIndex: 1,
        explanationVi:
          'Hợp tác xã bán nông sản hữu cơ giá phải chăng (平价) nhờ cắt khâu trung gian bán trực tiếp (直采直销) và dùng chuỗi lạnh ép tỷ lệ hao hụt xuống dưới 3%.',
        relatedVocabIds: ['hsk79-3101', 'hsk79-4810', 'hsk79-5128'],
      },

      // ==================== HSK 7-9: READING (12) ====================
      // Part 1: Match Reply (4)
      {
        id: 'h79-r1',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '这篇跨学科论文既涉及认知语言学，又引入了计算建模，您帮我参谋一下，投哪类期刊更合适？',
        promptPinyin: 'Zhè piān kuàxuékē lùnwén jì shèjí rènzhī yǔyánxué, yòu yǐnrù le jìsuàn jiànmó, nín bāng wǒ cānmóu yíxià, tóu nǎ lèi qīkān gèng héshì?',
        options: [
          { label: 'A', zh: '建议优先考虑注重方法论创新的计算语言学期刊，并突出模型对语言习得理论的验证价值。', pinyin: 'Jiànyì yōuxiān kǎolǜ zhùzhòng fāngfǎlùn chuàngxīn de jìsuàn yǔyánxué qīkān, bìng tūchū móxíng duì yǔyán xídé lǐlùn de yànzhèng jiàzhí.' },
          { label: 'B', zh: '那座百年庄园经过修缮后已重新对外开放。', pinyin: 'Nà zuò bǎinián zhuāngyuán jīngguò xiūshàn hòu yǐ chóngxīn duìwài kāifàng.' },
          { label: 'C', zh: '我实在懒得为这点儿琐事跟人争执。', pinyin: 'Wǒ shízài lǎnde wèi zhè diǎnr suǒshì gēn rén zhēngzhí.' },
          { label: 'D', zh: '这批水果储存不当，已经开始腐烂了。', pinyin: 'Zhè pī shuǐguǒ chǔcún búdàng, yǐjīng kāishǐ fǔlàn le.' },
        ],
        correctIndex: 0,
        explanationVi:
          'Trước lời nhờ cố vấn (参谋) chọn tạp chí học thuật cho bài báo liên ngành ngôn ngữ học nhận thức + mô hình tính toán, đáp án A góp ý chuẩn xác cả loại tạp chí lẫn điểm nhấn bài viết.',
        relatedVocabIds: ['hsk79-0373', 'hsk79-0635'],
      },
      {
        id: 'h79-r2',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '有人说经典文学在快节奏的AI时代已经过时了，您如何回应这种论调？',
        promptPinyin: 'Yǒurén shuō jīngdiǎn wénxué zài kuàijiézòu de AI shídài yǐjīng guòshí le, nín rúhé huíyìng zhè zhǒng lùndiào?',
        options: [
          { label: 'A', zh: '这架客机将于明天凌晨抵达目的地机场。', pinyin: 'Zhè jià kèjī jiāng yú míngtiān língchén dǐdá mùdìdì jīchǎng.' },
          { label: 'B', zh: '技术迭代越快，人们越需要从经典文本中锚定对人性、伦理与生命意义的深层思考。', pinyin: 'Jìshù diédài yuè kuài, rénmen yuè xūyào cóng jīngdiǎn wénběn zhōng máodìng duì rénxìng, lúnlǐ yǔ shēngmìng yìyì de shēncéng sīkǎo.' },
          { label: 'C', zh: '这笔陈年旧账总算在今年年底彻底了结了。', pinyin: 'Zhè bǐ chénnián jiùzhàng zǒngsuàn zài jīnnián niándǐ chèdǐ liǎojié le.' },
          { label: 'D', zh: '他们在危急时刻沿着安全通道顺利逃生。', pinyin: 'Tāmen zài wēijí shíkè yánzhe ānquán tōngdào shùnlì táoshēng.' },
        ],
        correctIndex: 1,
        explanationVi:
          'Câu B phản biện sâu sắc quan điểm văn học kinh điển lỗi thời trong kỷ nguyên AI: công nghệ biến đổi càng nhanh, con người càng cần văn bản kinh điển làm điểm tựa suy tư về nhân tính và đạo đức.',
        relatedVocabIds: ['hsk79-1790', 'hsk79-2704', 'hsk79-3414'],
      },
      {
        id: 'h79-r3',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '这份跨境数据合规方案经过多轮论证，目前最大的争议焦点仍集中在隐私保护与数据流通的权衡上。',
        promptPinyin: 'Zhè fèn kuàjìng shùjù héguī fāng\'àn jīngguò duōlún lùnzhèng, mùqián zuìdà de zhēngyì jiāodiǎn réng jízhōng zài yǐnsī bǎohù yǔ shùjù liútōng de quánhéng shàng.',
        options: [
          { label: 'A', zh: '当年全靠恩师悉心栽培，这份情谊我铭记在心，定当报答。', pinyin: 'Dāngnián quán kào ēnshī xīxīn zāipéi, zhè fèn qíngyì wǒ míngjì-zàixīn, dìngdāng bàodá.' },
          { label: 'B', zh: '这条山路刚修通，颠簸程度比往年减轻了不少。', pinyin: 'Zhè tiáo shānlù gāng xiūtōng, diānbǒ chéngdù bǐ wǎngnián jiǎnqīng le bùshǎo.' },
          { label: 'C', zh: '或许可以引入分级分类监管机制，对脱敏后的非核心数据适度放宽流转门槛。', pinyin: 'Huòxǔ kěyǐ yǐnrù fēnjí fēnlèi jiānguǎn jīzhì, duì tuōmǐn hòu de fēihéxīn shùjù shìdù fàngkuān liúzhuǎn ménkǎn.' },
          { label: 'D', zh: '社区志愿者挨家挨户发放了防火宣传手册。', pinyin: 'Shèqū zhìyuànzhě āijiā-āihù fāfàng le fánghuǒ xuānchuán shǒucè.' },
        ],
        correctIndex: 2,
        explanationVi:
          'Đối diện bài toán cân bằng giữa bảo vệ quyền riêng tư và lưu thông dữ liệu xuyên biên giới, đáp án C đề xuất cơ chế quản lý phân cấp–phân loại và ẩn danh dữ liệu phi cốt lõi rất sát chuyên môn.',
        relatedVocabIds: ['hsk79-1115', 'hsk79-1955', 'hsk79-2665'],
      },
      {
        id: 'h79-r4',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'match_reply',
        promptZh: '在古建筑修复原则上，学界一直存在“修旧如旧”与“可识别性修复”两种路径的讨论，您更倾向于哪种？',
        promptPinyin: 'Zài gǔjiànzhù xiūfù yuánzé shàng, xuéjiè yìzhí cúnzài "xiūjiù-rújiù" yǔ "kěshíbiéxìng xiūfù" liǎng zhǒng lùjìng de tǎolùn, nín gèng qīngxiàngyú nǎ zhǒng?',
        options: [
          { label: 'A', zh: '他穿着十分得体，举止也颇具风度。', pinyin: 'Tā chuānzhuó shífēn détǐ, jǔzhǐ yě pōjù fēngdù.' },
          { label: 'B', zh: '这家老店因租金暴涨不得不搬往郊区。', pinyin: 'Zhè jiā lǎodiàn yīn zūjīn bàozhǎng bùdébù bānwǎng jiāoqū.' },
          { label: 'C', zh: '这段历史公案至今尚未完全尘埃落定。', pinyin: 'Zhè duàn lìshǐ gōng\'àn zhìjīn shàngwèi wánquán chén\'āi-luòdìng.' },
          { label: 'D', zh: '二者并不矛盾，应在保持整体历史风貌的前提下，以详尽档案和细微工艺差异留存时代印记。', pinyin: 'Èrzhě bìng bù máodùn, yīng zài bǎochí zhěngtǐ lìshǐ fēngmào de qiántí xià, yǐ xiángjìn dàng\'àn hé xìwēi gōngyì chāyì liúcún shídài yìnjì.' },
        ],
        correctIndex: 3,
        explanationVi:
          'Câu D thể hiện tư duy học thuật biện chứng bậc cao: dung hòa cả hai trường phái bảo tồn kiến trúc cổ (giữ diện mạo lịch sử tổng thể + lưu dấu thời đại bằng hồ sơ và chi tiết kỹ nghệ).',
        relatedVocabIds: ['hsk79-1197', 'hsk79-1270', 'hsk79-2683'],
      },

      // Part 2: Fill in the Blank (4)
      {
        id: 'h79-r5',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这部建筑史专著在史料考据与空间美学阐释两方面___，堪称该领域的扛鼎之作。',
        promptPinyin: 'Zhè bù jiànzhùshǐ zhuānzhù zài shǐliào kǎojù yǔ kōngjiān měixué chǎnshì liǎng fāngmiàn ___, kānchēng gāi lǐngyù de kángdǐng zhī zuò.',
        options: [
          { label: 'A', zh: '相辅相成', pinyin: 'xiāngfǔ-xiāngchéng' },
          { label: 'B', zh: '对牛弹琴', pinyin: 'duìniú-tánqín' },
          { label: 'C', zh: '针锋相对', pinyin: 'zhēnfēng-xiāngduì' },
          { label: 'D', zh: '挨家挨户', pinyin: 'āijiā-āihù' },
        ],
        correctIndex: 0,
        explanationVi:
          '相辅相成 (bổ trợ lẫn nhau tạo nên sự hoàn chỉnh) ghép hoàn hảo giữa khảo chứng sử liệu và luận giải mỹ học không gian.',
        relatedVocabIds: ['hsk79-4465', 'hsk79-0435', 'hsk79-2318'],
      },
      {
        id: 'h79-r6',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '面对外界的诸多揣测，发言人引述官方原始数据逐一___了事实真相。',
        promptPinyin: 'Miànduì wàijiè de zhūduō chuǎicè, fāyánrén yǐnshù guānfāng yuánshǐ shùjù zhúyī ___ le shìshí zhēnxiàng.',
        options: [
          { label: 'A', zh: '压制', pinyin: 'yāzhì' },
          { label: 'B', zh: '澄清', pinyin: 'chéngqīng' },
          { label: 'C', zh: '腐烂', pinyin: 'fǔlàn' },
          { label: 'D', zh: '解体', pinyin: 'jiětǐ' },
        ],
        correctIndex: 1,
        explanationVi:
          '澄清事实/真相 (làm sáng tỏ sự thật trước những suy đoán/tin đồn) là cụm động-tân trang trọng chuẩn xác bậc C2.',
        relatedVocabIds: ['hsk79-1048', 'hsk79-0497', 'hsk79-0615'],
      },
      {
        id: 'h79-r7',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '优质的启蒙教育不应局限于知识灌输，而应着眼于激发儿童内在的探索欲与创造___。',
        promptPinyin: 'Yōuzhì de qǐméng jiàoyù bùyīng júxiànyú zhīshi guànshū, ér yīng zhuóyǎnyú jīfā értóng nèizài de tànsuǒyù yǔ chuàngzào ___.',
        options: [
          { label: 'A', zh: '马力', pinyin: 'mǎlì' },
          { label: 'B', zh: '管家', pinyin: 'guǎnjiā' },
          { label: 'C', zh: '潜能', pinyin: 'qiánnéng' },
          { label: 'D', zh: '审计', pinyin: 'shěnjì' },
        ],
        correctIndex: 2,
        explanationVi:
          '激发...潜能 (khơi dậy tiềm năng sáng tạo nội tại) là cụm kết hợp học thuật và giáo dục kinh điển.',
        relatedVocabIds: ['hsk79-1499', 'hsk79-2938', 'hsk79-3166'],
      },
      {
        id: 'h79-r8',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'fill_blank',
        promptZh: '这位工艺大师在竹编灯具的榫接结构上___，不费一钉一胶却稳固如磐。',
        promptPinyin: 'Zhè wèi gōngyì dàshī zài zhúbiān dēngjù de sǔnjiē jiégòu shàng ___, búfèi yìdīng-yìjiāo què wěngù-rúpán.',
        options: [
          { label: 'A', zh: '救死扶伤', pinyin: 'jiùsǐ-fúshāng' },
          { label: 'B', zh: '挨家挨户', pinyin: 'āijiā-āihù' },
          { label: 'C', zh: '对牛弹琴', pinyin: 'duìniú-tánqín' },
          { label: 'D', zh: '别具匠心', pinyin: 'biéjù-jiàngxīn' },
        ],
        correctIndex: 3,
        explanationVi:
          '别具匠心 (biéjù-jiàngxīn) ca ngợi sự sáng tạo tài tình, độc đáo trong kiến trúc, thủ công mỹ nghệ hoặc nghệ thuật.',
        relatedVocabIds: ['hsk79-0249', 'hsk79-4284'],
      },

      // Part 3: Reading Passages (4)
      {
        id: 'h79-r9',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '在人类科学史上，范式转换往往并非源于数据的简单叠加，而是始于研究者对既有“常识”的审慎质疑。当旧有理论架构难以解释接连涌现的反常现象时，修修补补式的局部修正终将触及天花板；唯有跳出固有话语体系、重塑底层假设，才能打开全新的认知疆域。正因如此，保持对异见的开放与容错机制，是一个学术共同体永葆活力的基石。',
        passagePinyin:
          'Zài rénlèi kēxuéshǐ shàng, fànshì zhuǎnhuàn wǎngwǎng bìngfēi yuányú shùjù de jiǎndān diéjiā, ér shì shǐyú yánjiūzhě duì jìyǒu "chángshí" de shěnshèn zhìyí. Dāng jiùyǒu lǐlùn jiàgòu nányǐ jiěshì jiēlián yǒngxiàn de fǎncháng xiànxiàng shí, xiūxiū-bǔbǔ shì de júbù xiūzhèng zhōngjiāng chùjí tiānhuābǎn; wéiyǒu tiàochū gùyǒu huàyǔ tǐxì, chóngsù dǐcéng jiǎshè, cáinéng dǎkāi quánxīn de rènzhī jiāngyù. Zhèng yīn rúcǐ, bǎochí duì yìjiàn de kāifàng yǔ róngcuò jīzhì, shì yí ge xuéshù gòngtóngtǐ yǒngbǎo huólì de jīshí.',
        promptZh: '根据短文，推动科学“范式转换”的根本动力是什么？',
        promptPinyin: 'Gēnjù duǎnwén, tuīdòng kēxué "fànshì zhuǎnhuàn" de gēnběn dònglì shì shénme?',
        options: [
          { label: 'A', zh: '敢于质疑固有假设并重构底层理论框架', pinyin: 'Gǎnyú zhìyí gùyǒu jiǎshè bìng chónggòu dǐcéng lǐlùn kuàngjià' },
          { label: 'B', zh: '持续增加重复性实验数据的数量叠加', pinyin: 'Chíxù zēngjiā chóngfùxìng shíyàn shùjù de shùliàng diéjiā' },
          { label: 'C', zh: '严格压制学术共同体内部的反对声音', pinyin: 'Yángé yāzhì xuéshù gòngtóngtǐ nèibù de fǎnduì shēngyīn' },
          { label: 'D', zh: '对旧有理论进行永无止境的局部修补', pinyin: 'Duì jiùyǒu lǐlùn jìnxíng yǒngwú-zhǐjìng de júbù xiūbǔ' },
        ],
        correctIndex: 0,
        explanationVi:
          'Đoạn văn học thuật về "chuyển dịch hệ hình" (范式转换) khẳng định động lực cốt lõi không phải cộng dồn dữ liệu hay vá víu cục bộ, mà là hoài nghi tỉnh táo với lẽ thường và tái cấu trúc giả định nền tảng.',
        relatedVocabIds: ['hsk79-1415', 'hsk79-4013', 'hsk79-0267'],
      },
      {
        id: 'h79-r10',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '翻译从来不是两种语言符号之间机械的词典对换，而是一场跨越语境、历史与文化潜台词的创造性协商。译者既要忠实于原文的思想肌理与情感张力，又须顾及译入语读者的接受习惯；若一味追求字面对应，往往会生硬晦涩，而过度归化又易消解异域文化的独特韵味。如何在“信”与“达”之间拿捏分寸，正是文学翻译最迷人也最见功力之处。',
        passagePinyin:
          'Fānyì cónglái búshì liǎng zhǒng yǔyán fúhào zhījiān jīxiè de cídiǎn duìhuàn, ér shì yì chǎng kuàyuè yǔjìng, lìshǐ yǔ wénhuà qiántáicí de chuàngzàoxìng xiéshāng. Yìzhě jì yào zhōngshí yú yuánwén de sīxiǎng jīlǐ yǔ qínggǎn zhānglì, yòu xū gùjí yìrùyǔ dúzhě de jiēshòu xíguàn; ruò yíwèi zhuīqiú zìmiàn duìyìng, wǎngwǎng huì shēngyìng huìsè, ér guòdù guīhuà yòu yì xiāojiě yìyù wénhuà de dútè yùnwèi. Rúhé zài "xìn" yǔ "dá" zhījiān nániē fēncùn, zhèngshì wénxué fānyì zuì mírén yě zuì jiàn gōnglì zhī chù.',
        promptZh: '作者认为文学翻译最大的难度和魅力在于什么？',
        promptPinyin: 'Zuòzhě rènwéi wénxué fānyì zuìdà de nándù hé mèilì zàiyú shénme?',
        options: [
          { label: 'A', zh: '逐字逐句实现字典释义的绝对一致', pinyin: 'Zhúzì-zhújù shíxiàn zìdiǎn shìyì de juéduì yízhì' },
          { label: 'B', zh: '在忠实原文韵味与契合译语习惯之间把握平衡', pinyin: 'Zài zhōngshí yuánwén yùnwèi yǔ qìhé yìyǔ xíguàn zhījiān bǎwò pínghéng' },
          { label: 'C', zh: '彻底抹去原文中的异域文化特征', pinyin: 'Chèdǐ mǒqù yuánwén zhōng de yìyù wénhuà tèzhēng' },
          { label: 'D', zh: '完全依赖人工智能自动完成文本转换', pinyin: 'Wánquán yīlài réngōng zhìnéng zìdòng wánchéng wénběn zhuǎnhuàn' },
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn văn bàn về dịch thuật văn học: tránh hai cực đoan dịch bám chữ cứng nhắc và bản địa hóa quá mức; nghệ thuật nằm ở việc cân đong chừng mực giữa "Tín" (trung thực) và "Đạt" (trôi chảy tự nhiên).',
        relatedVocabIds: ['hsk79-1150', 'hsk79-1386', 'hsk79-1452'],
      },
      {
        id: 'h79-r11',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '在全球产业链重构与极端气候频发的双重背景下，衡量区域经济竞争力的标尺正发生微妙转向：过去被奉为圭臬的“极致低成本”模式，因缓冲余地过小而在突发冲击面前显得异常脆弱；取而代之的，是对供应链“韧性”的高度重视。通过构建多元化供应网络、布局绿色算力与本地化应急产能，经济体虽需在短期内承担一定冗余成本，却换来了抵御外部剧烈震荡的长期底气。',
        passagePinyin:
          'Zài quánqiú chǎnyèliàn chónggòu yǔ jíduān qìhòu pínfā de shuāngchóng bèijǐng xià, héngliáng qūyù jīngjì jìngzhēnglì de biāochǐ zhèng fāshēng wēimiào zhuǎnxiàng: guòqù bèi fèngwéi guīniè de "jízhì dīchéngběn" móshì, yīn huǎnchōng yúdì guòxiǎo ér zài tūfā chōngjī miànqián xiǎnde yìcháng cuìruò; qǔ\'érdàizhī de, shì duì gōngyìngliàn "rènxìng" de gāodù zhòngshì. Tōngguò gòujiàn duōyuánhuà gōngyìng wǎngluò, bùjú lǜsè suànlì yǔ běndìhuà yìngjí chǎnnéng, jīngjìtǐ suī xū zài duǎnqī nèi chéngdān yídìng rǒngyú chéngběn, què huànlái le dǐyù wàibù jùliè zhèndàng de chángqī dǐqì.',
        promptZh: '与过去相比，如今区域经济竞争力评价标准发生了怎样的变化？',
        promptPinyin: 'Yǔ guòqù xiāngbǐ, rújīn qūyù jīngjì jìngzhēnglì píngjià biāozhǔn fāshēng le zěnyàng de biànhuà?',
        options: [
          { label: 'A', zh: '更加执着于压榨供应链的最后一分成本', pinyin: 'Gèngjiā zhízhuó yú yāzhà gōngyìngliàn de zuìhòu yì fēn chéngběn' },
          { label: 'B', zh: '不再关注绿色能源与本地产能建设', pinyin: 'Búzài guānzhù lǜsè néngyuán yǔ běndì chǎnnéng jiànshè' },
          { label: 'C', zh: '从片面追求极致低成本转向重视供应链韧性', pinyin: 'Cóng piànmiàn zhuīqiú jízhì dīchéngběn zhuǎnxiàng zhòngshì gōngyìngliàn rènxìng' },
          { label: 'D', zh: '完全放弃跨国贸易而走向封闭自守', pinyin: 'Wánquán fàngqì kuàguó màoyì ér zǒuxiàng fēngbì-zìshǒu' },
        ],
        correctIndex: 2,
        explanationVi:
          'Thước đo cạnh tranh kinh tế đang chuyển từ tôn sùng mô hình "chi phí thấp cực đoan" vốn mong manh sang đề cao "sức chống chịu/độ bền dẻo" (韧性) của chuỗi cung ứng.',
        relatedVocabIds: ['hsk79-3346', 'hsk79-0438', 'hsk79-1404'],
      },
      {
        id: 'h79-r12',
        kind: 'reading_mcq',
        section: 'reading',
        subType: 'passage',
        passageZh:
          '考古学之所以令人着迷，不仅在于它能发掘出流光溢彩的青铜器与金银重宝，更在于它通过一枚残缺的陶片、几粒碳化的稻谷，还原出史书中未曾着墨的普通先民日常。如果说传世文献勾勒了历史宏阔的骨架，那么考古遗存则为这段过往注入了有温度的血肉。二重证据法将地下遗物与纸上记载相互印证，使遥远的文明得以立体鲜活地重现于今人眼前。',
        passagePinyin:
          'Kǎogǔxué zhīsuǒyǐ lìngrén zháomí, bùjǐn zàiyú tā néng fājué chū liúguāng-yìcǎi de qīngtóngqì yǔ jīnyín zhòngbǎo, gèng zàiyú tā tōngguò yì méi cánquē de táopiàn, jǐ lì tànhuà de dàogǔ, huányuán chū shǐshū zhōng wèicéng zhuómò de pǔtōng xiānmín rìcháng. Rúguǒ shuō chuánshì wénxiàn gōulè le lìshǐ hóngkuò de gǔjià, nàme kǎogǔ yícún zé wèi zhè duàn guòwǎng zhùrù le yǒu wēndù de xuèròu. Èrchóng zhèngjùfǎ jiāng dìxià yíwù yǔ zhǐshàng jìzǎi xiānghù yìnzhèng, shǐ yáoyuǎn de wénmíng déyǐ lìtǐ xiānhuó de chóngxiàn yú jīnrén yǎnqián.',
        promptZh: '作者用“骨架”和“血肉”的比喻，意在说明什么？',
        promptPinyin: 'Zuòzhě yòng "gǔjià" hé "xuèròu" de bǐyù, yìzài shuōmíng shénme?',
        options: [
          { label: 'A', zh: '传世史书完全不可信，应全部推翻', pinyin: 'Chuánshì shǐshū wánquán bù kěxìn, yīng quánbù tuīfān' },
          { label: 'B', zh: '考古发掘的价值仅限于发现贵重金银器', pinyin: 'Kǎogǔ fājué de jiàzhí jǐnxiànyú fāxiàn guìzhòng jīnyínqì' },
          { label: 'C', zh: '普通先民的生活细节毫无研究意义', pinyin: 'Pǔtōng xiānmín de shēnghuó xìjié háowú yánjiū yìyì' },
          { label: 'D', zh: '文献记载与考古遗存相辅相成，共同还原立体历史', pinyin: 'Wénxiàn jìzǎi yǔ kǎogǔ yícún xiāngfǔ-xiāngchéng, gòngtóng huányuán lìtǐ lìshǐ' },
        ],
        correctIndex: 3,
        explanationVi:
          'Ẩn dụ "khung xương" (tư liệu sử sách lưu truyền) và "da thịt có hơi ấm" (di vật khảo cổ) nhằm minh họa phương pháp "nhị trùng chứng cứ" (二重证据法): cả hai đối chiếu, bổ trợ lẫn nhau để tái hiện lịch sử sống động.',
        relatedVocabIds: ['hsk79-4465', 'hsk79-3308', 'hsk79-0379'],
      },

      // ==================== HSK 7-9: WRITING (8) ====================
      // Part 1: Reorder (5)
      {
        id: 'h79-w1',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc học thuật 与其说...不如说...)',
        tokens: ['不如说', '是一种思维范式的革新', '是工具的升级', '与其说', '这场变革'],
        correctSentence: '与其说这场变革是工具的升级，不如说是一种思维范式的革新。',
        acceptedVariants: ['这场变革与其说是工具的升级，不如说是一种思维范式的革新。'],
        pinyin: 'Yǔqí shuō zhè chǎng biàngé shì gōngjù de shēngjí, bùrú shuō shì yì zhǒng sīwéi fànshì de géxīn.',
        explanationVi:
          'Cấu trúc biện luận chuẩn C2: 与其说 A 是 X，不如说(它)是 Y = "Thay vì nói cuộc biến đổi này là sự nâng cấp công cụ, chi bằng nói đó là một cuộc cách tân hệ hình tư duy."',
        relatedVocabIds: ['hsk79-0215', 'hsk79-1346'],
      },
      {
        id: 'h79-w2',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc nhượng bộ văn viết 固然...但...)',
        tokens: ['固然重要', '但若缺乏制度保障', '便难以长久运作', '个体自觉'],
        correctSentence: '个体自觉固然重要，但若缺乏制度保障，便难以长久运作。',
        pinyin: 'Gètǐ zìjué gùrán zhòngyào, dàn ruò quēfá zhìdù bǎozhàng, biàn nányǐ chángjiǔ yùnzuò.',
        explanationVi:
          'Cấu trúc nhượng bộ nghị luận: A + 固然 + thừa nhận (重要), 但若 + giả thiết trái chiều (缺乏制度保障), 便 + hệ quả (难以长久运作).',
        relatedVocabIds: ['hsk79-1456', 'hsk79-5085'],
      },
      {
        id: 'h79-w3',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc văn viết 宁可...也绝不...)',
        tokens: ['放低科研底线', '宁可', '推迟发布成果', '也绝不', '该实验室'],
        correctSentence: '该实验室宁可推迟发布成果，也绝不放低科研底线。',
        pinyin: 'Gāi shíyànshì nìngkě tuīchí fābù chéngguǒ, yě juébù fàngdī kēyán dǐxiàn.',
        explanationVi:
          'Cấu trúc khẳng định lập trường kiên định: Chủ ngữ (该实验室) + 宁可 + điều chấp nhận thiệt thòi (推迟发布成果), 也绝不 + điều kiên quyết khước từ (放低科研底线).',
        relatedVocabIds: ['hsk79-0848', 'hsk79-2977'],
      },
      {
        id: 'h79-w4',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Cấu trúc khẳng định tuyệt đối 毋庸置疑)',
        tokens: ['司法公正', '长治久安的基石', '毋庸置疑', '是维护社会'],
        correctSentence: '毋庸置疑，司法公正是维护社会长治久安的基石。',
        pinyin: 'Wúyōng-zhìyí, sīfǎ gōngzhèng shì wéihù shèhuì chángzhì-jiǔ\'ān de jīshí.',
        explanationVi:
          'Thành ngữ dẫn đề 毋庸置疑 (không còn nghi ngờ gì nữa) mở đầu câu nghị luận, theo sau là mệnh đề phán đoán 司法公正是维护社会长治久安的基石.',
        relatedVocabIds: ['hsk79-3845', 'hsk79-1710'],
      },
      {
        id: 'h79-w5',
        kind: 'writing_reorder',
        section: 'writing',
        promptVi: 'Sắp xếp các từ sau thành câu hoàn chỉnh (Câu phản vấn hùng biện 岂能...)',
        tokens: ['仅凭片面传闻', '便草率下结论', '在未核实真相前', '我们', '岂能'],
        correctSentence: '在未核实真相前，我们岂能仅凭片面传闻便草率下结论？',
        acceptedVariants: ['我们岂能在未核实真相前仅凭片面传闻便草率下结论？'],
        pinyin: 'Zài wèi héshí zhēnxiàng qián, wǒmen qǐnéng jǐnpíng piànmiàn chuánwén biàn cǎoshuài xià jiélùn?',
        explanationVi:
          'Phó từ phản vấn văn viết 岂能 (lẽ nào có thể) nhấn mạnh sắc thái phủ định mạnh mẽ: "Trước khi xác minh sự thật, chúng ta lẽ nào chỉ dựa vào tin đồn phiến diện mà vội kết luận?"',
        relatedVocabIds: ['hsk79-0403', 'hsk79-0627', 'hsk79-1642'],
      },

      // Part 2: Writing Cloze (3)
      {
        id: 'h79-w6',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '技术创新与制度完善',
        sentenceAfter: '，共同推动数字经济高质量发展。',
        targetPinyin: 'xiāngfǔ-xiāngchéng',
        hintVi: 'tương phụ tương thành, bổ trợ lẫn nhau',
        correctHanzi: '相辅相成',
        quickChoices: ['相辅相成', '针锋相对', '对牛弹琴', '截然不同'],
        explanationVi:
          '相辅相成 (xiāngfǔ-xiāngchéng) diễn tả hai yếu tố hỗ trợ, bổ khuyết cho nhau để cùng phát huy hiệu quả tối đa.',
        relatedVocabIds: ['hsk79-4465', 'hsk79-0635'],
      },
      {
        id: 'h79-w7',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '为避免误解持续发酵，主办方第一时间召开说明会，公开',
        sentenceAfter: '了评分细则。',
        targetPinyin: 'chéngqīng',
        hintVi: 'làm rõ, đính chính sáng tỏ',
        correctHanzi: '澄清',
        quickChoices: ['压制', '澄清', '遗忘', '摸索'],
        explanationVi:
          '澄清 (chéngqīng) = làm sáng tỏ (hiểu lầm, tin đồn, quy tắc) trong bối cảnh truyền thông, pháp lý và công vụ.',
        relatedVocabIds: ['hsk79-0497', 'hsk79-1036'],
      },
      {
        id: 'h79-w8',
        kind: 'writing_cloze',
        section: 'writing',
        sentenceBefore: '这座园林借山引水、移步换景，在空间布局上堪称',
        sentenceAfter: '。',
        targetPinyin: 'biéjù-jiàngxīn',
        hintVi: 'độc đáo tài tình, giàu tâm huyết sáng tạo',
        correctHanzi: '别具匠心',
        quickChoices: ['救死扶伤', '挨家挨户', '别具匠心', '循规蹈矩'],
        explanationVi:
          '别具匠心 (biéjù-jiàngxīn) khen ngợi bố cục, thiết kế nghệ thuật hoặc kiến trúc mang dấu ấn sáng tạo độc đáo tinh tế.',
        relatedVocabIds: ['hsk79-0249', 'hsk79-0337', 'hsk79-2318'],
      },
    ],
  },
];

