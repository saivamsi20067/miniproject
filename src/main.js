import {
  BRANCHES,
  YEARS,
  COURSES,
} from './courseCatalog.js?v=20261223-2';

const LEGACY_BRANCH_MAP = {
  CSE: 'cse',
  IT: 'it',
  'AI-DS': 'aids',
  AIDS: 'aids',
  ECE: 'ece',
  EEE: 'eee',
  MECH: 'mech',
  CIVIL: 'civil',
  BIZ: 'biz',
};

const LEGACY_YEAR_MAP = {
  '1st Year': 'year1',
  '2nd Year': 'year2',
  '3rd Year': 'year3',
  '4th Year': 'year4',
  Fresher: 'fresher',
};

const ACADEMY_DESCRIPTIONS = {
  YouTube: 'Curated full-length playlists & lectures',
  Coursera: 'University specializations with Free Audit',
  NPTEL: 'IIT / IISc accredited engineering courses',
  freeCodeCamp: 'Hands-on interactive certifications',
  edX: 'Open Harvard, MIT & global coursework',
  'Khan Academy': 'Visual math, finance & core foundations',
  Docs: 'First-party specifications & roadmaps',
};

const PLATFORMS = [
  { id: 'All', label: 'All' },
  ...[...new Set(COURSES.flatMap((c) => c.resources.map((r) => r.platform)))].map((p) => ({
    id: p,
    label: p,
  })),
];

const ACADEMY_PARTNERS = PLATFORMS.filter((p) => p.id !== 'All').map((p) => ({
  name: p.label,
  note: ACADEMY_DESCRIPTIONS[p.id] || 'Verified external learning platform',
}));
import {
  isFirebaseConfigured,
  isAdminEmail,
  API_BASE_URL,
  subscribeAuthState,
  subscribeUserProfile,
  sendEmailOtp,
  verifyEmailOtp,
  signInAccount,
  signInWithGoogle,
  createNewUserProfileDoc,
  claimActiveSession,
  getLocalSessionId,
  clearLocalSessionId,
  isClaimingSession,
  completeSignUpWithFirebase,
  requestPasswordReset,
  verifyResetLinkWindow,
  verifyResetPasswordCode,
  applyPasswordReset,
  saveUserProfilePatch,
  arrayToCompletedMap,
  signOutAccount,
  startProctoredExam,
  submitProctoredExam,
  verifyCertificateCrypto,
  saveSignedCertificateToFirestore,
  fetchUserCertificates,
  fetchExamCooldown,
  setExamCooldown,
  upsertUserPassport,
  fetchUserPassport,
  submitBugReportDoc,
  submitCourseSuggestionDoc,
  sendFeedbackEmail,
  fetchAdminFeedback,
  updateAdminFeedbackStatus,
  deleteAdminFeedbackDoc,
  evaluatePassword,
  validateEmail,
  validateDob,
  formatDobDisplay,
  updateAuthDisplayName,
} from './authService.js?v=20261223-2';
import {
  buildVerificationUrl,
  buildLinkedInShareOffsiteUrl,
  buildVercelShareUrl,
} from './certificate.js?v=20261223-2';
import {
  canPushCourseLicense,
  isSignedPassingCert,
  renderCertificateLandscape,
  renderLinkedInSquareCard,
  renderMasterLicenseCertificate,
  downloadCanvasPng,
  printCertificatePdf,
  slugify,
  buildLinkedInCourseLicenseUrl,
  buildLinkedInMasterLicenseUrl,
  buildVerifiedCoursePostCaption,
  buildMasterPassportPostCaption,
} from './certificateMaker.js?v=20261223-2';
import {
  renderExamModal as renderExamModalView,
  renderExamStudioInner,
  getTimerUrgencyClass,
} from './examModal.js?v=20261223-2';
import {
  matchDemoLogin,
  saveDemoSessionKey,
  readDemoSessionAccount,
  clearDemoSession,
  buildFreshDemoProfile,
} from './demoAccounts.js?v=20261223-2';
import {
  renderCourseOptionsPickerModal,
  renderBugReportModal,
  renderSuggestCourseModal,
  renderMasterConsoleView,
} from './feedbackUI.js?v=20261223-2';
import { renderGeminiBadge } from './components/geminiBadge.js?v=20261223-2';
import {
  processProfilePhotoFile,
  isValidPhotoDataUrl,
  renderAvatarHtml,
  getDobInputBounds,
  renderProfilePhotoModal,
  renderCompleteProfileModal,
} from './profilePhoto.js?v=20261223-2';
import {
  verifyProjectRepoApi,
  renderRepoVerifyCard,
} from './repoVerifier.js?v=20261223-2';
import { openPhotoCropperModal } from './photoCropper.js?v=20261223-2';
import {
  TERMS_VERSION,
  renderTermsCheckbox,
  renderTermsModal,
} from './termsModal.js?v=20261223-2';
import {
  readResetPasswordParams,
  stripResetParamsFromUrl,
  renderResetPasswordPortal,
} from './resetPassword.js?v=20261223-2';

const DESIGNATION_TYPES = [
  { id: 'student', label: 'College Student' },
  { id: 'fresher', label: 'Newly Graduated / Fresher' },
];

const TARGET_ROLES = {
  cse: [
    { role: 'Full-Stack Software Engineer', courses: ['data-structures', 'fullstack-web', 'dbms-sql', 'os-cn'] },
    { role: 'AI / ML Engineer', courses: ['python-core', 'data-structures', 'ai-ml-systems', 'dbms-sql'] },
    { role: 'Backend / Systems Engineer', courses: ['cpp-stl', 'data-structures', 'dbms-sql', 'os-cn'] },
    { role: 'Cloud / DevOps Engineer', courses: ['python-core', 'os-cn', 'cybersecurity', 'cloud-devops-placement'] },
  ],
  it: [
    { role: 'Web Application Developer', courses: ['fullstack-web', 'dbms-sql', 'java-oop', 'ui-ux-design'] },
    { role: 'Cloud & Security Analyst', courses: ['os-cn', 'cybersecurity', 'cloud-devops-placement', 'dbms-sql'] },
    { role: 'Software Development Engineer', courses: ['data-structures', 'java-oop', 'dbms-sql', 'os-cn'] },
  ],
  aids: [
    { role: 'Machine Learning Engineer', courses: ['python-core', 'ai-ml-systems', 'data-structures', 'dbms-sql'] },
    { role: 'Data Analyst / BI Specialist', courses: ['python-core', 'dbms-sql', 'product-finance-analytics', 'ai-ml-systems'] },
    { role: 'Applied AI Developer', courses: ['python-core', 'fullstack-web', 'ai-ml-systems', 'cloud-devops-placement'] },
  ],
  ece: [
    { role: 'Embedded Firmware Engineer', courses: ['c-programming', 'embedded-vlsi', 'os-cn'] },
    { role: 'VLSI / Hardware Systems Engineer', courses: ['c-programming', 'cpp-stl', 'embedded-vlsi'] },
    { role: 'IoT & Edge AI Developer', courses: ['python-core', 'embedded-vlsi', 'ai-ml-systems'] },
  ],
  eee: [
    { role: 'EV & Power Electronics Engineer', courses: ['c-programming', 'embedded-vlsi', 'cad-ev-mech'] },
    { role: 'Automation & Robotics Engineer', courses: ['python-core', 'embedded-vlsi', 'cad-ev-mech'] },
  ],
  mech: [
    { role: 'CAD / Product Design Engineer', courses: ['cad-ev-mech', 'c-programming', 'python-core'] },
    { role: 'EV & Robotics Systems Engineer', courses: ['cad-ev-mech', 'embedded-vlsi', 'python-core'] },
  ],
  civil: [
    { role: 'Structural & BIM Engineer', courses: ['civil-bim', 'product-finance-analytics'] },
    { role: 'Construction Project Manager', courses: ['civil-bim', 'product-finance-analytics', 'ui-ux-design'] },
  ],
  biz: [
    { role: 'Business / Data Analyst', courses: ['product-finance-analytics', 'dbms-sql', 'python-core'] },
    { role: 'Product Manager', courses: ['product-finance-analytics', 'ui-ux-design', 'dbms-sql'] },
  ],
};

function readVerifyTokenFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('verify') || '';
  } catch {
    return '';
  }
}

function readPassportUidFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('passport') || '';
  } catch {
    return '';
  }
}

const initialResetParams = readResetPasswordParams();

