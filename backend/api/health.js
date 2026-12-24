// backend/api/health.js — Lightweight GET health check for Vercel backend-only deployment
const { applyCors, rejectDisallowedOrigin, getClientIp, enforceRateLimit } = require('../lib/security.js');

module.exports = async function handler(req, res) {
  try {
    applyCors(req, res, 'GET, OPTIONS');

    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }
    if (rejectDisallowedOrigin(req, res)) return;

    if (req.method !== 'GET') {
      return res.status(405).json({ ok: false, error: 'Method not allowed. Use GET.' });
    }

    const ip = getClientIp(req);
    if (!enforceRateLimit(req, res, `health:${ip}`, { limit: 60, windowMs: 60 * 1000 })) {
      return;
    }

    return res.status(200).json({
      ok: true,
      service: 'Grad Guide API',
    });
  } catch (err) {
    console.error('health error:', err);
    return res.status(500).json({ ok: false, error: 'Health check failed.' });
  }
};
