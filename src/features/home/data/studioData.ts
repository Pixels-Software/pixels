import type {
  ClientPartnerItem,
  FaqItem,
  FounderItem,
  PrincipleItem,
  ServiceItem,
  StatMetric,
  WhyPixelsPillar,
} from "@/types";
import { sanitizeExternalHttpsUrl } from "@/utils/formatters";

// Compact monochrome architectural blur placeholder (16x9 neutral concrete gradient)
export const MONOCHROME_BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAP/xAAeEAACAQQDAQAAAAAAAAAAAAABAgADBAUSESExgf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwClXPrTuaoUu6jlQNDr771J4K8taF6qs7KpQjZxwB9iIH//2Q==";

export const STATS_METRICS: readonly StatMetric[] = [
  {
    id: "stat-projects",
    index: "01",
    numericTarget: 7,
    suffix: "+",
    label: "PROJECTS LAUNCHED",
    sublabel: "WEBSITES, APPS & BRANDS",
  },
  {
    id: "stat-experience",
    index: "02",
    numericTarget: 3,
    suffix: "+",
    label: "YEARS IN BUSINESS",
    sublabel: "DESIGN & DEVELOPMENT TEAM",
  },
  {
    id: "stat-execution",
    index: "03",
    numericTarget: 100,
    suffix: "%",
    label: "IN-HOUSE TEAM",
    sublabel: "NO MIDDLEMEN, DIRECT WORK",
  },
  {
    id: "stat-response",
    index: "04",
    numericTarget: 24,
    suffix: "h",
    label: "FAST REPLY TIME",
    sublabel: "SAME-DAY PROJECT RESPONSE",
  },
];

export const CLIENT_PARTNERS: readonly ClientPartnerItem[] = [
  {
    id: "partner-dinamo",
    code: "PARTNER 01 // ACTIVE PARTNERSHIP",
    name: "DINAMO",
    sector: "MOBILITY & DIGITAL ECOSYSTEM",
    logoSrc: "/images/clients/dinamo-logo.png",
    logoAlt: "DINAMO official logo",
    logoWidth: 164,
    logoHeight: 46,
    headline:
      "ENGINEERING A FAST, RELIABLE MOBILITY PLATFORM FROM THE GROUND UP.",
    story:
      "DINAMO trusted PIXELS as their dedicated technology partner to architect and launch their intercity mobility and airport transfer platform — built with direct collaboration, weekly live iterations, and ongoing technical support.",
    deliverables: [
      "INTERCITY BOOKING PLATFORM",
      "ROUTE & PRICING ENGINE",
      "ONGOING TECH PARTNERSHIP",
    ],
    websiteUrl: "https://dinamo-app.com/",
    testimonial: {
      quote:
        "الشغل طلع نضيف وزي ما اتفقنا من البداية. اللي فرق معانا بجد إننا كنا بنشوف كل حاجة أول بأول كل أسبوع، ومفيش لف ودوران. ناس فاهمة شغلها وتقدر تعتمد عليها.",
      author: "Ahmed Abdelazeem",
      role: "Co-Founder, DINAMO",
    },
  },
];

