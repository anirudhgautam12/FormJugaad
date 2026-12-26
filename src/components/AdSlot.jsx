import { useEffect } from 'react';
import { MONETIZATION_CONFIG } from '../config/monetization';

/**
 * Google AdSense Slot
 * --------------------------------------------------------------
 * When `enabled` is false (default), renders clean blank space only
 * (no visible placeholder text or borders).
 * When `enabled` is true and the AdSense script is added to index.html,
 * renders the live responsive <ins> unit.
 */
export default function AdSlot({ variant = 'banner', className = '', isPro = false }) {
  const { enabled, publisherId, slots } = MONETIZATION_CONFIG.adsense;
  const slotId = variant === 'sidebar' ? slots.sidebarDesktop : slots.aboveFooter;

  useEffect(() => {
    if (!enabled || isPro) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense push errors before script loads
    }
  }, [enabled, isPro]);

  // Ad-free for Premium users
  if (isPro) return null;

  if (!enabled) {
    return (
      <div
        aria-hidden="true"
        className={
          variant === 'sidebar'
            ? `min-h-[250px] w-full ${className}`
            : `min-h-[90px] w-full ${className}`
        }
      />
    );
  }

  return (
    <div className={`overflow-hidden rounded-xl border border-slate-200 bg-white ${className}`}>
      <div className="border-b border-slate-100 bg-slate-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        Advertisement
      </div>
      <ins
        className="adsbygoogle block"
        style={{ display: 'block', minHeight: variant === 'sidebar' ? '250px' : '90px' }}
        data-ad-client={publisherId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
