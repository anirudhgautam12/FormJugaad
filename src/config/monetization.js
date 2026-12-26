/**
 * Central Monetization & Analytics Configuration
 * ------------------------------------------------------------------
 * Replace the placeholder strings below with your live keys when ready.
 * Detailed instructions are also in README.md.
 */

export const MONETIZATION_CONFIG = {
  // Google AdSense (https://www.google.com/adsense/)
  adsense: {
    enabled: false, // Set to true after adding your AdSense script to index.html
    publisherId: 'ca-pub-XXXXXXXXXXXXXXXX',
    slots: {
      sidebarDesktop: '1234567890', // 300x250 / vertical sidebar beside tool
      aboveFooter: '0987654321',    // Horizontal banner above footer
    },
  },

  // Google Analytics 4 (https://analytics.google.com/)
  analytics: {
    measurementId: 'G-XXXXXXXXXX',
  },

  // Razorpay (https://dashboard.razorpay.com/)
  razorpay: {
    keyId: 'rzp_test_XXXXXXXXXXXXXX', // Replace with rzp_live_... in production
    businessName: 'Exam Photo Resizer',
    currency: 'INR',
    plans: [
      {
        id: 'onetime_29',
        label: 'One-Time Pass',
        price: 29,
        amountPaise: 2900,
        badge: 'Best for 1 Exam',
        period: 'one-time',
        description: 'Unlock Premium tools for 30 days on this device.',
        features: [
          'Batch photo & signature downloads (ZIP)',
          'Advanced AI background removal',
          'Completely ad-free workspace',
          'Priority support for new exam formats',
        ],
      },
      {
        id: 'lifetime_99',
        label: 'Lifetime Premium',
        price: 99,
        amountPaise: 9900,
        badge: 'Most Popular',
        period: 'lifetime',
        description: 'Pay once, enjoy Premium for every future exam form.',
        features: [
          'Everything in One-Time Pass',
          'Unlimited batch downloads forever',
          '1-click HD AI background removal',
          'Permanent ad-free experience',
        ],
        recommended: true,
      },
    ],
  },
};
