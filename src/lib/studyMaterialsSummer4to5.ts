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
          '25 + 36 = ',
          '72 - 48 = ',
          '18 × 5 = ',
          '96 ÷ 6 = ',
          '120 + 85 = ',
          '300 - 147 = ',
          '24 × 30 = ',
          '560 ÷ 7 = ',
          '45 + 78 = ',
          '1000 - 625 = ',
          '36 × 4 = ',
          '84 ÷ 4 = ',
          '150 + 250 = ',
          '720 - 380 = ',
          '19 × 6 = ',
          '91 ÷ 7 = ',
          '64 + 79 = ',
          '500 - 267 = ',
          '23 × 40 = ',
          '630 ÷ 9 = ',
          '38 + 57 = ',
          '800 - 456 = ',
          '27 × 5 = ',
          '104 ÷ 8 = ',
          '175 + 225 = ',
          '900 - 534 = ',
          '31 × 7 = ',
          '117 ÷ 9 = ',
          '46 + 95 = ',
          '1000 - 789 = '
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '61, 24, 90, 16, 205, 153, 720, 80, 123, 375, 144, 21, 400, 340, 114, 13, 143, 233, 920, 70, 95, 344, 135, 13, 400, 366, 217, 13, 141, 211'
      },
      {
        title: '核对点',
        type: 'text',
        content: '正确答案范围：加减法注意进退位；乘法可用拆分法验算；除法用“商 × 除数 = 被除数”验算。'
      },
      {
        title: '口算例题演示',
        type: 'text',
        content:
          '类型 1：凑整巧算\n48 + 27 + 52 = (48 + 52) + 27 = 100 + 27 = 127\n\n类型 2：乘法口诀速算\n125 × 8 = 1000，25 × 4 = 100，看到 125 找 8，看到 25 找 4。\n\n类型 3：连减凑整\n200 - 36 - 64 = 200 - (36 + 64) = 200 - 100 = 100',
      },
      {
        title: '口算易错点提醒',
        type: 'list',
        items: [
          '进退位：加法别忘进位，减法别忘退位，可在草稿本上标小“1”。',
          '末尾 0：如 30 × 50，先算 3×5=15，再补两个 0，结果是 1500。',
          '括号顺序：有括号先算括号内，没有括号先乘除后加减。',
          '抄题核对：做完一行回头扫一眼，防止把 36 抄成 63。',
        ],
      }],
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

        {
          title: '单词自测卡',
          type: 'template',
          content: '请家长读下列单词，孩子写中文意思和英文拼写。\n\n1. Chinese  ____________\n2. Wednesday  ____________\n3. usually  ____________\n4. season  ____________\n5. tired  ____________\n6. matter  ____________\n\n（可继续从上方词表中自选 10–15 个）'
        },
        {
          title: '听写清单',
          type: 'checklist',
          items: [
            '准备纸笔',
            '家长读英文，孩子写中文和拼写',
            '写完后孩子自己对照批改',
            '错词抄入错词本'
          ]
        }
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
          '90 ÷ (3 × 3) = '
        ]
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
          '78 + 46 + 22 + 54 = '
        ]
      },
      {
        title: '参考答案与核对点',
        type: 'text',
        content: '四则混合：108, 56, 40, 200, 40, 9, 50, 30, 120, 10\n简便计算：158, 1700, 179, 23000, 3700, 5712, 7800, 200\n注意：先算括号，再算乘除，最后算加减；简便计算要写明用了什么运算律。'
      },
      {
        title: '四则混合运算例题演示',
        type: 'text',
        content:
          '例 1：360 ÷ (70 - 4 × 8)\n先算括号里的乘法：4 × 8 = 32\n再算括号里的减法：70 - 32 = 38\n最后算除法：360 ÷ 38 ≈ 9.47（若题目要求整除，可调整数字）\n\n简便计算例题：\n125 × 32 = 125 × 8 × 4 = 1000 × 4 = 4000\n99 × 56 = (100 - 1) × 56 = 5600 - 56 = 5544',
      },
      {
        title: '混合运算易错点提醒',
        type: 'list',
        items: [
          '运算顺序：先括号，再乘除，后加减；同级运算从左到右。',
          '拆数凑整：看到 99、101、125、25 优先考虑凑整。',
          '去括号变号：括号前是减号，去括号要变号。',
          '草稿分区：复杂题目分步写，避免一步写太多。',
        ],
      }],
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

        {
          title: '小短文范文',
          type: 'text',
          content: 'My Favourite Day\n\nMy favourite day is Wednesday. I have Chinese, Maths and Art on Wednesday morning. In the afternoon, I have PE. I like PE very much. I often play football with my friends after school. I get up at seven every day. I go to bed at nine. Wednesday is a happy day for me.'
        },
        {
          title: '跟读提示',
          type: 'list',
          items: [
            '先听一遍，理解大意',
            '第二遍一句一句跟读',
            '第三遍自己大声朗读',
            '注意 Wednesday 和 favourite 的发音'
          ]
        }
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
      {
        title: '自练短文《迟到的歉意》',
        type: 'text',
        content: '《迟到的歉意》\n\n三年级的小林，每天放学后都要帮妈妈照看弟弟。一天，他因为弟弟突然发烧，忘记把作业本交给老师。第二天，他低着头走进办公室，小声说：“老师，对不起，我昨天忙着照顾弟弟，忘记交作业了。”老师摸摸他的头，笑着说：“没关系，你能主动说明原因，就是负责任的表现。”小林把作业本递过去，心里轻松多了。'
      },
      {
        title: '概括小练习',
        type: 'questions',
        items: [
          '1. 短文中的主要人物是谁？',
          '2. 小林为什么迟到交作业？',
          '3. 用一句话概括主要内容。',
          '4. 你觉得小林是个怎样的孩子？'
        ]
      },
      {
        title: '概括支架',
        type: 'text',
        content: '概括公式：谁 + 在什么地方 + 做了什么事 + 结果怎样。试着用 30 个字以内说清这个故事。'
      },

        {
          title: '答题句式提示卡',
          type: 'text',
          content: '概括主要内容：这篇短文主要写了____（谁），____（做了什么），最后____（结果怎样）。\n体会人物品质：我觉得____是一个____的人，因为____。\n找原因：____是因为____。'
        },
        {
          title: '关键词抓取卡',
          type: 'checklist',
          items: [
            '圈出主要人物',
            '圈出时间词（有一天、第二天）',
            '圈出表示心情或品质的词语',
            '用一句话连起来'
          ]
        }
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
          '3. 甲乙两地相距 360 千米，两车同时相向而行，甲车每小时行 60 千米，乙车每小时行 80 千米，几小时后相遇？'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '1. 小红：(86 - 14) ÷ 2 = 36（本），小明：36 + 14 = 50（本）\n2. 足球：45 ÷ (4 + 1) = 9（个），篮球：9 × 4 = 36（个）\n3. 360 ÷ (60 + 80) = 2.5（小时）'
      },
      {
        title: '画线段图提示',
        type: 'text',
        content: '先画一条线段表示“较小的量”，再根据倍数或多出的部分画出另一条线段，最后标上总数。'
      },
      {
        title: '画线段图例题演示',
        type: 'text',
        content:
          '例：小明和小红共有 84 张邮票，小明比小红多 16 张。两人各有多少张？\n\n画法：先画一条线段表示小红的数量，再画一条比它长 16 的线段表示小明。\n从总数 84 里去掉 16，剩下的是“两个小红”：84 - 16 = 68\n小红：68 ÷ 2 = 34（张）\n小明：34 + 16 = 50（张）\n\n验算：34 + 50 = 84，50 - 34 = 16 ✓',
      },
      {
        title: '线段图应用题易错点提醒',
        type: 'list',
        items: [
          '先标已知：把题目里的数量关系先在线段上标出来。',
          '统一单位：如果单位不同，先换算再画图。',
          '“多”与“少”：比谁多就画长，比谁少就画短，标清楚差距。',
          '验算：做完用和差关系回头检查。',
        ],
      }],
  },
  {
    taskId: 'w1d3-english',
    sections: [
      {
        title: 'Unit 3–4 单词表',
        type: 'list',
        items: [
          'usually 通常',
          'go to school 去上学',
          'in the morning 在上午',
          'have lunch 吃午饭',
          'play football 踢足球',
          'go home 回家',
          'homework 家庭作业',
          'watch TV 看电视',
          'go to bed 睡觉',
          'drawing 画画',
          'park 公园',
          'boat 小船',
          'river 河'
        ]
      },
      {
        title: '我的一天小短文范文',
        type: 'text',
        content: 'My Day\n\nI usually get up at seven. In the morning, I go to school at eight. I have lunch at twelve. In the afternoon, I play football with my friends. I go home at four. I do my homework at six. Then I watch TV for a while. I go to bed at nine.'
      },
      {
        title: '替换练习',
        type: 'questions',
        items: [
          '把 get up at seven 换成你自己的起床时间。',
          '把 play football 换成你喜欢的活动。',
          '把 go to bed at nine 换成你自己的睡觉时间。',
          '试着写一段“我的一天”，不少于 5 句。'
        ]
      }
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
      {
        title: '作文三步法',
        type: 'text',
        content: '1. 想：确定要写什么，列出 3 个关键内容。\n2. 写：按顺序写下来，尽量写具体。\n3. 改：大声读一遍，把不通顺的地方改顺。'
      },
      {
        title: '周记题目备选',
        type: 'list',
        items: [
          '暑假里的一天',
          '我学会了一项新本领',
          '一次有趣的外出',
          '我最喜欢的一顿饭'
        ]
      },
      {
        title: '开头示例',
        type: 'text',
        content: '示例 1：暑假的早晨，阳光透过窗帘洒进房间，我揉揉眼睛，想起今天要去学游泳，心里既紧张又期待。\n示例 2：那天下午，天空中突然乌云密布，一场大雨说来就来，却让我经历了一件难忘的事。'
      },
      {
        title: '片段仿写模板',
        type: 'template',
        content: '那天，____。一开始，____。后来，____。最后，____。这件事让我____。'
      },

        {
          title: '常用过渡句',
          type: 'list',
          items: [
            '正当我____的时候，____',
            '没想到，____',
            '更让我难忘的是____',
            '这件事虽然过去很久了，但____'
          ]
        },
        {
          title: '结尾示例',
          type: 'text',
          content: '示例 1：那一天，我不仅____，还明白了____。这真是难忘的一天。\n示例 2：现在每次想起这件事，我都会忍不住笑起来。'
        },
        {
          title: '周记自评清单',
          type: 'checklist',
          items: [
            '题目是否吸引人',
            '事情是否写清楚了',
            '有没有写出自己的感受',
            '句子是否通顺',
            '有没有错别字'
          ]
        }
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
          '6. 省略亿位后面的尾数：2,349,000,000 ≈ '
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '1. 三百五十六万；四千零八万；五十亿零五十万\n2. 6,000,008；30,500,700\n3. 250 万\n4. 36 亿\n5. 46 万\n6. 23 亿'
      },
      {
        title: '方法提示',
        type: 'text',
        content: '求近似数用“四舍五入法”：看保留位数的下一位，小于 5 舍去，等于或大于 5 进一。'
      },
      {
        title: '大数读写例题演示',
        type: 'text',
        content:
          '例 1：300560020 读作？\n分级：3 | 0056 | 0020\n读作：三亿零五十六万零二十\n\n例 2：四舍五入到“万”位\n2894500 ≈ 289 万（千位是 4，舍去）\n2895500 ≈ 290 万（千位是 5，进一）\n\n例 3：改写成用“亿”作单位\n580000000 = 5.8 亿',
      },
      {
        title: '大数读写易错点提醒',
        type: 'list',
        items: [
          '四位分级：从右往左每四位分一级，不容易读错。',
          '零的读法：每级末尾的 0 不读，中间连续几个 0 只读一个。',
          '改写 vs 近似：改写用“=”，近似用“≈”。',
          '找近似位：看要保留位数的下一位，四舍五入。',
        ],
      }],
  },
  {
    taskId: 'w1d4-english',
    sections: [
      {
        title: 'Unit 5–6 单词表',
        type: 'list',
        items: [
          'season 季节',
          'spring 春天',
          'summer 夏天',
          'autumn 秋天',
          'winter 冬天',
          'whose 谁的',
          'dress 连衣裙',
          'trousers 裤子',
          'party 聚会',
          'glove 手套',
          'coat 外套',
          'sweater 毛衣'
        ]
      },
      {
        title: 'whose 问答替换练习',
        type: 'dialogue',
        content: 'A: Whose dress is this?\nB: It\'s my sister\'s.\nA: Whose gloves are these?\nB: They\'re my mother\'s.'
      },
      {
        title: '自己编对话',
        type: 'questions',
        items: [
          '用 coat / father 编一组对话。',
          '用 sweater / brother 编一组对话。',
          '用 trousers / grandpa 编一组对话。'
        ]
      }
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
        content: '《小猫钓鱼》\n\n一天，猫妈妈带着小猫去河边钓鱼。小猫一会儿捉蜻蜓，一会儿追蝴蝶，半天也没钓到一条鱼。猫妈妈却专心致志，钓了一条又一条。小猫很羡慕，就问：“妈妈，你怎么钓这么多？”猫妈妈说：“钓鱼要专心，不能三心二意。”小猫听了，坐下来认真钓鱼，不一会儿也钓到了一条大鱼。'
      },
      {
        title: '阅读理解题',
        type: 'questions',
        items: [
          '1. 短文讲了一件什么事？',
          '2. 一开始小猫为什么钓不到鱼？',
          '3. 从短文中找一个表示“专心”的词语。',
          '4. 你从这个故事里明白了什么道理？'
        ]
      },
      {
        title: '关键词提示卡',
        type: 'text',
        content: '读故事时抓住“谁、做什么、结果怎样”。找道理时，想想主人公前后有什么变化，变化的原因是什么。'
      },

        {
          title: '答题句式提示卡',
          type: 'text',
          content: '讲了一件什么事：这篇短文主要讲了____。\n为什么：一开始____，是因为____。\n找词语：我找到的表示“专心”的词语是____。\n道理：读了这篇短文，我明白了____。'
        },
        {
          title: '对比阅读小练习',
          type: 'questions',
          items: [
            '1. 小猫一开始的表现用一个词说是____。',
            '2. 小猫后来的表现用一个词说是____。',
            '3. 这种变化是怎么发生的？'
          ]
        }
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

        {
          title: '错题本示例',
          type: 'text',
          content: '示例：\n日期：7 月 5 日\n原题：2.5 × 4 = ?\n错误答案：1\n错误原因：□计算错 □审题错 ☑思路错\n正确解法：2.5 × 4 = 10\n我的提醒：小数乘整数，先按整数算，再点小数点。'
        },
        {
          title: '错题分类自评',
          type: 'checklist',
          items: [
            '计算错：下次要更细心',
            '审题错：读题时圈出关键词',
            '思路错：把解题方法写进错题本'
          ]
        },
      {
        title: '错题本使用核对清单',
        type: 'checklist',
        items: [
          '抄原题时保留关键数字和条件',
          '用红笔写出正确解答步骤',
          '用蓝笔标注错误原因（计算/概念/审题）',
          '每周抽出 10 分钟重做错题',
          '把同类错题归到一起，总结规律',
        ],
      }],
  },
  {
    taskId: 'w1d5-english',
    sections: [
      {
        title: 'Unit 7–8 单词表',
        type: 'list',
        items: [
          'tired 累的',
          'ill 生病的',
          'hot 热的',
          'cold 冷的',
          'hungry 饿的',
          'thirsty 渴的',
          'matter 事情',
          'cough 咳嗽',
          'headache 头疼',
          'take care 保重'
        ]
      },
      {
        title: '电话对话模板',
        type: 'dialogue',
        content: 'A: Hello, may I speak to Lily?\nB: Speaking.\nA: This is Tom. How are you?\nB: I have a cough and a headache.\nA: I\'m sorry to hear that. Take care.\nB: Thank you.'
      },
      {
        title: '替换练习',
        type: 'questions',
        items: [
          '把 Lily 换成你朋友的名字。',
          '把 cough and a headache 换成 cold and tired。',
          '和朋友分角色表演一次电话对话。'
        ]
      }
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

        {
          title: '易错字辨析卡',
          type: 'text',
          content: '宜（适宜）—— 宣（宣布）：下面不同\n嫌（嫌弃）—— 赚（赚钱）：偏旁不同\n嵌（嵌入）—— 崭（崭新）：右边不同\n韵（韵味）—— 均（平均）：右边不同\n榨（榨油）—— 窄（宽窄）：偏旁不同'
        },
        {
          title: '重点字义提示卡',
          type: 'list',
          items: [
            '宜：合适、适宜',
            '嫌：厌恶、不满意',
            '嵌：把东西卡进缝隙',
            '韵：和谐的声音',
            '吩咐：口头嘱咐',
            '爱慕：由于喜爱而愿意接近'
          ]
        },
        {
          title: '组词造句小练',
          type: 'questions',
          items: [
            '用“适宜”造句：____',
            '用“吩咐”造句：____',
            '用“爱慕”造句：____'
          ]
        }
      ],
  },
  {
    taskId: 'w2d6-math',
    sections: [
      {
        title: '小数的意义',
        type: 'text',
        content: '小数表示十分之几、百分之几、千分之几……\n0.1 = 1/10\n0.25 = 25/100\n0.375 = 375/1000'
      },
      {
        title: '小数读写练习',
        type: 'questions',
        items: [
          '1. 0.8 读作：____',
          '2. 零点零五 写作：____',
          '3. 3.14 表示：____',
          '4. 把 1 元平均分成 10 份，每份是 ____ 元，也就是 ____ 角。'
        ]
      },
      {
        title: '核对点',
        type: 'text',
        content: '1. 零点八；2. 0.05；3. 3 个一和 14 个百分之一（或 314 个百分之一）；4. 0.1 元，1 角。'
      },
      {
        title: '小数意义例题演示',
        type: 'text',
        content:
          '例 1：0.3 表示把 1 平均分成 10 份，取其中 3 份。\n\n例 2：1.25 由 1 个一、2 个 0.1 和 5 个 0.01 组成。\n\n例 3：在数轴上标出 0.4、0.45、0.5\n0.45 在 0.4 和 0.5 正中间，说明小数越往后越精细。',
      },
      {
        title: '小数读写易错点提醒',
        type: 'list',
        items: [
          '小数点读“点”，不能省略。',
          '小数部分要逐位读：0.25 读“零点二五”，不是“零点二十五”。',
          '单位换算：1 元 = 10 角 = 100 分，0.65 元 = 6 角 5 分。',
          '比较大小：先比整数部分，整数相同再逐位比小数部分。',
        ],
      }],
  },
  {
    taskId: 'w2d6-english',
    sections: [
      {
        title: 'there be 句型口诀',
        type: 'text',
        content: '表示“某地有某物”用 there be。\n单数/不可数：There is + a/an/量词 + 名词\n复数：There are + 复数名词'
      },
      {
        title: 'there be 小短文范文',
        type: 'text',
        content: 'My Room\n\nThis is my room. There is a bed near the window. There is a desk beside the bed. There are two books on the desk. There is a chair in front of the desk. There are some pictures on the wall. I like my room.'
      },
      {
        title: '替换练习',
        type: 'questions',
        items: [
          '把 bed near the window 换成你自己的布局。',
          '把 two books 换成你桌上的物品。',
          '用 there be 写一段“我的客厅”，不少于 5 句。'
        ]
      }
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
        title: '散文朗读赏析卡',
        type: 'text',
        content: '《白鹭》是郭沫若写的散文。作者把白鹭比作“一首精巧的诗”，描绘了白鹭的外形和生活画面。朗读时注意：读出白鹭的优雅、宁静；划出比喻句和拟人句；摘抄一句你最喜欢的句子。'
      },
      {
        title: '可朗读的自写短文《池塘边的小鸟》',
        type: 'text',
        content: '《池塘边的小鸟》\n\n清晨，一只白色的小鸟站在池塘边的芦苇上。它歪着头，看着水面上一圈圈荡开的波纹。风轻轻吹过，它的羽毛跟着颤动，像一团柔软的云。忽然，它低头一啄，一条小鱼就被衔了起来。它拍拍翅膀，飞向了远处的树梢。'
      },
      {
        title: '朗读提示卡',
        type: 'list',
        items: [
          '读准“芦苇”“波纹”“柔软”等词',
          '在描写动作的句子处稍作停顿',
          '读出清晨宁静又生动的画面感'
        ]
      },

        {
          title: '朗读观察点',
          type: 'checklist',
          items: [
            '找出文中描写颜色的词语',
            '找出文中描写动作的词语',
            '找出文中的比喻句',
            '注意长句子的停顿',
            '读出宁静、优美的感觉'
          ]
        },
        {
          title: '写法观察卡',
          type: 'text',
          content: '写景散文常用写法：\n1. 从整体到局部（先写整体印象，再写细节）\n2. 用比喻、拟人让事物更生动\n3. 动静结合（静态的外形 + 动态的动作）\n读完后想想：作者用了哪些写法把白鹭/小鸟写活的？'
        },
        {
          title: '情感句式卡',
          type: 'template',
          content: '作者笔下的____是那么____，让我感受到____。\n我最喜欢“____”这句话，因为它让我仿佛看到了____。'
        }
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
          '5 - 0.75 = '
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '4.99, 6.2, 7.54, 5.75, 1.05, 4.35, 6, 5.4, 6, 3.34, 1, 4.25'
      },
      {
        title: '计算要点',
        type: 'text',
        content: '小数加减法：小数点对齐，从末位算起。位数不够时，在末尾补 0 再算。'
      },

        {
          title: '例题演示',
          type: 'text',
          content: '例：计算 5.36 + 2.18\n\n  5.36\n+ 2.18\n------\n  7.54\n\n小数点对齐，从右往左算：6+8=14，写 4 进 1；3+1+1=5；5+2=7。'
        },
        {
          title: '易错点提醒',
          type: 'text',
          content: '小数加减法最容易错在“小数点不对齐”。计算前先用彩色笔把两个数的小数点上下点对齐，位数不够时末尾补 0。'
        }
      ],
  },
  {
    taskId: 'w2d7-english',
    sections: [
      {
        title: '方位介词图示说明',
        type: 'text',
        content: 'in front of 在……前面\nbeside / next to 在……旁边\nbetween 在……中间\nbehind 在……后面\nnear 在……附近'
      },
      {
        title: '方位小短文范文',
        type: 'text',
        content: 'My Classroom\n\nThis is my classroom. The teacher\'s desk is in front of the blackboard. The window is beside the door. There is a bookshelf between the two windows. My desk is near the window. I sit behind Lucy.'
      },
      {
        title: '替换练习',
        type: 'questions',
        items: [
          '画一张教室图，用方位介词写 5 句。',
          '把 classroom 换成 bedroom，再写 5 句。'
        ]
      }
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

        {
          title: '听写重点提示',
          type: 'text',
          content: '这些词容易写错，听写时特别注意：\n“恩惠”不要写成“恩慧”；\n“榨油”的“榨”是木字旁；\n“糕饼”的“糕”是米字旁；\n“嵌入”的“嵌”中间是“甘”。'
        },
        {
          title: '错词订正模板',
          type: 'template',
          content: '错词：____\n正确写法：____\n错因：□多笔 □少笔 □偏旁错 □结构错\n订正 3 遍：____ ____ ____'
        },
        {
          title: '词语运用小练',
          type: 'questions',
          items: [
            '选择“恩惠”或“恩赐”填空：大自然的____让万物生长。',
            '选择“适宜”或“适合”填空：这里的气候非常____种茶。',
            '用“体面”造一个句子。'
          ]
        }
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
          '2.4 × 15 = '
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '10, 10, 1.8, 20.4, 0.72, 54, 1, 25, 4.5, 36'
      },
      {
        title: '方法提示',
        type: 'text',
        content: '先按整数乘法算，再看因数里有几位小数，从积的右边起数出几位点上小数点。'
      },

        {
          title: '例题演示',
          type: 'text',
          content: '例：计算 2.5 × 4\n\n先按整数算：25 × 4 = 100\n再看因数里有几位小数：2.5 有一位小数\n从积的右边起数出一位，点上小数点：10.0 = 10\n所以 2.5 × 4 = 10'
        },
        {
          title: '易错点提醒',
          type: 'text',
          content: '小数乘整数，积末尾的 0 可以先点小数点再去掉。不要先去掉 0 再点小数点，否则小数点位置会错。'
        }
      ],
  },
  {
    taskId: 'w2d8-english',
    sections: [
      {
        title: '一般现在时三单规则',
        type: 'text',
        content: '主语是 he / she / it 或单数名词时，动词要加 -s / -es / -ies。\n一般：加 -s（work → works）\n以 s/x/ch/sh/o 结尾：加 -es（watch → watches, go → goes）\n辅音+y：变 y 为 i 加 -es（study → studies）\n特殊：have → has'
      },
      {
        title: 'My Family 小短文范文',
        type: 'text',
        content: 'My Family\n\nMy father works in a factory. He goes to work by car. My mother teaches English. She studies Chinese every day. My brother watches TV in the evening. I often do my homework after dinner. We love each other.'
      },
      {
        title: '替换练习',
        type: 'questions',
        items: [
          '用你爸爸的工作替换 works in a factory。',
          '用你妈妈的爱好替换 studies Chinese。',
          '写一段“我的家人”，至少 5 句，注意三单。'
        ]
      }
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
        title: '自写民间故事《会唱歌的石头》',
        type: 'text',
        content: '《会唱歌的石头》\n\n很久很久以前，山里有一块会唱歌的石头。每当月亮升起，它就会轻轻哼唱，声音像泉水一样清脆。村里人都说它里面住着一位善良的山神。有一年大旱，庄稼都快枯死了。一个叫阿木的少年决定上山寻找这块石头。他爬了三天三夜，终于在山顶找到了它。阿木对石头说：“山神啊，请救救我们的庄稼吧。”石头停了一会儿，然后唱起一首温暖的歌。不一会儿，乌云聚集，大雨倾盆而下。从那以后，阿木每年都会去看望这块会唱歌的石头。'
      },
      {
        title: '故事结构图',
        type: 'template',
        content: '主要人物：____\n起因：____\n经过：____\n结果：____\n故事想告诉我们的道理：____'
      },
      {
        title: '民间故事特点提示卡',
        type: 'list',
        items: [
          '主人公往往很善良或勇敢',
          '常常有神奇的宝物或动物帮忙',
          '结局通常是好人得到好报',
          '故事会告诉我们做人的道理'
        ]
      },

        {
          title: '故事复述支架',
          type: 'template',
          content: '故事名：会唱歌的石头\n主人公：____\n他想要什么：____\n遇到什么困难：____\n谁/什么帮助他：____\n结果怎样：____\n道理：____'
        },
        {
          title: '民间故事仿写句型',
          type: 'text',
          content: '很久很久以前，____。有一天，____。他/她决定____。路上，他/她遇到了____。最后，____。'
        }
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
          '0.36 × 0.5 = '
        ]
      },
      {
        title: '判断大小',
        type: 'questions',
        items: [
          '1. 0.5 × 0.9 比 0.5 大还是小？',
          '2. 1.2 × 1.5 比 1.2 大还是小？',
          '3. 0.8 × 1 等于多少？'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '0.2, 0.36, 0.1, 2, 0.42, 0.6, 0.1, 0.18\n判断：1. 小；2. 大；3. 0.8'
      },
      {
        title: '小数乘小数计算要点',
        type: 'text',
        content:
          '步骤：\n1. 先按整数乘法算出积；\n2. 数因数中一共有几位小数；\n3. 从积的右边起数出几位，点上小数点；\n4. 位数不够时前面用 0 补足。\n\n例：0.25 × 0.4\n按整数算：25 × 4 = 100\n因数共有 2 + 1 = 3 位小数\n从 100 右边数 3 位：0.100，化简为 0.1',
      },
      {
        title: '小数乘小数易错点提醒',
        type: 'list',
        items: [
          '点小数点时从右往左数，不是从左往右。',
          '积末尾有 0 时，先点小数点再去 0。',
          '一个数乘小于 1 的数，积比原数小。',
          '估算检验：0.9 × 0.9 应该接近 0.81，而不是 8.1。',
        ],
      }],
  },
  {
    taskId: 'w2d9-english',
    sections: [
      {
        title: '五上 Unit 1–2 单词预习',
        type: 'list',
        items: [
          'bear 熊',
          'forest 森林',
          'house 房子',
          'soup 汤',
          'just right 正好',
          'hard 硬的',
          'soft 软的',
          'afraid 害怕的',
          'in front of 在……前面',
          'beside 在……旁边',
          'between 在……中间',
          'find 找到',
          'student 学生',
          'show...around 带……参观',
          'classroom 教室',
          'second 第二',
          'floor 楼层',
          'computer 电脑',
          'third 第三',
          'first 第一'
        ]
      },
      {
        title: '小短文范文',
        type: 'text',
        content: 'Our School\n\nWelcome to our school. This is my classroom. It is on the second floor. There are forty desks and chairs in it. There is a computer on the teacher\'s desk. Beside the classroom, there is a reading room. I like our school very much.'
      },
      {
        title: '朗读提示',
        type: 'list',
        items: [
          '先听录音，再跟读',
          '注意 floor / forest / afraid 的发音',
          '模仿语调和停顿'
        ]
      }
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
        content: '第一段：它是什么，长什么样。\n第二段：你是怎么得到它的。\n第三段：它为什么让你喜欢（举 1–2 个具体例子）。\n第四段：表达你对它的感情。'
      },
      {
        title: '开头示例',
        type: 'text',
        content: '示例 1：在我的书桌上，摆着一只已经有些掉漆的蓝色小熊。它是我五岁生日时，妈妈送给我的礼物。\n示例 2：每个人心中都有一份珍贵的回忆，而我的心爱之物，是爷爷亲手为我做的一把木剑。'
      },
      {
        title: '中间片段仿写模板',
        type: 'template',
        content: '记得有一次，____。我____，它____。看着它，我仿佛____。虽然它____，但在我心里，它是____。'
      },

        {
          title: '过渡句示例',
          type: 'text',
          content: '示例 1：别看它看起来普普通通，却藏着一段让我难忘的回忆。\n示例 2：它不仅是我学习的好伙伴，更像一位默默陪伴我的朋友。\n示例 3：每当我看到它，就会想起那个温暖的下午。'
        },
        {
          title: '结尾示例',
          type: 'text',
          content: '示例 1：这就是我的心爱之物，它虽然不贵重，却装满了妈妈对我的爱。\n示例 2：时光流逝，它有些旧了，但在我心里，它永远是最珍贵的宝贝。\n示例 3：它教会我：真正珍贵的东西，往往不是价格，而是背后的故事。'
        },
        {
          title: '仿写句型卡',
          type: 'template',
          content: '它的颜色是____，摸起来____。最特别的是____。记得有一次，____。从那以后，____。'
        }
      ],
  },
  {
    taskId: 'w2d10-math',
    sections: [
      {
        title: '口算 20 题',
        type: 'questions',
        items: [
          '2.5 + 1.5 = ',
          '4.8 - 2.3 = ',
          '0.6 × 7 = ',
          '3.6 ÷ 6 = ',
          '1.2 × 5 = ',
          '0.8 + 0.7 = ',
          '5.5 - 1.9 = ',
          '0.4 × 0.5 = ',
          '0.72 ÷ 8 = ',
          '1.5 × 4 = ',
          '3.3 + 2.7 = ',
          '6.4 - 3.8 = ',
          '0.9 × 0.6 = ',
          '4.8 ÷ 4 = ',
          '2.5 × 0.4 = ',
          '0.56 + 0.44 = ',
          '7.2 - 2.5 = ',
          '0.3 × 0.3 = ',
          '1.8 ÷ 3 = ',
          '0.25 × 8 = '
        ]
      },
      {
        title: '应用题 2 道',
        type: 'questions',
        items: [
          '1. 苹果 5.8 元一千克，妈妈买了 2.5 千克，一共要付多少钱？',
          '2. 一支铅笔 0.8 元，买 12 支需要多少钱？'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '口算：4, 2.5, 4.2, 0.6, 6, 1.5, 3.6, 0.2, 0.09, 6, 6, 2.6, 0.54, 1.2, 1, 1, 4.7, 0.09, 0.6, 2\n应用题：1. 14.5 元；2. 9.6 元'
      },
      {
        title: '口算与应用题例题演示',
        type: 'text',
        content:
          '口算速算：\n0.5 × 8 = 4（5×8=40，再点一位小数）\n3.6 ÷ 6 = 0.6（36÷6=6，再点一位小数）\n\n应用题示范：\n一支铅笔 0.8 元，买 5 支要多少钱？\n0.8 × 5 = 4.0 = 4（元）\n答：买 5 支要 4 元。',
      },
      {
        title: '口算应用题易错点提醒',
        type: 'list',
        items: [
          '小数点位置：乘除后先确定小数位数，再检查是否合理。',
          '带单位作答：应用题最后要写单位和答句。',
          '“一共”“平均”：看到关键词先判断用乘还是除。',
          '草稿对齐：竖式计算时小数点对齐，口算时可在心里按整数算。',
        ],
      }],
  },
  {
    taskId: 'w2d10-english',
    sections: [
      {
        title: '五上 Unit 1 课文跟读脚本',
        type: 'text',
        content: 'Goldilocks and the Three Bears\n\nThere is a house in the forest. A little girl walks into the house. She sees three bowls of soup on the table. She is hungry. She tastes the soup in the big bowl. It is too hot. She tastes the soup in the middle bowl. It is too cold. She tastes the soup in the small bowl. It is just right. She eats it all up.'
      },
      {
        title: '跟读步骤',
        type: 'list',
        items: [
          '第一遍听录音，不看文字，听懂大意',
          '第二遍看文字跟读，一句一句模仿',
          '第三遍自己大声朗读，录音并回放',
          '注意 there be 句型和 too / just right 的读音'
        ]
      },
      {
        title: '朗读自评',
        type: 'checklist',
        items: [
          '发音清楚',
          '语调自然',
          '停顿合适',
          '没有明显卡壳'
        ]
      }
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

        {
          title: '古诗理解小练习',
          type: 'questions',
          items: [
            '1. 《示儿》中，诗人最悲伤的事是什么？',
            '2. 《题临安邸》中，诗人讽刺了哪些人？',
            '3. 《己亥杂诗》中，诗人希望上天做什么？'
          ]
        },
        {
          title: '情感关键词',
          type: 'list',
          items: [
            '爱国',
            '忧国忧民',
            '期盼',
            '痛心',
            '呼唤人才'
          ]
        }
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
          '5.6 ÷ 8 = '
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '1.2, 1.2, 2.5, 1.2, 1.2, 2.1, 1.2, 0.7'
      },
      {
        title: '计算要点',
        type: 'text',
        content: '按整数除法的方法去除，商的小数点要和被除数的小数点对齐。整数部分不够除，商 0 再点小数点。'
      },

        {
          title: '例题演示',
          type: 'text',
          content: '例：计算 7.2 ÷ 6\n\n  1.2\n6)7.2\n  6\n ---\n  1 2\n  1 2\n  ---\n    0\n\n商的小数点要和被除数的小数点对齐。'
        },
        {
          title: '易错点提醒',
          type: 'text',
          content: '小数除以整数，商的小数点必须和被除数的小数点对齐。整数部分不够除时，商 0 再点小数点。'
        }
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

        {
          title: '文言文翻译提示',
          type: 'text',
          content: '“知之为知之，不知为不知，是知也。”\n翻译：知道就是知道，不知道就是不知道，这样才是真正的智慧。\n\n“余尝谓读书有三到，谓心到、眼到、口到。”\n翻译：我曾经说过，读书有三到，就是心到、眼到、口到。'
        },
        {
          title: '理解小练习',
          type: 'questions',
          items: [
            '1. “知之为知之，不知为不知”告诉我们要怎样学习？',
            '2. 读书“三到”中，哪一到最重要？',
            '3. 你在读书时，怎样做到“心到”？'
          ]
        }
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
          '6.3 ÷ 0.7 = '
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '4, 4, 0.5, 9, 0.7, 40, 3, 9'
      },
      {
        title: '转化口诀',
        type: 'text',
        content: '除数是小数，先把除数变成整数；除数扩大几倍，被除数也扩大几倍；然后按整数除法算。'
      },

        {
          title: '例题演示',
          type: 'text',
          content: '例：计算 1.2 ÷ 0.3\n\n除数 0.3 有一位小数，把它变成整数 3，被除数也要同时乘 10 变成 12。\n12 ÷ 3 = 4\n所以 1.2 ÷ 0.3 = 4'
        },
        {
          title: '易错点提醒',
          type: 'text',
          content: '除数和被除数要扩大相同的倍数。最容易错的是只扩大除数，忘记扩大被除数。'
        }
      ],
  },
  {
    taskId: 'w3d13-chinese',
    sections: [
      {
        title: '说明文自练短文',
        type: 'text',
        content: '《狗》\n\n狗是人类忠实的朋友。它的鼻子很灵敏，能闻出很多气味。狗的耳朵也很灵，一点小声音都能听见。狗喜欢奔跑，嗅觉和听觉帮助它认识世界。经过训练，狗可以帮助警察搜救、帮助盲人带路。'
      },
      {
        title: '信息提取题',
        type: 'questions',
        items: [
          '1. 短文介绍了狗的哪些特点？',
          '2. 狗能帮助人们做什么？',
          '3. 用横线画出说明狗“鼻子灵敏”的句子。'
        ]
      },
      {
        title: '说明方法提示卡',
        type: 'text',
        content: '常见说明方法：举例子（用具体例子说明）、列数字（用数据说明）、作比较（把两种事物对比）、打比方（用比喻说明）。读说明文时，注意作者用了哪些方法把事物说清楚。'
      },

        {
          title: '说明方法识别卡',
          type: 'text',
          content: '读说明文时，找到这些信号词：\n举例子：比如、例如、像\n列数字：具体数字\n作比较：比……、和……一样\n打比方：像……、仿佛……\n\n读完后想想：作者用了哪些方法把事物说明白？'
        },
        {
          title: '信息提取答题句式',
          type: 'text',
          content: '特点：狗的特点是____，从文中“____”可以看出来。\n作用：狗可以帮助人们____。\n方法：作者用了____的方法来说明狗的特点。'
        }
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
          '12.5 × 0.96 × 0.8 = '
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '36, 3.2, 48, 767.6, 25, 9.6'
      },
      {
        title: '运算律复习',
        type: 'text',
        content: '交换律：a×b=b×a；结合律：(a×b)×c=a×(b×c)；分配律：a×(b+c)=a×b+a×c。'
      },
      {
        title: '小数简便计算例题演示',
        type: 'text',
        content:
          '例 1：2.5 × 3.6 × 4\n= 2.5 × 4 × 3.6\n= 10 × 3.6\n= 36\n\n例 2：7.8 × 9.9 + 7.8 × 0.1\n= 7.8 × (9.9 + 0.1)\n= 7.8 × 10\n= 78\n\n例 3：12.5 × 0.96 × 8\n= 12.5 × 8 × 0.96\n= 100 × 0.96\n= 96',
      },
      {
        title: '简便计算易错点提醒',
        type: 'list',
        items: [
          '交换律：只有乘法和加法可以随意交换位置。',
          '分配律：a×(b+c)=a×b+a×c，注意符号。',
          '凑整伙伴：2.5×4=10，12.5×8=100，1.25×8=10。',
          '避免硬算：能凑整的先凑整，再处理剩余部分。',
        ],
      }],
  },
  {
    taskId: 'w3d14-chinese',
    sections: [
      {
        title: '观察日记观察清单',
        type: 'checklist',
        items: [
          '颜色',
          '形状',
          '大小',
          '气味/触感',
          '它给你的感觉'
        ]
      },
      {
        title: '观察对象建议',
        type: 'list',
        items: [
          '家里的一盆绿植',
          '一只小动物',
          '一件最喜欢的文具',
          '夏天的蝉/蜻蜓'
        ]
      },
      {
        title: '片段仿写模板',
        type: 'template',
        content: '我观察的是____。它的颜色是____，形状像____。摸起来____。最有趣的是____。看着它，我觉得____。'
      },

        {
          title: '观察记录表',
          type: 'template',
          content: '观察对象：____\n观察时间：____\n观察地点：____\n\n颜色：____\n形状：____\n大小：____（可用手比划或和熟悉的物品比较）\n气味/触感：____\n最有趣的地方：____\n\n我想对它说的话：____'
        },
        {
          title: '写景/状物过渡词',
          type: 'list',
          items: [
            '远远望去',
            '走近一看',
            '仔细一看',
            '最让我喜欢的是',
            '更有趣的是'
          ]
        },

        {
          title: '观察日记开头示例',
          type: 'text',
          content: '示例 1：今天，我仔细观察了窗台上那盆绿萝。它不像玫瑰那样艳丽，却有着自己独特的生机。\n示例 2：放学回家后，我把目光投向了鱼缸里那条小金鱼。它摇着尾巴，好像在欢迎我。'
        },
        {
          title: '观察日记结尾示例',
          type: 'text',
          content: '示例 1：原来，只要仔细观察，生活中处处都有惊喜。\n示例 2：这次观察让我发现，即使是最普通的事物，也有值得我们注意的地方。'
        },
        {
          title: '观察日记自评清单',
          type: 'checklist',
          items: [
            '写清了观察对象',
            '写出了颜色、形状等细节',
            '用了比喻或拟人',
            '写出了自己的感受',
            '句子通顺，没有错别字'
          ]
        }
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

        {
          title: '参考答案',
          type: 'text',
          content: '1. 8 × 5 = 40（cm²）\n2. 12 × 7 = 84（dm²）\n3. 36 ÷ 9 = 4（cm）\n4. 6 × 4 = 24（m²）\n5. 10 × 8 = 80（cm²）'
        },
        {
          title: '例题演示',
          type: 'text',
          content: '例：一个平行四边形的底是 5 cm，高是 3 cm，面积是多少？\n解：平行四边形面积 = 底 × 高\n5 × 3 = 15（cm²）\n答：面积是 15 平方厘米。'
        },
        {
          title: '易错点提醒',
          type: 'text',
          content: '计算平行四边形面积时，要用“底 × 高”，不要误用“底 × 邻边”。高一定是垂直于底的那条线段。'
        }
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

        {
          title: '易错字辨析卡',
          type: 'text',
          content: '汛（汛期）—— 迅（迅速）：偏旁不同\n协（协调）—— 胁（威胁）：右边不同\n衡（平衡）—— 街（街道）：中间不同\n臣（大臣）—— 巨（巨大）：多一笔\n诺（承诺）—— 若（若是）：偏旁不同\n典（典礼）—— 曲（歌曲）：字形相近'
        },
        {
          title: '重点字义提示卡',
          type: 'list',
          items: [
            '汛期：河水上涨的时期',
            '间隔：事物之间的距离',
            '协调：配合得适当',
            '承诺：答应做某事',
            '典礼：隆重的仪式',
            '无价之宝：极其珍贵的东西'
          ]
        },
        {
          title: '词语造句小练',
          type: 'questions',
          items: [
            '用“协调”造句：____',
            '用“无价之宝”造句：____',
            '用“同心协力”造句：____'
          ]
        }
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

        {
          title: '错题重做示例',
          type: 'text',
          content: '示例：\n原题：7.2 ÷ 0.6 = ?\n错误原因：只把除数 0.6 变成 6，被除数忘记同时扩大。\n正确步骤：除数 0.6 乘 10 得 6，被除数 7.2 也要乘 10 得 72，72 ÷ 6 = 12。\n我的提醒：除数和被除数要扩大相同倍数！'
        },
        {
          title: '小数乘除法易错点提醒',
          type: 'list',
          items: [
            '乘法：先按整数算，再数小数位',
            '除法：先把除数变整数，被除数同倍扩大',
            '混合运算：先乘除后加减，有括号先算括号'
          ]
        },
      {
        title: '错题重做核对清单',
        type: 'checklist',
        items: [
          '先遮住原答案，独立重做一次',
          '若再错，分析是知识点还是粗心',
          '把对应知识点写在错题旁边',
          '找 1-2 道同类题巩固',
          '周末再抽查一次',
        ],
      }],
  },

  // ==================== 第 4 周 ====================
  {
    taskId: 'w4d16-chinese',
    sections: [
      {
        title: '叙事散文朗读赏析卡',
        type: 'text',
        content: '《搭石》描写了家乡人们摆搭石、走搭石的情景，表现了乡亲们互敬互助、无私奉献的美好品质。朗读时注意：读出乡村生活的宁静美；划出体现乡亲们美好品质的句子；思考：搭石表现了乡亲们怎样的情感？'
      },
      {
        title: '可朗读的自写短文《故乡的小桥》',
        type: 'text',
        content: '《故乡的小桥》\n\n我的家乡有一座小小的石桥。桥面上铺着青石板，已经被岁月磨得发亮。每天清晨，村里的老人会挑着担子从桥上走过；傍晚，放学的孩子们会在桥边追逐嬉戏。下雨天，桥面有些滑，总有人悄悄铺上稻草。这座小桥不宽，也不华丽，却连接着村里人一代又一代的温暖记忆。'
      },
      {
        title: '朗读与思考',
        type: 'questions',
        items: [
          '1. 短文描写了小桥的哪些画面？',
          '2. “铺上稻草”这个细节表现了什么？',
          '3. 你从短文中感受到了怎样的乡情？'
        ]
      },

        {
          title: '朗读观察点',
          type: 'checklist',
          items: [
            '注意描写乡亲们动作的词语',
            '找出体现互助精神的句子',
            '读出台词时要自然，像乡亲们在聊天',
            '读出乡村生活的温暖感'
          ]
        },
        {
          title: '写法观察卡',
          type: 'text',
          content: '叙事散文常用写法：\n1. 通过具体事例表现人物品质\n2. 用环境描写烘托气氛\n3. 用细节（动作、语言）让人物更真实\n读完后想想：短文中的哪些细节让你感受到了乡情？'
        },
        {
          title: '情感句式卡',
          type: 'template',
          content: '从“____”这个细节中，我感受到了____。\n短文让我想起了我的家乡，因为____。'
        }
      ],
  },
  {
    taskId: 'w4d16-math',
    sections: [
      {
        title: '三角形面积',
        type: 'text',
        content: '三角形面积 = 底 × 高 ÷ 2\n两个完全一样的三角形可以拼成一个平行四边形，所以三角形面积是等底等高平行四边形面积的一半。'
      },
      {
        title: '练习 5 题',
        type: 'questions',
        items: [
          '1. 底 6 cm，高 4 cm，面积是多少？',
          '2. 底 10 m，高 8 m，面积是多少？',
          '3. 面积 24 平方分米，底 8 分米，高是多少？',
          '4. 一个三角形的底是 12 cm，高是 5 cm，面积是多少？',
          '5. 面积 30 平方米，高 6 米，底是多少？'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '12 cm², 40 m², 6 dm, 30 cm², 10 m'
      },

        {
          title: '例题演示',
          type: 'text',
          content: '例：一个三角形底是 8 cm，高是 5 cm，面积是多少？\n\n三角形面积 = 底 × 高 ÷ 2\n8 × 5 ÷ 2 = 20（cm²）\n答：面积是 20 平方厘米。'
        },
        {
          title: '易错点提醒',
          type: 'text',
          content: '三角形面积公式里有“÷2”，这是最容易漏掉的。计算前先默读一遍公式：底乘高除以二。'
        }
      ],
  },
  {
    taskId: 'w4d17-chinese',
    sections: [
      {
        title: '缩写故事方法',
        type: 'text',
        content: '缩写 = 保留主干，删去细节。\n1. 保留主要人物和关键情节。\n2. 删除环境描写、心理描写、对话。\n3. 用自己的话简洁概括。'
      },
      {
        title: '可缩写的民间故事《田螺姑娘》梗概版',
        type: 'text',
        content: '《田螺姑娘》（完整版）\n\n从前，有个勤劳善良的年轻人，每天早出晚归种地。一天，他回家发现桌上摆着热腾腾的饭菜，屋子也收拾得干干净净。他很奇怪，决定查明真相。第二天，他假装出门，悄悄躲在窗外。只见水缸里的田螺慢慢打开，一位美丽的姑娘走出来，开始做饭洗衣。年轻人冲进屋，姑娘不好意思地说，自己是田螺变的，看他勤劳孤单，才来帮忙。后来，两人结为夫妻，过上了幸福的生活。'
      },
      {
        title: '缩写支架',
        type: 'template',
        content: '起因：____\n经过（保留关键）：____\n结果：____\n缩写后（150 字左右）：____'
      },

        {
          title: '缩写示例',
          type: 'text',
          content: '《田螺姑娘》缩写示例：\n\n从前，有个勤劳的年轻人每天早出晚归。一天，他回家发现桌上摆着热腾腾的饭菜，屋子也收拾得干干净净。他很奇怪，就假装出门躲起来看。只见水缸里的田螺变成了一位姑娘，为他做饭洗衣。年轻人冲进屋，姑娘告诉他自己是田螺变的。后来，两人结为夫妻，过上了幸福的生活。'
        },
        {
          title: '缩写自评清单',
          type: 'checklist',
          items: [
            '保留了主要人物',
            '保留了关键情节',
            '删除了细节描写',
            '删除了大部分对话',
            '字数控制在 150 字左右'
          ]
        }
      ],
  },
  {
    taskId: 'w4d17-math',
    sections: [
      {
        title: '梯形面积',
        type: 'text',
        content: '梯形面积 = （上底 + 下底）× 高 ÷ 2\n两个完全一样的梯形可以拼成一个平行四边形。'
      },
      {
        title: '练习 5 题',
        type: 'questions',
        items: [
          '1. 上底 3 cm，下底 5 cm，高 4 cm，面积是多少？',
          '2. 上底 6 m，下底 10 m，高 5 m，面积是多少？',
          '3. 面积 28 平方厘米，上底 4 cm，下底 10 cm，高是多少？',
          '4. 上底 8 dm，下底 12 dm，高 6 dm，面积是多少？',
          '5. 面积 45 平方米，上底 7 m，下底 8 m，高是多少？'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '16 cm², 40 m², 4 cm, 60 dm², 6 m'
      },

        {
          title: '例题演示',
          type: 'text',
          content: '例：一个梯形上底 4 cm，下底 6 cm，高 5 cm，面积是多少？\n\n梯形面积 = （上底 + 下底）× 高 ÷ 2\n(4 + 6) × 5 ÷ 2 = 25（cm²）\n答：面积是 25 平方厘米。'
        },
        {
          title: '易错点提醒',
          type: 'text',
          content: '梯形面积要先算“上底 + 下底”，再乘高，最后除以 2。顺序错了结果就错。'
        }
      ],
  },
  {
    taskId: 'w4d18-chinese',
    sections: [
      {
        title: '记叙文自练短文',
        type: 'text',
        content: '《修车铺的老爷爷》\n\n小区门口有一位修车的老爷爷。他的脸晒得黑黑的，手上布满了老茧。每天清晨，他就支起小摊，帮邻居们修自行车。有一次，我的车链子掉了，急得满头大汗。老爷爷笑着接过车，三两下就修好了，还帮我检查了轮胎。我问多少钱，他说：“小毛病，不收钱。”我连连道谢，心里暖暖的。'
      },
      {
        title: '阅读题',
        type: 'questions',
        items: [
          '1. 短文主要写了谁？',
          '2. 用一句话概括主要内容。',
          '3. 老爷爷是个怎样的人？从哪些句子看出来？',
          '4. “我”的心情有什么变化？'
        ]
      },
      {
        title: '阅读策略提示卡',
        type: 'text',
        content: '体会人物心情变化：先圈出描写心情的词语（如“急得满头大汗”“心里暖暖的”），再想想是什么让心情发生了变化。'
      },

        {
          title: '答题句式提示卡',
          type: 'text',
          content: '主要内容：这篇短文主要写了____。\n人物品质：老爷爷是一个____的人，我从“____”这句话看出来。\n心情变化：一开始“我”____，因为____；后来“我”____，因为____。'
        },
        {
          title: '关键词抓取卡',
          type: 'checklist',
          items: [
            '圈出描写老爷爷外貌的句子',
            '圈出老爷爷说的话',
            '圈出描写“我”心情变化的词语'
          ]
        }
      ],
  },
  {
    taskId: 'w4d18-math',
    sections: [
      {
        title: '组合图形面积',
        type: 'text',
        content: '组合图形面积 = 分割成学过的图形，分别算面积，再相加；或者补成一个大图形，用大图形面积减去补的部分。'
      },
      {
        title: '练习 3 题',
        type: 'questions',
        items: [
          '1. 一个图形由一个长方形（长 8cm，宽 5cm）和一个三角形（底 8cm，高 3cm）组成，求总面积。',
          '2. 一个正方形（边长 6cm）中减去一个三角形（底 6cm，高 6cm），求剩余面积。',
          '3. 一个梯形（上底 4cm，下底 6cm，高 5cm）上方加一个长方形（长 6cm，宽 2cm），求总面积。'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '1. 8×5 + 8×3÷2 = 40 + 12 = 52（cm²）\n2. 6×6 - 6×6÷2 = 36 - 18 = 18（cm²）\n3. (4+6)×5÷2 + 6×2 = 25 + 12 = 37（cm²）'
      },

        {
          title: '例题演示',
          type: 'text',
          content: '例：求下面图形的面积。（一个长方形长 6cm、宽 4cm，右上角切掉一个边长 2cm 的正方形）\n\n方法：大图形面积 - 切掉部分面积\n长方形面积：6 × 4 = 24（cm²）\n正方形面积：2 × 2 = 4（cm²）\n组合图形面积：24 - 4 = 20（cm²）'
        },
        {
          title: '解题策略卡',
          type: 'list',
          items: [
            '分割法：把图形分成几个学过的图形，分别算面积再相加',
            '添补法：把图形补成大图形，再减去补上的部分',
            '先观察，判断用哪种方法更简单'
          ]
        }
      ],
  },
  {
    taskId: 'w4d19-chinese',
    sections: [
      {
        title: '“二十年后的家乡”想象提示',
        type: 'text',
        content: '从以下几个方面想象：\n1. 环境：河水、空气、街道\n2. 交通：汽车、道路、桥梁\n3. 建筑：房子、学校、公园\n4. 人们的生活：工作、学习、休闲'
      },
      {
        title: '写作片段模板',
        type: 'template',
        content: '二十年后的家乡，____变了。以前____，现在____。最让我惊喜的是____。走在____，我仿佛____。我希望____。'
      },
      {
        title: '想象素材卡',
        type: 'list',
        items: [
          '河水清澈，鱼儿游来游去',
          '马路两旁种满了会发光的花',
          '学校建在空中花园里',
          '机器人帮助人们做家务',
          '汽车和飞机可以变形'
        ]
      },

        {
          title: '开头示例',
          type: 'text',
          content: '示例 1：时光飞逝，转眼间二十年过去了。当我再次踏上家乡的土地时，几乎认不出它了。\n示例 2：清晨，我乘坐无人驾驶汽车回到家乡。车窗外的风景让我又惊又喜。'
        },
        {
          title: '结尾示例',
          type: 'text',
          content: '示例 1：二十年后的家乡，变得更美丽、更智能了。我期待着它为人们带来更多幸福。\n示例 2：无论家乡怎么变，那份熟悉和温暖始终没有变。我爱我的家乡。'
        },
        {
          title: '想象作文过渡句',
          type: 'list',
          items: [
            '最让我惊讶的是',
            '更有趣的是',
            '走在街上，我发现',
            '走进学校，我简直不敢相信自己的眼睛'
          ]
        },

        {
          title: '想象作文常用过渡句',
          type: 'list',
          items: [
            '最让我惊讶的是____',
            '走进____，我简直不敢相信自己的眼睛',
            '更神奇的是____',
            '二十年后的____已经变成了____'
          ]
        },
        {
          title: '想象作文自评清单',
          type: 'checklist',
          items: [
            '想象是否合理',
            '写了家乡的几个变化',
            '用了具体的例子',
            '表达了对家乡的感情',
            '语句通顺'
          ]
        }
      ],
  },
  {
    taskId: 'w4d19-math',
    sections: [
      {
        title: '公顷与平方千米',
        type: 'text',
        content: '1 公顷 = 10,000 平方米\n1 平方千米 = 100 公顷 = 1,000,000 平方米'
      },
      {
        title: '单位换算练习',
        type: 'questions',
        items: [
          '1. 2 公顷 = ____ 平方米',
          '2. 50,000 平方米 = ____ 公顷',
          '3. 3 平方千米 = ____ 公顷',
          '4. 800 公顷 = ____ 平方千米',
          '5. 一个操场约 1 公顷，大约几个操场是 1 平方千米？'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '20,000；5；300；8；100 个'
      },
      {
        title: '面积单位换算例题演示',
        type: 'text',
        content:
          '例 1：一块长方形稻田长 500 米，宽 200 米，面积是多少公顷？\n面积 = 500 × 200 = 100000（平方米）\n10000 平方米 = 1 公顷\n100000 平方米 = 10 公顷\n\n例 2：一个正方形林场边长 2 千米，面积是多少平方千米？合多少公顷？\n面积 = 2 × 2 = 4（平方千米）\n1 平方千米 = 100 公顷\n4 平方千米 = 400 公顷',
      },
      {
        title: '面积单位易错点提醒',
        type: 'list',
        items: [
          '公顷与平方米进率是 10000，不是 100。',
          '平方千米与公顷进率是 100。',
          '大单位化小单位乘进率，小单位化大单位除以进率。',
          '应用题注意先把长和宽统一成同一单位。',
        ],
      }],
  },
  {
    taskId: 'w4d20-chinese',
    sections: [
      {
        title: '五上第三单元字词预习',
        type: 'list',
        items: [
          '酬谢',
          '珍宝',
          '叮嘱',
          '崩塌',
          '焦急',
          '发誓',
          '避难',
          '谎话',
          '嫂子',
          '牛郎',
          '相依为命',
          '成家立业',
          '挨挨挤挤',
          '翩翩起舞',
          '飘飘悠悠'
        ]
      },
      {
        title: '民间故事预习提示',
        type: 'text',
        content: '本单元主题是民间故事。读之前可以想想：这个故事发生在什么时代？有哪些神奇的地方？主人公遇到了什么困难？结局怎样？'
      }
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

        {
          title: '参考答案',
          type: 'text',
          content: '口算：6, 1, 1.2, 0.7, 8, 1, 0.5, 0.36, 1.2, 7, 0.6, 5, 0.09, 0.6, 0.4\n面积综合：1. 12 × 5 = 60（cm²）；2. 12 × 8 ÷ 2 = 48（cm²）；3. (5 + 7) × 4 ÷ 2 = 24（cm²）'
        },
        {
          title: '易错点提醒',
          type: 'list',
          items: [
            '三角形面积要除以 2',
            '梯形面积要先算上底加下底，再乘高，最后除以 2',
            '平行四边形面积不需要除以 2'
          ]
        },
      {
        title: '面积综合题例题演示',
        type: 'text',
        content:
          '例：一个平行四边形花坛底 12 米，高 8 米。如果每平方米种 4 株花，一共能种多少株？\n\n第一步：算面积\nS = 底 × 高 = 12 × 8 = 96（平方米）\n\n第二步：算总株数\n96 × 4 = 384（株）\n\n答：一共能种 384 株。',
      },
      {
        title: '面积综合题核对清单',
        type: 'checklist',
        items: [
          '写出面积公式再代入数据',
          '单位统一后再计算',
          '分步列式，每步写清意义',
          '最后检查单位和答句',
          '用估算快速判断结果是否合理',
        ],
      }],
  },

  // ==================== 第 5 周 ====================
  {
    taskId: 'w5d21-chinese',
    sections: [
      {
        title: '欧洲民间故事《勇敢的小裁缝》梗概',
        type: 'text',
        content: '《勇敢的小裁缝》（梗概）\n\n一个小裁缝一口气打死了七只苍蝇，非常得意，于是在腰带上绣了“一下打死七个”。他觉得自己很了不起，决定出去闯天下。路上，他先后遇到了巨人、独角兽等可怕的对手。小裁缝虽然个子小，却很聪明，用智慧战胜了他们。最后，他凭借勇气和智慧，当上了国王。'
      },
      {
        title: '故事结构图',
        type: 'template',
        content: '故事名：____\n主要人物：____\n起因：____\n经过：____\n结果：____\n和中国民间故事的相似/不同：____'
      },
      {
        title: '比较阅读提示卡',
        type: 'text',
        content: '比较时可以从这几个角度想：主人公有什么共同点？故事里有神奇的宝物或帮手吗？结局都是好人胜利吗？故事告诉我们什么道理？'
      },

        {
          title: '故事复述支架',
          type: 'template',
          content: '故事名：勇敢的小裁缝\n主人公：____\n他的特点：____\n他遇到了哪些困难：____\n他怎么解决的：____\n结局：____\n道理：____'
        },
        {
          title: '中外民间故事比较卡',
          type: 'template',
          content: '中国民间故事《____》：主人公____，靠____解决问题。\n欧洲民间故事《勇敢的小裁缝》：主人公____，靠____解决问题。\n相同点：____\n不同点：____'
        }
      ],
  },
  {
    taskId: 'w5d21-math',
    sections: [
      {
        title: '负数的初步认识',
        type: 'text',
        content: '负数表示和正数相反意义的量。\n0 既不是正数，也不是负数。\n生活中例子：零下温度、地下楼层、欠款。'
      },
      {
        title: '练习',
        type: 'questions',
        items: [
          '1. 零下 5 摄氏度写作：____',
          '2. 地下 2 层写作：____',
          '3. +10 表示收入 10 元，-8 表示 ____',
          '4. 比较大小：-3 ____ -5（填 > 或 <）'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '-5℃； -2层； 支出 8 元； >'
      },
      {
        title: '负数初步认识例题演示',
        type: 'text',
        content:
          '例 1：温度表示\n零上 8℃ 记作 +8℃，零下 5℃ 记作 -5℃。\n\n例 2：数轴上的位置\n-3 在 0 的左边，距离 0 三个单位；\n+2 在 0 的右边，距离 0 两个单位。\n\n例 3：比较大小\n-4 < -2 < 0 < 1 < 3\n负数离 0 越远反而越小。',
      },
      {
        title: '负数认识易错点提醒',
        type: 'list',
        items: [
          '正数前面的“+”可以省略，负数前面的“-”不能省。',
          '0 既不是正数，也不是负数。',
          '负数比大小：绝对值越大，数值越小。',
          '生活中负数：地下楼层、欠款、零下温度。',
        ],
      }],
  },
  {
    taskId: 'w5d22-chinese',
    sections: [
      {
        title: '提高阅读速度方法',
        type: 'text',
        content: '1. 集中注意力，不要回读。\n2. 连词成句地读，不要逐字读。\n3. 抓住关键词和段落中心句。\n4. 带着问题读，提高目的性。'
      },
      {
        title: '限时阅读自练短文《蚂蚁搬豆》',
        type: 'text',
        content: '《蚂蚁搬豆》\n\n一只小蚂蚁在草丛里发现了一颗黄豆。它高兴极了，立刻跑回去叫来伙伴们。不一会儿，几十只蚂蚁排着队来到豆子旁边。它们有的抬，有的推，有的拉，齐心协力把豆子搬回了家。冬天到了，蚂蚁们靠这颗黄豆和储存的食物，安全地度过了寒冷的日子。'
      },
      {
        title: '限时阅读题',
        type: 'questions',
        items: [
          '1. 小蚂蚁发现了什么？',
          '2. 蚂蚁们是怎么把豆子搬回家的？',
          '3. 用一句话概括这个故事。'
        ]
      },

        {
          title: '限时阅读记录表',
          type: 'template',
          content: '文章题目：____\n用时：____ 分钟\n字数：____\n\n主要内容：____\n关键词：____\n读后问题答案：\n1. ____\n2. ____\n3. ____'
        },
        {
          title: '提速小技巧',
          type: 'list',
          items: [
            '用手指或笔尖引导视线',
            '遇到不认识的字先跳过，不影响大意就不查',
            '每读完一段，心里默念一句主要内容'
          ]
        }
      ],
  },
  {
    taskId: 'w5d22-math',
    sections: [
      {
        title: '用字母表示数',
        type: 'text',
        content: '字母可以表示一个数，也可以表示数量关系。\n例如：\n- 小红 a 岁，妈妈比小红大 25 岁，妈妈就是 (a + 25) 岁。\n- 正方形边长 a，周长就是 4a，面积就是 a²。'
      },
      {
        title: '练习',
        type: 'questions',
        items: [
          '1. 小明有 x 支铅笔，小红比小明多 5 支，小红有 ____ 支。',
          '2. 一个长方形长 a，宽 b，周长是 ____，面积是 ____。',
          '3. 买 3 本同样的书，每本 n 元，一共 ____ 元。'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: 'x + 5；2(a + b)，ab；3n'
      },
      {
        title: '用字母表示数例题演示',
        type: 'text',
        content:
          '例 1：小明今年 a 岁，5 年后多少岁？\n答案：a + 5\n\n例 2：长方形长为 a，宽为 b，周长 C 和面积 S 怎么表示？\nC = 2(a + b)\nS = a × b = ab\n\n例 3：买 3 支铅笔，每支 x 元，付出 20 元，应找回多少元？\n找回：20 - 3x（元）',
      },
      {
        title: '字母表示数易错点提醒',
        type: 'list',
        items: [
          '数字与字母相乘时，乘号可省略：3×a 写作 3a。',
          '1 与字母相乘可省略 1：1×a = a。',
          '相同字母才能合并：3a + 2a = 5a，3a + 2b 不能合并。',
          '代入求值时，把字母换成具体数字，注意运算顺序。',
        ],
      }],
  },
  {
    taskId: 'w5d23-chinese',
    sections: [
      {
        title: '说明文写作提示',
        type: 'text',
        content: '介绍一种事物时，可以从以下方面写：\n1. 外形（颜色、形状、大小）\n2. 功能/用途\n3. 使用方法\n4. 自己的感受'
      },
      {
        title: '说明文写作提纲',
        type: 'template',
        content: '我要介绍的是：____\n外形：____\n功能/用途：____\n使用方法：____\n我的感受：____'
      },
      {
        title: '说明对象建议',
        type: 'list',
        items: [
          '一种水果',
          '一种文具',
          '一种小动物',
          '一种家用电器'
        ]
      },
      {
        title: '片段仿写示例',
        type: 'text',
        content: '示例：我最想介绍的是我的钢笔。它身穿银灰色的外衣，笔帽上刻着一只展翅的小鸟。拧开笔帽，尖尖的笔尖露了出来。用它写字，墨水流畅，字迹工整。每天上学，我都离不开它。'
      },

        {
          title: '说明文评价清单',
          type: 'checklist',
          items: [
            '说清了事物的外形',
            '说清了事物的功能或用途',
            '用了准确的词语',
            '用了说明方法（举例子、列数字等）',
            '读起来条理清楚'
          ]
        },
        {
          title: '说明文常用连接词',
          type: 'list',
          items: [
            '首先……其次……最后……',
            '不仅……还……',
            '例如……',
            '从外观上看……',
            '它的作用是……'
          ]
        },

        {
          title: '说明文开头示例',
          type: 'text',
          content: '示例 1：在我的书桌上，有一位默默陪伴我的“老朋友”——钢笔。它身穿银灰色的外衣，看起来既精神又秀气。\n示例 2：说到水果，我最喜欢的是苹果。它不仅味道好，而且营养丰富。'
        },
        {
          title: '说明文结尾示例',
          type: 'text',
          content: '示例 1：这就是我最喜欢的文具，它虽然普通，却每天帮助我学习。\n示例 2：通过介绍____，我相信你对它有了更多的了解。'
        },
        {
          title: '说明文自评清单',
          type: 'checklist',
          items: [
            '开头说清了要介绍什么',
            '介绍了外形、功能或用途',
            '用了准确的词语',
            '用了说明方法',
            '结尾自然'
          ]
        }
      ],
  },
  {
    taskId: 'w5d23-math',
    sections: [
      {
        title: '列举策略',
        type: 'text',
        content: '列举就是把所有可能的情况一一列出来，要做到不重复、不遗漏。\n方法：按顺序列举，可以列表，也可以画图。'
      },
      {
        title: '练习',
        type: 'questions',
        items: [
          '1. 用 1、2、3 三张卡片能组成哪些不同的两位数？请一一列举。',
          '2. 小明有 1 元、5 角、1 角的硬币若干，要凑出 1 元 5 角，有哪些不同的方法？',
          '3. 用一根 12 厘米的铁丝围成长和宽都是整厘米的长方形，有几种围法？'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '1. 12, 13, 21, 23, 31, 32（共 6 个）\n2. 1 个 1 元 + 1 个 5 角；1 个 1 元 + 5 个 1 角；3 个 5 角；2 个 5 角 + 5 个 1 角；1 个 5 角 + 10 个 1 角；15 个 1 角\n3. 长 5 宽 1；长 4 宽 2；长 3 宽 3（共 3 种）'
      },

        {
          title: '例题演示',
          type: 'text',
          content: '例：用 1、2、3 三张卡片能组成哪些不同的两位数？\n\n按十位上的数字分类：\n十位是 1：12、13\n十位是 2：21、23\n十位是 3：31、32\n\n答：一共可以组成 6 个不同的两位数。'
        },
        {
          title: '列举策略提示卡',
          type: 'text',
          content: '列举时要做到不重复、不遗漏。可以按顺序分类，比如先固定一个数字，再变化另一个数字。'
        }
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

        {
          title: '重点字义提示卡',
          type: 'list',
          items: [
            '祭祀：祭奠祖先或神灵',
            '熏：用烟火烤',
            '恃：依靠',
            '擞：振作',
            '毁灭：彻底破坏',
            '估量：估计、衡量',
            '奉命：接受命令'
          ]
        },
        {
          title: '爱国主题词卡',
          type: 'list',
          items: [
            '忧国忧民',
            '精忠报国',
            '振兴中华',
            '勿忘国耻',
            '保家卫国',
            '奋发图强'
          ]
        },
        {
          title: '背景理解卡',
          type: 'text',
          content: '本单元主题是爱国情怀。读《示儿》时，体会陆游盼望国家统一的深情；读《题临安邸》时，体会林升对统治者的讽刺；读《圆明园的毁灭》时，感受作者对祖国文化的热爱和对侵略者的痛恨。'
        }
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

        {
          title: '复式统计表示例',
          type: 'text',
          content: '示例：某家庭一周饮水杯数统计表\n\n| 星期 | 爸爸 | 妈妈 | 我 |\n| 一 | 8 | 7 | 6 |\n| 二 | 7 | 8 | 7 |\n| 三 | 9 | 6 | 5 |\n\n从表中可以看出：爸爸喝水最多的一天是星期三；三人一周共喝水多少杯？'
        },
        {
          title: '问题卡',
          type: 'questions',
          items: [
            '1. 你家谁喝水最多？',
            '2. 哪一天全家喝水最多？',
            '3. 三个人一周一共喝了多少杯？'
          ]
        },
      {
        title: '复式统计表参考答案',
        type: 'text',
        content:
          '问题卡参考答法（以示例数据为例）：\n\n1. 男生最喜欢哪类图书？\n答：男生最喜欢科普类（10 人）。\n\n2. 女生最喜欢哪类图书？\n答：女生最喜欢故事类（12 人）。\n\n3. 全班一共多少人？\n答：把表中所有人数相加即可。\n\n4. 你还能提出什么问题？\n示例：喜欢科普类的男生比女生多几人？',
      },
      {
        title: '复式统计表易错点提醒',
        type: 'list',
        items: [
          '表头要看清：横行、竖列分别代表什么。',
          '合计要算对：可以先算每行合计，再算每列合计，互相检验。',
          '提问题时尽量用“比……多/少”“一共”等关键词。',
          '数据要一一对应，不要看错行或列。',
        ],
      }],
  },
  {
    taskId: 'w5d25-chinese',
    sections: [
      {
        title: '推荐一本书提纲',
        type: 'text',
        content: '1. 书名和作者\n2. 主要内容（不要剧透太多）\n3. 你最喜欢的人物或情节\n4. 推荐理由\n5. 适合什么样的人阅读'
      },
      {
        title: '开场示例',
        type: 'text',
        content: '示例：大家好，今天我要推荐的书是《夏洛的网》，作者是美国作家 E·B·怀特。这本书讲了一只小猪和一只蜘蛛的感人故事。我最喜欢夏洛，因为它聪明又善良。读完这本书，我明白了真正的友谊是什么。如果你喜欢动物和温暖的故事，一定要读一读。'
      },
      {
        title: '推荐话术模板',
        type: 'template',
        content: '大家好，今天我要推荐的书是《____》，作者是____。这本书主要讲了____。我最喜欢的是____。我觉得这本书最打动我的地方是____。如果你____，我推荐你也读一读。'
      },

        {
          title: '推荐一本书评价清单',
          type: 'checklist',
          items: [
            '说清了书名和作者',
            '说清了主要内容',
            '分享了自己喜欢的人物或情节',
            '说出了推荐理由',
            '语言自然，像在和同学聊天'
          ]
        },
        {
          title: '常用推荐句',
          type: 'list',
          items: [
            '这本书讲的是……',
            '我最喜欢的人物是……，因为……',
            '读完这本书，我明白了……',
            '如果你喜欢……，一定要读一读。'
          ]
        }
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

        {
          title: '参考答案',
          type: 'text',
          content: '1. 1.2\n2. 9\n3. 56\n4. 8 × 5 ÷ 2 = 20（cm²）\n5. (4 + 6) × 5 ÷ 2 = 25（cm²）\n6. 3.5 × 4.6 = 16.1（元）\n7. 258, 285, 528, 582, 825, 852（共 6 个）'
        },
        {
          title: '自评清单',
          type: 'checklist',
          items: [
            '口算题是否全部完成',
            '竖式题是否对齐小数点',
            '面积题是否选对公式',
            '应用题是否写单位和答句'
          ]
        },
      {
        title: '综合检测易错点提醒',
        type: 'list',
        items: [
          '小数乘法：先按整数算，再数小数位数。',
          '小数除法：先把除数变成整数，被除数同步扩大。',
          '四舍五入：看清保留到哪一位，看下一位决定进或舍。',
          '应用题：先写公式，再代入，最后写单位和答句。',
          '检查：做完后挑 2-3 题用逆运算或估算验证。',
        ],
      },
      {
        title: '综合检测评分参考',
        type: 'text',
        content:
          '自评建议：\n- 计算题：每题按步骤给分，答案对但过程跳步扣 1 分。\n- 应用题：列式正确 3 分，计算正确 2 分，单位和答句各 1 分。\n- 90 分以上：掌握较好，可预习下一章。\n- 80-89 分：重点订正错题，找同类题再练。\n- 80 分以下：回看对应知识点例题，重新梳理方法。',
      }],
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

        {
          title: '古诗默写重点',
          type: 'text',
          content: '默写时特别注意这些字：\n《山居秋暝》：暝、浣、歇\n《枫桥夜泊》：愁、眠、寺\n《长相思》：榆、畔、聒'
        },
        {
          title: '理解题',
          type: 'questions',
          items: [
            '1. 《山居秋暝》描绘了一幅怎样的画面？',
            '2. 《枫桥夜泊》中，诗人为什么会“愁眠”？',
            '3. 《长相思》表达了作者怎样的感情？'
          ]
        }
      ],
  },
  {
    taskId: 'w6d27-chinese',
    sections: [
      {
        title: '作文修改清单',
        type: 'checklist',
        items: [
          '题目是否合适',
          '开头是否吸引人',
          '内容是否写清楚',
          '有没有具体例子',
          '结尾是否自然',
          '有没有错别字和病句'
        ]
      },
      {
        title: '常见病句类型',
        type: 'list',
        items: [
          '成分残缺',
          '搭配不当',
          '重复啰嗦',
          '词序颠倒'
        ]
      },
      {
        title: '修改符号说明',
        type: 'text',
        content: '删除号：把多余的字词圈起来画小尾巴\n增添号：在需要加字的地方画小箭头\n调换号：把前后顺序不对的词画波浪线并标箭头\n改正号：把错别字圈起来，上面写正确的字'
      }
    ],
  },
  {
    taskId: 'w6d28-chinese',
    sections: [
      {
        title: '阅读答题口诀卡',
        type: 'text',
        content: '概括主要内容：谁 + 做什么 + 结果怎样\n找关键词：题目问什么，回文中找什么\n体会情感：看描写人物动作、语言、心理的句子\n说明方法：举例子、列数字、作比较、打比方'
      },
      {
        title: '实战练习短文《粉笔》',
        type: 'text',
        content: '《粉笔》\n\n粉笔是老师的好帮手。它大约七厘米长，身穿白色的外衣，摸起来有些粗糙。老师握着它，在黑板上写出工整的板书，画出漂亮的图形。一节课下来，粉笔慢慢变短，变成了白色的粉末。它牺牲了自己，却把知识留给了我们。'
      },
      {
        title: '实战练习题',
        type: 'questions',
        items: [
          '1. 短文主要写了什么？',
          '2. 用横线画出描写粉笔外形的句子。',
          '3. 短文表达了作者怎样的感情？'
        ]
      },

        {
          title: '阅读答题步骤卡',
          type: 'text',
          content: '第一步：读题目，圈出关键词。\n第二步：回原文，找到相关段落。\n第三步：用横线画出答案依据。\n第四步：组织语言，用完整句子回答。\n第五步：检查是否答非所问。'
        },
        {
          title: '答题完整句式',
          type: 'text',
          content: '主要内容：这篇短文主要写了____。\n找句子：我找到的句子是“____”。\n体会情感：从“____”中，我感受到作者____。'
        }
      ],
  },
  {
    taskId: 'w6d29-chinese',
    sections: [
      {
        title: '“我的暑假收获”写作提纲',
        type: 'text',
        content: '第一段：暑假里我做了什么。\n第二段：我学到了什么知识或本领。\n第三段：印象最深的一件事。\n第四段：对新学期的期待。'
      },
      {
        title: '好词积累',
        type: 'list',
        items: [
          '充实',
          '难忘',
          '收获满满',
          '坚持不懈',
          '迎难而上',
          '成长'
        ]
      },
      {
        title: '开头示例',
        type: 'text',
        content: '示例：转眼间，愉快的暑假就要结束了。回顾这两个月，我不仅读了很多书，还学会了不少新本领，每一天都过得充实而有意义。'
      },

        {
          title: '结尾示例',
          type: 'text',
          content: '示例 1：这个暑假，我收获的不仅是知识，还有坚持和努力的习惯。新学期，我要带着这些收获，继续前行。\n示例 2：暑假像一本厚厚的书，每一页都记录着我的成长。我期待着下一页更加精彩。'
        },
        {
          title: '暑假收获分类卡',
          type: 'list',
          items: [
            '学到了什么新知识',
            '读了哪些书',
            '学会了什么本领',
            '养成了什么好习惯',
            '印象最深刻的一件事'
          ]
        },

        {
          title: '暑假收获作文过渡句',
          type: 'list',
          items: [
            '最让我自豪的是____',
            '除了学习，我还____',
            '这个暑假，我最大的收获是____',
            '新学期，我要带着这些收获____'
          ]
        },
        {
          title: '暑假收获作文自评清单',
          type: 'checklist',
          items: [
            '写清了暑假做了什么',
            '写出了具体收获',
            '举了一两个例子',
            '表达了对新学期的期待',
            '语句通顺'
          ]
        }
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

        {
          title: '例题演示',
          type: 'text',
          content: '例：计算 4.8 × 9.9 + 4.8 × 0.1\n\n观察：两个乘法都有 4.8，可以用乘法分配律。\n4.8 × 9.9 + 4.8 × 0.1\n= 4.8 × (9.9 + 0.1)\n= 4.8 × 10\n= 48'
        },
        {
          title: '自评清单',
          type: 'checklist',
          items: [
            '小数点对齐了吗',
            '运算顺序对吗',
            '能简便的是否用了简便方法',
            '答案是否符合生活常识'
          ]
        },
      {
        title: '精选 5 题参考答案',
        type: 'text',
        content:
          '1. 0.25 × 0.4 = 0.1\n2. 1.44 ÷ 0.12 = 12\n3. 简便计算：0.125 × 3.2 × 25 = (0.125 × 8) × (0.4 × 25) = 1 × 10 = 10\n4. 一个三角形底 6 厘米，高 4 厘米，面积 = 6 × 4 ÷ 2 = 12（平方厘米）\n5. 比较：-3 < -1 < 0 < 0.5 < 2',
      },
      {
        title: '小数计算易错点提醒',
        type: 'list',
        items: [
          '小数除法：除数扩大几倍，被除数也要扩大几倍。',
          '小数乘法：积的小数位数等于因数小数位数之和。',
          '三角形面积：别忘了除以 2。',
          '负数比较：离 0 越远的负数越小。',
          '简算先观察：优先凑整、凑 1、凑 10。',
        ],
      }],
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
          '7. 用列举法：用 2、5、8 三张卡片能组成哪些不同的三位数？'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '0.9；9；56；20 cm²；25 cm²；16.1 元；258, 285, 528, 582, 825, 852（共 6 个）'
      },
      {
        title: '开学模拟小卷易错点提醒',
        type: 'list',
        items: [
          '看清题目要求：保留几位小数、用什么方法简算。',
          '单位换算：公顷、平方千米、平方米进率别混淆。',
          '图形题：先判断是什么图形，再选对应公式。',
          '应用题：多步问题分步写，每步标清含义。',
          '书写规范：等号对齐，答句完整。',
        ],
      },
      {
        title: '模拟卷自评清单',
        type: 'checklist',
        items: [
          '所有题目都已作答',
          '计算题用逆运算抽查了 2 题',
          '应用题写了单位和答句',
          '错题已用红笔订正',
          '把薄弱知识点记录到错题本',
        ],
      }],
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
          '6. 面积应用：一块平行四边形菜地底 12 m，高 5 m，面积是多少？'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '1；9；1.2；1.2；795.6；60 m²'
      },
      {
        title: '小数乘除法复习例题演示',
        type: 'text',
        content:
          '例 1：2.4 × 0.05\n按整数算：24 × 5 = 120\n因数共有 2 + 2 = 4 位小数\n结果是 0.1200，化简为 0.12\n\n例 2：0.756 ÷ 0.18\n除数和被除数同时 ×100：75.6 ÷ 18 = 4.2\n\n例 3：3.6 × 9.9 + 3.6 × 0.1\n= 3.6 × (9.9 + 0.1)\n= 3.6 × 10\n= 36',
      },
      {
        title: '乘除法复习易错点提醒',
        type: 'list',
        items: [
          '小数乘法：积末尾的 0 要去掉，但小数点要先点好。',
          '小数除法：商的小数点要和被除数移动后的小数点对齐。',
          '余数问题：若有余数，要注意是否按题目要求处理。',
          '估算检验：用近似数快速判断结果数量级。',
        ],
      }],
  },
  {
    taskId: 'w6d29-math',
    sections: [
      {
        title: '负数预习',
        type: 'text',
        content: '负数表示和正数相反意义的量。\n0 既不是正数也不是负数。\n在数轴上，负数在 0 的左边，正数在 0 的右边。'
      },
      {
        title: '预习练习',
        type: 'questions',
        items: [
          '1. 零下 8℃ 写作：____',
          '2. +20 表示收入 20 元，-15 表示 ____',
          '3. 比较：-2 ____ -7',
          '4. 写出 3 个生活中用到负数的例子。'
        ]
      },
      {
        title: '参考答案',
        type: 'text',
        content: '-8℃；支出 15 元；>；零下温度、地下楼层、欠款、亏损等'
      },
      {
        title: '负数预习例题演示',
        type: 'text',
        content:
          '例 1：海拔高度\n珠穆朗玛峰海拔 +8848 米，吐鲁番盆地海拔 -154 米。\n\n例 2：电梯楼层\n地上 3 层记作 +3，地下 2 层记作 -2。\n\n例 3：记账\n收入 50 元记作 +50，支出 30 元记作 -30。',
      },
      {
        title: '负数预习易错点提醒',
        type: 'list',
        items: [
          '正负号表示相反意义的量，要先规定哪个方向为正。',
          '数轴上：0 左边是负数，0 右边是正数。',
          '比较大小：正数 > 0 > 负数；负数越靠左越小。',
          '写数时不要漏掉负号。',
        ],
      }],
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

        {
          title: '复盘自评清单',
          type: 'checklist',
          items: [
            '计算错误减少了多少',
            '小数乘除法是否熟练',
            '面积公式是否记牢',
            '应用题是否写单位和答句',
            '错题本是否坚持在用'
          ]
        },
        {
          title: '开学前提醒卡',
          type: 'list',
          items: [
            '每天做 5–10 道口算保持手感',
            '错题定期重做',
            '面积题先判断图形类型',
            '应用题多读一遍题再动笔'
          ]
        }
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
          'Christmas 圣诞节',
          'buy 买',
          'present 礼物',
          'Christmas tree 圣诞树',
          'Father Christmas 圣诞老人',
          'put 放',
          'pretty 漂亮的',
          'stocking 长筒袜',
          'wait for 等待',
          'finally 最后',
          'turkey 火鸡',
          'pudding  pudding',
          'card 卡片',
          'message 信息',
          'Merry Christmas 圣诞快乐'
        ]
      },
      {
        title: '圣诞小对话',
        type: 'dialogue',
        content: 'A: Merry Christmas!\nB: Merry Christmas!\nA: Here\'s a present for you.\nB: Thank you. What a nice card!\nA: Let\'s put the presents under the Christmas tree.'
      },
      {
        title: '替换练习',
        type: 'questions',
        items: [
          '把 present 换成 card / toy。',
          '增加一句“What a pretty tree!”。',
          '和家人分角色表演对话。'
        ]
      }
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

        {
          title: '参考答案',
          type: 'text',
          content: '1. is\n2. between\n3. first\n4. reading\n5. likes'
        },
        {
          title: '解析提示',
          type: 'text',
          content: '1. a book 是单数，用 There is。\n2. 在两者之间用 between。\n3. 楼层用序数词 first。\n4. like 后接动词 -ing 形式。\n5. She 是三单，动词 like 加 -s。'
        }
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

        {
          title: '参考答案',
          type: 'text',
          content: '1. teaches, teacher\n2. lives\n3. usually\n4. under\n5. 自由发挥，注意三单。'
        },
        {
          title: '解析提示',
          type: 'text',
          content: '1. He 是三单，teach 加 -es；职业名词加 -er。\n2. My e-friend 是三单，live 加 -s。\n3. 频率副词 usually 放在实义动词前。\n4. 圣诞礼物通常放在圣诞树下，用 under。\n5. 造句时注意主语和动词一致。'
        }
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

        {
          title: '改错参考答案',
          type: 'text',
          content: '1. There are two books on the desk.\n2. He goes to school by bus.\n3. I am good at playing basketball.\n4. She usually watches TV in the evening.'
        },
        {
          title: '改错解析',
          type: 'text',
          content: '1. two books 是复数，用 There are。\n2. He 是三单，go 加 -es。\n3. be good at 后接 doing。\n4. She 是三单，watch 加 -es；频率副词 usually 放在实义动词前。'
        }
      ],
  },
  {
    taskId: 'w5d25-english',
    sections: [
      {
        title: '听力训练方法',
        type: 'text',
        content: '1. 第一遍盲听，抓大意。\n2. 第二遍对照文本听，标出生词。\n3. 第三遍再盲听，检查是否听懂。'
      },
      {
        title: '听读脚本范文',
        type: 'text',
        content: 'A Busy Weekend\n\nI usually have a busy weekend. On Saturday morning, I do my homework. In the afternoon, I play football with my friends. On Sunday, I visit my grandparents. We have lunch together. In the evening, I read books. I am tired but happy.'
      },
      {
        title: '听后问题',
        type: 'questions',
        items: [
          '1. What does the speaker do on Saturday morning?',
          '2. Who does the speaker visit on Sunday?',
          '3. How does the speaker feel?'
        ]
      }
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

        {
          title: '单词自测方法',
          type: 'text',
          content: '自测方法：\n1. 遮住中文，看英文说中文。\n2. 遮住英文，看中文说英文。\n3. 把记不住的词圈出来，重点读 5 遍。\n4. 用这些词各造一个句子。'
        },
        {
          title: '重点词造句卡',
          type: 'questions',
          items: [
            '用 there is / there are 描述你的房间。',
            '用 first / second / third 说一句话。',
            '用 I like + doing 说一个爱好。',
            '用 He/She is a ... 介绍一位家人。',
            '用 usually / often / sometimes 描述你的周末。'
          ]
        }
      ],
  },
  {
    taskId: 'w6d27-english',
    sections: [
      {
        title: '自我介绍模板',
        type: 'template',
        content: 'Hello, everyone. My name is _____. I\'m _____ years old. I\'m in Grade Five. I like _____. I\'m good at _____. I often _____ at weekends. This summer holiday, I _____. I hope we can be good friends.'
      },
      {
        title: '自我介绍范文',
        type: 'text',
        content: 'Hello, everyone. My name is Lucy. I\'m eleven years old. I\'m in Grade Five. I like reading and dancing. I\'m good at English. I often play the piano at weekends. This summer holiday, I read many books and learned to swim. I hope we can be good friends.'
      },
      {
        title: '替换练习',
        type: 'questions',
        items: [
          '把 Lucy 换成你的名字。',
          '替换年龄、爱好和周末活动。',
          '对着镜子练习 3 遍。'
        ]
      }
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

        {
          title: '可背诵小短文',
          type: 'text',
          content: 'My School\n\nWelcome to my school. It is big and clean. There are many classrooms in it. My classroom is on the second floor. There is a library on the first floor. I often read books there. There is a big playground behind the teaching building. I like playing football on the playground. I love my school.'
        },
        {
          title: '背诵自评清单',
          type: 'checklist',
          items: [
            '能读准每个单词',
            '能理解每句话的意思',
            '能不看文字背诵',
            '语气自然，有停顿'
          ]
        }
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
          'Is there a computer room? Yes, there is. / No, there isn\'t.'
        ]
      },
      {
        title: '对话替换练习',
        type: 'dialogue',
        content: 'A: Can you show me around your school?\nB: Sure. This is the computer room.\nA: Is it on the first floor?\nB: No, it\'s on the second floor.'
      },
      {
        title: '自己编对话',
        type: 'questions',
        items: [
          '把 computer room 换成 art room / music room。',
          '把 second floor 换成 first / third floor。',
          '和同学或家长表演。'
        ]
      }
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

        {
          title: '英语暑期复盘自评清单',
          type: 'checklist',
          items: [
            '四下单词能认读多少',
            '五上 Unit 1–4 单词能认读多少',
            'there be 句型是否熟练',
            '一般现在时三单是否掌握',
            '能否用英语简单自我介绍',
            '每天是否坚持了听读'
          ]
        },
        {
          title: '开学前 7 天计划',
          type: 'template',
          content: '第 1 天：复习 Unit 1 单词和课文\n第 2 天：复习 Unit 2 单词和课文\n第 3 天：复习 Unit 3 单词和课文\n第 4 天：复习 Unit 4 单词和课文\n第 5 天：听读 Unit 1–4 课文\n第 6 天：默写重点单词\n第 7 天：自我介绍演练'
        }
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

        {
          title: '序数词小短文',
          type: 'text',
          content: 'My Classroom Building\n\nMy classroom is on the second floor. The library is on the first floor. The computer room is on the third floor. The music room is on the fourth floor. I like my school very much.'
        },
        {
          title: '句型操练卡',
          type: 'questions',
          items: [
            'My classroom is on the _____ floor.（second）',
            'The art room is on the _____ floor.（third）',
            '画一张学校楼层图，用 on the ... floor 介绍每个教室。'
          ]
        }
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

        {
          title: '职业小短文',
          type: 'text',
          content: 'My Family\n\nMy father is a doctor. He works in a hospital. He helps sick people. My mother is a teacher. She teaches Chinese. She works in a school. My uncle is a driver. He drives a bus. I want to be a scientist in the future.'
        },
        {
          title: '句型操练卡',
          type: 'questions',
          items: [
            'My father is a _____. He _____ in a _____.',
            'My mother is a _____. She _____ every day.',
            '介绍你家人的职业，写 5 句话。'
          ]
        }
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

        {
          title: '频率副词小短文',
          type: 'text',
          content: 'My Weekends\n\nI always do my homework on Saturday morning. I usually play football with my friends in the afternoon. I often read books on Sunday. I sometimes go to the park with my family. I never watch TV for too long.'
        },
        {
          title: '句型操练卡',
          type: 'questions',
          items: [
            'I _____ get up at seven.（always）',
            'I _____ play computer games.（sometimes）',
            '用 always / usually / often / sometimes / never 描述你的一天。'
          ]
        }
      ],
  },
  {
    taskId: 'w3d14-english',
    sections: [
      {
        title: '五上 Unit 3–4 单词预习',
        type: 'list',
        items: [
          'body 身体',
          'leg 腿',
          'arm 手臂',
          'wing 翅膀',
          'foot 脚',
          'rabbit 兔子',
          'tail 尾巴',
          'eye 眼睛',
          'ear 耳朵',
          'hobby 爱好',
          'be good at 擅长',
          'read 阅读',
          'dance 跳舞',
          'sing 唱歌',
          'watch films 看电影'
        ]
      },
      {
        title: '小短文范文',
        type: 'text',
        content: 'My Animal Friend\n\nI have an animal friend. It is a rabbit. It has two long ears and a short tail. It has red eyes. It can run and jump. It likes carrots. It is lovely. I often play with it after school.'
      },
      {
        title: '替换练习',
        type: 'questions',
        items: [
          '把 rabbit 换成 dog / cat / bird。',
          '描述它的身体部位。',
          '说说你和它一起做什么。'
        ]
      }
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

        {
          title: '一般现在时小短文',
          type: 'text',
          content: 'Tom\'s Day\n\nTom is my good friend. He gets up at six thirty every day. He has breakfast at seven. Then he goes to school. He studies hard at school. He likes Maths and English. After school, he plays basketball with his classmates. He goes home at five. In the evening, he does his homework and reads books. He goes to bed at nine.'
        },
        {
          title: '核对点',
          type: 'text',
          content: '读短文时，把所有第三人称单数动词圈出来：gets, has, goes, studies, likes, plays, does, reads。\n注意：He/She/It 以及人名后，一般现在时动词要加 -s/-es。'
        }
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

        {
          title: 'there be 小短文范文',
          type: 'text',
          content: 'My Living Room\n\nLook! This is my living room. There is a big sofa near the window. There is a TV on the wall. There are some pictures beside the TV. There are two plants in front of the sofa. There is a small table between the sofa and the TV. I like my living room.'
        },
        {
          title: '句型操练卡',
          type: 'questions',
          items: [
            'There _____ a sofa in my living room.（is/are）',
            'There _____ two plants in the room.（is/are）',
            '画一张客厅图，用 there is / there are 写 6 句。'
          ]
        }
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

        {
          title: '爱好主题小短文',
          type: 'text',
          content: 'My Hobbies\n\nI have many hobbies. I like reading stories. I am good at drawing. I also like singing English songs. My brother likes playing football. He is good at running. My sister likes dancing. She dances very well. Hobbies make our life colourful.'
        },
        {
          title: '对话替换练习',
          type: 'dialogue',
          content: 'A: What do you like doing?\nB: I like reading stories.\nA: Are you good at it?\nB: Yes, I am.\nA: What about your brother?\nB: He likes playing football.'
        }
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

        {
          title: '网友介绍小短文',
          type: 'text',
          content: 'My E-friend\n\nI have an e-friend. Her name is Lucy. She lives in Canada. She is twelve years old. She likes swimming and reading. She studies English and French at school. She often tells me about her life in Canada. We write emails every week.'
        },
        {
          title: '介绍网友模板',
          type: 'template',
          content: 'I have an e-friend. His/Her name is _____. He/She lives in _____. He/She is _____ years old. He/She likes _____. He/She studies _____ at school. We often _____.'
        }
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

        {
          title: '周末活动小短文',
          type: 'text',
          content: 'At Weekends\n\nI usually have a busy but happy weekend. On Saturday morning, I do my homework. In the afternoon, I play basketball with my friends. On Sunday, I often visit my grandparents. Sometimes I go to the cinema with my family. I always have dinner with my family on Sunday evening.'
        },
        {
          title: '对话替换练习',
          type: 'dialogue',
          content: 'A: What do you usually do at weekends?\nB: I usually do my homework and play football.\nA: Do you often visit your grandparents?\nB: Yes, I do. / No, I don\'t.\nA: That sounds great.'
        }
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

        {
          title: '生病与电话对话范文',
          type: 'dialogue',
          content: 'A: Hello, may I speak to Tom?\nB: Speaking.\nA: This is Lucy. You didn\'t come to school today. What\'s the matter?\nB: I have a cold and a headache.\nA: I\'m sorry to hear that. Take care.\nB: Thank you. I will.'
        },
        {
          title: '句型操练卡',
          type: 'questions',
          items: [
            '用 have a fever / take care 编一个电话对话。',
            '用 cough / headache 替换练习。',
            '和同学或家长分角色表演。'
          ]
        }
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
