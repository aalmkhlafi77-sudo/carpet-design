/** Gallery-only Three.js renderer. Adapted from ROKA RollGalleryCanvas3D.tsx
 * Reference commit c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5,
 * blob dd81694d7076a771edcf29cf4672a36bd0912c39 (theme, floor/wall textures,
 * contact shadow, spiral cap, geometry, lighting and architecture).
 * No React, no new gallery controls; the existing 2D stage receives a composited frame.
 */
import * as THREE from '/vendor/three/three.module.js';
import {computeGalleryRowLayout, clampNumber, computePhysicalWeaveFrequency, buildPileWeaveTileData} from './rollGalleryMath.js';
const THEMES = {
  dark_showroom: {
    bgHex: 0x090a0c,
    fogHex: 0x090a0c,
    floorBaseHex: '#b2997a',
    floorVeinHex: '#7d6447',
    floorGroutHex: 'rgba(54, 42, 30, 0.28)',
    floorRoughness: 0.15,
    floorMetalness: 0.1,
    floorEnvIntensity: 0.5,
    wallHex: 0x161618,
    wallFluteDark: 'rgba(0,0,0,0.42)',
    wallFluteLight: 'rgba(255,235,205,0.04)',
    pilasterHex: 0x1e1d1c,
    plinthHex: 0x0d0d0f,
    trimHex: 0x87643f,
    corniceHex: 0x2c2015,
    ledHex: 0xffd596,
    ledIntensity: 0.65,
    ceilingHex: 0x07080a,
    slatHex: 0x181a1f,
    keyIntensity: 0.62,
    hemiSkyHex: 0xf4f1eb,
    hemiGroundHex: 0x2d261f,
    hemiIntensity: 0.34,
    fillIntensity: 0.22,
    spotIntensity: 0.38,
    spotColor: 0xffe2b5,
  },
  light_gallery: {
    bgHex: 0xe6eaef,
    fogHex: 0xe6eaef,
    floorBaseHex: '#d9d3c9',
    floorVeinHex: '#b4aa9a',
    floorGroutHex: 'rgba(110, 102, 92, 0.22)',
    floorRoughness: 0.3,
    floorMetalness: 0.03,
    floorEnvIntensity: 0.24,
    wallHex: 0xf1f3f6,
    wallFluteDark: 'rgba(15,23,42,0.06)',
    wallFluteLight: 'rgba(255,255,255,0.45)',
    pilasterHex: 0xdce1e8,
    plinthHex: 0x22262f,
    trimHex: 0xa88a5d,
    corniceHex: 0x3b352e,
    ledHex: 0xfff3dc,
    ledIntensity: 0.24,
    ceilingHex: 0xcbd2dc,
    slatHex: 0xb6c0cd,
    keyIntensity: 0.66,
    hemiSkyHex: 0xffffff,
    hemiGroundHex: 0x9ca6b2,
    hemiIntensity: 0.42,
    fillIntensity: 0.26,
    spotIntensity: 0.26,
    spotColor: 0xfff8ed,
  },
};

