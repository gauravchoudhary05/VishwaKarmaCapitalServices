"use client";

import { createContext, useCallback, useContext, useState } from "react";
import {
  FINANCE_SECTION,
  INSURANCE_SECTION,
  type ServiceCategory,
} from "@/data/content";

export interface EmiInquirySummary {
  readonly loanType: string;
  readonly principalInr: number;
  readonly interestRate: number;
  readonly tenureMonths: number;
  readonly monthlyEmi: number;
}

interface SelectionContextValue {
  readonly activeTab: ServiceCategory;
  readonly activeServiceId: string;
  readonly selectionSeq: number;
  readonly inquiryServiceId: string;
  readonly emiLoanId: string;
  readonly emiSummary: EmiInquirySummary | null;
  readonly selectService: (category: ServiceCategory, serviceId: string) => void;
  readonly setActiveTab: (category: ServiceCategory) => void;
  readonly requestConsultationForService: (serviceId: string) => void;
  readonly selectEmiLoan: (loanId: string) => void;
  readonly attachEmiEstimate: (summary: EmiInquirySummary, serviceId: string) => void;
  readonly clearEmiEstimate: () => void;
}

const DEFAULT_INSURANCE_ID = INSURANCE_SECTION.services[0].id;
const DEFAULT_FINANCE_ID = FINANCE_SECTION.services[0].id;

const SelectionContext = createContext<SelectionContextValue | null>(null);

export function SelectionProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [activeTab, setActiveTabState] = useState<ServiceCategory>("insurance");
  const [selectedInsuranceId, setSelectedInsuranceId] =
    useState<string>(DEFAULT_INSURANCE_ID);
  const [selectedFinanceId, setSelectedFinanceId] =
    useState<string>(DEFAULT_FINANCE_ID);
  const [inquiryServiceId, setInquiryServiceId] =
    useState<string>(DEFAULT_INSURANCE_ID);
  const [emiLoanId, setEmiLoanId] = useState<string>(DEFAULT_FINANCE_ID);
  const [emiSummary, setEmiSummary] = useState<EmiInquirySummary | null>(null);
  const [selectionSeq, setSelectionSeq] = useState<number>(0);

  const activeServiceId =
    activeTab === "insurance" ? selectedInsuranceId : selectedFinanceId;

  const setActiveTab = useCallback(
    (category: ServiceCategory) => {
      setActiveTabState(category);
      setSelectionSeq((prev) => prev + 1);
      setInquiryServiceId(
        category === "insurance" ? selectedInsuranceId : selectedFinanceId,
      );
    },
    [selectedFinanceId, selectedInsuranceId],
  );

  const selectService = useCallback(
    (category: ServiceCategory, serviceId: string) => {
      setActiveTabState(category);
      if (category === "insurance") {
        setSelectedInsuranceId(serviceId);
      } else {
        setSelectedFinanceId(serviceId);
        setEmiLoanId(serviceId);
      }
      setSelectionSeq((prev) => prev + 1);
      setInquiryServiceId(serviceId);
    },
    [],
  );

  const requestConsultationForService = useCallback((serviceId: string) => {
    setInquiryServiceId(serviceId);
  }, []);

  const selectEmiLoan = useCallback((loanId: string) => {
    setEmiLoanId(loanId);
  }, []);

  const attachEmiEstimate = useCallback(
    (summary: EmiInquirySummary, serviceId: string) => {
      setEmiSummary(summary);
      setInquiryServiceId(serviceId);
    },
    [],
  );

  const clearEmiEstimate = useCallback(() => {
    setEmiSummary(null);
  }, []);

  return (
    <SelectionContext.Provider
      value={{
        activeTab,
        activeServiceId,
        selectionSeq,
        inquiryServiceId,
        emiLoanId,
        emiSummary,
        selectService,
        setActiveTab,
        requestConsultationForService,
        selectEmiLoan,
        attachEmiEstimate,
        clearEmiEstimate,
      }}
    >
      {children}
    </SelectionContext.Provider>
  );
}

export function useServiceSelection(): SelectionContextValue {
  const ctx = useContext(SelectionContext);
  if (!ctx) {
    throw new Error(
      "useServiceSelection must be used within a SelectionProvider",
    );
  }
  return ctx;
}
