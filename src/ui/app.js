// 海豹口语陪练 (SealSpeak) 前端主控制器与全视图渲染引擎

import {
  SCENARIOS,
  SCENARIO_CATEGORIES,
  DIFFICULTY_LEVELS,
  getScenarioById
} from '../data/scenarios.js';
import {
  EXPRESSION_UPGRADE_BANK,
  DICTATION_BANK,
  diffDictation,
  pickNewDrillForMistake
} from '../data/training-bank.js';
import { lookupLocalWord, normalizeWord } from '../data/dictionary.js';
import {
  AI_PRESET_ORDER,
  AI_PROVIDER_PRESETS,
  isLiveAiConfigured,
  generateTurnResponse,
  generateSessionReview,
  generateTurnHint,
  explainWordInContext,
  testAiConnection,
  generateExpressionUpgrade,
  generateMistakeDrill,
  evaluateMistakeDrill
} from '../services/ai-engine.js';
import {
  SRS_INTERVALS,
  getSettings,
  saveSettings,
  getSessions,
  getSessionById,
  saveCompletedSession,
  deleteSession,
  getMistakes,
  getDueMistakes,
  getMistakeClusters,
  recordMistakeReviewResult,
  seedDemoMistakes,
  addMistakesFromTurn,
  toggleMistakeMastered,
  deleteMistake,
  getSavedExpressions,
  isExpressionSaved,
  toggleSaveExpression,
  deleteSavedExpression,
  getUpgradeRecords,
  saveUpgradeRecord,
  getDictationRecords,
  saveDictationRecord,
  getCustomScenarios,
  addCustomScenario,
  deleteCustomScenario,
  getLearningStats,
  exportAllData,
  importAllData,
  clearPracticeRecords
} from '../services/storage.js';
import {
  toggleSpeakText,
  stopSpeaking,
  subscribeTtsState,
  getActiveSpeakingId
} from '../services/tts.js';
import {
  renderSealMascot,
  renderScoreRingSvg,
  renderTrendChartSvg,
  renderAbilityRadarSvg,
  renderErrorTrendSvg
} from './mascot.js';
import { escapeHtml, renderTappableEnglish, formatFriendlyDate, showToast } from './helpers.js';

const TTS_SPEEDS = [0.75, 0.9, 1.0, 1.15];

const state = {
  route: 'home', // 'home' | 'studio' | 'chat' | 'review' | 'records' | 'notebook' | 'settings'
  categoryFilter: 'all', // 'all' | 'mining' | 'star' | 'interview' | 'life'
  prepScenarioId: null,
  selectedDifficulty: 'normal',
  isOnline: typeof navigator === 'undefined' ? true : navigator.onLine,

  // 当前进行中的对话会话
  activeSession: null,

  // 当前查看的复盘会话记录
  viewingSession: null,
  reviewTab: 'report', // 'report' | 'transcript'

  // v2.0 专项特训室（表达升级 + 听力跟读文字版）
  studioTab: 'upgrade', // 'upgrade' | 'dictation'
  upgradeCategory: 'all', // 'all' | 'mining' | 'interview' | 'life'
  upgradeMode: 'bank', // 'bank' | 'custom'
  upgradeIndex: 0,
  upgradeDraft: '',
  upgradeCustomZh: '',
  upgradeResult: null,
  upgradeLoading: false,

  dictCategory: 'all', // 'all' | 'mining' | 'interview' | 'life'
  dictSource: 'bank', // 'bank' | 'expressions'
  dictIndex: 0,
  dictInput: '',
  dictRate: 0.9,
  dictHintLevel: 0, // 0=无提示, 1=词数+首字母, 2=中文意思
  dictPeekOpen: false,
  dictResult: null,

  // 学习数据页
  trendMetric: 'overall',
  historyCategoryFilter: 'all',

  // 词句与错题本页
  notebookTab: 'mistakes', // 'mistakes' | 'expressions'
  mistakeViewMode: 'cluster', // 'cluster' | 'list'
  expandedClusters: {},
  mistakeTypeFilter: 'all',
  mistakeStatusFilter: 'pending', // 'pending' | 'mastered' | 'all'
  quizMaskMode: false,
  revealedQuizIds: {},
  exprSearch: '',
  exprTierFilter: 'all',

  // v2.0 艾宾浩斯同类新题检验弹窗
  srsModal: null, // { queueIds, currentIdx, mistake, drill, userInput, result, loading, usedDrillIds, passedCount }

  // 设置页状态
  showApiKey: false,
  testingApi: false,
  apiTestResult: null,
  showKeyGuide: false,

  // 弹窗状态
  wordLookupModal: null,
  customScenarioModalOpen: false,
  pwaGuideModalOpen: false,
  deferredInstallPrompt: null
};

function getAllAvailableScenarios() {
  return [...getCustomScenarios(), ...SCENARIOS];
}

function findAnyScenario(id) {
  return getAllAvailableScenarios().find((s) => s.id === id) || getScenarioById(id);
}

// ==================== 根布局渲染 ====================

export function initApp() {
  const settings = getSettings();
  state.selectedDifficulty = settings.defaultDifficulty || 'normal';

  // 监听 PWA 安装事件
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    renderApp();
  });

  // 监听 TTS 朗读状态更新，轻量刷新播放按钮高亮
  subscribeTtsState((speakingId) => {
    document.querySelectorAll('[data-tts-id]').forEach((btn) => {
      const id = btn.getAttribute('data-tts-id');
      if (id && id === speakingId) {
        btn.classList.add('speaking');
      } else {
        btn.classList.remove('speaking');
      }
    });
  });

  // 监听网络在线/离线状态，体现 PWA 离线可用能力
  window.addEventListener('online', () => {
    state.isOnline = true;
    showToast('🟢 网络已恢复，实时 AI 对话可用');
    renderApp();
  });
  window.addEventListener('offline', () => {
    state.isOnline = false;
    showToast('📴 已进入离线模式，演示对话/特训/错题本仍可照常练习');
    renderApp();
  });

  // 监听手机软键盘弹起/收起 (visualViewport)，平滑调整聊天容器高度避免跳动
  if (window.visualViewport) {
    const syncViewportHeight = () => {
      const h = Math.round(window.visualViewport.height);
      document.documentElement.style.setProperty('--vv-height', `${h}px`);
      if (state.route === 'chat') {
        smoothScrollChat(document.getElementById('chat-stream'), { force: false });
      }
    };
    window.visualViewport.addEventListener('resize', syncViewportHeight);
    syncViewportHeight();
  }

  bindGlobalEvents();
  renderApp();
}

let lastRenderedRoute = null;

function renderApp({ scrollChatToBottom = false, smoothScroll = false } = {}) {
  const root = document.getElementById('app');
  if (!root) return;

  // 若处于对话页，先暂存输入框草稿与滚动位置
  const existingTextarea = document.getElementById('chat-input-box');
  if (existingTextarea && state.activeSession) {
    state.activeSession.draft = existingTextarea.value;
  }
  const existingUpgradeDraft = document.getElementById('upgrade-draft-input');
  if (existingUpgradeDraft) state.upgradeDraft = existingUpgradeDraft.value;
  const existingUpgradeZh = document.getElementById('upgrade-custom-zh');
  if (existingUpgradeZh) state.upgradeCustomZh = existingUpgradeZh.value;
  const existingDictInput = document.getElementById('dictation-input-box');
  if (existingDictInput) state.dictInput = existingDictInput.value;
  const existingSrsInput = document.getElementById('srs-drill-input');
  if (existingSrsInput && state.srsModal) state.srsModal.userInput = existingSrsInput.value;

  const existingStream = document.getElementById('chat-stream');
  const prevScrollTop = existingStream ? existingStream.scrollTop : null;

  const stats = getLearningStats();
  const settings = getSettings();
  const liveAi = isLiveAiConfigured(settings);
  const isImmersiveChat = state.route === 'chat';
  const isReviewPage = state.route === 'review';
  const routeChanged = lastRenderedRoute !== null && lastRenderedRoute !== state.route;
  lastRenderedRoute = state.route;

  root.innerHTML = `
    <div class="app-shell ${isImmersiveChat ? 'chat-locked' : ''}">
      ${renderDesktopSidebar(stats, liveAi)}
      <main class="main-stage ${isImmersiveChat ? 'immersive-stage' : ''} ${isReviewPage ? 'review-stage' : ''} ${routeChanged ? 'route-transition-in' : ''}">
        ${
          !state.isOnline
            ? `<div class="offline-banner">📴 当前离线 · 已缓存场景演示、表达升级、听力跟读与错题复习均可继续使用</div>`
            : ''
        }
        ${renderMainRoute(stats, settings, liveAi)}
      </main>
      ${renderMobileTabbar(stats, isImmersiveChat || isReviewPage)}
    </div>
    ${renderModals(settings, liveAi)}
  `;

  // 恢复聊天滚动位置或平滑上推到底部，并绑定「回到底部」悬浮按钮显示逻辑
  const newStream = document.getElementById('chat-stream');
  if (newStream) {
    bindChatScrollFab(newStream);
    if (scrollChatToBottom) {
      if (smoothScroll) {
        if (prevScrollTop !== null) newStream.scrollTo({ top: prevScrollTop, behavior: 'auto' });
        smoothScrollChat(newStream, { force: true });
      } else {
        newStream.scrollTo({ top: newStream.scrollHeight, behavior: 'auto' });
      }
    } else if (prevScrollTop !== null) {
      newStream.scrollTo({ top: prevScrollTop, behavior: 'auto' });
    }
    updateScrollBottomFab(newStream);
  }

  // 恢复聊天草稿内容高度
  const newTextarea = document.getElementById('chat-input-box');
  if (newTextarea && state.activeSession?.draft) {
    newTextarea.value = state.activeSession.draft;
    autoResizeTextarea(newTextarea);
  }
}

function updateScrollBottomFab(streamEl) {
  const fab = document.getElementById('scroll-bottom-fab');
  if (!fab || !streamEl) return;
  const distFromBottom = streamEl.scrollHeight - streamEl.scrollTop - streamEl.clientHeight;
  fab.classList.toggle('visible', distFromBottom > 140);
}

function bindChatScrollFab(streamEl) {
  if (!streamEl || streamEl.dataset.fabBound === '1') return;
  streamEl.dataset.fabBound = '1';
  streamEl.addEventListener(
    'scroll',
    () => updateScrollBottomFab(streamEl),
    { passive: true }
  );
}

function smoothScrollChat(streamEl, { force = false, instant = false } = {}) {
  const el = streamEl || document.getElementById('chat-stream');
  if (!el) return;
  const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
  if (!force && distFromBottom > 180) return;
  requestAnimationFrame(() => {
    const liveEl = document.getElementById('chat-stream');
    if (!liveEl) return;
    liveEl.scrollTo({
      top: liveEl.scrollHeight,
      behavior: instant ? 'auto' : 'smooth'
    });
  });
}

function renderDesktopSidebar(stats, liveAi) {
  const navItems = [
    { id: 'home', icon: '🎯', label: '口语场景练习' },
    { id: 'studio', icon: '⚡', label: '表达升级 · 听写' },
    { id: 'records', icon: '📊', label: '学习数据与雷达' },
    {
      id: 'notebook',
      icon: '📕',
      label: '错题复习 · 表达库',
      badge: stats.dueMistakeCount > 0 ? stats.dueMistakeCount : ''
    },
    { id: 'settings', icon: '⚙️', label: 'AI 引擎与设置' }
  ];

  const activeNav = state.route === 'chat' || state.route === 'review' ? 'home' : state.route;

  return `
    <aside class="desktop-sidebar">
      <div class="sidebar-brand">
        ${renderSealMascot('happy', 46)}
        <div>
          <div class="sidebar-brand-title">海豹口语陪练</div>
          <div class="sidebar-brand-sub">海外求职 & 生活实战</div>
        </div>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;padding:0 4px">
        <span class="stat-pill streak">🔥 连续 ${stats.streakDays} 天</span>
        <button class="stat-pill ${liveAi ? 'ai-live' : 'ai-demo'}" data-action="nav" data-route="settings">
          ${liveAi ? '✨ AI已就绪' : '🎭 演示模式'}
        </button>
        <button class="stat-pill" data-action="open-pwa-guide">📲 安装App</button>
      </div>

      <nav class="sidebar-nav" aria-label="主导航">
        ${navItems
          .map(
            (item) => `
          <button class="sidebar-nav-btn ${activeNav === item.id ? 'active' : ''}" data-action="nav" data-route="${item.id}">
            <span>${item.icon}</span>
            <span>${item.label}</span>
            ${item.badge ? `<span class="sidebar-nav-badge">${item.badge}</span>` : ''}
          </button>`
          )
          .join('')}
      </nav>

      <div style="margin-top:auto;background:var(--bg-subtle);border:1.5px solid var(--border-card);border-radius:14px;padding:11px;font-size:12px;color:var(--text-secondary)">
        <div style="font-weight:800;color:var(--text-main);margin-bottom:3px">⌨️ 文字模拟口语模式</div>
        用英文打字自由作答，AI 语音陪练+每答精准纠错，零录音负担。
      </div>
    </aside>
  `;
}

function renderMobileTabbar(stats, hidden) {
  const activeNav = state.route;
  return `
    <nav class="mobile-tabbar mobile-tabbar-5 ${hidden ? 'hidden' : ''}" aria-label="底部导航">
      <button class="tab-btn ${activeNav === 'home' ? 'active' : ''}" data-action="nav" data-route="home">
        <span class="tab-icon">🎯</span>
        <span>场景</span>
      </button>
      <button class="tab-btn ${activeNav === 'studio' ? 'active' : ''}" data-action="nav" data-route="studio">
        <span class="tab-icon">⚡</span>
        <span>特训</span>
      </button>
      <button class="tab-btn ${activeNav === 'records' ? 'active' : ''}" data-action="nav" data-route="records">
        <span class="tab-icon">📊</span>
        <span>数据</span>
      </button>
      <button class="tab-btn ${activeNav === 'notebook' ? 'active' : ''}" data-action="nav" data-route="notebook">
        <span class="tab-icon">📕</span>
        <span>错题</span>
        ${stats.dueMistakeCount > 0 ? `<span class="tab-badge">${stats.dueMistakeCount}</span>` : ''}
      </button>
      <button class="tab-btn ${activeNav === 'settings' ? 'active' : ''}" data-action="nav" data-route="settings">
        <span class="tab-icon">⚙️</span>
        <span>设置</span>
      </button>
    </nav>
  `;
}

function renderMainRoute(stats, settings, liveAi) {
  switch (state.route) {
    case 'studio':
      return renderStudioView(stats, settings, liveAi);
    case 'chat':
      return renderChatView(settings, liveAi);
    case 'review':
      return renderReviewView(settings);
    case 'records':
      return renderRecordsView(stats);
    case 'notebook':
      return renderNotebookView(stats, settings);
    case 'settings':
      return renderSettingsView(settings, liveAi);
    case 'home':
    default:
      return renderHomeView(stats, settings, liveAi);
  }
}

// ==================== 视图 1：首页场景大厅（28 场景 + 矿业专题 + 每日任务条） ====================

function renderHomeView(stats, settings, liveAi) {
  const allScenarios = getAllAvailableScenarios();
  const filtered =
    state.categoryFilter === 'all'
      ? allScenarios
      : state.categoryFilter === 'mining'
      ? allScenarios.filter((s) => s.track === 'mining')
      : state.categoryFilter === 'star'
      ? allScenarios.filter((s) => s.track === 'star')
      : allScenarios.filter((s) => s.category === state.categoryFilter);

  const sessions = getSessions();
  const bestScoreMap = {};
  sessions.forEach((s) => {
    if (!bestScoreMap[s.scenarioId] || s.overallScore > bestScoreMap[s.scenarioId]) {
      bestScoreMap[s.scenarioId] = s.overallScore;
    }
  });

  // 优先推荐矿业面试第一站或未练场景
  const nextUnpracticed =
    SCENARIOS.find((s) => s.id === 'interview-mining-major' && !bestScoreMap[s.id]) ||
    SCENARIOS.find((s) => !bestScoreMap[s.id]) ||
    SCENARIOS[0];

  const miningCount = allScenarios.filter((s) => s.track === 'mining').length;
  const starCount = allScenarios.filter((s) => s.track === 'star').length;
  const interviewCount = allScenarios.filter((s) => s.category === 'interview').length;
  const lifeCount = allScenarios.filter((s) => s.category === 'life').length;

  return `
    <header class="home-topbar">
      <div class="brand-cluster">
        <span style="font-size:20px">🦭</span>
        <span class="brand-name">海豹口语陪练</span>
        <span class="ver-badge">v2</span>
      </div>
      <div class="top-pills">
        <span class="stat-pill streak" title="连续练习天数">🔥 ${stats.streakDays}天</span>
        <button class="stat-pill ${liveAi ? 'ai-live' : 'ai-demo'}" data-action="nav" data-route="settings">
          ${liveAi ? '✨ AI' : '🎭 演示'}
        </button>
        <button class="stat-pill" data-action="open-pwa-guide" title="添加到手机主屏幕">📲</button>
      </div>
    </header>

    <section class="hero-banner">
      <div class="hero-top">
        ${renderSealMascot(stats.totalSessions > 0 ? 'cheer' : 'happy', 56)}
        <div class="hero-copy">
          <h1>${
            stats.totalSessions === 0
              ? '矿业面试 & 出国生活实战'
              : `本周已完成 ${stats.weeklyCompleted}/${stats.weeklyGoal} 次 · 输出 ${stats.totalWords} 词`
          }</h1>
          <p>四六级进阶海外实战 · 纯打字零录音，28场景 + 升级/听写/错题复习。</p>
        </div>
      </div>
      <div class="hero-progress-row">
        <div class="hero-metrics">
          <span>场景 <strong>${stats.completedScenarioIds.length}/${SCENARIOS.length}</strong></span>
          <span>周目标 <strong>${stats.weeklyProgressPct}%</strong></span>
          <span>均分 <strong>${stats.avgScore || '—'}</strong></span>
        </div>
        <button class="btn-3d btn-primary btn-sm" style="white-space:nowrap;flex-shrink:0" data-action="open-prep" data-scenario-id="${nextUnpracticed.id}">
          🚀 ${escapeHtml(nextUnpracticed.id === 'interview-mining-major' ? '矿业面试' : nextUnpracticed.title.slice(0, 5))}
        </button>
      </div>
    </section>

    <!-- 每日三项快捷特训条 -->
    <div class="quick-launch-grid">
      <button class="quick-launch-card srs" data-action="open-srs-quick">
        <span class="ql-icon">🧠</span>
        <div class="ql-body">
          <div class="ql-title">艾宾浩斯复习</div>
          <div class="ql-sub">${stats.dueMistakeCount > 0 ? `${stats.dueMistakeCount} 题今日待检` : '去聚类错题本'}</div>
        </div>
      </button>
      <button class="quick-launch-card upg" data-action="open-studio-tab" data-tab="upgrade">
        <span class="ql-icon">✨</span>
        <div class="ql-body">
          <div class="ql-title">表达三档升级</div>
          <div class="ql-sub">能懂→自然→地道</div>
        </div>
      </button>
      <button class="quick-launch-card dic" data-action="open-studio-tab" data-tab="dictation">
        <span class="ql-icon">🎧</span>
        <div class="ql-body">
          <div class="ql-title">听力打字跟读</div>
          <div class="ql-sub">${stats.dictationCount > 0 ? `均准 ${stats.avgDictationAccuracy}%` : 'TTS复述比对'}</div>
        </div>
      </button>
    </div>

    ${
      !liveAi
        ? `<div class="demo-notice-card">
            <div>
              <strong>🎭 当前为演示体验模式</strong>：全部 28 场景、表达升级、听力跟读与错题复习均可直接体验。填入 DeepSeek Key 解锁无限自由对话！
            </div>
            <button class="btn-3d btn-amber btn-sm" style="flex-shrink:0;white-space:nowrap" data-action="nav" data-route="settings">去填 Key</button>
          </div>`
        : ''
    }

    <div class="category-header-row">
      <div class="category-bar" role="tablist">
        <button class="cat-chip ${state.categoryFilter === 'all' ? 'active' : ''}" data-action="filter-cat" data-cat="all">
          全部 (${allScenarios.length})
        </button>
        <button class="cat-chip ${state.categoryFilter === 'mining' ? 'active' : ''}" data-action="filter-cat" data-cat="mining">
          ⛏️ 矿业 (${miningCount})
        </button>
        <button class="cat-chip ${state.categoryFilter === 'star' ? 'active' : ''}" data-action="filter-cat" data-cat="star">
          ⭐ STAR (${starCount})
        </button>
        ${SCENARIO_CATEGORIES.map((c) => {
          const cnt = c.id === 'interview' ? interviewCount : lifeCount;
          return `<button class="cat-chip ${state.categoryFilter === c.id ? 'active' : ''}" data-action="filter-cat" data-cat="${c.id}">
            ${c.icon} ${c.id === 'interview' ? '面试' : '生活'} (${cnt})
          </button>`;
        }).join('')}
      </div>
      <button class="tiny-pill-btn" data-action="open-custom-modal" style="border-style:dashed;color:var(--blue);flex-shrink:0">
        ＋自定义
      </button>
    </div>

    <div class="scenario-grid">
      ${filtered
        .map((sc) => {
          const diffInfo = DIFFICULTY_LEVELS[sc.difficulty] || DIFFICULTY_LEVELS.normal;
          const best = bestScoreMap[sc.id];
          return `
          <div class="scenario-card ${sc.track === 'mining' ? 'mining-highlight' : ''}" role="button" tabindex="0" data-action="open-prep" data-scenario-id="${sc.id}">
            <div class="sc-head">
              <div class="sc-icon-box">${sc.icon}</div>
              <div class="sc-title-group">
                <div class="sc-title-row">
                  <h3 class="sc-title">${escapeHtml(sc.title)}</h3>
                  <span class="diff-badge diff-${sc.difficulty}">${diffInfo.label}</span>
                </div>
                <div class="sc-title-en">${escapeHtml(sc.titleEn)}</div>
              </div>
            </div>
            ${sc.badge ? `<div class="sc-track-badge ${sc.track === 'mining' ? 'track-mining' : sc.track === 'star' ? 'track-star' : 'track-new'}">${escapeHtml(sc.badge)}</div>` : ''}
            <div class="sc-goal-preview">🎯 ${escapeHtml(sc.goals?.[0] || '')}</div>
            <div class="sc-foot">
              <span>👤 ${escapeHtml(sc.roleName)}</span>
              <div style="display:flex;align-items:center;gap:6px">
                ${
                  sc.isCustom
                    ? `<span class="tiny-pill-btn" data-action="delete-custom-scenario" data-scenario-id="${sc.id}">删除</span>`
                    : ''
                }
                ${
                  best
                    ? `<span class="sc-best-score">🏆 最高 ${best}分</span>`
                    : `<span style="color:var(--brand-hover);font-weight:800">去挑战 →</span>`
                }
              </div>
            </div>
          </div>`;
        })
        .join('')}
    </div>
  `;
}

