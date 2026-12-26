import { CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { formatKB } from '../utils/formatters';

export default function BeforeAfterPreview({
  originalUrl,
  originalMeta,
  outputUrl,
  outputMeta,
  minKB,
  maxKB,
  mode,
}) {
  const sizeKB = outputMeta ? outputMeta.size / 1024 : 0;
  const isTooSmall = sizeKB > 0 && sizeKB < minKB;
  const isTooLarge = sizeKB > maxKB;
  const isWithinLimit = sizeKB > 0 && !isTooSmall && !isTooLarge;

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-slate-900">
          Before / After Live Preview
        </h3>
        {outputMeta && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
              isWithinLimit
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-rose-100 text-rose-800'
            }`}
          >
            {isWithinLimit ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Within Limit ({sizeKB.toFixed(1)} KB)
              </>
            ) : (
              <>
                <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
                {isTooLarge
                  ? `Too Large (${sizeKB.toFixed(1)} KB > ${maxKB} KB)`
                  : `Below Min (${sizeKB.toFixed(1)} KB < ${minKB} KB)`}
              </>
            )}
          </span>
        )}
      </div>

      <div className="grid items-stretch gap-4 sm:grid-cols-[1fr_auto_1fr]">
        {/* Before */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span>Original</span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">
              {formatKB(originalMeta.size)}
            </span>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-hidden rounded-lg bg-slate-100 p-2">
            <img
              src={originalUrl}
              alt="Original uploaded preview"
              className={`rounded object-contain ${
                mode === 'signature' ? 'max-h-28 w-full' : 'max-h-44'
              }`}
            />
          </div>
          <div className="mt-2.5 text-center text-xs text-slate-500">
            {originalMeta.width} × {originalMeta.height} px · {originalMeta.typeLabel}
          </div>
        </div>

        <div className="hidden items-center justify-center sm:flex">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>

        {/* After */}
        <div
          className={`flex flex-col rounded-xl border-2 bg-white p-3 ${
            isWithinLimit ? 'border-emerald-300' : 'border-rose-300'
          }`}
        >
          <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span className={isWithinLimit ? 'text-emerald-700' : 'text-rose-700'}>
              Resized JPG
            </span>
            <span
              className={`rounded px-1.5 py-0.5 font-bold ${
                isWithinLimit
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {outputMeta ? formatKB(outputMeta.size) : '...'}
            </span>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-hidden rounded-lg bg-slate-100 p-2">
            {outputUrl ? (
              <img
                src={outputUrl}
                alt="Resized output preview"
                className={`rounded border border-slate-200 bg-white object-contain shadow-sm ${
                  mode === 'signature' ? 'max-h-28 w-full' : 'max-h-44'
                }`}
              />
            ) : (
              <div className="py-10 text-xs text-slate-400">Processing...</div>
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-center text-xs text-slate-600">
            <span className="font-semibold">
              {outputMeta ? `${outputMeta.width} × ${outputMeta.height} px` : '—'}
            </span>
            <span>·</span>
            <span>Target {minKB}–{maxKB} KB</span>
          </div>
        </div>
      </div>

      {!isWithinLimit && outputMeta && (
        <p className="mt-3 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs leading-relaxed text-rose-800">
          {isTooLarge ? (
            <>
              <strong>Size too big ({sizeKB.toFixed(1)} KB):</strong> Move the compression slider
              to the <strong>left</strong> to reduce file size. <em>(File size thoda zyada hai—slider ko left karke chhota karein.)</em>
            </>
          ) : (
            <>
              <strong>Size below minimum ({sizeKB.toFixed(1)} KB):</strong> Move the compression
              slider to the <strong>right (higher quality)</strong> or zoom in slightly.{' '}
              <em>(File size {minKB} KB se kam hai—slider ko right side le jaayein.)</em>
            </>
          )}
        </p>
      )}
    </div>
  );
}
