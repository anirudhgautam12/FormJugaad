import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  PenTool,
  Upload,
  RotateCw,
  ZoomIn,
  Download,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Crown,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Type,
  Share2,
} from 'lucide-react';
import {
  EXAM_PRESETS,
  PRESET_LIST,
  BACKGROUND_OPTIONS,
  cmToPx,
} from '../data/presets';
import {
  loadImageFromFile,
  renderCroppedCanvas,
  canvasToJpegBlob,
  findOptimalQuality,
} from '../utils/imageProcessor';
import { buildDownloadFilename, formatKB } from '../utils/formatters';
import CropCanvas from './CropCanvas';
import BeforeAfterPreview from './BeforeAfterPreview';
import AdSlot from './AdSlot';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatIsoToDMY(iso) {
  if (!iso || !iso.includes('-')) return iso || '';
  const [y, m, d] = iso.split('-');
  return `${d}-${m}-${y}`;
}

export default function ResizerTool({
  initialPresetId = 'ssc',
  isPro,
  onOpenPricing,
}) {
  const [mode, setMode] = useState('photo'); // 'photo' | 'signature'
  const [presetId, setPresetId] = useState(initialPresetId);

  useEffect(() => {
    setPresetId(initialPresetId);
  }, [initialPresetId]);

  // Custom dimensions state
  const [customUnit, setCustomUnit] = useState('px'); // 'px' | 'cm'
  const [customWidth, setCustomWidth] = useState('413');
  const [customHeight, setCustomHeight] = useState('531');
  const [customMaxKB, setCustomMaxKB] = useState('50');

  // Uploaded image state
  const [loadedImg, setLoadedImg] = useState(null);
  const [originalUrl, setOriginalUrl] = useState('');
  const [originalMeta, setOriginalMeta] = useState(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [hasDownloaded, setHasDownloaded] = useState(false);

  // Editing controls state
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [background, setBackground] = useState('original');
  const [quality, setQuality] = useState(0.85);
  const [autoFitDone, setAutoFitDone] = useState(false);

  // Optional Name + Date overlay state (Photo mode)
  const [showNameDate, setShowNameDate] = useState(false);
  const [candidateName, setCandidateName] = useState('');
  const [photoDateIso, setPhotoDateIso] = useState(() => getTodayIso());

  // Processed output preview state
  const [outputUrl, setOutputUrl] = useState('');
  const [outputBlob, setOutputBlob] = useState(null);
  const [outputMeta, setOutputMeta] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const fileInputRef = useRef(null);
  const outputUrlRef = useRef('');
  const originalUrlRef = useRef('');

  useEffect(() => {
    return () => {
      if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
      if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current);
    };
  }, []);

  const nameDateOverlay = useMemo(
    () => ({
      enabled: mode === 'photo' && showNameDate,
      name: candidateName,
      dateText: formatIsoToDMY(photoDateIso),
    }),
    [mode, showNameDate, candidateName, photoDateIso]
  );

  // Derive active target specifications
  const activeSpec = useMemo(() => {
    const preset = EXAM_PRESETS[presetId] || EXAM_PRESETS.ssc;
    if (presetId !== 'custom') {
      return {
        ...preset[mode],
        presetLabel: preset.label,
        presetShortName: preset.shortName,
      };
    }

    const wNum = Math.max(20, Number(customWidth) || (mode === 'signature' ? 300 : 413));
    const hNum = Math.max(20, Number(customHeight) || (mode === 'signature' ? 120 : 531));
    const maxKB = Math.max(5, Math.min(2000, Number(customMaxKB) || 50));
    const minKB = 0;

    const widthPx = customUnit === 'cm' ? cmToPx(wNum) : Math.round(wNum);
    const heightPx = customUnit === 'cm' ? cmToPx(hNum) : Math.round(hNum);

    return {
      widthPx: Math.min(2400, Math.max(40, widthPx)),
      heightPx: Math.min(2400, Math.max(40, heightPx)),
      displaySize:
        customUnit === 'cm'
          ? `${wNum} cm × ${hNum} cm`
          : `${Math.round(wNum)} × ${Math.round(hNum)} px`,
      unitNote:
        customUnit === 'cm'
          ? `${Math.min(2400, widthPx)} × ${Math.min(2400, heightPx)} px @ 300 DPI`
          : 'Custom pixel dimensions',
      minKB,
      maxKB,
      format: 'JPG',
      presetLabel: 'Custom',
      presetShortName: 'custom',
    };
  }, [presetId, mode, customUnit, customWidth, customHeight, customMaxKB]);

  useEffect(() => {
    setAutoFitDone(false);
    setOffset({ x: 0, y: 0 });
    setZoom(mode === 'signature' ? 0.92 : 1);
    setBackground('original');
    setHasDownloaded(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetId, mode]);

  const showToast = useCallback((text) => {
    setToastMsg(text);
    window.setTimeout(() => setToastMsg(''), 4000);
  }, []);

  const handleFile = useCallback(
    async (file) => {
      setErrorMsg('');
      if (!file) return;

      if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
        setErrorMsg(
          'Please upload a JPG, PNG, or WebP image file. (Kripya sirf JPG, PNG ya WebP photo upload karein.)'
        );
        return;
      }

      if (file.size > MAX_UPLOAD_BYTES) {
        setErrorMsg(
          'File is too large (max 20 MB). Please pick a smaller image. (Yeh file 20 MB se badi hai, chhoti photo chunein.)'
        );
        return;
      }

      try {
        const { img, objectUrl } = await loadImageFromFile(file);
        if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current);
        originalUrlRef.current = objectUrl;

        setLoadedImg(img);
        setOriginalUrl(objectUrl);
        setOriginalMeta({
          name: file.name,
          size: file.size,
          width: img.naturalWidth,
          height: img.naturalHeight,
          typeLabel: (file.type.split('/')[1] || 'image').toUpperCase(),
        });
        setZoom(mode === 'signature' ? 0.92 : 1);
        setRotation(0);
        setOffset({ x: 0, y: 0 });
        setAutoFitDone(false);
        setHasDownloaded(false);
      } catch {
        setErrorMsg(
          'Could not read this image. It may be corrupted—try another photo. (Photo open nahi ho pa rahi, doosri photo try karein.)'
        );
      }
    },
    [mode]
  );

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  };

  const handleReset = () => {
    if (originalUrlRef.current) {
      URL.revokeObjectURL(originalUrlRef.current);
      originalUrlRef.current = '';
    }
    if (outputUrlRef.current) {
      URL.revokeObjectURL(outputUrlRef.current);
      outputUrlRef.current = '';
    }
    setLoadedImg(null);
    setOriginalUrl('');
    setOriginalMeta(null);
    setOutputUrl('');
    setOutputBlob(null);
    setOutputMeta(null);
    setErrorMsg('');
    setHasDownloaded(false);
    setZoom(1);
    setRotation(0);
    setOffset({ x: 0, y: 0 });
    setBackground('original');
    setAutoFitDone(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Re-render output JPG whenever controls change
  useEffect(() => {
    if (!loadedImg) return;

    let cancelled = false;
    setIsProcessing(true);

    const timer = window.setTimeout(async () => {
      try {
        const canvas = renderCroppedCanvas({
          img: loadedImg,
          outputWidth: activeSpec.widthPx,
          outputHeight: activeSpec.heightPx,
          zoom,
          rotation,
          offsetX: offset.x,
          offsetY: offset.y,
          background,
          mode,
          nameDateOverlay,
        });

        let blob;
        if (!autoFitDone) {
          const result = await findOptimalQuality(canvas, activeSpec.minKB, activeSpec.maxKB);
          if (cancelled) return;
          blob = result.blob;
          setQuality(result.quality);
          setAutoFitDone(true);
        } else {
          blob = await canvasToJpegBlob(canvas, quality);
          if (cancelled) return;
        }

        const url = URL.createObjectURL(blob);
        if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
        outputUrlRef.current = url;

        setOutputBlob(blob);
        setOutputUrl(url);
        setOutputMeta({
          size: blob.size,
          width: activeSpec.widthPx,
          height: activeSpec.heightPx,
        });
      } catch {
        if (!cancelled) {
          setErrorMsg(
            'Something went wrong while resizing. Try lowering zoom or uploading another photo. (Resize karte waqt dikkat aayi, doosri photo try karein.)'
          );
        }
      } finally {
        if (!cancelled) setIsProcessing(false);
      }
    }, 110);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    loadedImg,
    activeSpec.widthPx,
    activeSpec.heightPx,
    activeSpec.minKB,
    activeSpec.maxKB,
    zoom,
    rotation,
    offset.x,
    offset.y,
    background,
    quality,
    autoFitDone,
    mode,
    nameDateOverlay,
  ]);

  const handleAutoCompress = async () => {
    if (!loadedImg) return;
    setIsProcessing(true);
    try {
      const canvas = renderCroppedCanvas({
        img: loadedImg,
        outputWidth: activeSpec.widthPx,
        outputHeight: activeSpec.heightPx,
        zoom,
        rotation,
        offsetX: offset.x,
        offsetY: offset.y,
        background,
        mode,
        nameDateOverlay,
      });
      const result = await findOptimalQuality(canvas, activeSpec.minKB, activeSpec.maxKB);
      setQuality(result.quality);
      const url = URL.createObjectURL(result.blob);
      if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
      outputUrlRef.current = url;
      setOutputBlob(result.blob);
      setOutputUrl(url);
      setOutputMeta({
        size: result.blob.size,
        width: activeSpec.widthPx,
        height: activeSpec.heightPx,
      });
      showToast(`Auto-compressed to ${(result.blob.size / 1024).toFixed(1)} KB!`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!outputBlob) return;

    const filename = buildDownloadFilename(activeSpec.presetShortName, mode);
    const link = document.createElement('a');
    const url = URL.createObjectURL(outputBlob);
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    setHasDownloaded(true);
    showToast(`Downloaded ${filename} (${formatKB(outputBlob.size)}) — 100% Free & No Watermark!`);
  };

  const whatsappShareUrl = useMemo(() => {
    const pageUrl =
      typeof window !== 'undefined' ? window.location.href : 'https://examphotoresizer.in/';
    const msg = `I just resized my ${activeSpec.presetLabel} ${mode} to the exact KB limit in seconds using Exam Photo Resizer (100% free, unlimited & private—your photo never leaves your device): ${pageUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  }, [activeSpec.presetLabel, mode]);

  const sizeKB = outputMeta ? outputMeta.size / 1024 : 0;
  const isWithinLimit =
    sizeKB > 0 && sizeKB >= activeSpec.minKB && sizeKB <= activeSpec.maxKB;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      {/* MAIN TOOL CARD */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {/* Mode Tabs: Photo / Signature */}
        <div
          role="tablist"
          aria-label="Upload mode"
          className="grid grid-cols-2 border-b border-slate-200 bg-slate-50/80 p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'photo'}
            onClick={() => setMode('photo')}
            className={`flex items-center justify-center gap-2 rounded-2xl py-2.5 text-sm font-bold transition ${
              mode === 'photo'
                ? 'bg-white text-brand-700 shadow-sm ring-1 ring-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Camera className="h-4 w-4" />
            Passport Photo
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signature'}
            onClick={() => setMode('signature')}
            className={`flex items-center justify-center gap-2 rounded-2xl py-2.5 text-sm font-bold transition ${
              mode === 'signature'
                ? 'bg-white text-brand-700 shadow-sm ring-1 ring-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PenTool className="h-4 w-4" />
            Signature
          </button>
        </div>

        <div className="p-4 sm:p-6">
          {/* Preset Selector & Live Target Summary */}
          <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr]">
            <div>
              <label
                htmlFor="exam-preset"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Select Exam Preset
              </label>
              <select
                id="exam-preset"
                value={presetId}
                onChange={(e) => setPresetId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
              >
                {PRESET_LIST.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col justify-center rounded-xl border border-brand-100 bg-brand-50/70 px-3.5 py-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                Required {mode === 'signature' ? 'Signature' : 'Photo'} Spec
              </div>
              <div className="mt-0.5 text-sm font-bold text-slate-900">
                {activeSpec.displaySize} ·{' '}
                <span className="text-brand-700">
                  {activeSpec.minKB > 0
                    ? `${activeSpec.minKB}–${activeSpec.maxKB} KB`
                    : `Max ${activeSpec.maxKB} KB`}{' '}
                  JPG
                </span>
              </div>
              <div className="text-[11px] text-slate-600">{activeSpec.unitNote}</div>
            </div>
          </div>

          {/* Custom Size Controls */}
          {presetId === 'custom' && (
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Custom Size Settings
                </span>
                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => {
                      setCustomUnit('px');
                      setCustomWidth('413');
                      setCustomHeight('531');
                    }}
                    className={`rounded-md px-2.5 py-1 transition ${
                      customUnit === 'px'
                        ? 'bg-brand-600 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Pixels (px)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomUnit('cm');
                      setCustomWidth('3.5');
                      setCustomHeight('4.5');
                    }}
                    className={`rounded-md px-2.5 py-1 transition ${
                      customUnit === 'cm'
                        ? 'bg-brand-600 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Centimetres (cm)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Width ({customUnit})
                  </label>
                  <input
                    type="number"
                    min="1"
                    step={customUnit === 'cm' ? '0.1' : '1'}
                    value={customWidth}
                    onChange={(e) => setCustomWidth(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Height ({customUnit})
                  </label>
                  <input
                    type="number"
                    min="1"
                    step={customUnit === 'cm' ? '0.1' : '1'}
                    value={customHeight}
                    onChange={(e) => setCustomHeight(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:px-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Max KB
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="2000"
                    value={customMaxKB}
                    onChange={(e) => setCustomMaxKB(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:px-3"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Friendly Error Banner */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Upload Dropzone OR Interactive Editor */}
          {!loadedImg ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className={`mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-11 text-center transition sm:py-14 ${
                isDraggingFile
                  ? 'border-brand-500 bg-brand-50/70'
                  : 'border-slate-300 bg-slate-50/70 hover:border-brand-400 hover:bg-brand-50/30'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-md">
                <Upload className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-base font-bold text-slate-900 sm:text-lg">
                {mode === 'signature'
                  ? 'Upload your scanned signature'
                  : 'Upload your passport photo'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Drag &amp; drop here, or{' '}
                <span className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
                  browse from device
                </span>
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Supports JPG, PNG, WebP · Free &amp; Unlimited · No Watermark
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                <ShieldCheck className="h-3.5 w-3.5" />
                Your photo never leaves your device.
              </p>
            </div>
          ) : (
            <div className="mt-5">
              {/* Original File Info Strip */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-700">
                  <span className="max-w-[160px] truncate font-bold text-slate-900 sm:max-w-[260px]">
                    {originalMeta.name}
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 font-semibold ring-1 ring-slate-200">
                    {originalMeta.width} × {originalMeta.height} px
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 font-semibold ring-1 ring-slate-200">
                    {formatKB(originalMeta.size)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-100"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Remove image"
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-rose-600 ring-1 ring-slate-200 transition hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Editor Workspace */}
              <div className="grid gap-5 md:grid-cols-[1.05fr_1fr] md:gap-6">
                {/* Left: Fixed Aspect Cropper */}
                <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-slate-100/70 p-3 sm:p-4">
                  <CropCanvas
                    img={loadedImg}
                    aspectWidth={activeSpec.widthPx}
                    aspectHeight={activeSpec.heightPx}
                    zoom={zoom}
                    rotation={rotation}
                    offsetX={offset.x}
                    offsetY={offset.y}
                    background={background}
                    mode={mode}
                    nameDateOverlay={nameDateOverlay}
                    onOffsetChange={setOffset}
                  />
                </div>

                {/* Right: Controls */}
                <div className="flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    {/* Zoom Slider */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-700">
                        <span className="flex items-center gap-1.5">
                          <ZoomIn className="h-3.5 w-3.5 text-brand-600" />
                          Zoom
                        </span>
                        <span className="tabular-nums text-slate-500">
                          {Math.round(zoom * 100)}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={mode === 'signature' ? '0.5' : '0.8'}
                        max="3"
                        step="0.02"
                        value={zoom}
                        onChange={(e) => setZoom(parseFloat(e.target.value))}
                        className="studio-slider"
                      />
                    </div>

                    {/* Rotate & Reset buttons */}
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setRotation((r) => (r + 90) % 360)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                        Rotate 90°
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setZoom(mode === 'signature' ? 0.92 : 1);
                          setOffset({ x: 0, y: 0 });
                          setRotation(0);
                        }}
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Reset
                      </button>
                    </div>

                    {/* Background Options (Flood-Fill for Photo, Paper Cleanup for Signature) */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-700">
                        <span>Background</span>
                        {background !== 'original' && (
                          <span className="text-[11px] font-medium text-emerald-700">
                            {mode === 'signature' ? 'Paper cleaned' : 'Edge-matched fill'}
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {BACKGROUND_OPTIONS.map((opt) => {
                          const active = background === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setBackground(opt.id)}
                              className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                                active
                                  ? 'border-brand-600 bg-brand-50 text-brand-800 ring-1 ring-brand-200'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                              }`}
                            >
                              {opt.swatch ? (
                                <span
                                  className="h-3.5 w-3.5 shrink-0 rounded-full border border-slate-300"
                                  style={{ backgroundColor: opt.swatch }}
                                />
                              ) : (
                                <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-dashed border-slate-400" />
                              )}
                              <span className="truncate">{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-500">
                        White/Light Blue works best only on plain wall photos.
                      </p>
                    </div>

                    {/* Optional Name + Date Strip Toggle (Photo Mode Only) */}
                    {mode === 'photo' && (
                      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
                        <label className="flex cursor-pointer items-center justify-between gap-3">
                          <span className="flex items-center gap-2 text-xs font-bold text-slate-800">
                            <Type className="h-3.5 w-3.5 text-brand-600" />
                            Add Name &amp; Date on Photo
                          </span>
                          <input
                            type="checkbox"
                            checked={showNameDate}
                            onChange={(e) => setShowNameDate(e.target.checked)}
                            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                          />
                        </label>

                        {showNameDate && (
                          <div className="mt-3 grid gap-2 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                Name (optional)
                              </label>
                              <input
                                type="text"
                                placeholder="e.g. RAHUL SHARMA"
                                value={candidateName}
                                onChange={(e) => setCandidateName(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold uppercase focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                Date of Photo (DOP)
                              </label>
                              <input
                                type="date"
                                value={photoDateIso}
                                onChange={(e) => setPhotoDateIso(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Compression Slider */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                      <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-bold text-slate-700">
                        <span>JPG Compression Quality</span>
                        <span className="tabular-nums text-brand-700">
                          {Math.round(quality * 100)}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.01"
                        value={quality}
                        onChange={(e) => {
                          setAutoFitDone(true);
                          setQuality(parseFloat(e.target.value));
                        }}
                        className="studio-slider"
                      />

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-semibold">
                          {isWithinLimit ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700">
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                              {outputMeta ? formatKB(outputMeta.size) : '...'} (Perfect!)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-700">
                              <AlertTriangle className="h-4 w-4 text-rose-600" />
                              {outputMeta ? formatKB(outputMeta.size) : '...'} (Target {activeSpec.minKB}–{activeSpec.maxKB} KB)
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={handleAutoCompress}
                          className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-50"
                        >
                          <Sparkles className="h-3 w-3" />
                          Auto Fit KB
                        </button>
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-500">
                        White/Light Blue works best only on plain wall photos.
                      </p>
                    </div>
                  </div>

                  {/* Download & WhatsApp Share */}
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={handleDownload}
                      disabled={isProcessing || !outputBlob}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Download className="h-4 w-4" />
                      Download {buildDownloadFilename(activeSpec.presetShortName, mode)}
                    </button>

                    {hasDownloaded && (
                      <a
                        href={whatsappShareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1FB858] sm:text-sm"
                      >
                        <Share2 className="h-4 w-4" />
                        Share on WhatsApp
                      </a>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-emerald-700">
                        Free · Unlimited · No Watermark
                      </span>
                      {!isPro && (
                        <button
                          type="button"
                          onClick={onOpenPricing}
                          className="inline-flex items-center gap-1 font-bold text-amber-700 underline decoration-amber-300 underline-offset-2 hover:text-amber-800"
                        >
                          <Crown className="h-3.5 w-3.5" />
                          Go Premium
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Before / After Side-by-Side Comparison */}
              <BeforeAfterPreview
                originalUrl={originalUrl}
                originalMeta={originalMeta}
                outputUrl={outputUrl}
                outputMeta={outputMeta}
                minKB={activeSpec.minKB}
                maxKB={activeSpec.maxKB}
                mode={mode}
              />
            </div>
          )}

          {/* Success Toast */}
          {toastMsg && (
            <div
              role="status"
              className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              {toastMsg}
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP SIDEBAR AD SLOT (Blank space when disabled) */}
      <div className="hidden lg:flex lg:flex-col lg:gap-4">
        <AdSlot variant="sidebar" isPro={isPro} className="sticky top-24" />
      </div>
    </div>
  );
}
