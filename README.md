# Intexora Global — Official Business & Technology Solutions Platform

A Next.js 15 App Router, TypeScript, and SCSS Modules web application built for **Intexora Global** (`https://intexoraglobal.com`), organizing company capabilities into **Software & Digital Solutions** and **Hardware & Engineering Solutions** using an accessible orange-and-white enterprise design system.

---

## Architecture Overview

- **Framework:** Next.js 15 (App Router), React 19, TypeScript (strict mode)
- **Styling:** Centralized CSS custom properties & SCSS Modules (`src/styles/variables.scss`, `src/styles/globals.scss`, `src/styles/InnerPage.module.scss`) — strictly solid colors, zero UI gradients
- **Typography:** `Plus Jakarta Sans` & `Inter` loaded via `next/font/google`
- **Forms & Validation:** `react-hook-form` + Next.js Route Handler (`/api/enquiries`) with server-side validation, input sanitization, honeypot + timing spam protection, IP rate limiting, and honest delivery-pending reporting
- **SEO & Accessibility:** Route-level metadata, dynamic solution/product metadata, Organization JSON-LD, `src/app/sitemap.ts` (automatically excluding unpublished placeholder routes), `src/app/robots.ts`, semantic landmarks, keyboard-accessible Mega Menu & FAQ Accordion, and `prefers-reduced-motion` support

---

## Solution Categorization

1. **Software & Digital Solutions (`/solutions/software`)**
   - Website Development (`/solutions/software/website-development`)
   - Application Development (`/solutions/software/application-development`)
   - Logo & Brand Identity Design (`/solutions/software/logo-design`)
   - Creative & Graphic Design (`/solutions/software/graphic-design`)

2. **Hardware & Engineering Solutions (`/solutions/hardware`)**
   - Internet of Things (IoT) (`/solutions/hardware/iot`)
   - Home Automation (`/solutions/hardware/home-automation`)
   - Embedded System Products (`/solutions/hardware/embedded-systems`)
   - Customized Electronic Products (`/solutions/hardware/custom-electronics`)
   - Customized Mechanical Products (`/solutions/hardware/custom-mechanical`)
   - PCB Design & Manufacturing (`/solutions/hardware/pcb-design-manufacturing`) *(provisional label for company's "PCD Design and Manufacturing" input pending confirmation)*

---

## Local Development & Verification

```bash
# Install dependencies (preserve package-lock.json)
npm install

# Run development server
npm run dev

# Run TypeScript check
npx tsc --noEmit

# Build for production
npm run build

# Start production server
npm run start
```

---

## Content Management Guide

All business content lives under `src/data/` so updates require no component or page rewrites.

### Adding New Software Offerings
1. Open `src/data/software-solutions.ts`.
2. Add a `Solution` entry to `SOFTWARE_SOLUTIONS` with `category: "software"`, unique `id` and `slug`, image path under `public/images/software/`, `capabilities`, `features`, `benefits`, `applications`, and `published: true`.
3. The Navbar mega menu, `/solutions`, `/solutions/software`, dynamic `/solutions/software/[slug]`, quotation selector, and `sitemap.xml` update automatically.

### Adding New Hardware Offerings
1. Open `src/data/hardware-solutions.ts`.
2. Add a `Solution` entry to `HARDWARE_SOLUTIONS` with `category: "hardware"`, unique `id` and `slug`, visual under `public/images/hardware/`, optional `specifications` / `documents`, and `published: true`.
3. The Navbar mega menu, `/solutions`, `/solutions/hardware`, dynamic `/solutions/hardware/[slug]`, quotation selector, and `sitemap.xml` update automatically.

### Adding Individual Future Products
1. Open `src/data/products.ts` and append a `Product` object (linking `solutionId` to one of the 10 solutions).
2. Store product photos in `public/images/` and datasheets in `public/documents/`.
3. Set `published: true` — listings under `/products`, `/products/[category]`, and detail pages `/products/[category]/[slug]` plus `sitemap.xml` activate automatically.

### Updating Company Information & Optional Sections
- Edit `src/data/company.ts` to update `COMPANY_INFO` (verified address, phone, WhatsApp, social links, Mission/Vision/Values, or `TRUSTED_PARTNERS` and `IMPACT_STATS` with `published: true`).
- Add approved entries with `published: true` to `src/data/projects.ts`, `src/data/case-studies.ts`, and `src/data/blogs.ts` to activate Portfolio, Case Studies, and Blog navigation links and homepage sections.

---

## Enquiry Delivery & Environment Variables

Copy `.env.example` to `.env.local` and configure **one** delivery transport:

```env
NEXT_PUBLIC_SITE_URL=https://intexoraglobal.com

# Option A: Forward validated enquiries to an approved webhook
ENQUIRY_WEBHOOK_URL=https://your-webhook-endpoint.example/enquiries

# Option B: Deliver via Resend email API
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_RECIPIENT_EMAIL=contact@intexoraglobal.com
CONTACT_FROM_EMAIL=noreply@intexoraglobal.com
```

If neither transport is configured, `/api/enquiries` returns HTTP `503` (`integrationPending: true`) and the UI displays an honest pending-integration notice directing visitors to `contact@intexoraglobal.com`.

---

## Deployment

Deploy on **Vercel** or any Node.js 20+ host:
1. Set environment variables from `.env.example`.
2. Run `npm run build` and `npm run start`.

---

## Pending Company Confirmations & Limitations

- Verified from `https://intexoraglobal.com/`: Brand name (`INTEXORA Global`), wordmark (`INTEXORA.`), primary email (`contact@intexoraglobal.com`), and `© 2026 INTEXORA Global. All rights reserved.`
- Pending confirmation: Physical office address, telephone/WhatsApp numbers, social media URLs, official Mission/Vision/Values text, approved client logos, verified portfolio/case study projects, testimonials, and confirmation of `"PCD Design and Manufacturing"` and `"Designs"` terminology.
- Optional sections (`TrustedBrands`, `CompanyImpact`, `FeaturedProjects`, `CaseStudies`, `Testimonials`, `Blog`) remain hidden until company-approved records with `published: true` are supplied.
