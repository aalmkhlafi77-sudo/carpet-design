/**
 * ROKA Roll Gallery Engine & Math
 * Exact parity with ROKA-Carpet-Design-Studio @ c1ab494:
 * - rollGalleryMath.ts (GALLERY_LIMITS, UV metrics, repeat/orientation updates, row layout)
 * - colorFidelity.ts (Kelvin tint, linear sRGB, CIEDE2000)
 * - pileSimulationEngine.ts (physical weave frequency & seamless tileable microtexture)
 * - RollGalleryCanvas3D.tsx (applyContrastAndSharpen preprocessing)
 */

export const GALLERY_LIMITS = {
  MIN_ROLLS: 1,
  MAX_ROLLS: 16,
  MIN_HEIGHT_M: 1,
  MAX_HEIGHT_M: 8,
  MIN_DIAMETER_CM: 16,
  MAX_DIAMETER_CM: 120,
  MIN_SPACING_CM: 0,
  MAX_SPACING_CM: 150,
  MIN_REPEAT_CM: 10,
  MAX_REPEAT_CM: 800,
  MIN_REPEAT_COUNT: 0.25,
  MAX_REPEAT_COUNT: 32,
  MIN_SIDE_DECOR_COUNT: 0,
  MAX_SIDE_DECOR_COUNT: 5
};

export function round2Gallery(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function clampNumber(v, min, max, fallback = min) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function normalizeCropRect(rect) {
  if (!rect) return { x: 0, y: 0, width: 1, height: 1 };
  const x = clampNumber(rect.x, 0, 0.95, 0);
  const y = clampNumber(rect.y, 0, 0.95, 0);
  const width = clampNumber(rect.width, 0.05, 1 - x, 1 - x);
  const height = clampNumber(rect.height, 0.05, 1 - y, 1 - y);
  return {
    x: Math.round(x * 10000) / 10000,
    y: Math.round(y * 10000) / 10000,
    width: Math.round(width * 10000) / 10000,
    height: Math.round(height * 10000) / 10000
  };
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
  const normalizedOrient = orientationDeg === 90 ? 90 : orientationDeg === 180 ? 180 : orientationDeg === 270 ? 270 : 0;
  const isRotated90 = normalizedOrient === 90 || normalizedOrient === 270;

  // When rotated 90° or 270°, physical X/Y repeat dimensions swap cleanly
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
    verticalRepeats = heightM / effectiveRepeatLengthM;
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
    repeatLengthCmDisplay: round2Gallery(effectiveRepeatLengthM * 100),
    repeatWidthCmDisplay: round2Gallery(effectiveRepeatWidthM * 100),
    orientationDeg: normalizedOrient,
    isRotated90
  };
}

