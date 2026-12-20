// backend/api/assessment.js — Live Gemini 25-Question / 45-Minute Proctored Exam, AES-256-GCM Anti-Cheat & Verification API
// Pure CommonJS using ONLY Node built-ins (crypto + global fetch). Zero Firebase SDKs or new npm packages.
const crypto = require('crypto');
const { getCourseQuestions, getFallbackQuestions } = require('../lib/questionBank.js');
const { getSignedDemoCertificate } = require('../lib/demoRecords.js');

const PROJECT_ID = 'grad-guide-org';
const QUESTION_COUNT = 25;
const DURATION_SEC = 2700; // 45 minutes
const EXAM_GRACE_MS = 15000; // 15 seconds network grace for auto-submit at 00:00
const PASS_SCORE = 20; // >= 20/25 (80%)
const GEMINI_TIMEOUT_MS = 18000;
const PRIMARY_GEMINI_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_GEMINI_MODEL = 'gemini-3.5-flash-lite';

const EXPLICIT_ORIGINS = [
  'https://grad-guide-org.web.app',
  'https://grad-guide-org.firebaseapp.com',
  'https://miniproject-chi-eight.vercel.app',
];

function getSecret() {
  return process.env.CERT_SECRET || process.env.OTP_SECRET || process.env.GMAIL_PASS || '';
}

function deriveKey32(secret) {
  return crypto.createHash('sha256').update(String(secret)).digest();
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

/** AES-256-GCM encrypted opaque exam token: iv.tag.ciphertext (base64url) */
function encryptExamToken(payload, secret) {
  const key = deriveKey32(secret);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const plaintext = Buffer.from(JSON.stringify(payload), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('base64url')}.${tag.toString('base64url')}.${encrypted.toString('base64url')}`;
}

function decryptExamToken(token, secret) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const [ivB64, tagB64, ctB64] = parts;
    const iv = Buffer.from(ivB64, 'base64url');
    const tag = Buffer.from(tagB64, 'base64url');
    const ciphertext = Buffer.from(ctB64, 'base64url');
    if (iv.length !== 12 || tag.length !== 16 || ciphertext.length === 0) return null;

    const key = deriveKey32(secret);
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return JSON.parse(decrypted.toString('utf8'));
  } catch {
    return null;
  }
}

function sanitizeCompletedSources(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  const out = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const platform = String(item.platform || '').trim().slice(0, 40);
    const title = String(item.title || '').trim().slice(0, 140);
    const provider = String(item.provider || '').trim().slice(0, 100);
    const url = String(item.url || '').trim().slice(0, 400);
    if (!platform || !title) continue;
    if (url && !/^https?:\/\/\S+$/i.test(url)) continue;
    const dedupeKey = `${platform.toLowerCase()}|${title.toLowerCase()}|${url.toLowerCase()}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    out.push({ platform, title, provider, url });
    if (out.length >= 12) break;
  }
  return out;
}

function computeSourcesHash(sources) {
  return crypto.createHash('sha256').update(JSON.stringify(sources || [])).digest('hex');
}

function computeCertificateSignature(record, secret) {
  const parts = [
    record.certId,
    record.uid,
    record.studentName || record.name || '',
    record.courseId,
    String(record.score),
    String(record.total || QUESTION_COUNT),
    String(record.durationSec),
    String(record.tabStrikes || 0),
    record.projectUrl || '',
    record.issuedAt,
  ];
  // Backward-compatible: include sourcesHash when present on new certificates
  if (record.sourcesHash) {
    parts.push(String(record.sourcesHash));
  }
  return crypto.createHmac('sha256', secret).update(parts.join('|')).digest('hex');
}

function generateCertId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[crypto.randomInt(0, chars.length)];
  }
  return `GG-${new Date().getFullYear()}-${suffix}`;
}