export const WHY_PIXELS_PILLARS: readonly WhyPixelsPillar[] = [
  {
    id: "why-business-first",
    index: "01",
    tag: "CLARITY BEFORE CODE",
    title: "WE QUESTION THE 'WHY' BEFORE WRITING A SINGLE LINE.",
    summary:
      "Most agencies blindly build whatever is on a checklist. We challenge assumptions, cut features that waste your budget, and focus strictly on what earns your customers' trust.",
    contrastNote: "PARTNER THINKING // NOT ORDER-TAKERS",
  },
  {
    id: "why-zero-handoffs",
    index: "02",
    tag: "DIRECT ACCOUNTABILITY",
    title: "THE PEOPLE YOU TRUST ARE THE ONES WHO BUILD.",
    summary:
      "No smooth-talking sales reps handing your project off to anonymous freelancers. You collaborate directly with the designers and engineers crafting your product every single day.",
    contrastNote: "100% IN-HOUSE // ZERO MIDDLEMEN",
  },
  {
    id: "why-radical-transparency",
    index: "03",
    tag: "RADICAL TRANSPARENCY",
    title: "WEEKLY LIVE PREVIEWS. HONEST TIMELINES. NO SURPRISES.",
    summary:
      "You never wait in the dark for a big reveal. Every week you click through real, working progress, clear milestone payments, and full 100% ownership of your code and accounts.",
    contrastNote: "FULL IP OWNERSHIP // ZERO LOCK-IN",
  },
  {
    id: "why-beyond-launch",
    index: "04",
    tag: "LONG-TERM RELATIONSHIP",
    title: "CODE ENDS AT LAUNCH. REAL PARTNERSHIPS DON'T.",
    summary:
      "Most studios disappear the moment the final invoice clears. At PIXELS, launch day is day one — we stay in your corner to support, refine, and scale as your business grows.",
    contrastNote: "BUILT FOR YEARS // NOT ONE-OFF GIGS",
  },
];

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    id: "srv-web-development",
    index: "01",
    tag: "SERVICE 01 // WEBSITES",
    title: "WEB DEVELOPMENT",
    description:
      "Fast, modern websites, online stores, and custom web platforms built to look great on every screen and help your business grow.",
    specs: [
      "BUSINESS WEBSITES & LANDING PAGES",
      "ONLINE STORES & BOOKING SYSTEMS",
      "FAST LOADING ON ALL DEVICES",
    ],
    wireframe: "web",
    featured: true,
  },
  {
    id: "srv-mobile-development",
    index: "02",
    tag: "SERVICE 02 // MOBILE APPS",
    title: "MOBILE APP DEVELOPMENT",
    description:
      "Turning your idea into a smooth, easy-to-use mobile app for iPhone and Android that your customers will actually enjoy using.",
    specs: [
      "WORKS ON IPHONE & ANDROID",
      "SIMPLE & SMOOTH USER EXPERIENCE",
      "READY FOR APP STORE & PLAY STORE",
    ],
    wireframe: "mobile",
  },
  {
    id: "srv-brand-identity",
    index: "03",
    tag: "SERVICE 03 // BRANDING",
    title: "BRANDING & VISUAL IDENTITY",
    description:
      "Creating a distinct logo, colors, typography, and complete visual style so people immediately recognize and trust your brand.",
    specs: [
      "CUSTOM LOGO DESIGN",
      "COLORS & FONT SYSTEM",
      "COMPLETE BRAND GUIDELINES",
    ],
    wireframe: "branding",
  },
  {
    id: "srv-uiux-design",
    index: "04",
    tag: "SERVICE 04 // UI/UX DESIGN",
    title: "UI/UX DESIGN",
    description:
      "Designing clear, attractive screens for your website or app so visitors never feel lost and can take action in just a few taps.",
    specs: [
      "EASY-TO-FOLLOW USER JOURNEYS",
      "CLEAN & MODERN SCREEN DESIGNS",
      "INTERACTIVE CLICKABLE PREVIEWS",
    ],
    wireframe: "uiux",
  },
];