const state = {
  view: 'home', // 'home' | 'catalog' | 'huddle' | 'about'
  verifyToken: readVerifyTokenFromUrl(),
  verifyLoading: false,
  verifyResult: null, // { valid, tampered, notFound, certificate, error }
  passportUid: readPassportUidFromUrl(),
  passportLoading: false,
  passportData: null,
  resetPortal: initialResetParams.active
    ? {
        active: true,
        oobCode: initialResetParams.oobCode,
        exp: initialResetParams.exp || '',
        sig: initialResetParams.sig || '',
        stage: 'verifying',
        email: '',
        newPassword: '',
        confirmPassword: '',
        showNewPw: false,
        showConfirmPw: false,
        submitting: false,
        error: '',
        expiredMessage: '',
      }
    : null,
  forgotSentEmail: '',
  certificateModal: null, // { payload, verificationUrl, shareUrl, caption, linkedInShareOffsiteUrl, linkedInProfileUrl }
  masterLicenseModal: null, // { passport, passportUrl }
  certTheme: (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark') ? 'obsidian' : 'alabaster', // 'alabaster' | 'obsidian'
  certModalTab: 'course', // 'course' | 'master'
  theme: (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark') ? 'dark' : 'light',
  certFormat: 'landscape', // 'landscape' | 'square'
  showCertPhoto: true,
  profileModalOpen: false,
  profilePhotoBusy: false,
  profilePhotoError: '',
  profilePhotoSuccess: '',
  editingProfile: false,
  editProfileName: '',
  editProfileDob: '',
  editProfileBusy: false,
  editProfileError: '',
  completeProfileOpen: false,
  cpMode: 'confirm', // 'confirm' (post-Email Sign-Up) | 'complete' (new Google Sign-In)
  cpEditing: false,
  cpName: '',
  cpDob: '',
  cpBranch: 'cse',
  cpYear: 'year1',
  cpPhotoDataUrl: '',
  cpPhotoBusy: false,
  cpPhotoError: '',
  cpBusy: false,
  cpError: '',
  cpIsNewGoogleUser: false,
  cpTermsAccepted: false,
  signupTermsAccepted: false,
  authAccountExists: null, // { email, message, providers }
  termsModalOpen: false,
  repoVerifyBusy: {},
  repoVerifyError: {},
  repoVerifySuccess: {},
  repoDraftUrls: {},
  videoModal: null, // { courseId, videoId }
  coursePickerOpen: false,
  pickerOtherOpen: false,
  catalogOtherOpen: false,
  bugModalOpen: false,
  bugSubmitting: false,
  bugError: '',
  bugSuccess: '',
  suggestModalOpen: false,
  suggestSubmitting: false,
  suggestError: '',
  suggestSuccess: '',
  adminTab: 'bugs',
  adminLoading: false,
  adminBugs: [],
  adminSuggestions: [],
  userCertificates: {}, // courseId -> signed certificateRecord from Firestore
  examCooldowns: {}, // courseId -> unlockAt timestamp ms
  examModal: null, // { courseId, courseTitle, examToken, startedAt, expiresAt, questions, currentIdx, answers, tabStrikes, warningBanner, projectUrl, submitting, error, result }
  user: null,
  authReady: !isFirebaseConfigured(),
  mobileMenuOpen: false,
  userMenuOpen: false,

  // Entry flow (shown when logged out)
  entryScreen: 'landing', // 'landing' | 'login' | 'signup' | 'otp' | 'forgot'
  showPassword: false,
  showConfirmPassword: false,
  authLoading: false,
  authError: '',
  authSuccess: '',
  otpToken: '',
  otpInput: '',
  otpCooldown: 0,
  authFormDraft: {
    name: '',
    email: '',
    dob: '',
    designation: 'student',
    branch: 'cse',
    year: 'year1',
    password: '',
    confirmPassword: '',
  },

  // Edit designation modal (manual only, never forced after signup/login)
  editingDesignation: false,
  onboardingStep: 1, // 1 = Branch, 2 = Year/Fresher
  draftBranch: null,
  draftYear: null,

  // Catalog & Huddle filters
  catalogScope: 'recommended', // 'recommended' | 'all'
  catalogPricing: 'all', // 'all' | 'free' | 'paid'
  huddlePricing: 'all', // 'all' | 'free' | 'paid'
  selectedBranchFilter: 'all',
  selectedYearFilter: 'all',
  activeCourseId: COURSES[0].id,
  activePlatform: 'All',
  heroQuery: '',

  // Search modal (⌘K)
  searchModalOpen: false,
  searchQuery: '',

  // Toast
  toast: null,
};

let toastTimer = null;
let revealObserver = null;
let lastRenderedRoute = null;
let welcomeRevealPlayed = false;
const animatedStatRoutes = new Set();

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const icons = {
  cap: `<img src="/assets/grad-guide-logo-gradient.png?v=20261223-2" alt="Grad Guide" class="brand-logo-img" />`,
  sun: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  bug: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
  suggest: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M10 7h7v7"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
  eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M17.9 17.9A10.1 10.1 0 0 1 12 19c-6.2 0-10-7-10-7a18.5 18.5 0 0 1 5.1-5.9"/><path d="M9.9 4.2A9.9 9.9 0 0 1 12 4c6.2 0 10 7 10 7a18.5 18.5 0 0 1-2.2 3.2"/><path d="M1 1l22 22"/></svg>`,
  edit: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  linkedin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68zm1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  award: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  shieldCheck: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  play: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>`,
  lock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  shieldAlert: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  github: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  share: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  home: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>`,
  book: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  layers: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  info: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  google: `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.6-.21-2.36H12v4.48h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.74z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z"/><path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1C6.22 6.87 8.87 4.76 12 4.76z"/></svg>`,
  fileText: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  compass: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  maximize: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>`,
};

function showToast(msg) {
  state.toast = msg;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    state.toast = null;
    renderToast();
  }, 3000);
  renderToast();
}

function renderToast() {
  document.getElementById('gg-toast')?.remove();
  if (!state.toast) return;
  const el = document.createElement('div');
  el.id = 'gg-toast';
  el.className = 'toast glass-strong';
  el.textContent = state.toast;
  document.body.appendChild(el);
}

function platformClass(platform) {
  return `plat-${platform.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

function normalizeBranchId(branchId) {
  if (!branchId) return null;
  if (BRANCHES.some((b) => b.id === branchId)) return branchId;
  return LEGACY_BRANCH_MAP[branchId] || branchId.toLowerCase();
}

function normalizeYearId(yearId) {
  if (!yearId) return null;
  if (YEARS.some((y) => y.id === yearId)) return yearId;
  return LEGACY_YEAR_MAP[yearId] || yearId;
}

function getBranchInfo(branchId) {
  const normalized = normalizeBranchId(branchId);
  return BRANCHES.find((item) => item.id === normalized) || null;
}

function getBranchLabel(branchId) {
  const b = getBranchInfo(branchId);
  return b ? b.label : branchId || 'Not set';
}

function getBranchShortLabel(branchId) {
  const b = getBranchInfo(branchId);
  return b ? b.id.toUpperCase() : 'Setup';
}

function getYearInfo(yearId) {
  const normalized = normalizeYearId(yearId);
  return YEARS.find((item) => item.id === normalized) || null;
}

function getResourceKey(courseId, res, idx) {
  if (res.id) return res.id;
  const platSlug = String(res.platform || 'src').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `${courseId}-${platSlug}-${idx}`;
}

function getCourseResources(course) {
  return (course.resources || []).map((res, idx) => ({
    ...res,
    id: getResourceKey(course.id, res, idx),
    provider: res.provider || res.instructor || '',
  }));
}

function getCompletedResourceIds() {
  return state.user?.completedResourceIds || [];
}

function isPaidResource(res) {
  return Boolean(res && (res.pricingTier === 'paid' || res.optional === true));
}

function getCourseProgress(course) {
  const completed = getCompletedResourceIds();
  const resources = getCourseResources(course);
  const required = resources.filter((r) => !isPaidResource(r));
  const optional = resources.filter((r) => isPaidResource(r));
  const total = required.length;
  const done = required.filter((r) => completed.includes(r.id)).length;
  const optionalTotal = optional.length;
  const optionalDone = optional.filter((r) => completed.includes(r.id)).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return { done, total, pct, optionalDone, optionalTotal };
}

function getSelectedCourseIds() {
  return state.user?.selectedCourseIds || [];
}

function getOverallProgress() {
  const selectedIds = getSelectedCourseIds();
  const targetCourses = selectedIds.length
    ? COURSES.filter((c) => selectedIds.includes(c.id))
    : COURSES;
  const completed = getCompletedResourceIds();
  let done = 0;
  let total = 0;
  let optionalDone = 0;
  let optionalTotal = 0;
  targetCourses.forEach((course) => {
    const resources = getCourseResources(course);
    const req = resources.filter((r) => !isPaidResource(r));
    const opt = resources.filter((r) => isPaidResource(r));
    total += req.length;
    done += req.filter((r) => completed.includes(r.id)).length;
    optionalTotal += opt.length;
    optionalDone += opt.filter((r) => completed.includes(r.id)).length;
  });
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return {
    done,
    total,
    pct,
    optionalDone,
    optionalTotal,
    courseCount: targetCourses.length,
    isSelectedScope: selectedIds.length > 0,
    scopeLabel: selectedIds.length > 0 ? 'My Selected Courses' : 'All Curated Courses',
  };
}

function buildLinkedInPostText(course = null) {
  const branchText = state.user?.branch ? ` (${getBranchLabel(state.user.branch)})` : '';
  if (course) {
    const prog = getCourseProgress(course);
    const platforms = [...new Set(course.resources.map((r) => r.platform))].join(', ');
    if (prog.done > 0) {
      return `I'm making progress on "${course.title}" with Grad Guide${branchText}! 🚀 Completed ${prog.done}/${prog.total} curated resources (${prog.pct}%) across ${platforms}.\n\n#GradGuide #LearningJourney #CareerGrowth #Upskilling`;
    }
    return `Just started learning "${course.title}" on Grad Guide${branchText}! 📚 Exploring ${prog.total} curated free resources across ${platforms}.\n\n#GradGuide #LearningJourney #CareerGrowth #Upskilling`;
  }
  const overall = getOverallProgress();
  if (overall.done > 0) {
    return `Tracking my learning progress on Grad Guide${branchText}! 🎯 Completed ${overall.done}/${overall.total} curated resources (${overall.pct}%) across ${overall.courseCount} courses on YouTube, Coursera, NPTEL, freeCodeCamp & edX.\n\n#GradGuide #SkillUp #CareerGrowth #LearningJourney`;
  }
  return `Exploring curated free courses and roadmaps on Grad Guide${branchText} across YouTube, Coursera, NPTEL, freeCodeCamp & edX! 🚀\n\n#GradGuide #CareerGrowth #LearningJourney`;
}

function buildLinkedInShareUrl(text) {
  return `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;
}

function renderLinkedInButton(course = null, extraClass = '', id = '') {
  const text = buildLinkedInPostText(course);
  const url = buildLinkedInShareUrl(text);
  const idAttr = id ? `id="${escapeHtml(id)}"` : '';
  return `
    <a
      ${idAttr}
      href="${escapeHtml(url)}"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-linkedin ${escapeHtml(extraClass)}"
      data-linkedin-share="true"
      data-linkedin-text="${escapeHtml(text)}"
    >
      ${icons.linkedin}
      <span>Post to LinkedIn</span>
    </a>
  `;
}

function isCourseRecommended(course) {
  if (!state.user?.onboardingComplete) return false;
  const matchBranch = course.branches.includes(normalizeBranchId(state.user.branch));
  const matchYear = course.years.includes(normalizeYearId(state.user.year));
  return matchBranch && matchYear;
}

function getFilteredCourses() {
  const q = state.heroQuery.trim().toLowerCase();
  return COURSES.filter((course) => {
    if (q) {
      const resources = getCourseResources(course);
      const branchLabels = course.branches.map((bid) => getBranchLabel(bid));
      const hay = [
        course.title,
        course.summary,
        ...course.branches,
        ...branchLabels,
        ...resources.map((r) => `${r.title} ${r.platform} ${r.provider}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }

    if (state.catalogScope === 'recommended' && state.user?.onboardingComplete) {
      return isCourseRecommended(course);
    }

    if (state.selectedBranchFilter !== 'all' && !course.branches.includes(state.selectedBranchFilter)) {
      return false;
    }
    if (state.selectedYearFilter !== 'all' && !course.years.includes(state.selectedYearFilter)) {
      return false;
    }
    return true;
  });
}

function needsOnboarding() {
  return Boolean(state.user && state.editingDesignation);
}

function setView(view, options = {}) {
  state.view = view;
  state.mobileMenuOpen = false;
  state.userMenuOpen = false;
  if (options.courseId) {
    state.activeCourseId = options.courseId;
    state.activePlatform = options.platform || 'All';
  }
  if (view === 'admin' && isUserAdmin()) {
    loadAdminInbox();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

function openAuthModal(mode = 'login') {
  const mapped = mode === 'signin' ? 'login' : mode;
  state.entryScreen = mapped;
  state.authError = '';
  state.authSuccess = '';
  state.authLoading = false;
  state.showPassword = false;
  state.showConfirmPassword = false;
  state.mobileMenuOpen = false;
  state.userMenuOpen = false;
  render();
}

function openOnboardingEditor() {
  if (!state.user) {
    openAuthModal('signin');
    return;
  }
  state.editingDesignation = true;
  state.onboardingStep = 1;
  state.draftBranch = normalizeBranchId(state.user.branch) || 'cse';
  state.draftYear = normalizeYearId(state.user.year) || 'year1';
  state.userMenuOpen = false;
  render();
}

function toggleCourseEnrollment(courseId) {
  const current = new Set(getSelectedCourseIds());
  const course = COURSES.find((c) => c.id === courseId);
  let added = false;
  if (current.has(courseId)) {
    current.delete(courseId);
  } else {
    current.add(courseId);
    added = true;
  }
  const nextIds = Array.from(current);
  if (state.user) {
    state.user = {
      ...state.user,
      selectedCourses: nextIds,
      selectedCourseIds: nextIds,
    };
    if (!state.user.isDemo) {
      saveUserProfilePatch(state.user.uid, { selectedCourses: nextIds }).catch((err) => {
        console.error('Failed to sync selectedCourses:', err);
        showToast('Could not sync course selection to cloud.');
      });
    }
  }
  showToast(added ? `Added ${course?.title || 'course'} to your courses` : `Removed ${course?.title || 'course'}`);
  // Update toggle buttons in place (no full #app wipe or animation replay)
  const btns = document.querySelectorAll(`[data-toggle-enroll="${CSS.escape ? CSS.escape(courseId) : courseId}"]`);
  if (btns.length && state.view !== 'home') {
    btns.forEach((btn) => {
      const isHuddleHero = btn.textContent.includes('Enrolled') || btn.textContent.includes('Add to My Selected');
      if (added) {
        btn.classList.remove('btn-glass', 'btn-primary');
        btn.classList.add('btn-enrolled');
        btn.innerHTML = isHuddleHero ? `${icons.check} Enrolled in My Selected Courses` : `${icons.check} Selected`;
      } else {
        btn.classList.remove('btn-enrolled');
        btn.classList.add(isHuddleHero ? 'btn-primary' : 'btn-glass');
        btn.innerHTML = isHuddleHero ? '+ Add to My Selected Courses' : '+ Select Course';
      }
    });
    return;
  }
  render();
}

function getCompletedCoursesList() {
  return COURSES.filter((c) => {
    const p = getCourseProgress(c);
    return p.total > 0 && p.done === p.total;
  });
}

function isFullSelectedTrackComplete() {
  const selectedIds = getSelectedCourseIds();
  if (!selectedIds.length) return false;
  const ov = getOverallProgress();
  return ov.total > 0 && ov.done === ov.total;
}

function getCertificateProfile() {
  const user = state.user;
  if (!user) {
    return {
      ownerKey: 'learner',
      name: 'Grad Guide Learner',
      designationLabel: 'Independent Learner',
      branchLabel: 'All Branches',
      yearLabel: 'Self-Paced',
    };
  }
  const branchInfo = getBranchInfo(user.branch);
  const yearInfo = getYearInfo(user.year);
  const desigLabel =
    user.designation === 'fresher' || user.year === 'fresher'
      ? 'Newly Graduated / Fresher'
      : 'College Student';
  return {
    ownerKey: user.email,
    name: user.name || 'Grad Guide Learner',
    designationLabel: desigLabel,
    branchLabel: branchInfo ? branchInfo.label : 'All Branches',
    yearLabel: yearInfo ? yearInfo.label : user.year || 'Student',
  };
}

function formatDurationMMSS(totalSec) {
  const sec = Math.max(0, Math.floor(Number(totalSec) || 0));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatCooldownHHMMSS(msRemaining) {
  const totalSec = Math.max(0, Math.ceil(Number(msRemaining) / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getVerifiedCertForCourse(courseId) {
  const c = state.userCertificates?.[courseId] || null;
  return isSignedPassingCert(c) ? c : null;
}

function getAllVerifiedCerts() {
  return Object.values(state.userCertificates || {}).filter((c) => isSignedPassingCert(c));
}

function getUserProgressMap() {
  const map = {};
  COURSES.forEach((c) => {
    const p = getCourseProgress(c);
    map[c.id] = {
      ...p,
      completedSources: getCourseCompletedSourcesSnapshot(c.id),
    };
  });
  return map;
}

function checkCourseLinkedInEligibility(courseId) {
  return canPushCourseLicense(courseId, getUserProgressMap(), state.userCertificates);
}

const LOCKED_LICENSE_MSG =
  'Complete all course resources and pass the proctored exam to push this license to LinkedIn.';

function getCourseCooldownUnlockAt(courseId) {
  const ts = Number(state.examCooldowns?.[courseId] || 0);
  return ts > Date.now() ? ts : 0;
}

function isCourseOnCooldown(courseId) {
  return getCourseCooldownUnlockAt(courseId) > Date.now();
}

function getRoleReadiness() {
  const branchId = normalizeBranchId(state.user?.branch) || 'cse';
  const roles = TARGET_ROLES[branchId] || TARGET_ROLES.cse;
  const savedRoleName = state.user?.targetRole || '';
  const activeRole = roles.find((r) => r.role === savedRoleName) || roles[0];
  const required = activeRole?.courses || [];
  const passedIds = required.filter((cid) => Boolean(getVerifiedCertForCourse(cid)));
  const readinessPct = required.length ? Math.round((passedIds.length / required.length) * 100) : 0;
  const nextCourseId = required.find((cid) => !passedIds.includes(cid)) || null;
  const nextCourse = nextCourseId ? COURSES.find((c) => c.id === nextCourseId) || null : null;
  return { roles, activeRole, required, passedIds, readinessPct, nextCourse };
}

function buildPassportPayload() {
  const profile = getCertificateProfile();
  const { activeRole, readinessPct } = getRoleReadiness();
  const verifiedRepos = state.user?.verifiedRepos && typeof state.user.verifiedRepos === 'object'
    ? state.user.verifiedRepos
    : {};
  const certs = getAllVerifiedCerts().map((c) => {
    const fallbackRepo = verifiedRepos[c.courseId]?.verified ? verifiedRepos[c.courseId].repoUrl : '';
    const finalRepoUrl = String(c.projectUrl || fallbackRepo || '');
    return {
      certId: c.certId,
      courseId: c.courseId,
      courseTitle: c.courseTitle || c.title,
      score: Number(c.score || 0),
      total: Number(c.total || 25),
      durationSec: Number(c.durationSec || 0),
      tabStrikes: Number(c.tabStrikes || 0),
      projectUrl: finalRepoUrl,
      projectVerified: Boolean(c.projectVerified || finalRepoUrl),
      completedSources: Array.isArray(c.completedSources) ? c.completedSources.slice(0, 12) : [],
      date: String(c.date || ''),
      issuedAt: String(c.issuedAt || ''),
    };
  });
  return {
    uid: state.user?.uid || '',
    name: profile.name,
    branch: profile.branchLabel,
    year: profile.yearLabel,
    designation: profile.designationLabel,
    targetRole: activeRole?.role || '',
    photoDataUrl: isValidPhotoDataUrl(state.user?.photoDataUrl) ? state.user.photoDataUrl : '',
    verifiedRepos,
    readinessPct,
    credentials: certs,
    certificates: certs,
  };
}

async function activateDemoSession(account) {
  saveDemoSessionKey(account.key);
  stopProfileSubscription();
  const profile = buildFreshDemoProfile(account, COURSES, getCourseResources);
  state.user = profile;
  state.authReady = true;
  state.editingDesignation = false;
  state.examCooldowns = {};
  state.userCertificates = {};
  state.catalogScope = 'recommended';
  state.view = 'home';
  state.activeCourseId = account.courseIdsAt100?.[0] || COURSES[0].id;
  render();

  if (Array.isArray(account.certIds) && account.certIds.length) {
    try {
      const results = await Promise.all(
        account.certIds.map(async (cid) => {
          const v = await verifyCertificateCrypto(cid);
          return v?.valid && v?.certificate ? v.certificate : null;
        })
      );
      const map = {};
      results.filter(Boolean).forEach((c) => {
        map[c.courseId] = c;
      });
      if (state.user?.isDemo && state.user.demoKey === account.key) {
        state.userCertificates = map;
        render();
      }
    } catch (err) {
      console.error('Failed loading demo signed certificates:', err);
    }
  }
}

async function loadAdminInbox() {
  if (!state.user || state.user.isDemo || !isAdminEmail(state.user.email)) return;
  state.adminLoading = true;
  if (state.view === 'admin') render();
  try {
    const { bugs, suggestions } = await fetchAdminFeedback();
    state.adminBugs = bugs;
    state.adminSuggestions = suggestions;
  } catch (err) {
    console.error('Admin inbox load error:', err);
  }
  state.adminLoading = false;
  render();
}

function getBranchPartitionedCourses() {
  const activeBranch = normalizeBranchId(state.user?.branch) || 'cse';
  const branchCourses = COURSES.filter((c) => c.branches.includes(activeBranch));
  const otherGroups = BRANCHES.filter((b) => b.id !== activeBranch)
    .map((b) => ({
      id: b.id,
      label: b.label,
      courses: COURSES.filter((c) => c.branches.includes(b.id) && !c.branches.includes(activeBranch)),
    }))
    .filter((g) => g.courses.length > 0);
  return {
    activeBranch,
    branchLabel: getBranchLabel(activeBranch),
    branchCourses,
    otherGroups,
  };
}

function renderThemeToggleBtn(extraClass = '') {
  const isDark = state.theme === 'dark';
  const cls = extraClass ? `theme-toggle-btn ${extraClass}` : 'theme-toggle-btn';
  return `<button type="button" class="${cls}" data-action="toggle-theme" aria-label="${isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}" title="${isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}">${isDark ? icons.sun : icons.moon}</button>`;
}

function toggleTheme() {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  state.theme = next;
  if (next === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  try {
    localStorage.setItem('gg_theme', next);
  } catch {}
  render();
}

function renderAppSplashLoader() {
  return `
    <div class="app-splash" aria-label="Loading Grad Guide">
      <div class="app-splash-card glass-strong">
        <img src="/assets/grad-guide-logo-gradient.png?v=20261223-2" alt="Grad Guide" class="app-splash-logo" />
        <div class="app-splash-brand">GRAD GUIDE</div>
        <div class="app-splash-bar"><span></span></div>
      </div>
    </div>
  `;
}

function isUserAdmin() {
  return Boolean(state.user && !state.user.isDemo && isAdminEmail(state.user.email));
}

function getAdminUnreadCount() {
  const b = (state.adminBugs || []).filter((x) => (x.status || 'open') === 'open').length;
  const s = (state.adminSuggestions || []).filter((x) => (x.status || 'pending') === 'pending').length;
  return b + s;
}

async function syncUserPassportToFirestore() {
  if (!state.user?.uid || state.user.isDemo) return;
  try {
    await upsertUserPassport(state.user.uid, buildPassportPayload());
  } catch (err) {
    console.error('Passport sync error:', err);
  }
}

async function loadUserCredentialsAndCooldowns(uid) {
  if (!uid) return;
  try {
    const certs = await fetchUserCertificates(uid);
    const certMap = {};
    certs.forEach((c) => {
      if (!c?.courseId) return;
      const existing = certMap[c.courseId];
      if (!existing || Number(c.score || 0) >= Number(existing.score || 0)) {
        certMap[c.courseId] = c;
      }
    });
    state.userCertificates = certMap;

    const candidates = COURSES.filter((c) => {
      const p = getCourseProgress(c);
      return (p.total > 0 && p.done === p.total) || getSelectedCourseIds().includes(c.id);
    });
    const cooldownMap = { ...state.examCooldowns };
    await Promise.all(
      candidates.map(async (c) => {
        const cd = await fetchExamCooldown(uid, c.id);
        if (cd?.unlockAt && Number(cd.unlockAt) > Date.now()) {
          cooldownMap[c.id] = Number(cd.unlockAt);
        } else {
          delete cooldownMap[c.id];
        }
      })
    );
    state.examCooldowns = cooldownMap;
    render();
  } catch (err) {
    console.error('Failed loading user credentials/cooldowns:', err);
  }
}

function buildProctoredPostCaption(payload, verificationUrl) {
  const courseName = payload.courseTitle || payload.title || 'Grad Guide Course';
  const total = Number(payload.total || 25);
  const pct = Number.isFinite(Number(payload.score)) ? Math.round((Number(payload.score) / total) * 100) : 100;
  const scoreLine = Number.isFinite(Number(payload.score))
    ? `\nScore: ${payload.score}/${total} (${pct}%) · Proctored 45m Exam · ${payload.tabStrikes || 0} Tab Violations`
    : '';
  const projLine = payload.projectUrl ? `\nProject: ${payload.projectUrl}` : '';
  return `Proud to earn my Verified Credential in "${courseName}" on Grad Guide! 🎓${scoreLine}${projLine}\nCredential ID: ${payload.certId}\n\nVerify this signed credential:\n${verificationUrl}\n\n#GradGuide #VerifiedCredential #ProofOfSkill #CareerGrowth`;
}

function openSignedCertificateModal(record) {
  if (!record || !record.certId) {
    showToast('Pass the proctored assessment (≥ 20/25) to unlock your Official Certificate.');
    return;
  }
  const verificationUrl = buildVerificationUrl(record.certId);
  const shareUrl = buildVercelShareUrl(record.certId);
  const caption = buildVerifiedCoursePostCaption(record, verificationUrl);
  const linkedInShareOffsiteUrl = buildLinkedInShareOffsiteUrl(shareUrl);
  const linkedInProfileUrl = buildLinkedInCourseLicenseUrl({ payload: record, verificationUrl });

  if (state.theme === 'dark') {
    state.certTheme = 'obsidian';
  }
  state.certModalTab = 'course';
  state.certificateModal = {
    payload: record,
    verificationUrl,
    shareUrl,
    caption,
    linkedInShareOffsiteUrl,
    linkedInProfileUrl,
  };
  state.userMenuOpen = false;
  render();
}

function getCourseCompletedSourcesSnapshot(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return [];
  const completedIds = getCompletedResourceIds();
  return getCourseResources(course)
    .filter((r) => completedIds.includes(r.id))
    .slice(0, 12)
    .map((r) => ({
      platform: String(r.platform || ''),
      title: String(r.title || ''),
      provider: String(r.provider || ''),
      url: String(r.url || ''),
    }));
}

function openCertificateModal(options = {}) {
  const { courseId = null } = options;
  if (courseId) {
    const cert = getVerifiedCertForCourse(courseId);
    if (!cert) {
      showToast('Complete 100% study progress and pass the proctored exam (≥ 20/25) to unlock your certificate.');
      return;
    }
    openSignedCertificateModal(cert);
    return;
  }
  const all = getAllVerifiedCerts();
  if (!all.length) {
    showToast('Pass a proctored assessment (≥ 20/25) to unlock your Official Grad Guide Certificate!');
    return;
  }
  const latest = all.sort((a, b) => String(b.issuedAt || '').localeCompare(String(a.issuedAt || '')))[0];
  openSignedCertificateModal(latest);
}

let examTimerInterval = null;
let lastStrikeTimestamp = 0;
let isExamSubmitting = false;

function onExamVisibilityOrBlur() {
  if (!state.examModal || state.examModal.loading || state.examModal.loadError || state.examModal.result || state.examModal.submitting) return;
  const now = Date.now();
  // Debounce so switching tab/window doesn't double-count blur + visibilitychange
  if (now - lastStrikeTimestamp < 1200) return;
  lastStrikeTimestamp = now;

  state.examModal.tabStrikes += 1;
  if (state.examModal.tabStrikes === 1) {
    state.examModal.warningBanner =
      'Warning 1/2: Switching tabs again terminates this exam and triggers a 24-hour cooldown.';
    showToast('Warning 1/2: Do not switch tabs or windows during the exam!');
    render();
  } else if (state.examModal.tabStrikes >= 2) {
    finalizeProctoredExam({ forceReason: 'TAB_VIOLATION' });
  }
}

function updateExamTimerTick() {
  const modal = state.examModal;
  if (!modal || modal.loading || modal.loadError || modal.result) return;
  const endMs = Number(modal.expiresAt || 0);
  if (!endMs) return;
  const remainingSec = Math.max(0, Math.ceil((endMs - Date.now()) / 1000));
  const formatted = formatDurationMMSS(remainingSec);
  const uClass = getTimerUrgencyClass(remainingSec);
  ['exam-timer', 'exam-footer-timer'].forEach((timerId) => {
    const el = document.getElementById(timerId);
    if (!el) return;
    el.textContent = formatted;
    el.classList.toggle('timer-warn', uClass === 'timer-warn');
    el.classList.toggle('timer-danger', uClass === 'timer-danger');
  });
  if (remainingSec <= 0 && !isExamSubmitting && !modal.submitting) {
    isExamSubmitting = true;
    modal.autoSubmitting = true;
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
    const studio = document.querySelector('.exam-studio-modal');
    if (studio) {
      studio.querySelectorAll('button, input, textarea, select').forEach((node) => {
        if (!node.hasAttribute('data-action') || node.getAttribute('data-action') !== 'close-exam') {
          node.disabled = true;
        }
      });
    }
    showToast('Time expired — auto-submitting your exam...');
    finalizeProctoredExam({ forceReason: 'AUTO_SUBMIT' });
  }
}

function handleVisibilityChange() {
  if (document.hidden) {
    onExamVisibilityOrBlur();
  } else {
    // Recalculate wall-clock countdown immediately when phone wakes from sleep
    updateExamTimerTick();
  }
}

function handleWindowBlur() {
  onExamVisibilityOrBlur();
}

function attachExamAntiCheatListeners() {
  detachExamAntiCheatListeners();
  lastStrikeTimestamp = 0;
  isExamSubmitting = false;
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('blur', handleWindowBlur);
  updateExamTimerTick();
  examTimerInterval = setInterval(updateExamTimerTick, 1000);
}

function detachExamAntiCheatListeners() {
  document.removeEventListener('visibilitychange', handleVisibilityChange);
  window.removeEventListener('blur', handleWindowBlur);
  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
}

function requestExamFullscreen() {
  try {
    const el = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    if (typeof el.requestFullscreen === 'function') {
      el.requestFullscreen().catch(() => {});
    } else if (typeof el.webkitRequestFullscreen === 'function') {
      el.webkitRequestFullscreen();
    }
  } catch {}
}

function exitExamFullscreen() {
  try {
    if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
      document.exitFullscreen().catch(() => {});
    } else if (document.webkitFullscreenElement && typeof document.webkitExitFullscreen === 'function') {
      document.webkitExitFullscreen();
    }
  } catch {}
}

function toggleExamFullscreen() {
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    exitExamFullscreen();
  } else {
    requestExamFullscreen();
  }
}

async function openCourseExamModal(courseId) {
  if (!state.user) {
    openAuthModal('login');
    return;
  }
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return;
  const prog = getCourseProgress(course);
  if (prog.pct < 100) {
    showToast('Complete 100% of Personal Study Progress for this course first.');
    return;
  }
  requestExamFullscreen();
  const cdUnlock = getCourseCooldownUnlockAt(courseId);
  if (cdUnlock > Date.now()) {
    showToast(`Retry locked. Available in ${formatCooldownHHMMSS(cdUnlock - Date.now())}.`);
    return;
  }
  const existingCert = getVerifiedCertForCourse(courseId);
  if (existingCert) {
    openSignedCertificateModal(existingCert);
    return;
  }

  // Show smooth loading modal immediately while Gemini generates 25 medium-to-tough questions
  state.examModal = {
    courseId,
    courseTitle: course.title,
    loading: true,
    loadError: '',
    examToken: '',
    startedAt: 0,
    expiresAt: 0,
    questionSource: '',
    questions: [],
    currentIdx: 0,
    answers: {},
    flagged: [],
    paletteOpen: false,
    tabStrikes: 0,
    warningBanner: '',
    projectUrl: '',
    submitting: false,
    error: '',
    result: null,
  };
  render();

  try {
    const resourceTitles = getCourseResources(course)
      .slice(0, 6)
      .map((r) => r.title)
      .join('; ');
    const topics = `${course.summary || ''}${resourceTitles ? ` Resources: ${resourceTitles}` : ''}`;

    const completedSources = getCourseCompletedSourcesSnapshot(courseId);
    const data = await startProctoredExam({
      uid: state.user.uid,
      courseId,
      courseTitle: course.title,
      topics,
      courseCompleted: prog.pct === 100,
      completedSources,
    });
    if (!state.examModal || state.examModal.courseId !== courseId || !state.examModal.loading) {
      return; // User closed modal while loading
    }
    const rawDur = Number(
      data.durationSec ||
      (data.expiresAt && data.startedAt ? Math.round((Number(data.expiresAt) - Number(data.startedAt)) / 1000) : 0)
    );
    const validSec = rawDur >= 60 ? rawDur : 2700;
    const endTimeMs = Date.now() + validSec * 1000;
    isExamSubmitting = false;

    state.examModal = {
      courseId,
      courseTitle: course.title,
      loading: false,
      loadError: '',
      examToken: data.examToken,
      startedAt: Date.now(),
      expiresAt: endTimeMs,
      autoSubmitting: false,
      questionSource: data.questionSource || 'fallback',
      questions: data.questions || [],
      currentIdx: 0,
      answers: {},
      flagged: [],
      paletteOpen: false,
      tabStrikes: 0,
      warningBanner: '',
      projectUrl: '',
      submitting: false,
      error: '',
      result: null,
    };
    render();
    attachExamAntiCheatListeners();
  } catch (err) {
    if (state.examModal && state.examModal.courseId === courseId) {
      state.examModal.loading = false;
      state.examModal.loadError = err?.message || 'Unable to start verified AI assessment.';
      render();
    }
  }
}

async function finalizeProctoredExam({ forceReason = null } = {}) {
  const modal = state.examModal;
  if (!modal || modal.submitting || modal.result) return;

  isExamSubmitting = true;
  modal.submitting = true;
  modal.error = '';
  const isAutoSubmit = forceReason === 'AUTO_SUBMIT';
  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
  if (forceReason === 'TAB_VIOLATION' || forceReason === 'TIME_EXPIRED' || isAutoSubmit) {
    detachExamAntiCheatListeners();
  }
  render();

  const profile = getCertificateProfile();
  const payload = {
    examToken: modal.examToken,
    studentName: profile.name,
    designation: profile.designationLabel,
    branch: profile.branchLabel,
    year: profile.yearLabel,
    courseTitle: modal.courseTitle,
    answers: modal.answers,
    tabStrikes: forceReason === 'TAB_VIOLATION' ? Math.max(2, modal.tabStrikes) : modal.tabStrikes,
    projectUrl: forceReason === 'TAB_VIOLATION' ? '' : (modal.projectUrl || '').trim(),
    courseCompleted: getCourseProgress(COURSES.find((c) => c.id === modal.courseId) || { resources: [] }).pct === 100,
    completedSources: getCourseCompletedSourcesSnapshot(modal.courseId),
  };

  try {
    const res = await submitProctoredExam(payload);

    if (res.reason === 'INVALID_REPO' && !isAutoSubmit) {
      modal.submitting = false;
      modal.error = res.error || 'Invalid GitHub repository URL. Fix or clear it and submit again.';
      render();
      return;
    }

    if (res.passed && res.certificateRecord) {
      detachExamAntiCheatListeners();
      const record = {
        ...res.certificateRecord,
        // Snapshotted strictly OUTSIDE the HMAC-SHA256 signature payload
        ...(isValidPhotoDataUrl(state.user?.photoDataUrl)
          ? { studentPhotoDataUrl: state.user.photoDataUrl }
          : {}),
      };
      if (!state.user?.isDemo) {
        await saveSignedCertificateToFirestore(record);
      }
      state.userCertificates = {
        ...state.userCertificates,
        [record.courseId]: record,
      };
      delete state.examCooldowns[record.courseId];
      if (!state.user?.isDemo) {
        await syncUserPassportToFirestore();
      }
      state.examModal = null;
      launchConfettiBurst();
      showToast(`Passed ${record.score}/${record.total} (${Math.round((record.score / record.total) * 100)}%)! Official Certificate unlocked.`);
      openSignedCertificateModal(record);
      return;
    }

    // Fail / Tab Violation / Time Expired -> 24-hour cooldown (skipped on Firestore for demo mode)
    detachExamAntiCheatListeners();
    const unlockAt = Date.now() + 24 * 60 * 60 * 1000;
    const reason = forceReason === 'TAB_VIOLATION' ? 'TAB_VIOLATION' : res.reason || (isAutoSubmit ? 'TIME_EXPIRED' : 'BELOW_PASS_SCORE');
    if (state.user?.uid && !state.user.isDemo) {
      await setExamCooldown(state.user.uid, modal.courseId, unlockAt, reason);
    }
    if (!state.user?.isDemo) {
      state.examCooldowns = { ...state.examCooldowns, [modal.courseId]: unlockAt };
    }
    const total = Number(res.total || modal.questions?.length || 25);
    const score = Number(res.score ?? 0);
    const pct = Math.round((score / total) * 100);
    modal.submitting = false;
    modal.result = {
      passed: false,
      reason,
      score,
      total,
      message:
        reason === 'TAB_VIOLATION'
          ? 'Exam terminated due to switching tabs/windows twice. A 24-hour retry cooldown is now active.'
          : reason === 'TIME_EXPIRED'
          ? 'Exam submission arrived past the 45-minute deadline + 15s grace window. A 24-hour retry cooldown is now active.'
          : res.message || `You scored ${score}/${total} (${pct}%). Passing requires ≥ 20/25 (80%). Retry in 24 hours.`,
      unlockAt,
    };
    render();
  } catch (err) {
    if (forceReason === 'TAB_VIOLATION' || forceReason === 'TIME_EXPIRED' || isAutoSubmit) {
      detachExamAntiCheatListeners();
      const unlockAt = Date.now() + 24 * 60 * 60 * 1000;
      const reason = forceReason === 'TAB_VIOLATION' ? 'TAB_VIOLATION' : 'TIME_EXPIRED';
      if (state.user?.uid) {
        setExamCooldown(state.user.uid, modal.courseId, unlockAt, reason).catch(() => {});
      }
      state.examCooldowns = { ...state.examCooldowns, [modal.courseId]: unlockAt };
      modal.submitting = false;
      modal.result = {
        passed: false,
        reason,
        score: 0,
        total: modal.questions?.length || 25,
        message:
          reason === 'TAB_VIOLATION'
            ? 'Exam terminated due to tab switching violation. A 24-hour retry cooldown is now active.'
            : 'Exam time limit expired (45:00). A 24-hour retry cooldown is now active.',
        unlockAt,
      };
    } else {
      modal.submitting = false;
      modal.error = err?.message || 'Unable to grade exam right now. Please try again.';
    }
    render();
  }
}

function closeExamModal() {
  if (state.examModal && !state.examModal.result && !state.examModal.submitting && !state.examModal.loading && !state.examModal.loadError) {
    const confirmed = window.confirm(
      'Close the exam? Leaving now will not issue a certificate.'
    );
    if (!confirmed) return;
  }
  detachExamAntiCheatListeners();
  exitExamFullscreen();
  closeModalSmooth('[data-backdrop="exam"]', () => {
    state.examModal = null;
    render();
  });
}

function renderCourseActionButton(course, fullWidth = false) {
  const prog = getCourseProgress(course);
  const cert = getVerifiedCertForCourse(course.id);
  const widthStyle = fullWidth ? 'width:100%;' : '';
  if (cert) {
    return `<button type="button" class="btn btn-cert btn-sm course-cert-btn" style="${widthStyle}" data-open-course-cert="${escapeHtml(course.id)}">${icons.award} View Certificate</button>`;
  }
  if (prog.total > 0 && prog.pct === 100) {
    const cd = getCourseCooldownUnlockAt(course.id);
    if (cd > Date.now()) {
      return `<button type="button" class="btn cooldown-pill btn-sm" style="${widthStyle}" data-cooldown-course="${escapeHtml(course.id)}" disabled>${icons.lock} Retry in ${formatCooldownHHMMSS(cd - Date.now())}</button>`;
    }
    return `<button type="button" class="btn btn-primary btn-sm course-cta-btn" style="${widthStyle}" data-start-exam="${escapeHtml(course.id)}">${icons.shieldCheck} Take Verified Exam</button>`;
  }
  return '';
}

function toggleResourceCompleted(resourceId) {
  const prevActiveCourse = COURSES.find((c) => c.id === state.activeCourseId);
  const prevCourseDone = prevActiveCourse ? getCourseProgress(prevActiveCourse).pct === 100 : false;

  const current = new Set(getCompletedResourceIds());
  const markingDone = !current.has(resourceId);
  if (current.has(resourceId)) {
    current.delete(resourceId);
  } else {
    current.add(resourceId);
  }
  const nextIds = Array.from(current);
  if (state.user) {
    const completedMap = arrayToCompletedMap(nextIds);
    state.user = {
      ...state.user,
      completedResources: completedMap,
      completedResourceIds: nextIds,
    };
    if (!state.user.isDemo) {
      saveUserProfilePatch(state.user.uid, { completedResources: completedMap }).catch((err) => {
        console.error('Failed to sync completedResources:', err);
        showToast('Could not sync progress to cloud.');
      });
    }
  }

  const nowCourseDone = prevActiveCourse ? getCourseProgress(prevActiveCourse).pct === 100 : false;

  if (markingDone && !prevCourseDone && nowCourseDone) {
    showToast(`100% Personal Study Complete! Verified Assessment unlocked for ${prevActiveCourse.title}.`);
    if (state.user?.uid) {
      fetchExamCooldown(state.user.uid, prevActiveCourse.id).then((cd) => {
        if (cd?.unlockAt && Number(cd.unlockAt) > Date.now()) {
          state.examCooldowns = { ...state.examCooldowns, [prevActiveCourse.id]: Number(cd.unlockAt) };
        }
        render();
      });
    }
    render();
    return;
  }

  updateHuddleProgressDOM(resourceId);
}

function launchConfettiBurst() {
  document.getElementById('gg-confetti-layer')?.remove();
  const layer = document.createElement('div');
  layer.id = 'gg-confetti-layer';
  layer.className = 'confetti-layer';
  const colors = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
  for (let i = 0; i < 42; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    piece.style.animationDuration = `${1.6 + Math.random() * 1.1}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 3000);
}

function showInlineTooltip(anchorEl, msg) {
  document.getElementById('gg-inline-tip')?.remove();
  const tip = document.createElement('div');
  tip.id = 'gg-inline-tip';
  tip.className = 'cert-floating-tip';
  tip.textContent = msg;
  document.body.appendChild(tip);
  if (anchorEl) {
    const rect = anchorEl.getBoundingClientRect();
    tip.style.left = `${Math.min(window.innerWidth - 280, Math.max(16, rect.left + rect.width / 2 - 140))}px`;
    tip.style.top = `${Math.max(16, rect.top - 52)}px`;
  }
  setTimeout(() => tip.remove(), 1400);
}

function getAllResourcesFlattened() {
  return COURSES.flatMap((course) =>
    getCourseResources(course).map((res) => ({
      ...res,
      courseId: course.id,
      courseTitle: course.title,
    }))
  );
}

/* ==================================
   UI Render Functions
   ================================== */

function renderNavbar() {
  const isAdmin = isUserAdmin();
  const unread = getAdminUnreadCount();
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'catalog', label: 'Pathways & Courses' },
    { id: 'huddle', label: 'Resource Huddle' },
    { id: 'about', label: 'About' },
    ...(isAdmin ? [{ id: 'admin', label: `Master Console${unread ? ` (${unread})` : ''}` }] : []),
  ];

  const user = state.user;
  const userInitial = user ? escapeHtml(user.name.charAt(0).toUpperCase()) : '';
  const branchBadge = user?.branch ? getBranchShortLabel(user.branch) : 'Setup';

  return `
    <div class="navbar-wrap">
      <header class="navbar glass">
        <a href="#home" class="brand" data-nav="home">
          <span class="brand-mark">${icons.cap}</span>
          <span>Grad Guide</span>
        </a>

        <nav class="nav-links" aria-label="Main navigation">
          ${navItems
            .map(
              (item) => `
              <button type="button" class="nav-link ${state.view === item.id ? 'active' : ''}" data-nav="${item.id}">
                ${escapeHtml(item.label)}
              </button>
            `
            )
            .join('')}
        </nav>

        <div class="nav-actions">
          ${user?.isDemo ? `<span class="demo-mode-pill" title="Sandboxed demo account — edits reset on refresh">DEMO MODE · NOT SAVED</span>` : ''}
          ${renderThemeToggleBtn()}
          <button type="button" class="nav-search-btn" data-action="open-search" aria-label="Search courses and resources">
            ${icons.search}
            <span class="search-label">Search</span>
            <span class="kbd">⌘K</span>
          </button>

          ${
            user
              ? `
                <div class="user-menu-wrap">
                  <div class="user-pill-split">
                    <button type="button" class="user-avatar-btn" data-action="open-profile-modal" title="Edit Profile" aria-label="Open Edit Profile">
                      ${renderAvatarHtml({ photoUrl: user.photoDataUrl, name: user.name, className: 'user-avatar' })}
                    </button>
                    <button type="button" class="user-pill-trigger" data-action="toggle-user-menu" aria-expanded="${state.userMenuOpen}">
                      <span>${escapeHtml(user.name.split(' ')[0])}</span>
                      <span class="user-branch-tag">${escapeHtml(branchBadge)}</span>
                    </button>
                  </div>
                  ${
                    state.userMenuOpen
                      ? `
                        <div class="user-dropdown glass-strong" role="menu">
                          <div class="dropdown-header" style="display:flex;align-items:center;gap:10px;">
                            ${renderAvatarHtml({ photoUrl: user.photoDataUrl, name: user.name, className: 'dropdown-avatar' })}
                            <div style="min-width:0;flex:1;">
                              <div class="dropdown-name">${escapeHtml(user.name)}</div>
                              <div class="dropdown-email">${escapeHtml(user.email)}</div>
                            </div>
                          </div>
                          ${(() => {
                            const ov = getOverallProgress();
                            const verifiedCount = getAllVerifiedCerts().length;
                            return `
                              <div class="dropdown-progress">
                                <div class="mini-progress-meta" style="margin-bottom:6px;">
                                  <span>Personal Study Progress</span>
                                  <strong id="profile-progress-label">${ov.done}/${ov.total} · ${ov.pct}%</strong>
                                </div>
                                <div class="progress-track" style="height:7px;">
                                  <div class="progress-fill" id="profile-progress-bar" style="--p:${(ov.pct / 100).toFixed(4)};"></div>
                                </div>
                                <div style="margin-top:8px;font-size:0.75rem;color:var(--ink-muted);display:flex;justify-content:space-between;">
                                  <span>Verified Credentials</span>
                                  <strong style="color:var(--indigo);">${verifiedCount}</strong>
                                </div>
                                <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;">
                                  ${
                                    verifiedCount > 0
                                      ? `<button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-action="open-master-license">${icons.award} View Official Certificate</button>`
                                      : ''
                                  }
                                  <button type="button" class="btn btn-glass btn-sm" style="width:100%;" data-action="open-my-passport">
                                    ${icons.shieldCheck} My Skill Passport
                                  </button>
                                </div>
                              </div>
                            `;
                          })()}
                          <button type="button" class="dropdown-item" data-action="open-profile-modal">${icons.edit} Edit Profile</button>
                          <button type="button" class="dropdown-item" data-nav="catalog">My Selected Courses (${getSelectedCourseIds().length})</button>
                          <button type="button" class="dropdown-item" data-action="edit-designation">${icons.edit} Edit Designation</button>
                          <button type="button" class="dropdown-item danger" data-action="sign-out">Sign Out</button>
                        </div>
                      `
                      : ''
                  }
                </div>
              `
              : `<button type="button" class="btn btn-primary btn-sm" data-action="open-login">Log in</button>`
          }

          <button type="button" class="mobile-menu-btn" data-action="toggle-mobile-menu" aria-label="Toggle menu">
            ${state.mobileMenuOpen ? icons.close : icons.menu}
          </button>
        </div>
      </header>

      ${
        state.mobileMenuOpen
          ? `
            <div class="mobile-drawer glass-strong">
              ${navItems
                .map(
                  (item) => `
                  <button type="button" class="nav-link ${state.view === item.id ? 'active' : ''}" data-nav="${item.id}">
                    ${escapeHtml(item.label)}
                  </button>
                `
                )
                .join('')}
              ${
                user
                  ? `
                    <div class="mobile-drawer-divider"></div>
                    <button type="button" class="nav-link" data-action="toggle-theme">
                      ${state.theme === 'dark' ? icons.sun : icons.moon}
                      <span>${state.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                    </button>
                    <button type="button" class="nav-link" data-action="open-profile-modal">
                      ${renderAvatarHtml({ photoUrl: user.photoDataUrl, name: user.name, className: 'drawer-avatar' })}
                      <span>Edit Profile</span>
                    </button>
                    <button type="button" class="nav-link" data-action="open-bug-modal">${icons.bug} Report a Bug</button>
                    <button type="button" class="nav-link" data-action="open-suggest-modal">${icons.suggest} Suggest a Course</button>
                    <button type="button" class="nav-link" data-action="edit-designation">${icons.edit} Edit Designation</button>
                    <button type="button" class="nav-link danger" data-action="sign-out">Sign Out</button>
                  `
                  : ''
              }
            </div>
          `
          : ''
      }
    </div>
  `;
}

function renderDesignationBar() {
  if (!state.user?.onboardingComplete) return '';
  const branchInfo = getBranchInfo(state.user.branch);
  const yearInfo = getYearInfo(state.user.year);
  const branchLabel = branchInfo ? branchInfo.label : state.user.branch;
  const yearLabel = yearInfo?.label || state.user.year;
  const yearBadge = yearInfo?.badge || yearLabel;
  return `
    <div class="designation-bar glass">
      <div class="designation-meta">
        <span class="designation-pill">${escapeHtml(branchLabel)}</span>
        <span class="designation-dot" aria-hidden="true"></span>
        <span class="designation-year">${escapeHtml(yearLabel)}</span>
        <span class="designation-sep" aria-hidden="true">·</span>
        <span class="designation-note">Tailored roadmaps &amp; resources</span>
      </div>
      <button type="button" class="btn btn-glass btn-sm" data-action="edit-designation">
        ${icons.edit} Edit (${escapeHtml(getBranchShortLabel(state.user.branch))} · ${escapeHtml(yearBadge)})
      </button>
    </div>
  `;
}

function renderCourseCard(course, idx = 0) {
  const enrolled = getSelectedCourseIds().includes(course.id);
  const progress = getCourseProgress(course);
  const resources = getCourseResources(course);
  const uniquePlatforms = [...new Set(resources.map((r) => r.platform))];
  const recommended = isCourseRecommended(course);
  const branchCodes = course.branches.slice(0, 3).map((b) => b.toUpperCase()).join(' · ') + (course.branches.length > 3 ? ' +' : '');

  return `
    <article class="course-card glass glass-card" style="--i:${Math.min(idx, 10)};">
      <div class="card-meta-row">
        <span class="card-meta-left">${escapeHtml(branchCodes)} · ${escapeHtml(course.duration)}</span>
        <span class="card-meta-right ${recommended ? 'is-recommended' : ''}">
          ${recommended ? `<span class="meta-status-dot" aria-hidden="true"></span>Recommended` : escapeHtml(course.level)}
        </span>
      </div>

      <h3 class="course-title">
        <button type="button" style="text-align:left;" data-open-huddle="${escapeHtml(course.id)}">
          ${escapeHtml(course.title)}
        </button>
      </h3>
      <p class="course-summary">${escapeHtml(course.summary)}</p>

      <div class="card-platforms">
        ${uniquePlatforms
          .map((p) => `<span class="platform-chip">${escapeHtml(p)}</span>`)
          .join('')}
        ${(course.referenceMaterials || []).length ? `<span class="platform-chip ref-count-chip">· ${course.referenceMaterials.length} Free Notes</span>` : ''}
      </div>

      <div class="mini-progress-wrap">
        <div class="mini-progress-meta">
          <span>Study Progress</span>
          <span>${progress.done}/${progress.total} (${progress.pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="--p:${(progress.pct / 100).toFixed(4)};"></div>
        </div>
      </div>

      ${
        progress.total > 0 && progress.pct === 100 && !getVerifiedCertForCourse(course.id)
          ? `
            <div class="course-footer course-footer-stacked">
              <div class="course-footer-top">
                <button type="button" class="btn ${enrolled ? 'btn-enrolled' : 'btn-glass'} btn-sm course-select-pill" data-toggle-enroll="${escapeHtml(course.id)}">
                  ${enrolled ? `${icons.check} Selected` : '+ Select Course'}
                </button>
                ${renderGeminiBadge({ text: 'Exams powered by Gemini', size: 'sm' })}
              </div>
              ${renderCourseActionButton(course, true)}
            </div>
          `
          : `
            <div class="course-footer">
              <button type="button" class="btn ${enrolled ? 'btn-enrolled' : 'btn-glass'} btn-sm course-select-pill" data-toggle-enroll="${escapeHtml(course.id)}">
                ${enrolled ? `${icons.check} Selected` : '+ Select Course'}
              </button>
              ${
                renderCourseActionButton(course) ||
                `<button type="button" class="btn btn-primary btn-sm course-cta-btn" data-open-huddle="${escapeHtml(course.id)}">Open Huddle ${icons.arrowRight}</button>`
              }
            </div>
          `
      }
    </article>
  `;
}

function renderTargetRoleReadinessCard() {
  if (!state.user) return '';
  const { roles, activeRole, required, passedIds, readinessPct, nextCourse } = getRoleReadiness();
  const passportUrl = `https://miniproject-chi-eight.vercel.app/api/share?passport=${encodeURIComponent(state.user.uid)}`;
  const directPassportUrl = `${window.location.origin}/?passport=${encodeURIComponent(state.user.uid)}`;
  const verifiedCount = getAllVerifiedCerts().length;

  return `
    <div class="readiness-card glass reveal-observe">
      <div class="readiness-head">
        <div>
          <div class="section-eyebrow" style="margin-bottom:4px;">Career Readiness &amp; Skill Passport</div>
          <h2 class="progress-overview-title">${escapeHtml(activeRole?.role || 'Target Role')}</h2>
          <p class="readiness-sub">
            ${passedIds.length}/${required.length} required proctored credentials verified · ${verifiedCount} total signed certificates
          </p>
        </div>
        <div class="readiness-controls">
          <select id="target-role-select" class="form-input form-select readiness-select" aria-label="Select target role">
            ${roles
              .map(
                (r) => `<option value="${escapeHtml(r.role)}" ${r.role === activeRole?.role ? 'selected' : ''}>${escapeHtml(r.role)}</option>`
              )
              .join('')}
          </select>
          <span class="progress-pct-pill">${readinessPct}% Ready</span>
        </div>
      </div>

      <div class="progress-track" style="height:10px;margin-top:12px;">
        <div class="progress-fill" style="--p:${(readinessPct / 100).toFixed(4)};"></div>
      </div>

      <div class="readiness-footer">
        <div class="readiness-next">
          ${
            nextCourse
              ? `Next recommended: <button type="button" class="entry-inline-link" data-open-huddle="${escapeHtml(nextCourse.id)}">${escapeHtml(nextCourse.title)} →</button>`
              : `<span style="color:#047857;font-weight:700;">✓ All target role credentials verified!</span>`
          }
          ${
            verifiedCount < 1
              ? `<div style="font-size:0.74rem;color:var(--ink-subtle);margin-top:4px;">${icons.lock} Pass at least 1 proctored course exam (≥ 20/25) to unlock Master License.</div>`
              : ''
          }
        </div>
        <div class="readiness-actions">
          ${
            verifiedCount > 0
              ? `
                <button type="button" class="btn btn-cert btn-sm" data-action="open-master-license">
                  ${icons.award} Master Skill License
                </button>
                <button type="button" class="btn-linkedin" data-action="linkedin-add-master-license">
                  ${icons.linkedin} Add Master Digital License to LinkedIn
                </button>
              `
              : `
                <button type="button" class="btn btn-glass btn-sm" disabled title="Complete 1 course and pass its proctored exam first">
                  ${icons.lock} Master Skill License
                </button>
                <button type="button" class="btn btn-glass btn-sm" disabled title="Complete 1 course and pass its proctored exam first">
                  ${icons.lock} Add Master Digital License
                </button>
              `
          }
          <a href="${escapeHtml(directPassportUrl)}" class="btn btn-glass btn-sm" data-action="open-my-passport">
            ${icons.shieldCheck} View Passport
          </a>
          <button type="button" class="btn btn-primary btn-sm" data-action="share-passport" data-passport-share-url="${escapeHtml(passportUrl)}" ${verifiedCount < 1 ? 'disabled title="Complete 1 verified course first"' : ''}>
            ${verifiedCount < 1 ? icons.lock : icons.share} Share Passport
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderOverallProgressCard() {
  const ov = getOverallProgress();
  const selectedIds = getSelectedCourseIds();
  const trackedCourses = (selectedIds.length ? COURSES.filter((c) => selectedIds.includes(c.id)) : COURSES).slice(0, 3);
  const verifiedCerts = getAllVerifiedCerts();

  return `
    ${
      verifiedCerts.length > 0
        ? `
          <div class="celebration-banner glass reveal-observe">
            <div class="celebration-content">
              <div class="celebration-icon">${icons.award}</div>
              <div>
                <div class="celebration-title">${verifiedCerts.length} Verified Proctored Credential${verifiedCerts.length === 1 ? '' : 's'} Earned!</div>
                <div class="celebration-sub">Your cryptographically signed certificate${verifiedCerts.length === 1 ? ' is' : 's are'} ready to add to LinkedIn Profile &amp; share with recruiters.</div>
              </div>
            </div>
            <div class="celebration-actions">
              <button type="button" class="btn btn-cert btn-sm" data-action="open-master-license">
                ${icons.award} View Official Certificate
              </button>
              <button type="button" class="btn btn-glass btn-sm" data-action="open-my-passport">
                ${icons.shieldCheck} Skill Passport
              </button>
            </div>
          </div>
        `
        : ''
    }
    <div class="progress-overview-card glass reveal-observe">
      <div class="progress-overview-main">
        <div class="progress-overview-head">
          <div>
            <div class="section-eyebrow" style="margin-bottom:4px;">${escapeHtml(ov.scopeLabel)} · Personal Study Progress</div>
            <h2 class="progress-overview-title">Your Personal Study Progress</h2>
          </div>
          <div class="progress-overview-right">
            <span class="progress-pct-pill" id="overall-progress-label">${ov.done}/${ov.total} · ${ov.pct}%</span>
            ${
              verifiedCerts.length > 0
                ? `<button type="button" class="btn btn-cert btn-sm" data-action="open-master-license">${icons.award} View Certificate</button>`
                : ''
            }
          </div>
        </div>
        <div class="progress-track" style="height:12px;margin-top:14px;">
          <div class="progress-fill" id="overall-progress-bar" style="--p:${(ov.pct / 100).toFixed(4)};"></div>
        </div>
        <div style="font-size:0.8rem;color:var(--ink-muted);margin-top:8px;">
          Complete 100% of a course's free resources to unlock its 45-minute proctored exam (≥ 20/25 to earn a verified credential).
        </div>
        ${
          trackedCourses.length
            ? `
              <div class="progress-course-strip">
                ${trackedCourses
                  .map((c) => {
                    const p = getCourseProgress(c);
                    const cert = getVerifiedCertForCourse(c.id);
                    const actionAttr = cert
                      ? `data-open-course-cert="${escapeHtml(c.id)}"`
                      : `data-open-huddle="${escapeHtml(c.id)}"`;
                    return `
                      <button type="button" class="progress-mini-item" ${actionAttr} title="${cert ? 'View verified certificate for ' + escapeHtml(c.title) : 'Open ' + escapeHtml(c.title) + ' in Resource Huddle'}">
                        <div class="progress-mini-head">
                          <span class="progress-mini-title">${escapeHtml(c.title)}</span>
                          <span class="progress-mini-pct">${cert ? icons.award : ''}<span>${p.pct}%</span></span>
                        </div>
                        <div class="progress-track progress-mini-track">
                          <div class="progress-fill" style="--p:${(p.pct / 100).toFixed(4)};"></div>
                        </div>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            `
            : ''
        }
      </div>
    </div>
    ${renderTargetRoleReadinessCard()}
  `;
}

function renderHomeView() {
  const totalResources = getAllResourcesFlattened().length;
  const selectedIds = getSelectedCourseIds();
  const selectedCourses = COURSES.filter((c) => selectedIds.includes(c.id));
  const recommendedCourses = state.user?.onboardingComplete
    ? COURSES.filter((c) => isCourseRecommended(c)).slice(0, 6)
    : COURSES.slice(0, 6);

  return `
    <div class="view-stage">
      <section class="hero">
        <div class="container">
          <div class="hero-eyebrow glass stagger-item" style="--i:0;">
            <span class="eyebrow-dot"></span>
            <span>Career Guidance for College Students &amp; Freshers</span>
          </div>

          <h1 class="hero-title hero-enter">
            One clear <span class="hero-brand-shimmer">Grad Guide</span> across every learning platform.
          </h1>

          <p class="hero-subtitle hero-enter" style="--delay:60ms;">
            Pick your branch and year, enroll in curated courses, and learn from free &amp; audited resources huddled from YouTube, Coursera, NPTEL, freeCodeCamp, edX, Khan Academy, and Official Docs.
          </p>

          <form class="hero-search-wrap hero-enter" style="--delay:110ms;" id="hero-search-form">
            <div class="search-bar glass-strong">
              <span class="search-icon">${icons.search}</span>
              <input
                id="hero-search-input"
                class="search-input"
                type="text"
                placeholder="Search DSA, C, NPTEL, docs..."
                value="${escapeHtml(state.heroQuery)}"
                autocomplete="off"
              />
              <span class="kbd" style="margin-right:4px;">⌘K</span>
              <button type="submit" class="btn btn-primary search-submit-btn hero-circle-arrow-btn" aria-label="Search">
                ${icons.arrowRight}
              </button>
            </div>
          </form>

          <div class="hero-cta-row stagger-item" style="--i:4;">
            <button type="button" class="btn btn-primary btn-lg" data-nav="catalog">
              Browse Pathways &amp; Courses ${icons.arrowRight}
            </button>
            <button type="button" class="btn btn-glass btn-lg" data-nav="huddle">
              Open Resource Huddle
            </button>
            ${
              !state.user
                ? `<button type="button" class="btn btn-glass btn-lg" data-action="open-login">Sign In / Create Account</button>`
                : ''
            }
          </div>

          <div class="gemini-trust-strip stagger-item" style="--i:4;">
            ${renderGeminiBadge({ text: 'Exams powered by Gemini', variant: 'hero' })}
          </div>

          <div class="stats-strip">
            <div class="stat-glass glass">
              <div class="stat-value" data-count-target="${BRANCHES.length}" data-count-suffix="">${BRANCHES.length}</div>
              <div class="stat-label">Academic Branches</div>
            </div>
            <div class="stat-glass glass">
              <div class="stat-value" data-count-target="${COURSES.length}" data-count-suffix="">${COURSES.length}</div>
              <div class="stat-label">Curated Courses</div>
            </div>
            <div class="stat-glass glass">
              <div class="stat-value" data-count-target="${totalResources}" data-count-suffix="+">${totalResources}+</div>
              <div class="stat-label">Huddled Resources</div>
            </div>
            <div class="stat-glass glass">
              <div class="stat-value" data-count-target="${ACADEMY_PARTNERS.length}" data-count-suffix="">${ACADEMY_PARTNERS.length}</div>
              <div class="stat-label">Top Free Academies</div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${renderDesignationBar()}

          <div class="pricing-filter-row" role="group" aria-label="Filter courses by pricing">
            <div class="pricing-segmented">
              <button type="button" class="pricing-chip ${state.catalogPricing === 'all' ? 'active' : ''}" data-pricing-catalog="all">All</button>
              <button type="button" class="pricing-chip ${state.catalogPricing === 'free' ? 'active' : ''}" data-pricing-catalog="free">Free</button>
              <button type="button" class="pricing-chip ${state.catalogPricing === 'paid' ? 'active' : ''}" data-pricing-catalog="paid">Paid (Optional)</button>
            </div>
            <p class="paid-optional-note">Free resources unlock 100% progress &amp; your exam. Paid tracks are optional career-recommended credentials.</p>
          </div>
          ${renderOverallProgressCard()}

          ${
            selectedCourses.length
              ? `
                <div style="margin-bottom:44px;">
                  <div class="section-header">
                    <div>
                      <div class="section-eyebrow">My Selected Courses</div>
                      <h2 class="section-title">Continue your learning huddle</h2>
                    </div>
                    <button type="button" class="btn btn-glass btn-sm" data-nav="huddle">Open Full Huddle ${icons.arrowRight}</button>
                  </div>
                  <div class="grid-3">
                    ${selectedCourses.map((c, idx) => renderCourseCard(c, idx)).join('')}
                  </div>
                </div>
              `
              : ''
          }

          <div class="section-header">
            <div>
              <div class="section-eyebrow">${state.user?.onboardingComplete ? 'Matched to Your Profile' : 'Featured Curated Catalog'}</div>
              <h2 class="section-title">${state.user?.onboardingComplete ? 'Recommended for Your Branch & Year' : 'Top Courses Across All Branches'}</h2>
            </div>
            <button type="button" class="btn btn-glass btn-sm" data-nav="catalog">View All ${COURSES.length} Courses ${icons.arrowRight}</button>
          </div>

          <div class="grid-3">
            ${recommendedCourses.map((c, idx) => renderCourseCard(c, idx)).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderCatalogView() {
  const { activeBranch, branchLabel, branchCourses, otherGroups } = getBranchPartitionedCourses();
  const q = state.heroQuery.trim().toLowerCase();
  const matchQuery = (c) => {
    if (!q) return true;
    const resources = getCourseResources(c);
    return [c.title, c.summary, ...c.branches, ...resources.map((r) => `${r.title} ${r.platform} ${r.provider}`)]
      .join(' ')
      .toLowerCase()
      .includes(q);
  };
  const visibleBranchCourses = branchCourses.filter((c) => {
    if (!matchQuery(c)) return false;
    if (state.catalogScope === 'recommended' && state.user?.onboardingComplete) {
      if (!isCourseRecommended(c)) return false;
    }
    if (state.selectedYearFilter !== 'all' && !c.years.includes(state.selectedYearFilter)) return false;
    if (state.catalogPricing !== 'all') {
      const resList = getCourseResources(c);
      if (state.catalogPricing === 'paid') {
        if (!resList.some((r) => isPaidResource(r))) return false;
      } else if (state.catalogPricing === 'free') {
        if (!resList.some((r) => !isPaidResource(r))) return false;
      }
    }
    return true;
  });

  const selectedIds = getSelectedCourseIds();
  const myCourses = COURSES.filter((c) => selectedIds.includes(c.id));

  return `
    <div class="view-stage">
      <section class="section" style="padding-top:34px;">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">Pathways &amp; Courses · ${escapeHtml(branchLabel)}</div>
              <h1 class="section-title">Curated Courses for Your Branch</h1>
              <p class="section-desc" style="margin-top:8px;">
                Showing strictly <strong>${escapeHtml(branchLabel)}</strong> courses so your workspace stays uncluttered. Explore other disciplines optionally below.
              </p>
            </div>
            ${
              state.user?.onboardingComplete
                ? `
                  <div class="toggle-pill-group">
                    <button type="button" class="toggle-pill ${state.catalogScope === 'recommended' ? 'active' : ''}" data-scope="recommended">
                      My Year (${branchCourses.filter((c) => isCourseRecommended(c)).length})
                    </button>
                    <button type="button" class="toggle-pill ${state.catalogScope === 'all' ? 'active' : ''}" data-scope="all">
                      All ${escapeHtml(activeBranch.toUpperCase())} (${branchCourses.length})
                    </button>
                  </div>
                `
                : ''
            }
          </div>

          ${renderDesignationBar()}

          <div class="pricing-filter-row" role="group" aria-label="Filter courses by pricing">
            <div class="pricing-segmented">
              <button type="button" class="pricing-chip ${state.catalogPricing === 'all' ? 'active' : ''}" data-pricing-catalog="all">All</button>
              <button type="button" class="pricing-chip ${state.catalogPricing === 'free' ? 'active' : ''}" data-pricing-catalog="free">Free</button>
              <button type="button" class="pricing-chip ${state.catalogPricing === 'paid' ? 'active' : ''}" data-pricing-catalog="paid">Paid (Optional)</button>
            </div>
            <p class="paid-optional-note">Free resources unlock 100% progress &amp; your exam. Paid tracks are optional career-recommended credentials.</p>
          </div>

          ${
            myCourses.length
              ? `
                <div class="glass" style="padding:18px 20px;border-radius:var(--r-lg);margin-bottom:26px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
                    <strong style="font-family:var(--font-display);font-size:1.02rem;">My Selected Courses (${myCourses.length})</strong>
                    <button type="button" class="btn btn-primary btn-sm" data-open-huddle="${escapeHtml(myCourses[0].id)}">Open Huddle ${icons.arrowRight}</button>
                  </div>
                  <div class="chip-row">
                    ${myCourses
                      .map((c) => {
                        const prog = getCourseProgress(c);
                        return `<button type="button" class="filter-chip" data-open-huddle="${escapeHtml(c.id)}">${escapeHtml(c.title)} · ${prog.pct}%</button>`;
                      })
                      .join('')}
                  </div>
                </div>
              `
              : ''
          }

          ${
            visibleBranchCourses.length
              ? `<div class="grid-3">${visibleBranchCourses.map((c, idx) => renderCourseCard(c, idx)).join('')}</div>`
              : `
                <div class="empty-state glass">
                  <h3 style="font-family:var(--font-display);margin-bottom:8px;">No courses matched those filters</h3>
                  <p style="color:var(--ink-muted);margin-bottom:16px;">Switch to All ${escapeHtml(activeBranch.toUpperCase())} or clear your search keywords.</p>
                  <button type="button" class="btn btn-primary btn-sm" data-action="reset-catalog-filters">Show All ${escapeHtml(activeBranch.toUpperCase())} Courses</button>
                </div>
              `
          }

          ${
            otherGroups.length
              ? `
                <div class="other-branches-accordion glass" style="margin-top:34px;border-radius:var(--r-lg);overflow:hidden;">
                  <button type="button" class="accordion-toggle" data-action="toggle-catalog-other-branches" aria-expanded="${state.catalogOtherOpen}">
                    <span>Explore Other Branches (Optional) · ${otherGroups.reduce((n, g) => n + g.courses.length, 0)} courses</span>
                    <span>${state.catalogOtherOpen ? '▲ Hide' : '▼ Show'}</span>
                  </button>
                  ${
                    state.catalogOtherOpen
                      ? `
                        <div class="accordion-body" style="padding:18px 20px;">
                          ${otherGroups
                            .map(
                              (grp) => `
                              <div style="margin-bottom:24px;">
                                <div class="section-eyebrow" style="margin-bottom:10px;">${escapeHtml(grp.label)}</div>
                                <div class="grid-3">
                                  ${grp.courses.map((c, idx) => renderCourseCard(c, idx)).join('')}
                                </div>
                              </div>
                            `
                            )
                            .join('')}
                        </div>
                      `
                      : ''
                  }
                </div>
              `
              : ''
          }
        </div>
      </section>
    </div>
  `;
}

function renderHuddleView() {
  const selectedIds = getSelectedCourseIds();
  const { branchLabel, branchCourses } = getBranchPartitionedCourses();
  const activeCourse =
    COURSES.find((c) => c.id === state.activeCourseId) || branchCourses[0] || COURSES[0];
  const progress = getCourseProgress(activeCourse);
  const completedIds = getCompletedResourceIds();
  const enrolled = selectedIds.includes(activeCourse.id);
  const courseResources = getCourseResources(activeCourse);

  const visibleResources = courseResources.filter((r) => {
    if (state.activePlatform !== 'All' && r.platform !== state.activePlatform) return false;
    if (state.huddlePricing === 'free' && isPaidResource(r)) return false;
    if (state.huddlePricing === 'paid' && !isPaidResource(r)) return false;
    return true;
  });
  const refMaterials = Array.isArray(activeCourse.referenceMaterials) ? activeCourse.referenceMaterials : [];

  return `
    <div class="view-stage">
      <section class="section" style="padding-top:34px;">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">Multi-Platform Resource Huddle · ${escapeHtml(branchLabel)}</div>
              <h1 class="section-title">All Best Free Sources, Huddled Together</h1>
              <p class="section-desc" style="margin-top:8px;">
                Switch courses cleanly with View Options, filter by academy, launch original sources, and track real progress.
              </p>
            </div>
            <button type="button" class="btn btn-glass btn-sm" data-nav="catalog">← Back to Courses</button>
          </div>

          <div class="active-course-selector-bar glass">
            <div style="min-width:0;flex:1;">
              <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-subtle);">Selected Course</div>
              <div class="active-course-indicator-name">${escapeHtml(activeCourse.title)}</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-action="open-course-picker">
              ${icons.layers} View Options (${branchCourses.length})
            </button>
          </div>

          <div class="huddle-course-header glass">
            <div style="flex:1;min-width:260px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <span class="badge badge-indigo">${escapeHtml(activeCourse.branches.map((b) => b.toUpperCase()).join(' · '))}</span>
                <span class="badge badge-sky">${escapeHtml(activeCourse.duration)}</span>
                <span class="badge badge-slate">${escapeHtml(activeCourse.level)}</span>
              </div>
              <h2 style="font-family:var(--font-display);font-size:clamp(1.45rem,2.6vw,1.95rem);letter-spacing:-0.025em;margin-bottom:8px;">
                ${escapeHtml(activeCourse.title)}
              </h2>
              <p style="font-size:0.92rem;color:var(--ink-muted);max-width:650px;margin-bottom:14px;">
                ${escapeHtml(activeCourse.summary)}
              </p>
              <button type="button" class="btn ${enrolled ? 'btn-enrolled' : 'btn-primary'} btn-sm" data-toggle-enroll="${escapeHtml(activeCourse.id)}">
                ${enrolled ? `${icons.check} Enrolled in My Selected Courses` : '+ Add to My Selected Courses'}
              </button>
            </div>

            <div class="huddle-progress-box">
              <div class="mini-progress-meta" style="margin-bottom:8px;">
                <span>Personal Study Progress</span>
                <strong id="huddle-progress-label">${progress.done}/${progress.total} · ${progress.pct}%</strong>
              </div>
              <div class="progress-track" style="height:10px;">
                <div class="progress-fill" id="huddle-progress-bar" style="--p:${(progress.pct / 100).toFixed(4)};"></div>
              </div>
              ${(() => {
                const elig = checkCourseLinkedInEligibility(activeCourse.id);
                return `
                  <div class="unlock-checklist">
                    <div class="unlock-step ${elig.progressComplete ? 'done' : ''}">
                      <span>${elig.progressComplete ? '✓' : '1'}</span>
                      <span>Step 1: Complete all free resources (${progress.done}/${progress.total})${progress.optionalTotal > 0 ? ` · ${progress.optionalDone}/${progress.optionalTotal} bonus` : ''}</span>
                    </div>
                    <div class="unlock-step ${elig.passedExam ? 'done' : ''}">
                      <span>${elig.passedExam ? '✓' : '2'}</span>
                      <span>Step 2: Pass 45-min Proctored Exam (≥ 20/25)</span>
                    </div>
                  </div>
                  <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
                    <div class="exam-powered-row">
                      ${renderGeminiBadge({ text: 'Exams powered by Gemini', variant: 'banner' })}
                    </div>
                    ${renderCourseActionButton(activeCourse, true)}
                    ${
                      elig.eligible
                        ? ''
                        : `<button type="button" class="btn btn-glass btn-sm" style="width:100%;" disabled title="${escapeHtml(LOCKED_LICENSE_MSG)}">${icons.lock} Add to LinkedIn Licenses (Locked)</button>`
                    }
                  </div>
                `;
              })()}
            </div>
          </div>

          <div class="huddle-filter-toolbar">
            <div class="chip-row" aria-label="Platform filter">
              ${PLATFORMS.map(
                (p) => `
                <button type="button" class="filter-chip ${state.activePlatform === p.id ? 'active' : ''}" data-platform="${escapeHtml(p.id)}">
                  ${escapeHtml(p.label)}
                </button>
              `
              ).join('')}
            </div>
            <div class="pricing-filter-row huddle-pricing-row" role="group" aria-label="Filter resources by pricing">
              <div class="pricing-segmented">
                <button type="button" class="pricing-chip ${state.huddlePricing === 'all' ? 'active' : ''}" data-pricing-huddle="all">All</button>
                <button type="button" class="pricing-chip ${state.huddlePricing === 'free' ? 'active' : ''}" data-pricing-huddle="free">Free</button>
                <button type="button" class="pricing-chip ${state.huddlePricing === 'paid' ? 'active' : ''}" data-pricing-huddle="paid">Paid (Optional)</button>
              </div>
              <p class="paid-optional-note">Paid certifications are optional bonus tracks and never block exam unlock.</p>
            </div>
          </div>

          ${
            visibleResources.length
              ? (() => {
                  const videoItems = visibleResources.filter((r) => Boolean(r.videoId));
                  const readingItems = visibleResources.filter((r) => !r.videoId);
                  return `
                    ${
                      videoItems.length
                        ? `
                          <div class="huddle-subsection">
                            <div class="huddle-subhead">
                              <h3 class="huddle-subtitle">Video Lectures</h3>
                              <span class="huddle-subcount">${videoItems.length}</span>
                            </div>
                            <div class="grid-3 huddle-video-grid">
                              ${videoItems
                                .map((res) => {
                                  const done = completedIds.includes(res.id);
                                  const isPaid = isPaidResource(res);
                                  const thumbUrl = `https://i.ytimg.com/vi/${res.videoId}/hqdefault.jpg`;
                                  return `
                                    <article class="resource-card video-resource-card glass glass-card ${done ? 'completed' : ''} ${isPaid ? 'is-paid-card' : ''}" data-resource-card="${escapeHtml(res.id)}">
                                      <button type="button" class="video-thumb-btn" data-watch-video="${escapeHtml(res.videoId)}" data-watch-course="${escapeHtml(activeCourse.id)}" aria-label="Watch ${escapeHtml(res.title)} here">
                                        <img src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(res.title)}" class="video-thumb-img" loading="lazy" />
                                        <div class="gg-thumb-play-layer"><span class="gg-thumb-play-btn" aria-hidden="true"><svg viewBox="0 0 24 24"><polygon points="8,5 19,12 8,19" /></svg></span></div>
                                        ${res.tag ? `<span class="video-style-badge">${escapeHtml(res.tag)}</span>` : ''}
                                      </button>
                                      <div class="video-card-body">
                                        <div class="card-meta-row">
                                          <span class="platform-chip">YouTube</span>
                                          <span class="meta-cost-tag ${isPaid ? 'pricing-paid' : 'pricing-free'}">${isPaid ? 'Paid · Optional' : 'Free'}</span>
                                        </div>
                                        ${res.careerRecommended ? `<div class="career-rec-tag">Career Recommended</div>` : ''}
                                        <h3 class="resource-title">${escapeHtml(res.title)}</h3>
                                        <div class="resource-meta">${escapeHtml(res.provider)}</div>
                                        <div class="video-card-actions">
                                          <button type="button" class="btn btn-primary btn-sm" data-watch-video="${escapeHtml(res.videoId)}" data-watch-course="${escapeHtml(activeCourse.id)}">
                                            Watch Here
                                          </button>
                                          <a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">
                                            YouTube ${icons.external}
                                          </a>
                                        </div>
                                        <div class="resource-actions">
                                          <label class="check-toggle ${done ? 'checked' : ''}" data-check-label="${escapeHtml(res.id)}" data-is-paid="${isPaid ? '1' : '0'}">
                                            <input type="checkbox" ${done ? 'checked' : ''} data-complete-resource="${escapeHtml(res.id)}" />
                                            <span class="check-box"><span class="check-svg">${icons.check}</span></span>
                                            <span>${isPaid ? (done ? 'Completed (Bonus)' : 'Mark Bonus Done') : (done ? 'Completed' : 'Mark Completed')}</span>
                                          </label>
                                        </div>
                                      </div>
                                    </article>
                                  `;
                                })
                                .join('')}
                            </div>
                          </div>
                        `
                        : ''
                    }
                    ${
                      readingItems.length
                        ? `
                          <div class="huddle-subsection">
                            <div class="huddle-subhead">
                              <h3 class="huddle-subtitle">Courses, Reading &amp; Docs</h3>
                              <span class="huddle-subcount">${readingItems.length}</span>
                            </div>
                            <div class="grid-3 huddle-reading-grid">
                              ${readingItems
                                .map((res) => {
                                  const done = completedIds.includes(res.id);
                                  const isPaid = isPaidResource(res);
                                  const metaParts = [res.provider, res.duration].filter(Boolean);
                                  return `
                                    <article class="resource-card reading-resource-card glass glass-card ${done ? 'completed' : ''} ${isPaid ? 'is-paid-card' : ''}" data-resource-card="${escapeHtml(res.id)}">
                                      <div class="reading-card-banner ${platformClass(res.platform)}">
                                        <div class="reading-banner-top">
                                          <span class="reading-platform-name">${escapeHtml(res.platform)}</span>
                                          <span class="reading-cost-badge ${isPaid ? 'pricing-paid' : 'pricing-free'}">${isPaid ? 'Paid · Optional' : escapeHtml(res.cost || 'Free')}</span>
                                        </div>
                                        <div class="reading-provider-line">${escapeHtml(res.provider || 'Official Curriculum & Docs')}</div>
                                      </div>
                                      <div class="reading-card-body">
                                        ${res.careerRecommended ? `<div class="career-rec-tag">Career Recommended</div>` : ''}
                                        <h3 class="resource-title">${escapeHtml(res.title)}</h3>
                                        <div class="resource-meta">${escapeHtml(metaParts.join(' · ') || 'Structured course & reference')}</div>
                                        <div class="resource-actions">
                                          <label class="check-toggle ${done ? 'checked' : ''}" data-check-label="${escapeHtml(res.id)}" data-is-paid="${isPaid ? '1' : '0'}">
                                            <input type="checkbox" ${done ? 'checked' : ''} data-complete-resource="${escapeHtml(res.id)}" />
                                            <span class="check-box"><span class="check-svg">${icons.check}</span></span>
                                            <span>${isPaid ? (done ? 'Completed (Bonus)' : 'Mark Bonus Done') : (done ? 'Completed' : 'Mark Completed')}</span>
                                          </label>
                                          <a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">
                                            Open Source ${icons.external}
                                          </a>
                                        </div>
                                      </div>
                                    </article>
                                  `;
                                })
                                .join('')}
                            </div>
                          </div>
                        `
                        : ''
                    }
                  `;
                })()
              : `
                <div class="empty-state glass">
                  <h3 style="font-family:var(--font-display);margin-bottom:6px;">No matching resources for this filter</h3>
                  <p style="color:var(--ink-muted);margin-bottom:16px;">Reset your platform or pricing filter to view every huddled source for ${escapeHtml(activeCourse.title)}.</p>
                  <button type="button" class="btn btn-primary btn-sm" data-action="reset-huddle-filters">Show All Resources</button>
                </div>
              `
          }

          ${
            refMaterials.length
              ? `
                <section class="ref-materials-panel glass" aria-label="Free Reference Materials">
                  <div class="ref-panel-head">
                    <div>
                      <div class="section-eyebrow" style="margin-bottom:4px;">Open Access · No Login Needed</div>
                      <h3 class="huddle-subtitle">Free Reference Materials</h3>
                    </div>
                    <span class="huddle-subcount">${refMaterials.length} Notes &amp; Docs</span>
                  </div>
                  <div class="ref-materials-grid">
                    ${refMaterials
                      .map((ref) => {
                        const typeStr = String(ref.type || '').toLowerCase();
                        const refIcon = typeStr.includes('doc') || typeStr.includes('sheet')
                          ? icons.code
                          : typeStr.includes('roadmap') || typeStr.includes('guide')
                          ? icons.compass
                          : icons.fileText;
                        return `
                          <a href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer" class="ref-material-card glass-card">
                            <div class="ref-card-top">
                              <span class="ref-card-icon" aria-hidden="true">${refIcon}</span>
                              <div class="ref-card-chips">
                                <span class="gg-pill gg-pill-free">Free</span>
                                ${ref.type ? `<span class="gg-pill gg-pill-type">${escapeHtml(ref.type)}</span>` : ''}
                                <span class="gg-pill gg-pill-source">${escapeHtml(ref.source || 'Open Resource')}</span>
                              </div>
                            </div>
                            <div class="ref-card-title">${escapeHtml(ref.title)}</div>
                            ${ref.description ? `<p class="ref-card-desc">${escapeHtml(ref.description)}</p>` : ''}
                            <div class="ref-card-action">Open Material ${icons.external}</div>
                          </a>
                        `;
                      })
                      .join('')}
                  </div>
                </section>
              `
              : ''
          }

          ${
            state.user
              ? renderRepoVerifyCard({
                  courseId: activeCourse.id,
                  uid: state.user.uid,
                  verifiedRepo: state.user?.verifiedRepos?.[activeCourse.id] || null,
                  draftUrl: state.repoDraftUrls?.[activeCourse.id] || '',
                  busy: Boolean(state.repoVerifyBusy?.[activeCourse.id]),
                  error: state.repoVerifyError?.[activeCourse.id] || '',
                  success: state.repoVerifySuccess?.[activeCourse.id] || '',
                  icons,
                })
              : ''
          }
        </div>
      </section>
    </div>
  `;
}

function renderAboutView() {
  return `
    <div class="view-stage" id="about">
      <section class="section about-section">
        <div class="container">
          <div class="about-hero-card glass">
            <div class="section-eyebrow">About Grad Guide</div>
            <h1 class="section-title about-hero-title">
              Built for college students and freshers who want <span class="text-gradient">clarity, not tab overload.</span>
            </h1>
            <p class="about-hero-copy">
              Grad Guide bridges university degrees and real-world careers by matching your exact branch and academic year to structured courses—and huddling the highest-signal free and free-audit resources from trusted global academies into one calm workspace.
            </p>
            <div class="gemini-about-trust">
              ${renderGeminiBadge({ text: 'Exams powered by Gemini', variant: 'hero' })}
            </div>
            <div class="about-cta-row">
              <button type="button" class="btn btn-primary" data-nav="catalog">Explore Courses ${icons.arrowRight}</button>
              ${
                state.user
                  ? `<button type="button" class="btn btn-glass" data-nav="huddle">Open Resource Huddle</button>`
                  : `<button type="button" class="btn btn-glass" data-action="open-signup">Create Account</button>`
              }
            </div>
          </div>

          <div class="about-block">
            <div class="section-eyebrow">How It Works</div>
            <h2 class="section-title about-block-title">From Day One to Job-Ready in 3 Steps</h2>
            <div class="flow-grid">
              <div class="flow-card glass glass-card reveal-observe" style="--i:0;">
                <div class="flow-step-num">1</div>
                <h3 class="about-card-title">Set Designation</h3>
                <p class="about-card-copy">Choose your branch (CSE, IT, AI &amp; DS, ECE, EEE, Mechanical, Civil, or Business) and current year or fresher status.</p>
              </div>
              <div class="flow-card glass glass-card reveal-observe" style="--i:1;">
                <div class="flow-step-num">2</div>
                <h3 class="about-card-title">Pick Courses</h3>
                <p class="about-card-copy">Enroll in branch-matched core courses and placement tracks saved right inside My Selected Courses.</p>
              </div>
              <div class="flow-card glass glass-card reveal-observe" style="--i:2;">
                <div class="flow-step-num">3</div>
                <h3 class="about-card-title">Learn from Huddled Platforms</h3>
                <p class="about-card-copy">Filter by YouTube, Coursera, NPTEL, freeCodeCamp, edX, Khan Academy, or Docs and track every completed resource.</p>
              </div>
            </div>
          </div>

          <div class="about-block">
            <div class="section-eyebrow">Supported Academies</div>
            <h2 class="section-title about-block-title">Trusted Open &amp; University Sources</h2>
            <div class="academy-grid">
              ${ACADEMY_PARTNERS.map(
                (a, idx) => `
                <div class="academy-card glass glass-card reveal-observe" style="--i:${idx};">
                  <div class="about-card-title">${escapeHtml(a.name)}</div>
                  <div class="about-card-copy">${escapeHtml(a.note)}</div>
                </div>
              `
              ).join('')}
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderEntryLanding() {
  const isDark = state.theme === 'dark';
  const playReveal = !welcomeRevealPlayed;
  if (playReveal) {
    setTimeout(() => { welcomeRevealPlayed = true; }, 2200);
  }
  return `
    <div class="welcome-stage ${playReveal ? 'win11-calm-once' : 'win11-calm-settled'}">
      <header class="welcome-topbar glass">
        <div class="welcome-topbar-brand">
          <span class="brand-mark win11-calm-logo">${icons.cap}</span>
          <span class="welcome-topbar-name">Grad Guide</span>
        </div>
        <div class="welcome-topbar-actions">
          ${renderThemeToggleBtn()}
          <button type="button" class="btn btn-glass btn-sm" data-entry-screen="login">
            Sign In
          </button>
        </div>
      </header>

      <section class="welcome-hero-centered">
        <div class="welcome-eyebrow win11-calm-follow win11-calm-d1">ENGINEERING ROADMAPS &amp; VERIFIED CREDENTIALS</div>
        <div class="win11-calm-title-wrap">
          <h1 class="welcome-wordmark win11-calm-title ${isDark ? 'is-dark' : ''}">Grad Guide</h1>
        </div>
        <p class="welcome-subtitle-centered win11-calm-follow win11-calm-d2">
          Master your engineering branch with curated multi-platform courses, proctored AI assessments, and verifiable LinkedIn credentials.
        </p>
        <div class="welcome-cta-centered win11-calm-follow win11-calm-d3">
          <button type="button" class="btn btn-primary welcome-cta-primary" data-entry-screen="signup">
            Get Started ${icons.arrowRight}
          </button>
        </div>
        <div class="welcome-gemini-centered win11-calm-follow win11-calm-d4">
          ${renderGeminiBadge({ text: 'Exams powered by Gemini', variant: 'hero' })}
        </div>
      </section>

      <section class="welcome-features win11-calm-follow win11-calm-d5" aria-label="Platform Features">
        <div class="welcome-features-grid">
          <article class="welcome-feature-card glass glass-card" style="--i:0;">
            <div class="feature-icon-box" aria-hidden="true">${icons.layers}</div>
            <h2 class="feature-card-title">Branch-Specific Pathways &amp; Resource Huddle</h2>
            <p class="feature-card-copy">
              Curated free &amp; audited learning tracks tailored to your engineering branch and year across YouTube, NPTEL, Coursera, edX, freeCodeCamp, and Official Docs.
            </p>
          </article>

          <article class="welcome-feature-card glass glass-card" style="--i:1;">
            <div class="feature-icon-box" aria-hidden="true">${icons.shieldCheck}</div>
            <h2 class="feature-card-title">Proctored AI Assessments Powered by Gemini</h2>
            <p class="feature-card-copy">
              Dynamic 25-question, 45-minute timed exams with encrypted answer keys and tab-switch proctoring to guarantee genuine mastery.
            </p>
          </article>

          <article class="welcome-feature-card glass glass-card" style="--i:2;">
            <div class="feature-icon-box" aria-hidden="true">${icons.award}</div>
            <h2 class="feature-card-title">Cryptographically Signed Credentials</h2>
            <p class="feature-card-copy">
              Export high-DPI Swiss-minimalist certificates backed by live HMAC-SHA256 signatures and scannable QR verification.
            </p>
          </article>

          <article class="welcome-feature-card glass glass-card" style="--i:3;">
            <div class="feature-icon-box" aria-hidden="true">${icons.share}</div>
            <h2 class="feature-card-title">LinkedIn Licenses &amp; Public Skill Passport</h2>
            <p class="feature-card-copy">
              Push verified credentials straight to LinkedIn Licenses &amp; Certifications and share a unified portfolio of all completed courses and sources.
            </p>
          </article>
        </div>
      </section>
    </div>
  `;
}

function renderGoogleAuthButton(label = 'Sign in with Google') {
  return `
    <div class="auth-divider"><span>or</span></div>
    <button type="button" class="btn-google" data-action="google-signin" ${state.authLoading ? 'disabled' : ''}>
      ${icons.google}
      <span>${escapeHtml(label)}</span>
    </button>
  `;
}

function renderLoginCard() {
  const submitLabel = state.authLoading ? 'Logging in...' : 'Login';
  return `
    <div class="entry-card glass-strong entry-form-card">
      <button type="button" class="entry-back-link" data-entry-screen="landing">← Back</button>
      <div class="entry-form-head">
        <h2 class="entry-form-title">Login</h2>
      </div>

      ${state.authError ? `<div class="alert-banner alert-error" role="alert">${escapeHtml(state.authError)}</div>` : ''}
      ${state.authSuccess ? `<div class="alert-banner alert-success" role="status">${escapeHtml(state.authSuccess)}</div>` : ''}

      <form id="login-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="login-email">Email</label>
          <input
            id="login-email"
            class="form-input"
            type="email"
            placeholder="you@example.com"
            autocomplete="email"
            value="${escapeHtml(state.authFormDraft.email)}"
            required
          />
        </div>

        <div class="form-group">
          <div class="entry-label-row">
            <label class="form-label" for="login-password" style="margin-bottom:0;">Password</label>
            <button type="button" class="entry-inline-link" data-entry-screen="forgot">Forgot Password?</button>
          </div>
          <div class="input-wrap">
            <input
              id="login-password"
              class="form-input"
              style="padding-right:44px;"
              type="${state.showPassword ? 'text' : 'password'}"
              placeholder="Enter your password"
              autocomplete="current-password"
              value="${escapeHtml(state.authFormDraft.password)}"
              required
            />
            <button type="button" class="eye-btn" data-action="toggle-pw-eye" aria-label="${state.showPassword ? 'Hide password' : 'Show password'}">
              ${state.showPassword ? icons.eyeOff : icons.eye}
            </button>
          </div>
        </div>

        <button type="submit" id="auth-submit-btn" class="btn btn-primary btn-lg entry-submit-btn" ${state.authLoading ? 'disabled' : ''}>
          ${escapeHtml(submitLabel)}
        </button>
      </form>

      ${renderGoogleAuthButton('Sign in with Google')}

      <div class="entry-switch-row">
        <span>Don't have an account?</span>
        <button type="button" class="link-btn" data-entry-screen="signup">Sign Up</button>
      </div>
    </div>
  `;
}

function renderOtpCard() {
  const submitLabel = state.authLoading ? 'Verifying...' : 'Verify & Create Account';
  const cooldownText = state.otpCooldown > 0 ? `Resend in ${state.otpCooldown}s` : 'Resend OTP';

  return `
    <div class="entry-card glass-strong entry-form-card entry-forgot-card">
      <button type="button" class="entry-back-link" data-entry-screen="signup">← Edit Details</button>
      <div class="entry-form-head">
        <h2 class="entry-form-title">Verify Your Email</h2>
        <p style="font-size:0.86rem;color:var(--ink-muted);margin-top:6px;">
          Enter the 6-digit code sent to <strong>${escapeHtml(state.authFormDraft.email)}</strong>
        </p>
      </div>

      ${state.authError ? `<div class="alert-banner alert-error" role="alert">${escapeHtml(state.authError)}</div>` : ''}
      ${state.authSuccess ? `<div class="alert-banner alert-success" role="status">${escapeHtml(state.authSuccess)}</div>` : ''}

      <form id="otp-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="otp-code">6-Digit Verification Code</label>
          <input
            id="otp-code"
            class="form-input otp-input"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            maxlength="6"
            placeholder="000000"
            value="${escapeHtml(state.otpInput)}"
            required
          />
          <div class="spam-hint-box" role="note">
            ${icons.info}
            <span>Didn't receive the email? Check your <strong>Spam / Junk</strong> folder and report it as &ldquo;Not Spam&rdquo; to avoid interruptions in the future.</span>
          </div>
        </div>

        <button type="submit" id="auth-submit-btn" class="btn btn-primary btn-lg entry-submit-btn" ${state.authLoading ? 'disabled' : ''}>
          ${escapeHtml(submitLabel)}
        </button>
      </form>

      <div class="entry-switch-row" style="margin-top:16px;">
        <span>Didn't receive the code?</span>
        <button type="button" id="resend-otp-btn" class="link-btn" data-action="resend-otp" ${state.otpCooldown > 0 || state.authLoading ? 'disabled' : ''}>
          ${escapeHtml(cooldownText)}
        </button>
      </div>
    </div>
  `;
}

function renderSignUpCard() {
  const pwCheck = evaluatePassword(state.authFormDraft.password || '');
  const submitLabel = state.authLoading ? 'Creating Account...' : 'Sign Up';

  return `
    <div class="entry-card glass-strong entry-form-card entry-signup-card">
      <button type="button" class="entry-back-link" data-entry-screen="landing">← Back</button>
      <div class="entry-form-head">
        <h2 class="entry-form-title">Create Account</h2>
      </div>

      ${
        state.authAccountExists
          ? `
            <div class="alert-banner alert-error account-exists-banner" role="alert">
              <div class="account-exists-text">${escapeHtml(state.authAccountExists.message || 'An account with this email already exists.')}</div>
              <button type="button" class="btn btn-primary btn-sm account-exists-btn" data-action="goto-signin-prefill">Go to Sign In</button>
            </div>
          `
          : state.authError
          ? `<div class="alert-banner alert-error" role="alert">${escapeHtml(state.authError)}</div>`
          : ''
      }

      <form id="signup-form" novalidate>
        <div class="entry-grid-2">
          <div class="form-group">
            <label class="form-label" for="signup-name">Full Name</label>
            <input
              id="signup-name"
              class="form-input"
              type="text"
              placeholder="e.g., Priya Sharma"
              autocomplete="name"
              value="${escapeHtml(state.authFormDraft.name)}"
              required
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="signup-email">Email Address</label>
            <input
              id="signup-email"
              class="form-input"
              type="email"
              placeholder="you@example.com"
              autocomplete="email"
              value="${escapeHtml(state.authFormDraft.email)}"
              required
            />
          </div>
        </div>

        <div class="entry-grid-2">
          <div class="form-group">
            <label class="form-label" for="signup-dob">Date of Birth</label>
            <input
              id="signup-dob"
              class="form-input form-date-input"
              type="date"
              min="${getDobInputBounds().min}"
              max="${getDobInputBounds().max}"
              value="${escapeHtml(state.authFormDraft.dob || '')}"
              required
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="signup-designation">Designation</label>
            <select id="signup-designation" class="form-input form-select">
              ${DESIGNATION_TYPES.map(
                (d) => `<option value="${escapeHtml(d.id)}" ${state.authFormDraft.designation === d.id ? 'selected' : ''}>${escapeHtml(d.label)}</option>`
              ).join('')}
            </select>
          </div>
        </div>

        <div class="entry-grid-2">
          <div class="form-group">
            <label class="form-label" for="signup-branch">Branch</label>
            <select id="signup-branch" class="form-input form-select">
              ${BRANCHES.map(
                (b) => `<option value="${escapeHtml(b.id)}" ${state.authFormDraft.branch === b.id ? 'selected' : ''}>${escapeHtml(b.label)}</option>`
              ).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="signup-year">Year of Study</label>
            <select id="signup-year" class="form-input form-select">
              ${YEARS.map(
                (y) => `<option value="${escapeHtml(y.id)}" ${state.authFormDraft.year === y.id ? 'selected' : ''}>${escapeHtml(y.label)}</option>`
              ).join('')}
            </select>
          </div>
        </div>

        <div class="entry-grid-2">
          <div class="form-group">
            <label class="form-label" for="signup-password">Password</label>
            <div class="input-wrap">
              <input
                id="signup-password"
                class="form-input"
                style="padding-right:44px;"
                type="${state.showPassword ? 'text' : 'password'}"
                placeholder="Create a strong password"
                autocomplete="new-password"
                value="${escapeHtml(state.authFormDraft.password)}"
                required
              />
              <button type="button" class="eye-btn" data-action="toggle-pw-eye" aria-label="${state.showPassword ? 'Hide password' : 'Show password'}">
                ${state.showPassword ? icons.eyeOff : icons.eye}
              </button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="signup-confirm">Confirm Password</label>
            <div class="input-wrap">
              <input
                id="signup-confirm"
                class="form-input"
                style="padding-right:44px;"
                type="${state.showConfirmPassword ? 'text' : 'password'}"
                placeholder="Re-enter password"
                autocomplete="new-password"
                value="${escapeHtml(state.authFormDraft.confirmPassword)}"
                required
              />
              <button type="button" class="eye-btn" data-action="toggle-confirm-eye" aria-label="${state.showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}">
                ${state.showConfirmPassword ? icons.eyeOff : icons.eye}
              </button>
            </div>
          </div>
        </div>

        <div class="pw-checklist" id="pw-checklist" style="margin-top:0;margin-bottom:14px;">
          ${pwCheck.results
            .map(
              (rule) => `
              <div class="pw-rule ${rule.passed ? 'passed' : ''}" data-rule-id="${rule.id}">
                <span class="dot">${rule.passed ? '✓' : ''}</span>
                <span>${escapeHtml(rule.label)}</span>
              </div>
            `
            )
            .join('')}
        </div>

        ${renderTermsCheckbox({ id: 'signup-terms-check', checked: state.signupTermsAccepted })}

        <button type="submit" id="auth-submit-btn" class="btn btn-primary btn-lg entry-submit-btn" ${state.authLoading ? 'disabled' : ''}>
          ${escapeHtml(submitLabel)}
        </button>
      </form>

      ${renderGoogleAuthButton('Sign up with Google')}

      <div class="entry-switch-row">
        <span>Already have an account?</span>
        <button type="button" class="link-btn" data-entry-screen="login">Login</button>
      </div>
    </div>
  `;
}

function renderForgotCard() {
  const submitLabel = state.authLoading ? 'Sending...' : 'Send Reset Link';
  if (state.forgotSentEmail) {
    return `
      <div class="entry-card glass-strong entry-form-card entry-forgot-card reset-confirm-card">
        <div class="reset-status-icon is-success" aria-hidden="true">${icons.check}</div>
        <h2 class="entry-form-title" style="text-align:center;">Check your inbox</h2>
        <p class="reset-sub" style="text-align:center;margin-top:8px;">
          We sent a password reset link to <strong>${escapeHtml(state.forgotSentEmail)}</strong>. Click the button inside the email to create a new password.
        </p>
        <div class="spam-hint-box" role="note" style="margin:14px 0 18px;">
          ${icons.info}
          <span>Didn't receive the email? Check your <strong>Spam / Junk</strong> folder and report it as &ldquo;Not Spam&rdquo; to avoid interruptions in the future.</span>
        </div>
        <button type="button" class="btn btn-primary btn-lg entry-submit-btn" data-entry-screen="login">
          Back to Sign In
        </button>
      </div>
    `;
  }
  return `
    <div class="entry-card glass-strong entry-form-card entry-forgot-card">
      <button type="button" class="entry-back-link" data-entry-screen="login">← Back to Login</button>
      <div class="entry-form-head">
        <h2 class="entry-form-title">Forgot Password</h2>
      </div>

      ${state.authError ? `<div class="alert-banner alert-error" role="alert">${escapeHtml(state.authError)}</div>` : ''}
      ${state.authSuccess ? `<div class="alert-banner alert-success" role="status">${escapeHtml(state.authSuccess)}</div>` : ''}

      <form id="forgot-form" novalidate>
        <div class="form-group">
          <input
            id="forgot-email"
            class="form-input"
            type="email"
            placeholder="Enter your email address"
            aria-label="Enter your email address"
            autocomplete="email"
            value="${escapeHtml(state.authFormDraft.email)}"
            required
          />
          <div class="spam-hint-box" role="note">
            ${icons.info}
            <span>Didn't receive the email? Check your <strong>Spam / Junk</strong> folder and report it as &ldquo;Not Spam&rdquo; to avoid interruptions in the future.</span>
          </div>
        </div>

        <button type="submit" id="auth-submit-btn" class="btn btn-primary btn-lg entry-submit-btn" ${state.authLoading ? 'disabled' : ''}>
          ${escapeHtml(submitLabel)}
        </button>
      </form>
    </div>
  `;
}

function renderEntryShell() {
  let content = renderEntryLanding();
  if (state.entryScreen === 'login') content = renderLoginCard();
  else if (state.entryScreen === 'signup') content = renderSignUpCard();
  else if (state.entryScreen === 'otp') content = renderOtpCard();
  else if (state.entryScreen === 'forgot') content = renderForgotCard();

  return `
    <main class="entry-shell" data-screen="${escapeHtml(state.entryScreen)}">
      ${content}
    </main>
    ${renderTermsModal({ open: state.termsModalOpen, icons })}
  `;
}

function renderOnboardingModal() {
  if (!needsOnboarding()) return '';
  const isEditing = Boolean(state.user?.onboardingComplete && state.editingDesignation);
  const selectedBranch = normalizeBranchId(state.draftBranch || state.user?.branch) || 'cse';
  const selectedYear = normalizeYearId(state.draftYear || state.user?.year) || 'year1';

  return `
    <div class="modal-backdrop" aria-modal="true" role="dialog" aria-label="Career Profile Setup">
      <div class="modal-card glass-strong onboarding-modal">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
          <div>
            <span class="badge badge-indigo" style="margin-bottom:8px;">
              ${isEditing ? 'Update Designation' : 'First-Login Setup'} · Step ${state.onboardingStep} of 2
            </span>
            <h2 style="font-family:var(--font-display);font-size:1.55rem;font-weight:700;letter-spacing:-0.025em;">
              ${state.onboardingStep === 1 ? 'Select Your Branch / Stream' : 'Select Your Current Year / Designation'}
            </h2>
            <p style="font-size:0.86rem;color:var(--ink-muted);margin-top:4px;">
              ${state.onboardingStep === 1 ? 'We tailor your core courses, pathways, and huddled resources to your discipline.' : 'Tell us where you are in your journey so recommendations match your pace.'}
            </p>
          </div>
          ${isEditing ? `<button type="button" class="auth-close-btn" style="position:static;" data-action="cancel-onboarding">${icons.close}</button>` : ''}
        </div>

        <div class="onboarding-stepper">
          <div class="step-pill done"><div class="step-pill-fill"></div></div>
          <div class="step-pill ${state.onboardingStep === 2 ? 'done' : ''}"><div class="step-pill-fill"></div></div>
        </div>

        <div class="step-track-viewport">
          <div class="step-track" style="transform:translateX(${state.onboardingStep === 1 ? '0%' : '-50%'});">
            <div class="step-pane">
              <div class="option-grid">
                ${BRANCHES.map(
                  (b) => `
                  <button type="button" class="option-tile ${selectedBranch === b.id ? 'selected' : ''}" data-pick-branch="${escapeHtml(b.id)}">
                    <div class="option-title">${escapeHtml(b.label)}</div>
                    <div class="option-desc">${escapeHtml(b.id.toUpperCase())} track</div>
                  </button>
                `
                ).join('')}
              </div>
              <div style="display:flex;justify-content:flex-end;">
                <button type="button" class="btn btn-primary" data-action="onboarding-next">
                  Next: Year / Fresher ${icons.arrowRight}
                </button>
              </div>
            </div>

            <div class="step-pane">
              <div class="option-grid">
                ${YEARS.map(
                  (y) => `
                  <button type="button" class="option-tile ${selectedYear === y.id ? 'selected' : ''}" data-pick-year="${escapeHtml(y.id)}">
                    <div class="option-title">${escapeHtml(y.label)}</div>
                    <div class="option-desc">${escapeHtml(y.badge)}</div>
                  </button>
                `
                ).join('')}
              </div>
              <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-glass" data-action="onboarding-back">← Back to Branch</button>
                <button type="button" class="btn btn-primary" data-action="onboarding-save">
                  Save &amp; Personalize Dashboard ${icons.check}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function getSearchMatches(query) {
  const q = (query || '').trim().toLowerCase();
  const courseMatches = COURSES.filter((c) =>
    !q ? true : `${c.title} ${c.summary} ${c.branches.join(' ')}`.toLowerCase().includes(q)
  ).slice(0, 6);

  const resourceMatches = getAllResourcesFlattened()
    .filter((r) =>
      !q ? false : `${r.title} ${r.platform} ${r.provider} ${r.courseTitle}`.toLowerCase().includes(q)
    )
    .slice(0, 8);

  const refMatches = !q
    ? []
    : COURSES.flatMap((c) =>
        (c.referenceMaterials || []).map((ref) => ({
          ...ref,
          courseId: c.id,
          courseTitle: c.title,
        }))
      )
        .filter((ref) =>
          `${ref.title} ${ref.source} ${ref.type} ${ref.description || ''} ${ref.courseTitle}`
            .toLowerCase()
            .includes(q)
        )
        .slice(0, 6);

  return { courseMatches, resourceMatches, refMatches };
}

function renderSearchResultsHTML(query) {
  const { courseMatches, resourceMatches, refMatches } = getSearchMatches(query);
  if (!courseMatches.length && !resourceMatches.length && !refMatches.length) {
    return `<div style="text-align:center;padding:28px;color:var(--ink-muted);font-size:0.88rem;">No matching courses or huddled resources for "${escapeHtml(query)}".</div>`;
  }

  return `
    ${
      courseMatches.length
        ? `<div class="section-eyebrow" style="margin:6px 4px 2px;">Courses</div>
          ${courseMatches
            .map(
              (c) => `
            <button type="button" class="palette-row" data-open-huddle="${escapeHtml(c.id)}">
              <div>
                <div style="font-weight:700;font-size:0.9rem;color:var(--ink);">${escapeHtml(c.title)}</div>
                <div style="font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(c.branches.map((b) => b.toUpperCase()).join(' · '))} · ${c.resources.length} sources${(c.referenceMaterials || []).length ? ` · ${c.referenceMaterials.length} Free Notes` : ''}</div>
              </div>
              <span class="badge badge-indigo">Course</span>
            </button>
          `
            )
            .join('')}`
        : ''
    }
    ${
      resourceMatches.length
        ? `<div class="section-eyebrow" style="margin:10px 4px 2px;">Huddled Resources</div>
          ${resourceMatches
            .map(
              (r) => `
            <button type="button" class="palette-row" data-jump-resource-course="${escapeHtml(r.courseId)}" data-jump-platform="${escapeHtml(r.platform)}">
              <div>
                <div style="font-weight:700;font-size:0.88rem;color:var(--ink);">${escapeHtml(r.title)}</div>
                <div style="font-size:0.76rem;color:var(--ink-muted);">${escapeHtml(r.courseTitle)} · ${escapeHtml(r.provider)}</div>
              </div>
              <span class="platform-pill ${platformClass(r.platform)}">${escapeHtml(r.platform)}</span>
            </button>
          `
            )
            .join('')}`
        : ''
    }
    ${
      refMatches.length
        ? `<div class="section-eyebrow" style="margin:10px 4px 2px;">Free Reference Notes &amp; Docs</div>
          ${refMatches
            .map(
              (ref) => `
            <a href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer" class="palette-row">
              <div>
                <div style="font-weight:700;font-size:0.88rem;color:var(--ink);">${escapeHtml(ref.title)}</div>
                <div style="font-size:0.76rem;color:var(--ink-muted);">${escapeHtml(ref.courseTitle)} · ${escapeHtml(ref.source || 'Open Resource')}</div>
              </div>
              <span class="meta-cost-tag pricing-free">${escapeHtml(ref.type || 'Free Note')}</span>
            </a>
          `
            )
            .join('')}`
        : ''
    }
  `;
}

function renderSearchModal() {
  if (!state.searchModalOpen) return '';
  return `
    <div class="modal-backdrop" data-backdrop="search">
      <div class="modal-card glass-strong search-modal-card" role="dialog" aria-modal="true" aria-label="Search courses and huddled resources">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-family:var(--font-display);font-size:1.1rem;">Search Grad Guide</strong>
          <button type="button" class="auth-close-btn" style="position:static;" data-action="close-search" aria-label="Close search">${icons.close}</button>
        </div>
        <div class="search-bar glass">
          <span class="search-icon">${icons.search}</span>
          <input id="cmd-search-input" class="search-input" type="text" placeholder="Search courses, YouTube, Coursera, NPTEL, freeCodeCamp, Docs..." value="${escapeHtml(state.searchQuery)}" />
          <span class="kbd">ESC</span>
        </div>
        <div class="palette-list" id="cmd-search-results">
          ${renderSearchResultsHTML(state.searchQuery)}
        </div>
      </div>
    </div>
  `;
}

function renderMobileBottomNav() {
  const items = [
    { id: 'home', label: 'Home', icon: icons.home },
    { id: 'catalog', label: 'Courses', icon: icons.book },
    { id: 'huddle', label: 'Huddle', icon: icons.layers },
    { id: 'about', label: 'About', icon: icons.info },
  ];
  return `
    <nav class="mobile-bottom-nav" aria-label="Mobile navigation">
      ${items
        .map(
          (item) => `
          <button type="button" class="mobile-bottom-item ${state.view === item.id ? 'active' : ''}" data-nav="${item.id}">
            ${item.icon}
            <span>${escapeHtml(item.label)}</span>
          </button>
        `
        )
        .join('')}
    </nav>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-inner glass">
          <div class="footer-top">
            <div class="footer-brand">
              <span class="footer-logo" aria-hidden="true">${icons.cap}</span>
              <div class="footer-brand-copy">
                <div class="footer-brand-name">Grad Guide</div>
                <div class="footer-brand-sub">Multi-Platform Career Huddle</div>
              </div>
            </div>
            <nav class="footer-nav" aria-label="Footer navigation">
              <button type="button" class="footer-nav-link" data-nav="catalog">Pathways &amp; Courses</button>
              <button type="button" class="footer-nav-link" data-nav="huddle">Resource Huddle</button>
              <button type="button" class="footer-nav-link" data-nav="about">About</button>
            </nav>
          </div>

          <div class="footer-divider" role="separator"></div>

          <div class="footer-bottom">
            ${
              state.user
                ? `
                  <div class="footer-actions">
                    <button type="button" class="footer-action-btn" data-action="open-bug-modal">${icons.bug}<span>Report a Bug</span></button>
                    <button type="button" class="footer-action-btn" data-action="open-suggest-modal">${icons.suggest}<span>Suggest a Course</span></button>
                  </div>
                `
                : ''
            }
            <div class="footer-copy">© 2026 Grad Guide · <button type="button" class="terms-footer-link" data-action="open-terms-modal">Terms &amp; Conditions</button></div>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderMainContent() {
  switch (state.view) {
    case 'catalog':
      return renderCatalogView();
    case 'huddle':
      return renderHuddleView();
    case 'about':
      return renderAboutView();
    case 'admin':
      return isUserAdmin()
        ? renderMasterConsoleView({
            loading: state.adminLoading,
            tab: state.adminTab,
            bugs: state.adminBugs,
            suggestions: state.adminSuggestions,
            icons,
          })
        : renderHomeView();
    default:
      return renderHomeView();
  }
}

function renderSourcesTranscriptCard(sources, heading = 'Completed Curriculum & Verified Sources') {
  if (!Array.isArray(sources) || !sources.length) return '';
  return `
    <div class="verify-sources-card">
      <div class="section-eyebrow" style="margin-bottom:10px;">${escapeHtml(heading)} (${sources.length})</div>
      <div class="sources-transcript-grid">
        ${sources
          .map((s) => {
            const safeUrl = /^https?:\/\//i.test(String(s.url || '')) ? s.url : '';
            return `
              <div class="source-transcript-row">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;">
                    <span class="platform-pill ${platformClass(s.platform || 'Docs')}">${escapeHtml(s.platform || 'Source')}</span>
                    ${s.provider ? `<span style="font-size:0.75rem;color:var(--ink-subtle);font-weight:600;">${escapeHtml(s.provider)}</span>` : ''}
                  </div>
                  <div class="source-transcript-title">${escapeHtml(s.title)}</div>
                </div>
                ${
                  safeUrl
                    ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">Open ↗</a>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderCertificateModal() {
  const cert = state.certificateModal;
  if (!cert) return '';
  const allCerts = getAllVerifiedCerts().sort((a, b) =>
    String(b.issuedAt || '').localeCompare(String(a.issuedAt || ''))
  );
  const isMasterTab = state.certModalTab === 'master' && allCerts.length > 0;
  const { payload, verificationUrl } = cert;
  const hasScore = Number.isFinite(Number(payload.score)) && payload.total;
  const total = Number(payload.total || 25);
  const pct = hasScore ? Math.round((Number(payload.score) / total) * 100) : 100;
  const isObs = state.certTheme === 'obsidian';
  const isSq = state.certFormat === 'square';
  const passportPayload = isMasterTab ? buildPassportPayload() : null;
  const masterUid = state.user?.uid || '';
  const masterShareUrl = `https://miniproject-chi-eight.vercel.app/api/share?passport=${encodeURIComponent(masterUid)}`;

  return `
    <div class="modal-backdrop" data-backdrop="certificate">
      <div class="modal-card glass-strong cert-modal" role="dialog" aria-modal="true" aria-label="Official Grad Guide Verified Credential">
        <div class="cert-modal-head">
          <div>
            <span class="badge badge-free" style="margin-bottom:6px;">
              ${icons.shieldCheck} ${
                isMasterTab
                  ? `Master Skill License · ${allCerts.length} Verified Course${allCerts.length === 1 ? '' : 's'}`
                  : hasScore
                  ? `Score: ${payload.score}/${total} (${pct}%) · Proctored 45m Exam · ${payload.tabStrikes || 0} Violations`
                  : 'Verified Signed Credential'
              }
            </span>
            <h2 style="font-family:var(--font-display);font-size:1.32rem;font-weight:700;letter-spacing:-0.025em;">
              ${escapeHtml(isMasterTab ? 'Verified Engineering Skill License' : (payload.courseTitle || payload.title || 'Official Completion Certificate'))}
            </h2>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;" data-action="close-certificate" aria-label="Close certificate modal">${icons.close}</button>
        </div>

        <div class="cert-controls-bar">
          <div class="toggle-pill-group" role="group" aria-label="Certificate theme">
            <button type="button" class="toggle-pill ${!isObs ? 'active' : ''}" data-cert-theme="alabaster">Alabaster Frost</button>
            <button type="button" class="toggle-pill ${isObs ? 'active' : ''}" data-cert-theme="obsidian">Obsidian Titanium</button>
          </div>
          ${
            isMasterTab
              ? ''
              : `
                <div class="toggle-pill-group" role="group" aria-label="Export format">
                  <button type="button" class="toggle-pill ${!isSq ? 'active' : ''}" data-cert-format="landscape">Certificate (3:2)</button>
                  <button type="button" class="toggle-pill ${isSq ? 'active' : ''}" data-cert-format="square">LinkedIn Card (1:1)</button>
                </div>
              `
          }
          ${
            isValidPhotoDataUrl((isMasterTab ? passportPayload?.photoDataUrl : payload.studentPhotoDataUrl) || state.user?.photoDataUrl)
              ? `
                <label class="show-photo-toggle">
                  <input type="checkbox" id="cert-show-photo-toggle" ${state.showCertPhoto ? 'checked' : ''} />
                  <span>Show Photo</span>
                </label>
              `
              : ''
          }
        </div>

        <div class="cert-canvas-frame ${!isMasterTab && isSq ? 'is-square' : ''} ${isObs ? 'is-obsidian' : ''}">
          <canvas id="${isMasterTab ? 'master-license-canvas' : 'certificate-canvas'}" width="${!isMasterTab && isSq ? 1600 : 2400}" height="1600"></canvas>
        </div>

        ${
          isMasterTab
            ? `
              <div class="cert-actions-grid">
                <a
                  href="${escapeHtml(buildLinkedInMasterLicenseUrl({ uid: masterUid, targetRole: passportPayload?.targetRole, credentials: allCerts }))}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-linkedin"
                >
                  ${icons.linkedin} Add Master License to LinkedIn
                </a>
                <button type="button" class="btn btn-primary" data-action="download-master-license-png">
                  ${icons.download} Download PNG
                </button>
                <button type="button" class="btn btn-glass" data-action="print-master-license-pdf">
                  ${icons.download} Download PDF
                </button>
                <button type="button" class="btn btn-glass" data-action="share-passport" data-passport-share-url="${escapeHtml(masterShareUrl)}">
                  ${icons.share} Share Passport Post
                </button>
              </div>
            `
            : `
              <div class="cert-meta-strip">
                <div><strong>Credential ID:</strong> <code>${escapeHtml(payload.certId)}</code></div>
                <div><strong>Issued:</strong> ${escapeHtml(payload.date)}</div>
                <div class="cert-engine-meta">${renderGeminiBadge({ text: 'Powered by Gemini', variant: 'strip' })}</div>
                ${
                  payload.projectUrl
                    ? `<a href="${escapeHtml(payload.projectUrl)}" target="_blank" rel="noopener noreferrer" class="entry-inline-link">${icons.github} Verified Project Repo ↗</a>`
                    : ''
                }
                <a href="${escapeHtml(verificationUrl)}" target="_blank" rel="noopener noreferrer" class="entry-inline-link">Open Public Verify Page ↗</a>
              </div>

              <div class="cert-actions-grid cert-actions-5">
                <button type="button" class="btn-linkedin cert-action-li" data-action="cert-add-linkedin-license">
                  ${icons.linkedin} Add to Licenses &amp; Certifications
                </button>
                <button type="button" class="btn btn-primary" id="cert-post-linkedin-btn" data-action="cert-share-linkedin-post">
                  ${icons.share} Share Verified Post
                </button>
                <button type="button" class="btn btn-glass" data-action="download-certificate">
                  ${icons.download} Download PNG
                </button>
                <button type="button" class="btn btn-glass" data-action="print-certificate-pdf">
                  ${icons.download} Download PDF
                </button>
                <button type="button" class="btn btn-glass" data-action="copy-verify-link" id="copy-verify-btn">
                  ${icons.copy} Copy Verify Link
                </button>
              </div>
            `
        }
      </div>
    </div>
  `;
}

function renderMasterLicenseModal() {
  const lic = state.masterLicenseModal;
  if (!lic) return '';
  const { passport } = lic;
  const creds = Array.isArray(passport.certificates) && passport.certificates.length
    ? passport.certificates
    : Array.isArray(passport.credentials)
    ? passport.credentials
    : [];
  const isObs = state.certTheme === 'obsidian';

  return `
    <div class="modal-backdrop" data-backdrop="master-license">
      <div class="modal-card glass-strong cert-modal" role="dialog" aria-modal="true" aria-label="Master Engineering Skill License">
        <div class="cert-modal-head">
          <div>
            <span class="badge badge-free" style="margin-bottom:6px;">${icons.shieldCheck} Master Skill License · ${creds.length} Verified Course${creds.length === 1 ? '' : 's'}</span>
            <h2 style="font-family:var(--font-display);font-size:1.32rem;font-weight:700;letter-spacing:-0.02em;">
              Verified Engineering Skill License
            </h2>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;" data-action="close-master-license" aria-label="Close">${icons.close}</button>
        </div>

        <div class="cert-controls-bar">
          <div class="toggle-pill-group" role="group" aria-label="License theme">
            <button type="button" class="toggle-pill ${!isObs ? 'active' : ''}" data-cert-theme="alabaster">Alabaster Frost</button>
            <button type="button" class="toggle-pill ${isObs ? 'active' : ''}" data-cert-theme="obsidian">Obsidian Titanium</button>
          </div>
          ${
            isValidPhotoDataUrl(passport.photoDataUrl || state.user?.photoDataUrl)
              ? `
                <label class="show-photo-toggle">
                  <input type="checkbox" id="cert-show-photo-toggle" ${state.showCertPhoto ? 'checked' : ''} />
                  <span>Show Photo</span>
                </label>
              `
              : ''
          }
        </div>

        <div class="cert-canvas-frame ${isObs ? 'is-obsidian' : ''}">
          <canvas id="master-license-canvas" width="2400" height="1600"></canvas>
        </div>

        <div class="cert-actions-grid">
          <a
            href="${escapeHtml(buildLinkedInMasterLicenseUrl({ uid: passport.uid || state.user?.uid, targetRole: passport.targetRole, credentials: creds }))}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-linkedin"
          >
            ${icons.linkedin} Add Master License to LinkedIn
          </a>
          <button type="button" class="btn btn-primary" data-action="download-master-license-png">
            ${icons.download} Download PNG (2400×1600)
          </button>
          <button type="button" class="btn btn-glass" data-action="print-master-license-pdf">
            ${icons.download} Save / Print PDF
          </button>
          <button type="button" class="btn btn-glass" data-action="share-passport" data-passport-share-url="${escapeHtml(`https://miniproject-chi-eight.vercel.app/api/share?passport=${encodeURIComponent(passport.uid || state.user?.uid || '')}`)}">
            ${icons.share} Share Passport Post
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderExamModal() {
  return renderExamModalView({
    modal: state.examModal,
    icons,
    escapeHtml,
    formatDurationMMSS,
    formatCooldownHHMMSS,
  });
}

function renderVerificationPage() {
  if (state.verifyLoading) {
    return `
      <main class="entry-shell">
        <div class="entry-card glass-strong entry-form-card" style="text-align:center;">
          <h1 style="font-family:var(--font-display);font-size:1.4rem;margin-bottom:8px;">Verifying Signature...</h1>
          <p style="font-size:0.9rem;color:var(--ink-muted);">Checking HMAC-SHA256 signature against Grad Guide backend…</p>
        </div>
      </main>
    `;
  }

  const vr = state.verifyResult;
  const payload = vr?.certificate || null;
  const verificationUrl = buildVerificationUrl(state.verifyToken);

  if (!vr || (!vr.valid && vr.tampered)) {
    return `
      <main class="verify-shell">
        <div class="container">
          <header class="verify-top-bar">
            <div class="brand">
              <span class="brand-mark">${icons.cap}</span>
              <span>Grad Guide</span>
            </div>
            <button type="button" class="btn btn-glass btn-sm" data-action="exit-verify">
              Explore Grad Guide ${icons.arrowRight}
            </button>
          </header>
          <section class="verify-hero glass-strong">
            <div class="verify-tampered-banner" role="alert">
              <span class="verify-tampered-icon">${icons.shieldAlert}</span>
              <div>
                <div class="verify-tampered-title">Tampered or Invalid Credential</div>
                <div class="verify-tampered-sub">
                  ${escapeHtml(vr?.error || 'Cryptographic HMAC-SHA256 signature verification failed. This credential record cannot be trusted.')}
                </div>
              </div>
            </div>
            <p style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:18px;">
              Credential ID checked: <code>${escapeHtml(state.verifyToken)}</code>
            </p>
            <button type="button" class="btn btn-primary" data-action="exit-verify">Return to Grad Guide ${icons.arrowRight}</button>
          </section>
        </div>
      </main>
    `;
  }

  if (!vr.valid || !payload) {
    return `
      <main class="entry-shell">
        <div class="entry-card glass-strong entry-form-card" style="text-align:center;">
          <div class="verify-tampered-icon" style="margin:0 auto 14px;">${icons.shieldAlert}</div>
          <h1 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:10px;">Credential Not Found</h1>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:22px;">
            ${escapeHtml(vr?.error || 'No signed Grad Guide credential matches this verification ID.')}
          </p>
          <button type="button" class="btn btn-primary" data-action="exit-verify">
            Explore Grad Guide ${icons.arrowRight}
          </button>
        </div>
      </main>
    `;
  }

  const shareUrl = buildVercelShareUrl(payload.certId || state.verifyToken);

  return `
    <main class="verify-shell">
      <div class="container">
        <header class="verify-top-bar">
          <div class="brand">
            <span class="brand-mark">${icons.cap}</span>
            <span>Grad Guide</span>
          </div>
          <button type="button" class="btn btn-glass btn-sm" data-action="exit-verify">
            Explore Grad Guide ${icons.arrowRight}
          </button>
        </header>

        <section class="verify-hero glass-strong">
          <div class="verify-shield-badge">
            ${
              isValidPhotoDataUrl(payload.studentPhotoDataUrl)
                ? renderAvatarHtml({ photoUrl: payload.studentPhotoDataUrl, name: payload.studentName || payload.name, className: 'verify-student-avatar' })
                : `<span class="verify-shield-icon">${icons.shieldCheck}</span>`
            }
            <div style="flex:1;min-width:0;">
              <div class="verify-status-title">Cryptographically Signed &amp; Verified</div>
              <div class="verify-status-sub">HMAC-SHA256 Server Signature Validated · ${escapeHtml(payload.courseTitle || payload.title)}</div>
            </div>
            ${renderGeminiBadge({ text: 'Powered by Gemini', variant: 'strip', extraClass: 'verify-gemini-strip' })}
          </div>

          <div class="verify-details-grid">
            <div class="verify-detail-card">
              <span class="verify-detail-label">Student Name</span>
              <strong class="verify-detail-val">${escapeHtml(payload.studentName || payload.name)}</strong>
            </div>
            <div class="verify-detail-card">
              <span class="verify-detail-label">Branch &amp; Year</span>
              <strong class="verify-detail-val">${escapeHtml([payload.branch, payload.year].filter(Boolean).join(' · '))}</strong>
            </div>
            <div class="verify-detail-card">
              <span class="verify-detail-label">Credential ID</span>
              <code class="verify-detail-code">${escapeHtml(payload.certId)}</code>
            </div>
            <div class="verify-detail-card">
              <span class="verify-detail-label">Issued On</span>
              <strong class="verify-detail-val">${escapeHtml(payload.date)}</strong>
            </div>
          </div>

          <div class="verify-audit-grid">
            <div class="verify-detail-card">
              <span class="verify-detail-label">Score</span>
              <strong class="verify-detail-val" style="color:#047857;">${escapeHtml(payload.score ?? '—')}/${escapeHtml(payload.total || 25)} (${Math.round((Number(payload.score || 0) / Number(payload.total || 25)) * 100)}%)</strong>
            </div>
            <div class="verify-detail-card">
              <span class="verify-detail-label">Exam Format</span>
              <strong class="verify-detail-val">25 Qs · 45 Min Proctored</strong>
            </div>
            <div class="verify-detail-card">
              <span class="verify-detail-label">Time · Violations</span>
              <strong class="verify-detail-val" style="color:#047857;">${formatDurationMMSS(payload.durationSec || 0)} · ${escapeHtml(payload.tabStrikes ?? 0)} Violations</strong>
            </div>
            <div class="verify-detail-card">
              <span class="verify-detail-label">GitHub Project</span>
              ${
                payload.projectUrl
                  ? `<a href="${escapeHtml(payload.projectUrl)}" target="_blank" rel="noopener noreferrer" class="entry-inline-link" style="font-size:0.84rem;">${icons.github} Verified Repo ↗</a>`
                  : `<span style="font-size:0.85rem;color:var(--ink-subtle);">Not attached</span>`
              }
            </div>
          </div>

          ${renderSourcesTranscriptCard(payload.completedSources || [], 'Completed Curriculum & Verified Sources')}

          <div class="cert-controls-bar" style="margin-top:20px;">
            <div class="toggle-pill-group" role="group" aria-label="Certificate theme">
              <button type="button" class="toggle-pill ${state.certTheme !== 'obsidian' ? 'active' : ''}" data-cert-theme="alabaster">Alabaster Frost</button>
              <button type="button" class="toggle-pill ${state.certTheme === 'obsidian' ? 'active' : ''}" data-cert-theme="obsidian">Obsidian Titanium</button>
            </div>
          </div>

          <div class="cert-canvas-frame ${state.certTheme === 'obsidian' ? 'is-obsidian' : ''}" style="margin-top:12px;">
            <canvas id="verify-cert-canvas" width="2400" height="1600"></canvas>
          </div>

          <div class="verify-actions-row">
            <a href="${escapeHtml(buildLinkedInCourseLicenseUrl({ payload, verificationUrl }))}" target="_blank" rel="noopener noreferrer" class="btn-linkedin">
              ${icons.linkedin} Add to LinkedIn Profile
            </a>
            <a href="${escapeHtml(buildLinkedInShareOffsiteUrl(shareUrl))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="verify-share-li-btn">
              ${icons.share} Share Verified Post
            </a>
            <button type="button" class="btn btn-glass" data-action="download-verify-cert">
              ${icons.download} Download PNG
            </button>
            <button type="button" class="btn btn-glass" data-action="print-verify-pdf">
              ${icons.download} Download PDF
            </button>
            <button type="button" class="btn btn-glass" data-action="copy-verify-link" id="copy-verify-btn">
              ${icons.copy} Copy Link
            </button>
          </div>
        </section>
      </div>
    </main>
  `;
}

function renderPassportPage() {
  if (state.passportLoading) {
    return `
      <main class="entry-shell">
        <div class="entry-card glass-strong entry-form-card" style="text-align:center;">
          <h1 style="font-family:var(--font-display);font-size:1.4rem;margin-bottom:8px;">Loading Skill Passport...</h1>
          <p style="font-size:0.9rem;color:var(--ink-muted);">Fetching verified credentials…</p>
        </div>
      </main>
    `;
  }

  const passport = state.passportData;
  if (!passport) {
    return `
      <main class="entry-shell">
        <div class="entry-card glass-strong entry-form-card" style="text-align:center;">
          <h1 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:10px;">Skill Passport Not Found</h1>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:22px;">
            This student has not published any verified credentials yet.
          </p>
          <button type="button" class="btn btn-primary" data-action="exit-passport">
            Explore Grad Guide ${icons.arrowRight}
          </button>
        </div>
      </main>
    `;
  }

  const creds = Array.isArray(passport.certificates) && passport.certificates.length
    ? passport.certificates
    : Array.isArray(passport.credentials)
    ? passport.credentials
    : [];
  const shareUrl = `https://miniproject-chi-eight.vercel.app/api/share?passport=${encodeURIComponent(state.passportUid)}`;
  const masterLiUrl = buildLinkedInMasterLicenseUrl({
    uid: state.passportUid,
    targetRole: passport.targetRole,
    credentials: creds,
  });

  return `
    <main class="verify-shell passport-shell">
      <div class="container">
        <header class="verify-top-bar">
          <div class="brand">
            <span class="brand-mark">${icons.cap}</span>
            <span>Grad Guide</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              creds.length
                ? `
                  <button type="button" class="btn btn-cert btn-sm" data-action="open-passport-master-license">
                    ${icons.award} Master Skill License PNG / PDF
                  </button>
                  <a href="${escapeHtml(masterLiUrl)}" target="_blank" rel="noopener noreferrer" class="btn-linkedin">
                    ${icons.linkedin} Add Master License
                  </a>
                `
                : ''
            }
            <button type="button" class="btn btn-glass btn-sm" data-action="share-passport" data-passport-share-url="${escapeHtml(shareUrl)}">
              ${icons.share} Share Post
            </button>
            <button type="button" class="btn btn-glass btn-sm" data-action="exit-passport">
              Explore Grad Guide ${icons.arrowRight}
            </button>
          </div>
        </header>

        <section class="verify-hero glass-strong">
          <div class="passport-hero-top">
            ${renderAvatarHtml({ photoUrl: passport.photoDataUrl || (passport.uid === state.user?.uid ? state.user?.photoDataUrl : ''), name: passport.studentName || passport.name, className: 'passport-avatar' })}
            <div style="flex:1;min-width:220px;">
              <span class="badge badge-free" style="margin-bottom:6px;">${icons.shieldCheck} Verified Skill Passport</span>
              <h1 style="font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2.1rem);letter-spacing:-0.025em;">
                ${escapeHtml(passport.studentName || passport.name)}
              </h1>
              <p style="font-size:0.92rem;color:var(--ink-muted);">
                ${escapeHtml([passport.designation, passport.branch, passport.year].filter(Boolean).join(' · '))}
              </p>
            </div>
            <div class="passport-readiness-box">
              <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--ink-subtle);">Target Role</div>
              <div style="font-family:var(--font-display);font-weight:700;font-size:1.02rem;color:var(--ink);margin:2px 0 8px;">
                ${escapeHtml(passport.targetRole || 'General Engineering')}
              </div>
              <div class="mini-progress-meta" style="margin-bottom:5px;">
                <span>Role Readiness</span>
                <strong style="color:var(--indigo);">${escapeHtml(passport.readinessPct || 0)}%</strong>
              </div>
              <div class="progress-track" style="height:8px;">
                <div class="progress-fill" style="--p:${((Number(passport.readinessPct) || 0) / 100).toFixed(4)};"></div>
              </div>
            </div>
          </div>

          <div style="margin-top:24px;">
            <div class="section-eyebrow" style="margin-bottom:10px;">Verified Courses &amp; Source Transcript (${creds.length})</div>
            ${
              creds.length
                ? `
                  <div class="grid-2">
                    ${creds
                      .map((c) => {
                        const tot = Number(c.total || 25);
                        const sc = Number(c.score || 0);
                        const pct = Math.round((sc / tot) * 100);
                        const sources = Array.isArray(c.completedSources) ? c.completedSources : [];
                        return `
                          <article class="passport-cred-card glass">
                            <div class="card-top-row">
                              <span class="badge badge-free">✓ ${escapeHtml(sc)}/${escapeHtml(tot)} (${pct}%)</span>
                              <code style="font-size:0.78rem;color:var(--indigo);font-weight:700;">${escapeHtml(c.certId)}</code>
                            </div>
                            <h3 style="font-family:var(--font-display);font-size:1.08rem;margin:8px 0 4px;">
                              ${escapeHtml(c.courseTitle)}
                            </h3>
                            <div style="font-size:0.8rem;color:var(--ink-muted);margin-bottom:10px;">
                              Issued ${escapeHtml(c.date)} · ${escapeHtml(c.tabStrikes || 0)} violations · ${formatDurationMMSS(c.durationSec || 0)}
                            </div>
                            ${
                              sources.length
                                ? `
                                  <div class="passport-sources-list">
                                    ${sources
                                      .map((s) => {
                                        const safeUrl = /^https?:\/\//i.test(String(s.url || '')) ? s.url : '';
                                        const text = s.provider ? `${s.platform} · ${s.provider.split('/')[0].trim()}` : s.platform;
                                        return safeUrl
                                          ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="platform-pill ${platformClass(s.platform || 'Docs')}" title="${escapeHtml(s.title)}">${escapeHtml(text)} ↗</a>`
                                          : `<span class="platform-pill ${platformClass(s.platform || 'Docs')}">${escapeHtml(text)}</span>`;
                                      })
                                      .join('')}
                                  </div>
                                `
                                : ''
                            }
                            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                              <a href="${escapeHtml(buildVerificationUrl(c.certId))}" class="btn btn-primary btn-sm">Verify Signature ↗</a>
                              ${
                                c.projectUrl
                                  ? `<a href="${escapeHtml(c.projectUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">${icons.github} Project Repo ↗</a>`
                                  : ''
                              }
                            </div>
                          </article>
                        `;
                      })
                      .join('')}
                  </div>
                `
                : `
                  <div class="passport-empty-state">
                    <div class="passport-empty-icon">${icons.shieldCheck}</div>
                    <h3 class="passport-empty-title">No verified credentials yet</h3>
                    <p class="passport-empty-copy">Complete 100% of a course's study resources and pass its 45-minute proctored exam to publish a signed credential here.</p>
                  </div>
                `
            }
          </div>
        </section>
      </div>
      ${renderMasterLicenseModal()}
    </main>
  `;
}

function renderVideoModal() {
  if (!state.videoModal) return '';
  const course = COURSES.find((c) => c.id === state.videoModal.courseId);
  if (!course) return '';
  const ytOptions = getCourseResources(course).filter((r) => Boolean(r.videoId));
  const activeVideo = ytOptions.find((v) => v.videoId === state.videoModal.videoId) || ytOptions[0];
  if (!activeVideo) return '';

  const done = getCompletedResourceIds().includes(activeVideo.id);
  const embedSrc = `https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?rel=0&autoplay=1`;

  return `
    <div class="modal-backdrop" data-backdrop="video">
      <div class="modal-card glass-strong video-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(activeVideo.title)}">
        <div class="video-modal-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
              <span class="platform-pill plat-youtube">YouTube</span>
              ${activeVideo.tag ? `<span class="badge badge-indigo">${escapeHtml(activeVideo.tag)}</span>` : ''}
            </div>
            <h2 class="video-modal-title" id="video-modal-title">${escapeHtml(activeVideo.title)}</h2>
            <div class="video-modal-creator" id="video-modal-creator">${escapeHtml(activeVideo.provider)} · ${escapeHtml(course.title)}</div>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;flex-shrink:0;" data-action="close-video" aria-label="Close video player">${icons.close}</button>
        </div>

        <div class="video-player-frame">
          <iframe
            id="gg-video-iframe"
            src="${escapeHtml(embedSrc)}"
            title="${escapeHtml(activeVideo.title)}"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>

        <div class="video-modal-bar">
          <button type="button" id="video-modal-complete-btn" class="btn ${done ? 'btn-enrolled' : 'btn-primary'} btn-sm" data-modal-complete="${escapeHtml(activeVideo.id)}">
            ${done ? `${icons.check} Completed` : `${icons.check} Mark as Completed`}
          </button>
          <a id="video-modal-yt-link" href="${escapeHtml(activeVideo.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">
            Open on YouTube ↗
          </a>
        </div>

        ${
          ytOptions.length > 1
            ? `
              <div class="video-switch-section">
                <div class="section-eyebrow" style="margin-bottom:8px;">Switch Video for ${escapeHtml(course.title)}</div>
                <div class="video-switch-strip">
                  ${ytOptions
                    .map((v) => {
                      const isCur = v.videoId === activeVideo.videoId;
                      const vDone = getCompletedResourceIds().includes(v.id);
                      return `
                        <button type="button" class="video-switch-item ${isCur ? 'active' : ''}" data-switch-video="${escapeHtml(v.videoId)}" data-switch-course="${escapeHtml(course.id)}">
                          <img src="https://i.ytimg.com/vi/${escapeHtml(v.videoId)}/mqdefault.jpg" alt="" class="video-switch-thumb" loading="lazy" />
                          <div class="video-switch-meta">
                            <div class="video-switch-title">${vDone ? '✓ ' : ''}${escapeHtml(v.title)}</div>
                            <div class="video-switch-sub">${escapeHtml(v.provider)}${v.tag ? ` · ${escapeHtml(v.tag)}` : ''}</div>
                          </div>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `
            : ''
        }
      </div>
    </div>
  `;
}

function runStatCountUp(routeKey) {
  if (animatedStatRoutes.has(routeKey)) return;
  const nodes = document.querySelectorAll('.stat-value[data-count-target]');
  if (!nodes.length) return;
  animatedStatRoutes.add(routeKey);
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const duration = 600;
  const start = performance.now();
  nodes.forEach((el) => {
    const target = Number(el.getAttribute('data-count-target') || 0);
    const suffix = el.getAttribute('data-count-suffix') || '';
    if (!Number.isFinite(target) || target <= 0) return;
    el.textContent = `0${suffix}`;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = `${target}${suffix}`;
    };
    requestAnimationFrame(tick);
  });
}

function bindExamDynamicInputs() {
  const examProjInput = document.getElementById('exam-project-url');
  if (examProjInput) {
    examProjInput.addEventListener('input', (e) => {
      if (state.examModal) state.examModal.projectUrl = e.target.value;
    });
  }
  const protectedArea = document.getElementById('exam-protected-area');
  if (protectedArea) {
    ['copy', 'cut', 'contextmenu'].forEach((evt) => {
      protectedArea.addEventListener(evt, (e) => {
        e.preventDefault();
        showToast('Copying is disabled during a proctored exam.');
      });
    });
  }
}

function updateExamContentInPlace() {
  if (!state.examModal) return;
  const bodyEl = document.getElementById('exam-studio-body');
  if (!bodyEl) {
    render();
    return;
  }
  bodyEl.innerHTML = renderExamStudioInner({ modal: state.examModal, icons, escapeHtml, formatDurationMMSS });
  bindExamDynamicInputs();
}

function updateExamSelectionInPlace(qid, pickedIdx) {
  if (!state.examModal) return;
  const total = (state.examModal.questions || []).length || 25;
  const answeredCount = Object.keys(state.examModal.answers || {}).length;
  document.querySelectorAll('.exam-option-card[data-exam-pick]').forEach((btn) => {
    if (btn.getAttribute('data-exam-qid') === qid) {
      btn.classList.toggle('selected', Number(btn.getAttribute('data-exam-pick')) === pickedIdx);
    }
  });
  const badge = document.getElementById('exam-answered-badge');
  if (badge) badge.textContent = `${answeredCount} / ${total} Answered`;
  const sideBtn = document.getElementById('exam-sidebar-submit-btn');
  if (sideBtn && !state.examModal.submitting) {
    sideBtn.textContent = `Submit (${answeredCount}/${total})`;
  }
  const dot = document.querySelector(`[data-exam-jump="${state.examModal.currentIdx}"]`);
  if (dot) dot.classList.add('answered');
}

function redrawCertCanvasInPlace() {
  const isObs = state.certTheme === 'obsidian';
  const isSq = state.certFormat === 'square';
  document.querySelectorAll('[data-cert-theme]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-cert-theme') === state.certTheme);
  });
  document.querySelectorAll('[data-cert-format]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-cert-format') === state.certFormat);
  });
  const frame = document.querySelector('.cert-canvas-frame');
  if (frame) {
    frame.classList.toggle('is-obsidian', isObs);
    if (!state.masterLicenseModal && state.certModalTab !== 'master') {
      frame.classList.toggle('is-square', isSq);
    }
  }
  if (state.certificateModal && state.certModalTab !== 'master') {
    const cCanvas = document.getElementById('certificate-canvas');
    if (cCanvas) {
      const targetW = isSq ? 1600 : 2400;
      if (cCanvas.width !== targetW) cCanvas.width = targetW;
      const fn = isSq ? renderLinkedInSquareCard : renderCertificateLandscape;
      fn(cCanvas, state.certificateModal.payload, state.certificateModal.verificationUrl, state.certTheme, {
        showPhoto: state.showCertPhoto,
        fallbackPhotoUrl: state.user?.photoDataUrl || '',
      }).catch(() => {});
    }
    return;
  }
  const mCanvas = document.getElementById('master-license-canvas');
  if (mCanvas) {
    const pp = state.masterLicenseModal?.passport || buildPassportPayload();
    const ppUrl = state.masterLicenseModal?.passportUrl || `https://grad-guide-org.web.app/?passport=${encodeURIComponent(state.user?.uid || '')}`;
    renderMasterLicenseCertificate(mCanvas, pp, ppUrl, state.certTheme, {
      showPhoto: state.showCertPhoto,
      fallbackPhotoUrl: state.user?.photoDataUrl || '',
    }).catch(() => {});
  }
}

function togglePasswordInputInPlace(inputId, btnEl, isConfirm = false) {
  const nextShow = isConfirm ? !state.showConfirmPassword : !state.showPassword;
  if (isConfirm) state.showConfirmPassword = nextShow;
  else state.showPassword = nextShow;
  const input = document.getElementById(inputId);
  if (input) {
    input.type = nextShow ? 'text' : 'password';
    if (typeof input.focus === 'function') input.focus();
  }
  if (btnEl) {
    btnEl.innerHTML = nextShow ? icons.eyeOff : icons.eye;
    btnEl.setAttribute('aria-label', nextShow ? (isConfirm ? 'Hide confirm password' : 'Hide password') : (isConfirm ? 'Show confirm password' : 'Show password'));
  }
}

function updateResetPasswordControlsInPlace() {
  const rp = state.resetPortal;
  if (!rp) return;
  const pwCheck = evaluatePassword(rp.newPassword || '');
  pwCheck.results.forEach((rule) => {
    const row = document.querySelector(`[data-reset-rule-id="${rule.id}"]`);
    if (!row) return;
    row.classList.toggle('passed', rule.passed);
    const dot = row.querySelector('.dot');
    if (dot) dot.textContent = rule.passed ? '✓' : '';
  });

  const hasConfirm = (rp.confirmPassword || '').length > 0;
  const match = hasConfirm && rp.newPassword === rp.confirmPassword;
  const hint = document.getElementById('reset-match-hint');
  if (hint) {
    hint.classList.toggle('is-match', match);
    hint.classList.toggle('is-mismatch', hasConfirm && !match);
    hint.textContent = hasConfirm ? (match ? '✓ Passwords match' : 'Passwords do not match') : '';
  }

  const btn = document.getElementById('reset-submit-btn');
  if (btn) {
    btn.disabled = !(pwCheck.allPassed && match && !rp.submitting);
  }
}

async function hydrateResetPasswordPortal() {
  if (!state.resetPortal?.active || !state.resetPortal.oobCode) return;
  state.resetPortal.stage = 'verifying';
  render();
  try {
    await verifyResetLinkWindow({
      oobCode: state.resetPortal.oobCode,
      exp: state.resetPortal.exp,
      sig: state.resetPortal.sig,
    });
    const verifiedEmail = await verifyResetPasswordCode(state.resetPortal.oobCode);
    if (!state.resetPortal) return;
    state.resetPortal.email = verifiedEmail;
    state.resetPortal.stage = 'form';
  } catch (err) {
    if (!state.resetPortal) return;
    state.resetPortal.expiredMessage = err?.message || 'This password reset link has expired or was already used.';
    state.resetPortal.stage = 'expired';
  }
  render();
}

const PENDING_SIGNUP_KEY = 'gg_pending_signup';
let isFinishingEmailSignUp = false;

function savePendingSignUp(draft = {}) {
  try {
    const clean = {
      name: String(draft.name || '').trim(),
      email: String(draft.email || '').trim().toLowerCase(),
      dob: String(draft.dob || '').trim(),
      designation: String(draft.designation || 'student'),
      branch: String(draft.branch || 'cse'),
      year: String(draft.year || 'year1'),
    };
    localStorage.setItem(PENDING_SIGNUP_KEY, JSON.stringify(clean));
  } catch {}
}

function readPendingSignUp() {
  try {
    const raw = localStorage.getItem(PENDING_SIGNUP_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function clearPendingSignUp() {
  try {
    localStorage.removeItem(PENDING_SIGNUP_KEY);
  } catch {}
}

function populateConfirmProfileModalFromUser(user) {
  const pending = readPendingSignUp();
  const pendingMatches = pending && (!user?.email || !pending.email || pending.email === user.email.toLowerCase());
  const src = {
    name: user?.name || (pendingMatches ? pending.name : '') || '',
    dob: user?.dob || (pendingMatches ? pending.dob : '') || '',
    branch: user?.branch || (pendingMatches ? pending.branch : '') || 'cse',
    year: user?.year || (pendingMatches ? pending.year : '') || 'year1',
    photoDataUrl: user?.photoDataUrl || '',
  };
  state.cpMode = 'confirm';
  state.cpEditing = false;
  state.cpIsNewGoogleUser = false;
  state.cpName = src.name;
  state.cpDob = src.dob;
  state.cpBranch = src.branch;
  state.cpYear = src.year;
  state.cpPhotoDataUrl = src.photoDataUrl;
  state.cpPhotoBusy = false;
  state.cpPhotoError = '';
  state.cpError = '';
  state.cpTermsAccepted = true;
  state.completeProfileOpen = true;
}

async function submitCompleteOrConfirmProfile({ skipPhoto = false } = {}) {
  if (state.cpBusy || !state.user) return;
  const isConfirmMode = state.cpMode === 'confirm';
  const nameEl = document.getElementById('cp-name');
  const dobEl = document.getElementById('cp-dob');
  const branchEl = document.getElementById('cp-branch');
  const yearEl = document.getElementById('cp-year');

  const cleanName = (nameEl ? nameEl.value : state.cpName || state.user.name || '').trim();
  const cleanDob = (dobEl ? dobEl.value : state.cpDob || state.user.dob || '').trim();
  const cleanBranch = (branchEl ? branchEl.value : state.cpBranch || state.user.branch || 'cse');
  const cleanYear = (yearEl ? yearEl.value : state.cpYear || state.user.year || 'year1');

  state.cpName = cleanName;
  state.cpDob = cleanDob;
  state.cpBranch = cleanBranch;
  state.cpYear = cleanYear;
  state.cpError = '';

  if (cleanName.length < 2 || cleanName.length > 60) {
    state.cpEditing = true;
    state.cpError = 'Full Name must be between 2 and 60 characters.';
    render();
    return;
  }
  const dobCheck = validateDob(cleanDob);
  if (!dobCheck.valid) {
    state.cpEditing = true;
    state.cpError = dobCheck.error;
    render();
    return;
  }

  if (!isConfirmMode) {
    const cpTermsAccepted = Boolean(document.getElementById('cp-terms-check')?.checked ?? state.cpTermsAccepted);
    state.cpTermsAccepted = cpTermsAccepted;
    if (!cpTermsAccepted) {
      state.cpError = 'Please read and agree to the Grad Guide Terms & Conditions to continue.';
      render();
      return;
    }
  }

  const finalPhoto = skipPhoto ? '' : (state.cpPhotoDataUrl || '');

  state.cpBusy = true;
  const btn = document.getElementById('cp-submit-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Saving Profile...';
  }

  try {
    const designation = cleanYear === 'fresher' ? 'fresher' : 'student';
    state.user = {
      ...state.user,
      name: cleanName,
      dob: dobCheck.dob,
      branch: cleanBranch,
      year: cleanYear,
      designation,
      photoDataUrl: finalPhoto || state.user.photoDataUrl || '',
      profileConfirmed: true,
    };
    if (!state.user.isDemo) {
      if (state.cpIsNewGoogleUser) {
        const created = await createNewUserProfileDoc({
          uid: state.user.uid,
          name: cleanName,
          email: state.user.email,
          dob: dobCheck.dob,
          branch: cleanBranch,
          year: cleanYear,
          designation,
          photoDataUrl: finalPhoto,
          termsAccepted: true,
          termsVersion: TERMS_VERSION,
          termsAcceptedAt: new Date().toISOString(),
          profileConfirmed: true,
        });
        state.user = { ...created, profileConfirmed: true };
        state.cpIsNewGoogleUser = false;
        await claimActiveSession(created.uid);
        startProfileSubscription(created.uid);
        loadUserCredentialsAndCooldowns(created.uid);
      } else {
        const patch = {
          name: cleanName,
          dob: dobCheck.dob,
          branch: cleanBranch,
          year: cleanYear,
          designation,
          profileConfirmed: true,
        };
        if (finalPhoto) {
          patch.photoDataUrl = finalPhoto;
        }
        if (!isConfirmMode) {
          patch.termsAccepted = true;
          patch.termsVersion = TERMS_VERSION;
          patch.termsAcceptedAt = new Date().toISOString();
        }
        await saveUserProfilePatch(state.user.uid, patch);
      }
      try {
        await updateAuthDisplayName(cleanName);
      } catch {}
      await syncUserPassportToFirestore();
    }
    clearPendingSignUp();
    state.completeProfileOpen = false;
    state.cpEditing = false;
    state.cpPhotoDataUrl = '';
    state.cpPhotoError = '';
    showToast(`Welcome, ${cleanName}! Tailored for ${getBranchLabel(cleanBranch)} · ${getYearInfo(cleanYear)?.label || cleanYear}.`);
  } catch (err) {
    state.cpError = err?.message || 'Unable to save profile. Please try again.';
  } finally {
    state.cpBusy = false;
    render();
  }
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  if (state.resetPortal?.active) {
    lastRenderedRoute = 'resetPassword';
    root.classList.remove('no-route-anim');
    root.innerHTML = renderResetPasswordPortal({
      resetState: state.resetPortal,
      evaluatePassword,
      icons,
      themeToggleHtml: renderThemeToggleBtn(),
    });
    safeBindEvents();
    renderToast();
    return;
  }

  const routeKey = state.verifyToken
    ? 'verify'
    : state.passportUid
    ? 'passport'
    : !state.authReady
    ? 'splash'
    : !state.user
    ? `welcome:${state.entryScreen}`
    : state.view;
  const isRouteChange = routeKey !== lastRenderedRoute;
  const prevScrollY = window.scrollY;
  lastRenderedRoute = routeKey;
  root.classList.toggle('no-route-anim', !isRouteChange);

  if (state.verifyToken) {
    root.innerHTML = renderVerificationPage();
    safeBindEvents();
    const payload = state.verifyResult?.valid ? state.verifyResult.certificate : null;
    const vCanvas = document.getElementById('verify-cert-canvas');
    if (payload && vCanvas) {
      renderCertificateLandscape(vCanvas, payload, buildVerificationUrl(state.verifyToken), state.certTheme, {
        showPhoto: state.showCertPhoto,
        fallbackPhotoUrl: '',
      }).catch(() => {});
    }
    renderToast();
    return;
  }

  if (state.passportUid) {
    root.innerHTML = renderPassportPage();
    safeBindEvents();
    const licCanvas = document.getElementById('master-license-canvas');
    if (state.masterLicenseModal && licCanvas) {
      renderMasterLicenseCertificate(
        licCanvas,
        state.masterLicenseModal.passport,
        state.masterLicenseModal.passportUrl,
        state.certTheme,
        { showPhoto: state.showCertPhoto, fallbackPhotoUrl: state.user?.photoDataUrl || '' }
      ).catch(() => {});
    }
    renderToast();
    return;
  }

  if (!state.authReady) {
    root.innerHTML = renderAppSplashLoader();
    return;
  }

  if (!state.user) {
    root.innerHTML = renderEntryShell();
  } else {
    const { branchLabel, branchCourses, otherGroups } = getBranchPartitionedCourses();
    root.innerHTML = `
      <div class="page-shell">
        ${renderNavbar()}
        <main>${renderMainContent()}</main>
        ${renderFooter()}
        ${renderMobileBottomNav()}
      </div>
      ${renderOnboardingModal()}
      ${renderProfilePhotoModal({
        open: state.profileModalOpen,
        user: state.user,
        busy: state.profilePhotoBusy,
        error: state.profilePhotoError,
        success: state.profilePhotoSuccess,
        editingProfile: state.editingProfile,
        editName: state.editProfileName,
        editDob: state.editProfileDob,
        editBusy: state.editProfileBusy,
        editError: state.editProfileError,
        dobDisplay: formatDobDisplay(state.user?.dob),
        branchLabel: getBranchLabel(state.user?.branch),
        yearLabel: getYearInfo(state.user?.year)?.label || state.user?.year || '',
        icons,
      })}
      ${renderCompleteProfileModal({
        open: state.completeProfileOpen && !state.user?.isDemo,
        mode: state.cpMode,
        editing: state.cpEditing,
        draftName: state.cpName,
        draftDob: state.cpDob,
        draftBranch: state.cpBranch,
        draftYear: state.cpYear,
        dobDisplay: formatDobDisplay(state.cpDob),
        photoDataUrl: state.cpPhotoDataUrl,
        photoBusy: state.cpPhotoBusy,
        photoError: state.cpPhotoError,
        branches: BRANCHES,
        years: YEARS,
        busy: state.cpBusy,
        error: state.cpError,
        showBranchYear: true,
        termsCheckboxHtml: renderTermsCheckbox({ id: 'cp-terms-check', checked: state.cpTermsAccepted }),
        icons,
      })}
      ${renderCourseOptionsPickerModal({
        open: state.coursePickerOpen,
        activeCourseId: state.activeCourseId,
        branchLabel,
        branchCourses,
        otherBranchGroups: otherGroups,
        otherOpen: state.pickerOtherOpen,
        selectedIds: getSelectedCourseIds(),
        getCourseProgress,
        icons,
      })}
      ${renderBugReportModal({
        open: state.bugModalOpen,
        submitting: state.bugSubmitting,
        error: state.bugError,
        success: state.bugSuccess,
        icons,
      })}
      ${renderSuggestCourseModal({
        open: state.suggestModalOpen,
        submitting: state.suggestSubmitting,
        error: state.suggestError,
        success: state.suggestSuccess,
        branches: BRANCHES,
        defaultBranch: normalizeBranchId(state.user?.branch) || 'cse',
        icons,
      })}
      ${renderExamModal()}
      ${renderCertificateModal()}
      ${renderMasterLicenseModal()}
      ${renderVideoModal()}
      ${renderSearchModal()}
      ${renderTermsModal({ open: state.termsModalOpen, icons })}
    `;
  }

  safeBindEvents();
  setupRevealObserver();
  if (state.certificateModal) {
    if (state.certModalTab === 'master') {
      const mCanvas = document.getElementById('master-license-canvas');
      if (mCanvas) {
        const pp = buildPassportPayload();
        const ppUrl = `https://grad-guide-org.web.app/?passport=${encodeURIComponent(state.user?.uid || '')}`;
        renderMasterLicenseCertificate(mCanvas, pp, ppUrl, state.certTheme, {
          showPhoto: state.showCertPhoto,
          fallbackPhotoUrl: state.user?.photoDataUrl || '',
        }).catch(() => {});
      }
    } else {
      const cCanvas = document.getElementById('certificate-canvas');
      if (cCanvas) {
        const fn = state.certFormat === 'square' ? renderLinkedInSquareCard : renderCertificateLandscape;
        fn(cCanvas, state.certificateModal.payload, state.certificateModal.verificationUrl, state.certTheme, {
          showPhoto: state.showCertPhoto,
          fallbackPhotoUrl: state.user?.photoDataUrl || '',
        }).catch(() => {});
      }
    }
  }
  if (state.masterLicenseModal && !state.certificateModal) {
    const licCanvas = document.getElementById('master-license-canvas');
    if (licCanvas) {
      renderMasterLicenseCertificate(
        licCanvas,
        state.masterLicenseModal.passport,
        state.masterLicenseModal.passportUrl,
        state.certTheme,
        { showPhoto: state.showCertPhoto, fallbackPhotoUrl: state.user?.photoDataUrl || '' }
      ).catch(() => {});
    }
  }
  if (!isRouteChange && prevScrollY > 0 && state.user) {
    window.scrollTo({ top: prevScrollY, behavior: 'instant' });
  }
  if (isRouteChange && routeKey === 'home') {
    runStatCountUp(routeKey);
  }
  renderToast();
}

function updateHuddleProgressDOM(resourceId) {
  const activeCourse = COURSES.find((c) => c.id === state.activeCourseId);
  if (!activeCourse) return;
  const { done, total, pct, optionalDone, optionalTotal } = getCourseProgress(activeCourse);
  const completedIds = getCompletedResourceIds();
  const isDone = completedIds.includes(resourceId);

  const label = document.getElementById('huddle-progress-label');
  const bar = document.getElementById('huddle-progress-bar');
  if (label) label.textContent = `${done}/${total} · ${pct}%`;
  if (bar) bar.style.setProperty('--p', (pct / 100).toFixed(4));
  const step1 = document.querySelector('.unlock-step');
  if (step1) {
    step1.classList.toggle('done', total > 0 && done === total);
    const spans = step1.querySelectorAll('span');
    if (spans[0]) spans[0].textContent = total > 0 && done === total ? '✓' : '1';
    if (spans[1]) {
      const optNote = optionalTotal > 0 ? ` · ${optionalDone}/${optionalTotal} bonus` : '';
      spans[1].textContent = `Step 1: Complete all free resources (${done}/${total})${optNote}`;
    }
  }

  const huddleLinkedIn = document.getElementById('huddle-linkedin-btn');
  if (huddleLinkedIn) {
    const postText = buildLinkedInPostText(activeCourse);
    huddleLinkedIn.href = buildLinkedInShareUrl(postText);
    huddleLinkedIn.setAttribute('data-linkedin-text', postText);
  }

  const ov = getOverallProgress();
  const overallText = buildLinkedInPostText(null);
  const overallUrl = buildLinkedInShareUrl(overallText);

  ['overall-progress-label', 'profile-progress-label'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = `${ov.done}/${ov.total} · ${ov.pct}%`;
  });
  ['overall-progress-bar', 'profile-progress-bar'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.setProperty('--p', (ov.pct / 100).toFixed(4));
  });
  ['overall-linkedin-btn', 'profile-linkedin-btn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.href = overallUrl;
      el.setAttribute('data-linkedin-text', overallText);
    }
  });

  const card = document.querySelector(`[data-resource-card="${resourceId}"]`);
  const checkLabel = document.querySelector(`[data-check-label="${resourceId}"]`);
  const checkbox = document.querySelector(`[data-complete-resource="${resourceId}"]`);
  if (card) card.classList.toggle('completed', isDone);
  if (checkLabel) {
    checkLabel.classList.toggle('checked', isDone);
    const isPaid = checkLabel.getAttribute('data-is-paid') === '1';
    const textSpan = checkLabel.querySelector('span:last-child');
    if (textSpan) {
      textSpan.textContent = isPaid
        ? (isDone ? 'Completed (Bonus)' : 'Mark Bonus Done')
        : (isDone ? 'Completed' : 'Mark Completed');
    }
  }
  if (checkbox) checkbox.checked = isDone;
}

function updatePasswordChecklistDOM(password) {
  const { results } = evaluatePassword(password);
  results.forEach((rule) => {
    const row = document.querySelector(`[data-rule-id="${rule.id}"]`);
    if (!row) return;
    row.classList.toggle('passed', rule.passed);
    const dot = row.querySelector('.dot');
    if (dot) dot.textContent = rule.passed ? '✓' : '';
  });
}

function setupRevealObserver() {
  if (revealObserver) revealObserver.disconnect();
  const nodes = document.querySelectorAll('.reveal-observe');
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('in-view'));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  nodes.forEach((n) => revealObserver.observe(n));
}

function safeBindEvents() {
  try {
    bindEvents();
  } catch (err) {
    console.error('bindEvents error (delegated clicks remain active):', err);
  }
}

function handleDataAction(action, el, e) {
  if (action === 'open-my-passport') e.preventDefault();
  switch (action) {
        case 'reset-request-new-link':
          stripResetParamsFromUrl();
          state.resetPortal = null;
          state.forgotSentEmail = '';
          state.authError = '';
          state.authSuccess = '';
          state.entryScreen = 'forgot';
          render();
          break;
        case 'reset-back-signin':
        case 'reset-continue-signin': {
          const prefill = state.resetPortal?.email || state.authFormDraft.email || '';
          stripResetParamsFromUrl();
          state.resetPortal = null;
          state.forgotSentEmail = '';
          state.authError = '';
          state.authSuccess = '';
          state.authFormDraft.email = prefill;
          state.authFormDraft.password = '';
          state.entryScreen = 'login';
          render();
          setTimeout(() => document.getElementById('login-password')?.focus(), 40);
          break;
        }
        case 'reset-toggle-new-eye':
          if (state.resetPortal) {
            state.resetPortal.showNewPw = !state.resetPortal.showNewPw;
            const input = document.getElementById('reset-new-password');
            if (input) { input.type = state.resetPortal.showNewPw ? 'text' : 'password'; input.focus(); }
            el.innerHTML = state.resetPortal.showNewPw ? icons.eyeOff : icons.eye;
            el.setAttribute('aria-label', state.resetPortal.showNewPw ? 'Hide new password' : 'Show new password');
          }
          break;
        case 'reset-toggle-confirm-eye':
          if (state.resetPortal) {
            state.resetPortal.showConfirmPw = !state.resetPortal.showConfirmPw;
            const input = document.getElementById('reset-confirm-password');
            if (input) { input.type = state.resetPortal.showConfirmPw ? 'text' : 'password'; input.focus(); }
            el.innerHTML = state.resetPortal.showConfirmPw ? icons.eyeOff : icons.eye;
            el.setAttribute('aria-label', state.resetPortal.showConfirmPw ? 'Hide confirm password' : 'Show confirm password');
          }
          break;
        case 'open-terms-modal':
          e.preventDefault();
          e.stopPropagation();
          state.termsModalOpen = true;
          render();
          break;
        case 'close-terms-modal':
          closeModalSmooth('[data-backdrop="terms"]', () => {
            state.termsModalOpen = false;
            render();
          });
          break;
        case 'toggle-theme':
          toggleTheme();
          break;
        case 'open-profile-modal':
          state.profileModalOpen = true;
          state.profilePhotoError = '';
          state.profilePhotoSuccess = '';
          state.editingProfile = false;
          state.editProfileError = '';
          state.userMenuOpen = false;
          state.mobileMenuOpen = false;
          render();
          break;
        case 'close-profile-modal':
          closeModalSmooth('[data-backdrop="profile-photo"]', () => {
            state.profileModalOpen = false;
            state.editingProfile = false;
            state.editProfileError = '';
            render();
          });
          break;
        case 'cp-toggle-edit':
          if (!state.completeProfileOpen) break;
          if (state.cpEditing) {
            const nameVal = document.getElementById('cp-name')?.value;
            const dobVal = document.getElementById('cp-dob')?.value;
            const branchVal = document.getElementById('cp-branch')?.value;
            const yearVal = document.getElementById('cp-year')?.value;
            if (typeof nameVal === 'string') state.cpName = nameVal.trim();
            if (typeof dobVal === 'string') state.cpDob = dobVal.trim();
            if (typeof branchVal === 'string') state.cpBranch = branchVal;
            if (typeof yearVal === 'string') state.cpYear = yearVal;
          }
          state.cpEditing = !state.cpEditing;
          state.cpError = '';
          render();
          break;
        case 'cp-remove-photo':
          state.cpPhotoDataUrl = '';
          state.cpPhotoError = '';
          render();
          break;
        case 'cp-skip-photo':
          submitCompleteOrConfirmProfile({ skipPhoto: true });
          break;
        case 'start-edit-profile':
          if (!state.user) break;
          state.editingProfile = true;
          state.editProfileName = state.user.name || '';
          state.editProfileDob = state.user.dob || '';
          state.editProfileError = '';
          state.profilePhotoError = '';
          state.profilePhotoSuccess = '';
          render();
          setTimeout(() => document.getElementById('edit-profile-name')?.focus(), 40);
          break;
        case 'cancel-edit-profile':
          state.editingProfile = false;
          state.editProfileError = '';
          render();
          break;
        case 'remove-profile-photo':
          if (!state.user) break;
          state.profilePhotoBusy = true;
          state.profilePhotoError = '';
          state.profilePhotoSuccess = '';
          render();
          (async () => {
            try {
              state.user = { ...state.user, photoDataUrl: '' };
              if (!state.user.isDemo) {
                await saveUserProfilePatch(state.user.uid, { photoDataUrl: null });
                await syncUserPassportToFirestore();
              }
              if (state.certificateModal?.payload) {
                state.certificateModal.payload = { ...state.certificateModal.payload, studentPhotoDataUrl: '' };
              }
              state.profilePhotoSuccess = state.user.isDemo
                ? 'Profile photo removed (demo mode).'
                : 'Profile photo removed';
              showToast('Profile photo removed');
            } catch (err) {
              state.profilePhotoError = err?.message || 'Could not remove photo.';
            } finally {
              state.profilePhotoBusy = false;
              render();
            }
          })();
          break;
        case 'open-course-picker':
          state.coursePickerOpen = true;
          render();
          break;
        case 'close-course-picker':
          closeModalSmooth('[data-backdrop="course-picker"]', () => {
            state.coursePickerOpen = false;
            render();
          });
          break;
        case 'toggle-picker-other-branches':
          state.pickerOtherOpen = !state.pickerOtherOpen;
          render();
          break;
        case 'toggle-catalog-other-branches':
          state.catalogOtherOpen = !state.catalogOtherOpen;
          render();
          break;
        case 'open-bug-modal':
          state.bugModalOpen = true;
          state.bugError = '';
          state.bugSuccess = '';
          state.mobileMenuOpen = false;
          render();
          break;
        case 'close-bug-modal':
          closeModalSmooth('[data-backdrop="bug-report"]', () => {
            state.bugModalOpen = false;
            render();
          });
          break;
        case 'open-suggest-modal':
          state.suggestModalOpen = true;
          state.suggestError = '';
          state.suggestSuccess = '';
          state.mobileMenuOpen = false;
          render();
          break;
        case 'close-suggest-modal':
          closeModalSmooth('[data-backdrop="suggest-course"]', () => {
            state.suggestModalOpen = false;
            render();
          });
          break;
        case 'refresh-admin-inbox':
          loadAdminInbox();
          break;
        case 'open-track-certificate':
          openCertificateModal({ courseId: null });
          break;
        case 'close-video':
          closeVideoModal();
          break;
        case 'close-certificate':
          closeModalSmooth('[data-backdrop="certificate"]', () => {
            state.certificateModal = null;
            render();
          });
          break;
        case 'download-certificate': {
          const c = state.certificateModal?.payload;
          if (!c || !isSignedPassingCert(c)) {
            showToast(LOCKED_LICENSE_MSG);
            break;
          }
          const canvas = document.getElementById('certificate-canvas');
          const suffix = state.certFormat === 'square' ? 'LinkedInCard' : 'Certificate';
          const fname = `GradGuide-${slugify(c?.courseTitle || c?.title)}-${slugify(c?.studentName || c?.name)}-${suffix}.png`;
          if (downloadCanvasPng(canvas, fname)) {
            showToast(`Downloaded ${state.certFormat === 'square' ? '1600×1600 LinkedIn Card' : '2400×1600 Certificate'} PNG!`);
          }
          break;
        }
        case 'print-certificate-pdf': {
          const c = state.certificateModal?.payload;
          if (!c || !isSignedPassingCert(c)) {
            showToast(LOCKED_LICENSE_MSG);
            break;
          }
          const canvas = document.getElementById('certificate-canvas');
          printCertificatePdf(canvas, `Grad Guide — ${c?.courseTitle || c?.title || 'Certificate'}`);
          break;
        }
        case 'download-verify-cert': {
          const canvas = document.getElementById('verify-cert-canvas');
          const payload = state.verifyResult?.certificate || null;
          const fname = `GradGuide-${slugify(payload?.courseTitle || payload?.title)}-${slugify(payload?.studentName || payload?.name)}.png`;
          if (downloadCanvasPng(canvas, fname)) {
            showToast('2400×1600 Certificate PNG downloaded!');
          }
          break;
        }
        case 'print-verify-pdf': {
          const canvas = document.getElementById('verify-cert-canvas');
          const payload = state.verifyResult?.certificate || null;
          printCertificatePdf(canvas, `Grad Guide — ${payload?.courseTitle || payload?.title || 'Certificate'}`);
          break;
        }
        case 'open-master-license': {
          if (!state.user?.uid) break;
          if (getAllVerifiedCerts().length < 1) {
            showToast(LOCKED_LICENSE_MSG);
            break;
          }
          if (state.theme === 'dark') {
            state.certTheme = 'obsidian';
          }
          const pp = buildPassportPayload();
          state.masterLicenseModal = {
            passport: pp,
            passportUrl: `https://grad-guide-org.web.app/?passport=${encodeURIComponent(state.user.uid)}`,
          };
          render();
          break;
        }
        case 'linkedin-add-master-license': {
          const verified = getAllVerifiedCerts();
          if (!state.user?.uid || verified.length < 1) {
            showToast(LOCKED_LICENSE_MSG);
            break;
          }
          const { activeRole } = getRoleReadiness();
          const url = buildLinkedInMasterLicenseUrl({
            uid: state.user.uid,
            targetRole: activeRole?.role || 'Engineering',
            credentials: verified,
          });
          window.open(url, '_blank', 'noopener,noreferrer');
          break;
        }
        case 'cert-add-linkedin-license': {
          const c = state.certificateModal?.payload;
          if (!c) { showToast(LOCKED_LICENSE_MSG); break; }
          const check = state.user ? checkCourseLinkedInEligibility(c.courseId) : { eligible: isSignedPassingCert(c), cert: c };
          if (!check.eligible || !isSignedPassingCert(c)) {
            showToast(LOCKED_LICENSE_MSG);
            break;
          }
          const liUrl = buildLinkedInCourseLicenseUrl({
            payload: c,
            verificationUrl: `https://grad-guide-org.web.app/?verify=${encodeURIComponent(c.certId)}`,
          });
          window.open(liUrl, '_blank', 'noopener,noreferrer');
          break;
        }
        case 'cert-share-linkedin-post': {
          const c = state.certificateModal?.payload;
          if (!c) { showToast(LOCKED_LICENSE_MSG); break; }
          const check = state.user ? checkCourseLinkedInEligibility(c.courseId) : { eligible: isSignedPassingCert(c), cert: c };
          if (!check.eligible || !isSignedPassingCert(c)) {
            showToast(LOCKED_LICENSE_MSG);
            break;
          }
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(state.certificateModal.caption).catch(() => {});
          }
          const shareUrl = `https://miniproject-chi-eight.vercel.app/api/share?cert=${encodeURIComponent(c.certId)}`;
          showInlineTooltip(el, 'Recruiter-ready caption copied — paste it into LinkedIn!');
          showToast('Opening LinkedIn post composer with verified preview card!');
          window.open(buildLinkedInShareOffsiteUrl(shareUrl), '_blank', 'noopener,noreferrer');
          break;
        }
        case 'open-passport-master-license': {
          if (!state.passportData) break;
          const listed = Array.isArray(state.passportData.certificates)
            ? state.passportData.certificates.filter((c) => c && c.certId && Number(c.score) >= 20 && Number(c.total) === 25)
            : [];
          if (listed.length < 1) {
            showToast(LOCKED_LICENSE_MSG);
            break;
          }
          state.masterLicenseModal = {
            passport: { ...state.passportData, uid: state.passportUid, certificates: listed, credentials: listed },
            passportUrl: `https://grad-guide-org.web.app/?passport=${encodeURIComponent(state.passportUid)}`,
          };
          render();
          break;
        }
        case 'close-master-license':
          closeModalSmooth('[data-backdrop="master-license"]', () => {
            state.masterLicenseModal = null;
            render();
          });
          break;
        case 'download-master-license-png': {
          const canvas = document.getElementById('master-license-canvas');
          const name = state.masterLicenseModal?.passport?.name || 'Student';
          if (downloadCanvasPng(canvas, `GradGuide-Skill-License-${slugify(name)}.png`)) {
            showToast('2400×1600 Master Skill License PNG downloaded!');
          }
          break;
        }
        case 'print-master-license-pdf': {
          const canvas = document.getElementById('master-license-canvas');
          const name = state.masterLicenseModal?.passport?.name || 'Student';
          printCertificatePdf(canvas, `Grad Guide Skill License — ${name}`);
          break;
        }
        case 'copy-verify-link': {
          const url = state.certificateModal?.verificationUrl || buildVerificationUrl(state.verifyToken);
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(url).catch(() => {});
          }
          const copyBtn = document.getElementById('copy-verify-btn');
          if (copyBtn) {
            const orig = copyBtn.innerHTML;
            copyBtn.innerHTML = `${icons.check} Copied ✓`;
            setTimeout(() => { copyBtn.innerHTML = orig; }, 1600);
          }
          showToast('Verification link copied to clipboard!');
          break;
        }
        case 'reset-huddle-filters':
          state.activePlatform = 'All';
          state.huddlePricing = 'all';
          render();
          break;
        case 'exit-verify':
          window.location.href = `${window.location.origin}/`;
          break;
        case 'exit-passport':
          window.location.href = `${window.location.origin}/`;
          break;
        case 'open-my-passport':
          if (!state.user?.uid) break;
          state.userMenuOpen = false;
          syncUserPassportToFirestore().catch(() => {});
          state.passportUid = state.user.uid;
          try {
            window.history.replaceState({}, '', `${window.location.pathname}?passport=${encodeURIComponent(state.user.uid)}`);
          } catch {}
          hydratePassportRecord();
          break;
        case 'share-passport': {
          const pp = state.passportData || buildPassportPayload();
          const verified = Array.isArray(pp.certificates)
            ? pp.certificates.filter((c) => c && c.certId && Number(c.score) >= 20 && Number(c.total) === 25)
            : [];
          if (verified.length < 1) {
            showToast(LOCKED_LICENSE_MSG);
            break;
          }
          const url = el.getAttribute('data-passport-share-url') || '';
          const caption = buildMasterPassportPostCaption(
            { ...pp, certificates: verified, credentials: verified },
            `https://grad-guide-org.web.app/?passport=${encodeURIComponent(state.passportUid || state.user?.uid || '')}`
          );
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(caption).catch(() => {});
          }
          showToast('Skill Passport caption & link copied — opening LinkedIn!');
          if (url) {
            window.open(buildLinkedInShareOffsiteUrl(url), '_blank', 'noopener,noreferrer');
          }
          break;
        }
        case 'close-exam':
          closeExamModal();
          break;
        case 'exam-toggle-fullscreen':
          toggleExamFullscreen();
          break;
        case 'close-exam-result':
          detachExamAntiCheatListeners();
          exitExamFullscreen();
          state.examModal = null;
          render();
          break;
        case 'exam-prev':
          if (state.examModal && state.examModal.currentIdx > 0) {
            state.examModal.currentIdx -= 1;
            updateExamContentInPlace();
          }
          break;
        case 'exam-next':
          if (state.examModal && state.examModal.currentIdx < state.examModal.questions.length - 1) {
            state.examModal.currentIdx += 1;
            updateExamContentInPlace();
          }
          break;
        case 'exam-flag': {
          if (!state.examModal) break;
          const q = state.examModal.questions[state.examModal.currentIdx];
          if (!q) break;
          const list = Array.isArray(state.examModal.flagged) ? [...state.examModal.flagged] : [];
          const pos = list.indexOf(q.id);
          if (pos >= 0) list.splice(pos, 1);
          else list.push(q.id);
          state.examModal.flagged = list;
          updateExamContentInPlace();
          break;
        }
        case 'exam-toggle-palette':
          if (state.examModal) {
            state.examModal.paletteOpen = !state.examModal.paletteOpen;
            const panel = document.querySelector('.exam-palette-panel');
            const toggleBtn = document.querySelector('[data-action="exam-toggle-palette"]');
            if (panel) {
              panel.classList.toggle('is-open', state.examModal.paletteOpen);
              const total = (state.examModal.questions || []).length || 25;
              if (toggleBtn) toggleBtn.textContent = `${state.examModal.paletteOpen ? 'Hide' : 'Questions'} (1–${total})`;
            } else {
              updateExamContentInPlace();
            }
          }
          break;
        case 'exam-submit':
          finalizeProctoredExam();
          break;
        case 'open-login':
          openAuthModal('login');
          break;
        case 'open-signup':
          openAuthModal('signup');
          break;
        case 'goto-signin-prefill': {
          const prefillEmail = state.authAccountExists?.email || state.authFormDraft.email || '';
          state.authAccountExists = null;
          state.authError = '';
          state.authSuccess = '';
          state.authFormDraft.email = prefillEmail;
          state.authFormDraft.password = '';
          state.authFormDraft.confirmPassword = '';
          state.entryScreen = 'login';
          render();
          setTimeout(() => document.getElementById('login-password')?.focus(), 40);
          break;
        }
        case 'google-signin': {
          if (state.authLoading) break;
          state.authLoading = true;
          state.authError = '';
          state.authSuccess = '';
          state.authAccountExists = null;
          el.disabled = true;
          const labelSpan = el.querySelector('span');
          if (labelSpan) labelSpan.textContent = 'Connecting to Google...';
          (async () => {
            try {
              const user = await signInWithGoogle();
              state.editingDesignation = false;
              state.authFormDraft.password = '';
              state.authFormDraft.confirmPassword = '';
              state.view = 'home';

              if (user.isExistingAccount && !user.isDemo) {
                // Existing account (snap.exists() === true): preserve ALL existing data, update ONLY activeSessionId
                state.user = user;
                state.completeProfileOpen = false;
                state.cpIsNewGoogleUser = false;
                await claimActiveSession(user.uid);
                startProfileSubscription(user.uid);
                loadUserCredentialsAndCooldowns(user.uid);
                if (isAdminEmail(user.email)) loadAdminInbox();
                state.catalogScope = user.onboardingComplete ? 'recommended' : 'all';
                showToast('Welcome back! Signed into your existing account.');
              } else if (user.isNewUser && !user.isDemo) {
                // Brand-new Google user (!snap.exists()): require Complete Your Profile + Terms before writing users/{uid}
                state.user = user;
                state.cpMode = 'complete';
                state.cpEditing = true;
                state.completeProfileOpen = true;
                state.cpIsNewGoogleUser = true;
                state.cpName = user.name || '';
                state.cpDob = '';
                state.cpBranch = user.branch || 'cse';
                state.cpYear = user.year || 'year1';
                state.cpPhotoDataUrl = '';
                state.cpPhotoBusy = false;
                state.cpPhotoError = '';
                state.cpTermsAccepted = false;
                state.cpError = '';
                state.catalogScope = 'recommended';
              } else {
                state.user = user;
                state.completeProfileOpen = false;
                state.cpIsNewGoogleUser = false;
                showToast(`Welcome, ${user.name}!`);
              }
            } catch (err) {
              state.authError = err?.message || 'Google sign-in failed. Please try again.';
            } finally {
              state.authLoading = false;
              render();
            }
          })();
          break;
        }
        case 'resend-otp': {
          if (state.otpCooldown > 0 || state.authLoading) break;
          state.authLoading = true;
          state.authError = '';
          state.authSuccess = '';
          el.disabled = true;
          el.textContent = 'Sending...';
          (async () => {
            try {
              const res = await sendEmailOtp({
                email: state.authFormDraft.email,
                name: state.authFormDraft.name,
              });
              state.otpToken = res.token;
              state.otpInput = '';
              state.authSuccess = `Verification code sent to ${state.authFormDraft.email}. Don't see it? Please check your Spam or Junk folder.`;
              showToast(`Verification code sent to ${state.authFormDraft.email}. Don't see it? Please check your Spam or Junk folder.`);
              startOtpCooldown(60);
            } catch (err) {
              state.authError = err?.message || 'Unable to resend code right now.';
            } finally {
              state.authLoading = false;
              render();
            }
          })();
          break;
        }
        case 'toggle-pw-eye': {
          const inputId = document.getElementById('login-password') ? 'login-password' : 'signup-password';
          togglePasswordInputInPlace(inputId, el, false);
          break;
        }
        case 'toggle-confirm-eye':
          togglePasswordInputInPlace('signup-confirm', el, true);
          break;
        case 'toggle-mobile-menu':
          state.mobileMenuOpen = !state.mobileMenuOpen;
          render();
          break;
        case 'toggle-user-menu':
          state.userMenuOpen = !state.userMenuOpen;
          render();
          break;
        case 'sign-out':
          clearDemoSession();
          try { localStorage.removeItem('gg_was_logged_in'); } catch {}
          detachExamAntiCheatListeners();
          stopProfileSubscription();
          signOutAccount().catch(() => {});
          state.user = null;
          state.userCertificates = {};
          state.examCooldowns = {};
          state.examModal = null;
          state.adminBugs = [];
          state.adminSuggestions = [];
          state.userMenuOpen = false;
          state.editingDesignation = false;
          state.entryScreen = 'landing';
          state.authError = '';
          state.authSuccess = '';
          state.authFormDraft.password = '';
          state.authFormDraft.confirmPassword = '';
          state.otpToken = '';
          state.otpInput = '';
          state.showPassword = false;
          state.showConfirmPassword = false;
          state.catalogScope = 'all';
          state.view = 'home';
          showToast('Signed out cleanly.');
          render();
          break;
        case 'edit-designation':
          openOnboardingEditor();
          break;
        case 'cancel-onboarding':
          state.editingDesignation = false;
          render();
          break;
        case 'onboarding-next':
          state.draftBranch = normalizeBranchId(state.draftBranch || state.user?.branch) || 'cse';
          state.onboardingStep = 2;
          render();
          break;
        case 'onboarding-back':
          state.onboardingStep = 1;
          render();
          break;
        case 'onboarding-save': {
          const branch = normalizeBranchId(state.draftBranch || state.user?.branch) || 'cse';
          const year = normalizeYearId(state.draftYear || state.user?.year) || 'year1';
          const designation = year === 'fresher' ? 'fresher' : 'student';
          const yearInfo = getYearInfo(year);
          if (state.user) {
            state.user = {
              ...state.user,
              designation,
              branch,
              year,
              onboardingComplete: true,
            };
            if (state.user.isDemo) {
              state.editingDesignation = false;
              state.catalogScope = 'recommended';
              showToast(`Demo profile updated in memory (not saved): ${getBranchLabel(branch)} · ${yearInfo?.label || year}`);
              render();
              break;
            }
            saveUserProfilePatch(state.user.uid, {
              designation,
              branch,
              year,
              onboardingComplete: true,
            }).catch((err) => {
              console.error('Failed to sync designation:', err);
              showToast('Could not save designation to cloud.');
            });
            state.editingDesignation = false;
            state.catalogScope = 'recommended';
            showToast(`Profile set: ${getBranchLabel(branch)} · ${yearInfo?.label || year}`);
            render();
          }
          break;
        }
        case 'open-search':
          state.searchModalOpen = true;
          render();
          break;
        case 'close-search':
          closeModalSmooth('[data-backdrop="search"]', () => {
            state.searchModalOpen = false;
            render();
          });
          break;
        case 'clear-hero-query':
          state.heroQuery = '';
          render();
          break;
        case 'reset-catalog-filters':
          state.heroQuery = '';
          state.selectedBranchFilter = 'all';
          state.selectedYearFilter = 'all';
          state.catalogScope = 'all';
          render();
          break;
        default:
          break;
      }
}

function bindEvents() {
  // Hero search form: opens Search Modal pre-populated with query (or focused empty)
  const heroForm = document.getElementById('hero-search-form');
  const heroInput = document.getElementById('hero-search-input');
  if (heroForm && heroInput) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = heroInput.value.trim();
      state.heroQuery = q;
      state.searchQuery = q;
      state.searchModalOpen = true;
      render();
      setTimeout(() => {
        const cmdInput = document.getElementById('cmd-search-input');
        if (cmdInput) {
          cmdInput.focus();
          const len = cmdInput.value.length;
          try { cmdInput.setSelectionRange(len, len); } catch {}
        }
      }, 30);
    });
  }

  // Switch video inside embedded player modal (instant swap, no modal flicker)
  document.querySelectorAll('[data-switch-video]').forEach((el) => {
    el.addEventListener('click', () => {
      const videoId = el.getAttribute('data-switch-video');
      const courseId = el.getAttribute('data-switch-course');
      const course = COURSES.find((c) => c.id === courseId);
      const vid = course ? getCourseResources(course).find((r) => r.videoId === videoId) : null;
      if (!vid) return;
      state.videoModal = { courseId, videoId };
      const iframe = document.getElementById('gg-video-iframe');
      if (iframe) {
        iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`;
        iframe.title = vid.title;
      }
      const titleEl = document.getElementById('video-modal-title');
      const creatorEl = document.getElementById('video-modal-creator');
      const ytLink = document.getElementById('video-modal-yt-link');
      const compBtn = document.getElementById('video-modal-complete-btn');
      if (titleEl) titleEl.textContent = vid.title;
      if (creatorEl) creatorEl.textContent = `${vid.provider} · ${course.title}`;
      if (ytLink) ytLink.href = vid.url;
      if (compBtn) {
        const isDone = getCompletedResourceIds().includes(vid.id);
        compBtn.setAttribute('data-modal-complete', vid.id);
        compBtn.className = `btn ${isDone ? 'btn-enrolled' : 'btn-primary'} btn-sm`;
        compBtn.innerHTML = isDone ? `${icons.check} Completed` : `${icons.check} Mark as Completed`;
      }
      document.querySelectorAll('[data-switch-video]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-switch-video') === videoId);
      });
    });
  });

  // Video modal Mark as Completed button
  const modalCompBtn = document.getElementById('video-modal-complete-btn');
  if (modalCompBtn) {
    modalCompBtn.addEventListener('click', () => {
      const resId = modalCompBtn.getAttribute('data-modal-complete');
      if (!resId) return;
      toggleResourceCompleted(resId);
      const isDone = getCompletedResourceIds().includes(resId);
      modalCompBtn.className = `btn ${isDone ? 'btn-enrolled' : 'btn-primary'} btn-sm`;
      modalCompBtn.innerHTML = isDone ? `${icons.check} Completed` : `${icons.check} Mark as Completed`;
      const activeSwitch = document.querySelector('.video-switch-item.active .video-switch-title');
      if (activeSwitch) {
        const raw = activeSwitch.textContent.replace(/^✓\s*/, '');
        activeSwitch.textContent = isDone ? `✓ ${raw}` : raw;
      }
    });
  }

  // Profile Photo Upload & Interactive Crop/Zoom Studio
  const photoInput = document.getElementById('profile-photo-input');
  if (photoInput) {
    photoInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file || !state.user) return;
      state.profilePhotoError = '';
      state.profilePhotoSuccess = '';
      try {
        const croppedDataUrl = await openPhotoCropperModal(file);
        if (!croppedDataUrl) return; // User cancelled cropper
        state.profilePhotoBusy = true;
        render();
        state.user = { ...state.user, photoDataUrl: croppedDataUrl };
        if (!state.user.isDemo) {
          await saveUserProfilePatch(state.user.uid, { photoDataUrl: croppedDataUrl });
          await syncUserPassportToFirestore();
          state.profilePhotoSuccess = 'Profile photo saved and synced!';
          showToast('Profile photo updated!');
        } else {
          state.profilePhotoSuccess = 'Photo updated in Demo Mode (not saved).';
          showToast('Demo photo preview ready (resets on refresh).');
        }
      } catch (err) {
        state.profilePhotoError = err?.message || 'Failed to upload photo.';
        showToast(err?.message || 'Failed to upload photo.');
      } finally {
        state.profilePhotoBusy = false;
        render();
      }
    });
  }

  // Certificate Modal "Show Photo" toggle (redraw canvas in-place, zero modal blink)
  const showPhotoToggle = document.getElementById('cert-show-photo-toggle');
  if (showPhotoToggle) {
    showPhotoToggle.addEventListener('change', (e) => {
      state.showCertPhoto = Boolean(e.target.checked);
      redrawCertCanvasInPlace();
    });
  }

  // Verify page LinkedIn share caption copy
  const verifyShareLi = document.getElementById('verify-share-li-btn');
  if (verifyShareLi && state.verifyResult?.certificate) {
    verifyShareLi.addEventListener('click', () => {
      const caption = buildVerifiedCoursePostCaption(
        state.verifyResult.certificate,
        buildVerificationUrl(state.verifyToken)
      );
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(caption).catch(() => {});
      }
      showToast('Recruiter-ready caption copied — paste into LinkedIn!');
    });
  }

  // Target Role selector (live Readiness % + Firestore sync)
  const roleSelect = document.getElementById('target-role-select');
  if (roleSelect) {
    roleSelect.addEventListener('change', (e) => {
      const nextRole = e.target.value;
      if (state.user) {
        state.user = { ...state.user, targetRole: nextRole };
        if (!state.user.isDemo) {
          saveUserProfilePatch(state.user.uid, { targetRole: nextRole }).catch(() => {});
          syncUserPassportToFirestore().catch(() => {});
        }
        showToast(`Target role updated: ${nextRole}`);
        render();
      }
    });
  }

  bindExamDynamicInputs();

  // LinkedIn share buttons (native target="_blank" link + clipboard copy)
  document.querySelectorAll('[data-linkedin-share]').forEach((el) => {
    el.addEventListener('click', () => {
      const text = el.getAttribute('data-linkedin-text') || '';
      if (text && navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast('Opening LinkedIn — post copied to clipboard!');
    });
  });

  // Login form (clean, zero password rules, strict try / catch / finally)
  const loginEmail = document.getElementById('login-email');
  const loginPassword = document.getElementById('login-password');
  if (loginEmail) loginEmail.addEventListener('input', (e) => { state.authFormDraft.email = e.target.value; });
  if (loginPassword) loginPassword.addEventListener('input', (e) => { state.authFormDraft.password = e.target.value; });

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.authLoading) return;

      const email = (document.getElementById('login-email')?.value || '').trim();
      const password = document.getElementById('login-password')?.value || '';
      state.authFormDraft.email = email;
      state.authFormDraft.password = password;

      state.authLoading = true;
      state.authError = '';
      state.authSuccess = '';
      const btn = document.getElementById('auth-submit-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Logging in...';
      }

      try {
        // Intercept stateless class-demo accounts cleanly before Firebase Auth
        const demoAcc = matchDemoLogin(email, password);
        if (demoAcc) {
          state.authFormDraft.password = '';
          state.authLoading = false;
          showToast(`Logged into ${demoAcc.name} (Demo Mode — changes not saved).`);
          await activateDemoSession(demoAcc);
          return;
        }

        const user = await signInAccount({ email, password });
        try { localStorage.setItem('gg_was_logged_in', '1'); } catch {}
        clearDemoSession();
        if (!user.isDemo) {
          await claimActiveSession(user.uid);
        }
        state.user = user;
        state.authFormDraft.password = '';
        state.editingDesignation = false;
        startProfileSubscription(user.uid);
        loadUserCredentialsAndCooldowns(user.uid);
        if (isAdminEmail(user.email)) loadAdminInbox();
        state.catalogScope = user.onboardingComplete ? 'recommended' : 'all';
        state.view = 'home';
        showToast(`Welcome back, ${user.name}!`);
      } catch (err) {
        state.authError = err?.message || 'Unable to log in. Please try again.';
      } finally {
        state.authLoading = false;
        render();
      }
    });
  }

  // Sign Up form (designation, branch, year + password rules ONLY here)
  const signupName = document.getElementById('signup-name');
  const signupEmail = document.getElementById('signup-email');
  const signupDob = document.getElementById('signup-dob');
  const signupDesignation = document.getElementById('signup-designation');
  const signupBranch = document.getElementById('signup-branch');
  const signupYear = document.getElementById('signup-year');
  const signupPassword = document.getElementById('signup-password');
  const signupConfirm = document.getElementById('signup-confirm');

  if (signupName) signupName.addEventListener('input', (e) => { state.authFormDraft.name = e.target.value; });
  if (signupEmail) {
    signupEmail.addEventListener('input', (e) => {
      state.authFormDraft.email = e.target.value;
      if (state.authAccountExists) state.authAccountExists = null;
    });
  }
  if (signupDob) signupDob.addEventListener('change', (e) => { state.authFormDraft.dob = e.target.value; });
  if (signupDesignation) {
    signupDesignation.addEventListener('change', (e) => {
      state.authFormDraft.designation = e.target.value;
      if (e.target.value === 'fresher') {
        state.authFormDraft.year = 'fresher';
        if (signupYear) signupYear.value = 'fresher';
      } else if (state.authFormDraft.year === 'fresher') {
        state.authFormDraft.year = 'year1';
        if (signupYear) signupYear.value = 'year1';
      }
    });
  }
  if (signupBranch) signupBranch.addEventListener('change', (e) => { state.authFormDraft.branch = e.target.value; });
  if (signupYear) {
    signupYear.addEventListener('change', (e) => {
      state.authFormDraft.year = e.target.value;
      if (e.target.value === 'fresher') {
        state.authFormDraft.designation = 'fresher';
        if (signupDesignation) signupDesignation.value = 'fresher';
      } else if (state.authFormDraft.designation === 'fresher') {
        state.authFormDraft.designation = 'student';
        if (signupDesignation) signupDesignation.value = 'student';
      }
    });
  }
  if (signupPassword) {
    signupPassword.addEventListener('input', (e) => {
      state.authFormDraft.password = e.target.value;
      updatePasswordChecklistDOM(e.target.value);
    });
  }
  const signupTermsCheck = document.getElementById('signup-terms-check');
  if (signupTermsCheck) {
    signupTermsCheck.addEventListener('change', (e) => {
      state.signupTermsAccepted = Boolean(e.target.checked);
    });
  }

  if (signupConfirm) signupConfirm.addEventListener('input', (e) => { state.authFormDraft.confirmPassword = e.target.value; });

  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.authLoading) return;

      const name = (document.getElementById('signup-name')?.value || '').trim();
      const email = (document.getElementById('signup-email')?.value || '').trim();
      const dob = (document.getElementById('signup-dob')?.value || '').trim();
      const designation = document.getElementById('signup-designation')?.value || state.authFormDraft.designation;
      const branch = document.getElementById('signup-branch')?.value || state.authFormDraft.branch;
      const year = document.getElementById('signup-year')?.value || state.authFormDraft.year;
      const password = document.getElementById('signup-password')?.value || '';
      const confirmPassword = document.getElementById('signup-confirm')?.value || '';

      Object.assign(state.authFormDraft, { name, email, dob, designation, branch, year, password, confirmPassword });

      state.authLoading = true;
      state.authError = '';
      state.authSuccess = '';
      state.authAccountExists = null;
      const btn = document.getElementById('auth-submit-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Creating Account...';
      }

      try {
        if (name.length < 2) {
          throw new Error('Please enter your full name (at least 2 characters).');
        }
        if (!validateEmail(email)) {
          throw new Error('Please enter a valid email address.');
        }
        const dobCheck = validateDob(dob);
        if (!dobCheck.valid) {
          throw new Error(dobCheck.error);
        }
        const pwCheck = evaluatePassword(password);
        if (!pwCheck.allPassed) {
          throw new Error('Please satisfy all 5 password requirements before continuing.');
        }
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match.');
        }
        const termsAccepted = Boolean(document.getElementById('signup-terms-check')?.checked ?? state.signupTermsAccepted);
        state.signupTermsAccepted = termsAccepted;
        if (!termsAccepted) {
          throw new Error('Please read and agree to the Grad Guide Terms & Conditions before creating your account.');
        }

        const res = await sendEmailOtp({ email, name });
        savePendingSignUp({ name, email, dob, designation, branch, year });
        state.otpToken = res.token;
        state.otpInput = '';
        state.entryScreen = 'otp';
        state.authSuccess = `Verification code sent to ${email}. Don't see it? Please check your Spam or Junk folder.`;
        showToast(`Verification code sent to ${email}. Don't see it? Please check your Spam or Junk folder.`);
        startOtpCooldown(60);
      } catch (err) {
        if (err?.code === 'ACCOUNT_EXISTS' || err?.status === 409) {
          state.authAccountExists = {
            email: email.toLowerCase(),
            providers: err.providers || [],
            message: err.message || 'An account with this email already exists.',
          };
          state.authError = '';
        } else {
          state.authError = err?.message || 'Unable to send verification code. Please try again.';
        }
      } finally {
        state.authLoading = false;
        render();
      }
    });
  }

  // OTP Verification form → verifies via Vercel API then creates Firebase user & Firestore users/{uid}
  const otpCodeInput = document.getElementById('otp-code');
  if (otpCodeInput) {
    otpCodeInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6);
      state.otpInput = e.target.value;
    });
  }

  const otpForm = document.getElementById('otp-form');
  if (otpForm) {
    otpForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.authLoading) return;

      const otp = (document.getElementById('otp-code')?.value || '').trim();
      state.otpInput = otp;

      state.authLoading = true;
      state.authError = '';
      state.authSuccess = '';
      const btn = document.getElementById('auth-submit-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Verifying...';
      }

      isFinishingEmailSignUp = true;
      try {
        await verifyEmailOtp({
          email: state.authFormDraft.email,
          otp,
          token: state.otpToken,
        });

        savePendingSignUp({
          name: state.authFormDraft.name,
          email: state.authFormDraft.email,
          dob: state.authFormDraft.dob,
          designation: state.authFormDraft.designation,
          branch: state.authFormDraft.branch,
          year: state.authFormDraft.year,
        });

        const user = await completeSignUpWithFirebase({
          name: state.authFormDraft.name,
          email: state.authFormDraft.email,
          password: state.authFormDraft.password,
          dob: state.authFormDraft.dob,
          designation: state.authFormDraft.designation,
          branch: state.authFormDraft.branch,
          year: state.authFormDraft.year,
          termsAccepted: true,
          termsVersion: TERMS_VERSION,
          termsAcceptedAt: new Date().toISOString(),
          profileConfirmed: false,
        });

        if (!user.isDemo) {
          await claimActiveSession(user.uid);
        }
        state.user = { ...user, profileConfirmed: false };
        state.editingDesignation = false;
        state.authFormDraft.password = '';
        state.authFormDraft.confirmPassword = '';
        state.otpToken = '';
        state.otpInput = '';
        stopOtpCooldown();
        startProfileSubscription(user.uid);
        loadUserCredentialsAndCooldowns(user.uid);
        state.catalogScope = 'recommended';
        state.view = 'home';
        // Open clean read-only confirmation + optional photo step pre-populated with exact saved Sign Up details
        populateConfirmProfileModalFromUser(state.user);
      } catch (err) {
        if (err?.code === 'ACCOUNT_EXISTS' || /email-already-in-use/i.test(String(err?.message || ''))) {
          clearPendingSignUp();
          stopOtpCooldown();
          state.otpToken = '';
          state.otpInput = '';
          state.entryScreen = 'signup';
          state.authAccountExists = {
            email: String(state.authFormDraft.email || '').trim().toLowerCase(),
            providers: [],
            message: 'An account with this email already exists.',
          };
          state.authError = '';
        } else {
          state.authError = err?.message || 'Unable to verify code. Please try again.';
        }
      } finally {
        isFinishingEmailSignUp = false;
        state.authLoading = false;
        render();
      }
    });
  }

  // Edit Profile form submit (Full Name + Date of Birth — protects immutable signed certs)
  const editProfileForm = document.getElementById('edit-profile-form');
  if (editProfileForm) {
    const nameInput = document.getElementById('edit-profile-name');
    const dobInput = document.getElementById('edit-profile-dob');
    if (nameInput) nameInput.addEventListener('input', (e) => { state.editProfileName = e.target.value; });
    if (dobInput) dobInput.addEventListener('change', (e) => { state.editProfileDob = e.target.value; });

    editProfileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.editProfileBusy || !state.user) return;

      const newName = (document.getElementById('edit-profile-name')?.value || '').trim();
      const newDob = (document.getElementById('edit-profile-dob')?.value || '').trim();
      state.editProfileName = newName;
      state.editProfileDob = newDob;
      state.editProfileError = '';

      if (newName.length < 2 || newName.length > 60) {
        state.editProfileError = 'Full Name must be between 2 and 60 characters.';
        render();
        return;
      }
      const dobCheck = validateDob(newDob);
      if (!dobCheck.valid) {
        state.editProfileError = dobCheck.error;
        render();
        return;
      }

      state.editProfileBusy = true;
      const saveBtn = document.getElementById('edit-profile-save-btn');
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = 'Saving...';
      }

      try {
        state.user = { ...state.user, name: newName, dob: dobCheck.dob };
        if (!state.user.isDemo) {
          await saveUserProfilePatch(state.user.uid, { name: newName, dob: dobCheck.dob });
          try {
            await updateAuthDisplayName(newName);
          } catch {}
          await syncUserPassportToFirestore();
        }
        state.editingProfile = false;
        state.editProfileError = '';
        state.profilePhotoSuccess = state.user.isDemo
          ? 'Profile updated in demo mode (resets on refresh).'
          : 'Profile updated';
        showToast('Profile updated');
      } catch (err) {
        state.editProfileError = err?.message || 'Unable to update profile right now.';
      } finally {
        state.editProfileBusy = false;
        render();
      }
    });
  }

  // Complete / Confirm Profile modal form (supports post-Email Sign-Up confirm + new Google onboarding)
  const completeProfileForm = document.getElementById('complete-profile-form');
  if (completeProfileForm) {
    const cpNameEl = document.getElementById('cp-name');
    const cpDobEl = document.getElementById('cp-dob');
    const cpBranchEl = document.getElementById('cp-branch');
    const cpYearEl = document.getElementById('cp-year');
    const cpTermsEl = document.getElementById('cp-terms-check');
    const cpPhotoEl = document.getElementById('cp-photo-input');
    if (cpNameEl) cpNameEl.addEventListener('input', (e) => { state.cpName = e.target.value; });
    if (cpDobEl) cpDobEl.addEventListener('change', (e) => { state.cpDob = e.target.value; });
    if (cpBranchEl) cpBranchEl.addEventListener('change', (e) => { state.cpBranch = e.target.value; });
    if (cpYearEl) cpYearEl.addEventListener('change', (e) => { state.cpYear = e.target.value; });
    if (cpTermsEl) cpTermsEl.addEventListener('change', (e) => { state.cpTermsAccepted = Boolean(e.target.checked); });
    if (cpPhotoEl) {
      cpPhotoEl.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        state.cpPhotoError = '';
        try {
          state.cpPhotoBusy = true;
          render();
          const croppedDataUrl = await openPhotoCropperModal(file);
          if (croppedDataUrl) {
            state.cpPhotoDataUrl = croppedDataUrl;
          }
        } catch (err) {
          state.cpPhotoError = err?.message || 'Unable to process photo. Please choose a JPG, PNG, or WebP under 5 MB.';
        } finally {
          state.cpPhotoBusy = false;
          render();
        }
      });
    }

    completeProfileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await submitCompleteOrConfirmProfile({ skipPhoto: false });
    });
  }

  // Minimal Forgot Password form
  const forgotEmail = document.getElementById('forgot-email');
  if (forgotEmail) forgotEmail.addEventListener('input', (e) => { state.authFormDraft.email = e.target.value; });

  const forgotForm = document.getElementById('forgot-form');
  if (forgotForm) {
    forgotForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.authLoading) return;

      const email = (document.getElementById('forgot-email')?.value || '').trim();
      state.authFormDraft.email = email;

      state.authLoading = true;
      state.authError = '';
      state.authSuccess = '';
      const btn = document.getElementById('auth-submit-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Sending...';
      }

      try {
        const res = await requestPasswordReset({ email });
        state.forgotSentEmail = email.toLowerCase();
        state.authSuccess = res.message;
        showToast(res.message);
      } catch (err) {
        state.authError = err?.message || 'Unable to send verification email. Please try again.';
      } finally {
        state.authLoading = false;
        render();
      }
    });
  }

  // Custom Branded Reset Password Portal form handlers
  const resetNewPwInput = document.getElementById('reset-new-password');
  const resetConfirmPwInput = document.getElementById('reset-confirm-password');
  if (resetNewPwInput && state.resetPortal) {
    resetNewPwInput.addEventListener('input', (e) => {
      state.resetPortal.newPassword = e.target.value;
      updateResetPasswordControlsInPlace();
    });
  }
  if (resetConfirmPwInput && state.resetPortal) {
    resetConfirmPwInput.addEventListener('input', (e) => {
      state.resetPortal.confirmPassword = e.target.value;
      updateResetPasswordControlsInPlace();
    });
  }
  const resetForm = document.getElementById('reset-password-form');
  if (resetForm && state.resetPortal) {
    resetForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const rp = state.resetPortal;
      if (!rp || rp.submitting) return;
      const newPw = document.getElementById('reset-new-password')?.value || '';
      const confirmPw = document.getElementById('reset-confirm-password')?.value || '';
      rp.newPassword = newPw;
      rp.confirmPassword = confirmPw;
      rp.error = '';

      const pwCheck = evaluatePassword(newPw);
      if (!pwCheck.allPassed) {
        rp.error = 'Please satisfy all 5 password requirements before updating.';
        render();
        return;
      }
      if (newPw !== confirmPw) {
        rp.error = 'Passwords do not match.';
        render();
        return;
      }

      rp.submitting = true;
      const btn = document.getElementById('reset-submit-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Updating Password…';
      }

      try {
        await verifyResetLinkWindow({
          oobCode: rp.oobCode,
          exp: rp.exp,
          sig: rp.sig,
        });
        await applyPasswordReset(rp.oobCode, newPw);
        stripResetParamsFromUrl();
        rp.newPassword = '';
        rp.confirmPassword = '';
        rp.stage = 'success';
        showToast('Password updated! You can now sign in.');
      } catch (err) {
        rp.error = err?.message || 'Unable to update password. Please try again.';
        if (/expired|invalid|already been used/i.test(rp.error)) {
          rp.expiredMessage = rp.error;
          rp.stage = 'expired';
        }
      } finally {
        rp.submitting = false;
        render();
      }
    });
  }

  // Onboarding tile picks
  document.querySelectorAll('[data-pick-branch]').forEach((el) => {
    el.addEventListener('click', () => {
      state.draftBranch = el.getAttribute('data-pick-branch');
      document.querySelectorAll('[data-pick-branch]').forEach((btn) => btn.classList.remove('selected'));
      el.classList.add('selected');
    });
  });

  document.querySelectorAll('[data-pick-year]').forEach((el) => {
    el.addEventListener('click', () => {
      state.draftYear = el.getAttribute('data-pick-year');
      document.querySelectorAll('[data-pick-year]').forEach((btn) => btn.classList.remove('selected'));
      el.classList.add('selected');
    });
  });

  // Bug Report form submit
  const bugForm = document.getElementById('bug-report-form');
  if (bugForm) {
    bugForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.bugSubmitting) return;
      const issueArea = document.getElementById('bug-area')?.value || 'Other';
      const description = (document.getElementById('bug-description')?.value || '').trim();
      const steps = (document.getElementById('bug-steps')?.value || '').trim();
      if (!description) {
        state.bugError = 'Please enter a short description of the bug.';
        render();
        return;
      }
      state.bugSubmitting = true;
      state.bugError = '';
      state.bugSuccess = '';
      render();
      const payload = {
        type: 'bug',
        issueArea,
        description,
        steps,
        pageUrl: window.location.href,
        viewport: `${window.innerWidth}×${window.innerHeight}`,
        userAgent: navigator.userAgent || '',
        userEmail: state.user?.email || '',
        userName: state.user?.name || 'Student',
        branch: getBranchLabel(state.user?.branch),
      };
      try {
        if (!state.user?.isDemo) {
          await submitBugReportDoc(payload);
        }
        sendFeedbackEmail(payload);
        state.bugSuccess = 'Bug report sent! Our team has been alerted by email.';
        showToast('Bug report submitted!');
        if (isUserAdmin()) loadAdminInbox();
      } catch (err) {
        state.bugError = err?.message || 'Could not submit bug report right now.';
      } finally {
        state.bugSubmitting = false;
        render();
      }
    });
  }

  // Suggest a Course form submit
  const suggestForm = document.getElementById('suggest-course-form');
  if (suggestForm) {
    suggestForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.suggestSubmitting) return;
      const targetBranch = document.getElementById('sug-branch')?.value || getBranchLabel(state.user?.branch);
      const platform = document.getElementById('sug-platform')?.value || 'Other';
      const courseTitle = (document.getElementById('sug-title')?.value || '').trim();
      const resourceUrl = (document.getElementById('sug-url')?.value || '').trim();
      const note = (document.getElementById('sug-note')?.value || '').trim();
      if (!courseTitle) {
        state.suggestError = 'Please enter the course title.';
        render();
        return;
      }
      state.suggestSubmitting = true;
      state.suggestError = '';
      state.suggestSuccess = '';
      render();
      const payload = {
        type: 'suggestion',
        targetBranch,
        courseTitle,
        platform,
        resourceUrl,
        note,
        userEmail: state.user?.email || '',
        userName: state.user?.name || 'Student',
        branch: getBranchLabel(state.user?.branch),
      };
      try {
        if (!state.user?.isDemo) {
          await submitCourseSuggestionDoc(payload);
        }
        sendFeedbackEmail(payload);
        state.suggestSuccess = 'Course suggestion sent! Thanks for helping grow Grad Guide.';
        showToast('Course suggestion submitted!');
        if (isUserAdmin()) loadAdminInbox();
      } catch (err) {
        state.suggestError = err?.message || 'Could not submit course suggestion right now.';
      } finally {
        state.suggestSubmitting = false;
        render();
      }
    });
  }

  // Master Console tabs, status updates, deletes
  document.querySelectorAll('[data-admin-tab]').forEach((el) => {
    el.addEventListener('click', () => {
      state.adminTab = el.getAttribute('data-admin-tab');
      render();
    });
  });
  document.querySelectorAll('[data-admin-status-id]').forEach((el) => {
    el.addEventListener('click', async () => {
      const col = el.getAttribute('data-admin-status-col');
      const id = el.getAttribute('data-admin-status-id');
      const val = el.getAttribute('data-admin-status-val');
      try {
        await updateAdminFeedbackStatus(col, id, val);
        showToast(`Status updated to ${val.replace('_', ' ')}`);
        loadAdminInbox();
      } catch (err) {
        showToast(err?.message || 'Status update failed.');
      }
    });
  });
  document.querySelectorAll('[data-admin-del-id]').forEach((el) => {
    el.addEventListener('click', async () => {
      if (!window.confirm('Delete this item permanently?')) return;
      const col = el.getAttribute('data-admin-del-col');
      const id = el.getAttribute('data-admin-del-id');
      try {
        await deleteAdminFeedbackDoc(col, id);
        showToast('Entry deleted.');
        loadAdminInbox();
      } catch (err) {
        showToast(err?.message || 'Delete failed.');
      }
    });
  });

  document.querySelectorAll('[data-complete-resource]').forEach((el) => {
    el.addEventListener('change', () => {
      toggleResourceCompleted(el.getAttribute('data-complete-resource'));
    });
  });

  // Backdrop clicks (non-dismissible for edit designation modal)
  document.querySelectorAll('[data-backdrop]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target !== el) return;
      const type = el.getAttribute('data-backdrop');
      if (type === 'search') {
        closeModalSmooth('[data-backdrop="search"]', () => {
          state.searchModalOpen = false;
          render();
        });
      } else if (type === 'video') {
        closeVideoModal();
      } else if (type === 'certificate') {
        closeModalSmooth('[data-backdrop="certificate"]', () => {
          state.certificateModal = null;
          render();
        });
      } else if (type === 'master-license') {
        closeModalSmooth('[data-backdrop="master-license"]', () => {
          state.masterLicenseModal = null;
          render();
        });
      } else if (type === 'course-picker') {
        closeModalSmooth('[data-backdrop="course-picker"]', () => {
          state.coursePickerOpen = false;
          render();
        });
      } else if (type === 'bug-report') {
        closeModalSmooth('[data-backdrop="bug-report"]', () => {
          state.bugModalOpen = false;
          render();
        });
      } else if (type === 'suggest-course') {
        closeModalSmooth('[data-backdrop="suggest-course"]', () => {
          state.suggestModalOpen = false;
          render();
        });
      } else if (type === 'terms') {
        closeModalSmooth('[data-backdrop="terms"]', () => {
          state.termsModalOpen = false;
          render();
        });
      } else if (type === 'profile-photo') {
        closeModalSmooth('[data-backdrop="profile-photo"]', () => {
          state.profileModalOpen = false;
          render();
        });
      }
    });
  });

  // Command search input
  const cmdInput = document.getElementById('cmd-search-input');
  if (cmdInput) {
    cmdInput.focus();
    const len = cmdInput.value.length;
    cmdInput.setSelectionRange(len, len);
    cmdInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      const box = document.getElementById('cmd-search-results');
      if (box) {
        box.innerHTML = renderSearchResultsHTML(state.searchQuery);
        bindSearchRowLinks(box);
      }
    });
    bindSearchRowLinks(document.getElementById('cmd-search-results'));
  }
}