function shuffleArray(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function sanitizeMathText(input) {
  if (typeof input !== 'string') return '';
  let s = input;
  // Unwrap inline $...$ and $$...$$ math blocks
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  s = s.replace(/\$([^$\n]{1,120})\$/g, '$1');
  // Replace common LaTeX commands with crisp plain text / Unicode
  s = s
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\le(?:q)?/g, '≤')
    .replace(/\\ge(?:q)?/g, '≥')
    .replace(/\\ne(?:q)?/g, '≠')
    .replace(/\\to/g, '→')
    .replace(/\\infty/g, '∞')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\Theta/g, 'Θ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\log\s*/g, 'log ')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\mathrm\{([^}]+)\}/g, '$1')
    .replace(/\\left|\\right/g, '')
    .replace(/\\_/g, '_')
    .replace(/\^\{([^}]+)\}/g, '^$1');
  // Remove stray lonely $ wrappers around single identifiers like $n$
  return s.replace(/\s{2,}/g, ' ').trim();
}

function sanitizeQuestionItem(item) {
  if (!item || typeof item !== 'object') return null;
  const prompt = typeof item.prompt === 'string' ? sanitizeMathText(item.prompt) : '';
  if (!prompt || prompt.length < 10) return null;

  if (!Array.isArray(item.options) || item.options.length !== 4) return null;
  const options = item.options.map((o) => sanitizeMathText(String(o ?? '')));
  if (options.some((o) => !o)) return null;
  const unique = new Set(options.map((o) => o.toLowerCase()));
  if (unique.size !== 4) return null;

  const correctIndex = Number(item.correctIndex);
  if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) return null;

  const codeSnippet =
    typeof item.codeSnippet === 'string' && item.codeSnippet.trim()
      ? item.codeSnippet.trim()
      : '';

  const rawDiff = String(item.difficulty || 'medium').trim().toLowerCase();
  const difficulty = rawDiff === 'tough' || rawDiff === 'hard' ? 'tough' : 'medium';

  return { prompt, codeSnippet, options, correctIndex, difficulty };
}

/** Extract all individually valid, deduplicated MCQs from a parsed Gemini array */
function extractValidQuestions(raw) {
  if (!Array.isArray(raw)) return [];
  const seenPrompts = new Set();
  const cleaned = [];
  for (const item of raw) {
    const q = sanitizeQuestionItem(item);
    if (!q) continue;
    const key = q.prompt.toLowerCase().replace(/\s+/g, ' ');
    if (seenPrompts.has(key)) continue;
    seenPrompts.add(key);
    cleaned.push(q);
    if (cleaned.length >= QUESTION_COUNT) break;
  }
  return cleaned;
}

