import { Link, NavLink } from 'react-router-dom';
import { Sparkles, ShieldCheck, Crown } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const NAV_LINKS = [
  { to: '/exam-photo-resizer', label: 'Photo Resizer' },
  { to: '/ssc-photo-resizer', label: 'SSC' },
  { to: '/upsc-photo-resizer', label: 'UPSC' },
  { to: '/ibps-photo-resizer', label: 'IBPS' },
  { to: '/railway-photo-resizer', label: 'Railway' },
];

export default function Header({ isPro, onOpenPricing }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-slate-900 transition hover:opacity-90"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight sm:text-base">
              {BRAND_CONFIG.name}
            </span>
            <span className="hidden items-center gap-1 text-[11px] font-medium text-emerald-700 sm:flex">
              <ShieldCheck className="h-3 w-3" />
              100% Private · Browser Only
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isPro ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
              <Crown className="h-3.5 w-3.5" />
              Pro Active
            </span>
          ) : (
            <button
              type="button"
              onClick={onOpenPricing}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200 transition hover:bg-amber-100 sm:text-sm"
            >
              <Crown className="h-3.5 w-3.5 text-amber-600" />
              <span>Go Premium</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile horizontal quick links */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
              isActive
                ? 'bg-brand-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`
          }
        >
          All Tools
        </NavLink>
        {NAV_LINKS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                isActive
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