export function applyRollRepeatUpdate(roll, patch) {
  const nextHeightM = clampNumber(
    patch.heightM ?? roll.heightM,
    GALLERY_LIMITS.MIN_HEIGHT_M,
    GALLERY_LIMITS.MAX_HEIGHT_M,
    4.0
  );
  const nextLocked = patch.aspectLocked ?? (roll.aspectLocked !== false);
  const nextMode = patch.scaleMode ?? (roll.scaleMode === 'repeat_count' ? 'repeat_count' : 'physical');
  const isRotated90 = roll.orientationDeg === 90 || roll.orientationDeg === 270;
  const baseRatio = Math.max(0.05, (Number(roll.repeatWidthCm) || 80) / Math.max(1, Number(roll.repeatLengthCm) || 40));
  const rotatedRatio = isRotated90 ? 1 / baseRatio : baseRatio;

  let repeatWidthCm = Number(roll.repeatWidthCm) || 80;
  let repeatLengthCm = Number(roll.repeatLengthCm) || 40;
  let repeatCountVertical = Number(roll.repeatCountVertical) || 4;

  if (patch.repeatCountVertical !== undefined) {
    repeatCountVertical = clampNumber(
      patch.repeatCountVertical,
      GALLERY_LIMITS.MIN_REPEAT_COUNT,
      GALLERY_LIMITS.MAX_REPEAT_COUNT,
      4
    );
    const physLcm = (nextHeightM / repeatCountVertical) * 100;
    const physWcm = nextLocked
      ? physLcm * rotatedRatio
      : isRotated90
        ? repeatLengthCm
        : repeatWidthCm;
    repeatWidthCm = isRotated90 ? physLcm : physWcm;
    repeatLengthCm = isRotated90 ? physWcm : physLcm;
  } else if (patch.repeatLengthCm !== undefined) {
    repeatLengthCm = clampNumber(patch.repeatLengthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM, 40);
    if (nextLocked) {
      repeatWidthCm = clampNumber(repeatLengthCm * baseRatio, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM, 80);
    }
    const physLcm = isRotated90 ? repeatWidthCm : repeatLengthCm;
    repeatCountVertical = nextHeightM / (physLcm / 100);
  } else if (patch.repeatWidthCm !== undefined) {
    repeatWidthCm = clampNumber(patch.repeatWidthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM, 80);
    if (nextLocked) {
      repeatLengthCm = clampNumber(repeatWidthCm / baseRatio, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM, 40);
    }
    const physLcm = isRotated90 ? repeatWidthCm : repeatLengthCm;
    repeatCountVertical = nextHeightM / (physLcm / 100);
  } else if (patch.heightM !== undefined) {
    if (nextMode === 'repeat_count') {
      const physLcm = (nextHeightM / Math.max(0.25, repeatCountVertical)) * 100;
      const physWcm = nextLocked
        ? physLcm * rotatedRatio
        : isRotated90
          ? repeatLengthCm
          : repeatWidthCm;
      repeatWidthCm = isRotated90 ? physLcm : physWcm;
      repeatLengthCm = isRotated90 ? physWcm : physLcm;
    } else {
      const physLcm = isRotated90 ? repeatWidthCm : repeatLengthCm;
      repeatCountVertical = nextHeightM / Math.max(0.1, physLcm / 100);
    }
  }

  return {
    ...roll,
    heightM: round2Gallery(nextHeightM),
    fabricWidthCm: round2Gallery(nextHeightM * 100),
    scaleMode: nextMode,
    aspectLocked: nextLocked,
    repeatWidthCm: round2Gallery(clampNumber(repeatWidthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM, 80)),
    repeatLengthCm: round2Gallery(clampNumber(repeatLengthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM, 40)),
    repeatCountVertical: round2Gallery(
      clampNumber(repeatCountVertical, GALLERY_LIMITS.MIN_REPEAT_COUNT, GALLERY_LIMITS.MAX_REPEAT_COUNT, 4)
    )
  };
}

export function applyRollOrientationUpdate(roll, nextOrientation) {
  const norm = ((Number(nextOrientation) || 0) % 360 + 360) % 360;
  const orient = norm === 90 ? 90 : norm === 180 ? 180 : norm === 270 ? 270 : 0;
  const isNext90 = orient === 90 || orient === 270;
  const physLcm = isNext90 ? (Number(roll.repeatWidthCm) || 80) : (Number(roll.repeatLengthCm) || 40);
  const nextCount = clampNumber(
    (Number(roll.heightM) || 4.0) / Math.max(0.1, physLcm / 100),
    GALLERY_LIMITS.MIN_REPEAT_COUNT,
    GALLERY_LIMITS.MAX_REPEAT_COUNT,
    4
  );
  return {
    ...roll,
    orientationDeg: orient,
    repeatCountVertical: round2Gallery(nextCount)
  };
}

/**
 * Computes physical showroom horizontal placement & camera framing for 1..16 rolls
 * using each roll's true diameterCm and heightM so rolls never overlap or distort.
 */
