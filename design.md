# Design System & Aesthetic Specification (`design.md`)

## Aesthetic Direction
- **Theme:** Bespoke Indian private-wealth editorial aesthetic — discreet, structured, authoritative, and calm.
- **Visual Metaphor:** Fine private-bank briefing dossier printed on warm archival paper with crisp hairline grids, poised serif typography, and deliberate negative space.

## Color Palette
- **Background — Warm Alabaster:** `#F8F7F4` (primary canvas across page sections)
- **Surface — Crisp White:** `#FFFFFF` (dossier panes, interactive EMI panel, consultation form container, dropdown surfaces)
- **Primary — Deep Heritage Navy:** `#0F2342` (primary headings, primary action buttons, footer band, active ledger emphasis)
- **Body Text — Slate Charcoal:** `#2C3545` (paragraphs, service bullet points, form labels, secondary descriptions)
- **Border — Muted Hairline:** `#E2DFD7` (all `1px` structural dividers, ledger cells, input borders, section rules)
- **Accent — Restrained Antique Brass:** `#A67C37` (section eyebrow rules, active tab underline, thin index markers, interest bar segment; never used for long body copy on light backgrounds to maintain WCAG AA contrast)

## Typography
- **Display & Headings:** `Newsreader` (editorial serif, weights `400`, `500`, `600`, italic accent optional for single subtitle line)
  - Tight heading tracking: `-0.025em` for `h1` (`clamp(2.25rem, 4vw, 3.5rem)`), `-0.02em` for `h2` (`clamp(1.75rem, 2.8vw, 2.5rem)`), `-0.015em` for `h3`.
  - Balanced line-height: `1.12` (`h1`), `1.2` (`h2`–`h3`).
- **UI & Body Copy:** `Plus Jakarta Sans` (clean geometric sans, weights `400`, `500`, `600`)
  - Body size: `16px` (`1rem`), line-height `1.65`, comfortable measure `62ch–68ch`.
  - Micro-eyebrows & table labels: `12px` uppercase, `0.08em` tracking, `#2C3545` or `#0F2342` with `#A67C37` leading hairline rule.
- **Numerals:** Enforce `font-variant-numeric: tabular-nums` on all EMI figures, interest percentages, tenure readouts, and `01`–`08` service index markers.

## Layout & Component Architecture
- **Spacing & Rhythm:** Generous section padding (`64px` mobile / `96px` desktop), `1280px` max content width, crisp `1px solid #E2DFD7` horizontal rules dividing macro sections.
- **Sticky Top Navigation:**
  - Single horizontal bar (`72px` height) on `#F8F7F4/95` backdrop with `1px solid #E2DFD7` bottom hairline (solid `#FFFFFF` panel on dropdown open).
  - Left: Editorial serif wordmark `VishwaKarma Capital Services`.
  - Center/Right: `About`, `Insurance` (clean hairline dropdown listing all 6 insurance services), `Finance & Loans` (clean hairline dropdown listing all 8 loan services), `EMI Estimator`, `Partners`, and sharp rectangular/lightly radiused (`2px`–`4px`) `#0F2342` `Request Callback` button.
- **Asymmetric Editorial Hero (`#about`):**
  - `12`-column split (`7` cols left / `5` cols right), strictly flat warm alabaster background (no centered gradient box).
  - Left: Thin antique brass hairline + eyebrow (`Insurance & Financial Advisory`), serif `h1` (`VishwaKarma Capital Services`), verbatim About paragraph, and two clean actions (`Request Consultation` solid `#0F2342` + `WhatsApp Advisory` hairline `#0F2342` outline).
  - Right: Crisp `#FFFFFF` hairline-bordered **Advisory Scope Index** (`1px solid #E2DFD7`) summarizing the exact breadth from `content.md`:
    - `06` Insurance Services (Life, Health, Medical, Vehicle, Flight, Term Plan)
    - `08` Finance & Loan Services (Auto, Home, Property, Business, Personal)
    - `14` Automotive Brands Supported
    - `10+` Partner Banks & `04` NBFC Partners
