/**
 * Grad Guide — Production Auth, Email OTP & Cloud Firestore Sync Service
 *
 * 1. Set API_BASE_URL to your deployed Vercel backend URL (hosts /api/send-otp & /api/verify-otp).
 * 2. Paste your Firebase Web App config into firebaseConfig below.
 */

import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  verifyPasswordResetCode,
  confirmPasswordReset,
  signOut,
  onAuthStateChanged,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  addDoc,
  deleteDoc,
  deleteField,
  onSnapshot,
  collection,
  query,
  where,
  orderBy,
  getDocs,
  serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';

export const ADMIN_EMAIL = 'thokkesta@gmail.com';
export function isAdminEmail(email) {
  return String(email || '').trim().toLowerCase() === ADMIN_EMAIL;
}

// Single clear constant — live Vercel backend URL hosting /api/send-otp, /api/verify-otp & /api/health
export const API_BASE_URL = 'https://miniproject-chi-eight.vercel.app';

// Firebase Web App config (project: grad-guide-org)
export const firebaseConfig = {
  apiKey: 'AIzaSyBZNZKYhN5JGsvviqnRxZLe16Gq5nmcBxo',
  authDomain: 'grad-guide-org.firebaseapp.com',
  projectId: 'grad-guide-org',
  storageBucket: 'grad-guide-org.firebasestorage.app',
  messagingSenderId: '369409611518',
  appId: '1:369409611518:web:423963a241d1d5507137af',
  measurementId: 'G-4CX7T4PGFX',
};

export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.projectId &&
      !firebaseConfig.apiKey.startsWith('YOUR_') &&
      !firebaseConfig.projectId.startsWith('YOUR_')
  );
}

let firebaseApp = null;
let auth = null;
let db = null;

if (isFirebaseConfigured()) {
  try {
    firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    auth = getAuth(firebaseApp);
    setPersistence(auth, browserLocalPersistence).catch(() => {});
    db = getFirestore(firebaseApp);
  } catch (err) {
    console.error('Firebase initialization failed:', err);
  }
}

export function getFirebaseHandles() {
  return { app: firebaseApp, auth, db, configured: Boolean(auth && db) };
}

function assertFirebaseReady() {
  if (!auth || !db) {
    throw new Error(
      'Firebase is not configured yet. Paste your firebaseConfig object into src/authService.js to enable accounts and cloud sync.'
    );
  }
}

export const PASSWORD_RULES = [
  { id: 'length', label: 'At least 8 characters', test: (pw) => pw.length >= 8 },
  { id: 'upper', label: 'One uppercase letter (A–Z)', test: (pw) => /[A-Z]/.test(pw) },
  { id: 'lower', label: 'One lowercase letter (a–z)', test: (pw) => /[a-z]/.test(pw) },
  { id: 'number', label: 'One number (0–9)', test: (pw) => /[0-9]/.test(pw) },
  { id: 'special', label: 'One special character (!@#$%...)', test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function evaluatePassword(password = '') {
  const results = PASSWORD_RULES.map((rule) => ({
    ...rule,
    passed: rule.test(password),
  }));
  return {
    results,
    allPassed: results.every((r) => r.passed),
  };
}

export function validateEmail(email = '') {
  return EMAIL_REGEX.test(email.trim());
}

/** Validate DOB string (YYYY-MM-DD): valid calendar date, not future, age 13..80 inclusive */
export function validateDob(dobStr = '') {
  const clean = String(dobStr || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
    return { valid: false, error: 'Please select a valid Date of Birth.' };
  }
  const [y, m, d] = clean.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
    return { valid: false, error: 'Please enter a real calendar date.' };
  }
  const today = new Date();
  const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (dt > todayMid) {
    return { valid: false, error: 'Date of Birth cannot be in the future.' };
  }
  let age = today.getFullYear() - y;
  const monthDiff = today.getMonth() - (m - 1);
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) {
    age -= 1;
  }
  if (age < 13 || age > 80) {
    return { valid: false, error: 'Please enter a valid student Date of Birth (age 13–80).' };
  }
  return { valid: true, dob: clean, age };
}

