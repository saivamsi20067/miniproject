/**
 * Grad Guide — Executive Proctored Exam Studio (src/examModal.js)
 * 25 questions · 45-minute countdown (amber < 10:00, pulsing red < 05:00)
 * Includes LaTeX math sanitizer, wrapped dark code editor, A–D keyboard hints, and 1–25 navigator.
 */

import { renderGeminiBadge, renderGeminiSparkleSvg } from './components/geminiBadge.js?v=20261224-1';

export function sanitizeMathText(input) {
  if (input === null || input === undefined) return '';
  let s = String(input);
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  s = s.replace(/\$([^$\n]{1,120})\$/g, '$1');
  s = s
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\le(?:q)?/g, '≤')
    .replace(/\\ge(?:q)?/g, '≥')
    .replace(/\\ne(?:q)?/g, '≠')
    .replace(/\\to/g, '→')
    .replace(/\\infty/g, '∞')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\Theta/g, 'Θ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\log\s*/g, 'log ')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\mathrm\{([^}]+)\}/g, '$1')
    .replace(/\\left|\\right/g, '')
    .replace(/\\_/g, '_')
    .replace(/\^\{([^}]+)\}/g, '^$1');
  return s;
}

export function getTimerUrgencyClass(remSec) {
  if (remSec <= 60) return 'timer-danger'; // <= 1:00 crisp red + gentle pulse
  if (remSec <= 300) return 'timer-warn';  // <= 5:00 amber warning
  return '';
}

