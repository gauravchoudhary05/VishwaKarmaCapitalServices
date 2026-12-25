"use client";

import { AUTOMOTIVE_SECTION } from "@/data/content";
import { useServiceSelection } from "@/lib/selection-context";

export function AutomotiveBrands() {
  const { selectService } = useServiceSelection();

  return (
    <section
      id="auto-brands"
      aria-labelledby="auto-brands-heading"
      className="border-b border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
              <p className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase">
                Motor Financing &amp; Insurance
              </p>
            </div>
            <h2
              id="auto-brands-heading"
              className="mt-4 font-serif text-3xl leading-[1.18] font-medium tracking-[-0.02em] text-navy md:text-4xl"
            >
              {AUTOMOTIVE_SECTION.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-charcoal">
              {AUTOMOTIVE_SECTION.intro}
            </p>

            <div className="mt-8 border-t border-hairline pt-6">
              <p className="text-xs font-semibold tracking-[0.08em] text-navy uppercase">
                Related Motor Offerings
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href="#services"
                  onClick={() => selectService("finance", "new-car-finance")}
                  className="rounded-[2px] border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy"
                >
                  New Car Finance
                </a>
                <a
                  href="#services"
                  onClick={() => selectService("finance", "used-car-finance")}
                  className="rounded-[2px] border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy"
                >
                  Used Car Finance
                </a>
                <a
                  href="#services"
                  onClick={() => selectService("finance", "refinance")}
                  className="rounded-[2px] border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy"
                >
                  Refinance
                </a>
                <a
                  href="#services"
                  onClick={() => selectService("insurance", "vehicle-insurance")}
                  className="rounded-[2px] border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy"
                >
                  Vehicle Insurance
                </a>
              </div>
            </div>
          </div>

          <div className="border border-hairline bg-surface lg:col-span-7">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
              <h3 className="font-sans text-xs font-semibold tracking-[0.08em] text-navy uppercase">
                Supported Manufacturers
              </h3>
              <span className="font-serif text-xs text-brass-text tabular-nums">
                {String(AUTOMOTIVE_SECTION.brands.length).padStart(2, "0")} Brands
              </span>
            </div>

            <ul className="grid grid-cols-2">
              {AUTOMOTIVE_SECTION.brands.map((brand, index) => {
                const indexLabel = String(index + 1).padStart(2, "0");
                const isLastRow = index >= AUTOMOTIVE_SECTION.brands.length - 2;
                const isLeftColumn = index % 2 === 0;
                return (
                  <li
                    key={brand}
                    className={`flex items-baseline gap-2.5 px-3.5 py-3.5 transition-colors hover:bg-alabaster/60 sm:gap-3.5 sm:px-5 sm:py-4 ${
                      !isLastRow ? "border-b border-hairline" : ""
                    } ${isLeftColumn ? "border-r border-hairline" : ""}`}
                  >
                    <span className="font-serif text-xs text-brass-text tabular-nums">
                      {indexLabel}
                    </span>
                    <span className="font-serif text-[15px] leading-snug font-medium text-navy sm:text-[17px]">
                      {brand}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