/** Format YYYY-MM-DD cleanly (e.g., Sep 14, 2008) */
export function formatDobDisplay(dobStr = '') {
  const clean = String(dobStr || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(clean)) return 'Not set';
  const [y, m, d] = clean.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (Number.isNaN(dt.getTime())) return 'Not set';
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export async function updateAuthDisplayName(newName) {
  if (!auth?.currentUser) return false;
  const clean = String(newName || '').trim();
  if (!clean) return false;
  await updateProfile(auth.currentUser, { displayName: clean });
  return true;
}

function mapFirebaseAuthError(err) {
  const code = err?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists (possibly from an earlier sign-up). Please sign in instead to access or complete your profile.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password is too weak. Please satisfy all 5 password requirements.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection and try again.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in popup was closed before completing.';
    case 'auth/popup-blocked':
      return 'Popup was blocked by your browser. Please allow popups for this site and try again.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for Google Sign-In. Add it in Firebase Console → Authentication → Settings → Authorized domains.';
    default:
      return err?.message || 'Authentication failed. Please try again.';
  }
}

/** Normalize Firestore users/{uid} document into app user object */
export function normalizeUserProfile(uid, data = {}, fallbackUser = null) {
  const selectedCourses = Array.isArray(data.selectedCourses)
    ? data.selectedCourses
    : Array.isArray(data.selectedCourseIds)
    ? data.selectedCourseIds
    : [];

  let completedMap = {};
  if (data.completedResources && typeof data.completedResources === 'object' && !Array.isArray(data.completedResources)) {
    completedMap = { ...data.completedResources };
  } else if (Array.isArray(data.completedResourceIds)) {
    data.completedResourceIds.forEach((id) => {
      completedMap[id] = true;
    });
  }

  const completedResourceIds = Object.keys(completedMap).filter((k) => Boolean(completedMap[k]));

  return {
    uid,
    name: data.name || fallbackUser?.displayName || 'Grad Guide Learner',
    email: data.email || fallbackUser?.email || '',
    dob: typeof data.dob === 'string' ? data.dob : '',
    designation: data.designation || 'student',
    branch: data.branch || 'cse',
    year: data.year || 'year1',
    targetRole: data.targetRole || '',
    photoDataUrl: data.photoDataUrl || '',
    activeSessionId: typeof data.activeSessionId === 'string' ? data.activeSessionId : '',
    termsAccepted: Boolean(data.termsAccepted),
    termsVersion: typeof data.termsVersion === 'string' ? data.termsVersion : '',
    termsAcceptedAt: typeof data.termsAcceptedAt === 'string' ? data.termsAcceptedAt : '',
    verifiedRepos: data.verifiedRepos && typeof data.verifiedRepos === 'object' && !Array.isArray(data.verifiedRepos) ? { ...data.verifiedRepos } : {},
    onboardingComplete: true,
    profileConfirmed: data.profileConfirmed !== false,
    selectedCourses,
    selectedCourseIds: selectedCourses,
    completedResources: completedMap,
    completedResourceIds,
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null,
  };
}

/** Convert array of completed resource IDs into Firestore map { [id]: true } */
export function arrayToCompletedMap(ids = []) {
  const map = {};
  ids.forEach((id) => {
    if (id) map[id] = true;
  });
  return map;
}

/* ==================================
   Vercel Gmail SMTP OTP Endpoints
   ================================== */
export async function sendEmailOtp({ email, name }) {
  const normalizedEmail = (email || '').trim().toLowerCase();
  const cleanName = (name || 'Student').trim();

  if (!validateEmail(normalizedEmail)) {
    throw new Error('Please enter a valid email address.');
  }

  const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/api/send-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: normalizedEmail, name: cleanName }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Failed to send verification code. Please try again.');
    err.status = res.status;
    err.code = data.code || (res.status === 409 ? 'ACCOUNT_EXISTS' : '');
    err.providers = Array.isArray(data.providers) ? data.providers : [];
    throw err;
  }
  return data; // { success, token, expiresAt, message }
}

export async function verifyEmailOtp({ email, otp, token }) {
  const normalizedEmail = (email || '').trim().toLowerCase();
  const cleanOtp = String(otp || '').trim();

  if (!/^\d{6}$/.test(cleanOtp)) {
    throw new Error('Please enter the 6-digit verification code sent to your email.');
  }

  const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/api/verify-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: normalizedEmail, otp: cleanOtp, token }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.verified) {
    throw new Error(data.error || 'Invalid or expired verification code.');
  }
  return data; // { verified: true, email, message }
}

/* ==================================
   Firebase Auth + Firestore Profile
   ================================== */
