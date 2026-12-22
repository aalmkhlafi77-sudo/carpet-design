/**
 * ROKA Room Studio Homography & Pile Relief / Normal Mapping Engine
 */

export function polygonArea(pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length;
    a += pts[i].x * pts[j].y - pts[j].x * pts[i].y;
  }
  return Math.abs(a) / 2;
}

export function isQuadConvex(pts) {
  if (!Array.isArray(pts) || pts.length !== 4) return false;
  let sign = 0;
  for (let i = 0; i < 4; i++) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % 4];
    const p2 = pts[(i + 2) % 4];
    const cross = (p1.x - p0.x) * (p2.y - p1.y) - (p1.y - p0.y) * (p2.x - p1.x);
    if (Math.abs(cross) < 1e-4) return false;
    const s = Math.sign(cross);
    if (sign === 0) sign = s;
    else if (s !== sign) return false;
  }
  return true;
}

function homographyRows(x, y, u, v) {
  return [
    [x, y, 1, 0, 0, 0, -u * x, -u * y, u],
    [0, 0, 0, x, y, 1, -v * x, -v * y, v]
  ];
}

export function solveHomography(srcPts, dstPts) {
  const A = [];
  for (let i = 0; i < 4; i++) {
    const rows = homographyRows(srcPts[i].x, srcPts[i].y, dstPts[i].x, dstPts[i].y);
    A.push(rows[0], rows[1]);
  }
  const n = 8;
  for (let i = 0; i < n; i++) {
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
    }
    if (Math.abs(A[maxRow][i]) < 1e-9) return null;
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    const div = A[i][i];
    for (let j = i; j <= n; j++) A[i][j] /= div;
    for (let k = 0; k < n; k++) {
      if (k === i) continue;
      const f = A[k][i];
      for (let j = i; j <= n; j++) A[k][j] -= f * A[i][j];
    }
  }
  return A.map(r => r[n]);
}

export function projectPoint(h, x, y) {
  const w = h[6] * x + h[7] * y + 1;
  if (Math.abs(w) < 1e-9) return null;
  return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w];
}

/**
 * Rectifies a convex quadrilateral in a source image/canvas into a clean flat output canvas.
 */
export function rectifyQuad(sourceImg, quadPts, outW, outH) {
  if (!sourceImg || !isQuadConvex(quadPts) || polygonArea(quadPts) < 25) return null;
  const w = Math.max(16, Math.min(2048, Math.round(outW)));
  const h = Math.max(16, Math.min(2048, Math.round(outH)));

  const srcC = document.createElement('canvas');
  srcC.width = sourceImg.width;
  srcC.height = sourceImg.height;
  const sctx = srcC.getContext('2d');
  sctx.drawImage(sourceImg, 0, 0);
  const srcData = sctx.getImageData(0, 0, srcC.width, srcC.height);
  const sbuf = srcData.data;

  const dstRect = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: w, y: h },
    { x: 0, y: h }
  ];
  const hInv = solveHomography(dstRect, quadPts);
  if (!hInv) return null;

  const outC = document.createElement('canvas');
  outC.width = w;
  outC.height = h;
  const octx = outC.getContext('2d');
  const outImg = octx.createImageData(w, h);
  const dbuf = outImg.data;
  const sw = srcC.width;
  const sh = srcC.height;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = projectPoint(hInv, x, y);
      if (!p) continue;
      const sx = p[0];
      const sy = p[1];
      if (sx < 0 || sy < 0 || sx >= sw - 1 || sy >= sh - 1) continue;
      const x0 = sx | 0;
      const y0 = sy | 0;
      const fx = sx - x0;
      const fy = sy - y0;

      const i00 = (y0 * sw + x0) * 4;
      const i10 = i00 + 4;
      const i01 = i00 + sw * 4;
      const i11 = i01 + 4;
      const di = (y * w + x) * 4;

      for (let c = 0; c < 4; c++) {
        const top = sbuf[i00 + c] * (1 - fx) + sbuf[i10 + c] * fx;
        const bot = sbuf[i01 + c] * (1 - fx) + sbuf[i11 + c] * fx;
        dbuf[di + c] = Math.round(top * (1 - fy) + bot * fy);
      }
    }
  }
  octx.putImageData(outImg, 0, 0);
  return outC;
}