// ==================== 视图 1.5：专项特训室（表达三档升级 + 听力跟读文字版） ====================

function getFilteredUpgradeItems() {
  return state.upgradeCategory === 'all'
    ? EXPRESSION_UPGRADE_BANK
    : EXPRESSION_UPGRADE_BANK.filter((item) => item.category === state.upgradeCategory);
}

function getDictationPool() {
  if (state.dictSource === 'expressions') {
    const saved = getSavedExpressions().filter((e) => e.phrase && e.phrase.split(/\s+/).length >= 3);
    return saved.map((e, i) => ({
      id: `expr_dic_${e.id || i}`,
      category: 'expressions',
      categoryLabel: '⭐ 个人表达库',
      difficulty: 'normal',
      en: e.phrase,
      zh: e.meaning || e.scenarioTitle || '个人收藏表达',
      tip: '来自你的个人表达库，熟听熟写强化肌肉记忆！',
      focusWords: []
    }));
  }
  return state.dictCategory === 'all'
    ? DICTATION_BANK
    : DICTATION_BANK.filter((d) => d.category === state.dictCategory);
}

function renderStudioView(stats, settings, liveAi) {
  const activeTtsId = getActiveSpeakingId();
  return `
    <div class="page-title-bar">
      <h1>⚡ 专项特训室</h1>
      <span class="stat-pill ${liveAi ? 'ai-live' : 'ai-demo'}">${liveAi ? '✨ AI 实时指导' : '🎭 演示可体验'}</span>
    </div>

    <div class="segmented-tabs">
      <button class="seg-tab ${state.studioTab === 'upgrade' ? 'active' : ''}" data-action="set-studio-tab" data-tab="upgrade">
        ✨ 表达升级训练
      </button>
      <button class="seg-tab ${state.studioTab === 'dictation' ? 'active' : ''}" data-action="set-studio-tab" data-tab="dictation">
        🎧 听力跟读 (文字版)
      </button>
    </div>

    ${
      state.studioTab === 'upgrade'
        ? renderUpgradeTrainer(stats, liveAi, activeTtsId)
        : renderDictationTrainer(stats, activeTtsId)
    }
  `;
}

function renderUpgradeTrainer(stats, liveAi, activeTtsId) {
  const items = getFilteredUpgradeItems();
  const safeIdx = items.length ? state.upgradeIndex % items.length : 0;
  const currentItem = state.upgradeMode === 'bank' ? items[safeIdx] : null;
  const res = state.upgradeResult;

  return `
    <div class="duo-card" style="margin-bottom:12px;padding:12px 14px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:9px">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${[
            { id: 'all', label: '全部题库' },
            { id: 'mining', label: '⛏️ 矿业' },
            { id: 'interview', label: '💼 面试' },
            { id: 'life', label: '✈️ 生活' }
          ]
            .map(
              (c) => `
            <button class="tiny-pill-btn ${state.upgradeMode === 'bank' && state.upgradeCategory === c.id ? 'saved' : ''}" data-action="set-upgrade-cat" data-cat="${c.id}">${c.label}</button>`
            )
            .join('')}
        </div>
        <button class="tiny-pill-btn ${state.upgradeMode === 'custom' ? 'saved' : ''}" data-action="toggle-upgrade-mode">
          ${state.upgradeMode === 'custom' ? '← 返回题库' : '✍️ 自由命题'}
        </button>
      </div>
      <div style="font-size:12px;color:var(--text-muted);font-weight:700">
        已完成升级训练 <strong>${stats.upgradeCount}</strong> 句 · 个人表达库 <strong>${stats.expressionCount}</strong> 条 · 先写你的版本，再对比三档差距！
      </div>
    </div>

    <section class="duo-card" style="margin-bottom:14px">
      ${
        state.upgradeMode === 'bank' && currentItem
          ? `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="sc-track-badge ${currentItem.category === 'mining' ? 'track-mining' : currentItem.category === 'interview' ? 'track-star' : 'track-new'}" style="margin:0">${escapeHtml(currentItem.categoryLabel)}</span>
                <span style="font-size:12px;color:var(--text-muted);font-weight:700">${escapeHtml(currentItem.scene)}</span>
              </div>
              <span style="font-size:12px;font-weight:800;color:var(--brand-hover)">${safeIdx + 1} / ${items.length}</span>
            </div>

            <div class="upgrade-prompt-box">
              <div class="upgrade-prompt-label">请先用你自己的英文表达这句话：</div>
              <div class="upgrade-prompt-zh">「${escapeHtml(currentItem.zhIntent)}」</div>
              ${
                currentItem.hintKeywords?.length
                  ? `<div class="hint-kw-wrap" style="margin-top:9px;margin-bottom:0">
                      ${currentItem.hintKeywords
                        .map((kw) => `<button class="kw-chip" data-action="append-upgrade-kw" data-word="${escapeHtml(kw)}">+ ${escapeHtml(kw)}</button>`)
                        .join('')}
                    </div>`
                  : ''
              }
            </div>
          `
          : `
            <div class="form-group">
              <label class="form-label">你想表达的中文意思（自由命题）</label>
              <input id="upgrade-custom-zh" class="form-input" placeholder="例如：我想确认这个岗位是否提供海外安家补贴" value="${escapeHtml(state.upgradeCustomZh)}" />
            </div>
          `
      }

      <div class="form-group" style="margin-top:12px;margin-bottom:10px">
        <label class="form-label" for="upgrade-draft-input">你的英文版本（不用追求完美，先写出来再升级！）</label>
        <textarea id="upgrade-draft-input" class="form-input auto-tall-textarea" rows="3" placeholder="Write your own English version here...">${escapeHtml(state.upgradeDraft)}</textarea>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn-3d btn-primary" style="flex:1;min-width:170px" data-action="submit-upgrade" ${state.upgradeLoading ? 'disabled' : ''}>
          ${state.upgradeLoading ? '⏳ 正在生成三档升级...' : '✨ 生成三档升级与点评'}
        </button>
        ${
          state.upgradeMode === 'bank'
            ? `<button class="btn-3d btn-outline btn-sm" data-action="next-upgrade-item">下一题 →</button>`
            : ''
        }
      </div>
    </section>

    ${
      res
        ? `<section class="duo-card upgrade-result-card">
            <div class="upgrade-draft-eval">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:5px">
                <span style="font-weight:900;font-size:13.5px;color:var(--text-main)">🎯 你的版本定级：<span class="tier-badge tier-${res.draftTier === '地道版' ? 'native' : res.draftTier === '自然版' ? 'natural' : 'basic'}">${escapeHtml(res.draftTier)}</span></span>
                <span style="font-size:11.5px;color:var(--text-muted)">${res.isDemo ? '演示模式评估' : '✨ AI 实时评估'}</span>
              </div>
              <div style="font-size:13px;color:var(--text-secondary)">${escapeHtml(res.draftComment)}</div>
              ${
                res.corrections?.length
                  ? `<div style="margin-top:7px;display:flex;flex-wrap:wrap;gap:6px">
                      ${res.corrections
                        .map((c) => `<span class="corr-inline-chip">${escapeHtml(c.original)} → ${escapeHtml(c.corrected)}</span>`)
                        .join('')}
                    </div>`
                  : ''
              }
            </div>

            <div class="tier-ladder">
              ${[
                { key: 'basic', badge: 'Lv.1 能懂', cls: 'basic' },
                { key: 'natural', badge: 'Lv.2 自然', cls: 'natural' },
                { key: 'native', badge: 'Lv.3 地道', cls: 'native' }
              ]
                .map((tk) => {
                  const t = res.tiers?.[tk.key];
                  if (!t) return '';
                  const saved = isExpressionSaved(t.en);
                  const ttsId = `upg_${tk.key}`;
                  const speaking = activeTtsId === ttsId;
                  return `
                  <div class="tier-card tier-card-${tk.cls}">
                    <div class="tier-card-head">
                      <span class="tier-badge tier-${tk.cls}">${tk.badge}</span>
                      <div style="display:flex;gap:6px">
                        <button class="tiny-pill-btn ${speaking ? 'saved' : ''}" data-action="speak-text" data-tts-id="${ttsId}" data-text="${escapeHtml(t.en)}">${speaking ? '⏹' : '🔊 朗读'}</button>
                        <button
                          class="tiny-pill-btn ${saved ? 'saved' : ''}"
                          data-action="toggle-save-expr"
                          data-phrase="${escapeHtml(t.en)}"
                          data-meaning="${escapeHtml(currentItem?.zhIntent || state.upgradeCustomZh || '表达升级句式')}"
                          data-example="${escapeHtml(t.note || '')}"
                          data-scenario-title="${escapeHtml(currentItem?.scene || '表达升级训练')}"
                          data-tier="${escapeHtml(t.label)}"
                          data-source-type="upgrade"
                        >${saved ? '★ 已存库' : '☆ 存表达库'}</button>
                      </div>
                    </div>
                    <div class="tier-en">${renderTappableEnglish(t.en)}</div>
                    ${t.note ? `<div class="tier-note">💡 ${escapeHtml(t.note)}</div>` : ''}
                  </div>`;
                })
                .join('')}
            </div>

            ${
              res.diffPoints?.length
                ? `<div class="upgrade-diff-box">
                    <div style="font-weight:900;font-size:13px;color:#1e3a8a;margin-bottom:5px">🔍 三档核心差别拆解</div>
                    <ul>
                      ${res.diffPoints.map((dp) => `<li>${escapeHtml(dp)}</li>`).join('')}
                    </ul>
                  </div>`
                : ''
            }
          </section>`
        : ''
    }
  `;
}

