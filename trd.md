# Technical Requirements Document (`trd.md`)

## Core Stack
- **Framework:** Next.js (App Router) with TypeScript (`strict: true`), configured for static pre-rendering (`output: "export"` compatible, zero server-database dependency).
- **Styling:** Tailwind CSS v4 (or v3.4+) backed by semantic CSS custom properties for all brand colors, spacing, and typography tokens.
- **Markup:** Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) with a single `<h1>` and strict sequential `<h2>`–`<h4>` heading hierarchy.
- **Fonts:** Self-hosted via `next/font/google` (`Newsreader` for editorial serif headings + `Plus Jakarta Sans` for UI/body) with `display: "swap"` and CSS variables (`--font-serif`, `--font-sans`) to eliminate flash of unstyled text and layout shift.

## Modular Folder Structure
- `src/app/`
  - `layout.tsx` — Root HTML document, font registration, global SEO metadata, JSON-LD schema injection.
  - `page.tsx` — Composed single-page advisory layout assembling server-rendered static sections and focused client islands.
  - `globals.css` — Design token variables, base editorial typography rules, focus-visible styling, `tabular-nums` utility support.
  - `robots.ts` & `sitemap.ts` — Static crawler directives and sitemap output.
- `src/data/`
  - `content.ts` — Strongly typed constants transferring all verbatim text from `content.md` (About, 6 Insurance Services, 8 Finance Services, 14 Automotive Brands, 10 Partner Banks + network note, 4 NBFC Partners, and `[PLACEHOLDER]` contact/regulatory config).
- `src/lib/`
  - `emi.ts` — Pure TypeScript reducing-balance EMI calculation, total interest/payable derivation, and `Intl.NumberFormat("en-IN")` currency formatting.
  - `selection-context.tsx` — Lightweight React context synchronizing selected service (`tab` + `serviceId`) and optional EMI summary across Header dropdowns, Service Explorer, EMI Estimator, and Consultation Form.
- `src/components/layout/`
  - `SiteHeader.tsx` — Sticky navigation bar, accessible `Insurance` and `Finance & Loans` dropdowns, and `390px` mobile drawer.
  - `SiteFooter.tsx` — Editorial footer with quick anchors, `[PLACEHOLDER]` contact fields, and `[PLACEHOLDER: Regulatory Disclaimer]`.
- `src/components/sections/`
  - `HeroAbout.tsx` — Asymmetric hero with verbatim About copy, CTAs, and factual Advisory Scope panel.
  - `AutomotiveBrands.tsx` — Clean hairline typographic grid for all 14 automotive brands.
  - `BankingPartners.tsx` — Two-tier ledger grid for Partner Banks and NBFC Partners.
- `src/components/interactive/`
  - `ServiceExplorer.tsx` — Tabbed (`Insurance` vs. `Finance`) dossier viewer on desktop + accordion on mobile.
  - `EmiEstimator.tsx` — Client-side INR Loan EMI Estimator with synchronized range sliders and numeric inputs.
  - `ConsultationForm.tsx` — Validated callback request form + WhatsApp/Phone placeholder actions.

## Responsive Breakpoints
- **Mobile (`390px`):** Single-column layout, `20px` horizontal gutters, mobile drawer navigation, accordion service items, `2`-column automotive and partner grids, zero horizontal overflow (`overflow-x-clip`).
- **Tablet (`768px`):** Balanced `2`-column grids for hero summary/EMI controls and `3–4`-column partner grids with `32px` horizontal gutters.
- **Desktop (`1280px`):** Full sticky horizontal navigation with dropdowns, `12`-column asymmetric hero (`7/5` split), `2`-pane Service Explorer (`4/8` ledger + dossier), `7`-column or `4`-column clean brand ledger.
- **Wide Desktop (`1440px`):** `max-w-[1280px]` centered editorial container with generous outer warm alabaster margins and expanded breathing room (`80px–96px` vertical section rhythm).

## SEO & Structured Metadata
- **Metadata API (`layout.tsx`):** Descriptive title (`VishwaKarma Capital Services | Insurance, Finance & Loan Advisory`), meta description grounded verbatim in About copy, canonical base URL placeholder, and Open Graph/Twitter cards.
- **JSON-LD Schema:** `FinancialService` structured data listing verified service categories (`Insurance Services`, `Finance & Loan Services`), partner scope, and `[PLACEHOLDER]` contact/address fields (omitting fabricated ratings/reviews).
- **Crawlability:** Meaningful anchor links (`#about`, `#services`, `#emi-estimator`, `#auto-brands`, `#partners`, `#consultation`), clean `robots.txt` and `sitemap.xml`.

## Accessibility (WCAG AA)
- **Color Contrast Verification:**
  - `#0F2342` (Deep Heritage Navy) on `#F8F7F4` / `#FFFFFF` exceeds `14:1` (AAA).
  - `#2C3545` (Slate Charcoal) on `#F8F7F4` / `#FFFFFF` exceeds `11:1` (AAA).
  - `#FFFFFF` on `#0F2342` exceeds `14:1` (AAA).
  - `#A67C37` (Antique Brass) is reserved for decorative hairlines, borders, graphic bars, and accent indicators (or paired on `#0F2342` dark navy where contrast passes cleanly); any small brass-toned text on light backgrounds uses an accessible dark-brass companion (`#7D5B22`, `>= 4.5:1`) or `#0F2342`.
- **Keyboard & ARIA Compliance:**
  - Nav dropdowns support click, Escape close, outside-click dismissal, and `aria-expanded` / `aria-controls`.
  - Service Explorer uses `role="tablist"`, `role="tab"`, `aria-selected`, and `role="tabpanel"` (plus `aria-expanded` on mobile accordion headers).
  - Form inputs include explicit `<label>` associations, `aria-invalid`, and `aria-live="polite"` validation/confirmation messages.
  - Visible `2px` `#0F2342` focus rings (`focus-visible:outline`) on every interactive control.

## Core Web Vitals & Performance Targets
- **LCP (`< 2.0s`):** Text-first asymmetric hero rendered directly in initial HTML without hero images, video, or JS-blocked animations.
- **CLS (`< 0.05`):** Zero layout shift via `next/font/google` size-adjusted fallbacks, fixed-height interactive containers, and `tabular-nums` on dynamic EMI readouts.
- **INP (`< 100ms`):** Pure synchronous client calculations for EMI and tab switching; zero external charting libraries or heavy runtime dependencies.
- **Asset Discipline:** Crisp SVG brand/editorial marks only where needed; no large stock photography or unoptimized scripts.
