// backend/api/verify-repo.js — Server-Side GitHub Repository Ownership Verification API
// Pure CommonJS using ONLY Node built-in global fetch. Zero Firebase SDKs or new npm packages.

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

function deriveVerificationToken(uid) {
  const clean = String(uid || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 8)
    .toLowerCase();
  return clean ? `grad-guide-verify-${clean}` : '';
}

function parseGitHubRepoUrl(rawUrl) {
  const input = String(rawUrl || '').trim();
  if (!input) return null;
  let parsed;
  try {
    parsed = new URL(input);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  const host = parsed.hostname.toLowerCase();
  if (host !== 'github.com' && host !== 'www.github.com') return null;

  const segments = parsed.pathname.split('/').filter(Boolean);
  if (segments.length < 2) return null;
  const owner = segments[0];
  let repoName = segments[1].replace(/\.git$/i, '');
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(owner)) return null;
  if (!/^[A-Za-z0-9._-]{1,100}$/.test(repoName) || repoName === '.' || repoName === '..') return null;

  return {
    owner,
    repoName,
    canonicalUrl: `https://github.com/${owner}/${repoName}`,
  };
}

function githubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Grad-Guide-Verifier',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

async function ghFetch(url) {
  const res = await fetch(url, {
    headers: githubHeaders(),
    signal: AbortSignal.timeout(12000),
  });
  let json = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }
  return { status: res.status, ok: res.ok, json };
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ verified: false, error: 'Method not allowed. Use POST.' });
    }

    const body = await readJsonBody(req);
    const uid = String(body.uid || '').trim();
    const courseId = String(body.courseId || '').trim();
    const repoUrl = String(body.repoUrl || '').trim();

    if (!uid) {
      return res.status(400).json({ verified: false, error: 'Missing student user ID.' });
    }
    const token = deriveVerificationToken(uid);
    if (!token) {
      return res.status(400).json({ verified: false, error: 'Could not derive verification token for this account.' });
    }

    const parsed = parseGitHubRepoUrl(repoUrl);
    if (!parsed) {
      return res.status(400).json({
        verified: false,
        error: 'Enter a valid GitHub repository URL like https://github.com/username/repo-name.',
      });
    }

    const { owner, repoName, canonicalUrl } = parsed;
    const baseApi = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`;

    // Check 1: Repository exists and is public (HTTP 200)
    const repoResp = await ghFetch(baseApi);
    if (repoResp.status === 404) {
      return res.status(404).json({
        verified: false,
        error: `Repository "${owner}/${repoName}" was not found or is private. Make sure the repository exists and visibility is set to Public.`,
      });
    }
    if (repoResp.status === 403 && repoResp.json && /rate limit/i.test(String(repoResp.json.message || ''))) {
      return res.status(429).json({
        verified: false,
        error: 'GitHub API rate limit reached. Please wait a minute and try again.',
      });
    }
    if (!repoResp.ok || !repoResp.json) {
      return res.status(502).json({
        verified: false,
        error: 'Could not read repository metadata from GitHub right now. Please try again.',
      });
    }

    const repo = repoResp.json;
    if (repo.private === true) {
      return res.status(400).json({
        verified: false,
        error: 'Repository is private. Change visibility to Public on GitHub and retry.',
      });
    }

    // Check 2: Repository is NOT a fork
    if (repo.fork === true) {
      return res.status(400).json({
        verified: false,
        error: 'Forked repositories are not accepted. Please push your own original repository to verify ownership.',
      });
    }

    // Check 3: Repository contains real code (size > 0 and >= 1 language or non-empty source contents)
    const langResp = await ghFetch(`${baseApi}/languages`);
    const languages = langResp.ok && langResp.json && typeof langResp.json === 'object'
      ? Object.keys(langResp.json).slice(0, 6)
      : [];

    let hasSourceFiles = languages.length > 0;
    if (!hasSourceFiles && Number(repo.size || 0) > 0) {
      const contentsResp = await ghFetch(`${baseApi}/contents`);
      if (contentsResp.ok && Array.isArray(contentsResp.json)) {
        hasSourceFiles = contentsResp.json.some((item) => item && item.size > 0);
      }
    }

    if (Number(repo.size || 0) <= 0 || !hasSourceFiles) {
      return res.status(400).json({
        verified: false,
        error: 'Repository appears empty or contains no code files. Push your project source code before verifying.',
      });
    }

    // Check 4: Ownership Proof — token must appear in README.md (base64) or repo description (case-insensitive)
    const tokenLower = token.toLowerCase();
    const descriptionLower = String(repo.description || '').toLowerCase();
    let proofFound = descriptionLower.includes(tokenLower);
    let proofLocation = proofFound ? 'description' : '';

    if (!proofFound) {
      const readmeResp = await ghFetch(`${baseApi}/readme`);
      if (readmeResp.ok && readmeResp.json && typeof readmeResp.json.content === 'string') {
        const cleanB64 = readmeResp.json.content.replace(/\s+/g, '');
        const decoded = Buffer.from(cleanB64, 'base64').toString('utf8').toLowerCase();
        if (decoded.includes(tokenLower)) {
          proofFound = true;
          proofLocation = 'README.md';
        }
      }
    }

    if (!proofFound) {
      return res.status(400).json({
        verified: false,
        error: `Ownership token not found. Add "${token}" anywhere in your repository's README.md or GitHub About description, commit/save it, and click Verify Ownership again.`,
      });
    }

    // Check 5: Return verified payload
    return res.status(200).json({
      verified: true,
      courseId,
      repoUrl: repo.html_url || canonicalUrl,
      owner: (repo.owner && repo.owner.login) || owner,
      repoName: repo.name || repoName,
      defaultBranch: repo.default_branch || 'main',
      languages,
      token,
      proofLocation,
      verifiedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('verify-repo error:', err);
    return res.status(500).json({
      verified: false,
      error: (err && err.name === 'TimeoutError')
        ? 'GitHub verification timed out. Please try again.'
        : 'Unexpected error while verifying repository. Please try again.',
    });
  }
};
