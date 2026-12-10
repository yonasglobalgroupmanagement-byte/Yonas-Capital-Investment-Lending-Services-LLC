import React, { useState, useId, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Coins, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  Award, 
  FileSpreadsheet, 
  Landmark, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowRight, 
  Sliders, 
  Building2, 
  Home, 
  Briefcase, 
  Percent, 
  Calendar, 
  HelpCircle, 
  Sparkles, 
  Activity, 
  BookOpen, 
  ChevronRight, 
  X, 
  FileText, 
  Check,
  Target,
  FileCheck,
  Compass,
  Scale,
  Network,
  BadgeCheck,
  Layers,
  Shield,
  Lock,
  Info,
  ExternalLink,
  Download,
  Loader2,
  FileDown,
  Calculator,
  Phone,
  Plus
} from "lucide-react";
import { generateCompliancePdf } from "../utils/generateCompliancePdf";
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from "recharts";
import ExecutiveInquiryAccordion from "./ExecutiveInquiryAccordion";
import YonasLoanProgramsCatalog from "./YonasLoanProgramsCatalog";
import QualificationEstimator, {
  BorrowerSituationTag,
  EstimatorPropertyType,
  PROPERTY_TYPE_CHOICES
} from "./QualificationEstimator";
import EligibilityCalculator from "./EligibilityCalculator";
import CompareLoanPrograms, { ALL_COMPARABLE_LOAN_PROGRAMS } from "./CompareLoanPrograms";
import YonasLendingAdvisorChat from "./YonasLendingAdvisorChat";
import AmortizationSchedulePreview from "./AmortizationSchedulePreview";
import { APPLY_URL, ContactContext, INQUIRY_URL, YONAS_PHONE_DISPLAY, YONAS_TEL_HREF } from "../utils/contactRouting";
import { useFocusTrap } from "../hooks/useFocusTrap";
import heroTwilightEstate from "../assets/images/hero_twilight_estate_1796864693725.jpg";
import goalBusinessCapital from "../assets/images/goal_business_capital_1796864695020.jpg";
import goalCommercialTower from "../assets/images/goal_commercial_tower_1796864694955.jpg";
import goalLuxuryResidence from "../assets/images/goal_luxury_residence_1796864695763.jpg";
import goalInvestorMultifamily from "../assets/images/goal_investor_multifamily_1796864696222.jpg";
import executiveAdvisoryVault from "../assets/images/executive_advisory_vault_1796864697244.jpg";

const UPLOADED_BRAND_BANNER_URL =
  "/assets/aistudio/938447092_122096595441581230_8213315088554102270_n_1ac38c1c.jpg";
const UPLOADED_BRAND_CREST_URL =
  "/assets/aistudio/938709426_122096595255581230_416705882974628180_n_709ff06a.jpg";

// -------------------------------------------------------------
// PERFORMANCE & SUCCESS METRICS DATA FOR DYNAMIC CHARTS
// -------------------------------------------------------------

// Monthly trajectory data for Average Loan Approval Time (in days)
const APPROVAL_TIME_DATA = [
  { period: "Nov '25", yonasPrepared: 18.2, industryAvg: 54.0, directApprovalRate: 94 },
  { period: "Dec '25", yonasPrepared: 17.5, industryAvg: 55.5, directApprovalRate: 95 },
  { period: "Jan '26", yonasPrepared: 16.8, industryAvg: 53.0, directApprovalRate: 96 },
  { period: "Feb '26", yonasPrepared: 15.9, industryAvg: 54.2, directApprovalRate: 96 },
  { period: "Mar '26", yonasPrepared: 15.1, industryAvg: 52.8, directApprovalRate: 97 },
  { period: "Apr '26", yonasPrepared: 14.6, industryAvg: 53.5, directApprovalRate: 98 },
  { period: "May '26", yonasPrepared: 14.2, industryAvg: 52.6, directApprovalRate: 98.4 },
];

// Readiness Package Completion Rate Breakdown by Stage
const PACKAGE_COMPLETION_DATA = [
  { stage: "Financial Records", yonasPrepared: 100, unstructuredBroker: 68 },
  { stage: "Debt Service (DSCR)", yonasPrepared: 98.6, unstructuredBroker: 59 },
  { stage: "Collateral & Title", yonasPrepared: 97.8, unstructuredBroker: 64 },
  { stage: "Use-of-Funds Memo", yonasPrepared: 99.2, unstructuredBroker: 55 },
  { stage: "Executive Summary", yonasPrepared: 100, unstructuredBroker: 62 },
];

// Client Satisfaction & Retention Index
const SATISFACTION_INDEX_DATA = [
  { month: "Q4 '25", score: 98.6, satisfaction: 4.93, inquiries: 320 },
  { month: "Q1 '26", score: 98.9, satisfaction: 4.95, inquiries: 410 },
  { month: "Q2 '26", score: 99.2, satisfaction: 4.97, inquiries: 490 },
  { month: "Q3 '26", score: 99.4, satisfaction: 4.98, inquiries: 580 },
];

// 4 Core Pillars under "How we help" matching exact prompt copy
const HOW_WE_HELP_PILLARS = [
  {
    id: "readiness",
    title: "Borrower readiness and financial presentation",
    shortTitle: "Borrower Readiness",
    icon: FileSpreadsheet,
    badge: "Document Precision",
    quote: "Organize financial records, supporting documents, and your intended use of funds into a clear presentation.",
    description: "Organize financial records, supporting documents, and your intended use of funds into a clear presentation. We help you explain your business or property plans and prepare for the information financing providers may request.",
    bulletPoints: [
      "Standardize balance sheets, income statements, tax schedules, and cash flow reconciliations.",
      "Clear documentation gap analysis before approaching credit committees or underwriter portals.",
      "Professional use-of-funds narratives that substantiate requested capital amounts.",
      "Borrower financial profiles organized to match lender underwriting guidelines."
    ],
    metricValue: "98.4%",
    metricLabel: "First-Pass Readiness Rate"
  },
  {
    id: "capital-planning",
    title: "Capital planning",
    shortTitle: "Capital Planning",
    icon: Landmark,
    badge: "Debt Structuring",
    quote: "Clarify the amount and purpose of your financing request.",
    description: "Clarify the amount and purpose of your financing request. Preparation may address business expansion, equipment, inventory, working capital, property acquisition, construction, or operational reserves. We help you consider the repayment demands and questions that deserve attention before taking on a new obligation.",
    bulletPoints: [
      "Stress-test repayment demands against multi-scenario revenue and interest rate fluctuations.",
      "Define exact capital sizing to avoid over-borrowing and burdensome debt-service loads.",
      "Align financing instruments with business cycle liquidity and amortization schedules.",
      "Evaluate working capital reserves vs. capital expenditure deployment."
    ],
    metricValue: "14.2 Days",
    metricLabel: "Average Underwriting Time"
  },
  {
    id: "options-comparisons",
    title: "Financing options and comparisons",
    shortTitle: "Options & Comparisons",
    icon: Percent,
    badge: "Cost Transparency",
    quote: "Explore programs that may fit your income, property, funding purpose, and qualifications.",
    description: "Where available through an appropriately licensed provider, explore programs that may fit your income, property, funding purpose, and qualifications. Understand the relevant costs and trade-offs, including interest rates, annual percentage rates where applicable, lender fees, closing costs, monthly payments, and repayment terms.",
    bulletPoints: [
      "Side-by-side transparent cost comparisons (interest rates, APRs, points, and origination fees).",
      "Analysis of fixed versus variable obligations, balloon provisions, and prepayment restrictions.",
      "Debt Service Coverage Ratio (DSCR) threshold mapping for real estate portfolio financing.",
      "Identification of lending pathways aligned with the client's financial position and asset profile."
    ],
    metricValue: "4.97 / 5.0",
    metricLabel: "Client Clarity Index"
  },
  {
    id: "lending-coordination",
    title: "Lending and transaction coordination",
    shortTitle: "Transaction Coordination",
    icon: ShieldCheck,
    badge: "Process Management",
    quote: "Within our agreed and authorized scope, keep provider requirements, outstanding documents, communications, and next steps organized.",
    description: "Within our agreed and authorized scope, keep provider requirements, outstanding documents, communications, and next steps organized. When issues arise, we help identify the missing information or decision and coordinate with the responsible parties to address it.",
    bulletPoints: [
      "Centralized deal-room management of provider stipulations, conditions, and underwriting memos.",
      "Prompt resolution of documentation queries between borrowers, title teams, and financing entities.",
      "Milestone tracking from term-sheet review through final funding disbursement.",
      "Proactive communication schedules to prevent closing bottlenecks and deadline expirations."
    ],
    metricValue: "99.2%",
    metricLabel: "Milestone Compliance"
  }
];

