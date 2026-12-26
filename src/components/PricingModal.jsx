import { useEffect, useRef, useState } from 'react';
import { Check, Crown, ShieldCheck, X, Sparkles } from 'lucide-react';
import { MONETIZATION_CONFIG } from '../config/monetization';

export default function PricingModal({ open, onClose, onUnlockDemo }) {
  const dialogRef = useRef(null);
  const [selectedPlan, setSelectedPlan] = useState('lifetime_99');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setNotice('');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleRazorpayPlaceholder = (plan) => {
    // UI Placeholder only — wire live Razorpay Checkout here when ready.
    // See README.md section: "Razorpay Checkout"
    setNotice(
      `Demo mode: Razorpay checkout for ₹${plan.price} (${plan.period}) is a placeholder right now. You can preview Premium locally below.`
    );
  };

  const plans = MONETIZATION_CONFIG.razorpay.plans;
  const activePlan = plans.find((p) => p.id === selectedPlan) || plans[1];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="pricing-modal-title"
      className="m-auto w-[min(94vw,680px)] rounded-3xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
    >
      <div className="relative p-5 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close pricing modal"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
          <Crown className="h-4 w-4 text-amber-500" />
          Go Premium
        </div>

        <h2
          id="pricing-modal-title"
          className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900"
        >
          Power Tools for Exam Applicants
        </h2>

        <p className="mt-1.5 text-sm text-slate-600">
          Single photo &amp; signature resizing is always <strong>100% free and unlimited</strong> with no watermark. Upgrade for batch downloads, AI background removal, and an ad-free workspace.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {plans.map((plan) => {
            const isSelected = selectedPlan === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => {
                  setSelectedPlan(plan.id);
                  setNotice('');
                }}
                className={`relative flex flex-col rounded-2xl border-2 p-5 text-left transition ${
                  isSelected
                    ? 'border-brand-600 bg-brand-50/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 right-4 inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    {plan.badge}
                  </span>
                )}
                {!plan.recommended && (
                  <span className="mb-1 inline-block w-fit rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {plan.badge}
                  </span>
                )}

                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-slate-900">₹{plan.price}</span>
                  <span className="text-sm font-medium text-slate-500">/{plan.period}</span>
                </div>
                <div className="mt-1 text-sm font-bold text-slate-800">{plan.label}</div>
                <p className="mt-1 text-xs text-slate-500">{plan.description}</p>

                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        <div className="mt-6 space-y-3">
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-200 px-5 py-3.5 text-sm font-bold text-slate-500"
          >
            Premium Coming Soon
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            Photos always stay on your device
          </p>
        </div>
      </div>
    </dialog>
  );
}
