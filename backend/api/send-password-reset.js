// backend/api/send-password-reset.js — Branded Grad Guide Password Reset HTML Email API
// Pure CommonJS using ONLY Node built-ins + existing nodemailer. ZERO new npm packages.
const crypto = require('crypto');
const {
  isFirebaseAdminConfigured,
  loadServiceAccount,
  getGoogleAccessToken,
  lookupFirebaseAuthByEmail,
  generatePasswordResetOobCode,
} = require('../lib/firebaseLookup.js');

const RESET_TTL_MS = 5 * 60 * 1000; // 5 minutes
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FRONTEND_ORIGIN = 'https://grad-guide-org.web.app';
const EXPLICIT_ORIGINS = [
  'https://grad-guide-org.web.app',
  'https://grad-guide-org.firebaseapp.com',
  'https://miniproject-chi-eight.vercel.app',
];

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

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseJsonBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  return JSON.parse(String(req.body));
}

function getResetSigningSecret() {
  return process.env.CERT_SECRET || process.env.OTP_SECRET || process.env.GMAIL_PASS || '';
}

function signResetWindow(oobCode, exp) {
  const secret = getResetSigningSecret();
  return crypto
    .createHmac('sha256', secret)
    .update(`gg-reset:${oobCode}:${exp}`)
    .digest('base64url');
}