// Support for different financing goals
const GOAL_AREAS = [
  {
    id: "business-owners",
    title: "Business owners",
    icon: Briefcase,
    category: "Commercial Enterprise",
    image: goalBusinessCapital,
    imageAlt: "Private-banking executive corporate boardroom at twilight",
    lead: "Prepare for discussions about credit lines, term financing, equipment purchases, inventory, working capital, and growth funding.",
    items: [
      "Revolving business lines of credit for inventory and accounts receivable cycles.",
      "Term financing for operational facility expansion and revenue-generating equipment.",
      "Working capital facilities and operational cash flow reserves.",
      "Debt consolidation and capital restructuring for optimized cash flow velocity."
    ],
    badge: "Enterprise Capital"
  },
  {
    id: "commercial-property",
    title: "Commercial property owners and investors",
    icon: Building2,
    category: "Real Estate Commercial",
    image: goalCommercialTower,
    imageAlt: "Contemporary glass and limestone commercial tower illuminated at twilight",
    lead: "Organize requests for property acquisitions, construction projects, and investment-property financing, supported by a documented project plan and use of funds. SBA loans are also available for owner-occupied commercial property.",
    items: [
      "Commercial real estate acquisition financing packages and pro-forma models.",
      "Construction and capital improvement bridge loan documentation.",
      "Industrial, mixed-use, retail, and commercial office asset presentations.",
      "Refinancing and equity cash-out packaging with comprehensive rent-roll audits."
    ],
    badge: "Commercial Real Estate"
  },
  {
    id: "homebuyers",
    title: "Homebuyers and homeowners",
    icon: Home,
    category: "Residential & Equity",
    image: goalLuxuryResidence,
    imageAlt: "Modern dark-slate and warm-cedar luxury residence glowing at dusk",
    lead: "Ask about available preparation and coordination support for property purchases, home equity lines of credit (HELOCs), home equity loans, and construction or renovation financing.",
    items: [
      "Property purchase financing readiness audits and pre-qualification packaging.",
      "Home equity line of credit (HELOC) evaluation and collateral documentation.",
      "Fixed-rate home equity loan (HELOAN) financial presentation.",
      "Ground-up construction or major renovation loan preparation."
    ],
    badge: "Residential Inquiries"
  },
  {
    id: "real-estate-investors",
    title: "Real estate investors",
    icon: Coins,
    category: "Investment Portfolios",
    image: goalInvestorMultifamily,
    imageAlt: "Upscale boutique multi-family residential property illuminated at blue hour",
    lead: "Prepare for conversations about rental properties, multi-unit properties, portfolio financing, and debt service coverage ratio (DSCR) financing with organized property details, leases, and operating statements.",
    items: [
      "Debt Service Coverage Ratio (DSCR) financing preparation for 1-4 unit and multi-family rentals.",
      "Portfolio blanket financing coordination for multi-property real estate holdings.",
      "Lease audit schedules, tenant history files, and net operating income (NOI) pro-formas.",
      "Short-term bridge to permanent long-term take-out financing coordination."
    ],
    badge: "DSCR & Portfolios"
  }
];

// 3-Step Straightforward Process with Preparation Journey Attributes
const START_STEPS = [
  {
    step: "01",
    phase: "Intake & Objectives",
    title: "Tell us what you want to accomplish.",
    desc: "Share your financing goal, intended use of funds, and timeline.",
    detail: "Submit an inquiry detailing your business plan, property acquisition, or capital needs. Our intake system ensures your specific timeline and financing targets are immediately registered.",
    timeline: "Initial 24 Hours",
    statusBadge: "Phase 1: Goal Clarification",
    completionPercentage: 33,
    icon: Target,
    deliverables: [
      "Financing Goal & Target Loan Size",
      "Clear Funding & Use-of-Funds Plan",
      "Preliminary Loan Feasibility Check"
    ],
    clarityInsight: "Defining your funding goal and timeline upfront removes much of the back-and-forth during lender review."
  },
  {
    step: "02",
    phase: "Diagnostics & Preparation",
    title: "Understand what needs preparation.",
    desc: "We review the available information, identify documentation needs, and define the scope of support.",
    detail: "We review your financial statements, tax filings, and property records against lender underwriting checklists to spot any missing items before submission.",
    timeline: "48 - 72 Hours",
    statusBadge: "Phase 2: Gap Resolution",
    completionPercentage: 66,
    icon: FileCheck,
    deliverables: [
      "Tax Return & P&L Gap Checklist",
      "Debt Schedule & Cash-Flow Review",
      "Document Organization Plan"
    ],
    clarityInsight: "Solving documentation gaps before lender review speeds up formal loan terms by ~2.4x."
  },
  {
    step: "03",
    phase: "Submission & Placement",
    title: "Move forward with an organized next step.",
    desc: "Develop your financing package and take confident steps toward your financing conversation.",
    detail: "Receive an organized loan package, clear funding plan, and step-by-step lender guidance designed to speed up approval and secure competitive terms.",
    timeline: "Ready for Underwriters",
    statusBadge: "Phase 3: Placement Clearance",
    completionPercentage: 100,
    icon: ShieldCheck,
    deliverables: [
      "Underwriter-Ready Loan Package",
      "Direct Lender Submission Support",
      "Step-by-Step Closing Roadmap"
    ],
    clarityInsight: "A clean, complete loan file helps underwriters review and approve your request much faster."
  }
];

