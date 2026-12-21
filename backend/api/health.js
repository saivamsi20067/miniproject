// backend/api/health.js — Lightweight GET health check for Vercel backend-only deployment
const { isFirebaseAdminConfigured } = require('../lib/firebaseLookup.js');

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (origin === 'https://miniproject-chi-eight.vercel.app') return true;
  try {
    const { hostname } = new URL(origin);
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.endsWith('.web.app') ||
      hostname.endsWith('.firebaseapp.com') ||
      hostname.endsWith('.vercel.app')
    ) {
      return true;
    }
    const extra = (process.env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    return extra.includes(origin);
  } catch {
    return false;
  }
}

function setCorsHeaders(req, res) {
  const origin = (req.headers && req.headers.origin) || '';
  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  } else {
    res.setHeader('Access-Control-Allow-Origin', '*');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

module.exports = async function handler(req, res) {
  try {
    setCorsHeaders(req, res);

    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }

    if (req.method !== 'GET') {
      return res.status(405).json({ ok: false, error: 'Method not allowed. Use GET.' });
    }

    const gmailConfigured = Boolean(process.env.GMAIL_USER && process.env.GMAIL_PASS);
    const geminiConfigured = Boolean(process.env.GEMINI_API_KEY);
    const certSigningConfigured = Boolean(process.env.CERT_SECRET || process.env.OTP_SECRET);
    const firebaseAdminConfigured = isFirebaseAdminConfigured();

    return res.status(200).json({
      ok: true,
      service: 'Grad Guide API',
      gmailConfigured,
      geminiConfigured,
      certSigningConfigured,
      firebaseAdminConfigured,
    });
  } catch (err) {
    console.error('health error:', err);
    return res.status(500).json({ ok: false, error: 'Health check failed.' });
  }
};
