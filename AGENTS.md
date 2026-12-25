# Agent Operating Rules (`AGENTS.md`)

## Core Governance
- **Design Fidelity:** Always adhere strictly to `design.md` — exact palette (`#F8F7F4`, `#FFFFFF`, `#0F2342`, `#2C3545`, `#E2DFD7`, `#A67C37`), `Newsreader` + `Plus Jakarta Sans` pairing, `tabular-nums` for numbers, hairline surfaces, and the strict "Never Use" list.
- **Content Fidelity:** Always pull copy strictly from `content.md`. Do not paraphrase, embellish, or invent marketing slogans, statistics, testimonials, or unverified interest rates.
- **Placeholder Integrity:** Keep `[PLACEHOLDER: ...]` tags visible and intact for missing phone, WhatsApp, email, office address, and regulatory disclaimer fields until real values are supplied.

## Build Workflow
- **One Task at a Time:** Execute `tasks.md` strictly in sequence (Milestone 1 through Milestone 8). Complete and verify the active milestone before starting the next.
- **Approval Gate:** Never start writing application code until the 6 planning markdown files (`content.md`, `prd.md`, `trd.md`, `design.md`, `AGENTS.md`, `tasks.md`) are explicitly approved by the user.
- **Scope Discipline:** Stay strictly within `prd.md` boundaries (no login flows, no underwriting APIs, no payment gateways).

## Code Hygiene
- **Zero Lorem Ipsum:** Never write `lorem ipsum` or dummy filler text in components, tests, or metadata.
- **Zero Meta-Comments:** Never leave explanatory AI comments (`// Added per user request`, `// Render section here`) or dead/commented-out code blocks. Keep code concise, typed, and self-documenting.
- **Single Source of Data:** Import all service, brand, and partner copy from `src/data/content.ts` rather than hardcoding text inside UI components.

## Verification Standards
- **Dual-Viewport Browser Inspection:** Inspect every completed section and milestone in the built-in browser at both **`1440px`** (desktop) and **`390px`** (mobile) viewports (also verify `768px` tablet and `1280px` desktop transitions when layouts change).
- **Mandatory Checks per Milestone:**
  - Zero horizontal scroll / overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
  - Zero clipped text, overlapping dropdowns, or misaligned tabular columns.
  - All interactive states (`Insurance` vs `Finance` tabs, mobile accordions, nav dropdowns, EMI estimator updates, callback form validation) work without console or hydration errors.
  - Production typecheck (`tsc --noEmit`) and build (`npm run build`) pass cleanly before marking Milestone 8 complete.
