export const LINKS = {
  album: 'https://m.alltuu.com/album/9fd2d35baaebb64affd5345c80ef92b9/?from=qrCode&menu=live',
  guide: 'https://bytedance.larkoffice.com/docx/WdNLdl5S1oFCqkxG0BzcKbyMntd',
  bluebook: 'https://doubaowork.homes/',
  bluebookRepo: 'https://github.com/AlephAITech/DoubaoWorkGuide',
  recapSite: 'https://siuserxiaowei.github.io/doubao-mcd-1228/',
  repo: 'https://github.com/siuserxiaowei/doubao-mcd-1228',
  issues: 'https://github.com/siuserxiaowei/doubao-mcd-1228/issues',
  submitForm: 'https://www.doubao.com/share/base/form/shrcna3thX9hTn82VDahmejjq7c',
  map: 'https://uri.amap.com/search?keyword=%E9%BA%A6%E5%BD%93%E5%8A%B3%E6%96%B0%E6%A2%85%E5%B9%BF%E5%9C%BA%E5%BA%97',
} as const;

export const ALBUMS = [
  { id: 'live', label: '现场云相册', url: LINKS.album },
] as const;

export type PhotoItem = {
  src: string;
  tag: string;
  category: '现场' | '开放麦' | '颁奖' | 'Demo';
  title: string;
  caption: string;
};

export const PHOTOS: PhotoItem[] = [
  {
    "src": "all-clear-group.webp",
    "tag": "全员通关",
    "category": "现场",
    "title": "ALL CLEAR！全员通关纪念",
    "caption": "1228 豆包工作 × 麦当劳年终 AI 绝活大会收官插画。"
  },
  {
    "src": "live_venue_mcd.webp",
    "tag": "联名会场",
    "category": "现场",
    "title": "新梅广场联名会场",
    "caption": "巨型金拱门与红色长桌，活动当晚的主场。"
  },
  {
    "src": "live_food_bar.webp",
    "tag": "无限偷啃",
    "category": "现场",
    "title": "无限偷啃补给台",
    "caption": "汉堡、冰美式与联名立牌组成的能量补给站。"
  },
  {
    "src": "live_roundtable_5.webp",
    "tag": "圆桌同框",
    "category": "现场",
    "title": "圆桌五联创同框",
    "caption": "5 位蓝皮书联创同台复盘 2026 AI 实战。"
  },
  {
    "src": "live_jiamu_liucong.webp",
    "tag": "桌面共创",
    "category": "现场",
    "title": "桌面共创时刻",
    "caption": "纸杯与桌贴旁，一边聊一边改工作流。"
  },
  {
    "src": "live_voting_peak.webp",
    "tag": "鸡腿投票",
    "category": "现场",
    "title": "鸡腿牌举起来",
    "caption": "人手 3 票，现场公开计票的高潮瞬间。"
  },
  {
    "src": "live_hackathon_pano.webp",
    "tag": "黑客松全景",
    "category": "现场",
    "title": "100 分钟开造现场",
    "caption": "挂满吊旗的门店座无虚席，全员围着电脑开造。"
  },
  {
    "src": "live_openmic_t46.webp",
    "tag": "开放麦 01",
    "category": "开放麦",
    "title": "Table for Six · 詹子扬",
    "caption": "好的 AI 产品，不必让人知道它是 AI。"
  },
  {
    "src": "live_openmic_fanhan.webp",
    "tag": "开放麦 02",
    "category": "开放麦",
    "title": "泛函 · 追上 AI 的发展",
    "caption": "用业务工程与增长工程让 AI 主动干活。"
  },
  {
    "src": "live_openmic_caibucai.webp",
    "tag": "开放麦 03",
    "category": "开放麦",
    "title": "蔡不菜 · 自由与秩序",
    "caption": "把个人表达做成产品的长期主义。"
  },
  {
    "src": "live_openmic_esther.webp",
    "tag": "开放麦 03",
    "category": "开放麦",
    "title": "Esther不二现场分享",
    "caption": "创造环境、回归生活、找到搭档。"
  },
  {
    "src": "live_openmic_laohu.webp",
    "tag": "开放麦 04",
    "category": "开放麦",
    "title": "老胡 · 普通人的逆袭",
    "caption": "零代码起步，把真实痛点做成工具。"
  },
  {
    "src": "live_award_1st_g10.webp",
    "tag": "一等奖",
    "category": "颁奖",
    "title": "最多鸡腿奖 · 第 10 组",
    "caption": "14 票全场最高，摘得一等奖「最多鸡腿奖」。"
  },
  {
    "src": "live_award_2nd.webp",
    "tag": "二等奖",
    "category": "颁奖",
    "title": "食至名归奖 · 获奖组合影",
    "caption": "12 票并列二等奖，收获安克录音豆。"
  },
  {
    "src": "live_award_3rd_g8.webp",
    "tag": "三等奖",
    "category": "颁奖",
    "title": "薯你敢想奖 · 第 8 组",
    "caption": "一起发财组合以 9 票拿下三等奖。"
  },
  {
    "src": "live_award_3rd_g6.webp",
    "tag": "三等奖",
    "category": "颁奖",
    "title": "薯你敢想奖 · 第 6 组",
    "caption": "《豆包羊跳一跳》团队领奖合影。"
  },
  {
    "src": "live_award_3rd_g2.webp",
    "tag": "三等奖",
    "category": "颁奖",
    "title": "薯你敢想奖 · 第 2 组",
    "caption": "《咩有加班》团队领奖合影。"
  },
  {
    "src": "demo_g10_winner.webp",
    "tag": "实机 Demo",
    "category": "Demo",
    "title": "《一织到底》Demo",
    "caption": "3D 羊毛毡剪羊毛与 15 款围巾图鉴。"
  },
  {
    "src": "demo_group8_facai.webp",
    "tag": "实机 Demo",
    "category": "Demo",
    "title": "《谁是卧底·找羊版》",
    "caption": "聚会找卧底与单人找狼模式。"
  },
  {
    "src": "demo_mieyoujiaban.webp",
    "tag": "实机 Demo",
    "category": "Demo",
    "title": "《咩有加班》",
    "caption": "3D 办公室跑酷整活与生成音效。"
  },
  {
    "src": "demo_doubaoyang_jump.webp",
    "tag": "实机 Demo",
    "category": "Demo",
    "title": "《豆包羊跳一跳》",
    "caption": "三车道羊主题无限跑酷小游戏。"
  },
  {
    "src": "demo_yangyang_jianzhi.webp",
    "tag": "实机 Demo",
    "category": "Demo",
    "title": "AI 剪纸 Demo",
    "caption": "手势追踪与六大非遗剪纸生成。"
  }
];

export const TIMELINE = [
  {
    "time": "13:00–14:00",
    "short": "13:00",
    "tag": "热身签到",
    "title": "先领鸡腿，再认识彼此",
    "desc": "签到领走联名伴手礼，金拱门下的长桌已经热起来了。",
    "photo": "live_venue_mcd.webp",
    "caption": "新梅广场 2F 联名长桌与金拱门会场。"
  },
  {
    "time": "14:00–14:50",
    "short": "14:00",
    "tag": "破冰分组",
    "title": "抽一张牌，把陌生人变成队友",
    "desc": "用数字、宝剑、圣杯、国王与皇后的抽卡机制配对分组。40+ 位创作者在麦当劳的长桌边迅速熟起来。",
    "photo": "live_food_bar.webp",
    "caption": "堆满安格斯厚牛堡与冰美式的补给台，「无限偷啃」正式开场。"
  },
  {
    "time": "14:50–15:30",
    "short": "14:50",
    "tag": "核心圆桌",
    "title": "5 位蓝皮书联创，聊透「交付」",
    "desc": "摸鱼小李、甲木、刘聪NLP、袋鼠帝、苍何同台，复盘 2026 年 158 款主流模型之后，人与 AI 如何真正一起工作。",
    "photo": "live_roundtable_5.webp",
    "caption": "圆桌 5 位联创同框：从「能聊」聊到「交付」，从 Prompt 聊到上下文资产。"
  },
  {
    "time": "15:30–16:30",
    "short": "15:30",
    "tag": "鸡腿麦克风",
    "title": "不太成熟、但值得一试的想法",
    "desc": "4 组开放麦、5 位分享者轮番上台：线下社交、招聘自动化、自由秩序与普通人的 AI 逆袭。",
    "photo": "live_openmic_laohu.webp",
    "caption": "老胡分享「最会用 AI 的普通人」，开场还收获了毕导的特别趣味票。"
  },
  {
    "time": "16:40–18:20",
    "short": "16:40",
    "tag": "100 分钟开造",
    "title": "把电脑打开，把「羊」做出来",
    "desc": "当场开题，全员用豆包工作进入 100 分钟 Vibe Build。官方提供会员与移动电源支持，现场有产品和创作支持随叫随到。",
    "photo": "live_jiamu_liucong.webp",
    "caption": "甲木与刘聪NLP并肩看屏幕改方案：灵感不是聊完的，是做出来的。"
  },
  {
    "time": "18:30–19:40",
    "short": "18:30",
    "tag": "加鸡腿时间",
    "title": "每人 3 票，鸡腿牌替作品说话",
    "desc": "高频路演加现场公开计票，鸡腿牌举过头顶的那一刻，3 分钟的紧张与好笑都有了回音。",
    "photo": "live_voting_peak.webp",
    "caption": "「加鸡腿时间」投票高潮：人手 3 票，现场高举鸡腿手牌。"
  },
  {
    "time": "19:40–20:00",
    "short": "19:40",
    "tag": "收官合影",
    "title": "ALL CLEAR！2026 最后一个周一通关",
    "desc": "奖牌、奖品和全场合影收尾，把这一晚的灵感一起带走。",
    "photo": "all-clear-group.webp",
    "caption": "1228 豆包工作 × 麦当劳全员通关纪念插画。"
  }
];

