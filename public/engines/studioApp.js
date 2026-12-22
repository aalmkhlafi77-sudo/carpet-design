import {
  GALLERY_LIMITS,
  clampNumber,
  computeRollUvMetrics,
  applyRollRepeatUpdate,
  applyRollOrientationUpdate,
  computeGalleryRowLayout,
  surfacePointOnCylinder,
  resolveGalleryRollIdentity,
  sanitizeCustomRollSku,
  createGalleryRollSlot,
  kelvinToRgbTint,
  computePhysicalWeaveFrequency,
  buildPileWeaveTileData,
  applyContrastAndSharpen, normalizeCropRect, deltaE2000
} from './rollGalleryMath.js';

import {
  polygonArea,
  isQuadConvex,
  solveHomography,
  projectPoint,
  rectifyQuad,
  computePileReliefFactor,
  clampDimCm,
  computeEffectivePhysicalDims,
  rectifyImageToCanvas,
  isAllowedImageSource,
  validateAndReadImageFile,
  MAX_IMAGE_DIMENSION
} from './homography.js';

import {
  hexToRgb,
  rgbToOklab,
  oklabDistSq,
  extractOklabPaletteFromImageData,
  paintRegionOklab
} from './carpetPaletteEngine.js';

import {
  computePhysicalFingerprint,
  createCommercialLink,
  checkCommercialLinkStatus,
  buildCatalogQrPayload
} from './designCommercialBridge.js';

import { makeQrSvg } from './qrHelper.js';
import { gallerySurfaceRect, surfaceTextureSize, paintGallerySurface, buildPlainCarpetTile } from './gallerySurface.js';
import {FLOOR_MODES,CAMERA_PRESETS,QUALITY_PRESETS,LABEL_MODES,DISPLAY_PRESETS,normalizeGallerySettings,clampGalleryLighting,floorUvRepeat,resolveGalleryExportDimensions} from './galleryOptions.js';

