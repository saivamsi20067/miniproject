// api/verify-otp.js — Vercel Serverless Function: Verify stateless HMAC-signed 6-digit OTP
const crypto = require('crypto');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EXPLICIT_ORIGINS = ['https://miniproject-chi-eight.vercel.app'];

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (EXPLICIT_ORIGINS.includes(origin)) return true;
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
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Max-Age', '86400');
}

function parseJsonBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  return JSON.parse(String(req.body));
}

function timingSafeMatch(a, b) {
  const bufA = Buffer.from(String(a || ''));
  const bufB = Buffer.from(String(b || ''));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    let body;
    try {
      body = parseJsonBody(req);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }

    const email = String(body.email || '').trim().toLowerCase();
    const otp = String(body.otp || '').trim();
    const token = String(body.token || '').trim();

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Invalid email address.' });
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
