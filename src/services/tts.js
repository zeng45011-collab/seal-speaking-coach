// 浏览器 Web Speech API (TTS) 英语朗读服务（支持语速调节、自然发音人优选、长句防截断与朗读状态广播）

let cachedVoices = [];
let activeUtteranceId = null;
const listeners = new Set();

function notifyListeners() {
  listeners.forEach((fn) => {
    try {
      fn(activeUtteranceId);
    } catch {
      // ignore listener errors
    }
  });
}

export function subscribeTtsState(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function getActiveSpeakingId() {
  return activeUtteranceId;
}

export function isTtsSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

function loadVoices() {
  if (!isTtsSupported()) return [];
  const list = window.speechSynthesis.getVoices() || [];
  if (list.length > 0) {
    cachedVoices = list;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  if ('onvoiceschanged' in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
      loadVoices();
    };
  }
}

function pickBestEnglishVoice() {
  const voices = loadVoices();
  if (!voices.length) return null;

  const englishVoices = voices.filter((v) => /^en(-|_|$)/i.test(v.lang));
  if (!englishVoices.length) return null;

  // 优先选择自然度高的英语发音人
  const preferredKeywords = [
    'Natural',
    'Aria',
    'Jenny',
    'Guy',
    'Google US English',
    'Google UK English Female',
    'Samantha',
    'Karen',
    'Daniel',
    'Alex'
  ];

  for (const kw of preferredKeywords) {
    const hit = englishVoices.find((v) => v.name.includes(kw));
    if (hit) return hit;
  }

  return englishVoices.find((v) => /en[-_]US/i.test(v.lang)) || englishVoices[0];
}

export function stopSpeaking() {
  if (!isTtsSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
  if (activeUtteranceId !== null) {
    activeUtteranceId = null;
    notifyListeners();
  }
}

/**
 * 朗读英文文本；若点击的是当前正在朗读的同一条 id，则直接停止（一键播放/停止切换）
 */
export function toggleSpeakText(text, { id = 'default', rate = 0.95 } = {}) {
  if (!isTtsSupported()) {
    return { supported: false, speaking: false };
  }

  if (activeUtteranceId === id && window.speechSynthesis.speaking) {
    stopSpeaking();
    return { supported: true, speaking: false };
  }

  stopSpeaking();

  const cleanText = String(text || '')
    .replace(/___+/g, 'blank')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleanText) return { supported: true, speaking: false };

  const utterance = new window.SpeechSynthesisUtterance(cleanText);
  const voice = pickBestEnglishVoice();
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = 'en-US';
  }
  utterance.rate = Math.max(0.6, Math.min(1.4, Number(rate) || 0.95));
  utterance.pitch = 1.0;

  activeUtteranceId = id;
  notifyListeners();

  utterance.onend = () => {
    if (activeUtteranceId === id) {
      activeUtteranceId = null;
      notifyListeners();
    }
  };

  utterance.onerror = () => {
    if (activeUtteranceId === id) {
      activeUtteranceId = null;
      notifyListeners();
    }
  };

  try {
    window.speechSynthesis.speak(utterance);
    return { supported: true, speaking: true };
  } catch {
    activeUtteranceId = null;
    notifyListeners();
    return { supported: false, speaking: false };
  }
}
