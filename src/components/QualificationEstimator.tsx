import React, { useState, useMemo } from "react";
import {
  Sliders,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Building2,
  Home,
  Hammer,
  Briefcase,
  Landmark,
  Award,
  Info,
  RotateCcw,
  Search,
  DollarSign,
  BadgeCheck,
  Layers,
  Filter,
  Scale,
  Check,
  Plus,
  FileDown,
  Loader2,
  X
} from "lucide-react";
import {
  ApprovalAssessment,
  computeApprovalAssessment
} from "../utils/loanEligibilityEngine";
import {
  generateQualificationPdf,
  QualificationPdfResult
} from "../utils/generateQualificationPdf";

export interface QualificationEstimatorProps {
  onAction: (serviceTag: string) => void;
  selectedCompareIds?: string[];
  onToggleCompare?: (programId: string) => void;
  onSetCompareIds?: (programIds: string[]) => void;
  creditScore?: number;
  onCreditScoreChange?: (score: number) => void;
  noFicoMode?: boolean;
  onNoFicoModeChange?: (val: boolean) => void;
  propertyType?: EstimatorPropertyType;
  onPropertyTypeChange?: (prop: EstimatorPropertyType) => void;
  loanAmount?: number;
  onLoanAmountChange?: (amt: number) => void;
  borrowerProfile?: BorrowerSituationTag;
  onBorrowerProfileChange?: (profile: BorrowerSituationTag) => void;
}

export type EstimatorPropertyType =
  | "single-family-primary"
  | "rural-suburban"
  | "construction-renovation"
  | "investment-rental"
  | "fix-and-flip"
  | "commercial-business";

export type BorrowerSituationTag =
  | "all"
  | "standard"
  | "veteran"
  | "self-employed"
  | "investor-entity"
  | "specialized-credit";

export interface CatalogLoanProgram {
  id: string;
  name: string;
  categoryCode: "01" | "03" | "05" | "07" | "FEATURED";
  categoryLabel: string;
  description: string;
  ctaText: string;
  minCreditScore: number;
  maxLoanAmount: number;
  minLoanAmount: number;
  eligiblePropertyTypes: EstimatorPropertyType[];
  borrowerTags: BorrowerSituationTag[];
  bestFor: string;
  highlights: string[];
}

