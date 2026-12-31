// 小海豹吉祥物「波波 (Bobo)」矢量插画组件 & SVG 分数环/趋势折线图可视化组件

/**
 * 渲染不同神态的小海豹波波 SVG（清爽点缀，不喧宾夺主）
 * mood: 'happy' | 'cheer' | 'hint' | 'empty'
 */
export function renderSealMascot(mood = 'happy', size = 56) {
  const isCheer = mood === 'cheer';
  const isHint = mood === 'hint';
  const isEmpty = mood === 'empty';

  const eyeLeft = isCheer
    ? `<path d="M23 31 Q26 27 29 31" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round" fill="none"/>`
    : `<circle cx="26" cy="30" r="2.7" fill="#1e293b"/><circle cx="25.1" cy="29" r="0.9" fill="#fff"/>`;

  const eyeRight = isCheer
    ? `<path d="M39 31 Q42 27 45 31" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round" fill="none"/>`
    : `<circle cx="42" cy="30" r="2.7" fill="#1e293b"/><circle cx="41.1" cy="29" r="0.9" fill="#fff"/>`;

  const badgeAccessory = isHint
    ? `<g transform="translate(46, 6)">
        <circle cx="8" cy="8" r="7.5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
        <path d="M8 3.8 C5.8 3.8 4.5 5.3 4.5 7.1 C4.5 8.4 5.3 9.3 6.1 10 L6.1 11.2 L9.9 11.2 L9.9 10 C10.7 9.3 11.5 8.4 11.5 7.1 C11.5 5.3 10.2 3.8 8 3.8 Z" fill="#f59e0b"/>
        <line x1="6.5" y1="12.6" x2="9.5" y2="12.6" stroke="#b45309" stroke-width="1.3" stroke-linecap="round"/>
      </g>`
    : isCheer
    ? `<g transform="translate(46, 5)">
        <path d="M8 1 L9.8 5.2 L14.4 5.6 L10.9 8.6 L12 13.1 L8 10.7 L4 13.1 L5.1 8.6 L1.6 5.6 L6.2 5.2 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1"/>
      </g>`
    : '';

  const flipperPose = isCheer
    ? `<path d="M12 43 Q6 35 12 31 Q16 34 16 42 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.4"/>
       <path d="M56 43 Q62 35 56 31 Q52 34 52 42 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.4"/>`
    : `<path d="M13 45 Q8 49 12 53 Q17 53 19 47 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.4"/>
       <path d="M55 45 Q60 49 56 53 Q51 53 49 47 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.4"/>`;

  return `
  <svg class="seal-mascot seal-${mood}" width="${size}" height="${size}" viewBox="0 0 68 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 柔和底影 -->
    <ellipse cx="34" cy="58" rx="22" ry="4" fill="#cbd5e1" opacity="0.45"/>
    <!-- 薄荷绿陪练耳机头梁 -->
    <path d="M15 29 C15 15, 53 15, 53 29" stroke="#0ca678" stroke-width="3.4" stroke-linecap="round" fill="none"/>
    <!-- 小海豹圆润身体与脑袋 -->
    <path d="M16 34 C16 20, 23 14, 34 14 C45 14, 52 20, 52 34 C54 45, 50 55, 34 55 C18 55, 14 45, 16 34 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
    <!-- 肚皮暖白高光 -->
    <ellipse cx="34" cy="46" rx="12" ry="7.5" fill="#ffffff"/>
    <!-- 耳机耳罩 -->
    <rect x="11.5" y="25" width="5.5" height="11" rx="2.7" fill="#12b886" stroke="#099268" stroke-width="1.2"/>
    <rect x="51" y="25" width="5.5" height="11" rx="2.7" fill="#12b886" stroke="#099268" stroke-width="1.2"/>
    <!-- 腮红 -->
    <ellipse cx="21.5" cy="34.5" rx="3.2" ry="1.9" fill="#fda4af" opacity="0.65"/>
    <ellipse cx="46.5" cy="34.5" rx="3.2" ry="1.9" fill="#fda4af" opacity="0.65"/>
    <!-- 眼睛 -->
    ${eyeLeft}
    ${eyeRight}
    <!-- 鼻子与微笑嘴型 -->
    <ellipse cx="34" cy="34.5" rx="6.5" ry="4.5" fill="#e2e8f0"/>
    <path d="M31.8 33.2 Q34 31.8 36.2 33.2 Q34 36 31.8 33.2 Z" fill="#334155"/>
    <path d="M34 35.2 L34 37.2 M30.5 37.2 Q32.3 39.2 34 37.2 Q35.7 39.2 37.5 37.2" stroke="#334155" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    <!-- 胡须点缀 -->
    <line x1="25" y1="35" x2="21" y2="34.3" stroke="#94a3b8" stroke-width="1.1" stroke-linecap="round"/>
    <line x1="25" y1="37" x2="21" y2="37.5" stroke="#94a3b8" stroke-width="1.1" stroke-linecap="round"/>
    <line x1="43" y1="35" x2="47" y2="34.3" stroke="#94a3b8" stroke-width="1.1" stroke-linecap="round"/>
    <line x1="43" y1="37" x2="47" y2="37.5" stroke="#94a3b8" stroke-width="1.1" stroke-linecap="round"/>
    <!-- 小鳍肢 -->
    ${flipperPose}
    <!-- 脖间小领巾/书本点缀 -->
    ${
      isEmpty
        ? `<rect x="25" y="44" width="18" height="10" rx="2" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.3"/>
           <line x1="34" y1="44" x2="34" y2="54" stroke="#3b82f6" stroke-width="1.2"/>`
        : `<path d="M22 42 Q34 46 46 42" stroke="#12b886" stroke-width="2.6" stroke-linecap="round"/>`
    }
    ${badgeAccessory}
  </svg>`;
}