function bindSearchRowLinks() {
  // Handled globally by top-level delegated click listener on document
}

// Single bulletproof top-level delegated click handler (try/catch safe, never detached)
document.addEventListener('click', (e) => {
  try {
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;

    const actionBtn = target.closest('[data-action]');
    if (actionBtn) {
      const action = actionBtn.getAttribute('data-action');
      handleDataAction(action, actionBtn, e);
      return;
    }

    const navBtn = target.closest('[data-nav]');
    if (navBtn) {
      e.preventDefault();
      setView(navBtn.getAttribute('data-nav'));
      return;
    }

    const entryBtn = target.closest('[data-entry-screen]');
    if (entryBtn) {
      e.preventDefault();
      state.entryScreen = entryBtn.getAttribute('data-entry-screen');
      state.authError = '';
      state.authSuccess = '';
      state.forgotSentEmail = '';
      state.authAccountExists = null;
      state.authLoading = false;
      state.showPassword = false;
      state.showConfirmPassword = false;
      render();
      return;
    }

    const startExamBtn = target.closest('[data-start-exam]');
    if (startExamBtn) {
      e.stopPropagation();
      openCourseExamModal(startExamBtn.getAttribute('data-start-exam'));
      return;
    }

    const courseCertBtn = target.closest('[data-open-course-cert]');
    if (courseCertBtn) {
      e.stopPropagation();
      e.preventDefault();
      openCertificateModal({ courseId: courseCertBtn.getAttribute('data-open-course-cert') });
      return;
    }

    const enrollBtn = target.closest('[data-toggle-enroll]');
    if (enrollBtn) {
      e.stopPropagation();
      toggleCourseEnrollment(enrollBtn.getAttribute('data-toggle-enroll'));
      return;
    }

    const openHuddleBtn = target.closest('[data-open-huddle]');
    if (openHuddleBtn) {
      state.searchModalOpen = false;
      setView('huddle', { courseId: openHuddleBtn.getAttribute('data-open-huddle'), platform: 'All' });
      return;
    }

    const jumpResBtn = target.closest('[data-jump-resource-course]');
    if (jumpResBtn) {
      state.searchModalOpen = false;
      setView('huddle', {
        courseId: jumpResBtn.getAttribute('data-jump-resource-course'),
        platform: jumpResBtn.getAttribute('data-jump-platform') || 'All',
      });
      return;
    }

    const selectHuddleBtn = target.closest('[data-select-huddle-course]');
    if (selectHuddleBtn) {
      state.activeCourseId = selectHuddleBtn.getAttribute('data-select-huddle-course');
      state.activePlatform = 'All';
      render();
      return;
    }

    const pickHuddleBtn = target.closest('[data-pick-huddle-course]');
    if (pickHuddleBtn) {
      state.activeCourseId = pickHuddleBtn.getAttribute('data-pick-huddle-course');
      state.activePlatform = 'All';
      state.coursePickerOpen = false;
      render();
      return;
    }

    const platformBtn = target.closest('[data-platform]');
    if (platformBtn) {
      state.activePlatform = platformBtn.getAttribute('data-platform');
      render();
      return;
    }

    const scopeBtn = target.closest('[data-scope]');
    if (scopeBtn) {
      state.catalogScope = scopeBtn.getAttribute('data-scope');
      render();
      return;
    }

    const pricingCatBtn = target.closest('[data-pricing-catalog]');
    if (pricingCatBtn) {
      e.preventDefault();
      const val = pricingCatBtn.getAttribute('data-pricing-catalog');
      if (val && state.catalogPricing !== val) {
        state.catalogPricing = val;
        render();
      }
      return;
    }

    const pricingHuddleBtn = target.closest('[data-pricing-huddle]');
    if (pricingHuddleBtn) {
      e.preventDefault();
      const val = pricingHuddleBtn.getAttribute('data-pricing-huddle');
      if (val && state.huddlePricing !== val) {
        state.huddlePricing = val;
        render();
      }
      return;
    }

    const branchFilterBtn = target.closest('[data-branch-filter]');
    if (branchFilterBtn) {
      state.selectedBranchFilter = branchFilterBtn.getAttribute('data-branch-filter');
      render();
      return;
    }

    const jumpBranchBtn = target.closest('[data-jump-branch]');
    if (jumpBranchBtn) {
      state.catalogScope = 'all';
      state.selectedBranchFilter = jumpBranchBtn.getAttribute('data-jump-branch');
      state.selectedYearFilter = 'all';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      return;
    }

    const yearFilterBtn = target.closest('[data-year-filter]');
    if (yearFilterBtn) {
      state.selectedYearFilter = yearFilterBtn.getAttribute('data-year-filter');
      render();
      return;
    }

    const watchVidBtn = target.closest('[data-watch-video]');
    if (watchVidBtn) {
      e.stopPropagation();
      const videoId = watchVidBtn.getAttribute('data-watch-video');
      const courseId = watchVidBtn.getAttribute('data-watch-course') || state.activeCourseId;
      state.videoModal = { courseId, videoId };
      render();
      return;
    }

    const certSwitchCourseBtn = target.closest('[data-cert-switch-course]');
    if (certSwitchCourseBtn) {
      const cid = certSwitchCourseBtn.getAttribute('data-cert-switch-course');
      const found = getVerifiedCertForCourse(cid);
      if (found) {
        state.certModalTab = 'course';
        openSignedCertificateModal(found);
      }
      return;
    }

    const certSwitchMasterBtn = target.closest('[data-cert-switch-master]');
    if (certSwitchMasterBtn) {
      state.certModalTab = 'master';
      render();
      return;
    }

    const copyRepoTokenBtn = target.closest('[data-copy-repo-token]');
    if (copyRepoTokenBtn) {
      e.preventDefault();
      const token = copyRepoTokenBtn.getAttribute('data-copy-repo-token') || '';
      if (token && navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(token).catch(() => {});
      }
      showToast('Verification token copied to clipboard!');
      return;
    }

    const certThemeBtn = target.closest('[data-cert-theme]');
    if (certThemeBtn) {
      state.certTheme = certThemeBtn.getAttribute('data-cert-theme') || 'alabaster';
      redrawCertCanvasInPlace();
      return;
    }

    const certFormatBtn = target.closest('[data-cert-format]');
    if (certFormatBtn) {
      state.certFormat = certFormatBtn.getAttribute('data-cert-format') || 'landscape';
      redrawCertCanvasInPlace();
      return;
    }

    const examPickBtn = target.closest('[data-exam-pick]');
    if (examPickBtn) {
      if (!state.examModal || state.examModal.submitting || state.examModal.result) return;
      const qid = examPickBtn.getAttribute('data-exam-qid');
      const idx = Number(examPickBtn.getAttribute('data-exam-pick'));
      state.examModal.answers[qid] = idx;
      updateExamSelectionInPlace(qid, idx);
      return;
    }

    const examJumpBtn = target.closest('[data-exam-jump]');
    if (examJumpBtn) {
      if (!state.examModal || state.examModal.submitting || state.examModal.result) return;
      state.examModal.currentIdx = Number(examJumpBtn.getAttribute('data-exam-jump'));
      // Keep mobile palette open by explicit user preference until user taps Hide Questions / Close
      updateExamContentInPlace();
      return;
    }

    // Close user dropdown on outside click WITHOUT clobbering mid-flight button clicks
    if (state.userMenuOpen && !target.closest('.user-menu-wrap')) {
      state.userMenuOpen = false;
      const dd = document.querySelector('.user-dropdown');
      if (dd) dd.remove();
      const trigger = document.querySelector('.user-pill-trigger[aria-expanded]');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }
  } catch (err) {
    console.error('Delegated click error:', err);
  }
});

