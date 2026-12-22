import test from 'node:test';
import assert from 'node:assert/strict';
import { gallerySurfaceRect, mapGalleryZones, surfaceTextureSize } from '../public/engines/gallerySurface.js';
import { computeRollUvMetrics, computeGalleryRowLayout, surfacePointOnCylinder } from '../public/engines/rollGalleryMath.js';
const roll={heightM:4,diameterCm:48,repeatWidthCm:80,repeatLengthCm:40,rotationDeg:84,surfaceOriginVCm:120,windingSign:1};
test('physical full circumference, center and height match existing UV math',()=>{
 const uv=computeRollUvMetrics(roll), r=gallerySurfaceRect(roll,uv);
 assert.equal(r.w,400);assert.ok(Math.abs(r.h-Math.PI*48)<1e-9);
 assert.equal(r.v+r.h/2,surfacePointOnCylinder(.5,.5,roll,uv).vCm);
});
test('reversed winding preserves circumference and changes front phase',()=>{
 const a=gallerySurfaceRect(roll),b=gallerySurfaceRect({...roll,windingSign:-1});
 assert.equal(a.h,b.h);assert.equal(b.reverse,true);assert.ok(b.v<a.v);
});
test('90 degree repeat orientation swaps axes, not physical cylinder dimensions',()=>{
 const a=computeRollUvMetrics(roll),b=computeRollUvMetrics({...roll,orientationDeg:90});
 assert.equal(b.effectiveRepeatWidthM,a.effectiveRepeatLengthM);
 assert.equal(b.effectiveRepeatLengthM,a.effectiveRepeatWidthM);
 assert.equal(a.heightM,b.heightM);assert.equal(a.diameterCm,b.diameterCm);
});
test('texture atlas preserves physical aspect within one pixel',()=>{
 const r=gallerySurfaceRect(roll),s=surfaceTextureSize(r,1536);
 assert.equal(s.height,1536);assert.ok(Math.abs(s.width-r.h/r.w*s.height)<1);
});
test('explicit zones preserve layering, longitudinal bounds and proportional widths',()=>{
 const src=[{id:'b',x:100,w:20,y:500,h:30,layer:2},{id:'a',x:0,w:400,y:0,h:2500,layer:1}];
 const out=mapGalleryZones(src,400,500);
 assert.deepEqual(out.map(z=>z.id),['a','b']);assert.equal(out[0].w,500);
 assert.equal(out[1].x,125);assert.equal(out[1].w,25);assert.equal(out[1].y,500);assert.equal(out[1].h,30);
 assert.equal(src[0].x,100);
});
for(const n of [3,10,13,16])test('2cm gap with '+n+' rolls',()=>{
 const rolls=Array.from({length:n},(_,i)=>({...roll,diameterCm:16+i*4}));
 const layout=computeGalleryRowLayout(rolls,2,34,16/9);
 for(let i=1;i<n;i++){const gap=layout.positionsX[i]-layout.positionsX[i-1]-(layout.diametersM[i]+layout.diametersM[i-1])/2;assert.ok(Math.abs(gap-.02)<1e-9);}
});