// Complete list of all loan programs from YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT
export const CURRENT_LOAN_PROGRAMS_LIST: CatalogLoanProgram[] = [
  // 01 — GOVERNMENT-BACKED & CONVENTIONAL MORTGAGES
  {
    id: "prog-va",
    name: "VA",
    categoryCode: "01",
    categoryLabel: "01 — GOVERNMENT-BACKED & CONVENTIONAL MORTGAGES",
    description:
      "A VA loan is a mortgage loan in the United States guaranteed by the U.S. Department of Veterans Affairs (VA). The loan may be issued by qualified lenders. The VA loan was designed to offer long-term financing to eligible American veterans or their qualifying surviving spouses.",
    ctaText: "Get my free VA loan quote →",
    minCreditScore: 580,
    minLoanAmount: 50000,
    maxLoanAmount: 3000000,
    eligiblePropertyTypes: ["single-family-primary", "rural-suburban", "construction-renovation"],
    borrowerTags: ["standard", "veteran"],
    bestFor: "Veterans & active military personnel",
    highlights: ["Zero down payment required", "No private mortgage insurance", "Competitive interest rates"]
  },
  {
    id: "prog-fha",
    name: "FHA",
    categoryCode: "01",
    categoryLabel: "01 — GOVERNMENT-BACKED & CONVENTIONAL MORTGAGES",
    description:
      "An FHA loan is a mortgage loan insured by the Federal Housing Administration (FHA). The federal government insures loans for FHA-approved lenders to reduce their risk of loss if a borrower defaults on mortgage payments. The FHA program was created in response to the foreclosures and defaults of the 1930s to provide mortgage lenders with adequate insurance and help stimulate the housing market by making loans accessible and affordable.",
    ctaText: "Get my free FHA loan quote →",
    minCreditScore: 580,
    minLoanAmount: 50000,
    maxLoanAmount: 1149825,
    eligiblePropertyTypes: ["single-family-primary", "rural-suburban"],
    borrowerTags: ["standard", "veteran", "specialized-credit"],
    bestFor: "First-time buyers & lower credit scores",
    highlights: ["Down payments as low as 3.5%", "Credit scores from 580", "Gift funds allowed for down payment"]
  },
  {
    id: "prog-usda",
    name: "USDA",
    categoryCode: "01",
    categoryLabel: "01 — GOVERNMENT-BACKED & CONVENTIONAL MORTGAGES",
    description:
      "The United States Department of Agriculture (USDA) gives eligible borrowers the opportunity to own a home in qualifying rural and suburban areas. Benefits may include flexible credit underwriting requirements and no down payment required.",
    ctaText: "Check if I qualify for a USDA loan →",
    minCreditScore: 620,
    minLoanAmount: 50000,
    maxLoanAmount: 766550,
    eligiblePropertyTypes: ["rural-suburban", "single-family-primary"],
    borrowerTags: ["standard", "veteran"],
    bestFor: "Buyers in rural & suburban areas",
    highlights: ["No down payment required", "Below-market interest rates", "Reduced mortgage insurance"]
  },
  {
    id: "prog-conventional",
    name: "Conventional",
    categoryCode: "01",
    categoryLabel: "01 — GOVERNMENT-BACKED & CONVENTIONAL MORTGAGES",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a conventional loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 620,
    minLoanAmount: 50000,
    maxLoanAmount: 766550,
    eligiblePropertyTypes: ["single-family-primary", "rural-suburban", "investment-rental"],
    borrowerTags: ["standard", "veteran"],
    bestFor: "Buyers with strong credit and steady income",
    highlights: ["Down payments as low as 3%", "Fixed & adjustable rate options", "No upfront mortgage insurance with 20% down"]
  },
  {
    id: "prog-jumbo",
    name: "Jumbo Loans",
    categoryCode: "01",
    categoryLabel: "01 — GOVERNMENT-BACKED & CONVENTIONAL MORTGAGES",
    description:
      "Financing for luxury properties and high-value homes that exceed conventional loan limits.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 680,
    minLoanAmount: 766551,
    maxLoanAmount: 10000000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental", "rural-suburban"],
    borrowerTags: ["standard", "self-employed", "investor-entity"],
    bestFor: "Buyers of high-value properties",
    highlights: ["Loan amounts above conforming limits", "Competitive jumbo rates", "Primary, secondary & investment"]
  },

  // 03 — CONSTRUCTION & HOME RENOVATION
  {
    id: "prog-construction",
    name: "Construction",
    categoryCode: "03",
    categoryLabel: "03 — CONSTRUCTION & HOME RENOVATION",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a construction loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 640,
    minLoanAmount: 100000,
    maxLoanAmount: 5000000,
    eligiblePropertyTypes: ["construction-renovation", "single-family-primary", "commercial-business"],
    borrowerTags: ["standard", "self-employed", "investor-entity"],
    bestFor: "Ground-up residential or commercial build projects",
    highlights: ["Custom draw schedules", "Lot acquisition + vertical build", "300+ lender construction network"]
  },
  {
    id: "prog-one-time-close",
    name: "One-Time Close Construction",
    categoryCode: "03",
    categoryLabel: "03 — CONSTRUCTION & HOME RENOVATION",
    description:
      "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers One-Time Close Construction loans.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 620,
    minLoanAmount: 100000,
    maxLoanAmount: 3500000,
    eligiblePropertyTypes: ["construction-renovation", "single-family-primary", "rural-suburban"],
    borrowerTags: ["standard", "veteran"],
    bestFor: "Homebuyers building a new custom residence",
    highlights: ["Single closing for construction & permanent mortgage", "Locks permanent structure upfront", "VA, FHA & Conventional OTC options"]
  },
  {
    id: "prog-renovation",
    name: "Renovation",
    categoryCode: "03",
    categoryLabel: "03 — CONSTRUCTION & HOME RENOVATION",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a renovation loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 620,
    minLoanAmount: 75000,
    maxLoanAmount: 3000000,
    eligiblePropertyTypes: ["construction-renovation", "single-family-primary", "investment-rental"],
    borrowerTags: ["standard", "self-employed", "investor-entity"],
    bestFor: "Updating or expanding an existing property",
    highlights: ["Based on After-Improved Value", "Covers structural and cosmetic upgrades", "Primary & investment homes"]
  },
  {
    id: "prog-fha-203k",
    name: "FHA 203(k)",
    categoryCode: "03",
    categoryLabel: "03 — CONSTRUCTION & HOME RENOVATION",
    description:
      "An FHA 203(k) loan is backed by the federal government and available to eligible buyers who want to renovate a home. It allows the borrower to finance the home purchase and qualifying renovations through one loan.",
    ctaText: "Get my free 203(k) loan quote →",
    minCreditScore: 580,
    minLoanAmount: 50000,
    maxLoanAmount: 1149825,
    eligiblePropertyTypes: ["construction-renovation", "single-family-primary"],
    borrowerTags: ["standard", "specialized-credit"],
    bestFor: "Buyers combining home purchase and renovation in one loan",
    highlights: ["3.5% down payment on purchase + rehab", "Federal government-backed insurance", "Standard & Limited 203(k) tracks"]
  },

  // 05 — INVESTMENT & BUSINESS FINANCING
  {
    id: "prog-investor",
    name: "Investor",
    categoryCode: "05",
    categoryLabel: "05 — INVESTMENT & BUSINESS FINANCING",
    description:
      "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers NO DOC programs for investors.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 600,
    minLoanAmount: 75000,
    maxLoanAmount: 5000000,
    eligiblePropertyTypes: ["investment-rental", "fix-and-flip", "commercial-business"],
    borrowerTags: ["investor-entity", "self-employed", "standard"],
    bestFor: "Real estate investors & landlords seeking NO DOC execution",
    highlights: ["Zero personal tax returns or W-2s", "Rapid asset-based underwriting", "Multi-unit & portfolio eligible"]
  },
  {
    id: "prog-fix-and-flip",
    name: "Fix-and-Flip",
    categoryCode: "05",
    categoryLabel: "05 — INVESTMENT & BUSINESS FINANCING",
    description:
      "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers Hard Money and Fix-and-Flip programs.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 550,
    minLoanAmount: 75000,
    maxLoanAmount: 5000000,
    eligiblePropertyTypes: ["fix-and-flip", "construction-renovation", "investment-rental"],
    borrowerTags: ["investor-entity", "self-employed", "specialized-credit", "standard"],
    bestFor: "Value-add real estate acquisition & rapid rehabilitation",
    highlights: ["Up to 90% of purchase + 100% of rehab", "Underwritten on After-Repair Value (ARV)", "Fast bridge closings"]
  },
  {
    id: "prog-hard-money",
    name: "Hard Money",
    categoryCode: "05",
    categoryLabel: "05 — INVESTMENT & BUSINESS FINANCING",
    description:
      "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers Hard Money and Fix-and-Flip programs.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 500,
    minLoanAmount: 75000,
    maxLoanAmount: 7500000,
    eligiblePropertyTypes: ["fix-and-flip", "investment-rental", "commercial-business", "construction-renovation"],
    borrowerTags: ["investor-entity", "specialized-credit", "self-employed", "standard"],
    bestFor: "Time-sensitive acquisitions & equity-driven scenarios",
    highlights: ["Asset-collateralized underwriting", "Minimal credit score barriers", "Rapid funding turnaround"]
  },
  {
    id: "prog-dscr",
    name: "DSCR",
    categoryCode: "05",
    categoryLabel: "05 — INVESTMENT & BUSINESS FINANCING",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a DSCR loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 620,
    minLoanAmount: 100000,
    maxLoanAmount: 5000000,
    eligiblePropertyTypes: ["investment-rental", "commercial-business"],
    borrowerTags: ["investor-entity", "self-employed", "standard"],
    bestFor: "Long-term & short-term rental property investors",
    highlights: ["Qualified on property rental cash flow (DSCR)", "No personal income or DTI calculation", "1–4 unit & multi-family"]
  },
  {
    id: "prog-close-in-llc",
    name: "Close in LLC",
    categoryCode: "05",
    categoryLabel: "05 — INVESTMENT & BUSINESS FINANCING",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether closing in an LLC fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 600,
    minLoanAmount: 100000,
    maxLoanAmount: 7500000,
    eligiblePropertyTypes: ["investment-rental", "fix-and-flip", "commercial-business"],
    borrowerTags: ["investor-entity", "self-employed"],
    bestFor: "Investors vesting title in an LLC or corporation",
    highlights: ["Corporate entity liability protection", "Compatible with DSCR, Fix-and-Flip & Portfolio loans", "Streamlined entity documentation"]
  },
  {
    id: "prog-cross-collateral",
    name: "Cross-Collateral",
    categoryCode: "05",
    categoryLabel: "05 — INVESTMENT & BUSINESS FINANCING",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a cross-collateral loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 600,
    minLoanAmount: 150000,
    maxLoanAmount: 10000000,
    eligiblePropertyTypes: ["investment-rental", "fix-and-flip", "commercial-business"],
    borrowerTags: ["investor-entity", "self-employed"],
    bestFor: "Portfolio owners leveraging equity across multiple properties",
    highlights: ["Use existing real estate equity instead of cash down", "Blanket multi-property financing", "Unlock trapped portfolio capital"]
  },
  {
    id: "prog-sba",
    name: "SBA",
    categoryCode: "05",
    categoryLabel: "05 — INVESTMENT & BUSINESS FINANCING",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether an SBA loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 640,
    minLoanAmount: 150000,
    maxLoanAmount: 5000000,
    eligiblePropertyTypes: ["commercial-business"],
    borrowerTags: ["self-employed", "investor-entity", "standard"],
    bestFor: "Owner-occupied commercial real estate & business expansion",
    highlights: ["SBA 7(a) and SBA 504 structures", "Low down payment (10%) with long amortizations", "Working capital, equipment & real estate"]
  },

  // 07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS
  {
    id: "prog-non-qm",
    name: "Non-QM",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a Non-QM loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 580,
    minLoanAmount: 100000,
    maxLoanAmount: 5000000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental", "rural-suburban"],
    borrowerTags: ["self-employed", "specialized-credit", "investor-entity"],
    bestFor: "Borrowers outside traditional agency box guidelines",
    highlights: ["Flexible DTI and credit event seasoning", "Alternative income verification", "Loan amounts up to $5M"]
  },
  {
    id: "prog-self-employed",
    name: "Self-Employed",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers Bank Statement programs for self-employed borrowers.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 600,
    minLoanAmount: 100000,
    maxLoanAmount: 4000000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental", "commercial-business", "rural-suburban"],
    borrowerTags: ["self-employed"],
    bestFor: "Business owners, 1099 contractors & entrepreneurs",
    highlights: ["No tax returns required", "Qualify on gross business cash flow", "1099 & P&L statement options"]
  },
  {
    id: "prog-bank-statement",
    name: "Bank Statement",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers Bank Statement programs for self-employed borrowers.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 600,
    minLoanAmount: 100000,
    maxLoanAmount: 4000000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental", "rural-suburban"],
    borrowerTags: ["self-employed"],
    bestFor: "Self-employed buyers with strong bank deposits",
    highlights: ["12 or 24 months personal or business statements", "Flexible expense ratio factors", "Up to 90% LTV with no MI"]
  },
  {
    id: "prog-asset-depletion",
    name: "Asset Depletion",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether an asset depletion loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 660,
    minLoanAmount: 150000,
    maxLoanAmount: 5000000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental"],
    borrowerTags: ["self-employed", "specialized-credit", "investor-entity"],
    bestFor: "High-net-worth borrowers & retirees with liquid assets",
    highlights: ["Qualify using checking, savings, stocks & retirement accounts", "No employment or W-2 required", "Ideal for high-balance purchases"]
  },
  {
    id: "prog-stated-income",
    name: "Stated Income",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a stated income loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 620,
    minLoanAmount: 100000,
    maxLoanAmount: 3500000,
    eligiblePropertyTypes: ["investment-rental", "single-family-primary", "commercial-business"],
    borrowerTags: ["self-employed", "investor-entity"],
    bestFor: "Borrowers with complex multi-stream income structures",
    highlights: ["Streamlined income declaration", "Reserve-backed underwriting", "Fast underwriting clearance"]
  },
  {
    id: "prog-no-income",
    name: "No Income",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a no-income program fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 620,
    minLoanAmount: 100000,
    maxLoanAmount: 3500000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental"],
    borrowerTags: ["self-employed", "specialized-credit", "investor-entity"],
    bestFor: "Equity-rich buyers seeking zero income verification",
    highlights: ["No employment or income disclosures on application", "Underwritten on credit, equity & liquid reserves", "Primary & investment options"]
  },
  {
    id: "prog-no-ratio",
    name: "No Ratio",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a no-ratio loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 620,
    minLoanAmount: 100000,
    maxLoanAmount: 3500000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental"],
    borrowerTags: ["self-employed", "specialized-credit"],
    bestFor: "Borrowers with high debt-to-income (DTI) obligations",
    highlights: ["Zero DTI ratio calculation", "Employment verified without income ratio cap", "Flexible reserve guidelines"]
  },
  {
    id: "prog-verified-employment",
    name: "Verified Employment",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a verified employment program fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 620,
    minLoanAmount: 100000,
    maxLoanAmount: 3000000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental"],
    borrowerTags: ["standard", "specialized-credit"],
    bestFor: "Wage earners qualifying via Written Verification of Employment (WVOE)",
    highlights: ["Written Verification of Employment (WVOE) only", "No tax returns or paystubs required", "Streamlined employer confirmation"]
  },
  {
    id: "prog-no-fico",
    name: "No FICO",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a no-FICO program fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 300,
    minLoanAmount: 75000,
    maxLoanAmount: 2500000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental", "rural-suburban"],
    borrowerTags: ["specialized-credit"],
    bestFor: "Borrowers without an established U.S. credit score",
    highlights: ["Alternative trade lines (rent, utilities, insurance)", "Manual underwriting support", "Available across Non-QM & government tracks"]
  },
  {
    id: "prog-itin",
    name: "ITIN",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether an ITIN loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 580,
    minLoanAmount: 75000,
    maxLoanAmount: 2500000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental"],
    borrowerTags: ["specialized-credit", "self-employed"],
    bestFor: "ITIN cardholders purchasing or refinancing U.S. real estate",
    highlights: ["Qualify with IRS Individual Taxpayer Identification Number", "W-2, 1099, or Bank Statement income accepted", "Competitive down payment options"]
  },
  {
    id: "prog-foreign-national",
    name: "Foreign National",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a foreign national loan fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 300,
    minLoanAmount: 100000,
    maxLoanAmount: 5000000,
    eligiblePropertyTypes: ["investment-rental", "single-family-primary", "commercial-business"],
    borrowerTags: ["specialized-credit", "investor-entity"],
    bestFor: "Non-U.S. citizens investing in U.S. residential or commercial property",
    highlights: ["No U.S. credit score or SSN required", "Qualify with passport, visa & DSCR/international assets", "Close in U.S. LLC available"]
  },
  {
    id: "prog-bankruptcy-foreclosure",
    name: "Bankruptcy & Foreclosure",
    categoryCode: "07",
    categoryLabel: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    description:
      "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a loan after bankruptcy or foreclosure fits your goals and how it compares with your other options.",
    ctaText: "Talk to a Loan Officer →",
    minCreditScore: 500,
    minLoanAmount: 75000,
    maxLoanAmount: 2500000,
    eligiblePropertyTypes: ["single-family-primary", "investment-rental", "fix-and-flip"],
    borrowerTags: ["specialized-credit"],
    bestFor: "Borrowers recovering from recent bankruptcy, foreclosure, or short sale",
    highlights: ["1-day out of Bankruptcy or Foreclosure programs", "No waiting period Non-QM options", "Pathway to refinance into conventional rates"]
  }
];

