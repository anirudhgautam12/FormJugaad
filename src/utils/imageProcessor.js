/**
 * Client-side Canvas image processor (100% browser-only, zero uploads).
 * Features:
 * - Fixed-aspect crop, pan, zoom, and 90-degree rotation
 * - Border-seeded flood-fill background replacement (White / Light Blue)
 *   for photos, and paper-cleanup contrast lift for signatures
 * - Optional Name + Date of Photo (DOP) white caption strip (SSC / Bank forms)
 * - Automatic binary-search JPG compression targeting [minKB, maxKB]
 */

export function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, objectUrl });
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode image file.'));
    };
    img.src = objectUrl;
  });
}

export function canvasToJpegBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Canvas export failed'));
          return;
        }
        resolve(blob);
      },
      'image/jpeg',
      Math.max(0.05, Math.min(1, quality))
    );
  });
}

function medianChannel(values) {
  if (!values.length) return 245;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

/**
 * Replaces the connected outer background (seeded from top, upper-left, and
 * upper-right border pixels) using BFS flood-fill + feathered edge blending.
 * Leaves interior highlights (teeth, eyes, white shirt collar) untouched.
 */
export function applyFloodFillBackground(ctx, width, height, targetRGB, tolerance = 26) {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const total = width * height;

  // 1. Sample top edge & upper sides (top 45%) to estimate background color
  const rs = [];
  const gs = [];
  const bs = [];
  const sampleStep = Math.max(1, Math.floor(width / 24));

  for (let x = 0; x < width; x += sampleStep) {
    const i = x * 4;
    rs.push(data[i]);
    gs.push(data[i + 1]);
    bs.push(data[i + 2]);
  }
  const sideMaxY = Math.floor(height * 0.45);
  const sideStep = Math.max(1, Math.floor(sideMaxY / 12));
  for (let y = 0; y < sideMaxY; y += sideStep) {
    const li = y * width * 4;
    const ri = (y * width + (width - 1)) * 4;
    rs.push(data[li], data[ri]);
    gs.push(data[li + 1], data[ri + 1]);
    bs.push(data[li + 2], data[ri + 2]);
  }

  const bgR = medianChannel(rs);
  const bgG = medianChannel(gs);
  const bgB = medianChannel(bs);

  const tolSq = tolerance * tolerance;
  const softTolSq = (tolerance + 10) * (tolerance + 10);

  const colorDistSq = (idx) => {
    const dr = data[idx] - bgR;
    const dg = data[idx + 1] - bgG;
    const db = data[idx + 2] - bgB;
    // Slight perceptual weighting
    return dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11;
  };

  // Conservative thresholds: if unsure, leave pixel unchanged
  const strictThresh = tolSq * 0.25;
  const featherThresh = softTolSq * 0.3;

  // 2. Flood-fill BFS from top edge, left edge, and right edge
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const tryPush = (x, y) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const p = y * width + x;
    if (visited[p]) return;
    visited[p] = 1;
    const d = colorDistSq(p * 4);
    if (d <= strictThresh) {
      isBg[p] = 2; // solid background
      queue[tail++] = p;
    } else if (d <= featherThresh) {
      isBg[p] = 1; // soft boundary candidate (do not expand aggressively)
    }
  };

  for (let x = 0; x < width; x++) {
    tryPush(x, 0);
  }
  const expandSideY = Math.floor(height * 0.85);
  for (let y = 0; y < expandSideY; y++) {
    tryPush(0, y);
    tryPush(width - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % width;
    const y = (p - x) / width;
    tryPush(x + 1, y);
    tryPush(x - 1, y);
    tryPush(x, y + 1);
    tryPush(x, y - 1);
  }

  // 3. Apply target RGB with smooth edge feathering
  const [tr, tg, tb] = targetRGB;
  for (let p = 0; p < total; p++) {
    const state = isBg[p];
    if (state === 0) continue;
    const idx = p * 4;
    if (state === 2) {
      data[idx] = tr;
      data[idx + 1] = tg;
      data[idx + 2] = tb;
    } else {
      // Soft feather blend (55% target color)
      const alpha = 0.55;
      data[idx] = Math.round(data[idx] * (1 - alpha) + tr * alpha);
      data[idx + 1] = Math.round(data[idx + 1] * (1 - alpha) + tg * alpha);
      data[idx + 2] = Math.round(data[idx + 2] * (1 - alpha) + tb * alpha);
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

/**
 * Cleans paper background behind a scanned signature while preserving dark ink.
 */
export function applySignaturePaperCleanup(ctx, width, height, targetRGB) {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const [tr, tg, tb] = targetRGB;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const sat = Math.max(r, g, b) - Math.min(r, g, b);

    // Bright or slightly shadowed neutral paper -> fill cleanly with target color
    if (lum > 165 && sat < 45) {
      data[i] = tr;
      data[i + 1] = tg;
      data[i + 2] = tb;
    } else if (lum > 130 && sat < 35) {
      const blend = (lum - 130) / 35;
      data[i] = Math.round(r * (1 - blend) + tr * blend);
      data[i + 1] = Math.round(g * (1 - blend) + tg * blend);
      data[i + 2] = Math.round(b * (1 - blend) + tb * blend);
    } else {
      // Deepen ink strokes slightly for crispness
      data[i] = Math.max(0, Math.round(r * 0.82));
      data[i + 1] = Math.max(0, Math.round(g * 0.82));
      data[i + 2] = Math.max(0, Math.round(b * 0.82));
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

/**
 * Draws a crisp white bottom strip with centered bold Name and DOP date
 * (commonly required on SSC / Bank / State PSC passport photos).
 */
export function drawNameDateOverlay(ctx, width, height, { name, dateText }) {
  const cleanName = (name || '').trim().toUpperCase();
  const cleanDate = (dateText || '').trim();
  if (!cleanName && !cleanDate) return;

  const lines = [];
  if (cleanName) lines.push(cleanName);
  if (cleanDate) lines.push(`DOP: ${cleanDate}`);

  const stripHeight = Math.round(height * (lines.length === 2 ? 0.175 : 0.115));
  const yStart = height - stripHeight;

  // Solid white box with crisp top hairline border
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, yStart, width, stripHeight);
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(0, yStart, width, Math.max(1, Math.round(height * 0.004)));

  ctx.fillStyle = '#0F172A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const maxTextWidth = width * 0.9;

  if (lines.length === 2) {
    // Line 1: Name
    let nameFontSize = Math.max(9, Math.round(stripHeight * 0.34));
    ctx.font = `700 ${nameFontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
    while (ctx.measureText(lines[0]).width > maxTextWidth && nameFontSize > 7) {
      nameFontSize -= 1;
      ctx.font = `700 ${nameFontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
    }
    ctx.fillText(lines[0], width / 2, yStart + stripHeight * 0.35);

    // Line 2: Date
    let dateFontSize = Math.max(8, Math.round(stripHeight * 0.28));
    ctx.font = `600 ${dateFontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
    while (ctx.measureText(lines[1]).width > maxTextWidth && dateFontSize > 7) {
      dateFontSize -= 1;
      ctx.font = `600 ${dateFontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
    }
    ctx.fillText(lines[1], width / 2, yStart + stripHeight * 0.72);
  } else {
    let singleFontSize = Math.max(9, Math.round(stripHeight * 0.46));
    ctx.font = `700 ${singleFontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
    while (ctx.measureText(lines[0]).width > maxTextWidth && singleFontSize > 7) {
      singleFontSize -= 1;
      ctx.font = `700 ${singleFontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
    }
    ctx.fillText(lines[0], width / 2, yStart + stripHeight * 0.52);
  }

  ctx.restore();
}

export function renderCroppedCanvas({
  img,
  outputWidth,
  outputHeight,
  zoom = 1,
  rotation = 0,
  offsetX = 0,
  offsetY = 0,
  background = 'original', // 'original' | 'white' | 'lightblue'
  mode = 'photo',
  nameDateOverlay = null, // { enabled, name, dateText }
}) {
  const canvas = document.createElement('canvas');
  canvas.width = outputWidth;
  canvas.height = outputHeight;
  const ctx = canvas.getContext('2d');

  // 1. Base fill (JPG has no transparency)
  if (background === 'lightblue') {
    ctx.fillStyle = '#D6ECFF';
  } else {
    ctx.fillStyle = '#FFFFFF';
  }
  ctx.fillRect(0, 0, outputWidth, outputHeight);

  // 2. Rotated source bounds
  const normalizedRot = ((rotation % 360) + 360) % 360;
  const isSwapped = normalizedRot === 90 || normalizedRot === 270;
  const srcW = isSwapped ? img.naturalHeight : img.naturalWidth;
  const srcH = isSwapped ? img.naturalWidth : img.naturalHeight;

  const coverScale = Math.max(outputWidth / srcW, outputHeight / srcH);
  const drawScale = coverScale * zoom;

  const drawW = srcW * drawScale;
  const drawH = srcH * drawScale;

  const overflowX = Math.max(0, (drawW - outputWidth) / 2);
  const overflowY = Math.max(0, (drawH - outputHeight) / 2);
  const maxShiftX = overflowX > 0 ? overflowX : (outputWidth - drawW) / 2;
  const maxShiftY = overflowY > 0 ? overflowY : (outputHeight - drawH) / 2;

  const centerX = outputWidth / 2 + offsetX * maxShiftX;
  const centerY = outputHeight / 2 + offsetY * maxShiftY;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate((normalizedRot * Math.PI) / 180);
  ctx.drawImage(
    img,
    (-img.naturalWidth * drawScale) / 2,
    (-img.naturalHeight * drawScale) / 2,
    img.naturalWidth * drawScale,
    img.naturalHeight * drawScale
  );
  ctx.restore();

  // 3. Background replacement
  if (background === 'white' || background === 'lightblue') {
    const targetRGB = background === 'white' ? [255, 255, 255] : [214, 236, 255];
    try {
      if (mode === 'signature') {
        applySignaturePaperCleanup(ctx, outputWidth, outputHeight, targetRGB);
      } else {
        applyFloodFillBackground(ctx, outputWidth, outputHeight, targetRGB, 26);
      }
    } catch {
      // Safe fallback if canvas readback is blocked
    }
  }

  // 4. Optional Name + Date overlay at bottom of photo
  if (mode === 'photo' && nameDateOverlay?.enabled) {
    drawNameDateOverlay(ctx, outputWidth, outputHeight, nameDateOverlay);
  }

  return canvas;
}

/**
 * Automatically finds the best JPG quality (0.10 .. 1.0) that lands inside
 * [minKB, maxKB].
 */
export async function findOptimalQuality(canvas, minKB, maxKB) {
  const maxBytes = maxKB * 1024;
  const minBytes = Math.max(0, minKB * 1024);
  const targetBytes = minBytes + (maxBytes - minBytes) * 0.6;

  const highBlob = await canvasToJpegBlob(canvas, 0.95);
  if (highBlob.size <= maxBytes && highBlob.size >= minBytes) {
    return { quality: 0.92, blob: await canvasToJpegBlob(canvas, 0.92) };
  }
  if (highBlob.size < minBytes) {
    const maxBlob = await canvasToJpegBlob(canvas, 1.0);
    return { quality: 1.0, blob: maxBlob };
  }

  let low = 0.08;
  let high = 0.95;
  let bestQuality = 0.7;
  let bestBlob = highBlob;

  for (let i = 0; i < 9; i++) {
    const mid = (low + high) / 2;
    const blob = await canvasToJpegBlob(canvas, mid);
    if (blob.size > maxBytes) {
      high = mid;
    } else {
      bestQuality = mid;
      bestBlob = blob;
      if (blob.size < targetBytes) {
        low = mid;
      } else {
        low = mid;
      }
    }
  }

  const rounded = Math.round(bestQuality * 100) / 100;
  return {
    quality: Math.max(0.08, Math.min(1, rounded)),
    blob: bestBlob,
  };
}