export const GUESTS = [
  {
    "name": "摸鱼小李",
    "handle": "Joy · 《豆包工作蓝皮书》联创",
    "avatar": "avatar-moyu-xiaoli.webp",
    "headline": "飞书是线上公司，豆包工作是大总管",
    "quote": "飞书就像一家线上的公司，豆包工作相当于这家公司的大总管。",
    "summary": "2026 全年发布 158 款主流 AI 模型（国外 76、国内 82），最大质变是「从能聊到交付」。企业提效卡在跨岗位上下文共通——把文档、日程和会议沉淀进飞书，豆包工作才能成为可持续升级的数字劳动力。"
  },
  {
    "name": "甲木",
    "handle": "甲木未来派 · LangGPT 联创",
    "avatar": "avatar-jiamu.webp",
    "headline": "个人看 8/10 惊喜率，企业看 100/100 稳定性",
    "quote": "飞书加豆包工作，归为一个词就是 AI 时代的数据资产沉淀。",
    "summary": "个人与企业之间隔着一道输出稳定性鸿沟：100 次里不能漏掉那 1 次 badcase，能用 if-else 解决的不强上模型。核心始终要看 Token 消耗能否转化为业务增长。"
  },
  {
    "name": "刘聪NLP",
    "handle": "算法架构师 · 大模型作者",
    "avatar": "avatar-liucong-nlp.webp",
    "headline": "企业采购 AI，买的不是模型是组织能力",
    "quote": "以前跟 AI 聊完不沉淀；现在的核心动作就一个字——‘养’。",
    "summary": "普通人用 AI 的动词正从「对话」变成「养 AI」：把每次交互沉淀为 Skill、习惯和长期上下文。模型不断吞并旧工具，真正留下来的，是嵌进组织协同的业务能力。"
  },
  {
    "name": "袋鼠帝",
    "handle": "袋鼠帝AI客栈 · 独立开发者",
    "avatar": "avatar-kangarooking.webp",
    "headline": "AI 入职第一步：先把上下文落进飞书",
    "quote": "让 AI 更好工作的第一步，永远是承接上下文。",
    "summary": "给团队做 AI 落地的第一步不是堆复杂 Agent，而是先承接上下文——把核心业务文稿、流程和生产数据放进飞书，再让豆包工作自动承接后续动作。"
  },
  {
    "name": "苍何",
    "handle": "WeSight 创始人 · 蓝皮书联创",
    "avatar": "avatar-canghe.webp",
    "headline": "以前电脑给人用，现在给 AI 买电脑",
    "quote": "以前电脑是给人用的，现在我们会给 AI 买电脑。",
    "summary": "家里的 Mac mini / Mac Studio 24 小时待命，手机发指令就能远程剪视频、跑调研。飞书兼任数据层与协同层：联动剪映出片、直存飞书、读评论改稿，零第三方中转。"
  }
];

export const OPEN_MICS = [
  {
    "no": "01",
    "photo": "live_openmic_t46.webp",
    "metric": "10 万+ 月活 · 5000 万+ 曝光",
    "title": "有时好的 AI 产品不必让人知道它是 AI",
    "speaker": "詹子扬（肖老师）· Table for Six",
    "desc": "2 个非技术人员花 1 周做出初版，用十几人团队跑出百人执行规模：AI 在 24 小时内完成数千人匹配、定制话题卡与调度，唯独把「面对面交朋友」留给人类。"
  },
  {
    "no": "02",
    "photo": "live_openmic_fanhan.webp",
    "metric": "招聘 90% 自动化 · 日回私信 300–500 条",
    "title": "如何毫不费力地追上 AI 的发展",
    "speaker": "泛函 · AI 猎头 & 播客《大好机会》",
    "desc": "跳出信息、产品、能力三层焦虑，聚焦业务工程与增长工程：用定时任务、内置浏览器和飞书触发器让 AI 主动干活。按完整业务线配数字员工，别堆「三省六部制」。"
  },
  {
    "no": "03",
    "photo": "live_openmic_esther.webp",
    "metric": "小红书 3 万 → 10 万粉 · 自由秩序 3 抓手",
    "title": "AI 如何让我们成为（更）理想中的大人",
    "speaker": "Esther不二 & 蔡不菜 · 双人同台",
    "desc": "两名前同事先后裸辞全职做 AI 内容：把文科生视角与脆弱感做成个人产品，用「创造环境、回归真实生活、找固定搭档」为自由建立秩序。"
  },
  {
    "no": "04",
    "photo": "live_openmic_laohu.webp",
    "metric": "69 元入坑 · 渔具厂 13 模块 · 57 件反诈作品",
    "title": "最会用 AI 的普通人",
    "speaker": "胡宏基（野生极客老胡）",
    "desc": "零代码基础的前货拉拉司机，靠战损版 MacBook 和豆包工作做出司机健康工具、拿下学术 DOI、帮企业落地 13 个模块，还带 100+ 零基础大一新生做出 57 件反诈 AIGC 作品。"
  }
];

export const INSIGHTS = [
  {
    "title": "「养上下文 + 端到端业务线」取代「堆 Prompt + 三省六部制」",
    "desc": "把业务文档和多维表格沉淀进飞书作为统一数据底座，按招人逻辑给单个数字员工分完整业务线——超过 5 个 Agent，反而制造 5 倍判断疲劳。"
  },
  {
    "title": "让 AI 主动干活的最小三件套",
    "desc": "豆包工作定时任务 / 内置浏览器 + 飞书事件订阅 / 多维表格 Webhook + 飞书画板 SOP 与客户级 Memory 档案：先人跑通，再交给 AI 接管。"
  },
  {
    "title": "好的 AI 产品不必让人看见 AI，赢家赢在情绪与闭环",
    "desc": "Table for Six 与黑客松高票作品都证明：场景共鸣与 3 分钟可玩闭环，比纯工具堆砌更容易让人记住。"
  },
  {
    "title": "技术平权之后，护城河是真实问题与个人表达",
    "desc": "老胡与蔡不菜的路径说明：AI 越会表达，人越要守住真实痛点、表达欲，以及「决定不做什么」的战略定力。"
  },
  {
    "title": "100 分钟黑客松公式：可交互 Demo + 社交裂变钩子",
    "desc": "半小时先出可点首版，扫码即玩、情绪彩蛋与转发钩子，在 3 分钟路演里永远比宏大但未落地的 PPT 更有说服力。"
  }
];

export type ProjectItem = {
  id: string;
  group: string;
  tier: 'first' | 'second' | 'third' | 'onsite';
  tierLabel: string;
  votes: string;
  title: string;
  members: string;
  description: string;
  shortDesc: string;
  image: string | null;
  demoUrl: string | null;
  repoUrl: string | null;
};

