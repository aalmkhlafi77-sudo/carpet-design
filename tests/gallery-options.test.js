import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeGallerySettings,floorUvRepeat,resolveGalleryExportDimensions,galleryCameraSpec,CAMERA_PRESETS,clampGalleryLighting} from '../public/engines/galleryOptions.js';
import {computeGalleryRowLayout} from '../public/engines/rollGalleryMath.js';
const roll={heightM:4,diameterCm:40,repeatWidthCm:80,repeatLengthCm:40,aspectLocked:false};
test('legacy project defaults to carpeted floor without dropping roll settings',()=>{
 const g=normalizeGallerySettings({rolls:[roll],floorMode:'unknown',spacingCm:-1,customCamera:{position:[NaN,0,0]}});
 assert.equal(g.floorMode,'full');assert.equal(g.spacingCm,0);assert.equal(g.customCamera,null);assert.equal(g.rolls[0],roll);
});
test('selected roll floor uses physical repeat and 90 degree axis swap',()=>{
 const a=floorUvRepeat(roll,4,8), b=floorUvRepeat(roll,4,8,90);
 assert.equal(a.repeatX,5);assert.equal(a.repeatY,20);assert.equal(b.repeatX,10);assert.equal(b.repeatY,10);
});
test('HD / 4K and portrait sizes',()=>{
 assert.deepEqual(resolveGalleryExportDimensions(1920,16/9),{width:1920,height:1080});
 assert.deepEqual(resolveGalleryExportDimensions(3840,9/16),{width:2160,height:3840});
});
test('all gallery camera presets are finite',()=>{
 const rolls=[roll,roll,roll],layout=computeGalleryRowLayout(rolls,2,34,16/9);
 for(const [viewPreset] of CAMERA_PRESETS){
  const spec=galleryCameraSpec(normalizeGallerySettings({viewPreset}),layout,rolls,1);
  assert.ok([...spec.position,...spec.target,spec.fov].every(Number.isFinite),viewPreset);
 }
});
test('lighting limits and accurate mode',()=>{
 const s=clampGalleryLighting({displayMode:'accurate',temperatureK:99999});
 assert.equal(s.temperatureK,7500);assert.equal(s.preserveOriginalColor,true);assert.equal(s.directIntensity,0);
});
