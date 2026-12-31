// 阶段一~三 自动化自测脚本：验证18个场景完整性、词典变形查询、本地纠错准确度、AI JSON容错与存储闭环
import assert from 'node:assert/strict';
import { SCENARIOS, SCENARIO_CATEGORIES, getScenarioById } from '../src/data/scenarios.js';
import { lookupLocalWord, normalizeWord } from '../src/data/dictionary.js';
import {
  analyzeUserAnswerLocally,
  generateDemoTurnResponse,
  buildLocalSessionReview,
  getLocalTurnHints
} from '../src/services/demo-engine.js';
import {
  parseRobustJson,
  normalizeOpenAiEndpoint,
  normalizeGeminiEndpoint,
  isLiveAiConfigured,
  formatFriendlyApiError
} from '../src/services/ai-engine.js';
import {
  getSettings,
  saveSettings,
  addMistakesFromTurn,
  getMistakes,
  toggleMistakeMastered,
  toggleSaveExpression,
  isExpressionSaved,
  saveCompletedSession,
  getSessions,
  getLearningStats,
  exportAllData,
  clearPracticeRecords
} from '../src/services/storage.js';

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✅ [PASS] ${name}`);
  } catch (err) {
    console.error(`  ❌ [FAIL] ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

console.log('\n=== 阶段一：场景库与词典完整性自测 ===');

test('包含两大分类且共覆盖 BRIEF 要求的全部 18 个场景（面试8 + 生活10）', () => {
  assert.equal(SCENARIO_CATEGORIES.length, 2);
  const interviews = SCENARIOS.filter((s) => s.category === 'interview');
  const life = SCENARIOS.filter((s) => s.category === 'life');
  assert.equal(interviews.length, 8, '英文面试应有8个场景');
  assert.equal(life.length, 10, '出国生活应有10个场景');

  for (const s of SCENARIOS) {
    assert.ok(s.id && s.title && s.titleEn, `场景缺少标题: ${s.id}`);
    assert.ok(s.difficulty && ['easy', 'normal', 'challenge'].includes(s.difficulty));
    assert.ok(Array.isArray(s.goals) && s.goals.length >= 3, `${s.id} 目标不足3条`);
    assert.ok(s.opening?.en && s.opening?.zh, `${s.id} 缺少中英开场白`);
    assert.ok(Array.isArray(s.demoFlow) && s.demoFlow.length >= 3, `${s.id} 演示多轮脚本不足`);
  }
});

test('本地词典支持带标点点击与不规则/屈折变形词形还原查义', () => {
  assert.equal(normalizeWord('"Relocating,"'), 'relocating');
  const r1 = lookupLocalWord('relocating');
  assert.ok(r1 && r1.word === 'relocate', 'relocating 应还原到 relocate');

  const r2 = lookupLocalWord('allergies!');
  assert.ok(r2 && r2.word === 'allergy', 'allergies 应还原到 allergy');

  const r3 = lookupLocalWord('Aisle');
  assert.ok(r3 && r3.zh.includes('货架通道'));
});

console.log('\n=== 阶段二：本地语法/中式英语纠错与演示多轮复盘自测 ===');

test('精准识别典型中式英语、介词冗余、不可数名词复数与 look forward to 误用', () => {
  const scenario = getScenarioById('interview-intro');
  const sample =
    'I very like software engineering and I major computer science. Please give me some advices, I look forward to hear from you.';
  const res = analyzeUserAnswerLocally(sample, scenario, 0);

  assert.ok(res.corrections.length >= 3, '应至少检出3处典型偏误');
  const types = res.corrections.map((c) => c.type);
  assert.ok(types.includes('中式英语'), '应检出 very like 中式英语');
  assert.ok(types.includes('介词'), '应检出 major in 漏介词');
  assert.ok(res.praise && res.praise.length > 5, '必须包含鼓励与亮点表扬');
  assert.ok(res.betterExpressions.length >= 1, '必须提供更地道改写版本');
});

test('当用户输入地道无误的英文句子时，绝不硬挑假错，且给予高分表扬', () => {
  const scenario = getScenarioById('life-restaurant');
  const cleanSentence =
    'Could I get the grilled salmon with a side salad instead of fries, please?';
  const res = analyzeUserAnswerLocally(cleanSentence, scenario, 0);
  assert.equal(res.corrections.length, 0, '地道句子不应误报错误');
  assert.ok(res.scores.accuracy >= 90, '准确度应高于90分');
});

