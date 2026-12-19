/**
 * Grad Guide — 1-Hour / 25-Question Proctored Exam Modal Renderer
 * Features sticky header, color-coded countdown timer (amber < 10m, pulsing red < 5m),
 * Medium / Tough pill badges, Flag for Review, and clickable 1–25 Question Palette
 * (collapsible drawer on mobile).
 */

import { renderGeminiBadge, renderGeminiSparkleSvg } from './components/geminiBadge.js?v=20261219-15';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getTimerUrgencyClass(remSec) {
  if (remSec <= 300) return 'is-critical'; // < 05:00 pulsing red
  if (remSec <= 600) return 'is-warning';  // < 10:00 amber
  return '';
}

export function renderExamModal({
  modal,
  icons,
  formatDurationMMSS,
  formatCooldownHHMMSS,
}) {
  if (!modal) return '';

  if (modal.loading) {
    return `
      <div class="modal-backdrop" data-backdrop="exam">
        <div class="modal-card glass-strong exam-modal" role="dialog" aria-modal="true" aria-label="Generating assessment">
          <div class="exam-modal-head">
            <div>
              <span class="badge badge-indigo" style="margin-bottom:6px;">Proctored Assessment · 25 Qs · 60 Min</span>
              <h2 class="exam-modal-title">${escapeHtml(modal.courseTitle)}</h2>
            </div>
            <button type="button" class="auth-close-btn" style="position:static;" data-action="close-exam" aria-label="Cancel">${icons.close}</button>
          </div>
          <div class="exam-loading-box">
            <div class="gemini-loading-emblem" aria-hidden="true">
              ${renderGeminiSparkleSvg({ size: 52, extraClass: 'gemini-pulse-hero' })}
            </div>
            <h3 style="font-family:var(--font-display);font-size:1.16rem;margin:14px 0 8px;">
              Generating 25 medium-to-tough questions...
            </h3>
            <div style="margin-bottom:12px;">
              ${renderGeminiBadge({ text: 'Powered by Gemini', size: 'sm' })}
            </div>
            <p style="font-size:0.86rem;color:var(--ink-muted);max-width:420px;margin:0 auto;">
              Building a unique 15 Medium + 10 Tough assessment &amp; encrypting your 60-minute session token.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  if (modal.loadError) {
    return `
      <div class="modal-backdrop" data-backdrop="exam">
        <div class="modal-card glass-strong exam-modal" role="dialog" aria-modal="true" aria-label="Assessment Error">
          <div class="exam-modal-head">
            <h2 class="exam-modal-title">${escapeHtml(modal.courseTitle)}</h2>
            <button type="button" class="auth-close-btn" style="position:static;" data-action="close-exam-result" aria-label="Close">${icons.close}</button>
          </div>
          <div class="exam-result-box">
            <div class="verify-shield-icon exam-fail-icon">${icons.shieldAlert}</div>
            <h3 style="font-family:var(--font-display);font-size:1.2rem;margin:10px 0 6px;">Could Not Start Assessment</h3>
            <p style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:14px;">${escapeHtml(modal.loadError)}</p>
            <div class="exam-engine-note" style="margin-bottom:16px;">
              <span>Assessment Engine:</span>
              ${renderGeminiBadge({ text: 'Powered by Gemini', size: 'xs', subtle: true })}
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
        <div class="modal-card glass-strong exam-modal" role="dialog" aria-modal="true" aria-label="Assessment Result">
          <div class="exam-modal-head">
            <div>
              <span class="badge badge-audit" style="margin-bottom:6px;">${icons.lock} Assessment Locked (24h Cooldown)</span>
              <h2 class="exam-modal-title">${escapeHtml(modal.courseTitle)}</h2>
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
                  ? 'Time Limit Expired (60:00)'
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
              <span>Assessment Engine:</span>
              ${renderGeminiBadge({ text: 'Powered by Gemini', size: 'xs', subtle: true })}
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
  const qDiff = (q?.difficulty || 'medium') === 'tough' ? 'tough' : 'medium';
  const sourceLabel =
    modal.questionSource === 'gemini'
      ? 'AI-Generated'
      : modal.questionSource === 'blended'
      ? 'AI + Bank'
      : 'Verified Bank';

  return `
    <div class="modal-backdrop" data-backdrop="exam">
      <div class="modal-card glass-strong exam-modal exam-modal-wide" role="dialog" aria-modal="true" aria-label="Proctored Verified Assessment">
        <div class="exam-modal-head exam-sticky-head">
          <div style="min-width:0;flex:1;">
            <div class="exam-meta-badges">
              <span class="badge badge-indigo" id="exam-answered-badge">${answeredCount} / ${total} Answered</span>
              <span class="badge ${modal.questionSource === 'gemini' || modal.questionSource === 'blended' ? 'badge-free' : 'badge-slate'}">${escapeHtml(sourceLabel)}</span>
              <span class="badge ${modal.tabStrikes > 0 ? 'badge-audit' : 'badge-slate'}">Strikes: ${modal.tabStrikes}/2</span>
              <span class="exam-timer ${timerClass}" id="exam-timer">${formatDurationMMSS(remSec)}</span>
            </div>
            <div class="exam-title-row">
              <h2 class="exam-modal-title">${escapeHtml(modal.courseTitle)}</h2>
              ${renderGeminiBadge({ text: 'Powered by Gemini', size: 'xs', subtle: true, extraClass: 'gemini-exam-head-pill' })}
            </div>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;flex-shrink:0;" data-action="close-exam" aria-label="Close exam">${icons.close}</button>
        </div>

        ${
          modal.warningBanner
            ? `<div class="exam-warning-banner" role="alert">${icons.shieldAlert} <span>${escapeHtml(modal.warningBanner)}</span></div>`
            : ''
        }

        ${
          modal.error
            ? `<div class="alert-banner alert-error" role="alert" style="margin-top:10px;">${escapeHtml(modal.error)}</div>`
            : ''
        }

        <div class="exam-layout-grid">
          <div class="exam-main-pane">
            ${
              q
                ? `
                  <div class="exam-anti-copy" id="exam-protected-area">
                    <div class="exam-q-meta-row">
                      <span class="exam-q-num">Question ${modal.currentIdx + 1} of ${total}</span>
                      <span class="exam-diff-pill ${qDiff === 'tough' ? 'diff-tough' : 'diff-medium'}">
                        ${qDiff === 'tough' ? 'Tough' : 'Medium'}
                      </span>
                      ${isCurrentFlagged ? `<span class="exam-flag-indicator">⚑ Flagged</span>` : ''}
                    </div>
                    <div class="exam-question-prompt">${escapeHtml(q.prompt)}</div>
                    ${
                      q.codeSnippet
                        ? `<pre class="exam-code-block"><code>${escapeHtml(q.codeSnippet)}</code></pre>`
                        : ''
                    }
                    <div class="exam-options-list">
                      ${(q.options || [])
                        .map((opt, idx) => {
                          const picked = Number(modal.answers[q.id]) === idx;
                          return `
                            <button type="button" class="exam-option-card ${picked ? 'selected' : ''}" data-exam-pick="${idx}" data-exam-qid="${escapeHtml(q.id)}">
                              <span class="exam-opt-letter">${String.fromCharCode(65 + idx)}</span>
                              <span class="exam-opt-text">${escapeHtml(opt)}</span>
                            </button>
                          `;
                        })
                        .join('')}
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
                    <div style="font-size:0.74rem;color:var(--ink-subtle);margin-top:4px;">
                      Must be a public, non-forked GitHub repository with code pushed.
                    </div>
                  </div>
                `
                : ''
            }

            <div class="exam-modal-footer">
              <div class="exam-footer-left">
                <button
                  type="button"
                  class="btn btn-glass btn-sm ${isCurrentFlagged ? 'btn-flagged' : ''}"
                  data-action="exam-flag"
                  ${modal.submitting ? 'disabled' : ''}
                >
                  ⚑ ${isCurrentFlagged ? 'Flagged' : 'Flag for Review'}
                </button>
                <button
                  type="button"
                  class="btn btn-glass btn-sm exam-palette-toggle-btn"
                  data-action="exam-toggle-palette"
                >
                  ${modal.paletteOpen ? 'Hide' : 'Questions'} (1–${total})
                </button>
                ${renderGeminiBadge({ text: 'Powered by Gemini', size: 'xs', subtle: true, extraClass: 'gemini-exam-footer-pill' })}
              </div>
              <div class="exam-footer-btns">
                ${
                  modal.currentIdx > 0
                    ? `<button type="button" class="btn btn-glass btn-sm" data-action="exam-prev" ${modal.submitting ? 'disabled' : ''}>← Previous</button>`
                    : ''
                }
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
              <span>Question Palette</span>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${flaggedSet.size} flagged</span>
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
              <span><i class="leg-dot leg-un"></i> Unanswered</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" style="width:100%;margin-top:12px;" data-action="exam-submit" ${modal.submitting ? 'disabled' : ''}>
              ${modal.submitting ? 'Grading...' : `Submit Exam (${answeredCount}/${total})`}
            </button>
            <div style="font-size:0.7rem;color:var(--ink-subtle);margin-top:8px;text-align:center;">
              Passing: ≥ 20/25 (80%) · Auto-submits at 00:00
            </div>
          </aside>
        </div>
      </div>
    </div>
  `;
}
