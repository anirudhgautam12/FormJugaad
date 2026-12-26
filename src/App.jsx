import { useCallback, useEffect, useState } from 'react';
import { Routes, Route, Link, useLocation, Navigate, useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Zap,
  Smartphone,
  Camera,
  FileText,
  Heart,
  Receipt,
  Home as HomeIcon,
  ArrowRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import ResizerTool from './components/ResizerTool';
import HowToUse from './components/HowToUse';
import SizeChartTable from './components/SizeChartTable';
import FaqSection from './components/FaqSection';
import AdSlot from './components/AdSlot';
import PricingModal from './components/PricingModal';
import { BRAND_CONFIG } from './config/brand';
import { HOME_META, HOME_FAQS, SEO_PAGES } from './data/seoPages';
import { EXAM_PRESETS } from './data/presets';
import { usePageMeta } from './hooks/usePageMeta';
import { isProUnlocked, activateProPlan } from './utils/downloadQuota';

const TOOLS_CATALOG = [
  {
    id: 'exam-photo-resizer',
    title: 'Exam Photo Resizer',
    description:
      'Resize, crop, add Name & Date, and compress photos & signatures for SSC, UPSC, IBPS, RRB, NEET, JEE & more.',
    icon: Camera,
    status: 'live',
    to: '/exam-photo-resizer',
    accent: 'bg-brand-600 text-white',
  },
  {
    id: 'biodata-maker',
    title: 'Biodata Maker',
    description:
      'Create clean marriage & job biodata PDFs in Hindi or English with photo in under 2 minutes.',
    icon: FileText,
    status: 'soon',
    accent: 'bg-slate-200 text-slate-500',
  },
  {
    id: 'wedding-invitation',
    title: 'Wedding Invitation Maker',
    description:
      'Design shareable WhatsApp wedding & engagement invitation cards with custom details.',
    icon: Heart,
    status: 'soon',
    accent: 'bg-slate-200 text-slate-500',
  },
  {
    id: 'gst-invoice-maker',
    title: 'GST Invoice Maker',
    description:
      'Generate instant GST-ready tax invoices with HSN/SAC, CGST/SGST calculation & PDF download.',
    icon: Receipt,
    status: 'soon',
    accent: 'bg-slate-200 text-slate-500',
  },
  {
    id: 'rent-receipt-generator',
    title: 'Rent Receipt Generator',
    description:
      'Create HRA tax-exemption rent receipts for salaried employees in seconds.',
    icon: HomeIcon,
    status: 'soon',
    accent: 'bg-slate-200 text-slate-500',
  },
];

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function MultiToolHomePage({ isPro }) {
  usePageMeta({
    title: `${BRAND_CONFIG.name} — Free Form Tools for India`,
    description: `${BRAND_CONFIG.name}: ${BRAND_CONFIG.tagline} Free tools • No signup • No watermark • Photo never leaves your device.`,
  });

  return (
    <main className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
          <ShieldCheck className="h-3.5 w-3.5" />
          Free tools • No signup • No watermark • Photo never leaves your device
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {BRAND_CONFIG.name}
        </h1>
        <p className="mt-3 text-base font-semibold text-brand-700 sm:text-xl">
          {BRAND_CONFIG.tagline}
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
          Fast, free, and private Indian form &amp; document utilities—no login, no watermark, works on mobile &amp; desktop.
        </p>
      </section>

      {/* Tool Cards Grid */}
      <section aria-label="Available tools" className="mt-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS_CATALOG.map((tool) => {
            const Icon = tool.icon;
            const isLive = tool.status === 'live';

            if (isLive) {
              return (
                <Link
                  key={tool.id}
                  to={tool.to}
                  className="group relative flex flex-col justify-between rounded-3xl border-2 border-brand-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${tool.accent}`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        Live
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-brand-700">
                      {tool.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                    Open Tool
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            }

            return (
              <div
                key={tool.id}
                aria-disabled="true"
                className="flex cursor-not-allowed flex-col justify-between rounded-3xl border border-slate-200 bg-slate-100/75 p-6 opacity-75"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tool.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-600">
                      <Clock className="h-3 w-3" />
                      Coming Soon
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-slate-700">{tool.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-5 text-xs font-semibold text-slate-400">
                  Launching soon on {BRAND_CONFIG.name}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* More Tools Coming Soon Section */}
      <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
          <Sparkles className="h-3.5 w-3.5" />
          Roadmap
        </span>
        <h2 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          More tools coming soon
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
          We&apos;re building fast, zero-login browser tools for everyday Indian paperwork—Biodata Maker,
          Wedding Invitations, GST Invoices, Rent Receipts, and more. Meanwhile, try our{' '}
          <Link to="/exam-photo-resizer" className="font-bold text-brand-700 underline underline-offset-2">
            Exam Photo Resizer
          </Link>{' '}
          free with unlimited exports.
        </p>
      </section>

      <AdSlot variant="banner" isPro={isPro} className="mt-8" />
    </main>
  );
}

function ExamResizerPage(toolProps) {
  usePageMeta({
    title: `${HOME_META.title} | ${BRAND_CONFIG.name}`,
    description: HOME_META.description,
  });
  const [searchParams] = useSearchParams();
  const queryPreset = searchParams.get('preset');
  const initialPresetId =
    queryPreset && EXAM_PRESETS[queryPreset] ? queryPreset : 'ssc';

  return (
    <main className="mx-auto max-w-6xl px-4 pb-6 pt-6 sm:px-6 sm:pt-8">
      {/* Compact Hero */}
      <div className="mb-6 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
          <ShieldCheck className="h-3.5 w-3.5" />
          Your photo never leaves your device.
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Exam Photo &amp; Signature Resizer
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Instantly resize, crop, add Name &amp; Date, and compress photos &amp; signatures for{' '}
          <strong>SSC, UPSC, IBPS, Railway RRB, NEET, JEE Main, GATE, CTET, UP Police &amp; Agniveer</strong>.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Lock className="h-3.5 w-3.5 text-emerald-600" />
            100% Free &amp; Unlimited
          </span>
          <span className="inline-flex items-center gap-1">
            <Zap className="h-3.5 w-3.5 text-amber-500" />
            No Watermark
          </span>
          <span className="inline-flex items-center gap-1">
            <Smartphone className="h-3.5 w-3.5 text-brand-600" />
            Works on Mobile &amp; PC
          </span>
        </div>
      </div>

      {/* Main Tool */}
      <ResizerTool initialPresetId={initialPresetId} {...toolProps} />

      {/* Below-the-fold SEO & Utility sections */}
      <HowToUse />
      <SizeChartTable />
      <FaqSection title="Frequently Asked Questions" items={HOME_FAQS} />

      {/* Ad slot above footer (blank space when disabled) */}
      <AdSlot variant="banner" isPro={toolProps.isPro} className="mt-6" />
    </main>
  );
}

function ExamSeoPage({ page, ...toolProps }) {
  usePageMeta({
    title: `${page.title} | ${BRAND_CONFIG.name}`,
    description: page.description,
  });

  return (
    <main className="mx-auto max-w-6xl px-4 pb-6 pt-6 sm:px-6 sm:pt-8">
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 ring-1 ring-brand-200">
            {page.badge}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Your photo never leaves your device.
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {page.heading}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          {page.subheading}
        </p>
      </div>

      {/* Preselected Tool */}
      <ResizerTool initialPresetId={page.presetId} {...toolProps} />

      {/* Unique SEO Guide (~150 words) */}
      <article className="mx-auto mt-12 max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          About {page.heading} Requirements
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          {page.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>
      </article>

      {/* Exam-specific FAQ */}
      <FaqSection title={`${page.heading} – FAQ`} items={page.faqs} />

      {/* Quick Size Chart for comparison */}
      <SizeChartTable />

      {/* Ad slot above footer (blank space when disabled) */}
      <AdSlot variant="banner" isPro={toolProps.isPro} className="mt-6" />
    </main>
  );
}

export default function App() {
  const [isPro, setIsPro] = useState(() => isProUnlocked());
  const [pricingOpen, setPricingOpen] = useState(false);

  const handleUnlockDemo = useCallback((planId) => {
    activateProPlan(planId);
    setIsPro(isProUnlocked());
  }, []);

  const sharedToolProps = {
    isPro,
    onOpenPricing: () => setPricingOpen(true),
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <ScrollToTop />
      <Header isPro={isPro} onOpenPricing={() => setPricingOpen(true)} />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<MultiToolHomePage isPro={isPro} />} />
          <Route path="/exam-photo-resizer" element={<ExamResizerPage {...sharedToolProps} />} />
          <Route
            path="/ssc-photo-resizer"
            element={<ExamSeoPage page={SEO_PAGES.ssc} {...sharedToolProps} />}
          />
          <Route
            path="/upsc-photo-resizer"
            element={<ExamSeoPage page={SEO_PAGES.upsc} {...sharedToolProps} />}
          />
          <Route
            path="/ibps-photo-resizer"
            element={<ExamSeoPage page={SEO_PAGES.ibps} {...sharedToolProps} />}
          />
          <Route
            path="/railway-photo-resizer"
            element={<ExamSeoPage page={SEO_PAGES.railway} {...sharedToolProps} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer />

      <PricingModal
        open={pricingOpen}
        onClose={() => setPricingOpen(false)}
        onUnlockDemo={handleUnlockDemo}
      />
    </div>
  );
}
