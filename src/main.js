import {
  BRANCHES,
  YEARS,
  COURSES,
} from './courseCatalog.js?v=20261219-7';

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
  subscribeAuthState,
  subscribeUserProfile,
  sendEmailOtp,
  verifyEmailOtp,
  signInAccount,
  signInWithGoogle,
  completeSignUpWithFirebase,
  requestPasswordReset,
  saveUserProfilePatch,
  arrayToCompletedMap,
  signOutAccount,
  saveCertificateToFirestore,
  fetchCertificateFromFirestore,
  evaluatePassword,
  validateEmail,
} from './authService.js?v=20261219-7';
import {
  configureCertificateAdapter,
  getOrCreateCertificateRecord,
  decodeVerificationToken,
  findStoredCertificateById,
  buildVerificationUrl,
  buildCertificatePostCaption,
  buildLinkedInPostUrl,
  buildLinkedInProfileCertUrl,
  downloadCertificatePng,
  renderCertificateCanvas,
} from './certificate.js?v=20261219-7';

// Wire Firestore public certificates writer into certificate.js
configureCertificateAdapter({
  save: (record) => saveCertificateToFirestore(record),
});

const DESIGNATION_TYPES = [
  { id: 'student', label: 'College Student' },
  { id: 'fresher', label: 'Newly Graduated / Fresher' },
];

function readVerifyTokenFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('verify') || '';
  } catch {
    return '';
  }
}

