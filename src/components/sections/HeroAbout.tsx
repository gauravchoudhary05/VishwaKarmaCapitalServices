"use client";

import {
  ABOUT_CONTENT,
  AUTOMOTIVE_SECTION,
  BRAND,
  buildWhatsAppUrl,
  FINANCE_SECTION,
  INSURANCE_SECTION,
  PARTNERS_SECTION,
} from "@/data/content";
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
  const autoCount = padCount(AUTOMOTIVE_SECTION.brands.length);
  const banksCount = `${padCount(PARTNERS_SECTION.partnerBanks.length)}+`;
  const nbfcCount = padCount(PARTNERS_SECTION.nbfcPartners.length);

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="border-b border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
              <p className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase">
                Insurance &amp; Financial Advisory
              </p>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-serif text-[2.25rem] leading-[1.12] font-medium tracking-[-0.025em] text-navy sm:text-[2.75rem] lg:text-[3.5rem]"
            >
              {BRAND.name}
            </h1>

            <p className="mt-3 font-serif text-lg text-charcoal italic md:text-xl">
              {ABOUT_CONTENT.heading}
            </p>

            <p className="mt-6 max-w-[62ch] text-base leading-[1.7] text-charcoal md:text-[17px]">
              {ABOUT_CONTENT.overview}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center rounded-[2px] border border-navy bg-navy px-6 py-3.5 text-sm font-medium text-surface transition-colors hover:bg-[#19335c]"
              >
                Request Consultation
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello VishwaKarma Capital Services, I would like advisory guidance regarding your insurance and loan services.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-[2px] border border-navy bg-transparent px-6 py-3.5 text-sm font-medium text-navy transition-colors hover:bg-surface"
              >
                WhatsApp Advisory
              </a>
            </div>
          </div>

          <aside
            aria-label="Advisory Scope Index"
            className="border border-hairline bg-surface lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
              <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-navy uppercase">
                Advisory Scope
              </h2>
              <span className="font-serif text-xs text-brass-text italic">
                All under one roof
              </span>
            </div>

            <ul className="divide-y divide-hairline">
              <li>
                <a
                  href="#services"
                  onClick={() => setActiveTab("insurance")}
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-alabaster"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-2xl font-medium text-navy tabular-nums">
                      {insuranceCount}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {INSURANCE_SECTION.heading}
                      </p>
                      <p className="mt-0.5 text-xs text-charcoal">
                        Life, Health, Medical, Vehicle, Flight, Term Plan
                      </p>
                    </div>
                  </div>
                  <span className="text-navy">
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  onClick={() => setActiveTab("finance")}
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-alabaster"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-2xl font-medium text-navy tabular-nums">
                      {financeCount}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {FINANCE_SECTION.heading}
                      </p>
                      <p className="mt-0.5 text-xs text-charcoal">
                        Auto, Refinance, Home, Property, Business, Personal, Commercial
                      </p>
                    </div>
                  </div>
                  <span className="text-navy">
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="#auto-brands"
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-alabaster"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-2xl font-medium text-navy tabular-nums">
                      {autoCount}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {AUTOMOTIVE_SECTION.heading}
                      </p>
                      <p className="mt-0.5 text-xs text-charcoal">
                        Mass-market, electric, and luxury car brands
                      </p>
                    </div>
                  </div>
                  <span className="text-navy">
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="#partners"
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-alabaster"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-2xl font-medium text-navy tabular-nums">
                      {banksCount}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {PARTNERS_SECTION.heading}
                      </p>
                      <p className="mt-0.5 text-xs text-charcoal">
                        Public &amp; private sector banks and {nbfcCount} NBFC partners
                      </p>
                    </div>
                  </div>
                  <span className="text-navy">
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