/**
 * Generates directional pile relief / normal-mapped shading directly over a canvas ImageData buffer.
 * Uses luminance gradient approximations (Sobel-lite) plus directional yarn tuft sheen & shadowIntensity.
 */
export function computePileReliefFactor(texData, tw, th, tx, ty, opts = {}) {
  const pileSheen = opts.pileSheen ?? 0.25;
  const shadowIntensity = opts.shadowIntensity ?? 0.3;
  const lightAngleRad = ((opts.lightAngleDeg ?? 35) * Math.PI) / 180;
  const lx = Math.cos(lightAngleRad);
  const ly = Math.sin(lightAngleRad);

  const lumaAt = (x, y) => {
    const cx = x < 0 ? 0 : x >= tw ? tw - 1 : x;
    const cy = y < 0 ? 0 : y >= th ? th - 1 : y;
    const idx = (cy * tw + cx) * 4;
    return (0.299 * texData[idx] + 0.587 * texData[idx + 1] + 0.114 * texData[idx + 2]) / 255;
  };

  // Approximate surface normal from local height/luminance gradient
  const gx = lumaAt(tx + 1, ty) - lumaAt(tx - 1, ty);
  const gy = lumaAt(tx, ty + 1) - lumaAt(tx, ty - 1);
  const strength = 2.6 * (0.25 + pileSheen * 1.4);
  const nx = -gx * strength;
  const ny = -gy * strength;
  const nz = 1.0;
  const invLen = 1 / Math.hypot(nx, ny, nz);
  const ndl = (nx * lx + ny * ly + nz * 0.72) * invLen;

  // Fine tuft relief micro-pattern
  const tuft = (((tx + ty * 2) % 3 === 0) ? 0.03 : -0.025) * pileSheen;
  const baseShade = 1 - shadowIntensity * 0.32;
  const sheenBoost = Math.max(0, ndl - 0.55) * pileSheen * 0.52;
  const reliefMod = Math.max(0.55, Math.min(1.24, baseShade * (0.86 + ndl * 0.28) + sheenBoost + tuft));
  return reliefMod;
}

/* =========================================================
   ROKA Group 1 — Geometry, Rectification & Image Policy
   Adapted verbatim from ROKA-Carpet-Design-Studio @ c1ab494
   ========================================================= */

export function cleanGeom(n) {
  if (!Number.isFinite(n)) return 0;
  const cleaned = Math.round(n * 1e9) / 1e9;
  return Object.is(cleaned, -0) ? 0 : cleaned;
}

export function isFinitePositive(val) {
  return typeof val === 'number' && Number.isFinite(val) && val > 0;
}

export function isFiniteNonNegative(val) {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0;
}

export const DESIGN_LIMITS = {
  MAX_DESIGNS: 500,
  MAX_COLORWAYS_PER_DESIGN: 40,
  MIN_DIM_CM: 1,
  MAX_DIM_CM: 2000,
  MIN_REPEATS: 1,
  MAX_REPEATS: 8,
  DEFAULT_UNIT_WIDTH_CM: 80,
  DEFAULT_UNIT_LENGTH_CM: 80,
  DEFAULT_RUG_WIDTH_CM: 200,
  DEFAULT_RUG_LENGTH_CM: 300,
  DEFAULT_PLAIN_WIDTH_CM: 50,
  DEFAULT_PLAIN_LENGTH_CM: 50,
  DEFAULT_ROLL_WIDTH_CM: 400,
  DEFAULT_ROOM_WIDTH_CM: 500,
  MIN_JUNCTION_ZOOM: 1.5,
  MAX_JUNCTION_ZOOM: 6
};

export const DEFAULT_RECTIFY_QUAD = [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 }
];

