/** Physical gallery surface adapter. u = height (top to bottom), v = length around the roll.
 * ROKA repeat conventions (rollGalleryMath.ts); existing Carpet Design zone/layer model.
 * Each gallery slot uses only its chosen design/colorway across the entire surface.
 * Base roll zones remain untouched; no inherited upper/lower borders.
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
  const selected=resolved.isCustomUpload?null:(resolved.primaryZone || resolved.zones?.find(z=>z.id===resolved.targetZoneId));
  if(!resolved.isCustomUpload && !selected?.ok) throw new Error('خامة الرول المحدد غير متاحة');
  const tile=await fetchTile(selected,uv.orientationDeg);
  if(!tile) throw new Error('تعذر تحميل خامة الرول');
  // Repeat across ALL physical height and circumference, no unrelated base-roll zones.
  // ROKA carpet display uses the complete selected texture even when it is linked to a zone.
  const bounds={x:rect.u,y:rect.v,w:rect.w,h:rect.h};
  paint(tile,bounds,uv.effectiveRepeatWidthM*100,uv.effectiveRepeatLengthM*100,
    0,0,false);
  c.resetTransform();
  return canvas;
}

/** Gallery swatch mode: ROKA plainCarpetRenderer high-pass detail and
 * cosine cross-fade of half-tile shifted samples. Opt in for plain carpet only. */
export function buildPlainCarpetTile(source, detailClarity=.75) {
  const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  const n=256, work=make(n,n), wc=work.getContext('2d',{willReadFrequently:true});
  wc.drawImage(source,0,0,n,n);
  const small=make(24,24), blur=make(n,n), bc=blur.getContext('2d',{willReadFrequently:true});
  small.getContext('2d').drawImage(work,0,0,24,24);bc.drawImage(small,0,0,n,n);
  const src=wc.getImageData(0,0,n,n).data, low=bc.getImageData(0,0,n,n).data;
  const detail=new Float32Array(n*n*3), avg=[0,0,0], mean=[0,0,0];
  for(let i=0;i<n*n;i++)for(let k=0;k<3;k++){avg[k]+=src[4*i+k];const d=src[4*i+k]-low[4*i+k];detail[3*i+k]=d;mean[k]+=d;}
  for(let k=0;k<3;k++){avg[k]/=n*n;mean[k]/=n*n;}
  const out=wc.createImageData(n,n), gain=Math.max(0,Math.min(1,detailClarity));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const x1=(x+n/2)%n,y1=(y+n/2)%n,wx=.5-.5*Math.cos(x/n*2*Math.PI),wy=.5-.5*Math.cos(y/n*2*Math.PI);
    const p=4*(y*n+x);
    for(let k=0;k<3;k++){
      const a=detail[3*(y*n+x)+k]*wx+detail[3*(y*n+x1)+k]*(1-wx);
      const b=detail[3*(y1*n+x)+k]*wx+detail[3*(y1*n+x1)+k]*(1-wx);
      out.data[p+k]=avg[k]+(a*wy+b*(1-wy)-mean[k])*gain;
    }
    out.data[p+3]=255;
  }
  wc.putImageData(out,0,0);return work;
}