export const PROPERTY_TYPE_CHOICES: {
  id: EstimatorPropertyType;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "single-family-primary",
    label: "Primary Residence",
    sublabel: "Single-Family, Condo, Townhome (1–4 Units)",
    icon: Home
  },
  {
    id: "investment-rental",
    label: "Investment / Rental Property",
    sublabel: "DSCR, Multi-Unit, Portfolio & LLC Vesting",
    icon: Building2
  },
  {
    id: "construction-renovation",
    label: "Construction or Home Renovation",
    sublabel: "New Build, One-Time Close, FHA 203(k)",
    icon: Hammer
  },
  {
    id: "fix-and-flip",
    label: "Fix-and-Flip / Bridge Asset",
    sublabel: "Hard Money, Rehab & Value-Add Acquisition",
    icon: Sparkles
  },
  {
    id: "rural-suburban",
    label: "Rural / Suburban Property",
    sublabel: "USDA 0% Down Eligible & Suburban Homes",
    icon: Landmark
  },
  {
    id: "commercial-business",
    label: "Commercial / Business SBA",
    sublabel: "Commercial Real Estate, SBA & Cross-Collateral",
    icon: Briefcase
  }
];

export const BORROWER_PROFILE_TAGS: { id: BorrowerSituationTag; label: string }[] = [
  { id: "all", label: "Show All Eligible Options" },
  { id: "standard", label: "W-2 / Full Doc" },
  { id: "veteran", label: "U.S. Veteran / Military (VA)" },
  { id: "self-employed", label: "Self-Employed / Bank Statement" },
  { id: "investor-entity", label: "Real Estate Investor / Close in LLC" },
  { id: "specialized-credit", label: "ITIN / Foreign National / No FICO / Recovery" }
];

