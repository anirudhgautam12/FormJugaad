export const HOME_META = {
  title: 'Exam Photo Resizer – SSC, UPSC, IBPS & Railway Photo/Signature Tool',
  description:
    'Free online Exam Photo Resizer for SSC CGL/CHSL, UPSC, IBPS/Bank, and Railway RRB. Crop, resize, change background, and compress to exact KB limits in your browser. Your photo never leaves your device.',
};

export const HOME_FAQS = [
  {
    q: 'Are my photos or signatures uploaded to any server?',
    a: 'No! Everything happens 100% inside your own browser using the HTML5 Canvas API. Your photo never leaves your device, making it completely safe for sensitive identity documents and exam applications.',
  },
  {
    q: 'Which Indian government & entrance exam sizes are supported?',
    a: 'We include exact one-click presets for SSC CGL/CHSL, UPSC, IBPS/Bank, Railway RRB, NEET (UG), JEE Main, GATE, CTET, UP Police, and Agniveer—plus a Custom mode for State PSC and other exams.',
  },
  {
    q: 'How does the file size (KB) limit check work?',
    a: 'When you pick an exam preset, our compressor automatically searches for the best JPG quality that hits the target KB range. A green tick confirms the output is within the exam limit; a red warning tells you if it is too small or too large so you can adjust the slider easily.',
  },
  {
    q: 'What if my photo is still below the minimum KB (like 20 KB)?',
    a: 'Small images or plain white backgrounds can compress very efficiently below 20 KB. Move the compression slider to the right (higher quality) or slightly zoom in so more detail is preserved.',
  },
  {
    q: 'Is this tool completely free and unlimited?',
    a: 'Yes! No login, no watermark, and no daily download limit—everything is free and unlimited. Optional Premium (₹29 one-time / ₹99 lifetime) is planned for extra features like batch downloads, AI background removal, and an ad-free workspace.',
  },
];

