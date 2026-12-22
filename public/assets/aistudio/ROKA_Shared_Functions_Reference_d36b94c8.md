# ROKA → Carpet Design | مرجع الأكواد المشتركة
**نسخة مرجعية مغلقة النطاق — 22 ديسمبر 2026**

## أ. تعليمات إلزامية لـ Gemini (اقرأها قبل أي تعديل)

أنت مطور تطبيق Carpet Design V2.1. مهمتك تحسين الوظائف الموجودة بالفعل، وليس نقل تطبيق ROKA. المرجع التالي مقتطفات فعلية، غير معاد صياغتها، من المستودع المملوك للمستخدم. لا تفترض أن أي مقتطف مستقل صالح للتشغيل قبل تكييفه وإكمال الاعتماديات المناسبة.

1. اعمل على التطبيق الحالي فقط: `index.html`، HTML/CSS/JavaScript وCanvas 2D، واجهة عربية RTL وست مراحلها الحالية. لا تستبدل البنية، ولا تفرض React أو TypeScript أو Vite أو Three.js أو خدمة سحابية أو حزم خارجية. لا تغير الألوان أو التنقل أو أسماء الأزرار أو شاشات المستخدم.
2. لا تنشئ صفحات أو أدوات أو حقولاً جديدة؛ لا حسابات تجارية أو عروض أسعار أو ضرائب أو QR أو إدارة عملاء أو تتبع إنتاج أو جدولة أو طبقات أو Magnetic Lasso أو أدوات قص/نسخ/لصق أو وضع ثلاثي الأبعاد جديد. لا تستورد مكتبة المشروع كاملة.
3. انسخ المنطق اللازم فقط من دالة أصلية إلى الدالة المناظرة الحالية. حتى لو احتوى جسم الدالة الأصلية على فروع إضافية، فهي **للقراءة فقط** ولا تُفعّل. أبقِ نظام المناطق متعددة التصاميم في الرول، واستقلال كل رول وتوليفته، وثبات العينات بعد إنشائها، والحفظ المحلي، والاستيراد الآمن.
4. احفظ نسخة احتياطية من الملف قبل كل تعديل. ثبّت نتائج خط الأساس، نفذ تغييرات صغيرة مستقلة، وتحقق من كل وظيفة قبل التالية. لا تعدل ROKA؛ لا تنقل أي سجل فعلي أو مفاتيح أو ملفات صور خاصة. لا تغيّر مخطط JSON v2.1 أو مفاتيح IndexedDB إلا إذا كان ذلك إصلاحاً ضرورياً ومتوافقاً ومثبتاً باختبار ترحيل. لا تستخدم اسم قاعدة ROKA فوق بيانات Carpet Design.
5. إذا لم تجد مقابلاً واضحاً في Carpet Design، لا تنفذ تلك الوظيفة. لا تتعامل مع الأكواد الأصلية باعتبارها تعليمات تخوّلك إضافة أي شيء. كل كتل TypeScript أدناه نقل حرفي؛ شرح التكييف وقائمة الاختبارات المقترحة ليست أكواد المصدر.
6. أعد تقريراً لكل تعديل: مسار ودالة مستهدفة، سبب التغيير، مرجع ROKA، قبل/بعد، اختبارات نجاح وفشل. لا تدّعِ نجاح اختبار لم يُنفذ. لا تغير المستودع إلا بتوجيه مالكه.

## ب. التثبيت والتحقق من المصدر
- المصدر: [ROKA-Carpet-Design-Studio @ c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/commit/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5).
- الهدف: [carpet-design @ 7a4db179663c101d2f74bad83d0d532f412b11e4](https://github.com/aalmkhlafi77-sudo/carpet-design/commit/7a4db179663c101d2f74bad83d0d532f412b11e4).
- الملف الوحيد في شجرة الهدف هو [index.html](https://github.com/aalmkhlafi77-sudo/carpet-design/blob/7a4db179663c101d2f74bad83d0d532f412b11e4/index.html) (blob `9846b39457fcb6986d2525ce01acdfd3b448ba0a`).
- تم التحقق من SHA-1 Git blob لكل ملف مصدر تم تنزيله، بمطابقة الشجرة المثبتة. كتل الكود أسفل ليس فيها إعادة كتابة أو اختلاق. الروابط تحيل إلى الإصدار المثبت لا إلى main المتغير. أرقام الأسطر 1-based.
- هذا مرجع مقتطفات كاملة للدوال المختارة أو وحدات محددة، لا نسخة تشغيلية مستقلة ولا تعهداً بأن كل تبعية تجارية من ROKA نُقلت. الاستيرادات في الأصل توثق العقد المرجعي، ونطاق التنفيذ هو التقاطع فقط.
- لم أُعد تشغيل مجموعة اختبارات ROKA أو التطبيقين؛ كتل الاختبارات الأصلية توثيق قابل للتحقق، واختبارات القبول المقترحة تُنفذ في المشروع الهدف.

## ج. مصفوفة التقاطع (دوال الهدف الفعلية)
| المرحلة | Carpet Design index.html (أسطر) | المحرك المرجعي ROKA | حدود النقل |
|---|---|---|---|
| المصدر | loadImage (791)، رفع التصميم (قرب نهاية الملف)، drawSourceStage (1089)، solveHomography (460) | designImageOps, rugGeometry, homography | قص وتصحيح ودوران وصورة أصلية لا تتغير |
| الألوان والخيوط | extractPalette (811)، buildAutoMasks (833)، paintRegion (414)، renderTextureCanvas (867)، paintMaskAt (2012) | carpetPaletteEngine, designEditorEngine | OKLab والأقنعة والفرشاة الموجودة؛ لا أدوات أخرى |
| الأبعاد والتكرار | applyDesignToZone (1791)، fillRollZone (427)، renderRollRegion (923) | designEngine, rollGalleryMath | سم وتكرار جزئي، لا تقريب لعدد الوحدات |
| الرول/المعرض | resolveRollAppearance (666)، surfacePointOnCylinder (439)، drawGalleryStage (1169) | rollGalleryMath, colorFidelity, pileSimulationEngine | تحسين الإسقاط والتكرار ضمن Canvas الحالي؛ لا WebGL جديد |
| الغرفة والقاعة | computeRoomStrips (966)، getPlacedPieces (995)، drawRoomStage (1281) | homography, floorRenderer, rugLayoutEngine, cuttingEngine | شرائح واتجاه 0/90، توزيع القطع القائم؛ لا محرك تسعير |
| العينات والكتالوج | createSwatchSnapshot (1014)، renderSwatchCanvas (1039)، drawBoardStage (1397)، renderBookHTML (1439)، prepareAndPrintBook (1800) | sampleBoardEngine, catalogDesignerEngine, pdfWriter | دقة مقاس وصورة ثابتة وطباعة فقط؛ لا صفحات أو قوالب أو QR جديدة |
| الحفظ والاسترجاع | openDB (547)، saveToDB (557)، loadFromDB (577)، scheduleSave (595)، validateAndMigrateProject (2034)، pushUndo (778) | indexedDb, backupService, studioHistory, imagePolicy | معاملات ذرية وتحقق وذاكرة مع الحفاظ على v2.1 |
| التكبير | getCanvasPos (1977)، أزرار zoom | viewportEngine | تحسين التطابق بين العرض وإحداثيات الصورة للأدوات الحالية فقط |

### خريطة وحدات القياس والبيانات
- ROKA `lengthCm` ↔ Carpet Design `heightCm` للتصميم المسطح، و`fabricWidthCm`/ `heightCm` للرول بحسب سياق السطح. لا تخلط عرض صورة التصميم بارتفاع الرول الأسطواني. ROKA `heightM` (ارتفاع الأسطوانة بالأمتار) ↔ عرض القماش بالسنتيمتر /100 في المعرض الحالي. عند اختلاف اتجاه UV وثّق التحويل واختبر نمطاً غير متماثل.
- المصدر الحالي `perspectivePts` بالبكسل ↔ `rectifyQuad` النسبي في ROKA: اقسم x على عرض الأصل وy على ارتفاعه (مع مراعاة convention W-1 في warp)، ترتيب TL,TR,BR,BL. قص الهدف بالبكسل؛ ROKA هوامش نسبية، لا تطبق القص مرتين.
- تصميم الهدف `colorways[].assignments` بحسب mask ID و`masks[].data` Base64 ↔ ROKA swatches/ mask alpha بايت 0..255. لا تستبدل IDs أو تربط اللون بحقل SKU.
- cm↔m عبر /100 أو ×100؛ مساحة cm²↔m² عبر /10000؛ px = cm×DPI/2.54. استخدم floating point للقياس وقرّب فقط للعرض، لا للمنطق.
- هدف الرول يستخدم u عرض الخامة وv طولها، `surfacePointOnCylinder` يحول موضع الواجهة إلى v حسب القطر والزاوية. احتفظ بالـ seam/rotation/sign؛ لا تنقل ترتيب محوري Three.js حرفياً.
- `catalog.swatches[].snapshotDataUrl` يبقى ثابتاً حتى إجراء تحديث صريح؛ لا تستبدله بمرجع ديناميكي للتصميم. `cutU,cutV,w,h` مقاسات مادية.



## 1. تجهيز الصورة والمعايرة الهندسية

تستفيد loadImage وdrawSourceStage من الفك الآمن وإسقاط الصورة إلى سطح مستوٍ دون المساس بالأصل. احتفظ بمسار التحميل Data URL وبالقص الحالي. استخدم bilinear interpolation للألوان والشفافية. في JS احذف annotations/types وimport/export (مع توحيد أسماء الدوال)، لا تغير px/cm أو تدفع المستخدم إلى حقل معايرة جديد. الدوال الخاصة بالـ Blob تصلح إن لزم داخلياً فقط، لا تفرض نموذج تخزين جديد.


### cleanGeom

- Original: [`src/engines/cutting/cuttingEngine.ts:71–75`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/cutting/cuttingEngine.ts#L71-L75)
- Blob SHA: `2bb96ee9bdaea1b87e19927dc5ca9ffb45cd8038`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function cleanGeom(n: number): number {
  if (!Number.isFinite(n)) return 0;
  const cleaned = Math.round(n * 1e9) / 1e9;
  return Object.is(cleaned, -0) ? 0 : cleaned;
}
````


### isFinitePositive

- Original: [`src/engines/cutting/cuttingEngine.ts:77–79`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/cutting/cuttingEngine.ts#L77-L79)
- Blob SHA: `2bb96ee9bdaea1b87e19927dc5ca9ffb45cd8038`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function isFinitePositive(val: unknown): val is number {
  return typeof val === 'number' && Number.isFinite(val) && val > 0;
}
````


### isFiniteNonNegative

- Original: [`src/engines/cutting/cuttingEngine.ts:81–83`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/cutting/cuttingEngine.ts#L81-L83)
- Blob SHA: `2bb96ee9bdaea1b87e19927dc5ca9ffb45cd8038`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function isFiniteNonNegative(val: unknown): val is number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0;
}
````


### DESIGN_LIMITS

- Original: [`src/engines/design/designEngine.ts:29–46`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L29-L46)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export const DESIGN_LIMITS = {
  MAX_DESIGNS: 500,
  MAX_COLORWAYS_PER_DESIGN: 40,
  MIN_DIM_CM: 1,
  MAX_DIM_CM: 2000,
  MIN_REPEATS: 1,
  MAX_REPEATS: 8,
  DEFAULT_UNIT_WIDTH_CM: 80,
  DEFAULT_UNIT_LENGTH_CM: 80,
  DEFAULT_RUG_WIDTH_CM: 200,
  DEFAULT_RUG_LENGTH_CM: 300,
  DEFAULT_PLAIN_WIDTH_CM: 50,
  DEFAULT_PLAIN_LENGTH_CM: 50,
  DEFAULT_ROLL_WIDTH_CM: 400,
  DEFAULT_ROOM_WIDTH_CM: 500,
  MIN_JUNCTION_ZOOM: 1.5,
  MAX_JUNCTION_ZOOM: 6,
} as const;
````


### DEFAULT_DESIGN_PREP

- Original: [`src/engines/design/designEngine.ts:48–55`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L48-L55)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export const DEFAULT_DESIGN_PREP: DesignPrepSettings = {
  cropMargins: { top: 0, right: 0, bottom: 0, left: 0 },
  rotationDeg: 0,
  flipHorizontal: false,
  flipVertical: false,
  preserveAspect: true,
  cropCalibrationConfirmed: false,
};
````


### createDesignId

- Original: [`src/engines/design/designEngine.ts:72–75`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L72-L75)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function createDesignId(prefix = 'dsn'): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}
````


### createBlobId

- Original: [`src/engines/design/designEngine.ts:77–83`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L77-L83)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function createBlobId(
  designId: string,
  kind: 'orig' | 'prep' | 'thumb' | 'cw' | 'layer' | 'mask' | 'flat' | 'rev',
): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${designId}:${kind}:${Date.now().toString(36)}-${rand}`;
}
````


### clampDimCm

- Original: [`src/engines/design/designEngine.ts:163–166`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L163-L166)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function clampDimCm(val: number): number {
  if (!Number.isFinite(val)) return DESIGN_LIMITS.DEFAULT_UNIT_WIDTH_CM;
  return cleanGeom(Math.max(DESIGN_LIMITS.MIN_DIM_CM, Math.min(DESIGN_LIMITS.MAX_DIM_CM, val)));
}
````


### hasNonDefaultPrep

- Original: [`src/engines/design/designEngine.ts:168–183`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L168-L183)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function hasNonDefaultPrep(prep: DesignPrepSettings): boolean {
  const cm = prep.cropMargins;
  const hasCrop = cm.top > 1e-4 || cm.right > 1e-4 || cm.bottom > 1e-4 || cm.left > 1e-4;
  const hasRectify =
    Array.isArray(prep.rectifyQuad) &&
    prep.rectifyQuad.length === 4 &&
    (Math.abs(prep.rectifyQuad[0].x) > 1e-3 ||
      Math.abs(prep.rectifyQuad[0].y) > 1e-3 ||
      Math.abs(prep.rectifyQuad[1].x - 1) > 1e-3 ||
      Math.abs(prep.rectifyQuad[1].y) > 1e-3 ||
      Math.abs(prep.rectifyQuad[2].x - 1) > 1e-3 ||
      Math.abs(prep.rectifyQuad[2].y - 1) > 1e-3 ||
      Math.abs(prep.rectifyQuad[3].x) > 1e-3 ||
      Math.abs(prep.rectifyQuad[3].y - 1) > 1e-3);
  return hasCrop || prep.rotationDeg !== 0 || prep.flipHorizontal || prep.flipVertical || hasRectify;
}
````


### hasCropMargins

- Original: [`src/engines/design/designEngine.ts:185–188`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L185-L188)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function hasCropMargins(prep: DesignPrepSettings): boolean {
  const cm = prep.cropMargins;
  return cm.top > 1e-4 || cm.right > 1e-4 || cm.bottom > 1e-4 || cm.left > 1e-4;
}
````


### computeEffectivePhysicalDims

- Original: [`src/engines/design/designEngine.ts:194–222`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L194-L222)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function computeEffectivePhysicalDims(design: Pick<DesignRecord, 'widthCm' | 'lengthCm' | 'prep' | 'orientationDeg'>): {
  widthCm: number;
  lengthCm: number;
  axesSwapped: boolean;
  cropFactorX: number;
  cropFactorY: number;
  effectiveRotationDeg: DesignOrientationDeg;
} {
  const cm = design.prep.cropMargins;
  const cropFactorX = Math.max(0.1, 1 - (cm.left || 0) - (cm.right || 0));
  const cropFactorY = Math.max(0.1, 1 - (cm.top || 0) - (cm.bottom || 0));

  const baseW = Math.max(DESIGN_LIMITS.MIN_DIM_CM, design.widthCm) * cropFactorX;
  const baseL = Math.max(DESIGN_LIMITS.MIN_DIM_CM, design.lengthCm) * cropFactorY;

  const totalRot = (((design.prep.rotationDeg || 0) + (design.orientationDeg || 0)) % 360 + 360) % 360;
  const effectiveRotationDeg: DesignOrientationDeg =
    totalRot === 90 ? 90 : totalRot === 180 ? 180 : totalRot === 270 ? 270 : 0;
  const axesSwapped = effectiveRotationDeg === 90 || effectiveRotationDeg === 270;

  return {
    widthCm: cleanGeom(axesSwapped ? baseL : baseW),
    lengthCm: cleanGeom(axesSwapped ? baseW : baseL),
    axesSwapped,
    cropFactorX: cleanGeom(cropFactorX),
    cropFactorY: cleanGeom(cropFactorY),
    effectiveRotationDeg,
  };
}
````


### UnitsAcrossSpanResult

- Original: [`src/engines/design/designEngine.ts:224–234`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L224-L234)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface UnitsAcrossSpanResult {
  spanCm: number;
  unitCm: number;
  /** Exact floating count, e.g. 400 / 80 = 5, 500 / 80 = 6.25. NEVER snapped to an integer. */
  exactUnits: number;
  fullUnits: number;
  /** Fractional remainder of the last unit in [0, 1). */
  remainderRatio: number;
  /** Remaining width in cm covered by the clipped partial unit. */
  remainderCm: number;
}
````


### computeUnitsAcrossSpan

- Original: [`src/engines/design/designEngine.ts:242–267`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L242-L267)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function computeUnitsAcrossSpan(spanCm: number, unitCm: number): UnitsAcrossSpanResult {
  if (!isFinitePositive(spanCm) || !isFinitePositive(unitCm)) {
    return {
      spanCm: Math.max(0, Number.isFinite(spanCm) ? spanCm : 0),
      unitCm: Math.max(0, Number.isFinite(unitCm) ? unitCm : 0),
      exactUnits: 0,
      fullUnits: 0,
      remainderRatio: 0,
      remainderCm: 0,
    };
  }
  const exactRaw = spanCm / unitCm;
  // Eliminate IEEE-754 noise like 4.999999999999999
  const snappedNearInt = Math.abs(exactRaw - Math.round(exactRaw)) < 1e-9 ? Math.round(exactRaw) : exactRaw;
  const fullUnits = Math.floor(snappedNearInt + 1e-9);
  const remainderRatio = cleanGeom(Math.max(0, snappedNearInt - fullUnits));
  const remainderCm = cleanGeom(remainderRatio * unitCm);
  return {
    spanCm: cleanGeom(spanCm),
    unitCm: cleanGeom(unitCm),
    exactUnits: cleanGeom(snappedNearInt),
    fullUnits,
    remainderRatio,
    remainderCm,
  };
}
````


### isDesignCalibrated

- Original: [`src/engines/design/designEngine.ts:269–275`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEngine.ts#L269-L275)
- Blob SHA: `366cebf78326cbaad89ed331228fb8ac6d2c119a`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function isDesignCalibrated(design: Pick<DesignRecord, 'calibrationStatus' | 'widthCm' | 'lengthCm'>): boolean {
  return (
    design.calibrationStatus === 'calibrated' &&
    isFinitePositive(design.widthCm) &&
    isFinitePositive(design.lengthCm)
  );
}
````


### DEFAULT_RECTIFY_QUAD

- Original: [`src/engines/areaRug/rugGeometry.ts:19–24`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/areaRug/rugGeometry.ts#L19-L24)
- Blob SHA: `23023ea672bf7f659d104cd6456047b25fd02774`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export const DEFAULT_RECTIFY_QUAD: [Point2D, Point2D, Point2D, Point2D] = [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
];
````


### DEFAULT_CROP_MARGINS

- Original: [`src/engines/areaRug/rugGeometry.ts:26–31`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/areaRug/rugGeometry.ts#L26-L31)
- Blob SHA: `23023ea672bf7f659d104cd6456047b25fd02774`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export const DEFAULT_CROP_MARGINS: AreaRugCropMargins = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
};
````


### warpRgbaProjective

- Original: [`src/engines/areaRug/rugGeometry.ts:589–658`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/areaRug/rugGeometry.ts#L589-L658)
- Blob SHA: `23023ea672bf7f659d104cd6456047b25fd02774`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function warpRgbaProjective(
  srcRgba: Uint8ClampedArray,
  srcW: number,
  srcH: number,
  dstW: number,
  dstH: number,
  quadNorm: [Point2D, Point2D, Point2D, Point2D],
  cropMargins: AreaRugCropMargins = DEFAULT_CROP_MARGINS,
): Uint8ClampedArray | null {
  if (srcW < 2 || srcH < 2 || dstW < 2 || dstH < 2) return null;

  const left = Math.max(0, Math.min(0.45, cropMargins.left));
  const right = Math.max(0, Math.min(0.45, cropMargins.right));
  const top = Math.max(0, Math.min(0.45, cropMargins.top));
  const bottom = Math.max(0, Math.min(0.45, cropMargins.bottom));

  // Homography mapping flat UV [0..1]^2 -> source pixel coordinates inside quadNorm
  const dstUvCorners: [Point2D, Point2D, Point2D, Point2D] = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 1, y: 1 },
    { x: 0, y: 1 },
  ];
  const srcQuadPx: [Point2D, Point2D, Point2D, Point2D] = quadNorm.map((q) => ({
    x: q.x * (srcW - 1),
    y: q.y * (srcH - 1),
  })) as [Point2D, Point2D, Point2D, Point2D];

  const HuvToSrc = computeHomography(dstUvCorners, srcQuadPx);
  if (!HuvToSrc) return null;

  const out = new Uint8ClampedArray(dstW * dstH * 4);
  const uSpan = Math.max(0.05, 1 - left - right);
  const vSpan = Math.max(0.05, 1 - top - bottom);

  for (let y = 0; y < dstH; y++) {
    const v = top + (y / Math.max(1, dstH - 1)) * vSpan;
    for (let x = 0; x < dstW; x++) {
      const u = left + (x / Math.max(1, dstW - 1)) * uSpan;
      const sp = applyHomography(HuvToSrc, { x: u, y: v });
      const sx = Math.max(0, Math.min(srcW - 1.001, sp.x));
      const sy = Math.max(0, Math.min(srcH - 1.001, sp.y));

      const x0 = Math.floor(sx);
      const y0 = Math.floor(sy);
      const x1 = Math.min(srcW - 1, x0 + 1);
      const y1 = Math.min(srcH - 1, y0 + 1);
      const fx = sx - x0;
      const fy = sy - y0;

      const i00 = (y0 * srcW + x0) * 4;
      const i10 = (y0 * srcW + x1) * 4;
      const i01 = (y1 * srcW + x0) * 4;
      const i11 = (y1 * srcW + x1) * 4;

      const w00 = (1 - fx) * (1 - fy);
      const w10 = fx * (1 - fy);
      const w01 = (1 - fx) * fy;
      const w11 = fx * fy;

      const oIdx = (y * dstW + x) * 4;
      out[oIdx] = Math.round(srcRgba[i00] * w00 + srcRgba[i10] * w10 + srcRgba[i01] * w01 + srcRgba[i11] * w11);
      out[oIdx + 1] = Math.round(srcRgba[i00 + 1] * w00 + srcRgba[i10 + 1] * w10 + srcRgba[i01 + 1] * w01 + srcRgba[i11 + 1] * w11);
      out[oIdx + 2] = Math.round(srcRgba[i00 + 2] * w00 + srcRgba[i10 + 2] * w10 + srcRgba[i01 + 2] * w01 + srcRgba[i11 + 2] * w11);
      out[oIdx + 3] = Math.round(srcRgba[i00 + 3] * w00 + srcRgba[i10 + 3] * w10 + srcRgba[i01 + 3] * w01 + srcRgba[i11 + 3] * w11);
    }
  }

  return out;
}
````


### rectifyImageToCanvas

- Original: [`src/engines/areaRug/rugGeometry.ts:661–744`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/areaRug/rugGeometry.ts#L661-L744)
- Blob SHA: `23023ea672bf7f659d104cd6456047b25fd02774`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function rectifyImageToCanvas(
  img: HTMLImageElement,
  quadNorm?: [Point2D, Point2D, Point2D, Point2D],
  cropMargins?: AreaRugCropMargins,
  targetSize?: { width: number; height: number },
): HTMLCanvasElement | null {
  const sw = img.naturalWidth || img.width;
  const sh = img.naturalHeight || img.height;
  if (sw < 2 || sh < 2) return null;

  const isIdentityQuad =
    !quadNorm ||
    (Math.abs(quadNorm[0].x) < 1e-3 &&
      Math.abs(quadNorm[0].y) < 1e-3 &&
      Math.abs(quadNorm[1].x - 1) < 1e-3 &&
      Math.abs(quadNorm[1].y) < 1e-3 &&
      Math.abs(quadNorm[2].x - 1) < 1e-3 &&
      Math.abs(quadNorm[2].y - 1) < 1e-3 &&
      Math.abs(quadNorm[3].x) < 1e-3 &&
      Math.abs(quadNorm[3].y - 1) < 1e-3);

  const left = cropMargins?.left ?? 0;
  const right = cropMargins?.right ?? 0;
  const top = cropMargins?.top ?? 0;
  const bottom = cropMargins?.bottom ?? 0;
  const hasMargins = left > 1e-3 || right > 1e-3 || top > 1e-3 || bottom > 1e-3;

  // Fast native GPU drawImage path when no perspective warp is needed
  if (isIdentityQuad) {
    const sx = Math.round(left * sw);
    const sy = Math.round(top * sh);
    const cw = Math.max(2, Math.round((1 - left - right) * sw));
    const ch = Math.max(2, Math.round((1 - top - bottom) * sh));
    const maxDim = 1024;
    const scale = Math.min(1, maxDim / Math.max(cw, ch));
    const outW = targetSize?.width ?? Math.max(16, Math.round(cw * scale));
    const outH = targetSize?.height ?? Math.max(16, Math.round(ch * scale));
    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, sx, sy, cw, ch, 0, 0, outW, outH);
    return canvas;
  }

  // Downscale huge camera images slightly before CPU homography sampling to keep frame rate instantaneous
  const sampleMax = 900;
  const sampleScale = Math.min(1, sampleMax / Math.max(sw, sh));
  const wIn = Math.max(16, Math.round(sw * sampleScale));
  const hIn = Math.max(16, Math.round(sh * sampleScale));

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = wIn;
  srcCanvas.height = hIn;
  const srcCtx = srcCanvas.getContext('2d');
  if (!srcCtx) return null;
  srcCtx.drawImage(img, 0, 0, wIn, hIn);
  const srcData = srcCtx.getImageData(0, 0, wIn, hIn).data;

  // Estimate aspect of rectified quad in source pixel space
  const q = quadNorm!;
  const topW = Math.hypot((q[1].x - q[0].x) * sw, (q[1].y - q[0].y) * sh);
  const botW = Math.hypot((q[2].x - q[3].x) * sw, (q[2].y - q[3].y) * sh);
  const leftH = Math.hypot((q[3].x - q[0].x) * sw, (q[3].y - q[0].y) * sh);
  const rightH = Math.hypot((q[2].x - q[1].x) * sw, (q[2].y - q[1].y) * sh);
  const estW = Math.max(64, (topW + botW) / 2);
  const estH = Math.max(64, (leftH + rightH) / 2);
  const outScale = Math.min(1, 768 / Math.max(estW, estH));
  const outW = targetSize?.width ?? Math.max(32, Math.round(estW * (hasMargins ? 1 - left - right : 1) * outScale));
  const outH = targetSize?.height ?? Math.max(32, Math.round(estH * (hasMargins ? 1 - top - bottom : 1) * outScale));

  const warped = warpRgbaProjective(srcData, wIn, hIn, outW, outH, q, cropMargins ?? DEFAULT_CROP_MARGINS);
  if (!warped) return null;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) return null;
  const imgData = new ImageData(new Uint8ClampedArray(warped), outW, outH);
  outCtx.putImageData(imgData, 0, 0);
  return outCanvas;
}
````


### Image decode, encode, prepare and recolor preview — original module; only existing input/export pathways

- Original: [`src/engines/design/designImageOps.ts:1–282`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designImageOps.ts#L1-L282)
- Blob SHA: `1181ea3370d2f9bfc66fd8369182c0f0f707af30`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import {
  CarpetPaletteSwatch,
  DesignBlobRef,
  DesignPrepSettings,
} from '../../types';
import { rectifyImageToCanvas } from '../areaRug/rugGeometry';
import {
  createDefaultPaletteConfig,
  recolorImageToCanvas,
} from '../visualization/carpetPaletteEngine';
import { createBlobId } from './designEngine';

export interface DecodedImageInfo {
  widthPx: number;
  heightPx: number;
  image: HTMLImageElement;
}

export async function loadImageFromBlob(blob: Blob): Promise<DecodedImageInfo> {
  const url = URL.createObjectURL(blob);
  try {
    const img = await loadImageFromUrl(url);
    return {
      widthPx: img.naturalWidth || img.width,
      heightPx: img.naturalHeight || img.height,
      image: img,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function loadImageFromUrl(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('تعذر فك ترميز الصورة. تحقق من سلامة الملف وصيغته.'));
    img.src = src;
  });
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType = 'image/png',
  quality = 0.92,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('تعذر تحويل الصورة المعالجة إلى ملف ثنائي (Blob).'));
      },
      mimeType,
      quality,
    );
  });
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('تعذر قراءة بيانات الصورة.'));
    };
    reader.onerror = () => reject(new Error('فشلت قراءة بيانات الصورة من الملف المحلي.'));
    reader.readAsDataURL(blob);
  });
}

export function blobToBase64(blob: Blob): Promise<string> {
  return blobToDataUrl(blob).then((url) => {
    const comma = url.indexOf(',');
    return comma >= 0 ? url.slice(comma + 1) : url;
  });
}

export function base64ToBlob(base64: string, mimeType: string): Blob {
  const binStr = atob(base64);
  const len = binStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binStr.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  if (!res.ok) {
    throw new Error('تعذر جلب الصورة وتحويلها إلى ملف محلي.');
  }
  return res.blob();
}

export async function urlToBlob(src: string): Promise<Blob> {
  if (src.startsWith('data:')) {
    return dataUrlToBlob(src);
  }
  const res = await fetch(src);
  if (!res.ok) {
    throw new Error('تعذر تحميل الصورة المختارة من الأصول المحلية.');
  }
  return res.blob();
}

/**
 * Generates a lightweight WebP/PNG thumbnail Blob for library cards without mutating the original.
 */
export async function generateThumbnailBlob(
  designId: string,
  sourceBlob: Blob,
  maxDim = 360,
): Promise<{ blob: Blob; ref: DesignBlobRef }> {
  const { image, widthPx, heightPx } = await loadImageFromBlob(sourceBlob);
  const scale = Math.min(1, maxDim / Math.max(widthPx, heightPx, 1));
  const outW = Math.max(16, Math.round(widthPx * scale));
  const outH = Math.max(16, Math.round(heightPx * scale));

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('تعذر إنشاء سياق رسم الصورة المصغرة.');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, 0, 0, outW, outH);

  let blob: Blob;
  let mimeType = 'image/webp';
  try {
    blob = await canvasToBlob(canvas, 'image/webp', 0.84);
    if (blob.type !== 'image/webp') {
      mimeType = 'image/png';
    }
  } catch {
    mimeType = 'image/png';
    blob = await canvasToBlob(canvas, 'image/png');
  }

  return {
    blob,
    ref: {
      blobId: createBlobId(designId, 'thumb'),
      mimeType: blob.type || mimeType,
      widthPx: outW,
      heightPx: outH,
      sizeBytes: blob.size,
    },
  };
}

/**
 * Produces a non-destructive derived image Blob by applying optional perspective rectification,
 * margin crop, horizontal/vertical flip, and 90/180/270° rotation.
 * The original untouched Blob is never modified.
 */
export async function generatePreparedImageBlob(
  designId: string,
  originalBlob: Blob,
  prep: DesignPrepSettings,
  maxDim = 1600,
): Promise<{ blob: Blob; ref: DesignBlobRef }> {
  const { image } = await loadImageFromBlob(originalBlob);

  // Step 1: optional homography perspective rectification + crop margins (reusing existing rugGeometry engine)
  const rectCanvas = rectifyImageToCanvas(
    image,
    prep.rectifyQuad,
    prep.cropMargins,
  );
  if (!rectCanvas) {
    throw new Error('تعذر معالجة أبعاد الصورة أثناء التجهيز.');
  }

  const baseW = rectCanvas.width;
  const baseH = rectCanvas.height;
  const scale = Math.min(1, maxDim / Math.max(baseW, baseH, 1));
  const w = Math.max(2, Math.round(baseW * scale));
  const h = Math.max(2, Math.round(baseH * scale));

  // Step 2: apply rotation (90/180/270) and flips cleanly
  const rot = prep.rotationDeg || 0;
  const swap = rot === 90 || rot === 270;
  const outW = swap ? h : w;
  const outH = swap ? w : h;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const ctx = outCanvas.getContext('2d');
  if (!ctx) throw new Error('تعذر إنشاء سياق رسم الصورة المجهزة.');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.save();
  ctx.translate(outW / 2, outH / 2);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.scale(prep.flipHorizontal ? -1 : 1, prep.flipVertical ? -1 : 1);
  ctx.drawImage(rectCanvas, -w / 2, -h / 2, w, h);
  ctx.restore();

  const outMime = originalBlob.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
  const blob = await canvasToBlob(outCanvas, outMime, outMime === 'image/jpeg' ? 0.92 : undefined);
  return {
    blob,
    ref: {
      blobId: createBlobId(designId, 'prep'),
      mimeType: blob.type || outMime,
      widthPx: outW,
      heightPx: outH,
      sizeBytes: blob.size,
    },
  };
}

/**
 * Generates a recolored colorway preview Blob reusing the existing OKLab `carpetPaletteEngine`.
 * Leaves the source image untouched.
 */
export async function generateColorwayPreviewBlob(
  designId: string,
  sourceBlob: Blob,
  opts: {
    swatches: CarpetPaletteSwatch[];
    chromaWeight: number;
    shadowPreserve: number;
    intensity: number;
    maxDim?: number;
  },
): Promise<{ blob: Blob; ref: DesignBlobRef }> {
  const { image } = await loadImageFromBlob(sourceBlob);
  const config = createDefaultPaletteConfig('', opts.swatches, {
    chromaWeight: opts.chromaWeight,
    shadowPreserve: opts.shadowPreserve,
    intensity: opts.intensity,
  });
  const canvas = recolorImageToCanvas(image, config, opts.maxDim ?? 1200);
  if (!canvas) {
    throw new Error('تعذر تطبيق توليفة الألوان على الصورة الحالية.');
  }
  const blob = await canvasToBlob(canvas, 'image/png');
  return {
    blob,
    ref: {
      blobId: createBlobId(designId, 'cw'),
      mimeType: blob.type || 'image/png',
      widthPx: canvas.width,
      heightPx: canvas.height,
      sizeBytes: blob.size,
    },
  };
}

/**
 * Builds a bounded Data URL suitable for sending to Roll Gallery / Studio Room
 * (which validate image URLs via `isAllowedImageSource` and persist inside `studio_v2` / `gallery_v2`).
 */
export async function blobToTransferDataUrl(
  sourceBlob: Blob,
  maxDim = 1400,
): Promise<string> {
  const { image, widthPx, heightPx } = await loadImageFromBlob(sourceBlob);
  const scale = Math.min(1, maxDim / Math.max(widthPx, heightPx, 1));
  if (scale >= 0.999 && sourceBlob.size <= 1_800_000) {
    return blobToDataUrl(sourceBlob);
  }
  const outW = Math.max(16, Math.round(widthPx * scale));
  const outH = Math.max(16, Math.round(heightPx * scale));
  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return blobToDataUrl(sourceBlob);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, 0, 0, outW, outH);
  const mime = sourceBlob.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
  const resized = await canvasToBlob(canvas, mime, mime === 'image/jpeg' ? 0.9 : undefined);
  return blobToDataUrl(resized);
}
````


### Image input and backup byte-size policy; keep accepted PNG/JPEG/WebP subset

- Original: [`src/services/images/imagePolicy.ts:1–123`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/images/imagePolicy.ts#L1-L123)
- Blob SHA: `399dde5d6b7579458a921a52b5e2e031c5b2e632`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
/**
 * Unified, DOM-free image and backup size/source policy shared by:
 * - file upload validation (imageValidation.ts)
 * - backup export & restore validation (backupService.ts)
 * - IndexedDB hydration validation (hydration.ts)
 * - Studio image loading guard (StudioPage.tsx)
 * - Settings UI limits (SettingsPage.tsx)
 */

export const MAX_IMAGE_RAW_BYTES = 8 * 1024 * 1024; // 8 MiB raw file upload ceiling
export const MAX_IMAGE_DATA_URL_HEADER_BYTES = 256;
export const MAX_IMAGE_DIMENSION = 6000;
export const MAX_BACKUP_BYTES = 45 * 1024 * 1024; // 45 MiB UTF-8 JSON ceiling

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/svg+xml',
] as const;

export const ALPHA_CAPABLE_MIME_TYPES = [
  'image/png',
  'image/webp',
  'image/svg+xml',
] as const;

/**
 * Computes the maximum possible Base64 data URL length (characters)
 * for a given raw binary file size ceiling, accounting for 4/3 expansion
 * plus the `data:image/...;base64,` header.
 */
export function getMaxDataUrlLength(maxRawBytes: number = MAX_IMAGE_RAW_BYTES): number {
  const safeBytes = Math.max(0, Math.ceil(maxRawBytes));
  return Math.ceil(safeBytes / 3) * 4 + MAX_IMAGE_DATA_URL_HEADER_BYTES;
}

export const MAX_IMAGE_DATA_URL_LENGTH = getMaxDataUrlLength(MAX_IMAGE_RAW_BYTES);

/**
 * Zero-allocation exact UTF-8 byte length calculation for JS strings.
 * Matches `new TextEncoder().encode(text).byteLength` without cloning a 45MB buffer.
 */
export function estimateUtf8Bytes(text: string): number {
  let bytes = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code < 0x80) {
      bytes += 1;
    } else if (code < 0x800) {
      bytes += 2;
    } else if (code >= 0xd800 && code <= 0xdbff) {
      if (i + 1 < text.length) {
        const next = text.charCodeAt(i + 1);
        if (next >= 0xdc00 && next <= 0xdfff) {
          bytes += 4;
          i++;
          continue;
        }
      }
      // Unpaired high surrogate encodes as U+FFFD (3 bytes)
      bytes += 3;
    } else {
      bytes += 3;
    }
  }
  return bytes;
}

const LOCAL_ASSET_REGEX = /^\/assets\/[a-zA-Z0-9._\-\/]+\.(png|jpe?g|webp|svg)$/i;
const LOCAL_ALPHA_ASSET_REGEX = /^\/assets\/[a-zA-Z0-9._\-\/]+\.(png|webp|svg)$/i;

const DATA_URL_BASE64_REGEX = /^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,([A-Za-z0-9+/]+={0,2})$/;
const DATA_URL_ALPHA_BASE64_REGEX = /^data:image\/(png|webp|svg\+xml);base64,([A-Za-z0-9+/]+={0,2})$/;

export interface ImageSourcePolicyOptions {
  allowEmpty?: boolean;
  requireAlphaCapable?: boolean;
  maxDataUrlLength?: number;
}

/**
 * Unified allow-list validator for all studio scenes, masks, furniture props,
 * catalog items, textures, and project preview images.
 *
 * Allows ONLY:
 * - Local bundled `/assets/...` files with safe extensions and no path traversal
 * - Strict Base64 `data:image/...;base64,...` strings within the size ceiling
 *
 * Rejects ALL external URLs (http://, https://, //...), javascript:, blob:, file:,
 * malformed data URLs, non-image MIME types, and oversized payloads.
 */
export function isAllowedImageSource(
  src: unknown,
  options: ImageSourcePolicyOptions = {},
): src is string {
  if (typeof src !== 'string') return false;
  if (src === '') return Boolean(options.allowEmpty);

  const maxLen = options.maxDataUrlLength ?? MAX_IMAGE_DATA_URL_LENGTH;
  if (src.length > maxLen) return false;

  // Reject whitespace or control characters anywhere in the reference
  if (/[\s\x00-\x1f\x7f]/.test(src)) return false;

  if (src.startsWith('/assets/')) {
    if (src.includes('..') || src.includes('\\') || src.includes('//') || src.includes('?') || src.includes('#')) {
      return false;
    }
    return options.requireAlphaCapable ? LOCAL_ALPHA_ASSET_REGEX.test(src) : LOCAL_ASSET_REGEX.test(src);
  }

  if (src.startsWith('data:image/')) {
    const match = (options.requireAlphaCapable ? DATA_URL_ALPHA_BASE64_REGEX : DATA_URL_BASE64_REGEX).exec(src);
    if (!match) return false;
    const payload = match[2];
    if (!payload || payload.length % 4 !== 0) return false;
    return true;
  }

  return false;
}
````


### Image file validation

- Original: [`src/services/images/imageValidation.ts:1–99`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/images/imageValidation.ts#L1-L99)
- Blob SHA: `f06d8607b1185b7537a1a6bcae4a23218cd5ccc3`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import {
  ALLOWED_IMAGE_MIME_TYPES,
  ALPHA_CAPABLE_MIME_TYPES,
  getMaxDataUrlLength,
  isAllowedImageSource,
  MAX_IMAGE_DIMENSION,
  MAX_IMAGE_RAW_BYTES,
} from './imagePolicy';

const ALLOWED_IMAGE_TYPES = new Set<string>(ALLOWED_IMAGE_MIME_TYPES);
const ALPHA_CAPABLE_TYPES = new Set<string>(ALPHA_CAPABLE_MIME_TYPES);

export interface ValidatedImageResult {
  ok: boolean;
  dataUrl?: string;
  width?: number;
  height?: number;
  error?: string;
}

export async function validateAndReadImageFile(
  file: File,
  options: { requireAlphaCapable?: boolean; maxBytes?: number } = {},
): Promise<ValidatedImageResult> {
  const maxBytes = options.maxBytes ?? MAX_IMAGE_RAW_BYTES;
  const maxDataUrlLen = getMaxDataUrlLength(maxBytes);

  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return {
      ok: false,
      error: `صيغة الملف غير مدعومة (${file.type || 'غير معروفة'}). الصيغ المسموحة: PNG, JPEG, WebP, SVG.`,
    };
  }

  if (options.requireAlphaCapable && !ALPHA_CAPABLE_TYPES.has(file.type)) {
    return {
      ok: false,
      error: 'هذا العنصر يتطلب صورة بخلفية شفافة (PNG أو WebP أو SVG).',
    };
  }

  if (file.size === 0) {
    return { ok: false, error: 'الملف المرفوع فارغ (0 بايت).' };
  }

  if (file.size > maxBytes) {
    return {
      ok: false,
      error: `حجم الصورة (${(file.size / 1024 / 1024).toFixed(1)} MB) يتجاوز الحد الأقصى (${(maxBytes / 1024 / 1024).toFixed(0)} MB) لضمان توافق النسخ الاحتياطي بعد ترميز Base64.`,
    };
  }

  const dataUrl = await new Promise<string | null>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });

  if (
    !dataUrl ||
    !isAllowedImageSource(dataUrl, {
      allowEmpty: false,
      requireAlphaCapable: options.requireAlphaCapable,
      maxDataUrlLength: maxDataUrlLen,
    })
  ) {
    return {
      ok: false,
      error: 'بيانات الصورة الناتجة بعد ترميز Base64 غير صالحة أو تتجاوز الحد المسموح به للاستعادة.',
    };
  }

  // Decode check: ensures corrupted or misnamed files are rejected cleanly
  const decoded = await new Promise<{ w: number; h: number } | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });

  if (!decoded || decoded.w <= 0 || decoded.h <= 0) {
    return { ok: false, error: 'الملف المرفوع تالف أو لا يحتوي على بيانات صورة قابلة للفك.' };
  }

  if (decoded.w > MAX_IMAGE_DIMENSION || decoded.h > MAX_IMAGE_DIMENSION) {
    return {
      ok: false,
      error: `أبعاد الصورة (${decoded.w}×${decoded.h}) تتجاوز الحد الأقصى (${MAX_IMAGE_DIMENSION}px).`,
    };
  }

  return {
    ok: true,
    dataUrl,
    width: decoded.w,
    height: decoded.h,
  };
}
````



## 2. استخراج الألوان والأقنعة وإعادة التلوين

منطق اللون المرجعي يعمل في OKLab بدلاً من المسافة RGB المباشرة. أبقِ حد الألوان المعروض الحالي، اربط originalHex/targetHex مع mask ID الحالي، وحافظ على alpha وluminance ومناطق القفل. ابدأ بقياس الفرق خارج القناع قبل تغيير paintRegion ثم عدّل buildAutoMasks وrenderTextureCanvas. لا تضف preset UI أو split/merge UI أو تحديد مغناطيسي؛ الكود المرتبط بخيارات غير موجودة مرجع داخلي لا يُفعّل. عند تجدد القص أو الصورة غيّر cache key ومنع استخدام قناع قديم على أبعاد جديدة.


### RgbTuple

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:3–7`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L3-L7)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface RgbTuple {
  r: number;
  g: number;
  b: number;
}
````


### OklabTuple

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:9–13`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L9-L13)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface OklabTuple {
  L: number;
  a: number;
  b: number;
}
````


### ExtractPaletteOptions

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:15–26`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L15-L26)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface ExtractPaletteOptions {
  /** Maximum dye colors to extract (clamped 2..8, default 6). */
  maxColors?: number;
  /** Chrominance-weighted OKLab distance threshold below which clusters merge (0.02..0.28, default 0.095). */
  mergeThreshold?: number;
  /** Extra weight applied to shadow-invariant chromaticity (a/L, b/L) vs lightness (L) (1.2..4.5, default 2.4). */
  chromaWeight?: number;
  /** Ignore transparent pixels and extreme near-white/black glare margins during extraction. */
  ignoreExtremes?: boolean;
  /** Maximum stratified sample pixels used for clustering. */
  maxSamples?: number;
}
````


### RecolorOptions

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:28–37`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L28-L37)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface RecolorOptions {
  /** Overall blend amount (0 = original, 1 = full recolor). */
  intensity?: number;
  /** How strongly original tuft/pile/shadow variation is preserved (0..1, default 0.88). */
  shadowPreserve?: number;
  /** Chrominance weighting matching extraction (default 2.4). */
  chromaWeight?: number;
  /** Softness of cluster membership edges in weighted OKLab space (default 0.032). */
  edgeSoftness?: number;
}
````


### clamp

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:79–81`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L79-L81)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
````


### clampByte

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:83–85`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L83-L85)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}
````


### normalizeHex

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:87–96`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L87-L96)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function normalizeHex(input: string, fallback = '#888888'): string {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return `#${cleaned[0]}${cleaned[0]}${cleaned[1]}${cleaned[1]}${cleaned[2]}${cleaned[2]}`.toUpperCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned}`.toUpperCase();
  }
  return fallback.toUpperCase();
}
````


### hexToRgb

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:98–105`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L98-L105)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function hexToRgb(hex: string): RgbTuple {
  const n = normalizeHex(hex, '#808080').slice(1);
  return {
    r: parseInt(n.slice(0, 2), 16),
    g: parseInt(n.slice(2, 4), 16),
    b: parseInt(n.slice(4, 6), 16),
  };
}
````


### rgbToHex

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:107–110`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L107-L110)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function rgbToHex(r: number, g: number, b: number): string {
  const toH = (c: number) => clampByte(c).toString(16).padStart(2, '0');
  return `#${toH(r)}${toH(g)}${toH(b)}`.toUpperCase();
}
````


### srgbChannelToLinear

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:112–115`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L112-L115)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function srgbChannelToLinear(c: number): number {
  const s = clamp(c / 255, 0, 1);
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}
````


### linearChannelToSrgb

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:117–120`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L117-L120)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function linearChannelToSrgb(c: number): number {
  const v = clamp(c, 0, 1);
  return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
}
````


### srgbToOklab

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:123–141`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L123-L141)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function srgbToOklab(r: number, g: number, b: number): OklabTuple {
  const lr = srgbChannelToLinear(r);
  const lg = srgbChannelToLinear(g);
  const lb = srgbChannelToLinear(b);

  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;

  const l_ = Math.cbrt(Math.max(0, l));
  const m_ = Math.cbrt(Math.max(0, m));
  const s_ = Math.cbrt(Math.max(0, s));

  return {
    L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  };
}
````


### oklabToSrgb

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:144–162`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L144-L162)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function oklabToSrgb(L: number, a: number, b: number): RgbTuple {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const lb = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  return {
    r: clampByte(linearChannelToSrgb(lr) * 255),
    g: clampByte(linearChannelToSrgb(lg) * 255),
    b: clampByte(linearChannelToSrgb(lb) * 255),
  };
}
````


### hexToOklab

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:164–167`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L164-L167)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function hexToOklab(hex: string): OklabTuple {
  const { r, g, b } = hexToRgb(hex);
  return srgbToOklab(r, g, b);
}
````


### oklabToHex

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:169–172`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L169-L172)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function oklabToHex(lab: OklabTuple): string {
  const { r, g, b } = oklabToSrgb(lab.L, lab.a, lab.b);
  return rgbToHex(r, g, b);
}
````


### weightedDyeDistanceSq

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:180–196`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L180-L196)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function weightedDyeDistanceSq(
  p: OklabTuple,
  q: OklabTuple,
  chromaWeight = 2.4,
): number {
  const dL = p.L - q.L;
  const pL = Math.max(0.22, p.L);
  const qL = Math.max(0.22, q.L);
  const dca = p.a / pL - q.a / qL;
  const dcb = p.b / pL - q.b / qL;
  const cw = clamp(chromaWeight, 1.0, 5.0);
  // Balanced lightness weight (0.42): keeps folded/shaded yarn fibers closer to their
  // sunlit dye color than to a different hue, while preventing distinct neutral regions
  // (e.g. grey ground vs ivory leaf vs charcoal outline) from collapsing into 1-2 clusters.
  const lightWeight = 0.42;
  return dL * dL * lightWeight + (dca * dca + dcb * dcb) * cw * cw;
}
````


### weightedDyeDistance

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:198–204`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L198-L204)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function weightedDyeDistance(
  p: OklabTuple,
  q: OklabTuple,
  chromaWeight = 2.4,
): number {
  return Math.sqrt(weightedDyeDistanceSq(p, q, chromaWeight));
}
````


### deterministicHash

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:206–210`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L206-L210)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function deterministicHash(i: number): number {
  let x = (i * 374761393 + 668265263) | 0;
  x = ((x ^ (x >> 13)) * 1274126177) | 0;
  return ((x ^ (x >> 16)) >>> 0) / 4294967296;
}
````


### robustClusterCenter

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:212–240`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L212-L240)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function robustClusterCenter(members: OklabTuple[]): OklabTuple {
  if (members.length === 0) return { L: 0.5, a: 0, b: 0 };
  if (members.length <= 4) {
    let sL = 0;
    let sa = 0;
    let sb = 0;
    for (const m of members) {
      sL += m.L;
      sa += m.a;
      sb += m.b;
    }
    return { L: sL / members.length, a: sa / members.length, b: sb / members.length };
  }
  // Trimmed mean over middle 70% of lightness discards deep shadow creases and specular glare
  // while retaining crisp bright/dark accent dyes.
  const sorted = [...members].sort((x, y) => x.L - y.L);
  const start = Math.floor(sorted.length * 0.15);
  const end = Math.max(start + 1, Math.ceil(sorted.length * 0.85));
  let sL = 0;
  let sa = 0;
  let sb = 0;
  const count = end - start;
  for (let i = start; i < end; i++) {
    sL += sorted[i].L;
    sa += sorted[i].a;
    sb += sorted[i].b;
  }
  return { L: sL / count, a: sa / count, b: sb / count };
}
````


### normalizeShares

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:242–258`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L242-L258)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function normalizeShares(swatches: CarpetPaletteSwatch[]): CarpetPaletteSwatch[] {
  const sum = swatches.reduce((acc, s) => acc + Math.max(0, s.sharePct), 0);
  if (sum <= 0 || swatches.length === 0) return swatches;
  const scaled = swatches.map((s) => ({
    ...s,
    sharePct: Math.round((Math.max(0, s.sharePct) / sum) * 1000) / 10,
  }));
  const roundedSum = scaled.reduce((acc, s) => acc + s.sharePct, 0);
  const diff = Math.round((100 - roundedSum) * 10) / 10;
  if (Math.abs(diff) > 0 && scaled.length > 0) {
    scaled[0] = {
      ...scaled[0],
      sharePct: Math.max(0, Math.round((scaled[0].sharePct + diff) * 10) / 10),
    };
  }
  return scaled;
}
````


### extractCarpetPalette

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:265–500`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L265-L500)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function extractCarpetPalette(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  options: ExtractPaletteOptions = {},
): CarpetPaletteSwatch[] {
  const maxColors = clamp(Math.round(options.maxColors ?? 6), 2, 8);
  const mergeThreshold = clamp(options.mergeThreshold ?? 0.055, 0.01, 0.35);
  const chromaWeight = clamp(options.chromaWeight ?? 2.4, 1.0, 4.5);
  const ignoreExtremes = options.ignoreExtremes !== false;
  const maxSamples = Math.max(256, Math.min(8000, options.maxSamples ?? 4800));

  const totalPixels = Math.max(1, width * height);
  const step = Math.max(1, Math.floor(totalPixels / maxSamples));

  const samples: OklabTuple[] = [];
  const fallbackSamples: OklabTuple[] = [];

  for (let p = 0; p < totalPixels; p += step) {
    const idx = p * 4;
    const a = rgba[idx + 3];
    if (a < 200) continue;
    const r = rgba[idx];
    const g = rgba[idx + 1];
    const b = rgba[idx + 2];
    const lab = srgbToOklab(r, g, b);
    fallbackSamples.push(lab);
    if (ignoreExtremes) {
      const chroma = Math.hypot(lab.a, lab.b);
      // Skip near-pure void black shadows and burnt specular glare only when chromaticity is absent
      if ((lab.L < 0.06 && chroma < 0.025) || (lab.L > 0.985 && chroma < 0.012)) {
        continue;
      }
    }
    samples.push(lab);
  }

  const activeSamples = samples.length >= Math.max(16, maxColors * 4) ? samples : fallbackSamples;
  if (activeSamples.length === 0) {
    return [
      {
        id: 'sw-1',
        originalHex: '#808080',
        targetHex: '#808080',
        sharePct: 100,
        locked: false,
      },
    ];
  }

  // Deterministic K-Means++ initialization
  const k = Math.min(maxColors, activeSamples.length);
  const firstIdx = Math.floor(activeSamples.length * 0.5);
  const centroids: OklabTuple[] = [{ ...activeSamples[firstIdx] }];

  while (centroids.length < k) {
    const dists = activeSamples.map((pt) => {
      let best = Infinity;
      for (const c of centroids) {
        const d = weightedDyeDistanceSq(pt, c, chromaWeight);
        if (d < best) best = d;
      }
      return best;
    });
    const sumD = dists.reduce((acc, v) => acc + v, 0);
    if (sumD <= 1e-9) break;
    // Weighted pick via deterministic threshold
    const target = deterministicHash(centroids.length * 97 + activeSamples.length) * sumD;
    let run = 0;
    let pickIdx = 0;
    for (let i = 0; i < dists.length; i++) {
      run += dists[i];
      if (run >= target) {
        pickIdx = i;
        break;
      }
    }
    centroids.push({ ...activeSamples[pickIdx] });
  }

  const assign = new Int16Array(activeSamples.length);
  const iterations = 12;
  for (let iter = 0; iter < iterations; iter++) {
    let changed = 0;
    for (let i = 0; i < activeSamples.length; i++) {
      const pt = activeSamples[i];
      let bestC = 0;
      let bestD = Infinity;
      for (let c = 0; c < centroids.length; c++) {
        const d = weightedDyeDistanceSq(pt, centroids[c], chromaWeight);
        if (d < bestD) {
          bestD = d;
          bestC = c;
        }
      }
      if (assign[i] !== bestC) {
        assign[i] = bestC;
        changed++;
      }
    }
    const groups: OklabTuple[][] = centroids.map(() => []);
    for (let i = 0; i < activeSamples.length; i++) {
      groups[assign[i]].push(activeSamples[i]);
    }
    for (let c = 0; c < centroids.length; c++) {
      if (groups[c].length > 0) {
        centroids[c] = robustClusterCenter(groups[c]);
      }
    }
    if (changed === 0 && iter >= 2) break;
  }

  // Build clusters with pixel counts and drop empty ones
  interface ClusterEntry {
    center: OklabTuple;
    count: number;
    mergedHexes: string[];
  }
  const counts = new Array(centroids.length).fill(0);
  for (let i = 0; i < activeSamples.length; i++) {
    counts[assign[i]]++;
  }

  let clusters: ClusterEntry[] = centroids
    .map((center, idx) => ({
      center,
      count: counts[idx],
      mergedHexes: [] as string[],
    }))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count);

  // Merge clusters closer than mergeThreshold using complete-linkage diameter guard
  // so distinct shades never chain-collapse (A->B->C->D) into 2 giant clusters.
  let mergedAny = true;
  while (mergedAny && clusters.length > 1) {
    mergedAny = false;
    let bestI = -1;
    let bestJ = -1;
    let bestDist = Infinity;

    for (let i = 0; i < clusters.length; i++) {
      for (let j = i + 1; j < clusters.length; j++) {
        const d = weightedDyeDistance(clusters[i].center, clusters[j].center, chromaWeight);
        if (d > mergeThreshold) continue;
        // Complete-linkage check against previously merged sub-hexes prevents runaway chaining
        let maxPairDist = d;
        const aHexes = clusters[i].mergedHexes;
        const bHexes = clusters[j].mergedHexes;
        if (aHexes.length > 0 || bHexes.length > 0) {
          for (const ah of aHexes) {
            const aLab = hexToOklab(ah);
            const dj = weightedDyeDistance(aLab, clusters[j].center, chromaWeight);
            if (dj > maxPairDist) maxPairDist = dj;
          }
          for (const bh of bHexes) {
            const bLab = hexToOklab(bh);
            const di = weightedDyeDistance(clusters[i].center, bLab, chromaWeight);
            if (di > maxPairDist) maxPairDist = di;
          }
        }
        if (maxPairDist <= mergeThreshold * 1.45 && d < bestDist) {
          bestDist = d;
          bestI = i;
          bestJ = j;
        }
      }
    }

    if (bestI >= 0 && bestJ >= 0 && bestDist <= mergeThreshold) {
      const keep = clusters[bestI];
      const drop = clusters[bestJ];
      const tot = keep.count + drop.count;
      const keepW = keep.count / tot;
      const dropW = drop.count / tot;
      const dropHex = oklabToHex(drop.center);
      keep.center = {
        L: keep.center.L * keepW + drop.center.L * dropW,
        a: keep.center.a * keepW + drop.center.a * dropW,
        b: keep.center.b * keepW + drop.center.b * dropW,
      };
      keep.count = tot;
      keep.mergedHexes = [...keep.mergedHexes, dropHex, ...drop.mergedHexes].slice(0, 6);
      clusters.splice(bestJ, 1);
      mergedAny = true;
    }
  }

  // Only absorb tiny noise specks (<0.6%) if we already have >= 3 swatches
  if (clusters.length >= 3) {
    const minCount = Math.max(2, Math.floor(activeSamples.length * 0.006));
    for (let i = clusters.length - 1; i >= 0; i--) {
      if (clusters.length <= 2) break;
      if (clusters[i].count < minCount) {
        const speck = clusters[i];
        let targetIdx = 0;
        let bestDist = Infinity;
        for (let j = 0; j < clusters.length; j++) {
          if (j === i) continue;
          const d = weightedDyeDistance(speck.center, clusters[j].center, chromaWeight);
          if (d < bestDist) {
            bestDist = d;
            targetIdx = j;
          }
        }
        // Preserve distinct chromatic accent colors even if small, while folding tiny achromatic anti-alias dust
        const speckChroma = Math.hypot(speck.center.a, speck.center.b);
        if (speckChroma >= 0.04 && bestDist > Math.max(mergeThreshold * 1.8, 0.14)) continue;
        clusters[targetIdx].count += speck.count;
        clusters[targetIdx].mergedHexes = [
          ...clusters[targetIdx].mergedHexes,
          oklabToHex(speck.center),
          ...speck.mergedHexes,
        ].slice(0, 6);
        clusters.splice(i, 1);
      }
    }
  }

  clusters = clusters.sort((a, b) => b.count - a.count).slice(0, maxColors);
  const totalCount = clusters.reduce((acc, c) => acc + c.count, 0) || 1;

  const rawSwatches: CarpetPaletteSwatch[] = clusters.map((c, idx) => {
    const hex = oklabToHex(c.center);
    return {
      id: `sw-${idx + 1}`,
      originalHex: hex,
      targetHex: hex,
      sharePct: (c.count / totalCount) * 100,
      locked: false,
      ...(c.mergedHexes.length > 0 ? { mergedOriginalHexes: c.mergedHexes } : {}),
    };
  });

  return normalizeShares(rawSwatches);
}
````


### replacePaletteSwatchColor

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:538–545`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L538-L545)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function replacePaletteSwatchColor(
  swatches: CarpetPaletteSwatch[],
  swatchId: string,
  newHex: string,
): CarpetPaletteSwatch[] {
  const safeHex = normalizeHex(newHex);
  return swatches.map((s) => (s.id === swatchId ? { ...s, targetHex: safeHex } : s));
}
````


### togglePaletteSwatchLock

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:547–552`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L547-L552)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function togglePaletteSwatchLock(
  swatches: CarpetPaletteSwatch[],
  swatchId: string,
): CarpetPaletteSwatch[] {
  return swatches.map((s) => (s.id === swatchId ? { ...s, locked: !s.locked } : s));
}
````


### resetPaletteSwatch

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:554–561`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L554-L561)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function resetPaletteSwatch(
  swatches: CarpetPaletteSwatch[],
  swatchId: string,
): CarpetPaletteSwatch[] {
  return swatches.map((s) =>
    s.id === swatchId ? { ...s, targetHex: s.originalHex } : s,
  );
}
````


### resetAllPaletteSwatches

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:563–567`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L563-L567)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function resetAllPaletteSwatches(
  swatches: CarpetPaletteSwatch[],
): CarpetPaletteSwatch[] {
  return swatches.map((s) => ({ ...s, targetHex: s.originalHex }));
}
````


### hasAnyPaletteChange

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:585–590`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L585-L590)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function hasAnyPaletteChange(config?: CarpetPaletteConfig | null): boolean {
  if (!config || !config.enabled || config.swatches.length === 0) return false;
  return config.swatches.some(
    (s) => !s.locked && normalizeHex(s.originalHex) !== normalizeHex(s.targetHex),
  );
}
````


### createDefaultPaletteConfig

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:609–624`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L609-L624)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function createDefaultPaletteConfig(
  sourceTextureUrl: string,
  swatches: CarpetPaletteSwatch[] = [],
  overrides: Partial<CarpetPaletteConfig> = {},
): CarpetPaletteConfig {
  return {
    enabled: true,
    sourceTextureUrl,
    maxColors: overrides.maxColors ?? 6,
    mergeThreshold: overrides.mergeThreshold ?? 0.055,
    chromaWeight: overrides.chromaWeight ?? 2.4,
    shadowPreserve: overrides.shadowPreserve ?? 0.88,
    intensity: overrides.intensity ?? 1,
    swatches,
  };
}
````


### recolorPixelsWithPalette

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:631–802`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L631-L802)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function recolorPixelsWithPalette(
  srcRgba: Uint8ClampedArray,
  swatches: CarpetPaletteSwatch[],
  options: RecolorOptions = {},
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(srcRgba.length);
  if (swatches.length === 0) {
    out.set(srcRgba);
    return out;
  }

  const intensity = clamp(options.intensity ?? 1, 0, 1);
  const shadowPreserve = clamp(options.shadowPreserve ?? 0.88, 0, 1);
  const sigma = clamp(options.edgeSoftness ?? 0.032, 0.012, 0.16);
  const invTwoSigmaSq = 1 / (2 * sigma * sigma);
  const chromaWeight = clamp(options.chromaWeight ?? 2.4, 1.0, 4.5);

  // Check if any swatch actually changed
  const anyChanged = swatches.some(
    (s) => !s.locked && normalizeHex(s.originalHex) !== normalizeHex(s.targetHex),
  );
  if (!anyChanged || intensity <= 0.001) {
    out.set(srcRgba);
    return out;
  }

  interface Anchor {
    orig: OklabTuple;
    target: OklabTuple;
    dL: number;
    da: number;
    db: number;
    active: boolean;
  }

  const anchors: Anchor[] = [];
  for (const s of swatches) {
    const origMain = hexToOklab(s.originalHex);
    const tgtMain = s.locked ? origMain : hexToOklab(s.targetHex);
    const active = !s.locked && normalizeHex(s.originalHex) !== normalizeHex(s.targetHex);
    anchors.push({
      orig: origMain,
      target: tgtMain,
      dL: tgtMain.L - origMain.L,
      da: tgtMain.a - origMain.a,
      db: tgtMain.b - origMain.b,
      active,
    });
    if (s.mergedOriginalHexes?.length) {
      for (const mh of s.mergedOriginalHexes) {
        const mLab = hexToOklab(mh);
        anchors.push({
          orig: mLab,
          target: tgtMain,
          dL: tgtMain.L - origMain.L,
          da: tgtMain.a - origMain.a,
          db: tgtMain.b - origMain.b,
          active,
        });
      }
    }
  }

  const nAnchors = anchors.length;
  const weights = new Float32Array(nAnchors);

  for (let i = 0; i < srcRgba.length; i += 4) {
    const alpha = srcRgba[i + 3];
    if (alpha === 0) {
      out[i] = 0;
      out[i + 1] = 0;
      out[i + 2] = 0;
      out[i + 3] = 0;
      continue;
    }

    const r = srcRgba[i];
    const g = srcRgba[i + 1];
    const b = srcRgba[i + 2];
    const px = srgbToOklab(r, g, b);

    // Find closest distance first for numerical stability in softmax/Gaussian weights
    let minDistSq = Infinity;
    for (let k = 0; k < nAnchors; k++) {
      const dSq = weightedDyeDistanceSq(px, anchors[k].orig, chromaWeight);
      if (dSq < minDistSq) minDistSq = dSq;
    }

    let wSum = 0;
    let shiftL = 0;
    let shiftA = 0;
    let shiftB = 0;
    let activeWeight = 0;

    for (let k = 0; k < nAnchors; k++) {
      const dSq = weightedDyeDistanceSq(px, anchors[k].orig, chromaWeight);
      // Soft Gaussian membership relative to nearest anchor avoids harsh jagged edges
      const w = Math.exp(-(dSq - minDistSq) * invTwoSigmaSq);
      weights[k] = w;
      wSum += w;
    }

    if (wSum <= 1e-6) {
      out[i] = r;
      out[i + 1] = g;
      out[i + 2] = b;
      out[i + 3] = alpha;
      continue;
    }

    // Suppress tiny cross-cluster Gaussian tails so changing one color never leaks
    // noticeably into distinct neighboring dye clusters.
    const wCutoffSum = weights.reduce((acc, w) => {
      const nw = w / wSum;
      return nw >= 0.04 ? acc + nw : acc;
    }, 0) || 1;

    for (let k = 0; k < nAnchors; k++) {
      const rawNw = weights[k] / wSum;
      const nw = rawNw >= 0.04 ? rawNw / wCutoffSum : 0;
      const anc = anchors[k];
      if (anc.active && nw > 0) {
        activeWeight += nw;
        shiftL += nw * anc.dL;
        shiftA += nw * anc.da;
        shiftB += nw * anc.db;
      }
    }

    if (activeWeight <= 0.01) {
      out[i] = r;
      out[i + 1] = g;
      out[i + 2] = b;
      out[i + 3] = alpha;
      continue;
    }

    let weightedOrigL = 0;
    for (let k = 0; k < nAnchors; k++) {
      weightedOrigL += (weights[k] / wSum) * anchors[k].orig.L;
    }

    // Preserve local weave/tuft/shadow variation relative to cluster base lightness
    const origLocalL = px.L;
    const localDeltaL = origLocalL - weightedOrigL;
    const shiftedBaseL = weightedOrigL + shiftL * intensity;
    const preservedRelief = localDeltaL * (0.35 + 0.65 * shadowPreserve);
    const rawTargetL = shiftedBaseL + preservedRelief;
    // Softly guard extreme dark<->light conversions so fibers stay visible instead of clipping flat
    const softGuard =
      rawTargetL < 0.04
        ? 0.04 - (0.04 - rawTargetL) * 0.25
        : rawTargetL > 0.96
          ? 0.96 + (rawTargetL - 0.96) * 0.25
          : rawTargetL;
    const targetL = clamp(
      origLocalL * (1 - intensity) + softGuard * intensity,
      0.02,
      0.99,
    );
    const targetA = px.a + shiftA * intensity;
    const targetB = px.b + shiftB * intensity;

    const rgb = oklabToSrgb(targetL, targetA, targetB);
    out[i] = rgb.r;
    out[i + 1] = rgb.g;
    out[i + 2] = rgb.b;
    out[i + 3] = alpha;
  }

  return out;
}
````


### extractPaletteFromImage

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:807–826`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L807-L826)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function extractPaletteFromImage(
  img: HTMLImageElement,
  options: ExtractPaletteOptions = {},
): CarpetPaletteSwatch[] {
  const nw = img.naturalWidth || img.width || 128;
  const nh = img.naturalHeight || img.height || 128;
  const maxDim = 256;
  const scale = Math.min(1, maxDim / Math.max(nw, nh));
  const w = Math.max(16, Math.round(nw * scale));
  const h = Math.max(16, Math.round(nh * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];
  ctx.drawImage(img, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h);
  return extractCarpetPalette(data.data, w, h, options);
}
````


### recolorImageToCanvas

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:832–860`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L832-L860)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function recolorImageToCanvas(
  img: HTMLImageElement,
  config: CarpetPaletteConfig,
  maxDim?: number,
): HTMLCanvasElement {
  const nw = img.naturalWidth || img.width || 256;
  const nh = img.naturalHeight || img.height || 256;
  const scale = maxDim ? Math.min(1, maxDim / Math.max(nw, nh)) : 1;
  const w = Math.max(8, Math.round(nw * scale));
  const h = Math.max(8, Math.round(nh * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return canvas;
  ctx.drawImage(img, 0, 0, w, h);

  if (!hasAnyPaletteChange(config)) return canvas;

  const imgData = ctx.getImageData(0, 0, w, h);
  const recolored = recolorPixelsWithPalette(imgData.data, config.swatches, {
    intensity: config.intensity,
    shadowPreserve: config.shadowPreserve,
    chromaWeight: config.chromaWeight,
  });
  ctx.putImageData(new ImageData(new Uint8ClampedArray(recolored), w, h), 0, 0);
  return canvas;
}
````


### recolorImageToDataUrl

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:862–871`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L862-L871)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function recolorImageToDataUrl(
  img: HTMLImageElement,
  config: CarpetPaletteConfig,
  maxDim = 1024,
  mime: 'image/png' | 'image/jpeg' | 'image/webp' = 'image/png',
  quality = 0.92,
): string {
  const canvas = recolorImageToCanvas(img, config, maxDim);
  return canvas.toDataURL(mime, quality);
}
````


### computeSwatchAffectedMask

- Original: [`src/engines/visualization/carpetPaletteEngine.ts:964–1020`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/carpetPaletteEngine.ts#L964-L1020)
- Blob SHA: `c58ea66cc681bd4c3be2f704232d5868c639db96`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function computeSwatchAffectedMask(
  srcRgba: Uint8ClampedArray,
  swatches: CarpetPaletteSwatch[],
  targetSwatchId: string,
  options: Pick<RecolorOptions, 'chromaWeight' | 'edgeSoftness'> = {},
): { mask: Uint8Array; affectedCount: number; totalOpaque: number } {
  const pixelCount = Math.floor(srcRgba.length / 4);
  const mask = new Uint8Array(pixelCount);
  if (swatches.length === 0 || !targetSwatchId) {
    return { mask, affectedCount: 0, totalOpaque: 0 };
  }
  const sigma = clamp(options.edgeSoftness ?? 0.032, 0.012, 0.16);
  const invTwoSigmaSq = 1 / (2 * sigma * sigma);
  const chromaWeight = clamp(options.chromaWeight ?? 2.4, 1.0, 4.5);

  const anchors: Array<{ orig: OklabTuple; isTarget: boolean }> = [];
  for (const s of swatches) {
    const isTarget = s.id === targetSwatchId;
    anchors.push({ orig: hexToOklab(s.originalHex), isTarget });
    if (s.mergedOriginalHexes?.length) {
      for (const mh of s.mergedOriginalHexes) {
        anchors.push({ orig: hexToOklab(mh), isTarget });
      }
    }
  }

  let affectedCount = 0;
  let totalOpaque = 0;
  const weights = new Float32Array(anchors.length);

  for (let i = 0; i < pixelCount; i++) {
    const off = i * 4;
    if (srcRgba[off + 3] < 4) continue;
    totalOpaque++;
    const px = srgbToOklab(srcRgba[off], srcRgba[off + 1], srcRgba[off + 2]);
    let minDSq = Infinity;
    for (let k = 0; k < anchors.length; k++) {
      const dSq = weightedDyeDistanceSq(px, anchors[k].orig, chromaWeight);
      weights[k] = dSq;
      if (dSq < minDSq) minDSq = dSq;
    }
    let wSum = 0;
    let targetW = 0;
    for (let k = 0; k < anchors.length; k++) {
      const w = Math.exp(-(weights[k] - minDSq) * invTwoSigmaSq);
      wSum += w;
      if (anchors[k].isTarget) targetW += w;
    }
    const share = wSum > 0 ? targetW / wSum : 0;
    if (share >= 0.04) {
      mask[i] = Math.min(255, Math.round(share * 255));
      affectedCount++;
    }
  }

  return { mask, affectedCount, totalOpaque };
}
````


### EDITOR_LIMITS

- Original: [`src/engines/design/designEditorEngine.ts:15–28`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L15-L28)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export const EDITOR_LIMITS = {
  MAX_LAYERS: 32,
  MAX_MASKS: 40,
  MAX_YARN_SWATCHES: 200,
  WORKING_MAX_DIM_PX: 1600,
  EXPORT_MAX_DIM_PX: 4096,
  MIN_BRUSH_RADIUS_PX: 1,
  MAX_BRUSH_RADIUS_PX: 180,
  MAX_HISTORY_STEPS: 40,
  MIN_ZOOM: 0.15,
  MAX_ZOOM: 8,
  MIN_SCALE: 0.05,
  MAX_SCALE: 8,
} as const;
````


### normalizeHex

- Original: [`src/engines/design/designEditorEngine.ts:46–51`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L46-L51)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function normalizeHex(hex: string): string | null {
  const trimmed = hex.trim();
  const m = /^#?([0-9a-fA-F]{6})$/.exec(trimmed);
  if (!m) return null;
  return `#${m[1].toUpperCase()}`;
}
````


### hexToRgbBytes

- Original: [`src/engines/design/designEditorEngine.ts:53–60`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L53-L60)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function hexToRgbBytes(hex: string): [number, number, number] {
  const norm = normalizeHex(hex) ?? '#000000';
  return [
    parseInt(norm.slice(1, 3), 16),
    parseInt(norm.slice(3, 5), 16),
    parseInt(norm.slice(5, 7), 16),
  ];
}
````


### rgbBytesToHex

- Original: [`src/engines/design/designEditorEngine.ts:62–71`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L62-L71)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function rgbBytesToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}
````


### computeWorkingDimensions

- Original: [`src/engines/design/designEditorEngine.ts:98–115`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L98-L115)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function computeWorkingDimensions(
  sourceWidthPx: number,
  sourceHeightPx: number,
  maxDim: number = EDITOR_LIMITS.WORKING_MAX_DIM_PX,
): { widthPx: number; heightPx: number; isDownscaledPreview: boolean } {
  const sw = Math.max(1, Math.round(sourceWidthPx));
  const sh = Math.max(1, Math.round(sourceHeightPx));
  const largest = Math.max(sw, sh);
  if (largest <= maxDim) {
    return { widthPx: sw, heightPx: sh, isDownscaledPreview: false };
  }
  const scale = maxDim / largest;
  return {
    widthPx: Math.max(1, Math.round(sw * scale)),
    heightPx: Math.max(1, Math.round(sh * scale)),
    isDownscaledPreview: true,
  };
}
````


### MaskCompatibilityResult

- Original: [`src/engines/design/designEditorEngine.ts:332–335`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L332-L335)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface MaskCompatibilityResult {
  compatible: boolean;
  reason?: string;
}
````


### checkMaskCompatibility

- Original: [`src/engines/design/designEditorEngine.ts:341–358`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L341-L358)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function checkMaskCompatibility(
  mask: Pick<DesignMaskRecord, 'name' | 'widthPx' | 'heightPx' | 'sourceRevisionId'>,
  revision: Pick<DesignEditorRevision, 'sourceKey' | 'widthPx' | 'heightPx'>,
): MaskCompatibilityResult {
  if (mask.sourceRevisionId !== revision.sourceKey) {
    return {
      compatible: false,
      reason: `القناع «${mask.name}» مرتبط بمراجعة صورة مختلفة ولا يطابق الصورة الحالية. أُلغيت العملية لمنع تعديل خاطئ.`,
    };
  }
  if (mask.widthPx !== revision.widthPx || mask.heightPx !== revision.heightPx) {
    return {
      compatible: false,
      reason: `أبعاد القناع «${mask.name}» (${mask.widthPx}×${mask.heightPx}px) لا تطابق أبعاد لوحة التحرير الحالية (${revision.widthPx}×${revision.heightPx}px). أُلغيت العملية لمنع التلوين خارج المنطقة.`,
    };
  }
  return { compatible: true };
}
````


### computeMaskCoverageStats

- Original: [`src/engines/design/designEditorEngine.ts:360–373`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L360-L373)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function computeMaskCoverageStats(maskAlpha: Uint8Array): {
  pixelCount: number;
  coveragePct: number;
} {
  if (maskAlpha.length === 0) return { pixelCount: 0, coveragePct: 0 };
  let count = 0;
  for (let i = 0; i < maskAlpha.length; i++) {
    if (maskAlpha[i] > 0) count++;
  }
  return {
    pixelCount: count,
    coveragePct: cleanGeom((count / maskAlpha.length) * 100),
  };
}
````


### createColorSelectionMask

- Original: [`src/engines/design/designEditorEngine.ts:498–579`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L498-L579)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function createColorSelectionMask(
  rgba: Uint8ClampedArray,
  widthPx: number,
  heightPx: number,
  seedX: number,
  seedY: number,
  tolerance: number,
  contiguous: boolean,
): Uint8Array {
  const total = widthPx * heightPx;
  const out = new Uint8Array(total);
  const sx = Math.max(0, Math.min(widthPx - 1, Math.floor(seedX)));
  const sy = Math.max(0, Math.min(heightPx - 1, Math.floor(seedY)));
  const sIdx = (sy * widthPx + sx) * 4;
  const seedLab = rgbToOklabFast(rgba[sIdx], rgba[sIdx + 1], rgba[sIdx + 2]);
  // Tolerance maps intuitive 0..100 slider (or 0..1 fraction) into OKLab distance
  const tolDist = tolerance > 1 ? (tolerance / 100) * 0.45 : Math.max(0.005, tolerance * 0.45);
  const tolDistSq = tolDist * tolDist;

  const matches = (pixelIdx: number): boolean => {
    const off = pixelIdx * 4;
    if (rgba[off + 3] < 8) return false;
    const lab = rgbToOklabFast(rgba[off], rgba[off + 1], rgba[off + 2]);
    const dL = lab[0] - seedLab[0];
    const da = lab[1] - seedLab[1];
    const db = lab[2] - seedLab[2];
    return dL * dL + da * da + db * db <= tolDistSq;
  };

  if (!contiguous) {
    for (let i = 0; i < total; i++) {
      if (matches(i)) out[i] = 255;
    }
    return out;
  }

  // Contiguous iterative BFS flood-fill (stack-safe for large images)
  const visited = new Uint8Array(total);
  const start = sy * widthPx + sx;
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;
  queue[tail++] = start;
  visited[start] = 1;

  while (head < tail) {
    const cur = queue[head++];
    if (!matches(cur)) continue;
    out[cur] = 255;
    const cx = cur % widthPx;
    const cy = (cur - cx) / widthPx;
    if (cx > 0) {
      const n = cur - 1;
      if (!visited[n]) {
        visited[n] = 1;
        queue[tail++] = n;
      }
    }
    if (cx + 1 < widthPx) {
      const n = cur + 1;
      if (!visited[n]) {
        visited[n] = 1;
        queue[tail++] = n;
      }
    }
    if (cy > 0) {
      const n = cur - widthPx;
      if (!visited[n]) {
        visited[n] = 1;
        queue[tail++] = n;
      }
    }
    if (cy + 1 < heightPx) {
      const n = cur + widthPx;
      if (!visited[n]) {
        visited[n] = 1;
        queue[tail++] = n;
      }
    }
  }
  return out;
}
````


### MaskPixelChange

- Original: [`src/engines/design/designEditorEngine.ts:708–712`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L708-L712)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface MaskPixelChange {
  idx: number;
  before: number;
  after: number;
}
````


### applyBrushStrokeToMask

- Original: [`src/engines/design/designEditorEngine.ts:718–767`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L718-L767)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function applyBrushStrokeToMask(
  maskData: Uint8Array,
  widthPx: number,
  heightPx: number,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  radiusPx: number,
  mode: 'add' | 'erase',
  recorded?: Map<number, MaskPixelChange>,
): Uint8Array {
  const r = Math.max(EDITOR_LIMITS.MIN_BRUSH_RADIUS_PX, Math.min(EDITOR_LIMITS.MAX_BRUSH_RADIUS_PX, radiusPx));
  const rSq = r * r;
  const dx = toX - fromX;
  const dy = toY - fromY;
  const dist = Math.hypot(dx, dy);
  const stepSize = Math.max(1, r * 0.35);
  const steps = Math.max(1, Math.ceil(dist / stepSize));
  const targetVal = mode === 'add' ? 255 : 0;

  for (let s = 0; s <= steps; s++) {
    const t = steps === 0 ? 0 : s / steps;
    const cx = fromX + dx * t;
    const cy = fromY + dy * t;
    const x0 = Math.max(0, Math.floor(cx - r));
    const x1 = Math.min(widthPx - 1, Math.ceil(cx + r));
    const y0 = Math.max(0, Math.floor(cy - r));
    const y1 = Math.min(heightPx - 1, Math.ceil(cy + r));
    for (let py = y0; py <= y1; py++) {
      const pdy = py + 0.5 - cy;
      const pdySq = pdy * pdy;
      const row = py * widthPx;
      for (let px = x0; px <= x1; px++) {
        const pdx = px + 0.5 - cx;
        if (pdx * pdx + pdySq <= rSq) {
          const idx = row + px;
          const prev = maskData[idx];
          if (prev !== targetVal) {
            if (recorded && !recorded.has(idx)) {
              recorded.set(idx, { idx, before: prev, after: targetVal });
            }
            maskData[idx] = targetVal;
          }
        }
      }
    }
  }
  return maskData;
}
````


### featherMaskAlpha

- Original: [`src/engines/design/designEditorEngine.ts:773–818`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L773-L818)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function featherMaskAlpha(
  maskData: Uint8Array,
  widthPx: number,
  heightPx: number,
  featherPx: number,
): Uint8Array {
  const rad = Math.max(0, Math.min(20, Math.round(featherPx)));
  if (rad === 0) return new Uint8Array(maskData);

  const tmp = new Uint8Array(widthPx * heightPx);
  const out = new Uint8Array(widthPx * heightPx);
  const win = rad * 2 + 1;

  // Horizontal pass
  for (let y = 0; y < heightPx; y++) {
    const row = y * widthPx;
    let sum = 0;
    for (let kx = -rad; kx <= rad; kx++) {
      const cx = Math.max(0, Math.min(widthPx - 1, kx));
      sum += maskData[row + cx];
    }
    for (let x = 0; x < widthPx; x++) {
      tmp[row + x] = Math.round(sum / win);
      const outX = Math.max(0, x - rad);
      const inX = Math.min(widthPx - 1, x + rad + 1);
      sum += maskData[row + inX] - maskData[row + outX];
    }
  }

  // Vertical pass
  for (let x = 0; x < widthPx; x++) {
    let sum = 0;
    for (let ky = -rad; ky <= rad; ky++) {
      const cy = Math.max(0, Math.min(heightPx - 1, ky));
      sum += tmp[cy * widthPx + x];
    }
    for (let y = 0; y < heightPx; y++) {
      out[y * widthPx + x] = Math.round(sum / win);
      const outY = Math.max(0, y - rad);
      const inY = Math.min(heightPx - 1, y + rad + 1);
      sum += tmp[inY * widthPx + x] - tmp[outY * widthPx + x];
    }
  }

  return out;
}
````


### rgbToOklabFast

- Original: [`src/engines/design/designEditorEngine.ts:821–837`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L821-L837)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function rgbToOklabFast(r8: number, g8: number, b8: number): [number, number, number] {
  const s2l = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const r = s2l(r8);
  const g = s2l(g8);
  const b = s2l(b8);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
````


### oklabToRgbFast

- Original: [`src/engines/design/designEditorEngine.ts:839–851`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L839-L851)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function oklabToRgbFast(L: number, a: number, b: number): [number, number, number] {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const l2s = (c: number) => {
    const cl = Math.max(0, Math.min(1, c));
    return cl <= 0.0031308 ? cl * 12.92 : 1.055 * Math.pow(cl, 1 / 2.4) - 0.055;
  };
  const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return [Math.round(l2s(r) * 255), Math.round(l2s(g) * 255), Math.round(l2s(bl) * 255)];
}
````


### applySelectiveRecolorToRgba

- Original: [`src/engines/design/designEditorEngine.ts:860–950`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L860-L950)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function applySelectiveRecolorToRgba(
  srcRgba: Uint8ClampedArray,
  dstRgba: Uint8ClampedArray,
  maskAlpha: Uint8Array,
  widthPx: number,
  heightPx: number,
  config: SelectiveRecolorConfig,
): { changedPixels: number; untouchedOutsideCount: number; affectedMaskPixels: number } {
  const total = widthPx * heightPx;
  const targetLabObj = hexToOklab(normalizeHex(config.targetHex) ?? '#9E1F36');
  const targetL = targetLabObj.L;
  const targetA = targetLabObj.a;
  const targetB = targetLabObj.b;
  const strength = Math.max(0, Math.min(1, config.strength));
  const lockedLabs = (config.lockedColorHexes ?? [])
    .map((h) => normalizeHex(h))
    .filter((h): h is string => Boolean(h))
    .map((h) => hexToOklab(h));
  const lockTolSq = Math.max(0.01, Math.min(0.4, config.lockTolerance || 0.08)) ** 2;

  let changedPixels = 0;
  let untouchedOutsideCount = 0;
  let affectedMaskPixels = 0;

  for (let i = 0; i < total; i++) {
    const off = i * 4;
    const m = maskAlpha[i];
    if (m === 0) {
      // EXACT byte-for-byte preservation outside mask.
      dstRgba[off] = srcRgba[off];
      dstRgba[off + 1] = srcRgba[off + 1];
      dstRgba[off + 2] = srcRgba[off + 2];
      dstRgba[off + 3] = srcRgba[off + 3];
      untouchedOutsideCount++;
      continue;
    }

    affectedMaskPixels++;
    const sr = srcRgba[off];
    const sg = srcRgba[off + 1];
    const sb = srcRgba[off + 2];
    const sa = srcRgba[off + 3];

    if (sa < 4 || strength <= 0) {
      dstRgba[off] = sr;
      dstRgba[off + 1] = sg;
      dstRgba[off + 2] = sb;
      dstRgba[off + 3] = sa;
      continue;
    }

    const srcLab = rgbToOklabFast(sr, sg, sb);

    // Check locked color protection inside the mask
    let isLocked = false;
    for (let k = 0; k < lockedLabs.length; k++) {
      const lk = lockedLabs[k];
      const dL = srcLab[0] - lk.L;
      const da = srcLab[1] - lk.a;
      const db = srcLab[2] - lk.b;
      if (dL * dL + da * da + db * db <= lockTolSq) {
        isLocked = true;
        break;
      }
    }
    if (isLocked) {
      dstRgba[off] = sr;
      dstRgba[off + 1] = sg;
      dstRgba[off + 2] = sb;
      dstRgba[off + 3] = sa;
      continue;
    }

    const weight = (m / 255) * strength;
    const outL = config.preserveLuminance
      ? Math.max(0.03, Math.min(0.98, srcLab[0] * 0.72 + targetL * 0.28))
      : targetL;
    const [nr, ng, nb] = oklabToRgbFast(outL, targetA, targetB);
    const fr = Math.round(sr + (nr - sr) * weight);
    const fg = Math.round(sg + (ng - sg) * weight);
    const fb = Math.round(sb + (nb - sb) * weight);

    dstRgba[off] = fr;
    dstRgba[off + 1] = fg;
    dstRgba[off + 2] = fb;
    dstRgba[off + 3] = sa;
    if (fr !== sr || fg !== sg || fb !== sb) changedPixels++;
  }

  return { changedPixels, untouchedOutsideCount, affectedMaskPixels };
}
````


### countDiffPixelsOutsideMask

- Original: [`src/engines/design/designEditorEngine.ts:955–978`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L955-L978)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function countDiffPixelsOutsideMask(
  beforeRgba: Uint8ClampedArray,
  afterRgba: Uint8ClampedArray,
  affectedMaskAlpha: Uint8Array,
): { outsideTotal: number; outsideChanged: number; insideChanged: number } {
  let outsideTotal = 0;
  let outsideChanged = 0;
  let insideChanged = 0;
  for (let i = 0; i < affectedMaskAlpha.length; i++) {
    const off = i * 4;
    const diff =
      beforeRgba[off] !== afterRgba[off] ||
      beforeRgba[off + 1] !== afterRgba[off + 1] ||
      beforeRgba[off + 2] !== afterRgba[off + 2] ||
      beforeRgba[off + 3] !== afterRgba[off + 3];
    if (affectedMaskAlpha[i] === 0) {
      outsideTotal++;
      if (diff) outsideChanged++;
    } else if (diff) {
      insideChanged++;
    }
  }
  return { outsideTotal, outsideChanged, insideChanged };
}
````


### applyMaskDeltaPatch

- Original: [`src/engines/design/designEditorEngine.ts:1040–1051`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorEngine.ts#L1040-L1051)
- Blob SHA: `9b086fea0b341e26e6466f72564e026c0e9815f5`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function applyMaskDeltaPatch(
  maskData: Uint8Array,
  changes: MaskPixelChange[],
  direction: 'undo' | 'redo',
): void {
  for (let i = 0; i < changes.length; i++) {
    const ch = changes[i];
    if (ch.idx >= 0 && ch.idx < maskData.length) {
      maskData[ch.idx] = direction === 'undo' ? ch.before : ch.after;
    }
  }
}
````


### maskDataToPngBlob

- Original: [`src/engines/design/designEditorCanvasOps.ts:19–55`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorCanvasOps.ts#L19-L55)
- Blob SHA: `fae56aa4fedb41826ac3cdabc702e9486af4708e`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export async function maskDataToPngBlob(
  designId: string,
  maskData: Uint8Array,
  widthPx: number,
  heightPx: number,
  existingBlobId?: string,
): Promise<{ blob: Blob; ref: DesignBlobRef }> {
  const canvas = document.createElement('canvas');
  canvas.width = widthPx;
  canvas.height = heightPx;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('تعذر إنشاء سياق رسم القناع.');

  const imgData = ctx.createImageData(widthPx, heightPx);
  const d = imgData.data;
  for (let i = 0; i < maskData.length; i++) {
    const v = maskData[i];
    const off = i * 4;
    d[off] = v;
    d[off + 1] = v;
    d[off + 2] = v;
    d[off + 3] = 255;
  }
  ctx.putImageData(imgData, 0, 0);

  const blob = await canvasToBlob(canvas, 'image/png');
  return {
    blob,
    ref: {
      blobId: existingBlobId ?? createBlobId(designId, 'mask'),
      mimeType: 'image/png',
      widthPx,
      heightPx,
      sizeBytes: blob.size,
    },
  };
}
````


### pngBlobToMaskData

- Original: [`src/engines/design/designEditorCanvasOps.ts:61–85`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorCanvasOps.ts#L61-L85)
- Blob SHA: `fae56aa4fedb41826ac3cdabc702e9486af4708e`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export async function pngBlobToMaskData(
  blob: Blob,
  expectedWidthPx?: number,
  expectedHeightPx?: number,
): Promise<{ data: Uint8Array; widthPx: number; heightPx: number } | null> {
  const { image, widthPx, heightPx } = await loadImageFromBlob(blob);
  if (
    (expectedWidthPx !== undefined && widthPx !== expectedWidthPx) ||
    (expectedHeightPx !== undefined && heightPx !== expectedHeightPx)
  ) {
    return null;
  }
  const canvas = document.createElement('canvas');
  canvas.width = widthPx;
  canvas.height = heightPx;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0, widthPx, heightPx);
  const raw = ctx.getImageData(0, 0, widthPx, heightPx).data;
  const out = new Uint8Array(widthPx * heightPx);
  for (let i = 0; i < out.length; i++) {
    out[i] = raw[i * 4]; // R channel encodes 0..255 mask weight losslessly
  }
  return { data: out, widthPx, heightPx };
}
````


### extractRgbaFromImage

- Original: [`src/engines/design/designEditorCanvasOps.ts:88–102`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/design/designEditorCanvasOps.ts#L88-L102)
- Blob SHA: `fae56aa4fedb41826ac3cdabc702e9486af4708e`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function extractRgbaFromImage(
  image: HTMLImageElement,
  widthPx: number,
  heightPx: number,
): Uint8ClampedArray {
  const c = document.createElement('canvas');
  c.width = widthPx;
  c.height = heightPx;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('تعذر قراءة بكسلات الصورة.');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, 0, 0, widthPx, heightPx);
  return ctx.getImageData(0, 0, widthPx, heightPx).data;
}
````



## 3. الرول والتكرار ومعرض الرولات

استفد من computeRollUvMetrics وcomputeGalleryRowLayout وأوضاع الدقة اللونية. القيمة الأساسية هي محيط π×diameter، التكرار على القماش بالأبعاد الفعلية دون integer snap. لا تستبدل نظام zones/overrides الحالي بنموذج رول واحد/تصميم واحد. ROKA يرسم WebGL، لكن المطلوب هنا تكييف رياضياته إلى surfacePointOnCylinder وrenderRollRegion وdrawGalleryStage الحاليين. كود تحسين المعالجة والملمس هنا لا يستلزم إدخال Three.js.


### GALLERY_LIMITS

- Original: [`src/engines/gallery/rollGalleryMath.ts:100–115`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L100-L115)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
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
  MAX_SIDE_DECOR_COUNT: 5,
} as const;
````


### RollUvMetrics

- Original: [`src/engines/gallery/rollGalleryMath.ts:199–214`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L199-L214)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface RollUvMetrics {
  /** Exact cylindrical circumference in meters (PI * diameterM). */
  circumferenceM: number;
  /** Effective vertical repeat length in meters. */
  effectiveRepeatLengthM: number;
  /** Effective horizontal repeat width in meters. */
  effectiveRepeatWidthM: number;
  /** Number of vertical repeats across the roll height. */
  verticalRepeats: number;
  /** Number of horizontal repeats around the roll circumference. */
  horizontalRepeats: number;
  /** Vertical repeat in cm rounded to 2 decimals for display. */
  repeatLengthCmDisplay: number;
  /** Horizontal repeat in cm rounded to 2 decimals for display. */
  repeatWidthCmDisplay: number;
}
````


### round2Gallery

- Original: [`src/engines/gallery/rollGalleryMath.ts:216–218`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L216-L218)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function round2Gallery(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
````


### clampNumber

- Original: [`src/engines/gallery/rollGalleryMath.ts:220–223`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L220-L223)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function clampNumber(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.max(min, Math.min(max, v));
}
````


### normalizeCropRect

- Original: [`src/engines/gallery/rollGalleryMath.ts:225–237`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L225-L237)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function normalizeCropRect(rect?: GalleryCropRect): GalleryCropRect {
  if (!rect) return { x: 0, y: 0, width: 1, height: 1 };
  const x = clampNumber(rect.x, 0, 0.95);
  const y = clampNumber(rect.y, 0, 0.95);
  const width = clampNumber(rect.width, 0.05, 1 - x);
  const height = clampNumber(rect.height, 0.05, 1 - y);
  return {
    x: Math.round(x * 10000) / 10000,
    y: Math.round(y * 10000) / 10000,
    width: Math.round(width * 10000) / 10000,
    height: Math.round(height * 10000) / 10000,
  };
}
````


### computeRollUvMetrics

- Original: [`src/engines/gallery/rollGalleryMath.ts:244–298`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L244-L298)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function computeRollUvMetrics(roll: Pick<
  RollGalleryItem,
  | 'heightM'
  | 'diameterCm'
  | 'scaleMode'
  | 'repeatWidthCm'
  | 'repeatLengthCm'
  | 'repeatCountVertical'
  | 'aspectLocked'
> & Partial<Pick<RollGalleryItem, 'orientationDeg'>>): RollUvMetrics {
  const heightM = clampNumber(roll.heightM, GALLERY_LIMITS.MIN_HEIGHT_M, GALLERY_LIMITS.MAX_HEIGHT_M);
  const diameterM = clampNumber(roll.diameterCm, GALLERY_LIMITS.MIN_DIAMETER_CM, GALLERY_LIMITS.MAX_DIAMETER_CM) / 100;
  const circumferenceM = Math.PI * diameterM;

  const baseWcm = clampNumber(roll.repeatWidthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM);
  const baseLcm = clampNumber(roll.repeatLengthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM);
  const isRotated90 = roll.orientationDeg === 90 || roll.orientationDeg === 270;

  // When rotated 90° or 270°, physical X/Y repeat dimensions swap cleanly
  const physWcm = isRotated90 ? baseLcm : baseWcm;
  const physLcm = isRotated90 ? baseWcm : baseLcm;
  const rotatedAspect = physWcm / Math.max(0.001, physLcm);

  let effectiveRepeatLengthM: number;
  let effectiveRepeatWidthM: number;
  let verticalRepeats: number;

  if (roll.scaleMode === 'repeat_count') {
    verticalRepeats = clampNumber(
      roll.repeatCountVertical,
      GALLERY_LIMITS.MIN_REPEAT_COUNT,
      GALLERY_LIMITS.MAX_REPEAT_COUNT,
    );
    effectiveRepeatLengthM = heightM / verticalRepeats;
    effectiveRepeatWidthM = roll.aspectLocked
      ? effectiveRepeatLengthM * rotatedAspect
      : physWcm / 100;
  } else {
    effectiveRepeatLengthM = physLcm / 100;
    effectiveRepeatWidthM = physWcm / 100;
    verticalRepeats = heightM / effectiveRepeatLengthM;
  }

  const horizontalRepeats = circumferenceM / Math.max(0.001, effectiveRepeatWidthM);

  return {
    circumferenceM,
    effectiveRepeatLengthM,
    effectiveRepeatWidthM,
    verticalRepeats,
    horizontalRepeats,
    repeatLengthCmDisplay: round2Gallery(effectiveRepeatLengthM * 100),
    repeatWidthCmDisplay: round2Gallery(effectiveRepeatWidthM * 100),
  };
}
````


### applyRollRepeatUpdate

- Original: [`src/engines/gallery/rollGalleryMath.ts:326–401`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L326-L401)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function applyRollRepeatUpdate(
  roll: RollGalleryItem,
  patch: Partial<
    Pick<
      RollGalleryItem,
      'scaleMode' | 'repeatWidthCm' | 'repeatLengthCm' | 'repeatCountVertical' | 'aspectLocked' | 'heightM'
    >
  >,
): RollGalleryItem {
  const nextHeightM = clampNumber(patch.heightM ?? roll.heightM, GALLERY_LIMITS.MIN_HEIGHT_M, GALLERY_LIMITS.MAX_HEIGHT_M);
  const nextLocked = patch.aspectLocked ?? roll.aspectLocked;
  const nextMode = patch.scaleMode ?? roll.scaleMode;
  const isRotated90 = roll.orientationDeg === 90 || roll.orientationDeg === 270;
  const baseRatio = Math.max(0.05, roll.repeatWidthCm / Math.max(1, roll.repeatLengthCm));
  const rotatedRatio = isRotated90 ? 1 / baseRatio : baseRatio;

  let repeatWidthCm = roll.repeatWidthCm;
  let repeatLengthCm = roll.repeatLengthCm;
  let repeatCountVertical = roll.repeatCountVertical;

  if (patch.repeatCountVertical !== undefined) {
    repeatCountVertical = clampNumber(
      patch.repeatCountVertical,
      GALLERY_LIMITS.MIN_REPEAT_COUNT,
      GALLERY_LIMITS.MAX_REPEAT_COUNT,
    );
    const physLcm = (nextHeightM / repeatCountVertical) * 100;
    const physWcm = nextLocked
      ? physLcm * rotatedRatio
      : isRotated90
        ? roll.repeatLengthCm
        : roll.repeatWidthCm;
    repeatWidthCm = isRotated90 ? physLcm : physWcm;
    repeatLengthCm = isRotated90 ? physWcm : physLcm;
  } else if (patch.repeatLengthCm !== undefined) {
    repeatLengthCm = clampNumber(patch.repeatLengthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM);
    if (nextLocked) {
      repeatWidthCm = clampNumber(repeatLengthCm * baseRatio, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM);
    }
    const physLcm = isRotated90 ? repeatWidthCm : repeatLengthCm;
    repeatCountVertical = nextHeightM / (physLcm / 100);
  } else if (patch.repeatWidthCm !== undefined) {
    repeatWidthCm = clampNumber(patch.repeatWidthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM);
    if (nextLocked) {
      repeatLengthCm = clampNumber(repeatWidthCm / baseRatio, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM);
    }
    const physLcm = isRotated90 ? repeatWidthCm : repeatLengthCm;
    repeatCountVertical = nextHeightM / (physLcm / 100);
  } else if (patch.heightM !== undefined) {
    if (nextMode === 'repeat_count') {
      const physLcm = (nextHeightM / Math.max(0.25, repeatCountVertical)) * 100;
      const physWcm = nextLocked
        ? physLcm * rotatedRatio
        : isRotated90
          ? roll.repeatLengthCm
          : roll.repeatWidthCm;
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
    scaleMode: nextMode,
    aspectLocked: nextLocked,
    repeatWidthCm: round2Gallery(clampNumber(repeatWidthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM)),
    repeatLengthCm: round2Gallery(clampNumber(repeatLengthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM)),
    repeatCountVertical: round2Gallery(
      clampNumber(repeatCountVertical, GALLERY_LIMITS.MIN_REPEAT_COUNT, GALLERY_LIMITS.MAX_REPEAT_COUNT),
    ),
  };
}
````


### applyRollOrientationUpdate

- Original: [`src/engines/gallery/rollGalleryMath.ts:407–423`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L407-L423)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function applyRollOrientationUpdate(
  roll: RollGalleryItem,
  nextOrientation: GalleryPatternOrientation,
): RollGalleryItem {
  const isNext90 = nextOrientation === 90 || nextOrientation === 270;
  const physLcm = isNext90 ? roll.repeatWidthCm : roll.repeatLengthCm;
  const nextCount = clampNumber(
    roll.heightM / Math.max(0.1, physLcm / 100),
    GALLERY_LIMITS.MIN_REPEAT_COUNT,
    GALLERY_LIMITS.MAX_REPEAT_COUNT,
  );
  return {
    ...roll,
    orientationDeg: nextOrientation,
    repeatCountVertical: round2Gallery(nextCount),
  };
}
````


### GalleryRowLayout

- Original: [`src/engines/gallery/rollGalleryMath.ts:633–640`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L633-L640)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface GalleryRowLayout {
  positionsX: number[];
  totalSpanM: number;
  maxHeightM: number;
  maxDiameterM: number;
  cameraDistance: number;
  cameraTargetY: number;
}
````


### computeGalleryRowLayout

- Original: [`src/engines/gallery/rollGalleryMath.ts:646–697`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/rollGalleryMath.ts#L646-L697)
- Blob SHA: `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function computeGalleryRowLayout(
  rolls: Pick<RollGalleryItem, 'heightM' | 'diameterCm'>[],
  spacingCm: number,
  fovDeg = 34,
  aspect = 16 / 9,
): GalleryRowLayout {
  if (rolls.length === 0) {
    return {
      positionsX: [],
      totalSpanM: 4,
      maxHeightM: 4,
      maxDiameterM: 0.5,
      cameraDistance: 8,
      cameraTargetY: 2,
    };
  }

  const gapM = clampNumber(spacingCm, GALLERY_LIMITS.MIN_SPACING_CM, GALLERY_LIMITS.MAX_SPACING_CM) / 100;
  const diameters = rolls.map(
    (r) => clampNumber(r.diameterCm, GALLERY_LIMITS.MIN_DIAMETER_CM, GALLERY_LIMITS.MAX_DIAMETER_CM) / 100,
  );
  const maxHeightM = Math.max(
    ...rolls.map((r) => clampNumber(r.heightM, GALLERY_LIMITS.MIN_HEIGHT_M, GALLERY_LIMITS.MAX_HEIGHT_M)),
  );
  const maxDiameterM = Math.max(...diameters);

  const rawWidth = diameters.reduce((s, d) => s + d, 0) + gapM * Math.max(0, rolls.length - 1);
  let cursor = -rawWidth / 2;
  const positionsX = diameters.map((d) => {
    const cx = cursor + d / 2;
    cursor += d + gapM;
    return cx;
  });

  const vFovRad = (fovDeg * Math.PI) / 180;
  const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * Math.max(0.5, aspect));
  // Commercial hero framing: frames slatted ceiling & track spots, cornice, tall rolls (~72-78% height), plinth & marble floor
  const paddedHeight = maxHeightM * 1.36 + 0.56;
  const paddedWidth = Math.max(rawWidth + 0.95, 3.2);
  const distV = paddedHeight / (2 * Math.tan(vFovRad / 2));
  const distH = paddedWidth / (2 * Math.tan(hFovRad / 2));
  const cameraDistance = Math.max(distV, distH) * 1.02;

  return {
    positionsX,
    totalSpanM: rawWidth,
    maxHeightM,
    maxDiameterM,
    cameraDistance,
    cameraTargetY: maxHeightM * 0.52 + 0.14,
  };
}
````


### Neutral/realistic lighting and color fidelity — preserve existing neutral preview switch only

- Original: [`src/engines/gallery/colorFidelity.ts:1–294`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/gallery/colorFidelity.ts#L1-L294)
- Blob SHA: `fb29d5877cb373b2569651515400394d41bb8b34`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export type RgbTuple = [number, number, number];
export type LabTuple = [number, number, number];

export type GalleryDisplayMode = 'accurate' | 'realistic' | 'commercial';

export interface GalleryLightingSettings {
  displayMode: GalleryDisplayMode;
  exposure: number; // 0.6..1.5 (1.0 default)
  ambientIntensity: number; // 0..1.5
  directIntensity: number; // 0..2.0
  envIntensity: number; // 0..1.0
  temperatureK: number; // 3200..7500 (neutral = 5500)
  contrast: number; // 0.7..1.4
  preserveOriginalColor: boolean;
}

export const DEFAULT_GALLERY_LIGHTING: GalleryLightingSettings = {
  displayMode: 'realistic',
  exposure: 0.96,
  ambientIntensity: 0.42,
  directIntensity: 1.0,
  envIntensity: 0.12,
  temperatureK: 5000,
  contrast: 1.04,
  preserveOriginalColor: false,
};

export const DISPLAY_MODE_PRESETS: Record<
  GalleryDisplayMode,
  {
    label: string;
    subtitle: string;
    settings: Omit<GalleryLightingSettings, 'displayMode'>;
  }
> = {
  accurate: {
    label: 'مطابقة لونية',
    subtitle: 'ألوان محايدة مطابقة للأصل بأقل فرق لوني',
    settings: {
      exposure: 1.0,
      ambientIntensity: 1.0,
      directIntensity: 0.0,
      envIntensity: 0.0,
      temperatureK: 6500,
      contrast: 1.0,
      preserveOriginalColor: true,
    },
  },
  realistic: {
    label: 'معرض واقعي',
    subtitle: 'إضاءة وظلال متوازنة تحافظ على عمق الألوان',
    settings: {
      exposure: 0.96,
      ambientIntensity: 0.42,
      directIntensity: 1.0,
      envIntensity: 0.12,
      temperatureK: 5000,
      contrast: 1.04,
      preserveOriginalColor: false,
    },
  },
  commercial: {
    label: 'تصوير تجاري',
    subtitle: 'إضاءة سبوت احترافية وتباين دافئ للتسويق',
    settings: {
      exposure: 1.02,
      ambientIntensity: 0.34,
      directIntensity: 1.18,
      envIntensity: 0.16,
      temperatureK: 4200,
      contrast: 1.12,
      preserveOriginalColor: false,
    },
  },
};

export function clampLightingSettings(
  input?: Partial<GalleryLightingSettings>,
): GalleryLightingSettings {
  const mode: GalleryDisplayMode =
    input?.displayMode === 'accurate' ||
    input?.displayMode === 'realistic' ||
    input?.displayMode === 'commercial'
      ? input.displayMode
      : 'realistic';
  const base = DISPLAY_MODE_PRESETS[mode].settings;
  const num = (v: number | undefined, fallback: number, min: number, max: number) =>
    v !== undefined && Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : fallback;
  return {
    displayMode: mode,
    exposure: Math.round(num(input?.exposure, base.exposure, 0.5, 1.6) * 100) / 100,
    ambientIntensity: Math.round(num(input?.ambientIntensity, base.ambientIntensity, 0, 1.5) * 100) / 100,
    directIntensity: Math.round(num(input?.directIntensity, base.directIntensity, 0, 2.0) * 100) / 100,
    envIntensity: Math.round(num(input?.envIntensity, base.envIntensity, 0, 1.0) * 100) / 100,
    temperatureK: Math.round(num(input?.temperatureK, base.temperatureK, 3000, 7500)),
    contrast: Math.round(num(input?.contrast, base.contrast, 0.7, 1.5) * 100) / 100,
    preserveOriginalColor:
      typeof input?.preserveOriginalColor === 'boolean'
        ? input.preserveOriginalColor
        : base.preserveOriginalColor,
  };
}

/** Converts Kelvin color temperature (3000..7500K) to subtle RGB multiplier [0..1]. */
export function kelvinToRgbTint(kelvin: number): RgbTuple {
  const k = Math.max(3000, Math.min(7500, kelvin)) / 100;
  let r: number;
  let g: number;
  let b: number;

  if (k <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(k) - 161.1195681661;
    b = k <= 19 ? 0 : 138.5177312231 * Math.log(k - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(k - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(k - 60, -0.0755148492);
    b = 255;
  }

  const clamp01 = (v: number) => Math.max(0, Math.min(1, v / 255));
  // Soften tint so light stays showroom-neutral and never casts harsh orange/blue wash
  const rawR = clamp01(r);
  const rawG = clamp01(g);
  const rawB = clamp01(b);
  const blend = 0.55;
  return [
    Math.round((1 + (rawR - 1) * blend) * 255),
    Math.round((1 + (rawG - 1) * blend) * 255),
    Math.round((1 + (rawB - 1) * blend) * 255),
  ];
}

export function rgbToHexString(rgb: RgbTuple): string {
  const h = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v)))
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return `#${h(rgb[0])}${h(rgb[1])}${h(rgb[2])}`;
}

export function srgbChannelToLinear(c255: number): number {
  const s = Math.max(0, Math.min(1, c255 / 255));
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function linearChannelToSrgb(lin: number): number {
  const c = Math.max(0, Math.min(1, lin));
  const s = c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  return Math.round(s * 255);
}

/** Converts sRGB [0..255] to CIE XYZ (D65 reference white). */
export function rgbToXyz(rgb: RgbTuple): [number, number, number] {
  const r = srgbChannelToLinear(rgb[0]);
  const g = srgbChannelToLinear(rgb[1]);
  const b = srgbChannelToLinear(rgb[2]);
  return [
    (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) * 100,
    (0.2126729 * r + 0.7151522 * g + 0.0721750 * b) * 100,
    (0.0193339 * r + 0.1191920 * g + 0.9503041 * b) * 100,
  ];
}

/** Converts CIE XYZ (D65) to CIE L*a*b*. */
export function xyzToLab(xyz: [number, number, number]): LabTuple {
  const xn = 95.047;
  const yn = 100.0;
  const zn = 108.883;
  const f = (t: number) =>
    t > 0.008856451679035631 ? Math.cbrt(t) : t * 7.787037037037037 + 16 / 116;
  const fx = f(xyz[0] / xn);
  const fy = f(xyz[1] / yn);
  const fz = f(xyz[2] / zn);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

export function rgbToLab(rgb: RgbTuple): LabTuple {
  return xyzToLab(rgbToXyz(rgb));
}

/**
 * Standard CIEDE2000 (ΔE00) perceptual color difference between two sRGB tuples.
 * Follows Sharma, Wu, Dalal (2005) reference implementation.
 */
export function deltaE2000(rgb1: RgbTuple, rgb2: RgbTuple): number {
  const [L1, a1, b1] = rgbToLab(rgb1);
  const [L2, a2, b2] = rgbToLab(rgb2);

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

  const hueDeg = (ap: number, b: number) => {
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
  if (C1p * C2p === 0) {
    Hbarp = h1p + h2p;
  } else if (Math.abs(h1p - h2p) <= 180) {
    Hbarp = (h1p + h2p) / 2;
  } else if (h1p + h2p < 360) {
    Hbarp = (h1p + h2p + 360) / 2;
  } else {
    Hbarp = (h1p + h2p - 360) / 2;
  }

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

export interface ColorProbeResult {
  u: number;
  v: number;
  originalRgb: RgbTuple;
  processedRgb: RgbTuple;
  renderedRgb: RgbTuple | null;
  hexOriginal: string;
  hexProcessed: string;
  hexRendered: string | null;
  deltaEProcessed: number;
  deltaERendered: number | null;
}

export function buildColorProbeResult(
  u: number,
  v: number,
  originalRgb: RgbTuple,
  processedRgb: RgbTuple,
  renderedRgb: RgbTuple | null = null,
): ColorProbeResult {
  return {
    u: Math.max(0, Math.min(1, u)),
    v: Math.max(0, Math.min(1, v)),
    originalRgb,
    processedRgb,
    renderedRgb,
    hexOriginal: rgbToHexString(originalRgb),
    hexProcessed: rgbToHexString(processedRgb),
    hexRendered: renderedRgb ? rgbToHexString(renderedRgb) : null,
    deltaEProcessed: deltaE2000(originalRgb, processedRgb),
    deltaERendered: renderedRgb ? deltaE2000(originalRgb, renderedRgb) : null,
  };
}
````


### Physical weave frequency and tileable microtexture — existing appearance strength only

- Original: [`src/engines/visualization/pileSimulationEngine.ts:1–302`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/pileSimulationEngine.ts#L1-L302)
- Blob SHA: `b66219ce5683320260516f4032464435221ef8f4`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import type { PileSimulationConfig, PileTextureStyle } from '../../types';

export const DEFAULT_PILE_SIMULATION: PileSimulationConfig = {
  enabled: false,
  pileType: 'cut_pile',
  pileDirectionDeg: 0,
  detailDensity: 1.0,
  roughness: 0.88,
  sheen: 0.16,
  surfaceVariation: 0.25,
  neutralColorReview: false,
  compareView: 'simulated',
};

export interface PhysicalWeaveMetrics {
  pileType: PileTextureStyle;
  /** Physical micro-weave cycles per meter along X axis (strictly independent of room dimensions). */
  cyclesPerMeterX: number;
  /** Physical micro-weave cycles per meter along Y axis (strictly independent of room dimensions). */
  cyclesPerMeterY: number;
  /** Physical repeat length of a 64x64 micro-tile in meters. */
  microTileSpanM: number;
  grainAmplitude: number;
}

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, val));
}

export function normalizePileSimulationConfig(
  raw?: Partial<PileSimulationConfig> | null,
): PileSimulationConfig {
  const pileType: PileTextureStyle =
    raw?.pileType === 'loop_pile' || raw?.pileType === 'flatweave' ? raw.pileType : 'cut_pile';
  const compareView =
    raw?.compareView === 'clean' || raw?.compareView === 'split' ? raw.compareView : 'simulated';
  return {
    enabled: Boolean(raw?.enabled),
    pileType,
    pileDirectionDeg: clamp(raw?.pileDirectionDeg ?? DEFAULT_PILE_SIMULATION.pileDirectionDeg, 0, 360),
    detailDensity: clamp(raw?.detailDensity ?? DEFAULT_PILE_SIMULATION.detailDensity, 0.4, 2.5),
    roughness: clamp(raw?.roughness ?? DEFAULT_PILE_SIMULATION.roughness, 0.2, 1.0),
    sheen: clamp(raw?.sheen ?? DEFAULT_PILE_SIMULATION.sheen, 0, 1.0),
    surfaceVariation: clamp(raw?.surfaceVariation ?? DEFAULT_PILE_SIMULATION.surfaceVariation, 0, 1.0),
    neutralColorReview: Boolean(raw?.neutralColorReview),
    compareView,
  };
}

/**
 * Computes physical micro-weave density purely from yarn pile style & detailDensity.
 * Intentionally independent of room width/length or viewport size so a 4x3m room
 * and a 12x8m room maintain identical physical tuft scale per meter.
 */
export function computePhysicalWeaveFrequency(
  pileType: PileTextureStyle,
  detailDensity = 1.0,
): PhysicalWeaveMetrics {
  const d = clamp(detailDensity, 0.4, 2.5);
  const baseCyclesPerM =
    pileType === 'loop_pile' ? 112 : pileType === 'flatweave' ? 96 : 140;
  const cyclesPerMeterX = baseCyclesPerM * d;
  const cyclesPerMeterY =
    pileType === 'flatweave' ? baseCyclesPerM * d : pileType === 'loop_pile' ? baseCyclesPerM * d * 0.92 : baseCyclesPerM * d;
  const knotsPerTile = 16;
  const microTileSpanM = knotsPerTile / cyclesPerMeterX;
  const grainAmplitude =
    pileType === 'loop_pile' ? 0.14 : pileType === 'flatweave' ? 0.16 : 0.11;
  return {
    pileType,
    cyclesPerMeterX,
    cyclesPerMeterY,
    microTileSpanM,
    grainAmplitude,
  };
}

export interface TileableWeaveBuffers {
  sizePx: number;
  /** Height [0..255] for WebGL bump maps */
  heightBytes: Uint8Array;
  /** Shading multiplier [0.75..1.25] centered ~1.0 */
  shadeMultipliers: Float32Array;
}

/** Deterministic integer hash for seamless repeating tile textures. */
function tileHash2D(x: number, y: number, period: number, seed: number): number {
  const wx = ((x % period) + period) % period;
  const wy = ((y % period) + period) % period;
  let h = (wx * 374761393 + wy * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

/**
 * Generates deterministic, seamlessly tileable height & shading buffers for
 * Cut Pile, Loop Pile, and Flatweave surfaces.
 */
export function buildPileWeaveTileData(
  config: PileSimulationConfig,
  sizePx = 64,
): TileableWeaveBuffers {
  const s = Math.max(16, Math.min(256, Math.round(sizePx)));
  const heightBytes = new Uint8Array(s * s);
  const shadeMultipliers = new Float32Array(s * s);

  const angleRad = (config.pileDirectionDeg * Math.PI) / 180;
  const dirX = Math.cos(angleRad);
  const dirY = Math.sin(angleRad);
  const variationAmt = config.surfaceVariation;
  const roughnessDamp = 0.55 + (1 - config.roughness) * 0.45;
  const sheenBoost = config.sheen * 0.14 * roughnessDamp;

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

      if (config.pileType === 'cut_pile') {
        // Dense plush random fiber tips with soft directional nap shading
        const tuftGrain = (nFine * 0.55 + nTuft * 0.45 - 0.5);
        const napWave = Math.sin(u * 4 * dirX + v * 4 * dirY) * 0.12;
        hVal = clamp(0.54 + tuftGrain * 0.46 + napWave * 0.18, 0, 1);
        const patchDelta = (nPatch - 0.5) * 0.08 * variationAmt;
        const directionalHighlight = Math.cos(u * 2 * dirX + v * 2 * dirY) * sheenBoost;
        shade = 1.0 + tuftGrain * (0.09 + variationAmt * 0.08) + patchDelta + directionalHighlight;
      } else if (config.pileType === 'loop_pile') {
        // Distinct rounded boucle ribs along weft & warp pitch
        const ribFreq = 8;
        const warpSin = Math.sin(u * ribFreq);
        const weftSin = Math.sin(v * ribFreq);
        const dome = Math.max(0, 0.5 + 0.35 * warpSin + 0.25 * weftSin);
        const microJitter = (nFine - 0.5) * 0.16;
        hVal = clamp(0.28 + dome * 0.65 + microJitter, 0, 1);
        const creviceShadow = (dome - 0.52) * (0.20 + variationAmt * 0.06);
        const loopHighlight = dome > 0.72 ? sheenBoost * 0.65 : 0;
        shade = 1.0 + creviceShadow + (nPatch - 0.5) * 0.05 * variationAmt + loopHighlight;
      } else {
        // Flatweave: crisp alternating basketweave / kilim warp-weft interlock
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
        hVal = clamp(0.24 + threadCurve * 0.68 + fiberNoise, 0, 1);
        const weaveContrast = (threadCurve - 0.5) * (0.22 + (1 - config.roughness) * 0.06);
        shade = 1.0 + weaveContrast + (nTuft - 0.5) * 0.04 * variationAmt;
      }

      heightBytes[idx] = Math.round(hVal * 255);
      shadeMultipliers[idx] = clamp(shade, 0.72, 1.28);
    }
  }

  return { sizePx: s, heightBytes, shadeMultipliers };
}

/** Browser helper creating a grayscale bump canvas for Three.js CanvasTexture. */
export function createPileBumpCanvas(
  config: PileSimulationConfig,
  sizePx = 64,
): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const { sizePx: s, heightBytes } = buildPileWeaveTileData(config, sizePx);
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const img = ctx.createImageData(s, s);
  for (let i = 0; i < heightBytes.length; i++) {
    const v = heightBytes[i];
    const p = i * 4;
    img.data[p] = v;
    img.data[p + 1] = v;
    img.data[p + 2] = v;
    img.data[p + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

/**
 * Applies physical-scale pile micro-texture + directional velvet sheen + natural yarn variation
 * directly onto a rendered flat world floor canvas BEFORE perspective homography warp.
 * Uses pxPerM strictly from worldMeters so grain size per physical meter never stretches with room size.
 */
export function applyPileSimulationToFloorCanvas(
  ctx: CanvasRenderingContext2D,
  widthPx: number,
  heightPx: number,
  worldWidthM: number,
  worldLengthM: number,
  rawConfig?: PileSimulationConfig | null,
): void {
  const config = normalizePileSimulationConfig(rawConfig);
  if (!config.enabled || config.compareView === 'clean') return;
  if (typeof document === 'undefined') return;
  if (widthPx < 4 || heightPx < 4 || worldWidthM <= 0 || worldLengthM <= 0) return;

  const metrics = computePhysicalWeaveFrequency(config.pileType, config.detailDensity);
  const pxPerMeterX = widthPx / worldWidthM;
  const pxPerMeterY = heightPx / worldLengthM;

  // Tile span in pixels for metrics.microTileSpanM (clamp safely while preserving physical repeat via transform scale)
  const targetTileW = Math.max(8, metrics.microTileSpanM * pxPerMeterX);
  const targetTileH = Math.max(8, metrics.microTileSpanM * pxPerMeterY);

  const tileData = buildPileWeaveTileData(config, 64);
  const tileCanvas = document.createElement('canvas');
  tileCanvas.width = tileData.sizePx;
  tileCanvas.height = tileData.sizePx;
  const tCtx = tileCanvas.getContext('2d');
  if (!tCtx) return;

  const imgData = tCtx.createImageData(tileData.sizePx, tileData.sizePx);
  // Encode shading multiplier centered around mid-gray (128) for neutral soft-light / overlay
  for (let i = 0; i < tileData.shadeMultipliers.length; i++) {
    const mult = tileData.shadeMultipliers[i];
    const g = clamp(Math.round(128 + (mult - 1) * 210), 20, 235);
    const p = i * 4;
    imgData.data[p] = g;
    imgData.data[p + 1] = g;
    imgData.data[p + 2] = g;
    imgData.data[p + 3] = 255;
  }
  tCtx.putImageData(imgData, 0, 0);

  const pattern = ctx.createPattern(tileCanvas, 'repeat');
  if (!pattern) return;

  if (typeof pattern.setTransform === 'function' && typeof DOMMatrix !== 'undefined') {
    const sx = targetTileW / tileData.sizePx;
    const sy = targetTileH / tileData.sizePx;
    const m = new DOMMatrix().rotate(config.pileDirectionDeg).scale(sx, sy);
    pattern.setTransform(m);
  }

  const snapshot = document.createElement('canvas');
  snapshot.width = widthPx;
  snapshot.height = heightPx;
  const sCtx = snapshot.getContext('2d');
  if (!sCtx) return;
  sCtx.drawImage(ctx.canvas, 0, 0);

  ctx.save();
  // Neutral color review slightly dampens dramatic contrast while preserving micro-grain
  const baseStrength = config.neutralColorReview ? 0.24 : 0.42 + config.surfaceVariation * 0.24;
  ctx.globalAlpha = clamp(baseStrength, 0.15, 0.72);
  ctx.fillStyle = pattern;
  ctx.globalCompositeOperation = 'soft-light';
  ctx.fillRect(0, 0, widthPx, heightPx);

  // Restore original alpha mask so transparent borders around area rugs remain transparent
  ctx.globalCompositeOperation = 'destination-in';
  ctx.globalAlpha = 1;
  ctx.drawImage(snapshot, 0, 0, widthPx, heightPx);

  // Add subtle directional velvet sheen gradient across room when sheen > 0 and not strictly flat neutral
  if (config.sheen > 0.04 && !config.neutralColorReview) {
    const angleRad = (config.pileDirectionDeg * Math.PI) / 180;
    const cx = widthPx * 0.5;
    const cy = heightPx * 0.5;
    const radius = Math.hypot(widthPx, heightPx) * 0.5;
    const gx = Math.cos(angleRad) * radius;
    const gy = Math.sin(angleRad) * radius;
    const grad = ctx.createLinearGradient(cx - gx, cy - gy, cx + gx, cy + gy);
    const sheenAlpha = clamp(config.sheen * (1.1 - config.roughness * 0.55) * 0.16, 0, 0.2);
    grad.addColorStop(0, `rgba(255,255,255,${sheenAlpha.toFixed(3)})`);
    grad.addColorStop(0.55, 'rgba(255,255,255,0)');
    grad.addColorStop(1, `rgba(15,23,42,${(sheenAlpha * 0.65).toFixed(3)})`);
    ctx.globalCompositeOperation = 'source-atop';
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, widthPx, heightPx);
  }

  ctx.restore();
}

export function getPileSimulationDisclaimer(locale: 'ar' | 'en' | 'tr' = 'ar'): string {
  if (locale === 'en') {
    return 'Digital surface & lighting preview only — final yarn luster and dye shade require an approved physical factory sample.';
  }
  if (locale === 'tr') {
    return 'Yalnızca dijital doku ve ışık önizlemesidir — nihai iplik parlaklığı ve renk tonu için fabrika numunesi esas alınır.';
  }
  return 'محاكاة رقمية للوبرة والإضاءة لأغراض المعاينة فقط — ليست بديلاً عن عينة الخيط المعتمدة من المصنع.';
}
````


### Reference for texture preprocessing only (original TSX file) — applyContrastAndSharpen

- Original: [`src/components/gallery/RollGalleryCanvas3D.tsx:590–638`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/components/gallery/RollGalleryCanvas3D.tsx#L590-L638)
- Blob SHA: `dd81694d7076a771edcf29cf4672a36bd0912c39`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function applyContrastAndSharpen(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  contrast: number,
  sharpness: number,
): void {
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
````


### Reference for texture preprocessing only (original TSX file) — buildProcessedRollCanvas

- Original: [`src/components/gallery/RollGalleryCanvas3D.tsx:640–687`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/components/gallery/RollGalleryCanvas3D.tsx#L640-L687)
- Blob SHA: `dd81694d7076a771edcf29cf4672a36bd0912c39`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function buildProcessedRollCanvas(
  img: HTMLImageElement | null,
  roll: RollGalleryItem,
  targetMaxDim: number,
  contrast: number,
  preserveOriginalColor: boolean,
): HTMLCanvasElement {
  const crop = normalizeCropRect(roll.cropRect);
  const srcW = img ? Math.max(16, Math.round(crop.width * img.naturalWidth)) : 512;
  const srcH = img ? Math.max(16, Math.round(crop.height * img.naturalHeight)) : 512;
  const rot90 = roll.orientationDeg === 90 || roll.orientationDeg === 270;
  const scale = Math.min(1, targetMaxDim / Math.max(srcW, srcH));
  const dw = Math.max(32, Math.round(srcW * scale));
  const dh = Math.max(32, Math.round(srcH * scale));

  const outW = rot90 ? dh : dw;
  const outH = rot90 ? dw : dh;
  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (!img) {
    ctx.fillStyle = '#4c463d';
    ctx.fillRect(0, 0, outW, outH);
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, outW - 8, outH - 8);
    return canvas;
  }

  const sx = Math.round(crop.x * img.naturalWidth);
  const sy = Math.round(crop.y * img.naturalHeight);
  ctx.save();
  ctx.translate(outW / 2, outH / 2);
  ctx.rotate((roll.orientationDeg * Math.PI) / 180);
  ctx.drawImage(img, sx, sy, srcW, srcH, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();

  if (!preserveOriginalColor) {
    applyContrastAndSharpen(ctx, outW, outH, contrast, roll.detailSharpness ?? 0);
  }
  return canvas;
}
````



## 4. إسقاط الغرف والقاعة والشرائح

الهدف يستعمل Homography ومساحة مستطيلة وشرائح 0/90، ثم يملأها من الرول الحقيقي. اعتمد حساب المنظور ودقة التكرار وحماية المضلعات فقط؛ لا تستورد عناصر الأثاث أو L-shape أو نظام قطع تجاري أو تكاليف أو وصلات متعددة الرولات. `drawPerspectiveLayerSingle` في ROKA يحتوي فروعاً إضافية للأنواع والملمس، خذ فقط الفرع الموافق. لا تتجاهل حدود طول الرول، ولا تجعل التكرار يغطي مساحة أعلنت computeRoomStrips أنها غير مغطاة. عند توزيع القطع احتفظ بمستطيل العائق الموجود. لا تكرر المخطط بحساب مالي.


### Projective map, inverse map, validation, viewport coordinate conversion (before prop-only functions)

- Original: [`src/engines/visualization/homography.ts:1–544`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/homography.ts#L1-L544)
- Blob SHA: `c0a697dcb446e85e3d4df2a2700fef1c8e339f42`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import { Point2D } from '../../types';

export type Matrix3x3 = [
  number, number, number,
  number, number, number,
  number, number, number,
];

/**
 * Solves an 8x8 linear system (Gaussian elimination with partial pivoting)
 * to obtain the projective homography H mapping 4 source points to 4 destination points.
 */
export function computeHomography(
  src: [Point2D, Point2D, Point2D, Point2D],
  dst: [Point2D, Point2D, Point2D, Point2D],
): Matrix3x3 | null {
  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i++) {
    const { x: xs, y: ys } = src[i];
    const { x: xd, y: yd } = dst[i];
    A.push([xs, ys, 1, 0, 0, 0, -xd * xs, -xd * ys]);
    b.push(xd);
    A.push([0, 0, 0, xs, ys, 1, -yd * xs, -yd * ys]);
    b.push(yd);
  }

  const n = 8;
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(A[row][col]) > Math.abs(A[pivot][col])) {
        pivot = row;
      }
    }
    if (Math.abs(A[pivot][col]) < 1e-10) return null;

    if (pivot !== col) {
      [A[col], A[pivot]] = [A[pivot], A[col]];
      [b[col], b[pivot]] = [b[pivot], b[col]];
    }

    const pivotVal = A[col][col];
    for (let row = col + 1; row < n; row++) {
      const factor = A[row][col] / pivotVal;
      for (let k = col; k < n; k++) {
        A[row][k] -= factor * A[col][k];
      }
      b[row] -= factor * b[col];
    }
  }

  const h = new Array<number>(8).fill(0);
  for (let row = n - 1; row >= 0; row--) {
    let sum = b[row];
    for (let k = row + 1; k < n; k++) {
      sum -= A[row][k] * h[k];
    }
    h[row] = sum / A[row][row];
  }

  return [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1];
}

export function applyHomography(H: Matrix3x3, p: Point2D): Point2D {
  const denom = H[6] * p.x + H[7] * p.y + H[8];
  if (Math.abs(denom) < 1e-9) return { x: 0, y: 0 };
  return {
    x: (H[0] * p.x + H[1] * p.y + H[2]) / denom,
    y: (H[3] * p.x + H[4] * p.y + H[5]) / denom,
  };
}

/** Computes the exact inverse of a 3x3 projective homography matrix. */
export function invertHomography(H: Matrix3x3): Matrix3x3 | null {
  const [a, b, c, d, e, f, g, h, i] = H;
  const A = e * i - f * h;
  const B = -(d * i - f * g);
  const C = d * h - e * g;
  const D = -(b * i - c * h);
  const E = a * i - c * g;
  const F = -(a * h - b * g);
  const G = b * f - c * e;
  const Hc = -(a * f - c * d);
  const I = a * e - b * d;
  const det = a * A + b * B + c * C;
  if (Math.abs(det) < 1e-12) return null;
  const invDet = 1 / det;
  return [
    A * invDet, D * invDet, G * invDet,
    B * invDet, E * invDet, Hc * invDet,
    C * invDet, F * invDet, I * invDet,
  ];
}

export interface ExpandedUvBounds {
  uMin: number;
  uMax: number;
  vMin: number;
  vMax: number;
}

/**
 * Computes normalized UV bounds [uMin..uMax, vMin..vMax] extending past [0, 1]
 * so a repeating wall-to-wall floor texture covers 100% of floorPoly while
 * avoiding projective horizon singularities (H[6]*x + H[7]*y + H[8] <= 0.12).
 */
export function computeExpandedUvBounds(
  H: Matrix3x3,
  poly: Point2D[],
  texW: number,
  texH: number,
  maxExpand = 3.0,
): ExpandedUvBounds {
  const fallback: ExpandedUvBounds = { uMin: 0, uMax: 1, vMin: 0, vMax: 1 };
  const Hinv = invertHomography(H);
  if (!Hinv || poly.length < 3 || texW <= 0 || texH <= 0) return fallback;

  let uMin = 0;
  let uMax = 1;
  let vMin = 0;
  let vMax = 1;

  for (const pt of poly) {
    const denom = Hinv[6] * pt.x + Hinv[7] * pt.y + Hinv[8];
    if (Math.abs(denom) < 1e-6) continue;
    const sx = (Hinv[0] * pt.x + Hinv[1] * pt.y + Hinv[2]) / denom;
    const sy = (Hinv[3] * pt.x + Hinv[4] * pt.y + Hinv[5]) / denom;
    const u = sx / texW;
    const v = sy / texH;
    if (!Number.isFinite(u) || !Number.isFinite(v)) continue;
    if (u < uMin) uMin = u;
    if (u > uMax) uMax = u;
    if (v < vMin) vMin = v;
    if (v > vMax) vMax = v;
  }

  // Clamp expansion so pathological polygons can never hang triangle rasterization
  uMin = Math.max(-maxExpand, uMin - 0.08);
  uMax = Math.min(1 + maxExpand, uMax + 0.08);
  vMin = Math.max(-maxExpand, vMin - 0.05);
  vMax = Math.min(1 + maxExpand, vMax + 0.08);

  // Pull vMin toward 0 until the forward homography stays safely in front of the horizon
  const minW = 0.14;
  const checkCornersSafe = (u0: number, u1: number, v0: number, v1: number) => {
    const corners: [number, number][] = [
      [u0, v0],
      [u1, v0],
      [u0, v1],
      [u1, v1],
    ];
    for (const [uc, vc] of corners) {
      const w = H[6] * (uc * texW) + H[7] * (vc * texH) + H[8];
      if (w < minW) return false;
    }
    return true;
  };

  let guard = 0;
  while (vMin < 0 && !checkCornersSafe(uMin, uMax, vMin, vMax) && guard < 40) {
    vMin = vMin * 0.72;
    if (Math.abs(vMin) < 0.02) vMin = 0;
    guard++;
  }
  guard = 0;
  while (uMin < 0 && !checkCornersSafe(uMin, uMax, vMin, vMax) && guard < 30) {
    uMin = uMin * 0.78;
    if (Math.abs(uMin) < 0.02) uMin = 0;
    guard++;
  }
  guard = 0;
  while (uMax > 1 && !checkCornersSafe(uMin, uMax, vMin, vMax) && guard < 30) {
    uMax = 1 + (uMax - 1) * 0.78;
    if (Math.abs(uMax - 1) < 0.02) uMax = 1;
    guard++;
  }

  return { uMin, uMax, vMin, vMax };
}

/** Finds the closest edge segment of a closed polygon to a scene point. */
export function findClosestPolygonEdge(
  poly: Point2D[],
  pt: Point2D,
): { edgeIndex: number; point: Point2D; distance: number } {
  let bestIdx = 0;
  let bestDist = Infinity;
  let bestPt: Point2D = { ...pt };

  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const vx = b.x - a.x;
    const vy = b.y - a.y;
    const lenSq = vx * vx + vy * vy || 1;
    const t = Math.max(0.05, Math.min(0.95, ((pt.x - a.x) * vx + (pt.y - a.y) * vy) / lenSq));
    const proj = { x: a.x + vx * t, y: a.y + vy * t };
    const dist = Math.hypot(pt.x - proj.x, pt.y - proj.y);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
      bestPt = { x: Math.round(proj.x), y: Math.round(proj.y) };
    }
  }
  return { edgeIndex: bestIdx, point: bestPt, distance: bestDist };
}

/** Inserts a new vertex on the closest edge segment of a closed polygon. */
export function insertPointOnClosestEdge(poly: Point2D[], pt: Point2D): Point2D[] {
  if (poly.length < 2) return [...poly, { x: Math.round(pt.x), y: Math.round(pt.y) }];
  const { edgeIndex } = findClosestPolygonEdge(poly, pt);
  const next = [...poly];
  next.splice(edgeIndex + 1, 0, { x: Math.round(pt.x), y: Math.round(pt.y) });
  return next;
}

export function polygonSignedArea(poly: Point2D[]): number {
  if (poly.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    sum += a.x * b.y - b.x * a.y;
  }
  return sum / 2;
}

function orient2D(a: Point2D, b: Point2D, c: Point2D): number {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

function onSegment(a: Point2D, b: Point2D, p: Point2D, eps = 1e-6): boolean {
  return (
    p.x >= Math.min(a.x, b.x) - eps &&
    p.x <= Math.max(a.x, b.x) + eps &&
    p.y >= Math.min(a.y, b.y) - eps &&
    p.y <= Math.max(a.y, b.y) + eps
  );
}

/** Returns true if closed segments AB and CD intersect (including collinear overlap). */
export function segmentsIntersect(a: Point2D, b: Point2D, c: Point2D, d: Point2D): boolean {
  const o1 = orient2D(a, b, c);
  const o2 = orient2D(a, b, d);
  const o3 = orient2D(c, d, a);
  const o4 = orient2D(c, d, b);

  if (((o1 > 1e-6 && o2 < -1e-6) || (o1 < -1e-6 && o2 > 1e-6)) &&
      ((o3 > 1e-6 && o4 < -1e-6) || (o3 < -1e-6 && o4 > 1e-6))) {
    return true;
  }

  if (Math.abs(o1) <= 1e-6 && onSegment(a, b, c)) return true;
  if (Math.abs(o2) <= 1e-6 && onSegment(a, b, d)) return true;
  if (Math.abs(o3) <= 1e-6 && onSegment(c, d, a)) return true;
  if (Math.abs(o4) <= 1e-6 && onSegment(c, d, b)) return true;
  return false;
}

/**
 * Checks whether a polygon is geometrically valid and non-self-intersecting.
 * Concave simple polygons (such as L-shape rooms) ARE permitted, whereas
 * duplicate/collapsed vertices, zero-area polygons, and edge crossings are rejected.
 */
export function isSimplePolygon(poly: Point2D[], minArea = 200, minEdgeLen = 4): boolean {
  if (!Array.isArray(poly) || poly.length < 3) return false;
  for (const pt of poly) {
    if (!pt || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) return false;
  }
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    if (Math.hypot(b.x - a.x, b.y - a.y) < minEdgeLen) return false;
  }
  if (Math.abs(polygonSignedArea(poly)) <= minArea) return false;

  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    for (let j = i + 2; j < n; j++) {
      // Skip shared endpoint between edge 0 and edge n-1
      if (i === 0 && j === n - 1) continue;
      const c = poly[j];
      const d = poly[(j + 1) % n];
      if (segmentsIntersect(a, b, c, d)) return false;
    }
  }
  return true;
}

const UNIT_QUAD_SRC: [Point2D, Point2D, Point2D, Point2D] = [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
];

/**
 * Validates a 4-point perspective quad:
 * - Finite coordinates & minimum edge length >= 8 px
 * - Strictly convex with no collinear triplets
 * - Meaningful non-degenerate area (>= 500 px²)
 * - Non-self-intersecting, invertible homography, and safe horizon denominators
 */
export function isValidQuad(quad: Point2D[]): boolean {
  if (!Array.isArray(quad) || quad.length !== 4) return false;
  for (const pt of quad) {
    if (!pt || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) return false;
  }
  for (let i = 0; i < 4; i++) {
    const a = quad[i];
    const b = quad[(i + 1) % 4];
    if (Math.hypot(b.x - a.x, b.y - a.y) < 8) return false;
  }
  if (Math.abs(polygonSignedArea(quad)) < 500) return false;

  let sign = 0;
  for (let i = 0; i < 4; i++) {
    const a = quad[i];
    const b = quad[(i + 1) % 4];
    const c = quad[(i + 2) % 4];
    const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);
    if (Math.abs(cross) < 1e-1) return false;
    const s = Math.sign(cross);
    if (sign === 0) sign = s;
    else if (s !== sign) return false;
  }

  // Verify non-singular projective homography and no horizon inversion across unit quad corners
  const H = computeHomography(UNIT_QUAD_SRC, [quad[0], quad[1], quad[2], quad[3]]);
  if (!H) return false;
  const Hinv = invertHomography(H);
  if (!Hinv) return false;
  for (const uc of UNIT_QUAD_SRC) {
    const denom = H[6] * uc.x + H[7] * uc.y + H[8];
    if (!Number.isFinite(denom) || denom < 0.05) return false;
  }
  return true;
}

/** Ensures a polygon has >= 3 distinct vertices, meaningful area, and zero self-intersections. */
export function isValidPolygon(poly: Point2D[]): boolean {
  return isSimplePolygon(poly, 200, 4);
}

/**
 * Exact viewport-to-scene transform accounting for contain/cover aspect ratio,
 * zoom, pan, and device/CSS sizing — completely independent of RTL direction.
 */
export interface ViewportTransform {
  canvasCssW: number;
  canvasCssH: number;
  sceneW: number;
  sceneH: number;
  zoom: number;
  panX: number;
  panY: number;
}

export function getFitScale(vt: ViewportTransform): number {
  return Math.min(vt.canvasCssW / vt.sceneW, vt.canvasCssH / vt.sceneH);
}

export function screenToScene(screenX: number, screenY: number, vt: ViewportTransform): Point2D {
  const baseScale = getFitScale(vt);
  const totalScale = baseScale * vt.zoom;
  const cx = vt.canvasCssW / 2;
  const cy = vt.canvasCssH / 2;
  return {
    x: (screenX - cx - vt.panX) / totalScale + vt.sceneW / 2,
    y: (screenY - cy - vt.panY) / totalScale + vt.sceneH / 2,
  };
}

export function sceneToScreen(sceneX: number, sceneY: number, vt: ViewportTransform): Point2D {
  const baseScale = getFitScale(vt);
  const totalScale = baseScale * vt.zoom;
  const cx = vt.canvasCssW / 2;
  const cy = vt.canvasCssH / 2;
  return {
    x: (sceneX - vt.sceneW / 2) * totalScale + cx + vt.panX,
    y: (sceneY - vt.sceneH / 2) * totalScale + cy + vt.panY,
  };
}

export function isPointInPolygon(pt: Point2D, poly: Point2D[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    const intersect =
      yi > pt.y !== yj > pt.y &&
      pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export type PerspectiveQuad = [Point2D, Point2D, Point2D, Point2D];

export interface PerspectiveHandle {
  index: number; // 0..3 corners (TL, TR, BR, BL), 4..7 edge midpoints (Top, Right, Bottom, Left)
  kind: 'corner' | 'edge';
  point: Point2D;
}

const QUAD_EDGE_PAIRS: Record<number, [number, number]> = {
  4: [0, 1], // Top edge
  5: [1, 2], // Right edge
  6: [2, 3], // Bottom edge
  7: [3, 0], // Left edge
};

/**
 * Returns the 8 perspective control handles derived from the 4-corner quad:
 * - Indices 0..3: the 4 corners (TL, TR, BR, BL)
 * - Indices 4..7: the 4 edge midpoints (Top, Right, Bottom, Left)
 */
export function getPerspectiveHandles(quad: PerspectiveQuad): PerspectiveHandle[] {
  const corners: PerspectiveHandle[] = quad.map((pt, index) => ({
    index,
    kind: 'corner',
    point: { x: pt.x, y: pt.y },
  }));

  const midpoints: PerspectiveHandle[] = [4, 5, 6, 7].map((index) => {
    const [a, b] = QUAD_EDGE_PAIRS[index];
    return {
      index,
      kind: 'edge',
      point: {
        x: (quad[a].x + quad[b].x) / 2,
        y: (quad[a].y + quad[b].y) / 2,
      },
    };
  });

  return [...corners, ...midpoints];
}

/** Clamps a handle marker slightly inside the scene canvas so off-edge handles stay visible & draggable. */
export function clampHandlePoint(
  pt: Point2D,
  sceneW: number,
  sceneH: number,
  margin = 16,
): Point2D {
  return {
    x: Math.max(margin, Math.min(sceneW - margin, pt.x)),
    y: Math.max(margin, Math.min(sceneH - margin, pt.y)),
  };
}

/** Hit-tests all 8 perspective handles, giving slight priority to corners on overlap. */
export function hitTestPerspectiveHandle(
  quad: PerspectiveQuad,
  pt: Point2D,
  hitRadius: number,
  visibleBounds?: { sceneW: number; sceneH: number; margin?: number },
): number {
  const handles = getPerspectiveHandles(quad);
  let bestIdx = -1;
  let bestScore = Infinity;
  for (const h of handles) {
    const target = visibleBounds
      ? clampHandlePoint(h.point, visibleBounds.sceneW, visibleBounds.sceneH, visibleBounds.margin ?? 16)
      : h.point;
    const d = Math.hypot(target.x - pt.x, target.y - pt.y);
    if (d <= hitRadius) {
      const score = h.kind === 'corner' ? d - 2 : d;
      if (score < bestScore) {
        bestScore = score;
        bestIdx = h.index;
      }
    }
  }
  return bestIdx;
}

/**
 * Applies a drag delta from startQuad for any of the 8 perspective handles:
 * - 0..3 moves the single corner
 * - 4..7 translates both endpoints of that edge together
 */
export function applyPerspectiveHandleDrag(
  startQuad: PerspectiveQuad,
  handleIndex: number,
  dx: number,
  dy: number,
  bounds: { minX?: number; maxX: number; minY?: number; maxY: number },
): PerspectiveQuad {
  const minX = bounds.minX ?? -220;
  const minY = bounds.minY ?? 80;
  const clamp = (p: Point2D): Point2D => ({
    x: Math.round(Math.max(minX, Math.min(bounds.maxX, p.x))),
    y: Math.round(Math.max(minY, Math.min(bounds.maxY, p.y))),
  });

  const next: PerspectiveQuad = [
    { ...startQuad[0] },
    { ...startQuad[1] },
    { ...startQuad[2] },
    { ...startQuad[3] },
  ];

  if (handleIndex >= 0 && handleIndex <= 3) {
    next[handleIndex] = clamp({
      x: startQuad[handleIndex].x + dx,
      y: startQuad[handleIndex].y + dy,
    });
    return next;
  }

  const pair = QUAD_EDGE_PAIRS[handleIndex];
  if (pair) {
    const [a, b] = pair;
    next[a] = clamp({ x: startQuad[a].x + dx, y: startQuad[a].y + dy });
    next[b] = clamp({ x: startQuad[b].x + dx, y: startQuad[b].y + dy });
  }
  return next;
}

/**
 * Applies a handle drag and validates the resulting quad with `isValidQuad`.
 * If invalid (concave, collinear, self-intersecting, or degenerate), returns `startQuad` with `valid: false`.
 */
export function applyValidatedPerspectiveHandleDrag(
  startQuad: PerspectiveQuad,
  handleIndex: number,
  dx: number,
  dy: number,
  bounds: { minX?: number; maxX: number; minY?: number; maxY: number },
): { quad: PerspectiveQuad; valid: boolean } {
  const candidate = applyPerspectiveHandleDrag(startQuad, handleIndex, dx, dy, bounds);
  if (!isValidQuad(candidate)) {
    return { quad: startQuad, valid: false };
  }
  return { quad: candidate, valid: true };
}

/** Normalizes any angle in degrees into (-180, 180]. */
````


### resolveLayerRepeatMeters

- Original: [`src/engines/visualization/floorRenderer.ts:47–64`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/floorRenderer.ts#L47-L64)
- Blob SHA: `7911ee9dcc4d515b07f8927f5864e39505991e84`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function resolveLayerRepeatMeters(layer: MaterialLayerConfig): {
  repeatWidthM: number;
  repeatLengthM: number;
} {
  const fallbackLenM = Math.max(0.1, layer.tileSizeM);
  const fallbackWidM = Math.max(0.1, layer.tileWidthM ?? fallbackLenM);
  const repeatLengthM =
    layer.repeatLengthCm && layer.repeatLengthCm > 0
      ? Math.max(0.1, layer.repeatLengthCm / 100)
      : fallbackLenM;
  const repeatWidthM =
    layer.repeatWidthCm && layer.repeatWidthCm > 0
      ? Math.max(0.1, layer.repeatWidthCm / 100)
      : layer.tileWidthM && layer.tileWidthM > 0
        ? fallbackWidM
        : repeatLengthM;
  return { repeatWidthM, repeatLengthM };
}
````


### FlatTextureSurface

- Original: [`src/engines/visualization/floorRenderer.ts:66–72`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/floorRenderer.ts#L66-L72)
- Blob SHA: `7911ee9dcc4d515b07f8927f5864e39505991e84`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
interface FlatTextureSurface {
  canvas: HTMLCanvasElement;
  originX: number;
  originY: number;
  worldWidth: number;
  worldHeight: number;
}
````


### buildFlatTextureCanvas

- Original: [`src/engines/visualization/floorRenderer.ts:79–285`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/floorRenderer.ts#L79-L285)
- Blob SHA: `7911ee9dcc4d515b07f8927f5864e39505991e84`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function buildFlatTextureCanvas(
  texImg: HTMLImageElement | null,
  layer: MaterialLayerConfig,
  roomLengthM: number,
  roomWidthM: number,
  uvBounds: { uMin: number; uMax: number; vMin: number; vMax: number } = { uMin: 0, uMax: 1, vMin: 0, vMax: 1 },
): FlatTextureSurface | null {
  if (layer.layingMode === 'blank') return null;

  const baseW = 1024;
  const baseH = 1024;
  const originX = uvBounds.uMin * baseW;
  const originY = uvBounds.vMin * baseH;
  const worldWidth = Math.max(baseW, (uvBounds.uMax - uvBounds.uMin) * baseW);
  const worldHeight = Math.max(baseH, (uvBounds.vMax - uvBounds.vMin) * baseH);

  // Cap offscreen backing size for GPU/memory safety while keeping crisp resolution
  const resScale = Math.min(1, 2048 / Math.max(worldWidth, worldHeight));
  const canvasW = Math.max(64, Math.round(worldWidth * resScale));
  const canvasH = Math.max(64, Math.round(worldHeight * resScale));

  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.save();
  ctx.scale(resScale, resScale);
  ctx.translate(-originX, -originY);

  if (!texImg) {
    // Graceful fallback woven pattern if texture is still loading
    ctx.fillStyle = '#0F4C3A';
    ctx.fillRect(originX, originY, worldWidth, worldHeight);
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.35)';
    ctx.lineWidth = 4;
    const startGrid = Math.floor(originX / 64) * 64;
    for (let x = startGrid; x < originX + worldWidth; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, originY);
      ctx.lineTo(x, originY + worldHeight);
      ctx.stroke();
    }
    ctx.restore();
    return { canvas, originX, originY, worldWidth, worldHeight };
  }

  const { repeatWidthM, repeatLengthM } = resolveLayerRepeatMeters(layer);
  const pxPerM_X = baseW / Math.max(0.5, roomWidthM);
  const pxPerM_Y = baseH / Math.max(0.5, roomLengthM);
  // Strict physical sizing — NEVER snap repeats to integers
  const tileW = Math.max(10, pxPerM_X * repeatWidthM);
  const tileH = Math.max(10, pxPerM_Y * repeatLengthM);

  const patCanvas = document.createElement('canvas');
  patCanvas.width = Math.max(8, Math.round(tileW));
  patCanvas.height = Math.max(8, Math.round(tileH));
  const pCtx = patCanvas.getContext('2d');
  if (!pCtx) {
    ctx.restore();
    return null;
  }
  pCtx.drawImage(texImg, 0, 0, patCanvas.width, patCanvas.height);

  const pattern = ctx.createPattern(patCanvas, 'repeat');
  if (!pattern) {
    ctx.restore();
    return null;
  }

  ctx.save();
  if (layer.layingMode === 'center_rug') {
    const m = Math.max(0.05, Math.min(0.32, layer.rugMarginRatio));
    const rw = layer.rugWidthM && layer.rugWidthM > 0
      ? Math.min(baseW * 0.94, Math.max(baseW * 0.2, pxPerM_X * layer.rugWidthM))
      : baseW * (1 - m * 2);
    const rh = layer.rugLengthM && layer.rugLengthM > 0
      ? Math.min(baseH * 0.94, Math.max(baseH * 0.2, pxPerM_Y * layer.rugLengthM))
      : baseH * (1 - m * 2);
    const rx = (baseW - rw) / 2;
    const ry = (baseH - rh) / 2;
    const rugShape = layer.rugShape ?? 'rect';

    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath();
    if (rugShape === 'round') {
      const r = Math.min(rw, rh) / 2;
      ctx.arc(baseW / 2, baseH / 2, r, 0, Math.PI * 2);
    } else if (rugShape === 'oval') {
      ctx.ellipse(baseW / 2, baseH / 2, rw / 2, rh / 2, 0, 0, Math.PI * 2);
    } else {
      ctx.rect(rx, ry, rw, rh);
    }
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.clip();
  }

  const effectiveRot =
    layer.layingMode === 'mosque_rows'
      ? layer.rotationDeg + (layer.qiblaAngleDeg ?? 0)
      : layer.rotationDeg;

  // Keep pattern phase anchored cleanly to room top-left when unrotated/unshifted,
  // rotating around room center so expanding floorPoly never shifts pattern inside perspectiveQuad.
  ctx.translate(baseW / 2 + layer.offsetX * 2, baseH / 2 + layer.offsetY * 2);
  ctx.rotate((effectiveRot * Math.PI) / 180);
  if (layer.skewX !== 0) {
    ctx.transform(1, 0, layer.skewX, 1, 0, 0);
  }
  ctx.translate(-baseW / 2, -baseH / 2);

  const diagPad = Math.max(worldWidth, worldHeight) * 0.75;
  const fillMinX = Math.floor((originX - diagPad) / tileW) * tileW;
  const fillMinY = Math.floor((originY - diagPad) / tileH) * tileH;
  const fillMaxX = originX + worldWidth + diagPad;
  const fillMaxY = originY + worldHeight + diagPad;

  if (layer.layingMode === 'tiles_grid') {
    const tPat = layer.tilePattern ?? 'quarter_turn';
    let rowIdx = Math.round(fillMinY / tileH);
    for (let y = fillMinY; y < fillMaxY; y += tileH) {
      let colIdx = Math.round(fillMinX / tileW);
      const rowShift = tPat === 'brick' || tPat === 'ashlar' ? (Math.abs(rowIdx) % 2 === 1 ? tileW * 0.5 : 0) : 0;
      for (let x = fillMinX - tileW; x < fillMaxX; x += tileW) {
        const dx = x + rowShift;
        ctx.save();
        ctx.translate(dx + tileW / 2, y + tileH / 2);
        if (tPat === 'quarter_turn' && Math.abs(rowIdx + colIdx) % 2 === 1) {
          ctx.rotate(Math.PI / 2);
        } else if (tPat === 'herringbone') {
          ctx.rotate(Math.abs(rowIdx + colIdx) % 2 === 0 ? Math.PI / 4 : -Math.PI / 4);
        }
        ctx.drawImage(patCanvas, -tileW / 2, -tileH / 2, tileW, tileH);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.34)';
        ctx.lineWidth = 2;
        ctx.strokeRect(-tileW / 2, -tileH / 2, tileW, tileH);
        ctx.restore();
        colIdx += 1;
      }
      rowIdx += 1;
    }
  } else {
    ctx.fillStyle = pattern;
    ctx.fillRect(fillMinX, fillMinY, fillMaxX - fillMinX, fillMaxY - fillMinY);
  }

  // Authentic mosque prayer rows respecting physical row width (1.20/1.25/1.30m) & qibla angle
  if (layer.layingMode === 'mosque_rows') {
    const rowW = Math.max(0.9, Math.min(2, layer.mosqueRowWidthM ?? 1.25));
    const rowStep = pxPerM_Y * rowW;
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.78)';
    ctx.lineWidth = 4;
    const startR = Math.floor(fillMinY / rowStep);
    const endR = Math.ceil(fillMaxY / rowStep);
    for (let r = startR; r <= endR; r++) {
      const y = r * rowStep;
      ctx.beginPath();
      ctx.moveTo(fillMinX, y);
      ctx.lineTo(fillMaxX, y);
      ctx.stroke();
    }
  }
  ctx.restore();

  if (layer.layingMode === 'center_rug') {
    const m = Math.max(0.05, Math.min(0.32, layer.rugMarginRatio));
    const rw = layer.rugWidthM && layer.rugWidthM > 0
      ? Math.min(baseW * 0.94, Math.max(baseW * 0.2, pxPerM_X * layer.rugWidthM))
      : baseW * (1 - m * 2);
    const rh = layer.rugLengthM && layer.rugLengthM > 0
      ? Math.min(baseH * 0.94, Math.max(baseH * 0.2, pxPerM_Y * layer.rugLengthM))
      : baseH * (1 - m * 2);
    const rugShape = layer.rugShape ?? 'rect';
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.72)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    if (rugShape === 'round') {
      ctx.arc(baseW / 2, baseH / 2, Math.max(12, Math.min(rw, rh) / 2 - 4), 0, Math.PI * 2);
    } else if (rugShape === 'oval') {
      ctx.ellipse(baseW / 2, baseH / 2, Math.max(12, rw / 2 - 4), Math.max(12, rh / 2 - 4), 0, 0, Math.PI * 2);
    } else {
      ctx.rect((baseW - rw) / 2 + 4, (baseH - rh) / 2 + 4, rw - 8, rh - 8);
    }
    ctx.stroke();
  }

  ctx.restore();

  if (layer.pileSimulation?.enabled && layer.pileSimulation.compareView !== 'clean') {
    const worldMetersW = Math.max(0.25, roomWidthM * (worldWidth / baseW));
    const worldMetersL = Math.max(0.25, roomLengthM * (worldHeight / baseH));
    applyPileSimulationToFloorCanvas(
      ctx,
      canvasW,
      canvasH,
      worldMetersW,
      worldMetersL,
      layer.pileSimulation,
    );
  }

  return { canvas, originX, originY, worldWidth, worldHeight };
}
````


### drawTexturedTriangle

- Original: [`src/engines/visualization/floorRenderer.ts:291–344`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/floorRenderer.ts#L291-L344)
- Blob SHA: `7911ee9dcc4d515b07f8927f5864e39505991e84`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function drawTexturedTriangle(
  ctx: CanvasRenderingContext2D,
  surface: FlatTextureSurface,
  p0: Point2D, p1: Point2D, p2: Point2D,
  uv0: Point2D, uv1: Point2D, uv2: Point2D,
) {
  const det =
    uv0.x * (uv1.y - uv2.y) +
    uv1.x * (uv2.y - uv0.y) +
    uv2.x * (uv0.y - uv1.y);
  if (Math.abs(det) < 1e-6) return;

  // Slightly expand clip triangle outward (~0.9px) from centroid to eliminate hairline seams
  const cx = (p0.x + p1.x + p2.x) / 3;
  const cy = (p0.y + p1.y + p2.y) / 3;
  const expand = (p: Point2D) => {
    const dx = p.x - cx;
    const dy = p.y - cy;
    const len = Math.hypot(dx, dy) || 1;
    return { x: p.x + (dx / len) * 0.9, y: p.y + (dy / len) * 0.9 };
  };
  const ep0 = expand(p0);
  const ep1 = expand(p1);
  const ep2 = expand(p2);

  // Exact Cramer's rule mapping (u,v) -> (x,y): x = a*u + c*v + e, y = b*u + d*v + f
  const a = (p0.x * (uv1.y - uv2.y) + p1.x * (uv2.y - uv0.y) + p2.x * (uv0.y - uv1.y)) / det;
  const c = (uv0.x * (p1.x - p2.x) + uv1.x * (p2.x - p0.x) + uv2.x * (p0.x - p1.x)) / det;
  const e =
    (p0.x * (uv1.x * uv2.y - uv2.x * uv1.y) +
      p1.x * (uv2.x * uv0.y - uv0.x * uv2.y) +
      p2.x * (uv0.x * uv1.y - uv1.x * uv0.y)) /
    det;

  const b = (p0.y * (uv1.y - uv2.y) + p1.y * (uv2.y - uv0.y) + p2.y * (uv0.y - uv1.y)) / det;
  const d = (uv0.x * (p1.y - p2.y) + uv1.x * (p2.y - p0.y) + uv2.x * (p0.y - p1.y)) / det;
  const f =
    (p0.y * (uv1.x * uv2.y - uv2.x * uv1.y) +
      p1.y * (uv2.x * uv0.y - uv0.x * uv2.y) +
      p2.y * (uv0.x * uv1.y - uv1.x * uv0.y)) /
    det;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(ep0.x, ep0.y);
  ctx.lineTo(ep1.x, ep1.y);
  ctx.lineTo(ep2.x, ep2.y);
  ctx.closePath();
  ctx.clip();

  ctx.transform(a, b, c, d, e, f);
  ctx.drawImage(surface.canvas, surface.originX, surface.originY, surface.worldWidth, surface.worldHeight);
  ctx.restore();
}
````


### drawPerspectiveLayerSingle

- Original: [`src/engines/visualization/floorRenderer.ts:346–457`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/floorRenderer.ts#L346-L457)
- Blob SHA: `7911ee9dcc4d515b07f8927f5864e39505991e84`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function drawPerspectiveLayerSingle(
  ctx: CanvasRenderingContext2D,
  texImg: HTMLImageElement | null,
  layer: MaterialLayerConfig,
  floorPoly: Point2D[],
  perspectiveQuad: [Point2D, Point2D, Point2D, Point2D],
  roomLengthM: number,
  roomWidthM: number,
) {
  if (layer.layingMode === 'blank' || floorPoly.length < 3) return;

  const baseW = 1024;
  const baseH = 1024;

  // Apply perspective depth adjustment subtly on the top edge (vanishing convergence)
  const depthFactor = layer.perspectiveDepth;
  const topMidX = (perspectiveQuad[0].x + perspectiveQuad[1].x) / 2;
  const adjustedQuad: [Point2D, Point2D, Point2D, Point2D] = [
    { x: topMidX + (perspectiveQuad[0].x - topMidX) * depthFactor, y: perspectiveQuad[0].y },
    { x: topMidX + (perspectiveQuad[1].x - topMidX) * depthFactor, y: perspectiveQuad[1].y },
    perspectiveQuad[2],
    perspectiveQuad[3],
  ];

  const srcQuad: [Point2D, Point2D, Point2D, Point2D] = [
    { x: 0, y: 0 },
    { x: baseW, y: 0 },
    { x: baseW, y: baseH },
    { x: 0, y: baseH },
  ];

  const H = computeHomography(srcQuad, adjustedQuad);
  if (!H) return;

  const shouldExpandSeamless = layer.layingMode !== 'center_rug';
  const uvBounds = shouldExpandSeamless
    ? computeExpandedUvBounds(H, floorPoly, baseW, baseH)
    : { uMin: 0, uMax: 1, vMin: 0, vMax: 1 };

  const surface = buildFlatTextureCanvas(texImg, layer, roomLengthM, roomWidthM, uvBounds);
  if (!surface) return;

  const isNeutralReview =
    Boolean(layer.pileSimulation?.enabled) &&
    Boolean(layer.pileSimulation?.neutralColorReview) &&
    layer.pileSimulation?.compareView !== 'clean';

  ctx.save();
  // Clip strictly to the user-editable floor boundary polygon
  ctx.beginPath();
  floorPoly.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  ctx.clip();

  ctx.globalAlpha = layer.opacity;
  ctx.globalCompositeOperation = isNeutralReview ? 'source-over' : layer.blendMode;

  const spanU = uvBounds.uMax - uvBounds.uMin;
  const spanV = uvBounds.vMax - uvBounds.vMin;
  const gridCols = shouldExpandSeamless ? Math.min(24, Math.max(14, Math.ceil(spanU * 10))) : 14;
  const gridRows = shouldExpandSeamless ? Math.min(24, Math.max(14, Math.ceil(spanV * 10))) : 14;
  const pts: Point2D[][] = [];
  const uvs: Point2D[][] = [];

  for (let r = 0; r <= gridRows; r++) {
    const v = uvBounds.vMin + (r / gridRows) * spanV;
    pts[r] = [];
    uvs[r] = [];
    for (let c = 0; c <= gridCols; c++) {
      const u = uvBounds.uMin + (c / gridCols) * spanU;
      const sx = u * baseW;
      const sy = v * baseH;
      pts[r][c] = applyHomography(H, { x: sx, y: sy });
      uvs[r][c] = { x: sx, y: sy };
    }
  }

  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      const p00 = pts[r][c];
      const p10 = pts[r][c + 1];
      const p11 = pts[r + 1][c + 1];
      const p01 = pts[r + 1][c];
      const u00 = uvs[r][c];
      const u10 = uvs[r][c + 1];
      const u11 = uvs[r + 1][c + 1];
      const u01 = uvs[r + 1][c];

      drawTexturedTriangle(ctx, surface, p00, p10, p11, u00, u10, u11);
      drawTexturedTriangle(ctx, surface, p00, p11, p01, u00, u11, u01);
    }
  }

  // Natural depth gradient shadow across horizon to integrate floor into room lighting
  if (layer.shadowStrength > 0 && !isNeutralReview) {
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = layer.shadowStrength * 0.35;
    const minY = Math.min(...floorPoly.map((p) => p.y));
    const maxY = Math.max(...floorPoly.map((p) => p.y));
    const grad = ctx.createLinearGradient(0, minY, 0, maxY);
    grad.addColorStop(0, 'rgba(0,0,0,0.58)');
    grad.addColorStop(0.28, 'rgba(0,0,0,0.12)');
    grad.addColorStop(1, 'rgba(0,0,0,0.02)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, minY - 4, SCENE_CANVAS_WIDTH, maxY - minY + 8);
  }

  ctx.restore();
}
````


### computeMaxRugsFittingSpan

- Original: [`src/engines/areaRug/rugLayoutEngine.ts:19–30`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/areaRug/rugLayoutEngine.ts#L19-L30)
- Blob SHA: `37d6f9c812e20c9af9f678070c968358902b5792`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function computeMaxRugsFittingSpan(
  availableSpanM: number,
  rugSpanM: number,
  gapM: number,
): number {
  if (!Number.isFinite(availableSpanM) || !Number.isFinite(rugSpanM) || rugSpanM <= 0) {
    return 0;
  }
  const safeGap = Number.isFinite(gapM) && gapM >= 0 ? gapM : 0;
  if (availableSpanM + 1e-6 < rugSpanM) return 0;
  return Math.max(0, Math.floor((availableSpanM + safeGap + 1e-6) / (rugSpanM + safeGap)));
}
````


### computeUniformAxisPositions

- Original: [`src/engines/areaRug/rugLayoutEngine.ts:67–83`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/areaRug/rugLayoutEngine.ts#L67-L83)
- Blob SHA: `37d6f9c812e20c9af9f678070c968358902b5792`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function computeUniformAxisPositions(
  startM: number,
  availableSpanM: number,
  spanM: number,
  gapM: number,
): number[] {
  const count = computeMaxRugsFittingSpan(availableSpanM, spanM, gapM);
  if (count <= 0) return [];
  const blockSpan = count * spanM + (count - 1) * gapM;
  // Center the fitted block neatly inside the available span
  const offset = Math.max(0, (availableSpanM - blockSpan) / 2);
  const centers: number[] = [];
  for (let i = 0; i < count; i++) {
    centers.push(startM + offset + i * (spanM + gapM) + spanM / 2);
  }
  return centers;
}
````


### CUTTING_LIMITS

- Original: [`src/engines/cutting/cuttingEngine.ts:24–37`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/cutting/cuttingEngine.ts#L24-L37)
- Blob SHA: `2bb96ee9bdaea1b87e19927dc5ca9ffb45cd8038`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export const CUTTING_LIMITS = {
  MIN_ROOM_DIMENSION_M: 0.1,
  MAX_ROOM_DIMENSION_M: 500,
  MIN_ROLL_WIDTH_M: 0.2,
  MAX_ROLL_WIDTH_M: 12,
  MIN_ROLL_LENGTH_M: 1,
  MAX_ROLL_LENGTH_M: 200,
  MAX_PATTERN_REPEAT_M: 20,
  MAX_CUTTING_ALLOWANCE_M: 5,
  MAX_ROOMS_PER_PROJECT: 200,
  MAX_STRIPS_PER_ROOM: 500,
  MAX_PIECES_PER_ROOM: 1000,
  MAX_TOTAL_PIECES_PER_PROJECT: 5000,
} as const;
````


### GEOM_TOL

- Original: [`src/engines/cutting/cuttingEngine.ts:39–39`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/cutting/cuttingEngine.ts#L39-L39)
- Blob SHA: `2bb96ee9bdaea1b87e19927dc5ca9ffb45cd8038`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
const GEOM_TOL = 1e-9;
````


### roomNetArea

- Original: [`src/engines/cutting/cuttingEngine.ts:184–191`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/cutting/cuttingEngine.ts#L184-L191)
- Blob SHA: `2bb96ee9bdaea1b87e19927dc5ca9ffb45cd8038`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function roomNetArea(room: Pick<RoomInput, 'shape' | 'lengthM' | 'widthM' | 'cutLengthM' | 'cutWidthM'>): number {
  const gross = room.lengthM * room.widthM;
  if (room.shape === 'lshape') {
    const cutout = Math.max(0, room.cutLengthM) * Math.max(0, room.cutWidthM);
    return cleanGeom(Math.max(0, gross - cutout));
  }
  return cleanGeom(gross);
}
````


### Exact strip calculation fragment inside buildOrientationPlan (not a complete function; excludes commercial allocation)

- Original: [`src/engines/cutting/cuttingEngine.ts:502–556`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/cutting/cuttingEngine.ts#L502-L556)
- Blob SHA: `2bb96ee9bdaea1b87e19927dc5ca9ffb45cd8038`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
    colorCode?: string;
  },
): OrientationPlan & { endCursor: RollCursorState } {
  const isRotated = orientation === 'rotated';
  // Normal: roll width covers room.widthM, strip length runs along room.lengthM.
  // Rotated: roll width covers room.lengthM, strip length runs along room.widthM.
  const spanTotalM = isRotated ? room.lengthM : room.widthM;
  const runTotalM = isRotated ? room.widthM : room.lengthM;
  const cutSpanM = isRotated ? room.cutLengthM : room.cutWidthM;
  const cutRunM = isRotated ? room.cutWidthM : room.cutLengthM;

  // Pre-loop strip count check (F06)
  const rawStripCount = Math.ceil(spanTotalM / rollWidthM - GEOM_TOL);
  if (!Number.isFinite(rawStripCount) || rawStripCount > CUTTING_LIMITS.MAX_STRIPS_PER_ROOM) {
    return {
      ...makeRejectedOrientation(
        orientation,
        runTotalM,
        spanTotalM,
        `رُفض مخطط "${room.name}": عدد الشرائح المطلوب (${rawStripCount}) يتجاوز الحد التشغيلي المسموح (${CUTTING_LIMITS.MAX_STRIPS_PER_ROOM} شريحة للغرفة).`,
      ),
      endCursor: initialCursor,
    };
  }
  const stripCount = Math.max(1, rawStripCount);

  const maxFullSegmentM = maxSegmentFromRoll(rollLengthM, patternRepeatM);
  if (patternRepeatM > 0 && maxFullSegmentM < patternRepeatM - GEOM_TOL) {
    return {
      ...makeRejectedOrientation(
        orientation,
        runTotalM,
        spanTotalM,
        `رُفض مخطط "${room.name}": طول الرول (${rollLengthM} m) أصغر من تكرار النقشة المطلوب (${patternRepeatM} m).`,
      ),
      endCursor: initialCursor,
    };
  }

  const warnings: string[] = [];
  const strips: CutStripPiece[] = [];

  let cursor: RollCursorState = { ...initialCursor };
  let totalOrdered = 0;
  let seamCount = Math.max(0, stripCount - 1);
  let patternCheckNeeded = false;
  let patternAligned = false;

  for (let i = 0; i < stripCount; i++) {
    const spanStart = cleanGeom(i * rollWidthM);
    const spanEnd = cleanGeom(Math.min(spanTotalM, spanStart + rollWidthM));
    const usedWidthM = cleanGeom(spanEnd - spanStart);
    const remnantWidthM = cleanGeom(Math.max(0, rollWidthM - usedWidthM));

    // Check if the entire strip's width sits cleanly inside the L-cutout span
````



## 5. العينات والكتالوج والطباعة

استخدم مقاس العينة في سم وليس حجم canvas وحده. لا تعاود أخذ snapshot دون موافقة صريحة. عينة 20×20 وعينة 40×40 من نفس المصدر لهما نفس motif period و4× مساحة. حساب التداخل مساعدة داخلية لضمان عدم تراكب العينات فقط؛ لا تضف ميزات pinned أو واجهة packing أو أنواع صفحات. PDF writer مرجع لدقة أبعاد الورق إن أصبح ضرورياً لإصلاح الطباعة الحالية، وليس طلباً لتغيير طريقة الطباعة أو إضافة زر.


### Scaling, snapshot-safe rendering, layout and physical PNG density; ignore optional presets/pinned controls

- Original: [`src/engines/board/sampleBoardEngine.ts:1–1179`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/board/sampleBoardEngine.ts#L1-L1179)
- Blob SHA: `b95877ac1e9fa5993bd797690b927d8388182dc7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import type {
  DesignOutputSnapshot,
  DesignRecord,
  SampleBoardDisplayMode,
  SampleBoardDoc,
  SampleBoardItem,
  SampleBoardSurfacePreset,
} from '../../types';
import { computeEffectivePhysicalDims } from '../design/designEngine';

export interface SampleBoardPreset {
  id: string;
  labelAr: string;
  labelEn: string;
  labelTr: string;
  widthCm: number;
  heightCm: number;
}

export const SAMPLE_BOARD_PRESETS: SampleBoardPreset[] = [
  { id: '40x60', labelAr: 'بورد قياسي 40 × 60 سم', labelEn: 'Standard 40 × 60 cm', labelTr: 'Standart 40 × 60 cm', widthCm: 40, heightCm: 60 },
  { id: '50x70', labelAr: 'بورد عرض 50 × 70 سم', labelEn: 'Display 50 × 70 cm', labelTr: 'Sunum 50 × 70 cm', widthCm: 50, heightCm: 70 },
  { id: '60x90', labelAr: 'بورد كبير 60 × 90 سم', labelEn: 'Large 60 × 90 cm', labelTr: 'Büyük 60 × 90 cm', widthCm: 60, heightCm: 90 },
  { id: 'a3', labelAr: 'A3 حقيقي (29.7 × 42 سم)', labelEn: 'True A3 (29.7 × 42 cm)', labelTr: 'Gerçek A3 (29.7 × 42 cm)', widthCm: 29.7, heightCm: 42 },
  { id: 'a2', labelAr: 'A2 حقيقي (42 × 59.4 سم)', labelEn: 'True A2 (42 × 59.4 cm)', labelTr: 'Gerçek A2 (42 × 59.4 cm)', widthCm: 42, heightCm: 59.4 },
];

export const BOARD_SURFACE_STYLES: Record<
  SampleBoardSurfacePreset,
  { labelAr: string; labelEn: string; bg: string; secondaryBg: string; border: string; text: string; muted: string }
> = {
  warm_linen: {
    labelAr: 'كتان معماري دافئ',
    labelEn: 'Warm Linen',
    bg: '#F3EFE6',
    secondaryBg: '#EAE3D5',
    border: '#D6CEBE',
    text: '#1C1917',
    muted: '#57534E',
  },
  gallery_chalk: {
    labelAr: 'أبيض معرض مطفي',
    labelEn: 'Gallery Chalk',
    bg: '#F8FAFC',
    secondaryBg: '#F1F5F9',
    border: '#CBD5E1',
    text: '#0F172A',
    muted: '#475569',
  },
  architect_slate: {
    labelAr: 'أردواز داكن',
    labelEn: 'Architect Slate',
    bg: '#141923',
    secondaryBg: '#1E2533',
    border: '#2D3748',
    text: '#F8FAFC',
    muted: '#94A3B8',
  },
  walnut_studio: {
    labelAr: 'خشب جوز داكن',
    labelEn: 'Walnut Studio',
    bg: '#231914',
    secondaryBg: '#2E211A',
    border: '#4A362A',
    text: '#F5EFEA',
    muted: '#C7B8AC',
  },
};

export type SampleEffectiveRenderMode =
  | 'real_scale_flat'
  | 'full_product'
  | 'full_image_simulation';

export interface SampleEffectiveBehavior {
  isSnapshotSource: boolean;
  /** True when a legacy saved record has both imageSourceKind='snapshot' and displayMode='real_scale'. */
  hasLegacySnapshotRealScaleConflict: boolean;
  effectiveRenderMode: SampleEffectiveRenderMode;
  canTileRealScale: boolean;
  isConfirmedRealScale: boolean;
}

export interface SampleScaleMetricsInput {
  boardWidthCm: number;
  boardHeightCm: number;
  canvasWidthPx: number;
  canvasHeightPx: number;
  sampleWidthCm: number;
  sampleHeightCm: number;
  unitWidthCm: number;
  unitLengthCm: number;
  calibrated: boolean;
  displayMode: SampleBoardDisplayMode;
  imageSourceKind?: 'clean_design' | 'snapshot';
}

export interface SampleScaleMetrics {
  pxPerCm: number;
  sampleWidthPx: number;
  sampleHeightPx: number;
  /** Physical motif period in pixels on the board (invariant across sample sizes in real_scale). */
  motifPeriodPxX: number;
  motifPeriodPxY: number;
  repeatsX: number;
  repeatsY: number;
  visibleAreaCm2: number;
  coverageRepeatUnits: number;
  isScaleReliable: boolean;
  canTileRealScale: boolean;
  effectiveRenderMode: SampleEffectiveRenderMode;
  hasSnapshotScaleConflict: boolean;
}

/**
 * Resolves the safe non-destructive rendering & UI behavior for a board item.
 * Snapshots (`room_studio` / `roll_3d`) NEVER tile as flat repeat units, even in legacy records
 * saved with `displayMode: 'real_scale'`.
 */
export function resolveSampleEffectiveBehavior(
  item: Pick<SampleBoardItem, 'imageSourceKind' | 'displayMode'>,
  info: Pick<SampleItemResolvedInfo, 'calibrated' | 'isSnapshot'>,
): SampleEffectiveBehavior {
  const isSnapshotSource = item.imageSourceKind === 'snapshot' || info.isSnapshot;
  const hasLegacySnapshotRealScaleConflict = isSnapshotSource && item.displayMode === 'real_scale';
  const effectiveRenderMode: SampleEffectiveRenderMode = isSnapshotSource
    ? 'full_image_simulation'
    : item.displayMode === 'real_scale'
      ? 'real_scale_flat'
      : 'full_product';
  const canTileRealScale = effectiveRenderMode === 'real_scale_flat';
  const isConfirmedRealScale = canTileRealScale && Boolean(info.calibrated);
  return {
    isSnapshotSource,
    hasLegacySnapshotRealScaleConflict,
    effectiveRenderMode,
    canTileRealScale,
    isConfirmedRealScale,
  };
}

/**
 * Pure scale math proving true physical representation on the Sample Board:
 * On the same board, a 40x40 cm sample and a 20x20 cm sample from the same repeat unit
 * have IDENTICAL motifPeriodPxX / motifPeriodPxY, while 40x40 shows 2x width, 2x length, and 4x pattern area.
 * Snapshot sources NEVER report 1:1 repeat tiling reliability.
 */
export function computeSampleScaleMetrics(input: SampleScaleMetricsInput): SampleScaleMetrics {
  const safeBoardW = Math.max(1, input.boardWidthCm);
  const safeBoardH = Math.max(1, input.boardHeightCm);
  const pxPerCmX = input.canvasWidthPx / safeBoardW;
  const pxPerCmY = input.canvasHeightPx / safeBoardH;
  const pxPerCm = Math.min(pxPerCmX, pxPerCmY);

  const sw = Math.max(1, input.sampleWidthCm);
  const sh = Math.max(1, input.sampleHeightCm);
  const uw = Math.max(1, input.unitWidthCm);
  const ul = Math.max(1, input.unitLengthCm);

  const isSnapshot = input.imageSourceKind === 'snapshot';
  const behavior = resolveSampleEffectiveBehavior(
    { imageSourceKind: input.imageSourceKind ?? 'clean_design', displayMode: input.displayMode },
    { calibrated: input.calibrated, isSnapshot },
  );

  const sampleWidthPx = sw * pxPerCm;
  const sampleHeightPx = sh * pxPerCm;
  const motifPeriodPxX = uw * pxPerCm;
  const motifPeriodPxY = ul * pxPerCm;
  const repeatsX = behavior.canTileRealScale ? sw / uw : 1;
  const repeatsY = behavior.canTileRealScale ? sh / ul : 1;
  const visibleAreaCm2 = sw * sh;
  const coverageRepeatUnits = behavior.canTileRealScale ? repeatsX * repeatsY : 1;

  return {
    pxPerCm,
    sampleWidthPx,
    sampleHeightPx,
    motifPeriodPxX,
    motifPeriodPxY,
    repeatsX,
    repeatsY,
    visibleAreaCm2,
    coverageRepeatUnits,
    isScaleReliable: behavior.isConfirmedRealScale,
    canTileRealScale: behavior.canTileRealScale,
    effectiveRenderMode: behavior.effectiveRenderMode,
    hasSnapshotScaleConflict: behavior.hasLegacySnapshotRealScaleConflict,
  };
}

export function boardDpiDimensions(
  boardWidthCm: number,
  boardHeightCm: number,
  dpi: 150 | 200 | 300,
): { pixelWidth: number; pixelHeight: number; widthPt: number; heightPt: number } {
  const pixelWidth = Math.max(200, Math.round((boardWidthCm / 2.54) * dpi));
  const pixelHeight = Math.max(200, Math.round((boardHeightCm / 2.54) * dpi));
  const widthPt = (boardWidthCm * 72) / 2.54;
  const heightPt = (boardHeightCm * 72) / 2.54;
  return { pixelWidth, pixelHeight, widthPt, heightPt };
}

const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;

let crcTable: Uint32Array | null = null;
function getPngCrcTable(): Uint32Array {
  if (crcTable) return crcTable;
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  crcTable = table;
  return table;
}

function pngCrc32(bytes: Uint8Array, start: number, end: number): number {
  const table = getPngCrcTable();
  let c = 0xffffffff;
  for (let i = start; i < end; i++) {
    c = table[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function readUInt32BE(buf: Uint8Array, offset: number): number {
  return (
    ((buf[offset] << 24) |
      (buf[offset + 1] << 16) |
      (buf[offset + 2] << 8) |
      buf[offset + 3]) >>>
    0
  );
}

function writeUInt32BE(buf: Uint8Array, offset: number, val: number): void {
  buf[offset] = (val >>> 24) & 0xff;
  buf[offset + 1] = (val >>> 16) & 0xff;
  buf[offset + 2] = (val >>> 8) & 0xff;
  buf[offset + 3] = val & 0xff;
}

/**
 * Injects a valid PNG `pHYs` chunk specifying physical pixels per meter matching the chosen DPI.
 * Preserves all image data untouched while stripping any stale `pHYs` chunk.
 */
export function injectPngPhysDpi(pngBytes: Uint8Array, dpi: number): Uint8Array {
  if (!(pngBytes instanceof Uint8Array) || pngBytes.length < 33) return pngBytes;
  for (let i = 0; i < PNG_SIG.length; i++) {
    if (pngBytes[i] !== PNG_SIG[i]) return pngBytes;
  }
  if (!Number.isFinite(dpi) || dpi <= 0) return pngBytes;

  const pixelsPerMeter = Math.max(1, Math.round(dpi / 0.0254));
  const physChunk = new Uint8Array(21);
  writeUInt32BE(physChunk, 0, 9); // Data length
  physChunk[4] = 0x70; // 'p'
  physChunk[5] = 0x48; // 'H'
  physChunk[6] = 0x59; // 'Y'
  physChunk[7] = 0x73; // 's'
  writeUInt32BE(physChunk, 8, pixelsPerMeter);
  writeUInt32BE(physChunk, 12, pixelsPerMeter);
  physChunk[16] = 1; // Unit = meter
  writeUInt32BE(physChunk, 17, pngCrc32(physChunk, 4, 17));

  const chunks: Uint8Array[] = [pngBytes.slice(0, 8)];
  let pos = 8;
  let inserted = false;

  while (pos + 12 <= pngBytes.length) {
    const len = readUInt32BE(pngBytes, pos);
    const chunkTotal = 12 + len;
    if (len > pngBytes.length - pos - 12) {
      return pngBytes; // Corrupt chunk lengths; bail safely untouched
    }
    const type =
      String.fromCharCode(pngBytes[pos + 4]) +
      String.fromCharCode(pngBytes[pos + 5]) +
      String.fromCharCode(pngBytes[pos + 6]) +
      String.fromCharCode(pngBytes[pos + 7]);

    if (type !== 'pHYs') {
      chunks.push(pngBytes.slice(pos, pos + chunkTotal));
      if (type === 'IHDR' && !inserted) {
        chunks.push(physChunk);
        inserted = true;
      }
    }
    pos += chunkTotal;
  }

  if (!inserted) return pngBytes;
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let cursor = 0;
  for (const c of chunks) {
    out.set(c, cursor);
    cursor += c.length;
  }
  return out;
}

/** Reads PNG `pHYs` chunk physical density for verification & unit tests. */
export function parsePngPhysDpi(pngBytes: Uint8Array): {
  pixelsPerMeterX: number;
  pixelsPerMeterY: number;
  unit: number;
  dpiX: number;
} | null {
  if (!(pngBytes instanceof Uint8Array) || pngBytes.length < 33) return null;
  for (let i = 0; i < PNG_SIG.length; i++) {
    if (pngBytes[i] !== PNG_SIG[i]) return null;
  }
  let pos = 8;
  while (pos + 12 <= pngBytes.length) {
    const len = readUInt32BE(pngBytes, pos);
    if (len > pngBytes.length - pos - 12) return null;
    const type =
      String.fromCharCode(pngBytes[pos + 4]) +
      String.fromCharCode(pngBytes[pos + 5]) +
      String.fromCharCode(pngBytes[pos + 6]) +
      String.fromCharCode(pngBytes[pos + 7]);
    if (type === 'pHYs' && len === 9) {
      const ppmX = readUInt32BE(pngBytes, pos + 8);
      const ppmY = readUInt32BE(pngBytes, pos + 12);
      const unit = pngBytes[pos + 16];
      return {
        pixelsPerMeterX: ppmX,
        pixelsPerMeterY: ppmY,
        unit,
        dpiX: unit === 1 ? Math.round(ppmX * 0.0254) : 0,
      };
    }
    pos += 12 + len;
  }
  return null;
}

export function createDefaultSampleBoardDoc(
  name = 'بورد عينات جديد',
  presetId = '50x70',
): SampleBoardDoc {
  const preset = SAMPLE_BOARD_PRESETS.find((p) => p.id === presetId) ?? SAMPLE_BOARD_PRESETS[1];
  const now = new Date().toISOString();
  return {
    id: `board_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    widthCm: preset.widthCm,
    heightCm: preset.heightCm,
    presetName: preset.id,
    backgroundPreset: 'warm_linen',
    showGrid: true,
    showScaleRuler: true,
    items: [],
    createdAt: now,
    updatedAt: now,
  };
}

export interface SampleItemResolvedInfo {
  designMissing: boolean;
  designName: string;
  sku: string;
  colorwayName: string;
  colorCode: string;
  calibrated: boolean;
  unitWidthCm: number;
  unitLengthCm: number;
  inputType: 'repeat_unit' | 'full_rug' | 'plain_carpet';
  preferredBlobId: string | null;
  sourceLabelAr: string;
  isSimulatedLighting: boolean;
  isSnapshot: boolean;
  snapshotSourceKind: DesignOutputSnapshot['sourceKind'] | null;
}

export function resolveSampleBoardItemInfo(
  item: SampleBoardItem,
  designs: DesignRecord[],
  snapshots: DesignOutputSnapshot[],
): SampleItemResolvedInfo {
  const design = designs.find((d) => d.id === item.designId) ?? null;
  const snap =
    item.imageSourceKind === 'snapshot' && item.snapshotId
      ? snapshots.find((s) => s.id === item.snapshotId) ?? null
      : null;

  if (!design && !snap) {
    return {
      designMissing: true,
      designName: 'مرجع تصميم مفقود',
      sku: '',
      colorwayName: '',
      colorCode: '',
      calibrated: false,
      unitWidthCm: item.widthCm,
      unitLengthCm: item.heightCm,
      inputType: 'repeat_unit',
      preferredBlobId: null,
      sourceLabelAr: 'مرجع مفقود',
      isSimulatedLighting: false,
      isSnapshot: item.imageSourceKind === 'snapshot',
      snapshotSourceKind: null,
    };
  }

  const colorway =
    design && item.colorwayId
      ? design.colorways.find((c) => c.id === item.colorwayId) ?? null
      : null;

  const sku = (design?.sku || snap?.sku || '').trim();
  const colorCode = (colorway?.code || design?.colorCode || snap?.colorCode || '').trim();
  const colorwayName = colorway?.name || snap?.colorwayName || '';

  const effDims = design ? computeEffectivePhysicalDims(design) : null;

  const preferredBlobId =
    item.imageSourceKind === 'snapshot'
      ? snap?.blobRef.blobId ?? null
      : colorway?.previewBlobRef?.blobId ??
        design?.editorDoc?.flattenedBlobRef?.blobId ??
        design?.preparedBlobRef?.blobId ??
        design?.originalBlobRef.blobId ??
        null;

  return {
    designMissing: !design,
    designName: design?.name ?? snap!.designName,
    sku,
    colorwayName,
    colorCode,
    calibrated: design ? design.calibrationStatus === 'calibrated' : Boolean(snap?.calibrated),
    unitWidthCm: effDims?.widthCm ?? snap?.unitWidthCm ?? 100,
    unitLengthCm: effDims?.lengthCm ?? snap?.unitLengthCm ?? 100,
    inputType: design?.inputType ?? snap?.inputType ?? 'repeat_unit',
    preferredBlobId,
    sourceLabelAr: snap
      ? snap.sourceKind === 'roll_3d'
        ? 'لقطة رول 3D'
        : 'لقطة استوديو'
      : item.imageSourceKind === 'snapshot'
        ? 'لقطة مفقودة'
        : 'تصميم نظيف',
    isSimulatedLighting: Boolean(snap?.isSimulatedLighting || item.imageSourceKind === 'snapshot'),
    isSnapshot: item.imageSourceKind === 'snapshot',
    snapshotSourceKind: snap?.sourceKind ?? null,
  };
}

export interface BoardAlignmentGuide {
  axis: 'x' | 'y';
  posCm: number;
}

export const BOARD_LAYOUT_CONSTANTS = {
  sidePadCm: 2.0,
  topSafeCm: 4.2,
  bottomSafeRulerCm: 3.6,
  bottomSafePlainCm: 2.0,
  /** Reserved clearance below each swatch for design title + cm/SKU caption lines. */
  captionClearanceCm: 3.2,
  defaultGapCm: 2.2,
} as const;

export interface BoardCollisionPair {
  aId: string;
  bId: string;
  overlapAreaCm2: number;
}

export interface BoardLayoutAnalysis {
  hasIssues: boolean;
  collidingPairs: BoardCollisionPair[];
  collidingItemIds: string[];
  outOfBoundsItemIds: string[];
}

export interface PackBoardResult {
  ok: boolean;
  placedItems: SampleBoardItem[];
  overflowItems: SampleBoardItem[];
  suggestedBoardSize: { widthCm: number; heightCm: number; presetId?: string };
}

function getEffectiveBottomReserveCm(board: Pick<SampleBoardDoc, 'showScaleRuler'>): number {
  return board.showScaleRuler
    ? BOARD_LAYOUT_CONSTANTS.bottomSafeRulerCm
    : BOARD_LAYOUT_CONSTANTS.bottomSafePlainCm;
}

function rectsOverlapCm(
  ax1: number,
  ay1: number,
  ax2: number,
  ay2: number,
  bx1: number,
  by1: number,
  bx2: number,
  by2: number,
  eps = 0.05,
): number {
  const ox = Math.min(ax2, bx2) - Math.max(ax1, bx1);
  const oy = Math.min(ay2, by2) - Math.max(ay1, by1);
  if (ox > eps && oy > eps) return ox * oy;
  return 0;
}

/**
 * Analyzes a Sample Board for pairwise item/caption overlaps and boundary/ruler overflows.
 */
export function analyzeSampleBoardLayout(
  board: Pick<SampleBoardDoc, 'widthCm' | 'heightCm' | 'showScaleRuler' | 'items'>,
  minGapCm = 0,
): BoardLayoutAnalysis {
  const collidingPairs: BoardCollisionPair[] = [];
  const collidingSet = new Set<string>();
  const outOfBoundsSet = new Set<string>();
  const cap = BOARD_LAYOUT_CONSTANTS.captionClearanceCm;
  const bottomLimit = board.heightCm - (board.showScaleRuler ? 2.1 : 0.3);

  for (let i = 0; i < board.items.length; i++) {
    const a = board.items[i];
    if (
      a.xCm < 0.1 ||
      a.yCm < BOARD_LAYOUT_CONSTANTS.topSafeCm - 0.6 ||
      a.xCm + a.widthCm > board.widthCm - 0.1 ||
      a.yCm + a.heightCm + cap * 0.6 > bottomLimit
    ) {
      outOfBoundsSet.add(a.id);
    }
    for (let j = i + 1; j < board.items.length; j++) {
      const b = board.items[j];
      const area = rectsOverlapCm(
        a.xCm,
        a.yCm,
        a.xCm + a.widthCm + minGapCm,
        a.yCm + a.heightCm + cap + minGapCm,
        b.xCm,
        b.yCm,
        b.xCm + b.widthCm + minGapCm,
        b.yCm + b.heightCm + cap + minGapCm,
      );
      if (area > 0) {
        collidingPairs.push({ aId: a.id, bId: b.id, overlapAreaCm2: Math.round(area * 100) / 100 });
        collidingSet.add(a.id);
        collidingSet.add(b.id);
      }
    }
  }

  return {
    hasIssues: collidingPairs.length > 0 || outOfBoundsSet.size > 0,
    collidingPairs,
    collidingItemIds: Array.from(collidingSet),
    outOfBoundsItemIds: Array.from(outOfBoundsSet),
  };
}

/**
 * Finds a non-overlapping placement slot on the board for a new sample WITHOUT shrinking its physical dims.
 */
export function findBestOpenSlotForItem(
  board: Pick<SampleBoardDoc, 'widthCm' | 'heightCm' | 'showScaleRuler' | 'items'>,
  widthCm: number,
  heightCm: number,
  gapCm: number = BOARD_LAYOUT_CONSTANTS.defaultGapCm,
): { fits: true; xCm: number; yCm: number } | { fits: false; reason: 'exceeds_board_dimensions' | 'no_non_overlapping_space' } {
  const sidePad = BOARD_LAYOUT_CONSTANTS.sidePadCm;
  const topSafe = BOARD_LAYOUT_CONSTANTS.topSafeCm;
  const bottomReserve = getEffectiveBottomReserveCm(board);
  const cap = BOARD_LAYOUT_CONSTANTS.captionClearanceCm;

  const usableW = board.widthCm - sidePad * 2;
  const usableH = board.heightCm - topSafe - bottomReserve;
  if (widthCm > usableW + 0.05 || heightCm + cap > usableH + 0.05) {
    return { fits: false, reason: 'exceeds_board_dimensions' };
  }

  const maxX = board.widthCm - sidePad - widthCm;
  const maxY = board.heightCm - bottomReserve - (heightCm + cap);

  const xsSet = new Set<number>([sidePad]);
  const ysSet = new Set<number>([topSafe]);
  for (const it of board.items) {
    const rx = Math.round((it.xCm + it.widthCm + gapCm) * 10) / 10;
    const by = Math.round((it.yCm + it.heightCm + cap + gapCm) * 10) / 10;
    if (rx <= maxX + 0.01) xsSet.add(rx);
    if (by <= maxY + 0.01) ysSet.add(by);
    if (it.xCm >= sidePad && it.xCm <= maxX + 0.01) xsSet.add(Math.round(it.xCm * 10) / 10);
    if (it.yCm >= topSafe && it.yCm <= maxY + 0.01) ysSet.add(Math.round(it.yCm * 10) / 10);
  }
  // Add fine 2cm grid fallback candidates so tricky pockets around pinned items are always discovered
  for (let gx = sidePad; gx <= maxX + 0.01; gx += 2) xsSet.add(Math.round(gx * 10) / 10);
  for (let gy = topSafe; gy <= maxY + 0.01; gy += 2) ysSet.add(Math.round(gy * 10) / 10);

  const xs = Array.from(xsSet).filter((v) => v >= sidePad - 0.01 && v <= maxX + 0.01).sort((a, b) => a - b);
  const ys = Array.from(ysSet).filter((v) => v >= topSafe - 0.01 && v <= maxY + 0.01).sort((a, b) => a - b);

  for (const cy of ys) {
    for (const cx of xs) {
      const collides = board.items.some(
        (it) =>
          rectsOverlapCm(
            cx - gapCm * 0.5,
            cy - gapCm * 0.5,
            cx + widthCm + gapCm * 0.5,
            cy + heightCm + cap + gapCm * 0.5,
            it.xCm,
            it.yCm,
            it.xCm + it.widthCm,
            it.yCm + it.heightCm + cap,
            0.05,
          ) > 0,
      );
      if (!collides) {
        return {
          fits: true,
          xCm: Math.round(cx * 10) / 10,
          yCm: Math.round(cy * 10) / 10,
        };
      }
    }
  }

  return { fits: false, reason: 'no_non_overlapping_space' };
}

function tryPackItemsOnDims(
  items: SampleBoardItem[],
  widthCm: number,
  heightCm: number,
  showScaleRuler: boolean,
  gapCm: number,
  respectPinned: boolean,
): { placedItems: SampleBoardItem[]; overflowItems: SampleBoardItem[] } {
  const pinned = respectPinned ? items.filter((it) => it.pinned) : [];
  const movable = respectPinned ? items.filter((it) => !it.pinned) : [...items];

  // Order movable items cleanly: primary items first, then tallest/largest so shelves stay balanced
  movable.sort((a, b) => {
    if (a.role !== b.role) return a.role === 'primary' ? -1 : 1;
    const areaDiff = b.widthCm * b.heightCm - a.widthCm * a.heightCm;
    if (Math.abs(areaDiff) > 1) return areaDiff;
    return b.heightCm - a.heightCm;
  });

  const placed: SampleBoardItem[] = [...pinned];
  const overflow: SampleBoardItem[] = [];
  const virtualBoard = { widthCm, heightCm, showScaleRuler, items: placed };

  for (const it of movable) {
    const slot = findBestOpenSlotForItem(virtualBoard, it.widthCm, it.heightCm, gapCm);
    if (slot.fits) {
      const updated: SampleBoardItem = { ...it, xCm: slot.xCm, yCm: slot.yCm };
      placed.push(updated);
    } else {
      overflow.push(it);
    }
  }

  // Restore original item array ordering for placedItems
  const placedMap = new Map(placed.map((p) => [p.id, p]));
  const orderedPlaced = items.map((orig) => placedMap.get(orig.id)).filter((x): x is SampleBoardItem => Boolean(x));
  return { placedItems: orderedPlaced, overflowItems: overflow };
}

/**
 * Computes non-overlapping layout across mixed-size square/rectangular samples while
 * strictly preserving pinned items and NEVER shrinking physical sample dimensions.
 */
export function packSampleBoardItems(
  board: Pick<SampleBoardDoc, 'widthCm' | 'heightCm' | 'showScaleRuler' | 'items'>,
  options?: { gapCm?: number; respectPinned?: boolean },
): PackBoardResult {
  const gapCm = options?.gapCm ?? BOARD_LAYOUT_CONSTANTS.defaultGapCm;
  const respectPinned = options?.respectPinned !== false;

  const { placedItems, overflowItems } = tryPackItemsOnDims(
    board.items,
    board.widthCm,
    board.heightCm,
    board.showScaleRuler,
    gapCm,
    respectPinned,
  );

  let suggestedBoardSize: { widthCm: number; heightCm: number; presetId?: string } = {
    widthCm: board.widthCm,
    heightCm: board.heightCm,
  };

  if (overflowItems.length > 0) {
    const sortedPresets = [...SAMPLE_BOARD_PRESETS].sort(
      (a, b) => a.widthCm * a.heightCm - b.widthCm * b.heightCm,
    );
    let foundPreset: SampleBoardPreset | null = null;
    for (const pr of sortedPresets) {
      if (pr.widthCm < board.widthCm && pr.heightCm < board.heightCm) continue;
      const attempt = tryPackItemsOnDims(board.items, pr.widthCm, pr.heightCm, board.showScaleRuler, gapCm, respectPinned);
      if (attempt.overflowItems.length === 0) {
        foundPreset = pr;
        break;
      }
    }
    if (foundPreset) {
      suggestedBoardSize = {
        widthCm: foundPreset.widthCm,
        heightCm: foundPreset.heightCm,
        presetId: foundPreset.id,
      };
    } else {
      // Compute minimal stepped custom dimensions up to 240x240 cm
      let cw = Math.max(board.widthCm, 60);
      let ch = Math.max(board.heightCm, 90);
      for (let step = 0; step < 16; step++) {
        if (step % 2 === 0) cw = Math.min(240, cw + 15);
        else ch = Math.min(240, ch + 15);
        const attempt = tryPackItemsOnDims(board.items, cw, ch, board.showScaleRuler, gapCm, respectPinned);
        if (attempt.overflowItems.length === 0) break;
      }
      suggestedBoardSize = { widthCm: cw, heightCm: ch };
    }
  }

  return {
    ok: overflowItems.length === 0,
    placedItems,
    overflowItems,
    suggestedBoardSize,
  };
}

/**
 * Evaluates board capacity and actionable resolution paths when adding/packing exceeds space.
 */
export function suggestBoardCapacityOptions(
  board: Pick<SampleBoardDoc, 'widthCm' | 'heightCm' | 'showScaleRuler' | 'items'>,
  extraItemDims?: { widthCm: number; heightCm: number },
): {
  fitsDirectly: boolean;
  compactGapFits: boolean;
  suggestedBoardSize: { widthCm: number; heightCm: number; presetId?: string };
  overflowCount: number;
} {
  const probeItems: SampleBoardItem[] = extraItemDims
    ? [
        ...board.items,
        {
          id: '__probe__',
          role: 'secondary',
          designId: '__probe__',
          colorwayId: null,
          imageSourceKind: 'clean_design',
          displayMode: 'real_scale',
          widthCm: extraItemDims.widthCm,
          heightCm: extraItemDims.heightCm,
          xCm: 0,
          yCm: 0,
          zIndex: 999,
          showCodes: true,
        },
      ]
    : board.items;

  const probeBoard = { ...board, items: probeItems };
  const std = packSampleBoardItems(probeBoard, { gapCm: BOARD_LAYOUT_CONSTANTS.defaultGapCm, respectPinned: true });
  if (std.ok) {
    return {
      fitsDirectly: true,
      compactGapFits: true,
      suggestedBoardSize: std.suggestedBoardSize,
      overflowCount: 0,
    };
  }
  const compact = packSampleBoardItems(probeBoard, { gapCm: 1.0, respectPinned: true });
  return {
    fitsDirectly: false,
    compactGapFits: compact.ok,
    suggestedBoardSize: std.suggestedBoardSize,
    overflowCount: std.overflowItems.length,
  };
}

/**
 * Snaps manually dragged sample coordinates to margins, centers, adjacent sample edges,
 * and standard 2 cm gutters, emitting active alignment guide lines (preview-only).
 */
export function computeDragSnapAndGuides(
  board: Pick<SampleBoardDoc, 'widthCm' | 'heightCm' | 'showScaleRuler' | 'items'>,
  movingItemId: string,
  rawXCm: number,
  rawYCm: number,
  thresholdCm = 0.9,
): { xCm: number; yCm: number; guides: BoardAlignmentGuide[] } {
  const moving = board.items.find((it) => it.id === movingItemId);
  if (!moving) return { xCm: rawXCm, yCm: rawYCm, guides: [] };

  const w = moving.widthCm;
  const h = moving.heightCm;
  const maxX = Math.max(0, board.widthCm - w);
  const maxY = Math.max(0, board.heightCm - h);
  let x = Math.max(0, Math.min(maxX, rawXCm));
  let y = Math.max(0, Math.min(maxY, rawYCm));

  const xTargets: Array<{ targetX: number; guidePos: number }> = [
    { targetX: BOARD_LAYOUT_CONSTANTS.sidePadCm, guidePos: BOARD_LAYOUT_CONSTANTS.sidePadCm },
    { targetX: board.widthCm / 2 - w / 2, guidePos: board.widthCm / 2 },
    { targetX: board.widthCm - BOARD_LAYOUT_CONSTANTS.sidePadCm - w, guidePos: board.widthCm - BOARD_LAYOUT_CONSTANTS.sidePadCm },
  ];
  const yTargets: Array<{ targetY: number; guidePos: number }> = [
    { targetY: BOARD_LAYOUT_CONSTANTS.topSafeCm, guidePos: BOARD_LAYOUT_CONSTANTS.topSafeCm },
    {
      targetY: board.heightCm - getEffectiveBottomReserveCm(board) - h - BOARD_LAYOUT_CONSTANTS.captionClearanceCm,
      guidePos: board.heightCm - getEffectiveBottomReserveCm(board),
    },
  ];

  const cap = BOARD_LAYOUT_CONSTANTS.captionClearanceCm;
  const gap = 2.0;
  for (const other of board.items) {
    if (other.id === movingItemId) continue;
    xTargets.push(
      { targetX: other.xCm, guidePos: other.xCm },
      { targetX: other.xCm + other.widthCm - w, guidePos: other.xCm + other.widthCm },
      { targetX: other.xCm + other.widthCm / 2 - w / 2, guidePos: other.xCm + other.widthCm / 2 },
      { targetX: other.xCm + other.widthCm + gap, guidePos: other.xCm + other.widthCm + gap },
      { targetX: other.xCm - gap - w, guidePos: other.xCm - gap },
    );
    yTargets.push(
      { targetY: other.yCm, guidePos: other.yCm },
      { targetY: other.yCm + other.heightCm - h, guidePos: other.yCm + other.heightCm },
      { targetY: other.yCm + other.heightCm + cap + gap, guidePos: other.yCm + other.heightCm + cap + gap },
      { targetY: other.yCm - cap - gap - h, guidePos: other.yCm - gap },
    );
  }

  const guides: BoardAlignmentGuide[] = [];
  let bestDx = thresholdCm;
  let snappedX: { targetX: number; guidePos: number } | null = null;
  for (const cand of xTargets) {
    if (cand.targetX < -0.01 || cand.targetX > maxX + 0.01) continue;
    const d = Math.abs(x - cand.targetX);
    if (d < bestDx) {
      bestDx = d;
      snappedX = cand;
    }
  }
  if (snappedX) {
    x = Math.max(0, Math.min(maxX, snappedX.targetX));
    guides.push({ axis: 'x', posCm: snappedX.guidePos });
  }

  let bestDy = thresholdCm;
  let snappedY: { targetY: number; guidePos: number } | null = null;
  for (const cand of yTargets) {
    if (cand.targetY < -0.01 || cand.targetY > maxY + 0.01) continue;
    const d = Math.abs(y - cand.targetY);
    if (d < bestDy) {
      bestDy = d;
      snappedY = cand;
    }
  }
  if (snappedY) {
    y = Math.max(0, Math.min(maxY, snappedY.targetY));
    guides.push({ axis: 'y', posCm: snappedY.guidePos });
  }

  return {
    xCm: Math.round(x * 10) / 10,
    yCm: Math.round(y * 10) / 10,
    guides,
  };
}

export interface RenderSampleBoardParams {
  board: SampleBoardDoc;
  widthPx: number;
  heightPx: number;
  designs: DesignRecord[];
  snapshots: DesignOutputSnapshot[];
  loadedImages: Record<string, HTMLImageElement | HTMLCanvasElement>;
  selectedItemId?: string | null;
  locale?: 'ar' | 'en' | 'tr';
  /** Preview-only snap alignment guides drawn during manual drag (never passed on PNG/PDF export). */
  activeGuides?: BoardAlignmentGuide[];
}

export function renderSampleBoardToCanvas(params: RenderSampleBoardParams): HTMLCanvasElement {
  const {
    board,
    widthPx,
    heightPx,
    designs,
    snapshots,
    loadedImages,
    selectedItemId = null,
    locale = 'ar',
    activeGuides,
  } = params;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(200, Math.round(widthPx));
  canvas.height = Math.max(200, Math.round(heightPx));
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const surface = BOARD_SURFACE_STYLES[board.backgroundPreset] ?? BOARD_SURFACE_STYLES.warm_linen;
  const pxPerCm = Math.min(canvas.width / Math.max(1, board.widthCm), canvas.height / Math.max(1, board.heightCm));
  const isRtl = locale === 'ar';

  // Background fill
  ctx.fillStyle = surface.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle 5cm & 10cm architectural board grid
  if (board.showGrid) {
    ctx.save();
    ctx.lineWidth = 1;
    const stepCm = 5;
    for (let cmX = stepCm; cmX < board.widthCm; cmX += stepCm) {
      const px = Math.round(cmX * pxPerCm) + 0.5;
      ctx.strokeStyle = cmX % 10 === 0 ? surface.border : `${surface.border}66`;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, canvas.height);
      ctx.stroke();
    }
    for (let cmY = stepCm; cmY < board.heightCm; cmY += stepCm) {
      const py = Math.round(cmY * pxPerCm) + 0.5;
      ctx.strokeStyle = cmY % 10 === 0 ? surface.border : `${surface.border}66`;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(canvas.width, py);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Board title strip top
  const fontBase = Math.max(11, Math.round(pxPerCm * 0.85));
  ctx.save();
  ctx.direction = isRtl ? 'rtl' : 'ltr';
  ctx.textBaseline = 'top';
  ctx.fillStyle = surface.text;
  ctx.font = `700 ${Math.round(fontBase * 1.15)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.fillText(board.name, isRtl ? canvas.width - Math.round(pxPerCm * 1.8) : Math.round(pxPerCm * 1.8), Math.round(pxPerCm * 1.1));
  ctx.fillStyle = surface.muted;
  ctx.font = `500 ${Math.round(fontBase * 0.82)}px "JetBrains Mono", "Cairo", sans-serif`;
  ctx.direction = 'ltr';
  ctx.textAlign = isRtl ? 'left' : 'right';
  ctx.fillText(
    `${board.widthCm} × ${board.heightCm} cm`,
    isRtl ? Math.round(pxPerCm * 1.8) : canvas.width - Math.round(pxPerCm * 1.8),
    Math.round(pxPerCm * 1.25),
  );
  ctx.restore();

  // Sort samples by zIndex cleanly & track calibration flags across the board
  const sortedItems = [...board.items].sort((a, b) => a.zIndex - b.zIndex);
  let hasCalibratedRealScale = false;
  let hasUncalibratedRealScale = false;

  for (const item of sortedItems) {
    const info = resolveSampleBoardItemInfo(item, designs, snapshots);
    const behavior = resolveSampleEffectiveBehavior(item, info);
    if (behavior.effectiveRenderMode === 'real_scale_flat') {
      if (info.calibrated) hasCalibratedRealScale = true;
      else hasUncalibratedRealScale = true;
    }

    const metrics = computeSampleScaleMetrics({
      boardWidthCm: board.widthCm,
      boardHeightCm: board.heightCm,
      canvasWidthPx: canvas.width,
      canvasHeightPx: canvas.height,
      sampleWidthCm: item.widthCm,
      sampleHeightCm: item.heightCm,
      unitWidthCm: info.unitWidthCm,
      unitLengthCm: info.unitLengthCm,
      calibrated: info.calibrated,
      displayMode: item.displayMode,
      imageSourceKind: item.imageSourceKind,
    });

    const sx = item.xCm * pxPerCm;
    const sy = item.yCm * pxPerCm;
    const sw = Math.max(12, metrics.sampleWidthPx);
    const sh = Math.max(12, metrics.sampleHeightPx);

    ctx.save();
    // Physical sample drop shadow
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = Math.max(6, Math.round(pxPerCm * 0.55));
    ctx.shadowOffsetX = Math.round(pxPerCm * 0.14);
    ctx.shadowOffsetY = Math.round(pxPerCm * 0.24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(sx, sy, sw, sh);
    ctx.restore();

    const img = info.preferredBlobId ? loadedImages[info.preferredBlobId] : undefined;

    ctx.save();
    ctx.beginPath();
    ctx.rect(sx, sy, sw, sh);
    ctx.clip();

    if (img) {
      if (behavior.effectiveRenderMode === 'real_scale_flat') {
        // ONLY flat designs (`clean_design`) tile at physical motifPeriodPxX × motifPeriodPxY
        const tileW = Math.max(4, metrics.motifPeriodPxX);
        const tileH = Math.max(4, metrics.motifPeriodPxY);
        const cols = Math.ceil(sw / tileW) + 1;
        const rows = Math.ceil(sh / tileH) + 1;
        for (let ry = 0; ry < rows; ry++) {
          for (let rx = 0; rx < cols; rx++) {
            ctx.drawImage(img, sx + rx * tileW, sy + ry * tileH, tileW, tileH);
          }
        }
      } else {
        // Full Product View OR Simulation Snapshot (Room/Roll3D): preserve aspect ratio cleanly, NEVER tile!
        const iw = Math.max(1, img.width);
        const ih = Math.max(1, img.height);
        const scale = Math.min(sw / iw, sh / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.fillStyle = surface.secondaryBg;
        ctx.fillRect(sx, sy, sw, sh);
        ctx.drawImage(img, sx + (sw - dw) * 0.5, sy + (sh - dh) * 0.5, dw, dh);
      }
    } else {
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(sx, sy, sw, sh);
    }

    // Subtle fabric thickness bevel frame (orange alert if uncalibrated real_scale or legacy snapshot conflict)
    const hasScaleWarning =
      (behavior.effectiveRenderMode === 'real_scale_flat' && !info.calibrated) ||
      behavior.hasLegacySnapshotRealScaleConflict;
    ctx.strokeStyle =
      selectedItemId === item.id
        ? '#F59E0B'
        : hasScaleWarning
          ? '#F97316'
          : 'rgba(15,23,42,0.22)';
    ctx.lineWidth = selectedItemId === item.id ? Math.max(3, pxPerCm * 0.22) : Math.max(1, pxPerCm * 0.08);
    ctx.strokeRect(sx, sy, sw, sh);
    ctx.restore();

    // Pin marker on preview when selected or pinned (never printed on export when selectedItemId is null and no guides)
    if (item.pinned && selectedItemId !== null) {
      ctx.save();
      ctx.fillStyle = '#0E7490';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      const r = Math.max(4, pxPerCm * 0.36);
      ctx.beginPath();
      ctx.arc(sx + sw - r * 1.6, sy + r * 1.6, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Caption cleanly BELOW the sample swatch (never covering the fabric texture)
    ctx.save();
    ctx.direction = isRtl ? 'rtl' : 'ltr';
    ctx.textBaseline = 'top';
    const captionY = sy + sh + Math.max(4, Math.round(pxPerCm * 0.28));
    const captionFont = Math.max(9, Math.round(fontBase * 0.78));
    ctx.fillStyle = surface.text;
    ctx.font = `700 ${captionFont}px "Cairo", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = isRtl ? 'right' : 'left';
    const titleStr =
      item.labelOverride?.trim() ||
      `${info.designName}${info.colorwayName ? ` · ${info.colorwayName}` : ''}`;
    ctx.fillText(titleStr, isRtl ? sx + sw : sx, captionY, sw);

    // Sub-line: real cm + explicit scale/simulation classification + real SKU/colorCode (only if present)
    const subParts: string[] = [`\u2066${item.widthCm}×${item.heightCm} cm\u2069`];
    if (behavior.effectiveRenderMode === 'full_image_simulation') {
      const simTag =
        info.snapshotSourceKind === 'roll_3d'
          ? locale === 'en'
            ? '3D Roll Snapshot (Full View)'
            : 'لقطة رول 3D · عرض كامل'
          : info.snapshotSourceKind === 'room_studio'
            ? locale === 'en'
              ? 'Room Snapshot (Full View)'
              : 'لقطة غرفة · عرض كامل'
            : locale === 'en'
              ? 'Simulation Snapshot (Full View)'
              : 'لقطة محاكاة · عرض كامل';
      subParts.push(simTag);
      if (behavior.hasLegacySnapshotRealScaleConflict) {
        subParts.push(locale === 'en' ? 'Legacy non-1:1' : 'سجل قديم غير مكرر');
      }
    } else if (behavior.effectiveRenderMode === 'full_product') {
      subParts.push(locale === 'en' ? 'Full View (Not Real Scale)' : 'منتج كامل');
    } else if (!info.calibrated) {
      subParts.push(locale === 'en' ? 'Uncalibrated (~)' : 'غير معاير · تقريبي');
    }
    if (item.showCodes) {
      if (info.sku) subParts.push(`\u2066SKU ${info.sku}\u2069`);
      if (info.colorCode) subParts.push(`\u2066${info.colorCode}\u2069`);
    }

    ctx.fillStyle = hasScaleWarning ? '#EA580C' : surface.muted;
    ctx.font = `500 ${Math.round(captionFont * 0.85)}px "JetBrains Mono", "Cairo", sans-serif`;
    ctx.fillText(subParts.join(' · '), isRtl ? sx + sw : sx, captionY + Math.round(captionFont * 1.28), sw);
    ctx.restore();
  }

  // Bottom physical calibration / board scale bar (never falsely claims confirmed 1:1 when uncalibrated/simulation-only)
  if (board.showScaleRuler) {
    const barCm = Math.min(10, Math.max(5, Math.floor(board.widthCm * 0.25)));
    const barPx = barCm * pxPerCm;
    const bx = Math.round(pxPerCm * 1.8);
    const by = canvas.height - Math.round(pxPerCm * 1.6);

    let rulerText = `BOARD GRID · ${barCm} cm`;
    if (hasCalibratedRealScale && !hasUncalibratedRealScale) {
      rulerText = `1:1 SCALE · ${barCm} cm`;
    } else if (hasCalibratedRealScale && hasUncalibratedRealScale) {
      rulerText = `BOARD GRID · ${barCm} cm (MIXED CALIBRATION)`;
    } else if (hasUncalibratedRealScale) {
      rulerText = `APPROX. GRID · ${barCm} cm (UNCALIBRATED)`;
    } else if (sortedItems.length > 0) {
      rulerText = `BOARD GRID · ${barCm} cm (FULL VIEW)`;
    }

    ctx.save();
    ctx.strokeStyle = surface.text;
    ctx.fillStyle = surface.text;
    ctx.lineWidth = Math.max(2, Math.round(pxPerCm * 0.12));
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + barPx, by);
    ctx.moveTo(bx, by - Math.round(pxPerCm * 0.3));
    ctx.lineTo(bx, by + Math.round(pxPerCm * 0.1));
    ctx.moveTo(bx + barPx, by - Math.round(pxPerCm * 0.3));
    ctx.lineTo(bx + barPx, by + Math.round(pxPerCm * 0.1));
    ctx.stroke();

    ctx.font = `700 ${Math.max(10, Math.round(fontBase * 0.78))}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(rulerText, bx, by - Math.round(pxPerCm * 0.25));
    ctx.restore();
  }

  // Interactive alignment snap guides (drawn ONLY during active manual drag preview)
  if (activeGuides && activeGuides.length > 0) {
    ctx.save();
    ctx.strokeStyle = '#06B6D4';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    for (const g of activeGuides) {
      const p = g.posCm * pxPerCm;
      ctx.beginPath();
      if (g.axis === 'x') {
        ctx.moveTo(p, 0);
        ctx.lineTo(p, canvas.height);
      } else {
        ctx.moveTo(0, p);
        ctx.lineTo(canvas.width, p);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  return canvas;
}

````


### Catalog page sizing, source metadata and rendering; only current book page types and style

- Original: [`src/engines/catalog/catalogDesignerEngine.ts:1–733`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/catalog/catalogDesignerEngine.ts#L1-L733)
- Blob SHA: `f7597adb16621ba91d32d9d8abd7288f3c30a794`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import type {
  CarpetCatalogDoc,
  CatalogEntryItem,
  CatalogPageRecord,
  CatalogPageSizePreset,
  CatalogPageTemplate,
  CatalogThemePreset,
  DesignCalibrationStatus,
  DesignInputType,
  DesignOutputSnapshot,
  DesignRecord,
} from '../../types';

export interface CatalogPageSizeSpec {
  id: CatalogPageSizePreset;
  labelAr: string;
  labelEn: string;
  labelTr: string;
  widthMm: number;
  heightMm: number;
}

export const CATALOG_PAGE_PRESETS: Record<Exclude<CatalogPageSizePreset, 'custom'>, CatalogPageSizeSpec> = {
  a4_portrait: {
    id: 'a4_portrait',
    labelAr: 'A4 عمودي (210 × 297 مم)',
    labelEn: 'A4 Portrait (210 × 297 mm)',
    labelTr: 'A4 Dikey (210 × 297 mm)',
    widthMm: 210,
    heightMm: 297,
  },
  a4_landscape: {
    id: 'a4_landscape',
    labelAr: 'A4 أفقي (297 × 210 مم)',
    labelEn: 'A4 Landscape (297 × 210 mm)',
    labelTr: 'A4 Yatay (297 × 210 mm)',
    widthMm: 297,
    heightMm: 210,
  },
  a3_portrait: {
    id: 'a3_portrait',
    labelAr: 'A3 عمودي (297 × 420 مم)',
    labelEn: 'A3 Portrait (297 × 420 mm)',
    labelTr: 'A3 Dikey (297 × 420 mm)',
    widthMm: 297,
    heightMm: 420,
  },
  a3_landscape: {
    id: 'a3_landscape',
    labelAr: 'A3 أفقي (420 × 297 مم)',
    labelEn: 'A3 Landscape (420 × 297 mm)',
    labelTr: 'A3 Yatay (420 × 297 mm)',
    widthMm: 420,
    heightMm: 297,
  },
};

export function mmToPt(mm: number): number {
  return (mm * 72) / 25.4;
}

export function mmToPx(mm: number, dpi = 150): number {
  return Math.max(200, Math.round((mm / 25.4) * dpi));
}

export function resolveCatalogPageDimensionsMm(catalog: Pick<CarpetCatalogDoc, 'pageSize' | 'customWidthMm' | 'customHeightMm'>): {
  widthMm: number;
  heightMm: number;
  widthPt: number;
  heightPt: number;
} {
  let widthMm = 210;
  let heightMm = 297;
  if (catalog.pageSize === 'custom') {
    widthMm = Math.max(100, Math.min(800, Number(catalog.customWidthMm) || 210));
    heightMm = Math.max(100, Math.min(800, Number(catalog.customHeightMm) || 297));
  } else {
    const preset = CATALOG_PAGE_PRESETS[catalog.pageSize] ?? CATALOG_PAGE_PRESETS.a4_portrait;
    widthMm = preset.widthMm;
    heightMm = preset.heightMm;
  }
  return {
    widthMm,
    heightMm,
    widthPt: mmToPt(widthMm),
    heightPt: mmToPt(heightMm),
  };
}

export interface CatalogEntryResolved {
  entry: CatalogEntryItem;
  designMissing: boolean;
  designName: string;
  /** Strictly empty "" when user left SKU blank (never injected FL-* fallback). */
  sku: string;
  colorwayName: string;
  /** Strictly empty "" when no colorCode exists. */
  colorCode: string;
  inputType: DesignInputType;
  calibrationStatus: DesignCalibrationStatus;
  unitWidthCm: number;
  unitLengthCm: number;
  sourceLabelAr: string;
  sourceLabelEn: string;
  sourceLabelTr: string;
  imageSourceKind: 'clean_design' | 'roll_3d' | 'room_studio';
  isSimulatedLighting: boolean;
  preferredBlobId: string | null;
}

export function resolveCatalogEntryMetadata(
  entry: CatalogEntryItem,
  designs: DesignRecord[],
  snapshots: DesignOutputSnapshot[],
): CatalogEntryResolved {
  const design = designs.find((d) => d.id === entry.designId) ?? null;
  const snap =
    entry.imageSourceKind === 'snapshot' && entry.snapshotId
      ? snapshots.find((s) => s.id === entry.snapshotId) ?? null
      : null;

  if (!design && !snap) {
    return {
      entry,
      designMissing: true,
      designName: 'مرجع تصميم غير موجود',
      sku: '',
      colorwayName: '',
      colorCode: '',
      inputType: 'repeat_unit',
      calibrationStatus: 'uncalibrated',
      unitWidthCm: 100,
      unitLengthCm: 100,
      sourceLabelAr: 'مرجع مفقود',
      sourceLabelEn: 'Missing Design',
      sourceLabelTr: 'Eksik Tasarım',
      imageSourceKind: 'clean_design',
      isSimulatedLighting: false,
      preferredBlobId: null,
    };
  }

  const colorway =
    design && entry.colorwayId
      ? design.colorways.find((c) => c.id === entry.colorwayId) ?? null
      : null;

  const sku = design ? (design.sku || '').trim() : (snap?.sku || '').trim();
  const rawColorCode = colorway?.code ?? design?.colorCode ?? snap?.colorCode ?? '';
  const colorCode = rawColorCode.trim();
  const colorwayName = colorway?.name ?? snap?.colorwayName ?? '';

  if (snap) {
    return {
      entry,
      designMissing: !design,
      designName: design?.name ?? snap.designName,
      sku,
      colorwayName,
      colorCode,
      inputType: design?.inputType ?? snap.inputType,
      calibrationStatus:
        design?.calibrationStatus ?? (snap.calibrated ? 'calibrated' : 'uncalibrated'),
      unitWidthCm: design?.widthCm ?? snap.unitWidthCm,
      unitLengthCm: design?.lengthCm ?? snap.unitLengthCm,
      imageSourceKind: snap.sourceKind,
      isSimulatedLighting: snap.isSimulatedLighting,
      sourceLabelAr:
        snap.sourceKind === 'roll_3d'
          ? snap.isSimulatedLighting
            ? 'لقطة رول 3D (إضاءة محاكاة)'
            : 'لقطة رول 3D (لون محايد)'
          : snap.isSimulatedLighting
            ? 'لقطة استوديو الغرف (محاكاة)'
            : 'لقطة استوديو الغرف (نظيفة)',
      sourceLabelEn:
        snap.sourceKind === 'roll_3d'
          ? snap.isSimulatedLighting
            ? 'Roll 3D (Simulated)'
            : 'Roll 3D (Neutral)'
          : snap.isSimulatedLighting
            ? 'Studio Room (Simulated)'
            : 'Studio Room (Clean)',
      sourceLabelTr:
        snap.sourceKind === 'roll_3d' ? '3D Rulo Görüntüsü' : 'Oda Stüdyosu Görüntüsü',
      preferredBlobId: snap.blobRef.blobId,
    };
  }

  const blobId =
    colorway?.previewBlobRef?.blobId ??
    design?.editorDoc?.flattenedBlobRef?.blobId ??
    design?.preparedBlobRef?.blobId ??
    design?.originalBlobRef.blobId ??
    null;

  return {
    entry,
    designMissing: false,
    designName: design!.name,
    sku,
    colorwayName,
    colorCode,
    inputType: design!.inputType,
    calibrationStatus: design!.calibrationStatus,
    unitWidthCm: design!.widthCm,
    unitLengthCm: design!.lengthCm,
    imageSourceKind: 'clean_design',
    isSimulatedLighting: false,
    sourceLabelAr: 'تصميم نظيف (ملف التصميم)',
    sourceLabelEn: 'Clean Design Source',
    sourceLabelTr: 'Temiz Tasarım Kaynağı',
    preferredBlobId: blobId,
  };
}

export interface CatalogTocRow {
  pageId: string;
  title: string;
  bookPageNumber: number;
  entryCount: number;
  template: CatalogPageTemplate;
}

export type ComputedCatalogBookPage =
  | {
      kind: 'cover';
      bookPageNumber: number;
      title: string;
    }
  | {
      kind: 'toc';
      bookPageNumber: number;
      title: string;
      rows: CatalogTocRow[];
    }
  | {
      kind: 'content';
      bookPageNumber: number;
      pageIndex: number;
      page: CatalogPageRecord;
    };

export function computeCatalogBookPages(catalog: CarpetCatalogDoc): ComputedCatalogBookPage[] {
  const result: ComputedCatalogBookPage[] = [
    {
      kind: 'cover',
      bookPageNumber: 1,
      title: catalog.name,
    },
  ];
  const contentStartPage = catalog.includeToc ? 3 : 2;
  const tocRows: CatalogTocRow[] = catalog.pages.map((p, idx) => ({
    pageId: p.id,
    title: p.title || `Page ${idx + 1}`,
    bookPageNumber: contentStartPage + idx,
    entryCount: p.entries.length,
    template: p.template,
  }));
  if (catalog.includeToc) {
    result.push({
      kind: 'toc',
      bookPageNumber: 2,
      title: 'Table of Contents',
      rows: tocRows,
    });
  }
  catalog.pages.forEach((p, idx) => {
    result.push({
      kind: 'content',
      bookPageNumber: contentStartPage + idx,
      pageIndex: idx,
      page: p,
    });
  });
  return result;
}

export function getSpreadNavigationOrder(isRtl: boolean): {
  /** Key to press to turn forward (+1 page/spread). */
  forwardKey: 'ArrowLeft' | 'ArrowRight';
  /** Key to press to turn backward (-1 page/spread). */
  backwardKey: 'ArrowLeft' | 'ArrowRight';
  /** Drag delta X threshold sign: negative delta turns forward in LTR, positive turns forward in RTL. */
  dragForwardSign: -1 | 1;
} {
  return isRtl
    ? { forwardKey: 'ArrowLeft', backwardKey: 'ArrowRight', dragForwardSign: 1 }
    : { forwardKey: 'ArrowRight', backwardKey: 'ArrowLeft', dragForwardSign: -1 };
}

export function reorderArrayItem<T>(arr: T[], fromIdx: number, toIdx: number): T[] {
  if (
    fromIdx < 0 ||
    toIdx < 0 ||
    fromIdx >= arr.length ||
    toIdx >= arr.length ||
    fromIdx === toIdx
  ) {
    return arr;
  }
  const copy = [...arr];
  const [moved] = copy.splice(fromIdx, 1);
  copy.splice(toIdx, 0, moved);
  return copy;
}

export function createDefaultCatalogDoc(name = 'كتالوج السجاد 2026'): CarpetCatalogDoc {
  const now = new Date().toISOString();
  return {
    id: `cat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    collectionSubtitle: 'تشكيلة التصاميم والتوليفات المعتمدة',
    brandName: 'ROKA Carpet Studio',
    logoBlobRef: null,
    includeToc: true,
    pageSize: 'a4_portrait',
    customWidthMm: 210,
    customHeightMm: 297,
    marginMm: 14,
    themePreset: 'light_editorial',
    pages: [],
    createdAt: now,
    updatedAt: now,
  };
}

interface ThemeColors {
  bg: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  coverBg: string;
  coverText: string;
}

const CATALOG_THEME_COLORS: Record<CatalogThemePreset, ThemeColors> = {
  light_editorial: {
    bg: '#FAF8F5',
    cardBg: '#FFFFFF',
    cardBorder: '#E2DDD5',
    textPrimary: '#18181B',
    textSecondary: '#52525B',
    accent: '#9A6E28',
    coverBg: '#16181D',
    coverText: '#F8FAFC',
  },
  dark_luxury: {
    bg: '#0E1117',
    cardBg: '#161B22',
    cardBorder: '#2A313D',
    textPrimary: '#F4F4F5',
    textSecondary: '#A1A1AA',
    accent: '#D4A853',
    coverBg: '#090B0E',
    coverText: '#FAFAFA',
  },
  minimal_arch: {
    bg: '#F4F5F7',
    cardBg: '#FFFFFF',
    cardBorder: '#D4D8DF',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    accent: '#0F766E',
    coverBg: '#0F172A',
    coverText: '#F8FAFC',
  },
};

function drawImageContained(
  ctx: CanvasRenderingContext2D,
  img: CanvasImageSource & { width: number; height: number },
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const iw = Math.max(1, img.width);
  const ih = Math.max(1, img.height);
  const scale = Math.min(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = x + (w - dw) * 0.5;
  const dy = y + (h - dh) * 0.5;
  ctx.drawImage(img, dx, dy, dw, dh);
}

function drawTruncatedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  align: CanvasTextAlign = 'left',
): void {
  let s = text;
  if (ctx.measureText(s).width <= maxWidth) {
    ctx.textAlign = align;
    ctx.fillText(s, x, y);
    return;
  }
  while (s.length > 2 && ctx.measureText(`${s}…`).width > maxWidth) {
    s = s.slice(0, -1);
  }
  ctx.textAlign = align;
  ctx.fillText(`${s}…`, x, y);
}

export interface RenderCatalogPageParams {
  catalog: CarpetCatalogDoc;
  computedPage: ComputedCatalogBookPage;
  widthPx: number;
  heightPx: number;
  designs: DesignRecord[];
  snapshots: DesignOutputSnapshot[];
  loadedImages: Record<string, HTMLImageElement | HTMLCanvasElement>;
  locale?: 'ar' | 'en' | 'tr';
  showSafeGuides?: boolean;
}

export function renderCatalogBookPageToCanvas(params: RenderCatalogPageParams): HTMLCanvasElement {
  const {
    catalog,
    computedPage,
    widthPx,
    heightPx,
    designs,
    snapshots,
    loadedImages,
    locale = 'ar',
    showSafeGuides = false,
  } = params;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(240, Math.round(widthPx));
  canvas.height = Math.max(240, Math.round(heightPx));
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const isRtl = locale === 'ar';
  const theme = CATALOG_THEME_COLORS[catalog.themePreset] ?? CATALOG_THEME_COLORS.light_editorial;
  const dims = resolveCatalogPageDimensionsMm(catalog);
  const pxPerMm = canvas.width / dims.widthMm;
  const marginPx = Math.max(12, Math.round(catalog.marginMm * pxPerMm));
  const safeW = canvas.width - marginPx * 2;
  const safeH = canvas.height - marginPx * 2;
  const fontBase = Math.max(12, Math.round(canvas.width * 0.017));

  ctx.direction = isRtl ? 'rtl' : 'ltr';
  ctx.textBaseline = 'top';

  if (computedPage.kind === 'cover') {
    ctx.fillStyle = theme.coverBg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle geometric border inside safe area
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = Math.max(2, Math.round(pxPerMm * 0.6));
    ctx.strokeRect(marginPx, marginPx, safeW, safeH);

    // Logo at top if uploaded
    let contentTopY = marginPx + safeH * 0.12;
    const logoImg = catalog.logoBlobRef ? loadedImages[catalog.logoBlobRef.blobId] : undefined;
    if (logoImg) {
      const logoH = Math.round(safeH * 0.13);
      const logoW = Math.round(safeW * 0.36);
      drawImageContained(ctx, logoImg, marginPx + (safeW - logoW) * 0.5, contentTopY, logoW, logoH);
      contentTopY += logoH + Math.round(safeH * 0.06);
    } else if (catalog.brandName.trim()) {
      ctx.fillStyle = theme.accent;
      ctx.font = `700 ${Math.round(fontBase * 1.1)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(catalog.brandName.trim(), canvas.width * 0.5, contentTopY);
      contentTopY += Math.round(fontBase * 2.5);
    }

    // Main title
    ctx.fillStyle = theme.coverText;
    ctx.font = `700 ${Math.round(fontBase * 2.4)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    drawTruncatedText(ctx, catalog.name, canvas.width * 0.5, contentTopY + safeH * 0.08, safeW * 0.86, 'center');

    // Subtitle
    ctx.fillStyle = '#CBD5E1';
    ctx.font = `500 ${Math.round(fontBase * 1.15)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
    drawTruncatedText(
      ctx,
      catalog.collectionSubtitle,
      canvas.width * 0.5,
      contentTopY + safeH * 0.20,
      safeW * 0.82,
      'center',
    );

    // Featured cover strip using first catalog entry image if any
    const firstEntry = catalog.pages[0]?.entries[0];
    if (firstEntry) {
      const resolved = resolveCatalogEntryMetadata(firstEntry, designs, snapshots);
      const coverThumb = resolved.preferredBlobId ? loadedImages[resolved.preferredBlobId] : undefined;
      if (coverThumb) {
        const boxY = contentTopY + safeH * 0.30;
        const boxH = safeH * 0.34;
        const boxW = safeW * 0.72;
        const boxX = marginPx + (safeW - boxW) * 0.5;
        ctx.fillStyle = '#0B0F15';
        ctx.fillRect(boxX, boxY, boxW, boxH);
        drawImageContained(ctx, coverThumb, boxX + 8, boxY + 8, boxW - 16, boxH - 16);
      }
    }

    // Bottom catalog summary
    const pageSummary =
      locale === 'en'
        ? `${catalog.pages.length} Pages · Print-Ready Format (${Math.round(dims.widthMm)}×${Math.round(dims.heightMm)} mm)`
        : locale === 'tr'
          ? `${catalog.pages.length} Sayfa · (${Math.round(dims.widthMm)}×${Math.round(dims.heightMm)} mm)`
          : `${catalog.pages.length} صفحات محتوى · المقاس (${Math.round(dims.widthMm)}×${Math.round(dims.heightMm)} مم)`;
    ctx.fillStyle = '#94A3B8';
    ctx.font = `500 ${Math.round(fontBase * 0.9)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(pageSummary, canvas.width * 0.5, marginPx + safeH - fontBase * 1.8);
  } else if (computedPage.kind === 'toc') {
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = theme.textPrimary;
    ctx.font = `700 ${Math.round(fontBase * 1.7)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
    const heading =
      locale === 'en' ? 'Table of Contents' : locale === 'tr' ? 'İçindekiler' : 'فهرس المحتويات';
    drawTruncatedText(
      ctx,
      heading,
      isRtl ? canvas.width - marginPx : marginPx,
      marginPx,
      safeW,
      isRtl ? 'right' : 'left',
    );

    ctx.fillStyle = theme.accent;
    ctx.fillRect(marginPx, marginPx + fontBase * 2.5, safeW, Math.max(2, Math.round(pxPerMm * 0.4)));

    let rowY = marginPx + fontBase * 3.8;
    const rowStep = Math.min(Math.round(fontBase * 2.8), Math.floor((safeH - fontBase * 6) / Math.max(1, computedPage.rows.length)));
    computedPage.rows.forEach((r, idx) => {
      ctx.fillStyle = idx % 2 === 0 ? theme.cardBg : theme.bg;
      ctx.fillRect(marginPx, rowY - 4, safeW, rowStep - 6);

      ctx.fillStyle = theme.textPrimary;
      ctx.font = `600 ${Math.round(fontBase * 0.95)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
      const label = `${idx + 1}. ${r.title}`;
      drawTruncatedText(
        ctx,
        label,
        isRtl ? canvas.width - marginPx - 12 : marginPx + 12,
        rowY + 4,
        safeW * 0.72,
        isRtl ? 'right' : 'left',
      );

      ctx.fillStyle = theme.accent;
      ctx.font = `700 ${Math.round(fontBase * 0.95)}px "JetBrains Mono", monospace`;
      ctx.textAlign = isRtl ? 'left' : 'right';
      ctx.fillText(
        `${locale === 'ar' ? 'ص ' : 'p.'}${r.bookPageNumber}`,
        isRtl ? marginPx + 12 : canvas.width - marginPx - 12,
        rowY + 4,
      );
      rowY += rowStep;
    });
  } else {
    // Content Page
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const headerH = Math.round(fontBase * 2.8);
    const footerH = Math.round(fontBase * 1.8);
    const bodyTop = marginPx + headerH;
    const bodyH = safeH - headerH - footerH;

    // Header bar
    ctx.fillStyle = theme.textPrimary;
    ctx.font = `700 ${Math.round(fontBase * 1.35)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
    drawTruncatedText(
      ctx,
      computedPage.page.title,
      isRtl ? canvas.width - marginPx : marginPx,
      marginPx,
      safeW * 0.74,
      isRtl ? 'right' : 'left',
    );
    ctx.fillStyle = theme.textSecondary;
    ctx.font = `500 ${Math.round(fontBase * 0.8)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
    drawTruncatedText(
      ctx,
      catalog.brandName || catalog.name,
      isRtl ? marginPx : canvas.width - marginPx,
      marginPx + fontBase * 0.3,
      safeW * 0.24,
      isRtl ? 'left' : 'right',
    );

    ctx.fillStyle = theme.cardBorder;
    ctx.fillRect(marginPx, bodyTop - Math.round(fontBase * 0.5), safeW, 1);

    const entries = computedPage.page.entries;
    if (entries.length === 0) {
      ctx.fillStyle = theme.textSecondary;
      ctx.font = `500 ${fontBase}px "Cairo", "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(
        locale === 'en' ? 'No designs placed on this page yet' : 'لم تُضف تصاميم في هذه الصفحة بعد',
        canvas.width * 0.5,
        bodyTop + bodyH * 0.45,
      );
    } else {
      const tpl = computedPage.page.template;
      const cols =
        tpl === 'hero_showcase' || entries.length === 1
          ? 1
          : tpl === 'comparison_pair'
            ? 2
            : entries.length <= 2
              ? 2
              : entries.length <= 4
                ? 2
                : 3;
      const rows = Math.max(1, Math.ceil(entries.length / cols));
      const gap = Math.round(Math.max(10, safeW * 0.024));
      const cellW = (safeW - gap * (cols - 1)) / cols;
      const cellH = Math.min(bodyH, (bodyH - gap * (rows - 1)) / rows);

      entries.forEach((entry, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const visualCol = isRtl ? cols - 1 - col : col;
        const cx = marginPx + visualCol * (cellW + gap);
        const cy = bodyTop + row * (cellH + gap);

        // Card container
        ctx.fillStyle = theme.cardBg;
        ctx.strokeStyle = theme.cardBorder;
        ctx.lineWidth = 1;
        ctx.fillRect(cx, cy, cellW, cellH);
        ctx.strokeRect(cx, cy, cellW, cellH);

        const pad = Math.max(8, Math.round(cellW * 0.04));
        const metaAreaH = Math.max(fontBase * 4.4, Math.min(Math.round(cellH * 0.30), fontBase * 5.6));
        const imgBoxH = Math.max(40, cellH - pad * 2 - metaAreaH);

        const info = resolveCatalogEntryMetadata(entry, designs, snapshots);
        const img = info.preferredBlobId ? loadedImages[info.preferredBlobId] : undefined;

        if (img) {
          drawImageContained(ctx, img, cx + pad, cy + pad, cellW - pad * 2, imgBoxH);
        } else {
          ctx.fillStyle = '#E2E8F0';
          ctx.fillRect(cx + pad, cy + pad, cellW - pad * 2, imgBoxH);
        }

        // Metadata strictly BELOW image (never overlapping artwork)
        const textY = cy + pad + imgBoxH + Math.round(fontBase * 0.45);
        const textX = isRtl ? cx + cellW - pad : cx + pad;
        const textAlign: CanvasTextAlign = isRtl ? 'right' : 'left';
        const lineFont = Math.max(10, Math.round(fontBase * (cols >= 3 ? 0.78 : 0.92)));

        ctx.fillStyle = theme.textPrimary;
        ctx.font = `700 ${lineFont}px "Cairo", "Plus Jakarta Sans", sans-serif`;
        drawTruncatedText(
          ctx,
          entry.customCaption?.trim() || `${info.designName}${info.colorwayName ? ` · ${info.colorwayName}` : ''}`,
          textX,
          textY,
          cellW - pad * 2,
          textAlign,
        );

        // Real SKU + ColorCode ONLY when non-empty
        const codeParts: string[] = [];
        if (entry.showCodes) {
          if (info.sku) codeParts.push(`\u2066SKU: ${info.sku}\u2069`);
          if (info.colorCode) codeParts.push(`${locale === 'ar' ? 'كود اللون' : 'Color'}: \u2066${info.colorCode}\u2069`);
        }
        const dimLabel =
          info.calibrationStatus === 'calibrated'
            ? `\u2066${info.unitWidthCm}×${info.unitLengthCm} cm\u2069`
            : locale === 'en'
              ? 'Uncalibrated'
              : 'غير معاير';

        ctx.fillStyle = theme.textSecondary;
        ctx.font = `500 ${Math.round(lineFont * 0.86)}px "JetBrains Mono", "Cairo", sans-serif`;
        drawTruncatedText(
          ctx,
          codeParts.length > 0 ? `${codeParts.join(' · ')} · ${dimLabel}` : dimLabel,
          textX,
          textY + Math.round(lineFont * 1.45),
          cellW - pad * 2,
          textAlign,
        );

        // Source & lighting status line
        ctx.fillStyle = info.isSimulatedLighting ? theme.accent : theme.textSecondary;
        ctx.font = `600 ${Math.round(lineFont * 0.78)}px "Cairo", "Plus Jakarta Sans", sans-serif`;
        drawTruncatedText(
          ctx,
          locale === 'en' ? info.sourceLabelEn : locale === 'tr' ? info.sourceLabelTr : info.sourceLabelAr,
          textX,
          textY + Math.round(lineFont * 2.85),
          cellW - pad * 2,
          textAlign,
        );
      });
    }

    // Footer page number
    ctx.fillStyle = theme.textSecondary;
    ctx.font = `500 ${Math.round(fontBase * 0.82)}px "JetBrains Mono", "Cairo", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(`${computedPage.bookPageNumber}`, canvas.width * 0.5, marginPx + safeH - fontBase * 1.1);
  }

  if (showSafeGuides) {
    ctx.save();
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(marginPx, marginPx, safeW, safeH);
    ctx.restore();
  }

  return canvas;
}
````


### Pure PDF page dimensions, optional internal reference for existing print

- Original: [`src/engines/catalog/pdfWriter.ts:1–194`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/catalog/pdfWriter.ts#L1-L194)
- Blob SHA: `09ae7e453fdcf88716d7a483360c3bbb2730e886`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
/**
 * Pure TypeScript multi-page PDF 1.4 binary writer embedding RGB JPEG page streams.
 * Zero external runtime dependencies; produces valid %PDF-1.4 files with exact xref offsets.
 */

export interface PdfJpegPageInput {
  jpegBytes: Uint8Array;
  pixelWidth: number;
  pixelHeight: number;
  /** Physical PDF page width in PostScript points (1 inch = 72 pt). */
  pageWidthPt: number;
  /** Physical PDF page height in PostScript points (1 inch = 72 pt). */
  pageHeightPt: number;
}

function concatUint8Arrays(chunks: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return out;
}

function asciiBytes(text: string): Uint8Array {
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) {
    bytes[i] = text.charCodeAt(i) & 0xff;
  }
  return bytes;
}

function formatPt(v: number): string {
  return Number.isFinite(v) ? v.toFixed(2) : '595.28';
}

export function buildPdfBinaryFromJpegPages(pages: PdfJpegPageInput[]): Uint8Array {
  if (!Array.isArray(pages) || pages.length === 0) {
    throw new Error('Cannot build PDF: at least one rendered page is required.');
  }

  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    if (!(p.jpegBytes instanceof Uint8Array) || p.jpegBytes.length < 4) {
      throw new Error(`Invalid JPEG stream on PDF page ${i + 1}.`);
    }
    if (!Number.isFinite(p.pixelWidth) || p.pixelWidth <= 0 || !Number.isFinite(p.pixelHeight) || p.pixelHeight <= 0) {
      throw new Error(`Invalid pixel dimensions on PDF page ${i + 1}.`);
    }
    if (!Number.isFinite(p.pageWidthPt) || p.pageWidthPt <= 0 || !Number.isFinite(p.pageHeightPt) || p.pageHeightPt <= 0) {
      throw new Error(`Invalid physical point dimensions on PDF page ${i + 1}.`);
    }
  }

  // Object layout:
  // 1: Catalog (/Pages 2 0 R)
  // 2: Pages (/Count N /Kids [...])
  // Per page index p (0..N-1):
  //   pageObj = 3 + p * 3
  //   contentObj = 4 + p * 3
  //   imageObj = 5 + p * 3
  const pageCount = pages.length;
  const totalObjects = 2 + pageCount * 3;
  const chunks: Uint8Array[] = [];
  const offsets: number[] = new Array(totalObjects + 1).fill(0);
  let byteCursor = 0;

  const pushChunk = (bytes: Uint8Array) => {
    chunks.push(bytes);
    byteCursor += bytes.length;
  };
  const pushAscii = (str: string) => pushChunk(asciiBytes(str));

  // PDF 1.4 Header + binary comment line (> 127 bytes to signal binary body)
  pushAscii('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

  // Obj 1: Catalog
  offsets[1] = byteCursor;
  pushAscii('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // Obj 2: Pages tree
  const kidRefs: string[] = [];
  for (let i = 0; i < pageCount; i++) {
    kidRefs.push(`${3 + i * 3} 0 R`);
  }
  offsets[2] = byteCursor;
  pushAscii(`2 0 obj\n<< /Type /Pages /Kids [ ${kidRefs.join(' ')} ] /Count ${pageCount} >>\nendobj\n`);

  // Pages, Contents, Images
  for (let i = 0; i < pageCount; i++) {
    const p = pages[i];
    const pageObjId = 3 + i * 3;
    const contentObjId = 4 + i * 3;
    const imageObjId = 5 + i * 3;

    const drawStreamText = `q\n${formatPt(p.pageWidthPt)} 0 0 ${formatPt(p.pageHeightPt)} 0 0 cm\n/Im0 Do\nQ\n`;
    const drawStreamBytes = asciiBytes(drawStreamText);

    // Page object
    offsets[pageObjId] = byteCursor;
    pushAscii(
      `${pageObjId} 0 obj\n` +
        `<< /Type /Page /Parent 2 0 R /MediaBox [ 0 0 ${formatPt(p.pageWidthPt)} ${formatPt(p.pageHeightPt)} ] ` +
        `/Resources << /XObject << /Im0 ${imageObjId} 0 R >> >> /Contents ${contentObjId} 0 R >>\n` +
        `endobj\n`,
    );

    // Content stream
    offsets[contentObjId] = byteCursor;
    pushAscii(
      `${contentObjId} 0 obj\n<< /Length ${drawStreamBytes.length} >>\nstream\n`,
    );
    pushChunk(drawStreamBytes);
    pushAscii('endstream\nendobj\n');

    // Image XObject (DCTDecode JPEG)
    offsets[imageObjId] = byteCursor;
    pushAscii(
      `${imageObjId} 0 obj\n` +
        `<< /Type /XObject /Subtype /Image /Width ${Math.round(p.pixelWidth)} /Height ${Math.round(p.pixelHeight)} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpegBytes.length} >>\n` +
        `stream\n`,
    );
    pushChunk(p.jpegBytes);
    pushAscii('\nendstream\nendobj\n');
  }

  // Xref table
  const xrefStartOffset = byteCursor;
  pushAscii(`xref\n0 ${totalObjects + 1}\n`);
  pushAscii('0000000000 65535 f \n');
  for (let objId = 1; objId <= totalObjects; objId++) {
    const padded = String(offsets[objId]).padStart(10, '0');
    pushAscii(`${padded} 00000 n \n`);
  }

  // Trailer & EOF
  pushAscii(
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefStartOffset}\n%%EOF\n`,
  );

  return concatUint8Arrays(chunks);
}

export async function canvasToJpegBytes(
  canvas: HTMLCanvasElement,
  quality = 0.92,
): Promise<{ jpegBytes: Uint8Array; pixelWidth: number; pixelHeight: number }> {
  const blob: Blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b && b.size > 0) resolve(b);
        else reject(new Error('Failed to encode canvas to JPEG'));
      },
      'image/jpeg',
      quality,
    );
  });
  const ab = await blob.arrayBuffer();
  return {
    jpegBytes: new Uint8Array(ab),
    pixelWidth: canvas.width,
    pixelHeight: canvas.height,
  };
}

export async function exportCanvasesToPdfBlob(
  pages: Array<{ canvas: HTMLCanvasElement; widthPt: number; heightPt: number }>,
  jpegQuality = 0.92,
): Promise<{ blob: Blob; byteLength: number; pageCount: number }> {
  const encoded: PdfJpegPageInput[] = [];
  for (const item of pages) {
    const { jpegBytes, pixelWidth, pixelHeight } = await canvasToJpegBytes(item.canvas, jpegQuality);
    encoded.push({
      jpegBytes,
      pixelWidth,
      pixelHeight,
      pageWidthPt: item.widthPt,
      pageHeightPt: item.heightPt,
    });
  }
  const pdfBytes = buildPdfBinaryFromJpegPages(encoded);
  const exactCopy = new Uint8Array(pdfBytes.byteLength);
  exactCopy.set(pdfBytes);
  const blob = new Blob([exactCopy.buffer], { type: 'application/pdf' });
  return {
    blob,
    byteLength: pdfBytes.byteLength,
    pageCount: encoded.length,
  };
}
````



## 6. الحفظ والتراجع والتحقق من ملفات المشروع

قارن آلية atomic transaction مع saveToDB الحالية؛ لا تغيّر DB name ولا schema. معاملات idbSetBatch وidbSaveKvAndBlobsAtomic تبين كيف تنتظر transaction.oncomplete لا request. لا تفرض فصل الصور Blob store؛ استخدم الموجود. احتفظ بالمشروع السابق قبل validation والرسم التجريبي. validateAndMigrateProject يطبق مخطط Carpet Design فقط، ولا يستورد BackupEnvelope ROKA. المقتطفات التالية تبين منطق التحقق وتحديد حجم التصدير وسلامة المراجع؛ دوال ROKA المرتبطة بالـ editorDoc/approval/QR أو مشاريع متعددة تبقى خارج التنفيذ. لا تسمح باستبدال البيانات حتى يتحقق الإصدار والأبعاد ومعرفات التصاميم والتوليفات والمناطق والعينات وصفحاتها وسلامة الصور.


### Atomic IndexedDB transaction and binary-safe persistence — do NOT copy DB names or schema

- Original: [`src/services/storage/indexedDb.ts:1–396`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/storage/indexedDb.ts#L1-L396)
- Blob SHA: `910922c572344a4cc11ac32671f14cbae5e7c5ef`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import { UiPreferences } from '../../types';

const DB_NAME = 'FloorPulseAI_DB';
const DB_VERSION = 3;
const STORE_NAME = 'kv_store';
export const DESIGN_BLOBS_STORE = 'design_blobs';

const UI_PREFS_KEY = 'floorpulse_ui_prefs_v2';

export interface StorageResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export interface StoredBlobEntry {
  blob: Blob;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
}

let cachedDb: IDBDatabase | null = null;
let openPromise: Promise<IDBDatabase> | null = null;

function openDatabase(): Promise<IDBDatabase> {
  if (cachedDb) return Promise.resolve(cachedDb);
  if (openPromise) return openPromise;

  openPromise = new Promise<IDBDatabase>((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('المتصفح الحالي لا يدعم قاعدة البيانات المحلية IndexedDB.'));
      return;
    }

    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
      if (!db.objectStoreNames.contains(DESIGN_BLOBS_STORE)) {
        db.createObjectStore(DESIGN_BLOBS_STORE);
      }
    };
    req.onsuccess = () => {
      cachedDb = req.result;
      cachedDb.onclose = () => {
        cachedDb = null;
        openPromise = null;
      };
      cachedDb.onversionchange = () => {
        cachedDb?.close();
        cachedDb = null;
        openPromise = null;
      };
      resolve(cachedDb);
    };
    req.onerror = () => {
      openPromise = null;
      reject(req.error ?? new Error('تعذر فتح قاعدة البيانات المحلية IndexedDB.'));
    };
    req.onblocked = () => {
      openPromise = null;
      reject(new Error('تم حجب فتح IndexedDB بسبب تبويب آخر مفتوح.'));
    };
  });

  return openPromise;
}

export async function idbGet<T>(key: string): Promise<StorageResult<T | undefined>> {
  try {
    const db = await openDatabase();
    return await new Promise<StorageResult<T | undefined>>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve({ ok: true, data: req.result as T | undefined });
      req.onerror = () =>
        resolve({
          ok: false,
          error: `تعذر قراءة البيانات (${key}): ${req.error?.message ?? 'خطأ غير معروف'}`,
        });
    });
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'فشل الاتصال بالتخزين المحلي IndexedDB.',
    };
  }
}

export async function idbSet<T>(key: string, value: T): Promise<StorageResult<void>> {
  try {
    const db = await openDatabase();
    return await new Promise<StorageResult<void>>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(value, key);
      tx.oncomplete = () => resolve({ ok: true });
      tx.onerror = () =>
        resolve({
          ok: false,
          error: `تعذر حفظ البيانات (${key}): ${tx.error?.message ?? 'قد تكون مساحة التخزين ممتلئة.'}`,
        });
      tx.onabort = () =>
        resolve({
          ok: false,
          error: `أُلغيت عملية حفظ البيانات (${key}): ${tx.error?.message ?? 'تحقق من مساحة التخزين.'}`,
        });
    });
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'فشل الكتابة في IndexedDB.',
    };
  }
}

/**
 * Atomic multi-key write inside a single IndexedDB readwrite transaction.
 * Either ALL keys commit together, or the entire transaction aborts with zero partial overwrite.
 */
export async function idbSetBatch(entries: Record<string, unknown>): Promise<StorageResult<void>> {
  try {
    const db = await openDatabase();
    return await new Promise<StorageResult<void>>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      for (const [key, val] of Object.entries(entries)) {
        store.put(val, key);
      }
      tx.oncomplete = () => resolve({ ok: true });
      tx.onerror = () =>
        resolve({
          ok: false,
          error: `فشل التحديث الذري للبيانات: ${tx.error?.message ?? 'تم الحفاظ على البيانات السابقة.'}`,
        });
      tx.onabort = () =>
        resolve({
          ok: false,
          error: `تم التراجع عن التحديث الذري لحماية البيانات السابقة: ${tx.error?.message ?? ''}`,
        });
    });
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'فشل فتح معاملة الحفظ الذري.',
    };
  }
}

export async function idbGetBlob(blobId: string): Promise<StorageResult<StoredBlobEntry | undefined>> {
  try {
    const db = await openDatabase();
    return await new Promise<StorageResult<StoredBlobEntry | undefined>>((resolve) => {
      const tx = db.transaction(DESIGN_BLOBS_STORE, 'readonly');
      const store = tx.objectStore(DESIGN_BLOBS_STORE);
      const req = store.get(blobId);
      req.onsuccess = () => resolve({ ok: true, data: req.result as StoredBlobEntry | undefined });
      req.onerror = () =>
        resolve({
          ok: false,
          error: `تعذر قراءة ملف الصورة (${blobId}): ${req.error?.message ?? 'خطأ غير معروف'}`,
        });
    });
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'فشل الاتصال بمخزن الصور المحلي.',
    };
  }
}

export async function idbGetBlobsBatch(
  blobIds: string[],
): Promise<StorageResult<Record<string, StoredBlobEntry>>> {
  const uniqueIds = Array.from(new Set(blobIds.filter(Boolean)));
  if (uniqueIds.length === 0) return { ok: true, data: {} };
  try {
    const db = await openDatabase();
    return await new Promise<StorageResult<Record<string, StoredBlobEntry>>>((resolve) => {
      const result: Record<string, StoredBlobEntry> = {};
      const tx = db.transaction(DESIGN_BLOBS_STORE, 'readonly');
      const store = tx.objectStore(DESIGN_BLOBS_STORE);
      let failed = false;
      for (const id of uniqueIds) {
        const req = store.get(id);
        req.onsuccess = () => {
          if (req.result) {
            result[id] = req.result as StoredBlobEntry;
          }
        };
        req.onerror = () => {
          failed = true;
          resolve({
            ok: false,
            error: `تعذر قراءة أحد ملفات الصور (${id}): ${req.error?.message ?? ''}`,
          });
        };
      }
      tx.oncomplete = () => {
        if (!failed) resolve({ ok: true, data: result });
      };
      tx.onerror = () => {
        if (!failed) {
          resolve({ ok: false, error: tx.error?.message ?? 'تعذر قراءة ملفات الصور.' });
        }
      };
    });
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'فشل الوصول لمخزن الصور المحلي.',
    };
  }
}

export async function idbGetAllBlobStats(): Promise<
  StorageResult<{ count: number; totalBytes: number; keys: string[] }>
> {
  try {
    const db = await openDatabase();
    return await new Promise<StorageResult<{ count: number; totalBytes: number; keys: string[] }>>(
      (resolve) => {
        const tx = db.transaction(DESIGN_BLOBS_STORE, 'readonly');
        const store = tx.objectStore(DESIGN_BLOBS_STORE);
        const keys: string[] = [];
        let totalBytes = 0;
        const req = store.openCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (!cursor) return;
          keys.push(String(cursor.key));
          const val = cursor.value as StoredBlobEntry | undefined;
          if (val && typeof val.sizeBytes === 'number' && Number.isFinite(val.sizeBytes)) {
            totalBytes += val.sizeBytes;
          } else if (val?.blob && typeof val.blob.size === 'number') {
            totalBytes += val.blob.size;
          }
          cursor.continue();
        };
        req.onerror = () =>
          resolve({ ok: false, error: req.error?.message ?? 'تعذر قراءة إحصائيات الصور.' });
        tx.oncomplete = () => resolve({ ok: true, data: { count: keys.length, totalBytes, keys } });
      },
    );
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'فشل الاتصال بمخزن الصور المحلي.',
    };
  }
}

/**
 * Atomic multi-store transaction committing design metadata AND binary Blobs together.
 * Also optionally removes explicitly unreferenced blob IDs in the same atomic commit.
 */
export async function idbSaveDesignAtomic(
  designsMetadata: unknown[],
  blobWrites: Record<string, StoredBlobEntry> = {},
  blobDeletes: string[] = [],
): Promise<StorageResult<void>> {
  try {
    const db = await openDatabase();
    return await new Promise<StorageResult<void>>((resolve) => {
      const tx = db.transaction([STORE_NAME, DESIGN_BLOBS_STORE], 'readwrite');
      const kvStore = tx.objectStore(STORE_NAME);
      const blobStore = tx.objectStore(DESIGN_BLOBS_STORE);

      for (const [blobId, entry] of Object.entries(blobWrites)) {
        blobStore.put(entry, blobId);
      }
      for (const delId of blobDeletes) {
        if (delId && !(delId in blobWrites)) {
          blobStore.delete(delId);
        }
      }
      kvStore.put(designsMetadata, STORAGE_KEYS.designs);

      tx.oncomplete = () => resolve({ ok: true });
      tx.onerror = () =>
        resolve({
          ok: false,
          error: `فشل الحفظ الذري للتصميم وملفات الصور: ${tx.error?.message ?? 'قد تكون مساحة التخزين ممتلئة.'}`,
        });
      tx.onabort = () =>
        resolve({
          ok: false,
          error: `تم إلغاء الحفظ الذري لحماية البيانات السابقة: ${tx.error?.message ?? 'تحقق من مساحة التخزين.'}`,
        });
    });
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'فشل فتح معاملة الحفظ الذري للتصميم.',
    };
  }
}

/**
 * Atomic multi-store transaction committing any kv_store key AND binary Blobs together.
 */
export async function idbSaveKvAndBlobsAtomic(
  kvKey: string,
  value: unknown,
  blobWrites: Record<string, StoredBlobEntry> = {},
  blobDeletes: string[] = [],
): Promise<StorageResult<void>> {
  try {
    const db = await openDatabase();
    return await new Promise<StorageResult<void>>((resolve) => {
      const tx = db.transaction([STORE_NAME, DESIGN_BLOBS_STORE], 'readwrite');
      const kvStore = tx.objectStore(STORE_NAME);
      const blobStore = tx.objectStore(DESIGN_BLOBS_STORE);

      for (const [blobId, entry] of Object.entries(blobWrites)) {
        blobStore.put(entry, blobId);
      }
      for (const delId of blobDeletes) {
        if (delId && !(delId in blobWrites)) {
          blobStore.delete(delId);
        }
      }
      kvStore.put(value, kvKey);

      tx.oncomplete = () => resolve({ ok: true });
      tx.onerror = () =>
        resolve({
          ok: false,
          error: `فشل الحفظ الذري للبيانات والملفات: ${tx.error?.message ?? 'قد تكون مساحة التخزين ممتلئة.'}`,
        });
      tx.onabort = () =>
        resolve({
          ok: false,
          error: `تم إلغاء الحفظ الذري لحماية البيانات السابقة: ${tx.error?.message ?? 'تحقق من مساحة التخزين.'}`,
        });
    });
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'فشل فتح معاملة الحفظ الذري.',
    };
  }
}

/**
 * Atomic full backup restore across BOTH `kv_store` AND `design_blobs`.
 * Either every record and binary image commits together, or nothing changes.
 */
export async function idbRestoreAllAtomic(
  kvEntries: Record<string, unknown>,
  blobEntries?: Record<string, StoredBlobEntry>,
  clearBlobsBeforeWrite = false,
): Promise<StorageResult<void>> {
  try {
    const db = await openDatabase();
    return await new Promise<StorageResult<void>>((resolve) => {
      const tx = db.transaction([STORE_NAME, DESIGN_BLOBS_STORE], 'readwrite');
      const kvStore = tx.objectStore(STORE_NAME);
      const blobStore = tx.objectStore(DESIGN_BLOBS_STORE);

      if (clearBlobsBeforeWrite) {
        blobStore.clear();
      }
      if (blobEntries) {
        for (const [blobId, entry] of Object.entries(blobEntries)) {
          blobStore.put(entry, blobId);
        }
      }
      for (const [key, val] of Object.entries(kvEntries)) {
        kvStore.put(val, key);
      }

      tx.oncomplete = () => resolve({ ok: true });
      tx.onerror = () =>
        resolve({
          ok: false,
          error: `فشلت الاستعادة الذرية للنسخة الاحتياطية: ${tx.error?.message ?? 'لم يتم تعديل البيانات السابقة.'}`,
        });
      tx.onabort = () =>
        resolve({
          ok: false,
          error: `تم التراجع عن الاستعادة لحماية البيانات الحالية: ${tx.error?.message ?? ''}`,
        });
    });
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'فشل فتح معاملة الاستعادة الذرية.',
    };
  }
}

````


### isObject

- Original: [`src/services/backup/backupService.ts:235–237`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L235-L237)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}
````


### isSafeString

- Original: [`src/services/backup/backupService.ts:239–241`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L239-L241)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function isSafeString(v: unknown, maxLen = 4000): v is string {
  return typeof v === 'string' && v.length <= maxLen;
}
````


### isFiniteNumber

- Original: [`src/services/backup/backupService.ts:243–245`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L243-L245)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function isFiniteNumber(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}
````


### isValidPoint

- Original: [`src/services/backup/backupService.ts:247–249`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L247-L249)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function isValidPoint(v: unknown): v is Point2D {
  return isObject(v) && isFiniteNumber(v.x) && isFiniteNumber(v.y);
}
````


### validateDesignBlobRef

- Original: [`src/services/backup/backupService.ts:1985–2004`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L1985-L2004)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function validateDesignBlobRef(raw: unknown): DesignBlobRef | null {
  if (!isObject(raw)) return null;
  if (!isSafeString(raw.blobId, 200) || !raw.blobId) return null;
  if (
    typeof raw.mimeType !== 'string' ||
    !(ALLOWED_IMAGE_MIME_TYPES as readonly string[]).includes(raw.mimeType.toLowerCase())
  ) {
    return null;
  }
  if (!isFinitePositive(raw.widthPx) || raw.widthPx > MAX_IMAGE_DIMENSION) return null;
  if (!isFinitePositive(raw.heightPx) || raw.heightPx > MAX_IMAGE_DIMENSION) return null;
  if (!isFinitePositive(raw.sizeBytes) || raw.sizeBytes > MAX_IMAGE_RAW_BYTES * 2) return null;
  return {
    blobId: raw.blobId,
    mimeType: raw.mimeType.toLowerCase(),
    widthPx: Math.round(raw.widthPx),
    heightPx: Math.round(raw.heightPx),
    sizeBytes: Math.round(raw.sizeBytes),
  };
}
````


### validateDesignPrepSettings

- Original: [`src/services/backup/backupService.ts:2006–2039`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L2006-L2039)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function validateDesignPrepSettings(raw: unknown): DesignPrepSettings | null {
  if (!isObject(raw)) return null;
  if (!isObject(raw.cropMargins)) return null;
  const cm = raw.cropMargins as Record<string, unknown>;
  if (
    !isFiniteNumber(cm.top) || cm.top < 0 || cm.top > 0.45 ||
    !isFiniteNumber(cm.right) || cm.right < 0 || cm.right > 0.45 ||
    !isFiniteNumber(cm.bottom) || cm.bottom < 0 || cm.bottom > 0.45 ||
    !isFiniteNumber(cm.left) || cm.left < 0 || cm.left > 0.45
  ) {
    return null;
  }
  if (!VALID_DESIGN_ORIENTATIONS.includes(raw.rotationDeg as DesignOrientationDeg)) return null;
  if (typeof raw.flipHorizontal !== 'boolean' || typeof raw.flipVertical !== 'boolean') return null;
  if (typeof raw.preserveAspect !== 'boolean') return null;
  const out: DesignPrepSettings = {
    cropMargins: { top: cm.top, right: cm.right, bottom: cm.bottom, left: cm.left },
    rotationDeg: raw.rotationDeg as DesignOrientationDeg,
    flipHorizontal: raw.flipHorizontal,
    flipVertical: raw.flipVertical,
    preserveAspect: raw.preserveAspect,
  };
  if (raw.rectifyQuad !== undefined) {
    if (!Array.isArray(raw.rectifyQuad) || raw.rectifyQuad.length !== 4 || !raw.rectifyQuad.every(isValidPoint)) {
      return null;
    }
    out.rectifyQuad = raw.rectifyQuad.map((p) => ({ x: p.x, y: p.y })) as [Point2D, Point2D, Point2D, Point2D];
  }
  if (raw.cropCalibrationConfirmed !== undefined) {
    if (typeof raw.cropCalibrationConfirmed !== 'boolean') return null;
    out.cropCalibrationConfirmed = raw.cropCalibrationConfirmed;
  }
  return out;
}
````


### validateDesignRepeatSettings

- Original: [`src/services/backup/backupService.ts:2041–2064`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L2041-L2064)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function validateDesignRepeatSettings(raw: unknown): DesignRepeatSettings | null {
  if (!isObject(raw)) return null;
  if (!VALID_DESIGN_REPEAT_MODES.includes(raw.mode as DesignRepeatMode)) return null;
  if (!VALID_DESIGN_PREVIEW_SCALE_MODES.includes(raw.previewScaleMode as DesignPreviewScaleMode)) return null;
  if (!isFinitePositive(raw.repeatsX) || raw.repeatsX < DESIGN_LIMITS.MIN_REPEATS || raw.repeatsX > DESIGN_LIMITS.MAX_REPEATS) return null;
  if (!isFinitePositive(raw.repeatsY) || raw.repeatsY < DESIGN_LIMITS.MIN_REPEATS || raw.repeatsY > DESIGN_LIMITS.MAX_REPEATS) return null;
  if (!isFinitePositive(raw.unitCountAcrossPreview) || raw.unitCountAcrossPreview < 1 || raw.unitCountAcrossPreview > 12) return null;
  if (typeof raw.showSeamLines !== 'boolean' || typeof raw.showSeamJunctionZoom !== 'boolean') return null;
  if (!isFinitePositive(raw.junctionZoomFactor) || raw.junctionZoomFactor < DESIGN_LIMITS.MIN_JUNCTION_ZOOM || raw.junctionZoomFactor > DESIGN_LIMITS.MAX_JUNCTION_ZOOM) return null;
  if (!isFinitePositive(raw.referenceRollWidthCm) || raw.referenceRollWidthCm > 1200) return null;
  if (!isFinitePositive(raw.referenceRoomWidthCm) || raw.referenceRoomWidthCm > 5000) return null;
  return {
    mode: raw.mode as DesignRepeatMode,
    previewScaleMode: raw.previewScaleMode as DesignPreviewScaleMode,
    repeatsX: Math.round(raw.repeatsX),
    repeatsY: Math.round(raw.repeatsY),
    unitCountAcrossPreview: Number(raw.unitCountAcrossPreview),
    showSeamLines: raw.showSeamLines,
    showSeamJunctionZoom: raw.showSeamJunctionZoom,
    junctionZoomFactor: Number(raw.junctionZoomFactor),
    referenceRollWidthCm: Number(raw.referenceRollWidthCm),
    referenceRoomWidthCm: Number(raw.referenceRoomWidthCm),
  };
}
````


### validateDesignColorway

- Original: [`src/services/backup/backupService.ts:2457–2517`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L2457-L2517)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function validateDesignColorway(raw: unknown): DesignColorway | null {
  if (!isObject(raw)) return null;
  if (!isSafeString(raw.id, 120) || !raw.id) return null;
  if (!isSafeString(raw.name, 200) || !raw.name.trim()) return null;
  if (raw.code !== undefined && !isSafeString(raw.code, 80)) return null;
  if (!isSafeString(raw.createdAt, 60) || !isSafeString(raw.updatedAt, 60)) return null;
  if (raw.mode !== undefined && raw.mode !== 'global' && raw.mode !== 'selective') return null;
  if (raw.maskId !== undefined && raw.maskId !== null && !isSafeString(raw.maskId, 120)) return null;
  if (raw.sourceRevisionId !== undefined && raw.sourceRevisionId !== null && !isSafeString(raw.sourceRevisionId, 200)) return null;
  if (raw.yarnSwatchId !== undefined && raw.yarnSwatchId !== null && !isSafeString(raw.yarnSwatchId, 120)) return null;
  let selectiveConfig: SelectiveRecolorConfig | undefined;
  if (raw.selectiveConfig !== undefined) {
    const validSel = validateSelectiveRecolorConfig(raw.selectiveConfig);
    if (!validSel) return null;
    selectiveConfig = validSel;
  }
  if (!isFinitePositive(raw.maxColors) || raw.maxColors < 2 || raw.maxColors > 8) return null;
  if (!isFinitePositive(raw.mergeThreshold) || raw.mergeThreshold < 0.01 || raw.mergeThreshold > 0.35) return null;
  if (!isFinitePositive(raw.chromaWeight) || raw.chromaWeight < 1 || raw.chromaWeight > 4.5) return null;
  if (!isFiniteNonNegative(raw.shadowPreserve) || raw.shadowPreserve > 1) return null;
  if (!isFiniteNonNegative(raw.intensity) || raw.intensity > 1) return null;
  const swatches = validatePaletteSwatches(raw.swatches);
  if (!swatches) return null;
  let previewBlobRef: DesignBlobRef | null | undefined;
  if (raw.previewBlobRef !== undefined && raw.previewBlobRef !== null) {
    const validRef = validateDesignBlobRef(raw.previewBlobRef);
    if (!validRef) return null;
    previewBlobRef = validRef;
  } else if (raw.previewBlobRef === null) {
    previewBlobRef = null;
  }
  if (raw.approvalStatus !== undefined && !VALID_DESIGN_APPROVAL_STATUSES_BK.includes(raw.approvalStatus as DesignApprovalStatus)) {
    return null;
  }
  if (raw.approvedAt !== undefined && !isSafeString(raw.approvedAt, 60)) return null;
  if (raw.approvedRevisionId !== undefined && raw.approvedRevisionId !== null && !isSafeString(raw.approvedRevisionId, 200)) {
    return null;
  }
  return {
    id: raw.id,
    name: raw.name.trim(),
    ...(typeof raw.code === 'string' && raw.code.trim() ? { code: raw.code.trim() } : {}),
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    ...(raw.mode !== undefined ? { mode: raw.mode } : {}),
    ...(raw.maskId !== undefined ? { maskId: raw.maskId } : {}),
    ...(raw.sourceRevisionId !== undefined ? { sourceRevisionId: raw.sourceRevisionId } : {}),
    ...(raw.yarnSwatchId !== undefined ? { yarnSwatchId: raw.yarnSwatchId } : {}),
    ...(selectiveConfig !== undefined ? { selectiveConfig } : {}),
    maxColors: Math.round(raw.maxColors),
    mergeThreshold: raw.mergeThreshold,
    chromaWeight: raw.chromaWeight,
    shadowPreserve: raw.shadowPreserve,
    intensity: raw.intensity,
    swatches,
    ...(previewBlobRef !== undefined ? { previewBlobRef } : {}),
    ...(raw.approvalStatus !== undefined ? { approvalStatus: raw.approvalStatus as DesignApprovalStatus } : {}),
    ...(typeof raw.approvedAt === 'string' ? { approvedAt: raw.approvedAt } : {}),
    ...(raw.approvedRevisionId !== undefined ? { approvedRevisionId: raw.approvedRevisionId } : {}),
  };
}
````


### validateDesignRecord

- Original: [`src/services/backup/backupService.ts:2519–2605`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L2519-L2605)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function validateDesignRecord(raw: unknown): DesignRecord | null {
  if (!isObject(raw)) return null;
  if (!isSafeString(raw.id, 120) || !raw.id) return null;
  if (!isSafeString(raw.name, 200) || !raw.name.trim()) return null;
  if (typeof raw.sku !== 'string' || raw.sku.length > 80) return null;
  if (typeof raw.colorCode !== 'string' || raw.colorCode.length > 80) return null;
  if (typeof raw.notes !== 'string' || raw.notes.length > 2000) return null;
  if (!VALID_DESIGN_INPUT_TYPES.includes(raw.inputType as DesignInputType)) return null;
  const originalBlobRef = validateDesignBlobRef(raw.originalBlobRef);
  if (!originalBlobRef) return null;
  let preparedBlobRef: DesignBlobRef | null = null;
  if (raw.preparedBlobRef !== null && raw.preparedBlobRef !== undefined) {
    preparedBlobRef = validateDesignBlobRef(raw.preparedBlobRef);
    if (!preparedBlobRef) return null;
  }
  let thumbnailBlobRef: DesignBlobRef | null = null;
  if (raw.thumbnailBlobRef !== null && raw.thumbnailBlobRef !== undefined) {
    thumbnailBlobRef = validateDesignBlobRef(raw.thumbnailBlobRef);
    if (!thumbnailBlobRef) return null;
  }
  if (!isFinitePositive(raw.widthCm) || raw.widthCm < DESIGN_LIMITS.MIN_DIM_CM || raw.widthCm > DESIGN_LIMITS.MAX_DIM_CM) return null;
  if (!isFinitePositive(raw.lengthCm) || raw.lengthCm < DESIGN_LIMITS.MIN_DIM_CM || raw.lengthCm > DESIGN_LIMITS.MAX_DIM_CM) return null;
  if (!VALID_DESIGN_CALIBRATIONS.includes(raw.calibrationStatus as DesignCalibrationStatus)) return null;
  if (!VALID_DESIGN_ORIENTATIONS.includes(raw.orientationDeg as DesignOrientationDeg)) return null;
  const prep = validateDesignPrepSettings(raw.prep);
  if (!prep) return null;
  const repeat = validateDesignRepeatSettings(raw.repeat);
  if (!repeat) return null;
  if (!Array.isArray(raw.colorways) || raw.colorways.length > DESIGN_LIMITS.MAX_COLORWAYS_PER_DESIGN) return null;
  const colorways: DesignColorway[] = [];
  for (const cw of raw.colorways) {
    const validCw = validateDesignColorway(cw);
    if (!validCw) return null;
    colorways.push(validCw);
  }
  const activeColorwayId =
    raw.activeColorwayId === null
      ? null
      : isSafeString(raw.activeColorwayId, 120) && raw.activeColorwayId
        ? raw.activeColorwayId
        : undefined;
  if (activeColorwayId === undefined) return null;
  if (!isSafeString(raw.createdAt, 60) || !isSafeString(raw.updatedAt, 60)) return null;

  let editorDoc: DesignEditorDoc | null | undefined;
  if (raw.editorDoc !== undefined && raw.editorDoc !== null) {
    const validDoc = validateDesignEditorDoc(raw.editorDoc);
    if (!validDoc) return null;
    editorDoc = validDoc;
  } else if (raw.editorDoc === null) {
    editorDoc = null;
  }

  if (raw.approvalStatus !== undefined && !VALID_DESIGN_APPROVAL_STATUSES_BK.includes(raw.approvalStatus as DesignApprovalStatus)) {
    return null;
  }
  if (raw.approvedAt !== undefined && !isSafeString(raw.approvedAt, 60)) return null;
  if (raw.approvedRevisionId !== undefined && raw.approvedRevisionId !== null && !isSafeString(raw.approvedRevisionId, 200)) {
    return null;
  }

  return {
    id: raw.id,
    name: raw.name.trim(),
    sku: raw.sku.trim(),
    colorCode: raw.colorCode.trim(),
    notes: raw.notes,
    inputType: raw.inputType as DesignInputType,
    originalBlobRef,
    preparedBlobRef,
    thumbnailBlobRef,
    widthCm: raw.widthCm,
    lengthCm: raw.lengthCm,
    calibrationStatus: raw.calibrationStatus as DesignCalibrationStatus,
    orientationDeg: raw.orientationDeg as DesignOrientationDeg,
    prep,
    repeat,
    colorways,
    activeColorwayId: activeColorwayId && colorways.some((c) => c.id === activeColorwayId) ? activeColorwayId : null,
    ...(editorDoc !== undefined ? { editorDoc } : {}),
    ...(raw.approvalStatus !== undefined ? { approvalStatus: raw.approvalStatus as DesignApprovalStatus } : {}),
    ...(typeof raw.approvedAt === 'string' ? { approvedAt: raw.approvedAt } : {}),
    ...(raw.approvedRevisionId !== undefined ? { approvedRevisionId: raw.approvedRevisionId } : {}),
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}
````


### validateDesignOutputSnapshot

- Original: [`src/services/backup/backupService.ts:2658–2705`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L2658-L2705)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function validateDesignOutputSnapshot(raw: unknown): DesignOutputSnapshot | null {
  if (!isObject(raw)) return null;
  if (!isSafeString(raw.id, 120) || !raw.id) return null;
  if (!isSafeString(raw.label, 200) || !raw.label.trim()) return null;
  if (!isSafeString(raw.designId, 120) || !raw.designId) return null;
  if (!isSafeString(raw.designName, 200) || !raw.designName.trim()) return null;
  if (typeof raw.sku !== 'string' || raw.sku.length > 80) return null;
  const colorwayId =
    raw.colorwayId === null
      ? null
      : isSafeString(raw.colorwayId, 120) && raw.colorwayId
        ? raw.colorwayId
        : undefined;
  if (colorwayId === undefined) return null;
  if (typeof raw.colorwayName !== 'string' || raw.colorwayName.length > 200) return null;
  if (typeof raw.colorCode !== 'string' || raw.colorCode.length > 80) return null;
  if (!VALID_DESIGN_INPUT_TYPES.includes(raw.inputType as DesignInputType)) return null;
  if (!isFinitePositive(raw.unitWidthCm) || raw.unitWidthCm > 10000) return null;
  if (!isFinitePositive(raw.unitLengthCm) || raw.unitLengthCm > 10000) return null;
  if (typeof raw.calibrated !== 'boolean') return null;
  if (!VALID_DESIGN_ORIENTATIONS.includes(raw.orientationDeg as DesignOrientationDeg)) return null;
  if (!VALID_SNAPSHOT_SOURCES.includes(raw.sourceKind as DesignOutputSnapshotSource)) return null;
  if (typeof raw.isSimulatedLighting !== 'boolean') return null;
  if (!isSafeString(raw.lightingLabel, 200)) return null;
  const blobRef = validateDesignBlobRef(raw.blobRef);
  if (!blobRef) return null;
  if (!isSafeString(raw.createdAt, 60) || !raw.createdAt) return null;
  return {
    id: raw.id,
    label: raw.label.trim(),
    designId: raw.designId,
    designName: raw.designName.trim(),
    sku: raw.sku.trim(),
    colorwayId,
    colorwayName: raw.colorwayName,
    colorCode: raw.colorCode.trim(),
    inputType: raw.inputType as DesignInputType,
    unitWidthCm: raw.unitWidthCm,
    unitLengthCm: raw.unitLengthCm,
    calibrated: raw.calibrated,
    orientationDeg: raw.orientationDeg as DesignOrientationDeg,
    sourceKind: raw.sourceKind as DesignOutputSnapshotSource,
    isSimulatedLighting: raw.isSimulatedLighting,
    lightingLabel: raw.lightingLabel,
    blobRef,
    createdAt: raw.createdAt,
  };
}
````


### validateCatalogEntryItem

- Original: [`src/services/backup/backupService.ts:2707–2731`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L2707-L2731)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
function validateCatalogEntryItem(raw: unknown): CatalogEntryItem | null {
  if (!isObject(raw)) return null;
  if (!isSafeString(raw.id, 120) || !raw.id) return null;
  if (!isSafeString(raw.designId, 120) || !raw.designId) return null;
  const colorwayId =
    raw.colorwayId === null
      ? null
      : isSafeString(raw.colorwayId, 120) && raw.colorwayId
        ? raw.colorwayId
        : undefined;
  if (colorwayId === undefined) return null;
  if (!VALID_CATALOG_IMAGE_SOURCES.includes(raw.imageSourceKind as CatalogImageSourceKind)) return null;
  if (raw.snapshotId !== undefined && raw.snapshotId !== null && !isSafeString(raw.snapshotId, 120)) return null;
  if (raw.customCaption !== undefined && !isSafeString(raw.customCaption, 300)) return null;
  if (typeof raw.showCodes !== 'boolean') return null;
  return {
    id: raw.id,
    designId: raw.designId,
    colorwayId,
    imageSourceKind: raw.imageSourceKind as CatalogImageSourceKind,
    ...(raw.snapshotId !== undefined ? { snapshotId: raw.snapshotId } : {}),
    ...(typeof raw.customCaption === 'string' ? { customCaption: raw.customCaption } : {}),
    showCodes: raw.showCodes,
  };
}
````


### validateCarpetCatalogDoc

- Original: [`src/services/backup/backupService.ts:2733–2795`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L2733-L2795)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function validateCarpetCatalogDoc(raw: unknown): CarpetCatalogDoc | null {
  if (!isObject(raw)) return null;
  if (!isSafeString(raw.id, 120) || !raw.id) return null;
  if (!isSafeString(raw.name, 200) || !raw.name.trim()) return null;
  if (!isSafeString(raw.collectionSubtitle, 300)) return null;
  if (!isSafeString(raw.brandName, 160)) return null;
  let logoBlobRef: DesignBlobRef | null | undefined;
  if (raw.logoBlobRef !== undefined && raw.logoBlobRef !== null) {
    const valid = validateDesignBlobRef(raw.logoBlobRef);
    if (!valid) return null;
    logoBlobRef = valid;
  } else if (raw.logoBlobRef === null) {
    logoBlobRef = null;
  }
  if (typeof raw.includeToc !== 'boolean') return null;
  if (!VALID_CATALOG_PAGE_SIZES.includes(raw.pageSize as CatalogPageSizePreset)) return null;
  if (!isFinitePositive(raw.customWidthMm) || raw.customWidthMm < 80 || raw.customWidthMm > 1000) return null;
  if (!isFinitePositive(raw.customHeightMm) || raw.customHeightMm < 80 || raw.customHeightMm > 1000) return null;
  if (!isFiniteNonNegative(raw.marginMm) || raw.marginMm > 50) return null;
  if (!VALID_CATALOG_THEMES.includes(raw.themePreset as CatalogThemePreset)) return null;
  if (!Array.isArray(raw.pages) || raw.pages.length > 80) return null;

  const pages: CatalogPageRecord[] = [];
  for (const p of raw.pages) {
    if (!isObject(p)) return null;
    if (!isSafeString(p.id, 120) || !p.id) return null;
    if (!isSafeString(p.title, 200)) return null;
    if (!VALID_CATALOG_TEMPLATES.includes(p.template as CatalogPageTemplate)) return null;
    if (p.notes !== undefined && !isSafeString(p.notes, 600)) return null;
    if (!Array.isArray(p.entries) || p.entries.length > 16) return null;
    const entries: CatalogEntryItem[] = [];
    for (const e of p.entries) {
      const valid = validateCatalogEntryItem(e);
      if (!valid) return null;
      entries.push(valid);
    }
    pages.push({
      id: p.id,
      title: p.title,
      template: p.template as CatalogPageTemplate,
      ...(typeof p.notes === 'string' ? { notes: p.notes } : {}),
      entries,
    });
  }
  if (!isSafeString(raw.createdAt, 60) || !isSafeString(raw.updatedAt, 60)) return null;

  return {
    id: raw.id,
    name: raw.name.trim(),
    collectionSubtitle: raw.collectionSubtitle,
    brandName: raw.brandName,
    ...(logoBlobRef !== undefined ? { logoBlobRef } : {}),
    includeToc: raw.includeToc,
    pageSize: raw.pageSize as CatalogPageSizePreset,
    customWidthMm: raw.customWidthMm,
    customHeightMm: raw.customHeightMm,
    marginMm: raw.marginMm,
    themePreset: raw.themePreset as CatalogThemePreset,
    pages,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}
````


### validateSampleBoardDoc

- Original: [`src/services/backup/backupService.ts:2797–2865`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L2797-L2865)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function validateSampleBoardDoc(raw: unknown): SampleBoardDoc | null {
  if (!isObject(raw)) return null;
  if (!isSafeString(raw.id, 120) || !raw.id) return null;
  if (!isSafeString(raw.name, 200) || !raw.name.trim()) return null;
  if (!isFinitePositive(raw.widthCm) || raw.widthCm < 10 || raw.widthCm > 300) return null;
  if (!isFinitePositive(raw.heightCm) || raw.heightCm < 10 || raw.heightCm > 300) return null;
  if (!isSafeString(raw.presetName, 80)) return null;
  if (!VALID_BOARD_SURFACES.includes(raw.backgroundPreset as SampleBoardSurfacePreset)) return null;
  if (typeof raw.showGrid !== 'boolean' || typeof raw.showScaleRuler !== 'boolean') return null;
  if (!Array.isArray(raw.items) || raw.items.length > 40) return null;

  const items: SampleBoardItem[] = [];
  for (const item of raw.items) {
    if (!isObject(item)) return null;
    if (!isSafeString(item.id, 120) || !item.id) return null;
    if (item.role !== 'primary' && item.role !== 'secondary') return null;
    if (!isSafeString(item.designId, 120) || !item.designId) return null;
    const colorwayId =
      item.colorwayId === null
        ? null
        : isSafeString(item.colorwayId, 120) && item.colorwayId
          ? item.colorwayId
          : undefined;
    if (colorwayId === undefined) return null;
    if (!VALID_CATALOG_IMAGE_SOURCES.includes(item.imageSourceKind as 'clean_design' | 'snapshot')) return null;
    if (item.snapshotId !== undefined && item.snapshotId !== null && !isSafeString(item.snapshotId, 120)) return null;
    if (!VALID_BOARD_DISPLAY_MODES.includes(item.displayMode as SampleBoardDisplayMode)) return null;
    if (!isFinitePositive(item.widthCm) || item.widthCm < 2 || item.widthCm > 300) return null;
    if (!isFinitePositive(item.heightCm) || item.heightCm < 2 || item.heightCm > 300) return null;
    if (!isFiniteNumber(item.xCm) || Math.abs(item.xCm) > 400) return null;
    if (!isFiniteNumber(item.yCm) || Math.abs(item.yCm) > 400) return null;
    if (!isFiniteNumber(item.zIndex) || item.zIndex < 0 || item.zIndex > 500) return null;
    if (typeof item.showCodes !== 'boolean') return null;
    if (item.labelOverride !== undefined && !isSafeString(item.labelOverride, 200)) return null;
    if (item.pinned !== undefined && typeof item.pinned !== 'boolean') return null;
    items.push({
      id: item.id,
      role: item.role,
      designId: item.designId,
      colorwayId,
      imageSourceKind: item.imageSourceKind as 'clean_design' | 'snapshot',
      ...(item.snapshotId !== undefined ? { snapshotId: item.snapshotId } : {}),
      displayMode: item.displayMode as SampleBoardDisplayMode,
      widthCm: item.widthCm,
      heightCm: item.heightCm,
      xCm: item.xCm,
      yCm: item.yCm,
      zIndex: item.zIndex,
      showCodes: item.showCodes,
      ...(typeof item.labelOverride === 'string' ? { labelOverride: item.labelOverride } : {}),
      ...(item.pinned === true ? { pinned: true } : {}),
    });
  }
  if (!isSafeString(raw.createdAt, 60) || !isSafeString(raw.updatedAt, 60)) return null;

  return {
    id: raw.id,
    name: raw.name.trim(),
    widthCm: raw.widthCm,
    heightCm: raw.heightCm,
    presetName: raw.presetName,
    backgroundPreset: raw.backgroundPreset as SampleBoardSurfacePreset,
    showGrid: raw.showGrid,
    showScaleRuler: raw.showScaleRuler,
    items,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}
````


### serializeAndValidateBackup

- Original: [`src/services/backup/backupService.ts:3327–3358`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L3327-L3358)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export function serializeAndValidateBackup(envelope: BackupEnvelope): SerializedBackupResult {
  let json: string;
  try {
    json = JSON.stringify(envelope, null, 2);
  } catch {
    return {
      ok: false,
      error: 'تعذر تسلسل بيانات النسخة الاحتياطية إلى JSON.',
    };
  }

  const byteLength = estimateUtf8Bytes(json);
  const maxMb = Math.round(MAX_BACKUP_BYTES / 1024 / 1024);
  if (byteLength > MAX_BACKUP_BYTES) {
    return {
      ok: false,
      byteLength,
      error: `حجم النسخة الاحتياطية (${(byteLength / 1024 / 1024).toFixed(1)} MB) يتجاوز الحد الأقصى المسموح به (${maxMb} MB) ولا يمكن استعادتها لاحقاً. قلّل عدد أو حجم الصور المرفقة قبل التصدير.`,
    };
  }

  const check = parseAndValidateBackup(json);
  if (!check.ok) {
    return {
      ok: false,
      byteLength,
      error: check.error ?? 'تعذر التحقق من صلاحية النسخة الاحتياطية قبل التصدير.',
    };
  }

  return { ok: true, json, byteLength };
}
````


### commitBackupAtomically

- Original: [`src/services/backup/backupService.ts:3417–3444`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/services/backup/backupService.ts#L3417-L3444)
- Blob SHA: `fcecb71939012cafce6622626e86b9519769bf01`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export async function commitBackupAtomically(
  envelope: BackupEnvelope,
  decodedBlobs?: Record<string, StoredBlobEntry>,
): Promise<{ ok: boolean; error?: string }> {
  const entries: Record<string, unknown> = {
    [STORAGE_KEYS.projects]: envelope.data.projects,
    [STORAGE_KEYS.activeProjectId]: envelope.data.activeProjectId,
    [STORAGE_KEYS.catalog]: envelope.data.catalog,
    [STORAGE_KEYS.customScenes]: envelope.data.customScenes,
    [STORAGE_KEYS.schedules]: envelope.data.schedules,
    [STORAGE_KEYS.studio]: envelope.data.studio,
  };
  if (envelope.data.gallery) {
    entries[STORAGE_KEYS.gallery] = envelope.data.gallery;
  }
  if (envelope.data.yarnLibrary !== undefined) {
    entries[STORAGE_KEYS.yarnLibrary] = envelope.data.yarnLibrary;
  }
  if (envelope.schemaVersion === 3 || envelope.data.designs !== undefined) {
    entries[STORAGE_KEYS.designs] = envelope.data.designs ?? [];
    entries[STORAGE_KEYS.carpetCatalogs] = envelope.data.carpetCatalogs ?? [];
    entries[STORAGE_KEYS.sampleBoards] = envelope.data.sampleBoards ?? [];
    entries[STORAGE_KEYS.designSnapshots] = envelope.data.designSnapshots ?? [];
    return idbRestoreAllAtomic(entries, decodedBlobs ?? {}, true);
  }
  const res = await idbSetBatch(entries);
  return res;
}
````


**حدود تبعيات التحقق:** `parseAndValidateBackup` الكامل في ROKA يدمج مشاريع تجارية ومخططات أخرى؛ لا ينقل إلى Carpet Design. المقتطف serializeAndValidateBackup يستدعيه في المصدر؛ في الهدف استدعِ validateAndMigrateProject الحالي بعد تحسينه. كذلك commitBackupAtomically يكتب مفاتيح ROKA فقط في المصدر؛ أعد استعمال مبدأ المعاملة لا المفاتيح. لا تدّع توافق نسخة ROKA v3 مع Carpet v2.1.

### Immutable deep-clone history; apply to existing undo/redo stacks only

- Original: [`src/engines/studio/studioHistory.ts:1–227`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/studio/studioHistory.ts#L1-L227)
- Blob SHA: `c998fdd96c4f3013c49153a8bef9d17f7b0840d4`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import { AreaRugLayoutState, MaterialLayerConfig, StudioHistorySnapshot, StudioState } from '../../types';

export const MAX_STUDIO_HISTORY = 35;

function cloneLayer(layer: MaterialLayerConfig): MaterialLayerConfig {
  return {
    ...layer,
    ...(layer.plainCarpet
      ? {
          plainCarpet: {
            ...layer.plainCarpet,
            cropMargins: { ...layer.plainCarpet.cropMargins },
            ...(layer.plainCarpet.rectifyQuad
              ? {
                  rectifyQuad: [
                    { ...layer.plainCarpet.rectifyQuad[0] },
                    { ...layer.plainCarpet.rectifyQuad[1] },
                    { ...layer.plainCarpet.rectifyQuad[2] },
                    { ...layer.plainCarpet.rectifyQuad[3] },
                  ] as [
                    typeof layer.plainCarpet.rectifyQuad[0],
                    typeof layer.plainCarpet.rectifyQuad[1],
                    typeof layer.plainCarpet.rectifyQuad[2],
                    typeof layer.plainCarpet.rectifyQuad[3],
                  ],
                }
              : {}),
          },
        }
      : {}),
    ...(layer.paletteConfig
      ? {
          paletteConfig: {
            ...layer.paletteConfig,
            swatches: layer.paletteConfig.swatches.map((sw) => ({
              ...sw,
              ...(sw.mergedOriginalHexes
                ? { mergedOriginalHexes: [...sw.mergedOriginalHexes] }
                : {}),
            })),
          },
        }
      : {}),
  };
}

function cloneAreaRugLayout(layout?: AreaRugLayoutState): AreaRugLayoutState | undefined {
  if (!layout) return undefined;
  return {
    ...layout,
    rugs: layout.rugs.map((r) => ({
      ...r,
      ...(r.rectifyQuad
        ? {
            rectifyQuad: [
              { ...r.rectifyQuad[0] },
              { ...r.rectifyQuad[1] },
              { ...r.rectifyQuad[2] },
              { ...r.rectifyQuad[3] },
            ] as [typeof r.rectifyQuad[0], typeof r.rectifyQuad[1], typeof r.rectifyQuad[2], typeof r.rectifyQuad[3]],
          }
        : {}),
      ...(r.cropMargins ? { cropMargins: { ...r.cropMargins } } : {}),
      ...(r.perspectiveQuadOffset
        ? {
            perspectiveQuadOffset: [
              { ...r.perspectiveQuadOffset[0] },
              { ...r.perspectiveQuadOffset[1] },
              { ...r.perspectiveQuadOffset[2] },
              { ...r.perspectiveQuadOffset[3] },
            ] as [
              typeof r.perspectiveQuadOffset[0],
              typeof r.perspectiveQuadOffset[1],
              typeof r.perspectiveQuadOffset[2],
              typeof r.perspectiveQuadOffset[3],
            ],
          }
        : {}),
    })),
    hallConfig: {
      ...layout.hallConfig,
      ...(layout.hallConfig.inheritedCropMargins
        ? { inheritedCropMargins: { ...layout.hallConfig.inheritedCropMargins } }
        : {}),
      ...(layout.hallConfig.inheritedRectifyQuad
        ? {
            inheritedRectifyQuad: [
              { ...layout.hallConfig.inheritedRectifyQuad[0] },
              { ...layout.hallConfig.inheritedRectifyQuad[1] },
              { ...layout.hallConfig.inheritedRectifyQuad[2] },
              { ...layout.hallConfig.inheritedRectifyQuad[3] },
            ] as [
              typeof layout.hallConfig.inheritedRectifyQuad[0],
              typeof layout.hallConfig.inheritedRectifyQuad[1],
              typeof layout.hallConfig.inheritedRectifyQuad[2],
              typeof layout.hallConfig.inheritedRectifyQuad[3],
            ],
          }
        : {}),
      exclusionZones: layout.hallConfig.exclusionZones.map((z) => ({ ...z })),
    },
  };
}

/**
 * Captures a complete, self-contained Studio undo/redo snapshot including
 * room dimensions, shape, comparison mode, geometry, material layers, areaRugLayout, areaRugLayoutB, and props.
 */
export function cloneStudioSnapshot(s: StudioState): StudioHistorySnapshot {
  const clonedLayout = cloneAreaRugLayout(s.areaRugLayout);
  const clonedLayoutB = cloneAreaRugLayout(s.areaRugLayoutB);
  return {
    sceneId: s.sceneId,
    ...(s.customSceneName !== undefined ? { customSceneName: s.customSceneName } : {}),
    roomShape: s.roomShape,
    roomLengthM: s.roomLengthM,
    roomWidthM: s.roomWidthM,
    cutLengthM: s.cutLengthM,
    cutWidthM: s.cutWidthM,
    floorPoly: s.floorPoly.map((p) => ({ x: p.x, y: p.y })),
    perspectiveQuad: [
      { ...s.perspectiveQuad[0] },
      { ...s.perspectiveQuad[1] },
      { ...s.perspectiveQuad[2] },
      { ...s.perspectiveQuad[3] },
    ],
    maskUrl: s.maskUrl,
    compareMode: s.compareMode,
    activeSide: s.activeSide,
    layerA: cloneLayer(s.layerA),
    layerB: cloneLayer(s.layerB),
    ...(clonedLayout ? { areaRugLayout: clonedLayout } : {}),
    ...(clonedLayoutB ? { areaRugLayoutB: clonedLayoutB } : {}),
    props: s.props.map((p) => ({ ...p })),
  };
}

export function applyStudioSnapshot(prev: StudioState, snap: StudioHistorySnapshot): StudioState {
  const restoredLayout = cloneAreaRugLayout(snap.areaRugLayout);
  const restoredLayoutB = cloneAreaRugLayout(snap.areaRugLayoutB);
  const next: StudioState = {
    ...prev,
    sceneId: snap.sceneId,
    roomShape: snap.roomShape,
    roomLengthM: snap.roomLengthM,
    roomWidthM: snap.roomWidthM,
    cutLengthM: snap.cutLengthM,
    cutWidthM: snap.cutWidthM,
    floorPoly: snap.floorPoly.map((p) => ({ x: p.x, y: p.y })),
    perspectiveQuad: [
      { ...snap.perspectiveQuad[0] },
      { ...snap.perspectiveQuad[1] },
      { ...snap.perspectiveQuad[2] },
      { ...snap.perspectiveQuad[3] },
    ],
    maskUrl: snap.maskUrl,
    compareMode: snap.compareMode,
    activeSide: snap.activeSide,
    layerA: cloneLayer(snap.layerA),
    layerB: cloneLayer(snap.layerB),
    props: snap.props.map((p) => ({ ...p })),
    selectedPropId:
      prev.selectedPropId && snap.props.some((p) => p.id === prev.selectedPropId)
        ? prev.selectedPropId
        : null,
    updatedAt: new Date().toISOString(),
  };

  if (restoredLayout) {
    next.areaRugLayout = restoredLayout;
  } else {
    delete next.areaRugLayout;
  }

  if (restoredLayoutB) {
    next.areaRugLayoutB = restoredLayoutB;
  } else {
    delete next.areaRugLayoutB;
  }

  if (snap.customSceneName !== undefined) {
    next.customSceneName = snap.customSceneName;
  } else {
    delete next.customSceneName;
  }
  return next;
}

export interface StudioHistoryStack {
  entries: StudioHistorySnapshot[];
  index: number;
}

export function createInitialStudioHistory(state: StudioState): StudioHistoryStack {
  return {
    entries: [cloneStudioSnapshot(state)],
    index: 0,
  };
}

export function pushStudioHistory(stack: StudioHistoryStack, state: StudioState): StudioHistoryStack {
  const snap = cloneStudioSnapshot(state);
  const sliced = stack.entries.slice(0, stack.index + 1);
  sliced.push(snap);
  if (sliced.length > MAX_STUDIO_HISTORY) {
    sliced.shift();
  }
  return {
    entries: sliced,
    index: sliced.length - 1,
  };
}

export function stepStudioHistory(
  stack: StudioHistoryStack,
  current: StudioState,
  delta: -1 | 1,
): { stack: StudioHistoryStack; state: StudioState } | null {
  const nextIndex = stack.index + delta;
  if (nextIndex < 0 || nextIndex >= stack.entries.length) return null;
  const snap = stack.entries[nextIndex];
  if (!snap) return null;
  return {
    stack: { entries: stack.entries, index: nextIndex },
    state: applyStudioSnapshot(current, snap),
  };
}
````


### Coordinate math; no new gestures or toolbar

- Original: [`src/engines/visualization/viewportEngine.ts:1–254`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/engines/visualization/viewportEngine.ts#L1-L254)
- Blob SHA: `54885a9776751a2b6e560143743c547bafdbd7c1`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import { Point2D } from '../../types';

export interface ViewportState {
  zoom: number;
  panX: number;
  panY: number;
}

export interface ViewportMetrics {
  stageW: number;
  stageH: number;
  contentW: number;
  contentH: number;
  /**
   * 1.0 when `zoom` directly equals CSS px / content px (DesignEditorPage, DesignLibraryPage).
   * Or `computeFitScale(...)` when `zoom = 1` represents Fit-to-View (StudioPage).
   */
  baseScale: number;
  paddingPx?: number;
}

export interface ViewportZoomBounds {
  minZoom: number;
  maxZoom: number;
}

export const DEFAULT_VIEWPORT_STATE: ViewportState = {
  zoom: 1,
  panX: 0,
  panY: 0,
};

/**
 * Computes the contain fit scale so `contentW x contentH` fits cleanly
 * inside `(stageW - paddingPx * 2) x (stageH - paddingPx * 2)`.
 */
export function computeFitScale(
  stageW: number,
  stageH: number,
  contentW: number,
  contentH: number,
  paddingPx = 0,
): number {
  const sw = Math.max(1, stageW - paddingPx * 2);
  const sh = Math.max(1, stageH - paddingPx * 2);
  const cw = Math.max(1, contentW);
  const ch = Math.max(1, contentH);
  const scale = Math.min(sw / cw, sh / ch);
  return Number.isFinite(scale) && scale > 0 ? scale : 1;
}

export function clampZoom(zoom: number, bounds: ViewportZoomBounds): number {
  const z = Number.isFinite(zoom) ? zoom : 1;
  return Math.max(bounds.minZoom, Math.min(bounds.maxZoom, z));
}

/**
 * Clamps panX / panY symmetrically around stage center so the content remains
 * comfortably reachable across every edge/corner at high zoom while never
 * disappearing completely off-screen.
 */
export function clampViewportPan(
  panX: number,
  panY: number,
  zoom: number,
  metrics: ViewportMetrics,
): { panX: number; panY: number } {
  const totalScale = Math.max(1e-4, metrics.baseScale * zoom);
  const renderedW = Math.max(1, metrics.contentW) * totalScale;
  const renderedH = Math.max(1, metrics.contentH) * totalScale;
  const stageW = Math.max(1, metrics.stageW);
  const stageH = Math.max(1, metrics.stageH);

  const marginX = Math.min(48, Math.min(renderedW, stageW) * 0.18);
  const marginY = Math.min(48, Math.min(renderedH, stageH) * 0.18);

  const maxPanX = Math.abs(renderedW - stageW) / 2 + marginX;
  const maxPanY = Math.abs(renderedH - stageH) / 2 + marginY;

  const safeX = Number.isFinite(panX) ? panX : 0;
  const safeY = Number.isFinite(panY) ? panY : 0;

  return {
    panX: Math.max(-maxPanX, Math.min(maxPanX, safeX)),
    panY: Math.max(-maxPanY, Math.min(maxPanY, safeY)),
  };
}

/**
 * Converts a point in stage-relative LTR CSS pixels into content-space coordinates.
 * Completely independent of document `dir` (RTL/LTR).
 */
export function stagePointToContent(
  stageX: number,
  stageY: number,
  viewport: ViewportState,
  metrics: ViewportMetrics,
): Point2D {
  const totalScale = Math.max(1e-4, metrics.baseScale * viewport.zoom);
  const cx = metrics.stageW / 2;
  const cy = metrics.stageH / 2;
  return {
    x: (stageX - cx - viewport.panX) / totalScale + metrics.contentW / 2,
    y: (stageY - cy - viewport.panY) / totalScale + metrics.contentH / 2,
  };
}

/**
 * Converts a content-space coordinate back into stage-relative LTR CSS pixels.
 */
export function contentPointToStage(
  contentX: number,
  contentY: number,
  viewport: ViewportState,
  metrics: ViewportMetrics,
): Point2D {
  const totalScale = Math.max(1e-4, metrics.baseScale * viewport.zoom);
  const cx = metrics.stageW / 2;
  const cy = metrics.stageH / 2;
  return {
    x: (contentX - metrics.contentW / 2) * totalScale + cx + viewport.panX,
    y: (contentY - metrics.contentH / 2) * totalScale + cy + viewport.panY,
  };
}

/**
 * Zooms cleanly around `(anchorX, anchorY)` in stage coordinates so the content point
 * directly underneath the cursor stays pinned to the exact same screen pixel.
 */
export function zoomAtStagePoint(
  prev: ViewportState,
  requestedZoom: number,
  anchorX: number,
  anchorY: number,
  metrics: ViewportMetrics,
  bounds: ViewportZoomBounds,
  clampPan = true,
): ViewportState {
  const safePrevZoom = Math.max(1e-4, prev.zoom);
  const nextZoom = clampZoom(requestedZoom, bounds);
  const ratio = nextZoom / safePrevZoom;
  const cx = metrics.stageW / 2;
  const cy = metrics.stageH / 2;

  const rawPanX = anchorX - cx - (anchorX - cx - prev.panX) * ratio;
  const rawPanY = anchorY - cy - (anchorY - cy - prev.panY) * ratio;

  if (!clampPan) {
    return { zoom: nextZoom, panX: rawPanX, panY: rawPanY };
  }
  const clamped = clampViewportPan(rawPanX, rawPanY, nextZoom, metrics);
  return { zoom: nextZoom, panX: clamped.panX, panY: clamped.panY };
}

/**
 * Translates a two-finger touch pinch & drag delta into simultaneous
 * zoom-around-midpoint and pan without drifting the midpoint anchor.
 */
export function applyPinchAndPan(
  prev: ViewportState,
  p0Prev: Point2D,
  p1Prev: Point2D,
  p0Curr: Point2D,
  p1Curr: Point2D,
  metrics: ViewportMetrics,
  bounds: ViewportZoomBounds,
): ViewportState {
  const prevDist = Math.hypot(p1Prev.x - p0Prev.x, p1Prev.y - p0Prev.y);
  const currDist = Math.hypot(p1Curr.x - p0Curr.x, p1Curr.y - p0Curr.y);
  const prevMidX = (p0Prev.x + p1Prev.x) / 2;
  const prevMidY = (p0Prev.y + p1Prev.y) / 2;
  const currMidX = (p0Curr.x + p1Curr.x) / 2;
  const currMidY = (p0Curr.y + p1Curr.y) / 2;

  const scaleFactor = prevDist > 4 && currDist > 4 ? currDist / prevDist : 1;
  const nextZoom = clampZoom(prev.zoom * scaleFactor, bounds);
  const ratio = nextZoom / Math.max(1e-4, prev.zoom);

  const cx = metrics.stageW / 2;
  const cy = metrics.stageH / 2;

  // Keep content under prevMid pinned to currMid
  const rawPanX = currMidX - cx - (prevMidX - cx - prev.panX) * ratio;
  const rawPanY = currMidY - cy - (prevMidY - cy - prev.panY) * ratio;
  const clamped = clampViewportPan(rawPanX, rawPanY, nextZoom, metrics);

  return {
    zoom: nextZoom,
    panX: clamped.panX,
    panY: clamped.panY,
  };
}

/**
 * Normalizes wheel delta across mouse wheels & trackpad pinch gestures
 * into a smooth multiplicative zoom factor.
 */
export function computeWheelNextZoom(
  currentZoom: number,
  deltaY: number,
  deltaMode: number,
  ctrlKey: boolean,
  bounds: ViewportZoomBounds,
): number {
  const modeScale = deltaMode === 1 ? 16 : deltaMode === 2 ? 120 : 1;
  const normDelta = Math.max(-240, Math.min(240, deltaY * modeScale));
  const sensitivity = ctrlKey ? 0.0085 : 0.0022;
  const factor = Math.exp(-normDelta * sensitivity);
  return clampZoom(currentZoom * factor, bounds);
}

/** Returns actual CSS-px / content-px percentage (e.g. `100` for 1:1 native resolution). */
export function getActualZoomPct(zoom: number, baseScale = 1): number {
  return Math.max(1, Math.round(zoom * baseScale * 100));
}

/** Computes the viewport state representing "Fit to View" centered in stage. */
export function computeFitViewport(
  mode: 'pixel' | 'fit_relative',
  stageW: number,
  stageH: number,
  contentW: number,
  contentH: number,
  bounds: ViewportZoomBounds,
  paddingPx = 16,
): ViewportState {
  if (mode === 'fit_relative') {
    return {
      zoom: clampZoom(1, bounds),
      panX: 0,
      panY: 0,
    };
  }
  const fit = computeFitScale(stageW, stageH, contentW, contentH, paddingPx);
  return {
    zoom: clampZoom(fit, bounds),
    panX: 0,
    panY: 0,
  };
}

/** Computes the viewport state representing actual 100% pixel resolution (1 content px = 1 CSS px). */
export function computeNative100Viewport(
  mode: 'pixel' | 'fit_relative',
  prev: ViewportState,
  metrics: ViewportMetrics,
  bounds: ViewportZoomBounds,
): ViewportState {
  const targetZoom =
    mode === 'fit_relative'
      ? clampZoom(1 / Math.max(1e-4, metrics.baseScale), bounds)
      : clampZoom(1, bounds);
  return zoomAtStagePoint(prev, targetZoom, metrics.stageW / 2, metrics.stageH / 2, metrics, bounds, true);
}
````



## 7. العقود البرمجية والاعتماديات

تعريفات TypeScript الآتية من المصدر للتفسير، لا تتحول إلى شاشات أو schema جديد. معظم الوظائف تستخدم المتصفح فقط: CanvasRenderingContext2D، ImageData، TypedArray، DOMMatrix، Blob، FileReader، IndexedDB، TextEncoder. React وThree.js وTS وVite هي بيئة ROKA لا متطلبات Carpet Design. الاختبارات تستخدم node:test/node:assert؛ نفّذ المقابل في JS أو harness منفصل. أسماء الدوال التي تظهر في فروع خارج التقاطع لا تُنفّذ في الهدف.


### Point2D

- Original: [`src/types/index.ts:85–88`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L85-L88)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface Point2D {
  x: number;
  y: number;
}
````


### AreaRugCropMargins

- Original: [`src/types/index.ts:183–188`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L183-L188)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface AreaRugCropMargins {
  top: number;
  right: number;
  bottom: number;
  left: number;
}
````


### CarpetPaletteSwatch

- Original: [`src/types/index.ts:343–350`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L343-L350)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface CarpetPaletteSwatch {
  id: string;
  originalHex: string;
  targetHex: string;
  sharePct: number;
  locked: boolean;
  mergedOriginalHexes?: string[];
}
````


### CarpetPaletteConfig

- Original: [`src/types/index.ts:352–361`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L352-L361)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface CarpetPaletteConfig {
  enabled: boolean;
  sourceTextureUrl: string;
  maxColors: number;
  mergeThreshold: number;
  chromaWeight: number;
  shadowPreserve: number;
  intensity: number;
  swatches: CarpetPaletteSwatch[];
}
````


### DesignInputType

- Original: [`src/types/index.ts:832–832`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L832-L832)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export type DesignInputType = 'repeat_unit' | 'full_rug' | 'plain_carpet';
````


### DesignCalibrationStatus

- Original: [`src/types/index.ts:834–834`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L834-L834)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export type DesignCalibrationStatus = 'calibrated' | 'uncalibrated';
````


### DesignOrientationDeg

- Original: [`src/types/index.ts:836–836`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L836-L836)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export type DesignOrientationDeg = 0 | 90 | 180 | 270;
````


### DesignBlobRef

- Original: [`src/types/index.ts:842–848`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L842-L848)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface DesignBlobRef {
  blobId: string;
  mimeType: string;
  widthPx: number;
  heightPx: number;
  sizeBytes: number;
}
````


### DesignPrepSettings

- Original: [`src/types/index.ts:850–858`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L850-L858)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface DesignPrepSettings {
  cropMargins: AreaRugCropMargins;
  rotationDeg: DesignOrientationDeg;
  flipHorizontal: boolean;
  flipVertical: boolean;
  preserveAspect: boolean;
  rectifyQuad?: [Point2D, Point2D, Point2D, Point2D];
  cropCalibrationConfirmed?: boolean;
}
````


### DesignRepeatSettings

- Original: [`src/types/index.ts:860–871`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L860-L871)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface DesignRepeatSettings {
  mode: DesignRepeatMode;
  previewScaleMode: DesignPreviewScaleMode;
  repeatsX: number;
  repeatsY: number;
  unitCountAcrossPreview: number;
  showSeamLines: boolean;
  showSeamJunctionZoom: boolean;
  junctionZoomFactor: number;
  referenceRollWidthCm: number;
  referenceRoomWidthCm: number;
}
````


### DesignMaskRecord

- Original: [`src/types/index.ts:899–915`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L899-L915)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface DesignMaskRecord {
  id: string;
  name: string;
  visible: boolean;
  locked: boolean;
  /** Exact pixel dimensions matching the revision the mask belongs to. */
  widthPx: number;
  heightPx: number;
  /** Ties this mask strictly to the source image revision ('orig' or preparedBlobRef.blobId). */
  sourceRevisionId: string;
  featherPx: number;
  blobRef: DesignBlobRef;
  pixelCount: number;
  coveragePct: number;
  createdAt: string;
  updatedAt: string;
}
````


### SelectiveRecolorConfig

- Original: [`src/types/index.ts:887–897`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L887-L897)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface SelectiveRecolorConfig {
  targetHex: string;
  yarnSwatchId?: string | null;
  yarnCode?: string;
  yarnName?: string;
  preserveLuminance: boolean;
  strength: number;
  featherPx: number;
  lockedColorHexes: string[];
  lockTolerance: number;
}
````


### DesignColorway

- Original: [`src/types/index.ts:990–1015`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L990-L1015)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface DesignColorway {
  id: string;
  name: string;
  code?: string;
  createdAt: string;
  updatedAt: string;
  /** Distinguishes global OKLab palette recolor from mask-scoped selective recolor. */
  mode?: 'global' | 'selective';
  maskId?: string | null;
  sourceRevisionId?: string | null;
  yarnSwatchId?: string | null;
  selectiveConfig?: SelectiveRecolorConfig;
  /** Recipe used with carpetPaletteEngine (non-destructive global recoloring). */
  maxColors: number;
  mergeThreshold: number;
  chromaWeight: number;
  shadowPreserve: number;
  intensity: number;
  swatches: CarpetPaletteSwatch[];
  /** Optional rendered preview Blob reference stored in IndexedDB `design_blobs`. */
  previewBlobRef?: DesignBlobRef | null;
  /** Commercial project-use approval status only (never manufacturing/machine approval). */
  approvalStatus?: DesignApprovalStatus;
  approvedAt?: string;
  approvedRevisionId?: string | null;
}
````


### DesignRecord

- Original: [`src/types/index.ts:1051–1085`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L1051-L1085)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface DesignRecord {
  id: string;
  name: string;
  /** Real SKU only when explicitly provided by the user. Empty string when unknown (never FL-* fallback). */
  sku: string;
  /** Real color code only when explicitly provided by the user. */
  colorCode: string;
  notes: string;
  inputType: DesignInputType;
  /** Original untouched image file stored as a binary Blob in IndexedDB `design_blobs`. */
  originalBlobRef: DesignBlobRef;
  /** Derived non-destructive prepared revision Blob (crop/rotate/flip/rectify). */
  preparedBlobRef: DesignBlobRef | null;
  /** Lightweight thumbnail Blob for library cards. */
  thumbnailBlobRef: DesignBlobRef | null;
  /** Real physical dimensions (cm) of the base image BEFORE 90/270 rotation swap. */
  widthCm: number;
  lengthCm: number;
  calibrationStatus: DesignCalibrationStatus;
  /** Stored separately from prep rotation for clear orientation tracking. */
  orientationDeg: DesignOrientationDeg;
  prep: DesignPrepSettings;
  repeat: DesignRepeatSettings;
  colorways: DesignColorway[];
  activeColorwayId: string | null;
  /** Optional Batch 2 layered editor document (masks, layers, revisions, flattened preview ref). */
  editorDoc?: DesignEditorDoc | null;
  paletteState?: CarpetPaletteConfig;
  /** Commercial project-use approval status only (never manufacturing/machine approval). */
  approvalStatus?: DesignApprovalStatus;
  approvedAt?: string;
  approvedRevisionId?: string | null;
  createdAt: string;
  updatedAt: string;
}
````


### GalleryCropRect

- Original: [`src/types/index.ts:763–768`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L763-L768)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface GalleryCropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}
````


### RollGalleryItem

- Original: [`src/types/index.ts:770–804`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L770-L804)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface RollGalleryItem {
  id: string;
  name: string;
  catalogItemId: string | null;
  imageUrl: string;
  heightM: number;
  diameterCm: number;
  scaleMode: GalleryScaleMode;
  repeatWidthCm: number;
  repeatLengthCm: number;
  repeatCountVertical: number;
  aspectLocked: boolean;
  orientationDeg: GalleryPatternOrientation;
  wrapStartAngleDeg: number;
  isSeamless: boolean;
  cropRect?: GalleryCropRect;
  isPlainCarpet?: boolean;
  plainCarpetScale?: number;
  sku?: string;
  colorCode?: string;
  verticalOffset?: number;
  pileIntensity?: number;
  edgeShadeIntensity?: number;
  detailSharpness?: number;
  /** Display-only Batch 4 yarn/pile/weave simulation on 3D roll & gallery floor. */
  pileSimulation?: PileSimulationConfig;
  /** Optional link back to a Design Library record, specific revision, and colorway. */
  designId?: string;
  revisionId?: string | null;
  colorwayId?: string;
  designInputType?: DesignInputType;
  designCalibrated?: boolean;
  /** Explicit origin classification so upload/catalog/design flows never leak stale codes. */
  sourceKind?: 'design_library' | 'catalog' | 'upload' | 'preset' | 'studio_recolor' | 'duplicate';
}
````


### RollGalleryState

- Original: [`src/types/index.ts:806–830`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L806-L830)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface RollGalleryState {
  collectionName: string;
  template: GalleryTemplate;
  spacingCm: number;
  showCollectionTitle: boolean;
  showHeightIndicator: boolean;
  showMaterialNames: boolean;
  showSideDecorRolls?: boolean;
  neutralLighting?: boolean;
  carpetFloorFromSelectedRoll?: boolean;
  floorMode?: GalleryFloorMode;
  floorRotationDeg?: GalleryPatternOrientation;
  displayMode?: GalleryDisplayMode;
  lighting?: GalleryLightingConfig;
  sideDecorCount?: number;
  sideDecorLightIntensity?: number;
  sideDecorPaletteMode?: GallerySideDecorPaletteMode;
  qualityPreset?: GalleryQualityPreset;
  labelMode?: GalleryLabelMode;
  customCamera?: GalleryCustomCamera;
  cameraFovDeg?: number;
  selectedRollId: string | null;
  rolls: RollGalleryItem[];
  updatedAt: string;
}
````


### PileSimulationConfig

- Original: [`src/types/index.ts:1122–1139`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L1122-L1139)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface PileSimulationConfig {
  enabled: boolean;
  pileType: PileTextureStyle;
  /** Pile lay angle in degrees (0..360). */
  pileDirectionDeg: number;
  /** Tuft/weave micro-detail density multiplier per meter (0.4..2.5). */
  detailDensity: number;
  /** Surface micro-roughness (0.2..1.0). */
  roughness: number;
  /** Velvet/silk directional sheen highlight (0..1.0). */
  sheen: number;
  /** Subtle natural yarn variation across tufts (0..1.0). */
  surfaceVariation: number;
  /** Neutral Color Review Mode: removes room ambient tint so colorway tones stay objective. */
  neutralColorReview: boolean;
  /** Non-destructive comparison view toggle. */
  compareView?: PileCompareView;
}
````


### DesignOutputSnapshot

- Original: [`src/types/index.ts:1143–1164`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L1143-L1164)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface DesignOutputSnapshot {
  id: string;
  label: string;
  designId: string;
  designName: string;
  /** Real SKU only when present, otherwise strictly "". */
  sku: string;
  colorwayId: string | null;
  colorwayName: string;
  /** Real color code only when present, otherwise strictly "". */
  colorCode: string;
  inputType: DesignInputType;
  unitWidthCm: number;
  unitLengthCm: number;
  calibrated: boolean;
  orientationDeg: DesignOrientationDeg;
  sourceKind: DesignOutputSnapshotSource;
  isSimulatedLighting: boolean;
  lightingLabel: string;
  blobRef: DesignBlobRef;
  createdAt: string;
}
````


### CatalogEntryItem

- Original: [`src/types/index.ts:1183–1191`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L1183-L1191)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface CatalogEntryItem {
  id: string;
  designId: string;
  colorwayId: string | null;
  imageSourceKind: CatalogImageSourceKind;
  snapshotId?: string | null;
  customCaption?: string;
  showCodes: boolean;
}
````


### CarpetCatalogDoc

- Original: [`src/types/index.ts:1201–1216`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L1201-L1216)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface CarpetCatalogDoc {
  id: string;
  name: string;
  collectionSubtitle: string;
  brandName: string;
  logoBlobRef?: DesignBlobRef | null;
  includeToc: boolean;
  pageSize: CatalogPageSizePreset;
  customWidthMm: number;
  customHeightMm: number;
  marginMm: number;
  themePreset: CatalogThemePreset;
  pages: CatalogPageRecord[];
  createdAt: string;
  updatedAt: string;
}
````


### SampleBoardItem

- Original: [`src/types/index.ts:1226–1243`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L1226-L1243)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface SampleBoardItem {
  id: string;
  role: 'primary' | 'secondary';
  designId: string;
  colorwayId: string | null;
  imageSourceKind: 'clean_design' | 'snapshot';
  snapshotId?: string | null;
  displayMode: SampleBoardDisplayMode;
  widthCm: number;
  heightCm: number;
  xCm: number;
  yCm: number;
  zIndex: number;
  showCodes: boolean;
  labelOverride?: string;
  /** Locks position & size during automatic board layout packing. */
  pinned?: boolean;
}
````


### SampleBoardDoc

- Original: [`src/types/index.ts:1245–1257`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/src/types/index.ts#L1245-L1257)
- Blob SHA: `f09feff309e94580fa76a679afc0b2f7df8f6fb7`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
export interface SampleBoardDoc {
  id: string;
  name: string;
  widthCm: number;
  heightCm: number;
  presetName: string;
  backgroundPreset: SampleBoardSurfacePreset;
  showGrid: boolean;
  showScaleRuler: boolean;
  items: SampleBoardItem[];
  createdAt: string;
  updatedAt: string;
}
````


### Dependency map (integration notes, not original code)
- designEngine → cleanGeom/isFinitePositive/isFiniteNonNegative (cuttingEngine); non-shared commercial bridge excluded.
- designImageOps → rectifyImageToCanvas + palette engine + createBlobId; image policy → file validation.
- recolor engine → perceptual converters + typed masks; keep mask IDs and bounds.
- rollGalleryMath → type contracts, colorFidelity → pure color conversions; processedRollCanvas references normalizeCropRect and Canvas APIs; no Three.js port.
- floorRenderer → homography, pileSimulation and scene canvas constants; full renderer has unrelated props/rug/plain modules, excluded. Replace constants with target canvas size, feed only target-compatible layers.
- board → designEngine.computeEffectivePhysicalDims + source image resolver; catalog → source data; PDF → canvas JPEG. Use existing snapshot image resolver.
- IDB → native transactions; backup validators also reference many ROKA type/validation helpers not appropriate for target; implement equivalent checks in current v2.1 validation, do not paste whole schema.
- Test imports and fixtures may name out-of-scope dependencies: keep those only for original reproduction in ROKA, not as a feature list for Carpet.


## 8. اختبارات ROKA الأصلية ذات الصلة

اختبارات مقتبسة حرفياً؛ الاختبارات المختلطة تحافظ على سياقها الأصلي، لكن تُترجم فقط assertions المشتركة. لم تُنفذ هنا. عند تشغيل النسخة المثبتة في بيئة المشروع الأصلية، أمر الاختبارات الموثق: `npx --no-install tsx --test tests/*.test.ts` بعد تثبيت اعتماديات المشروع. لا تستبدل اختبارات التطبيق الهدف بنتائج التقرير القديم.


### Test imports and fixtures (original context; do not migrate unrelated imports)

- Original: [`tests/roka-design-foundation.test.ts:1–71`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-design-foundation.test.ts#L1-L71)
- Blob SHA: `e6b453dee999d18417ee32286118bf9a4b7cfa98`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildDesignTransferPayload,
  computeEffectivePhysicalDims,
  computeFastChecksum,
  computeUnitsAcrossSpan,
  createDesignRecord,
  findDesignReferences,
  getRemovableBlobIdsForDesign,
  isDesignCalibrated,
} from '../src/engines/design/designEngine';
import {
  buildBackupEnvelope,
  buildBackupV3Envelope,
  parseAndValidateBackup,
  validateDesignRecord,
} from '../src/services/backup/backupService';
import { resolveHydrationState } from '../src/services/storage/hydration';
import { createInitialStudioState, createSeedProjects, createSeedSchedules, SEED_CATALOG } from '../src/data/seed';
import { createInitialRollGalleryState, createRollGalleryItem } from '../src/engines/gallery/rollGalleryMath';
import { STORAGE_KEYS } from '../src/services/storage/indexedDb';
import type { DesignBackupBlobEntry, DesignColorway, DesignRecord } from '../src/types';

const SAMPLE_PNG_BYTES = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFElEQVR42mP8z8BQz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC',
  'base64',
);
const SAMPLE_PNG_B64 = SAMPLE_PNG_BYTES.toString('base64');

function makeBlobEntry(base64 = SAMPLE_PNG_B64, mimeType = 'image/png'): DesignBackupBlobEntry {
  const bytes = Buffer.from(base64, 'base64');
  return {
    mimeType,
    sizeBytes: bytes.length,
    base64,
    checksum: computeFastChecksum(base64),
  };
}

function makeSampleDesign(
  inputType: 'repeat_unit' | 'full_rug' | 'plain_carpet',
  overrides: Partial<Parameters<typeof createDesignRecord>[0]> = {},
): DesignRecord {
  const id = overrides.id ?? `dsn-${inputType}`;
  return createDesignRecord({
    id,
    name: overrides.name ?? `تصميم ${inputType}`,
    inputType,
    sku: overrides.sku,
    colorCode: overrides.colorCode,
    widthCm: overrides.widthCm,
    lengthCm: overrides.lengthCm,
    calibrationStatus: overrides.calibrationStatus,
    originalBlobRef: {
      blobId: `${id}:orig`,
      mimeType: 'image/png',
      widthPx: 2,
      heightPx: 2,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
    thumbnailBlobRef: {
      blobId: `${id}:thumb`,
      mimeType: 'image/png',
      widthPx: 2,
      heightPx: 2,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
  });
}

````


### Original test: ROKA Case B: 80cm unit on 400cm roll yields exactly 5 full units

- Original: [`tests/roka-design-foundation.test.ts:88–94`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-design-foundation.test.ts#L88-L94)
- Blob SHA: `e6b453dee999d18417ee32286118bf9a4b7cfa98`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA Case B: 80cm unit on 400cm roll yields exactly 5 full units', () => {
  const res = computeUnitsAcrossSpan(400, 80);
  assert.equal(res.exactUnits, 5);
  assert.equal(res.fullUnits, 5);
  assert.equal(res.remainderRatio, 0);
  assert.equal(res.remainderCm, 0);
});
````


### Original test: ROKA Case C: 500cm room width with 80cm unit yields 6.25 (6 full + 0.25 clipped, no integer snap)

- Original: [`tests/roka-design-foundation.test.ts:96–102`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-design-foundation.test.ts#L96-L102)
- Blob SHA: `e6b453dee999d18417ee32286118bf9a4b7cfa98`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA Case C: 500cm room width with 80cm unit yields 6.25 (6 full + 0.25 clipped, no integer snap)', () => {
  const res = computeUnitsAcrossSpan(500, 80);
  assert.equal(res.exactUnits, 6.25);
  assert.equal(res.fullUnits, 6);
  assert.equal(res.remainderRatio, 0.25);
  assert.equal(res.remainderCm, 20);
});
````


### Original test: ROKA Case D: 90° and 270° rotation swaps physical axes while keeping base dims intact

- Original: [`tests/roka-design-foundation.test.ts:104–138`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-design-foundation.test.ts#L104-L138)
- Blob SHA: `e6b453dee999d18417ee32286118bf9a4b7cfa98`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA Case D: 90° and 270° rotation swaps physical axes while keeping base dims intact', () => {
  const d = makeSampleDesign('repeat_unit', { widthCm: 80, lengthCm: 120, calibrationStatus: 'calibrated' });

  const eff0 = computeEffectivePhysicalDims(d);
  assert.equal(eff0.widthCm, 80);
  assert.equal(eff0.lengthCm, 120);
  assert.equal(eff0.axesSwapped, false);

  const eff90 = computeEffectivePhysicalDims({
    ...d,
    prep: { ...d.prep, rotationDeg: 90 },
  });
  assert.equal(eff90.widthCm, 120);
  assert.equal(eff90.lengthCm, 80);
  assert.equal(eff90.axesSwapped, true);

  const eff180 = computeEffectivePhysicalDims({
    ...d,
    prep: { ...d.prep, rotationDeg: 180 },
  });
  assert.equal(eff180.widthCm, 80);
  assert.equal(eff180.lengthCm, 120);
  assert.equal(eff180.axesSwapped, false);

  const eff270 = computeEffectivePhysicalDims({
    ...d,
    prep: { ...d.prep, rotationDeg: 270 },
  });
  assert.equal(eff270.widthCm, 120);
  assert.equal(eff270.lengthCm, 80);
  assert.equal(eff270.axesSwapped, true);
  // Base metadata untouched
  assert.equal(d.widthCm, 80);
  assert.equal(d.lengthCm, 120);
});
````


### Original test: ROKA Case E & J: 3 colorways stay linked to 1 design and SKU discipline prevents FL-* leakage

- Original: [`tests/roka-design-foundation.test.ts:140–187`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-design-foundation.test.ts#L140-L187)
- Blob SHA: `e6b453dee999d18417ee32286118bf9a4b7cfa98`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA Case E & J: 3 colorways stay linked to 1 design and SKU discipline prevents FL-* leakage', () => {
  const noSku = makeSampleDesign('repeat_unit', { widthCm: 80, lengthCm: 80, calibrationStatus: 'calibrated' });
  const now = new Date().toISOString();
  const cws: DesignColorway[] = [1, 2, 3].map((i) => ({
    id: `cw-${i}`,
    name: `توليفة ${i}`,
    code: i === 2 ? 'CW-GOLD' : undefined,
    createdAt: now,
    updatedAt: now,
    maxColors: 3,
    mergeThreshold: 0.08,
    chromaWeight: 2.2,
    shadowPreserve: 0.8,
    intensity: 1,
    swatches: [
      { id: 'sw-0', originalHex: '#334455', targetHex: i === 1 ? '#AA2233' : i === 2 ? '#C49A3D' : '#1E6F5C', sharePct: 100, locked: false },
    ],
    previewBlobRef: null,
  }));
  noSku.colorways = cws;
  assert.equal(validateDesignRecord(noSku)?.colorways.length, 3);

  // Without SKU -> strictly empty string, NEVER FL-*
  const transferEmptySku = buildDesignTransferPayload(noSku, cws[0], 'data:image/png;base64,' + SAMPLE_PNG_B64);
  assert.equal(transferEmptySku.sku, '');
  assert.equal(transferEmptySku.colorCode, '');
  assert.ok(!transferEmptySku.sku.startsWith('FL-'));

  // RollGalleryItem constructed with explicit empty sku must NOT inherit FL-* default
  const rollNoSku = createRollGalleryItem(0, {
    id: 'roll-test-1',
    name: transferEmptySku.name,
    catalogItemId: null,
    imageUrl: transferEmptySku.imageUrl,
    sku: transferEmptySku.sku,
    colorCode: transferEmptySku.colorCode,
    designId: transferEmptySku.designId,
    colorwayId: transferEmptySku.colorwayId ?? undefined,
  });
  assert.equal(rollNoSku.sku, '');
  assert.equal(rollNoSku.colorCode, '');

  // With explicit real SKU -> exact SKU transferred
  const withSku = makeSampleDesign('repeat_unit', { sku: 'ROKA-8801', colorCode: 'CLR-09', calibrationStatus: 'calibrated' });
  const transferRealSku = buildDesignTransferPayload(withSku, null, 'data:image/png;base64,' + SAMPLE_PNG_B64);
  assert.equal(transferRealSku.sku, 'ROKA-8801');
  assert.equal(transferRealSku.colorCode, 'CLR-09');
});
````


### Original test: ROKA Case G: v3 backup round-trips designs + binary blobs, rejects missing/corrupt blobs, preserves v2 compatibility

- Original: [`tests/roka-design-foundation.test.ts:189–261`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-design-foundation.test.ts#L189-L261)
- Blob SHA: `e6b453dee999d18417ee32286118bf9a4b7cfa98`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA Case G: v3 backup round-trips designs + binary blobs, rejects missing/corrupt blobs, preserves v2 compatibility', () => {
  const d = makeSampleDesign('repeat_unit', { widthCm: 80, lengthCm: 80, calibrationStatus: 'calibrated', sku: 'RK-10' });
  const now = new Date().toISOString();
  d.colorways = [
    {
      id: 'cw-1',
      name: 'توليفة أزرق',
      createdAt: now,
      updatedAt: now,
      maxColors: 2,
      mergeThreshold: 0.08,
      chromaWeight: 2,
      shadowPreserve: 0.85,
      intensity: 1,
      swatches: [{ id: 's0', originalHex: '#FFFFFF', targetHex: '#1D4ED8', sharePct: 100, locked: false }],
      previewBlobRef: {
        blobId: `${d.id}:cw1`,
        mimeType: 'image/png',
        widthPx: 2,
        heightPx: 2,
        sizeBytes: SAMPLE_PNG_BYTES.length,
      },
    },
  ];

  const baseData = {
    projects: createSeedProjects(),
    activeProjectId: null,
    catalog: [...SEED_CATALOG],
    customScenes: [],
    schedules: createSeedSchedules(),
    studio: createInitialStudioState(),
    gallery: createInitialRollGalleryState(5),
  };

  // Valid v3 round-trip
  const envV3 = buildBackupV3Envelope(
    { ...baseData, designs: [d] },
    {
      [d.originalBlobRef.blobId]: makeBlobEntry(),
      [d.thumbnailBlobRef!.blobId]: makeBlobEntry(),
      [`${d.id}:cw1`]: makeBlobEntry(),
    },
  );
  const parsedOk = parseAndValidateBackup(JSON.stringify(envV3));
  assert.equal(parsedOk.ok, true);
  assert.equal(parsedOk.envelope?.schemaVersion, 3);
  assert.equal(parsedOk.envelope?.data.designs?.length, 1);
  assert.equal(parsedOk.envelope?.data.designs?.[0].colorways.length, 1);

  // Reject missing original image blob
  const missingBlob = structuredClone(envV3);
  delete missingBlob.designBlobs![d.originalBlobRef.blobId];
  const parsedMissing = parseAndValidateBackup(JSON.stringify(missingBlob));
  assert.equal(parsedMissing.ok, false);
  assert.match(parsedMissing.error ?? '', /مفقود/);

  // Reject corrupted checksum
  const badChecksum = structuredClone(envV3);
  badChecksum.designBlobs![d.originalBlobRef.blobId].checksum = 'deadbeef';
  const parsedBadSum = parseAndValidateBackup(JSON.stringify(badChecksum));
  assert.equal(parsedBadSum.ok, false);

  // Reject corrupted JSON
  const parsedBadJson = parseAndValidateBackup('{not-valid-json');
  assert.equal(parsedBadJson.ok, false);

  // Backward compatibility: v2 backup without designs still validates cleanly
  const envV2 = buildBackupEnvelope(baseData);
  const parsedV2 = parseAndValidateBackup(JSON.stringify(envV2));
  assert.equal(parsedV2.ok, true);
  assert.equal(parsedV2.envelope?.schemaVersion, 2);
});
````


### Test imports and fixtures (original context; do not migrate unrelated imports)

- Original: [`tests/roka-batch3-color-seam.test.ts:1–122`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch3-color-seam.test.ts#L1-L122)
- Blob SHA: `2010fe164843c80ff492fab2d8b7ec9488aae3a1`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeSwatchAffectedMask,
  extractCarpetPalette,
  mergePaletteSwatches,
  recolorPixelsWithPalette,
  splitPaletteSwatch,
} from '../src/engines/visualization/carpetPaletteEngine';
import {
  collectAllReferencedBlobIds,
  computeFastChecksum,
  createDesignRecord,
} from '../src/engines/design/designEngine';
import {
  applyCloneStrokeOnRgba,
  applyFloodFillOnRgba,
  applyPaintStrokeOnRgba,
  applyRasterDeltaPatch,
  computeSeamEdgeMetrics,
  computeWrapOffsets,
  createEditorDocFromDesign,
  createEditorHistoryStack,
  DEFAULT_YARN_LIBRARY,
  finalizeRasterChanges,
  offsetRgbaByHalf,
  pushEditorHistory,
  RasterPixelChange,
} from '../src/engines/design/designEditorEngine';
import {
  buildBackupEnvelope,
  buildBackupV3Envelope,
  parseAndValidateBackup,
  validateDesignRecord,
} from '../src/services/backup/backupService';
import {
  createInitialStudioState,
  createSeedProjects,
  createSeedSchedules,
  SEED_CATALOG,
} from '../src/data/seed';
import { createInitialRollGalleryState } from '../src/engines/gallery/rollGalleryMath';
import type {
  DesignBackupBlobEntry,
  DesignRecord,
  EditorSavedRevision,
} from '../src/types';

const SAMPLE_PNG_BYTES = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFElEQVR42mP8z8BQz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC',
  'base64',
);
const SAMPLE_PNG_B64 = SAMPLE_PNG_BYTES.toString('base64');

function makeBlobEntry(base64 = SAMPLE_PNG_B64, mimeType = 'image/png'): DesignBackupBlobEntry {
  const bytes = Buffer.from(base64, 'base64');
  return {
    mimeType,
    sizeBytes: bytes.length,
    base64,
    checksum: computeFastChecksum(base64),
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function buildSegmentedRgba(segments: Array<{ hex: string; count: number }>): Uint8ClampedArray {
  const total = segments.reduce((sum, s) => sum + s.count, 0);
  const out = new Uint8ClampedArray(total * 4);
  let idx = 0;
  for (const seg of segments) {
    const [r, g, b] = hexToRgb(seg.hex);
    for (let i = 0; i < seg.count; i++) {
      const off = idx * 4;
      out[off] = r;
      out[off + 1] = g;
      out[off + 2] = b;
      out[off + 3] = 255;
      idx++;
    }
  }
  return out;
}

function makeBaseDesign(id = 'dsn-b3-test'): DesignRecord {
  return createDesignRecord({
    id,
    name: 'تصميم الدفعة الثالثة',
    inputType: 'repeat_unit',
    sku: 'RK-B3-01',
    colorCode: 'BG-01',
    widthCm: 80,
    lengthCm: 100,
    calibrationStatus: 'calibrated',
    originalBlobRef: {
      blobId: `${id}:orig`,
      mimeType: 'image/png',
      widthPx: 64,
      heightPx: 48,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
    thumbnailBlobRef: {
      blobId: `${id}:thumb`,
      mimeType: 'image/png',
      widthPx: 32,
      heightPx: 24,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
  });
}

// ============================================================================
// 1. Color Extraction & Global Recolor Regression Tests
// ============================================================================

````


### Original test: Batch3-1: palette extraction preserves 6 distinct colors and muted beige/rose shades without collapsing to 2

- Original: [`tests/roka-batch3-color-seam.test.ts:123–160`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch3-color-seam.test.ts#L123-L160)
- Blob SHA: `2010fe164843c80ff492fab2d8b7ec9488aae3a1`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Batch3-1: palette extraction preserves 6 distinct colors and muted beige/rose shades without collapsing to 2', () => {
  // 6 distinct colors -> exactly 6 swatches with accurate shares
  const sixRegions = buildSegmentedRgba([
    { hex: '#E5DCCB', count: 3000 },
    { hex: '#8B1E2D', count: 1800 },
    { hex: '#1F3A5F', count: 1600 },
    { hex: '#2F6F4E', count: 1400 },
    { hex: '#C6922E', count: 1200 },
    { hex: '#4B4B4D', count: 1000 },
  ]);
  const sixPalette = extractCarpetPalette(sixRegions, 100, 100, { maxColors: 6 });
  assert.equal(sixPalette.length, 6);
  const totalShare = sixPalette.reduce((s, sw) => s + sw.sharePct, 0);
  assert.ok(Math.abs(totalShare - 100) <= 0.5);

  // Muted beige/rose/taupe carpet (previously collapsed to 2 colors due to low lightWeight + chaining!)
  const mutedCarpet = buildSegmentedRgba([
    { hex: '#DAD1C5', count: 5100 },
    { hex: '#B9AC9A', count: 2500 },
    { hex: '#8E7D6A', count: 1200 },
    { hex: '#6F584A', count: 800 },
    { hex: '#4A3F38', count: 400 },
  ]);
  const mutedPalette = extractCarpetPalette(mutedCarpet, 100, 100, { maxColors: 6 });
  assert.ok(
    mutedPalette.length >= 4,
    `Expected muted carpet to keep >=4 distinct colors, got ${mutedPalette.length}`,
  );
  assert.ok(mutedPalette[0].sharePct < 65, 'Dominant swatch should not absorb all muted shades');

  // Strictly 2-color design with maxColors=6 -> MUST return 2, zero fabricated duplicates!
  const twoColor = buildSegmentedRgba([
    { hex: '#E5E7EB', count: 7000 },
    { hex: '#1E293B', count: 3000 },
  ]);
  const twoPalette = extractCarpetPalette(twoColor, 100, 100, { maxColors: 6 });
  assert.equal(twoPalette.length, 2);
});
````


### Original test: Batch3-2: recoloring grey ground leaves light leaves, blue accents, and yellow accents with 0 leaked pixels

- Original: [`tests/roka-batch3-color-seam.test.ts:162–224`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch3-color-seam.test.ts#L162-L224)
- Blob SHA: `2010fe164843c80ff492fab2d8b7ec9488aae3a1`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Batch3-2: recoloring grey ground leaves light leaves, blue accents, and yellow accents with 0 leaked pixels', () => {
  const rgba = buildSegmentedRgba([
    { hex: '#9CA3AF', count: 5500 }, // 55% grey background
    { hex: '#E5E7EB', count: 2000 }, // 20% light leaves
    { hex: '#3B82F6', count: 1500 }, // 15% blue flowers
    { hex: '#EAB308', count: 1000 }, // 10% yellow details
  ]);
  const swatches = extractCarpetPalette(rgba, 100, 100, { maxColors: 6 });
  assert.equal(swatches.length, 4);

  const greySwatch = swatches.find((s) => s.originalHex.toUpperCase() === '#9CA3AF');
  assert.ok(greySwatch, 'Expected #9CA3AF swatch to be extracted');

  const affected = computeSwatchAffectedMask(rgba, swatches, greySwatch!.id);
  assert.equal(affected.mask.length, 10000);
  assert.equal(affected.affectedCount, 5500);

  const recoloredSwatches = swatches.map((s) =>
    s.id === greySwatch!.id ? { ...s, targetHex: '#B91C1C' } : s,
  );
  const dst = recolorPixelsWithPalette(rgba, recoloredSwatches, {
    shadowPreserve: 0.75,
    intensity: 1,
    edgeSoftness: 0.032,
  });

  let bgChanged = 0;
  let leavesChanged = 0;
  let blueChanged = 0;
  let yellowChanged = 0;
  for (let i = 0; i < 10000; i++) {
    const off = i * 4;
    const diff =
      Math.abs(dst[off] - rgba[off]) +
      Math.abs(dst[off + 1] - rgba[off + 1]) +
      Math.abs(dst[off + 2] - rgba[off + 2]);
    if (diff > 1) {
      if (i < 5500) bgChanged++;
      else if (i < 7500) leavesChanged++;
      else if (i < 9000) blueChanged++;
      else yellowChanged++;
    }
  }
  assert.equal(bgChanged, 5500);
  assert.equal(leavesChanged, 0, 'Light leaves must NOT leak when recoloring grey background');
  assert.equal(blueChanged, 0, 'Blue region must NOT leak');
  assert.equal(yellowChanged, 0, 'Yellow region must NOT leak');

  // Honest split: refuses to fabricate a fake swatch from an unmerged cluster
  assert.equal(splitPaletteSwatch(swatches, greySwatch!.id).length, 4);

  // Manual merge -> split round-trip restores original count and shares ~100%
  const leafSwatch = swatches.find((s) => s.originalHex.toUpperCase() === '#E5E7EB');
  assert.ok(leafSwatch);
  const merged = mergePaletteSwatches(swatches, leafSwatch!.id, greySwatch!.id);
  assert.equal(merged.length, 3);
  const targetMerged = merged.find((s) => s.id === greySwatch!.id);
  assert.ok(targetMerged && (targetMerged.mergedOriginalHexes?.length ?? 0) === 1);
  const split = splitPaletteSwatch(merged, greySwatch!.id);
  assert.equal(split.length, 4);
  const splitSum = split.reduce((s, sw) => s + sw.sharePct, 0);
  assert.ok(Math.abs(splitSum - 100) <= 0.6);
});
````


### Test imports and fixtures (original context; do not migrate unrelated imports)

- Original: [`tests/roka-editor-batch2.test.ts:1–148`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-editor-batch2.test.ts#L1-L148)
- Blob SHA: `f7d05a2b65899bde4b08ed1473eb186a26212caa`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  collectAllReferencedBlobIds,
  computeEffectivePhysicalDims,
  computeFastChecksum,
  createDesignRecord,
} from '../src/engines/design/designEngine';
import {
  addEditorLayer,
  applyBrushStrokeToMask,
  applyMaskDeltaPatch,
  applySelectiveRecolorToRgba,
  checkMaskCompatibility,
  combineSelectionMasks,
  computeMaskCoverageStats,
  computePreviewShiftHex,
  computeWorkingDimensions,
  countDiffPixelsOutsideMask,
  createColorSelectionMask,
  createEditorDocFromDesign,
  createEditorHistoryStack,
  createEllipseSelectionMask,
  createPolygonSelectionMask,
  createRectSelectionMask,
  createYarnSwatch,
  DEFAULT_YARN_LIBRARY,
  featherMaskAlpha,
  MaskPixelChange,
  pushEditorHistory,
  removeEditorLayer,
  renameEditorLayer,
  reorderEditorLayer,
  toggleLayerLock,
  toggleLayerVisibility,
  updateLayerBlendMode,
  updateLayerOpacity,
  updateLayerTransform,
} from '../src/engines/design/designEditorEngine';
import {
  buildBackupEnvelope,
  buildBackupV3Envelope,
  parseAndValidateBackup,
  validateDesignRecord,
  validateYarnSwatch,
} from '../src/services/backup/backupService';
import { resolveHydrationState } from '../src/services/storage/hydration';
import {
  createInitialStudioState,
  createSeedProjects,
  createSeedSchedules,
  SEED_CATALOG,
} from '../src/data/seed';
import {
  createInitialRollGalleryState,
  GALLERY_LIMITS,
} from '../src/engines/gallery/rollGalleryMath';
import type {
  DesignBackupBlobEntry,
  DesignColorway,
  DesignMaskRecord,
  DesignRecord,
  SelectiveRecolorConfig,
} from '../src/types';

const SAMPLE_PNG_BYTES = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFElEQVR42mP8z8BQz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC',
  'base64',
);
const SAMPLE_PNG_B64 = SAMPLE_PNG_BYTES.toString('base64');

function makeBlobEntry(base64 = SAMPLE_PNG_B64, mimeType = 'image/png'): DesignBackupBlobEntry {
  const bytes = Buffer.from(base64, 'base64');
  return {
    mimeType,
    sizeBytes: bytes.length,
    base64,
    checksum: computeFastChecksum(base64),
  };
}

function makeBaseDesign(id = 'dsn-editor-test'): DesignRecord {
  return createDesignRecord({
    id,
    name: 'تصميم وردة للاختبار',
    inputType: 'repeat_unit',
    sku: 'RK-TST-01',
    colorCode: 'RS-01',
    widthCm: 80,
    lengthCm: 120,
    calibrationStatus: 'calibrated',
    originalBlobRef: {
      blobId: `${id}:orig`,
      mimeType: 'image/png',
      widthPx: 64,
      heightPx: 48,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
    thumbnailBlobRef: {
      blobId: `${id}:thumb`,
      mimeType: 'image/png',
      widthPx: 32,
      heightPx: 24,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
  });
}

function makeRoseSceneRgba(width = 40, height = 30): {
  rgba: Uint8ClampedArray;
  roseMask: Uint8Array;
} {
  // Background: muted dusty rose-beige (#B88682 = 184, 134, 130)
  // Center rose patch (10..19, 8..17): deeper muted rose (#A84452 = 168, 68, 82)
  // Isolated matching island at corner (34..37, 2..5): same rose (#A84452) to test contiguous vs global
  // Gold dot inside center rose (14..15, 12..13): (#D4AF37 = 212, 175, 55) to test locked color protection
  const rgba = new Uint8ClampedArray(width * height * 4);
  const roseMask = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const off = i * 4;
      const inCenterRose = x >= 10 && x < 20 && y >= 8 && y < 18;
      const inGoldCenter = x >= 14 && x < 16 && y >= 12 && y < 14;
      const inCornerIsland = x >= 34 && x < 38 && y >= 2 && y < 6;
      if (inGoldCenter) {
        rgba[off] = 212;
        rgba[off + 1] = 175;
        rgba[off + 2] = 55;
        rgba[off + 3] = 255;
        roseMask[i] = 255;
      } else if (inCenterRose || inCornerIsland) {
        rgba[off] = 168;
        rgba[off + 1] = 68;
        rgba[off + 2] = 82;
        rgba[off + 3] = 255;
        if (inCenterRose) roseMask[i] = 255;
      } else {
        rgba[off] = 184;
        rgba[off + 1] = 134;
        rgba[off + 2] = 130;
        rgba[off + 3] = 255;
      }
    }
  }
  return { rgba, roseMask };
}

````


### Original test: Batch2-4: continuous brush stroke has no gaps and supports sparse-delta undo/redo

- Original: [`tests/roka-editor-batch2.test.ts:294–321`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-editor-batch2.test.ts#L294-L321)
- Blob SHA: `f7d05a2b65899bde4b08ed1473eb186a26212caa`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Batch2-4: continuous brush stroke has no gaps and supports sparse-delta undo/redo', () => {
  const w = 60;
  const h = 40;
  const mask = new Uint8Array(w * h);
  const changes = new Map<number, MaskPixelChange>();
  applyBrushStrokeToMask(mask, w, h, 5, 20, 50, 20, 2, 'add', changes);

  // Verify every pixel along horizontal line x=5..50, y=20 is filled (gap-free!)
  for (let x = 5; x <= 50; x++) {
    assert.equal(mask[20 * w + x], 255, `Expected no gap at x=${x}`);
  }
  assert.ok(changes.size > 40);

  // Push sparse delta into history stack
  const deltaList = Array.from(changes.values());
  let hist = createEditorHistoryStack();
  hist = pushEditorHistory(hist, { kind: 'mask_delta', target: 'saved_mask', maskId: 'm1', changes: deltaList });
  assert.equal(hist.index, 0);

  // Undo restores mask to completely empty
  applyMaskDeltaPatch(mask, deltaList, 'undo');
  assert.equal(computeMaskCoverageStats(mask).pixelCount, 0);

  // Redo reapplies exact stroke
  applyMaskDeltaPatch(mask, deltaList, 'redo');
  assert.equal(mask[20 * w + 27], 255);
  assert.equal(computeMaskCoverageStats(mask).pixelCount, deltaList.length);
});
````


### Original test: Batch2-5: selective OKLab recolor has 0 diff outside mask, respects feather & locked colors

- Original: [`tests/roka-editor-batch2.test.ts:323–372`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-editor-batch2.test.ts#L323-L372)
- Blob SHA: `f7d05a2b65899bde4b08ed1473eb186a26212caa`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Batch2-5: selective OKLab recolor has 0 diff outside mask, respects feather & locked colors', () => {
  const w = 40;
  const h = 30;
  const { rgba, roseMask } = makeRoseSceneRgba(w, h);
  const outHard = new Uint8ClampedArray(rgba.length);
  const config: SelectiveRecolorConfig = {
    targetHex: '#146B4F',
    yarnSwatchId: 'yarn-emerald',
    yarnCode: 'YR-201',
    yarnName: 'زمردي فاخر',
    preserveLuminance: true,
    strength: 1,
    featherPx: 0,
    lockedColorHexes: ['#D4AF37'], // protect the gold dot inside the rose
    lockTolerance: 0.08,
  };

  const stats = applySelectiveRecolorToRgba(rgba, outHard, roseMask, w, h, config);
  assert.ok(stats.changedPixels > 0);

  const diffCheck = countDiffPixelsOutsideMask(rgba, outHard, roseMask);
  assert.equal(diffCheck.outsideChanged, 0, 'Must have strictly 0 changed pixels outside mask');

  // Verify corner rose island (outside mask) is byte-for-byte unchanged
  const islandOff = (3 * w + 35) * 4;
  assert.equal(outHard[islandOff], rgba[islandOff]);
  assert.equal(outHard[islandOff + 1], rgba[islandOff + 1]);
  assert.equal(outHard[islandOff + 2], rgba[islandOff + 2]);

  // Verify locked gold pixel inside rose is byte-for-byte preserved
  const goldOff = (12 * w + 14) * 4;
  assert.equal(outHard[goldOff], 212);
  assert.equal(outHard[goldOff + 1], 175);
  assert.equal(outHard[goldOff + 2], 55);

  // Verify unlocked rose pixel shifted strongly toward emerald (G > R)
  const roseOff = (10 * w + 12) * 4;
  assert.ok(outHard[roseOff + 1] > outHard[roseOff], 'Rose pixel should now be emerald-shifted');

  // Feather check: pixels outside feathered mask must remain strictly 0 diff
  const feathered = featherMaskAlpha(roseMask, w, h, 2);
  const outSoft = new Uint8ClampedArray(rgba.length);
  applySelectiveRecolorToRgba(rgba, outSoft, feathered, w, h, { ...config, featherPx: 2 });
  const softDiff = countDiffPixelsOutsideMask(rgba, outSoft, feathered);
  assert.equal(softDiff.outsideChanged, 0);
  // Far corner (0,0) must stay untouched
  assert.equal(outSoft[0], rgba[0]);
  assert.equal(outSoft[1], rgba[1]);
  assert.equal(outSoft[2], rgba[2]);
});
````


### Original test: Batch2-6: strict mask compatibility guard rejects mismatched revision and dimensions

- Original: [`tests/roka-editor-batch2.test.ts:374–400`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-editor-batch2.test.ts#L374-L400)
- Blob SHA: `f7d05a2b65899bde4b08ed1473eb186a26212caa`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Batch2-6: strict mask compatibility guard rejects mismatched revision and dimensions', () => {
  const design = makeBaseDesign();
  const doc = createEditorDocFromDesign(design);

  const okMask: DesignMaskRecord = {
    id: 'm-ok',
    name: 'الوردة',
    sourceRevisionId: doc.revision.sourceKey,
    widthPx: doc.canvasWidthPx,
    heightPx: doc.canvasHeightPx,
    featherPx: 0,
    blobRef: { blobId: 'mask:ok', mimeType: 'image/png', widthPx: doc.canvasWidthPx, heightPx: doc.canvasHeightPx, sizeBytes: 10 },
    visible: true,
    locked: false,
    pixelCount: 100,
    coveragePct: 3.2,
    createdAt: doc.updatedAt,
    updatedAt: doc.updatedAt,
  };
  assert.equal(checkMaskCompatibility(okMask, doc.revision).compatible, true);

  const badRev = checkMaskCompatibility({ ...okMask, sourceRevisionId: 'different-blob-id' }, doc.revision);
  assert.equal(badRev.compatible, false);

  const badDim = checkMaskCompatibility({ ...okMask, widthPx: doc.canvasWidthPx + 1 }, doc.revision);
  assert.equal(badDim.compatible, false);
});
````


### Original test: Batch2-7: working dimensions cap large images while disclosing downscale, and asymmetric rotation swaps axes

- Original: [`tests/roka-editor-batch2.test.ts:402–418`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-editor-batch2.test.ts#L402-L418)
- Blob SHA: `f7d05a2b65899bde4b08ed1473eb186a26212caa`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Batch2-7: working dimensions cap large images while disclosing downscale, and asymmetric rotation swaps axes', () => {
  const small = computeWorkingDimensions(400, 300, 1600);
  assert.equal(small.isDownscaledPreview, false);
  assert.equal(small.widthPx, 400);
  assert.equal(small.heightPx, 300);

  const huge = computeWorkingDimensions(3200, 2400, 1600);
  assert.equal(huge.isDownscaledPreview, true);
  assert.equal(huge.widthPx, 1600);
  assert.equal(huge.heightPx, 1200);

  const d = makeBaseDesign(); // 80×120cm
  assert.equal(computeEffectivePhysicalDims({ ...d, prep: { ...d.prep, rotationDeg: 90 } }).widthCm, 120);
  assert.equal(computeEffectivePhysicalDims({ ...d, prep: { ...d.prep, rotationDeg: 90 } }).lengthCm, 80);
  assert.equal(computeEffectivePhysicalDims({ ...d, prep: { ...d.prep, rotationDeg: 270 } }).widthCm, 120);
  assert.equal(computeEffectivePhysicalDims({ ...d, prep: { ...d.prep, rotationDeg: 270 } }).lengthCm, 80);
});
````


### Test imports and fixtures (original context; do not migrate unrelated imports)

- Original: [`tests/roka-batch4-pile-catalog-board.test.ts:1–89`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch4-pile-catalog-board.test.ts#L1-L89)
- Blob SHA: `5270f70da5b2596172668392b25a74cf8bef4023`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPileWeaveTileData,
  computePhysicalWeaveFrequency,
  DEFAULT_PILE_SIMULATION,
  normalizePileSimulationConfig,
} from '../src/engines/visualization/pileSimulationEngine';
import { buildPdfBinaryFromJpegPages } from '../src/engines/catalog/pdfWriter';
import {
  computeCatalogBookPages,
  createDefaultCatalogDoc,
  getSpreadNavigationOrder,
  reorderArrayItem,
  resolveCatalogEntryMetadata,
  resolveCatalogPageDimensionsMm,
} from '../src/engines/catalog/catalogDesignerEngine';
import {
  boardDpiDimensions,
  computeSampleScaleMetrics,
  createDefaultSampleBoardDoc,
  resolveSampleBoardItemInfo,
} from '../src/engines/board/sampleBoardEngine';
import {
  collectWorkspaceBlobIds,
  computeFastChecksum,
  createDesignRecord,
  findDesignReferences,
} from '../src/engines/design/designEngine';
import {
  buildBackupEnvelope,
  buildBackupV3Envelope,
  parseAndValidateBackup,
  validatePileSimulationConfig,
} from '../src/services/backup/backupService';
import { resolveHydrationState } from '../src/services/storage/hydration';
import { STORAGE_KEYS } from '../src/services/storage/indexedDb';
import { createInitialStudioState, createSeedProjects, createSeedSchedules, SEED_CATALOG } from '../src/data/seed';
import type {
  CarpetCatalogDoc,
  DesignBackupBlobEntry,
  DesignOutputSnapshot,
  DesignRecord,
  SampleBoardDoc,
} from '../src/types';

const SAMPLE_PNG_BYTES = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFElEQVR42mP8z8BQz0AEYBxVSF+FABJADveWkH6oAAAAAElFTkSuQmCC',
  'base64',
);
const SAMPLE_PNG_B64 = SAMPLE_PNG_BYTES.toString('base64');

function makeBlobEntry(base64 = SAMPLE_PNG_B64, mimeType = 'image/png'): DesignBackupBlobEntry {
  const bytes = Buffer.from(base64, 'base64');
  return {
    mimeType,
    sizeBytes: bytes.length,
    base64,
    checksum: computeFastChecksum(base64),
  };
}

function makeTestDesign(id = 'dsn-t1', sku = ''): DesignRecord {
  return createDesignRecord({
    id,
    name: 'نقشة تراثية',
    inputType: 'repeat_unit',
    sku,
    colorCode: '',
    widthCm: 40,
    lengthCm: 40,
    calibrationStatus: 'calibrated',
    originalBlobRef: {
      blobId: `${id}:orig`,
      mimeType: 'image/png',
      widthPx: 2,
      heightPx: 2,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
    thumbnailBlobRef: {
      blobId: `${id}:thumb`,
      mimeType: 'image/png',
      widthPx: 2,
      heightPx: 2,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
  });
}

````


### Original test: Pile simulation maintains physical micro-weave scale invariance regardless of room dimensions

- Original: [`tests/roka-batch4-pile-catalog-board.test.ts:90–111`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch4-pile-catalog-board.test.ts#L90-L111)
- Blob SHA: `5270f70da5b2596172668392b25a74cf8bef4023`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Pile simulation maintains physical micro-weave scale invariance regardless of room dimensions', () => {
  const mSmallRoom = computePhysicalWeaveFrequency('cut_pile', 1.2);
  const mLargeRoom = computePhysicalWeaveFrequency('cut_pile', 1.2);
  assert.equal(mSmallRoom.cyclesPerMeterX, mLargeRoom.cyclesPerMeterX);
  assert.equal(mSmallRoom.microTileSpanM, mLargeRoom.microTileSpanM);

  // If 4x3m room uses 120 px/m (480px wide) and 12x8m room uses 120 px/m (1440px wide),
  // tile span in px MUST match identically (physical grain size never enlarges with room size).
  const pxPerM = 120;
  const tilePx4x3 = mSmallRoom.microTileSpanM * pxPerM;
  const tilePx12x8 = mLargeRoom.microTileSpanM * pxPerM;
  assert.equal(tilePx4x3, tilePx12x8);

  // Distinct surface styles generate distinct height patterns
  const cut = buildPileWeaveTileData(normalizePileSimulationConfig({ enabled: true, pileType: 'cut_pile' }), 32);
  const loop = buildPileWeaveTileData(normalizePileSimulationConfig({ enabled: true, pileType: 'loop_pile' }), 32);
  const flat = buildPileWeaveTileData(normalizePileSimulationConfig({ enabled: true, pileType: 'flatweave' }), 32);
  assert.notDeepEqual(Array.from(cut.heightBytes), Array.from(loop.heightBytes));
  assert.notDeepEqual(Array.from(loop.heightBytes), Array.from(flat.heightBytes));
  assert.equal(validatePileSimulationConfig(DEFAULT_PILE_SIMULATION)?.pileType, 'cut_pile');
  assert.equal(validatePileSimulationConfig({ ...DEFAULT_PILE_SIMULATION, detailDensity: 99 }), null);
});
````


### Original test: Pure PDF 1.4 writer creates valid multi-page binary PDF with exact MediaBox sizes

- Original: [`tests/roka-batch4-pile-catalog-board.test.ts:113–131`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch4-pile-catalog-board.test.ts#L113-L131)
- Blob SHA: `5270f70da5b2596172668392b25a74cf8bef4023`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Pure PDF 1.4 writer creates valid multi-page binary PDF with exact MediaBox sizes', () => {
  const fakeJpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0xff, 0xd9]);
  const a4 = resolveCatalogPageDimensionsMm({ pageSize: 'a4_portrait', customWidthMm: 210, customHeightMm: 297 });
  const a3Land = resolveCatalogPageDimensionsMm({ pageSize: 'a3_landscape', customWidthMm: 210, customHeightMm: 297 });

  const pdfBytes = buildPdfBinaryFromJpegPages([
    { jpegBytes: fakeJpeg, pixelWidth: 800, pixelHeight: 1131, pageWidthPt: a4.widthPt, pageHeightPt: a4.heightPt },
    { jpegBytes: fakeJpeg, pixelWidth: 1600, pixelHeight: 1131, pageWidthPt: a3Land.widthPt, pageHeightPt: a3Land.heightPt },
  ]);

  const ascii = Buffer.from(pdfBytes).toString('latin1');
  assert.ok(ascii.startsWith('%PDF-1.4'));
  assert.ok(ascii.includes('/Count 2'));
  assert.ok(ascii.includes('/MediaBox [ 0 0 595.28 841.89 ]'));
  assert.ok(ascii.includes('/MediaBox [ 0 0 1190.55 841.89 ]'));
  assert.ok(ascii.includes('/Filter /DCTDecode'));
  assert.ok(ascii.includes('xref'));
  assert.ok(ascii.trimEnd().endsWith('%%EOF'));
});
````


### Original test: Sample Board physical scale guarantees invariant motif period and 4x area between 20x20 cm and 40x40 cm samples

- Original: [`tests/roka-batch4-pile-catalog-board.test.ts:166–221`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch4-pile-catalog-board.test.ts#L166-L221)
- Blob SHA: `5270f70da5b2596172668392b25a74cf8bef4023`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Sample Board physical scale guarantees invariant motif period and 4x area between 20x20 cm and 40x40 cm samples', () => {
  const board = createDefaultSampleBoardDoc('لوحة مقارنة المقياس', '50x70');
  const dpi300 = boardDpiDimensions(board.widthCm, board.heightCm, 300);
  assert.ok(dpi300.pixelWidth > 5000 && dpi300.pixelHeight > 7000);

  const canvasW = 1500;
  const canvasH = 2100;
  const metrics20 = computeSampleScaleMetrics({
    boardWidthCm: 50,
    boardHeightCm: 70,
    canvasWidthPx: canvasW,
    canvasHeightPx: canvasH,
    sampleWidthCm: 20,
    sampleHeightCm: 20,
    unitWidthCm: 40,
    unitLengthCm: 40,
    calibrated: true,
    displayMode: 'real_scale',
  });
  const metrics40 = computeSampleScaleMetrics({
    boardWidthCm: 50,
    boardHeightCm: 70,
    canvasWidthPx: canvasW,
    canvasHeightPx: canvasH,
    sampleWidthCm: 40,
    sampleHeightCm: 40,
    unitWidthCm: 40,
    unitLengthCm: 40,
    calibrated: true,
    displayMode: 'real_scale',
  });

  // Motif period in px is strictly IDENTICAL across both samples (never stretches motif to fit box)
  assert.equal(metrics20.motifPeriodPxX, metrics40.motifPeriodPxX);
  assert.equal(metrics20.motifPeriodPxY, metrics40.motifPeriodPxY);
  // 40x40 shows 2x repeats horizontally, 2x vertically, and exactly 4x area of 20x20
  assert.equal(metrics40.repeatsX / metrics20.repeatsX, 2);
  assert.equal(metrics40.repeatsY / metrics20.repeatsY, 2);
  assert.equal(metrics40.visibleAreaCm2 / metrics20.visibleAreaCm2, 4);
  assert.equal(metrics40.coverageRepeatUnits / metrics20.coverageRepeatUnits, 4);

  // Uncalibrated design warns cleanly in real_scale
  const uncalibratedMetrics = computeSampleScaleMetrics({
    boardWidthCm: 50,
    boardHeightCm: 70,
    canvasWidthPx: canvasW,
    canvasHeightPx: canvasH,
    sampleWidthCm: 20,
    sampleHeightCm: 20,
    unitWidthCm: 80,
    unitLengthCm: 80,
    calibrated: false,
    displayMode: 'real_scale',
  });
  assert.equal(uncalibratedMetrics.isScaleReliable, false);
});
````


### Original test: Backup v3 round-trips Catalogs, Sample Boards, Output Snapshots, and rejects missing blobs or missing design refs

- Original: [`tests/roka-batch4-pile-catalog-board.test.ts:223–386`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch4-pile-catalog-board.test.ts#L223-L386)
- Blob SHA: `5270f70da5b2596172668392b25a74cf8bef4023`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Backup v3 round-trips Catalogs, Sample Boards, Output Snapshots, and rejects missing blobs or missing design refs', () => {
  const design = makeTestDesign('dsn-b4', 'RK-401');
  const snapshot: DesignOutputSnapshot = {
    id: 'snap-1',
    label: 'رول المعرض 1',
    designId: design.id,
    designName: design.name,
    sku: design.sku,
    colorwayId: null,
    colorwayName: '',
    colorCode: '',
    inputType: 'repeat_unit',
    unitWidthCm: 40,
    unitLengthCm: 40,
    calibrated: true,
    orientationDeg: 0,
    sourceKind: 'roll_3d',
    isSimulatedLighting: true,
    lightingLabel: 'إضاءة واقعية',
    blobRef: {
      blobId: 'snap:blob-1',
      mimeType: 'image/png',
      widthPx: 2,
      heightPx: 2,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
    createdAt: new Date().toISOString(),
  };

  const cat: CarpetCatalogDoc = createDefaultCatalogDoc('كتالوج الفنادق');
  cat.logoBlobRef = {
    blobId: 'cat:logo-1',
    mimeType: 'image/png',
    widthPx: 2,
    heightPx: 2,
    sizeBytes: SAMPLE_PNG_BYTES.length,
  };
  cat.pages = [
    {
      id: 'pg-1',
      title: 'صفحة 1',
      template: 'grid_cards',
      entries: [
        {
          id: 'ent-1',
          designId: design.id,
          colorwayId: null,
          imageSourceKind: 'snapshot',
          snapshotId: snapshot.id,
          showCodes: true,
        },
      ],
    },
  ];

  const board: SampleBoardDoc = createDefaultSampleBoardDoc('بورد العميل', '50x70');
  board.items = [
    {
      id: 'sb-item-1',
      role: 'primary',
      designId: design.id,
      colorwayId: null,
      imageSourceKind: 'clean_design',
      displayMode: 'real_scale',
      widthCm: 20,
      heightCm: 20,
      xCm: 5,
      yCm: 5,
      zIndex: 1,
      showCodes: true,
    },
  ];

  const blobIds = Array.from(collectWorkspaceBlobIds([design], [cat], [snapshot]));
  assert.ok(blobIds.includes('cat:logo-1'));
  assert.ok(blobIds.includes('snap:blob-1'));

  const designBlobs: Record<string, DesignBackupBlobEntry> = {};
  for (const id of blobIds) {
    designBlobs[id] = makeBlobEntry();
  }

  const envelope = buildBackupV3Envelope(
    {
      projects: createSeedProjects(),
      activeProjectId: null,
      catalog: [...SEED_CATALOG],
      customScenes: [],
      schedules: createSeedSchedules(),
      studio: createInitialStudioState(),
      designs: [design],
      carpetCatalogs: [cat],
      sampleBoards: [board],
      designSnapshots: [snapshot],
    },
    designBlobs,
  );

  // 1) Clean v3 round-trip
  const parsedOk = parseAndValidateBackup(JSON.stringify(envelope));
  assert.equal(parsedOk.ok, true);
  assert.equal(parsedOk.envelope?.data.carpetCatalogs?.length, 1);
  assert.equal(parsedOk.envelope?.data.sampleBoards?.length, 1);
  assert.equal(parsedOk.envelope?.data.designSnapshots?.length, 1);

  // 2) Missing snapshot blob MUST be rejected cleanly
  const missingBlobEnv = structuredClone(envelope);
  delete missingBlobEnv.designBlobs!['snap:blob-1'];
  const parsedMissingBlob = parseAndValidateBackup(JSON.stringify(missingBlobEnv));
  assert.equal(parsedMissingBlob.ok, false);

  // 3) Missing referenced designId in Sample Board MUST be rejected cleanly
  const missingDesignEnv = structuredClone(envelope);
  missingDesignEnv.data.sampleBoards![0].items[0].designId = 'dsn-nonexistent';
  const parsedMissingDesign = parseAndValidateBackup(JSON.stringify(missingDesignEnv));
  assert.equal(parsedMissingDesign.ok, false);

  // 4) Referential summary sees catalog, board, and snapshot links
  const refs = findDesignReferences(design.id, {
    carpetCatalogs: [cat],
    sampleBoards: [board],
    designSnapshots: [snapshot],
  });
  assert.equal(refs.catalogNames.length, 1);
  assert.equal(refs.sampleBoardNames.length, 1);
  assert.equal(refs.snapshotLabels.length, 1);
  assert.equal(refs.totalCount, 3);

  // 5) Missing-design fallback info on local runtime board doesn't throw
  const missingInfo = resolveSampleBoardItemInfo(
    missingDesignEnv.data.sampleBoards![0].items[0],
    [design],
    [],
  );
  assert.equal(missingInfo.designMissing, true);

  // 6) Legacy v2 backup remains 100% compatible without Batch 4 fields
  const v2Env = buildBackupEnvelope({
    projects: createSeedProjects(),
    activeProjectId: null,
    catalog: [...SEED_CATALOG],
    customScenes: [],
    schedules: createSeedSchedules(),
    studio: createInitialStudioState(),
  });
  assert.equal(parseAndValidateBackup(JSON.stringify(v2Env)).ok, true);

  // 7) Hydration resolves Batch 4 keys cleanly
  const hyd = resolveHydrationState({
    projects: { ok: true, data: createSeedProjects() },
    activeProjectId: { ok: true, data: null },
    catalog: { ok: true, data: [...SEED_CATALOG] },
    customScenes: { ok: true, data: [] },
    schedules: { ok: true, data: createSeedSchedules() },
    studio: { ok: true, data: createInitialStudioState() },
    carpetCatalogs: { ok: true, data: [cat] },
    sampleBoards: { ok: true, data: [board] },
    designSnapshots: { ok: true, data: [snapshot] },
  });
  assert.equal(hyd.carpetCatalogs.length, 1);
  assert.equal(hyd.sampleBoards.length, 1);
  assert.equal(hyd.designSnapshots.length, 1);
  assert.ok(!(STORAGE_KEYS.carpetCatalogs in hyd.seedWrites));
});
````


### Test imports and fixtures (original context; do not migrate unrelated imports)

- Original: [`tests/roka-batch6-oi01-oi04.test.ts:1–88`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch6-oi01-oi04.test.ts#L1-L88)
- Blob SHA: `3ffd62e78d8f8c2e4c400a7531691225bc6c9413`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeSampleBoardLayout,
  boardDpiDimensions,
  computeDragSnapAndGuides,
  computeSampleScaleMetrics,
  createDefaultSampleBoardDoc,
  findBestOpenSlotForItem,
  injectPngPhysDpi,
  packSampleBoardItems,
  parsePngPhysDpi,
  resolveSampleBoardItemInfo,
  resolveSampleEffectiveBehavior,
  suggestBoardCapacityOptions,
} from '../src/engines/board/sampleBoardEngine';
import {
  applyMaterialSourceToRoll,
  createInitialRollGalleryState,
  createRollGalleryItem,
} from '../src/engines/gallery/rollGalleryMath';
import { createDesignRecord, computeFastChecksum } from '../src/engines/design/designEngine';
import {
  buildValidatedV3BackupFromAvailableBlobs,
  parseAndValidateBackup,
} from '../src/services/backup/backupService';
import { createInitialStudioState } from '../src/data/seed';
import type { DesignRecord, SampleBoardDoc, SampleBoardItem } from '../src/types';

// Minimal valid 1x1 PNG bytes for DPI pHYs chunk injection/verification
const TINY_PNG_BYTES = Uint8Array.from(
  Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
    'base64',
  ),
);

function makeSampleItem(
  id: string,
  widthCm: number,
  heightCm: number,
  xCm = 2,
  yCm = 4.2,
  overrides: Partial<SampleBoardItem> = {},
): SampleBoardItem {
  return {
    id,
    role: 'primary',
    designId: 'des-board-1',
    colorwayId: null,
    imageSourceKind: 'clean_design',
    displayMode: 'real_scale',
    widthCm,
    heightCm,
    xCm,
    yCm,
    zIndex: 1,
    showCodes: true,
    ...overrides,
  };
}

function makeBlobRef(blobId: string, sizeBytes = 96) {
  return {
    blobId,
    mimeType: 'image/png',
    sizeBytes,
    widthPx: 256,
    heightPx: 256,
  };
}

function makeBlobEntry(blobId: string) {
  const bytes = Buffer.from(`png-bytes-${blobId}`);
  const base64 = bytes.toString('base64');
  return {
    mimeType: 'image/png',
    sizeBytes: bytes.length,
    checksum: computeFastChecksum(base64),
    base64,
    createdAt: '2026-12-01T10:00:00.000Z',
  };
}

// =====================================================================
// ROKA-OI-04: Sample Board Anti-Overlap, Smart Packing, Pinned & DPI
// =====================================================================

````


### Original test: ROKA-OI-04: mixed square & rectangular samples pack with 0 collisions, caption clearance & preserved physical dims

- Original: [`tests/roka-batch6-oi01-oi04.test.ts:89–123`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch6-oi01-oi04.test.ts#L89-L123)
- Blob SHA: `3ffd62e78d8f8c2e4c400a7531691225bc6c9413`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA-OI-04: mixed square & rectangular samples pack with 0 collisions, caption clearance & preserved physical dims', () => {
  const board = createDefaultSampleBoardDoc('بورد مختلط 60×90', '60x90');
  board.items = [
    // Deliberately overlapping initial positions
    makeSampleItem('s1', 20, 20, 2, 4.2, { zIndex: 1 }),
    makeSampleItem('s2', 30, 30, 4, 6.0, { role: 'secondary', zIndex: 2 }),
    makeSampleItem('s3', 20, 30, 6, 8.0, { role: 'secondary', zIndex: 3 }),
    makeSampleItem('s4', 32, 20, 8, 10.0, { role: 'secondary', zIndex: 4 }),
  ];

  const preAnalysis = analyzeSampleBoardLayout(board);
  assert.equal(preAnalysis.hasIssues, true);
  assert.ok(preAnalysis.collidingPairs.length >= 1);

  const packed = packSampleBoardItems(board);
  assert.equal(packed.ok, true);
  assert.equal(packed.overflowItems.length, 0);
  assert.equal(packed.placedItems.length, 4);

  // Dimensions are NEVER shrunk during smart packing
  assert.deepEqual(
    packed.placedItems.map((it) => [it.id, it.widthCm, it.heightCm]),
    [
      ['s1', 20, 20],
      ['s2', 30, 30],
      ['s3', 20, 30],
      ['s4', 32, 20],
    ],
  );

  const postAnalysis = analyzeSampleBoardLayout({ ...board, items: packed.placedItems });
  assert.equal(postAnalysis.hasIssues, false);
  assert.equal(postAnalysis.collidingPairs.length, 0);
  assert.equal(postAnalysis.outOfBoundsItemIds.length, 0);
});
````


### Original test: ROKA-OI-04: overflow NEVER shrinks sample sizes or overlaps; suggestBoardCapacityOptions recommends larger board

- Original: [`tests/roka-batch6-oi01-oi04.test.ts:144–173`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch6-oi01-oi04.test.ts#L144-L173)
- Blob SHA: `3ffd62e78d8f8c2e4c400a7531691225bc6c9413`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA-OI-04: overflow NEVER shrinks sample sizes or overlaps; suggestBoardCapacityOptions recommends larger board', () => {
  const smallBoard = createDefaultSampleBoardDoc('بورد قياسي', '40x60');
  // One 36x40 sample fills almost the entire usable area of a 40x60 board
  smallBoard.items = [makeSampleItem('big-1', 34, 38, 2, 4.2, { zIndex: 1 })];

  // Adding a 30x30 sample cannot fit without shrinking or colliding
  const slot = findBestOpenSlotForItem(smallBoard, 30, 30);
  assert.equal(slot.fits, false);

  const cap = suggestBoardCapacityOptions(smallBoard, { widthCm: 30, heightCm: 30 });
  assert.equal(cap.fitsDirectly, false);
  assert.ok(cap.overflowCount >= 1);
  assert.ok(
    cap.suggestedBoardSize.widthCm > smallBoard.widthCm ||
      cap.suggestedBoardSize.heightCm > smallBoard.heightCm,
  );
  // Preset suggestion fits cleanly when packed
  const enlargedPack = packSampleBoardItems({
    widthCm: cap.suggestedBoardSize.widthCm,
    heightCm: cap.suggestedBoardSize.heightCm,
    showScaleRuler: smallBoard.showScaleRuler,
    items: [
      ...smallBoard.items,
      makeSampleItem('big-2', 30, 30, 0, 0, { role: 'secondary', zIndex: 2 }),
    ],
  });
  assert.equal(enlargedPack.ok, true);
  assert.equal(enlargedPack.placedItems[0].widthCm, 34);
  assert.equal(enlargedPack.placedItems[1].widthCm, 30);
});
````


### Original test: ROKA-OI-04: 20x20 vs 40x40 share identical motifPeriodPx; 60x90 @ 300 DPI PNG pHYs + PDF pt dims exact; snapshot stays non-1:1

- Original: [`tests/roka-batch6-oi01-oi04.test.ts:188–281`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch6-oi01-oi04.test.ts#L188-L281)
- Blob SHA: `3ffd62e78d8f8c2e4c400a7531691225bc6c9413`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA-OI-04: 20x20 vs 40x40 share identical motifPeriodPx; 60x90 @ 300 DPI PNG pHYs + PDF pt dims exact; snapshot stays non-1:1', () => {
  const m20 = computeSampleScaleMetrics({
    boardWidthCm: 60,
    boardHeightCm: 90,
    canvasWidthPx: 1200,
    canvasHeightPx: 1800,
    sampleWidthCm: 20,
    sampleHeightCm: 20,
    unitWidthCm: 100,
    unitLengthCm: 100,
    calibrated: true,
    displayMode: 'real_scale',
    imageSourceKind: 'clean_design',
  });
  const m40 = computeSampleScaleMetrics({
    boardWidthCm: 60,
    boardHeightCm: 90,
    canvasWidthPx: 1200,
    canvasHeightPx: 1800,
    sampleWidthCm: 40,
    sampleHeightCm: 40,
    unitWidthCm: 100,
    unitLengthCm: 100,
    calibrated: true,
    displayMode: 'real_scale',
    imageSourceKind: 'clean_design',
  });
  assert.equal(m20.motifPeriodPxX, m40.motifPeriodPxX);
  assert.equal(m20.motifPeriodPxY, m40.motifPeriodPxY);
  assert.equal(m40.sampleWidthPx, m20.sampleWidthPx * 2);
  assert.equal(m40.visibleAreaCm2, m20.visibleAreaCm2 * 4);

  // Snapshot MUST never tile as real_scale_flat even if displayMode='real_scale'
  const snapBehavior = resolveSampleEffectiveBehavior(
    { imageSourceKind: 'snapshot', displayMode: 'real_scale' },
    { calibrated: true, isSnapshot: true },
  );
  assert.equal(snapBehavior.effectiveRenderMode, 'full_image_simulation');
  assert.equal(snapBehavior.canTileRealScale, false);
  assert.equal(snapBehavior.hasLegacySnapshotRealScaleConflict, true);

  // 60x90 cm @ 300 DPI exact dimensions + pHYs DPI metadata
  const dpi300 = boardDpiDimensions(60, 90, 300);
  assert.equal(dpi300.pixelWidth, Math.round((60 / 2.54) * 300));
  assert.equal(dpi300.pixelHeight, Math.round((90 / 2.54) * 300));
  assert.ok(Math.abs(dpi300.widthPt - (60 * 72) / 2.54) < 1e-6);
  assert.ok(Math.abs(dpi300.heightPt - (90 * 72) / 2.54) < 1e-6);

  const injectedPng = injectPngPhysDpi(TINY_PNG_BYTES, 300);
  const parsedPhys = parsePngPhysDpi(injectedPng);
  assert.ok(parsedPhys !== null);
  assert.equal(parsedPhys.unit, 1);
  assert.equal(parsedPhys.dpiX, 300);

  // Backup v3 preserves sampleBoards[i].items[j].pinned safely
  const desBlob = makeBlobEntry('blob-brd-1');
  const des = createDesignRecord({
    id: 'des-board-1',
    name: 'نقشة بورد',
    sku: 'RK-BRD',
    colorCode: 'C-01',
    inputType: 'repeat_unit',
    widthCm: 80,
    lengthCm: 100,
    calibrationStatus: 'calibrated',
    originalBlobRef: makeBlobRef('blob-brd-1', desBlob.sizeBytes),
  });
  const doc: SampleBoardDoc = {
    ...createDefaultSampleBoardDoc('بورد حفظ', '60x90'),
    items: [makeSampleItem('p1', 20, 20, 2, 4.2, { pinned: true })],
  };
  // Verify item resolution before serializing
  const resolved = resolveSampleBoardItemInfo(doc.items[0], [des], []);
  assert.equal(resolved.designMissing, false);

  const backupRes = buildValidatedV3BackupFromAvailableBlobs(
    {
      projects: [],
      activeProjectId: null,
      catalog: [],
      customScenes: [],
      schedules: [],
      studio: createInitialStudioState(),
      gallery: createInitialRollGalleryState(5),
      designs: [des],
      sampleBoards: [doc],
    },
    { 'blob-brd-1': desBlob },
  );
  assert.equal(backupRes.ok, true, backupRes.error);
  const parsed = parseAndValidateBackup(backupRes.json!);
  assert.equal(parsed.ok, true, parsed.ok ? '' : parsed.error);
  assert.equal(parsed.envelope?.data.sampleBoards?.[0].items[0].pinned, true);
});
````


### Original test: ROKA-OI-01: custom uploads never receive FL-* codes; material swap preserves slot geometry and isolates metadata

- Original: [`tests/roka-batch6-oi01-oi04.test.ts:287–397`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch6-oi01-oi04.test.ts#L287-L397)
- Blob SHA: `3ffd62e78d8f8c2e4c400a7531691225bc6c9413`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA-OI-01: custom uploads never receive FL-* codes; material swap preserves slot geometry and isolates metadata', () => {
  const customRoll = createRollGalleryItem(0, {
    id: 'roll-custom-slot',
    name: 'رفع عميل',
    imageUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
  });
  assert.equal(customRoll.sku, '');
  assert.equal(customRoll.colorCode, '');
  assert.equal(customRoll.sku.startsWith('FL-'), false);

  // Start with a seeded roll holding FL-201 + design metadata
  const gallery = createInitialRollGalleryState(5);
  const seededWithDesign = {
    ...gallery.rolls[0],
    id: 'roll-slot-1',
    heightM: 5,
    diameterCm: 64,
    wrapStartAngleDeg: 35,
    designId: 'old-des',
    revisionId: 'old-rev',
    colorwayId: 'old-cw',
    catalogItemId: 'old-cat',
    sku: 'FL-201',
    colorCode: 'OLV-01',
  };

  // Replace material with an independent local upload -> keeps roll slot + geometry, wipes ALL old FL-*/design refs
  const replacedByUpload = applyMaterialSourceToRoll(seededWithDesign, {
    name: 'نسيج جديد من الجهاز',
    imageUrl: 'data:image/png;base64,AAAA',
    naturalWidth: 1600,
    naturalHeight: 800,
    catalogItemId: null,
    isPlainCarpet: false,
    sourceKind: 'upload',
  });
  assert.equal(replacedByUpload.id, 'roll-slot-1');
  assert.equal(replacedByUpload.heightM, 5);
  assert.equal(replacedByUpload.diameterCm, 64);
  assert.equal(replacedByUpload.wrapStartAngleDeg, 35);
  assert.equal(replacedByUpload.sku, '');
  assert.equal(replacedByUpload.colorCode, '');
  assert.equal(replacedByUpload.designId, undefined);
  assert.equal(replacedByUpload.revisionId, undefined);
  assert.equal(replacedByUpload.colorwayId, undefined);
  assert.equal(replacedByUpload.catalogItemId, null);
  assert.equal(replacedByUpload.sourceKind, 'upload');
  // Natural aspect ratio 2:1 updates repeatWidthCm cleanly
  assert.equal(replacedByUpload.repeatWidthCm, 200);
  assert.equal(replacedByUpload.repeatLengthCm, 100);

  // Import from commercial catalog -> transfers real catalogItemId, sku, colorCode, designId, revisionId, colorwayId
  const fromCatalog = applyMaterialSourceToRoll(replacedByUpload, {
    name: 'سجادة الملكي',
    imageUrl: '/assets/textures/emerald-damask.jpg',
    catalogItemId: 'cat-royal-1',
    sku: 'RK-ROY-99',
    colorCode: 'EMR-09',
    designId: 'des-royal-1',
    revisionId: 'rev-3',
    colorwayId: 'cw-emerald',
    designInputType: 'repeat_unit',
    designCalibrated: true,
    documentedRepeatM: 1.2,
    sourceKind: 'catalog',
  });
  assert.equal(fromCatalog.id, 'roll-slot-1'); // display slot ID stays independent!
  assert.equal(fromCatalog.catalogItemId, 'cat-royal-1');
  assert.equal(fromCatalog.sku, 'RK-ROY-99');
  assert.equal(fromCatalog.colorCode, 'EMR-09');
  assert.equal(fromCatalog.designId, 'des-royal-1');
  assert.equal(fromCatalog.revisionId, 'rev-3');
  assert.equal(fromCatalog.colorwayId, 'cw-emerald');
  assert.equal(fromCatalog.sourceKind, 'catalog');

  // Round-trip through Backup v3 preserves revisionId and sourceKind cleanly
  const desBlob = makeBlobEntry('blob-des-roy');
  const des = createDesignRecord({
    id: 'des-royal-1',
    name: 'سجادة الملكي',
    sku: 'RK-ROY-99',
    colorCode: 'EMR-09',
    inputType: 'repeat_unit',
    widthCm: 120,
    lengthCm: 120,
    calibrationStatus: 'calibrated',
    originalBlobRef: makeBlobRef('blob-des-roy', desBlob.sizeBytes),
  });
  const backup = buildValidatedV3BackupFromAvailableBlobs(
    {
      projects: [],
      activeProjectId: null,
      catalog: [],
      customScenes: [],
      schedules: [],
      studio: createInitialStudioState(),
      gallery: { ...gallery, rolls: [fromCatalog, ...gallery.rolls.slice(1)] },
      designs: [des],
    },
    { 'blob-des-roy': desBlob },
  );
  assert.equal(backup.ok, true, backup.error);
  const parsed = parseAndValidateBackup(backup.json!);
  assert.equal(parsed.ok, true, parsed.ok ? '' : parsed.error);
  const restoredRoll = parsed.envelope!.data.gallery?.rolls?.[0];
  assert.ok(restoredRoll);
  assert.equal(restoredRoll.sku, 'RK-ROY-99');
  assert.equal(restoredRoll.colorCode, 'EMR-09');
  assert.equal(restoredRoll.revisionId, 'rev-3');
  assert.equal(restoredRoll.sourceKind, 'catalog');
});
````


### Test imports and fixtures (original context; do not migrate unrelated imports)

- Original: [`tests/roka-board-backup-fix.test.ts:1–118`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-board-backup-fix.test.ts#L1-L118)
- Blob SHA: `719a9e4692694f28bb8503f3d710c2b361bffcb4`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeSampleScaleMetrics,
  createDefaultSampleBoardDoc,
  injectPngPhysDpi,
  parsePngPhysDpi,
  resolveSampleBoardItemInfo,
  resolveSampleEffectiveBehavior,
} from '../src/engines/board/sampleBoardEngine';
import {
  checkDesignDeletionGuard,
  collectWorkspaceBlobIds,
  computeFastChecksum,
  createDesignRecord,
  getRemovableBlobIdsForDesign,
} from '../src/engines/design/designEngine';
import { createDefaultCatalogDoc } from '../src/engines/catalog/catalogDesignerEngine';
import {
  buildBackupEnvelope,
  buildBackupV3Envelope,
  parseAndValidateBackup,
} from '../src/services/backup/backupService';
import { resolveHydrationState } from '../src/services/storage/hydration';
import {
  createInitialStudioState,
  createSeedProjects,
  createSeedSchedules,
  SEED_CATALOG,
} from '../src/data/seed';
import { createInitialRollGalleryState, createRollGalleryItem } from '../src/engines/gallery/rollGalleryMath';
import type {
  CarpetCatalogDoc,
  DesignBackupBlobEntry,
  DesignOutputSnapshot,
  DesignRecord,
  SampleBoardDoc,
  SampleBoardItem,
} from '../src/types';

const SAMPLE_PNG_BYTES = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC',
  'base64',
);
const SAMPLE_PNG_B64 = SAMPLE_PNG_BYTES.toString('base64');

function makeBlobEntry(base64 = SAMPLE_PNG_B64, mimeType = 'image/png'): DesignBackupBlobEntry {
  const bytes = Buffer.from(base64, 'base64');
  return {
    mimeType,
    sizeBytes: bytes.length,
    base64,
    checksum: computeFastChecksum(base64),
  };
}

function makeDesign(
  id: string,
  opts?: { calibrated?: boolean; widthCm?: number; lengthCm?: number; sku?: string; sharedOrigBlobId?: string },
): DesignRecord {
  return createDesignRecord({
    id,
    name: `تصميم ${id}`,
    sku: opts?.sku ?? '',
    inputType: 'repeat_unit',
    widthCm: opts?.widthCm ?? 80,
    lengthCm: opts?.lengthCm ?? 80,
    calibrationStatus: opts?.calibrated === false ? 'uncalibrated' : 'calibrated',
    originalBlobRef: {
      blobId: opts?.sharedOrigBlobId ?? `${id}:orig`,
      mimeType: 'image/png',
      widthPx: 2,
      heightPx: 2,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
    thumbnailBlobRef: {
      blobId: `${id}:thumb`,
      mimeType: 'image/png',
      widthPx: 2,
      heightPx: 2,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
  });
}

function makeSnapshot(
  id: string,
  design: DesignRecord,
  sourceKind: 'room_studio' | 'roll_3d' = 'room_studio',
): DesignOutputSnapshot {
  return {
    id,
    label: `لقطة ${sourceKind} — ${design.name}`,
    designId: design.id,
    designName: design.name,
    sku: design.sku,
    colorwayId: null,
    colorwayName: '',
    colorCode: '',
    inputType: design.inputType,
    unitWidthCm: design.widthCm,
    unitLengthCm: design.lengthCm,
    calibrated: design.calibrationStatus === 'calibrated',
    orientationDeg: 0,
    sourceKind,
    isSimulatedLighting: true,
    lightingLabel: sourceKind === 'roll_3d' ? 'معرض الرولات 3D' : 'استوديو الغرف',
    blobRef: {
      blobId: `snap:${id}`,
      mimeType: 'image/png',
      widthPx: 2,
      heightPx: 2,
      sizeBytes: SAMPLE_PNG_BYTES.length,
    },
    createdAt: new Date().toISOString(),
  };
}

````


### Original test: Sample board prevents snapshots from tiling in real_scale and handles legacy conflict without mutating the record

- Original: [`tests/roka-board-backup-fix.test.ts:119–181`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-board-backup-fix.test.ts#L119-L181)
- Blob SHA: `719a9e4692694f28bb8503f3d710c2b361bffcb4`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Sample board prevents snapshots from tiling in real_scale and handles legacy conflict without mutating the record', () => {
  const design = makeDesign('dsn-flat', { calibrated: true, widthCm: 80, lengthCm: 80 });
  const roomSnap = makeSnapshot('s-room', design, 'room_studio');
  const rollSnap = makeSnapshot('s-roll', design, 'roll_3d');

  // Legacy saved item with snapshot + real_scale
  const legacyItem: SampleBoardItem = {
    id: 'legacy-1',
    role: 'primary',
    designId: design.id,
    colorwayId: null,
    imageSourceKind: 'snapshot',
    snapshotId: roomSnap.id,
    displayMode: 'real_scale',
    widthCm: 20,
    heightCm: 20,
    xCm: 2,
    yCm: 5,
    zIndex: 1,
    showCodes: true,
  };
  const frozenSnapshot = JSON.stringify(legacyItem);

  const info = resolveSampleBoardItemInfo(legacyItem, [design], [roomSnap, rollSnap]);
  const behavior = resolveSampleEffectiveBehavior(legacyItem, info);
  assert.equal(behavior.isSnapshotSource, true);
  assert.equal(behavior.hasLegacySnapshotRealScaleConflict, true);
  assert.equal(behavior.effectiveRenderMode, 'full_image_simulation');
  assert.equal(behavior.canTileRealScale, false);
  assert.equal(behavior.isConfirmedRealScale, false);

  const metrics = computeSampleScaleMetrics({
    boardWidthCm: 50,
    boardHeightCm: 70,
    canvasWidthPx: 1000,
    canvasHeightPx: 1400,
    sampleWidthCm: legacyItem.widthCm,
    sampleHeightCm: legacyItem.heightCm,
    unitWidthCm: info.unitWidthCm,
    unitLengthCm: info.unitLengthCm,
    calibrated: info.calibrated,
    displayMode: legacyItem.displayMode,
    imageSourceKind: legacyItem.imageSourceKind,
  });
  assert.equal(metrics.canTileRealScale, false);
  assert.equal(metrics.isScaleReliable, false);
  assert.equal(metrics.hasSnapshotScaleConflict, true);
  assert.equal(metrics.repeatsX, 1);
  assert.equal(metrics.repeatsY, 1);

  // Original legacy record MUST remain completely unmutated
  assert.equal(JSON.stringify(legacyItem), frozenSnapshot);

  // Missing snapshot must NEVER silently fall back to the flat design's texture blob
  const missingSnapInfo = resolveSampleBoardItemInfo(
    { ...legacyItem, snapshotId: 'snap-deleted' },
    [design],
    [],
  );
  assert.equal(missingSnapInfo.preferredBlobId, null);
  assert.equal(missingSnapInfo.isSnapshot, true);
  assert.equal(missingSnapInfo.sourceLabelAr, 'لقطة مفقودة');
});
````


### Original test: Sample board calibrated flat design keeps invariant motifPeriodPx while uncalibrated warns cleanly

- Original: [`tests/roka-board-backup-fix.test.ts:183–258`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-board-backup-fix.test.ts#L183-L258)
- Blob SHA: `719a9e4692694f28bb8503f3d710c2b361bffcb4`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Sample board calibrated flat design keeps invariant motifPeriodPx while uncalibrated warns cleanly', () => {
  const m20 = computeSampleScaleMetrics({
    boardWidthCm: 50,
    boardHeightCm: 70,
    canvasWidthPx: 1000,
    canvasHeightPx: 1400,
    sampleWidthCm: 20,
    sampleHeightCm: 20,
    unitWidthCm: 40,
    unitLengthCm: 40,
    calibrated: true,
    displayMode: 'real_scale',
    imageSourceKind: 'clean_design',
  });
  const m40 = computeSampleScaleMetrics({
    boardWidthCm: 50,
    boardHeightCm: 70,
    canvasWidthPx: 1000,
    canvasHeightPx: 1400,
    sampleWidthCm: 40,
    sampleHeightCm: 40,
    unitWidthCm: 40,
    unitLengthCm: 40,
    calibrated: true,
    displayMode: 'real_scale',
    imageSourceKind: 'clean_design',
  });
  assert.equal(m20.motifPeriodPxX, m40.motifPeriodPxX);
  assert.equal(m20.motifPeriodPxY, m40.motifPeriodPxY);
  assert.equal(m40.repeatsX / m20.repeatsX, 2);
  assert.equal(m40.visibleAreaCm2 / m20.visibleAreaCm2, 4);
  assert.equal(m20.isScaleReliable, true);
  assert.equal(m40.canTileRealScale, true);

  const uncal = computeSampleScaleMetrics({
    boardWidthCm: 50,
    boardHeightCm: 70,
    canvasWidthPx: 1000,
    canvasHeightPx: 1400,
    sampleWidthCm: 20,
    sampleHeightCm: 20,
    unitWidthCm: 80,
    unitLengthCm: 80,
    calibrated: false,
    displayMode: 'real_scale',
    imageSourceKind: 'clean_design',
  });
  assert.equal(uncal.canTileRealScale, true);
  assert.equal(uncal.isScaleReliable, false);

  // Cropped/rotated effective dims flow into resolveSampleBoardItemInfo
  const cropped = makeDesign('dsn-crop', { widthCm: 100, lengthCm: 80 });
  cropped.prep.cropMargins = { top: 0.1, right: 0.1, bottom: 0.1, left: 0.1 };
  cropped.prep.rotationDeg = 90;
  const info = resolveSampleBoardItemInfo(
    {
      id: 'it-crop',
      role: 'primary',
      designId: cropped.id,
      colorwayId: null,
      imageSourceKind: 'clean_design',
      displayMode: 'real_scale',
      widthCm: 20,
      heightCm: 20,
      xCm: 2,
      yCm: 5,
      zIndex: 1,
      showCodes: true,
    },
    [cropped],
    [],
  );
  // 100*0.8=80, 80*0.8=64, rotated 90 deg -> swapped to 64x80 cm
  assert.equal(info.unitWidthCm, 64);
  assert.equal(info.unitLengthCm, 80);
});
````


### Original test: PNG pHYs chunk writer embeds accurate DPI metadata and replaces stale pHYs cleanly

- Original: [`tests/roka-board-backup-fix.test.ts:260–275`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-board-backup-fix.test.ts#L260-L275)
- Blob SHA: `719a9e4692694f28bb8503f3d710c2b361bffcb4`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('PNG pHYs chunk writer embeds accurate DPI metadata and replaces stale pHYs cleanly', () => {
  for (const dpi of [150, 200, 300] as const) {
    const withDpi = injectPngPhysDpi(new Uint8Array(SAMPLE_PNG_BYTES), dpi);
    const parsed = parsePngPhysDpi(withDpi);
    assert.ok(parsed);
    assert.equal(parsed.unit, 1);
    assert.equal(parsed.dpiX, dpi);
    assert.equal(parsed.pixelsPerMeterX, Math.round(dpi / 0.0254));
    assert.equal(parsed.pixelsPerMeterY, Math.round(dpi / 0.0254));
  }
  // Re-injecting overwrites previous pHYs without duplicating chunks
  const once = injectPngPhysDpi(new Uint8Array(SAMPLE_PNG_BYTES), 150);
  const twice = injectPngPhysDpi(once, 300);
  assert.equal(twice.length, once.length);
  assert.equal(parsePngPhysDpi(twice)?.dpiX, 300);
});
````


### Original test: Backup v3 preserves full compatibility with clean refs, rejects dangling refs, and accepts v2 / early v3

- Original: [`tests/roka-board-backup-fix.test.ts:392–486`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-board-backup-fix.test.ts#L392-L486)
- Blob SHA: `719a9e4692694f28bb8503f3d710c2b361bffcb4`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Backup v3 preserves full compatibility with clean refs, rejects dangling refs, and accepts v2 / early v3', () => {
  const d1 = makeDesign('dsn-clean', { sku: 'RK-10' });
  const snap = makeSnapshot('snap-clean', d1, 'room_studio');
  const cat = createDefaultCatalogDoc('كتالوج سليم');
  cat.pages = [
    {
      id: 'pg1',
      title: 'صفحة',
      template: 'grid_cards',
      entries: [
        {
          id: 'ce1',
          designId: d1.id,
          colorwayId: null,
          imageSourceKind: 'snapshot',
          snapshotId: snap.id,
          showCodes: true,
        },
      ],
    },
  ];
  const board = createDefaultSampleBoardDoc('بورد سليم', '50x70');
  board.items = [
    {
      id: 'sbi1',
      role: 'primary',
      designId: d1.id,
      colorwayId: null,
      imageSourceKind: 'snapshot',
      snapshotId: snap.id,
      displayMode: 'full_product',
      widthCm: 20,
      heightCm: 20,
      xCm: 2,
      yCm: 5,
      zIndex: 1,
      showCodes: true,
    },
  ];

  const blobIds = Array.from(collectWorkspaceBlobIds([d1], [cat], [snap]));
  const blobs: Record<string, DesignBackupBlobEntry> = {};
  for (const bid of blobIds) blobs[bid] = makeBlobEntry();

  const v3 = buildBackupV3Envelope(
    {
      projects: createSeedProjects(),
      activeProjectId: null,
      catalog: [...SEED_CATALOG],
      customScenes: [],
      schedules: createSeedSchedules(),
      studio: createInitialStudioState(),
      designs: [d1],
      carpetCatalogs: [cat],
      sampleBoards: [board],
      designSnapshots: [snap],
    },
    blobs,
  );
  assert.equal(parseAndValidateBackup(JSON.stringify(v3)).ok, true);

  // Removing design while catalog/board/snapshot exist MUST fail validation
  const dangling = structuredClone(v3);
  dangling.data.designs = [];
  assert.equal(parseAndValidateBackup(JSON.stringify(dangling)).ok, false);

  // Batch 1-style v3 (without Batch 4 fields) still restores cleanly
  const earlyV3 = buildBackupV3Envelope(
    {
      projects: createSeedProjects(),
      activeProjectId: null,
      catalog: [...SEED_CATALOG],
      customScenes: [],
      schedules: createSeedSchedules(),
      studio: createInitialStudioState(),
      designs: [d1],
    },
    {
      [d1.originalBlobRef.blobId]: makeBlobEntry(),
      [d1.thumbnailBlobRef!.blobId]: makeBlobEntry(),
    },
  );
  assert.equal(parseAndValidateBackup(JSON.stringify(earlyV3)).ok, true);

  // Legacy v2 still restores cleanly
  const v2 = buildBackupEnvelope({
    projects: createSeedProjects(),
    activeProjectId: null,
    catalog: [...SEED_CATALOG],
    customScenes: [],
    schedules: createSeedSchedules(),
    studio: createInitialStudioState(),
  });
  assert.equal(parseAndValidateBackup(JSON.stringify(v2)).ok, true);
});
````


### Test imports and fixtures (original context; do not migrate unrelated imports)

- Original: [`tests/roka-batch6-viewport.test.ts:1–29`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch6-viewport.test.ts#L1-L29)
- Blob SHA: `dda2fd813684c6dc9a0ede31ecae37bea874688d`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyPinchAndPan,
  clampViewportPan,
  clampZoom,
  computeFitScale,
  computeFitViewport,
  computeNative100Viewport,
  computeWheelNextZoom,
  contentPointToStage,
  getActualZoomPct,
  stagePointToContent,
  ViewportMetrics,
  ViewportState,
  ViewportZoomBounds,
  zoomAtStagePoint,
} from '../src/engines/visualization/viewportEngine';
import {
  computeHomography,
  getFitScale,
  polygonSignedArea,
  sceneToScreen,
  screenToScene,
  ViewportTransform,
} from '../src/engines/visualization/homography';
import { calculateProjectUnified } from '../src/engines/project/projectCalculationEngine';
import { ProjectRecord } from '../src/types';

````


### Original test: ROKA-OI-05 & ADDENDUM-01: pixel-mode stage <-> content coordinate round-trip & cursor anchor invariance

- Original: [`tests/roka-batch6-viewport.test.ts:30–69`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch6-viewport.test.ts#L30-L69)
- Blob SHA: `dda2fd813684c6dc9a0ede31ecae37bea874688d`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA-OI-05 & ADDENDUM-01: pixel-mode stage <-> content coordinate round-trip & cursor anchor invariance', () => {
  const metrics: ViewportMetrics = {
    stageW: 920,
    stageH: 640,
    contentW: 1600,
    contentH: 1200,
    baseScale: 1,
    paddingPx: 16,
  };
  const bounds: ViewportZoomBounds = { minZoom: 0.15, maxZoom: 8 };

  let vp: ViewportState = computeFitViewport('pixel', metrics.stageW, metrics.stageH, metrics.contentW, metrics.contentH, bounds, 16);
  const expectedFit = computeFitScale(metrics.stageW, metrics.stageH, metrics.contentW, metrics.contentH, 16);
  assert.ok(Math.abs(vp.zoom - expectedFit) < 1e-9);
  assert.equal(vp.panX, 0);
  assert.equal(vp.panY, 0);

  // Round-trip at arbitrary stage coordinate
  const probeStage = { x: 615.5, y: 245.25 };
  const c1 = stagePointToContent(probeStage.x, probeStage.y, vp, metrics);
  const back1 = contentPointToStage(c1.x, c1.y, vp, metrics);
  assert.ok(Math.abs(back1.x - probeStage.x) < 1e-9);
  assert.ok(Math.abs(back1.y - probeStage.y) < 1e-9);

  // Zoom in repeatedly around non-center cursor anchor -> content pixel under cursor stays strictly pinned
  const anchor = { x: 688, y: 192 };
  const pinnedBefore = stagePointToContent(anchor.x, anchor.y, vp, metrics);
  for (let i = 0; i < 6; i++) {
    const nextZoom = computeWheelNextZoom(vp.zoom, -120, 0, false, bounds);
    vp = zoomAtStagePoint(vp, nextZoom, anchor.x, anchor.y, metrics, bounds, true);
    const pinnedAfter = stagePointToContent(anchor.x, anchor.y, vp, metrics);
    assert.ok(Math.abs(pinnedAfter.x - pinnedBefore.x) < 0.05, `Zoom step ${i}: x drifted ${pinnedAfter.x} vs ${pinnedBefore.x}`);
    assert.ok(Math.abs(pinnedAfter.y - pinnedBefore.y) < 0.05, `Zoom step ${i}: y drifted ${pinnedAfter.y} vs ${pinnedBefore.y}`);
  }

  // Native 100% view reports exact 100% pixel resolution
  const nativeVp = computeNative100Viewport('pixel', vp, metrics, bounds);
  assert.equal(nativeVp.zoom, 1);
  assert.equal(getActualZoomPct(nativeVp.zoom, metrics.baseScale), 100);
});
````


### Original test: ROKA-OI-05: fit_relative mode (Studio) preserves homography screenToScene parity & exact 100% zoom

- Original: [`tests/roka-batch6-viewport.test.ts:71–117`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch6-viewport.test.ts#L71-L117)
- Blob SHA: `dda2fd813684c6dc9a0ede31ecae37bea874688d`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA-OI-05: fit_relative mode (Studio) preserves homography screenToScene parity & exact 100% zoom', () => {
  const stageW = 1040;
  const stageH = 680;
  const sceneW = 1600;
  const sceneH = 1000;
  const baseVt: ViewportTransform = {
    canvasCssW: stageW,
    canvasCssH: stageH,
    sceneW,
    sceneH,
    zoom: 1,
    panX: 0,
    panY: 0,
  };
  const fitScale = getFitScale(baseVt);
  const metrics: ViewportMetrics = {
    stageW,
    stageH,
    contentW: sceneW,
    contentH: sceneH,
    baseScale: fitScale,
  };
  const bounds: ViewportZoomBounds = { minZoom: 0.75, maxZoom: 6 };

  let vp = computeFitViewport('fit_relative', stageW, stageH, sceneW, sceneH, bounds);
  assert.equal(vp.zoom, 1);

  // Zoom around off-center anchor without clamping drift
  const anchor = { x: 310, y: 490 };
  const before = screenToScene(anchor.x, anchor.y, { ...baseVt, zoom: vp.zoom, panX: vp.panX, panY: vp.panY });
  vp = zoomAtStagePoint(vp, 2.5, anchor.x, anchor.y, metrics, bounds, true);
  const after = screenToScene(anchor.x, anchor.y, { ...baseVt, zoom: vp.zoom, panX: vp.panX, panY: vp.panY });
  assert.ok(Math.abs(after.x - before.x) < 1e-6);
  assert.ok(Math.abs(after.y - before.y) < 1e-6);

  // Check exact bidirectional parity between homography helpers and viewportEngine
  const scenePt = stagePointToContent(anchor.x, anchor.y, vp, metrics);
  assert.ok(Math.abs(scenePt.x - after.x) < 1e-9);
  assert.ok(Math.abs(scenePt.y - after.y) < 1e-9);
  const roundScreen = sceneToScreen(scenePt.x, scenePt.y, { ...baseVt, zoom: vp.zoom, panX: vp.panX, panY: vp.panY });
  assert.ok(Math.abs(roundScreen.x - anchor.x) < 1e-9);
  assert.ok(Math.abs(roundScreen.y - anchor.y) < 1e-9);

  // Native 100% pixel resolution in fit_relative mode yields getActualZoomPct === 100
  const native100 = computeNative100Viewport('fit_relative', vp, metrics, bounds);
  assert.equal(getActualZoomPct(native100.zoom, fitScale), 100);
});
````


### Original test: ROKA-OI-05: pan clamping keeps carpet reachable at high & low zoom + small containers

- Original: [`tests/roka-batch6-viewport.test.ts:119–140`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/roka-batch6-viewport.test.ts#L119-L140)
- Blob SHA: `dda2fd813684c6dc9a0ede31ecae37bea874688d`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('ROKA-OI-05: pan clamping keeps carpet reachable at high & low zoom + small containers', () => {
  const smallStage: ViewportMetrics = {
    stageW: 360,
    stageH: 420,
    contentW: 2048,
    contentH: 2048,
    baseScale: 1,
  };
  for (const zoom of [0.15, 0.5, 1, 4, 8]) {
    const clampedExtreme = clampViewportPan(999999, -999999, zoom, smallStage);
    assert.ok(Number.isFinite(clampedExtreme.panX) && Number.isFinite(clampedExtreme.panY));

    // At extreme clamped pan, at least some corner/part of the content remains inside [0..stageW, 0..stageH]
    const vp: ViewportState = { zoom, panX: clampedExtreme.panX, panY: clampedExtreme.panY };
    const topLeft = contentPointToStage(0, 0, vp, smallStage);
    const botRight = contentPointToStage(smallStage.contentW, smallStage.contentH, vp, smallStage);
    const overlapsX = botRight.x > 0 && topLeft.x < smallStage.stageW;
    const overlapsY = botRight.y > 0 && topLeft.y < smallStage.stageH;
    assert.equal(overlapsX, true, `Content must overlap X viewport at zoom=${zoom}`);
    assert.equal(overlapsY, true, `Content must overlap Y viewport at zoom=${zoom}`);
  }
});
````


### Test imports and fixtures (original context; do not migrate unrelated imports)

- Original: [`tests/floorpulse.test.ts:1–87`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/floorpulse.test.ts#L1-L87)
- Blob SHA: `5a830480924357f79f8743b9a8253afdcce55435`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
import test from 'node:test';
import assert from 'node:assert/strict';
import QRCode from 'qrcode';
import jsQR from 'jsqr';

import {
  calcRoomCutPlan,
  calculateProjectCutting,
  CUTTING_LIMITS,
  roomNetArea,
  validateRollConfig,
  validateRoomInput,
} from '../src/engines/cutting/cuttingEngine';
import { calculatePricing, roundCurrency, validatePricingInput } from '../src/engines/pricing/pricingEngine';
import {
  applyHomography,
  applyPerspectiveHandleDrag,
  applyValidatedPerspectiveHandleDrag,
  computeExpandedUvBounds,
  computeHomography,
  findClosestPolygonEdge,
  getPerspectiveHandles,
  getPropHandlePositions,
  hitTestPerspectiveHandle,
  insertPointOnClosestEdge,
  invertHomography,
  isPointInRotatedProp,
  isSimplePolygon,
  isValidPolygon,
  isValidQuad,
  normalizeAngleDeg,
  PerspectiveQuad,
  sceneToScreen,
  screenToScene,
  ViewportTransform,
} from '../src/engines/visualization/homography';
import {
  calculateAreaRugSystem,
  calculateMosqueSystem,
  calculateProjectExtras,
  calculateTileSystem,
} from '../src/engines/flooring/flooringSystemsEngine';
import {
  buildProjectQuoteMessage,
  calculateProjectUnified,
  resolveUnitStatus,
} from '../src/engines/project/projectCalculationEngine';
import {
  applyStudioSnapshot,
  createInitialStudioHistory,
  pushStudioHistory,
  stepStudioHistory,
} from '../src/engines/studio/studioHistory';
import { parseStrictNumber } from '../src/engines/cutting/cuttingEngine';
import { generateQuoteNumber, toEnDigits } from '../src/utils/format';
import {
  buildBackupEnvelope,
  MAX_BACKUP_BYTES,
  parseAndValidateBackup,
  serializeAndValidateBackup,
  validateStudioState,
} from '../src/services/backup/backupService';
import {
  estimateUtf8Bytes,
  getMaxDataUrlLength,
  isAllowedImageSource,
  MAX_IMAGE_DATA_URL_LENGTH,
  MAX_IMAGE_RAW_BYTES,
} from '../src/services/images/imagePolicy';
import { resolveHydrationState } from '../src/services/storage/hydration';
import { resolveLayerRepeatMeters } from '../src/engines/visualization/floorRenderer';
import {
  applyBulkRollUpdate,
  applyMaterialSourceToRoll,
  applyRollCropUpdate,
  applyRollOrientationUpdate,
  applyRollRepeatUpdate,
  computeGalleryRowLayout,
  computeRollUvMetrics,
  createInitialRollGalleryState,
  normalizeCropRect,
  reorderGalleryRolls,
} from '../src/engines/gallery/rollGalleryMath';
import { createInitialStudioState, SEED_CATALOG, SEED_FURNITURE, SEED_SCENES } from '../src/data/seed';
import { buildPieceQrText } from '../src/utils/qr';
import { ProjectRecord, RoomInput } from '../src/types';

````


### Original test: Homography solver and screenToScene/sceneToScreen round-trip accurately at 100% and 200% zoom

- Original: [`tests/floorpulse.test.ts:237–285`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/floorpulse.test.ts#L237-L285)
- Blob SHA: `5a830480924357f79f8743b9a8253afdcce55435`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Homography solver and screenToScene/sceneToScreen round-trip accurately at 100% and 200% zoom', () => {
  const src: [
    { x: number; y: number },
    { x: number; y: number },
    { x: number; y: number },
    { x: number; y: number },
  ] = [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 100, y: 100 },
    { x: 0, y: 100 },
  ];
  const dst: [
    { x: number; y: number },
    { x: number; y: number },
    { x: number; y: number },
    { x: number; y: number },
  ] = [
    { x: 300, y: 400 },
    { x: 960, y: 400 },
    { x: 1260, y: 720 },
    { x: 20, y: 720 },
  ];
  assert.equal(isValidQuad(dst), true);
  const H = computeHomography(src, dst);
  assert.ok(H !== null);
  for (let i = 0; i < 4; i++) {
    const mapped = applyHomography(H!, src[i]);
    assert.ok(Math.abs(mapped.x - dst[i].x) < 1e-4);
    assert.ok(Math.abs(mapped.y - dst[i].y) < 1e-4);
  }

  for (const zoom of [1, 2]) {
    const vt: ViewportTransform = {
      canvasCssW: 960,
      canvasCssH: 540,
      sceneW: 1280,
      sceneH: 720,
      zoom,
      panX: zoom === 2 ? -140 : 0,
      panY: zoom === 2 ? 65 : 0,
    };
    const sceneOrig = { x: 640, y: 520 };
    const screen = sceneToScreen(sceneOrig.x, sceneOrig.y, vt);
    const back = screenToScene(screen.x, screen.y, vt);
    assert.ok(Math.abs(back.x - sceneOrig.x) < 1e-6);
    assert.ok(Math.abs(back.y - sceneOrig.y) < 1e-6);
  }
});
````


### Original test: Wall-to-wall expanded UV bounds cover full floorPoly outside perspectiveQuad without horizon flip

- Original: [`tests/floorpulse.test.ts:1336–1372`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/floorpulse.test.ts#L1336-L1372)
- Blob SHA: `5a830480924357f79f8743b9a8253afdcce55435`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('Wall-to-wall expanded UV bounds cover full floorPoly outside perspectiveQuad without horizon flip', () => {
  const src: PerspectiveQuad = [
    { x: 0, y: 0 },
    { x: 1024, y: 0 },
    { x: 1024, y: 1024 },
    { x: 0, y: 1024 },
  ];
  const emptyScene = SEED_SCENES.find((s) => s.id === 'scene-empty')!;
  const H = computeHomography(src, emptyScene.perspectiveQuad);
  assert.ok(H);
  const Hinv = invertHomography(H!);
  assert.ok(Hinv);

  // Round-trip inverse check on center point
  const fwd = applyHomography(H!, { x: 512, y: 512 });
  const back = applyHomography(Hinv!, fwd);
  assert.ok(Math.abs(back.x - 512) < 1e-3);
  assert.ok(Math.abs(back.y - 512) < 1e-3);

  // Expanding over a floorPoly wider than perspectiveQuad MUST push uMin < 0 and uMax > 1
  const bounds = computeExpandedUvBounds(H!, emptyScene.floorPoly, 1024, 1024);
  assert.ok(bounds.uMin < 0, `Expected uMin < 0 to cover left bare triangle, got ${bounds.uMin}`);
  assert.ok(bounds.uMax > 1, `Expected uMax > 1 to cover right bare triangle, got ${bounds.uMax}`);
  assert.ok(bounds.vMax >= 1, `Expected vMax >= 1, got ${bounds.vMax}`);

  // All 4 projected corners of expanded UV bounds must stay safely in front of horizon (w > 0.1)
  const testCorners = [
    [bounds.uMin, bounds.vMin],
    [bounds.uMax, bounds.vMin],
    [bounds.uMin, bounds.vMax],
    [bounds.uMax, bounds.vMax],
  ];
  for (const [uc, vc] of testCorners) {
    const w = H![6] * (uc * 1024) + H![7] * (vc * 1024) + H![8];
    assert.ok(w >= 0.12, `Corner (${uc}, ${vc}) flipped near horizon with w=${w}`);
  }
});
````


### Original test: FP10-07: Roll Gallery UV math links repeat_cm <=> repeat_count independently per roll & lays out 1-16 rolls

- Original: [`tests/floorpulse.test.ts:2127–2155`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/floorpulse.test.ts#L2127-L2155)
- Blob SHA: `5a830480924357f79f8743b9a8253afdcce55435`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('FP10-07: Roll Gallery UV math links repeat_cm <=> repeat_count independently per roll & lays out 1-16 rolls', () => {
  const state = createInitialRollGalleryState(5);
  assert.equal(state.rolls.length, 5);

  const roll4 = { ...state.rolls[0], heightM: 4, scaleMode: 'repeat_count' as const, repeatCountVertical: 4 };
  const roll8 = applyRollRepeatUpdate(roll4, { repeatCountVertical: 8 });
  const m4 = computeRollUvMetrics(roll4);
  const m8 = computeRollUvMetrics(roll8);

  assert.equal(m4.verticalRepeats, 4);
  assert.equal(m4.repeatLengthCmDisplay, 100);
  assert.equal(m8.verticalRepeats, 8);
  assert.equal(m8.repeatLengthCmDisplay, 50);

  const threeRepeats = applyRollRepeatUpdate(roll4, { repeatCountVertical: 3 });
  assert.equal(threeRepeats.repeatLengthCm, 133.33);

  const reordered = reorderGalleryRolls(state.rolls, 0, 3);
  assert.equal(reordered[3].id, state.rolls[0].id);

  const manyRolls = createInitialRollGalleryState(16).rolls;
  const layout = computeGalleryRowLayout(manyRolls, 34, 34, 16 / 9);
  assert.equal(layout.positionsX.length, 16);
  for (let i = 1; i < layout.positionsX.length; i++) {
    assert.equal(layout.positionsX[i] > layout.positionsX[i - 1], true);
  }
  const crop = normalizeCropRect({ x: 0.1, y: 0.2, width: 0.5, height: 0.6 });
  assert.deepEqual(crop, { x: 0.1, y: 0.2, width: 0.5, height: 0.6 });
});
````


### Original test: FP12-03: Projective perspective rectification maps skewed source quad + crop margins to clean flat output

- Original: [`tests/floorpulse.test.ts:2491–2523`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/floorpulse.test.ts#L2491-L2523)
- Blob SHA: `5a830480924357f79f8743b9a8253afdcce55435`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('FP12-03: Projective perspective rectification maps skewed source quad + crop margins to clean flat output', async () => {
  const { warpRgbaProjective } = await import('../src/engines/areaRug/rugGeometry');

  // Create synthetic 64x64 image with a bright white square inside an angled inner trapezoid [0.25..0.75]
  const W = 64;
  const H = 64;
  const src = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const inCenter = x >= 20 && x <= 44 && y >= 20 && y <= 44;
      src[i] = inCenter ? 240 : 15;
      src[i + 1] = inCenter ? 180 : 15;
      src[i + 2] = inCenter ? 60 : 15;
      src[i + 3] = 255;
    }
  }

  // Rectify the inner region [20..44] back to full 32x32 output
  const q: [{ x: number; y: number }, { x: number; y: number }, { x: number; y: number }, { x: number; y: number }] = [
    { x: 22 / 63, y: 22 / 63 },
    { x: 42 / 63, y: 22 / 63 },
    { x: 42 / 63, y: 42 / 63 },
    { x: 22 / 63, y: 42 / 63 },
  ];
  const out = warpRgbaProjective(src, W, H, 32, 32, q, { top: 0.05, right: 0.05, bottom: 0.05, left: 0.05 });
  assert.ok(out);
  assert.equal(out!.length, 32 * 32 * 4);
  // Top-left and center pixels of rectified output should all be inside the bright center rug region
  assert.ok(out![0] >= 220);
  const midIdx = (16 * 32 + 16) * 4;
  assert.ok(out![midIdx] >= 230);
});
````


### Original test: FP13-02: Hall layout inherits selected rug dims & properties (20x12m room + 4x3m rug + 0 gaps/margins -> 20 pcs, 240 m², 100%)

- Original: [`tests/floorpulse.test.ts:2997–3088`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/floorpulse.test.ts#L2997-L3088)
- Blob SHA: `5a830480924357f79f8743b9a8253afdcce55435`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('FP13-02: Hall layout inherits selected rug dims & properties (20x12m room + 4x3m rug + 0 gaps/margins -> 20 pcs, 240 m², 100%)', async () => {
  const {
    createDefaultAreaRugItem,
    createDefaultHallConfig,
    inheritRugIntoHallConfig,
  } = await import('../src/engines/areaRug/rugPlacement');
  const { generateHallRugLayout } = await import('../src/engines/areaRug/rugLayoutEngine');

  const layer = createInitialStudioState().layerA;
  const quad: [{ x: number; y: number }, { x: number; y: number }, { x: number; y: number }, { x: number; y: number }] = [
    { x: 0.05, y: 0.04 },
    { x: 0.96, y: 0.03 },
    { x: 0.95, y: 0.96 },
    { x: 0.04, y: 0.95 },
  ];
  const selectedRug = createDefaultAreaRugItem(layer, {
    id: 'rug-hero',
    name: 'سجادة ملكية 4×3',
    catalogItemId: 'cat-royal',
    textureUrl: '/assets/textures/royal.jpg',
    lengthM: 4,
    widthM: 3,
    shape: 'rect',
    rotationDeg: 0,
    aspectLocked: true,
    pricingMode: 'per_piece',
    piecePrice: 1250,
    pricePerM2: 140,
    rectifyQuad: quad,
    cropMargins: { top: 0.02, right: 0.03, bottom: 0.02, left: 0.03 },
    fringeEnabled: true,
    neutralColorPreview: true,
  });

  // Case A: zero gaps/margins -> exact 20 rugs, 240 m², 100% coverage
  const zeroHall = {
    ...createDefaultHallConfig(),
    pattern: 'grid' as const,
    gapX_M: 0,
    gapY_M: 0,
    marginFrontM: 0,
    marginBackM: 0,
    marginLeftM: 0,
    marginRightM: 0,
  };
  const inheritedBoth = inheritRugIntoHallConfig(zeroHall, selectedRug, {
    includeDimensions: true,
    includeDesign: true,
  });
  const res = generateHallRugLayout(
    inheritedBoth,
    { roomShape: 'rect', roomLengthM: 20, roomWidthM: 12, cutLengthM: 0, cutWidthM: 0 },
    layer,
  );
  assert.equal(res.totalPieces, 20);
  assert.equal(res.coveredAreaM2, 240);
  assert.equal(res.coveragePct, 100);
  assert.equal(res.rugs[0].catalogItemId, 'cat-royal');
  assert.equal(res.rugs[0].piecePrice, 1250);
  assert.equal(res.rugs[0].pricingMode, 'per_piece');
  assert.deepEqual(res.rugs[0].cropMargins, selectedRug.cropMargins);
  assert.deepEqual(res.rugs[0].rectifyQuad, quad);
  assert.equal(res.rugs[0].fringeEnabled, true);
  assert.equal(res.rugs[0].neutralColorPreview, true);

  // Case B: explicit inherit dims preserves user-customized gaps, margins, aisles & exclusion zones
  const customHall = {
    ...createDefaultHallConfig(),
    hallCustomized: true,
    gapX_M: 0.5,
    gapY_M: 0.4,
    marginFrontM: 0.6,
    marginBackM: 0.6,
    marginLeftM: 0.5,
    marginRightM: 0.5,
    centerAisleWidthM: 1.8,
    exclusionZones: [{ id: 'col-a', label: 'عمود', xNorm: 0.5, yNorm: 0.5, widthM: 1, lengthM: 1 }],
  };
  const inheritedDimsOnly = inheritRugIntoHallConfig(customHall, selectedRug, {
    includeDimensions: true,
    includeDesign: false,
  });
  assert.equal(inheritedDimsOnly.rugLengthM, 4);
  assert.equal(inheritedDimsOnly.rugWidthM, 3);
  assert.equal(inheritedDimsOnly.inheritedAspectLocked, true);
  assert.equal(inheritedDimsOnly.gapX_M, 0.5);
  assert.equal(inheritedDimsOnly.gapY_M, 0.4);
  assert.equal(inheritedDimsOnly.marginFrontM, 0.6);
  assert.equal(inheritedDimsOnly.centerAisleWidthM, 1.8);
  assert.equal(inheritedDimsOnly.exclusionZones.length, 1);
  assert.equal(inheritedDimsOnly.inheritedTextureUrl, undefined);
});
````


### Original test: FP13-07: Studio undo/redo deep-clones plainCarpet config (cropMargins, rectifyQuad) and areaRugLayoutB

- Original: [`tests/floorpulse.test.ts:3200–3257`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/floorpulse.test.ts#L3200-L3257)
- Blob SHA: `5a830480924357f79f8743b9a8253afdcce55435`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('FP13-07: Studio undo/redo deep-clones plainCarpet config (cropMargins, rectifyQuad) and areaRugLayoutB', async () => {
  const { createInitialAreaRugLayout } = await import('../src/engines/areaRug/rugPlacement');
  const { createDefaultPlainCarpetConfig } = await import('../src/engines/visualization/plainCarpetRenderer');

  const initial = createInitialStudioState();
  const s0 = {
    ...initial,
    layerA: {
      ...initial.layerA,
      layingMode: 'plain_carpet' as const,
      plainCarpet: createDefaultPlainCarpetConfig({ brightness: 1.0, pileMode: 'longitudinal' }),
    },
    areaRugLayoutB: createInitialAreaRugLayout(initial.layerB),
  };
  let stack = createInitialStudioHistory(s0);

  const q: [{ x: number; y: number }, { x: number; y: number }, { x: number; y: number }, { x: number; y: number }] = [
    { x: 0.1, y: 0.1 },
    { x: 0.9, y: 0.1 },
    { x: 0.9, y: 0.9 },
    { x: 0.1, y: 0.9 },
  ];
  const s1 = {
    ...s0,
    layerA: {
      ...s0.layerA,
      plainCarpet: {
        ...s0.layerA.plainCarpet!,
        brightness: 1.18,
        pileMode: 'rot90' as const,
        pileAngleDeg: 90,
        cropMargins: { top: 0.05, right: 0.04, bottom: 0.05, left: 0.04 },
        rectifyQuad: q,
      },
    },
    areaRugLayoutB: {
      ...s0.areaRugLayoutB!,
      rugs: [{ ...s0.areaRugLayoutB!.rugs[0], lengthM: 4.2 }],
    },
  };
  stack = pushStudioHistory(stack, s1);

  // Mutating original quad after push must not affect snapshot
  q[0].x = 0.49;

  const undone = stepStudioHistory(stack, s1, -1);
  assert.ok(undone);
  assert.equal(undone!.state.layerA.plainCarpet?.brightness, 1.0);
  assert.equal(undone!.state.layerA.plainCarpet?.pileMode, 'longitudinal');
  assert.notEqual(undone!.state.areaRugLayoutB?.rugs[0].lengthM, 4.2);

  const redone = stepStudioHistory(undone!.stack, undone!.state, 1);
  assert.ok(redone);
  assert.equal(redone!.state.layerA.plainCarpet?.brightness, 1.18);
  assert.equal(redone!.state.layerA.plainCarpet?.pileMode, 'rot90');
  assert.equal(redone!.state.layerA.plainCarpet?.rectifyQuad?.[0].x, 0.1);
  assert.equal(redone!.state.areaRugLayoutB?.rugs[0].lengthM, 4.2);
});
````


### Original test: FP15-04: Non-destructive recoloring preserves tuft luminance relief and respects locked colors

- Original: [`tests/floorpulse.test.ts:3870–3896`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/floorpulse.test.ts#L3870-L3896)
- Blob SHA: `5a830480924357f79f8743b9a8253afdcce55435`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('FP15-04: Non-destructive recoloring preserves tuft luminance relief and respects locked colors', async () => {
  const { recolorPixelsWithPalette } = await import('../src/engines/visualization/carpetPaletteEngine');

  // 2 pixels of blue dye at different brightness (tuft shadow vs peak) + 1 cream pixel (locked)
  const src = new Uint8ClampedArray([
    35, 65, 130, 255,   // dark blue tuft
    65, 105, 185, 255,  // bright blue tuft
    230, 220, 200, 255, // cream background (locked)
  ]);
  const swatches = [
    { id: 'sw-1', originalHex: '#3355A0', targetHex: '#187050', sharePct: 67, locked: false },
    { id: 'sw-2', originalHex: '#E6DCC8', targetHex: '#AA2222', sharePct: 33, locked: true },
  ];

  const out = recolorPixelsWithPalette(src, swatches, { intensity: 1, shadowPreserve: 0.9 });
  // Blue shifted clearly toward green (G > B)
  assert.ok(out[1] > out[2], 'Dark blue tuft should recolor toward green');
  assert.ok(out[5] > out[6], 'Bright blue tuft should recolor toward green');
  // Tuft luminance order MUST remain preserved (pixel 1 brighter than pixel 0)
  const lum0 = out[0] + out[1] + out[2];
  const lum1 = out[4] + out[5] + out[6];
  assert.ok(lum1 > lum0, 'Local tuft brightness shading must stay intact after recoloring');
  // Locked cream pixel stays exact original color
  assert.equal(out[8], 230);
  assert.equal(out[9], 220);
  assert.equal(out[10], 200);
});
````


### Original test: FP15-05: Studio undo/redo deep-clones paletteConfig and mergedOriginalHexes

- Original: [`tests/floorpulse.test.ts:3898–3943`](https://github.com/aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio/blob/c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5/tests/floorpulse.test.ts#L3898-L3943)
- Blob SHA: `5a830480924357f79f8743b9a8253afdcce55435`
- Extraction: verbatim source lines (line endings normalized for Markdown).

````typescript
test('FP15-05: Studio undo/redo deep-clones paletteConfig and mergedOriginalHexes', async () => {
  const {
    createInitialStudioHistory,
    pushStudioHistory,
    stepStudioHistory,
  } = await import('../src/engines/studio/studioHistory');
  const baseStudio = createInitialStudioState();
  const s1 = {
    ...baseStudio,
    layerA: {
      ...baseStudio.layerA,
      paletteConfig: {
        enabled: true,
        sourceTextureUrl: '/assets/textures/emerald-classic-rug.jpg',
        maxColors: 4,
        mergeThreshold: 0.1,
        chromaWeight: 2.6,
        shadowPreserve: 0.88,
        intensity: 1,
        swatches: [
          { id: 'sw-1', originalHex: '#164438', targetHex: '#164438', sharePct: 60, locked: false, mergedOriginalHexes: ['#0F332A'] },
          { id: 'sw-2', originalHex: '#D8C7A4', targetHex: '#D8C7A4', sharePct: 40, locked: false },
        ],
      },
    },
  };
  let stack = createInitialStudioHistory(s1);
  const s2 = {
    ...s1,
    layerA: {
      ...s1.layerA,
      paletteConfig: {
        ...s1.layerA.paletteConfig!,
        swatches: [
          { ...s1.layerA.paletteConfig!.swatches[0], targetHex: '#8E2A2A' },
          s1.layerA.paletteConfig!.swatches[1],
        ],
      },
    },
  };
  stack = pushStudioHistory(stack, s2);
  const undone = stepStudioHistory(stack, s2, -1);
  assert.ok(undone);
  assert.equal(undone!.state.layerA.paletteConfig?.swatches[0].targetHex, '#164438');
  assert.deepEqual(undone!.state.layerA.paletteConfig?.swatches[0].mergedOriginalHexes, ['#0F332A']);
});
````



## 9. اختبارات قبول التطبيق الهدف (مقترحة وليست مستخرجة)

لا تعتبر أي خطوة ناجحة حتى تعمل على النسخة الحالية من index.html. نفذ كل حالة قبل/بعد:
- **المصدر:** صورة 1600×800 غير متماثلة، قص ثم دوران 90°، وتحقق من تبديل المحاور مرة واحدة فقط؛ رفض quad متقاطع أو صورة معطوبة دون فقد الأصل.
- **الألوان:** صورة بستة ألوان وظلال، استخراج مناسب؛ إعادة تلوين منطقة رمادية مع بقاء كل pixel خارج mask دون تغير (RGBA)؛ قفل لون، شفافية، تراجع وإعادة؛ قناع بأبعاد خاطئة يُرفض.
- **الرول:** 400/80=5 و500/80=6.25 (20 سم جزء أخير)، رولان بنفس التصميم لكن colorways مستقلة؛ تحقق من seam وu/v واتجاه 90°؛ لا تمدد لملاءمة canvas.
- **الغرفة:** نفس رول 400×2500 سم وغرفة 600×400 سم، قارن القطع 0/90، وشرائح جزئية؛ اختبر طول رول غير كافٍ (لا تغطية وهمية)، منطقة عائق، حواف منظور، التكرار متصل عند الفواصل.
- **العينات:** قصاصة داخل حدود الرول وخارجها؛ 20×20 و40×40 نفس motif scale؛ تغيير الرول لا يؤثر في snapshot؛ تحديث صريح يحدّث البورد والكتاب؛ تصدير الصورة/طباعة A4 بدون تشوه أو قطع.
- **الحفظ:** export/import حلقة كاملة مع صورتين وتوليفات وعينات؛ مفاتيح فاسدة وإصدار مجهول ومعرف مكرر وصورة تالفة وقناع غير مطابق وحجم ضخم يجب أن تفشل قبل تعديل الحالة. اختبار IDB abort وإعادة تحميل يحفظ السابق، وUndo/Redo للقناع والأبعاد. تأكد من عدم تغيير مفاتيح التخزين.
- **العرض:** زوم ثم تعديل النقاط والأقنعة يحافظ على تطابق الإحداثيات، صيغ التصدير وأزرار المراحل الست تعمل، لا تغيير للهوية والصفحات.
- **بوابة الإنهاء:** قائمة وظائف قبل/بعد متطابقة، لا أخطاء console، لا اعتماد جديد، لا تعديل المستودع المرجعي ولا نقل ميزات غير موجودة.



## 10. سجل الاستخراج

كل كتلة في هذا المستند مطابقة للأسطر المسترجعة من الملف الأصلي. تم اختبار سلامة المصدر عبر Git blob hash قبل الاستخراج. ليست مجموعة بناء جاهزة. بعض المقاطع الكاملة تحتوي فروعاً خاصة بـ ROKA لسلامة نقل الدالة حرفياً؛ ممنوع تفعيل هذه الفروع إذا لم توجد في الهدف. الاقتصار على المعادلات والوظائف المطابقة هو معيار القبول.


- ملفات أصلية مستخدمة في الكتل: 32
- كتل المصدر: 185
- حالات الاختبار الأصلية المحددة: 34
- الأسطر المصدرية المنقولة (مع تكرار المقاطع إن وجد): 10290


| File | Blob SHA |
|---|---|

| `src/components/gallery/RollGalleryCanvas3D.tsx` | `dd81694d7076a771edcf29cf4672a36bd0912c39` |

| `src/engines/areaRug/rugGeometry.ts` | `23023ea672bf7f659d104cd6456047b25fd02774` |

| `src/engines/areaRug/rugLayoutEngine.ts` | `37d6f9c812e20c9af9f678070c968358902b5792` |

| `src/engines/board/sampleBoardEngine.ts` | `b95877ac1e9fa5993bd797690b927d8388182dc7` |

| `src/engines/catalog/catalogDesignerEngine.ts` | `f7597adb16621ba91d32d9d8abd7288f3c30a794` |

| `src/engines/catalog/pdfWriter.ts` | `09ae7e453fdcf88716d7a483360c3bbb2730e886` |

| `src/engines/cutting/cuttingEngine.ts` | `2bb96ee9bdaea1b87e19927dc5ca9ffb45cd8038` |

| `src/engines/design/designEditorCanvasOps.ts` | `fae56aa4fedb41826ac3cdabc702e9486af4708e` |

| `src/engines/design/designEditorEngine.ts` | `9b086fea0b341e26e6466f72564e026c0e9815f5` |

| `src/engines/design/designEngine.ts` | `366cebf78326cbaad89ed331228fb8ac6d2c119a` |

| `src/engines/design/designImageOps.ts` | `1181ea3370d2f9bfc66fd8369182c0f0f707af30` |

| `src/engines/gallery/colorFidelity.ts` | `fb29d5877cb373b2569651515400394d41bb8b34` |

| `src/engines/gallery/rollGalleryMath.ts` | `18c1a73540cf4fe37cc085bb0ee57a6cf2712b78` |

| `src/engines/studio/studioHistory.ts` | `c998fdd96c4f3013c49153a8bef9d17f7b0840d4` |

| `src/engines/visualization/carpetPaletteEngine.ts` | `c58ea66cc681bd4c3be2f704232d5868c639db96` |

| `src/engines/visualization/floorRenderer.ts` | `7911ee9dcc4d515b07f8927f5864e39505991e84` |

| `src/engines/visualization/homography.ts` | `c0a697dcb446e85e3d4df2a2700fef1c8e339f42` |

| `src/engines/visualization/pileSimulationEngine.ts` | `b66219ce5683320260516f4032464435221ef8f4` |

| `src/engines/visualization/viewportEngine.ts` | `54885a9776751a2b6e560143743c547bafdbd7c1` |

| `src/services/backup/backupService.ts` | `fcecb71939012cafce6622626e86b9519769bf01` |

| `src/services/images/imagePolicy.ts` | `399dde5d6b7579458a921a52b5e2e031c5b2e632` |

| `src/services/images/imageValidation.ts` | `f06d8607b1185b7537a1a6bcae4a23218cd5ccc3` |

| `src/services/storage/indexedDb.ts` | `910922c572344a4cc11ac32671f14cbae5e7c5ef` |

| `src/types/index.ts` | `f09feff309e94580fa76a679afc0b2f7df8f6fb7` |

| `tests/floorpulse.test.ts` | `5a830480924357f79f8743b9a8253afdcce55435` |

| `tests/roka-batch3-color-seam.test.ts` | `2010fe164843c80ff492fab2d8b7ec9488aae3a1` |

| `tests/roka-batch4-pile-catalog-board.test.ts` | `5270f70da5b2596172668392b25a74cf8bef4023` |

| `tests/roka-batch6-oi01-oi04.test.ts` | `3ffd62e78d8f8c2e4c400a7531691225bc6c9413` |

| `tests/roka-batch6-viewport.test.ts` | `dda2fd813684c6dc9a0ede31ecae37bea874688d` |

| `tests/roka-board-backup-fix.test.ts` | `719a9e4692694f28bb8503f3d710c2b361bffcb4` |

| `tests/roka-design-foundation.test.ts` | `e6b453dee999d18417ee32286118bf9a4b7cfa98` |

| `tests/roka-editor-batch2.test.ts` | `f7d05a2b65899bde4b08ed1473eb186a26212caa` |
