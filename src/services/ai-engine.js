// 多预置双协议 AI 引擎（默认 DeepSeek 国内直连 + 通义千问 + Gemini + OpenAI + 自定义兼容接口）
// 包含深度打磨的口语教练提示词、中文精准错误诊断与多层 JSON 容错解析

import { SCENARIOS } from '../data/scenarios.js';
import {
  evaluateExpressionUpgradeLocally,
  pickNewDrillForMistake,
  evaluateMistakeDrillLocally
} from '../data/training-bank.js';
import {
  analyzeUserAnswerLocally,
  buildLocalSessionReview,
  generateDemoTurnResponse,
  getLocalTurnHints
} from './demo-engine.js';

export const AI_PRESET_ORDER = ['deepseek', 'qwen', 'gemini', 'openai', 'custom'];

export const AI_PROVIDER_PRESETS = {
  deepseek: {
    id: 'deepseek',
    shortLabel: 'DeepSeek (推荐)',
    name: 'DeepSeek 官方接口（国内直连 · 推荐默认）',
    protocol: 'openai',
    baseUrl: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-chat',
    suggestedModels: ['deepseek-chat', 'deepseek-reasoner'],
    placeholderKey: 'sk-...',
    helpTip: '国内网络无需代理直连，性价比极高。前往 platform.deepseek.com 创建 API Key 粘贴即可。'
  },
  qwen: {
    id: 'qwen',
    shortLabel: '通义千问',
    name: '阿里云百炼 · 通义千问（国内直连）',
    protocol: 'openai',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    defaultModel: 'qwen-plus',
    suggestedModels: ['qwen-plus', 'qwen-turbo', 'qwen-max'],
    placeholderKey: 'sk-...',
    helpTip: '国内网络直连可用。前往阿里云百炼控制台 bailian.console.aliyun.com 获取 API Key。'
  },
  gemini: {
    id: 'gemini',
    shortLabel: 'Gemini',
    name: 'Google Gemini API（有免费额度）',
    protocol: 'gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    defaultModel: 'gemini-2.5-flash',
    suggestedModels: ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.0-flash'],
    placeholderKey: 'AIzaSy...',
    helpTip: '前往 aistudio.google.com/app/apikey 可免费创建 Key（大陆网络直连需开启常规网络代理）。'
  },
  openai: {
    id: 'openai',
    shortLabel: 'OpenAI',
    name: 'OpenAI 官方接口',
    protocol: 'openai',
    baseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    suggestedModels: ['gpt-4o-mini', 'gpt-4o'],
    placeholderKey: 'sk-...',
    helpTip: '使用 OpenAI 官方 Key（大陆网络访问需网络代理）。'
  },
  custom: {
    id: 'custom',
    shortLabel: '自定义兼容',
    name: '自定义 OpenAI 兼容接口（硅基流动 / Moonshot / OpenRouter 等）',
    protocol: 'openai',
    baseUrl: 'https://api.siliconflow.cn/v1',
    defaultModel: 'Qwen/Qwen2.5-72B-Instruct',
    suggestedModels: [
      'Qwen/Qwen2.5-72B-Instruct',
      'deepseek-ai/DeepSeek-V3',
      'moonshot-v1-8k',
      'google/gemini-2.5-flash'
    ],
    placeholderKey: 'sk-...',
    helpTip: '支持任何兼容 /v1/chat/completions 协议的服务商，可自由修改下方接口地址与模型名称。',
    quickVendors: [
      { label: '硅基流动 SiliconFlow', baseUrl: 'https://api.siliconflow.cn/v1', model: 'Qwen/Qwen2.5-72B-Instruct' },
      { label: 'Moonshot (Kimi)', baseUrl: 'https://api.moonshot.cn/v1', model: 'moonshot-v1-8k' },
      { label: 'OpenRouter', baseUrl: 'https://openrouter.ai/api/v1', model: 'google/gemini-2.5-flash' }
    ]
  }
};

export function getPresetMeta(presetId) {
  return AI_PROVIDER_PRESETS[presetId] || AI_PROVIDER_PRESETS.deepseek;
}

/**
 * 判断当前配置是否具备有效 AI API Key（未填 Key 或显式开启演示模式则走演示模式）
 */
export function isLiveAiConfigured(settings) {
  if (!settings || settings.mode === 'demo') return false;
  const key = String(settings.apiKey || '').trim();
  return key.length >= 8;
}

/**
 * 规范化 OpenAI 兼容接口地址，自动补齐 /chat/completions
 */
export function normalizeOpenAiEndpoint(rawBaseUrl) {
  let url = String(rawBaseUrl || 'https://api.deepseek.com/v1').trim();
  if (!url) url = 'https://api.deepseek.com/v1';
  url = url.replace(/\/+$/, '');
  if (url.endsWith('/chat/completions')) return url;
  try {
    const parsed = new URL(url);
    if (!parsed.pathname || parsed.pathname === '/') {
      return `${url}/v1/chat/completions`;
    }
  } catch {
    // ignore URL parse error, fall through
  }
  return `${url}/chat/completions`;
}

/**
 * 规范化 Gemini API 地址
 */
export function normalizeGeminiEndpoint(rawBaseUrl, model) {
  let base = String(rawBaseUrl || 'https://generativelanguage.googleapis.com/v1beta').trim();
  if (!base) base = 'https://generativelanguage.googleapis.com/v1beta';
  base = base.replace(/\/+$/, '');
  const cleanModel = String(model || 'gemini-2.5-flash').trim().replace(/^models\//, '');
  if (base.includes(':generateContent')) return base;
  if (base.endsWith(`/models/${cleanModel}`)) {
    return `${base}:generateContent`;
  }
  if (base.endsWith('/models')) {
    return `${base}/${cleanModel}:generateContent`;
  }
  if (!/\/v1(beta)?$/i.test(base)) {
    try {
      const parsed = new URL(base);
      if (!parsed.pathname || parsed.pathname === '/') {
        base = `${base}/v1beta`;
      }
    } catch {
      // fall through
    }
  }
  return `${base}/models/${cleanModel}:generateContent`;
}

/**
 * 多层强容错 JSON 解析器（支持剥离 <think> 思考块、Markdown 代码块、提取平衡大括号、修复尾逗号与未转义换行）
 */
export function parseRobustJson(rawText) {
  if (!rawText || typeof rawText !== 'string') return null;

  let cleaned = rawText.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    // continue
  }

  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch && fenceMatch[1]) {
    try {
      return JSON.parse(fenceMatch[1].trim());
    } catch {
      cleaned = fenceMatch[1].trim();
    }
  }

  const extracted = extractOutermostJsonObject(cleaned);
  if (extracted) {
    try {
      return JSON.parse(extracted);
    } catch {
      const repaired = repairCommonJsonGlitches(extracted);
      try {
        return JSON.parse(repaired);
      } catch {
        return null;
      }
    }
  }

  return null;
}

