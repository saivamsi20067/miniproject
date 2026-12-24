// backend/api/share.js — Bot-Aware Dynamic LinkedIn Open Graph Preview & 302 Redirect API
// Pure CommonJS using ONLY Node built-ins (crypto + global fetch). Zero Firebase SDKs or new npm packages.
const crypto = require('crypto');
const { getSignedDemoCertificate, getSignedDemoPassport } = require('../lib/demoRecords.js');
const { applySecurityHeaders } = require('../lib/security.js');

const PROJECT_ID = 'grad-guide-org';
const FRONTEND_URL = 'https://grad-guide-org.web.app';
const VERCEL_ORIGIN = 'https://miniproject-chi-eight.vercel.app';
const OG_IMAGE_URL = `${FRONTEND_URL}/og-verified.png`;
const BOT_REGEX = /LinkedInBot|Twitterbot|facebookexternalhit|Slackbot|WhatsApp|Discordbot/i;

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
    const key = `${platform.toLowerCase()}|${title.toLowerCase()}|${url.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ platform, title, provider, url });
    if (out.length >= 12) break;
  }
  return out;
}

function verifyCertEligibilityAndSignature(cert) {
  const secret = getSecret();
  if (!secret || !cert || !cert.signature || !cert.issuedAt || !cert.courseId) return false;
  if (String(cert.signature).length !== 64) return false;

  const total = Number(cert.total || 25);
  const score = Number(cert.score || 0);
  const minPass = total === 25 ? 20 : Math.ceil(total * 0.8);
  if (score < minPass) return false;

  const sources = sanitizeCompletedSources(cert.completedSources);
  if (!sources.length) return false;

  if (cert.sourcesHash) {
    const expectedHash = crypto.createHash('sha256').update(JSON.stringify(sources)).digest('hex');
    if (!timingSafeMatch(cert.sourcesHash, expectedHash)) return false;
  }

  const parts = [
    cert.certId,
    cert.uid,
    cert.studentName || cert.name || '',
    cert.courseId,
    String(cert.score),
    String(total),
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

/** Pure crawler Open Graph HTML: NO meta refresh and NO JS redirect! */
function renderBotOgHtml({ title, description, ogUrl }) {
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const u = escapeHtml(ogUrl);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t}</title>
  <meta name="description" content="${d}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Grad Guide" />
  <meta property="og:url" content="${u}" />
  <meta property="og:title" content="${t}" />
  <meta property="og:description" content="${d}" />
  <meta property="og:image" content="${OG_IMAGE_URL}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${t}" />
  <meta name="twitter:description" content="${d}" />
  <meta name="twitter:image" content="${OG_IMAGE_URL}" />
</head>
<body>
  <h1>${t}</h1>
  <p>${d}</p>
</body>
</html>`;
}

function redirectHuman(res, locationUrl) {
  res.writeHead(302, { Location: locationUrl, 'Cache-Control': 'no-store' });
  res.end();
}

