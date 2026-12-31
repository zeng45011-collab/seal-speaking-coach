// 纯本地浏览器持久化层（localStorage，零数据上传）
// 管理：用户设置 & API Key、历史练习与复盘记录、自动错题本、收藏表达本、连续打卡与分数趋势

const KEYS = {
  SETTINGS: 'sealspeak_v1_settings',
  SESSIONS: 'sealspeak_v1_sessions',
  MISTAKES: 'sealspeak_v1_mistakes',
  EXPRESSIONS: 'sealspeak_v1_expressions',
  CUSTOM_SCENARIOS: 'sealspeak_v1_custom_scenarios',
  META: 'sealspeak_v1_meta',
  UPGRADES: 'sealspeak_v2_upgrades',
  DICTATIONS: 'sealspeak_v2_dictations'
};

export const SRS_INTERVALS = [1, 3, 7]; // 艾宾浩斯间隔天数：1天 → 3天 → 7天 → 掌握

// 兼容 Node.js 单元测试环境与浏览器 localStorage
const memoryFallback = new Map();
function getStore() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // 隐私模式禁用 localStorage 时平滑降级内存存储
  }
  return {
    getItem: (k) => (memoryFallback.has(k) ? memoryFallback.get(k) : null),
    setItem: (k, v) => memoryFallback.set(k, String(v)),
    removeItem: (k) => memoryFallback.delete(k)
  };
}

