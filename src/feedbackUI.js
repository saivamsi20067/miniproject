/**
 * Grad Guide — UI Renderers for:
 *   1. View Options Course Picker (Bottom Sheet on mobile / Popover Modal on desktop)
 *   2. Report a Bug Modal
 *   3. Suggest a Course Modal
 *   4. Master Admin Console (Strictly visible ONLY to thokkesta@gmail.com)
 */

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTs(ts) {
  try {
    const d = ts?.toDate ? ts.toDate() : ts ? new Date(ts) : null;
    if (!d || Number.isNaN(d.getTime())) return 'Just now';
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return 'Recent';
  }
}

export function renderCourseOptionsPickerModal({
  open,
  activeCourseId,
  branchLabel,
  branchCourses,
  otherBranchGroups,
  otherOpen,
  selectedIds,
  getCourseProgress,
  icons,
}) {
  if (!open) return '';
  return `
    <div class="modal-backdrop" data-backdrop="course-picker">
      <div class="modal-card glass-strong picker-modal" role="dialog" aria-modal="true" aria-label="Select course">
        <div class="picker-head">
          <div>
            <span class="badge badge-indigo" style="margin-bottom:4px;">${escapeHtml(branchLabel)}</span>
            <h2 class="picker-title">Choose a Course (${branchCourses.length})</h2>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;" data-action="close-course-picker" aria-label="Close course picker">${icons.close}</button>
        </div>

        <div class="picker-list">
          ${branchCourses
            .map((c) => {
              const p = getCourseProgress(c);
              const isCur = c.id === activeCourseId;
              const isSel = selectedIds.includes(c.id);
              return `
                <button type="button" class="picker-row ${isCur ? 'active' : ''}" data-pick-huddle-course="${escapeHtml(c.id)}">
                  <div style="min-width:0;flex:1;text-align:left;">
                    <div class="picker-row-title">${isSel ? '★ ' : ''}${escapeHtml(c.title)}</div>
                    <div class="picker-row-sub">${escapeHtml(c.duration)} · ${escapeHtml(c.level)}</div>
                  </div>
                  <div class="picker-row-meta">
                    <span class="badge ${p.pct === 100 ? 'badge-free' : 'badge-slate'}">${p.pct}%</span>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          otherBranchGroups.length
            ? `
              <div class="other-branches-accordion">
                <button type="button" class="accordion-toggle" data-action="toggle-picker-other-branches" aria-expanded="${otherOpen}">
                  <span>Explore Other Branches (Optional)</span>
                  <span>${otherOpen ? '▲' : '▼'}</span>
                </button>
                ${
                  otherOpen
                    ? `
                      <div class="accordion-body">
                        ${otherBranchGroups
                          .map(
                            (grp) => `
                            <div class="picker-group">
                              <div class="picker-group-label">${escapeHtml(grp.label)}</div>
                              ${grp.courses
                                .map((c) => {
                                  const p = getCourseProgress(c);
                                  const isCur = c.id === activeCourseId;
                                  return `
                                    <button type="button" class="picker-row ${isCur ? 'active' : ''}" data-pick-huddle-course="${escapeHtml(c.id)}">
                                      <div style="min-width:0;flex:1;text-align:left;">
                                        <div class="picker-row-title">${escapeHtml(c.title)}</div>
                                        <div class="picker-row-sub">${escapeHtml(c.duration)} · ${escapeHtml(c.level)}</div>
                                      </div>
                                      <span class="badge ${p.pct === 100 ? 'badge-free' : 'badge-slate'}">${p.pct}%</span>
                                    </button>
                                  `;
                                })
                                .join('')}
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
    </div>
  `;
}

export function renderBugReportModal({ open, submitting, error, success, icons }) {
  if (!open) return '';
  const areas = [
    'UI / Mobile',
    'Courses / Links',
    'Gemini Exam',
    'Certificates / LinkedIn',
    'Login / Account',
    'Other',
  ];

  return `
    <div class="modal-backdrop" data-backdrop="bug-report">
      <div class="modal-card glass-strong feedback-modal" role="dialog" aria-modal="true" aria-label="Report a Bug">
        <div class="picker-head">
          <div>
            <span class="badge badge-audit" style="margin-bottom:4px;">Direct Admin Alert</span>
            <h2 class="picker-title">Report a Bug</h2>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;" data-action="close-bug-modal" aria-label="Close">${icons.close}</button>
        </div>

        ${error ? `<div class="alert-banner alert-error" role="alert" style="margin-top:10px;">${escapeHtml(error)}</div>` : ''}
        ${success ? `<div class="alert-banner alert-success" role="status" style="margin-top:10px;">${escapeHtml(success)}</div>` : ''}

        <form id="bug-report-form" style="margin-top:14px;">
          <div class="form-group">
            <label class="form-label" for="bug-area">Issue Area</label>
            <select id="bug-area" class="form-input form-select">
              ${areas.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="bug-description">Description</label>
            <textarea id="bug-description" class="form-input feedback-textarea" placeholder="Describe what happened or looks broken..." required></textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="bug-steps">Steps to Reproduce (Optional)</label>
            <textarea id="bug-steps" class="form-input feedback-textarea" style="min-height:68px;" placeholder="1. Open Resource Huddle... 2. Tap..."></textarea>
          </div>
          <div style="font-size:0.74rem;color:var(--ink-subtle);margin-bottom:14px;">
            Auto-attached: current URL, account email/branch, viewport size, and browser user-agent.
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;" ${submitting ? 'disabled' : ''}>
            ${submitting ? 'Sending Report...' : 'Submit Bug Report'}
          </button>
        </form>
      </div>
    </div>
  `;
}

export function renderSuggestCourseModal({ open, submitting, error, success, branches, defaultBranch, icons }) {
  if (!open) return '';
  const platforms = ['YouTube', 'NPTEL', 'Coursera', 'freeCodeCamp', 'Docs', 'Other'];

  return `
    <div class="modal-backdrop" data-backdrop="suggest-course">
      <div class="modal-card glass-strong feedback-modal" role="dialog" aria-modal="true" aria-label="Suggest a Course">
        <div class="picker-head">
          <div>
            <span class="badge badge-indigo" style="margin-bottom:4px;">Community Curriculum</span>
            <h2 class="picker-title">Suggest a Course</h2>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;" data-action="close-suggest-modal" aria-label="Close">${icons.close}</button>
        </div>

        ${error ? `<div class="alert-banner alert-error" role="alert" style="margin-top:10px;">${escapeHtml(error)}</div>` : ''}
        ${success ? `<div class="alert-banner alert-success" role="status" style="margin-top:10px;">${escapeHtml(success)}</div>` : ''}

        <form id="suggest-course-form" style="margin-top:14px;">
          <div class="entry-grid-2">
            <div class="form-group">
              <label class="form-label" for="sug-branch">Target Branch</label>
              <select id="sug-branch" class="form-input form-select">
                ${branches
                  .map(
                    (b) => `<option value="${escapeHtml(b.label)}" ${b.id === defaultBranch ? 'selected' : ''}>${escapeHtml(b.icon)} ${escapeHtml(b.label)}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="sug-platform">Platform</label>
              <select id="sug-platform" class="form-input form-select">
                ${platforms.map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="sug-title">Course Title</label>
            <input id="sug-title" class="form-input" type="text" placeholder="e.g., System Design Primer / Verilog Labs" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="sug-url">Direct Resource URL</label>
            <input id="sug-url" class="form-input" type="url" placeholder="https://nptel.ac.in/courses/..." required />
          </div>
          <div class="form-group">
            <label class="form-label" for="sug-note">Short Note on Why It's Useful</label>
            <textarea id="sug-note" class="form-input feedback-textarea" placeholder="Great explanations, free cert, covers placement syllabus..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;" ${submitting ? 'disabled' : ''}>
            ${submitting ? 'Submitting...' : 'Submit Course Suggestion'}
          </button>
        </form>
      </div>
    </div>
  `;
}

export function renderMasterConsoleView({ loading, tab, bugs, suggestions, icons }) {
  const openBugs = bugs.filter((b) => (b.status || 'open') === 'open').length;
  const pendingSug = suggestions.filter((s) => (s.status || 'pending') === 'pending').length;

  return `
    <div class="view-stage">
      <section class="section" style="padding-top:34px;">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">Master Admin Console</div>
              <h1 class="section-title">Bug Reports &amp; Course Suggestions</h1>
              <p class="section-desc" style="margin-top:6px;">
                Private Master Admin inbox — access enforced by Firestore Security Rules.
              </p>
            </div>
            <button type="button" class="btn btn-glass btn-sm" data-action="refresh-admin-inbox">
              ↻ Refresh Inbox
            </button>
          </div>

          <div class="toggle-pill-group" style="margin-bottom:20px;">
            <button type="button" class="toggle-pill ${tab === 'bugs' ? 'active' : ''}" data-admin-tab="bugs">
              Bug Reports (${openBugs} open · ${bugs.length})
            </button>
            <button type="button" class="toggle-pill ${tab === 'suggestions' ? 'active' : ''}" data-admin-tab="suggestions">
              Course Suggestions (${pendingSug} pending · ${suggestions.length})
            </button>
          </div>

          ${
            loading
              ? `<div class="glass" style="padding:28px;border-radius:16px;text-align:center;color:var(--ink-muted);">Loading inbox from Firestore…</div>`
              : tab === 'bugs'
              ? bugs.length
                ? `<div class="admin-list">
                    ${bugs
                      .map((b) => {
                        const st = b.status || 'open';
                        return `
                          <article class="admin-card glass">
                            <div class="card-top-row">
                              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                                <span class="badge badge-indigo">${escapeHtml(b.issueArea || 'Other')}</span>
                                <span class="badge ${st === 'resolved' ? 'badge-free' : st === 'in_progress' ? 'badge-sky' : 'badge-audit'}">${escapeHtml(st.replace('_', ' '))}</span>
                              </div>
                              <span style="font-size:0.75rem;color:var(--ink-subtle);">${escapeHtml(formatTs(b.createdAt))}</span>
                            </div>
                            <p class="admin-body-text">${escapeHtml(b.description)}</p>
                            ${b.steps ? `<div class="admin-sub-box"><strong>Steps:</strong> ${escapeHtml(b.steps)}</div>` : ''}
                            <div class="admin-meta-line">
                              <span><strong>${escapeHtml(b.userName || 'Student')}</strong> (${escapeHtml(b.userEmail || '—')})</span>
                              <span>Branch: ${escapeHtml(b.branch || '—')}</span>
                              <span>Viewport: ${escapeHtml(b.viewport || '—')}</span>
                            </div>
                            <div class="admin-meta-line" style="font-size:0.72rem;color:var(--ink-subtle);">
                              <span style="word-break:break-all;">URL: ${escapeHtml(b.pageUrl || '—')}</span>
                            </div>
                            <div class="admin-actions-row">
                              ${['open', 'in_progress', 'resolved']
                                .map(
                                  (val) => `
                                  <button type="button" class="filter-chip ${st === val ? 'active' : ''}" data-admin-status-col="bugReports" data-admin-status-id="${escapeHtml(b.id)}" data-admin-status-val="${val}">
                                    ${val === 'in_progress' ? 'In Progress' : val.charAt(0).toUpperCase() + val.slice(1)}
                                  </button>
                                `
                                )
                                .join('')}
                              <button type="button" class="btn btn-glass btn-sm danger-btn" data-admin-del-col="bugReports" data-admin-del-id="${escapeHtml(b.id)}">
                                Delete
                              </button>
                            </div>
                          </article>
                        `;
                      })
                      .join('')}
                  </div>`
                : `<div class="empty-state glass"><p style="color:var(--ink-muted);">No bug reports yet.</p></div>`
              : suggestions.length
              ? `<div class="admin-list">
                  ${suggestions
                    .map((s) => {
                      const st = s.status || 'pending';
                      const safeUrl = /^https?:\/\//i.test(String(s.resourceUrl || '')) ? s.resourceUrl : '';
                      return `
                        <article class="admin-card glass">
                          <div class="card-top-row">
                            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                              <span class="badge badge-indigo">${escapeHtml(s.platform || 'Other')}</span>
                              <span class="badge badge-sky">${escapeHtml(s.targetBranch || 'General')}</span>
                              <span class="badge ${st === 'approved' ? 'badge-free' : st === 'dismissed' ? 'badge-slate' : 'badge-audit'}">${escapeHtml(st)}</span>
                            </div>
                            <span style="font-size:0.75rem;color:var(--ink-subtle);">${escapeHtml(formatTs(s.createdAt))}</span>
                          </div>
                          <h3 style="font-family:var(--font-display);font-size:1.08rem;margin:8px 0 4px;">${escapeHtml(s.courseTitle)}</h3>
                          ${s.note ? `<p class="admin-body-text">${escapeHtml(s.note)}</p>` : ''}
                          ${safeUrl ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="entry-inline-link" style="font-size:0.84rem;display:inline-block;margin:6px 0;">${escapeHtml(safeUrl)} ↗</a>` : ''}
                          <div class="admin-meta-line">
                            <span><strong>${escapeHtml(s.userName || 'Student')}</strong> (${escapeHtml(s.userEmail || '—')})</span>
                            <span>User Branch: ${escapeHtml(s.branch || '—')}</span>
                          </div>
                          <div class="admin-actions-row">
                            ${['pending', 'approved', 'dismissed']
                              .map(
                                (val) => `
                                <button type="button" class="filter-chip ${st === val ? 'active' : ''}" data-admin-status-col="courseSuggestions" data-admin-status-id="${escapeHtml(s.id)}" data-admin-status-val="${val}">
                                  ${val.charAt(0).toUpperCase() + val.slice(1)}
                                </button>
                              `
                              )
                              .join('')}
                            <button type="button" class="btn btn-glass btn-sm danger-btn" data-admin-del-col="courseSuggestions" data-admin-del-id="${escapeHtml(s.id)}">
                              Delete
                            </button>
                          </div>
                        </article>
                      `;
                    })
                    .join('')}
                </div>`
              : `<div class="empty-state glass"><p style="color:var(--ink-muted);">No course suggestions yet.</p></div>`
          }
        </div>
      </section>
    </div>
  `;
}
