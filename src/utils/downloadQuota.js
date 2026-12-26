const STORAGE_KEY_PRO = 'exam_photo_resizer_premium_v1';

export function isProUnlocked() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PRO);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (data.plan === 'lifetime_99') return true;
    if (data.expiresAt && Date.now() < data.expiresAt) return true;
    return false;
  } catch {
    return false;
  }
}

/**
 * Demo placeholder unlock — replace with verified Razorpay payment callback
 * when going live with real payments.
 */
export function activateProPlan(planId) {
  try {
    const payload =
      planId === 'lifetime_99'
        ? { plan: 'lifetime_99', activatedAt: Date.now() }
        : {
            plan: 'onetime_29',
            activatedAt: Date.now(),
            expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
          };
    localStorage.setItem(STORAGE_KEY_PRO, JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }
}