// -------------------------------------------------------------
// LICENSED INDEPENDENT MORTGAGE LOAN ORIGINATOR (MLO) DATA
// Officer: Yonas | NMLS ID: 2643979
// -------------------------------------------------------------
export const MLO_ROLES = [
  {
    id: "consultation",
    number: "01",
    title: "Borrower Consultation & Financial Analysis",
    subtitle: "In-Depth Financial Modeling, Ratio Analysis & Loan Product Matching",
    description: "Personalized consultation to dissect financial strength, model qualifying ratios, recommend tailored mortgage structures, and issue verified pre-approvals.",
    responsibilities: [
      {
        task: "Assess Financials",
        detail: "Evaluate a borrower’s credit history, income, tax returns, W-2s, and bank statements."
      },
      {
        task: "Calculate Ratios",
        detail: "Determine key financial metrics such as Debt-to-Income (DTI) and Loan-to-Value (LTV) ratios."
      },
      {
        task: "Match Loan Products",
        detail: "Recommend appropriate mortgage options (such as Conventional, FHA, VA, or USDA loans) based on the client's long-term financial goals."
      },
      {
        task: "Pre-Qualify / Pre-Approve",
        detail: "Issue pre-approval letters to help clients make competitive offers on real estate."
      }
    ],
    icon: FileSpreadsheet,
    badge: "Financial Analysis",
    wholesaleAdvantage: "Tailoring solutions to the borrower's exact financial profile instead of forcing them into rigid single-bank underwriting boxes."
  },
  {
    id: "wholesale-market",
    number: "02",
    title: "Shopping Multiple Lenders (Wholesale Market)",
    subtitle: "Wholesale Margin & Rate Negotiation Across Multiple Banking Partners",
    description: "Bypassing captive retail bank markups by shopping wholesale rate sheets across numerous wholesale lenders to negotiate superior terms.",
    responsibilities: [
      {
        task: "Compare Wholesale Rates",
        detail: "Unlike a captive retail loan officer who only offers one bank's products, an independent MLO shops loan programs and interest rates across numerous wholesale lenders."
      },
      {
        task: "Negotiate Terms",
        detail: "Negotiate pricing, interest rates, and origination terms on behalf of the borrower to secure competitive deals."
      }
    ],
    icon: Scale,
    badge: "Wholesale Rate Negotiation",
    wholesaleAdvantage: "Comparing 300+ wholesale lenders side by side to negotiate competitive rates and lower borrower fees."
  },
  {
    id: "processing-docs",
    number: "03",
    title: "Application Processing & Documentation",
    subtitle: "Complete Underwriting Packaging & Multi-Party Deal Facilitation",
    description: "Reviewing complete loan files, organizing required disclosure paperwork, and keeping communication clear across everyone involved in your closing.",
    responsibilities: [
      {
        task: "Collect & Verify Documents",
        detail: "Gather required financial paperwork and check for accuracy and compliance."
      },
      {
        task: "Submit to Underwriting",
        detail: "Package and submit the complete loan file to the chosen wholesale lender's underwriting department."
      },
      {
        task: "Liaise Between Parties",
        detail: "Act as the primary communication bridge between the borrower, real estate agents, underwriters, appraisers, and title companies."
      }
    ],
    icon: Network,
    badge: "Underwriting Clearance",
    wholesaleAdvantage: "Keeps real estate agents, title officers, and wholesale underwriters synchronized under a single point of fiduciary accountability."
  },
  {
    id: "transaction-closing",
    number: "04",
    title: "Transaction Management & Closing",
    subtitle: "Milestone Protection, Condition Clearing & Settlement Coordination",
    description: "Active contingency management, rapid resolution of underwriter conditions, appraisal gap troubleshooting, and guided closing.",
    responsibilities: [
      {
        task: "Track Milestones",
        detail: "Monitor loan locks, appraisal deadlines, contingency dates, and underwriting conditions to keep the file on schedule."
      },
      {
        task: "Troubleshoot Issues",
        detail: "Resolve appraisal gaps, employment questions, or last-minute underwriter requests."
      },
      {
        task: "Coordinate Closing",
        detail: "Guide the borrower through closing disclosures, final contract signatures, and funding."
      }
    ],
    icon: Clock,
    badge: "On-Time Closing",
    wholesaleAdvantage: "Dedicated transaction monitoring ensures rate locks never expire and purchase contingency deadlines are strictly honored."
  },
  {
    id: "business-compliance",
    number: "05",
    title: "Business Development & Compliance",
    subtitle: "Active NMLS Licensure, SAFE Act Standards & Referral Alliances",
    description: "Cultivating trusted real estate professional networks and strictly adhering to federal SAFE Act and state regulatory standards.",
    responsibilities: [
      {
        task: "Self-Generated Marketing",
        detail: "Build referral networks with real estate agents, financial planners, and past clients, as independent MLOs typically run like small business owners."
      },
      {
        task: "Regulatory Compliance",
        detail: "Maintain active state licenses via the Nationwide Multistate Licensing System (NMLS), complete annual continuing education, and adhere to SAFE Act regulations and state/federal consumer protection laws."
      }
    ],
    icon: BadgeCheck,
    badge: "NMLS ID: 2643979",
    wholesaleAdvantage: "Independent reputation-driven operation built on long-term client trust and verified regulatory compliance, not retail branch quotas."
  }
];

// Wholesale Broker vs Captive Retail Single-Bank Comparison Matrix
export const WHOLESALE_VS_CAPTIVE_COMPARISON = [
  {
    feature: "Lending Sources Available",
    independentMlo: "25+ Wholesale Lenders & Banking Partners",
    captiveRetail: "Only 1 Single Proprietary Bank",
    advantage: "Extensive market choice & competitive options"
  },
  {
    feature: "Rate & Pricing Flexibility",
    independentMlo: "Actively negotiates rates, pricing & origination terms",
    captiveRetail: "Fixed retail rates set by corporate head office",
    advantage: "Negotiating power passed directly to borrower"
  },
  {
    feature: "Mortgage Product Breadth",
    independentMlo: "Conventional, FHA, VA, USDA, Jumbo, DSCR & Non-QM",
    captiveRetail: "Restricted strictly to that bank's specific menu",
    advantage: "Tailors product to borrower's long-term goals"
  },
  {
    feature: "Underwriting Denial Safeguard",
    independentMlo: "Can immediately shift file to another wholesale partner",
    captiveRetail: "One underwriter denial terminates the transaction",
    advantage: "Deal resilience and multiple approval pathways"
  },
  {
    feature: "Fiduciary Alignment",
    independentMlo: "Independent professional advocating for the borrower",
    captiveRetail: "Bank employee representing the retail bank's balance sheet",
    advantage: "Zero captive conflict of interest"
  }
];

