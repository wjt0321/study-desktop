/**
 * 四升五暑期学习材料层
 * 为 studyPlanSummer4to5 中的每个任务提供可直接使用的学习材料。
 * 材料以自包含为原则：古诗/文言可写全，现代课文只提供字词表/提示卡，
 * 数学/英语/习惯均为自编内容。
 */

export type MaterialSectionType =
  | 'text'
  | 'list'
  | 'poem'
  | 'questions'
  | 'checklist'
  | 'dialogue'
  | 'template'

export type MaterialSection = {
  title: string
  type: MaterialSectionType
  content?: string
  items?: string[]
}

export type StudyMaterial = {
  taskId: string
  sections: MaterialSection[]
}

const commonChecklist = {
  prepare: {
    title: '学习前检查清单',
    type: 'checklist' as const,
    items: ['书桌整洁，只放当前科目用品', '准备好笔、橡皮、草稿本', '水杯放在顺手但不碍事的地方', '手机/平板放在视线外'],
  },
  review: {
    title: '完成后检查清单',
    type: 'checklist' as const,
    items: ['题目是否全部做完', '错题是否用红笔订正', '学习用品是否归位', '任务本上是否打勾'],
  },
  reading: {
    title: '阅读提示卡',
    type: 'text' as const,
    content:
      '阅读时先通读一遍，第二遍边读边画关键词。读完后用一句话说清：主要人物是谁？发生了什么事？结果怎样？',
  },
  writing: {
    title: '作文三步法',
    type: 'text' as const,
    content:
      '1. 想：确定要写什么，列出 3 个关键内容。\n2. 写：按顺序写下来，尽量写具体。\n3. 改：大声读一遍，把不通顺的地方改顺。',
  },
}