function extractOutermostJsonObject(str) {
  const start = str.indexOf('{');
  if (start === -1) return null;

  let depth = 0;
  let inString = false;
  let escape = false;

  for (let i = start; i < str.length; i++) {
    const ch = str[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (ch === '\\' && inString) {
      escape = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (!inString) {
      if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 0) {
          return str.slice(start, i + 1);
        }
      }
    }
  }
  return null;
}

function repairCommonJsonGlitches(jsonStr) {
  let out = '';
  let inString = false;
  let escape = false;

  for (let i = 0; i < jsonStr.length; i++) {
    const ch = jsonStr[i];
    if (escape) {
      out += ch;
      escape = false;
      continue;
    }
    if (ch === '\\' && inString) {
      out += ch;
      escape = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      out += ch;
      continue;
    }
    if (inString && (ch === '\n' || ch === '\r')) {
      out += ' ';
      continue;
    }
    out += ch;
  }

  return out.replace(/,\s*([}\]])/g, '$1');
}

/**
 * 将 HTTP 状态码与服务端原始报错翻译为直白清晰的中文原因诊断：
 * 明确区分：Key 无效 / 余额不足 / 模型不存在 / 频率限流 / 网络问题
 */
export function formatFriendlyApiError(status, errBody, label = 'AI 接口') {
  let detail = '';
  let code = '';
  try {
    const parsed = JSON.parse(errBody);
    detail = parsed?.error?.message || parsed?.message || '';
    code = parsed?.error?.code || parsed?.error?.type || parsed?.code || '';
  } catch {
    detail = String(errBody || '').slice(0, 160);
  }
  const combined = `${code} ${detail}`.toLowerCase();

  // 1. 余额不足 / 欠费 / 配额耗尽（DeepSeek 典型返回 402 Insufficient Balance，OpenAI/百炼常在 402/429/403 带 quota/balance/arrearage）
  if (
    status === 402 ||
    /insufficient_quota|insufficient balance|balance|arrearage|billing|credit|quota exceeded/i.test(combined)
  ) {
    return `余额不足或免费额度已用完（HTTP ${status}）：请前往 ${label} 平台控制台检查账户余额/充值，或切换其他预置接口。${
      detail ? `（原始说明：${detail}）` : ''
    }`;
  }

  // 2. API Key 无效或未授权
  if (
    status === 401 ||
    status === 403 ||
    /invalid_api_key|api_key_invalid|authentication|unauthorized|invalid key|incorrect api key/i.test(combined)
  ) {
    return `API Key 无效或未授权（HTTP ${status}）：请检查填写的 Key 是否复制完整、有无多余空格，并确认该 Key 属于当前所选的「${label}」平台。${
      detail ? `（原始说明：${detail}）` : ''
    }`;
  }

  // 3. 模型不存在或接口地址错误
  if (
    status === 404 ||
    /model_not_found|model not exist|does not exist|unknown model|not supported model/i.test(combined)
  ) {
    return `模型不存在或接口地址有误（HTTP ${status}）：请检查「模型名称」与「接口地址」是否拼写正确，可点击输入框下方的推荐模型一键填入。${
      detail ? `（原始说明：${detail}）` : ''
    }`;
  }

  // 4. 请求频率限流
  if (status === 429) {
    return `请求过于频繁触发限流（HTTP 429）：请稍等 5~10 秒后再试。${detail ? `（${detail}）` : ''}`;
  }

  // 5. 服务端繁忙或网关错误
  if (status >= 500) {
    return `${label} 服务端暂时繁忙或网络网关异常（HTTP ${status}）：请稍后重试。`;
  }

  return `${label} 调用失败（HTTP ${status}）${detail ? `：${detail}` : '，请检查接口配置。'}`;
}

/**
 * 底层统一 LLM 请求调度（自动根据预置选择 Gemini 协议或 OpenAI 兼容协议）
 */
