/**
 * ROKA Commercial Bridge & Physical Fingerprint
 * Connects Design Studio items to Room Studio, Roll Gallery, and Catalog Designer
 * via immutable `physicalFingerprint` hashes inside `DesignCommercialLink`.
 */

function fnv1aHex(str) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0').toUpperCase();
}

/**
 * Generates a unique physical/visual fingerprint for a specific design + colorway revision.
 * Any dimension, crop, yarn assignment, rotation, or weave change produces a new fingerprint,
 * preventing stale catalog snapshots or outdated execution states from slipping through.
 */
export function computePhysicalFingerprint(design, colorway) {
  if (!design || !colorway) return '00000000';
  const sortedAssignments = Object.entries(colorway.assignments || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join(',');

  const payload = [
    design.id,
    colorway.id,
    `v${colorway.version || 1}`,
    design.type || 'repeat',
    Number(design.widthCm) || 0,
    Number(design.heightCm) || 0,
    `${design.crop?.x || 0},${design.crop?.y || 0},${design.crop?.w || 0},${design.crop?.h || 0}`,
    Number(design.rotationDeg) || 0,
    design.renderMode || 'flat',
    Number(design.weaveStrength ?? 0.35).toFixed(2),
    Number(design.shadowPreserve ?? 0.65).toFixed(2),
    design.pileDir || 'up',
    sortedAssignments
  ].join('|');

  return fnv1aHex(payload);
}

/**
 * Creates a standardized DesignCommercialLink carried by catalog items, swatches, and gallery rolls.
 */
export function createCommercialLink(design, colorway, overrides = {}) {
  const fp = computePhysicalFingerprint(design, colorway);
  const rev = `REV-${colorway?.version || 1}-${fp.slice(0, 4)}`;
  const sku = overrides.sku || `${design?.code || 'DES'}-${colorway?.code || 'CW'}`;
  const unitPricePerM2 = Number.isFinite(Number(overrides.unitPricePerM2))
    ? Number(overrides.unitPricePerM2)
    : Number(design?.unitPricePerM2 ?? 145);
  const pileHeightMm = Number.isFinite(Number(overrides.pileHeightMm))
    ? Number(overrides.pileHeightMm)
    : Number(design?.pileHeightMm ?? 11);
  const material = overrides.material || design?.material || 'بولي بروبيلين هيت ست عالي الكثافة';
  const widthCm = Number(overrides.widthCm ?? design?.widthCm ?? 80);
  const heightCm = Number(overrides.heightCm ?? design?.heightCm ?? 40);

  return {
    designId: design?.id || null,
    colorwayId: colorway?.id || null,
    designCode: design?.code || '-',
    colorwayCode: colorway?.code || '-',
    sku,
    title: overrides.title || `${design?.name || 'تصميم'} — ${colorway?.name || 'توليفة'}`,
    widthCm,
    heightCm,
    revisionId: rev,
    physicalFingerprint: fp,
    unitPricePerM2,
    pileHeightMm,
    material,
    linkedAt: new Date().toISOString()
  };
}

/**
 * Checks whether a catalog swatch or linked commercial object is out-of-sync with the live design.
 */
export function checkCommercialLinkStatus(link, project) {
  if (!link || !link.designId || !link.colorwayId) {
    return { status: 'standalone', label: 'مستقل', stale: false, liveFp: null };
  }
  const design = project?.designs?.find(d => d.id === link.designId);
  if (!design) {
    return { status: 'missing', label: 'التصميم مفقود', stale: true, liveFp: null };
  }
  const colorway = design.colorways?.find(c => c.id === link.colorwayId);
  if (!colorway) {
    return { status: 'missing', label: 'التوليفة مفقودة', stale: true, liveFp: null };
  }
  const liveFp = computePhysicalFingerprint(design, colorway);
  if (link.physicalFingerprint && link.physicalFingerprint !== liveFp) {
    return {
      status: 'stale',
      label: 'تغيّرت البصمة الفيزيائية',
      stale: true,
      liveFp
    };
  }
  return { status: 'synced', label: 'مطابق للمصدر', stale: false, liveFp };
}

/**
 * Builds a compact scannable URL payload encoding commercial specs for catalog QR codes.
 */
export function buildCatalogQrPayload(link, projectName = '') {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const params = new URLSearchParams({
    sku: link.sku || '',
    rev: link.revisionId || '',
    fp: link.physicalFingerprint || '',
    size: `${link.widthCm}x${link.heightCm}cm`,
    price: `${link.unitPricePerM2}SAR/m2`,
    pile: `${link.pileHeightMm}mm`,
    col: projectName.slice(0, 28)
  });
  return `${origin}/#spec?${params.toString()}`;
}