export const DEFAULT_CROP_MARGINS = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0
};

export function clampDimCm(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return DESIGN_LIMITS.DEFAULT_UNIT_WIDTH_CM;
  return cleanGeom(Math.max(DESIGN_LIMITS.MIN_DIM_CM, Math.min(DESIGN_LIMITS.MAX_DIM_CM, num)));
}

/**
 * Computes effective physical dimensions after crop & rotation without mutating base dims.
 * Supports both ROKA shape ({widthCm, lengthCm, prep, orientationDeg})
 * and Carpet Design shape ({widthCm, heightCm, rotationDeg, crop, naturalW, naturalH}).
 */
export function computeEffectivePhysicalDims(design) {
  let cropFactorX = 1;
  let cropFactorY = 1;
  if (design?.prep?.cropMargins) {
    const cm = design.prep.cropMargins;
    cropFactorX = Math.max(0.1, 1 - (cm.left || 0) - (cm.right || 0));
    cropFactorY = Math.max(0.1, 1 - (cm.top || 0) - (cm.bottom || 0));
  } else if (design?.crop && isFinitePositive(design.naturalW) && isFinitePositive(design.naturalH)) {
    cropFactorX = Math.max(0.1, Math.min(1, (Number(design.crop.w) || design.naturalW) / design.naturalW));
    cropFactorY = Math.max(0.1, Math.min(1, (Number(design.crop.h) || design.naturalH) / design.naturalH));
  }

  const rawW = Number(design?.widthCm);
  const rawL = Number(design?.lengthCm ?? design?.heightCm);
  const baseW = Math.max(DESIGN_LIMITS.MIN_DIM_CM, Number.isFinite(rawW) ? rawW : DESIGN_LIMITS.DEFAULT_UNIT_WIDTH_CM) * cropFactorX;
  const baseL = Math.max(DESIGN_LIMITS.MIN_DIM_CM, Number.isFinite(rawL) ? rawL : DESIGN_LIMITS.DEFAULT_UNIT_LENGTH_CM) * cropFactorY;

  const prepRot = Number(design?.prep?.rotationDeg ?? design?.rotationDeg) || 0;
  const orientRot = Number(design?.orientationDeg) || 0;
  const totalRot = ((prepRot + orientRot) % 360 + 360) % 360;
  const effectiveRotationDeg =
    totalRot === 90 ? 90 : totalRot === 180 ? 180 : totalRot === 270 ? 270 : 0;
  const axesSwapped = effectiveRotationDeg === 90 || effectiveRotationDeg === 270;

  return {
    widthCm: cleanGeom(axesSwapped ? baseL : baseW),
    lengthCm: cleanGeom(axesSwapped ? baseW : baseL),
    heightCm: cleanGeom(axesSwapped ? baseW : baseL),
    axesSwapped,
    cropFactorX: cleanGeom(cropFactorX),
    cropFactorY: cleanGeom(cropFactorY),
    effectiveRotationDeg
  };
}

/**
 * Exact floating-point repeat count across a physical span (never snapped to an integer).
 */
export function computeUnitsAcrossSpan(spanCm, unitCm) {
  if (!isFinitePositive(spanCm) || !isFinitePositive(unitCm)) {
    return {
      spanCm: Math.max(0, Number.isFinite(spanCm) ? spanCm : 0),
      unitCm: Math.max(0, Number.isFinite(unitCm) ? unitCm : 0),
      exactUnits: 0,
      fullUnits: 0,
      remainderRatio: 0,
      remainderCm: 0
    };
  }
  const exactRaw = spanCm / unitCm;
  // Eliminate IEEE-754 noise like 4.999999999999999
  const snappedNearInt = Math.abs(exactRaw - Math.round(exactRaw)) < 1e-9 ? Math.round(exactRaw) : exactRaw;
  const fullUnits = Math.floor(snappedNearInt + 1e-9);
  const remainderRatio = cleanGeom(Math.max(0, snappedNearInt - fullUnits));
  const remainderCm = cleanGeom(remainderRatio * unitCm);
  return {
    spanCm: cleanGeom(spanCm),
    unitCm: cleanGeom(unitCm),
    exactUnits: cleanGeom(snappedNearInt),
    fullUnits,
    remainderRatio,
    remainderCm
  };
}

