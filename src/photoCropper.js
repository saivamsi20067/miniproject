/**
 * Grad Guide — Interactive Profile Photo Crop & Resize Studio (src/photoCropper.js)
 * Zero-dependency HTML5 Canvas cropper with 260×260 circular guide mask, drag/touch pan,
 * 1.0×–3.0× zoom, reset, and crisp 320×320 JPEG (< 120 KB) export.
 */

const STAGE_SIZE = 260;
const EXPORT_SIZE = 320;
const MAX_SOURCE_BYTES = 5 * 1024 * 1024;
const MAX_DATA_URL_CHARS = 160000; // ~120 KB JPEG binary

let activeCropper = null;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function loadFileToImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.onload = () => resolve(img);
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

function drawCropStage(ctx, img, state) {
  const { zoom, offsetX, offsetY } = state;
  ctx.clearRect(0, 0, STAGE_SIZE, STAGE_SIZE);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, STAGE_SIZE, STAGE_SIZE);

  const baseScale = Math.max(STAGE_SIZE / img.naturalWidth, STAGE_SIZE / img.naturalHeight);
  const drawW = img.naturalWidth * baseScale * zoom;
  const drawH = img.naturalHeight * baseScale * zoom;
  const maxX = Math.max(0, (drawW - STAGE_SIZE) / 2);
  const maxY = Math.max(0, (drawH - STAGE_SIZE) / 2);
  state.offsetX = clamp(offsetX, -maxX, maxX);
  state.offsetY = clamp(offsetY, -maxY, maxY);

  const dx = (STAGE_SIZE - drawW) / 2 + state.offsetX;
  const dy = (STAGE_SIZE - drawH) / 2 + state.offsetY;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, dx, dy, drawW, drawH);

  // Subtle circular avatar guide mask
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.44)';
  ctx.beginPath();
  ctx.rect(0, 0, STAGE_SIZE, STAGE_SIZE);
  ctx.arc(STAGE_SIZE / 2, STAGE_SIZE / 2, STAGE_SIZE / 2 - 8, 0, Math.PI * 2, true);
  ctx.fill('evenodd');
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(STAGE_SIZE / 2, STAGE_SIZE / 2, STAGE_SIZE / 2 - 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function exportCroppedDataUrl(img, state) {
  const out = document.createElement('canvas');
  out.width = EXPORT_SIZE;
  out.height = EXPORT_SIZE;
  const ctx = out.getContext('2d');
  if (!ctx) throw new Error('Canvas is unavailable in this browser.');

  const baseScale = Math.max(STAGE_SIZE / img.naturalWidth, STAGE_SIZE / img.naturalHeight);
  const drawW = img.naturalWidth * baseScale * state.zoom;
  const drawH = img.naturalHeight * baseScale * state.zoom;
  const ratio = EXPORT_SIZE / STAGE_SIZE;

  const dx = ((STAGE_SIZE - drawW) / 2 + state.offsetX) * ratio;
  const dy = ((STAGE_SIZE - drawH) / 2 + state.offsetY) * ratio;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, EXPORT_SIZE, EXPORT_SIZE);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, dx, dy, drawW * ratio, drawH * ratio);

  let dataUrl = out.toDataURL('image/jpeg', 0.84);
  if (dataUrl.length > MAX_DATA_URL_CHARS) {
    dataUrl = out.toDataURL('image/jpeg', 0.72);
  }
  if (dataUrl.length > MAX_DATA_URL_CHARS) {
    dataUrl = out.toDataURL('image/jpeg', 0.58);
  }
  return dataUrl;
}

export function closePhotoCropper() {
  if (activeCropper?.backdrop) {
    activeCropper.backdrop.remove();
  }
  if (activeCropper?.onKeyDown) {
    window.removeEventListener('keydown', activeCropper.onKeyDown);
  }
  activeCropper = null;
}

/**
 * Opens an interactive frosted-glass crop & zoom modal for the selected image file.
 * Resolves with an optimized 320×320 JPEG data URL (< 120 KB), or null if cancelled.
 */
