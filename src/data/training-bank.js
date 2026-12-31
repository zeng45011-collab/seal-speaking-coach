// SealSpeak v2.0 专项训练题库与本地纯函数评估引擎
// 1) 表达升级训练（18题：能懂 → 自然 → 地道）
// 2) 听力跟读文字版（24句 + LCS 逐词比对与拼写容错算法）
// 3) 错题艾宾浩斯同类新题库与检验器

import { analyzeUserAnswerLocally } from '../services/demo-engine.js';

// ==================== 1. 表达升级训练题库（18题） ====================

export const EXPRESSION_UPGRADE_BANK = [
  // --- 矿业/工程面试（6题） ---
  {
    id: 'up-mining-1',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    scene: '自我介绍 · 专业背景',
    zhIntent: '我现在是大三采矿工程学生，平时喜欢用软件做矿山建模。',
    hintKeywords: ['junior', 'mining engineering', '3D modeling'],
    tiers: {
      basic: {
        en: "I am a third-year student of mining engineering, and I like using software to make mine models.",
        label: '能懂版',
        note: '语法正确、意思清楚，但 "student of" 和 "like using" 偏书面学生腔。'
      },
      natural: {
        en: "I'm currently a junior majoring in mining engineering, and I enjoy building mine models with Surpac and AutoCAD.",
        label: '自然版',
        note: '用 junior majoring in 替代冗长表达，点出具体软件名更有说服力。'
      },
      native: {
        en: "I'm a mining engineering junior with hands-on experience in 3D mine modeling using Surpac and AutoCAD.",
        label: '地道版',
        note: '简历与面试开场王牌句式："with hands-on experience in..." 一句凸显实战感。'
      }
    },
    diffPoints: [
      '专业身份升级：third-year student of → a junior majoring in → a mining engineering junior（更紧凑利落）。',
      '兴趣转能力：like using software（只表达喜好）→ with hands-on experience in（直接展示可雇佣实力）。'
    ]
  },
  {
    id: 'up-mining-2',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    scene: '现场实习 · 职责描述',
    zhIntent: '我在实习的时候负责记录每天的钻孔数据和检查井下风筒。',
    hintKeywords: ['responsible for', 'drilling logs', 'ventilation duct'],
    tiers: {
      basic: {
        en: "During my internship, I had to write down drilling data every day and check the air pipe underground.",
        label: '能懂版',
        note: '能听懂大概，但 "air pipe" 不够专业，"had to write down" 显得被动。'
      },
      natural: {
        en: "During my internship, I was responsible for recording daily drilling data and checking the ventilation ducts underground.",
        label: '自然版',
        note: '准确使用行业词 ventilation duct 和固定搭配 responsible for + V-ing。'
      },
      native: {
        en: "On my site internship, I took ownership of logging daily drilling records and inspecting underground ventilation ducts.",
        label: '地道版',
        note: '动词升级：write down → logging，check → inspecting，并凸显主人翁意识 took ownership of。'
      }
    },
    diffPoints: [
      '术语精准化：air pipe（中式直译）→ ventilation ducts（矿山标准词）。',
      '责任感升级：had to（被迫做事）→ responsible for → took ownership of（主动担责）。'
    ]
  },
  {
    id: 'up-mining-3',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    scene: '井下安全 · HSE 原则',
    zhIntent: '就算进度很紧，安全也永远是第一位的，我会先叫停工作。',
    hintKeywords: ['safety first', 'stop work', 'behind schedule'],
    tiers: {
      basic: {
        en: "Even if the schedule is very tight, safety is always number one, so I will stop the work first.",
        label: '能懂版',
        note: '立场正确，但用词偏口语直白，缺乏海外矿企 HSE 术语质感。'
      },
      natural: {
        en: "Even when we're behind schedule, safety always comes first, so I would pause work immediately.",
        label: '自然版',
        note: '"behind schedule" 和 "safety always comes first" 是最自然的职场表达。'
      },
      native: {
        en: "Schedule pressure never overrides safety—I would exercise Stop Work Authority immediately and alert the shift supervisor.",
        label: '地道版',
        note: '用 overrides（高于/压过）+ Stop Work Authority（安全停工权），一秒击中矿山安全官心头好。'
      }
    },
    diffPoints: [
      '动词力度：is always number one → comes first → never overrides safety。',
      '行业闭环：只说 stop the work 显得孤立，补充 alert the shift supervisor 体现完整处置流程。'
    ]
  },
  {
    id: 'up-mining-4',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    scene: '海外矿山 · FIFO 意愿',
    zhIntent: '我不介意去偏远矿山住营地，也很适应飞入飞出轮班制。',
    hintKeywords: ['remote site', 'camp life', 'FIFO roster'],
    tiers: {
      basic: {
        en: "I don't mind living in a camp at a far mine, and I can accept the FIFO shift work.",
        label: '能懂版',
        note: '"far mine" 略显生硬，"accept" 听起来有点勉强凑合。'
      },
      natural: {
        en: "I'm comfortable living in a camp at a remote site and working a Fly-In Fly-Out roster.",
        label: '自然版',
        note: '用 remote site（偏远现场）和 roster（轮班表）准确表达矿山生活状态。'
      },
      native: {
        en: "I'm fully comfortable with remote camp life, and I actually appreciate the focused rhythm of a FIFO roster.",
        label: '地道版',
        note: '从“被动接受”升级为“主动欣赏这种专注工作+整块休息的节奏”，稳定性极强。'
      }
    },
    diffPoints: [
      '选词准确：far mine → remote site；shift work → FIFO roster。',
      '态度升级：I don’t mind / accept（勉强忍受）→ I actually appreciate（正向接纳）。'
    ]
  },
  {
    id: 'up-mining-5',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    scene: '跨文化协作 · 听不清时',
    zhIntent: '如果我没听懂现场的口音或术语，我会礼貌请对方再确认一遍。',
    hintKeywords: ['double-check', 'unfamiliar accent', 'confirm'],
    tiers: {
      basic: {
        en: "If I can't understand someone's accent, I will politely ask them to say it again.",
        label: '能懂版',
        note: '意思清楚礼貌，但略显普通。'
      },
      natural: {
        en: "Whenever I'm unsure about an unfamiliar accent or term, I politely ask to double-check the instruction.",
        label: '自然版',
        note: '加入 instruction 和 double-check，精准呼应现场指令安全。'
      },
      native: {
        en: "I never guess when it comes to safety—if local slang or accents throw me off, I politely repeat back the instruction to confirm.",
        label: '地道版',
        note: '"repeat back"（复述确认）是航空与矿业安全沟通中的黄金标准动作！'
      }
    },
    diffPoints: [
      '用词地道：say it again → double-check → repeat back the instruction to confirm。',
      '价值升华：加上 "I never guess when it comes to safety" 展示极强风险意识。'
    ]
  },
  {
    id: 'up-mining-6',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    scene: '异常上报 · 事实汇报',
    zhIntent: '我们在监测数据里发现了异常，所以马上报告给了主管工程师。',
    hintKeywords: ['anomaly', 'monitoring data', 'escalate'],
    tiers: {
      basic: {
        en: "We found a strange problem in the test data, so we told the senior engineer right away.",
        label: '能懂版',
        note: '"strange problem" 和 "told" 偏日常聊天，不够工程化。'
      },
      natural: {
        en: "We noticed an unusual reading in the monitoring data and reported it to the senior engineer immediately.",
        label: '自然版',
        note: '用 unusual reading（异常读数）和 monitoring data 立刻提升专业度。'
      },
      native: {
        en: "We spotted an anomaly in the slope monitoring readings and escalated it to the senior engineer straight away.",
        label: '地道版',
        note: 'spotted an anomaly + escalated（升级上报）是标准海外工程报告表达。'
      }
    },
    diffPoints: [
      '名词精准：strange problem → unusual reading → an anomaly in the slope monitoring readings。',
      '动词升级：told → reported → escalated（突出按规范层级及时升级风险）。'
    ]
  },

  // --- 通用与行为面试 STAR（6题） ---
  {
    id: 'up-int-1',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    scene: '反问面试官 · 前 90 天',
    zhIntent: '我想问问，对于新来的初级工程师，入职前三个月做到什么算成功？',
    hintKeywords: ['success', 'first 90 days', 'junior engineer'],
    tiers: {
      basic: {
        en: "I want to ask what a new engineer needs to do in the first three months to be successful.",
        label: '能懂版',
        note: '问题本身很好，但 "I want to ask" 显得略生硬直白。'
      },
      natural: {
        en: "Could you share what success looks like for a new junior engineer in the first 90 days?",
        label: '自然版',
        note: '英文面试最经典的固定反问模板 "what success looks like in the first 90 days"。'
      },
      native: {
        en: "Looking ahead, what would a strong first 90 days look like for a graduate joining your team, and which early milestones matter most?",
        label: '地道版',
        note: '加入 early milestones（前期关键节点），听起来像已经准备好干活的职场人。'
      }
    },
    diffPoints: [
      '委婉开场：I want to ask → Could you share → Looking ahead, what would...。',
      '时间表达：first three months → first 90 days（海外职场标准周期说法）。'
    ]
  },
  {
    id: 'up-int-2',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    scene: 'STAR · 突出个人贡献',
    zhIntent: '具体来说，是我整理了对比表，帮大家很快达成了一致。',
    hintKeywords: ['specifically', 'comparison table', 'align'],
    tiers: {
      basic: {
        en: "Actually, I made a table to compare the options, and it helped everyone agree quickly.",
        label: '能懂版',
        note: '清楚地从 "we" 切回了 "I"，但动词 made/agree 偏基础。'
      },
      natural: {
        en: "Specifically, I created a clear comparison table covering cost and safety, which helped the team agree fast.",
        label: '自然版',
        note: '补充了比较维度（cost and safety），信息量更饱满。'
      },
      native: {
        en: "Specifically, I built a comparison matrix across cost, risk, and timeline, which got everyone aligned within an hour.",
        label: '地道版',
        note: '"built a comparison matrix" 和 "got everyone aligned" 干练又具领导力。'
      }
    },
    diffPoints: [
      '词汇升级：made a table → built a comparison matrix；agree → got everyone aligned。',
      '结果量化：quickly → within an hour（给出具体时间更可信）。'
    ]
  },
  {
    id: 'up-int-3',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    scene: '优缺点剖析 · 可指导性',
    zhIntent: '我很乐意听取别人的批评建议，并快速改进自己。',
    hintKeywords: ['constructive feedback', 'open to', 'improve'],
    tiers: {
      basic: {
        en: "I am happy to listen to other people's bad comments and fix myself quickly.",
        label: '能懂版',
        note: '"bad comments" 和 "fix myself" 容易显得别扭或负面。'
      },
      natural: {
        en: "I'm very open to constructive feedback and try to act on it quickly.",
        label: '自然版',
        note: '用 constructive feedback（建设性反馈）和 act on it（付诸行动）非常加分。'
      },
      native: {
        en: "I genuinely welcome constructive criticism—I prefer to ask clarifying questions and turn feedback into concrete action right away.",
        label: '地道版',
        note: '完整展示了高情商职场闭环：欢迎建议 → 提问对齐 → 立刻落地改进。'
      }
    },
    diffPoints: [
      '消极词替换：bad comments → constructive feedback/criticism。',
      '落地表达：fix myself → act on it → turn feedback into concrete action。'
    ]
  },
  {
    id: 'up-int-4',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    scene: '薪资期望 · 得体回应',
    zhIntent: '关于薪资我对合理范围持开放态度，更看重整体福利和成长机会。',
    hintKeywords: ['flexible', 'total compensation', 'growth opportunities'],
    tiers: {
      basic: {
        en: "For salary, I am okay with a fair number. I care more about learning and benefits.",
        label: '能懂版',
        note: '态度不错，但 "a fair number" 和 "I care more about" 太口语化。'
      },
      natural: {
        en: "I'm flexible on the base salary as long as it's fair, and I also value the overall benefits and learning opportunities.",
        label: '自然版',
        note: '准确区分了 base salary（底薪）与 overall benefits（综合福利）。'
      },
      native: {
        en: "I evaluate offers by the total compensation package—including relocation support and long-term growth—so I'm definitely open to discussing a fair range.",
        label: '地道版',
        note: '"total compensation package" 是薪资谈判的标准专业词汇。'
      }
    },
    diffPoints: [
      '职场词汇：salary → base salary / total compensation package（总包）。',
      '谈判姿态：I am okay with → I’m definitely open to discussing（显得不卑不亢）。'
    ]
  },
  {
    id: 'up-int-5',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    scene: '为什么出国 · 内驱力',
    zhIntent: '我想走出舒适圈，在多元文化的国际团队里锻炼自己。',
    hintKeywords: ['comfort zone', 'diverse team', 'cross-cultural'],
    tiers: {
      basic: {
        en: "I want to leave my comfort zone and practice myself in a team with people from many countries.",
        label: '能懂版',
        note: '"practice myself" 是典型中式直译（英文不能这样搭配）。'
      },
      natural: {
        en: "I'm eager to step out of my comfort zone and challenge myself in an international, diverse team.",
        label: '自然版',
        note: '固定短语 step out of my comfort zone + challenge myself 自然准确。'
      },
      native: {
        en: "Thriving in a cross-cultural environment pushes me out of my comfort zone and sharpens how I solve problems with diverse perspectives.",
        label: '地道版',
        note: '把“个人想锻炼”升华成“多元视角能提升解决问题的质量”，格局更大。'
      }
    },
    diffPoints: [
      '消除中式搭配：practice myself（错误）→ challenge myself / grow my skills。',
      '句式升级：I want to... → Thriving in a cross-cultural environment pushes me...（动名词作主语）。'
    ]
  },
  {
    id: 'up-int-6',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    scene: '面试收尾 · 致谢期待',
    zhIntent: '非常感谢您今天的时间，我期待收到后续的好消息。',
    hintKeywords: ['thank you', 'look forward to', 'hearing from you'],
    tiers: {
      basic: {
        en: "Thank you for your time today. I look forward to hear your good news.",
        label: '能懂版',
        note: '存在高频错误！look forward to 后面必须接 V-ing，不是原形 hear。'
      },
      natural: {
        en: "Thank you so much for your time today. I look forward to hearing from you about the next steps.",
        label: '自然版',
        note: '修正了 hearing from you，并用 next steps 替代略显急切的 good news。'
      },
      native: {
        en: "I really appreciate the thoughtful conversation today—I'm excited about the role and look forward to hearing about the next steps!",
        label: '地道版',
        note: '用 appreciate the conversation + excited about the role，真诚热情不套路。'
      }
    },
    diffPoints: [
      '避开语法坑：look forward to hear（错）→ look forward to hearing（介词 to + V-ing）。',
      '表达得体：good news → the next steps（更符合海外招聘礼仪）。'
    ]
  },

  // --- 出国生活实战（6题） ---
  {
    id: 'up-life-1',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    scene: '看病急诊 · 医保报销',
    zhIntent: '请问能给我一张明细发票吗？我要交回医保公司报销。',
    hintKeywords: ['itemized receipt', 'insurance claim', 'reimburse'],
    tiers: {
      basic: {
        en: "Can you give me a detailed bill? I need to send it to my insurance company to get money back.",
        label: '能懂版',
        note: '前台能听懂，但 "detailed bill" 不如医疗报销专词精确。'
      },
      natural: {
        en: "Could I get an itemized receipt so I can submit it to my health insurance for reimbursement?",
        label: '自然版',
        note: 'itemized receipt + reimbursement 是海外看病报销黄金搭档。'
      },
      native: {
        en: "Would you mind printing an itemized receipt with the diagnosis code? I'll need it to file my insurance claim online.",
        label: '地道版',
        note: '顺口补上 diagnosis code（诊断编码），一次拿全材料不跑第二趟！'
      }
    },
    diffPoints: [
      '专词替换：detailed bill → itemized receipt；get money back → reimbursement / file a claim。',
      '礼貌度：Can you give me → Could I get → Would you mind printing...。'
    ]
  },
  {
    id: 'up-life-2',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    scene: '海外修车 · 防坑报价',
    zhIntent: '在开始修任何东西之前，请先打电话给我一份书面报价。',
    hintKeywords: ['written estimate', 'before proceeding', 'approval'],
    tiers: {
      basic: {
        en: "Before you fix anything, please call me and tell me the price on paper first.",
        label: '能懂版',
        note: '意思没问题，但 "price on paper" 显得有些啰嗦。'
      },
      natural: {
        en: "Please give me a call with a written estimate before you start any repair work.",
        label: '自然版',
        note: 'written estimate（书面估价/报价单）简单标准，汽修店一听就懂。'
      },
      native: {
        en: "Please text or call me with a breakdown quote covering parts and labor before proceeding beyond the diagnostic check.",
        label: '地道版',
        note: '点明 parts and labor（配件+工时）以及 beyond the diagnostic check，彻底杜绝隐形加项。'
      }
    },
    diffPoints: [
      '词汇精炼：price on paper → written estimate → breakdown quote (parts and labor)。',
      '边界清晰：fix anything → proceeding beyond the diagnostic check。'
    ]
  },
  {
    id: 'up-life-3',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    scene: '合租沟通 · 委婉立规',
    zhIntent: '工作日晚上 11 点后能不能保持安静，这样我好睡个觉？',
    hintKeywords: ['weeknights', 'quiet hours', 'heads-up'],
    tiers: {
      basic: {
        en: "Can you be quiet after 11 PM on work days? Because I need to sleep.",
        label: '能懂版',
        note: '语气略像指令或抱怨，室友听完容易有点尴尬。'
      },
      natural: {
        en: "Could we set quiet hours after 11 PM on weeknights so I can get some decent sleep?",
        label: '自然版',
        note: '把 "you" 换成 "we"，冲突感瞬间降一半！'
      },
      native: {
        en: "How about we meet halfway and keep quiet hours after 11 PM on weeknights, with a quick heads-up if guests stay late?",
        label: '地道版',
        note: 'meet halfway（各退一步）+ quick heads-up（提前打招呼），既立边界又保和气。'
      }
    },
    diffPoints: [
      '人称柔化：Can you be quiet（指责感）→ Could we set / How about we meet halfway（共同约定）。',
      '生活词汇：work days → weeknights；decent sleep（睡个好觉）很地道。'
    ]
  },
  {
    id: 'up-life-4',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    scene: '租房看房 · 确认费用',
    zhIntent: '请问房租里包含水电网费吗，还是需要我自己另外交？',
    hintKeywords: ['utilities', 'included', 'separately'],
    tiers: {
      basic: {
        en: "Does the rent have water, power, and Wi-Fi inside, or do I pay myself?",
        label: '能懂版',
        note: '能听懂，"have ... inside" 偏中式直译。'
      },
      natural: {
        en: "Are utilities like water, electricity, and Wi-Fi included in the rent, or billed separately?",
        label: '自然版',
        note: '固定搭配 be included in the rent / billed separately。'
      },
      native: {
        en: "Just to budget accurately, are all utilities included in the monthly rent, or would I need to set up separate accounts?",
        label: '地道版',
        note: '加上动机 "Just to budget accurately"（为了准确做预算）并问清是否要自己开户，非常老练。'
      }
    },
    diffPoints: [
      '词汇概括：water, power, and Wi-Fi → utilities（水电燃气等公用事业费）。',
      '结构升级：have ... inside → be included in / billed separately / set up separate accounts。'
    ]
  },
  {
    id: 'up-life-5',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    scene: '工作签证 · 补交材料',
    zhIntent: '我应该在网上上传这份翻译件，还是把原件邮寄过去？',
    hintKeywords: ['upload', 'certified translation', 'original'],
    tiers: {
      basic: {
        en: "Should I put this translation on the website, or send the real paper by post?",
        label: '能懂版',
        note: '"put on the website" 和 "real paper" 偏儿童化表达。'
      },
      natural: {
        en: "Could you confirm whether I should upload the certified translation online or mail the original copy?",
        label: '自然版',
        note: '清晰准确使用 upload / mail the original copy。'
      },
      native: {
        en: "Just to be sure I follow the right process, should I upload a scanned PDF via the portal, or send over the certified original?",
        label: '地道版',
        note: 'visa portal（申报系统）+ scanned PDF 非常契合领事馆与学校真实办事语境。'
      }
    },
    diffPoints: [
      '表达精准：real paper → original copy / certified original；website → the portal。',
      '礼貌确认：Just to be sure I follow the right process 是防出错神器。'
    ]
  },
  {
    id: 'up-life-6',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    scene: '餐厅点餐 · 礼貌改配菜',
    zhIntent: '我想点一份烤三文鱼，能不能把薯条换成沙拉？',
    hintKeywords: ['grilled salmon', 'instead of', 'side salad'],
    tiers: {
      basic: {
        en: "I want the grilled salmon, and please change the fries to a salad.",
        label: '能懂版',
        note: '英语里直接说 "I want" 在餐厅点单略显生硬。'
      },
      natural: {
        en: "Could I get the grilled salmon with a side salad instead of fries, please?",
        label: '自然版',
        note: '母语餐厅点餐最地道百搭句式："Could I get... with... instead of..."。'
      },
      native: {
        en: "I'd love to go with the grilled salmon—would it be possible to swap out the fries for a side salad?",
        label: '地道版',
        note: '"go with"（选这道菜）和 "swap out A for B"（把A换成B）超级自然流畅。'
      }
    },
    diffPoints: [
      '礼貌点单：I want → Could I get → I’d love to go with。',
      '替换动词：change A to B → A instead of B / swap out A for B。'
    ]
  }
];

