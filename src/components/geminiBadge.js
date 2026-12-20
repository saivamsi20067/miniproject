/**
 * Grad Guide — Official Google Gemini Logo & Single-Line Frosted Glass Capsule
 * Loads /assets/gemini-logo.png with automatic smooth-tipped 4-color SVG fallback.
 */

const GEMINI_LOGO_URL = '/assets/gemini-logo.png?v=20261220-2';
let gradCounter = 0;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Smooth-tipped 4-color Google Gemini sparkle inline SVG fallback */
export function renderGeminiFallbackSvg({ size = 24, extraClass = '' } = {}) {
  gradCounter += 1;
  const s = Number(size) || 24;
  const clipId = `gg-gem-clip-${gradCounter}`;
  const gBlue = `gg-gem-b-${gradCounter}`;
  const gRed = `gg-gem-r-${gradCounter}`;
  const gYellow = `gg-gem-y-${gradCounter}`;
  const gGreen = `gg-gem-g-${gradCounter}`;
  const cls = extraClass ? `gemini-logo-svg ${escapeHtml(extraClass)}` : 'gemini-logo-svg';

  const path =
    'M12 1.2C12.5 6.8 17.2 11.5 22.8 12C17.2 12.5 12.5 17.2 12 22.8C11.5 17.2 6.8 12.5 1.2 12C6.8 11.5 11.5 6.8 12 1.2Z';

  return `<svg class="${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><clipPath id="${clipId}"><path d="${path}"/></clipPath><radialGradient id="${gBlue}" cx="78%" cy="52%" r="68%"><stop offset="0%" stop-color="#3186FF"/><stop offset="100%" stop-color="#3186FF" stop-opacity="0"/></radialGradient><radialGradient id="${gRed}" cx="48%" cy="14%" r="54%"><stop offset="0%" stop-color="#FC413D"/><stop offset="100%" stop-color="#FC413D" stop-opacity="0"/></radialGradient><radialGradient id="${gYellow}" cx="14%" cy="50%" r="54%"><stop offset="0%" stop-color="#FBBC04"/><stop offset="100%" stop-color="#FBBC04" stop-opacity="0"/></radialGradient><radialGradient id="${gGreen}" cx="48%" cy="88%" r="54%"><stop offset="0%" stop-color="#00B95C"/><stop offset="100%" stop-color="#00B95C" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#${clipId})"><rect width="24" height="24" fill="#3186FF"/><rect width="24" height="24" fill="url(#${gRed})"/><rect width="24" height="24" fill="url(#${gYellow})"/><rect width="24" height="24" fill="url(#${gGreen})"/><rect width="24" height="24" fill="url(#${gBlue})"/></g></svg>`;
}

/** Real Gemini sparkle PNG with automatic inline 4-color SVG fallback */
export function renderGeminiSparkleSvg({ size = 24, extraClass = '', standalone = false } = {}) {
  const s = Number(size) || 24;
  const cls = extraClass ? `gemini-logo-img ${escapeHtml(extraClass)}` : 'gemini-logo-img';
  const sizeAttr = standalone ? ` style="width:${s}px;height:${s}px;"` : '';
  return `<span class="gemini-logo-wrap"${sizeAttr} aria-hidden="true"><img src="${GEMINI_LOGO_URL}" alt="" width="${s}" height="${s}" class="${cls}" decoding="async" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block';" /><span class="gemini-logo-fallback" style="display:none;"><!--fallback-->${renderGeminiFallbackSvg({ size: s, extraClass })}</span></span>`;
}

/** Highlight "Gemini" in solid obsidian inside ONE inline label span */
function formatGeminiLockupText(text) {
  const safe = escapeHtml(text);
  return safe.replace(/\bGemini\b/g, '<strong class="gemini-wordmark">Gemini</strong>');
}

/**
 * Reusable single-line frosted-glass Gemini capsule.
 * Never renders multi-line subtitles or splits text across flex siblings.
 * variants: 'pill' (default) | 'hero' | 'banner' | 'subbar' | 'strip'
 */
export function renderGeminiBadge({
  text = 'Powered by Gemini',
  size = 'md',
  variant = 'pill',
  subtle = false,
  extraClass = '',
} = {}) {
  const iconSize = size === 'sm' ? 18 : size === 'xs' ? 16 : 24;

  const classes = [
    'gemini-pill',
    `gemini-variant-${escapeHtml(variant)}`,
    `gemini-pill-${escapeHtml(size)}`,
    subtle ? 'is-subtle' : '',
    extraClass ? escapeHtml(extraClass) : '',
  ]
    .filter(Boolean)
    .join(' ');

  return `<span class="${classes}">${renderGeminiSparkleSvg({ size: iconSize })}<span class="gemini-label">${formatGeminiLockupText(text)}</span></span>`;
}