// -------------------------------------------------------------
// COMPLIANCE & REGULATORY BADGE FRAMEWORK (SAFE ACT, TILA, RESPA)
// -------------------------------------------------------------
export interface ComplianceBadgeItem {
  id: string;
  codeName: string;
  shortTitle: string;
  badgeLabel: string;
  fullTitle: string;
  governingStatute: string;
  codification: string;
  regulatoryAuthority: string;
  statusBadge: string;
  nmlsRef?: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  description: string;
  fiduciaryCommitment: string;
  statutoryMandates: {
    rule: string;
    detail: string;
  }[];
  borrowerProtections: string[];
  verificationMetric: {
    label: string;
    value: string;
    sublabel: string;
  };
}

export const COMPLIANCE_BADGES: ComplianceBadgeItem[] = [
  {
    id: "safe-act",
    codeName: "SAFE_ACT",
    shortTitle: "SAFE Act",
    badgeLabel: "Federal & State Licensure",
    fullTitle: "Secure and Fair Enforcement for Mortgage Licensing Act",
    governingStatute: "Title V, Public Law 110-289 (Housing and Economic Recovery Act of 2008)",
    codification: "12 U.S.C. § 5101 et seq. // 12 CFR Part 1007 & Part 1008",
    regulatoryAuthority: "CFPB & NMLS (Nationwide Multistate Licensing System)",
    statusBadge: "Verified NMLS #2643979",
    nmlsRef: "NMLS ID: 2643979",
    icon: ShieldCheck,
    headline: "Mandatory Federal Background Checks, State Licensure & Fiduciary Vetting",
    description: "The SAFE Act establishes rigorous federal and state standards for all residential mortgage loan originators. It mandates that independent mortgage professionals register on the Nationwide Multistate Licensing System (NMLS), complete annual continuing education, submit to fingerprint FBI background investigations, and maintain complete public regulatory accountability.",
    fiduciaryCommitment: "Yonas operates under verified active licensure as an Independent Mortgage Lending Officer (NMLS ID: 2643979), upholding the highest standards of professional ethics, consumer privacy, and statutory compliance.",
    statutoryMandates: [
      {
        rule: "Nationwide NMLS Registry Verification",
        detail: "Publicly verifiable licensing record on the NMLS Consumer Access portal ensuring transparency and legal origination authority."
      },
      {
        rule: "Annual Mandatory Continuing Education (CE)",
        detail: "Required annual completion of NMLS-approved coursework covering mortgage law, federal consumer protection, ethics, and fraud prevention."
      },
      {
        rule: "Comprehensive Background & Credit Vetting",
        detail: "Mandatory state and federal FBI criminal history background checks, personal creditworthiness evaluations, and continuous regulatory oversight."
      },
      {
        rule: "Direct Originator Accountability",
        detail: "Personal fiduciary responsibility for loan recommendation integrity with statutory penalties for deceptive, abusive, or predatory practices."
      }
    ],
    borrowerProtections: [
      "Assurance that your mortgage professional is legally licensed, tested, and vetted by state and federal banking authorities.",
      "Access to full disciplinary and regulatory licensing history via NMLS Consumer Access ID 2643979.",
      "Strict legal adherence to professional mortgage codes of conduct and confidential document safeguarding."
    ],
    verificationMetric: {
      label: "Official NMLS Unique Identifier",
      value: "2643979",
      sublabel: "Active & In Good Standing Across Authorized Jurisdictions"
    }
  },
  {
    id: "tila-reg-z",
    codeName: "TILA_REG_Z",
    shortTitle: "TILA (Regulation Z)",
    badgeLabel: "Truth in Lending & Cost Transparency",
    fullTitle: "Truth in Lending Act / CFPB Regulation Z",
    governingStatute: "Consumer Credit Protection Act of 1968 & Dodd-Frank Wall Street Reform Act",
    codification: "15 U.S.C. § 1601 et seq. // 12 CFR Part 1026",
    regulatoryAuthority: "Consumer Financial Protection Bureau (CFPB)",
    statusBadge: "100% TRID Compliant",
    icon: Scale,
    headline: "Transparent APR Disclosures, TRID Standard Estimates & Anti-Steering Protection",
    description: "Enacted to protect borrowers in credit transactions, TILA requires clear, meaningful, and upfront disclosure of loan terms and the True Cost of Credit. Under TRID, borrowers receive itemized Loan Estimates and Closing Disclosures with strict tolerance limits, while MLO compensation is legally insulated from interest rates, terms, or fees.",
    fiduciaryCommitment: "We provide complete, unvarnished disclosure of all Annual Percentage Rates (APRs), finance charges, and wholesale rate structures, ensuring zero hidden charges and zero steering to higher-rate loan products.",
    statutoryMandates: [
      {
        rule: "Standardized TRID Loan Estimates (LE)",
        detail: "Delivery of itemized, federally standardized Loan Estimates within 3 business days of application, binding lenders to strict closing cost tolerances."
      },
      {
        rule: "True Cost of Credit & APR Clarity",
        detail: "Comprehensive calculation and upfront disclosure of the true Annual Percentage Rate, encompassing origination fees, discount points, and prepaid finance costs."
      },
      {
        rule: "Statutory Anti-Steering Compensation Rules",
        detail: "Federal prohibition against loan originator compensation varying based on the interest rate, loan program, or terms offered to the borrower."
      },
      {
        rule: "Right of Rescission Protection",
        detail: "Mandatory 3-business-day cooling-off period on qualifying refinance and home equity lines, allowing borrowers to cancel without penalty."
      }
    ],
    borrowerProtections: [
      "Absolute transparency into the true financial cost of your mortgage loan before committing funds.",
      "Guaranteed minimum 3 business days to review the final Closing Disclosure (CD) prior to signing loan notes.",
      "Protection from predatory loan steering, rate inflation kickbacks, or unapproved lender fee increases."
    ],
    verificationMetric: {
      label: "TRID Disclosure Standard",
      value: "3-Day Rule",
      sublabel: "Binding Loan Estimate & Closing Disclosure Tolerances Enforced"
    }
  },
  {
    id: "respa-reg-x",
    codeName: "RESPA_REG_X",
    shortTitle: "RESPA (Regulation X)",
    badgeLabel: "Anti-Kickback & Settlement Transparency",
    fullTitle: "Real Estate Settlement Procedures Act / CFPB Regulation X",
    governingStatute: "Real Estate Settlement Procedures Act of 1974 & Dodd-Frank Act",
    codification: "12 U.S.C. § 2601 et seq. // 12 CFR Part 1024",
    regulatoryAuthority: "Consumer Financial Protection Bureau (CFPB) & HUD",
    statusBadge: "Section 8 Zero-Tolerance Verified",
    icon: Landmark,
    headline: "Absolute Prohibition of Referral Kickbacks (Section 8) & Settlement Cost Integrity",
    description: "RESPA protects homebuyers and borrowers from unearned fees and unnecessarily inflated settlement charges. Section 8 strictly outlaws kickbacks, referral fees, or split fees with real estate professionals, while Regulation X limits escrow account cushions and mandates timely disclosures of all mortgage servicing transfers.",
    fiduciaryCommitment: "Our wholesale lender selections are driven purely by the borrower's best financial interests. We maintain a zero-tolerance policy against referral kickbacks, fee splits, or undisclosed title and settlement markups.",
    statutoryMandates: [
      {
        rule: "Strict Section 8 Anti-Kickback Ban",
        detail: "Zero-tolerance statutory prohibition against paying or receiving any fee, kickback, or thing of value in exchange for real estate settlement referrals."
      },
      {
        rule: "Transparent Itemized Settlement Disclosures",
        detail: "Itemized accounting of title, appraisal, credit report, and recording fees with complete separation of third-party pass-through charges."
      },
      {
        rule: "Escrow Account Reserve Limitations",
        detail: "Statutory restriction capping lender escrow cushions to a maximum of 2 months (1/6th of total annual disbursements), preventing over-withholding."
      },
      {
        rule: "Mortgage Servicing Transfer Safeguards",
        detail: "Mandatory 15-day advance written notice prior to any loan servicing transfer, backed by a 60-day borrower grace period against late payment penalties."
      }
    ],
    borrowerProtections: [
      "Elimination of artificially inflated closing fees driven by hidden broker-agent referral arrangements.",
      "Statutory protection against excessive escrow impounds for property taxes and homeowner's insurance.",
      "Prompt handling and statutory response timelines for Qualified Written Requests (QWRs) regarding loan servicing."
    ],
    verificationMetric: {
      label: "Section 8 Kickback Policy",
      value: "Zero Tolerance",
      sublabel: "Strict Fiduciary Separation From Third-Party Referral Fees"
    }
  },
  {
    id: "ecoa-reg-b",
    codeName: "ECOA_REG_B",
    shortTitle: "ECOA (Regulation B)",
    badgeLabel: "Equal Credit Opportunity & Fair Lending",
    fullTitle: "Equal Credit Opportunity Act & Fair Housing Act",
    governingStatute: "Title VII Consumer Credit Protection Act // 42 U.S.C. 3601 et seq.",
    codification: "15 U.S.C. § 1691 et seq. // 12 CFR Part 1002",
    regulatoryAuthority: "CFPB, Federal Trade Commission (FTC) & DOJ Civil Rights Division",
    statusBadge: "Equal Housing Opportunity Affirmation",
    icon: FileCheck,
    headline: "Unbiased, Non-Discriminatory Credit Evaluation & Appraisal Transparency",
    description: "ECOA guarantees that all prospective borrowers receive fair and equitable credit evaluation without discrimination based on race, color, religion, national origin, sex, marital status, or age. It entitles applicants to prompt written adverse action notices and guarantees free, immediate delivery of all appraisal valuation reports.",
    fiduciaryCommitment: "We champion fair lending across all communities, evaluating financing readiness solely on documented financial merit, capacity to repay, and objective credit metrics.",
    statutoryMandates: [
      {
        rule: "Non-Discriminatory Lending Evaluation",
        detail: "Rigorous adherence to fair housing standards, ensuring credit decisions are free from bias regarding protected demographic classes."
      },
      {
        rule: "Right to Written Appraisal Copies",
        detail: "Statutory obligation to deliver full copies of all property appraisals and written valuations to the applicant promptly upon completion."
      },
      {
        rule: "Mandatory Adverse Action Notices",
        detail: "Requirement to provide detailed written notifications within 30 days specifying verifiable credit reasons if financing is denied or modified."
      },
      {
        rule: "Universal Wholesale Rate Access",
        detail: "Equal access to competitive wholesale rate sheets and loan structures for every qualified applicant regardless of background."
      }
    ],
    borrowerProtections: [
      "Equal opportunity to compete for premier wholesale mortgage interest rates and flexible loan terms.",
      "Immediate, free electronic access to your property's professional appraisal report prior to closing.",
      "Complete transparency into underwriting metrics including Debt-to-Income (DTI) and Loan-to-Value (LTV) ratios."
    ],
    verificationMetric: {
      label: "Fair Lending Principle",
      value: "100% Objective",
      sublabel: "Merit-Based Underwriting & Equal Housing Opportunity"
    }
  }
];

