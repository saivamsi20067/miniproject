/**
 * Grad Guide — Official Google Gemini Logo & Frosted Lockup Badge Component
 * Loads /assets/gemini-logo.png with automatic inline 4-color rounded-curve SVG fallback.
 */

const GEMINI_LOGO_URL = '/assets/gemini-logo.png?v=20261219-16';
let gradCounter = 0;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** High-precision rounded-curve 4-color Google Gemini sparkle inline SVG fallback */
export function renderGeminiFallbackSvg({ size = 24, extraClass = '' } = {}) {
  gradCounter += 1;
  const s = Number(size) || 24;
  const clipId = `gg-gem-clip-${gradCounter}`;
  const gBlue = `gg-gem-b-${gradCounter}`;
  const gRed = `gg-gem-r-${gradCounter}`;
  const gYellow = `gg-gem-y-${gradCounter}`;
  const gGreen = `gg-gem-g-${gradCounter}`;
  const cls = extraClass ? `gemini-logo-svg ${escapeHtml(extraClass)}` : 'gemini-logo-svg';

  // Smooth rounded-tip 4-point Gemini star geometry
  const path =
    'M12 1.2C12.5 6.8 17.2 11.5 22.8 12C17.2 12.5 12.5 17.2 12 22.8C11.5 17.2 6.8 12.5 1.2 12C6.8 11.5 11.5 6.8 12 1.2Z';

  return `<svg class="${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><clipPath id="${clipId}"><path d="${path}"/></clipPath><radialGradient id="${gBlue}" cx="76%" cy="52%" r="65%"><stop offset="0%" stop-color="#4285F4"/><stop offset="100%" stop-color="#4285F4" stop-opacity="0"/></radialGradient><radialGradient id="${gRed}" cx="48%" cy="14%" r="52%"><stop offset="0%" stop-color="#EA4335"/><stop offset="100%" stop-color="#EA4335" stop-opacity="0"/></radialGradient><radialGradient id="${gYellow}" cx="14%" cy="50%" r="52%"><stop offset="0%" stop-color="#FBBC05"/><stop offset="100%" stop-color="#FBBC05" stop-opacity="0"/></radialGradient><radialGradient id="${gGreen}" cx="48%" cy="88%" r="52%"><stop offset="0%" stop-color="#34A853"/><stop offset="100%" stop-color="#34A853" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#${clipId})"><rect width="24" height="24" fill="#4285F4"/><rect width="24" height="24" fill="url(#${gRed})"/><rect width="24" height="24" fill="url(#${gYellow})"/><rect width="24" height="24" fill="url(#${gGreen})"/><rect width="24" height="24" fill="url(#${gBlue})"/></g></svg>`;
}

/** Real Gemini sparkle PNG with automatic inline 4-color SVG fallback if image fails */
export function renderGeminiSparkleSvg({ size = 24, extraClass = '' } = {}) {
  const s = Number(size) || 24;
  const cls = extraClass ? `gemini-logo-img ${escapeHtml(extraClass)}` : 'gemini-logo-img';
  return `<span class="gemini-logo-wrap" style="width:${s}px;height:${s}px;" aria-hidden="true"><img src="${GEMINI_LOGO_URL}" alt="" width="${s}" height="${s}" class="${cls}" decoding="async" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block';" /><span class="gemini-logo-fallback" style="display:none;width:${s}px;height:${s}px;">${renderGeminiFallbackSvg({ size: s, extraClass })}</span></span>`;
}

/** Highlight "Gemini" inside lockup text so it stands out crisply */
function formatGeminiLockupText(text) {
  const safe = escapeHtml(text);
  return safe.replace(
    /\bGemini\b/g,
    '<strong class="gemini-wordmark">Gemini</strong>'
  );
}

/**
 * Reusable frosted-glass Gemini lockup badge.
 * variants: 'pill' (default) | 'hero' | 'banner' | 'subbar' | 'strip'
 */
export function renderGeminiBadge({
  text = 'Powered by Gemini',
  subtext = '',
  size = 'md',
  variant = 'pill',
  subtle = false,
  extraClass = '',
} = {}) {
  const iconSize =
    variant === 'hero'
      ? 30
      : variant === 'banner'
      ? 26
      : variant === 'subbar'
      ? 22
      : variant === 'strip'
      ? 24
      : size === 'lg'
      ? 26
      : size === 'sm'
      ? 18
      : size === 'xs'
      ? 16
      : 22;

  const classes = [
    'gemini-pill',
    `gemini-variant-${escapeHtml(variant)}`,
    `gemini-pill-${escapeHtml(size)}`,
    subtle ? 'is-subtle' : '',
    extraClass ? escapeHtml(extraClass) : '',
  ]
    .filter(Boolean)
    .join(' ');

  if (variant === 'hero' && subtext) {
    return `<div class="${classes}">${renderGeminiSparkleSvg({ size: iconSize })}<div class="gemini-hero-copy"><div class="gemini-lockup-text">${formatGeminiLockupText(text)}</div><div class="gemini-subtag">${escapeHtml(subtext)}</div></div></div>`;
  }

  return `<span class="${classes}">${renderGeminiSparkleSvg({ size: iconSize })}<span class="gemini-lockup-text">${formatGeminiLockupText(text)}</span></span>`;
}
