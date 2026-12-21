/**
 * Grad Guide — GitHub Repository Ownership Verification Module (src/repoVerifier.js)
 * Modular frosted-glass card placed inside each course's Resource Huddle (never inside live exams).
 */

function escapeRepoHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getRepoVerificationToken(uid) {
  const clean = String(uid || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 8)
    .toLowerCase();
  return clean ? `grad-guide-verify-${clean}` : 'grad-guide-verify-student';
}

export async function verifyProjectRepoApi({ apiBaseUrl, repoUrl, uid, courseId }) {
  const endpoint = `${String(apiBaseUrl || '').replace(/\/$/, '')}/api/verify-repo`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ repoUrl, uid, courseId }),
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok || !data?.verified) {
    throw new Error(data?.error || 'Could not verify repository ownership. Check the URL and token.');
  }
  return data;
}

export function renderRepoVerifyCard({
  courseId,
  uid,
  verifiedRepo = null,
  draftUrl = '',
  busy = false,
  error = '',
  success = '',
  icons,
}) {
  const token = getRepoVerificationToken(uid);
  const inputVal = draftUrl || verifiedRepo?.repoUrl || '';
  const langs = Array.isArray(verifiedRepo?.languages) ? verifiedRepo.languages.slice(0, 4) : [];

  return `
    <section class="repo-verify-card glass" data-repo-card="${escapeRepoHtml(courseId)}" aria-label="Verify Project Repository">
      <div class="repo-verify-head">
        <div>
          <div class="section-eyebrow" style="margin-bottom:4px;">Optional · Portfolio Proof</div>
          <h3 class="huddle-subtitle">Verify Project Repository</h3>
        </div>
        ${
          verifiedRepo?.verified
            ? `
              <a href="${escapeRepoHtml(verifiedRepo.repoUrl)}" target="_blank" rel="noopener noreferrer" class="repo-verified-chip">
                ${icons.shieldCheck}
                <span>Verified Owner · ${escapeRepoHtml(verifiedRepo.owner)}/${escapeRepoHtml(verifiedRepo.repoName)}</span>
                ${icons.external}
              </a>
            `
            : `<span class="meta-cost-tag pricing-free">Not Verified Yet</span>`
        }
      </div>

      <p class="repo-verify-note">
        Paste this tag anywhere in your repository's <code>README.md</code> or GitHub description to prove ownership.
      </p>

      <div class="repo-token-row">
        <code class="repo-token-code" id="repo-token-text">${escapeRepoHtml(token)}</code>
        <button type="button" class="btn btn-glass btn-sm" data-copy-repo-token="${escapeRepoHtml(token)}">
          ${icons.copy} Copy Token
        </button>
      </div>

      <form class="repo-verify-form" data-repo-verify-form="${escapeRepoHtml(courseId)}" novalidate>
        <input
          type="url"
          class="form-input repo-url-input"
          id="repo-url-input-${escapeRepoHtml(courseId)}"
          data-repo-url-input="${escapeRepoHtml(courseId)}"
          placeholder="https://github.com/username/repo"
          value="${escapeRepoHtml(inputVal)}"
          autocomplete="off"
          required
        />
        <button type="submit" class="btn btn-primary btn-sm repo-verify-submit" ${busy ? 'disabled' : ''}>
          ${busy ? 'Verifying...' : 'Verify Ownership'}
        </button>
      </form>

      <div id="repo-verify-feedback-${escapeRepoHtml(courseId)}" class="repo-verify-feedback">
        ${error ? `<div class="alert-banner alert-error" role="alert">${escapeRepoHtml(error)}</div>` : ''}
        ${
          success
            ? `<div class="alert-banner alert-success" role="status">${escapeRepoHtml(success)}</div>`
            : verifiedRepo?.verified && langs.length
            ? `<div class="repo-verify-langs">${langs.map((l) => `<span class="platform-chip">${escapeRepoHtml(l)}</span>`).join('')}</div>`
            : ''
        }
      </div>
    </section>
  `;
}