export function subscribeAuthState(callback) {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, async (fbUser) => {
    if (!fbUser) {
      callback(null);
      return;
    }
    try {
      const profile = await fetchUserProfile(fbUser.uid, fbUser);
      callback(profile);
    } catch {
      callback(normalizeUserProfile(fbUser.uid, {}, fbUser));
    }
  });
}

export async function fetchUserProfile(uid, fallbackUser = null) {
  assertFirebaseReady();
  const ref = doc(db, 'users', uid);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    return { ...normalizeUserProfile(uid, snap.data(), fallbackUser), profileExists: true };
  }
  return { ...normalizeUserProfile(uid, {}, fallbackUser), profileExists: false };
}

export function subscribeUserProfile(uid, callback) {
  if (!db || !uid) return () => {};
  const ref = doc(db, 'users', uid);
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        callback(normalizeUserProfile(uid, snap.data()));
      }
    },
    (err) => {
      console.error('Profile sync error:', err);
    }
  );
}

export async function signInWithGoogle() {
  assertFirebaseReady();
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(auth, provider);
    const fbUser = cred.user;
    const uid = fbUser.uid;
    const ref = doc(db, 'users', uid);
    const snap = await getDoc(ref);

    // Existing account: NEVER overwrite users/{uid} or trigger new-user onboarding
    if (snap.exists()) {
      return {
        ...normalizeUserProfile(uid, snap.data(), fbUser),
        profileExists: true,
        isExistingAccount: true,
        isNewUser: false,
      };
    }

    // Brand-new Google user: return pending profile in-memory; write ONLY after Complete Your Profile + Terms
    return {
      ...normalizeUserProfile(
        uid,
        {
          name: fbUser.displayName || (fbUser.email || 'Learner').split('@')[0],
          email: (fbUser.email || '').toLowerCase(),
          photoDataUrl: '',
          dob: '',
          designation: 'student',
          branch: 'cse',
          year: 'year1',
          selectedCourses: [],
          completedResources: {},
          onboardingComplete: false,
        },
        fbUser
      ),
      profileExists: false,
      isExistingAccount: false,
      isNewUser: true,
    };
  } catch (err) {
    throw new Error(mapFirebaseAuthError(err));
  }
}

