# EcoVibe site restructure — plan

Status: Phase 1 merged to main · 2026-12-08 · contact worker live at forms.ecovibe.space, Resend domain verified

## Goal

Turn the one-page site into a multi-page company site that shows **real products and real case studies**, and fix the conversion path (working contact form). Positioning: a software-engineering and AI company with its own SaaS products, serving European SMEs — not a generic web agency.

## Decisions (agreed)

| Topic | Decision |
|---|---|
| Tech base | Migrate to **Astro** (static output). Routes `/`, `/nl/`, `/zh/`. GitHub Actions builds and deploys to GitHub Pages; `build-i18n.js` is retired. |
| Contact form | Real POST to a **Cloudflare Worker**, which emails `info@ecovibe.space` via **Resend** and sends the client a confirmation. Honeypot + rate limit; no data stored. |
| Discovery call | **No calendar.** The form gets a "Request a free 20-min discovery call" option and a required "What problem are you trying to solve?" field; you reply by email with times. |
| Existing look | Keep the current visual design (colours, type, hero) and port it into Astro layouts/components. |

## Sitemap

Same tree in `/nl/` and `/zh/`. **Bold** = built in this branch (Phase 1).

- **`/`** Home — repositioned hero, services summary, products strip, case-study teasers, process, CTA
- **`/services/`** overview + pricing table
  - **`/services/ai-automation/`**, **`/services/custom-software/`**, **`/services/api-integration/`**, **`/services/web-development/`**, **`/services/tech-consulting/`** (Fractional Tech Lead)
- **`/products/`** overview
  - **`/products/bluesku/`**, **`/products/bluescout/`**, **`/products/verkoopmate/`**, **`/products/wijsgekozen/`** — short product page, link to live site + to its case study
- **`/case-studies/`** overview
  - **`/case-studies/bluesku/`**, **`/case-studies/bluescout/`**, **`/case-studies/verkoopmate/`**, **`/case-studies/ai-email-assistant/`**
- `/industries/` overview + e-commerce, logistics, professional-services, small-businesses — Phase 2, each anchored on real projects
- `/white-label/` white-label development for agencies — Phase 2
- `/bol-com-integration/` landing page for bol.com Retailer API integration — Phase 2
- **`/about/`** founder, how continuity/maintenance is handled, KVK
- **`/how-we-work/`** process, maintenance & support commitments, response times
- **`/contact/`** form (+ form on Home stays as anchor)
- **`/privacy/`** updated for the server-side form · **`/terms/`** new short terms of service
- `/404.html`, `sitemap.xml` (auto via `@astrojs/sitemap` with hreflang), `robots.txt`

Navigation: Services ▾ · Products ▾ · Case Studies · Industries (Phase 2) · About · **Contact** (button). Footer mirrors the four-column map.

## Case study template (every case)

1. Business Challenge
2. Proposed Solution
3. System Architecture (simple diagram, inline SVG)
4. Technology Stack
5. Key Features
6. Business Impact — **only implemented capabilities; no invented ROI, user counts or speed claims**
7. Screenshots / Live link

Facts are taken from the project repos. Notes on what will *not* be claimed:

| Case | Status shown | Impact section uses | Not claimed |
|---|---|---|---|
| BlueSKU (WMS, bluesku.nl) | Live | Multi-shop bol.com sync, stock ledger, picking, VVB labels, 3PL portal, Amazon/TikTok, AES-256-GCM credentials, tenant isolation | Any customer count |
| BlueScout (bluescout.nl) | Live | Keyword insights, niche/trend radar, profit calculator incl. VAT/KOR, AI advisor, shop cockpit, RLS per seller, 6 languages | Data-accuracy claims |
| Verkoopmate (verkoopmate.nl) | Live since Dec 2025 | Shipment sync, automatic BTW invoices, upload to bol + relay email, credit notes, VAT report | "±20 sellers", "4–10× faster", "99.9% SLA" (targets/drafts) |
| AI Email Assistant (hotel-ai) | **In development** — labelled clearly | Grounded drafts with citations, human-approves-and-sends, never sends mail, prompt-injection flags, encrypted tokens | Time-saved numbers, live Microsoft 365 use |

WijsGekozen appears under Products only (content/SEO/automation example), not as a case study.

## Pricing

Use the tiered table (One-page €350–500 … Custom Enterprise €8,000+, Automation Scan €395 with listed deliverables, Fractional Tech Lead from €750/month **with included hours stated**). Lives on `/services/` and each service page shows its own band.

## Contact flow

Form fields: name, email, company (optional), need (AI Automation / Custom Software / Website / API Integration / Technical Partnership / Discovery call), budget (Below €1k / €1–3k / €3–10k / €10k+ / Not sure), problem description, consent checkbox. Inline success/error state — no mail-client hand-off. Fallback text with `info@ecovibe.space` if the request fails.

Worker (`worker/` in this repo, deployed with `wrangler`): validates input, checks honeypot and origin, per-IP rate limit, sends two emails via Resend, returns JSON. Secret: `RESEND_API_KEY`.

## Needs input from you (site ships with tasteful placeholders until then)

- LinkedIn URL for `/about/` (founder photo added in Phase 2)
- Real app screenshots for BlueSKU and BlueScout (repos only have marketing-page shots); Verkoopmate already has good ones
- Resend: verify `ecovibe.space` as a sending domain; create the API key; deploy the Worker (I'll prepare everything and give the exact commands)
- Any client testimonial you have permission to publish

## Proposed terms to confirm before publishing

These appear on the site as written; change them in `src/data/` if they don't match how you want to work.

- Fractional Tech Lead €750/month = up to 8 h, one planning call, reply within 1 business day, extra hours €95 (`pricing.ts`, `services.ts`)
- Automation Scan fee credited if the project starts within 60 days (`pricing.ts`)
- 30 days of free bug fixes after launch; production outages picked up the same business day under a maintenance agreement (`company.ts`, `trust.ts`)
- Terms of service draft: quotes valid 30 days, invoices due in 14 days, acceptance after 10 working days, liability capped at the project fee (`terms.ts`)
- Founder bio wording (`about/index.astro`)

## Phases

- **Phase 1 (this branch):** Astro migration, new IA/nav, Home, Services (+5), Products (+4), Case Studies (+4), About, How we work, Contact + Worker, Privacy/Terms, EN/NL/ZH, CI deploy.
- **Phase 2 (branch `phase-2`):** four industry pages + overview, white-label page, bol.com integration landing page, keyword-led `<title>` per service page (Netherlands-wide, no city pages), Service + FAQPage schema on every new page, Industries dropdown in the nav and footer, privacy policy describes Cloudflare Web Analytics.
  - Analytics: Cloudflare Web Analytics, automatic injection (no code). Enabled for all visitors (EU included) on 2026-12-08; beacon confirmed on the live site.
- **Phase 3:** articles, cross-links between SaaS products, referral/testimonial programme.
