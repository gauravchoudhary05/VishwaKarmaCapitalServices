export type ServiceCategory = "insurance" | "finance";

export interface ServiceOffering {
  readonly id: string;
  readonly indexLabel: string;
  readonly category: ServiceCategory;
  readonly title: string;
  readonly shortLabel: string;
  readonly highlight: string;
  readonly overview: string;
  readonly keyPoints: readonly [string, string, string];
}

export interface PartnerItem {
  readonly name: string;
  readonly monogram: string;
  readonly logoSrc: string;
}

export interface ProcessStep {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

export const BRAND = {
  name: "VishwaKarma Capital Services",
  subtitle: "Insurance, Finance & Partner Services Content",
} as const;

export const HERO_CONTENT = {
  eyebrow: "INSURANCE & FINANCIAL ADVISORY · JAIPUR",
  headline: "Insurance, Auto & Property Finance—Structured Under One Roof.",
  summary:
    "Compare transparent plans across India's leading banks, NBFCs, and insurers—with end-to-end documentation handled for you.",
  trustCaption:
    "Facilitating across SBI · HDFC · Axis · Bajaj Finance · Tata Capital & 14+ partners",
  trustBar: [
    { value: "06", label: "Insurance Lines" },
    { value: "08", label: "Loan Verticals" },
    { value: "14", label: "Automotive Brands" },
    { value: "14+", label: "Banking & NBFC Partners" },
  ] as const,
} as const;

export const HOW_IT_WORKS_STEPS: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Compare Plans & Lenders",
    description:
      "Evaluate insurance policies and financing options across leading public banks, private banks, NBFCs, and insurers.",
  },
  {
    stepNumber: "02",
    title: "Transparent Terms & Documentation",
    description:
      "Review clear coverage terms, repayment tenures, and eligibility paperwork with guided end-to-end assistance.",
  },
  {
    stepNumber: "03",
    title: "Smooth Issuance & Disbursal",
    description:
      "Complete formalities smoothly—from policy issuance or loan application through vehicle delivery and sanction.",
  },
] as const;

export const ABOUT_CONTENT = {
  heading: "About VishwaKarma Capital Services",
  overview:
    "VishwaKarma Capital Services provides comprehensive insurance and financial advisory solutions designed for individuals, families, and businesses. By working with leading banks, non-banking financial companies (NBFCs), and insurance providers, we help clients compare plans, choose transparent terms, and complete documentation smoothly—all under one roof.",
} as const;

