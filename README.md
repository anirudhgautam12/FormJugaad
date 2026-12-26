# Exam Photo Resizer

A fast, mobile-first, **100% browser-based** photo & signature resizer built for Indian government exam applicants (**SSC CGL/CHSL, UPSC, IBPS/Bank, Railway RRB, and State PSC**).

> **Privacy Guarantee:** Every crop, background change, and JPG compression happens inside the user's browser using the HTML5 Canvas API. **Your photo never leaves your device.** No backend, no database, no server uploads.

---

## Features

- **100% Free & Unlimited** — no watermark, no daily download limit, no login
- **Photo & Signature Tabs** with exact presets:
  - **SSC CGL/CHSL:** Photo `3.5 cm × 4.5 cm` (20–50 KB JPG) · Signature `4 cm × 3 cm` (10–20 KB JPG)
  - **UPSC:** Photo `350 × 350 px` (20–300 KB) · Signature `350 × 350 px` (20–300 KB)
  - **IBPS/Bank:** Photo `200 × 230 px` (20–50 KB) · Signature `140 × 60 px` (10–20 KB)
  - **Railway RRB:** Photo `35 × 45 mm` (30–70 KB) · Signature `50 × 20 mm` (30–70 KB)
  - **NEET (UG), JEE Main, GATE, CTET, UP Police, Agniveer**
  - **Custom / State PSC:** Enter custom width, height (`px` or `cm`), and max KB
- **Drag-and-drop & file picker** showing original file dimensions & KB
- **Interactive fixed-aspect Crop Tool** with pan (mouse + mobile touch), zoom slider, and 90° rotate button
- **Background options:** Keep original, White, or Light Blue (border-seeded flood-fill for photos + paper cleanup for signatures)
- **Optional Name + Date (DOP) text overlay** at bottom of photo for SSC/bank forms
- **WhatsApp Share button** after downloading
- **SEO essentials:** Favicon (`public/favicon.svg`), Open Graph & Twitter meta tags, `public/robots.txt`, `public/sitemap.xml`, and Google Analytics 4 placeholder
- **Go Premium UI Placeholder:** Modal (`₹29 one-time` / `₹99 lifetime`) for batch download, AI background removal, and ad-free experience (Razorpay placeholder)

---

## Folder Structure

```text
├── index.html                  # Root HTML & default SEO meta tags
├── package.json                # Dependencies & npm scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS theme & font config
├── postcss.config.js           # PostCSS config
├── vercel.json                 # SPA rewrite rules for Vercel SEO routes
├── README.md
└── src/
    ├── main.jsx                # App entry with BrowserRouter
    ├── index.css               # Tailwind directives + slider/dialog styles
    ├── App.jsx                 # Routes, homepage, SEO exam pages, modal state
    ├── config/
    │   └── monetization.js     # Central AdSense & Razorpay configuration
    ├── data/
    │   ├── presets.js          # Exact exam dimensions, KB ranges & cm/mm→px math
    │   └── seoPages.js         # Meta titles, descriptions, headings, copy & FAQs
    ├── hooks/
    │   └── usePageMeta.js      # Dynamic document.title & meta description updater
    ├── utils/
    │   ├── imageProcessor.js   # Canvas crop, rotate, background, watermark, auto-KB JPG
    │   ├── downloadQuota.js    # localStorage daily 3-download counter & pro unlock
    │   └── formatters.js       # KB formatter & exam filename builder
    └── components/
        ├── Header.jsx          # Sticky navbar with exam links & Go Pro button
        ├── ResizerTool.jsx     # Core interactive Photo/Signature resizer
        ├── CropCanvas.jsx      # Touch/mouse drag-to-pan fixed-aspect cropper
        ├── BeforeAfterPreview.jsx # Side-by-side original vs resized JPG preview
        ├── HowToUse.jsx        # 3-step visual guide
        ├── SizeChartTable.jsx  # Responsive exam photo/signature size chart
        ├── FaqSection.jsx      # Accessible accordion FAQs
        ├── PricingModal.jsx    # Native <dialog> ₹29 / ₹99 Razorpay placeholder
        ├── AdSlot.jsx          # AdSense placeholder / live <ins> renderer
        └── Footer.jsx          # Links + official non-affiliation disclaimer
```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Deploy Free on Vercel

1. Push this project folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import the repository.
3. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

`vercel.json` is already included so direct visits to `/ssc-photo-resizer`, `/upsc-photo-resizer`, `/ibps-photo-resizer`, and `/railway-photo-resizer` work cleanly with zero 404 errors.

---

## Where to Paste Google AdSense & Razorpay Keys Later

### 1. Google AdSense

1. Add your AdSense loader script inside `<head>` of [`index.html`](./index.html):
   ```html
   <script
     async
     src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
     crossorigin="anonymous"
   ></script>
   ```
2. Open [`src/config/monetization.js`](./src/config/monetization.js) and update:
   ```js
   adsense: {
     enabled: true,
     publisherId: 'ca-pub-YOUR_PUBLISHER_ID',
     slots: {
       sidebarDesktop: 'YOUR_SIDEBAR_SLOT_ID',
       aboveFooter: 'YOUR_BANNER_SLOT_ID',
     },
   }
   ```
   `src/components/AdSlot.jsx` automatically switches from the placeholder box to the live `<ins class="adsbygoogle">` ad unit.

### 2. Razorpay Checkout (UPI / Cards / Netbanking)

1. Load Razorpay's checkout script in [`index.html`](./index.html) inside `<head>`:
   ```html
   <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
   ```
2. Open [`src/config/monetization.js`](./src/config/monetization.js) and replace:
   ```js
   razorpay: {
     keyId: 'rzp_live_YOUR_KEY_ID',
     ...
   }
   ```
3. In [`src/components/PricingModal.jsx`](./src/components/PricingModal.jsx), replace the placeholder logic inside `handleRazorpayPlaceholder(plan)` with:
   ```js
   const options = {
     key: MONETIZATION_CONFIG.razorpay.keyId,
     amount: plan.amountPaise,
     currency: 'INR',
     name: MONETIZATION_CONFIG.razorpay.businessName,
     description: plan.label,
     handler: () => {
       onUnlockDemo(plan.id);
       onClose();
     },
   };
   const rzp = new window.Razorpay(options);
   rzp.open();
   ```
   > **Security tip:** For real production payments, create the Razorpay order and verify the `razorpay_signature` on a tiny serverless endpoint (e.g., a Vercel Serverless Function) before unlocking Pro permanently.

---

## Disclaimer

Not affiliated with SSC/UPSC/IBPS/RRB. Always verify specs in official notification.