async function callGeminiModel(model, systemPrompt, apiKey) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: systemPrompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.75,
        maxOutputTokens: 8192,
      },
    }),
    signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
  });

  if (!res.ok) {
    const err = new Error(`Gemini ${model} HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  if (!text) {
    throw new Error(`Gemini ${model} returned empty text`);
  }

  const stripped = String(text)
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  let parsed = null;
  try {
    parsed = JSON.parse(stripped);
  } catch {
    const start = stripped.indexOf('[');
    const end = stripped.lastIndexOf(']');
    if (start !== -1 && end > start) {
      parsed = JSON.parse(stripped.slice(start, end + 1));
    } else {
      throw new Error(`Gemini ${model} returned non-JSON output`);
    }
  }
  return extractValidQuestions(parsed);
}

/** Call Gemini REST API using ONLY courseTitle and topics (zero student PII), fast reliable default */
async function generateQuestionsWithGemini(courseTitle, topics) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return [];

  const primaryModel = (process.env.GEMINI_MODEL || PRIMARY_GEMINI_MODEL).trim();
  const safeTitle = String(courseTitle || 'Engineering Course').trim().slice(0, 140);
  const safeTopics = String(topics || 'Core fundamentals, debugging, complexity, and engineering trade-offs').trim().slice(0, 480);

  const systemPrompt = [
    `Generate exactly 25 unique, undergraduate/placement-level multiple-choice questions for the course: "${safeTitle}".`,
    `Key topics covered: ${safeTopics}.`,
    `Prioritize multi-line code output tracing, subtle bug/memory/concurrency traps, edge-case debugging, time/space complexity analysis, and real engineering design trade-offs.`,
    `STRICTLY BAN trivial definition questions or simple fact recall.`,
    `Use plain text / Unicode for all math (e.g., n, W, O(n * W), O(n log n), ≤, ≥, ×) — NEVER output LaTeX or $ dollar signs.`,
    `Keep codeSnippet under 7 short lines (< 65 chars per line) and properly JSON-escape all quotes and newlines (use "" if conceptual).`,
    `Provide exactly 4 distinct, plausible options and one unambiguously correct integer "correctIndex" (0, 1, 2, or 3).`,
    `Respond ONLY with a valid JSON array matching this exact schema:`,
    `[{ "prompt": string, "codeSnippet": string, "options": [string, string, string, string], "correctIndex": 0|1|2|3 }]`,
  ].join('\n');

  try {
    return await callGeminiModel(primaryModel, systemPrompt, apiKey);
  } catch (err) {
    const shouldTryFallback =
      primaryModel !== FALLBACK_GEMINI_MODEL &&
      (err?.status === 429 || err?.status === 404 || err?.status === 503 || err?.name === 'TimeoutError');
    if (shouldTryFallback) {
      console.warn(`Primary Gemini model (${primaryModel}) failed (${err.status || err.name}), falling back to ${FALLBACK_GEMINI_MODEL}`);
      try {
        return await callGeminiModel(FALLBACK_GEMINI_MODEL, systemPrompt, apiKey);
      } catch (fbErr) {
        console.warn(`Fallback Gemini model (${FALLBACK_GEMINI_MODEL}) failed:`, fbErr?.message || fbErr);
        return [];
      }
    }
    console.warn('Gemini generation error:', err?.message || err);
    return [];
  }
}

/** Smart Fallback Blending: keep valid Gemini items and top up to exact 25 from questionBank.js */
function blendQuestionsWithFallback(aiQuestions, pool) {
  const seen = new Set();
  const result = [];

  for (const q of aiQuestions) {
    const key = q.prompt.toLowerCase().replace(/\s+/g, ' ');
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(q);
    if (result.length >= QUESTION_COUNT) break;
  }

  const aiCount = result.length;
  if (result.length < QUESTION_COUNT) {
    const mediumPool = shuffleArray(pool.filter((q) => (q.difficulty || 'medium') === 'medium'));
    const toughPool = shuffleArray(pool.filter((q) => q.difficulty === 'tough'));
    const aiMedium = result.filter((q) => q.difficulty === 'medium').length;
    const aiTough = result.filter((q) => q.difficulty === 'tough').length;

    const needMedium = Math.max(0, 15 - aiMedium);
    const needTough = Math.max(0, 10 - aiTough);

    const orderedBackup = [
      ...mediumPool.slice(0, needMedium),
      ...toughPool.slice(0, needTough),
      ...mediumPool.slice(needMedium),
      ...toughPool.slice(needTough),
    ];

    for (const raw of orderedBackup) {
      if (result.length >= QUESTION_COUNT) break;
      const clean = sanitizeQuestionItem(raw);
      if (!clean) continue;
      const key = clean.prompt.toLowerCase().replace(/\s+/g, ' ');
      if (seen.has(key)) continue;
      seen.add(key);
      result.push(clean);
    }
  }

  const questionSource =
    aiCount >= QUESTION_COUNT ? 'gemini' : aiCount > 0 ? 'blended' : 'fallback';

  return { questions: shuffleArray(result).slice(0, QUESTION_COUNT), questionSource, aiCount };
}

/** Assign q1-q25 IDs, shuffle each question's 4 options, return publicQuestions + answerKey */
function prepareEncryptedExamQuestions(rawQuestions) {
  const publicQuestions = [];
  const answerKey = {};

  rawQuestions.forEach((q, idx) => {
    const qId = `q${idx + 1}`;
    const indexedOpts = q.options.map((text, origIdx) => ({
      text,
      isCorrect: origIdx === q.correctIndex,
    }));
    const shuffled = shuffleArray(indexedOpts);
    const newCorrectIdx = shuffled.findIndex((o) => o.isCorrect);

    answerKey[qId] = newCorrectIdx;
    const pub = {
      id: qId,
      prompt: q.prompt,
      options: shuffled.map((o) => o.text),
    };
    if (q.codeSnippet) {
      pub.codeSnippet = q.codeSnippet;
    }
    publicQuestions.push(pub);
  });

  return { publicQuestions, answerKey };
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
      const courseTitle = String(body.courseTitle || courseId).trim().slice(0, 140);
      const topics = String(body.topics || '').trim().slice(0, 480);
      const courseCompleted = body.courseCompleted === true;
      const completedSources = sanitizeCompletedSources(body.completedSources);

      if (!uid) {
        return res.status(400).json({ error: 'Missing user ID (uid). Please sign in first.' });
      }
      if (!courseId) {
        return res.status(400).json({ error: 'Missing courseId.' });
      }
      if (!courseCompleted || completedSources.length < 1) {
        return res.status(403).json({
          error: 'Course resources must be 100% completed before taking the exam or minting a license.',
        });
      }

      const pool = getFallbackQuestions(courseId, courseTitle);
      let aiQuestions = [];

      if (process.env.GEMINI_API_KEY) {
        try {
          aiQuestions = await generateQuestionsWithGemini(courseTitle, topics);
        } catch (gemErr) {
          console.warn('Gemini start fallback triggered:', gemErr?.message || gemErr);
          aiQuestions = [];
        }
      }

      const safePool = pool.length ? pool : getCourseQuestions('data-structures', courseTitle);
      const { questions: finalQuestions, questionSource } = blendQuestionsWithFallback(aiQuestions, safePool);
      const { publicQuestions, answerKey } = prepareEncryptedExamQuestions(finalQuestions);

      const startedAt = Date.now();
      const expiresAt = startedAt + DURATION_SEC * 1000;

      const examToken = encryptExamToken(
        {
          uid,
          courseId,
          answerKey,
          questionSource,
          total: QUESTION_COUNT,
          startedAt,
          expiresAt,
        },
        secret
      );

      return res.status(200).json({
        examToken,
        startedAt,
        expiresAt,
        durationSec: DURATION_SEC,
        total: QUESTION_COUNT,
        passScore: PASS_SCORE,
        questionSource,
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
      const courseCompleted = body.courseCompleted === true;
      const completedSources = sanitizeCompletedSources(body.completedSources);
      const sourcesHash = computeSourcesHash(completedSources);

      if (!courseCompleted || completedSources.length < 1) {
        return res.status(403).json({
          passed: false,
          reason: 'INCOMPLETE_COURSE',
          error: 'Course resources must be 100% completed before taking the exam or minting a license.',
        });
      }

      const tokenPayload = decryptExamToken(examToken, secret);
      if (!tokenPayload || !tokenPayload.answerKey || !tokenPayload.courseId || !tokenPayload.uid) {
        return res.status(400).json({
          passed: false,
          reason: 'FORGED_TOKEN',
          error: 'Invalid, forged, or expired exam token.',
        });
      }

      const total = Number(tokenPayload.total || Object.keys(tokenPayload.answerKey).length || QUESTION_COUNT);
      const passRequired = total === 25 ? PASS_SCORE : Math.ceil(total * 0.8);
      const now = Date.now();

      if (now > Number(tokenPayload.expiresAt) + EXAM_GRACE_MS) {
        return res.status(400).json({
          passed: false,
          reason: 'TIME_EXPIRED',
          score: 0,
          total,
          percentage: 0,
          message: 'Exam submission arrived past the 45-minute deadline + 15s grace window. Retry after 24 hours.',
        });
      }

      if (tabStrikes >= 2) {
        return res.status(200).json({
          passed: false,
          reason: 'TAB_VIOLATION',
          score: 0,
          total,
          percentage: 0,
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

      const answerKey = tokenPayload.answerKey;
      let score = 0;
      for (const qId of Object.keys(answerKey)) {
        const submitted = Number(answers[qId]);
        if (Number.isInteger(submitted) && submitted === Number(answerKey[qId])) {
          score += 1;
        }
      }
      const percentage = Math.round((score / total) * 100);
      const durationSec = Math.max(
        1,
        Math.min(DURATION_SEC + 15, Math.round((now - Number(tokenPayload.startedAt)) / 1000))
      );

      if (score < passRequired) {
        return res.status(200).json({
          passed: false,
          reason: 'BELOW_PASS_SCORE',
          score,
          total,
          percentage,
          durationSec,
          tabStrikes,
          questionSource: tokenPayload.questionSource || 'fallback',
          message: `You scored ${score}/${total} (${percentage}%). Passing requires at least ${passRequired}/${total} (80%). Please retry after 24 hours.`,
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
        total,
        passed: true,
        durationSec,
        tabStrikes,
        projectUrl: cleanProjectUrl,
        projectVerified: Boolean(cleanProjectUrl),
        completedSources,
        sourcesHash,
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
        total,
        percentage,
        durationSec,
        tabStrikes,
        examFormat: '25 Qs · 45 Min Proctored',
        questionSource: tokenPayload.questionSource || 'fallback',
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

      // Read-only Class-Demo certificates verify GREEN live without touching Firestore
      const demoCert = getSignedDemoCertificate(certId, secret);
      if (demoCert) {
        return res.status(200).json({
          valid: true,
          tampered: false,
          demo: true,
          percentage: Math.round((demoCert.score / demoCert.total) * 100),
          examFormat: '25 Qs · 45 Min Proctored',
          certificate: demoCert,
        });
      }

      const cert = await fetchFirestoreCertificate(certId);
      if (!cert) {
        return res.status(404).json({ valid: false, tampered: false, error: 'Certificate not found.' });
      }

      if (!cert.signature || !cert.issuedAt || !cert.courseId) {
        return res.status(200).json({
          valid: false,
          tampered: true,
          reason: 'INCOMPLETE_OR_UNSIGNED',
          error: 'Certificate is missing cryptographic signature fields.',
          certificate: cert,
        });
      }

      const certScore = Number(cert.score || 0);
      const certTotal = Number(cert.total || QUESTION_COUNT);
      const minScore = certTotal === 25 ? PASS_SCORE : Math.ceil(certTotal * 0.8);
      const hasSources = Array.isArray(cert.completedSources) && cert.completedSources.length > 0;

      if (certScore < minScore || !hasSources) {
        return res.status(200).json({
          valid: false,
          tampered: false,
          reason: 'INCOMPLETE_OR_UNSIGNED',
          error: 'Credential does not meet 100% course completion and passing score requirements.',
          certificate: cert,
        });
      }

      // Verify sourcesHash matches stored completedSources if present (anti-tamper check on sources list)
      if (cert.sourcesHash) {
        const normalized = sanitizeCompletedSources(cert.completedSources || []);
        const expectedSourcesHash = computeSourcesHash(normalized);
        if (!timingSafeMatch(cert.sourcesHash, expectedSourcesHash)) {
          return res.status(200).json({
            valid: false,
            tampered: true,
            reason: 'INCOMPLETE_OR_UNSIGNED',
            error: 'Completed learning sources do not match the signed sourcesHash.',
            certificate: cert,
          });
        }
      }

      const expectedSig = computeCertificateSignature(cert, secret);
      const sigOk = timingSafeMatch(cert.signature, expectedSig);
      const percentage = Math.round((certScore / certTotal) * 100);

      return res.status(200).json({
        valid: sigOk,
        tampered: !sigOk,
        ...(sigOk ? {} : { reason: 'INCOMPLETE_OR_UNSIGNED' }),
        percentage,
        examFormat: '25 Qs · 45 Min Proctored',
        certificate: cert,
      });
    }

    return res.status(400).json({ error: 'Invalid action. Use start, grade, or verify.' });
  } catch (err) {
    console.error('assessment API error:', err);
    return res.status(500).json({ error: 'Assessment server error. Please try again.' });
  }
};
