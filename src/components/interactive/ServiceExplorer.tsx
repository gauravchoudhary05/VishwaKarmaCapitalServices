"use client";

import { useState } from "react";
import { RevealSection } from "@/components/ui/RevealSection";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import {
  FINANCE_SECTION,
  INSURANCE_SECTION,
  type ServiceCategory,
  type ServiceOffering,
} from "@/data/content";
import { useServiceSelection } from "@/lib/selection-context";

function ChevronIcon({ expanded }: Readonly<{ expanded: boolean }>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
        expanded ? "rotate-180" : ""
      }`}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

function ServiceActions({
  service,
}: Readonly<{
  service: ServiceOffering;
}>) {
  const { requestConsultationForService, selectEmiLoan } =
    useServiceSelection();

  function handleConsultationClick() {
    requestConsultationForService(service.id);
    const target = document.getElementById("consultation");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleEmiClick() {
    selectEmiLoan(service.id);
    const target = document.getElementById("emi-estimator");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="mt-8 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:flex-wrap sm:items-center">
      <a
        href="#consultation"
        onClick={handleConsultationClick}
        className="inline-flex items-center justify-center rounded-lg border border-navy bg-navy px-5 py-3 text-sm font-medium text-surface shadow-[0_6px_16px_-6px_rgba(15,35,66,0.28)] transition-colors hover:bg-[#19335c]"
      >
        Inquire about {service.title}
      </a>

      {service.category === "finance" && (
        <a
          href="#emi-estimator"
          onClick={handleEmiClick}
          className="inline-flex items-center justify-center rounded-lg border border-navy/30 bg-surface px-5 py-3 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-alabaster"
        >
          Estimate Monthly EMI
        </a>
      )}
    </div>
  );
}

export function ServiceExplorer() {
  const {
    activeTab,
    activeServiceId,
    selectionSeq,
    selectService,
    setActiveTab,
  } = useServiceSelection();
  const [collapsedState, setCollapsedState] = useState<{
    id: string;
    seq: number;
  } | null>(null);

  const currentSection =
    activeTab === "insurance" ? INSURANCE_SECTION : FINANCE_SECTION;
  const services: readonly ServiceOffering[] = currentSection.services;
  const activeService =
    services.find((item) => item.id === activeServiceId) ?? services[0];
  const totalLabel = String(services.length).padStart(2, "0");

  function handleTabSwitch(tab: ServiceCategory) {
    setCollapsedState(null);
    setActiveTab(tab);
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    tab: ServiceCategory,
  ) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const nextTab: ServiceCategory =
        tab === "insurance" ? "finance" : "insurance";
      handleTabSwitch(nextTab);
      const nextBtn = document.getElementById(`tab-${nextTab}`);
      nextBtn?.focus();
    }
  }

  function handleMobileToggle(serviceId: string) {
    const currentlyCollapsed =
      collapsedState?.id === serviceId && collapsedState?.seq === selectionSeq;
    if (activeService.id === serviceId && !currentlyCollapsed) {
      setCollapsedState({ id: serviceId, seq: selectionSeq });
      return;
    }
    setCollapsedState(null);
    selectService(activeTab, serviceId);
  }

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-hairline bg-alabaster"
    >
      <RevealSection className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-20">
        <div className="max-w-[70ch]">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
            <p className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase">
              Advisory Portfolio
            </p>
          </div>
          <h2
            id="services-heading"
            className="mt-4 font-serif text-3xl leading-[1.18] font-medium tracking-[-0.02em] text-navy md:text-4xl"
          >
            Insurance &amp; Financial Solutions
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex border-b border-hairline"
        >
          <button
            id="tab-insurance"
            type="button"
            role="tab"
            aria-selected={activeTab === "insurance"}
            aria-controls="panel-services"
            tabIndex={activeTab === "insurance" ? 0 : -1}
            onClick={() => handleTabSwitch("insurance")}
            onKeyDown={(event) => handleTabKeyDown(event, "insurance")}
            className={`relative -mb-px flex items-baseline gap-2.5 border-b-2 px-1 py-4 pr-6 text-left text-sm font-medium transition-colors sm:pr-8 sm:text-base ${
              activeTab === "insurance"
                ? "border-brass text-navy"
                : "border-transparent text-charcoal hover:text-navy"
            }`}
          >
            <span>{INSURANCE_SECTION.heading}</span>
            <span className="font-serif text-xs text-brass-text tabular-nums">
              06
            </span>
          </button>

          <button
            id="tab-finance"
            type="button"
            role="tab"
            aria-selected={activeTab === "finance"}
            aria-controls="panel-services"
            tabIndex={activeTab === "finance" ? 0 : -1}
            onClick={() => handleTabSwitch("finance")}
            onKeyDown={(event) => handleTabKeyDown(event, "finance")}
            className={`relative -mb-px flex items-baseline gap-2.5 border-b-2 px-6 py-4 text-left text-sm font-medium transition-colors sm:px-8 sm:text-base ${
              activeTab === "finance"
                ? "border-brass text-navy"
                : "border-transparent text-charcoal hover:text-navy"
            }`}
          >
            <span>{FINANCE_SECTION.heading}</span>
            <span className="font-serif text-xs text-brass-text tabular-nums">
              08
            </span>
          </button>
        </div>

        <div
          id="panel-services"
          role="tabpanel"
          aria-labelledby={
            activeTab === "insurance" ? "tab-insurance" : "tab-finance"
          }
          className="mt-8"
        >
          <p className="max-w-[68ch] text-base leading-[1.7] text-charcoal">
            {currentSection.intro}
          </p>

          <div className="mt-8 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="overflow-hidden rounded-lg border border-hairline bg-surface shadow-[0_8px_24px_-10px_rgba(15,35,66,0.06)] lg:col-span-5">
              <div className="border-b border-hairline bg-alabaster/60 px-5 py-3">
                <p className="text-xs font-semibold tracking-[0.08em] text-navy uppercase">
                  {currentSection.heading} Index ({totalLabel})
                </p>
              </div>
              <ul className="divide-y divide-hairline">
                {services.map((service) => {
                  const isActive = service.id === activeService.id;
                  return (
                    <li key={service.id}>
                      <button
                        type="button"
                        aria-current={isActive ? "true" : undefined}
                        onClick={() => selectService(activeTab, service.id)}
                        className={`flex w-full items-center justify-between gap-4 border-l-2 px-5 py-3.5 text-left transition-colors ${
                          isActive
                            ? "border-l-brass bg-alabaster/70 text-navy"
                            : "border-l-transparent bg-surface text-charcoal hover:bg-alabaster/40 hover:text-navy"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                              isActive
                                ? "border-brass/40 bg-surface text-navy"
                                : "border-hairline bg-alabaster/50 text-charcoal"
                            }`}
                          >
                            <ServiceIcon serviceId={service.id} />
                          </span>
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-serif text-xs text-brass-text tabular-nums">
                              {service.indexLabel}
                            </span>
                            <span
                              className={`text-sm ${
                                isActive ? "font-semibold" : "font-medium"
                              }`}
                            >
                              {service.title}
                            </span>
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`text-xs ${
                            isActive ? "text-navy" : "text-transparent"
                          }`}
                        >
                          &rarr;
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <article className="rounded-lg border border-hairline bg-surface p-8 shadow-[0_14px_34px_-12px_rgba(15,35,66,0.1)] lg:col-span-7 lg:p-10">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-brass/40 bg-alabaster text-navy">
                    <ServiceIcon serviceId={activeService.id} />
                  </span>
                  <span className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase tabular-nums">
                    {activeService.indexLabel} / {totalLabel}
                  </span>
                </div>
                <span className="text-xs font-medium text-charcoal">
                  {currentSection.heading}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-3xl leading-[1.2] font-medium tracking-[-0.02em] text-navy">
                {activeService.title}
              </h3>

              <p className="mt-4 text-base leading-[1.7] text-charcoal">
                {activeService.overview}
              </p>

              <div className="mt-7 border-t border-hairline pt-6">
                <p className="text-xs font-semibold tracking-[0.08em] text-navy uppercase">
                  Key Coverage &amp; Features
                </p>
                <ul className="mt-4 space-y-3">
                  {activeService.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-charcoal md:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ServiceActions service={activeService} />
            </article>
          </div>

          <div className="mt-6 overflow-hidden rounded-lg border border-hairline bg-surface shadow-[0_8px_24px_-10px_rgba(15,35,66,0.08)] divide-y divide-hairline lg:hidden">
            {services.map((service) => {
              const isCollapsed =
                collapsedState?.id === service.id &&
                collapsedState?.seq === selectionSeq;
              const isExpanded =
                activeService.id === service.id && !isCollapsed;
              return (
                <div key={service.id}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`accordion-panel-${service.id}`}
                    onClick={() => handleMobileToggle(service.id)}
                    className={`flex w-full items-center justify-between gap-3 border-l-2 px-4 py-4 text-left transition-colors ${
                      isExpanded
                        ? "border-l-brass bg-surface text-navy"
                        : "border-l-transparent bg-surface text-charcoal"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairline bg-alabaster text-navy">
                        <ServiceIcon serviceId={service.id} />
                      </span>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-serif text-xs text-brass-text tabular-nums">
                          {service.indexLabel}
                        </span>
                        <span className="font-serif text-lg font-medium text-navy">
                          {service.title}
                        </span>
                      </div>
                    </div>
                    <ChevronIcon expanded={isExpanded} />
                  </button>

                  {isExpanded && (
                    <div
                      id={`accordion-panel-${service.id}`}
                      className="border-t border-hairline bg-alabaster/40 px-4 py-5"
                    >
                      <p className="text-sm leading-[1.7] text-charcoal">
                        {service.overview}
                      </p>

                      <ul className="mt-4 space-y-2.5 border-t border-hairline pt-4">
                        {service.keyPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <ServiceActions service={service} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