export const PRINCIPLES_LIST: readonly PrincipleItem[] = [
  {
    id: "prc-01",
    index: "01",
    code: "STEP 01 // UNDERSTAND YOUR GOAL",
    title: "START WITH CLARITY & PURPOSE",
    leftHeadline: "WE LISTEN FIRST SO WE BUILD WHAT ACTUALLY MATTERS.",
    leftDescription:
      "Before designing or building anything, we understand your business, your customers, and what success looks like for you.",
    summary:
      "We align every design and feature with your real business goals so your website or app clearly speaks to your customers.",
    protocolSteps: [
      "Understand your business goals, audience, and competitors",
      "Plan a clear structure before any design or coding begins",
      "Keep everything simple, focused, and easy to understand",
    ],
    technicalNote: "CLEAR PLAN // NO GUESSWORK",
    imageSrc: "/images/principle-01.webp",
    imageAlt:
      "Minimalist geometric composition representing brand clarity and strategy",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "prc-02",
    index: "02",
    code: "STEP 02 // DESIGN THE EXPERIENCE",
    title: "SIMPLE, CLEAN & EASY TO USE",
    leftHeadline: "DESIGNS THAT ANY VISITOR CAN UNDERSTAND IN SECONDS.",
    leftDescription:
      "Good design makes things effortless. We create clean layouts and clear buttons so visitors immediately know what you offer.",
    summary:
      "Every screen is crafted to look modern, feel natural on mobile and desktop, and guide visitors smoothly toward contacting or buying from you.",
    protocolSteps: [
      "Design clean screens you can preview and review early",
      "Make navigation simple on both mobile phones and computers",
      "Keep your brand colors, logo, and style consistent everywhere",
    ],
    technicalNote: "CLEAN DESIGN // MOBILE READY",
    imageSrc: "/images/principle-02.webp",
    imageAlt:
      "Minimalist structured grid representing clean layout and hierarchy",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "prc-03",
    index: "03",
    code: "STEP 03 // BUILD & TEST",
    title: "FAST, RELIABLE & BUILT TO LAST",
    leftHeadline: "SOLID TECHNOLOGY THAT WORKS SMOOTHLY EVERY DAY.",
    leftDescription:
      "We turn approved designs into fast, secure websites and apps that load quickly and grow with your business.",
    summary:
      "Whether it is a company website, an online store, or a custom app, we test every button and page so everything works reliably.",
    protocolSteps: [
      "Build fast-loading pages so visitors never leave waiting",
      "Test thoroughly across phones, tablets, and desktop browsers",
      "Keep everything organized so new features are easy to add later",
    ],
    technicalNote: "FAST SPEED // TESTED QUALITY",
    imageSrc: "/images/principle-03.webp",
    imageAlt:
      "Minimalist modular blocks representing reliable software building",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
  {
    id: "prc-04",
    index: "04",
    code: "STEP 04 // LAUNCH & SUPPORT",
    title: "LAUNCH WITH FULL CONFIDENCE",
    leftHeadline: "WE STAY WITH YOU FROM FIRST IDEA TO LIVE LAUNCH.",
    leftDescription:
      "You get weekly live previews during the build, a smooth launch, full ownership of your work, and ongoing support afterward.",
    summary:
      "You are never left in the dark — we share clear updates every step of the way and support your team after going live.",
    protocolSteps: [
      "Weekly live preview links so you see real progress",
      "Smooth launch on your domain with full ownership handed to you",
      "30–90 days of free post-launch support based on project scope",
    ],
    technicalNote: "ON-TIME LAUNCH // 30–90 DAY SUPPORT",
    imageSrc: "/images/principle-04.webp",
    imageAlt:
      "Minimalist aligned forms representing teamwork and launch readiness",
    blurDataURL: MONOCHROME_BLUR_DATA_URL,
  },
];

export const STUDIO_DIRECT_CHANNELS = {
  whatsappPrimaryUrl:
    "https://wa.me/201011654789?text=Hello%20PIXELS%2C%20I%20would%20like%20to%20discuss%20a%20new%20project.",
  whatsappSecondaryUrl:
    "https://wa.me/201017244898?text=Hello%20PIXELS%2C%20I%20would%20like%20to%20discuss%20a%20new%20project.",
  discoveryCallUrl: sanitizeExternalHttpsUrl(
    process.env.NEXT_PUBLIC_CAL_URL?.trim() || process.env.CAL_URL?.trim(),
    "https://cal.com/pixels-tech"
  ),
} as const;

export const FOUNDERS_LIST: readonly FounderItem[] = [
  {
    id: "founder-ahmed",
    index: "01",
    code: "PIXELS // ENGINEERING",
    name: "AHMED MOSTAFA ABDELAZEEM",
    role: "LEAD SOFTWARE ARCHITECT",
    focusTag: "WEB & INTERACTIVE SYSTEMS",
    bio: "Directing web platforms and high-speed digital products at PIXELS.",
    specs: ["WEB PLATFORMS", "PERFORMANCE", "SECURITY"],
    metrics: [
      { label: "FOCUS", value: "WEB" },
      { label: "SPEED", value: "FAST" },
      { label: "TEAM", value: "IN-HOUSE" },
    ],
    phone: "+201011654789",
    whatsappUrl: STUDIO_DIRECT_CHANNELS.whatsappPrimaryUrl,
    githubUrl: "https://github.com/3b3zeem",
    featured: true,
  },
];

export const FAQ_LIST: readonly FaqItem[] = [
  {
    id: "faq-01",
    index: "01",
    code: "TIMELINE // HOW LONG IT TAKES",
    question: "HOW LONG DOES IT TAKE TO BUILD AND LAUNCH A PROJECT?",
    answer:
      "Most business websites launch within 2 to 4 weeks. Larger online stores, custom platforms, and mobile apps usually take 1 to 2 months — with weekly live previews so you always see progress.",
    deliverablesTag: "2 WEEKS – 2 MONTHS // WEEKLY PREVIEWS",
    slaHighlight: "ON-TIME DELIVERY",
    leftHeadline: "CLEAR TIMELINES. WEEKLY PROGRESS PREVIEWS.",
    leftSummary:
      "You get a live preview link every week to check the work in real time — never waiting in the dark until the end.",
    leftMetrics: [
      { label: "WEBSITES", value: "2–4 WEEKS" },
      { label: "APPS & STORES", value: "1–2 MONTHS" },
    ],
  },
  {
    id: "faq-02",
    index: "02",
    code: "PRICING // HOW PAYMENTS WORK",
    question: "HOW DO PAYMENTS AND MILESTONES WORK?",
    answer:
      "Payments are split into 3 clear stages: 40% to start, 30% once you review and approve the working preview, and 30% only after everything is tested and ready to go live.",
    deliverablesTag: "40% / 30% / 30% CLEAR STAGES",
    slaHighlight: "NO HIDDEN FEES",
    leftHeadline: "SIMPLE MILESTONE PAYMENTS. ZERO SURPRISES.",
    leftSummary:
      "You only pay for each stage after seeing and approving real progress. Fixed price agreed upfront with zero hidden costs.",
    leftMetrics: [
      { label: "PAYMENT SPLIT", value: "40 / 30 / 30" },
      { label: "HIDDEN FEES", value: "NONE (0%)" },
    ],
  },
  {
    id: "faq-03",
    index: "03",
    code: "OWNERSHIP // WHAT YOU OWN",
    question: "DO WE OWN 100% OF THE WEBSITE, APP, AND DESIGN FILES?",
    answer:
      "Yes — 100%. Once the project is complete, your company owns all source code, design files, accounts, and domain access completely. You are never locked in.",
    deliverablesTag: "100% FULL OWNERSHIP HANDOVER",
    slaHighlight: "FULL CLIENT OWNERSHIP",
    leftHeadline: "EVERYTHING WE BUILD BELONGS 100% TO YOU.",
    leftSummary:
      "At handover, your business receives complete access to all code, design files, and hosting accounts with zero restrictions.",
    leftMetrics: [
      { label: "YOUR OWNERSHIP", value: "100%" },
      { label: "LOCK-IN", value: "ZERO" },
    ],
  },
  {
    id: "faq-04",
    index: "04",
    code: "SUPPORT // AFTER LAUNCH",
    question: "DO YOU OFFER SUPPORT AND UPDATES AFTER LAUNCH?",
    answer:
      "Yes. Standard business websites come with 30 days of free post-launch support, while larger e-commerce stores, dashboards, and custom platforms include 90 days of free support. After that, you can choose one of our monthly maintenance plans whenever you want ongoing updates.",
    deliverablesTag: "30–90 DAYS FREE SUPPORT INCLUDED",
    slaHighlight: "FAST TEAM SUPPORT",
    leftHeadline: "30 TO 90 DAYS FREE SUPPORT AFTER YOU GO LIVE.",
    leftSummary:
      "Launching is only day one. Our team stays available to help with updates, fixes, and growing your product whenever you need.",
    leftMetrics: [
      { label: "FREE SUPPORT", value: "30–90 DAYS" },
      { label: "REPLY TIME", value: "< 2 HOURS" },
    ],
  },
  {
    id: "faq-05",
    index: "05",
    code: "OUR TEAM // WHO WORKS WITH YOU",
    question: "WHO WILL ACTUALLY DESIGN AND BUILD OUR PROJECT?",
    answer:
      "Our dedicated in-house PIXELS team handles everything from start to finish. We never outsource your project to random freelancers, so communication stays fast and quality stays high.",
    deliverablesTag: "100% IN-HOUSE PIXELS TEAM",
    slaHighlight: "NO OUTSOURCING",
    leftHeadline: "BUILT BY OUR IN-HOUSE PIXELS TEAM.",
    leftSummary:
      "You talk directly with the designers and developers building your project — clear communication, zero middlemen, and consistent quality.",
    leftMetrics: [
      { label: "OUR TEAM", value: "IN-HOUSE" },
      { label: "OUTSOURCING", value: "ZERO (0%)" },
    ],
  },
];