// Delegated input & submit handlers for GitHub Repository Ownership Verifier (in-place updates, zero page refresh)
document.addEventListener('input', (e) => {
  const input = e.target?.closest?.('[data-repo-url-input]');
  if (!input) return;
  const cid = input.getAttribute('data-repo-url-input');
  if (cid) state.repoDraftUrls[cid] = input.value;
});

document.addEventListener('submit', async (e) => {
  const form = e.target?.closest?.('[data-repo-verify-form]');
  if (!form) return;
  e.preventDefault();
  if (!state.user) return;
  const courseId = form.getAttribute('data-repo-verify-form');
  if (!courseId || state.repoVerifyBusy[courseId]) return;

  const inputEl = form.querySelector(`[data-repo-url-input="${courseId}"]`);
  const repoUrl = String(inputEl?.value || state.repoDraftUrls[courseId] || '').trim();
  state.repoDraftUrls[courseId] = repoUrl;
  state.repoVerifyBusy[courseId] = true;
  state.repoVerifyError[courseId] = '';
  state.repoVerifySuccess[courseId] = '';

  const rerenderRepoCardInPlace = () => {
    const existing = document.querySelector(`[data-repo-card="${courseId}"]`);
    if (!existing) return;
    existing.outerHTML = renderRepoVerifyCard({
      courseId,
      uid: state.user.uid,
      verifiedRepo: state.user?.verifiedRepos?.[courseId] || null,
      draftUrl: state.repoDraftUrls[courseId] || '',
      busy: Boolean(state.repoVerifyBusy[courseId]),
      error: state.repoVerifyError[courseId] || '',
      success: state.repoVerifySuccess[courseId] || '',
      icons,
    });
  };
  rerenderRepoCardInPlace();

  try {
    const result = await verifyProjectRepoApi({
      apiBaseUrl: API_BASE_URL,
      repoUrl,
      uid: state.user.uid,
      courseId,
    });
    const nextVerifiedRepos = {
      ...(state.user.verifiedRepos || {}),
      [courseId]: result,
    };
    state.user = { ...state.user, verifiedRepos: nextVerifiedRepos };
    if (!state.user.isDemo) {
      await saveUserProfilePatch(state.user.uid, { verifiedRepos: nextVerifiedRepos });
      await syncUserPassportToFirestore();
    }
    state.repoVerifySuccess[courseId] = `Verified owner of ${result.owner}/${result.repoName}${state.user.isDemo ? ' (Demo Mode — in-memory)' : ' & saved to your profile!'}`;
    showToast(`Repository verified: ${result.owner}/${result.repoName}`);
  } catch (err) {
    state.repoVerifyError[courseId] = err?.message || 'Verification failed. Check your repository URL and token.';
  } finally {
    state.repoVerifyBusy[courseId] = false;
    rerenderRepoCardInPlace();
  }
});