/**
 * 本地评估用户草稿并给出当前档位点评 + 三档标准升级
 */
export function evaluateExpressionUpgradeLocally(item, userDraft) {
  const draft = String(userDraft || '').trim();
  const analysis = analyzeUserAnswerLocally(draft, null, 0);
  const lowerDraft = draft.toLowerCase();

  // 简单估测用户草稿接近哪个档位
  let draftTier = '能懂版';
  const wordCount = draft.split(/\s+/).filter(Boolean).length;

  const nativeHints = /\b(overrides|authority|ownership|escalat|matrix|aligned|compensation|itemized|reimburse|breakdown|halfway|swap out|thriving|repeat back)\b/i;
  const naturalHints = /\b(could i|would you|currently|majoring|responsible for|behind schedule|comfortable|double-check|constructive|flexible|included|separately|instead of|look forward to hearing)\b/i;

  if (analysis.corrections.length === 0 && nativeHints.test(lowerDraft) && wordCount >= 9) {
    draftTier = '地道版';
  } else if (analysis.corrections.length === 0 && (naturalHints.test(lowerDraft) || wordCount >= 12)) {
    draftTier = '自然版';
  }

  let draftComment = '';
  if (analysis.corrections.length > 0) {
    draftComment = `你的意思基本传达清楚了，不过有 ${analysis.corrections.length} 处语法/中式搭配小瑕疵（如「${analysis.corrections[0].original}」→「${analysis.corrections[0].corrected}」）。对比下方三档说法，重点把标出的固定搭配记下来！`;
  } else if (draftTier === '地道版') {
    draftComment = '厉害！你的版本已经接近 Lv.3 地道表达水平，用词精准自然，完全可以直接在真实面试或海外生活里脱口而出！';
  } else if (draftTier === '自然版') {
    draftComment = '很棒！你的版本语法准确、自然得体（已达到 Lv.2 自然版）。想进一步冲刺高分面试官印象分，可以吸收下面 Lv.3 地道版里的升级动词或句式！';
  } else {
    draftComment = '开局很稳，核心意思能听懂（Lv.1 能懂版）！试着对照下面 Lv.2 和 Lv.3，把基础动词和直译短语换成更地道的固定搭配。';
  }

  // 若是自由命题（无内置题），构建通用三档兜底
  if (!item) {
    const basicEn = draft || "I want to say that clearly.";
    const polished =
      analysis.betterExpressions?.[0]?.text ||
      (basicEn[0].toUpperCase() + basicEn.slice(1).replace(/([^.?!])$/, '$1.'));
    return {
      draftComment:
        analysis.corrections.length > 0
          ? draftComment
          : '演示模式下已为你完成基础语法检查与润色！在设置页填入 DeepSeek Key 后，自由命题可获得 AI 定制的母语级三档升级与深度解析。',
      draftTier,
      corrections: analysis.corrections,
      tiers: {
        basic: { en: basicEn, label: '能懂版', note: '你当前的原始表达（可先确保主谓宾完整清楚）。' },
        natural: { en: polished, label: '自然版', note: '修正语法与标点后的顺畅自然版本。' },
        native: {
          en: polished.replace(/^I want to /i, "I'd love to ").replace(/^Can you /i, 'Could you please '),
          label: '地道版',
          note: '演示模式基础礼貌升级（配置 DeepSeek API Key 可生成真正语境化的母语高分改写）。'
        }
      },
      diffPoints: [
        '优先消除语法硬伤和中式直译（如介词搭配与名词单复数）。',
        '日常与面试中用 Could / Would / I’d love to 代替生硬的 Can you / I want，瞬间拉升好感度。'
      ],
      isDemo: true
    };
  }

  return {
    draftComment,
    draftTier,
    corrections: analysis.corrections,
    tiers: item.tiers,
    diffPoints: item.diffPoints,
    isDemo: true
  };
}

