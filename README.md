# PIXELS — Digital Engineering & Creative Architectural Studio

> **BUILDING WITH PRECISION. DELIVERING WITH CONFIDENCE.**
> Enterprise-grade Next.js (App Router) platform for **PIXELS**, engineered on a strict Brutalist-Geometric design system and architected for **100/100 Lighthouse Core Web Vitals** across Performance, Accessibility, Best Practices, and SEO.

---

## 1. Visual Identity & Design System

| Token                  | Hex       | Role                                                                                  |
| :--------------------- | :-------- | :------------------------------------------------------------------------------------ |
| **Canvas**             | `#F4F4F2` | Primary architectural light-mode surface                                              |
| **Charcoal**           | `#1C1C1C` | Structural typography, borders, and dark monolith panels                              |
| **Concrete**           | `#C8C8C8` | Secondary structural panels and hairline dividers                                     |
| **Terracotta / Olive** | `#52773b` | Primary brand accent (WCAG AA calibrated, strictly paired with `#FFFFFF` foregrounds) |
| **Pure White**         | `#FFFFFF` | High-contrast foreground over `#52773b` and `#1C1C1C`                                 |

- **Typography:** `Chakra Petch` (uppercase display headings) + `JetBrains Mono` (technical coordinates, indices, and telemetry metadata) loaded via `next/font/google` with `display: "swap"`.
- **Geometry:** Custom 45-degree CSS `clip-path` chamfers (`chamfer-tl`, `chamfer-tr`, `chamfer-br`, `chamfer-bl`, `chamfer-tl-br`, `chamfer-tr-bl`, `chamfer-all`) and 1px structural blueprint grids.
- **Custom Inline SVGs:** Zero icon-kit bloat for brand geometry—official 45°-chamfered interlocking offset `PixelsMonogram` (`public/pixels-logo_01_offset.svg`) and isometric `ServiceWireframe` schematics live in `src/assets/`.

---

## 2. Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, React Server Components)
- **UI Runtime:** React `19.3.0` + TypeScript `5` (`"strict": true`, zero `any`)
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/turbopack`)
- **Motion & Smooth Scroll:**
  - **Lenis:** Synchronized with GSAP `ScrollTrigger` on desktop and automatically locked whenever any modal or drawer opens (`acquireOverlayLenisLock`); bypassed on mobile/coarse-pointer devices for native 120Hz touch scrolling.
  - **GSAP + ScrollTrigger:** GPU-composited hero reveals and scroll-triggered telemetry counters wrapped in `gsap.context()`.
  - **Framer Motion:** Accessible accordion transitions, filter animations, smart-scroll header, and subtle hover micro-interactions (`prefers-reduced-motion` aware).
- **Mobile-First Performance:**
  - `PixelPreloader` uses `useSyncExternalStore` + `sessionStorage` (`pixels_preloader_seen`) to play once per desktop session while skipping mobile (`< 768px`) and automated audits/bots with zero render flash.
  - `InteractivePixelHero` runs its 60fps HTML5 `<canvas>` pixel matrix on desktop (`>= 768px`) and renders the `priority` / `fetchPriority="high"` Next.js `<Image>` directly on mobile.
- **State & URL Synchronization:**
  - **Zustand:** Lightweight global UI store (`MenuDrawer`, `ContactDrawer`, active project modal state).
  - **`paramsync` (`paramsync/next`):** Zero-latency bidirectional URL search-parameter sync for project category filters (`?category=COMMERCIAL`) and shareable project dossiers (`?project=monolith-civic-atrium`).
- **Forms, Mutations & Security:**
  - **TanStack React Query + Sonner:** Async inquiry submission (`useMutation`) with brutalist toast notifications.
  - **Zod v4:** Shared client/server schema validation (`contactFormSchema`), honeypot anti-spam trap, XSS sanitization, sliding-window IP rate limiting, and hardened HTTP security headers (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `nosniff`).

---

## 3. Modular Feature-Driven Architecture

```text
pixels/
├── public/
│   ├── images/                     # Studio photography, project previews & visual assets
│   ├── pixels-logo_01_offset.svg   # Official 45°-chamfered interlocking offset mark
│   ├── icon-192.png                # PWA icon (192x192)
│   ├── icon-512.png                # PWA icon (512x512)
│   ├── og-image.png                # Static Open Graph fallback card (1200x630)
│   └── manifest.webmanifest        # Web App Manifest
├── src/
│   ├── app/                        # Routing, Metadata, Sitemap, Robots, Error Boundaries
│   │   ├── about/                  # Studio overview & engineering philosophy (+ OG image)
│   │   ├── api/
│   │   │   ├── alerts/webhook/route.ts # Constant-time secret-verified incident/Vercel webhook
│   │   │   ├── contact/route.ts    # Validated, sanitized & rate-limited POST endpoint
│   │   │   └── health/route.ts     # Runtime health check endpoint
│   │   ├── llms.txt/route.ts       # Dynamic AI Search & LLM crawler index
│   │   ├── privacy-policy/page.tsx # Studio Privacy Policy route
│   │   ├── terms/page.tsx          # Studio Terms of Service route
│   │   ├── work/                   # Archive view + dynamic [id] case studies (+ OG images)
│   │   ├── apple-icon.png          # Apple Touch Icon (180x180)
│   │   ├── error.tsx               # Segment runtime error boundary (production-safe)
│   │   ├── favicon.ico             # Multi-size PIXELS favicon (16/32/48)
│   │   ├── global-error.tsx        # Root layout fallback error boundary
│   │   ├── globals.css             # Tailwind v4 tokens, chamfers & blueprint utilities
│   │   ├── icon.svg                # Scalable vector browser tab icon
│   │   ├── layout.tsx              # Fonts, JSON-LD structured data & AppProviders
│   │   ├── not-found.tsx           # Custom brutalist 404 diagnostic page
│   │   ├── opengraph-image.tsx     # Dynamic Next.js OG image generator (1200x630)
│   │   ├── page.tsx                # Pure Server Component rendering <HomeView />
│   │   ├── robots.ts               # Standard + AI search crawler directives
│   │   └── sitemap.ts              # XML Sitemap generator
│   ├── assets/                     # Custom inline SVGs (PixelsMonogram, ServiceWireframes)
│   ├── components/
│   │   ├── layout/                 # Header, MenuDrawer, PixelPreloader, QuickCommsDock, SplitFooter
│   │   ├── shared/                 # ChamferedBox, BlueprintGrid, SectionHeader, ErrorBoundary
│   │   └── ui/                     # Zero-dependency accessible Button, Input, Drawer, Modal, Accordion
│   ├── features/
│   │   ├── contact/                # ContactDrawer quote brief form (Zod + TanStack Query)
│   │   ├── home/                   # HomeView + Hero, Stats, Services, Principles, Founders, FAQ, CTA
│   │   ├── legal/                  # LegalDocumentView & structured clauses data
│   │   └── projects/               # URL-synced ProjectsExplorer, ProjectCard, lazy ProjectModal
│   ├── hooks/                      # useMediaQuery, useDebounce, useScrollProgress, hash/nav hooks
│   ├── lib/                        # alerts.ts, lenis.ts, gsap-registry.ts, security.ts
│   ├── providers/                  # QueryProvider, SmoothScrollProvider, AppProviders
│   ├── services/                   # Typed API client wrapper (api.ts)
│   ├── store/                      # Zustand UI store (useUiStore.ts)
│   ├── types/                      # Strict shared TypeScript interfaces
│   └── utils/                      # cn.ts, formatters.ts, seo.ts
├── AGENTS.md                       # Studio engineering & architectural rules
└── next.config.ts                  # AVIF/WebP config, compression & strict CSP/HSTS headers
```

---

## 4. Getting Started

### Prerequisites

- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (Turbopack)
npm run dev
```