function renderDictationTrainer(stats, activeTtsId) {
  const pool = getDictationPool();
  const safeIdx = pool.length ? state.dictIndex % pool.length : 0;
  const item = pool[safeIdx] || null;
  const isPlaying = item && activeTtsId === `dic_play_${item.id}`;
  const res = state.dictResult;

  const wordCount = item ? item.en.trim().split(/\s+/).length : 0;
  const initialsHint = item
    ? item.en
        .trim()
        .split(/\s+/)
        .map((w) => w.replace(/[^A-Za-z']/g, '').slice(0, 1) + '___')
        .join(' ')
    : '';

  return `
    <div class="duo-card" style="margin-bottom:12px;padding:12px 14px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${[
            { id: 'all', label: '全部 (24)' },
            { id: 'mining', label: '⛏️ 矿业' },
            { id: 'interview', label: '💼 面试' },
            { id: 'life', label: '✈️ 生活' }
          ]
            .map(
              (c) => `<button class="tiny-pill-btn ${state.dictSource === 'bank' && state.dictCategory === c.id ? 'saved' : ''}" data-action="set-dict-cat" data-cat="${c.id}">${c.label}</button>`
            )
            .join('')}
        </div>
        <button class="tiny-pill-btn ${state.dictSource === 'expressions' ? 'saved' : ''}" data-action="toggle-dict-source">
          ${state.dictSource === 'expressions' ? '← 内置题库' : '⭐ 练表达库'}
        </button>
      </div>
      <div style="font-size:12px;color:var(--text-muted);font-weight:700">
        已听写 <strong>${stats.dictationCount}</strong> 句 · 平均准确率 <strong>${stats.dictationCount ? `${stats.avgDictationAccuracy}%` : '--'}</strong> · 不用麦克风，练听力+拼写双提升！
      </div>
    </div>

    ${
      !item
        ? `<div class="duo-card" style="text-align:center;padding:28px 16px;color:var(--text-muted)">
            ${renderSealMascot('empty', 56)}
            <p style="font-weight:800;margin:10px 0 6px">你的表达库里还没有 3 个词以上的完整句子</p>
            <p style="font-size:12.5px;margin:0 0 12px">先去表达升级或对话中收藏几句地道短语，再来听写复习吧！</p>
            <button class="btn-3d btn-primary btn-sm" data-action="toggle-dict-source">切换回内置 24 句题库</button>
          </div>`
        : `
          <section class="duo-card dictation-card" style="margin-bottom:14px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="sc-track-badge ${item.category === 'mining' ? 'track-mining' : 'track-star'}" style="margin:0">${escapeHtml(item.categoryLabel)}</span>
                <span class="diff-badge diff-${item.difficulty || 'normal'}">${DIFFICULTY_LEVELS[item.difficulty || 'normal']?.label || '正常'}</span>
              </div>
              <span style="font-size:12px;font-weight:800;color:var(--blue)">${safeIdx + 1} / ${pool.length}</span>
            </div>

            <div class="dict-player-box">
              <button class="dict-play-btn ${isPlaying ? 'playing' : ''}" data-action="play-dictation">
                <span class="dict-play-icon">${isPlaying ? '⏹' : '🔊'}</span>
                <span>${isPlaying ? '播放中 · 点击停止' : '点击播放英文原句'}</span>
                ${isPlaying ? `<span class="wave-bars"><i></i><i></i><i></i><i></i></span>` : ''}
              </button>
              <div class="dict-speed-row">
                ${[0.75, 0.9, 1.0, 1.15]
                  .map(
                    (spd) => `<button class="tiny-pill-btn ${state.dictRate === spd ? 'saved' : ''}" data-action="set-dict-rate" data-rate="${spd}">${spd}x</button>`
                  )
                  .join('')}
              </div>
              <div class="dict-hint-btns">
                <button class="tiny-pill-btn" data-action="set-dict-hint" data-level="1">🧩 词数与首字母</button>
                <button class="tiny-pill-btn" data-action="set-dict-hint" data-level="2">🇨🇳 看中文意思</button>
                <button class="tiny-pill-btn" data-action="peek-dictation">👁️ 偷看3秒原文</button>
              </div>

              ${
                state.dictHintLevel >= 1
                  ? `<div class="dict-hint-box">共 <strong>${wordCount}</strong> 词：<code>${escapeHtml(initialsHint)}</code></div>`
                  : ''
              }
              ${
                state.dictHintLevel >= 2
                  ? `<div class="dict-hint-box" style="background:#eff6ff;border-color:#bfdbfe;color:#1e40af">中文：${escapeHtml(item.zh)}</div>`
                  : ''
              }
              ${
                state.dictPeekOpen
                  ? `<div class="dict-hint-box" style="background:#fffbeb;border-color:#fde68a;color:#92400e;font-weight:800">${escapeHtml(item.en)}</div>`
                  : ''
              }
            </div>

            <div class="form-group" style="margin-top:12px;margin-bottom:10px">
              <label class="form-label" for="dictation-input-box">打字复述你听到的英文（忽略大小写与标点）：</label>
              <textarea id="dictation-input-box" class="form-input" rows="2" placeholder="Type exactly what you hear...">${escapeHtml(state.dictInput)}</textarea>
            </div>

            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn-3d btn-primary" style="flex:1;min-width:150px" data-action="check-dictation">✅ 提交比对纠错</button>
              <button class="btn-3d btn-outline btn-sm" data-action="next-dictation">下一句 →</button>
            </div>
          </section>

          ${
            res
              ? `<section class="duo-card dict-result-card">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;flex-wrap:wrap">
                    <div style="display:flex;align-items:center;gap:8px">
                      <span class="dict-score-badge ${res.accuracy >= 85 ? 'high' : res.accuracy >= 65 ? 'mid' : 'low'}">${res.accuracy}% 准确</span>
                      <span style="font-size:12.5px;color:var(--text-secondary);font-weight:700">命中 ${res.matchedCount}/${res.totalExpected} 词</span>
                    </div>
                    <button
                      class="tiny-pill-btn ${isExpressionSaved(item.en) ? 'saved' : ''}"
                      data-action="toggle-save-expr"
                      data-phrase="${escapeHtml(item.en)}"
                      data-meaning="${escapeHtml(item.zh)}"
                      data-example="${escapeHtml(item.tip || '')}"
                      data-scenario-title="听力跟读精选"
                      data-source-type="dictation"
                    >${isExpressionSaved(item.en) ? '★ 已收藏' : '☆ 收藏原句'}</button>
                  </div>

                  <div class="diff-legend">
                    <span><i class="dot-ok"></i>正确</span>
                    <span><i class="dot-typo"></i>拼写偏差</span>
                    <span><i class="dot-miss"></i>漏听</span>
                    <span><i class="dot-extra"></i>多词</span>
                  </div>

                  <div class="diff-token-stream">
                    ${res.tokens
                      .map((tk) => {
                        if (tk.status === 'correct') {
                          return `<span class="dtk dtk-ok">${escapeHtml(tk.expected)}</span>`;
                        }
                        if (tk.status === 'typo') {
                          return `<span class="dtk dtk-typo" title="你写了：${escapeHtml(tk.actual)}"><s>${escapeHtml(tk.actual)}</s>→${escapeHtml(tk.expected)}</span>`;
                        }
                        if (tk.status === 'missing') {
                          return `<span class="dtk dtk-miss">${escapeHtml(tk.expected)}</span>`;
                        }
                        return `<span class="dtk dtk-extra"><s>${escapeHtml(tk.actual)}</s></span>`;
                      })
                      .join('')}
                  </div>

                  <div class="dict-ref-box">
                    <div style="font-weight:800;font-size:14.5px;color:#0f172a">${renderTappableEnglish(item.en)}</div>
                    <div style="font-size:12.8px;color:var(--text-secondary);margin-top:3px">${escapeHtml(item.zh)}</div>
                    ${item.tip ? `<div style="font-size:12px;color:#0f766e;margin-top:5px">🎧 听力贴士：${escapeHtml(item.tip)}</div>` : ''}
                  </div>
                </section>`
              : ''
          }
        `
    }
  `;
}

// ==================== 视图 2：沉浸式对话练习页（含每答纠错反馈卡） ====================

function renderChatView(settings, liveAi) {
  const sess = state.activeSession;
  if (!sess) return '';

  const { scenario, difficulty, messages } = sess;
  const diffObj = DIFFICULTY_LEVELS[difficulty] || DIFFICULTY_LEVELS.normal;
  const userTurnCount = messages.filter((m) => m.role === 'user').length;
  const targetTurns = scenario.targetTurns || 5;
  const pct = Math.min(100, Math.round((userTurnCount / targetTurns) * 100));
  const activeTtsId = getActiveSpeakingId();

  return `
    <header class="chat-topbar">
      <div class="chat-topbar-row1">
        <button class="chat-back-btn" data-action="exit-chat" title="返回场景列表">←</button>
        <div class="chat-scenario-info">
          <div class="chat-scenario-title">
            ${scenario.icon} ${escapeHtml(scenario.title)}
            <span class="diff-badge diff-${difficulty}" style="margin-left:4px;vertical-align:middle">${diffObj.label}</span>
          </div>
          <div class="chat-role-sub">对话角色：${escapeHtml(scenario.roleName)} · ${escapeHtml(scenario.roleTitle)}</div>
        </div>
        <button class="chat-finish-btn btn-3d ${userTurnCount >= 1 ? 'btn-amber' : 'btn-outline'}"
          data-action="finish-session"
          ${sess.reviewing || sess.sending ? 'disabled' : ''}
        >
          ${sess.reviewing ? '复盘中...' : '🏁 结束复盘'}
        </button>
      </div>

      <div class="chat-topbar-row2">
        <div class="goal-progress-wrap">
          <div class="goal-progress-track">
            <div class="goal-progress-fill" style="width:${pct}%"></div>
          </div>
          <span class="goal-progress-text">进度 ${userTurnCount}/${targetTurns} 轮</span>
        </div>
        <div class="chat-tool-toggles">
          <button
            class="mini-toggle ${settings.showTranslation ? 'active' : ''}"
            data-action="toggle-global-trans"
            title="全局中英对照开关"
          >中英${settings.showTranslation ? '✓' : ''}</button>
          <button
            class="mini-toggle"
            data-action="cycle-tts-speed"
            title="点击切换朗读语速"
          >🔊 ${settings.ttsRate}x</button>
        </div>
      </div>
    </header>

    <div class="chat-stream-wrap">
    <div class="chat-stream" id="chat-stream">
      <div class="chat-tip-banner">
        <span>${
          liveAi
            ? '✨ 真人 AI 自由对话中 · 点任意英文单词可即时查义'
            : '🎭 演示模式（内置剧本+智能语法纠错） · 点任意英文词可查义'
        }</span>
        ${
          !liveAi
            ? `<button style="color:var(--blue);font-weight:800;font-size:12px;flex-shrink:0" data-action="nav" data-route="settings">填Key解锁 →</button>`
            : ''
        }
      </div>

      ${messages
        .map((msg, idx) =>
          msg.role === 'assistant'
            ? renderAiMessageBubble(msg, scenario, settings, sess, activeTtsId)
            : renderUserMessageWithFeedback(msg, idx, messages.length, scenario, settings, sess, activeTtsId)
        )
        .join('')}

      ${
        sess.sending
          ? `<div class="msg-row-ai typing-enter" id="chat-typing-row">
              <div class="ai-avatar">${scenario.icon}</div>
              <div class="ai-bubble">
                <div class="ai-speaker-name">${escapeHtml(scenario.roleName)} 正在思考与诊断你的回答...</div>
                <div class="typing-dots"><span></span><span></span><span></span></div>
              </div>
            </div>`
          : ''
      }

      ${
        sess.reviewing
          ? `<div class="duo-card" style="text-align:center;background:#ecfdf5;border-color:#86efac">
              ${renderSealMascot('cheer', 54)}
              <div style="font-weight:900;color:#065f46;margin-top:6px">正在为你汇总整场对话，生成深度口语复盘报告...</div>
            </div>`
          : ''
      }
    </div>
    <button type="button" class="scroll-bottom-fab" id="scroll-bottom-fab" data-action="scroll-to-bottom" aria-label="回到底部最新消息">
      ↓ 回到底部
    </button>
    </div>

    <footer class="chat-dock">
      ${sess.hintOpen ? renderHintDrawer(sess) : ''}
      ${sess.phrasesOpen ? renderQuickPhrasesDrawer(scenario, settings) : ''}

      <div class="dock-helper-row">
        <div class="helper-btns">
          <button class="helper-pill" data-action="toggle-hint" ${sess.sending ? 'disabled' : ''}>
            💡 ${sess.hintLoading ? '生成提示中...' : '我想不出来'}
          </button>
          ${
            scenario.keyPhrases?.length
              ? `<button class="helper-pill secondary" data-action="toggle-phrases-drawer">
                  📖 核心表达 (${scenario.keyPhrases.length})
                </button>`
              : ''
          }
        </div>
        <span style="font-size:11.5px;color:var(--text-muted);font-weight:700">纯打字作答 · 无需语音</span>
      </div>

      <div class="dock-input-row">
        <textarea
          id="chat-input-box"
          class="chat-textarea"
          rows="1"
          placeholder="用英文打字回答… (Enter发送)"
          ${sess.sending || sess.reviewing ? 'disabled' : ''}
        ></textarea>
        <button
          class="btn-3d btn-primary send-btn"
          data-action="send-answer"
          ${sess.sending || sess.reviewing ? 'disabled' : ''}
        >发送</button>
      </div>
    </footer>
  `;
}

function renderAiMessageBubble(msg, scenario, settings, sess, activeTtsId, { animateEnter = false, isStreaming = false } = {}) {
  const showZh = settings.showTranslation || Boolean(sess.transOpenMap?.[msg.id]);
  const ttsId = `tts_msg_${msg.id}`;
  const isSpeaking = activeTtsId === ttsId;
  const streamingNow = isStreaming || (sess.streamingMsgId === msg.id);
  const displayEn = streamingNow
    ? `<span class="stream-text">${escapeHtml(msg.content || '')}</span><span class="stream-cursor" aria-hidden="true"></span>`
    : renderTappableEnglish(msg.content);

  return `
    <div class="msg-row-ai ${animateEnter ? 'msg-enter-ai' : ''}" id="msg-row-${msg.id}">
      <div class="ai-avatar">${scenario.icon}</div>
      <div class="ai-bubble ${streamingNow ? 'is-streaming' : ''}" id="ai-bubble-${msg.id}" data-action="${streamingNow ? 'skip-stream' : ''}" data-msg-id="${msg.id}">
        <div class="ai-speaker-name">${escapeHtml(scenario.roleName)}</div>
        <div class="bubble-en-text" id="stream-en-${msg.id}">${displayEn}</div>
        ${
          msg.translation
            ? `<div class="bubble-zh-text ${showZh && !streamingNow ? 'bubble-zh-reveal' : 'is-hidden'}" id="msg-zh-${msg.id}">${escapeHtml(msg.translation)}</div>`
            : `<div class="bubble-zh-text is-hidden" id="msg-zh-${msg.id}"></div>`
        }
        <div class="bubble-actions ${streamingNow ? 'is-hidden' : ''}" id="msg-actions-${msg.id}">
          <button
            class="bubble-act-btn ${isSpeaking ? 'speaking' : ''}"
            data-action="speak-text"
            data-tts-id="${ttsId}"
            data-text="${escapeHtml(msg.content)}"
          >
            ${isSpeaking ? '⏹ 停止朗读' : '🔊 朗读跟读'}
          </button>
          ${
            msg.translation
              ? `<button class="bubble-act-btn" data-action="toggle-msg-trans" data-msg-id="${msg.id}">
                  译 ${showZh ? '收起' : '中文'}
                </button>`
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

function renderFeedbackCardHtml(msg, scenario, sess, activeTtsId, { animateEnter = false } = {}) {
  const fb = msg.feedback;
  if (!fb) return '';
  const isCollapsed = Boolean(sess.collapsedMap[msg.id]);
  const corrCount = fb.corrections?.length || 0;
  const avgTurnScore = Math.round(
    ((fb.scores?.fluency || 80) + (fb.scores?.accuracy || 80) + (fb.scores?.vocabulary || 80)) / 3
  );

  return `
      <div class="feedback-card ${corrCount === 0 ? 'perfect' : ''} ${isCollapsed ? 'is-collapsed' : ''} ${animateEnter ? 'fb-enter' : ''}" id="fb-card-${msg.id}">
        <button class="fb-header" data-action="toggle-feedback-card" data-msg-id="${msg.id}">
          <div class="fb-header-left">
            <span class="fb-score-pill">🌟 ${avgTurnScore}分</span>
            <span class="fb-status-tag ${corrCount === 0 ? 'all-good' : 'has-fix'}">
              ${corrCount === 0 ? '✨ 语法自然 · 含地道升级' : `🔧 ${corrCount}处纠错 + 地道改写`}
            </span>
            <span class="fb-subscores">流利 ${fb.scores?.fluency} · 准确 ${fb.scores?.accuracy} · 词汇 ${fb.scores?.vocabulary}</span>
          </div>
          <span class="fb-chevron" id="fb-chev-${msg.id}">${isCollapsed ? '展开 ▾' : '收起 ▴'}</span>
        </button>

        <div class="fb-collapse-wrap">
          <div class="fb-collapse-inner">
            <div class="fb-body">
                <!-- 1. 亮点鼓励表扬 -->
                <div class="fb-praise-box">
                  <span style="font-size:18px;line-height:1">👏</span>
                  <div><strong>亮点肯定：</strong>${escapeHtml(fb.praise)}</div>
                </div>

                <!-- 2. 逐条纠错 -->
                <div>
                  <div class="fb-section-label">
                    <span>🔍 逐条纠错诊断</span>
                    ${corrCount > 0 ? `<span style="font-size:11px;color:var(--rose)">已自动收入错题本</span>` : ''}
                  </div>
                  ${
                    corrCount === 0
                      ? `<div style="font-size:12.8px;color:#059669;background:#ecfdf5;padding:8px 11px;border-radius:11px;font-weight:700">
                          ✅ 本句语法、时态与介词搭配准确自然，没有硬伤！可以看看下方更母语化的升级表达。
                        </div>`
                      : `<div class="corr-list">
                          ${fb.corrections
                            .map(
                              (c) => `
                            <div class="corr-item">
                              <div class="corr-top">
                                <span class="corr-type-tag">${escapeHtml(c.type)}</span>
                                <span class="corr-wrong">${escapeHtml(c.original)}</span>
                                <span class="corr-arrow">→</span>
                                <span class="corr-right">${escapeHtml(c.corrected)}</span>
                              </div>
                              <div class="corr-reason">${escapeHtml(c.reason)}</div>
                            </div>`
                            )
                            .join('')}
                        </div>`
                  }
                </div>

                <!-- 3. 更地道的说法 -->
                ${
                  fb.betterExpressions?.length
                    ? `<div>
                        <div class="fb-section-label"><span>💡 更地道的母语说法（点词可查义）</span></div>
                        <div class="better-list">
                          ${fb.betterExpressions
                            .map((be, bIdx) => {
                              const saved = isExpressionSaved(be.text);
                              const ttsId = `tts_be_${msg.id}_${bIdx}`;
                              const speaking = activeTtsId === ttsId;
                              return `
                              <div class="better-item">
                                <div class="better-en">${renderTappableEnglish(be.text)}</div>
                                <div class="better-reason">💬 ${escapeHtml(be.reason)}</div>
                                <div class="better-actions">
                                  <button
                                    class="tiny-pill-btn ${speaking ? 'saved' : ''}"
                                    data-action="speak-text"
                                    data-tts-id="${ttsId}"
                                    data-text="${escapeHtml(be.text)}"
                                  >${speaking ? '⏹ 停止' : '🔊 朗读'}</button>
                                  <button
                                    class="tiny-pill-btn ${saved ? 'saved' : ''}"
                                    data-action="toggle-save-expr"
                                    data-phrase="${escapeHtml(be.text)}"
                                    data-meaning="地道口语升级表达"
                                    data-example="${escapeHtml(be.reason)}"
                                    data-scenario-title="${escapeHtml(scenario.title)}"
                                  >${saved ? '★ 已收藏' : '☆ 收藏句式'}</button>
                                </div>
                              </div>`;
                            })
                            .join('')}
                        </div>
                      </div>`
                    : ''
                }
            </div>
          </div>
        </div>
      </div>
  `;
}

function renderUserMessageWithFeedback(msg, idx, totalLen, scenario, settings, sess, activeTtsId, { animateEnter = false } = {}) {
  if (msg.failed) {
    return `
      <div class="msg-group-user ${animateEnter ? 'msg-enter-user' : ''}" id="msg-user-group-${msg.id}">
        <div class="user-bubble is-failed">${escapeHtml(msg.content)}</div>
        <button type="button" class="retry-send-btn" data-action="retry-failed-msg" data-msg-id="${msg.id}">
          ⚠️ 发送失败 · 点此重发
        </button>
      </div>
    `;
  }
  const fb = msg.feedback;
  if (!fb) {
    return `
      <div class="msg-group-user ${animateEnter ? 'msg-enter-user' : ''}" id="msg-user-group-${msg.id}">
        <div class="user-bubble">${escapeHtml(msg.content)}</div>
        ${sess.sending ? `<div class="diagnosing-pill" id="diag-pill-${msg.id}">🔍 教练正在诊断这句英文...</div>` : ''}
      </div>
    `;
  }

  return `
    <div class="msg-group-user ${animateEnter ? 'msg-enter-user' : ''}" id="msg-user-group-${msg.id}">
      <div class="user-bubble">${escapeHtml(msg.content)}</div>
      ${renderFeedbackCardHtml(msg, scenario, sess, activeTtsId)}
    </div>
  `;
}

function renderHintDrawer(sess) {
  const hints = sess.hintData;
  if (!hints) return '';

  return `
    <div class="hint-drawer">
      <div class="hint-drawer-head">
        <span>💡 开口思路脚手架（点击句型开头可填入输入框，自己补全 ___ 部分）</span>
        <button data-action="close-hint" style="font-weight:900;color:#92400e">✕</button>
      </div>
      <div class="hint-starters">
        ${(hints.starters || [])
          .map(
            (st) => `
          <button class="starter-chip" data-action="insert-starter" data-starter="${escapeHtml(st)}">
            ✍️ ${escapeHtml(st)}
          </button>`
          )
          .join('')}
      </div>
      ${
        hints.keywords?.length
          ? `<div class="hint-kw-wrap">
              ${hints.keywords
                .map(
                  (kw) => `
                <button class="kw-chip" data-action="insert-keyword" data-word="${escapeHtml(kw.word)}">
                  + ${escapeHtml(kw.word)} <span>${escapeHtml(kw.zh)}</span>
                </button>`
                )
                .join('')}
            </div>`
          : ''
      }
      ${hints.tip ? `<div class="hint-tip-line">🧭 提示：${escapeHtml(hints.tip)}</div>` : ''}
    </div>
  `;
}

function renderQuickPhrasesDrawer(scenario) {
  return `
    <div class="hint-drawer" style="background:#eff6ff;border-color:#93c5fd">
      <div class="hint-drawer-head" style="color:#1e40af">
        <span>📖 本场景高频地道词句（点击可插入或朗读）</span>
        <button data-action="toggle-phrases-drawer" style="font-weight:900;color:#1e40af">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        ${(scenario.keyPhrases || [])
          .map(
            (kp, i) => `
          <div style="background:#fff;border-radius:10px;padding:7px 10px;border:1px solid #bfdbfe;display:flex;justify-content:space-between;align-items:center;gap:8px">
            <div>
              <div style="font-weight:800;font-size:13px;color:#1e3a8a">${escapeHtml(kp.phrase)} <span style="font-weight:500;color:#64748b;font-size:11.5px">${escapeHtml(kp.phonetic || '')}</span></div>
              <div style="font-size:12px;color:#475569">${escapeHtml(kp.meaning)}</div>
            </div>
            <div style="display:flex;gap:5px;flex-shrink:0">
              <button class="tiny-pill-btn" data-action="speak-text" data-tts-id="kp_chat_${i}" data-text="${escapeHtml(kp.phrase)}">🔊</button>
              <button class="tiny-pill-btn" data-action="insert-keyword" data-word="${escapeHtml(kp.phrase)}">填入</button>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

// ==================== 视图 3：结束练习深度复盘报告页 ====================

function renderReviewView(settings) {
  const sessRecord = state.viewingSession;
  if (!sessRecord || !sessRecord.review) {
    return `<div class="duo-card"><p>未找到复盘数据</p><button class="btn-3d btn-primary" data-action="nav" data-route="home">返回首页</button></div>`;
  }

  const rev = sessRecord.review;
  const dims = rev.dimensions || { fluency: 80, accuracy: 80, vocabulary: 80, interaction: 80 };
  const diffLabel = DIFFICULTY_LEVELS[sessRecord.difficulty]?.label || '正常';
  const activeTtsId = getActiveSpeakingId();

  return `
    <div class="review-header-card">
      <div class="review-nav-row">
        <button class="btn-3d btn-outline btn-sm" data-action="nav" data-route="home">← 返回场景大厅</button>
        <span class="diff-badge diff-${sessRecord.difficulty}">
          ${sessRecord.scenarioIcon || '💬'} ${escapeHtml(sessRecord.scenarioTitle)} · ${diffLabel}
        </span>
      </div>

      <div class="review-hero-flex">
        ${renderScoreRingSvg(rev.overallScore, 112)}
        <div class="dim-bars-grid">
          ${renderDimBar('流利连贯', dims.fluency, '#8b5cf6')}
          ${renderDimBar('语法准确', dims.accuracy, '#3b82f6')}
          ${renderDimBar('词汇地道', dims.vocabulary, '#f59e0b')}
          ${renderDimBar('互动推进', dims.interaction, '#10b981')}
        </div>
      </div>

      <div style="display:flex;gap:14px;margin-top:11px;font-size:12.5px;font-weight:800;color:#065f46">
        <span>💬 完成对话 ${sessRecord.turnCount} 轮</span>
        <span>⌨️ 英文输出 ${sessRecord.wordCount} 词</span>
        <span>📅 ${formatFriendlyDate(sessRecord.createdAt)}</span>
      </div>

      <div class="review-summary-box">
        ${renderSealMascot('cheer', 44)}
        <div>
          <div style="font-weight:900;font-size:13px;color:#0f766e;margin-bottom:2px">导师整体复盘点评</div>
          <div>${escapeHtml(rev.summary)}</div>
          ${rev.fallbackNote ? `<div style="font-size:11.5px;color:#b45309;margin-top:4px">注：${escapeHtml(rev.fallbackNote)}</div>` : ''}
        </div>
      </div>
    </div>

    <div class="segmented-tabs">
      <button class="seg-tab ${state.reviewTab === 'report' ? 'active' : ''}" data-action="set-review-tab" data-tab="report">
        📊 深度复盘报告
      </button>
      <button class="seg-tab ${state.reviewTab === 'transcript' ? 'active' : ''}" data-action="set-review-tab" data-tab="transcript">
        💬 回看对话与逐轮纠错 (${sessRecord.turnCount}轮)
      </button>
    </div>

    ${
      state.reviewTab === 'transcript'
        ? renderReplayTranscript(sessRecord, settings, activeTtsId)
        : renderReviewReportSections(sessRecord, rev, activeTtsId)
    }
  `;
}

function renderDimBar(label, val, color) {
  const safe = Math.max(0, Math.min(100, Math.round(Number(val) || 80)));
  return `
    <div class="dim-bar-item">
      <div class="dim-bar-label"><span>${label}</span><span>${safe}</span></div>
      <div class="dim-bar-track">
        <div class="dim-bar-fill" style="width:${safe}%;background:${color}"></div>
      </div>
    </div>
  `;
}

function renderReviewReportSections(sessRecord, rev, activeTtsId) {
  const hasErrors = Array.isArray(rev.typicalMistakes) && rev.typicalMistakes.length > 0;

  return `
    <!-- 1. 高频错误类型统计与典型例句对照 -->
    <section class="duo-card review-section-card">
      <h2 class="section-h2">
        <span>🔍 高频错误统计与错句对照</span>
        ${hasErrors ? `<span style="font-size:12px;color:var(--text-muted);font-weight:700">已同步至错题本</span>` : ''}
      </h2>
      ${
        !hasErrors
          ? `<div style="background:#ecfdf5;border:1.5px solid #a7f3d0;border-radius:14px;padding:13px;color:#065f46;font-weight:700;font-size:13.8px">
              🎉 太赞了！本次练习没有检出明显的语法、介词或中式英语硬伤，准确度表现非常稳健！
            </div>`
          : `
            <div class="err-stat-chips">
              ${(rev.errorBreakdown || [])
                .map((eb) => `<span class="err-stat-chip">${escapeHtml(eb.type)} × ${eb.count}次</span>`)
                .join('')}
            </div>
            <div class="corr-list">
              ${rev.typicalMistakes
                .map(
                  (tm, idx) => `
                <div class="corr-item">
                  <div class="corr-top">
                    <span class="corr-type-tag">${escapeHtml(tm.type)}</span>
                    <span class="corr-wrong">${escapeHtml(tm.wrong)}</span>
                    <span class="corr-arrow">→</span>
                    <span class="corr-right">${escapeHtml(tm.right)}</span>
                    <button class="tiny-pill-btn" style="margin-left:auto" data-action="speak-text" data-tts-id="rev_tm_${idx}" data-text="${escapeHtml(tm.right)}">🔊</button>
                  </div>
                  <div class="corr-reason">${escapeHtml(tm.explanation)}</div>
                </div>`
                )
                .join('')}
            </div>`
      }
    </section>

    <!-- 2. 本次学到的地道表达/生词清单 -->
    <section class="duo-card review-section-card">
      <h2 class="section-h2">
        <span>🌟 本次地道表达与词汇清单</span>
        <button class="tiny-pill-btn" data-action="save-all-review-expr">⭐ 一键全部收藏</button>
      </h2>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${(rev.learnedExpressions || [])
          .map((item, i) => {
            const saved = isExpressionSaved(item.phrase);
            const ttsId = `rev_exp_${i}`;
            const speaking = activeTtsId === ttsId;
            return `
            <div style="background:var(--bg-subtle);border:1.5px solid var(--border-card);border-radius:14px;padding:11px 13px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                <div>
                  <span style="font-size:15px;font-weight:900;color:#1e3a8a">${renderTappableEnglish(item.phrase)}</span>
                  ${item.phonetic ? `<span style="font-size:12px;color:var(--text-muted);margin-left:6px">${escapeHtml(item.phonetic)}</span>` : ''}
                </div>
                <div style="display:flex;gap:6px">
                  <button class="tiny-pill-btn ${speaking ? 'saved' : ''}" data-action="speak-text" data-tts-id="${ttsId}" data-text="${escapeHtml(item.phrase)}">
                    ${speaking ? '⏹' : '🔊 朗读'}
                  </button>
                  <button
                    class="tiny-pill-btn ${saved ? 'saved' : ''}"
                    data-action="toggle-save-expr"
                    data-phrase="${escapeHtml(item.phrase)}"
                    data-phonetic="${escapeHtml(item.phonetic || '')}"
                    data-meaning="${escapeHtml(item.meaning)}"
                    data-example="${escapeHtml(item.example)}"
                    data-scenario-title="${escapeHtml(sessRecord.scenarioTitle)}"
                  >${saved ? '★ 已收藏' : '☆ 收藏'}</button>
                </div>
              </div>
              <div style="font-size:13px;font-weight:700;color:var(--text-main);margin-top:4px">${escapeHtml(item.meaning)}</div>
              ${item.example ? `<div style="font-size:12.5px;color:var(--text-secondary);margin-top:3px">例：${renderTappableEnglish(item.example)}</div>` : ''}
            </div>`;
          })
          .join('')}
      </div>
    </section>

    <!-- 3. 关键回答的优化版高分范文 -->
    ${
      rev.modelAnswers?.length
        ? `<section class="duo-card review-section-card">
            <h2 class="section-h2"><span>🏆 关键回答的高分优化范文（可背诵母版）</span></h2>
            ${rev.modelAnswers
              .map((ma, idx) => {
                const ttsId = `rev_ma_${idx}`;
                const speaking = activeTtsId === ttsId;
                return `
                <div class="model-answer-card">
                  ${ma.prompt ? `<div class="ma-prompt">提问：${escapeHtml(ma.prompt)}</div>` : ''}
                  ${ma.yourDraft ? `<div class="ma-draft"><strong>你的原回答：</strong>${escapeHtml(ma.yourDraft)}</div>` : ''}
                  <div class="ma-upgraded">
                    <div class="ma-upgraded-en">${renderTappableEnglish(ma.upgradedEn)}</div>
                    ${ma.upgradedZh ? `<div class="ma-upgraded-zh">${escapeHtml(ma.upgradedZh)}</div>` : ''}
                    <div style="display:flex;gap:8px;margin-top:9px;flex-wrap:wrap">
                      <button class="tiny-pill-btn ${speaking ? 'saved' : ''}" data-action="speak-text" data-tts-id="${ttsId}" data-text="${escapeHtml(ma.upgradedEn)}">
                        ${speaking ? '⏹ 停止朗读' : '🔊 朗读背诵'}
                      </button>
                      <button class="tiny-pill-btn" data-action="copy-text" data-text="${escapeHtml(ma.upgradedEn)}">📋 复制范文</button>
                    </div>
                  </div>
                  ${ma.highlights ? `<div class="ma-highlight">✨ <strong>升级拆解：</strong>${escapeHtml(ma.highlights)}</div>` : ''}
                </div>`;
              })
              .join('')}
          </section>`
        : ''
    }

    <!-- 4. 下一步练习建议 -->
    <section class="duo-card review-section-card">
      <h2 class="section-h2"><span>🧭 下一步进阶建议</span></h2>
      <ul style="margin:0 0 14px;padding-left:18px;color:var(--text-secondary);font-size:13.5px;display:flex;flex-direction:column;gap:6px">
        ${(rev.nextSteps?.focusPoints || []).map((fp) => `<li>${escapeHtml(fp)}</li>`).join('')}
      </ul>

      ${
        rev.nextSteps?.recommendedScenarioId
          ? `<div style="background:linear-gradient(135deg,#eff6ff,#e6fcf5);border:2px solid #93c5fd;border-radius:16px;padding:13px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
              <div>
                <div style="font-size:12px;font-weight:800;color:var(--blue)">推荐下一站串联场景</div>
                <div style="font-size:16px;font-weight:900;color:var(--text-main);margin-top:2px">
                  ${escapeHtml(rev.nextSteps.recommendedScenarioTitle || '进阶场景')}
                </div>
                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px">${escapeHtml(rev.nextSteps.reason || '')}</div>
              </div>
              <button class="btn-3d btn-primary btn-sm" data-action="open-prep" data-scenario-id="${escapeHtml(rev.nextSteps.recommendedScenarioId)}">
                🚀 立即去练
              </button>
            </div>`
          : ''
      }

      <div style="display:flex;gap:10px;margin-top:14px">
        <button class="btn-3d btn-outline btn-block" data-action="open-prep" data-scenario-id="${escapeHtml(sessRecord.scenarioId)}">
          🔄 再练一次本场景
        </button>
        <button class="btn-3d btn-blue btn-block" data-action="nav" data-route="records">
          📈 查看分数趋势
        </button>
      </div>
    </section>
  `;
}

function renderReplayTranscript(sessRecord, settings, activeTtsId) {
  const scenario = findAnyScenario(sessRecord.scenarioId) || {
    icon: sessRecord.scenarioIcon || '💬',
    title: sessRecord.scenarioTitle,
    roleName: 'AI Partner'
  };
  const fakeSess = { collapsedMap: {}, transOpenMap: {} };
  const replaySettings = { ...settings, showTranslation: true };

  return `
    <div style="display:flex;flex-direction:column;gap:14px">
      ${(sessRecord.messages || [])
        .map((m, idx, arr) =>
          m.role === 'assistant'
            ? renderAiMessageBubble(m, scenario, replaySettings, fakeSess, activeTtsId)
            : renderUserMessageWithFeedback(m, idx, arr.length, scenario, replaySettings, fakeSess, activeTtsId)
        )
        .join('')}
    </div>
  `;
}

// ==================== 视图 4：学习记录与分数趋势页 ====================

function renderRecordsView(stats) {
  const sessions = getSessions();
  const filteredSessions =
    state.historyCategoryFilter === 'all'
      ? sessions
      : sessions.filter((s) => s.category === state.historyCategoryFilter);

  const metricTabs = [
    { id: 'overall', label: '综合分' },
    { id: 'accuracy', label: '准确度' },
    { id: 'fluency', label: '流利度' },
    { id: 'vocabulary', label: '词汇' },
    { id: 'interaction', label: '互动' }
  ];

  return `
    <div class="page-title-bar">
      <h1>📊 学习数据与能力雷达</h1>
    </div>

    <div class="stats-4-grid">
      <div class="stat-tile">
        <div class="stat-tile-val" style="color:#d97706">🔥 ${stats.streakDays}</div>
        <div class="stat-tile-label">连续练习天数</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-val" style="color:var(--brand-hover)">${stats.weeklyCompleted}/${stats.weeklyGoal}</div>
        <div class="stat-tile-label">本周目标次数</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-val" style="color:var(--blue)">${stats.totalWords}</div>
        <div class="stat-tile-label">累计英文词数</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-val" style="color:var(--purple)">${stats.avgScore || '--'}</div>
        <div class="stat-tile-label">平均综合得分</div>
      </div>
    </div>

    <!-- 本周目标进度 + 近7天打卡条 -->
    <section class="duo-card" style="margin-bottom:14px">
      <div class="section-h2">
        <span>🎯 本周目标进度与 7 日打卡</span>
        <span style="font-size:12.5px;font-weight:900;color:${stats.weeklyProgressPct >= 100 ? '#059669' : 'var(--blue)'}">${stats.weeklyProgressPct}%</span>
      </div>
      <div class="weekly-goal-track">
        <div class="weekly-goal-fill" style="width:${stats.weeklyProgressPct}%"></div>
      </div>
      <div class="streak-7-grid">
        ${(stats.last7Days || [])
          .map(
            (d) => `
          <div class="streak-day-cell ${d.active ? 'active' : ''}">
            <div class="sdc-dot">${d.active ? '✓' : '·'}</div>
            <div class="sdc-label">${d.label}</div>
            <div class="sdc-cnt">${d.count > 0 ? `${d.count}次` : '-'}</div>
          </div>`
          )
          .join('')}
      </div>
      <div class="mini-kpi-strip">
        <span>💬 对话 <strong>${stats.totalSessions}</strong> 场</span>
        <span>✨ 表达升级 <strong>${stats.upgradeCount}</strong> 次</span>
        <span>🎧 听力跟读 <strong>${stats.dictationCount}</strong> 句</span>
        <span>📕 表达库 <strong>${stats.expressionCount}</strong> 条</span>
      </div>
    </section>

    <!-- 四维能力雷达图 -->
    <section class="duo-card" style="margin-bottom:14px">
      <h2 class="section-h2"><span>🕸️ 四维能力雷达图（流利/准确/词汇/互动）</span></h2>
      ${renderAbilityRadarSvg(stats.radarAverages, stats.latestRadar)}
    </section>

    <!-- 错误类型趋势 -->
    <section class="duo-card" style="margin-bottom:14px">
      <div class="section-h2">
        <span>📉 错误类型变化趋势</span>
        <button class="tiny-pill-btn" data-action="nav" data-route="notebook">去复习错题 →</button>
      </div>
      <div style="font-size:12.5px;color:var(--text-secondary);background:var(--bg-subtle);padding:8px 11px;border-radius:11px;margin-bottom:8px">
        ${escapeHtml(stats.errorTrendSummary)}
      </div>
      ${renderErrorTrendSvg(stats.errorTrend)}
      ${
        stats.topErrorTypes.length > 0
          ? `<div class="err-stat-chips" style="margin-top:10px;margin-bottom:0">
              ${stats.topErrorTypes
                .map((et) => `<span class="err-stat-chip">${escapeHtml(et.type)} · 累计 ${et.count} 次</span>`)
                .join('')}
            </div>`
          : ''
      }
    </section>

    <section class="duo-card" style="margin-bottom:14px">
      <h2 class="section-h2"><span>📈 历次练习分数趋势图</span></h2>
      <div class="trend-metric-pills">
        ${metricTabs
          .map(
            (mt) => `
          <button
            class="tiny-pill-btn ${state.trendMetric === mt.id ? 'saved' : ''}"
            data-action="set-trend-metric"
            data-metric="${mt.id}"
          >${mt.label}</button>`
          )
          .join('')}
      </div>
      ${renderTrendChartSvg(stats.trendPoints, state.trendMetric)}
    </section>

    <section class="duo-card">
      <div class="section-h2">
        <span>🗂️ 历史练习记录 (${filteredSessions.length})</span>
        <div style="display:flex;gap:5px">
          <button class="tiny-pill-btn ${state.historyCategoryFilter === 'all' ? 'saved' : ''}" data-action="filter-history" data-cat="all">全部</button>
          <button class="tiny-pill-btn ${state.historyCategoryFilter === 'interview' ? 'saved' : ''}" data-action="filter-history" data-cat="interview">面试</button>
          <button class="tiny-pill-btn ${state.historyCategoryFilter === 'life' ? 'saved' : ''}" data-action="filter-history" data-cat="life">生活</button>
        </div>
      </div>

      ${
        filteredSessions.length === 0
          ? `<div style="text-align:center;padding:24px 12px;color:var(--text-muted)">
              ${renderSealMascot('empty', 60)}
              <p style="margin:8px 0 14px;font-weight:700">还没有历史练习记录，去挑一个感兴趣的场景聊几句吧！</p>
              <button class="btn-3d btn-primary btn-sm" data-action="nav" data-route="home">去选场景练习</button>
            </div>`
          : `<div class="history-list">
              ${filteredSessions
                .map((s) => {
                  const diffLabel = DIFFICULTY_LEVELS[s.difficulty]?.label || '正常';
                  return `
                  <div class="duo-card history-item" data-action="open-history-session" data-session-id="${s.id}">
                    <div style="display:flex;align-items:center;gap:11px;min-width:0">
                      <div class="sc-icon-box" style="width:42px;height:42px;font-size:21px">${s.scenarioIcon || '💬'}</div>
                      <div style="min-width:0">
                        <div style="font-weight:800;font-size:15px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                          <span>${escapeHtml(s.scenarioTitle)}</span>
                          <span class="diff-badge diff-${s.difficulty}">${diffLabel}</span>
                          ${s.isDemo ? `<span style="font-size:10.5px;color:var(--text-muted)">演示</span>` : ''}
                        </div>
                        <div style="font-size:12px;color:var(--text-muted);margin-top:2px">
                          ${formatFriendlyDate(s.createdAt)} · ${s.turnCount}轮对话 · ${s.wordCount}词
                        </div>
                      </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;flex-shrink:0">
                      <span class="fb-score-pill" style="font-size:13.5px">${s.overallScore}分</span>
                      <button class="tiny-pill-btn" data-action="delete-session" data-session-id="${s.id}" title="删除该记录">🗑</button>
                    </div>
                  </div>`;
                })
                .join('')}
            </div>`
      }
    </section>
  `;
}

// ==================== 视图 5：收藏表达本 & 自动错题本 ====================

function renderNotebookView(stats) {
  const mistakes = getMistakes();
  const expressions = getSavedExpressions();

  return `
    <div class="page-title-bar">
      <h1>📕 错题复习与个人表达库</h1>
    </div>

    <div class="segmented-tabs">
      <button class="seg-tab ${state.notebookTab === 'mistakes' ? 'active' : ''}" data-action="set-notebook-tab" data-tab="mistakes">
        🧠 错题智能复习 (${stats.dueMistakeCount} 今日到期)
      </button>
      <button class="seg-tab ${state.notebookTab === 'expressions' ? 'active' : ''}" data-action="set-notebook-tab" data-tab="expressions">
        ⭐ 个人表达库 (${expressions.length})
      </button>
    </div>

    ${
      state.notebookTab === 'mistakes'
        ? renderMistakesSection(mistakes, stats)
        : renderExpressionsSection(expressions)
    }
  `;
}

function formatSrsStageBadge(m) {
  if (m.mastered || (m.reviewStage || 0) >= 3) {
    return `<span class="srs-pill srs-done">✅ 已掌握</span>`;
  }
  const stage = m.reviewStage || 0;
  const isDue = new Date(m.nextReviewAt).getTime() <= Date.now();
  if (isDue) {
    return `<span class="srs-pill srs-due">⏰ 今日待检 · 第${stage + 1}阶</span>`;
  }
  const nextDays = Math.max(1, Math.ceil((new Date(m.nextReviewAt).getTime() - Date.now()) / 86400000));
  return `<span class="srs-pill srs-wait">📅 ${nextDays}天后复测 (${SRS_INTERVALS[Math.min(stage - 1, 2)] || 1}d)</span>`;
}

function renderMistakesSection(mistakes, stats) {
  const allTypes = ['all', '中式英语', '介词', '时态', '语法', '单复数', '冠词', '表达优化'];
  const dueList = getDueMistakes();
  const clusters = getMistakeClusters();
  const stage0 = mistakes.filter((m) => !m.mastered && (m.reviewStage || 0) === 0).length;
  const stage1 = mistakes.filter((m) => !m.mastered && m.reviewStage === 1).length;
  const stage2 = mistakes.filter((m) => !m.mastered && m.reviewStage === 2).length;
  const masteredCnt = mistakes.filter((m) => m.mastered).length;

  let list = mistakes;
  if (state.mistakeStatusFilter === 'pending') {
    list = list.filter((m) => !m.mastered);
  } else if (state.mistakeStatusFilter === 'mastered') {
    list = list.filter((m) => m.mastered);
  }
  if (state.mistakeTypeFilter !== 'all') {
    list = list.filter((m) => m.type === state.mistakeTypeFilter);
  }

  return `
    <!-- 艾宾浩斯每日复习任务卡 -->
    <section class="srs-hero-card">
      <div class="srs-hero-top">
        <div>
          <div class="srs-hero-kicker">艾宾浩斯间隔复习队列（1天 → 3天 → 7天）</div>
          <div class="srs-hero-title">
            今日待复习 <strong>${dueList.length}</strong> 道同类新题检验
          </div>
          <div class="srs-stage-strip">
            <span>今日/1天阶 <b>${stage0}</b></span>
            <span>3天阶 <b>${stage1}</b></span>
            <span>7天阶 <b>${stage2}</b></span>
            <span>已掌握 <b>${masteredCnt}</b></span>
          </div>
        </div>
        <div class="srs-hero-cta">
          ${
            dueList.length > 0
              ? `<button class="btn-3d btn-primary btn-sm" data-action="start-srs-queue">🧠 开始今日复习</button>`
              : mistakes.length === 0
              ? `<button class="btn-3d btn-amber btn-sm" data-action="seed-demo-mistakes">🎭 载入示例错题</button>`
              : `<span class="srs-pill srs-done" style="padding:7px 11px;font-size:12px">🎉 今日已清零</span>`
          }
        </div>
      </div>
    </section>

    <div class="duo-card" style="margin-bottom:12px;padding:12px 14px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <div style="display:flex;gap:6px">
          <button class="tiny-pill-btn ${state.mistakeViewMode === 'cluster' ? 'saved' : ''}" data-action="set-mistake-view" data-mode="cluster">🗂 按类型聚类</button>
          <button class="tiny-pill-btn ${state.mistakeViewMode === 'list' ? 'saved' : ''}" data-action="set-mistake-view" data-mode="list">📋 全部列表</button>
        </div>
        ${
          state.mistakeViewMode === 'list'
            ? `<button class="tiny-pill-btn ${state.quizMaskMode ? 'saved' : ''}" data-action="toggle-quiz-mask">
                🎯 ${state.quizMaskMode ? '遮罩自测中' : '遮罩改错'}
              </button>`
            : `<span style="font-size:11.5px;color:var(--text-muted);font-weight:700">共 ${clusters.length} 大类 · ${stats.unmasteredMistakeCount} 待攻克</span>`
        }
      </div>

      ${
        state.mistakeViewMode === 'list'
          ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
              <button class="tiny-pill-btn ${state.mistakeStatusFilter === 'pending' ? 'saved' : ''}" data-action="set-mistake-status" data-status="pending">待攻克</button>
              <button class="tiny-pill-btn ${state.mistakeStatusFilter === 'mastered' ? 'saved' : ''}" data-action="set-mistake-status" data-status="mastered">已掌握</button>
              <button class="tiny-pill-btn ${state.mistakeStatusFilter === 'all' ? 'saved' : ''}" data-action="set-mistake-status" data-status="all">全部 (${mistakes.length})</button>
            </div>
            <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
              ${allTypes
                .map(
                  (t) => `
                <button class="tiny-pill-btn ${state.mistakeTypeFilter === t ? 'saved' : ''}" style="flex-shrink:0" data-action="set-mistake-type" data-type="${t}">
                  ${t === 'all' ? '全部类型' : t}
                </button>`
                )
                .join('')}
            </div>`
          : ''
      }
    </div>

    ${
      mistakes.length === 0
        ? `<div class="duo-card" style="text-align:center;padding:28px 16px;color:var(--text-muted)">
            ${renderSealMascot('happy', 60)}
            <p style="font-weight:800;margin:10px 0 6px">错题本目前还是空的</p>
            <p style="font-size:12.5px;margin:0 0 14px">在对话或表达升级中犯下的语法/中式英语错题都会自动按类型聚类并排入 1/3/7 天艾宾浩斯复习队列。</p>
            <button class="btn-3d btn-amber btn-sm" data-action="seed-demo-mistakes">🎭 一键载入 4 条矿业高频示例错题体验复习</button>
          </div>`
        : state.mistakeViewMode === 'cluster'
        ? `<div class="cluster-list">
            ${clusters
              .map((cl) => {
                const isOpen = state.expandedClusters[cl.type] !== false;
                return `
                <div class="duo-card cluster-card">
                  <button class="cluster-head" data-action="toggle-cluster" data-type="${escapeHtml(cl.type)}">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                      <span class="corr-type-tag">${escapeHtml(cl.type)}</span>
                      <span style="font-weight:900;font-size:14.5px;color:var(--text-main)">${cl.items.length} 条错题</span>
                      <span style="font-size:11.5px;color:var(--text-muted);font-weight:700">累计踩坑 ${cl.totalHits} 次</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:7px">
                      ${cl.dueCount > 0 ? `<span class="srs-pill srs-due">${cl.dueCount} 待检</span>` : ''}
                      <span class="fb-chevron">${isOpen ? '▴' : '▾'}</span>
                    </div>
                  </button>
                  ${
                    isOpen
                      ? `<div class="cluster-body">
                          ${cl.items.map((m) => renderSingleMistakeCard(m)).join('')}
                        </div>`
                      : ''
                  }
                </div>`;
              })
              .join('')}
          </div>`
        : list.length === 0
        ? `<div class="duo-card" style="text-align:center;padding:24px;color:var(--text-muted)">当前筛选条件下没有错题记录。</div>`
        : `<div style="display:flex;flex-direction:column;gap:10px">
            ${list.map((m) => renderSingleMistakeCard(m)).join('')}
          </div>`
    }
  `;
}

function renderSingleMistakeCard(m) {
  const isRevealed = !state.quizMaskMode || Boolean(state.revealedQuizIds[m.id]);
  return `
    <div class="mistake-item-box">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:7px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          ${formatSrsStageBadge(m)}
          ${m.hitCount > 1 ? `<span style="font-size:11px;background:#fef3c7;color:#b45309;padding:1px 7px;border-radius:99px;font-weight:800">重复 ${m.hitCount} 次</span>` : ''}
          <span style="font-size:11.2px;color:var(--text-muted);font-weight:700">${escapeHtml(m.scenarioTitle)}</span>
        </div>
        <div style="display:flex;gap:5px">
          <button class="tiny-pill-btn" data-action="speak-text" data-tts-id="mk_tts_${m.id}" data-text="${escapeHtml(m.corrected)}">🔊</button>
          <button class="tiny-pill-btn saved" data-action="drill-single-mistake" data-id="${m.id}">🧪 新题检验</button>
          <button class="tiny-pill-btn" data-action="delete-mistake" data-id="${m.id}">✕</button>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <span class="corr-wrong">${escapeHtml(m.original)}</span>
        <span class="corr-arrow">→</span>
        <span
          class="corr-right ${state.quizMaskMode ? 'quiz-masked' : ''} ${isRevealed ? 'revealed' : ''}"
          data-action="reveal-quiz-item"
          data-id="${m.id}"
        >${escapeHtml(m.corrected)}</span>
      </div>
      <div class="corr-reason">${escapeHtml(m.reason)}</div>
    </div>
  `;
}

function renderExpressionsSection(expressions) {
  const q = state.exprSearch.trim().toLowerCase();
  const filtered = expressions.filter((e) => {
    const matchText =
      !q ||
      e.phrase.toLowerCase().includes(q) ||
      e.meaning.toLowerCase().includes(q) ||
      (e.scenarioTitle || '').toLowerCase().includes(q);
    const matchTier =
      state.exprTierFilter === 'all' ||
      (state.exprTierFilter === 'upgrade' && e.sourceType === 'upgrade') ||
      (state.exprTierFilter === 'dictation' && e.sourceType === 'dictation') ||
      (state.exprTierFilter === 'chat' && (!e.sourceType || e.sourceType === 'chat'));
    return matchText && matchTier;
  });

  return `
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
      <input
        type="search"
        id="expr-search-input"
        class="form-input"
        placeholder="🔍 搜索已收藏的英文短语、地道句或中文含义..."
        value="${escapeHtml(state.exprSearch)}"
      />
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${[
          { id: 'all', label: `全部 (${expressions.length})` },
          { id: 'upgrade', label: '✨ 表达升级' },
          { id: 'dictation', label: '🎧 听写精选' },
          { id: 'chat', label: '💬 对话收藏' }
        ]
          .map(
            (t) => `<button class="tiny-pill-btn ${state.exprTierFilter === t.id ? 'saved' : ''}" data-action="set-expr-tier" data-tier="${t.id}">${t.label}</button>`
          )
          .join('')}
      </div>
    </div>

    ${
      filtered.length === 0
        ? `<div class="duo-card" style="text-align:center;padding:28px 16px;color:var(--text-muted)">
            ${renderSealMascot('empty', 60)}
            <p style="font-weight:700;margin:10px 0 6px">${q ? '没有找到匹配的收藏表达' : '个人表达库当前筛选下为空'}</p>
            <p style="font-size:12.5px;margin:0">在对话纠错、表达三档升级、听力跟读或查词弹窗中点击「☆ 收藏」，都会沉淀为你的专属表达库！</p>
          </div>`
        : `<div style="display:flex;flex-direction:column;gap:10px">
            ${filtered
              .map(
                (item) => `
              <div class="duo-card" style="padding:13px 14px">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
                  <div>
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">
                      ${item.tier ? `<span class="tier-badge tier-${item.tier === '地道版' ? 'native' : item.tier === '自然版' ? 'natural' : 'basic'}">${escapeHtml(item.tier)}</span>` : ''}
                      <span style="font-size:11px;color:var(--text-muted);font-weight:700">${escapeHtml(item.scenarioTitle)}</span>
                    </div>
                    <div style="font-size:15.5px;font-weight:900;color:#1e3a8a">
                      ${renderTappableEnglish(item.phrase)}
                      ${item.phonetic ? `<span style="font-size:12px;font-weight:500;color:var(--text-muted);margin-left:6px">${escapeHtml(item.phonetic)}</span>` : ''}
                    </div>
                    <div style="font-size:13.2px;font-weight:700;color:var(--text-main);margin-top:4px">${escapeHtml(item.meaning)}</div>
                    ${item.example ? `<div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px">💬 ${escapeHtml(item.example)}</div>` : ''}
                    <div style="font-size:11px;color:var(--text-muted);margin-top:6px">${formatFriendlyDate(item.createdAt)}</div>
                  </div>
                  <div style="display:flex;gap:6px;flex-shrink:0">
                    <button class="tiny-pill-btn" data-action="speak-text" data-tts-id="exp_book_${item.id}" data-text="${escapeHtml(item.phrase)}">🔊</button>
                    <button class="tiny-pill-btn" data-action="delete-saved-expr" data-id="${item.id}">🗑</button>
                  </div>
                </div>
              </div>`
              )
              .join('')}
          </div>`
    }
  `;
}

// ==================== 视图 6：设置与自带 API Key 配置页 ====================

function renderSettingsView(settings, liveAi) {
  const activePresetId = settings.preset || 'deepseek';
  const providerPreset = AI_PROVIDER_PRESETS[activePresetId] || AI_PROVIDER_PRESETS.deepseek;

  return `
    <div class="page-title-bar">
      <h1>⚙️ AI 引擎与学习设置</h1>
    </div>

    <!-- 1. AI 引擎配置卡 -->
    <section class="duo-card" style="margin-bottom:14px">
      <div class="section-h2">
        <span>🤖 AI 对话引擎（自带 API Key）</span>
        <span class="stat-pill ${liveAi ? 'ai-live' : 'ai-demo'}">
          ${liveAi ? `✨ 已启用 ${escapeHtml(providerPreset.shortLabel)}` : '🎭 当前为演示模式'}
        </span>
      </div>

      <p style="font-size:12.8px;color:var(--text-secondary);margin:0 0 12px">
        🔒 <strong>隐私安全承诺</strong>：API Key 仅保存在当前手机/电脑浏览器本地（<code>localStorage</code>），直连大模型官方接口，绝不上传任何第三方中转服务器。
      </p>

      <div class="form-group">
        <label class="form-label">运行模式</label>
        <div class="segmented-tabs" style="margin-bottom:0">
          <button class="seg-tab ${settings.mode !== 'demo' ? 'active' : ''}" data-action="set-ai-mode" data-mode="auto">
            ✨ AI 自由对话
          </button>
          <button class="seg-tab ${settings.mode === 'demo' ? 'active' : ''}" data-action="set-ai-mode" data-mode="demo">
            🎭 演示体验模式
          </button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">选择大模型服务商预置（自动带出接口地址与默认模型）</label>
        <div class="preset-grid">
          ${AI_PRESET_ORDER.map((pid) => {
            const p = AI_PROVIDER_PRESETS[pid];
            const isSelected = activePresetId === pid;
            return `
              <button
                class="preset-pill ${isSelected ? 'active' : ''}"
                data-action="set-provider"
                data-provider="${pid}"
              >${escapeHtml(p.shortLabel)}</button>`;
          }).join('')}
        </div>

        <div style="background:var(--bg-subtle);border:1.5px solid var(--border-card);border-radius:12px;padding:9px 11px;font-size:12.3px;color:var(--text-secondary);margin-top:8px">
          💡 <strong>${escapeHtml(providerPreset.name)}</strong>：${escapeHtml(providerPreset.helpTip)}
        </div>

        ${
          activePresetId === 'custom' && providerPreset.quickVendors
            ? `<div class="vendor-presets" style="margin-top:8px;margin-bottom:0">
                <span style="font-size:12px;color:var(--text-muted);font-weight:700;align-self:center">快捷填充：</span>
                ${providerPreset.quickVendors
                  .map(
                    (v) => `
                  <button
                    class="tiny-pill-btn ${settings.baseUrl.includes(v.baseUrl) ? 'saved' : ''}"
                    data-action="apply-vendor-preset"
                    data-base-url="${escapeHtml(v.baseUrl)}"
                    data-model="${escapeHtml(v.model)}"
                  >${escapeHtml(v.label)}</button>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>

      <div class="form-group">
        <label class="form-label" for="cfg-api-key">API Key（只需填此项即可开聊）</label>
        <div style="display:flex;gap:8px">
          <input
            id="cfg-api-key"
            type="${state.showApiKey ? 'text' : 'password'}"
            class="form-input"
            autocomplete="off"
            placeholder="${escapeHtml(providerPreset.placeholderKey)}（粘贴 Key 即可）"
            value="${escapeHtml(settings.apiKey)}"
          />
          <button class="btn-3d btn-outline btn-sm" style="flex-shrink:0" data-action="toggle-show-key">
            ${state.showApiKey ? '🙈 隐藏' : '👁️ 显示'}
          </button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="cfg-base-url">接口地址 (Base URL · 已按预置自动带出)</label>
        <input
          id="cfg-base-url"
          type="url"
          class="form-input"
          placeholder="${escapeHtml(providerPreset.baseUrl)}"
          value="${escapeHtml(settings.baseUrl)}"
        />
      </div>

      <div class="form-group">
        <label class="form-label" for="cfg-model">模型名称 (Model · 已按预置自动带出)</label>
        <input
          id="cfg-model"
          type="text"
          class="form-input"
          placeholder="${escapeHtml(providerPreset.defaultModel)}"
          value="${escapeHtml(settings.model)}"
        />
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
          <span style="font-size:11.5px;color:var(--text-muted);align-self:center">可选模型：</span>
          ${providerPreset.suggestedModels
            .map(
              (m) => `
            <button class="tiny-pill-btn ${settings.model === m ? 'saved' : ''}" data-action="pick-suggested-model" data-model="${escapeHtml(m)}">${escapeHtml(m)}</button>`
            )
            .join('')}
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn-3d btn-primary" data-action="save-api-settings">💾 保存配置</button>
        <button class="btn-3d btn-blue" data-action="test-api-connection" ${state.testingApi ? 'disabled' : ''}>
          ⚡ ${state.testingApi ? '测试连接中...' : '测试连接'}
        </button>
        ${
          settings.apiKey
            ? `<button class="btn-3d btn-outline btn-sm" data-action="clear-api-key">清除当前 Key</button>`
            : ''
        }
      </div>

      ${
        state.apiTestResult
          ? `<div style="margin-top:12px;padding:10px 12px;border-radius:12px;font-size:13px;font-weight:700;background:${
              state.apiTestResult.ok ? '#ecfdf5' : '#fff1f2'
            };color:${state.apiTestResult.ok ? '#065f46' : '#be123c'};border:1.5px solid ${
              state.apiTestResult.ok ? '#a7f3d0' : '#fecdd3'
            }">
              ${escapeHtml(state.apiTestResult.msg)}
            </div>`
          : ''
      }
    </section>

    <!-- 2. 语音朗读与练习偏好 -->
    <section class="duo-card" style="margin-bottom:14px">
      <h2 class="section-h2"><span>🔊 语音朗读 (TTS) 与练习偏好</span></h2>

      <div class="form-group">
        <label class="form-label">AI 英文朗读语速</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${TTS_SPEEDS.map(
            (spd) => `
            <button
              class="btn-3d ${Number(settings.ttsRate) === spd ? 'btn-primary' : 'btn-outline'} btn-sm"
              data-action="set-tts-rate"
              data-rate="${spd}"
            >${spd}x ${spd === 0.75 ? '(慢速跟读)' : spd === 0.9 ? '(清晰)' : spd === 1.0 ? '(标准)' : '(实战快语速)'}</button>`
          ).join('')}
          <button
            class="btn-3d btn-outline btn-sm"
            data-action="speak-text"
            data-tts-id="settings_voice_test"
            data-text="Hi there! Welcome to SealSpeak. Let's practice your English together!"
          >🔈 试听发音</button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">每周学习目标次数（对话 / 升级 / 听写 / 复习均计入）</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${[3, 5, 7, 10]
            .map(
              (goal) => `
            <button
              class="btn-3d ${Number(settings.weeklyGoal || 5) === goal ? 'btn-primary' : 'btn-outline'} btn-sm"
              data-action="set-weekly-goal"
              data-goal="${goal}"
            >每周 ${goal} 次</button>`
            )
            .join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px">
        <label style="display:flex;align-items:center;justify-content:space-between;background:var(--bg-subtle);padding:10px 13px;border-radius:13px;border:1.5px solid var(--border-card);cursor:pointer">
          <div>
            <div style="font-weight:800;font-size:14px">收到 AI 回复时自动语音朗读</div>
            <div style="font-size:12px;color:var(--text-muted)">开启后每轮 AI 接话会自动播放英语发音，助你磨耳朵</div>
          </div>
          <input type="checkbox" data-action="toggle-auto-tts" ${settings.autoTts ? 'checked' : ''} style="width:20px;height:20px;accent-color:var(--brand)"/>
        </label>

        <label style="display:flex;align-items:center;justify-content:space-between;background:var(--bg-subtle);padding:10px 13px;border-radius:13px;border:1.5px solid var(--border-card);cursor:pointer">
          <div>
            <div style="font-weight:800;font-size:14px">默认显示 AI 回复中文翻译</div>
            <div style="font-size:12px;color:var(--text-muted)">建议关闭先盲读英文锻炼语感，不懂时再点单条「译」</div>
          </div>
          <input type="checkbox" data-action="toggle-default-trans" ${settings.showTranslation ? 'checked' : ''} style="width:20px;height:20px;accent-color:var(--brand)"/>
        </label>
      </div>
    </section>

    <!-- 3. 手机安装 PWA 与本地数据备份 -->
    <section class="duo-card">
      <h2 class="section-h2"><span>📱 手机安装 PWA 与本地数据管理</span></h2>
      <div style="background:var(--brand-soft);border:1.5px solid var(--brand-soft-border);border-radius:12px;padding:9px 12px;font-size:12.5px;color:#065f46;margin-bottom:12px">
        ${state.isOnline ? '🟢 当前在线 · PWA 离线缓存已就绪（断网也可练演示对话/表达升级/听写/错题本）' : '📴 当前离线 · 正在使用本地 PWA 缓存运行'}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn-3d btn-outline btn-sm" data-action="open-pwa-guide">📲 添加到手机主屏幕教程</button>
        <button class="btn-3d btn-outline btn-sm" data-action="export-data">📤 导出学习记录备份 (JSON)</button>
        <label class="btn-3d btn-outline btn-sm" style="cursor:pointer">
          📥 导入备份恢复
          <input type="file" id="import-json-file" accept=".json,application/json" style="display:none"/>
        </label>
        <button class="btn-3d btn-outline btn-sm" style="color:var(--rose);border-color:var(--rose-border)" data-action="clear-all-records">
          🗑️ 清空练习记录
        </button>
      </div>
    </section>
  `;
}

// ==================== 弹窗层（场景预习启动卡 / 点词查义卡 / 自定义场景 / PWA安装引导） ====================

function renderModals(settings, liveAi) {
  let html = '';

  // 1. 场景开练前的准备与难度选择弹窗
  if (state.prepScenarioId) {
    const sc = findAnyScenario(state.prepScenarioId);
    if (sc) {
      html += `
        <div class="modal-backdrop" data-action="close-prep-backdrop">
          <div class="modal-sheet" role="dialog" aria-modal="true">
            <div class="modal-sheet-body">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:12px">
                <div style="display:flex;align-items:center;gap:11px">
                  <div class="sc-icon-box" style="width:48px;height:48px;font-size:25px">${sc.icon}</div>
                  <div>
                    <h2 style="margin:0;font-size:18px;font-weight:900">${escapeHtml(sc.title)}</h2>
                    <div style="font-size:12.5px;color:var(--text-muted);font-weight:700">${escapeHtml(sc.titleEn)}</div>
                  </div>
                </div>
                <button class="chat-back-btn" data-action="close-prep">✕</button>
              </div>

              <div style="background:var(--bg-subtle);border:1.5px solid var(--border-card);border-radius:14px;padding:10px 12px;margin-bottom:12px">
                <div style="font-size:12.5px;font-weight:800;color:var(--blue);margin-bottom:4px">
                  👤 对话角色：${escapeHtml(sc.roleName)}（${escapeHtml(sc.roleTitle)}）
                </div>
                <div style="font-size:12.8px;font-weight:800;color:var(--text-main);margin:5px 0 3px">🎯 本场练习目标：</div>
                <ul style="margin:0;padding-left:18px;font-size:12.5px;color:var(--text-secondary);display:flex;flex-direction:column;gap:2px">
                  ${(sc.goals || []).map((g) => `<li>${escapeHtml(g)}</li>`).join('')}
                </ul>
              </div>

              <div style="margin-bottom:12px">
                <div class="form-label">选择本场对话难度（匹配四级560 / 六级440渐进提升）</div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
                  ${Object.values(DIFFICULTY_LEVELS)
                    .map(
                      (d) => `
                    <button
                      class="duo-card"
                      style="padding:9px 7px;text-align:center;border-color:${
                        state.selectedDifficulty === d.id ? 'var(--brand)' : 'var(--border-card)'
                      };background:${state.selectedDifficulty === d.id ? 'var(--brand-soft)' : '#fff'}"
                      data-action="select-prep-diff"
                      data-diff="${d.id}"
                    >
                      <div style="font-weight:900;font-size:14px;color:var(--text-main)">${d.label}</div>
                      <div style="font-size:11px;font-weight:700;color:var(--brand-lip);margin-top:1px">${d.cefr}</div>
                      <div style="font-size:10.8px;color:var(--text-muted);margin-top:3px;line-height:1.3">${d.desc}</div>
                    </button>`
                    )
                    .join('')}
                </div>
              </div>

              ${
                sc.keyPhrases?.length
                  ? `<div style="margin-bottom:4px">
                      <div class="form-label">🔥 热身核心表达（开聊前可先听一遍）</div>
                      <div style="display:flex;flex-direction:column;gap:6px">
                        ${sc.keyPhrases
                          .map(
                            (kp, idx) => `
                          <div style="display:flex;align-items:center;justify-content:space-between;background:var(--bg-subtle);padding:7px 11px;border-radius:11px;border:1px solid var(--border-card)">
                            <div>
                              <span style="font-weight:800;font-size:13px;color:#1e3a8a">${escapeHtml(kp.phrase)}</span>
                              <span style="font-size:11.8px;color:var(--text-secondary);margin-left:6px">${escapeHtml(kp.meaning)}</span>
                            </div>
                            <button class="tiny-pill-btn" data-action="speak-text" data-tts-id="prep_kp_${idx}" data-text="${escapeHtml(kp.phrase)}">🔊</button>
                          </div>`
                          )
                          .join('')}
                      </div>
                    </div>`
                  : ''
              }
            </div>
            <div class="modal-sheet-footer">
              <button class="btn-3d btn-primary btn-block" style="font-size:15.5px;padding:13px" data-action="start-scenario-chat">
                🚀 开始文字口语对话
              </button>
            </div>
          </div>
        </div>
      `;
    }
  }

  // 2. 生词点击查义弹窗
  if (state.wordLookupModal) {
    const wm = state.wordLookupModal;
    const info = wm.data;
    const saved = isExpressionSaved(info?.word || wm.word);

    html += `
      <div class="modal-backdrop" data-action="close-word-backdrop">
        <div class="modal-sheet" role="dialog" aria-modal="true"><div class="modal-sheet-body">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap">
              <h3 style="margin:0;font-size:21px;font-weight:900;color:#1e3a8a">${escapeHtml(info?.word || wm.word)}</h3>
              ${info?.phonetic ? `<span style="font-size:13.5px;color:var(--text-muted)">${escapeHtml(info.phonetic)}</span>` : ''}
              ${info?.pos ? `<span class="diff-badge diff-normal">${escapeHtml(info.pos)}</span>` : ''}
            </div>
            <button class="chat-back-btn" data-action="close-word-modal">✕</button>
          </div>

          ${
            info
              ? `<div style="background:var(--bg-subtle);border:1.5px solid var(--border-card);border-radius:14px;padding:12px 14px;margin-bottom:12px">
                  <div style="font-size:15px;font-weight:800;color:var(--text-main)">${escapeHtml(info.zh)}</div>
                  ${info.ex ? `<div style="font-size:13px;color:var(--text-secondary);margin-top:6px">例句：${escapeHtml(info.ex)}</div>` : ''}
                  <div style="font-size:11px;color:var(--text-muted);margin-top:6px">
                    来源：${info.source === 'ai' ? '✨ AI 结合语境深度释义' : '📚 本地高频口语词典'}
                  </div>
                </div>`
              : `<div style="background:#fffbeb;border:1.5px solid #fde68a;border-radius:14px;padding:12px 14px;margin-bottom:12px;font-size:13.5px;color:#92400e">
                  本地精简词库暂未收录「<strong>${escapeHtml(wm.word)}</strong>」。${
                  liveAi
                    ? '点击下方按钮让 AI 结合当前这句话为你精准释义！'
                    : '你可以先点击朗读听发音，或在设置页配置免费 API Key 解锁无限生词 AI 语境查义。'
                }
                </div>`
          }

          ${wm.errorAi ? `<div style="color:var(--rose);font-size:12.5px;margin-bottom:10px">${escapeHtml(wm.errorAi)}</div>` : ''}

          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn-3d btn-outline btn-sm" data-action="speak-text" data-tts-id="modal_word_tts" data-text="${escapeHtml(info?.word || wm.word)}">
              🔊 单词发音
            </button>
            ${
              info
                ? `<button
                    class="btn-3d ${saved ? 'btn-amber' : 'btn-outline'} btn-sm"
                    data-action="toggle-save-expr"
                    data-phrase="${escapeHtml(info.word)}"
                    data-phonetic="${escapeHtml(info.phonetic || '')}"
                    data-meaning="${escapeHtml(info.zh)}"
                    data-example="${escapeHtml(info.ex || wm.context || '')}"
                    data-scenario-title="点词查义生词"
                  >${saved ? '★ 已在表达本' : '☆ 加入表达本'}</button>`
                : ''
            }
            ${
              liveAi && info?.source !== 'ai'
                ? `<button class="btn-3d btn-blue btn-sm" data-action="ai-explain-word" ${wm.loadingAi ? 'disabled' : ''}>
                    ✨ ${wm.loadingAi ? 'AI 释义中...' : 'AI 结合当前句解释'}
                  </button>`
                : ''
            }
          </div>
        </div></div>
      </div>
    `;
  }

  // 3. 自定义场景创建弹窗
  if (state.customScenarioModalOpen) {
    html += `
      <div class="modal-backdrop" data-action="close-custom-backdrop">
        <div class="modal-sheet" role="dialog" aria-modal="true"><div class="modal-sheet-body">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <h3 style="margin:0;font-size:18px;font-weight:900">＋ 新建自定义口语场景</h3>
            <button class="chat-back-btn" data-action="close-custom-modal">✕</button>
          </div>
          <p style="font-size:12.5px;color:var(--text-secondary);margin:0 0 12px">
            针对你即将参加的特定公司面试或特殊海外办事场景定制专属陪练！（建议配合 API Key 获得最佳自由对话体验）
          </p>
          <div class="form-group">
            <label class="form-label">场景名称</label>
            <input id="custom-sc-title" class="form-input" placeholder="例如：柏林前端实习二面 / 办理手机通讯卡"/>
          </div>
          <div class="form-group">
            <label class="form-label">所属分类</label>
            <select id="custom-sc-cat" class="form-input">
              <option value="interview">💼 英文面试</option>
              <option value="life">✈️ 出国生活</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">对方角色与身份</label>
            <input id="custom-sc-role" class="form-input" placeholder="例如： Thomas (Senior Frontend Lead)"/>
          </div>
          <div class="form-group">
            <label class="form-label">练习核心目标</label>
            <input id="custom-sc-goal" class="form-input" placeholder="例如：讲清我的 React 项目性能优化细节并自然反问"/>
          </div>
          <div class="form-group">
            <label class="form-label">AI 第一句英文开场白（可选）</label>
            <input id="custom-sc-opening" class="form-input" placeholder="留空则使用通用自然开场提问"/>
          </div>
          <button class="btn-3d btn-primary btn-block" data-action="create-custom-scenario">创建并立即准备开练</button>
        </div></div>
      </div>
    `;
  }

  // 4. PWA 手机安装与添加到主屏幕指南弹窗
  if (state.pwaGuideModalOpen) {
    html += `
      <div class="modal-backdrop" data-action="close-pwa-backdrop">
        <div class="modal-sheet" role="dialog" aria-modal="true"><div class="modal-sheet-body">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <h3 style="margin:0;font-size:18px;font-weight:900">📲 安装「海豹口语陪练」到手机桌面</h3>
            <button class="chat-back-btn" data-action="close-pwa-guide">✕</button>
          </div>

          ${
            state.deferredInstallPrompt
              ? `<div style="margin-bottom:14px">
                  <button class="btn-3d btn-primary btn-block" data-action="trigger-native-install">
                    ✨ 一键安装到当前设备桌面
                  </button>
                </div>`
              : ''
          }

          <div style="display:flex;flex-direction:column;gap:10px;font-size:13.2px;color:var(--text-secondary)">
            <div style="background:var(--bg-subtle);border:1.5px solid var(--border-card);border-radius:14px;padding:12px">
              <strong style="color:var(--text-main)">🍎 iPhone / iPad (Safari 浏览器)：</strong>
              <ol style="margin:6px 0 0;padding-left:18px">
                <li>用系统自带 <strong>Safari</strong> 打开本页面；</li>
                <li>点击屏幕底部的 <strong>「分享」图标</strong>（方框向上箭头）；</li>
                <li>上滑菜单找到并点击 <strong>「添加到主屏幕」</strong>，即可全屏像原生 App 一样随时打开练习！</li>
              </ol>
            </div>
            <div style="background:var(--bg-subtle);border:1.5px solid var(--border-card);border-radius:14px;padding:12px">
              <strong style="color:var(--text-main)">🤖 Android 手机 (Chrome / Edge 浏览器)：</strong>
              <ol style="margin:6px 0 0;padding-left:18px">
                <li>点击浏览器右上角 <strong>「⋮」菜单</strong>；</li>
                <li>选择 <strong>「安装应用」</strong> 或 <strong>「添加到主屏幕」</strong> 即可完成安装，已缓存页面离线也能秒开复习错题本！</li>
              </ol>
            </div>
          </div>
        </div></div>
      </div>
    `;
  }

  // 5. v2.0 艾宾浩斯同类新题检验弹窗
  if (state.srsModal) {
    const sm = state.srsModal;
    const mk = sm.mistake;
    const dr = sm.drill;
    const res = sm.result;
    const hasNext = sm.currentIdx + 1 < sm.queueIds.length;
    html += `
      <div class="modal-backdrop" data-action="close-srs-backdrop">
        <div class="modal-sheet" role="dialog" aria-modal="true">
          <div class="modal-sheet-body">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">
              <div>
                <h3 style="margin:0;font-size:17.5px;font-weight:900">🧠 艾宾浩斯同类新题检验</h3>
                <div style="font-size:12px;color:var(--text-muted);font-weight:700">
                  第 ${sm.currentIdx + 1} / ${sm.queueIds.length} 题 · 错误类型：${escapeHtml(mk.type)}
                </div>
              </div>
              <button class="chat-back-btn" data-action="close-srs-modal">✕</button>
            </div>

            <div style="background:var(--rose-soft);border:1.5px solid var(--rose-border);border-radius:13px;padding:10px 12px;margin-bottom:12px;font-size:12.5px">
              <div style="font-weight:800;color:#be123c;margin-bottom:3px">回顾你曾踩过的坑：</div>
              <span class="corr-wrong">${escapeHtml(mk.original)}</span>
              <span class="corr-arrow">→</span>
              <span class="corr-right">${escapeHtml(mk.corrected)}</span>
            </div>

            ${
              sm.loading || !dr
                ? `<div style="text-align:center;padding:24px;color:var(--text-muted);font-weight:700">正在为你抽取同类新题...</div>`
                : `
                  <div class="upgrade-prompt-box" style="margin-bottom:12px">
                    <div class="upgrade-prompt-label">全新情境检验（不要背原句，试着自己造句）：</div>
                    <div style="font-size:14.8px;font-weight:800;color:var(--text-main);margin-top:4px">${escapeHtml(dr.promptZh)}</div>
                    <div style="font-size:12px;color:#0f766e;margin-top:6px">💡 避坑提醒：${escapeHtml(dr.trapHint)}</div>
                  </div>

                  <div class="form-group" style="margin-bottom:10px">
                    <label class="form-label" for="srs-drill-input">写出你的英文句子：</label>
                    <textarea id="srs-drill-input" class="form-input" rows="2" placeholder="Write a complete English sentence...">${escapeHtml(sm.userInput)}</textarea>
                  </div>

                  ${
                    res
                      ? `<div style="padding:11px 13px;border-radius:13px;margin-bottom:10px;border:1.5px solid ${
                          res.passed ? '#86efac' : '#fecdd3'
                        };background:${res.passed ? '#ecfdf5' : '#fff1f2'}">
                          <div style="font-weight:900;font-size:13.5px;color:${res.passed ? '#065f46' : '#be123c'};margin-bottom:4px">
                            ${res.passed ? '✅ 检验通过！间隔已按艾宾浩斯自动推进' : '❌ 还没完全避开老坑，再来一次'}
                          </div>
                          <div style="font-size:12.8px;color:var(--text-main)">${escapeHtml(res.feedback)}</div>
                          <div style="font-size:12.5px;color:#1e3a8a;margin-top:6px;font-weight:700">
                            参考范句：${escapeHtml(res.modelAnswer)}
                            <button class="tiny-pill-btn" style="margin-left:6px" data-action="speak-text" data-tts-id="srs_model_tts" data-text="${escapeHtml(res.modelAnswer)}">🔊</button>
                          </div>
                        </div>`
                      : ''
                  }
                `
            }
          </div>
          <div class="modal-sheet-footer" style="display:flex;gap:8px">
            ${
              res && res.passed
                ? `<button class="btn-3d btn-primary btn-block" data-action="srs-next-item">${hasNext ? '下一道复习题 →' : '🎉 完成本轮复习'}</button>`
                : `<button class="btn-3d btn-primary btn-block" data-action="submit-srs-drill" ${sm.loading ? 'disabled' : ''}>${res ? '重新提交检验' : '✅ 提交检验'}</button>`
            }
            <button class="btn-3d btn-outline btn-sm" style="flex-shrink:0" data-action="srs-swap-drill">换一题</button>
          </div>
        </div>
      </div>
    `;
  }

  return html;
}

// ==================== 核心业务交互逻辑 ====================

function openScenarioPrep(scenarioId) {
  const sc = findAnyScenario(scenarioId);
  if (!sc) return;
  state.prepScenarioId = sc.id;
  state.selectedDifficulty = sc.difficulty || getSettings().defaultDifficulty || 'normal';
  renderApp();
}

function cancelActiveStream() {
  const sess = state.activeSession;
  if (!sess) return;
  if (sess.streamRafId) {
    cancelAnimationFrame(sess.streamRafId);
    sess.streamRafId = null;
  }
  if (sess.streamFinish) {
    const fn = sess.streamFinish;
    sess.streamFinish = null;
    fn();
  }
  if (sess.abortController) {
    try { sess.abortController.abort(); } catch {}
    sess.abortController = null;
  }
  sess.streamingMsgId = null;
}

function updateChatTopProgress(sess) {
  if (!sess) return;
  const userTurnCount = sess.messages.filter((m) => m.role === 'user').length;
  const targetTurns = sess.scenario?.targetTurns || 5;
  const pct = Math.min(100, Math.round((userTurnCount / targetTurns) * 100));
  const fill = document.querySelector('.goal-progress-fill');
  if (fill) fill.style.width = `${pct}%`;
  const txt = document.querySelector('.goal-progress-text');
  if (txt) txt.textContent = `进度 ${userTurnCount}/${targetTurns} 轮`;
  const finBtn = document.querySelector('.chat-finish-btn');
  if (finBtn) {
    finBtn.classList.toggle('btn-amber', userTurnCount >= 1);
    finBtn.classList.toggle('btn-outline', userTurnCount < 1);
  }
}

function setChatInputBusy(busy) {
  const box = document.getElementById('chat-input-box');
  if (box) box.disabled = busy;
  const sendBtn = document.querySelector('.send-btn');
  if (sendBtn) sendBtn.disabled = busy;
  const finBtn = document.querySelector('.chat-finish-btn');
  if (finBtn) finBtn.disabled = busy;
  const hintBtn = document.querySelector('[data-action="toggle-hint"]');
  if (hintBtn) hintBtn.disabled = busy;
}

function finalizeStreamedMessage(msgObj, settings) {
  const sess = state.activeSession;
  if (!sess || sess.streamingMsgId !== msgObj.id) return;
  if (sess.streamRafId) {
    cancelAnimationFrame(sess.streamRafId);
    sess.streamRafId = null;
  }
  sess.streamingMsgId = null;
  sess.streamFinish = null;

  const bubbleEl = document.getElementById(`ai-bubble-${msgObj.id}`);
  if (bubbleEl) {
    bubbleEl.classList.remove('is-streaming');
    bubbleEl.setAttribute('data-action', '');
  }

  const enEl = document.getElementById(`stream-en-${msgObj.id}`);
  if (enEl) {
    enEl.innerHTML = renderTappableEnglish(msgObj.content);
  }

  const showZh = settings.showTranslation || Boolean(sess.transOpenMap?.[msgObj.id]);
  const zhEl = document.getElementById(`msg-zh-${msgObj.id}`);
  if (zhEl && msgObj.translation) {
    zhEl.textContent = msgObj.translation;
    if (showZh) {
      zhEl.classList.remove('is-hidden');
      zhEl.classList.add('bubble-zh-reveal');
    }
  }

  const actEl = document.getElementById(`msg-actions-${msgObj.id}`);
  if (actEl) {
    const ttsId = `tts_msg_${msgObj.id}`;
    actEl.innerHTML = `
      <button
        class="bubble-act-btn ${getActiveSpeakingId() === ttsId ? 'speaking' : ''}"
        data-action="speak-text"
        data-tts-id="${ttsId}"
        data-text="${escapeHtml(msgObj.content)}"
      >${getActiveSpeakingId() === ttsId ? '⏹ 停止朗读' : '🔊 朗读跟读'}</button>
      ${
        msgObj.translation
          ? `<button class="bubble-act-btn" data-action="toggle-msg-trans" data-msg-id="${msgObj.id}">
              译 ${showZh ? '收起' : '中文'}
            </button>`
          : ''
      }
    `;
    actEl.classList.remove('is-hidden');
    actEl.classList.add('bubble-actions-reveal');
  }

  smoothScrollChat(document.getElementById('chat-stream'), { force: false });
}

function streamMessageIntoDom(msgObj, targetText, settings) {
  const sess = state.activeSession;
  if (!sess) return Promise.resolve();

  const fullText = String(targetText || '');
  msgObj.content = fullText;
  sess.streamingMsgId = msgObj.id;

  const enEl = document.getElementById(`stream-en-${msgObj.id}`);
  const streamEl = document.getElementById('chat-stream');
  if (!enEl) {
    finalizeStreamedMessage(msgObj, settings);
    return Promise.resolve();
  }

  // 根据句子长度自适应吐字节奏，保持总时长舒适（约 1.2s ~ 2.6s）
  const baseStepMs = Math.max(12, Math.min(26, Math.round(2100 / Math.max(25, fullText.length))));
  let cursor = 0;
  let lastHeight = streamEl ? streamEl.scrollHeight : 0;
  let nextTickAt = performance.now();

  return new Promise((resolve) => {
    const finishNow = () => {
      if (sess.streamRafId) {
        cancelAnimationFrame(sess.streamRafId);
        sess.streamRafId = null;
      }
      finalizeStreamedMessage(msgObj, settings);
      resolve();
    };
    sess.streamFinish = finishNow;

    const tick = (now) => {
      if (!state.activeSession || state.activeSession.id !== sess.id || sess.streamingMsgId !== msgObj.id) {
        resolve();
        return;
      }
      if (now >= nextTickAt) {
        // 每帧推进 1~2 字符确保长句也丝滑跟手
        const stepChars = fullText.length > 150 ? 2 : 1;
        cursor = Math.min(fullText.length, cursor + stepChars);
        const slice = fullText.slice(0, cursor);
        enEl.innerHTML = `<span class="stream-text">${escapeHtml(slice)}</span><span class="stream-cursor" aria-hidden="true"></span>`;

        const curStream = document.getElementById('chat-stream');
        if (curStream && curStream.scrollHeight !== lastHeight) {
          lastHeight = curStream.scrollHeight;
          smoothScrollChat(curStream, { force: false });
        }

        if (cursor >= fullText.length) {
          finishNow();
          return;
        }
        const lastChar = slice[slice.length - 1];
        const pauseExtra = /[.?!]/.test(lastChar) ? 95 : /[,;:]/.test(lastChar) ? 45 : 0;
        nextTickAt = now + baseStepMs + pauseExtra;
      }
      sess.streamRafId = requestAnimationFrame(tick);
    };

    sess.streamRafId = requestAnimationFrame(tick);
  });
}

function startChatSession() {
  const sc = findAnyScenario(state.prepScenarioId);
  if (!sc) return;
  stopSpeaking();
  cancelActiveStream();

  const openingMsgId = `msg_open_${Date.now()}`;
  const openingMsg = {
    id: openingMsgId,
    role: 'assistant',
    content: sc.opening.en,
    translation: sc.opening.zh
  };

  state.activeSession = {
    id: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    scenario: sc,
    difficulty: state.selectedDifficulty,
    messages: [openingMsg],
    collapsedMap: {},
    transOpenMap: {},
    hintOpen: false,
    hintData: null,
    hintLoading: false,
    phrasesOpen: false,
    sending: false,
    reviewing: false,
    draft: '',
    streamingMsgId: openingMsgId,
    streamRafId: null,
    streamFinish: null,
    abortController: null
  };
  state.prepScenarioId = null;
  state.route = 'chat';
  renderApp({ scrollChatToBottom: true });

  // 为开场白加上弹性入场 + 逐字流式生长
  const openRow = document.getElementById(`msg-row-${openingMsgId}`);
  if (openRow) openRow.classList.add('msg-enter-ai');

  const settings = getSettings();
  streamMessageIntoDom(openingMsg, sc.opening.en, settings).then(() => {
    if (settings.autoTts && state.activeSession?.id) {
      toggleSpeakText(sc.opening.en, { id: `tts_msg_${openingMsgId}`, rate: settings.ttsRate });
    }
  });
}

async function handleSendUserAnswer() {
  const sess = state.activeSession;
  if (!sess || sess.sending || sess.reviewing) return;

  // 若上一个 AI 气泡仍在流式收尾，先立即补全再发送新回答
  if (sess.streamingMsgId && sess.streamFinish) {
    sess.streamFinish();
  }

  const box = document.getElementById('chat-input-box');
  const text = String(box ? box.value : sess.draft || '').trim();
  if (!text) {
    showToast('请先用英文输入你的回答哦 ✍️');
    box?.focus();
    return;
  }

  if (/[\u4e00-\u9fa5]/.test(text) && !/[a-zA-Z]{2,}/.test(text)) {
    showToast('请试着用英文打字作答哦！卡壳可以点「💡 我想不出来」看句型提示');
    return;
  }

  stopSpeaking();

  // 1. 温和收起旧反馈卡（直接切换 class 触发平滑高度过渡，不重建 DOM）
  sess.messages.forEach((m) => {
    if (m.role === 'user' && m.feedback && !sess.collapsedMap[m.id]) {
      sess.collapsedMap[m.id] = true;
      const oldCard = document.getElementById(`fb-card-${m.id}`);
      if (oldCard) {
        oldCard.classList.add('is-collapsed');
        const chev = document.getElementById(`fb-chev-${m.id}`);
        if (chev) chev.textContent = '展开 ▾';
      }
    }
  });

  // 关闭提示抽屉（若开着）
  if (sess.hintOpen || sess.phrasesOpen) {
    sess.hintOpen = false;
    sess.hintData = null;
    sess.phrasesOpen = false;
    document.querySelectorAll('.hint-drawer').forEach((d) => d.remove());
  }

  const userMsg = {
    id: `msg_u_${Date.now()}`,
    role: 'user',
    content: text,
    feedback: null
  };

  sess.messages.push(userMsg);
  sess.draft = '';
  sess.sending = true;

  if (box) {
    box.classList.add('just-sent');
    setTimeout(() => {
      box.value = '';
      autoResizeTextarea(box);
      box.classList.remove('just-sent');
    }, 110);
  }
  setChatInputBusy(true);
  updateChatTopProgress(sess);

  // 2. 增量插入用户弹性入场气泡 + 诊断呼吸胶囊，并平滑上推列表
  const streamEl = document.getElementById('chat-stream');
  const settings = getSettings();
  if (streamEl) {
    streamEl.insertAdjacentHTML(
      'beforeend',
      renderUserMessageWithFeedback(userMsg, sess.messages.length - 1, sess.messages.length, sess.scenario, settings, sess, getActiveSpeakingId(), { animateEnter: true })
    );
    smoothScrollChat(streamEl, { force: true });
  }

  // 3. 稍微停顿 150ms 后滑入 AI 思考中气泡，营造真实对话节奏
  await new Promise((r) => setTimeout(r, 150));
  if (!state.activeSession || state.activeSession.id !== sess.id) return;

  if (streamEl && !document.getElementById('chat-typing-row')) {
    streamEl.insertAdjacentHTML(
      'beforeend',
      `<div class="msg-row-ai typing-enter" id="chat-typing-row">
        <div class="ai-avatar">${sess.scenario.icon}</div>
        <div class="ai-bubble">
          <div class="ai-speaker-name">${escapeHtml(sess.scenario.roleName)} 正在思考与诊断你的回答...</div>
          <div class="typing-dots"><span></span><span></span><span></span></div>
        </div>
      </div>`
    );
    smoothScrollChat(streamEl, { force: true });
  }

  const aiMsgId = `msg_a_${Date.now()}`;
  const aiMsg = {
    id: aiMsgId,
    role: 'assistant',
    content: '',
    translation: ''
  };
  let realStreamStarted = false;
  let lastScrollHeight = streamEl ? streamEl.scrollHeight : 0;

  const ensureAiBubbleInserted = (initialContent = '') => {
    const curStream = document.getElementById('chat-stream');
    if (!curStream) return;
    const typingEl = document.getElementById('chat-typing-row');
    if (typingEl) typingEl.remove();

    if (!document.getElementById(`msg-row-${aiMsgId}`)) {
      aiMsg.content = initialContent;
      sess.streamingMsgId = aiMsgId;
      curStream.insertAdjacentHTML(
        'beforeend',
        renderAiMessageBubble(aiMsg, sess.scenario, settings, sess, getActiveSpeakingId(), { animateEnter: true, isStreaming: true })
      );
      lastScrollHeight = curStream.scrollHeight;
      smoothScrollChat(curStream, { force: true });
    }
  };

  try {
    const isLive = isLiveAiConfigured(settings);
    const turnPromise = generateTurnResponse({
      settings,
      scenario: sess.scenario,
      difficulty: sess.difficulty,
      messages: sess.messages.slice(0, -1),
      userText: text,
      onReplyDelta: (partialText) => {
        if (!state.activeSession || state.activeSession.id !== sess.id) return;
        realStreamStarted = true;
        ensureAiBubbleInserted(partialText);
        aiMsg.content = partialText;
        const enEl = document.getElementById(`stream-en-${aiMsgId}`);
        if (enEl) {
          enEl.innerHTML = `<span class="stream-text">${escapeHtml(partialText)}</span><span class="stream-cursor" aria-hidden="true"></span>`;
        }
        const curStream = document.getElementById('chat-stream');
        if (curStream && curStream.scrollHeight !== lastScrollHeight) {
          lastScrollHeight = curStream.scrollHeight;
          smoothScrollChat(curStream, { force: false });
        }
      }
    });

    // 演示模式下留出 320ms 自然呼吸感再揭晓纠错卡与逐字吐字
    const [res] = await Promise.all([
      turnPromise,
      isLive ? Promise.resolve() : new Promise((r) => setTimeout(r, 320))
    ]);

    if (!state.activeSession || state.activeSession.id !== sess.id) return;

    // 4. 先将诊断呼吸胶囊平滑替换为带弹性展开的「每答纠错反馈卡」
    userMsg.feedback = res.feedback;
    sess.collapsedMap[userMsg.id] = false;
    if (res.feedback?.corrections?.length) {
      addMistakesFromTurn(res.feedback.corrections, {
        fullSentence: text,
        scenarioId: sess.scenario.id,
        scenarioTitle: sess.scenario.title
      });
    }

    const diagPill = document.getElementById(`diag-pill-${userMsg.id}`);
    const fbHtml = renderFeedbackCardHtml(userMsg, sess.scenario, sess, getActiveSpeakingId(), { animateEnter: true });
    if (diagPill) {
      diagPill.outerHTML = fbHtml;
    } else {
      const userGroup = document.getElementById(`msg-user-group-${userMsg.id}`);
      if (userGroup && !document.getElementById(`fb-card-${userMsg.id}`)) {
        userGroup.insertAdjacentHTML('beforeend', fbHtml);
      }
    }
    smoothScrollChat(document.getElementById('chat-stream'), { force: false });

    // 5. 把 AI 回复推进会话记录，并按真 SSE 收尾 或 前端打字机逐字生长
    aiMsg.content = res.reply;
    aiMsg.translation = res.replyTranslation || '';
    sess.messages.push(aiMsg);
    sess.sending = false;
    setChatInputBusy(false);

    if (realStreamStarted) {
      // 真 SSE 已经逐字长出来，直接收尾升级为可点词查义 + 淡入译文与朗读按钮
      ensureAiBubbleInserted(res.reply);
      finalizeStreamedMessage(aiMsg, settings);
    } else {
      // 演示模式 / 非 SSE 返回：短停 120ms 后让 AI 气泡弹性滑入并逐字长出来
      await new Promise((r) => setTimeout(r, 120));
      if (!state.activeSession || state.activeSession.id !== sess.id) return;
      ensureAiBubbleInserted('');
      await streamMessageIntoDom(aiMsg, res.reply, settings);
    }

    if (settings.autoTts && state.activeSession?.id === sess.id) {
      toggleSpeakText(res.reply, { id: `tts_msg_${aiMsgId}`, rate: settings.ttsRate });
    }
  } catch (err) {
    sess.sending = false;
    document.getElementById('chat-typing-row')?.remove();
    document.getElementById(`msg-row-${aiMsgId}`)?.remove();
    sess.streamingMsgId = null;
    // 保留失败气泡并附带一键「失败重发」按钮（同时恢复原草稿避免丢失）
    userMsg.failed = true;
    userMsg.errorMsg = err.message;
    const userGroup = document.getElementById(`msg-user-group-${userMsg.id}`);
    if (userGroup) {
      userGroup.outerHTML = renderUserMessageWithFeedback(userMsg, sess.messages.length - 1, sess.messages.length, sess.scenario, settings, sess, getActiveSpeakingId());
    }
    sess.draft = text;
    setChatInputBusy(false);
    updateChatTopProgress(sess);
    const curBox = document.getElementById('chat-input-box');
    if (curBox && !curBox.value) {
      curBox.value = text;
      autoResizeTextarea(curBox);
    }
    smoothScrollChat(document.getElementById('chat-stream'), { force: true });
    showToast(`请求失败：${err.message}`, 3800);
  }
}

async function handleFinishAndReview() {
  const sess = state.activeSession;
  if (!sess || sess.reviewing || sess.sending) return;

  const userTurns = sess.messages.filter((m) => m.role === 'user');
  if (userTurns.length === 0) {
    showToast('至少先用英文回答 1 轮，才能为你生成有针对性的复盘报告哦！');
    return;
  }

  stopSpeaking();
  sess.reviewing = true;
  renderApp({ scrollChatToBottom: true });

  const settings = getSettings();
  try {
    const review = await generateSessionReview({
      settings,
      scenario: sess.scenario,
      difficulty: sess.difficulty,
      messages: sess.messages
    });

    const savedRecord = saveCompletedSession({
      id: sess.id,
      scenario: sess.scenario,
      difficulty: sess.difficulty,
      messages: sess.messages,
      review,
      isDemo: !isLiveAiConfigured(settings)
    });

    state.activeSession = null;
    state.viewingSession = savedRecord;
    state.reviewTab = 'report';
    state.route = 'review';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
    showToast('🎉 练习完成！复盘与错题已自动保存到本地');
  } catch (err) {
    sess.reviewing = false;
    renderApp();
    showToast(`生成复盘出错：${err.message}`, 3500);
  }
}

async function handleToggleHint() {
  const sess = state.activeSession;
  if (!sess) return;
  if (sess.hintOpen) {
    sess.hintOpen = false;
    renderApp();
    return;
  }
  sess.phrasesOpen = false;
  if (sess.hintData) {
    sess.hintOpen = true;
    renderApp();
    return;
  }

  sess.hintLoading = true;
  renderApp();
  try {
    const hints = await generateTurnHint({
      settings: getSettings(),
      scenario: sess.scenario,
      messages: sess.messages
    });
    sess.hintData = hints;
    sess.hintOpen = true;
  } finally {
    sess.hintLoading = false;
    renderApp();
  }
}

function insertTextIntoChatInput(snippet, isStarter = false) {
  const box = document.getElementById('chat-input-box');
  if (!box || !state.activeSession) return;

  if (isStarter) {
    // 填入开口句型框架并把光标定位到 ___ 位置方便用户直接替换填写
    const cleanStarter = snippet.replace(/\.\.\.$/, '');
    const blankIdx = cleanStarter.indexOf('___');
    if (blankIdx !== -1) {
      box.value = cleanStarter;
      box.focus();
      box.setSelectionRange(blankIdx, blankIdx + 3);
    } else {
      box.value = cleanStarter + ' ';
      box.focus();
    }
  } else {
    const cur = box.value;
    const spacer = cur && !/\s$/.test(cur) ? ' ' : '';
    box.value = `${cur}${spacer}${snippet}`;
    box.focus();
  }
  state.activeSession.draft = box.value;
  autoResizeTextarea(box);
}

function openWordLookup(rawWord, contextSentence) {
  const clean = normalizeWord(rawWord);
  if (!clean) return;
  const currentSc = state.activeSession?.scenario || null;
  const localHit = lookupLocalWord(clean, currentSc);
  state.wordLookupModal = {
    word: clean,
    context: contextSentence || clean,
    data: localHit,
    loadingAi: false,
    errorAi: ''
  };
  renderApp();
}

async function handleAiWordExplain() {
  const wm = state.wordLookupModal;
  if (!wm || wm.loadingAi) return;
  wm.loadingAi = true;
  wm.errorAi = '';
  renderApp();

  try {
    const aiData = await explainWordInContext({
      settings: getSettings(),
      word: wm.word,
      contextSentence: wm.context
    });
    wm.data = aiData;
  } catch (err) {
    wm.errorAi = `AI 查词失败：${err.message}`;
  } finally {
    wm.loadingAi = false;
    renderApp();
  }
}

function readSettingsInputsAndSave() {
  const keyEl = document.getElementById('cfg-api-key');
  const urlEl = document.getElementById('cfg-base-url');
  const modelEl = document.getElementById('cfg-model');
  const patch = {};
  if (keyEl) patch.apiKey = keyEl.value.trim();
  if (urlEl) patch.baseUrl = urlEl.value.trim();
  if (modelEl) patch.model = modelEl.value.trim();
  if (patch.apiKey) patch.mode = 'auto';
  return saveSettings(patch);
}

async function handleTestConnection() {
  const updated = readSettingsInputsAndSave();
  state.testingApi = true;
  state.apiTestResult = null;
  renderApp();

  try {
    const res = await testAiConnection(updated);
    state.apiTestResult = {
      ok: true,
      msg: `✅ 连接成功！响应耗时 ${res.latencyMs}ms，现在可以去畅享 AI 自由对话啦！`
    };
    showToast('🎉 API 连接测试通过！');
  } catch (err) {
    state.apiTestResult = {
      ok: false,
      msg: `❌ ${err.message}`
    };
  } finally {
    state.testingApi = false;
    renderApp();
  }
}

function autoResizeTextarea(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = `${Math.min(112, el.scrollHeight)}px`;
}

// ==================== v2.0 专项特训与艾宾浩斯复习控制函数 ====================

async function handleSubmitUpgrade() {
  const draftEl = document.getElementById('upgrade-draft-input');
  const draft = String(draftEl ? draftEl.value : state.upgradeDraft).trim();
  const zhEl = document.getElementById('upgrade-custom-zh');
  const customZh = String(zhEl ? zhEl.value : state.upgradeCustomZh).trim();

  if (!draft) {
    showToast('先试着写出你自己的英文版本，再看三档升级收获最大哦 ✍️');
    draftEl?.focus();
    return;
  }
  state.upgradeDraft = draft;
  state.upgradeCustomZh = customZh;

  const items = getFilteredUpgradeItems();
  const promptItem = state.upgradeMode === 'bank' && items.length ? items[state.upgradeIndex % items.length] : null;

  state.upgradeLoading = true;
  renderApp();
  try {
    const res = await generateExpressionUpgrade({
      settings: getSettings(),
      promptItem,
      customZhIntent: customZh,
      userDraft: draft
    });
    state.upgradeResult = res;
    saveUpgradeRecord({
      promptId: promptItem?.id || 'custom',
      category: promptItem?.category || 'custom',
      zhIntent: promptItem?.zhIntent || customZh || draft,
      userDraft: draft,
      draftTier: res.draftTier,
      tiers: res.tiers,
      diffPoints: res.diffPoints,
      isDemo: res.isDemo
    });
    showToast(`✨ 已完成定级（${res.draftTier}）并计入本周目标`);
  } finally {
    state.upgradeLoading = false;
    renderApp();
  }
}

function handleCheckDictation() {
  const pool = getDictationPool();
  const item = pool.length ? pool[state.dictIndex % pool.length] : null;
  if (!item) return;

  const box = document.getElementById('dictation-input-box');
  const input = String(box ? box.value : state.dictInput).trim();
  if (!input) {
    showToast('请先听音频并打字复述你听到的内容 🎧');
    box?.focus();
    return;
  }
  state.dictInput = input;
  const diff = diffDictation(item.en, input);
  state.dictResult = diff;

  saveDictationRecord({
    itemId: item.id,
    category: item.category,
    en: item.en,
    userInput: input,
    accuracy: diff.accuracy,
    typoCount: diff.typoList.length,
    missingCount: diff.missingList.length
  });
  showToast(
    diff.accuracy >= 85
      ? `🎉 听写准确率 ${diff.accuracy}%！耳朵和拼写都很棒！`
      : `已完成逐词比对（准确率 ${diff.accuracy}%），看看高亮差异吧`
  );
  renderApp();
}

async function openSrsQueue(queueIds = []) {
  const all = getMistakes();
  const validIds = queueIds.filter((id) => all.some((m) => m.id === id));
  if (!validIds.length) return;
  const firstMistake = all.find((m) => m.id === validIds[0]);

  state.srsModal = {
    queueIds: validIds,
    currentIdx: 0,
    mistake: firstMistake,
    drill: pickNewDrillForMistake(firstMistake, []),
    userInput: '',
    result: null,
    loading: false,
    usedDrillIds: [],
    passedCount: 0
  };
  renderApp();

  // 若配置了真实 AI Key，则尝试实时生成更贴合该错题的全新检验题
  if (isLiveAiConfigured(getSettings())) {
    state.srsModal.loading = true;
    renderApp();
    try {
      const drill = await generateMistakeDrill({
        settings: getSettings(),
        mistake: firstMistake,
        excludeIds: []
      });
      if (state.srsModal && state.srsModal.mistake.id === firstMistake.id) {
        state.srsModal.drill = drill;
      }
    } finally {
      if (state.srsModal) {
        state.srsModal.loading = false;
        renderApp();
      }
    }
  }
}

async function handleSubmitSrsDrill() {
  const sm = state.srsModal;
  if (!sm || !sm.drill) return;
  const inputEl = document.getElementById('srs-drill-input');
  const ans = String(inputEl ? inputEl.value : sm.userInput).trim();
  if (!ans) {
    showToast('先写出你的英文造句再来检验吧 ✍️');
    inputEl?.focus();
    return;
  }
  sm.userInput = ans;
  sm.loading = true;
  renderApp();

  try {
    const evalRes = await evaluateMistakeDrill({
      settings: getSettings(),
      mistake: sm.mistake,
      drill: sm.drill,
      userAnswer: ans
    });
    sm.result = evalRes;
    recordMistakeReviewResult(sm.mistake.id, {
      passed: evalRes.passed,
      userSentence: ans,
      drillPrompt: sm.drill.promptZh
    });
    if (evalRes.passed) {
      sm.passedCount += 1;
      showToast('✅ 检验通过！该错题艾宾浩斯间隔已拉长');
    }
  } finally {
    sm.loading = false;
    renderApp();
  }
}

function handleSwapSrsDrill() {
  const sm = state.srsModal;
  if (!sm) return;
  const used = [...sm.usedDrillIds, sm.drill?.id].filter(Boolean);
  sm.usedDrillIds = used;
  sm.drill = pickNewDrillForMistake(sm.mistake, used);
  sm.userInput = '';
  sm.result = null;
  renderApp();
}

function handleNextSrsItem() {
  const sm = state.srsModal;
  if (!sm) return;
  const nextIdx = sm.currentIdx + 1;
  if (nextIdx >= sm.queueIds.length) {
    const cnt = sm.passedCount;
    state.srsModal = null;
    showToast(`🎉 本轮艾宾浩斯复习完成（通过 ${cnt} 题），继续保持！`);
    renderApp();
    return;
  }
  const nextMistake = getMistakes().find((m) => m.id === sm.queueIds[nextIdx]);
  if (!nextMistake) {
    state.srsModal = null;
    renderApp();
    return;
  }
  sm.currentIdx = nextIdx;
  sm.mistake = nextMistake;
  sm.drill = pickNewDrillForMistake(nextMistake, []);
  sm.userInput = '';
  sm.result = null;
  sm.usedDrillIds = [];
  renderApp();
}

// ==================== 全局事件委托绑定 ====================

function bindGlobalEvents() {
  document.addEventListener('click', async (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.getAttribute('data-action');

    switch (action) {
      case 'nav': {
        const nextRoute = target.getAttribute('data-route');
        if (state.route === 'chat' && state.activeSession) {
          const userTurns = state.activeSession.messages.filter((m) => m.role === 'user').length;
          if (userTurns > 0 && !window.confirm('当前对话尚未生成结束复盘，确定离开返回吗？')) {
            return;
          }
          cancelActiveStream();
        }
        stopSpeaking();
        state.route = nextRoute;
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderApp();
        break;
      }

      case 'filter-cat': {
        state.categoryFilter = target.getAttribute('data-cat') || 'all';
        renderApp();
        break;
      }

      case 'open-studio-tab': {
        state.studioTab = target.getAttribute('data-tab') || 'upgrade';
        state.route = 'studio';
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderApp();
        break;
      }

      case 'open-srs-quick': {
        state.route = 'notebook';
        state.notebookTab = 'mistakes';
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderApp();
        const due = getDueMistakes();
        if (due.length > 0) {
          openSrsQueue(due.map((m) => m.id));
        }
        break;
      }

      case 'set-studio-tab': {
        stopSpeaking();
        state.studioTab = target.getAttribute('data-tab') || 'upgrade';
        renderApp();
        break;
      }

      case 'set-upgrade-cat': {
        state.upgradeMode = 'bank';
        state.upgradeCategory = target.getAttribute('data-cat') || 'all';
        state.upgradeIndex = 0;
        state.upgradeDraft = '';
        state.upgradeResult = null;
        renderApp();
        break;
      }

      case 'toggle-upgrade-mode': {
        state.upgradeMode = state.upgradeMode === 'custom' ? 'bank' : 'custom';
        state.upgradeDraft = '';
        state.upgradeResult = null;
        renderApp();
        break;
      }

      case 'append-upgrade-kw': {
        const kw = target.getAttribute('data-word') || '';
        const box = document.getElementById('upgrade-draft-input');
        const cur = box ? box.value : state.upgradeDraft;
        const spacer = cur && !/\s$/.test(cur) ? ' ' : '';
        const nextVal = `${cur}${spacer}${kw}`;
        state.upgradeDraft = nextVal;
        if (box) {
          box.value = nextVal;
          box.focus();
        }
        break;
      }

      case 'submit-upgrade': {
        handleSubmitUpgrade();
        break;
      }

      case 'next-upgrade-item': {
        const items = getFilteredUpgradeItems();
        state.upgradeIndex = items.length ? (state.upgradeIndex + 1) % items.length : 0;
        state.upgradeDraft = '';
        state.upgradeResult = null;
        renderApp();
        break;
      }

      case 'set-dict-cat': {
        stopSpeaking();
        state.dictSource = 'bank';
        state.dictCategory = target.getAttribute('data-cat') || 'all';
        state.dictIndex = 0;
        state.dictInput = '';
        state.dictResult = null;
        state.dictHintLevel = 0;
        state.dictPeekOpen = false;
        renderApp();
        break;
      }

      case 'toggle-dict-source': {
        stopSpeaking();
        state.dictSource = state.dictSource === 'expressions' ? 'bank' : 'expressions';
        state.dictIndex = 0;
        state.dictInput = '';
        state.dictResult = null;
        state.dictHintLevel = 0;
        state.dictPeekOpen = false;
        renderApp();
        break;
      }

      case 'play-dictation': {
        const pool = getDictationPool();
        const item = pool.length ? pool[state.dictIndex % pool.length] : null;
        if (item) {
          const res = toggleSpeakText(item.en, { id: `dic_play_${item.id}`, rate: state.dictRate });
          if (!res.supported) showToast('当前浏览器不支持内置 TTS 朗读');
        }
        break;
      }

      case 'set-dict-rate': {
        state.dictRate = Number(target.getAttribute('data-rate')) || 0.9;
        showToast(`🎧 听写语速已切换为 ${state.dictRate}x`);
        renderApp();
        break;
      }

      case 'set-dict-hint': {
        const lv = Number(target.getAttribute('data-level')) || 1;
        state.dictHintLevel = state.dictHintLevel === lv ? 0 : lv;
        renderApp();
        break;
      }

      case 'peek-dictation': {
        state.dictPeekOpen = true;
        renderApp();
        setTimeout(() => {
          state.dictPeekOpen = false;
          renderApp();
        }, 3000);
        break;
      }

      case 'check-dictation': {
        handleCheckDictation();
        break;
      }

      case 'next-dictation': {
        stopSpeaking();
        const pool = getDictationPool();
        state.dictIndex = pool.length ? (state.dictIndex + 1) % pool.length : 0;
        state.dictInput = '';
        state.dictResult = null;
        state.dictHintLevel = 0;
        state.dictPeekOpen = false;
        renderApp();
        break;
      }

      case 'set-mistake-view': {
        state.mistakeViewMode = target.getAttribute('data-mode') || 'cluster';
        renderApp();
        break;
      }

      case 'toggle-cluster': {
        const tp = target.getAttribute('data-type');
        if (tp) {
          const curOpen = state.expandedClusters[tp] !== false;
          state.expandedClusters[tp] = !curOpen;
          renderApp();
        }
        break;
      }

      case 'seed-demo-mistakes': {
        seedDemoMistakes();
        showToast('🎭 已载入 4 条矿业/面试高频示例错题，点击开始复习吧！');
        renderApp();
        break;
      }

      case 'start-srs-queue': {
        const due = getDueMistakes();
        if (!due.length) {
          showToast('今日待复习队列已全部完成 🎉');
          return;
        }
        openSrsQueue(due.map((m) => m.id));
        break;
      }

      case 'drill-single-mistake': {
        const id = target.getAttribute('data-id');
        if (id) openSrsQueue([id]);
        break;
      }

      case 'close-srs-modal':
      case 'close-srs-backdrop': {
        if (action === 'close-srs-backdrop' && e.target !== target) return;
        state.srsModal = null;
        renderApp();
        break;
      }

      case 'submit-srs-drill': {
        handleSubmitSrsDrill();
        break;
      }

      case 'srs-swap-drill': {
        handleSwapSrsDrill();
        break;
      }

      case 'srs-next-item': {
        handleNextSrsItem();
        break;
      }

      case 'set-expr-tier': {
        state.exprTierFilter = target.getAttribute('data-tier') || 'all';
        renderApp();
        break;
      }

      case 'set-weekly-goal': {
        const goal = Number(target.getAttribute('data-goal')) || 5;
        saveSettings({ weeklyGoal: goal });
        showToast(`🎯 每周学习目标已设为 ${goal} 次`);
        renderApp();
        break;
      }

      case 'open-prep': {
        const id = target.getAttribute('data-scenario-id');
        openScenarioPrep(id);
        break;
      }

      case 'close-prep':
      case 'close-prep-backdrop': {
        if (action === 'close-prep-backdrop' && e.target !== target) return;
        state.prepScenarioId = null;
        renderApp();
        break;
      }

      case 'select-prep-diff': {
        const diff = target.getAttribute('data-diff') || 'normal';
        state.selectedDifficulty = diff;
        saveSettings({ defaultDifficulty: diff });
        renderApp();
        break;
      }

      case 'start-scenario-chat': {
        startChatSession();
        break;
      }

      case 'exit-chat': {
        const userTurns = state.activeSession?.messages.filter((m) => m.role === 'user').length || 0;
        if (userTurns > 0 && !window.confirm('直接退出将不会生成本场复盘报告（可点右上角「结束练习」保存复盘）。确定直接退出吗？')) {
          return;
        }
        stopSpeaking();
        cancelActiveStream();
        state.activeSession = null;
        state.route = 'home';
        renderApp();
        break;
      }

      case 'skip-stream': {
        if (state.activeSession?.streamingMsgId && state.activeSession?.streamFinish) {
          state.activeSession.streamFinish();
        }
        break;
      }

      case 'scroll-to-bottom': {
        smoothScrollChat(document.getElementById('chat-stream'), { force: true });
        break;
      }

      case 'retry-failed-msg': {
        const msgId = target.getAttribute('data-msg-id');
        const sess = state.activeSession;
        if (!sess || !msgId || sess.sending) break;
        const idx = sess.messages.findIndex((m) => m.id === msgId);
        if (idx === -1) break;
        const retryText = sess.messages[idx].content;
        sess.messages.splice(idx, 1);
        document.getElementById(`msg-user-group-${msgId}`)?.remove();
        const box = document.getElementById('chat-input-box');
        if (box) {
          box.value = retryText;
          autoResizeTextarea(box);
        }
        sess.draft = retryText;
        handleSendUserAnswer();
        break;
      }

      case 'send-answer': {
        handleSendUserAnswer();
        break;
      }

      case 'finish-session': {
        cancelActiveStream();
        handleFinishAndReview();
        break;
      }

      case 'toggle-feedback-card': {
        const msgId = target.getAttribute('data-msg-id');
        if (state.activeSession && msgId) {
          const isNowCollapsed = !state.activeSession.collapsedMap[msgId];
          state.activeSession.collapsedMap[msgId] = isNowCollapsed;
          const cardEl = document.getElementById(`fb-card-${msgId}`);
          if (cardEl) {
            cardEl.classList.toggle('is-collapsed', isNowCollapsed);
            const chev = document.getElementById(`fb-chev-${msgId}`);
            if (chev) chev.textContent = isNowCollapsed ? '展开 ▾' : '收起 ▴';
          } else {
            renderApp();
          }
        } else if (state.route === 'review' && msgId) {
          const cardEl = document.getElementById(`fb-card-${msgId}`);
          if (cardEl) {
            const isNowCollapsed = cardEl.classList.toggle('is-collapsed');
            const chev = document.getElementById(`fb-chev-${msgId}`);
            if (chev) chev.textContent = isNowCollapsed ? '展开 ▾' : '收起 ▴';
          }
        }
        break;
      }

      case 'toggle-global-trans': {
        const cur = getSettings();
        saveSettings({ showTranslation: !cur.showTranslation });
        renderApp();
        break;
      }

      case 'toggle-msg-trans': {
        const msgId = target.getAttribute('data-msg-id');
        if (state.activeSession && msgId) {
          state.activeSession.transOpenMap[msgId] = !state.activeSession.transOpenMap[msgId];
          const msgObj = state.activeSession.messages.find((m) => m.id === msgId);
          const zhEl = document.getElementById(`msg-zh-${msgId}`);
          if (msgObj && zhEl) {
            const showZh = getSettings().showTranslation || Boolean(state.activeSession.transOpenMap[msgId]);
            if (showZh) {
              zhEl.textContent = msgObj.translation || '';
              zhEl.classList.remove('is-hidden');
              zhEl.classList.add('bubble-zh-reveal');
            } else {
              zhEl.classList.add('is-hidden');
              zhEl.classList.remove('bubble-zh-reveal');
            }
            target.textContent = `译 ${showZh ? '收起' : '中文'}`;
            smoothScrollChat(document.getElementById('chat-stream'), { force: false });
          } else {
            renderApp();
          }
        }
        break;
      }

      case 'cycle-tts-speed': {
        const cur = Number(getSettings().ttsRate) || 0.95;
        const idx = TTS_SPEEDS.findIndex((s) => Math.abs(s - cur) < 0.03);
        const nextSpeed = TTS_SPEEDS[(idx + 1) % TTS_SPEEDS.length];
        saveSettings({ ttsRate: nextSpeed });
        showToast(`🔊 朗读语速已切换为 ${nextSpeed}x`);
        renderApp();
        break;
      }

      case 'speak-text': {
        e.stopPropagation();
        const txt = target.getAttribute('data-text') || '';
        const ttsId = target.getAttribute('data-tts-id') || 'default';
        const rate = getSettings().ttsRate || 0.95;
        const res = toggleSpeakText(txt, { id: ttsId, rate });
        if (!res.supported) {
          showToast('当前浏览器不支持内置语音朗读 (Web Speech TTS)');
        }
        break;
      }

      case 'lookup-word': {
        e.stopPropagation();
        const w = target.getAttribute('data-word');
        const ctx = target.getAttribute('data-context');
        openWordLookup(w, ctx);
        break;
      }

      case 'close-word-modal':
      case 'close-word-backdrop': {
        if (action === 'close-word-backdrop' && e.target !== target) return;
        state.wordLookupModal = null;
        renderApp();
        break;
      }

      case 'ai-explain-word': {
        handleAiWordExplain();
        break;
      }

      case 'toggle-hint': {
        handleToggleHint();
        break;
      }

      case 'close-hint': {
        if (state.activeSession) {
          state.activeSession.hintOpen = false;
          renderApp();
        }
        break;
      }

      case 'toggle-phrases-drawer': {
        if (state.activeSession) {
          state.activeSession.hintOpen = false;
          state.activeSession.phrasesOpen = !state.activeSession.phrasesOpen;
          renderApp();
        }
        break;
      }

      case 'insert-starter': {
        insertTextIntoChatInput(target.getAttribute('data-starter') || '', true);
        break;
      }

      case 'insert-keyword': {
        insertTextIntoChatInput(target.getAttribute('data-word') || '', false);
        break;
      }

      case 'toggle-save-expr': {
        e.stopPropagation();
        const phrase = target.getAttribute('data-phrase');
        const res = toggleSaveExpression({
          phrase,
          phonetic: target.getAttribute('data-phonetic') || '',
          meaning: target.getAttribute('data-meaning') || '',
          example: target.getAttribute('data-example') || '',
          scenarioTitle: target.getAttribute('data-scenario-title') || '对话精选',
          tier: target.getAttribute('data-tier') || '',
          sourceType: target.getAttribute('data-source-type') || 'chat'
        });
        showToast(res.saved ? '⭐ 已收藏到表达本' : '已取消收藏');
        renderApp();
        break;
      }

      case 'save-all-review-expr': {
        const exprs = state.viewingSession?.review?.learnedExpressions || [];
        let added = 0;
        exprs.forEach((item) => {
          if (!isExpressionSaved(item.phrase)) {
            toggleSaveExpression({
              ...item,
              scenarioTitle: state.viewingSession?.scenarioTitle || '复盘精选'
            });
            added++;
          }
        });
        showToast(added > 0 ? `⭐ 已将 ${added} 条地道表达加入收藏本` : '本场表达已在收藏本中啦');
        renderApp();
        break;
      }

      case 'copy-text': {
        const txt = target.getAttribute('data-text') || '';
        try {
          await navigator.clipboard.writeText(txt);
          showToast('📋 已复制到剪贴板，可随时朗读背诵');
        } catch {
          showToast('复制失败，请长按手动选择复制');
        }
        break;
      }

      case 'set-review-tab': {
        state.reviewTab = target.getAttribute('data-tab') || 'report';
        renderApp();
        break;
      }

      case 'set-trend-metric': {
        state.trendMetric = target.getAttribute('data-metric') || 'overall';
        renderApp();
        break;
      }

      case 'filter-history': {
        state.historyCategoryFilter = target.getAttribute('data-cat') || 'all';
        renderApp();
        break;
      }

      case 'open-history-session': {
        const id = target.getAttribute('data-session-id');
        const sess = getSessionById(id);
        if (sess) {
          state.viewingSession = sess;
          state.reviewTab = 'report';
          state.route = 'review';
          window.scrollTo({ top: 0, behavior: 'instant' });
          renderApp();
        }
        break;
      }

      case 'delete-session': {
        e.stopPropagation();
        const id = target.getAttribute('data-session-id');
        if (window.confirm('确定删除这条历史练习记录吗？')) {
          deleteSession(id);
          showToast('已删除该条练习记录');
          renderApp();
        }
        break;
      }

      case 'set-notebook-tab': {
        state.notebookTab = target.getAttribute('data-tab') || 'mistakes';
        renderApp();
        break;
      }

      case 'set-mistake-status': {
        state.mistakeStatusFilter = target.getAttribute('data-status') || 'pending';
        renderApp();
        break;
      }

      case 'set-mistake-type': {
        state.mistakeTypeFilter = target.getAttribute('data-type') || 'all';
        renderApp();
        break;
      }

      case 'toggle-quiz-mask': {
        state.quizMaskMode = !state.quizMaskMode;
        state.revealedQuizIds = {};
        renderApp();
        break;
      }

      case 'reveal-quiz-item': {
        if (!state.quizMaskMode) return;
        const id = target.getAttribute('data-id');
        state.revealedQuizIds[id] = !state.revealedQuizIds[id];
        renderApp();
        break;
      }

      case 'toggle-mistake-mastered': {
        toggleMistakeMastered(target.getAttribute('data-id'));
        renderApp();
        break;
      }

      case 'delete-mistake': {
        deleteMistake(target.getAttribute('data-id'));
        renderApp();
        break;
      }

      case 'delete-saved-expr': {
        deleteSavedExpression(target.getAttribute('data-id'));
        renderApp();
        break;
      }

      // === 设置页相关动作 ===
      case 'set-ai-mode': {
        const mode = target.getAttribute('data-mode') || 'auto';
        saveSettings({ mode });
        state.apiTestResult = null;
        renderApp();
        break;
      }

      case 'set-provider': {
        // 切换前先保存当前输入框已填内容到旧预置
        readSettingsInputsAndSave();
        const nextPreset = target.getAttribute('data-provider') || 'deepseek';
        saveSettings({ preset: nextPreset, provider: nextPreset });
        state.apiTestResult = null;
        renderApp();
        break;
      }

      case 'apply-vendor-preset': {
        const keyVal = document.getElementById('cfg-api-key')?.value?.trim();
        const baseUrl = target.getAttribute('data-base-url');
        const model = target.getAttribute('data-model');
        saveSettings({
          ...(keyVal !== undefined ? { apiKey: keyVal } : {}),
          baseUrl,
          model
        });
        state.apiTestResult = null;
        showToast(`已填入接口地址与推荐模型 ${model}`);
        renderApp();
        break;
      }

      case 'pick-suggested-model': {
        const m = target.getAttribute('data-model');
        const modelEl = document.getElementById('cfg-model');
        if (modelEl) modelEl.value = m;
        readSettingsInputsAndSave();
        renderApp();
        break;
      }

      case 'toggle-show-key': {
        readSettingsInputsAndSave();
        state.showApiKey = !state.showApiKey;
        renderApp();
        break;
      }

      case 'toggle-key-guide': {
        readSettingsInputsAndSave();
        state.showKeyGuide = !state.showKeyGuide;
        renderApp();
        break;
      }

      case 'save-api-settings': {
        const updated = readSettingsInputsAndSave();
        state.apiTestResult = null;
        showToast(
          isLiveAiConfigured(updated)
            ? '💾 配置已保存在本地浏览器，AI 自由对话已启用！'
            : '💾 已保存（未填 Key，将使用内置演示模式）'
        );
        renderApp();
        break;
      }

      case 'test-api-connection': {
        handleTestConnection();
        break;
      }

      case 'clear-api-key': {
        saveSettings({ apiKey: '' });
        state.apiTestResult = null;
        showToast('已清除本地保存的当前接口 API Key');
        renderApp();
        break;
      }

      case 'set-tts-rate': {
        const rate = Number(target.getAttribute('data-rate')) || 0.95;
        saveSettings({ ttsRate: rate });
        showToast(`朗读语速已设为 ${rate}x`);
        renderApp();
        break;
      }

      case 'toggle-auto-tts': {
        saveSettings({ autoTts: target.checked });
        break;
      }

      case 'toggle-default-trans': {
        saveSettings({ showTranslation: target.checked });
        break;
      }

      case 'open-custom-modal': {
        state.customScenarioModalOpen = true;
        renderApp();
        break;
      }

      case 'close-custom-modal':
      case 'close-custom-backdrop': {
        if (action === 'close-custom-backdrop' && e.target !== target) return;
        state.customScenarioModalOpen = false;
        renderApp();
        break;
      }

      case 'create-custom-scenario': {
        const title = document.getElementById('custom-sc-title')?.value?.trim();
        if (!title) {
          showToast('请先填写自定义场景名称');
          return;
        }
        const category = document.getElementById('custom-sc-cat')?.value || 'interview';
        const roleInput = document.getElementById('custom-sc-role')?.value?.trim() || 'Alex (Conversation Partner)';
        const goal = document.getElementById('custom-sc-goal')?.value?.trim();
        const openingEn = document.getElementById('custom-sc-opening')?.value?.trim();

        const created = addCustomScenario({
          title,
          category,
          roleName: roleInput,
          roleTitle: category === 'interview' ? '自定义面试官' : '自定义海外沟通对象',
          goal,
          openingEn
        });
        state.customScenarioModalOpen = false;
        state.prepScenarioId = created.id;
        showToast('✨ 自定义场景已创建！');
        renderApp();
        break;
      }

      case 'delete-custom-scenario': {
        e.stopPropagation();
        const scId = target.getAttribute('data-scenario-id');
        if (window.confirm('确定删除这个自定义场景吗？')) {
          deleteCustomScenario(scId);
          renderApp();
        }
        break;
      }

      case 'open-pwa-guide': {
        state.pwaGuideModalOpen = true;
        renderApp();
        break;
      }

      case 'close-pwa-guide':
      case 'close-pwa-backdrop': {
        if (action === 'close-pwa-backdrop' && e.target !== target) return;
        state.pwaGuideModalOpen = false;
        renderApp();
        break;
      }

      case 'trigger-native-install': {
        if (state.deferredInstallPrompt) {
          state.deferredInstallPrompt.prompt();
          await state.deferredInstallPrompt.userChoice;
          state.deferredInstallPrompt = null;
          state.pwaGuideModalOpen = false;
          renderApp();
        }
        break;
      }

      case 'export-data': {
        const json = exportAllData();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sealspeak-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('📤 学习记录备份已下载');
        break;
      }

      case 'clear-all-records': {
        if (window.confirm('确定清空全部历史对话记录、错题本与收藏表达吗？（你填写的 API Key 将保留）')) {
          clearPracticeRecords({ keepApiKey: true });
          showToast('🗑️ 已清空本地练习记录');
          renderApp();
        }
        break;
      }
    }
  });

  // 聊天输入框自适应高度 + Enter 快捷发送
  document.addEventListener('input', (e) => {
    if (e.target.id === 'chat-input-box') {
      autoResizeTextarea(e.target);
      if (state.activeSession) {
        state.activeSession.draft = e.target.value;
      }
    } else if (e.target.id === 'expr-search-input') {
      state.exprSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderApp();
      const nextInput = document.getElementById('expr-search-input');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(pos, pos);
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.id === 'chat-input-box' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      handleSendUserAnswer();
    }
  });

  // 导入备份文件监听
  document.addEventListener('change', (e) => {
    if (e.target.id === 'import-json-file' && e.target.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          importAllData(String(reader.result || ''));
          showToast('📥 学习备份已成功恢复！');
          renderApp();
        } catch (err) {
          showToast(`导入失败：${err.message}`);
        }
      };
      reader.readAsText(e.target.files[0]);
    }
  });
}

// 启动应用
initApp();
