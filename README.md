# Dobsonville Dental Surgery

> Your Trusted Family Dentist in Soweto — a premium, mobile-first, conversion-focused website built to generate WhatsApp bookings, phone calls and appointment requests.

A production-ready **Next.js 15** marketing site for a dental clinic in Dobsonville, Soweto, Johannesburg. Designed to feel like a premium private healthcare practice while staying welcoming, trustworthy and affordable.

---

## ✨ Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3.4 with design tokens |
| Animation | Framer Motion 11 |
| Icons | Lucide React |
| UI utils | clsx + tailwind-merge + class-variance-authority (shadcn-style) |

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (prerenders all routes)
npm run start    # serve production build
```

---

## 🎨 Brand Identity

**Logo concept:** a modern geometric tooth with a medical "+" negative-space accent — minimal, premium, memorable. Implemented as scalable React SVG (`src/components/brand/Logo.tsx`) plus standalone export assets.

| Asset | File |
| --- | --- |
| Icon only | `public/logo-icon.svg` |
| Horizontal lockup | `public/logo-horizontal.svg` |
| White / reversed | `public/logo-white.svg` |
| Favicon (auto) | `src/app/icon.svg` |
| In-app component | `<Logo />`, `<LogoWhite />`, `<LogoMark />` |

**Design tokens** (`tailwind.config.ts` + `globals.css`):

| Token | Value |
| --- | --- |
| Primary Blue | `#0F4C81` (`brand-700`) |
| Dental Teal | `#00A8A8` (`teal-500`) |
| Dark Gray (ink) | `#1F2937` |
| Light Gray (mist) | `#F8FAFC` |
| Display font | Plus Jakarta Sans |
| Body font | Inter |

---

## 🏗️ Architecture

Reusable, accessible, token-driven components (Stitch-inspired):

```
src/
├── app/
│   ├── layout.tsx            # fonts, metadata, global schema
│   ├── page.tsx              # homepage (all sections)
│   ├── [slug]/page.tsx       # 6 local-SEO landing pages (SSG)
│   ├── sitemap.ts            # auto sitemap
│   ├── robots.ts             # robots.txt
│   ├── manifest.ts           # PWA manifest
│   ├── icon.svg              # favicon
│   └── not-found.tsx         # branded 404
├── components/
│   ├── brand/Logo.tsx        # logo system
│   ├── ui/                   # Button, Reveal, Icon, SectionHeading
│   ├── layout/               # Header, Footer, MobileCTABar, FloatingButtons
│   ├── sections/             # Hero, About, Services, Pricing, WhyChooseUs,
│   │                         #   Testimonials, Faq, Contact, Location, FinalCta,
│   │                         #   TrustStrip, LandingTemplate
│   └── seo/Schema.tsx        # JSON-LD structured data
└── lib/
    ├── site.ts               # single source of truth (business data)
    ├── localPages.ts         # local-SEO page content
    └── utils.ts              # cn() helper
```

All business data (phone, address, services, pricing, FAQ, reviews) lives in **`src/lib/site.ts`** — update once, it propagates to the UI **and** the schema markup.

---

## 📱 Conversion Optimisation

Built for mobile lead generation:

- **Sticky bottom CTA bar** (mobile) — Call · WhatsApp · Book
- **Floating WhatsApp + Call buttons** (desktop, appear on scroll)
- **Click-to-call** (`tel:`) and **click-to-WhatsApp** (`wa.me`) everywhere
- **Booking form** that compiles into a pre-filled WhatsApp message (no backend required)
- Per-service WhatsApp deep links with contextual messages
- Trust signals throughout: 4.8★ rating, 100+ reviews, location, emergency contact

**WhatsApp:** `https://wa.me/27604156227` with the default message
_"Hello Dobsonville Dental Surgery, I would like to book a dental appointment."_

---

## 🔎 Local SEO

**Schema markup** (`src/components/seo/Schema.tsx`): combined `Dentist` / `LocalBusiness` / `MedicalBusiness`, `Organization`, `AggregateRating` + `Review`, `FAQPage`, and an `OfferCatalog` of services.

**Local landing pages** (statically generated):

- `/dentist-soweto`
- `/dentist-dobsonville`
- `/tooth-extraction-soweto`
- `/dental-fillings-soweto`
- `/emergency-dentist-soweto`
- `/teeth-cleaning-soweto`

Each has unique title/description/canonical, long-form copy, targeted highlights, filtered service cards, reviews, FAQ and contact — all reusing the shared `LandingTemplate`.

Plus: semantic headings, `sitemap.xml`, `robots.txt`, OpenGraph/Twitter metadata, `en-ZA` locale, geo coordinates and `areaServed` for all six service areas.

---

## ♿ Accessibility & Performance

- Semantic landmarks, ARIA labels on all icon-only controls, focus-visible rings
- `prefers-reduced-motion` respected (animations disabled)
- Large tap targets (44px+) for mobile
- System-font fallbacks, `font-display: swap`
- Static prerendering for every route; ~163 kB first-load JS on the homepage

---

## 📝 Notes

- The contact form opens WhatsApp with the booking details pre-filled. To capture leads to a database or email instead, wire `handleSubmit` in `src/components/sections/Contact.tsx` to an API route or form service (e.g. Resend, Formspree).
- Replace placeholder `SITE.url`, social links and email in `src/lib/site.ts` before going live, and add a real `og-image.jpg` to `public/`.

---

© Dobsonville Dental Surgery. Built mobile-first for conversions in Soweto & Johannesburg.