Open `http://localhost:3000` in your browser.

### Environment Variables

Create a `.env.local` file in the project root (see `.env.example`, and configure the same keys in Vercel Project Settings for Production):

```env
# Canonical production URL (server-side & public)
SITE_URL=https://pixelstechbeta.vercel.app
NEXT_PUBLIC_SITE_URL=https://pixelstechbeta.vercel.app

# Cal.com 15-min booking URL
NEXT_PUBLIC_CAL_URL=https://cal.com/pixels-tech

# Primary Contact Delivery (Resend)
RESEND_API_KEY=
RESEND_FROM_EMAIL=onboarding@resend.dev
CONTACT_TO_EMAIL=PIXLES.INQUIRY@GMAIL.COM

# Secondary Telegram Lead & Incident Notifications
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=

# Shared secret for authenticating POST /api/alerts/webhook (x-alerts-secret header)
ALERTS_WEBHOOK_SECRET=
```

### Production Verification & Build

```bash
# Run ESLint checks
npm run lint

# Create an optimized production build
npm run build

# Start the production server
npm run start
```

---

## 5. SEO, AI Readiness & API Endpoints

- **`/`** — Studio overview, animated telemetry, services matrix, interactive execution principles, founders, FAQ, and project showcase (`MobileProjectDeck` on mobile + interactive cards on desktop).
- **`/about`** — Studio engineering philosophy, capabilities, and leadership.
- **`/work`** & **`/work/[id]`** — Filterable project archive powered by `paramsync/next` and full dynamic case studies with per-project Open Graph cards.
- **`/privacy-policy`** & **`/terms`** — Legal documentation views.
- **`POST /api/contact`** — Protected inquiry dispatch endpoint with honeypot detection, XSS escaping, Zod validation, Resend email + Telegram lead alerts, and sliding-window IP rate limiting (`5 req / 60s`).
- **`POST /api/alerts/webhook`** — Incident & Vercel deployment webhook secured via `crypto.timingSafeEqual` (`x-alerts-secret`), `32KB` payload limit, and Zod validation.
- **`GET /api/health`** — Non-cached runtime health check endpoint.
- **`/llms.txt`** — Dynamic Markdown index for AI search engines (Gemini, ChatGPT, Perplexity, Claude).
- **`/opengraph-image`**, **`/about/opengraph-image`**, **`/work/opengraph-image`**, **`/work/[id]/opengraph-image`**, **`/sitemap.xml`**, **`/robots.txt`** — Automated social cards and crawler discovery routes.

---

## 6. Official Studio Contact

- **Email:** `PIXLES.INQUIRY@GMAIL.COM`
- **Direct Lines:** `+201017244898` | `+201011654789`
