# Intexora Global — Company Content Verification Record

This internal engineering document preserves content verification status separated from customer-facing pages. Public pages must never display draft/verification notices or invent unconfirmed company facts.

## 1. Verified Information (Source: `https://intexoraglobal.com/`)

- **Company Name:** INTEXORA Global
- **Wordmark Style:** `INTEXORA.`
- **Primary Business Email:** `contact@intexoraglobal.com`
- **Copyright Notice:** `© 2026 INTEXORA Global. All rights reserved.`

## 2. Official Service Categorization (Project Brief)

### Software & Digital Solutions
1. Website Development (`/solutions/software/website-development`)
2. Application Development (`/solutions/software/application-development`)
3. Logo & Brand Identity Design (`/solutions/software/logo-design`)
4. Creative & Graphic Design (`/solutions/software/graphic-design`)

### Hardware & Engineering Solutions
1. Internet of Things (IoT) (`/solutions/hardware/iot`)
2. Home Automation (`/solutions/hardware/home-automation`)
3. Embedded System Products (`/solutions/hardware/embedded-systems`)
4. Customized Electronic Products (`/solutions/hardware/custom-electronics`)
5. Customized Mechanical Products (`/solutions/hardware/custom-mechanical`)
6. PCB Design & Manufacturing (`/solutions/hardware/pcb-design-manufacturing`) — *terminology confirmation pending between "PCD Design and Manufacturing" vs "PCB Design & Manufacturing"*.

## 3. Items Pending Official Company Confirmation

- **Corporate Statements:** Official Mission, Vision, Values, founding year, and company history copy remain proposed positioning drafts pending company sign-off.
- **Workflow & Industry Scope:** Six-stage development lifecycle (`Discover -> Design -> Develop -> Test -> Deliver -> Support`) and sector applicability represent structured baseline capabilities subject to project-specific confirmation.
- **Unpublished Contact Channels:** Office physical address, phone number, WhatsApp number, business hours, and official social media links were not published on `intexoraglobal.com` and remain `null` / hidden from UI until supplied.
- **Optional Content Sections (Hidden / Unpublished Until Verified Data Supplied):**
  - Trusted partner / client logos (`TRUSTED_PARTNERS = []`)
  - Numerical company statistics (`IMPACT_STATS = []`)
  - Customer testimonials (`TESTIMONIALS = []`)
  - Portfolio case projects (`PROJECTS = []`)
  - Client case studies (`CASE_STUDIES = []`)
  - Blog articles (`BLOG_POSTS = []`)
  - Specific hardware/software product SKUs (`PRODUCTS = []`)
- **Terminology & Legal:** Scope of creative `"Designs"` (presented as Logo & Brand Identity Design and Creative & Graphic Design), legal entity registration details, jurisdiction, and privacy officer contact for `/privacy-policy` and `/terms-and-conditions`.

## 4. Enquiry Transport Integration

- Validated form submissions route through `POST /api/enquiries` (`src/lib/enquiries.ts`).
- When neither `ENQUIRY_WEBHOOK_URL` nor `RESEND_API_KEY` + `CONTACT_RECIPIENT_EMAIL` are configured, the API returns HTTP `503` (`integrationPending: true`) and displays a direct email fallback (`contact@intexoraglobal.com`) without faking submission success.