// ==================== 2. 听力跟读（文字版）题库与比对算法 ====================

export const DICTATION_BANK = [
  // 矿业/工程 (8句)
  {
    id: 'dic-m1',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    difficulty: 'easy',
    en: 'I am a junior majoring in mining engineering.',
    zh: '我是一名主修采矿工程的大三学生。',
    tip: '注意听 mining 而不是 mine，majoring in 连读很快。',
    focusWords: ['junior', 'majoring', 'mining engineering']
  },
  {
    id: 'dic-m2',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    difficulty: 'easy',
    en: 'Safety always comes first on every shift.',
    zh: '每个班次安全永远是第一位的。',
    tip: '注意 comes 的第三人称单数 -s 发音与 shift 末尾的 t。',
    focusWords: ['safety', 'comes first', 'shift']
  },
  {
    id: 'dic-m3',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    difficulty: 'normal',
    en: 'Please double-check your gas detector and hard hat before going underground.',
    zh: '下井前请再次检查你的气体检测仪和安全帽。',
    tip: 'double-check 可写成连字符或两个词；underground 重音在后。',
    focusWords: ['detector', 'hard hat', 'underground']
  },
  {
    id: 'dic-m4',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    difficulty: 'normal',
    en: 'Good mine ventilation keeps dust and harmful gas levels under control.',
    zh: '良好的矿井通风能把粉尘和有害气体浓度控制在安全范围。',
    tip: 'ventilation 音节较多（ven-ti-la-tion），可慢速 0.75x 再听一遍。',
    focusWords: ['ventilation', 'harmful', 'under control']
  },
  {
    id: 'dic-m5',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    difficulty: 'normal',
    en: 'During my internship, I was responsible for logging daily drilling records.',
    zh: '实习期间，我负责记录日常钻孔台账。',
    tip: '留意介词 for 与双写 g 的 logging。',
    focusWords: ['internship', 'responsible for', 'drilling']
  },
  {
    id: 'dic-m6',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    difficulty: 'challenge',
    en: 'We spotted an anomaly in the slope monitoring readings and escalated it right away.',
    zh: '我们在边坡监测读数中发现异常并立刻向上级汇报。',
    tip: '挑战高频词：anomaly（异常）、escalated（升级上报，注意 -ed 读音）。',
    focusWords: ['anomaly', 'monitoring', 'escalated']
  },
  {
    id: 'dic-m7',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    difficulty: 'normal',
    en: 'Clear shift handover notes help prevent delays and safety blind spots.',
    zh: '清晰的交接班记录能避免延误和安全盲区。',
    tip: 'handover 是合成词，blind spots 表示盲区。',
    focusWords: ['handover', 'prevent', 'blind spots']
  },
  {
    id: 'dic-m8',
    category: 'mining',
    categoryLabel: '⛏️ 矿业工程',
    difficulty: 'challenge',
    en: 'Every worker has Stop Work Authority if an unsafe condition appears.',
    zh: '一旦出现不安全状况，每位员工都有权叫停作业。',
    tip: '留意 authority 拼写（au-tho-ri-ty）和 condition。',
    focusWords: ['authority', 'unsafe', 'condition']
  },

  // 英文面试 (8句)
  {
    id: 'dic-i1',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    difficulty: 'easy',
    en: 'Could you tell me a little bit about yourself?',
    zh: '你能简单介绍一下你自己吗？',
    tip: 'little bit 常连读，注意句末问号不影响拼写比对。',
    focusWords: ['could you', 'little bit', 'yourself']
  },
  {
    id: 'dic-i2',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    difficulty: 'easy',
    en: 'I look forward to hearing from you soon.',
    zh: '我期待很快收到你的回复。',
    tip: '注意 hearing 不要漏掉 -ing。',
    focusWords: ['look forward to', 'hearing']
  },
  {
    id: 'dic-i3',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    difficulty: 'normal',
    en: 'What motivates you to pursue a career overseas?',
    zh: '是什么促使你想在海外发展职业生涯？',
    tip: '注意 pursues 的原形拼写 pursue 和 overseas 的末尾 -s。',
    focusWords: ['motivates', 'pursue', 'overseas']
  },
  {
    id: 'dic-i4',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    difficulty: 'normal',
    en: 'I am flexible depending on the overall benefits package.',
    zh: '只要综合福利合理，我对薪资是可以灵活协商的。',
    tip: 'flexible 与 package 都是面试常拼错词，留意拼写。',
    focusWords: ['flexible', 'overall', 'package']
  },
  {
    id: 'dic-i5',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    difficulty: 'normal',
    en: 'We reviewed the data together to find common ground quickly.',
    zh: '我们一起复盘数据，很快找到了共识。',
    tip: '注意 reviewed 的过去式 -ed 与 common 双写 m。',
    focusWords: ['reviewed', 'common ground']
  },
  {
    id: 'dic-i6',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    difficulty: 'challenge',
    en: 'What does success look like for a graduate in the first ninety days?',
    zh: '对于校招生来说，入职前九十天做到什么算成功？',
    tip: 'ninety 也可写为 90，这里练习拼写 ninety（别漏掉 e）。',
    focusWords: ['success', 'graduate', 'ninety']
  },
  {
    id: 'dic-i7',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    difficulty: 'normal',
    en: 'My teammates describe me as reliable and detail-oriented.',
    zh: '我的队友评价我靠谱且注重细节。',
    tip: '留意 describe、reliable 和 oriented 的元音拼写。',
    focusWords: ['teammates', 'reliable', 'oriented']
  },
  {
    id: 'dic-i8',
    category: 'interview',
    categoryLabel: '💼 面试高频',
    difficulty: 'challenge',
    en: 'Do you provide work visa sponsorship for international hires?',
    zh: '你们为国际录用人员提供工作签证担保吗？',
    tip: 'sponsorship（担保）与 international 注意别漏字母。',
    focusWords: ['sponsorship', 'international', 'hires']
  },

  // 出国生活 (8句)
  {
    id: 'dic-l1',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    difficulty: 'easy',
    en: 'Are utilities included in the monthly rent?',
    zh: '水电燃气等杂费包含在月租里了吗？',
    tip: 'utilities 听起来像 you-ti-li-ties，记得复数 -ies。',
    focusWords: ['utilities', 'included', 'monthly']
  },
  {
    id: 'dic-l2',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    difficulty: 'easy',
    en: 'Could I get a side salad instead of fries, please?',
    zh: '能帮我把薯条换成配菜沙拉吗？',
    tip: 'instead of 连读极快，听起来像 in-stead-ov。',
    focusWords: ['side salad', 'instead of', 'fries']
  },
  {
    id: 'dic-l3',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    difficulty: 'normal',
    en: 'Should I take these tablets after meals or on an empty stomach?',
    zh: '这些药片我应该饭后吃还是空腹吃？',
    tip: '注意 stomach 的 ch 发 /k/ 音，别拼成 stomack。',
    focusWords: ['tablets', 'empty', 'stomach']
  },
  {
    id: 'dic-l4',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    difficulty: 'normal',
    en: 'Please send me a written estimate before starting any repair work.',
    zh: '在开始任何维修前，请先发我一份书面报价。',
    tip: 'written 双写 t，estimate 末尾是 ate。',
    focusWords: ['written', 'estimate', 'repair']
  },
  {
    id: 'dic-l5',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    difficulty: 'normal',
    en: 'Could I get an itemized receipt to submit to my health insurance?',
    zh: '能给我一张明细收据吗？我要交去医保报销。',
    tip: 'receipt 中间的 p 不发音！千万别漏写。',
    focusWords: ['itemized', 'receipt', 'insurance']
  },
  {
    id: 'dic-l6',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    difficulty: 'challenge',
    en: 'You will need a certified English translation of your official transcript.',
    zh: '你需要准备正式成绩单的认证英文翻译件。',
    tip: 'certified、translation 和 transcript 都是签证高频必考词。',
    focusWords: ['certified', 'translation', 'transcript']
  },
  {
    id: 'dic-l7',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    difficulty: 'normal',
    en: 'How about we meet halfway and set quiet hours after eleven?',
    zh: '我们各退一步，把晚上十一点后设为安静时段怎么样？',
    tip: 'meet halfway 表示折中，quiet 不要写成 quite。',
    focusWords: ['halfway', 'quiet', 'eleven']
  },
  {
    id: 'dic-l8',
    category: 'life',
    categoryLabel: '✈️ 出国生活',
    difficulty: 'easy',
    en: 'Excuse me, which aisle is the fresh milk in?',
    zh: '不好意思，请问鲜牛奶在哪个货架通道？',
    tip: 'aisle 中的 s 不发音，读作 /aɪl/，别拼成 isle。',
    focusWords: ['excuse me', 'aisle', 'fresh']
  }
];