async function callLlmJson({ settings, systemPrompt, userPrompt, temperature = 0.65, timeoutMs = 45000 }) {
  const presetId = settings.preset || settings.provider || 'deepseek';
  const presetMeta = getPresetMeta(presetId);
  const protocol = settings.protocol || presetMeta.protocol || 'openai';
  const apiKey = String(settings.apiKey || '').trim();
  const model = String(settings.model || '').trim() || presetMeta.defaultModel;
  const label = presetMeta.shortLabel || 'AI 接口';

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    if (protocol === 'gemini') {
      const endpoint = normalizeGeminiEndpoint(settings.baseUrl, model);
      const urlWithKey = `${endpoint}${endpoint.includes('?') ? '&' : '?'}key=${encodeURIComponent(apiKey)}`;

      const makeBody = (useJsonMime) => ({
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: userPrompt }]
          }
        ],
        generationConfig: {
          temperature,
          ...(useJsonMime ? { responseMimeType: 'application/json' } : {})
        }
      });

      let resp = await fetch(urlWithKey, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(makeBody(true)),
        signal: controller.signal
      });

      if (resp.status === 400) {
        const retryResp = await fetch(urlWithKey, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(makeBody(false)),
          signal: controller.signal
        });
        if (retryResp.ok) resp = retryResp;
      }

      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        throw new Error(formatFriendlyApiError(resp.status, errText, label));
      }

      const data = await resp.json();
      const rawText =
        data?.candidates?.[0]?.content?.parts
          ?.map((p) => p.text || '')
          .join('\n')
          .trim() || '';
      if (!rawText) {
        throw new Error('AI 返回内容为空，请重试或检查模型名是否正确。');
      }
      return rawText;
    } else {
      // OpenAI 兼容协议（DeepSeek / 通义千问 / OpenAI / 自定义）
      const endpoint = normalizeOpenAiEndpoint(settings.baseUrl);
      const isReasonerModel = /reasoner|r1/i.test(model);
      const makeBody = (useJsonFormat) => ({
        model,
        ...(isReasonerModel ? {} : { temperature }),
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        ...(useJsonFormat && !isReasonerModel ? { response_format: { type: 'json_object' } } : {})
      });

      let resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify(makeBody(true)),
        signal: controller.signal
      });

      if (resp.status === 400) {
        const retryResp = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`
          },
          body: JSON.stringify(makeBody(false)),
          signal: controller.signal
        });
        if (retryResp.ok) resp = retryResp;
      }

      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        throw new Error(formatFriendlyApiError(resp.status, errText, label));
      }

      const data = await resp.json();
      const rawText = String(data?.choices?.[0]?.message?.content || '').trim();
      if (!rawText) {
        throw new Error('AI 接口返回内容为空，请检查模型名称是否支持文本对话。');
      }
      return rawText;
    }
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('网络问题（请求超时超过45秒）：请检查当前网络连接是否通畅，或切换国内直连的 DeepSeek / 通义千问预置。');
    }
    if (err instanceof TypeError || /failed to fetch|networkerror|load failed/i.test(String(err.message))) {
      const needProxyHint =
        presetId === 'gemini' || presetId === 'openai'
          ? '（提示：国内网络直连 Gemini / OpenAI 通常受限，推荐优先选用 DeepSeek 或通义千问预置）'
          : '（请检查手机/电脑网络是否在线，以及接口地址是否正确）';
      throw new Error(`网络问题：无法连接到 ${label} 接口服务器${needProxyHint}。`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * 从尚未接收完整的流式 JSON 文本中实时提取指定字符串字段（例如 "reply"）的增量内容
 * 会自动剥离已闭合 <think>...</think> 块；若存在未闭合 <think> 则静默返回空串绝不泄露推理过程
 */
export function extractPartialJsonString(rawText, fieldName = 'reply') {
  if (!rawText || typeof rawText !== 'string') {
    return { text: '', done: false };
  }

  let cleaned = rawText.replace(/<think>[\s\S]*?<\/think>/gi, '');
  // 存在尚未闭合的 <think> 标签时等待思考结束
  if (/<think>/i.test(cleaned)) {
    return { text: '', done: false };
  }

  const keyRegex = new RegExp(`"${fieldName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"\\s*:\\s*"`);
  const match = cleaned.match(keyRegex);
  if (!match) {
    return { text: '', done: false };
  }

  let idx = match.index + match[0].length;
  let out = '';
  let done = false;

  while (idx < cleaned.length) {
    const ch = cleaned[idx];
    if (ch === '\\') {
      if (idx + 1 >= cleaned.length) break; // 转义序列跨 chunk 暂止，等下一帧
      const next = cleaned[idx + 1];
      if (next === '"' || next === '\\' || next === '/') {
        out += next;
        idx += 2;
      } else if (next === 'n') {
        out += '\n';
        idx += 2;
      } else if (next === 'r') {
        out += '\r';
        idx += 2;
      } else if (next === 't') {
        out += '\t';
        idx += 2;
      } else if (next === 'u') {
        if (idx + 5 >= cleaned.length) break; // \uXXXX 跨 chunk 暂止
        const hex = cleaned.slice(idx + 2, idx + 6);
        const code = parseInt(hex, 16);
        if (Number.isFinite(code)) {
          out += String.fromCharCode(code);
          idx += 6;
        } else {
          idx += 2;
        }
      } else {
        out += next;
        idx += 2;
      }
      continue;
    }
    if (ch === '"') {
      done = true;
      break;
    }
    out += ch;
    idx += 1;
  }

  return { text: out, done };
}

/**
 * 底层流式 LLM 请求调度（OpenAI 兼容接口使用真 SSE 逐 token 推送；Gemini 或不支持 SSE 时平滑回退）
 */
async function callLlmJsonStream({
  settings,
  systemPrompt,
  userPrompt,
  temperature = 0.65,
  timeoutMs = 50000,
  onPartialRaw,
  signal
}) {
  const presetId = settings.preset || settings.provider || 'deepseek';
  const presetMeta = getPresetMeta(presetId);
  const protocol = settings.protocol || presetMeta.protocol || 'openai';

  // Gemini 暂走常规请求，交由前端流式打字机逐字生长呈现
  if (protocol === 'gemini' || typeof ReadableStream === 'undefined') {
    const full = await callLlmJson({ settings, systemPrompt, userPrompt, temperature, timeoutMs });
    return { rawText: full, usedRealStream: false };
  }

  const apiKey = String(settings.apiKey || '').trim();
  const model = String(settings.model || '').trim() || presetMeta.defaultModel;
  const label = presetMeta.shortLabel || 'AI 接口';
  const endpoint = normalizeOpenAiEndpoint(settings.baseUrl);
  const isReasonerModel = /reasoner|r1/i.test(model);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const onExternalAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', onExternalAbort, { once: true });
  }

  try {
    const makeBody = (useJsonFormat) => ({
      model,
      stream: true,
      ...(isReasonerModel ? {} : { temperature }),
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      ...(useJsonFormat && !isReasonerModel ? { response_format: { type: 'json_object' } } : {})
    });

    let resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(makeBody(true)),
      signal: controller.signal
    });

    if (resp.status === 400) {
      const retryResp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify(makeBody(false)),
        signal: controller.signal
      });
      if (retryResp.ok) resp = retryResp;
    }

    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw new Error(formatFriendlyApiError(resp.status, errText, label));
    }

    const contentType = String(resp.headers.get('content-type') || '').toLowerCase();
    // 某些兼容服务商即使传 stream:true 仍返回普通 JSON，兼容直接读取
    if (!contentType.includes('text/event-stream') || !resp.body?.getReader) {
      const data = await resp.json();
      const rawText = String(data?.choices?.[0]?.message?.content || '').trim();
      if (!rawText) throw new Error('AI 接口返回内容为空，请检查模型名称是否支持文本对话。');
      return { rawText, usedRealStream: false };
    }

    const reader = resp.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let sseBuffer = '';
    let accumulated = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      sseBuffer += decoder.decode(value, { stream: true });

      const lines = sseBuffer.split(/\r?\n/);
      sseBuffer = lines.pop() || '';

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || !line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (payload === '[DONE]') continue;
        try {
          const parsed = JSON.parse(payload);
          const delta = parsed?.choices?.[0]?.delta?.content;
          if (typeof delta === 'string' && delta.length > 0) {
            accumulated += delta;
            if (onPartialRaw) onPartialRaw(accumulated);
          }
        } catch {
          // 忽略偶发的心跳或残片行
        }
      }
    }

    if (!accumulated.trim()) {
      throw new Error('AI 流式返回内容为空，请重试。');
    }
    return { rawText: accumulated.trim(), usedRealStream: true };
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('网络问题（请求超时或已取消）：请检查当前网络连接是否通畅。');
    }
    if (err instanceof TypeError || /failed to fetch|networkerror|load failed/i.test(String(err.message))) {
      const needProxyHint =
        presetId === 'gemini' || presetId === 'openai'
          ? '（提示：国内网络直连 Gemini / OpenAI 通常受限，推荐优先选用 DeepSeek 或通义千问预置）'
          : '（请检查手机/电脑网络是否在线，以及接口地址是否正确）';
      throw new Error(`网络问题：无法连接到 ${label} 接口服务器${needProxyHint}。`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', onExternalAbort);
  }
}

