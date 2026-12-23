/**
 * Grad Guide — Client-Side Profile Photo Uploader, Auto-Cropper, Avatar & Edit Profile Modal
 * Validates JPG/PNG/WebP (≤ 5 MB), center-crops to 320×320px 1:1 square on offscreen canvas,
 * compresses to JPEG Data URL (< 120 KB) to prevent Firestore bloat & eliminate canvas CORS taint.
 */

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const TARGET_SIZE = 320;
const MAX_DATA_URL_LEN = 120 * 1024; // < 120 KB

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getInitials(name = 'GG') {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .map((p) => p.replace(/[^A-Za-z0-9]/g, ''))
    .filter(Boolean);
  if (!parts.length) return 'GG';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function isValidPhotoDataUrl(url) {
  return typeof url === 'string' && /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(url) && url.length <= 150000;
}

export function renderAvatarHtml({ photoUrl = '', name = 'GG', className = 'user-avatar', alt = '' } = {}) {
  const safePhoto = isValidPhotoDataUrl(photoUrl) ? photoUrl : '';
  const safeAlt = escapeHtml(alt || `${name} avatar`);
  if (safePhoto) {
    return `<span class="${escapeHtml(className)} has-photo"><img src="${safePhoto}" alt="${safeAlt}" class="avatar-img" /></span>`;
  }
  return `<span class="${escapeHtml(className)}">${escapeHtml(getInitials(name))}</span>`;
}

/** Compute realistic min/max date attributes (age 13..80) */
export function getDobInputBounds() {
  const today = new Date();
  const maxD = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
  const minD = new Date(today.getFullYear() - 80, today.getMonth(), today.getDate());
  const fmt = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return { min: fmt(minD), max: fmt(maxD) };
}

/** Validate, center-crop 1:1 to 320×320, and compress to Base64 JPEG Data URL (< 120 KB) */
export async function processProfilePhotoFile(file) {
  if (!file) {
    throw new Error('Please choose an image file.');
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error('Only JPG, PNG, and WebP images are supported.');
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Image is larger than 5 MB. Please pick a smaller photo.');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = objectUrl;
    await new Promise((resolve, reject) => {
      img.onload = async () => {
        try {
          if (typeof img.decode === 'function') await img.decode();
        } catch {}
        resolve();
      };
      img.onerror = () => reject(new Error('Could not read the selected image file.'));
    });

    const sw = img.naturalWidth || img.width;
    const sh = img.naturalHeight || img.height;
    if (!sw || !sh) {
      throw new Error('Invalid image dimensions.');
    }

    // Center-crop square
    const side = Math.min(sw, sh);
    const sx = Math.floor((sw - side) / 2);
    const sy = Math.floor((sh - side) / 2);

    const canvas = document.createElement('canvas');
    canvas.width = TARGET_SIZE;
    canvas.height = TARGET_SIZE;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, TARGET_SIZE, TARGET_SIZE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, side, side, 0, 0, TARGET_SIZE, TARGET_SIZE);

    let dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    let q = 0.8;
    while (dataUrl.length >= MAX_DATA_URL_LEN && q >= 0.4) {
      dataUrl = canvas.toDataURL('image/jpeg', q);
      q -= 0.1;
    }

    if (dataUrl.length >= MAX_DATA_URL_LEN) {
      throw new Error('Compressed photo is still too large. Please try a simpler image.');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function renderProfilePhotoModal({
  open,
  user,
  busy = false,
  error = '',
  success = '',
  editingProfile = false,
  editName = '',
  editDob = '',
  editBusy = false,
  editError = '',
  dobDisplay = 'Not set',
  branchLabel = '',
  yearLabel = '',
  icons,
}) {
  if (!open || !user) return '';
  const hasPhoto = isValidPhotoDataUrl(user.photoDataUrl);
  const bounds = getDobInputBounds();

  return `
    <div class="modal-backdrop" data-backdrop="profile-photo">
      <div class="modal-card glass-strong profile-photo-modal" role="dialog" aria-modal="true" aria-label="Edit Profile">
        <div class="picker-head">
          <div>
            <span class="badge badge-indigo" style="margin-bottom:4px;">Account &amp; Profile</span>
            <h2 class="picker-title">Edit Profile</h2>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;" data-action="close-profile-modal" aria-label="Close">${icons.close}</button>
        </div>

        ${error ? `<div class="alert-banner alert-error" role="alert" style="margin-top:12px;">${escapeHtml(error)}</div>` : ''}
        ${success ? `<div class="alert-banner alert-success" role="status" style="margin-top:12px;">${escapeHtml(success)}</div>` : ''}

        <div class="profile-photo-body">
          <div class="profile-preview-ring">
            ${renderAvatarHtml({ photoUrl: user.photoDataUrl, name: user.name, className: 'profile-preview-avatar' })}
          </div>
          <div class="profile-photo-meta">
            <div class="profile-meta-name">${escapeHtml(user.name)}</div>
            <div class="profile-meta-sub">${escapeHtml([branchLabel, yearLabel].filter(Boolean).join(' · '))}</div>
            ${user.isDemo ? `<div class="demo-photo-note">Demo Mode: profile &amp; photo stay in memory only and reset on refresh.</div>` : ''}
          </div>
        </div>

        <input
          type="file"
          id="profile-photo-input"
          accept="image/jpeg,image/png,image/webp"
          style="display:none;"
        />

        <div class="profile-photo-actions">
          <label for="profile-photo-input" class="btn btn-primary" style="cursor:pointer;flex:1;justify-content:center;">
            ${busy ? 'Processing...' : hasPhoto ? 'Change Profile Photo' : 'Upload Profile Photo'}
          </label>
          ${
            hasPhoto
              ? `<button type="button" class="btn btn-glass danger-btn" style="margin-left:0;" data-action="remove-profile-photo" ${busy ? 'disabled' : ''}>Remove Photo</button>`
              : ''
          }
        </div>

        <div class="profile-details-divider"></div>

        ${
          editingProfile
            ? `
              <form id="edit-profile-form" class="profile-edit-form" novalidate>
                <div class="profile-details-head">
                  <span class="profile-details-heading">Edit Details</span>
                </div>
                ${editError ? `<div class="alert-banner alert-error" role="alert">${escapeHtml(editError)}</div>` : ''}
                <div class="form-group" style="margin-bottom:12px;">
                  <label class="form-label" for="edit-profile-name">Full Name</label>
                  <input
                    id="edit-profile-name"
                    class="form-input"
                    type="text"
                    minlength="2"
                    maxlength="60"
                    placeholder="Your full name"
                    value="${escapeHtml(editName)}"
                    required
                  />
                  <div class="profile-edit-hint">
                    Applies immediately to your profile, Skill Passport, and future certificates. Previously issued signed certificates keep their original issued name for verification integrity.
                  </div>
                </div>
                <div class="form-group" style="margin-bottom:14px;">
                  <label class="form-label" for="edit-profile-dob">Date of Birth</label>
                  <input
                    id="edit-profile-dob"
                    class="form-input form-date-input"
                    type="date"
                    min="${bounds.min}"
                    max="${bounds.max}"
                    value="${escapeHtml(editDob)}"
                    required
                  />
                </div>
                <div class="profile-edit-actions">
                  <button type="submit" id="edit-profile-save-btn" class="btn btn-primary btn-sm" ${editBusy ? 'disabled' : ''}>
                    ${editBusy ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button type="button" class="btn btn-glass btn-sm" data-action="cancel-edit-profile" ${editBusy ? 'disabled' : ''}>
                    Cancel
                  </button>
                </div>
              </form>
            `
            : `
              <div class="profile-details-section">
                <div class="profile-details-head">
                  <span class="profile-details-heading">Account Details</span>
                  <button type="button" class="btn btn-glass btn-sm" data-action="start-edit-profile">${icons.edit} Edit Name &amp; DOB</button>
                </div>
                <div class="profile-info-grid">
                  <div class="profile-info-row">
                    <span class="profile-info-label">Full Name</span>
                    <span class="profile-info-value">${escapeHtml(user.name)}</span>
                  </div>
                  <div class="profile-info-row">
                    <span class="profile-info-label">Date of Birth</span>
                    <span class="profile-info-value">${escapeHtml(dobDisplay)}</span>
                  </div>
                  <div class="profile-info-row">
                    <span class="profile-info-label">Email</span>
                    <span class="profile-info-value profile-info-muted">${escapeHtml(user.email || '—')}</span>
                  </div>
                  <div class="profile-info-row">
                    <span class="profile-info-label">Branch / Year</span>
                    <span class="profile-info-value">${escapeHtml([branchLabel, yearLabel].filter(Boolean).join(' · ') || 'Not set')}</span>
                  </div>
                </div>
              </div>
            `
        }

        <div class="profile-photo-footer-links">
          <button type="button" class="btn btn-glass btn-sm" data-action="edit-designation">${icons.edit} Edit Designation</button>
          <button type="button" class="btn btn-glass btn-sm" data-action="open-my-passport">${icons.shieldCheck} Skill Passport</button>
        </div>
      </div>
    </div>
  `;
}

/** Post-signup confirmation + optional photo modal (also handles new Google users missing DOB) */
export function renderCompleteProfileModal({
  open,
  mode = 'confirm', // 'confirm' (post-Email Sign-Up) | 'complete' (new Google Sign-In)
  editing = false,
  draftName = '',
  draftDob = '',
  draftBranch = 'cse',
  draftYear = 'year1',
  dobDisplay = 'Not set',
  photoDataUrl = '',
  photoBusy = false,
  photoError = '',
  branches = [],
  years = [],
  busy = false,
  error = '',
  showBranchYear = true,
  termsCheckboxHtml = '',
  icons = {},
}) {
  if (!open) return '';
  const bounds = getDobInputBounds();
  const isConfirmMode = mode === 'confirm';
  const showInputs = !isConfirmMode || editing;
  const hasPhoto = isValidPhotoDataUrl(photoDataUrl);
  const branchLabel = branches.find((b) => b.id === draftBranch)?.label || draftBranch || 'Not set';
  const yearLabel = years.find((y) => y.id === draftYear)?.label || draftYear || 'Not set';
  const formattedDob = dobDisplay && dobDisplay !== 'Not set' ? dobDisplay : (draftDob || 'Not set');
  const pencilSvg = icons.edit || `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>`;

  return `
    <div class="modal-backdrop" data-backdrop="complete-profile">
      <div class="modal-card glass-strong complete-profile-modal" role="dialog" aria-modal="true" aria-label="${isConfirmMode ? 'Confirm Your Profile Details' : 'Complete Your Profile'}">
        <div class="picker-head" style="margin-bottom:4px;">
          <div>
            <span class="badge badge-indigo" style="margin-bottom:6px;">${isConfirmMode ? 'Almost Done' : 'One quick step'}</span>
            <h2 class="picker-title">${isConfirmMode ? 'Confirm Your Profile Details' : 'Complete Your Profile'}</h2>
          </div>
        </div>
        <p class="complete-profile-sub">
          ${
            isConfirmMode
              ? 'Please review your details below and optionally add a profile photo.'
              : 'Confirm your details and optionally add a profile photo so your account and future credentials are ready.'
          }
        </p>

        ${error ? `<div class="alert-banner alert-error" role="alert" style="margin-top:12px;">${escapeHtml(error)}</div>` : ''}

        <form id="complete-profile-form" style="margin-top:16px;" novalidate>
          ${
            isConfirmMode && !showInputs
              ? `
                <div class="cp-summary-card">
                  <div class="cp-summary-head">
                    <span class="cp-summary-heading">Your Details</span>
                    <button type="button" class="cp-edit-btn" data-action="cp-toggle-edit">
                      ${pencilSvg}
                      <span>Edit</span>
                    </button>
                  </div>
                  <div class="cp-summary-grid">
                    <div class="cp-summary-row">
                      <span class="cp-summary-label">Full Name</span>
                      <span class="cp-summary-value">${escapeHtml(draftName || 'Not set')}</span>
                    </div>
                    <div class="cp-summary-row">
                      <span class="cp-summary-label">Date of Birth</span>
                      <span class="cp-summary-value">${escapeHtml(formattedDob)}</span>
                    </div>
                    <div class="cp-summary-row">
                      <span class="cp-summary-label">Branch</span>
                      <span class="cp-summary-value">${escapeHtml(branchLabel)}</span>
                    </div>
                    <div class="cp-summary-row">
                      <span class="cp-summary-label">Year of Study</span>
                      <span class="cp-summary-value">${escapeHtml(yearLabel)}</span>
                    </div>
                  </div>
                </div>
              `
              : `
                ${
                  isConfirmMode
                    ? `
                      <div class="cp-summary-head" style="margin-bottom:10px;">
                        <span class="cp-summary-heading">Edit Your Details</span>
                        <button type="button" class="cp-edit-btn" data-action="cp-toggle-edit">
                          <span>Done</span>
                        </button>
                      </div>
                    `
                    : ''
                }
                <div class="form-group">
                  <label class="form-label" for="cp-name">Full Name</label>
                  <input
                    id="cp-name"
                    class="form-input"
                    type="text"
                    minlength="2"
                    maxlength="60"
                    placeholder="Your full name"
                    value="${escapeHtml(draftName)}"
                    required
                  />
                </div>

                <div class="form-group">
                  <label class="form-label" for="cp-dob">Date of Birth</label>
                  <input
                    id="cp-dob"
                    class="form-input form-date-input"
                    type="date"
                    min="${bounds.min}"
                    max="${bounds.max}"
                    value="${escapeHtml(draftDob)}"
                    required
                  />
                </div>

                ${
                  showBranchYear
                    ? `
                      <div class="entry-grid-2">
                        <div class="form-group">
                          <label class="form-label" for="cp-branch">Branch</label>
                          <select id="cp-branch" class="form-input form-select">
                            ${branches
                              .map(
                                (b) => `<option value="${escapeHtml(b.id)}" ${draftBranch === b.id ? 'selected' : ''}>${escapeHtml(b.label)}</option>`
                              )
                              .join('')}
                          </select>
                        </div>
                        <div class="form-group">
                          <label class="form-label" for="cp-year">Year of Study</label>
                          <select id="cp-year" class="form-input form-select">
                            ${years
                              .map(
                                (y) => `<option value="${escapeHtml(y.id)}" ${draftYear === y.id ? 'selected' : ''}>${escapeHtml(y.label)}</option>`
                              )
                              .join('')}
                          </select>
                        </div>
                      </div>
                    `
                    : ''
                }
              `
          }

          <div class="cp-photo-box">
            <div class="cp-photo-row">
              <div class="cp-photo-preview">
                ${renderAvatarHtml({ photoUrl: photoDataUrl, name: draftName || 'GG', className: 'cp-avatar' })}
              </div>
              <div class="cp-photo-copy">
                <div class="cp-photo-title">Profile Photo <span class="cp-optional-tag">(Optional)</span></div>
                <div class="cp-photo-hint">JPG, PNG, or WebP up to 5 MB. Shown on your profile &amp; certificates.</div>
              </div>
            </div>
            <input
              type="file"
              id="cp-photo-input"
              accept="image/jpeg,image/png,image/webp"
              style="display:none;"
            />
            <div class="cp-photo-actions">
              <label for="cp-photo-input" class="btn btn-glass btn-sm cp-upload-btn">
                ${photoBusy ? 'Processing...' : hasPhoto ? 'Change Photo' : 'Upload Photo'}
              </label>
              ${
                hasPhoto
                  ? `<button type="button" class="btn btn-glass btn-sm danger-btn" data-action="cp-remove-photo" ${photoBusy || busy ? 'disabled' : ''}>Remove</button>`
                  : ''
              }
            </div>
            ${photoError ? `<div class="cp-photo-error" role="alert">${escapeHtml(photoError)}</div>` : ''}
          </div>

          ${isConfirmMode ? '' : termsCheckboxHtml}

          <button type="submit" id="cp-submit-btn" class="btn btn-primary" style="width:100%;height:46px;margin-top:8px;" ${busy || photoBusy ? 'disabled' : ''}>
            ${busy ? 'Saving Profile...' : isConfirmMode ? 'Confirm & Continue' : 'Continue to Dashboard'}
          </button>

          ${
            isConfirmMode && !hasPhoto
              ? `<button type="button" class="cp-skip-btn" data-action="cp-skip-photo" ${busy || photoBusy ? 'disabled' : ''}>Skip photo for now</button>`
              : ''
          }
        </form>
      </div>
    </div>
  `;
}