// Keyboard shortcuts: ⌘K / Ctrl+K, Escape, and Exam A–D / 1–4 / ← / →
window.addEventListener('keydown', (e) => {
  const tag = (document.activeElement?.tagName || '').toLowerCase();
  const inInput = tag === 'input' || tag === 'textarea' || tag === 'select';

  if (
    state.examModal &&
    !state.examModal.loading &&
    !state.examModal.loadError &&
    !state.examModal.result &&
    !state.examModal.submitting &&
    !inInput &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey
  ) {
    const k = e.key.toLowerCase();
    const q = (state.examModal.questions || [])[state.examModal.currentIdx];
    const optMap = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    if (q && k in optMap) {
      e.preventDefault();
      state.examModal.answers = { ...state.examModal.answers, [q.id]: optMap[k] };
      updateExamSelectionInPlace(q.id, optMap[k]);
      return;
    }
    if (e.key === 'ArrowLeft' && state.examModal.currentIdx > 0) {
      e.preventDefault();
      state.examModal.currentIdx -= 1;
      updateExamContentInPlace();
      return;
    }
    if (e.key === 'ArrowRight' && state.examModal.currentIdx < (state.examModal.questions?.length || 1) - 1) {
      e.preventDefault();
      state.examModal.currentIdx += 1;
      updateExamContentInPlace();
      return;
    }
  }

  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    if (!state.user) return;
    e.preventDefault();
    state.searchModalOpen = !state.searchModalOpen;
    render();
  } else if (e.key === 'Escape') {
    if (state.videoModal) {
      closeVideoModal();
    } else if (state.examModal) {
      closeExamModal();
    } else if (state.certificateModal) {
      closeModalSmooth('[data-backdrop="certificate"]', () => {
        state.certificateModal = null;
        render();
      });
    } else if (state.searchModalOpen) {
      closeModalSmooth('[data-backdrop="search"]', () => {
        state.searchModalOpen = false;
        render();
      });
    } else if (state.userMenuOpen) {
      state.userMenuOpen = false;
      render();
    } else if (!state.user && state.entryScreen !== 'landing') {
      state.entryScreen = state.entryScreen === 'forgot' ? 'login' : 'landing';
      state.authError = '';
      state.authSuccess = '';
      render();
    }
  }
});

