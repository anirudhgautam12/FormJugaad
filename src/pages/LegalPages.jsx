import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Send, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { usePageMeta } from '../hooks/usePageMeta';

const LAST_UPDATED = 'December 26, 2026';
const CONTACT_EMAIL = 'formjugaad@gmail.com';

function PageShell({ badge, title, children }) {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
            {badge}
          </span>
          <span className="text-xs font-medium text-slate-400">
            Last updated: {LAST_UPDATED}
          </span>
        </div>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {children}
        </div>
      </article>
    </main>
  );
}

export function PrivacyPolicyPage() {
  usePageMeta({
    title: `Privacy Policy | ${BRAND_CONFIG.name}`,
    description: `Privacy Policy for ${BRAND_CONFIG.name}. Photos are processed 100% in your browser and never uploaded or stored.`,
  });

  return (
    <PageShell badge="Privacy Policy" title="Privacy Policy">
      <p>
        At <strong>{BRAND_CONFIG.name}</strong>, your privacy comes first. This
        Privacy Policy explains how we handle information when you use our
        website and browser-based form utilities.
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">
          1. 100% Browser-Based Photo Processing
        </h2>
        <p>
          All image cropping, background adjustments, Name &amp; Date overlays,
          and JPG compression run <strong>100% locally inside your browser</strong>{' '}
          using the HTML5 Canvas API. Your photos and signatures are{' '}
          <strong>never uploaded, transmitted, or stored</strong> on any server.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">
          2. Google Analytics Cookies
        </h2>
        <p>
          We use Google Analytics to understand general website traffic (such as
          page views and device types) so we can improve our tools. Google
          Analytics uses cookies to collect anonymous usage statistics and does
          not access any images you process on your device.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">
          3. Google AdSense Cookies
        </h2>
        <p>
          We use Google AdSense to display advertisements and keep{' '}
          {BRAND_CONFIG.name} free for everyone. Google and its advertising
          partners may use cookies to serve ads based on your prior visits to
          this or other websites.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">
          4. Managing or Disabling Cookies
        </h2>
        <p>
          You can disable or clear cookies at any time through your browser
          settings. Disabling cookies will not stop you from using our Exam
          Photo Resizer or other client-side tools.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">5. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please email us
          at{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-brand-700 underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </PageShell>
  );
}

export function AboutPage() {
  usePageMeta({
    title: `About Us | ${BRAND_CONFIG.name}`,
    description: `Learn about ${BRAND_CONFIG.name} — free, no-signup, no-watermark, privacy-first form tools built for Indian students and job seekers.`,
  });

  return (
    <PageShell badge="About Us" title={`About ${BRAND_CONFIG.name}`}>
      <p>
        <strong>{BRAND_CONFIG.name}</strong> ({BRAND_CONFIG.tagline}) is built
        to help Indian students, government exam aspirants, and job seekers
        prepare form documents quickly without struggling with complicated
        desktop software.
      </p>
      <p>
        Whether you are applying for SSC CGL, UPSC Civil Services, IBPS/Bank
        exams, Railway RRB, NEET, JEE Main, or State PSC forms, portals reject
        applications over tiny mismatches in pixel dimensions or KB limits. Our{' '}
        <Link
          to="/exam-photo-resizer"
          className="font-semibold text-brand-700 underline underline-offset-2"
        >
          Exam Photo Resizer
        </Link>{' '}
        handles those exact specifications in seconds.
      </p>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-900">
        <div className="flex items-center gap-2 font-bold">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          Our Core Promise
        </div>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>100% Free &amp; Unlimited — no daily caps</li>
          <li>No signup or login required</li>
          <li>Zero watermarks on your downloaded files</li>
          <li>Privacy-first — your photo never leaves your device</li>
        </ul>
      </div>

      <p>
        We are actively expanding {BRAND_CONFIG.name} with more everyday Indian
        utilities like Biodata Maker, Wedding Invitation Maker, GST Invoice
        Maker, and Rent Receipt Generator.
      </p>

      <div className="pt-2">
        <Link
          to="/exam-photo-resizer"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-700"
        >
          Try Exam Photo Resizer
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </PageShell>
  );
}

export function ContactPage() {
  usePageMeta({
    title: `Contact Us | ${BRAND_CONFIG.name}`,
    description: `Contact ${BRAND_CONFIG.name} for feedback, new exam preset requests, or support.`,
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${BRAND_CONFIG.name}] Feedback from ${name || 'User'}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <PageShell badge="Contact" title="Contact & Feedback">
      <p>
        Have a suggestion, found a bug, or want us to add a new exam preset?
        Reach out anytime—we usually respond within{' '}
        <strong>24–48 hours</strong>.
      </p>

      <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
        <Mail className="h-4 w-4 shrink-0 text-brand-600" />
        <span>
          Email us directly at{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-bold text-brand-700 underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Priya Verma"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us which exam or tool you need..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700"
        >
          <Send className="h-4 w-4" />
          Send Feedback via Email
        </button>

        {submitted && (
          <p className="text-xs font-medium text-emerald-700">
            Your email app should open now. If it didn&apos;t, please write to{' '}
            {CONTACT_EMAIL}.
          </p>
        )}
      </form>
    </PageShell>
  );
}

export function TermsPage() {
  usePageMeta({
    title: `Terms of Use | ${BRAND_CONFIG.name}`,
    description: `Terms of Use and official exam disclaimer for ${BRAND_CONFIG.name}.`,
  });

  return (
    <PageShell badge="Terms of Use" title="Terms of Use">
      <p>
        By accessing and using <strong>{BRAND_CONFIG.name}</strong>, you agree
        to the following simple terms:
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">
          1. Tools Provided &ldquo;As-Is&rdquo;
        </h2>
        <p>
          All utilities on {BRAND_CONFIG.name} are provided free of charge on an
          &ldquo;as-is&rdquo; basis without warranties of any kind. While we
          carefully maintain exam presets, specifications can change at any time.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">
          2. Verify Official Exam Notifications
        </h2>
        <p>
          You are responsible for verifying the exact photo, signature,
          dimension, and file size (KB) requirements in your official exam
          notification before submitting any application form.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">
          3. No Government Affiliation
        </h2>
        <p>
          {BRAND_CONFIG.name} is an independent utility website and is{' '}
          <strong>
            not affiliated with SSC, UPSC, IBPS, Railway RRB, NTA, or any
            government body
          </strong>
          .
        </p>
      </section>
    </PageShell>
  );
}
