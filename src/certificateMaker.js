/**
 * Grad Guide — Swiss-Minimalist Engineering Certificate Maker (src/certificateMaker.js)
 *
 * Exports 3 high-DPI raster credentials in 2 switchable luxury themes:
 *   - Alabaster Frost (default light luxury: #FAFAFC → #F1F5F9, architectural micro-grid)
 *   - Obsidian Titanium (executive monochrome dark: #09090B → #111827, offscreen white logo)
 *
 * Formats:
 *   1. Landscape Certificate (2400×1600 PNG)
 *   2. LinkedIn Square Card (1600×1600 PNG)
 *   3. Master Engineering Skill License (2400×1600 PNG)
 *   4. Instant Print / Save Landscape PDF (@page { size: landscape; margin: 0; })
 */

export const LINKEDIN_ORG_ID = ''; // Set your LinkedIn Company Page numeric ID when ready; falls back to organizationName
export const FRONTEND_ORIGIN = 'https://grad-guide-org.web.app';
export const VERCEL_API_ORIGIN = 'https://miniproject-chi-eight.vercel.app';

const LOGO_DARK_PATH = '/assets/grad-guide-logo.png?v=20261224-1';
const LOGO_GRAD_PATH = '/assets/grad-guide-logo-gradient.png?v=20261224-1';

const THEMES = {
  alabaster: {
    id: 'alabaster',
    label: 'Alabaster Frost',
    bgStart: '#FAFAFC',
    bgMid: '#F6F8FB',
    bgEnd: '#F1F5F9',
    glowA: 'rgba(199, 210, 254, 0.34)',
    glowB: 'rgba(186, 230, 253, 0.42)',
    grid: 'rgba(15, 23, 42, 0.045)',
    border: 'rgba(15, 23, 42, 0.14)',
    crosshair: 'rgba(15, 23, 42, 0.42)',
    ink: '#0B0F19',
    inkSub: '#334155',
    inkMuted: '#64748B',
    surface: 'rgba(255, 255, 255, 0.78)',
    surfaceBorder: 'rgba(15, 23, 42, 0.11)',
    divider: 'rgba(15, 23, 42, 0.1)',
    pillBg: 'rgba(255, 255, 255, 0.88)',
    pillBorder: 'rgba(15, 23, 42, 0.16)',
    pillText: '#0B0F19',
    sourceBg: 'rgba(15, 23, 42, 0.045)',
    sourceBorder: 'rgba(15, 23, 42, 0.12)',
    statusDot: '#10B981',
    watermarkOpacity: 0.035,
    qrBg: '#FFFFFF',
    qrDark: '#0B0F19',
    qrQuietBorder: 'rgba(15, 23, 42, 0.12)',
    isDark: false,
  },
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian Titanium',
    bgStart: '#09090B',
    bgMid: '#0D1017',
    bgEnd: '#111827',
    glowA: 'rgba(148, 163, 184, 0.11)',
    glowB: 'rgba(56, 189, 248, 0.09)',
    grid: 'rgba(255, 255, 255, 0.035)',
    border: 'rgba(255, 255, 255, 0.12)',
    crosshair: 'rgba(255, 255, 255, 0.42)',
    ink: '#FFFFFF',
    inkSub: '#CBD5E1',
    inkMuted: '#94A3B8',
    surface: 'rgba(255, 255, 255, 0.04)',
    surfaceBorder: 'rgba(255, 255, 255, 0.12)',
    divider: 'rgba(255, 255, 255, 0.12)',
    pillBg: 'rgba(255, 255, 255, 0.06)',
    pillBorder: 'rgba(255, 255, 255, 0.18)',
    pillText: '#FFFFFF',
    sourceBg: 'rgba(255, 255, 255, 0.055)',
    sourceBorder: 'rgba(255, 255, 255, 0.14)',
    statusDot: '#34D399',
    watermarkOpacity: 0.04,
    qrBg: '#FFFFFF',
    qrDark: '#09090B',
    qrQuietBorder: 'rgba(255, 255, 255, 0.18)',
    isDark: true,
  },
};

const imageCache = new Map();

async function loadImageDecoded(src) {
  if (imageCache.has(src)) return imageCache.get(src);
  const promise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      try {
        if (typeof img.decode === 'function') await img.decode();
      } catch {}
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imageCache.set(src, promise);
  return promise;
}

const croppedLogoCache = new WeakMap();

/**
 * Scan loaded logo image on a small offscreen canvas to trim all transparent/white
 * outer margin, cache the tight-cropped offscreen canvas, and return it.
 */
export function getTightCroppedLogo(img) {
  if (!img) return null;
  if (croppedLogoCache.has(img)) return croppedLogoCache.get(img);

  const srcW = img.naturalWidth || img.width || 0;
  const srcH = img.naturalHeight || img.height || 0;
  if (!srcW || !srcH) return img;

  try {
    const scanMax = 256;
    const scanScale = Math.min(1, scanMax / Math.max(srcW, srcH));
    const sw = Math.max(1, Math.round(srcW * scanScale));
    const sh = Math.max(1, Math.round(srcH * scanScale));

    const scan = document.createElement('canvas');
    scan.width = sw;
    scan.height = sh;
    const sctx = scan.getContext('2d');
    sctx.drawImage(img, 0, 0, sw, sh);
    const { data } = sctx.getImageData(0, 0, sw, sh);

    let minX = sw;
    let minY = sh;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < sh; y += 1) {
      for (let x = 0; x < sw; x += 1) {
        const idx = (y * sw + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];
        const isVisible = a > 12 && !(r > 246 && g > 246 && b > 246);
        if (isVisible) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX < minX || maxY < minY) {
      croppedLogoCache.set(img, img);
      return img;
    }

    const inv = 1 / scanScale;
    const rx = Math.max(0, Math.floor(minX * inv));
    const ry = Math.max(0, Math.floor(minY * inv));
    const rw = Math.min(srcW - rx, Math.ceil((maxX - minX + 1) * inv));
    const rh = Math.min(srcH - ry, Math.ceil((maxY - minY + 1) * inv));

    const side = Math.max(rw, rh);
    const pad = Math.round(side * 0.02);
    const out = document.createElement('canvas');
    out.width = side + pad * 2;
    out.height = side + pad * 2;
    const octx = out.getContext('2d');
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    const ox = pad + Math.round((side - rw) / 2);
    const oy = pad + Math.round((side - rh) / 2);
    octx.drawImage(img, rx, ry, rw, rh, ox, oy, rw, rh);

    croppedLogoCache.set(img, out);
    return out;
  } catch {
    return img;
  }
}

