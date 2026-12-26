import { ChevronDown } from 'lucide-react';

export default function FaqSection({ title = 'Frequently Asked Questions', items = [] }) {
  return (
    <section id="faq" className="scroll-mt-24 py-10">
      <div className="mb-6 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-600">FAQ</span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h2>
      </div>

      <div className="mx-auto max-w-3xl space-y-3">
        {items.map((item, idx) => (
          <details
            key={idx}
            className="group rounded-2xl border border-slate-200 bg-white shadow-sm transition open:border-brand-200 open:shadow-md"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 sm:text-base">
              <span>{item.q}</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-brand-600" />
            </summary>
            <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
