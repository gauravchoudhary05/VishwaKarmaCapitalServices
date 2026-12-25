# Build Milestones (`tasks.md`)

- [x] **Milestone 1: Scaffold Project, Fonts, Design Tokens & Typed Content Store**
  - Initialize Next.js (App Router) + TypeScript + Tailwind CSS in workspace root without overwriting `/docs` or planning markdown files.
  - Configure `Newsreader` + `Plus Jakarta Sans` via `next/font/google`, CSS palette tokens (`#F8F7F4`, `#FFFFFF`, `#0F2342`, `#2C3545`, `#E2DFD7`, `#A67C37`), `tabular-nums`, and `src/data/content.ts` containing 100% verbatim copy and `[PLACEHOLDER]` fields from `content.md`.
  - **Verify:** TypeScript compiles cleanly, dev server boots, and computed palette/font variables render in browser at `1440px` and `390px`.

- [x] **Milestone 2: Sticky Editorial Header, Dropdown Menus & Mobile Drawer**
  - Build `SiteHeader.tsx` with brand wordmark, `About`, `Insurance` dropdown (all 6 services), `Finance & Loans` dropdown (all 8 services), `EMI Estimator`, `Partners`, `Request Callback` CTA, and accessible `390px` mobile navigation drawer.
  - **Verify:** Keyboard/click dropdown opening, `Esc`/outside-click closing, and clean header alignment in browser at `1440px` and `390px` with zero wrap or overflow.

- [x] **Milestone 3: Asymmetric Editorial Hero & About Advisory Overview**
  - Build `HeroAbout.tsx` with flat warm alabaster asymmetric `7/5` split, verbatim `About VishwaKarma Capital Services` copy, `Request Consultation` + `WhatsApp Advisory` CTAs, and hairline-bordered factual Advisory Scope Index (`06` Insurance, `08` Finance, `14` Auto Brands, `10+` Banks & `04` NBFCs).
  - **Verify:** Inspect above-the-fold framing, typographic hierarchy, and contrast (no gradients/shadows) in browser at `1440px` and `390px`.

- [x] **Milestone 4: Interactive Insurance & Finance Service Explorer**
  - Build `ServiceExplorer.tsx` + `selection-context.tsx` featuring `Insurance Services (06)` vs `Finance & Loan Services (08)` tabs, indexed desktop ledger (`01`–`06` / `01`–`08`) + crisp `#FFFFFF` dossier panel, mobile accordion rows, and header dropdown deep-linking.
  - **Verify:** Confirm every single verbatim heading, paragraph, and 3 bullets across all 14 services; verify tab switching, dropdown jump-to-service, and mobile accordions at `1440px` and `390px`.

- [x] **Milestone 5: Interactive Loan EMI Estimator**
  - Build `lib/emi.ts` (`en-IN` formatting + reducing-balance formula) and `EmiEstimator.tsx` with 8 loan-type presets, principal/rate/tenure sliders and inputs, `tabular-nums` Monthly EMI / Total Interest / Total Payable readout, `#0F2342` vs `#A67C37` ratio bar, indicative disclaimer, and `Discuss This Estimate` handoff.
  - **Verify:** Cross-check EMI formula outputs against known reference numbers, confirm zero layout shift during input adjustments, and inspect layout at `1440px` and `390px`.

- [x] **Milestone 6: Automotive Brands & Banking/NBFC Partner Ledger Grids**
  - Build `AutomotiveBrands.tsx` (14 exact brands: Mahindra, Honda, Hyundai, Maruti Suzuki, Mercedes-Benz, Audi, Jaguar, JSW, MG, Volkswagen (VW), BMW, Kia, Toyota, VinFast) and `BankingPartners.tsx` (10 exact banks + `"And all other leading public and private sector banks"` + 4 exact NBFCs: Bajaj Finance, Tata Capital Finance, Shriram Finance, SK Finance).
  - **Verify:** Exact count/spelling audit against `content.md` and hairline grid alignment check at `1440px`, `768px`, and `390px`.

- [x] **Milestone 7: Consultation Callback Form, WhatsApp CTA & Footer**
  - Build `ConsultationForm.tsx` (validated fields, service & EMI pre-selection sync, clear confirmation state), contact `[PLACEHOLDER]` block, WhatsApp pre-filled CTA, and `SiteFooter.tsx` with `[PLACEHOLDER: Regulatory Disclaimer]`.
  - **Verify:** Test validation errors, form submission state, pre-fill handoff from Service Explorer & EMI Estimator, and footer spacing at `1440px` and `390px`.

- [x] **Milestone 8: SEO Metadata, Accessibility Audit & Production Build Check**
  - Add full SEO metadata (`layout.tsx`), `FinancialService` JSON-LD schema, `robots.ts`, and `sitemap.ts`; audit WCAG AA contrast, ARIA roles, keyboard focus order, and run `npm run lint` + `npx tsc --noEmit` + `npm run build` followed by a complete browser visual pass across `390px`, `768px`, `1280px`, and `1440px`.
  - **Verify:** Zero build/lint/console errors, zero horizontal overflow, and full fidelity to `content.md`, `prd.md`, `trd.md`, and `design.md`.