export const LOAN_AMOUNT_PRESETS = [250000, 450000, 650000, 850000, 1500000, 3000000];

export const ESTIMATOR_TO_COMPARE_ID_MAP: Record<string, string> = {
  "prog-va": "va-loan",
  "prog-fha": "fha-loan",
  "prog-usda": "usda-loan",
  "prog-conventional": "conventional-loan",
  "prog-jumbo": "jumbo-loan",
  "prog-construction": "construction-loan",
  "prog-one-time-close": "one-time-close-construction",
  "prog-renovation": "renovation-loan",
  "prog-fha-203k": "fha-203k-loan",
  "prog-investor": "investor-no-doc",
  "prog-fix-and-flip": "fix-and-flip",
  "prog-hard-money": "hard-money",
  "prog-dscr": "dscr-loan",
  "prog-close-in-llc": "close-in-llc",
  "prog-cross-collateral": "cross-collateral",
  "prog-sba": "sba-loan",
  "prog-non-qm": "non-qm",
  "prog-self-employed": "self-employed",
  "prog-bank-statement": "bank-statement",
  "prog-asset-depletion": "asset-depletion",
  "prog-stated-income": "stated-income",
  "prog-no-income": "no-income",
  "prog-no-ratio": "no-ratio",
  "prog-verified-employment": "verified-employment",
  "prog-no-fico": "no-fico",
  "prog-itin": "itin-loan",
  "prog-foreign-national": "foreign-national",
  "prog-bankruptcy-foreclosure": "bankruptcy-foreclosure"
};