function tokenizeForDiff(str) {
  return String(str || '')
    .replace(/[’‘]/g, "'")
    .replace(/[-–—]/g, ' ')
    .replace(/[^\w\s']/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function levenshteinDistance(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

/**
 * 纯函数：基于 LCS + Levenshtein 拼写容错对听写文本做逐词精准比对
 */
export function diffDictation(referenceText, userText) {
  const refTokens = tokenizeForDiff(referenceText);
  const usrTokens = tokenizeForDiff(userText);
  const refLow = refTokens.map((w) => w.toLowerCase());
  const usrLow = usrTokens.map((w) => w.toLowerCase());

  const m = refLow.length;
  const n = usrLow.length;
  if (m === 0) {
    return {
      accuracy: 0,
      tokens: [],
      matchedCount: 0,
      totalExpected: 0,
      typoList: [],
      missingList: [],
      extraList: []
    };
  }

  // LCS 动态规划表
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (refLow[i] === usrLow[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const rawOps = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (refLow[i] === usrLow[j]) {
      rawOps.push({ status: 'correct', expected: refTokens[i], actual: usrTokens[j] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rawOps.push({ status: 'missing', expected: refTokens[i], actual: '' });
      i++;
    } else {
      rawOps.push({ status: 'extra', expected: '', actual: usrTokens[j] });
      j++;
    }
  }
  while (i < m) {
    rawOps.push({ status: 'missing', expected: refTokens[i], actual: '' });
    i++;
  }
  while (j < n) {
    rawOps.push({ status: 'extra', expected: '', actual: usrTokens[j] });
    j++;
  }

  // 合并相邻的 missing + extra：若编辑距离小则识别为拼写接近 (typo)
  const tokens = [];
  for (let k = 0; k < rawOps.length; k++) {
    const cur = rawOps[k];
    const nxt = rawOps[k + 1];
    if (
      cur &&
      nxt &&
      ((cur.status === 'missing' && nxt.status === 'extra') ||
        (cur.status === 'extra' && nxt.status === 'missing'))
    ) {
      const exp = cur.status === 'missing' ? cur.expected : nxt.expected;
      const act = cur.status === 'extra' ? cur.actual : nxt.actual;
      const dist = levenshteinDistance(exp.toLowerCase(), act.toLowerCase());
      const maxAllowed = Math.min(exp.length, act.length) >= 6 ? 2 : 1;
      if (Math.min(exp.length, act.length) >= 3 && dist <= maxAllowed) {
        tokens.push({ status: 'typo', expected: exp, actual: act });
        k++;
        continue;
      }
      // 距离较大也按 expected 缺失 + actual 多出呈现，保持易读顺序
      tokens.push({ status: 'missing', expected: exp, actual: '' });
      tokens.push({ status: 'extra', expected: '', actual: act });
      k++;
      continue;
    }
    tokens.push(cur);
  }

  let matchedCount = 0;
  let typoCount = 0;
  const typoList = [];
  const missingList = [];
  const extraList = [];

  tokens.forEach((t) => {
    if (t.status === 'correct') matchedCount++;
    else if (t.status === 'typo') {
      typoCount++;
      typoList.push({ expected: t.expected, actual: t.actual });
    } else if (t.status === 'missing') missingList.push(t.expected);
    else if (t.status === 'extra') extraList.push(t.actual);
  });

  // 拼写接近计 0.5 分，多打词轻度扣分
  const rawScore = ((matchedCount + typoCount * 0.5) / m) * 100 - Math.min(10, extraList.length * 2);
  const accuracy = Math.max(0, Math.min(100, Math.round(rawScore)));

  return {
    accuracy,
    tokens,
    matchedCount,
    totalExpected: m,
    typoList,
    missingList,
    extraList
  };
}

// ==================== 3. 错题艾宾浩斯同类新题库与检验器 ====================

export const MISTAKE_DRILL_BANK = {
  '中式英语': [
    {
      id: 'dr-cl-1',
      type: '中式英语',
      promptZh: '用英文表达：「我非常欣赏你们矿山团队对安全的重视。」（提醒：避免 very appreciate！）',
      trapHint: '不要用 very 直接修饰动词 appreciate / like / enjoy',
      badPatternRegex: /\bvery\s+(like|love|enjoy|appreciate|want|agree|prefer)\b/i,
      expectedKeywordRegex: /\b(really|truly|greatly|deeply)\s+(appreciate|value|admire|like|enjoy)\b|\bappreciate\b.*\bvery\s+much\b/i,
      modelAnswer: "I really appreciate your mine team's strong focus on safety.",
      explanation: '修饰动词要用 really / truly / greatly，或者把 very much 放在宾语后面。'
    },
    {
      id: 'dr-cl-2',
      type: '中式英语',
      promptZh: '用英文表达：「虽然夜班很累，但我会保证白天睡够觉。」（提醒：不要同时写 although 和 but！）',
      trapHint: 'although 和 but 在英文同一句里只能留一个',
      badPatternRegex: /\balthough\b[^.?!]+,\s*but\b|\bbecause\b[^.?!]+,\s*so\b/i,
      expectedKeywordRegex: /\b(although|though|even\s+though|but)\b/i,
      modelAnswer: "Although night shifts are tiring, I make sure to get enough sleep during the day.",
      explanation: '英文复合句不许连用 although...but 或 because...so，二选一即可。'
    },
    {
      id: 'dr-cl-3',
      type: '中式英语',
      promptZh: '用英文表达：「我主修采矿工程，下井前都会戴好安全帽。」（注意两处矿业专属表达）',
      trapHint: '采矿工程 ≠ mine engineering；安全帽 ≠ safety hat',
      badPatternRegex: /\bmine\s+engineering\b|\bsafety\s+hat\b/i,
      expectedKeywordRegex: /\bmining\s+engineering\b|\bhard\s+hat\b/i,
      modelAnswer: "I major in mining engineering and always wear a hard hat before going underground.",
      explanation: '采矿工程固定说 mining engineering，矿山安全帽地道称呼是 hard hat。'
    },
    {
      id: 'dr-cl-4',
      type: '中式英语',
      promptZh: '用英文表达：「医生让我饭后吃药，睡前记得关灯。」（注意“吃药”和“关灯”动词）',
      trapHint: '吃药不用 eat；关灯/电器不用 close',
      badPatternRegex: /\beat\s+(the\s+|some\s+)?(medicine|pills|tablets)\b|\bclose\s+the\s+light/i,
      expectedKeywordRegex: /\btake\b.*\b(medicine|pills|tablets)\b|\bturn\s+off\b.*\blight/i,
      modelAnswer: "The doctor told me to take the medicine after meals and turn off the light before sleeping.",
      explanation: '英文“吃药”用 take，“开/关灯或电器”用 turn on / turn off。'
    }
  ],
  '介词': [
    {
      id: 'dr-pr-1',
      type: '介词',
      promptZh: '用英文表达：「实习期间我负责整理钻爆日志。」（检查 responsible 后的介词）',
      trapHint: '“负责……”固定用 responsible for，绝不是 of',
      badPatternRegex: /\bresponsible\s+of\b|\bin\s+charge\s+for\b/i,
      expectedKeywordRegex: /\b(responsible\s+for|in\s+charge\s+of)\b/i,
      modelAnswer: "During my internship, I was responsible for organizing daily drilling logs.",
      explanation: '记住口诀：be responsible FOR，be in charge OF。'
    },
    {
      id: 'dr-pr-2',
      type: '介词',
      promptZh: '用英文表达：「我们明天早上可以讨论一下租房合同吗？」（检查 discuss 后要不要加 about）',
      trapHint: 'discuss / mention / contact 作动词后面直接接宾语',
      badPatternRegex: /\b(discuss|mention|contact)\s+(about|with)\b/i,
      expectedKeywordRegex: /\bdiscuss\b/i,
      modelAnswer: "Could we discuss the lease agreement tomorrow morning?",
      explanation: 'discuss 是及物动词，自带“关于”的含义，直接说 discuss the lease。'
    },
    {
      id: 'dr-pr-3',
      type: '介词',
      promptZh: '用英文表达：「我正在申请海外矿业公司的工作签证。」（检查 apply 后的介词）',
      trapHint: '申请工作/签证/项目必须说 apply for',
      badPatternRegex: /\bapply\s+(a\s+|the\s+|my\s+)?(visa|work\s+visa|job|position|internship)\b/i,
      expectedKeywordRegex: /\bapply(ing)?\s+for\b/i,
      modelAnswer: "I'm applying for a work visa with an overseas mining company.",
      explanation: 'apply 表示“申请”时是不及物动词，后面要接介词 for。'
    }
  ],
  '时态': [
    {
      id: 'dr-ts-1',
      type: '时态',
      promptZh: '用英文表达：「我去年没有去那个露天矿实习。」（检查 didn’t 后的动词形式）',
      trapHint: '助动词 did / didn’t 后面必须接动词原形！',
      badPatternRegex: /\b(didn't|did\s+not)\s+(went|took|saw|made|had|came|got|ran)\b/i,
      expectedKeywordRegex: /\b(didn't|did\s+not)\s+(go|join|take|have|visit|do)\b/i,
      modelAnswer: "I didn't go to that open-pit mine for an internship last year.",
      explanation: 'did / didn’t 已经体现了过去时，后面的实义动词必须还原成原形（如 go）。'
    },
    {
      id: 'dr-ts-2',
      type: '时态',
      promptZh: '用英文表达：「我上周完成了岩石力学课程报告。」（有明确过去时间 last week）',
      trapHint: '有 last week / yesterday 时不要用 have finished',
      badPatternRegex: /\bI\s+have\s+(finished|graduated|started|worked|completed)\b.*\b(yesterday|last\s+week|last\s+year|ago)\b/i,
      expectedKeywordRegex: /\b(finished|completed|submitted)\b.*\b(last\s+week|yesterday)\b/i,
      modelAnswer: "I finished my rock mechanics report last week.",
      explanation: '句中有明确的过去时间状语（last week），应使用一般过去时而不是现在完成时。'
    },
    {
      id: 'dr-ts-3',
      type: '时态',
      promptZh: '用英文表达：「我期待收到你们团队的下一轮通知。」（检查 look forward to 后的动词）',
      trapHint: 'look forward to 中的 to 是介词，后接 V-ing',
      badPatternRegex: /\blook\s+forward\s+to\s+(hear|see|meet|work|join|get|receive)\b/i,
      expectedKeywordRegex: /\blooking?\s+forward\s+to\s+\w+ing\b/i,
      modelAnswer: "I look forward to hearing from your team about the next round.",
      explanation: '务必形成肌肉记忆：look forward to + hearing / working / joining。'
    }
  ],
  '语法': [
    {
      id: 'dr-gr-1',
      type: '语法',
      promptZh: '用英文表达：「我完全同意安全永远高于生产进度。」（注意 agree 前能不能加 am）',
      trapHint: 'agree 是实义动词，不能说 I am agree',
      badPatternRegex: /\b(I\s+am|I'm)\s+(not\s+)?agree\b/i,
      expectedKeywordRegex: /\bI\s+(totally\s+|completely\s+|strongly\s+)?agree\b/i,
      modelAnswer: "I completely agree that safety always overrides production targets.",
      explanation: 'agree 不是形容词，前面不加 be 动词，直接说 I agree / I don’t agree。'
    },
    {
      id: 'dr-gr-2',
      type: '语法',
      promptZh: '用英文表达：「用图表展示数据比纯文字清楚得多。」（检查比较级有没有重叠）',
      trapHint: '不要写 more clearer / more better，用 much + 比较级',
      badPatternRegex: /\bmore\s+(better|clearer|easier|faster|higher|cheaper)\b/i,
      expectedKeywordRegex: /\b(much|way|far)\s+(clearer|better|easier)\b|\bmore\s+clear\b/i,
      modelAnswer: "Showing data in a chart is much clearer than plain text.",
      explanation: '双音节/单音节比较级词尾已有 -er，不可再叠加 more；想加重语气用 much。'
    },
    {
      id: 'dr-gr-3',
      type: '语法',
      promptZh: '用英文表达：「我昨天把车送去修了刹车。」（注意单数可数名词前的限定词）',
      trapHint: 'repair / fix 后面的单数名词 car/brake 需要加 my/the/a',
      badPatternRegex: /\b(repair|fix|repaired|fixed)\s+(car|brake|engine|leak)\b/i,
      expectedKeywordRegex: /\b(my|the)\s+(car|brakes?)\b/i,
      modelAnswer: "I took my car to the shop yesterday to fix the brakes.",
      explanation: '英语单数可数名词不能“裸奔”，需搭配 my / the / a 等限定词。'
    }
  ],
  '单复数': [
    {
      id: 'dr-pl-1',
      type: '单复数',
      promptZh: '用英文表达：「感谢您给了我这些有用的建议和信息。」（注意不可数名词）',
      trapHint: 'advice / information / equipment 永远不加 -s！',
      badPatternRegex: /\b(advices|informations|equipments|furnitures|knowledges|feedbacks)\b/i,
      expectedKeywordRegex: /\b(advice|information|feedback)\b/i,
      modelAnswer: "Thank you for giving me such useful advice and information.",
      explanation: 'advice、information、equipment、feedback 都是不可数名词，不能加复数 -s。'
    },
    {
      id: 'dr-pl-2',
      type: '单复数',
      promptZh: '用英文表达：「我每天早上都会核对井下安全清单。」（检查 every 后的单复数）',
      trapHint: 'every 后面接单数可数名词（every day / every shift）',
      badPatternRegex: /\bevery\s+(days|mornings|shifts|weeks|months|years)\b/i,
      expectedKeywordRegex: /\bevery\s+(day|morning|shift)\b/i,
      modelAnswer: "I check the underground safety checklist every morning.",
      explanation: 'every 修饰单数名词：every morning / every day / every shift。'
    },
    {
      id: 'dr-pl-3',
      type: '单复数',
      promptZh: '用英文表达：「在海外生活需要准备很多行李和装备。」（检查不可数名词与 many/much）',
      trapHint: 'luggage / equipment 不可数，用 much / a lot of，且不加 -s',
      badPatternRegex: /\b(luggages|baggages|equipments)\b|\bmany\s+(luggage|equipment|work|time|experience)\b/i,
      expectedKeywordRegex: /\b(luggage|equipment|baggage)\b/i,
      modelAnswer: "Moving abroad requires a lot of luggage and protective equipment.",
      explanation: '口语中不确定可数不可数时，用 a lot of / plenty of 最稳妥。'
    }
  ],
  '冠词': [
    {
      id: 'dr-ar-1',
      type: '冠词',
      promptZh: '用英文表达：「我是一所大学的大三学生，想找一份有用的实习。」（检查 a/an）',
      trapHint: 'university / useful 发音以辅音 /j/ 开头，用 a 不用 an',
      badPatternRegex: /\ban\s+(university|useful|unique|European)\b/i,
      expectedKeywordRegex: /\ba\s+(university|useful|unique)\b/i,
      modelAnswer: "I'm a university junior looking for a useful engineering internship.",
      explanation: '判断 a 还是 an 看读音不看字母：university 读 /ˌjuː.../，所以用 a。'
    },
    {
      id: 'dr-ar-2',
      type: '冠词',
      promptZh: '用英文表达：「我们只花了一个小时就对齐了最终方案。」（检查 hour 前的冠词）',
      trapHint: 'hour 里的 h 不发音，以元音音素开头，用 an',
      badPatternRegex: /\ba\s+(hour|honest|honor|MBA)\b/i,
      expectedKeywordRegex: /\ban\s+hour\b/i,
      modelAnswer: "It only took us an hour to align on the final plan.",
      explanation: 'an hour / an honest engineer，记住 h 不发音要用 an。'
    },
    {
      id: 'dr-ar-3',
      type: '冠词',
      promptZh: '用英文表达：「请务必提前确认一次通风系统的工作状态。」（注意特指用 the）',
      trapHint: '双方都知道的具体系统/设备前需加 the',
      badPatternRegex: /\bcheck\s+ventilation\s+system\b/i,
      expectedKeywordRegex: /\bthe\s+(ventilation|system|airflow|equipment)\b/i,
      modelAnswer: "Please make sure to double-check the ventilation system in advance.",
      explanation: '指代现场特定的某套设备或系统时，前面记得加上定冠词 the。'
    }
  ],
  '表达优化': [
    {
      id: 'dr-op-1',
      type: '表达优化',
      promptZh: '用更地道的英文表达：「我想问问您对新工程师前 90 天的期待是什么。」',
      trapHint: '用 Could you share / what success looks like 取代 I want to ask',
      badPatternRegex: /\bI\s+want\s+to\s+ask\b/i,
      expectedKeywordRegex: /\b(could\s+you|would\s+you|success\s+look\s+like|first\s+90\s+days)\b/i,
      modelAnswer: "Could you share what success looks like for a new engineer in the first 90 days?",
      explanation: '职场反问用委婉疑问句式搭配具体时间节点，立刻拉高面试好感度。'
    },
    {
      id: 'dr-op-2',
      type: '表达优化',
      promptZh: '用更地道的英文表达：「能不能给我一份明细收据用来报销医保？」',
      trapHint: '使用 itemized receipt / insurance claim',
      badPatternRegex: /\bdetailed\s+bill\b/i,
      expectedKeywordRegex: /\b(itemized\s+receipt|reimburs|insurance\s+claim)\b/i,
      modelAnswer: "Could I get an itemized receipt to file my health insurance claim?",
      explanation: 'itemized receipt（明细发票）和 file a claim（发起理赔）是海外生活必备地道表达。'
    },
    {
      id: 'dr-op-3',
      type: '表达优化',
      promptZh: '用更地道的英文表达：「我们不如用 App 平摊每月的电费和网费吧。」',
      trapHint: '用 split the bills / utility bills，避免 split money',
      badPatternRegex: /\bsplit\s+money\b/i,
      expectedKeywordRegex: /\bsplit\s+the\s+(bills?|cost|utilities)\b/i,
      modelAnswer: "Let's use an app to split the utility bills evenly each month.",
      explanation: 'AA 平摊账单地道表达是 split the bills evenly。'
    }
  ]
};

/**
 * 为某条错题抽取一道“同类但非原句”的新题
 */
export function pickNewDrillForMistake(mistake, excludeIds = []) {
  const type = mistake?.type || '表达优化';
  const pool = MISTAKE_DRILL_BANK[type] || MISTAKE_DRILL_BANK['表达优化'];
  const origNorm = String(mistake?.original || '').toLowerCase();

  const available = pool.filter(
    (d) => !excludeIds.includes(d.id) && !d.modelAnswer.toLowerCase().includes(origNorm)
  );
  if (available.length > 0) return available[0];

  const nonExcluded = pool.filter((d) => !excludeIds.includes(d.id));
  return nonExcluded[0] || pool[0];
}

/**
 * 本地检验用户针对同类新题写下的英文回答是否真的改掉了同类毛病
 */
export function evaluateMistakeDrillLocally(drill, mistake, userAnswer) {
  const ans = String(userAnswer || '').trim();
  const words = ans.split(/\s+/).filter(Boolean);
  if (words.length < 4) {
    return {
      passed: false,
      feedback: '回答有点短啦，试着写出一个至少 4~6 词的完整英文句子再来检验吧！',
      modelAnswer: drill.modelAnswer,
      isDemo: true
    };
  }

  // 1. 直接命中该错误类型的反面雷区
  if (drill.badPatternRegex && drill.badPatternRegex.test(ans)) {
    return {
      passed: false,
      feedback: `哎呀，还是踩到了老坑！提醒：${drill.trapHint}。${drill.explanation}`,
      modelAnswer: drill.modelAnswer,
      isDemo: true
    };
  }

  // 2. 用通用语法诊断器再扫一遍，看是否还包含同类型错误
  const diag = analyzeUserAnswerLocally(ans, null, 0);
  const sameTypeErr = diag.corrections.find((c) => c.type === drill.type);
  if (sameTypeErr) {
    return {
      passed: false,
      feedback: `句中仍检测到「${sameTypeErr.type}」问题：${sameTypeErr.original} → ${sameTypeErr.corrected}。再改一次试试！`,
      modelAnswer: drill.modelAnswer,
      isDemo: true
    };
  }

  // 3. 若未踩雷且语法通过，给予通过肯定（如未命中关键词但无语法错误也友好鼓励）
  const hitTarget = drill.expectedKeywordRegex ? drill.expectedKeywordRegex.test(ans) : true;
  if (!hitTarget && diag.corrections.length > 0) {
    return {
      passed: false,
      feedback: `方向不错，但句中还有小错误（${diag.corrections[0].original} → ${diag.corrections[0].corrected}），对照提示再试一次吧！`,
      modelAnswer: drill.modelAnswer,
      isDemo: true
    };
  }

  return {
    passed: true,
    feedback: hitTarget
      ? `🎉 完美避坑！你已经真正掌握了这个「${drill.type}」规则！该错题的艾宾浩斯复习间隔已自动拉长。`
      : `✅ 语法自然且避开了「${drill.type}」常见坑！建议再看一眼下方参考范句巩固地道搭配。`,
    modelAnswer: drill.modelAnswer,
    isDemo: true
  };
}
