import { useEffect, useRef, useState } from 'react';
import { Move } from 'lucide-react';
import {
  applyFloodFillBackground,
  applySignaturePaperCleanup,
  drawNameDateOverlay,
} from '../utils/imageProcessor';

/**
 * Interactive fixed-aspect crop viewport using HTML5 Pointer Events
 * (works seamlessly with mouse drag & mobile touch drag).
 */
export default function CropCanvas({
  img,
  aspectWidth,
  aspectHeight,
  zoom,
  rotation,
  offsetX,
  offsetY,
  background,
  mode,
  nameDateOverlay,
  onOffsetChange,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const dragRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const safeRatio = aspectHeight > 0 ? aspectWidth / aspectHeight : 1;

  const handlePointerDown = (e) => {
    if (!img || !containerRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = containerRef.current.getBoundingClientRect();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialOffsetX: offsetX,
      initialOffsetY: offsetY,
      width: rect.width,
      height: rect.height,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current || !img) return;
    const { startX, startY, initialOffsetX, initialOffsetY, width, height } = dragRef.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    const nextX = Math.max(-1, Math.min(1, initialOffsetX + dx / Math.max(70, width * 0.45)));
    const nextY = Math.max(-1, Math.min(1, initialOffsetY + dy / Math.max(70, height * 0.45)));
    onOffsetChange({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setIsDragging(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;

    // Preview canvas sized cleanly for smooth 60fps flood-fill & touch pan
    const maxPreviewDim = 420;
    let cw;
    let ch;
    if (safeRatio >= 1) {
      cw = maxPreviewDim;
      ch = Math.max(96, Math.round(maxPreviewDim / safeRatio));
    } else {
      ch = maxPreviewDim;
      cw = Math.max(96, Math.round(maxPreviewDim * safeRatio));
    }

    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = background === 'lightblue' ? '#D6ECFF' : '#FFFFFF';
    ctx.fillRect(0, 0, cw, ch);

    const normalizedRot = ((rotation % 360) + 360) % 360;
    const isSwapped = normalizedRot === 90 || normalizedRot === 270;
    const srcW = isSwapped ? img.naturalHeight : img.naturalWidth;
    const srcH = isSwapped ? img.naturalWidth : img.naturalHeight;

    const coverScale = Math.max(cw / srcW, ch / srcH);
    const drawScale = coverScale * zoom;

    const drawW = srcW * drawScale;
    const drawH = srcH * drawScale;

    const overflowX = Math.max(0, (drawW - cw) / 2);
    const overflowY = Math.max(0, (drawH - ch) / 2);
    const maxShiftX = overflowX > 0 ? overflowX : (cw - drawW) / 2;
    const maxShiftY = overflowY > 0 ? overflowY : (ch - drawH) / 2;

    const centerX = cw / 2 + offsetX * maxShiftX;
    const centerY = ch / 2 + offsetY * maxShiftY;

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

    // Live background replacement preview
    if (background === 'white' || background === 'lightblue') {
      const targetRGB = background === 'white' ? [255, 255, 255] : [214, 236, 255];
      try {
        if (mode === 'signature') {
          applySignaturePaperCleanup(ctx, cw, ch, targetRGB);
        } else {
          applyFloodFillBackground(ctx, cw, ch, targetRGB, 26);
        }
      } catch {
        // Ignore
      }
    }

    // Live Name & Date strip preview
    if (mode === 'photo' && nameDateOverlay?.enabled) {
      drawNameDateOverlay(ctx, cw, ch, nameDateOverlay);
    }
  }, [img, safeRatio, zoom, rotation, offsetX, offsetY, background, mode, nameDateOverlay]);

  return (
    <div className="flex w-full flex-col items-center">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          aspectRatio: `${aspectWidth} / ${aspectHeight}`,
          width: safeRatio >= 1 ? '100%' : 'auto',
          height: safeRatio >= 1 ? 'auto' : 'min(300px, 70vw)',
          maxWidth: '100%',
          maxHeight: mode === 'signature' ? '200px' : '320px',
        }}
        className={`bg-checker relative touch-none select-none overflow-hidden rounded-xl border-2 shadow-inner transition ${
          isDragging
            ? 'cursor-grabbing border-brand-500 ring-4 ring-brand-100'
            : 'cursor-grab border-brand-400/80'
        }`}
      >
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* Subtle rule-of-thirds crop guide */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
        >
          <div className="border-b border-r border-white/35" />
          <div className="border-b border-r border-white/35" />
          <div className="border-b border-white/35" />
          <div className="border-b border-r border-white/35" />
          <div className="border-b border-r border-white/35" />
          <div className="border-b border-white/35" />
          <div className="border-r border-white/35" />
          <div className="border-r border-white/35" />
          <div />
        </div>
      </div>

      <p className="mt-2.5 flex items-center gap-1.5 text-center text-xs text-slate-500">
        <Move className="h-3.5 w-3.5 shrink-0" />
        Touch or drag image to position inside frame
      </p>
    </div>
  );
}
