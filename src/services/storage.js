// 纯本地浏览器持久化层（localStorage，零数据上传）
// 管理：用户设置 & API Key、历史练习与复盘记录、自动错题本、收藏表达本、连续打卡与分数趋势

const KEYS = {
  SETTINGS: 'sealspeak_v1_settings',
  SESSIONS: 'sealspeak_v1_sessions',
  MISTAKES: 'sealspeak_v1_mistakes',
  EXPRESSIONS: 'sealspeak_v1_expressions',
  CUSTOM_SCENARIOS: 'sealspeak_v1_custom_scenarios',
  META: 'sealspeak_v1_meta'
};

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
  defaultDifficulty: 'normal'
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

// ==================== 错题本（自动收集 + 去重累计频次 + 掌握标记） ====================

export function getMistakes() {
  return readJson(KEYS.MISTAKES, []);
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
      existing.mastered = false; // 再次犯错则自动恢复为待复习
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
        createdAt: now,
        updatedAt: now
      });
    }
  });

  writeJson(KEYS.MISTAKES, list.slice(0, 300));
  return list;
}

export function toggleMistakeMastered(id) {
  const list = getMistakes();
  const target = list.find((m) => m.id === id);
  if (target) {
    target.mastered = !target.mastered;
    writeJson(KEYS.MISTAKES, list);
  }
  return list;
}

export function deleteMistake(id) {
  const list = getMistakes().filter((m) => m.id !== id);
  writeJson(KEYS.MISTAKES, list);
  return list;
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
  updateStreakOnPractice(now);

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

function updateStreakOnPractice(now = new Date()) {
  const meta = readJson(KEYS.META, { streakDays: 0, lastPracticeDay: '' });
  const todayStr = formatLocalDay(now);
  if (meta.lastPracticeDay === todayStr) return meta;

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = formatLocalDay(yesterday);

  if (meta.lastPracticeDay === yesterdayStr) {
    meta.streakDays = (meta.streakDays || 0) + 1;
  } else {
    meta.streakDays = 1;
  }
  meta.lastPracticeDay = todayStr;
  writeJson(KEYS.META, meta);
  return meta;
}

export function getLearningStats() {
  const sessions = getSessions();
  const mistakes = getMistakes();
  const expressions = getSavedExpressions();
  const meta = readJson(KEYS.META, { streakDays: 0, lastPracticeDay: '' });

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

  // 错题本高频分类汇总
  const errorTypeCounts = {};
  mistakes.forEach((m) => {
    const t = m.type || '表达优化';
    errorTypeCounts[t] = (errorTypeCounts[t] || 0) + (m.hitCount || 1);
  });
  const topErrorTypes = Object.entries(errorTypeCounts)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count);

  return {
    totalSessions,
    totalTurns,
    totalWords,
    avgScore,
    streakDays: meta.streakDays || (totalSessions > 0 ? 1 : 0),
    completedScenarioIds,
    trendPoints,
    mistakeCount: mistakes.length,
    unmasteredMistakeCount: mistakes.filter((m) => !m.mastered).length,
    expressionCount: expressions.length,
    topErrorTypes
  };
}

// ==================== 数据导出 / 导入 / 清空 ====================

export function exportAllData() {
  return JSON.stringify(
    {
      app: 'SealSpeak-English-Coach',
      version: 1,
      exportedAt: new Date().toISOString(),
      sessions: getSessions(),
      mistakes: getMistakes(),
      expressions: getSavedExpressions(),
      customScenarios: getCustomScenarios(),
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
  if (data.meta && typeof data.meta === 'object') writeJson(KEYS.META, data.meta);
  return true;
}

export function clearPracticeRecords({ keepApiKey = true } = {}) {
  getStore().removeItem(KEYS.SESSIONS);
  getStore().removeItem(KEYS.MISTAKES);
  getStore().removeItem(KEYS.EXPRESSIONS);
  getStore().removeItem(KEYS.CUSTOM_SCENARIOS);
  getStore().removeItem(KEYS.META);
  if (!keepApiKey) {
    getStore().removeItem(KEYS.SETTINGS);
  }
}
