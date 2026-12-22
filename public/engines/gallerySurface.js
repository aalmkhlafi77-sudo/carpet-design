/** Physical gallery surface adapter. u = height (top to bottom), v = length around the roll.
 * ROKA repeat conventions (rollGalleryMath.ts); existing Carpet Design zone/layer model.
 * No automatic border conversion or minimum band widths.
 */
import { computeRollUvMetrics, surfacePointOnCylinder } from './rollGalleryMath.js';

export function gallerySurfaceRect(roll, uv = computeRollUvMetrics(roll)) {
  const center = surfacePointOnCylinder(0.5, 0.5, roll, uv);
  const span = uv.circumferenceM * 100;
  return { u: 0, v: center.vCm - span / 2, w: uv.heightM * 100, h: span, reverse: roll.windingSign === -1 };
}

export function mapGalleryZones(zones, baseWidthCm, heightCm) {
  const factor = heightCm / Math.max(1, Number(baseWidthCm) || heightCm);
  return [...zones].sort((a,b) => (a.layer || 0) - (b.layer || 0)).map(z => ({
    ...z, x: z.x * factor, w: z.w * factor
  }));
}

export function surfaceTextureSize(rect, maxDim) {
  const scale = maxDim / Math.max(rect.w, rect.h, 1);
  return { width: Math.max(1, Math.round(rect.h * scale)), height: Math.max(1, Math.round(rect.w * scale)) };
}

/** Paint in physical coordinates; canvas x=v, y=u, with optional reversed winding.
 * Same function for mesh texture, flat preview and gallery-linked sample crops.
 */
export async function paintGallerySurface({ resolved, uv, rect, width, height, baseWidthCm, fetchTile }) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const c = canvas.getContext('2d');
  c.fillStyle = '#282a2c'; c.fillRect(0,0,width,height);
  c.imageSmoothingQuality = 'high';
  const scaleV = width / rect.h * (rect.reverse ? -1 : 1);
  const scaleU = height / rect.w;
  c.setTransform(scaleV, 0, 0, scaleU,
    rect.reverse ? width - rect.v * scaleV : -rect.v * scaleV, -rect.u * scaleU);
  const paint = (tile, bounds, repV, repU, offsetV, offsetU, rug) => {
    if (!tile || !tile.width || !tile.height || bounds.w <= 0 || bounds.h <= 0) return;
    if (rug) {
      c.drawImage(tile,bounds.y,bounds.x,bounds.h,bounds.w);
      return;
    }
    const pattern = c.createPattern(tile,'repeat');
    if (!pattern) return;
    pattern.setTransform(new DOMMatrix().translate(offsetV,offsetU).scale(repV/tile.width,repU/tile.height));
    c.fillStyle = pattern;
    c.fillRect(bounds.y,bounds.x,bounds.h,bounds.w);
  };
  if (resolved.isCustomUpload) {
    const tile = await fetchTile(null, uv.orientationDeg);
    paint(tile, {x:rect.u,y:rect.v,w:rect.w,h:rect.h}, uv.effectiveRepeatWidthM*100,uv.effectiveRepeatLengthM*100,0,0,false);
  } else {
    const zones = mapGalleryZones(resolved.zones || [], baseWidthCm, uv.heightM*100);
    // The physical roll length repeats only for display outside the stored longitudinal range
    // (e.g. at the back seam while turning). Keep zone positions and layer ordering.
    const length = Math.max(1, resolved.lengthCm || rect.h);
    const first = Math.floor(rect.v / length), last = Math.floor((rect.v+rect.h-1e-7)/length);
    for (const z of zones) {
      if (!z.ok || z.x >= rect.u+rect.w || z.x+z.w <= rect.u) continue;
      const primary = z.id === resolved.targetZoneId;
      const angle = primary ? uv.orientationDeg : (z.rotDeg || 0);
      const tile = await fetchTile(z, angle);
      const swap = Math.abs(angle % 180) === 90;
      const repV = primary ? uv.effectiveRepeatWidthM*100 : Math.max(1,swap ? z.repeatHCm : z.repeatWCm);
      const repU = primary ? uv.effectiveRepeatLengthM*100 : Math.max(1,swap ? z.repeatWCm : z.repeatHCm);
      for (let k=first;k<=last;k++) {
        const y = z.y + k*length;
        if (y >= rect.v+rect.h || y+z.h <= rect.v) continue;
        paint(tile,{...z,y},repV,repU,
          (z.anchor==='zone' ? y : k*length)+(z.offsetY||0),
          (z.anchor==='zone' ? z.x : 0)+(z.offsetX||0),
          z.design?.type==='rug');
      }
    }
  }
  c.resetTransform();
  return canvas;
}