let unsubscribeProfile = null;
let otpTimer = null;

function stopProfileSubscription() {
  if (typeof unsubscribeProfile === 'function') {
    unsubscribeProfile();
    unsubscribeProfile = null;
  }
}

function startProfileSubscription(uid) {
  stopProfileSubscription();
  if (!uid) return;
  unsubscribeProfile = subscribeUserProfile(uid, (updatedProfile) => {
    // Enforce One Active Session Per User (EXEMPT stateless Demo accounts)
    if (state.user && !state.user.isDemo && !isClaimingSession()) {
      const remoteSessionId = String(updatedProfile?.activeSessionId || '');
      const localSessionId = getLocalSessionId();
      if (remoteSessionId && localSessionId && remoteSessionId !== localSessionId) {
        stopProfileSubscription();
        clearLocalSessionId();
        try { localStorage.removeItem('gg_was_logged_in'); } catch {}
        detachExamAntiCheatListeners();
        exitExamFullscreen();
        signOutAccount().catch(() => {});
        state.user = null;
        state.userCertificates = {};
        state.examCooldowns = {};
        state.examModal = null;
        state.entryScreen = 'login';
        state.authError = 'You were signed out because your account was logged in on another device.';
        showToast('You were signed out because your account was logged in on another device.');
        render();
        return;
      }
      if (remoteSessionId && !localSessionId) {
        try { localStorage.setItem('gg_session_id', remoteSessionId); } catch {}
      }
    }
    state.user = updatedProfile;
    render();
  });
}