/** Offscreen canvas compositing: convert tight-cropped logo image into crisp solid white or monochrome silhouette */
function tintLogoOffscreen(img, fillColor, size = 256) {
  const src = getTightCroppedLogo(img);
  if (!src) return null;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'high';
  octx.drawImage(src, 0, 0, size, size);
  octx.globalCompositeOperation = 'source-in';
  octx.fillStyle = fillColor;
  octx.fillRect(0, 0, size, size);
  octx.globalCompositeOperation = 'source-over';
  return off;
}

function drawLogoCrisp(ctx, source, x, y, w, h) {
  if (!source) return;
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, x, y, w, h);
  ctx.restore();
}

async function preloadFontsAndLogos() {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await Promise.all([
        document.fonts.ready,
        document.fonts.load('700 48px "Outfit"').catch(() => {}),
        document.fonts.load('600 24px "JetBrains Mono"').catch(() => {}),
      ]);
    } catch {}
  }
  const [darkLogo, gradLogo] = await Promise.all([
    loadImageDecoded(LOGO_DARK_PATH),
    loadImageDecoded(LOGO_GRAD_PATH),
  ]);
  return { darkLogo, gradLogo };
}

function generateQrSource(text, size, colorDark = '#0B0F19') {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof window.QRCode !== 'function') {
      resolve(null);
      return;
    }
    const holder = document.createElement('div');
    holder.style.position = 'fixed';
    holder.style.left = '-9999px';
    holder.style.top = '-9999px';
    document.body.appendChild(holder);
    try {
      new window.QRCode(holder, {
        text,
        width: size,
        height: size,
        colorDark,
        colorLight: '#ffffff',
        correctLevel: window.QRCode.CorrectLevel ? window.QRCode.CorrectLevel.M : 0,
      });
      setTimeout(() => {
        const qrCanvas = holder.querySelector('canvas');
        const qrImg = holder.querySelector('img');
        if (qrCanvas) {
          document.body.removeChild(holder);
          resolve(qrCanvas);
        } else if (qrImg && qrImg.complete && qrImg.naturalWidth > 0) {
          document.body.removeChild(holder);
          resolve(qrImg);
        } else if (qrImg) {
          qrImg.onload = () => {
            if (holder.parentNode) document.body.removeChild(holder);
            resolve(qrImg);
          };
          qrImg.onerror = () => {
            if (holder.parentNode) document.body.removeChild(holder);
            resolve(null);
          };
        } else {
          document.body.removeChild(holder);
          resolve(null);
        }
      }, 65);
    } catch {
      if (holder.parentNode) document.body.removeChild(holder);
      resolve(null);
    }
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCrosshair(ctx, x, y, len, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - len, y);
  ctx.lineTo(x + len, y);
  ctx.moveTo(x, y - len);
  ctx.lineTo(x, y + len);
  ctx.stroke();
  ctx.restore();
}

function drawArchitecturalFrame(ctx, W, H, t, inset = 36) {
  // Base gradient surface
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, t.bgStart);
  bg.addColorStop(0.55, t.bgMid);
  bg.addColorStop(1, t.bgEnd);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft radial glows
  const g1 = ctx.createRadialGradient(W * 0.14, H * 0.12, 20, W * 0.14, H * 0.12, W * 0.48);
  g1.addColorStop(0, t.glowA);
  g1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(W * 0.88, H * 0.86, 20, W * 0.88, H * 0.86, W * 0.48);
  g2.addColorStop(0, t.glowB);
  g2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  // Ultra-thin architectural micro-grid lines
  ctx.save();
  ctx.strokeStyle = t.grid;
  ctx.lineWidth = 1;
  const step = 48;
  ctx.beginPath();
  for (let x = 0; x <= W; x += step) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
  }
  for (let y = 0; y <= H; y += step) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
  }
  ctx.stroke();
  ctx.restore();

  // 36px inset hairline border + crisp corner crosshairs (+)
  ctx.save();
  ctx.strokeStyle = t.border;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(inset, inset, W - inset * 2, H - inset * 2);
  ctx.restore();

  drawCrosshair(ctx, inset, inset, 14, t.crosshair);
  drawCrosshair(ctx, W - inset, inset, 14, t.crosshair);
  drawCrosshair(ctx, inset, H - inset, 14, t.crosshair);
  drawCrosshair(ctx, W - inset, H - inset, 14, t.crosshair);
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function formatMonDayYear(isoOrDateStr) {
  const d = isoOrDateStr ? new Date(isoOrDateStr) : new Date();
  if (Number.isNaN(d.getTime())) return String(isoOrDateStr || '').toUpperCase();
  return d
    .toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    .toUpperCase();
}

