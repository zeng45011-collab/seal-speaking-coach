// v2.0 自动化自测脚本：验证28个场景完整性、矿业词典纠错、艾宾浩斯错题SRS、表达升级、听力跟读比对、学习数据与SW一致性
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SCENARIOS, SCENARIO_CATEGORIES, getScenarioById } from '../src/data/scenarios.js';
import {
  EXPRESSION_UPGRADE_BANK,
  DICTATION_BANK,
  evaluateExpressionUpgradeLocally,
  diffDictation,
  pickNewDrillForMistake,
  evaluateMistakeDrillLocally
} from '../src/data/training-bank.js';
import { lookupLocalWord, normalizeWord } from '../src/data/dictionary.js';
import {
  analyzeUserAnswerLocally,
  generateDemoTurnResponse,
  buildLocalSessionReview,
  getLocalTurnHints
} from '../src/services/demo-engine.js';
import {
  parseRobustJson,
  extractPartialJsonString,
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
  getDueMistakes,
  getMistakeClusters,
  recordMistakeReviewResult,
  seedDemoMistakes,
  toggleMistakeMastered,
  toggleSaveExpression,
  isExpressionSaved,
  saveUpgradeRecord,
  saveDictationRecord,
  saveCompletedSession,
  getSessions,
  getLearningStats,
  exportAllData,
  clearPracticeRecords
} from '../src/services/storage.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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

