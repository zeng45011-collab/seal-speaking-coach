// UI 通用辅助工具：安全 HTML 转义、英文句子点词查义分词器、时间格式化、轻提示 Toast

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * 将英文句子中的每个单词包裹为可点击查义的 <span class="tap-word">，保留全部空格与标点
 */
export function renderTappableEnglish(sentence) {
  const raw = String(sentence || '');
  if (!raw) return '';
  const safeContext = escapeHtml(raw.slice(0, 220));
  // 按英文单词切分（包含内部撇号如 don't / I'm / let's 与连字符如 hands-on）
  return raw
    .split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g)
    .map((token, idx) => {
      if (idx % 2 === 1 && token.length >= 2) {
        const safeToken = escapeHtml(token);
        return `<span class="tap-word" data-action="lookup-word" data-word="${safeToken}" data-context="${safeContext}">${safeToken}</span>`;
      }
      return escapeHtml(token);
    })
    .join('');
}

export function formatFriendlyDate(isoString) {
  if (!isoString) return '';
  try {
    const d = new Date(isoString);
    const now = new Date();
    const sameDay =
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    if (sameDay) return `今天 ${hh}:${mm}`;
    const month = d.getMonth() + 1;
    const day = d.getDate();
    return `${month}月${day}日 ${hh}:${mm}`;
  } catch {
    return '';
  }
}

export function showToast(message, durationMs = 2000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  // 始终只保留最新 1 条轻提示，避免连续操作时堆叠遮挡内容
  container.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'toast-msg';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, durationMs);
}
