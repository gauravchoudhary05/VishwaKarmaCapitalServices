"use client";

import { PartnerLogoTile } from "@/components/ui/PartnerLogoTile";
import { RevealSection } from "@/components/ui/RevealSection";
import { AUTOMOTIVE_SECTION } from "@/data/content";
import { useServiceSelection } from "@/lib/selection-context";

export function AutomotiveBrands() {
  const { selectService } = useServiceSelection();

  return (
    <section
      id="auto-brands"
      aria-labelledby="auto-brands-heading"
      className="border-b border-white/10 bg-navy text-alabaster"
    >
      <RevealSection className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-20">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[66ch]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
              <p className="text-xs font-medium tracking-[0.08em] text-brass-light uppercase">
                Motor Financing &amp; Insurance
              </p>
            </div>
            <h2
              id="auto-brands-heading"
              className="mt-4 font-serif text-3xl leading-[1.18] font-medium tracking-[-0.02em] text-surface md:text-4xl"
            >
              {AUTOMOTIVE_SECTION.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#DCE2EB]">
              {AUTOMOTIVE_SECTION.intro}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap">
            <a
              href="#services"
              onClick={() => selectService("finance", "new-car-finance")}
              className="rounded-lg border border-brass/40 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-surface transition-colors hover:border-brass-light hover:bg-white/[0.12]"
            >
              New Car Finance
            </a>
            <a
              href="#services"
              onClick={() => selectService("finance", "used-car-finance")}
              className="rounded-lg border border-brass/40 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-surface transition-colors hover:border-brass-light hover:bg-white/[0.12]"
            >
              Used Car Finance
            </a>
            <a
              href="#services"
              onClick={() => selectService("finance", "refinance")}
              className="rounded-lg border border-brass/40 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-surface transition-colors hover:border-brass-light hover:bg-white/[0.12]"
            >
              Refinance
            </a>
            <a
              href="#services"
              onClick={() => selectService("insurance", "vehicle-insurance")}
              className="rounded-lg border border-brass/40 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-surface transition-colors hover:border-brass-light hover:bg-white/[0.12]"
            >
              Vehicle Insurance
            </a>
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
          {AUTOMOTIVE_SECTION.brandItems.map((brand) => (
            <li key={brand.name}>
              <PartnerLogoTile item={brand} darkContext />
            </li>
          ))}
        </ul>
      </RevealSection>
    </section>
  );
}
