import { FINANCE_SECTION } from "@/data/content";

export interface LoanPreset {
  readonly id: string;
  readonly label: string;
  readonly minAmount: number;
  readonly maxAmount: number;
  readonly stepAmount: number;
  readonly defaultAmount: number;
  readonly minRate: number;
  readonly maxRate: number;
  readonly defaultRate: number;
  readonly minTenureMonths: number;
  readonly maxTenureMonths: number;
  readonly defaultTenureMonths: number;
}

export interface EmiCalculationResult {
  readonly monthlyEmi: number;
  readonly totalInterest: number;
  readonly totalPayment: number;
  readonly principalPercent: number;
  readonly interestPercent: number;
}

const PRESET_CONFIG: Record<
  string,
  Omit<LoanPreset, "id" | "label">
> = {
  "new-car-finance": {
    minAmount: 100_000,
    maxAmount: 10_000_000,
    stepAmount: 50_000,
    defaultAmount: 1_000_000,
    minRate: 6.5,
    maxRate: 18,
    defaultRate: 9,
    minTenureMonths: 12,
    maxTenureMonths: 84,
    defaultTenureMonths: 60,
  },
  "used-car-finance": {
    minAmount: 100_000,
    maxAmount: 5_000_000,
    stepAmount: 25_000,
    defaultAmount: 600_000,
    minRate: 8,
    maxRate: 20,
    defaultRate: 11.5,
    minTenureMonths: 12,
    maxTenureMonths: 72,
    defaultTenureMonths: 48,
  },
  refinance: {
    minAmount: 100_000,
    maxAmount: 7_500_000,
    stepAmount: 50_000,
    defaultAmount: 800_000,
    minRate: 7.5,
    maxRate: 19,
    defaultRate: 10.5,
    minTenureMonths: 12,
    maxTenureMonths: 84,
    defaultTenureMonths: 48,
  },
  "home-loan": {
    minAmount: 500_000,
    maxAmount: 50_000_000,
    stepAmount: 100_000,
    defaultAmount: 4_500_000,
    minRate: 7,
    maxRate: 14,
    defaultRate: 8.5,
    minTenureMonths: 12,
    maxTenureMonths: 360,
    defaultTenureMonths: 240,
  },
  "property-loan": {
    minAmount: 500_000,
    maxAmount: 30_000_000,
    stepAmount: 100_000,
    defaultAmount: 3_500_000,
    minRate: 8,
    maxRate: 16,
    defaultRate: 10,
    minTenureMonths: 12,
    maxTenureMonths: 240,
    defaultTenureMonths: 180,
  },
  "business-loan": {
    minAmount: 100_000,
    maxAmount: 20_000_000,
    stepAmount: 50_000,
    defaultAmount: 1_500_000,
    minRate: 9,
    maxRate: 22,
    defaultRate: 13,
    minTenureMonths: 12,
    maxTenureMonths: 84,
    defaultTenureMonths: 48,
  },
  "personal-loan": {
    minAmount: 50_000,
    maxAmount: 4_000_000,
    stepAmount: 25_000,
    defaultAmount: 500_000,
    minRate: 9.5,
    maxRate: 24,
    defaultRate: 12,
    minTenureMonths: 12,
    maxTenureMonths: 72,
    defaultTenureMonths: 36,
  },
  "commercial-property-finance": {
    minAmount: 1_000_000,
    maxAmount: 50_000_000,
    stepAmount: 100_000,
    defaultAmount: 6_000_000,
    minRate: 8,
    maxRate: 16,
    defaultRate: 9.75,
    minTenureMonths: 12,
    maxTenureMonths: 240,
    defaultTenureMonths: 144,
  },
};

export const LOAN_PRESETS: readonly LoanPreset[] =
  FINANCE_SECTION.services.map((service) => ({
    id: service.id,
    label: service.title,
    ...(PRESET_CONFIG[service.id] ?? PRESET_CONFIG["new-car-finance"]),
  }));

export function getLoanPreset(loanId: string): LoanPreset {
  return (
    LOAN_PRESETS.find((preset) => preset.id === loanId) ?? LOAN_PRESETS[0]
  );
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function calculateEmi(
  principalInr: number,
  annualRatePercent: number,
  tenureMonths: number,
): EmiCalculationResult {
  const safePrincipal = Math.max(0, principalInr);
  const safeMonths = Math.max(1, Math.round(tenureMonths));
  const safeRate = Math.max(0, annualRatePercent);

  if (safePrincipal === 0) {
    return {
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayment: 0,
      principalPercent: 100,
      interestPercent: 0,
    };
  }

  let exactMonthly = safePrincipal / safeMonths;
  if (safeRate > 0) {
    const monthlyRate = safeRate / 12 / 100;
    const growthFactor = Math.pow(1 + monthlyRate, safeMonths);
    exactMonthly =
      (safePrincipal * monthlyRate * growthFactor) / (growthFactor - 1);
  }

  const monthlyEmi = Math.round(exactMonthly);
  const totalPayment = Math.round(exactMonthly * safeMonths);
  const totalInterest = Math.max(0, totalPayment - Math.round(safePrincipal));
  const principalPercent =
    totalPayment > 0
      ? Math.round((Math.round(safePrincipal) / totalPayment) * 100)
      : 100;
  const interestPercent = Math.max(0, 100 - principalPercent);

  return {
    monthlyEmi,
    totalInterest,
    totalPayment,
    principalPercent,
    interestPercent,
  };
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatInr(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

export function formatInrCompact(amount: number): string {
  if (amount >= 10_000_000) {
    return `₹${(amount / 10_000_000).toFixed(2)} Cr`;
  }
  if (amount >= 100_000) {
    return `₹${(amount / 100_000).toFixed(2)} L`;
  }
  return formatInr(amount);
}
