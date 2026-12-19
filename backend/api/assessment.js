// backend/api/assessment.js — Unified Proctored Exam, Anti-Cheat Grading & Cryptographic Verification API
// Pure CommonJS using ONLY Node built-ins (crypto + global fetch). Zero Firebase SDKs or new npm packages.
const crypto = require('crypto');
const { getCourseQuestions } = require('../lib/questionBank.js');

const PROJECT_ID = 'grad-guide-org';
const EXAM_DURATION_SEC = 480; // 8 minutes
const EXAM_GRACE_MS = 10000; // 10 seconds network grace
const PASS_SCORE = 8; // >= 8/10 (80%)
const TOTAL_QUESTIONS = 10;

const EXPLICIT_ORIGINS = [
  'https://grad-guide-org.web.app',
  'https://grad-guide-org.firebaseapp.com',
  'https://miniproject-chi-eight.vercel.app',
];

function getSecret() {
  return process.env.CERT_SECRET || process.env.OTP_SECRET || process.env.GMAIL_PASS || '';
}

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
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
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

function signExamToken(payload, secret) {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyExamToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  if (!timingSafeMatch(sig, expected)) return null;
  try {
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

function computeCertificateSignature(record, secret) {
  const canonical = [
    record.certId,
    record.uid,
    record.studentName || record.name || '',
    record.courseId,
    String(record.score),
    String(record.total || TOTAL_QUESTIONS),
    String(record.durationSec),
    String(record.tabStrikes || 0),
    record.projectUrl || '',
    record.issuedAt,
  ].join('|');
  return crypto.createHmac('sha256', secret).update(canonical).digest('hex');
}

function generateCertId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[crypto.randomInt(0, chars.length)];
  }
  return `GG-${new Date().getFullYear()}-${suffix}`;
}

function pickRandomQuestions(pool, count) {
  const copy = pool.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, count);
}

function parseFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    return (val.arrayValue.values || []).map(parseFirestoreValue);
  }
  if ('mapValue' in val) {
    const out = {};
    const fields = val.mapValue.fields || {};
    for (const k of Object.keys(fields)) {
      out[k] = parseFirestoreValue(fields[k]);
    }
    return out;
  }
  return null;
}

function parseFirestoreDoc(doc) {
  if (!doc || !doc.fields) return null;
  const out = {};
  for (const k of Object.keys(doc.fields)) {
    out[k] = parseFirestoreValue(doc.fields[k]);
  }
  return out;
}

async function fetchFirestoreCertificate(certId) {
  const url = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/certificates/${encodeURIComponent(certId)}`;
  const res = await fetch(url, { method: 'GET' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Firestore REST error: ${res.status}`);
  const data = await res.json();
  return parseFirestoreDoc(data);
}

