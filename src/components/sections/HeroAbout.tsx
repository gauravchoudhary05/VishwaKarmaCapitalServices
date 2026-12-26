"use client";

import {
  ABOUT_CONTENT,
  AUTOMOTIVE_SECTION,
  buildWhatsAppUrl,
  FINANCE_SECTION,
  HERO_CONTENT,
  INSURANCE_SECTION,
  PARTNERS_SECTION,
} from "@/data/content";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { useServiceSelection } from "@/lib/selection-context";

function padCount(count: number): string {
  return String(count).padStart(2, "0");
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function HeroAbout() {
  const { setActiveTab } = useServiceSelection();

  const insuranceCount = padCount(INSURANCE_SECTION.services.length);
  const financeCount = padCount(FINANCE_SECTION.services.length);
  const autoCount = padCount(AUTOMOTIVE_SECTION.brandItems.length);
  const partnerCount = `${padCount(
    PARTNERS_SECTION.partnerBankItems.length +
      PARTNERS_SECTION.nbfcPartnerItems.length,
  )}+`;

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="border-b border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
              <p className="text-xs font-semibold tracking-[0.08em] text-brass-text uppercase">
                {HERO_CONTENT.eyebrow}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-serif text-[2.15rem] leading-[1.12] font-medium tracking-[-0.025em] text-navy sm:text-[2.75rem] lg:text-[3.35rem]"
            >
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-3 font-serif text-lg text-charcoal italic md:text-xl">
              {ABOUT_CONTENT.heading}
            </p>

            <p className="mt-5 max-w-[62ch] text-base leading-[1.7] text-charcoal md:text-[17px]">
              {ABOUT_CONTENT.overview}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center rounded-lg border border-navy bg-navy px-6 py-3.5 text-sm font-medium text-surface shadow-[0_8px_20px_-6px_rgba(15,35,66,0.3)] transition-all hover:bg-[#19335c]"
              >
                Request Consultation
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello VishwaKarma Capital Services, I would like advisory guidance regarding your insurance and loan services.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-navy/30 bg-surface px-6 py-3.5 text-sm font-medium text-navy transition-all hover:border-navy hover:shadow-[0_8px_20px_-8px_rgba(15,35,66,0.14)]"
              >
                WhatsApp Advisory
              </a>
            </div>
          </div>

          <aside
            aria-label="Advisory Scope"
            className="overflow-hidden rounded-lg border border-navy bg-navy text-alabaster shadow-[0_18px_40px_-14px_rgba(15,35,66,0.32)] lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 border-t-2 border-t-brass px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brass" />
                <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-surface uppercase">
                  Advisory Scope
                </h2>
              </div>
              <span className="font-serif text-xs text-brass-light italic">
                All under one roof
              </span>
            </div>

            <ul className="divide-y divide-white/10">
              <li>
                <a
                  href="#services"
                  onClick={() => setActiveTab("insurance")}
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brass/35 bg-white/[0.04] text-brass-light">
                      <ServiceIcon serviceId="health-insurance" className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-surface">
                        <span className="mr-2 font-serif text-base font-medium text-brass-light tabular-nums">
                          {insuranceCount}
                        </span>
                        {INSURANCE_SECTION.heading}
                      </p>
                      <p className="mt-0.5 text-xs text-[#D5DCE6]">
                        Life, Health, Medical, Vehicle, Flight, Term Plan
                      </p>
                    </div>
                  </div>
                  <span className="text-brass-light">
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  onClick={() => setActiveTab("finance")}
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brass/35 bg-white/[0.04] text-brass-light">
                      <ServiceIcon serviceId="home-loan" className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-surface">
                        <span className="mr-2 font-serif text-base font-medium text-brass-light tabular-nums">
                          {financeCount}
                        </span>
                        {FINANCE_SECTION.heading}
                      </p>
                      <p className="mt-0.5 text-xs text-[#D5DCE6]">
                        Auto, Refinance, Home, Property, Business, Personal, Commercial
                      </p>
                    </div>
                  </div>
                  <span className="text-brass-light">
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="#auto-brands"
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brass/35 bg-white/[0.04] text-brass-light">
                      <ServiceIcon serviceId="new-car-finance" className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-surface">
                        <span className="mr-2 font-serif text-base font-medium text-brass-light tabular-nums">
                          {autoCount}
                        </span>
                        {AUTOMOTIVE_SECTION.heading}
                      </p>
                      <p className="mt-0.5 text-xs text-[#D5DCE6]">
                        Mass-market, electric, and luxury car brands
                      </p>
                    </div>
                  </div>
                  <span className="text-brass-light">
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="#partners"
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brass/35 bg-white/[0.04] text-brass-light">
                      <ServiceIcon serviceId="commercial-property-finance" className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-surface">
                        <span className="mr-2 font-serif text-base font-medium text-brass-light tabular-nums">
                          {partnerCount}
                        </span>
                        {PARTNERS_SECTION.heading}
                      </p>
                      <p className="mt-0.5 text-xs text-[#D5DCE6]">
                        Public &amp; private sector banks and NBFC partners
                      </p>
                    </div>
                  </div>
                  <span className="text-brass-light">
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>
            </ul>

            <div className="flex items-center justify-between border-t border-white/10 bg-[#0A1930] px-6 py-3 text-xs text-[#D5DCE6]">
              <span>Compare plans &middot; Transparent terms</span>
              <a
                href="#emi-estimator"
                className="font-medium text-brass-light underline-offset-4 hover:underline"
              >
                Estimate EMI &rarr;
              </a>
            </div>
          </aside>
        </div>
      </div>

      <div className="border-t border-hairline bg-surface">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-x divide-y divide-hairline px-0 md:grid-cols-4 md:divide-y-0 md:px-8">
          {HERO_CONTENT.trustBar.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-center gap-2.5 px-4 py-4 md:px-6"
            >
              <span className="font-serif text-xl font-medium text-navy tabular-nums md:text-2xl">
                {item.value}
              </span>
              <span className="text-xs font-medium tracking-[0.02em] text-charcoal md:text-sm">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
