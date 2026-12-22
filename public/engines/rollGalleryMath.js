/**
 * ROKA Roll Gallery Engine & Math
 * Implements Cylindrical UV Mapping, Repeat Metrics, and Identity Separation (ROKA-OI-01).
 */

export const GALLERY_LIMITS = {
  MIN_HEIGHT_M: 0.5,
  MAX_HEIGHT_M: 6.0,
  MIN_DIAMETER_CM: 15,
  MAX_DIAMETER_CM: 120,
  MIN_REPEAT_CM: 5,
  MAX_REPEAT_CM: 800,
  MIN_REPEAT_COUNT: 1,
  MAX_REPEAT_COUNT: 20,
  MAX_ROLLS: 16
};

export function clampNumber(value, min, max, fallback = min) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

/**
 * Computes exact cylindrical UV repeat metrics for a gallery roll slot.
 */
export function computeRollUvMetrics(roll) {
  const heightM = clampNumber(
    roll.heightM ?? ((roll.fabricWidthCm ?? 400) / 100),
    GALLERY_LIMITS.MIN_HEIGHT_M,
    GALLERY_LIMITS.MAX_HEIGHT_M,
    4.0
  );
  const diameterCm = clampNumber(
    roll.diameterCm,
    GALLERY_LIMITS.MIN_DIAMETER_CM,
    GALLERY_LIMITS.MAX_DIAMETER_CM,
    40
  );
  const diameterM = diameterCm / 100;
  const circumferenceM = Math.PI * diameterM;

  const baseWcm = clampNumber(
    roll.repeatWidthCm ?? 80,
    GALLERY_LIMITS.MIN_REPEAT_CM,
    GALLERY_LIMITS.MAX_REPEAT_CM,
    80
  );
  const baseLcm = clampNumber(
    roll.repeatLengthCm ?? 40,
    GALLERY_LIMITS.MIN_REPEAT_CM,
    GALLERY_LIMITS.MAX_REPEAT_CM,
    40
  );
  const orientationDeg = ((Number(roll.orientationDeg) || 0) % 360 + 360) % 360;
  const isRotated90 = orientationDeg === 90 || orientationDeg === 270;

  const physWcm = isRotated90 ? baseLcm : baseWcm;
  const physLcm = isRotated90 ? baseWcm : baseLcm;
  const rotatedAspect = physWcm / Math.max(0.001, physLcm);

  let effectiveRepeatLengthM;
  let effectiveRepeatWidthM;
  let verticalRepeats;

  if (roll.scaleMode === 'repeat_count') {
    verticalRepeats = clampNumber(
      roll.repeatCountVertical ?? 4,
      GALLERY_LIMITS.MIN_REPEAT_COUNT,
      GALLERY_LIMITS.MAX_REPEAT_COUNT,
      4
    );
    effectiveRepeatLengthM = heightM / verticalRepeats;
    effectiveRepeatWidthM = roll.aspectLocked !== false
      ? effectiveRepeatLengthM * rotatedAspect
      : physWcm / 100;
  } else {
    effectiveRepeatLengthM = physLcm / 100;
    effectiveRepeatWidthM = physWcm / 100;
    verticalRepeats = heightM / Math.max(0.001, effectiveRepeatLengthM);
  }

  const horizontalRepeats = circumferenceM / Math.max(0.001, effectiveRepeatWidthM);

  return {
    heightM,
    diameterCm,
    diameterM,
    circumferenceM,
    effectiveRepeatLengthM,
    effectiveRepeatWidthM,
    verticalRepeats,
    horizontalRepeats,
    isRotated90
  };
}

/**
 * Maps a normalized front-facing cylinder screen coordinate (x01, y01)
 * onto physical surface coordinates (uCm along roll height, vCm along circumference).
 */
export function surfacePointOnCylinder(x01, y01, roll, metrics = null) {
  const m = metrics || computeRollUvMetrics(roll);
  const x = Math.max(-1, Math.min(1, 2 * x01 - 1));
  const theta = Math.asin(x);
  const radiusCm = (m.diameterCm || 40) / 2;
  const angleRad = ((Number(roll.rotationDeg) || 0) * Math.PI) / 180;
  const sign = roll.windingSign === -1 ? -1 : 1;
  const originV = Number.isFinite(roll.surfaceOriginVCm) ? roll.surfaceOriginVCm : 0;
  const heightCm = m.heightM * 100;
  const vCm = originV + sign * radiusCm * (angleRad + theta);
  const uCm = y01 * heightCm;
  return {
    uCm,
    vCm,
    theta,
    frontNormal: Math.cos(theta),
    wrapU01: ((angleRad + theta) / (2 * Math.PI))
  };
}