function stopOtpCooldown() {
  if (otpTimer) {
    clearInterval(otpTimer);
    otpTimer = null;
  }
  state.otpCooldown = 0;
}

function startOtpCooldown(seconds = 60) {
  stopOtpCooldown();
  state.otpCooldown = seconds;
  otpTimer = setInterval(() => {
    state.otpCooldown = Math.max(0, state.otpCooldown - 1);
    const resendBtn = document.getElementById('resend-otp-btn');
    if (resendBtn) {
      resendBtn.textContent = state.otpCooldown > 0 ? `Resend in ${state.otpCooldown}s` : 'Resend OTP';
      resendBtn.disabled = state.otpCooldown > 0 || state.authLoading;
    }
    if (state.otpCooldown === 0) {
      stopOtpCooldown();
    }
  }, 1000);
}

async function hydrateVerifyRecord() {
  if (!state.verifyToken) return;
  state.verifyLoading = true;
  state.verifyResult = null;
  render();
  try {
    state.verifyResult = await verifyCertificateCrypto(state.verifyToken);
  } catch (err) {
    state.verifyResult = {
      valid: false,
      tampered: false,
      error: err?.message || 'Unable to verify signature right now.',
    };
  }
  state.verifyLoading = false;
  render();
}

async function hydratePassportRecord() {
  if (!state.passportUid) return;
  state.passportLoading = true;
  state.passportData = null;
  render();
  try {
    state.passportData = await fetchUserPassport(state.passportUid);
  } catch {
    state.passportData = null;
  }
  state.passportLoading = false;
  render();
}