/**
 * Solves an 8x8 linear system (Gaussian elimination with partial pivoting)
 * returning a 3x3 row-major projective homography matrix H mapping src -> dst.
 */
export function computeHomography(src, dst) {
  if (!Array.isArray(src) || !Array.isArray(dst) || src.length !== 4 || dst.length !== 4) return null;
  const A = [];
  const b = [];

  for (let i = 0; i < 4; i++) {
    const { x: xs, y: ys } = src[i];
    const { x: xd, y: yd } = dst[i];
    if (![xs, ys, xd, yd].every(Number.isFinite)) return null;
    A.push([xs, ys, 1, 0, 0, 0, -xd * xs, -xd * ys]);
    b.push(xd);
    A.push([0, 0, 0, xs, ys, 1, -yd * xs, -yd * ys]);
    b.push(yd);
  }

  const n = 8;
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(A[row][col]) > Math.abs(A[pivot][col])) {
        pivot = row;
      }
    }
    if (Math.abs(A[pivot][col]) < 1e-10) return null;

    if (pivot !== col) {
      [A[col], A[pivot]] = [A[pivot], A[col]];
      [b[col], b[pivot]] = [b[pivot], b[col]];
    }

    const pivotVal = A[col][col];
    for (let row = col + 1; row < n; row++) {
      const factor = A[row][col] / pivotVal;
      for (let k = col; k < n; k++) {
        A[row][k] -= factor * A[col][k];
      }
      b[row] -= factor * b[col];
    }
  }

  const h = new Array(8).fill(0);
  for (let row = n - 1; row >= 0; row--) {
    let sum = b[row];
    for (let k = row + 1; k < n; k++) {
      sum -= A[row][k] * h[k];
    }
    h[row] = sum / A[row][row];
  }

  return [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1];
}

export function applyHomography(H, p) {
  const denom = H[6] * p.x + H[7] * p.y + H[8];
  if (Math.abs(denom) < 1e-9) return { x: 0, y: 0 };
  return {
    x: (H[0] * p.x + H[1] * p.y + H[2]) / denom,
    y: (H[3] * p.x + H[4] * p.y + H[5]) / denom
  };
}

/**
 * Pure projective warp with normalized [0..1] quad (TL, TR, BR, BL),
 * srcW-1 / srcH-1 endpoint convention, and full RGBA bilinear interpolation.
 */