export const PROJECTS: ProjectItem[] = [
  {
    "id": "p1",
    "group": "G10 · 第 10 组 · 十全十美组",
    "tier": "first",
    "tierLabel": "最多鸡腿奖 · 一等奖",
    "votes": "14 票",
    "title": "《一织到底》（咩有烦恼 · 桃卷的毛线铺）",
    "members": "塔塔·TATALAB · chelleli · Bamboo · siuser小伟",
    "description": "Slogan「十全十美，一针到位」：3D 羊毛毡解压剪羊毛、挑颜色花样织围巾（剃满 100% 小羊戴同款）+ 15 款围巾册与针织衫拼单裂变；获毕导 1 票与全场最高 14 票，奖品为安克耳机 + 豆包工作年费会员 + 奖牌。",
    "image": "demo_g10_winner.webp",
    "demoUrl": "https://beatatata.github.io/mie-daisy/",
    "repoUrl": "https://github.com/Beatatata/mie-daisy",
    "shortDesc": "3D 羊毛毡剪羊毛、织同款围巾与 15 款图鉴收集，叠加拼单裂变玩法。"
  },
  {
    "id": "p2",
    "group": "G-KING · 国王与王后组（花色组）",
    "tier": "second",
    "tierLabel": "食至名归奖",
    "votes": "12 票",
    "title": "《豆姐星球 · 豆显神通冬日奇遇》",
    "members": "苍何 · 梁金鑫（梁狗蛋） · Sherry小水 · 阿囤囤",
    "description": "3D 互动麦当劳小镇 + 摩天轮，融入 Seed 2.6 案例、韭菜羊哲学与搭建者彩蛋；终极彩蛋用麦当劳杯盖黑胶唱片机展开致敬信：「所有轻巧的绽放，都曾历经千百次笨拙的尝试」。每人获安克录音豆。",
    "image": null,
    "demoUrl": null,
    "repoUrl": null,
    "shortDesc": "3D 互动麦当劳小镇与摩天轮，藏了一封杯盖黑胶唱片机里的致敬信。"
  },
  {
    "id": "p3",
    "group": "G05 · 第 05 组",
    "tier": "second",
    "tierLabel": "食至名归奖",
    "votes": "12 票",
    "title": "《偷啃羊毛》（谐音无限 Token）",
    "members": "Ai学习的老章 · Allen（木马人） · 小雨 · 小雷雷雷雷子 等",
    "description": "呼应活动名「无限偷啃」，100 分钟双线做出 Q 版麦当劳风 + 炫技风两款网页游戏与豆包短剧工作台，内置防假优惠真薅羊毛提示与豆包 Audio 音效。每人获安克录音豆。",
    "image": null,
    "demoUrl": null,
    "repoUrl": null,
    "shortDesc": "呼应「无限偷啃」，双线做出两款网页游戏与豆包短剧工作台。"
  },
  {
    "id": "p4",
    "group": "G08 · 第 08 组 · 一起发财组合",
    "tier": "third",
    "tierLabel": "薯你敢想奖",
    "votes": "9 票",
    "title": "《谁是卧底·找羊版》+ 连连看 + 代码《三阳开泰》",
    "members": "刘聪NLP · 雪佬AI边界 · BubbleBrain · H💭",
    "description": "聚会找卧底（4–12 人防偷看传手机）+ 单人眼力羊群找狼 + 羊羊连连看 + 纯代码生成的《三阳开泰》祝福视频，每人获 WACOOL 全键盘。",
    "image": "demo_group8_facai.webp",
    "demoUrl": "https://qxs9ymhwwgc.doubao.link/app/app_17mvhh39m8j",
    "repoUrl": null,
    "shortDesc": "聚会找卧底 + 羊群找狼连连看 + 纯代码《三阳开泰》祝福视频。"
  },
  {
    "id": "p5",
    "group": "G02 · 第 02 组",
    "tier": "third",
    "tierLabel": "薯你敢想奖",
    "votes": "7 票",
    "title": "《咩有加班（Farewell 加班）》",
    "members": "水的离子积 · so 等",
    "description": "Three.js + Rapier 3D 办公室整活游戏（含毕导 1 票，并列第 5 名）：化身六种羊创飞喊「再改最后一版」的领导，闯总经理室、财务室抢年终奖与年会厅掀桌；全音效由豆包 Seed Audio 1.5 生成。",
    "image": "demo_mieyoujiaban.webp",
    "demoUrl": "https://www.kw-aigc.cn/projects/mie-you-jiaban/",
    "repoUrl": null,
    "shortDesc": "Three.js 3D 办公室整活：化身六种羊创飞领导、抢年终奖。"
  },
  {
    "id": "p6",
    "group": "G06 · 第 06 组",
    "tier": "third",
    "tierLabel": "薯你敢想奖",
    "votes": "7 票",
    "title": "《豆包羊跳一跳》",
    "members": "Allen丁翔 · 李守一 Demon · Mia🌟 等",
    "description": "并列第 5 名：融入麦当劳薯条/可乐/鸡块的羊主题三车道无限跑酷小游戏，支持左右变道、上滑跳跃与集鸡块变身，进隧道弹幕刷屏，演示冲到 16,000+ 分。",
    "image": "demo_doubaoyang_jump.webp",
    "demoUrl": "https://fwshpoahfo.doubao.link/app/app_17mvmw5q1cq",
    "repoUrl": null,
    "shortDesc": "薯条可乐鸡块的羊主题三车道跑酷，集鸡块变身。"
  },
  {
    "id": "p7",
    "group": "G01 · 第 01 组",
    "tier": "onsite",
    "tierLabel": "硬件互动",
    "votes": "5 票",
    "title": "《凭空画，AI 一剪一剪剪出羊》",
    "members": "胡宏基（老胡） · Esther不二 · 李祥瑞 等",
    "description": "全场唯一调用物理摄像头追踪手势的组别：抬手凌空画羊、手落即剪，程序化生成陕北/蔚县/扬州等六大非遗剪纸流派与豆包工作语音祝福。",
    "image": "demo_yangyang_jianzhi.webp",
    "demoUrl": null,
    "repoUrl": null,
    "shortDesc": "抬手凌空画羊、手落即剪，生成六大非遗流派剪纸。"
  },
  {
    "id": "p8",
    "group": "G03 · 第 03 组 · 教育学三班",
    "tier": "onsite",
    "tierLabel": "爆款互动",
    "votes": "5 票",
    "title": "《羊村高考》",
    "members": "图图Elle 等",
    "description": "中华羊文化互动闯关（「偏旁组羊」+「羊词雷达」），现场拉 Esther不二（90 分）与特邀嘉宾毕导（秒答「替罪羊」100% 满分）上台实测，节目效果炸裂全场。",
    "image": null,
    "demoUrl": null,
    "repoUrl": null,
    "shortDesc": "偏旁组羊 + 羊词雷达互动闯关，毕导现场秒答拿满分。"
  },
  {
    "id": "p9",
    "group": "G07 · 第 07 组",
    "tier": "onsite",
    "tierLabel": "AI 动画",
    "votes": "3 票",
    "title": "羊年燃向短片《懒天》（咩咩破界）",
    "members": "泛函 · 野生杀妹 · 金三 等",
    "description": "用豆包工作 Seedance 生成热血二创动画：懒羊羊变身「懒天」击败「生活、加班、裁员」三大恶魔反派，自然植入豆包工作长程任务与云电脑能力。",
    "image": null,
    "demoUrl": null,
    "repoUrl": null,
    "shortDesc": "Seedance 热血短片：懒羊羊变身「懒天」击败加班恶魔。"
  },
  {
    "id": "p10",
    "group": "G09 · 第 09 组",
    "tier": "onsite",
    "tierLabel": "工具双应用",
    "votes": "未计票",
    "title": "《懒羊羊》飞书应用 + 《涮羊肉》创业避坑",
    "members": "9 号牌小队",
    "description": "在职/创业双模式工具：《懒羊羊》用飞书机器人薅公司年假与学习金并生成甩锅话术；《涮羊肉》基于 3 万字创业复盘，20 分钟语音出避坑报告。",
    "image": null,
    "demoUrl": null,
    "repoUrl": null,
    "shortDesc": "飞书机器人年假助手 + 3 万字创业复盘避坑报告。"
  },
  {
    "id": "p11",
    "group": "G04 · 第 04 组",
    "tier": "onsite",
    "tierLabel": "待补充展示",
    "votes": "跳过展示",
    "title": "4 号牌小队（现场跳过展示）",
    "members": "4 号牌小队",
    "description": "现场投票环节因调试未完成跳过路演展示，欢迎小队成员后续在 GitHub Issue 补充完整作品与体验链接。",
    "image": null,
    "demoUrl": null,
    "repoUrl": null,
    "shortDesc": "现场因调试跳过路演展示，作品链接欢迎小队成员补充。"
  }
];

export const SKILLS = [
  {
    "id": "S01",
    "name": "DoubaoWorkGuide · 豆包工作蓝皮书",
    "author": "摸鱼小李 × 甲木 × 刘聪NLP × 袋鼠帝 × 苍何",
    "category": "官方实践指南",
    "summary": "圆桌 5 位联创共同编写的豆包工作系统化实战蓝皮书与案例集，覆盖个人提效与团队工作流。",
    "url": "https://doubaowork.homes/",
    "repo": "https://github.com/AlephAITech/DoubaoWorkGuide",
    "group": "官方与实践指南"
  },
  {
    "id": "S02",
    "name": "gzh-design-skill",
    "author": "甲木 × 摸鱼小李",
    "category": "内容排版 Skill",
    "summary": "微信公众号自动化高审美排版 Agent Skill（含经典「摸鱼绿」等主题），一键把 Markdown 变成可直接发布的精排长文。",
    "url": "https://github.com/isjiamu/gzh-design-skill",
    "repo": "https://github.com/isjiamu/gzh-design-skill",
    "group": "内容与视觉"
  },
  {
    "id": "S03",
    "name": "cangjie-skill（仓颉）",
    "author": "袋鼠帝",
    "category": "知识蒸馏 Skill",
    "summary": "把专家经验、长文与业务 SOP 蒸馏为可复用 Agent Skills 的开源工具链，配套专属官网文档。",
    "url": "https://cangjie-skill.com/",
    "repo": "https://github.com/kangarooking",
    "group": "知识与上下文"
  },
  {
    "id": "S04",
    "name": "z-skills（28+ 本地 Agent 技能库）",
    "author": "Ai学习的老章",
    "category": "综合技能库",
    "summary": "覆盖研究、写作、互动式 HTML/PPT（代表作《纸的背面》）与知识整理的 28+ 个开箱即用本地技能包。",
    "url": "https://github.com/tjxj/z-skills",
    "repo": "https://github.com/tjxj/z-skills",
    "group": "知识与上下文"
  },
  {
    "id": "S05",
    "name": "esther-design-system",
    "author": "Esther不二",
    "category": "设计系统 Skill",
    "summary": "个人品牌设计规范 + AI Skill 一体化仓库，一套 token 一键生成网页、Landing Page、小红书图文卡与公众号排版。",
    "url": "https://github.com/esthersjw/esther-design-system",
    "repo": "https://github.com/esthersjw/esther-design-system",
    "group": "内容与视觉"
  },
  {
    "id": "S06",
    "name": "hotspots-skill",
    "author": "Allen（木马人）",
    "category": "热点监控 Skill",
    "summary": "多平台热榜与 X（Twitter）热帖聚合 Agent Skill，助力 AI 自媒体选题雷达与每日热点速览。",
    "url": "https://github.com/allenGKC/hotspots-skill",
    "repo": "https://github.com/allenGKC/hotspots-skill",
    "group": "视频与效率工具"
  },
  {
    "id": "S07",
    "name": "xiangruiai-toolkit",
    "author": "李祥瑞（祥瑞的上下文）",
    "category": "上下文工程工具箱",
    "summary": "围绕 Agent 上下文管理、主体连续性与企业落地 SOP 沉淀的实用脚本与工作流工具箱。",
    "url": "https://github.com/xiangruiai/xiangruiai-toolkit",
    "repo": "https://github.com/xiangruiai/xiangruiai-toolkit",
    "group": "知识与上下文"
  },
  {
    "id": "S08",
    "name": "media-publish-check",
    "author": "Sherry小水",
    "category": "发布合规 Skill",
    "summary": "自媒体多平台发布前的自动化审校与质检 Skill，减少错别字、敏感词与排版翻车。",
    "url": "https://xshuiai.github.io/media-publish-check/",
    "repo": "https://github.com/XshuiAi/media-publish-check",
    "group": "视频与效率工具"
  },
  {
    "id": "S09",
    "name": "atutun-xhs-cover-v2",
    "author": "阿囤囤（庞滚滚）",
    "category": "爆款封面 Skill",
    "summary": "小红书高点击率图文封面生成 Skill，面向非程序员/文科生友好的视觉包装工作流。",
    "url": "https://github.com/panggungunvibe/atutun-xhs-cover-v2",
    "repo": "https://github.com/panggungunvibe/atutun-xhs-cover-v2",
    "group": "内容与视觉"
  },
  {
    "id": "S10",
    "name": "linyuebanzi-skills",
    "author": "林月半子",
    "category": "配图与工作流 Skill",
    "summary": "「林月半子的 AI 笔记」开源 Claude Code 配图与跨平台排版技能集合（写一篇公众号同步出小红书）。",
    "url": "https://github.com/lqshow/linyuebanzi-skills",
    "repo": "https://github.com/lqshow/linyuebanzi-skills",
    "group": "内容与视觉"
  },
  {
    "id": "S11",
    "name": "hyperframes-motion-library",
    "author": "栗噔噔",
    "category": "视频动效流水线",
    "summary": "面向 AI 自动化视频生产的动效组件库，加速口播与科技短视频的工程化批量出片。",
    "url": "https://github.com/nutllwhy/hyperframes-motion-library",
    "repo": "https://github.com/nutllwhy/hyperframes-motion-library",
    "group": "视频与效率工具"
  },
  {
    "id": "S12",
    "name": "WeSight & canghe-skills",
    "author": "苍何",
    "category": "开源应用与技能",
    "summary": "涵盖 WeSight、awesome-gpt-image-2 与 canghe-skills 的全栈 AI 开发者开源生态。",
    "url": "https://github.com/freestylefly",
    "repo": "https://github.com/freestylefly",
    "group": "知识与上下文"
  },
  {
    "id": "S13",
    "name": "BB-Video（346★ 纯代码视频 Agent Skill）",
    "author": "BubbleBrain",
    "category": "视频生成 Skill",
    "summary": "内置 47+ 视觉风格的纯代码视频生成 Agent Skill，也是第 8 组现场纯代码《三阳开泰》祝福视频的技术底座灵感来源。",
    "url": "https://github.com/BubbleBrainBB/BB-Video",
    "repo": "https://github.com/BubbleBrainBB/BB-Video",
    "group": "视频与效率工具"
  }
];