(() => {
  'use strict';

  const PROJECT_FORMAT_VERSION = '3.0';
  const uid = (p = 'id') => `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const posMod = (n, m) => ((n % m) + m) % m;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  function fillRollZone(ctx, tile, zone, repeatW, repeatH, offsetX, offsetY) {
    if (!(repeatW > 0 && repeatH > 0 && tile.width && tile.height)) throw new Error('راجع مقاس الوحدة');
    const pattern = ctx.createPattern(tile, 'repeat');
    if (!pattern) throw new Error('الخامة غير جاهزة');
    pattern.setTransform(new DOMMatrix().translate(offsetX, offsetY)
      .scale(repeatW / tile.width, repeatH / tile.height));
    ctx.save();
    ctx.fillStyle = pattern;
    ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
    ctx.restore();
  }

  async function renderExport(width, height, drawScene, mime = 'image/png') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (mime === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
    }
    await document.fonts.ready;
    await drawScene(ctx, width, height);
    return new Promise((resolve, reject) => canvas.toBlob(
      blob => blob ? resolve(blob) : reject(new Error('تعذر إنشاء الصورة')), mime, 0.94));
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function toast(msg, isErr = false) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast' + (isErr ? ' err' : '');
    el.style.display = 'block';
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.style.display = 'none'; }, 4800);
  }

  /* =========================================================
     Storage: Atomic IndexedDB Transaction with Pointer Record
     ========================================================= */
  const DB_NAME = 'CarpetStudioDB_v2';
  const STORE = 'projects';
  let saveTimer = null;
  let saveEpoch = 0;
  let pendingAutoSave = Promise.resolve();
  let importing = false;

  function openDB() {
    return new Promise((res, rej) => {
      if (!('indexedDB' in window)) return rej(new Error('IndexedDB غير متوفر'));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    });
  }

  async function saveToDB(project, slotKey = 'active', activate = true) {
    const db = await openDB();
    await new Promise((res, rej) => {
      const tx = db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      store.put(project, slotKey);
      if (activate) {
        store.put({ activeKey: slotKey, updatedAt: new Date().toISOString() }, '__pointer__');
        store.delete('pending-import');
      }
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error || new Error('فشل حفظ المعاملة'));
      tx.onabort = () => rej(tx.error || new Error('أُلغيت معاملة التخزين'));
    });
    db.close();
    if (!activate) return;
    const t = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    const statusEl = document.getElementById('saveStatus');
    if (statusEl) statusEl.textContent = `محفوظ محليًا · ${t}`;
  }

  async function loadFromDB() {
    try {
      const db = await openDB();
      return await new Promise((res, rej) => {
        const tx = db.transaction(STORE, 'readonly');
        const store = tx.objectStore(STORE);
        const ptrReq = store.get('__pointer__');
        ptrReq.onsuccess = () => {
          const key = ptrReq.result?.activeKey || 'active';
          const req = store.get(key);
          req.onsuccess = () => res(req.result || null);
          req.onerror = () => rej(req.error);
        };
        ptrReq.onerror = () => rej(ptrReq.error);
      });
    } catch {
      return null;
    }
  }

  function scheduleSave() {
    const myEpoch = ++saveEpoch;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      if (myEpoch !== saveEpoch) return;
      pendingAutoSave = pendingAutoSave
        .then(() => myEpoch === saveEpoch && saveToDB(state))
        .catch(() => {
          const statusEl = document.getElementById('saveStatus');
          if (statusEl) statusEl.textContent = 'الحفظ التلقائي غير متاح · صدّر يدويًا';
        });
    }, 450);
  }

  /* =========================================================
     Sample Asymmetric 2:1 Test Motif (with subtle weave depth)
     ========================================================= */
  function generateSampleDesignDataUrl(w = 640, h = 320) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#1b314c';
    ctx.fillRect(0, 0, w, h);

    // Subtle tonal background shading so OKLab shadowPreserve is immediately visible
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, 'rgba(255,255,255,0.06)');
    bgGrad.addColorStop(0.5, 'rgba(0,0,0,0.04)');
    bgGrad.addColorStop(1, 'rgba(0,0,0,0.14)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#b98b34';
    ctx.fillRect(0, 0, w, 16);
    ctx.fillRect(0, h - 16, w, 16);

    ctx.fillStyle = '#254368';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.55, 0);
    ctx.lineTo(w * 0.25, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Inner filigree diamonds
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    ctx.lineWidth = 2;
    for (let x = 40; x < w; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, 26);
      ctx.lineTo(x + 20, 44);
      ctx.lineTo(x, 62);
      ctx.lineTo(x - 20, 44);
      ctx.closePath();
      ctx.stroke();
    }

    const cx = w * 0.36;
    const cy = h * 0.52;
    const r = 56;
    ctx.fillStyle = '#d4af37';
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.ellipse(
        cx + Math.cos(a) * r * 0.72,
        cy + Math.sin(a) * r * 0.72,
        r * 0.44,
        r * 0.26,
        a,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    ctx.fillStyle = '#8a3444';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#22c5a6';
    ctx.beginPath();
    ctx.moveTo(w * 0.75, h * 0.28);
    ctx.lineTo(w * 0.84, h * 0.48);
    ctx.lineTo(w * 0.66, h * 0.48);
    ctx.closePath();
    ctx.fill();

    // Secondary geometric medallion
    ctx.fillStyle = '#3b648f';
    ctx.beginPath();
    ctx.arc(w * 0.75, h * 0.72, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e6dcc5';
    ctx.beginPath();
    ctx.arc(w * 0.75, h * 0.72, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e6dcc5';
    ctx.fillRect(w - 42, 24, 24, 24);
    ctx.fillStyle = '#111';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('A', w - 35, 41);

    return c.toDataURL('image/png');
  }

  /* =========================================================
     Application State
     ========================================================= */
  let state = null;
  let undoStack = [];
  let redoStack = [];
  const imageCache = new Map();
  const tileCache = new Map();
  const galleryBandCache = new Map();
  let cachedPileTile = null;

  let maskOverlayVisible = true;
  let maskBrushMode = 'add';
  let brushRadius = 18;
  let paletteK = 6;
  let activeMaskId = null;
  let activeRollZoneId = null;
  let viewZoom = 1;
  let currentStage = 'source';
  let neutralLight = false;
  let roomCompareAB = false;
  let roomShowHandles = true;
  let roomTool = 'corners'; // 'corners' | 'pan'
  let roomCamera = { zoom: 1, panX: 0, panY: 0 };
  let catalogViewMode = 'flip'; // 'board' | 'flip' | 'book'
  let flipSpreadIdx = 0;
  let flipAnimClass = '';
  let selectedGalleryRollId = null;
  let selectedSwatchId = null;
  let pendingRepeatChoice = null;

  // Hit testing arrays updated on render
  let galleryHitBoxes = [];
  let boardTransform = null;
  let sourceTransform = null;
  let colorEditRect = null;

  function resolveDesignAndColorway(project, designId, colorwayId) {
    const design = project.designs.find(d => d.id === designId);
    if (!design) return { ok: false, reason: `التصميم (${designId || 'فارغ'}) مفقود` };
    const colorway = design.colorways.find(c => c.id === colorwayId);
    if (!colorway) return { ok: false, reason: `التوليفة (${colorwayId || 'فارغ'}) لا تنتمي إلى "${design.name}"`, design };
    return { ok: true, design, colorway };
  }

  /**
   * Single source of truth for resolving any gallery roll's appearance and decoupled identity.
   */
  function effectiveGalleryRoll(project, roll) {
    const first=project.gallery?.rolls?.[0];
    return roll && first && project.gallery.compareLocked ? {
      ...roll, heightM:first.heightM, diameterCm:first.diameterCm, rotationDeg:first.rotationDeg,
      surfaceOriginVCm:first.surfaceOriginVCm, windingSign:first.windingSign
    } : roll;
  }

  function resolveRollAppearance(project, galleryRollId) {
    const baseRoll = project.roll;
    const gRoll = effectiveGalleryRoll(project, project.gallery?.rolls?.find(r => r.id === galleryRollId) || null);

    // Custom standalone roll (Identity Separation - ROKA-OI-01)
    if (gRoll && (gRoll.isCustomUpload || gRoll.source === 'custom') && gRoll.customDataUrl) {
      const uv = computeRollUvMetrics(gRoll);
      const identity = resolveGalleryRollIdentity(gRoll, null, null);
      return {
        galleryRoll: gRoll,
        isCustomUpload: true,
        customDataUrl: gRoll.customDataUrl,
        widthCm: uv.heightM * 100,
        lengthCm: baseRoll.lengthCm,
        uv,
        identity,
        zones: [],
        primaryZone: null,
        targetZoneId: null,
        signature: `custom:${gRoll.id}:${gRoll.customSku || ''}:${uv.effectiveRepeatWidthM.toFixed(3)}x${uv.effectiveRepeatLengthM.toFixed(3)}:${gRoll.orientationDeg || 0}`
      };
    }

    const overrides = gRoll?.zoneOverrides || {};
    const zones = [...baseRoll.zones]
      .sort((a, b) => (a.layer || 0) - (b.layer || 0))
      .map(z => {
        const ov = overrides[z.id];
        const effDesignId = ov?.designId || z.designId;
        const effColorwayId = ov?.colorwayId || z.colorwayId;
        const ref = resolveDesignAndColorway(project, effDesignId, effColorwayId);
        return {
          ...z,
          designId: effDesignId,
          colorwayId: effColorwayId,
          design: ref.ok ? ref.design : null,
          colorway: ref.ok ? ref.colorway : null,
          ok: ref.ok,
          reason: ref.ok ? null : ref.reason,
          colorwayVersion: ref.ok ? (ref.colorway.version || 1) : 0,
          hasOverride: !!ov
        };
      });

    const targetZoneId = gRoll?.targetZoneId || zones.find(z => z.name.includes('وسط'))?.id || zones[0]?.id;
    const primaryZone = zones.find(z => z.id === targetZoneId) || zones[0] || null;
    const effectiveRollConfig = gRoll || {
      heightM: baseRoll.widthCm / 100,
      diameterCm: 40,
      scaleMode: 'physical',
      repeatWidthCm: primaryZone?.repeatWCm || 80,
      repeatLengthCm: primaryZone?.repeatHCm || 40,
      repeatCountVertical: 6,
      aspectLocked: true,
      orientationDeg: 0
    };
    const uv = computeRollUvMetrics(effectiveRollConfig);
    const identity = gRoll
      ? resolveGalleryRollIdentity(gRoll, primaryZone?.design, primaryZone?.colorway)
      : { slotId: 'base_roll', sourceKind: 'linked_design', sku: primaryZone?.design?.code || '—', isCustomUpload: false };

    const keySig = zones.map(z => `${z.id}:${z.designId}:${z.colorwayId}@v${z.colorwayVersion}:${z.repeatWCm}x${z.repeatHCm}`).join('|');
    return {
      galleryRoll: gRoll,
      isCustomUpload: false,
      widthCm: uv.heightM * 100,
      lengthCm: baseRoll.lengthCm,
      uv,
      identity,
      zones,
      primaryZone,
      targetZoneId,
      signature: keySig
    };
  }

  function makeDefaultProject() {
    const dId = uid('des');
    const c1 = uid('col'), c2 = uid('col'), c3 = uid('col');
    const zMid = uid('z'), zRight = uid('z'), zLeft = uid('z');
    const r1 = uid('slot'), r2 = uid('slot'), r3 = uid('slot');
    const sampleUrl = generateSampleDesignDataUrl();

    return {
      version: PROJECT_FORMAT_VERSION,
      collectionName: 'مجموعة الخزامى 2026',
      createdAt: new Date().toISOString(),
      yarns: [
        { id: uid('y'), code: 'Y-101', name: 'كحلي ملكي', color: '#1b314c' },
        { id: uid('y'), code: 'Y-204', name: 'ذهبي معتق', color: '#d4af37' },
        { id: uid('y'), code: 'Y-309', name: 'زمردي داكن', color: '#1f5a4c' },
        { id: uid('y'), code: 'Y-412', name: 'خمري ناعم', color: '#8a3444' },
        { id: uid('y'), code: 'Y-501', name: 'عاجي دافئ', color: '#e6dcc5' },
        { id: uid('y'), code: 'Y-602', name: 'رمادي صخري', color: '#475569' }
      ],
      designs: [{
        id: dId,
        name: 'نقشة الخزامى 2:1',
        code: 'KH-2026-01',
        type: 'repeat',
        srcDataUrl: sampleUrl,
        naturalW: 640,
        naturalH: 320,
        widthCm: 80,
        heightCm: 40,
        estimatedSize: false,
        pileDir: 'up',
        unitPricePerM2: 145,
        pileHeightMm: 11,
        material: 'بولي بروبيلين هيت ست عالي الكثافة',
        crop: { x: 0, y: 0, w: 640, h: 320 },
        rotationDeg: 0,
        perspectivePts: [{ x: 0, y: 0 }, { x: 640, y: 0 }, { x: 640, y: 320 }, { x: 0, y: 320 }],
        renderMode: 'weave',
        weaveStrength: 0.35,
        shadowPreserve: 0.68,
        masks: [],
        colorways: [
          { id: c1, name: 'الأصلي الملكي', code: 'CW-01', assignments: {}, version: 1 },
          { id: c2, name: 'زمردي وذهبي', code: 'CW-02', assignments: {}, version: 1 },
          { id: c3, name: 'عاجي وخمري', code: 'CW-03', assignments: {}, version: 1 }
        ],
        activeColorwayId: c1
      }],
      activeDesignId: dId,
      roll: {
        widthCm: 400,
        lengthCm: 2500,
        zones: [
          { id: zMid, name: 'وسط الرول', x: 20, y: 0, w: 360, h: 2500, designId: dId, colorwayId: c1, repeatWCm: 80, repeatHCm: 40, rotDeg: 0, offsetX: 0, offsetY: 0, anchor: 'zone', layer: 1 },
          { id: zRight, name: 'حاشية يمنى', x: 0, y: 0, w: 20, h: 2500, designId: dId, colorwayId: c2, repeatWCm: 40, repeatHCm: 40, rotDeg: 0, offsetX: 0, offsetY: 0, anchor: 'zone', layer: 2 },
          { id: zLeft, name: 'حاشية يسرة', x: 380, y: 0, w: 20, h: 2500, designId: dId, colorwayId: c3, repeatWCm: 40, repeatHCm: 40, rotDeg: 0, offsetX: 0, offsetY: 0, anchor: 'zone', layer: 2 }
        ]
      },
      gallery: {
        template: 'warm',
        floorMode: 'full',
        decorCount: 2,
        distance: 1.0,
        compareLocked: true,
        rolls: [
          createGalleryRollSlot({ id: r1, name: 'رول ١', targetZoneId: zMid, zoneOverrides: { [zMid]: { designId: dId, colorwayId: c1 } }, heightM: 4.0, diameterCm: 40, repeatWidthCm: 80, repeatLengthCm: 40, scaleMode: 'physical' }),
          createGalleryRollSlot({ id: r2, name: 'رول ٢', targetZoneId: zMid, zoneOverrides: { [zMid]: { designId: dId, colorwayId: c2 } }, heightM: 4.0, diameterCm: 40, repeatWidthCm: 80, repeatLengthCm: 40, scaleMode: 'physical' }),
          createGalleryRollSlot({ id: r3, name: 'رول ٣', targetZoneId: zMid, zoneOverrides: { [zMid]: { designId: dId, colorwayId: c3 } }, heightM: 4.0, diameterCm: 40, repeatWidthCm: 80, repeatLengthCm: 40, scaleMode: 'physical' })
        ]
      },
      room: {
        bgDataUrl: null,
        widthCm: 600,
        depthCm: 400,
        corners: [{ x: 200, y: 295 }, { x: 760, y: 295 }, { x: 910, y: 565 }, { x: 50, y: 565 }],
        shadowStrength: 0.35,
        shadowIntensity: 0.35,
        pileSheen: 0.32,
        lightAngleDeg: 35,
        floorMode: 'roll',
        layoutDir: 0,
        rollCutUCm: 0,
        rollCutVCm: 0,
        hallMode: false,
        pieceWCm: 300,
        pieceHCm: 200,
        pieceXCm: 150,
        pieceYCm: 100,
        gapCm: 0,
        obstacleOn: false,
        obstacle: { x: 0, y: 0, w: 400, h: 300 },
        compareColorwayId: c2
      },
      catalog: {
        title: 'كتالوج مجموعة الخزامى 2026',
        boardW: 60,
        boardH: 90,
        boardMode: 'real',
        swatches: [],
        pages: [
          { id: uid('pg'), type: 'cover', title: 'كتالوج مجموعة الخزامى 2026' },
          { id: uid('pg'), type: 'toc', title: 'فهرس المنتجات' },
          { id: uid('pg'), type: 'grid', title: 'توليفات نقشة الخزامى', designId: dId },
          { id: uid('pg'), type: 'single', title: 'التوليفة الملكية المعتمدة', designId: dId, colorwayId: c1 }
        ]
      }
    };
  }

  function enrichLoadedProject(proj) {
    if (!proj) return makeDefaultProject();
    proj.designs?.forEach(d => {
      if (!Number.isFinite(d.shadowPreserve)) d.shadowPreserve = 0.68;
      if (!Number.isFinite(d.unitPricePerM2)) d.unitPricePerM2 = 145;
      if (!Number.isFinite(d.pileHeightMm)) d.pileHeightMm = 11;
      if (!d.material) d.material = 'بولي بروبيلين هيت ست عالي الكثافة';
    });
    if(proj.gallery) {
      if(proj.gallery.floorMode===undefined && proj.gallery.template==='neutral') proj.gallery.template='warm';
      proj.gallery=normalizeGallerySettings(proj.gallery);
    }
    proj.gallery?.rolls?.forEach(r => {
      if (!Number.isFinite(r.heightM)) r.heightM = (r.fabricWidthCm || 400) / 100;
      if (!Number.isFinite(r.diameterCm)) r.diameterCm = 40;
      if (!r.scaleMode) r.scaleMode = 'physical';
      if (!Number.isFinite(r.repeatWidthCm)) r.repeatWidthCm = 80;
      if (!Number.isFinite(r.repeatLengthCm)) r.repeatLengthCm = 40;
      if (!Number.isFinite(r.repeatCountVertical)) r.repeatCountVertical = 6;
      if (r.aspectLocked === undefined) r.aspectLocked = true;
      if (!Number.isFinite(r.orientationDeg)) r.orientationDeg = 0;
      if (r.isCustomUpload === undefined) r.isCustomUpload = r.source === 'custom';
      if (r.customSku === undefined) r.customSku = '';
      if (!r.zoneOverrides) r.zoneOverrides = {};
    });
    if (proj.room) {
      if (!Number.isFinite(proj.room.pileSheen)) proj.room.pileSheen = 0.32;
      if (!Number.isFinite(proj.room.shadowIntensity)) proj.room.shadowIntensity = proj.room.shadowStrength ?? 0.35;
      if (!Number.isFinite(proj.room.lightAngleDeg)) proj.room.lightAngleDeg = 35;
    }
    return proj;
  }

  function pushUndo() {
    undoStack.push(JSON.stringify(state));
    if (undoStack.length > 25) undoStack.shift();
    redoStack = [];
    scheduleSave();
  }
  function getActiveDesign(proj = state) { return proj.designs.find(d => d.id === proj.activeDesignId) || proj.designs[0]; }
  function getColorway(d, id) { return d.colorways.find(c => c.id === id) || d.colorways[0]; }
  function invalidateCaches() { tileCache.clear(); galleryBandCache.clear(); }

  /* =========================================================
     Image Loading, Masking (OKLab K-Means++) & Textures
     ========================================================= */
  function loadImage(dataUrl) {
    if (!dataUrl) return Promise.resolve(null);
    if (!isAllowedImageSource(dataUrl, { allowEmpty: false })) {
      return Promise.reject(new Error('مصدر الصورة غير مسموح به أو يتجاوز الحد الأقصى'));
    }
    if (imageCache.has(dataUrl)) return Promise.resolve(imageCache.get(dataUrl));
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const nw = img.naturalWidth || img.width;
        const nh = img.naturalHeight || img.height;
        if (nw <= 0 || nh <= 0 || nw > MAX_IMAGE_DIMENSION || nh > MAX_IMAGE_DIMENSION) {
          return reject(new Error('أبعاد الصورة غير صالحة أو تتجاوز الحد المسموح'));
        }
        imageCache.set(dataUrl, img);
        resolve(img);
      };
      img.onerror = () => reject(new Error('تعذر فك ترميز الصورة'));
      img.src = dataUrl;
    });
  }
  function encodeMask(u8) {
    let s = '';
    for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
    return btoa(s);
  }
  function decodeMask(b64, len) {
    if (!b64) return new Uint8Array(len);
    const s = atob(b64);
    const u = new Uint8Array(len);
    for (let i = 0; i < Math.min(len, s.length); i++) u[i] = s.charCodeAt(i);
    return u;
  }

  async function buildAutoMasks(design, k = 6) {
    const img = await loadImage(design.srcDataUrl);
    if (!img) return;
    const w = Math.max(1, Math.round(design.crop.w || img.width));
    const h = Math.max(1, Math.round(design.crop.h || img.height));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cx = c.getContext('2d');
    cx.drawImage(img, design.crop.x, design.crop.y, w, h, 0, 0, w, h);
    const idObj = cx.getImageData(0, 0, w, h);
    const id = idObj.data;

    // Extract primary dyes via deterministic K-Means++ in OKLab color space
    const clusters = extractOklabPaletteFromImageData(idObj, clamp(k, 2, 8));
    if (!clusters.length) return;

    const masks = clusters.map((cl, i) => ({
      id: uid('m'),
      name: i === 0 ? 'الخلفية الرئيسية' : i === 1 ? 'الزخرفة الأولى' : `صبغة ${i + 1}`,
      color: cl.hex,
      baseLab: cl.lab,
      locked: false,
      w,
      h,
      cov: new Uint8Array(w * h)
    }));

    for (let p = 0; p < w * h; p++) {
      const i = p * 4;
      if (id[i + 3] < 10) continue;
      const lab = rgbToOklab(id[i], id[i + 1], id[i + 2]);
      let best = 0;
      let bd = Infinity;
      for (let m = 0; m < clusters.length; m++) {
        const d = oklabDistSq(lab, clusters[m].lab);
        if (d < bd) {
          bd = d;
          best = m;
        }
      }
      masks[best].cov[p] = 255;
    }

    design.masks = masks.map(m => {
      let cnt = 0;
      for (let i = 0; i < m.cov.length; i++) if (m.cov[i] > 127) cnt++;
      return {
        id: m.id,
        name: m.name,
        color: m.color,
        baseLab: m.baseLab,
        locked: m.locked,
        w: m.w,
        h: m.h,
        areaPct: ((cnt / Math.max(1, w * h)) * 100).toFixed(1),
        data: encodeMask(m.cov)
      };
    });

    activeMaskId = design.masks[0]?.id || null;
    // Keep colorway 0 mapped to its extracted natural OKLab colors; alternate others from yarn bank
    design.colorways.forEach((cw, ci) => {
      cw.assignments = {};
      design.masks.forEach((m, mi) => {
        if (ci === 0) cw.assignments[m.id] = m.color;
        else cw.assignments[m.id] = state.yarns[(mi + ci) % state.yarns.length].color;
      });
      cw.version = (cw.version || 1) + 1;
    });
    invalidateCaches();
  }

  async function renderTextureCanvas(design, colorwayId, opts = {}) {
    const cache = opts.cache || tileCache;
    const cw = getColorway(design, colorwayId);
    const assignSig = Object.entries(cw.assignments || {}).sort().map(([k, v]) => `${k}=${v}`).join(',');
    const scope = opts.cacheScope || 'active';
    const sp = design.shadowPreserve ?? 0.68;
    const key = `${scope}:${design.id}_${cw.id}_v${cw.version || 1}_${assignSig}_${design.renderMode}_${design.weaveStrength}_${sp}_${design.rotationDeg}_${design.crop.x}_${design.crop.y}_${design.crop.w}_${design.crop.h}`;
    if (!opts.fresh && cache.has(key)) return cache.get(key);

    const img = await loadImage(design.srcDataUrl);
    if (!img) return null;
    const w = Math.max(1, Math.round(design.crop.w || img.width));
    const h = Math.max(1, Math.round(design.crop.h || img.height));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cx = c.getContext('2d');
    cx.drawImage(img, design.crop.x, design.crop.y, w, h, 0, 0, w, h);
    let data = cx.getImageData(0, 0, w, h);

    const lockedCombined = new Uint8Array(w * h);
    for (const m of design.masks) {
      if (m.w !== w || m.h !== h) continue;
      if (m.locked) {
        const cov = decodeMask(m.data, w * h);
        for (let i = 0; i < cov.length; i++) if (cov[i] > 127) lockedCombined[i] = 1;
      }
    }

    for (const m of design.masks) {
      if (m.w !== w || m.h !== h || m.locked) continue;
      const targetHex = cw.assignments[m.id];
      if (!targetHex) continue;
      const cov = decodeMask(m.data, w * h);
      // Skip OKLab recolor if assigned color matches original extracted dye exactly (fast path)
      if (targetHex.toLowerCase() === (m.color || '').toLowerCase()) continue;
      data = paintRegionOklab(data, cov, lockedCombined, hexToRgb(targetHex), sp, m.baseLab || null);
    }

    if (design.renderMode === 'weave') {
      const s = clamp(design.weaveStrength ?? 0.35, 0, 1);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const n = ((Math.sin(x * 1.9) * Math.cos(y * 1.9)) * 0.5 + ((x + y) % 2 === 0 ? 0.25 : -0.25)) * 26 * s;
          data.data[i] = clamp(data.data[i] + n, 0, 255);
          data.data[i + 1] = clamp(data.data[i + 1] + n, 0, 255);
          data.data[i + 2] = clamp(data.data[i + 2] + n, 0, 255);
        }
      }
    }
    cx.putImageData(data, 0, 0);

    let out = c;
    if (design.rotationDeg) {
      out = document.createElement('canvas');
      const swap = (design.rotationDeg % 180) !== 0;
      out.width = swap ? h : w;
      out.height = swap ? w : h;
      const oc = out.getContext('2d');
      oc.translate(out.width / 2, out.height / 2);
      oc.rotate((design.rotationDeg * Math.PI) / 180);
      oc.drawImage(c, -w / 2, -h / 2);
    }
    cache.set(key, out);
    return out;
  }

  function getRotatedTileCanvas(src, deg) {
    const norm = ((Number(deg) || 0) % 360 + 360) % 360;
    const rot = norm === 90 ? 90 : norm === 180 ? 180 : norm === 270 ? 270 : 0;
    if (rot === 0 || !src) return src;
    const swap = rot === 90 || rot === 270;
    const w = src.naturalWidth || src.width || 1;
    const h = src.naturalHeight || src.height || 1;
    const rotC = document.createElement('canvas');
    rotC.width = swap ? h : w;
    rotC.height = swap ? w : h;
    const rcx = rotC.getContext('2d');
    rcx.imageSmoothingEnabled = true;
    rcx.imageSmoothingQuality = 'high';
    rcx.translate(rotC.width / 2, rotC.height / 2);
    rcx.rotate((rot * Math.PI) / 180);
    rcx.drawImage(src, -w / 2, -h / 2);
    return rotC;
  }

  async function renderRollRegion(rollOrResolved, rectCm, targetPx, options = {}) {
    const project = options.project || state;
    const out = document.createElement('canvas');
    out.width = Math.max(1, Math.round(targetPx.w));
    out.height = Math.max(1, Math.round(targetPx.h));
    const c = out.getContext('2d');
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = 'high';
    c.fillStyle = '#181c24';
    c.fillRect(0, 0, out.width, out.height);

    if (rollOrResolved.galleryRoll) {
      const surface = await renderGalleryPhysicalSurface(rollOrResolved, rollOrResolved.uv, rectCm,
        out.height, out.width, project, options);
      c.setTransform(0, 1, 1, 0, 0, 0);
      c.drawImage(surface, 0, 0);
      c.resetTransform();
      return out;
    }

    // Custom standalone roll rendering driven directly by computeRollUvMetrics
    if (rollOrResolved.isCustomUpload && rollOrResolved.customDataUrl) {
      const img = await loadImage(rollOrResolved.customDataUrl);
      if (!img) return out;
      const uv = rollOrResolved.uv || computeRollUvMetrics(rollOrResolved.galleryRoll || {});
      const repVcm = Math.max(5, uv.effectiveRepeatWidthM * 100);
      const repUcm = Math.max(5, uv.effectiveRepeatLengthM * 100);
      const tile = getRotatedTileCanvas(img, uv.orientationDeg || 0);

      const sx = out.width / Math.max(1, rectCm.w);
      const sy = out.height / Math.max(1, rectCm.h);
      c.save();
      c.scale(sx, sy);
      c.translate(-rectCm.u, -rectCm.v);
      fillRollZone(c, tile, { x: 0, y: 0, w: rectCm.u + rectCm.w + repUcm, h: rectCm.v + rectCm.h + repVcm }, repUcm, repVcm, 0, 0);
      c.restore();
      return out;
    }

    const sx = out.width / Math.max(1, rectCm.w);
    const sy = out.height / Math.max(1, rectCm.h);
    c.save();
    c.scale(sx, sy);
    c.translate(-rectCm.u, -rectCm.v);

    const uvOverride = rollOrResolved.uv;
    const zones = [...(rollOrResolved.zones || [])].sort((a, b) => (a.layer || 0) - (b.layer || 0));
    for (const z of zones) {
      if (z.x + z.w <= rectCm.u || z.x >= rectCm.u + rectCm.w || z.y + z.h <= rectCm.v || z.y >= rectCm.v + rectCm.h) continue;
      const ref = resolveDesignAndColorway(project, z.designId, z.colorwayId);
      if (!ref.ok) {
        c.fillStyle = 'rgba(226,85,85,0.45)';
        c.fillRect(z.x, z.y, z.w, z.h);
        continue;
      }
      const rawTile = await renderTextureCanvas(ref.design, ref.colorway.id, options);
      if (!rawTile) continue;
      if (ref.design.type === 'rug') {
        c.drawImage(rawTile, z.x, z.y, z.w, z.h);
      } else {
        const isPrimary = rollOrResolved.targetZoneId && z.id === rollOrResolved.targetZoneId;
        const rotDeg = isPrimary && uvOverride ? (uvOverride.orientationDeg || 0) : (z.rotDeg || 0);
        const tile = getRotatedTileCanvas(rawTile, rotDeg);
        const swap = isPrimary && uvOverride ? uvOverride.isRotated90 : ((rotDeg % 180) !== 0);
        let repU = swap ? z.repeatWCm : z.repeatHCm;
        let repV = swap ? z.repeatHCm : z.repeatWCm;
        if (isPrimary && uvOverride) {
          repU = uvOverride.effectiveRepeatLengthM * 100;
          repV = uvOverride.effectiveRepeatWidthM * 100;
        }
        const offX = z.anchor === 'zone' ? z.x + (z.offsetX || 0) : (z.offsetX || 0);
        const offY = z.anchor === 'zone' ? z.y + (z.offsetY || 0) : (z.offsetY || 0);
        fillRollZone(c, tile, z, repU, repV, offX, offY);
      }
    }
    c.restore();
    return out;
  }

  /* =========================================================
     Unified Strip Planner for Rooms Wider Than the Roll
     ========================================================= */
  function computeRoomStrips(rm, roll) {
    const dir = rm.layoutDir === 90 ? 90 : 0;
    const rollW = Math.max(1, roll.widthCm);
    const rollL = Math.max(0, roll.lengthCm);
    const strips = [];
    let consumedV = 0;

    if (dir === 0) {
      const cutLen = rm.depthCm;
      for (let x = 0; x < rm.widthCm; x += rollW) {
        const w = Math.min(rollW, rm.widthCm - x);
        const available = consumedV + cutLen <= rollL;
        strips.push({
          dst: { x, y: 0, w, h: cutLen },
          src: { u: 0, v: consumedV, w, h: cutLen },
          dir: 0,
          cutLengthCm: cutLen,
          seamPosCm: x > 0 ? x : null,
          covered: available
        });
        if (available) consumedV += cutLen;
      }
    } else {
      const cutLen = rm.widthCm;
      for (let y = 0; y < rm.depthCm; y += rollW) {
        const h = Math.min(rollW, rm.depthCm - y);
        const available = consumedV + cutLen <= rollL;
        strips.push({
          dst: { x: 0, y, w: cutLen, h },
          src: { u: 0, v: consumedV, w: h, h: cutLen },
          dir: 90,
          cutLengthCm: cutLen,
          seamPosCm: y > 0 ? y : null,
          covered: available
        });
        if (available) consumedV += cutLen;
      }
    }

    const coveredAreaM2 = strips.filter(s => s.covered).reduce((acc, s) => acc + (s.dst.w * s.dst.h) / 10000, 0);
    const floorAreaM2 = (rm.widthCm * rm.depthCm) / 10000;
    return {
      strips,
      coveredAreaM2,
      floorAreaM2,
      missingAreaM2: Math.max(0, floorAreaM2 - coveredAreaM2),
      consumedV,
      remainingV: Math.max(0, rollL - consumedV),
      seams: strips.filter(s => s.seamPosCm !== null).map(s => s.seamPosCm)
    };
  }

  function getPlacedPieces(rm) {
    if (!rm.hallMode) return [{ x: rm.pieceXCm, y: rm.pieceYCm, w: rm.pieceWCm, h: rm.pieceHCm }];
    const pieces = [];
    const pw = rm.pieceWCm, ph = rm.pieceHCm, gap = rm.gapCm;
    const cols = Math.floor((rm.widthCm + gap) / (pw + gap));
    const rows = Math.floor((rm.depthCm + gap) / (ph + gap));
    for (let ry = 0; ry < rows; ry++) {
      for (let rx = 0; rx < cols; rx++) {
        const x0 = rx * (pw + gap), y0 = ry * (ph + gap);
        if (rm.obstacleOn) {
          const ob = rm.obstacle;
          if (x0 < ob.x + ob.w && x0 + pw > ob.x && y0 < ob.y + ob.h && y0 + ph > ob.y) continue;
        }
        pieces.push({ x: x0, y: y0, w: pw, h: ph });
      }
    }
    return pieces;
  }

  /* =========================================================
     Swatch Snapshots & Commercial Bridge
     ========================================================= */
  async function createSwatchSnapshot({ project = state, sourceType, galleryRollId, designId, colorwayId, cutU, cutV, wCm, hCm, sku, unitPricePerM2 }) {
    const pxW = Math.max(120, Math.min(800, Math.round(wCm * 10)));
    const pxH = Math.max(120, Math.min(800, Math.round(hCm * 10)));
    let snapCanvas;
    let sourceZones = [];
    let commercialLink;

    if (sourceType === 'roll-crop' && galleryRollId) {
      const resolved = resolveRollAppearance(project, galleryRollId);
      snapCanvas = await renderRollRegion(resolved, { u: cutU, v: cutV, w: wCm, h: hCm }, { w: pxW, h: pxH }, { project, fresh: true });
      if (resolved.isCustomUpload) {
        sourceZones = [{ zoneId: null, name: 'رول مخصص مستقل', designId: null, colorwayId: null, colorwayVersion: 1 }];
        commercialLink = {
          designId: null,
          colorwayId: null,
          designCode: 'CUSTOM',
          colorwayCode: 'ROLL',
          sku: sanitizeCustomRollSku(sku || resolved.galleryRoll?.customSku) || 'مخصص بدون SKU',
          title: resolved.galleryRoll?.name || 'رول مخصص',
          widthCm: wCm,
          heightCm: hCm,
          revisionId: `CUSTOM-${resolved.galleryRoll?.id?.slice(-4) || '0000'}`,
          physicalFingerprint: resolved.signature.slice(0, 8).toUpperCase(),
          unitPricePerM2: Number(unitPricePerM2) || 145,
          pileHeightMm: 11,
          material: 'رول مخصص مرفوع',
          linkedAt: new Date().toISOString()
        };
      } else {
        sourceZones = [resolved.primaryZone].filter(Boolean)
          .map(z => ({ zoneId: z.id, name: z.name, designId: z.designId, colorwayId: z.colorwayId, colorwayVersion: z.colorwayVersion }));
        const pDesign = resolved.primaryZone?.design || getActiveDesign(project);
        const pCw = resolved.primaryZone?.colorway || getColorway(pDesign, pDesign.activeColorwayId);
        commercialLink = createCommercialLink(pDesign, pCw, { sku, widthCm: wCm, heightCm: hCm, unitPricePerM2 });
      }
    } else {
      const ref = resolveDesignAndColorway(project, designId, colorwayId);
      if (!ref.ok) throw new Error(ref.reason);
      snapCanvas = await renderTextureCanvas(ref.design, ref.colorway.id, { project, fresh: true });
      sourceZones = [{ zoneId: null, name: 'التصميم كاملًا', designId: ref.design.id, colorwayId: ref.colorway.id, colorwayVersion: ref.colorway.version || 1 }];
      commercialLink = createCommercialLink(ref.design, ref.colorway, { sku, unitPricePerM2 });
    }

    return {
      snapshotDataUrl: snapCanvas ? snapCanvas.toDataURL('image/png') : null,
      sourceZones,
      commercialLink,
      capturedAt: new Date().toISOString()
    };
  }

  async function renderSwatchCanvas(sw, targetPx, project = state, opts = {}) {
    if (sw.snapshotDataUrl && !opts.ignoreSnapshot) {
      const img = await loadImage(sw.snapshotDataUrl);
      if (img) return img;
    }
    if (sw.sourceType === 'roll-crop' && sw.galleryRollId) {
      const resolved = resolveRollAppearance(project, sw.galleryRollId);
      return await renderRollRegion(resolved, { u: sw.cutU || 0, v: sw.cutV || 0, w: sw.w, h: sw.h }, targetPx, { project, ...opts });
    }
    const ref = resolveDesignAndColorway(project, sw.designId, sw.colorwayId);
    if (!ref.ok) return null;
    return await renderTextureCanvas(ref.design, ref.colorway.id, { project, ...opts });
  }

  /* =========================================================
     Stage Renderers
     ========================================================= */
  const canvas = document.getElementById('mainCanvas');
  const ctx = canvas.getContext('2d');
  const bookView = document.getElementById('bookView');
  const flipBookView = document.getElementById('flipBookView');
  const viewport = document.getElementById('viewport');
  const galleryQuickViews = document.getElementById('galleryQuickViews');
  const legacyCanvasSize = { width: canvas.width, height: canvas.height };

  function syncGalleryQuickViews() {
    const gallery = currentStage === 'gallery';
    galleryQuickViews.hidden = !gallery;
    viewport.classList.toggle('gallery-viewport', gallery);
    if (gallery) {
      const preset = normalizeGallerySettings(state.gallery).viewPreset;
      galleryQuickViews.querySelectorAll('[data-gallery-view]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.galleryView === preset));
      });
    }
  }

  function setGalleryView(preset) {
    if (currentStage !== 'gallery' || !CAMERA_PRESETS.some(([id]) => id === preset)) return;
    if (state.gallery.viewPreset !== preset || viewZoom !== 1) {
      pushUndo();
      state.gallery.viewPreset = preset;
      viewZoom = 1;
    }
    return renderAll();
  }
  galleryQuickViews.addEventListener('click', event => {
    const button = event.target.closest('[data-gallery-view]');
    if (button) setGalleryView(button.dataset.galleryView);
  });

  // Keep drawing coordinates at the actual viewport aspect, never CSS-stretch
  // the old fixed frame. A minimum logical size keeps labels usable on small
  // screens; a uniform upper cap prevents excessive software rendering costs.
  function resizeGalleryCanvas() {
    const gallery = currentStage === 'gallery';
    let {width, height} = legacyCanvasSize;
    if (gallery) {
      const style = getComputedStyle(canvas);
      const w = canvas.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const h = canvas.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      if (w < 2 || h < 2) return false;
      const scale = Math.min(Math.max(1, 480/w, 400/h), 2560/Math.max(w,h));
      width = Math.max(1, Math.round(w*scale));
      height = Math.max(1, Math.round(h*scale));
    }
    if (canvas.width === width && canvas.height === height) return false;
    if (gallery) {
      // Invalidate asynchronous frames and old click targets when size changes.
      galleryRenderRevision++;
      galleryHitBoxes = [];
      galleryDrag = null;
    }
    canvas.width = width;
    canvas.height = height;
    return true;
  }

  let galleryResizeTimer;
  const galleryResizeObserver = new ResizeObserver(() => {
    if (currentStage !== 'gallery' || !state) return;
    clearTimeout(galleryResizeTimer);
    galleryResizeTimer = setTimeout(() => {
      if (currentStage === 'gallery' && resizeGalleryCanvas()) render();
    }, 100);
  });
  galleryResizeObserver.observe(viewport);


  async function render() {
    if (!state) return;
    syncGalleryQuickViews();
    if (!selectedGalleryRollId && state.gallery.rolls.length) {
      selectedGalleryRollId = state.gallery.rolls[0].id;
    }

    const zoomDisplay = currentStage === 'room' ? roomCamera.zoom : viewZoom;
    document.getElementById('zoomLabel').textContent = `${Math.round(zoomDisplay * 100)}%`;

    const expBtn = document.getElementById('btnQuickExport');
    const expLabels = {
      source: 'تصدير الخامة',
      colors: 'تصدير التوليفة',
      roll: 'تصدير الرول',
      gallery: 'تصدير المعرض',
      room: 'تصدير الغرفة',
      catalog: catalogViewMode === 'board' ? 'تصدير البورد' : 'طباعة PDF'
    };
    expBtn.textContent = expLabels[currentStage] || 'تصدير PNG';

    if (currentStage === 'catalog' && catalogViewMode === 'flip') {
      canvas.style.display = 'none';
      bookView.style.display = 'none';
      flipBookView.style.display = 'flex';
      await renderFlipBookSpread();
      return;
    }
    if (currentStage === 'catalog' && catalogViewMode === 'book') {
      canvas.style.display = 'none';
      flipBookView.style.display = 'none';
      bookView.style.display = 'block';
      await renderBookHTML(state, bookView);
      return;
    }

    flipBookView.style.display = 'none';
    bookView.style.display = 'none';
    canvas.style.display = 'block';
    resizeGalleryCanvas();

    const d = getActiveDesign();
    if (currentStage === 'source') await drawSourceStage(ctx, canvas.width, canvas.height, d);
    else if (currentStage === 'colors') await drawColorsStage(ctx, canvas.width, canvas.height, d);
    else if (currentStage === 'roll') await drawRollStage(ctx, canvas.width, canvas.height);
    else if (currentStage === 'gallery') await drawGalleryStage(ctx, canvas.width, canvas.height, 'editor', state);
    else if (currentStage === 'room') await drawRoomStage(ctx, canvas.width, canvas.height);
    else if (currentStage === 'catalog') await drawBoardStage(ctx, canvas.width, canvas.height, 'editor', state);
  }

  async function drawSourceStage(c, W, H, d) {
    c.fillStyle = '#0c1017';
    c.fillRect(0, 0, W, H);
    const img = await loadImage(d.srcDataUrl);
    if (!img) return;
    const pad = 44;
    const sc = Math.min((W - pad * 2) / img.width, (H - pad * 2) / img.height) * viewZoom;
    const dw = img.width * sc;
    const dh = img.height * sc;
    const ox = (W - dw) / 2;
    const oy = (H - dh) / 2;
    c.drawImage(img, ox, oy, dw, dh);

    // Draw perspective quad outline
    c.save();
    c.strokeStyle = '#1fb89a';
    c.lineWidth = 1.6;
    c.beginPath();
    d.perspectivePts.forEach((p, idx) => {
      const px = ox + p.x * sc;
      const py = oy + p.y * sc;
      if (idx === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    });
    c.closePath();
    c.stroke();

    // Crop box
    c.strokeStyle = '#d4af37';
    c.lineWidth = 1.6;
    c.setLineDash([7, 4]);
    c.strokeRect(ox + d.crop.x * sc, oy + d.crop.y * sc, d.crop.w * sc, d.crop.h * sc);
    c.restore();

    d.perspectivePts.forEach((p, i) => {
      const px = ox + p.x * sc;
      const py = oy + p.y * sc;
      c.fillStyle = '#1fb89a';
      c.strokeStyle = '#fff';
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(px, py, 7, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = '#fff';
      c.font = 'bold 11px sans-serif';
      c.fillText(String(i + 1), px + 10, py - 8);
    });

    const cw = getColorway(d, d.activeColorwayId);
    const fp = computePhysicalFingerprint(d, cw);
    const effDims = computeEffectivePhysicalDims(d);
    const dimLabel = effDims.axesSwapped
      ? `${effDims.widthCm}×${effDims.heightCm} سم (فعّال ${d.rotationDeg}°)`
      : `${d.widthCm}×${d.heightCm} سم`;
    c.fillStyle = '#a4b0c3';
    c.font = '12px Cairo, sans-serif';
    c.textAlign = 'left';
    c.fillText(`${d.name}  ·  ${img.width}×${img.height} px  ·  ${dimLabel}  ·  FP #${fp}`, 18, 24);
    sourceTransform = { ox, oy, scale: sc, imgW: img.width, imgH: img.height };
  }

  async function drawColorsStage(c, W, H, d) {
    c.fillStyle = '#0c1017';
    c.fillRect(0, 0, W, H);
    const tex = await renderTextureCanvas(d, d.activeColorwayId);
    const orig = await loadImage(d.srcDataUrl);
    if (!tex || !orig) return;

    const gap = 22, pad = 36;
    const availW = (W - pad * 2 - gap) / 2;
    const availH = H - pad * 2 - 22;
    const sc = Math.min(availW / tex.width, availH / tex.height) * viewZoom;
    const dw = tex.width * sc;
    const dh = tex.height * sc;
    const xOrig = pad;
    const y = (H - dh) / 2 + 12;
    const xEdit = pad + availW + gap;

    c.drawImage(orig, d.crop.x, d.crop.y, d.crop.w, d.crop.h, xOrig, y, dw, dh);
    c.drawImage(tex, xEdit, y, dw, dh);

    if (maskOverlayVisible && activeMaskId) {
      const m = d.masks.find(x => x.id === activeMaskId);
      if (m && m.w === tex.width && m.h === tex.height) {
        const cov = decodeMask(m.data, m.w * m.h);
        const mc = document.createElement('canvas');
        mc.width = m.w;
        mc.height = m.h;
        const mctx = mc.getContext('2d');
        const mid = mctx.createImageData(m.w, m.h);
        for (let p = 0; p < cov.length; p++) {
          if (cov[p] > 10) {
            mid.data[p * 4] = 31;
            mid.data[p * 4 + 1] = 184;
            mid.data[p * 4 + 2] = 154;
            mid.data[p * 4 + 3] = Math.round(cov[p] * 0.42);
          }
        }
        mctx.putImageData(mid, 0, 0);
        c.drawImage(mc, xEdit, y, dw, dh);
      }
    }

    const cw = getColorway(d, d.activeColorwayId);
    c.textAlign = 'left';
    c.fillStyle = '#e6dcc5';
    c.font = 'bold 13px Cairo, sans-serif';
    c.fillText('الأصل', xOrig, y - 10);
    c.fillText(`OKLab · ${cw.name} (${cw.code}) · حفظ الظل ${Math.round((d.shadowPreserve ?? 0.68) * 100)}%`, xEdit, y - 10);
    colorEditRect = { x: xEdit, y, w: dw, h: dh, texW: tex.width, texH: tex.height };
  }

  async function drawRollStage(c, W, H) {
    c.fillStyle = '#0c1017';
    c.fillRect(0, 0, W, H);
    const r = state.roll;
    const viewLen = Math.min(r.lengthCm, 600);
    const pad = 54;
    const sc = Math.min((W - pad * 2) / r.widthCm, (H - pad * 2) / viewLen) * viewZoom;
    const rw = r.widthCm * sc;
    const rh = viewLen * sc;
    const ox = (W - rw) / 2;
    const oy = (H - rh) / 2;
    const surf = await renderRollRegion(r, { u: 0, v: 0, w: r.widthCm, h: viewLen }, { w: Math.max(120, rw), h: Math.max(120, rh) });
    c.drawImage(surf, ox, oy, rw, rh);

    c.strokeStyle = '#6c7a93';
    c.lineWidth = 1;
    c.fillStyle = '#cbd5e1';
    c.font = '10.5px sans-serif';
    c.textAlign = 'left';
    for (let x = 0; x <= r.widthCm; x += 40) {
      const px = ox + x * sc;
      c.beginPath();
      c.moveTo(px, oy);
      c.lineTo(px, oy - 7);
      c.stroke();
      c.fillText(`${x}`, px - 8, oy - 11);
    }
    for (let y = 0; y <= viewLen; y += 100) {
      const py = oy + y * sc;
      c.beginPath();
      c.moveTo(ox, py);
      c.lineTo(ox - 7, py);
      c.stroke();
      c.fillText(`${y}`, ox - 32, py + 4);
    }
    const zSel = r.zones.find(z => z.id === activeRollZoneId);
    if (zSel) {
      c.strokeStyle = '#d4af37';
      c.lineWidth = 2;
      c.strokeRect(ox + zSel.x * sc, oy + zSel.y * sc, zSel.w * sc, Math.min(viewLen, zSel.h) * sc);
    }
    c.fillStyle = '#a4b0c3';
    c.font = '12px Cairo, sans-serif';
    c.fillText(`المرجع الموحد: u (عرض الخامة) = ${r.widthCm} سم  ·  v (طول الخامة المتاح) = ${r.lengthCm} سم`, 18, 22);
  }

  /* =========================================================
     Photorealistic Cylindrical Roll Gallery Engine (Canvas 2D)
     - Zero-distortion physical UV mapping (X = arc v cm, Y = height u cm)
     - Full-resolution cached band sampling (no 104px strip cap, no 380px squash)
     - True 3D perspective curvature, studio lighting, pile microtexture & spiral caps
     - Unified preview & high-res export pipeline
     ========================================================= */
  function getGalleryPileTile() {
    if (!cachedPileTile) {
      cachedPileTile = {
        metrics: computePhysicalWeaveFrequency('cut_pile', 1.0),
        data: buildPileWeaveTileData({
          pileType: 'cut_pile',
          pileDirectionDeg: 12,
          roughness: 0.86,
          sheen: 0.18,
          surfaceVariation: 0.24
        }, 64)
      };
    }
    return cachedPileTile;
  }

  function extractGalleryBandBuffer(tileCanvas, rotDeg, maxDim, contrast, preserveColor) {
    const rot = getRotatedTileCanvas(tileCanvas, rotDeg);
    const srcW = rot.naturalWidth || rot.width || 1;
    const srcH = rot.naturalHeight || rot.height || 1;
    const scale = Math.min(1, maxDim / Math.max(srcW, srcH, 1));
    const dw = Math.max(8, Math.round(srcW * scale));
    const dh = Math.max(8, Math.round(srcH * scale));
    const cv = document.createElement('canvas');
    cv.width = dw;
    cv.height = dh;
    const cx = cv.getContext('2d');
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(rot, 0, 0, dw, dh);
    if (!preserveColor) {
      applyContrastAndSharpen(cx, dw, dh, contrast, 0.18);
    }
    return {
      canvas: cv,
      w: dw,
      h: dh,
      data: cx.getImageData(0, 0, dw, dh).data
    };
  }

  async function buildGalleryRollBands(resolved, uv, maxDim, contrast, preserveColor, opts = {}) {
    const project = opts.project || state;
    const heightCm = uv.heightM * 100;
    const cacheKey = `${resolved.signature}|h${heightCm.toFixed(1)}|o${uv.orientationDeg}|rw${uv.effectiveRepeatWidthM.toFixed(3)}|rl${uv.effectiveRepeatLengthM.toFixed(3)}|d${maxDim}|c${contrast.toFixed(2)}|p${preserveColor ? 1 : 0}|crop${JSON.stringify(resolved.galleryRoll?.cropRect)}|plain${resolved.galleryRoll?.plainCarpet}:${resolved.galleryRoll?.plainDetail}`;
    if (!opts.fresh && galleryBandCache.has(cacheKey)) {
      return galleryBandCache.get(cacheKey);
    }

    const bands=[];
    const tile=await getGalleryUnit(resolved,resolved.galleryRoll||{},uv.orientationDeg,{project,...opts},null);
    if(tile){
      const buf=extractGalleryBandBuffer(tile,0,maxDim,contrast,preserveColor);
      bands.push({y0Cm:0,y1Cm:heightCm,repVCm:uv.effectiveRepeatWidthM*100,
        repUCm:uv.effectiveRepeatLengthM*100,offVCm:0,offUCm:0,isRug:false,isPrimary:true,...buf});
    }

    if (galleryBandCache.size > 48) {
      const oldestKey = galleryBandCache.keys().next().value;
      galleryBandCache.delete(oldestKey);
    }
    galleryBandCache.set(cacheKey, bands);
    return bands;
  }

  function sampleBilinearRgba(data, w, h, tx, ty, wrapX = true, wrapY = true) {
    let sx = wrapX ? posMod(tx, w) : clamp(tx, 0, w - 1.001);
    let sy = wrapY ? posMod(ty, h) : clamp(ty, 0, h - 1.001);
    const x0 = Math.floor(sx);
    const y0 = Math.floor(sy);
    const x1 = wrapX ? (x0 + 1) % w : Math.min(w - 1, x0 + 1);
    const y1 = wrapY ? (y0 + 1) % h : Math.min(h - 1, y0 + 1);
    const fx = sx - x0;
    const fy = sy - y0;
    const i00 = (y0 * w + x0) * 4;
    const i10 = (y0 * w + x1) * 4;
    const i01 = (y1 * w + x0) * 4;
    const i11 = (y1 * w + x1) * 4;
    const w00 = (1 - fx) * (1 - fy);
    const w10 = fx * (1 - fy);
    const w01 = (1 - fx) * fy;
    const w11 = fx * fy;
    return [
      data[i00] * w00 + data[i10] * w10 + data[i01] * w01 + data[i11] * w11,
      data[i00 + 1] * w00 + data[i10 + 1] * w10 + data[i01 + 1] * w01 + data[i11 + 1] * w11,
      data[i00 + 2] * w00 + data[i10 + 2] * w10 + data[i01 + 2] * w01 + data[i11 + 2] * w11
    ];
  }

  function sampleGalleryBandsAt(bands, uCm, vCm, vSpanForRug = 160) {
    if (!bands.length) return [60, 66, 78];
    let band = bands[0];
    for (let i = 0; i < bands.length; i++) {
      if (uCm >= bands[i].y0Cm && uCm <= bands[i].y1Cm) {
        band = bands[i];
        break;
      }
      if (uCm > bands[i].y1Cm) band = bands[i];
    }
    const localU = uCm - band.offUCm;
    const localV = vCm - band.offVCm;
    if (band.isRug) {
      const uNorm = (uCm - band.y0Cm) / Math.max(1, band.y1Cm - band.y0Cm);
      const vNorm = posMod(localV, vSpanForRug) / Math.max(1, vSpanForRug);
      return sampleBilinearRgba(band.data, band.w, band.h, vNorm * (band.w - 1), uNorm * (band.h - 1), true, false);
    }
    const tx = (posMod(localV, band.repVCm) / band.repVCm) * band.w;
    const ty = (posMod(localU, band.repUCm) / band.repUCm) * band.h;
    return sampleBilinearRgba(band.data, band.w, band.h, tx, ty, true, true);
  }

  function drawGalleryBackdrop(c, W, H, template, strictNeutral, plinthY, plinthH) {
    if (strictNeutral) {
      c.fillStyle = '#1b2029';
      c.fillRect(0, 0, W, H);
      c.fillStyle = '#252b36';
      c.fillRect(0, plinthY, W, plinthH);
      c.fillStyle = '#141820';
      c.fillRect(0, plinthY + plinthH, W, H - plinthY - plinthH);
      c.fillStyle = 'rgba(255,255,255,0.08)';
      c.fillRect(0, plinthY, W, 1);
      return;
    }

    if (template === 'bright') {
      // Crisp contemporary daylight showroom
      const wallG = c.createLinearGradient(0, 0, 0, plinthY);
      wallG.addColorStop(0, '#dfe5ee');
      wallG.addColorStop(0.62, '#eef2f6');
      wallG.addColorStop(1, '#d3dae5');
      c.fillStyle = wallG;
      c.fillRect(0, 0, W, plinthY);

      // Subtle architectural fluted wall panels
      c.fillStyle = 'rgba(120, 134, 156, 0.065)';
      const step = Math.max(18, Math.round(W / 38));
      for (let x = 0; x < W; x += step) {
        c.fillRect(x, 0, 2, plinthY);
        c.fillStyle = 'rgba(255,255,255,0.28)';
        c.fillRect(x + 2, 0, 2, plinthY);
        c.fillStyle = 'rgba(120, 134, 156, 0.065)';
      }

      // Soft skylight overhead wash
      const sky = c.createRadialGradient(W * 0.42, -H * 0.05, 10, W * 0.42, H * 0.25, W * 0.65);
      sky.addColorStop(0, 'rgba(255,255,255,0.58)');
      sky.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = sky;
      c.fillRect(0, 0, W, plinthY);

      // Plinth deck (deeper shelf so wide rolls rest firmly inside deck)
      const deckTop = plinthY - Math.max(18, Math.round(H * 0.032));
      const deckFront = plinthY + 8;
      const deckG = c.createLinearGradient(0, deckTop, 0, deckFront);
      deckG.addColorStop(0, '#c8d0dc');
      deckG.addColorStop(0.55, '#dce2ea');
      deckG.addColorStop(1, '#eef2f6');
      c.fillStyle = deckG;
      c.fillRect(0, deckTop, W, deckFront - deckTop);
      c.fillStyle = 'rgba(0,0,0,0.06)';
      c.fillRect(0, deckTop, W, 1.5);

      const frontG = c.createLinearGradient(0, deckFront, 0, plinthY + plinthH);
      frontG.addColorStop(0, '#b5bfce');
      frontG.addColorStop(1, '#8f9bb0');
      c.fillStyle = frontG;
      c.fillRect(0, deckFront, W, plinthY + plinthH - deckFront);
      c.fillStyle = 'rgba(255,255,255,0.65)';
      c.fillRect(0, deckFront, W, 1);

      // Terrazzo floor below plinth
      const flrG = c.createLinearGradient(0, plinthY + plinthH, 0, H);
      flrG.addColorStop(0, '#c4ccda');
      flrG.addColorStop(1, '#adb7c7');
      c.fillStyle = flrG;
      c.fillRect(0, plinthY + plinthH, W, H - plinthY - plinthH);
      c.fillStyle = 'rgba(0,0,0,0.09)';
      c.fillRect(0, plinthY + plinthH, W, 3);
      return;
    }

    if (template === 'neutral') {
      // Seamless D65 neutral cyclorama studio
      const bg = c.createRadialGradient(W * 0.42, H * 0.34, 40, W * 0.42, H * 0.45, Math.max(W, H) * 0.72);
      bg.addColorStop(0, '#2c3340');
      bg.addColorStop(0.55, '#1e232e');
      bg.addColorStop(1, '#12161d');
      c.fillStyle = bg;
      c.fillRect(0, 0, W, plinthY);

      const deckTop = plinthY - Math.max(18, Math.round(H * 0.032));
      const deckFront = plinthY + 8;
      const deckG = c.createLinearGradient(0, deckTop, 0, deckFront);
      deckG.addColorStop(0, '#1b2029');
      deckG.addColorStop(0.6, '#262c38');
      deckG.addColorStop(1, '#313949');
      c.fillStyle = deckG;
      c.fillRect(0, deckTop, W, deckFront - deckTop);

      c.fillStyle = '#181c24';
      c.fillRect(0, deckFront, W, plinthY + plinthH - deckFront);
      c.fillStyle = 'rgba(255,255,255,0.11)';
      c.fillRect(0, deckFront, W, 1);

      const flrG = c.createLinearGradient(0, plinthY + plinthH, 0, H);
      flrG.addColorStop(0, '#141820');
      flrG.addColorStop(1, '#0d1016');
      c.fillStyle = flrG;
      c.fillRect(0, plinthY + plinthH, W, H - plinthY - plinthH);
      return;
    }

    // Warm architectural luxury showroom ('warm')
    const wallG = c.createLinearGradient(0, 0, 0, plinthY);
    wallG.addColorStop(0, '#1c1511');
    wallG.addColorStop(0.32, '#2f241d');
    wallG.addColorStop(0.75, '#251c16');
    wallG.addColorStop(1, '#17110d');
    c.fillStyle = wallG;
    c.fillRect(0, 0, W, plinthY);

    // Subtle vertical walnut architectural slats
    const slatPitch = Math.max(16, Math.round(W / 44));
    for (let x = 0; x < W; x += slatPitch) {
      c.fillStyle = 'rgba(255, 224, 180, 0.028)';
      c.fillRect(x, 0, 2, plinthY);
      c.fillStyle = 'rgba(0, 0, 0, 0.15)';
      c.fillRect(x + slatPitch * 0.55, 0, 2, plinthY);
    }

    // Warm ceiling soffit rail
    c.fillStyle = '#120e0b';
    c.fillRect(0, 0, W, Math.max(14, H * 0.028));
    c.fillStyle = 'rgba(212, 175, 55, 0.24)';
    c.fillRect(0, Math.max(14, H * 0.028), W, 1.5);

    // Overhead recessed spotlight cones
    const spots = [0.22, 0.42, 0.64];
    for (const sx of spots) {
      const lx = W * sx;
      const cone = c.createRadialGradient(lx, 0, 8, lx, H * 0.28, W * 0.30);
      cone.addColorStop(0, 'rgba(255, 228, 178, 0.24)');
      cone.addColorStop(0.42, 'rgba(240, 198, 130, 0.09)');
      cone.addColorStop(1, 'rgba(240, 198, 130, 0)');
      c.fillStyle = cone;
      c.fillRect(0, 0, W, plinthY);
    }

    // Travertine / dark walnut stepped display plinth (deeper deck perspective)
    const deckTop = plinthY - Math.max(20, Math.round(H * 0.036));
    const deckFront = plinthY + 8;
    const deckG = c.createLinearGradient(0, deckTop, 0, deckFront);
    deckG.addColorStop(0, '#271e17');
    deckG.addColorStop(0.55, '#46372a');
    deckG.addColorStop(1, '#5e4b39');
    c.fillStyle = deckG;
    c.fillRect(0, deckTop, W, deckFront - deckTop);
    c.fillStyle = 'rgba(0,0,0,0.35)';
    c.fillRect(0, deckTop, W, 2);

    const lipG = c.createLinearGradient(0, deckFront, 0, plinthY + plinthH);
    lipG.addColorStop(0, '#362a20');
    lipG.addColorStop(0.28, '#261d16');
    lipG.addColorStop(1, '#16100c');
    c.fillStyle = lipG;
    c.fillRect(0, deckFront, W, plinthY + plinthH - deckFront);
    c.fillStyle = 'rgba(212, 175, 55, 0.28)';
    c.fillRect(0, deckFront, W, 1);

    // Dark polished showroom floor below plinth
    const flrG = c.createLinearGradient(0, plinthY + plinthH, 0, H);
    flrG.addColorStop(0, '#120d0a');
    flrG.addColorStop(1, '#1d1611');
    c.fillStyle = flrG;
    c.fillRect(0, plinthY + plinthH, W, H - plinthY - plinthH);
  }

  /**
   * Renders a standing photorealistic carpet cylinder with:
   * - True elliptical curved top & bottom rims (orthographic 3D projection)
   * - Exact arc-length UV sampling + 2x grazing-angle supersampling
   * - Physical-scale ROKA pile microtexture + velvet anisotropic sheen
   * - Color-faithful Kelvin tinting & top/bottom ambient occlusion
   */
  function drawCylinderRollBody(c, bands, effRoll, uv, cx, floorY, rw, rh, capRy, template, strictNeutral) {
    const rx = rw / 2;
    const capCy = floorY - rh - capRy;
    const padX = 2;
    const outW = Math.max(4, Math.ceil(rw) + padX * 2);
    const topBound = Math.floor(capCy - 2);
    const botBound = Math.ceil(floorY + 2);
    const outH = Math.max(4, botBound - topBound);

    const tmp = document.createElement('canvas');
    tmp.width = outW;
    tmp.height = outH;
    const tcx = tmp.getContext('2d');
    const img = tcx.createImageData(outW, outH);
    const dbuf = img.data;

    const pile = getGalleryPileTile();
    const pData = pile.data.shadeMultipliers;
    const pSize = pile.data.sizePx;
    const tileSpanCm = pile.metrics.microTileSpanM * 100;

    const radiusCm = uv.diameterCm / 2;
    const angleRad = ((Number(effRoll.rotationDeg) || 0) * Math.PI) / 180;
    const sign = effRoll.windingSign === -1 ? -1 : 1;
    const originV = Number.isFinite(effRoll.surfaceOriginVCm) ? effRoll.surfaceOriginVCm : 0;
    const heightCm = uv.heightM * 100;
    const rugSpanCm = Math.max(80, uv.circumferenceM * 100);

    // Showroom lighting profile (respects strict neutral color-match toggle)
    let tintR = 1, tintG = 1, tintB = 1;
    let amb = 0.94, diffAmt = 0.08, sheenAmt = 0.0, rimAmt = 0.0, pileAmt = 0.0;
    if (!strictNeutral) {
      if (template === 'warm') {
        const t = kelvinToRgbTint(4750);
        tintR = 0.86 + (t[0] / 255) * 0.16;
        tintG = 0.86 + (t[1] / 255) * 0.15;
        tintB = 0.86 + (t[2] / 255) * 0.14;
        amb = 0.36;
        diffAmt = 0.74;
        sheenAmt = 0.28;
        rimAmt = 0.18;
        pileAmt = 0.38;
      } else if (template === 'bright') {
        const t = kelvinToRgbTint(6050);
        tintR = 0.90 + (t[0] / 255) * 0.11;
        tintG = 0.90 + (t[1] / 255) * 0.11;
        tintB = 0.90 + (t[2] / 255) * 0.11;
        amb = 0.48;
        diffAmt = 0.58;
        sheenAmt = 0.18;
        rimAmt = 0.13;
        pileAmt = 0.32;
      } else {
        // Neutral studio D65 — color-faithful yet unmistakably 3D
        amb = 0.46;
        diffAmt = 0.58;
        sheenAmt = 0.16;
        rimAmt = 0.12;
        pileAmt = 0.26;
      }
    }

    // Normalized studio key light direction (slightly left-front-high)
    const lx = -0.48;
    const lz = 0.877;
    const startX = cx - rx;
    const leftEdgeX = Math.floor(startX - padX);

    for (let px = 0; px < outW; px++) {
      const worldX = leftEdgeX + px + 0.5;
      const dx = worldX - cx;
      const distEdge = rx - Math.abs(dx);
      if (distEdge <= -0.75) continue;
      const alphaCov = distEdge >= 0.75 ? 1 : (distEdge + 0.75) / 1.5;

      const xNorm = clamp(dx / Math.max(0.5, rx), -0.9999, 0.9999);
      const cosTheta = Math.sqrt(Math.max(0, 1 - xNorm * xNorm));
      const sinTheta = xNorm;
      const theta = Math.asin(xNorm);

      // Orthographic curved cylinder edges matching top cap ellipse perfectly
      const yTop = capCy + capRy * cosTheta;
      const yBot = yTop + rh;

      // Cylindrical lighting terms (shared across column)
      const ndl = Math.max(0, sinTheta * lx + cosTheta * lz);
      // Soft textile wrap-diffuse prevents dead black sides while carving strong cylinder roundness
      const wrapNdl = clamp((sinTheta * lx + cosTheta * lz + 0.26) / 1.26, 0, 1);
      const diffuse = amb + diffAmt * Math.pow(wrapNdl, 0.96);
      // Subtle anisotropic velvet highlight band near key reflection
      const sheenPhase = Math.max(0, Math.cos(theta + 0.36));
      const sheen = sheenAmt * Math.pow(sheenPhase, 8);
      // Rim fill lifting right silhouette gently off dark walls
      const rim = rimAmt * Math.pow(1 - cosTheta, 2.1) * (sinTheta > 0 ? 1.0 : 0.42);
      // Gentle darkening at far grazing edges for solid cylindrical volume
      const edgeAO = strictNeutral ? 1 : 0.70 + 0.30 * Math.pow(cosTheta, 0.48);

      const vCenterCm = originV + sign * radiusCm * (angleRad + theta);
      const grazing = Math.abs(xNorm) > 0.68;

      for (let py = 0; py < outH; py++) {
        const worldY = topBound + py + 0.5;
        if (worldY < yTop - 0.8 || worldY > yBot + 0.8) continue;

        let yCov = 1;
        if (worldY < yTop + 0.8) yCov = clamp((worldY - (yTop - 0.8)) / 1.6, 0, 1);
        else if (worldY > yBot - 0.8) yCov = clamp(((yBot + 0.8) - worldY) / 1.6, 0, 1);
        const finalA = alphaCov * yCov;
        if (finalA <= 0.01) continue;

        const v01 = clamp((worldY - yTop) / Math.max(1, rh), 0, 1);
        const uCm = v01 * heightCm;

        // Grazing-angle horizontal supersampling avoids moire on curved edges
        let r, g, b;
        if (grazing) {
          const dv = (radiusCm / Math.max(1, rx)) * 0.42;
          const s0 = sampleGalleryBandsAt(bands, uCm, vCenterCm - dv, rugSpanCm);
          const s1 = sampleGalleryBandsAt(bands, uCm, vCenterCm, rugSpanCm);
          const s2 = sampleGalleryBandsAt(bands, uCm, vCenterCm + dv, rugSpanCm);
          r = (s0[0] + s1[0] * 2 + s2[0]) * 0.25;
          g = (s0[1] + s1[1] * 2 + s2[1]) * 0.25;
          b = (s0[2] + s1[2] * 2 + s2[2]) * 0.25;
        } else {
          const s = sampleGalleryBandsAt(bands, uCm, vCenterCm, rugSpanCm);
          r = s[0]; g = s[1]; b = s[2];
        }

        // Physical-scale carpet pile microtexture
        let pileMult = 1;
        if (pileAmt > 0) {
          const pxTile = Math.floor(posMod(vCenterCm, tileSpanCm) / tileSpanCm * pSize) % pSize;
          const pyTile = Math.floor(posMod(uCm, tileSpanCm) / tileSpanCm * pSize) % pSize;
          const pm = pData[pyTile * pSize + pxTile];
          pileMult = 1 + (pm - 1) * pileAmt;
        }

        // Gentle vertical studio falloff + top rim & floor contact occlusion
        const vGrad = strictNeutral ? 1 : (1.06 - v01 * 0.14);
        const topRimAO = (!strictNeutral && v01 < 0.035) ? 0.86 + (v01 / 0.035) * 0.14 : 1;
        const botAO = (!strictNeutral && v01 > 0.94) ? 0.80 + ((1 - v01) / 0.06) * 0.20 : 1;
        const lightMult = (diffuse * vGrad * edgeAO * topRimAO * botAO + rim) * pileMult;
        const specAdd = sheen * 32 * (0.45 + 0.55 * ndl);

        const di = (py * outW + px) * 4;
        dbuf[di] = clamp(Math.round(r * lightMult * tintR + specAdd * tintR), 0, 255);
        dbuf[di + 1] = clamp(Math.round(g * lightMult * tintG + specAdd * tintG), 0, 255);
        dbuf[di + 2] = clamp(Math.round(b * lightMult * tintB + specAdd * tintB), 0, 255);
        dbuf[di + 3] = Math.round(finalA * 255);
      }
    }

    tcx.putImageData(img, 0, 0);
    c.drawImage(tmp, leftEdgeX, topBound);
    return { capCy, tmp, leftEdgeX, topBound };
  }

  /**
   * Renders a realistic rolled Archimedean spiral top cap with:
   * - Real carpet top-edge yarn colors sampled from the roll itself
   * - Woven backing seam & shadow crevices between rolled turns
   * - Hollow kraft cardboard core tube with internal recessed wall shadow
   */
  function drawRollTopCap(c, bands, effRoll, uv, cx, capCy, rx, capRy, template, strictNeutral) {
    const pad = 2;
    const outW = Math.max(8, Math.ceil(rx * 2) + pad * 2);
    const outH = Math.max(8, Math.ceil(capRy * 2) + pad * 2);
    const tmp = document.createElement('canvas');
    tmp.width = outW;
    tmp.height = outH;
    const tcx = tmp.getContext('2d');
    const img = tcx.createImageData(outW, outH);
    const dbuf = img.data;

    // Sample representative yarn colors from the actual top edge of this roll
    const edgeColors = [];
    const numSamples = 24;
    const circCm = Math.max(40, uv.circumferenceM * 100);
    const originV = Number.isFinite(effRoll.surfaceOriginVCm) ? effRoll.surfaceOriginVCm : 0;
    for (let i = 0; i < numSamples; i++) {
      edgeColors.push(sampleGalleryBandsAt(bands, 1.5, originV + (i / numSamples) * circCm, circCm));
    }

    // Physically realistic core radius (~9–12 cm cardboard tube inside roll)
    const coreOuter = clamp(0.088 / Math.max(0.20, uv.diameterM), 0.16, 0.34);
    const coreInner = coreOuter * 0.78;
    const numWraps = Math.round(clamp(10 + (uv.diameterCm - 16) * 0.25, 10, 34));
    const lx = -0.44;
    const ly = -0.58;

    const shadeStrength = strictNeutral ? 0.15 : (template === 'warm' ? 0.65 : template === 'bright' ? 0.45 : 0.40);
    const halfW = outW / 2;
    const halfH = outH / 2;

    for (let py = 0; py < outH; py++) {
      const ny = (py + 0.5 - halfH) / Math.max(1, capRy);
      for (let px = 0; px < outW; px++) {
        const nx = (px + 0.5 - halfW) / Math.max(1, rx);
        const r = Math.hypot(nx, ny);
        const edgeDist = (1 - r) * Math.min(rx, capRy * 2.2);
        if (edgeDist <= -0.7) continue;
        const alphaCov = clamp((edgeDist + 0.7) / 1.4, 0, 1);

        const phi = Math.atan2(ny, nx);
        const phi01 = (phi + Math.PI) / (Math.PI * 2);
        const di = (py * outW + px) * 4;

        let cr, cg, cb;
        if (r < coreInner) {
          // Hollow dark cardboard core interior with directional bounce on far wall
          const insideLit = clamp(0.22 + (nx * -lx + ny * -ly) * 0.55, 0.12, 0.78);
          const ring = 0.90 + 0.10 * Math.sin(r * 65);
          cr = 44 * insideLit * ring;
          cg = 33 * insideLit * ring;
          cb = 24 * insideLit * ring;
        } else if (r < coreOuter) {
          // Kraft cardboard tube wall thickness
          const t = (r - coreInner) / Math.max(0.01, coreOuter - coreInner);
          const wallRim = 0.80 + 0.28 * Math.sin(t * Math.PI);
          const tubeLit = 0.86 + (nx * lx + ny * ly) * 0.24 * shadeStrength;
          cr = 176 * wallRim * tubeLit;
          cg = 144 * wallRim * tubeLit;
          cb = 104 * wallRim * tubeLit;
        } else {
          // Archimedean spiral rolled carpet layers
          const rSpan = (r - coreOuter) / Math.max(0.01, 1 - coreOuter);
          const spiral = rSpan * numWraps + phi01;
          const phase = spiral - Math.floor(spiral);

          const cIdx = Math.floor(posMod(phi01 * numSamples + rSpan * 3.5, numSamples));
          const yarn = edgeColors[cIdx] || [140, 128, 110];

          // Crevice shadow between turns + crisp woven jute backing thread
          const groove = 0.42 + 0.58 * Math.sin(clamp(phase, 0, 1) * Math.PI);
          const isBacking = phase > 0.70 && phase < 0.87;
          const backingMix = isBacking ? 0.68 : 0.0;
          const rawR = yarn[0] * (1 - backingMix) + 224 * backingMix;
          const rawG = yarn[1] * (1 - backingMix) + 212 * backingMix;
          const rawB = yarn[2] * (1 - backingMix) + 190 * backingMix;

          // Subtle concentric tuft noise
          const micro = 0.93 + 0.14 * (((px * 13 + py * 31) & 15) / 15);
          const topLight = 0.96 + (nx * lx + ny * ly) * 0.28 * shadeStrength + (1 - rSpan) * -0.07 * shadeStrength;
          // Crisp outermost bevel catch-light separating cap from cylinder face
          const outerLip = rSpan > 0.91 ? 1.15 : 1.0;

          cr = rawR * groove * micro * topLight * outerLip;
          cg = rawG * groove * micro * topLight * outerLip;
          cb = rawB * groove * micro * topLight * outerLip;
        }

        dbuf[di] = clamp(Math.round(cr), 0, 255);
        dbuf[di + 1] = clamp(Math.round(cg), 0, 255);
        dbuf[di + 2] = clamp(Math.round(cb), 0, 255);
        dbuf[di + 3] = Math.round(alphaCov * 255);
      }
    }

    tcx.putImageData(img, 0, 0);
    c.drawImage(tmp, cx - halfW, capCy - halfH);
  }

  // Gallery uses only its own target design/colorway; base roll borders remain in base-roll editor.
  async function getGalleryUnit(resolved, roll, angle, opts={}, lighting=null) {
    const z=resolved.primaryZone||resolved.zones?.find(v=>v.id===resolved.targetZoneId);
    const raw=resolved.isCustomUpload?await loadImage(resolved.customDataUrl):
      z?.ok?await renderTextureCanvas(z.design,z.colorwayId,opts):null;
    if(!raw)return null;
    const crop=normalizeCropRect(roll.cropRect);
    const sw=raw.naturalWidth||raw.width,sh=raw.naturalHeight||raw.height;
    const scale=Math.min(1,2048/Math.max(sw*crop.width,sh*crop.height));
    const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(sw*crop.width*scale));cv.height=Math.max(1,Math.round(sh*crop.height*scale));
    const ctx=cv.getContext('2d');ctx.imageSmoothingQuality='high';
    ctx.drawImage(raw,sw*crop.x,sh*crop.y,sw*crop.width,sh*crop.height,0,0,cv.width,cv.height);
    if(lighting&&!lighting.preserveOriginalColor)applyContrastAndSharpen(ctx,cv.width,cv.height,lighting.contrast,clampNumber(roll.detailSharpness,0,1,0));
    return getRotatedTileCanvas(roll.plainCarpet?buildPlainCarpetTile(cv,clampNumber(roll.plainDetail,0,1,.75)):cv,angle);
  }
  async function renderGalleryPhysicalSurface(resolved, uv, rect, width, height, project, opts = {}) {
    return paintGallerySurface({
      resolved, uv, rect, width, height, baseWidthCm: project.roll.widthCm,
      fetchTile: async (_zone, angle) => opts.unit || getGalleryUnit(resolved,resolved.galleryRoll||{},angle,{project,...opts},opts.lighting)
    });
  }

  let lastGalleryCamera=null, galleryProbe=null, galleryCompareSpin=0, galleryDrag=null;
  const galleryMultiSelected=new Set();
  let galleryReplaceId=null;
  let galleryRenderRevision = 0;
  let galleryFallbackWarned = false;
  let galleryModulePromise;
  async function drawGalleryStage(c, W, H, mode = 'editor', project = state, opts = {}) {
    const editor = mode === 'editor';
    const revision = editor ? ++galleryRenderRevision : 0;
    if (editor) canvas.dataset.galleryRenderer='rendering';
    const isCurrent = () => !editor || (revision === galleryRenderRevision && currentStage === 'gallery');
    const g=normalizeGallerySettings(project.gallery);
    const strictNeutral = Boolean(neutralLight || g.lighting.preserveOriginalColor || g.lighting.displayMode==='accurate');
    const list = project.gallery.rolls.slice(0, GALLERY_LIMITS.MAX_ROLLS);
    if (!list.length) { c.fillStyle='#111722'; c.fillRect(0,0,W,H); galleryHitBoxes=[]; return; }
    const selected = list.find(r => r.id === selectedGalleryRollId) || list[0];
    const template = project.gallery.template || 'warm';
    const frame=document.createElement('canvas');frame.width=W;frame.height=H;
    const f=frame.getContext('2d');
    try {
      const module = await (galleryModulePromise ||= import('./gallery3D.js'));
      if (!isCurrent()) return;
      const rows=[];
      for(const roll of list) {
        const eff = {...effectiveGalleryRoll(project, roll)};
        if(roll.id===selected.id && editor)eff.rotationDeg=(Number(eff.rotationDeg)||0)+galleryCompareSpin;
        const uv=computeRollUvMetrics(eff);
        const resolved=resolveRollAppearance(project,roll.id);
        const rect=gallerySurfaceRect(eff,uv);
        const quality=QUALITY_PRESETS.find(x=>x[0]===g.qualityPreset)[2];
        const maxDim=editor?Math.min(quality,list.length>8?1536:2048):Math.min(quality===1024?1536:2048,2048);
        const size=surfaceTextureSize(rect,maxDim);
        const lighting=strictNeutral?{...g.lighting,preserveOriginalColor:true}:g.lighting;
        const unit=await getGalleryUnit(resolved,eff,uv.orientationDeg,{project,...opts},lighting);
        const surface=await renderGalleryPhysicalSurface(resolved,uv,rect,size.width,size.height,project,{...opts,unit,lighting});
        let floorTile=null, original=null;
        if(roll.id===selected.id) {
          floorTile=g.floorMode!=='showroom'?await getGalleryUnit(resolved,eff,floorUvRepeat(eff,52,38,g.floorRotationDeg).orientationDeg,{project,...opts},lighting):null;
          if(editor && g.viewPreset==='compare') original=await getGalleryUnit(resolved,eff,uv.orientationDeg,{project,...opts},null);
        }
        if(!isCurrent())return;
        rows.push({roll:eff,uv,resolved,surface,floorTile,unit,original});
      }
      const compare=editor&&g.viewPreset==='compare';
      const panelW=editor?Math.min(compare?310:175,Math.round(W*(compare?.35:.19))):0;
      const sceneW=W-panelW;
      const columns=Math.min(list.length,Math.max(1,Math.floor(W/(editor?152:210))));
      const legendRows=Math.ceil(list.length/columns);
      const labelHeight=editor?33:48;
      const hasLegend=['numbers','names'].includes(g.labelMode);
      const legendH=hasLegend?legendRows*labelHeight+12:0;
      const sceneH=H-legendH;
      const result=module.renderThreeGallery({rows,width:sceneW,height:sceneH,template,neutral:strictNeutral,
        zoom:editor?viewZoom:1,settings:g,selectedId:selected.id});
      if(!isCurrent())return;
      f.fillStyle='#10151e';f.fillRect(0,0,W,H);
      f.drawImage(result.canvas,0,0);
      if(editor)lastGalleryCamera=result.cameraSpec;
      if(g.showCollectionTitle&&g.labelMode!=='clean'){f.fillStyle='rgba(12,16,23,.83)';f.fillRect(sceneW*.23,9,sceneW*.54,28);f.textAlign='center';f.fillStyle='#f4e4b2';f.font='bold 15px Cairo,sans-serif';f.fillText(g.collectionTitle||project.collectionName||'معرض الرولات',sceneW/2,28,sceneW*.50);}
      if(g.showHeightIndicator&&g.labelMode!=='clean'&&['front','angled','full_showroom'].includes(g.viewPreset)){const tall=result.bounds.reduce((a,b)=>a.h>b.h?a:b);const x=24,y=tall.y,b=y+tall.h;f.strokeStyle='#efece6';f.lineWidth=1.4;f.beginPath();f.moveTo(x,y);f.lineTo(x,b);f.moveTo(x-5,y+7);f.lineTo(x,y);f.lineTo(x+5,y+7);f.moveTo(x-5,b-7);f.lineTo(x,b);f.lineTo(x+5,b-7);f.stroke();f.fillStyle='#111722';f.fillRect(x+5,(y+b)/2-10,74,22);f.fillStyle='#fff';f.textAlign='left';f.font='bold 12px Cairo,sans-serif';f.fillText(result.layout.maxHeightM.toFixed(2)+' m',x+10,(y+b)/2+5);}
      // Reference showroom numbering: no crowding of full descriptions between tight rolls.
      const hits=[];
      const markerR=editor?9:14;
      for(let i=0;i<result.bounds.length;i++){
        const b=result.bounds[i], active=editor&&b.id===selected.id;
        const cx=b.cx, cy=b.baseY+markerR+6;
        if(active&&g.labelMode!=='clean'){
          f.strokeStyle='#20c5a8';f.lineWidth=1.6;
          f.strokeRect(b.x-2,b.y-2,b.w+4,b.h+4);
          f.strokeStyle='#f36b65';f.beginPath();
          f.moveTo(b.center.x-5,b.center.y);f.lineTo(b.center.x+5,b.center.y);
          f.moveTo(b.center.x,b.center.y-5);f.lineTo(b.center.x,b.center.y+5);f.stroke();
        }
        if(hasLegend&&cx>=markerR&&cx<=sceneW-markerR&&cy<=sceneH-markerR){
          f.fillStyle=active?'#d4af37':'#10151e';f.strokeStyle='#d4af37';f.lineWidth=1.3;
          f.beginPath();f.arc(cx,cy,markerR,0,Math.PI*2);f.fill();f.stroke();
          f.fillStyle=active?'#111722':'#f4db9a';f.font=`bold ${editor?10:15}px Cairo,sans-serif`;
          f.textAlign='center';f.textBaseline='middle';f.fillText(String(i+1),cx,cy);
        }
        hits.push({id:b.id,x:b.x,y:b.y,w:b.w,h:b.h});
      }
      f.textBaseline='alphabetic';
      // Compact legend uses measured cell widths, independent of roll diameter.
      const cellW=W/columns;
      if(hasLegend)for(let i=0;i<rows.length;i++){
        const row=rows[i],x=(i%columns)*cellW,y=sceneH+Math.floor(i/columns)*labelHeight+7;
        f.fillStyle='#1b2430';f.fillRect(x+3,y,cellW-6,labelHeight-3);
        f.textAlign='right';f.fillStyle='#f0e1ae';f.font=`bold ${editor?11:16}px Cairo,sans-serif`;
        f.fillText(`${i+1}. ${row.roll.name}`,x+cellW-9,y+(editor?12:18),cellW-16);
        f.fillStyle='#c1cbda';f.font=`${editor?9:13}px Cairo,sans-serif`;
        if(editor||g.exportSku)f.fillText(`${row.resolved.identity.sku}  ·  ${row.uv.heightM.toFixed(2)} m / Ø ${row.uv.diameterCm} cm`,x+cellW-9,y+(editor?24:36),cellW-16);
        hits.push({id:row.roll.id,x:x+3,y,w:cellW-6,h:labelHeight-3});
      }
      if(editor){
        const row=rows.find(x=>x.roll.id===selected.id);
        const bx=sceneW+6, bw=panelW-12, top=14;
        f.fillStyle='#111722';f.fillRect(bx,top,bw,sceneH-28);
        f.strokeStyle='#2d3745';f.strokeRect(bx,top,bw,sceneH-28);
        const {surface,uv,roll,resolved}=row;
        if(compare){
          const sw=bw-20,sh=Math.min(150,(sceneH-158)/2);
          const drawUnit=(tile,y,label)=>{if(!tile)return;const scale=Math.min(sw/tile.width,sh/tile.height);f.textAlign='center';f.fillStyle='#e8edf5';f.font='bold 12px Cairo,sans-serif';f.fillText(label,bx+bw/2,y+13);f.drawImage(tile,bx+(bw-tile.width*scale)/2,y+20,tile.width*scale,tile.height*scale);};
          drawUnit(row.original,top+2,'1. الخامة الأصلية');drawUnit(row.unit,top+sh+28,'2. الخامة المعالجة');
          const rgb=tile=>Array.from(tile.getContext('2d').getImageData(Math.floor(tile.width/2),Math.floor(tile.height/2),1,1).data.slice(0,3));
          if(row.original&&row.unit){const orig=rgb(row.original),processed=rgb(row.unit);const hex=v=>'#'+v.map(n=>n.toString(16).padStart(2,'0')).join('');f.fillStyle='#e8edf5';f.textAlign='center';f.font='12px Cairo,sans-serif';f.fillText(hex(orig)+' → '+hex(processed)+'  ΔE '+deltaE2000(orig,processed).toFixed(2),bx+bw/2,top+2*sh+64,bw-12);}
          f.fillText('3. المجسم ثلاثي الأبعاد في المشهد',bx+bw/2,top+2*sh+86,bw-12);
        }else{
        // Center half of the SAME atlas; preserve physical width/height ratio.
        const arc=uv.circumferenceM*50, hCm=uv.heightM*100;
        const sc=Math.min((bw-20)/arc,(sceneH-172)/hCm);
        const pw=Math.max(1,arc*sc),ph=Math.max(1,hCm*sc);
        const px=bx+(bw-pw)/2,py=top+38;
        f.drawImage(surface,surface.width/4,0,surface.width/2,surface.height,px,py,pw,ph);
        f.strokeStyle='#d4af37';f.strokeRect(px,py,pw,ph);
        f.strokeStyle='#f36b65';f.beginPath();f.moveTo(px+pw/2-6,py+ph/2);f.lineTo(px+pw/2+6,py+ph/2);
        f.moveTo(px+pw/2,py+ph/2-6);f.lineTo(px+pw/2,py+ph/2+6);f.stroke();
        f.textAlign='right';f.fillStyle='#e8edf5';f.font='bold 11px Cairo,sans-serif';
        f.fillText('معاينة مسطحة · '+roll.name,bx+bw-8,top+20,bw-16);
        f.font='10px Cairo,sans-serif';
        const center=surfacePointOnCylinder(.5,.5,roll,uv);
        const lines=[`المحيط: ${uv.circumferenceM.toFixed(2)} م`,`الواجهة: ${Math.round(arc)} سم`,
          `الارتفاع: ${uv.heightM.toFixed(2)} م · Ø ${uv.diameterCm}`,
          `التكرار: ${uv.repeatWidthCmDisplay} × ${uv.repeatLengthCmDisplay}`,
          `u=${center.uCm.toFixed(0)} · v=${center.vCm.toFixed(1)} سم`,resolved.isCustomUpload?'رول مخصص مستقل':'مرتبط بتصميم'];
        lines.forEach((line,i)=>f.fillText(line,bx+bw-8,py+ph+17+i*15,bw-16));
        }
      } else {
        if(g.exportLogo){try{const logo=await loadImage(g.exportLogo);if(logo){const sc=Math.min(W*.12/logo.width,H*.09/logo.height);f.drawImage(logo,12,12,logo.width*sc,logo.height*sc);}}catch{}}
        if(g.exportWatermark){f.textAlign='right';f.fillStyle='#f2ead6';f.font='bold 19px Cairo,sans-serif';f.fillText(g.exportWatermark,W-22,H-12,W-44);}
      }
      c.drawImage(frame,0,0);
      if(editor) {galleryHitBoxes=hits;canvas.dataset.galleryRenderer='webgl';}
    } catch(err) {
      if(!isCurrent())return;
      // Capability fallback only, retaining existing app functionality for older devices.
      if (!galleryFallbackWarned) {console.warn('Gallery WebGL fallback:',err);galleryFallbackWarned=true;}
      await drawGalleryStageFallback(f,W,H,mode,project,opts);
      if(isCurrent()){c.drawImage(frame,0,0);if(editor)canvas.dataset.galleryRenderer='canvas-fallback';}
    }
  }

  async function drawGalleryStageFallback(c, W, H, mode = 'editor', project = state, opts = {}) {
    const g = project.gallery;
    const isEditor = mode === 'editor';
    const isExport = mode === 'export';
    const strictNeutral = Boolean(neutralLight);
    const template = strictNeutral ? 'neutral' : (g.template || 'warm');

    // Architectural showroom plinth & floor geometry (unified for preview & export)
    const plinthY = Math.round(H * 0.752);
    const plinthH = Math.round(Math.max(22, H * 0.048));
    const floorY = plinthY + 1;

    drawGalleryBackdrop(c, W, H, template, strictNeutral, plinthY, plinthH);

    const list = g.rolls.slice(0, GALLERY_LIMITS.MAX_ROLLS);
    if (!list.length) return;

    const previewPanelW = isEditor ? Math.max(198, Math.round(W * 0.228)) : 0;
    const marginX = isExport ? Math.round(W * 0.065) : Math.round(W * 0.036);
    const availW = Math.max(220, W - marginX * 2 - previewPanelW);
    const stageCenterX = marginX + availW / 2;

    // Effective roll specs: compareLocked locks dimensions & angle without killing showroom lighting!
    const effRolls = list.map(roll => g.compareLocked
      ? {
          ...roll,
          heightM: list[0].heightM,
          diameterCm: list[0].diameterCm,
          rotationDeg: list[0].rotationDeg,
          surfaceOriginVCm: list[0].surfaceOriginVCm,
          windingSign: list[0].windingSign
        }
      : roll);

    // Unified showroom scale & adaptive generous floor spacing (NEVER alters roll diameter or height!)
    const topHeadroom = Math.round(H * 0.088);
    const maxAvailH = Math.max(160, floorY - topHeadroom);
    const capFactor = 0.275; // elevated 3/4 studio camera reveals wound spiral caps & cardboard cores clearly
    const maxHM = Math.max(...effRolls.map(r => clampNumber(r.heightM, GALLERY_LIMITS.MIN_HEIGHT_M, GALLERY_LIMITS.MAX_HEIGHT_M, 4.0)));
    const maxDM = Math.max(...effRolls.map(r => clampNumber(r.diameterCm, GALLERY_LIMITS.MIN_DIAMETER_CM, GALLERY_LIMITS.MAX_DIAMETER_CM, 40) / 100));
    const sumDM = effRolls.reduce((s, r) => s + clampNumber(r.diameterCm, GALLERY_LIMITS.MIN_DIAMETER_CM, GALLERY_LIMITS.MAX_DIAMETER_CM, 40) / 100, 0);
    const effectiveMaxHeightM = maxHM + maxDM * capFactor * 1.15;
    const pxPerMByH = (maxAvailH * 0.93) / Math.max(0.5, effectiveMaxHeightM);
    const spacingCm = normalizeGallerySettings(g).spacingCm;
    const layout = computeGalleryRowLayout(effRolls, spacingCm, 34, availW / Math.max(1, H));

    const pxPerMByW = (availW * 0.90) / Math.max(0.8, layout.totalSpanM);
    const distScale = clampNumber(g.distance || 1.0, 0.72, 1.35, 1.0);
    const pxPerM = Math.min(pxPerMByH, pxPerMByW) * Math.min(1.06, distScale);

    // Crisp texture cache budget (higher for export!)
    const texMaxDim = isExport ? 1536 : (list.length <= 4 ? 1024 : 768);
    const contrast = strictNeutral ? 1.0 : (template === 'warm' ? 1.05 : template === 'bright' ? 1.03 : 1.0);
    const preserveColor = strictNeutral || template === 'neutral';

    const refRoll = list.find(r => r.id === selectedGalleryRollId) || list[0];
    let refInfo = null;
    if (isEditor) galleryHitBoxes = [];
    const labelItems = [];

    for (let i = 0; i < list.length; i++) {
      const roll = list[i];
      const effRoll = effRolls[i];
      const resolved = resolveRollAppearance(project, roll.id);
      const uv = computeRollUvMetrics(effRoll);

      // True physical pixel dimensions & position from shared pxPerM scale
      const cx = stageCenterX + layout.positionsX[i] * pxPerM;
      const rw = Math.max(20, layout.diametersM[i] * pxPerM);
      const rh = Math.max(60, layout.heightsM[i] * pxPerM);
      const rx = rw / 2;
      const capRy = Math.max(5, rx * capFactor);
      const capCy = floorY - rh - capRy;

      if (isEditor) {
        galleryHitBoxes.push({ id: roll.id, x: cx - rx - 6, y: capCy - capRy - 8, w: rw + 12, h: rh + capRy * 2 + 68 });
      }

      // 1) Cast directional shadow & contact ambient occlusion on plinth
      if (!strictNeutral) {
        c.save();
        // Soft directional floor shadow extending right-back (opposite left-front key light)
        const shGrad = c.createRadialGradient(cx + rx * 0.48, floorY - 3, rx * 0.14, cx + rx * 0.62, floorY - 2, rx * 1.48);
        const shAlpha = template === 'bright' ? 0.25 : 0.52;
        shGrad.addColorStop(0, `rgba(0,0,0,${shAlpha})`);
        shGrad.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = shGrad;
        c.beginPath();
        c.ellipse(cx + rx * 0.52, floorY - 3, rx * 1.42, Math.max(5, capRy * 0.92), 0, 0, Math.PI * 2);
        c.fill();

        // Tight contact shadow directly under curved rim
        c.fillStyle = template === 'bright' ? 'rgba(0,0,0,0.32)' : 'rgba(0,0,0,0.68)';
        c.beginPath();
        c.ellipse(cx, floorY - capRy * 0.16, rx * 1.05, Math.max(3, capRy * 0.58), 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      // 2) Build full-res cached zero-distortion texture bands
      const bands = await buildGalleryRollBands(resolved, uv, texMaxDim, contrast, preserveColor, { project, ...opts });

      // 3) Render true 3D cylindrical roll body & wound spiral top cap
      const rendered = drawCylinderRollBody(c, bands, effRoll, uv, cx, floorY, rw, rh, capRy, template, strictNeutral);
      drawRollTopCap(c, bands, effRoll, uv, cx, capCy, rx, capRy, template, strictNeutral);

      // 4) Soft seated reflection on plinth face directly beneath each roll (warm / bright only)
      if (!strictNeutral && template !== 'neutral' && rendered?.tmp) {
        c.save();
        const refTop = floorY + 1;
        const refH = Math.min(plinthH + 14, Math.max(12, Math.round(H * 0.036)));
        c.beginPath();
        c.rect(cx - rx - 1, refTop, rw + 2, refH);
        c.clip();
        c.globalAlpha = template === 'bright' ? 0.09 : 0.16;
        c.translate(0, refTop * 2);
        c.scale(1, -1);
        c.drawImage(rendered.tmp, rendered.leftEdgeX, rendered.topBound);
        c.restore();
        // Smooth fade-out overlay so reflection melts softly into plinth
        const refFade = c.createLinearGradient(0, refTop, 0, refTop + refH);
        const fadeCol = template === 'bright' ? '220,226,234' : '44,34,26';
        refFade.addColorStop(0, `rgba(${fadeCol},0)`);
        refFade.addColorStop(1, `rgba(${fadeCol},0.92)`);
        c.fillStyle = refFade;
        c.fillRect(cx - rx - 1, refTop, rw + 2, refH);
      }

      // 5) Active selection architectural corner brackets (editor only)
      if (isEditor && refRoll && roll.id === refRoll.id) {
        c.save();
        const bx0 = cx - rx - 7;
        const by0 = capCy - capRy - 7;
        const bx1 = cx + rx + 7;
        const by1 = floorY + 5;
        const bk = Math.min(12, Math.max(7, rx * 0.35));
        c.strokeStyle = 'rgba(34, 197, 166, 0.92)';
        c.lineWidth = 2;
        c.beginPath();
        // Top-left
        c.moveTo(bx0, by0 + bk); c.lineTo(bx0, by0); c.lineTo(bx0 + bk, by0);
        // Top-right
        c.moveTo(bx1 - bk, by0); c.lineTo(bx1, by0); c.lineTo(bx1, by0 + bk);
        // Bottom-left
        c.moveTo(bx0, by1 - bk); c.lineTo(bx0, by1); c.lineTo(bx0 + bk, by1);
        // Bottom-right
        c.moveTo(bx1 - bk, by1); c.lineTo(bx1, by1); c.lineTo(bx1, by1 - bk);
        c.stroke();

        // Subtle center target crosshair synced to flat 1:1 inset
        c.strokeStyle = 'rgba(255, 92, 92, 0.85)';
        c.lineWidth = 1.3;
        const midY = capCy + capRy + rh * 0.5;
        c.beginPath();
        c.moveTo(cx - 7, midY); c.lineTo(cx + 7, midY);
        c.moveTo(cx, midY - 7); c.lineTo(cx, midY + 7);
        c.stroke();
        c.restore();
      }

      labelItems.push({ roll, effRoll, resolved, uv, cx });

      if (refRoll && roll.id === refRoll.id) {
        refInfo = { roll, effRoll, resolved, uv, bands, rCenter: surfacePointOnCylinder(0.5, 0.5, effRoll, uv) };
      }
    }

    // 6) Collision-free adaptive gallery labels aligned below plinth
    if (labelItems.length) {
      const baseLblY = plinthY + plinthH + (isExport ? 26 : 19);
      const isDense = labelItems.length > 6;
      const titlePx = isExport ? (isDense ? 13 : 16) : (isDense ? 10 : 12);
      const metaPx = isExport ? (isDense ? 11 : 13) : (isDense ? 9 : 10);
      const lineGap = isExport ? (isDense ? 17 : 20) : (isDense ? 13 : 14);
      const tierStep = isExport ? (isDense ? 46 : 64) : (isDense ? 32 : 44);
      const titleColor = template === 'bright' && !strictNeutral ? '#151a24' : '#edf1f7';
      const subColor = template === 'bright' && !strictNeutral ? '#445063' : '#9aa6ba';
      const tickColor = template === 'bright' && !strictNeutral ? 'rgba(30,40,56,0.28)' : 'rgba(255,255,255,0.22)';

      // Compute exact measured widths for collision detection
      const minGap = labelItems.length > 1
        ? Math.min(...labelItems.slice(1).map((it, idx) => Math.abs(it.cx - labelItems[idx].cx)))
        : 9999;

      // Decide compact text and whether 2-tier vertical staggering is needed
      let showDetails = !isDense || isExport;
      const prepared = labelItems.map(it => {
        const title = (isDense && !isExport) ? `${it.roll.name}` : `${it.roll.name} (${it.effRoll.rotationDeg}°)`;
        const sku = it.resolved.identity.sku;
        const dims = `${it.uv.heightM.toFixed(1)} م × Ø${Math.round(it.uv.diameterCm)} سم`;
        c.font = `bold ${titlePx}px Cairo, sans-serif`;
        const wTitle = c.measureText(title).width;
        c.font = `${metaPx}px monospace`;
        const wSku = showDetails ? c.measureText(sku).width : 0;
        c.font = `${metaPx}px Cairo, sans-serif`;
        const wDims = showDetails ? c.measureText(dims).width : 0;
        return { ...it, title, sku, dims, maxW: Math.max(wTitle, wSku, wDims) };
      });

      const needsStagger = labelItems.length > 1 && prepared.some((it, i) =>
        i > 0 && Math.abs(it.cx - prepared[i - 1].cx) < (it.maxW + prepared[i - 1].maxW) * 0.5 + 8
      );
      if (needsStagger && labelItems.length > 8 && !isExport) {
        showDetails = false;
      }

      // Assign tiers greedily per horizontal track so NO two labels ever overlap
      const trackLastRight = [];
      for (const it of prepared) {
        const halfW = (showDetails ? it.maxW : Math.min(it.maxW, 44)) * 0.5 + 6;
        let tier = 0;
        while (tier < 2 && trackLastRight[tier] !== undefined && it.cx - halfW < trackLastRight[tier]) {
          tier++;
        }
        if (tier >= 2) tier = trackLastRight[0] <= trackLastRight[1] ? 0 : 1;
        trackLastRight[tier] = it.cx + halfW;
        it.tier = tier;
      }

      c.textAlign = 'center';
      for (const it of prepared) {
        const y = baseLblY + it.tier * tierStep;
        if (it.tier > 0) {
          c.save();
          c.strokeStyle = tickColor;
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(it.cx, plinthY + plinthH + 2);
          c.lineTo(it.cx, y - titlePx);
          c.stroke();
          c.restore();
        }
        const idInfo = it.resolved.identity;
        const skuColor = idInfo.isCustomUpload ? '#149a80' : (template === 'bright' && !strictNeutral ? '#8f6e18' : '#d4af37');

        c.fillStyle = titleColor;
        c.font = `bold ${titlePx}px Cairo, sans-serif`;
        c.fillText(it.title, it.cx, y);

        if (showDetails) {
          c.font = `${metaPx}px monospace`;
          c.fillStyle = skuColor;
          c.fillText(it.sku, it.cx, y + lineGap);

          c.font = `${metaPx}px Cairo, sans-serif`;
          c.fillStyle = subColor;
          c.fillText(it.dims, it.cx, y + lineGap * 2);
        } else if (minGap >= 34) {
          c.font = `${metaPx}px Cairo, sans-serif`;
          c.fillStyle = subColor;
          c.fillText(`Ø${Math.round(it.uv.diameterCm)}`, it.cx, y + lineGap - 1);
        }
      }
    }

    // Editor-only true-aspect flat unrolled preview inset on right
    if (isEditor && refInfo) {
      const { roll, uv, bands, rCenter, resolved } = refInfo;
      const boxW = previewPanelW - 18;
      const bx = W - boxW - 14;
      const by = 18;
      const maxPw = boxW - 22;
      const maxPh = Math.min(268, H - 180);

      // Show true front arc (half circumference) × roll height with EXACT 1:1 physical aspect ratio!
      const visVCm = Math.max(20, (uv.circumferenceM * 100) * 0.5);
      const visUCm = uv.heightM * 100;
      const fit = Math.min(maxPw / visVCm, maxPh / visUCm);
      const pw = Math.max(40, Math.round(visVCm * fit));
      const ph = Math.max(60, Math.round(visUCm * fit));
      const px = bx + Math.round((boxW - pw) / 2);
      const py = by + 34 + Math.round((maxPh - ph) / 2);

      c.fillStyle = 'rgba(10,13,20,0.86)';
      c.fillRect(bx, by, boxW, maxPh + 132);
      c.strokeStyle = 'rgba(255,255,255,0.12)';
      c.lineWidth = 1;
      c.strokeRect(bx, by, boxW, maxPh + 132);

      // Render true-aspect unrolled preview directly from the exact same cached band sampler
      const pCv = document.createElement('canvas');
      pCv.width = pw;
      pCv.height = ph;
      const pCtx = pCv.getContext('2d');
      const pImg = pCtx.createImageData(pw, ph);
      const rugSpanCm = Math.max(80, uv.circumferenceM * 100);
      for (let y = 0; y < ph; y++) {
        const uCm = ((y + 0.5) / ph) * visUCm;
        for (let x = 0; x < pw; x++) {
          const vCm = rCenter.vCm + (((x + 0.5) / pw) - 0.5) * visVCm;
          const s = sampleGalleryBandsAt(bands, uCm, vCm, rugSpanCm);
          const idx = (y * pw + x) * 4;
          pImg.data[idx] = Math.round(s[0]);
          pImg.data[idx + 1] = Math.round(s[1]);
          pImg.data[idx + 2] = Math.round(s[2]);
          pImg.data[idx + 3] = 255;
        }
      }
      pCtx.putImageData(pImg, 0, 0);
      c.drawImage(pCv, px, py);

      c.strokeStyle = '#d4af37';
      c.lineWidth = 1.2;
      c.strokeRect(px, py, pw, ph);

      // Red crosshair synced exactly to cylinder front center
      c.strokeStyle = '#ff5c5c';
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(px + pw / 2 - 9, py + ph / 2); c.lineTo(px + pw / 2 + 9, py + ph / 2);
      c.moveTo(px + pw / 2, py + ph / 2 - 9); c.lineTo(px + pw / 2, py + ph / 2 + 9);
      c.stroke();

      c.fillStyle = '#edf1f7';
      c.font = 'bold 11px Cairo, sans-serif';
      c.textAlign = 'right';
      c.fillText(`معاينة مسطحة (1:1) · ${roll.name}`, bx + boxW - 10, by + 20);
      const ty = by + maxPh + 56;
      c.font = '10.5px Cairo, sans-serif';
      c.fillStyle = '#cbd5e1';
      c.fillText(`المحيط: ${uv.circumferenceM.toFixed(2)} م · القطر: ${uv.diameterCm} سم`, bx + boxW - 10, ty);
      c.fillText(`الارتفاع: ${uv.heightM.toFixed(2)} م · واجهة: ${Math.round(visVCm)} سم`, bx + boxW - 10, ty + 18);
      c.fillText(`الوحدة: ${uv.repeatWidthCmDisplay}×${uv.repeatLengthCmDisplay} سم`, bx + boxW - 10, ty + 36);
      c.fillText(`المركز u=${Math.round(rCenter.uCm)} · v=${rCenter.vCm.toFixed(1)} سم`, bx + boxW - 10, ty + 54);
      c.fillStyle = resolved.isCustomUpload ? '#79ebd5' : '#d4af37';
      c.fillText(`هوية: ${resolved.isCustomUpload ? 'رول مخصص مستقل' : 'مرتبط بتصميم'}`, bx + boxW - 10, ty + 72);
    }

    // Export subtle showroom caption watermark
    if (isExport) {
      c.textAlign = 'right';
      c.fillStyle = template === 'bright' && !strictNeutral ? 'rgba(20,25,35,0.68)' : 'rgba(237,241,247,0.72)';
      c.font = 'bold 18px Cairo, sans-serif';
      c.fillText(`${project.collectionName || 'معرض الرولات'}`, W - marginX, 46);
    }
  }

  // Kept for backward compatibility with callers; pixel-exact sampling now runs inside drawCylinderRollBody
  function drawTransposedColumn(surf, vy, outH) {
    const tmp = document.createElement('canvas');
    tmp.width = 1;
    tmp.height = Math.max(1, outH);
    const tcx = tmp.getContext('2d');
    const src = surf.getContext('2d').getImageData(0, clamp(vy, 0, surf.height - 1), surf.width, 1).data;
    const id = tcx.createImageData(1, tmp.height);
    for (let y = 0; y < tmp.height; y++) {
      const f = (y / Math.max(1, tmp.height - 1)) * (surf.width - 1);
      const x0 = Math.floor(f);
      const x1 = Math.min(surf.width - 1, x0 + 1);
      const t = f - x0;
      const i0 = x0 * 4;
      const i1 = x1 * 4;
      const di = y * 4;
      id.data[di] = Math.round(src[i0] * (1 - t) + src[i1] * t);
      id.data[di + 1] = Math.round(src[i0 + 1] * (1 - t) + src[i1 + 1] * t);
      id.data[di + 2] = Math.round(src[i0 + 2] * (1 - t) + src[i1 + 2] * t);
      id.data[di + 3] = 255;
    }
    tcx.putImageData(id, 0, 0);
    return tmp;
  }

  async function drawRoomStage(c, W, H, isExport = false) {
    const rm = state.room;
    const d = getActiveDesign();
    c.fillStyle = '#0a0d13';
    c.fillRect(0, 0, W, H);

    c.save();
    if (!isExport) {
      c.translate(roomCamera.panX, roomCamera.panY);
      c.scale(roomCamera.zoom, roomCamera.zoom);
    }

    if (rm.bgDataUrl) {
      const bg = await loadImage(rm.bgDataUrl);
      if (bg) c.drawImage(bg, 0, 0, W, H);
    } else {
      const wall = c.createLinearGradient(0, 0, 0, 300);
      wall.addColorStop(0, '#2a303d');
      wall.addColorStop(1, '#1a1f29');
      c.fillStyle = wall;
      c.fillRect(0, 0, W, 300);
      // Baseboard architectural trim
      c.fillStyle = '#141820';
      c.fillRect(0, 294, W, 10);
      const floorG = c.createLinearGradient(0, 304, 0, H);
      floorG.addColorStop(0, '#362f28');
      floorG.addColorStop(1, '#26211c');
      c.fillStyle = floorG;
      c.fillRect(0, 304, W, H - 304);
    }

    const pieces = getPlacedPieces(rm);
    const plan = computeRoomStrips(rm, state.roll);
    const reliefOpts = {
      pileSheen: neutralLight ? 0 : (rm.pileSheen ?? 0.32),
      shadowIntensity: neutralLight ? 0 : (rm.shadowIntensity ?? 0.35),
      lightAngleDeg: rm.lightAngleDeg ?? 35
    };

    const drawSide = async (clipX, clipW, cwId) => {
      c.save();
      c.beginPath();
      c.rect(clipX, 0, clipW, H);
      c.clip();

      const dst = rm.corners;
      const src = [{ x: 0, y: 0 }, { x: rm.widthCm, y: 0 }, { x: rm.widthCm, y: rm.depthCm }, { x: 0, y: rm.depthCm }];
      const hInv = solveHomography(dst, src);

      const stripTexes = [];
      if (rm.floorMode === 'roll') {
        for (const st of plan.strips) {
          if (!st.covered) { stripTexes.push(null); continue; }
          const t = await renderRollRegion(state.roll, st.src, { w: 320, h: 240 });
          stripTexes.push({ w: t.width, h: t.height, data: t.getContext('2d').getImageData(0, 0, t.width, t.height).data });
        }
      }
      const rugTex = rm.floorMode === 'rug' ? await renderTextureCanvas(d, cwId) : null;
      const rugData = rugTex ? rugTex.getContext('2d').getImageData(0, 0, rugTex.width, rugTex.height).data : null;

      if (hInv) {
        const minX = Math.max(Math.floor(clipX), Math.floor(Math.min(...dst.map(p => p.x))));
        const maxX = Math.min(Math.ceil(clipX + clipW), Math.ceil(Math.max(...dst.map(p => p.x))));
        const minY = Math.max(0, Math.floor(Math.min(...dst.map(p => p.y))));
        const maxY = Math.min(H, Math.ceil(Math.max(...dst.map(p => p.y))));
        const outW = Math.max(1, maxX - minX);
        const outH = Math.max(1, maxY - minY);
        const imgData = c.createImageData(outW, outH);
        const dstBuf = imgData.data;

        for (let y = minY; y < maxY; y++) {
          for (let x = minX; x < maxX; x++) {
            const fp = projectPoint(hInv, x, y);
            if (!fp) continue;
            const fu = fp[0], fv = fp[1];
            if (fu < 0 || fu >= rm.widthCm || fv < 0 || fv >= rm.depthCm) continue;
            const di = ((y - minY) * outW + (x - minX)) * 4;

            if (rm.floorMode === 'roll') {
              const sIdx = plan.strips.findIndex(st => fu >= st.dst.x && fu < st.dst.x + st.dst.w && fv >= st.dst.y && fv < st.dst.y + st.dst.h);
              if (sIdx < 0) continue;
              const st = plan.strips[sIdx];
              if (!st.covered) {
                const hatch = ((Math.floor(fu) + Math.floor(fv)) % 24) < 8;
                dstBuf[di] = hatch ? 226 : 55;
                dstBuf[di + 1] = hatch ? 85 : 30;
                dstBuf[di + 2] = hatch ? 85 : 30;
                dstBuf[di + 3] = 220;
                continue;
              }
              const tex = stripTexes[sIdx];
              const su = st.dir === 0 ? (fu - st.dst.x) / st.dst.w : (fv - st.dst.y) / st.dst.h;
              const sv = st.dir === 0 ? (fv - st.dst.y) / st.dst.h : (fu - st.dst.x) / st.dst.w;
              const tx = clamp(Math.floor(su * tex.w), 0, tex.w - 1);
              const ty = clamp(Math.floor(sv * tex.h), 0, tex.h - 1);
              const si = (ty * tex.w + tx) * 4;

              const relief = neutralLight ? 1 : computePileReliefFactor(tex.data, tex.w, tex.h, tx, ty, reliefOpts);
              const nearSeam = st.seamPosCm !== null && ((st.dir === 0 && Math.abs(fu - st.seamPosCm) < 2) || (st.dir === 90 && Math.abs(fv - st.seamPosCm) < 2));
              dstBuf[di] = clamp(nearSeam ? 212 : tex.data[si] * relief, 0, 255);
              dstBuf[di + 1] = clamp(nearSeam ? 175 : tex.data[si + 1] * relief, 0, 255);
              dstBuf[di + 2] = clamp(nearSeam ? 55 : tex.data[si + 2] * relief, 0, 255);
              dstBuf[di + 3] = 255;
            } else if (rugTex && rugData) {
              let hit = false, su = 0, sv = 0;
              for (const pc of pieces) {
                if (fu >= pc.x && fu < pc.x + pc.w && fv >= pc.y && fv < pc.y + pc.h) {
                  hit = true;
                  su = d.type === 'plain' ? posMod(fu / (d.widthCm || 80), 1) : (fu - pc.x) / pc.w;
                  sv = d.type === 'plain' ? posMod(fv / (d.heightCm || 80), 1) : (fv - pc.y) / pc.h;
                  break;
                }
              }
              if (!hit) continue;
              const tx = clamp(Math.floor(su * rugTex.width), 0, rugTex.width - 1);
              const ty = clamp(Math.floor(sv * rugTex.height), 0, rugTex.height - 1);
              const si = (ty * rugTex.width + tx) * 4;
              const relief = neutralLight ? 1 : computePileReliefFactor(rugData, rugTex.width, rugTex.height, tx, ty, reliefOpts);
              dstBuf[di] = clamp(rugData[si] * relief, 0, 255);
              dstBuf[di + 1] = clamp(rugData[si + 1] * relief, 0, 255);
              dstBuf[di + 2] = clamp(rugData[si + 2] * relief, 0, 255);
              dstBuf[di + 3] = 255;
            }
          }
        }
        const tmp = document.createElement('canvas');
        tmp.width = outW;
        tmp.height = outH;
        tmp.getContext('2d').putImageData(imgData, 0, 0);
        c.drawImage(tmp, minX, minY);
      }
      c.restore();
    };

    if (roomCompareAB) {
      await drawSide(0, W / 2, d.activeColorwayId);
      await drawSide(W / 2, W / 2, rm.compareColorwayId);
      c.strokeStyle = '#d4af37';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(W / 2, 0);
      c.lineTo(W / 2, H);
      c.stroke();
    } else {
      await drawSide(0, W, d.activeColorwayId);
    }

    // Draggable floor perspective handles (world space)
    if (!isExport && roomShowHandles) {
      c.save();
      c.strokeStyle = 'rgba(31,184,154,0.85)';
      c.lineWidth = 1.6 / roomCamera.zoom;
      c.setLineDash([6 / roomCamera.zoom, 4 / roomCamera.zoom]);
      c.beginPath();
      rm.corners.forEach((p, idx) => {
        if (idx === 0) c.moveTo(p.x, p.y);
        else c.lineTo(p.x, p.y);
      });
      c.closePath();
      c.stroke();
      c.setLineDash([]);
      rm.corners.forEach((p, i) => {
        const hr = 7.5 / roomCamera.zoom;
        c.fillStyle = '#1fb89a';
        c.strokeStyle = '#fff';
        c.lineWidth = 1.6 / roomCamera.zoom;
        c.beginPath();
        c.arc(p.x, p.y, hr, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.fillStyle = '#fff';
        c.font = `bold ${Math.round(11 / roomCamera.zoom)}px sans-serif`;
        c.textAlign = 'left';
        c.fillText(String(i + 1), p.x + 10 / roomCamera.zoom, p.y - 8 / roomCamera.zoom);
      });
      c.restore();
    }
    c.restore();

    // Screen-space HUD (unaffected by zoom/pan)
    if (rm.floorMode === 'roll') {
      const mx = 18, my = 62, mw = 172, mh = Math.max(76, Math.round(mw * (rm.depthCm / rm.widthCm)));
      c.fillStyle = 'rgba(10,13,20,0.82)';
      c.fillRect(mx - 6, my - 22, mw + 12, mh + 32);
      c.fillStyle = '#d4af37';
      c.font = '10.5px Cairo, sans-serif';
      c.textAlign = 'left';
      c.fillText(`مخطط الشرائح (${plan.strips.length} · وصلات: ${plan.seams.length})`, mx, my - 7);
      plan.strips.forEach((st, idx) => {
        const sx = mx + (st.dst.x / rm.widthCm) * mw;
        const sy = my + (st.dst.y / rm.depthCm) * mh;
        const sw = (st.dst.w / rm.widthCm) * mw;
        const sh = (st.dst.h / rm.depthCm) * mh;
        c.fillStyle = st.covered ? (idx % 2 === 0 ? 'rgba(31,184,154,0.42)' : 'rgba(212,175,55,0.38)') : 'rgba(226,85,85,0.45)';
        c.fillRect(sx, sy, sw, sh);
        c.strokeStyle = st.covered ? '#fff' : '#ffa3a3';
        c.strokeRect(sx, sy, sw, sh);
        c.fillStyle = '#fff';
        c.font = '9.5px sans-serif';
        c.fillText(`${Math.round(st.dst.w)}×${Math.round(st.dst.h)}`, sx + 3, sy + 12);
        c.fillText(st.covered ? `v=${st.src.v}` : 'ناقص!', sx + 3, sy + 24);
      });
    }

    const covArea = rm.floorMode === 'roll' ? plan.coveredAreaM2 : pieces.reduce((acc, p) => acc + (p.w / 100) * (p.h / 100), 0);
    const pct = clamp((covArea / Math.max(0.01, plan.floorAreaM2)) * 100, 0, 100).toFixed(1);
    const estPrice = Math.round(covArea * (d.unitPricePerM2 || 145));
    c.fillStyle = 'rgba(10,13,20,0.82)';
    c.fillRect(14, 14, W - 28, 32);
    c.fillStyle = '#edf1f7';
    c.font = '12px Cairo, sans-serif';
    c.textAlign = 'left';
    c.fillText(
      `أرضية ${rm.widthCm / 100}×${rm.depthCm / 100}م  ·  ${rm.floorMode === 'roll' ? `شرائح: ${plan.strips.length}، وصلات: ${plan.seams.length}، ناقص: ${plan.missingAreaM2.toFixed(1)} م²` : `قطع: ${pieces.length}`}  ·  التغطية: ${pct}% (${covArea.toFixed(1)} م²)  ·  تقديري: ${estPrice.toLocaleString('ar-SA')} ر.س`,
      24,
      34
    );
  }

  async function drawBoardStage(c, W, H, mode = 'editor', project = state, opts = {}) {
    const cat = project.catalog;
    const isExport = mode === 'export';
    let sc, ox, oy;
    if (isExport) {
      sc = Math.min(W / cat.boardW, H / cat.boardH);
      ox = 0;
      oy = 0;
      c.fillStyle = '#fbfaf7';
      c.fillRect(0, 0, W, H);
    } else {
      c.fillStyle = '#0c1017';
      c.fillRect(0, 0, W, H);
      const pad = 42;
      sc = Math.min((W - pad * 2) / cat.boardW, (H - pad * 2) / cat.boardH) * viewZoom;
      const bw = cat.boardW * sc;
      const bh = cat.boardH * sc;
      ox = (W - bw) / 2;
      oy = (H - bh) / 2;
      c.fillStyle = '#fbfaf7';
      c.fillRect(ox, oy, bw, bh);
      c.strokeStyle = '#d4af37';
      c.lineWidth = 2;
      c.strokeRect(ox, oy, bw, bh);
      boardTransform = { ox, oy, sc };
    }

    const onBoard = cat.swatches.filter(sw => sw.onBoard !== false);
    if (!onBoard.length && !isExport) {
      c.fillStyle = '#5f6775';
      c.font = '14px Cairo, sans-serif';
      c.textAlign = 'center';
      c.fillText('لا توجد عينات على البورد بعد — أضف عينة من معرض الرولات أو محرر الألوان', W / 2, H / 2);
    }

    for (const sw of onBoard) {
      const sx = ox + sw.x * sc;
      const sy = oy + sw.y * sc;
      let w = sw.w * sc;
      let h = sw.h * sc;
      const imgOrCanvas = await renderSwatchCanvas(sw, { w: Math.max(40, Math.round(w)), h: Math.max(40, Math.round(h)) }, project, opts);
      if (!imgOrCanvas) {
        c.fillStyle = 'rgba(226,85,85,0.35)';
        c.fillRect(sx, sy, w, h);
        continue;
      }
      if (cat.boardMode === 'full' && imgOrCanvas.width && imgOrCanvas.height) {
        h = w / (imgOrCanvas.width / imgOrCanvas.height);
      }
      c.drawImage(imgOrCanvas, sx, sy, w, h);

      const sync = checkCommercialLinkStatus(sw.commercialLink, project);
      c.strokeStyle = (!isExport && sw.id === selectedSwatchId)
        ? '#1fb89a'
        : (sync.stale ? '#e2a23b' : '#222');
      c.lineWidth = (!isExport && sw.id === selectedSwatchId) ? Math.max(2.5, sc * 0.25) : Math.max(1, sc * 0.1);
      c.strokeRect(sx, sy, w, h);

      c.textAlign = 'left';
      c.fillStyle = '#141923';
      c.font = `bold ${Math.max(11, Math.round(1.05 * sc))}px sans-serif`;
      c.fillText(`${sw.code} (${sw.w}×${sw.h} سم)${sync.stale ? ' !' : ''}`, sx, sy + h + Math.max(14, Math.round(1.5 * sc)));
    }

    const bh = cat.boardH * sc;
    c.textAlign = 'left';
    c.fillStyle = '#141923';
    c.fillRect(ox + 2 * sc, oy + bh - 3 * sc, 10 * sc, Math.max(4, sc * 0.45));
    c.font = `${Math.max(10, Math.round(sc))}px Cairo, sans-serif`;
    c.fillText('10 سم', ox + 2 * sc, oy + bh - 3.6 * sc);
  }

  /* =========================================================
     Catalog Designer: Single Page HTML Builder + QR Codes
     ========================================================= */
  async function buildCatalogPageMarkup(pg, project, pageNum, totalPages, opts = {}) {
    const cat = project.catalog;
    const footer = `<div class="leaf-footer"><span>${esc(cat.title)} · ${esc(project.collectionName)}</span><span>${pageNum} / ${totalPages}</span></div>`;

    if (pg.type === 'cover') {
      const coverLink = createCommercialLink(getActiveDesign(project), getColorway(getActiveDesign(project), getActiveDesign(project).activeColorwayId));
      const qrSvg = makeQrSvg(buildCatalogQrPayload(coverLink, project.collectionName), { cellSize: 2, margin: 1 });
      return {
        isCover: true,
        inner: `
          <div style="font-size:38px;color:#d4af37;margin-bottom:14px">◆</div>
          <h1 style="font-size:28px;margin:0;text-wrap:balance">${esc(cat.title)}</h1>
          <p style="color:#d2dae7;margin:10px 0 18px;font-size:13px">${esc(project.collectionName)}</p>
          <div style="background:#fff;padding:6px;border-radius:6px;width:82px;height:82px;margin:0 auto">${qrSvg}</div>
          <div style="font-size:10px;color:#c5ccd8;margin-top:6px">امسح للعرض السريع للمواصفات</div>
          <div class="scale-bar" style="color:#d4af37;margin-top:20px"><i></i><span>علامة فحص 10 سم (طباعة 100%)</span></div>
        `
      };
    }

    if (pg.type === 'toc') {
      const productPages = cat.pages.filter(p => p.type !== 'cover' && p.type !== 'toc');
      return {
        isCover: false,
        inner: `
          <div>
            <div class="leaf-header"><h2>${esc(pg.title)}</h2><span style="font-size:11px;color:#666">${productPages.length} صفحات</span></div>
            <ul style="list-style:none;padding:0;margin:0">
              ${productPages.length
                ? productPages.map((p, i) => {
                    const sw = p.swatchId ? cat.swatches.find(s => s.id === p.swatchId) : null;
                    return `<li style="display:flex;justify-content:space-between;padding:9px 2px;border-bottom:1px solid #e4e0d6;font-size:13px">
                      <span><b>${i + 1}.</b> ${esc(p.title)}</span>
                      <span class="mono" style="color:#8b6d1f;font-size:11.5px">${esc(sw?.code || (p.type === 'grid' ? 'توليفات' : 'منتج'))}</span>
                    </li>`;
                  }).join('')
                : '<li style="color:#666;padding:12px 0">لا توجد صفحات منتجات مضافة بعد.</li>'}
            </ul>
          </div>
          ${footer}
        `
      };
    }

    if (pg.type === 'swatch') {
      const sw = cat.swatches.find(s => s.id === pg.swatchId);
      if (!sw) {
        return { isCover: false, inner: `<div><div class="leaf-header"><h2>${esc(pg.title)}</h2></div><p style="color:#c00">العينة المرتبطة غير موجودة</p></div>${footer}` };
      }
      const imgOrCanvas = await renderSwatchCanvas(sw, { w: 480, h: 480 }, project, opts);
      const dataUrl = imgOrCanvas?.toDataURL ? imgOrCanvas.toDataURL('image/png') : (sw.snapshotDataUrl || '');
      const des = project.designs.find(d => d.id === sw.designId);
      const cw = des?.colorways.find(c => c.id === sw.colorwayId);
      const link = sw.commercialLink || createCommercialLink(des, cw, { widthCm: sw.w, heightCm: sw.h, sku: sw.code });
      const sync = checkCommercialLinkStatus(link, project);
      const qrSvg = makeQrSvg(buildCatalogQrPayload(link, project.collectionName), { cellSize: 2, margin: 1 });

      return {
        isCover: false,
        inner: `
          <div>
            <div class="leaf-header">
              <h2>${esc(pg.title)}</h2>
              <span class="mono" style="color:#8b6d1f;font-size:12px;font-weight:700">${esc(sw.code)}</span>
            </div>
            <div style="text-align:center;margin:10px 0 14px">
              <img src="${dataUrl}" alt="${esc(sw.code)}" style="max-width:100%;max-height:245px;object-fit:contain;border:1px solid #d8d4ca;border-radius:6px;background:#fff" />
            </div>
            <div class="spec-qr-row">
              <div>
                <div><b>SKU:</b> <span class="mono">${esc(link.sku)}</span> · <b>مراجعة:</b> <span class="mono">${esc(link.revisionId)}</span></div>
                <div><b>البصمة:</b> <span class="mono">#${esc(link.physicalFingerprint)}</span> · ${sync.stale ? '<span style="color:#c26a00;font-weight:700">تحتاج تحديث</span>' : '<span style="color:#16806b;font-weight:700">مطابق</span>'}</div>
                <div><b>القصاصة:</b> ${sw.w}×${sw.h} سم · <b>القص:</b> u=${sw.cutU || 0}, v=${sw.cutV || 0} سم</div>
                <div><b>الخامة:</b> ${esc(link.material)} · <b>ارتفاع الوبرة:</b> ${link.pileHeightMm} مم</div>
                <div><b>السعر المرجعي:</b> <b>${link.unitPricePerM2} ر.س / م²</b></div>
              </div>
              <div style="text-align:center">
                <div class="qr-box">${qrSvg}</div>
                <div class="qr-caption">QR المواصفات</div>
              </div>
            </div>
          </div>
          ${footer}
        `
      };
    }

    if (pg.type === 'single') {
      const ref = resolveDesignAndColorway(project, pg.designId, pg.colorwayId);
      if (!ref.ok) {
        return { isCover: false, inner: `<div><div class="leaf-header"><h2>${esc(pg.title)}</h2></div><p style="color:#c00">${esc(ref.reason)}</p></div>${footer}` };
      }
      const tex = await renderTextureCanvas(ref.design, ref.colorway.id, { project, ...opts });
      const link = createCommercialLink(ref.design, ref.colorway);
      const qrSvg = makeQrSvg(buildCatalogQrPayload(link, project.collectionName), { cellSize: 2, margin: 1 });
      return {
        isCover: false,
        inner: `
          <div>
            <div class="leaf-header">
              <h2>${esc(ref.design.name)}</h2>
              <span class="mono" style="color:#8b6d1f;font-size:11.5px">${esc(link.sku)}</span>
            </div>
            <div style="text-align:center;margin:10px 0 14px">
              <img src="${tex?.toDataURL() || ''}" alt="${esc(ref.design.name)}" style="max-width:100%;max-height:245px;object-fit:contain;border:1px solid #d8d4ca;border-radius:6px" />
            </div>
            <div class="spec-qr-row">
              <div>
                <div><b>التوليفة:</b> ${esc(ref.colorway.name)} · <b>كود:</b> <span class="mono">${esc(ref.colorway.code)}</span></div>
                <div><b>المقاس الفيزيائي:</b> ${ref.design.widthCm}×${ref.design.heightCm} سم</div>
                <div><b>البصمة الفيزيائية:</b> <span class="mono">#${esc(link.physicalFingerprint)}</span></div>
                <div><b>الخامة:</b> ${esc(link.material)}</div>
                <div><b>السعر المرجعي:</b> <b>${link.unitPricePerM2} ر.س / م²</b> · الوبرة ${link.pileHeightMm} مم</div>
              </div>
              <div style="text-align:center">
                <div class="qr-box">${qrSvg}</div>
                <div class="qr-caption">QR المواصفات</div>
              </div>
            </div>
          </div>
          ${footer}
        `
      };
    }

    if (pg.type === 'grid') {
      const d = project.designs.find(x => x.id === pg.designId);
      if (!d) return { isCover: false, inner: `<div><div class="leaf-header"><h2>${esc(pg.title)}</h2></div><p>التصميم غير موجود</p></div>${footer}` };
      const cards = [];
      for (const cw of d.colorways) {
        const tex = await renderTextureCanvas(d, cw.id, { project, ...opts });
        const fp = computePhysicalFingerprint(d, cw);
        cards.push(`<div class="book-card">
          <img src="${tex?.toDataURL() || ''}" alt="${esc(cw.name)}" />
          <div style="font-weight:700;margin-top:5px;font-size:12px">${esc(cw.name)}</div>
          <div class="mono" style="font-size:10px;color:#5f6673">${esc(cw.code)} · #${fp.slice(0, 4)}</div>
        </div>`);
      }
      return {
        isCover: false,
        inner: `
          <div>
            <div class="leaf-header">
              <h2>${esc(pg.title)}</h2>
              <span class="mono" style="color:#8b6d1f;font-size:11.5px">${esc(d.code)}</span>
            </div>
            <div class="book-grid">${cards.join('')}</div>
          </div>
          ${footer}
        `
      };
    }

    return { isCover: false, inner: `<div>${esc(pg.title)}</div>${footer}` };
  }

  /**
   * Interactive Double-Page Book Flip (RTL Spreads)
   */
  async function renderFlipBookSpread() {
    const pages = state.catalog.pages;
    const total = pages.length;
    const spreads = [];
    for (let i = 0; i < total; i += 2) {
      spreads.push([pages[i] || null, pages[i + 1] || null]);
    }
    if (!spreads.length) {
      flipBookView.innerHTML = '<div class="note">لا توجد صفحات في الكتالوج بعد.</div>';
      return;
    }
    flipSpreadIdx = clamp(flipSpreadIdx, 0, spreads.length - 1);
    const [rightPg, leftPg] = spreads[flipSpreadIdx];
    const rightNum = flipSpreadIdx * 2 + 1;
    const leftNum = flipSpreadIdx * 2 + 2;

    const rightBuilt = rightPg ? await buildCatalogPageMarkup(rightPg, state, rightNum, total) : null;
    const leftBuilt = leftPg ? await buildCatalogPageMarkup(leftPg, state, leftNum, total) : null;

    flipBookView.innerHTML = `
      <div class="flipbook-stage">
        <div class="book-spread ${flipAnimClass}" id="bookSpreadEl">
          <div class="spread-leaf ${rightBuilt ? (rightBuilt.isCover ? 'cover-leaf' : '') : 'blank-leaf'}">
            ${rightBuilt ? rightBuilt.inner : '<span>نهاية الكتالوج</span>'}
          </div>
          <div class="spread-leaf ${leftBuilt ? (leftBuilt.isCover ? 'cover-leaf' : '') : 'blank-leaf'}">
            ${leftBuilt ? leftBuilt.inner : '<span style="font-size:12px">صفحة ختامية فارغة</span>'}
          </div>
        </div>
      </div>
      <div class="spread-controls">
        <button id="btnFlipPrev" ${flipSpreadIdx <= 0 ? 'disabled' : ''}>الصفحة السابقة</button>
        <span class="tabular" style="font-size:12px;color:var(--muted)">
          انتشار <b style="color:var(--text)">${flipSpreadIdx + 1}</b> / ${spreads.length} · الصفحات ${rightNum}${leftPg ? `–${leftNum}` : ''} من ${total}
        </span>
        <button id="btnFlipNext" ${flipSpreadIdx >= spreads.length - 1 ? 'disabled' : ''}>الصفحة التالية</button>
      </div>
    `;

    flipBookView.querySelector('#btnFlipPrev').onclick = () => triggerBookFlip(-1);
    flipBookView.querySelector('#btnFlipNext').onclick = () => triggerBookFlip(1);
    flipAnimClass = '';
  }

  function triggerBookFlip(delta) {
    const spreadsCount = Math.ceil(state.catalog.pages.length / 2);
    const nextIdx = clamp(flipSpreadIdx + delta, 0, Math.max(0, spreadsCount - 1));
    if (nextIdx === flipSpreadIdx) return;
    flipAnimClass = delta > 0 ? 'flipping-next' : 'flipping-prev';
    flipSpreadIdx = nextIdx;
    renderFlipBookSpread();
  }

  async function renderBookHTML(project = state, targetEl = bookView, opts = {}) {
    const pages = project.catalog.pages;
    let html = '';
    for (let i = 0; i < pages.length; i++) {
      const built = await buildCatalogPageMarkup(pages[i], project, i + 1, pages.length, opts);
      const extraStyle = built.isCover
        ? 'background:linear-gradient(145deg,#131822,#262018);color:#f3e4b2;align-items:center;justify-content:center;text-align:center;'
        : '';
      html += `<div class="book-page" style="${extraStyle}">${built.inner}</div>`;
    }
    targetEl.innerHTML = html;
  }

  /* =========================================================
     Properties Inspector Panel
     ========================================================= */
  function renderProps() {
    const panel = document.getElementById('propsPanel');
    const d = getActiveDesign();

    if (currentStage === 'source') {
      const targetZone = state.roll.zones.find(x => x.id === activeRollZoneId) || state.roll.zones[0];
      const cw = getColorway(d, d.activeColorwayId);
      const fp = computePhysicalFingerprint(d, cw);

      panel.innerHTML = `
        <div class="section-block">
          <div class="section-head"><h4>التصاميم</h4><span class="meta-inline">${state.designs.length} تصميم</span></div>
          <div class="list">
            ${state.designs.map(x => `
              <div class="item ${x.id === d.id ? 'active' : ''}" data-sel-des="${x.id}">
                <span class="item-title">${esc(x.name)}</span>
                <span class="item-sub mono">${esc(x.code)}</span>
              </div>
            `).join('')}
          </div>
          <div class="row">
            <button id="dupDesign">نسخ</button>
            <button class="danger" id="delDesign">حذف</button>
          </div>
          ${targetZone ? `<button class="teal" id="btnApplyActiveToZone">تطبيق على منطقة (${esc(targetZone.name)})</button>` : ''}
        </div>

        <div class="section-block">
          <div class="section-head"><h4>بيانات المصدر والمنظور</h4><span class="meta-inline mono">#${fp}</span></div>
          <div><label>الاسم</label><input id="desName" value="${esc(d.name)}" /></div>
          <div class="row">
            <div><label>الكود</label><input id="desCode" class="mono" value="${esc(d.code)}" /></div>
            <div><label>نوع المنتج</label>
              <select id="desType">
                <option value="repeat" ${d.type === 'repeat' ? 'selected' : ''}>وحدة نقشة تتكرر</option>
                <option value="rug" ${d.type === 'rug' ? 'selected' : ''}>سجادة قطعة كاملة</option>
                <option value="plain" ${d.type === 'plain' ? 'selected' : ''}>موكيت سادة</option>
              </select>
            </div>
          </div>
          <div class="row">
            <div class="unit-wrap"><label>العرض الحقيقي</label><input type="number" id="desW" value="${d.widthCm}" /><span>سم</span></div>
            <div class="unit-wrap"><label>الارتفاع الحقيقي</label><input type="number" id="desH" value="${d.heightCm}" /><span>سم</span></div>
          </div>
          <div class="row">
            <button class="teal" id="btnRectifyQuad">تصحيح المنظور</button>
            <button id="rot90">تدوير 90°</button>
          </div>
          <button id="resetCrop">إعادة ضبط القص والنقاط</button>
        </div>

        <div class="section-block">
          <div class="section-head"><h4>المواصفات التجارية (Bridge)</h4></div>
          <div class="row">
            <div class="unit-wrap"><label>السعر المرجعي</label><input type="number" id="desPrice" value="${d.unitPricePerM2 ?? 145}" /><span>ر.س/م²</span></div>
            <div class="unit-wrap"><label>ارتفاع الوبرة</label><input type="number" id="desPile" value="${d.pileHeightMm ?? 11}" /><span>مم</span></div>
          </div>
          <div><label>الخامة</label><input id="desMaterial" value="${esc(d.material || '')}" /></div>
          <div class="note">أي تعديل في المقاس أو التوليفة أو الخامة يغيّر البصمة الفيزيائية (<span class="mono">#${fp}</span>) وينبّه عينات الكتالوج تلقائيًا.</div>
        </div>
      `;

      panel.querySelectorAll('[data-sel-des]').forEach(el => {
        el.onclick = () => { state.activeDesignId = el.dataset.selDes; activeMaskId = getActiveDesign().masks[0]?.id || null; renderAll(); };
      });
      if (targetZone) panel.querySelector('#btnApplyActiveToZone').onclick = () => applyDesignToZone(targetZone, d, d.activeColorwayId);
      panel.querySelector('#desName').onchange = e => { pushUndo(); d.name = e.target.value; renderAll(); };
      panel.querySelector('#desCode').onchange = e => { pushUndo(); d.code = e.target.value; renderAll(); };
      panel.querySelector('#desType').onchange = e => { pushUndo(); d.type = e.target.value; invalidateCaches(); renderAll(); };
      panel.querySelector('#desW').onchange = e => { pushUndo(); d.widthCm = clampDimCm(e.target.value); invalidateCaches(); renderAll(); };
      panel.querySelector('#desH').onchange = e => { pushUndo(); d.heightCm = clampDimCm(e.target.value); invalidateCaches(); renderAll(); };
      panel.querySelector('#desPrice').onchange = e => { pushUndo(); d.unitPricePerM2 = Math.max(1, +e.target.value); render(); };
      panel.querySelector('#desPile').onchange = e => { pushUndo(); d.pileHeightMm = Math.max(1, +e.target.value); render(); };
      panel.querySelector('#desMaterial').onchange = e => { pushUndo(); d.material = e.target.value; render(); };
      panel.querySelector('#rot90').onclick = () => { pushUndo(); d.rotationDeg = (d.rotationDeg + 90) % 360; invalidateCaches(); renderAll(); };
      panel.querySelector('#resetCrop').onclick = () => {
        pushUndo();
        d.crop = { x: 0, y: 0, w: d.naturalW, h: d.naturalH };
        d.perspectivePts = [{ x: 0, y: 0 }, { x: d.naturalW, y: 0 }, { x: d.naturalW, y: d.naturalH }, { x: 0, y: d.naturalH }];
        invalidateCaches();
        renderAll();
      };
      panel.querySelector('#btnRectifyQuad').onclick = async () => {
        try {
          if (!isQuadConvex(d.perspectivePts) || polygonArea(d.perspectivePts) < 500) {
            return toast('النقاط الأربع متقاطعة أو غير محدّبة أو مساحتها صغيرة جدًا', true);
          }
          const img = await loadImage(d.srcDataUrl);
          if (!img) return;
          const sw = img.naturalWidth || img.width;
          const sh = img.naturalHeight || img.height;
          const quadNorm = d.perspectivePts.map(pt => ({
            x: clamp(pt.x / Math.max(1, sw), 0, 1),
            y: clamp(pt.y / Math.max(1, sh), 0, 1)
          }));
          const outW = clamp(Math.round(d.widthCm * 8), 256, 1280);
          const outH = clamp(Math.round(d.heightCm * 8), 256, 1280);
          const rectified = rectifyImageToCanvas(img, quadNorm, null, { width: outW, height: outH });
          if (!rectified) return toast('تعذر تصحيح المنظور', true);
          pushUndo();
          d.srcDataUrl = rectified.toDataURL('image/png');
          d.naturalW = rectified.width;
          d.naturalH = rectified.height;
          d.crop = { x: 0, y: 0, w: rectified.width, h: rectified.height };
          d.perspectivePts = [{ x: 0, y: 0 }, { x: rectified.width, y: 0 }, { x: rectified.width, y: rectified.height }, { x: 0, y: rectified.height }];
          await buildAutoMasks(d, paletteK);
          toast('تم تصحيح المنظور وإعادة بناء الأقنعة في OKLab');
          renderAll();
        } catch (err) {
          toast(err.message, true);
        }
      };
      panel.querySelector('#dupDesign').onclick = () => {
        pushUndo();
        const copy = JSON.parse(JSON.stringify(d));
        copy.id = uid('des');
        copy.name += ' (نسخة)';
        copy.colorways = copy.colorways.map(c => ({ ...c, id: uid('col') }));
        copy.activeColorwayId = copy.colorways[0].id;
        state.designs.push(copy);
        state.activeDesignId = copy.id;
        renderAll();
      };
      panel.querySelector('#delDesign').onclick = () => {
        if (state.designs.length <= 1) return toast('لا يمكن حذف آخر تصميم', true);
        pushUndo();
        state.designs = state.designs.filter(x => x.id !== d.id);
        state.activeDesignId = state.designs[0].id;
        renderAll();
      };
    } else if (currentStage === 'colors') {
      const cw = getColorway(d, d.activeColorwayId);
      const targetZone = state.roll.zones.find(x => x.id === activeRollZoneId) || state.roll.zones[0];
      const spPct = Math.round((d.shadowPreserve ?? 0.68) * 100);

      panel.innerHTML = `
        <div class="section-block">
          <div class="section-head"><h4>التوليفات اللونية</h4><span class="meta-inline">${d.colorways.length} توليفات</span></div>
          <div class="list">
            ${d.colorways.map(c => `
              <div class="item ${c.id === cw.id ? 'active' : ''}" data-sel-cw="${c.id}">
                <span class="item-title">${esc(c.name)}</span>
                <span class="item-sub mono">${esc(c.code)}</span>
              </div>
            `).join('')}
          </div>
          <div class="row">
            <button class="teal" id="genCw">+ توليفة</button>
            <select id="selPaletteK" aria-label="عدد الألوان">
              <option value="4" ${paletteK === 4 ? 'selected' : ''}>4 صبغات OKLab</option>
              <option value="6" ${paletteK === 6 ? 'selected' : ''}>6 صبغات OKLab</option>
              <option value="8" ${paletteK === 8 ? 'selected' : ''}>8 صبغات OKLab</option>
            </select>
          </div>
          <button id="autoMasksBtn">استخراج لوحة الألوان بـ K-Means++ (OKLab)</button>
          <button class="primary" id="btnAddCwToCatalog">إضافة التوليفة إلى الكتالوج</button>
          ${targetZone ? `<button id="btnApplyCwToZone">تطبيق على (${esc(targetZone.name)})</button>` : ''}
        </div>

        <div class="section-block">
          <div class="section-head"><h4>الأقنعة وحفظ الظلال</h4><span class="meta-inline">${d.masks.length} مناطق</span></div>
          <div>
            <div class="range-line"><span>حفظ الإضاءة والظلال (shadowPreserve)</span><b>${spPct}%</b></div>
            <input type="range" id="shadowPreserveRange" min="0" max="100" value="${spPct}" />
          </div>
          <label class="check-row"><input type="checkbox" id="chkOverlay" ${maskOverlayVisible ? 'checked' : ''} /> إظهار تظليل القناع النشط</label>
          <div class="list">
            ${d.masks.map(m => `
              <div class="item ${m.id === activeMaskId ? 'active' : ''}" data-sel-m="${m.id}">
                <span class="item-title"><span class="swatch-dot" style="background:${cw.assignments[m.id] || m.color}"></span>${esc(m.name)}${m.locked ? ' (مقفل)' : ''}</span>
                <span class="item-sub">${m.areaPct}%</span>
              </div>
            `).join('')}
          </div>
          <div class="row">
            <div><label>لون الصبغة</label><input type="color" id="maskColorPick" value="${cw.assignments[activeMaskId] || '#d4af37'}" /></div>
            <div><label>أداة الفرشاة</label><select id="brushMode"><option value="add" ${maskBrushMode === 'add' ? 'selected' : ''}>إضافة</option><option value="erase" ${maskBrushMode === 'erase' ? 'selected' : ''}>مسح</option></select></div>
          </div>
          <div class="row">
            <button id="toggleLockMask">قفل / فتح القناع</button>
            <button id="toggleWeave">${d.renderMode === 'weave' ? 'ألوان صافية' : 'محاكاة نسيج'}</button>
          </div>
        </div>
      `;

      panel.querySelectorAll('[data-sel-cw]').forEach(el => {
        el.onclick = () => { d.activeColorwayId = el.dataset.selCw; invalidateCaches(); renderAll(); };
      });
      panel.querySelectorAll('[data-sel-m]').forEach(el => {
        el.onclick = () => { activeMaskId = el.dataset.selM; renderAll(); };
      });
      panel.querySelector('#selPaletteK').onchange = e => { paletteK = +e.target.value; };
      panel.querySelector('#shadowPreserveRange').oninput = e => {
        d.shadowPreserve = +e.target.value / 100;
        invalidateCaches();
        render();
        e.target.previousElementSibling.querySelector('b').textContent = `${e.target.value}%`;
      };
      panel.querySelector('#chkOverlay').onchange = e => { maskOverlayVisible = e.target.checked; render(); };
      panel.querySelector('#autoMasksBtn').onclick = async () => {
        pushUndo();
        await buildAutoMasks(d, paletteK);
        toast(`تم استخراج ${d.masks.length} صبغات عبر OKLab K-Means++`);
        renderAll();
      };
      panel.querySelector('#btnAddCwToCatalog').onclick = () => openSampleModal({ mode: 'colorway', designId: d.id, colorwayId: cw.id });
      if (targetZone) panel.querySelector('#btnApplyCwToZone').onclick = () => applyDesignToZone(targetZone, d, cw.id);
      panel.querySelector('#genCw').onclick = () => {
        pushUndo();
        const nc = { id: uid('col'), name: `توليفة ${d.colorways.length + 1}`, code: `CW-0${d.colorways.length + 1}`, assignments: { ...cw.assignments }, version: 1 };
        d.colorways.push(nc);
        d.activeColorwayId = nc.id;
        invalidateCaches();
        renderAll();
      };
      panel.querySelector('#maskColorPick').oninput = e => {
        if (!activeMaskId) return;
        cw.assignments[activeMaskId] = e.target.value;
        cw.version = (cw.version || 1) + 1;
        invalidateCaches();
        render();
      };
      panel.querySelector('#brushMode').onchange = e => { maskBrushMode = e.target.value; };
      panel.querySelector('#toggleLockMask').onclick = () => {
        const m = d.masks.find(x => x.id === activeMaskId);
        if (!m) return;
        pushUndo();
        m.locked = !m.locked;
        invalidateCaches();
        renderAll();
      };
      panel.querySelector('#toggleWeave').onclick = () => {
        pushUndo();
        d.renderMode = d.renderMode === 'weave' ? 'flat' : 'weave';
        invalidateCaches();
        renderAll();
      };
    } else if (currentStage === 'roll') {
      const r = state.roll;
      const z = r.zones.find(x => x.id === activeRollZoneId) || r.zones[0];
      if (z) activeRollZoneId = z.id;
      const zRef = z ? resolveDesignAndColorway(state, z.designId, z.colorwayId) : null;
      const zDesign = zRef?.design || state.designs.find(x => x.id === z?.designId);

      panel.innerHTML = `
        <div class="section-block">
          <div class="section-head"><h4>أبعاد الرول المرجعي</h4></div>
          <div class="row">
            <div class="unit-wrap"><label>العرض (u)</label><input type="number" id="rW" value="${r.widthCm}" /><span>سم</span></div>
            <div class="unit-wrap"><label>الطول (v)</label><input type="number" id="rL" value="${r.lengthCm}" /><span>سم</span></div>
          </div>
        </div>

        <div class="section-block">
          <div class="section-head"><h4>مناطق الرول</h4><span class="meta-inline">${r.zones.length} مناطق</span></div>
          <div class="list">
            ${r.zones.map(zz => {
              const rf = resolveDesignAndColorway(state, zz.designId, zz.colorwayId);
              return `<div class="item ${zz.id === activeRollZoneId ? 'active' : ''} ${!rf.ok ? 'error' : ''}" data-sel-z="${zz.id}">
                <span class="item-title">${esc(zz.name)}${!rf.ok ? ' (تحذير)' : ''}</span>
                <span class="item-sub">${zz.w}×${zz.h}</span>
              </div>`;
            }).join('')}
          </div>
          ${z ? `
            ${!zRef.ok
              ? `<div class="note warn">${esc(zRef.reason)}</div>`
              : `<div class="thumb-box"><img src="${zRef.design.srcDataUrl}" alt="${esc(z.name)}" /><div><b style="font-size:12px">${esc(z.name)}</b><div class="meta-inline">${esc(zRef.design.name)} · <span class="mono">${esc(zRef.colorway.code)}</span></div></div></div>`}
            <div><label>تصميم المنطقة</label>
              <select id="zDes">${state.designs.map(ds => `<option value="${ds.id}" ${ds.id === z.designId ? 'selected' : ''}>${esc(ds.name)} (${esc(ds.code)})</option>`).join('')}</select>
            </div>
            <div><label>التوليفة</label>
              <select id="zCw">${(zDesign?.colorways || []).map(c => `<option value="${c.id}" ${c.id === z.colorwayId ? 'selected' : ''}>${esc(c.name)} (${esc(c.code)})</option>`).join('')}</select>
            </div>
            ${pendingRepeatChoice && pendingRepeatChoice.zoneId === z.id ? `
              <div class="note amber">تغيّر المقاس الفيزيائي للنقشة! اختر:
                <div class="row" style="margin-top:6px">
                  <button class="teal btn-sm" id="btnUseNewRepeat">جديد (${pendingRepeatChoice.newW}×${pendingRepeatChoice.newH})</button>
                  <button class="btn-sm" id="btnKeepZoneRepeat">الحالي (${z.repeatWCm}×${z.repeatHCm})</button>
                </div>
              </div>` : ''}
            <div class="row">
              <div class="unit-wrap"><label>u بداية</label><input type="number" id="zX" value="${z.x}" /><span>سم</span></div>
              <div class="unit-wrap"><label>العرض</label><input type="number" id="zW" value="${z.w}" /><span>سم</span></div>
            </div>
            <div class="row">
              <div class="unit-wrap"><label>تكرار أفقي</label><input type="number" id="zRW" value="${z.repeatWCm}" /><span>سم</span></div>
              <div class="unit-wrap"><label>تكرار رأسي</label><input type="number" id="zRH" value="${z.repeatHCm}" /><span>سم</span></div>
            </div>
          ` : ''}
        </div>
      `;

      panel.querySelector('#rW').onchange = e => { pushUndo(); r.widthCm = Math.max(20, +e.target.value); render(); };
      panel.querySelector('#rL').onchange = e => { pushUndo(); r.lengthCm = Math.max(20, +e.target.value); render(); };
      panel.querySelectorAll('[data-sel-z]').forEach(el => {
        el.onclick = () => { activeRollZoneId = el.dataset.selZ; pendingRepeatChoice = null; renderAll(); };
      });
      if (z) {
        panel.querySelector('#zDes').onchange = e => { const newD = state.designs.find(ds => ds.id === e.target.value); if (newD) applyDesignToZone(z, newD, newD.activeColorwayId || newD.colorways[0].id); };
        panel.querySelector('#zCw').onchange = e => { pushUndo(); z.colorwayId = e.target.value; render(); };
        panel.querySelector('#zX').onchange = e => { pushUndo(); z.x = +e.target.value; render(); };
        panel.querySelector('#zW').onchange = e => { pushUndo(); z.w = Math.max(5, +e.target.value); render(); };
        panel.querySelector('#zRW').onchange = e => { pushUndo(); z.repeatWCm = Math.max(5, +e.target.value); render(); };
        panel.querySelector('#zRH').onchange = e => { pushUndo(); z.repeatHCm = Math.max(5, +e.target.value); render(); };
        if (pendingRepeatChoice && pendingRepeatChoice.zoneId === z.id) {
          panel.querySelector('#btnUseNewRepeat').onclick = () => { pushUndo(); z.repeatWCm = pendingRepeatChoice.newW; z.repeatHCm = pendingRepeatChoice.newH; pendingRepeatChoice = null; renderAll(); };
          panel.querySelector('#btnKeepZoneRepeat').onclick = () => { pendingRepeatChoice = null; renderAll(); };
        }
      }
    } else if (currentStage === 'gallery') {
      const g = Object.assign(state.gallery,normalizeGallerySettings(state.gallery));
      const curRoll = g.rolls.find(r => r.id === selectedGalleryRollId) || g.rolls[0];
      if (curRoll) selectedGalleryRollId = curRoll.id;
      const curIdx = g.rolls.findIndex(r => r.id === selectedGalleryRollId);
      const targetZoneId = curRoll?.targetZoneId || state.roll.zones[0]?.id;
      const resolved = curRoll ? resolveRollAppearance(state, curRoll.id) : null;
      const tZone = resolved?.zones?.find(z => z.id === targetZoneId);
      const tDesign = state.designs.find(x => x.id === tZone?.designId) || d;
      const uv = curRoll ? computeRollUvMetrics(effectiveGalleryRoll(state,curRoll)) : null;
      const idInfo = resolved?.identity;
      const optionList=(items,value)=>items.map(([v,label])=>`<option value="${esc(v)}" ${String(v)===String(value)?'selected':''}>${esc(label)}</option>`).join('');
      const lightControls=[['exposure','التعريض',.5,1.6,.01],['ambientIntensity','الضوء المحيطي',0,1.5,.05],['directIntensity','الضوء المباشر',0,2,.05],['envIntensity','ضوء البيئة',0,1,.05],['temperatureK','حرارة اللون K',3000,7500,100],['contrast','التباين',.7,1.5,.01]];
      const crop=normalizeCropRect(curRoll?.cropRect);
      const openSections=[...panel.querySelectorAll("details")].map(el=>el.open);
      const validIds=new Set(g.rolls.map(r=>r.id));
      for(const id of galleryMultiSelected)if(!validIds.has(id))galleryMultiSelected.delete(id);

      panel.innerHTML = `
        <div class="section-block">
          <div class="section-head"><h4>إعدادات المعرض</h4><span class="meta-inline">${g.rolls.length}/${GALLERY_LIMITS.MAX_ROLLS}</span></div>
          <select id="gTpl">
            <option value="warm" ${g.template === 'warm' ? 'selected' : ''}>معرض دافئ</option>
            <option value="bright" ${g.template === 'bright' ? 'selected' : ''}>صالة مشرقة</option>
            <option value="premium" ${g.template === 'premium' ? 'selected' : ''}>صالة فاخرة</option>
            <option value="neutral" ${g.template === 'neutral' ? 'selected' : ''}>استوديو محايد</option>
          </select>
          <label>أرضية المعرض</label>
          <select id="gFloorMode">${optionList(FLOOR_MODES,g.floorMode)}</select>
          <div class="row"><button id="gFullFloor" class="teal">فرش بالرول المحدد</button><select id="gFloorRotation">${optionList([[0,'دوران 0°'],[90,'90°'],[180,'180°'],[270,'270°']],g.floorRotationDeg)}</select></div>
          <label>زاوية العرض</label>
          <select id="gView">${optionList(CAMERA_PRESETS,g.viewPreset)}</select>
          <div class="row"><button id="gSaveCamera">حفظ الزاوية</button><button id="gCenterCamera">توسيط</button></div>
          <div class="row">
            <div><label>عدد الرولات (1–16)</label><input type="number" id="gCount" min="1" max="16" value="${g.rolls.length}"></div>
            <div><label>التباعد (سم)</label><input type="number" id="gSpacing" min="0" max="150" value="${g.spacingCm}"></div>
          </div>
          <div class="row"><button data-gspace="2">متلاصق</button><button data-gspace="4">متقارب</button><button data-gspace="8">تجاري</button><button data-gspace="24">متباعد</button></div>
          <div class="row"><button id="gReference10">عرض 10 رولات</button><button id="gResetSettings">استعادة الإعدادات</button></div>
          <details><summary>العرض والمنصة والتسميات</summary>
            <label>عنوان المعرض</label><input id="gTitle" value="${esc(g.collectionTitle||state.collectionName||'')}">
            <select id="gLabels">${optionList(LABEL_MODES,g.labelMode)}</select>
            <label class="check-row"><input id="gShowTitle" type="checkbox" ${g.showCollectionTitle?'checked':''}>إظهار العنوان</label>
            <label class="check-row"><input id="gHeightGauge" type="checkbox" ${g.showHeightIndicator?'checked':''}>مؤشر الارتفاع</label>
            <label>جودة العرض</label><select id="gQuality">${optionList(QUALITY_PRESETS,g.qualityPreset)}</select>
            <label>عدسة FOV</label><input type="number" id="gFov" min="22" max="58" value="${g.cameraFovDeg}">
            <label>الرولات الديكورية لكل جانب</label><input type="number" id="gDecorCount" min="0" max="5" value="${g.decorCount}">
            <label>إضاءة الخلفية</label><input type="number" id="gDecorLight" min="0" max="1.5" step=".05" value="${g.sideDecorLightIntensity}">
          </details>
          <details><summary>تخصيص الإضاءة ومطابقة الألوان</summary>
            <select id="gLightMode">${optionList([['accurate','مطابقة لونية'],['realistic','معرض واقعي'],['commercial','تصوير تجاري']],g.lighting.displayMode)}</select>
            <label class="check-row"><input id="gOriginalColor" type="checkbox" ${g.lighting.preserveOriginalColor?'checked':''}>حفظ اللون الأصلي</label>
            ${lightControls.map(([key,label,min,max,step])=>`<label>${label}</label><input data-glight="${key}" type="number" min="${min}" max="${max}" step="${step}" value="${g.lighting[key]}">`).join('')}
            <button id="gResetLight">استعادة الإضاءة</button>
          </details>
          <details><summary>التصدير الاحترافي</summary>
            <div class="row"><select id="gExportFormat">${optionList([['png','PNG'],['jpeg','JPG'],['webp','WebP']],g.exportFormat)}</select><select id="gExportRes">${optionList([[1280,'HD'],[1920,'Full HD'],[2560,'2K'],[3840,'4K']],g.exportLongEdge)}</select></div>
            <select id="gExportAspect">${optionList([[16/9,'16:9'],[4/3,'4:3'],[1,'1:1'],[.8,'4:5'],[9/16,'9:16']],g.exportAspect)}</select>
            <label class="check-row"><input id="gExportSku" type="checkbox" ${g.exportSku?'checked':''}>تضمين المقاسات وSKU</label>
            <label class="check-row"><input id="gExportClean" type="checkbox" ${g.exportClean?'checked':''}>صورة نظيفة بدون نصوص</label>
            <label>علامة مائية</label><input id="gExportWatermark" value="${esc(g.exportWatermark||'')}">
            <label>شعار التصدير</label><input id="gExportLogo" type="file" accept="image/png,image/jpeg,image/webp">
            <button id="gClearLogo">إزالة الشعار</button>
            <button id="gExportNow" class="primary">تصدير احترافي</button>
            <button id="gSaveOutput">حفظ لقطة المعرض في المشروع</button>
            ${(g.savedOutputs||[]).map(o=>`<div class="row"><button data-gdownload="${esc(o.id)}">${esc(o.name)}</button><button data-gdelete="${esc(o.id)}">حذف</button></div>`).join('')}
          </details>
          <label class="check-row"><input type="checkbox" id="chkCompareLock" ${g.compareLocked ? 'checked' : ''} /> وضع مقارنة (تثبيت القطر والزاوية والإضاءة)</label>
          <div class="row">
            <button id="addRoll">+ رول مرتبط</button>
            <button class="teal" id="btnUploadCustomRoll">رفع رول مخصص</button>
          </div>
          <div class="row"><select id="gCatalogSource"><option value="">إضافة من الكتالوج</option>${state.catalog.swatches.map(sw=>`<option value="${esc(sw.id)}">${esc(sw.code||sw.name||sw.id)}</option>`).join('')}</select><button id="gAddCatalog">إضافة</button></div>
          <div class="row"><button id="gReplaceImage">استبدال صورة المحدد</button><button id="gMoveRight">يسارًا</button></div>
          <details><summary>ترتيب الرولات والتخصيص الجماعي</summary>
            <div class="row"><button id="gSelectAll">تحديد الكل</button><button id="gClearSelection">إلغاء التحديد</button></div>
            ${g.rolls.map((r,i)=>`<label class="check-row"><input type="checkbox" data-gselect="${esc(r.id)}" ${galleryMultiSelected.has(r.id)?'checked':''}>${i+1}. ${esc(r.name)}</label>`).join('')}
            <button id="gBulkApply">نسخ أبعاد وتكرار المحدد للمجموعة</button>
          </details>
          <div class="row-3">
            <button id="dupRoll" class="btn-sm">نسخ</button>
            <button id="moveLeft" class="btn-sm">يمينًا</button>
            <button class="danger btn-sm" id="remRoll">حذف</button>
          </div>
        </div>

        ${curRoll ? `
        <div class="section-block">
          <div class="section-head">
            <h4>${esc(curRoll.name)}</h4>
            <span class="meta-inline ${idInfo?.isCustomUpload ? 'meta-ok' : ''}">${idInfo?.isCustomUpload ? 'رول مخصص مستقل' : 'مرتبط بتصميم'}</span>
          </div>
          <select id="selGalleryRoll">${g.rolls.map(rr => `<option value="${rr.id}" ${rr.id === curRoll.id ? 'selected' : ''}>${esc(rr.name)} (${rr.isCustomUpload ? 'مخصص' : 'تصميم'})</option>`).join('')}</select>

          <div class="metrics-grid">
            <div class="metric-cell"><label>معرف الفتحة (Slot)</label><div class="mono" style="font-size:10.5px">${esc(idInfo?.slotId)}</div></div>
            <div class="metric-cell"><label>المحيط (πD)</label><div>${uv.circumferenceM.toFixed(2)} م</div></div>
            <div class="metric-cell"><label>التكرار الأفقي</label><div>${uv.horizontalRepeats.toFixed(2)} ×</div></div>
            <div class="metric-cell"><label>التكرار الرأسي</label><div>${uv.verticalRepeats.toFixed(2)} ×</div></div>
          </div>

          <div><label>اسم الخامة</label><input id="gRollName" value="${esc(curRoll.name)}"></div>
          <div><label>كود اللون</label><input id="gColorCode" value="${esc(curRoll.colorCode||'')}"></div>
          <details><summary>قص الخامة ومعاينة 3×3</summary>
            <div class="row"><div><label>يسار %</label><input id="gCropX" type="number" min="0" max="95" value="${Math.round(crop.x*100)}"></div><div><label>أعلى %</label><input id="gCropY" type="number" min="0" max="95" value="${Math.round(crop.y*100)}"></div></div>
            <div class="row"><div><label>العرض %</label><input id="gCropW" type="number" min="5" max="100" value="${Math.round(crop.width*100)}"></div><div><label>الطول %</label><input id="gCropH" type="number" min="5" max="100" value="${Math.round(crop.height*100)}"></div></div>
            <div class="row"><button id="gCropApply">تطبيق القص</button><button id="gCropReset">إلغاء القص</button></div>
            <canvas id="gRepeatPreview" width="270" height="180" style="width:100%;height:auto"></canvas>
          </details>
          <details><summary>محاكاة النسيج والوبرة</summary>
            <label class="check-row"><input id="gPlainCarpet" type="checkbox" ${curRoll.plainCarpet?'checked':''}>موكيت سادة — إزالة فواصل تكرار العينة</label>
            <label>وضوح السادة</label><input type="number" data-gpile="plainDetail" min="0" max="1" step=".05" value="${clampNumber(curRoll.plainDetail,0,1,.75)}">
            <label class="check-row"><input id="gPileEnabled" type="checkbox" ${curRoll.pileEnabled!==false?'checked':''}>محاكاة الوبرة</label>
            <select id="gPileType">${optionList([['cut_pile','وبر مقصوص'],['loop_pile','وبر عقَد'],['flatweave','نسيج مسطح']],curRoll.pileType||'cut_pile')}</select>
            ${[['pileIntensity','عمق الوبرة',0,1.5,.05,.55],['pileDensity','كثافة النسيج',.25,3,.05,1],['pileDirectionDeg','اتجاه الوبرة',0,360,5,12],['pileRoughness','الخشونة',.2,1,.05,.86],['pileSheen','اللمعان',0,1,.05,.18],['pileVariation','التفاوت السطحي',0,1,.05,.24],['edgeShadeIntensity','تظليل الحواف',0,1,.05,.38],['detailSharpness','حدة التفاصيل',0,1,.05,0]].map(([key,label,min,max,step,def])=>`<label>${label}</label><input type="number" data-gpile="${key}" min="${min}" max="${max}" step="${step}" value="${clampNumber(curRoll[key],min,max,def)}">`).join('')}
            <label>دوران فحص مؤقت</label><input id="gInspectSpin" type="range" min="-180" max="180" value="${galleryCompareSpin}">
            <button id="gResetSpin">إرجاع دوران الفحص</button>
          </details>
          <div>
            <label>رمز SKU المستقل (ROKA-OI-01)</label>
            <input id="grCustomSku" class="mono" placeholder="${curRoll.isCustomUpload ? 'اتركه فارغًا أو أدخل رمزًا خاصًا (يُمنع FL-*)' : 'اختياري لتجاوز رمز التصميم'}" value="${esc(curRoll.customSku || '')}" />
          </div>

          ${!curRoll.isCustomUpload ? `
            <div><label>المنطقة المستهدفة</label>
              <select id="grTargetZone">${state.roll.zones.map(zz => `<option value="${zz.id}" ${zz.id === targetZoneId ? 'selected' : ''}>${esc(zz.name)}</option>`).join('')}</select>
            </div>
            <div><label>التصميم</label>
              <select id="grDesign">${state.designs.map(ds => `<option value="${ds.id}" ${ds.id === tZone?.designId ? 'selected' : ''}>${esc(ds.name)} (${esc(ds.code)})</option>`).join('')}</select>
            </div>
            <div><label>التوليفة</label>
              <select id="grColorway">${(tDesign?.colorways || []).map(c => `<option value="${c.id}" ${c.id === tZone?.colorwayId ? 'selected' : ''}>${esc(c.name)} (${esc(c.code)})</option>`).join('')}</select>
            </div>
          ` : `<div class="note">رول مخصص معزول عن رموز <span class="mono">FL-*</span> الافتراضية ومعرّفات التصميم الأخرى.</div>`}
        </div>

        <div class="section-block">
          <div class="section-head"><h4>هندسة الأسطوانة والـ UV</h4></div>
          <div class="seg-bar">
            <button id="scalePhysicalBtn" class="${curRoll.scaleMode !== 'repeat_count' ? 'active' : ''}">مقاس فيزيائي</button>
            <button id="scaleCountBtn" class="${curRoll.scaleMode === 'repeat_count' ? 'active' : ''}">عدد التكرارات</button>
          </div>
          <div class="row">
            <div class="unit-wrap"><label>ارتفاع الرول</label><input type="number" step="0.1" id="grHeightM" value="${curRoll.heightM}" /><span>م</span></div>
            <div class="unit-wrap"><label>القطر</label><input type="number" id="grDiamCm" value="${curRoll.diameterCm}" /><span>سم</span></div>
          </div>
          ${curRoll.scaleMode === 'repeat_count' ? `
            <div class="row">
              <div><label>تكرار رأسي</label><input type="number" step="0.5" id="grRepCountV" value="${curRoll.repeatCountVertical}" /></div>
              <div style="display:flex;align-items:end;padding-bottom:6px">
                <label class="check-row"><input type="checkbox" id="grAspectLock" ${curRoll.aspectLocked !== false ? 'checked' : ''} /> قفل النسبة</label>
              </div>
            </div>
          ` : `
            <div class="row">
              <div class="unit-wrap"><label>عرض التكرار</label><input type="number" id="grRepW" value="${curRoll.repeatWidthCm}" /><span>سم</span></div>
              <div class="unit-wrap"><label>طول التكرار</label><input type="number" id="grRepL" value="${curRoll.repeatLengthCm}" /><span>سم</span></div>
            </div>
          `}
          <div class="row">
            <div><label>توجيه النقشة</label>
              <select id="grOrient">
                <option value="0" ${curRoll.orientationDeg === 0 ? 'selected' : ''}>0°</option>
                <option value="90" ${curRoll.orientationDeg === 90 ? 'selected' : ''}>90°</option>
                <option value="180" ${curRoll.orientationDeg === 180 ? 'selected' : ''}>180°</option>
                <option value="270" ${curRoll.orientationDeg === 270 ? 'selected' : ''}>270°</option>
              </select>
            </div>
            <div><label>اتجاه اللف</label>
              <select id="rollSign">
                <option value="1" ${curRoll.windingSign !== -1 ? 'selected' : ''}>أمامي (+1)</option>
                <option value="-1" ${curRoll.windingSign === -1 ? 'selected' : ''}>عكسي (−1)</option>
              </select>
            </div>
          </div>
          <div>
            <div class="range-line"><span>دوران الأسطوانة</span><b>${curRoll.rotationDeg}°</b></div>
            <input type="range" id="rollRot" min="-180" max="180" value="${curRoll.rotationDeg}" />
          </div>
          <button class="primary" id="btnTakeSample">أخذ عينة من هذا الرول للكتالوج</button>
        </div>` : ''}
      `;

      panel.querySelectorAll('details').forEach((el,i)=>{el.open=!!openSections[i];});
      const on=(id,event,fn)=>{const el=panel.querySelector('#'+id);if(el)el.addEventListener(event,fn);};
      const change=(id,key,parse=v=>v)=>on(id,'change',e=>{pushUndo();g[key]=parse(e.target.value);renderAll();});
      const check=(id,key)=>on(id,'change',e=>{pushUndo();g[key]=e.target.checked;renderAll();});
      change('gFloorMode','floorMode');change('gFloorRotation','floorRotationDeg',Number);
      on('gView','change',e=>setGalleryView(e.target.value));change('gSpacing','spacingCm',v=>clampNumber(v,0,150,2));
      change('gTitle','collectionTitle',v=>v.slice(0,100));change('gLabels','labelMode');
      change('gQuality','qualityPreset');change('gFov','cameraFovDeg',v=>clampNumber(v,22,58,34));
      change('gDecorCount','decorCount',v=>Math.round(clampNumber(v,0,5,2)));change('gDecorLight','sideDecorLightIntensity',v=>clampNumber(v,0,1.5,.65));
      check('gShowTitle','showCollectionTitle');check('gHeightGauge','showHeightIndicator');
      change('gExportFormat','exportFormat');change('gExportRes','exportLongEdge',Number);change('gExportAspect','exportAspect',Number);
      check('gExportSku','exportSku');check('gExportClean','exportClean');change('gExportWatermark','exportWatermark',v=>v.slice(0,80));
      on('gFullFloor','click',()=>{pushUndo();g.floorMode='full';renderAll();});
      on('gSaveCamera','click',()=>{if(!lastGalleryCamera)return;pushUndo();g.customCamera=JSON.parse(JSON.stringify(lastGalleryCamera));g.viewPreset='custom';viewZoom=1;renderAll();});
      on('gCenterCamera','click',()=>{pushUndo();g.viewPreset='front';viewZoom=1;renderAll();});
      panel.querySelectorAll('[data-gspace]').forEach(el=>el.onclick=()=>{pushUndo();g.spacingCm=+el.dataset.gspace;renderAll();});
      const countTo=n=>{
        const target=Math.round(clampNumber(n,1,16,3));
        if(target<g.rolls.length&&!confirm('سيتم حذف الرولات بعد العدد المحدد. متابعة؟')){renderAll();return;}
        pushUndo();
        const seed=[...g.rolls];
        while(g.rolls.length<target){
          const src=seed[g.rolls.length%Math.max(1,seed.length)]||curRoll;
          const next=src?JSON.parse(JSON.stringify(src)):createGalleryRollSlot({id:uid('slot'),name:'رول',heightM:state.roll.widthCm/100,targetZoneId:state.roll.zones[0]?.id});
          next.id=uid('slot');next.name='رول '+(g.rolls.length+1);g.rolls.push(next);
        }
        g.rolls=g.rolls.slice(0,target);if(!g.rolls.some(r=>r.id===selectedGalleryRollId))selectedGalleryRollId=g.rolls[0].id;renderAll();
      };
      on('gCount','change',e=>countTo(e.target.value));on('gReference10','click',()=>countTo(10));
      on('gResetSettings','click',()=>{pushUndo();state.gallery=normalizeGallerySettings({rolls:g.rolls,template:'warm',compareLocked:g.compareLocked,savedOutputs:g.savedOutputs,floorMode:'full'});viewZoom=1;renderAll();});
      on('gLightMode','change',e=>{pushUndo();g.lighting=clampGalleryLighting({displayMode:e.target.value});neutralLight=false;document.getElementById('chkNeutralLight').checked=false;renderAll();});
      on('gOriginalColor','change',e=>{pushUndo();g.lighting={...g.lighting,preserveOriginalColor:e.target.checked,displayMode:e.target.checked?'accurate':'realistic'};renderAll();});
      panel.querySelectorAll('[data-glight]').forEach(el=>el.onchange=()=>{pushUndo();g.lighting=clampGalleryLighting({...g.lighting,displayMode:'realistic',preserveOriginalColor:false,[el.dataset.glight]:+el.value});neutralLight=false;document.getElementById('chkNeutralLight').checked=false;renderAll();});
      on('gResetLight','click',()=>{pushUndo();g.lighting=clampGalleryLighting({displayMode:'realistic'});renderAll();});
      on('gExportNow','click',()=>document.getElementById('btnQuickExport').click());
      on('gSaveOutput','click',async()=>{try{
        const cv=document.createElement('canvas');cv.width=1280;cv.height=720;
        const snap=JSON.parse(JSON.stringify(state));
        await drawGalleryStage(cv.getContext('2d'),cv.width,cv.height,'export',snap);
        const output={id:uid('gallery-output'),name:'معرض '+new Date().toLocaleString('ar-SA'),dataUrl:cv.toDataURL('image/jpeg',.88)};
        if((g.savedOutputs||[]).length>=6)return toast('احذف لقطة محفوظة أولاً (الحد 6)',true);
        pushUndo();g.savedOutputs=[...(g.savedOutputs||[]),output];renderProps();toast('تم حفظ لقطة المعرض في المشروع');
      }catch(err){toast(err.message,true);}});
      panel.querySelectorAll('[data-gdownload]').forEach(el=>el.onclick=()=>{const o=g.savedOutputs?.find(v=>v.id===el.dataset.gdownload);if(o){const a=document.createElement('a');a.href=o.dataUrl;a.download=o.id+'.jpg';a.click();}});
      panel.querySelectorAll('[data-gdelete]').forEach(el=>el.onclick=()=>{pushUndo();g.savedOutputs=g.savedOutputs.filter(v=>v.id!==el.dataset.gdelete);renderProps();});
      on('gExportLogo','change',async e=>{const file=e.target.files[0];if(!file)return;const v=await validateAndReadImageFile(file);if(!v.ok)return toast(v.error,true);pushUndo();g.exportLogo=v.dataUrl;renderAll();});
      on('gClearLogo','click',()=>{pushUndo();delete g.exportLogo;renderAll();});
      on('gMoveRight','click',()=>{if(curIdx<0||curIdx>=g.rolls.length-1)return;pushUndo();[g.rolls[curIdx],g.rolls[curIdx+1]]=[g.rolls[curIdx+1],g.rolls[curIdx]];renderAll();});
      on('gSelectAll','click',()=>{g.rolls.forEach(r=>galleryMultiSelected.add(r.id));renderProps();});
      on('gClearSelection','click',()=>{galleryMultiSelected.clear();renderProps();});
      panel.querySelectorAll('[data-gselect]').forEach(el=>el.onchange=()=>{if(el.checked)galleryMultiSelected.add(el.dataset.gselect);else galleryMultiSelected.delete(el.dataset.gselect);});
      on('gBulkApply','click',()=>{if(!curRoll||!galleryMultiSelected.size)return toast('حدد الرولات أولاً',true);pushUndo();const keys=['heightM','fabricWidthCm','diameterCm','repeatWidthCm','repeatLengthCm','scaleMode','repeatCountVertical','aspectLocked','orientationDeg'];for(const r of g.rolls)if(galleryMultiSelected.has(r.id))for(const key of keys)r[key]=curRoll[key];renderAll();});
      on('gReplaceImage','click',()=>{if(curRoll){galleryReplaceId=curRoll.id;document.getElementById('hiddenCustomRoll').click();}});
      on('gAddCatalog','click',async()=>{if(g.rolls.length>=GALLERY_LIMITS.MAX_ROLLS)return toast('بلغت الحد الأقصى',true);const sw=state.catalog.swatches.find(v=>v.id===panel.querySelector('#gCatalogSource').value);if(!sw)return toast('اختر عينة',true);try{const cv=await renderSwatchCanvas(sw,{w:1024,h:1024},state);if(!cv)return toast('تعذر تحميل العينة',true);const tmp=document.createElement('canvas');tmp.width=cv.width||cv.naturalWidth;tmp.height=cv.height||cv.naturalHeight;tmp.getContext('2d').drawImage(cv,0,0);pushUndo();const nr=createGalleryRollSlot({id:uid('slot'),name:sw.name||sw.code||'رول الكتالوج',source:'custom',customDataUrl:tmp.toDataURL('image/png'),customSku:sw.code||'',repeatWidthCm:clampNumber(sw.w,10,800,80),repeatLengthCm:clampNumber(sw.h,10,800,80)});g.rolls.push(nr);selectedGalleryRollId=nr.id;renderAll();}catch(err){toast(err.message,true);}});
      if(curRoll){
        const rollChange=(id,key,parse=v=>v)=>on(id,'change',e=>{pushUndo();curRoll[key]=parse(e.target.value);renderAll();});
        rollChange('gRollName','name',v=>v.trim().slice(0,80)||'رول');rollChange('gColorCode','colorCode',v=>v.slice(0,40));
        on('gPlainCarpet','change',e=>{pushUndo();curRoll.plainCarpet=e.target.checked;renderAll();});rollChange('gPileType','pileType');on('gPileEnabled','change',e=>{pushUndo();curRoll.pileEnabled=e.target.checked;renderAll();});
        panel.querySelectorAll('[data-gpile]').forEach(el=>el.onchange=()=>{pushUndo();curRoll[el.dataset.gpile]=clampNumber(el.value,+el.min,+el.max,+el.defaultValue);renderAll();});
        on('gInspectSpin','input',e=>{galleryCompareSpin=+e.target.value;render();});
        on('gResetSpin','click',()=>{galleryCompareSpin=0;renderAll();});
        const preview=panel.querySelector('#gRepeatPreview');
        const previewDraw=async()=>{try{const t=await getGalleryUnit(resolved,curRoll,uv.orientationDeg,{project:state},null);if(!t||!preview.isConnected)return;const ctx=preview.getContext('2d');for(let y=0;y<3;y++)for(let x=0;x<3;x++)ctx.drawImage(t,x*90,y*60,90,60);}catch{}};
        preview?.closest('details')?.addEventListener('toggle',e=>{if(e.target.open)previewDraw();});
        on('gCropApply','click',()=>{pushUndo();curRoll.cropRect=normalizeCropRect({x:+panel.querySelector('#gCropX').value/100,y:+panel.querySelector('#gCropY').value/100,width:+panel.querySelector('#gCropW').value/100,height:+panel.querySelector('#gCropH').value/100});invalidateCaches();renderAll();});
        on('gCropReset','click',()=>{pushUndo();delete curRoll.cropRect;invalidateCaches();renderAll();});
      }
      panel.querySelector('#gTpl').onchange = e => { pushUndo(); g.template = e.target.value; render(); };
      panel.querySelector('#chkCompareLock').onchange = e => { pushUndo(); g.compareLocked = e.target.checked; render(); };
      panel.querySelector('#btnUploadCustomRoll').onclick = () => {galleryReplaceId=null;document.getElementById('hiddenCustomRoll').click();};
      panel.querySelector('#addRoll').onclick = () => {
        if (g.rolls.length >= GALLERY_LIMITS.MAX_ROLLS) return toast(`الحد الأقصى ${GALLERY_LIMITS.MAX_ROLLS} رولًا`, true);
        pushUndo();
        const nr = createGalleryRollSlot({
          id: uid('slot'),
          name: `رول ${g.rolls.length + 1}`,
          targetZoneId: state.roll.zones[0]?.id,
          zoneOverrides: {},
          heightM: state.roll.widthCm / 100
        });
        g.rolls.push(nr);
        selectedGalleryRollId = nr.id;
        renderAll();
      };
      panel.querySelector('#dupRoll').onclick = () => {
        if (!curRoll || g.rolls.length >= GALLERY_LIMITS.MAX_ROLLS) return;
        pushUndo();
        const copy = JSON.parse(JSON.stringify(curRoll));
        copy.id = uid('slot');
        copy.name += ' (نسخة)';
        g.rolls.push(copy);
        selectedGalleryRollId = copy.id;
        renderAll();
      };
      panel.querySelector('#moveLeft').onclick = () => {
        if (curIdx <= 0) return;
        pushUndo();
        [g.rolls[curIdx - 1], g.rolls[curIdx]] = [g.rolls[curIdx], g.rolls[curIdx - 1]];
        renderAll();
      };
      panel.querySelector('#remRoll').onclick = () => {
        if (g.rolls.length <= 1) return;
        pushUndo();
        g.rolls = g.rolls.filter(r => r.id !== curRoll.id);
        selectedGalleryRollId = g.rolls[0]?.id || null;
        renderAll();
      };
      if (curRoll) {
        panel.querySelector('#selGalleryRoll').onchange = e => { selectedGalleryRollId = e.target.value; renderAll(); };
        panel.querySelector('#grCustomSku').onchange = e => {
          pushUndo();
          const cleaned = curRoll.isCustomUpload ? sanitizeCustomRollSku(e.target.value) : e.target.value.trim();
          if (curRoll.isCustomUpload && /^FL-/i.test(e.target.value.trim())) {
            toast('مُنع رمز FL-* الافتراضي على رول مخصص (ROKA-OI-01)', true);
          }
          curRoll.customSku = cleaned;
          renderAll();
        };
        panel.querySelector('#scalePhysicalBtn').onclick = () => { pushUndo(); Object.assign(curRoll, applyRollRepeatUpdate(curRoll, { scaleMode: 'physical' })); renderAll(); };
        panel.querySelector('#scaleCountBtn').onclick = () => { pushUndo(); Object.assign(curRoll, applyRollRepeatUpdate(curRoll, { scaleMode: 'repeat_count' })); renderAll(); };
        panel.querySelector('#grHeightM').onchange = e => { pushUndo(); Object.assign(curRoll, applyRollRepeatUpdate(curRoll, { heightM: +e.target.value })); renderAll(); };
        panel.querySelector('#grDiamCm').onchange = e => { pushUndo(); curRoll.diameterCm = clampNumber(e.target.value, GALLERY_LIMITS.MIN_DIAMETER_CM, GALLERY_LIMITS.MAX_DIAMETER_CM, 40); renderAll(); };
        if (curRoll.scaleMode === 'repeat_count') {
          panel.querySelector('#grRepCountV').onchange = e => { pushUndo(); Object.assign(curRoll, applyRollRepeatUpdate(curRoll, { repeatCountVertical: +e.target.value })); renderAll(); };
          panel.querySelector('#grAspectLock').onchange = e => { pushUndo(); Object.assign(curRoll, applyRollRepeatUpdate(curRoll, { aspectLocked: e.target.checked })); renderAll(); };
        } else {
          panel.querySelector('#grRepW').onchange = e => { pushUndo(); Object.assign(curRoll, applyRollRepeatUpdate(curRoll, { repeatWidthCm: +e.target.value })); renderAll(); };
          panel.querySelector('#grRepL').onchange = e => { pushUndo(); Object.assign(curRoll, applyRollRepeatUpdate(curRoll, { repeatLengthCm: +e.target.value })); renderAll(); };
        }
        panel.querySelector('#grOrient').onchange = e => { pushUndo(); Object.assign(curRoll, applyRollOrientationUpdate(curRoll, +e.target.value)); renderAll(); };
        panel.querySelector('#rollSign').onchange = e => { pushUndo(); curRoll.windingSign = +e.target.value; render(); };
        panel.querySelector('#rollRot').oninput = e => { curRoll.rotationDeg = +e.target.value; e.target.previousElementSibling.querySelector('b').textContent = `${curRoll.rotationDeg}°`; render(); };
        panel.querySelector('#btnTakeSample').onclick = () => openSampleModal({ mode: 'roll', galleryRollId: curRoll.id });

        if (!curRoll.isCustomUpload) {
          panel.querySelector('#grTargetZone').onchange = e => { pushUndo(); curRoll.targetZoneId = e.target.value; renderAll(); };
          panel.querySelector('#grDesign').onchange = e => {
            const newD = state.designs.find(ds => ds.id === e.target.value);
            if (!newD) return;
            pushUndo();
            curRoll.zoneOverrides = curRoll.zoneOverrides || {};
            curRoll.zoneOverrides[targetZoneId] = { designId: newD.id, colorwayId: newD.activeColorwayId || newD.colorways[0].id };
            renderAll();
          };
          panel.querySelector('#grColorway').onchange = e => {
            pushUndo();
            curRoll.zoneOverrides = curRoll.zoneOverrides || {};
            const prevDes = curRoll.zoneOverrides[targetZoneId]?.designId || tZone?.designId || d.id;
            curRoll.zoneOverrides[targetZoneId] = { designId: prevDes, colorwayId: e.target.value };
            renderAll();
          };
        }
      }
    } else if (currentStage === 'room') {
      const rm = state.room;
      const sheenPct = Math.round((rm.pileSheen ?? 0.32) * 100);
      const shadPct = Math.round((rm.shadowIntensity ?? 0.35) * 100);

      panel.innerHTML = `
        <div class="section-block">
          <div class="section-head"><h4>الكاميرا والأداة التفاعلية</h4></div>
          <div class="seg-bar">
            <button id="toolCorners" class="${roomTool === 'corners' ? 'active' : ''}">سحب الزوايا</button>
            <button id="toolPan" class="${roomTool === 'pan' ? 'active' : ''}">تحريك الكاميرا</button>
          </div>
          <div class="row">
            <button id="btnUploadRoomBg" class="teal">رفع صورة غرفة</button>
            <button id="btnResetRoomCam">إعادة ضبط الكاميرا</button>
          </div>
          <label class="check-row"><input type="checkbox" id="chkShowHandles" ${roomShowHandles ? 'checked' : ''} /> إظهار مقابض المنظور الأربعة</label>
          <div class="note">استخدم عجلة الفأرة للتكبير مباشرة حول المؤشر دون تشويه مصفوفة المنظور (Homography).</div>
        </div>

        <div class="section-block">
          <div class="section-head"><h4>محاكاة الوبرة والإضاءة المعمارية</h4></div>
          <div>
            <div class="range-line"><span>لمعان الوبرة (pileSheen)</span><b>${sheenPct}%</b></div>
            <input type="range" id="rmPileSheen" min="0" max="100" value="${sheenPct}" />
          </div>
          <div>
            <div class="range-line"><span>كثافة الظل (shadowIntensity)</span><b>${shadPct}%</b></div>
            <input type="range" id="rmShadowInt" min="0" max="100" value="${shadPct}" />
          </div>
          <div>
            <div class="range-line"><span>زاوية الضوء</span><b>${rm.lightAngleDeg ?? 35}°</b></div>
            <input type="range" id="rmLightAng" min="0" max="360" value="${rm.lightAngleDeg ?? 35}" />
          </div>
        </div>

        <div class="section-block">
          <div class="section-head"><h4>أبعاد الغرفة وخطة الفرش</h4></div>
          <div><label>مصدر الفرش</label>
            <select id="rmFloorMode">
              <option value="rug" ${rm.floorMode === 'rug' ? 'selected' : ''}>سجادة / قطع</option>
              <option value="roll" ${rm.floorMode === 'roll' ? 'selected' : ''}>فرش من الرول المركّب (شرائح)</option>
            </select>
          </div>
          <div><label>اتجاه الفرش</label>
            <select id="rmDir">
              <option value="0" ${rm.layoutDir !== 90 ? 'selected' : ''}>0° — عرض الرول على عرض الغرفة</option>
              <option value="90" ${rm.layoutDir === 90 ? 'selected' : ''}>90° — عرض الرول على عمق الغرفة</option>
            </select>
          </div>
          <div class="row">
            <div class="unit-wrap"><label>عرض الغرفة</label><input type="number" id="rmW" value="${rm.widthCm}" /><span>سم</span></div>
            <div class="unit-wrap"><label>عمق الغرفة</label><input type="number" id="rmD" value="${rm.depthCm}" /><span>سم</span></div>
          </div>
          <label class="check-row"><input type="checkbox" id="chkHall" ${rm.hallMode ? 'checked' : ''} /> توزيع القاعة التلقائي</label>
          <label class="check-row"><input type="checkbox" id="chkObs" ${rm.obstacleOn ? 'checked' : ''} /> تفعيل عائق (${rm.obstacle.w}×${rm.obstacle.h} سم)</label>
          <div class="row">
            <div class="unit-wrap"><label>عرض القطعة</label><input type="number" id="pW" value="${rm.pieceWCm}" /><span>سم</span></div>
            <div class="unit-wrap"><label>طول القطعة</label><input type="number" id="pH" value="${rm.pieceHCm}" /><span>سم</span></div>
          </div>
          <div class="row">
            <div class="unit-wrap"><label>فاصل</label><input type="number" id="pGap" value="${rm.gapCm}" /><span>سم</span></div>
            <button id="btnAB" class="${roomCompareAB ? 'active-tool' : ''}">${roomCompareAB ? 'إلغاء A/B' : 'مقارنة A/B'}</button>
          </div>
        </div>
      `;

      panel.querySelector('#toolCorners').onclick = () => { roomTool = 'corners'; renderAll(); };
      panel.querySelector('#toolPan').onclick = () => { roomTool = 'pan'; renderAll(); };
      panel.querySelector('#btnUploadRoomBg').onclick = () => document.getElementById('hiddenRoomBg').click();
      panel.querySelector('#btnResetRoomCam').onclick = () => { roomCamera = { zoom: 1, panX: 0, panY: 0 }; render(); };
      panel.querySelector('#chkShowHandles').onchange = e => { roomShowHandles = e.target.checked; render(); };

      panel.querySelector('#rmPileSheen').oninput = e => { rm.pileSheen = +e.target.value / 100; e.target.previousElementSibling.querySelector('b').textContent = `${e.target.value}%`; render(); };
      panel.querySelector('#rmShadowInt').oninput = e => { rm.shadowIntensity = +e.target.value / 100; rm.shadowStrength = rm.shadowIntensity; e.target.previousElementSibling.querySelector('b').textContent = `${e.target.value}%`; render(); };
      panel.querySelector('#rmLightAng').oninput = e => { rm.lightAngleDeg = +e.target.value; e.target.previousElementSibling.querySelector('b').textContent = `${e.target.value}°`; render(); };

      panel.querySelector('#rmFloorMode').onchange = e => { pushUndo(); rm.floorMode = e.target.value; render(); };
      panel.querySelector('#rmDir').onchange = e => { pushUndo(); rm.layoutDir = +e.target.value; render(); };
      panel.querySelector('#rmW').onchange = e => { pushUndo(); rm.widthCm = Math.max(100, +e.target.value); render(); };
      panel.querySelector('#rmD').onchange = e => { pushUndo(); rm.depthCm = Math.max(100, +e.target.value); render(); };
      panel.querySelector('#chkHall').onchange = e => { pushUndo(); rm.hallMode = e.target.checked; render(); };
      panel.querySelector('#chkObs').onchange = e => { pushUndo(); rm.obstacleOn = e.target.checked; render(); };
      panel.querySelector('#pW').onchange = e => { pushUndo(); rm.pieceWCm = Math.max(40, +e.target.value); render(); };
      panel.querySelector('#pH').onchange = e => { pushUndo(); rm.pieceHCm = Math.max(40, +e.target.value); render(); };
      panel.querySelector('#pGap').onchange = e => { pushUndo(); rm.gapCm = Math.max(0, +e.target.value); render(); };
      panel.querySelector('#btnAB').onclick = () => { roomCompareAB = !roomCompareAB; renderAll(); };
    } else if (currentStage === 'catalog') {
      const cat = state.catalog;
      const selSw = cat.swatches.find(s => s.id === selectedSwatchId);
      const selSync = selSw ? checkCommercialLinkStatus(selSw.commercialLink, state) : null;

      panel.innerHTML = `
        <div class="section-block">
          <div class="section-head"><h4>مصمم الكتالوج</h4></div>
          <div class="seg-bar">
            <button class="${catalogViewMode === 'flip' ? 'active' : ''}" id="modeFlip">كتاب مزدوج</button>
            <button class="${catalogViewMode === 'board' ? 'active' : ''}" id="modeBoard">بورد العينات</button>
            <button class="${catalogViewMode === 'book' ? 'active' : ''}" id="modeBook">طباعة PDF</button>
          </div>
          <div><label>عنوان الكتالوج</label><input id="catTitle" value="${esc(cat.title)}" /></div>
          <div class="row">
            <div class="unit-wrap"><label>عرض البورد</label><input type="number" id="bW" value="${cat.boardW}" /><span>سم</span></div>
            <div class="unit-wrap"><label>ارتفاع البورد</label><input type="number" id="bH" value="${cat.boardH}" /><span>سم</span></div>
          </div>
          <select id="bMode">
            <option value="real" ${cat.boardMode === 'real' ? 'selected' : ''}>عينة بالمقاس الحقيقي</option>
            <option value="full" ${cat.boardMode === 'full' ? 'selected' : ''}>المنتج كاملًا</option>
          </select>
          <button class="primary" id="btnPrintBook">طباعة الكتاب / حفظ PDF مع QR</button>
        </div>

        <div class="section-block">
          <div class="section-head"><h4>العينات والروابط التجارية</h4><span class="meta-inline">${cat.swatches.length} عينات</span></div>
          <div class="list">
            ${cat.swatches.map(sw => {
              const sync = checkCommercialLinkStatus(sw.commercialLink, state);
              return `<div class="item ${sw.id === selectedSwatchId ? 'active' : ''} ${sync.stale ? 'error' : ''}" data-sel-sw="${sw.id}">
                <span class="item-title mono">${esc(sw.code)}${sync.stale ? ' · تحتاج تحديث' : ''}</span>
                <span class="item-sub">${sw.w}×${sw.h}</span>
              </div>`;
            }).join('') || '<div class="note">لا توجد عينات بعد. خذ عينة من معرض الرولات أو محرر الألوان.</div>'}
          </div>
          ${selSw ? `
            <div class="row">
              <div class="unit-wrap"><label>س (سم)</label><input type="number" id="swX" value="${Math.round(selSw.x)}" /><span>سم</span></div>
              <div class="unit-wrap"><label>ص (سم)</label><input type="number" id="swY" value="${Math.round(selSw.y)}" /><span>سم</span></div>
            </div>
            <div class="note ${selSync?.stale ? 'amber' : ''}">
              <div><b>SKU:</b> <span class="mono">${esc(selSw.commercialLink?.sku || selSw.code)}</span></div>
              <div><b>البصمة:</b> <span class="mono">#${esc(selSw.commercialLink?.physicalFingerprint || '—')}</span> · ${esc(selSync?.label || '')}</div>
            </div>
            <div class="row">
              <button class="teal" id="btnRefreshSw">مزامنة من المصدر</button>
              <button class="danger" id="btnDelSw">حذف العينة</button>
            </div>
          ` : ''}
        </div>
      `;

      panel.querySelector('#modeFlip').onclick = () => { catalogViewMode = 'flip'; renderAll(); };
      panel.querySelector('#modeBoard').onclick = () => { catalogViewMode = 'board'; renderAll(); };
      panel.querySelector('#modeBook').onclick = () => { catalogViewMode = 'book'; renderAll(); };
      panel.querySelector('#catTitle').onchange = e => { pushUndo(); cat.title = e.target.value; render(); };
      panel.querySelector('#bW').onchange = e => { pushUndo(); cat.boardW = Math.max(20, +e.target.value); render(); };
      panel.querySelector('#bH').onchange = e => { pushUndo(); cat.boardH = Math.max(20, +e.target.value); render(); };
      panel.querySelector('#bMode').onchange = e => { pushUndo(); cat.boardMode = e.target.value; render(); };
      panel.querySelector('#btnPrintBook').onclick = prepareAndPrintBook;
      panel.querySelectorAll('[data-sel-sw]').forEach(el => {
        el.onclick = () => { selectedSwatchId = el.dataset.selSw; renderAll(); };
      });
      if (selSw) {
        panel.querySelector('#swX').onchange = e => { pushUndo(); selSw.x = +e.target.value; render(); };
        panel.querySelector('#swY').onchange = e => { pushUndo(); selSw.y = +e.target.value; render(); };
        panel.querySelector('#btnRefreshSw').onclick = () => openRefreshModal(selSw);
        panel.querySelector('#btnDelSw').onclick = () => {
          pushUndo();
          cat.swatches = cat.swatches.filter(s => s.id !== selSw.id);
          cat.pages = cat.pages.filter(p => p.swatchId !== selSw.id);
          selectedSwatchId = cat.swatches[0]?.id || null;
          renderAll();
        };
      }
    }
  }

  function applyDesignToZone(zone, design, colorwayId) {
    const cw = design.colorways.find(c => c.id === colorwayId) || design.colorways[0];
    pushUndo();
    const diffRepeat = zone.repeatWCm !== design.widthCm || zone.repeatHCm !== design.heightCm;
    zone.designId = design.id;
    zone.colorwayId = cw.id;
    pendingRepeatChoice = diffRepeat ? { zoneId: zone.id, newDesignId: design.id, newColorwayId: cw.id, newW: design.widthCm, newH: design.heightCm } : null;
    invalidateCaches();
    toast(`تم تطبيق "${design.name}" (${cw.code}) على "${zone.name}"`);
    renderAll();
  }

  async function prepareAndPrintBook() {
    try {
      catalogViewMode = 'book';
      await renderAll();
      for (const img of bookView.querySelectorAll('img')) {
        try { await img.decode(); } catch { /* ignore inline SVG or blank */ }
      }
      await document.fonts.ready;
      window.print();
    } catch (err) {
      toast(err.message, true);
    }
  }

  function renderAll() {
    renderProps();
    return render();
  }

  /* =========================================================
     Sample Modal (Roll Crop & Colorway -> Unified Swatch)
     ========================================================= */
  let sampleModalCtx = null;

  async function openSampleModal(cfg) {
    sampleModalCtx = cfg;
    const modal = document.getElementById('sampleModal');
    const isRoll = cfg.mode === 'roll';
    document.getElementById('sampleModalTitle').textContent = isRoll ? 'أخذ عينة من هذا الرول' : 'إضافة هذه التوليفة إلى الكتالوج';
    document.getElementById('sampleSourceModeWrap').style.display = isRoll ? 'none' : 'block';
    document.getElementById('smSourceMode').value = isRoll ? 'roll-crop' : 'design-full';

    let desCode = '-', cwCode = '-', sku = '', price = 145;
    if (isRoll) {
      const resolved = resolveRollAppearance(state, cfg.galleryRollId);
      if (resolved.isCustomUpload) {
        desCode = 'CUSTOM';
        cwCode = 'ROLL';
        sku = resolved.galleryRoll?.customSku || '';
      } else {
        desCode = resolved.primaryZone?.design?.code || '-';
        cwCode = resolved.primaryZone?.colorway?.code || '-';
        sku = resolved.identity?.sku || `${desCode}-${cwCode}`;
        price = resolved.primaryZone?.design?.unitPricePerM2 ?? 145;
      }
    } else {
      const ref = resolveDesignAndColorway(state, cfg.designId, cfg.colorwayId);
      desCode = ref.design?.code || '-';
      cwCode = ref.colorway?.code || '-';
      sku = `${desCode}-${cwCode}`;
      price = ref.design?.unitPricePerM2 ?? 145;
    }

    const suggested = `${cwCode}-${String(state.catalog.swatches.length + 1).padStart(2, '0')}`;
    document.getElementById('smDesCode').value = desCode;
    document.getElementById('smCwCode').value = cwCode;
    document.getElementById('smCode').value = suggested;
    document.getElementById('smSku').value = sku;
    document.getElementById('smPrice').value = price;

    const pgSel = document.getElementById('smTargetPage');
    pgSel.innerHTML = `<option value="__new__">+ إنشاء صفحة منتج جديدة</option>` +
      state.catalog.pages.filter(p => p.type === 'swatch').map(p => `<option value="${p.id}">استبدال في: ${esc(p.title)}</option>`).join('');

    modal.classList.add('open');
    await updateSampleModalPreview();
  }

  async function updateSampleModalPreview() {
    if (!sampleModalCtx) return;
    const srcC = document.getElementById('sampleSourceCanvas');
    const prvC = document.getElementById('samplePreviewCanvas');
    const sctx = srcC.getContext('2d');
    const pctx = prvC.getContext('2d');

    const u = Math.max(0, +document.getElementById('smU').value || 0);
    const v = Math.max(0, +document.getElementById('smV').value || 0);
    const w = Math.max(1, +document.getElementById('smW').value || 40);
    const h = Math.max(1, +document.getElementById('smH').value || 40);
    const srcMode = sampleModalCtx.mode === 'roll' ? 'roll-crop' : document.getElementById('smSourceMode').value;
    document.getElementById('sampleCropInputs').style.display = srcMode === 'roll-crop' ? 'block' : 'none';

    const noteEl = document.getElementById('smValidationNote');
    if (srcMode === 'roll-crop') {
      const rId = sampleModalCtx.galleryRollId || selectedGalleryRollId;
      const resolved = resolveRollAppearance(state, rId);
      const valid = u + w <= resolved.widthCm && v + h <= resolved.lengthCm;
      noteEl.className = valid ? 'note' : 'note warn';
      noteEl.textContent = valid
        ? `الحدود سليمة: u من ${u} إلى ${u + w} سم · v من ${v} إلى ${v + h} سم (من أصل ${Math.round(resolved.widthCm)}×${resolved.lengthCm} سم).`
        : `تحذير: مستطيل القص يتجاوز حدود الرول (${Math.round(resolved.widthCm)}×${resolved.lengthCm} سم).`;

      const winW = resolved.widthCm, winH = Math.max(200, h * 3), winV = Math.max(0, v - h);
      const fullSurf = await renderRollRegion(resolved, { u: 0, v: winV, w: winW, h: winH }, { w: 320, h: 320 });
      sctx.clearRect(0, 0, srcC.width, srcC.height);
      sctx.drawImage(fullSurf, 0, 0, srcC.width, srcC.height);
      sctx.strokeStyle = '#ff5252';
      sctx.lineWidth = 2;
      sctx.strokeRect((u / winW) * srcC.width, ((v - winV) / winH) * srcC.height, (w / winW) * srcC.width, (h / winH) * srcC.height);

      const cropSurf = await renderRollRegion(resolved, { u, v, w, h }, { w: 180, h: 180 });
      pctx.clearRect(0, 0, prvC.width, prvC.height);
      pctx.drawImage(cropSurf, 0, 0, prvC.width, prvC.height);
    } else {
      const ref = resolveDesignAndColorway(state, sampleModalCtx.designId, sampleModalCtx.colorwayId);
      const tex = ref.ok ? await renderTextureCanvas(ref.design, ref.colorway.id) : null;
      sctx.clearRect(0, 0, srcC.width, srcC.height);
      pctx.clearRect(0, 0, prvC.width, prvC.height);
      if (tex) {
        sctx.drawImage(tex, 0, 0, srcC.width, srcC.height);
        pctx.drawImage(tex, 0, 0, prvC.width, prvC.height);
      }
      noteEl.className = 'note';
      noteEl.textContent = 'سيتم حفظ التصميم كاملًا مع الرابط التجاري وبصمته الفيزيائية.';
    }
  }

  ['smU', 'smV', 'smW', 'smH', 'smSourceMode'].forEach(id => {
    document.getElementById(id).oninput = updateSampleModalPreview;
  });
  document.getElementById('sampleModalClose').onclick = () => document.getElementById('sampleModal').classList.remove('open');

  document.getElementById('smConfirmBtn').onclick = async () => {
    try {
      const srcMode = sampleModalCtx.mode === 'roll' ? 'roll-crop' : document.getElementById('smSourceMode').value;
      const rId = sampleModalCtx.galleryRollId || selectedGalleryRollId;
      const u = Math.max(0, +document.getElementById('smU').value || 0);
      const v = Math.max(0, +document.getElementById('smV').value || 0);
      const w = Math.max(1, +document.getElementById('smW').value || 40);
      const h = Math.max(1, +document.getElementById('smH').value || 40);
      const code = document.getElementById('smCode').value.trim() || `SW-${state.catalog.swatches.length + 1}`;
      const sku = document.getElementById('smSku').value.trim();
      const price = Math.max(1, +document.getElementById('smPrice').value || 145);
      const dest = document.getElementById('smDest').value;

      let designId = sampleModalCtx.designId;
      let colorwayId = sampleModalCtx.colorwayId;
      if (srcMode === 'roll-crop') {
        const res = resolveRollAppearance(state, rId);
        if (u + w > res.widthCm || v + h > res.lengthCm) return toast('مستطيل القص خارج حدود الرول', true);
        if (res.isCustomUpload) {
          designId = null;
          colorwayId = null;
        } else {
          designId = res.primaryZone?.designId || getActiveDesign().id;
          colorwayId = res.primaryZone?.colorwayId || getActiveDesign().activeColorwayId;
        }
      }

      const snap = await createSwatchSnapshot({
        project: state,
        sourceType: srcMode,
        galleryRollId: rId,
        designId,
        colorwayId,
        cutU: u,
        cutV: v,
        wCm: w,
        hCm: h,
        sku,
        unitPricePerM2: price
      });

      pushUndo();
      const sw = {
        id: uid('sw'),
        code,
        sourceType: srcMode,
        galleryRollId: srcMode === 'roll-crop' ? rId : null,
        designId,
        colorwayId,
        cutU: u,
        cutV: v,
        w,
        h,
        x: 6 + (state.catalog.swatches.length % 2) * 26,
        y: 6 + Math.floor(state.catalog.swatches.length / 2) * 26,
        onBoard: dest === 'board' || dest === 'both',
        snapshotDataUrl: snap.snapshotDataUrl,
        sourceZones: snap.sourceZones,
        commercialLink: snap.commercialLink,
        capturedAt: snap.capturedAt
      };
      state.catalog.swatches.push(sw);
      selectedSwatchId = sw.id;

      if (dest === 'book' || dest === 'both') {
        const targetPage = document.getElementById('smTargetPage').value;
        if (targetPage === '__new__') {
          state.catalog.pages.push({ id: uid('pg'), type: 'swatch', title: `عينة ${code}`, swatchId: sw.id });
        } else {
          const pg = state.catalog.pages.find(p => p.id === targetPage);
          if (pg) { pg.swatchId = sw.id; pg.title = `عينة ${code}`; }
        }
      }
      document.getElementById('sampleModal').classList.remove('open');
      toast(`تمت إضافة العينة ${code} مع رابطها التجاري ورمز QR`);
      renderAll();
    } catch (err) {
      toast(err.message, true);
    }
  };

  /* Refresh Sample Modal */
  let refreshTargetSw = null;
  let refreshPendingSnap = null;
  async function openRefreshModal(sw) {
    refreshTargetSw = sw;
    const oldC = document.getElementById('rfOldCanvas');
    const newC = document.getElementById('rfNewCanvas');
    const oldImg = await renderSwatchCanvas(sw, { w: 220, h: 220 }, state);
    oldC.getContext('2d').clearRect(0, 0, 220, 220);
    if (oldImg) oldC.getContext('2d').drawImage(oldImg, 0, 0, 220, 220);

    refreshPendingSnap = await createSwatchSnapshot({
      project: state,
      sourceType: sw.sourceType,
      galleryRollId: sw.galleryRollId,
      designId: sw.designId,
      colorwayId: sw.colorwayId,
      cutU: sw.cutU,
      cutV: sw.cutV,
      wCm: sw.w,
      hCm: sw.h,
      sku: sw.commercialLink?.sku,
      unitPricePerM2: sw.commercialLink?.unitPricePerM2
    });
    const newImg = await loadImage(refreshPendingSnap.snapshotDataUrl);
    newC.getContext('2d').clearRect(0, 0, 220, 220);
    if (newImg) newC.getContext('2d').drawImage(newImg, 0, 0, 220, 220);

    document.getElementById('rfInfo').textContent =
      `تحديث البصمة من #${sw.commercialLink?.physicalFingerprint || '—'} إلى #${refreshPendingSnap.commercialLink?.physicalFingerprint || '—'} في البورد والكتاب معًا.`;
    document.getElementById('refreshModal').classList.add('open');
  }
  document.getElementById('refreshModalClose').onclick = () => document.getElementById('refreshModal').classList.remove('open');
  document.getElementById('rfCancelBtn').onclick = () => document.getElementById('refreshModal').classList.remove('open');
  document.getElementById('rfConfirmBtn').onclick = () => {
    if (!refreshTargetSw || !refreshPendingSnap) return;
    pushUndo();
    refreshTargetSw.snapshotDataUrl = refreshPendingSnap.snapshotDataUrl;
    refreshTargetSw.sourceZones = refreshPendingSnap.sourceZones;
    refreshTargetSw.commercialLink = refreshPendingSnap.commercialLink;
    refreshTargetSw.capturedAt = refreshPendingSnap.capturedAt;
    document.getElementById('refreshModal').classList.remove('open');
    toast(`تمت مزامنة العينة ${refreshTargetSw.code}`);
    renderAll();
  };

  /* Scanned QR Spec Sheet Hash Modal */
  function checkSpecHashRoute() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#spec?')) return;
    const params = new URLSearchParams(hash.slice('#spec?'.length));
    const body = document.getElementById('specQrBody');
    body.innerHTML = `
      <div class="metrics-grid">
        <div class="metric-cell"><label>رمز SKU</label><div class="mono">${esc(params.get('sku') || '—')}</div></div>
        <div class="metric-cell"><label>المراجعة</label><div class="mono">${esc(params.get('rev') || '—')}</div></div>
        <div class="metric-cell"><label>البصمة الفيزيائية</label><div class="mono">#${esc(params.get('fp') || '—')}</div></div>
        <div class="metric-cell"><label>المقاس</label><div>${esc(params.get('size') || '—')}</div></div>
        <div class="metric-cell"><label>ارتفاع الوبرة</label><div>${esc(params.get('pile') || '—')}</div></div>
        <div class="metric-cell"><label>السعر المرجعي</label><div>${esc(params.get('price') || '—')}</div></div>
      </div>
      <div class="note" style="margin-top:10px">المجموعة: <b>${esc(params.get('col') || state?.collectionName || '—')}</b></div>
    `;
    document.getElementById('specQrModal').classList.add('open');
  }
  document.getElementById('specQrClose').onclick = () => {
    document.getElementById('specQrModal').classList.remove('open');
    if (window.location.hash.startsWith('#spec?')) history.replaceState(null, '', window.location.pathname);
  };
  window.addEventListener('hashchange', checkSpecHashRoute);

  /* =========================================================
     Canvas Pointer, Wheel Zoom & Pan Interactions
     ========================================================= */
  let draggingHandle = -1;
  let draggingRoomCorner = -1;
  let panningRoom = false;
  let panStart = { x: 0, y: 0, camX: 0, camY: 0 };
  let draggingSwatchId = null;
  let swatchDragOffset = { x: 0, y: 0 };
  let paintingMask = false;

  function getCanvasPos(e) {
    const r = canvas.getBoundingClientRect();
    if (currentStage === 'gallery') return {
      x: (e.clientX - r.left - canvas.clientLeft) * canvas.width / canvas.clientWidth,
      y: (e.clientY - r.top - canvas.clientTop) * canvas.height / canvas.clientHeight
    };
    return {
      x: (e.clientX - r.left) * (canvas.width / r.width),
      y: (e.clientY - r.top) * (canvas.height / r.height)
    };
  }

  canvas.addEventListener('wheel', e => {
    if (currentStage !== 'room') return;
    e.preventDefault();
    const p = getCanvasPos(e);
    const worldX = (p.x - roomCamera.panX) / roomCamera.zoom;
    const worldY = (p.y - roomCamera.panY) / roomCamera.zoom;
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    roomCamera.zoom = clamp(roomCamera.zoom * factor, 0.5, 4.2);
    roomCamera.panX = p.x - worldX * roomCamera.zoom;
    roomCamera.panY = p.y - worldY * roomCamera.zoom;
    render();
  }, { passive: false });

  canvas.addEventListener('pointerdown', e => {
    const p = getCanvasPos(e);
    const d = getActiveDesign();

    if (currentStage === 'source' && sourceTransform) {
      for (let i = 0; i < 4; i++) {
        const px = sourceTransform.ox + d.perspectivePts[i].x * sourceTransform.scale;
        const py = sourceTransform.oy + d.perspectivePts[i].y * sourceTransform.scale;
        if (Math.hypot(p.x - px, p.y - py) < 16) {
          draggingHandle = i;
          pushUndo();
          return;
        }
      }
    } else if (currentStage === 'colors' && colorEditRect && activeMaskId) {
      paintingMask = true;
      pushUndo();
      paintMaskAt(p, d);
    } else if (currentStage === 'gallery') {
      if(e.button!==0 || !lastGalleryCamera)return;
      galleryDrag={x:p.x,y:p.y,camera:JSON.parse(JSON.stringify(lastGalleryCamera)),moved:false,
        hit:galleryHitBoxes.find(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h)?.id};
      canvas.setPointerCapture(e.pointerId);
    } else if (currentStage === 'room') {
      if (roomTool === 'pan' || e.button === 1) {
        panningRoom = true;
        panStart = { x: p.x, y: p.y, camX: roomCamera.panX, camY: roomCamera.panY };
        return;
      }
      if (roomShowHandles) {
        const wx = (p.x - roomCamera.panX) / roomCamera.zoom;
        const wy = (p.y - roomCamera.panY) / roomCamera.zoom;
        for (let i = 0; i < 4; i++) {
          const cp = state.room.corners[i];
          if (Math.hypot(wx - cp.x, wy - cp.y) < 18 / roomCamera.zoom) {
            draggingRoomCorner = i;
            pushUndo();
            return;
          }
        }
      }
    } else if (currentStage === 'catalog' && catalogViewMode === 'board' && boardTransform) {
      const { ox, oy, sc } = boardTransform;
      const onBoard = state.catalog.swatches.filter(sw => sw.onBoard !== false);
      for (let i = onBoard.length - 1; i >= 0; i--) {
        const sw = onBoard[i];
        const sx = ox + sw.x * sc;
        const sy = oy + sw.y * sc;
        const swW = sw.w * sc;
        const swH = sw.h * sc;
        if (p.x >= sx && p.x <= sx + swW && p.y >= sy && p.y <= sy + swH) {
          selectedSwatchId = sw.id;
          draggingSwatchId = sw.id;
          swatchDragOffset = { x: (p.x - sx) / sc, y: (p.y - sy) / sc };
          pushUndo();
          renderProps();
          return;
        }
      }
    }
  });

  canvas.addEventListener('pointermove', e => {
    const p = getCanvasPos(e);
    const d = getActiveDesign();

    if(galleryDrag&&currentStage==='gallery'){
      const dx=p.x-galleryDrag.x,dy=p.y-galleryDrag.y;
      if(Math.hypot(dx,dy)<5&&!galleryDrag.moved)return;
      if(!galleryDrag.moved){pushUndo();galleryDrag.moved=true;}
      const {camera}=galleryDrag, v=camera.position.map((n,i)=>n-camera.target[i]);
      const r=Math.hypot(...v), az=Math.atan2(v[0],v[2])-dx*.005;
      const el=clamp(Math.asin(v[1]/r)+dy*.005,-.06,Math.PI/2-.015);
      const position=[r*Math.cos(el)*Math.sin(az),r*Math.sin(el),r*Math.cos(el)*Math.cos(az)].map((n,i)=>n+camera.target[i]);
      state.gallery.viewPreset='custom';state.gallery.customCamera={position,target:camera.target,fov:camera.fov};viewZoom=1;
      render();return;
    }
    if (draggingHandle >= 0 && sourceTransform) {
      d.perspectivePts[draggingHandle] = {
        x: Math.round(clamp((p.x - sourceTransform.ox) / sourceTransform.scale, 0, sourceTransform.imgW)),
        y: Math.round(clamp((p.y - sourceTransform.oy) / sourceTransform.scale, 0, sourceTransform.imgH))
      };
      render();
    } else if (paintingMask && colorEditRect) {
      paintMaskAt(p, d);
    } else if (panningRoom) {
      roomCamera.panX = panStart.camX + (p.x - panStart.x);
      roomCamera.panY = panStart.camY + (p.y - panStart.y);
      render();
    } else if (draggingRoomCorner >= 0) {
      const wx = Math.round(clamp((p.x - roomCamera.panX) / roomCamera.zoom, 0, canvas.width));
      const wy = Math.round(clamp((p.y - roomCamera.panY) / roomCamera.zoom, 0, canvas.height));
      state.room.corners[draggingRoomCorner] = { x: wx, y: wy };
      render();
    } else if (draggingSwatchId && boardTransform) {
      const sw = state.catalog.swatches.find(s => s.id === draggingSwatchId);
      if (sw) {
        sw.x = clamp((p.x - boardTransform.ox) / boardTransform.sc - swatchDragOffset.x, 0, Math.max(0, state.catalog.boardW - sw.w));
        sw.y = clamp((p.y - boardTransform.oy) / boardTransform.sc - swatchDragOffset.y, 0, Math.max(0, state.catalog.boardH - sw.h));
        render();
      }
    }
  });

  window.addEventListener('pointerup', () => {
    if(galleryDrag){const drag=galleryDrag;galleryDrag=null;if(currentStage==='gallery'){if(!drag.moved&&drag.hit)selectedGalleryRollId=drag.hit;renderAll();}}

    if (draggingHandle >= 0) {
      const d = getActiveDesign();
      if (!isQuadConvex(d.perspectivePts) || polygonArea(d.perspectivePts) < 100) {
        toast('النقاط الأربع متقاطعة أو منعدمة المساحة', true);
      }
      draggingHandle = -1;
    }
    if (draggingRoomCorner >= 0) {
      if (!isQuadConvex(state.room.corners) || polygonArea(state.room.corners) < 100) {
        toast('زوايا الأرضية يجب أن تشكل رباعيًا محدّبًا', true);
      }
      draggingRoomCorner = -1;
    }
    if (draggingSwatchId) {
      draggingSwatchId = null;
      renderProps();
    }
    panningRoom = false;
    paintingMask = false;
  });

  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      document.getElementById('btnUndo').click();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      document.getElementById('btnRedo').click();
    } else if (currentStage === 'catalog' && catalogViewMode === 'flip') {
      if (e.key === 'ArrowLeft') triggerBookFlip(1);
      else if (e.key === 'ArrowRight') triggerBookFlip(-1);
    }
  });

  function paintMaskAt(p, d) {
    const m = d.masks.find(x => x.id === activeMaskId);
    if (!m || m.locked) return;
    const mx = Math.floor(((p.x - colorEditRect.x) / colorEditRect.w) * m.w);
    const my = Math.floor(((p.y - colorEditRect.y) / colorEditRect.h) * m.h);
    if (mx < 0 || my < 0 || mx >= m.w || my >= m.h) return;
    const cov = decodeMask(m.data, m.w * m.h);
    const val = maskBrushMode === 'erase' ? 0 : 255;
    for (let dy = -brushRadius; dy <= brushRadius; dy++) {
      for (let dx = -brushRadius; dx <= brushRadius; dx++) {
        if (dx * dx + dy * dy > brushRadius * brushRadius) continue;
        const xx = mx + dx, yy = my + dy;
        if (xx >= 0 && yy >= 0 && xx < m.w && yy < m.h) cov[yy * m.w + xx] = val;
      }
    }
    m.data = encodeMask(cov);
    let cnt = 0;
    for (let i = 0; i < cov.length; i++) if (cov[i] > 127) cnt++;
    m.areaPct = ((cnt / cov.length) * 100).toFixed(1);
    invalidateCaches();
    render();
  }

  /* =========================================================
     Validation & Migration (v1.0 / v2.0 / v2.1 -> v3.0)
     ========================================================= */
  async function validateAndMigrateProject(raw) {
    const parsed = enrichLoadedProject(JSON.parse(JSON.stringify(raw)));
    if (!parsed || typeof parsed !== 'object') throw new Error('بنية الملف غير صالحة');
    if (!parsed.version) parsed.version = '1.0';
    if (!['1.0', '2.0', '2.1', '3.0'].includes(String(parsed.version))) {
      throw new Error(`إصدار المشروع (${parsed.version}) غير مدعوم`);
    }
    if (!Array.isArray(parsed.designs) || !parsed.designs.length) throw new Error('قسم التصاميم مفقود أو فارغ');
    if (!parsed.roll || !Array.isArray(parsed.roll.zones)) throw new Error('قسم الرول ومناطقه مفقود');
    if (!parsed.catalog || !Array.isArray(parsed.catalog.swatches) || !Array.isArray(parsed.catalog.pages)) {
      throw new Error('قسم الكتالوج والعينات مفقود');
    }

    const room = parsed.room;
    if (!room || ![room.widthCm, room.depthCm].every(n => Number.isFinite(n) && n > 0)) {
      throw new Error('أبعاد الغرفة غير صالحة');
    }
    if (!Array.isArray(room.corners) || room.corners.length !== 4 || !isQuadConvex(room.corners)) {
      throw new Error('زوايا الغرفة غير صالحة');
    }

    const desMap = new Map();
    const cwIds = new Set();
    for (const d of parsed.designs) {
      if (!d.id || desMap.has(d.id)) throw new Error(`معرّف تصميم مكرر أو مفقود: ${d.name || ''}`);
      if (!(d.widthCm > 0 && d.heightCm > 0)) throw new Error(`أبعاد غير صالحة للتصميم ${d.name}`);
      if (!Array.isArray(d.colorways) || !d.colorways.length) throw new Error(`التصميم ${d.name} بلا توليفات`);
      if (!d.srcDataUrl || typeof d.srcDataUrl !== 'string') throw new Error(`صورة التصميم "${d.name}" مفقودة`);
      await loadImage(d.srcDataUrl);
      const dCwSet = new Set();
      for (const cw of d.colorways) {
        if (!cw.id || cwIds.has(cw.id)) throw new Error(`معرّف توليفة مكرر: ${cw.code || ''}`);
        cwIds.add(cw.id);
        dCwSet.add(cw.id);
      }
      desMap.set(d.id, dCwSet);
    }

    parsed.version = PROJECT_FORMAT_VERSION;
    return parsed;
  }

  /* =========================================================
     Top Bar & Navigation Handlers
     ========================================================= */
  document.querySelectorAll('#stageNav .stage-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('#stageNav .stage-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      galleryRenderRevision++;
      currentStage = btn.dataset.stage;
      const hints = {
        source: 'المصدر والقص وتصحيح المنظور الرباعي',
        colors: 'محرر الألوان في OKLab مع حفظ الإضاءة والظلال',
        roll: 'الرول المرجعي (u=عرض، v=طول)',
        gallery: 'معرض الرولات الأسطواني · UV Metrics · فصل الهوية ROKA-OI-01',
        room: 'الغرفة والقاعة · منظور أرضي تفاعلي · محاكاة الوبرة والضوء',
        catalog: 'مصمم الكتالوج · الكتاب المزدوج التفاعلي ورموز QR التجارية'
      };
      document.getElementById('stageHint').textContent = hints[currentStage] || '';
      renderAll();
    };
  });

  document.getElementById('chkNeutralLight').onchange = e => { neutralLight = e.target.checked; render(); };

  document.getElementById('btnNewProject').onclick = () => {
    pushUndo();
    state = makeDefaultProject();
    selectedGalleryRollId = state.gallery.rolls[0]?.id;
    selectedSwatchId = null;
    flipSpreadIdx = 0;
    roomCamera = { zoom: 1, panX: 0, panY: 0 };
    invalidateCaches();
    buildAutoMasks(getActiveDesign(), paletteK).then(() => {
      toast('تم إنشاء مشروع جديد');
      renderAll();
    });
  };

  document.getElementById('btnUploadDesign').onclick = () => document.getElementById('hiddenFile').click();
  document.getElementById('hiddenFile').onchange = async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const validated = await validateAndReadImageFile(file);
      if (!validated.ok) return toast(validated.error || 'تعذر قراءة الصورة', true);
      await loadImage(validated.dataUrl);
      pushUndo();
      const nd = {
        id: uid('des'),
        name: file.name.replace(/\.[^.]+$/, ''),
        code: `D-${state.designs.length + 1}`,
        type: 'repeat',
        srcDataUrl: validated.dataUrl,
        naturalW: validated.width,
        naturalH: validated.height,
        widthCm: 80,
        heightCm: clampDimCm(+(80 * (validated.height / validated.width)).toFixed(1)),
        estimatedSize: true,
        pileDir: 'up',
        unitPricePerM2: 145,
        pileHeightMm: 11,
        material: 'بولي بروبيلين هيت ست عالي الكثافة',
        crop: { x: 0, y: 0, w: validated.width, h: validated.height },
        rotationDeg: 0,
        perspectivePts: [{ x: 0, y: 0 }, { x: validated.width, y: 0 }, { x: validated.width, y: validated.height }, { x: 0, y: validated.height }],
        renderMode: 'weave',
        weaveStrength: 0.35,
        shadowPreserve: 0.68,
        masks: [],
        colorways: [{ id: uid('col'), name: 'توليفة ١', code: 'CW-01', assignments: {}, version: 1 }]
      };
      nd.activeColorwayId = nd.colorways[0].id;
      state.designs.push(nd);
      state.activeDesignId = nd.id;
      await buildAutoMasks(nd, paletteK);
      toast(`تم رفع ${file.name} واستخراج ألوان OKLab`);
      renderAll();
    } catch (err) {
      toast(err?.message || 'تعذر قراءة الصورة', true);
    }
  };

  // Upload real room photo backdrop
  document.getElementById('hiddenRoomBg').onchange = async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const validated = await validateAndReadImageFile(file);
      if (!validated.ok) return toast(validated.error || 'تعذر قراءة صورة الغرفة', true);
      await loadImage(validated.dataUrl);
      pushUndo();
      state.room.bgDataUrl = validated.dataUrl;
      toast('تم تحميل صورة الغرفة — اسحب الزوايا الأربع لمطابقة الأرضية');
      render();
    } catch (err) {
      toast(err?.message || 'تعذر قراءة صورة الغرفة', true);
    }
  };

  // Upload standalone custom roll image (Identity Separation - ROKA-OI-01)
  document.getElementById('hiddenCustomRoll').onchange = async e => {
    const files=Array.from(e.target.files); e.target.value='';
    const replace=galleryReplaceId;galleryReplaceId=null;
    if(!files.length)return;
    const g=state.gallery, capacity=replace?1:GALLERY_LIMITS.MAX_ROLLS-g.rolls.length;
    if(capacity<=0)return toast('بلغت الحد الأقصى للرولات',true);
    let added=0;const failed=[];
    for(const file of files.slice(0,capacity)){
      try{
        const v=await validateAndReadImageFile(file);
        if(!v.ok)throw new Error(v.error||'تعذر قراءة الصورة');
        await loadImage(v.dataUrl);
        if(added===0)pushUndo();
        if(replace){
          const r=g.rolls.find(x=>x.id===replace);if(!r)throw new Error('الرول غير موجود');
          Object.assign(r,{source:'custom',isCustomUpload:true,customDataUrl:v.dataUrl,customSku:sanitizeCustomRollSku(r.customSku),targetZoneId:null,zoneOverrides:{},cropRect:null});
          selectedGalleryRollId=r.id;
        }else{
          const r=createGalleryRollSlot({id:uid('slot'),name:file.name.replace(/\.[^.]+$/,'').slice(0,40),source:'custom',customDataUrl:v.dataUrl,repeatWidthCm:80,repeatLengthCm:clampNumber(80*v.height/Math.max(1,v.width),10,800,80)});
          g.rolls.push(r);selectedGalleryRollId=r.id;
        }
        added++;
      }catch(err){failed.push(file.name+': '+err.message);}
    }
    if(added){invalidateCaches();renderAll();}toast(added+' خامة تم تحميلها'+(failed.length?' · تعذر '+failed.length:''),!added);
  };

  document.getElementById('btnUndo').onclick = () => {
    if (!undoStack.length) return;
    redoStack.push(JSON.stringify(state));
    state = JSON.parse(undoStack.pop());
    invalidateCaches();
    renderAll();
  };
  document.getElementById('btnRedo').onclick = () => {
    if (!redoStack.length) return;
    undoStack.push(JSON.stringify(state));
    state = JSON.parse(redoStack.pop());
    invalidateCaches();
    renderAll();
  };

  document.getElementById('btnZoomIn').onclick = () => {
    if (currentStage === 'room') roomCamera.zoom = clamp(roomCamera.zoom * 1.15, 0.5, 4.2);
    else viewZoom = clamp(viewZoom + 0.15, 0.4, 3);
    render();
  };
  document.getElementById('btnZoomOut').onclick = () => {
    if (currentStage === 'room') roomCamera.zoom = clamp(roomCamera.zoom * 0.87, 0.5, 4.2);
    else viewZoom = clamp(viewZoom - 0.15, 0.4, 3);
    render();
  };
  document.getElementById('btnZoomReset').onclick = () => {
    if (currentStage === 'room') roomCamera = { zoom: 1, panX: 0, panY: 0 };
    else viewZoom = 1;
    render();
  };
  document.getElementById('btnDrawer').onclick = () => document.getElementById('propsPanel').classList.toggle('open');

  document.getElementById('btnQuickExport').onclick = async () => {
    try {
      if (currentStage === 'catalog' && catalogViewMode !== 'board') {
        await prepareAndPrintBook();
        return;
      }
      const isBoard = currentStage === 'catalog' && catalogViewMode === 'board';
      const snap = JSON.parse(JSON.stringify(state));
      const isGallery=currentStage==='gallery';
      const galleryExport=normalizeGallerySettings(snap.gallery);
      const dims=isGallery?resolveGalleryExportDimensions(galleryExport.exportLongEdge,galleryExport.exportAspect):{width:1920,height:1080};
      const w=isBoard?Math.round(snap.catalog.boardW*20):dims.width;
      const h=isBoard?Math.round(snap.catalog.boardH*20):dims.height;
      const format=isGallery?galleryExport.exportFormat:'png';
      if(isGallery&&galleryExport.exportClean){snap.gallery.labelMode='clean';snap.gallery.showCollectionTitle=false;snap.gallery.showHeightIndicator=false;}

      const blob = await renderExport(w, h, async (ec, ew, eh) => {
        if (isBoard) await drawBoardStage(ec, ew, eh, 'export', snap);
        else if (currentStage === 'roll') await drawRollStage(ec, ew, eh);
        else if (currentStage === 'gallery') await drawGalleryStage(ec, ew, eh, 'export', snap);
        else if (currentStage === 'room') await drawRoomStage(ec, ew, eh, true);
        else {
          const tex = await renderTextureCanvas(getActiveDesign(snap), getActiveDesign(snap).activeColorwayId, { fresh: true });
          if (tex) ec.drawImage(tex, 0, 0, ew, eh);
        }
      }, 'image/'+format);
      downloadBlob(blob, `carpet-studio-${currentStage}-${w}x${h}.${format==='jpeg'?'jpg':format}`);
      toast(`تم التصدير بأبعاد ${w}×${h} px`);
    } catch (err) {
      toast(err.message, true);
    }
  };

  document.getElementById('btnExportProject').onclick = () => {
    downloadBlob(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }), `carpet-project-v3-${Date.now()}.json`);
    toast('تم تصدير نسخة المشروع');
  };
  document.getElementById('btnImportProject').onclick = () => document.getElementById('hiddenJson').click();
  document.getElementById('hiddenJson').onchange = async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file || importing) return;
    importing = true;
    const app = document.querySelector('.app');
    app.inert = true;
    const previous = state;
    ++saveEpoch;
    clearTimeout(saveTimer);
    try {
      await pendingAutoSave;
      const candidate = await validateAndMigrateProject(JSON.parse(await file.text()));
      state = candidate;
      selectedGalleryRollId = candidate.gallery.rolls[0]?.id || null;
      selectedSwatchId = candidate.catalog.swatches[0]?.id || null;
      activeMaskId = getActiveDesign().masks[0]?.id || null;
      activeRollZoneId = candidate.roll.zones[0]?.id || null;
      pendingRepeatChoice = null;
      flipSpreadIdx = 0;
      invalidateCaches();
      await saveToDB(candidate);
      await renderAll();
      toast('تم استيراد المشروع وحفظه');
    } catch (err) {
      state = previous;
      invalidateCaches();
      await renderAll().catch(() => {});
      toast('تعذر الاستيراد: ' + err.message, true);
    } finally {
      app.inert = false;
      importing = false;
    }
  };

  document.getElementById('btnExportFloorPulse').onclick = async () => {
    const d = getActiveDesign();
    const cw = getColorway(d, d.activeColorwayId);
    const tex = await renderTextureCanvas(d, cw.id, { fresh: true });
    const link = createCommercialLink(d, cw);
    const pkg = {
      format: 'FloorPulse-Exchange-v3.0',
      code: link.sku,
      commercialLink: link,
      productType: d.type,
      unitSizeCm: { w: d.widthCm, h: d.heightCm },
      rollSizeCm: { w: state.roll.widthCm, h: state.roll.lengthCm },
      texturePngDataUrl: tex ? tex.toDataURL('image/png') : d.srcDataUrl
    };
    downloadBlob(new Blob([JSON.stringify(pkg, null, 2)], { type: 'application/json' }), `FloorPulse-${pkg.code}.json`);
    toast('تم تنزيل حزمة FloorPulse التجارية');
  };

  /* Boot */
  (async () => {
    const saved = await loadFromDB();
    state = saved ? enrichLoadedProject(saved) : makeDefaultProject();
    if (!saved) await buildAutoMasks(getActiveDesign(), paletteK);
    selectedGalleryRollId = state.gallery.rolls[0]?.id || null;
    selectedSwatchId = state.catalog.swatches[0]?.id || null;
    activeMaskId = getActiveDesign().masks[0]?.id || null;
    activeRollZoneId = state.roll.zones[0]?.id || null;
    await renderAll();
    checkSpecHashRoute();
  })();
})();