test('「我想不出来」提示只给开口句型框架与关键词，不直接泄露整段答案', () => {
  const scenario = getScenarioById('interview-salary');
  const hints = getLocalTurnHints(scenario, 0);
  assert.ok(Array.isArray(hints.starters) && hints.starters.length >= 1);
  assert.ok(Array.isArray(hints.keywords) && hints.keywords.length >= 2);
  assert.ok(hints.tip && hints.tip.length > 5);
});

test('演示模式完整走通多轮对话并生成有实质内容的结束复盘报告', () => {
  const scenario = getScenarioById('life-renting');
  const messages = [
    { id: 'm0', role: 'assistant', content: scenario.opening.en, translation: scenario.opening.zh }
  ];
  const inputs = [
    'The flat looks bright! Are utilities included in the rent, and could you give me some informations?',
    'A 12-month lease works for me. Can we discuss about a 6-month break clause?',
    'Great! How do you handle maintenance if the boiler breaks down?'
  ];

  inputs.forEach((txt, idx) => {
    const turnRes = generateDemoTurnResponse({
      scenario,
      difficulty: 'normal',
      turnIndex: idx,
      userText: txt
    });
    messages.push({ id: `u_${idx}`, role: 'user', content: txt, feedback: turnRes.feedback });
    messages.push({
      id: `a_${idx}`,
      role: 'assistant',
      content: turnRes.reply,
      translation: turnRes.replyTranslation
    });
  });

  const review = buildLocalSessionReview({ scenario, difficulty: 'normal', messages });
  assert.ok(review.overallScore >= 60 && review.overallScore <= 100);
  assert.equal(review.turnCount, 3);
  assert.ok(review.errorBreakdown.length >= 2, '复盘应统计出单复数与介词错误');
  assert.ok(review.typicalMistakes.length >= 2, '复盘应包含错句->正确句对照');
  assert.ok(review.learnedExpressions.length >= 3, '复盘应包含地道表达清单');
  assert.ok(review.modelAnswers.length >= 1, '复盘应包含关键回答优化范文');
  assert.ok(getScenarioById(review.nextSteps.recommendedScenarioId), '推荐下一场景ID必须真实有效');
});

console.log('\n=== 阶段三：AI JSON 强容错解析器与本地持久化存储自测 ===');

test('parseRobustJson 能够解析带 <think> 标签、Markdown 代码块、尾随逗号与裸换行的畸形响应', () => {
  const messyOutput = `<think>Let me analyze the student's grammar carefully...</think>
Here is your JSON feedback:
\`\`\`json
{
  "reply": "That sounds awesome!
Could you share an example?",
  "replyTranslation": "听起来太棒了！能分享个例子吗？",
  "feedback": {
    "praise": "用词准确！",
    "corrections": [],
    "scores": { "fluency": 88, "accuracy": 92, "vocabulary": 85, },
  }
}
\`\`\`
Hope this helps!`;

  const parsed = parseRobustJson(messyOutput);
  assert.ok(parsed, '应成功提取并修复 JSON');
  assert.equal(parsed.feedback.scores.accuracy, 92);
  assert.ok(parsed.reply.includes('Could you share an example?'));
});

test('默认预置为 DeepSeek（国内直连），接口地址规范化正常且默认零硬编码 API Key', () => {
  clearPracticeRecords({ keepApiKey: false });
  const defaultCfg = getSettings();
  assert.equal(defaultCfg.preset, 'deepseek', '默认预置必须是 deepseek');
  assert.equal(defaultCfg.baseUrl, 'https://api.deepseek.com/v1');
  assert.equal(defaultCfg.model, 'deepseek-chat');
  assert.equal(defaultCfg.apiKey, '', '默认配置严禁硬编码任何 API Key');
  assert.equal(isLiveAiConfigured(defaultCfg), false, '未填 Key 时自动处于演示模式');

  assert.equal(
    normalizeOpenAiEndpoint('https://api.deepseek.com'),
    'https://api.deepseek.com/v1/chat/completions'
  );
  assert.equal(
    normalizeOpenAiEndpoint('https://dashscope.aliyuncs.com/compatible-mode/v1'),
    'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions'
  );
  assert.equal(
    normalizeGeminiEndpoint('https://generativelanguage.googleapis.com/v1beta/', 'gemini-2.5-flash'),
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'
  );
});