export async function createNewUserProfileDoc({
  uid,
  name,
  email,
  dob = '',
  designation = 'student',
  branch = 'cse',
  year = 'year1',
  photoDataUrl = '',
  termsAccepted = true,
  termsVersion = '2026-12',
  termsAcceptedAt = new Date().toISOString(),
  profileConfirmed = true,
}) {
  assertFirebaseReady();
  const ref = doc(db, 'users', uid);
  const existing = await getDoc(ref);
  if (existing.exists()) {
    // Safety guard: never overwrite an already-created profile
    return { ...normalizeUserProfile(uid, existing.data()), profileExists: true, isExistingAccount: true };
  }
  if (auth?.currentUser?.uid === uid) {
    try {
      await auth.currentUser.getIdToken(true);
    } catch {}
  }
  const docPayload = {
    uid,
    name: String(name || 'Learner').trim(),
    email: String(email || '').trim().toLowerCase(),
    dob: String(dob || '').trim(),
    designation: designation || 'student',
    branch: branch || 'cse',
    year: year || 'year1',
    photoDataUrl: String(photoDataUrl || ''),
    selectedCourses: [],
    completedResources: {},
    termsAccepted: Boolean(termsAccepted),
    termsVersion: String(termsVersion || '2026-12'),
    termsAcceptedAt: String(termsAcceptedAt || new Date().toISOString()),
    onboardingComplete: true,
    profileConfirmed: Boolean(profileConfirmed),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  await setDoc(ref, docPayload);
  return { ...normalizeUserProfile(uid, docPayload), profileExists: true, isExistingAccount: false };
}

export async function signInAccount({ email, password }) {
  assertFirebaseReady();
  const normalizedEmail = (email || '').trim().toLowerCase();

  if (!validateEmail(normalizedEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!password) {
    throw new Error('Please enter your password.');
  }

  try {
    const cred = await signInWithEmailAndPassword(auth, normalizedEmail, password);
    return await fetchUserProfile(cred.user.uid, cred.user);
  } catch (err) {
    throw new Error(mapFirebaseAuthError(err));
  }
}

export async function completeSignUpWithFirebase({
  name,
  email,
  password,
  dob,
  designation,
  branch,
  year,
  termsAccepted = true,
  termsVersion = '2026-12',
  termsAcceptedAt = new Date().toISOString(),
  profileConfirmed = false,
}) {
  assertFirebaseReady();
  const cleanName = (name || '').trim();
  const normalizedEmail = (email || '').trim().toLowerCase();

  try {
    const cred = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
    const uid = cred.user.uid;

    try {
      await updateProfile(cred.user, { displayName: cleanName });
    } catch {}

    // Ensure the fresh Auth ID token is attached before the first Firestore write
    await cred.user.getIdToken(true);

    const docPayload = {
      uid,
      name: cleanName,
      email: normalizedEmail,
      dob: String(dob || '').trim(),
      designation: designation || 'student',
      branch: branch || 'cse',
      year: year || 'year1',
      selectedCourses: [],
      completedResources: {},
      termsAccepted: Boolean(termsAccepted),
      termsVersion: String(termsVersion || '2026-12'),
      termsAcceptedAt: String(termsAcceptedAt || new Date().toISOString()),
      onboardingComplete: true,
      profileConfirmed: Boolean(profileConfirmed),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(doc(db, 'users', uid), docPayload);
    return { ...normalizeUserProfile(uid, docPayload, cred.user), profileExists: true };
  } catch (err) {
    const mapped = new Error(mapFirebaseAuthError(err));
    if (err?.code === 'auth/email-already-in-use') {
      mapped.code = 'ACCOUNT_EXISTS';
    }
    throw mapped;
  }
}

export async function requestPasswordReset({ email }) {
  assertFirebaseReady();
  const normalizedEmail = (email || '').trim().toLowerCase();

  if (!validateEmail(normalizedEmail)) {
    throw new Error('Please enter a valid email address.');
  }

  // Primary: Branded Grad Guide HTML email via Vercel Nodemailer endpoint
  try {
    const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/api/send-password-reset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: normalizedEmail }),
    });
    const data = await res.json().catch(() => ({}));

    if (res.ok && data.ok) {
      return {
        sent: true,
        email: normalizedEmail,
        message: `Password reset link sent to ${normalizedEmail}. Don't see it? Please check your Spam or Junk folder.`,
      };
    }

    if (!data.fallbackToClient) {
      throw new Error(data.error || 'Unable to send password reset email right now.');
    }
  } catch (apiErr) {
    // Only fall back to default Firebase email if the API explicitly asked or is unreachable
    if (apiErr?.message && /Google Sign-In|No account found|valid email/i.test(apiErr.message)) {
      throw apiErr;
    }
  }

  try {
    await sendPasswordResetEmail(auth, normalizedEmail);
    return {
      sent: true,
      email: normalizedEmail,
      message: `Password reset link sent to ${normalizedEmail}. Don't see it? Please check your Spam or Junk folder.`,
    };
  } catch (err) {
    throw new Error(mapFirebaseAuthError(err));
  }
}