function defaultFormatMMSS(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function renderExamStudioInner({
  modal,
  icons,
  escapeHtml,
  formatDurationMMSS = defaultFormatMMSS,
}) {
  const questions = modal.questions || [];
  const total = questions.length || 25;
  const q = questions[modal.currentIdx] || null;
  const answeredCount = Object.keys(modal.answers || {}).length;
  const flaggedSet = new Set(modal.flagged || []);
  const isCurrentFlagged = q ? flaggedSet.has(q.id) : false;
  const isLast = modal.currentIdx >= total - 1;
  const progressRatio = total > 0 ? ((modal.currentIdx + 1) / total).toFixed(4) : '0';
  const remSec = modal.expiresAt
    ? Math.max(0, Math.ceil((Number(modal.expiresAt) - Date.now()) / 1000))
    : 2700;
  const footerTimerClass = getTimerUrgencyClass(remSec);

  return `
          <div class="exam-main-pane exam-studio-main">
            <div class="exam-stage-progress">
              <div class="exam-stage-progress-meta">
                <span class="exam-q-num">Question ${modal.currentIdx + 1} of ${total}</span>
                <span class="exam-ans-count" id="exam-answered-badge">${answeredCount} / ${total} Answered</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="--p:${progressRatio};"></div>
              </div>
            </div>

            ${
              q
                ? `
                  <div class="exam-anti-copy exam-question-stage" id="exam-protected-area">
                    ${isCurrentFlagged ? `<div class="exam-flag-row"><span class="exam-flag-indicator">Flagged for review</span></div>` : ''}
                    <div class="exam-question-prompt">${escapeHtml(sanitizeMathText(q.prompt))}</div>
                    ${
                      q.codeSnippet
                        ? `
                          <div class="exam-code-card">
                            <div class="exam-code-topbar">
                              <span class="exam-code-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                              <span>Code Snippet</span>
                            </div>
                            <pre class="exam-code-block"><code>${escapeHtml(q.codeSnippet)}</code></pre>
                          </div>
                        `
                        : ''
                    }
                    <div class="exam-options-list">
                      ${(q.options || [])
                        .map((opt, idx) => {
                          const picked = Number(modal.answers[q.id]) === idx;
                          return `
                            <button type="button" class="exam-option-card ${picked ? 'selected' : ''}" data-exam-pick="${idx}" data-exam-qid="${escapeHtml(q.id)}">
                              <span class="exam-opt-letter">${String.fromCharCode(65 + idx)}</span>
                              <span class="exam-opt-text">${escapeHtml(sanitizeMathText(opt))}</span>
                            </button>
                          `;
                        })
                        .join('')}
                    </div>
                    <div class="exam-kbd-hint" aria-hidden="true">
                      Shortcuts: <strong>A–D</strong> or <strong>1–4</strong> to answer · <strong>← / →</strong> to navigate
                    </div>
                  </div>
                `
                : ''
            }

            ${
              isLast
                ? `
                  <div class="exam-project-box">
                    <label class="form-label" for="exam-project-url">Attach GitHub Project Repo (Optional · Auto-Verified)</label>
                    <input
                      id="exam-project-url"
                      class="form-input"
                      type="url"
                      placeholder="https://github.com/username/original-project"
                      value="${escapeHtml(modal.projectUrl || '')}"
                    />
                    <div class="exam-project-hint">
                      Must be a public, non-forked GitHub repository with code pushed.
                    </div>
                  </div>
                `
                : ''
            }

            <div class="exam-modal-footer">
              <div class="exam-footer-left">
                ${
                  modal.currentIdx > 0
                    ? `<button type="button" class="btn btn-glass btn-sm" data-action="exam-prev" ${modal.submitting ? 'disabled' : ''}>← Previous</button>`
                    : ''
                }
                <button
                  type="button"
                  class="btn btn-glass btn-sm ${isCurrentFlagged ? 'btn-flagged' : ''}"
                  data-action="exam-flag"
                  ${modal.submitting ? 'disabled' : ''}
                >
                  ${isCurrentFlagged ? 'Unflag' : 'Flag for Review'}
                </button>
                <button
                  type="button"
                  class="btn btn-glass btn-sm exam-palette-toggle-btn"
                  data-action="exam-toggle-palette"
                >
                  ${modal.paletteOpen ? 'Hide' : 'Questions'} (1–${total})
                </button>
              </div>
              <div class="exam-footer-btns">
                ${
                  isLast
                    ? `<button type="button" class="btn btn-primary btn-sm" id="exam-submit-btn" data-action="exam-submit" ${modal.submitting ? 'disabled' : ''}>${modal.submitting ? 'Grading & Signing...' : 'Submit Assessment'}</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-action="exam-next">Next →</button>`
                }
              </div>
            </div>
          </div>

          <aside class="exam-palette-panel ${modal.paletteOpen ? 'is-open' : ''}" aria-label="Question navigator palette">
            <div class="exam-palette-title">
              <span>Questions</span>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="exam-flagged-count">${flaggedSet.size} flagged</span>
                <button type="button" class="exam-palette-close-btn" data-action="exam-toggle-palette" aria-label="Hide questions palette">${icons.close}</button>
              </div>
            </div>
            <div class="exam-q-grid">
              ${questions
                .map((item, idx) => {
                  const hasAns = item.id in (modal.answers || {});
                  const isFlagged = flaggedSet.has(item.id);
                  const isCur = idx === modal.currentIdx;
                  return `<button type="button" class="exam-q-dot ${isCur ? 'current' : ''} ${hasAns ? 'answered' : ''} ${isFlagged ? 'flagged' : ''}" data-exam-jump="${idx}" title="Q${idx + 1}${isFlagged ? ' (Flagged)' : hasAns ? ' (Answered)' : ''}">${idx + 1}</button>`;
                })
                .join('')}
            </div>
            <div class="exam-palette-legend">
              <span><i class="leg-dot leg-ans"></i> Answered</span>
              <span><i class="leg-dot leg-cur"></i> Current</span>
              <span><i class="leg-dot leg-flag"></i> Flagged</span>
              <span><i class="leg-dot leg-un"></i> Open</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="exam-sidebar-submit-btn" style="width:100%;margin-top:14px;" data-action="exam-submit" ${modal.submitting ? 'disabled' : ''}>
              ${modal.submitting ? 'Grading...' : `Submit (${answeredCount}/${total})`}
            </button>
            <div class="exam-palette-note">
              Passing: ≥ 20/25 (80%) · Auto-submits in <span id="exam-footer-timer" class="${footerTimerClass}">${formatDurationMMSS(remSec)}</span>
            </div>
          </aside>
  `;
}

export function renderExamModal({
  modal,
  icons,
  escapeHtml,
  formatDurationMMSS,
  formatCooldownHHMMSS,
}) {
  if (!modal) return '';

  if (modal.loading) {
    return `
      <div class="modal-backdrop" data-backdrop="exam">
        <div class="modal-card glass-strong exam-modal exam-studio-modal" role="dialog" aria-modal="true" aria-label="Generating assessment">
          <div class="exam-cmd-bar">
            <div class="exam-cmd-left">
              <h2 class="exam-modal-title">${escapeHtml(modal.courseTitle)}</h2>
            </div>
            <div class="exam-cmd-right">
              <span class="badge badge-slate">25 Qs · 45 Min</span>
              <button type="button" class="auth-close-btn" style="position:static;" data-action="close-exam" aria-label="Cancel">${icons.close}</button>
            </div>
          </div>
          <div class="exam-loading-box">
            <div class="gemini-loading-emblem gemini-loading-emblem-lg" aria-hidden="true">
              ${renderGeminiSparkleSvg({ size: 64, extraClass: 'gemini-pulse-hero', standalone: true })}
            </div>
            <div class="gemini-loader-title">Powered by <strong class="gemini-wordmark">Gemini</strong></div>
            <h3 class="exam-loading-heading">Generating 25 unique assessment questions...</h3>
            <p class="exam-loading-sub">
              Preparing your proctored 45-minute assessment &amp; encrypting your session token.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  if (modal.loadError) {
    return `
      <div class="modal-backdrop" data-backdrop="exam">
        <div class="modal-card glass-strong exam-modal exam-studio-modal" role="dialog" aria-modal="true" aria-label="Assessment Error">
          <div class="exam-cmd-bar">
            <div class="exam-cmd-left">
              <h2 class="exam-modal-title">${escapeHtml(modal.courseTitle)}</h2>
            </div>
            <button type="button" class="auth-close-btn" style="position:static;" data-action="close-exam-result" aria-label="Close">${icons.close}</button>
          </div>
          <div class="exam-result-box">
            <div class="verify-shield-icon exam-fail-icon">${icons.shieldAlert}</div>
            <h3 style="font-family:var(--font-display);font-size:1.2rem;margin:10px 0 6px;">Could Not Start Assessment</h3>
            <p style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:14px;">${escapeHtml(modal.loadError)}</p>
            <div class="exam-engine-note" style="margin-bottom:16px;">
              ${renderGeminiBadge({ text: 'Powered by Gemini', variant: 'strip' })}
            </div>
            <button type="button" class="btn btn-primary" data-action="close-exam-result">Close</button>
          </div>
        </div>
      </div>
    `;
  }

  if (modal.result) {
    const unlockMs = modal.result.unlockAt - Date.now();
    const total = Number(modal.result.total || 25);
    const score = Number(modal.result.score || 0);
    const pct = Math.round((score / total) * 100);
    const passReq = total === 25 ? 20 : Math.ceil(total * 0.8);
    return `
      <div class="modal-backdrop" data-backdrop="exam">
        <div class="modal-card glass-strong exam-modal exam-studio-modal" role="dialog" aria-modal="true" aria-label="Assessment Result">
          <div class="exam-cmd-bar">
            <div class="exam-cmd-left">
              <h2 class="exam-modal-title">${escapeHtml(modal.courseTitle)}</h2>
              <span class="badge badge-audit">${icons.lock} 24h Cooldown</span>
            </div>
            <button type="button" class="auth-close-btn" style="position:static;" data-action="close-exam-result" aria-label="Close result">${icons.close}</button>
          </div>
          <div class="exam-result-box">
            <div class="verify-shield-icon exam-fail-icon">${icons.shieldAlert}</div>
            <h3 style="font-family:var(--font-display);font-size:1.28rem;margin:10px 0 6px;">
              ${
                modal.result.reason === 'TAB_VIOLATION'
                  ? 'Tab-Switch Violation Detected'
                  : modal.result.reason === 'TIME_EXPIRED'
                  ? 'Time Limit Expired (45:00)'
                  : `Score: ${score}/${total} (${pct}%) — Need ≥ ${passReq}/${total}`
              }
            </h3>
            <p style="font-size:0.9rem;color:var(--ink-muted);max-width:460px;margin:0 auto 14px;">
              ${escapeHtml(modal.result.message)}
            </p>
            <div class="cooldown-banner">
              ${icons.clock} Retry available in <strong id="exam-result-cooldown">${formatCooldownHHMMSS(unlockMs)}</strong>
            </div>
            <div class="exam-engine-note">
              ${renderGeminiBadge({ text: 'Powered by Gemini', variant: 'strip' })}
            </div>
            <div style="margin-top:18px;">
              <button type="button" class="btn btn-primary" data-action="close-exam-result">Return to Dashboard</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const questions = modal.questions || [];
  const total = questions.length || 25;
  const q = questions[modal.currentIdx] || null;
  const remSec = Math.max(0, Math.ceil((modal.expiresAt - Date.now()) / 1000));
  const timerClass = getTimerUrgencyClass(remSec);
  const answeredCount = Object.keys(modal.answers || {}).length;
  const flaggedSet = new Set(modal.flagged || []);
  const isCurrentFlagged = q ? flaggedSet.has(q.id) : false;
  const isLast = modal.currentIdx >= total - 1;
  const progressRatio = total > 0 ? ((modal.currentIdx + 1) / total).toFixed(4) : '0';

  return `
    <div class="modal-backdrop" data-backdrop="exam">
      <div class="modal-card glass-strong exam-modal exam-modal-wide exam-studio-modal" role="dialog" aria-modal="true" aria-label="Proctored Verified Assessment">
        <div class="exam-cmd-bar exam-sticky-head">
          <div class="exam-cmd-left">
            <h2 class="exam-modal-title">${escapeHtml(modal.courseTitle)}</h2>
            ${renderGeminiBadge({ text: 'Powered by Gemini', size: 'sm', extraClass: 'gemini-exam-head-pill' })}
          </div>
          <div class="exam-cmd-right">
            <span class="exam-strike-pill ${modal.tabStrikes > 0 ? 'has-strike' : ''}">Strikes ${modal.tabStrikes}/2</span>
            <span class="exam-timer ${timerClass}" id="exam-timer">${formatDurationMMSS(remSec)}</span>
            <button type="button" class="exam-fs-btn" data-action="exam-toggle-fullscreen" title="Toggle Fullscreen" aria-label="Toggle Fullscreen">${icons.maximize || icons.external}</button>
            <button type="button" class="auth-close-btn" style="position:static;flex-shrink:0;" data-action="close-exam" aria-label="Close exam">${icons.close}</button>
          </div>
        </div>

        <div class="gemini-exam-mobile-subbar">
          ${renderGeminiBadge({ text: 'Powered by Gemini', variant: 'subbar' })}
        </div>

        ${
          modal.autoSubmitting
            ? `<div class="exam-warning-banner" role="alert"><span>Time expired — auto-submitting your exam...</span></div>`
            : modal.warningBanner
            ? `<div class="exam-warning-banner" role="alert">${icons.shieldAlert} <span>${escapeHtml(modal.warningBanner)}</span></div>`
            : ''
        }

        ${
          modal.error
            ? `<div class="alert-banner alert-error" role="alert" style="margin-top:10px;">${escapeHtml(modal.error)}</div>`
            : ''
        }

        <div class="exam-layout-grid exam-studio-grid" id="exam-studio-body">
          ${renderExamStudioInner({ modal, icons, escapeHtml, formatDurationMMSS })}
        </div>
      </div>
    </div>
  `;
}
