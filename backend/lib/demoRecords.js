// backend/lib/demoRecords.js — Read-only Class-Demo Credentials (Dynamically Signed with HMAC-SHA256)
// Pure CommonJS, outside /backend/api/, zero Firebase writes.
const crypto = require('crypto');

const DEMO_CERTIFICATES = {
  'GG-DEMO-C-2026': {
    certId: 'GG-DEMO-C-2026',
    uid: 'demo-linkedin-user',
    name: 'Vamsi Demo (LinkedIn)',
    studentName: 'Vamsi Demo (LinkedIn)',
    designation: 'College Student',
    branch: 'Information Technology (IT)',
    year: '1st Year Student',
    courseId: 'c-programming',
    courseTitle: 'C Programming Language Mastery',
    title: 'C Programming Language Mastery',
    courses: ['C Programming Language Mastery'],
    score: 23,
    total: 25,
    passed: true,
    durationSec: 2140,
    tabStrikes: 0,
    projectUrl: 'https://github.com/saivamsi20067/miniproject',
    projectVerified: true,
    progress: 100,
    issuedAt: '2026-12-10T10:30:00.000Z',
    date: 'December 10, 2026',
    dateIso: '2026-12-10T10:30:00.000Z',
    issueYear: 2026,
    issueMonth: 12,
    completedSources: [
      {
        platform: 'NPTEL',
        title: 'Problem Solving through Programming in C',
        provider: 'IIT Kharagpur',
        url: 'https://nptel.ac.in/courses/106105171',
      },
      {
        platform: 'YouTube',
        title: 'C Programming Tutorial for Beginners',
        provider: 'freeCodeCamp.org',
        url: 'https://www.youtube.com/watch?v=KJgsSFOSQv0',
      },
      {
        platform: 'edX',
        title: "CS50's Introduction to Computer Science (C Track)",
        provider: 'Harvard University',
        url: 'https://cs50.harvard.edu/x/',
      },
    ],
  },
  'GG-DEMO-DSA-2026': {
    certId: 'GG-DEMO-DSA-2026',
    uid: 'demo-linkedin-user',
    name: 'Vamsi Demo (LinkedIn)',
    studentName: 'Vamsi Demo (LinkedIn)',
    designation: 'College Student',
    branch: 'Information Technology (IT)',
    year: '1st Year Student',
    courseId: 'data-structures',
    courseTitle: 'Data Structures & Algorithms (DSA)',
    title: 'Data Structures & Algorithms (DSA)',
    courses: ['Data Structures & Algorithms (DSA)'],
    score: 24,
    total: 25,
    passed: true,
    durationSec: 2585,
    tabStrikes: 0,
    projectUrl: 'https://github.com/saivamsi20067/miniproject',
    projectVerified: true,
    progress: 100,
    issuedAt: '2026-12-14T14:15:00.000Z',
    date: 'December 14, 2026',
    dateIso: '2026-12-14T14:15:00.000Z',
    issueYear: 2026,
    issueMonth: 12,
    completedSources: [
      {
        platform: 'NPTEL',
        title: 'Programming, Data Structures and Algorithms using C',
        provider: 'IIT Madras',
        url: 'https://nptel.ac.in/courses/106106127',
      },
      {
        platform: 'YouTube',
        title: 'Data Structures Easy to Advanced (Google Engineer)',
        provider: 'freeCodeCamp.org',
        url: 'https://www.youtube.com/watch?v=RBSGKlAvoiM',
      },
      {
        platform: 'Coursera',
        title: 'Algorithms, Part I & II',
        provider: 'Princeton University',
        url: 'https://www.coursera.org/learn/algorithms-part1',
      },
    ],
  },
  'GG-DEMO-WEB-2026': {
    certId: 'GG-DEMO-WEB-2026',
    uid: 'demo-linkedin-user',
    name: 'Vamsi Demo (LinkedIn)',
    studentName: 'Vamsi Demo (LinkedIn)',
    designation: 'College Student',
    branch: 'Information Technology (IT)',
    year: '1st Year Student',
    courseId: 'fullstack-web',
    courseTitle: 'Full-Stack Web Engineering',
    title: 'Full-Stack Web Engineering',
    courses: ['Full-Stack Web Engineering'],
    score: 22,
    total: 25,
    passed: true,
    durationSec: 2890,
    tabStrikes: 0,
    projectUrl: 'https://github.com/saivamsi20067/miniproject',
    projectVerified: true,
    progress: 100,
    issuedAt: '2026-12-18T11:45:00.000Z',
    date: 'December 18, 2026',
    dateIso: '2026-12-18T11:45:00.000Z',
    issueYear: 2026,
    issueMonth: 12,
    completedSources: [
      {
        platform: 'freeCodeCamp',
        title: 'Full-Stack Web Development Curriculum',
        provider: 'freeCodeCamp.org',
        url: 'https://www.freecodecamp.org/learn/',
      },
      {
        platform: 'YouTube',
        title: 'Full Stack Web Development (HTML, CSS, JS, Node, MongoDB)',
        provider: 'freeCodeCamp.org',
        url: 'https://www.youtube.com/watch?v=nu_pCVPKzTk',
      },
      {
        platform: 'Docs',
        title: 'MDN Web Docs & Full-Stack Roadmap',
        provider: 'Mozilla / roadmap.sh',
        url: 'https://roadmap.sh/full-stack',
      },
    ],
  },
};

function signDemoCert(raw, secret) {
  const sourcesHash = crypto
    .createHash('sha256')
    .update(JSON.stringify(raw.completedSources || []))
    .digest('hex');

  const record = {
    ...raw,
    completedSources: raw.completedSources.map((s) => ({ ...s })),
    sourcesHash,
  };

  if (secret) {
    const parts = [
      record.certId,
      record.uid,
      record.studentName || record.name || '',
      record.courseId,
      String(record.score),
      String(record.total),
      String(record.durationSec),
      String(record.tabStrikes || 0),
      record.projectUrl || '',
      record.issuedAt,
      record.sourcesHash,
    ];
    record.signature = crypto.createHmac('sha256', secret).update(parts.join('|')).digest('hex');
  }
  return record;
}

function getSignedDemoCertificate(certId, secret) {
  const raw = DEMO_CERTIFICATES[String(certId || '').trim()];
  if (!raw) return null;
  return signDemoCert(raw, secret);
}

function getSignedDemoPassport(uid, secret) {
  if (String(uid || '').trim() !== 'demo-linkedin-user') return null;
  const certs = Object.keys(DEMO_CERTIFICATES).map((id) => signDemoCert(DEMO_CERTIFICATES[id], secret));
  return {
    uid: 'demo-linkedin-user',
    name: 'Vamsi Demo (LinkedIn)',
    designation: 'College Student',
    branch: 'Information Technology (IT)',
    year: '1st Year Student',
    targetRole: 'Full-Stack Engineer',
    readinessPct: 75,
    credentials: certs,
    certificates: certs,
  };
}

module.exports = {
  DEMO_CERTIFICATES,
  getSignedDemoCertificate,
  getSignedDemoPassport,
};