/**
 * 复盘页综合评分圆环 SVG
 */
export function renderScoreRingSvg(score = 85, size = 112) {
  const safeScore = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeScore / 100) * circumference;

  const color =
    safeScore >= 88 ? '#10b981' : safeScore >= 78 ? '#3b82f6' : safeScore >= 68 ? '#f59e0b' : '#ef4444';
  const tier =
    safeScore >= 88 ? '地道流利' : safeScore >= 78 ? '稳健进阶' : safeScore >= 68 ? '达意清晰' : '破冰起步';

  return `
  <div class="score-ring-wrap" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" stroke="#e2e8f0" stroke-width="${stroke}" fill="none"/>
      <circle
        cx="${size / 2}"
        cy="${size / 2}"
        r="${radius}"
        stroke="${color}"
        stroke-width="${stroke}"
        stroke-linecap="round"
        fill="none"
        stroke-dasharray="${circumference.toFixed(1)}"
        stroke-dashoffset="${offset.toFixed(1)}"
        transform="rotate(-90 ${size / 2} ${size / 2})"
      />
    </svg>
    <div class="score-ring-center">
      <span class="score-ring-num" style="color:${color}">${safeScore}</span>
      <span class="score-ring-tier">${tier}</span>
    </div>
  </div>`;
}

/**
 * 学习记录页：响应式 SVG 历次分数趋势折线图
 * metric: 'overall' | 'fluency' | 'accuracy' | 'vocabulary' | 'interaction'
 */