export const studyMaterialsSummer4to5: StudyMaterial[] = [
  // ==================== 第 1 周 ====================
  {
    taskId: 'w1d1-chinese',
    sections: [
      {
        title: '四下古诗三首',
        type: 'poem',
        content:
          '《四时田园杂兴·其二十五》\n[宋] 范成大\n梅子金黄杏子肥，麦花雪白菜花稀。\n日长篱落无人过，惟有蜻蜓蛱蝶飞。\n\n《宿新市徐公店》\n[宋] 杨万里\n篱落疏疏一径深，树头新绿未成阴。\n儿童急走追黄蝶，飞入菜花无处寻。\n\n《清平乐·村居》\n[宋] 辛弃疾\n茅檐低小，溪上青青草。\n醉里吴音相媚好，白发谁家翁媪？\n大儿锄豆溪东，中儿正织鸡笼。\n最喜小儿亡赖，溪头卧剥莲蓬。',
      },
      {
        title: '易错字音',
        type: 'list',
        items: ['杂兴（xìng）', '篱落（lí）', '蛱蝶（jiá）', '疏疏（shū）', '翁媪（ǎo）', '亡赖（wú）'],
      },
    ],
  },
  {
    taskId: 'w1d1-math',
    sections: [
      {
        title: '口算摸底 30 题',
        type: 'questions',
        items: [
          '25 + 36 = ', '72 - 48 = ', '18 × 5 = ', '96 ÷ 6 = ', '120 + 85 = ',
          '300 - 147 = ', '24 × 30 = ', '560 ÷ 7 = ', '45 + 78 = ', '1000 - 625 = ',
          '36 × 4 = ', '84 ÷ 4 = ', '150 + 250 = ', '720 - 380 = ', '19 × 6 = ',
          '91 ÷ 7 = ', '64 + 79 = ', '500 - 267 = ', '23 × 40 = ', '630 ÷ 9 = ',
          '38 + 57 = ', '800 - 456 = ', '27 × 5 = ', '104 ÷ 8 = ', '175 + 225 = ',
          '900 - 534 = ', '31 × 7 = ', '117 ÷ 9 = ', '46 + 95 = ', '1000 - 789 = ',
        ],
      },
      {
        title: '核对点',
        type: 'text',
        content: '正确答案范围：加减法注意进退位；乘法可用拆分法验算；除法用“商 × 除数 = 被除数”验算。',
      },
    ],
  },
  {
    taskId: 'w1d1-english',
    sections: [
      {
        title: '四下 Unit 1–8 核心词抽查',
        type: 'list',
        items: [
          'Chinese', 'Maths', 'English', 'Art', 'PE', 'Music', 'Science',
          'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
          'get up', 'go to school', 'have lunch', 'play football', 'go home', 'homework',
          'watch TV', 'go to bed', 'season', 'spring', 'summer', 'autumn', 'winter',
          'warm', 'hot', 'cool', 'cold', 'whose', 'dress', 'trousers', 'party',
          'tired', 'ill', 'matter', 'cough', 'headache', 'take care'
        ],
      },
      {
        title: '听写小提示',
        type: 'text',
        content: '家长读英文，孩子写中文意思和英文拼写。每词限时 15 秒，写完后孩子自己对照批改。',
      },
    ],
  },
  {
    taskId: 'w1d1-habit',
    sections: [
      {
        title: '学习角整理清单',
        type: 'checklist',
        items: ['清空桌面杂物', '把语数英课本摆到固定位置', '准备任务本/错题本/摘抄本', '台灯亮度合适', '椅子高度合适'],
      },
      {
        title: '任务本模板',
        type: 'template',
        content: '日期：____\n今天我要完成：\n1. ________________\n2. ________________\n3. ________________\n4. ________________\n完成打勾：□ □ □ □',
      },
    ],
  },

  {
    taskId: 'w1d2-chinese',
    sections: [
      {
        title: '四下易错字词表',
        type: 'list',
        items: ['末/未', '辟/譬', '隧/遂', '笨/苯', '迟钝/顿', '描绘/惠', '健康/慷', '病灶/造', '幽门/幼', '预防/妨'],
      },
      {
        title: '辨字小窍门',
        type: 'text',
        content: '形近字重点看“不一样的那部分”，用彩笔标出差异，比如“末”上面一横长，“未”下面一横长。',
      },
    ],
  },
  {
    taskId: 'w1d2-math',
    sections: [
      {
        title: '四则混合运算 10 题',
        type: 'questions',
        items: [
          '120 - 36 + 24 = ',
          '48 ÷ 6 × 7 = ',
          '25 + 75 ÷ 5 = ',
          '(36 + 64) × 2 = ',
          '100 - 4 × 15 = ',
          '72 ÷ (12 - 4) = ',
          '18 × 5 - 40 = ',
          '(80 + 40) ÷ 4 = ',
          '60 + 30 × 2 = ',
          '90 ÷ (3 × 3) = ',
        ],
      },
      {
        title: '简便计算 8 题',
        type: 'questions',
        items: [
          '37 + 58 + 63 = ',
          '25 × 17 × 4 = ',
          '48 + 79 + 52 = ',
          '125 × 23 × 8 = ',
          '99 × 37 + 37 = ',
          '102 × 56 = ',
          '78 × 101 - 78 = ',
          '78 + 46 + 22 + 54 = ',
        ],
      },
    ],
  },
  {
    taskId: 'w1d2-english',
    sections: [
      {
        title: 'Unit 1–2 单词表',
        type: 'list',
        items: [
          'Chinese 语文', 'Maths 数学', 'English 英语', 'Art 美术', 'PE 体育',
          'Music 音乐', 'Science 科学', 'Wednesday 星期三', 'Saturday 星期六',
          'Sunday 星期日', 'get up 起床', 'every day 每天'
        ],
      },
      {
        title: '句型小练',
        type: 'dialogue',
        content:
          'A: What subjects do you like?\nB: I like Chinese and Maths.\nA: When do you get up?\nB: I get up at seven every day.',
      },
    ],
  },
  {
    taskId: 'w1d2-habit',
    sections: [
      {
        title: '今日运动建议',
        type: 'checklist',
        items: ['热身 5 分钟（原地高抬腿、活动关节）', '跳绳 3 组，每组 1 分钟', '休息 1 分钟，做开合跳 30 个', '拉伸 5 分钟（小腿、大腿、手臂）'],
      },
      {
        title: '运动记录',
        type: 'template',
        content: '项目：____\n时长：____ 分钟\n感受：____',
      },
    ],
  },

  {
    taskId: 'w1d3-chinese',
    sections: [
      commonChecklist.reading,
      {
        title: '概括小练习',
        type: 'questions',
        items: [
          '1. 请用一句话说说《小英雄雨来》讲了谁、做了什么。',
          '2. 故事中最让你紧张的情节是什么？',
          '3. 你觉得雨来是个怎样的孩子？',
        ],
      },
    ],
  },
  {
    taskId: 'w1d3-math',
    sections: [
      {
        title: '画线段图应用题 3 道',
        type: 'questions',
        items: [
          '1. 小明和小红共有 86 本课外书，小明比小红多 14 本。两人各有多少本？',
          '2. 学校买来篮球和足球共 45 个，篮球是足球的 4 倍。篮球和足球各多少个？',
          '3. 甲乙两地相距 360 千米，两车同时相向而行，甲车每小时行 60 千米，乙车每小时行 80 千米，几小时后相遇？',
        ],
      },
      {
        title: '画线段图提示',
        type: 'text',
        content: '先画一条线段表示“较小的量”，再根据倍数或多出的部分画出另一条线段，最后标上总数。',
      },
    ],
  },
  {
    taskId: 'w1d3-english',
    sections: [
      {
        title: 'Unit 3–4 单词表',
        type: 'list',
        items: [
          'usually 通常', 'go to school 去上学', 'in the morning 在上午',
          'have lunch 吃午饭', 'play football 踢足球', 'go home 回家',
          'homework 家庭作业', 'watch TV 看电视', 'go to bed 睡觉',
          'drawing 画画', 'park 公园', 'boat 小船', 'river 河'
        ],
      },
      {
        title: '我的一天小短文模板',
        type: 'template',
        content:
          'I usually get up at _____. In the morning, I _____. I have lunch at _____. In the afternoon, I _____. I go home at _____. I do my homework at _____. I go to bed at _____.',
      },
    ],
  },
  {
    taskId: 'w1d3-habit',
    sections: [
      {
        title: '今日阅读记录卡',
        type: 'template',
        content:
          '书名：____\n阅读页码：____\n今天读到的有趣内容：____\n新学到的词：____\n一句话读后感：____',
      },
      {
        title: '推荐书目',
        type: 'list',
        items: ['《中国民间故事》', '《夏洛的网》', '《草房子》', '《昆虫记》'],
      },
    ],
  },

  {
    taskId: 'w1d4-chinese',
    sections: [
      commonChecklist.writing,
      {
        title: '周记题目备选',
        type: 'list',
        items: ['暑假里的一天', '我学会了一项新本领', '一次有趣的外出', '我最喜欢的一顿饭'],
      },
    ],
  },
  {
    taskId: 'w1d4-math',
    sections: [
      {
        title: '大数读写与近似数',
        type: 'questions',
        items: [
          '1. 读出下面各数：3,560,000； 40,080,000； 5,000,500,000',
          '2. 写出下面各数：六百万零八； 三千零五十万零七百',
          '3. 改写成用“万”作单位：2,500,000 = ',
          '4. 改写成用“亿”作单位：3,600,000,000 = ',
          '5. 省略万位后面的尾数：456,789 ≈ ',
          '6. 省略亿位后面的尾数：2,349,000,000 ≈ ',
        ],
      },
      {
        title: '方法提示',
        type: 'text',
        content: '求近似数用“四舍五入法”：看保留位数的下一位，小于 5 舍去，等于或大于 5 进一。',
      },
    ],
  },
  {
    taskId: 'w1d4-english',
    sections: [
      {
        title: 'Unit 5–6 单词表',
        type: 'list',
        items: [
          'season 季节', 'spring 春天', 'summer 夏天', 'autumn 秋天', 'winter 冬天',
          'whose 谁的', 'dress 连衣裙', 'trousers 裤子', 'party 聚会', 'glove 手套',
          'coat 外套', 'sweater 毛衣'
        ],
      },
      {
        title: 'whose 问答练习',
        type: 'questions',
        items: [
          '1. Whose dress is this? → It\'s my sister\'s.',
          '2. Whose gloves are these? → They\'re my mother\'s.',
          '3. 自己编 2 个 whose 问句并回答。',
        ],
      },
    ],
  },
  {
    taskId: 'w1d4-habit',
    sections: [
      {
        title: '睡前整理清单',
        type: 'checklist',
        items: ['把明天要穿的衣服准备好', '书包/学习用品放在门口', '书桌收拾干净', '定好明天闹钟', '9:30 前上床'],
      },
    ],
  },

  {
    taskId: 'w1d5-chinese',
    sections: [
      {
        title: '阅读理解自练短文',
        type: 'text',
        content:
          '《小猫钓鱼》\n\n一天，猫妈妈带着小猫去河边钓鱼。小猫一会儿捉蜻蜓，一会儿追蝴蝶，半天也没钓到一条鱼。猫妈妈却专心致志，钓了一条又一条。小猫很羡慕，就问：“妈妈，你怎么钓这么多？”猫妈妈说：“钓鱼要专心，不能三心二意。”小猫听了，坐下来认真钓鱼，不一会儿也钓到了一条大鱼。',
      },
      {
        title: '阅读理解题',
        type: 'questions',
        items: [
          '1. 短文讲了一件什么事？',
          '2. 一开始小猫为什么钓不到鱼？',
          '3. 从短文中找一个表示“专心”的词语。',
          '4. 你从这个故事里明白了什么道理？',
        ],
      },
    ],
  },
  {
    taskId: 'w1d5-math',
    sections: [
      {
        title: '错题本模板',
        type: 'template',
        content:
          '日期：____\n原题：____\n错误答案：____\n错误原因：□计算错 □审题错 □思路错\n正确解法：____\n我的提醒：____',
      },
      {
        title: '分类提示',
        type: 'text',
        content: '把错题分成三类：①会做的但算错 ②审题不认真 ③完全不会做。第③类要重点问家长或查资料。',
      },
    ],
  },
  {
    taskId: 'w1d5-english',
    sections: [
      {
        title: 'Unit 7–8 单词表',
        type: 'list',
        items: [
          'tired 累的', 'ill 生病的', 'hot 热的', 'cold 冷的', 'hungry 饿的',
          'thirsty 渴的', 'matter 事情', 'cough 咳嗽', 'headache 头疼', 'take care 保重'
        ],
      },
      {
        title: '电话对话模板',
        type: 'dialogue',
        content:
          'A: Hello, may I speak to Lily?\nB: Speaking.\nA: This is Tom. How are you?\nB: I have a cough and a headache.\nA: I\'m sorry to hear that. Take care.\nB: Thank you.',
      },
    ],
  },
  {
    taskId: 'w1d5-habit',
    sections: [
      {
        title: '周末复盘三问',
        type: 'questions',
        items: [
          '1. 本周哪一科完成得最轻松？',
          '2. 本周哪一科最吃力？为什么？',
          '3. 下周我要重点加强什么？',
        ],
      },
      {
        title: '复盘表',
        type: 'template',
        content: '科目 | 完成度 | 困难点 | 下周重点\n语文 | ____ | ____ | ____\n数学 | ____ | ____ | ____\n英语 | ____ | ____ | ____',
      },
    ],
  },

  // ==================== 第 2 周 ====================
  {
    taskId: 'w2d6-chinese',
    sections: [
      {
        title: '五上第一单元字词预习',
        type: 'list',
        items: [
          '适宜', '白鹤', '嫌弃', '朱红', '嵌入', '玻璃框', '镜匣', '望哨',
          '恩惠', '韵', '播种', '浇水', '吩咐', '榨油', '爱慕', '体面',
          '桂花', '木兰花', '糕饼', '至少', '完整', '茶叶', '缠绕'
        ],
      },
      {
        title: '预习方法',
        type: 'text',
        content: '先读准字音，再组词，最后抄写 3 遍。用红笔标出你觉得最难写的字。',
      },
    ],
  },
  {
    taskId: 'w2d6-math',
    sections: [
      {
        title: '小数的意义',
        type: 'text',
        content:
          '小数表示十分之几、百分之几、千分之几……\n0.1 = 1/10\n0.25 = 25/100\n0.375 = 375/1000',
      },
      {
        title: '小数读写练习',
        type: 'questions',
        items: [
          '1. 0.8 读作：____',
          '2. 零点零五 写作：____',
          '3. 3.14 表示：____',
          '4. 把 1 元平均分成 10 份，每份是 ____ 元，也就是 ____ 角。',
        ],
      },
    ],
  },
  {
    taskId: 'w2d6-english',
    sections: [
      {
        title: 'there be 句型口诀',
        type: 'text',
        content:
          '表示“某地有某物”用 there be。\n单数/不可数：There is + a/an/量词 + 名词\n复数：There are + 复数名词',
      },
      {
        title: 'there be 练习',
        type: 'questions',
        items: [
          '1. 我的房间里有一张床。→ There _____ a bed in my room.',
          '2. 桌子上有两本书。→ There _____ two books on the desk.',
          '3. 公园里有一些花。→ There _____ some flowers in the park.',
          '4. 用 there be 描述你的房间，写 5 句。',
        ],
      },
    ],
  },
  {
    taskId: 'w2d6-habit',
    sections: [
      {
        title: '晨读内容建议',
        type: 'list',
        items: ['古诗一首（朗读 3 遍）', '英语课文一段（跟读 2 遍）', '好词好句摘抄（读 2 遍）'],
      },
      {
        title: '晨读记录',
        type: 'template',
        content: '日期：____\n朗读内容：____\n时长：____ 分钟\n自我感觉：□顺 □一般 □卡壳',
      },
    ],
  },

  {
    taskId: 'w2d7-chinese',
    sections: [
      {
        title: '《白鹭》赏析提示卡',
        type: 'text',
        content:
          '《白鹭》是郭沫若写的散文。作者把白鹭比作“一首精巧的诗”，描绘了白鹭的外形和生活画面。朗读时注意：\n1. 读出白鹭的优雅、宁静。\n2. 划出比喻句和拟人句。\n3. 摘抄一句你最喜欢的句子。',
      },
      {
        title: '好句摘抄',
        type: 'text',
        content: '示例：\n“色素的配合，身段的大小，一切都很适宜。”\n“在清水田里，时有一只两只白鹭站着钓鱼，整个的田便成了一幅嵌在玻璃框里的画。”',
      },
    ],
  },
  {
    taskId: 'w2d7-math',
    sections: [
      {
        title: '小数加减法竖式 12 题',
        type: 'questions',
        items: [
          '3.25 + 1.74 = ',
          '8.6 - 2.4 = ',
          '5.36 + 2.18 = ',
          '10.5 - 4.75 = ',
          '0.8 + 0.25 = ',
          '6.3 - 1.95 = ',
          '2.46 + 3.54 = ',
          '9 - 3.6 = ',
          '4.05 + 1.95 = ',
          '7.2 - 3.86 = ',
          '0.36 + 0.64 = ',
          '5 - 0.75 = ',
        ],
      },
      {
        title: '计算要点',
        type: 'text',
        content: '小数加减法：小数点对齐，从末位算起。位数不够时，在末尾补 0 再算。',
      },
    ],
  },
  {
    taskId: 'w2d7-english',
    sections: [
      {
        title: '方位介词图示说明',
        type: 'text',
        content:
          'in front of 在……前面\nbeside / next to 在……旁边\nbetween 在……中间\nbehind 在……后面\nnear 在……附近',
      },
      {
        title: '方位练习',
        type: 'questions',
        items: [
          '1. The book is _____ the pencil-box.（书在铅笔盒旁边）',
          '2. The cat is _____ the two chairs.（猫在两把椅子中间）',
          '3. The tree is _____ the house.（树在房子前面）',
          '4. 画一张房间图，用方位介词写 5 句。',
        ],
      },
    ],
  },
  {
    taskId: 'w2d7-habit',
    sections: [
      {
        title: '跳绳记录表',
        type: 'template',
        content: '日期：____\n第 1 组：____ 个\n第 2 组：____ 个\n第 3 组：____ 个\n最高纪录：____ 个\n感受：____',
      },
      {
        title: '拉伸动作',
        type: 'list',
        items: ['小腿拉伸 30 秒 × 2', '大腿前侧拉伸 30 秒 × 2', '手臂交叉拉伸 30 秒 × 2'],
      },
    ],
  },

  {
    taskId: 'w2d8-chinese',
    sections: [
      {
        title: '五上第一单元词语听写',
        type: 'list',
        items: [
          '适宜', '白鹤', '嫌弃', '朱红', '嵌入', '恩惠', '韵',
          '播种', '浇水', '吩咐', '爱慕', '体面', '桂花', '糕饼'
        ],
      },
      {
        title: '听写后自检',
        type: 'checklist',
        items: ['每个字是否写对', '词语意思是否清楚', '错词是否订正 3 遍'],
      },
    ],
  },
  {
    taskId: 'w2d8-math',
    sections: [
      {
        title: '小数乘整数竖式 10 题',
        type: 'questions',
        items: [
          '2.5 × 4 = ',
          '1.25 × 8 = ',
          '0.36 × 5 = ',
          '3.4 × 6 = ',
          '0.08 × 9 = ',
          '4.5 × 12 = ',
          '0.125 × 8 = ',
          '6.25 × 4 = ',
          '0.75 × 6 = ',
          '2.4 × 15 = ',
        ],
      },
      {
        title: '方法提示',
        type: 'text',
        content: '先按整数乘法算，再看因数里有几位小数，从积的右边起数出几位点上小数点。',
      },
    ],
  },
  {
    taskId: 'w2d8-english',
    sections: [
      {
        title: '一般现在时三单规则',
        type: 'text',
        content:
          '主语是 he / she / it 或单数名词时，动词要加 -s / -es / -ies。\n一般：加 -s（work → works）\n以 s/x/ch/sh/o 结尾：加 -es（watch → watches, go → goes）\n辅音+y：变 y 为 i 加 -es（study → studies）\n特殊：have → has',
      },
      {
        title: '三单练习',
        type: 'questions',
        items: [
          '1. He _____ (work) in a factory.',
          '2. She _____ (study) English every day.',
          '3. My father _____ (watch) TV in the evening.',
          '4. Tom _____ (go) to school by bus.',
          '5. 用三单描述你家人的日常，写 5 句。',
        ],
      },
    ],
  },
  {
    taskId: 'w2d8-habit',
    sections: [
      {
        title: '摘抄本格式',
        type: 'template',
        content:
          '日期：____\n来源：____\n好句：____\n我喜欢的原因：____',
      },
      {
        title: '好句分类',
        type: 'list',
        items: ['写景句', '写人句', '哲理句', '动作句'],
      },
    ],
  },

  {
    taskId: 'w2d9-chinese',
    sections: [
      {
        title: '民间故事阅读提示',
        type: 'text',
        content:
          '读民间故事时关注：\n1. 故事里有谁？\n2. 他遇到了什么困难？\n3. 是怎么解决的？\n4. 结局是什么？\n5. 这个故事想告诉我们什么？',
      },
      {
        title: '推荐民间故事',
        type: 'list',
        items: ['《猎人海力布》', '《牛郎织女》', '《田螺姑娘》', '《阿凡提的故事》'],
      },
    ],
  },
  {
    taskId: 'w2d9-math',
    sections: [
      {
        title: '小数乘小数竖式 8 题',
        type: 'questions',
        items: [
          '0.4 × 0.5 = ',
          '1.2 × 0.3 = ',
          '0.25 × 0.4 = ',
          '2.5 × 0.8 = ',
          '0.6 × 0.7 = ',
          '1.5 × 0.4 = ',
          '0.125 × 0.8 = ',
          '0.36 × 0.5 = ',
        ],
      },
      {
        title: '判断大小',
        type: 'questions',
        items: [
          '1. 0.5 × 0.9 比 0.5 大还是小？',
          '2. 1.2 × 1.5 比 1.2 大还是小？',
          '3. 0.8 × 1 等于多少？',
        ],
      },
    ],
  },
  {
    taskId: 'w2d9-english',
    sections: [
      {
        title: '五上 Unit 1–2 单词预习',
        type: 'list',
        items: [
          'bear 熊', 'forest 森林', 'house 房子', 'soup 汤', 'just right 正好',
          'hard 硬的', 'soft 软的', 'afraid 害怕的', 'in front of 在……前面',
          'beside 在……旁边', 'between 在……中间', 'find 找到',
          'student 学生', 'show...around 带……参观', 'classroom 教室',
          'second 第二', 'floor 楼层', 'computer 电脑', 'third 第三', 'first 第一'
        ],
      },
    ],
  },
  {
    taskId: 'w2d9-habit',
    sections: [
      {
        title: '错题不过夜流程',
        type: 'checklist',
        items: ['找出今天所有错题', '独立重做一次', '仍不会的标记出来', '周末集中解决或问家长'],
      },
    ],
  },

  {
    taskId: 'w2d10-chinese',
    sections: [
      {
        title: '“我的心爱之物”写作提纲',
        type: 'text',
        content:
          '第一段：它是什么，长什么样。\n第二段：你是怎么得到它的。\n第三段：它为什么让你喜欢（举 1–2 个具体例子）。\n第四段：表达你对它的感情。',
      },
      {
        title: '开头示例',
        type: 'text',
        content:
          '示例 1：在我的书桌上，摆着一只已经有些掉漆的蓝色小熊。它是我五岁生日时，妈妈送给我的礼物。\n示例 2：每个人心中都有一份珍贵的回忆，而我的心爱之物，是爷爷亲手为我做的一把木剑。',
      },
    ],
  },
  {
    taskId: 'w2d10-math',
    sections: [
      {
        title: '口算 20 题',
        type: 'questions',
        items: [
          '2.5 + 1.5 = ', '4.8 - 2.3 = ', '0.6 × 7 = ', '3.6 ÷ 6 = ',
          '1.2 × 5 = ', '0.8 + 0.7 = ', '5.5 - 1.9 = ', '0.4 × 0.5 = ',
          '0.72 ÷ 8 = ', '1.5 × 4 = ', '3.3 + 2.7 = ', '6.4 - 3.8 = ',
          '0.9 × 0.6 = ', '4.8 ÷ 4 = ', '2.5 × 0.4 = ', '0.56 + 0.44 = ',
          '7.2 - 2.5 = ', '0.3 × 0.3 = ', '1.8 ÷ 3 = ', '0.25 × 8 = ',
        ],
      },
      {
        title: '应用题 2 道',
        type: 'questions',
        items: [
          '1. 苹果 5.8 元一千克，妈妈买了 2.5 千克，一共要付多少钱？',
          '2. 一支铅笔 0.8 元，买 12 支需要多少钱？',
        ],
      },
    ],
  },
  {
    taskId: 'w2d10-english',
    sections: [
      {
        title: '五上 Unit 1 课文跟读提示',
        type: 'text',
        content:
          '1. 先听一遍录音，不看课文，听懂大意。\n2. 第二遍看课文跟读，一句一句模仿。\n3. 第三遍自己大声朗读，录音并回放。\n4. 注意 there be 句型和方位介词的读音。',
      },
      {
        title: '朗读自评',
        type: 'checklist',
        items: ['发音清楚', '语调自然', '停顿合适', '没有明显卡壳'],
      },
    ],
  },
  {
    taskId: 'w2d10-habit',
    sections: [
      {
        title: '周末小复盘',
        type: 'template',
        content:
          '本周最轻松的科目：____\n本周最吃力的科目：____\n下周重点突破：____\n给自己的一句话：____',
      },
    ],
  },

  // ==================== 第 3 周 ====================
  {
    taskId: 'w3d11-chinese',
    sections: [
      {
        title: '五上古诗三首',
        type: 'poem',
        content:
          '《示儿》\n[宋] 陆游\n死去元知万事空，但悲不见九州同。\n王师北定中原日，家祭无忘告乃翁。\n\n《题临安邸》\n[宋] 林升\n山外青山楼外楼，西湖歌舞几时休？\n暖风熏得游人醉，直把杭州作汴州。\n\n《己亥杂诗》\n[清] 龚自珍\n九州生气恃风雷，万马齐喑究可哀。\n我劝天公重抖擞，不拘一格降人材。',
      },
      {
        title: '易错字',
        type: 'list',
        items: ['祭（jì）', '乃（nǎi）', '熏（xūn）', '亥（hài）', '恃（shì）', '喑（yīn）', '擞（sǒu）'],
      },
    ],
  },
  {
    taskId: 'w3d11-math',
    sections: [
      {
        title: '小数除以整数竖式 8 题',
        type: 'questions',
        items: [
          '7.2 ÷ 6 = ',
          '9.6 ÷ 8 = ',
          '12.5 ÷ 5 = ',
          '8.4 ÷ 7 = ',
          '10.8 ÷ 9 = ',
          '6.3 ÷ 3 = ',
          '14.4 ÷ 12 = ',
          '5.6 ÷ 8 = ',
        ],
      },
      {
        title: '计算要点',
        type: 'text',
        content: '按整数除法的方法去除，商的小数点要和被除数的小数点对齐。整数部分不够除，商 0 再点小数点。',
      },
    ],
  },
  {
    taskId: 'w3d12-chinese',
    sections: [
      {
        title: '《古人谈读书》',
        type: 'poem',
        content:
          '一\n知之为知之，不知为不知，是知也。\n敏而好学，不耻下问。\n默而识之，学而不厌，诲人不倦。\n\n二\n余尝谓读书有三到，谓心到、眼到、口到。心不在此，则眼不看仔细，心眼既不专一，却只漫浪诵读，决不能记，记亦不能久也。三到之中，心到最急。',
      },
      {
        title: '关键词义',
        type: 'list',
        items: ['知：同“智”，智慧', '敏：聪敏', '耻：以……为耻', '识：记住', '厌：满足', '诲：教诲'],
      },
    ],
  },
  {
    taskId: 'w3d12-math',
    sections: [
      {
        title: '小数除以小数竖式 8 题',
        type: 'questions',
        items: [
          '1.2 ÷ 0.3 = ',
          '2.4 ÷ 0.6 = ',
          '0.45 ÷ 0.9 = ',
          '3.6 ÷ 0.4 = ',
          '0.56 ÷ 0.8 = ',
          '4.8 ÷ 0.12 = ',
          '0.72 ÷ 0.24 = ',
          '6.3 ÷ 0.7 = ',
        ],
      },
      {
        title: '转化口诀',
        type: 'text',
        content: '除数是小数，先把除数变成整数；除数扩大几倍，被除数也扩大几倍；然后按整数除法算。',
      },
    ],
  },
  {
    taskId: 'w3d13-chinese',
    sections: [
      {
        title: '说明文自练短文',
        type: 'text',
        content:
          '《狗》\n\n狗是人类忠实的朋友。它的鼻子很灵敏，能闻出很多气味。狗的耳朵也很灵，一点小声音都能听见。狗喜欢奔跑，嗅觉和听觉帮助它认识世界。经过训练，狗可以帮助警察搜救、帮助盲人带路。',
      },
      {
        title: '信息提取题',
        type: 'questions',
        items: [
          '1. 短文介绍了狗的哪些特点？',
          '2. 狗能帮助人们做什么？',
          '3. 用横线画出说明狗“鼻子灵敏”的句子。',
        ],
      },
    ],
  },
  {
    taskId: 'w3d13-math',
    sections: [
      {
        title: '小数简便计算 6 题',
        type: 'questions',
        items: [
          '2.5 × 3.6 × 4 = ',
          '1.25 × 3.2 × 0.8 = ',
          '4.8 × 9.9 + 4.8 × 0.1 = ',
          '7.6 × 101 = ',
          '3.7 × 2.5 + 6.3 × 2.5 = ',
          '12.5 × 0.96 × 0.8 = ',
        ],
      },
      {
        title: '运算律复习',
        type: 'text',
        content: '交换律：a×b=b×a；结合律：(a×b)×c=a×(b×c)；分配律：a×(b+c)=a×b+a×c。',
      },
    ],
  },
  {
    taskId: 'w3d14-chinese',
    sections: [
      {
        title: '观察日记提示',
        type: 'text',
        content:
          '选择一种植物/动物/物品，观察它的：\n1. 颜色\n2. 形状\n3. 大小\n4. 气味/触感\n5. 它给你的感觉',
      },
      {
        title: '观察对象建议',
        type: 'list',
        items: ['家里的一盆绿植', '一只小动物', '一件最喜欢的文具', '夏天的蝉/蜻蜓'],
      },
    ],
  },
  {
    taskId: 'w3d14-math',
    sections: [
      {
        title: '平行四边形面积',
        type: 'text',
        content:
          '平行四边形面积 = 底 × 高\n动手做：剪一个平行四边形，沿高剪开，拼成一个长方形。长方形的长就是平行四边形的底，长方形的宽就是平行四边形的高。',
      },
      {
        title: '练习 5 题',
        type: 'questions',
        items: [
          '1. 底 8 cm，高 5 cm，面积是多少？',
          '2. 底 12 dm，高 7 dm，面积是多少？',
          '3. 面积 36 平方厘米，底 9 厘米，高是多少？',
          '4. 一个平行四边形的底是 6 m，高是 4 m，面积是多少？',
          '5. 底 10 cm，高 8 cm，面积是多少？',
        ],
      },
    ],
  },
  {
    taskId: 'w3d15-chinese',
    sections: [
      {
        title: '五上第二单元字词预习',
        type: 'list',
        items: [
          '汛期', '访问', '间隔', '懒惰', '平稳', '平衡', '协调',
          '召集', '大臣', '商议', '进宫', '献宝', '承诺', '典礼',
          '抵御', '划归', '无价之宝', '完好无缺', '同心协力'
        ],
      },
      {
        title: '预习提示',
        type: 'text',
        content: '第二单元有历史故事《将相和》和科学说明文《什么比猎豹的速度更快》，先认读生字，了解故事背景。',
      },
    ],
  },
  {
    taskId: 'w3d15-math',
    sections: [
      {
        title: '小数乘除法错题重做',
        type: 'template',
        content:
          '从错题本中挑选 5 道小数乘除法错题，按以下格式重做：\n\n原题：____\n错误原因：____\n正确步骤：____\n我的提醒：____',
      },
    ],
  },

  // ==================== 第 4 周 ====================
  {
    taskId: 'w4d16-chinese',
    sections: [
      {
        title: '《搭石》朗读提示',
        type: 'text',
        content:
          '《搭石》描写了家乡人们摆搭石、走搭石的情景。朗读时注意：\n1. 读出乡村生活的宁静美。\n2. 划出体现乡亲们美好品质的句子。\n3. 思考：搭石表现了乡亲们怎样的情感？',
      },
    ],
  },
  {
    taskId: 'w4d16-math',
    sections: [
      {
        title: '三角形面积',
        type: 'text',
        content:
          '三角形面积 = 底 × 高 ÷ 2\n两个完全一样的三角形可以拼成一个平行四边形，所以三角形面积是等底等高平行四边形面积的一半。',
      },
      {
        title: '练习 5 题',
        type: 'questions',
        items: [
          '1. 底 6 cm，高 4 cm，面积是多少？',
          '2. 底 10 m，高 8 m，面积是多少？',
          '3. 面积 24 平方分米，底 8 分米，高是多少？',
          '4. 一个三角形的底是 12 cm，高是 5 cm，面积是多少？',
          '5. 面积 30 平方米，高 6 米，底是多少？',
        ],
      },
    ],
  },
  {
    taskId: 'w4d17-chinese',
    sections: [
      {
        title: '缩写故事方法',
        type: 'text',
        content:
          '缩写 = 保留主干，删去细节。\n1. 保留主要人物和关键情节。\n2. 删除环境描写、心理描写、对话。\n3. 用自己的话简洁概括。',
      },
      {
        title: '缩写练习',
        type: 'questions',
        items: [
          '选择一个熟悉的民间故事，用 150 字左右缩写。',
        ],
      },
    ],
  },
  {
    taskId: 'w4d17-math',
    sections: [
      {
        title: '梯形面积',
        type: 'text',
        content:
          '梯形面积 = （上底 + 下底）× 高 ÷ 2\n两个完全一样的梯形可以拼成一个平行四边形。',
      },
      {
        title: '练习 5 题',
        type: 'questions',
        items: [
          '1. 上底 3 cm，下底 5 cm，高 4 cm，面积是多少？',
          '2. 上底 6 m，下底 10 m，高 5 m，面积是多少？',
          '3. 面积 28 平方厘米，上底 4 cm，下底 10 cm，高是多少？',
          '4. 上底 8 dm，下底 12 dm，高 6 dm，面积是多少？',
          '5. 面积 45 平方米，上底 7 m，下底 8 m，高是多少？',
        ],
      },
    ],
  },
  {
    taskId: 'w4d18-chinese',
    sections: [
      {
        title: '记叙文自练短文',
        type: 'text',
        content:
          '《修车铺的老爷爷》\n\n小区门口有一位修车的老爷爷。他的脸晒得黑黑的，手上布满了老茧。每天清晨，他就支起小摊，帮邻居们修自行车。有一次，我的车链子掉了，急得满头大汗。老爷爷笑着接过车，三两下就修好了，还帮我检查了轮胎。我问多少钱，他说：“小毛病，不收钱。”我连连道谢，心里暖暖的。',
      },
      {
        title: '阅读题',
        type: 'questions',
        items: [
          '1. 短文主要写了谁？',
          '2. 用一句话概括主要内容。',
          '3. 老爷爷是个怎样的人？从哪些句子看出来？',
          '4. “我”的心情有什么变化？',
        ],
      },
    ],
  },
  {
    taskId: 'w4d18-math',
    sections: [
      {
        title: '组合图形面积',
        type: 'text',
        content:
          '组合图形面积 = 分割成学过的图形，分别算面积，再相加；或者补成一个大图形，用大图形面积减去补的部分。',
      },
      {
        title: '练习 3 题',
        type: 'questions',
        items: [
          '1. 一个图形由一个长方形（长 8cm，宽 5cm）和一个三角形（底 8cm，高 3cm）组成，求总面积。',
          '2. 一个正方形（边长 6cm）中减去一个三角形（底 6cm，高 6cm），求剩余面积。',
          '3. 一个梯形（上底 4cm，下底 6cm，高 5cm）上方加一个长方形（长 6cm，宽 2cm），求总面积。',
        ],
      },
    ],
  },
  {
    taskId: 'w4d19-chinese',
    sections: [
      {
        title: '“二十年后的家乡”想象提示',
        type: 'text',
        content:
          '从以下几个方面想象：\n1. 环境：河水、空气、街道\n2. 交通：汽车、道路、桥梁\n3. 建筑：房子、学校、公园\n4. 人们的生活：工作、学习、休闲',
      },
      {
        title: '写作片段模板',
        type: 'template',
        content:
          '二十年后的家乡，____变了。以前____，现在____。最让我惊喜的是____。走在____，我仿佛____。我希望____。',
      },
    ],
  },
  {
    taskId: 'w4d19-math',
    sections: [
      {
        title: '公顷与平方千米',
        type: 'text',
        content:
          '1 公顷 = 10,000 平方米\n1 平方千米 = 100 公顷 = 1,000,000 平方米',
      },
      {
        title: '单位换算练习',
        type: 'questions',
        items: [
          '1. 2 公顷 = ____ 平方米',
          '2. 50,000 平方米 = ____ 公顷',
          '3. 3 平方千米 = ____ 公顷',
          '4. 800 公顷 = ____ 平方千米',
          '5. 一个操场约 1 公顷，大约几个操场是 1 平方千米？',
        ],
      },
    ],
  },
  {
    taskId: 'w4d20-chinese',
    sections: [
      {
        title: '五上第三单元字词预习',
        type: 'list',
        items: [
          '酬谢', '珍宝', '叮嘱', '崩塌', '焦急', '发誓', '避难',
          '谎话', '嫂子', '牛郎', '相依为命', '成家立业',
          '挨挨挤挤', '翩翩起舞', '飘飘悠悠'
        ],
      },
    ],
  },
  {
    taskId: 'w4d20-math',
    sections: [
      {
        title: '口算 15 题',
        type: 'questions',
        items: [
          '3.6 ÷ 0.6 = ', '2.5 × 0.4 = ', '1.2 + 0.8 = ', '5 - 2.5 = ',
          '0.72 ÷ 0.9 = ', '4 × 0.25 = ', '7.5 ÷ 1.5 = ', '0.36 + 0.64 = ',
          '8 × 1.25 = ', '6.4 ÷ 0.8 = ', '2.4 × 0.5 = ', '9.1 ÷ 1.3 = ',
          '0.12 × 5 = ', '3.5 ÷ 0.5 = ', '1.6 × 0.25 = ',
        ],
      },
      {
        title: '面积综合题',
        type: 'questions',
        items: [
          '1. 一个平行四边形底 9cm，高 6cm，面积是多少？',
          '2. 一个三角形底 12cm，高 8cm，面积是多少？',
          '3. 一个梯形上底 5cm，下底 7cm，高 4cm，面积是多少？',
        ],
      },
    ],
  },

  // ==================== 第 5 周 ====================
  {
    taskId: 'w5d21-chinese',
    sections: [
      {
        title: '欧洲民间故事推荐',
        type: 'list',
        items: ['《勇敢的小裁缝》', '《灰姑娘》', '《白雪公主》', '《渔夫和金鱼的故事》'],
      },
      {
        title: '故事结构图',
        type: 'template',
        content:
          '故事名：____\n主要人物：____\n起因：____\n经过：____\n结果：____\n和中国民间故事的相似/不同：____',
      },
    ],
  },
  {
    taskId: 'w5d21-math',
    sections: [
      {
        title: '负数的初步认识',
        type: 'text',
        content:
          '负数表示和正数相反意义的量。\n0 既不是正数，也不是负数。\n生活中例子：零下温度、地下楼层、欠款。',
      },
      {
        title: '练习',
        type: 'questions',
        items: [
          '1. 零下 5 摄氏度写作：____',
          '2. 地下 2 层写作：____',
          '3. +10 表示收入 10 元，-8 表示 ____',
          '4. 比较大小：-3 ____ -5（填 > 或 <）',
        ],
      },
    ],
  },
  {
    taskId: 'w5d22-chinese',
    sections: [
      {
        title: '提高阅读速度方法',
        type: 'text',
        content:
          '1. 集中注意力，不要回读。\n2. 连词成句地读，不要逐字读。\n3. 抓住关键词和段落中心句。\n4. 带着问题读，提高目的性。',
      },
      {
        title: '限时阅读自练',
        type: 'questions',
        items: [
          '找一篇 500 字左右的文章，计时 3 分钟读完，然后回答 3 个理解问题。',
        ],
      },
    ],
  },
  {
    taskId: 'w5d22-math',
    sections: [
      {
        title: '用字母表示数',
        type: 'text',
        content:
          '字母可以表示一个数，也可以表示数量关系。\n例如：\n- 小红 a 岁，妈妈比小红大 25 岁，妈妈就是 (a + 25) 岁。\n- 正方形边长 a，周长就是 4a，面积就是 a²。',
      },
      {
        title: '练习',
        type: 'questions',
        items: [
          '1. 小明有 x 支铅笔，小红比小明多 5 支，小红有 ____ 支。',
          '2. 一个长方形长 a，宽 b，周长是 ____，面积是 ____。',
          '3. 买 3 本同样的书，每本 n 元，一共 ____ 元。',
        ],
      },
    ],
  },
  {
    taskId: 'w5d23-chinese',
    sections: [
      {
        title: '说明文写作提示',
        type: 'text',
        content:
          '介绍一种事物时，可以从以下方面写：\n1. 外形（颜色、形状、大小）\n2. 功能/用途\n3. 使用方法\n4. 自己的感受',
      },
      {
        title: '说明对象建议',
        type: 'list',
        items: ['一种水果', '一种文具', '一种小动物', '一种家用电器'],
      },
    ],
  },
  {
    taskId: 'w5d23-math',
    sections: [
      {
        title: '列举策略',
        type: 'text',
        content:
          '列举就是把所有可能的情况一一列出来，要做到不重复、不遗漏。\n方法：按顺序列举，可以列表，也可以画图。',
      },
      {
        title: '练习',
        type: 'questions',
        items: [
          '1. 用 1、2、3 三张卡片能组成哪些不同的两位数？请一一列举。',
          '2. 小明有 1 元、5 角、1 角的硬币若干，要凑出 1 元 5 角，有哪些不同的方法？',
          '3. 用一根 12 厘米的铁丝围成长和宽都是整厘米的长方形，有几种围法？',
        ],
      },
    ],
  },
  {
    taskId: 'w5d24-chinese',
    sections: [
      {
        title: '五上第四单元字词预习',
        type: 'list',
        items: [
          '祭祀', '乃翁', '临安', '邸', '己亥', '抖擞', '不拘一格',
          '毁灭', '殿堂', '建筑', '销毁', '侵略', '奉命', '不可估量'
        ],
      },
      {
        title: '背景提示',
        type: 'text',
        content: '本单元主题是爱国情怀，有古诗、散文和历史题材。预习时可以先了解作者和时代背景。',
      },
    ],
  },
  {
    taskId: 'w5d24-math',
    sections: [
      {
        title: '复式统计表',
        type: 'text',
        content:
          '复式统计表可以同时表示两组或多组数据，便于比较。\n制作步骤：\n1. 确定表头项目\n2. 填入数据\n3. 核对合计',
      },
      {
        title: '实践任务',
        type: 'questions',
        items: [
          '记录家里一周每天喝水的杯数，制作一张复式统计表（可按“爸爸、妈妈、我”分类）。',
        ],
      },
    ],
  },
  {
    taskId: 'w5d25-chinese',
    sections: [
      {
        title: '推荐一本书提纲',
        type: 'text',
        content:
          '1. 书名和作者\n2. 主要内容（不要剧透太多）\n3. 你最喜欢的人物或情节\n4. 推荐理由\n5. 适合什么样的人阅读',
      },
      {
        title: '开场示例',
        type: 'text',
        content: '示例：大家好，今天我要推荐的书是《夏洛的网》，作者是美国作家 E·B·怀特。这本书讲了一只小猪和一只蜘蛛的感人故事……',
      },
    ],
  },
  {
    taskId: 'w5d25-math',
    sections: [
      {
        title: '小数乘除法综合检测',
        type: 'questions',
        items: [
          '1. 2.4 × 0.5 = ',
          '2. 7.2 ÷ 0.8 = ',
          '3. 0.36 × 2.5 = ',
          '4. 1.05 ÷ 0.5 = ',
          '5. 9.9 × 6.4 + 0.1 × 6.4 = ',
          '6. 一个长方形长 4.5 m，宽 2.4 m，面积是多少？',
          '7. 买 2.5 千克苹果，每千克 6.8 元，应付多少钱？',
        ],
      },
    ],
  },

  // ==================== 第 6 周 ====================
  {
    taskId: 'w6d26-chinese',
    sections: [
      {
        title: '五上古诗必背',
        type: 'poem',
        content:
          '《山居秋暝》\n[唐] 王维\n空山新雨后，天气晚来秋。\n明月松间照，清泉石上流。\n竹喧归浣女，莲动下渔舟。\n随意春芳歇，王孙自可留。\n\n《枫桥夜泊》\n[唐] 张继\n月落乌啼霜满天，江枫渔火对愁眠。\n姑苏城外寒山寺，夜半钟声到客船。\n\n《长相思》\n[清] 纳兰性德\n山一程，水一程，身向榆关那畔行，夜深千帐灯。\n风一更，雪一更，聒碎乡心梦不成，故园无此声。',
      },
      {
        title: '易错字',
        type: 'list',
        items: ['暝（míng）', '浣（huàn）', '姑苏（gū sū）', '榆关（yú）', '聒（guō）'],
      },
    ],
  },
  {
    taskId: 'w6d27-chinese',
    sections: [
      {
        title: '作文修改清单',
        type: 'checklist',
        items: ['题目是否合适', '开头是否吸引人', '内容是否写清楚', '有没有具体例子', '结尾是否自然', '有没有错别字和病句'],
      },
      {
        title: '常见病句类型',
        type: 'list',
        items: ['成分残缺', '搭配不当', '重复啰嗦', '词序颠倒'],
      },
    ],
  },
  {
    taskId: 'w6d28-chinese',
    sections: [
      {
        title: '阅读答题口诀卡',
        type: 'text',
        content:
          '概括主要内容：谁 + 做什么 + 结果怎样\n找关键词：题目问什么，回文中找什么\n体会情感：看描写人物动作、语言、心理的句子\n说明方法：举例子、列数字、作比较、打比方',
      },
    ],
  },
  {
    taskId: 'w6d29-chinese',
    sections: [
      {
        title: '“我的暑假收获”写作提纲',
        type: 'text',
        content:
          '第一段：暑假里我做了什么。\n第二段：我学到了什么知识或本领。\n第三段：印象最深的一件事。\n第四段：对新学期的期待。',
      },
      {
        title: '好词积累',
        type: 'list',
        items: ['充实', '难忘', '收获满满', '坚持不懈', '迎难而上', '成长'],
      },
    ],
  },
  {
    taskId: 'w6d30-chinese',
    sections: [
      {
        title: '语文暑期复盘表',
        type: 'template',
        content:
          '进步：\n1. ____\n2. ____\n3. ____\n\n不足：\n____\n\n开学目标：\n____',
      },
    ],
  },
  {
    taskId: 'w6d26-math',
    sections: [
      {
        title: '小数计算提醒卡',
        type: 'text',
        content:
          '小数乘法：先按整数算，再数小数位。\n小数除法：先把除数变整数，被除数同倍扩大。\n近似数：看保留位下一位，四舍五入。\n混合运算：先乘除后加减，有括号先算括号。',
      },
    ],
  },
  {
    taskId: 'w6d27-math',
    sections: [
      {
        title: '开学模拟小卷',
        type: 'questions',
        items: [
          '1. 3.6 × 0.25 = ',
          '2. 8.1 ÷ 0.9 = ',
          '3. 5.6 × 9.9 + 5.6 × 0.1 = ',
          '4. 一个三角形底 8 cm，高 5 cm，面积是多少？',
          '5. 一个梯形上底 4 cm，下底 6 cm，高 5 cm，面积是多少？',
          '6. 买 3.5 千克香蕉，每千克 4.6 元，应付多少钱？',
          '7. 用列举法：用 2、5、8 三张卡片能组成哪些不同的三位数？',
        ],
      },
    ],
  },
  {
    taskId: 'w6d28-math',
    sections: [
      {
        title: '小数乘除法综合复习',
        type: 'questions',
        items: [
          '1. 0.8 × 1.25 = ',
          '2. 6.3 ÷ 0.7 = ',
          '3. 2.4 × 0.5 = ',
          '4. 1.44 ÷ 1.2 = ',
          '5. 7.8 × 102 = ',
          '6. 面积应用：一块平行四边形菜地底 12 m，高 5 m，面积是多少？',
        ],
      },
    ],
  },
  {
    taskId: 'w6d29-math',
    sections: [
      {
        title: '负数预习',
        type: 'text',
        content:
          '负数表示和正数相反意义的量。\n0 既不是正数也不是负数。\n在数轴上，负数在 0 的左边，正数在 0 的右边。',
      },
      {
        title: '预习练习',
        type: 'questions',
        items: [
          '1. 零下 8℃ 写作：____',
          '2. +20 表示收入 20 元，-15 表示 ____',
          '3. 比较：-2 ____ -7',
          '4. 写出 3 个生活中用到负数的例子。',
        ],
      },
    ],
  },
  {
    taskId: 'w6d30-math',
    sections: [
      {
        title: '数学暑期复盘表',
        type: 'template',
        content:
          '进步：\n1. ____\n2. ____\n3. ____\n\n做题提醒（写 3 条）：\n1. ____\n2. ____\n3. ____',
      },
    ],
  },

  // 英语第 5-6 周补充材料
  {
    taskId: 'w5d21-english',
    sections: [
      {
        title: '圣诞节主题词',
        type: 'list',
        items: [
          'Christmas 圣诞节', 'buy 买', 'present 礼物', 'Christmas tree 圣诞树',
          'Father Christmas 圣诞老人', 'put 放', 'pretty 漂亮的', 'stocking 长筒袜',
          'wait for 等待', 'finally 最后', 'turkey 火鸡', 'pudding 布丁',
          'card 卡片', 'message 信息', 'Merry Christmas 圣诞快乐'
        ],
      },
      {
        title: '圣诞小对话',
        type: 'dialogue',
        content:
          'A: Merry Christmas!\nB: Merry Christmas!\nA: Here\'s a present for you.\nB: Thank you. What a nice card!\nA: Let\'s put the presents under the Christmas tree.',
      },
    ],
  },
  {
    taskId: 'w5d22-english',
    sections: [
      {
        title: '五上 Unit 1–4 复习检测',
        type: 'questions',
        items: [
          '1. There _____ a book on the desk. (is/are)',
          '2. The cat is _____ the two chairs. (between/beside)',
          '3. My classroom is on the _____ floor. (one/first)',
          '4. I like _____ (read/reading) stories.',
          '5. She _____ (like/likes) playing the piano.',
        ],
      },
    ],
  },
  {
    taskId: 'w5d23-english',
    sections: [
      {
        title: '五上 Unit 5–8 复习检测',
        type: 'questions',
        items: [
          '1. He _____ (teach) English. He is a _____.',
          '2. My e-friend _____ (live) in Canada.',
          '3. I _____ (usual/usually) play football at weekends.',
          '4. We put presents _____ the Christmas tree. (on/under)',
          '5. 用“He/She is a ... He/She ...s ...”介绍一位家人。',
        ],
      },
    ],
  },
  {
    taskId: 'w5d24-english',
    sections: [
      {
        title: '语法综合要点',
        type: 'text',
        content:
          'there be 句型：There is/are ...\n一般现在时三单：he/she/it 后动词加 s/es\n频率副词：always > usually > often > sometimes\n方位介词：in front of, beside, between, behind, near',
      },
      {
        title: '综合改错',
        type: 'questions',
        items: [
          '1. There is two books on the desk.',
          '2. He go to school by bus.',
          '3. I am good at play basketball.',
          '4. She usually watch TV in the evening.',
        ],
      },
    ],
  },
  {
    taskId: 'w5d25-english',
    sections: [
      {
        title: '听力训练方法',
        type: 'text',
        content:
          '1. 第一遍盲听，抓大意。\n2. 第二遍对照文本听，标出生词。\n3. 第三遍再盲听，检查是否听懂。',
      },
      {
        title: '听力问题模板',
        type: 'questions',
        items: [
          '1. 短文主要讲了什么？',
          '2. 提到了哪几个人物？',
          '3. 发生了什么事？',
        ],
      },
    ],
  },
  {
    taskId: 'w6d26-english',
    sections: [
      {
        title: '五上全册单词速览',
        type: 'list',
        items: [
          'bear, forest, house, soup, hard, soft, afraid',
          'student, show...around, classroom, second, floor, first, third',
          'body, leg, arm, wing, foot, rabbit, tail, eye, ear',
          'hobby, be good at, read, dance, sing, watch films',
          'teacher, doctor, worker, cook, driver, farmer, nurse',
          'e-friend, send, email, live, UK, Canada, Greece, Russia',
          'at weekends, visit, often, usually, always, sometimes',
          'Christmas, present, stocking, turkey, pudding, card'
        ],
      },
    ],
  },
  {
    taskId: 'w6d27-english',
    sections: [
      {
        title: '自我介绍模板',
        type: 'template',
        content:
          'Hello, everyone. My name is _____. I\'m _____ years old. I\'m in Grade Five. I like _____. I\'m good at _____. I often _____ at weekends. This summer holiday, I _____. I hope we can be good friends.',
      },
    ],
  },
  {
    taskId: 'w6d28-english',
    sections: [
      {
        title: '短文背诵方法',
        type: 'text',
        content:
          '1. 先读通全文，理解每句话意思。\n2. 分段背诵，一段背熟再背下一段。\n3. 遮住中文，尝试回忆英文。\n4. 录音回放，纠正发音。',
      },
    ],
  },
  {
    taskId: 'w6d29-english',
    sections: [
      {
        title: '五上 Unit 1–2 课文重点句',
        type: 'list',
        items: [
          'There is a house in the forest.',
          'This soup is just right.',
          'There are three bears in front of her.',
          'Can you show me around?',
          'My classroom is on the second floor.',
          'Is there a computer room? Yes, there is. / No, there isn\'t.',
        ],
      },
    ],
  },
  {
    taskId: 'w6d30-english',
    sections: [
      {
        title: '英语暑期复盘表',
        type: 'template',
        content:
          '单词进步：____\n句型进步：____\n口语进步：____\n\n开学后每天坚持：\n1. 听读 10 分钟\n2. 背 5 个单词\n3. 读一段课文',
      },
    ],
  },

  // 英语第 3-4 周补充（补齐未覆盖任务）
  {
    taskId: 'w3d11-english',
    sections: [
      {
        title: '序数词卡片',
        type: 'list',
        items: ['one -> first', 'two -> second', 'three -> third', 'four -> fourth', 'five -> fifth'],
      },
      {
        title: '楼层表达例句',
        type: 'dialogue',
        content:
          'Our classroom is on the first floor.\nThe library is on the second floor.\nThe music room is on the third floor.',
      },
    ],
  },
  {
    taskId: 'w3d12-english',
    sections: [
      {
        title: '职业词汇卡片',
        type: 'list',
        items: ['teach -> teacher', 'work -> worker', 'drive -> driver', 'write -> writer', 'farm -> farmer'],
      },
      {
        title: '职业表达句型',
        type: 'dialogue',
        content:
          'What does your father do?\nHe is a teacher.\nWhat does your mother do?\nShe is a doctor.',
      },
    ],
  },
  {
    taskId: 'w3d13-english',
    sections: [
      {
        title: '频率副词提示卡',
        type: 'text',
        content:
          'always 表示总是，usually 表示通常，often 表示经常，sometimes 表示有时。它们常放在行为动词前，be 动词后。',
      },
      {
        title: '造句模板',
        type: 'list',
        items: ['I always get up at 7:00.', 'She usually reads books after dinner.', 'We often play football at weekends.', 'He sometimes watches TV in the evening.'],
      },
    ],
  },
  {
    taskId: 'w3d14-english',
    sections: [
      {
        title: '预习词汇（动物与爱好）',
        type: 'list',
        items: ['head, arm, leg, wing, tail', 'swim, dance, draw, read, sing'],
      },
      {
        title: '分类提示',
        type: 'text',
        content:
          '先把单词分两类：身体部位、兴趣爱好。读一遍、抄一遍、再口头说一遍。',
      },
    ],
  },
  {
    taskId: 'w3d15-english',
    sections: [
      {
        title: '一般现在时综合练习',
        type: 'questions',
        items: [
          'He ___ (like) playing football.',
          'She ___ (go) to school at 7:00.',
          'I always ___ (read) books at night.',
          'There ___ (be) a desk in the room.',
          'My father ___ (work) in a hospital.',
        ],
      },
      {
        title: '核对点',
        type: 'list',
        items: ['第三人称单数动词常加 s/es', '频率副词位置要对', 'there be 要和后面名词保持一致'],
      },
    ],
  },
  {
    taskId: 'w4d16-english',
    sections: [
      {
        title: 'there be 句型练习卡',
        type: 'dialogue',
        content:
          'There is a computer in the room.\nThere are two books on the desk.\nIs there a library in your school? Yes, there is.',
      },
      {
        title: '观察提示',
        type: 'text',
        content:
          '先看后面的名词是一个还是多个，再决定用 is 还是 are。',
      },
    ],
  },
  {
    taskId: 'w4d17-english',
    sections: [
      {
        title: '兴趣爱好表达卡',
        type: 'list',
        items: ['I like reading books.', 'She likes drawing pictures.', 'He likes playing basketball.', 'We like singing and dancing.'],
      },
      {
        title: '口语练习模板',
        type: 'dialogue',
        content:
          'What do you like doing?\nI like reading books.\nWhat does she like doing?\nShe likes drawing pictures.',
      },
    ],
  },
  {
    taskId: 'w4d18-english',
    sections: [
      {
        title: '网友介绍模板',
        type: 'template',
        content:
          'My e-friend is ______.\nHe/She is ______ years old.\nHe/She lives in ______.\nHe/She likes ______.',
      },
      {
        title: '关键词提示',
        type: 'list',
        items: ['name', 'age', 'country/city', 'hobby'],
      },
    ],
  },
  {
    taskId: 'w4d19-english',
    sections: [
      {
        title: '周末活动表达',
        type: 'dialogue',
        content:
          'What do you do at weekends?\nI usually play football.\nShe often visits her grandparents.\nThey sometimes go to the park.',
      },
      {
        title: '练习要求',
        type: 'list',
        items: ['把 often / usually / sometimes 各用一次', '主语尽量换着用：I / she / they'],
      },
    ],
  },
  {
    taskId: 'w4d20-english',
    sections: [
      {
        title: 'Unit 7-8 预习词汇',
        type: 'list',
        items: ['weekend, chat, visit, always, usually', 'Christmas, tree, present, stocking, Father Christmas'],
      },
      {
        title: '分类记忆法',
        type: 'text',
        content:
          '先把单词分成“周末活动”和“圣诞节”两组，每组读 3 遍，再分别用 2 个词造句。',
      },
    ],
  },

  // 习惯第 3-6 周补充（避免未匹配到材料的任务）
  {
    taskId: 'w3d11-habit',
    sections: [commonChecklist.prepare],
  },
  {
    taskId: 'w3d12-habit',
    sections: [
      {
        title: '运动建议清单',
        type: 'checklist',
        items: ['跳绳 3 组', '开合跳 30 个', '高抬腿 30 个', '拉伸 5 分钟'],
      },
    ],
  },
  {
    taskId: 'w3d13-habit',
    sections: [commonChecklist.reading],
  },
  {
    taskId: 'w3d14-habit',
    sections: [
      {
        title: '书桌整理清单',
        type: 'checklist',
        items: ['书本归位', '废纸扔掉', '铅笔削好', '橡皮找到', '任务本打勾'],
      },
    ],
  },
  {
    taskId: 'w3d15-habit',
    sections: [commonChecklist.review],
  },
  {
    taskId: 'w4d16-habit',
    sections: [commonChecklist.prepare],
  },
  {
    taskId: 'w4d17-habit',
    sections: [
      {
        title: '户外运动建议',
        type: 'checklist',
        items: ['选择安全的运动场地', '穿运动鞋', '带水', '运动前后拉伸', '避开正午高温'],
      },
    ],
  },
  {
    taskId: 'w4d18-habit',
    sections: [commonChecklist.reading],
  },
  {
    taskId: 'w4d19-habit',
    sections: [
      {
        title: '错题整理清单',
        type: 'checklist',
        items: ['收集本周错题', '分类错误原因', '重做一遍', '仍不会的标记出来'],
      },
    ],
  },
  {
    taskId: 'w4d20-habit',
    sections: [commonChecklist.review],
  },
  {
    taskId: 'w5d21-habit',
    sections: [commonChecklist.prepare],
  },
  {
    taskId: 'w5d22-habit',
    sections: [
      {
        title: '跳绳挑战',
        type: 'template',
        content: '目标：连续跳 ____ 个\n实际：____ 个\n第 1 组：____\n第 2 组：____\n第 3 组：____',
      },
    ],
  },
  {
    taskId: 'w5d23-habit',
    sections: [commonChecklist.reading],
  },
  {
    taskId: 'w5d24-habit',
    sections: [
      {
        title: '学习用品检查',
        type: 'checklist',
        items: ['书包拉链完好', '铅笔盒齐全', '作业本不缺页', '橡皮橡皮擦能擦干净', '尺子无破损'],
      },
    ],
  },
  {
    taskId: 'w5d25-habit',
    sections: [commonChecklist.review],
  },
  {
    taskId: 'w6d26-habit',
    sections: [commonChecklist.prepare],
  },
  {
    taskId: 'w6d27-habit',
    sections: [
      {
        title: '户外运动记录',
        type: 'template',
        content: '项目：____\n地点：____\n时长：____\n心情：____\n有趣的事：____',
      },
    ],
  },
  {
    taskId: 'w6d28-habit',
    sections: [commonChecklist.reading],
  },
  {
    taskId: 'w6d29-habit',
    sections: [
      {
        title: '开学物品清单',
        type: 'checklist',
        items: ['书包', '文具盒', '铅笔/橡皮/尺子', '作业本', '暑假作业', '水杯'],
      },
    ],
  },
  {
    taskId: 'w6d30-habit',
    sections: [
      {
        title: '新学期目标制定',
        type: 'template',
        content:
          '我的 3 个小目标：\n1. 每天 ________________\n2. 每周 ________________\n3. 本学期 ________________\n\n作息计划：\n早上 ____ 起床\n晚上 ____ 睡觉\n每天学习 ____ 小时\n每天运动 ____ 分钟',
      },
    ],
  },
]
