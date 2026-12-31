// 零外部依赖高清小海豹 PWA 图标生成器（使用 Node 内置 zlib 编码标准 RGBA PNG）
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const iconsDir = path.resolve(__dirname, '../icons');
fs.mkdirSync(iconsDir, { recursive: true });

// CRC32 表用于 PNG chunk 校验
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter type None
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });

  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

// 抗锯齿几何采样工具
function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function blend(dst, idx, r, g, b, alpha) {
  const a = clamp01(alpha);
  if (a <= 0) return;
  const inv = 1 - a;
  dst[idx] = Math.round(r * a + dst[idx] * inv);
  dst[idx + 1] = Math.round(g * a + dst[idx + 1] * inv);
  dst[idx + 2] = Math.round(b * a + dst[idx + 2] * inv);
  dst[idx + 3] = Math.round(255 * (a + (dst[idx + 3] / 255) * inv));
}

function sdRoundedRect(px, py, cx, cy, hw, hh, r) {
  const qx = Math.abs(px - cx) - hw + r;
  const qy = Math.abs(py - cy) - hh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdEllipse(px, py, cx, cy, rx, ry) {
  const nx = (px - cx) / rx;
  const ny = (py - cy) / ry;
  const d = Math.hypot(nx, ny);
  return (d - 1) * Math.min(rx, ry);
}

function renderSealIcon(size, maskable = false) {
  const buf = Buffer.alloc(size * size * 4, 0);
  const aa = 1.25;
  const scale = maskable ? 0.84 : 1.0;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      // 归一化坐标 [-1, 1]
      const ux = (x + 0.5) / size;
      const uy = (y + 0.5) / size;

      // 1. 背景渐变（薄荷绿 -> 深海青）
      const bgDist = maskable
        ? -10
        : sdRoundedRect(x + 0.5, y + 0.5, size / 2, size / 2, size / 2 - 2, size / 2 - 2, size * 0.22);
      const bgAlpha = clamp01(0.5 - bgDist / aa);
      if (bgAlpha <= 0) continue;

      const t = clamp01((ux * 0.45 + uy * 0.85));
      const bgR = Math.round(20 * (1 - t) + 9 * t);
      const bgG = Math.round(200 * (1 - t) + 146 * t);
      const bgB = Math.round(148 * (1 - t) + 108 * t);
      blend(buf, idx, bgR, bgG, bgB, bgAlpha);

      // 转换到中心缩放坐标系（以 100x100 为设计画布）
      const sx = ((ux - 0.5) / scale + 0.5) * 100;
      const sy = ((uy - 0.5) / scale + 0.5) * 100;
      const pxPerUnit = (size * scale) / 100;
      const smooth = (sd) => clamp01(0.5 - (sd * pxPerUnit) / aa);

      // 柔和顶光圈
      const glowD = sdEllipse(sx, sy, 50, 26, 36, 18);
      if (glowD < 0) {
        blend(buf, idx, 255, 255, 255, 0.12 * clamp01(-glowD / 18));
      }

      // 耳机深青头梁圆环 (上半圆)
      const bandOuter = Math.hypot(sx - 50, sy - 48) - 31.5;
      const bandInner = 27.0 - Math.hypot(sx - 50, sy - 48);
      if (sy < 50) {
        const bandSd = Math.max(bandOuter, bandInner);
        blend(buf, idx, 6, 95, 70, smooth(bandSd));
      }

      // 小海豹雪白圆脑袋 + 上半身
      const headD = sdEllipse(sx, sy, 50, 52, 26.5, 25);
      const bodyD = sdEllipse(sx, sy, 50, 73, 29, 20);
      const sealSd = Math.min(headD, bodyD);
      blend(buf, idx, 248, 250, 252, smooth(sealSd));

      // 温暖纯白高光额头与肚皮
      blend(buf, idx, 255, 255, 255, smooth(sdEllipse(sx, sy, 50, 48, 22, 18)) * 0.7);

      // 左右耳机耳罩（活力暖橙点缀对比）
      const leftCup = sdRoundedRect(sx, sy, 21.5, 50, 4.2, 8.5, 3.2);
      const rightCup = sdRoundedRect(sx, sy, 78.5, 50, 4.2, 8.5, 3.2);
      blend(buf, idx, 245, 158, 11, smooth(Math.min(leftCup, rightCup)));

      // 粉嫩腮红
      const blushL = sdEllipse(sx, sy, 33, 55.5, 4.6, 2.7);
      const blushR = sdEllipse(sx, sy, 67, 55.5, 4.6, 2.7);
      blend(buf, idx, 251, 113, 133, smooth(Math.min(blushL, blushR)) * 0.65);

      // 乌黑发亮的大眼睛 + 白色眼神高光
      const eyeL = Math.hypot(sx - 38.5, sy - 47.5) - 3.9;
      const eyeR = Math.hypot(sx - 61.5, sy - 47.5) - 3.9;
      blend(buf, idx, 15, 23, 42, smooth(Math.min(eyeL, eyeR)));

      const sparkL = Math.hypot(sx - 37.2, sy - 46.2) - 1.35;
      const sparkR = Math.hypot(sx - 60.2, sy - 46.2) - 1.35;
      blend(buf, idx, 255, 255, 255, smooth(Math.min(sparkL, sparkR)));

      // 灰蓝小嘴吻垫
      blend(buf, idx, 226, 232, 240, smooth(sdEllipse(sx, sy, 50, 56, 9.5, 6.4)));

      // 小倒三角黑鼻头
      const noseD = sdEllipse(sx, sy, 50, 53.5, 3.4, 2.3);
      blend(buf, idx, 30, 41, 59, smooth(noseD));

      // W 形微笑嘴角（两个相切小半圆弧）
      if (sy >= 55.5 && sy <= 61) {
        const arcL = Math.abs(Math.hypot(sx - 46.7, sy - 56.2) - 3.3) - 0.95;
        const arcR = Math.abs(Math.hypot(sx - 53.3, sy - 56.2) - 3.3) - 0.95;
        blend(buf, idx, 30, 41, 59, smooth(Math.min(arcL, arcR)));
      }

      // 右上角对话小气泡角标
      const bubbleD = sdRoundedRect(sx, sy, 77, 23, 10, 7.2, 4.5);
      blend(buf, idx, 255, 255, 255, smooth(bubbleD) * 0.95);
      const dot1 = Math.hypot(sx - 73, sy - 23) - 1.3;
      const dot2 = Math.hypot(sx - 77, sy - 23) - 1.3;
      const dot3 = Math.hypot(sx - 81, sy - 23) - 1.3;
      blend(buf, idx, 18, 184, 134, smooth(Math.min(dot1, dot2, dot3)));
    }
  }

  return encodePng(size, size, buf);
}

const targets = [
  { file: 'apple-touch-icon.png', size: 180, maskable: false },
  { file: 'icon-192.png', size: 192, maskable: false },
  { file: 'icon-512.png', size: 512, maskable: false },
  { file: 'icon-maskable-512.png', size: 512, maskable: true }
];

for (const t of targets) {
  const outPath = path.join(iconsDir, t.file);
  const pngBuf = renderSealIcon(t.size, t.maskable);
  fs.writeFileSync(outPath, pngBuf);
  console.log(`Generated ${t.file} (${t.size}x${t.size}, ${pngBuf.length} bytes)`);
}