function formatDurationXmYs(totalSec) {
  const s = Math.max(0, Math.round(Number(totalSec) || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}m ${String(rem).padStart(2, '0')}s`;
}

function formatShortHash(sig) {
  const s = String(sig || '').trim();
  if (!s) return 'VERIFIED-SERVER-SIG';
  if (s.length <= 22) return s;
  return `${s.slice(0, 14)}...${s.slice(-6)}`;
}

function formatSourcePillLabel(src) {
  const platform = String(src?.platform || '').trim();
  const provider = String(src?.provider || '').trim();
  if (platform && provider) {
    const shortProv = provider.split('/')[0].split('·')[0].trim().slice(0, 24);
    return `${platform} · ${shortProv}`;
  }
  return platform || String(src?.title || '').slice(0, 26);
}

function drawSpacedText(ctx, text, x, y, letterSpacing) {
  let cursor = x;
  for (const ch of String(text || '')) {
    ctx.fillText(ch, cursor, y);
    cursor += ctx.measureText(ch).width + letterSpacing;
  }
  return cursor;
}

function drawStatusPill(ctx, rightX, centerY, label, t) {
  ctx.save();
  ctx.font = '700 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  const textW = ctx.measureText(label).width;
  const pillW = textW + 70;
  const pillH = 50;
  const x = rightX - pillW;
  const y = centerY - pillH / 2;

  ctx.fillStyle = t.pillBg;
  ctx.strokeStyle = t.pillBorder;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, x, y, pillW, pillH, 25);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = t.statusDot;
  ctx.beginPath();
  ctx.arc(x + 26, centerY, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.fillStyle = t.pillText;
  ctx.fillText(label, x + 44, centerY + 6.5);
  ctx.restore();
}

function drawSourcePillsBand(ctx, x, y, width, sources, t) {
  const maxLines = 2;
  const labels = (Array.isArray(sources) ? sources : [])
    .map(formatSourcePillLabel)
    .filter(Boolean);

  ctx.save();
  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + width, y);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 16px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'VERIFIED LEARNING SOURCES', x, y + 32, 2.2);

  if (!labels.length) {
    ctx.fillStyle = t.inkSub;
    ctx.font = '500 20px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
    ctx.fillText('Grad Guide Curated Multi-Platform Curriculum', x, y + 72);
    ctx.restore();
    return y + 96;
  }

  ctx.font = '600 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  const pillH = 38;
  const gapX = 12;
  const gapY = 10;
  let cx = x;
  let cy = y + 48;
  let lineIdx = 0;
  let shownCount = 0;

  for (let i = 0; i < labels.length; i += 1) {
    const lbl = labels[i];
    const pw = Math.min(420, ctx.measureText(lbl).width + 32);
    if (cx + pw > x + width - 110 && cx > x) {
      lineIdx += 1;
      if (lineIdx >= maxLines) break;
      cx = x;
      cy += pillH + gapY;
    }
    ctx.fillStyle = t.sourceBg;
    ctx.strokeStyle = t.sourceBorder;
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, cx, cy, pw, pillH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = t.inkSub;
    ctx.fillText(lbl, cx + 16, cy + 25);
    cx += pw + gapX;
    shownCount += 1;
  }

  const remaining = labels.length - shownCount;
  if (remaining > 0) {
    const moreText = `+${remaining} more`;
    const mw = ctx.measureText(moreText).width + 26;
    ctx.fillStyle = t.sourceBg;
    ctx.strokeStyle = t.sourceBorder;
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, cx, cy, mw, pillH, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = t.ink;
    ctx.fillText(moreText, cx + 13, cy + 25);
  }

  ctx.restore();
  return cy + pillH + 18;
}

function drawCircularPortrait(ctx, img, x, y, size, t) {
  if (!img) return;
  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = size / 2;
  const ringColor = t.isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(15, 23, 42, 0.14)';
  const outerRing = t.isDark ? 'rgba(255, 255, 255, 0.10)' : 'rgba(15, 23, 42, 0.07)';

  ctx.save();
  // Subtle soft drop shadow behind outer plate
  ctx.shadowColor = t.isDark ? 'rgba(0, 0, 0, 0.45)' : 'rgba(15, 23, 42, 0.12)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = t.isDark ? '#111827' : '#FFFFFF';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Hairline double ring
  ctx.save();
  ctx.strokeStyle = outerRing;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = ringColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Circular clip & center-cover portrait draw
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  const sw = img.naturalWidth || img.width;
  const sh = img.naturalHeight || img.height;
  const side = Math.min(sw, sh);
  const sx = (sw - side) / 2;
  const sy = (sh - side) / 2;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, side, side, x, y, size, size);
  ctx.restore();
}

/**
 * 1. 3x Retina Landscape Certificate (2400 × 1600 PNG)
 */
export async function renderCertificateLandscape(
  canvas,
  payload,
  verificationUrl,
  themeId = 'alabaster',
  options = {}
) {
  const { showPhoto = true, fallbackPhotoUrl = '' } = options || {};
  const t = THEMES[themeId] || THEMES.alabaster;
  const W = 2400;
  const H = 1600;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const rawPhotoUrl = showPhoto ? (payload.studentPhotoDataUrl || fallbackPhotoUrl || '') : '';
  const [{ darkLogo, gradLogo }, portraitImg] = await Promise.all([
    preloadFontsAndLogos(),
    rawPhotoUrl ? loadImageDecoded(rawPhotoUrl) : Promise.resolve(null),
  ]);
  drawArchitecturalFrame(ctx, W, H, t, 36);

  // Security right-side monochrome logo watermark (3.5% opacity)
  if (darkLogo) {
    const wmSource = t.isDark ? tintLogoOffscreen(darkLogo, '#FFFFFF', 512) : getTightCroppedLogo(darkLogo);
    ctx.save();
    ctx.globalAlpha = t.watermarkOpacity;
    drawLogoCrisp(ctx, wmSource, W - 920, 260, 900, 900);
    ctx.restore();
  }

  const padX = 128;
  const contentW = W - padX * 2;

  // Top Brand Header (68×68 emblem + wordmark + subtitle + status pill)
  const headerLogo = t.isDark
    ? tintLogoOffscreen(darkLogo, '#FFFFFF', 256)
    : getTightCroppedLogo(gradLogo || darkLogo);
  if (headerLogo) {
    drawLogoCrisp(ctx, headerLogo, padX, 108, 68, 68);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = t.ink;
  ctx.font = '700 34px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'GRAD GUIDE', padX + 88, 140, 5.4);

  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 15px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'VERIFIED ENGINEERING CREDENTIAL', padX + 88, 168, 2.5);

  drawStatusPill(ctx, W - padX, 142, 'CRYPTOGRAPHICALLY SIGNED', t);

  // Subtle top divider rule
  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(padX, 224);
  ctx.lineTo(W - padX, 224);
  ctx.stroke();

  // Editorial Left-Aligned Centerpiece (shifts cleanly right when circular 168×168 portrait is shown)
  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 19px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'CERTIFICATE OF VERIFIED MASTERY  ·  PROCTORED ASSESSMENT', padX, 304, 2.8);

  const hasPortrait = Boolean(portraitImg);
  const portraitSize = 168;
  const textX = hasPortrait ? padX + portraitSize + 44 : padX;
  const textMaxW = hasPortrait ? contentW - portraitSize - 180 : contentW - 140;

  if (hasPortrait) {
    drawCircularPortrait(ctx, portraitImg, padX, 362, portraitSize, t);
  }

  // Student Full Name (96px bold Outfit, smoothly scaled down to 64px if long)
  const studentName = String(payload.studentName || payload.name || 'Grad Guide Learner').trim();
  let nameSize = 96;
  ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  while (ctx.measureText(studentName).width > textMaxW && nameSize > 64) {
    nameSize -= 4;
    ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  }
  ctx.fillStyle = t.ink;
  ctx.fillText(studentName, textX, 434);

  // Bridge line
  ctx.fillStyle = t.inkSub;
  ctx.font = '400 28px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(
    'has demonstrated verified proficiency and passed the 45-minute proctored examination in',
    textX,
    500
  );

  // Course Title (52px semibold Outfit)
  const courseTitle = String(payload.courseTitle || payload.title || 'Engineering Credential').trim();
  ctx.fillStyle = t.ink;
  ctx.font = '600 52px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  const titleLines = wrapText(ctx, courseTitle, textMaxW - 20).slice(0, 2);
  let y = 582;
  titleLines.forEach((line) => {
    ctx.fillText(line, textX, y);
    y += 62;
  });

  // Clean metadata line (<Branch> · <Year>)
  const metaLine = [payload.branch, payload.year].filter(Boolean).join('  ·  ');
  ctx.fillStyle = t.inkMuted;
  ctx.font = '500 24px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(metaLine || 'Grad Guide Verified Learner', textX, y + 6);
  y += 42;

  // Conditional Verified GitHub Project Pill
  if ((payload.projectVerified || Boolean(payload.projectUrl)) && payload.projectUrl) {
    const shortRepo = String(payload.projectUrl).replace(/^https?:\/\//i, '');
    const projLabel = `✓  VERIFIED PROJECT REPO  ·  ${shortRepo}`;
    ctx.font = '600 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
    const pw = Math.min(textMaxW, ctx.measureText(projLabel).width + 44);
    ctx.fillStyle = t.pillBg;
    ctx.strokeStyle = t.pillBorder;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, textX, y + 4, pw, 48, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = t.ink;
    ctx.fillText(projLabel, textX + 22, y + 35);
    y += 70;
  }

  // Verified Learning Sources band
  const sourcesY = Math.max(y + 18, 760);
  drawSourcePillsBand(ctx, padX, sourcesY, contentW, payload.completedSources || [], t);

  // 4-Column Frosted Audit Telemetry Strip
  const stripY = 958;
  const stripH = 148;
  ctx.fillStyle = t.surface;
  ctx.strokeStyle = t.surfaceBorder;
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, padX, stripY, contentW, stripH, 14);
  ctx.fill();
  ctx.stroke();

  const total = Number(payload.total || 25);
  const score = Number(payload.score ?? 0);
  const pct = Math.round((score / total) * 100);
  const cols = [
    { label: 'ASSESSMENT SCORE', value: `${score} / ${total} (${pct}%)` },
    { label: 'EXAM FORMAT', value: '25 QS · 45 MIN PROCTORED' },
    { label: 'PROCTORING AUDIT', value: `${payload.tabStrikes ?? 0} VIOLATIONS · ${formatDurationXmYs(payload.durationSec)}` },
    { label: 'ISSUED DATE', value: formatMonDayYear(payload.dateIso || payload.issuedAt || payload.date) },
  ];

  const colW = contentW / 4;
  cols.forEach((col, i) => {
    const cx = padX + i * colW;
    if (i > 0) {
      ctx.strokeStyle = t.divider;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, stripY + 26);
      ctx.lineTo(cx, stripY + stripH - 26);
      ctx.stroke();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = t.inkMuted;
    ctx.font = '600 15px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
    drawSpacedText(ctx, col.label, cx + 30, stripY + 56, 1.6);
    ctx.fillStyle = t.ink;
    ctx.font = '700 24px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
    ctx.fillText(col.value, cx + 30, stripY + 104);
  });

  // Cryptographic Security Footer
  const footTop = 1170;
  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(padX, footTop);
  ctx.lineTo(W - padX, footTop);
  ctx.stroke();

  // Bottom-left authority & hash block
  ctx.textAlign = 'left';
  ctx.fillStyle = t.ink;
  ctx.font = '700 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'ISSUED BY GRAD GUIDE ASSESSMENT ENGINE', padX, footTop + 68, 2);

  ctx.fillStyle = t.inkMuted;
  ctx.font = '500 20px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(`CREDENTIAL ID  :  ${payload.certId || 'GG-2026-000000'}`, padX, footTop + 124);
  ctx.fillText(`HMAC-SHA256    :  ${formatShortHash(payload.signature)}`, padX, footTop + 166);
  ctx.fillStyle = t.inkSub;
  ctx.font = '600 20px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(String(verificationUrl).replace(/^https?:\/\//i, ''), padX, footTop + 216);

  // Subtle cryptographic verification note
  ctx.fillStyle = t.inkMuted;
  ctx.font = '400 16px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(
    'Tamper-evident signature verified server-side via HMAC-SHA256 & source digest.',
    padX,
    footTop + 266
  );

  // Bottom-right Razor-Sharp 220×220px QR Code with crisp quiet zone
  const qrSize = 220;
  const qrPad = 18;
  const qrBoxW = qrSize + qrPad * 2;
  const qrX = W - padX - qrBoxW;
  const qrY = footTop + 42;

  ctx.fillStyle = t.qrBg;
  ctx.strokeStyle = t.qrQuietBorder;
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, qrX, qrY, qrBoxW, qrBoxW, 14);
  ctx.fill();
  ctx.stroke();

  const qrSource = await generateQrSource(verificationUrl, qrSize, t.qrDark);
  if (qrSource) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qrSource, qrX + qrPad, qrY + qrPad, qrSize, qrSize);
    ctx.imageSmoothingEnabled = true;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 14px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'SCAN TO VERIFY', qrX + qrBoxW / 2 - 72, qrY + qrBoxW + 30, 1.8);

  return canvas;
}

/**
 * 2. LinkedIn Square Milestone Card (1600 × 1600 PNG)
 */
export async function renderLinkedInSquareCard(
  canvas,
  payload,
  verificationUrl,
  themeId = 'alabaster',
  options = {}
) {
  const { showPhoto = true, fallbackPhotoUrl = '' } = options || {};
  const t = THEMES[themeId] || THEMES.alabaster;
  const S = 1600;
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d');

  const rawPhotoUrl = showPhoto ? (payload.studentPhotoDataUrl || fallbackPhotoUrl || '') : '';
  const [{ darkLogo, gradLogo }, portraitImg] = await Promise.all([
    preloadFontsAndLogos(),
    rawPhotoUrl ? loadImageDecoded(rawPhotoUrl) : Promise.resolve(null),
  ]);
  drawArchitecturalFrame(ctx, S, S, t, 32);

  if (darkLogo) {
    const wmSource = t.isDark ? tintLogoOffscreen(darkLogo, '#FFFFFF', 512) : getTightCroppedLogo(darkLogo);
    ctx.save();
    ctx.globalAlpha = t.watermarkOpacity;
    drawLogoCrisp(ctx, wmSource, 860, 420, 820, 820);
    ctx.restore();
  }

  const padX = 104;
  const contentW = S - padX * 2;

  const headerLogo = t.isDark
    ? tintLogoOffscreen(darkLogo, '#FFFFFF', 256)
    : getTightCroppedLogo(gradLogo || darkLogo);
  if (headerLogo) {
    drawLogoCrisp(ctx, headerLogo, padX, 102, 72, 72);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = t.ink;
  ctx.font = '700 32px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'GRAD GUIDE', padX + 92, 138, 4.8);
  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 14px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'VERIFIED MASTERY', padX + 92, 165, 2.2);

  drawStatusPill(ctx, S - padX, 138, 'SIGNED', t);

  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(padX, 224);
  ctx.lineTo(S - padX, 224);
  ctx.stroke();

  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'VERIFIED ENGINEERING CREDENTIAL', padX, 314, 2.6);

  const hasPortrait = Boolean(portraitImg);
  const portraitSize = 140;
  const sqNameX = hasPortrait ? padX + portraitSize + 36 : padX;
  const sqNameMaxW = hasPortrait ? contentW - portraitSize - 36 : contentW;

  if (hasPortrait) {
    drawCircularPortrait(ctx, portraitImg, padX, 344, portraitSize, t);
  }

  const studentName = String(payload.studentName || payload.name || 'Grad Guide Learner').trim();
  let nameSize = 84;
  ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  while (ctx.measureText(studentName).width > sqNameMaxW && nameSize > 52) {
    nameSize -= 4;
    ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  }
  ctx.fillStyle = t.ink;
  ctx.fillText(studentName, sqNameX, hasPortrait ? 416 : 434);

  if (hasPortrait) {
    const metaLine = [payload.branch, payload.year].filter(Boolean).join(' · ');
    ctx.fillStyle = t.inkMuted;
    ctx.font = '500 22px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
    ctx.fillText(metaLine || 'Grad Guide Verified Learner', sqNameX, 462);
  }

  const courseTitle = String(payload.courseTitle || payload.title || 'Engineering Track').trim();
  ctx.fillStyle = t.inkSub;
  ctx.font = '600 48px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  const cLines = wrapText(ctx, courseTitle, contentW).slice(0, 3);
  let y = hasPortrait ? 572 : 550;
  cLines.forEach((line) => {
    ctx.fillText(line, padX, y);
    y += 60;
  });

  const total = Number(payload.total || 25);
  const score = Number(payload.score ?? 0);
  const pct = Math.round((score / total) * 100);

  // Bold score highlight strip
  const boxY = Math.max(y + 42, 760);
  ctx.fillStyle = t.surface;
  ctx.strokeStyle = t.surfaceBorder;
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, padX, boxY, contentW, 180, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 16px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'PROCTORED ASSESSMENT RESULT', padX + 36, boxY + 52, 2);
  ctx.fillStyle = t.ink;
  ctx.font = '800 54px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(`${score}/${total}  (${pct}%)`, padX + 36, boxY + 122);

  ctx.textAlign = 'right';
  ctx.fillStyle = t.inkSub;
  ctx.font = '600 22px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText('45m Proctored', S - padX - 36, boxY + 90);
  ctx.fillStyle = t.inkMuted;
  ctx.font = '500 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(`${payload.tabStrikes ?? 0} Violations · Verified Exam`, S - padX - 36, boxY + 126);

  // Sources band
  drawSourcePillsBand(ctx, padX, boxY + 230, contentW, payload.completedSources || [], t);

  // Footer with QR
  const footY = 1230;
  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(padX, footY);
  ctx.lineTo(S - padX, footY);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = t.ink;
  ctx.font = '700 22px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(payload.certId || 'GG-2026-000000', padX, footY + 100);
  ctx.fillStyle = t.inkMuted;
  ctx.font = '500 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(`Issued ${formatMonDayYear(payload.dateIso || payload.issuedAt || payload.date)}`, padX, footY + 140);
  ctx.fillText(`HMAC: ${formatShortHash(payload.signature)}`, padX, footY + 178);
  ctx.fillStyle = t.inkSub;
  ctx.font = '600 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(String(verificationUrl).replace(/^https?:\/\//i, ''), padX, footY + 224);

  const qrSize = 200;
  const qrPad = 16;
  const qrBoxW = qrSize + qrPad * 2;
  const qrX = S - padX - qrBoxW;
  const qrY = footY + 46;
  ctx.fillStyle = t.qrBg;
  ctx.strokeStyle = t.qrQuietBorder;
  drawRoundedRect(ctx, qrX, qrY, qrBoxW, qrBoxW, 12);
  ctx.fill();
  ctx.stroke();

  const qrSource = await generateQrSource(verificationUrl, qrSize, t.qrDark);
  if (qrSource) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qrSource, qrX + qrPad, qrY + qrPad, qrSize, qrSize);
    ctx.imageSmoothingEnabled = true;
  }

  return canvas;
}

/**
 * 3. Master Engineering Skill License Certificate (2400 × 1600 PNG) from Skill Passport
 */
export async function renderMasterLicenseCertificate(
  canvas,
  passport,
  passportUrl,
  themeId = 'alabaster',
  options = {}
) {
  const { showPhoto = true, fallbackPhotoUrl = '' } = options || {};
  const t = THEMES[themeId] || THEMES.alabaster;
  const W = 2400;
  const H = 1600;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const rawPhotoUrl = showPhoto ? (passport.photoDataUrl || fallbackPhotoUrl || '') : '';
  const [{ darkLogo, gradLogo }, portraitImg] = await Promise.all([
    preloadFontsAndLogos(),
    rawPhotoUrl ? loadImageDecoded(rawPhotoUrl) : Promise.resolve(null),
  ]);
  drawArchitecturalFrame(ctx, W, H, t, 36);

  if (darkLogo) {
    const wmSource = t.isDark ? tintLogoOffscreen(darkLogo, '#FFFFFF', 512) : getTightCroppedLogo(darkLogo);
    ctx.save();
    ctx.globalAlpha = t.watermarkOpacity;
    drawLogoCrisp(ctx, wmSource, W - 860, 260, 860, 860);
    ctx.restore();
  }

  const padX = 128;
  const contentW = W - padX * 2;

  const headerLogo = t.isDark
    ? tintLogoOffscreen(darkLogo, '#FFFFFF', 256)
    : getTightCroppedLogo(gradLogo || darkLogo);
  if (headerLogo) {
    drawLogoCrisp(ctx, headerLogo, padX, 102, 68, 68);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = t.ink;
  ctx.font = '700 32px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'GRAD GUIDE', padX + 88, 134, 5.2);
  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 15px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'VERIFIED ENGINEERING SKILL LICENSE', padX + 88, 162, 2.3);

  drawStatusPill(ctx, W - padX, 136, `${passport.readinessPct || 0}% ROLE READY`, t);

  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(padX, 214);
  ctx.lineTo(W - padX, 214);
  ctx.stroke();

  const studentName = String(passport.name || 'Grad Guide Learner').trim();
  const hasPortrait = Boolean(portraitImg);
  const portraitSize = 144;
  const mTextX = hasPortrait ? padX + portraitSize + 36 : padX;

  if (hasPortrait) {
    drawCircularPortrait(ctx, portraitImg, padX, 294, portraitSize, t);
  }

  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'MASTER SKILL LICENSE  ·  VERIFIED CURRICULUM TRANSCRIPT', mTextX, 286, 2.4);

  let nameSize = 78;
  ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  while (ctx.measureText(studentName).width > contentW - (hasPortrait ? 640 : 460) && nameSize > 52) {
    nameSize -= 4;
    ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  }
  ctx.fillStyle = t.ink;
  ctx.fillText(studentName, mTextX, 376);

  ctx.fillStyle = t.inkSub;
  ctx.font = '500 24px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  const metaLine = [passport.branch, passport.year, passport.targetRole ? `Target: ${passport.targetRole}` : '']
    .filter(Boolean)
    .join('  ·  ');
  ctx.fillText(metaLine, mTextX, 424);

  // Completed Courses & Sources Table
  const creds = Array.isArray(passport.certificates) && passport.certificates.length
    ? passport.certificates
    : Array.isArray(passport.credentials)
    ? passport.credentials
    : [];

  const tableY = 478;
  const maxRows = 7;
  const visibleRows = creds.slice(0, maxRows);
  const rowH = 82;
  const headerH = 54;
  const tableH = headerH + Math.max(1, visibleRows.length) * rowH;

  ctx.fillStyle = t.surface;
  ctx.strokeStyle = t.surfaceBorder;
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, padX, tableY, contentW, tableH, 14);
  ctx.fill();
  ctx.stroke();

  // Table header
  ctx.fillStyle = t.inkMuted;
  ctx.font = '700 15px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'COMPLETED COURSE', padX + 32, tableY + 34, 1.5);
  drawSpacedText(ctx, 'SCORE', padX + 940, tableY + 34, 1.5);
  drawSpacedText(ctx, 'VERIFIED SOURCES', padX + 1160, tableY + 34, 1.5);
  drawSpacedText(ctx, 'CERT ID', padX + 1860, tableY + 34, 1.5);

  if (!visibleRows.length) {
    ctx.fillStyle = t.inkMuted;
    ctx.font = '500 22px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
    ctx.fillText('No verified proctored courses completed yet.', padX + 32, tableY + headerH + 48);
  } else {
    visibleRows.forEach((c, idx) => {
      const ry = tableY + headerH + idx * rowH;
      ctx.strokeStyle = t.divider;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padX + 16, ry);
      ctx.lineTo(W - padX - 16, ry);
      ctx.stroke();

      const cTitle = String(c.courseTitle || c.title || 'Course').slice(0, 44);
      ctx.fillStyle = t.ink;
      ctx.font = '600 24px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
      ctx.fillText(cTitle, padX + 32, ry + 50);

      const tot = Number(c.total || 25);
      const sc = Number(c.score || 0);
      ctx.font = '700 21px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
      ctx.fillText(`${sc}/${tot}`, padX + 940, ry + 50);

      const plats = Array.isArray(c.completedSources) && c.completedSources.length
        ? [...new Set(c.completedSources.map((s) => s.platform).filter(Boolean))].slice(0, 4).join(' · ')
        : 'Grad Guide Curated';
      ctx.fillStyle = t.inkSub;
      ctx.font = '500 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
      ctx.fillText(plats.slice(0, 34), padX + 1160, ry + 50);

      ctx.fillStyle = t.inkMuted;
      ctx.font = '600 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
      ctx.fillText(String(c.certId || ''), padX + 1860, ry + 50);
    });
  }

  if (creds.length > maxRows) {
    ctx.fillStyle = t.inkMuted;
    ctx.font = '600 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
    ctx.fillText(`+ ${creds.length - maxRows} additional verified courses in online Skill Passport`, padX + 8, tableY + tableH + 34);
  }

  // Footer
  const footTop = 1190;
  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(padX, footTop);
  ctx.lineTo(W - padX, footTop);
  ctx.stroke();

  const licenseId = `GG-LIC-${String(passport.uid || 'VERIFIED').slice(0, 8).toUpperCase()}`;
  ctx.textAlign = 'left';
  ctx.fillStyle = t.ink;
  ctx.font = '700 18px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'ISSUED BY GRAD GUIDE ASSESSMENT ENGINE', padX, footTop + 66, 2);

  ctx.fillStyle = t.inkMuted;
  ctx.font = '500 20px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(`LICENSE ID     :  ${licenseId}`, padX, footTop + 120);
  ctx.fillText(`COURSES PASSED :  ${creds.length} PROCTORED CREDENTIAL${creds.length === 1 ? '' : 'S'}`, padX, footTop + 162);
  ctx.fillStyle = t.inkSub;
  ctx.font = '600 20px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.fillText(String(passportUrl).replace(/^https?:\/\//i, ''), padX, footTop + 212);

  const qrSize = 216;
  const qrPad = 18;
  const qrBoxW = qrSize + qrPad * 2;
  const qrX = W - padX - qrBoxW;
  const qrY = footTop + 42;
  ctx.fillStyle = t.qrBg;
  ctx.strokeStyle = t.qrQuietBorder;
  drawRoundedRect(ctx, qrX, qrY, qrBoxW, qrBoxW, 14);
  ctx.fill();
  ctx.stroke();

  const qrSource = await generateQrSource(passportUrl, qrSize, t.qrDark);
  if (qrSource) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qrSource, qrX + qrPad, qrY + qrPad, qrSize, qrSize);
    ctx.imageSmoothingEnabled = true;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = t.inkMuted;
  ctx.font = '600 14px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  drawSpacedText(ctx, 'SCAN TO VERIFY', qrX + qrBoxW / 2 - 72, qrY + qrBoxW + 30, 1.8);

  return canvas;
}

export function slugify(text) {
  return (
    String(text || 'Credential')
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'Credential'
  );
}

export function downloadCanvasPng(canvas, filename) {
  if (!canvas) return false;
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = filename.endsWith('.png') ? filename : `${filename}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}

/** Dedicated @page { size: landscape; margin: 0; } crisp PDF print view */
export function printCertificatePdf(canvas, title = 'Grad Guide Verified Credential') {
  if (!canvas) return false;
  const dataUrl = canvas.toDataURL('image/png');
  if (!String(dataUrl).startsWith('data:image/png;base64,')) return false;
  const safeTitle = String(title || 'Grad Guide Verified Credential')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
  const win = window.open('', '_blank', 'width=1100,height=760');
  if (!win) {
    // Fallback if popup blocked: trigger PNG download
    downloadCanvasPng(canvas, `${slugify(title)}.png`);
    return false;
  }
  win.opener = null;
  win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>${safeTitle}</title>
  <style>
    @page { size: landscape; margin: 0; }
    html, body { margin: 0; padding: 0; background: #fff; width: 100%; height: 100%; display: grid; place-items: center; }
    img { width: 100vw; height: auto; max-height: 100vh; object-fit: contain; display: block; }
  </style>
</head>
<body>
  <img src="${dataUrl}" alt="${safeTitle}" onload="setTimeout(() => { window.print(); }, 180);" />
</body>
</html>`);
  win.document.close();
  return true;
}

/* ==================================
   Strict Eligibility Guard & LinkedIn License Builders
   ================================== */
export function isSignedPassingCert(cert) {
  if (!cert || typeof cert !== 'object') return false;
  if (cert.passed === false) return false;
  const score = Number(cert.score);
  const total = Number(cert.total);
  const sig = String(cert.signature || '');
  const hasValidSig = /^[a-f0-9]{64}$/i.test(sig);
  const hasSources = Array.isArray(cert.completedSources) && cert.completedSources.length > 0;
  return Number.isFinite(score) && total === 25 && score >= 20 && hasValidSig && hasSources;
}

export function canPushCourseLicense(courseId, userProgress = {}, userCertificates = {}) {
  const prog = userProgress?.[courseId] || { done: 0, total: 0, pct: 0, completedSources: [] };
  const progressComplete =
    prog.total > 0 &&
    Number(prog.pct) === 100 &&
    Array.isArray(prog.completedSources) &&
    prog.completedSources.length > 0;
  const cert = userCertificates?.[courseId] || null;
  const passedExam = isSignedPassingCert(cert);
  return {
    eligible: Boolean(progressComplete && passedExam),
    cert: passedExam ? cert : null,
    progressComplete,
    passedExam,
    done: Number(prog.done || 0),
    total: Number(prog.total || 0),
    pct: Number(prog.pct || 0),
  };
}

export function buildLinkedInCourseLicenseUrl({ payload, verificationUrl }) {
  const courseName = String(payload?.courseTitle || payload?.title || 'Grad Guide Credential').trim();
  const issueDate = new Date(payload?.dateIso || payload?.issuedAt || payload?.date || Date.now());
  const validDate = Number.isNaN(issueDate.getTime()) ? new Date() : issueDate;
  const verifyUrl =
    verificationUrl || `${FRONTEND_ORIGIN}/?verify=${encodeURIComponent(payload?.certId || '')}`;

  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: courseName,
    ...(LINKEDIN_ORG_ID ? { organizationId: LINKEDIN_ORG_ID } : { organizationName: 'Grad Guide' }),
    issueYear: String(validDate.getFullYear()),
    issueMonth: String(validDate.getMonth() + 1),
    certUrl: verifyUrl,
    certId: String(payload?.certId || ''),
  });
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

export function buildLinkedInMasterLicenseUrl({ uid, targetRole, credentials = [] }) {
  const count = credentials.length;
  const roleLabel = String(targetRole || 'Engineering').trim();
  const latest = credentials
    .map((c) => new Date(c.issuedAt || c.date || 0))
    .filter((d) => !Number.isNaN(d.getTime()))
    .sort((a, b) => b - a)[0] || new Date();

  const licenseId = `GG-LIC-${String(uid || 'USER').slice(0, 8).toUpperCase()}`;
  const passportUrl = `${FRONTEND_ORIGIN}/?passport=${encodeURIComponent(uid || '')}`;
  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: `Grad Guide Verified ${roleLabel} License (${count} Course${count === 1 ? '' : 's'})`,
    issueYear: String(latest.getFullYear()),
    issueMonth: String(latest.getMonth() + 1),
    certUrl: passportUrl,
    certId: licenseId,
  });
  if (LINKEDIN_ORG_ID) {
    params.set('organizationId', LINKEDIN_ORG_ID);
  } else {
    params.set('organizationName', 'Grad Guide');
  }
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

export function buildVerifiedCoursePostCaption(payload, verificationUrl) {
  const courseName = payload.courseTitle || payload.title || 'Grad Guide Course';
  const total = Number(payload.total || 25);
  const pct = Number.isFinite(Number(payload.score))
    ? Math.round((Number(payload.score) / total) * 100)
    : 100;
  const sources = Array.isArray(payload.completedSources)
    ? payload.completedSources
        .map((s) => (s.provider ? `${s.platform} · ${s.provider.split('/')[0].trim()}` : s.platform))
        .filter(Boolean)
    : [];
  const srcLine = sources.length ? `\nSources Completed: ${[...new Set(sources)].slice(0, 5).join(', ')}` : '';
  const projLine = payload.projectUrl ? `\nVerified Project: ${payload.projectUrl}` : '';
  return `Earned my Verified Engineering Credential in "${courseName}" on Grad Guide! 🎓\nScore: ${payload.score}/${total} (${pct}%) · 45m Proctored Exam · ${payload.tabStrikes ?? 0} Violations${srcLine}${projLine}\nCredential ID: ${payload.certId}\n\nVerify cryptographically:\n${verificationUrl}\n\n#GradGuide #VerifiedCredential #ProofOfSkill #Engineering`;
}

export function buildMasterPassportPostCaption(passport, passportUrl) {
  const creds = Array.isArray(passport.certificates) && passport.certificates.length
    ? passport.certificates
    : Array.isArray(passport.credentials)
    ? passport.credentials
    : [];
  const courseNames = creds.map((c) => c.courseTitle).filter(Boolean).slice(0, 5);
  const sources = [
    ...new Set(
      creds
        .flatMap((c) => (Array.isArray(c.completedSources) ? c.completedSources : []))
        .map((s) => s.platform)
        .filter(Boolean)
    ),
  ];
  return `Sharing my Verified Engineering Skill Passport on Grad Guide! 🚀\nTarget Role: ${passport.targetRole || 'Engineering'} (${passport.readinessPct || 0}% Ready)\nVerified Courses (${creds.length}): ${courseNames.join(', ')}\nSources: ${sources.length ? sources.join(', ') : 'Curated Free Academies'}\n\nVerify my full transcript:\n${passportUrl}\n\n#GradGuide #SkillPassport #ProofOfSkill #CareerReady`;
}
