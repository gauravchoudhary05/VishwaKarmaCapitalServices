"use client";

import { useState } from "react";
import { RevealSection } from "@/components/ui/RevealSection";
import {
  calculateEmi,
  clampNumber,
  formatInr,
  formatInrCompact,
  getLoanPreset,
  LOAN_PRESETS,
} from "@/lib/emi";
import { useServiceSelection } from "@/lib/selection-context";

interface LoanInputValues {
  readonly amount: number;
  readonly rate: number;
  readonly tenureMonths: number;
}

type TenureUnit = "years" | "months";
type DraftField = "amount" | "rate" | "tenure";

function EmiDonutChart({
  principalPercent,
  interestPercent,
}: Readonly<{
  principalPercent: number;
  interestPercent: number;
}>) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const principalLength = (principalPercent / 100) * circumference;
  const interestLength = (interestPercent / 100) * circumference;

  return (
    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 112 112"
        className="h-28 w-28 -rotate-90"
        role="img"
        aria-label={`Principal ${principalPercent}% and Interest ${interestPercent}%`}
      >
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="#E2DFD7"
          strokeWidth="12"
        />
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="#A67C37"
          strokeWidth="12"
          strokeDasharray={`${interestLength} ${circumference}`}
          strokeDashoffset={-principalLength}
          className="transition-all duration-300 ease-out"
        />
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="#0F2342"
          strokeWidth="12"
          strokeDasharray={`${principalLength} ${circumference}`}
          strokeDashoffset={0}
          className="transition-all duration-300 ease-out"
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-serif text-base font-semibold text-navy tabular-nums">
          {principalPercent}%
        </span>
        <span className="text-[10px] font-medium tracking-[0.04em] text-charcoal uppercase">
          Principal
        </span>
      </div>
    </div>
  );
}

