"use client";

import { useState } from "react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import {
  buildWhatsAppUrl,
  FINANCE_SECTION,
  HERO_CONTENT,
  INSURANCE_SECTION,
  type ServiceCategory,
  type ServiceOffering,
} from "@/data/content";
import { useServiceSelection } from "@/lib/selection-context";

export function HeroAbout() {
  const { requestConsultationForService, selectEmiLoan } =
    useServiceSelection();
  const [selectorTab, setSelectorTab] = useState<ServiceCategory>("insurance");
  const [selectedIds, setSelectedIds] = useState<{
    insurance: string;
    finance: string;
  }>({
    insurance: INSURANCE_SECTION.services[0].id,
    finance: FINANCE_SECTION.services[0].id,
  });

  const activeServices: readonly ServiceOffering[] =
    selectorTab === "insurance"
      ? INSURANCE_SECTION.services
      : FINANCE_SECTION.services;
  const activeService =
    activeServices.find((item) => item.id === selectedIds[selectorTab]) ??
    activeServices[0];

  function handleChipSelect(serviceId: string) {
    setSelectedIds((prev) => ({
      ...prev,
      [selectorTab]: serviceId,
    }));
  }

  function handleCallbackFromSelector() {
    requestConsultationForService(activeService.id);
    const target = document.getElementById("consultation");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleEmiFromSelector() {
    selectEmiLoan(activeService.id);
    const target = document.getElementById("emi-estimator");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-hairline bg-navy"
      style={{
        backgroundImage:
          "radial-gradient(640px circle at 88% 12%, rgba(212, 175, 106, 0.14), transparent 64%), linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 48px 48px, 48px 48px",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-5 py-7 sm:py-12 md:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#D4AF6A]" />
              <p className="text-[11px] font-semibold tracking-[0.1em] text-[#D4AF6A] uppercase sm:text-xs">
                {HERO_CONTENT.eyebrow}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="mt-3.5 font-serif text-[1.72rem] leading-[1.14] font-medium tracking-[-0.025em] text-alabaster sm:mt-4 sm:text-[2.45rem] lg:text-[3rem]"
            >
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-3.5 max-w-[56ch] text-sm leading-[1.65] text-[#DCE2EB] sm:mt-4 sm:text-base">
              {HERO_CONTENT.summary}
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center rounded-lg border border-[#C59B4E] bg-[#C59B4E] px-6 py-3 text-sm font-semibold text-navy shadow-[0_10px_24px_-8px_rgba(0,0,0,0.4)] transition-colors hover:bg-[#d3ab5f] sm:py-3.5"
              >
                Request Consultation
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello VishwaKarma Capital Services, I would like advisory guidance regarding your insurance and loan services.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/[0.06] px-6 py-3 text-sm font-medium text-alabaster transition-colors hover:border-white/60 hover:bg-white/[0.12] sm:py-3.5"
              >
                WhatsApp Advisory
              </a>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#B8C2D1] sm:mt-5">
              {HERO_CONTENT.trustCaption}
            </p>
          </div>

          <aside
            aria-label="Quick Advisory Selector"
            className="overflow-hidden rounded-xl border border-white/15 border-t-2 border-t-[#C59B4E] bg-surface text-charcoal shadow-[0_24px_50px_-14px_rgba(0,0,0,0.45)] lg:col-span-6"
          >
            <div className="border-b border-hairline px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-serif text-xl font-medium tracking-[-0.015em] text-navy sm:text-2xl">
                  What are you planning today?
                </h2>

                <div
                  role="tablist"
                  aria-label="Quick advisory categories"
                  className="inline-flex w-fit rounded-lg border border-hairline bg-alabaster p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectorTab === "insurance"}
                    onClick={() => setSelectorTab("insurance")}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selectorTab === "insurance"
                        ? "bg-navy text-surface"
                        : "text-charcoal hover:text-navy"
                    }`}
                  >
                    Insurance
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectorTab === "finance"}
                    onClick={() => setSelectorTab("finance")}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selectorTab === "finance"
                        ? "bg-navy text-surface"
                        : "text-charcoal hover:text-navy"
                    }`}
                  >
                    Finance &amp; Loans
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap gap-2">
                {activeServices.map((service) => {
                  const isSelected = service.id === activeService.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleChipSelect(service.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isSelected
                          ? "border-navy bg-navy text-surface"
                          : "border-hairline bg-alabaster/70 text-navy hover:border-navy/40 hover:bg-alabaster"
                      }`}
                    >
                      <ServiceIcon
                        serviceId={service.id}
                        className="h-3.5 w-3.5 shrink-0"
                      />
                      <span>{service.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-lg border border-hairline bg-alabaster/55 p-4 sm:mt-5 sm:p-5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-brass/40 bg-surface text-navy">
                    <ServiceIcon serviceId={activeService.id} />
                  </span>
                  <h3 className="font-serif text-lg font-medium text-navy sm:text-xl">
                    {activeService.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  {activeService.highlight}
                </p>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href="#consultation"
                    onClick={handleCallbackFromSelector}
                    className="inline-flex items-center justify-center rounded-lg border border-navy bg-navy px-4 py-2.5 text-xs font-semibold text-surface transition-colors hover:bg-[#19335c] sm:text-sm"
                  >
                    Request Callback for {activeService.title}
                  </a>

                  {activeService.category === "finance" && (
                    <a
                      href="#emi-estimator"
                      onClick={handleEmiFromSelector}
                      className="inline-flex items-center justify-center rounded-lg border border-navy/30 bg-surface px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-alabaster sm:text-sm"
                    >
                      Estimate EMI &rarr;
                    </a>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div className="border-t border-hairline bg-surface text-charcoal">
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
