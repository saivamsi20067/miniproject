// backend/api/share.js — Dynamic LinkedIn Open Graph Preview & Redirect API
// Pure CommonJS using ONLY Node built-ins (crypto + global fetch). Zero Firebase SDKs or new npm packages.
const crypto = require('crypto');

const PROJECT_ID = 'grad-guide-org';
const FRONTEND_URL = 'https://grad-guide-org.web.app';
const OG_IMAGE_URL = `${FRONTEND_URL}/og-verified.png`;

function getSecret() {
  return process.env.CERT_SECRET || process.env.OTP_SECRET || process.env.GMAIL_PASS || '';
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function timingSafeMatch(a, b) {
  const bufA = Buffer.from(String(a || ''));
  const bufB = Buffer.from(String(b || ''));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function parseFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) return (val.arrayValue.values || []).map(parseFirestoreValue);
  if ('mapValue' in val) {
    const out = {};
    const fields = val.mapValue.fields || {};
    for (const k of Object.keys(fields)) out[k] = parseFirestoreValue(fields[k]);
    return out;
  }
  return null;
}

function parseFirestoreDoc(doc) {
  if (!doc || !doc.fields) return null;
  const out = {};
  for (const k of Object.keys(doc.fields)) out[k] = parseFirestoreValue(doc.fields[k]);
  return out;
}

async function fetchDoc(collection, id) {
  const url = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/${collection}/${encodeURIComponent(id)}`;
  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Firestore REST error: ${res.status}`);
  return parseFirestoreDoc(await res.json());
}

function verifyCertSignature(cert) {
  const secret = getSecret();
  if (!secret || !cert || !cert.signature || !cert.issuedAt || !cert.courseId) return false;
  const parts = [
    cert.certId,
    cert.uid,
    cert.studentName || cert.name || '',
    cert.courseId,
    String(cert.score),
    String(cert.total || 25),
    String(cert.durationSec),
    String(cert.tabStrikes || 0),
    cert.projectUrl || '',
    cert.issuedAt,
  ];
  if (cert.sourcesHash) {
    parts.push(String(cert.sourcesHash));
  }
  const expected = crypto.createHmac('sha256', secret).update(parts.join('|')).digest('hex');
  return timingSafeMatch(cert.signature, expected);
}

function getUniquePlatforms(sources) {
  if (!Array.isArray(sources)) return [];
  const seen = new Set();
  const out = [];
  for (const s of sources) {
    const p = String(s?.platform || '').trim();
    if (!p || seen.has(p.toLowerCase())) continue;
    seen.add(p.toLowerCase());
    out.push(p);
  }
  return out;
}

function renderOgHtml({ title, description, redirectUrl }) {
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const r = escapeHtml(redirectUrl);
  const safeJsUrl = JSON.stringify(redirectUrl);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t}</title>
  <meta name="description" content="${d}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Grad Guide" />
  <meta property="og:title" content="${t}" />
  <meta property="og:description" content="${d}" />
  <meta property="og:image" content="${OG_IMAGE_URL}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${t}" />
  <meta name="twitter:description" content="${d}" />
  <meta name="twitter:image" content="${OG_IMAGE_URL}" />
  <meta http-equiv="refresh" content="0;url=${r}" />
  <script>window.location.replace(${safeJsUrl});</script>
</head>
<body style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;padding:40px;text-align:center;color:#0f172a;background:#f4f7ff;">
  <p>Redirecting to <a href="${r}">${t}</a>…</p>
</body>
</html>`;
}

module.exports = async function handler(req, res) {
  try {
    if (req.method !== 'GET') {
      return res.status(405).json({ error: 'Method not allowed. Use GET.' });
    }

    const certId = String((req.query && req.query.cert) || '').trim();
    const passportUid = String((req.query && req.query.passport) || '').trim();

    if (certId) {
      if (!/^[A-Za-z0-9_-]{6,64}$/.test(certId)) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.status(200).send(
          renderOgHtml({
            title: 'Grad Guide — Credential Verification',
            description: 'Verify proctored student certificates and skill credentials.',
            redirectUrl: `${FRONTEND_URL}/?verify=${encodeURIComponent(certId)}`,
          })
        );
      }

      const cert = await fetchDoc('certificates', certId);
      const isValid = cert ? verifyCertSignature(cert) : false;

      const platforms = cert ? getUniquePlatforms(cert.completedSources) : [];
      const sourcesSegment = platforms.length ? ` · Sources: ${platforms.slice(0, 4).join(', ')}` : '';
      const total = Number(cert?.total || 25);
      const pct = cert ? Math.round((Number(cert.score || 0) / total) * 100) : 0;
      const title = isValid
        ? `Verified Credential: ${cert.studentName || cert.name} passed ${cert.courseTitle || cert.title} (${cert.score}/${total} · ${pct}%) — Grad Guide`
        : 'Grad Guide — Credential Verification';
      const description = isValid
        ? `Score: ${cert.score}/${total} (${pct}%) · Proctored 60m Exam${sourcesSegment} · ID: ${cert.certId}`
        : 'Open this link to check the cryptographic verification status of this Grad Guide credential.';

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.status(200).send(
        renderOgHtml({
          title,
          description,
          redirectUrl: `${FRONTEND_URL}/?verify=${encodeURIComponent(certId)}`,
        })
      );
    }

    if (passportUid) {
      const passport = await fetchDoc('passports', passportUid);
      const creds = Array.isArray(passport?.certificates) && passport.certificates.length
        ? passport.certificates
        : Array.isArray(passport?.credentials)
        ? passport.credentials
        : [];
      const courseNames = creds
        .map((c) => String(c?.courseTitle || '').split('(')[0].trim())
        .filter(Boolean);
      const shortNames = courseNames.slice(0, 3).map((n) => (n.length > 22 ? n.split(' ').slice(0, 2).join(' ') : n));
      const allSources = creds.flatMap((c) => (Array.isArray(c?.completedSources) ? c.completedSources : []));
      const platforms = getUniquePlatforms(allSources).slice(0, 4);
      const viaText = platforms.length ? ` via ${platforms.join(', ')}` : '';
      const coursesText = shortNames.length ? ` (${shortNames.join(', ')}${courseNames.length > 3 ? ` +${courseNames.length - 3}` : ''})` : '';
      const title = passport?.name
        ? `${passport.name}'s Verified Skill Passport — Grad Guide`
        : 'Grad Guide — Verified Skill Passport';
      const description = passport?.name
        ? `${creds.length} Verified Course${creds.length === 1 ? '' : 's'}${coursesText}${viaText} · ${passport.readinessPct || 0}% Ready`
        : 'Explore verified proctored credentials and projects on Grad Guide.';

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.status(200).send(
        renderOgHtml({
          title,
          description,
          redirectUrl: `${FRONTEND_URL}/?passport=${encodeURIComponent(passportUid)}`,
        })
      );
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(
      renderOgHtml({
        title: 'Grad Guide — Verified Proof-of-Skill Credentials',
        description: 'Curated courses, proctored assessments, and cryptographically signed student certificates.',
        redirectUrl: FRONTEND_URL,
      })
    );
  } catch (err) {
    console.error('share API error:', err);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(
      renderOgHtml({
        title: 'Grad Guide — Verified Credentials',
        description: 'Verify proctored student certificates on Grad Guide.',
        redirectUrl: FRONTEND_URL,
      })
    );
  }
};