function createShowroomFloorTexture(theme, maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = theme.floorBaseHex;
    ctx.fillRect(0, 0, 512, 512);

    if (!theme.isCyclorama) {
      for (let i = 0; i < 190; i++) {
        const rx = (i * 97) % 512;
        const ry = (i * 173) % 512;
        const rad = 26 + (i % 52);
        const grad = ctx.createRadialGradient(rx, ry, 2, rx, ry, rad);
        grad.addColorStop(
          0,
          i % 2 === 0 ? 'rgba(255,248,236,0.095)' : 'rgba(28,20,12,0.08)',
        );
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(rx - rad, ry - rad, rad * 2, rad * 2);
      }

      ctx.strokeStyle = theme.floorVeinHex;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 1.5;
      for (let v = 0; v < 8; v++) {
        ctx.beginPath();
        const y0 = 28 + v * 62;
        ctx.moveTo(0, y0);
        ctx.bezierCurveTo(
          155,
          y0 + (v % 2 === 0 ? 22 : -18),
          350,
          y0 - (v % 2 === 0 ? 16 : -22),
          512,
          y0 + 5,
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (theme.floorGroutHex !== 'rgba(0,0,0,0)') {
        ctx.strokeStyle = theme.floorGroutHex;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(0, 0, 256, 256);
        ctx.strokeRect(256, 0, 256, 256);
        ctx.strokeRect(0, 256, 256, 256);
        ctx.strokeRect(256, 256, 256, 256);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(theme.isCyclorama ? 1 : 18, theme.isCyclorama ? 1 : 14);
  tex.anisotropy = maxAnisotropy;
  return tex;
}


function createWallPanelTexture(theme) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const col = new THREE.Color(theme.wallHex);
    ctx.fillStyle = `rgb(${Math.round(col.r * 255)},${Math.round(col.g * 255)},${Math.round(col.b * 255)})`;
    ctx.fillRect(0, 0, 256, 256);
    if (!theme.isCyclorama) {
      ctx.fillStyle = theme.wallFluteDark;
      for (let x = 0; x < 256; x += 24) {
        ctx.fillRect(x, 0, 4, 256);
      }
      ctx.fillStyle = theme.wallFluteLight;
      for (let x = 4; x < 256; x += 24) {
        ctx.fillRect(x, 0, 2, 256);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 2);
  return tex;
}


function createSideDecorTexture(baseHex, stripeHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = stripeHex;
    for (let y = 0; y < 256; y += 8) {
      ctx.fillRect(0, y, 256, 2);
    }
    ctx.globalAlpha = 0.22;
    for (let x = 0; x < 256; x += 10) {
      ctx.fillRect(x, 0, 1, 256);
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 6);
  return tex;
}


function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 14, 64, 64, 62);
    grad.addColorStop(0, 'rgba(0,0,0,0.85)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.42)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


function sampleDominantRgb(img) {
  if (!img) return [150, 134, 112];
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 16;
  const ctx = c.getContext('2d');
  if (!ctx) return [150, 134, 112];
  ctx.drawImage(img, 0, 0, 16, 16);
  try {
    const data = ctx.getImageData(0, 0, 16, 16).data;
    let r = 0;
    let g = 0;
    let b = 0;
    const count = data.length / 4;
    for (let i = 0; i < data.length; i += 4) {
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
    }
    return [Math.round(r / count), Math.round(g / count), Math.round(b / count)];
  } catch {
    return [150, 134, 112];
  }
}


function createSpiralCapTexture(baseRgb) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const [r, g, b] = baseRgb;
    ctx.fillStyle = `rgb(${Math.max(18, r - 18)}, ${Math.max(18, g - 18)}, ${Math.max(18, b - 18)})`;
    ctx.fillRect(0, 0, 256, 256);

    const cx = 128;
    const cy = 128;
    for (let rad = 28; rad <= 125; rad += 5.5) {
      const idx = Math.round(rad / 5.5);
      ctx.strokeStyle =
        idx % 2 === 0
          ? `rgba(${Math.min(255, r + 24)}, ${Math.min(255, g + 22)}, ${Math.min(255, b + 16)}, 0.58)`
          : 'rgba(14, 12, 10, 0.42)';
      ctx.lineWidth = idx % 2 === 0 ? 2.6 : 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Spiral seam cue
    ctx.strokeStyle = 'rgba(20, 16, 12, 0.45)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (let t = 0; t < Math.PI * 10; t += 0.14) {
      const sr = 27 + (t / (Math.PI * 10)) * 96;
      const sx = cx + Math.cos(t) * sr;
      const sy = cy + Math.sin(t) * sr;
      if (t === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Thick cardboard inner core tube
    ctx.fillStyle = '#6c5138';
    ctx.beginPath();
    ctx.arc(cx, cy, 27, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#927355';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Hollow dark tube cavity
    ctx.fillStyle = '#0e0f13';
    ctx.beginPath();
    ctx.arc(cx, cy, 19, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


const PLINTH_HEIGHT = 0.11;
const DEFAULT_SPACING_CM = 2; // ROKA createInitialRollGalleryState
let renderer;
function getRenderer() {
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({antialias:true, alpha:false, preserveDrawingBuffer:true});
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setPixelRatio(1);
  }
  if (renderer.getContext().isContextLost()) throw new Error('WebGL context lost');
  return renderer;
}

function texture(canvas, aniso, repeat=false) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=aniso;
  if(repeat) t.wrapS=t.wrapT=THREE.RepeatWrapping;
  return t;
}
function bumpTexture(aniso,uv) {
  const data=buildPileWeaveTileData({pileType:'cut_pile',pileDirectionDeg:12,roughness:.86,sheen:.18,surfaceVariation:.24},64);
  const cv=document.createElement('canvas'); cv.width=cv.height=64;
  const c=cv.getContext('2d'), im=c.createImageData(64,64);
  for(let i=0;i<4096;i++) {
    const value=data.heightBytes[i];
    im.data.set([value,value,value,255],i*4);
  }
  c.putImageData(im,0,0);
  const t=new THREE.CanvasTexture(cv); t.anisotropy=aniso; t.wrapS=t.wrapT=THREE.RepeatWrapping;
  const freq=computePhysicalWeaveFrequency('cut_pile',1);
  t.repeat.set(Math.max(4,uv.circumferenceM*freq.cyclesPerMeterX/16),Math.max(4,uv.heightM*freq.cyclesPerMeterY/16));
  return t;
}
function box(group,w,h,d,x,y,z,material) {
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  mesh.position.set(x,y,z);group.add(mesh);return mesh;
}
function plane(group,w,d,x,y,z,material) {
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,d),material);
  mesh.rotation.x=-Math.PI/2;mesh.position.set(x,y,z);group.add(mesh);return mesh;
}
function standard(color,roughness=.8,metalness=0) {
  return new THREE.MeshStandardMaterial({color,roughness,metalness});
}
function buildShowroom(scene,layout,theme,aniso,neutral,decorCount) {
  // Geometry and placement adapted from ROKA buildStageAndLightsSync.
  scene.background=new THREE.Color(theme.bgHex);
  scene.add(new THREE.HemisphereLight(0xffffff,neutral?0x474747:theme.hemiGroundHex,neutral?1.05:0.92));
  const key=new THREE.DirectionalLight(neutral?0xffffff:0xfff3e3,1.9);
  key.position.set(3.8,layout.maxHeightM+3.2,5.4);scene.add(key);
  const fill=new THREE.DirectionalLight(0xffffff,.75);fill.position.set(-4.4,layout.maxHeightM*.72,4.2);scene.add(fill);
  const rim=new THREE.DirectionalLight(0xffffff,.28);rim.position.set(-2.5,layout.maxHeightM+2,-4.8);scene.add(rim);
  const plinthW=Math.max(2.6,layout.totalSpanM+.36), plinthD=Math.max(.76,layout.maxDiameterM+.26);
  const wood=standard(theme.corniceHex,.55,.15), trim=standard(theme.trimHex,.36,.35), dark=standard(theme.plinthHex,.68), pillar=standard(theme.pilasterHex,.7,.08);
  const wallZ=-(layout.maxDiameterM*.5+1.85), wallW=Math.max(26,plinthW+18), wallH=Math.max(8.2,layout.maxHeightM+3.6);
  plane(scene,52,38,0,0,0,new THREE.MeshStandardMaterial({map:createShowroomFloorTexture(theme,aniso),roughness:.62,metalness:.03}));
  box(scene,plinthW,PLINTH_HEIGHT,plinthD,0,PLINTH_HEIGHT/2,0,dark);
  box(scene,plinthW+.015,.022,.028,0,PLINTH_HEIGHT-.011,plinthD/2+.008,trim);
  box(scene,wallW,wallH,.28,0,wallH/2,wallZ,new THREE.MeshStandardMaterial({map:createWallPanelTexture(theme),roughness:.88}));
  box(scene,plinthW+.5,layout.maxHeightM+.5,.10,0,PLINTH_HEIGHT+(layout.maxHeightM+.5)/2,-(layout.maxDiameterM*.5+.34),dark);
  for(const side of [-1,1]) box(scene,.24,wallH,.3,side*(plinthW/2+.34),wallH/2,-(layout.maxDiameterM*.5+.28),pillar);
  const corniceY=PLINTH_HEIGHT+layout.maxHeightM+.28;
  box(scene,plinthW+1,.2,.64,0,corniceY,-.06,wood);
  box(scene,plinthW+.62,.022,.05,0,corniceY-.105,.16,new THREE.MeshBasicMaterial({color:theme.ledHex,toneMapped:false}));
  const ceilY=layout.maxHeightM+1.18;
  const ceiling=new THREE.Mesh(new THREE.PlaneGeometry(wallW,16),standard(theme.ceilingHex));
  ceiling.rotation.x=Math.PI/2;ceiling.position.set(0,ceilY,1.8);scene.add(ceiling);
  const slatMat=standard(theme.slatHex,.68,.15);
  for(let i=0;i<7;i++) box(scene,wallW,.08,.14,0,ceilY-.06,-1.2+i*.95,slatMat);
  // Existing decorCount, not a new control. Racks are subdued architecture, not extra products.
  const count=Math.round(clampNumber(decorCount,0,5,2)), dh=layout.maxHeightM*.76, dr=.13, rackW=Math.max(.7,count*.31+.32);
  if(count) for(const side of [-1,1]) {
    const x=side*(plinthW/2+.72+rackW/2), z=-.85;
    box(scene,rackW,.10,.72,x,.05,z,dark);
    box(scene,rackW+.12,dh+.4,.10,x,.10+(dh+.4)/2,z-.32,pillar);
    box(scene,rackW+.14,.12,.48,x,.10+dh+.24,z-.08,wood);
    for(let k=0;k<count;k++){
      const color= ['#87827c','#a49b8c','#5e676d'][k%3];
      const map=createSideDecorTexture(color,'rgba(40,34,28,.12)');
      const mesh=new THREE.Mesh(new THREE.CylinderGeometry(dr,dr,dh,32),new THREE.MeshStandardMaterial({map,roughness:.94}));
      mesh.position.set(x+(k-(count-1)/2)*.31,.1+dh/2,z);scene.add(mesh);
    }
  }
  return plinthW;
}
function buildRoll(scene,row,x,aniso,neutral,shadow) {
  const {uv, surface, roll}=row, radius=uv.diameterM/2, height=uv.heightM;
  const group=new THREE.Group();group.position.set(x,PLINTH_HEIGHT,0);scene.add(group);
  const map=texture(surface,aniso);
  // ROKA cylinder starts at PI (seam at back); canvas is a full physical-wrap atlas
  // already incorporating rotation and winding. No additional repeat or spin.
  const mat=neutral ? new THREE.MeshBasicMaterial({map,toneMapped:false})
    : new THREE.MeshStandardMaterial({map,bumpMap:bumpTexture(aniso,uv),bumpScale:.0035,roughness:.96,metalness:0});
  const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,height,96,1,true,Math.PI,Math.PI*2),mat);
  mesh.position.y=height/2; group.add(mesh);
  const rgb=sampleDominantRgb(surface), capTex=createSpiralCapTexture(rgb);
  const capMat=neutral?new THREE.MeshBasicMaterial({map:capTex,toneMapped:false}):new THREE.MeshStandardMaterial({map:capTex,roughness:.88});
  // Annular cap with an actual hollow central opening (adapted from ROKA spiral cap).
  const coreR=Math.min(radius*.48,Math.max(.036,radius*.145));
  const capGeo=new THREE.RingGeometry(coreR,radius,64);
  const uvAttr=capGeo.attributes.uv;
  // RingGeometry UV covers outer disc; existing spiral texture remains centered.
  for(let i=0;i<uvAttr.count;i++){const p=capGeo.attributes.position;uvAttr.setXY(i,.5+p.getX(i)/(2*radius),.5+p.getY(i)/(2*radius));}
  const top=new THREE.Mesh(capGeo,capMat);top.rotation.x=-Math.PI/2;top.position.y=height;group.add(top);
  const bottom=new THREE.Mesh(capGeo,capMat);bottom.rotation.x=Math.PI/2;group.add(bottom);
  const core=new THREE.Mesh(new THREE.CylinderGeometry(coreR,coreR,height,32,1,true),new THREE.MeshStandardMaterial({color:0x6c5138,roughness:.96,side:THREE.DoubleSide}));
  core.position.y=height/2;group.add(core);
  if(!neutral) plane(group,radius*2.55,radius*2.55,0,.003,0,new THREE.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false,opacity:.82}));
  // Selection handled in the compositing overlay to keep exports clean.
  return {group,mesh,roll,radius,height};
}
function disposeScene(scene) {
  const geometries=new Set(), materials=new Set(), textures=new Set();
  scene.traverse(o=>{
    if(o.geometry) geometries.add(o.geometry);
    for(const m of (Array.isArray(o.material)?o.material:o.material?[o.material]:[])){
      materials.add(m);for(const value of Object.values(m))if(value?.isTexture)textures.add(value);
    }
  });
  for(const x of textures)x.dispose();for(const x of geometries)x.dispose();for(const x of materials)x.dispose();
}
/** synchronous frame, projected physical roll bounds for the existing canvas hit testing. */
export function renderThreeGallery({rows,width,height,template,neutral,zoom=1,decorCount=2,spacingCm=DEFAULT_SPACING_CM}) {
  const r=getRenderer(), scene=new THREE.Scene();
  try {
    const theme=THEMES[template==='bright'?'light_gallery':'dark_showroom'];
    const aspect=width/height;
    const layout=computeGalleryRowLayout(rows.map(x=>x.roll),spacingCm,34,aspect);
    const camera=new THREE.PerspectiveCamera(34,aspect,.05,150);
    const targetY=layout.cameraTargetY+PLINTH_HEIGHT;
    // Reference framing distance and target; slight elevation reveals actual cap.
    const distance=layout.cameraDistance/clampNumber(zoom,.4,3,1);
    camera.position.set(0,targetY+distance*.085,distance);
    camera.lookAt(0,targetY,0); camera.updateMatrixWorld();
    const aniso=Math.min(8,r.capabilities.getMaxAnisotropy());
    buildShowroom(scene,layout,theme,aniso,neutral,decorCount);
    const shadow=createContactShadowTexture();
    const meshes=rows.map((row,i)=>buildRoll(scene,row,layout.positionsX[i],aniso,neutral,shadow));
    r.setSize(width,height,false); r.render(scene,camera);
    const output=document.createElement('canvas');output.width=width;output.height=height;
    output.getContext('2d').drawImage(r.domElement,0,0);
    const project=(x,y,z)=>{
      const p=new THREE.Vector3(x,y,z).project(camera);
      return {x:(p.x+1)*width/2,y:(1-p.y)*height/2};
    };
    const bounds=meshes.map(({group,roll,radius,height:h},i)=>{
      const points=[];
      for(let j=0;j<32;j++){
        const a=j*Math.PI/16, x=group.position.x+radius*Math.sin(a), z=radius*Math.cos(a);
        points.push(project(x,PLINTH_HEIGHT,z),project(x,PLINTH_HEIGHT+h,z));
      }
      const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
      const x=Math.min(...xs),y=Math.min(...ys);
      const base=project(group.position.x,PLINTH_HEIGHT,radius);
      const center=project(group.position.x,PLINTH_HEIGHT+h/2,radius);
      return {id:roll.id,x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y,cx:base.x,baseY:base.y,center};
    });
    shadow.dispose();
    return {canvas:output,bounds,layout};
  } finally {disposeScene(scene);r.renderLists.dispose();}
}
