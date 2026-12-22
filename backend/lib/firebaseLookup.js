// backend/lib/firebaseLookup.js — Zero-dependency Firebase Auth + Firestore duplicate-email lookup
// Pure CommonJS using ONLY Node built-in crypto + global fetch. ZERO new npm packages.
const crypto = require('crypto');

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'grad-guide-org';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const SCOPES = [
  'https://www.googleapis.com/auth/identitytoolkit',
  'https://www.googleapis.com/auth/datastore',
].join(' ');

let cachedToken = null;
let cachedTokenExpMs = 0;

function loadServiceAccount() {
  const rawJson = process.env.FIREBASE_SERVICE_ACCOUNT || process.env.GOOGLE_SERVICE_ACCOUNT_JSON || '';
  if (rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (parsed && parsed.client_email && parsed.private_key) {
        return {
          clientEmail: String(parsed.client_email).trim(),
          privateKey: String(parsed.private_key).replace(/\\n/g, '\n'),
          projectId: String(parsed.project_id || PROJECT_ID).trim(),
        };
      }
    } catch (err) {
      console.error('Invalid FIREBASE_SERVICE_ACCOUNT JSON:', err.message);
    }
  }

  const clientEmail = String(process.env.FIREBASE_CLIENT_EMAIL || '').trim();
  const privateKeyRaw = String(process.env.FIREBASE_PRIVATE_KEY || '').trim();
  if (clientEmail && privateKeyRaw) {
    return {
      clientEmail,
      privateKey: privateKeyRaw.replace(/\\n/g, '\n'),
      projectId: PROJECT_ID,
    };
  }

  return null;
}

function isFirebaseAdminConfigured() {
  return Boolean(loadServiceAccount());
}

function base64UrlJson(obj) {
  return Buffer.from(JSON.stringify(obj)).toString('base64url');
}

async function getGoogleAccessToken(sa) {
  if (cachedToken && Date.now() < cachedTokenExpMs - 5 * 60 * 1000) {
    return cachedToken;
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const header = base64UrlJson({ alg: 'RS256', typ: 'JWT' });
  const claimSet = base64UrlJson({
    iss: sa.clientEmail,
    scope: SCOPES,
    aud: TOKEN_URL,
    iat: nowSec,
    exp: nowSec + 3600,
  });
  const unsigned = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  signer.end();
  const signature = signer.sign(sa.privateKey, 'base64url');
  const assertion = `${unsigned}.${signature}`;

  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion,
  });

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`OAuth token exchange failed (${res.status}): ${errText.slice(0, 120)}`);
  }

  const data = await res.json();
  cachedToken = data.access_token;
  cachedTokenExpMs = Date.now() + Number(data.expires_in || 3600) * 1000;
  return cachedToken;
}

async function lookupFirebaseAuthByEmail(sa, accessToken, email) {
  const url = `https://identitytoolkit.googleapis.com/v1/projects/${encodeURIComponent(sa.projectId)}/accounts:lookup`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email: [email] }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const data = await res.json().catch(() => null);
  const users = Array.isArray(data?.users) ? data.users : [];
  if (!users.length) return null;
  const userRecord = users[0];
  const providerInfos = Array.isArray(userRecord.providerUserInfo) ? userRecord.providerUserInfo : [];
  const providers = [...new Set(providerInfos.map((p) => p && p.providerId).filter(Boolean))];
  return { uid: userRecord.localId || '', providers };
}

async function lookupFirestoreUserByEmail(sa, accessToken, email) {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(sa.projectId)}/databases/(default)/documents:runQuery`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'users' }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'email' },
            op: 'EQUAL',
            value: { stringValue: email },
          },
        },
        limit: 1,
      },
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const rows = await res.json().catch(() => []);
  if (!Array.isArray(rows)) return null;
  const found = rows.find((r) => r && r.document && r.document.name);
  return found ? { documentName: found.document.name } : null;
}

/**
 * Checks whether an email already belongs to an existing Grad Guide account
 * in Firebase Auth (primary) or Cloud Firestore `users` (secondary orphaned-profile guard).
 */
async function checkExistingAccountByEmail(rawEmail) {
  const email = String(rawEmail || '').trim().toLowerCase();
  if (!email) return { exists: false, checked: false, providers: [] };

  const sa = loadServiceAccount();
  if (!sa) {
    return {
      exists: false,
      checked: false,
      providers: [],
      reason: 'service_account_missing',
    };
  }

  const accessToken = await getGoogleAccessToken(sa);

  // 1. Primary check: Firebase Auth (equivalent of admin.auth().getUserByEmail(email))
  const authMatch = await lookupFirebaseAuthByEmail(sa, accessToken, email);
  if (authMatch) {
    const providers = authMatch.providers || [];
    const googleOnly = providers.length === 1 && providers[0] === 'google.com';
    return {
      exists: true,
      checked: true,
      source: 'auth',
      code: 'ACCOUNT_EXISTS',
      providers,
      error: googleOnly
        ? 'This email is already registered with Google. Please use Sign in with Google.'
        : 'An account with this email already exists. Please sign in instead.',
    };
  }

  // 2. Secondary guard: Firestore `users` collection (where('email', '==', email).limit(1))
  const fsMatch = await lookupFirestoreUserByEmail(sa, accessToken, email);
  if (fsMatch) {
    return {
      exists: true,
      checked: true,
      source: 'firestore',
      code: 'ACCOUNT_EXISTS',
      providers: [],
      error: 'An account with this email already exists. Please sign in instead.',
    };
  }

  return { exists: false, checked: true, providers: [] };
}

/**
 * Generates a real Firebase PASSWORD_RESET oobCode using the Identity Toolkit Admin REST API
 * (zero-dependency equivalent of admin.auth().generatePasswordResetLink).
 */
async function generatePasswordResetOobCode(rawEmail, continueUrl = 'https://grad-guide-org.web.app') {
  const email = String(rawEmail || '').trim().toLowerCase();
  const sa = loadServiceAccount();
  if (!sa) {
    return { ok: false, fallbackToClient: true, error: 'Service account not configured.' };
  }

  const accessToken = await getGoogleAccessToken(sa);
  const url = `https://identitytoolkit.googleapis.com/v1/projects/${encodeURIComponent(sa.projectId)}/accounts:sendOobCode`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      requestType: 'PASSWORD_RESET',
      email,
      continueUrl,
      returnOobLink: true,
    }),
    signal: AbortSignal.timeout(10000),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok || !data || !data.oobLink) {
    const msg = data?.error?.message || `Failed to generate reset link (${res.status}).`;
    throw new Error(msg);
  }

  const parsed = new URL(data.oobLink);
  const oobCode = parsed.searchParams.get('oobCode') || '';
  if (!oobCode) {
    throw new Error('Firebase reset link did not include an oobCode.');
  }

  return { ok: true, oobCode, rawLink: data.oobLink };
}

module.exports = {
  isFirebaseAdminConfigured,
  loadServiceAccount,
  getGoogleAccessToken,
  lookupFirebaseAuthByEmail,
  checkExistingAccountByEmail,
  generatePasswordResetOobCode,
};