export const INSURANCE_SECTION = {
  heading: "Insurance Services",
  intro:
    "Protecting your family, health, vehicles, and travels requires dependable coverage tailored to your priorities. VishwaKarma Capital Services helps you evaluate policies clearly so you can choose the right protection for every stage of life.",
  services: [
    {
      id: "life-insurance",
      indexLabel: "01",
      category: "insurance",
      title: "Life Insurance",
      shortLabel: "Life",
      highlight:
        "Life insurance creates long-term financial security for your loved ones while helping you build disciplined savings for future milestones.",
      overview:
        "Life insurance creates long-term financial security for your loved ones while helping you build disciplined savings for future milestones. VishwaKarma Capital Services guides you through endowment, savings, and whole-life insurance plans that protect your family's financial stability against life's uncertainties.",
      keyPoints: [
        "Provides dependable financial protection for dependents.",
        "Offers flexible policy terms and savings-linked options.",
        "Supports long-term goals such as children's education and retirement planning.",
      ],
    },
    {
      id: "health-insurance",
      indexLabel: "02",
      category: "insurance",
      title: "Health Insurance",
      shortLabel: "Health",
      highlight:
        "Our health insurance plans offer individual and family floater coverage so you and your family can access quality medical care without worrying about hospital bills.",
      overview:
        "Rising healthcare expenses can strain household savings during unexpected illnesses. Our health insurance plans offer individual and family floater coverage so you and your family can access quality medical care without worrying about hospital bills.",
      keyPoints: [
        "Covers individuals as well as entire families under single floater plans.",
        "Provides access to cashless treatment across partner hospital networks.",
        "Includes coverage for pre-hospitalization and post-hospitalization expenses.",
      ],
    },
    {
      id: "medical-insurance",
      indexLabel: "03",
      category: "insurance",
      title: "Medical Insurance",
      shortLabel: "Medical",
      highlight:
        "Medical insurance delivers focused financial support for inpatient hospitalization, surgeries, day-care procedures, and critical treatments.",
      overview:
        "Medical insurance delivers focused financial support for inpatient hospitalization, surgeries, day-care procedures, and critical treatments. Whether you need a dedicated hospitalization plan or a super top-up policy to strengthen your existing coverage, we help you select clear, dependable terms.",
      keyPoints: [
        "Covers planned surgeries, emergency admissions, and day-care treatments.",
        "Offers top-up and critical illness add-ons to expand coverage limits.",
        "Provides transparent guidance on waiting periods, policy terms, and claim procedures.",
      ],
    },
    {
      id: "vehicle-insurance",
      indexLabel: "04",
      category: "insurance",
      title: "Vehicle Insurance",
      shortLabel: "Vehicle",
      highlight:
        "Protect your personal or commercial vehicle against road accidents, theft, fire, natural calamities, and third-party liabilities.",
      overview:
        "Protect your personal or commercial vehicle against road accidents, theft, fire, natural calamities, and third-party liabilities. VishwaKarma Capital Services assists with new motor insurance policies, timely renewals, and practical add-ons for private cars, two-wheelers, and commercial vehicles.",
      keyPoints: [
        "Includes mandatory third-party liability and comprehensive own-damage coverage.",
        "Offers add-ons such as zero depreciation, engine protection, and roadside assistance.",
        "Simplifies policy renewals, comparisons, and ownership transfers.",
      ],
    },
    {
      id: "flight-insurance",
      indexLabel: "05",
      category: "insurance",
      title: "Flight Insurance",
      shortLabel: "Flight",
      highlight:
        "Our flight insurance plans protect domestic and international travelers against trip cancellations, flight delays, missed connections, lost baggage, and in-transit emergencies during business or leisure travel.",
      overview:
        "Air travel plans can face unexpected disruptions at any time. Our flight insurance plans protect domestic and international travelers against trip cancellations, flight delays, missed connections, lost baggage, and in-transit emergencies during business or leisure travel.",
      keyPoints: [
        "Covers flight delays, cancellations, and missed connections.",
        "Protects against delayed or lost checked-in baggage.",
        "Provides emergency medical and travel assistance away from home.",
      ],
    },
    {
      id: "term-plan-insurance",
      indexLabel: "06",
      category: "insurance",
      title: "Term Plan Insurance",
      shortLabel: "Term Plan",
      highlight:
        "A term insurance plan is the simplest and most cost-effective way to secure a high-value financial cushion for your family.",
      overview:
        "A term insurance plan is the simplest and most cost-effective way to secure a high-value financial cushion for your family. Focused purely on life protection, it ensures your dependents can maintain their lifestyle and meet ongoing financial obligations in your absence.",
      keyPoints: [
        "Delivers substantial life cover at affordable premium levels.",
        "Offers flexible payout choices, including lump sum or regular monthly income.",
        "Allows optional riders for accidental death and critical illness protection.",
      ],
    },
  ] satisfies readonly ServiceOffering[],
} as const;