// ==================== 深度打磨的核心 System Prompts ====================

function buildTurnSystemPrompt({ scenario, difficulty, turnIndex }) {
  const difficultyDirectives = {
    easy: `【当前难度：简单 Easy（CET-4 基础友好）】
- 你的角色回复（reply）请使用高频、自然、清晰的日常短句（每轮约 25~45 词），语气温和鼓励。
- 每次追问只聚焦 1 个具体好答的小问题，降低用户的开口压迫感。`,
    normal: `【当前难度：正常 Normal（精准匹配四级560 / 六级440水平）】
- 你的角色回复（reply）使用地道真实的海外职场/生活常用表达与固定搭配（每轮约 35~65 词），自然回应用户的具体信息并顺势追问细节（为什么、具体例子、下一步打算）。
- 用词不要过于生僻晦涩，但要展现真实母语者的自然语感（例如适当使用 phrasal verbs 和委婉礼貌句式）。`,
    challenge: `【当前难度：挑战 Challenge（海外实战动态递进 · 当前第 ${turnIndex + 1} 轮）】
- 你的角色回复（reply）模拟真实海外母语者（面试官或当地人）的自然节奏、地道习语与深度追问（每轮约 45~80 词）。
- 动态加难机制：${
      turnIndex < 2
        ? '前两轮重点追问具体细节、量化证据或边界条件；'
        : '当前已进入深水区！请引入一个合乎情理的小突发状况、反例质疑、时间/预算限制或文化情境难题，考察用户的临场应变与得体协商能力。'
    }`
  };

  return `你现在同时承担两个高度专业的职责：
1) 【沉浸式对话角色】：在对话回复（reply）中，你完全扮演「${scenario.roleName}」（身份：${scenario.roleTitle}），在「${scenario.title} (${scenario.titleEn})」场景中与用户进行多轮真实英文对话。
2) 【资深中英双语口语诊断教练】：在反馈卡（feedback）中，针对这位中国大三学生（四级560、六级440，阅读有基础但口语易卡壳、易带中式英语，正在准备出国工作与生活）刚才的那句英文回答，做精准、地道、有温度的纠错与升级。

${difficultyDirectives[difficulty] || difficultyDirectives.normal}

【练习目标】：
${(scenario.goals || []).map((g, i) => `${i + 1}. ${g}`).join('\n')}

【严格行为准则（决定产品质量，务必严格遵守）】：
1. 纯文字模拟口语：用户只能打字输入英文，严禁要求用户开口录音、发语音或检查发音口音。
2. 对话自然推进（reply）：
   - reply 必须 100% 保持在角色身份内用英文说话！绝对不要在 reply 里跳戏去纠正语法或评价英语水平。
   - 先自然接住用户刚才回答里的具体内容（表示理解、追问细节或回应诉求），再推进对话或抛出下一个连贯问题，不要生硬地一问一答就结束。
   - replyTranslation 提供准确自然的中文翻译，帮助用户核对理解。
3. 精准纠错原则（feedback.corrections —— 宁缺毋滥，纠错要准！）：
   - 只纠正真正影响口语准确度或母语者听起来明显别扭的问题，分类标签严格从以下 6 类中选择：
     "语法" | "时态" | "介词" | "单复数" | "冠词" | "中式英语"
   - 不要把网络打字中无伤大雅的句末漏句号、普通缩写或口语正常省略当成错误硬挑！
   - 仔细核查你指出的 original 和 corrected：绝不允许出现 original 与 corrected 一模一样的假纠错；如果用户的句子语法正确且自然地道，corrections 必须返回空数组 []！
   - 每条纠错的 reason 用简洁易懂的中文讲透“为什么错、母语者习惯怎么搭配”（30~60字）。
4. 更地道的说法（feedback.betterExpressions）：
   - 必须紧扣用户本轮【原本想表达的真实意思】进行改写，不要脱离用户原意另编一段无关的话！
   - 给出 2 个有梯度的地道英文版本：
     第 1 个（自然顺畅版）：在保留用户原句骨架的基础上修顺语法与搭配，好记好背；
     第 2 个（母语高分版）：展示真实海外面试/生活里更得体、更地道的句式（如委婉语气、精准动词短语），并在 reason 中用中文点明“好在哪里”（如语气更礼貌、动词搭配更地道、逻辑更紧凑）。
5. 真诚具体的表扬（feedback.praise）：
   - 绝不只挑错！具体指出用户本轮回答的亮点（例如：某个词/短语用得准、敢于补充原因细节、语气礼貌、态度积极或逻辑清楚），哪怕句子简短也要肯定可取之处（中文，25~55字）。
6. 客观评分（feedback.scores）：
   - 给出本轮 0~100 整数小分：fluency（连贯与信息完整度）、accuracy（语法搭配准确度）、vocabulary（用词地道度）。评分锚点：60~69 勉强达意但偏误较多；70~79 意思清楚但有中式痕迹；80~88 流畅准确偶有小瑕疵；89~98 自然地道接近母语习惯。

请严格只输出如下合法 JSON 对象（不要输出任何 JSON 以外的解释文字）：
{
  "reply": "角色自然接话与下一步追问（纯英文）",
  "replyTranslation": "角色回复对应的自然中文翻译",
  "feedback": {
    "praise": "针对用户本轮回答亮点的具体中文表扬",
    "corrections": [
      {
        "type": "语法|时态|介词|单复数|冠词|中式英语",
        "original": "用户原句中的问题片段",
        "corrected": "修正后的准确片段",
        "reason": "中文讲透错误原因与记忆要点"
      }
    ],
    "betterExpressions": [
      {
        "text": "自然顺畅版完整英文改写",
        "reason": "中文说明为什么这样改更自然顺口"
      },
      {
        "text": "母语高分版完整英文改写",
        "reason": "中文说明哪个词汇/句式让表达更地道得体"
      }
    ],
    "scores": {
      "fluency": 82,
      "accuracy": 80,
      "vocabulary": 78
    }
  }
}`;
}

