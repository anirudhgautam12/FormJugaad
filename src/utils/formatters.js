export function formatKB(bytes) {
  if (!bytes || bytes <= 0) return '0.0 KB';
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function buildDownloadFilename(presetShortName, mode) {
  const safePreset = presetShortName || 'exam';
  const safeMode = mode === 'signature' ? 'signature' : 'photo';
  return `${safePreset}-${safeMode}.jpg`;
}

export function formatNumber(n) {
  return Math.round(n).toLocaleString('en-IN');
}
