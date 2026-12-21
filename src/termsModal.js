/**
 * Grad Guide — Terms & Conditions Module (src/termsModal.js)
 * Tailored specifically to Grad Guide's roadmaps, proctored AI assessments,
 * GitHub authenticity checks, and cryptographically signed credentials.
 */

export const TERMS_VERSION = '2026-12';
export const TERMS_UPDATED_LABEL = 'Last Updated: December 2026';

export const TERMS_SECTIONS = [
  {
    num: '1',
    title: 'Platform Purpose & Independent Credentials',
    body: 'Grad Guide provides curated multi-branch engineering roadmaps, free reference materials, and proctored skill assessments. Grad Guide is an independent skill-verification platform and does not grant accredited university degrees.',
  },
  {
    num: '2',
    title: 'Third-Party Learning Resources & Optional Paid Courses',
    body: 'External links (YouTube, NPTEL, Coursera, edX, freeCodeCamp, MIT OCW, OpenStax, roadmap.sh, Official Docs) belong to their respective owners. Paid courses are completely optional and never required to unlock exams.',
  },
  {
    num: '3',
    title: 'Proctored AI Assessments & Academic Integrity',
    body: 'Assessments are 25-question, 45-minute timed proctored exams powered by Gemini. Tab-switching, external assistance, automated scraping, or sharing questions violates these terms and may trigger exam termination (2-strike rule) or credential revocation.',
  },
  {
    num: '4',
    title: 'GitHub Project Authenticity',
    body: "Any submitted GitHub repository must be the student's own public, non-forked work verified via the ownership token. Submitting plagiarized or third-party repositories is strictly prohibited.",
  },
  {
    num: '5',
    title: 'Cryptographic Certificates & Public Skill Passport',
    body: 'Earned certificates carry immutable HMAC-SHA256 signatures locking the issued student name, score, and completion date. Students control sharing their public Skill Passport (?passport=) and verification URLs (?verify=).',
  },
  {
    num: '6',
    title: 'Account Data & Privacy',
    body: 'Full Name, Email, Date of Birth, Branch/Year, and optional Profile Photo are used solely to personalize roadmaps, render verified credentials, and prevent duplicate or fraudulent accounts.',
  },
  {
    num: '7',
    title: 'Acceptable Use & Service Changes',
    body: 'Users agree not to abuse APIs, impersonate others, or disrupt service availability; Grad Guide reserves the right to update courses, assessments, or terms.',
  },
];

export function renderTermsCheckbox({ id = 'terms-accept-checkbox', checked = false } = {}) {
  return `
    <label class="terms-check-row" for="${id}">
      <input type="checkbox" id="${id}" class="terms-checkbox" ${checked ? 'checked' : ''} required />
      <span>
        I have read and agree to the Grad Guide
        <button type="button" class="terms-link-btn" data-action="open-terms-modal">Terms &amp; Conditions</button>
      </span>
    </label>
  `;
}

export function renderTermsModal({ open, icons }) {
  if (!open) return '';
  return `
    <div class="modal-backdrop terms-backdrop" data-backdrop="terms">
      <div class="modal-card glass-strong terms-modal" role="dialog" aria-modal="true" aria-label="Grad Guide Terms and Conditions">
        <div class="terms-modal-head">
          <div>
            <span class="badge badge-indigo" style="margin-bottom:6px;">${TERMS_UPDATED_LABEL}</span>
            <h2 class="terms-modal-title">Grad Guide Terms &amp; Conditions</h2>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;" data-action="close-terms-modal" aria-label="Close Terms and Conditions">${icons.close}</button>
        </div>

        <div class="terms-modal-body">
          ${TERMS_SECTIONS.map(
            (sec) => `
              <section class="terms-section">
                <h3 class="terms-sec-title">${sec.num}. ${sec.title}</h3>
                <p class="terms-sec-copy">${sec.body}</p>
              </section>
            `
          ).join('')}
        </div>

        <div class="terms-modal-foot">
          <button type="button" class="btn btn-primary btn-sm" data-action="close-terms-modal">Close</button>
        </div>
      </div>
    </div>
  `;
}
