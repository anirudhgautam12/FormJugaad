import { Upload, Crop, Download } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: Upload,
    title: 'Choose Exam & Upload',
    description:
      'Select Photo or Signature tab, pick your exam preset (SSC, UPSC, IBPS, RRB, or Custom), and upload your image from phone or laptop.',
  },
  {
    number: '02',
    icon: Crop,
    title: 'Crop, Background & Compress',
    description:
      'Drag to center your face or signature inside the locked aspect box. Adjust zoom, rotate, choose White or Light Blue background, and hit the green KB tick.',
  },
  {
    number: '03',
    icon: Download,
    title: 'Verify & Download JPG',
    description:
      'Check the side-by-side Before/After preview for exact pixel dimensions and file size, then download your ready-to-upload JPG file instantly.',
  },
];

export default function HowToUse() {
  return (
    <section id="how-to-use" className="scroll-mt-24 py-12">
      <div className="mb-8 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
          Simple 3-Step Process
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          How to Resize Your Exam Photo
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
          No software installation, no signup, and no waiting—everything finishes in seconds right inside your browser.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-2xl font-extrabold text-slate-200">{step.number}</span>
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
