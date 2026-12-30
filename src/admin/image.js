/**
 * Fotos en el navegador, antes de subirlas:
 *  - se reducen a 1280 px y se pasan a JPEG (una foto de celular de 4 MB
 *    queda en ~250 KB y la página carga rápido);
 *  - al redibujarlas se pierden los datos EXIF, incluida la ubicación GPS;
 *  - se pueden tapar placas pixelando zonas.
 */

export const MAX_SIDE = 1280;
const QUALITY = 0.8;

export async function fileToCanvas(file) {
  let source;
  try {
    source = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    source = await loadImage(URL.createObjectURL(file));
  }
  return drawScaled(source, MAX_SIDE);
}

export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (/^https?:/.test(url) && !url.startsWith(location.origin)) img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("No se pudo abrir la foto."));
    img.src = url;
  });
}

export function drawScaled(source, max) {
  const w = source.width || source.naturalWidth;
  const h = source.height || source.naturalHeight;
  const scale = Math.min(1, max / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

/** Pixela un rectángulo { x, y, w, h } (en píxeles del canvas) hasta hacerlo ilegible. */
export function pixelate(canvas, { x, y, w, h }) {
  const rx = Math.max(0, Math.round(Math.min(x, x + w)));
  const ry = Math.max(0, Math.round(Math.min(y, y + h)));
  const rw = Math.min(canvas.width - rx, Math.round(Math.abs(w)));
  const rh = Math.min(canvas.height - ry, Math.round(Math.abs(h)));
  if (rw < 2 || rh < 2) return;

  // ~6 bloques a lo largo: ninguna letra de una placa sobrevive.
  const block = Math.max(6, Math.round(Math.max(rw, rh) / 6));
  const sw = Math.max(1, Math.ceil(rw / block));
  const sh = Math.max(1, Math.ceil(rh / block));
  const small = document.createElement("canvas");
  small.width = sw;
  small.height = sh;
  const s = small.getContext("2d");
  s.imageSmoothingEnabled = true;
  s.drawImage(canvas, rx, ry, rw, rh, 0, 0, sw, sh);

  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(small, 0, 0, sw, sh, rx, ry, rw, rh);
  ctx.restore();
}

export async function canvasToBase64(canvas) {
  const blob = await new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("No se pudo preparar la foto."))), "image/jpeg", QUALITY)
  );
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}