const state = {
  view: 'home', // 'home' | 'catalog' | 'huddle' | 'about'
  verifyToken: readVerifyTokenFromUrl(),
  verifyLoading: false,
  verifyRecord: null,
  certificateModal: null, // { payload, token, verificationUrl, caption, linkedInPostUrl, linkedInProfileUrl }
  videoModal: null, // { courseId, videoId }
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

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const icons = {
  cap: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.2 9 2.2 12 0v-5"/></svg>`,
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
  home: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>`,
  book: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  layers: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  info: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  google: `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.6-.21-2.36H12v4.48h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.74z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z"/><path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1C6.22 6.87 8.87 4.76 12 4.76z"/></svg>`,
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
  return b ? `${b.icon} ${b.id.toUpperCase()}` : 'Setup';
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

function getCourseProgress(course) {
  const completed = getCompletedResourceIds();
  const resources = getCourseResources(course);
  const total = resources.length;
  const done = resources.filter((r) => completed.includes(r.id)).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return { done, total, pct };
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
  targetCourses.forEach((course) => {
    const resources = getCourseResources(course);
    total += resources.length;
    done += resources.filter((r) => completed.includes(r.id)).length;
  });
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return {
    done,
    total,
    pct,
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
    saveUserProfilePatch(state.user.uid, { selectedCourses: nextIds }).catch((err) => {
      console.error('Failed to sync selectedCourses:', err);
      showToast('Could not sync course selection to cloud.');
    });
  }
  showToast(added ? `Added ${course?.title || 'course'} to your courses` : `Removed ${course?.title || 'course'}`);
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

function openCertificateModal(options = {}) {
  const { courseId = null } = options;
  const profile = getCertificateProfile();
  let scopeKey = 'track';
  let trackTitle = 'Full Career Track';
  let courses = [];

  if (courseId) {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) return;
    scopeKey = `course-${course.id}`;
    trackTitle = course.title;
    courses = [course.title];
  } else {
    const selectedCourses = COURSES.filter((c) => getSelectedCourseIds().includes(c.id));
    const completedCourses = getCompletedCoursesList();
    const list = selectedCourses.length && isFullSelectedTrackComplete() ? selectedCourses : completedCourses;
    if (!list.length) {
      showToast('Complete at least one course to unlock your certificate!');
      return;
    }
    scopeKey = `track-${list.map((c) => c.id).sort().join('_')}`;
    trackTitle =
      list.length === 1
        ? list[0].title
        : `${profile.branchLabel.split('(')[0].trim()} Mastery Track`;
    courses = list.map((c) => c.title);
  }

  const { payload, token, verificationUrl } = getOrCreateCertificateRecord({
    ownerKey: state.user?.uid || profile.ownerKey,
    uid: state.user?.uid || null,
    scopeKey,
    name: profile.name,
    designationLabel: profile.designationLabel,
    branchLabel: profile.branchLabel,
    yearLabel: profile.yearLabel,
    trackTitle,
    courses,
    progress: 100,
    preferCertIdUrl: Boolean(state.user && isFirebaseConfigured()),
  });

  const caption = buildCertificatePostCaption(payload, verificationUrl);
  const linkedInPostUrl = buildLinkedInPostUrl(caption);
  const linkedInProfileUrl = buildLinkedInProfileCertUrl({ payload, verificationUrl });

  state.certificateModal = {
    payload,
    token,
    verificationUrl,
    caption,
    linkedInPostUrl,
    linkedInProfileUrl,
  };
  state.userMenuOpen = false;
  render();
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

function toggleResourceCompleted(resourceId) {
  const prevActiveCourse = COURSES.find((c) => c.id === state.activeCourseId);
  const prevCourseDone = prevActiveCourse ? getCourseProgress(prevActiveCourse).pct === 100 : false;
  const prevTrackDone = isFullSelectedTrackComplete();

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
    saveUserProfilePatch(state.user.uid, { completedResources: completedMap }).catch((err) => {
      console.error('Failed to sync completedResources:', err);
      showToast('Could not sync progress to cloud.');
    });
  }

  const nowCourseDone = prevActiveCourse ? getCourseProgress(prevActiveCourse).pct === 100 : false;
  const nowTrackDone = isFullSelectedTrackComplete();

  if (markingDone && !prevTrackDone && nowTrackDone) {
    launchConfettiBurst();
    showToast('100% Complete! Official Certificate Unlocked!');
    render();
    return;
  }
  if (markingDone && !prevCourseDone && nowCourseDone) {
    launchConfettiBurst();
    showToast(`Completed ${prevActiveCourse.title}! Certificate unlocked.`);
    render();
    return;
  }

  updateHuddleProgressDOM(resourceId);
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
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'catalog', label: 'Pathways & Courses' },
    { id: 'huddle', label: 'Resource Huddle' },
    { id: 'about', label: 'About' },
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
          <button type="button" class="nav-search-btn" data-action="open-search" aria-label="Search courses and resources">
            ${icons.search}
            <span class="search-label">Search</span>
            <span class="kbd">⌘K</span>
          </button>

          ${
            user
              ? `
                <div class="user-menu-wrap">
                  <button type="button" class="user-pill" data-action="toggle-user-menu" aria-expanded="${state.userMenuOpen}">
                    <span class="user-avatar">${userInitial}</span>
                    <span>${escapeHtml(user.name.split(' ')[0])}</span>
                    <span class="user-branch-tag">${escapeHtml(branchBadge)}</span>
                  </button>
                  ${
                    state.userMenuOpen
                      ? `
                        <div class="user-dropdown glass-strong" role="menu">
                          <div class="dropdown-header">
                            <div class="dropdown-name">${escapeHtml(user.name)}</div>
                            <div class="dropdown-email">${escapeHtml(user.email)}</div>
                          </div>
                          ${(() => {
                            const ov = getOverallProgress();
                            return `
                              <div class="dropdown-progress">
                                <div class="mini-progress-meta" style="margin-bottom:6px;">
                                  <span>Course Progress</span>
                                  <strong id="profile-progress-label">${ov.done}/${ov.total} · ${ov.pct}%</strong>
                                </div>
                                <div class="progress-track" style="height:7px;">
                                  <div class="progress-fill" id="profile-progress-bar" style="--p:${(ov.pct / 100).toFixed(4)};"></div>
                                </div>
                                <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;">
                                  ${
                                    isFullSelectedTrackComplete() || getCompletedCoursesList().length > 0
                                      ? `<button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-action="open-track-certificate">${icons.award} View Certificate</button>`
                                      : ''
                                  }
                                  ${renderLinkedInButton(null, 'btn-linkedin-full', 'profile-linkedin-btn')}
                                </div>
                              </div>
                            `;
                          })()}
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
  const branchLabel = branchInfo ? `${branchInfo.icon} ${branchInfo.label}` : state.user.branch;
  const yearLabel = yearInfo?.label || state.user.year;
  const yearBadge = yearInfo?.badge || yearLabel;
  return `
    <div class="designation-bar glass reveal-observe">
      <div class="designation-meta">
        <span class="badge badge-indigo">${escapeHtml(branchLabel)}</span>
        <span class="badge badge-sky">${escapeHtml(yearBadge)}</span>
        <span style="font-size:0.86rem;color:var(--ink-muted);font-weight:500;">
          Showing tailored roadmaps &amp; resources for <strong>${escapeHtml(branchInfo?.label || state.user.branch)}</strong> (${escapeHtml(yearLabel)}).
        </span>
      </div>
      <button type="button" class="btn btn-glass btn-sm" data-action="edit-designation">
        ${icons.edit} Edit Designation (${escapeHtml(getBranchShortLabel(state.user.branch))} · ${escapeHtml(yearBadge)})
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

  return `
    <article class="course-card glass glass-card stagger-item" style="--i:${Math.min(idx, 10)};">
      <div class="card-top-row">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <span class="badge badge-indigo">${escapeHtml(course.branches.slice(0, 3).map((b) => b.toUpperCase()).join(' · '))}${course.branches.length > 3 ? ' +' : ''}</span>
          ${recommended ? `<span class="badge badge-free">Recommended</span>` : `<span class="badge badge-slate">${escapeHtml(course.level)}</span>`}
        </div>
        <span class="badge badge-sky">${escapeHtml(course.duration)}</span>
      </div>

      <h3 class="course-title">
        <button type="button" style="text-align:left;" data-open-huddle="${escapeHtml(course.id)}">
          ${escapeHtml(course.title)}
        </button>
      </h3>
      <p class="course-summary">${escapeHtml(course.summary)}</p>

      <div class="card-platforms">
        ${uniquePlatforms
          .map((p) => `<span class="platform-pill ${platformClass(p)}">${escapeHtml(p)}</span>`)
          .join('')}
      </div>

      <div class="mini-progress-wrap">
        <div class="mini-progress-meta">
          <span>${resources.length} huddled sources</span>
          <span>${progress.done}/${progress.total} done (${progress.pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="--p:${(progress.pct / 100).toFixed(4)};"></div>
        </div>
      </div>

      <div class="course-footer">
        <button type="button" class="btn ${enrolled ? 'btn-enrolled' : 'btn-glass'} btn-sm" data-toggle-enroll="${escapeHtml(course.id)}">
          ${enrolled ? `${icons.check} Selected` : '+ Select Course'}
        </button>
        ${
          progress.total > 0 && progress.pct === 100
            ? `<button type="button" class="btn btn-cert btn-sm" data-open-course-cert="${escapeHtml(course.id)}">${icons.award} Certificate</button>`
            : `<button type="button" class="btn btn-primary btn-sm" data-open-huddle="${escapeHtml(course.id)}">Open Huddle ${icons.arrowRight}</button>`
        }
      </div>
    </article>
  `;
}

function renderOverallProgressCard() {
  const ov = getOverallProgress();
  const selectedIds = getSelectedCourseIds();
  const trackedCourses = (selectedIds.length ? COURSES.filter((c) => selectedIds.includes(c.id)) : COURSES).slice(0, 3);
  const trackUnlocked = isFullSelectedTrackComplete();
  const completedCount = getCompletedCoursesList().length;

  return `
    ${
      trackUnlocked
        ? `
          <div class="celebration-banner glass reveal-observe">
            <div class="celebration-content">
              <div class="celebration-icon">${icons.award}</div>
              <div>
                <div class="celebration-title">All Selected Courses Completed — 100%!</div>
                <div class="celebration-sub">Your Official Grad Guide Completion Certificate is unlocked with a live verification link &amp; QR code.</div>
              </div>
            </div>
            <div class="celebration-actions">
              <button type="button" class="btn btn-cert btn-sm" data-action="open-track-certificate">
                ${icons.award} View Official Certificate
              </button>
              ${renderLinkedInButton(null, '', 'celebration-linkedin-btn')}
            </div>
          </div>
        `
        : ''
    }
    <div class="progress-overview-card glass reveal-observe">
      <div class="progress-overview-main">
        <div class="progress-overview-head">
          <div>
            <div class="section-eyebrow" style="margin-bottom:4px;">${escapeHtml(ov.scopeLabel)}</div>
            <h2 class="progress-overview-title">Your Course Progress</h2>
          </div>
          <div class="progress-overview-right">
            <span class="progress-pct-pill" id="overall-progress-label">${ov.done}/${ov.total} · ${ov.pct}%</span>
            ${
              trackUnlocked || completedCount > 0
                ? `<button type="button" class="btn btn-cert btn-sm" data-action="open-track-certificate">${icons.award} View Certificate</button>`
                : ''
            }
            ${renderLinkedInButton(null, '', 'overall-linkedin-btn')}
          </div>
        </div>
        <div class="progress-track" style="height:12px;margin-top:14px;">
          <div class="progress-fill" id="overall-progress-bar" style="--p:${(ov.pct / 100).toFixed(4)};"></div>
        </div>
        ${
          trackedCourses.length
            ? `
              <div class="progress-course-strip">
                ${trackedCourses
                  .map((c) => {
                    const p = getCourseProgress(c);
                    return `
                      <button type="button" class="progress-mini-item" data-open-huddle="${escapeHtml(c.id)}">
                        <div class="mini-progress-meta" style="margin-bottom:5px;">
                          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(c.title)}</span>
                          <strong>${p.pct}%</strong>
                        </div>
                        <div class="progress-track" style="height:6px;">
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

          <h1 class="hero-title stagger-item" style="--i:1;">
            One clear <span class="text-gradient">Grad Guide</span> across every learning platform.
          </h1>

          <p class="hero-subtitle stagger-item" style="--i:2;">
            Pick your branch and year, enroll in curated courses, and learn from free &amp; audited resources huddled from YouTube, Coursera, NPTEL, freeCodeCamp, edX, Khan Academy, and Official Docs.
          </p>

          <form class="hero-search-wrap stagger-item" style="--i:3;" id="hero-search-form">
            <div class="search-bar glass-strong">
              <span class="search-icon">${icons.search}</span>
              <input
                id="hero-search-input"
                class="search-input"
                type="text"
                placeholder="Search DSA, VLSI, CAD, Python, NPTEL, Coursera, SQL..."
                value="${escapeHtml(state.heroQuery)}"
                autocomplete="off"
              />
              <span class="kbd" style="margin-right:4px;">⌘K</span>
              <button type="submit" class="btn btn-primary">
                Explore ${icons.arrowRight}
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

          <div class="stats-strip stagger-item" style="--i:5;">
            <div class="stat-glass glass">
              <div class="stat-value">${BRANCHES.length}</div>
              <div class="stat-label">Academic Branches</div>
            </div>
            <div class="stat-glass glass">
              <div class="stat-value">${COURSES.length}</div>
              <div class="stat-label">Curated Courses</div>
            </div>
            <div class="stat-glass glass">
              <div class="stat-value">${totalResources}+</div>
              <div class="stat-label">Huddled Resources</div>
            </div>
            <div class="stat-glass glass">
              <div class="stat-value">${ACADEMY_PARTNERS.length}</div>
              <div class="stat-label">Top Free Academies</div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${renderDesignationBar()}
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
  const filtered = getFilteredCourses();
  const selectedIds = getSelectedCourseIds();
  const myCourses = COURSES.filter((c) => selectedIds.includes(c.id));

  return `
    <div class="view-stage">
      <section class="section" style="padding-top:34px;">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">Pathways &amp; Courses</div>
              <h1 class="section-title">Curated Catalog &amp; Career Tracks</h1>
              <p class="section-desc" style="margin-top:8px;">
                Select one or more courses to build your personal Resource Huddle, or follow a structured branch pathway.
              </p>
            </div>
            ${
              state.user?.onboardingComplete
                ? `
                  <div class="toggle-pill-group">
                    <button type="button" class="toggle-pill ${state.catalogScope === 'recommended' ? 'active' : ''}" data-scope="recommended">
                      Recommended (${COURSES.filter((c) => isCourseRecommended(c)).length})
                    </button>
                    <button type="button" class="toggle-pill ${state.catalogScope === 'all' ? 'active' : ''}" data-scope="all">
                      All Branches (${COURSES.length})
                    </button>
                  </div>
                `
                : ''
            }
          </div>

          ${renderDesignationBar()}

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
            state.catalogScope === 'all' || !state.user?.onboardingComplete
              ? `
                <div class="glass" style="padding:16px 18px;border-radius:var(--r-lg);margin-bottom:22px;display:flex;flex-direction:column;gap:12px;">
                  <div class="chip-row" aria-label="Filter by branch">
                    <button type="button" class="filter-chip ${state.selectedBranchFilter === 'all' ? 'active' : ''}" data-branch-filter="all">All Branches</button>
                    ${BRANCHES.map(
                      (b) => `
                      <button type="button" class="filter-chip ${state.selectedBranchFilter === b.id ? 'active' : ''}" data-branch-filter="${escapeHtml(b.id)}">
                        ${escapeHtml(b.icon)} ${escapeHtml(b.label)}
                      </button>
                    `
                    ).join('')}
                  </div>
                  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
                    <div class="chip-row">
                      <button type="button" class="filter-chip ${state.selectedYearFilter === 'all' ? 'active' : ''}" data-year-filter="all">All Years</button>
                      ${YEARS.map(
                        (y) => `
                        <button type="button" class="filter-chip ${state.selectedYearFilter === y.id ? 'active' : ''}" data-year-filter="${escapeHtml(y.id)}">
                          ${escapeHtml(y.label)}
                        </button>
                      `
                      ).join('')}
                    </div>
                    ${
                      state.heroQuery
                        ? `<button type="button" class="btn btn-glass btn-sm" data-action="clear-hero-query">Clear "${escapeHtml(state.heroQuery)}" ×</button>`
                        : ''
                    }
                  </div>
                </div>
              `
              : ''
          }

          ${
            filtered.length
              ? `<div class="grid-3">${filtered.map((c, idx) => renderCourseCard(c, idx)).join('')}</div>`
              : `
                <div class="empty-state glass">
                  <h3 style="font-family:var(--font-display);margin-bottom:8px;">No courses matched those filters</h3>
                  <p style="color:var(--ink-muted);margin-bottom:16px;">Try switching to All Branches or clearing your search keywords.</p>
                  <button type="button" class="btn btn-primary btn-sm" data-action="reset-catalog-filters">Show All Courses</button>
                </div>
              `
          }

          <div style="margin-top:54px;">
            <div class="section-header">
              <div>
                <div class="section-eyebrow">Browse by Discipline</div>
                <h2 class="section-title">Explore Branch Tracks</h2>
              </div>
            </div>
            <div class="grid-2">
              ${BRANCHES.map((branch, idx) => {
                const branchCourses = COURSES.filter((c) => c.branches.includes(branch.id));
                return `
                  <article class="pathway-card glass glass-card reveal-observe" style="--i:${idx};">
                    <div class="card-top-row">
                      <span class="badge badge-indigo">${escapeHtml(branch.icon)} ${escapeHtml(branch.id.toUpperCase())}</span>
                      <span class="badge badge-sky">${branchCourses.length} ${branchCourses.length === 1 ? 'Course' : 'Courses'}</span>
                    </div>
                    <h3 class="course-title">${escapeHtml(branch.label)}</h3>
                    <div class="pathway-steps">
                      ${branchCourses
                        .map(
                          (c) => `<button type="button" class="filter-chip" data-open-huddle="${escapeHtml(c.id)}">${escapeHtml(c.title)}</button>`
                        )
                        .join('')}
                    </div>
                    <div style="margin-top:auto;">
                      <button type="button" class="btn btn-glass btn-sm" data-jump-branch="${escapeHtml(branch.id)}">
                        Filter ${escapeHtml(branch.id.toUpperCase())} Courses ${icons.arrowRight}
                      </button>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderHuddleView() {
  const selectedIds = getSelectedCourseIds();
  const activeCourse = COURSES.find((c) => c.id === state.activeCourseId) || COURSES[0];
  const progress = getCourseProgress(activeCourse);
  const completedIds = getCompletedResourceIds();
  const enrolled = selectedIds.includes(activeCourse.id);
  const courseResources = getCourseResources(activeCourse);

  const visibleResources = courseResources.filter(
    (r) => state.activePlatform === 'All' || r.platform === state.activePlatform
  );

  // Order switcher: selected courses first
  const switcherCourses = [
    ...COURSES.filter((c) => selectedIds.includes(c.id)),
    ...COURSES.filter((c) => !selectedIds.includes(c.id)),
  ];

  return `
    <div class="view-stage">
      <section class="section" style="padding-top:34px;">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">Multi-Platform Resource Huddle</div>
              <h1 class="section-title">All Best Free Sources, Huddled Together</h1>
              <p class="section-desc" style="margin-top:8px;">
                Switch courses, filter by academy, launch original sources in a new tab, and check off resources to track real progress.
              </p>
            </div>
            <button type="button" class="btn btn-glass btn-sm" data-nav="catalog">← Back to Courses</button>
          </div>

          <div class="chip-row" style="margin-bottom:20px;">
            ${switcherCourses
              .map((c) => {
                const isSel = selectedIds.includes(c.id);
                return `
                  <button type="button" class="filter-chip ${c.id === activeCourse.id ? 'active' : ''}" data-select-huddle-course="${escapeHtml(c.id)}">
                    ${isSel ? '★ ' : ''}${escapeHtml(c.title)}
                  </button>
                `;
              })
              .join('')}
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
                <span>Course Progress</span>
                <strong id="huddle-progress-label">${progress.done}/${progress.total} · ${progress.pct}%</strong>
              </div>
              <div class="progress-track" style="height:10px;">
                <div class="progress-fill" id="huddle-progress-bar" style="--p:${(progress.pct / 100).toFixed(4)};"></div>
              </div>
              <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
                ${
                  progress.total > 0 && progress.pct === 100
                    ? `<button type="button" class="btn btn-cert btn-sm" style="width:100%;" data-open-course-cert="${escapeHtml(activeCourse.id)}">${icons.award} View Course Certificate</button>`
                    : ''
                }
                ${renderLinkedInButton(activeCourse, 'btn-linkedin-full', 'huddle-linkedin-btn')}
              </div>
              <div style="font-size:0.74rem;color:var(--ink-subtle);margin-top:8px;">
                ${state.user ? 'Progress saves automatically to your profile.' : 'Progress saved in this browser.'}
              </div>
            </div>
          </div>

          <div class="chip-row" style="margin-bottom:20px;" aria-label="Platform filter">
            ${PLATFORMS.map(
              (p) => `
              <button type="button" class="filter-chip ${state.activePlatform === p.id ? 'active' : ''}" data-platform="${escapeHtml(p.id)}">
                ${escapeHtml(p.label)}
              </button>
            `
            ).join('')}
          </div>

          ${
            visibleResources.length
              ? `
                <div class="grid-3">
                  ${visibleResources
                    .map((res, idx) => {
                      const done = completedIds.includes(res.id);
                      const isDirectFree = res.cost === 'Free' || res.cost === 'Free + Certificate';
                      const costClass = isDirectFree ? 'badge-free' : 'badge-audit';

                      if (res.videoId) {
                        const thumbUrl = `https://i.ytimg.com/vi/${res.videoId}/hqdefault.jpg`;
                        return `
                          <article class="resource-card video-resource-card glass glass-card stagger-item ${done ? 'completed' : ''}" data-resource-card="${escapeHtml(res.id)}" style="--i:${idx};">
                            <button type="button" class="video-thumb-btn" data-watch-video="${escapeHtml(res.videoId)}" data-watch-course="${escapeHtml(activeCourse.id)}" aria-label="Watch ${escapeHtml(res.title)} here">
                              <img src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(res.title)}" class="video-thumb-img" loading="lazy" />
                              <span class="video-play-overlay" aria-hidden="true">${icons.play}</span>
                              ${res.tag ? `<span class="video-style-badge">${escapeHtml(res.tag)}</span>` : ''}
                            </button>
                            <div class="video-card-body">
                              <div class="card-top-row">
                                <span class="platform-pill ${platformClass(res.platform)}">YouTube</span>
                                <span class="badge badge-free">${escapeHtml(res.cost)}</span>
                              </div>
                              <h3 class="resource-title">${escapeHtml(res.title)}</h3>
                              <div class="resource-meta">${escapeHtml(res.provider)}</div>
                              <div class="video-card-actions">
                                <button type="button" class="btn btn-primary btn-sm" data-watch-video="${escapeHtml(res.videoId)}" data-watch-course="${escapeHtml(activeCourse.id)}">
                                  Watch Here ▶
                                </button>
                                <a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">
                                  Open on YouTube ↗
                                </a>
                              </div>
                              <div class="resource-actions">
                                <label class="check-toggle ${done ? 'checked' : ''}" data-check-label="${escapeHtml(res.id)}">
                                  <input type="checkbox" ${done ? 'checked' : ''} data-complete-resource="${escapeHtml(res.id)}" />
                                  <span class="check-box"><span class="check-svg">${icons.check}</span></span>
                                  <span>${done ? 'Completed' : 'Mark Completed'}</span>
                                </label>
                              </div>
                            </div>
                          </article>
                        `;
                      }

                      const metaParts = [res.provider, res.duration].filter(Boolean);
                      return `
                        <article class="resource-card glass glass-card stagger-item ${done ? 'completed' : ''}" data-resource-card="${escapeHtml(res.id)}" style="--i:${idx};">
                          <div class="card-top-row">
                            <span class="platform-pill ${platformClass(res.platform)}">${escapeHtml(res.platform)}</span>
                            <span class="badge ${costClass}">${escapeHtml(res.cost)}</span>
                          </div>
                          <h3 class="resource-title">${escapeHtml(res.title)}</h3>
                          <div class="resource-meta">
                            ${escapeHtml(metaParts.join(' · '))}
                          </div>
                          <div class="resource-actions">
                            <label class="check-toggle ${done ? 'checked' : ''}" data-check-label="${escapeHtml(res.id)}">
                              <input type="checkbox" ${done ? 'checked' : ''} data-complete-resource="${escapeHtml(res.id)}" />
                              <span class="check-box"><span class="check-svg">${icons.check}</span></span>
                              <span>${done ? 'Completed' : 'Mark Completed'}</span>
                            </label>
                            <a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">
                              Open Source ${icons.external}
                            </a>
                          </div>
                        </article>
                      `;
                    })
                    .join('')}
                </div>
              `
              : `
                <div class="empty-state glass">
                  <h3 style="font-family:var(--font-display);margin-bottom:6px;">No ${escapeHtml(state.activePlatform)} resources in this course</h3>
                  <p style="color:var(--ink-muted);margin-bottom:16px;">Select "All" to view every huddled academy source for ${escapeHtml(activeCourse.title)}.</p>
                  <button type="button" class="btn btn-primary btn-sm" data-platform="All">Show All Platforms</button>
                </div>
              `
          }
        </div>
      </section>
    </div>
  `;
}

function renderAboutView() {
  return `
    <div class="view-stage">
      <section class="section" style="padding-top:34px;">
        <div class="container">
          <div class="glass" style="padding:36px 32px;border-radius:var(--r-xl);margin-bottom:26px;">
            <div class="section-eyebrow">About Grad Guide</div>
            <h1 class="section-title" style="max-width:740px;margin-bottom:14px;">
              Built for college students and freshers who want <span class="text-gradient">clarity, not tab overload.</span>
            </h1>
            <p style="font-size:1rem;color:var(--ink-muted);max-width:720px;margin-bottom:22px;">
              Grad Guide bridges university degrees and real-world careers by matching your exact branch and academic year to structured courses—and huddling the highest-signal free and free-audit resources from trusted global academies into one calm workspace.
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" data-nav="catalog">Explore Courses ${icons.arrowRight}</button>
              ${
                state.user
                  ? `<button type="button" class="btn btn-glass" data-nav="huddle">Open Resource Huddle</button>`
                  : `<button type="button" class="btn btn-glass" data-action="open-signup">Create Account</button>`
              }
            </div>
          </div>

          <div class="section-eyebrow">How It Works</div>
          <h2 class="section-title" style="margin-bottom:8px;">From Day One to Job-Ready in 3 Steps</h2>
          <div class="flow-grid">
            <div class="flow-card glass glass-card reveal-observe" style="--i:0;">
              <div class="flow-step-num">1</div>
              <h3 class="course-title" style="margin-bottom:6px;">Set Designation</h3>
              <p class="course-summary">Choose your branch (CSE, IT, AI &amp; DS, ECE, EEE, Mechanical, Civil, or Business) and current year or fresher status.</p>
            </div>
            <div class="flow-card glass glass-card reveal-observe" style="--i:1;">
              <div class="flow-step-num">2</div>
              <h3 class="course-title" style="margin-bottom:6px;">Pick Courses</h3>
              <p class="course-summary">Enroll in branch-matched core courses and placement tracks saved right inside My Selected Courses.</p>
            </div>
            <div class="flow-card glass glass-card reveal-observe" style="--i:2;">
              <div class="flow-step-num">3</div>
              <h3 class="course-title" style="margin-bottom:6px;">Learn from Huddled Platforms</h3>
              <p class="course-summary">Filter by YouTube, Coursera, NPTEL, freeCodeCamp, edX, Khan Academy, or Docs and track every completed resource.</p>
            </div>
          </div>

          <div style="margin-top:40px;">
            <div class="section-eyebrow">Supported Academies</div>
            <h2 class="section-title">Trusted Open &amp; University Sources</h2>
            <div class="academy-grid">
              ${ACADEMY_PARTNERS.map(
                (a, idx) => `
                <div class="academy-card glass glass-card reveal-observe" style="--i:${idx};">
                  <div style="font-family:var(--font-display);font-weight:700;font-size:1rem;color:var(--ink);margin-bottom:4px;">${escapeHtml(a.name)}</div>
                  <div style="font-size:0.82rem;color:var(--ink-muted);">${escapeHtml(a.note)}</div>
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
  return `
    <div class="welcome-stage">
      <header class="welcome-brand-header">
        <div class="welcome-brand-mark" aria-hidden="true">${icons.cap}</div>
        <div class="welcome-brand-name">GRAD GUIDE</div>
        <div class="welcome-brand-slogan">YOUR CAREER COMPASS</div>
      </header>

      <div class="welcome-grid">
        <section class="welcome-copy">
          <h1 class="welcome-heading">
            <span class="welcome-line-top">Welcome to</span>
            <span class="welcome-line-brand">Grad Guide</span>
          </h1>
          <p class="welcome-subtitle">
            Discover curated courses and clear paths<br class="welcome-br" />
            waiting just for you.
          </p>
          <div class="welcome-cta-wrap">
            <button type="button" class="welcome-start-btn" data-entry-screen="login">
              GET STARTED
            </button>
          </div>
        </section>

        <div class="welcome-art" aria-hidden="true">
          <div class="welcome-ring ring-outer"></div>
          <div class="welcome-ring ring-inner"></div>
          <div class="welcome-prism glass">
            <span class="prism-dot"></span>
          </div>
          <div class="welcome-accent-line"></div>
        </div>
      </div>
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

      ${state.authError ? `<div class="alert-banner alert-error" role="alert">${escapeHtml(state.authError)}</div>` : ''}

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

        <div class="form-group">
          <label class="form-label" for="signup-designation">Designation</label>
          <select id="signup-designation" class="form-input form-select">
            ${DESIGNATION_TYPES.map(
              (d) => `<option value="${escapeHtml(d.id)}" ${state.authFormDraft.designation === d.id ? 'selected' : ''}>${escapeHtml(d.label)}</option>`
            ).join('')}
          </select>
        </div>

        <div class="entry-grid-2">
          <div class="form-group">
            <label class="form-label" for="signup-branch">Branch</label>
            <select id="signup-branch" class="form-input form-select">
              ${BRANCHES.map(
                (b) => `<option value="${escapeHtml(b.id)}" ${state.authFormDraft.branch === b.id ? 'selected' : ''}>${escapeHtml(b.icon)} ${escapeHtml(b.label)}</option>`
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
  const submitLabel = state.authLoading ? 'Sending...' : 'Send Verification Email';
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
                    <div class="option-title">${escapeHtml(b.icon)} ${escapeHtml(b.label)}</div>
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

  return { courseMatches, resourceMatches };
}

function renderSearchResultsHTML(query) {
  const { courseMatches, resourceMatches } = getSearchMatches(query);
  if (!courseMatches.length && !resourceMatches.length) {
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
                <div style="font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(c.branches.map((b) => b.toUpperCase()).join(' · '))} · ${c.resources.length} sources</div>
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
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="brand-mark" style="width:28px;height:28px;border-radius:9px;">${icons.cap}</span>
            <strong style="font-family:var(--font-display);color:var(--ink);">Grad Guide</strong>
            <span>· Multi-Platform Career Huddle</span>
          </div>
          <div style="display:flex;gap:16px;flex-wrap:wrap;font-weight:600;">
            <button type="button" class="link-btn" style="text-decoration:none;color:var(--ink-muted);" data-nav="catalog">Pathways &amp; Courses</button>
            <button type="button" class="link-btn" style="text-decoration:none;color:var(--ink-muted);" data-nav="huddle">Resource Huddle</button>
            <button type="button" class="link-btn" style="text-decoration:none;color:var(--ink-muted);" data-nav="about">About</button>
          </div>
          <div>© 2026 Grad Guide</div>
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
    default:
      return renderHomeView();
  }
}

function renderCertificateModal() {
  const cert = state.certificateModal;
  if (!cert) return '';
  const { payload, verificationUrl, linkedInPostUrl, linkedInProfileUrl } = cert;

  return `
    <div class="modal-backdrop" data-backdrop="certificate">
      <div class="modal-card glass-strong cert-modal" role="dialog" aria-modal="true" aria-label="Official Grad Guide Completion Certificate">
        <div class="cert-modal-head">
          <div>
            <span class="badge badge-free" style="margin-bottom:6px;">${icons.award} Verified Credential · 100% Complete</span>
            <h2 style="font-family:var(--font-display);font-size:1.38rem;font-weight:700;letter-spacing:-0.02em;">
              Official Completion Certificate
            </h2>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;" data-action="close-certificate" aria-label="Close certificate modal">${icons.close}</button>
        </div>

        <div class="cert-canvas-frame">
          <canvas id="certificate-canvas" width="1600" height="1130"></canvas>
        </div>

        <div class="cert-meta-strip">
          <div><strong>Credential ID:</strong> <code>${escapeHtml(payload.certId)}</code></div>
          <div><strong>Issued:</strong> ${escapeHtml(payload.date)}</div>
          <a href="${escapeHtml(verificationUrl)}" target="_blank" rel="noopener noreferrer" class="entry-inline-link">Open Public Verify Page ↗</a>
        </div>

        <div class="cert-actions-grid">
          <button type="button" class="btn btn-primary" data-action="download-certificate">
            ${icons.download} Download Certificate (PNG)
          </button>
          <a
            href="${escapeHtml(linkedInPostUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-linkedin cert-action-li"
            id="cert-post-linkedin-btn"
          >
            ${icons.linkedin} Post on LinkedIn
          </a>
          <a
            href="${escapeHtml(linkedInProfileUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-glass"
          >
            ${icons.award} Add to LinkedIn Profile
          </a>
          <button type="button" class="btn btn-glass" data-action="copy-verify-link" id="copy-verify-btn">
            ${icons.copy} Copy Verification Link
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderVerificationPage() {
  if (state.verifyLoading) {
    return `
      <main class="entry-shell">
        <div class="entry-card glass-strong entry-form-card" style="text-align:center;">
          <h1 style="font-family:var(--font-display);font-size:1.4rem;margin-bottom:8px;">Verifying Credential...</h1>
          <p style="font-size:0.9rem;color:var(--ink-muted);">Checking Cloud Firestore record…</p>
        </div>
      </main>
    `;
  }

  let payload = state.verifyRecord;
  if (!payload) {
    payload = decodeVerificationToken(state.verifyToken) || findStoredCertificateById(state.verifyToken);
  }
  const verificationUrl = buildVerificationUrl(state.verifyToken);

  if (!payload) {
    return `
      <main class="entry-shell">
        <div class="entry-card glass-strong entry-form-card" style="text-align:center;">
          <h1 style="font-family:var(--font-display);font-size:1.55rem;margin-bottom:10px;">Invalid Verification Link</h1>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:22px;">
            This credential link appears incomplete or expired. Please check the full URL from the certificate or QR code.
          </p>
          <button type="button" class="btn btn-primary" data-action="exit-verify">
            Explore Grad Guide ${icons.arrowRight}
          </button>
        </div>
      </main>
    `;
  }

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
            <span class="verify-shield-icon">${icons.shieldCheck}</span>
            <div>
              <div class="verify-status-title">Verified Student Progress &amp; Certificate</div>
              <div class="verify-status-sub">Authentic Grad Guide Digital Credential · ${escapeHtml(payload.progress || 100)}% Completed</div>
            </div>
          </div>

          <div class="verify-details-grid">
            <div class="verify-detail-card">
              <span class="verify-detail-label">Student Name</span>
              <strong class="verify-detail-val">${escapeHtml(payload.name)}</strong>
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
              <span class="verify-detail-label">Completion Date</span>
              <strong class="verify-detail-val">${escapeHtml(payload.date)}</strong>
            </div>
          </div>

          <div class="verify-courses-box">
            <div class="section-eyebrow" style="margin-bottom:8px;">Completed Course(s) — ${escapeHtml(payload.title)}</div>
            <div class="chip-row">
              ${(payload.courses && payload.courses.length ? payload.courses : [payload.title])
                .map((c) => `<span class="badge badge-free">✓ ${escapeHtml(c)}</span>`)
                .join('')}
            </div>
          </div>

          <div class="cert-canvas-frame" style="margin-top:20px;">
            <canvas id="verify-cert-canvas" width="1600" height="1130"></canvas>
          </div>

          <div class="verify-actions-row">
            <button type="button" class="btn btn-primary" data-action="download-verify-cert">
              ${icons.download} Download Certificate (PNG)
            </button>
            <button type="button" class="btn btn-glass" data-action="copy-verify-link" id="copy-verify-btn">
              ${icons.copy} Copy Verification Link
            </button>
            <a href="${escapeHtml(buildLinkedInProfileCertUrl({ payload, verificationUrl }))}" target="_blank" rel="noopener noreferrer" class="btn-linkedin">
              ${icons.linkedin} Add to LinkedIn Profile
            </a>
          </div>
        </section>
      </div>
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

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  if (state.verifyToken) {
    root.innerHTML = renderVerificationPage();
    bindEvents();
    const payload =
      state.verifyRecord ||
      decodeVerificationToken(state.verifyToken) ||
      findStoredCertificateById(state.verifyToken);
    const vCanvas = document.getElementById('verify-cert-canvas');
    if (payload && vCanvas) {
      renderCertificateCanvas(vCanvas, payload, buildVerificationUrl(state.verifyToken)).catch(() => {});
    }
    renderToast();
    return;
  }

  if (!state.user) {
    root.innerHTML = renderEntryShell();
  } else {
    root.innerHTML = `
      <div class="page-shell">
        ${renderNavbar()}
        <main>${renderMainContent()}</main>
        ${renderFooter()}
        ${renderMobileBottomNav()}
      </div>
      ${renderOnboardingModal()}
      ${renderCertificateModal()}
      ${renderVideoModal()}
      ${renderSearchModal()}
    `;
  }

  bindEvents();
  setupRevealObserver();
  if (state.certificateModal) {
    const cCanvas = document.getElementById('certificate-canvas');
    if (cCanvas) {
      renderCertificateCanvas(cCanvas, state.certificateModal.payload, state.certificateModal.verificationUrl).catch(() => {});
    }
  }
  renderToast();
}

function updateHuddleProgressDOM(resourceId) {
  const activeCourse = COURSES.find((c) => c.id === state.activeCourseId);
  if (!activeCourse) return;
  const { done, total, pct } = getCourseProgress(activeCourse);
  const completedIds = getCompletedResourceIds();
  const isDone = completedIds.includes(resourceId);

  const label = document.getElementById('huddle-progress-label');
  const bar = document.getElementById('huddle-progress-bar');
  if (label) label.textContent = `${done}/${total} · ${pct}%`;
  if (bar) bar.style.setProperty('--p', (pct / 100).toFixed(4));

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
    const textSpan = checkLabel.querySelector('span:last-child');
    if (textSpan) textSpan.textContent = isDone ? 'Completed' : 'Mark Completed';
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

function bindEvents() {
  // Navigation buttons
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      setView(el.getAttribute('data-nav'));
    });
  });

  // Hero search form
  const heroForm = document.getElementById('hero-search-form');
  const heroInput = document.getElementById('hero-search-input');
  if (heroForm && heroInput) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.heroQuery = heroInput.value.trim();
      state.catalogScope = 'all';
      setView('catalog');
    });
  }

  // Generic actions
  document.querySelectorAll('[data-action]').forEach((el) => {
    el.addEventListener('click', () => {
      const action = el.getAttribute('data-action');
      switch (action) {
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
          const canvas = document.getElementById('certificate-canvas');
          if (downloadCertificatePng(canvas, state.certificateModal?.payload?.name)) {
            showToast('Certificate PNG downloaded!');
          }
          break;
        }
        case 'download-verify-cert': {
          const canvas = document.getElementById('verify-cert-canvas');
          const payload = decodeVerificationToken(state.verifyToken) || findStoredCertificateById(state.verifyToken);
          if (downloadCertificatePng(canvas, payload?.name)) {
            showToast('Certificate PNG downloaded!');
          }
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
        case 'exit-verify':
          state.verifyToken = '';
          state.verifyRecord = null;
          state.verifyLoading = false;
          try {
            window.history.replaceState({}, '', window.location.pathname);
          } catch {}
          render();
          break;
        case 'open-login':
          openAuthModal('login');
          break;
        case 'open-signup':
          openAuthModal('signup');
          break;
        case 'google-signin': {
          if (state.authLoading) break;
          state.authLoading = true;
          state.authError = '';
          state.authSuccess = '';
          el.disabled = true;
          const labelSpan = el.querySelector('span');
          if (labelSpan) labelSpan.textContent = 'Connecting to Google...';
          (async () => {
            try {
              const user = await signInWithGoogle();
              state.user = user;
              state.editingDesignation = false;
              state.authFormDraft.password = '';
              state.authFormDraft.confirmPassword = '';
              startProfileSubscription(user.uid);
              state.catalogScope = 'recommended';
              state.view = 'home';
              showToast(`Welcome, ${user.name}!`);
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
              state.authSuccess = res.message || `New code sent to ${state.authFormDraft.email}.`;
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
        case 'toggle-pw-eye':
          state.showPassword = !state.showPassword;
          render();
          break;
        case 'toggle-confirm-eye':
          state.showConfirmPassword = !state.showConfirmPassword;
          render();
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
          stopProfileSubscription();
          signOutAccount().catch(() => {});
          state.user = null;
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
    });
  });

  // YouTube video card "Watch Here" / thumbnail buttons
  document.querySelectorAll('[data-watch-video]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const videoId = el.getAttribute('data-watch-video');
      const courseId = el.getAttribute('data-watch-course') || state.activeCourseId;
      state.videoModal = { courseId, videoId };
      render();
    });
  });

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

  // Course certificate buttons (single completed course)
  document.querySelectorAll('[data-open-course-cert]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openCertificateModal({ courseId: el.getAttribute('data-open-course-cert') });
    });
  });

  // Certificate Modal "Post on LinkedIn" button (auto-downloads PNG + copies caption + 1s tooltip)
  const certPostLi = document.getElementById('cert-post-linkedin-btn');
  if (certPostLi && state.certificateModal) {
    certPostLi.addEventListener('click', () => {
      const canvas = document.getElementById('certificate-canvas');
      downloadCertificatePng(canvas, state.certificateModal.payload.name);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(state.certificateModal.caption).catch(() => {});
      }
      showInlineTooltip(certPostLi, 'Certificate image downloaded — attach it in the LinkedIn post window!');
      showToast('Certificate PNG downloaded & caption copied!');
    });
  }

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

  // Entry screen navigation (landing / login / signup / forgot)
  document.querySelectorAll('[data-entry-screen]').forEach((el) => {
    el.addEventListener('click', () => {
      const next = el.getAttribute('data-entry-screen');
      state.entryScreen = next;
      state.authError = '';
      state.authSuccess = '';
      state.authLoading = false;
      state.showPassword = false;
      state.showConfirmPassword = false;
      render();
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
        const user = await signInAccount({ email, password });
        state.user = user;
        state.authFormDraft.password = '';
        state.editingDesignation = false;
        startProfileSubscription(user.uid);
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
  const signupDesignation = document.getElementById('signup-designation');
  const signupBranch = document.getElementById('signup-branch');
  const signupYear = document.getElementById('signup-year');
  const signupPassword = document.getElementById('signup-password');
  const signupConfirm = document.getElementById('signup-confirm');

  if (signupName) signupName.addEventListener('input', (e) => { state.authFormDraft.name = e.target.value; });
  if (signupEmail) signupEmail.addEventListener('input', (e) => { state.authFormDraft.email = e.target.value; });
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
  if (signupConfirm) signupConfirm.addEventListener('input', (e) => { state.authFormDraft.confirmPassword = e.target.value; });

  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.authLoading) return;

      const name = (document.getElementById('signup-name')?.value || '').trim();
      const email = (document.getElementById('signup-email')?.value || '').trim();
      const designation = document.getElementById('signup-designation')?.value || state.authFormDraft.designation;
      const branch = document.getElementById('signup-branch')?.value || state.authFormDraft.branch;
      const year = document.getElementById('signup-year')?.value || state.authFormDraft.year;
      const password = document.getElementById('signup-password')?.value || '';
      const confirmPassword = document.getElementById('signup-confirm')?.value || '';

      Object.assign(state.authFormDraft, { name, email, designation, branch, year, password, confirmPassword });

      state.authLoading = true;
      state.authError = '';
      state.authSuccess = '';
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
        const pwCheck = evaluatePassword(password);
        if (!pwCheck.allPassed) {
          throw new Error('Please satisfy all 5 password requirements before continuing.');
        }
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match.');
        }

        const res = await sendEmailOtp({ email, name });
        state.otpToken = res.token;
        state.otpInput = '';
        state.entryScreen = 'otp';
        state.authSuccess = res.message || `6-digit verification code sent to ${email}.`;
        startOtpCooldown(60);
      } catch (err) {
        state.authError = err?.message || 'Unable to send verification code. Please try again.';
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

      try {
        await verifyEmailOtp({
          email: state.authFormDraft.email,
          otp,
          token: state.otpToken,
        });

        const user = await completeSignUpWithFirebase({
          name: state.authFormDraft.name,
          email: state.authFormDraft.email,
          password: state.authFormDraft.password,
          designation: state.authFormDraft.designation,
          branch: state.authFormDraft.branch,
          year: state.authFormDraft.year,
        });

        state.user = user;
        state.editingDesignation = false;
        state.authFormDraft.password = '';
        state.authFormDraft.confirmPassword = '';
        state.otpToken = '';
        state.otpInput = '';
        stopOtpCooldown();
        startProfileSubscription(user.uid);
        state.catalogScope = 'recommended';
        state.view = 'home';
        const yearInfo = getYearInfo(user.year);
        showToast(`Welcome, ${user.name}! Tailored for ${getBranchLabel(user.branch)} · ${yearInfo?.label || user.year}.`);
      } catch (err) {
        state.authError = err?.message || 'Unable to verify code. Please try again.';
      } finally {
        state.authLoading = false;
        render();
      }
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
        state.authSuccess = res.message;
      } catch (err) {
        state.authError = err?.message || 'Unable to send verification email. Please try again.';
      } finally {
        state.authLoading = false;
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

  // Catalog scope & filters
  document.querySelectorAll('[data-scope]').forEach((el) => {
    el.addEventListener('click', () => {
      state.catalogScope = el.getAttribute('data-scope');
      render();
    });
  });

  document.querySelectorAll('[data-branch-filter]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedBranchFilter = el.getAttribute('data-branch-filter');
      render();
    });
  });

  document.querySelectorAll('[data-jump-branch]').forEach((el) => {
    el.addEventListener('click', () => {
      state.catalogScope = 'all';
      state.selectedBranchFilter = el.getAttribute('data-jump-branch');
      state.selectedYearFilter = 'all';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    });
  });

  document.querySelectorAll('[data-year-filter]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedYearFilter = el.getAttribute('data-year-filter');
      render();
    });
  });

  // Course enroll & open huddle
  document.querySelectorAll('[data-toggle-enroll]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleCourseEnrollment(el.getAttribute('data-toggle-enroll'));
    });
  });

  document.querySelectorAll('[data-open-huddle]').forEach((el) => {
    el.addEventListener('click', () => {
      state.searchModalOpen = false;
      setView('huddle', { courseId: el.getAttribute('data-open-huddle'), platform: 'All' });
    });
  });

  document.querySelectorAll('[data-select-huddle-course]').forEach((el) => {
    el.addEventListener('click', () => {
      state.activeCourseId = el.getAttribute('data-select-huddle-course');
      state.activePlatform = 'All';
      render();
    });
  });

  document.querySelectorAll('[data-platform]').forEach((el) => {
    el.addEventListener('click', () => {
      state.activePlatform = el.getAttribute('data-platform');
      render();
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

function bindSearchRowLinks(container) {
  if (!container) return;
  container.querySelectorAll('[data-open-huddle]').forEach((el) => {
    el.addEventListener('click', () => {
      state.searchModalOpen = false;
      setView('huddle', { courseId: el.getAttribute('data-open-huddle'), platform: 'All' });
    });
  });
  container.querySelectorAll('[data-jump-resource-course]').forEach((el) => {
    el.addEventListener('click', () => {
      state.searchModalOpen = false;
      setView('huddle', {
        courseId: el.getAttribute('data-jump-resource-course'),
        platform: el.getAttribute('data-jump-platform') || 'All',
      });
    });
  });
}

// Close user dropdown on outside click
document.addEventListener('click', (e) => {
  if (state.userMenuOpen && !e.target.closest('.user-menu-wrap')) {
    state.userMenuOpen = false;
    render();
  }
});

// Keyboard shortcuts: ⌘K / Ctrl+K & Escape
window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    if (!state.user) return;
    e.preventDefault();
    state.searchModalOpen = !state.searchModalOpen;
    render();
  } else if (e.key === 'Escape') {
    if (state.videoModal) {
      closeVideoModal();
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
  if (isFirebaseConfigured()) {
    state.verifyLoading = true;
    render();
    try {
      const record = await fetchCertificateFromFirestore(state.verifyToken);
      if (record) {
        state.verifyRecord = record;
      }
    } catch {}
    state.verifyLoading = false;
  }
  render();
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

// Boot: version freshness check + verify route + Firebase Auth listener + live Firestore sync
checkAppVersion();
if (state.verifyToken) {
  hydrateVerifyRecord();
} else {
  render();
}

subscribeAuthState((profile) => {
  state.authReady = true;
  if (profile) {
    state.user = profile;
    startProfileSubscription(profile.uid);
  } else {
    stopProfileSubscription();
    state.user = null;
  }
  render();
});