export async function verifyResetLinkWindow({ oobCode, exp, sig }) {
  const code = String(oobCode || '').trim();
  const expNum = Number(exp);
  const sigStr = String(sig || '').trim();
  if (!code || !Number.isFinite(expNum) || expNum <= 0 || !sigStr) {
    throw new Error('This password reset link has expired. Reset links are valid for 5 minutes.');
  }
  if (Date.now() > expNum) {
    throw new Error('This password reset link has expired. Reset links are valid for 5 minutes.');
  }
  const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/api/send-password-reset`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'verify-window', oobCode: code, exp: expNum, sig: sigStr }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'This password reset link has expired. Reset links are valid for 5 minutes.');
  }
  return { ok: true, expiresAt: data.expiresAt || expNum };
}

export async function verifyResetPasswordCode(oobCode) {
  assertFirebaseReady();
  const code = String(oobCode || '').trim();
  if (!code) {
    throw new Error('This password reset link is invalid or incomplete.');
  }
  try {
    return await verifyPasswordResetCode(auth, code);
  } catch (err) {
    const c = err?.code || '';
    if (c === 'auth/expired-action-code') {
      throw new Error('This password reset link has expired. Reset links stay valid for 5 minutes.');
    }
    if (c === 'auth/invalid-action-code') {
      throw new Error('This password reset link is invalid or has already been used.');
    }
    throw new Error(mapFirebaseAuthError(err));
  }
}

export async function applyPasswordReset(oobCode, newPassword) {
  assertFirebaseReady();
  try {
    await confirmPasswordReset(auth, String(oobCode || '').trim(), String(newPassword || ''));
    return true;
  } catch (err) {
    const c = err?.code || '';
    if (c === 'auth/expired-action-code') {
      throw new Error('This password reset link expired before saving. Please request a new reset link.');
    }
    if (c === 'auth/invalid-action-code') {
      throw new Error('This password reset link is invalid or was already used.');
    }
    throw new Error(mapFirebaseAuthError(err));
  }
}

export async function saveUserProfilePatch(uid, patch) {
  if (!db || !uid) return null;
  const ref = doc(db, 'users', uid);
  const cleanPatch = { updatedAt: serverTimestamp() };

  if (patch.name !== undefined) cleanPatch.name = patch.name;
  if (patch.dob !== undefined) cleanPatch.dob = String(patch.dob || '').trim();
  if (patch.designation !== undefined) cleanPatch.designation = patch.designation;
  if (patch.branch !== undefined) cleanPatch.branch = patch.branch;
  if (patch.year !== undefined) cleanPatch.year = patch.year;
  if (patch.targetRole !== undefined) cleanPatch.targetRole = patch.targetRole;
  if (patch.photoDataUrl !== undefined) {
    cleanPatch.photoDataUrl = patch.photoDataUrl ? patch.photoDataUrl : deleteField();
  }
  if (patch.onboardingComplete !== undefined) cleanPatch.onboardingComplete = Boolean(patch.onboardingComplete);
  if (patch.profileConfirmed !== undefined) cleanPatch.profileConfirmed = Boolean(patch.profileConfirmed);
  if (patch.termsAccepted !== undefined) cleanPatch.termsAccepted = Boolean(patch.termsAccepted);
  if (patch.termsVersion !== undefined) cleanPatch.termsVersion = String(patch.termsVersion || '2026-12');
  if (patch.termsAcceptedAt !== undefined) cleanPatch.termsAcceptedAt = String(patch.termsAcceptedAt || new Date().toISOString());
  if (patch.selectedCourses !== undefined) cleanPatch.selectedCourses = patch.selectedCourses;
  if (patch.completedResources !== undefined) cleanPatch.completedResources = patch.completedResources;

  try {
    await updateDoc(ref, cleanPatch);
  } catch {
    await setDoc(ref, { uid, ...cleanPatch }, { merge: true });
  }
  return true;
}

const SESSION_ID_KEY = 'gg_session_id';
let sessionWriteInFlight = false;

export function generateSessionId() {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
  } catch {}
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function getLocalSessionId() {
  try {
    return localStorage.getItem(SESSION_ID_KEY) || '';
  } catch {
    return '';
  }
}

export function setLocalSessionId(sessionId) {
  try {
    if (sessionId) localStorage.setItem(SESSION_ID_KEY, sessionId);
    else localStorage.removeItem(SESSION_ID_KEY);
  } catch {}
}

export function clearLocalSessionId() {
  setLocalSessionId('');
}

export function isClaimingSession() {
  return sessionWriteInFlight;
}

export async function claimActiveSession(uid) {
  if (!db || !uid) return '';
  const sessionId = generateSessionId();
  setLocalSessionId(sessionId);
  sessionWriteInFlight = true;
  try {
    await setDoc(
      doc(db, 'users', uid),
      {
        activeSessionId: sessionId,
        activeSessionUpdatedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return sessionId;
  } catch (err) {
    console.error('Failed to claim active session:', err);
    return sessionId;
  } finally {
    setTimeout(() => { sessionWriteInFlight = false; }, 1200);
  }
}

export async function signOutAccount() {
  clearLocalSessionId();
  if (!auth) return;
  await signOut(auth);
}

/* ==================================
   Cloud Firestore Public Certificates
   ================================== */
export async function saveCertificateToFirestore(record) {
  if (!db || !auth?.currentUser) return false;
  const uid = auth.currentUser.uid;
  const ref = doc(db, 'certificates', record.certId);
  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      return true; // Immutable once written
    }
    await setDoc(ref, {
      certId: record.certId,
      uid,
      name: record.name,
      designation: record.designation,
      branch: record.branch,
      year: record.year,
      title: record.title,
      courses: Array.isArray(record.courses) ? record.courses : [],
      date: record.date,
      issueYear: record.issueYear,
      issueMonth: record.issueMonth,
      progress: 100,
      completedAt: serverTimestamp(),
    });
    return true;
  } catch (err) {
    console.error('Certificate Firestore save error:', err);
    return false;
  }
}

export async function fetchCertificateFromFirestore(certId) {
  if (!db || !certId) return null;
  try {
    const ref = doc(db, 'certificates', certId);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      ...data,
      date:
        data.date ||
        (data.completedAt?.toDate
          ? data.completedAt.toDate().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })
          : ''),
    };
  } catch (err) {
    console.error('Certificate Firestore lookup error:', err);
    return null;
  }
}

/* ==================================
   Proctored Assessment, Cooldowns, Signed Certs & Skill Passport
   ================================== */
export async function startProctoredExam({ uid, courseId, courseTitle, topics, courseCompleted, completedSources }) {
  const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/api/assessment?action=start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uid, courseId, courseTitle, topics, courseCompleted, completedSources }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Unable to start verified assessment.');
  }
  return data; // { examToken, startedAt, expiresAt, durationSec, questionSource, questions }
}

export async function submitProctoredExam(payload) {
  const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/api/assessment?action=grade`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok && data.error) {
    throw new Error(data.error);
  }
  return data;
}

