// SealSpeak v2.0 扩容场景库：10 个深度多轮实战场景
// 含：矿业/工程行业英文面试专题 (4) + 行为面试 STAR 与终面深度反问专题 (2) + 出国生活进阶扩容 (4)

export const EXTRA_SCENARIOS = [
  // ==================== 矿业/工程行业英文面试专题（4个） ====================
  {
    id: 'interview-mining-major',
    category: 'interview',
    track: 'mining',
    badge: '⛏️ 矿业专题',
    title: '矿业与工程专业介绍',
    titleEn: 'Mining & Engineering Background',
    icon: '⛏️',
    difficulty: 'normal',
    roleName: 'David Callahan',
    roleTitle: '海外矿业集团校招技术面试官 (Principal Mining Engineer)',
    targetTurns: 5,
    goals: [
      '用英文清晰介绍采矿/矿业工程核心课程与软件工具能力',
      '把岩石力学、通风排水、开采设计等术语自然融入自我陈述',
      '说明自己从校园理论过渡到现场工程岗位的学习能力'
    ],
    opening: {
      en: "G'day! Thanks for joining today's technical screen. Since you're a junior studying mining engineering, could you walk me through your core coursework and the engineering software you've worked with so far?",
      zh: "你好！感谢参加今天的技术初面。因为你是采矿工程专业的大三学生，能给我介绍一下你的核心专业课程以及目前用过的工程软件吗？"
    },
    openingHints: {
      starters: [
        "Sure! My core coursework covers rock mechanics, mine ventilation, and ___...",
        "Besides theory classes, I've built hands-on skills in AutoCAD and ___..."
      ],
      keywords: [
        { word: 'mining engineering', zh: '采矿工程（注意用 mining 而非 mine）' },
        { word: 'rock mechanics', zh: '岩石力学' },
        { word: 'mine ventilation', zh: '矿井通风' },
        { word: 'open-pit and underground', zh: '露天开采与井下开采' }
      ],
      tip: '注意专业名固定说 mining engineering，先列 2~3 门核心课，再补 1~2 个常用软件（AutoCAD / Surpac / Python）。'
    },
    keyPhrases: [
      {
        phrase: 'mining engineering',
        phonetic: '/ˈmaɪnɪŋ ˌendʒɪˈnɪərɪŋ/',
        meaning: '采矿工程专业',
        example: 'I am a junior majoring in mining engineering with a focus on safe excavation.'
      },
      {
        phrase: 'rock mechanics',
        phonetic: '/rɒk məˈkænɪks/',
        meaning: '岩石力学',
        example: 'Rock mechanics helped me understand ground stability and roof support.'
      },
      {
        phrase: 'mine ventilation',
        phonetic: '/maɪn ˌventɪˈleɪʃn/',
        meaning: '矿井通风系统',
        example: 'Good mine ventilation is critical for controlling dust and gas levels underground.'
      },
      {
        phrase: 'production planning',
        phonetic: '/prəˈdʌkʃn ˈplænɪŋ/',
        meaning: '生产计划与排产设计',
        example: 'I used Surpac to practice basic pit design and production planning.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Great mix of fundamentals and software! Between open-pit and underground mining, which area interests you more right now, and why?",
        replyZh: "专业基础和软件搭配得很好！在露天开采和井下开采之间，你目前对哪个方向更感兴趣？为什么？",
        sampleBetter: {
          text: "I'm a junior majoring in mining engineering. My core courses cover rock mechanics, mine ventilation, and excavation methods, and I've practiced 3D modeling using AutoCAD and Surpac.",
          reason: "准确使用 'mining engineering' 与 'cover + 课程名'，并用 'practiced 3D modeling' 自然衔接软件实战能力。"
        },
        hints: {
          starters: [
            "At this stage, I'm especially interested in ___ mining because...",
            "I'm open to both, though I find ___ particularly fascinating since..."
          ],
          keywords: [
            { word: 'ground stability', zh: '围岩/地层稳定性' },
            { word: 'slope monitoring', zh: '边坡监测' },
            { word: 'automation', zh: '自动化开采' }
          ],
          tip: '即使还在大三探索阶段，也可以先选一个偏好的方向并给出合理理由，再补充自己对另一方向也保持开放态度。'
        },
        modelUpgrade: {
          question: 'Could you walk me through your core coursework and the engineering software you have worked with?',
          answerEn: "Thanks for having me, David. I'm currently a junior majoring in mining engineering. My core coursework covers rock mechanics, mine ventilation, drilling and blasting, and drainage systems. On the software side, I'm comfortable with AutoCAD and Surpac for basic block modeling and pit layout, and I'm currently learning Python to analyze monitoring data faster.",
          answerZh: "感谢邀请，David。我目前是采矿工程大三学生。核心课程涵盖岩石力学、矿井通风、钻爆工程和排水系统。软件方面，我熟悉用 AutoCAD 和 Surpac 做基础块体模型与采场布置，目前也在学 Python 来更高效地分析监测数据。"
        }
      },
      {
        replyEn: "That shows clear curiosity about how theory connects to real operations. In your lab classes, what was one technical concept you found challenging at first—and how did you master it?",
        replyZh: "看得出你很关注理论如何落地到实际生产。在实验课上，有没有哪个技术概念你一开始觉得很难，后来又是怎么攻克的？",
        sampleBetter: {
          text: "I'm currently more drawn to underground mining because ventilation and ground control require very careful engineering, though I'm definitely open to starting in open-pit operations as well.",
          reason: "'be drawn to' 表示“被……吸引”，后半句表态愿意服从露天/井下岗位安排，非常符合海外矿企校招偏好。"
        },
        hints: {
          starters: [
            "At first, I struggled with calculating ___, so I...",
            "I broke the concept down by reviewing ___ and testing it with..."
          ],
          keywords: [
            { word: 'ventilation resistance', zh: '通风阻力' },
            { word: 'stress distribution', zh: '应力分布' },
            { word: 'cross-check', zh: '交叉核对' }
          ],
          tip: '挑一个真实难点（如通风网络计算或应力分析），重点讲你如何拆解、画图或请教助教把它搞懂。'
        }
      },
      {
        replyEn: "Nice problem-solving habit! Since many international mine sites run automated fleets and data tools now, how comfortable are you picking up unfamiliar engineering tools quickly?",
        replyZh: "很好的解题习惯！现在很多海外矿山都用上了自动化车队和数字化工具，你对快速上手陌生工程工具是否有信心？",
        sampleBetter: {
          text: "Ventilation network calculations were tricky at first. I sketched the airflow loop step by step and cross-checked my spreadsheet results with my teaching assistant until the balance made sense.",
          reason: "用具体的 'sketched the airflow loop' 和 'cross-checked' 让面试官立刻看到你的工程严谨度。"
        },
        hints: {
          starters: [
            "I pick up new tools quickly by following official tutorials and...",
            "In one coursework project, I learned ___ within two weeks to finish..."
          ],
          keywords: [
            { word: 'documentation', zh: '官方技术文档' },
            { word: 'hands-on workflow', zh: '实操工作流' },
            { word: 'steep learning curve', zh: '陡峭的学习曲线' }
          ],
          tip: '用一个小例子证明“虽然没用过贵司软件，但我学新软件有方法且上手快”。'
        }
      },
      {
        replyEn: "I appreciate that practical mindset. Lastly, if you joined our graduate engineering program, which skill would you most want to build during your first six months on site?",
        replyZh: "我很欣赏这种务实的态度。最后，如果你加入我们的管培工程师项目，入职矿山现场的前六个月你最想重点提升哪项能力？",
        sampleBetter: {
          text: "I'm very comfortable climbing a steep learning curve. I usually go through the official documentation, replicate a small sample model, and ask targeted questions once I hit a real bottleneck.",
          reason: "'climbing a steep learning curve' 和 'ask targeted questions' 是海外工程团队非常喜欢的高级职场表达。"
        },
        hints: {
          starters: [
            "In my first six months, my top priority would be learning how to...",
            "I'd love to shadow experienced site engineers to better understand..."
          ],
          keywords: [
            { word: 'field operations', zh: '现场作业流程' },
            { word: 'safety protocols', zh: '安全规程' },
            { word: 'shadow experienced engineers', zh: '跟班向资深工程师学习' }
          ],
          tip: '把“严守安全规范 + 向现场师傅/主管虚心学习 + 逐步独立承担排产或监测小任务”串在一起收尾。'
        }
      }
    ]
  },

  {
    id: 'interview-mining-intern',
    category: 'interview',
    track: 'mining',
    badge: '⛏️ 矿业专题',
    title: '矿山实习与现场项目',
    titleEn: 'Mine Site Internship & Field Project',
    icon: '🪖',
    difficulty: 'normal',
    roleName: 'Rachel McAllister',
    roleTitle: '现场生产主管 (Site Operations Superintendent)',
    targetTurns: 5,
    goals: [
      '用清晰的行动链讲清自己在实习或野外实习中的具体职责',
      '避免只说“我跟着看了看”，突出数据记录、排查与团队协作',
      '回应面试官关于现场条件艰苦或数据偏差的深入追问'
    ],
    opening: {
      en: "Hi! I see you completed a field internship related to mining operations. Could you tell me what your day-to-day responsibilities were and what part of the site work taught you the most?",
      zh: "你好！我看到你参加过矿山现场相关的实习。能说说你每天具体负责什么工作，以及现场哪个环节让你收获最大吗？"
    },
    openingHints: {
      starters: [
        "During my two-week field internship at a ___ mine, I was responsible for...",
        "What taught me the most was seeing how ___ works in real site conditions..."
      ],
      keywords: [
        { word: 'responsible for', zh: '负责……（介词用 for 不是 of）' },
        { word: 'bench inspection', zh: '台阶/工作面巡检' },
        { word: 'drilling and blasting', zh: '钻孔与爆破' },
        { word: 'shift handover', zh: '交接班' }
      ],
      tip: '切记用 responsible for + V-ing/名词！哪怕是参观生产实习，也要讲清你记录了什么数据、参加了什么早班会或观察到了哪道关键工序。'
    },
    keyPhrases: [
      {
        phrase: 'responsible for',
        phonetic: '/rɪˈspɒnsəbl fɔːr/',
        meaning: '负责……（工程面试高频）',
        example: 'I was responsible for logging borehole measurements and double-checking slope data.'
      },
      {
        phrase: 'drilling and blasting',
        phonetic: '/ˈdrɪlɪŋ ənd ˈblɑːstɪŋ/',
        meaning: '钻爆作业（矿山核心工序）',
        example: 'I observed how the crew scheduled drilling and blasting safely between shifts.'
      },
      {
        phrase: 'shift handover',
        phonetic: '/ʃɪft ˈhændəʊvər/',
        meaning: '交接班沟通',
        example: 'Clear shift handover notes prevent costly delays and safety blind spots.'
      },
      {
        phrase: 'spot an anomaly',
        phonetic: '/spɒt ən əˈnɒməli/',
        meaning: '发现数据或现场异常',
        example: 'We spotted an anomaly in the displacement reading and escalated it immediately.'
      }
    ],
    demoFlow: [
      {
        replyEn: "It's great that you actually got boots on the ground! Did you run into any unexpected issue with field data, equipment scheduling, or site communication during that internship?",
        replyZh: "你能真正下到现场积累经验很棒！实习期间，你有没有在现场数据、设备调度或现场沟通上遇到过什么意外问题？",
        sampleBetter: {
          text: "During my field internship, I was responsible for assisting the surveying team, logging excavation parameters, and joining daily shift handover meetings alongside the site engineers.",
          reason: "'daily shift handover meetings' 和 'logging excavation parameters' 听起来非常像真实做过现场的工程师。"
        },
        hints: {
          starters: [
            "Yes, one issue we noticed was a mismatch between ___ and...",
            "We noticed unexpected rain/dust delayed ___, so the team adjusted..."
          ],
          keywords: [
            { word: 'mismatch', zh: '不一致、偏差' },
            { word: 'escalate immediately', zh: '立即上报升级' },
            { word: 're-verify', zh: '重新核验' }
          ],
          tip: '讲一个小偏差（比如监测数据异常、记录表格式混乱或雨后路滑调整），重点展现你没有放任不管而是主动核对上报。'
        },
        modelUpgrade: {
          question: 'What were your day-to-day responsibilities during your field internship?',
          answerEn: "During my four-week internship at a metal mine, I shadowed the site engineering team and was responsible for organizing daily drilling logs, assisting with basic surveying measurements, and summarizing shift handover notes. Seeing the full production cycle—from drilling and blasting to haulage—really connected what I learned in rock mechanics to real operational decisions.",
          answerZh: "在金属矿为期四周的实习中，我跟班协助现场工程师，负责整理日常钻孔台账、协助基础测量放样，并汇总交接班记录。亲眼看到从钻爆到运输的完整生产周期，真正把岩石力学课本和现场生产决策连了起来。"
        }
      },
      {
        replyEn: "Good call flagging it early instead of assuming it was fine. How did you communicate that observation to the senior engineer or crew leader?",
        replyZh: "提前上报而不是默认没问题，判断很准确。当时你是怎么把观察到的情况沟通给资深工程师或班组长的？",
        sampleBetter: {
          text: "Yes, we spotted a small anomaly in two slope monitoring readings after heavy rain, so we flagged it right away instead of assuming it was a sensor glitch.",
          reason: "'sensor glitch'（传感器小故障）和 'flagged it right away' 是非常地道的现场工程口语。"
        },
        hints: {
          starters: [
            "I kept it concise by showing the raw numbers and pointing out...",
            "Rather than guessing the cause, I shared the timeline and asked..."
          ],
          keywords: [
            { word: 'raw data', zh: '原始数据' },
            { word: 'concise summary', zh: '简洁汇总' },
            { word: 'follow-up check', zh: '后续复检' }
          ],
          tip: '工程汇报遵循“事实数据 → 影响位置 → 请求确认下一步动作”，避免情绪化或含糊猜测。'
        }
      },
      {
        replyEn: "Respectful and fact-based—crews on site really appreciate that. What surprised you most about the difference between textbook theory and real mine operations?",
        replyZh: "尊重对方且基于事实——现场班组非常欣赏这种沟通。课本理论和真实矿山作业之间，最让你感到意外的差别是什么？",
        sampleBetter: {
          text: "I brought a concise summary comparing the previous day's readings with the new ones, explained where the gap appeared, and asked the senior engineer whether we should schedule a follow-up check.",
          reason: "逻辑紧凑、尊重资深同事的判断力，体现出良好的现场协作情商。"
        },
        hints: {
          starters: [
            "In textbooks, conditions look ideal, whereas on site you always have to balance...",
            "What surprised me most was how strongly weather, equipment uptime, and ___ affect the plan."
          ],
          keywords: [
            { word: 'real-world constraints', zh: '现实约束条件' },
            { word: 'safety margin', zh: '安全裕度' },
            { word: 'equipment downtime', zh: '设备停机时间' }
          ],
          tip: '谈“课本假设理想均质，而现场要兼顾天气、地质变化、设备停机和安全裕度”会非常加分！'
        }
      },
      {
        replyEn: "Spot on! If we placed you on a site team as an intern tomorrow, what value could you contribute from week one?",
        replyZh: "说得非常到位！如果明天让你作为实习生加入我们现场团队，你觉得从第一周起就能带来什么价值？",
        sampleBetter: {
          text: "Textbooks assume clean, ideal conditions, while real operations involve unpredictable rock conditions, equipment downtime, and strict shift timelines where safety margins always come first.",
          reason: "一句点透工程理论与实战的核心差异，专业度拉满。"
        },
        hints: {
          starters: [
            "From week one, I can take reliable ownership of ___, keep clean records, and...",
            "I may still be learning the site layout, but I'm very dependable with ___ and..."
          ],
          keywords: [
            { word: 'data organization', zh: '数据整理归档' },
            { word: 'CAD updates', zh: 'CAD 图纸更新' },
            { word: 'dependable', zh: '可靠稳妥的' }
          ],
          tip: '谦虚又务实：先讲自己第一周就能稳妥接手的基础工作（报表整理、测量协助、CAD 更新），减轻主管负担。'
        }
      }
    ]
  },

  {
    id: 'interview-mining-safety',
    category: 'interview',
    track: 'mining',
    badge: '⛏️ 矿业专题',
    title: '井下安全与 HSE 规范',
    titleEn: 'Underground Safety & HSE Compliance',
    icon: '🦺',
    difficulty: 'challenge',
    roleName: 'Graham O’Neill',
    roleTitle: '海外矿山 HSE 安全总监 (Health, Safety & Environment Lead)',
    targetTurns: 5,
    goals: [
      '熟用 Zero Harm、PPE、JSA、hazard report 等海外矿业安全高频词',
      '面对“赶进度 vs 保安全”压力问题时，坚定表达安全优先原则',
      '能清晰说出发现井下/现场隐患时的处置流程与 Stop Work Authority'
    ],
    opening: {
      en: "Safety is non-negotiable on our sites—we live by a Zero Harm culture. Suppose you're underground during a busy shift and notice a ventilation duct is partially damaged, while the team is behind schedule. What would you do?",
      zh: "安全在我们矿区是不可妥协的底线——我们始终坚持“零伤害”文化。假设你在繁忙的井下班次中发现一条风筒部分破损，而此时班组刚好落后于生产进度。你会怎么做？"
    },
    openingHints: {
      starters: [
        "Even when we're behind schedule, safety always comes first, so I would immediately...",
        "Under the Stop Work Authority, I would pause work in the affected zone and..."
      ],
      keywords: [
        { word: 'Stop Work Authority', zh: '安全停工权' },
        { word: 'report the hazard', zh: '上报安全隐患' },
        { word: 'supervisor', zh: '班组长/主管' },
        { word: 'isolate the area', zh: '隔离受影响区域' }
      ],
      tip: '海外矿企面试第一铁律：千万别为了“赶进度”选择先干完再修！正确顺序是：立即叫停/撤离风险区 → 上报主管 → 修复并复检风量后恢复作业。'
    },
    keyPhrases: [
      {
        phrase: 'Stop Work Authority',
        phonetic: '/stɒp wɜːk ɔːˈθɒrəti/',
        meaning: '安全叫停权（任何员工遇险可停工）',
        example: 'Every worker on site has Stop Work Authority if an unsafe condition appears.'
      },
      {
        phrase: 'personal protective equipment (PPE)',
        phonetic: '/ˌpiː piː ˈiː/',
        meaning: '个人防护装备（安全帽、矿灯、自救器等）',
        example: 'We always double-check our PPE, including hard hats and gas detectors, before going underground.'
      },
      {
        phrase: 'mitigate risks',
        phonetic: '/ˈmɪtɪɡeɪt rɪsks/',
        meaning: '降低/缓释风险',
        example: 'A quick pre-task risk assessment helps mitigate risks before anyone picks up a tool.'
      },
      {
        phrase: 'compliance with protocols',
        phonetic: '/kəmˈplaɪəns wɪð ˈprəʊtəkɒlz/',
        meaning: '严格遵守规程',
        example: 'Strict compliance with safety protocols protects the entire crew.'
      }
    ],
    demoFlow: [
      {
        replyEn: "That's the exact mindset we expect. Now push that scenario a step further: what if a more experienced operator says, 'It's just a small tear, we'll finish the round first and patch it later'?",
        replyZh: "这正是我们期待的意识。再把情境往前推一步：如果一位经验更丰富的老工人说：“就破了个小口，我们先把这一轮活干完再补吧”，你会怎么回应？",
        sampleBetter: {
          text: "Safety always overrides production targets. I would immediately pause work in that zone, alert the shift supervisor, keep everyone clear until the ventilation duct is repaired, and verify airflow levels before resuming.",
          reason: "'overrides production targets'（高于生产指标）表达极其坚定专业，且完整覆盖了停工、上报、隔离、复检四步闭环。"
        },
        hints: {
          starters: [
            "I'd respect his experience, but calmly remind him that...",
            "I wouldn't argue aggressively—instead I'd point out the risk of ___ and suggest..."
          ],
          keywords: [
            { word: 'stay respectful yet firm', zh: '保持尊重但立场坚定' },
            { word: 'gas buildup', zh: '有害气体积聚' },
            { word: 'quick fix now', zh: '现在先快速处置' }
          ],
          tip: '体现“尊重老员工 + 坚定守底线 + 讲具体风险（气体/粉尘积聚）+ 邀请主管一起确认”。'
        },
        modelUpgrade: {
          question: 'You notice a damaged ventilation duct underground while behind schedule. What would you do?',
          answerEn: "Schedule pressure never outweighs safety. First, I would pause work in the affected heading under our Stop Work Authority and move the crew to a well-ventilated area. Next, I'd immediately radio the shift supervisor to report the hazard and request maintenance. We would only resume once the duct is repaired and gas and airflow readings are confirmed safe.",
          answerZh: "进度压力绝不能高于安全。首先，我会依据停工权暂停受影响掘进面的作业，将人员撤至通风良好区域；接着立即用对讲机向当班主管上报隐患并申请维修。只有在风筒修好且确认气体与风量读数达标后，我们才会恢复施工。"
        }
      },
      {
        replyEn: "Firm without creating unnecessary tension—well handled. Before entering a new work face underground, what routine safety checks and PPE items would you always confirm?",
        replyZh: "立场坚定又不会制造无谓冲突——处理得很好。在进入新的井下作业面之前，你通常会确认哪些例行安全检查和个人防护装备？",
        sampleBetter: {
          text: "I respect his experience, so I'd stay calm and firm: even a small tear can drop airflow and allow gas or dust buildup. I'd ask that we loop in the supervisor and take a few minutes to patch it safely before moving on.",
          reason: "兼顾跨文化现场的尊严沟通（loop in the supervisor）与不可妥协的安全判断。"
        },
        hints: {
          starters: [
            "Before heading in, I check my PPE—especially my hard hat, ___, and self-rescuer—and...",
            "On site, I also review the pre-task risk assessment for ground support and..."
          ],
          keywords: [
            { word: 'hard hat', zh: '安全帽（不要说 safety hat）' },
            { word: 'gas detector', zh: '气体检测仪' },
            { word: 'self-rescuer', zh: '井下自救器' },
            { word: 'loose rock', zh: '浮石/松动顶板' }
          ],
          tip: '顺便把“安全帽”准确说成 hard hat，并提到自救器、矿灯、气体检测仪和顶板支护状态。'
        }
      },
      {
        replyEn: "Solid checklist! Last question: why do you think near-miss reporting is just as valuable as investigating actual accidents?",
        replyZh: "检查清单很扎实！最后一个问题：为什么你觉得上报“险兆事件（未遂事故）”和调查真实事故同样重要？",
        sampleBetter: {
          text: "I'd verify my PPE first—hard hat, cap lamp, safety glasses, steel-toe boots, self-rescuer, and calibrated gas detector—and inspect the work area for loose rock, ground support integrity, and active ventilation.",
          reason: "地道完整的井下入井装备与顶板/通风隐患检查清单，非常抓矿山面试官眼球。"
        },
        hints: {
          starters: [
            "A near-miss is basically a free warning sign that lets us...",
            "If we report and fix near-misses in a blame-free culture, we can..."
          ],
          keywords: [
            { word: 'early warning sign', zh: '早期预警信号' },
            { word: 'root cause', zh: '根本原因' },
            { word: 'blame-free culture', zh: '无责备安全文化' }
          ],
          tip: '核心逻辑：险兆事件是“零伤害代价获得的改进机会”，帮团队提前消除根本隐患，而不是事后追责。'
        }
      },
      {
        replyEn: "Spot on—a blame-free reporting culture saves lives. Thanks for such a thoughtful safety discussion!",
        replyZh: "非常精准——无责备上报文化能挽救生命。感谢这么有深度的安全探讨！",
        sampleBetter: {
          text: "Near-misses are early warning signs before someone actually gets hurt. Reporting them openly in a blame-free culture lets the team identify root causes and mitigate risks proactively.",
          reason: "'proactively' 与 'blame-free culture' 都是 HSE 面试中的王牌词汇。"
        },
        hints: {
          starters: [
            "Thank you! I'd love to contribute to that kind of proactive safety culture on your site.",
            "Appreciate the scenario—it really reflects how seriously your team takes Zero Harm."
          ],
          keywords: [
            { word: 'Zero Harm', zh: '零伤害安全目标' },
            { word: 'look forward to', zh: '期待（后接 V-ing）' }
          ],
          tip: '简洁有力地表达你认同贵司安全文化并期待加入。'
        }
      }
    ]
  },

  {
    id: 'interview-mining-overseas',
    category: 'interview',
    track: 'mining',
    badge: '⛏️ 矿业专题',
    title: '海外矿山与 FIFO 轮班意愿',
    titleEn: 'Overseas Mine Site & FIFO Roster',
    icon: '🌏',
    difficulty: 'normal',
    roleName: 'Chloe Martin',
    roleTitle: '国际资源公司驻外招聘经理 (Global Talent Lead)',
    targetTurns: 5,
    goals: [
      '真诚且理性地回应偏远矿区（remote site）与 FIFO 轮班意愿',
      '展示自己对长班次、营地生活、离家时差的心理准备与调节方法',
      '主动反问营地食宿、培训支持与轮班休假安排'
    ],
    opening: {
      en: "Many of our graduate roles are based at remote sites on a Fly-In Fly-Out roster, such as 8 days on and 6 days off. Are you genuinely comfortable living in a camp environment and working overseas away from family?",
      zh: "我们很多管培岗位都在偏远矿区，采用 Fly-In Fly-Out（飞入飞出）轮班制，比如上 8 天休 6 天。你是否真的能接受长期驻扎矿山营地、远离家人在海外工作？"
    },
    openingHints: {
      starters: [
        "Yes, I've thought carefully about the FIFO lifestyle, and I'm ready to...",
        "To be honest, staying away from family takes adjustment, but I handle it well by..."
      ],
      keywords: [
        { word: 'remote site', zh: '偏远现场/矿区' },
        { word: 'FIFO roster', zh: '飞入飞出轮班表' },
        { word: 'camp life', zh: '营地生活' },
        { word: 'work-life rhythm', zh: '工作生活节奏' }
      ],
      tip: '不要只喊口号说“我不怕苦”，要像成年工程师一样理性说明：我知道有挑战，我已经通过锻炼/规律作息/与家人保持视频沟通做好了准备。'
    },
    keyPhrases: [
      {
        phrase: 'Fly-In Fly-Out (FIFO)',
        phonetic: '/ˌflaɪ ɪn ˈflaɪ aʊt/',
        meaning: '飞入飞出轮班制（矿企典型作息）',
        example: 'An 8-on, 6-off FIFO roster gives me focused site time and proper rest blocks.'
      },
      {
        phrase: 'remote location',
        phonetic: '/rɪˈməʊt ləʊˈkeɪʃn/',
        meaning: '偏远驻地',
        example: 'I am comfortable relocating to a remote location for hands-on field exposure.'
      },
      {
        phrase: 'recharge and stay connected',
        phonetic: '/ˌriːˈtʃɑːdʒ/',
        meaning: '调整充电并保持与家人联系',
        example: 'Regular exercise and scheduled video calls help me recharge and stay connected.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Glad you've actually thought it through! You'll also be working alongside operators and engineers from Australia, Africa, and South America. How would you build trust when English isn't your first language?",
        replyZh: "很高兴你真的认真考虑过！你还会和来自澳大利亚、非洲和南美的操作员及工程师一起共事。在英语不是母语的情况下，你会怎么建立信任呢？",
        sampleBetter: {
          text: "Yes, I've thought carefully about FIFO camp life. I actually like the clear rhythm of focused site shifts followed by proper rest days, and I stay grounded through regular exercise and scheduled calls with my family.",
          reason: "'stay grounded'（保持情绪稳定踏实）和 'clear rhythm'（清晰节奏）让招聘官觉得你很成熟靠谱。"
        },
        hints: {
          starters: [
            "On site, trust starts with listening closely, asking to confirm instructions, and...",
            "When I'm unsure about local slang or accents, I prefer to double-check politely by..."
          ],
          keywords: [
            { word: 'double-check politely', zh: '礼貌地二次确认' },
            { word: 'local slang', zh: '当地俚语/口音表达' },
            { word: 'pull my weight', zh: '踏实做好分内工作、不拖后腿' }
          ],
          tip: '海外矿山非常在意“听不懂装懂”导致安全隐患！主动强调“遇到口音/术语不确定我会立刻礼貌确认并书面复述”最加分。'
        },
        modelUpgrade: {
          question: 'Are you comfortable with a FIFO roster and living in a remote camp overseas?',
          answerEn: "Yes, I've given the FIFO lifestyle serious thought, and my family fully supports this decision. I'm used to living independently on campus, and I actually appreciate having focused blocks on site followed by dedicated rest days. Staying active at the camp gym and keeping regular video calls with home will help me stay energized for the long term.",
          answerZh: "是的，我认真考虑过 FIFO 轮班生活，家人也很支持我的决定。我已经习惯独立生活，而且很喜欢这种“驻场专注工作 + 整块时间充分休息”的节奏。坚持去营地健身并定期和家人视频，能帮我长期保持良好状态。"
        }
      },
      {
        replyEn: "Confirming instead of guessing is literally a safety skill out here. What if a site assignment requires shifting to night shifts for part of the roster—how would you manage fatigue?",
        replyZh: "不确定时立刻确认而不是靠猜，在这里本身就是一项安全技能。如果排班需要上夜班，你会怎么管理疲劳？",
        sampleBetter: {
          text: "I build trust by showing up reliably, pulling my weight on the team, and double-checking instructions politely whenever I encounter unfamiliar accents or site slang—especially around safety tasks.",
          reason: "'pulling my weight' 是母语团队极喜欢的表达，表示“踏实扛起自己那份活”。"
        },
        hints: {
          starters: [
            "I take fatigue management seriously, so I would protect my sleep schedule by...",
            "During night shifts, I'd stay hydrated, avoid heavy late meals, and speak up if..."
          ],
          keywords: [
            { word: 'fatigue management', zh: '疲劳管理' },
            { word: 'sleep routine', zh: '规律作息' },
            { word: 'speak up early', zh: '感到状态不对及时反馈' }
          ],
          tip: '提到规律睡眠（遮光帘/固定作息）、清淡饮食与补水，以及“如果极度疲劳会按规定报告主管”。'
        }
      },
      {
        replyEn: "Great awareness! What questions do you have for me about the camp facilities, FIFO roster, or overseas visa logistics?",
        replyZh: "意识非常好！关于营地设施、FIFO 排班或海外签证安排，你有什么想问我的吗？",
        sampleBetter: {
          text: "I treat fatigue management seriously by sticking to a strict daytime sleep routine with blackout curtains, staying hydrated, and speaking up early if I ever feel less alert during a shift.",
          reason: "专业、自律、安全感强。"
        },
        hints: {
          starters: [
            "Could you tell me more about what the onboarding period looks like before my first full FIFO swing?",
            "How are flights, camp accommodation, and ___ typically arranged for international graduates?"
          ],
          keywords: [
            { word: 'FIFO swing', zh: '一个轮班周期' },
            { word: 'camp accommodation', zh: '营地住宿' },
            { word: 'mentor support', zh: '导师带教支持' }
          ],
          tip: '反问入职适应期、导师带教机制、以及首个轮班周期安排，会显得既关心成长又务实。'
        }
      },
      {
        replyEn: "All flights and camp rooms are fully covered, and every new graduate pairs with a site buddy for the first two swings. Thanks so much for your time today!",
        replyZh: "所有往返机票和营地房间都由公司全额承担，每位新管培生前两个轮班周期都会配备一位现场搭档带教。非常感谢你今天的交流！",
        sampleBetter: {
          text: "Could you share what the typical onboarding looks like for an international graduate during the first two FIFO swings, and whether a site buddy is assigned?",
          reason: "精确使用行业词 'FIFO swings' 与 'site buddy'，问到了点子上。"
        },
        hints: {
          starters: [
            "That sounds super supportive—thank you for explaining everything so clearly!",
            "I really appreciate your time today and look forward to hearing about the next steps."
          ],
          keywords: [
            { word: 'supportive', zh: '支持到位的' },
            { word: 'next steps', zh: '后续流程' }
          ],
          tip: '礼貌道谢收尾，表达对后续流程的期待。'
        }
      }
    ]
  },

  // ==================== 行为面试 STAR 与终面反问专题（2个） ====================
  {
    id: 'interview-star-conflict',
    category: 'interview',
    track: 'star',
    badge: '⭐ STAR专题',
    title: '行为面试 STAR：分歧与攻坚',
    titleEn: 'Behavioral STAR: Conflict & Delivery',
    icon: '⭐',
    difficulty: 'challenge',
    roleName: 'Hannah Brooks',
    roleTitle: '海外大厂招聘专家 (Behavioral Interviewer)',
    targetTurns: 5,
    goals: [
      '用 S-T-A-R 四步法结构化讲清一个团队分歧或突发延期故事',
      '明确区分 “We did” 和 “I did”，突出个人关键动作',
      '量化最终结果（Result）并提炼下次可复用的反思（Reflection）'
    ],
    opening: {
      en: "Let's try a behavioral question using the STAR method. Tell me about a time when you had a disagreement with a teammate or faced a tight deadline on a project. What happened, and how did you handle it?",
      zh: "我们来练一道经典的 STAR 行为面试题。请分享一次你和队友出现意见分歧，或者项目临近截止期十分紧迫的经历。当时发生了什么，你是怎么处理的？"
    },
    openingHints: {
      starters: [
        "Sure! In a course project last semester (Situation), our goal was to ___ (Task)...",
        "One clear example was when a teammate and I disagreed on ___, and I took action by..."
      ],
      keywords: [
        { word: 'tight deadline', zh: '紧迫的截止期' },
        { word: 'find common ground', zh: '寻找共识' },
        { word: 'specifically, I...', zh: '具体来说，我……（突出个人贡献）' }
      ],
      tip: 'STAR 黄金比例：S+T 占 25% 简洁铺垫，A（我做了什么）占 50% 写细节，R（量化结果+收获）占 25% 收尾。'
    },
    keyPhrases: [
      {
        phrase: 'find common ground',
        phonetic: '/faɪnd ˈkɒmən ɡraʊnd/',
        meaning: '求同存异、寻找共识',
        example: 'We reviewed the data together to find common ground quickly.'
      },
      {
        phrase: 'break down the bottleneck',
        phonetic: '/breɪk daʊn ðə ˈbɒtlnek/',
        meaning: '拆解突破瓶颈',
        example: 'I broke down the bottleneck into three small tasks we could finish overnight.'
      },
      {
        phrase: 'take ownership of',
        phonetic: '/teɪk ˈəʊnəʃɪp əv/',
        meaning: '主动承担……的责任',
        example: 'I took ownership of testing the final model before submission.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Thanks for setting the scene! I noticed you mentioned 'we' a couple of times—could you zoom in on what YOU personally did during the Action step?",
        replyZh: "谢谢你的背景铺垫！我注意到你刚才说了几次“我们”——你能聚焦讲讲在行动（Action）环节，你个人具体做了哪几件事吗？",
        sampleBetter: {
          text: "During a capstone project last semester, our team had five days left and disagreed on the calculation method. My role was coordinating the modeling task, so I stepped in to organize a data-driven comparison.",
          reason: "前两句利落交代 S（背景）和 T（任务职责），不拖泥带水。"
        },
        hints: {
          starters: [
            "Specifically, I took three steps. First, I ___. Second, I...",
            "On my own, I volunteered to ___, which allowed us to..."
          ],
          keywords: [
            { word: 'compare objectively', zh: '客观对比' },
            { word: 'propose a compromise', zh: '提出折中方案' },
            { word: 'sync up daily', zh: '每天同步进度' }
          ],
          tip: '海外面试官最讨厌听到全是 “we”！立刻换成 “I listed… / I proposed… / I scheduled…”。'
        },
        modelUpgrade: {
          question: 'Tell me about a time you handled a team disagreement under a tight deadline.',
          answerEn: "In our mining design project last semester, our four-person team disagreed on two haulage layout options just four days before the deadline. To avoid wasting time debating opinions, I proposed a quick two-hour benchmark using safety clearance, cost, and cycle time. I ran the comparison table myself and facilitated a calm review call. Everyone agreed on the safer hybrid option, we submitted a day early, and we scored top 10% in class.",
          answerZh: "在上学期的采矿设计课项目中，截稿前四天我们四人小组在两种运输巷道布局上产生分歧。为了避免空口争论，我提议用两小时按安全净距、成本和循环时间快速量化对比。我亲自做完对比表并主持了冷静的评审会。大家一致选定了更安全的综合方案，提前一天提交，拿到班级前 10% 的成绩。"
        }
      },
      {
        replyEn: "Now that's a crystal-clear Action step! What was the concrete Result of your effort—any numbers, feedback, or outcome you can share?",
        replyZh: "这个行动环节非常清晰！你这些努力最终带来了什么具体结果——有没有可以分享的数字、反馈或成效？",
        sampleBetter: {
          text: "Specifically, I stopped the back-and-forth debate, created a simple comparison matrix covering safety, time, and cost, and walked both sides through the numbers in a 20-minute sync.",
          reason: "'back-and-forth debate' 与 'comparison matrix' 生动精准，充分凸显你的个人领导力。"
        },
        hints: {
          starters: [
            "As a result, we delivered on time and improved ___ by around...",
            "The final outcome was that we received ___ feedback from our professor and..."
          ],
          keywords: [
            { word: 'ahead of schedule', zh: '提前完成' },
            { word: 'measurable outcome', zh: '可量化成果' },
            { word: 'strengthened trust', zh: '增强了团队互信' }
          ],
          tip: '尽量补上一个数字（提前 1 天 / 省了 30% 时间 / 得分 92 / 班级前 10%）。'
        }
      },
      {
        replyEn: "Solid measurable result! Looking back, is there anything you would do differently if a similar conflict came up in a real international team?",
        replyZh: "很扎实的可量化成果！回头看，如果以后在真实的跨国团队里再遇到类似分歧，你会有什么不同的做法？",
        sampleBetter: {
          text: "As a result, we aligned on one plan within an hour, submitted the final report a full day ahead of schedule, and earned a top-three score in our department.",
          reason: "时间、结果、排名三项硬指标全部到位，完美的 STAR R 部分！"
        },
        hints: {
          starters: [
            "Looking back, I would align on success criteria much earlier—ideally right at kickoff...",
            "Next time, I'd check in privately with quieter teammates so everyone feels heard."
          ],
          keywords: [
            { word: 'early alignment', zh: '前期提前对齐' },
            { word: 'project kickoff', zh: '项目启动阶段' },
            { word: 'diverse communication styles', zh: '不同的沟通风格' }
          ],
          tip: '“复盘反思”是行为面试的隐藏加分项（STAR+R）：讲出你从中学到的可迁移原则。'
        }
      },
      {
        replyEn: "What a mature takeaway! That self-awareness works wonderfully in global teams.",
        replyZh: "非常成熟的复盘！这种自我觉察力在跨国团队里非常吃香。",
        sampleBetter: {
          text: "Looking back, I'd align on evaluation criteria right at kickoff rather than waiting until crunch time, and make sure quieter teammates get equal space to voice concerns early.",
          reason: "'crunch time'（关键冲刺期）和 'voice concerns'（表达顾虑）极其地道自然。"
        },
        hints: {
          starters: [
            "Thank you! Practicing these structured stories really helps me reflect clearly.",
            "Appreciate your feedback—that's definitely a habit I plan to bring into this role."
          ],
          keywords: [
            { word: 'structured', zh: '结构化的' },
            { word: 'takeaway', zh: '核心收获' }
          ],
          tip: '自然致谢收尾，保持积极自信。'
        }
      }
    ]
  },

  {
    id: 'interview-reverse-deep',
    category: 'interview',
    track: 'star',
    badge: '⭐ 终面反问',
    title: '终面高管深度反问专题',
    titleEn: 'Strategic Questions for Leadership',
    icon: '🧭',
    difficulty: 'normal',
    roleName: 'Arthur Bennett',
    roleTitle: '海外运营副总裁 / 终面官 (VP of Operations)',
    targetTurns: 5,
    goals: [
      '提出有格局、展示思考深度的反问（而非只问休假与加班）',
      '围绕“前 90 天成功标准、安全与技术方向、新人成长路径”递进追问',
      '在终面收尾时自然总结个人意愿与匹配度'
    ],
    opening: {
      en: "We're nearing the end of our final interview, and I always save time for candidates to ask tough questions. What would you like to know about our team, our operations, or where we're headed over the next few years?",
      zh: "我们的终面快到尾声了，我向来会留出时间让候选人问有深度的问题。关于我们团队、现场运营或未来几年的发展方向，你有什么想了解的？"
    },
    openingHints: {
      starters: [
        "Thanks for the opportunity! What would success look like for a junior hire in the first 90 days?",
        "I read about your focus on ___. How is that shaping your team's priorities this year?"
      ],
      keywords: [
        { word: 'first 90 days', zh: '入职前90天' },
        { word: 'key challenge', zh: '核心挑战' },
        { word: 'long-term roadmap', zh: '长期发展路线' }
      ],
      tip: '好反问的三层境界：① 岗位预期（前90天做什么）② 业务挑战（团队今年卡在哪）③ 成长文化（顶尖新人特质）。'
    },
    keyPhrases: [
      {
        phrase: 'What does success look like in the first 90 days?',
        phonetic: '/səkˈses/',
        meaning: '入职前 90 天做到什么算成功？',
        example: 'Could you share what success looks like for a new engineer in the first 90 days?'
      },
      {
        phrase: 'top operational challenge',
        phonetic: '/tɒp ˌɒpəˈreɪʃənl ˈtʃælɪndʒ/',
        meaning: '当前最大的运营挑战',
        example: 'What is the top operational challenge your site team is tackling this year?'
      },
      {
        phrase: 'high-performing graduates',
        phonetic: '/ˌhaɪ pəˈfɔːmɪŋ/',
        meaning: '表现突出的校招生',
        example: 'What habits set your high-performing graduates apart during year one?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Sharp question! In the first 90 days, we don't expect you to solve everything alone—success means building safe site habits, mastering our daily reporting workflow, and earning the crew's trust. What else is on your mind?",
        replyZh: "问题很犀利！前 90 天我们不要求你独自解决所有难题——成功意味着养成安全的现场习惯、吃透日常汇报流程，并赢得班组信任。你还有什么想问的吗？",
        sampleBetter: {
          text: "Thank you! Looking ahead, what would success look like for a new graduate in the first 90 days, and which early milestones matter most to your team?",
          reason: "用 'early milestones' 展现出极强的结果导向与入职规划意识。"
        },
        hints: {
          starters: [
            "That makes total sense. On a bigger-picture level, what is the biggest challenge your team faces with ___?",
            "How is your team adapting to automation / sustainability over the next three years?"
          ],
          keywords: [
            { word: 'automation', zh: '自动化升级' },
            { word: 'sustainability', zh: '可持续发展/减排' },
            { word: 'cross-functional', zh: '跨部门协作' }
          ],
          tip: '第二问可以拔高到团队挑战或行业趋势（如自动化、环保合规或跨国协作）。'
        },
        modelUpgrade: {
          question: 'What questions do you have for leadership at the end of our final interview?',
          answerEn: "Thank you, Arthur. First, what would success look like for a junior engineer in the first 90 days? Second, looking at the next two to three years, what is the biggest operational or sustainability challenge your team is preparing for—and how can younger engineers help support that shift? I'd really appreciate hearing your perspective.",
          answerZh: "谢谢，Arthur。首先，对于一名初级工程师来说，前 90 天做到什么程度算成功？其次，展望未来两三年，团队正在应对的最大运营或可持续发展挑战是什么——年轻工程师能如何助力这一转型？我非常想听听您的看法。"
        }
      },
      {
        replyEn: "Our biggest challenge is balancing higher productivity targets with stricter environmental and energy standards—so younger engineers who are comfortable with data analytics are a huge asset. Got one final question?",
        replyZh: "我们最大的挑战是在更高产目标与更严格环保能耗标准之间取得平衡——所以熟悉数据分析的年轻工程师非常吃香。还有最后一个问题吗？",
        sampleBetter: {
          text: "From a leadership perspective, what is the biggest operational or sustainability challenge your team is tackling this year, and where can young engineers add the most value?",
          reason: "不仅问问题，还主动把自己定位为“帮团队解决问题的人”。"
        },
        hints: {
          starters: [
            "One last question—what common habits do your fastest-growing graduates share?",
            "What do you personally enjoy most about working with this international team?"
          ],
          keywords: [
            { word: 'fastest-growing', zh: '成长最快的' },
            { word: 'stand out', zh: '脱颖而出' },
            { word: 'mentorship', zh: '导师指导文化' }
          ],
          tip: '第三问聚焦个人成长或面试官个人体验，容易拉近终面高管的心理距离。'
        }
      },
      {
        replyEn: "The ones who grow fastest stay humble, ask clear questions instead of hiding confusion, and treat every safety check as a chance to learn. Anything you'd like to say to wrap up?",
        replyZh: "成长最快的人总是保持谦虚，有疑问直接清晰发问而不是藏着掖着，并把每次安全检查都当成学习机会。最后你有什么想收尾补充的吗？",
        sampleBetter: {
          text: "What habits have helped your fastest-growing graduates stand out during their first year on site?",
          reason: "简单有力，展示进取心与求教姿态。"
        },
        hints: {
          starters: [
            "Thank you for such honest insights! Hearing how much you value safety and curiosity makes me even more excited to...",
            "I'm confident my background in ___ and willingness to learn make me a strong addition to the team."
          ],
          keywords: [
            { word: 'honest insights', zh: '坦诚的洞见' },
            { word: 'strong addition', zh: '强有力的补充' }
          ],
          tip: '呼应面试官刚才的回答收尾，表现出你在认真倾听且高度契合团队价值观。'
        }
      },
      {
        replyEn: "Excellent wrap-up. Our talent team will be in touch with feedback early next week. Best of luck!",
        replyZh: "收尾非常精彩。我们的招聘团队会在下周初同步反馈。祝你好运！",
        sampleBetter: {
          text: "Thank you for those honest insights, Arthur. Hearing how deeply your team values curiosity and safety reinforces why I'd love to start my international career here. I look forward to hearing from your team!",
          reason: "情感真诚、结构圆满、礼貌大气，教科书级终面收尾。"
        },
        hints: {
          starters: [
            "Thank you very much for your time today, Arthur. Have a great rest of your week!"
          ],
          keywords: [
            { word: 'have a great week', zh: '祝您本周愉快' }
          ],
          tip: '简短自信道别。'
        }
      }
    ]
  },

  // ==================== 出国生活场景扩容（4个） ====================
  {
    id: 'life-clinic-er',
    category: 'life',
    track: 'life',
    badge: '🆕 生活扩容',
    title: '看病进阶：急诊、配药与医保',
    titleEn: 'Urgent Care, Prescription & Insurance',
    icon: '🚑',
    difficulty: 'normal',
    roleName: 'Dr. Nina Patel',
    roleTitle: '海外急诊与药房统筹医师 (Urgent Care Physician)',
    targetTurns: 5,
    goals: [
      '准确描述急性疼痛部位、持续时间、伴随症状与过敏史',
      '听懂并确认处方药 (prescription) 的剂量、服药频率与忌口',
      '主动询问海外医疗保险理赔所需发票、诊断证明与自付额'
    ],
    opening: {
      en: "Hi, I'm Dr. Patel here at Urgent Care. I see your intake form mentions sudden stomach pain and a fever since last night. On a scale of 1 to 10, how severe is the pain, and do you have any medication allergies?",
      zh: "你好，我是急诊门诊的 Patel 医生。我看到你的登记表写着从昨晚开始突然胃痛加发烧。按 1 到 10 分算有多疼？另外你对任何药物过敏吗？"
    },
    openingHints: {
      starters: [
        "Right now it's about a ___ out of 10, mostly sharp pain in my...",
        "I have no known drug allergies, and I haven't taken any medicine yet."
      ],
      keywords: [
        { word: 'out of 10', zh: '十分制（表达疼痛等级）' },
        { word: 'sharp / dull pain', zh: '剧痛 / 隐痛' },
        { word: 'allergic to', zh: '对……过敏' },
        { word: 'take medicine', zh: '吃药（不用 eat medicine）' }
      ],
      tip: '注意“吃药”固定用 take medicine！说清疼痛评分 + 是否过敏 + 是否已经吃过退烧/止痛药。'
    },
    keyPhrases: [
      {
        phrase: 'prescription',
        phonetic: '/prɪˈskrɪpʃn/',
        meaning: '处方；处方药（与 OTC 非处方药相对）',
        example: 'Can I pick up this prescription at the pharmacy down the street?'
      },
      {
        phrase: 'itemized receipt',
        phonetic: '/ˈaɪtəmaɪzd rɪˈsiːt/',
        meaning: '分项明细发票（医保报销必备）',
        example: 'Could I get an itemized receipt to submit to my health insurance?'
      },
      {
        phrase: 'on an empty stomach',
        phonetic: '/ɒn ən ˈempti ˈstʌmək/',
        meaning: '空腹（服药注意事项）',
        example: 'Should I take these tablets after meals or on an empty stomach?'
      },
      {
        phrase: 'deductible / co-pay',
        phonetic: '/dɪˈdʌktəbl/',
        meaning: '医保免赔额 / 每次自付部分',
        example: 'Does my insurance cover this urgent care visit after the deductible?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Got it, thank you for being clear. Since you have no allergies, I'm sending a prescription for antibiotics and gentle anti-nausea tablets to the pharmacy next door. Do you have any questions about taking them?",
        replyZh: "明白了，谢谢你说得很清楚。既然你没有过敏史，我把抗生素和温和的止吐药处方发到隔壁药房了。关于服药有什么想问的吗？",
        sampleBetter: {
          text: "It's about a 6 out of 10—mostly sharp pain on the upper side—and I've had a low fever since yesterday. I'm not allergic to any medication, and I haven't taken any pills yet.",
          reason: "准确描述疼痛等级、位置、起病时间、过敏史与用药史，医生诊断效率立刻翻倍。"
        },
        hints: {
          starters: [
            "Should I take them with food or on an empty stomach, and how many times a day?",
            "What side effects should I watch out for, and should I finish the full course?"
          ],
          keywords: [
            { word: 'twice a day', zh: '一天两次' },
            { word: 'side effects', zh: '副作用' },
            { word: 'finish the full course', zh: '吃完整个疗程（抗生素关键）' }
          ],
          tip: '问清三个核心点：饭前还是饭后、一天几次、副作用及是否要吃完整个疗程。'
        },
        modelUpgrade: {
          question: 'How severe is the pain, and do you have any medication allergies?',
          answerEn: "It's around a 6 out of 10 right now—sharp pain that comes in waves—along with a fever since last night. I have no known drug allergies, and I only took a little warm water earlier without taking any painkillers so far.",
          answerZh: "现在大概 6 分疼，是一阵一阵的绞痛，从昨晚开始伴随发烧。我没有已知的药物过敏史，刚才只喝了点温水，目前还没吃任何止痛药。"
        }
      },
      {
        replyEn: "Take them twice a day right after a light meal, finish the full 5-day course, and avoid alcohol. Come back immediately if the fever spikes above 39°C. Would you like a doctor's note for work or university?",
        replyZh: "清淡饭后每天两次，把 5 天疗程全部吃完，期间避免饮酒。如果烧到 39°C 以上请立刻回来复诊。你需要给公司或学校开的病假条吗？",
        sampleBetter: {
          text: "Could you clarify whether I should take them with food, how long the course lasts, and whether there are any common side effects I should watch out for?",
          reason: "母语患者看诊最实用、最清楚的三连问。"
        },
        hints: {
          starters: [
            "Yes, a medical certificate for two days of rest would be super helpful!",
            "Could I also get an itemized receipt and a brief summary for my insurance claim?"
          ],
          keywords: [
            { word: 'medical certificate', zh: '病假证明/医疗证明' },
            { word: 'itemized receipt', zh: '明细收据' },
            { word: 'insurance claim', zh: '医保理赔' }
          ],
          tip: '千万别忘了要 itemized receipt（分项发票）和 medical certificate（请假条），回国或线上报销全靠这两张纸！'
        }
      },
      {
        replyEn: "Of course—our front desk will print both your medical certificate and the itemized receipt with diagnosis codes. Do you have any trouble covering today's co-pay or checking your insurance coverage?",
        replyZh: "当然——前台会为你打印医疗证明和带诊断编码的分项收据。今天的自付费用或医保覆盖方面还有什么问题吗？",
        sampleBetter: {
          text: "Yes, please! A medical certificate for two days would really help, and I'd also need an itemized receipt with the diagnosis code to file my overseas health insurance claim.",
          reason: "'file my overseas health insurance claim' 是出国生活必备的高频实用句。"
        },
        hints: {
          starters: [
            "Just to confirm, can I tap my card here now and reimburse the rest online later?",
            "Also, is there a cheaper generic brand available when I pick up the prescription?"
          ],
          keywords: [
            { word: 'reimburse', zh: '报销' },
            { word: 'generic brand', zh: '仿制药/平价同效药' },
            { word: 'out-of-pocket', zh: '自费金额' }
          ],
          tip: '在海外买处方药可以顺嘴问一句有没有 generic brand（成分相同的平价药），常能省一半钱。'
        }
      },
      {
        replyEn: "Yes, card payment works at checkout, and you can definitely ask the pharmacist for the generic version to cut out-of-pocket costs. Get lots of rest and feel better soon!",
        replyZh: "可以，结账时直接刷卡就行，拿药时也可以尽管问药剂师要平价仿制版来减少自费。多休息，早日康复！",
        sampleBetter: {
          text: "Just to confirm, can I pay the out-of-pocket fee by card now and submit the receipt for reimbursement online? And is it okay to request a generic option at the pharmacy?",
          reason: "既会看病又懂报销省钱，妥妥的海外独立生活高手。"
        },
        hints: {
          starters: [
            "That's super reassuring—thank you so much for your help today, Dr. Patel!",
            "Appreciate everything! I'll grab the prescription right away and get some rest."
          ],
          keywords: [
            { word: 'feel better soon', zh: '早日康复' },
            { word: 'appreciate your help', zh: '非常感谢您的帮助' }
          ],
          tip: '温暖致谢结束问诊。'
        }
      }
    ]
  },

  {
    id: 'life-car-repair',
    category: 'life',
    track: 'life',
    badge: '🆕 生活扩容',
    title: '海外修车与报价沟通',
    titleEn: 'Auto Repair & Maintenance Quote',
    icon: '🔧',
    difficulty: 'normal',
    roleName: 'Mike Donovan',
    roleTitle: '本地汽修厂技师主管 (Service Advisor)',
    targetTurns: 5,
    goals: [
      '用简单清晰的英文描述车灯报警、刹车异响或启动异常',
      '坚持先拿书面分项报价 (written estimate) 再确认授权维修',
      '学会礼貌区分“立刻必修的安全项”和“可延后的保养项”'
    ],
    opening: {
      en: "Morning! Welcome to Donovan Auto Care. I saw you booked a drop-in inspection—what seems to be going on with the car, and when did you first notice the issue?",
      zh: "早啊！欢迎来到 Donovan 汽修店。我看到你预约了临时检测——车子看起来哪里不对劲？你最早是什么时候注意到这个问题的？"
    },
    openingHints: {
      starters: [
        "Since Tuesday, the check engine light has been on and I hear a strange noise when...",
        "Whenever I hit the brakes, there's a squeaking sound coming from the..."
      ],
      keywords: [
        { word: 'check engine light', zh: '发动机故障灯' },
        { word: 'brake pads', zh: '刹车片' },
        { word: 'squeaking noise', zh: '尖锐异响' },
        { word: 'warning light', zh: '报警指示灯' }
      ],
      tip: '不懂汽车专业词没关系！描述“什么灯亮了 + 什么声音 + 什么时候出现（刹车时/启动时/高速时）”最实用。'
    },
    keyPhrases: [
      {
        phrase: 'written estimate / quote',
        phonetic: '/ˈrɪtn ˈestɪmət/',
        meaning: '书面报价单（防乱收费利器）',
        example: 'Could I get a written estimate before you start any repair work?'
      },
      {
        phrase: 'parts and labor',
        phonetic: '/pɑːts ənd ˈleɪbər/',
        meaning: '配件费和人工工时费',
        example: 'Does that quote include both parts and labor, plus tax?'
      },
      {
        phrase: 'urgent vs. can wait',
        phonetic: '/ˈɜːdʒənt/',
        meaning: '紧急必修项 vs 可暂缓项',
        example: 'Which items are urgent for safety, and which ones can wait a few months?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Thanks, that helps narrow it down fast. We'll run a diagnostic scan and check the brake pads. Before we touch anything costly, do you have a budget or pickup deadline today?",
        replyZh: "谢谢，这帮我们很快缩小排查范围。我们先做个电脑故障诊断再看看刹车片。在动任何高价维修前，你今天有预算上限或取车时间要求吗？",
        sampleBetter: {
          text: "For the past two days, the check engine light has stayed on, and I've been hearing a slight squeaking noise from the front wheels whenever I brake.",
          reason: "准确描述现象、发生部位与触发时机，零废话高效率。"
        },
        hints: {
          starters: [
            "Please call me with a written estimate before doing any work beyond the diagnostic check.",
            "I'd really appreciate picking it up before ___ if possible, since I need it for work."
          ],
          keywords: [
            { word: 'before doing any work', zh: '在开始任何维修之前' },
            { word: 'diagnostic fee', zh: '检测诊断费' },
            { word: 'approval', zh: '本人确认授权' }
          ],
          tip: '海外修车防坑金句：一定要明确要求“超过检测费的任何维修必须先给我报价并经我确认”。'
        },
        modelUpgrade: {
          question: 'What seems to be going on with the car?',
          answerEn: "Since Wednesday morning, the check engine light has stayed on, and I hear a squeaking noise from the front left side whenever I hit the brakes slowly. It still drives fine on flat roads, so I'd love a diagnostic scan and a written estimate before you carry out any repairs.",
          answerZh: "从周三早上开始，发动机故障灯一直亮着，而且我轻踩刹车时左前轮会有尖锐异响。平路开起来还正常，所以我希望先做诊断检测，并在开始任何维修前给我一份书面报价单。"
        }
      },
      {
        replyEn: "Totally fair—we never do work without approval. Good news: it's just a worn front brake pad set and an aging battery, totaling $580 parts and labor. The rear tires are getting low too, which would add $320. Want us to do all of it?",
        replyZh: "完全合理——我们从不未经同意就施工。好消息是只是前刹车片磨损加电瓶老化，含配件和工时共 580 美元。后胎花纹也偏浅了，换的话再加 320 美元。要我们全做了吗？",
        sampleBetter: {
          text: "Please call or text me a breakdown quote including parts and labor before proceeding with any repairs beyond the initial diagnostic fee. I'll need the car back before 5 PM if possible.",
          reason: "'breakdown quote'（分项明细报价）和 'before proceeding' 气场很稳，不容易被推销加项。"
        },
        hints: {
          starters: [
            "Which items are truly urgent for safety today, and which ones can wait a couple of months?",
            "Let's go ahead with the brakes and battery today, and hold off on the tires until..."
          ],
          keywords: [
            { word: 'hold off on', zh: '先暂缓某项' },
            { word: 'safety-critical', zh: '关乎安全必须立刻修的' },
            { word: 'tax included', zh: '是否含税' }
          ],
          tip: '学会拆单：安全急修项立刻做（刹车/电瓶），非紧急项（如还可以再跑几千公里的轮胎）说 hold off on。'
        }
      },
      {
        replyEn: "Definitely do the brakes right away for safety—the battery can survive a week or two, and the rear tires still have roughly 4,000 km left. And yes, $580 includes tax. Does the shop warranty work for you?",
        replyZh: "为了安全刹车肯定要立刻换——电瓶还能撑一两周，后胎大概还能跑四千公里。580 美元是含税价。需要我说明一下本店维修质保吗？",
        sampleBetter: {
          text: "Thanks for breaking that down! Let's take care of the safety-critical brake pads right now, confirm whether the quote covers tax and warranty, and hold off on the rear tires until next month.",
          reason: "条理极清、礼貌果断，完全掌握海外消费主导权。"
        },
        hints: {
          starters: [
            "Yes, how long is the warranty on both parts and labor, and will I get a service record?",
            "Sounds good! Could you text me once it's ready for pickup?"
          ],
          keywords: [
            { word: 'warranty', zh: '质保期' },
            { word: 'old parts', zh: '换下来的旧件' },
            { word: 'service record', zh: '维修保养记录' }
          ],
          tip: '顺口确认质保时长（12 months / 20,000 km）和取车通知方式，将来卖二手车也能用到维修记录。'
        }
      },
      {
        replyEn: "We offer a 12-month or 20,000 km warranty on both parts and labor, and I'll text you the invoice and pickup link around 3:30 PM. Thanks for trusting us!",
        replyZh: "我们配件和工时都提供 12 个月或 2 万公里质保，下午 3 点半左右我会发短信把账单和取车通知发你。感谢信任！",
        sampleBetter: {
          text: "Great! Please note the warranty details on the invoice and text me as soon as it's ready for pickup. Thanks for explaining everything so honestly!",
          reason: "礼貌干练地敲定收尾。"
        },
        hints: {
          starters: [
            "Awesome, I'll keep an eye on my phone. Have a great afternoon, Mike!"
          ],
          keywords: [
            { word: 'keep an eye on', zh: '留意' }
          ],
          tip: '轻松致谢告别。'
        }
      }
    ]
  },

  {
    id: 'life-visa-embassy',
    category: 'life',
    track: 'life',
    badge: '🆕 生活扩容',
    title: '工作签证面签与补件沟通',
    titleEn: 'Work Visa Interview & Embassy Desk',
    icon: '🛂',
    difficulty: 'challenge',
    roleName: 'Officer Elena Ross',
    roleTitle: '领事馆签证面谈官 (Consular Officer)',
    targetTurns: 5,
    goals: [
      '简明精准说明雇主、岗位职责、薪资资助与合同期限',
      '面对“为什么去海外/是否有移民倾向”追问时保持冷静客观',
      '若遇材料缺项或行政审核，礼貌确认补交方式与预计周期'
    ],
    opening: {
      en: "Good morning. Please hand me your passport, sponsorship letter, and university enrollment certificate. What is the exact job title you've been offered, and who is sponsoring your work visa?",
      zh: "早上好。请把你的护照、雇主担保函和大学在读证明递给我。你拿到的具体岗位名称是什么，由哪家公司担保你的工作签证？"
    },
    openingHints: {
      starters: [
        "Good morning! Here are all three documents. I've been offered a ___ role at...",
        "My work visa is being sponsored by ___, and my main duties include..."
      ],
      keywords: [
        { word: 'apply for a visa', zh: '申请签证（中间要加 for）' },
        { word: 'sponsorship letter', zh: '雇主担保函' },
        { word: 'full-time contract', zh: '全职合同' }
      ],
      tip: '面签回答原则：像新闻播音一样“短、准、稳”！不要紧张地讲长篇废话，先递材料再直接报出准确公司名与岗位名。'
    },
    keyPhrases: [
      {
        phrase: 'apply for a work visa',
        phonetic: '/əˈplaɪ fɔːr ə wɜːk ˈviːzə/',
        meaning: '申请工作签证（不可漏 for）',
        example: 'I am applying for a skilled work visa supported by my employer.'
      },
      {
        phrase: 'sponsorship reference number',
        phonetic: '/ˈspɒnsəʃɪp ˈrefrəns/',
        meaning: '雇主担保编号',
        example: 'Here is my employer’s sponsorship reference number on page two.'
      },
      {
        phrase: 'submit the missing document',
        phonetic: '/səbˈmɪt/',
        meaning: '补充提交缺失材料',
        example: 'Could you confirm how and by when I should submit the missing document?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Thank you. I notice you're still in your junior year—when exactly do you graduate, and why is this employer hiring an international graduate for this role?",
        replyZh: "谢谢。我看到你目前还是大三——你具体什么时候毕业？另外为什么这家雇主要为这个岗位聘请国际毕业生？",
        sampleBetter: {
          text: "Good morning! Here are my passport, sponsorship letter, and enrollment certificate. I've accepted a Graduate Mining Engineer position sponsored by Aurora Resources Ltd.",
          reason: "干脆利落、文件对应准确，第一印象非常稳重。"
        },
        hints: {
          starters: [
            "I'm scheduled to graduate in ___, and this visa aligns with our start date in...",
            "The company selected me for my background in ___ and their graduate talent pipeline."
          ],
          keywords: [
            { word: 'scheduled to graduate', zh: '预计毕业时间' },
            { word: 'start date', zh: '入职日期' },
            { word: 'technical skills', zh: '专业技术能力' }
          ],
          tip: '清晰给出预计毕业年月与入职日期，简短说明岗位需要你的工程专业背景。'
        },
        modelUpgrade: {
          question: 'What is your job title, and who is sponsoring your work visa?',
          answerEn: "Good morning, Officer. Here are my passport, official sponsorship letter, and English enrollment certificate. I've been offered a full-time Graduate Mining Engineer position, and my visa is sponsored directly by the employer, Aurora Resources. My contract begins right after I complete my degree in June.",
          answerZh: "早上好，签证官。这是我的护照、正式担保函和英文在读证明。我拿到的是全职管培采矿工程师岗位，签证由雇主 Aurora Resources 直接担保，合同在我六月完成学业后正式生效。"
        }
      },
      {
        replyEn: "Okay, that timeline lines up. One detail: your official transcript doesn't include a certified English translation page yet, and I'd also like to verify your accommodation plan for the first month.",
        replyZh: "好，时间线吻合。有个细节：你的正式成绩单目前还没附带认证英文翻译页，另外我也想核实你第一个月的住宿安排。",
        sampleBetter: {
          text: "I'm scheduled to graduate next June, which aligns with the company's onboarding date. They selected me because my engineering coursework and site internship closely match their project needs.",
          reason: "简洁有逻辑，时间线与岗位匹配度一清二楚。"
        },
        hints: {
          starters: [
            "Here is the employer letter confirming temporary housing for the first month.",
            "I can obtain a certified translation right away—should I upload it online or mail it in?"
          ],
          keywords: [
            { word: 'certified translation', zh: '认证翻译件' },
            { word: 'temporary accommodation', zh: '首月临时住宿' },
            { word: 'processing time', zh: '预计审核周期' }
          ],
          tip: '遇到要求补件千万别慌！坦然接受并礼貌问清三个关键点：补哪份件、怎么提交（线上还是邮寄）、截止日期与预计耗时。'
        }
      },
      {
        replyEn: "I'll hand you this white slip with an upload portal link. Submit the certified transcript within 14 days—we usually resume processing within 5 business days after receiving it. Any questions?",
        replyZh: "我给你这张白色补件单，上面有上传入口链接。请在 14 天内提交认证成绩单——收到后我们通常会在 5 个工作日内恢复审核。还有什么问题吗？",
        sampleBetter: {
          text: "Thanks for pointing that out. Here is the confirmation of my company-provided temporary accommodation. For the certified transcript translation, could you confirm whether I should upload a PDF or bring the original?",
          reason: "处变不惊、条理清晰，展现了非常成熟稳重的沟通力。"
        },
        hints: {
          starters: [
            "Just to confirm, will you keep my passport now, and will I get an email confirmation once it's uploaded?",
            "Thank you! I'll submit it within the next two days so everything stays on track."
          ],
          keywords: [
            { word: 'keep my passport', zh: '暂时留存护照' },
            { word: 'email confirmation', zh: '邮件回执确认' },
            { word: 'on track', zh: '按计划推进' }
          ],
          tip: '核实护照是否留存、上传后是否有确认邮件，避免回家后焦虑。'
        }
      },
      {
        replyEn: "Yes, we'll hold your passport safely and send an automated confirmation email once your PDF is reviewed. Good luck with your new role!",
        replyZh: "是的，我们会妥善保管你的护照，并在收到审核 PDF 后自动发送确认邮件。祝你新工作顺利！",
        sampleBetter: {
          text: "Got it, thank you! Just to double-check, you'll keep my passport in the meantime, and I'll receive an email confirmation once the upload is processed?",
          reason: "礼貌确认关键事项，安心离场。"
        },
        hints: {
          starters: [
            "Thank you very much for your clarity and help today! Have a nice day."
          ],
          keywords: [
            { word: 'have a nice day', zh: '祝您今天愉快' }
          ],
          tip: '微笑道谢礼貌离场。'
        }
      }
    ]
  },

  {
    id: 'life-roommate-dispute',
    category: 'life',
    track: 'life',
    badge: '🆕 生活扩容',
    title: '海外合租纠纷与委婉立规',
    titleEn: 'Roommate Dispute & House Rules',
    icon: '🏡',
    difficulty: 'normal',
    roleName: 'Samir Haddad',
    roleTitle: '海外合租室友 (Flatmate / Roommate)',
    targetTurns: 5,
    goals: [
      '用 “I-statement” 委婉而不指责地表达噪音、卫生或账单问题',
      '避免冷战或硬吵，把情绪转化为清晰可执行的合租公约',
      '达成账单平摊、安静时段与打扫轮值的双方共识'
    ],
    opening: {
      en: "Hey! Sorry I left the dishes in the sink again last night—it was a crazy shift at work. And I know my friends got a bit loud around midnight too. Everything okay on your end?",
      zh: "嗨！抱歉昨晚我又把碗留在水槽里了——上班那班实在太累了。而且我知道我朋友半夜也吵了点。你这边还好吗？"
    },
    openingHints: {
      starters: [
        "Thanks for bringing it up! I know work gets exhausting, though I've had a tough time sleeping because...",
        "No worries about a one-off night, I just wanted to chat so we can agree on..."
      ],
      keywords: [
        { word: 'bring it up', zh: '主动提起（聊这个话题）' },
        { word: 'quiet hours', zh: '安静休息时段' },
        { word: 'meet halfway', zh: '各退一步、折中协商' },
        { word: 'split the bills', zh: '平摊账单' }
      ],
      tip: '跨文化合租沟通秘诀：先肯定对方的辛苦，再说“我最近的真实感受”（I feel / I need），最后一起商量双方都舒服的规矩。'
    },
    keyPhrases: [
      {
        phrase: 'meet halfway',
        phonetic: '/miːt ˌhɑːfˈweɪ/',
        meaning: '各退一步、找折中方案',
        example: 'How about we meet halfway and set quiet hours after 11 PM on weeknights?'
      },
      {
        phrase: 'split the bills evenly',
        phonetic: '/splɪt ðə bɪlz ˈiːvənli/',
        meaning: '平均分摊账单',
        example: 'Let’s use an app like Splitwise to split the bills evenly each month.'
      },
      {
        phrase: 'heads-up',
        phonetic: '/ˌhedz ˈʌp/',
        meaning: '提前打招呼提醒',
        example: 'Could you give me a quick heads-up before inviting friends over late?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Fair point—I honestly didn't realize the walls were that thin. I really don't want to make things awkward between us. What quiet hours or kitchen routine would work best for you?",
        replyZh: "说得有道理——我真没意识到墙隔音这么差。我绝对不想把咱们关系搞僵。你觉得什么样的安静时段和厨房规矩最合适？",
        sampleBetter: {
          text: "Thanks for bringing it up openly. I totally get that long shifts are exhausting, though loud noise past midnight makes it tough for me to focus the next day. Could we agree on a few simple ground rules?",
          reason: "情绪平和、先共情再说影响，没有一丝指责感，极容易让对方主动配合。"
        },
        hints: {
          starters: [
            "On weeknights, quiet hours from ___ to ___ would really help me sleep well.",
            "For the kitchen, maybe we can wash dishes within ___ hours, or give each other a quick heads-up?"
          ],
          keywords: [
            { word: 'ground rules', zh: '基本约定/合租公约' },
            { word: 'shared spaces', zh: '公共区域' },
            { word: 'chore chart', zh: '家务轮值表' }
          ],
          tip: '提出具体、低门槛的规则（如：工作日 11 点后静音、碗筷当晚/次日上午洗掉、聚会提前发个短信提醒）。'
        },
        modelUpgrade: {
          question: 'My friends got loud and I left dishes again. Everything okay?',
          answerEn: "Thanks for bringing it up, Samir. I know shifts can be draining, and I don't want to make a big deal out of a one-off night. At the same time, I've been struggling to sleep when things get loud past midnight, so could we take five minutes to set a couple of easy house rules that work for both of us?",
          answerZh: "谢谢你主动聊起，Samir。我知道轮班很累，我也不是想为偶尔一次小题大做。不过半夜太吵确实会影响我睡眠，咱们要不要花五分钟定两条对彼此都轻松的合租小规矩？"
        }
      },
      {
        replyEn: "11 PM quiet hours on weeknights and rinsing dishes before heading to bed sounds super reasonable. By the way, electricity and Wi-Fi are due Friday—do you want to stick with transferring directly or use a bill-splitting app?",
        replyZh: "工作日晚上 11 点安静时段、睡前顺手冲刷碗筷听起来非常合理。对了，电费和网费周五到期——你想继续直接转账还是用分账 App？",
        sampleBetter: {
          text: "On weeknights, setting quiet hours after 11 PM and giving a quick heads-up before guests come over would be awesome. For shared spaces, rinsing dishes within the same day keeps things easy for both of us.",
          reason: "兼顾了周末弹性与工作日边界，显得大度又好相处。"
        },
        hints: {
          starters: [
            "Using an app like Splitwise works great so we can both track receipts clearly and...",
            "Let's split the utility bills evenly every month—I can send you my share by..."
          ],
          keywords: [
            { word: 'track receipts', zh: '留存账单明细' },
            { word: 'utility bills', zh: '水电燃气费' },
            { word: 'clear and hassle-free', zh: '清楚省心' }
          ],
          tip: '谈钱明算账最好用工具（Splitwise / 截图留账），强调“对双方都清楚省心”。'
        }
      },
      {
        replyEn: "Splitwise is a lifesaver—I'll set up the group tonight and add the receipts! And if either of us ever feels something's slipping, let's just text each other directly instead of holding it in.",
        replyZh: "Splitwise 真是救星——今晚我就建群把账单传上去！以后咱们谁觉得哪里不太妥，就直接发消息沟通，别憋在心里。",
        sampleBetter: {
          text: "Let's use Splitwise so we can upload the utility receipts and split the bills evenly without any guesswork. I'll always transfer my share the same day you post it.",
          reason: "主动承诺“看到账单当天转账”，是最让人喜欢的神仙室友态度！"
        },
        hints: {
          starters: [
            "Deal! Open communication definitely makes living together way smoother.",
            "Sounds awesome—thanks for being so chill and easy to talk to!"
          ],
          keywords: [
            { word: 'open communication', zh: '坦诚开放的沟通' },
            { word: 'no hard feelings', zh: '不伤和气' }
          ],
          tip: '用轻松友好的句子收尾，把一次“纠纷”变成更融洽的合租关系。'
        }
      },
      {
        replyEn: "Right back at you! By the way, I'll tackle the dishes right after I grab coffee. Have a good one!",
        replyZh: "彼此彼此！对了，我喝完咖啡马上就把碗洗了。今天开心点！",
        sampleBetter: {
          text: "Deal! Open communication keeps things super easy and stress-free. Thanks for being so understanding, Samir!",
          reason: "干净利落，尽显高情商跨文化沟通。"
        },
        hints: {
          starters: [
            "Thanks a lot, Samir! Talk to you later tonight."
          ],
          keywords: [
            { word: 'talk to you later', zh: '回头聊' }
          ],
          tip: '友好收尾。'
        }
      }
    ]
  }
];