export const SEO_PAGES = {
  ssc: {
    presetId: 'ssc',
    path: '/ssc-photo-resizer',
    title: 'SSC Photo & Signature Resizer (3.5×4.5 cm, 20–50 KB) – Free Online',
    description:
      'Resize your SSC CGL, CHSL, MTS, and GD photo to 3.5cm × 4.5cm (20–50 KB JPG) and signature to 4cm × 3cm (10–20 KB). 100% private—your photo never leaves your device.',
    heading: 'SSC Photo & Signature Resizer',
    subheading: 'Pre-configured for SSC CGL, CHSL, MTS, CPO & GD Constable (20–50 KB Photo, 10–20 KB Signature).',
    badge: 'SSC CGL / CHSL Preset Loaded',
    paragraphs: [
      'Applying for SSC CGL, CHSL, MTS, CPO, or GD Constable requires strict adherence to photo and signature dimensions so your application is not rejected during scrutiny. The Staff Selection Commission asks for a recent colour passport-size photograph measuring 3.5 cm in width by 4.5 cm in height, saved in JPG/JPEG format between 20 KB and 50 KB. Your signature must be signed on white paper in black or blue ink, cropped cleanly to 4 cm × 3 cm, and compressed between 10 KB and 20 KB.',
      'This SSC Photo Resizer automatically locks the exact aspect ratio, converts 3.5 × 4.5 cm cleanly at 300 DPI (413 × 531 pixels), and targets the safe middle of the 20–50 KB range. You can zoom, pan, rotate, or switch the background to plain white or light blue right in your browser. Best of all, no image is ever uploaded anywhere—your photo never leaves your device.',
    ],
    faqs: [
      {
        q: 'What is the exact SSC CGL/CHSL photo size in cm and KB?',
        a: 'SSC requires a JPG photo of 3.5 cm (width) × 4.5 cm (height) with a file size between 20 KB and 50 KB. At 300 DPI that equals 413 × 531 pixels.',
      },
      {
        q: 'What is the SSC signature size requirement?',
        a: 'Your signature should be in JPG format measuring 4 cm (width) × 3 cm (height), with a file size strictly between 10 KB and 20 KB.',
      },
      {
        q: 'Can I wear spectacles or a cap in my SSC photo?',
        a: 'No. Always upload a clear front-facing photo without caps, hats, or dark/tinted glasses. Both ears should be clearly visible on a plain light background.',
      },
      {
        q: 'Will my SSC photo lose clarity after compressing to 20–50 KB?',
        a: 'Our binary-search JPG compressor picks the highest possible quality that still stays inside the 20–50 KB window, keeping your face sharp and clear.',
      },
    ],
  },
  upsc: {
    presetId: 'upsc',
    path: '/upsc-photo-resizer',
    title: 'UPSC Photo & Signature Resizer (350×350 px, 20–300 KB) – Free Online',
    description:
      'Resize your UPSC Civil Services, CDS, NDA, and CAPF photo and signature to 350×350 px (20–300 KB JPG). Private browser-only tool—no upload required.',
    heading: 'UPSC Photo & Signature Resizer',
    subheading: 'Pre-configured for UPSC CSE, NDA, CDS, IES & CAPF (350 × 350 px, 20–300 KB JPG).',
    badge: 'UPSC Preset Loaded',
    paragraphs: [
      'The Union Public Service Commission (UPSC) online application portal enforces strict pixel and file-size rules for both photographs and scanned signatures. For Civil Services (CSE/IAS), CDS, NDA, CAPF, and other UPSC forms, your photograph must be a square JPG image of 350 × 350 pixels with a file size between 20 KB and 300 KB. Likewise, your scanned signature must be 350 × 350 pixels and stay within the 20 KB to 300 KB limit.',
      'Many candidates get form upload errors because their phone camera shoots rectangular 4:3 images over 2 MB. This UPSC Photo Resizer immediately gives you a fixed 1:1 square crop frame, pan and zoom sliders, rotation controls, and optional white or light-blue background fill. Our auto-compressor targets a crisp, high-quality JPG comfortably inside 20–300 KB—and because processing uses the browser Canvas API, your photo never leaves your device.',
    ],
    faqs: [
      {
        q: 'What are the exact UPSC photo pixel dimensions?',
        a: 'UPSC specifies 350 × 350 pixels (square) in JPG format, with file size between 20 KB and 300 KB. Some notifications allow up to 1000×1000 px, so always check your latest official PDF.',
      },
      {
        q: 'How do I resize a wide signature into 350×350 px?',
        a: 'Switch to the Signature tab, upload your signed white paper image, zoom out slightly if needed so the full signature fits inside the square box, and select White background for a clean look.',
      },
      {
        q: 'Does UPSC accept PNG or PDF for photo upload?',
        a: 'No, UPSC strictly requires JPG/JPEG format. This tool automatically exports a standard JPG file named upsc-photo.jpg or upsc-signature.jpg.',
      },
      {
        q: 'Is it safe to resize my UPSC ID/photo here?',
        a: 'Yes. This website has no backend server or database. Everything runs locally inside your mobile or laptop browser.',
      },
    ],
  },
  ibps: {
    presetId: 'ibps',
    path: '/ibps-photo-resizer',
    title: 'IBPS & Bank Photo Resizer (200×230 px, 140×60 px Signature) – Free',
    description:
      'Resize photos to 200×230 px (20–50 KB) and signatures to 140×60 px (10–20 KB) for IBPS PO, Clerk, RRB, and SBI exams. 100% browser-based privacy.',
    heading: 'IBPS & Bank Photo Resizer',
    subheading: 'Pre-configured for IBPS PO, Clerk, SO, RRB & SBI (200 × 230 px Photo, 140 × 60 px Signature).',
    badge: 'IBPS / Bank Preset Loaded',
    paragraphs: [
      'Banking recruitment portals such as IBPS PO, IBPS Clerk, IBPS SO, IBPS RRB, and SBI use very specific, compact image dimensions. Your passport photograph must be exactly 200 × 230 pixels in JPG format with a file size between 20 KB and 50 KB. Your scanned signature must be signed on white paper using black ink and resized to 140 × 60 pixels between 10 KB and 20 KB—never signed in all capital letters.',
      'Getting a sharp 200 × 230 px photo that stays above 20 KB yet below 50 KB is tricky in basic paint apps. This IBPS Photo Resizer automatically crops to the exact 200:230 portrait ratio (or 140:60 strip for signatures) and tunes JPG compression so you hit the green "Within Limit" checkmark in seconds. All processing happens locally inside your browser—your photo never leaves your device.',
    ],
    faqs: [
      {
        q: 'Why is my 200×230 px IBPS photo smaller than 20 KB?',
        a: 'Because 200 × 230 pixels is a small image, aggressive compression can push it under 20 KB. Move the compression slider toward higher quality (90–100%) to bring it comfortably above 20 KB.',
      },
      {
        q: 'What is the IBPS signature size and ink rule?',
        a: 'IBPS requires a 140 × 60 px JPG signature between 10 KB and 20 KB. Sign with a black ink pen on white paper and avoid signing in BLOCK/CAPITAL letters.',
      },
      {
        q: 'Can I use this same preset for SBI PO and SBI Clerk?',
        a: 'Yes! SBI and most Indian public sector bank exams follow the same 200×230 px (20–50 KB) photo and 140×60 px (10–20 KB) signature specifications. Always double-check the latest notification.',
      },
      {
        q: 'Does it work on mobile phones?',
        a: 'Yes. You can pick a photo straight from your phone gallery, pinch-free zoom using the slider, drag to position your face, and download ibps-photo.jpg directly.',
      },
    ],
  },
  railway: {
    presetId: 'railway',
    path: '/railway-photo-resizer',
    title: 'Railway RRB Photo & Signature Resizer (35×45 mm, 30–70 KB) – Free',
    description:
      'Resize your Railway RRB NTPC, Group D, ALP, and JE photo to 35×45 mm (30–70 KB) and signature to 50×20 mm (30–70 KB). Your photo never leaves your device.',
    heading: 'Railway RRB Photo & Signature Resizer',
    subheading: 'Pre-configured for RRB NTPC, Group D, ALP, Technician & JE (35 × 45 mm Photo, 50 × 20 mm Signature).',
    badge: 'Railway RRB Preset Loaded',
    paragraphs: [
      'Railway Recruitment Board (RRB) exams—including NTPC, Group D, ALP, Technician, and JE—check uploaded images strictly before issuing admit cards. RRB requires a clear passport photograph measuring 35 mm × 45 mm (413 × 531 pixels at 300 DPI) in JPG format with a file size between 30 KB and 70 KB. For the scanned signature, the required dimension is 50 mm × 20 mm (591 × 236 pixels at 300 DPI) between 30 KB and 70 KB.',
      'This Railway RRB Photo Resizer sets those exact millimetre dimensions automatically and shows you a live before-and-after preview with exact pixel output and KB size. If your photo background is dark or uneven, use the White or Light Blue background option before compressing to the 30–70 KB target zone. Everything executes privately in your browser using Canvas API—your photo never leaves your device.',
    ],
    faqs: [
      {
        q: 'What is the Railway RRB photo size in mm and pixels?',
        a: 'RRB asks for a 35 mm × 45 mm JPG photograph between 30 KB and 70 KB. At standard 300 DPI printing resolution, that is 413 × 531 pixels.',
      },
      {
        q: 'What is the exact RRB signature size?',
        a: 'The RRB signature must be 50 mm (width) × 20 mm (height) in JPG format, between 30 KB and 70 KB. At 300 DPI this equals 591 × 236 pixels.',
      },
      {
        q: 'What background colour does Railway RRB prefer?',
        a: 'RRB recommends a plain white or very light-coloured background with proper front lighting and no shadows across the face.',
      },
      {
        q: 'Are there any hidden uploads or login steps?',
        a: 'Zero uploads, zero logins. Select your photo, adjust crop and compression, and download railway-rrb-photo.jpg right away.',
      },
    ],
  },
};
