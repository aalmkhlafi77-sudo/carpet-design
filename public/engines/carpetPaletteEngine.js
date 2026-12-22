/**
 * ROKA Carpet Palette Engine
 * Perceptual OKLab Color Space + Deterministic K-Means++ (up to 8 yarn dyes)
 * with shadow-preserving recoloring (shadowPreserve).
 */

function srgbToLinear(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearToSrgb(v) {
  const clamped = Math.max(0, Math.min(1, v));
  const s = clamped <= 0.0031308
    ? clamped * 12.92
    : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  return Math.round(Math.max(0, Math.min(255, s * 255)));
}

export function hexToRgb(hex) {
  const h = (hex || '#000000').replace('#', '');
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h.padEnd(6, '0');
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
}

export function rgbToOklab(r, g, b) {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);

  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  return [
    0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
  ];
}

export function oklabToRgb(L, a, b) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const lb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

  return [linearToSrgb(lr), linearToSrgb(lg), linearToSrgb(lb)];
}

export function oklabDistSq(p, q) {
  const dL = p[0] - q[0];
  const da = p[1] - q[1];
  const db = p[2] - q[2];
  return dL * dL + da * da + db * db;
}

/**
 * Deterministic PRNG (Mulberry32) so K-Means++ yields stable palettes for identical images.
 */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Extracts up to `k` primary carpet dyes using K-Means++ inside OKLab space.
 * Returns array of { hex, rgb, lab, share }.
 */
export function extractOklabPaletteFromImageData(imageData, k = 8) {
  const data = imageData.data;
  const samples = [];
  const totalPixels = data.length / 4;
  const stride = Math.max(1, Math.floor(totalPixels / 2800));

  for (let p = 0; p < totalPixels; p += stride) {
    const i = p * 4;
    if (data[i + 3] < 128) continue;
    samples.push(rgbToOklab(data[i], data[i + 1], data[i + 2]));
  }
  if (!samples.length) return [];

  const targetK = Math.max(1, Math.min(k, samples.length));
  const rand = mulberry32(20260417);
  const centers = [];

  // K-Means++ seeding
  centers.push(samples[Math.floor(rand() * samples.length)].slice());
  const minDists = new Float64Array(samples.length);

  while (centers.length < targetK) {
    let totalWeight = 0;
    for (let i = 0; i < samples.length; i++) {
      let best = Infinity;
      for (let c = 0; c < centers.length; c++) {
        const d = oklabDistSq(samples[i], centers[c]);
        if (d < best) best = d;
      }
      minDists[i] = best;
      totalWeight += best;
    }
    if (totalWeight <= 1e-10) break;
    let r = rand() * totalWeight;
    let chosen = samples.length - 1;
    for (let i = 0; i < samples.length; i++) {
      r -= minDists[i];
      if (r <= 0) {
        chosen = i;
        break;
      }
    }
    centers.push(samples[chosen].slice());
  }

  // Lloyd refinement iterations in OKLab
  const finalK = centers.length;
  const counts = new Int32Array(finalK);
  for (let it = 0; it < 10; it++) {
    const sums = Array.from({ length: finalK }, () => [0, 0, 0]);
    counts.fill(0);
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      let best = 0;
      let bd = Infinity;
      for (let c = 0; c < finalK; c++) {
        const d = oklabDistSq(s, centers[c]);
        if (d < bd) {
          bd = d;
          best = c;
        }
      }
      sums[best][0] += s[0];
      sums[best][1] += s[1];
      sums[best][2] += s[2];
      counts[best]++;
    }
    for (let c = 0; c < finalK; c++) {
      if (counts[c] > 0) {
        centers[c][0] = sums[c][0] / counts[c];
        centers[c][1] = sums[c][1] / counts[c];
        centers[c][2] = sums[c][2] / counts[c];
      }
    }
  }

  // Sort by dominance (descending pixel share) and deduplicate near-identical colors
  const results = centers.map((lab, idx) => {
    const rgb = oklabToRgb(lab[0], lab[1], lab[2]);
    return {
      lab,
      rgb,
      hex: rgbToHex(rgb[0], rgb[1], rgb[2]),
      share: counts[idx] / Math.max(1, samples.length)
    };
  }).filter(item => item.share > 0.004)
    .sort((a, b) => b.share - a.share);

  return results;
}

/**
 * Recolors a masked region in OKLab space while preserving original pile light/shadow variations.
 * `shadowPreserve` in [0..1] controls how strongly original luminance deviations modulate the target dye.
 */
export function paintRegionOklab(input, coverage, locked, targetRgb, shadowPreserve = 0.65, baseLab = null) {
  const out = new ImageData(new Uint8ClampedArray(input.data), input.width, input.height);
  if (coverage.length !== input.width * input.height) {
    throw new Error('أبعاد القناع غير متطابقة');
  }
  const targetLab = rgbToOklab(targetRgb[0], targetRgb[1], targetRgb[2]);
  const preserve = Math.max(0, Math.min(1, Number(shadowPreserve ?? 0.65)));

  // Estimate baseline luminance of this mask if not passed
  let refL = baseLab ? baseLab[0] : 0;
  if (!baseLab) {
    let sumL = 0;
    let cnt = 0;
    for (let p = 0; p < coverage.length; p++) {
      if (coverage[p] > 127 && !locked?.[p]) {
        const i = 4 * p;
        sumL += rgbToOklab(input.data[i], input.data[i + 1], input.data[i + 2])[0];
        cnt++;
      }
    }
    refL = cnt > 0 ? sumL / cnt : targetLab[0];
  }

  for (let p = 0; p < coverage.length; p++) {
    const cov = coverage[p];
    if (!cov || locked?.[p]) continue;
    const i = 4 * p;
    if (!input.data[i + 3]) continue;

    const w = cov / 255;
    const srcLab = rgbToOklab(input.data[i], input.data[i + 1], input.data[i + 2]);
    // Perceptual luminance preservation relative to mask cluster center
    const deltaL = (srcLab[0] - refL) * preserve;
    const newL = Math.max(0.02, Math.min(0.99, targetLab[0] + deltaL));
    // Subtle chroma attenuation in deep shadows prevents clipping neon hues
    const shadowDamp = Math.max(0.55, Math.min(1.08, 1 + deltaL * 0.45));
    const recolored = oklabToRgb(newL, targetLab[1] * shadowDamp, targetLab[2] * shadowDamp);

    out.data[i] = Math.round(input.data[i] * (1 - w) + recolored[0] * w);
    out.data[i + 1] = Math.round(input.data[i + 1] * (1 - w) + recolored[1] * w);
    out.data[i + 2] = Math.round(input.data[i + 2] * (1 - w) + recolored[2] * w);
  }
  return out;
}