export function warpRgbaProjective(
  srcRgba,
  srcW,
  srcH,
  dstW,
  dstH,
  quadNorm,
  cropMargins = DEFAULT_CROP_MARGINS
) {
  if (!srcRgba || srcW < 2 || srcH < 2 || dstW < 2 || dstH < 2) return null;
  if (!Array.isArray(quadNorm) || quadNorm.length !== 4) return null;
  if (!isQuadConvex(quadNorm)) return null;

  const left = Math.max(0, Math.min(0.45, Number(cropMargins?.left) || 0));
  const right = Math.max(0, Math.min(0.45, Number(cropMargins?.right) || 0));
  const top = Math.max(0, Math.min(0.45, Number(cropMargins?.top) || 0));
  const bottom = Math.max(0, Math.min(0.45, Number(cropMargins?.bottom) || 0));

  const dstUvCorners = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 1, y: 1 },
    { x: 0, y: 1 }
  ];
  const srcQuadPx = quadNorm.map(q => ({
    x: q.x * (srcW - 1),
    y: q.y * (srcH - 1)
  }));

  const HuvToSrc = computeHomography(dstUvCorners, srcQuadPx);
  if (!HuvToSrc) return null;

  const out = new Uint8ClampedArray(dstW * dstH * 4);
  const uSpan = Math.max(0.05, 1 - left - right);
  const vSpan = Math.max(0.05, 1 - top - bottom);

  for (let y = 0; y < dstH; y++) {
    const v = top + (y / Math.max(1, dstH - 1)) * vSpan;
    for (let x = 0; x < dstW; x++) {
      const u = left + (x / Math.max(1, dstW - 1)) * uSpan;
      const sp = applyHomography(HuvToSrc, { x: u, y: v });
      const sx = Math.max(0, Math.min(srcW - 1.001, sp.x));
      const sy = Math.max(0, Math.min(srcH - 1.001, sp.y));

      const x0 = Math.floor(sx);
      const y0 = Math.floor(sy);
      const x1 = Math.min(srcW - 1, x0 + 1);
      const y1 = Math.min(srcH - 1, y0 + 1);
      const fx = sx - x0;
      const fy = sy - y0;

      const i00 = (y0 * srcW + x0) * 4;
      const i10 = (y0 * srcW + x1) * 4;
      const i01 = (y1 * srcW + x0) * 4;
      const i11 = (y1 * srcW + x1) * 4;

      const w00 = (1 - fx) * (1 - fy);
      const w10 = fx * (1 - fy);
      const w01 = (1 - fx) * fy;
      const w11 = fx * fy;

      const oIdx = (y * dstW + x) * 4;
      out[oIdx] = Math.round(srcRgba[i00] * w00 + srcRgba[i10] * w10 + srcRgba[i01] * w01 + srcRgba[i11] * w11);
      out[oIdx + 1] = Math.round(srcRgba[i00 + 1] * w00 + srcRgba[i10 + 1] * w10 + srcRgba[i01 + 1] * w01 + srcRgba[i11 + 1] * w11);
      out[oIdx + 2] = Math.round(srcRgba[i00 + 2] * w00 + srcRgba[i10 + 2] * w10 + srcRgba[i01 + 2] * w01 + srcRgba[i11 + 2] * w11);
      out[oIdx + 3] = Math.round(srcRgba[i00 + 3] * w00 + srcRgba[i10 + 3] * w10 + srcRgba[i01 + 3] * w01 + srcRgba[i11 + 3] * w11);
    }
  }

  return out;
}

/**
 * Fast-path GPU drawImage for identity quad; capped bilinear CPU homography warp otherwise.
 */
