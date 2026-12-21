// api/send-otp.js — Vercel Serverless Function: Generate & email 6-digit OTP via Gmail SMTP (Nodemailer)
const crypto = require('crypto');
const { checkExistingAccountByEmail } = require('../lib/firebaseLookup.js');

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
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

function signOtpToken({ email, otp, exp }) {
  const secret = process.env.OTP_SECRET || process.env.GMAIL_PASS;
  const payload = Buffer.from(JSON.stringify({ email, exp })).toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(`${email}:${otp}:${exp}`)
    .digest('base64url');
  return `${payload}.${signature}`;
}

function generateOtp() {
  return String(crypto.randomInt(100000, 1000000));
}

function buildEmailHtml({ name, otp }) {
  const safeName = escapeHtml(name || 'Student');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Grad Guide Verification Code</title>
</head>
<body style="margin:0;padding:0;background:#f4f7ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:520px;background:#ffffff;border-radius:20px;border:1px solid #e2e8f0;box-shadow:0 16px 40px rgba(15,23,42,0.08);overflow:hidden;">
          <tr>
            <td style="padding:28px 32px 20px;background:linear-gradient(135deg,#312e81 0%,#4f46e5 60%,#0ea5e9 100%);text-align:center;">
              <div style="font-size:22px;font-weight:800;letter-spacing:0.06em;color:#ffffff;">GRAD GUIDE</div>
              <div style="font-size:12px;letter-spacing:0.18em;color:rgba(255,255,255,0.82);margin-top:4px;">EMAIL VERIFICATION</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 12px;font-size:20px;font-weight:700;color:#0f172a;">Hi ${safeName},</h1>
              <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#475569;">
                Use the 6-digit verification code below to complete your Grad Guide account registration. This code expires in <strong>5 minutes</strong>.
              </p>
              <div style="margin:0 auto 24px;padding:18px 24px;background:#eef2ff;border:1.5px solid #c7d2fe;border-radius:14px;text-align:center;">
                <span style="font-family:'SFMono-Regular',Menlo,Consolas,monospace;font-size:34px;font-weight:800;letter-spacing:0.28em;color:#312e81;">${otp}</span>
              </div>
              <p style="margin:0;font-size:13px;line-height:1.55;color:#64748b;">
                If you didn't request this code, you can safely ignore this email. Never share your verification code with anyone.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#94a3b8;">
              © ${new Date().getFullYear()} Grad Guide · Multi-Platform Learning &amp; Career Huddle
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
    const name = String(body.name || 'Student').trim().slice(0, 80);

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    // Server-side duplicate email guard BEFORE sending any OTP
    try {
      const existing = await checkExistingAccountByEmail(email);
      if (existing && existing.exists) {
        return res.status(409).json({
          code: 'ACCOUNT_EXISTS',
          providers: existing.providers || [],
          error: existing.error || 'An account with this email already exists. Please sign in instead.',
        });
      }
    } catch (lookupErr) {
      console.error('send-otp duplicate check error:', lookupErr);
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_PASS;
    if (!gmailUser || !gmailPass) {
      return res.status(500).json({
        error: 'Email service is not configured on the server. Set GMAIL_USER and GMAIL_PASS in Vercel Environment Variables.',
      });
    }

    let nodemailer;
    try {
      nodemailer = require('nodemailer');
    } catch {
      return res.status(500).json({
        error: 'Server mail dependency (nodemailer) is missing. Redeploy after installing dependencies.',
      });
    }

    const otp = generateOtp();
    const exp = Date.now() + OTP_TTL_MS;
    const token = signOtpToken({ email, otp, exp });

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
      subject: `${otp} is your Grad Guide verification code`,
      text: `Hi ${name},\n\nYour Grad Guide verification code is: ${otp}\n\nThis code expires in 5 minutes.\nIf you did not request this email, please ignore it.\n\n— Grad Guide`,
      html: buildEmailHtml({ name, otp }),
    });

    return res.status(200).json({
      success: true,
      token,
      expiresAt: exp,
      message: `Verification code sent to ${email}.`,
    });
  } catch (err) {
    console.error('send-otp error:', err);
    return res.status(500).json({
      error: 'Failed to send verification email. Verify GMAIL_USER and your 16-character Gmail App Password in Vercel.',
    });
  }
};