export async function verifyCertificateCrypto(certId) {
  const res = await fetch(
    `${API_BASE_URL.replace(/\/$/, '')}/api/assessment?action=verify&cert=${encodeURIComponent(certId)}`,
    { method: 'GET', cache: 'no-store' }
  );
  const data = await res.json().catch(() => ({}));
  if (res.status === 404) {
    return { valid: false, tampered: false, notFound: true, error: data.error || 'Certificate not found.' };
  }
  return data; // { valid, tampered, certificate, error }
}

export async function saveSignedCertificateToFirestore(record) {
  if (!db || !auth?.currentUser || !record?.certId) return false;
  const ref = doc(db, 'certificates', record.certId);
  const docData = {
    certId: record.certId,
    uid: auth.currentUser.uid,
    name: record.name || record.studentName,
    studentName: record.studentName || record.name,
    designation: record.designation || 'College Student',
    branch: record.branch || 'General',
    year: record.year || 'Student',
    courseId: record.courseId,
    courseTitle: record.courseTitle || record.title,
    title: record.title || record.courseTitle,
    courses: Array.isArray(record.courses) ? record.courses : [record.courseTitle || record.title],
    score: Number(record.score),
    total: Number(record.total || 25),
    passed: true,
    durationSec: Number(record.durationSec || 0),
    tabStrikes: Number(record.tabStrikes || 0),
    projectUrl: String(record.projectUrl || ''),
    projectVerified: Boolean(record.projectVerified || record.projectUrl),
    signature: record.signature,
    issuedAt: record.issuedAt,
    progress: 100,
    date: record.date,
    dateIso: record.dateIso || record.issuedAt,
    issueYear: Number(record.issueYear),
    issueMonth: Number(record.issueMonth),
    completedAt: serverTimestamp(),
  };
  if (Array.isArray(record.completedSources)) {
    docData.completedSources = record.completedSources.slice(0, 12);
  }
  if (record.sourcesHash) {
    docData.sourcesHash = String(record.sourcesHash);
  }
  // Kept strictly OUTSIDE HMAC-SHA256 signature so existing certs remain 100% compatible
  if (record.studentPhotoDataUrl && typeof record.studentPhotoDataUrl === 'string' && record.studentPhotoDataUrl.length <= 150000) {
    docData.studentPhotoDataUrl = record.studentPhotoDataUrl;
  }
  await setDoc(ref, docData);
  return true;
}