export function renderTrendChartSvg(trendPoints = [], metric = 'overall') {
  if (!Array.isArray(trendPoints) || trendPoints.length === 0) {
    return `
    <div class="trend-empty">
      ${renderSealMascot('empty', 58)}
      <p>完成第 1 次练习并生成复盘后，这里将自动绘制你的口语进步曲线！</p>
    </div>`;
  }

  const width = 560;
  const height = 210;
  const padL = 38;
  const padR = 22;
  const padT = 22;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const colorMap = {
    overall: { line: '#12b886', fill: 'rgba(18, 184, 134, 0.16)', name: '综合得分' },
    accuracy: { line: '#3b82f6', fill: 'rgba(59, 130, 246, 0.15)', name: '准确度' },
    fluency: { line: '#8b5cf6', fill: 'rgba(139, 92, 246, 0.15)', name: '流利度' },
    vocabulary: { line: '#f59e0b', fill: 'rgba(245, 158, 11, 0.15)', name: '词汇地道度' },
    interaction: { line: '#ec4899', fill: 'rgba(236, 72, 153, 0.15)', name: '互动能力' }
  };
  const theme = colorMap[metric] || colorMap.overall;

  const minScore = 40;
  const maxScore = 100;
  const yFor = (val) => {
    const clamped = Math.max(minScore, Math.min(maxScore, Number(val) || 75));
    return padT + plotH - ((clamped - minScore) / (maxScore - minScore)) * plotH;
  };

  const count = trendPoints.length;
  const xFor = (idx) => {
    if (count === 1) return padL + plotW / 2;
    return padL + (idx / (count - 1)) * plotW;
  };

  const coords = trendPoints.map((pt, idx) => ({
    x: xFor(idx),
    y: yFor(pt[metric] ?? pt.overall),
    val: pt[metric] ?? pt.overall,
    label: pt.label || `#${idx + 1}`,
    fullTitle: pt.fullTitle || ''
  }));

  const gridTicks = [100, 85, 70, 55, 40];
  const gridLines = gridTicks
    .map((tick) => {
      const y = yFor(tick);
      return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="4 4" stroke-width="1"/>
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${tick}</text>`;
    })
    .join('');

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPath =
    count > 1
      ? `M ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ` +
        coords.map((c) => `${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' L ') +
        ` L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
      : '';

  const dotsAndLabels = coords
    .map(
      (c, i) => `
      <g class="trend-point">
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="5" fill="#ffffff" stroke="${theme.line}" stroke-width="3"/>
        <text x="${c.x.toFixed(1)}" y="${(c.y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${c.val}</text>
        <text x="${c.x.toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="10.5" fill="#64748b">${
        count > 8 && i % 2 === 1 ? `#${i + 1}` : escapeSvgText(c.label)
      }</text>
      </g>`
    )
    .join('');

  return `
  <div class="trend-svg-container">
    <svg viewBox="0 0 ${width} ${height}" width="100%" height="100%" role="img" aria-label="${theme.name}趋势折线图">
      ${gridLines}
      ${areaPath ? `<path d="${areaPath}" fill="${theme.fill}"/>` : ''}
      ${
        count > 1
          ? `<polyline points="${polylinePoints}" fill="none" stroke="${theme.line}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<line x1="${padL}" y1="${coords[0].y.toFixed(1)}" x2="${width - padR}" y2="${coords[0].y.toFixed(1)}" stroke="${theme.line}" stroke-width="2" stroke-dasharray="6 4" opacity="0.5"/>`
      }
      ${dotsAndLabels}
    </svg>
    ${count === 1 ? `<div class="trend-single-hint">已完成首次基准测评，再练 1 场即可连成进步趋势曲线！</div>` : ''}
  </div>`;
}

function escapeSvgText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * v2.0 四维能力雷达图 SVG（流利连贯 / 语法准确 / 词汇地道 / 跨文化互动）
 */
export function renderAbilityRadarSvg(averages, latest = null) {
  const hasData =
    averages &&
    (averages.fluency > 0 || averages.accuracy > 0 || averages.vocabulary > 0 || averages.interaction > 0);

  if (!hasData) {
    return `
    <div class="trend-empty">
      ${renderSealMascot('empty', 56)}
      <p>完成第 1 场对话复盘后，这里将点亮你的四维能力雷达图！</p>
    </div>`;
  }

  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 82;

  const axes = [
    { key: 'fluency', label: '流利连贯', angle: -Math.PI / 2, color: '#7c3aed' },
    { key: 'accuracy', label: '语法准确', angle: 0, color: '#2563eb' },
    { key: 'interaction', label: '跨文化互动', angle: Math.PI / 2, color: '#059669' },
    { key: 'vocabulary', label: '词汇地道', angle: Math.PI, color: '#d97706' }
  ];

  const ptAt = (angle, val) => {
    const ratio = Math.max(0.2, Math.min(1, (Number(val) || 0) / 100));
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio
    };
  };

  const rings = [40, 60, 80, 100].map((level) => {
    const pts = axes
      .map((ax) => {
        const p = ptAt(ax.angle, level);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');
    return `<polygon points="${pts}" fill="${level === 100 ? '#f8fafc' : 'none'}" stroke="#cbd5e1" stroke-width="${
      level === 100 ? 1.4 : 1
    }" stroke-dasharray="${level === 100 ? '' : '3 3'}"/>`;
  });

  const spokes = axes.map((ax) => {
    const end = ptAt(ax.angle, 100);
    return `<line x1="${cx}" y1="${cy}" x2="${end.x.toFixed(1)}" y2="${end.y.toFixed(1)}" stroke="#cbd5e1" stroke-width="1"/>`;
  });

  const avgPts = axes.map((ax) => ptAt(ax.angle, averages[ax.key]));
  const avgPoly = avgPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  const latestPoly = latest
    ? axes
        .map((ax) => {
          const p = ptAt(ax.angle, latest[ax.key]);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        })
        .join(' ')
    : '';

  const labels = axes.map((ax) => {
    const offset = maxR + 28;
    const lx = cx + Math.cos(ax.angle) * offset;
    const ly = cy + Math.sin(ax.angle) * (ax.key === 'fluency' ? offset - 6 : ax.key === 'interaction' ? offset - 4 : offset);
    const val = Math.round(averages[ax.key] || 0);
    const anchor = ax.key === 'accuracy' ? 'start' : ax.key === 'vocabulary' ? 'end' : 'middle';
    const xAdj = ax.key === 'accuracy' ? lx - 10 : ax.key === 'vocabulary' ? lx + 10 : lx;
    return `
      <text x="${xAdj.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="${anchor}" font-size="11.5" font-weight="800" fill="#334155">${ax.label}</text>
      <text x="${xAdj.toFixed(1)}" y="${(ly + 13).toFixed(1)}" text-anchor="${anchor}" font-size="12.5" font-weight="900" fill="${ax.color}">${val}</text>`;
  });

  const dots = avgPts
    .map(
      (p, idx) =>
        `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#fff" stroke="${axes[idx].color}" stroke-width="2.5"/>`
    )
    .join('');

  return `
  <div class="radar-wrap">
    <svg viewBox="-18 -6 ${size + 36} ${size + 12}" width="100%" height="100%" role="img" aria-label="四维能力雷达图">
      <defs>
        <linearGradient id="radarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#12b886" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#2563eb" stop-opacity="0.22"/>
        </linearGradient>
      </defs>
      ${rings.join('')}
      ${spokes.join('')}
      <polygon points="${avgPoly}" fill="url(#radarGrad)" stroke="#0ca678" stroke-width="2.4" stroke-linejoin="round"/>
      ${
        latestPoly
          ? `<polygon points="${latestPoly}" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 4" stroke-linejoin="round"/>`
          : ''
      }
      ${dots}
      ${labels.join('')}
    </svg>
    <div class="radar-legend">
      <span><i style="background:#0ca678"></i>历史均值</span>
      ${latest ? `<span><i style="border:2px dashed #2563eb;background:transparent"></i>最近一场</span>` : ''}
    </div>
  </div>`;
}

/**
 * v2.0 错误类型趋势堆叠柱状图 SVG
 */
export function renderErrorTrendSvg(errorTrend = []) {
  if (!Array.isArray(errorTrend) || errorTrend.length === 0) {
    return `
    <div class="trend-empty" style="padding:18px 10px">
      <p style="margin:0">完成对话复盘后，这里会按场次追踪你各类错误的变化趋势。</p>
    </div>`;
  }

  const TYPE_COLORS = {
    '中式英语': '#f43f5e',
    '介词': '#f59e0b',
    '时态': '#8b5cf6',
    '语法': '#3b82f6',
    '单复数': '#10b981',
    '冠词': '#06b6d4',
    '表达优化': '#64748b'
  };

  const width = 540;
  const height = 185;
  const padL = 32;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxTotal = Math.max(3, ...errorTrend.map((e) => e.total || 0));
  const usedTypes = new Set();
  errorTrend.forEach((e) => Object.keys(e.counts || {}).forEach((t) => usedTypes.add(t)));
  const activeTypes = Array.from(usedTypes);

  const slotW = plotW / errorTrend.length;
  const barW = Math.min(34, Math.max(16, slotW * 0.52));

  const gridLines = [0, Math.ceil(maxTotal / 2), maxTotal]
    .filter((v, idx, arr) => arr.indexOf(v) === idx)
    .map((tick) => {
      const y = padT + plotH - (tick / maxTotal) * plotH;
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" stroke-width="1"/>
        <text x="${padL - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#64748b">${tick}</text>`;
    })
    .join('');

  const bars = errorTrend
    .map((entry, idx) => {
      const cx = padL + slotW * idx + slotW / 2;
      const x = cx - barW / 2;
      let yCursor = padT + plotH;
      const segments = [];

      Object.entries(entry.counts || {}).forEach(([t, cnt]) => {
        if (!cnt) return;
        const h = Math.max(4, (cnt / maxTotal) * plotH);
        yCursor -= h;
        const fill = TYPE_COLORS[t] || '#64748b';
        segments.push(
          `<rect x="${x.toFixed(1)}" y="${yCursor.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(
            1
          )}" rx="3" fill="${fill}" opacity="0.92"/>`
        );
      });

      const totalY = Math.max(padT - 2, yCursor - 5);
      return `
        <g>
          ${segments.join('')}
          ${
            entry.total === 0
              ? `<circle cx="${cx.toFixed(1)}" cy="${(padT + plotH - 4).toFixed(1)}" r="4" fill="#10b981"/>
                 <text x="${cx.toFixed(1)}" y="${(padT + plotH - 12).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">0</text>`
              : `<text x="${cx.toFixed(1)}" y="${totalY.toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">${entry.total}</text>`
          }
          <text x="${cx.toFixed(1)}" y="${height - 11}" text-anchor="middle" font-size="10.5" fill="#64748b">${escapeSvgText(entry.label)}</text>
        </g>`;
    })
    .join('');

  const legend = activeTypes.length
    ? `<div class="err-trend-legend">${activeTypes
        .map(
          (t) =>
            `<span><i style="background:${TYPE_COLORS[t] || '#64748b'}"></i>${escapeSvgText(t)}</span>`
        )
        .join('')}</div>`
    : `<div class="err-trend-legend"><span style="color:#059669;font-weight:800">✨ 近期所有场次均保持零错误！</span></div>`;

  return `
  <div class="trend-svg-container" style="height:auto">
    <svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="错误类型变化趋势图">
      ${gridLines}
      ${bars}
    </svg>
    ${legend}
  </div>`;
}