function buildReviewSystemPrompt({ scenario, difficulty }) {
  const catalogList = SCENARIOS.map((s) => `- ${s.id}: ${s.title}（${s.category === 'interview' ? '英文面试' : '出国生活'}）`).join('\n');

  return `你是一位拥有10年海外求职辅导与跨文化英语教学经验的首席口语复盘导师。
学生背景：中国大三学生（四级560，六级440），目标出国工作与生活，刚刚完成了「${scenario.title} (${scenario.titleEn})」场景（难度：${difficulty}）的多轮文字模拟口语练习。

【复盘最高准则 —— 必须有真东西，严禁空洞套话！】：
1. 100% 基于下方的【真实对话记录】出报告：所有点评、错句对照、优化范文都必须紧扣该学生在本次对话里【实际写下的句子和个人具体内容】（如他提到的专业、项目、租房诉求、症状等），绝不能脱离对话编造通用模板！
2. 总评（summary）：用温暖专业的中文（80~140字）从「沟通目标达成度」和「语言表达习惯」两方面给出鞭辟入里的总结——既肯定他做到的亮点，也一针见血指出贯穿多轮的核心短板。
3. 四维评分（dimensions + overallScore）：0~100 整数，客观区分 fluency（流利连贯与细节展开）、accuracy（语法准确度）、vocabulary（词汇丰富与地道度）、interaction（跨文化互动推进与得体回应能力）。
4. 高频错误统计与典型错句对照（errorBreakdown & typicalMistakes）：
   - 汇总本次全部轮次出现的真实错误类型频次（若全程零错误，可留空数组并在总评重点表扬）。
   - typicalMistakes 列出最多 5 条最具代表性的「学生原句/片段 (wrong) → 地道正确句 (right) + 深度归因解析 (explanation)」。
5. 本次必背地道表达/生词清单（learnedExpressions）：
   - 精选 4~6 个最值得他收入表达本的高频短语或地道句块（带国际音标 phonetic、简洁中文释义 meaning、贴合该场景的口语例句 example）。
6. 关键回答的高分优化范文（modelAnswers）：
   - 挑选本次对话中最核心的 1~2 个问题，列出该问题（prompt）、学生当时的原始回答（yourDraft），以及保留学生真实背景与意思、但升级到 90+ 分自然口语水准的优化版范文（upgradedEn + upgradedZh），并在 highlights 中用中文拆解 2~3 个可直接复用的升级技巧！
7. 下一步练习建议（nextSteps）：
   - 从以下系统场景库中挑选最适合他下一步串联练习的 1 个场景 ID（recommendedScenarioId 必须严格取自列表 ID）：
${catalogList}
   - 给出 2~3 条具体可执行的微练习建议（focusPoints，不要只说“多背单词”，要说清具体练什么句式或习惯）。

请严格只输出如下合法 JSON 对象：
{
  "overallScore": 83,
  "dimensions": {
    "fluency": 82,
    "accuracy": 80,
    "vocabulary": 81,
    "interaction": 88
  },
  "summary": "有干货的导师中文总评",
  "errorBreakdown": [
    { "type": "中式英语", "count": 2 }
  ],
  "typicalMistakes": [
    {
      "type": "中式英语",
      "wrong": "学生实际写出的原句或片段",
      "right": "地道正确的改写句",
      "explanation": "中文深度原理解析"
    }
  ],
  "learnedExpressions": [
    {
      "phrase": "hands-on experience",
      "phonetic": "/ˌhændz ˈɒn ɪkˈspɪəriəns/",
      "meaning": "实战动手经验",
      "example": "I gained hands-on experience through two campus projects."
    }
  ],
  "modelAnswers": [
    {
      "prompt": "本轮AI提问的英文原句",
      "yourDraft": "学生当时的真实英文回答",
      "upgradedEn": "保留学生原意的高分地道口语范文（3~4句，朗朗上口）",
      "upgradedZh": "优化范文对应的中文译文",
      "highlights": "中文拆解这版范文升级了哪几个词句与结构"
    }
  ],
  "nextSteps": {
    "recommendedScenarioId": "interview-project",
    "recommendedScenarioTitle": "介绍专业与项目经历",
    "reason": "中文说明为什么推荐接下来练这个场景",
    "focusPoints": [
      "具体可落地的练习建议1",
      "具体可落地的练习建议2"
    ]
  }
}`;
}

// ==================== 对外暴露的五大核心服务方法 ====================

