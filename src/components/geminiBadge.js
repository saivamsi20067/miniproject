/**
 * Grad Guide — Reusable Gemini Sparkle SVG & Frosted-Glass Pill Component
 */

let gradCounter = 0;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderGeminiSparkleSvg({ size = 14, extraClass = '' } = {}) {
  gradCounter += 1;
  const gradId = `gg-gemini-grad-${gradCounter}`;
  const cls = extraClass ? `gemini-sparkle-svg ${escapeHtml(extraClass)}` : 'gemini-sparkle-svg';
  return `<svg class="${cls}" width="${Number(size) || 14}" height="${Number(size) || 14}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><linearGradient id="${gradId}" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#4285F4"/><stop offset="52%" stop-color="#6366F1"/><stop offset="100%" stop-color="#9B72CB"/></linearGradient></defs><path d="M12 2C12 7.52 16.48 12 22 12C16.48 12 12 16.48 12 22C12 16.48 7.52 12 2 12C7.52 12 12 7.52 12 2Z" fill="url(#${gradId})"/></svg>`;
}

export function renderGeminiBadge({
  text = 'Powered by Gemini',
  size = 'sm',
  subtle = false,
  extraClass = '',
} = {}) {
  const iconSize = size === 'lg' ? 18 : size === 'xs' ? 12 : 14;
  const classes = [
    'gemini-pill',
    `gemini-pill-${escapeHtml(size)}`,
    subtle ? 'is-subtle' : '',
    extraClass ? escapeHtml(extraClass) : '',
  ]
    .filter(Boolean)
    .join(' ');

  return `<span class="${classes}">${renderGeminiSparkleSvg({ size: iconSize })}<span>${escapeHtml(text)}</span></span>`;
}