test('中文错误诊断覆盖 Key无效、余额不足、模型不存在、频率限流', () => {
  const errKey = formatFriendlyApiError(401, '{"error":{"message":"Authentication Fails"}}', 'DeepSeek');
  assert.ok(errKey.includes('API Key 无效'), errKey);

  const errBal = formatFriendlyApiError(402, '{"error":{"message":"Insufficient Balance"}}', 'DeepSeek');
  assert.ok(errBal.includes('余额不足'), errBal);

  const errModel = formatFriendlyApiError(404, '{"error":{"code":"model_not_found","message":"Model Not Exist"}}', 'DeepSeek');
  assert.ok(errModel.includes('模型不存在'), errModel);

  const errRate = formatFriendlyApiError(429, '{"error":{"message":"Rate limit reached"}}', 'DeepSeek');
  assert.ok(errRate.includes('限流'), errRate);
});

test('本地存储层：五种预置隔离保存自动带出地址模型、错题去重累加、表达收藏与历史趋势聚合', () => {
  clearPracticeRecords({ keepApiKey: false });

  saveSettings({ preset: 'deepseek', apiKey: 'sk-deepseek-demo-12345' });
  assert.equal(getSettings().baseUrl, 'https://api.deepseek.com/v1');
  assert.equal(getSettings().model, 'deepseek-chat');

  // 切换到通义千问自动带出百炼地址与 qwen-plus
  saveSettings({ preset: 'qwen' });
  assert.equal(getSettings().baseUrl, 'https://dashscope.aliyuncs.com/compatible-mode/v1');
  assert.equal(getSettings().model, 'qwen-plus');
  assert.equal(getSettings().apiKey, '');

  // 切换到 Gemini 并填 Key
  saveSettings({ preset: 'gemini', apiKey: 'test_gemini_key_12345' });
  assert.equal(getSettings().protocol, 'gemini');
  assert.equal(getSettings().model, 'gemini-2.5-flash');

  // 切回 DeepSeek 仍保留此前填的 DeepSeek Key
  saveSettings({ preset: 'deepseek' });
  assert.equal(getSettings().apiKey, 'sk-deepseek-demo-12345');

  // 错题自动去重与累加频次
  addMistakesFromTurn(
    [{ type: '介词', original: 'discuss about', corrected: 'discuss', reason: '及物动词不加 about' }],
    { scenarioId: 'interview-project', scenarioTitle: '介绍专业与项目经历' }
  );
  addMistakesFromTurn(
    [{ type: '介词', original: 'Discuss about', corrected: 'discuss', reason: '及物动词不加 about' }],
    { scenarioId: 'interview-career', scenarioTitle: '职业规划' }
  );
  const mistakes = getMistakes();
  assert.equal(mistakes.length, 1, '相同错句应自动合并去重');
  assert.equal(mistakes[0].hitCount, 2, '重复犯错应累加频次 hitCount=2');

  toggleMistakeMastered(mistakes[0].id);
  assert.equal(getMistakes()[0].mastered, true);

  // 收藏表达切换
  const expToggle1 = toggleSaveExpression({
    phrase: 'hit the ground running',
    meaning: '迅速上手进入状态'
  });
  assert.equal(expToggle1.saved, true);
  assert.equal(isExpressionSaved('Hit the ground running'), true);

  // 保存完成会话并校验统计趋势与错题不翻倍回归测试
  clearPracticeRecords({ keepApiKey: false });
  const sc = getScenarioById('interview-intro');
  addMistakesFromTurn(
    [{ type: '中式英语', original: 'very like', corrected: 'really like', reason: 'very不修饰动词' }],
    { scenarioId: sc.id, scenarioTitle: sc.title }
  );
  saveCompletedSession({
    scenario: sc,
    difficulty: 'normal',
    messages: [
      { id: '1', role: 'assistant', content: sc.opening.en },
      { id: '2', role: 'user', content: 'I very like computer science.' }
    ],
    review: {
      overallScore: 86,
      dimensions: { fluency: 85, accuracy: 90, vocabulary: 83, interaction: 86 },
      typicalMistakes: [
        { type: '中式英语', wrong: 'very like', right: 'really like', explanation: 'very不修饰动词' }
      ]
    },
    isDemo: true
  });

  assert.equal(getMistakes().length, 1, '错题本应为1条');
  assert.equal(getMistakes()[0].hitCount, 1, '单场对话+复盘保存不应使同一错题重复计数为2');

  const stats = getLearningStats();
  assert.equal(stats.totalSessions, 1);
  assert.equal(stats.avgScore, 86);
  assert.equal(stats.trendPoints.length, 1);
  assert.equal(getSessions().length, 1);

  const exported = JSON.parse(exportAllData());
  assert.equal(exported.sessions.length, 1);

  clearPracticeRecords({ keepApiKey: false });
});

console.log(`\n🎉 共通过 ${passed} 项核心逻辑自测！\n`);
