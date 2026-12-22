/**
 * Grad Guide — Custom Branded Reset Password Portal (src/resetPassword.js)
 * Triggered automatically whenever the URL contains ?mode=resetPassword&oobCode=...
 */

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function readResetPasswordParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode') || '';
    const oobCode = params.get('oobCode') || '';
    const exp = params.get('exp') || '';
    const sig = params.get('sig') || '';
    if (mode === 'resetPassword' && oobCode) {
      return { active: true, oobCode, exp, sig };
    }
  } catch {}
  return { active: false, oobCode: '', exp: '', sig: '' };
}

export function stripResetParamsFromUrl() {
  try {
    window.history.replaceState({}, '', '/');
  } catch {}
}

export function renderResetPasswordPortal({
  resetState,
  evaluatePassword,
  icons,
  themeToggleHtml = '',
}) {
  const {
    stage = 'verifying', // 'verifying' | 'form' | 'expired' | 'success'
    email = '',
    newPassword = '',
    confirmPassword = '',
    showNewPw = false,
    showConfirmPw = false,
    submitting = false,
    error = '',
    expiredMessage = '',
  } = resetState || {};

  const pwCheck = evaluatePassword(newPassword || '');
  const hasConfirm = confirmPassword.length > 0;
  const passwordsMatch = hasConfirm && newPassword === confirmPassword;
  const canSubmit = pwCheck.allPassed && passwordsMatch && !submitting;

  const themeSlotHtml = themeToggleHtml
    ? `<div class="reset-card-theme-slot">${themeToggleHtml}</div>`
    : '';

  let bodyHtml = '';

  if (stage === 'verifying') {
    bodyHtml = `
      <div class="reset-portal-card glass-strong">
        ${themeSlotHtml}
        <div class="reset-brand-row">
          <span class="brand-mark">${icons.cap}</span>
          <span class="reset-brand-name">Grad Guide</span>
        </div>
        <h1 class="reset-title">Verifying Reset Link…</h1>
        <p class="reset-sub">Checking that your password reset link is valid and hasn't expired.</p>
        <div class="app-splash-bar" style="margin:18px auto 0;"><span></span></div>
      </div>
    `;
  } else if (stage === 'expired') {
    bodyHtml = `
      <div class="reset-portal-card glass-strong">
        ${themeSlotHtml}
        <div class="reset-brand-row">
          <span class="brand-mark">${icons.cap}</span>
          <span class="reset-brand-name">Grad Guide</span>
        </div>
        <div class="reset-status-icon is-warn" aria-hidden="true">${icons.clock}</div>
        <h1 class="reset-title">Reset Link Expired</h1>
        <p class="reset-sub">
          ${esc(expiredMessage || 'This password reset link is invalid, expired, or has already been used. Request a fresh link to continue.')}
        </p>
        <button type="button" class="btn btn-primary btn-lg reset-submit-btn" data-action="reset-request-new-link">
          Request New Reset Link
        </button>
        <button type="button" class="link-btn reset-secondary-link" data-action="reset-back-signin">
          ← Back to Sign In
        </button>
      </div>
    `;
  } else if (stage === 'success') {
    bodyHtml = `
      <div class="reset-portal-card glass-strong">
        ${themeSlotHtml}
        <div class="reset-brand-row">
          <span class="brand-mark">${icons.cap}</span>
          <span class="reset-brand-name">Grad Guide</span>
        </div>
        <div class="reset-status-icon is-success" aria-hidden="true">${icons.check}</div>
        <h1 class="reset-title">Password Updated</h1>
        <p class="reset-sub">
          Your password for <strong>${esc(email)}</strong> has been securely updated. You can now sign in with your new password.
        </p>
        <button type="button" class="btn btn-primary btn-lg reset-submit-btn" data-action="reset-continue-signin">
          Continue to Sign In ${icons.arrowRight}
        </button>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="reset-portal-card glass-strong">
        ${themeSlotHtml}
        <div class="reset-brand-row">
          <span class="brand-mark">${icons.cap}</span>
          <span class="reset-brand-name">Grad Guide</span>
        </div>
        <h1 class="reset-title">Create a New Password</h1>
        <div class="reset-email-pill">
          Resetting password for <strong>${esc(email)}</strong>
        </div>

        ${error ? `<div class="alert-banner alert-error" role="alert" style="margin-bottom:14px;">${esc(error)}</div>` : ''}

        <form id="reset-password-form" novalidate>
          <div class="form-group">
            <label class="form-label" for="reset-new-password">New Password</label>
            <div class="input-wrap">
              <input
                id="reset-new-password"
                class="form-input"
                style="padding-right:44px;"
                type="${showNewPw ? 'text' : 'password'}"
                placeholder="Enter a strong new password"
                autocomplete="new-password"
                value="${esc(newPassword)}"
                required
              />
              <button type="button" class="eye-btn" data-action="reset-toggle-new-eye" aria-label="${showNewPw ? 'Hide new password' : 'Show new password'}">
                ${showNewPw ? icons.eyeOff : icons.eye}
              </button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="reset-confirm-password">Confirm New Password</label>
            <div class="input-wrap">
              <input
                id="reset-confirm-password"
                class="form-input"
                style="padding-right:44px;"
                type="${showConfirmPw ? 'text' : 'password'}"
                placeholder="Re-enter your new password"
                autocomplete="new-password"
                value="${esc(confirmPassword)}"
                required
              />
              <button type="button" class="eye-btn" data-action="reset-toggle-confirm-eye" aria-label="${showConfirmPw ? 'Hide confirm password' : 'Show confirm password'}">
                ${showConfirmPw ? icons.eyeOff : icons.eye}
              </button>
            </div>
            <div id="reset-match-hint" class="reset-match-hint ${hasConfirm ? (passwordsMatch ? 'is-match' : 'is-mismatch') : ''}" aria-live="polite">
              ${hasConfirm ? (passwordsMatch ? '✓ Passwords match' : 'Passwords do not match') : ''}
            </div>
          </div>

          <div class="pw-checklist reset-pw-checklist" id="reset-pw-checklist">
            ${pwCheck.results
              .map(
                (rule) => `
                <div class="pw-rule ${rule.passed ? 'passed' : ''}" data-reset-rule-id="${esc(rule.id)}">
                  <span class="dot">${rule.passed ? '✓' : ''}</span>
                  <span>${esc(rule.label)}</span>
                </div>
              `
              )
              .join('')}
          </div>

          <button type="submit" id="reset-submit-btn" class="btn btn-primary btn-lg reset-submit-btn" ${canSubmit ? '' : 'disabled'}>
            ${submitting ? 'Updating Password…' : 'Update Password'}
          </button>
        </form>
      </div>
    `;
  }

  return `
    <main class="entry-shell reset-portal-shell" data-screen="resetPassword">
      ${bodyHtml}
    </main>
  `;
}