export function rectifyImageToCanvas(img, quadNorm, cropMargins, targetSize) {
  const sw = img?.naturalWidth || img?.width || 0;
  const sh = img?.naturalHeight || img?.height || 0;
  if (sw < 2 || sh < 2) return null;

  const isIdentityQuad =
    !quadNorm ||
    (Math.abs(quadNorm[0].x) < 1e-3 &&
      Math.abs(quadNorm[0].y) < 1e-3 &&
      Math.abs(quadNorm[1].x - 1) < 1e-3 &&
      Math.abs(quadNorm[1].y) < 1e-3 &&
      Math.abs(quadNorm[2].x - 1) < 1e-3 &&
      Math.abs(quadNorm[2].y - 1) < 1e-3 &&
      Math.abs(quadNorm[3].x) < 1e-3 &&
      Math.abs(quadNorm[3].y - 1) < 1e-3);

  const left = cropMargins?.left ?? 0;
  const right = cropMargins?.right ?? 0;
  const top = cropMargins?.top ?? 0;
  const bottom = cropMargins?.bottom ?? 0;
  const hasMargins = left > 1e-3 || right > 1e-3 || top > 1e-3 || bottom > 1e-3;

  if (isIdentityQuad) {
    const sx = Math.round(left * sw);
    const sy = Math.round(top * sh);
    const cw = Math.max(2, Math.round((1 - left - right) * sw));
    const ch = Math.max(2, Math.round((1 - top - bottom) * sh));
    const maxDim = 1024;
    const scale = Math.min(1, maxDim / Math.max(cw, ch));
    const outW = targetSize?.width ?? Math.max(16, Math.round(cw * scale));
    const outH = targetSize?.height ?? Math.max(16, Math.round(ch * scale));
    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, sx, sy, cw, ch, 0, 0, outW, outH);
    return canvas;
  }

  if (!isQuadConvex(quadNorm)) return null;

  const sampleMax = 900;
  const sampleScale = Math.min(1, sampleMax / Math.max(sw, sh));
  const wIn = Math.max(16, Math.round(sw * sampleScale));
  const hIn = Math.max(16, Math.round(sh * sampleScale));

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = wIn;
  srcCanvas.height = hIn;
  const srcCtx = srcCanvas.getContext('2d');
  if (!srcCtx) return null;
  srcCtx.drawImage(img, 0, 0, wIn, hIn);
  const srcData = srcCtx.getImageData(0, 0, wIn, hIn).data;

  const q = quadNorm;
  const topW = Math.hypot((q[1].x - q[0].x) * sw, (q[1].y - q[0].y) * sh);
  const botW = Math.hypot((q[2].x - q[3].x) * sw, (q[2].y - q[3].y) * sh);
  const leftH = Math.hypot((q[3].x - q[0].x) * sw, (q[3].y - q[0].y) * sh);
  const rightH = Math.hypot((q[2].x - q[1].x) * sw, (q[2].y - q[1].y) * sh);
  const estW = Math.max(64, (topW + botW) / 2);
  const estH = Math.max(64, (leftH + rightH) / 2);
  const outScale = Math.min(1, 768 / Math.max(estW, estH));
  const outW = targetSize?.width ?? Math.max(32, Math.round(estW * (hasMargins ? 1 - left - right : 1) * outScale));
  const outH = targetSize?.height ?? Math.max(32, Math.round(estH * (hasMargins ? 1 - top - bottom : 1) * outScale));

  const warped = warpRgbaProjective(srcData, wIn, hIn, outW, outH, q, cropMargins ?? DEFAULT_CROP_MARGINS);
  if (!warped) return null;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) return null;
  const imgData = new ImageData(new Uint8ClampedArray(warped), outW, outH);
  outCtx.putImageData(imgData, 0, 0);
  return outCanvas;
}

/* =========================================================
   Image Input & Backup Policy (PNG / JPEG / WebP subset)
   ========================================================= */

export const MAX_IMAGE_RAW_BYTES = 8 * 1024 * 1024; // 8 MiB
export const MAX_IMAGE_DATA_URL_HEADER_BYTES = 256;
export const MAX_IMAGE_DIMENSION = 6000;
export const MAX_BACKUP_BYTES = 45 * 1024 * 1024; // 45 MiB UTF-8 JSON

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp'
];

export const ALPHA_CAPABLE_MIME_TYPES = [
  'image/png',
  'image/webp'
];

export function getMaxDataUrlLength(maxRawBytes = MAX_IMAGE_RAW_BYTES) {
  const safeBytes = Math.max(0, Math.ceil(maxRawBytes));
  return Math.ceil(safeBytes / 3) * 4 + MAX_IMAGE_DATA_URL_HEADER_BYTES;
}

export const MAX_IMAGE_DATA_URL_LENGTH = getMaxDataUrlLength(MAX_IMAGE_RAW_BYTES);

export function estimateUtf8Bytes(text) {
  let bytes = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code < 0x80) {
      bytes += 1;
    } else if (code < 0x800) {
      bytes += 2;
    } else if (code >= 0xd800 && code <= 0xdbff) {
      if (i + 1 < text.length) {
        const next = text.charCodeAt(i + 1);
        if (next >= 0xdc00 && next <= 0xdfff) {
          bytes += 4;
          i++;
          continue;
        }
      }
      bytes += 3;
    } else {
      bytes += 3;
    }
  }
  return bytes;
}