export async function fetchUserCertificates(uid) {
  if (!db || !uid) return [];
  try {
    const q = query(collection(db, 'certificates'), where('uid', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data());
  } catch (err) {
    console.error('fetchUserCertificates error:', err);
    return [];
  }
}

export async function fetchExamCooldown(uid, courseId) {
  if (!db || !uid || !courseId) return null;
  try {
    const ref = doc(db, 'examCooldowns', `${uid}_${courseId}`);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    return snap.data();
  } catch {
    return null;
  }
}

export async function setExamCooldown(uid, courseId, unlockAt, reason = 'RETRY_COOLDOWN') {
  if (!db || !uid || !courseId) return false;
  try {
    const ref = doc(db, 'examCooldowns', `${uid}_${courseId}`);
    await setDoc(ref, {
      courseId,
      unlockAt: Number(unlockAt),
      reason: String(reason).slice(0, 200),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (err) {
    console.error('setExamCooldown error:', err);
    return false;
  }
}

export async function upsertUserPassport(uid, payload) {
  if (!db || !uid) return false;
  try {
    const ref = doc(db, 'passports', uid);
    const certs = Array.isArray(payload.certificates) ? payload.certificates.slice(0, 100) : (Array.isArray(payload.credentials) ? payload.credentials.slice(0, 100) : []);
    const cleanName = String(payload.studentName || payload.name || 'Student').slice(0, 120);
    const docData = {
        uid,
        name: cleanName,
        studentName: cleanName,
        branch: String(payload.branch || '').slice(0, 100),
        year: String(payload.year || '').slice(0, 80),
        designation: String(payload.designation || 'College Student').slice(0, 80),
        targetRole: String(payload.targetRole || '').slice(0, 100),
        readinessPct: Math.max(0, Math.min(100, Math.round(Number(payload.readinessPct || 0)))),
        credentials: Array.isArray(payload.credentials) ? payload.credentials.slice(0, 100) : certs,
        certificates: certs,
        updatedAt: serverTimestamp(),
      };
    if (payload.photoDataUrl !== undefined) {
      docData.photoDataUrl =
        payload.photoDataUrl && typeof payload.photoDataUrl === 'string'
          ? payload.photoDataUrl.slice(0, 150000)
          : deleteField();
    }
    await setDoc(ref, docData, { merge: true });
    return true;
  } catch (err) {
    console.error('upsertUserPassport error:', err);
    return false;
  }
}

export async function fetchUserPassport(uid) {
  if (!db || !uid) return null;
  try {
    const ref = doc(db, 'passports', uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    return snap.data();
  } catch (err) {
    console.error('fetchUserPassport error:', err);
    return null;
  }
}

/* ==================================
   Bug Reports, Course Suggestions & Master Console
   ================================== */
export async function submitBugReportDoc(payload) {
  assertFirebaseReady();
  const ref = await addDoc(collection(db, 'bugReports'), {
    status: 'open',
    issueArea: String(payload.issueArea || 'Other').slice(0, 100),
    description: String(payload.description || '').slice(0, 2000),
    steps: String(payload.steps || '').slice(0, 1000),
    pageUrl: String(payload.pageUrl || '').slice(0, 400),
    viewport: String(payload.viewport || '').slice(0, 80),
    userAgent: String(payload.userAgent || '').slice(0, 300),
    userEmail: String(payload.userEmail || '').slice(0, 200),
    userName: String(payload.userName || 'Student').slice(0, 120),
    branch: String(payload.branch || '').slice(0, 80),
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function submitCourseSuggestionDoc(payload) {
  assertFirebaseReady();
  const ref = await addDoc(collection(db, 'courseSuggestions'), {
    status: 'pending',
    targetBranch: String(payload.targetBranch || '').slice(0, 80),
    courseTitle: String(payload.courseTitle || '').slice(0, 160),
    platform: String(payload.platform || 'Other').slice(0, 80),
    resourceUrl: String(payload.resourceUrl || '').slice(0, 400),
    note: String(payload.note || '').slice(0, 1000),
    userEmail: String(payload.userEmail || '').slice(0, 200),
    userName: String(payload.userName || 'Student').slice(0, 120),
    branch: String(payload.branch || '').slice(0, 80),
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export function sendFeedbackEmail(payload) {
  // Non-blocking alert push to Vercel /api/feedback
  fetch(`${API_BASE_URL.replace(/\/$/, '')}/api/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch(() => {});
}

export async function fetchAdminFeedback() {
  assertFirebaseReady();
  const [bugsSnap, sugSnap] = await Promise.all([
    getDocs(query(collection(db, 'bugReports'), orderBy('createdAt', 'desc'))),
    getDocs(query(collection(db, 'courseSuggestions'), orderBy('createdAt', 'desc'))),
  ]);
  return {
    bugs: bugsSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
    suggestions: sugSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
  };
}

export async function updateAdminFeedbackStatus(colName, docId, status) {
  assertFirebaseReady();
  await updateDoc(doc(db, colName, docId), { status: String(status) });
}

export async function deleteAdminFeedbackDoc(colName, docId) {
  assertFirebaseReady();
  await deleteDoc(doc(db, colName, docId));
}