export const FINANCE_SECTION = {
  heading: "Finance & Loan Services",
  intro:
    "Whether you are purchasing a vehicle, buying a home, unlocking property value, or expanding your business, VishwaKarma Capital Services connects you with suitable lending solutions across major banks and NBFCs.",
  services: [
    {
      id: "new-car-finance",
      indexLabel: "01",
      category: "finance",
      title: "New Car Finance",
      shortLabel: "New Car",
      highlight:
        "We arrange new car loans across leading banks and NBFCs for hatchbacks, sedans, SUVs, electric vehicles, and luxury cars, helping you choose comfortable repayment tenures and smooth documentation.",
      overview:
        "Bring home your brand-new car with straightforward, transparent financing. We arrange new car loans across leading banks and NBFCs for hatchbacks, sedans, SUVs, electric vehicles, and luxury cars, helping you choose comfortable repayment tenures and smooth documentation.",
      keyPoints: [
        "Available across mass-market, electric, and luxury automobile brands.",
        "Flexible repayment tenures matched to your monthly budget.",
        "Coordinated support from loan application through vehicle delivery.",
      ],
    },
    {
      id: "used-car-finance",
      indexLabel: "02",
      category: "finance",
      title: "Used Car Finance",
      shortLabel: "Used Car",
      highlight:
        "VishwaKarma Capital Services facilitates used car loans with fair valuation coordination, clear repayment schedules, and smooth processing for both dealership and private-seller purchases.",
      overview:
        "Buying a pre-owned car is a practical decision, and the right loan makes ownership seamless. VishwaKarma Capital Services facilitates used car loans with fair valuation coordination, clear repayment schedules, and smooth processing for both dealership and private-seller purchases.",
      keyPoints: [
        "Covers certified pre-owned dealership vehicles and direct individual purchases.",
        "Assists with vehicle inspection, valuation, and RC transfer documentation.",
        "Provides manageable monthly EMI structures.",
      ],
    },
    {
      id: "refinance",
      indexLabel: "03",
      category: "finance",
      title: "Refinance",
      shortLabel: "Refinance",
      highlight:
        "Our refinance solutions help you restructure active loans to reduce monthly outflows, adjust repayment tenures, or unlock additional top-up funds through a smooth transition to better lending terms.",
      overview:
        "Already servicing an existing car or asset loan? Our refinance solutions help you restructure active loans to reduce monthly outflows, adjust repayment tenures, or unlock additional top-up funds through a smooth transition to better lending terms.",
      keyPoints: [
        "Supports loan balance transfers and top-up financing on existing assets.",
        "Helps optimize monthly cash flow and repayment flexibility.",
        "Includes end-to-end assistance with loan closure and fresh documentation.",
      ],
    },
    {
      id: "home-loan",
      indexLabel: "04",
      category: "finance",
      title: "Home Loan",
      shortLabel: "Home Loan",
      highlight:
        "We help salaried professionals and self-employed applicants compare home loan options across leading banks and housing lenders to secure long-term affordability and timely sanctioning.",
      overview:
        "Purchasing, constructing, or renovating a home is a major milestone. We help salaried professionals and self-employed applicants compare home loan options across leading banks and housing lenders to secure long-term affordability and timely sanctioning.",
      keyPoints: [
        "Funding for ready-to-move homes, under-construction properties, and home construction.",
        "Balance transfer options for existing home loans.",
        "Guided coordination across legal, technical, and disbursement stages.",
      ],
    },
    {
      id: "property-loan",
      indexLabel: "05",
      category: "finance",
      title: "Property Loan (Loan Against Property)",
      shortLabel: "Property Loan",
      highlight:
        "Unlock the value of your residential or commercial real estate to fund business expansion, major personal goals, or debt consolidation without selling your property.",
      overview:
        "Unlock the value of your residential or commercial real estate to fund business expansion, major personal goals, or debt consolidation without selling your property. VishwaKarma Capital Services structures Loans Against Property with flexible tenures and multi-lender comparison.",
      keyPoints: [
        "High-value funding backed by residential or commercial property.",
        "Extended repayment tenures for comfortable monthly cash flow.",
        "Retain full ownership and continued use of your pledged property.",
      ],
    },
    {
      id: "business-loan",
      indexLabel: "06",
      category: "finance",
      title: "Business Loan",
      shortLabel: "Business",
      highlight:
        "We work with banks and NBFCs to connect proprietors, partnerships, MSMEs, and companies with practical secured and unsecured business financing.",
      overview:
        "Support your enterprise with timely capital for working capital, inventory, machinery upgrades, or expansion. We work with banks and NBFCs to connect proprietors, partnerships, MSMEs, and companies with practical secured and unsecured business financing.",
      keyPoints: [
        "Working capital and term loan options for diverse business needs.",
        "Both collateral-free and asset-backed financing pathways.",
        "Clear assistance with financial documentation and eligibility assessment.",
      ],
    },
    {
      id: "personal-loan",
      indexLabel: "07",
      category: "finance",
      title: "Personal Loan",
      shortLabel: "Personal",
      highlight:
        "VishwaKarma Capital Services helps you compare unsecured personal loans across trusted lenders for quick processing and predictable monthly EMIs.",
      overview:
        "Meet personal milestones—such as weddings, travel, medical needs, or home upgrades—without pledging collateral. VishwaKarma Capital Services helps you compare unsecured personal loans across trusted lenders for quick processing and predictable monthly EMIs.",
      keyPoints: [
        "Completely unsecured funding with no collateral required.",
        "Flexible end-use for personal and family commitments.",
        "Fixed monthly repayment schedules for simple budgeting.",
      ],
    },
    {
      id: "commercial-property-finance",
      indexLabel: "08",
      category: "finance",
      title: "Commercial Property Finance",
      shortLabel: "Commercial",
      highlight:
        "Grow your commercial footprint by financing shops, offices, showrooms, warehouses, or industrial spaces.",
      overview:
        "Grow your commercial footprint by financing shops, offices, showrooms, warehouses, or industrial spaces. We assist business owners and investors in navigating commercial property lending requirements across major banks and financial institutions.",
      keyPoints: [
        "Financing for purchasing or constructing commercial real estate.",
        "Repayment structures aligned with business or rental cash flow.",
        "Dedicated support through property appraisal and loan sanction.",
      ],
    },
  ] satisfies readonly ServiceOffering[],
} as const;

