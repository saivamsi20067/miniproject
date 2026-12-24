// api/verify-otp.js — Vercel Serverless Function: Verify stateless HMAC-signed 6-digit OTP
const crypto = require('crypto');
const {
  applyCors,
  rejectDisallowedOrigin,
  getClientIp,
  enforceRateLimit,
  parseJsonBodySafe,
} = require('../lib/security.js');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function timingSafeMatch(a, b) {
  const bufA = Buffer.from(String(a || ''));
  const bufB = Buffer.from(String(b || ''));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

module.exports = async function handler(req, res) {
  applyCors(req, res, 'POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (rejectDisallowedOrigin(req, res)) return;

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    const ip = getClientIp(req);
    if (!enforceRateLimit(req, res, `verify-otp:ip:${ip}`, { limit: 10, windowMs: 10 * 60 * 1000 })) {
      return;
    }

    let body;
    try {
      body = parseJsonBodySafe(req);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }

    const email = String(body.email || '').trim().toLowerCase();
    const otp = String(body.otp || '').trim();
    const token = String(body.token || '').trim();

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Invalid email address.' });
    }
    if (!enforceRateLimit(req, res, `verify-otp:email:${email}`, { limit: 6, windowMs: 10 * 60 * 1000 })) {
      return;
    }
    if (!/^\d{6}$/.test(otp)) {
      return res.status(400).json({ error: 'Enter the 6-digit numeric verification code.' });
    }
    if (!token || !token.includes('.')) {
      return res.status(400).json({ error: 'Missing verification token. Please request a new code.' });
    }

    const secret = process.env.OTP_SECRET || process.env.GMAIL_PASS;
    if (!secret) {
      return res.status(500).json({ error: 'OTP verification secret is not configured on the server.' });
    }

    const [payloadB64, providedSig] = token.split('.');
    let payload;
    try {
      payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    } catch {
      return res.status(400).json({ error: 'Invalid verification token. Please request a new code.' });
    }

    if (!payload || payload.email !== email) {
      return res.status(400).json({ error: 'Email does not match this verification code.' });
    }

    if (typeof payload.exp !== 'number' || Date.now() > payload.exp) {
      return res.status(400).json({ error: 'Verification code has expired. Please click Resend OTP.' });
    }

    const expectedSig = crypto
      .createHmac('sha256', secret)
      .update(`${email}:${otp}:${payload.exp}`)
      .digest('base64url');

    if (!timingSafeMatch(providedSig, expectedSig)) {
      return res.status(400).json({ error: 'Incorrect verification code. Please check your inbox and try again.' });
    }

    return res.status(200).json({
      verified: true,
      email,
      message: 'Email verified successfully.',
    });
  } catch (err) {
    console.error('verify-otp error:', err);
    return res.status(500).json({
      error: 'Unable to verify code right now. Please try again.',
    });
  }
};
