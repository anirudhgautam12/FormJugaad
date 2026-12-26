import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-base font-extrabold text-slate-900">
                {BRAND_CONFIG.name}
              </span>
            </div>
            <p className="mt-2 text-sm font-medium text-slate-700">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-500">
              Fast, free, and 100% browser-based Indian form &amp; document tools.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Your photo never leaves your device.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Live Tools
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/exam-photo-resizer" className="hover:text-brand-700">
                  Exam Photo Resizer
                </Link>
              </li>
              <li>
                <Link to="/ssc-photo-resizer" className="hover:text-brand-700">
                  SSC Photo Resizer
                </Link>
              </li>
              <li>
                <Link to="/upsc-photo-resizer" className="hover:text-brand-700">
                  UPSC Photo Resizer
                </Link>
              </li>
              <li>
                <Link to="/ibps-photo-resizer" className="hover:text-brand-700">
                  IBPS / Bank Photo Resizer
                </Link>
              </li>
              <li>
                <Link to="/railway-photo-resizer" className="hover:text-brand-700">
                  Railway RRB Photo Resizer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Company &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/about" className="hover:text-brand-700">
                  About
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-brand-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-brand-700">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-700">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center sm:flex sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs font-medium text-slate-600">
            Not affiliated with SSC/UPSC/IBPS/RRB. Always verify specs in official notification.
          </p>
          <p className="mt-2 text-xs text-slate-400 sm:mt-0">
            © {new Date().getFullYear()} {BRAND_CONFIG.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