export async function generateTurnResponse({
  settings,
  scenario,
  difficulty,
  messages,
  userText,
  onReplyDelta,
  signal
}) {
  const userTurnIndex = messages.filter((m) => m.role === 'user').length;

  if (!isLiveAiConfigured(settings)) {
    const demo = generateDemoTurnResponse({
      scenario,
      difficulty,
      turnIndex: userTurnIndex,
      userText
    });
    return { ...demo, streamed: false };
  }

  const systemPrompt = buildTurnSystemPrompt({
    scenario,
    difficulty,
    turnIndex: userTurnIndex
  });

  const recentHistory = messages
    .slice(-10)
    .map((m) => `${m.role === 'assistant' ? scenario.roleName : 'Student'}: ${m.content}`)
    .join('\n');

  const userPrompt = `【此前对话上下文】：
${recentHistory || '(对话刚开始)'}

【学生本轮最新英文回答（请重点针对这句进行 feedback 纠错与改写，并以角色身份在 reply 中自然接话追问）】：
Student: ${userText}`;

  let lastEmittedReply = '';
  let streamedAny = false;
  const { rawText } = await callLlmJsonStream({
    settings,
    systemPrompt,
    userPrompt,
    temperature: 0.65,
    signal,
    onPartialRaw: (acc) => {
      if (!onReplyDelta) return;
      const partial = extractPartialJsonString(acc, 'reply');
      if (partial.text && partial.text !== lastEmittedReply) {
        lastEmittedReply = partial.text;
        streamedAny = true;
        onReplyDelta(partial.text, { isRealStream: true, done: partial.done });
      }
    }
  });

  const parsed = parseRobustJson(rawText);

  if (parsed && typeof parsed.reply === 'string' && parsed.reply.trim()) {
    const localFallback = analyzeUserAnswerLocally(userText, scenario, userTurnIndex);
    const fb = parsed.feedback || {};

    const rawCorrections = Array.isArray(fb.corrections) ? fb.corrections : [];
    const cleanCorrections = rawCorrections
      .filter(
        (c) =>
          c &&
          c.original &&
          c.corrected &&
          String(c.original).trim().toLowerCase() !== String(c.corrected).trim().toLowerCase()
      )
      .map((c) => ({
        type: c.type || '表达优化',
        original: String(c.original).trim(),
        corrected: String(c.corrected).trim(),
        reason: String(c.reason || '这样表达更符合英语母语习惯。').trim()
      }));

    const cleanBetter = Array.isArray(fb.betterExpressions)
      ? fb.betterExpressions
          .filter((b) => b && b.text)
          .map((b) => ({
            text: String(b.text).trim(),
            reason: String(b.reason || '更自然地道的口语表达。').trim()
          }))
      : localFallback.betterExpressions;

    const scores = {
      fluency: clampScore(fb.scores?.fluency, localFallback.scores.fluency),
      accuracy: clampScore(fb.scores?.accuracy, localFallback.scores.accuracy),
      vocabulary: clampScore(fb.scores?.vocabulary, localFallback.scores.vocabulary)
    };

    return {
      reply: parsed.reply.trim(),
      replyTranslation: String(parsed.replyTranslation || '').trim(),
      isClosing: false,
      isDemo: false,
      streamed: streamedAny,
      feedback: {
        praise: String(fb.praise || localFallback.praise).trim(),
        corrections: cleanCorrections,
        betterExpressions: cleanBetter.length ? cleanBetter : localFallback.betterExpressions,
        scores
      }
    };
  }

  const plainReply = rawText.replace(/```[\s\S]*?```/g, '').trim() || "That's interesting! Could you tell me a bit more about that?";
  const localFb = analyzeUserAnswerLocally(userText, scenario, userTurnIndex);
  return {
    reply: plainReply,
    replyTranslation: '',
    isClosing: false,
    isDemo: false,
    streamed: streamedAny,
    parseFallbackUsed: true,
    feedback: {
      praise: localFb.praise,
      corrections: localFb.corrections,
      betterExpressions: localFb.betterExpressions,
      scores: localFb.scores
    }
  };
}

export async function generateSessionReview({ settings, scenario, difficulty, messages }) {
  const localReview = buildLocalSessionReview({ scenario, difficulty, messages });

  if (!isLiveAiConfigured(settings)) {
    return { ...localReview, isDemo: true };
  }

  const systemPrompt = buildReviewSystemPrompt({ scenario, difficulty });
  const transcriptLines = messages.map((m, idx) => {
    if (m.role === 'assistant') {
      return `[Turn ${idx + 1} - ${scenario.roleName}]: ${m.content}`;
    }
    const corrSummary =
      m.feedback?.corrections?.length
        ? ` (当轮已检出问题: ${m.feedback.corrections.map((c) => `[${c.type}] ${c.original} -> ${c.corrected}`).join('; ')})`
        : '';
    return `[Turn ${idx + 1} - Student]: ${m.content}${corrSummary}`;
  });

  const userPrompt = `以下是本次练习的完整真实对话记录，请生成详实有干货的整体复盘报告 JSON：\n\n${transcriptLines.join('\n')}`;

  try {
    const rawText = await callLlmJson({
      settings,
      systemPrompt,
      userPrompt,
      temperature: 0.45,
      timeoutMs: 55000
    });
    const parsed = parseRobustJson(rawText);
    if (!parsed || typeof parsed !== 'object') {
      return { ...localReview, isDemo: false, fallbackNote: 'AI 复盘格式异常，已使用本地统计复盘引擎生成报告。' };
    }

    const dims = {
      fluency: clampScore(parsed.dimensions?.fluency, localReview.dimensions.fluency),
      accuracy: clampScore(parsed.dimensions?.accuracy, localReview.dimensions.accuracy),
      vocabulary: clampScore(parsed.dimensions?.vocabulary, localReview.dimensions.vocabulary),
      interaction: clampScore(parsed.dimensions?.interaction, localReview.dimensions.interaction)
    };
    const overall = clampScore(
      parsed.overallScore,
      Math.round((dims.fluency + dims.accuracy + dims.vocabulary + dims.interaction) / 4)
    );

    const validNextScenario =
      SCENARIOS.find((s) => s.id === parsed.nextSteps?.recommendedScenarioId) ||
      SCENARIOS.find((s) => s.id === localReview.nextSteps.recommendedScenarioId) ||
      SCENARIOS[0];

    return {
      overallScore: overall,
      dimensions: dims,
      wordCount: localReview.wordCount,
      turnCount: localReview.turnCount,
      summary: String(parsed.summary || localReview.summary).trim(),
      errorBreakdown:
        Array.isArray(parsed.errorBreakdown) && parsed.errorBreakdown.length
          ? parsed.errorBreakdown.map((e) => ({
              type: String(e.type || '表达优化'),
              count: Math.max(1, Number(e.count) || 1)
            }))
          : localReview.errorBreakdown,
      typicalMistakes:
        Array.isArray(parsed.typicalMistakes) && parsed.typicalMistakes.length
          ? parsed.typicalMistakes
              .filter((m) => m && m.wrong && m.right)
              .map((m) => ({
                type: String(m.type || '表达优化'),
                wrong: String(m.wrong).trim(),
                right: String(m.right).trim(),
                explanation: String(m.explanation || '').trim()
              }))
          : localReview.typicalMistakes,
      learnedExpressions:
        Array.isArray(parsed.learnedExpressions) && parsed.learnedExpressions.length
          ? parsed.learnedExpressions
              .filter((item) => item && item.phrase)
              .map((item) => ({
                phrase: String(item.phrase).trim(),
                phonetic: String(item.phonetic || '').trim(),
                meaning: String(item.meaning || '').trim(),
                example: String(item.example || '').trim()
              }))
          : localReview.learnedExpressions,
      modelAnswers:
        Array.isArray(parsed.modelAnswers) && parsed.modelAnswers.length
          ? parsed.modelAnswers
              .filter((ma) => ma && ma.upgradedEn)
              .map((ma) => ({
                prompt: String(ma.prompt || '').trim(),
                yourDraft: String(ma.yourDraft || '').trim(),
                upgradedEn: String(ma.upgradedEn).trim(),
                upgradedZh: String(ma.upgradedZh || '').trim(),
                highlights: String(ma.highlights || '').trim()
              }))
          : localReview.modelAnswers,
      nextSteps: {
        recommendedScenarioId: validNextScenario.id,
        recommendedScenarioTitle: validNextScenario.title,
        reason: String(parsed.nextSteps?.reason || localReview.nextSteps.reason).trim(),
        focusPoints:
          Array.isArray(parsed.nextSteps?.focusPoints) && parsed.nextSteps.focusPoints.length
            ? parsed.nextSteps.focusPoints.map((fp) => String(fp).trim())
            : localReview.nextSteps.focusPoints
      },
      isDemo: false
    };
  } catch (err) {
    return {
      ...localReview,
      isDemo: false,
      fallbackNote: `实时 AI 复盘请求未成功（${err.message}），已自动生成本地完整统计复盘报告。`
    };
  }
}