function startGlobalCooldownTicker() {
  setInterval(() => {
    const buttons = document.querySelectorAll('[data-cooldown-course]');
    let expiredAny = false;
    buttons.forEach((btn) => {
      const cid = btn.getAttribute('data-cooldown-course');
      const unlockAt = getCourseCooldownUnlockAt(cid);
      if (unlockAt <= Date.now()) {
        expiredAny = true;
      } else {
        btn.innerHTML = `${icons.lock} Retry in ${formatCooldownHHMMSS(unlockAt - Date.now())}`;
      }
    });
    const resEl = document.getElementById('exam-result-cooldown');
    if (resEl && state.examModal?.result?.unlockAt) {
      resEl.textContent = formatCooldownHHMMSS(state.examModal.result.unlockAt - Date.now());
    }
    if (expiredAny) {
      render();
    }
  }, 1000);
}

function closeVideoModal() {
  const iframe = document.getElementById('gg-video-iframe');
  if (iframe) {
    iframe.src = '';
  }
  closeModalSmooth('[data-backdrop="video"]', () => {
    state.videoModal = null;
    render();
  });
}

function closeModalSmooth(selector, onDone) {
  const backdrop = document.querySelector(selector);
  if (!backdrop) {
    onDone();
    return;
  }
  if (backdrop.classList.contains('is-closing')) return;
  backdrop.classList.add('is-closing');
  setTimeout(onDone, 220);
}

const APP_VERSION_KEY = 'gg_app_version';

async function checkAppVersion() {
  try {
    const res = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    const remoteVersion = String(data?.version || '').trim();
    if (!remoteVersion) return;

    const storedVersion = localStorage.getItem(APP_VERSION_KEY);
    if (!storedVersion) {
      localStorage.setItem(APP_VERSION_KEY, remoteVersion);
      return;
    }

    if (storedVersion !== remoteVersion) {
      localStorage.setItem(APP_VERSION_KEY, remoteVersion);
      if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations) {
        try {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
        } catch {}
      }
      if ('caches' in window && caches.keys) {
        try {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        } catch {}
      }
      window.location.reload();
    }
  } catch {
    // Ignore offline / transient version-check errors
  }
}

// Boot: version freshness check + verify/passport route + Demo restore + Firebase Auth listener (zero welcome flash!)
checkAppVersion();
startGlobalCooldownTicker();

const restoredDemo = readDemoSessionAccount();
if (state.resetPortal?.active) {
  state.authReady = true;
  hydrateResetPasswordPortal();
} else if (state.verifyToken) {
  state.authReady = true;
  hydrateVerifyRecord();
} else if (state.passportUid) {
  state.authReady = true;
  hydratePassportRecord();
} else if (restoredDemo) {
  // Restore exact fresh demo session cleanly without flashing Welcome screen
  activateDemoSession(restoredDemo);
} else {
  // Keep App Splash Loader visible until first onAuthStateChanged callback resolves!
  state.authReady = false;
  render();
}

subscribeAuthState((profile) => {
  // Never overwrite an active sandboxed demo session from Firebase Auth state
  if (readDemoSessionAccount() && state.user?.isDemo) {
    state.authReady = true;
    return;
  }
  state.authReady = true;
  if (profile) {
    // Ignore mid-signup onAuthStateChanged firing before Firestore users/{uid} write completes
    if (isFinishingEmailSignUp) {
      return;
    }
    // Do not clobber a pending new Google user currently completing the onboarding modal
    if (state.completeProfileOpen && state.cpIsNewGoogleUser && state.user?.uid === profile.uid) {
      return;
    }
    try { localStorage.setItem('gg_was_logged_in', '1'); } catch {}
    state.user = profile;
    if (!profile.isDemo && profile.profileExists === false) {
      state.cpMode = 'complete';
      state.cpEditing = true;
      state.completeProfileOpen = true;
      state.cpIsNewGoogleUser = true;
      state.cpName = profile.name || '';
      state.cpDob = '';
      state.cpBranch = profile.branch || 'cse';
      state.cpYear = profile.year || 'year1';
      state.cpPhotoDataUrl = '';
      state.cpPhotoError = '';
      state.cpError = '';
    } else if (!profile.isDemo && profile.profileConfirmed === false) {
      populateConfirmProfileModalFromUser(profile);
      startProfileSubscription(profile.uid);
      loadUserCredentialsAndCooldowns(profile.uid);
      if (isAdminEmail(profile.email)) {
        loadAdminInbox();
      }
    } else {
      clearPendingSignUp();
      state.completeProfileOpen = false;
      state.cpIsNewGoogleUser = false;
      startProfileSubscription(profile.uid);
      loadUserCredentialsAndCooldowns(profile.uid);
      if (isAdminEmail(profile.email)) {
        loadAdminInbox();
      }
    }
  } else {
    try { localStorage.removeItem('gg_was_logged_in'); } catch {}
    stopProfileSubscription();
    state.user = null;
    state.userCertificates = {};
    state.examCooldowns = {};
    state.adminBugs = [];
    state.adminSuggestions = [];
  }
  if (!state.verifyToken && !state.passportUid && !state.resetPortal?.active) {
    render();
  }
});
