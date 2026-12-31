// 演示模式引擎 & 本地高精度英语偏误/中式英语诊断器（同时作为 AI JSON 异常时的智能兜底）

const GRAMMAR_RULES = [
  {
    id: 'chinglish-very-verb',
    type: '中式英语',
    regex: /\bvery\s+(like|love|enjoy|appreciate|agree|want|need|recommend|prefer)\b/i,
    fix: (m) => {
      const verb = m[1].toLowerCase();
      if (verb === 'appreciate') return 'really appreciate';
      return `really ${verb}`;
    },
    reason: '英文中 very 不能直接修饰动词（如 very like / very appreciate），应改用 really修饰动词，或在句尾用 very much。'
  },
  {
    id: 'prep-discuss-about',
    type: '介词',
    regex: /\b(discuss|discussed|discussing)\s+about\b/i,
    fix: (m) => m[1],
    reason: 'discuss 本身是及物动词，已包含“讨论关于……”的含义，后面直接接宾语，不能加 about。'
  },
  {
    id: 'prep-contact-with',
    type: '介词',
    regex: /\b(contact|contacted|contacting)\s+with\b/i,
    fix: (m) => m[1],
    reason: 'contact 作动词时是及物动词（contact someone），不需要加 with；只有作名词时才说 stay in contact with。'
  },
  {
    id: 'prep-mention-about',
    type: '介词',
    regex: /\b(mention|mentioned|mentioning)\s+about\b/i,
    fix: (m) => m[1],
    reason: 'mention 是及物动词，直接说 mention something，不要加 about。'
  },
  {
    id: 'prep-marry-with',
    type: '介词',
    regex: /\bmarry\s+with\b/i,
    fix: () => 'marry',
    reason: '表示“和某人结婚”直接用 marry somebody，不加 with。'
  },
  {
    id: 'prep-major',
    type: '介词',
    regex: /\bmajor\s+(computer|software|business|finance|economics|mechanical|electrical|data|english|marketing|design)\b/i,
    fix: (m) => `major in ${m[1]}`,
    reason: '表示“主修某个专业”动词短语必须是 major in + 专业名，不能漏掉介词 in。'
  },
  {
    id: 'prep-graduate',
    type: '介词',
    regex: /\b(graduate|graduated)\s+(university|college)\b/i,
    fix: (m) => `${m[1]} from ${m[2]}`,
    reason: '表示“从大学毕业”应为 graduate from university，不能漏掉 from。'
  },
  {
    id: 'prep-look-forward-to',
    type: '语法',
    regex: /\blook(ing)?\s+forward\s+to\s+(hear|see|meet|work|join|have|get|receive|speak|talk)\b/i,
    fix: (m) => `look${m[1] || ''} forward to ${m[2].replace(/e$/, '')}ing`,
    reason: 'look forward to 中的 to 是介词而非不定式符号，后面必须接动名词（V-ing），如 look forward to hearing from you。'
  },
  {
    id: 'prep-listen',
    type: '介词',
    regex: /\blisten\s+(music|podcasts|english|you|him|her)\b/i,
    fix: (m) => `listen to ${m[1]}`,
    reason: 'listen 是不及物动词，接听的对象前必须加介词 to（listen to...）。'
  },
  {
    id: 'prep-wait',
    type: '介词',
    regex: /\bwait\s+(you|your|the\s+bus|the\s+result|my\s+visa)\b/i,
    fix: (m) => `wait for ${m[1]}`,
    reason: '表示“等待某人/某事”要用 wait for...，不能直接用 wait + 宾语。'
  },
  {
    id: 'prep-arrive-to',
    type: '介词',
    regex: /\b(arrive|arrived|arriving)\s+to\b/i,
    fix: (m) => `${m[1]} at / in`,
    reason: 'arrive 后不接 to！到达大城市/国家用 arrive in，到达机场/车站/公司等具体地点用 arrive at（或直接换成 reach）。'
  },
  {
    id: 'noun-uncountable',
    type: '单复数',
    regex: /\b(informations|advices|equipments|furnitures|homeworks|knowledges|softwares|feedbacks|luggages|baggages|houseworks|staffs)\b/i,
    fix: (m) => m[1].replace(/s$/i, ''),
    reason: '该词在英语中是不可数名词，永远不能在词尾加 -s！如需表达数量可用 some / a piece of。'
  },
  {
    id: 'grammar-am-agree',
    type: '语法',
    regex: /\b(I\s+am|I'm|I\s+was)\s+(not\s+)?agree\b/i,
    fix: (m) => (m[2] ? "I don't agree" : 'I agree'),
    reason: 'agree 本身是动词而非形容词，前面千万不要加 be 动词（am/is/are），直接说 I agree 或 I don’t agree。'
  },
  {
    id: 'grammar-double-comparative',
    type: '语法',
    regex: /\bmore\s+(better|easier|faster|higher|cheaper|clearer|simpler|stronger|closer)\b/i,
    fix: (m) => `much ${m[1].toLowerCase()}`,
    reason: '英文比较级不能双重叠加（more + -er 是错的）。想表达“更……得多”应该用 much + 比较级（如 much better）。'
  },
  {
    id: 'grammar-did-past',
    type: '时态',
    regex: /\b(didn't|did\s+not|did\s+you)\s+(went|took|saw|made|had|came|bought|thought|knew|gave|wrote|got|ran)\b/i,
    fix: (m) => {
      const map = {
        went: 'go', took: 'take', saw: 'see', made: 'make', had: 'have',
        came: 'come', bought: 'buy', thought: 'think', knew: 'know',
        gave: 'give', wrote: 'write', got: 'get', ran: 'run'
      };
      return `${m[1]} ${map[m[2].toLowerCase()] || m[2]}`;
    },
    reason: '助动词 did / didn’t 已经承担了过去时态，后面的实义动词必须恢复原形！'
  },
  {
    id: 'chinglish-there-have',
    type: '中式英语',
    regex: /\bthere\s+(have|has)\b/i,
    fix: () => 'there is / there are',
    reason: '受中文“那里有……”影响常误写成 there have，英语存在句必须用 there is（单数/不可数）或 there are（复数）。'
  },
  {
    id: 'chinglish-although-but',
    type: '中式英语',
    regex: /\balthough\b([^.?!]+?),\s*but\b/i,
    fix: (m) => `although${m[1]},`,
    reason: '英语中 although（虽然）和 but（但是）在同一个句子里只能二选一，不能成对连用！'
  },
  {
    id: 'chinglish-because-so',
    type: '中式英语',
    regex: /\bbecause\b([^.?!]+?),\s*so\b/i,
    fix: (m) => `because${m[1]},`,
    reason: '英语中 because（因为）和 so（所以）不能在同一复合句中同时出现，去掉其中一个即可。'
  },
  {
    id: 'chinglish-eat-medicine',
    type: '中式英语',
    regex: /\b(eat|ate|eating)\s+(some\s+|the\s+|any\s+)?(medicine|pills|tablets|ibuprofen|painkillers)\b/i,
    fix: (m) => `take ${m[2] || ''}${m[3]}`,
    reason: '英文表达“吃药”不用 eat，地道搭配一律用动词 take（take medicine / take pills）。'
  },
  {
    id: 'chinglish-open-light',
    type: '中式英语',
    regex: /\b(open|close)\s+the\s+(light|air\s+conditioner|heater|boiler|computer|TV|phone)\b/i,
    fix: (m) => `${m[1].toLowerCase() === 'open' ? 'turn on' : 'turn off'} the ${m[2]}`,
    reason: '电器、灯具、暖气的“开/关”不能直译为 open/close，应使用 turn on / turn off 或 switch on / off。'
  },
  {
    id: 'chinglish-learn-knowledge',
    type: '中式英语',
    regex: /\blearn(ed|ing)?\s+(a\s+lot\s+of\s+|many\s+|much\s+)?knowledge\b/i,
    fix: () => 'gain valuable knowledge / learn a lot',
    reason: '英语母语者不说 learn knowledge（语义重复），通常说 gain / acquire knowledge，或直接说 learn a lot。'
  },
  {
    id: 'article-an-u',
    type: '冠词',
    regex: /\ban\s+(university|useful|unique|European|uniform|one-time)\b/i,
    fix: (m) => `a ${m[1]}`,
    reason: `${'university / European 等词虽然以元音字母开头，但发音以辅音 /j/ 或 /w/ 开头，前面必须用冠词 a 而不是 an。'}`
  },
  {
    id: 'article-a-hour',
    type: '冠词',
    regex: /\ba\s+(hour|honest|honor|MBA)\b/i,
    fix: (m) => `an ${m[1]}`,
    reason: 'hour / honest 中的 h 不发音，词首是元音音素，前面必须用冠词 an。'
  },
  {
    id: 'quantifier-many-much',
    type: '单复数',
    regex: /\b(many\s+(money|time|work|experience|traffic)|much\s+(people|friends|projects|questions|problems))\b/i,
    fix: (m) => {
      if (/^many/i.test(m[0])) return m[0].replace(/^many/i, 'much');
      return m[0].replace(/^much/i, 'many');
    },
    reason: 'many 只能修饰可数名词复数，much 修饰不可数名词；口语中如果不确定，用 a lot of / plenty of 最安全自然。'
  },
  {
    id: 'tense-present-perfect-past-time',
    type: '时态',
    regex: /\bI\s+have\s+(graduated|started|finished|worked|joined|visited|moved)\b([^.?!]*?)\b(yesterday|last\s+week|last\s+month|last\s+year|in\s+202\d|two\s+days\s+ago)\b/i,
    fix: (m) => `I ${m[1]}${m[2]}${m[3]}`,
    reason: '句中带有明确过去时间状语（如 last year / yesterday / ago）时，不能用现在完成时 have done，必须用一般过去时！'
  },
  {
    id: 'tense-since-duration',
    type: '介词',
    regex: /\bsince\s+(two|three|four|five|\d+)\s+(days|weeks|months|years)\b(?!\s+ago)/i,
    fix: (m) => `for ${m[1]} ${m[2]}`,
    reason: 'since 后面接“时间起点”（如 since 2024 或 since two days ago），接“持续一段时间”（three days）应该用 for！'
  },
  {
    id: 'grammar-every-plural',
    type: '单复数',
    regex: /\bevery\s+(days|weeks|months|years|students|projects|people)\b/i,
    fix: (m) => {
      const noun = m[1].toLowerCase();
      if (noun === 'people') return 'everyone';
      return `every ${m[1].replace(/s$/i, '')}`;
    },
    reason: 'every 后面必须接可数名词单数（如 every day / every project），不能加复数 -s。'
  },
  {
    id: 'lowercase-i',
    type: '语法',
    regex: /(?:^|\s)(i)(?=\s+(?:am|was|will|would|have|had|can|could|think|want|like|need|hope|work|study)\b|'m\b|'d\b|'ve\b|'ll\b)/,
    fix: () => 'I',
    reason: '英文第一人称代词 “I” 无论在句首还是句中，永远需要大写（在正式英文邮件与文字沟通中尤为重要）。'
  },
  // === 矿业工程 / STAR 行为面试 / 生活扩容高频纠错规则 (v2.0) ===
  {
    id: 'mining-major-term',
    type: '中式英语',
    regex: /\bmine\s+engineering\b/i,
    fix: () => 'mining engineering',
    reason: '“采矿工程”固定专业英文名称是 mining engineering，不能直译为 mine engineering。'
  },
  {
    id: 'prep-responsible-of',
    type: '介词',
    regex: /\bresponsible\s+of\b/i,
    fix: () => 'responsible for',
    reason: '表达“负责……”固定搭配是 be responsible for + 名词/动名词，不能用 of！'
  },
  {
    id: 'prep-in-charge-for',
    type: '介词',
    regex: /\bin\s+charge\s+for\b/i,
    fix: () => 'in charge of',
    reason: '“主管/负责某事”固定搭配是 in charge of，不是 in charge for（可与 responsible for 对比记忆）。'
  },
  {
    id: 'prep-depend-of',
    type: '介词',
    regex: /\b(depend|depends|depended|depending)\s+of\b/i,
    fix: (m) => `${m[1]} on`,
    reason: '“取决于/依赖……”固定搭配是 depend on，不能受中文影响误写为 depend of。'
  },
  {
    id: 'prep-apply-missing-for',
    type: '介词',
    regex: /\b(apply|applied|applying)\s+(a\s+|the\s+|my\s+)?(visa|work\s+visa|job|position|role|internship|program)\b/i,
    fix: (m) => `${m[1]} for ${m[2] || 'a '}${m[3]}`,
    reason: '表示“申请签证/岗位/实习”时 apply 是不及物动词，必须加介词 for（apply for a visa / job）！'
  },
  {
    id: 'mining-safety-hat',
    type: '中式英语',
    regex: /\bsafety\s+hat(s)?\b/i,
    fix: (m) => `hard hat${m[1] || ''}`,
    reason: '海外矿山与工程现场把“安全帽”地道称为 hard hat（或 safety helmet），很少说 safety hat。'
  },
  {
    id: 'life-split-bill-with',
    type: '语法',
    regex: /\b(repair|fix)\s+(car|brake|engine|boiler|leak|flat)\b/i,
    fix: (m) => `${m[1]} the ${m[2]}`,
    reason: '在英文中单数可数名词（car / brake / leak 等）前面需要加上限定词（如 the / my / a），不能光秃秃裸用。'
  },
  {
    id: 'chinglish-open-door-window-ok',
    type: '中式英语',
    regex: /\bsplit\s+money\b/i,
    fix: () => 'split the bill / split the cost',
    reason: '日常与室友或朋友“AA 平摊费用”母语者说 split the bill / split the bills evenly，不说 split money。'
  }
];

/**
 * 分析用户单次英文回答，输出结构化诊断结果
 */
export function analyzeUserAnswerLocally(userText, scenario, turnIndex = 0) {
  const trimmed = String(userText || '').trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const corrections = [];
  for (const rule of GRAMMAR_RULES) {
    const match = trimmed.match(rule.regex);
    if (match) {
      const originalSnippet = match[0].trim();
      const fixedSnippet = rule.fix(match);
      corrections.push({
        type: rule.type,
        original: originalSnippet,
        corrected: fixedSnippet,
        reason: rule.reason
      });
    }
    if (corrections.length >= 4) break;
  }

  // 检测礼貌度与高分句式亮点
  const hasPoliteModal = /\b(could|would|may\s+i|i'd\s+like|i\s+would\s+like|appreciate|thank|excuse\s+me|please|wondering)\b/i.test(trimmed);
  const hasConnector = /\b(because|although|however|first|second|besides|moreover|therefore|currently|actually|specifically|for\s+example|for\s+instance)\b/i.test(trimmed);
  const hasFollowUpQuestion = /\?$/.test(trimmed);

  // 计算合理的三维小分
  let accuracy = Math.max(58, 94 - corrections.length * 9);
  let fluency = wordCount < 4 ? 62 : wordCount < 9 ? 76 : wordCount < 22 ? 86 : 91;
  if (hasConnector) fluency = Math.min(96, fluency + 4);
  let vocabulary = wordCount < 5 ? 65 : 79;
  if (hasPoliteModal) vocabulary = Math.min(95, vocabulary + 6);
  if (hasConnector) vocabulary = Math.min(96, vocabulary + 4);

  // 生成真诚具体的亮点表扬（绝不只挑错！）
  let praise = '';
  if (corrections.length === 0 && wordCount >= 10) {
    praise = hasPoliteModal
      ? '表达非常地道得体！不仅语法零失误，而且恰当使用了委婉礼貌句式，完全符合海外真实沟通语感。'
      : '句子结构完整流畅，没有明显语法与中式英语硬伤，意思传达非常清晰！';
  } else if (hasPoliteModal && hasConnector) {
    praise = '逻辑衔接词与礼貌语气词用得很棒，整体沟通姿态自然大方！只需微调下方小细节就更完美了。';
  } else if (hasPoliteModal) {
    praise = '语气非常礼貌友好（在跨文化面试和日常求助中很加分）！';
  } else if (hasConnector) {
    praise = '很有条理！使用了逻辑连接词来展开原因和细节，具备不错的口语连贯度。';
  } else if (wordCount >= 12) {
    praise = '敢于输出完整长句并补充具体细节，信息量充足，继续保持这种开口表达欲！';
  } else {
    praise = '核心意思表达清楚直接！如果能再扩充半句原因或细节，对话互动感会更饱满。';
  }

  // 构建更地道的改写建议
  const stepData =
    scenario?.demoFlow?.[Math.min(turnIndex, (scenario?.demoFlow?.length || 1) - 1)] || null;

  let QuickPolished = trimmed;
  for (const rule of GRAMMAR_RULES) {
    if (rule.regex.test(QuickPolished)) {
      QuickPolished = QuickPolished.replace(rule.regex, (full, ...args) => {
        const fakeMatch = [full, ...args];
        return rule.fix(fakeMatch);
      });
    }
  }
  if (QuickPolished.length > 0) {
    QuickPolished = QuickPolished[0].toUpperCase() + QuickPolished.slice(1);
    if (!/[.?!]$/.test(QuickPolished)) QuickPolished += '.';
  }

  const betterExpressions = [];
  if (stepData?.sampleBetter) {
    betterExpressions.push({
      text: stepData.sampleBetter.text,
      reason: stepData.sampleBetter.reason
    });
  }
  if (
    QuickPolished &&
    QuickPolished.toLowerCase() !== trimmed.toLowerCase() &&
    (!stepData?.sampleBetter ||
      QuickPolished.toLowerCase() !== stepData.sampleBetter.text.toLowerCase())
  ) {
    betterExpressions.unshift({
      text: QuickPolished,
      reason: '在保留你原句表达意图的基础上，修正了语法/搭配细节，使表达准确自然。'
    });
  } else if (betterExpressions.length === 0) {
    betterExpressions.push({
      text: QuickPolished || "That makes total sense, thank you for sharing!",
      reason: '简洁自然的口语回应，语气平和得体。'
    });
  }

  return {
    praise,
    corrections,
    betterExpressions: betterExpressions.slice(0, 2),
    scores: {
      fluency,
      accuracy,
      vocabulary
    },
    hasFollowUpQuestion
  };
}

/**
 * 演示模式：处理一轮用户发言，返回 AI 接话追问 + 结构化纠错反馈
 */
export function generateDemoTurnResponse({ scenario, difficulty, turnIndex, userText }) {
  const feedback = analyzeUserAnswerLocally(userText, scenario, turnIndex);
  const flow = scenario?.demoFlow || [];

  let replyEn = '';
  let replyZh = '';
  let isClosing = false;

  if (turnIndex < flow.length) {
    replyEn = flow[turnIndex].replyEn;
    replyZh = flow[turnIndex].replyZh;
    // 若选择了挑战模式，在后半程追加一句进阶压力/细节追问
    if (difficulty === 'challenge' && turnIndex >= 1 && turnIndex < flow.length - 1) {
      replyEn += " Could you be as specific as possible with a real detail?";
      replyZh += " 能尽可能结合一个真实细节具体说说吗？";
    }
  } else {
    isClosing = true;
    replyEn =
      scenario?.category === 'interview'
        ? "Thank you so much for your thoughtful answers today! We've covered everything nicely—feel free to tap '结束练习' above to view your full performance review, or keep chatting if you'd like!"
        : "You handled that conversation so smoothly! Feel free to tap '结束练习' at the top right now to check your personalized review report, or ask me one more thing!";
    replyZh =
      scenario?.category === 'interview'
        ? "非常感谢你今天认真详实的回答！核心问题我们都聊得很充分了——你可以随时点击右上角「结束练习」查看完整复盘报告，或者继续补充练习！"
        : "刚才这段沟通你应对得非常顺畅！现在可以点击右上角「结束练习」生成专属复盘报告，也可以再多聊两句！";
  }

  return {
    reply: replyEn,
    replyTranslation: replyZh,
    isClosing,
    feedback: {
      praise: feedback.praise,
      corrections: feedback.corrections,
      betterExpressions: feedback.betterExpressions,
      scores: feedback.scores
    },
    isDemo: true
  };
}

/**
 * 获取当前轮次的「我想不出来」启发式提示（绝不直接给整段照抄答案）
 */
export function getLocalTurnHints(scenario, turnIndex) {
  if (!scenario) {
    return {
      starters: ["Well, from my perspective, ___...", "Could you tell me a bit more about ___?"],
      keywords: [
        { word: 'specifically', zh: '具体来说' },
        { word: 'appreciate', zh: '感激、欣赏' }
      ],
      tip: '先用简单短句表达核心态度，再补充一个具体原因或反问对方。'
    };
  }
  if (turnIndex === 0 && scenario.openingHints) {
    return scenario.openingHints;
  }
  const flow = scenario.demoFlow || [];
  // turnIndex 轮用户回答对应上一轮 flow[turnIndex - 1] 抛出的追问提示
  const targetStep = flow[Math.min(Math.max(0, turnIndex), flow.length - 1)];
  if (targetStep?.hints) {
    return targetStep.hints;
  }
  return scenario.openingHints || {
    starters: ["I'd say the main reason is ___...", "Could I double-check whether ___?"],
    keywords: (scenario.keyPhrases || []).map((kp) => ({ word: kp.phrase, zh: kp.meaning })),
    tip: '围绕本场景右侧目标，先回答对方问题，再顺带确认一个细节。'
  };
}

/**
 * 基于真实会话历史构建完整复盘报告（用于演示模式以及 AI 复盘解析失败时的无损兜底）
 */
export function buildLocalSessionReview({ scenario, difficulty, messages }) {
  const userTurns = messages.filter((m) => m.role === 'user');
  const turnCount = userTurns.length;

  let sumFluency = 0;
  let sumAccuracy = 0;
  let sumVocab = 0;
  let scoredCount = 0;
  let questionAskedCount = 0;
  let totalWords = 0;

  const errorStatsMap = {};
  const typicalMistakes = [];

  userTurns.forEach((turn) => {
    const words = String(turn.content || '').trim().split(/\s+/).filter(Boolean).length;
    totalWords += words;
    if (/\?/.test(turn.content || '')) questionAskedCount += 1;

    const fb = turn.feedback;
    if (fb?.scores) {
      sumFluency += Number(fb.scores.fluency) || 78;
      sumAccuracy += Number(fb.scores.accuracy) || 80;
      sumVocab += Number(fb.scores.vocabulary) || 76;
      scoredCount += 1;
    }
    if (Array.isArray(fb?.corrections)) {
      fb.corrections.forEach((c) => {
        const t = c.type || '表达优化';
        errorStatsMap[t] = (errorStatsMap[t] || 0) + 1;
        if (typicalMistakes.length < 6) {
          typicalMistakes.push({
            type: t,
            wrong: c.original,
            right: c.corrected,
            explanation: c.reason
          });
        }
      });
    }
  });

  const avgFluency = scoredCount ? Math.round(sumFluency / scoredCount) : 80;
  const avgAccuracy = scoredCount ? Math.round(sumAccuracy / scoredCount) : 82;
  const avgVocab = scoredCount ? Math.round(sumVocab / scoredCount) : 78;
  const avgWordsPerTurn = turnCount ? totalWords / turnCount : 0;
  const interaction = Math.min(
    96,
    Math.round(
      70 +
        Math.min(16, turnCount * 3.5) +
        (avgWordsPerTurn >= 10 ? 6 : 2) +
        (questionAskedCount > 0 ? 4 : 0)
    )
  );
  const overall = Math.round((avgFluency + avgAccuracy + avgVocab + interaction) / 4);

  const errorBreakdown = Object.entries(errorStatsMap)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count);

  // 本次学到的地道表达清单（合并场景重点短语 + 每轮推荐的地道说法精选）
  const expressions = [];
  (scenario?.keyPhrases || []).forEach((kp) => {
    expressions.push({
      phrase: kp.phrase,
      phonetic: kp.phonetic || '',
      meaning: kp.meaning,
      example: kp.example
    });
  });

  userTurns.forEach((turn) => {
    const best = turn.feedback?.betterExpressions?.[0];
    if (best && expressions.length < 6) {
      const exists = expressions.some((e) => e.phrase.toLowerCase() === best.text.toLowerCase());
      if (!exists && best.text.length <= 120) {
        expressions.push({
          phrase: best.text,
          phonetic: '',
          meaning: '本轮地道升级句式',
          example: best.reason
        });
      }
    }
  });

  // 关键回答的优化版范文（优先结合场景金牌范文 + 用户实际回答优化版）
  const modelAnswers = [];
  const firstFlowUpgrade = scenario?.demoFlow?.[0]?.modelUpgrade;
  if (firstFlowUpgrade) {
    modelAnswers.push({
      prompt: firstFlowUpgrade.question,
      yourDraft: userTurns[0]?.content || '（首轮回答）',
      upgradedEn: firstFlowUpgrade.answerEn,
      upgradedZh: firstFlowUpgrade.answerZh,
      highlights: '结构完整清晰、语气自然得体，非常适合直接背诵作为你的高频口语母版！'
    });
  }
  if (userTurns.length >= 2 && userTurns[1]?.feedback?.betterExpressions?.[0]) {
    const prevAiMsg = messages.findIndex((m) => m.id === userTurns[1].id) - 1;
    const questionText =
      prevAiMsg >= 0 && messages[prevAiMsg]?.role === 'assistant'
        ? messages[prevAiMsg].content
        : 'Follow-up response';
    modelAnswers.push({
      prompt: questionText,
      yourDraft: userTurns[1].content,
      upgradedEn: userTurns[1].feedback.betterExpressions[0].text,
      upgradedZh: '针对你本轮实际表达意图定制的母语级自然升级版。',
      highlights: userTurns[1].feedback.betterExpressions[0].reason
    });
  }

  // 智能推荐下一个关联场景
  const nextRecommendationMap = {
    'interview-intro': { nextScenarioId: 'interview-project', nextTitle: '介绍专业与项目经历' },
    'interview-project': { nextScenarioId: 'interview-why-abroad', nextTitle: '为什么想出国工作' },
    'interview-why-abroad': { nextScenarioId: 'interview-visa', nextTitle: '签证/入职相关问答' },
    'interview-strengths': { nextScenarioId: 'interview-career', nextTitle: '职业规划' },
    'interview-career': { nextScenarioId: 'interview-salary', nextTitle: '薪资期望' },
    'interview-salary': { nextScenarioId: 'interview-reverse-q', nextTitle: '反问面试官' },
    'interview-reverse-q': { nextScenarioId: 'life-customs', nextTitle: '机场海关' },
    'interview-visa': { nextScenarioId: 'life-renting', nextTitle: '租房看房' },
    'life-customs': { nextScenarioId: 'life-renting', nextTitle: '租房看房' },
    'life-renting': { nextScenarioId: 'life-bank', nextTitle: '银行开户' },
    'life-bank': { nextScenarioId: 'life-grocery', nextTitle: '超市购物' },
    'life-grocery': { nextScenarioId: 'life-restaurant', nextTitle: '餐厅点餐' },
    'life-restaurant': { nextScenarioId: 'life-smalltalk', nextTitle: '和同事 Small Talk' },
    'life-doctor': { nextScenarioId: 'life-appointment', nextTitle: '打电话预约' },
    'life-smalltalk': { nextScenarioId: 'life-landlord', nextTitle: '和房东/邻居沟通' },
    'life-landlord': { nextScenarioId: 'life-directions', nextTitle: '求助问路' },
    'life-appointment': { nextScenarioId: 'life-doctor', nextTitle: '看医生' },
    'life-directions': { nextScenarioId: 'interview-intro', nextTitle: '自我介绍' },
    'interview-mining-major': { nextScenarioId: 'interview-mining-intern', nextTitle: '矿山实习与现场项目' },
    'interview-mining-intern': { nextScenarioId: 'interview-mining-safety', nextTitle: '井下安全与 HSE 规范' },
    'interview-mining-safety': { nextScenarioId: 'interview-mining-overseas', nextTitle: '海外矿山与 FIFO 轮班意愿' },
    'interview-mining-overseas': { nextScenarioId: 'interview-star-conflict', nextTitle: '行为面试 STAR：分歧与攻坚' },
    'interview-star-conflict': { nextScenarioId: 'interview-reverse-deep', nextTitle: '终面高管深度反问专题' },
    'interview-reverse-deep': { nextScenarioId: 'life-visa-embassy', nextTitle: '工作签证面签与补件沟通' },
    'life-clinic-er': { nextScenarioId: 'life-car-repair', nextTitle: '海外修车与报价沟通' },
    'life-car-repair': { nextScenarioId: 'life-roommate-dispute', nextTitle: '海外合租纠纷与委婉立规' },
    'life-visa-embassy': { nextScenarioId: 'life-customs', nextTitle: '机场海关' },
    'life-roommate-dispute': { nextScenarioId: 'life-landlord', nextTitle: '和房东/邻居沟通' }
  };

  const rec = nextRecommendationMap[scenario?.id] || {
    nextScenarioId: 'interview-project',
    nextTitle: '介绍专业与项目经历'
  };

  const focusTips = [];
  if (errorBreakdown.length > 0) {
    focusTips.push(`重点留心「${errorBreakdown[0].type}」类细节，先把上方错句→正确句大声跟读 3 遍形成肌肉记忆。`);
  } else {
    focusTips.push('本次语法准确度很高！下次可以尝试使用复合从句或地道习语进一步丰富句式层次。');
  }
  if (avgWordsPerTurn < 12) {
    focusTips.push('每轮回答可遵循“直接结论 + 1个具体原因/小例子”法则，把单轮长度稳定在 2~3 句话。');
  } else {
    focusTips.push('保持目前的饱满表达量，并多用 Could / Would / I’d love to 等委婉句型提升跨文化亲和力。');
  }
  if (difficulty !== 'challenge' && overall >= 84) {
    focusTips.push('当前难度你已游刃有余，下次练习推荐切换到更高一档难度挑战连续追问！');
  }

  const summary =
    turnCount <= 1
      ? `本次在「${scenario?.title || '口语练习'}」完成了破冰体验（共输出 ${totalWords} 词）。你的基础表达意图很明确，建议每次至少坚持对话 4~5 轮，能更全面地暴露和打磨连续追问下的口语反应力！`
      : `太棒了！你在「${scenario?.title || '口语练习'}」中坚持完成了 ${turnCount} 轮连贯英文对话，累计输出 ${totalWords} 个英文单词。${
          errorBreakdown.length === 0
            ? '整体语法底子非常扎实，表达自然得体！'
            : `主要可提升点集中在「${errorBreakdown.map((e) => e.type).join('、')}」，结合下方范文跟读复盘会有立竿见影的进步。`
        }`;

  return {
    overallScore: overall,
    dimensions: {
      fluency: avgFluency,
      accuracy: avgAccuracy,
      vocabulary: avgVocab,
      interaction
    },
    wordCount: totalWords,
    turnCount,
    summary,
    errorBreakdown,
    typicalMistakes,
    learnedExpressions: expressions,
    modelAnswers,
    nextSteps: {
      recommendedScenarioId: rec.nextScenarioId,
      recommendedScenarioTitle: rec.nextTitle,
      reason: `与「${scenario?.title || '本次场景'}」同属出国进阶核心链路，趁热打铁串联练习效果最佳。`,
      focusPoints: focusTips
    }
  };
}