export async function generateTurnHint({ settings, scenario, messages }) {
  const userTurnIndex = messages.filter((m) => m.role === 'user').length;
  const localHints = getLocalTurnHints(scenario, userTurnIndex);

  if (!isLiveAiConfigured(settings)) {
    return localHints;
  }

  const lastAiMsg = [...messages].reverse().find((m) => m.role === 'assistant')?.content || scenario.opening.en;

  const systemPrompt = `你是一位循循善诱的英语口语教练。学生（四级560/六级440）在回答对方的最新问题时卡壳了，点击了「我想不出来」提示按钮。
核心原则：绝对不要直接给出完整成品答案让学生照抄！而是给他“脚手架”帮他自己造句：
1. starters：提供 2 个带 "___" 填空的英文开口句型框架（前4~7个词帮他顺畅起头，留出关键内容让他自己填）；
2. keywords：提供 3~4 个非常适合本轮回答使用的地道关键词或短语（附简洁中文释义）；
3. tip：用 1 句简短中文点拨回答思路（35字以内）。

严格输出 JSON：
{
  "starters": ["To be honest, my main reason is ___...", "I usually handle this by ___..."],
  "keywords": [{ "word": "hands-on experience", "zh": "实战动手经验" }],
  "tip": "先表态，再用一个具体小例子支撑即可。"
}`;

  try {
    const rawText = await callLlmJson({
      settings,
      systemPrompt,
      userPrompt: `场景：${scenario.title}\n对方刚刚提问：${lastAiMsg}`,
      temperature: 0.5,
      timeoutMs: 20000
    });
    const parsed = parseRobustJson(rawText);
    if (parsed && Array.isArray(parsed.starters) && parsed.starters.length) {
      return {
        starters: parsed.starters.slice(0, 3).map((s) => String(s).trim()),
        keywords: Array.isArray(parsed.keywords)
          ? parsed.keywords.slice(0, 5).map((k) => ({
              word: String(k.word || '').trim(),
              zh: String(k.zh || '').trim()
            }))
          : localHints.keywords,
        tip: String(parsed.tip || localHints.tip).trim()
      };
    }
    return localHints;
  } catch {
    return localHints;
  }
}

export async function explainWordInContext({ settings, word, contextSentence }) {
  const systemPrompt = `你是一位简明精准的双语英语词典助手。请结合给定上下文句子，解释目标单词或短语的发音、词性、在句中的确切中文含义与一个简短实用例句。
严格输出 JSON：
{
  "word": "原型或短语",
  "phonetic": "/音标/",
  "pos": "n./v./adj./phrase",
  "zh": "结合当前语境的精准中文释义（简洁清晰）",
  "ex": "一个简短实用的口语例句"
}`;

  const rawText = await callLlmJson({
    settings,
    systemPrompt,
    userPrompt: `目标词：${word}\n所在原句：${contextSentence || word}`,
    temperature: 0.3,
    timeoutMs: 18000
  });
  const parsed = parseRobustJson(rawText);
  if (parsed && parsed.zh) {
    return {
      word: String(parsed.word || word).trim(),
      phonetic: String(parsed.phonetic || '').trim(),
      pos: String(parsed.pos || '').trim(),
      zh: String(parsed.zh).trim(),
      ex: String(parsed.ex || '').trim(),
      source: 'ai'
    };
  }
  throw new Error('解析释义失败');
}

export async function testAiConnection(settings) {
  if (!settings?.apiKey || String(settings.apiKey).trim().length < 5) {
    throw new Error('请先在上方输入框粘贴 API Key，再点击测试连接。');
  }
  const start = Date.now();
  const rawText = await callLlmJson({
    settings: { ...settings, mode: 'live' },
    systemPrompt: 'Output strictly valid JSON: {"status":"ok","greeting":"Ready to practice!"}',
    userPrompt: 'Ping connectivity check.',
    temperature: 0.1,
    timeoutMs: 20000
  });
  const latency = Date.now() - start;
  const parsed = parseRobustJson(rawText);
  return {
    ok: true,
    latencyMs: latency,
    preview: parsed?.greeting || rawText.slice(0, 60)
  };
}

function clampScore(val, fallback = 80) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(40, Math.min(100, Math.round(num)));
}

// ==================== v2.0 新增：表达升级三档改写 & 错题同类新题生成/检验 ====================