test('包含两大分类且共覆盖 28 个场景（原18场景完整保留 + 10扩容场景）', () => {
  assert.equal(SCENARIO_CATEGORIES.length, 2);
  const interviews = SCENARIOS.filter((s) => s.category === 'interview');
  const life = SCENARIOS.filter((s) => s.category === 'life');
  assert.equal(interviews.length, 14, '英文面试应有14个场景（原8 + 矿业4 + STAR/反问2）');
  assert.equal(life.length, 14, '出国生活应有14个场景（原10 + 扩容4）');
  assert.equal(SCENARIOS.filter((s) => s.track === 'mining').length, 4, '应有4个矿业工程专题场景');

  const requiredOriginalIds = [
    'interview-intro', 'interview-why-abroad', 'interview-project', 'interview-strengths',
    'interview-career', 'interview-salary', 'interview-reverse-q', 'interview-visa',
    'life-customs', 'life-renting', 'life-bank', 'life-grocery', 'life-restaurant',
    'life-doctor', 'life-smalltalk', 'life-landlord', 'life-appointment', 'life-directions'
  ];
  for (const oid of requiredOriginalIds) {
    assert.ok(getScenarioById(oid), `原场景缺失: ${oid}`);
  }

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

console.log('\n=== v2.0 升级专项自测：矿业规则 / 艾宾浩斯 SRS / 表达升级 / 听力跟读 / SW 缓存 ===');

test('矿业/工程/生活扩容词典与高频错误规则精准生效', () => {
  assert.ok(lookupLocalWord('ventilation')?.zh.includes('通风'));
  assert.ok(lookupLocalWord('itemized')?.zh.includes('明细'));
  assert.ok(lookupLocalWord('warranty')?.zh.includes('质保'));

  const res = analyzeUserAnswerLocally(
    'I study mine engineering and I was responsible of checking my safety hat before applying a visa.',
    getScenarioById('interview-mining-safety'),
    0
  );
  const originals = res.corrections.map((c) => c.original.toLowerCase());
  assert.ok(originals.some((o) => o.includes('mine engineering')), '应检出 mine engineering');
  assert.ok(originals.some((o) => o.includes('responsible of')), '应检出 responsible of');
  assert.ok(originals.some((o) => o.includes('safety hat')), '应检出 safety hat');
  assert.ok(originals.some((o) => o.includes('applying a visa')), '应检出 applying a visa');
});

test('错题聚类、艾宾浩斯 1→3→7 天→已掌握状态机与同类新题检验闭环', () => {
  clearPracticeRecords({ keepApiKey: false });
  seedDemoMistakes();
  assert.equal(getMistakes().length, 4);
  assert.equal(getDueMistakes().length, 4);
  assert.ok(getMistakeClusters().length >= 3);

  const mk = getMistakes().find((m) => m.type === '介词');
  const drill = pickNewDrillForMistake(mk, []);
  assert.ok(drill && drill.promptZh && drill.modelAnswer);

  // 未通过留在当前阶段
  const failEval = evaluateMistakeDrillLocally(drill, mk, 'I was responsible of drilling logs.');
  assert.equal(failEval.passed, false);
  const afterFail = recordMistakeReviewResult(mk.id, { passed: false });
  assert.equal(afterFail.reviewStage, 0);

  // 连续通过 3 次：0→1(+1天)→2(+3天)→3(+7天并掌握)
  const passEval = evaluateMistakeDrillLocally(drill, mk, 'During my internship, I was responsible for organizing drilling logs.');
  assert.equal(passEval.passed, true);

  const t0 = new Date('2026-12-31T10:00:00Z');
  const s1 = recordMistakeReviewResult(mk.id, { passed: true }, t0);
  assert.equal(s1.reviewStage, 1);
  assert.equal(s1.mastered, false);

  const s2 = recordMistakeReviewResult(mk.id, { passed: true }, t0);
  assert.equal(s2.reviewStage, 2);

  const s3 = recordMistakeReviewResult(mk.id, { passed: true }, t0);
  assert.equal(s3.reviewStage, 3);
  assert.equal(s3.mastered, true);

  clearPracticeRecords({ keepApiKey: false });
});

test('表达升级训练题库与本地三档评估正常输出', () => {
  assert.ok(EXPRESSION_UPGRADE_BANK.length >= 18);
  const item = EXPRESSION_UPGRADE_BANK[0];
  const evalBasic = evaluateExpressionUpgradeLocally(item, 'I am a student of mining engineering.');
  assert.equal(evalBasic.draftTier, '能懂版');
  assert.ok(evalBasic.tiers.native.en && evalBasic.diffPoints.length >= 2);

  const evalNative = evaluateExpressionUpgradeLocally(
    EXPRESSION_UPGRADE_BANK[2],
    'Schedule pressure never overrides safety, so I would exercise Stop Work Authority.'
  );
  assert.equal(evalNative.draftTier, '地道版');
});

test('听力跟读（文字版）LCS 逐词比对支持精确匹配、拼写偏差与漏词多词检测', () => {
  assert.ok(DICTATION_BANK.length >= 24);
  const perfect = diffDictation('Safety always comes first!', 'safety always comes first');
  assert.equal(perfect.accuracy, 100);
  assert.equal(perfect.typoList.length, 0);
  assert.equal(perfect.missingList.length, 0);

  const mixed = diffDictation(
    'Please double check your gas detector',
    'please double check gas detecor extra'
  );
  assert.ok(mixed.typoList.some((t) => t.expected === 'detector'), 'detecor 应判为拼写偏差 typo');
  assert.ok(mixed.missingList.includes('your'), 'your 应判为漏听 missing');
  assert.ok(mixed.extraList.includes('extra'), 'extra 应判为多词 extra');
  assert.ok(mixed.accuracy > 50 && mixed.accuracy < 95);
});

test('学习数据统计覆盖周目标、7日打卡、四维雷达均值与错误趋势聚合', () => {
  clearPracticeRecords({ keepApiKey: false });
  saveSettings({ weeklyGoal: 4 });
  saveUpgradeRecord({ zhIntent: '测试', userDraft: 'test sentence', draftTier: '能懂版' });
  saveDictationRecord({ itemId: 'dic-m1', en: 'Test one', userInput: 'Test one', accuracy: 92 });
  const sc = getScenarioById('interview-mining-major');
  saveCompletedSession({
    scenario: sc,
    difficulty: 'normal',
    messages: [{ id: '1', role: 'user', content: 'I study mining engineering.' }],
    review: {
      overallScore: 84,
      dimensions: { fluency: 80, accuracy: 86, vocabulary: 82, interaction: 88 },
      errorBreakdown: [{ type: '介词', count: 1 }]
    },
    isDemo: true
  });

  const stats = getLearningStats();
  assert.equal(stats.weeklyGoal, 4);
  assert.equal(stats.weeklyCompleted, 3);
  assert.equal(stats.weeklyProgressPct, 75);
  assert.equal(stats.last7Days.length, 7);
  assert.equal(stats.radarAverages.accuracy, 86);
  assert.equal(stats.errorTrend.length, 1);
  assert.equal(stats.upgradeCount, 1);
  assert.equal(stats.dictationCount, 1);
  assert.equal(stats.avgDictationAccuracy, 92);

  clearPracticeRecords({ keepApiKey: false });
});

test('sw.js 预缓存清单完整覆盖所有 src/ 下的 JS/CSS 文件且全部真实存在', () => {
  const swPath = path.join(__dirname, '..', 'sw.js');
  const swContent = fs.readFileSync(swPath, 'utf8');
  const matches = Array.from(swContent.matchAll(/'(\.\/[^']+)'/g)).map((m) => m[1]);
  assert.ok(swContent.includes('sealspeak-pwa-v2.1.0'));

  for (const rel of matches) {
    if (rel === './') continue;
    const diskPath = path.join(__dirname, '..', rel.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(diskPath), `sw.js 预缓存路径不存在: ${rel}`);
  }

  const walk = (dir) => {
    const out = [];
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) out.push(...walk(full));
      else if (/\.(js|css)$/.test(ent.name)) out.push(full);
    }
    return out;
  };
  const projectRoot = path.join(__dirname, '..');
  for (const f of walk(path.join(projectRoot, 'src'))) {
    const rel = './' + path.relative(projectRoot, f).replace(/\\/g, '/');
    assert.ok(matches.includes(rel), `src 资源未加入 sw.js 预缓存: ${rel}`);
  }
});

test('extractPartialJsonString 准确解析流式半截 JSON、转义符并过滤未闭合 <think>', () => {
  assert.deepEqual(extractPartialJsonString('<think>still thinking...', 'reply'), { text: '', done: false });
  assert.deepEqual(
    extractPartialJsonString('<think>ok</think>```json\n{"reply": "Hi \\"Sam\\"!\\nHow'),
    { text: 'Hi "Sam"!\nHow', done: false }
  );
  assert.deepEqual(
    extractPartialJsonString('{"reply": "Great answer!", "replyTranslation": "好回答"}', 'reply'),
    { text: 'Great answer!', done: true }
  );
  assert.deepEqual(extractPartialJsonString('{"reply": "Unicode \\u0041'), { text: 'Unicode A', done: false });
  assert.deepEqual(extractPartialJsonString('{"reply": "Incomplete escape \\'), { text: 'Incomplete escape ', done: false });
});

console.log(`\n🎉 共通过 ${passed} 项核心逻辑自测！\n`);