export async function openPhotoCropperModal(file) {
  if (!file) return null;
  if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
    throw new Error('Please choose a JPG, PNG, or WebP image.');
  }
  if (file.size > MAX_SOURCE_BYTES) {
    throw new Error('Image must be 5 MB or smaller.');
  }

  const img = await loadFileToImage(file);
  closePhotoCropper();

  return new Promise((resolve) => {
    const state = { zoom: 1, offsetX: 0, offsetY: 0, dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 };

    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop cropper-backdrop';
    backdrop.setAttribute('data-backdrop', 'photo-cropper');
    backdrop.innerHTML = `
      <div class="modal-card glass-strong cropper-modal" role="dialog" aria-modal="true" aria-label="Crop and Resize Profile Photo">
        <div class="cropper-head">
          <div>
            <h2 class="cropper-title">Crop &amp; Resize Profile Photo</h2>
            <p class="cropper-sub">Drag to reposition and use the slider to zoom.</p>
          </div>
          <button type="button" class="auth-close-btn" style="position:static;" id="cropper-close-btn" aria-label="Cancel">×</button>
        </div>

        <div class="cropper-stage-wrap">
          <canvas id="cropper-canvas" class="cropper-canvas" width="${STAGE_SIZE}" height="${STAGE_SIZE}" aria-label="Profile photo preview stage"></canvas>
        </div>

        <div class="cropper-controls">
          <label class="cropper-zoom-label" for="cropper-zoom-slider">
            <span>Zoom</span>
            <strong id="cropper-zoom-val">1.0×</strong>
          </label>
          <input id="cropper-zoom-slider" class="cropper-zoom-slider" type="range" min="1" max="3" step="0.05" value="1" />
        </div>

        <div class="cropper-actions">
          <button type="button" class="btn btn-glass btn-sm" id="cropper-reset-btn">Reset</button>
          <div class="cropper-actions-right">
            <button type="button" class="btn btn-glass btn-sm" id="cropper-cancel-btn">Cancel</button>
            <button type="button" class="btn btn-primary btn-sm" id="cropper-save-btn">Save Photo</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const canvas = backdrop.querySelector('#cropper-canvas');
    const ctx = canvas.getContext('2d');
    const zoomSlider = backdrop.querySelector('#cropper-zoom-slider');
    const zoomVal = backdrop.querySelector('#cropper-zoom-val');

    const redraw = () => drawCropStage(ctx, img, state);
    redraw();

    const finish = (result) => {
      closePhotoCropper();
      resolve(result);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') finish(null);
    };
    window.addEventListener('keydown', onKeyDown);
    activeCropper = { backdrop, onKeyDown };

    const getPoint = (e) => ({ x: e.clientX, y: e.clientY });

    canvas.addEventListener('pointerdown', (e) => {
      state.dragging = true;
      const pt = getPoint(e);
      state.startX = pt.x;
      state.startY = pt.y;
      state.origX = state.offsetX;
      state.origY = state.offsetY;
      try { canvas.setPointerCapture(e.pointerId); } catch {}
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!state.dragging) return;
      const pt = getPoint(e);
      state.offsetX = state.origX + (pt.x - state.startX);
      state.offsetY = state.origY + (pt.y - state.startY);
      redraw();
    });

    const endDrag = (e) => {
      state.dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch {}
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    zoomSlider.addEventListener('input', (e) => {
      state.zoom = clamp(Number(e.target.value) || 1, 1, 3);
      zoomVal.textContent = `${state.zoom.toFixed(1)}×`;
      redraw();
    });

    backdrop.querySelector('#cropper-reset-btn').addEventListener('click', () => {
      state.zoom = 1;
      state.offsetX = 0;
      state.offsetY = 0;
      zoomSlider.value = '1';
      zoomVal.textContent = '1.0×';
      redraw();
    });

    backdrop.querySelector('#cropper-close-btn').addEventListener('click', () => finish(null));
    backdrop.querySelector('#cropper-cancel-btn').addEventListener('click', () => finish(null));
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) finish(null);
    });

    backdrop.querySelector('#cropper-save-btn').addEventListener('click', () => {
      try {
        finish(exportCroppedDataUrl(img, state));
      } catch (err) {
        finish(null);
        throw err;
      }
    });
  });
}
