/**
 * Grad Guide — Stateless Class-Demo Accounts (Zero Firestore Writes, Always Reset Cleanly)
 *
 * 1. Gemini Exam Demo:     exam.demo@gradguide.app     / ExamDemo@2026
 * 2. LinkedIn License Demo: linkedin.demo@gradguide.app / LinkedInDemo@2026
 */

const DEMO_SESSION_KEY = 'gg_demo_mode';

export const DEMO_ACCOUNTS = {
  exam: {
    key: 'exam',
    email: 'exam.demo@gradguide.app',
    password: 'ExamDemo@2026',
    uid: 'demo-exam-user',
    name: 'Vamsi Demo (Exam)',
    designation: 'student',
    branch: 'it',
    year: 'year1',
    targetRole: 'Software Development Engineer',
    courseIdsAt100: ['c-programming', 'data-structures'],
    certIds: [],
  },
  linkedin: {
    key: 'linkedin',
    email: 'linkedin.demo@gradguide.app',
    password: 'LinkedInDemo@2026',
    uid: 'demo-linkedin-user',
    name: 'Vamsi Demo (LinkedIn)',
    designation: 'student',
    branch: 'it',
    year: 'year1',
    targetRole: 'Full-Stack Engineer',
    courseIdsAt100: ['c-programming', 'data-structures', 'fullstack-web'],
    certIds: ['GG-DEMO-C-2026', 'GG-DEMO-DSA-2026', 'GG-DEMO-WEB-2026'],
  },
};

export function matchDemoLogin(email, password) {
  const normEmail = String(email || '').trim().toLowerCase();
  const pw = String(password || '');
  return (
    Object.values(DEMO_ACCOUNTS).find(
      (acc) => acc.email.toLowerCase() === normEmail && acc.password === pw
    ) || null
  );
}

export function saveDemoSessionKey(key) {
  try {
    if (key && DEMO_ACCOUNTS[key]) {
      sessionStorage.setItem(DEMO_SESSION_KEY, key);
    } else {
      sessionStorage.removeItem(DEMO_SESSION_KEY);
    }
  } catch {}
}

export function readDemoSessionAccount() {
  try {
    const key = sessionStorage.getItem(DEMO_SESSION_KEY);
    return key && DEMO_ACCOUNTS[key] ? DEMO_ACCOUNTS[key] : null;
  } catch {
    return null;
  }
}

export function clearDemoSession() {
  try {
    sessionStorage.removeItem(DEMO_SESSION_KEY);
  } catch {}
}

/** Build a completely fresh in-memory profile for a demo account */
export function buildFreshDemoProfile(account, courses, getCourseResources) {
  const completedMap = {};
  const completedIds = [];

  (account.courseIdsAt100 || []).forEach((cid) => {
    const course = courses.find((c) => c.id === cid);
    if (!course) return;
    getCourseResources(course).forEach((res) => {
      completedMap[res.id] = true;
      completedIds.push(res.id);
    });
  });

  return {
    uid: account.uid,
    name: account.name,
    email: account.email,
    designation: account.designation,
    branch: account.branch,
    year: account.year,
    targetRole: account.targetRole,
    onboardingComplete: true,
    isDemo: true,
    demoKey: account.key,
    selectedCourses: [...account.courseIdsAt100],
    selectedCourseIds: [...account.courseIdsAt100],
    completedResources: completedMap,
    completedResourceIds: completedIds,
    createdAt: null,
    updatedAt: null,
  };
}
