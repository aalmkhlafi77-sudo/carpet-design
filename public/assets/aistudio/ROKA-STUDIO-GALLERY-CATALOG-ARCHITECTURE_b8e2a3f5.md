# توثيق هندسة ومنطق كود أدوات ROKA: استوديو المعاينة، معرض الرولات، مصمم الكتالوج، والكتالوج والخامات

يوثق هذا المستند بنية الكود، المنطق الرياضي، وخوارزميات التشغيل لأربعة أجزاء رئيسية في منصة **ROKA Carpet Design Studio**:
1. **معرض الرولات (Roll Gallery)**
2. **استوديو المعاينة والغرف (Room Studio)**
3. **مصمم الكتالوج والكتالوج (Catalog Designer & Catalog)**
4. **إدارة الخامات والجسور التجارية (Materials & Commercial Bridge)**

---

## 1. معرض الرولات (Roll Gallery Engine & Math)
**الملفات الرئيسية:**
- `src/engines/gallery/rollGalleryMath.ts`
- `src/pages/RollGalleryPage.tsx`

### منطق العمل والرياضيات:
- **الأسطوانة ثلاثية الأبعاد (Cylindrical Mapping):** يتم تحويل التصميم المسطح إلى نسيج التفاف اسطواني (Cylindrical UV Mapping) عبر حساب محيط الاسطوانة بدقة من القطر (`circumferenceM = Math.PI * diameterM`).
- **حساب التكرار (UV Repeat Metrics):**
  ```ts
  export function computeRollUvMetrics(roll: Pick<RollGalleryItem, 'heightM' | 'diameterCm' | 'scaleMode' | 'repeatWidthCm' | 'repeatLengthCm' | 'repeatCountVertical' | 'aspectLocked'> & Partial<Pick<RollGalleryItem, 'orientationDeg'>>) {
    const heightM = clampNumber(roll.heightM, GALLERY_LIMITS.MIN_HEIGHT_M, GALLERY_LIMITS.MAX_HEIGHT_M);
    const diameterM = clampNumber(roll.diameterCm, GALLERY_LIMITS.MIN_DIAMETER_CM, GALLERY_LIMITS.MAX_DIAMETER_CM) / 100;
    const circumferenceM = Math.PI * diameterM;

    const baseWcm = clampNumber(roll.repeatWidthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM);
    const baseLcm = clampNumber(roll.repeatLengthCm, GALLERY_LIMITS.MIN_REPEAT_CM, GALLERY_LIMITS.MAX_REPEAT_CM);
    const isRotated90 = roll.orientationDeg === 90 || roll.orientationDeg === 270;

    const physWcm = isRotated90 ? baseLcm : baseWcm;
    const physLcm = isRotated90 ? baseWcm : baseLcm;
    const rotatedAspect = physWcm / Math.max(0.001, physLcm);

    let effectiveRepeatLengthM: number;
    let effectiveRepeatWidthM: number;
    let verticalRepeats: number;

    if (roll.scaleMode === 'repeat_count') {
      verticalRepeats = clampNumber(roll.repeatCountVertical, GALLERY_LIMITS.MIN_REPEAT_COUNT, GALLERY_LIMITS.MAX_REPEAT_COUNT);
      effectiveRepeatLengthM = heightM / verticalRepeats;
      effectiveRepeatWidthM = roll.aspectLocked ? effectiveRepeatLengthM * rotatedAspect : physWcm / 100;
    } else {
      effectiveRepeatLengthM = physLcm / 100;
      effectiveRepeatWidthM = physWcm / 100;
      verticalRepeats = heightM / effectiveRepeatLengthM;
    }

    const horizontalRepeats = circumferenceM / Math.max(0.001, effectiveRepeatWidthM);
    return { circumferenceM, effectiveRepeatLengthM, effectiveRepeatWidthM, verticalRepeats, horizontalRepeats };
  }
  ```
- **فصل الهوية (Identity Separation - ROKA-OI-01):** يتم فصل معرف فتحة العرض (`roll.id`) عن معرّفات التصميم (`designId`) ورموز الكتالوج (`sku`)، مما يمنع تسرب رموز `FL-*` الافتراضية عند رفع رولات مخصصة.

---

## 2. استوديو المعاينة والغرف (Room Studio & Homography)
**الملفات الرئيسية:**
- `src/pages/StudioPage.tsx`
- `src/engines/visualization/homography.ts`

### منطق العمل والرياضيات:
- **المنظور الأرضي (Floor Perspective Homography):** يتم إسقاط نسيج الموكيت على الأرضية ثلاثية الأبعاد للمشهد عبر حساب مصفوفة المنظور (Homography Matrix) التي تحول إحداثيات المستطيل ثنائي الأبعاد إلى رباعي الأبعاد في المشهد (`rectifyQuad`).
- **محاكاة الوبرة والارتفاع (Pile Relief & Normal Mapping):** يتم تطبيق خرائط التباين والارتفاع (`pileSheen`, `shadowIntensity`) لإظهار انحناءات الوبرة وخيوط الموكيت تحت الإضاءة المعمارية.
- **التكبير والتصغير والتحريك (Wheel Zoom & Pan):** يدعم الاستوديو التكبير حول مؤشر الفأرة مباشرة والسحب دون الإضرار بالمنظور الهندسي.

---

## 3. مصمم الكتالوج والكتالوج (Catalog Designer & Book)
**الملفات الرئيسية:**
- `src/pages/CatalogDesignerPage.tsx`
- `src/engines/catalog/`

### منطق العمل والرياضيات:
- **عرض الصفحات المزدوجة (Double-Page Book Flip):** يتيح مصمم الكتالوج التفاعلي تنظيم المنتجات، التوليفات اللونية، ومواصفات السجاد في صفحات كتالوج احترافية مع دعم التصدير بصيغة PDF ودمج رموز الاستجابة السريعة (QR Codes) للربط بالمشاريع والتسعير.
- **الربط التجاري:** كل عنصر في الكتالوج يرتبط برابط تجاري موحد (`DesignCommercialLink`) يحمل الأبعاد المعتمدة، التوليفة اللونية، ومعرف المراجعة.

---

## 4. الخامات والجسور التجارية (Materials & Commercial Bridge)
**الملفات الرئيسية:**
- `src/engines/design/designCommercialBridge.ts`
- `src/engines/visualization/carpetPaletteEngine.ts`

### منطق العمل والرياضيات:
- **استخراج الألوان واللوحة (OKLab Palette Extraction):** يتم تحليل بكسلات التصميم عبر خوارزمية K-Means++ في فضاء الألوان OKLab لاستخراج الصبغات الثماني الأساسية مع الحفاظ على الإضاءة والظلال (`shadowPreserve`).
- **جسر النقل التجاري (`designCommercialBridge.ts`):** يحول التصميم المعتمد في محرر التصميم إلى مدخلات غرفة أو عنصر كتالوج أو رول معرض مع بصمة فيزيائية فريدة (`physicalFingerprint`) تضمن منع ترحيل حالات التنفيذ الخاطئة عند تعديل التصميم.
