# Product Requirements Document (`prd.md`)

## Product Overview
- **Product:** Official advisory web presence for **VishwaKarma Capital Services** — presenting its 6 insurance offerings, 8 finance & loan offerings, 14 automotive brand partnerships, 10+ banking partners, and 4 NBFC partners in a calm, high-trust editorial experience.
- **Core Value Proposition:** Help clients compare plans, choose transparent terms, and complete documentation smoothly—all under one roof.

## Target Audience (India)
- **Individuals:** Salaried professionals and self-employed individuals seeking term protection, personal medical/health coverage, travel/flight cover, or collateral-free personal loans.
- **Families:** Households planning long-term savings, children's education, retirement readiness, family floater health cover, or home purchase/construction/renovation.
- **MSMEs & Business Owners:** Proprietors, partnerships, MSMEs, companies, and real estate investors requiring working capital, business term loans, Loans Against Property, or commercial property financing.
- **Car Buyers & Existing Vehicle Owners:** Buyers financing brand-new or pre-owned cars (mass-market, EV, or luxury across 14 brands), securing comprehensive motor insurance, or refinancing existing vehicle/asset loans.

## Site Map & Information Architecture
- **Sticky Global Header:**
  - Brand wordmark (`VishwaKarma Capital Services`)
  - `About` (anchor `#about`)
  - `Insurance` dropdown menu linking directly to and activating any of the 6 Insurance Services
  - `Finance & Loans` dropdown menu linking directly to and activating any of the 8 Finance & Loan Services
  - `EMI Estimator` (anchor `#emi-estimator`)
  - `Partners` (anchor `#partners` covering Automotive Brands + Banking & NBFC Partners)
  - Primary CTA button: `Request Callback` (anchor `#consultation`)
- **Single-Page Editorial Flow (`/`):**
  - **1. Asymmetric Editorial Hero & About Overview (`#about`):** Brand positioning, verbatim About overview, primary Consultation CTA, WhatsApp CTA, and factual Advisory Scope summary panel.
  - **2. Interactive Service Explorer (`#services`):** Tabbed switcher (`Insurance Services` [6] vs. `Finance & Loan Services` [8]) displaying one focused service dossier at a time on desktop and clean accordions on mobile.
  - **3. Loan EMI Estimator (`#emi-estimator`):** Interactive INR loan calculator with loan-type presets and pre-filled consultation handoff.
  - **4. Automotive Brands We Work With (`#auto-brands`):** Structured ledger grid of all 14 supported vehicle manufacturers.
  - **5. Banking & Finance Partners (`#partners`):** Two-tier partner ledger showcasing the 10 named Partner Banks + general public/private sector bank network note, alongside the 4 Finance Companies & NBFC Partners.
  - **6. Consultation & Callback Section (`#consultation`):** Lead-capture callback request form paired with direct phone, email, office address, and WhatsApp placeholders.
  - **7. Editorial Footer:** Quick navigation, contact placeholders, and regulatory disclaimer placeholder.

## Lead-Capture Goals
- **Primary Conversion — Consultation / Callback Request Form:**
  - Fields: Full Name (required), Phone / WhatsApp Number (required, Indian 10-digit validation), Email (optional), Service Category (`Insurance` or `Finance & Loans`), Specific Service (auto-populated when triggered from Service Explorer or EMI Estimator), City / Remarks (optional).
  - Behavior: Client-side validation with clear inline feedback and an immediate submission confirmation state summarizing the selected service (plus clean submission interface ready for webhook/email backend hookup).
- **Secondary Conversion — Direct WhatsApp & Phone CTAs:**
  - Prominent WhatsApp CTA in Hero, Service Explorer, and Consultation section using `[PLACEHOLDER: WhatsApp Number]`, pre-filling an inquiry message referencing the selected service or EMI estimate.
  - Direct click-to-call (`[PLACEHOLDER: Phone Number]`) and email (`[PLACEHOLDER: Email Address]`) links in Consultation and Footer sections.

## Interactive Features
- **Tabbed & Accordion Service Explorer:**
  - Switches cleanly between `Insurance Services` (6) and `Finance & Loan Services` (8).
  - Selecting a service from the header dropdown or desktop index highlights its verbatim overview, 3 key points, and contextual CTAs (`Request Callback for [Service]` and, for loan products, `Estimate EMI`).
  - Collapses to accessible single-open accordions at mobile/tablet widths (`390px`–`768px`) to prevent scrolling through 14 stacked cards.
- **Loan EMI Estimator (INR):**
  - Presets aligned with offered loan categories (`New Car Finance`, `Used Car Finance`, `Refinance`, `Home Loan`, `Property Loan (Loan Against Property)`, `Business Loan`, `Personal Loan`, `Commercial Property Finance`).
  - Controls: Loan Amount (`₹` formatted in `en-IN` Lakhs/Crores), Annual Interest Rate (`% p.a.`), and Tenure (Months/Years).
  - Outputs: Monthly EMI, Total Interest Payable, Total Amount Payable, visual Principal vs. Interest ratio bar, explicit "Indicative estimate only; final terms depend on lender assessment" disclaimer, and a "Discuss This Estimate" button that scrolls to and pre-fills the callback form.

## Explicit Out-of-Scope Items
- No user registration, client login, password reset, or customer dashboard/portal.
- No live loan underwriting, automated eligibility scoring, or credit bureau (CIBIL/Experian) integration.
- No KYC/PAN/Aadhaar document upload or digital signature workflows.
- No real-time insurer/bank API rate fetching, instant policy issuance, or payment gateway integration.
- No fabricated metrics, approval guarantees, fake customer reviews, or blog/CMS editorial articles beyond `content.md`.