async function verifyGitHubRepo(rawUrl) {
  const url = String(rawUrl || '').trim();
  if (!url) return { ok: true, cleanUrl: '' };

  const match = url.match(/^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git|\/)?$/);
  if (!match) {
    return { ok: false, error: 'GitHub repo URL must match https://github.com/<owner>/<repo>.' };
  }

  const owner = match[1];
  const repo = match[2];
  const cleanUrl = `https://github.com/${owner}/${repo}`;

  try {
    const ghRes = await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`, {
      headers: {
        'User-Agent': 'GradGuide-Verifier',
        Accept: 'application/vnd.github+json',
      },
    });
    if (ghRes.status === 404) {
      return { ok: false, error: 'GitHub repository not found or is private. Make sure the repo is public.' };
    }
    if (!ghRes.ok) {
      return { ok: false, error: `Could not verify GitHub repository (HTTP ${ghRes.status}).` };
    }
    const meta = await ghRes.json();
    if (meta.fork === true) {
      return { ok: false, error: 'Forked repositories are not accepted. Submit your own original GitHub project.' };
    }
    if (!meta.size || meta.size <= 0) {
      return { ok: false, error: 'Submitted GitHub repository appears empty. Push your code before submitting.' };
    }
    return { ok: true, cleanUrl };
  } catch {
    return { ok: false, error: 'Unable to reach GitHub to verify your repository right now.' };
  }
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    const action = String((req.query && req.query.action) || '').trim().toLowerCase();
    const secret = getSecret();

    if (!secret) {
      return res.status(500).json({ error: 'Server signing secret is not configured. Set CERT_SECRET or OTP_SECRET in Vercel.' });
    }

    // ---------------------------------------------------------
    // 1. POST /api/assessment?action=start
    // ---------------------------------------------------------
    if (action === 'start') {
      if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Use POST for action=start.' });
      }
      let body;
      try {
        body = parseJsonBody(req);
      } catch {
        return res.status(400).json({ error: 'Invalid JSON request body.' });
      }

      const uid = String(body.uid || '').trim();
      const courseId = String(body.courseId || '').trim();
      if (!uid) {
        return res.status(400).json({ error: 'Missing user ID (uid). Please sign in first.' });
      }
      const pool = getCourseQuestions(courseId);
      if (pool.length < TOTAL_QUESTIONS) {
        return res.status(404).json({ error: `No assessment bank found for course "${courseId}".` });
      }

      const chosen = pickRandomQuestions(pool, TOTAL_QUESTIONS);
      const questionIds = chosen.map((q) => q.id);
      const startedAt = Date.now();
      const expiresAt = startedAt + EXAM_DURATION_SEC * 1000;

      const examToken = signExamToken({ uid, courseId, questionIds, startedAt, expiresAt }, secret);
      const publicQuestions = chosen.map(({ correctIndex, ...safe }) => safe);

      return res.status(200).json({
        examToken,
        startedAt,
        expiresAt,
        durationSec: EXAM_DURATION_SEC,
        questions: publicQuestions,
      });
    }

    // ---------------------------------------------------------
    // 2. POST /api/assessment?action=grade
    // ---------------------------------------------------------
    if (action === 'grade') {
      if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Use POST for action=grade.' });
      }
      let body;
      try {
        body = parseJsonBody(req);
      } catch {
        return res.status(400).json({ error: 'Invalid JSON request body.' });
      }

      const examToken = String(body.examToken || '').trim();
      const studentName = String(body.studentName || 'Student').trim().slice(0, 120);
      const branch = String(body.branch || 'General').trim().slice(0, 100);
      const year = String(body.year || 'Student').trim().slice(0, 80);
      const designation = String(body.designation || 'College Student').trim().slice(0, 80);
      const courseTitle = String(body.courseTitle || '').trim().slice(0, 180);
      const answers = body.answers && typeof body.answers === 'object' ? body.answers : {};
      const tabStrikes = Math.max(0, Math.min(10, Number(body.tabStrikes || 0)));
      const rawProjectUrl = String(body.projectUrl || '').trim();

      const tokenPayload = verifyExamToken(examToken, secret);
      if (!tokenPayload) {
        return res.status(400).json({ passed: false, reason: 'FORGED_TOKEN', error: 'Invalid or tampered exam token.' });
      }

      const now = Date.now();
      if (now > tokenPayload.expiresAt + EXAM_GRACE_MS) {
        return res.status(400).json({
          passed: false,
          reason: 'TIME_EXPIRED',
          score: 0,
          total: TOTAL_QUESTIONS,
          message: 'Exam time limit expired. You can retry after the 24-hour cooldown.',
        });
      }

      if (tabStrikes >= 2) {
        return res.status(200).json({
          passed: false,
          reason: 'TAB_VIOLATION',
          score: 0,
          total: TOTAL_QUESTIONS,
          tabStrikes,
          message: 'Exam terminated due to switching tabs/windows twice. A 24-hour retry cooldown applies.',
        });
      }

      let cleanProjectUrl = '';
      if (rawProjectUrl) {
        const ghCheck = await verifyGitHubRepo(rawProjectUrl);
        if (!ghCheck.ok) {
          return res.status(400).json({
            passed: false,
            reason: 'INVALID_REPO',
            error: ghCheck.error,
          });
        }
        cleanProjectUrl = ghCheck.cleanUrl;
      }

      const pool = getCourseQuestions(tokenPayload.courseId);
      const byId = new Map(pool.map((q) => [q.id, q]));
      let score = 0;
      for (const qId of tokenPayload.questionIds) {
        const q = byId.get(qId);
        if (!q) continue;
        const submitted = Number(answers[qId]);
        if (Number.isInteger(submitted) && submitted === q.correctIndex) {
          score += 1;
        }
      }

      const durationSec = Math.max(1, Math.min(EXAM_DURATION_SEC + 15, Math.round((now - tokenPayload.startedAt) / 1000)));
      if (score < PASS_SCORE) {
        return res.status(200).json({
          passed: false,
          reason: 'BELOW_PASS_SCORE',
          score,
          total: TOTAL_QUESTIONS,
          durationSec,
          tabStrikes,
          message: `You scored ${score}/${TOTAL_QUESTIONS}. Passing requires at least ${PASS_SCORE}/${TOTAL_QUESTIONS} (80%). Please retry after 24 hours.`,
        });
      }

      const certId = generateCertId();
      const issuedDate = new Date(now);
      const issuedAt = issuedDate.toISOString();
      const formattedDate = issuedDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

      const certificateRecord = {
        certId,
        uid: tokenPayload.uid,
        name: studentName,
        studentName,
        designation,
        branch,
        year,
        courseId: tokenPayload.courseId,
        courseTitle: courseTitle || tokenPayload.courseId,
        title: courseTitle || tokenPayload.courseId,
        courses: [courseTitle || tokenPayload.courseId],
        score,
        total: TOTAL_QUESTIONS,
        durationSec,
        tabStrikes,
        projectUrl: cleanProjectUrl,
        progress: 100,
        issuedAt,
        date: formattedDate,
        dateIso: issuedAt,
        issueYear: issuedDate.getFullYear(),
        issueMonth: issuedDate.getMonth() + 1,
      };
      certificateRecord.signature = computeCertificateSignature(certificateRecord, secret);

      return res.status(200).json({
        passed: true,
        score,
        total: TOTAL_QUESTIONS,
        durationSec,
        tabStrikes,
        certificateRecord,
      });
    }

    // ---------------------------------------------------------
    // 3. GET /api/assessment?action=verify&cert=<certId>
    // ---------------------------------------------------------
    if (action === 'verify') {
      if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Use GET for action=verify.' });
      }
      const certId = String((req.query && req.query.cert) || '').trim();
      if (!/^[A-Za-z0-9_-]{6,64}$/.test(certId)) {
        return res.status(400).json({ valid: false, tampered: false, error: 'Invalid Credential ID format.' });
      }

      const cert = await fetchFirestoreCertificate(certId);
      if (!cert) {
        return res.status(404).json({ valid: false, tampered: false, error: 'Certificate not found.' });
      }

      if (!cert.signature || !cert.issuedAt || !cert.courseId) {
        return res.status(200).json({
          valid: false,
          tampered: true,
          error: 'Certificate is missing cryptographic signature fields.',
          certificate: cert,
        });
      }

      const expectedSig = computeCertificateSignature(cert, secret);
      const sigOk = timingSafeMatch(cert.signature, expectedSig);

      return res.status(200).json({
        valid: sigOk,
        tampered: !sigOk,
        certificate: cert,
      });
    }

    return res.status(400).json({ error: 'Invalid action. Use start, grade, or verify.' });
  } catch (err) {
    console.error('assessment API error:', err);
    return res.status(500).json({ error: 'Assessment server error. Please try again.' });
  }
};