export function EmiEstimator() {
  const { emiLoanId, selectEmiLoan, attachEmiEstimate } = useServiceSelection();
  const preset = getLoanPreset(emiLoanId);

  const [inputsByLoan, setInputsByLoan] = useState<
    Record<string, LoanInputValues>
  >({});
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>("years");
  const [draft, setDraft] = useState<{
    field: DraftField;
    loanId: string;
    value: string;
  } | null>(null);

  const currentValues: LoanInputValues = inputsByLoan[preset.id] ?? {
    amount: preset.defaultAmount,
    rate: preset.defaultRate,
    tenureMonths: preset.defaultTenureMonths,
  };

  const result = calculateEmi(
    currentValues.amount,
    currentValues.rate,
    currentValues.tenureMonths,
  );

  function updateField(partial: Partial<LoanInputValues>) {
    setInputsByLoan((prev) => {
      const existing = prev[preset.id] ?? {
        amount: preset.defaultAmount,
        rate: preset.defaultRate,
        tenureMonths: preset.defaultTenureMonths,
      };
      return {
        ...prev,
        [preset.id]: {
          ...existing,
          ...partial,
        },
      };
    });
  }

  function handleAmountChange(rawValue: string) {
    setDraft({ field: "amount", loanId: preset.id, value: rawValue });
    const parsed = Number(rawValue);
    if (rawValue.trim() !== "" && Number.isFinite(parsed)) {
      updateField({
        amount: clampNumber(parsed, preset.minAmount, preset.maxAmount),
      });
    }
  }

  function handleAmountBlur() {
    if (draft?.field === "amount" && draft.loanId === preset.id) {
      const parsed = Number(draft.value);
      updateField({
        amount:
          draft.value.trim() === "" || !Number.isFinite(parsed)
            ? preset.defaultAmount
            : clampNumber(parsed, preset.minAmount, preset.maxAmount),
      });
      setDraft(null);
    }
  }

  function handleRateChange(rawValue: string) {
    setDraft({ field: "rate", loanId: preset.id, value: rawValue });
    const parsed = Number(rawValue);
    if (rawValue.trim() !== "" && Number.isFinite(parsed)) {
      updateField({
        rate: clampNumber(parsed, preset.minRate, preset.maxRate),
      });
    }
  }

  function handleRateBlur() {
    if (draft?.field === "rate" && draft.loanId === preset.id) {
      const parsed = Number(draft.value);
      updateField({
        rate:
          draft.value.trim() === "" || !Number.isFinite(parsed)
            ? preset.defaultRate
            : clampNumber(parsed, preset.minRate, preset.maxRate),
      });
      setDraft(null);
    }
  }

  function handleTenureChange(rawValue: string) {
    setDraft({ field: "tenure", loanId: preset.id, value: rawValue });
    const parsed = Number(rawValue);
    if (rawValue.trim() !== "" && Number.isFinite(parsed)) {
      const months =
        tenureUnit === "years" ? Math.round(parsed * 12) : Math.round(parsed);
      updateField({
        tenureMonths: clampNumber(
          months,
          preset.minTenureMonths,
          preset.maxTenureMonths,
        ),
      });
    }
  }

  function handleTenureBlur() {
    if (draft?.field === "tenure" && draft.loanId === preset.id) {
      const parsed = Number(draft.value);
      const months =
        draft.value.trim() === "" || !Number.isFinite(parsed)
          ? preset.defaultTenureMonths
          : tenureUnit === "years"
            ? Math.round(parsed * 12)
            : Math.round(parsed);
      updateField({
        tenureMonths: clampNumber(
          months,
          preset.minTenureMonths,
          preset.maxTenureMonths,
        ),
      });
      setDraft(null);
    }
  }

  function handleDiscussEstimate() {
    attachEmiEstimate(
      {
        loanType: preset.label,
        principalInr: currentValues.amount,
        interestRate: currentValues.rate,
        tenureMonths: currentValues.tenureMonths,
        monthlyEmi: result.monthlyEmi,
      },
      preset.id,
    );
    const target = document.getElementById("consultation");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const displayedTenureValue =
    tenureUnit === "years"
      ? Number((currentValues.tenureMonths / 12).toFixed(1))
      : currentValues.tenureMonths;
  const minTenureDisplayed =
    tenureUnit === "years"
      ? Math.round(preset.minTenureMonths / 12)
      : preset.minTenureMonths;
  const maxTenureDisplayed =
    tenureUnit === "years"
      ? Math.round(preset.maxTenureMonths / 12)
      : preset.maxTenureMonths;

  const amountInputValue =
    draft?.field === "amount" && draft.loanId === preset.id
      ? draft.value
      : String(currentValues.amount);
  const rateInputValue =
    draft?.field === "rate" && draft.loanId === preset.id
      ? draft.value
      : String(currentValues.rate);
  const tenureInputValue =
    draft?.field === "tenure" && draft.loanId === preset.id
      ? draft.value
      : String(displayedTenureValue);

  function formatTenureRangeLabel(value: number): string {
    if (tenureUnit === "years") {
      return `${value} ${value === 1 ? "year" : "years"}`;
    }
    return `${value} ${value === 1 ? "month" : "months"}`;
  }

  return (
    <section
      id="emi-estimator"
      aria-labelledby="emi-heading"
      className="border-b border-hairline bg-alabaster"
    >
      <RevealSection className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-20">
        <div className="max-w-[68ch]">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
            <p className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase">
              Repayment Planning
            </p>
          </div>
          <h2
            id="emi-heading"
            className="mt-4 font-serif text-3xl leading-[1.18] font-medium tracking-[-0.02em] text-navy md:text-4xl"
          >
            Loan EMI Estimator
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-charcoal">
            Estimate indicative monthly installments across loan categories,
            principal amounts, interest rates, and repayment tenures.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-lg border border-hairline bg-surface shadow-[0_14px_36px_-12px_rgba(15,35,66,0.1)] lg:grid-cols-12">
          <div className="space-y-8 border-b border-hairline p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-10">
            <div>
              <label
                htmlFor="emi-loan-type"
                className="block text-xs font-semibold tracking-[0.08em] text-navy uppercase"
              >
                Loan Category
              </label>
              <select
                id="emi-loan-type"
                value={preset.id}
                onChange={(event) => {
                  setDraft(null);
                  selectEmiLoan(event.target.value);
                }}
                className="mt-2.5 w-full rounded-lg border border-hairline bg-alabaster/60 px-3.5 py-3 text-sm font-medium text-navy focus:border-navy"
              >
                {LOAN_PRESETS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="emi-amount-input"
                  className="text-xs font-semibold tracking-[0.08em] text-navy uppercase"
                >
                  Loan Amount (INR)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-charcoal tabular-nums">
                    {formatInrCompact(currentValues.amount)}
                  </span>
                  <input
                    id="emi-amount-input"
                    type="number"
                    min={preset.minAmount}
                    max={preset.maxAmount}
                    step="any"
                    value={amountInputValue}
                    onChange={(event) => handleAmountChange(event.target.value)}
                    onBlur={handleAmountBlur}
                    className="w-36 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-right text-sm font-semibold text-navy tabular-nums focus:border-navy"
                  />
                </div>
              </div>
              <input
                aria-label="Loan amount slider"
                type="range"
                min={preset.minAmount}
                max={preset.maxAmount}
                step={preset.stepAmount}
                value={currentValues.amount}
                onChange={(event) => {
                  setDraft(null);
                  const parsed = Number(event.target.value);
                  if (Number.isFinite(parsed)) {
                    updateField({
                      amount: clampNumber(
                        parsed,
                        preset.minAmount,
                        preset.maxAmount,
                      ),
                    });
                  }
                }}
                className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-hairline accent-navy"
              />
              <div className="mt-2 flex justify-between text-xs text-charcoal tabular-nums">
                <span>{formatInrCompact(preset.minAmount)}</span>
                <span>{formatInrCompact(preset.maxAmount)}</span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="emi-rate-input"
                  className="text-xs font-semibold tracking-[0.08em] text-navy uppercase"
                >
                  Indicative Interest Rate (% p.a.)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="emi-rate-input"
                    type="number"
                    min={preset.minRate}
                    max={preset.maxRate}
                    step="any"
                    value={rateInputValue}
                    onChange={(event) => handleRateChange(event.target.value)}
                    onBlur={handleRateBlur}
                    className="w-24 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-right text-sm font-semibold text-navy tabular-nums focus:border-navy"
                  />
                  <span className="text-xs font-medium text-charcoal">%</span>
                </div>
              </div>
              <input
                aria-label="Interest rate slider"
                type="range"
                min={preset.minRate}
                max={preset.maxRate}
                step={0.25}
                value={currentValues.rate}
                onChange={(event) => {
                  setDraft(null);
                  const parsed = Number(event.target.value);
                  if (Number.isFinite(parsed)) {
                    updateField({
                      rate: clampNumber(
                        parsed,
                        preset.minRate,
                        preset.maxRate,
                      ),
                    });
                  }
                }}
                className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-hairline accent-navy"
              />
              <div className="mt-2 flex justify-between text-xs text-charcoal tabular-nums">
                <span>{preset.minRate}%</span>
                <span>{preset.maxRate}%</span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="emi-tenure-input"
                  className="text-xs font-semibold tracking-[0.08em] text-navy uppercase"
                >
                  Repayment Tenure
                </label>
                <div className="flex items-center gap-2">
                  <div
                    role="group"
                    aria-label="Tenure unit"
                    className="inline-flex overflow-hidden rounded-lg border border-hairline"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(null);
                        setTenureUnit("years");
                      }}
                      className={`px-3 py-1 text-xs font-medium transition-colors ${
                        tenureUnit === "years"
                          ? "bg-navy text-surface"
                          : "bg-surface text-charcoal hover:text-navy"
                      }`}
                    >
                      Years
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(null);
                        setTenureUnit("months");
                      }}
                      className={`px-3 py-1 text-xs font-medium transition-colors ${
                        tenureUnit === "months"
                          ? "bg-navy text-surface"
                          : "bg-surface text-charcoal hover:text-navy"
                      }`}
                    >
                      Months
                    </button>
                  </div>
                  <input
                    id="emi-tenure-input"
                    type="number"
                    min={minTenureDisplayed}
                    max={maxTenureDisplayed}
                    step="any"
                    value={tenureInputValue}
                    onChange={(event) => handleTenureChange(event.target.value)}
                    onBlur={handleTenureBlur}
                    className="w-20 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-right text-sm font-semibold text-navy tabular-nums focus:border-navy"
                  />
                </div>
              </div>
              <input
                aria-label="Repayment tenure slider"
                type="range"
                min={preset.minTenureMonths}
                max={preset.maxTenureMonths}
                step={1}
                value={currentValues.tenureMonths}
                onChange={(event) => {
                  setDraft(null);
                  const parsed = Number(event.target.value);
                  if (Number.isFinite(parsed)) {
                    updateField({
                      tenureMonths: clampNumber(
                        parsed,
                        preset.minTenureMonths,
                        preset.maxTenureMonths,
                      ),
                    });
                  }
                }}
                className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-hairline accent-navy"
              />
              <div className="mt-2 flex justify-between text-xs text-charcoal tabular-nums">
                <span>{formatTenureRangeLabel(minTenureDisplayed)}</span>
                <span>{formatTenureRangeLabel(maxTenureDisplayed)}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-alabaster/45 p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div className="space-y-6">
              <div className="grid grid-cols-1 items-center gap-6 rounded-lg border border-hairline bg-surface p-5 sm:grid-cols-12 sm:p-6">
                <div className="rounded-lg bg-navy p-5 text-surface sm:col-span-7">
                  <p className="text-xs font-medium tracking-[0.08em] text-brass-light uppercase">
                    Estimated Monthly EMI
                  </p>
                  <p className="mt-2 font-serif text-3xl leading-tight font-medium tracking-[-0.02em] text-surface tabular-nums sm:text-[2.4rem]">
                    {formatInr(result.monthlyEmi)}
                  </p>
                  <p className="mt-2 text-xs text-[#E2DFD7] tabular-nums">
                    {preset.label} &middot; {currentValues.tenureMonths} months at{" "}
                    {currentValues.rate}% p.a.
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 sm:col-span-5">
                  <EmiDonutChart
                    principalPercent={result.principalPercent}
                    interestPercent={result.interestPercent}
                  />
                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-charcoal tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-2.5 rounded-full bg-navy"
                      />
                      Principal ({result.principalPercent}%)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-2.5 rounded-full bg-brass"
                      />
                      Interest ({result.interestPercent}%)
                    </span>
                  </div>
                </div>
              </div>

              <dl className="divide-y divide-hairline overflow-hidden rounded-lg border border-hairline bg-surface">
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="text-sm text-charcoal">Principal Amount</dt>
                  <dd className="text-sm font-semibold text-navy tabular-nums">
                    {formatInr(currentValues.amount)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="text-sm text-charcoal">
                    Total Interest Payable
                  </dt>
                  <dd className="text-sm font-semibold text-navy tabular-nums">
                    {formatInr(result.totalInterest)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="text-sm font-semibold text-navy">
                    Total Amount Payable
                  </dt>
                  <dd className="text-base font-semibold text-navy tabular-nums">
                    {formatInr(result.totalPayment)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6">
              <p className="text-xs leading-relaxed text-charcoal">
                Indicative estimate only. Final interest rates, loan
                eligibility, and repayment terms depend on bank or NBFC
                assessment.
              </p>

              <a
                href="#consultation"
                onClick={handleDiscussEstimate}
                className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-navy bg-navy px-5 py-3.5 text-sm font-medium text-surface shadow-[0_6px_18px_-6px_rgba(15,35,66,0.28)] transition-colors hover:bg-[#19335c]"
              >
                Discuss This Estimate
              </a>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