function timingSafeMatch(a, b) {
  const bufA = Buffer.from(String(a || ''));
  const bufB = Buffer.from(String(b || ''));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function buildResetEmailHtml({ email, resetUrl }) {
  const safeEmail = escapeHtml(email);
  const safeUrl = escapeHtml(resetUrl);
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>Reset your Grad Guide password</title>
</head>
<body style="margin:0;padding:0;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F1F5F9;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:520px;width:100%;background-color:#FFFFFF;border-radius:16px;border:1px solid #E2E8F0;overflow:hidden;box-shadow:0 12px 32px rgba(15,23,42,0.08);">
          <!-- Subtle indigo-blue top accent bar -->
          <tr>
            <td style="height:4px;line-height:4px;font-size:4px;background-color:#2563EB;">&nbsp;</td>
          </tr>
          <!-- Header -->
          <tr>
            <td style="padding:28px 32px 16px 32px;background-color:#FFFFFF;border-bottom:1px solid #F1F5F9;">
              <span style="font-size:20px;font-weight:800;letter-spacing:-0.03em;color:#0F172A;">Grad Guide</span>
              <span style="display:inline-block;margin-left:8px;padding:3px 9px;border-radius:9999px;background-color:#EFF6FF;color:#1D4ED8;font-size:11px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;vertical-align:middle;">Account Security</span>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:28px 32px 32px 32px;background-color:#FFFFFF;">
              <h1 style="margin:0 0 12px 0;font-size:22px;font-weight:700;letter-spacing:-0.02em;line-height:1.25;color:#0F172A;">Reset your password</h1>
              <p style="margin:0 0 18px 0;font-size:15px;line-height:1.6;color:#334155;">
                We received a request to reset the password for your Grad Guide account associated with:
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 24px 0;">
                <tr>
                  <td style="padding:10px 14px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;font-size:14px;font-weight:600;color:#0F172A;word-break:break-all;">
                    ${safeEmail}
                  </td>
                </tr>
              </table>
              <!-- Prominent CTA button -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 26px 0;">
                <tr>
                  <td align="center" style="border-radius:10px;background-color:#0F172A;">
                    <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:14px 28px;border-radius:10px;background-color:#0F172A;color:#FFFFFF;font-size:15px;font-weight:600;line-height:1.2;text-decoration:none;">Reset Password &rarr;</a>
                  </td>
                </tr>
              </table>
              <!-- Fallback link box -->
              <p style="margin:0 0 8px 0;font-size:12px;font-weight:600;color:#64748B;">
                Button not working? Copy and paste this link into your browser:
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 24px 0;">
                <tr>
                  <td style="padding:11px 13px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;font-size:12px;line-height:1.45;color:#475569;word-break:break-all;">
                    <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="color:#2563EB;text-decoration:underline;">${safeUrl}</a>
                  </td>
                </tr>
              </table>
              <!-- Security footer copy -->
              <p style="margin:0;padding-top:18px;border-top:1px solid #E2E8F0;font-size:13px;line-height:1.55;color:#64748B;">
                This link expires in <strong>5 minutes</strong>. If you didn't request this, you can safely ignore this email.
              </p>
            </td>
          </tr>
          <!-- Bottom bar -->
          <tr>
            <td style="padding:16px 32px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;text-align:center;font-size:12px;color:#64748B;">
              &copy; ${year} Grad Guide &middot; Verified Engineering Credentials
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed. Use POST.' });
  }

  try {
    let body;
    try {
      body = parseJsonBody(req);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
    }

    // Enforce server-signed 5-minute reset window on portal load & submit
    if (body.action === 'verify-window') {
      const oobCode = String(body.oobCode || '').trim();
      const expNum = Number(body.exp);
      const sig = String(body.sig || '').trim();
      const secret = getResetSigningSecret();

      if (!secret) {
        return res.status(500).json({ ok: false, error: 'Reset verification secret is not configured.' });
      }
      if (!oobCode || !Number.isFinite(expNum) || expNum <= 0 || !sig) {
        return res.status(410).json({
          ok: false,
          expired: true,
          error: 'This password reset link has expired. Reset links are valid for 5 minutes.',
        });
      }

      const expectedSig = signResetWindow(oobCode, expNum);
      if (!timingSafeMatch(sig, expectedSig)) {
        return res.status(400).json({
          ok: false,
          expired: true,
          error: 'This password reset link is invalid or has been modified.',
        });
      }

      if (Date.now() > expNum) {
        return res.status(410).json({
          ok: false,
          expired: true,
          error: 'This password reset link has expired. Reset links are valid for 5 minutes.',
        });
      }

      return res.status(200).json({ ok: true, expiresAt: expNum });
    }

    const email = String(body.email || '').trim().toLowerCase();
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    }

    // Graceful fallback if FIREBASE_SERVICE_ACCOUNT is unavailable in dev
    if (!isFirebaseAdminConfigured()) {
      return res.status(200).json({ ok: false, fallbackToClient: true });
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_PASS;
    if (!gmailUser || !gmailPass) {
      return res.status(200).json({ ok: false, fallbackToClient: true });
    }

    const sa = loadServiceAccount();
    const accessToken = await getGoogleAccessToken(sa);
    const authMatch = await lookupFirebaseAuthByEmail(sa, accessToken, email);

    if (!authMatch) {
      return res.status(404).json({
        ok: false,
        code: 'USER_NOT_FOUND',
        error: 'No account found with this email address. Please check the spelling or create an account.',
      });
    }

    const providers = Array.isArray(authMatch.providers) ? authMatch.providers : [];
    const hasGoogle = providers.includes('google.com');
    const hasPassword = providers.includes('password');
    if (hasGoogle && !hasPassword) {
      return res.status(400).json({
        ok: false,
        code: 'GOOGLE_ONLY',
        error: "This account uses Google Sign-In. Please click 'Sign in with Google' instead.",
      });
    }

    const oob = await generatePasswordResetOobCode(email, FRONTEND_ORIGIN);
    if (!oob.ok || !oob.oobCode) {
      return res.status(200).json({ ok: false, fallbackToClient: true });
    }

    const exp = Date.now() + RESET_TTL_MS;
    const sig = signResetWindow(oob.oobCode, exp);
    const resetUrl = `${FRONTEND_ORIGIN}/?mode=resetPassword&oobCode=${encodeURIComponent(oob.oobCode)}&exp=${exp}&sig=${encodeURIComponent(sig)}`;

    let nodemailer;
    try {
      nodemailer = require('nodemailer');
    } catch {
      return res.status(200).json({ ok: false, fallbackToClient: true });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: `"Grad Guide" <${gmailUser}>`,
      to: email,
      subject: 'Reset your Grad Guide password',
      text: [
        'Reset your Grad Guide password',
        '',
        `We received a request to reset the password for your Grad Guide account (${email}).`,
        '',
        `Reset your password here: ${resetUrl}`,
        '',
        "This link expires in 5 minutes. If you didn't request this, you can safely ignore this email.",
        '',
        '— Grad Guide',
      ].join('\n'),
      html: buildResetEmailHtml({ email, resetUrl }),
    });

    return res.status(200).json({
      ok: true,
      email,
      expiresAt: exp,
      message: `Password reset link sent to ${email}.`,
    });
  } catch (err) {
    console.error('send-password-reset error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Unable to send password reset email right now. Please try again shortly.',
    });
  }
};