export function computeGalleryRowLayout(rolls, spacingCm = 28, fovDeg = 34, aspect = 16 / 9) {
  if (!Array.isArray(rolls) || rolls.length === 0) {
    return {
      positionsX: [],
      diametersM: [],
      heightsM: [],
      totalSpanM: 4,
      maxHeightM: 4,
      maxDiameterM: 0.5,
      cameraDistance: 8,
      cameraTargetY: 2
    };
  }

  const gapM = clampNumber(spacingCm, GALLERY_LIMITS.MIN_SPACING_CM, GALLERY_LIMITS.MAX_SPACING_CM, 28) / 100;
  const diametersM = rolls.map(
    r => clampNumber(r.diameterCm, GALLERY_LIMITS.MIN_DIAMETER_CM, GALLERY_LIMITS.MAX_DIAMETER_CM, 40) / 100
  );
  const heightsM = rolls.map(
    r => clampNumber(r.heightM ?? ((r.fabricWidthCm ?? 400) / 100), GALLERY_LIMITS.MIN_HEIGHT_M, GALLERY_LIMITS.MAX_HEIGHT_M, 4.0)
  );
  const maxHeightM = Math.max(...heightsM);
  const maxDiameterM = Math.max(...diametersM);

  const rawWidth = diametersM.reduce((s, d) => s + d, 0) + gapM * Math.max(0, rolls.length - 1);
  let cursor = -rawWidth / 2;
  const positionsX = diametersM.map(d => {
    const cx = cursor + d / 2;
    cursor += d + gapM;
    return cx;
  });

  const vFovRad = (fovDeg * Math.PI) / 180;
  const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * Math.max(0.5, aspect));
  const paddedHeight = maxHeightM * 1.36 + 0.56;
  const paddedWidth = Math.max(rawWidth + 0.95, 3.2);
  const distV = paddedHeight / (2 * Math.tan(vFovRad / 2));
  const distH = paddedWidth / (2 * Math.tan(hFovRad / 2));
  const cameraDistance = Math.max(distV, distH) * 1.02;

  return {
    positionsX,
    diametersM,
    heightsM,
    totalSpanM: rawWidth,
    maxHeightM,
    maxDiameterM,
    cameraDistance,
    cameraTargetY: maxHeightM * 0.52 + 0.14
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
  const clampedH = clampNumber(heightM, GALLERY_LIMITS.MIN_HEIGHT_M, GALLERY_LIMITS.MAX_HEIGHT_M, 4.0);
  return {
    id,
    name,
    source: isCustomUpload ? 'custom' : 'roll',
    isCustomUpload,
    customDataUrl,
    customSku: isCustomUpload ? sanitizeCustomRollSku(customSku) : String(customSku || '').trim(),
    targetZoneId: targetZoneId || null,
    zoneOverrides,
    heightM: clampedH,
    fabricWidthCm: clampedH * 100,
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

/* =========================================================
   ROKA Color Fidelity (verbatim from colorFidelity.ts)
   ========================================================= */

export function kelvinToRgbTint(kelvin) {
  const k = Math.max(3000, Math.min(7500, kelvin)) / 100;
  let r;
  let g;
  let b;

  if (k <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(k) - 161.1195681661;
    b = k <= 19 ? 0 : 138.5177312231 * Math.log(k - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(k - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(k - 60, -0.0755148492);
    b = 255;
  }

  const clamp01 = v => Math.max(0, Math.min(1, v / 255));
  const rawR = clamp01(r);
  const rawG = clamp01(g);
  const rawB = clamp01(b);
  const blend = 0.55;
  return [
    Math.round((1 + (rawR - 1) * blend) * 255),
    Math.round((1 + (rawG - 1) * blend) * 255),
    Math.round((1 + (rawB - 1) * blend) * 255)
  ];
}

export function srgbChannelToLinear(c255) {
  const s = Math.max(0, Math.min(1, c255 / 255));
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function linearChannelToSrgb(lin) {
  const c = Math.max(0, Math.min(1, lin));
  const s = c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  return Math.round(s * 255);
}

export function rgbToXyz(rgb) {
  const r = srgbChannelToLinear(rgb[0]);
  const g = srgbChannelToLinear(rgb[1]);
  const b = srgbChannelToLinear(rgb[2]);
  return [
    (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) * 100,
    (0.2126729 * r + 0.7151522 * g + 0.0721750 * b) * 100,
    (0.0193339 * r + 0.1191920 * g + 0.9503041 * b) * 100
  ];
}

export function xyzToLab(xyz) {
  const xn = 95.047;
  const yn = 100.0;
  const zn = 108.883;
  const f = t => t > 0.008856451679035631 ? Math.cbrt(t) : t * 7.787037037037037 + 16 / 116;
  const fx = f(xyz[0] / xn);
  const fy = f(xyz[1] / yn);
  const fz = f(xyz[2] / zn);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

export function deltaE2000(rgb1, rgb2) {
  const [L1, a1, b1] = xyzToLab(rgbToXyz(rgb1));
  const [L2, a2, b2] = xyzToLab(rgbToXyz(rgb2));

  const deg2rad = Math.PI / 180;
  const rad2deg = 180 / Math.PI;
  const C1 = Math.hypot(a1, b1);
  const C2 = Math.hypot(a2, b2);
  const Cbar = (C1 + C2) / 2;
  const Cbar7 = Math.pow(Cbar, 7);
  const G = 0.5 * (1 - Math.sqrt(Cbar7 / (Cbar7 + Math.pow(25, 7))));

  const a1p = (1 + G) * a1;
  const a2p = (1 + G) * a2;
  const C1p = Math.hypot(a1p, b1);
  const C2p = Math.hypot(a2p, b2);

  const hueDeg = (ap, b) => {
    if (ap === 0 && b === 0) return 0;
    const h = Math.atan2(b, ap) * rad2deg;
    return h >= 0 ? h : h + 360;
  };
  const h1p = hueDeg(a1p, b1);
  const h2p = hueDeg(a2p, b2);

  const dLp = L2 - L1;
  const dCp = C2p - C1p;

  let dhp = 0;
  if (C1p * C2p !== 0) {
    const diff = h2p - h1p;
    if (Math.abs(diff) <= 180) dhp = diff;
    else if (diff > 180) dhp = diff - 360;
    else dhp = diff + 360;
  }
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin((dhp / 2) * deg2rad);

  const Lbarp = (L1 + L2) / 2;
  const Cbarp = (C1p + C2p) / 2;

  let Hbarp = h1p + h2p;
  if (C1p * C2p === 0) Hbarp = h1p + h2p;
  else if (Math.abs(h1p - h2p) <= 180) Hbarp = (h1p + h2p) / 2;
  else if (h1p + h2p < 360) Hbarp = (h1p + h2p + 360) / 2;
  else Hbarp = (h1p + h2p - 360) / 2;

  const T =
    1 -
    0.17 * Math.cos((Hbarp - 30) * deg2rad) +
    0.24 * Math.cos(2 * Hbarp * deg2rad) +
    0.32 * Math.cos((3 * Hbarp + 6) * deg2rad) -
    0.2 * Math.cos((4 * Hbarp - 63) * deg2rad);

  const dTheta = 30 * Math.exp(-Math.pow((Hbarp - 275) / 25, 2));
  const Cbarp7 = Math.pow(Cbarp, 7);
  const RC = 2 * Math.sqrt(Cbarp7 / (Cbarp7 + Math.pow(25, 7)));
  const Lm50Sq = Math.pow(Lbarp - 50, 2);
  const SL = 1 + (0.015 * Lm50Sq) / Math.sqrt(20 + Lm50Sq);
  const SC = 1 + 0.045 * Cbarp;
  const SH = 1 + 0.015 * Cbarp * T;
  const RT = -Math.sin(2 * dTheta * deg2rad) * RC;

  const tL = dLp / SL;
  const tC = dCp / SC;
  const tH = dHp / SH;

  const dE = Math.sqrt(Math.max(0, tL * tL + tC * tC + tH * tH + RT * tC * tH));
  return Math.round(dE * 100) / 100;
}

/* =========================================================
   ROKA Pile Simulation (verbatim from pileSimulationEngine.ts)
   ========================================================= */

export function computePhysicalWeaveFrequency(pileType = 'cut_pile', detailDensity = 1.0) {
  const d = clampNumber(detailDensity, 0.4, 2.5, 1.0);
  const baseCyclesPerM = pileType === 'loop_pile' ? 112 : pileType === 'flatweave' ? 96 : 140;
  const cyclesPerMeterX = baseCyclesPerM * d;
  const cyclesPerMeterY =
    pileType === 'flatweave' ? baseCyclesPerM * d : pileType === 'loop_pile' ? baseCyclesPerM * d * 0.92 : baseCyclesPerM * d;
  const knotsPerTile = 16;
  const microTileSpanM = knotsPerTile / cyclesPerMeterX;
  const grainAmplitude = pileType === 'loop_pile' ? 0.14 : pileType === 'flatweave' ? 0.16 : 0.11;
  return {
    pileType,
    cyclesPerMeterX,
    cyclesPerMeterY,
    microTileSpanM,
    grainAmplitude
  };
}

function tileHash2D(x, y, period, seed) {
  const wx = ((x % period) + period) % period;
  const wy = ((y % period) + period) % period;
  let h = (wx * 374761393 + wy * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

export function buildPileWeaveTileData(config = {}, sizePx = 64) {
  const pileType = config.pileType === 'loop_pile' || config.pileType === 'flatweave' ? config.pileType : 'cut_pile';
  const pileDirectionDeg = clampNumber(config.pileDirectionDeg ?? 0, 0, 360, 0);
  const roughness = clampNumber(config.roughness ?? 0.88, 0.2, 1.0, 0.88);
  const sheen = clampNumber(config.sheen ?? 0.16, 0, 1.0, 0.16);
  const variationAmt = clampNumber(config.surfaceVariation ?? 0.25, 0, 1.0, 0.25);

  const s = Math.max(16, Math.min(256, Math.round(sizePx)));
  const heightBytes = new Uint8Array(s * s);
  const shadeMultipliers = new Float32Array(s * s);

  const angleRad = (pileDirectionDeg * Math.PI) / 180;
  const dirX = Math.cos(angleRad);
  const dirY = Math.sin(angleRad);
  const roughnessDamp = 0.55 + (1 - roughness) * 0.45;
  const sheenBoost = sheen * 0.14 * roughnessDamp;

  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const idx = y * s + x;
      let hVal = 0.5;
      let shade = 1.0;

      const u = (x / s) * Math.PI * 2;
      const v = (y / s) * Math.PI * 2;
      const nFine = tileHash2D(x, y, s, 17);
      const nTuft = tileHash2D(Math.floor(x / 2), Math.floor(y / 2), Math.max(4, Math.floor(s / 2)), 53);
      const nPatch = tileHash2D(Math.floor(x / 8), Math.floor(y / 8), Math.max(2, Math.floor(s / 8)), 97);

      if (pileType === 'cut_pile') {
        const tuftGrain = nFine * 0.55 + nTuft * 0.45 - 0.5;
        const napWave = Math.sin(u * 4 * dirX + v * 4 * dirY) * 0.12;
        hVal = clampNumber(0.54 + tuftGrain * 0.46 + napWave * 0.18, 0, 1, 0.5);
        const patchDelta = (nPatch - 0.5) * 0.08 * variationAmt;
        const directionalHighlight = Math.cos(u * 2 * dirX + v * 2 * dirY) * sheenBoost;
        shade = 1.0 + tuftGrain * (0.09 + variationAmt * 0.08) + patchDelta + directionalHighlight;
      } else if (pileType === 'loop_pile') {
        const ribFreq = 8;
        const dome = Math.max(0, 0.5 + 0.35 * Math.sin(u * ribFreq) + 0.25 * Math.sin(v * ribFreq));
        const microJitter = (nFine - 0.5) * 0.16;
        hVal = clampNumber(0.28 + dome * 0.65 + microJitter, 0, 1, 0.5);
        const creviceShadow = (dome - 0.52) * (0.20 + variationAmt * 0.06);
        const loopHighlight = dome > 0.72 ? sheenBoost * 0.65 : 0;
        shade = 1.0 + creviceShadow + (nPatch - 0.5) * 0.05 * variationAmt + loopHighlight;
      } else {
        const cellFreq = 8;
        const cellX = Math.floor((x / s) * cellFreq);
        const cellY = Math.floor((y / s) * cellFreq);
        const phase = (cellX + cellY) % 2 === 0;
        const localU = ((x / s) * cellFreq) % 1;
        const localV = ((y / s) * cellFreq) % 1;
        const threadCurve = phase
          ? Math.sin(localU * Math.PI) * (0.75 + 0.25 * Math.sin(localV * Math.PI))
          : Math.sin(localV * Math.PI) * (0.75 + 0.25 * Math.sin(localU * Math.PI));
        const fiberNoise = (nFine - 0.5) * 0.1;
        hVal = clampNumber(0.24 + threadCurve * 0.68 + fiberNoise, 0, 1, 0.5);
        const weaveContrast = (threadCurve - 0.5) * (0.22 + (1 - roughness) * 0.06);
        shade = 1.0 + weaveContrast + (nTuft - 0.5) * 0.04 * variationAmt;
      }

      heightBytes[idx] = Math.round(hVal * 255);
      shadeMultipliers[idx] = clampNumber(shade, 0.72, 1.28, 1.0);
    }
  }

  return { sizePx: s, heightBytes, shadeMultipliers };
}

/**
 * Verbatim texture contrast & subtle unsharp mask from RollGalleryCanvas3D.tsx
 */
export function applyContrastAndSharpen(ctx, w, h, contrast = 1, sharpness = 0) {
  const needsContrast = Math.abs(contrast - 1) > 0.015;
  const needsSharpen = sharpness > 0.02 && w * h <= 1600 * 1600;
  if (!needsContrast && !needsSharpen) return;
  try {
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    if (needsContrast) {
      const c = contrast;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.max(0, Math.min(255, Math.round((data[i] - 128) * c + 128)));
        data[i + 1] = Math.max(0, Math.min(255, Math.round((data[i + 1] - 128) * c + 128)));
        data[i + 2] = Math.max(0, Math.min(255, Math.round((data[i + 2] - 128) * c + 128)));
      }
    }

    if (needsSharpen) {
      const copy = new Uint8ClampedArray(data);
      const amt = Math.min(0.65, sharpness * 0.45);
      const stride = w * 4;
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * stride + x * 4;
          for (let ch = 0; ch < 3; ch++) {
            const center = copy[i + ch];
            const blur =
              (copy[i - 4 + ch] +
                copy[i + 4 + ch] +
                copy[i - stride + ch] +
                copy[i + stride + ch]) *
              0.25;
            data[i + ch] = Math.max(0, Math.min(255, Math.round(center + (center - blur) * amt)));
          }
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
  } catch {
    // Ignore tainted canvas safely
  }
}