function readJson(key, fallback) {
  try {
    const raw = getStore().getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    getStore().setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const PRESET_DEFAULTS = {
  deepseek: {
    protocol: 'openai',
    apiKey: '',
    baseUrl: 'https://api.deepseek.com/v1',
    model: 'deepseek-chat'
  },
  qwen: {
    protocol: 'openai',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    model: 'qwen-plus'
  },
  gemini: {
    protocol: 'gemini',
    apiKey: '',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    model: 'gemini-2.5-flash'
  },
  openai: {
    protocol: 'openai',
    apiKey: '',
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini'
  },
  custom: {
    protocol: 'openai',
    apiKey: '',
    baseUrl: 'https://api.siliconflow.cn/v1',
    model: 'Qwen/Qwen2.5-72B-Instruct'
  }
};

export const DEFAULT_SETTINGS = {
  mode: 'auto', // 'auto' (填了Key即真AI，未填即演示) | 'demo' (强制演示模式)
  preset: 'deepseek', // 默认预置 DeepSeek（国内直连可用）
  provider: 'deepseek', // 兼容旧字段别名
  protocol: 'openai',
  apiKey: '', // 绝不硬编码任何 Key
  baseUrl: 'https://api.deepseek.com/v1',
  model: 'deepseek-chat',
  presetConfigs: {},
  ttsRate: 0.95,
  autoTts: false,
  showTranslation: false,
  defaultDifficulty: 'normal',
  weeklyGoal: 5 // 每周目标完成练习次数（对话/升级/听写/错题复习）
};

export function getSettings() {
  const saved = readJson(KEYS.SETTINGS, {});
  // 兼容旧版保存的 geminiKey / openaiKey 迁移
  const presetId =
    saved.preset && PRESET_DEFAULTS[saved.preset]
      ? saved.preset
      : saved.provider && PRESET_DEFAULTS[saved.provider]
      ? saved.provider
      : 'deepseek';

  const presetConfigs = { ...(saved.presetConfigs || {}) };
  if (saved.geminiKey && !presetConfigs.gemini?.apiKey) {
    presetConfigs.gemini = {
      ...PRESET_DEFAULTS.gemini,
      apiKey: saved.geminiKey,
      baseUrl: saved.geminiBaseUrl || PRESET_DEFAULTS.gemini.baseUrl,
      model: saved.geminiModel || PRESET_DEFAULTS.gemini.model
    };
  }
  if (saved.openaiKey && !presetConfigs.openai?.apiKey) {
    presetConfigs.openai = {
      ...PRESET_DEFAULTS.openai,
      apiKey: saved.openaiKey,
      baseUrl: saved.openaiBaseUrl || PRESET_DEFAULTS.openai.baseUrl,
      model: saved.openaiModel || PRESET_DEFAULTS.openai.model
    };
  }

  const basePreset = PRESET_DEFAULTS[presetId] || PRESET_DEFAULTS.deepseek;
  const activeCfg = { ...basePreset, ...(presetConfigs[presetId] || {}) };

  return {
    ...DEFAULT_SETTINGS,
    ...saved,
    preset: presetId,
    provider: presetId,
    protocol: activeCfg.protocol,
    apiKey: activeCfg.apiKey || '',
    baseUrl: activeCfg.baseUrl || basePreset.baseUrl,
    model: activeCfg.model || basePreset.model,
    presetConfigs
  };
}

export function saveSettings(partial) {
  const current = getSettings();
  const nextPreset =
    (partial.preset && PRESET_DEFAULTS[partial.preset] && partial.preset) ||
    (partial.provider && PRESET_DEFAULTS[partial.provider] && partial.provider) ||
    current.preset ||
    'deepseek';

  const presetConfigs = { ...(current.presetConfigs || {}) };
  const targetDefault = PRESET_DEFAULTS[nextPreset] || PRESET_DEFAULTS.deepseek;
  const existingForTarget = { ...targetDefault, ...(presetConfigs[nextPreset] || {}) };

  // 若未切换预置，或切换预置的同时显式传入了 apiKey / baseUrl / model，则写入目标预置配置
  const isSwitchingPresetOnly =
    (partial.preset || partial.provider) &&
    nextPreset !== current.preset &&
    !('apiKey' in partial) &&
    !('baseUrl' in partial) &&
    !('model' in partial);

  if (!isSwitchingPresetOnly) {
    if ('apiKey' in partial) existingForTarget.apiKey = partial.apiKey;
    if ('baseUrl' in partial) existingForTarget.baseUrl = partial.baseUrl || targetDefault.baseUrl;
    if ('model' in partial) existingForTarget.model = partial.model || targetDefault.model;
    presetConfigs[nextPreset] = existingForTarget;
  } else if (!presetConfigs[nextPreset]) {
    presetConfigs[nextPreset] = existingForTarget;
  }

  const toStore = {
    ...current,
    ...partial,
    preset: nextPreset,
    provider: nextPreset,
    presetConfigs
  };
  delete toStore.apiKey;
  delete toStore.baseUrl;
  delete toStore.model;
  delete toStore.protocol;

  writeJson(KEYS.SETTINGS, toStore);
  return getSettings();
}

// ==================== 错题本（自动收集 + 去重 + 聚类 + 艾宾浩斯 1/3/7 天间隔复习） ====================

function normalizeMistake(m) {
  if (!m) return m;
  const fallbackIso = m.createdAt || new Date().toISOString();
  const stage =
    typeof m.reviewStage === 'number'
      ? Math.max(0, Math.min(3, m.reviewStage))
      : m.mastered
      ? 3
      : 0;
  return {
    ...m,
    type: m.type || '表达优化',
    hitCount: m.hitCount || 1,
    mastered: stage >= 3 || Boolean(m.mastered),
    reviewStage: stage,
    nextReviewAt: m.nextReviewAt || fallbackIso,
    lastReviewedAt: m.lastReviewedAt || null,
    reviewHistory: Array.isArray(m.reviewHistory) ? m.reviewHistory : []
  };
}

export function getMistakes() {
  const raw = readJson(KEYS.MISTAKES, []);
  return Array.isArray(raw) ? raw.map(normalizeMistake) : [];
}

export function addMistakesFromTurn(corrections = [], meta = {}) {
  if (!Array.isArray(corrections) || corrections.length === 0) return getMistakes();
  const list = getMistakes();
  const now = new Date().toISOString();

  corrections.forEach((c) => {
    if (!c || !c.original || !c.corrected) return;
    const origNorm = String(c.original).trim().toLowerCase();
    const corrNorm = String(c.corrected).trim().toLowerCase();
    if (!origNorm || origNorm === corrNorm) return;

    const existing = list.find(
      (item) =>
        item.original.trim().toLowerCase() === origNorm &&
        item.corrected.trim().toLowerCase() === corrNorm
    );

    if (existing) {
      // 若为结束复盘补充同步（onlyInsertNew），已存在当轮记录的错题不重复累加次数
      if (meta.onlyInsertNew) return;
      existing.hitCount = (existing.hitCount || 1) + 1;
      existing.updatedAt = now;
      existing.mastered = false; // 再次犯错则自动恢复为待复习并重置到今日队列
      existing.reviewStage = 0;
      existing.nextReviewAt = now;
      if (meta.fullSentence) existing.fullSentence = meta.fullSentence;
    } else {
      list.unshift({
        id: `mk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        type: c.type || '表达优化',
        original: String(c.original).trim(),
        corrected: String(c.corrected).trim(),
        reason: String(c.reason || '').trim(),
        fullSentence: String(meta.fullSentence || '').trim(),
        scenarioId: meta.scenarioId || '',
        scenarioTitle: meta.scenarioTitle || '对话练习',
        hitCount: 1,
        mastered: false,
        reviewStage: 0,
        nextReviewAt: now, // 新增错题立刻进入今日艾宾浩斯待复习队列
        lastReviewedAt: null,
        reviewHistory: [],
        createdAt: now,
        updatedAt: now
      });
    }
  });

  writeJson(KEYS.MISTAKES, list.slice(0, 300));
  return list;
}

export function getDueMistakes(now = new Date()) {
  const nowMs = now.getTime();
  return getMistakes()
    .filter((m) => !m.mastered && new Date(m.nextReviewAt).getTime() <= nowMs)
    .sort((a, b) => (b.hitCount || 1) - (a.hitCount || 1));
}

export function getMistakeClusters() {
  const list = getMistakes();
  const map = new Map();
  list.forEach((m) => {
    const type = m.type || '表达优化';
    if (!map.has(type)) {
      map.set(type, {
        type,
        items: [],
        totalHits: 0,
        pendingCount: 0,
        dueCount: 0
      });
    }
    const bucket = map.get(type);
    bucket.items.push(m);
    bucket.totalHits += m.hitCount || 1;
    if (!m.mastered) {
      bucket.pendingCount += 1;
      if (new Date(m.nextReviewAt).getTime() <= Date.now()) {
        bucket.dueCount += 1;
      }
    }
  });
  return Array.from(map.values()).sort((a, b) => b.totalHits - a.totalHits);
}

/**
 * 记录一次错题“同类新题检验”结果，按艾宾浩斯 1 → 3 → 7 天推进复习间隔
 */
export function recordMistakeReviewResult(id, { passed, userSentence = '', drillPrompt = '' } = {}, now = new Date()) {
  const list = getMistakes();
  const target = list.find((m) => m.id === id);
  if (!target) return null;

  const nowIso = now.toISOString();
  target.lastReviewedAt = nowIso;
  target.updatedAt = nowIso;
  target.reviewHistory = [
    ...(target.reviewHistory || []),
    { at: nowIso, passed: Boolean(passed), userSentence, drillPrompt }
  ].slice(-10);

  if (passed) {
    const prevStage = target.reviewStage || 0;
    const daysToAdd = SRS_INTERVALS[Math.min(prevStage, SRS_INTERVALS.length - 1)];
    const nextDate = new Date(now);
    nextDate.setDate(nextDate.getDate() + daysToAdd);

    if (prevStage >= 2) {
      target.reviewStage = 3;
      target.mastered = true;
      target.nextReviewAt = nextDate.toISOString();
    } else {
      target.reviewStage = prevStage + 1;
      target.mastered = false;
      target.nextReviewAt = nextDate.toISOString();
    }
  } else {
    target.reviewStage = 0;
    target.mastered = false;
    target.nextReviewAt = nowIso; // 未通过则留在今日队列继续巩固
  }

  writeJson(KEYS.MISTAKES, list);
  recordDailyActivity('srs', now);
  return target;
}

export function seedDemoMistakes() {
  const samples = [
    {
      type: '中式英语',
      original: 'mine engineering',
      corrected: 'mining engineering',
      reason: '“采矿工程”固定专业名是 mining engineering，不能直译为 mine engineering。'
    },
    {
      type: '介词',
      original: 'responsible of',
      corrected: 'responsible for',
      reason: '表达“负责某事”固定搭配是 be responsible for + 名词/V-ing，不是 of。'
    },
    {
      type: '时态',
      original: 'look forward to hear',
      corrected: 'look forward to hearing',
      reason: 'look forward to 中的 to 是介词，后面必须接动名词（V-ing）。'
    },
    {
      type: '单复数',
      original: 'some advices',
      corrected: 'some advice',
      reason: 'advice 是不可数名词，不能在词尾加复数 -s。'
    }
  ];
  return addMistakesFromTurn(samples, {
    scenarioId: 'interview-mining-major',
    scenarioTitle: '矿业与工程专业介绍（示例）',
    onlyInsertNew: true
  });
}

export function toggleMistakeMastered(id) {
  const list = getMistakes();
  const target = list.find((m) => m.id === id);
  if (target) {
    target.mastered = !target.mastered;
    target.reviewStage = target.mastered ? 3 : 0;
    target.nextReviewAt = new Date().toISOString();
    writeJson(KEYS.MISTAKES, list);
  }
  return list;
}

export function deleteMistake(id) {
  const list = getMistakes().filter((m) => m.id !== id);
  writeJson(KEYS.MISTAKES, list);
  return list;
}

// ==================== 表达升级训练记录 & 听力跟读记录 (v2.0) ====================

export function getUpgradeRecords() {
  return readJson(KEYS.UPGRADES, []);
}

export function saveUpgradeRecord(record) {
  const list = getUpgradeRecords();
  const now = new Date();
  const entry = {
    id: `upg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    promptId: record.promptId || 'custom',
    category: record.category || 'custom',
    zhIntent: String(record.zhIntent || '').trim(),
    userDraft: String(record.userDraft || '').trim(),
    draftTier: record.draftTier || '能懂版',
    tiers: record.tiers || {},
    diffPoints: Array.isArray(record.diffPoints) ? record.diffPoints : [],
    isDemo: Boolean(record.isDemo),
    createdAt: now.toISOString()
  };
  list.unshift(entry);
  writeJson(KEYS.UPGRADES, list.slice(0, 120));
  recordDailyActivity('upgrade', now);
  return entry;
}

export function getDictationRecords() {
  return readJson(KEYS.DICTATIONS, []);
}

export function saveDictationRecord(record) {
  const list = getDictationRecords();
  const now = new Date();
  const entry = {
    id: `dic_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    itemId: record.itemId || '',
    category: record.category || 'custom',
    en: String(record.en || '').trim(),
    userInput: String(record.userInput || '').trim(),
    accuracy: Math.max(0, Math.min(100, Math.round(Number(record.accuracy) || 0))),
    typoCount: Number(record.typoCount) || 0,
    missingCount: Number(record.missingCount) || 0,
    createdAt: now.toISOString()
  };
  list.unshift(entry);
  writeJson(KEYS.DICTATIONS, list.slice(0, 200));
  recordDailyActivity('dictation', now);
  return entry;
}

// ==================== 收藏的表达本（地道短语 / 升级句 / 生词一键收藏） ====================

export function getSavedExpressions() {
  return readJson(KEYS.EXPRESSIONS, []);
}

export function isExpressionSaved(phrase) {
  if (!phrase) return false;
  const norm = String(phrase).trim().toLowerCase();
  return getSavedExpressions().some((item) => item.phrase.trim().toLowerCase() === norm);
}

export function toggleSaveExpression(exprObj) {
  if (!exprObj || !exprObj.phrase) return { saved: false, list: getSavedExpressions() };
  const norm = String(exprObj.phrase).trim().toLowerCase();
  const list = getSavedExpressions();
  const idx = list.findIndex((item) => item.phrase.trim().toLowerCase() === norm);

  if (idx !== -1) {
    list.splice(idx, 1);
    writeJson(KEYS.EXPRESSIONS, list);
    return { saved: false, list };
  }

  const entry = {
    id: `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    phrase: String(exprObj.phrase).trim(),
    phonetic: String(exprObj.phonetic || '').trim(),
    meaning: String(exprObj.meaning || '').trim(),
    example: String(exprObj.example || '').trim(),
    scenarioTitle: String(exprObj.scenarioTitle || '精选收藏').trim(),
    tier: String(exprObj.tier || '').trim(),
    sourceType: String(exprObj.sourceType || 'chat').trim(),
    createdAt: new Date().toISOString()
  };
  list.unshift(entry);
  writeJson(KEYS.EXPRESSIONS, list.slice(0, 400));
  return { saved: true, list };
}

export function deleteSavedExpression(id) {
  const list = getSavedExpressions().filter((e) => e.id !== id);
  writeJson(KEYS.EXPRESSIONS, list);
  return list;
}

// ==================== 历史练习会话与复盘记录 ====================

export function getSessions() {
  return readJson(KEYS.SESSIONS, []);
}

export function getSessionById(id) {
  return getSessions().find((s) => s.id === id) || null;
}

export function saveCompletedSession({
  id,
  scenario,
  difficulty,
  messages,
  review,
  isDemo = false
}) {
  const list = getSessions();
  const sessionId = id || `sess_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const now = new Date();
  const userTurns = (messages || []).filter((m) => m.role === 'user');
  const wordCount = userTurns.reduce(
    (sum, m) => sum + String(m.content || '').trim().split(/\s+/).filter(Boolean).length,
    0
  );

  const record = {
    id: sessionId,
    scenarioId: scenario.id,
    scenarioTitle: scenario.title,
    scenarioIcon: scenario.icon || '💬',
    category: scenario.category,
    difficulty,
    isDemo,
    turnCount: userTurns.length,
    wordCount,
    overallScore: review.overallScore || 80,
    dimensions: review.dimensions || {
      fluency: 80,
      accuracy: 80,
      vocabulary: 80,
      interaction: 80
    },
    messages,
    review,
    createdAt: now.toISOString()
  };

  // 若同一场会话重新生成复盘则更新覆盖，否则插入最前
  const existingIdx = list.findIndex((s) => s.id === sessionId);
  if (existingIdx !== -1) {
    list[existingIdx] = record;
  } else {
    list.unshift(record);
  }

  writeJson(KEYS.SESSIONS, list.slice(0, 120));
  recordDailyActivity('chat', now);

  // 确保复盘中新补充提炼的典型错句也同步收入错题本（已按轮收录过的错句不重复累加次数）
  if (Array.isArray(review?.typicalMistakes)) {
    addMistakesFromTurn(
      review.typicalMistakes.map((tm) => ({
        type: tm.type,
        original: tm.wrong,
        corrected: tm.right,
        reason: tm.explanation
      })),
      { scenarioId: scenario.id, scenarioTitle: scenario.title, onlyInsertNew: true }
    );
  }

  return record;
}

export function deleteSession(id) {
  const list = getSessions().filter((s) => s.id !== id);
  writeJson(KEYS.SESSIONS, list);
  return list;
}

// ==================== 自定义场景（供配置 Key 后的进阶练习） ====================

export function getCustomScenarios() {
  return readJson(KEYS.CUSTOM_SCENARIOS, []);
}

export function addCustomScenario({ title, category = 'interview', roleName, roleTitle, openingEn, openingZh, goal }) {
  const list = getCustomScenarios();
  const item = {
    id: `custom_${Date.now()}`,
    isCustom: true,
    category,
    title: String(title || '自定义场景').trim(),
    titleEn: 'Custom Roleplay Scenario',
    icon: category === 'interview' ? '🎯' : '🌟',
    difficulty: 'normal',
    roleName: String(roleName || 'Alex Taylor').trim(),
    roleTitle: String(roleTitle || '对话伙伴').trim(),
    targetTurns: 5,
    goals: [
      String(goal || '围绕目标话题顺畅完成至少 5 轮连贯英文互动').trim(),
      '尽可能使用完整自然的句子并留意时态与介词准确度',
      '尝试主动向对方追问至少 1 个相关问题'
    ],
    opening: {
      en: String(openingEn || "Hi there! Glad we could connect today. Let's get started—how can I help you, or would you like to introduce your situation first?").trim(),
      zh: String(openingZh || '你好！很高兴今天能交流。我们开始吧——有什么我可以帮你的，或者你先介绍一下具体情况？').trim()
    },
    keyPhrases: [],
    demoFlow: [
      {
        replyEn: "Got it, thanks for explaining! Could you share a bit more detail about what you're hoping to achieve?",
        replyZh: "明白了，谢谢你的说明！你能再具体讲讲你希望达成的目标吗？",
        sampleBetter: {
          text: "Thanks for taking the time today! Let me briefly walk you through my current situation.",
          reason: "礼貌自然的万能开场过渡句。"
        }
      }
    ]
  };
  list.unshift(item);
  writeJson(KEYS.CUSTOM_SCENARIOS, list.slice(0, 30));
  return item;
}

export function deleteCustomScenario(id) {
  const list = getCustomScenarios().filter((c) => c.id !== id);
  writeJson(KEYS.CUSTOM_SCENARIOS, list);
  return list;
}

// ==================== 打卡统计与学习趋势聚合 ====================

function formatLocalDay(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function recordDailyActivity(type = 'chat', now = new Date()) {
  const meta = readJson(KEYS.META, { streakDays: 0, lastPracticeDay: '', activityLog: {} });
  const todayStr = formatLocalDay(now);
  const log = { ...(meta.activityLog || {}) };
  log[todayStr] = (Number(log[todayStr]) || 0) + 1;
  meta.activityLog = log;

  if (meta.lastPracticeDay !== todayStr) {
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = formatLocalDay(yesterday);
    if (meta.lastPracticeDay === yesterdayStr) {
      meta.streakDays = (meta.streakDays || 0) + 1;
    } else {
      meta.streakDays = 1;
    }
    meta.lastPracticeDay = todayStr;
  }

  writeJson(KEYS.META, meta);
  return meta;
}

function getMondayOfCurrentWeek(now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = d.getDay(); // 0=周日, 1=周一
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

export function getLearningStats() {
  const now = new Date();
  const sessions = getSessions();
  const mistakes = getMistakes();
  const expressions = getSavedExpressions();
  const upgrades = getUpgradeRecords();
  const dictations = getDictationRecords();
  const settings = getSettings();
  const meta = readJson(KEYS.META, { streakDays: 0, lastPracticeDay: '', activityLog: {} });
  const activityLog = meta.activityLog || {};

  const totalSessions = sessions.length;
  const totalTurns = sessions.reduce((acc, s) => acc + (s.turnCount || 0), 0);
  const totalWords = sessions.reduce((acc, s) => acc + (s.wordCount || 0), 0);
  const avgScore = totalSessions
    ? Math.round(sessions.reduce((acc, s) => acc + (s.overallScore || 0), 0) / totalSessions)
    : 0;

  const completedScenarioIds = Array.from(new Set(sessions.map((s) => s.scenarioId)));

  // 按时间正序取最近 12 次练习用于绘制趋势折线图
  const chronological = [...sessions].reverse().slice(-12);
  const trendPoints = chronological.map((s, index) => ({
    index: index + 1,
    id: s.id,
    label: s.scenarioTitle.slice(0, 4),
    fullTitle: s.scenarioTitle,
    date: s.createdAt,
    overall: s.overallScore || 80,
    fluency: s.dimensions?.fluency || 80,
    accuracy: s.dimensions?.accuracy || 80,
    vocabulary: s.dimensions?.vocabulary || 80,
    interaction: s.dimensions?.interaction || 80
  }));

  // 四维能力雷达均值 & 最近一次对比
  const radarAverages = totalSessions
    ? {
        fluency: Math.round(sessions.reduce((a, s) => a + (s.dimensions?.fluency || 80), 0) / totalSessions),
        accuracy: Math.round(sessions.reduce((a, s) => a + (s.dimensions?.accuracy || 80), 0) / totalSessions),
        vocabulary: Math.round(sessions.reduce((a, s) => a + (s.dimensions?.vocabulary || 80), 0) / totalSessions),
        interaction: Math.round(sessions.reduce((a, s) => a + (s.dimensions?.interaction || 80), 0) / totalSessions)
      }
    : { fluency: 0, accuracy: 0, vocabulary: 0, interaction: 0 };

  const latestRadar = totalSessions
    ? {
        fluency: sessions[0].dimensions?.fluency || 80,
        accuracy: sessions[0].dimensions?.accuracy || 80,
        vocabulary: sessions[0].dimensions?.vocabulary || 80,
        interaction: sessions[0].dimensions?.interaction || 80
      }
    : null;

  // 错误类型趋势（取最近最多 8 场）
  const recent8 = [...sessions].reverse().slice(-8);
  const errorTrend = recent8.map((s, idx) => {
    const counts = {};
    (s.review?.errorBreakdown || []).forEach((eb) => {
      counts[eb.type] = (counts[eb.type] || 0) + (Number(eb.count) || 0);
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return {
      label: s.scenarioTitle.slice(0, 3) || `#${idx + 1}`,
      counts,
      total
    };
  });

  let errorTrendSummary = '完成 2 场以上对话后，将自动分析你的错误类型下降趋势。';
  if (errorTrend.length >= 2) {
    const mid = Math.floor(errorTrend.length / 2);
    const earlyAvg = errorTrend.slice(0, mid).reduce((a, b) => a + b.total, 0) / mid;
    const lateAvg = errorTrend.slice(mid).reduce((a, b) => a + b.total, 0) / (errorTrend.length - mid);
    if (lateAvg < earlyAvg) {
      errorTrendSummary = `📉 进步明显！近期场均错误 ${lateAvg.toFixed(1)} 处，低于前期 ${earlyAvg.toFixed(1)} 处。`;
    } else if (lateAvg === earlyAvg) {
      errorTrendSummary = `➡️ 场均错误稳定在 ${lateAvg.toFixed(1)} 处，去错题本做同类新题检验可加速清零！`;
    } else {
      errorTrendSummary = `📌 近期挑战更难场景，场均检出 ${lateAvg.toFixed(1)} 处新问题，正好集中突破。`;
    }
  }

  // 最近 7 天活跃打卡条
  const dayNames = ['日', '一', '二', '三', '四', '五', '六'];
  const last7Days = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(now);
    d.setDate(d.getDate() - offset);
    const key = formatLocalDay(d);
    const count = Number(activityLog[key]) || 0;
    last7Days.push({
      date: key,
      label: offset === 0 ? '今天' : `周${dayNames[d.getDay()]}`,
      count,
      active: count > 0
    });
  }

  // 本周目标完成数（本周一至今累计）
  const monday = getMondayOfCurrentWeek(now);
  let weeklyCompleted = 0;
  Object.entries(activityLog).forEach(([dayKey, cnt]) => {
    const d = new Date(`${dayKey}T00:00:00`);
    if (d >= monday && d <= now) {
      weeklyCompleted += Number(cnt) || 0;
    }
  });
  // 兼容旧版没有 activityLog 的已保存会话
  if (weeklyCompleted === 0 && sessions.length > 0) {
    weeklyCompleted = sessions.filter((s) => new Date(s.createdAt) >= monday).length;
  }

  const weeklyGoal = Math.max(1, Number(settings.weeklyGoal) || 5);
  const weeklyProgressPct = Math.min(100, Math.round((weeklyCompleted / weeklyGoal) * 100));

  // 错题本高频分类汇总
  const errorTypeCounts = {};
  mistakes.forEach((m) => {
    const t = m.type || '表达优化';
    errorTypeCounts[t] = (errorTypeCounts[t] || 0) + (m.hitCount || 1);
  });
  const topErrorTypes = Object.entries(errorTypeCounts)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count);

  const dueMistakeCount = mistakes.filter(
    (m) => !m.mastered && new Date(m.nextReviewAt).getTime() <= now.getTime()
  ).length;

  const avgDictationAccuracy = dictations.length
    ? Math.round(dictations.reduce((a, d) => a + (d.accuracy || 0), 0) / dictations.length)
    : 0;

  return {
    totalSessions,
    totalTurns,
    totalWords,
    avgScore,
    streakDays: meta.streakDays || (totalSessions > 0 || upgrades.length > 0 || dictations.length > 0 ? 1 : 0),
    weeklyGoal,
    weeklyCompleted,
    weeklyProgressPct,
    last7Days,
    completedScenarioIds,
    trendPoints,
    radarAverages,
    latestRadar,
    errorTrend,
    errorTrendSummary,
    mistakeCount: mistakes.length,
    unmasteredMistakeCount: mistakes.filter((m) => !m.mastered).length,
    dueMistakeCount,
    expressionCount: expressions.length,
    upgradeCount: upgrades.length,
    dictationCount: dictations.length,
    avgDictationAccuracy,
    topErrorTypes
  };
}

// ==================== 数据导出 / 导入 / 清空 ====================

export function exportAllData() {
  return JSON.stringify(
    {
      app: 'SealSpeak-English-Coach',
      version: 2,
      exportedAt: new Date().toISOString(),
      sessions: getSessions(),
      mistakes: getMistakes(),
      expressions: getSavedExpressions(),
      customScenarios: getCustomScenarios(),
      upgrades: getUpgradeRecords(),
      dictations: getDictationRecords(),
      meta: readJson(KEYS.META, {})
    },
    null,
    2
  );
}

export function importAllData(jsonString) {
  const data = JSON.parse(jsonString);
  if (!data || typeof data !== 'object') {
    throw new Error('无效的备份文件格式');
  }
  if (Array.isArray(data.sessions)) writeJson(KEYS.SESSIONS, data.sessions);
  if (Array.isArray(data.mistakes)) writeJson(KEYS.MISTAKES, data.mistakes);
  if (Array.isArray(data.expressions)) writeJson(KEYS.EXPRESSIONS, data.expressions);
  if (Array.isArray(data.customScenarios)) writeJson(KEYS.CUSTOM_SCENARIOS, data.customScenarios);
  if (Array.isArray(data.upgrades)) writeJson(KEYS.UPGRADES, data.upgrades);
  if (Array.isArray(data.dictations)) writeJson(KEYS.DICTATIONS, data.dictations);
  if (data.meta && typeof data.meta === 'object') writeJson(KEYS.META, data.meta);
  return true;
}

export function clearPracticeRecords({ keepApiKey = true } = {}) {
  getStore().removeItem(KEYS.SESSIONS);
  getStore().removeItem(KEYS.MISTAKES);
  getStore().removeItem(KEYS.EXPRESSIONS);
  getStore().removeItem(KEYS.CUSTOM_SCENARIOS);
  getStore().removeItem(KEYS.META);
  getStore().removeItem(KEYS.UPGRADES);
  getStore().removeItem(KEYS.DICTATIONS);
  if (!keepApiKey) {
    getStore().removeItem(KEYS.SETTINGS);
  }
}