export type CreatorGuest = {
  id: string;
  name: string;
  avatar: string;
  role: string;
  oneLiner: string;
  tags: string[];
  category: 'roundtable' | 'skill' | 'community';
  links: Array<{ platform: string; label: string; url: string }>;
};

export const CREATORS: CreatorGuest[] = [
  {
    "id": "moyu-xiaoli",
    "name": "摸鱼小李",
    "avatar": "avatar-moyu-xiaoli.webp",
    "role": "圆桌嘉宾 · 观猹/猹与猹 MCN 核心负责人",
    "oneLiner": "圆桌嘉宾「小李」，《豆包工作蓝皮书》联创、观猹 / 猹与猹 MCN 核心负责人；与甲木联名开源公众号排版技能 gzh-design-skill（4.7K，摸鱼绿主题）。",
    "tags": [
      "豆包工作蓝皮书",
      "AgentWork",
      "观猹"
    ],
    "category": "roundtable",
    "links": [
      {
        "platform": "X",
        "label": "X @li_mo60607",
        "url": "https://x.com/li_mo60607"
      },
      {
        "platform": "观猹",
        "label": "观猹 @moyu",
        "url": "https://watcha.cn/@moyu"
      },
      {
        "platform": "小红书",
        "label": "小红书",
        "url": "https://www.xiaohongshu.com/user/profile/6350c34d0000000018028b8c"
      }
    ]
  },
  {
    "id": "jiamu",
    "name": "甲木",
    "avatar": "avatar-jiamu.webp",
    "role": "圆桌嘉宾 · LangGPT 联创",
    "oneLiner": "「甲木未来派」主理人、LangGPT 联合创始人、WaytoAGI 核心共创者；《智能体设计指南》合著者，《豆包工作蓝皮书》与 gzh-design-skill 联合发起人。",
    "tags": [
      "Prompt工程",
      "LangGPT",
      "豆包工作蓝皮书"
    ],
    "category": "roundtable",
    "links": [
      {
        "platform": "GitHub",
        "label": "GitHub @isjiamu",
        "url": "https://github.com/isjiamu"
      },
      {
        "platform": "GitHub",
        "label": "gzh-design-skill",
        "url": "https://github.com/isjiamu/gzh-design-skill"
      },
      {
        "platform": "官网",
        "label": "豆包工作蓝皮书",
        "url": "https://doubaowork.homes/"
      }
    ]
  },
  {
    "id": "liucong-nlp",
    "name": "刘聪NLP",
    "avatar": "avatar-liucong-nlp.webp",
    "role": "圆桌嘉宾 · NLP 算法架构师",
    "oneLiner": "NLP 与大模型算法架构师、《ChatGPT原理与实战》《大型语言模型实战指南》作者；开源 liucong-skills（264）与 awesome-open-llms，联创《豆包工作蓝皮书》。",
    "tags": [
      "NLP",
      "大模型架构",
      "liucong-skills"
    ],
    "category": "roundtable",
    "links": [
      {
        "platform": "X",
        "label": "X @liucong0120",
        "url": "https://x.com/liucong0120"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @liucongg",
        "url": "https://github.com/liucongg"
      },
      {
        "platform": "知乎",
        "label": "知乎 LiuCongNLP",
        "url": "https://www.zhihu.com/people/LiuCongNLP"
      }
    ]
  },
  {
    "id": "kangarooking",
    "name": "袋鼠帝",
    "avatar": "avatar-kangarooking.webp",
    "role": "圆桌嘉宾 · 独立开发者 / 火山引擎领航 KOL",
    "oneLiner": "「袋鼠帝AI客栈」主理人、独立开发者、火山引擎领航 KOL & GLM 布道师；14K 开源项目 cangjie-skill 作者，联创《豆包工作蓝皮书》。",
    "tags": [
      "cangjie-skill",
      "Agent Skills",
      "独立开发"
    ],
    "category": "roundtable",
    "links": [
      {
        "platform": "X",
        "label": "X @aikangarooking",
        "url": "https://x.com/aikangarooking"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @kangarooking",
        "url": "https://github.com/kangarooking"
      },
      {
        "platform": "官网",
        "label": "Cangjie Skill",
        "url": "https://cangjie-skill.com/"
      }
    ]
  },
  {
    "id": "canghe",
    "name": "苍何",
    "avatar": "avatar-canghe.webp",
    "role": "圆桌嘉宾 · WeSight 创始人 / Microsoft MVP",
    "oneLiner": "WeSight 创始人、Microsoft MVP、头部 AI 与编程博主；开源 wesight、awesome-gpt-image-2、canghe-skills，联创《豆包工作蓝皮书》。",
    "tags": [
      "WeSight",
      "Microsoft MVP",
      "AI编程"
    ],
    "category": "roundtable",
    "links": [
      {
        "platform": "官网",
        "label": "canghe.ai",
        "url": "https://canghe.ai"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @freestylefly",
        "url": "https://github.com/freestylefly"
      },
      {
        "platform": "X",
        "label": "X @canghe",
        "url": "https://x.com/canghe"
      }
    ]
  },
  {
    "id": "aj-waytoagi",
    "name": "西琦AJ",
    "avatar": "avatar-aj-waytoagi.webp",
    "role": "WaytoAGI 开源 AI 社区发起人",
    "oneLiner": "国内头部开源 AI 知识库与共学社区「通往AGI之路（WaytoAGI）」发起人，推动 AI 知识普惠与全球黑客松共创。",
    "tags": [
      "WaytoAGI",
      "开源知识库",
      "AI共学社区"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "官网",
        "label": "WaytoAGI 官网",
        "url": "https://www.waytoagi.com/"
      },
      {
        "platform": "知识库",
        "label": "飞书知识库",
        "url": "https://waytoagi.feishu.cn/wiki/QPe5w5g7UisbEkkow8XcDmOpn8e"
      },
      {
        "platform": "B站",
        "label": "B站",
        "url": "https://space.bilibili.com/259768893"
      }
    ]
  },
  {
    "id": "laozhang-ai",
    "name": "Ai学习的老章",
    "avatar": "avatar-laozhang-ai.webp",
    "role": "AI / 机器学习实战博主 · 开源作者",
    "oneLiner": "又称「玩机器学习的章北海」，开源 28+ 本地 Agent 技能库 z-skills（802，代表作《纸的背面》）及系列大模型白皮书与速查表。",
    "tags": [
      "z-skills",
      "机器学习",
      "大模型白皮书"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "X",
        "label": "X @Changbeihai",
        "url": "https://x.com/Changbeihai"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @tjxj",
        "url": "https://github.com/tjxj"
      },
      {
        "platform": "GitHub",
        "label": "z-skills 仓库",
        "url": "https://github.com/tjxj/z-skills"
      }
    ]
  },
  {
    "id": "tata-tatalab",
    "name": "塔塔·TATALAB",
    "avatar": "avatar-tata-tatalab.webp",
    "role": "AI 独立开发者 · OPC 标杆",
    "oneLiner": "「你的 AI 时代课代表」、从游戏原画/UI 设计师转型的 AI 独立开发者与一人公司（OPC）标杆，专注 Vibe Coding、AI 视觉审美与新手学习路径。",
    "tags": [
      "Vibe Coding",
      "一人公司OPC",
      "AI审美"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "官网",
        "label": "tatalab.ai",
        "url": "https://www.tatalab.ai/"
      },
      {
        "platform": "小红书",
        "label": "小红书",
        "url": "https://www.xiaohongshu.com/user/profile/5ccbbac80000000017015a2d"
      },
      {
        "platform": "X",
        "label": "X @TATALAB_AI",
        "url": "https://x.com/TATALAB_AI"
      }
    ]
  },
  {
    "id": "allen-mumaren",
    "name": "Allen（木马人）",
    "avatar": "avatar-allen-mumaren.webp",
    "role": "AI 自媒体 · 开源工作流作者",
    "oneLiner": "前大厂工程师转型 AI 自媒体与开源工作流创作者；代表作 hotspots-skill、Seedance 视频工作流，专注 AI 工具实测与 X 增长方法论。",
    "tags": [
      "hotspots-skill",
      "X增长",
      "Agent Skill"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "X",
        "label": "X @cnyzgkc",
        "url": "https://x.com/cnyzgkc"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @allenGKC",
        "url": "https://github.com/allenGKC"
      },
      {
        "platform": "GitHub",
        "label": "hotspots-skill",
        "url": "https://github.com/allenGKC/hotspots-skill"
      }
    ]
  },
  {
    "id": "allen-dingxiang",
    "name": "Allen丁翔（小A聊聊AI）",
    "avatar": "avatar-allen-dingxiang.webp",
    "role": "全网 30 万粉 AI 博主 · 交大 AI Builder School 教练",
    "oneLiner": "全网约 30 万粉 AI 博主（「小A聊聊AI」）与出海应用开发者；前触宝 AI Lab 产品负责人 / 返利科技资深产品总监，上海交大「AI Builder School」主讲教练。",
    "tags": [
      "小A聊聊AI",
      "AI出海",
      "超级个体"
    ],
    "category": "community",
    "links": [
      {
        "platform": "X",
        "label": "X @Allennumber1",
        "url": "https://x.com/Allennumber1"
      },
      {
        "platform": "抖音",
        "label": "抖音 小A聊聊AI",
        "url": "https://www.douyin.com/shipin/7471074363761231887"
      }
    ]
  },
  {
    "id": "esther-buer",
    "name": "Esther不二",
    "avatar": "avatar-esther-buer.webp",
    "role": "ListenHub 营销运营 · Design Skill 作者",
    "oneLiner": "「1 Person + AI = 1 Team」实践者；Marswave（ListenHub）/ Cola 产品营销与运营、前卡兹克运营主管，开源 esther-design-system。",
    "tags": [
      "ListenHub",
      "Design Skill",
      "1Person+AI"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "官网",
        "label": "hiesther.me",
        "url": "https://hiesther.me"
      },
      {
        "platform": "小红书",
        "label": "小红书",
        "url": "https://www.xiaohongshu.com/user/profile/55c6c7695894460904f87b47"
      },
      {
        "platform": "X",
        "label": "X @SjwEsther",
        "url": "https://x.com/SjwEsther"
      }
    ]
  },
  {
    "id": "tusiji",
    "name": "兔撕鸡大老爷",
    "avatar": "avatar-tusiji.webp",
    "role": "200 万+ 粉丝科技与互联网观察大 V",
    "oneLiner": "200 万+ 粉丝资深科技与互联网观察大 V、微博年度新知博主；擅长以商业与产业内幕视角深度拆解 AI 大模型与互联网大厂战略。",
    "tags": [
      "科技大V",
      "商业内幕",
      "AI趋势"
    ],
    "category": "community",
    "links": [
      {
        "platform": "微博",
        "label": "微博",
        "url": "https://weibo.com/p/1005051828236687"
      },
      {
        "platform": "即刻",
        "label": "即刻",
        "url": "https://m.okjike.com/users/82bb78f9-1f0c-4f06-b743-2010a3701fa1"
      }
    ]
  },
  {
    "id": "fanhan",
    "name": "泛函",
    "avatar": "avatar-fanhan.webp",
    "role": "AI 独立猎头 · 播客《大好机会》主理人",
    "oneLiner": "AI 领域独立猎头 & 内容工作室创始人、前 Bonjour! CMO；播客《大好机会》主理人，专注明星 AI 公司人才招募与 AI 出海增长。",
    "tags": [
      "AI猎头",
      "大好机会",
      "AI出海增长"
    ],
    "category": "community",
    "links": [
      {
        "platform": "即刻",
        "label": "即刻",
        "url": "https://m.okjike.com/users/5e6497e7-a69f-422b-af6e-baf0fc07b512"
      },
      {
        "platform": "播客",
        "label": "小宇宙《大好机会》",
        "url": "https://www.xiaoyuzhoufm.com/podcast/6a4f7046a7a9cdd702f33dfa"
      },
      {
        "platform": "X",
        "label": "X @jingchngch1",
        "url": "https://x.com/jingchngch1"
      }
    ]
  },
  {
    "id": "xuelao-ai",
    "name": "雪佬AI边界",
    "avatar": "avatar-xuelao-ai.webp",
    "role": "AIGC 影像创作者 · 大模型一线测评人",
    "oneLiner": "CCTV6 AI 影像人才计划入围作者、一线大模型深度测评人；代表作 AI 短片《江湖》《无尽之境》《六耳猕猴》及零基础 AI 手搓 3D 游戏。",
    "tags": [
      "AI影像",
      "大模型评测",
      "视频号直播"
    ],
    "category": "community",
    "links": [
      {
        "platform": "B站",
        "label": "B站 雪佬AI边界",
        "url": "https://space.bilibili.com/123060192"
      },
      {
        "platform": "观猹",
        "label": "观猹 @xuelao",
        "url": "https://watcha.cn/@xuelao"
      }
    ]
  },
  {
    "id": "li-xiangrui",
    "name": "李祥瑞",
    "avatar": "avatar-li-xiangrui.webp",
    "role": "万涂幻象主理人 · 企业 AI 落地 & OPC",
    "oneLiner": "万涂幻象（Vantasma）主理人、工业自动化出身的企业 AI 落地与 OPC 实践者（CCTV-2《生财有道》专访）；开源 xiangruiai-toolkit 与豆包工作实战教程。",
    "tags": [
      "企业AI落地",
      "Agent上下文",
      "OPC"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "GitHub",
        "label": "GitHub @xiangruiai",
        "url": "https://github.com/xiangruiai"
      },
      {
        "platform": "GitHub",
        "label": "xiangruiai-toolkit",
        "url": "https://github.com/xiangruiai/xiangruiai-toolkit"
      },
      {
        "platform": "知识库",
        "label": "万涂幻象知识库(311+篇)",
        "url": "https://vantasma.feishu.cn/wiki/space/7574356946532925441"
      }
    ]
  },
  {
    "id": "li-shouyi",
    "name": "李守一 Demon",
    "avatar": "avatar-li-shouyi.webp",
    "role": "AI 财经博主 · 超级 OPC",
    "oneLiner": "前腾讯/百度 SSP 产品经理、95 后 AI 财经与 AI 应用博主、超级 OPC 实践者（《大厂离职》Vol.50 嘉宾）；专注金融 AI 智能体定制开发与 AI Skills 实操。",
    "tags": [
      "金融AI智能体",
      "超级OPC",
      "AI Skills"
    ],
    "category": "community",
    "links": []
  },
  {
    "id": "sherry-xiaoshui",
    "name": "Sherry小水",
    "avatar": "avatar-sherry-xiaoshui.webp",
    "role": "AI 科技博主 · AI Builder",
    "oneLiner": "专注 Vibe Coding、Claude Code、Agent Skills 与自媒体提效工具；代表作 media-publish-check、Draw Your Music，曾任豆包工作校园行讲师。",
    "tags": [
      "media-publish-check",
      "Vibe Coding",
      "AI Builder"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "X",
        "label": "X @DuoerW12023",
        "url": "https://x.com/DuoerW12023"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @XshuiAi",
        "url": "https://github.com/XshuiAi"
      },
      {
        "platform": "抖音",
        "label": "抖音",
        "url": "https://v.douyin.com/9_PhmenzPd4/"
      }
    ]
  },
  {
    "id": "tutu-elle",
    "name": "图图Elle",
    "avatar": "avatar-tutu-elle.webp",
    "role": "AI 影像与工作流创作者",
    "oneLiner": "AI 影像与工作流创作者，擅长结合大模型与代码/Skill 制作视觉大片与效率流；代表作 X 爆款《杭州｜30 秒城市节奏片》。",
    "tags": [
      "AI影像",
      "城市节奏片",
      "工作流"
    ],
    "category": "community",
    "links": [
      {
        "platform": "X",
        "label": "X @Elleelledu",
        "url": "https://x.com/Elleelledu"
      },
      {
        "platform": "X",
        "label": "代表作：杭州30秒节奏片",
        "url": "https://x.com/Elleelledu/status/2131686799483548040"
      }
    ]
  },
  {
    "id": "yutou-xiaobao",
    "name": "芋头小宝",
    "avatar": "avatar-yutou-xiaobao.webp",
    "role": "500 强企业 AI 方案工程师 · WaytoAGI 超级开发者",
    "oneLiner": "500 强企业 AI 解决方案工程师、WaytoAGI 超级开发者与讲师；代表作《分享 7 个企业办公里真正用得上的 Skills》及 MuleRun 出海求职 Agent LinkedIn Match。",
    "tags": [
      "企业办公Skills",
      "WaytoAGI",
      "Coze/MuleRun"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "专栏",
        "label": "WaytoAGI 专栏",
        "url": "https://www.waytoagi.com/kb/ai-coding/vibe-coding-vs-low-code-platform"
      },
      {
        "platform": "知识库",
        "label": "飞书知识库",
        "url": "https://waytoagi.feishu.cn/wiki/FiKhwYZoQiqiOgkaL7HcqCU8nKf"
      }
    ]
  },
  {
    "id": "lidengdeng",
    "name": "栗噔噔",
    "avatar": "avatar-lidengdeng.webp",
    "role": "AI 科技博主 · 一人公司 · RATATA 创始人",
    "oneLiner": "前腾讯产品经理、AI 科技博主、一人公司实践者、滑雪服品牌 RATATA 创始人；专注 AI 自动化视频生产流水线，开源 seedance-tvc-director（391）与 hyperframes-motion-library（372）。",
    "tags": [
      "hyperframes",
      "seedance-tvc",
      "全平台同名"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "X",
        "label": "X @Nutllwhy",
        "url": "https://x.com/Nutllwhy"
      },
      {
        "platform": "即刻",
        "label": "即刻",
        "url": "https://m.okjike.com/users/2204A477-38C8-4D9D-9705-9C9B990BE042"
      },
      {
        "platform": "YouTube",
        "label": "YouTube",
        "url": "https://www.youtube.com/@lidengdeng0301"
      }
    ]
  },
  {
    "id": "yesheng-shamei",
    "name": "野生杀妹",
    "avatar": "avatar-yesheng-shamei.webp",
    "role": "AI 软硬件产品经理 · 独立开发者",
    "oneLiner": "AI 软硬件产品经理 / 独立开发者，聚焦 Vibe Coding、n8n、AI 硬件二开与大模型应用；标语「AI，也可以是一座随身携带的避难所」。",
    "tags": [
      "AI硬件二开",
      "Vibe Coding",
      "n8n"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "Bonjour",
        "label": "Bonjour",
        "url": "https://bonjour.bio/jvc8ln"
      },
      {
        "platform": "X",
        "label": "X @Selma0930",
        "url": "https://x.com/Selma0930"
      },
      {
        "platform": "YouTube",
        "label": "YouTube",
        "url": "https://www.youtube.com/@AIForHer_Selma"
      }
    ]
  },
  {
    "id": "jinsan",
    "name": "金三",
    "avatar": "avatar-jinsan.webp",
    "role": "小红书 10 万粉图文矩阵 AI 博主",
    "oneLiner": "8 年运营背景的图文流 AI 博主，小红书不露脸矩阵合计约 10 万粉；专注 AI 应用测评、效率工具实操与企业 AI 赋能，观猹学社实战营分享嘉宾。",
    "tags": [
      "不露脸矩阵",
      "小红书10万粉",
      "AI测评"
    ],
    "category": "community",
    "links": [
      {
        "platform": "X",
        "label": "X @jinsan_up",
        "url": "https://x.com/jinsan_up"
      },
      {
        "platform": "观猹",
        "label": "观猹 @jinsan",
        "url": "https://watcha.cn/@jinsan"
      },
      {
        "platform": "专栏",
        "label": "观猹学社实录",
        "url": "https://study.watcha.cn/ai-creator/day-1"
      }
    ]
  },
  {
    "id": "atuntun",
    "name": "阿囤囤",
    "avatar": "avatar-atuntun.webp",
    "role": "Yomoa AI 创始人 · 前字节 5 年+ PM",
    "oneLiner": "前字节跳动 5 年+ PM 专家，裸辞创业打造 Personal AI 键盘 Yomoa AI；主打小白/文科生友好 Vibe Coding，开源爆款封面 Skill atutun-xhs-cover（458）。",
    "tags": [
      "Yomoa AI",
      "atutun-xhs-cover-v2",
      "前字节PM"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "X",
        "label": "X @Panggungun24",
        "url": "https://x.com/Panggungun24"
      },
      {
        "platform": "即刻",
        "label": "即刻",
        "url": "https://m.okjike.com/users/FD01A2DB-D7C4-42E2-935A-C5BF4FDD237D"
      },
      {
        "platform": "Bonjour",
        "label": "Bonjour",
        "url": "https://bonjour.bio/gorh69"
      }
    ]
  },
  {
    "id": "lin-yuebanzi",
    "name": "林月半子",
    "avatar": "avatar-lin-yuebanzi.webp",
    "role": "AI 工作流与多 Agent 实战博主",
    "oneLiner": "AI 工作流（n8n / MCP）与多 Agent（OpenClaw / Claude Code）实战派技术博主；开源 linyuebanzi-skills 与公众号/小红书一键排版同步工具。",
    "tags": [
      "linyuebanzi-skills",
      "n8n/MCP",
      "Claude Code"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "GitHub",
        "label": "linyuebanzi-skills",
        "url": "https://github.com/lqshow/linyuebanzi-skills"
      },
      {
        "platform": "抖音",
        "label": "抖音作品",
        "url": "https://www.douyin.com/shipin/7563102234079250459"
      },
      {
        "platform": "B站",
        "label": "B站教程",
        "url": "https://www.bilibili.com/video/BV1v4zkBGEmp/"
      }
    ]
  },
  {
    "id": "shui-de-liziji",
    "name": "水的离子积",
    "avatar": "avatar-shui-de-liziji.webp",
    "role": "AIGC 产品经理 · 自媒体博主",
    "oneLiner": "在职 AIGC 产品经理 & 自媒体博主（公众号「水的实践说」），开源 vibe-resume-skill（117），1228 黑客松第 2 组三等奖《咩有加班》作者。",
    "tags": [
      "咩有加班",
      "vibe-resume-skill",
      "AIGC产品"
    ],
    "category": "community",
    "links": [
      {
        "platform": "官网",
        "label": "kw-aigc.cn",
        "url": "https://kw-aigc.cn"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @KevinYoung-Kw",
        "url": "https://github.com/KevinYoung-Kw"
      },
      {
        "platform": "观猹",
        "label": "观猹 @kw-aigc",
        "url": "https://watcha.cn/@kw-aigc"
      }
    ]
  },
  {
    "id": "depositing",
    "name": "夏虫与光",
    "avatar": "avatar-depositing.webp",
    "role": "数学系研究生 · 独立开发者",
    "oneLiner": "上海杨浦数学系研究生、独立开发者；热衷 Google 黑客松、Vibe Coding 与 Agent Skill 探索。",
    "tags": [
      "Google黑客松",
      "Vibe Coding",
      "独立开发"
    ],
    "category": "community",
    "links": [
      {
        "platform": "Bonjour",
        "label": "Bonjour 数字名片",
        "url": "https://bonjour.bio/0n3emx"
      },
      {
        "platform": "小红书",
        "label": "小红书",
        "url": "https://www.xiaohongshu.com/user/profile/65f70ed8000000000b00f601"
      }
    ]
  },
  {
    "id": "kane-hao",
    "name": "Kane Hao",
    "avatar": "avatar-kane-hao.webp",
    "role": "Alpha JWC Ventures 投资合伙人 · 前源码资本 MD",
    "oneLiner": "Alpha JWC Ventures 投资合伙人（美元基金中国区负责人）、前源码资本董事总经理；长期深耕上海 AI 与下一代 Agent 创投一线。",
    "tags": [
      "美元VC",
      "Alpha JWC",
      "前源码资本"
    ],
    "category": "community",
    "links": [
      {
        "platform": "报道",
        "label": "机器之心×张江闭门会",
        "url": "https://news.qq.com/rain/a/20260323A030OX00"
      }
    ]
  },
  {
    "id": "bamboo-aizhuzishuo",
    "name": "Bamboo竹子",
    "avatar": "avatar-bamboo-aizhuzishuo.webp",
    "role": "小红书 AI 博主 · 《采访100位AI从业者》主理人",
    "oneLiner": "10 年传媒人（北体大+中传编导双学位、KCL 硕士）、前 AI 独角兽品牌 PR 与达人投放负责人；小红书 AI 博主「AI竹子说」、视频播客《采访100位AI从业者》主理人。",
    "tags": [
      "AI竹子说",
      "采访100位AI从业者",
      "视频播客"
    ],
    "category": "community",
    "links": [
      {
        "platform": "Bonjour",
        "label": "Bonjour 数字名片",
        "url": "https://bonjour.bio/ftheqy"
      },
      {
        "platform": "观猹",
        "label": "观猹年终长帖",
        "url": "https://watcha.cn/discuss/25791"
      }
    ]
  },
  {
    "id": "caibucai",
    "name": "蔡不菜",
    "avatar": "avatar-caibucai.webp",
    "role": "近 10 万粉 AI 博主 · 清华小龙虾黑客松一等奖",
    "oneLiner": "10 万粉 AI 博主、Vibe Coding 与超级个体实践者；开源「人生系统.skill」（cai-life-skill），凭「AI 剧本杀 DM」拿下清华小龙虾黑客松一等奖，1228 与 Esther不二同台分享。",
    "tags": [
      "人生系统.skill",
      "小红书10万粉",
      "黑客松一等奖"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "X",
        "label": "X @caibucaiAI",
        "url": "https://x.com/caibucaiAI"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @caibucaiAI",
        "url": "https://github.com/caibucaiAI"
      },
      {
        "platform": "小红书",
        "label": "小红书 @蔡不菜（AI版）",
        "url": "https://www.xiaohongshu.com/user/profile/601ed3b2000000000100a438"
      }
    ]
  },
  {
    "id": "liang-jinxin",
    "name": "梁金鑫",
    "avatar": "avatar-liang-jinxin.webp",
    "role": "「梁狗蛋」公众号主理人 · 财经/投研 AI 跨界大 V",
    "oneLiner": "盈米基金「梁狗蛋」公众号主理人，历任申万宏源/天风海外策略分析师、华泰柏瑞/新华基金专户投资经理；近期深耕投研 AI 认知框架与 AI 生产力跨界实践。",
    "tags": [
      "梁狗蛋",
      "投研AI",
      "狗不扯蛋"
    ],
    "category": "community",
    "links": [
      {
        "platform": "播客",
        "label": "小宇宙《狗不扯蛋》",
        "url": "https://www.xiaoyuzhoufm.com/podcast/678a1c92706fdcdc320bd92d"
      },
      {
        "platform": "播客",
        "label": "小宇宙《煮韭｜猫狗FM》",
        "url": "https://www.xiaoyuzhoufm.com/podcast/697add1f39c138e098ade1dd"
      },
      {
        "platform": "活动",
        "label": "2026上海AI生产力专场",
        "url": "https://lianpu.com/event/ai-sheng-chan-li-zhuan-chang"
      }
    ]
  },
  {
    "id": "siuser-xiaowei",
    "name": "siuser小伟",
    "avatar": "avatar-siuser-xiaowei.webp",
    "role": "花衍科技创始人 · 本手册编撰者",
    "oneLiner": "00 后 AI 创业者、花衍科技创始人、「一支烟花 AI 社区」核心管理；深耕多 Agent 实战、出海 SEO 与多场 AI 大会在线复盘手册编撰。",
    "tags": [
      "多Agent实战",
      "OPC",
      "一支烟花"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "X",
        "label": "X @xiaoweiAgents",
        "url": "https://x.com/xiaoweiAgents"
      }
    ]
  },
  {
    "id": "hu-hongji",
    "name": "老胡（胡宏基）",
    "avatar": "avatar-hu-hongji.webp",
    "role": "烛见实验室 / Red Agent Team 创始人 · AI Agent 实战极客",
    "oneLiner": "从货车司机跨界成为 AI Agent 实战开发者的代表人物（获 CCTV-2 / 中国新闻周刊 / 凤凰科技专题报道）；创立烛见实验室（Augenos Lab / Red Agent Team），深耕企业与高校真实场景 Agent 落地。",
    "tags": [
      "野生极客老胡",
      "烛见实验室",
      "Red Agent Team"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "官网",
        "label": "威海AI｜关于老胡",
        "url": "https://www.unvw.com/about.html"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @redagentteam",
        "url": "https://github.com/redagentteam"
      },
      {
        "platform": "官网",
        "label": "EvoMap",
        "url": "https://evomap.ai"
      }
    ]
  },
  {
    "id": "bubblebrain",
    "name": "BubbleBrain",
    "avatar": "avatar-bubblebrain.webp",
    "role": "上海算法工程师 · AI 内容创作者 · BB-Video 作者",
    "oneLiner": "常驻上海的算法工程师与 AI 评测创作者，开源 346 纯代码视频 Agent Skill「BB-Video」与双语 AI 知识库 Bubble's Brain；1228 黑客松第 8 组三等奖《谁是卧底·找羊版》核心开发者。",
    "tags": [
      "BB-Video",
      "Bubble's Brain",
      "纯代码视频"
    ],
    "category": "skill",
    "links": [
      {
        "platform": "X",
        "label": "X @BubbleBrain",
        "url": "https://x.com/BubbleBrain"
      },
      {
        "platform": "GitHub",
        "label": "GitHub @BubbleBrainBB",
        "url": "https://github.com/BubbleBrainBB"
      },
      {
        "platform": "官网",
        "label": "bubblenews.today",
        "url": "https://bubblenews.today/"
      }
    ]
  }
];