- **Interactive Service Explorer (`#services`):**
  - Avoids a repetitive wall of 14 identical cards by using a single focused editorial dossier.
  - Top Tab Bar: `Insurance Services (06)` | `Finance & Loan Services (08)` separated by hairline border and `2px solid #A67C37` / `#0F2342` active bottom rule.
  - Desktop Layout (`>= 1024px`): Left column (`5` cols) displays numbered hairline list rows (`01`–`06` or `01`–`08`); active row shows subtle `#FFFFFF` fill + `#A67C37` left hairline accent. Right column (`7` cols) displays a crisp `#FFFFFF` dossier card (`1px solid #E2DFD7`, zero drop shadow) with verbatim heading, verbatim overview paragraph, verbatim 3 key points with refined hairline/brass bullets, and contextual action row (`Request Callback` + `Estimate EMI` for Finance services).
  - Mobile & Tablet (`390px`–`768px`): Clean accordion stack inside the active tab so users expand one service at a time effortlessly.
- **Loan EMI Estimator (`#emi-estimator`):**
  - Hairline-framed `#FFFFFF` architectural module split `6/6` on desktop.
  - Left: Loan Type selector (matching the 8 Finance services), Loan Amount (`₹`) slider + direct numeric input, Interest Rate (`% p.a.`) slider + numeric input, Tenure slider + Years/Months toggle.
  - Right: Deep `#0F2342` summary header or crisp alabaster-inset ledger readout displaying `Monthly EMI` in large `Newsreader` `tabular-nums`, `Principal Amount`, `Total Interest Payable`, `Total Amount Payable`, dual-tone proportional hairline bar (`#0F2342` Principal vs `#A67C37` Interest), explicit indicative disclaimer, and `Discuss This Estimate` CTA.
- **Automotive Brands & Partner Grids (`#auto-brands`, `#partners`):**
  - **14 Automotive Brands:** Uniform monochrome/typographic hairline ledger grid (collapsed hairline borders, crisp hover tint `#FFFFFF` -> `#F8F7F4`, subtle vehicle category or exact PDF brand name centered/left-aligned in clean editorial typography without noisy color logos).
  - **Banking & NBFC Partners:** Structured two-part ledger:
    - `Partner Banks` in a clean `2`–`5`-column hairline grid for all 10 named banks, capped with a full-width editorial ledger footer row displaying `"And all other leading public and private sector banks"`.
    - `Finance Companies & NBFC Partners` in a balanced `4`-column (desktop) / `2`-column (mobile) hairline row for `Bajaj Finance`, `Tata Capital Finance`, `Shriram Finance`, and `SK Finance`.
- **Consultation & Footer (`#consultation`):**
  - Left (`5` cols): Direct contact block (`Phone`, `WhatsApp`, `Email`, `Office Address` `[PLACEHOLDER]` items with clean hairline dividers).
  - Right (`7` cols): Crisp `#FFFFFF` bordered callback form with sharp `2px–4px` input radii, `#E2DFD7` borders, `#0F2342` focus state, and high-contrast submit action.
  - Footer: Deep heritage navy (`#0F2342`) surface with warm alabaster text (`#F8F7F4`), subtle brass hairline accents, concise links, contact placeholders, and `[PLACEHOLDER: Regulatory Disclaimer]`.

## Strict "Never Use" List
- **No** purple, indigo, or blue gradients anywhere (no gradient backgrounds, no gradient buttons, no gradient text).
- **No** centered gradient hero boxes or dark SaaS/fintech aurora backdrops.
- **No** glowing borders, neon rings, glassmorphism (`backdrop-blur` cards), or animated light streaks.
- **No** floating drop-shadow cards (`box-shadow` stacks); rely exclusively on surface contrast (`#F8F7F4` vs `#FFFFFF`) and `1px solid #E2DFD7` hairlines.
- **No** generic 3-column Lucide icon feature grids or repetitive walls of 14 identical service cards.
- **No** fake statistics (e.g., fabricated AUM, client counts, approval percentages, or interest-rate promises) or invented testimonials.
- **No** stock AI illustrations, 3D renders, or generic corporate handshake photos.