export const AUTOMOTIVE_SECTION = {
  heading: "Automotive Brands We Work With",
  intro:
    "VishwaKarma Capital Services facilitates new car loans, used car financing, refinancing, and comprehensive motor insurance across India's leading mass-market, electric, and luxury car brands:",
  brandItems: [
    { name: "Mahindra", monogram: "MH", logoSrc: "/logos/car/mahindra.png" },
    { name: "Honda", monogram: "HO", logoSrc: "/logos/car/Honda.png" },
    { name: "Hyundai", monogram: "HY", logoSrc: "/logos/car/hyundai.png" },
    {
      name: "Maruti Suzuki",
      monogram: "MS",
      logoSrc: "/logos/car/maruti-suzuki.png",
    },
    {
      name: "Mercedes-Benz",
      monogram: "MB",
      logoSrc: "/logos/car/mercedes-benz.png",
    },
    { name: "Audi", monogram: "AU", logoSrc: "/logos/car/audi.png" },
    { name: "Jaguar", monogram: "JG", logoSrc: "/logos/car/jaguar.png" },
    { name: "JSW", monogram: "JW", logoSrc: "/logos/car/jsw.png" },
    { name: "MG", monogram: "MG", logoSrc: "/logos/car/mg.png" },
    {
      name: "Volkswagen (VW)",
      monogram: "VW",
      logoSrc: "/logos/car/volkswagen.png",
    },
    { name: "BMW", monogram: "BM", logoSrc: "/logos/car/bmw.png" },
    { name: "Kia", monogram: "KA", logoSrc: "/logos/car/kia.png" },
    { name: "Toyota", monogram: "TY", logoSrc: "/logos/car/toyota.png" },
    { name: "VinFast", monogram: "VF", logoSrc: "/logos/car/vinfast.png" },
  ] satisfies readonly PartnerItem[],
  brands: [
    "Mahindra",
    "Honda",
    "Hyundai",
    "Maruti Suzuki",
    "Mercedes-Benz",
    "Audi",
    "Jaguar",
    "JSW",
    "MG",
    "Volkswagen (VW)",
    "BMW",
    "Kia",
    "Toyota",
    "VinFast",
  ] as const,
} as const;

export const PARTNERS_SECTION = {
  heading: "Our Banking & Finance Partners",
  intro:
    "Through our wide network of leading public sector banks, private sector banks, and trusted NBFCs, VishwaKarma Capital Services helps clients compare options and access financing tailored to their needs.",
  partnerBanksHeading: "Partner Banks",
  partnerBankItems: [
    {
      name: "State Bank of India (SBI)",
      monogram: "SB",
      logoSrc: "/logos/banks/sbi.png",
    },
    {
      name: "HDFC Bank",
      monogram: "HD",
      logoSrc: "/logos/banks/hdfc.png",
    },
    {
      name: "Bank of Baroda (BOB)",
      monogram: "BB",
      logoSrc: "/logos/banks/bob.png",
    },
    {
      name: "IDFC FIRST Bank",
      monogram: "IF",
      logoSrc: "/logos/banks/idfc-first.png",
    },
    {
      name: "Union Bank of India",
      monogram: "UB",
      logoSrc: "/logos/banks/union-bank.png",
    },
    {
      name: "Indian Bank / Indian Overseas Bank",
      monogram: "IB",
      logoSrc: "/logos/banks/indian-bank.png",
    },
    {
      name: "Punjab National Bank (PNB)",
      monogram: "PN",
      logoSrc: "/logos/banks/pnb.png",
    },
    {
      name: "Axis Bank",
      monogram: "AX",
      logoSrc: "/logos/banks/axis-bank.png",
    },
    {
      name: "Canara Bank",
      monogram: "CB",
      logoSrc: "/logos/banks/canara-bank.png",
    },
    {
      name: "Yes Bank",
      monogram: "YB",
      logoSrc: "/logos/banks/yes-bank.png",
    },
  ] satisfies readonly PartnerItem[],
  partnerBanks: [
    "State Bank of India (SBI)",
    "HDFC Bank",
    "Bank of Baroda (BOB)",
    "IDFC FIRST Bank",
    "Union Bank of India",
    "Indian Bank / Indian Overseas Bank",
    "Punjab National Bank (PNB)",
    "Axis Bank",
    "Canara Bank",
    "Yes Bank",
  ] as const,
  partnerBanksNetworkNote:
    "And all other leading public and private sector banks",
  nbfcHeading: "Finance Companies & NBFC Partners",
  nbfcPartnerItems: [
    {
      name: "Bajaj Finance",
      monogram: "BF",
      logoSrc: "/logos/nbfc/bajaj-finance.webp",
    },
    {
      name: "Tata Capital Finance",
      monogram: "TC",
      logoSrc: "/logos/nbfc/tata-capital.png",
    },
    {
      name: "Shriram Finance",
      monogram: "SF",
      logoSrc: "/logos/nbfc/shriram-finance.png",
    },
    {
      name: "SK Finance",
      monogram: "SK",
      logoSrc: "/logos/nbfc/sk-finance.png",
    },
  ] satisfies readonly PartnerItem[],
  nbfcPartners: [
    "Bajaj Finance",
    "Tata Capital Finance",
    "Shriram Finance",
    "SK Finance",
  ] as const,
} as const;