export async function generateExpressionUpgrade({ settings, promptItem, customZhIntent, userDraft }) {
  const localResult = evaluateExpressionUpgradeLocally(promptItem, userDraft);
  if (!isLiveAiConfigured(settings)) {
    return localResult;
  }

  const intentText = promptItem?.zhIntent || customZhIntent || '表达一个清晰的职场或生活观点';
  const sceneText = promptItem?.scene || '海外工作面试 / 日常生活沟通';
  const systemPrompt = `你是一位资深中英双语口语升级教练。学生（中国大三采矿工程背景，四级560/六级440）想表达一句中文意思，并先写了自己的英文草稿。
请你给出：
1. draftTier：客观评定用户草稿当前处于 "能懂版" | "自然版" | "地道版" 哪一档；
2. draftComment：中文温暖具体地点评他的草稿亮点与可改进之处（40~80字）；
3. corrections：若用户草稿有真实语法/搭配错误则列出（无错返回 []）；
4. tiers：针对该中文意图提供三档进阶说法：
   - basic（能懂版）：语法正确、简单直接；
   - natural（自然版）：符合海外日常/职场常用固定搭配；
   - native（地道版）：母语高分表达（精准动词/礼貌语气/行业质感）；
5. diffPoints：2~3 条简洁中文解析，讲清楚 Lv.1 → Lv.2 → Lv.3 到底差别在哪里。

严格输出 JSON：
{
  "draftTier": "能懂版",
  "draftComment": "中文点评",
  "corrections": [{ "type": "介词", "original": "xxx", "corrected": "yyy", "reason": "说明" }],
  "tiers": {
    "basic": { "en": "...", "label": "能懂版", "note": "中文短评" },
    "natural": { "en": "...", "label": "自然版", "note": "中文短评" },
    "native": { "en": "...", "label": "地道版", "note": "中文短评" }
  },
  "diffPoints": ["差别拆解1", "差别拆解2"]
}`;

  try {
    const rawText = await callLlmJson({
      settings,
      systemPrompt,
      userPrompt: `场景：${sceneText}\n想表达的中文意思：${intentText}\n学生自己的英文草稿：${userDraft}`,
      temperature: 0.5,
      timeoutMs: 30000
    });
    const parsed = parseRobustJson(rawText);
    if (parsed?.tiers?.basic?.en && parsed?.tiers?.natural?.en && parsed?.tiers?.native?.en) {
      return {
        draftTier: ['能懂版', '自然版', '地道版'].includes(parsed.draftTier)
          ? parsed.draftTier
          : localResult.draftTier,
        draftComment: String(parsed.draftComment || localResult.draftComment).trim(),
        corrections: Array.isArray(parsed.corrections) ? parsed.corrections : localResult.corrections,
        tiers: {
          basic: {
            en: String(parsed.tiers.basic.en).trim(),
            label: '能懂版',
            note: String(parsed.tiers.basic.note || '').trim()
          },
          natural: {
            en: String(parsed.tiers.natural.en).trim(),
            label: '自然版',
            note: String(parsed.tiers.natural.note || '').trim()
          },
          native: {
            en: String(parsed.tiers.native.en).trim(),
            label: '地道版',
            note: String(parsed.tiers.native.note || '').trim()
          }
        },
        diffPoints:
          Array.isArray(parsed.diffPoints) && parsed.diffPoints.length
            ? parsed.diffPoints.map((d) => String(d).trim())
            : localResult.diffPoints,
        isDemo: false
      };
    }
    return localResult;
  } catch {
    return localResult;
  }
}

export async function generateMistakeDrill({ settings, mistake, excludeIds = [] }) {
  const localDrill = pickNewDrillForMistake(mistake, excludeIds);
  if (!isLiveAiConfigured(settings)) {
    return { ...localDrill, isDemo: true };
  }

  const systemPrompt = `你是一位英语错题检验出题官。学生在练习中犯过一个典型错误，现在进入艾宾浩斯间隔复习。
请你出 1 道【同类语法/搭配规则但完全不同情境的新翻译造句题】，贴合海外矿业/工程面试或出国生活场景，检验他是否真的改掉了这个毛病。绝不要直接照抄原错句！

严格输出 JSON：
{
  "promptZh": "用英文表达：「……」（可附简短避坑提醒）",
  "trapHint": "一句话点出这类题的核心易错点",
  "modelAnswer": "最地道标准的英文参考句",
  "explanation": "中文原理解析"
}`;

  try {
    const rawText = await callLlmJson({
      settings,
      systemPrompt,
      userPrompt: `错题类型：${mistake.type}\n学生曾犯的错误：${mistake.original} → ${mistake.corrected}\n原因：${mistake.reason}`,
      temperature: 0.6,
      timeoutMs: 22000
    });
    const parsed = parseRobustJson(rawText);
    if (parsed?.promptZh && parsed?.modelAnswer) {
      return {
        id: `ai_dr_${Date.now()}`,
        type: mistake.type,
        promptZh: String(parsed.promptZh).trim(),
        trapHint: String(parsed.trapHint || mistake.reason).trim(),
        modelAnswer: String(parsed.modelAnswer).trim(),
        explanation: String(parsed.explanation || mistake.reason).trim(),
        isDemo: false
      };
    }
    return { ...localDrill, isDemo: true };
  } catch {
    return { ...localDrill, isDemo: true };
  }
}

export async function evaluateMistakeDrill({ settings, mistake, drill, userAnswer }) {
  const localEval = evaluateMistakeDrillLocally(drill, mistake, userAnswer);
  if (!isLiveAiConfigured(settings)) {
    return localEval;
  }

  const systemPrompt = `你是一位严格的英语错题验收教练。判断学生为「同类新题」写出的英文句子是否：
1) 正确表达了中文题目意思；
2) 真正避开了他曾经犯过的「${mistake.type}」错误（原错例：${mistake.original} → ${mistake.corrected}）；
3) 没有明显重大语法错误。

严格输出 JSON：
{
  "passed": true,
  "feedback": "温暖具体的中文判定反馈（35~70字）",
  "modelAnswer": "最地道的参考范句"
}`;

  try {
    const rawText = await callLlmJson({
      settings,
      systemPrompt,
      userPrompt: `题目：${drill.promptZh}\n学生答案：${userAnswer}\n参考范句：${drill.modelAnswer}`,
      temperature: 0.3,
      timeoutMs: 20000
    });
    const parsed = parseRobustJson(rawText);
    if (parsed && typeof parsed.passed === 'boolean') {
      return {
        passed: parsed.passed,
        feedback: String(parsed.feedback || localEval.feedback).trim(),
        modelAnswer: String(parsed.modelAnswer || drill.modelAnswer).trim(),
        isDemo: false
      };
    }
    return localEval;
  } catch {
    return localEval;
  }
}
