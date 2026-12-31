// 28个核心口语练习场景库：原18个经典场景 + 10个v2.0扩容场景（面试14 + 生活14）
import { EXTRA_SCENARIOS } from './scenarios-extra.js';

export const SCENARIO_CATEGORIES = [
  {
    id: 'interview',
    name: '英文面试',
    subtitle: '海外求职 · 外企远程 · 跨国入职全流程',
    icon: '💼',
    badgeColor: '#2563eb'
  },
  {
    id: 'life',
    name: '出国生活',
    subtitle: '落地安家 · 日常办事 · 职场邻里社交',
    icon: '✈️',
    badgeColor: '#059669'
  }
];

export const DIFFICULTY_LEVELS = {
  easy: {
    id: 'easy',
    label: '简单',
    cefr: 'CET-4 基础',
    desc: '短句高频词，语速温和，引导式追问',
    color: '#10b981'
  },
  normal: {
    id: 'normal',
    label: '正常',
    cefr: '四六级过渡',
    desc: '贴合四级560/六级440，自然连贯追问细节',
    color: '#3b82f6'
  },
  challenge: {
    id: 'challenge',
    label: '挑战',
    cefr: '海外实战递进',
    desc: '地道习语与深度压力追问，随轮次逐步加难',
    color: '#f59e0b'
  }
};

