/** Gallery-only settings adapted from ROKA RollGalleryPage, rollGalleryMath,
 * colorFidelity and RollGalleryCanvas3D. Keep older project JSON valid. */
import { clampNumber, computeRollUvMetrics } from './rollGalleryMath.js';
export const FLOOR_MODES=[['showroom','رخام المعرض'],['full','فرش كامل'],['front_area','مساحة أمامية'],['runner','ممر وسطي'],['unrolled','مفروش من الرول']];
export const CAMERA_PRESETS=[['angled','معرض مائل'],['front','أمامي'],['angled_right','يمين'],['angled_left','يسار'],['three_quarter','زاوية 3/4'],['closeup','رول مقرب'],['closeup_group','مجموعة مقربة'],['texture_detail','تفصيل النسيج'],['full_showroom','المعرض كامل'],['floor_carpet','الأرضية'],['top_down','أعلى 90°'],['compare','مقارنة ثلاثية'],['custom','زاوية محفوظة']];
export const QUALITY_PRESETS=[['auto','تلقائي',1536,72],['performance','أداء سريع',1024,48],['balanced','متوازن',1536,72],['high','عالية',2048,88],['ultra','فائقة',4096,96]];
export const LABEL_MODES=[['names','الأسماء'],['numbers','أرقام + دليل'],['title_only','العنوان فقط'],['clean','صورة نظيفة']];
export const DISPLAY_PRESETS={
 accurate:{exposure:1,ambientIntensity:1,directIntensity:0,envIntensity:0,temperatureK:6500,contrast:1,preserveOriginalColor:true},
 realistic:{exposure:.96,ambientIntensity:.42,directIntensity:1,envIntensity:.12,temperatureK:5000,contrast:1.04,preserveOriginalColor:false},
 commercial:{exposure:1.02,ambientIntensity:.34,directIntensity:1.18,envIntensity:.16,temperatureK:4200,contrast:1.12,preserveOriginalColor:false}
};
const LIGHT_LIMITS={exposure:[.5,1.6],ambientIntensity:[0,1.5],directIntensity:[0,2],envIntensity:[0,1],temperatureK:[3000,7500],contrast:[.7,1.5]};
export function clampGalleryLighting(input={}){
 const displayMode=Object.hasOwn(DISPLAY_PRESETS,input.displayMode)?input.displayMode:'realistic';
 const base=DISPLAY_PRESETS[displayMode], out={displayMode,...base};
 for(const [k,[min,max]] of Object.entries(LIGHT_LIMITS))out[k]=clampNumber(input[k],min,max,base[k]);
 out.preserveOriginalColor=typeof input.preserveOriginalColor==='boolean'?input.preserveOriginalColor:base.preserveOriginalColor;
 return out;
}
const pick=(v,options,fallback)=>options.some(([k])=>k===v)?v:fallback;
export function normalizeGallerySettings(g={}){
 const camera=g.customCamera;
 const saved=camera&&[camera.position,camera.target].every(v=>Array.isArray(v)&&v.length===3&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<=150))?{position:[...camera.position],target:[...camera.target],fov:clampNumber(camera.fov,22,58,34)}:null;
 return {...g, floorMode:pick(g.floorMode,FLOOR_MODES,'full'),
 floorRotationDeg:[0,90,180,270].includes(g.floorRotationDeg)?g.floorRotationDeg:0,
 spacingCm:clampNumber(g.spacingCm,0,150,2),viewPreset:pick(g.viewPreset,CAMERA_PRESETS,'front'),customCamera:saved,
 cameraFovDeg:clampNumber(g.cameraFovDeg,22,58,34),qualityPreset:pick(g.qualityPreset,QUALITY_PRESETS,'auto'),
 labelMode:pick(g.labelMode,LABEL_MODES,'numbers'),decorCount:Math.round(clampNumber(g.decorCount,0,5,2)),
 sideDecorLightIntensity:clampNumber(g.sideDecorLightIntensity,0,1.5,.65),showHeightIndicator:g.showHeightIndicator!==false,
 showCollectionTitle:g.showCollectionTitle!==false,lighting:clampGalleryLighting(g.lighting||{}),
 exportFormat:['png','jpeg','webp'].includes(g.exportFormat)?g.exportFormat:'png',
 exportLongEdge:[1280,1920,2560,3840].includes(g.exportLongEdge)?g.exportLongEdge:1920,
 exportAspect:clampNumber(g.exportAspect,.4,2.5,16/9),exportSku:g.exportSku!==false,
 savedOutputs:Array.isArray(g.savedOutputs)?g.savedOutputs.filter(o=>o&&typeof o.id==="string"&&typeof o.name==="string"&&typeof o.dataUrl==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(o.dataUrl)&&o.dataUrl.length<2500000).slice(0,6):[]};
}
export function floorUvRepeat(roll,w=52,d=38,extraRotation=0){
 // ROKA computeShowroomFloorUvRepeat + orientation override.
 const orientationDeg=((Number(roll.orientationDeg)||0)+extraRotation+360)%360;
 const uv=computeRollUvMetrics({...roll,orientationDeg});
 return {orientationDeg,repeatX:Math.max(1,w/Math.max(.05,uv.effectiveRepeatWidthM)),repeatY:Math.max(1,d/Math.max(.05,uv.effectiveRepeatLengthM))};
}
export function resolveGalleryExportDimensions(longEdge,ratio,max=4096){
 const r=clampNumber(ratio,.4,2.5,16/9),edge=clampNumber(longEdge,320,max,1920);
 const even=n=>Math.max(320,Math.round(n)-Math.round(n)%2);
 return {width:even(r>=1?edge:edge*r),height:even(r>=1?edge/r:edge)};
}
export function galleryCameraSpec(g,layout,rolls,selectedIndex=0,zoom=1){
 const fov=g.cameraFovDeg, preset=g.viewPreset;
 const r=rolls[selectedIndex]||rolls[0],x=layout.positionsX[selectedIndex]||0,y=layout.cameraTargetY;
 const spec=(position,target,angle=fov)=>({position,target,fov:angle});
 let result;
 if(preset==='custom'&&g.customCamera)result=g.customCamera;
 else if((preset==='closeup'||preset==='compare')&&r){
  const rad=r.diameterCm/200,ty=.11+r.heightM*.52,d=Math.max(1.36,rad*4.5+r.heightM*.28);
  result=spec([x+d*(preset==='compare'?.14:.34),ty+(preset==='compare'?.08:.22),d*.96],[x,ty,0]);
 }else if(preset==='texture_detail'&&r){
  const rad=r.diameterCm/200,ty=.11+r.heightM*.5,d=Math.max(.88,rad*3.15);
  result=spec([x+d*.12,ty+.04,d],[x,ty,rad*.2],Math.min(fov,30));
 }else if(preset==='top_down'){
  const span=Math.max(4.6,layout.totalSpanM+2.8),z=({front_area:2.1,runner:2.7,unrolled:2.2,full:1.9})[g.floorMode]??1.3;
  const h=g.floorMode==='full'?Math.max(14,span*1.18+6):Math.max(12.5,span*1.1+5.2);
  result=spec([0,h,z+.08],[0,0,z],Math.max(fov,40));
 }else{
  const options={front:[0,.96,.06,0,-.04],angled:[.27,.99,.1,-.06,-.1],angled_left:[-.34,1,.12,.06,-.1],angled_right:[.34,1,.12,-.06,-.1],three_quarter:[.52,1.04,.2,-.08,-.12],closeup_group:[.16,.82,.08,0,0],full_showroom:[.28,1.28,.48,-.08,-.35],floor_carpet:[.24,1.1,0,0,.55]};
  const [az,m,dy,tx,tz]=options[preset]||options.front,d=layout.cameraDistance*m;
  result=spec([Math.sin(az)*d,preset==='floor_carpet'?1.85:y+dy,Math.cos(az)*d],[tx,preset==='floor_carpet'?1.05:y+(preset==='full_showroom'?.18:preset==='closeup_group'?.04:0),tz],['full_showroom','floor_carpet'].includes(preset)?Math.max(fov,38):fov);
 }
 const factor=clampNumber(zoom,.4,3,1);
 return {...result,position:result.position.map((n,i)=>result.target[i]+(n-result.target[i])/factor)};
}