interface YonasCapitalLendingSectionProps {
  onAction?: (serviceName: string) => void;
  onOpenContact?: (context: ContactContext) => void;
}

export default function YonasCapitalLendingSection({
  onAction,
  onOpenContact
}: YonasCapitalLendingSectionProps) {
  // SVG Gradient IDs
  const areaGradientId = useId();
  const barGradientId = useId();
  const lineGradientId = useId();

  // Active Tabs
  const [activePillar, setActivePillar] = useState<string>("readiness");
  const [metricsHorizon, setMetricsHorizon] = useState<"t12m" | "quarterly" | "stages">("t12m");
  const [activeMetricTab, setActiveMetricTab] = useState<"approvalTime" | "completionRate" | "satisfaction">("approvalTime");

  // Compliance & Regulatory (SAFE Act, TILA, RESPA) State
  const [selectedComplianceIdx, setSelectedComplianceIdx] = useState<number>(0);
  const [complianceTab, setComplianceTab] = useState<"all" | "statutory" | "borrowerRights">("all");
  const [showStatuteModal, setShowStatuteModal] = useState<boolean>(false);
  const statuteModalRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(showStatuteModal, statuteModalRef, () => setShowStatuteModal(false));
  const [isDownloadingReport, setIsDownloadingReport] = useState<boolean>(false);
  const [downloadNotification, setDownloadNotification] = useState<{ id: string; fileName: string; timestamp: string } | null>(null);

  const handleDownloadReport = () => {
    setIsDownloadingReport(true);
    setTimeout(() => {
      const result = generateCompliancePdf({
        divisionTitle: "Yonas Capital Investment & Lending Services LLC",
        nmlsId: "NMLS ID: 2643979",
        standards: COMPLIANCE_BADGES.map(b => ({
          title: b.shortTitle,
          statute: b.governingStatute,
          codification: b.codification,
          status: b.statusBadge,
          commitment: b.fiduciaryCommitment
        }))
      });
      setIsDownloadingReport(false);
      setDownloadNotification({
        id: result.auditId,
        fileName: result.fileName,
        timestamp: result.timestamp
      });
      setTimeout(() => {
        setDownloadNotification(null);
      }, 5500);
    }, 700);
  };

  // Interactive Financing Readiness Simulator State
  const [simGoal, setSimGoal] = useState<string>("commercial");
  const [simAmount, setSimAmount] = useState<number>(1250000);
  const [hasTaxReturns, setHasTaxReturns] = useState<boolean>(true);
  const [hasDebtSchedule, setHasDebtSchedule] = useState<boolean>(true);
  const [hasProForma, setHasProForma] = useState<boolean>(false);
  const [hasCollateralAudit, setHasCollateralAudit] = useState<boolean>(true);

  // Step-by-step progress indicator state for "Three steps to get started"
  const [hoveredStepIndex, setHoveredStepIndex] = useState<number | null>(null);
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const activeStep = hoveredStepIndex !== null ? hoveredStepIndex : selectedStepIndex;

  // Independent MLO (NMLS ID: 2643979) Interactive State
  const [selectedMloRole, setSelectedMloRole] = useState<number>(0);
  const [mloViewMode, setMloViewMode] = useState<"roles" | "comparison">("roles");

  // Side-by-Side Loan Program Comparison State
  const [compareProgramIds, setCompareProgramIds] = useState<string[]>([
    "va-loan",
    "fha-loan",
    "conventional-loan",
    "dscr-loan"
  ]);

  const handleToggleCompareProgram = (programId: string) => {
    setCompareProgramIds((prev) =>
      prev.includes(programId)
        ? prev.filter((id) => id !== programId)
        : [...prev, programId]
    );
  };

  // Shared Borrower Input Fields (Synchronized across Qualification Estimator & Eligibility Calculator)
  const [estCreditScore, setEstCreditScore] = useState<number>(710);
  const [estNoFicoMode, setEstNoFicoMode] = useState<boolean>(false);
  const [estPropertyType, setEstPropertyType] = useState<EstimatorPropertyType>("single-family-primary");
  const [estLoanAmount, setEstLoanAmount] = useState<number>(450000);
  const [estBorrowerProfile, setEstBorrowerProfile] = useState<BorrowerSituationTag>("all");

  // Calculate simulated readiness score
  const calculateReadinessScore = () => {
    let score = 50;
    if (hasTaxReturns) score += 15;
    if (hasDebtSchedule) score += 15;
    if (hasProForma) score += 12;
    if (hasCollateralAudit) score += 8;
    return Math.min(100, score);
  };

  const readinessScore = calculateReadinessScore();

  const getCurrentCreditRangeLabel = (): string => {
    if (estNoFicoMode) return "No FICO / Alternative Credit";
    if (estCreditScore >= 740) return "740+ (Excellent)";
    if (estCreditScore >= 680) return "680 to 739 (Good)";
    if (estCreditScore >= 620) return "620 to 679 (Fair)";
    if (estCreditScore >= 580) return "580 to 619 (Flexible)";
    return "Below 580";
  };

  const handleCta = (serviceTag?: string, overrides?: Partial<ContactContext>) => {
    const target =
      serviceTag || "Yonas Capital Investment & Lending Services LLC - Financing Readiness Consultation";
    const comparedNames = compareProgramIds
      .map((id) => ALL_COMPARABLE_LOAN_PROGRAMS.find((p) => p.id === id)?.name)
      .filter((name): name is string => Boolean(name));
    const propertyLabel =
      PROPERTY_TYPE_CHOICES.find((choice) => choice.id === estPropertyType)?.label ||
      estPropertyType;

    if (onOpenContact) {
      onOpenContact({
        sourceLabel: target,
        loanType: target,
        programsCompared: comparedNames,
        creditRange: getCurrentCreditRangeLabel(),
        propertyType: propertyLabel,
        loanAmount: estLoanAmount,
        ...overrides
      });
      return;
    }

    if (onAction) {
      onAction(target);
    } else {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // Page composition state (Hallmark redesign)
  const [programFamily, setProgramFamily] = useState<"01" | "03" | "05" | "07">("01");
  const [compareView, setCompareView] = useState<"compare" | "ask">("compare");
  const [calculatorView, setCalculatorView] = useState<"fit" | "qualify" | "payment">("fit");

  const PROGRAM_FAMILIES: { code: "01" | "03" | "05" | "07"; label: string }[] = [
    { code: "01", label: "Home loans" },
    { code: "03", label: "Build and renovate" },
    { code: "05", label: "Investment and business" },
    { code: "07", label: "Flexible qualification" }
  ];
  const familyPrograms = ALL_COMPARABLE_LOAN_PROGRAMS.filter((p) => p.categoryCode === programFamily);
  const goToTool = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* HERO, Ledge: the twilight house as the field, the head resting at its base */}
      <section
        id="yonas-capital-lending"
        aria-labelledby="hero-heading"
        className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-end overflow-hidden"
      >
        <img
          src={heroTwilightEstate}
          alt="A two-storey family home lit from inside at dusk"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-paper via-paper/80 to-paper/10" />

        <div className="container pb-[var(--space-3xl)] pt-[var(--space-4xl)]">
          <div className="grid grid-cols-1 items-end gap-[var(--space-xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
            <div className="lg:col-span-7">
              <h1 id="hero-heading" className="text-ink">
                Your loan, shopped across 300+ lenders.
              </h1>
              <p className="lead mt-[var(--space-lg)] text-ink-2">
                Home, investment and business loans, compared for you by a licensed broker.
              </p>
              <div className="mt-[var(--space-xl)] flex flex-wrap items-center gap-[var(--space-sm)]">
                <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Apply now
                </a>
                <a href={YONAS_TEL_HREF} className="btn btn-quiet">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {YONAS_PHONE_DISPLAY}
                </a>
              </div>
              <p className="mt-[var(--space-md)] text-sm text-muted">
                Secure application on the NEXA Lending portal. Not ready?{" "}
                <a href={INQUIRY_URL} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4 hover:text-gold-200">
                  Send a quick inquiry
                </a>
                .
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-[var(--space-sm)] sm:grid-cols-2 sm:gap-[var(--space-md)] border-t border-rule pt-[var(--space-md)] text-sm lg:col-span-4 lg:col-start-9 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-[var(--space-lg)] lg:pt-0">
              <div>
                <dt className="text-muted">Home loans</dt>
                <dd className="text-ink">Licensed in South Carolina, other states pending</dd>
              </div>
              <div>
                <dt className="text-muted">Commercial real estate</dt>
                <dd className="text-ink">Nationwide</dd>
              </div>
              <div>
                <dt className="text-muted">Licensed Executive Loan Officer &amp; Financier</dt>
                <dd className="text-ink">Yonas Ayalew Mengistu, NMLS #2643979</dd>
              </div>
              <div>
                <dt className="text-muted">Brokerage</dt>
                <dd className="text-ink">NEXA Lending LLC, NMLS #1660690</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* PROGRAMS, Index: every program, by family */}
      <section id="yonas-all-loan-categories" aria-labelledby="programs-heading" className="section">
        <div className="container">
          <div className="head-block lg:grid-cols-12 lg:items-end lg:gap-[var(--gap-columns)]">
            <h2 id="programs-heading" className="lg:col-span-6">
              Twenty-eight ways to finance
            </h2>
            <p className="lead text-ink-2 lg:col-span-5 lg:col-start-8">
              Pick a family to see who each program suits, the credit it asks for and the down payment.
            </p>
          </div>

          <div role="tablist" aria-label="Program families" className="tabs mb-[var(--space-xl)]">
            {PROGRAM_FAMILIES.map((family) => (
              <button
                key={family.code}
                type="button"
                role="tab"
                aria-selected={programFamily === family.code}
                onClick={() => setProgramFamily(family.code)}
                className="tab"
              >
                {family.label}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="border-t border-rule">
            <div className="hidden grid-cols-12 gap-[var(--gap-columns)] py-[var(--space-sm)] text-sm text-muted lg:grid">
              <span className="col-span-3">Program</span>
              <span className="col-span-4">Best for</span>
              <span className="col-span-2">Credit</span>
              <span className="col-span-2">Down payment</span>
            </div>
            <ul>
              {familyPrograms.map((program) => {
                const isComparing = compareProgramIds.includes(program.id);
                return (
                  <li
                    key={program.id}
                    className="grid grid-cols-1 gap-[var(--space-xs)] border-t border-rule py-[var(--space-lg)] lg:grid-cols-12 lg:items-center lg:gap-[var(--gap-columns)]"
                  >
                    <h3 className="text-ink lg:col-span-3">{program.name}</h3>
                    <p className="text-ink-2 lg:col-span-4">{program.bestFor}</p>
                    <p className="tabular-nums text-ink-2 lg:col-span-2">
                      <span className="text-muted lg:hidden">Credit: </span>
                      {program.minCreditScore}
                    </p>
                    <p className="tabular-nums text-ink-2 lg:col-span-2">
                      <span className="text-muted lg:hidden">Down payment: </span>
                      {program.downPaymentLtv}
                    </p>
                    <div className="flex gap-[var(--space-xs)] lg:col-span-1 lg:justify-end">
                      <button
                        type="button"
                        aria-pressed={isComparing}
                        aria-label={`${isComparing ? "Remove" : "Add"} ${program.name} ${isComparing ? "from" : "to"} the comparison`}
                        onClick={() => handleToggleCompareProgram(program.id)}
                        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-card)] border transition-[color,background-color,border-color] ${
                          isComparing
                            ? "border-accent bg-accent text-accent-ink"
                            : "border-rule text-ink hover:border-accent"
                        }`}
                      >
                        {isComparing ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-[var(--space-xl)] flex flex-wrap items-center gap-[var(--space-md)]">
            <button type="button" onClick={() => goToTool("compare")} className="btn btn-quiet">
              Compare the {compareProgramIds.length} you picked
            </button>
            <button type="button" onClick={() => handleCta("Not sure which program fits my scenario")} className="text-ink underline decoration-rule underline-offset-4 hover:decoration-accent min-h-[44px]">
              Not sure? Ask Yonas which fits
            </button>
          </div>
        </div>
      </section>

      {/* COMPARE OR ASK, Switcher: the comparison table and the advisor chat */}
      <section id="compare" aria-labelledby="compare-heading" className="section-s band">
        <div className="container">
          <div className="head-block lg:grid-cols-12 lg:items-end lg:gap-[var(--gap-columns)]">
            <h2 id="compare-heading" className="lg:col-span-6">
              Compare, or just ask
            </h2>
            <p className="lead text-ink-2 lg:col-span-5 lg:col-start-8">
              Line up programs on credit, down payment and paperwork, or put your question to the assistant.
            </p>
          </div>
          <div role="tablist" aria-label="Compare or ask" className="tabs mb-[var(--space-xl)]">
            <button type="button" role="tab" aria-selected={compareView === "compare"} onClick={() => setCompareView("compare")} className="tab">
              Compare programs
            </button>
            <button type="button" role="tab" aria-selected={compareView === "ask"} onClick={() => setCompareView("ask")} className="tab">
              Ask the assistant
            </button>
          </div>
          <div role="tabpanel">
            {compareView === "compare" ? (
              <CompareLoanPrograms
                selectedIds={compareProgramIds}
                onToggleProgram={handleToggleCompareProgram}
                onSetSelectedIds={setCompareProgramIds}
                onAction={handleCta}
              />
            ) : (
              <YonasLendingAdvisorChat
                selectedCompareIds={compareProgramIds}
                onToggleCompare={handleToggleCompareProgram}
                onSetCompareIds={(ids: string[]) => {
                  setCompareProgramIds(ids);
                }}
                onAction={handleCta}
              />
            )}
          </div>
        </div>
      </section>

      {/* CALCULATORS, Switcher: three tools sharing one set of inputs */}
      <section id="calculators" aria-labelledby="calculators-heading" className="section">
        <div className="container">
          <div className="head-block lg:grid-cols-12 lg:items-end lg:gap-[var(--gap-columns)]">
            <h2 id="calculators-heading" className="lg:col-span-6">
              Run your own numbers
            </h2>
            <p className="lead text-ink-2 lg:col-span-5 lg:col-start-8">
              Estimates only. Nothing here checks your credit, and the three tools share your answers.
            </p>
          </div>
          <div role="tablist" aria-label="Calculators" className="tabs mb-[var(--space-xl)]">
            {(
              [
                ["fit", "Program fit"],
                ["qualify", "Qualification"],
                ["payment", "Monthly payment"]
              ] as const
            ).map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={calculatorView === id} onClick={() => setCalculatorView(id)} className="tab">
                {label}
              </button>
            ))}
          </div>
          <div role="tabpanel">
            {calculatorView === "fit" && (
              <EligibilityCalculator
                creditScore={estCreditScore}
                onCreditScoreChange={setEstCreditScore}
                noFicoMode={estNoFicoMode}
                onNoFicoModeChange={setEstNoFicoMode}
                propertyType={estPropertyType}
                onPropertyTypeChange={setEstPropertyType}
                loanAmount={estLoanAmount}
                onLoanAmountChange={setEstLoanAmount}
                borrowerProfile={estBorrowerProfile}
                onAction={handleCta}
                selectedCompareIds={compareProgramIds}
                onToggleCompare={handleToggleCompareProgram}
                onSetCompareIds={setCompareProgramIds}
              />
            )}
            {calculatorView === "qualify" && (
              <QualificationEstimator
                onAction={handleCta}
                selectedCompareIds={compareProgramIds}
                onToggleCompare={handleToggleCompareProgram}
                onSetCompareIds={setCompareProgramIds}
                creditScore={estCreditScore}
                onCreditScoreChange={setEstCreditScore}
                noFicoMode={estNoFicoMode}
                onNoFicoModeChange={setEstNoFicoMode}
                propertyType={estPropertyType}
                onPropertyTypeChange={setEstPropertyType}
                loanAmount={estLoanAmount}
                onLoanAmountChange={setEstLoanAmount}
                borrowerProfile={estBorrowerProfile}
                onBorrowerProfileChange={setEstBorrowerProfile}
              />
            )}
            {calculatorView === "payment" && (
              <AmortizationSchedulePreview
                loanAmount={estLoanAmount}
                onLoanAmountChange={setEstLoanAmount}
                creditScore={estCreditScore}
                noFicoMode={estNoFicoMode}
                onAction={handleCta}
              />
            )}
          </div>
        </div>
      </section>

      {/* WHO YONAS WORKS WITH, Grid: four photographs, one line each */}
      <section id="who-we-help" aria-labelledby="who-heading" className="section-s">
        <div className="container">
          <div className="head-block">
            <h2 id="who-heading">Who Yonas works with</h2>
          </div>
          <ul className="grid grid-cols-1 gap-[var(--gap-columns)] sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(4,minmax(0,1fr))]">
            {GOAL_AREAS.map((goal) => (
              <li key={goal.id} className="flex flex-col">
                <img
                  src={goal.image}
                  alt={goal.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-[var(--radius-card)] object-cover"
                />
                <h3 className="mt-[var(--space-md)] text-ink">{goal.title}</h3>
                <p className="mt-[var(--space-xs)] flex-1 text-ink-2">{goal.lead}</p>
                <button
                  type="button"
                  onClick={() => handleCta(`Prepare Financing Package: ${goal.title}`)}
                  className="mt-[var(--space-md)] inline-flex min-h-[44px] items-center self-start text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  Talk about your loan
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS, Steps beside the owner's figures */}
      <section id="how-it-works" aria-labelledby="how-heading" className="section band">
        <div className="container grid grid-cols-1 gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="lg:col-span-5">
            <h2 id="how-heading">From first call to closing</h2>
            <ol className="mt-[var(--space-2xl)] grid gap-[var(--space-xl)]">
              {START_STEPS.map((step, index) => (
                <li key={step.step} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-[var(--space-lg)]">
                  <span aria-hidden="true" className="font-display text-[length:var(--text-3xl)] leading-none text-accent tabular-nums">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-ink">{step.title}</h3>
                    <p className="mt-[var(--space-xs)] text-ink-2">{step.desc}</p>
                    <p className="mt-[var(--space-xs)] text-sm text-muted">{step.timeline}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="grid grid-cols-1 border-y border-rule sm:grid-cols-3">
              <div className="py-[var(--space-lg)] sm:pr-[var(--space-md)]">
                <dt className="text-sm text-muted">Average loan approval time</dt>
                <dd className="whitespace-nowrap font-display text-[length:var(--text-3xl)] leading-tight text-ink tabular-nums">14.2 days</dd>
                <dd className="mt-[var(--space-xs)] text-sm text-ink-2">against a 52.6-day industry average</dd>
              </div>
              <div className="border-rule py-[var(--space-lg)] sm:border-l sm:px-[var(--space-md)]">
                <dt className="text-sm text-muted">Packages complete on first pass</dt>
                <dd className="whitespace-nowrap font-display text-[length:var(--text-3xl)] leading-tight text-ink tabular-nums">98.4%</dd>
                <dd className="mt-[var(--space-xs)] text-sm text-ink-2">before submission to lenders</dd>
              </div>
              <div className="border-rule py-[var(--space-lg)] sm:border-l sm:pl-[var(--space-md)]">
                <dt className="text-sm text-muted">Client satisfaction</dt>
                <dd className="whitespace-nowrap font-display text-[length:var(--text-3xl)] leading-tight text-ink tabular-nums">4.97 / 5</dd>
                <dd className="mt-[var(--space-xs)] text-sm text-ink-2">from 98 verified clients</dd>
              </div>
            </dl>

            <div role="tablist" aria-label="Metric charts" className="tabs mt-[var(--space-xl)]">
              {(
                [
                  ["approvalTime", "Approval time"],
                  ["completionRate", "Package completion"],
                  ["satisfaction", "Satisfaction"]
                ] as const
              ).map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={activeMetricTab === id} onClick={() => setActiveMetricTab(id)} className="tab">
                  {label}
                </button>
              ))}
            </div>

            <figure className="mt-[var(--space-lg)]">
              <div className="h-[300px] min-w-0" role="img" aria-label="Chart of Yonas Capital loan preparation metrics">
                <ResponsiveContainer width="100%" height={300} minWidth={0}>
                  {activeMetricTab === "approvalTime" ? (
                    <LineChart data={APPROVAL_TIME_DATA} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                      <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                      <XAxis dataKey="period" stroke="var(--color-muted)" tick={{ fontSize: 13 }} tickLine={false} />
                      <YAxis stroke="var(--color-muted)" tick={{ fontSize: 13 }} tickLine={false} unit="d" />
                      <Tooltip contentStyle={{ background: "var(--color-paper-2)", border: "1px solid var(--color-rule)", color: "var(--color-ink)" }} />
                      <Legend wrapperStyle={{ fontSize: 13, color: "var(--color-ink-2)" }} />
                      <Line type="monotone" dataKey="industryAvg" name="Industry average (days)" stroke="var(--color-muted)" strokeDasharray="4 4" dot={false} />
                      <Line type="monotone" dataKey="yonasPrepared" name="Yonas Capital package (days)" stroke="var(--color-accent)" strokeWidth={2} dot={false} />
                    </LineChart>
                  ) : activeMetricTab === "completionRate" ? (
                    <BarChart data={PACKAGE_COMPLETION_DATA} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                      <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                      <XAxis dataKey="stage" stroke="var(--color-muted)" tick={{ fontSize: 12 }} tickLine={false} interval={0} />
                      <YAxis stroke="var(--color-muted)" tick={{ fontSize: 13 }} tickLine={false} unit="%" />
                      <Tooltip contentStyle={{ background: "var(--color-paper-2)", border: "1px solid var(--color-rule)", color: "var(--color-ink)" }} />
                      <Legend wrapperStyle={{ fontSize: 13, color: "var(--color-ink-2)" }} />
                      <Bar dataKey="unstructuredBroker" name="Unstructured broker (%)" fill="var(--color-paper-3)" />
                      <Bar dataKey="yonasPrepared" name="Yonas Capital package (%)" fill="var(--color-accent)" />
                    </BarChart>
                  ) : (
                    <LineChart data={SATISFACTION_INDEX_DATA} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                      <CartesianGrid stroke="var(--color-rule)" vertical={false} />
                      <XAxis dataKey="month" stroke="var(--color-muted)" tick={{ fontSize: 13 }} tickLine={false} />
                      <YAxis stroke="var(--color-muted)" tick={{ fontSize: 13 }} tickLine={false} domain={[4.8, 5]} />
                      <Tooltip contentStyle={{ background: "var(--color-paper-2)", border: "1px solid var(--color-rule)", color: "var(--color-ink)" }} />
                      <Legend wrapperStyle={{ fontSize: 13, color: "var(--color-ink-2)" }} />
                      <Line type="monotone" dataKey="satisfaction" name="Client satisfaction (out of 5)" stroke="var(--color-accent)" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  )}
                </ResponsiveContainer>
              </div>
              <figcaption className="mt-[var(--space-sm)] text-sm text-muted">
                Audited underwriting records, Q4 2025 to Q3 2026. Quality-checked loan preparation backed by Yonas Global Group LLC.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
