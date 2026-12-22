/**
 * Safe offline QR Code SVG/DataURL helper powered by qrcode-generator.
 */
import { qrcode } from '/vendor/qrcode.mjs';

export function makeQrSvg(text, opts = {}) {
  try {
    const safeText = String(text || 'ROKA').slice(0, 480);
    const qr = qrcode(0, opts.ecc || 'M');
    qr.addData(safeText, 'Byte');
    qr.make();
    return qr.createSvgTag({
      cellSize: opts.cellSize || 3,
      margin: opts.margin ?? 2,
      scalable: true
    });
  } catch {
    return '';
  }
}

export function makeQrDataUrl(text, opts = {}) {
  try {
    const safeText = String(text || 'ROKA').slice(0, 480);
    const qr = qrcode(0, opts.ecc || 'M');
    qr.addData(safeText, 'Byte');
    qr.make();
    return qr.createDataURL(opts.cellSize || 4, opts.margin ?? 2);
  } catch {
    return '';
  }
}