module.exports = async function handler(req, res) {
  applySecurityHeaders(res, { cacheControl: '' });
  try {
    if (req.method !== 'GET') {
      return res.status(405).json({ error: 'Method not allowed. Use GET.' });
    }

    const ua = (req.headers && req.headers['user-agent']) || '';
    const isBot = BOT_REGEX.test(ua);
    const certId = String((req.query && req.query.cert) || '').trim();
    const passportUid = String((req.query && req.query.passport) || '').trim();

    if (certId) {
      const targetUrl = `${FRONTEND_URL}/?verify=${encodeURIComponent(certId)}`;
      const selfOgUrl = `${VERCEL_ORIGIN}/api/share?cert=${encodeURIComponent(certId)}`;

      if (!isBot) {
        return redirectHuman(res, targetUrl);
      }

      if (!/^[A-Za-z0-9_-]{6,64}$/.test(certId)) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.status(200).send(
          renderBotOgHtml({
            title: 'Unverified / Incomplete Record — Grad Guide',
            description: 'This credential ID is invalid or incomplete.',
            ogUrl: selfOgUrl,
          })
        );
      }

      const secret = getSecret();
      const cert = getSignedDemoCertificate(certId, secret) || (await fetchDoc('certificates', certId));
      const isValid = cert ? verifyCertEligibilityAndSignature(cert) : false;

      if (!isValid) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.status(200).send(
          renderBotOgHtml({
            title: 'Unverified / Incomplete Record — Grad Guide',
            description: 'This credential failed cryptographic verification or did not meet 100% completion requirements.',
            ogUrl: selfOgUrl,
          })
        );
      }

      const platforms = getUniquePlatforms(cert.completedSources);
      const sourcesSegment = platforms.length ? ` · Sources: ${platforms.slice(0, 4).join(', ')}` : '';
      const total = Number(cert.total || 25);
      const pct = Math.round((Number(cert.score || 0) / total) * 100);

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.status(200).send(
        renderBotOgHtml({
          title: `Verified Credential: ${cert.studentName || cert.name} passed ${cert.courseTitle || cert.title} (${cert.score}/${total} · ${pct}%) — Grad Guide`,
          description: `Score: ${cert.score}/${total} (${pct}%) · 45m Proctored Exam${sourcesSegment} · ID: ${cert.certId}`,
          ogUrl: selfOgUrl,
        })
      );
    }

    if (passportUid) {
      const targetUrl = `${FRONTEND_URL}/?passport=${encodeURIComponent(passportUid)}`;
      const selfOgUrl = `${VERCEL_ORIGIN}/api/share?passport=${encodeURIComponent(passportUid)}`;

      if (!isBot) {
        return redirectHuman(res, targetUrl);
      }

      const secret = getSecret();
      const demoPassport = getSignedDemoPassport(passportUid, secret);
      if (demoPassport) {
        const allSources = demoPassport.certificates.flatMap((c) => c.completedSources || []);
        const platforms = getUniquePlatforms(allSources).slice(0, 4);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=300');
        return res.status(200).send(
          renderBotOgHtml({
            title: `${demoPassport.name}'s Verified Skill Passport — Grad Guide`,
            description: `${demoPassport.certificates.length} Verified Courses (C Programming, DSA, Full-Stack Web) via ${platforms.join(', ')} · ${demoPassport.readinessPct}% Ready`,
            ogUrl: selfOgUrl,
          })
        );
      }

      const passport = await fetchDoc('passports', passportUid);
      const listed = Array.isArray(passport?.certificates) && passport.certificates.length
        ? passport.certificates
        : Array.isArray(passport?.credentials)
        ? passport.credentials
        : [];

      if (!passport || listed.length < 1) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.status(200).send(
          renderBotOgHtml({
            title: 'Unverified / Incomplete Record — Grad Guide',
            description: 'No completed, proctored credentials are registered on this Skill Passport.',
            ogUrl: selfOgUrl,
          })
        );
      }

      // Verify each listed certificate's certId against Firestore + HMAC signature
      const verifiedCerts = (
        await Promise.all(
          listed.slice(0, 12).map(async (item) => {
            const cid = String(item?.certId || '').trim();
            if (!/^[A-Za-z0-9_-]{6,64}$/.test(cid)) return null;
            try {
              const doc = await fetchDoc('certificates', cid);
              return doc && verifyCertEligibilityAndSignature(doc) ? doc : null;
            } catch {
              return null;
            }
          })
        )
      ).filter(Boolean);

      if (verifiedCerts.length < 1) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.status(200).send(
          renderBotOgHtml({
            title: 'Unverified / Incomplete Record — Grad Guide',
            description: 'No cryptographically verified certificates matched this Skill Passport.',
            ogUrl: selfOgUrl,
          })
        );
      }

      const courseNames = verifiedCerts.map((c) => String(c.courseTitle || c.title || '').split('(')[0].trim()).filter(Boolean);
      const shortNames = courseNames.slice(0, 3).map((n) => (n.length > 22 ? n.split(' ').slice(0, 2).join(' ') : n));
      const allSources = verifiedCerts.flatMap((c) => (Array.isArray(c.completedSources) ? c.completedSources : []));
      const platforms = getUniquePlatforms(allSources).slice(0, 4);
      const viaText = platforms.length ? ` via ${platforms.join(', ')}` : '';
      const coursesText = shortNames.length ? ` (${shortNames.join(', ')}${courseNames.length > 3 ? ` +${courseNames.length - 3}` : ''})` : '';

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.status(200).send(
        renderBotOgHtml({
          title: `${passport.name}'s Verified Skill Passport — Grad Guide`,
          description: `${verifiedCerts.length} Verified Course${verifiedCerts.length === 1 ? '' : 's'}${coursesText}${viaText} · ${passport.readinessPct || 0}% Ready`,
          ogUrl: selfOgUrl,
        })
      );
    }

    if (!isBot) {
      return redirectHuman(res, FRONTEND_URL);
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(
      renderBotOgHtml({
        title: 'Grad Guide — Verified Engineering Credentials',
        description: 'Curated courses, 25-question proctored assessments, and cryptographically signed student certificates.',
        ogUrl: `${VERCEL_ORIGIN}/api/share`,
      })
    );
  } catch (err) {
    console.error('share API error:', err);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(
      renderBotOgHtml({
        title: 'Unverified / Incomplete Record — Grad Guide',
        description: 'Unable to verify this credential preview at the moment.',
        ogUrl: `${VERCEL_ORIGIN}/api/share`,
      })
    );
  }
};
