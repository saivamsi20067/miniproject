// backend/lib/security.js — Shared CORS, Security Headers, Rate Limiting & Input Sanitization
// Pure CommonJS using ONLY Node built-ins. ZERO new npm packages.

const EXPLICIT_ALLOWED_ORIGINS = [
  'https://grad-guide-org.web.app',
  'https://grad-guide-org.firebaseapp.com',
  'https://miniproject-chi-eight.vercel.app',
];

const LOCALHOST_ORIGIN_RE = /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/;
const MAX_RATE_BUCKETS = 2000;
const rateBuckets = new Map();

function getExtraOrigins() {
  return String(process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function isAllowedOrigin(origin) {
  if (!origin || typeof origin !== 'string') return false;
  const clean = origin.trim();
  if (EXPLICIT_ALLOWED_ORIGINS.includes(clean)) return true;
  if (LOCALHOST_ORIGIN_RE.test(clean)) return true;
  return getExtraOrigins().includes(clean);
}

function applySecurityHeaders(res, { cacheControl = 'no-store' } = {}) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  if (cacheControl) {
    res.setHeader('Cache-Control', cacheControl);
  }
}

function applyCors(req, res, methods = 'POST, OPTIONS') {
  applySecurityHeaders(res);
  const origin = String((req.headers && req.headers.origin) || '').trim();
  const allowed = origin ? isAllowedOrigin(origin) : true;
  res.setHeader('Vary', 'Origin');
  if (origin && allowed) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', methods);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Max-Age', '86400');
  return { origin, allowed };
}

/** Reject requests carrying an explicit disallowed Origin header with HTTP 403 */
function rejectDisallowedOrigin(req, res) {
  const origin = String((req.headers && req.headers.origin) || '').trim();
  if (origin && !isAllowedOrigin(origin)) {
    res.status(403).json({ ok: false, error: 'Origin not allowed.' });
    return true;
  }
  return false;
}

function getClientIp(req) {
  const xff = req.headers && req.headers['x-forwarded-for'];
  if (xff) {
    const first = String(xff).split(',')[0].trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = req.headers && req.headers['x-real-ip'];
  if (realIp) return String(realIp).trim().slice(0, 64);
  return String((req.socket && req.socket.remoteAddress) || 'unknown').slice(0, 64);
}

function pruneBuckets(now) {
  if (rateBuckets.size < MAX_RATE_BUCKETS) return;
  for (const [k, entry] of rateBuckets.entries()) {
    if (!entry || now >= entry.resetAt) {
      rateBuckets.delete(k);
    }
  }
  // If still full, drop oldest entries
  if (rateBuckets.size >= MAX_RATE_BUCKETS) {
    let dropped = 0;
    for (const k of rateBuckets.keys()) {
      rateBuckets.delete(k);
      dropped += 1;
      if (dropped >= 400) break;
    }
  }
}

function checkRateLimit(key, { limit = 10, windowMs = 60000 } = {}) {
  const now = Date.now();
  pruneBuckets(now);
  const entry = rateBuckets.get(key);
  if (!entry || now >= entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: Math.max(0, limit - 1), retryAfterSec: Math.ceil(windowMs / 1000) };
  }
  if (entry.count >= limit) {
    return {
      ok: false,
      remaining: 0,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  entry.count += 1;
  return {
    ok: true,
    remaining: Math.max(0, limit - entry.count),
    retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
  };
}

function enforceRateLimit(req, res, key, opts) {
  const limit = (opts && opts.limit) || 10;
  const result = checkRateLimit(key, opts);
  res.setHeader('X-RateLimit-Limit', String(limit));
  res.setHeader('X-RateLimit-Remaining', String(result.remaining));
  if (!result.ok) {
    res.setHeader('Retry-After', String(result.retryAfterSec));
    res.status(429).json({
      ok: false,
      error: `Too many requests. Please wait ${result.retryAfterSec} seconds and try again.`,
    });
    return false;
  }
  return true;
}

function sanitizeHttpUrl(raw, maxLen = 500) {
  const s = String(raw || '').trim();
  if (!s || s.length > maxLen) return '';
  try {
    const parsed = new URL(s);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    return parsed.href;
  } catch {
    return '';
  }
}

function stripHeaderCrlf(str, maxLen = 180) {
  return String(str || '')
    .replace(/[\r\n\0-\x1f\x7f]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function parseJsonBodySafe(req) {
  if (!req.body) return {};
  const parsed = typeof req.body === 'object' ? req.body : JSON.parse(String(req.body));
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('JSON body must be an object.');
  }
  return parsed;
}

module.exports = {
  EXPLICIT_ALLOWED_ORIGINS,
  isAllowedOrigin,
  applySecurityHeaders,
  applyCors,
  rejectDisallowedOrigin,
  getClientIp,
  checkRateLimit,
  enforceRateLimit,
  sanitizeHttpUrl,
  stripHeaderCrlf,
  parseJsonBodySafe,
};
