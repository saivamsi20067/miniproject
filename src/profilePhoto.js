/**
 * Grad Guide — Client-Side Profile Photo Uploader, Auto-Cropper & Avatar Helper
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
  branchLabel = '',
  yearLabel = '',
  icons,
}) {
  if (!open || !user) return '';
  const hasPhoto = isValidPhotoDataUrl(user.photoDataUrl);
  return `
    <div class="modal-backdrop" data-backdrop="profile-photo">
      <div class="modal-card glass-strong profile-photo-modal" role="dialog" aria-modal="true" aria-label="Profile &amp; Photo Settings">
        <div class="picker-head">
          <div>
            <span class="badge badge-indigo" style="margin-bottom:4px;">Account &amp; Portrait</span>
            <h2 class="picker-title">Profile Photo</h2>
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
            <div class="profile-meta-note">
              Center-cropped to 320×320px JPEG (&lt;120 KB). Appears on your certificates, Skill Passport, and navbar.
            </div>
            ${user.isDemo ? `<div class="demo-photo-note">Demo Mode: photo stays in memory only and resets on refresh.</div>` : ''}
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
            ${busy ? 'Processing...' : hasPhoto ? 'Change Photo' : 'Upload Photo'}
          </label>
          ${
            hasPhoto
              ? `<button type="button" class="btn btn-glass danger-btn" style="margin-left:0;" data-action="remove-profile-photo" ${busy ? 'disabled' : ''}>Remove Photo</button>`
              : ''
          }
        </div>

        <div class="profile-photo-footer-links">
          <button type="button" class="btn btn-glass btn-sm" data-action="edit-designation">${icons.edit} Edit Designation</button>
          <button type="button" class="btn btn-glass btn-sm" data-action="open-my-passport">${icons.shieldCheck} Skill Passport</button>
        </div>
      </div>
    </div>
  `;
}
