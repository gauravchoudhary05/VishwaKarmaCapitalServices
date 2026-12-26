import { RevealSection } from "@/components/ui/RevealSection";
import { HOW_IT_WORKS_STEPS } from "@/data/content";

function StepIcon({ stepNumber }: Readonly<{ stepNumber: string }>) {
  if (stepNumber === "01") {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5">
        <path
          d="M4 5.5h12M4 10h8M4 14.5h10M15 11.5l2.5 2.5L15 16.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (stepNumber === "02") {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5">
        <rect x="4" y="3" width="12" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M7 7.5h6M7 10.5h6M7 13.5h3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5">
      <circle cx="10" cy="10" r="6.8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="m7.2 10.2 2 2 3.8-4.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-b border-hairline bg-surface"
    >
      <RevealSection className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
              <p className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase">
                Advisory Process
              </p>
            </div>
            <h2
              id="how-it-works-heading"
              className="mt-3 font-serif text-2xl leading-tight font-medium tracking-[-0.02em] text-navy md:text-3xl"
            >
              How It Works
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-charcoal">
            Structured comparison, clear terms, and coordinated paperwork across
            insurers, banks, and NBFCs.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <li key={step.stepNumber} className="relative flex">
              <div className="flex w-full flex-col justify-between rounded-lg border border-hairline bg-alabaster/55 p-6 transition-all duration-200 hover:border-navy/25 hover:bg-alabaster">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface text-navy">
                      <StepIcon stepNumber={step.stepNumber} />
                    </span>
                    <span className="font-serif text-sm font-medium text-brass-text tabular-nums">
                      Step {step.stepNumber}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-medium tracking-[-0.015em] text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                    {step.description}
                  </p>
                </div>

                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mt-4 inline-flex items-center text-xs font-medium text-brass-text md:hidden"
                  >
                    Next step &darr;
                  </span>
                )}
              </div>

              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -right-4 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-surface text-xs text-brass-text md:inline-flex"
                >
                  &rarr;
                </span>
              )}
            </li>
          ))}
        </ol>
      </RevealSection>
    </section>
  );
}
