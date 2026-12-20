/**
 * Grad Guide — Verifiable Completion Certificate Generator & Public Verification Helpers
 * Renders a 1600 × 1130 px high-resolution PNG credential on HTML5 <canvas>,
 * encodes URL-safe Base64 verification tokens, embeds a scannable QR code (qrcodejs),
 * and builds LinkedIn Post + Profile Certification deep links.
 */

const CERT_STORAGE_KEY = 'gg_certificates_v1';

/** Optional external backend hook (e.g. Firestore certificates collection) */
const certificateAdapter = {
  save: null,
};

export function configureCertificateAdapter(adapter = {}) {
  Object.assign(certificateAdapter, adapter);
}

function readStoredCertificates() {
  try {
    const raw = localStorage.getItem(CERT_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeStoredCertificates(map) {
  try {
    localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(map));
  } catch {}
}

export function generateCredentialId(seedYear = new Date().getFullYear()) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const bytes = new Uint8Array(6);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < 6; i += 1) suffix += chars[bytes[i] % chars.length];
  } else {
    for (let i = 0; i < 6; i += 1) suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `GG-${seedYear}-${suffix}`;
}

export function encodeVerificationToken(payload) {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function decodeVerificationToken(token) {
  try {
    if (!token || typeof token !== 'string') return null;
    const padded = token.replace(/-/g, '+').replace(/_/g, '/');
    const mod = padded.length % 4;
    const b64 = mod ? padded + '='.repeat(4 - mod) : padded;
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || !parsed.name || !parsed.certId) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function buildVerificationUrl(certIdOrToken) {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://gradguide.app';
  return `${origin}/?verify=${encodeURIComponent(certIdOrToken)}`;
}

export function formatIssueDate(isoDate) {
  const d = isoDate ? new Date(isoDate) : new Date();
  if (Number.isNaN(d.getTime())) return isoDate || '';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getOrCreateCertificateRecord({
  ownerKey,
  scopeKey,
  uid = null,
  name,
  designationLabel,
  branchLabel,
  yearLabel,
  trackTitle,
  courses,
  progress = 100,
  preferCertIdUrl = false,
}) {
  const store = readStoredCertificates();
  const compositeKey = `${ownerKey}::${scopeKey}`;
  const existing = store[compositeKey];

  const now = new Date();
  const certId = existing?.certId || generateCredentialId(now.getFullYear());
  const dateIso = existing?.dateIso || now.toISOString();
  const dateLabel = formatIssueDate(dateIso);

  const payload = {
    certId,
    uid: uid || existing?.uid || null,
    name: String(name || 'Grad Guide Learner').trim(),
    designation: designationLabel || 'Student',
    branch: branchLabel || 'All Branches',
    year: yearLabel || 'Learner',
    title: trackTitle || (courses.length === 1 ? courses[0] : 'Full Career Track'),
    courses: Array.isArray(courses) ? courses : [],
    progress: Number(progress) || 100,
    date: dateLabel,
    dateIso,
    issueYear: new Date(dateIso).getFullYear(),
    issueMonth: new Date(dateIso).getMonth() + 1,
  };

  store[compositeKey] = payload;
  writeStoredCertificates(store);

  if (typeof certificateAdapter.save === 'function') {
    Promise.resolve(certificateAdapter.save(payload)).catch(() => {});
  }

  const token = encodeVerificationToken(payload);
  // Use clean short ?verify=<certId> backed by Firestore when configured,
  // or self-contained Base64 token when offline / unconfigured.
  const verifyRef = preferCertIdUrl ? certId : token;
  const verificationUrl = buildVerificationUrl(verifyRef);

  return { payload, token, verificationUrl };
}

export function findStoredCertificateById(certId) {
  if (!certId) return null;
  const store = readStoredCertificates();
  return Object.values(store).find((rec) => rec?.certId === certId) || null;
}

export function buildCertificatePostCaption(payload, verificationUrl) {
  const coursesText =
    payload.courses.length === 1
      ? `"${payload.courses[0]}"`
      : payload.courses.length > 1
      ? `${payload.courses.length} courses (${payload.courses.slice(0, 3).join(', ')}${payload.courses.length > 3 ? ` +${payload.courses.length - 3} more` : ''})`
      : `"${payload.title}"`;

  return `Excited to share that I completed ${coursesText} with 100% progress on Grad Guide! 🎓\n\nTrack: ${payload.title}\nProfile: ${payload.branch} · ${payload.year}\nCredential ID: ${payload.certId}\n\nVerify my credential here:\n${verificationUrl}\n\n#GradGuide #VerifiedCredential #LearningJourney #CareerGrowth #Upskilling`;
}

export function buildLinkedInPostUrl(caption) {
  return `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(caption)}`;
}

export function buildLinkedInShareOffsiteUrl(shareUrl) {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
}

export function buildVercelShareUrl(certId) {
  return `https://miniproject-chi-eight.vercel.app/api/share?cert=${encodeURIComponent(certId)}`;
}

export function buildLinkedInProfileCertUrl({ payload, verificationUrl }) {
  const courseName = payload.courseTitle || payload.title || 'Grad Guide Credential';
  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: courseName,
    organizationName: 'Grad Guide',
    issueYear: String(payload.issueYear || new Date().getFullYear()),
    issueMonth: String(payload.issueMonth || new Date().getMonth() + 1),
    certUrl: verificationUrl,
    certId: payload.certId,
  });
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

export function sanitizeFileName(name) {
  return (
    String(name || 'Student')
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'Student'
  );
}

export function downloadCertificatePng(canvas, studentName) {
  if (!canvas) return false;
  const filename = `GradGuide-Certificate-${sanitizeFileName(studentName)}.png`;
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}

/** Generate a real QR code image/canvas via qrcodejs CDN (returns Promise<HTMLCanvasElement|HTMLImageElement|null>) */
function generateQrSource(text, size = 210) {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof window.QRCode !== 'function') {
      resolve(null);
      return;
    }
    const holder = document.createElement('div');
    holder.style.position = 'fixed';
    holder.style.left = '-9999px';
    holder.style.top = '-9999px';
    document.body.appendChild(holder);

    try {
      new window.QRCode(holder, {
        text,
        width: size,
        height: size,
        colorDark: '#1e1b4b',
        colorLight: '#ffffff',
        correctLevel: window.QRCode.CorrectLevel ? window.QRCode.CorrectLevel.M : 0,
      });

      setTimeout(() => {
        const qrCanvas = holder.querySelector('canvas');
        const qrImg = holder.querySelector('img');
        if (qrCanvas) {
          document.body.removeChild(holder);
          resolve(qrCanvas);
        } else if (qrImg && qrImg.complete && qrImg.naturalWidth > 0) {
          document.body.removeChild(holder);
          resolve(qrImg);
        } else if (qrImg) {
          qrImg.onload = () => {
            if (holder.parentNode) document.body.removeChild(holder);
            resolve(qrImg);
          };
          qrImg.onerror = () => {
            if (holder.parentNode) document.body.removeChild(holder);
            resolve(null);
          };
        } else {
          document.body.removeChild(holder);
          resolve(null);
        }
      }, 60);
    } catch {
      if (holder.parentNode) document.body.removeChild(holder);
      resolve(null);
    }
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawGraduationCapSeal(ctx, cx, cy, r) {
  // Soft glow
  const glow = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.45);
  glow.addColorStop(0, 'rgba(79, 70, 229, 0.22)');
  glow.addColorStop(1, 'rgba(79, 70, 229, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.45, 0, Math.PI * 2);
  ctx.fill();

  // Outer gold ring
  ctx.strokeStyle = '#c59d3b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Inner indigo gradient badge
  const fill = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  fill.addColorStop(0, '#312e81');
  fill.addColorStop(0.55, '#4f46e5');
  fill.addColorStop(1, '#0ea5e9');
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
  ctx.fill();

  // Graduation cap icon (crisp vector)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Cap top diamond
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(22, -3);
  ctx.lineTo(0, 8);
  ctx.lineTo(-22, -3);
  ctx.closePath();
  ctx.stroke();

  // Lower band
  ctx.beginPath();
  ctx.moveTo(-12, 3);
  ctx.lineTo(-12, 13);
  ctx.quadraticCurveTo(0, 20, 12, 13);
  ctx.lineTo(12, 3);
  ctx.stroke();

  // Tassel
  ctx.beginPath();
  ctx.moveTo(22, -3);
  ctx.lineTo(22, 12);
  ctx.stroke();
  ctx.restore();
}

function drawCornerFlourish(ctx, x, y, dx, dy) {
  ctx.save();
  ctx.strokeStyle = '#c59d3b';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x, y + dy * 42);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx * 42, y);
  ctx.stroke();

  ctx.fillStyle = '#c59d3b';
  ctx.beginPath();
  ctx.arc(x + dx * 12, y + dy * 12, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Renders the 1600 × 1130 px Official Grad Guide Completion Certificate onto a canvas.
 */
export async function renderCertificateCanvas(canvas, payload, verificationUrl) {
  const W = 1600;
  const H = 1130;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Wait for custom web fonts if available
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {}
  }

  // 1. Light gradient background mesh
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#f4f7ff');
  bg.addColorStop(0.5, '#ffffff');
  bg.addColorStop(1, '#eef2ff');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient orbs
  const orb1 = ctx.createRadialGradient(220, 180, 10, 220, 180, 440);
  orb1.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
  orb1.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, W, H);

  const orb2 = ctx.createRadialGradient(1390, 960, 20, 1390, 960, 460);
  orb2.addColorStop(0, 'rgba(99, 102, 241, 0.15)');
  orb2.addColorStop(1, 'rgba(99, 102, 241, 0)');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, W, H);

  const orbGold = ctx.createRadialGradient(800, 120, 20, 800, 120, 520);
  orbGold.addColorStop(0, 'rgba(212, 175, 55, 0.11)');
  orbGold.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = orbGold;
  ctx.fillRect(0, 0, W, H);

  // 2. Formal double borders (deep indigo + antique gold)
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = 8;
  drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 24);
  ctx.stroke();

  ctx.strokeStyle = '#c59d3b';
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 16);
  ctx.stroke();

  // Delicate inner hairline
  ctx.strokeStyle = 'rgba(30, 27, 75, 0.12)';
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, 72, 72, W - 144, H - 144, 12);
  ctx.stroke();

  // Gold corner flourishes
  drawCornerFlourish(ctx, 84, 84, 1, 1);
  drawCornerFlourish(ctx, W - 84, 84, -1, 1);
  drawCornerFlourish(ctx, 84, H - 84, 1, -1);
  drawCornerFlourish(ctx, W - 84, H - 84, -1, -1);

  // 3. Top graduation-cap seal & branding
  drawGraduationCapSeal(ctx, W / 2, 168, 48);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#1e1b4b';
  ctx.font = '800 32px "Outfit", "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('GRAD GUIDE', W / 2, 256);

  // Gold divider pill line
  ctx.strokeStyle = '#c59d3b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 220, 286);
  ctx.lineTo(W / 2 + 220, 286);
  ctx.stroke();

  ctx.fillStyle = '#9a7418';
  ctx.font = '700 20px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('OFFICIAL CERTIFICATE OF COMPLETION', W / 2, 322);

  // 4. Presented to + Student Full Name
  ctx.fillStyle = '#64748b';
  ctx.font = '500 24px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('This credential is proudly presented to', W / 2, 386);

  // Dynamic sizing for student name
  const studentName = payload.name || 'Grad Guide Learner';
  let nameFontSize = 78;
  ctx.font = `800 ${nameFontSize}px "Outfit", "Plus Jakarta Sans", -apple-system, sans-serif`;
  while (ctx.measureText(studentName).width > 1200 && nameFontSize > 42) {
    nameFontSize -= 4;
    ctx.font = `800 ${nameFontSize}px "Outfit", "Plus Jakarta Sans", -apple-system, sans-serif`;
  }
  const nameGrad = ctx.createLinearGradient(W / 2 - 360, 420, W / 2 + 360, 490);
  nameGrad.addColorStop(0, '#0f172a');
  nameGrad.addColorStop(0.5, '#312e81');
  nameGrad.addColorStop(1, '#4f46e5');
  ctx.fillStyle = nameGrad;
  ctx.fillText(studentName, W / 2, 476);

  // Underline under name
  const ulGrad = ctx.createLinearGradient(W / 2 - 280, 0, W / 2 + 280, 0);
  ulGrad.addColorStop(0, 'rgba(197, 157, 59, 0)');
  ulGrad.addColorStop(0.5, 'rgba(197, 157, 59, 0.9)');
  ulGrad.addColorStop(1, 'rgba(197, 157, 59, 0)');
  ctx.strokeStyle = ulGrad;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 300, 498);
  ctx.lineTo(W / 2 + 300, 498);
  ctx.stroke();

  // Designation · Branch · Year pill
  const profileParts = [payload.designation, payload.branch, payload.year].filter(Boolean);
  const profileLine = profileParts.join('  ·  ');
  ctx.font = '600 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  const pillW = Math.min(1260, ctx.measureText(profileLine).width + 64);
  const pillX = (W - pillW) / 2;
  ctx.fillStyle = 'rgba(79, 70, 229, 0.08)';
  ctx.strokeStyle = 'rgba(79, 70, 229, 0.25)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, pillX, 522, pillW, 48, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#312e81';
  ctx.fillText(profileLine, W / 2, 554);

  // 5. Completed Course / Career Track Title
  const hasProctoredScore = Number.isFinite(Number(payload.score)) && Boolean(payload.total);
  ctx.fillStyle = '#475569';
  ctx.font = '500 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(
    hasProctoredScore
      ? 'for passing the proctored proof-of-skill assessment in'
      : 'for successfully completing 100% of curated resources in',
    W / 2,
    616
  );

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 40px "Outfit", "Plus Jakarta Sans", -apple-system, sans-serif';
  const titleLines = wrapText(ctx, payload.title || payload.courseTitle || 'Grad Guide Learning Track', 1180).slice(0, 2);
  let yCursor = 666;
  titleLines.forEach((line) => {
    ctx.fillText(line, W / 2, yCursor);
    yCursor += 46;
  });

  // Course summary list when multiple courses completed
  if (payload.courses && payload.courses.length > 1) {
    ctx.fillStyle = '#64748b';
    ctx.font = '500 18px "Plus Jakarta Sans", -apple-system, sans-serif';
    const joined = payload.courses.join('  •  ');
    const cLines = wrapText(ctx, joined, 1220).slice(0, 2);
    cLines.forEach((line, i) => {
      const display = i === 1 && cLines.length === 2 && joined.length > line.length + 10 ? `${line}...` : line;
      ctx.fillText(display, W / 2, yCursor);
      yCursor += 25;
    });
  }

  // Verified Proctored Audit Trail Badge
  const certTotal = Number(payload.total || 25);
  const certPct = hasProctoredScore ? Math.round((Number(payload.score) / certTotal) * 100) : 100;
  const badgeText = hasProctoredScore
    ? `✓  PROCTORED EXAM · ${payload.score}/${certTotal} (${certPct}%) · MEDIUM–TOUGH (40m) · ${payload.tabStrikes || 0} VIOLATIONS · SIGNED`
    : `✓  ${payload.progress || 100}% COMPLETION VERIFIED`;
  ctx.font = '700 15px "Plus Jakarta Sans", -apple-system, sans-serif';
  const badgeW = Math.min(1300, ctx.measureText(badgeText).width + 52);
  const badgeY = Math.min(payload.projectUrl ? 752 : 776, Math.max(yCursor + 6, 720));
  ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
  ctx.strokeStyle = 'rgba(5, 150, 105, 0.45)';
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, (W - badgeW) / 2, badgeY, badgeW, 40, 20);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#047857';
  ctx.fillText(badgeText, W / 2, badgeY + 26);

  if (payload.projectUrl) {
    ctx.fillStyle = '#475569';
    ctx.font = '600 15px ui-monospace, SFMono-Regular, Menlo, monospace';
    const shortRepo = payload.projectUrl.replace(/^https:\/\//, '');
    ctx.fillText(`Verified Project: ${shortRepo}`, W / 2, Math.min(820, badgeY + 64));
  }

  // 6. Footer credential strip: Date / ID / Signature + Real QR Code
  const footerTop = 838;
  ctx.strokeStyle = 'rgba(30, 27, 75, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(118, footerTop);
  ctx.lineTo(W - 118, footerTop);
  ctx.stroke();

  // Left: Completion Date & Credential ID
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748b';
  ctx.font = '600 15px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('ISSUED ON', 124, footerTop + 44);
  ctx.fillStyle = '#0f172a';
  ctx.font = '700 22px "Outfit", "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(payload.date || formatIssueDate(), 124, footerTop + 76);

  ctx.fillStyle = '#64748b';
  ctx.font = '600 15px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('CREDENTIAL ID', 124, footerTop + 124);
  ctx.fillStyle = '#312e81';
  ctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(payload.certId || 'GG-2026-000000', 124, footerTop + 156);

  // Center: Formal digital signature block
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1e1b4b';
  ctx.font = 'italic 600 32px Georgia, "Times New Roman", serif';
  ctx.fillText('Grad Guide Academy', W / 2 - 40, footerTop + 78);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 200, footerTop + 98);
  ctx.lineTo(W / 2 + 120, footerTop + 98);
  ctx.stroke();
  ctx.fillStyle = '#475569';
  ctx.font = '600 16px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('Multi-Platform Learning & Career Huddle', W / 2 - 40, footerTop + 126);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 14px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('Verified Digital Credential', W / 2 - 40, footerTop + 150);

  // Right: Scannable QR Code plate
  const qrBoxSize = 152;
  const qrX = W - 124 - qrBoxSize;
  const qrY = footerTop + 20;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#c59d3b';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, qrX - 8, qrY - 8, qrBoxSize + 16, qrBoxSize + 16, 12);
  ctx.fill();
  ctx.stroke();

  const qrSource = await generateQrSource(verificationUrl, qrBoxSize);
  if (qrSource) {
    ctx.drawImage(qrSource, qrX, qrY, qrBoxSize, qrBoxSize);
  } else {
    ctx.fillStyle = '#312e81';
    ctx.textAlign = 'center';
    ctx.font = '700 14px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillText('SCAN TO', qrX + qrBoxSize / 2, qrY + qrBoxSize / 2 - 6);
    ctx.fillText('VERIFY', qrX + qrBoxSize / 2, qrY + qrBoxSize / 2 + 14);
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748b';
  ctx.font = '600 12px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('SCAN TO VERIFY', qrX + qrBoxSize / 2, qrY + qrBoxSize + 26);

  // Bottom verifiable URL text
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748b';
  ctx.font = '500 13px ui-monospace, SFMono-Regular, Menlo, monospace';
  const displayUrl =
    verificationUrl.length > 96
      ? `${verificationUrl.slice(0, 62)}...${verificationUrl.slice(-26)}`
      : verificationUrl;
  ctx.fillText(`Verify: ${displayUrl}`, W / 2, H - 78);

  return canvas;
}