export const CONTACT_DETAILS = {
  director: "Uttam Chand Jangid",
  phone: "9509189199",
  phoneHref: "tel:+919509189199",
  whatsapp: "9509189919",
  whatsappHrefBase: "https://wa.me/919509189919",
  email: "uttamchandjangid@gmail.com",
  emailHref: "mailto:uttamchandjangid@gmail.com",
  address: "Jaipur, Rajasthan",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return CONTACT_DETAILS.whatsappHrefBase;
  }
  return `${CONTACT_DETAILS.whatsappHrefBase}?text=${encodeURIComponent(message)}`;
}

export interface DisclaimerSection {
  readonly indexLabel: string;
  readonly title: string;
  readonly body: string;
}

export const DISCLAIMER_CONTENT = {
  shortFooter:
    "VishwaKarma Capital Services is an independent insurance and financial advisory and loan facilitation firm; it is not a bank, NBFC, or insurance company. All loan approvals, interest rates, tenures, and insurance policy issuances or claims are at the sole discretion of the respective partner banks, NBFCs, and insurers, subject to eligibility and documentation. Insurance is the subject matter of solicitation. All third-party bank, NBFC, insurer, and automotive brand names and logos are the property of their respective owners.",
  fullSections: [
    {
      indexLabel: "01",
      title: "General Information",
      body: "The content on this website is provided by VishwaKarma Capital Services for general informational purposes only and does not constitute an offer, binding commitment, or formal legal, tax, or investment advice. While we strive to keep information accurate and current, product features, eligibility norms, and regulatory guidelines may change without prior notice.",
    },
    {
      indexLabel: "02",
      title: "Role as Facilitator & Advisory Firm",
      body: "VishwaKarma Capital Services assists individuals, families, and businesses in comparing insurance plans and connecting with banks, non-banking financial companies (NBFCs), and insurance providers. We do not directly underwrite insurance policies or disburse loans.",
    },
    {
      indexLabel: "03",
      title: "Insurance Products",
      body: "Insurance is the subject matter of solicitation. Policy coverage, premiums, waiting periods, exclusions, riders, and claim settlements are governed strictly by the terms and conditions of the issuing insurance company. Visitors are advised to read the official policy brochure and terms carefully before purchasing any plan.",
    },
    {
      indexLabel: "04",
      title: "Loans, Finance & Calculators",
      body: "Final loan sanction, interest rates, processing fees, repayment schedules, and disbursement timelines are determined solely by the respective bank or NBFC based on the applicant's credit profile, valuation, and verification. Any EMI estimates or figures displayed on this website—including results from an online calculator—are indicative only and do not represent a guaranteed quote.",
    },
    {
      indexLabel: "05",
      title: "Third-Party Brands & Partners",
      body: "All names, trademarks, and logos of partner banks, NBFCs, insurance companies, and automotive brands displayed on this website belong to their respective owners. Their mention indicates service availability or facilitation support and does not imply direct ownership, partnership endorsement, or agency beyond authorized facilitation agreements.",
    },
    {
      indexLabel: "06",
      title: "Limitation of Liability",
      body: "VishwaKarma Capital Services shall not be liable for any direct, indirect, or consequential loss arising from reliance on information published on this website, third-party lender or insurer decisions, or external websites linked from here.",
    },
  ] satisfies readonly DisclaimerSection[],
} as const;

export const ALL_SERVICES: readonly ServiceOffering[] = [
  ...INSURANCE_SECTION.services,
  ...FINANCE_SECTION.services,
];