export type PersonItem = {
  id: string;
  name: string;
  avatar: string;
  url: string | null;
  platform: string;
  fullName?: string;
  group: 'guest' | 'creator' | 'pending' | 'organizer';
};

export const ALL_PEOPLE: PersonItem[] = [
  {
    "id": "moyu-xiaoli",
    "name": "摸鱼小李",
    "avatar": "p-moyu-xiaoli.webp",
    "url": "https://www.xiaohongshu.com/user/profile/6350c34d0000000018028b8c",
    "platform": "小红书",
    "group": "guest",
    "fullName": "摸鱼小李"
  },
  {
    "id": "jiamu",
    "name": "甲木",
    "avatar": "p-jiamu.webp",
    "url": "https://doubaowork.homes/",
    "platform": "官网",
    "group": "guest",
    "fullName": "甲木"
  },
  {
    "id": "liucong-nlp",
    "name": "刘聪NLP",
    "avatar": "p-liucong-nlp.webp",
    "url": "https://www.zhihu.com/people/LiuCongNLP",
    "platform": "知乎",
    "group": "guest",
    "fullName": "刘聪NLP"
  },
  {
    "id": "kangarooking",
    "name": "袋鼠帝",
    "avatar": "p-kangarooking.webp",
    "url": "https://juejin.cn/user/73331603234",
    "platform": "掘金",
    "group": "guest",
    "fullName": "袋鼠帝"
  },
  {
    "id": "canghe",
    "name": "苍何",
    "avatar": "p-canghe.webp",
    "url": "https://okjike.com/users/91F9D460-70F4-4D46-A9EF-CE8BE710C86F",
    "platform": "即刻",
    "group": "guest",
    "fullName": "苍何"
  },
  {
    "id": "aj-waytoagi",
    "name": "西琦AJ",
    "avatar": "p-aj-waytoagi.webp",
    "url": "https://www.xiaohongshu.com/user/profile/6457d2e4000000001f030dbe",
    "platform": "小红书",
    "group": "creator",
    "fullName": "西琦AJ"
  },
  {
    "id": "laozhang-ai",
    "name": "Ai学习的老章",
    "avatar": "p-laozhang-ai.webp",
    "url": "https://zhanglearning.com",
    "platform": "官网",
    "group": "creator",
    "fullName": "Ai学习的老章"
  },
  {
    "id": "tata-tatalab",
    "name": "塔塔·TATALAB",
    "avatar": "p-tata-tatalab.webp",
    "url": "https://www.xiaohongshu.com/user/profile/5ccbbac80000000017015a2d",
    "platform": "小红书",
    "group": "creator",
    "fullName": "塔塔·TATALAB"
  },
  {
    "id": "allen-mumaren",
    "name": "木马人",
    "avatar": "p-allen-mumaren.webp",
    "url": "https://watcha.cn/@cnyzgkc",
    "platform": "观猹",
    "group": "creator",
    "fullName": "Allen（木马人）"
  },
  {
    "id": "allen-dingxiang",
    "name": "Allen丁翔",
    "avatar": "p-allen-dingxiang.webp",
    "url": "https://www.douyin.com/shipin/7471074363761231887",
    "platform": "抖音",
    "group": "creator",
    "fullName": "Allen丁翔（小A聊聊AI）"
  },
  {
    "id": "esther-buer",
    "name": "Esther不二",
    "avatar": "p-esther-buer.webp",
    "url": "https://www.xiaohongshu.com/user/profile/55c6c7695894460904f87b47",
    "platform": "小红书",
    "group": "creator",
    "fullName": "Esther不二"
  },
  {
    "id": "tusiji",
    "name": "兔撕鸡大老爷",
    "avatar": "p-tusiji.webp",
    "url": "https://m.okjike.com/users/82bb78f9-1f0c-4f06-b743-2010a3701fa1",
    "platform": "即刻",
    "group": "creator",
    "fullName": "兔撕鸡大老爷"
  },
  {
    "id": "fanhan",
    "name": "泛函",
    "avatar": "p-fanhan.webp",
    "url": "https://www.xiaohongshu.com/user/profile/687d02d2000000001b02299f",
    "platform": "小红书",
    "group": "creator",
    "fullName": "泛函"
  },
  {
    "id": "xuelao-ai",
    "name": "雪佬AI边界",
    "avatar": "p-xuelao-ai.webp",
    "url": "https://space.bilibili.com/123060192",
    "platform": "B站",
    "group": "creator",
    "fullName": "雪佬AI边界"
  },
  {
    "id": "li-xiangrui",
    "name": "李祥瑞",
    "avatar": "p-li-xiangrui.webp",
    "url": "https://vantasma.feishu.cn/wiki/space/7574356946532925441",
    "platform": "知识库",
    "group": "creator",
    "fullName": "李祥瑞"
  },
  {
    "id": "li-shouyi",
    "name": "李守一",
    "avatar": "p-li-shouyi.webp",
    "url": null,
    "platform": "",
    "group": "creator",
    "fullName": "李守一 Demon"
  },
  {
    "id": "sherry-xiaoshui",
    "name": "Sherry小水",
    "avatar": "p-sherry-xiaoshui.webp",
    "url": "https://xhslink.com/m/11P8CyKlR2D",
    "platform": "小红书",
    "group": "creator",
    "fullName": "Sherry小水"
  },
  {
    "id": "tutu-elle",
    "name": "图图Elle",
    "avatar": "p-tutu-elle.webp",
    "url": "https://x.com/Elleelledu",
    "platform": "X",
    "group": "creator",
    "fullName": "图图Elle"
  },
  {
    "id": "yutou-xiaobao",
    "name": "芋头小宝",
    "avatar": "p-yutou-xiaobao.webp",
    "url": "https://www.waytoagi.com/kb/ai-coding/vibe-coding-vs-low-code-platform",
    "platform": "专栏",
    "group": "creator",
    "fullName": "芋头小宝"
  },
  {
    "id": "lidengdeng",
    "name": "栗噔噔",
    "avatar": "p-lidengdeng.webp",
    "url": "https://m.douyin.com/share/user/MS4wLjABAAAAsCrNzdDuN7fQtBVDuoSCSbnmCMB5qiPTy-KQJVVHMlQ",
    "platform": "抖音",
    "group": "creator",
    "fullName": "栗噔噔"
  },
  {
    "id": "yesheng-shamei",
    "name": "野生杀妹",
    "avatar": "p-yesheng-shamei.webp",
    "url": "https://watcha.cn/@10000050",
    "platform": "观猹",
    "group": "creator",
    "fullName": "野生杀妹"
  },
  {
    "id": "jinsan",
    "name": "金三",
    "avatar": "p-jinsan.webp",
    "url": "https://watcha.cn/@jinsan",
    "platform": "观猹",
    "group": "creator",
    "fullName": "金三"
  },
  {
    "id": "atuntun",
    "name": "阿囤囤",
    "avatar": "p-atuntun.webp",
    "url": "https://m.douyin.com/share/user/MS4wLjABAAAAA3TT86_ASnzU_U0yDZFiygqPTXaLApTV3ViyYhD6_cQ",
    "platform": "抖音",
    "group": "creator",
    "fullName": "阿囤囤"
  },
  {
    "id": "lin-yuebanzi",
    "name": "林月半子",
    "avatar": "p-lin-yuebanzi.webp",
    "url": "https://www.douyin.com/shipin/7563102234079250459",
    "platform": "抖音",
    "group": "creator",
    "fullName": "林月半子"
  },
  {
    "id": "shui-de-liziji",
    "name": "水的离子积",
    "avatar": "p-shui-de-liziji.webp",
    "url": "https://www.xiaohongshu.com/user/profile/642c383e000000001001e9e4",
    "platform": "小红书",
    "group": "creator",
    "fullName": "水的离子积"
  },
  {
    "id": "depositing",
    "name": "夏虫与光",
    "avatar": "p-depositing.webp",
    "url": "https://www.xiaohongshu.com/user/profile/65f70ed8000000000b00f601",
    "platform": "小红书",
    "group": "creator",
    "fullName": "夏虫与光"
  },
  {
    "id": "kane-hao",
    "name": "Kane Hao",
    "avatar": "p-kane-hao.webp",
    "url": "https://news.qq.com/rain/a/20260323A030OX00",
    "platform": "报道",
    "group": "creator",
    "fullName": "Kane Hao"
  },
  {
    "id": "bamboo-aizhuzishuo",
    "name": "Bamboo竹子",
    "avatar": "p-bamboo-aizhuzishuo.webp",
    "url": "https://watcha.cn/discuss/25791",
    "platform": "观猹",
    "group": "creator",
    "fullName": "Bamboo竹子"
  },
  {
    "id": "caibucai",
    "name": "蔡不菜",
    "avatar": "p-caibucai.webp",
    "url": "https://www.xiaohongshu.com/user/profile/601ed3b2000000000100a438",
    "platform": "小红书",
    "group": "creator",
    "fullName": "蔡不菜"
  },
  {
    "id": "liang-jinxin",
    "name": "梁金鑫",
    "avatar": "p-liang-jinxin.webp",
    "url": "https://www.xiaoyuzhoufm.com/podcast/678a1c92706fdcdc320bd92d",
    "platform": "播客",
    "group": "creator",
    "fullName": "梁金鑫"
  },
  {
    "id": "siuser-xiaowei",
    "name": "siuser小伟",
    "avatar": "p-siuser-xiaowei.webp",
    "url": "https://x.com/xiaoweiAgents",
    "platform": "X",
    "group": "creator",
    "fullName": "siuser小伟"
  },
  {
    "id": "hu-hongji",
    "name": "老胡",
    "avatar": "p-hu-hongji.webp",
    "url": "https://www.unvw.com/about.html",
    "platform": "官网",
    "group": "creator",
    "fullName": "老胡（胡宏基）"
  },
  {
    "id": "bubblebrain",
    "name": "BubbleBrain",
    "avatar": "p-bubblebrain.webp",
    "url": "https://www.xiaohongshu.com/user/profile/5cd835d90000000011036beb",
    "platform": "小红书",
    "group": "creator",
    "fullName": "BubbleBrain"
  },
  {
    "id": "p-jinyan",
    "name": "瑾岩",
    "avatar": "p-p-jinyan.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "瑾岩（阿囤囤）"
  },
  {
    "id": "p-xiaoyu",
    "name": "小雨",
    "avatar": "p-p-xiaoyu.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "小雨"
  },
  {
    "id": "p-taiyangjun",
    "name": "太阳君",
    "avatar": "p-p-taiyangjun.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "太阳君"
  },
  {
    "id": "p-tiancai",
    "name": "甜菜",
    "avatar": "p-p-tiancai.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "我爸让我把网名改成甜菜"
  },
  {
    "id": "p-mia",
    "name": "Mia",
    "avatar": "p-p-mia.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "Mia"
  },
  {
    "id": "p-hayley",
    "name": "chelleli",
    "avatar": "p-p-hayley.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "chelleli（HayleyChe）"
  },
  {
    "id": "p-jeffyang",
    "name": "JeffYang_",
    "avatar": "p-p-jeffyang.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "JeffYang_"
  },
  {
    "id": "p-turing",
    "name": "Turing",
    "avatar": "p-p-turing.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "Turing"
  },
  {
    "id": "p-so",
    "name": "so",
    "avatar": "p-p-so.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "so"
  },
  {
    "id": "p-h",
    "name": "H",
    "avatar": "p-p-h.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "H"
  },
  {
    "id": "p-xiaolei",
    "name": "小雷雷雷雷子",
    "avatar": "p-p-xiaolei.webp",
    "url": null,
    "platform": "",
    "group": "pending",
    "fullName": "小雷雷雷雷子"
  },
  {
    "id": "org-demons",
    "name": "demons",
    "avatar": "p-org-demons.webp",
    "url": null,
    "platform": "",
    "group": "organizer",
    "fullName": "苏泰宇（demons）"
  },
  {
    "id": "org-can",
    "name": "灿",
    "avatar": "p-org-can.webp",
    "url": null,
    "platform": "",
    "group": "organizer",
    "fullName": "灿"
  },
  {
    "id": "org-xiaod",
    "name": "差一點小D",
    "avatar": "p-org-xiaod.webp",
    "url": null,
    "platform": "",
    "group": "organizer",
    "fullName": "差一點小D"
  },
  {
    "id": "org-zeyi",
    "name": "则一",
    "avatar": "p-org-zeyi.webp",
    "url": null,
    "platform": "",
    "group": "organizer",
    "fullName": "则一"
  },
  {
    "id": "org-vacuum",
    "name": "李静雯",
    "avatar": "p-org-vacuum.webp",
    "url": null,
    "platform": "",
    "group": "organizer",
    "fullName": "李静雯（_vacuum）"
  },
  {
    "id": "org-fafa",
    "name": "fafa",
    "avatar": "p-org-fafa.webp",
    "url": null,
    "platform": "",
    "group": "organizer",
    "fullName": "fafa"
  }
];