const LOCAL_ASSET_REGEX = /^\/assets\/[a-zA-Z0-9._\-\/]+\.(png|jpe?g|webp)$/i;
const LOCAL_ALPHA_ASSET_REGEX = /^\/assets\/[a-zA-Z0-9._\-\/]+\.(png|webp)$/i;
const DATA_URL_BASE64_REGEX = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/]+={0,2})$/;
const DATA_URL_ALPHA_BASE64_REGEX = /^data:image\/(png|webp);base64,([A-Za-z0-9+/]+={0,2})$/;

export function isAllowedImageSource(src, options = {}) {
  if (typeof src !== 'string') return false;
  if (src === '') return Boolean(options.allowEmpty);

  const maxLen = options.maxDataUrlLength ?? MAX_IMAGE_DATA_URL_LENGTH;
  if (src.length > maxLen) return false;
  if (/[\s\x00-\x1f\x7f]/.test(src)) return false;

  if (src.startsWith('/assets/')) {
    if (src.includes('..') || src.includes('\\') || src.includes('//') || src.includes('?') || src.includes('#')) {
      return false;
    }
    return options.requireAlphaCapable ? LOCAL_ALPHA_ASSET_REGEX.test(src) : LOCAL_ASSET_REGEX.test(src);
  }

  if (src.startsWith('data:image/')) {
    const match = (options.requireAlphaCapable ? DATA_URL_ALPHA_BASE64_REGEX : DATA_URL_BASE64_REGEX).exec(src);
    if (!match) return false;
    const payload = match[2];
    if (!payload || payload.length % 4 !== 0) return false;
    return true;
  }

  return false;
}

const ALLOWED_IMAGE_TYPES_SET = new Set(ALLOWED_IMAGE_MIME_TYPES);
const ALPHA_CAPABLE_TYPES_SET = new Set(ALPHA_CAPABLE_MIME_TYPES);

export async function validateAndReadImageFile(file, options = {}) {
  const maxBytes = options.maxBytes ?? MAX_IMAGE_RAW_BYTES;
  const maxDataUrlLen = getMaxDataUrlLength(maxBytes);

  if (!file || !ALLOWED_IMAGE_TYPES_SET.has(file.type)) {
    return {
      ok: false,
      error: `صيغة الملف غير مدعومة (${file?.type || 'غير معروفة'}). الصيغ المسموحة: PNG, JPEG, WebP.`
    };
  }
  if (options.requireAlphaCapable && !ALPHA_CAPABLE_TYPES_SET.has(file.type)) {
    return {
      ok: false,
      error: 'هذا العنصر يتطلب صورة بخلفية شفافة (PNG أو WebP).'
    };
  }
  if (file.size === 0) {
    return { ok: false, error: 'الملف المرفوع فارغ (0 بايت).' };
  }
  if (file.size > maxBytes) {
    return {
      ok: false,
      error: `حجم الصورة (${(file.size / 1024 / 1024).toFixed(1)} MB) يتجاوز الحد الأقصى (${(maxBytes / 1024 / 1024).toFixed(0)} MB).`
    };
  }

  const dataUrl = await new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });

  if (
    !dataUrl ||
    !isAllowedImageSource(dataUrl, {
      allowEmpty: false,
      requireAlphaCapable: options.requireAlphaCapable,
      maxDataUrlLength: maxDataUrlLen
    })
  ) {
    return {
      ok: false,
      error: 'بيانات الصورة الناتجة بعد ترميز Base64 غير صالحة أو تتجاوز الحد المسموح.'
    };
  }

  const decoded = await new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });

  if (!decoded || decoded.w <= 0 || decoded.h <= 0) {
    return { ok: false, error: 'الملف المرفوع تالف أو لا يحتوي على بيانات صورة قابلة للفك.' };
  }
  if (decoded.w > MAX_IMAGE_DIMENSION || decoded.h > MAX_IMAGE_DIMENSION) {
    return {
      ok: false,
      error: `أبعاد الصورة (${decoded.w}×${decoded.h}) تتجاوز الحد الأقصى (${MAX_IMAGE_DIMENSION}px).`
    };
  }

  return {
    ok: true,
    dataUrl,
    width: decoded.w,
    height: decoded.h
  };
}

