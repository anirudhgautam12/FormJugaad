import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PRESET_LIST } from '../data/presets';

export default function SizeChartTable() {
  const rows = PRESET_LIST.filter((p) => p.id !== 'custom');

  return (
    <section id="size-chart" className="scroll-mt-24 py-10">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
            Quick Reference
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Indian Govt Exam Photo &amp; Signature Size Chart
          </h2>
        </div>
        <p className="text-xs text-slate-500">
          Always cross-check latest official exam notification before final submission.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <th className="px-5 py-3.5">Exam</th>
                <th className="px-5 py-3.5">Photo Dimensions</th>
                <th className="px-5 py-3.5">Photo Size (KB)</th>
                <th className="px-5 py-3.5">Signature Dimensions</th>
                <th className="px-5 py-3.5">Signature Size (KB)</th>
                <th className="px-5 py-3.5 text-right">Tool</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((preset) => (
                <tr key={preset.id} className="transition hover:bg-brand-50/40">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-900">{preset.label}</div>
                    <div className="text-xs text-slate-500">{preset.badge}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-medium text-slate-800">{preset.photo.displaySize}</div>
                    <div className="text-xs text-slate-500">{preset.photo.unitNote}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                      {preset.photo.minKB}–{preset.photo.maxKB} KB JPG
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-medium text-slate-800">{preset.signature.displaySize}</div>
                    <div className="text-xs text-slate-500">{preset.signature.unitNote}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                      {preset.signature.minKB}–{preset.signature.maxKB} KB JPG
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      to={preset.route === '/' ? `/exam-photo-resizer?preset=${preset.id}` : preset.route}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-brand-600 hover:text-white"
                    >
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