export type PhotoGroup = { id: string; time: string; label: string; photos: string[] };
export const TIMELINE_GROUPS: PhotoGroup[] = [
  {
    "id": "all",
    "time": "ALL",
    "label": "全部",
    "photos": [
      "live_venue_mcd.webp",
      "live_food_bar.webp",
      "moment-19.webp",
      "moment-20.webp",
      "moment-03.webp",
      "moment-04.webp",
      "live_roundtable_5.webp",
      "moment-23.webp",
      "moment-26.webp",
      "moment-24.webp",
      "moment-16.webp",
      "live_openmic_t46.webp",
      "live_openmic_fanhan.webp",
      "live_openmic_caibucai.webp",
      "live_openmic_esther.webp",
      "live_openmic_laohu.webp",
      "moment-07.webp",
      "moment-08.webp",
      "moment-10.webp",
      "moment-13.webp",
      "moment-28.webp",
      "live_jiamu_liucong.webp",
      "live_hackathon_pano.webp",
      "moment-05.webp",
      "moment-12.webp",
      "moment-14.webp",
      "moment-17.webp",
      "moment-18.webp",
      "moment-21.webp",
      "moment-22.webp",
      "moment-27.webp",
      "moment-29.webp",
      "moment-31.webp",
      "live_voting_peak.webp",
      "live_award_1st_g10.webp",
      "live_award_2nd.webp",
      "live_award_3rd_g2.webp",
      "live_award_3rd_g6.webp",
      "live_award_3rd_g8.webp",
      "moment-00.webp",
      "moment-01.webp",
      "moment-02.webp",
      "all-clear-group.webp",
      "moment-06.webp",
      "moment-09.webp",
      "moment-11.webp",
      "moment-15.webp",
      "moment-25.webp",
      "moment-30.webp"
    ]
  },
  {
    "id": "arrive",
    "time": "13:00",
    "label": "见面",
    "photos": [
      "live_venue_mcd.webp",
      "live_food_bar.webp",
      "moment-19.webp",
      "moment-20.webp",
      "moment-03.webp",
      "moment-04.webp"
    ]
  },
  {
    "id": "talk",
    "time": "14:50",
    "label": "圆桌",
    "photos": [
      "live_roundtable_5.webp",
      "moment-23.webp",
      "moment-26.webp",
      "moment-24.webp",
      "moment-16.webp"
    ]
  },
  {
    "id": "mic",
    "time": "15:30",
    "label": "开麦",
    "photos": [
      "live_openmic_t46.webp",
      "live_openmic_fanhan.webp",
      "live_openmic_caibucai.webp",
      "live_openmic_esther.webp",
      "live_openmic_laohu.webp",
      "moment-07.webp",
      "moment-08.webp",
      "moment-10.webp",
      "moment-13.webp",
      "moment-28.webp"
    ]
  },
  {
    "id": "build",
    "time": "16:40",
    "label": "开造",
    "photos": [
      "live_jiamu_liucong.webp",
      "live_hackathon_pano.webp",
      "moment-05.webp",
      "moment-12.webp",
      "moment-14.webp",
      "moment-17.webp",
      "moment-18.webp",
      "moment-21.webp",
      "moment-22.webp",
      "moment-27.webp",
      "moment-29.webp",
      "moment-31.webp"
    ]
  },
  {
    "id": "vote",
    "time": "18:30",
    "label": "加鸡腿",
    "photos": [
      "live_voting_peak.webp",
      "live_award_1st_g10.webp",
      "live_award_2nd.webp",
      "live_award_3rd_g2.webp",
      "live_award_3rd_g6.webp",
      "live_award_3rd_g8.webp",
      "moment-00.webp",
      "moment-01.webp",
      "moment-02.webp"
    ]
  },
  {
    "id": "end",
    "time": "19:40",
    "label": "收官",
    "photos": [
      "all-clear-group.webp",
      "moment-06.webp",
      "moment-09.webp",
      "moment-11.webp",
      "moment-15.webp",
      "moment-25.webp",
      "moment-30.webp"
    ]
  }
];