/**
 * Identity Separation (ROKA-OI-01):
 * Strictly decouples display slot ID (roll.id) from designId and catalog SKU.
 * Custom uploaded rolls MUST NEVER inherit or leak default FL-* SKUs.
 */
export function resolveGalleryRollIdentity(roll, design, colorway) {
  const isCustomUpload = Boolean(roll.isCustomUpload || roll.source === 'custom');
  const rawSku = (roll.customSku || '').trim();

  let displaySku = rawSku;
  if (!displaySku && !isCustomUpload && design && colorway) {
    const candidate = `${design.code}-${colorway.code}`;
    displaySku = candidate.startsWith('FL-') ? '' : candidate;
  }

  return {
    slotId: roll.id,
    sourceKind: isCustomUpload ? 'custom_upload' : 'linked_design',
    designId: isCustomUpload ? null : (design?.id || null),
    colorwayId: isCustomUpload ? null : (colorway?.id || null),
    sku: displaySku || (isCustomUpload ? 'مخصص بدون SKU' : '—'),
    hasExplicitSku: Boolean(displaySku),
    isCustomUpload,
    leaksDefaultPrefix: isCustomUpload && /^FL-/i.test(rawSku)
  };
}

export function sanitizeCustomRollSku(inputSku) {
  const trimmed = String(inputSku || '').trim().toUpperCase();
  if (/^FL-/i.test(trimmed)) return '';
  return trimmed;
}

export function createGalleryRollSlot({
  id,
  name,
  targetZoneId,
  zoneOverrides = {},
  source = 'roll',
  customDataUrl = null,
  customSku = '',
  heightM = 4.0,
  diameterCm = 40,
  scaleMode = 'physical',
  repeatWidthCm = 80,
  repeatLengthCm = 40,
  repeatCountVertical = 6,
  aspectLocked = true,
  orientationDeg = 0,
  rotationDeg = 0,
  surfaceOriginVCm = 120,
  windingSign = 1
}) {
  const isCustomUpload = source === 'custom';
  return {
    id,
    name,
    source: isCustomUpload ? 'custom' : 'roll',
    isCustomUpload,
    customDataUrl,
    customSku: isCustomUpload ? sanitizeCustomRollSku(customSku) : String(customSku || '').trim(),
    targetZoneId: targetZoneId || null,
    zoneOverrides,
    heightM: clampNumber(heightM, GALLERY_LIMITS.MIN_HEIGHT_M, GALLERY_LIMITS.MAX_HEIGHT_M, 4.0),
    fabricWidthCm: clampNumber(heightM, GALLERY_LIMITS.MIN_HEIGHT_M, GALLERY_LIMITS.MAX_HEIGHT_M, 4.0) * 100,
    diameterCm: clampNumber(diameterCm, GALLERY_LIMITS.MIN_DIAMETER_CM, GALLERY_LIMITS.MAX_DIAMETER_CM, 40),
    scaleMode: scaleMode === 'repeat_count' ? 'repeat_count' : 'physical',
    repeatWidthCm: clampNumber(repeatWidthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM, 80),
    repeatLengthCm: clampNumber(repeatLengthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM, 40),
    repeatCountVertical: clampNumber(repeatCountVertical, GALLERY_LIMITS.MIN_REPEAT_COUNT, GALLERY_LIMITS.MAX_REPEAT_COUNT, 6),
    aspectLocked: aspectLocked !== false,
    orientationDeg: [0, 90, 180, 270].includes(Number(orientationDeg)) ? Number(orientationDeg) : 0,
    rotationDeg: clampNumber(rotationDeg, -180, 180, 0),
    surfaceOriginVCm: Math.max(0, Number(surfaceOriginVCm) || 0),
    windingSign: windingSign === -1 ? -1 : 1
  };
}