export default function QualificationEstimator({
  onAction,
  selectedCompareIds = [],
  onToggleCompare,
  onSetCompareIds,
  creditScore: controlledCreditScore,
  onCreditScoreChange,
  noFicoMode: controlledNoFicoMode,
  onNoFicoModeChange,
  propertyType: controlledPropertyType,
  onPropertyTypeChange,
  loanAmount: controlledLoanAmount,
  onLoanAmountChange,
  borrowerProfile: controlledBorrowerProfile,
  onBorrowerProfileChange
}: QualificationEstimatorProps) {
  const [internalCreditScore, setInternalCreditScore] = useState<number>(710);
  const [internalNoFicoMode, setInternalNoFicoMode] = useState<boolean>(false);
  const [internalPropertyType, setInternalPropertyType] = useState<EstimatorPropertyType>("single-family-primary");
  const [internalLoanAmount, setInternalLoanAmount] = useState<number>(450000);
  const [internalBorrowerProfile, setInternalBorrowerProfile] = useState<BorrowerSituationTag>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const [exportConfirmation, setExportConfirmation] = useState<QualificationPdfResult | null>(null);

  const creditScore = controlledCreditScore ?? internalCreditScore;
  const setCreditScore = onCreditScoreChange ?? setInternalCreditScore;
  const noFicoMode = controlledNoFicoMode ?? internalNoFicoMode;
  const setNoFicoMode = onNoFicoModeChange ?? setInternalNoFicoMode;
  const propertyType = controlledPropertyType ?? internalPropertyType;
  const setPropertyType = onPropertyTypeChange ?? setInternalPropertyType;
  const loanAmount = controlledLoanAmount ?? internalLoanAmount;
  const setLoanAmount = onLoanAmountChange ?? setInternalLoanAmount;
  const borrowerProfile = controlledBorrowerProfile ?? internalBorrowerProfile;
  const setBorrowerProfile = onBorrowerProfileChange ?? setInternalBorrowerProfile;

  const effectiveScore = noFicoMode ? 300 : creditScore;

  const creditTierBadge = useMemo(() => {
    if (noFicoMode) return { label: "No FICO / International / Recovery", color: "text-cyan-300 border-cyan-400/40 bg-cyan-500/15" };
    if (creditScore >= 740) return { label: "740+ Excellent (Tier-1 Wholesale Pricing)", color: "text-emerald-300 border-emerald-400/40 bg-emerald-500/15" };
    if (creditScore >= 680) return { label: "680–739 Good (Strong Wholesale Access)", color: "text-gold-300 border-gold-400/40 bg-gold-500/15" };
    if (creditScore >= 620) return { label: "620–679 Fair (Gov, DSCR & Non-QM Eligible)", color: "text-amber-300 border-amber-400/40 bg-amber-500/15" };
    if (creditScore >= 580) return { label: "580–619 Flexible (FHA, VA, 203k & Non-QM)", color: "text-amber-300 border-amber-400/40 bg-amber-500/15" };
    return { label: "Below 580 (Hard Money, Recovery & Specialized)", color: "text-cyan-300 border-cyan-400/40 bg-cyan-500/15" };
  }, [creditScore, noFicoMode]);

  // Filter recommended loan programs from our current list based on user inputs
  const recommendedPrograms = useMemo(() => {
    return CURRENT_LOAN_PROGRAMS_LIST.filter((prog) => {
      // 1. Property Type match
      const matchesProperty = prog.eligiblePropertyTypes.includes(propertyType);
      if (!matchesProperty) return false;

      // 2. Credit Score match
      const matchesCredit = effectiveScore >= prog.minCreditScore;
      if (!matchesCredit) return false;

      // 3. Loan Amount match
      const matchesAmount = loanAmount >= prog.minLoanAmount && loanAmount <= prog.maxLoanAmount;
      if (!matchesAmount) return false;

      // 4. Optional Borrower Situation filter
      if (borrowerProfile !== "all" && !prog.borrowerTags.includes(borrowerProfile)) {
        return false;
      }

      // 5. Optional Category filter
      if (categoryFilter !== "all" && prog.categoryCode !== categoryFilter) {
        return false;
      }

      return true;
    });
  }, [propertyType, effectiveScore, loanAmount, borrowerProfile, categoryFilter]);

  // Pair each matched program with its automated Probability of Approval assessment
  const assessedRecommendations = useMemo(() => {
    return recommendedPrograms
      .map((prog) =>
        computeApprovalAssessment(
          prog,
          effectiveScore,
          noFicoMode,
          propertyType,
          loanAmount,
          borrowerProfile
        )
      )
      .filter((item): item is ApprovalAssessment<CatalogLoanProgram> => Boolean(item))
      .sort((a, b) => b.probability - a.probability);
  }, [recommendedPrograms, effectiveScore, noFicoMode, propertyType, loanAmount, borrowerProfile]);

  const estimatedMonthlyPayment = useMemo(() => {
    const annualRate = effectiveScore >= 740 ? 0.0625 : effectiveScore >= 680 ? 0.065 : effectiveScore >= 620 ? 0.0685 : 0.0735;
    const r = annualRate / 12;
    const n = 360;
    return Math.round((loanAmount * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1));
  }, [loanAmount, effectiveScore]);

  const handleExportPdf = () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);

    const propertyLabel =
      PROPERTY_TYPE_CHOICES.find((p) => p.id === propertyType)?.label || "Primary Residence";
    const profileLabel =
      BORROWER_PROFILE_TAGS.find((t) => t.id === borrowerProfile)?.label || "Show All Eligible Options";
    const categoryLabelMap: Record<string, string> = {
      all: "All Matched Categories",
      "01": "01 - Gov & Conventional",
      "03": "03 - Construction & Rehab",
      "05": "05 - Investment & Business",
      "07": "07 - Flexible / Non-QM"
    };

    try {
      const result = generateQualificationPdf({
        creditScoreDisplay: noFicoMode ? "No FICO / Alt Credit" : `${creditScore} FICO`,
        creditTierLabel: creditTierBadge.label,
        propertyTypeLabel: propertyLabel,
        loanAmount,
        estimatedMonthlyPayment,
        borrowerProfileLabel: profileLabel,
        categoryFilterLabel: categoryLabelMap[categoryFilter] || "All Matched Categories",
        recommendations: assessedRecommendations.map((item) => ({
          name: item.program.name,
          categoryCode: item.program.categoryCode,
          categoryLabel: item.program.categoryLabel,
          probability: item.probability,
          tierLabel: item.tierLabel,
          creditScoreFit: item.creditScoreFit,
          propertyFit: item.propertyFit,
          loanSizeFit: item.loanSizeFit,
          minCreditScore: item.program.minCreditScore,
          minLoanAmount: item.program.minLoanAmount,
          maxLoanAmount: item.program.maxLoanAmount,
          bestFor: item.program.bestFor,
          highlights: item.program.highlights,
          underwritingNote: item.underwritingNote
        }))
      });
      setExportConfirmation(result);
    } finally {
      setTimeout(() => {
        setIsExportingPdf(false);
      }, 350);
    }
  };

  const handleReset = () => {
    setCreditScore(710);
    setNoFicoMode(false);
    setPropertyType("single-family-primary");
    setLoanAmount(450000);
    setBorrowerProfile("all");
    setCategoryFilter("all");
    setExportConfirmation(null);
  };

  return (
    <div
      id="qualification-estimator"
      className="rounded-3xl bg-gradient-to-b from-[#0A132C] via-[#060C1D] to-[#030712] border-2 border-gold-400/45 p-6 sm:p-8 lg:p-10 shadow-[0_0_60px_rgba(212,175,55,0.16)] relative overflow-hidden space-y-8"
    >
      {/* Ambient Background Lighting */}
      <div className="absolute -top-24 left-1/3 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-400/40 text-gold-300 text-xs font-mono uppercase tracking-widest font-bold">
            <Sliders className="w-3.5 h-3.5 text-gold-400" />
            <span>Interactive Qualification Estimator • 300+ Wholesale Lenders</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
            Qualification Estimator
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
            Enter your estimated credit score, property type, and target loan amount to view a non-binding assessment of the recommended loan programs from our full lending catalog (Categories 01, 03, 05 &amp; 07).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-center">
          <div className="px-3.5 py-2 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-mono text-xs flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Non-Binding • Zero Credit Impact</span>
          </div>
          <button
            type="button"
            onClick={handleExportPdf}
            disabled={isExportingPdf}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 disabled:opacity-60 text-navy-950 font-mono text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
          >
            {isExportingPdf ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FileDown className="w-3.5 h-3.5 stroke-[2.5]" />
            )}
            <span>{isExportingPdf ? "Generating PDF..." : "Export to PDF"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-mono text-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Inputs</span>
          </button>
        </div>
      </div>

      {/* PDF Export Confirmation Banner */}
      {exportConfirmation && (
        <div className="relative z-10 p-3.5 sm:p-4 rounded-xl bg-emerald-950/70 border border-emerald-400/45 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5 text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
            <div className="text-emerald-100 leading-relaxed">
              <strong className="text-white">PDF Report Downloaded:</strong>{" "}
              <span className="font-mono text-emerald-300">{exportConfirmation.fileName}</span>{" "}
              <span className="text-emerald-200/80">
                ({exportConfirmation.pageCount}{" "}
                {exportConfirmation.pageCount === 1 ? "page" : "pages"} • Ref:{" "}
                {exportConfirmation.reportId})
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setExportConfirmation(null)}
            aria-label="Dismiss PDF download confirmation"
            className="p-1 rounded-lg text-emerald-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Interactive Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT PANEL (5 Cols): INPUT CONTROLS */}
        <div className="lg:col-span-5 space-y-6 bg-black/50 p-5 sm:p-6 rounded-2xl border border-white/10">
          {/* 1. Credit Score Input */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono uppercase tracking-wider text-gold-400 font-bold">
                1. Estimated Credit Score
              </label>
              <span className="text-lg font-serif font-bold text-white tabular-nums">
                {noFicoMode ? "No FICO / Alt" : `${creditScore} FICO`}
              </span>
            </div>

            <div className={`px-3 py-1.5 rounded-lg border text-[11px] font-mono ${creditTierBadge.color}`}>
              ● {creditTierBadge.label}
            </div>

            {!noFicoMode && (
              <input
                type="range"
                min={500}
                max={820}
                step={5}
                value={creditScore}
                onChange={(e) => setCreditScore(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 rounded-lg bg-white/10"
              />
            )}

            {/* Quick Credit Score Presets */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
              {[
                { label: "760+", val: 760, noFico: false },
                { label: "700", val: 700, noFico: false },
                { label: "640", val: 640, noFico: false },
                { label: "580", val: 580, noFico: false },
                { label: "No FICO", val: 500, noFico: true }
              ].map((preset) => {
                const isSelected = preset.noFico
                  ? noFicoMode
                  : !noFicoMode && Math.abs(creditScore - preset.val) < 25;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setNoFicoMode(preset.noFico);
                      setCreditScore(preset.val);
                      if (preset.noFico) {
                        setBorrowerProfile("specialized-credit");
                      }
                    }}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-mono transition-all cursor-pointer border text-center ${
                      isSelected
                        ? "bg-gold-500 text-navy-950 font-bold border-gold-400"
                        : "bg-white/5 text-gray-300 hover:text-white border-white/10"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Property Type Selection */}
          <div className="space-y-2.5">
            <label className="text-xs font-mono uppercase tracking-wider text-gold-400 font-bold block">
              2. Property Type
            </label>
            <div className="space-y-2">
              {PROPERTY_TYPE_CHOICES.map((prop) => {
                const Icon = prop.icon;
                const isSelected = propertyType === prop.id;
                return (
                  <button
                    key={prop.id}
                    type="button"
                    onClick={() => setPropertyType(prop.id)}
                    className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? "bg-gradient-to-r from-gold-500/25 to-amber-500/10 border-gold-400 text-white shadow-md"
                        : "bg-white/[0.03] border-white/10 text-gray-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? "bg-gold-500 text-navy-950" : "bg-white/5 text-gold-400"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-white truncate">{prop.label}</div>
                      <div className="text-[10px] text-gray-400 truncate">{prop.sublabel}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Target Loan Amount */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono uppercase tracking-wider text-gold-400 font-bold">
                3. Target Loan Amount
              </label>
              <span className="text-lg font-serif font-bold text-gold-300 tabular-nums">
                ${loanAmount.toLocaleString()}
              </span>
            </div>

            <input
              type="range"
              min={75000}
              max={5000000}
              step={25000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer h-2 rounded-lg bg-white/10"
            />

            <div className="flex flex-wrap gap-1.5">
              {LOAN_AMOUNT_PRESETS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setLoanAmount(amt)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer border ${
                    loanAmount === amt
                      ? "bg-gold-500 text-navy-950 font-bold border-gold-400"
                      : "bg-white/5 text-gray-300 hover:text-white border-white/10"
                  }`}
                >
                  ${amt >= 1000000 ? `${(amt / 1000000).toFixed(1)}M` : `${amt / 1000}K`}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Optional Borrower Qualification Filter */}
          <div className="space-y-2.5">
            <label className="text-xs font-mono uppercase tracking-wider text-gold-400 font-bold block">
              4. Borrower Qualification Focus (Optional)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {BORROWER_PROFILE_TAGS.map((tag) => {
                const isSelected = borrowerProfile === tag.id;
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => setBorrowerProfile(tag.id)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-gold-500 text-navy-950 font-bold border-gold-400"
                        : "bg-white/5 text-gray-300 hover:text-white border-white/10"
                    }`}
                  >
                    {tag.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL (7 Cols): RECOMMENDED LOAN PROGRAMS FROM CURRENT LIST */}
        <div className="lg:col-span-7 space-y-6">
          {/* Assessment Summary Bar */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-[#0F1E45] via-[#09132C] to-[#0B1736] border-2 border-gold-400/50 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-300 font-bold">
                  Non-Binding Program Match Results
                </span>
              </div>
              <span className="text-xs font-mono text-gold-300">
                300+ Wholesale Lenders • NMLS #2643979
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-black/45 border border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">
                  Recommended Programs
                </span>
                <div className="text-2xl font-serif font-bold text-white mt-0.5">
                  {recommendedPrograms.length}{" "}
                  <span className="text-xs font-mono text-gold-300 font-normal">Matched</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-black/45 border border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">
                  Target Loan Sizing
                </span>
                <div className="text-2xl font-serif font-bold text-gold-300 mt-0.5 tabular-nums">
                  ${loanAmount.toLocaleString()}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-black/45 border border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">
                  Est. Monthly P&amp;I
                </span>
                <div className="text-2xl font-serif font-bold text-white mt-0.5 tabular-nums">
                  ${estimatedMonthlyPayment.toLocaleString()}
                  <span className="text-xs font-mono text-gray-400 font-normal">/mo</span>
                </div>
              </div>
            </div>

            {/* Category Quick Filter inside Results */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono text-gray-400 uppercase mr-1 flex items-center gap-1">
                  <Filter className="w-3 h-3 text-gold-400" />
                  <span>Category:</span>
                </span>
                {[
                  { code: "all", label: "All Matched" },
                  { code: "01", label: "01 — Gov & Conventional" },
                  { code: "03", label: "03 — Construction & Rehab" },
                  { code: "05", label: "05 — Investment & Business" },
                  { code: "07", label: "07 — Flexible / Non-QM" }
                ].map((cat) => (
                  <button
                    key={cat.code}
                    type="button"
                    onClick={() => setCategoryFilter(cat.code)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer border ${
                      categoryFilter === cat.code
                        ? "bg-gold-500 text-navy-950 font-bold border-gold-400"
                        : "bg-black/40 text-gray-300 hover:text-white border-white/10"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportPdf}
                  disabled={isExportingPdf}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-navy-950 border border-emerald-400/50 font-mono text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {isExportingPdf ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <FileDown className="w-3.5 h-3.5" />
                  )}
                  <span>Download PDF Summary</span>
                </button>

                {onSetCompareIds && assessedRecommendations.length >= 2 && (
                  <a
                    href="#compare-loan-programs"
                    onClick={() => {
                      const topIds = assessedRecommendations
                        .slice(0, 4)
                        .map((item) => ESTIMATOR_TO_COMPARE_ID_MAP[item.program.id])
                        .filter(Boolean);
                      if (topIds.length >= 2) {
                        onSetCompareIds(topIds);
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-gold-500/20 hover:bg-gold-500 text-gold-300 hover:text-navy-950 border border-gold-400/50 font-mono text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Scale className="w-3.5 h-3.5" />
                    <span>Compare Top {Math.min(4, assessedRecommendations.length)} Matches Side-by-Side</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Recommended Programs List */}
          {recommendedPrograms.length === 0 ? (
            <div className="p-8 rounded-2xl bg-black/45 border border-white/10 text-center space-y-3">
              <p className="text-sm text-gray-300 font-mono">
                No programs matched that exact filter combination. Try selecting "All Matched" or adjusting your loan amount / property type.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter("all");
                  setBorrowerProfile("all");
                }}
                className="px-4 py-2 rounded-lg bg-gold-500 text-navy-950 font-mono text-xs font-bold cursor-pointer"
              >
                Show All Eligible Programs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[680px] overflow-y-auto pr-1">
              {assessedRecommendations.map((assessment) => {
                const prog = assessment.program;
                const compareId = ESTIMATOR_TO_COMPARE_ID_MAP[prog.id];
                const isComparing = compareId ? selectedCompareIds.includes(compareId) : false;
                const probBadgeStyle =
                  assessment.tierTone === "emerald"
                    ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
                    : assessment.tierTone === "gold"
                    ? "bg-gold-500/15 border-gold-400/40 text-gold-300"
                    : "bg-amber-500/15 border-amber-400/40 text-amber-300";
                const probBarStyle =
                  assessment.tierTone === "emerald"
                    ? "bg-emerald-400"
                    : assessment.tierTone === "gold"
                    ? "bg-gold-400"
                    : "bg-amber-400";

                return (
                  <div
                    key={prog.id}
                    className={`p-5 rounded-2xl bg-gradient-to-b from-[#09132B] to-[#040917] border transition-all shadow-lg flex flex-col justify-between space-y-4 ${
                      isComparing
                        ? "border-gold-400 shadow-[0_0_25px_rgba(212,175,55,0.18)]"
                        : "border-gold-400/35 hover:border-gold-400"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                        <span className="px-2 py-0.5 rounded bg-gold-500/20 border border-gold-400/40 text-gold-300 font-mono text-[10px] font-bold uppercase">
                          Category {prog.categoryCode}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold tabular-nums ${probBadgeStyle}`}
                          >
                            {assessment.probability}% Est. Approval
                          </span>
                          {onToggleCompare && compareId && (
                            <button
                              type="button"
                              onClick={() => onToggleCompare(compareId)}
                              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all flex items-center gap-1 cursor-pointer border ${
                                isComparing
                                  ? "bg-gold-500 text-navy-950 border-gold-300"
                                  : "bg-white/5 hover:bg-gold-500/20 text-gray-300 hover:text-gold-300 border-white/15"
                              }`}
                            >
                              {isComparing ? (
                                <>
                                  <Check className="w-3 h-3 stroke-[2.5]" />
                                  <span>Comparing</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3 h-3" />
                                  <span>Compare</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Compact Approval Probability Bar */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
                          <span>{assessment.tierLabel}</span>
                          <span className="tabular-nums text-gray-300">
                            Credit {assessment.creditScoreFit}% • Sizing {assessment.loanSizeFit}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${probBarStyle}`}
                            style={{ width: `${assessment.probability}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <h4 className="text-lg font-serif font-bold text-white">
                          {prog.name}
                        </h4>
                        <p className="text-[11px] font-mono text-gold-300 mt-0.5">
                          Best For: {prog.bestFor}
                        </p>
                      </div>

                      <p className="text-xs text-gray-300 font-light leading-relaxed">
                        {prog.description}
                      </p>

                      <div className="space-y-1 pt-1">
                        {prog.highlights.map((h, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() =>
                          onAction(
                            `Qualification Estimator — ${prog.name} (${prog.categoryLabel}) | Score: ${
                              noFicoMode ? "No FICO" : creditScore
                            } | Loan: $${loanAmount.toLocaleString()}`
                          )
                        }
                        className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-mono text-xs font-black uppercase tracking-wider transition-all shadow-md flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="truncate">{prog.ctaText.replace(/\s*→$/, "")}</span>
                        <span>→</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Non-Binding Regulatory Disclaimer */}
          <div className="p-4 rounded-xl bg-black/50 border border-white/10 flex items-start gap-3 text-[11px] text-gray-400 leading-relaxed">
            <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-200">Non-Binding Preliminary Assessment:</strong> This Qualification Estimator provides an educational preview of recommended programs from{" "}
              <strong className="text-white">YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT (NMLS ID: 2643979)</strong> across our 300+ wholesale lender network. It is not a formal credit decision or TILA Loan Estimate.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
