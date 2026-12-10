import React, { useState, useMemo } from "react";
import {
  Scale,
  CheckCircle2,
  Plus,
  X,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Building2,
  Home,
  Hammer,
  UserCheck,
  Landmark,
  RotateCcw,
  Layers,
  Info,
  Check,
  Search,
  Mail,
  Phone
} from "lucide-react";
import {
  YONAS_PHONE_DISPLAY,
  YONAS_TEL_HREF,
  buildMailtoHref,
  openMailtoLink,
  resolveRecipientEmail
} from "../utils/contactRouting";

export interface CompareLoanProgramsProps {
  selectedIds: string[];
  onToggleProgram: (programId: string) => void;
  onSetSelectedIds: (programIds: string[]) => void;
  onAction: (serviceTag: string) => void;
}

export interface LoanComparisonSpec {
  id: string;
  name: string;
  categoryCode: "01" | "03" | "05" | "07";
  categoryName: string;
  bestFor: string;
  minCreditScore: string;
  downPaymentLtv: string;
  incomeVerification: string;
  mortgageInsurance: string;
  occupancyAllowed: string;
  llcClosingAllowed: string;
  loanLimitRange: string;
  closingTimeline: string;
  keyBenefits: string[];
  ctaText: string;
}

export const ALL_COMPARABLE_LOAN_PROGRAMS: LoanComparisonSpec[] = [
  // 01 — GOVERNMENT-BACKED & CONVENTIONAL MORTGAGES
  {
    id: "va-loan",
    name: "VA Loan",
    categoryCode: "01",
    categoryName: "01 — Gov-Backed & Conventional",
    bestFor: "Veterans, active-duty military & eligible surviving spouses",
    minCreditScore: "580+ FICO (Flexible Wholesale)",
    downPaymentLtv: "0% Down (100% LTV)",
    incomeVerification: "Standard W-2 / LES or 2-Yr Self-Employed",
    mortgageInsurance: "None (Zero Monthly PMI)",
    occupancyAllowed: "Primary Residence (1–4 Units)",
    llcClosingAllowed: "Individual / Qualifying Trust",
    loanLimitRange: "$50K – $3M+ (Full Entitlement)",
    closingTimeline: "14 – 21 Days",
    keyBenefits: [
      "Zero down payment required for eligible veterans",
      "No monthly Private Mortgage Insurance (PMI)",
      "Government-backed lower wholesale interest rates",
      "Streamline IRRRL refinance option available"
    ],
    ctaText: "Get my free VA loan quote →"
  },
  {
    id: "fha-loan",
    name: "FHA Loan",
    categoryCode: "01",
    categoryName: "01 — Gov-Backed & Conventional",
    bestFor: "First-time buyers & flexible credit / DTI profiles",
    minCreditScore: "580+ FICO (3.5% Down) / 500+ (10% Down)",
    downPaymentLtv: "3.5% Down (96.5% LTV)",
    incomeVerification: "Standard W-2, 1099 or Tax Filings",
    mortgageInsurance: "FHA Upfront & Annual MIP",
    occupancyAllowed: "Primary Residence (1–4 Units)",
    llcClosingAllowed: "Individual Vesting Only",
    loanLimitRange: "$541,287 floor up to $1,249,125 ceiling (varies by county)",
    closingTimeline: "14 – 21 Days",
    keyBenefits: [
      "Low 3.5% down payment with 100% gift funds allowed",
      "Flexible debt-to-income (DTI up to 56.9%)",
      "Accessible credit score requirements starting at 580",
      "Assumable mortgage structure for future buyers"
    ],
    ctaText: "Get my free FHA loan quote →"
  },
  {
    id: "usda-loan",
    name: "USDA Loan",
    categoryCode: "01",
    categoryName: "01 — Gov-Backed & Conventional",
    bestFor: "Buyers in qualifying rural and suburban communities",
    minCreditScore: "620+ FICO",
    downPaymentLtv: "0% Down (100% LTV)",
    incomeVerification: "Standard Household Income Verification",
    mortgageInsurance: "Reduced USDA Guarantee Fee (0.35%/yr)",
    occupancyAllowed: "Primary Residence (USDA Zone)",
    llcClosingAllowed: "Individual Vesting Only",
    loanLimitRange: "Area Income & Appraisal Based",
    closingTimeline: "18 – 25 Days",
    keyBenefits: [
      "100% financing with zero down payment required",
      "Below-market government-insured interest rates",
      "Lower monthly mortgage insurance than FHA",
      "Seller concessions up to 6% towards closing costs"
    ],
    ctaText: "Check if I qualify for a USDA loan →"
  },
  {
    id: "conventional-loan",
    name: "Conventional",
    categoryCode: "01",
    categoryName: "01 — Gov-Backed & Conventional",
    bestFor: "Buyers with strong credit & steady income",
    minCreditScore: "620+ FICO (Best pricing at 740+)",
    downPaymentLtv: "3% Down (Primary) / 15%–20% (Investment)",
    incomeVerification: "W-2 Paystubs & 1–2 Yr Tax Returns",
    mortgageInsurance: "None with 20%+ Down (Cancellable PMI)",
    occupancyAllowed: "Primary, Second Home & Investment (1–4 Units)",
    llcClosingAllowed: "Individual (LLC Transfer Post-Close Eligible)",
    loanLimitRange: "Up to $832,750 baseline (up to $1,249,125 high-cost areas)",
    closingTimeline: "12 – 18 Days",
    keyBenefits: [
      "Down payments as low as 3% for qualified buyers",
      "No upfront or monthly mortgage insurance with 20% down",
      "Fixed-rate (10–30 yr) and ARM options available",
      "Broadest property eligibility (Primary, Vacation, Rental)"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "jumbo-loan",
    name: "Jumbo Loans",
    categoryCode: "01",
    categoryName: "01 — Gov-Backed & Conventional",
    bestFor: "Buyers of luxury properties & high-value homes",
    minCreditScore: "680+ FICO",
    downPaymentLtv: "10% – 20% Down (Up to 90% LTV)",
    incomeVerification: "Full Doc, Bank Statement or Asset Depletion",
    mortgageInsurance: "No PMI Options up to 89.99% LTV",
    occupancyAllowed: "Primary, Second Home & Luxury Investment",
    llcClosingAllowed: "Yes — Trust & LLC Vesting Available",
    loanLimitRange: "$832,751 – $10,000,000+ (above county conforming limit)",
    closingTimeline: "15 – 22 Days",
    keyBenefits: [
      "Finances luxury properties exceeding conforming limits",
      "Competitive wholesale jumbo rates across 300+ lenders",
      "Flexible reserve and asset-depletion qualification",
      "Interest-only and fixed-rate structures available"
    ],
    ctaText: "Talk to a Loan Officer →"
  },

  // 03 — CONSTRUCTION & HOME RENOVATION
  {
    id: "construction-loan",
    name: "Construction",
    categoryCode: "03",
    categoryName: "03 — Construction & Renovation",
    bestFor: "Ground-up custom homebuilders & developers",
    minCreditScore: "640+ FICO",
    downPaymentLtv: "10% – 20% Down on Total Cost / LTC",
    incomeVerification: "Full Doc, Self-Employed or Builder Spec",
    mortgageInsurance: "None During Construction Phase",
    occupancyAllowed: "Primary, Spec Build & Investment",
    llcClosingAllowed: "Yes — Builder / Developer LLC Allowed",
    loanLimitRange: "$150,000 – $5,000,000+",
    closingTimeline: "21 – 30 Days",
    keyBenefits: [
      "Finances land acquisition and vertical construction draws",
      "Interest-only payments on disbursed funds during build",
      "Flexible draw schedules coordinated with general contractor",
      "Custom architectural & multi-unit ground-up support"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "one-time-close-construction",
    name: "One-Time Close Construction",
    categoryCode: "03",
    categoryName: "03 — Construction & Renovation",
    bestFor: "Homebuyers wanting land + build + permanent loan in one closing",
    minCreditScore: "620+ FICO",
    downPaymentLtv: "0% (VA) / 3.5% (FHA) / 5%–10% (Conv)",
    incomeVerification: "Standard W-2 or Self-Employed",
    mortgageInsurance: "Program Dependent (Zero on VA)",
    occupancyAllowed: "Primary Residence & Second Home",
    llcClosingAllowed: "Individual Vesting",
    loanLimitRange: "$100,000 – $3,500,000",
    closingTimeline: "21 – 30 Days",
    keyBenefits: [
      "Single closing saves thousands in duplicate closing costs",
      "Automatically converts to permanent 30-yr mortgage upon completion",
      "Protects against rising interest rates during construction",
      "Available across VA, FHA, USDA & Conventional tracks"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "renovation-loan",
    name: "Renovation",
    categoryCode: "03",
    categoryName: "03 — Construction & Renovation",
    bestFor: "Homeowners & buyers modernizing or expanding an existing property",
    minCreditScore: "620+ FICO",
    downPaymentLtv: "3% – 15% of Purchase + Renovation Cost",
    incomeVerification: "Standard or Bank Statement",
    mortgageInsurance: "Waived at 20% After-Improved Equity",
    occupancyAllowed: "Primary, Second Home & 1–4 Unit Investment",
    llcClosingAllowed: "Available on Investor Rehab Tracks",
    loanLimitRange: "$75,000 – $3,000,000",
    closingTimeline: "18 – 25 Days",
    keyBenefits: [
      "Underwritten on After-Improved Value (ARV) of the property",
      "Covers structural additions, luxury kitchens, ADUs & systems",
      "Can be used for both purchase-rehab or refinance-rehab",
      "Retains low long-term mortgage interest rates"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "fha-203k-loan",
    name: "FHA 203(k)",
    categoryCode: "03",
    categoryName: "03 — Construction & Renovation",
    bestFor: "Buyers purchasing a fixer-upper with 3.5% down",
    minCreditScore: "580+ FICO",
    downPaymentLtv: "3.5% Down on (Purchase Price + Rehab Budget)",
    incomeVerification: "Standard FHA Income Qualification",
    mortgageInsurance: "FHA Upfront & Annual MIP",
    occupancyAllowed: "Primary Residence (1–4 Units)",
    llcClosingAllowed: "Individual Vesting Only",
    loanLimitRange: "$541,287 floor up to $1,249,125 ceiling (varies by county)",
    closingTimeline: "21 – 30 Days",
    keyBenefits: [
      "Combines home purchase and renovation into a single FHA loan",
      "Only 3.5% down payment required on total combined cost",
      "Limited 203(k) (up to $75K cosmetic) & Standard 203(k) (structural)",
      "Can finance up to 6 months of mortgage payments during rehab"
    ],
    ctaText: "Get my free 203(k) loan quote →"
  },

  // 05 — INVESTMENT & BUSINESS FINANCING
  {
    id: "dscr-loan",
    name: "DSCR",
    categoryCode: "05",
    categoryName: "05 — Investment & Business",
    bestFor: "Real estate investors & landlords scaling rental portfolios",
    minCreditScore: "620+ FICO (No-Ratio DSCR at 660+)",
    downPaymentLtv: "15% – 20% Down (Up to 85% LTV)",
    incomeVerification: "None — Property Rental Income Only (DSCR ≥ 0.75x–1.25x)",
    mortgageInsurance: "None (Zero PMI)",
    occupancyAllowed: "Investment Properties Only (1–8 Units, Short/Long Term)",
    llcClosingAllowed: "Yes — Direct LLC & Corporate Closing",
    loanLimitRange: "$100,000 – $5,000,000+",
    closingTimeline: "10 – 16 Days",
    keyBenefits: [
      "Zero personal tax returns, W-2s, or debt-to-income (DTI) checks",
      "Qualifies strictly on subject property market rent / lease",
      "Supports Airbnb / VRBO short-term & long-term rentals",
      "Unlimited financed properties allowed across portfolio"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "investor-no-doc",
    name: "Investor (NO DOC)",
    categoryCode: "05",
    categoryName: "05 — Investment & Business",
    bestFor: "Real estate investors seeking zero-documentation speed",
    minCreditScore: "600+ FICO",
    downPaymentLtv: "20% – 25% Down (75%–80% LTV)",
    incomeVerification: "True NO DOC — Zero Income & Zero Employment Docs",
    mortgageInsurance: "None (Zero PMI)",
    occupancyAllowed: "Investment & Commercial Properties",
    llcClosingAllowed: "Yes — Direct LLC & Trust Vesting",
    loanLimitRange: "$75,000 – $5,000,000+",
    closingTimeline: "7 – 14 Days",
    keyBenefits: [
      "No tax returns, no bank statements, no employment verification",
      "Fastest underwriting path for experienced & first-time investors",
      "Available for purchase, rate-and-term, and cash-out refinance",
      "Protects privacy of complex holding company structures"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "fix-and-flip",
    name: "Fix-and-Flip",
    categoryCode: "05",
    categoryName: "05 — Investment & Business",
    bestFor: "Investors acquiring, renovating & reselling value-add properties",
    minCreditScore: "550+ FICO",
    downPaymentLtv: "10%–15% of Purchase + 100% of Rehab Costs (Up to 75% ARV)",
    incomeVerification: "Asset & Deal ARV Underwriting (No Personal Income)",
    mortgageInsurance: "None",
    occupancyAllowed: "Non-Owner Occupied 1–4 Unit & Multi-Family",
    llcClosingAllowed: "Yes — LLC / Corp Required or Preferred",
    loanLimitRange: "$75,000 – $5,000,000+",
    closingTimeline: "7 – 10 Days",
    keyBenefits: [
      "Finances up to 90% of purchase price and 100% of rehab budget",
      "12 to 24 month interest-only bridge terms with no prepayment penalty",
      "Compete with cash buyers via rapid 7–10 day closings",
      "Seamless refinance transition into long-term DSCR rental loan"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "hard-money",
    name: "Hard Money",
    categoryCode: "05",
    categoryName: "05 — Investment & Business",
    bestFor: "Time-critical acquisitions, distressed assets & bridge scenarios",
    minCreditScore: "500+ FICO or Equity-Driven (No Minimum)",
    downPaymentLtv: "20% – 35% Down / Equity (65%–80% LTV)",
    incomeVerification: "Asset Equity & Exit Strategy Only",
    mortgageInsurance: "None",
    occupancyAllowed: "Investment, Commercial, Land & Bridge",
    llcClosingAllowed: "Yes — LLC, LP & Corp Supported",
    loanLimitRange: "$75,000 – $10,000,000+",
    closingTimeline: "5 – 10 Days",
    keyBenefits: [
      "Purely collateral-based approval bypassing bank red tape",
      "Funds distressed properties, auction purchases & partner buyouts",
      "Credit issues, recent foreclosures, or tax liens accepted",
      "Rapid liquidity deployment within days"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "close-in-llc",
    name: "Close in LLC",
    categoryCode: "05",
    categoryName: "05 — Investment & Business",
    bestFor: "Investors & partners isolating liability inside corporate entities",
    minCreditScore: "600+ FICO",
    downPaymentLtv: "15% – 25% Down",
    incomeVerification: "DSCR, Bank Statement or Entity Cash Flow",
    mortgageInsurance: "None",
    occupancyAllowed: "Investment, Multi-Family & Commercial",
    llcClosingAllowed: "100% Direct LLC / Series LLC / Corp Vesting",
    loanLimitRange: "$100,000 – $7,500,000+",
    closingTimeline: "12 – 18 Days",
    keyBenefits: [
      "Title and loan vest directly in your LLC at closing table",
      "Ringfences personal assets from property-level liabilities",
      "Does not report on personal credit bureaus on select tracks",
      "Supports multi-member LLCs and holding company structures"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "cross-collateral",
    name: "Cross-Collateral",
    categoryCode: "05",
    categoryName: "05 — Investment & Business",
    bestFor: "Property owners using existing real estate equity instead of cash down",
    minCreditScore: "600+ FICO",
    downPaymentLtv: "0% Out-of-Pocket Cash (Pledged Portfolio Equity)",
    incomeVerification: "Portfolio Cash Flow or Asset Equity",
    mortgageInsurance: "None",
    occupancyAllowed: "Investment & Commercial Portfolios",
    llcClosingAllowed: "Yes — Multi-Entity & Blanket LLC",
    loanLimitRange: "$150,000 – $10,000,000+",
    closingTimeline: "14 – 21 Days",
    keyBenefits: [
      "Acquire new properties with 0% cash out-of-pocket by pledging existing equity",
      "Consolidate multiple properties under one blanket facility",
      "Partial release clauses allow selling individual units cleanly",
      "Maximizes velocity of capital across real estate holdings"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "sba-loan",
    name: "SBA",
    categoryCode: "05",
    categoryName: "05 — Investment & Business",
    bestFor: "Business owners acquiring commercial real estate, equipment, or working capital",
    minCreditScore: "640+ FICO",
    downPaymentLtv: "10% Down (Up to 90% LTV on SBA 504 / 7a)",
    incomeVerification: "Business Tax Returns, P&L & Balance Sheet",
    mortgageInsurance: "SBA Guaranty Fee (No Monthly PMI)",
    occupancyAllowed: "Owner-Occupied Commercial (51%+ Occupancy)",
    llcClosingAllowed: "Yes — Operating Company / Holding LLC",
    loanLimitRange: "$150,000 – $5,000,000+",
    closingTimeline: "25 – 40 Days",
    keyBenefits: [
      "Low 10% equity injection for commercial real estate acquisition",
      "Long 25-year amortizations with no balloon payments",
      "Finances business acquisitions, equipment, inventory & working capital",
      "Government-backed terms preserve corporate liquidity"
    ],
    ctaText: "Talk to a Loan Officer →"
  },

  // 07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS
  {
    id: "non-qm",
    name: "Non-QM",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Borrowers needing flexible income, DTI, or credit underwriting",
    minCreditScore: "580+ FICO",
    downPaymentLtv: "10% – 20% Down (Up to 90% LTV)",
    incomeVerification: "Bank Statements, 1099, Asset Depletion or P&L",
    mortgageInsurance: "None (No PMI Required even under 20% down)",
    occupancyAllowed: "Primary, Second Home & Investment",
    llcClosingAllowed: "Yes (On Investment Properties)",
    loanLimitRange: "$100,000 – $5,000,000+",
    closingTimeline: "14 – 20 Days",
    keyBenefits: [
      "Common-sense underwriting beyond rigid Fannie/Freddie rules",
      "No Private Mortgage Insurance (PMI) required up to 90% LTV",
      "Allows higher debt-to-income (DTI up to 55%) and interest-only options",
      "Accommodates recent credit events and complex income"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "self-employed",
    name: "Self-Employed",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Entrepreneurs, business owners & 1099 contractors who write off expenses",
    minCreditScore: "600+ FICO",
    downPaymentLtv: "10% Down (Up to 90% LTV)",
    incomeVerification: "12–24 Mo. Bank Statements, 1099s, or CPA P&L Only",
    mortgageInsurance: "None (Zero PMI)",
    occupancyAllowed: "Primary, Second Home & Investment",
    llcClosingAllowed: "Yes",
    loanLimitRange: "$100,000 – $4,000,000+",
    closingTimeline: "14 – 20 Days",
    keyBenefits: [
      "Zero tax returns or IRS 4506-C transcripts required",
      "Qualifies on actual gross business deposits rather than net taxable income",
      "1-year 1099-only and CPA-prepared P&L options available",
      "Tailored specifically for business owners maximizing tax deductions"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "bank-statement",
    name: "Bank Statement",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Self-employed borrowers with consistent monthly bank deposits",
    minCreditScore: "600+ FICO",
    downPaymentLtv: "10% Down (Up to 90% LTV)",
    incomeVerification: "12 or 24 Months Personal or Business Bank Statements",
    mortgageInsurance: "None (Zero PMI)",
    occupancyAllowed: "Primary, Second Home & Investment",
    llcClosingAllowed: "Yes",
    loanLimitRange: "$100,000 – $4,000,000+",
    closingTimeline: "14 – 18 Days",
    keyBenefits: [
      "Uses average monthly deposits over 12 or 24 months as qualifying income",
      "Expense factors as low as 10%–15% for service businesses",
      "Can combine multiple bank accounts to maximize buying power",
      "No W-2s or tax returns needed"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "asset-depletion",
    name: "Asset Depletion",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "High-net-worth individuals, retirees & investors with liquid assets",
    minCreditScore: "660+ FICO",
    downPaymentLtv: "15% – 20% Down (Up to 85% LTV)",
    incomeVerification: "Liquid Assets (Checking, Savings, Brokerage, Retirement)",
    mortgageInsurance: "None",
    occupancyAllowed: "Primary, Second Home & Investment",
    llcClosingAllowed: "Yes — Trust & LLC Eligible",
    loanLimitRange: "$150,000 – $5,000,000+",
    closingTimeline: "14 – 20 Days",
    keyBenefits: [
      "Converts liquid assets into qualifying monthly income without liquidating them",
      "No employment or recurring earned income required",
      "Can be standalone or combined with other income streams",
      "Ideal for executives, retirees, and post-exit founders"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "stated-income",
    name: "Stated Income",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Borrowers with strong credit/reserves and multi-entity income",
    minCreditScore: "620+ FICO",
    downPaymentLtv: "15% – 20% Down",
    incomeVerification: "Stated Income Declaration + Verified Liquid Reserves",
    mortgageInsurance: "None",
    occupancyAllowed: "Investment & Select Primary Programs",
    llcClosingAllowed: "Yes",
    loanLimitRange: "$100,000 – $3,500,000",
    closingTimeline: "12 – 18 Days",
    keyBenefits: [
      "Eliminates complex multi-entity tax return reconciliation",
      "Underwritten on credit depth, equity cushion, and reserve liquidity",
      "Fast underwriting clearance with minimal paperwork",
      "Available for purchases and cash-out refinances"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "no-income",
    name: "No Income",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Buyers & homeowners with substantial equity or liquid reserves",
    minCreditScore: "620+ FICO",
    downPaymentLtv: "20% – 25% Down",
    incomeVerification: "None — Zero Income or Employment Listed on 1003",
    mortgageInsurance: "None",
    occupancyAllowed: "Primary, Second Home & Investment",
    llcClosingAllowed: "Yes",
    loanLimitRange: "$100,000 – $3,500,000",
    closingTimeline: "10 – 16 Days",
    keyBenefits: [
      "Community Development Financial Institution (CDFI) & Non-QM tracks",
      "Requires zero employment or income verification",
      "Qualifies purely on down payment equity, credit, and reserves",
      "Ideal for transitional employment or private wealth structures"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "no-ratio",
    name: "No Ratio",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Employed borrowers carrying high existing debt-to-income (DTI) obligations",
    minCreditScore: "620+ FICO",
    downPaymentLtv: "15% – 20% Down",
    incomeVerification: "Employment Verified — No Income or DTI Calculated",
    mortgageInsurance: "None",
    occupancyAllowed: "Primary, Second Home & Investment",
    llcClosingAllowed: "Yes",
    loanLimitRange: "$100,000 – $3,500,000",
    closingTimeline: "12 – 18 Days",
    keyBenefits: [
      "No debt-to-income (DTI) ratio calculated by underwriting",
      "Perfect when existing mortgages or business debts skew standard DTI",
      "Simple verification of active employment or business ownership",
      "Competitive 30-year fixed and adjustable structures"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "verified-employment",
    name: "Verified Employment",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Salaried, hourly, or commission earners wanting simplified documentation",
    minCreditScore: "620+ FICO",
    downPaymentLtv: "10% – 20% Down",
    incomeVerification: "Written Verification of Employment (WVOE) Only",
    mortgageInsurance: "None",
    occupancyAllowed: "Primary, Second Home & Investment",
    llcClosingAllowed: "Individual / Trust",
    loanLimitRange: "$100,000 – $3,000,000",
    closingTimeline: "14 – 18 Days",
    keyBenefits: [
      "Qualifies via a 1-page Written Verification of Employment (WVOE) from employer",
      "No tax returns, W-2s, or paystubs required",
      "Great for borrowers with recent pay increases, bonuses, or commission shifts",
      "Fast and clean underwriting review"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "no-fico",
    name: "No FICO",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Borrowers without an active U.S. credit score",
    minCreditScore: "No FICO Score Required (0 / N/A)",
    downPaymentLtv: "10% – 20% Down (3.5% on Manual FHA)",
    incomeVerification: "W-2, Bank Statement, or Non-Traditional Trade Lines",
    mortgageInsurance: "Program Dependent",
    occupancyAllowed: "Primary Residence & Investment",
    llcClosingAllowed: "Available on Investor Tracks",
    loanLimitRange: "$75,000 – $2,500,000",
    closingTimeline: "18 – 25 Days",
    keyBenefits: [
      "Uses alternative credit history (12 months rent, utility, cell, or insurance payments)",
      "No traditional 3-bureau FICO score needed to qualify",
      "Available across manual-underwrite Government and Non-QM programs",
      "Builds immediate U.S. mortgage credit history"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "itin-loan",
    name: "ITIN",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "ITIN taxpayers purchasing or refinancing U.S. real estate",
    minCreditScore: "580+ FICO (or No FICO with Alt Credit)",
    downPaymentLtv: "10% – 20% Down (Up to 90% LTV)",
    incomeVerification: "W-2, 1099, 12-Mo Bank Statements, or P&L",
    mortgageInsurance: "None (Zero PMI)",
    occupancyAllowed: "Primary, Second Home & Investment",
    llcClosingAllowed: "Yes",
    loanLimitRange: "$75,000 – $2,500,000",
    closingTimeline: "15 – 22 Days",
    keyBenefits: [
      "Designed specifically for IRS ITIN holders without a Social Security Number",
      "Accepts W-2, 1099, or Bank Statement income documentation",
      "Down payments as low as 10%–15% with no PMI",
      "Supports single-family homes, condos, and 1–4 unit properties"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "foreign-national",
    name: "Foreign National",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Non-U.S. citizens investing in U.S. real estate or vacation homes",
    minCreditScore: "No U.S. Credit Score Required",
    downPaymentLtv: "20% – 25% Down (Up to 80% LTV)",
    incomeVerification: "Property DSCR Cash Flow or Foreign CPA / Bank Letter",
    mortgageInsurance: "None",
    occupancyAllowed: "Second Home & Investment Properties",
    llcClosingAllowed: "Yes — U.S. LLC Strongly Supported",
    loanLimitRange: "$100,000 – $5,000,000+",
    closingTimeline: "15 – 22 Days",
    keyBenefits: [
      "No U.S. credit history, SSN, or U.S. tax returns required",
      "Qualifies with valid passport/visa and property rental cash flow (DSCR)",
      "Foreign assets can be used for down payment and reserves",
      "Close directly in a U.S. LLC for estate and tax structuring"
    ],
    ctaText: "Talk to a Loan Officer →"
  },
  {
    id: "bankruptcy-foreclosure",
    name: "Bankruptcy & Foreclosure",
    categoryCode: "07",
    categoryName: "07 — Flexible & Specialized",
    bestFor: "Borrowers recovering from recent bankruptcy, foreclosure, or short sale",
    minCreditScore: "500+ FICO",
    downPaymentLtv: "15% – 25% Down (Up to 85% LTV)",
    incomeVerification: "Full Doc, Bank Statement, or DSCR",
    mortgageInsurance: "None",
    occupancyAllowed: "Primary, Second Home & Investment",
    llcClosingAllowed: "Yes (On Investment)",
    loanLimitRange: "$75,000 – $2,500,000",
    closingTimeline: "15 – 21 Days",
    keyBenefits: [
      "Eligible 1 day out of Bankruptcy (Ch. 7, 11, 13), Foreclosure, or Short Sale",
      "Bypasses traditional 2 to 7 year agency waiting periods",
      "Allows homeownership or debt consolidation while credit rebounds",
      "Easy refinance transition once standard seasoning is met"
    ],
    ctaText: "Talk to a Loan Officer →"
  }
];

interface ComparisonPreset {
  id: string;
  label: string;
  description: string;
  programIds: string[];
}

const COMPARISON_PRESETS: ComparisonPreset[] = [
  {
    id: "preset-homebuyer",
    label: "Homebuyer Showdown (VA vs FHA vs USDA vs Conventional)",
    description: "Compare the 4 core Category 01 government-backed and conventional mortgages side-by-side.",
    programIds: ["va-loan", "fha-loan", "usda-loan", "conventional-loan"]
  },
  {
    id: "preset-investor",
    label: "Investor Matrix (DSCR vs Fix-and-Flip vs Hard Money vs NO DOC)",
    description: "Compare our top Category 05 real estate investor & asset-backed programs.",
    programIds: ["dscr-loan", "fix-and-flip", "hard-money", "investor-no-doc"]
  },
  {
    id: "preset-self-employed",
    label: "Self-Employed & Non-QM (Bank Statement vs Non-QM vs Asset Depletion vs No Ratio)",
    description: "Compare Category 07 alternative income and flexible qualification programs.",
    programIds: ["bank-statement", "non-qm", "asset-depletion", "no-ratio"]
  },
  {
    id: "preset-construction",
    label: "Build & Rehab (One-Time Close vs FHA 203(k) vs Renovation vs Construction)",
    description: "Compare Category 03 ground-up construction and home renovation financing.",
    programIds: ["one-time-close-construction", "fha-203k-loan", "renovation-loan", "construction-loan"]
  },
  {
    id: "preset-specialized",
    label: "Global & Recovery (ITIN vs Foreign National vs No FICO vs Bankruptcy Recovery)",
    description: "Compare Category 07 specialized credit, ITIN, and international borrower solutions.",
    programIds: ["itin-loan", "foreign-national", "no-fico", "bankruptcy-foreclosure"]
  }
];

export default function CompareLoanPrograms({
  selectedIds,
  onToggleProgram,
  onSetSelectedIds,
  onAction
}: CompareLoanProgramsProps) {
  const [selectorCategory, setSelectorCategory] = useState<string>("all");
  const [selectorSearch, setSelectorSearch] = useState<string>("");
  const [showAddDrawer, setShowAddDrawer] = useState<boolean>(true);
  const [tableViewFilter, setTableViewFilter] = useState<"all" | "differences" | "requirements" | "benefits">("all");

  const selectedPrograms = useMemo(() => {
    return selectedIds
      .map((id) => ALL_COMPARABLE_LOAN_PROGRAMS.find((p) => p.id === id))
      .filter((p): p is LoanComparisonSpec => Boolean(p));
  }, [selectedIds]);

  const unselectedPrograms = useMemo(() => {
    return ALL_COMPARABLE_LOAN_PROGRAMS.filter((p) => !selectedIds.includes(p.id));
  }, [selectedIds]);

  const filteredSelectorPrograms = useMemo(() => {
    return ALL_COMPARABLE_LOAN_PROGRAMS.filter((prog) => {
      if (selectorCategory !== "all" && prog.categoryCode !== selectorCategory) {
        return false;
      }
      if (selectorSearch.trim()) {
        const q = selectorSearch.toLowerCase().trim();
        return (
          prog.name.toLowerCase().includes(q) ||
          prog.bestFor.toLowerCase().includes(q) ||
          prog.categoryName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectorCategory, selectorSearch]);

  const COMPARISON_ROWS: {
    key: keyof LoanComparisonSpec;
    label: string;
    highlight?: boolean;
  }[] = [
    { key: "categoryName", label: "Program Category" },
    { key: "bestFor", label: "Best Suited For", highlight: true },
    { key: "minCreditScore", label: "Minimum Credit Score" },
    { key: "downPaymentLtv", label: "Min. Down Payment / LTV", highlight: true },
    { key: "incomeVerification", label: "Income & Tax Documentation" },
    { key: "mortgageInsurance", label: "Mortgage Insurance (PMI / MIP)" },
    { key: "occupancyAllowed", label: "Eligible Occupancy & Property" },
    { key: "llcClosingAllowed", label: "Close in LLC / Entity Allowed" },
    { key: "loanLimitRange", label: "Loan Amount Range" },
    { key: "closingTimeline", label: "Typical Wholesale Turnaround" }
  ];

  const visibleComparisonRows = useMemo(() => {
    if (tableViewFilter === "benefits") return [];
    if (tableViewFilter === "differences" && selectedPrograms.length >= 2) {
      return COMPARISON_ROWS.filter((row) => {
        const firstVal = String(selectedPrograms[0][row.key]);
        return selectedPrograms.some((prog) => String(prog[row.key]) !== firstVal);
      });
    }
    return COMPARISON_ROWS;
  }, [tableViewFilter, selectedPrograms]);

  return (
    <div
      id="compare-loan-programs"
      className="rounded-3xl bg-gradient-to-b from-[#0B1633] via-[#060C1E] to-[#030712] border-2 border-gold-400/50 p-6 sm:p-8 lg:p-10 shadow-[0_0_65px_rgba(212,175,55,0.16)] relative overflow-hidden space-y-8"
    >
      {/* Ambient Background Lighting */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-400/40 text-gold-300 text-xs font-mono uppercase tracking-widest font-bold">
            <Scale className="w-3.5 h-3.5 text-gold-400" />
            <span>Side-by-Side Program Comparison Matrix • 300+ Wholesale Lenders</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
            Compare Loan Programs Side-by-Side
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
            Select two or more loan programs from across our 4 lending categories to compare credit requirements, down payments, documentation rules, LLC vesting, and core benefits side-by-side.
          </p>
        </div>

        {/* Top Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
          <button
            type="button"
            onClick={() => setShowAddDrawer((prev) => !prev)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-mono text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-gold-500/20 flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>
              {showAddDrawer
                ? `Program Selector (${selectedPrograms.length} Selected)`
                : `Select Loan Programs (${selectedPrograms.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSetSelectedIds(["va-loan", "fha-loan", "conventional-loan", "dscr-loan"])}
            className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-mono text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            title="Reset to default 4-program comparison"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>

          {selectedPrograms.length > 0 && (
            <button
              type="button"
              onClick={() => onSetSelectedIds([])}
              className="px-3 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 font-mono text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              title="Clear all selected programs"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* One-Click Comparison Presets Bar */}
      <div className="relative z-10 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-mono text-gold-300">
          <span className="uppercase tracking-wider font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Quick Comparison Bundles:</span>
          </span>
          <span className="text-gray-400 hidden sm:inline">
            Click any bundle or toggle individual programs below
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {COMPARISON_PRESETS.map((preset) => {
            const isCurrentPreset =
              preset.programIds.length === selectedIds.length &&
              preset.programIds.every((id) => selectedIds.includes(id));
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSetSelectedIds(preset.programIds)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isCurrentPreset
                    ? "bg-gradient-to-b from-gold-500/25 to-amber-500/10 border-gold-400 text-white shadow-lg"
                    : "bg-black/45 border-white/10 text-gray-300 hover:border-gold-400/40 hover:text-white"
                }`}
              >
                <div className="text-xs font-bold text-white leading-snug mb-1">
                  {preset.label}
                </div>
                <div className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed">
                  {preset.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Program Selector Drawer / Pill Matrix */}
      {showAddDrawer && (
        <div className="relative z-10 bg-black/50 rounded-2xl border border-white/10 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-gold-400 font-bold mr-2">
                Select 2+ Programs to Compare:
              </span>
              {[
                { code: "all", label: "All (28)" },
                { code: "01", label: "01 — Gov & Conv" },
                { code: "03", label: "03 — Construction" },
                { code: "05", label: "05 — Investor & SBA" },
                { code: "07", label: "07 — Non-QM & Specialized" }
              ].map((cat) => (
                <button
                  key={cat.code}
                  type="button"
                  onClick={() => setSelectorCategory(cat.code)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer border ${
                    selectorCategory === cat.code
                      ? "bg-gold-500 text-navy-950 font-bold border-gold-400"
                      : "bg-white/5 text-gray-300 hover:text-white border-white/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search box */}
            <div className="relative min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={selectorSearch}
                onChange={(e) => setSelectorSearch(e.target.value)}
                placeholder="Find loan type..."
                className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-[#040814] border border-white/15 focus:border-gold-400 text-xs text-white placeholder-gray-500 focus:outline-none"
              />
              {selectorSearch && (
                <button
                  type="button"
                  onClick={() => setSelectorSearch("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* All Program Toggle Chips */}
          <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1 pt-1">
            {filteredSelectorPrograms.map((prog) => {
              const isSelected = selectedIds.includes(prog.id);
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => onToggleProgram(prog.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 border ${
                    isSelected
                      ? "bg-gold-500 text-navy-950 font-bold border-gold-300 shadow-md shadow-gold-500/20"
                      : "bg-white/[0.04] hover:bg-white/[0.09] text-gray-300 hover:text-white border-white/10"
                  }`}
                >
                  {isSelected ? (
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-gold-400" />
                  )}
                  <span>{prog.name}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded ${
                      isSelected ? "bg-navy-950/20 text-navy-950" : "bg-white/5 text-gray-400"
                    }`}
                  >
                    {prog.categoryCode}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SIDE-BY-SIDE COMPARISON TABLE */}
      {selectedPrograms.length < 2 ? (
        <div className="relative z-10 p-10 rounded-2xl bg-black/50 border border-gold-400/30 text-center space-y-4">
          <Scale className="w-10 h-10 text-gold-400 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-lg font-serif font-bold text-white">
              Select at least 2 loan programs to compare side-by-side
            </h3>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              You currently have {selectedPrograms.length} program selected. Click any program chip above or choose a Quick Comparison Bundle to view the full side-by-side comparison table.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSetSelectedIds(["va-loan", "fha-loan", "conventional-loan", "dscr-loan"])}
            className="px-5 py-2.5 rounded-xl bg-gold-500 text-navy-950 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Load Popular 4-Program Comparison
          </button>
        </div>
      ) : (
        <div className="relative z-10 space-y-4">
          {/* Table View Mode & Add-Program Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-black/45 p-3.5 rounded-2xl border border-white/10">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-gold-300 font-bold mr-1">
                Comparison View:
              </span>
              {[
                { id: "all", label: "All Requirements & Benefits" },
                { id: "differences", label: "Key Differences Only" },
                { id: "requirements", label: "Requirements Only" },
                { id: "benefits", label: "Benefits Only" }
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() =>
                    setTableViewFilter(
                      mode.id as "all" | "differences" | "requirements" | "benefits"
                    )
                  }
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-all cursor-pointer border ${
                    tableViewFilter === mode.id
                      ? "bg-gold-500 text-navy-950 font-bold border-gold-400"
                      : "bg-white/5 text-gray-300 hover:text-white border-white/10"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            {unselectedPrograms.length > 0 && (
              <div className="flex items-center gap-2">
                <label
                  htmlFor="quick-add-compare-select"
                  className="text-[11px] font-mono text-gray-300 hidden sm:inline"
                >
                  + Add Column:
                </label>
                <select
                  id="quick-add-compare-select"
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      onToggleProgram(e.target.value);
                    }
                  }}
                  aria-label="Add another loan type to comparison table"
                  className="w-full sm:w-auto max-w-full px-3 py-2.5 min-h-[44px] rounded-lg bg-[#040814] border border-gold-400/40 text-xs font-mono text-gold-300 focus:outline-none cursor-pointer"
                >
                  <option value="">+ Add another loan type to table...</option>
                  {unselectedPrograms.map((p) => (
                    <option key={p.id} value={p.id}>
                      [Cat {p.categoryCode}] {p.name} — {p.minCreditScore}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="text-[11px] font-mono text-gray-400 flex items-center justify-between sm:hidden px-1">
            <span>Swipe sideways to compare all selected programs →</span>
          </div>

          <div className="overflow-x-auto overflow-y-auto max-h-[640px] rounded-2xl border border-gold-400/35 bg-[#040917]/95 shadow-2xl">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-gold-400/40 bg-[#0B1736]">
                  <th className="sticky top-0 z-20 bg-[#0B1736] p-4 sm:p-5 w-52 min-w-[190px] align-top border-r border-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold">
                      Comparison Criteria
                    </div>
                    <div className="text-sm font-serif font-bold text-white mt-1">
                      {selectedPrograms.length} Programs Active
                    </div>
                    <div className="text-[11px] text-gray-400 font-light mt-1">
                      YONAS GLOBAL LENDING &amp; CAPITAL MANAGEMENT
                    </div>
                  </th>

                  {selectedPrograms.map((prog) => (
                    <th
                      key={prog.id}
                      className="sticky top-0 z-20 bg-[#0B1736] p-4 sm:p-5 min-w-[230px] align-top border-r border-white/10 last:border-r-0 relative group shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-gold-500/20 border border-gold-400/40 text-gold-300 font-mono text-[10px] font-bold uppercase">
                          Cat {prog.categoryCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleProgram(prog.id)}
                          aria-label={`Remove ${prog.name} from comparison`}
                          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/5 hover:bg-rose-500/20 text-gray-300 hover:text-rose-300 transition-colors cursor-pointer"
                          title={`Remove ${prog.name} from comparison`}
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="text-lg sm:text-xl font-serif font-bold text-white mt-2">
                        {prog.name}
                      </div>

                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() =>
                            onAction(
                              `Program Comparison Selection — ${prog.name} (${prog.categoryName})`
                            )
                          }
                          className="w-full py-2 px-3 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono text-[11px] font-extrabold uppercase tracking-wider transition-all flex items-center justify-between gap-1 cursor-pointer shadow-md"
                        >
                          <span className="truncate">{prog.ctaText.replace(/\s*→$/, "")}</span>
                          <span>→</span>
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10 text-xs">
                {visibleComparisonRows.map((row) => (
                  <tr
                    key={row.key}
                    className={
                      row.highlight
                        ? "bg-gold-500/[0.05] hover:bg-gold-500/[0.09] transition-colors"
                        : "hover:bg-white/[0.02] transition-colors"
                    }
                  >
                    <td className="p-4 font-mono text-[11px] uppercase tracking-wider text-gold-300 font-bold border-r border-white/10 bg-black/30 align-top">
                      {row.label}
                    </td>
                    {selectedPrograms.map((prog) => (
                      <td
                        key={`${prog.id}-${row.key}`}
                        className="p-4 text-gray-200 border-r border-white/10 last:border-r-0 align-top leading-relaxed"
                      >
                        <span className={row.highlight ? "font-semibold text-white" : "font-light"}>
                          {String(prog[row.key])}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}

                {/* Key Program Benefits Row */}
                {tableViewFilter !== "requirements" && (
                  <tr className="bg-emerald-950/10">
                    <td className="p-4 font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-bold border-r border-white/10 bg-black/30 align-top">
                      Key Benefits &amp; Advantages
                    </td>
                    {selectedPrograms.map((prog) => (
                      <td
                        key={`${prog.id}-benefits`}
                        className="p-4 border-r border-white/10 last:border-r-0 align-top"
                      >
                        <ul className="space-y-2">
                          {prog.keyBenefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-gray-200">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="leading-snug">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                )}

                {/* Bottom CTA Row */}
                <tr className="bg-black/60">
                  <td className="p-4 font-mono text-[11px] uppercase tracking-wider text-gray-400 font-bold border-r border-white/10 align-middle">
                    Direct Next Step
                  </td>
                  {selectedPrograms.map((prog) => (
                    <td
                      key={`${prog.id}-action`}
                      className="p-4 border-r border-white/10 last:border-r-0 align-middle"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          onAction(
                            `Side-by-Side Comparison Inquiry: ${prog.name} (Compared with ${selectedPrograms
                              .map((p) => p.name)
                              .join(", ")})`
                          )
                        }
                        className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-gold-500 text-gold-300 hover:text-navy-950 border border-gold-400/40 font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>{prog.ctaText}</span>
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* 2027 Loan Limits Note + Direct Email & Call Buttons */}
          <div className="space-y-4 pt-1">
            <p className="text-xs text-gray-400 flex items-start gap-2 leading-relaxed">
              <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <span>
                2027 limits take effect January 1, 2027: $855,400 conforming baseline, up to $1,283,100 in high-cost areas. Limits vary by county.
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const programNames = selectedPrograms.map((p) => p.name);
                  const recipient = resolveRecipientEmail({
                    programsCompared: programNames,
                    loanType: programNames.join(", ")
                  });
                  const comparisonLines = selectedPrograms.map(
                    (p) =>
                      `• ${p.name} (${p.categoryName})\n  Best For: ${p.bestFor}\n  Min Credit: ${p.minCreditScore}\n  Down Payment / LTV: ${p.downPaymentLtv}\n  Income Docs: ${p.incomeVerification}\n  Loan Limits: ${p.loanLimitRange}`
                  );
                  const href = buildMailtoHref({
                    to: recipient,
                    subject: `Loan Program Comparison: ${programNames.join(" vs. ")}`,
                    loanType: `Program Comparison (${programNames.join(" vs. ")})`,
                    programsCompared: programNames,
                    notes: `Selected Programs & Key Rows:\n\n${comparisonLines.join("\n\n")}`
                  });
                  openMailtoLink(href);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-500/15 hover:bg-gold-500 text-gold-200 hover:text-navy-950 border border-gold-400/45 font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Email me this comparison</span>
              </button>

              <a
                href={YONAS_TEL_HREF}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 hover:from-gold-300 hover:to-amber-500 text-navy-950 font-mono text-xs font-black uppercase tracking-wider transition-all shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>Call Yonas to discuss ({YONAS_PHONE_DISPLAY})</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Combined Consultation Bar */}
      <div className="relative z-10 p-5 rounded-2xl bg-gradient-to-r from-gold-950/50 via-[#081126] to-gold-950/50 border border-gold-400/35 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0 mt-0.5 sm:mt-0" />
          <div className="text-xs text-gray-200 leading-relaxed">
            <strong className="text-white">Want a custom side-by-side rate &amp; payment worksheet?</strong> Our licensed loan officers (<strong className="text-gold-300">NMLS ID: 2643979</strong>) will run live wholesale pricing across 300+ lenders for your selected programs:{" "}
            <span className="text-gold-300 font-mono font-semibold">
              {selectedPrograms.map((p) => p.name).join(" vs. ") || "None selected"}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            onAction(
              `Custom Rate Comparison Worksheet Request: ${selectedPrograms
                .map((p) => p.name)
                .join(" vs. ")}`
            )
          }
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-mono text-xs font-black uppercase tracking-wider transition-all shrink-0 shadow-lg shadow-gold-500/20 cursor-pointer"
        >
          <span>Request Side-by-Side Quote →</span>
        </button>
      </div>
    </div>
  );
}
