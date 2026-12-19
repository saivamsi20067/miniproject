// backend/api/feedback.js — Bug Report & Course Suggestion Email Alert to Master Admin
// Pure CommonJS using existing nodemailer + GMAIL_USER / GMAIL_PASS env vars. Zero new npm packages.
const nodemailer = require('nodemailer');

const ADMIN_EMAIL = 'thokkestha@gmail.com';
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

function parseJsonBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  return JSON.parse(String(req.body));
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ ok: false, error: 'Use POST.' });
    }

    let body;
    try {
      body = parseJsonBody(req);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON body.' });
    }

    const type = String(body.type || '').trim().toLowerCase();
    const userEmail = String(body.userEmail || 'unknown').trim().slice(0, 200);
    const userName = String(body.userName || 'Student').trim().slice(0, 120);
    const branch = String(body.branch || 'N/A').trim().slice(0, 80);

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_PASS;
    if (!gmailUser || !gmailPass) {
      return res.status(200).json({ ok: true, emailed: false, note: 'Gmail SMTP not configured.' });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: gmailUser, pass: gmailPass },
    });

    if (type === 'bug') {
      const issueArea = String(body.issueArea || 'Other').trim().slice(0, 100);
      const description = String(body.description || '').trim().slice(0, 2000);
      const steps = String(body.steps || '').trim().slice(0, 1000);
      const pageUrl = String(body.pageUrl || '').trim().slice(0, 400);
      const viewport = String(body.viewport || '').trim().slice(0, 80);
      const userAgent = String(body.userAgent || '').trim().slice(0, 300);

      if (!description) {
        return res.status(400).json({ ok: false, error: 'Bug description is required.' });
      }

      const subject = `[Grad Guide Bug] ${issueArea} — ${userName}`;
      const text = [
        `Bug Report from ${userName} (${userEmail})`,
        `Branch: ${branch}`,
        `Issue Area: ${issueArea}`,
        `Description: ${description}`,
        steps ? `Steps to Reproduce: ${steps}` : '',
        pageUrl ? `Page URL: ${pageUrl}` : '',
        viewport ? `Viewport: ${viewport}` : '',
        userAgent ? `User-Agent: ${userAgent}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const html = `
        <div style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:14px;background:#fafafc;">
          <h2 style="margin:0 0 12px;color:#0b0f19;">🐞 New Bug Report — Grad Guide</h2>
          <p style="margin:4px 0;color:#334155;"><strong>Reporter:</strong> ${esc(userName)} (${esc(userEmail)})</p>
          <p style="margin:4px 0;color:#334155;"><strong>Branch:</strong> ${esc(branch)} &nbsp;·&nbsp; <strong>Area:</strong> ${esc(issueArea)}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:14px 0;" />
          <p style="margin:0 0 6px;font-weight:700;color:#0b0f19;">Description</p>
          <p style="margin:0 0 12px;color:#1e293b;white-space:pre-wrap;">${esc(description)}</p>
          ${steps ? `<p style="margin:0 0 6px;font-weight:700;color:#0b0f19;">Steps to Reproduce</p><p style="margin:0 0 12px;color:#1e293b;white-space:pre-wrap;">${esc(steps)}</p>` : ''}
          <div style="font-size:12px;color:#64748b;margin-top:14px;padding-top:10px;border-top:1px solid #e2e8f0;">
            <div>URL: ${esc(pageUrl)}</div>
            <div>Viewport: ${esc(viewport)}</div>
            <div>User-Agent: ${esc(userAgent)}</div>
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: `"Grad Guide Alerts" <${gmailUser}>`,
        to: ADMIN_EMAIL,
        subject,
        text,
        html,
      });
      return res.status(200).json({ ok: true, emailed: true });
    }

    if (type === 'suggestion') {
      const targetBranch = String(body.targetBranch || branch).trim().slice(0, 80);
      const courseTitle = String(body.courseTitle || '').trim().slice(0, 160);
      const platform = String(body.platform || 'Other').trim().slice(0, 80);
      const resourceUrl = String(body.resourceUrl || '').trim().slice(0, 400);
      const note = String(body.note || '').trim().slice(0, 1000);

      if (!courseTitle) {
        return res.status(400).json({ ok: false, error: 'Course title is required.' });
      }

      const subject = `[Grad Guide Course Suggestion] ${courseTitle} (${platform})`;
      const text = [
        `Course Suggestion from ${userName} (${userEmail})`,
        `Target Branch: ${targetBranch}`,
        `Course Title: ${courseTitle}`,
        `Platform: ${platform}`,
        resourceUrl ? `Resource URL: ${resourceUrl}` : '',
        note ? `Note: ${note}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const html = `
        <div style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:14px;background:#fafafc;">
          <h2 style="margin:0 0 12px;color:#0b0f19;">💡 New Course Suggestion — Grad Guide</h2>
          <p style="margin:4px 0;color:#334155;"><strong>Suggested By:</strong> ${esc(userName)} (${esc(userEmail)})</p>
          <p style="margin:4px 0;color:#334155;"><strong>Target Branch:</strong> ${esc(targetBranch)} &nbsp;·&nbsp; <strong>Platform:</strong> ${esc(platform)}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:14px 0;" />
          <p style="margin:0 0 6px;font-weight:700;color:#0b0f19;">Course Title</p>
          <p style="margin:0 0 12px;color:#1e293b;">${esc(courseTitle)}</p>
          ${resourceUrl ? `<p style="margin:0 0 12px;"><strong>Direct URL:</strong> <a href="${esc(resourceUrl)}">${esc(resourceUrl)}</a></p>` : ''}
          ${note ? `<p style="margin:0 0 6px;font-weight:700;color:#0b0f19;">Why it's useful</p><p style="margin:0;color:#1e293b;white-space:pre-wrap;">${esc(note)}</p>` : ''}
        </div>
      `;

      await transporter.sendMail({
        from: `"Grad Guide Alerts" <${gmailUser}>`,
        to: ADMIN_EMAIL,
        subject,
        text,
        html,
      });
      return res.status(200).json({ ok: true, emailed: true });
    }

    return res.status(400).json({ ok: false, error: 'Invalid feedback type. Use bug or suggestion.' });
  } catch (err) {
    console.error('feedback API error:', err);
    return res.status(500).json({ ok: false, error: 'Unable to send email alert.' });
  }
};