export const SCENARIOS = [
  // ==================== 一、英文面试（8个） ====================
  {
    id: 'interview-intro',
    category: 'interview',
    title: '自我介绍',
    titleEn: 'Tell Me About Yourself',
    icon: '👋',
    difficulty: 'easy',
    roleName: 'Sarah Jenkins',
    roleTitle: '海外科技公司招聘经理 (HR Recruiter)',
    targetTurns: 5,
    goals: [
      '用 3~5 句话清晰交代专业背景与核心优势',
      '避免照背简历流水账，突出与岗位的匹配点',
      '自然回应面试官关于实习或校园经历的追问'
    ],
    opening: {
      en: "Hi there! Thanks for joining our video call today. Before we dive into the details, could you tell me a little bit about yourself and your background?",
      zh: "你好！感谢今天参加我们的视频面试。在我们深入细节之前，你能简单介绍一下你自己和你的背景吗？"
    },
    openingHints: {
      starters: [
        "Sure! I'm currently a junior majoring in ___, and I specialize in...",
        "Thank you for having me. To briefly introduce myself, I have a background in..."
      ],
      keywords: [
        { word: 'junior student', zh: '大三学生' },
        { word: 'major in', zh: '主修……专业' },
        { word: 'hands-on experience', zh: '实践动手经验' },
        { word: 'passionate about', zh: '对……充满热情' }
      ],
      tip: '建议采用「现在（大三专业）→ 过去（1个亮点项目/实习）→ 未来（为什么投递该岗位）」三段式结构。'
    },
    keyPhrases: [
      {
        phrase: 'hands-on experience',
        phonetic: '/ˌhændz ˈɒn ɪkˈspɪəriəns/',
        meaning: '实际动手经验；实战经历',
        example: 'I gained hands-on experience through two campus software projects.'
      },
      {
        phrase: 'a great fit for',
        phonetic: '/ə ɡreɪt fɪt fɔːr/',
        meaning: '非常适合……（岗位/团队）',
        example: 'My analytical mindset makes me a great fit for this junior role.'
      },
      {
        phrase: 'fast learner',
        phonetic: '/fɑːst ˈlɜːnər/',
        meaning: '学习能力强的人',
        example: 'I am a fast learner who adapts quickly to new tools and workflows.'
      }
    ],
    demoFlow: [
      {
        replyEn: "That sounds like a solid academic foundation! What sparked your interest in choosing this major in the first place?",
        replyZh: "听起来你的专业基础很扎实！最初是什么激发了你选择这个专业的兴趣呢？",
        sampleBetter: {
          text: "Thanks for having me! I'm currently a junior majoring in Computer Science, with hands-on experience in web development and a strong interest in international tech teams.",
          reason: "用 'currently a junior majoring in...' 比 'I am third year university student' 更地道自然，且用 'with hands-on experience' 直接点出实战亮点。"
        },
        hints: {
          starters: [
            "What initially drew me to this field was...",
            "I've always been fascinated by how ___ solves real-world problems."
          ],
          keywords: [
            { word: 'sparked my interest', zh: '激发了我的兴趣' },
            { word: 'solve real-world problems', zh: '解决现实问题' },
            { word: 'curiosity', zh: '好奇心' }
          ],
          tip: '可以讲一个小契机或你喜欢该专业解决实际问题的成就感。'
        },
        modelUpgrade: {
          question: 'Tell me about yourself.',
          answerEn: "Thank you for having me, Sarah. I'm currently a junior majoring in Software Engineering. Over the past two years, I've built strong fundamentals in full-stack development through coursework and team hackathons. I'm now eager to bring my problem-solving skills and global perspective to an international internship.",
          answerZh: "感谢您的邀请，Sarah。我目前是一名软件工程专业的大三学生。过去两年里，我通过课程学习和团队黑客松打下了扎实的全栈开发基础。现在我非常渴望把我的问题解决能力和国际视野带到海外团队中。"
        }
      },
      {
        replyEn: "I love hearing that kind of genuine motivation. Outside of regular classes, how do you usually sharpen your practical skills?",
        replyZh: "我很喜欢听到这种真诚的动力。在日常课堂之外，你通常是怎么提升实战技能的？",
        sampleBetter: {
          text: "What really drew me to this field was building small tools that actually make people's lives easier. Seeing my work in action gives me a huge sense of achievement.",
          reason: "用 'What really drew me to...' 强调句开头很有感染力，'sense of achievement' 表达成就感非常地道。"
        },
        hints: {
          starters: [
            "Outside the classroom, I actively participate in...",
            "I usually keep my skills sharp by working on ___ and reading..."
          ],
          keywords: [
            { word: 'side projects', zh: '个人课余项目' },
            { word: 'open-source', zh: '开源项目' },
            { word: 'collaborate with', zh: '与……协作' }
          ],
          tip: '提到具体的课外实践（如个人项目、竞赛、英语技术文档阅读）会很加分。'
        }
      },
      {
        replyEn: "Being proactive makes a big difference. If your teammates had to describe you in three words, what do you think they would say?",
        replyZh: "主动性确实非常重要。如果你的队友用三个词来形容你，你觉得他们会说什么？",
        sampleBetter: {
          text: "Beyond coursework, I regularly build side projects and read English documentation to stay up to date with industry practices.",
          reason: "'Beyond coursework' 比 'Except classes' 准确（except 表示排除，beyond 表示除……之外还有），'stay up to date with' 是高频职场短语。"
        },
        hints: {
          starters: [
            "I think they'd describe me as reliable, adaptable, and...",
            "My teammates often say that I'm someone who..."
          ],
          keywords: [
            { word: 'reliable', zh: '靠谱的、值得信赖的' },
            { word: 'detail-oriented', zh: '注重细节的' },
            { word: 'open-minded', zh: '思想开放的、乐于听取意见的' }
          ],
          tip: '选 2~3 个积极形容词，并附上简短的一句话例子佐证。'
        }
      },
      {
        replyEn: "Those are wonderful qualities for a collaborative team. Lastly, what excites you most about applying for this position with us?",
        replyZh: "对于注重协作的团队来说，这些都是很棒的品质。最后，申请我们这个岗位最让你兴奋的一点是什么？",
        sampleBetter: {
          text: "They would probably call me reliable, detail-oriented, and supportive, because I always deliver my tasks on time and enjoy helping teammates troubleshoot issues.",
          reason: "给出三个精准职场形容词后紧跟 'because...' 具体行为支撑，说服力立刻翻倍。"
        },
        hints: {
          starters: [
            "What excites me most is your company's focus on...",
            "I really admire your team's culture of ___, and I'd love to contribute to..."
          ],
          keywords: [
            { word: 'company culture', zh: '企业文化' },
            { word: 'make an impact', zh: '产生实际贡献/影响' },
            { word: 'grow alongside', zh: '与……共同成长' }
          ],
          tip: '把公司吸引你的特点和你能贡献的价值结合起来收尾！'
        }
      }
    ]
  },

  {
    id: 'interview-why-abroad',
    category: 'interview',
    title: '为什么想出国工作',
    titleEn: 'Why Do You Want to Work Abroad?',
    icon: '🌍',
    difficulty: 'normal',
    roleName: 'Marcus Weber',
    roleTitle: '跨国企业部门主管 (Hiring Manager)',
    targetTurns: 5,
    goals: [
      '真诚表达海外职业发展的内驱力，而非单纯“想出去看看”',
      '展示跨文化适应力与开放沟通心态',
      '打消面试官对异国生活稳定性的顾虑'
    ],
    opening: {
      en: "I noticed from your resume that you're currently studying in China and looking for opportunities overseas. What motivates you to pursue a career abroad?",
      zh: "我从简历上看到你目前在中国读书，正在寻找海外工作机会。是什么促使你想出国发展职业生涯呢？"
    },
    openingHints: {
      starters: [
        "There are two main reasons why I'm excited to work abroad. First...",
        "Working in a diverse international environment has been a long-term goal of mine because..."
      ],
      keywords: [
        { word: 'diverse perspectives', zh: '多元视角' },
        { word: 'cross-cultural collaboration', zh: '跨文化协作' },
        { word: 'step out of my comfort zone', zh: '走出舒适圈' }
      ],
      tip: '重点结合“行业前沿视野 + 跨文化团队协作 + 自身成长规划”来谈，比只说旅游体验更职业化。'
    },
    keyPhrases: [
      {
        phrase: 'cross-cultural environment',
        phonetic: '/ˌkrɒs ˈkʌltʃərəl ɪnˈvaɪrənmənt/',
        meaning: '跨文化环境',
        example: 'Thriving in a cross-cultural environment is important for my growth.'
      },
      {
        phrase: 'step out of my comfort zone',
        phonetic: '/step aʊt əv maɪ ˈkʌmfət zəʊn/',
        meaning: '走出舒适圈',
        example: 'Moving abroad pushes me to step out of my comfort zone.'
      },
      {
        phrase: 'adapt to',
        phonetic: '/əˈdæpt tuː/',
        meaning: '适应……',
        example: 'I can quickly adapt to different communication styles.'
      }
    ],
    demoFlow: [
      {
        replyEn: "That's a very thoughtful perspective. Moving to a new country can be challenging, though. Have you ever collaborated with people from different cultural backgrounds before?",
        replyZh: "这个想法很成熟。不过搬到一个新国家可能会很有挑战。你之前有过和不同文化背景的人合作的经历吗？",
        sampleBetter: {
          text: "I'm eager to work in a cross-cultural environment where diverse perspectives drive innovation, and I believe your international hub is the ideal place to challenge myself.",
          reason: "把个人诉求与对方的国际化创新氛围绑定，显得目标清晰且职业化。"
        },
        hints: {
          starters: [
            "Yes, I actually worked with international students during...",
            "Even though I haven't worked abroad yet, I've gained exposure through..."
          ],
          keywords: [
            { word: 'exchange students', zh: '交换生' },
            { word: 'mutual respect', zh: '互相尊重' },
            { word: 'active listening', zh: '积极倾听' }
          ],
          tip: '没有出国经历也没关系！可以举校园国际交流、线上开源社区或全英文课程小组的例子。'
        },
        modelUpgrade: {
          question: 'What motivates you to pursue a career abroad?',
          answerEn: "Working in an international team has been my goal since freshman year. First, I thrive on diverse perspectives—collaborating with colleagues from different backgrounds sparks more creative solutions. Second, your region is leading innovation in our industry, and I'm ready to step out of my comfort zone and commit long-term.",
          answerZh: "加入国际化团队是我从大一起就确立的目标。首先，我很享受多元视角的碰撞——与不同背景的同事合作能激发更有创意的方案；其次，贵地区在行业创新上处于前沿，我已经准备好走出舒适圈并长期投入。"
        }
      },
      {
        replyEn: "Good example! What do you think will be the biggest adjustment for you when working in an overseas office, and how would you handle it?",
        replyZh: "很好的例子！你觉得在海外办公室工作，你面临的最大适应调整会是什么？你打算怎么应对？",
        sampleBetter: {
          text: "During an online global hackathon, I teamed up with students from Europe. It taught me to communicate expectations explicitly rather than assuming everyone thinks alike.",
          reason: "'communicate expectations explicitly'（明确沟通预期）是跨文化职场非常加分的表达。"
        },
        hints: {
          starters: [
            "I think the biggest adjustment might be the direct communication style, so I plan to...",
            "Adapting to local workplace norms takes time, and I'd approach it by..."
          ],
          keywords: [
            { word: 'workplace norms', zh: '职场习惯与规范' },
            { word: 'ask for clarification', zh: '主动确认/请求澄清' },
            { word: 'keep an open mind', zh: '保持开放心态' }
          ],
          tip: '坦诚指出“沟通方式差异”或“初期语言俚语”，紧接着给出积极解决方案（多观察、主动确认）。'
        }
      },
      {
        replyEn: "Being willing to ask clarifying questions early saves everyone a lot of trouble. How does your family feel about your plan to relocate abroad after graduation?",
        replyZh: "尽早主动确认清楚确实能省去很多麻烦。你的家人对你毕业后出国工作的计划怎么看？",
        sampleBetter: {
          text: "The fast-paced English meetings and local idioms might take a couple of weeks to get used to, so I always clarify key action items right away.",
          reason: "'get used to' 表示习惯适应，'clarify key action items' 体现极强的职场执行力。"
        },
        hints: {
          starters: [
            "My family is very supportive of my decision because...",
            "We've discussed it thoroughly, and they fully back my long-term plan to..."
          ],
          keywords: [
            { word: 'fully supportive', zh: '全力支持' },
            { word: 'independent', zh: '独立的' },
            { word: 'long-term commitment', zh: '长期投入' }
          ],
          tip: '面试官问这题主要是确认你的海外留任稳定性，强调自己独立性强、家人支持即可。'
        }
      },
      {
        replyEn: "That's reassuring to know. Looking ahead, do you see yourself settling down overseas for at least a few years?",
        replyZh: "听到这个很让人放心。展望未来，你打算在海外至少稳定发展几年吗？",
        sampleBetter: {
          text: "My parents are very supportive because I've lived independently since college and have been preparing for an overseas career for over two years.",
          reason: "点明已经为此准备了两年以上且生活独立，能有效消除招聘方的顾虑。"
        },
        hints: {
          starters: [
            "Definitely. My plan is to commit for at least 3 to 5 years so I can...",
            "Yes, I'm looking for a stable long-term role where I can grow into..."
          ],
          keywords: [
            { word: 'settle in', zh: '安顿下来、融入' },
            { word: 'build a career', zh: '建立事业' },
            { word: 'contribute consistently', zh: '持续做出贡献' }
          ],
          tip: '给出明确的 3~5 年成长预期，展现稳定与诚意。'
        }
      }
    ]
  },

  {
    id: 'interview-project',
    category: 'interview',
    title: '介绍专业与项目经历',
    titleEn: 'Major & Project Experience',
    icon: '🚀',
    difficulty: 'normal',
    roleName: 'David Chen',
    roleTitle: '海外研发团队技术负责人 (Tech Lead)',
    targetTurns: 5,
    goals: [
      '用 STAR 法则（背景-任务-行动-结果）讲清一个核心项目',
      '突出“我”具体做了什么，而不只是“我们团队做了什么”',
      '清晰复盘项目中遇到的困难与解决过程'
    ],
    opening: {
      en: "Let's talk about your hands-on work. Could you walk me through one academic or personal project you're most proud of?",
      zh: "我们来聊聊你的实践经历吧。你能带我梳理一个你最引以为傲的课程项目或个人项目吗？"
    },
    openingHints: {
      starters: [
        "Sure! One project I'm really proud of is ___, which we built to solve...",
        "I'd love to share a four-person project where I was responsible for..."
      ],
      keywords: [
        { word: 'walk you through', zh: '带您梳理/介绍' },
        { word: 'was responsible for', zh: '负责……' },
        { word: 'aimed to solve', zh: '旨在解决……' }
      ],
      tip: '先用两句话交代项目是做什么的、你在里面担任什么角色（不要一上来就陷入琐碎细节）。'
    },
    keyPhrases: [
      {
        phrase: 'take ownership of',
        phonetic: '/teɪk ˈəʊnəʃɪp əv/',
        meaning: '全权负责……；主动承担',
        example: 'I took ownership of the frontend architecture and user testing.'
      },
      {
        phrase: 'bottleneck',
        phonetic: '/ˈbɒtlnek/',
        meaning: '瓶颈；卡点问题',
        example: 'We identified a database bottleneck during peak traffic.'
      },
      {
        phrase: 'measurable outcome',
        phonetic: '/ˈmeʒərəbl ˈaʊtkʌm/',
        meaning: '可衡量的结果/成效',
        example: 'The optimization delivered a measurable outcome, cutting load time by 40%.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Interesting! What was your specific role in that project, and what was the toughest technical or teamwork obstacle you ran into?",
        replyZh: "很有意思！你在那个项目里具体负责哪一块？你遇到的最棘手的技术或协作难题是什么？",
        sampleBetter: {
          text: "I'd love to share a campus study-planner web app I built last semester. It helps students track deadlines, and I took ownership of the core scheduling module.",
          reason: "用一句话说清产品价值，并用 'took ownership of' 清晰界定个人职责。"
        },
        hints: {
          starters: [
            "My specific responsibility was ___. The biggest challenge came up when...",
            "I led the ___ part. Halfway through the project, we ran into an issue with..."
          ],
          keywords: [
            { word: 'ran into an issue', zh: '遇到了一个问题' },
            { word: 'tight deadline', zh: '紧迫的截止时间' },
            { word: 'narrow down the root cause', zh: '定位根本原因' }
          ],
          tip: '面试官最看重你“怎么排查并解决问题”，先讲清卡点是什么。'
        },
        modelUpgrade: {
          question: 'Walk me through a project and a tough obstacle you solved.',
          answerEn: "Last semester, I led a three-person team to build a campus second-hand book platform. I took ownership of the backend API. Two days before launch, slow search queries caused timeouts. I analyzed the logs, added database indexing, and reduced response time by 65%, allowing us to launch smoothly to over 300 student users.",
          answerZh: "上学期我带领三人小组开发了校园二手书平台，我负责后端接口。上线前两天，慢查询导致请求超时。我分析了日志并添加数据库索引，将响应时间缩短了 65%，最终顺利上线并吸引了 300 多名学生使用。"
        }
      },
      {
        replyEn: "That sounds tricky under a student schedule. Walk me through the exact steps you took to resolve that issue.",
        replyZh: "在学生课业安排下遇到这种问题确实棘手。具体说说你是分哪几步解决它的？",
        sampleBetter: {
          text: "I was in charge of data integration, and our biggest hurdle was inconsistent API responses that kept crashing the dashboard.",
          reason: "'biggest hurdle'（最大障碍）是地道替换 'biggest problem' 的好词。"
        },
        hints: {
          starters: [
            "First, I reproduced the problem and analyzed ___. Then, I...",
            "To tackle it systematically, I broke the issue down into two parts..."
          ],
          keywords: [
            { word: 'break it down', zh: '拆解问题' },
            { word: 'implement a workaround', zh: '实施解决方案' },
            { word: 'verify the fix', zh: '验证修复效果' }
          ],
          tip: '用 First... Then... Finally... 展现你的逻辑条理性。'
        }
      },
      {
        replyEn: "Very systematic approach! What was the final outcome, and if you had two more weeks on this project, what would you improve?",
        replyZh: "非常有条理的做法！最终成果怎么样？如果再给你两周时间做这个项目，你会改进哪里？",
        sampleBetter: {
          text: "First, I isolated the failing requests with test cases. Then I discussed a cleaner data schema with my teammate, which completely eliminated the crashes.",
          reason: "动词 'isolated'（隔离定位）和 'eliminated'（彻底消除）非常精准专业。"
        },
        hints: {
          starters: [
            "In the end, we delivered on time and achieved ___. Looking back, I'd improve...",
            "The project earned an A grade and 200+ users. With two more weeks, I would add..."
          ],
          keywords: [
            { word: 'automated testing', zh: '自动化测试' },
            { word: 'user feedback', zh: '用户反馈' },
            { word: 'scalability', zh: '可扩展性' }
          ],
          tip: '用数字量化结果（分数、提速百分比、用户数），并展现复盘反思意识。'
        }
      },
      {
        replyEn: "Having that reflection mindset early in your career is impressive. How did your university coursework prepare you for projects like this?",
        replyZh: "在职业起步阶段就有这种复盘意识很让人印象深刻。你大学的专业课对做这类项目有什么帮助？",
        sampleBetter: {
          text: "We cut loading time in half and won second place in our department demo. Given two extra weeks, I'd add automated unit tests to catch edge cases earlier.",
          reason: "'cut ... in half' 比 'reduced 50%' 口语更自然，'catch edge cases' 尽显专业度。"
        },
        hints: {
          starters: [
            "Courses like ___ gave me solid theoretical fundamentals, while projects taught me...",
            "My major trained my structured thinking, especially when..."
          ],
          keywords: [
            { word: 'solid fundamentals', zh: '扎实的基础' },
            { word: 'bridge the gap', zh: '弥合（理论与实践的）差距' },
            { word: 'structured thinking', zh: '结构化思维' }
          ],
          tip: '说明“课程打底 + 项目落地”的互补关系即可漂亮收官。'
        }
      }
    ]
  },

  {
    id: 'interview-strengths',
    category: 'interview',
    title: '优缺点剖析',
    titleEn: 'Strengths & Weaknesses',
    icon: '⚖️',
    difficulty: 'normal',
    roleName: 'Emily Watson',
    roleTitle: '海外人事业务伙伴 (HRBP)',
    targetTurns: 5,
    goals: [
      '用真实事例支撑核心优点，避免空喊口号',
      '得体回答“最大缺点”：坦诚真实且不伤及岗位核心红线',
      '重点展示正在采取什么具体行动改进该缺点'
    ],
    opening: {
      en: "Every candidate brings something unique to a team. What would you consider your greatest professional strength, and can you share a quick example?",
      zh: "每位候选人都会给团队带来独特的价值。你认为自己最大的职业优势是什么？能分享一个简短的例子吗？"
    },
    openingHints: {
      starters: [
        "I'd say my greatest strength is my ability to ___. For instance...",
        "One of my core strengths is being highly organized. In my last team project..."
      ],
      keywords: [
        { word: 'adaptability', zh: '适应能力' },
        { word: 'problem-solving', zh: '解决问题的能力' },
        { word: 'follow through', zh: '坚持到底、落实到位' }
      ],
      tip: '“优点 + 1~2句具体结果事例”是黄金公式。'
    },
    keyPhrases: [
      {
        phrase: 'work in progress',
        phonetic: '/wɜːk ɪn ˈprəʊɡres/',
        meaning: '正在持续改进中的事',
        example: 'Public speaking is still a work in progress for me, so I practice weekly.'
      },
      {
        phrase: 'pay off',
        phonetic: '/peɪ ɒf/',
        meaning: '取得成效；得到回报',
        example: 'Double-checking edge cases always pays off before a release.'
      },
      {
        phrase: 'constructive feedback',
        phonetic: '/kənˈstrʌktɪv ˈfiːdbæk/',
        meaning: '建设性反馈',
        example: 'I actively seek constructive feedback from seniors.'
      }
    ],
    demoFlow: [
      {
        replyEn: "That's a very practical strength to have! Now on the flip side, what is an area of weakness you're currently working to improve?",
        replyZh: "这是非常实用的优势！那么反过来，你目前正在努力改进的一个缺点或短板是什么？",
        sampleBetter: {
          text: "My greatest strength is structured problem-solving. When tasks pile up, I prioritize urgent bottlenecks first so the whole team stays on track.",
          reason: "'pile up'（堆积）和 'stay on track'（保持正轨）地道又有画面感。"
        },
        hints: {
          starters: [
            "An area I'm actively improving is ___. In the past, I tended to...",
            "Sometimes I spend a bit too much time polishing small details, so recently I've started..."
          ],
          keywords: [
            { word: 'tend to', zh: '倾向于、往往会' },
            { word: 'time-boxing', zh: '时间盒管理法（限定时间）' },
            { word: 'delegate', zh: '委派、分工求助' }
          ],
          tip: '切忌假大空地说“我缺点是太努力”！可以说“公开英语即兴发言容易紧张”或“初期不好意思早求助，总想自己死磕太久”，然后立刻说改进方法。'
        },
        modelUpgrade: {
          question: 'What is an area of weakness you are working to improve?',
          answerEn: "In the past, I tended to spend too long troubleshooting a bug on my own before asking for help, because I didn't want to bother teammates. Realizing this could slow down team progress, I now use a 45-minute rule: if I'm still stuck, I summarize what I've tried and ask a concise question.",
          answerZh: "过去我遇到难题时往往自己死磕太久才求助，因为怕麻烦队友。意识到这会拖慢团队进度后，我现在执行“45分钟法则”：如果还卡着，就整理好已尝试的方法，简洁地向同事请教。"
        }
      },
      {
        replyEn: "I really appreciate your self-awareness. What concrete habit or method have you adopted recently to overcome that tendency?",
        replyZh: "我很欣赏你的自我认知。最近你养成了什么具体的习惯或方法来克服这个倾向呢？",
        sampleBetter: {
          text: "Earlier on, I felt nervous speaking up impromptu in English meetings, rather than waiting until my thoughts were 100% polished.",
          reason: "'speaking up impromptu'（即兴发言）精准点出了非母语求职者真实又可改进的小短板。"
        },
        hints: {
          starters: [
            "To address this, I've built a habit of...",
            "Over the past three months, I started setting checkpoints so that..."
          ],
          keywords: [
            { word: 'set a timer', zh: '设定计时器' },
            { word: 'jot down bullet points', zh: '快速记下要点' },
            { word: 'noticeable progress', zh: '明显的进步' }
          ],
          tip: '讲清楚一个可执行的动作（如提前列 3 个要点、设 30 分钟止损线）以及带来的积极变化。'
        }
      },
      {
        replyEn: "That's a smart, actionable tactic. How do you usually react when a supervisor gives you critical feedback on your work?",
        replyZh: "这是个聪明又可落地的方法。当上级对你的工作提出批评或改进意见时，你通常怎么反应？",
        sampleBetter: {
          text: "I started jotting down two bullet points before meetings and practicing daily, which has already made me much more confident contributing ideas.",
          reason: "'jotting down bullet points'（随手列要点）和 'contributing ideas' 是极地道的职场表达。"
        },
        hints: {
          starters: [
            "I see constructive criticism as a shortcut to grow. Usually, I listen carefully and...",
            "First, I make sure I don't take it personally. Instead, I clarify..."
          ],
          keywords: [
            { word: 'take it personally', zh: '往心里去、觉得针对个人' },
            { word: 'follow up', zh: '跟进落实' },
            { word: 'align expectations', zh: '对齐预期' }
          ],
          tip: '国外职场极看重 Coachability（可指导性）：不玻璃心 + 确认具体改进标准 + 下次落实。'
        }
      },
      {
        replyEn: "Coachability is honestly one of the top traits we look for in junior hires. What kind of team environment brings out your best work?",
        replyZh: "坦白说，“乐于接受指导”是我们招初级员工最看重的特质之一。什么样的团队氛围最能激发你的最佳状态？",
        sampleBetter: {
          text: "I never take it personally. I listen carefully, ask clarifying examples to align expectations, and apply the feedback right away in my next iteration.",
          reason: "'don't take it personally' + 'align expectations' 堪称外企沟通满分组合。"
        },
        hints: {
          starters: [
            "I do my best work in an open, collaborative team where...",
            "I thrive in environments that balance clear goals with..."
          ],
          keywords: [
            { word: 'transparent communication', zh: '透明坦诚的沟通' },
            { word: 'psychological safety', zh: '心理安全感（敢提问不怕错）' },
            { word: 'autonomy', zh: '自主空间' }
          ],
          tip: '强调喜欢“目标清晰、沟通坦诚、鼓励提问学习”的团队，与绝大多数欧美外企文化高度契合。'
        }
      }
    ]
  },

  {
    id: 'interview-career',
    category: 'interview',
    title: '职业规划',
    titleEn: 'Career Goals (3-5 Years)',
    icon: '🧭',
    difficulty: 'normal',
    roleName: ' Oliver Grant',
    roleTitle: '海外事业部总监 (Department Director)',
    targetTurns: 5,
    goals: [
      '分阶段阐述短期（入职1年）与中期（3~5年）职业目标',
      '将个人成长路径与应聘岗位的发展方向自然绑定',
      '展现脚踏实地的执行力而非好高骛远'
    ],
    opening: {
      en: "Since you're approaching your senior year soon, where do you see yourself professionally in the next three to five years?",
      zh: "你很快就要步入大四了，展望未来三到五年，你在职业发展上有什么规划？"
    },
    openingHints: {
      starters: [
        "In the first year or two, my main focus is to master ___. Looking 3 to 5 years ahead...",
        "I break my career plan into two stages: short-term execution and medium-term ownership..."
      ],
      keywords: [
        { word: 'in the short term', zh: '短期来看' },
        { word: 'build a solid track record', zh: '积累扎实的业绩记录' },
        { word: 'mentor junior teammates', zh: '指导新队友' }
      ],
      tip: '不要说“3年后我想自己创业离开”，而要按“第1年快速上手交付价值 → 3~5年独立负责核心模块并带新人”来谈。'
    },
    keyPhrases: [
      {
        phrase: 'hit the ground running',
        phonetic: '/hɪt ðə ɡraʊnd ˈrʌnɪŋ/',
        meaning: '一入职就迅速进入状态、快速上手',
        example: 'My goal is to hit the ground running in my first three months.'
      },
      {
        phrase: 'deepen my expertise',
        phonetic: '/ˈdiːpən maɪ ˌekspɜːˈtiːz/',
        meaning: '深化我的专业技能',
        example: 'I want to deepen my expertise in distributed systems.'
      },
      {
        phrase: 'take on more responsibility',
        phonetic: '/teɪk ɒn mɔː rɪˌspɒnsəˈbɪləti/',
        meaning: '承担更多责任',
        example: 'Over time, I hope to take on more responsibility in project leadership.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Breaking it into short-term and mid-term stages makes a lot of sense. In your first 90 days on the job, what would be your top priority?",
        replyZh: "分成短期和中期两个阶段非常合理。如果在入职的前 90 天里，你的首要任务会是什么？",
        sampleBetter: {
          text: "In the first two years, I aim to deepen my technical expertise and become a dependable contributor. Within five years, I hope to lead key features and mentor new hires.",
          reason: "短期做可靠贡献者（dependable contributor），中期负责核心模块并带新人，既有野心又务实。"
        },
        hints: {
          starters: [
            "During my first 90 days, my top priority would be getting up to speed on...",
            "I'd focus on understanding your workflow, delivering small wins early, and..."
          ],
          keywords: [
            { word: 'get up to speed', zh: '快速熟悉跟上进度' },
            { word: 'deliver small wins', zh: '先完成小目标建立信任' },
            { word: 'build rapport', zh: '建立融洽的同事关系' }
          ],
          tip: '熟悉流程规范 + 与团队建立信任 + 高质量完成初期小任务。'
        },
        modelUpgrade: {
          question: 'Where do you see yourself in three to five years?',
          answerEn: "In the first year, my priority is to hit the ground running, master your engineering workflows, and deliver reliable results. Over three to five years, I aim to deepen my domain expertise, take full ownership of complex modules, and gradually help mentor incoming interns as the team scales.",
          answerZh: "第一年我的重点是快速上手，熟练掌握团队研发流程并稳定交付成果。三到五年内，我希望深化领域专长，能够独立负责复杂模块，并在团队扩张时协助指导新来的实习生。"
        }
      },
      {
        replyEn: "Delivering small wins early is the best way to build trust. Would you prefer growing down a specialist expert track or moving toward team management eventually?",
        replyZh: "尽早交付小成果确实是建立信任的最好方式。长远来看，你更倾向于走专业技术深耕路线，还是逐步转向团队管理？",
        sampleBetter: {
          text: "In my first 90 days, I'd focus on getting up to speed with your codebase, building rapport with teammates, and delivering my initial tasks reliably.",
          reason: "'get up to speed with' 与 'build rapport' 是外企入职 90 天计划的标准地道搭配。"
        },
        hints: {
          starters: [
            "At this stage, I lean toward deepening my technical craft first, while staying open to...",
            "I believe strong leadership starts with solid expertise, so..."
          ],
          keywords: [
            { word: 'lean toward', zh: '倾向于……' },
            { word: 'domain expertise', zh: '领域专业功底' },
            { word: 'keep options open', zh: '保持开放选择' }
          ],
          tip: '对于应届/初级岗位，最稳妥的回答是“先把专业基本功打牢，再根据业务需要承担协调与带领职责”。'
        }
      },
      {
        replyEn: "That's a very grounded answer. How do you plan to keep learning once you transition from university to a full-time role abroad?",
        replyZh: "非常脚踏实地的回答。当你从大学过渡到海外全职工作后，你打算如何保持持续学习？",
        sampleBetter: {
          text: "Right now I lean toward building deep domain expertise first, because strong leadership naturally grows out of solid hands-on credibility.",
          reason: "'hands-on credibility'（实战信誉/专业说服力）用词非常老练！"
        },
        hints: {
          starters: [
            "I plan to combine learning on the job from senior colleagues with...",
            "Besides daily project reviews, I allocate weekly time to..."
          ],
          keywords: [
            { word: 'code/work reviews', zh: '工作评审交流' },
            { word: 'industry trends', zh: '行业前沿趋势' },
            { word: 'continuous learning', zh: '持续学习' }
          ],
          tip: '把“向资深同事请教（70%）+ 项目复盘（20%）+ 自主阅读行业资料（10%）”结合起来。'
        }
      },
      {
        replyEn: "Great mindset. Finally, how does this specific role fit into the bigger picture of your career plan?",
        replyZh: "很棒的心态。最后，我们这个具体岗位是如何契合你整体职业蓝图的？",
        sampleBetter: {
          text: "I learn best by pairing daily feedback from senior colleagues with weekend reading on emerging industry practices.",
          reason: "'pairing A with B' 句式简洁优雅，避免了流水账式的 'First I learn... Second I read...'。"
        },
        hints: {
          starters: [
            "This role sits right at the intersection of my skills in ___ and my goal to...",
            "It offers both the international scale and mentorship I need to..."
          ],
          keywords: [
            { word: 'at the intersection of', zh: '处于……的交汇点' },
            { word: 'steep learning curve', zh: '快速成长曲线' },
            { word: 'long-term alignment', zh: '长期契合' }
          ],
          tip: '总结“我的基础能胜任，岗位的平台能让我快速成长”，完美闭环。'
        }
      }
    ]
  },

  {
    id: 'interview-salary',
    category: 'interview',
    title: '薪资期望',
    titleEn: 'Salary Expectations',
    icon: '💰',
    difficulty: 'challenge',
    roleName: 'Claire Bennett',
    roleTitle: '全球薪酬与招聘顾问 (Talent Partner)',
    targetTurns: 5,
    goals: [
      '礼貌给出合理薪资区间，而非生硬报单一死数字',
      '了解总包构成（基本工资、搬迁补贴、签证支持、医保年假）',
      '在对方预算略低时得体协商，不卑不亢'
    ],
    opening: {
      en: "We're moving toward the final stages of our process. To make sure we're aligned, what are your salary expectations for this position?",
      zh: "我们的面试流程已经接近尾声了。为了确保双方预期一致，你对这个岗位的薪资期望是多少？"
    },
    openingHints: {
      starters: [
        "Based on my research of the local market and cost of living, I'm looking at a range of ___ to ___, though I'm flexible depending on...",
        "Before naming a specific figure, could you share the budgeted range for this level?"
      ],
      keywords: [
        { word: 'market rate', zh: '市场薪资水平' },
        { word: 'total compensation package', zh: '整体薪酬福利总包' },
        { word: 'cost of living', zh: '当地生活成本' }
      ],
      tip: '海外谈薪技巧：给出“基于当地市场调研的区间（Range）”并说明会综合考虑整体福利总包（total package）。'
    },
    keyPhrases: [
      {
        phrase: 'total compensation package',
        phonetic: '/ˈtəʊtl ˌkɒmpenˈseɪʃn ˈpækɪdʒ/',
        meaning: '薪酬福利总包（底薪+奖金+补贴+福利）',
        example: 'I evaluate offers based on the total compensation package.'
      },
      {
        phrase: 'relocation allowance',
        phonetic: '/ˌriːləʊˈkeɪʃn əˈlaʊəns/',
        meaning: '跨国搬迁安家补贴',
        example: 'Does the package include a one-time relocation allowance?'
      },
      {
        phrase: 'flexible and open to discussion',
        phonetic: '/ˈfleksəbl ænd ˈəʊpən tuː dɪˈskʌʃn/',
        meaning: '灵活可协商',
        example: 'My target range is €48k to €54k, and I am open to discussion.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Thanks for sharing that transparently. Our approved base salary band for entry-level hires is slightly closer to the lower end of your range, though we offer strong benefits. How do you feel about that?",
        replyZh: "感谢你的坦诚分享。我们对初级岗位的核定底薪区间稍微接近你期望区间的下限，不过我们的福利配套很好。你对此怎么看？",
        sampleBetter: {
          text: "Based on market rates for junior roles in the city, I'm looking at an annual base range of $60,000 to $68,000, though I'm flexible depending on the total compensation package.",
          reason: "有理有据（基于当地市场调研）+ 给出区间 + 留出总包协商余地，专业又得体。"
        },
        hints: {
          starters: [
            "I appreciate the transparency! Since I look at the whole package, could you walk me through...",
            "That's definitely workable. I'd love to learn more about benefits like relocation support or..."
          ],
          keywords: [
            { word: 'appreciate the transparency', zh: '感谢坦诚告知' },
            { word: 'performance review', zh: '绩效调薪评估' },
            { word: 'health insurance', zh: '医疗保险' }
          ],
          tip: '不要一口回绝或立刻委屈答应，先询问“搬迁补贴、奖金、首次调薪周期”等整体福利来综合判断。'
        },
        modelUpgrade: {
          question: 'What are your salary expectations?',
          answerEn: "Based on my research into local market rates and living costs for entry-level engineers, I'm targeting a base salary in the range of €50,000 to €56,000. That said, I value the overall growth platform here and I'm definitely flexible depending on the total compensation package, including relocation support.",
          answerZh: "根据我对当地初级工程师市场薪资与生活成本的调研，我期望的基本年薪区间在 5 万到 5.6 万欧元之间。当然，我非常看重这里的成长平台，结合包含搬迁支持在内的整体薪酬总包，这个数字是可以灵活沟通的。"
        }
      },
      {
        replyEn: "Of course! We cover visa sponsorship, full health insurance, 25 days of paid leave, and an annual performance bonus up to 10%. Since you'd be relocating from China, is there anything specific you're hoping for?",
        replyZh: "当然可以！我们承担工签申请费用、全额医保、25天带薪年假以及最高10%的年度绩效奖金。考虑到你要从中国跨国搬迁过来，有什么特别希望了解的支持政策吗？",
        sampleBetter: {
          text: "That base range is workable for me! To see the full picture, could you share details on benefits, bonus structure, and review cycles?",
          reason: "'workable'（可行的、可接受的）态度积极，'see the full picture'（了解全貌）过渡自然。"
        },
        hints: {
          starters: [
            "Those benefits sound generous! I was wondering if the company provides a one-time relocation allowance or...",
            "Having visa sponsorship covered is huge. Do you offer temporary housing assistance for the first month?"
          ],
          keywords: [
            { word: 'relocation allowance', zh: '安家搬迁补贴' },
            { word: 'temporary accommodation', zh: '初期临时住宿支持' },
            { word: 'flight reimbursement', zh: '机票报销' }
          ],
          tip: '海外入职常见且合理的询问点：一次性搬迁补贴（relocation bonus）、单程机票或首月过渡住宿协助。'
        }
      },
      {
        replyEn: "Good question—we actually provide a $2,500 one-time relocation stipend to help with flights and initial apartment deposits. Also, we conduct a salary review after your first 6 months. Does that align well with your needs?",
        replyZh: "问得好——我们确实提供 2500 美元的一次性安家补贴，帮新员工解决机票和租房押金。此外入职满 6 个月会有一次调薪评估。这符合你的预期吗？",
        sampleBetter: {
          text: "Those benefits are very competitive! I was wondering whether there is a one-time relocation allowance to help cover international flights and apartment deposits.",
          reason: "先肯定对方的福利竞争力，再用 'I was wondering whether...' 委婉询问搬迁补贴，礼貌满分。"
        },
        hints: {
          starters: [
            "Yes, the relocation stipend and 6-month review cycle really bridge the gap...",
            "That sounds very fair and well thought out. If an offer comes through at..."
          ],
          keywords: [
            { word: 'bridge the gap', zh: '弥补了差额' },
            { word: 'well-rounded package', zh: '全面周到的总包' },
            { word: 'on the same page', zh: '达成一致' }
          ],
          tip: '大方表达认可，为推进正式书面 Offer 铺平道路。'
        }
      },
      {
        replyEn: "Wonderful, I'm glad we're on the same page! Do you have any competing offer deadlines we should keep in mind while preparing paperwork?",
        replyZh: "太好了，很高兴我们达成一致！在我们准备流程审批期间，你手头有其他 Offer 的截止时间需要我们留意吗？",
        sampleBetter: {
          text: "Yes, the relocation stipend and 6-month review make it a very well-rounded package. I'm excited about moving forward together.",
          reason: "'well-rounded package'（全面均衡的方案）和 'moving forward' 干脆利落。"
        },
        hints: {
          starters: [
            "I'm currently in final-round talks with one other team, though your company is my top choice...",
            "I don't have a hard deadline this week, and your team is definitely my first priority."
          ],
          keywords: [
            { word: 'top choice', zh: '首选' },
            { word: 'timeline', zh: '时间安排' },
            { word: 'look forward to', zh: '期待……' }
          ],
          tip: '无论有没有其他面试，明确表态“贵司是我的首选（top choice）”都会让 HR 更有动力帮你推进 Offer。'
        }
      }
    ]
  },

  {
    id: 'interview-reverse-q',
    category: 'interview',
    title: '反问面试官',
    titleEn: 'Questions for the Interviewer',
    icon: '🙋',
    difficulty: 'easy',
    roleName: 'Hannah Brooks',
    roleTitle: '海外产品研发经理 (Product Engineering Manager)',
    targetTurns: 5,
    goals: [
      '提出有深度的高质量反问，展示对团队和业务的认真思考',
      '根据面试官的回答自然追问或积极回应，而不是像查户口',
      '礼貌询问后续面试流程与时间节点'
    ],
    opening: {
      en: "We've covered all of my questions for today, and we still have about ten minutes left. What questions do you have for me about the role or the team?",
      zh: "我今天的问题都问完了，我们还剩大约十分钟。关于这个岗位或团队，你有什么想问我的吗？"
    },
    openingHints: {
      starters: [
        "Thanks, Hannah! I'd love to know what a typical day or week looks like for someone in this role.",
        "I have a couple of questions. First, how do you define success for a new hire in their first six months?"
      ],
      keywords: [
        { word: 'day-to-day responsibilities', zh: '日常工作职责' },
        { word: 'define success', zh: '衡量成功的标准' },
        { word: 'team dynamics', zh: '团队协作氛围' }
      ],
      tip: '千万别说“No questions”！问“前6个月做到什么算优秀”是公认的金牌反问题。'
    },
    keyPhrases: [
      {
        phrase: 'measure success',
        phonetic: '/ˈmeʒə səkˈses/',
        meaning: '衡量成功/工作成效',
        example: 'How do you measure success during the onboarding period?'
      },
      {
        phrase: 'onboarding process',
        phonetic: '/ˈɒnbɔːdɪŋ ˈprəʊses/',
        meaning: '新员工入职培训引导流程',
        example: 'Could you tell me more about the onboarding process for new grads?'
      },
      {
        phrase: 'next steps in the process',
        phonetic: '/nekst steps ɪn ðə ˈprəʊses/',
        meaning: '接下来的面试/招聘流程步骤',
        example: 'What are the next steps in the hiring process?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Great question! In the first six months, a successful junior hire gets comfortable shipping small features independently, asks good questions early, and collaborates smoothly in weekly sprints. Does that match the style you enjoy?",
        replyZh: "问得很好！在前六个月里，表现出色的初级员工能够独立上线小功能、尽早提出好问题，并在每周迭代中顺畅协作。这符合你喜欢的工作方式吗？",
        sampleBetter: {
          text: "Thank you, Hannah! First, I'd love to ask how you measure success for someone stepping into this role during their first six months.",
          reason: "'stepping into this role' 搭配 'measure success'，会让面试官立刻想象你已经入职工作的画面！"
        },
        hints: {
          starters: [
            "Yes, that resonates with me! Speaking of onboarding, do new hires get paired with a buddy or mentor?",
            "Definitely! That leads to my second question—what is the team's current biggest priority?"
          ],
          keywords: [
            { word: 'resonate with me', zh: '让我很有共鸣' },
            { word: 'onboarding buddy', zh: '入职引导伙伴/导师' },
            { word: 'top priority', zh: '当前核心重点任务' }
          ],
          tip: '先用一句话回应面试官刚才的分享（展现你在认真听），再顺势引出第二个关于团队导师或当前重点项目的问题。'
        },
        modelUpgrade: {
          question: 'What questions do you have for me?',
          answerEn: "Thanks, Hannah! I have two questions. First, looking six months ahead, what separates a truly great new hire from an average one in this role? Second, what is the most exciting challenge your team is tackling this quarter?",
          answerZh: "谢谢你，Hannah！我有两个问题。第一，往后看六个月，在这个岗位上真正优秀的新人与普通新人的区别是什么？第二，咱们团队本季度正在攻克的最令人兴奋的挑战是什么？"
        }
      },
      {
        replyEn: "Yes, every newcomer gets paired with an onboarding buddy for the first two months, and we're currently focused on expanding our European user base. Is there anything about our company culture you're curious about?",
        replyZh: "有的，每位新人前两个月都会配一位入职伙伴，而且我们团队目前正专注于拓展欧洲用户市场。关于我们的团队文化，你还有什么好奇的吗？",
        sampleBetter: {
          text: "That really resonates with how I like to work! Follow-up question: does the team pair new graduates with an onboarding mentor during the first few weeks?",
          reason: "先共鸣再顺势追问（Follow-up question），完全像真实的双向职场交流。"
        },
        hints: {
          starters: [
            "Having a buddy system sounds super helpful! Personally, what do you enjoy most about working here?",
            "I'm curious—how does your team balance cross-time-zone collaboration and work-life balance?"
          ],
          keywords: [
            { word: 'buddy system', zh: '导师伙伴制度' },
            { word: 'enjoy most about', zh: '最喜欢这里的哪一点' },
            { word: 'cross-functional', zh: '跨职能协作的' }
          ],
          tip: '问面试官个人“你在这里工作最喜欢的一点是什么”往往能拉近情感距离，让面试在愉快氛围中收尾。'
        }
      },
      {
        replyEn: "Honestly, it's the low-ego culture—people debate ideas openly without politics, and everyone respects personal time after work. Any final logistical questions before we wrap up?",
        replyZh: "老实说，是我很喜欢这里不摆架子的氛围——大家坦诚讨论想法、没有办公室政治，下班后也尊重个人生活。在结束前，关于流程还有最后想问的吗？",
        sampleBetter: {
          text: "A structured buddy program sounds wonderful. On a personal note, what do you enjoy most about leading this team?",
          reason: "'On a personal note'（从个人角度聊聊）能非常柔和地切换到轻松走心的话题。"
        },
        hints: {
          starters: [
            "A low-ego culture sounds amazing. Lastly, could you share what the next steps and timeline look like?",
            "Thank you for sharing that! Before we wrap up, what are the next steps in the hiring process?"
          ],
          keywords: [
            { word: 'wrap up', zh: '结束、收尾' },
            { word: 'hiring timeline', zh: '招聘时间线' },
            { word: 'hear back', zh: '收到回复消息' }
          ],
          tip: '结束前礼貌确认“接下来的流程和预计出结果的时间”。'
        }
      },
      {
        replyEn: "We'll finish first-round interviews by Friday, and HR will reach out early next week regarding the final panel chat. It was a pleasure speaking with you today!",
        replyZh: "我们会在周五前完成第一轮面试，HR 下周初会联系通知终面安排。今天和你聊得非常愉快！",
        sampleBetter: {
          text: "That low-ego culture sounds awesome. Before we wrap up, could you share the next steps and rough timeline for the hiring process?",
          reason: "'Before we wrap up' 是视频会议收尾最高频的地道短语。"
        },
        hints: {
          starters: [
            "Thank you so much for your time today, Hannah! I really enjoyed our conversation and look forward to...",
            "Thanks again for the insights! Have a great rest of your day."
          ],
          keywords: [
            { word: 'thank you for your time', zh: '感谢您抽出时间' },
            { word: 'look forward to hearing from you', zh: '期待收到您的消息' },
            { word: 'have a great rest of your day', zh: '祝您今天接下来的时间愉快' }
          ],
          tip: '注意 `look forward to` 后面要接动名词 `hearing`！礼貌道别。'
        }
      }
    ]
  },

  {
    id: 'interview-visa',
    category: 'interview',
    title: '签证/入职相关问答',
    titleEn: 'Visa Sponsorship & Relocation',
    icon: '🛂',
    difficulty: 'normal',
    roleName: 'Laura Lindqvist',
    roleTitle: '海外入职与全球流动专员 (Global Mobility Specialist)',
    targetTurns: 5,
    goals: [
      '清晰说明毕业时间、目前签证状态以及需要工签支持（visa sponsorship）',
      '沟通预计可入职时间（notice period / start date）及过渡期远程可能性',
      '询问需要提前准备的学历公证或入职材料'
    ],
    opening: {
      en: "Congrats on passing the technical rounds! I'm calling from Global Mobility to check logistics. Could you clarify your expected graduation date and current work authorization status?",
      zh: "恭喜通过技术面！我是全球流动团队的专员，和你核对一下入职与签证安排。你能确认一下预计毕业时间和目前的工作签证状态吗？"
    },
    openingHints: {
      starters: [
        "Thank you! I'm currently in my junior year and will graduate in June next year, and I will require work visa sponsorship...",
        "Thanks! Regarding work authorization, I hold a Chinese passport and will need company sponsorship to work locally."
      ],
      keywords: [
        { word: 'work authorization', zh: '合法工作许可/身份' },
        { word: 'visa sponsorship', zh: '工作签证担保支持' },
        { word: 'expected graduation date', zh: '预计毕业日期' }
      ],
      tip: '海外求职谈签证千万不要含糊：直接清晰说明国籍护照状态、毕业月份以及需要 Visa Sponsorship。'
    },
    keyPhrases: [
      {
        phrase: 'require visa sponsorship',
        phonetic: '/rɪˈkwaɪə ˈviːzə ˈspɒnsəʃɪp/',
        meaning: '需要雇主提供工作签证担保',
        example: 'I will require visa sponsorship to relocate and work full-time.'
      },
      {
        phrase: 'earliest available start date',
        phonetic: '/ˈɜːliɪst əˈveɪləbl stɑːt deɪt/',
        meaning: '最早可入职日期',
        example: 'My earliest available start date for an internship is early July.'
      },
      {
        phrase: 'onboard remotely',
        phonetic: '/ˈɒnbɔːd rɪˈməʊtli/',
        meaning: '先行远程入职',
        example: 'If visa processing takes longer, I am happy to onboard remotely first.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Got it, we do sponsor work visas for this role! Processing usually takes 6 to 8 weeks once documents are submitted. Do you already hold a valid passport?",
        replyZh: "明白了，我们这个岗位确实提供工签担保！材料提交后审批通常需要 6 到 8 周。你目前已经持有有效护照了吗？",
        sampleBetter: {
          text: "Thank you! I'm scheduled to graduate in June next year, or available for a summer internship starting July. As a Chinese citizen, I will require employer visa sponsorship.",
          reason: "把可入职节点与工签需求一次性交代清楚，省去反复来回确认。"
        },
        hints: {
          starters: [
            "Yes, my passport is valid for another ___ years, and I can prepare transcripts...",
            "Yes, I have a valid passport ready! What documents should I prepare on my end?"
          ],
          keywords: [
            { word: 'valid passport', zh: '有效护照' },
            { word: 'official transcript', zh: '官方成绩单/证明' },
            { word: 'on my end', zh: '在我这边（需要配合做的事）' }
          ],
          tip: '说明护照有效期充足，并主动问自己这边（on my end）可以提前准备什么公证或学历材料。'
        },
        modelUpgrade: {
          question: 'Clarify your work authorization and availability.',
          answerEn: "Thank you, Laura! I hold a valid passport with eight years remaining. As an international candidate from China, I will require work visa sponsorship. My earliest available start date is July 1st, and if visa processing takes extra time, I'm completely flexible to onboard remotely first.",
          answerZh: "谢谢你，Laura！我持有还有八年有效期的护照。作为来自中国的国际候选人，我需要公司提供工签担保。我最早可于 7 月 1 日入职；如果签证审批耗时较长，我也完全可以先远程入职衔接。"
        }
      },
      {
        replyEn: "Awesome, having a valid passport speeds things up! You'll just need an English enrollment certificate or degree verification. If the visa gets delayed by two weeks, would starting remotely from China work for you?",
        replyZh: "太棒了，已有有效护照能省不少时间！你只需要准备英文在读证明或学历认证即可。万一签证推迟两周下签，先在国内远程入职对你来说可行吗？",
        sampleBetter: {
          text: "Yes, my passport is valid until 2033! Are there any documents like English transcripts or background checks that I should prepare early on my end?",
          reason: "'on my end' 是极其高频地道的商务沟通口语。"
        },
        hints: {
          starters: [
            "Starting remotely during the transition works great for me! I can also adjust my hours to overlap with...",
            "Absolutely, I have a reliable home office setup and can overlap with your local time zone."
          ],
          keywords: [
            { word: 'overlap with your time zone', zh: '与你们的时区保持重叠工作时间' },
            { word: 'seamless transition', zh: '无缝衔接过渡' },
            { word: 'enrollment certificate', zh: '英文在读证明' }
          ],
          tip: '表示支持远程过渡，同时主动提到“愿意协调时差保证核心会议时间重叠”，非常加分！'
        }
      },
      {
        replyEn: "That flexibility is super helpful. Once your visa is approved, how much time would you need to book flights and settle into an apartment here?",
        replyZh: "这么灵活太有帮助了。一旦签证获批，你大概需要留出多少天来订机票、落地安顿租房？",
        sampleBetter: {
          text: "Onboard remotely first works great for me! I can easily adjust my schedule so we have plenty of overlapping hours for daily syncs.",
          reason: "'overlapping hours for daily syncs'（日常同步会议的重叠时间）用词非常地道贴切。"
        },
        hints: {
          starters: [
            "Once the visa stamp arrives, about two weeks would be enough for me to book flights and...",
            "Ideally 10 to 14 days so I can fly over, sort out temporary housing, and set up..."
          ],
          keywords: [
            { word: 'sort out', zh: '妥善安排好、办妥' },
            { word: 'hit the office refreshed', zh: '精神饱满地到岗上班' },
            { word: 'jet lag', zh: '时差反应' }
          ],
          tip: '通常预留 10~14 天办机票、临时住宿和倒时差非常合理。'
        }
      },
      {
        replyEn: "Two weeks is completely reasonable. Our legal partner will email you the document checklist tomorrow—do you have any questions about the relocation timeline?",
        replyZh: "两周完全合理。我们的合作律所明天会把材料清单发到你邮箱——关于搬迁入职时间线你还有疑问吗？",
        sampleBetter: {
          text: "About ten to fourteen days after receiving the visa would be ideal, giving me time to fly over, adjust to jet lag, and sort out housing.",
          reason: "时间明确、理由周全，'sort out housing' 自然地道。"
        },
        hints: {
          starters: [
            "Everything is crystal clear so far! I'll keep an eye on my inbox and upload the documents promptly.",
            "Just one quick question—who should I reach out to if I have questions while filling out the legal forms?"
          ],
          keywords: [
            { word: 'crystal clear', zh: '非常清楚明白' },
            { word: 'keep an eye on my inbox', zh: '留意查收邮箱' },
            { word: 'point of contact', zh: '对接联系人' }
          ],
          tip: '确认清楚或询问材料对接人（point of contact），礼貌收尾。'
        }
      }
    ]
  },

  // ==================== 二、出国生活（10个） ====================
  {
    id: 'life-customs',
    category: 'life',
    title: '机场海关',
    titleEn: 'Airport Customs & Immigration',
    icon: '🛬',
    difficulty: 'easy',
    roleName: 'Officer Miller',
    roleTitle: '机场入境边检官员 (Border Control Officer)',
    targetTurns: 5,
    goals: [
      '简明清晰回答入境目的、停留时长与住宿地址',
      '面对海关官员严肃简短的追问保持镇定不慌张',
      '准确回答行李物品与食品现金申报问题'
    ],
    opening: {
      en: "Next in line, please. Good morning—passport and landing card, please. What is the purpose of your visit today?",
      zh: "请下一位上前。早上好——请出示护照和入境卡。请问你此次入境的目的是什么？"
    },
    openingHints: {
      starters: [
        "Good morning, Officer. Here is my passport. I'm here to start my new job at...",
        "Morning! Here you go. I'm visiting for a summer exchange / internship program at..."
      ],
      keywords: [
        { word: 'Here you go', zh: '给您（递证件时常用）' },
        { word: 'work visa / offer letter', zh: '工作签证 / 录用通知书' },
        { word: 'relocate for work', zh: '来此工作定居' }
      ],
      tip: '过海关黄金原则：回答简明诚实、问什么答什么，递材料时说“Here you go”。'
    },
    keyPhrases: [
      {
        phrase: 'purpose of your visit',
        phonetic: '/ˈpɜːpəs əv jɔː ˈvɪzɪt/',
        meaning: '入境访问目的',
        example: 'The purpose of my visit is to start a full-time role in London.'
      },
      {
        phrase: 'nothing to declare',
        phonetic: '/ˈnʌθɪŋ tuː dɪˈkleər/',
        meaning: '无须申报的物品',
        example: 'I only have personal clothes and electronics—nothing to declare.'
      },
      {
        phrase: 'temporary accommodation',
        phonetic: '/ˈtemprəri əˌkɒməˈdeɪʃn/',
        meaning: '临时住所',
        example: 'I booked temporary accommodation near downtown for two weeks.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Okay, do you have your offer letter or sponsor confirmation printed out? And how long do you intend to stay?",
        replyZh: "好的，你有打印出来的录用信或担保确认函吗？你打算停留多长时间？",
        sampleBetter: {
          text: "Good morning, Officer. Here is my passport. I'm relocating here to start a full-time software role at TechNova.",
          reason: "信息干净利落：礼貌问候 + 递护照 + 一句话点明合法签证事由与雇主。"
        },
        hints: {
          starters: [
            "Yes, I have the printed offer letter right here. My work visa is valid for...",
            "Here is my confirmation letter. I'll be staying for ___ months under this program."
          ],
          keywords: [
            { word: 'printed copy', zh: '打印件' },
            { word: 'valid for two years', zh: '有效期两年' },
            { word: 'return ticket', zh: '返程机票（短期访问适用）' }
          ],
          tip: '把准备好的纸质证明递上，并说明与签证一致的停留期限。'
        },
        modelUpgrade: {
          question: 'What is the purpose of your visit and where will you be staying?',
          answerEn: "Good morning, Officer. Here's my passport and visa letter. I'm arriving to join CloudPeak as a junior engineer on a two-year work permit. For the first two weeks, I'll be staying at a serviced apartment at 42 Baker Street while I finalize a long-term lease.",
          answerZh: "早上好，警官。这是我的护照和签证函。我持两年期工作许可来入职 CloudPeak 担任初级工程师。前两周我住在贝克街 42 号的服务式公寓，期间确定长租房源。"
        }
      },
      {
        replyEn: "Everything matches on the system. Where will you be staying tonight? Do you have an address?",
        replyZh: "系统信息核对一致。你今晚住在哪里？有具体地址吗？",
        sampleBetter: {
          text: "Yes, here is the printed offer letter and sponsor certificate. My work permit is valid for two years.",
          reason: "用 'work permit is valid for...' 准确清晰。"
        },
        hints: {
          starters: [
            "For the first two weeks, I'm staying at a hotel/Airbnb located at...",
            "Yes, I booked temporary accommodation near my office. Here is the booking confirmation..."
          ],
          keywords: [
            { word: 'booking confirmation', zh: '预订确认单' },
            { word: 'serviced apartment', zh: '服务式公寓' },
            { word: 'look for a long-term flat', zh: '寻找长租公寓' }
          ],
          tip: '海关必查首晚落脚地址，说明酒店/短租名称或展示预订确认单即可。'
        }
      },
      {
        replyEn: "Alright. Are you carrying any meat, fresh fruit, dairy products, or more than $10,000 in cash today?",
        replyZh: "好的。你今天随身携带了肉类、新鲜水果、奶制品，或者超过一万美元等值现金吗？",
        sampleBetter: {
          text: "I've booked an Airbnb near my office for the first ten days—here's the address on my confirmation sheet.",
          reason: "直接配合书面地址单说明短租安排，高效可信。"
        },
        hints: {
          starters: [
            "No, Officer. I'm not carrying any fresh food or restricted items, and I only have...",
            "None of those. I only packed clothes, daily toiletries, and my laptop—nothing to declare."
          ],
          keywords: [
            { word: 'restricted items', zh: '违禁/受限物品' },
            { word: 'personal belongings', zh: '个人随身物品' },
            { word: 'sealed snacks', zh: '密封包装零食（如有需如实说明）' }
          ],
          tip: '如无违禁食品与超额现金，明确回答 No 并说明只有个人衣物电子产品；若有密封零食茶叶要如实主动申报。'
        }
      },
      {
        replyEn: "Please place your right index finger on the scanner and look at the camera... All set! Welcome, and good luck with your new job.",
        replyZh: "请把右手食指放在扫描仪上并看摄像头……好了！欢迎入境，祝你新工作顺利。",
        sampleBetter: {
          text: "No, none at all. I only have personal clothes, toiletries, and about $800 in cash—nothing to declare.",
          reason: "干脆明了地排除所有限制项，加上 'nothing to declare' 非常专业。"
        },
        hints: {
          starters: [
            "Sure... Thank you very much, Officer! Have a great day.",
            "Got it. Thanks a lot—have a good shift!"
          ],
          keywords: [
            { word: 'index finger', zh: '食指' },
            { word: 'have a good day', zh: '祝您今天愉快' }
          ],
          tip: '配合录指纹拍照后微笑道谢离开即可！'
        }
      }
    ]
  },

  {
    id: 'life-renting',
    category: 'life',
    title: '租房看房',
    titleEn: 'Apartment Viewing & Lease',
    icon: '🏠',
    difficulty: 'normal',
    roleName: 'Arthur Pendelton',
    roleTitle: '本地公寓房东/房产中介 (Letting Agent)',
    targetTurns: 5,
    goals: [
      '看房时确认租金包含哪些水电网杂费（utilities）',
      '问清押金退还规则、最短租期与提前解约条款',
      '检查采光、供暖、隔音与周边通勤便利度'
    ],
    opening: {
      en: "Hi! Welcome in—watch your step by the hallway. As you can see, this is a furnished one-bedroom flat. Feel free to look around! What do you think so far?",
      zh: "嗨！快请进——注意走廊脚下台阶。如你所见，这是一套带家具的一居室公寓。随便看看！目前感觉怎么样？"
    },
    openingHints: {
      starters: [
        "Thanks for showing me around! The natural light is great. Could I ask whether utilities are included in the monthly rent?",
        "It looks very bright and clean! I have a few questions about the bills and lease terms..."
      ],
      keywords: [
        { word: 'natural light', zh: '自然采光' },
        { word: 'utilities / bills', zh: '水电燃气网等杂费' },
        { word: 'furnished', zh: '带家具的' }
      ],
      tip: '海外租房第一步：夸一句房间亮点拉近距离，紧接着问清楚月租包不包水电网暖（utilities）。'
    },
    keyPhrases: [
      {
        phrase: 'utilities included',
        phonetic: '/juːˈtɪlətiz ɪnˈkluːdɪd/',
        meaning: '包水电网暖等杂费',
        example: 'Are water and heating utilities included in the $1,400 rent?'
      },
      {
        phrase: 'security deposit',
        phonetic: '/sɪˈkjʊərəti dɪˈpɒzɪt/',
        meaning: '租房押金',
        example: 'Is the security deposit held in a government-protected scheme?'
      },
      {
        phrase: 'break clause',
        phonetic: '/breɪk klɔːz/',
        meaning: '提前解约条款',
        example: 'Does the 12-month lease come with a 6-month break clause?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Glad you like the layout! Water and high-speed internet are included in the £1,250 monthly rent, while electricity and heating usually run around £70 a month depending on usage. Are you looking for a 12-month lease?",
        replyZh: "很高兴你喜欢这个格局！1250英镑月租里包含水费和高速宽带，电费和暖气按用量算大概每月70英镑左右。你打算签 12 个月租约吗？",
        sampleBetter: {
          text: "Thanks for showing me around! The living room gets great natural light. Could you clarify which utilities are included in the monthly rent?",
          reason: "'showing me around' 和 'gets great natural light' 非常地道自然。"
        },
        hints: {
          starters: [
            "A 12-month lease works for me, though I'd like to check if there's a 6-month break clause...",
            "Yes, I'm planning to stay at least a year. How much is the security deposit, and when can I move in?"
          ],
          keywords: [
            { word: 'move-in date', zh: '入住日期' },
            { word: 'security deposit', zh: '押金' },
            { word: 'break clause', zh: '中途解约条款' }
          ],
          tip: '签一年长租时询问有没有 6 个月 break clause（提前通知可无责解约条款）是非常实用的海外避坑技巧！'
        },
        modelUpgrade: {
          question: 'Ask key questions during an apartment viewing.',
          answerEn: "The flat gets wonderful natural light! Before applying, I'd like to double-check a few details: which utilities are covered in the rent, how much the refundable security deposit is, and whether the 12-month contract includes a 6-month break clause in case my office location changes.",
          answerZh: "这套公寓采光真棒！在提交租房申请前，我想确认几个细节：房租包含哪些水电网费、可退还押金是多少，以及 12 个月合同是否包含 6 个月灵活解约条款，以防办公地点变动。"
        }
      },
      {
        replyEn: "Yes, we can include a 6-month break clause with two months' written notice. The security deposit is five weeks' rent, protected in a tenancy deposit scheme. Did you want to test the shower pressure or appliances?",
        replyZh: "可以的，我们可以加上提前两个月书面通知即可生效的满半年解约条款。押金是五周房租，存放在官方押金监管机构。你想试试花洒水压或家电吗？",
        sampleBetter: {
          text: "A 12-month lease works well! Could we include a 6-month break clause just in case, and how much is the security deposit?",
          reason: "'just in case' 语气缓和礼貌，不会让房东觉得你住不久。"
        },
        hints: {
          starters: [
            "Yes, let me check the water pressure quickly! Also, how is the soundproofing and neighborhood safety at night?",
            "Good idea! By the way, how does maintenance work if an appliance breaks down?"
          ],
          keywords: [
            { word: 'water pressure', zh: '水压' },
            { word: 'soundproofing', zh: '隔音效果' },
            { word: 'handle maintenance', zh: '处理维修保养' }
          ],
          tip: '除了检查水压暖气，记得问“夜里隔音治安如何”以及“家电坏了找谁报修、多久响应”。'
        }
      },
      {
        replyEn: "The windows are double-glazed so street noise is minimal, and if any appliance acts up, you log a ticket on our portal and a handyman comes within 48 hours. When would you be looking to move in?",
        replyZh: "窗户都是双层隔音玻璃，街面噪音很小；万一家电出故障，你在租客系统提单后维修工 48 小时内上门。你打算什么时候入住？",
        sampleBetter: {
          text: "Great water pressure! Quick question—are the windows double-glazed for soundproofing, and how are repairs handled if an appliance breaks down?",
          reason: "'double-glazed'（双层玻璃）和 'breaks down'（出故障）是看房地道高频词。"
        },
        hints: {
          starters: [
            "I'm hoping to move in on the 1st of next month. Since I just relocated from abroad, what documents do you need for background screening?",
            "Ideally in two weeks! I don't have local credit history yet, but I have my employment contract..."
          ],
          keywords: [
            { word: 'employment contract', zh: '正式工作合同/收入证明' },
            { word: 'credit history', zh: '本地信用记录' },
            { word: 'reference letter', zh: '推荐信/证明信' }
          ],
          tip: '刚出国往往没有本地信用记录（credit score），主动出示正式雇佣合同（employment offer）能大大提高获批率！'
        }
      },
      {
        replyEn: "Your signed employment contract with salary details and passport copy will be plenty for referencing! If you'd like to proceed, I can email you the application link this afternoon.",
        replyZh: "只要有带薪资明细的正式工作合同和护照复印件就完全够做背调了！如果你想租这套，我今天下午就能把申请链接发到你邮箱。",
        sampleBetter: {
          text: "I'm aiming to move in on the 1st of next month. Since I just arrived from abroad without local credit history, will my signed employment contract work for referencing?",
          reason: "提前点明无本地信用分但有正式雇主合同作背调（referencing），非常懂当地规矩。"
        },
        hints: {
          starters: [
            "That would be fantastic! Please send over the link, and I'll submit the paperwork tonight.",
            "Awesome—could we also do a quick inventory checklist together on move-in day?"
          ],
          keywords: [
            { word: 'send over', zh: '发过来' },
            { word: 'inventory checklist', zh: '入住房屋物品与屋况核对清单' }
          ],
          tip: '入住当天做 Inventory Checklist（拍照核对原有磕碰痕迹以免退租扣押金）是满分收尾细节！'
        }
      }
    ]
  },

  {
    id: 'life-bank',
    category: 'life',
    title: '银行开户',
    titleEn: 'Opening a Bank Account',
    icon: '🏦',
    difficulty: 'easy',
    roleName: 'Chloe Martin',
    roleTitle: '本地银行客户经理 (Bank Advisor)',
    targetTurns: 5,
    goals: [
      '说明开立日常支票/工资卡账户（checking/current account）的需求',
      '问清账户管理月费、跨境汇款手续费与手机银行功能',
      '确认实体借记卡（debit card）邮寄时间与地址证明材料'
    ],
    opening: {
      en: "Good afternoon! Welcome to Metro National Bank. How can I help you today?",
      zh: "下午好！欢迎来到大都会国民银行。请问今天有什么可以帮您？"
    },
    openingHints: {
      starters: [
        "Good afternoon! I recently moved here for work and I'd like to open a standard checking account.",
        "Hi! I'd like to set up a personal bank account so my employer can deposit my salary."
      ],
      keywords: [
        { word: 'checking / current account', zh: '日常活期结算账户（美式/英式）' },
        { word: 'direct deposit', zh: '工资代发入账' },
        { word: 'debit card', zh: '借记卡/储蓄卡' }
      ],
      tip: '美加日常工资卡常叫 checking account，英联邦常叫 current account，两者都通用易懂。'
    },
    keyPhrases: [
      {
        phrase: 'monthly maintenance fee',
        phonetic: '/ˈmʌnθli ˈmeɪntənəns fiː/',
        meaning: '账户月度管理费',
        example: 'Is there any monthly maintenance fee on this checking account?'
      },
      {
        phrase: 'proof of address',
        phonetic: '/pruːf əv əˈdres/',
        meaning: '居住地址证明（租约/水电账单/雇主信）',
        example: 'Can I use my tenancy agreement as proof of address?'
      },
      {
        phrase: 'wire transfer',
        phonetic: '/ˈwaɪə ˈtrænsfɜːr/',
        meaning: '电汇；跨境银行转账',
        example: 'How much do you charge for an incoming international wire transfer?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Welcome to the city! We'd be happy to set up a checking account for you. We have a Basic Everyday Account and a Premier Account. What features matter most to you?",
        replyZh: "欢迎来到这座城市！我们很乐意为您开立活期账户。我们有基础日常账户和尊享账户两种，您最看重哪些功能？",
        sampleBetter: {
          text: "Good afternoon! I just relocated here for a new job, and I'd like to open a checking account for my salary direct deposit and daily expenses.",
          reason: "清晰交代开户用途（发工资 direct deposit + 日常开销），方便柜员精准推荐卡种。"
        },
        hints: {
          starters: [
            "Mainly zero monthly maintenance fees, mobile banking, and reasonable international transfer rates...",
            "I'm looking for a fee-free account with Apple Pay support and..."
          ],
          keywords: [
            { word: 'waive the fee', zh: '免除手续费/月费' },
            { word: 'mobile banking app', zh: '手机银行 App' },
            { word: 'contactless payment', zh: '非接触式刷卡/手机闪付' }
          ],
          tip: '海外不少银行账户有月管理费（monthly fee），一定要先问怎么免月费！'
        },
        modelUpgrade: {
          question: 'Explain what kind of bank account you need and check fees.',
          answerEn: "Hi! I recently relocated here for work and would like to open a personal checking account for salary direct deposits. Ideally, I'm looking for an account with no monthly maintenance fees, full mobile banking support, and low fees on occasional international wire transfers.",
          answerZh: "您好！我刚搬来这里工作，想开一个用于代发工资的个人活期账户。理想情况下，我希望账户没有月度管理费、支持完整的手机银行功能，并且偶尔跨境电汇的手续费较低。"
        }
      },
      {
        replyEn: "Our Everyday Account waives the $10 monthly fee automatically as long as you receive a monthly salary deposit! To get started, did you bring your passport, visa, and a proof of address?",
        replyZh: "我们的日常账户只要每月有工资代发入账，就会自动免除 10 美元月费！现在开始办理的话，您带了护照、签证和居住地址证明吗？",
        sampleBetter: {
          text: "I mainly want an account with no monthly maintenance fees, a smooth mobile app, and low fees if my family sends an international wire transfer.",
          reason: "诉求清晰具体，涵盖月费、App与跨境汇款三大刚需。"
        },
        hints: {
          starters: [
            "Here are my passport and work visa. For proof of address, I don't have a utility bill yet, so will my signed lease or employer letter work?",
            "Yes! I brought my passport and my apartment tenancy agreement—is that acceptable as proof of address?"
          ],
          keywords: [
            { word: 'tenancy agreement / lease', zh: '租房合同' },
            { word: 'utility bill', zh: '水电费账单' },
            { word: 'employer verification letter', zh: '雇主开具的在职与住址证明信' }
          ],
          tip: '初到国外还没有水电账单时，租房合同（lease）或公司人事开的证明信通常是替代方案。'
        }
      },
      {
        replyEn: "Your signed lease agreement works perfectly! Let me scan these in. Would you also like a contactless debit card and online banking activated right now?",
        replyZh: "您签好字的租房合同完全可以！我帮您扫描录入。您需要现在一并开通非接触式借记卡和手机网银吗？",
        sampleBetter: {
          text: "Here are my passport and work permit. Since I just moved in and don't have a utility bill yet, does my signed lease count as proof of address?",
          reason: "'count as proof of address'（算作地址证明）口语极其自然。"
        },
        hints: {
          starters: [
            "Yes, please! How long will it take for the physical debit card to arrive in the mail?",
            "Definitely. Can I add a virtual card to my phone wallet today before the physical card arrives?"
          ],
          keywords: [
            { word: 'physical card', zh: '实体银行卡' },
            { word: 'virtual card', zh: '虚拟卡（绑手机钱包立刻能刷）' },
            { word: 'business days', zh: '工作日' }
          ],
          tip: '国外实体银行卡通常不现场制卡而是寄信箱（5~7个工作日），顺便问能否先绑手机虚拟卡消费非常实用！'
        }
      },
      {
        replyEn: "The physical card arrives by mail in 5 business days, and your separate PIN letter arrives a day later—but we can add the digital card to your phone wallet right now! Anything else I can print for your HR payroll?",
        replyZh: "实体卡会在 5 个工作日内寄到邮箱，密码信会晚一天单独寄达——不过我们现在就能把电子卡绑进您手机钱包！需要我打印一份账户信息表给您公司人事录工资系统吗？",
        sampleBetter: {
          text: "Yes, please! How many business days until the physical card arrives, and can I use a digital card on Apple Pay in the meantime?",
          reason: "'in the meantime'（在此期间）衔接紧凑地道。"
        },
        hints: {
          starters: [
            "Oh, printing my account number and routing/IBAN details for HR would be super helpful, thank you!",
            "Yes, having a printed direct-deposit form with my IBAN/routing code would be great!"
          ],
          keywords: [
            { word: 'routing number / sort code / IBAN', zh: '银行清算行号 / 国际银行账号' },
            { word: 'payroll', zh: '公司薪资发放系统' }
          ],
          tip: '让柜员打印带官方抬头与 Routing Number / IBAN 的账户单交给公司 HR，开户大功告成！'
        }
      }
    ]
  },

  {
    id: 'life-grocery',
    category: 'life',
    title: '超市购物',
    titleEn: 'Grocery Shopping & Checkout',
    icon: '🛒',
    difficulty: 'easy',
    roleName: 'Sam Rivera',
    roleTitle: '本地连锁超市店员 (Store Associate)',
    targetTurns: 4,
    goals: [
      '礼貌询问某类商品在几号货架通道（aisle）',
      '听懂买一送一/会员价促销与保质期说明',
      '应对自助结账机报错、要购物袋或退换小问题'
    ],
    opening: {
      en: "Hi there! You look like you're searching for something—can I help you find anything today?",
      zh: "嗨！看你好像在找东西——今天需要我帮你找什么商品吗？"
    },
    openingHints: {
      starters: [
        "Hi! Yes, thank you—could you tell me which aisle the soy sauce and rice are in?",
        "Excuse me, where can I find laundry detergent and dish soap?"
      ],
      keywords: [
        { word: 'which aisle', zh: '哪一条货架通道（注意 s 不发音 /aɪl/）' },
        { word: 'soy sauce', zh: '酱油' },
        { word: 'laundry detergent', zh: '洗衣液' }
      ],
      tip: '超市找东西万能句：`Which aisle is ___ in?`（注意 aisle 读 /aɪl/）。'
    },
    keyPhrases: [
      {
        phrase: 'on aisle five',
        phonetic: '/ɒn aɪl faɪv/',
        meaning: '在 5 号货架通道',
        example: 'Asian condiments are halfway down on aisle five.'
      },
      {
        phrase: 'buy one, get one free',
        phonetic: '/baɪ wʌn ɡet wʌn friː/',
        meaning: '买一送一（常缩写为 BOGO）',
        example: 'These strawberries are buy one, get one free for members.'
      },
      {
        phrase: 'keep the receipt',
        phonetic: '/kiːp ðə rɪˈsiːt/',
        meaning: '保留购物小票（注意 p 不发音）',
        example: 'Keep the receipt in case you need a refund or exchange.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Asian sauces and rice are right down Aisle 6 on the left side! By the way, those organic eggs in your basket have a 'buy one, get one half off' deal only if you scan a free store loyalty card.",
        replyZh: "亚洲酱料和大米就在 6 号通道左边！顺便提醒一下，你篮子里的有机鸡蛋只有扫免费超市会员卡才能享受“第二盒半价”哦。",
        sampleBetter: {
          text: "Hi! Yes, thanks—could you point me to which aisle the soy sauce and jasmine rice are in?",
          reason: "'point me to which aisle...' 口语听起来非常自然亲切。"
        },
        hints: {
          starters: [
            "Oh, good to know! Is it quick to sign up for a loyalty card at the counter or on the app?",
            "Thanks for the heads-up! Can I register for the membership card with my phone number?"
          ],
          keywords: [
            { word: 'thanks for the heads-up', zh: '谢谢提醒！' },
            { word: 'loyalty / membership card', zh: '超市积分会员卡' },
            { word: 'sign up', zh: '注册办理' }
          ],
          tip: '别人好心提醒优惠时，回一句 `Thanks for the heads-up!` 瞬间地道感拉满。'
        },
        modelUpgrade: {
          question: 'Ask where items are and resolve a self-checkout scan error.',
          answerEn: "Excuse me, could you tell me which aisle the laundry detergent is on? Also, at the self-checkout machine, this discounted bread scanned at full price instead of the yellow sticker price—could you help override it for me?",
          answerZh: "打扰一下，请问洗衣液在几号货架？另外在自助结账机这边，这袋打折面包扫出来还是原价而不是黄标折扣价——能麻烦您帮我改一下价格吗？"
        }
      },
      {
        replyEn: "Super easy—just download our app or punch in your phone number at checkout. Let me know when you head to the self-checkout kiosks if you need anything!",
        replyZh: "超简单——下载我们的 App 或者结账时输入手机号就行。等会儿去自助结账机那边要是有需要随时叫我！",
        sampleBetter: {
          text: "Thanks for the heads-up! Can I sign up for the loyalty card right at checkout using my phone number?",
          reason: "地道致谢 + 清晰确认办理方式。"
        },
        hints: {
          starters: [
            "Actually, excuse me—the self-checkout screen says 'unexpected item in bagging area' and froze...",
            "Hi again! This discounted yogurt scanned at full price instead of the yellow clearance tag..."
          ],
          keywords: [
            { word: 'bagging area', zh: '装袋称重区' },
            { word: 'scanned at full price', zh: '扫成了原价' },
            { word: 'reusable bag', zh: '环保购物袋' }
          ],
          tip: '国外超市自助结账机最常见两个状况：装袋区称重报错，或者临期黄标折扣没自动扣减，试着请店员处理一下！'
        }
      },
      {
        replyEn: "Let me tap my staff badge and fix that price override for you—there we go, 40% off applied! Do you need any paper or reusable bags today, and would you like your receipt printed?",
        replyZh: "我刷一下员工卡帮你手动改下折扣价——好啦，六折改好了！今天需要买纸袋或环保袋吗？小票要打印出来吗？",
        sampleBetter: {
          text: "Sorry to bother you again! This pack of berries has a 40%-off sticker, capability-wise it scanned at full price on the screen.",
          reason: "直接礼貌指出折扣贴纸与扫码价不符，店员一听就懂。"
        },
        hints: {
          starters: [
            "I brought my own tote bag, thanks! Yes, I'll take the printed receipt just in case.",
            "One paper bag please, and a printed receipt would be great. Thanks so much for your help!"
          ],
          keywords: [
            { word: 'brought my own bag', zh: '自带了购物袋' },
            { word: 'printed receipt', zh: '打印纸质小票' }
          ],
          tip: '决定要不要袋子和小票，礼貌道谢完成购物。'
        }
      }
    ]
  },

  {
    id: 'life-restaurant',
    category: 'life',
    title: '餐厅点餐',
    titleEn: 'Ordering at a Restaurant',
    icon: '🍽️',
    difficulty: 'easy',
    roleName: 'Leo Rossi',
    roleTitle: '本地西餐厅服务员 (Server)',
    targetTurns: 5,
    goals: [
      '自然点单（使用 I’d like / Could I get 替代生硬的 I want）',
      '说明饮食偏好、忌口或过敏原（配菜替换、酱汁分装）',
      '礼貌询问买单、AA分单（split the bill）与刷卡小费'
    ],
    opening: {
      en: "Hey, welcome in! Here are your menus. Can I start you off with still or sparkling water, or something else to drink?",
      zh: "嗨，欢迎光临！这是菜单。先给您上普通矿泉水、气泡水，还是喝点别的饮料？"
    },
    openingHints: {
      starters: [
        "Just tap water for now, please! Also, what do you recommend among your house specials?",
        "Could I get an iced lemon tea, please? And give me two minutes to check the mains."
      ],
      keywords: [
        { word: 'tap water', zh: '免费常温自来水/冰水（欧美餐厅标配免费）' },
        { word: 'house special', zh: '本店特色招牌菜' },
        { word: 'recommend', zh: '推荐' }
      ],
      tip: '欧美餐厅如果点 still water 往往会开收费瓶装水，想要免费水直接说 `Tap water is fine, thanks!`。'
    },
    keyPhrases: [
      {
        phrase: 'Could I get ...',
        phonetic: '/kʊd aɪ ɡet/',
        meaning: '我可以点一份……吗（比 I want 礼貌自然得多）',
        example: 'Could I get the grilled salmon with roasted veggies on the side?'
      },
      {
        phrase: 'dressing on the side',
        phonetic: '/ˈdresɪŋ ɒn ðə saɪd/',
        meaning: '酱汁单放（不直接拌进去）',
        example: 'I’ll have the Caesar salad with the dressing on the side.'
      },
      {
        phrase: 'split the bill',
        phonetic: '/splɪt ðə bɪl/',
        meaning: 'AA制分开买单结账',
        example: 'Could we get the check and split the bill two ways?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Tap water with lemon coming right up! For mains, our herb-roasted chicken and pan-seared salmon pasta are local favorites. Are you ready to order, or do you have any food allergies I should note?",
        replyZh: "柠檬冰水马上来！主菜的话，香草烤鸡和香煎三文鱼意面最受本地客人欢迎。您准备好点菜了吗？或者有什么食物过敏需要我备注吗？",
        sampleBetter: {
          text: "Tap water is fine for now, thank you! By the way, which main dish would you recommend here?",
          reason: "礼貌点免费水 + 顺嘴请店员推荐招牌主菜，破冰超自然。"
        },
        hints: {
          starters: [
            "The pan-seared salmon sounds delicious! Could I get that, and swap the fries for a side salad?",
            "I'd like the herb-roasted chicken, please—and please go easy on the black pepper, no peanuts."
          ],
          keywords: [
            { word: 'swap A for B', zh: '把配菜 A 换成 B' },
            { word: 'allergic to', zh: '对……过敏' },
            { word: 'on the side', zh: '（酱料/配菜）单独小碟盛放' }
          ],
          tip: '试着用 `Could I get...` 点一道主菜，并提一个小客制化要求（换配菜或少酱/忌口）。'
        },
        modelUpgrade: {
          question: 'Order a main dish with a side modification and later ask for the bill.',
          answerEn: "Could I get the pan-seared salmon, please? Instead of fries, would it be possible to swap them for steamed broccoli with the sauce on the side? ... Everything was delicious, thank you! Could we grab the check whenever you have a moment?",
          answerZh: "我可以点一份香煎三文鱼吗？配菜不选薯条的话，能帮我换成清蒸西兰花、并且把酱汁单放吗？……每道菜都很美味，谢谢！您方便的时候能帮我们结一下账吗？"
        }
      },
      {
        replyEn: "No problem at all—swapping for a side salad with dressing on the side is free of charge. How is everything tasting so far? Need any extra napkins or refills?",
        replyZh: "完全没问题——免费帮您换成酱汁单放的配菜沙拉。（上菜后）目前尝起来味道怎么样？需要添水或餐巾纸吗？",
        sampleBetter: {
          text: "I'd love to try the pan-seared salmon! Could I swap the fries for a side salad with the dressing on the side?",
          reason: "'I'd love to try...' + 'swap A for B' 是地道西餐点单模板。"
        },
        hints: {
          starters: [
            "The salmon is cooked perfectly, thank you! Could I get a quick water refill when you have a chance?",
            "Everything tastes great! Actually, could we get a small to-go box for the remaining pasta?"
          ],
          keywords: [
            { word: 'to-go box / takeaway container', zh: '打包盒' },
            { word: 'water refill', zh: '续杯加水' },
            { word: 'cooked to perfection', zh: '火候刚刚好' }
          ],
          tip: '欧美服务员餐中一定会来巡台问 `How is everything?`，微笑夸一句味道好并顺便提加水/打包盒即可。'
        }
      },
      {
        replyEn: "Glad you're enjoying it! I'll grab you a to-go box right away. Save any room for tiramisu today, or just the check?",
        replyZh: "您喜欢就好！我马上给您拿个打包盒。今天还留肚子尝尝提拉米苏吗，还是直接买单？",
        sampleBetter: {
          text: "It tastes fantastic, thank you! Since the portion is generous, could I grab a to-go box when you have a moment?",
          reason: "'the portion is generous'（分量很足）既夸了餐厅又自然引出打包。"
        },
        hints: {
          starters: [
            "I'm pretty stuffed, so just the check please! Also, can I pay by contactless card?",
            "No dessert today, thanks—could we get the bill and split it evenly between two cards?"
          ],
          keywords: [
            { word: 'stuffed / full', zh: '吃得很饱了' },
            { word: 'grab the check / bill', zh: '买单结账' },
            { word: 'service charge included', zh: '是否已含服务费' }
          ],
          tip: '礼貌拒绝甜点并要求结账，也可以顺便确认账单是否已包含服务费（service charge）。'
        }
      },
      {
        replyEn: "Sure thing, contactless card works right here on the machine—and just so you know, there's no automatic service charge added. Thanks so much for dining with us tonight!",
        replyZh: "没问题，直接在这台刷卡机上贴卡就行——顺便告知一下账单没有自动加收服务费。非常感谢今晚光临！",
        sampleBetter: {
          text: "I'm quite full, so just the check please! By the way, is service charge already included, and can I tap my card?",
          reason: "'tap my card'（闪付拍卡）简洁地道，结账确认服务费避免重复给小费。"
        },
        hints: {
          starters: [
            "Awesome, I've selected the tip on the screen and tapped my card. Have a wonderful evening!",
            "Got it, thanks for the great service tonight! Keep the change / Have a good night."
          ],
          keywords: [
            { word: 'great service', zh: '周到的服务' },
            { word: 'have a good night', zh: '祝你今晚愉快' }
          ],
          tip: '拍卡并肯定对方的服务，愉快道别。'
        }
      }
    ]
  },

  {
    id: 'life-doctor',
    category: 'life',
    title: '看医生',
    titleEn: 'Seeing a Doctor at a Clinic',
    icon: '🩺',
    difficulty: 'challenge',
    roleName: 'Dr. Priya Patel',
    roleTitle: '社区诊所全科医生 (General Practitioner / GP)',
    targetTurns: 5,
    goals: [
      '准确描述身体不适症状（发烧、嗓子痛、肠胃不适或扭伤）与持续天数',
      '说明药物过敏史与目前已自行服用的非处方药',
      '问清处方药吃法、恢复注意事项与病假条（sick note）'
    ],
    opening: {
      en: "Hello, come on in and have a seat. I'm Dr. Patel. What brings you into the clinic today?",
      zh: "你好，请进请坐。我是帕特尔医生。今天是哪里不舒服来看诊？"
    },
    openingHints: {
      starters: [
        "Hi Dr. Patel. I've had a bad sore throat and a low fever for the past three days...",
        "Hello Doctor. My stomach has been hurting since yesterday evening, along with..."
      ],
      keywords: [
        { word: 'sore throat', zh: '嗓子痛、咽喉痛' },
        { word: 'low-grade fever', zh: '低烧' },
        { word: 'stuffy / runny nose', zh: '鼻塞 / 流鼻涕' },
        { word: 'dizzy / fatigued', zh: '头晕 / 浑身乏力' }
      ],
      tip: '看病开场公式：`I’ve had [症状A] and [症状B] for [持续时间]`。注意用现在完成时表示持续到现在！'
    },
    keyPhrases: [
      {
        phrase: 'come down with',
        phonetic: '/kʌm daʊn wɪð/',
        meaning: '染上、开始得（感冒/发烧等小病）',
        example: 'I think I came down with a bad flu two days ago.'
      },
      {
        phrase: 'over-the-counter (OTC)',
        phonetic: '/ˌəʊvə ðə ˈkaʊntər/',
        meaning: '非处方药（药店可直接购买）',
        example: 'I took some over-the-counter painkillers last night.'
      },
      {
        phrase: 'prescription',
        phonetic: '/prɪˈskrɪpʃn/',
        meaning: '医生开具的处方（单）',
        example: 'You can pick up this prescription at the pharmacy downstairs.'
      }
    ],
    demoFlow: [
      {
        replyEn: "I'm sorry you're feeling unwell. Let me check your temperature and throat—38.1°C, and your tonsils look quite inflamed. Have you been coughing, and have you taken any over-the-counter medication yet?",
        replyZh: "很抱歉你这么难受。我量下体温看看嗓子——38.1度，扁桃体有点红肿发炎。你有咳嗽吗？之前自己吃过什么非处方药吗？",
        sampleBetter: {
          text: "Hi Dr. Patel. I've had a painful sore throat, a low-grade fever, and body aches for the past three days, and swallowing has become difficult.",
          reason: "症状部位、程度、持续时间与具体感受一次性描述到位，方便医生迅速判断。"
        },
        hints: {
          starters: [
            "I have a dry cough mostly at night. I took some paracetamol/ibuprofen yesterday, which only helped temporarily.",
            "No severe cough, just congestion. I haven't taken any medicine yet except throat lozenges."
          ],
          keywords: [
            { word: 'dry cough', zh: '干咳' },
            { word: 'paracetamol / ibuprofen', zh: '对乙酰氨基酚（扑热息痛）/ 布洛芬' },
            { word: 'throat lozenges', zh: '润喉含片' }
          ],
          tip: '海外最常用的两种退烧止痛药名一定要认识：`paracetamol`（美加常称 `acetaminophen` / Tylenol）和 `ibuprofen`。'
        },
        modelUpgrade: {
          question: 'Describe flu/throat symptoms and check medication instructions.',
          answerEn: "Hi Dr. Patel. Over the last three days, I've had a worsening sore throat, a fever around 38°C, and general fatigue. I took over-the-counter ibuprofen last night, which brought the fever down briefly, and I don't have any known drug allergies. Could I also request a doctor's note for two days off work?",
          answerZh: "帕特尔医生您好。过去三天我嗓子越来越疼，发烧 38 度左右且浑身乏力。昨晚吃了非处方布洛芬只暂时退了烧，我没有已知药物过敏史。另外方便帮我开一张两天的病假条给公司吗？"
        }
      },
      {
        replyEn: "Let's do a quick throat swab just to rule out strep... Okay, before I write a prescription, do you have any allergies to penicillin or other medications?",
        replyZh: "我们做个快速咽拭子排除一下链球菌感染……好的，在我开处方之前，你对青霉素或其他药物过敏吗？",
        sampleBetter: {
          text: "I've had a dry cough at night. I took over-the-counter ibuprofen yesterday, which brought the fever down briefly, but it came back this morning.",
          reason: "'brought the fever down'（把烧退下来）比 'made fever lower' 地道太多了！"
        },
        hints: {
          starters: [
            "No, I don't have any known drug allergies.",
            "Actually yes, I'm allergic to ___, so please avoid that."
          ],
          keywords: [
            { word: 'no known drug allergies', zh: '无已知药物过敏史' },
            { word: 'penicillin', zh: '青霉素' },
            { word: 'side effects', zh: '副作用（如嗜睡 drowsiness）' }
          ],
          tip: '如果没有药物过敏，标准回答是 `I have no known drug allergies`；顺便可以问药物会不会犯困或需不需要饭后吃。'
        }
      },
      {
        replyEn: "Good to know. I'm sending an electronic prescription to the pharmacy next door—take one tablet twice a day after meals, and finish the full 5-day course. Does your insurance cover prescriptions, or do you need a receipt for reimbursement?",
        replyZh: "记下了。我把电子处方发到隔壁药房了——每天两次、每次一片，饭后服用，务必吃完整个 5 天疗程。你的医保直接抵扣处方费，还是需要收据报销？",
        sampleBetter: {
          text: "I have no known drug allergies. By the way, should I take the medicine after meals, and will it cause drowsiness?",
          reason: "确认服药禁忌（饭前饭后、是否嗜睡）非常实用细致。"
        },
        hints: {
          starters: [
            "I have company health insurance card here, and I'll keep the itemized receipt too. Also, could I get a sick note for work?",
            "I'll need an itemized invoice for insurance reimbursement. Would you recommend taking a couple of days off?"
          ],
          keywords: [
            { word: 'itemized receipt', zh: '带明细的收费单据（商保报销必备）' },
            { word: 'sick note / doctor’s note', zh: '医生开具的病假证明' },
            { word: 'stay hydrated', zh: '多喝水补充水分' }
          ],
          tip: '海外职场/学校请病假若超过规定天数，顺便请医生开一张 `sick note` 并保留 `itemized receipt` 报销非常关键。'
        }
      },
      {
        replyEn: "Of course, I'll print a two-day medical certificate for your employer right now. Rest up, stay hydrated, and come back if the fever lasts past Friday!",
        replyZh: "没问题，我现在就帮你打印一张两天的病假证明给雇主。好好休息、多喝水，如果周五后还发烧记得回来复诊！",
        sampleBetter: {
          text: "Here is my insurance card, and an itemized receipt would be great. Could you also write me a two-day sick note for my manager?",
          reason: "'write me a two-day sick note' 自然简洁。"
        },
        hints: {
          starters: [
            "Thank you so much, Dr. Patel! I'll pick up the medicine downstairs right away.",
            "I really appreciate your help, Doctor. Have a good day!"
          ],
          keywords: [
            { word: 'pick up the prescription', zh: '去药房取处方药' },
            { word: 'rest up', zh: '好好休养' }
          ],
          tip: '礼貌向医生致谢即可。'
        }
      }
    ]
  },

  {
    id: 'life-smalltalk',
    category: 'life',
    title: '和同事 Small Talk',
    titleEn: 'Workplace Coffee Break Small Talk',
    icon: '☕',
    difficulty: 'easy',
    roleName: 'Liam O’Connor',
    roleTitle: '海外办公室邻座同事 (Team Colleague)',
    targetTurns: 5,
    goals: [
      '在茶水间自然接住外国同事关于周末、天气、美食的闲聊',
      '学会“回答 + 抛回一个小问题”让聊天有来有往不冷场',
      '在结束闲聊回工位时得体自然地收尾（graceful exit）'
    ],
    opening: {
      en: "Morning! Grabbing a coffee before stand-up too? How was your weekend—did you get a chance to explore the city a bit?",
      zh: "早啊！也在晨会前接杯咖啡？周末过得怎么样——有机会在城里到处逛逛了吗？"
    },
    openingHints: {
      starters: [
        "Morning, Liam! Yeah, definitely need my caffeine fix. My weekend was relaxing—I checked out ___. How about yours?",
        "Hey! Pretty good, thanks! I walked around the riverside market on Saturday. Did you do anything fun?"
      ],
      keywords: [
        { word: 'check out', zh: '去逛逛、去体验一下' },
        { word: 'low-key / relaxing', zh: '轻松悠闲的' },
        { word: 'How about yours?', zh: '你的（周末）怎么样？（反抛话题神器）' }
      ],
      tip: 'Small talk 核心秘诀：别只回一句“Fine, thank you”就把天聊死！讲一件小事（逛公园/做中餐/看电影）+ 反问对方 `How about yours?`。'
    },
    keyPhrases: [
      {
        phrase: 'keep it low-key',
        phonetic: '/kiːp ɪt ˈləʊ kiː/',
        meaning: '过得比较宅/轻松简单（没搞大活动）',
        example: 'I kept it pretty low-key this weekend—just cooked and caught up on sleep.'
      },
      {
        phrase: 'hidden gem',
        phonetic: '/ˈhɪdn dʒem/',
        meaning: '宝藏小店；小众好去处',
        example: 'That noodle shop around the corner is a real hidden gem.'
      },
      {
        phrase: 'better get back to ...',
        phonetic: '/ˈbetə ɡet bæk tuː/',
        meaning: '我得回去忙……了（礼貌结束闲聊）',
        example: 'Anyway, I’d better get back to my desk before the 10 o’clock call!'
      }
    ],
    demoFlow: [
      {
        replyEn: "Oh nice, the riverside market has amazing pastries! My weekend was pretty low-key—took my dog hiking on Sunday before the rain hit. Are you settling into your new neighborhood okay?",
        replyZh: "噢真不错，河畔市集的烘焙点心超赞！我周末过得挺悠闲——周日赶在下雨前带狗去徒步了。你搬进新街区安顿得还习惯吗？",
        sampleBetter: {
          text: "Morning, Liam! My weekend was great—I checked out the riverside farmers' market and cooked dinner at home. How was yours?",
          reason: "分享具体生活小细节再把话题抛回给对方，轻松又亲切。"
        },
        hints: {
          starters: [
            "Hiking with a dog sounds awesome! Yeah, I'm settling in nicely, though I'm still hunting for a good Asian grocery store...",
            "Pretty well so far! People are super friendly, and my commute is only 20 minutes. What breed is your dog?"
          ],
          keywords: [
            { word: 'settle in', zh: '安顿下来、适应新环境' },
            { word: 'commute', zh: '上下班通勤路程' },
            { word: 'recommendations', zh: '推荐建议' }
          ],
          tip: '顺着对方的宠物徒步夸一句，或者请当地老同事推荐附近好吃的餐厅/超市，外国同事都超乐意分享！'
        },
        modelUpgrade: {
          question: 'Chat naturally with a colleague about the weekend and wrap up before a meeting.',
          answerEn: "Morning, Liam! I kept it pretty low-key—explored the riverside market on Saturday and cooked some Chinese dumplings at home. How was your weekend? ... Oh, hiking sounds refreshing! Thanks for the lunch spot tip—I'd better jump on our 10 a.m. stand-up call now, catch you later!",
          answerZh: "早啊 Liam！我周末挺悠闲的——周六逛了河畔市集，在家包了点中国饺子。你周末过得咋样？……哇徒步听着就很神清气爽！谢谢你的午餐宝藏店推荐——我得赶去开十点晨会啦，回见！"
        }
      },
      {
        replyEn: "He's a golden retriever with endless energy! And if you're looking for lunch spots near the office, a bunch of us are grabbing Thai food at noon today—you should totally join us!",
        replyZh: "是一只精力旺盛的金毛！对了，如果你在找公司附近好吃的午餐店，我们几个人今天中午要去吃泰国菜——你一起来呀！",
        sampleBetter: {
          text: "Hiking before the rain sounds awesome! I'm settling in really well, though I'm still exploring good lunch spots around our office.",
          reason: "顺势提到正在探索公司周边午餐，自然打开了午饭社交邀约的大门。"
        },
        hints: {
          starters: [
            "Count me in! I love Thai food—what time do you guys usually head out?",
            "Oh, I'd love to join! Thanks for inviting me. Should we meet in the lobby at twelve?"
          ],
          keywords: [
            { word: 'Count me in!', zh: '算我一个！（爽快答应邀约）' },
            { word: 'head out', zh: '出发、出门' },
            { word: 'rain check', zh: '改天再约（如果今天刚好有会冲突时用：take a rain check）' }
          ],
          tip: '答应同事午餐邀约最地道的口语就是 `Count me in!`；如果有会去不了可以说 `Can I take a rain check?`。'
        }
      },
      {
        replyEn: "Awesome, we'll ping you on Slack around 12:15! Oh look at the clock—our stand-up meeting starts in three minutes.",
        replyZh: "太棒了，12点15左右我们在 Slack 上喊你！噢看眼时间——咱们的站会还有三分钟就开始了。",
        sampleBetter: {
          text: "Count me in! I love Thai food—thanks for inviting me. Just let me know when you guys head out.",
          reason: "'Count me in!' 热情爽朗，瞬间拉近团队关系。"
        },
        hints: {
          starters: [
            "Sounds like a plan! I'd better grab my notebook and head back to my desk—catch you at lunch!",
            "Perfect! Let's head over to the meeting room—talk to you more at noon!"
          ],
          keywords: [
            { word: 'Sounds like a plan!', zh: '就这么愉快地定啦！' },
            { word: 'catch you later', zh: '待会儿见、回见' }
          ],
          tip: '用 `Sounds like a plan!` + `Catch you at lunch!` 优雅结束茶水间闲聊。'
        }
      }
    ]
  },

  {
    id: 'life-landlord',
    category: 'life',
    title: '和房东/邻居沟通',
    titleEn: 'Talking to Landlord & Neighbors',
    icon: '🔧',
    difficulty: 'normal',
    roleName: 'Mrs. Higgins',
    roleTitle: '房东太太 / 隔壁邻居 (Landlady)',
    targetTurns: 5,
    goals: [
      '礼貌清晰地向房东报修家里暖气/漏水/热水器故障',
      '协商维修工上门的具体时间段与进屋授权',
      '温和得体地与邻居沟通深夜噪音或代收快递包裹'
    ],
    opening: {
      en: "Hello! You sent me a text saying something in the flat needed attention, so I popped over to check. What seems to be the issue?",
      zh: "你好呀！你给我发短信说公寓里有点状况需要处理，我顺道过来看看。出什么问题了？"
    },
    openingHints: {
      starters: [
        "Hi Mrs. Higgins, thanks for coming by so quickly! The bathroom water heater stopped working this morning...",
        "Hello! Sorry to bother you—there's a slow leak under the kitchen sink, and..."
      ],
      keywords: [
        { word: 'water heater / boiler', zh: '热水器 / 供暖锅炉' },
        { word: 'leak under the sink', zh: '水槽下方漏水' },
        { word: 'lukewarm / ice-cold', zh: '温吞不热的 / 冰凉的' }
      ],
      tip: '报修三要素：先致谢对方及时响应 → 说清哪个房间什么设备坏了 → 你已经做了什么应急措施（比如垫了水盆或试过重启）。'
    },
    keyPhrases: [
      {
        phrase: 'act up',
        phonetic: '/ækt ʌp/',
        meaning: '（机器/设备）出毛病、运转不正常',
        example: 'The heating boiler started acting up last night.'
      },
      {
        phrase: 'let the plumber in',
        phonetic: '/let ðə ˈplʌmər ɪn/',
        meaning: '给水管工开门进屋（注意 plumber 中 b 不发音）',
        example: 'I work from home Thursday morning, so I can let the plumber in.'
      },
      {
        phrase: 'keep the volume down',
        phonetic: '/kiːp ðə ˈvɒljuːm daʊn/',
        meaning: '把音量调低一些',
        example: 'Could you politely remind upstairs to keep the volume down after 11 p.m.?'
      }
    ],
    demoFlow: [
      {
        replyEn: "Oh dear, no hot water in this weather is no fun at all! Did the pressure gauge on the boiler show an error code, or did you already try resetting it?",
        replyZh: "哎呀，这种天气没热水可太遭罪了！锅炉上的压力表有显示错误代码吗，或者你试过重启了吗？",
        sampleBetter: {
          text: "Thanks for stopping by, Mrs. Higgins! The boiler started acting up last night, and there's no hot water in the shower at all today.",
          reason: "'stopping by' 和 'started acting up' 口语非常地道贴切。"
        },
        hints: {
          starters: [
            "Yes, it flashed error code F2, and restarting it didn't fix it—I didn't want to mess with the valves myself.",
            "I tried resetting it once following the manual, but the flame went out right away."
          ],
          keywords: [
            { word: 'flash an error code', zh: '闪烁故障代码' },
            { word: 'follow the manual', zh: '按照说明书操作' },
            { word: 'mess with', zh: '乱动、擅自拆改（设备）' }
          ],
          tip: '向房东表明你按说明书检查过但没有擅自乱拆（以免算成租客损坏），态度非常稳妥。'
        },
        modelUpgrade: {
          question: 'Report a broken boiler and coordinate repair access politely.',
          answerEn: "Hi Mrs. Higgins, thanks for replying so quickly! The boiler started flashing an F2 error last night and we haven't had hot water since this morning. I tried a basic reset per the manual without touching the pipes. Tomorrow morning I'll be working from home, so a technician can stop by anytime between 9 and 12!",
          answerZh: "希金斯太太您好，感谢这么快回复！昨晚锅炉开始闪 F2 故障码，今早起就一直没热水了。我按说明书试了基础重启，没敢动管线。明天上午我在家办公，维修师傅 9 点到 12 点之间随时都可以上门！"
        }
      },
      {
        replyEn: "Smart move not touching the valves! I'll call my gas engineer right now to come tomorrow. Will you be home tomorrow morning, or may I use the spare key to let him in if you're at the office?",
        replyZh: "没自己乱拧阀门是对的！我现在就给燃气工程师打电话约明天上门。你明天上午在家吗，还是你去上班的话允许我用备用钥匙带他进门？",
        sampleBetter: {
          text: "It flashed an F2 error code. I tried a basic reset once, but didn't want to mess with the pipes myself.",
          reason: "表述清楚克制，让房东非常放心。"
        },
        hints: {
          starters: [
            "I can actually work from home tomorrow morning until noon, so I'll be here to let him in!",
            "I have an in-person meeting at 10, so you have my permission to let him in—just shoot me a text beforehand."
          ],
          keywords: [
            { word: 'work from home', zh: '居家办公' },
            { word: 'shoot me a text', zh: '给我发条短信知会一声' },
            { word: 'spare key', zh: '备用钥匙' }
          ],
          tip: '国外法律非常注重租客隐私，房东用备用钥匙进屋必须征得租客明确许可，无论你选在家等还是授权进屋，要求提前发短信通知都很合理。'
        }
      },
      {
        replyEn: "Perfect, I'll ask him to come around 10 a.m. and text you 30 minutes ahead. By the way, everything else okay with the neighbors upstairs?",
        replyZh: "太好了，我让他约上午10点左右来，提前半小时给你发短信。顺便问一句，和楼上邻居相处还好吗？",
        sampleBetter: {
          text: "I'll work from home tomorrow morning so I can let him in myself—just shoot me a text 30 minutes before he arrives!",
          reason: "清晰敲定时间与提前通知方式。"
        },
        hints: {
          starters: [
            "Everyone is nice—actually, there was a parcel delivered to #3B for me yesterday, and on weeknights their TV bass is a bit loud after midnight...",
            "Mostly quiet and friendly! Though occasionally on weeknights there's loud music past midnight—what's the polite way to mention it?"
          ],
          keywords: [
            { word: 'past midnight', zh: '过了午夜十二点' },
            { word: 'on weeknights', zh: '在工作日晚上' },
            { word: 'bring it up politely', zh: '礼貌委婉地提出来' }
          ],
          tip: '练习委婉反馈邻里噪音：先肯定平时人很友好，再温和提到工作日午夜后音响低音偏响，不带攻击性。'
        }
      },
      {
        replyEn: "Oh, thanks for letting me know gently—they're new students and probably don't realize how sound travels through the floorboards. I'll send a friendly building-wide reminder about quiet hours after 11 p.m.!",
        replyZh: "噢，谢谢你这么温和地告诉我——他们是刚搬来的学生，可能没意识到木地板多传音。我发一条面向整栋楼的友好提醒，说明晚11点后保持安静！",
        sampleBetter: {
          text: "They're very friendly overall! Just occasionally on weeknights, heavy bass carries downstairs past midnight—I wasn't sure of the best way to bring it up.",
          reason: "对事不对人（heavy bass carries downstairs），委婉又体面。"
        },
        hints: {
          starters: [
            "A general friendly reminder sounds ideal so nobody feels singled out! Thanks so much, Mrs. Higgins.",
            "That's super thoughtful of you—see you tomorrow morning at ten!"
          ],
          keywords: [
            { word: 'singled out', zh: '觉得被单独针对' },
            { word: 'quiet hours', zh: '夜间安静时段' }
          ],
          tip: '赞同群体友好提醒（避免邻里尴尬），礼貌告别。'
        }
      }
    ]
  },

  {
    id: 'life-appointment',
    category: 'life',
    title: '打电话预约',
    titleEn: 'Making & Rescheduling Appointments',
    icon: '📞',
    difficulty: 'normal',
    roleName: ' Rachel Kim',
    roleTitle: '牙科诊所/服务中心前台 (Receptionist)',
    targetTurns: 5,
    goals: [
      '在没有眼神肢体辅助的电话沟通中清晰说明预约项目',
      '在对方提出的时间段冲突时，自然协商其他可用空档（availability）',
      '准确拼读自己的姓名拼音、电话号码并确认取消/改期规则'
    ],
    opening: {
      en: "Good morning, Oakwood Dental & Wellness Center, Rachel speaking. How may I help you today?",
      zh: "早上好，这里是橡木牙科与健康中心，我是前台 Rachel。请问有什么可以帮您？"
    },
    openingHints: {
      starters: [
        "Hi Rachel! I'd like to book an appointment for a routine dental cleaning sometime next week, please.",
        "Good morning! I'm calling to schedule a check-up as a new patient—do you have any openings this Friday?"
      ],
      keywords: [
        { word: 'book / schedule an appointment', zh: '预约时间' },
        { word: 'routine check-up / cleaning', zh: '常规检查 / 洗牙' },
        { word: 'openings / availability', zh: '空余可约的时间段' }
      ],
      tip: '打电话预约开场万能句：`I’m calling to book an appointment for [项目] — do you have any openings on [期望时间]?`'
    },
    keyPhrases: [
      {
        phrase: 'have any openings',
        phonetic: '/hæv ˈeni ˈəʊpənɪŋz/',
        meaning: '有空余可预约的名额/时间段吗',
        example: 'Do you have any openings late Thursday afternoon?'
      },
      {
        phrase: 'penciled you in',
        phonetic: '/ˈpensld juː ɪn/',
        meaning: '已帮您登记/暂定好时间',
        example: 'I’ve penciled you in for Friday at 4:30 p.m.'
      },
      {
        phrase: 'cancellation policy',
        phonetic: '/ˌkænsəˈleɪʃn ˈpɒləsi/',
        meaning: '取消或改期预约规定（海外常要求提前24小时）',
        example: 'Our cancellation policy requires 24 hours’ notice to avoid a fee.'
      }
    ],
    demoFlow: [
      {
        replyEn: "We'd love to welcome you as a new patient! Let me check next week's calendar... I have Tuesday at 10:30 a.m. or Thursday at 2:00 p.m. open. Would either of those work for you?",
        replyZh: "很欢迎新患者预约！我查一下下周排班表……周二上午 10:30 或周四下午 2:00 有空位。这两个时间您方便吗？",
        sampleBetter: {
          text: "Good morning, Rachel! I'm a new patient and I'd like to schedule a routine dental check-up and cleaning for next week.",
          reason: "报明新客户身份 + 具体项目 + 期望时间段，前台一步就能直接查日历。"
        },
        hints: {
          starters: [
            "Ah, I'm in the office during daytime hours—do you happen to have anything after 4:30 p.m. or on Saturday morning?",
            "Unfortunately I have meetings at both times. What's your earliest late-afternoon slot?"
          ],
          keywords: [
            { word: 'late-afternoon slot', zh: '傍晚下班前的时间段' },
            { word: 'work around my schedule', zh: '配合我的上下班时间' },
            { word: 'earliest available', zh: '最早可约的' }
          ],
          tip: '练习实战中最常见的情况：对方报的工作日白天你有班/有课，礼貌询问有没有傍晚 4:30 以后或周六上午的号！'
        },
        modelUpgrade: {
          question: 'Negotiate an after-work appointment slot over the phone.',
          answerEn: "Hi Rachel! I'm calling as a new patient to book a routine dental cleaning. Unfortunately, I work until 4:30 p.m. on weekdays—do you happen to have any late-afternoon openings after 5:00 p.m., or perhaps a Saturday morning slot?",
          answerZh: "Rachel 您好！我是新患者，打电话想预约一次常规洗牙。不巧我工作日下午四点半才下班——请问你们有五点以后的傍晚时段，或者周六上午的空档吗？"
        }
      },
      {
        replyEn: "Let me look—someone actually just rescheduled! I have Friday at 5:15 p.m. or Saturday at 9:30 a.m. Which one do you prefer?",
        replyZh: "我看看——刚好有人刚改期！周五傍晚 5:15 或者周六上午 9:30 都有空位。您更倾向哪一个？",
        sampleBetter: {
          text: "I have work meetings during the day—do you happen to have any openings after 4:30 p.m. or on Saturday morning?",
          reason: "'do you happen to have...' 语气非常客气柔和。"
        },
        hints: {
          starters: [
            "Friday at 5:15 p.m. works great for me! Let's lock that in, please.",
            "Saturday at 9:30 a.m. is perfect! What details do you need from me?"
          ],
          keywords: [
            { word: 'lock that in', zh: '把这个时间定下来' },
            { word: 'spell my last name', zh: '拼写我的姓氏' }
          ],
          tip: '敲定其中一个时间（比如 `Friday at 5:15 p.m. works great!`）。'
        }
      },
      {
        replyEn: "Great, locking in Friday at 5:15 p.m.! Could I get your full name—please spell out your last name for me—along with a mobile number?",
        replyZh: "好的，帮您锁定周五下午 5:15！能告诉我您的全名（麻烦拼读一下您的姓氏字母）以及手机号码吗？",
        sampleBetter: {
          text: "Friday at 5:15 p.m. works perfectly for me—let's lock that in, please!",
          reason: "干脆确认具体日期时刻，避免电话里听错星期几。"
        },
        hints: {
          starters: [
            "Sure! My name is Lin Zhang—last name spelled Z as in Zebra, H-A-N-G. My number is...",
            "Of course. First name ___, last name ___—that's spelled ___. And my cell number is 555-0198."
          ],
          keywords: [
            { word: 'Z as in Zebra', zh: '像 Zebra 一样的字母 Z（电话防听混神器）' },
            { word: 'confirmation text', zh: '确认短信' }
          ],
          tip: '中文姓氏在英语电话里极易听混（如 B/P、M/N、Z/C），用 `Z as in Zebra` 这种字母解释法超专业（随便编个示例号码练习即可，切勿填真实隐私）！'
        }
      },
      {
        replyEn: "Got it! You'll get an SMS confirmation shortly. Please arrive 10 minutes early to fill out new-patient forms, and note we ask for 24 hours' notice if you ever need to reschedule. Anything else today?",
        replyZh: "记好啦！您马上会收到确认短信。请提前10分钟到店填写新患者登记表；另外如果临时需要改期，请至少提前24小时通知。今天还有别的问题吗？",
        sampleBetter: {
          text: "My name is Alex Chen—last name spelled C-H-E-N, C as in Charlie. My mobile number is 555-0142.",
          reason: "拼读清晰规范，电话沟通零误解。"
        },
        hints: {
          starters: [
            "Just received the text! Should I bring my insurance card and photo ID with me? Thanks so much!",
            "All clear—I'll arrive at 5:05 p.m. with my ID and insurance details. Thanks, Rachel!"
          ],
          keywords: [
            { word: 'photo ID', zh: '带照片的身份证件（护照/驾照）' },
            { word: '24 hours’ notice', zh: '提前24小时告知' }
          ],
          tip: '复述确认提前到场时间并顺带问是否带证件与保险卡，严谨周到！'
        }
      }
    ]
  },

  {
    id: 'life-directions',
    category: 'life',
    title: '求助问路',
    titleEn: 'Asking for Directions & Transit Help',
    icon: '🗺️',
    difficulty: 'easy',
    roleName: 'Maya Brooks',
    roleTitle: '热心本地通勤路人 / 地铁站务员 (Commuter)',
    targetTurns: 4,
    goals: [
      '用得体开场白拦路求助，避免唐突',
      '听懂地铁换乘方向（inbound/outbound, northbound/southbound）与街区地标指示',
      '用自己话复述一遍路线确认没听反（paraphrase to confirm）'
    ],
    opening: {
      en: "Oh, hi! You look a little lost staring at the transit map—the weekend line closures are confusing today. Where are you trying to get to?",
      zh: "噢，嗨！看你盯着地铁线路图好像有点迷路了——今天周末线路停运改线确实挺绕的。你想去哪儿呀？"
    },
    openingHints: {
      starters: [
        "Hi! Thanks so much—my phone battery is almost dead, and I'm trying to get to Central Station...",
        "Excuse me, thanks for offering! I need to get to the Science Museum, but the Blue Line seems closed."
      ],
      keywords: [
        { word: 'phone battery is dying', zh: '手机快没电了' },
        { word: 'trying to get to', zh: '正想办法去……' },
        { word: 'line closure', zh: '地铁线路临时停运检修' }
      ],
      tip: '国外周末地铁常有局部检修停运（weekend closure），先说清目的地名称。'
    },
    keyPhrases: [
      {
        phrase: 'transfer to / switch to',
        phonetic: '/trænsˈfɜː tuː/',
        meaning: '换乘（另一条线路）',
        example: 'Take the Green Line two stops and transfer to the Red Line.'
      },
      {
        phrase: 'head northbound',
        phonetic: '/hed ˈnɔːθbaʊnd/',
        meaning: '坐往北开方向的车',
        example: 'Make sure you take the platform heading northbound.'
      },
      {
        phrase: 'within walking distance',
        phonetic: '/wɪˈðɪn ˈwɔːkɪŋ ˈdɪstəns/',
        meaning: '步行可达的距离内',
        example: 'Once you exit Gate B, the museum is within walking distance.'
      }
    ],
    demoFlow: [
      {
        replyEn: "Ah yeah, the Blue Line is suspended for maintenance today! Your best bet is to take the Green Line northbound for two stops to Union Square, then transfer to the shuttle bus outside Exit C.",
        replyZh: "啊对，蓝线今天停运检修！你最好的走法是坐往北方向的绿线，坐两站到联合广场，然后从 C 出口出去换乘接驳巴士。",
        sampleBetter: {
          text: "Thanks so much! My phone is at 3% battery, and I'm trying to get to Central Library—is there another route around the Blue Line closure?",
          reason: "自然交代困境与目的地，并直接点出想绕开停运线路。"
        },
        hints: {
          starters: [
            "Let me make sure I got that right—Green Line northbound two stops to Union Square, then Exit C for the shuttle?",
            "Got it! Just to double-check, do I need to buy a separate ticket for the replacement shuttle bus?"
          ],
          keywords: [
            { word: 'make sure I got that right', zh: '确认我没听错（复述核对神句）' },
            { word: 'replacement shuttle bus', zh: '地铁替代接驳巴士' },
            { word: 'tap in / tap out', zh: '进站刷卡 / 出站刷卡' }
          ],
          tip: '问路核心技巧：把听到的关键站名和方向复述核对一遍（`Let me make sure I got that right...`），防止坐反方向！'
        },
        modelUpgrade: {
          question: 'Ask for transit directions during a line closure and confirm the route.',
          answerEn: "Hi, thanks so much for stopping! My phone is nearly out of battery and I'm trying to reach Central Station since the Blue Line is suspended. ... Let me double-check I got that right: take the northbound Green Line two stops to Union Square, head out Exit C, and hop on the free replacement shuttle?",
          answerZh: "嗨，太感谢您停下来帮忙了！我手机快没电了，蓝线又停运，正想办法去中央车站。……我复述确认一下没听错：坐北行绿线两站到联合广场，从 C 口出站，再坐免费接驳巴士对吗？"
        }
      },
      {
        replyEn: "Spot on! And no extra ticket needed—the replacement shuttle is completely free. Actually, the northbound platform is right down those stairs on your right.",
        replyZh: "完全正确！而且不用额外买票——替代接驳巴士是全免费的。往北方向的站台就在你右手边那段楼梯下去。",
        sampleBetter: {
          text: "Let me double-check I got that right: Green Line northbound for two stops to Union Square, then Exit C for the shuttle—and do I pay extra for the bus?",
          reason: "准确复述路线+顺带确认接驳车票务，效率极高。"
        },
        hints: {
          starters: [
            "You're a lifesaver! Roughly how long does the whole trip take from here?",
            "Awesome, that saves me so much hassle! Is there a charging outlet on the train or station?"
          ],
          keywords: [
            { word: "You're a lifesaver!", zh: '你真是救了大命了！（地道口语致谢）' },
            { word: 'roughly how long', zh: '大概需要多久' }
          ],
          tip: '别人帮了大忙时说一句 `You’re a lifesaver!` 会让对方非常开心！'
        }
      },
      {
        replyEn: "Haha happy to help! Should take no more than 20 minutes total, and the shuttle buses have USB charging ports by the seats. Safe travels!",
        replyZh: "哈哈不客气！全程最多不超过 20 分钟，而且接驳大巴座位旁就有 USB 充电口。一路顺风！",
        sampleBetter: {
          text: "You're a lifesaver! Roughly how long will the trip take so I can text my friend before my phone dies?",
          reason: "地道自然，充满真实生活气息。"
        },
        hints: {
          starters: [
            "USB ports on the bus—even better! Thanks again, and enjoy the rest of your weekend!",
            "Thank you so much for your kindness! Have a wonderful day!"
          ],
          keywords: [
            { word: 'enjoy your weekend', zh: '周末愉快' },
            { word: 'appreciate it', zh: '非常感激' }
          ],
          tip: '微笑道谢祝福周末愉快。'
        }
      }
    ]
  }
];

const BASE_SCENARIOS_NORMALIZED = [
  ...SCENARIOS
];

// 补齐原 18 场景的默认专题归属，再合并 10 个扩容场景
BASE_SCENARIOS_NORMALIZED.forEach((s) => {
  if (!s.track) {
    s.track = s.category === 'interview' ? 'general-interview' : 'life';
  }
});

SCENARIOS.splice(0, SCENARIOS.length, ...BASE_SCENARIOS_NORMALIZED, ...EXTRA_SCENARIOS);

export const SCENARIO_TRACKS = [
  { id: 'all', label: '全部' },
  { id: 'mining', label: '⛏️ 矿业工程' },
  { id: 'star', label: '⭐ STAR/反问' },
  { id: 'interview', label: '💼 英文面试' },
  { id: 'life', label: '✈️ 出国生活' }
];

export function getScenarioById(id) {
  return SCENARIOS.find((s) => s.id === id) || null;
}

export function getScenariosByCategory(categoryId) {
  return SCENARIOS.filter((s) => s.category === categoryId);
}
